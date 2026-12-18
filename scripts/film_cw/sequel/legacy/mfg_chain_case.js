#!/usr/bin/env node
// ⚠ DO NOT REMOVE — Implementing bim-compiler prompts/FILM_CIVILWORKS_ERP_LIBERO.md §12.5 (g) — Witness: W-CW-MFG-CHAIN-LEGACY
//   THE ISSUE it proves/disproves: does the twin work a Libero works order (complete -> Activity Control -> Only Issue -> Only Receipt -> Close) to the SAME rows as legacy
//   iDempiere 13 + Libero (bundle 411) on the same fixture? Legacy side = the pilot oracle op `mfgchain` (one rolled-back trx); twin side = the same request on the kernel
//   (ad_seed GardenWorld + the Libero bundle started headless). Every queried row is compared; verdict §MFGCASE-VERDICT MATCH / DIFF / INCONCLUSIVE.
//   READ THE LOG after every run. --off = the twin with Libero's activity duration base off (SOURCE.routeBase=false): MUST be DIFF (the case is not vacuous).
// Usage: node mfg_chain_case.js <req.json> [--legacy=<saved oracle reply.json>] [--off]      (OOTB=<bim-ootb checkout>, default ~/bim-ootb)
'use strict';
const fs = require('fs'), path = require('path'), http = require('http');
const OOTB = process.env.OOTB || path.join(process.env.HOME, 'bim-ootb'), ERP = path.join(OOTB, 'erp');
const SQLJS = process.env.SQLJS_DIR || path.join(OOTB, 'tests/node_modules/sql.js'); if (!process.env.SQLJS) process.env.SQLJS = SQLJS;
if (!global.window) global.window = {}; if (!global.crypto || !global.crypto.subtle) global.crypto = require('crypto').webcrypto;
const _log = console.log, KLOG = []; console.log = function () { KLOG.push(Array.prototype.join.call(arguments, ' ')); }; const say = (s) => _log(s);
const args = process.argv.slice(2), REQF = args.find((a) => !a.startsWith('--')), OFF = args.includes('--off'), LEGF = ((args.find((a) => a.startsWith('--legacy=')) || '').slice(9));
const REQ = JSON.parse(fs.readFileSync(REQF, 'utf8'));
function oracle(req) { return new Promise((res, rej) => { const body = Buffer.from(JSON.stringify(req)); const r = http.request({ host: '127.0.0.1', port: 8097, method: 'POST', headers: { 'Content-Type': 'application/json', 'Content-Length': body.length } }, (rs) => { let d = ''; rs.on('data', (c) => { d += c; }); rs.on('end', () => { try { res(JSON.parse(d)); } catch (e) { rej(new Error('oracle reply not JSON: ' + d.slice(0, 200))); } }); }); r.on('error', rej); r.end(body); }); }
(async function main() {
  const LEG = LEGF ? JSON.parse(fs.readFileSync(LEGF, 'utf8')) : await oracle(REQ);
  const L = LEG.doc || {};
  say('§MFGCASE-LEGACY complete=' + JSON.stringify(L.complete) + ' steps=' + JSON.stringify((L.steps || []).map((s) => [s.kind, s.ok, s.exception || ''])) + (L.exception ? ' exception=' + L.exception : ''));
  // ── twin ──
  const initSqlJs = require(SQLJS), SQL = await initSqlJs({ locateFile: (f) => path.join(SQLJS, 'dist', f) });
  const db = new SQL.Database(new Uint8Array(fs.readFileSync(path.join(ERP, 'ad_seed.db'))));
  ['ad_seed.db.sql', 'mfg.sql'].forEach((pf) => fs.readFileSync(path.join(ERP, 'patches', pf), 'utf8').split(/;\s*\n/).forEach((st) => { st = st.replace(/^\s*--[^\n]*\n?/gm, '').trim(); if (st) try { db.run(st); } catch (e) { /* as the builder */ } }));
  (REQ.fixtureSql || []).forEach((sql) => db.run(sql));
  const K = require(path.join(ERP, 'ws_kernel.js')), k = K.build(db), ML = k.ML, AP = require(path.join(ERP, 'ad_process.js'));
  require(path.join(ERP, 'model_cost.js')); require(path.join(ERP, 'model_inventory.js'));
  const PR = require(path.join(ERP, 'plugin_registry.js')), MV = require(path.join(ERP, 'ad_modelval.js')), AC = require(path.join(ERP, 'ad_callout.js')), DP = require(path.join(ERP, 'doc_poster.js')), FSM = require(path.join(ERP, 'ad_docfsm.js'));
  globalThis.ModelLayer = ML; ['ModelTrade:model_trade', 'ModelCost:model_cost', 'ModelAsi:model_asi', 'ModelMaster:model_master'].forEach((x) => { const [g, m] = x.split(':'); globalThis[g] = require(path.join(ERP, m + '.js')); });
  const host = { engineVersion: '1.0.0', db: { query: k.q, run: (sql, p) => db.run(sql, p || []) }, ops: { append: () => 0 }, modelval: MV, callout: AC, process: AP, postTokens: {}, docAction: ML, docClass: DP, docFsm: FSM, import: (u) => import(u) };
  const reg = PR.create(host); await reg.installBundle('file://' + path.join(ERP, 'plugins', 'libero_manufacturing.mjs')); await reg.startBundle('org.idempiere.mfg'); await reg.need({ table: 'pp_cost_collector' });
  const COSTMOD = await import('file://' + path.join(ERP, 'plugins', 'libero_cost.mjs')); if (OFF) COSTMOD.SOURCE.routeBase = false;
  const lib = COSTMOD.create({ docAction: ML });
  const c = REQ.ctx, S = { clientId: c.client, orgId: c.org, userId: c.user, roleId: c.role, warehouseId: c.wh, actor: 'case:mfg-chain' };
  function inTrxOn(day, fn) {
    const e = k.env(S); e.date = String(day).slice(0, 10) + ' 00:00:00'; e.now = String(day).slice(0, 10) + ' 09:00:00';
    const trx = new ML.Trx(k.q, e); let r;
    try { r = fn(trx) || { ok: true }; } catch (ex) { r = { ok: false, error: ex && ex.message }; trx.say('§MODEL-ERR ' + (ex && ex.stack || ex)); }
    const ok = r.ok !== false, ops = ok ? trx.groupOps() : []; if (ok && ops.length) k.commit(S, ops, { ws: 'mfg-chain' });
    return Object.assign({}, r, { ok, log: trx.log });
  }
  const day = c.date || REQ.steps[0].date, f = {}; Object.keys(REQ.order.fields).forEach((x) => { f[x.toLowerCase()] = REQ.order.fields[x]; }); f.ad_client_id = c.client;
  let id = null; const T = { steps: [] };
  const mk = inTrxOn(day, (trx) => { const po = ML.newRecord(trx, 'pp_order', f); if (!po.save()) throw new Error(po.error); return { ok: true }; });
  id = mk.ok ? Number(k.one('SELECT MAX(pp_order_id) id FROM pp_order WHERE ad_client_id=?', [c.client]).id) : null;
  if (!mk.ok) say('§MFGCASE-TWIN order save FAILED ' + mk.error);
  if (id && REQ.complete) { const r = inTrxOn(day, (trx) => { const x = ML.runWorkflow(trx, 'pp_order', id, 'CO'); return { ok: !!x && x.ok !== false, error: x && (x.msg || x.error) }; }); T.complete = { ok: r.ok, docStatus: k.one('SELECT docstatus s FROM pp_order WHERE pp_order_id=?', [id]).s, error: r.error }; }
  for (const s0 of (id ? REQ.steps : [])) {
    const r = inTrxOn(s0.date || day, (trx) => {
      const o = trx.get('pp_order', id), DT = lib.mccDocType(trx);
      if (s0.kind === 'activity') { const n = trx.find('pp_order_node', { pp_order_id: id }).find((x) => String(x.value) === String(s0.node));
        lib.createCollector(trx, o, { type: '160', docTypeId: DT, locatorId: s0.locator || 0, asiId: 0, movementDate: s0.date, qty: s0.qty, scrap: 0, reject: 0, bomLineId: 0, nodeId: n.pp_order_node_id, resourceId: n.s_resource_id, productId: o.m_product_id, durationSetup: s0.setup || 0, duration: s0.duration || 0 }); }
      else if (s0.kind === 'issue') { trx.find('pp_order_bomline', { pp_order_id: id }).sort((a, b) => Number(a.line) - Number(b.line)).forEach((bl) => { const p = trx.get('m_product', bl.m_product_id), open = Number(bl.qtyrequiered) - Number(bl.qtydelivered);
        if (p.isstocked !== 'Y' || !(open > 0)) return; lib.createIssue(trx, trx.get('pp_order', id), bl.pp_order_bomline_id, s0.date, open, 0, 0, lib.getStorages(trx, bl.m_product_id, o.m_warehouse_id, bl.m_attributesetinstance_id || 0, s0.date), false); }); }
      else if (s0.kind === 'receipt') lib.createReceipt(trx, o, s0.date, Number(o.qtydelivered || 0), s0.qty, 0, 0, s0.locator || 0, 0);
      else if (s0.kind === 'close') { const x = ML.runWorkflow(trx, 'pp_order', id, 'CL'); if (!x || x.ok === false) throw new Error((x && (x.msg || x.error)) || 'close refused'); }
      return { ok: true };
    });
    T.steps.push([s0.kind, r.ok, r.error || '']); if (!r.ok) { r.log.filter((l) => /§|ERR/.test(l)).slice(-8).forEach((l) => say('    ' + String(l).slice(0, 240))); break; }
  }
  say('§MFGCASE-TWIN complete=' + JSON.stringify(T.complete) + ' steps=' + JSON.stringify(T.steps));
  // ── compare every queried row ──
  const num = (v) => (v == null || v === '' || isNaN(Number(v)) ? null : Number(v));
  const same = (a, b) => { const x = num(a), y = num(b); if (x != null && y != null) return Math.abs(x - y) <= 1e-9 * Math.max(1, Math.abs(x)); return String(a == null ? '' : a).trim() === String(b == null ? '' : b).trim(); };
  // REQ.gaps = [{ id, query, where: {col: value} , cols: [..] }]: cells of a declared Libero gap (§12.8) are reported LIBERO-GAP <id>, never MATCH or DIFF
  const gapOf = (qn, row, col) => (REQ.gaps || []).find((g) => g.query === qn && g.cols.indexOf(col) >= 0 && Object.keys(g.where).every((w) => String(row[w]) === String(g.where[w])));
  let judged = 0, diffs = 0; const gapHits = {};
  for (const qn of Object.keys(REQ.queries || {})) {
    const tw = id ? k.q(REQ.queries[qn].replace(/\?/g, String(id))) : [], lg = (L.rows || {})[qn] || [];
    const n = Math.max(tw.length, lg.length); let qd = 0;
    for (let i = 0; i < n; i++) { const a = lg[i] || {}, b = tw[i] || {}; const cols = [...new Set([...Object.keys(a), ...Object.keys(b)])];
      for (const col of cols) { const g = gapOf(qn, a, col); if (g) { gapHits[g.id] = (gapHits[g.id] || 0) + 1; say('  §MFGCASE-LIBERO-GAP ' + g.id + ' ' + qn + '[' + i + '].' + col + ' legacy=' + a[col] + ' twin=' + b[col]); continue; }
        judged++; if (!same(a[col], b[col])) { diffs++; qd++; if (qd <= 6) say('  §MFGCASE-DIFF ' + qn + '[' + i + '].' + col + ' legacy=' + a[col] + ' twin=' + b[col]); } } }
    say('  §MFGCASE ' + qn + ' rows legacy=' + lg.length + ' twin=' + tw.length + ' ' + (qd ? 'DIFF ' + qd : 'MATCH'));
  }
  const vacuous = !(L.rows && Object.keys(L.rows).length) || !((L.rows.cc || []).length);
  say('§MFGCASE-VERDICT ' + (vacuous || !judged ? 'INCONCLUSIVE' : diffs ? 'DIFF' : 'MATCH') + ' judged=' + judged + ' diffs=' + diffs + ' libero-gaps=' + JSON.stringify(gapHits) + ' off=' + OFF);
  process.exit(vacuous ? 3 : diffs ? 1 : 0);
})().catch((e) => { say('§MFGCASE-VERDICT FAIL harness: ' + (e && e.stack || e)); KLOG.slice(-20).forEach((l) => say('  kernel: ' + l)); process.exit(2); });
