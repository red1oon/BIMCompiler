#!/usr/bin/env node
// ⚠ DO NOT REMOVE — Implementing bim-compiler prompts/FILM_CIVILWORKS_ERP_LIBERO.md §12.5 (b) — Witness: W-CW-SEQ-COST
//   Sequel film DB ("Civil Works Project - ERP setup"): a BDT "Civil Works" tenant whose recipe costs come out of the twin's own processes.
//   READ THE LOG after every run: every step prints a §CW-SEQ-<step> line; the verdict is §CW-SEQ-VERDICT, never the exit code alone.
//   Every write goes through the kernel model layer (ML.newRecord(...).saveEx() = PO.save with beforeSave/validators/afterSave) or a ported process
//   (AP.runInTrx); never a raw INSERT. Data: rates_bd.json beside this file (public). Writes only the output path.
// THE ISSUE it proves or disproves: does the chain resource price -> standard cost -> recipe (BOM) -> Rollup BOM Cost give each recipe item the unit
//   cost computed by hand from the same data (§12.5 hand values), with no number typed in?
// Usage: node seq_build.js <out.db> [--break=noLeafCost|oneRun]      (OOTB=<bim-ootb checkout>, default ~/bim-ootb)
'use strict';
const fs = require('fs'), path = require('path');
const OOTB = process.env.OOTB || path.join(process.env.HOME, 'bim-ootb'), ERP = path.join(OOTB, 'erp');
const SQLJS = process.env.SQLJS_DIR || path.join(OOTB, 'tests/node_modules/sql.js');
if (!process.env.SQLJS) process.env.SQLJS = SQLJS;
if (!global.window) global.window = {};
if (!global.crypto || !global.crypto.subtle) global.crypto = require('crypto').webcrypto;
const initSqlJs = require(SQLJS);
const _log = console.log; const KLOG = [];
console.log = function () { KLOG.push(Array.prototype.join.call(arguments, ' ')); };   // kernel chatter kept, printed on demand (§-lines of the kernel are evidence too)
const say = (s) => _log(s);
const args = process.argv.slice(2), OUT = args.find((a) => !a.startsWith('--')), BREAK = ((args.find((a) => a.startsWith('--break=')) || '').split('=')[1]) || '';
const DATA = JSON.parse(fs.readFileSync(path.join(__dirname, 'rates_bd.json'), 'utf8'));
const HAND = { 'CON-124': 11517.3524, 'REB-60': 94.0000, 'PILE-PC-350': 32724.6749, 'CW-GT-01': 36824.6749, 'CW-EW-01': 157.3000, 'CW-ST-CONC': 18896.3524 };   // §12.5, by hand (g4_check.py)
const BDT = 322, BD = 127;

(async function main() {
  if (!OUT) { say('usage: node seq_build.js <out.db> [--break=noLeafCost|oneRun]'); process.exit(2); }
  const SQL = await initSqlJs({ locateFile: (f) => path.join(SQLJS, 'dist', f) });
  const db = new SQL.Database(new Uint8Array(fs.readFileSync(path.join(ERP, 'ad_seed.db'))));
  let pOk = 0, pBad = 0;
  ['ad_seed.db.sql', 'mfg.sql'].forEach((pf) => fs.readFileSync(path.join(ERP, 'patches', pf), 'utf8').split(/;\s*\n/).forEach((st) => { st = st.replace(/^\s*--[^\n]*\n?/gm, '').trim(); if (!st) return; try { db.run(st); pOk++; } catch (e) { pBad++; } }));
  say('§CW-SEQ-S0 seed + mfg patch ok=' + pOk + ' failed=' + pBad + ' break=' + (BREAK || 'none'));

  // ── S0 Genesis: the ERP's own tenant birth (idempiere.html installGenesis), in BDT ──
  const K = require(path.join(ERP, 'ws_kernel.js')), k = K.build(db), ML = k.ML, AP = require(path.join(ERP, 'ad_process.js'));
  require(path.join(ERP, 'model_cost.js')); require(path.join(ERP, 'model_inventory.js'));
  const Genesis = require(path.join(ERP, 'genesis.js'));
  // the better-sqlite3-shaped handle Genesis takes: the SAME wrapper film 1's builder used (cw_erp_build.js b3w; named params bound as @name)
  function b3w(dbh) {
    const lc = (o) => { if (!o) return o; const r = {}; for (const x in o) r[x.toLowerCase()] = o[x]; return r; };
    const bindp = (st, sql, a) => { if (!a.length) return; const p = a[0]; if (p != null && typeof p === 'object' && !Array.isArray(p)) { const b = {}; Object.keys(p).forEach((x) => { const m = sql.match(new RegExp('[@:$]' + x + '\\b')); b[(m ? m[0][0] : '@') + x] = p[x]; }); st.bind(b); } else st.bind(a.slice()); };
    const exec = (sql, a, all) => { const st = dbh.prepare(sql); let out = all ? [] : undefined; try { bindp(st, sql, a); if (all) { while (st.step()) out.push(lc(st.getAsObject())); } else if (st.step()) out = lc(st.getAsObject()); } finally { st.free(); } return out; };
    return { prepare: (sql) => ({ get: (...a) => exec(sql, a, false), all: (...a) => exec(sql, a, true), run: (...a) => { const st = dbh.prepare(sql); try { bindp(st, sql, a); st.step(); } finally { st.free(); } return {}; } }) };
  }
  const dbw = b3w(db);
  const bundle = Genesis.birthTenant({ clientName: 'Civil Works', currencyId: BDT, currencyIso: 'BDT', currencyPrecision: 2, adminUser: 'cwadmin', dateAcct: '2026-12-18', countryId: BD });
  const newId = Genesis.nextClientId(dbw), rb = Genesis.rebandGenesis(bundle, { clientId: newId });
  const rowsN = Genesis.mergeGenesisInto(rb.groups, dbw, { now: '2026-12-18 09:00:00', user: 100, initialDefaults: ML.initialDefaultsOf });
  Genesis.grantFullAccess(dbw, rb.refs.roleAdminId, newId, rb.refs.orgId);
  const R = rb.refs, CL = newId, OG = R.orgId;
  const as = k.one('SELECT s.c_acctschema_id id, c.iso_code iso, s.costingmethod cm, s.costinglevel cl, c.costingprecision cp FROM c_acctschema s JOIN c_currency c ON c.c_currency_id=s.c_currency_id WHERE s.ad_client_id=?', [CL]);
  say('§CW-SEQ-S0 tenant client=' + CL + ' org=' + OG + ' rows=' + rowsN + ' schema=' + as.id + ' ' + as.iso + ' costing=' + as.cm + '/' + as.cl + ' costingPrecision=' + as.cp + ' warehouse=' + R.warehouseId);
  const S = { clientId: CL, orgId: OG, userId: R.userId || 100, roleId: R.roleAdminId, warehouseId: R.warehouseId, actor: 'builder:cw-seq' };

  // one Trx per step, committed like a WS call; a failed save stops the build (no half state)
  function step(name, fn) {
    const r = k.inTrx(S, { ws: 'cw-seq-' + name }, (trx) => { fn(trx); return { ok: true }; });
    r.log.filter((l) => /§/.test(l)).forEach((l) => say('    ' + l));
    if (!r.ok) { say('§CW-SEQ-VERDICT FAIL step=' + name + ' error=' + r.error); KLOG.slice(-20).forEach((l) => say('  kernel: ' + l)); process.exit(1); }
    return r;
  }
  const mk = (trx, table, f) => ML.newRecord(trx, table, Object.assign({ ad_client_id: CL, ad_org_id: 0 }, f)).saveEx();

  // ── S1 UOMs: the tenant's own (legacy UOMs are client data; system has Each/Day) + Bag -> kg ──
  const UOM = { Day: 102, Ea: 100 };
  step('S1', (trx) => {
    [['Kg', 'KG', 'Kilogram', 2], ['m3', 'M3', 'Cubic metre', 3], ['L', 'L', 'Litre', 2], ['Bag', 'BAG', 'Bag (50 kg)', 2], ['Trip', 'TRP', 'Truck trip', 2]].forEach(([k0, x, n, p]) => {
      const po = mk(trx, 'c_uom', { x12de355: x, uomsymbol: k0, name: n, stdprecision: p, costingprecision: 4, isdefault: 'N' }); UOM[k0] = po.id();
    });
  });
  // ids are placeholders until commit: re-read them
  ['Kg', 'm3', 'L', 'Bag', 'Trip'].forEach((u) => { UOM[u] = Number(k.one('SELECT c_uom_id id FROM c_uom WHERE ad_client_id=? AND uomsymbol=?', [CL, u]).id); });
  step('S1b', (trx) => { mk(trx, 'c_uom_conversion', { c_uom_id: UOM.Bag, c_uom_to_id: UOM.Kg, multiplyrate: 50, dividerate: 0.02 }); });
  say('§CW-SEQ-S1 uoms=' + JSON.stringify(UOM) + ' conversions=' + k.one('SELECT count(*) n FROM c_uom_conversion WHERE ad_client_id=?', [CL]).n);

  // ── S2 products: resources (labour, plant, materials) + recipe items ──
  const uomOf = (u) => UOM[{ kg: 'Kg', Litre: 'L' }[u] || u] || (() => { throw new Error('no UOM ' + u); })();
  const CAT = {};
  step('S2a', (trx) => { [['RES', 'Resources'], ['MADE', 'Made items'], ['WORKS', 'Works items']].forEach(([v, n]) => { mk(trx, 'm_product_category', { value: 'CW-' + v, name: n, plannedmargin: 0, isdefault: 'N', isselfservice: 'N', mmpolicy: 'F' }); }); });
  ['RES', 'MADE', 'WORKS'].forEach((v) => { CAT[v] = Number(k.one('SELECT m_product_category_id id FROM m_product_category WHERE ad_client_id=? AND value=?', [CL, 'CW-' + v]).id); });
  const leaves = [];
  ['labour', 'plant', 'materials_estimate'].forEach((sec) => Object.keys(DATA[sec]).filter((x) => !x.startsWith('_')).forEach((code) => leaves.push(Object.assign({ code: code, sec: sec }, DATA[sec][code]))));
  const recipes = Object.keys(DATA.recipes).filter((x) => !x.startsWith('_')).map((code) => Object.assign({ code: code }, DATA.recipes[code]));
  // §12.5 (d): labour + plant are S_Resource rows; legacy MResource.beforeSave gives each its own product (Value/Name/Description of the resource, UOM/category/tax of
  //   its type, ProductType R) - bim-ootb #4105. Materials stay plain products. The pile rig is the work centre; "Civil Works site" is the Plant (PlanningHorizon 365).
  const RTYPE = {};
  step('S2r', (trx) => {
    // LG13 (Libero, legacy-measured in DefaultRoutingServiceImpl.java:518-523): CRP reads the resource type's UOM SYMBOL as a workflow duration code (s/m/h/D/M/Y) - the
    //   system UOM "Day" (symbol d) is refused "@NotSupported@ @C_UOM_ID@ - d"; "Work Day" (104, symbol D) is the day it accepts
    [['LAB-DAY', 'Labour (day)', 104], ['PLT-DAY', 'Plant (day)', 104], ['PLT-TRIP', 'Plant (trip)', 'Trip']].forEach(([v, n, u]) => mk(trx, 's_resourcetype', { value: v, name: n, c_uom_id: typeof u === 'number' ? u : UOM[u], m_product_category_id: CAT.RES, c_taxcategory_id: R.taxCategoryId,
      allowuomfractions: 'Y', isdateslot: 'Y', istimeslot: 'N', issingleassignment: 'N', onmonday: 'Y', ontuesday: 'Y', onwednesday: 'Y', onthursday: 'Y', onfriday: 'Y', onsaturday: 'Y', onsunday: 'N' }));
  });
  k.q('SELECT s_resourcetype_id id, value FROM s_resourcetype WHERE ad_client_id=?', [CL]).forEach((r) => { RTYPE[r.value] = Number(r.id); });
  const WORKCENTRE = 'PLT-PILERIG-PC';
  step('S2s', (trx) => {
    leaves.filter((l) => l.sec !== 'materials_estimate').forEach((l) => {
      const t = l.sec === 'labour' ? RTYPE['LAB-DAY'] : (l.uom === 'Trip' ? RTYPE['PLT-TRIP'] : RTYPE['PLT-DAY']);
      mk(trx, 's_resource', { ad_org_id: OG, value: l.code, name: l.name, description: 'PWD SoR 2022 Zone A, ' + (l.sl ? 'item ' + l.sl : ''), s_resourcetype_id: t, m_warehouse_id: R.warehouseId, isavailable: 'Y', percentutilization: 100, dailycapacity: 8,
        ismanufacturingresource: l.code === WORKCENTRE ? 'Y' : 'N', manufacturingresourcetype: l.code === WORKCENTRE ? 'WC' : null });
    });
    mk(trx, 's_resource', { ad_org_id: OG, value: 'CW-SITE', name: 'Civil Works site (plant)', s_resourcetype_id: RTYPE['PLT-DAY'], m_warehouse_id: R.warehouseId, isavailable: 'Y', percentutilization: 100, dailycapacity: 8, ismanufacturingresource: 'Y', manufacturingresourcetype: 'PT', planninghorizon: 365 });
  });
  step('S2b', (trx) => {
    leaves.filter((l) => l.sec === 'materials_estimate').forEach((l) => mk(trx, 'm_product', { value: l.code, name: l.name, description: 'ESTIMATE: ' + l.src, m_product_category_id: CAT.RES, c_uom_id: uomOf(l.uom), c_taxcategory_id: R.taxCategoryId, producttype: 'I', isstocked: 'Y', ispurchased: 'Y', issold: 'N', isbom: 'N' }));
    recipes.forEach((r) => mk(trx, 'm_product', { value: r.code, name: r.name, description: 'Recipe kind ' + r.kind + ': ' + r.note, m_product_category_id: r.kind === 1 ? CAT.MADE : CAT.WORKS, c_uom_id: uomOf(r.uom), c_taxcategory_id: R.taxCategoryId, producttype: 'I', isstocked: 'Y', ispurchased: 'N', issold: 'Y', isbom: 'Y', isverified: 'N' }));   // §12.5 (e2): works items are stocked Items - a works order RECEIVES them; a non-stocked verified BOM line would be exploded into its resources by MOrder.prepareIt (explodeBOM) on ANY order, the Project Order too
  });
  const PID = {}; k.q('SELECT m_product_id id, value FROM m_product WHERE ad_client_id=?', [CL]).forEach((r) => { PID[r.value] = Number(r.id); });
  const nCost = k.one('SELECT count(*) n FROM m_cost WHERE ad_client_id=? AND m_product_id IN (SELECT m_product_id FROM m_product WHERE ad_client_id=? AND value NOT LIKE \'Standard%\')', [CL, CL]).n;
  const nAcct = k.one('SELECT count(*) n FROM m_product_acct WHERE ad_client_id=?', [CL]).n;
  const RESP = k.q('SELECT p.value v, p.c_uom_id u, p.producttype t FROM m_product p WHERE p.ad_client_id=? AND p.s_resource_id IS NOT NULL AND p.s_resource_id<>0', [CL]);
  say('§CW-SEQ-S2 resources types=' + JSON.stringify(RTYPE) + ' resource_products=' + RESP.length + ' (expect ' + (leaves.filter((l) => l.sec !== 'materials_estimate').length + 1) + ') uoms=' + JSON.stringify(RESP.reduce((o, r) => { o[r.u] = (o[r.u] || 0) + 1; return o; }, {})));
  say('§CW-SEQ-S2 products leaves=' + leaves.length + ' recipes=' + recipes.length + ' ids=' + Object.keys(PID).length + ' m_cost_rows=' + nCost + ' product_acct=' + nAcct);

  // ── S3 two purchase price lists in BDT (one per source), one version each, a price per resource ──
  const DS = Number(k.one("SELECT m_discountschema_id id FROM m_discountschema WHERE ad_client_id=? AND discounttype='P'", [CL]).id);
  const LISTS = [['PWD SoR 2022 Zone A - labour and plant', (l) => l.sec !== 'materials_estimate', '2022-06-15'], ['Material estimates 2026 (public sources)', (l) => l.sec === 'materials_estimate', '2026-12-18']];
  step('S3a', (trx) => { LISTS.forEach(([n]) => mk(trx, 'm_pricelist', { ad_org_id: 0, name: n, c_currency_id: BDT, issopricelist: 'N', istaxincluded: 'N', enforcepricelimit: 'N', priceprecision: 2, isdefault: 'N' })); });
  const PL = LISTS.map(([n]) => Number(k.one('SELECT m_pricelist_id id FROM m_pricelist WHERE ad_client_id=? AND name=?', [CL, n]).id));
  step('S3b', (trx) => { LISTS.forEach(([n, , from], i) => mk(trx, 'm_pricelist_version', { m_pricelist_id: PL[i], m_discountschema_id: DS, name: n + ' ' + from.slice(0, 4), validfrom: from + ' 00:00:00' })); });
  const PLV = PL.map((id) => Number(k.one('SELECT m_pricelist_version_id id FROM m_pricelist_version WHERE m_pricelist_id=?', [id]).id));
  step('S3c', (trx) => { leaves.forEach((l) => { const i = LISTS.findIndex(([, f]) => f(l)); mk(trx, 'm_productprice', { m_pricelist_version_id: PLV[i], m_product_id: PID[l.code], pricelist: l.price, pricestd: l.price, pricelimit: l.price }); }); });
  say('§CW-SEQ-S3 pricelists=' + JSON.stringify(PL) + ' versions=' + JSON.stringify(PLV) + ' prices=' + JSON.stringify(PLV.map((v) => Number(k.one('SELECT count(*) n FROM m_productprice WHERE m_pricelist_version_id=?', [v]).n))));

  // ── S4 leaf STANDARD cost = the list price, set the legacy way: a completed Cost Adjustment document (MInventory, DocSubTypeInv CA) ──
  const CE = Number(k.one("SELECT m_costelement_id id FROM m_costelement WHERE ad_client_id=? AND costingmethod='S' AND costelementtype='M'", [CL]).id);
  const CA = Number(k.one("SELECT c_doctype_id id FROM c_doctype WHERE ad_client_id=? AND docbasetype='MMI' AND docsubtypeinv='CA'", [CL]).id);
  if (BREAK !== 'noLeafCost') {
    step('S4', (trx) => {
      const doc = ML.newRecord(trx, 'm_inventory', { ad_client_id: CL, ad_org_id: OG, c_doctype_id: CA, costingmethod: 'S', description: 'Standard cost of resources = PWD SoR 2022 Zone A / material estimates (price lists)', docaction: 'CO' }).saveEx();
      leaves.forEach((l, i) => { ML.newRecord(trx, 'm_inventoryline', { ad_client_id: CL, ad_org_id: OG, m_inventory_id: doc.id(), m_product_id: PID[l.code], m_attributesetinstance_id: 0, currentcostprice: 0, newcostprice: l.price, m_locator_id: 0 }).saveEx(); });
      const r = ML.runWorkflow(trx, 'm_inventory', doc.id(), 'CO');
      if (!r || r.ok === false) throw new Error('Cost Adjustment did not complete: ' + JSON.stringify(r && (r.msg || r)).slice(0, 300));
    });
  }
  const leafCosted = k.one('SELECT count(*) n FROM m_cost WHERE c_acctschema_id=? AND m_costelement_id=? AND currentcostprice<>0 AND m_product_id IN (' + leaves.map((l) => PID[l.code]).join(',') + ')', [as.id, CE]).n;
  const caDoc = k.one("SELECT documentno, docstatus FROM m_inventory WHERE ad_client_id=? AND c_doctype_id=? ORDER BY m_inventory_id LIMIT 1", [CL, CA]);
  say('§CW-SEQ-S4 costElement=' + CE + ' caDoc=' + JSON.stringify(caDoc) + ' leaves_costed=' + leafCosted + '/' + leaves.length);

  // ── S5 recipes as manufacturing BOMs (PP_Product_BOM, core) + BOM Verify (53229) per parent ──
  step('S5a', (trx) => { recipes.forEach((r) => mk(trx, 'pp_product_bom', { ad_org_id: 0, m_product_id: PID[r.code], value: r.code, name: r.name, bomtype: 'A', bomuse: 'A', validfrom: '2022-06-15 00:00:00', c_uom_id: uomOf(r.uom), description: r.note })); });
  const BOM = {}; recipes.forEach((r) => { BOM[r.code] = Number(k.one('SELECT pp_product_bom_id id FROM pp_product_bom WHERE m_product_id=?', [PID[r.code]]).id); });
  step('S5b', (trx) => { recipes.forEach((r) => r.lines.forEach((ln, i) => { const child = ln[0], qty = ln[1], opt = ln[2] || {}; const cu = Number(k.one('SELECT c_uom_id u FROM m_product WHERE m_product_id=?', [PID[child]]).u);
    mk(trx, 'pp_product_bomline', { ad_org_id: 0, pp_product_bom_id: BOM[r.code], m_product_id: PID[child], line: (i + 1) * 10, qtybom: qty, scrap: opt.scrap_pct || 0, componenttype: 'CO', isqtypercentage: 'N', c_uom_id: cu, validfrom: '2022-06-15 00:00:00' }); })); });
  function proc(id, params, recordId) {
    const r = k.inTrx(S, { ws: 'cw-seq-proc-' + id }, (trx) => { const tx = AP.runInTrx(trx, id, { tableId: recordId ? 208 : 0, recordId: recordId || 0, params: params }); return { ok: !!tx.ok, summary: tx.summary, error: tx.ok ? null : (tx.summary || tx.error) }; });
    return r;
  }
  const ver = recipes.map((r) => { const x = proc(53229, { M_Product_ID: PID[r.code] }); return r.code + ':' + (x.ok ? 'ok' : 'FAIL') + ':' + String(x.summary || x.error || '').slice(0, 60); });
  const verified = k.q("SELECT value, isverified FROM m_product WHERE ad_client_id=? AND isbom='Y' ORDER BY value", [CL]).map((r) => r.value + '=' + r.isverified);
  say('§CW-SEQ-S5 boms=' + Object.keys(BOM).length + ' lines=' + k.one('SELECT count(*) n FROM pp_product_bomline WHERE ad_client_id=?', [CL]).n + ' verify=' + JSON.stringify(ver) + ' isverified=' + JSON.stringify(verified));

  // ── S6 Rollup BOM Cost (53230), all BOM products, until a run moves no current cost ──
  const cur = () => { const o = {}; recipes.forEach((r) => { const c = k.one('SELECT currentcostprice c FROM m_cost WHERE m_product_id=? AND m_costelement_id=? AND c_acctschema_id=?', [PID[r.code], CE, as.id]); o[r.code] = c ? Number(c.c) : null; }); return o; };
  let moving = 0, runs = 0; const maxRuns = BREAK === 'oneRun' ? 1 : 6;
  for (; runs < maxRuns;) {
    const before = JSON.stringify(cur()); const x = proc(53230, { M_CostElement_ID: CE }); runs++;
    const after = cur(); const moved = JSON.stringify(after) !== before; if (moved) moving++;
    say('§CW-SEQ-S6 run=' + runs + ' ok=' + x.ok + ' summary="' + String(x.summary || x.error || '').slice(0, 80) + '" moved=' + moved + ' current=' + JSON.stringify(after));
    if (!moved) break;
  }

  // ── S7 own-cost list made BY THE PROCESS: M_PriceList_Create (103) with a discount-schema line base 'P' = product cost (legacy :407-418,
  //    bim-compiler prompts/ERP_IDEMPIERE_UX_PARITY.md §CP-PLC-COSTBASE) on a version whose base is ITSELF (legacy recalculates its own rows in place,
  //    :269-325 skip the delete/insert when base == plv); the 6 recipe items are put on that list first (the Product Price tab: no number typed).
  //    Then the tender quote list from it: list/std discount -13.5 (= x1.135); LIMIT discount 0 = own cost, so the project line's PlannedMarginAmt
  //    (PlannedPrice - limit, MProjectLine.java:170-225) is the mark-up money ──
  const mkUp = DATA.markups.contractor_profit_pct + DATA.markups.contractor_overhead_pct;
  const CT = Number(k.one("SELECT c_conversiontype_id id FROM c_conversiontype WHERE isdefault='Y' AND ad_client_id IN (0,?) ORDER BY ad_client_id DESC LIMIT 1", [CL]).id);
  const dsLine = (ds, desc, b, disc, lim) => ({ m_discountschema_id: ds, seqno: 10, description: desc, c_conversiontype_id: CT, conversiondate: '2026-12-18 00:00:00', isignoreiscurrentvendor: 'N',
    list_base: b[0], list_addamt: 0, list_discount: disc, list_rounding: b[3], list_minamt: 0, list_maxamt: 0, std_base: b[1], std_addamt: 0, std_discount: disc, std_rounding: b[3], std_minamt: 0, std_maxamt: 0,
    limit_base: b[2], limit_addamt: 0, limit_discount: lim, limit_rounding: 'C', limit_minamt: 0, limit_maxamt: 0 });
  step('S7a', (trx) => {
    mk(trx, 'm_pricelist', { name: 'Own cost (rolled up)', c_currency_id: BDT, issopricelist: 'N', istaxincluded: 'N', enforcepricelimit: 'N', priceprecision: 4, isdefault: 'N' });
    mk(trx, 'm_pricelist', { name: 'Tender quote 2026', c_currency_id: BDT, issopricelist: 'Y', istaxincluded: 'N', enforcepricelimit: 'N', priceprecision: 2, isdefault: 'N' });
    mk(trx, 'm_discountschema', { name: 'Product cost', discounttype: 'P', validfrom: '2022-06-15 00:00:00', isquantitybased: 'N', isbpartnerflatdiscount: 'N', flatdiscount: 0, cumulativelevel: 'L' });
    mk(trx, 'm_discountschema', { name: 'Tender mark-ups (PWD: profit ' + DATA.markups.contractor_profit_pct + '% + overhead ' + DATA.markups.contractor_overhead_pct + '%)', discounttype: 'P', validfrom: '2022-06-15 00:00:00', isquantitybased: 'N', isbpartnerflatdiscount: 'N', flatdiscount: 0, cumulativelevel: 'L' });
  });
  const PLO = Number(k.one("SELECT m_pricelist_id id FROM m_pricelist WHERE ad_client_id=? AND name='Own cost (rolled up)'", [CL]).id);
  const PLQ = Number(k.one("SELECT m_pricelist_id id FROM m_pricelist WHERE ad_client_id=? AND name='Tender quote 2026'", [CL]).id);
  const DSC = Number(k.one("SELECT m_discountschema_id id FROM m_discountschema WHERE ad_client_id=? AND name='Product cost'", [CL]).id);
  const DSQ = Number(k.one("SELECT m_discountschema_id id FROM m_discountschema WHERE ad_client_id=? AND name LIKE 'Tender mark-ups%'", [CL]).id);
  step('S7b', (trx) => {
    mk(trx, 'm_discountschemaline', dsLine(DSC, 'price = product cost (Standard, as rolled up)', ['P', 'P', 'P', 'N'], 0, 0));
    mk(trx, 'm_discountschemaline', dsLine(DSQ, 'quote = own cost x (1 + ' + mkUp + '%)', ['L', 'S', 'X', 'C'], -mkUp, 0));
    mk(trx, 'm_pricelist_version', { m_pricelist_id: PLO, m_discountschema_id: DSC, name: 'Own cost 2026-12', validfrom: '2026-12-18 00:00:00' });
  });
  const PLVO = Number(k.one('SELECT m_pricelist_version_id id FROM m_pricelist_version WHERE m_pricelist_id=?', [PLO]).id);
  step('S7c', (trx) => {
    ML.saveEx(trx, 'm_pricelist_version', trx.get('m_pricelist_version', PLVO), { m_pricelist_version_base_id: PLVO });   // base = itself
    recipes.forEach((r) => mk(trx, 'm_productprice', { m_pricelist_version_id: PLVO, m_product_id: PID[r.code], pricelist: 0, pricestd: 0, pricelimit: 0 }));
    mk(trx, 'm_pricelist_version', { m_pricelist_id: PLQ, m_discountschema_id: DSQ, m_pricelist_version_base_id: PLVO, name: 'Tender quote 2026-12', validfrom: '2026-12-18 00:00:00' });
  });
  const PLVQ = Number(k.one('SELECT m_pricelist_version_id id FROM m_pricelist_version WHERE m_pricelist_id=?', [PLQ]).id);
  const plc = (plv) => k.inTrx(S, { ws: 'cw-seq-proc-103' }, (trx) => { const tx = AP.runInTrx(trx, 103, { tableId: 295, recordId: plv, params: { DeleteOld: 'N' } }); return { ok: !!tx.ok, summary: tx.summary }; });
  const xo = plc(PLVO);
  const OWN = {}; k.q('SELECT m.value v, pp.pricestd p FROM m_productprice pp JOIN m_product m ON m.m_product_id=pp.m_product_id WHERE pp.m_pricelist_version_id=?', [PLVO]).forEach((r) => { OWN[r.v] = Number(r.p); });
  const xq = plc(PLVQ);
  const QUOTE = {}, QLIM = {}; k.q('SELECT m.value v, pp.pricestd p, pp.pricelimit l FROM m_productprice pp JOIN m_product m ON m.m_product_id=pp.m_product_id WHERE pp.m_pricelist_version_id=?', [PLVQ]).forEach((r) => { QUOTE[r.v] = Number(r.p); QLIM[r.v] = Number(r.l); });
  say('§CW-SEQ-S7 ownList=' + PLVO + ' own process ok=' + xo.ok + ' "' + String(xo.summary || '').slice(0, 60) + '" own=' + JSON.stringify(OWN));
  say('§CW-SEQ-S7 quoteList=' + PLVQ + ' quote process ok=' + xq.ok + ' "' + String(xq.summary || '').slice(0, 60) + '" quote=' + JSON.stringify(QUOTE));
  // ── S8 the BDT project = the BOQ: one line per recipe-backed BOQ line, quantity from the model (private BOQ, --boq=<json {code: qty}>), PlannedPrice =
  //    the tender quote list's price (legacy: typed by the user, CalloutProject.planned only multiplies; here read off the list, never a new number) ──
  const BOQARG = (args.find((a) => a.startsWith('--boq=')) || '').slice(6);
  const PLINES = [['CW-EW-01', 'CW-EW-01'], ['CW-GT-01', 'CW-GT-01'], ['CW-ST-01', 'CW-ST-CONC'], ['CW-ST-03', 'CW-ST-CONC'], ['CW-ST-04', 'CW-ST-CONC']];   // BOQ line -> recipe item
  let BOQ = null;
  if (BOQARG) {
    BOQ = JSON.parse(fs.readFileSync(BOQARG, 'utf8'));
    step('S8a', (trx) => { mk(trx, 'c_project', { ad_org_id: OG, value: 'CW-SEQ', name: 'Civil Works Project (BDT, PWD SoR 2022)', c_currency_id: BDT, m_pricelist_version_id: PLVQ, projectcategory: 'N', iscommitment: 'N', issummary: 'N', processed: 'N', projectlinelevel: 'P', projinvoicerule: '-' }); });
    const PJ = Number(k.one("SELECT c_project_id id FROM c_project WHERE ad_client_id=? AND value='CW-SEQ'", [CL]).id);
    step('S8b', (trx) => { PLINES.forEach(([bq, item], i) => { if (BOQ[bq] == null) throw new Error('BOQ has no quantity for ' + bq);
      ML.newRecord(trx, 'c_projectline', { ad_client_id: CL, ad_org_id: OG, c_project_id: PJ, line: (i + 1) * 10, m_product_id: PID[item], plannedqty: BOQ[bq], plannedprice: QUOTE[item], description: 'BOQ ' + bq + ' (model quantity) priced as ' + item }).saveEx(); }); });
    const L = k.q('SELECT l.line, m.value v, l.plannedqty q, l.plannedprice p, l.plannedamt a, l.plannedmarginamt mg FROM c_projectline l JOIN m_product m ON m.m_product_id=l.m_product_id WHERE l.c_project_id=? ORDER BY l.line', [PJ]);
    const H = k.one('SELECT plannedamt a, plannedqty q FROM c_project WHERE c_project_id=?', [PJ]);
    say('§CW-SEQ-S8 project=' + PJ + ' lines=' + L.length + ' header_plannedamt=' + H.a + ' rows=' + JSON.stringify(L.map((r) => [r.line, r.v, r.q, r.p, r.a, r.mg])));
    global.__S8 = { L: L, H: H };
  } else say('§CW-SEQ-S8 SKIPPED (no --boq): project lines need the private model quantities');
  // ── S9 Libero setup part 1 (§12.4, spec §12.5 (d)): routing on the pile rig + product planning. Legacy rules on save (bim-ootb #4106): IsValid only with a start
  //    node, Manufacturing → no AD_Table, role access granted, AD_WF_Node.Duration is an INTEGER in DurationUnit → hours here ──
  const RIG = Number(k.one('SELECT s_resource_id id FROM s_resource WHERE ad_client_id=? AND value=?', [CL, WORKCENTRE]).id);
  const SITE = Number(k.one("SELECT s_resource_id id FROM s_resource WHERE ad_client_id=? AND value='CW-SITE'", [CL]).id);
  const ROUTE = { setupH: 1, drivingH: 1, perCycle: DATA.conventions.pile_rigs * DATA.conventions.piles_driven_per_rig_day };   // DurationUnit Day (the recipe's rig-day; no time slot - LG12): mobilisation 1 day (YELLOW; PWD 09.14 prices it, gives no time), driving 1 day per cycle of rigs x 2 piles
  step('S9a', (trx) => {
    const w = ML.newRecord(trx, 'ad_workflow', { ad_client_id: CL, ad_org_id: 0, value: 'CW-GT-01', name: 'Driven piles 350 mm, 18 m (routing)', workflowtype: 'M', accesslevel: '3', entitytype: 'U', author: 'Civil Works', durationunit: 'D', s_resource_id: RIG,
      description: 'Mobilisation (setup ' + ROUTE.setupH + ' day) then driving ' + ROUTE.drivingH + ' day per cycle of ' + ROUTE.perCycle + ' piles (' + DATA.conventions.pile_rigs + ' rigs x ' + DATA.conventions.piles_driven_per_rig_day + ' piles per rig-day)' }).saveEx();
    const n1 = ML.newRecord(trx, 'ad_wf_node', { ad_client_id: CL, ad_org_id: 0, ad_workflow_id: w.id(), value: '10', name: 'Mobilisation', action: 'Z', entitytype: 'U', s_resource_id: RIG, setuptime: ROUTE.setupH, duration: 0, unitscycles: 1 }).saveEx();
    const n2 = ML.newRecord(trx, 'ad_wf_node', { ad_client_id: CL, ad_org_id: 0, ad_workflow_id: w.id(), value: '20', name: 'Driving', action: 'Z', entitytype: 'U', s_resource_id: RIG, duration: ROUTE.drivingH, unitscycles: ROUTE.perCycle }).saveEx();
    ML.newRecord(trx, 'ad_wf_nodenext', { ad_client_id: CL, ad_org_id: 0, ad_wf_node_id: n1.id(), ad_wf_next_id: n2.id(), entitytype: 'U' }).saveEx();
  });
  const WF = Number(k.one("SELECT ad_workflow_id id FROM ad_workflow WHERE ad_client_id=? AND value='CW-GT-01'", [CL]).id);
  const N10 = Number(k.one("SELECT ad_wf_node_id id FROM ad_wf_node WHERE ad_workflow_id=? AND value='10'", [WF]).id);
  step('S9b', (trx) => { ML.saveEx(trx, 'ad_workflow', trx.get('ad_workflow', WF), { ad_wf_node_id: N10 }); });   // the start node -> validate() sets IsValid Y
  step('S9c', (trx) => {
    const plan = { ad_org_id: OG, m_warehouse_id: R.warehouseId, s_resource_id: SITE, iscreateplan: 'Y', isrequiredmrp: 'Y', ismps: 'N', isphantom: 'N', isissue: 'N', isrequireddrp: 'N', order_policy: null };
    mk(trx, 'pp_product_planning', Object.assign({}, plan, { m_product_id: PID['CW-GT-01'], pp_product_bom_id: BOM['CW-GT-01'], ad_workflow_id: WF }));
    mk(trx, 'pp_product_planning', Object.assign({}, plan, { m_product_id: PID['PILE-PC-350'], pp_product_bom_id: BOM['PILE-PC-350'] }));
  });
  const WFR = k.one('SELECT isvalid, ad_table_id, durationunit, ad_wf_node_id FROM ad_workflow WHERE ad_workflow_id=?', [WF]);
  const NODES = k.q('SELECT value, name, setuptime, duration, s_resource_id FROM ad_wf_node WHERE ad_workflow_id=? ORDER BY value', [WF]);
  const NEXT = k.q('SELECT seqno FROM ad_wf_nodenext WHERE ad_wf_node_id=?', [N10]);
  const ACC = k.q('SELECT ad_role_id, isreadwrite FROM ad_workflow_access WHERE ad_workflow_id=?', [WF]);
  const PLANS = k.q('SELECT m.value v, pl.order_policy op, pl.ad_workflow_id wf, pl.s_resource_id res FROM pp_product_planning pl JOIN m_product m ON m.m_product_id=pl.m_product_id WHERE pl.ad_client_id=? ORDER BY m.value', [CL]);
  say('§CW-SEQ-S9 routing=' + WF + ' ' + JSON.stringify(WFR) + ' nodes=' + JSON.stringify(NODES.map((n) => [n.value, n.name, n.setuptime, n.duration])) + ' next=' + JSON.stringify(NEXT) + ' access=' + JSON.stringify(ACC) + ' planning=' + JSON.stringify(PLANS));
  // ── S10 award: the project generates its Project Order (ProjectGenOrder, AD_Process 164; legacy needs BP + location, warehouse, price list version - ProjectGenOrder.java:125-130) ──
  let ORD = null, OLINES = [];
  if (global.__S8) {
    const PJ = Number(k.one("SELECT c_project_id id FROM c_project WHERE ad_client_id=? AND value='CW-SEQ'", [CL]).id);
    const PT = Number(k.one("SELECT c_paymentterm_id id FROM c_paymentterm WHERE ad_client_id=? AND isdefault='Y' ORDER BY 1 LIMIT 1", [CL]).id);
    const REP = Number(k.one("SELECT ad_user_id id FROM ad_user WHERE ad_client_id=? AND name='cwadmin'", [CL]).id);
    step('S10a', (trx) => {
      const loc = mk(trx, 'c_location', { ad_org_id: 0, c_country_id: BD, city: 'Dhaka', address1: 'Project office' });
      const bp = mk(trx, 'c_bpartner', { ad_org_id: 0, value: 'CW-OWNER', name: 'Project owner (employer)', iscustomer: 'Y', isvendor: 'N', isemployee: 'N', c_bp_group_id: Number(k.one('SELECT c_bp_group_id id FROM c_bp_group WHERE ad_client_id=? ORDER BY isdefault DESC, 1 LIMIT 1', [CL]).id), c_paymentterm_id: PT });
      mk(trx, 'c_bpartner_location', { ad_org_id: 0, c_bpartner_id: bp.id(), c_location_id: loc.id(), name: 'Dhaka', isbillto: 'Y', isshipto: 'Y', ispayfrom: 'Y', isremitto: 'Y' });
    });
    const BP = Number(k.one("SELECT c_bpartner_id id FROM c_bpartner WHERE ad_client_id=? AND value='CW-OWNER'", [CL]).id);
    const BPL = Number(k.one('SELECT c_bpartner_location_id id FROM c_bpartner_location WHERE c_bpartner_id=?', [BP]).id);
    step('S10b', (trx) => { ML.saveEx(trx, 'c_project', trx.get('c_project', PJ), { c_bpartner_id: BP, c_bpartner_location_id: BPL, m_warehouse_id: R.warehouseId, c_paymentterm_id: PT, salesrep_id: REP, datecontract: '2026-12-18 00:00:00', datefinish: '2027-12-31 00:00:00' }); });
    const xg = k.inTrx(S, { ws: 'cw-seq-proc-164' }, (trx) => { const tx = AP.runInTrx(trx, 164, { tableId: 203, recordId: PJ, params: {} }); return { ok: !!tx.ok, summary: tx.summary }; });
    ORD = k.one('SELECT * FROM c_order WHERE ad_client_id=? AND c_project_id=? ORDER BY c_order_id DESC LIMIT 1', [CL, PJ]);
    OLINES = ORD ? k.q('SELECT ol.line, m.value v, ol.qtyordered q, ol.priceactual p, ol.linenetamt a FROM c_orderline ol JOIN m_product m ON m.m_product_id=ol.m_product_id WHERE ol.c_order_id=? ORDER BY ol.line', [ORD.c_order_id]) : [];
    say('§CW-SEQ-S10 generate ok=' + xg.ok + ' "' + String(xg.summary || xg.error || '').slice(0, 120) + '" order=' + (ORD && JSON.stringify({ no: ORD.documentno, st: ORD.docstatus, so: ORD.issotrx, bp: ORD.c_bpartner_id, total: ORD.totallines, promised: ORD.datepromised })) + ' lines=' + JSON.stringify(OLINES.map((l) => [l.line, l.v, l.q, l.p, l.a])));
  }
  // ── S11 Libero (§12.4 / §12.6): the bundle org.idempiere.mfg started headless the way the Libero witnesses start it (plugin_registry + host); Make-To-Order BOM for the
  //    piles (BOMType O, BOMUse M, same lines; the A/A BOM stays for Rollup BOM Cost). Legacy fact (MPPMRP.java C_OrderLine, the "PShepetko" gate; twin libero_pporder.mjs:353):
  //    MTO only for a STANDARD Order; ProjectGenOrder makes an On Credit order -> the user switches the draft Project Order to Standard Order, then completes it ──
  let MO = null, MOB = [], MON = [], MRP = [], CO = null;
  if (ORD) {
    const PR = require(path.join(ERP, 'plugin_registry.js')), MV = require(path.join(ERP, 'ad_modelval.js')), AC = require(path.join(ERP, 'ad_callout.js')), DP = require(path.join(ERP, 'doc_poster.js')), FSM = require(path.join(ERP, 'ad_docfsm.js'));
    globalThis.ModelLayer = ML; ['ModelTrade:model_trade', 'ModelCost:model_cost', 'ModelAsi:model_asi', 'ModelMaster:model_master'].forEach((x) => { const [g, m] = x.split(':'); globalThis[g] = require(path.join(ERP, m + '.js')); });   // the Libero chunks read these globals (the page's script tags; witness_libero_mto.js does the same)
    const host = { engineVersion: '1.0.0', db: { query: k.q, run: (sql, p) => db.run(sql, p || []) }, ops: { append: () => 0 }, modelval: MV, callout: AC, process: AP, postTokens: {}, docAction: ML, docClass: DP, docFsm: FSM, import: (u) => import(u) };
    const reg = PR.create(host), URL = 'file://' + path.join(ERP, 'plugins', 'libero_manufacturing.mjs');
    await reg.installBundle(URL); await reg.startBundle('org.idempiere.mfg'); await reg.need({ table: 'c_order' });
    say('§CW-SEQ-S11 libero bundle state=' + reg.get('org.idempiere.mfg').state);
    const GT = recipes.find((r) => r.code === 'CW-GT-01');
    // legacy: PP_Product_BOM is UNIQUE (AD_Client_ID, Value) (index ppproductbomunique) and MTO finds its BOM by Value = the product's search key; Rollup BOM Cost reads only
    //   BOMType A / BOMUse A - so the costing BOM of a make-to-order item carries another search key (a rename in the BOM window)
    step('S11r', (trx) => { ML.saveEx(trx, 'pp_product_bom', trx.get('pp_product_bom', BOM['CW-GT-01']), { value: 'CW-GT-01-COST', name: GT.name + ' (costing)' }); });
    step('S11a', (trx) => {
      const b = mk(trx, 'pp_product_bom', { ad_org_id: 0, m_product_id: PID['CW-GT-01'], value: 'CW-GT-01', name: GT.name + ' (make-to-order)', bomtype: 'O', bomuse: 'M', validfrom: '2022-06-15 00:00:00', c_uom_id: uomOf(GT.uom), description: 'Manufacturing BOM for works orders from the Project Order' });
      GT.lines.forEach((ln, i) => mk(trx, 'pp_product_bomline', { ad_org_id: 0, pp_product_bom_id: b.id(), m_product_id: PID[ln[0]], line: (i + 1) * 10, qtybom: ln[1], scrap: (ln[2] || {}).scrap_pct || 0, componenttype: 'CO', isqtypercentage: 'N', c_uom_id: Number(k.one('SELECT c_uom_id u FROM m_product WHERE m_product_id=?', [PID[ln[0]]]).u), validfrom: '2022-06-15 00:00:00' }));
    });
    const SOdt = Number(k.one("SELECT c_doctype_id id FROM c_doctype WHERE ad_client_id=? AND docbasetype='SOO' AND docsubtypeso='SO'", [CL]).id);
    step('S11b', (trx) => { ML.saveEx(trx, 'c_order', trx.get('c_order', ORD.c_order_id), { c_doctypetarget_id: SOdt }); });
    CO = k.inTrx(S, { ws: 'cw-seq-complete' }, (trx) => { const r = ML.runWorkflow(trx, 'c_order', ORD.c_order_id, 'CO'); return { ok: !!r && r.ok !== false, error: r && (r.msg || r.error) }; });
    CO.log.filter((l) => /LIBERO|MTO|DEFERRED|ERR/.test(l)).slice(0, 12).forEach((l) => say('    ' + (/MODEL-ERR/.test(l) ? String(l).split('\n').slice(0, 14).join(' | ') : String(l).slice(0, 240))));
    const ordNow = k.one('SELECT docstatus, documentno FROM c_order WHERE c_order_id=?', [ORD.c_order_id]);
    const gtLine = k.one('SELECT c_orderline_id id FROM c_orderline WHERE c_order_id=? AND m_product_id=?', [ORD.c_order_id, PID['CW-GT-01']]);
    MO = gtLine ? k.one('SELECT * FROM pp_order WHERE c_orderline_id=?', [gtLine.id]) : null;
    if (MO) {
      MOB = k.q('SELECT m.value v, bl.qtybom qb, bl.qtyrequiered qr FROM pp_order_bomline bl JOIN m_product m ON m.m_product_id=bl.m_product_id WHERE bl.pp_order_id=? ORDER BY bl.line', [MO.pp_order_id]);
      MON = k.q('SELECT value, name, setuptime, duration, setuptimerequiered sr, durationrequiered dr FROM pp_order_node WHERE pp_order_id=? ORDER BY value', [MO.pp_order_id]);
      MRP = k.q('SELECT ordertype, typemrp, docstatus, qty, m_product_id p, datestartschedule ds, datefinishschedule df FROM pp_mrp WHERE pp_order_id=? OR c_orderline_id=? ORDER BY pp_mrp_id', [MO.pp_order_id, gtLine.id]);
    }
    say('§CW-SEQ-S11 complete ok=' + CO.ok + ' ' + (CO.error || '') + ' order=' + JSON.stringify(ordNow) + ' MO=' + (MO && JSON.stringify({ no: MO.documentno, st: MO.docstatus, q: MO.qtyordered, bom: MO.pp_product_bom_id, wf: MO.ad_workflow_id, plant: MO.s_resource_id, start: MO.datestartschedule, finish: MO.datefinishschedule, desc: MO.description })));
    say('§CW-SEQ-S11 MO bomlines=' + JSON.stringify(MOB.map((b) => [b.v, b.qb, b.qr])) + ' nodes=' + JSON.stringify(MON.map((n) => [n.value, n.name, n.setuptime, n.duration, n.sr, n.dr])) + ' mrp=' + JSON.stringify(MRP.map((m) => [m.ordertype, m.typemrp, m.docstatus, m.qty, m.ds && String(m.ds).slice(0, 10), m.df && String(m.df).slice(0, 10)])));
  }
  // ── witness W-CW-SEQ-COST: rolled-up current cost == the hand values; 3 runs move (CW-GT-01 sits 3 levels above the leaves) ──
  const got = cur(); let judged = 0, failed = 0;
  Object.keys(HAND).forEach((c) => { judged++; const ok = got[c] != null && Math.abs(got[c] - HAND[c]) < 0.00005; if (!ok) failed++; say('  §CW-SEQ-CHECK ' + c + ' current=' + got[c] + ' hand=' + HAND[c] + ' ' + (ok ? 'OK' : 'FAIL')); });
  const QHAND = { 'CON-124': 13072.19, 'REB-60': 106.69, 'PILE-PC-350': 37142.51, 'CW-GT-01': 41796.01, 'CW-EW-01': 178.54, 'CW-ST-CONC': 21447.36 };   // g4_check.py quotes (own x 1.135, 2 dp)
  Object.keys(QHAND).forEach((c) => { judged++; const ok = QUOTE[c] != null && Math.abs(QUOTE[c] - QHAND[c]) < 0.005; if (!ok) failed++; say('  §CW-SEQ-CHECK quote ' + c + ' list=' + QUOTE[c] + ' hand=' + QHAND[c] + ' ' + (ok ? 'OK' : 'FAIL')); });
  Object.keys(HAND).forEach((c) => { judged++; const ok = OWN[c] != null && Math.abs(OWN[c] - HAND[c]) < 0.00005; if (!ok) failed++; say('  §CW-SEQ-CHECK own-list ' + c + ' price=' + OWN[c] + ' cost(hand)=' + HAND[c] + ' ' + (ok ? 'OK' : 'FAIL')); });
  Object.keys(HAND).forEach((c) => { judged++; const want = Math.round(HAND[c] * 100) / 100, ok = QLIM[c] != null && Math.abs(QLIM[c] - want) < 0.005; if (!ok) failed++; say('  §CW-SEQ-CHECK limit ' + c + ' list=' + QLIM[c] + ' own(2dp)=' + want + ' ' + (ok ? 'OK' : 'FAIL')); });
  if (global.__S8) {   // by hand: amt = qty x quote; margin = (quote - own at 2 dp) x qty; header = sum of the lines (MProjectLine.updateHeader)
    let tot = 0; global.__S8.L.forEach((r) => { judged++; const item = r.v, q = Number(r.q), amt = Math.round(q * QHAND[item] * 100) / 100, mg = Math.round((QHAND[item] - Math.round(HAND[item] * 100) / 100) * q * 100) / 100;
      tot += Number(r.a); const ok = Math.abs(Number(r.a) - amt) < 0.0051 && Math.abs(Number(r.mg) - mg) < 0.0051; if (!ok) failed++; say('  §CW-SEQ-CHECK line ' + r.line + ' ' + r.v + ' amt=' + r.a + '/' + amt + ' margin=' + r.mg + '/' + mg + ' ' + (ok ? 'OK' : 'FAIL')); });
    judged++; const hok = Math.abs(Number(global.__S8.H.a) - tot) < 0.0051; if (!hok) failed++; say('  §CW-SEQ-CHECK header plannedamt=' + global.__S8.H.a + ' sum(lines)=' + tot.toFixed(2) + ' ' + (hok ? 'OK' : 'FAIL'));
  }
  { judged++; const ok = WFR.isvalid === 'Y' && WFR.ad_table_id == null && WFR.durationunit === 'D' && NODES.length === 2 && Number(NODES[0].setuptime) === ROUTE.setupH && Number(NODES[1].duration) === ROUTE.drivingH && NODES.every((n) => Number(n.s_resource_id) === RIG) && NEXT.length === 1 && Number(NEXT[0].seqno) === 10 && ACC.length === 1;
    if (!ok) failed++; say('  §CW-SEQ-CHECK routing valid=' + WFR.isvalid + ' setup=' + (NODES[0] && NODES[0].setuptime) + 'd driving=' + (NODES[1] && NODES[1].duration) + 'd/' + ROUTE.perCycle + ' piles next=' + NEXT.length + ' access=' + ACC.length + ' ' + (ok ? 'OK' : 'FAIL')); }
  { judged++; const ok = PLANS.length === 2 && PLANS.every((p) => p.op === 'LFL' && Number(p.res) === SITE) && PLANS.find((p) => p.v === 'CW-GT-01' && Number(p.wf) === WF);
    if (!ok) failed++; say('  §CW-SEQ-CHECK planning rows=' + PLANS.length + ' ' + JSON.stringify(PLANS) + ' ' + (ok ? 'OK' : 'FAIL')); }
  { judged++; const ok = RESP.length === leaves.filter((l) => l.sec !== 'materials_estimate').length + 1 && RESP.every((r) => r.t === 'R');
    if (!ok) failed++; say('  §CW-SEQ-CHECK resource-born products=' + RESP.length + ' ' + (ok ? 'OK' : 'FAIL')); }
  if (global.__S8) {   // S10: the Project Order = the project, line for line (ProjectGenOrder: qty = planned - invoiced, price = planned; amounts at the order's 2 dp)
    judged++; const L = global.__S8.L, ok = !!ORD && ORD.issotrx === 'Y' && ORD.docstatus === 'DR' && OLINES.length === L.length && OLINES.every((o, i) => o.v === L[i].v && Math.abs(Number(o.q) - Number(L[i].q)) < 1e-9 && Math.abs(Number(o.p) - Number(L[i].p)) < 1e-9)
      && Math.abs(Number(ORD.totallines) - Math.round(Number(global.__S8.H.a) * 100) / 100) < 0.0051;
    if (!ok) failed++; say('  §CW-SEQ-CHECK project-order ' + (ORD && ORD.documentno) + ' lines=' + OLINES.length + ' total=' + (ORD && ORD.totallines) + ' project=' + global.__S8.H.a + ' ' + (ok ? 'OK' : 'FAIL'));
  }
  if (ORD) {   // S11 by hand: MTO MO for the pile line; components = recipe x 7575; driving required = ceil(7575 / (rigs x 2)) days; mobilisation = setup 1 day; one MO supply row
    const n = Number(OLINES.find((l) => l.v === 'CW-GT-01').q), GT = recipes.find((r) => r.code === 'CW-GT-01'), cyc = Math.ceil(n / ROUTE.perCycle);
    judged++; const okMo = CO && CO.ok && !!MO && Number(MO.qtyordered) === n && /^Make-To-Order/.test(String(MO.description)) && Number(MO.ad_workflow_id) === WF && Number(MO.s_resource_id) === SITE;
    if (!okMo) failed++; say('  §CW-SEQ-CHECK mto-order order=' + (CO && CO.ok) + ' MO=' + (MO && MO.documentno) + ' qty=' + (MO && MO.qtyordered) + '/' + n + ' ' + (okMo ? 'OK' : 'FAIL'));
    judged++; const okB = MOB.length === GT.lines.length && GT.lines.every((ln) => { const b = MOB.find((x) => x.v === ln[0]); return b && Math.abs(Number(b.qr) - ln[1] * n) < 1e-6; });
    if (!okB) failed++; say('  §CW-SEQ-CHECK mto-bom ' + JSON.stringify(MOB.map((b) => [b.v, b.qr])) + ' hand=' + JSON.stringify(GT.lines.map((ln) => [ln[0], ln[1] * n])) + ' ' + (okB ? 'OK' : 'FAIL'));
    judged++; const mob = MON.find((x) => x.name === 'Mobilisation'), drv = MON.find((x) => x.name === 'Driving'), okR = !!mob && !!drv && Number(mob.sr) === ROUTE.setupH && Number(drv.dr) === cyc * ROUTE.drivingH;
    if (!okR) failed++; say('  §CW-SEQ-CHECK mto-routing mobilisation setup=' + (mob && mob.sr) + ' driving=' + (drv && drv.dr) + ' hand=' + (cyc * ROUTE.drivingH) + ' (' + cyc + ' cycles of ' + ROUTE.perCycle + ') ' + (okR ? 'OK' : 'FAIL'));
    judged++; const sup = MRP.filter((m) => m.ordertype === 'MOP' && m.typemrp === 'S'), okM = sup.length === 1 && Number(sup[0].qty) === n && MRP.some((m) => m.ordertype === 'SOO' && m.typemrp === 'D');
    if (!okM) failed++; say('  §CW-SEQ-CHECK mto-mrp supply=' + sup.length + ' rows=' + MRP.length + ' ' + (okM ? 'OK' : 'FAIL'));
  }
  judged++; const runsOk = moving === 3; if (!runsOk) failed++; say('  §CW-SEQ-CHECK moving_runs=' + moving + ' expect=3 ' + (runsOk ? 'OK' : 'FAIL'));
  if (!leafCosted) say('§CW-SEQ-VACUOUS no leaf carries a cost: every roll-up sums zeros');
  say('§CW-SEQ-VERDICT ' + (!judged ? 'INCONCLUSIVE' : failed ? 'FAIL' : 'PASS') + ' judged=' + judged + ' failed=' + failed + ' break=' + (BREAK || 'none'));
  fs.writeFileSync(OUT, Buffer.from(db.export()));
  say('§CW-SEQ-WROTE ' + OUT + ' ' + fs.statSync(OUT).size);
  process.exit(failed ? 1 : 0);
})().catch((e) => { say('§CW-SEQ-VERDICT FAIL harness: ' + (e && e.stack || e)); KLOG.slice(-30).forEach((l) => say('  kernel: ' + l)); process.exit(2); });
