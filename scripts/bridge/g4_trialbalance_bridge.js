#!/usr/bin/env node
// ⚠ DO NOT REMOVE — W-TB1-BRIDGE (prompts/SQLiteIDEMPIERE.md §G4-SPEC, bridge arm). READ THE LOG after every run: the verdict is the §TB1B_VERDICT line; the exit code is not evidence.
// THE ISSUE it proves/disproves (G4): does the twin's ONE Trial Balance (bim-ootb erp/ad_process.js, the TrialBalance.java port) give the rows legacy's OWN TrialBalance.java gives,
//   over the same Fact_Acct? ORACLE = the pilot server: AD_Process 310 run through the stock run_process WebService (type Bridge_RunProcess_TrialBalance, pilot/ws_g4_trialbalance.sql),
//   then its T_TrialBalance rows for that AD_PInstance (pilot postgres, read only). TWIN = the twin handler over a sql.js copy of the pilot's client-11 Fact_Acct + C_ElementValue +
//   AD_Message. Per case: rows keyed (LevelNo, Account_ID, Fact_Acct_ID) with AmtAcctDr/Cr, Qty, DateAcct. INCONCLUSIVE (never PASS) when legacy left no rows or the pilot is down.
// Env: BRIDGE_OOTB = a current bim-ootb worktree (the twin code under test); BRIDGE_PROCESS_TIMEOUT_MS=1200000 for the whole-year case (legacy takes > 5 min). Command: node scripts/bridge/g4_trialbalance_bridge.js 2>&1 | tee build/erp/logs_g4/tb1_bridge.log
'use strict';
const path = require('path'), cp = require('child_process');
const ad = require('./ad_client.js');
const OOTB = process.env.BRIDGE_OOTB; if (!OOTB) { console.log('§TB1B_VERDICT INCONCLUSIVE (set BRIDGE_OOTB to a current bim-ootb worktree)'); process.exit(2); }
const ERP = path.join(OOTB, 'erp'), DB = process.env.PILOT_DB || 'idempiere_pilot', CLIENT = 11;
function pg(sql) { return cp.execFileSync('docker', ['exec', 'postgres', 'psql', '-X', '-q', '-At', '-F', '\t', '-U', 'postgres', '-d', DB, '-c', 'SET search_path TO adempiere; ' + sql], { encoding: 'utf8', maxBuffer: 1 << 28, stdio: ['ignore', 'pipe', 'pipe'] }).split('\n').filter(l => l && l !== 'SET').map(l => l.split('\t')); }
const cents = v => Math.round(Number(v || 0) * 100);
const say = s => console.log(s);
let judged = 0, failed = 0;
function check(k, rule, ok, info) { judged++; if (!ok) failed++; say('  §TB1B_CHECK key=' + k + ' ' + (ok ? 'OK' : 'FAIL') + ' rule="' + rule + '"' + (ok ? '' : ' got=' + JSON.stringify(info).slice(0, 1500))); }

(async function main() {
  const cfg = ad.cfgFromEnv();
  // the twin's db: the pilot's own rows (client 11), in sql.js
  const initSqlJs = require(path.join(OOTB, 'node_modules', 'sql.js')), SQL = await initSqlJs(), db = new SQL.Database();
  const FCOLS = ['fact_acct_id', 'ad_client_id', 'ad_org_id', 'c_acctschema_id', 'account_id', 'datetrx', 'dateacct', 'c_period_id', 'ad_table_id', 'record_id', 'line_id', 'gl_category_id', 'gl_budget_id', 'c_tax_id',
    'm_locator_id', 'postingtype', 'c_currency_id', 'amtsourcedr', 'amtsourcecr', 'amtacctdr', 'amtacctcr', 'c_uom_id', 'qty', 'm_product_id', 'c_bpartner_id', 'ad_orgtrx_id', 'c_locfrom_id', 'c_locto_id',
    'c_salesregion_id', 'c_project_id', 'c_campaign_id', 'c_activity_id', 'user1_id', 'user2_id', 'a_asset_id', 'description'];
  db.run('CREATE TABLE fact_acct (' + FCOLS.map(c => c + (/date|description|postingtype/.test(c) ? ' TEXT' : ' NUMERIC')).join(',') + ')');   // typed like the twin's fact_acct: untyped columns kept psql's text and matched nothing
  const facts = pg("SELECT " + FCOLS.map(c => /date/.test(c) ? "to_char(" + c + ",'YYYY-MM-DD HH24:MI:SS')" : c).join(',') + ' FROM fact_acct WHERE ad_client_id=' + CLIENT);
  const ins = db.prepare('INSERT INTO fact_acct VALUES (' + FCOLS.map(() => '?').join(',') + ')');
  facts.forEach(r => ins.run(r.map(v => v === '' ? null : v))); ins.free();
  db.run('CREATE TABLE c_elementvalue (c_elementvalue_id NUMERIC, ad_client_id NUMERIC, value TEXT, accounttype TEXT, issummary TEXT)');
  pg('SELECT c_elementvalue_id, ad_client_id, value, accounttype, issummary FROM c_elementvalue WHERE ad_client_id IN (0,' + CLIENT + ')').forEach(r => db.run('INSERT INTO c_elementvalue VALUES (?,?,?,?,?)', r));
  db.run('CREATE TABLE c_period (c_period_id NUMERIC, startdate TEXT, enddate TEXT)');   // the Period parameter's window (setDateAcct :250-262)
  pg("SELECT c_period_id, to_char(startdate,'YYYY-MM-DD HH24:MI:SS'), to_char(enddate,'YYYY-MM-DD HH24:MI:SS') FROM c_period WHERE ad_client_id=" + CLIENT).forEach(r => db.run('INSERT INTO c_period VALUES (?,?,?)', r));
  db.run('CREATE TABLE ad_message (value, msgtext)'); pg("SELECT value, msgtext FROM ad_message WHERE value='opening.balance'").forEach(r => db.run('INSERT INTO ad_message VALUES (?,?)', r));
  const q = (sql) => { const res = db.exec(sql); return res.length ? res[0].values.map(v => { const o = {}; res[0].columns.forEach((c, i) => { o[c] = v[i]; }); return o; }) : []; };
  global.window = global.window || {};
  const AP = require(path.join(ERP, 'ad_process.js')); AP.installDefaultHandlers(null);
  const H = AP.REGISTRY['org.compiere.report.TrialBalance'];
  say('§TB1B_CONFIG pilot=' + cfg.base + ' db=' + DB + ' client=' + CLIENT + ' facts=' + facts.length + ' ootb=' + OOTB);
  // cases: the busiest period's month of schema 101, and the same with an earlier start (opening lines + details)
  const busy = pg("SELECT to_char(date_trunc('month', dateacct),'YYYY-MM-DD'), to_char(date_trunc('month', dateacct) + interval '1 month' - interval '1 day','YYYY-MM-DD'), count(*) FROM fact_acct WHERE ad_client_id=11 AND c_acctschema_id=101 AND postingtype='A' GROUP BY 1,2 ORDER BY 3 DESC LIMIT 1")[0];
  const cases = [{ name: 'busiest-month', as: 101, from: busy[0], to: busy[1] }, { name: 'whole-year', as: 101, from: busy[0].slice(0, 4) + '-01-01', to: busy[0].slice(0, 4) + '-12-31' }, { name: 'period-param', as: 101, period: +pg("SELECT p.c_period_id FROM c_period p JOIN c_year y ON y.c_year_id=p.c_year_id WHERE y.c_calendar_id=(SELECT c_calendar_id FROM ad_clientinfo WHERE ad_client_id=11) AND p.periodtype='S' AND p.startdate <= '" + busy[0] + "'::timestamp - interval '1 month' AND p.enddate >= '" + busy[0] + "'::timestamp - interval '1 month'")[0][0] }];   // the month before (C_Period_ID parameter, setDateAcct :250-262)
  for (const c of cases) {
    const before = +pg('SELECT COALESCE(MAX(ad_pinstance_id),0) FROM ad_pinstance WHERE ad_process_id=310')[0][0];
    let r; try { r = await ad.runProcess(cfg, 'Bridge_RunProcess_TrialBalance', (c.period ? { C_AcctSchema_ID: c.as, PostingType: 'A', C_Period_ID: c.period } : { C_AcctSchema_ID: c.as, PostingType: 'A', DateAcct: c.from, DateAcct_2: c.to })); }
    catch (e) { say('§TB1B_LEGACY case=' + c.name + ' threw ' + e.message); check(c.name + '.legacy', 'legacy runs AD_Process 310 through WS', false, { err: e.message }); continue; }
    const pi = +pg('SELECT COALESCE(MAX(ad_pinstance_id),0) FROM ad_pinstance WHERE ad_process_id=310')[0][0];
    const leg = pi > before ? pg("SELECT levelno, account_id, fact_acct_id, amtacctdr, amtacctcr, qty, to_char(dateacct,'YYYY-MM-DD') FROM t_trialbalance WHERE ad_pinstance_id=" + pi)
      .map(x => ({ k: x[0] + '|' + x[1] + '|' + x[2], dr: cents(x[3]), cr: cents(x[4]), qty: Number(x[5]) || 0, day: x[6] })) : [];
    const tw = H.fn({ query: q, clientId: CLIENT, today: new Date().toISOString().slice(0, 10) }, { params: c.period ? { C_AcctSchema_ID: c.as, PostingType: 'A', C_Period_ID: c.period } : { C_AcctSchema_ID: c.as, PostingType: 'A', DateAcct: { v: c.from, vTo: c.to } } });
    if (!tw.ok) say('§TB1B_TWIN case=' + c.name + ' refused: ' + tw.message);
    const twin = tw.ok ? tw.result.view.rows.map(x => ({ k: x.levelno + '|' + x.account_id + '|' + x.fact_acct_id, dr: cents(x.amtacctdr), cr: cents(x.amtacctcr), qty: Number(x.qty) || 0, day: String(x.dateacct || '').slice(0, 10) })) : [];
    const L = new Map(leg.map(x => [x.k, x])), T = new Map(twin.map(x => [x.k, x])), bad = [];
    new Set([...L.keys(), ...T.keys()]).forEach(k => { const a = T.get(k), b = L.get(k); if (!a || !b) { bad.push(k + (a ? ' only in twin' : ' missing in twin')); return; }
      ['dr', 'cr', 'qty', 'day'].forEach(f => { if (String(a[f]) !== String(b[f])) bad.push(k + ' ' + f + ' twin ' + a[f] + ' legacy ' + b[f]); }); });
    const lv = rows => rows.reduce((o, x) => { const n = x.k.split('|')[0]; o[n] = (o[n] || 0) + 1; return o; }, {});
    say('§TB1B_CASE ' + c.name + ' schema=' + c.as + ' window=' + (c.period ? 'C_Period_ID ' + c.period + ' (twin ' + (tw.result ? tw.result.from + '..' + tw.result.to : '-') + ')' : c.from + '..' + c.to) + ' pinstance=' + pi + ' ws_ok=' + r.ok + (r.error ? ' ws_error="' + String(r.error).slice(0, 120) + '"' : '') +
      ' legacyRows=' + leg.length + ' ' + JSON.stringify(lv(leg)) + ' twinRows=' + twin.length + ' ' + JSON.stringify(lv(twin)) + ' diffs=' + bad.length);
    if (!leg.length) { say('§TB1B_CASE ' + c.name + ' INCONCLUSIVE legacy left no T_TrialBalance rows'); continue; }
    check(c.name, 'twin rows == legacy T_TrialBalance rows of AD_PInstance ' + pi + ' (LevelNo/Account/Fact_Acct; Dr, Cr, Qty, DateAcct)', bad.length === 0, { bad: bad.slice(0, 10) });
  }
  say('§TB1B_VERDICT ' + (!judged ? 'INCONCLUSIVE' : failed ? 'FAIL' : 'PASS') + ' judged=' + judged + ' failed=' + failed);
  process.exit(!judged ? 2 : failed ? 1 : 0);
})().catch(e => { say('§TB1B_VERDICT INCONCLUSIVE judged=' + judged + ' failed=' + failed + ' (harness: ' + (e && e.stack || e) + ')'); process.exit(2); });
