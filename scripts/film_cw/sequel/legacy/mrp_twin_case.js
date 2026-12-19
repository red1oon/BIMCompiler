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
// LG25 (bim-ootb LIBERO_MRP_SPEC §LG25): the kernel dates a plan differently from legacy BY DECISION. So a case runs TWICE: under legacy's rule (MRPTWIN_RULE=legacy, SOURCE.lg25 off) the
//   port must MATCH legacy - that verdict is the case's verdict; under the kernel's rule every cell that moves is reported LIBERO-GAP LG25 (never MATCH, never DIFF) and counted.
if (!process.env.MRPTWIN_RULE) {
  const cp = require('child_process'), run = (rule) => cp.spawnSync(process.execPath, [__filename].concat(args), { encoding: 'utf8', env: Object.assign({}, process.env, { MRPTWIN_RULE: rule }), maxBuffer: 1 << 28 });
  const leg = run('legacy'), ker = OFF ? null : run('kernel');
  process.stdout.write(leg.stdout || ''); if (leg.stderr) process.stdout.write(leg.stderr);
  if (ker) {
    const dl = (o) => new Set(String(o.stdout || '').split('\n').filter((l) => /§MRPTWIN-DIFF/.test(l)).map((l) => l.trim())), a = dl(leg), moved = [...dl(ker)].filter((l) => !a.has(l));
    moved.slice(0, 12).forEach((l) => _log('  §MRPTWIN-LIBERO-GAP LG25 ' + l.replace('§MRPTWIN-DIFF ', '').slice(0, 200)));
    const kv = (String(ker.stdout || '').match(/§MRPTWIN-VERDICT[^\n]*/) || ['(no verdict)'])[0];
    _log('§MRPTWIN-LG25 kernel rule: ' + moved.length + ' cells differ from legacy that match under legacy\'s rule = LIBERO-GAP LG25' + (moved.length > 12 ? ' (first 12 shown)' : '') + ' | kernel-rule run: ' + kv.replace('§MRPTWIN-VERDICT ', ''));
  }
  process.exit(leg.status == null ? 2 : leg.status);
}
(async function main() {
  const initSqlJs = require(SQLJS), SQL = await initSqlJs({ locateFile: (f) => path.join(SQLJS, 'dist', f) });
  const db = new SQL.Database(new Uint8Array(fs.readFileSync(path.join(ERP, 'ad_seed.db'))));
  ['ad_seed.db.sql', 'mfg.sql'].forEach((pf) => fs.readFileSync(path.join(ERP, 'patches', pf), 'utf8').split(/;\s*\n/).forEach((st) => { st = st.replace(/^\s*--[^\n]*\n?/gm, '').trim(); if (st) try { db.run(st); } catch (e) { /* as the builder */ } }));
  const TODAY = LEG.today + ' 00:00:00', NOW = LEG.today + ' 09:00:00', D30 = LEG.promised + ' 00:00:00';
  const off = (b, n) => new Date(Date.parse(b.slice(0, 10) + 'T00:00:00Z') + Number(n || 0) * 86400000).toISOString().slice(0, 10) + ' 00:00:00';
  const sub = (s) => s.replace(/\{TODAY([+-]\d+)?\}/g, (m, n) => off(TODAY, n)).replace(/\{D([+-]\d+)?\}/g, (m, n) => off(D30, n));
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
  if (!OFF) { (await import('file://' + path.join(ERP, 'plugins', 'libero_mrp.mjs'))).SOURCE.lg25 = process.env.MRPTWIN_RULE === 'kernel'; say('§MRPTWIN-RULE ' + process.env.MRPTWIN_RULE + ' (SOURCE.lg25=' + (process.env.MRPTWIN_RULE === 'kernel') + ')'); }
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
  // ── the twin's rows, same scope as the legacy queries; judgeMrp = the whole-diff of one MRP state (the first run, and every `compare: "mrp"` step) ──
  const readT = () => ({
    pp_mrp: k.q('SELECT * FROM pp_mrp WHERE ad_client_id=11 AND ad_org_id=50001'),
    pp_order: k.q('SELECT * FROM pp_order WHERE ad_client_id=11 AND ad_org_id=50001'),
    pp_order_bomline: k.q('SELECT bl.*, o.m_product_id AS parent FROM pp_order_bomline bl JOIN pp_order o ON o.pp_order_id=bl.pp_order_id WHERE o.ad_client_id=11 AND o.ad_org_id=50001'),
    m_requisition: k.q('SELECT r.*, l.line, l.m_product_id, l.qty, l.priceactual, l.c_bpartner_id FROM m_requisition r LEFT JOIN m_requisitionline l ON l.m_requisition_id=r.m_requisition_id WHERE r.ad_client_id=11 AND r.ad_org_id=50001'),
    ad_note: k.q("SELECT n.*, m.value AS code FROM ad_note n JOIN ad_message m ON m.ad_message_id=n.ad_message_id WHERE n.ad_table_id=(SELECT ad_table_id FROM ad_table WHERE tablename='PP_MRP') AND n.ad_client_id=11 AND n.ad_org_id=50001") });
  const num = (v) => (v == null || v === '' || isNaN(Number(v)) ? null : Number(v)), d10 = (v) => (v == null ? '' : String(v).slice(0, 10));
  const sameV = (col, a, b) => { if (/^date/.test(col)) return d10(a) === d10(b); const x = num(a), y = num(b); if (x != null && y != null) return Math.abs(x - y) <= 1e-9 * Math.max(1, Math.abs(x)); return String(a == null ? '' : a) === String(b == null ? '' : b); };
  let judged = 0, diffs = 0;
  function judgeMrp(label, L, T) {
    const prodOfMO = {}, mrpKey = {};
    [[L.pp_order, 'L'], [T.pp_order, 'T']].forEach(([rows, s]) => (rows || []).forEach((o) => { prodOfMO[s + o.pp_order_id] = o.m_product_id; }));
    const kMrp = (m, s) => [m.ordertype, m.typemrp, m.docstatus, m.m_product_id, num(m.qty), d10(m.datepromised), m.pp_order_id ? prodOfMO[s + m.pp_order_id] : '', m.m_requisition_id ? 'req' : ''].join('|');
    [[L.pp_mrp, 'L'], [T.pp_mrp, 'T']].forEach(([rows, s]) => (rows || []).forEach((m) => { mrpKey[s + m.pp_mrp_id] = kMrp(m, s); }));
    const SPEC = {   // query -> [key(row, side), compared columns (value + date day)]. Rows sharing a key (legacy re-plans the same thing twice with DeleteMRP=N) are numbered in key order.
      pp_mrp: [kMrp, ['isavailable', 'dateordered', 'datestartschedule', 'datefinishschedule', 's_resource_id', 'planner_id']],
      pp_order: [(o) => [o.m_product_id, num(o.qtyordered), d10(o.datepromised)].join('/'), ['docstatus', 'docaction', 'c_doctype_id', 'qtyentered', 'qtyordered', 'pp_product_bom_id', 'ad_workflow_id', 's_resource_id', 'm_warehouse_id', 'planner_id', 'priorityrule', 'scheduletype', 'yield', 'dateordered', 'datepromised', 'datestartschedule', 'datefinishschedule', 'description']],
      pp_order_bomline: [(b, s) => prodOfMO[s + b.pp_order_id] + '>' + b.m_product_id + '/' + num(b.qtyrequiered), ['line', 'qtybom', 'scrap', 'qtyrequiered', 'componenttype']],
      m_requisition: [(r) => [r.m_product_id, num(r.qty), d10(r.daterequired)].join('/'), ['docstatus', 'daterequired', 'm_pricelist_id', 'description', 'line', 'qty', 'priceactual', 'c_bpartner_id']],
      ad_note: [(n, s) => n.code + '@' + (Number(n.record_id) ? mrpKey[s + n.record_id] || ('?' + n.record_id) : '0') + '@' + n.reference, ['ad_user_id', 'textmsg']] };
    for (const q of Object.keys(SPEC)) {
      const [key, cols] = SPEC[q], lm = {}, tm = {};
      const put = (m, rows, s) => { const seen = {}; (rows || []).map((r) => [key(r, s), r]).sort((x, y) => (x[0] < y[0] ? -1 : x[0] > y[0] ? 1 : 0)).forEach(([kk, r]) => { seen[kk] = (seen[kk] || 0) + 1; m[kk + (seen[kk] > 1 ? ' #' + seen[kk] : '')] = r; }); };
      put(lm, L[q], 'L'); put(tm, T[q], 'T');
      let qd = 0; const keys = [...new Set([...Object.keys(lm), ...Object.keys(tm)])];
      for (const kk of keys) {
        judged++;
        if (!lm[kk] || !tm[kk]) { diffs++; qd++; say('  §MRPTWIN-DIFF ' + label + q + ' ' + (lm[kk] ? 'legacy-only' : 'twin-only') + ' ' + kk); continue; }
        for (const col of cols) { judged++; if (!sameV(col, lm[kk][col], tm[kk][col])) { diffs++; qd++; say('  §MRPTWIN-DIFF ' + label + q + ' ' + kk + ' .' + col + ' legacy=' + JSON.stringify(lm[kk][col]) + ' twin=' + JSON.stringify(tm[kk][col])); } }
      }
      say('  §MRPTWIN ' + label + q + ' rows legacy=' + (L[q] || []).length + ' twin=' + (T[q] || []).length + ' ' + (qd ? 'DIFF ' + qd : 'MATCH'));
    }
  }
  const T = readT(); judgeMrp('', LEG.rows, T);
  // ── REQ.then steps (CRP after MRP; LIBERO_MRP_SPEC §CRP legacy case GWC): the same processes in the same order on the twin, each step's rows whole-diffed against the legacy step.
  //   Scope = every order of the plant (legacy CRP walks them all, also the two 2008 seed orders). Step dates are compared to the SECOND (CRP's output is a time of day).
  let stepsJudged = 0; const gaps = {};
  if (!OFF) db.run("UPDATE ad_process SET classname='org.libero.process.CRP' WHERE ad_process_id=53020");   // as 53016 above: the 2Pack's class name, a labelled fixture on a headless host
  for (const st of REQ.then || []) {
    const LS = (LEG.steps || {})[st.name]; if (!LS) { say('§MRPTWIN-STEP ' + st.name + ' no legacy step in the reply - not judged'); continue; }
    let sr = { ok: true, summary: 'read only' };
    if (st.process) { const p2 = {}; st.process.params.forEach((p) => { p2[p.name] = p.value; }); const e2 = k.env(S); e2.date = TODAY; e2.now = NOW; const t2 = new ML.Trx(k.q, e2);
      try { sr = AP.runInTrx(t2, st.process.process, { tableId: 0, recordId: 0, params: p2 }); } catch (ex) { sr = { ok: false, summary: ex && ex.message }; }
      const o2 = sr && sr.ok ? t2.groupOps() : []; if (o2.length) k.commit(S, o2, { ws: 'crp-' + st.name });
      say('§MRPTWIN-STEP ' + st.name + ' ok=' + !!(sr && sr.ok) + ' ops=' + o2.length + ' summary=' + JSON.stringify(sr && (sr.summary || sr.error)).slice(0, 300));
      (t2.log || []).filter((l) => /§LCRP|§MODEL-ERR|§PROC/.test(l)).slice(0, 30).forEach((l) => say('    ' + String(l).slice(0, 230)));
      const noClock = (v) => String(v).replace(/\d\d\/\d\d\/\d\d \d\d:\d\d:\d\d/g, '<t>');   // the result text carries the run's wall clock (legacy's, the twin's fixed NOW): not a business value
      judged++; if (noClock(sr && sr.summary) !== noClock(LS.process.summary)) { diffs++; say('  §MRPTWIN-DIFF ' + st.name + ' summary legacy=' + JSON.stringify(LS.process.summary) + ' twin=' + JSON.stringify(sr && sr.summary)); } }
    if (st.compare === 'mrp') { const before = diffs; judgeMrp(st.name + ' ', LS.rows, readT()); stepsJudged++; say('  §MRPTWIN ' + st.name + ' ' + (diffs === before ? 'MATCH' : 'DIFF ' + (diffs - before))); continue; }
    const W = 'o.ad_client_id=11 AND o.s_resource_id=50000';
    const TS = { pp_order: k.q('SELECT o.* FROM pp_order o WHERE ' + W), pp_order_workflow: k.q('SELECT w.* FROM pp_order_workflow w JOIN pp_order o ON o.pp_order_id=w.pp_order_id WHERE ' + W),
      pp_order_node: k.q('SELECT n.* FROM pp_order_node n JOIN pp_order o ON o.pp_order_id=n.pp_order_id WHERE ' + W), pp_order_nodenext: k.q('SELECT x.* FROM pp_order_nodenext x JOIN pp_order o ON o.pp_order_id=x.pp_order_id WHERE ' + W),
      s_resourceassignment: k.q("SELECT * FROM s_resourceassignment WHERE name LIKE 'MRP:%'"), pp_mrp: k.q('SELECT m.* FROM pp_mrp m JOIN pp_order o ON o.pp_order_id=m.pp_order_id WHERE ' + W) };
    const oKey = {}, nKey = {}, mKey = {}, docKey = {}, LR = LS.rows;
    const kO = (o) => [o.m_product_id, num(o.qtyordered), d10(o.datepromised)].join('/');
    [[LR, 'L'], [TS, 'T']].forEach(([R, s]) => { R.pp_order.forEach((o) => { oKey[s + o.pp_order_id] = kO(o); docKey[s + o.documentno] = kO(o); });
      R.pp_order_node.forEach((n) => { nKey[s + n.pp_order_node_id] = oKey[s + n.pp_order_id] + '>' + n.value; });
      R.pp_mrp.forEach((m) => { mKey[s + m.pp_mrp_id] = [oKey[s + m.pp_order_id], m.ordertype, m.typemrp, m.docstatus, m.m_product_id, num(m.qty)].join('|'); }); });
    const kA = (a, s) => a.s_resource_id + '|' + String(a.name).replace(/^MRP:(\d+)/, (m, id) => 'MRP:<' + (mKey[s + id] || '?' + id) + '>').replace(/ MO:(\S+)/, (m, d) => ' MO:<' + (docKey[s + d] || '?' + d) + '>');
    const SP = { pp_order: [(o) => kO(o), ['ad_org_id', 'docstatus', 's_resource_id', 'scheduletype', 'datestartschedule', 'datefinishschedule']],
      pp_order_workflow: [(w, s) => oKey[s + w.pp_order_id], ['durationunit', 'qtybatchsize']],
      pp_order_node: [(n, s) => nKey[s + n.pp_order_node_id], ['isactive', 's_resource_id', 'duration', 'setuptime', 'queuingtime', 'waitingtime', 'movingtime', 'unitscycles', 'qtyrequiered', 'qtydelivered', 'docstatus', 'datestartschedule', 'datefinishschedule']],
      pp_order_nodenext: [(x, s) => nKey[s + x.pp_order_node_id] + '->' + nKey[s + x.pp_order_next_id], ['seqno', 'isactive']],
      s_resourceassignment: [kA, ['ad_org_id', 'description', 'assigndatefrom', 'assigndateto', 'qty', 'isconfirmed']],
      pp_mrp: [(m, s) => mKey[s + m.pp_mrp_id], ['ad_org_id', 'datepromised', 'datestartschedule', 'datefinishschedule', 'c_order_id', 'c_orderline_id']] };
    const d19 = (v) => (v == null ? '' : String(v).replace('T', ' ').slice(0, 19));
    const same2 = (col, a, b) => { if (/^(date|assigndate)/.test(col)) return d19(a) === d19(b) || (d19(a).length === 10 && d19(a) + ' 00:00:00' === d19(b)) || (d19(b).length === 10 && d19(b) + ' 00:00:00' === d19(a)); const x = num(a), y = num(b); if (x != null && y != null) return Math.abs(x - y) <= 1e-9 * Math.max(1, Math.abs(x)); if ((x === 0 && (b == null || b === '')) || (y === 0 && (a == null || a === ''))) return /_id$/.test(col); return String(a == null ? '' : a) === String(b == null ? '' : b); };
    for (const q of Object.keys(SP)) {
      const [key, cols] = SP[q], lm = {}, tm = {}; let qd = 0;
      (LR[q] || []).forEach((r) => { lm[key(r, 'L')] = r; }); (TS[q] || []).forEach((r) => { tm[key(r, 'T')] = r; });
      for (const kk of [...new Set([...Object.keys(lm), ...Object.keys(tm)])]) {
        judged++; stepsJudged++;
        if (!lm[kk] || !tm[kk]) { diffs++; qd++; say('  §MRPTWIN-DIFF ' + st.name + ' ' + q + ' ' + (lm[kk] ? 'legacy-only' : 'twin-only') + ' ' + kk); continue; }
        for (const col of cols) { judged++;
          // LG23 (bim-compiler prompts/FILM_CIVILWORKS_ERP_LIBERO.md §12.8): legacy's FORWARD assignment Qty = nodeMillis*1000*60 "minutes" in hours = nodeMillis*1000; the kernel writes the node's hours.
          //   A cell is the gap only when the twin value IS the legacy value put right (trunc(legacy/1000 ms to minutes)/60) and legacy is not already right - reported LIBERO-GAP, never MATCH or DIFF.
          if (q === 's_resourceassignment' && col === 'qty' && /"F"|ScheduleType.*F/.test(JSON.stringify(st.process || {})) && !same2(col, lm[kk][col], tm[kk][col]) && Math.abs(Math.trunc(Number(lm[kk][col]) / 1000 / 60000) / 60 - Number(tm[kk][col])) < 1e-6) { gaps.LG23 = (gaps.LG23 || 0) + 1; say('  §MRPTWIN-LIBERO-GAP LG23 ' + st.name + ' ' + q + ' ' + kk + ' .qty legacy=' + lm[kk][col] + ' twin=' + tm[kk][col]); continue; }
          if (!same2(col, lm[kk][col], tm[kk][col])) { diffs++; qd++; say('  §MRPTWIN-DIFF ' + st.name + ' ' + q + ' ' + kk + ' .' + col + ' legacy=' + JSON.stringify(lm[kk][col]) + ' twin=' + JSON.stringify(tm[kk][col])); } }
      }
      say('  §MRPTWIN ' + st.name + ' ' + q + ' rows legacy=' + (LR[q] || []).length + ' twin=' + (TS[q] || []).length + ' ' + (qd ? 'DIFF ' + qd : 'MATCH'));
    }
  }
  if ((REQ.then || []).length) say('§MRPTWIN-STEPS judged=' + stepsJudged + ((REQ.then || []).length && !stepsJudged ? ' VACUOUS' : ''));
  const nT = T.pp_order.length + T.m_requisition.length + T.ad_note.length;
  const verdict = !(pr && pr.ok) || nT === 0 ? (diffs ? 'DIFF' : 'INCONCLUSIVE') : (diffs ? 'DIFF' : 'MATCH');
  say('§MRPTWIN-VERDICT ' + verdict + ' judged=' + judged + ' diffs=' + diffs + (typeof gaps === 'object' && Object.keys(gaps).length ? ' libero-gaps=' + JSON.stringify(gaps) : '') + (OFF ? ' (--off)' : ''));
  process.exit(verdict === 'MATCH' ? 0 : 1);
})().catch((e) => { _log('§MRPTWIN-VERDICT INCONCLUSIVE error ' + (e && e.stack || e)); process.exit(2); });
