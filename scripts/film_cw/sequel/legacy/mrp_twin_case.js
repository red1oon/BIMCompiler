#!/usr/bin/env node
// ⚠ DO NOT REMOVE — Implementing bim-ootb prompts/mfg/LIBERO_MRP_SPEC.md §Legacy baseline case GW1 — Witness: W-LIBERO-MRP (twin half; the legacy half = mrp_case.js)
//   THE ISSUE it proves/disproves: does the twin's "Calculate Material Plan" (erp/plugins/libero_mrp.mjs) write the SAME rows as legacy iDempiere 13 + Libero for the GW1 fixture —
//   planned MOs (header + exploded BOM lines), requisitions, MRP notices and every new PP_MRP row, on all 3 levels? Legacy side = the saved reply of mrp_case.js (pilot, validator
//   alive = after LG22's bundle restart). Rows are matched by CONTENT keys (ids differ between the systems); a note's record is compared as the key of the row it points at.
//   Dates derived from Today are compared as the day only (legacy Today = its wall clock). READ THE LOG: §MRPTWIN lines; verdict §MRPTWIN-VERDICT MATCH / DIFF / INCONCLUSIVE.
//   --off = the MRP chunk not started (process unknown): MUST be DIFF or INCONCLUSIVE (not vacuous).
// Usage: node mrp_twin_case.js <req.json> [--legacy=<reply.json>] [--off]     (OOTB=<bim-ootb checkout>, default ~/bim-ootb)
'use strict';
const fs = require('fs'), path = require('path');
const OOTB = process.env.OOTB || path.join(process.env.HOME, 'bim-ootb'), ERP = path.join(OOTB, 'erp');
const SQLJS = process.env.SQLJS_DIR || path.join(process.env.HOME, 'bim-ootb', 'tests', 'node_modules', 'sql.js');
if (!global.window) global.window = {}; if (!global.crypto || !global.crypto.subtle) global.crypto = require('crypto').webcrypto;
const _log = console.log, KLOG = []; console.log = function () { KLOG.push(Array.prototype.join.call(arguments, ' ')); }; const say = (s) => _log(s);
const args = process.argv.slice(2), REQF = args.find((a) => !a.startsWith('--')), OFF = args.includes('--off');
const LEGF = (args.find((a) => a.startsWith('--legacy=')) || '').slice(9) || REQF.replace(/_req\.json$/, '_legacy.json');
const REQ = JSON.parse(fs.readFileSync(REQF, 'utf8')), LEG = JSON.parse(fs.readFileSync(LEGF, 'utf8'));
(async function main() {
  const initSqlJs = require(SQLJS), SQL = await initSqlJs({ locateFile: (f) => path.join(SQLJS, 'dist', f) });
  const db = new SQL.Database(new Uint8Array(fs.readFileSync(path.join(ERP, 'ad_seed.db'))));
  ['ad_seed.db.sql', 'mfg.sql'].forEach((pf) => fs.readFileSync(path.join(ERP, 'patches', pf), 'utf8').split(/;\s*\n/).forEach((st) => { st = st.replace(/^\s*--[^\n]*\n?/gm, '').trim(); if (st) try { db.run(st); } catch (e) { /* as the builder */ } }));
  const TODAY = LEG.today + ' 00:00:00', NOW = LEG.today + ' 09:00:00', D30 = LEG.promised + ' 00:00:00';
  const sub = (s) => s.replace(/\{TODAY\}/g, TODAY).replace(/\{D\}/g, D30);
  (REQ.fixtureSql || []).forEach((s) => { const q = sub(s).replace(/\(m_product_id, c_bpartner_id\) IN \(([^;]*)\)$/, (m, l) => '(' + l.replace(/\((\d+),(\d+)\)/g, '(m_product_id=$1 AND c_bpartner_id=$2)').split('),(').join(') OR (') + ')'); db.run(q); });   // SQLite has no row-value IN
  const K = require(path.join(ERP, 'ws_kernel.js')), k = K.build(db), ML = k.ML, AP = require(path.join(ERP, 'ad_process.js')), AC = require(path.join(ERP, 'ad_callout.js'));
  ['support', 'support_stock', 'views', 'currency', 'uom', 'pricing', 'tax', 'sqlfn'].forEach((m) => require(path.join(ERP, 'callouts', m + '.js')));
  AC.RUNTIME.registerSqlFunctions((n, fn) => db.create_function(n, fn));   // bomqtyonhand / documentno / getdate (crud_overlay does this in the browser)
  const PR = require(path.join(ERP, 'plugin_registry.js')), MV = require(path.join(ERP, 'ad_modelval.js')), DP = require(path.join(ERP, 'doc_poster.js')), FSM = require(path.join(ERP, 'ad_docfsm.js'));
  globalThis.ModelLayer = ML; ['ModelTrade:model_trade', 'ModelCost:model_cost', 'ModelAsi:model_asi', 'ModelMaster:model_master'].forEach((x) => { const [g, m] = x.split(':'); globalThis[g] = require(path.join(ERP, m + '.js')); });
  // the bundle's 2Pack 1.0.0 sets AD_Process 53016's class to org.libero.process.MRP (measured on the pilot). A headless host has no Pack In (§PACKIN-SKIP: node has no DOMParser /
  //   deflate-raw for pipo_packin.js), so that ONE dictionary row is set here as a labelled fixture = what the browser host's Pack In writes; nothing else of the packs is needed by MRP.
  db.run("UPDATE ad_process SET classname='org.libero.process.MRP' WHERE ad_process_id=53016");
  const host = { engineVersion: '1.0.0', db: { query: k.q, run: (sql, p) => db.run(sql, p || []) }, ops: { append: () => 0 }, modelval: MV, callout: AC, process: AP, postTokens: {}, docAction: ML, docClass: DP, docFsm: FSM, import: (u) => import(u) };
  const reg = PR.create(host); await reg.installBundle('file://' + path.join(ERP, 'plugins', 'libero_manufacturing.mjs'));
  if (!OFF) { await reg.startBundle('org.idempiere.mfg'); await reg.need({ table: 'pp_order' }); }
  say('§MRPTWIN-BUNDLE ' + KLOG.filter((l) => /2Pack|PACK|Pack In|packin|§PLUGIN/i.test(l)).slice(-6).map((l) => String(l).slice(0, 160)).join(' || '));
  say('§MRPTWIN-CLASS 53016=' + (k.one('SELECT classname c FROM ad_process WHERE ad_process_id=53016') || {}).c);
  const c = REQ.ctx, S = { clientId: c.client, orgId: c.org, userId: c.user, roleId: c.role, warehouseId: c.wh, actor: 'case:mrp-gw1' };
  const maxBefore = { pp_mrp: Number(k.one('SELECT MAX(pp_mrp_id) m FROM pp_mrp').m || 0), pp_order: Number(k.one('SELECT MAX(pp_order_id) m FROM pp_order').m || 0) };
  const params = {}; REQ.process.params.forEach((p) => { params[p.name] = p.value; });
  const e = k.env(S); e.date = TODAY; e.now = NOW;
  const trx = new ML.Trx(k.q, e); let pr;
  try { pr = AP.runInTrx(trx, REQ.process.process, { tableId: 0, recordId: 0, params }); } catch (ex) { pr = { ok: false, summary: ex && ex.message }; }
  const ops = pr && pr.ok ? trx.groupOps() : []; if (ops.length) k.commit(S, ops, { ws: 'mrp-gw1' });
  say('§MRPTWIN-PROCESS ok=' + !!(pr && pr.ok) + ' ops=' + ops.length + ' summary=' + JSON.stringify(pr && (pr.summary || pr.error)).slice(0, 300) + (OFF ? ' (--off)' : ''));
  (trx.log || []).filter((l) => /§LMRP|§MODEL-ERR|§PROC/.test(l)).slice(0, 40).forEach((l) => say('    ' + String(l).slice(0, 220)));
  // ── the twin's rows, same scope as the legacy queries ──
  const T = {
    pp_mrp: k.q('SELECT * FROM pp_mrp WHERE ad_client_id=11 AND ad_org_id=50001'),
    pp_order: k.q('SELECT * FROM pp_order WHERE ad_client_id=11 AND ad_org_id=50001'),
    pp_order_bomline: k.q('SELECT bl.*, o.m_product_id AS parent FROM pp_order_bomline bl JOIN pp_order o ON o.pp_order_id=bl.pp_order_id WHERE o.ad_client_id=11 AND o.ad_org_id=50001'),
    m_requisition: k.q('SELECT r.*, l.line, l.m_product_id, l.qty, l.priceactual, l.c_bpartner_id FROM m_requisition r LEFT JOIN m_requisitionline l ON l.m_requisition_id=r.m_requisition_id WHERE r.ad_client_id=11 AND r.ad_org_id=50001'),
    ad_note: k.q("SELECT n.*, m.value AS code FROM ad_note n JOIN ad_message m ON m.ad_message_id=n.ad_message_id WHERE n.ad_table_id=(SELECT ad_table_id FROM ad_table WHERE tablename='PP_MRP') AND n.ad_client_id=11 AND n.ad_org_id=50001") };
  const L = LEG.rows, prodOfMO = {}, mrpKey = {};
  [[L.pp_order, 'L'], [T.pp_order, 'T']].forEach(([rows, s]) => rows.forEach((o) => { prodOfMO[s + o.pp_order_id] = o.m_product_id; }));
  const num = (v) => (v == null || v === '' || isNaN(Number(v)) ? null : Number(v)), d10 = (v) => (v == null ? '' : String(v).slice(0, 10));
  const kMrp = (m, s) => [m.ordertype, m.typemrp, m.docstatus, m.m_product_id, num(m.qty), d10(m.datepromised), m.pp_order_id ? prodOfMO[s + m.pp_order_id] : '', m.m_requisition_id ? 'req' : ''].join('|');
  [[L.pp_mrp, 'L'], [T.pp_mrp, 'T']].forEach(([rows, s]) => rows.forEach((m) => { mrpKey[s + m.pp_mrp_id] = kMrp(m, s); }));
  const SPEC = {   // query -> [key(row, side), compared columns (value + date day)]
    pp_mrp: [kMrp, ['isavailable', 'dateordered', 'datestartschedule', 'datefinishschedule', 's_resource_id', 'planner_id']],
    pp_order: [(o) => String(o.m_product_id), ['docstatus', 'docaction', 'c_doctype_id', 'qtyentered', 'qtyordered', 'pp_product_bom_id', 'ad_workflow_id', 's_resource_id', 'm_warehouse_id', 'planner_id', 'priorityrule', 'scheduletype', 'yield', 'dateordered', 'datepromised', 'datestartschedule', 'datefinishschedule', 'description']],
    pp_order_bomline: [(b, s) => prodOfMO[s + b.pp_order_id] + '>' + b.m_product_id, ['line', 'qtybom', 'scrap', 'qtyrequiered', 'componenttype']],
    m_requisition: [(r) => String(r.m_product_id), ['docstatus', 'daterequired', 'm_pricelist_id', 'description', 'line', 'qty', 'priceactual', 'c_bpartner_id']],
    ad_note: [(n, s) => n.code + '@' + (Number(n.record_id) ? mrpKey[s + n.record_id] || ('?' + n.record_id) : '0') + '@' + n.reference, ['ad_user_id', 'textmsg']] };
  const sameV = (col, a, b) => { if (/^date/.test(col)) return d10(a) === d10(b); const x = num(a), y = num(b); if (x != null && y != null) return Math.abs(x - y) <= 1e-9 * Math.max(1, Math.abs(x)); return String(a == null ? '' : a) === String(b == null ? '' : b); };
  let judged = 0, diffs = 0;
  for (const q of Object.keys(SPEC)) {
    const [key, cols] = SPEC[q], lm = {}, tm = {};
    (L[q] || []).forEach((r) => { lm[key(r, 'L')] = r; }); (T[q] || []).forEach((r) => { tm[key(r, 'T')] = r; });
    let qd = 0; const keys = [...new Set([...Object.keys(lm), ...Object.keys(tm)])];
    for (const kk of keys) {
      judged++;
      if (!lm[kk] || !tm[kk]) { diffs++; qd++; say('  §MRPTWIN-DIFF ' + q + ' ' + (lm[kk] ? 'legacy-only' : 'twin-only') + ' ' + kk); continue; }
      for (const col of cols) { judged++; if (!sameV(col, lm[kk][col], tm[kk][col])) { diffs++; qd++; say('  §MRPTWIN-DIFF ' + q + ' ' + kk + ' .' + col + ' legacy=' + JSON.stringify(lm[kk][col]) + ' twin=' + JSON.stringify(tm[kk][col])); } }
    }
    say('  §MRPTWIN ' + q + ' rows legacy=' + (L[q] || []).length + ' twin=' + (T[q] || []).length + ' ' + (qd ? 'DIFF ' + qd : 'MATCH'));
  }
  const nT = T.pp_order.length + T.m_requisition.length + T.ad_note.length;
  const verdict = !(pr && pr.ok) || nT === 0 ? (diffs ? 'DIFF' : 'INCONCLUSIVE') : (diffs ? 'DIFF' : 'MATCH');
  say('§MRPTWIN-VERDICT ' + verdict + ' judged=' + judged + ' diffs=' + diffs + (OFF ? ' (--off)' : ''));
  process.exit(verdict === 'MATCH' ? 0 : 1);
})().catch((e) => { _log('§MRPTWIN-VERDICT INCONCLUSIVE error ' + (e && e.stack || e)); process.exit(2); });
