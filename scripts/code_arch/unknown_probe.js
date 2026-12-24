'use strict';
// probe (read-only): of the statements the Code Dictionary cannot judge for want of a table (UNKNOWN no_table), how many name a table the BOOTED kernel has?
const path = require('path'), fs = require('fs'), os = require('os'), ROOT = process.argv[2];
(async () => {
  const P = require(path.join(ROOT, 'witness_kit', 'paths.js')); process.env.SQLJS = process.env.SQLJS || P.nodeModule('sql.js');
  const l = console.log; console.log = () => {}; const K = await require(path.join(ROOT, 'erp', 'ws_kernel.js')).load(); console.log = l;
  const SQL = await require(process.env.SQLJS)();
  const kern = new Set(K.q("SELECT lower(name) AS n FROM sqlite_master WHERE type IN ('table','view')").map(r => r.n));
  const seed = new SQL.Database(fs.readFileSync(path.join(ROOT, 'erp', 'ad_seed.db'))), seedT = new Set(); const st = seed.prepare("SELECT lower(name) FROM sqlite_master WHERE type IN ('table','view')"); while (st.step()) seedT.add(st.get()[0]); st.free();
  const d = new SQL.Database(fs.readFileSync(path.join(os.homedir(), '.cache', 'bim_code_facts', 'code_facts.db')));
  const rows = []; const s2 = d.prepare("SELECT a.Name AS app, t.File, lower(t.TableName) AS tn, t.Why FROM CF_TableAccess t JOIN CF_App a USING (CF_App_ID) WHERE t.Certainty = 'UNKNOWN'"); while (s2.step()) rows.push(s2.getAsObject()); s2.free();
  const by = {}; let noTable = 0, inKernel = 0; const tabs = {};
  rows.forEach(r => { by[r.app] = (by[r.app] || 0) + 1; if (/no_table|no such table/i.test(r.Why || '')) { noTable++; if (kern.has(r.tn)) { inKernel++; tabs[r.tn] = (tabs[r.tn] || 0) + 1; } } });
  const top = Object.keys(tabs).sort((a, b) => tabs[b] - tabs[a]).slice(0, 12).map(t => t + '=' + tabs[t]).join(' ');
  console.log('§UNKNOWN_PROBE unknown_rows=' + rows.length + ' by_app=' + JSON.stringify(by) + ' no_table_rows=' + noTable + ' of_those_table_in_booted_kernel=' + inKernel + ' kernel_tables=' + kern.size + ' seed_tables=' + seedT.size + ' kernel_only=' + [...kern].filter(t => !seedT.has(t)).length);
  console.log('§UNKNOWN_PROBE top_tables_the_kernel_has: ' + top);
  const why = {}; rows.forEach(r => { const k = String(r.Why || '').replace(/[:(].*$/, '').slice(0, 40); why[k] = (why[k] || 0) + 1; }); console.log('§UNKNOWN_PROBE why=' + JSON.stringify(why));
  process.exit(0);
})().catch(e => { console.log('§UNKNOWN_PROBE ERROR ' + (e && e.stack || e)); process.exit(1); });
