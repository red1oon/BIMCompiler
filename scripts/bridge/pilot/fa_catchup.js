// ⚠ DO NOT REMOVE — pilot upkeep for the Fixed Assets witnesses (spec prompts/SQLiteIDEMPIERE.md §FA-CHECK.1). READ THE LOG after every run.
// Issue: a Depreciation Entry for this month is refused by legacy when ANY asset still has unprocessed expense rows of an EARLIER month
//   (MDepreciationExp.checkExistsNotProcessedEntries :312-327 "There are unprocessed records to date", raised from MDepreciationEntry.completeIt :307-339).
//   The witnesses make assets every run but book depreciation only for the run's own month, so a month with no run leaves the pilot stuck.
// Remedy = what a legacy user does: complete ONE Depreciation Entry per stale month and schema, oldest first, through the frozen legacy link
//   (the same descriptor witness_fa_gap.js uses). No SQL write to the pilot. Idempotent: with nothing stale it submits nothing.
'use strict';
if (!process.env.BRIDGE_WS_TIMEOUT_MS) process.env.BRIDGE_WS_TIMEOUT_MS = '600000';   // one entry processes a whole month of expense rows (hundreds) in one call
const cp = require('child_process');
const { cfgFromEnv, query } = require('../ad_client');
const { createLink } = require('../legacy_link');
const log = l => console.log(l);
const psql = sql => cp.execFileSync('docker', ['exec', '-i', 'postgres', 'psql', '-U', 'postgres', '-d', process.env.PILOT_DB || 'idempiere_pilot', '-At', '-F', '\t', '-c', 'set search_path=adempiere; ' + sql], { encoding: 'utf8' })
  .split('\n').filter(l => l && l !== 'SET').map(l => l.split('\t'));
const DT_DEP = 200002, ORG = 11, CLIENT = 11;
const stale = () => psql(`select to_char(date_trunc('month', dateacct),'YYYY-MM-DD'), c_acctschema_id, count(*), count(distinct a_asset_id), to_char((date_trunc('month', dateacct) + interval '1 month - 1 day'),'YYYY-MM-DD')
  from a_depreciation_exp where processed='N' and ad_client_id=${CLIENT} and ad_org_id=${ORG} and postingtype='A' and dateacct < date_trunc('month', now()) group by 1,2,5 order by 1,2`)
  .map(r => ({ month: r[0], schema: +r[1], rows: +r[2], assets: +r[3], last: r[4] }));
(async () => {
  const cfg = cfgFromEnv(); cfg.login.OrgID = ORG; cfg.login.WarehouseID = 103;
  const before = stale();
  log(`§FA_CATCHUP before stale_groups=${before.length} rows=${before.reduce((a, g) => a + g.rows, 0)} ${before.map(g => `${g.month.slice(0, 7)}/${g.schema}:${g.rows}`).join(' ') || '(nothing stale)'}`);
  if (!before.length) { log('§FA_CATCHUP_VERDICT NO-OP nothing stale before this month'); return; }
  const rr = await query(cfg, 'QueryADRole', `AD_Role_ID=${cfg.login.RoleID}`); const approved = rr.length && (rr[0].IsCanApproveOwnDoc === true || rr[0].IsCanApproveOwnDoc === 'Y') ? 'Y' : 'N';
  const DESC = { dep: { composite: 'SyncOrder',
    header: { serviceType: 'BridgeCreateDepreciationEntry', table: 'A_Depreciation_Entry', fields: { AD_Org_ID: { const: ORG }, C_DocType_ID: { const: DT_DEP }, C_AcctSchema_ID: { path: 'schema' }, C_Currency_ID: { path: 'cur' },
      DateAcct: { path: 'date' }, DateDoc: { path: 'date' }, PostingType: { const: 'A' }, A_Entry_Type: { const: 'DEP' }, Description: { path: 'note' }, IsApproved: { path: 'approved' } } },
    docAction: { serviceType: 'BridgeCompleteDepreciationEntry', table: 'A_Depreciation_Entry', action: 'CO' } } };
  let bytes = null; const L = await createLink({ cfg, persistence: { load: () => bytes, save: b => { bytes = Uint8Array.from(b); } }, descriptors: DESC });
  const cur = s => +psql(`select c_currency_id from c_acctschema where c_acctschema_id=${s}`)[0][0];
  let fails = 0;
  for (const g of before) {
    const t0 = Date.now(), uid = L.submit('dep', { approved, schema: g.schema, cur: cur(g.schema), date: g.last + ' 00:00:00', note: 'FA catch-up ' + g.month.slice(0, 7) }); await L.drain(); const st = L.store.get(uid);
    const left = +psql(`select count(*) from a_depreciation_exp where processed='N' and ad_client_id=${CLIENT} and ad_org_id=${ORG} and postingtype='A' and c_acctschema_id=${g.schema} and date_trunc('month', dateacct)='${g.month}'`)[0][0];
    const eid = st.state === 'CONFIRMED' ? L.store.idmap(uid).find(x => x.tbl === 'A_Depreciation_Entry').server_id : null;
    const e = eid ? psql(`select docstatus, posted, (select count(*) from a_depreciation_exp x where x.a_depreciation_entry_id=e.a_depreciation_entry_id) from a_depreciation_entry e where a_depreciation_entry_id=${+eid}`)[0] : null;
    if (st.state !== 'CONFIRMED' || left) fails++;
    log(`§FA_CATCHUP month=${g.month.slice(0, 7)} schema=${g.schema} rows_before=${g.rows} entry=${eid || 'none'} state=${st.state}${st.error ? ' error=' + String(st.error).replace(/\s+/g, ' ').slice(0, 200) : ''} docstatus=${e ? e[0] : '-'} posted=${e ? e[1] : '-'} entry_rows=${e ? e[2] : 0} rows_left=${left} ms=${Date.now() - t0}`);
  }
  const after = stale();
  log(`§FA_CATCHUP after stale_groups=${after.length} rows=${after.reduce((a, g) => a + g.rows, 0)}`);
  log(`§FA_CATCHUP_VERDICT ${after.length === 0 && !fails ? 'PASS the pilot has no unprocessed depreciation before this month' : 'FAIL ' + after.length + ' stale group(s) left'}`);
  process.exit(after.length === 0 && !fails ? 0 : 1);
})().catch(e => { log('§FA_CATCHUP_VERDICT FAIL error ' + (e && e.stack || e)); process.exit(1); });
