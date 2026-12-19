#!/usr/bin/env node
// ⚠ DO NOT REMOVE — Implementing bim-compiler prompts/FILM_CIVILWORKS_ERP_LIBERO.md §12.5 (b) — Witness: W-CW-SEQ-COST
//   Sequel film DB ("Civil Works Project - ERP setup"): a BDT "Civil Works" tenant whose recipe costs come out of the twin's own processes.
//   READ THE LOG after every run: every step prints a §CW-SEQ-<step> line; the verdict is §CW-SEQ-VERDICT, never the exit code alone.
//   Every write goes through the kernel model layer (ML.newRecord(...).saveEx() = PO.save with beforeSave/validators/afterSave) or a ported process
//   (AP.runInTrx); never a raw INSERT. Data: rates_bd.json beside this file (public). Writes only the output path.
// THE ISSUE it proves or disproves: does the chain resource price -> standard cost -> recipe (BOM) -> Rollup BOM Cost give each recipe item the unit
//   cost computed by hand from the same data (§12.5 hand values), with no number typed in?
// Usage: node seq_build.js <out.db> [--break=noLeafCost|oneRun]      (OOTB=<bim-ootb checkout>, default ~/bim-ootb)
//        node seq_build.js <out.db> --plan [--break=noPlan]            §14.4: S13 the job PLANNED (material plan + capacity plan) instead of S12's one order; Witness: W-CW-SEQ-MRP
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
const args = process.argv.slice(2), PLAN = args.includes('--plan'), OUT = args.find((a) => !a.startsWith('--')), BREAK = ((args.find((a) => a.startsWith('--break=')) || '').split('=')[1]) || '';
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
  const ROUTE = { setupH: 1, drivingH: 1, perCycle: DATA.conventions.pile_rigs * DATA.conventions.piles_driven_per_rig_day };
  // §14.7 (session 12): the PLAN runs 13 rigs (planning convention, owner 'Keep end, add rig'); the baseline S9-S12 keep 12. --break=oneRig keeps 12 in the plan.
  // §14.10: planning preferences are AD_SysConfig rows (iDempiere AD: System Config), seeded here from ONE default list; plan code reads ONLY the rows (cfg below).
  const PLAN_CFG_DEFAULTS = { CW_PLAN_PILE_RIGS: BREAK === 'oneRig' ? 12 : 13, CW_PLAN_DRIVING_DAYS_WEEK: 6, CW_PLAN_ORDER_POLICY: 'POQ', CW_PLAN_ORDER_PERIOD_DAYS: 7,
    'CW_PLAN_LEAD_MAT-CEMENT': 7, 'CW_PLAN_LEAD_MAT-SAND': 3, 'CW_PLAN_LEAD_MAT-CHIPS': 3, 'CW_PLAN_LEAD_MAT-ROD': 21, CW_PLAN_HORIZON_DAYS: 400,
    CW_PLAN_PLANT_SCALED: 'Y', CW_PLAN_MOBILISATION_ONCE: 'Y', CW_PLAN_AWARD_DATE: '2026-12-18' };
  // ── §12.5 (f), owner 2026-12-19 "Routing carries them": labour + plant are costed by the ROUTING (Activity Control), not issued from the works-order BOM (legacy MPPOrder.java:1597
  //    books an un-issued resource line as usage variance on Close). One CREW per routing step = a work centre whose day rate = UnitsCycles x sum(recipe resource line qty x its standard
  //    cost): the recipe's own resources for one cycle, nothing new. Crew sizes come from the driving rate (24 piles/day): mixers = ceil(24 x 1.7318 / 10), rod-binders = ceil(24 x 135.946 / 100).
  //    Activity Control reads the cost elements with CostingMethod S of type R/O/B (libero_cost.mjs elements + createActivityControl :442-483) -> a "Resource" element (type R, method S;
  //    MCostElement.beforeSave only keeps Material/Outside Processing unique per method) ──
  const C = DATA.conventions, RES = new Set(RESP.map((r) => r.v)), RCP = (c) => recipes.find((r) => r.code === c);
  const lineOf = (c, child) => RCP(c).lines.find((ln) => ln[0] === child)[1];
  const PER_DAY = ROUTE.perCycle, MIXERS = Math.ceil(PER_DAY * lineOf('PILE-PC-350', 'CON-124') / C.mixer_output_m3_per_day), BINDERS = Math.ceil(PER_DAY * lineOf('PILE-PC-350', 'REB-60') / C.rodbinder_kg_per_day);
  const CREWS = [
    { v: 'WC-PILING', recipe: 'CW-GT-01', per: PER_DAY, n: 'Piling crew (' + C.pile_rigs + ' rigs)' },
    { v: 'WC-BATCHING', recipe: 'CON-124', per: MIXERS * C.mixer_output_m3_per_day, n: 'Batching crew (' + MIXERS + ' mixers)' },
    { v: 'WC-RODBINDING', recipe: 'REB-60', per: BINDERS * C.rodbinder_kg_per_day, n: 'Rod-binding crew (' + BINDERS + ' rod-binders)' },
    { v: 'WC-CASTING', recipe: 'PILE-PC-350', per: PER_DAY, n: 'Casting yard (' + PER_DAY + ' piles a day)' }];   // YELLOW: casting keeps pace with driving; the recipe names no casting resource -> rate 0
  const stdM = (code) => Number((k.one('SELECT currentcostprice c FROM m_cost WHERE m_product_id=? AND m_costelement_id=? AND c_acctschema_id=?', [PID[code], CE, as.id]) || {}).c || 0);
  CREWS.forEach((cw) => { cw.mix = resLinesOf(cw.recipe).map((ln) => [ln[0], ln[1] * cw.per]); cw.rate = Math.round(cw.mix.reduce((a, [c, q]) => a + q * stdM(c), 0) * 10000) / 10000; });
  function resLinesOf(c) { return RCP(c).lines.filter((ln) => RES.has(ln[0])); }
  // LG16 (Libero, source read): CRP reads the resource type UOM SYMBOL (DefaultRoutingServiceImpl.java:519, needs D) and Activity Control reads its X12DE355 (getDurationBaseSec :735-760,
  //   isDay = DA only) - stock "Day" is d/DA (CRP refuses, LG13), stock "Work Day" is D/WD (Activity Control refuses "@NotSupported@ @C_UOM_ID@=Work Day"). The tenant's own UOM
  //   "Crew day" (symbol D, X12 DA; legacy C_UOM is unique on (client, name) only) satisfies both readers.
  step('S9u', (trx) => { const u = mk(trx, 'c_uom', { x12de355: 'DA', uomsymbol: 'D', name: 'Crew day', stdprecision: 2, costingprecision: 4, isdefault: 'N' });
    mk(trx, 's_resourcetype', { value: 'CREW-DAY', name: 'Crew (day)', c_uom_id: u.id(), m_product_category_id: CAT.RES, c_taxcategory_id: R.taxCategoryId, allowuomfractions: 'Y', isdateslot: 'Y', istimeslot: 'N', issingleassignment: 'N',
      onmonday: 'Y', ontuesday: 'Y', onwednesday: 'Y', onthursday: 'Y', onfriday: 'Y', onsaturday: 'Y', onsunday: 'N' }); });
  RTYPE['CREW-DAY'] = Number(k.one("SELECT s_resourcetype_id id FROM s_resourcetype WHERE ad_client_id=? AND value='CREW-DAY'", [CL]).id);
  step('S9g', (trx) => {
    mk(trx, 'm_costelement', { name: 'Resource', description: 'Labour and plant booked by the routing (Activity Control)', costelementtype: 'R', costingmethod: 'S', iscalculated: 'N' });
    CREWS.forEach((cw) => mk(trx, 's_resource', { ad_org_id: OG, value: cw.v, name: cw.n, description: 'per day: ' + cw.mix.map(([c, q]) => q + ' ' + c).join(' + '), s_resourcetype_id: RTYPE['CREW-DAY'], m_warehouse_id: R.warehouseId,
      isavailable: 'Y', percentutilization: 100, dailycapacity: 8, ismanufacturingresource: 'Y', manufacturingresourcetype: 'WC' }));
  });
  const CE_R = Number(k.one("SELECT m_costelement_id id FROM m_costelement WHERE ad_client_id=? AND costelementtype='R'", [CL]).id);
  const COSTTYPE = Number(k.one('SELECT m_costtype_id id FROM c_acctschema WHERE c_acctschema_id=?', [as.id]).id);
  CREWS.forEach((cw) => { cw.res = Number(k.one('SELECT s_resource_id id FROM s_resource WHERE ad_client_id=? AND value=?', [CL, cw.v]).id); cw.prod = Number(k.one('SELECT m_product_id id FROM m_product WHERE s_resource_id=?', [cw.res]).id); });
  step('S9h', (trx) => {   // the Product Costs tab: the crew's Resource-element standard cost = its day rate
    CREWS.forEach((cw) => { const ex = k.one('SELECT * FROM m_cost WHERE m_product_id=? AND m_costelement_id=? AND c_acctschema_id=?', [cw.prod, CE_R, as.id]);
      if (ex) ML.saveEx(trx, 'm_cost', trx.get('m_cost', ex.m_cost_id), { currentcostprice: cw.rate });
      else mk(trx, 'm_cost', { m_product_id: cw.prod, m_attributesetinstance_id: 0, c_acctschema_id: as.id, m_costtype_id: COSTTYPE, m_costelement_id: CE_R, currentcostprice: cw.rate, futurecostprice: 0, currentqty: 0, cumulatedamt: 0, cumulatedqty: 0 }); });
  });
  const CREWRATE = CREWS.map((cw) => [cw.v, cw.per, cw.rate, Number((k.one('SELECT currentcostprice c FROM m_cost WHERE m_product_id=? AND m_costelement_id=?', [cw.prod, CE_R]) || {}).c)]);
  say('§CW-SEQ-S9 crews mixers=' + MIXERS + ' rodbinders=' + BINDERS + ' ' + JSON.stringify(CREWS.map((cw) => ({ v: cw.v, per: cw.per, mix: cw.mix, rate: cw.rate }))) + ' stored=' + JSON.stringify(CREWRATE) + ' resourceElement=' + CE_R);
  const PILECREW = CREWS[0].res;   // DurationUnit Day (the recipe's rig-day; no time slot - LG12): mobilisation 1 day (YELLOW; PWD 09.14 prices it, gives no time), driving 1 day per cycle of rigs x 2 piles
  step('S9a', (trx) => {
    const w = ML.newRecord(trx, 'ad_workflow', { ad_client_id: CL, ad_org_id: 0, value: 'CW-GT-01', name: 'Driven piles 350 mm, 18 m (routing)', workflowtype: 'M', accesslevel: '3', entitytype: 'U', author: 'Civil Works', durationunit: 'D', s_resource_id: PILECREW,
      description: 'Mobilisation (setup ' + ROUTE.setupH + ' day) then driving ' + ROUTE.drivingH + ' day per cycle of ' + ROUTE.perCycle + ' piles (' + DATA.conventions.pile_rigs + ' rigs x ' + DATA.conventions.piles_driven_per_rig_day + ' piles per rig-day)' }).saveEx();
    const n1 = ML.newRecord(trx, 'ad_wf_node', { ad_client_id: CL, ad_org_id: 0, ad_workflow_id: w.id(), value: '10', name: 'Mobilisation', action: 'Z', entitytype: 'U', s_resource_id: PILECREW, setuptime: ROUTE.setupH, duration: 0, unitscycles: 1 }).saveEx();
    const n2 = ML.newRecord(trx, 'ad_wf_node', { ad_client_id: CL, ad_org_id: 0, ad_workflow_id: w.id(), value: '20', name: 'Driving', action: 'Z', entitytype: 'U', s_resource_id: PILECREW, duration: ROUTE.drivingH, unitscycles: ROUTE.perCycle }).saveEx();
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
      GT.lines.filter((ln) => !RES.has(ln[0])).forEach((ln, i) => mk(trx, 'pp_product_bomline', { ad_org_id: 0, pp_product_bom_id: b.id(), m_product_id: PID[ln[0]], line: (i + 1) * 10, qtybom: ln[1], scrap: (ln[2] || {}).scrap_pct || 0, componenttype: 'CO', isqtypercentage: 'N', c_uom_id: Number(k.one('SELECT c_uom_id u FROM m_product WHERE m_product_id=?', [PID[ln[0]]]).u), validfrom: '2022-06-15 00:00:00' }));
    });
    // Product Planning of the driven piles names the works-order BOM (it was set before that BOM existed; MTO itself finds the BOM by search key, MPPMRP.createMOMakeTo)
    step('S11p', (trx) => { const pl = k.one('SELECT pp_product_planning_id id FROM pp_product_planning WHERE m_product_id=?', [PID['CW-GT-01']]); const b = k.one("SELECT pp_product_bom_id id FROM pp_product_bom WHERE ad_client_id=? AND value='CW-GT-01'", [CL]);
      ML.saveEx(trx, 'pp_product_planning', trx.get('pp_product_planning', pl.id), { pp_product_bom_id: b.id }); });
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
  // ── S12 the works orders WORKED (§12.5 (f)): routings + works-order BOMs for the made items, planner-made MOs read off the parent's BOM line, the raw materials bought and received,
  //    then bottom-up per order: Activity Control per routing step (as planned) -> Order Receipt & Issue BackFlush -> Close. Every quantity is read from the previous document. ──
  let S12 = null, S13 = null;
  if (MO) {
    const lib = (await import('file://' + path.join(ERP, 'plugins', 'libero_cost.mjs'))).create({ docAction: ML });   // the collector entry points (as witness_libero_activity.js imports them)
    const CASTPER = PER_DAY;   // YELLOW: casting keeps pace with driving (the recipe names no casting resource)
    const ROUTES = [
      { code: 'CON-124', n: 'Concrete batching (routing)', res: CREWS[1].res, nodes: [['10', 'Batching', 0, 1, CREWS[1].per]] },
      { code: 'REB-60', n: 'Reinforcement cut and bend (routing)', res: CREWS[2].res, nodes: [['10', 'Cut and bend', 0, 1, CREWS[2].per]] },
      { code: 'PILE-PC-350', n: 'Precast pile casting (routing)', res: CREWS[3].res, nodes: [['10', 'Casting', 0, 1, CASTPER]] }];
    step('S12a', (trx) => {
      ROUTES.forEach((rt) => {
        const w = ML.newRecord(trx, 'ad_workflow', { ad_client_id: CL, ad_org_id: 0, value: rt.code, name: rt.n, workflowtype: 'M', accesslevel: '3', entitytype: 'U', author: 'Civil Works', durationunit: 'D', s_resource_id: rt.res,
          description: rt.nodes.map((x) => x[1] + ' ' + x[3] + ' day per cycle of ' + x[4]).join(', ') }).saveEx();
        rt.nodes.forEach((x) => ML.newRecord(trx, 'ad_wf_node', { ad_client_id: CL, ad_org_id: 0, ad_workflow_id: w.id(), value: x[0], name: x[1], action: 'Z', entitytype: 'U', s_resource_id: rt.res, setuptime: x[2], duration: x[3], unitscycles: x[4] }).saveEx());
      });
    });
    ROUTES.forEach((rt) => { rt.wf = Number(k.one('SELECT ad_workflow_id id FROM ad_workflow WHERE ad_client_id=? AND value=?', [CL, rt.code]).id); rt.start = Number(k.one("SELECT ad_wf_node_id id FROM ad_wf_node WHERE ad_workflow_id=? AND value='10'", [rt.wf]).id); });
    step('S12b', (trx) => { ROUTES.forEach((rt) => ML.saveEx(trx, 'ad_workflow', trx.get('ad_workflow', rt.wf), { ad_wf_node_id: rt.start })); });
    // works-order BOMs (BOMUse M): the materials of each recipe; the A/A costing BOMs stay for Rollup BOM Cost
    step('S12c', (trx) => {
      // entered TOP-DOWN (the cast pile first, then what goes into it): a component's Low Level is set only when its BOM line is saved (parent level + 1, MPPProductBOMLine.afterSave
      //   :251-258, no cascade) and Calculate Material Plan walks by Low Level - entered bottom-up the materials stay on their parents' level and are never planned (§14.5, measured)
      [...ROUTES].sort((a, b) => (b.code === 'PILE-PC-350') - (a.code === 'PILE-PC-350')).forEach((rt) => { const r = RCP(rt.code); const b = mk(trx, 'pp_product_bom', { ad_org_id: 0, m_product_id: PID[rt.code], value: rt.code + '-WO', name: r.name + ' (works order)', bomtype: 'A', bomuse: 'M', validfrom: '2022-06-15 00:00:00', c_uom_id: uomOf(r.uom), description: 'Materials only; labour and plant ride the routing' });
        r.lines.filter((ln) => !RES.has(ln[0])).forEach((ln, i) => mk(trx, 'pp_product_bomline', { ad_org_id: 0, pp_product_bom_id: b.id(), m_product_id: PID[ln[0]], line: (i + 1) * 10, qtybom: ln[1], scrap: (ln[2] || {}).scrap_pct || 0, componenttype: 'CO', isqtypercentage: 'N',
          c_uom_id: Number(k.one('SELECT c_uom_id u FROM m_product WHERE m_product_id=?', [PID[ln[0]]]).u), validfrom: '2022-06-15 00:00:00' })); });
    });
    ROUTES.forEach((rt) => { rt.bom = Number(k.one('SELECT pp_product_bom_id id FROM pp_product_bom WHERE ad_client_id=? AND value=?', [CL, rt.code + '-WO']).id); });
    step('S12d', (trx) => {   // Product Planning: BOM + routing + plant + warehouse (PILE-PC-350's S9 row gains them; the made items get theirs)
      ROUTES.forEach((rt) => { const ex = k.one('SELECT pp_product_planning_id id FROM pp_product_planning WHERE m_product_id=?', [PID[rt.code]]);
        if (ex) ML.saveEx(trx, 'pp_product_planning', trx.get('pp_product_planning', ex.id), { pp_product_bom_id: rt.bom, ad_workflow_id: rt.wf });
        else mk(trx, 'pp_product_planning', { ad_org_id: OG, m_warehouse_id: R.warehouseId, s_resource_id: SITE, iscreateplan: 'Y', isrequiredmrp: 'Y', ismps: 'N', isphantom: 'N', isissue: 'N', isrequireddrp: 'N', m_product_id: PID[rt.code], pp_product_bom_id: rt.bom, ad_workflow_id: rt.wf }); });
    });
    const MOP = Number(k.one("SELECT c_doctype_id id FROM c_doctype WHERE ad_client_id=? AND docbasetype='MOP' ORDER BY isdefault DESC, 1 LIMIT 1", [CL]).id);
    const reqOf = (oid, code) => Number(k.one('SELECT qtyrequiered q FROM pp_order_bomline WHERE pp_order_id=? AND m_product_id=?', [oid, PID[code]]).q);
    // the Manufacturing Order window: product -> CalloutOrder.product fills BOM + routing from Product Planning; DateOrdered / DateStartSchedule default @#Date@; DatePromised typed = the parent's start
    function makeMO(code, qty, parent) {
      const pl = k.one('SELECT * FROM pp_product_planning WHERE m_product_id=?', [PID[code]]);
      let id = null;
      step('S12-mo-' + code, (trx) => { const o = mk(trx, 'pp_order', { ad_org_id: OG, line: 10, m_product_id: PID[code], pp_product_bom_id: pl.pp_product_bom_id, ad_workflow_id: pl.ad_workflow_id, s_resource_id: pl.s_resource_id, m_warehouse_id: pl.m_warehouse_id,
        c_uom_id: Number(k.one('SELECT c_uom_id u FROM m_product WHERE m_product_id=?', [PID[code]]).u), qtyentered: qty, qtyordered: qty, dateordered: MO.dateordered, datestartschedule: MO.dateordered, datepromised: parent.datestartschedule, datefinishschedule: parent.datestartschedule,
        c_doctype_id: MOP, c_doctypetarget_id: MOP, docstatus: 'DR', docaction: 'CO', priorityrule: '5', description: 'For ' + parent.documentno + ' (' + k.one('SELECT value v FROM m_product WHERE m_product_id=?', [parent.m_product_id]).v + ')' }); });
      id = Number(k.one('SELECT pp_order_id id FROM pp_order WHERE ad_client_id=? AND m_product_id=? ORDER BY pp_order_id DESC LIMIT 1', [CL, PID[code]]).id);
      const r = k.inTrx(S, { ws: 'cw-seq-mo-co-' + code }, (trx) => { const x = ML.runWorkflow(trx, 'pp_order', id, 'CO'); return { ok: !!x && x.ok !== false, error: x && (x.msg || x.error) }; });
      const o = k.one('SELECT * FROM pp_order WHERE pp_order_id=?', [id]);
      say('§CW-SEQ-S12 MO ' + o.documentno + ' ' + code + ' qty=' + o.qtyordered + ' promised=' + o.datepromised + ' complete ok=' + r.ok + ' ' + (r.error || '') + ' status=' + o.docstatus + ' lines=' + JSON.stringify(k.q('SELECT m.value v, bl.qtyrequiered q, bl.scrap s FROM pp_order_bomline bl JOIN m_product m ON m.m_product_id=bl.m_product_id WHERE bl.pp_order_id=? ORDER BY bl.line', [id]).map((b) => [b.v, b.q, b.s])) + ' nodes=' + JSON.stringify(k.q('SELECT name, durationrequiered d, setuptimerequiered s, qtyrequiered q, s_resource_id r FROM pp_order_node WHERE pp_order_id=?', [id]).map((n) => [n.name, n.q, n.d, n.s, n.r])));
      if (!r.ok) r.log.filter((l) => /§|ERR/.test(l)).slice(0, 10).forEach((l) => say('    ' + String(l).slice(0, 240)));
      return o;
    }
    if (PLAN) {
    // ── S13 the job PLANNED (§14.4): the planner replaces the one Make-to-Order order by a weekly driving programme; Calculate Material Plan + Calculate Capacity Plan do the rest.
    //    Every quantity below the 53 driving orders is written by the two processes; the conventions (week, lead times, horizon) are DATA.conventions.planning (YELLOW). ──
    step('S13-cfg', (trx) => { Object.entries(PLAN_CFG_DEFAULTS).forEach(([name, value]) => mk(trx, 'ad_sysconfig', { ad_client_id: CL, ad_org_id: 0, name, value: String(value), configurationlevel: 'C', entitytype: 'U', isactive: 'Y', description: 'Civil Works planning preference (§14.10)' })); });
    const cfg = (name) => { const r = k.one('SELECT value v FROM ad_sysconfig WHERE ad_client_id=? AND name=?', [CL, name]); if (!r) throw new Error('missing AD_SysConfig ' + name); return r.v; };
    const PLAN_RIGS = Number(cfg('CW_PLAN_PILE_RIGS')), PLAN_PER_DAY = PLAN_RIGS * DATA.conventions.piles_driven_per_rig_day, POLICY = cfg('CW_PLAN_ORDER_POLICY'), PERIOD = Number(cfg('CW_PLAN_ORDER_PERIOD_DAYS')), HORIZON = Number(cfg('CW_PLAN_HORIZON_DAYS'));
    const MOB_ONCE = cfg('CW_PLAN_MOBILISATION_ONCE') === 'Y', AWARD = cfg('CW_PLAN_AWARD_DATE');
    // §14.10 chooser rule: the policy must be a value of the AD list (PP_Product_Planning Order Policy), exactly as the window's dropdown would allow
    if (!k.one("SELECT l.value v FROM ad_ref_list l JOIN ad_reference r ON r.ad_reference_id=l.ad_reference_id WHERE r.name='PP_Product_Planning Order Policy' AND l.value=?", [POLICY])) throw new Error('CW_PLAN_ORDER_POLICY ' + POLICY + ' is not in the AD list');
    const n = Number(MO.qtyordered), perWeek = PLAN_PER_DAY * Number(cfg('CW_PLAN_DRIVING_DAYS_WEEK')), weeks = Math.ceil(n / perWeek);
    const PLANT_F = cfg('CW_PLAN_PLANT_SCALED') === 'Y' ? PLAN_PER_DAY / PER_DAY : 1;
    const dAdd = (d, x) => new Date(Date.parse(String(d).slice(0, 10) + 'T00:00:00Z') + x * 86400000).toISOString().slice(0, 10), d10 = (v) => (v == null ? null : String(v).slice(0, 10));
    const promise = d10(ORD.datepromised), lastSat = dAdd(promise, -((new Date(promise + 'T00:00:00Z').getUTCDay() + 1) % 7));   // the Saturday on or before the order's promise
    const QW = []; for (let w = 0; w < weeks; w++) QW.push({ w: w + 1, qty: w < weeks - 1 ? perWeek : n - perWeek * (weeks - 1), promised: dAdd(lastSat, -7 * (weeks - 1 - w)) });
    const VO = k.inTrx(S, { ws: 'cw-seq-s13-void' }, (trx) => { const x = ML.runWorkflow(trx, 'pp_order', MO.pp_order_id, 'VO'); return { ok: !!x && x.ok !== false, error: x && (x.msg || x.error) }; });
    const moAfter = k.one('SELECT docstatus s, qtyordered q FROM pp_order WHERE pp_order_id=?', [MO.pp_order_id]), mrpLeft = k.q('SELECT ordertype o, typemrp t, docstatus s, qty q, pp_order_id mo FROM pp_mrp WHERE ad_client_id=? ORDER BY pp_mrp_id', [CL]);
    say('§CW-SEQ-S13 a void MTO order ' + MO.documentno + ' ok=' + VO.ok + ' ' + (VO.error || '') + ' status=' + moAfter.s + ' qty=' + moAfter.q + ' mrp rows left=' + JSON.stringify(mrpLeft.map((m) => [m.o, m.t, m.s, m.q])));
    // S13c purchasing + planning data
    const PTv = Number(k.one("SELECT c_paymentterm_id id FROM c_paymentterm WHERE ad_client_id=? AND isdefault='Y' ORDER BY 1 LIMIT 1", [CL]).id);
    const MATPL = Number(k.one("SELECT m_pricelist_id id FROM m_pricelist WHERE ad_client_id=? AND name LIKE 'Material estimates%'", [CL]).id);
    const priceOf = (pid) => Number(k.one('SELECT pp.pricestd s FROM m_productprice pp JOIN m_pricelist_version v ON v.m_pricelist_version_id=pp.m_pricelist_version_id WHERE v.m_pricelist_id=? AND pp.m_product_id=?', [MATPL, pid]).s);
    const LEAD = { 'MAT-CEMENT': Number(cfg('CW_PLAN_LEAD_MAT-CEMENT')), 'MAT-SAND': Number(cfg('CW_PLAN_LEAD_MAT-SAND')), 'MAT-CHIPS': Number(cfg('CW_PLAN_LEAD_MAT-CHIPS')), 'MAT-ROD': Number(cfg('CW_PLAN_LEAD_MAT-ROD')) }, MATS = Object.keys(LEAD);
    step('S13c1', (trx) => {
      const loc = mk(trx, 'c_location', { ad_org_id: 0, c_country_id: BD, city: 'Dhaka', address1: 'Supplier yard' });
      const bp = mk(trx, 'c_bpartner', { ad_org_id: 0, value: 'CW-SUPPLIER', name: 'Materials supplier', iscustomer: 'N', isvendor: 'Y', isemployee: 'N', c_bp_group_id: Number(k.one('SELECT c_bp_group_id id FROM c_bp_group WHERE ad_client_id=? ORDER BY isdefault DESC, 1 LIMIT 1', [CL]).id), po_paymentterm_id: PTv, c_paymentterm_id: PTv, po_pricelist_id: MATPL });
      mk(trx, 'c_bpartner_location', { ad_org_id: 0, c_bpartner_id: bp.id(), c_location_id: loc.id(), name: 'Dhaka', isbillto: 'Y', isshipto: 'Y', ispayfrom: 'Y', isremitto: 'Y' });
      MATS.forEach((v) => { const pr = priceOf(PID[v]); mk(trx, 'm_product_po', { ad_org_id: 0, m_product_id: PID[v], c_bpartner_id: bp.id(), iscurrentvendor: 'Y', vendorproductno: v, c_uom_id: Number(k.one('SELECT c_uom_id u FROM m_product WHERE m_product_id=?', [PID[v]]).u), c_currency_id: BDT,
        pricelist: pr, pricepo: pr, order_min: 0, order_pack: 0, deliverytime_promised: LEAD[v] });
        mk(trx, 'pp_product_planning', { ad_org_id: OG, m_warehouse_id: R.warehouseId, s_resource_id: SITE, iscreateplan: 'Y', isrequiredmrp: 'Y', ismps: 'N', isphantom: 'N', isissue: 'N', isrequireddrp: 'N', m_product_id: PID[v], order_policy: POLICY, order_period: PERIOD }); });
      ML.saveEx(trx, 's_resource', trx.get('s_resource', SITE), { planninghorizon: HORIZON });
      CREWS.forEach((cw) => ML.saveEx(trx, 's_resource', trx.get('s_resource', cw.res), { dailycapacity: 1 }));   // one crew = 1 crew-day a day: the load (in crew days) and the capacity then describe the same working day (LIBERO_MRP_SPEC D1)
    });
    db.run("UPDATE ad_process SET classname='org.libero.process.MRP' WHERE ad_process_id=53016"); db.run("UPDATE ad_process SET classname='org.libero.process.CRP' WHERE ad_process_id=53020");   // labelled: a headless host applies no Pack In; = what the bundle's 2Pack writes
    say('§CW-SEQ-S13 c vendor current for ' + JSON.stringify(MATS.map((v) => [v, LEAD[v]])) + ' (lead days, YELLOW) policy ' + POLICY + ' ' + PERIOD + ' horizon=' + HORIZON + ' crew capacity=1 crew-day');
    // §14.8 finding 1 AGREED (owner 2026-12-19: scale the plant to the driving rate): the casting, batching and cut-and-bend nodes of the PLAN run at
    //   PLAN_PER_DAY / PER_DAY (= 26/24) of their baseline UnitsCycles, so the plant keeps pace with 13 rigs. Planning-only; the baseline nodes are untouched.
    const plantNodes = k.q("SELECT n.ad_wf_node_id id, n.unitscycles u, w.value code, n.name nm FROM ad_wf_node n JOIN ad_workflow w ON w.ad_workflow_id=n.ad_workflow_id WHERE w.ad_client_id=? AND w.value IN ('PILE-PC-350','CON-124','REB-60') AND n.name IN ('Casting','Batching','Cut and bend')", [CL]);
    step('S13-plant', (trx) => { plantNodes.forEach((nd) => { ML.saveEx(trx, 'ad_wf_node', trx.get('ad_wf_node', nd.id), { unitscycles: Number(nd.u) * PLANT_F }); }); });
    say('§CW-SEQ-S13 plant scaled x' + PLANT_F.toFixed(4) + ' ' + JSON.stringify(plantNodes.map((nd) => [nd.code, nd.nm, Number(nd.u), Number(nd.u) * PLANT_F])));
    // S13b the weekly driving orders, made in the Manufacturing Order window and completed
    // §14.7: the weekly orders each carry their OWN workflow (createPPOrder takes the planning row's routing, but a MO window order sets AD_Workflow_ID itself: this builder already does).
    //   week 1 = mobilisation + driving (CW-GT-01-M); weeks 2+ = driving only (CW-GT-01-W). Both at PLAN_PER_DAY piles a cycle. Owner: "mobilisation once".
    const mkPlanWf = (val, name, withMob) => { step('S13b-wf-' + val, (trx) => {
      const w = ML.newRecord(trx, 'ad_workflow', { ad_client_id: CL, ad_org_id: 0, value: val, name, workflowtype: 'M', accesslevel: '3', entitytype: 'U', author: 'Civil Works', durationunit: 'D', s_resource_id: PILECREW, description: 'Plan copy (§14.7): ' + PLAN_RIGS + ' rigs, ' + PLAN_PER_DAY + ' piles a cycle' }).saveEx();
      let first = null, prev = null;
      if (withMob) { const m = ML.newRecord(trx, 'ad_wf_node', { ad_client_id: CL, ad_org_id: 0, ad_workflow_id: w.id(), value: '10', name: 'Mobilisation', action: 'Z', entitytype: 'U', s_resource_id: PILECREW, setuptime: ROUTE.setupH, duration: 0, unitscycles: 1 }).saveEx(); first = m; prev = m; }
      const d = ML.newRecord(trx, 'ad_wf_node', { ad_client_id: CL, ad_org_id: 0, ad_workflow_id: w.id(), value: '20', name: 'Driving', action: 'Z', entitytype: 'U', s_resource_id: PILECREW, duration: ROUTE.drivingH, unitscycles: PLAN_PER_DAY }).saveEx();
      if (!first) first = d; if (prev) ML.newRecord(trx, 'ad_wf_nodenext', { ad_client_id: CL, ad_org_id: 0, ad_wf_node_id: prev.id(), ad_wf_next_id: d.id(), entitytype: 'U' }).saveEx();
      ML.saveEx(trx, 'ad_workflow', trx.get('ad_workflow', w.id()), { ad_wf_node_id: first.id() });
    }); return Number(k.one('SELECT ad_workflow_id id FROM ad_workflow WHERE ad_client_id=? AND value=?', [CL, val]).id); };
    const WF_M = mkPlanWf('CW-GT-01-M', 'Driven piles, week 1 (mobilisation + driving, plan)', true), WF_W = mkPlanWf('CW-GT-01-W', 'Driven piles, weekly (driving only, plan)', false);
    const plGT = k.one('SELECT * FROM pp_product_planning WHERE m_product_id=?', [PID['CW-GT-01']]), uGT = Number(k.one('SELECT c_uom_id u FROM m_product WHERE m_product_id=?', [PID['CW-GT-01']]).u);
    let coBad = 0;
    QW.forEach((q) => {
      step('S13b-' + q.w, (trx) => { mk(trx, 'pp_order', { ad_org_id: OG, line: 10, c_project_id: Number(k.one("SELECT c_project_id id FROM c_project WHERE ad_client_id=? AND value='CW-SEQ'", [CL]).id), m_product_id: PID['CW-GT-01'], pp_product_bom_id: plGT.pp_product_bom_id, ad_workflow_id: (q.w === 1 || !MOB_ONCE) ? WF_M : WF_W, s_resource_id: plGT.s_resource_id, m_warehouse_id: plGT.m_warehouse_id, c_uom_id: uGT,
        qtyentered: q.qty, qtyordered: q.qty, dateordered: MO.dateordered, datestartschedule: MO.dateordered, datepromised: q.promised + ' 23:59:59', datefinishschedule: q.promised + ' 23:59:59', c_doctype_id: MOP, c_doctypetarget_id: MOP, docstatus: 'DR', docaction: 'CO', priorityrule: '5',
        description: 'Driving week ' + q.w + ' of ' + weeks + ' for Order ' + ORD.documentno }); });
      q.id = Number(k.one('SELECT pp_order_id id FROM pp_order WHERE ad_client_id=? AND m_product_id=? ORDER BY pp_order_id DESC LIMIT 1', [CL, PID['CW-GT-01']]).id);
      const r = k.inTrx(S, { ws: 'cw-seq-s13-co-' + q.w }, (trx) => { const x = ML.runWorkflow(trx, 'pp_order', q.id, 'CO'); return { ok: !!x && x.ok !== false, error: x && (x.msg || x.error) }; });
      if (!r.ok) { coBad++; if (coBad < 3) { say('§CW-SEQ-S13 b week ' + q.w + ' complete FAILED ' + r.error); r.log.filter((l) => /§|ERR/.test(l)).slice(0, 8).forEach((l) => say('    ' + String(l).slice(0, 240))); } }
    });
    const drvRows = () => k.q("SELECT pp_order_id id, documentno no, docstatus s, qtyordered q, datepromised p, datestartschedule ds, datefinishschedule df FROM pp_order WHERE ad_client_id=? AND m_product_id=? AND docstatus NOT IN ('VO','DR') ORDER BY datepromised", [CL, PID['CW-GT-01']]);
    say('§CW-SEQ-S13 b driving orders=' + drvRows().length + ' failed=' + coBad + ' sum=' + drvRows().reduce((a, o) => a + Number(o.q), 0) + ' per week=' + perWeek + ' first promised=' + QW[0].promised + ' last=' + QW[weeks - 1].promised + ' (order promise ' + promise + ')');
    // S13d the two processes
    const runP = (id, params) => { const r = k.inTrx(S, { ws: 'cw-seq-s13-proc-' + id }, (trx) => { const tx = AP.runInTrx(trx, id, { tableId: 0, recordId: 0, params }); return { ok: !!tx.ok, summary: tx.summary, error: tx.ok ? null : (tx.summary || tx.error) }; });
      say('§CW-SEQ-S13 d process ' + id + ' ' + JSON.stringify(params) + ' ok=' + r.ok + ' "' + String(r.summary || r.error || '').replace(/<br>/g, ' | ').slice(0, 200) + '"');
      if (!r.ok) (r.log || []).filter((l) => /§|ERR/.test(l)).slice(-10).forEach((l) => say('    ' + String(l).slice(0, 260)));
      (r.log || []).filter((l) => /§LMRP-RUN|§LCRP-RUN|§LMRP-LEVEL/.test(l)).forEach((l) => say('    ' + String(l).slice(0, 200))); return r; };
    const crp1 = runP(53020, { S_Resource_ID: SITE, ScheduleType: 'B' });
    const DRV1 = drvRows();   // the driving orders as the material plan will see them
    const mrpRun = BREAK === 'noPlan' ? { ok: false, summary: '--break=noPlan: not run' } : runP(53016, { DeleteMRP: 'Y', AD_Org_ID: OG, S_Resource_ID: SITE, M_Warehouse_ID: R.warehouseId });
    const planned = (code) => k.q("SELECT pp_order_id id, documentno no, qtyordered q, datepromised p, datestartschedule ds, datefinishschedule df FROM pp_order WHERE ad_client_id=? AND m_product_id=? AND docstatus='DR' ORDER BY datepromised, pp_order_id", [CL, PID[code]]);
    const PL0 = { 'PILE-PC-350': planned('PILE-PC-350'), 'CON-124': planned('CON-124'), 'REB-60': planned('REB-60'), 'CW-GT-01': planned('CW-GT-01') };   // as planned (start = finish = the demand day)
    const crp2 = runP(53020, { S_Resource_ID: SITE, ScheduleType: 'B' });
    const PL1 = { 'PILE-PC-350': planned('PILE-PC-350'), 'CON-124': planned('CON-124'), 'REB-60': planned('REB-60') };
    const REQ = k.q('SELECT m.value v, l.qty q, l.priceactual pr, r.daterequired d, r.docstatus s, r.m_pricelist_id pl FROM m_requisition r JOIN m_requisitionline l ON l.m_requisition_id=r.m_requisition_id JOIN m_product m ON m.m_product_id=l.m_product_id WHERE r.ad_client_id=? ORDER BY m.value, r.daterequired', [CL]);
    const NOTES = k.q("SELECT m.value code, count(*) n FROM ad_note n JOIN ad_message m ON m.ad_message_id=n.ad_message_id WHERE n.ad_client_id=? AND n.ad_table_id=(SELECT ad_table_id FROM ad_table WHERE tablename='PP_MRP') GROUP BY m.value ORDER BY 1", [CL]);
    Object.keys(PL0).forEach((c) => say('§CW-SEQ-S13 d planned ' + c + ' orders=' + PL0[c].length + ' sum=' + Math.round(PL0[c].reduce((a, o) => a + Number(o.q), 0) * 1000) / 1000 + (PL0[c][0] ? ' first due=' + d10(PL0[c][0].p) + ' qty=' + PL0[c][0].q + ' last due=' + d10(PL0[c][PL0[c].length - 1].p) + ' qty=' + PL0[c][PL0[c].length - 1].q : '')));
    MATS.forEach((v) => { const rq = REQ.filter((x) => x.v === v); say('§CW-SEQ-S13 d requisitions ' + v + ' n=' + rq.length + ' sum=' + Math.round(rq.reduce((a, x) => a + Number(x.q), 0) * 1000) / 1000 + (rq[0] ? ' first required=' + d10(rq[0].d) + ' qty=' + rq[0].q + ' price=' + rq[0].pr + ' last required=' + d10(rq[rq.length - 1].d) : '')); });
    say('§CW-SEQ-S13 d notices ' + JSON.stringify(NOTES.map((x) => [x.code, x.n])));
    const NOTEREF = k.q("SELECT m.value code, n.reference ref, count(*) c FROM ad_note n JOIN ad_message m ON m.ad_message_id=n.ad_message_id WHERE n.ad_client_id=? AND n.ad_table_id=(SELECT ad_table_id FROM ad_table WHERE tablename='PP_MRP') GROUP BY m.value, n.reference ORDER BY 1, 2", [CL]);
    NOTEREF.forEach((x) => say('§CW-SEQ-S13 d notice ' + x.code + ' x' + x.c + ' ' + x.ref));
    say('§CW-SEQ-S13 d low levels ' + JSON.stringify(k.q('SELECT value v, lowlevel l FROM m_product WHERE ad_client_id=? AND (value LIKE ? OR value IN (?,?,?,?)) ORDER BY lowlevel, value', [CL, 'MAT-%', 'CW-GT-01', 'PILE-PC-350', 'CON-124', 'REB-60']).map((x) => [x.v, x.l])));
    // S13e the crew load (CRPDatasetFactory port) over the job
    const MTOc = (await import('file://' + path.join(ERP, 'plugins', 'libero_mto.mjs'))).create({ docAction: ML }), MRPc = (await import('file://' + path.join(ERP, 'plugins', 'libero_mrp.mjs'))).create({ docAction: ML, libero: { mto: MTOc }, callout: require(path.join(ERP, 'ad_callout.js')) });
    // §14.9 PROBE (read-only): the planned-order lead of each plant routing, as MRP computes it (libero_mrp.mjs:184-211 -> routingMinutes), at a midnight and an end-of-day demand
    if (process.env.CW_PROBE_SAT_OFF) db.run("UPDATE s_resourcetype SET isdateslot='Y', onsaturday='N', onsunday='N' WHERE s_resourcetype_id=1000004");   // diagnostic only: the legacy Saturday-off shape (§14.9)
    const LPROBE = k.inTrx(S, { ws: 'cw-seq-probe-lead' }, (trx) => { const site = trx.get('s_resource', SITE); return [['CON-124', 270.161], ['PILE-PC-350', 156], ['REB-60', 21207.58]].map(([code, q]) => {
      const wf = trx.find('ad_workflow', { value: code, ad_client_id: CL })[0], res = [];
      [['00:00:00', '2027-01-08 00:00:00'], ['23:59:59', '2027-01-08 23:59:59']].forEach(([lbl, when]) => { const mins = MTOc.routingMinutes(trx, wf, site, q, when); res.push([lbl, mins, mins / 1440]); });
      const crp = []; trx.find('ad_wf_node', { ad_workflow_id: wf.ad_workflow_id }).forEach((nd) => { const r = nd.s_resource_id ? trx.get('s_resource', nd.s_resource_id) : null; if (!r) return;
        [['00:00:00', '2027-01-08 00:00:00'], ['23:59:59', '2027-01-08 23:59:59']].forEach(([lbl, when]) => { const ms0 = MTOc.millisFor(nd, wf, 86400, q), st = MTOc.scheduleBackward(trx, when, ms0, r); crp.push([nd.name, lbl, ms0 / 86400000, String(st)]); }); });
      return { code, qty: q, crp, cycles: trx.find('ad_wf_node', { ad_workflow_id: wf.ad_workflow_id }).map((nd) => [nd.name, Number(nd.unitscycles), Number(nd.duration)]), res }; }); });
    say('§CW-SEQ-PROBE lead ' + JSON.stringify(LPROBE));
    const allStarts = k.q("SELECT MIN(datestartschedule) a, MAX(datefinishschedule) z FROM pp_order WHERE ad_client_id=? AND docstatus NOT IN ('VO','CL')", [CL])[0];
    const LOAD = CREWS.map((cw) => { const e = k.env(S), trx = new ML.Trx(k.q, e); let rows = []; try { rows = MRPc.resourceLoad(trx, cw.res, d10(allStarts.a) + ' 00:00:00', dAdd(allStarts.z, 1) + ' 00:00:00'); } catch (ex) { say('§CW-SEQ-S13 e load ' + cw.v + ' ERROR ' + ex.message); }
      const used = rows.filter((x) => Number(x.load) > 0), over = rows.filter((x) => Number(x.load) > Number(x.capacity));
      const o = { v: cw.v, days: rows.length, working: rows.filter((x) => x.available).length, loaded: used.length, crewDays: Math.round(used.reduce((a, x) => a + Number(x.load), 0) * 100) / 100, peak: used.reduce((m, x) => Math.max(m, Number(x.load)), 0), overloaded: over.length, firstOver: over[0] ? over[0].date : null, capacity: rows.find((x) => x.available) ? Number(rows.find((x) => x.available).capacity) : null };
      say('§CW-SEQ-S13 e load ' + JSON.stringify(o)); return o; });
    const d2 = drvRows();
    say('§CW-SEQ-S13 d driving week 1 ' + JSON.stringify(d2[0] && [d2[0].no, d2[0].q, d2[0].ds, d2[0].df]) + ' week ' + weeks + ' ' + JSON.stringify(d2[weeks - 1] && [d2[weeks - 1].no, d2[weeks - 1].q, d2[weeks - 1].ds, d2[weeks - 1].df]));
    ['PILE-PC-350', 'CON-124', 'REB-60'].forEach((c) => { const x = PL1[c][0]; if (x) say('§CW-SEQ-S13 d after capacity plan ' + c + ' first order ' + x.no + ' qty=' + x.q + ' ' + x.ds + ' .. ' + x.df + ' (planned due ' + d10(PL0[c][0].p) + ')'); });
    const LOW = k.q('SELECT value v, lowlevel l FROM m_product WHERE ad_client_id=? AND value IN (?,?,?,?,?,?,?,?) ORDER BY lowlevel, value', [CL, 'CW-GT-01', 'PILE-PC-350', 'CON-124', 'REB-60', 'MAT-CEMENT', 'MAT-SAND', 'MAT-CHIPS', 'MAT-ROD']).map((x) => [x.v, Number(x.l)]);
    // §14.2 MASTER SCHEDULE (session 12): the planner's output as the viewer's 4D and 5D sidecars (analysis_sidecar.js: 4d.v1 {tasks}, 5d.v1 {rows}).
    //   One task per planned order (weekly driving + casting + concrete + rebar), NO elements (no geometry yet: the BoQ-to-element mapping is a later feature, owner 2026-12-19).
    //   5D rows = the purchase quantities of the requisitions, cls = material code, count = quantity in purchase units (rates applied by the viewer from its pack).
    const MS = (() => {
      const base = [...d2, ...PL1['PILE-PC-350'], ...PL1['CON-124'], ...PL1['REB-60']].map((o) => d10(o.ds)).sort()[0];   // day 0 = the earliest start of ANY task (planned plant starts before week 1's driving)
      const mk4 = (phase, o, name) => ({ id: o.no, name, phase, discipline: 'CIV', startDate: d10(o.ds), finishDate: d10(o.df), startDay: Math.round((Date.parse(d10(o.ds) + 'T00:00:00Z') - Date.parse(base + 'T00:00:00Z')) / 86400000), finishDay: Math.round((Date.parse(d10(o.df) + 'T00:00:00Z') - Date.parse(base + 'T00:00:00Z')) / 86400000), qty: Number(o.q), uom: 'order', duration: Math.round((Date.parse(d10(o.df) + 'T00:00:00Z') - Date.parse(d10(o.ds) + 'T00:00:00Z')) / 86400000), elements: [] });
      const tasks = [...d2.map((o, i) => mk4('Piling', o, 'Driven piles, week ' + (i + 1))), ...PL1['PILE-PC-350'].map((o, i) => mk4('Casting', o, 'Cast piles, week ' + (i + 1))), ...PL1['CON-124'].map((o, i) => mk4('Batching', o, 'Concrete, week ' + (i + 1))), ...PL1['REB-60'].map((o, i) => mk4('Rod-binding', o, 'Rod cut and bend, week ' + (i + 1)))];
      const rows = {}; REQ.forEach((x) => { rows[x.v] = (rows[x.v] || 0) + Number(x.q); });
      return { tasks, rows: Object.entries(rows).map(([cls, count]) => ({ disc: 'CIV', cls, count: Math.round(count * 1000) / 1000, length_m: 0, area_m2: 0, vol_m3: 0 })), base };
    })();
    const OUTB = OUT.replace(/\.db$/, '');
    fs.writeFileSync(OUTB + '_4d.json', JSON.stringify({ building: 'civil_works_sequel', schema: '4d.v1', source: 'generated', tasks: MS.tasks }, null, 1));
    fs.writeFileSync(OUTB + '_5d.json', JSON.stringify({ building: 'civil_works_sequel', schema: '5d.v1', basis: 'purchase_qty', rows: MS.rows }, null, 1));
    say('§CW-SEQ-S13 MS 4d.v1 tasks=' + MS.tasks.length + ' piling=' + MS.tasks.filter((t) => t.phase === 'Piling').length + ' piles=' + MS.tasks.filter((t) => t.phase === 'Piling').reduce((a, t) => a + t.qty, 0) + ' base=' + MS.base + ' -> ' + OUTB + '_4d.json');
    globalThis.__msJudged = true; const pil = MS.tasks.filter((t) => t.phase === 'Piling'), msOk = MS.tasks.length === 4 * 49 && pil.reduce((a, t) => a + t.qty, 0) === 7575 && MS.tasks.every((t) => t.startDay >= 0 && t.finishDay > t.startDay && t.elements.length === 0);
    globalThis.__msOk = msOk; say('  §CW-SEQ-CHECK s14 master-schedule tasks=' + MS.tasks.length + '/196 piles=' + pil.reduce((a, t) => a + t.qty, 0) + '/7575 no-geometry=' + MS.tasks.every((t) => t.elements.length === 0) + ' ' + (msOk ? 'OK' : 'FAIL'));
    // §14.2 SEPARATION (owner 2026-12-19: 4D schedule and 5D rates are JSON the page refers to, no geometry): the RATE PACK is a separate JSON in the viewer's shape
    //   (viewer analysis_sidecar.js apply5DRates: RATES[cls] = {rate, unit, desc}), priced from the purchase price of each requisition line.
    const RATEPACK = {}; REQ.forEach((x) => { if (!RATEPACK[x.v]) RATEPACK[x.v] = { rate: Number(x.pr), unit: 'EA', desc: x.v }; });
    fs.writeFileSync(OUTB + '_rates.json', JSON.stringify(RATEPACK, null, 1));
    say('§CW-SEQ-S13 MS rates pack ' + JSON.stringify(RATEPACK) + ' -> ' + OUTB + '_rates.json');
    say('§CW-SEQ-S13 MS 5d.v1 rows=' + MS.rows.length + ' ' + JSON.stringify(MS.rows.map((r) => [r.cls, r.count])) + ' -> ' + OUTB + '_5d.json');
    S13 = { NOTEREF, LOW, QW, VO, moAfter, mrpLeft, coBad, DRV1, DRV2: d2, PL0, PL1, REQ, NOTES, LOAD, crp1, crp2, mrpRun, LEAD, MATS, weeks, perWeek, perDay: PLAN_PER_DAY, rigs: PLAN_RIGS, plantF: PLANT_F, mobOnce: MOB_ONCE, award: AWARD, n, lastSat, d10, dAdd };
    } else {
    const MOCAST = makeMO('PILE-PC-350', reqOf(MO.pp_order_id, 'PILE-PC-350'), MO);
    const MOCON = makeMO('CON-124', reqOf(MOCAST.pp_order_id, 'CON-124'), MOCAST);
    const MOREB = makeMO('REB-60', reqOf(MOCAST.pp_order_id, 'REB-60'), MOCAST);
    // ── purchase: the materials the works orders need (sum of QtyRequired over the MO BOM lines), one Purchase Order, one Material Receipt ──
    const NEED = {}; [MOCON, MOREB].forEach((o) => k.q('SELECT m_product_id p, qtyrequiered q FROM pp_order_bomline WHERE pp_order_id=?', [o.pp_order_id]).forEach((b) => { NEED[b.p] = (NEED[b.p] || 0) + Number(b.q); }));
    const PT = Number(k.one("SELECT c_paymentterm_id id FROM c_paymentterm WHERE ad_client_id=? AND isdefault='Y' ORDER BY 1 LIMIT 1", [CL]).id);
    step('S12e', (trx) => {
      const loc = mk(trx, 'c_location', { ad_org_id: 0, c_country_id: BD, city: 'Dhaka', address1: 'Supplier yard' });
      const bp = mk(trx, 'c_bpartner', { ad_org_id: 0, value: 'CW-SUPPLIER', name: 'Materials supplier', iscustomer: 'N', isvendor: 'Y', isemployee: 'N', c_bp_group_id: Number(k.one('SELECT c_bp_group_id id FROM c_bp_group WHERE ad_client_id=? ORDER BY isdefault DESC, 1 LIMIT 1', [CL]).id), po_paymentterm_id: PT, c_paymentterm_id: PT });
      mk(trx, 'c_bpartner_location', { ad_org_id: 0, c_bpartner_id: bp.id(), c_location_id: loc.id(), name: 'Dhaka', isbillto: 'Y', isshipto: 'Y', ispayfrom: 'Y', isremitto: 'Y' });
    });
    const VBP = Number(k.one("SELECT c_bpartner_id id FROM c_bpartner WHERE ad_client_id=? AND value='CW-SUPPLIER'", [CL]).id), VBPL = Number(k.one('SELECT c_bpartner_location_id id FROM c_bpartner_location WHERE c_bpartner_id=?', [VBP]).id);
    const MATPL = Number(k.one("SELECT m_pricelist_id id FROM m_pricelist WHERE ad_client_id=? AND name LIKE 'Material estimates%'", [CL]).id);
    const POO = Number(k.one("SELECT c_doctype_id id FROM c_doctype WHERE ad_client_id=? AND docbasetype='POO' AND name='Purchase Order'", [CL]).id);
    const priceOf = (p) => Number(k.one('SELECT pp.pricestd s FROM m_productprice pp JOIN m_pricelist_version v ON v.m_pricelist_version_id=pp.m_pricelist_version_id WHERE v.m_pricelist_id=? AND pp.m_product_id=?', [MATPL, p]).s);
    step('S12f', (trx) => {
      const po = mk(trx, 'c_order', { ad_org_id: OG, issotrx: 'N', c_doctypetarget_id: POO, c_doctype_id: POO, c_bpartner_id: VBP, c_bpartner_location_id: VBPL, bill_bpartner_id: VBP, bill_location_id: VBPL, m_warehouse_id: R.warehouseId, m_pricelist_id: MATPL, c_currency_id: BDT,
        c_paymentterm_id: PT, salesrep_id: Number(k.one("SELECT ad_user_id id FROM ad_user WHERE ad_client_id=? AND name='cwadmin'", [CL]).id), dateordered: MO.dateordered, dateacct: MO.dateordered, datepromised: MOCON.datestartschedule, description: 'Materials for works orders ' + [MOCON, MOREB].map((o) => o.documentno).join(', '),
        docstatus: 'DR', docaction: 'CO', deliveryrule: 'A', invoicerule: 'D', deliveryviarule: 'P', priorityrule: '5', freightcostrule: 'I', paymentrule: 'P' });
      Object.keys(NEED).forEach((p, i) => { const pr = priceOf(Number(p)); mk(trx, 'c_orderline', { ad_org_id: OG, c_order_id: po.id(), line: (i + 1) * 10, m_product_id: Number(p), c_uom_id: Number(k.one('SELECT c_uom_id u FROM m_product WHERE m_product_id=?', [Number(p)]).u),
        qtyentered: NEED[p], qtyordered: NEED[p], priceentered: pr, priceactual: pr, pricelist: pr, m_warehouse_id: R.warehouseId, c_currency_id: BDT, c_tax_id: Number(k.one("SELECT c_tax_id id FROM c_tax WHERE ad_client_id=? AND isactive='Y' ORDER BY isdefault DESC, 1 LIMIT 1", [CL]).id), datepromised: MOCON.datestartschedule, dateordered: MO.dateordered }); });
    });
    const PO = k.one("SELECT * FROM c_order WHERE ad_client_id=? AND issotrx='N' ORDER BY c_order_id DESC LIMIT 1", [CL]);
    const POCO = k.inTrx(S, { ws: 'cw-seq-po-co' }, (trx) => { const x = ML.runWorkflow(trx, 'c_order', PO.c_order_id, 'CO'); return { ok: !!x && x.ok !== false, error: x && (x.msg || x.error) }; });
    if (!POCO.ok) POCO.log.filter((l) => /§|ERR/.test(l)).slice(0, 10).forEach((l) => say('    ' + String(l).slice(0, 240)));
    const POL = k.q('SELECT ol.c_orderline_id id, m.value v, ol.m_product_id p, ol.qtyordered q, ol.priceactual pr, ol.linenetamt a, ol.c_uom_id u FROM c_orderline ol JOIN m_product m ON m.m_product_id=ol.m_product_id WHERE ol.c_order_id=? ORDER BY ol.line', [PO.c_order_id]);
    say('§CW-SEQ-S12 PO ' + PO.documentno + ' complete ok=' + POCO.ok + ' ' + (POCO.error || '') + ' status=' + k.one('SELECT docstatus s FROM c_order WHERE c_order_id=?', [PO.c_order_id]).s + ' total=' + k.one('SELECT grandtotal g FROM c_order WHERE c_order_id=?', [PO.c_order_id]).g + ' lines=' + JSON.stringify(POL.map((l) => [l.v, l.q, l.pr, l.a])));
    const MMR = Number(k.one("SELECT c_doctype_id id FROM c_doctype WHERE ad_client_id=? AND docbasetype='MMR' AND name='MM Receipt'", [CL]).id);
    const LOC = Number(k.one("SELECT m_locator_id id FROM m_locator WHERE m_warehouse_id=? ORDER BY isdefault DESC, 1 LIMIT 1", [R.warehouseId]).id);
    step('S12g', (trx) => {   // Material Receipt window, lines picked from the PO (C_OrderLine_ID), quantity = the ordered quantity
      const io = mk(trx, 'm_inout', { ad_org_id: OG, issotrx: 'N', c_doctype_id: MMR, movementtype: 'V+', c_order_id: PO.c_order_id, c_bpartner_id: VBP, c_bpartner_location_id: VBPL, m_warehouse_id: R.warehouseId, movementdate: MO.dateordered, dateacct: MO.dateordered, dateordered: MO.dateordered,
        docstatus: 'DR', docaction: 'CO', deliveryrule: 'A', deliveryviarule: 'P', freightcostrule: 'I', priorityrule: '5', salesrep_id: PO.salesrep_id });
      POL.forEach((l, i) => mk(trx, 'm_inoutline', { ad_org_id: OG, m_inout_id: io.id(), line: (i + 1) * 10, m_product_id: l.p, c_orderline_id: l.id, m_locator_id: LOC, c_uom_id: l.u, qtyentered: l.q, movementqty: l.q }));
    });
    const IO = k.one('SELECT * FROM m_inout WHERE ad_client_id=? AND c_order_id=? ORDER BY m_inout_id DESC LIMIT 1', [CL, PO.c_order_id]);
    const IOCO = k.inTrx(S, { ws: 'cw-seq-mr-co' }, (trx) => { const x = ML.runWorkflow(trx, 'm_inout', IO.m_inout_id, 'CO'); return { ok: !!x && x.ok !== false, error: x && (x.msg || x.error) }; });
    if (!IOCO.ok) IOCO.log.filter((l) => /§|ERR/.test(l)).slice(0, 10).forEach((l) => say('    ' + String(l).slice(0, 240)));
    const onHand = (code) => Number(k.one('SELECT COALESCE(SUM(qtyonhand),0) s FROM m_storageonhand WHERE m_product_id=?', [PID[code]]).s);
    const MATS = Object.keys(NEED).map((p) => k.one('SELECT value v FROM m_product WHERE m_product_id=?', [Number(p)]).v);
    const OH0 = MATS.map((v) => [v, onHand(v)]);
    say('§CW-SEQ-S12 MR ' + IO.documentno + ' complete ok=' + IOCO.ok + ' ' + (IOCO.error || '') + ' status=' + k.one('SELECT docstatus s FROM m_inout WHERE m_inout_id=?', [IO.m_inout_id]).s + ' onhand=' + JSON.stringify(OH0));
    // ── work each order bottom-up: Activity Control per routing step, as planned (qty = the step's open qty; duration = Duration x ceil(qty / UnitsCycles), the collector callout;
    //    setup = the step's required setup), dated the order's promise; then Order Receipt & Issue BackFlush (--break=noIssue: OnlyReceipt); then Close ──
    // the site reports on the day the work finishes: the session #Date of that login = the report day (legacy WS/UI session date; auto period control judges the
    //   MovementDate against it: a report dated in the future is refused @PeriodClosed@, as legacy does)
    function inTrxOn(day, meta, fn) {
      const e = k.env(S); e.date = String(day).slice(0, 10) + ' 00:00:00'; e.now = String(day).slice(0, 10) + ' 17:00:00';
      const trx = new ML.Trx(k.q, e); let r;
      try { r = fn(trx) || { ok: true }; } catch (ex) { r = { ok: false, error: 'model threw: ' + (ex && ex.message) }; trx.say('§MODEL-ERR ' + (ex && ex.stack || ex)); }
      const ok = r.ok !== false, ops = ok ? trx.groupOps() : []; if (ok && ops.length) k.commit(S, ops, meta);
      return Object.assign({}, r, { ok, ops, log: trx.log });
    }
    // the calendar for every year a report falls in (C_Year + Create Periods, AD_Process 100 YearCreatePeriods)
    const CAL = Number(k.one('SELECT c_calendar_id id FROM c_year WHERE ad_client_id=? LIMIT 1', [CL]).id);
    const YEARS = [...new Set([MOCON, MOREB, MOCAST, MO].map((o) => String(o.datepromised).slice(0, 4)))].filter((y) => !k.one('SELECT 1 x FROM c_year WHERE ad_client_id=? AND fiscalyear=?', [CL, y]));
    YEARS.forEach((y) => { step('S12y' + y, (trx) => { mk(trx, 'c_year', { c_calendar_id: CAL, fiscalyear: y }); });
      const yid = Number(k.one('SELECT c_year_id id FROM c_year WHERE ad_client_id=? AND fiscalyear=?', [CL, y]).id);
      const x = k.inTrx(S, { ws: 'cw-seq-proc-100' }, (trx) => { const tx = AP.runInTrx(trx, 100, { tableId: 177, recordId: yid, params: {} }); return { ok: !!tx.ok, summary: tx.summary }; });
      say('§CW-SEQ-S12 year ' + y + ' create periods ok=' + x.ok + ' "' + String(x.summary || x.error || '').slice(0, 60) + '" periods=' + k.one('SELECT count(*) n FROM c_period WHERE c_year_id=?', [yid]).n); });
    // the Make-To-Order works order is created Drafted (createMO: DocAction CO); the planner completes it
    const MOCO = k.inTrx(S, { ws: 'cw-seq-mto-co' }, (trx) => { const x = ML.runWorkflow(trx, 'pp_order', MO.pp_order_id, 'CO'); return { ok: !!x && x.ok !== false, error: x && (x.msg || x.error) }; });
    say('§CW-SEQ-S12 MTO order ' + MO.documentno + ' complete ok=' + MOCO.ok + ' ' + (MOCO.error || '') + ' status=' + k.one('SELECT docstatus s FROM pp_order WHERE pp_order_id=?', [MO.pp_order_id]).s);
    const DONE = [];
    function work(o) {
      const when = o.datepromised, nodes = k.q('SELECT * FROM pp_order_node WHERE pp_order_id=? ORDER BY value', [o.pp_order_id]);
      const r = inTrxOn(when, { ws: 'cw-seq-work-' + o.documentno }, (trx) => {
        const DT = lib.mccDocType(trx);
        nodes.forEach((n) => { const qty = Number(n.qtyrequiered) - Number(n.qtydelivered), cyc = Number(n.unitscycles) > 0 ? Math.ceil(qty / Number(n.unitscycles)) : Math.trunc(qty);
          lib.createCollector(trx, trx.get('pp_order', o.pp_order_id), { type: '160', docTypeId: DT, locatorId: LOC, asiId: 0, movementDate: when, qty, scrap: 0, reject: 0, bomLineId: 0, nodeId: n.pp_order_node_id, resourceId: n.s_resource_id, productId: o.m_product_id,
            durationSetup: Number(n.setuptimerequiered || 0), duration: Number(n.duration) * cyc }); });
        // Order Receipt & Issue run twice, "Only Issue" then "Only Receipt": the BackFlush rule issues toDeliver x QtyBOM unscaled and without scrap (OrderReceiptIssue.java:469-478,
        //   "TODO: set Number scale"; twin equal) -> 5,772.0894 m3 asked of 5,772.089 bought ("Should not happen", LG17) and the 5% rod allowance left over (LG18). Only Issue issues the
        //   OPEN required quantity (rounded, scrap included) = what was bought.  --break=noIssue: receipt only.
        if (BREAK !== 'noIssue') lib.backflush(trx, o.pp_order_id, { rule: 'OnlyIssue', movementDate: when });
        lib.backflush(trx, o.pp_order_id, { rule: 'OnlyReceipt', movementDate: when });
        return { ok: true };
      });
      if (!r.ok) { say('§CW-SEQ-S12 work ' + o.documentno + ' FAILED ' + r.error); r.log.filter((l) => /§|ERR/.test(l)).slice(-12).forEach((l) => say('    ' + String(l).slice(0, 260))); }
      const cl = r.ok ? inTrxOn(when, { ws: 'cw-seq-close-' + o.documentno }, (trx) => { const x = ML.runWorkflow(trx, 'pp_order', o.pp_order_id, 'CL'); return { ok: !!x && x.ok !== false, error: x && (x.msg || x.error) }; }) : { ok: false, error: 'not worked' };
      if (r.ok && !cl.ok) cl.log.filter((l) => /§|ERR/.test(l)).slice(-10).forEach((l) => say('    ' + String(l).slice(0, 260)));
      const cc = k.q('SELECT costcollectortype t, docstatus s, movementqty q, durationreal d, setuptimereal su, m_product_id p, s_resource_id res FROM pp_cost_collector WHERE pp_order_id=? ORDER BY pp_cost_collector_id', [o.pp_order_id]);
      const act = k.q("SELECT cd.amt a, cd.qty q FROM m_costdetail cd JOIN pp_cost_collector c ON c.pp_cost_collector_id=cd.pp_cost_collector_id WHERE c.pp_order_id=? AND c.costcollectortype='160' AND cd.c_acctschema_id=?", [o.pp_order_id, as.id]);
      const fin = k.one('SELECT docstatus s, qtydelivered d, qtyordered q FROM pp_order WHERE pp_order_id=?', [o.pp_order_id]);
      const byType = {}; k.q('SELECT c.costcollectortype t, SUM(cd.amt) a FROM m_costdetail cd JOIN pp_cost_collector c ON c.pp_cost_collector_id=cd.pp_cost_collector_id WHERE c.pp_order_id=? AND cd.c_acctschema_id=? GROUP BY c.costcollectortype', [o.pp_order_id, as.id]).forEach((x) => { byType[x.t] = Math.round(Number(x.a) * 10000) / 10000; });
      const rec = { no: o.documentno, code: k.one('SELECT value v FROM m_product WHERE m_product_id=?', [o.m_product_id]).v, work: r.ok, close: cl.ok, st: fin.s, delivered: Number(fin.d), ordered: Number(fin.q),
        cc: cc.map((c) => [c.t, c.s, Number(c.q), Number(c.d || 0), Number(c.su || 0)]), activityCost: act.reduce((a, x) => a + Number(x.a), 0), activityQty: act.reduce((a, x) => a + Number(x.q), 0), costByType: byType };
      say('§CW-SEQ-S12 worked ' + JSON.stringify(rec) + (cl.ok ? '' : ' close=' + cl.error));
      DONE.push(rec); return rec;
    }
    [MOCON, MOREB, MOCAST, k.one('SELECT * FROM pp_order WHERE pp_order_id=?', [MO.pp_order_id])].forEach(work);
    const OH1 = ['MAT-CEMENT', 'MAT-SAND', 'MAT-CHIPS', 'MAT-ROD', 'CON-124', 'REB-60', 'PILE-PC-350', 'CW-GT-01'].map((v) => [v, onHand(v)]);
    say('§CW-SEQ-S12 onhand-after ' + JSON.stringify(OH1));
    S12 = { MOCAST, MOCON, MOREB, NEED, POL, POCO, IOCO, OH0, OH1, DONE, MATS };
    }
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
  { judged++; const ok = WFR.isvalid === 'Y' && WFR.ad_table_id == null && WFR.durationunit === 'D' && NODES.length === 2 && Number(NODES[0].setuptime) === ROUTE.setupH && Number(NODES[1].duration) === ROUTE.drivingH && NODES.every((n) => Number(n.s_resource_id) === PILECREW) && NEXT.length === 1 && Number(NEXT[0].seqno) === 10 && ACC.length === 1;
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
    const GTM = GT.lines.filter((ln) => !RES.has(ln[0]));   // §12.5 (f): the works-order BOM carries the materials; labour + plant ride the routing
    judged++; const okB = MOB.length === GTM.length && GTM.every((ln) => { const b = MOB.find((x) => x.v === ln[0]); return b && Math.abs(Number(b.qr) - ln[1] * n) < 1e-6; });
    if (!okB) failed++; say('  §CW-SEQ-CHECK mto-bom ' + JSON.stringify(MOB.map((b) => [b.v, b.qr])) + ' hand=' + JSON.stringify(GTM.map((ln) => [ln[0], ln[1] * n])) + ' ' + (okB ? 'OK' : 'FAIL'));
    judged++; const mob = MON.find((x) => x.name === 'Mobilisation'), drv = MON.find((x) => x.name === 'Driving'), okR = !!mob && !!drv && Number(mob.sr) === ROUTE.setupH && Number(drv.dr) === cyc * ROUTE.drivingH;
    if (!okR) failed++; say('  §CW-SEQ-CHECK mto-routing mobilisation setup=' + (mob && mob.sr) + ' driving=' + (drv && drv.dr) + ' hand=' + (cyc * ROUTE.drivingH) + ' (' + cyc + ' cycles of ' + ROUTE.perCycle + ') ' + (okR ? 'OK' : 'FAIL'));
    judged++; const sup = MRP.filter((m) => m.ordertype === 'MOP' && m.typemrp === 'S'), okM = sup.length === 1 && Number(sup[0].qty) === n && MRP.some((m) => m.ordertype === 'SOO' && m.typemrp === 'D');
    if (!okM) failed++; say('  §CW-SEQ-CHECK mto-mrp supply=' + sup.length + ' rows=' + MRP.length + ' ' + (okM ? 'OK' : 'FAIL'));
  }
  if (S12) {   // S12 by hand (§12.5 (f)); precision = the UOM's (Bag 2, m3 3, Kg 2)
    const rd = (x, p) => Math.round(x * Math.pow(10, p)) / Math.pow(10, p), n = 7575, chk = (name, ok, info) => { judged++; if (!ok) failed++; say('  §CW-SEQ-CHECK s12 ' + name + ' ' + info + ' ' + (ok ? 'OK' : 'FAIL')); };
    const con = rd(n * 1.7318, 3), reb = rd(n * 135.946, 2);
    chk('mo-quantities', Number(S12.MOCAST.qtyordered) === n && Math.abs(Number(S12.MOCON.qtyordered) - con) < 1e-9 && Math.abs(Number(S12.MOREB.qtyordered) - reb) < 1e-9, 'cast=' + S12.MOCAST.qtyordered + '/' + n + ' concrete=' + S12.MOCON.qtyordered + '/' + con + ' rebar=' + S12.MOREB.qtyordered + '/' + reb);
    const PH = { 'MAT-CEMENT': rd(con * 6.336, 2), 'MAT-SAND': rd(con * 0.44, 3), 'MAT-CHIPS': rd(con * 0.88, 3), 'MAT-ROD': rd(reb / (1 - 0.05), 2) };
    chk('purchase-need', S12.POCO.ok && S12.POL.length === 4 && S12.POL.every((l) => Math.abs(Number(l.q) - PH[l.v]) < 1e-9), JSON.stringify(S12.POL.map((l) => [l.v, Number(l.q), PH[l.v]])));
    chk('receipt-onhand', S12.IOCO.ok && S12.OH0.every(([v, q]) => Math.abs(q - PH[v]) < 1e-9), JSON.stringify(S12.OH0));
    chk('orders-closed', S12.DONE.length === 4 && S12.DONE.every((d) => d.work && d.close && d.st === 'CL' && Math.abs(d.delivered - d.ordered) < 1e-9), JSON.stringify(S12.DONE.map((d) => [d.no, d.code, d.st, d.delivered])));
    const AH = { 'CON-124': [Math.ceil(con / 50), 0, 46125], 'REB-60': [Math.ceil(reb / 3300), 0, 23100], 'PILE-PC-350': [Math.ceil(n / 24), 0, 0], 'CW-GT-01': [Math.ceil(n / 24), 1, 98400] };   // hand: days, setup days, crew rate (24 x 4,100 · 50 x 922.5 · 3,300 x 7 · none)
    S12.DONE.forEach((d) => { const h = AH[d.code], act = d.cc.filter((c) => c[0] === '160'), dur = act.reduce((a, c) => a + c[3], 0), su = act.reduce((a, c) => a + c[4], 0), cost = -(h[0] + h[1]) * h[2];
      chk('activity ' + d.code, dur === h[0] && su === h[1] && Math.abs(d.activityCost - cost) < 0.005, 'days=' + dur + '/' + h[0] + ' setup=' + su + '/' + h[1] + ' cost=' + d.activityCost + '/' + cost); });
    chk('no-usage-variance', S12.DONE.every((d) => !d.cc.some((c) => c[0] === '120')), JSON.stringify(S12.DONE.map((d) => [d.code, d.cc.filter((c) => c[0] === '120').length])));
    const OHH = { 'CW-GT-01': n }; chk('onhand-after', S12.OH1.every(([v, q]) => Math.abs(q - (OHH[v] || 0)) < 1e-9), JSON.stringify(S12.OH1));
    const drv = S12.DONE.find((d) => d.code === 'CW-GT-01'), bookedVsRecipe = -drv.activityCost - n * (0.5 * 6000 + 2 * 550);   // the routing books 317 crew-days; the recipe priced 7,575 x 4,100
    say('§CW-SEQ-S12 FINDING driving booked-vs-recipe=' + bookedVsRecipe + ' (mobilisation 98,400 + ' + (Math.ceil(n / 24) * 24 - n) + ' idle pile-slots x 4,100 in the last cycle)');
  }
  if (PLAN) {   // W-CW-SEQ-MRP (§14.4): S13 by hand. q_w = the week's piles; the recipe factors are S12's (1.7318 m3 and 135.946 kg a pile; 6.336 bags, 0.44 + 0.88 m3 a m3; rod / (1 - 5%))
    const chk = (name, ok, info) => { judged++; if (!ok) failed++; say('  §CW-SEQ-CHECK s13 ' + name + ' ' + info + ' ' + (ok ? 'OK' : 'FAIL')); };
    if (!S13 || !S13.mrpRun.ok || !(S13.REQ.length + S13.PL0['PILE-PC-350'].length)) { judged++; failed++; say('  §CW-SEQ-CHECK s13 INCONCLUSIVE the material plan wrote nothing (' + (S13 ? JSON.stringify(S13.mrpRun.summary || S13.mrpRun.error) : 'S13 did not run') + ') - no S13 claim was judged FAIL'); }
    else {
      const X = S13, rd = (x, p) => Math.round(x * Math.pow(10, p)) / Math.pow(10, p), sum = (a) => a.reduce((t, v) => t + v, 0), near = (a, b, e) => Math.abs(a - b) < (e || 1e-6), d10 = X.d10;
      const q = X.QW.map((w) => w.qty), con = q.map((v) => rd(v * 1.7318, 3)), reb = q.map((v) => rd(v * 135.946, 2));
      // void: no PP_MRP row is left under the voided order (legacy measured on a plain order, bim-ootb LIBERO_ORDER_END_SLICE7_SPEC 2026-12-19). For a Make-to-Order order MPPMRP.deleteMRP
      //   :519-545 detaches the SALES row instead of the supply row, whose Qty-0 row then goes with the deletes :571-582 (from the source; the legacy case on this shape is §14 step 2)
      chk('void', X.VO.ok && X.moAfter.s === 'VO' && X.mrpLeft.every((m) => m.mo == null) && X.mrpLeft.filter((m) => m.o === 'SOO').length === 5 && X.mrpLeft.length === 5, 'status=' + X.moAfter.s + ' mrp left=' + JSON.stringify(X.mrpLeft.map((m) => [m.o, m.t, m.q, m.mo])));
      chk('low-levels', JSON.stringify(X.LOW) === JSON.stringify([['CW-GT-01', 0], ['PILE-PC-350', 1], ['CON-124', 2], ['REB-60', 2], ['MAT-CEMENT', 3], ['MAT-CHIPS', 3], ['MAT-ROD', 3], ['MAT-SAND', 3]]), JSON.stringify(X.LOW));
      const d1 = d10(X.DRV2[0].ds);
      chk('plan-weeks', X.weeks === Math.ceil(X.n / X.perWeek) && X.QW[X.weeks - 1].qty === X.n - (X.weeks - 1) * X.perWeek && X.perDay === X.rigs * 2, 'rigs=' + X.rigs + ' weekly=' + X.perWeek + ' weeks=' + X.weeks + ' last=' + X.QW[X.weeks - 1].qty + ' (hand: weeks = ceil(7,575 / weekly), last = 7,575 - (weeks-1) x weekly)');
      chk('start-after-award', d1 > X.award && d1 < X.dAdd(X.award, 42), 'week 1 driving starts ' + d1 + ' (award ' + X.award + ', window < award + 42 d)');
      chk('driving-programme', X.coBad === 0 && X.DRV2.length === X.weeks && near(sum(X.DRV2.map((o) => Number(o.q))), X.n) && X.DRV2.every((o, i) => Number(o.q) === q[i] && d10(o.p) === X.QW[i].promised && new Date(d10(o.p) + 'T00:00:00Z').getUTCDay() === 6) && X.QW[X.weeks - 1].promised === X.lastSat,
        'orders=' + X.DRV2.length + '/' + X.weeks + ' sum=' + sum(X.DRV2.map((o) => Number(o.q))) + '/' + X.n + ' weekly=' + X.perWeek + ' last=' + q[q.length - 1]);
      // LG25 (bim-ootb LIBERO_MRP_SPEC §LG25): the plan is time-phased. A component is due the day its parent STARTS; a planned order starts its routing duration before it is due,
      //   walked back over the crews' Monday-Saturday week, whole days. By hand, for a full week of 144 piles (weeks 1-52):
      //     casting   144 / 24 a day = 6 days, ending the night the driving order starts (a Friday) -> Sat, Mon..Fri = 7 calendar days back
      //     concrete  ceil(249.379 / 50 a day) = 5 days, due at 00:00 of a Friday (that day gives nothing) -> Thu, Wed, Tue, Mon, Sat = 6 calendar days back
      //     rebar     ceil(19,576.22 / 3,300 a day) = 6 days, same due -> Thu, Wed, Tue, Mon, Sat, Fri = 7 calendar days back
      //   Week 53 (87 piles) is judged on the relations only (due = the parent's start, start before due).
      // §14.9 MEASURED by the PROBE above (session 12): a planned plant order STARTS ceil(qty / UnitsCycles) + 1 CALENDAR days before its due day. The 24-hour no-slot crew calendar walks back on 23:59:59.995 day borders (libero_mto.mjs scheduleBackward:447-516, dayEnd = 23:59:59.999), so each whole day loses 5 ms and the walk spills one day. Same in routingMinutes (MRP lead) and CRP backward. Legacy rule on this shape NOT yet measured on the pilot (open). Rates = the routing nodes' UnitsCycles
      //   (casting 24, batching 50, cut-and-bend 3,300 a day). Calendar offsets (the earlier 7/6/7) were right only while every due fell on one weekday.
      const RATE = { 'PILE-PC-350': 24 * X.plantF, 'CON-124': 50 * X.plantF, 'REB-60': 3300 * X.plantF }, wd = (due, n) => { let d = due; for (let i = 0; i < n; i++) { d = X.dAdd(d, -1); if (new Date(d + 'T00:00:00Z').getUTCDay() === 0) d = X.dAdd(d, -1); } return d; };
      const starts = X.DRV1.map((o) => d10(o.ds)), cast = X.PL0['PILE-PC-350'], pc = X.PL0['CON-124'], pr = X.PL0['REB-60'];
      const phased = (rows, dueDays, code) => rows.length === X.weeks && rows.every((o, i) => d10(o.p) === dueDays[i] && d10(o.ds) < d10(o.p) && d10(o.ds) === X.dAdd(d10(o.p), -(Math.ceil(Number(o.q) / RATE[code]) + 1)));
      chk('casting-plan', cast.every((o, i) => Number(o.q) === q[i]) && phased(cast, starts, 'PILE-PC-350'), 'orders=' + cast.length + '/' + X.weeks + ' sum=' + sum(cast.map((o) => Number(o.q))) + '/' + X.n + ' week 1: due=' + (cast[0] && d10(cast[0].p)) + ' (driving starts ' + starts[0] + ') start=' + (cast[0] && d10(cast[0].ds)) + ' = due - ' + RATE['PILE-PC-350']);
      const castStart = cast.map((o) => d10(o.ds));
      chk('concrete-plan', near(sum(pc.map((o) => Number(o.q))), sum(con), 1e-6) && pc.every((o, i) => near(Number(o.q), con[i], 1e-9)) && phased(pc, castStart, 'CON-124'), 'orders=' + pc.length + ' sum=' + rd(sum(pc.map((o) => Number(o.q))), 3) + '/' + rd(sum(con), 3) + ' week 1: due=' + (pc[0] && d10(pc[0].p)) + ' (casting starts ' + castStart[0] + ') start=' + (pc[0] && d10(pc[0].ds)) + ' = due - ' + RATE['CON-124']);
      chk('rebar-plan', near(sum(pr.map((o) => Number(o.q))), sum(reb), 1e-6) && pr.every((o, i) => near(Number(o.q), reb[i], 1e-9)) && phased(pr, castStart, 'REB-60'), 'orders=' + pr.length + ' sum=' + rd(sum(pr.map((o) => Number(o.q))), 2) + '/' + rd(sum(reb), 2) + ' week 1: due=' + (pr[0] && d10(pr[0].p)) + ' start=' + (pr[0] && d10(pr[0].ds)) + ' = due - ' + RATE['REB-60']);
      chk('driven-piles-covered', X.PL0['CW-GT-01'].length === 0, 'planned driving orders=' + X.PL0['CW-GT-01'].length + ' (the 53 weekly orders cover the Project Order)');
      const H = { 'MAT-CEMENT': con.map((v) => rd(v * 6.336, 2)), 'MAT-SAND': con.map((v) => rd(v * 0.44, 3)), 'MAT-CHIPS': con.map((v) => rd(v * 0.88, 3)), 'MAT-ROD': reb.map((v) => rd(v / (1 - 0.05), 2)) };
      const due = { 'MAT-CEMENT': pc, 'MAT-SAND': pc, 'MAT-CHIPS': pc, 'MAT-ROD': pr };   // a material is needed the day its (planned) works order STARTS, and bought its lead time earlier
      X.MATS.forEach((v) => { const rq = X.REQ.filter((x) => x.v === v), want = due[v].map((o) => X.dAdd(d10(o.ds), -X.LEAD[v]));
        chk('requisitions ' + v, rq.length === X.weeks && rq.every((x, i) => near(Number(x.q), H[v][i], 1e-9) && d10(x.d) === want[i] && x.s === 'DR'), 'n=' + rq.length + '/' + X.weeks + ' sum=' + rd(sum(rq.map((x) => Number(x.q))), 3) + '/' + rd(sum(H[v]), 3) + ' first required=' + (rq[0] && d10(rq[0].d)) + '/' + want[0] + ' (works order starts ' + d10(due[v][0].ds) + ', lead ' + X.LEAD[v] + ' d)'); });
      // the promise as typed cannot be met from the run day: week 1's driving starts on it, so everything beneath is already late - the plan says so on every item of the chain
      // §14.7 by hand: the kernel tests each DEMAND date against the run day (libero_mrp.mjs:268). Every demand here is dated 2027-01-07 or later (the run day is 2026-12-19), so no MRP-150 is expected.
      const late = X.NOTEREF.filter((x) => x.code === 'MRP-150').map((x) => String(x.ref).split(' ')[0]).sort();
      const preAward = X.REQ.filter((x) => d10(x.d) < X.award).map((x) => x.v + ' ' + d10(x.d)); say('§CW-SEQ-S13 FINDING requisitions dated before the award 2026-12-18: ' + JSON.stringify(preAward) + ' (the kernel tests the demand date against the run day, not the purchase date - LG27 candidate)');
      chk('past-due-said', JSON.stringify(late) === JSON.stringify([]), 'MRP-150 on ' + JSON.stringify(X.NOTEREF.filter((x) => x.code === 'MRP-150').map((x) => [String(x.ref).split(' ')[0], x.c])));
      chk('capacity-plan', X.crp1.ok && X.crp2.ok && X.DRV2.every((o) => d10(o.df) === d10(o.p) && d10(o.ds) < d10(o.df)) && ['PILE-PC-350', 'CON-124', 'REB-60'].every((c) => X.PL1[c].length === X.weeks && X.PL1[c].every((o) => o.ds != null && String(o.ds) <= String(o.df))),
        'crp1="' + X.crp1.summary + '" crp2="' + X.crp2.summary + '"');
      const pil = X.LOAD.find((l) => l.v === 'WC-PILING');
      // by hand: an order takes ceil(q / 24) driving days + 1 mobilisation day, walked back from its Saturday over Monday-Saturday; with 7 days it reaches the Saturday before = the last driving day of the previous order
      const need = q.map((v, i) => Math.ceil(v / X.perDay) + (X.mobOnce ? (i === 0 ? 1 : 0) : 1)), over = need.filter((d, i) => i > 0 && d > 6).length, crewDays = sum(need);
      // §14.7 by hand: week 1 takes 7 working days (mobilisation + 6 driving), weeks 2+ take 6 (Mon-Sat), so no order walks into another's week: 0 overloaded days, peak 1
      chk('piling-crew-load', !!pil && pil.capacity === 1 && pil.peak === 1 && pil.overloaded === 0 && over === 0 && near(pil.crewDays, crewDays, 0.011), JSON.stringify(pil) + ' hand: crew-days=' + crewDays + ' overloaded days=' + over + ' (each at 2 crew-days against 1)');
      say('§CW-SEQ-S13 FINDING mobilisation once (§14.7): ' + X.weeks + ' weekly orders, 1 mobilisation day (week 1 only); the load data shows ' + (pil && pil.overloaded) + ' overloaded days, peak ' + (pil && pil.peak) + ' (before §14.7: 51 days at 2 against 1, 53 mobilisations)');
      say('§CW-SEQ-S13 FINDING time-phased (LG25, §14.7 13 rigs): week 1 drives from ' + starts[0] + ', piles cast from ' + castStart[0] + ', concrete batched from ' + d10(pc[0].ds) + ', rod cut from ' + d10(pr[0].ds) + '; rod is wanted ' + X.dAdd(d10(pr[0].ds), -X.LEAD['MAT-ROD']) + ' (before the award 2026-12-18) - see the requisitions-before-award FINDING; no demand is past the run day, so the kernel raises no MRP-150');
      const plant = X.LOAD.filter((l) => ['WC-CASTING', 'WC-RODBINDING', 'WC-BATCHING'].includes(l.v)).map((l) => l.v + ' peak=' + l.peak + ' overloaded=' + l.overloaded);
      say('§CW-SEQ-S13 FINDING plant crews at the 24-a-day routing rates vs 26 piles a day driven (13 rigs): ' + JSON.stringify(plant) + ' - the casting/batching/rod lines are not yet scaled to 13 rigs (an owner-visible capacity choice, not a witness failure)');
      say('§CW-SEQ-S13 FINDING low levels follow the order the BOMs were typed in (no cascade): with the works-order BOMs entered bottom-up the materials sat on level 2 beside concrete and rebar and the plan wrote 0 requisitions (LG26, kernel = legacy; entered top-down here)');
    }
  }
  if (globalThis.__msJudged) { judged++; if (!globalThis.__msOk) failed++; }
  judged++; const runsOk = moving === 3; if (!runsOk) failed++; say('  §CW-SEQ-CHECK moving_runs=' + moving + ' expect=3 ' + (runsOk ? 'OK' : 'FAIL'));
  if (!leafCosted) say('§CW-SEQ-VACUOUS no leaf carries a cost: every roll-up sums zeros');
  say('§CW-SEQ-VERDICT ' + (!judged ? 'INCONCLUSIVE' : failed ? 'FAIL' : 'PASS') + ' judged=' + judged + ' failed=' + failed + ' break=' + (BREAK || 'none'));
  fs.writeFileSync(OUT, Buffer.from(db.export()));
  say('§CW-SEQ-WROTE ' + OUT + ' ' + fs.statSync(OUT).size);
  process.exit(failed ? 1 : 0);
})().catch((e) => { say('§CW-SEQ-VERDICT FAIL harness: ' + (e && e.stack || e)); KLOG.slice(-30).forEach((l) => say('  kernel: ' + l)); process.exit(2); });
