// ⚠ DO NOT REMOVE — W-CABLING-GENPO (prompts/datacentre_cabling.md §A0). READ THE LOG. ISSUE: run as its MENU runs it (parameters, no record), what does legacy's Generate PO from Project (Project Management menu)
// need on the project, and does it make the order of ONE phase only? Measured: no Sales Representative = refused; no Warehouse = refused, the login's warehouse does NOT stand in. Pilot only. Needs pilot/ws_cabling_genpo.sql.
'use strict';
const { execFileSync } = require('child_process'), ad = require('./ad_client'), cfg = ad.cfgFromEnv();
if (!/:8088$/.test(cfg.base)) { console.error('§GPM pilot only'); process.exit(2); }
const pg = sql => execFileSync('docker', ['exec', '-i', 'postgres', 'psql', '-U', 'postgres', '-d', 'idempiere_pilot', '-tAF', '|', '-v', 'ON_ERROR_STOP=1', '-c', 'set search_path=adempiere;' + sql], { encoding: 'utf8' }).trim().split('\n').filter(l => l && l !== 'SET');
const mk = async (type, t, v) => Number((await ad.call(cfg, 'create_data', { ModelCRUD: { serviceType: type, TableName: t, RecordID: 0, Action: 'Create', DataRow: { field: Object.entries(v).map(([k, x]) => ({ '@column': k, val: String(x) })) } } })).StandardResponse['@RecordID']);
let ok = 0, bad = 0; const chk = (n, g, w) => { String(g) === String(w) ? ok++ : bad++; console.log(`§GPM_CHECK ${String(g) === String(w) ? 'OK  ' : 'DIFF'} ${n} got=${g} expected=${w}`); };
(async () => {
  const tag = 'CABLE_GP_' + Date.now().toString(36), prj = await mk('BridgeCreateCProject', 'C_Project', { Value: tag, Name: tag, C_Currency_ID: 100, ProjectLineLevel: 'P', ProjInvoiceRule: '-', IsCommitment: 'N' });
  const ph = []; for (const [s, n] of [[10, 'Pulling'], [20, 'Termination']]) ph.push(await mk('BridgeCreateCProjectPhase', 'C_ProjectPhase', { C_Project_ID: prj, SeqNo: s, Name: n }));
  for (const [i, p, q, d] of [[10, 0, 100, 'run 1'], [20, 0, 60, 'run 2'], [30, 1, 2, 'run 1 ends']]) await mk('BridgeCreateCProjectLine', 'C_ProjectLine', { C_Project_ID: prj, C_ProjectPhase_ID: ph[p], Line: i, M_Product_ID: 126, PlannedQty: q, PlannedPrice: 10, Description: d });
  console.log(`§GPM_INPUT project=${prj} warehouse/salesrep=${pg(`select coalesce(m_warehouse_id::text,'none')||'/'||coalesce(salesrep_id::text,'none') from c_project where c_project_id=${prj}`)[0]} login warehouse=${cfg.login.WarehouseID}`);
  const run = async () => { const r = await ad.runProcess(cfg, 'Bridge_RunProcess_ProjectGenPO', { C_Project_ID: prj, C_ProjectPhase_ID: ph[0], ConsolidateDocument: 'Y' }); console.log(`§GPM_RUN ok=${r.ok} summary=${JSON.stringify(r.summary)} log=${JSON.stringify(r.logs)} error=${r.error}`); return r; };
  const r0 = await run(); chk('no Sales Representative on the project: refused, 0 orders', !r0.ok && /Sales Representative/.test(r0.error) && pg(`select count(*) from c_order where c_project_id=${prj}`)[0] === '0', true);
  pg(`update c_project set salesrep_id=101 where c_project_id=${prj}`);   // fixture by SQL: no web service here writes this field
  const r1 = await run(); chk('no Warehouse on the project: refused, 0 orders (the login has one)', !r1.ok && /Warehouse/.test(r1.error) && pg(`select count(*) from c_order where c_project_id=${prj}`)[0] === '0', true);
  pg(`update c_project set m_warehouse_id=103 where c_project_id=${prj}`); await run();
  const o = pg(`select c_order_id, docstatus, issotrx, c_bpartner_id, m_warehouse_id, salesrep_id, m_pricelist_id, c_doctypetarget_id from c_order where c_project_id=${prj}`), l = pg(`select l.line, l.qtyordered::float8, l.priceactual::float8, coalesce(l.c_project_id::text,'none'), coalesce(l.c_projectphase_id::text,'none'), l.description from c_orderline l join c_order o using(c_order_id) where o.c_project_id=${prj} order by 1`);
  console.log('§GPM_ORDER (id|status|sotrx|vendor|warehouse|salesrep|pricelist|doctype) ' + o.join(' ; ')); l.forEach(x => console.log('§GPM_LINE (line|qty|price|project|phase|text) ' + x));
  chk('orders made', o.length, 1); chk('order lines = lines of the phase', l.length, 2); chk('order warehouse = the project\'s', (o[0] || '').split('|')[4], 103);
  chk('project lines that carry the order', pg(`select string_agg(line||':'||(c_orderpo_id is not null)::text, ',' order by line) from c_projectline where c_project_id=${prj}`)[0], '10:true,20:true,30:false');
  await run(); chk('second run adds 0 orders', pg(`select count(*) from c_order where c_project_id=${prj}`)[0], 1);
  // neither the project nor the vendor (of product 133) has a price list
  const p2 = await mk('BridgeCreateCProject', 'C_Project', { Value: tag + 'B', Name: tag + 'B', C_Currency_ID: 100, ProjectLineLevel: 'P', ProjInvoiceRule: '-', IsCommitment: 'N' });
  await mk('BridgeCreateCProjectLine', 'C_ProjectLine', { C_Project_ID: p2, Line: 10, M_Product_ID: 133, PlannedQty: 1, PlannedPrice: 10, Description: 'no list' }); pg(`update c_project set salesrep_id=101, m_warehouse_id=103, c_paymentterm_id=105 where c_project_id=${p2}`);
  console.log('§GPM_INPUT2 vendor|po list of product 133 = ' + pg("select p.c_bpartner_id||'|'||coalesce(b.po_pricelist_id::text,'none') from m_product_po p join c_bpartner b using(c_bpartner_id) where p.m_product_id=133 and p.isactive='Y' order by p.iscurrentvendor desc")[0]);
  const r2 = await ad.runProcess(cfg, 'Bridge_RunProcess_ProjectGenPO', { C_Project_ID: p2, ConsolidateDocument: 'Y' }); console.log(`§GPM_RUN2 ok=${r2.ok} error=${r2.error}`);
  chk('no price list anywhere: refused, 0 orders', !r2.ok && /Price ?List/i.test(r2.error || '') && pg(`select count(*) from c_order where c_project_id=${p2}`)[0] === '0', true);
  console.log(`§GPM_RESULT ${bad ? 'DIFF' : ok ? 'PASS' : 'INCONCLUSIVE'} ok=${ok} diff=${bad}`);
})().catch(e => { console.log('§GPM_RESULT INCONCLUSIVE ' + e.message); process.exit(1); });
