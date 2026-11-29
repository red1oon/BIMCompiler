// ⚠ DO NOT REMOVE — FILM "Site work": the two hand-overs between the office device and the worker's device (recorder-side only, never product code).
// The office and the phone are TWO browser contexts = two IndexedDB ledgers (`glassbowl_kernel_ops`, store `ops`). Nothing in the product carries a viewer-committed row from one device to the other today
// (viewer/clash_reply.js header: "a row committed from the viewer is never handed to it"); the owner's ruling is that these two hand-overs are the recorder's.
// HOW: (1) EXTRACT, in an ERP page of the sending context, the op groups the ledger holds after `sinceId` (the sealed rows of the `ops` store, read-only: kernel_ops row `parameters` = the op), without the ERP login rows (ad_session);
//   (2) REPLAY, in an ERP page of the receiving context, each group through the ledger's own write path: window.__crud.applyOpGroup(ops, cb) = erp/ledger_core.js applyOpGroup (the function the ERP window and
//   viewer/request_ledger.js commit() call): K.commitGroup -> verifyChain -> _sidePersist -> K.appendOpsRecords (erp/kernel_ops.js) into the receiver's `ops` store. The receiver seals the group with ITS key.
//   A ledger-minted id (negative) inside an op is carried as {table, uu} and mapped to the receiver's own id by the row's UU: the same Request / user / Update rows (same UUs), the receiver's own ids.
// NOT a signature copy: the receiver's ledger does not admit a foreign device key it has not pinned (ledger_core.js _admit), so rows are re-sealed, not appended verbatim. READ the §SW_HANDOVER lines.
'use strict';
// runs IN THE PAGE (sender): returns { groups:[{gid, ops:[op with refs]}], maxId, rowsSeen, skipped }
async function extractInPage(sinceId, skipTables) {
  const idb = await new Promise((res, rej) => { const r = indexedDB.open('glassbowl_kernel_ops'); r.onsuccess = () => res(r.result); r.onerror = () => rej(r.error); });
  const all = await new Promise((res, rej) => { const q = idb.transaction('ops', 'readonly').objectStore('ops').getAll(); q.onsuccess = () => res(q.result); q.onerror = () => rej(q.error); }); idb.close();
  const byId = {}; all.forEach(r => { byId[r.id] = r; });                       // the last snapshot of an id wins (as the ledger's own hydrate does)
  const rows = Object.values(byId).sort((a, b) => a.id - b.id); let maxId = 0; rows.forEach(r => { if (r.id > maxId) maxId = r.id; });
  const crud = window.__crud, uuOf = (t, id) => { const r = crud.withModelTrx(q => q('SELECT ' + t + '_uu AS uu FROM ' + t + ' WHERE ' + t + '_id = ?', [id])[0]); return r ? r.uu : null; };
  const fkTable = f => { f = f.toLowerCase(); if (/^(salesrep_id|createdby|updatedby|ad_user_id)$/.test(f)) return 'ad_user'; const m = /^(.+)_id$/.exec(f); return m ? m[1] : null; };
  const groups = [], gmap = {}, skipped = {}; let seen = 0;
  for (const r of rows) {
    if (r.id <= sinceId || r.undone) continue; seen++;
    let p; try { p = JSON.parse(r.parameters); } catch (e) { continue; }
    if (!p || !p.table || skipTables.indexOf(p.table) >= 0) { const k = p && p.table || String(r.op_type); skipped[k] = (skipped[k] || 0) + 1; continue; }
    const op = {}; ['op_type', 'table', 'key', 'verb', 'id', 'fields', 'changes', 'cas', 'stdDefaults', 'actor', 'tombstone', 'reversible'].forEach(k => { if (p[k] !== undefined) op[k] = JSON.parse(JSON.stringify(p[k])); });
    const refs = [];
    if (typeof op.id === 'number' && op.id < 0) { const u = uuOf(op.table, op.id); if (!u) throw new Error('no uu for ' + op.table + ' ' + op.id); op.id = { ref: { table: op.table, uu: u } }; }
    ['fields'].forEach(blk => { if (!op[blk]) return; Object.keys(op[blk]).forEach(f => { const v = op[blk][f]; if (typeof v === 'number' && v < 0 && fkTable(f)) { const t = fkTable(f), u = uuOf(t, v); if (!u) throw new Error('no uu for ' + f + '=' + v + ' (' + t + ')'); op[blk][f] = { ref: { table: t, uu: u } }; refs.push(f); } }); });
    if (op.changes) Object.keys(op.changes).forEach(f => { const c = op.changes[f]; ['old', 'new'].forEach(w => { if (c && typeof c[w] === 'number' && c[w] < 0 && fkTable(f)) { const t = fkTable(f), u = uuOf(t, c[w]); if (!u) throw new Error('no uu for ' + f); c[w] = { ref: { table: t, uu: u } }; } }); });
    const gk = r.gid == null ? 'row' + r.id : String(r.gid); if (!gmap[gk]) { gmap[gk] = { gid: r.gid, ops: [], rowIds: [] }; groups.push(gmap[gk]); } gmap[gk].ops.push(op); gmap[gk].rowIds.push(r.id);
  }
  return { groups, maxId, rowsSeen: seen, skipped };
}
// runs IN THE PAGE (receiver): applies the groups in order through applyOpGroup; returns [{gid, committed, reason, ops}]
async function replayInPage(groups) {
  const crud = window.__crud, idOf = (t, uu) => { const r = crud.withModelTrx(q => q('SELECT ' + t + '_id AS id FROM ' + t + ' WHERE ' + t + '_uu = ?', [uu])[0]); return r ? r.id : null; };
  const un = v => { if (v && typeof v === 'object' && v.ref) { const id = idOf(v.ref.table, v.ref.uu); if (id == null) throw new Error('the receiver has no ' + v.ref.table + ' ' + v.ref.uu); return id; } return v; };
  const out = [];
  for (const g of groups) {
    const ops = g.ops.map(o => { const c = JSON.parse(JSON.stringify(o)); if (c.id && c.id.ref) c.id = un(c.id);
      if (c.fields) Object.keys(c.fields).forEach(f => { c.fields[f] = un(c.fields[f]); });
      if (c.changes) Object.keys(c.changes).forEach(f => { ['old', 'new'].forEach(w => { if (c.changes[f]) c.changes[f][w] = un(c.changes[f][w]); }); }); return c; });
    const r = await new Promise(res => crud.applyOpGroup(ops, res));
    out.push({ gid: g.gid, committed: !!(r && r.committed), reason: r && r.reason, verifyOk: r && r.verifyOk, ops: ops.map(o => o.op_type + ':' + o.table) });
    if (!r || !r.committed) break;
  }
  return out;
}
async function maxIdInPage() { const idb = await new Promise((res, rej) => { const r = indexedDB.open('glassbowl_kernel_ops'); r.onsuccess = () => res(r.result); r.onerror = () => rej(r.error); });
  const all = await new Promise((res, rej) => { const q = idb.transaction('ops', 'readonly').objectStore('ops').getAll(); q.onsuccess = () => res(q.result); q.onerror = () => rej(q.error); }); idb.close(); return all.reduce((m, r) => Math.max(m, r.id), 0); }
// node side: move the groups after `sinceId` from the sender page to the receiver page
async function handOver(from, to, sinceId, say, tag, skip) {
  const ex = await from.evaluate('(' + extractInPage.toString() + ')(' + JSON.stringify(sinceId) + ',' + JSON.stringify(skip || ['ad_session']) + ')');
  say('§SW_HANDOVER ' + tag + ' extracted groups=' + ex.groups.length + ' ops=' + ex.groups.reduce((n, g) => n + g.ops.length, 0) + ' rows_after=' + ex.rowsSeen + ' skipped=' + JSON.stringify(ex.skipped) + ' sender_max_id=' + ex.maxId + ' tables=' + JSON.stringify([...new Set(ex.groups.flatMap(g => g.ops.map(o => o.op_type + ':' + o.table)))]));
  const rp = await to.evaluate('(' + replayInPage.toString() + ')(' + JSON.stringify(ex.groups) + ')');
  const ok = rp.length === ex.groups.length && rp.every(r => r.committed);
  say('§SW_HANDOVER ' + tag + ' replayed groups=' + rp.length + '/' + ex.groups.length + ' committed=' + rp.filter(r => r.committed).length + ' verifyOk=' + rp.every(r => r.verifyOk) + (ok ? '' : ' FAILED ' + JSON.stringify(rp.filter(r => !r.committed))));
  if (!ok) throw new Error('hand-over ' + tag + ' failed');
  return ex;
}
module.exports = { extractInPage, replayInPage, maxIdInPage, handOver };
