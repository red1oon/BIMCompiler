// ⚠ DO NOT REMOVE — the M3 gate's SQLite side ON THE SHIPPED ENGINE (prompts/SQLiteIDEMPIERE.md §G6-SPEC, route A). READ THE LOG: every arm that uses it prints §M3_ENGINE side=kernel.
// The twin = BRIDGE_OOTB erp/ws_kernel.js (ad_seed.db + patch + boot overlays) with the page's own model classes (every model_*.js idempiere.html loads) and callout binding.
// push(desc, payload) walks the SAME descriptor the legacy side pushes (header fields, lines, then the doc action) so both sides get the same input; a refused action is rolled back,
// as the WebService rolls back its Trx. Pattern: bim-ootb erp/tests/witness_docaction_four.js (twinMake / twinAct). No engine logic lives here: reads are plain SQL on the kernel.
'use strict';
const path = require('path'), fs = require('fs');

async function open({ ootb, session, today, log }) {
  if (!global.window) global.window = {};
  if (!global.crypto || !global.crypto.subtle) global.crypto = require('crypto').webcrypto;
  const ERP = path.join(ootb, 'erp');
  const K = require(path.join(ERP, 'ws_kernel.js')), k = await K.load(), ML = k.ML;
  const page = fs.readFileSync(path.join(ERP, 'idempiere.html'), 'utf8');
  (page.match(/<script src="(model_[a-z_]+\.js)/g) || []).forEach(m => require(path.join(ERP, m.replace('<script src="', ''))));   // the page's model classes, as W-REPSCOPE loads them
  require(path.join(ERP, 'ad_callout.js')).bind((sql, p) => k.q(sql, p), { now: () => Date.now() });                              // the page's callout binding (crud_overlay.js), as W-DOCACTION-4
  const S = Object.assign({ clientId: 11, orgId: 11, userId: 101, roleId: 102, warehouseId: 103, actor: 'bridge:m3-kernel' }, session || {});
  const q = (sql, p) => k.q(sql, p || []);
  function commit(fn, tag) {
    const trx = new ML.Trx(k.q, Object.assign(k.env(S), { date: today + ' 00:00:00' }));
    let r; try { r = fn(trx) || { ok: true }; } catch (e) { r = { ok: false, error: e && e.message }; }
    if (!r.ok) return r;   // not committed = rolled back
    const ops = trx.groupOps ? trx.groupOps() : [];
    k.commit(S, ops, { ws: 'm3_kernel', tag });
    return Object.assign(r, { ops });
  }
  function make(table, row) {
    let id = null;
    const r = commit(trx => { const sv = ML.save(trx, table, null, ML.newPO(trx, table, Object.assign({ ad_client_id: S.clientId, ad_org_id: S.orgId }, row))); if (sv.ok && sv.row) id = sv.row[table + '_id']; return { ok: sv.ok, error: sv.error }; }, 'make ' + table);
    const cr = (r.ops || []).find(o => o.op_type === 'CRUD_CREATE' && o.table === table);
    return { ok: !!r.ok, error: r.error || null, id: cr ? cr.fields[table + '_id'] : id };
  }
  function act(table, id, action) {
    return commit(trx => { trx.update(table, trx.get(table, id), { docaction: action }); const rr = ML.processIt(trx, table, id, action); return { ok: !!rr.ok, error: rr.ok ? null : (rr.msg || rr.status) }; }, table + id + action);
  }
  // the legacy descriptor's value of one field: { const } or { path } into the payload / line
  const val = (spec, src) => spec.const !== undefined ? spec.const : (spec.path ? src[spec.path] : undefined);
  function rowOf(fields, src) { const o = {}; for (const [col, spec] of Object.entries(fields || {})) { const v = val(spec, src); if (v !== undefined) o[col.toLowerCase()] = v; } return o; }
  // push(desc, payload): header -> lines -> doc action, as createLink's SyncOrder composite does on legacy
  function push(desc, payload) {
    const t = desc.header.table.toLowerCase(), h = make(t, rowOf(desc.header.fields, payload));
    if (!h.ok) return { ok: false, error: h.error };
    if (desc.lines) {
      const lt = desc.lines.table.toLowerCase(), src = payload[desc.lines.from] || [];
      for (let i = 0; i < src.length; i++) {
        const lr = rowOf(desc.lines.fields, src[i]); lr[desc.lines.parent.toLowerCase()] = h.id;
        if (desc.lines.lineNo) lr[desc.lines.lineNo.col.toLowerCase()] = (i + 1) * desc.lines.lineNo.step;
        const l = make(lt, lr); if (!l.ok) return { ok: false, error: l.error, id: h.id };
      }
    }
    if (desc.docAction) { const a = act(t, h.id, desc.docAction.action); if (!a.ok) return { ok: false, error: a.error, id: h.id }; }
    return { ok: true, id: h.id };
  }
  // state from legacy (WS query rows, CamelCase) into the kernel: the rows of one table matching `where`, replaced by legacy's
  // opts.rename: { LegacyCol: 'kernel_col' } — a legacy read through a VIEW names the key differently (M_Storage.M_Storage_UU = M_StorageOnHand_UU, §G6-d)
  function adopt(table, where, legacyRows, opts) {
    const cols = new Set(q(`PRAGMA table_info(${table})`).map(c => String(c.name).toLowerCase())), ren = {};
    for (const [a, b] of Object.entries((opts && opts.rename) || {})) ren[a.toLowerCase()] = b.toLowerCase();
    const uuc = table + '_uu', needUU = cols.has(uuc) && ML.keyColsOf(k.q, table).length !== 1;   // a composite-key table is addressed by <table>_uu (model_layer.js Trx.idCol)
    k.db.run(`DELETE FROM ${table} WHERE ${where}`);
    let n = 0, noUU = 0;
    for (const r of legacyRows) {
      const o = {}; for (const [c, v] of Object.entries(r)) { const lc = ren[c.toLowerCase()] || c.toLowerCase(); if (cols.has(lc) && v !== undefined && (v === null || typeof v !== 'object')) o[lc] = typeof v === 'boolean' ? (v ? 'Y' : 'N') : v; }
      const ks = Object.keys(o); if (!ks.length) continue;
      if (needUU && o[uuc] == null) noUU++;
      k.db.run(`INSERT INTO ${table} (${ks.join(',')}) VALUES (${ks.map(() => '?').join(',')})`, ks.map(x => o[x])); n++;
    }
    if (log) log(`§M3_KERNEL_ADOPT table=${table} where="${where}" rows=${n} of legacy ${legacyRows.length}${needUU ? ' no_uu=' + noUU : ''}`);
    return n;
  }
  return { k, ML, q, ootb, commit, make, act, push, adopt, S, sha: (() => { try { return require('child_process').execFileSync('git', ['-C', ootb, 'rev-parse', '--short', 'HEAD'], { encoding: 'utf8' }).trim(); } catch (e) { return '?'; } })() };
}
module.exports = { open };
