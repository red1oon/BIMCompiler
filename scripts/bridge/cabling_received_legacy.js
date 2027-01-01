// ⚠ DO NOT REMOVE — W-CABLING-RECEIVED (prompts/datacentre_cabling.md §B7 part 6, §A0b). READ THE LOG. PILOT ONLY (:8088). Snapshot before, restore after.
// ISSUE it proves or disproves: "a contractor's order is received in part and nobody can say what the real iDempiere holds then, so the Dashboard's 'Work received' has no judge".
// Needs on the pilot: pilot/ws_cabling_genpo.sql (Generate PO by its menu). For the page's own read also the CAPEX rows and read types of the tree OOTB (202701011800_CAPEX-WORK-RECEIVED.sql, 202701011810_CAPEX-WS-WORK.sql) and a restart.
// Three sources for each figure: my own count from the raw rows (whole numbers, no SQL sum), the seven measure statements of MEASURES (PostgreSQL), and the page's computation on what the web service gives.
// Env: MEASURES=<measures.sql of the Dashboard's builder>  OOTB=<bim-ootb tree that holds capex/ with the seven rows>; without one of them its rows are INCONCLUSIVE.
// CONTROL rows: a wrong measure must NOT give the figure. They are part of the verdict.
'use strict';
const { execFileSync } = require('child_process'), fs = require('fs'), path = require('path'), ad = require('./ad_client'), cfg = ad.cfgFromEnv(), J = JSON.stringify;
if (!/^http:\/\/(localhost|127\.0\.0\.1):8088$/.test(cfg.base)) { console.error('§RCV pilot only'); process.exit(2); }
const psql = (args, input) => execFileSync('docker', ['exec', '-i', 'postgres', 'psql', '-U', 'postgres', '-d', 'idempiere_pilot', '-qtAF', '\u0001', '-v', 'ON_ERROR_STOP=1', ...args], { encoding: 'utf8', input, maxBuffer: 1 << 28 });
const pg = sql => psql(['-c', 'set search_path=adempiere;' + sql]).trim().split('\n').filter(Boolean).map(l => l.split('\u0001'));
const rows = sql => JSON.parse(psql(['-c', `set search_path=adempiere; select coalesce(json_agg(to_jsonb(x)),'[]') from (${sql}) x`]));
const d = new Date(), DAY = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`, NOW = DAY + ' 00:00:00';
const ORG = 11, WH = 103, LOC = 101, VENDOR = 120, PLV = 103, out = s => process.stdout.write(s + '\n');   // Seed Farm Inc.: purchase price list 102 (USD), its newest version 103
let ok = 0, bad = 0, un = 0;
const chk = (n, got, want) => { const y = J(got) === J(want); y ? ok++ : bad++; out(`§RCV_CHECK ${y ? 'OK  ' : 'DIFF'} ${n} got=${J(got)} expected=${J(want)}`); };
const ctl = (n, wrong, right) => { const y = J(wrong) !== J(right); y ? ok++ : bad++; out(`§RCV_CONTROL ${y ? 'OK  ' : 'DIFF'} ${n}: the wrong one says ${J(wrong)}, the right one ${J(right)}`); };
const none = (n, why) => { un++; out(`§RCV_CHECK INCONCLUSIVE ${n} ${why}`); };
const create = async (type, t, v) => Number((await ad.call(cfg, 'create_data', { ModelCRUD: { serviceType: type, TableName: t, RecordID: 0, Action: 'Create', DataRow: { field: Object.entries(v).map(([k, x]) => ({ '@column': k, val: String(x) })) } } })).StandardResponse['@RecordID']);
const act = async (t, id, a) => { const r = await ad.docAction(cfg, 'Pilot_setDocAction_' + t, t, id, a).catch(e => ({ ok: false, error: e.message })), s = pg(`select docstatus from ${t} where ${t}_id=${id}`)[0][0]; out(`§RCV_DOC ${t} ${id} ${a} ok=${r.ok} status=${s} error=${String(r.error || '').slice(0, 260)}`); return s; };

// ── my own count: raw rows, whole numbers (quantity and price to 6 decimals, money to 2) ──
const dec = (v, sc) => { const m = /^(-?)(\d+)(?:\.(\d+))?$/.exec(String(v)); if (!m) throw new Error('not a plain decimal: ' + v); const f = (m[3] || '').replace(/0+$/, '').padEnd(sc, '0'); if (f.length > sc) throw new Error('too many decimals: ' + v); return BigInt(m[1] + m[2] + f); };
const txt = (b, sc) => { const s = String(b < 0n ? -b : b).padStart(sc + 1, '0'), f = s.slice(-sc).replace(/0+$/, ''); return (b < 0n ? '-' : '') + s.slice(0, -sc) + (f ? '.' + f : ''); };
function count(pid, phase, o) {
  o = Object.assign({ status: ['CO'], money: l => dec(l.linenetamt, 12), desc: true }, o);
  const pl = rows(`select c_projectphase_id, c_orderpo_id, m_product_id, description from c_projectline where c_project_id=${pid}`);
  const ls = rows(`select l.c_order_id, l.m_product_id, l.description, l.qtyordered::text, l.qtydelivered::text, l.priceactual::text, l.linenetamt::text, h.docstatus, h.issotrx from c_orderline l join c_order h using(c_order_id) where h.c_project_id=${pid}`).filter(l => l.issotrx === 'N' && o.status.includes(l.docstatus));
  const of = l => { const s = new Set(pl.filter(p => p.c_orderpo_id === l.c_order_id && p.m_product_id === l.m_product_id && (!o.desc || (p.description || '') === (l.description || ''))).map(p => p.c_projectphase_id || 0)); return s.size === 1 ? [...s][0] : 0; };
  const mine = phase == null ? ls : ls.filter(l => of(l) === phase); if (!mine.length) return { received: '', ordered: '', share: '' };
  const r = mine.reduce((a, l) => a + dec(l.qtydelivered, 6) * dec(l.priceactual, 6), 0n), w = mine.reduce((a, l) => a + o.money(l), 0n);
  return { received: txt(r, 12), ordered: txt(w, 12), share: w > 0n ? txt((r * 2000000n + w) / (2n * w), 6) : '' };
}
// ── the Dashboard's seven statements, as they stand in the file ──
const MEAS = process.env.MEASURES && fs.existsSync(process.env.MEASURES) ? fs.readFileSync(process.env.MEASURES, 'utf8') : null;
const norm = s => s === '' ? '' : String(s).includes('.') ? String(s).replace(/0+$/, '').replace(/\.$/, '') : String(s);
function measures(pid, phase, change) {
  let t = MEAS; if (change) { const u = t.replaceAll(change[0], change[1]); if (u === t) throw new Error('the change found nothing: ' + change[0]); t = u; }
  const r = psql(['-v', 'cur=100', '-v', 'phase=' + (phase || 0), '-v', 'project=' + pid, '-f', '-'], t).replace(/\n$/, '').split('\n').map(norm); if (r.length !== 7) throw new Error('seven figures expected, got ' + J(r));
  return { whole: { received: r[0], ordered: r[1], share: r[2] }, phase: { received: r[3], ordered: r[4], share: r[5] }, doubtful: r[6] };
}

(async () => {
  const tag = 'CABLE_RCV_' + Date.now().toString(36);
  const prod = async s => { const id = await create('Bridge_createData_M_Product', 'M_Product', { Value: tag + ':' + s, Name: tag + ' ' + s, M_Product_Category_ID: 105, C_UOM_ID: 100, C_TaxCategory_ID: 107, ProductType: 'S', IsStocked: 'N', IsPurchased: 'Y', IsSold: 'N' }); return id; };
  const P = { pull: await prod('pull'), test: await prod('test') }, price = { pull: 4, test: 25 };
  for (const k of Object.keys(P)) {   // fixture by SQL: the contractor and his price (the one thing a person adds by hand)
    pg(`insert into m_product_po (m_product_id,c_bpartner_id,ad_client_id,ad_org_id,isactive,created,createdby,updated,updatedby,iscurrentvendor,c_currency_id,pricelist,pricepo,vendorproductno,m_product_po_uu) values (${P[k]},${VENDOR},11,0,'Y',now(),100,now(),100,'Y',100,${price[k]},${price[k]},'${tag}:${k}',gen_random_uuid())`);
    pg(`insert into m_productprice (m_pricelist_version_id,m_product_id,ad_client_id,ad_org_id,isactive,created,createdby,updated,updatedby,pricelist,pricestd,pricelimit,m_productprice_id,m_productprice_uu) values (${PLV},${P[k]},11,0,'Y',now(),100,now(),100,${price[k]},${price[k]},${price[k]},nextidfunc((select ad_sequence_id from ad_sequence where name='M_ProductPrice' and istableid='Y')::int,'N'::varchar),gen_random_uuid())`);
  }
  const project = async (name, lines) => {
    const id = await create('BridgeCreateCProject', 'C_Project', { Value: tag + name, Name: tag + name, C_Currency_ID: 100, ProjectLineLevel: 'P', ProjInvoiceRule: '-', IsCommitment: 'N' }), ph = [];
    for (const [s, n] of [[10, 'Pulling'], [20, 'Testing']]) ph.push(await create('BridgeCreateCProjectPhase', 'C_ProjectPhase', { C_Project_ID: id, SeqNo: s, Name: n }));
    let i = 0; for (const [p, k, q, t] of lines) await create('BridgeCreateCProjectLine', 'C_ProjectLine', { C_Project_ID: id, C_ProjectPhase_ID: ph[p], Line: (i += 10), M_Product_ID: P[k], PlannedQty: q, PlannedPrice: 1, Description: t });
    pg(`update c_project set salesrep_id=101, m_warehouse_id=103, c_paymentterm_id=105 where c_project_id=${id}`);   // fixture by SQL: the three fields of §B7.4
    const r = await ad.runProcess(cfg, 'Bridge_RunProcess_ProjectGenPO', { C_Project_ID: id, ConsolidateDocument: 'Y' }), o = pg(`select c_order_id from c_order where c_project_id=${id}`).map(x => +x[0]);
    out(`§RCV_GENPO ${name} project=${id} phases=${ph} ok=${r.ok} error=${r.error || ''} orders=${J(o)}`); if (!r.ok || o.length !== 1) throw new Error('Generate PO did not make the one order: nothing to judge');
    return { id, ph, o: o[0] };
  };
  const lineOf = (p, t) => pg(`select l.c_orderline_id, l.m_product_id, l.c_uom_id, h.c_bpartner_location_id from c_orderline l join c_order h using(c_order_id) where h.c_order_id=${p.o} and l.m_product_id=${P[t.split(':')[0]]} and l.description='${t.split(':')[1]}'`)[0];   // t = 'pull:run 1'
  const receive = async (p, list) => {
    const io = await create('Pilot_createData_M_InOut', 'M_InOut', { AD_Org_ID: ORG, C_DocType_ID: 122, MovementType: 'V+', IsSOTrx: 'N', C_Order_ID: p.o, C_BPartner_ID: VENDOR, C_BPartner_Location_ID: lineOf(p, list[0][0])[3], M_Warehouse_ID: WH, C_Project_ID: p.id, MovementDate: NOW, DateAcct: NOW }); let n = 0;
    for (const [t, q] of list) { const l = lineOf(p, t); await create('Pilot_createData_M_InOutLine', 'M_InOutLine', { AD_Org_ID: ORG, M_InOut_ID: io, Line: (n += 10), C_OrderLine_ID: l[0], M_Product_ID: l[1], M_Locator_ID: LOC, QtyEntered: q, MovementQty: q }); }
    if (await act('M_InOut', io, 'CO') !== 'CO') throw new Error('the receipt did not complete'); return io;
  };
  const shape = p => pg(`select l.description, l.qtyentered::float8, l.qtyordered::float8, l.qtydelivered::float8, l.qtyreserved::float8, l.qtylostsales::float8, l.priceactual::float8, l.linenetamt::float8, coalesce(l.c_project_id::text,'none'), coalesce(l.c_projectphase_id::text,'none'), h.docstatus, h.grandtotal::float8 from c_orderline l join c_order h using(c_order_id) where h.c_order_id=${p.o} order by l.line`);

  const one = await project('_ONE', [[0, 'pull', 100, 'run 1']]), two = await project('_TWO', [[0, 'pull', 60, 'run 2'], [0, 'pull', 12, 'run 3'], [1, 'pull', 10, 'run 9'], [1, 'test', 2, 'run 2']]);
  if (await act('C_Order', one.o, 'CO') !== 'CO' || await act('C_Order', two.o, 'CO') !== 'CO') throw new Error('the orders did not complete: nothing to judge');
  const say = (s, p) => shape(p).forEach(x => out(`§RCV_LINE ${s} (text|entered|ordered|delivered|reserved|lostsales|price|linenet|project|phase|status|grandtotal) ${x.join('|')}`));
  say('ONE ordered', one); say('TWO ordered', two);
  chk('the order lines of Generate PO carry neither project nor phase', shape(one).concat(shape(two)).map(x => x[8] + '/' + x[9]), Array(5).fill('none/none'));
  chk('the project lines name their order', pg(`select count(*) from c_projectline where c_project_id in (${one.id},${two.id}) and c_orderpo_id in (${one.o},${two.o})`)[0][0], '5');

  const A = process.env.OOTB && path.join(process.env.OOTB, 'capex/adapters.js'); let page = null;
  if (A && fs.existsSync(A)) {
    const R = f => require(path.join(process.env.OOTB, f)), log = console.log; const KIT = R('witness_kit/paths.js'), SQL = await require(KIT.nodeModule('sql.js'))(), AD = R('capex/adapters.js'), T = R('capex/tiles.js'), PT = R('capex/pa_tiles.js');
    const deps = { SQL, GE: R('erp/goal_engine.js'), AC: R('erp/ad_callout.js'), T, A: AD, log: () => {} }; ['support', 'support_stock', 'views', 'currency', 'uom', 'pricing', 'tax', 'sqlfn'].forEach(m => R('erp/callouts/' + m + '.js'));
    page = { AD, read: async () => { console.log = () => {}; try { return await AD.loadLegacy(cfg); } finally { console.log = log; } }, detail: (data, pid) => { console.log = () => {}; try { return T.projectDetail(data, { today: DAY }, pid, (d2, f2) => PT.compute(deps, d2, f2)); } finally { console.log = log; } } };
  }
  // the page writes '100:160.00' and '100:0.4000'; the count is brought to the same two and four places
  const fix = (s, n) => { const b = dec(s, 12), u = 10n ** BigInt(12 - n), r = (b * 2n + u) / (2n * u), t = String(r).padStart(n + 1, '0'); return '100:' + t.slice(0, -n) + '.' + t.slice(-n); }, asPage = c => c.received === '' ? ['no data', 'no data', 'no data'] : [fix(c.received, 2), fix(c.ordered, 2), fix(c.share, 4)];
  const judge = async (step, p, fixed) => {
    const w = count(p.id, null), ph = p.ph.map(x => count(p.id, x));
    if (fixed) chk(step + ': my count, whole and by phase', [w, ...ph].map(x => [x.received, x.ordered, x.share]), fixed);
    if (MEAS) p.ph.forEach((x, i) => { const m = measures(p.id, x); if (!i) chk(step + ': the measure rows on PostgreSQL, whole', m.whole, w); chk(`${step}: the measure rows, phase ${i + 1}`, m.phase, ph[i]); if (!i) chk(step + ': doubtful lines', m.doubtful, '0'); });
    else none(step + ': the measure rows', 'MEASURES names no file');
    if (!page) return none(step + ': the page', 'OOTB names no tree with capex/');
    const data = await page.read(), miss = ['orders', 'orderlines', 'lines', 'pacalc'].filter(e => data.unavailable.includes(e) || data.meta['lacks_' + e]);
    out(`§RCV_READ ${step} orders=${data.orders.length} orderlines=${data.orderlines.length} projectlines=${data.lines.length} measure rows=${data.pacalc.length} unavailable=${J(data.unavailable)} lacks=${J(miss.map(e => [e, data.meta['lacks_' + e] || data.meta['err_' + e]]))}`);
    if (miss.length) return none(step + ': the page', 'the web service does not serve ' + J(miss));
    const mine = new Set(pg(`select l.c_orderline_id from c_orderline l join c_order h using(c_order_id) where h.c_project_id=${p.id}`).map(x => x[0])); chk(step + ': the web service gives every order line of the project', data.orderlines.filter(l => mine.has(String(l.C_OrderLine_ID))).length, mine.size);
    const k = page.detail(data, p.id), v = x => x && [x.received, x.ordered, x.share];
    chk(step + ": the page's computation on the web-service read, whole and by phase", [v(k.work), ...['Pulling', 'Testing'].map(n => v((k.phases.find(x => x.name === n) || {}).work))], [w, ...ph].map(asPage));
  };
  const Z = ['', '', ''];
  await judge('ONE ordered', one, [['0', '400', '0'], ['0', '400', '0'], Z]);
  const r1 = await receive(one, [['pull:run 1', 40]]); say('ONE received 40', one);
  await judge('ONE received 40 of 100', one, [['160', '400', '0.4'], ['160', '400', '0.4'], Z]);
  await receive(two, [['pull:run 2', 15], ['pull:run 9', 10]]); say('TWO received', two);
  await judge('TWO received in part', two, [['100', '378', '0.26455'], ['60', '288', '0.208333'], ['40', '90', '0.444444']]);
  if (MEAS) {
    ctl('CONTROL ordered taken for delivered', measures(one.id, one.ph[0], ['ol.QtyDelivered', 'ol.QtyOrdered']).whole, count(one.id, null));
    ctl('CONTROL the description left out of the road to the phase', measures(two.id, two.ph[0], [" AND COALESCE(pl.Description,'')=COALESCE(ol.Description,'')", '']).phase, count(two.id, two.ph[0]));
  }
  if (await act('M_InOut', r1, 'RC') !== 'RE') throw new Error('the receipt was not reversed'); say('ONE reversed', one);
  await judge('ONE the receipt reversed', one, [['0', '400', '0'], ['0', '400', '0'], Z]);
  await receive(one, [['pull:run 1', 40]]);
  const s = await act('C_Order', one.o, 'CL'); say('ONE closed after 40 of 100', one); const c = shape(one)[0];
  chk('closed: status, and text | entered | ordered | delivered | reserved | lost sales | price | line net', [s, ...c.slice(0, 8)], ['CL', 'run 1 | Close (100)', '100', '40', '40', '0', '60', '4', '400']);
  await judge('ONE closed (the seven rows read CO only)', one, null);
  const CL = { status: ['CO', 'CL'] }, a = count(one.id, null, CL), b = count(one.id, one.ph[0], CL);
  out(`§RCV_FACT closed order, my count with CL let in: whole ${J(a)} · phase 1 ${J(b)} · "no phase" ${J(count(one.id, 0, CL))} (closing changed the description, so the road to the phase is broken)`);
  ctl('CONTROL closed: QtyOrdered x price as the ordered money gives another share than LineNetAmt', count(one.id, null, Object.assign({ money: l => dec(l.qtyordered, 6) * dec(l.priceactual, 6) }, CL)), a);
  await judge('TWO after ONE was closed: untouched', two, [['100', '378', '0.26455'], ['60', '288', '0.208333'], ['40', '90', '0.444444']]);
  out(`§RCV_RESULT ${bad ? 'DIFF' : un || !ok ? 'INCONCLUSIVE' : 'PASS'} ok=${ok} diff=${bad} inconclusive=${un}`);
})().catch(e => { out(`§RCV_RESULT INCONCLUSIVE stopped: ${e.stack} (ok=${ok} diff=${bad})`); process.exit(1); });
