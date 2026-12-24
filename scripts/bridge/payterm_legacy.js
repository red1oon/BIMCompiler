// ⚠ DO NOT REMOVE — W-PAYTERM-VALID's legacy side (prompts/SQLiteIDEMPIERE.md §G14). READ THE LOG after every run: §PAYTERM_LEGACY lines are the evidence.
// Records on the LOCAL pilot, through its own web services (pilot/ws_g14_payschedule.sql), what IsValid of a payment term and of each schedule row is after every step of the scenario, and what the term's
// Validate button (AD_Process 243) says. The throwaway terms are deleted through the web services at the end. The answers go to the file named in argv[2] (bim-ootb erp/tests/fixtures/payterm_validity_legacy.json).
'use strict';
const ad = require('./ad_client'), { execFileSync } = require('child_process'), fs = require('fs');
const cfg = ad.cfgFromEnv(), tag = Date.now().toString(36).slice(-5), OUT = process.argv[2];
const pg = sql => execFileSync('docker', ['exec', '-i', 'postgres', 'psql', '-U', 'adempiere', '-d', 'idempiere_pilot', '-tAF', '|', '-v', 'ON_ERROR_STOP=1', '-c', sql], { encoding: 'utf8' }).trim().split('\n').filter(Boolean).map(l => l.split('|'));
const f = o => ({ field: Object.entries(o).map(([k, v]) => ({ '@column': k, val: String(v) })) });
const crud = (m, act, t, id, o) => ad.call(cfg, m, { ModelCRUD: { serviceType: 'Bridge_' + m.replace('_data', 'Data') + '_' + t, TableName: t, RecordID: id, Action: act, ...(o ? { DataRow: f(o) } : {}) } });
const text = e => String(e.message || e).replace(/\s+/g, ' ').trim();
const TERM = { AD_Org_ID: 0, IsDueFixed: 'N', NetDays: 30, GraceDays: 0, DiscountDays: 0, Discount: 0, DiscountDays2: 0, Discount2: 0, AfterDelivery: 'N', IsNextBusinessDay: 'N', FixMonthDay: 0, FixMonthOffset: 0, FixMonthCutoff: 0, IsDefault: 'N' };
const ROW = { AD_Org_ID: 0, NetDays: 0, DiscountDays: 0, Discount: 0, GraceDays: 0 };
// the scenario is data: the twin's witness replays the SAME list (it is written into the answer file)
const STEPS = [
  { id: 'T0', do: 'newterm' },
  { id: 'S1', do: 'newrow', row: 'a', set: { Percentage: 50, NetDays: 0 } },
  { id: 'S2', do: 'term', set: { Name: 'renamed' } },
  { id: 'S3', do: 'button' },
  { id: 'S4', do: 'newrow', row: 'b', set: { Percentage: 50, NetDays: 30 } },
  { id: 'S5', do: 'button' },
  { id: 'S6', do: 'row', row: 'b', set: { Percentage: 60 } },
  { id: 'S7', do: 'row', row: 'a', set: { Percentage: 60 } },
  { id: 'S8', do: 'button' },
  { id: 'S9', do: 'row', row: 'b', set: { NetDays: 45 } },
  { id: 'S10', do: 'row', row: 'b', set: { IsActive: 'N' } },
  { id: 'S11', do: 'row', row: 'a', set: { Percentage: 100 } },
  { id: 'S12', do: 'delrow', row: 'b' },
  { id: 'S13', do: 'row', row: 'a', set: { Percentage: 33.33 } },
  { id: 'S14', do: 'newrow', row: 'c', set: { Percentage: 33.33, NetDays: 30 } },
  { id: 'S15', do: 'newrow', row: 'd', set: { Percentage: 33.34, NetDays: 60 } },
  { id: 'S16', do: 'delrow', row: 'd' },
  { id: 'S17', do: 'button' },
  { id: 'S18', do: 'delrow', row: 'c' },
  { id: 'S19', do: 'delrow', row: 'a' },
  { id: 'S20', do: 'term', set: { NetDays: -1 } },
];
(async () => {
  let term = null; const rowId = {}, answers = [];
  const state = () => ({ term: pg(`select isvalid from adempiere.c_paymentterm where c_paymentterm_id=${term}`)[0][0],
    rows: pg(`select c_payschedule_id,percentage,isactive,isvalid from adempiere.c_payschedule where c_paymentterm_id=${term} order by c_payschedule_id`)
      .map(r => ({ row: Object.keys(rowId).find(k => rowId[k] === +r[0]) || '?', percentage: String(Number(r[1])), stored: r[1], isactive: r[2], isvalid: r[3] })) });
  for (const s of STEPS) {
    let ok = true, msg = null;
    try {
      if (s.do === 'newterm') term = +(await crud('create_data', 'Create', 'C_PaymentTerm', 0, { ...TERM, Value: 'G14' + tag, Name: 'G14-' + tag })).StandardResponse['@RecordID'];
      else if (s.do === 'term') await crud('update_data', 'Update', 'C_PaymentTerm', term, s.set.Name ? { Name: 'G14-' + tag + '-' + s.set.Name } : s.set);
      else if (s.do === 'newrow') rowId[s.row] = +(await crud('create_data', 'Create', 'C_PaySchedule', 0, { ...ROW, C_PaymentTerm_ID: term, ...s.set })).StandardResponse['@RecordID'];
      else if (s.do === 'row') await crud('update_data', 'Update', 'C_PaySchedule', rowId[s.row], s.set);
      else if (s.do === 'delrow') await crud('delete_data', 'Delete', 'C_PaySchedule', rowId[s.row]);
      else if (s.do === 'button') { const r = await ad.runProcess(cfg, 'Bridge_RunProcess_PaymentTermValidate', { AD_Menu_ID: 0 }, term); ok = r.ok; msg = r.ok ? r.summary : r.error; }
    } catch (e) { ok = false; msg = text(e); }
    if (s.do === 'newterm' && !term) { console.log('§PAYTERM_LEGACY_VERDICT INCONCLUSIVE no term created: ' + msg); process.exit(2); }
    const a = { id: s.id, ok, msg, ...state() }; answers.push(a);
    console.log(`§PAYTERM_LEGACY step=${s.id} ${s.do}${s.row ? ' ' + s.row : ''} ${JSON.stringify(s.set || {})} ok=${ok} term=${a.term} rows=${a.rows.map(r => r.row + ':' + r.stored + '/' + r.isactive + '/' + r.isvalid).join(' ')} msg=${JSON.stringify(msg)}`);
  }
  for (const k of Object.keys(rowId)) if (pg(`select 1 from adempiere.c_payschedule where c_payschedule_id=${rowId[k]}`).length) await crud('delete_data', 'Delete', 'C_PaySchedule', rowId[k]);
  let del = 'ok'; try { await crud('delete_data', 'Delete', 'C_PaymentTerm', term); } catch (e) { del = text(e); }
  console.log(`§PAYTERM_LEGACY_CLEANUP term=${term} delete=${del} left_terms=${pg("select count(*) from adempiere.c_paymentterm where name like 'G14-%'")[0][0]} left_rows=${pg(`select count(*) from adempiere.c_payschedule where c_paymentterm_id=${term}`)[0][0]}`);
  if (OUT) fs.writeFileSync(OUT, JSON.stringify({ source: 'legacy iDempiere pilot, scripts/bridge/payterm_legacy.js', term: TERM, row: ROW, steps: STEPS, answers }, null, 1) + '\n');
  console.log(`§PAYTERM_LEGACY_VERDICT RECORDED steps=${answers.length} of ${STEPS.length} invalid_seen=${answers.filter(a => a.term === 'N').length} refused=${answers.filter(a => !a.ok).length}`);
})().catch(e => { console.log('§PAYTERM_LEGACY_VERDICT INCONCLUSIVE crash ' + (e.stack || e)); process.exit(2); });
