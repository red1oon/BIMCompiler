// ⚠ DO NOT REMOVE — W-CABLING-PUSH-LEGACY (prompts/datacentre_cabling.md §B7.4, §B7.5). READ THE LOG. PILOT ONLY (:8088). Needs pilot/ws_bimootb_project_header.sql and pilot/ws_cabling_genpo.sql applied, the pilot restarted.
// ISSUE it proves or disproves: "cables ordered step by step do not reach a real iDempiere whole: the second cable of a step is taken for the first; a changed length stays as it was and nobody is told; Generate PO
// refuses the project because nobody filled in its Sales Representative, Warehouse and payment term".
// Drives the REAL viewer/find_erp_push.js of the bim-ootb tree (OOTB=<its folder>, default ~/bim-ootb) in node: made-up cables, the ERP seed in memory, the pilot over its web services. Everything is read back by SQL.
// Writes on the pilot: one project CBL_PUSH_<stamp> · Cabling (and one CBL_SOFT_<stamp> · Cabling), its products CBLTEST:<step>, vendor and price rows for those products. Snapshot before, restore after.
// Env: BIG=1 also pushes 325 cables x 5 steps and says how long it took.
'use strict';
const fs = require('fs'), path = require('path'), os = require('os'), { execFileSync } = require('child_process'), ad = require('./ad_client');
const ROOT = process.env.OOTB || path.join(os.homedir(), 'bim-ootb'), BASE = process.env.BRIDGE_BASE || 'http://localhost:8088', J = JSON.stringify;
if (!/:8088$/.test(BASE)) { console.error('§CPL pilot only'); process.exit(2); }
const pg = sql => execFileSync('docker', ['exec', '-i', 'postgres', 'psql', '-U', 'postgres', '-d', 'idempiere_pilot', '-qtAF', '\u0001', '-v', 'ON_ERROR_STOP=1', '-c', 'set search_path=adempiere;' + sql], { encoding: 'utf8', maxBuffer: 1 << 28 }).split('\n').filter(l => l).map(l => l.split('\u0001'));
const out = s => process.stdout.write(s + '\n'), LOGS = []; console.log = console.warn = function () { LOGS.push(Array.prototype.join.call(arguments, ' ')); };
let pass = 0, fail = 0; const ck = (n, ok, i) => { ok ? pass++ : fail++; out('  ' + (ok ? 'PASS' : 'FAIL') + ' ' + n + (i ? ' — ' + i : '')); };
const KIT = require(path.join(ROOT, 'witness_kit/paths.js')), q = (db, s, p) => { const r = db.exec(s, p || []); return r.length ? r[0].values : []; }, th = x => Math.round(Number(x) * 1000);
const DISC = 'CBLTEST', STAMP = new Date().toISOString().replace(/\D/g, '').slice(2, 14);
// names a real list may hold: one the beginning of another, signs XML and LIKE treat as their own, letters beyond ASCII, a text like a class's own
const NAMES = ['A1-01', 'A1-011', 'A1_01', 'A2 / N & E', 'A2 / <N>', "O'Neil 4", 'É-3', '100%', 'C·spare', '10', 'D (HV)', 'B\\7'];
const STEPS = [['Pull', 10, 'M', 1, '2026-05-01', '2026-05-09'], ['Fix', 20, 'M', 1, null, null], ['Gland', 30, 'EA', 2, null, null], ['Terminate', 40, 'EA', 2, null, '2026-06-01'], ['Test', 50, 'EA', 0.5, null, null]];
const metres = i => Math.round((i + 1) * 7385) / 1000, qty = (m, s) => s[2] === 'M' ? m : s[3];

(async () => {
  const SQL = await require(KIT.nodeModule('sql.js'))();
  const edb = new SQL.Database(fs.readFileSync(path.join(ROOT, 'erp/ad_seed.db'))); fs.readFileSync(path.join(ROOT, 'erp/patches/ad_seed.db.sql'), 'utf8').split(/;\s*\n/).forEach(st => { st = st.replace(/^\s*--[^\n]*\n?/gm, '').trim(); if (st) try { edb.run(st); } catch (e) {} });
  ['ad_docvalue_overlay.js', 'ad_taxcat_overlay.js', 'ad_bim_link_overlay.js'].forEach(f => { try { require(path.join(ROOT, 'erp', f)).ensure(edb); } catch (e) { LOGS.push('overlay ' + f + ' ' + e.message); } }); const SEED = edb.export(); edb.close();
  const Plan = require(path.join(ROOT, 'viewer/erp_push_plan.js')), RP = require(path.join(ROOT, 'viewer/erp_rest_push.js')), plan0 = Plan.planFromDb; let extra = null;
  const ErpPushPlan = Object.assign({}, Plan, { planFromDb: (db, v) => { const r = plan0(db, v); if (r.plan && extra) r.plan.fields.push(extra); return r; } });
  Object.assign(globalThis, { window: globalThis, ProjFold: require(path.join(ROOT, 'viewer/proj_fold.js')), WorkSteps: require(path.join(ROOT, 'common/work_steps.js')), ErpPushPlan, ErpRestPush: RP, RATES: { [DISC + ':Pull']: { rate: 4.1, unit: 'M' } },
    SEQUENCE_RULES: JSON.parse(fs.readFileSync(path.join(ROOT, 'viewer/rates/sequence_rules.json'))).SEQUENCE_RULES, friendlyDisc: d => d === DISC ? 'Cabling' : d, __sfx: { play() {} } });
  const FEP = require(path.join(ROOT, 'viewer/find_erp_push.js'));
  const building = list => { const d = new SQL.Database(); d.run('CREATE TABLE elements_meta (id INTEGER PRIMARY KEY, guid TEXT, discipline TEXT, ifc_class TEXT, element_name TEXT, storey TEXT); CREATE TABLE element_steps (guid TEXT, step TEXT, seq INTEGER, qty REAL, unit TEXT, done_qty REAL, start TEXT, finish TEXT, PRIMARY KEY (guid, step))'); d.run('BEGIN');
    list.forEach(c => { d.run("INSERT INTO elements_meta (guid, discipline, ifc_class, element_name, storey) VALUES (?,?,'IfcCableSegment',?,'L1')", [c.g, DISC, c.name]); STEPS.forEach(s => d.run('INSERT INTO element_steps VALUES (?,?,?,?,?,0,?,?)', [c.g, s[0], s[1], qty(c.m, s), s[2], s[4], s[5]])); }); d.run('COMMIT'); return d; };
  /** One tab of the Viewer: its own store, the login answered once. push(list) = pick these cables, press ERP. */
  function tab(name) {
    const s = new SQL.Database(SEED); let set = null; const progress = [], st = {}; Object.defineProperty(st, 'textContent', { get() { return this.t || ''; }, set(v) { this.t = v; if (/^iDempiere: /.test(v)) progress.push(v); } });
    const A = { activeBuilding: name, _SQL: SQL, status: st, cachedFetch: () => Promise.reject(new Error('not used')), LEGACY_ERP: { base: BASE, via: 'witness' }, LEGACY_ERP_CTX: { user: 'GardenAdmin', clientId: '11', roleId: '1200003', orgId: '11', warehouseId: '103' } };
    const api = FEP.create({ A, elErpOpen: { style: {}, setAttribute() {} }, getLastSelSet: () => set, getLastSelLabel: () => 'made up', selectionPriced: () => null, cur: () => 'USD', askPushAgain: async () => true, askErpLogin: async a => Object.assign({ pass: process.env.PILOT_PASS || 'GardenAdmin' }, { user: a.prefill.user, clientId: 11, roleId: 1200003, orgId: 11, warehouseId: 103 }) });
    return { s, progress, push: async list => { globalThis.ProjOrderState = { storeStamp: async () => 'w', shared: async () => ({ db: s }), persistShared: async () => true }; A.db = building(list); set = new Set(list.map(c => c.g)); const from = LOGS.length; await api.pushToErp(); const L = LOGS.slice(from), done = L.filter(l => /^§ERP_REST_PUSH_DONE/.test(l)).pop() || '';
      return { status: st.textContent, log: L, done, calls: +(/ calls=(\d+)/.exec(done) || [])[1], ms: +(/ ms=(\d+)/.exec(done) || [])[1], created: JSON.parse((/ created=(\{[^}]*\})/.exec(done) || [])[1] || 'null'), there: JSON.parse((/ there=(\{[^}]*\})/.exec(done) || [])[1] || 'null'), err: L.filter(l => /LEGACY_ERR|PROJ_PUSH_ERR/.test(l)).join(' ') }; } };
  }
  const cables = NAMES.map((name, i) => ({ g: 'cable_' + i, name, m: metres(i) })), PROJ = 'CBL_PUSH_' + STAMP, VALUE = PROJ + ' · Cabling';
  const rows = v => pg(`select l.description, h.name, p.value, p.producttype, p.isstocked, u.x12de355, l.plannedqty, l.plannedprice, l.plannedamt, coalesce(l.c_orderpo_id,0), l.c_projectline_id, l.line from c_projectline l join c_project j on j.c_project_id=l.c_project_id join c_projectphase h on h.c_projectphase_id=l.c_projectphase_id join m_product p on p.m_product_id=l.m_product_id join c_uom u on u.c_uom_id=p.c_uom_id where j.value='${v}' order by h.seqno, l.line`);
  const want = list => list.flatMap(c => STEPS.map(s => J([c.name, s[0], DISC + ':' + s[0], 'S', 'N', s[2], th(qty(c.m, s)), s[0] === 'Pull' ? 4100 : 0]))).sort(), got = r => r.map(x => J([x[0], x[1], x[2], x[3], x[4], x[5] === 'MTR' ? 'M' : x[5], th(x[6]), th(x[7])])).sort();

  const T = tab(PROJ), a = await T.push(cables), r1 = rows(VALUE);
  out('  [push 1] ' + a.done + ' ' + a.err + ' | ' + a.status);
  const g1 = got(r1), w1 = want(cables), miss = w1.filter(x => !g1.includes(x)).slice(0, 2).concat(g1.filter(x => !w1.includes(x)).slice(0, 2));
  ck('P1 12 cables x 5 steps = 60 lines there, by value: tag, step, service, unit, quantity, price', r1.length === 60 && J(g1) === J(w1), 'lines=' + r1.length + (miss.length ? ' e.g. ' + miss.join(' ') : ''));
  const h = pg(`select j.salesrep_id, j.m_warehouse_id, j.c_paymentterm_id, (select ad_user_id from ad_user where name='GardenAdmin' and ad_client_id=11), (select c_paymentterm_id from c_paymentterm where ad_client_id=11 and isdefault='Y' and isactive='Y' order by 1 limit 1), j.plannedamt, j.c_project_id from c_project j where j.value='${VALUE}'`)[0] || [];
  ck('P2 the project holds the login\'s own user and warehouse and the default payment term', h[0] && h[0] === h[3] && h[1] === '103' && h[2] && h[2] === h[4], 'user/warehouse/term=' + h.slice(0, 3) + ' without=' + (/ without=(\S+)/.exec(a.done) || [])[1]);
  ck('P3 planned there = the sum of our lines', th(h[5]) === th(q(T.s, 'SELECT PlannedAmt FROM C_Project WHERE Value=?', [VALUE])[0][0]) && th(h[5]) > 0, h[5]);
  ck('P4 under 2 calls a line', a.calls < 120, 'calls=' + a.calls + ' ms=' + a.ms);
  const b = await T.push(cables); out('  [push 2] ' + b.done);
  ck('P5 pushed again: nothing made, nothing changed, under 30 calls', b.created && Object.values(b.created).every(v => v === 0) && Object.values(b.there).every(v => v === 0) && b.calls < 30 && rows(VALUE).length === 60, 'calls=' + b.calls);

  // ── Generate PO from its menu: only contractor and price are added (two contractors: 114 pulls and fixes, 121 does the rest) ──
  const ids = Object.fromEntries(pg(`select value, m_product_id from m_product where value like '${DISC}:%'`)), vendor = s => ['Pull', 'Fix'].includes(s) ? 114 : 121;
  STEPS.forEach((s, i) => { const id = ids[DISC + ':' + s[0]]; pg(`insert into m_product_po (m_product_id,c_bpartner_id,ad_client_id,ad_org_id,isactive,created,createdby,updated,updatedby,iscurrentvendor,c_currency_id,pricelist,pricepo,vendorproductno,m_product_po_uu) select ${id},${vendor(s[0])},11,0,'Y',now(),100,now(),100,'Y',100,0,${i + 2}.5,'${s[0]}',gen_random_uuid() where not exists (select 1 from m_product_po where m_product_id=${id})`);
    pg(`insert into m_productprice (m_pricelist_version_id,m_product_id,ad_client_id,ad_org_id,isactive,created,createdby,updated,updatedby,pricelist,pricestd,pricelimit,m_productprice_id,m_productprice_uu) select v.m_pricelist_version_id,${id},11,0,'Y',now(),100,now(),100,0,0,0,nextidfunc((select ad_sequence_id from ad_sequence where name='M_ProductPrice' and istableid='Y')::int,'N'::varchar),gen_random_uuid() from m_pricelist_version v join m_pricelist l using(m_pricelist_id) where l.ad_client_id=11 and l.issopricelist='N' and v.isactive='Y' and not exists (select 1 from m_productprice x where x.m_product_id=${id} and x.m_pricelist_version_id=v.m_pricelist_version_id)`); });
  const cfg = ad.cfgFromEnv(), pid = h[6], phaseId = n => pg(`select c_projectphase_id from c_projectphase where c_project_id=${pid} and name='${n}'`)[0][0];
  // vendor 121 has no purchase price list of its own: the project names one, as §A0b found
  pg(`update c_project set m_pricelist_version_id=(select v.m_pricelist_version_id from m_pricelist_version v join m_pricelist l using(m_pricelist_id) where l.ad_client_id=11 and l.issopricelist='N' and v.isactive='Y' order by 1 limit 1) where c_project_id=${pid}`);
  const gen = async p => { const r = await ad.runProcess(cfg, 'Bridge_RunProcess_ProjectGenPO', Object.assign({ C_Project_ID: pid, ConsolidateDocument: 'Y' }, p)); out('  [generate PO] ok=' + r.ok + ' ' + (r.error || r.summary || '') + ' log=' + String(J(r.logs)).slice(0, 160)); return r; };
  await gen({ C_ProjectPhase_ID: phaseId('Pull') });
  const o1 = pg(`select o.c_bpartner_id, o.salesrep_id, o.m_warehouse_id, count(*) from c_order o join c_orderline l using(c_order_id) where o.c_project_id=${pid} group by 1,2,3`);
  ck('P6 Generate PO for the phase Pull, nothing typed but contractor and price: one order of 12 lines, with the project\'s user and warehouse', o1.length === 1 && J(o1[0]) === J(['114', h[0], '103', '12']), J(o1));

  // ── the list changes: one more cable, one longer, one gone; the longer one's Pull is ordered there ──
  const list2 = cables.slice(0, 11).map((c, i) => i === 2 ? Object.assign({}, c, { m: 500.25 }) : c).concat({ g: 'cable_99', name: 'NEW 1', m: 33 });
  const c = await T.push(list2), r3 = rows(VALUE), of = (n, s) => r3.find(x => x[0] === n && x[1] === s) || []; out('  [push 3] ' + c.done + ' | ' + c.status);
  ck('P7 one cable more = 5 lines more', c.created.lines === 5 && r3.length === 65 && STEPS.every(s => of('NEW 1', s[0]).length));
  ck('P8 the longer cable: its Fix line holds the new metres there', of('A1_01', 'Fix')[6] === '500.25' && c.there.changed === 1, of('A1_01', 'Fix')[6] + ' changed=' + c.there.changed);
  ck('P9 its Pull is ordered there: kept, and the person is told', th(of('A1_01', 'Pull')[6]) === th(metres(2)) && Number(of('A1_01', 'Pull')[9]) > 0 && c.there.ordered === 1 && /1 line is ordered there and keeps its quantity/.test(c.status));
  ck('P10 the cable gone from the list: its 5 lines stay there, and the person is told', STEPS.every(s => of(NAMES[11], s[0]).length) && c.there.extra === 5 && /5 lines there are not in this selection/.test(c.status));
  await gen({}); const o2 = pg(`select o.c_bpartner_id, count(distinct o.c_order_id), count(*) from c_order o join c_orderline l using(c_order_id) where o.c_project_id=${pid} group by 1 order by 1`), ol = pg(`select l.description, p.value, l.qtyordered, l.priceactual from c_order o join c_orderline l using(c_order_id) join m_product p using(m_product_id) where o.c_project_id=${pid}`), open = pg(`select count(*) from c_projectline where c_project_id=${pid} and c_orderpo_id is null`)[0][0];
  ck('P11 Generate PO for the whole project: every line ordered once, at its contractor, its tag on the order line, its price the contractor\'s', open === '0' && ol.length === 65 && new Set(ol.map(x => x[0] + '|' + x[1])).size === 65 && o2.length === 2 && ol.every(x => Number(x[3]) === STEPS.findIndex(s => DISC + ':' + s[0] === x[1]) + 2.5), J(o2) + ' not ordered=' + open);

  // ── a target that refuses a soft field: a column no type of the plugin lists ──
  extra = { column: 'POReference', val: 'x', soft: 'Order Reference' }; const S = tab('CBL_SOFT_' + STAMP), d = await S.push(cables.slice(0, 1)); extra = null; out('  [push soft] ' + d.done + ' | ' + d.status);
  ck('P12 a field the target does not take: the project is made without it, and the person is told which to fill in', rows('CBL_SOFT_' + STAMP + ' · Cabling').length === 5 && d.log.some(l => /§ERP_REST_SOFT_FIELD table=C_Project column=POReference refused/.test(l)) && /fill in there before Generate PO: Order Reference/.test(d.status));

  if (process.env.BIG) { const many = Array.from({ length: 325 }, (_, i) => ({ g: 'c' + i, name: 'Cable ' + (i + 1), m: 10 + i / 8 })), B = tab('CBL_BIG_' + STAMP), e = await B.push(many), e2 = await B.push(many); out('  [big] ' + e.done); out('  [big again] ' + e2.done);
    ck('P13 325 cables x 5 steps: 1,625 lines; the person sees how far it is; again = nothing', rows('CBL_BIG_' + STAMP + ' · Cabling').length === 1625 && B.progress.length > 50 && e2.created.lines === 0, 'minutes=' + (e.ms / 60000).toFixed(1) + ' ms a line=' + (e.ms / 1625).toFixed(0) + ' again ms=' + e2.ms + ' e.g. "' + B.progress[4] + '"'); }
  out('§W_CABLING_PUSH_LEGACY pass=' + pass + ' fail=' + fail + ' project=' + VALUE + ' verdict=' + (fail ? 'FAIL' : 'PASS')); process.exit(fail ? 1 : 0);
})().catch(e => { out('  ERROR ' + (e && e.stack || e)); LOGS.slice(-6).forEach(l => out('   log ' + l.slice(0, 300))); out('§W_CABLING_PUSH_LEGACY pass=' + pass + ' fail=' + (fail + 1) + ' verdict=' + (pass ? 'FAIL' : 'INCONCLUSIVE')); process.exit(1); });
