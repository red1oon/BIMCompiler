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
  // the page's model classes, as W-REPSCOPE loads them — each also under the GLOBAL name the page gives it (`root.ModelX = factory(…)` in the file): a plugin bundle reads those globals (§G6-n, NEG-pay:
  //   with the Libero bundle started and no globals, a sale died "Cannot read properties of undefined (reading 'D')")
  (page.match(/<script src="(model_[a-z_]+\.js)/g) || []).forEach(m => { const f = path.join(ERP, m.replace('<script src="', '')), mod = require(f), g = (fs.readFileSync(f, 'utf8').match(/\broot\.(Model[A-Za-z]+)\s*=\s*factory/) || [])[1]; if (g && globalThis[g] === undefined) globalThis[g] = mod; });
  require(path.join(ERP, 'ad_callout.js')).bind((sql, p) => k.q(sql, p), { now: () => Date.now() });                              // the page's callout binding (crud_overlay.js), as W-DOCACTION-4
  const S = Object.assign({ clientId: 11, orgId: 11, userId: 101, roleId: 102, warehouseId: 103, actor: 'bridge:m3-kernel' }, session || {});
  const q = (sql, p) => k.q(sql, p || []);
  // the session of one push: legacy logs in per scenario (org / warehouse of the row, witness_m3_gap.js cfgFor) — push(desc, payload, { orgId, warehouseId }) does the same here
  let over = null; const sess = () => (over ? Object.assign({}, S, over) : S);
  function commit(fn, tag) {
    const trx = new ML.Trx(k.q, Object.assign(k.env(sess()), { date: today + ' 00:00:00' }));
    let r; try { r = fn(trx) || { ok: true }; } catch (e) { r = { ok: false, error: e && e.message }; }
    if (!r.ok) return r;   // not committed = rolled back
    const ops = trx.groupOps ? trx.groupOps() : [];
    k.commit(sess(), ops, { ws: 'm3_kernel', tag });
    return Object.assign(r, { ops });
  }
  function make(table, row) {
    let id = null;
    const r = commit(trx => { const sv = ML.save(trx, table, null, ML.newPO(trx, table, Object.assign({ ad_client_id: sess().clientId, ad_org_id: sess().orgId }, row))); if (sv.ok && sv.row) id = sv.row[table + '_id']; return { ok: sv.ok, error: sv.error }; }, 'make ' + table);
    const cr = (r.ops || []).find(o => o.op_type === 'CRUD_CREATE' && o.table === table);
    return { ok: !!r.ok, error: r.error || null, id: cr ? cr.fields[table + '_id'] : id };
  }
  function act(table, id, action, session) { const prev = over; over = session || over; try { return act1(table, id, action); } finally { over = prev; } }
  function act1(table, id, action) {
    return commit(trx => { trx.update(table, trx.get(table, id), { docaction: action }); const rr = ML.processIt(trx, table, id, action); return { ok: !!rr.ok, error: rr.ok ? null : (rr.msg || rr.status) }; }, table + id + action);
  }
  // the legacy descriptor's value of one field: { const } or { path } into the payload / line
  const val = (spec, src) => spec.const !== undefined ? spec.const : (spec.path ? src[spec.path] : undefined);
  function rowOf(fields, src) { const o = {}; for (const [col, spec] of Object.entries(fields || {})) { const v = val(spec, src); if (v !== undefined) o[col.toLowerCase()] = v; } return o; }
  // push(desc, payload): header -> lines -> doc action, as createLink's SyncOrder composite does on legacy
  // opts.composite (§G6-n): header + lines + doc action are ONE transaction, as legacy's composite_operation (CompositeServiceImpl) — a refusal anywhere rolls the whole document back
  //   (the kernel's own composite: ws_kernel.js compositeBegin / Commit / Rollback). A descriptor whose docAction is `separateCall` commits the saved document first (the window shape, §D7).
  function push(desc, payload, session, opts) {
    const prev = over; over = session || null; const C = opts && opts.composite ? k.composite : null; let open = false;
    const tx = { begin() { if (C) { C.begin(); open = true; } }, commit() { if (C && open) { C.commit(); C.end(); open = false; } }, rollback() { if (C && open) { C.rollback(); C.end(); open = false; } } };
    try { tx.begin(); const r = push1(desc, payload, tx); if (r.ok) tx.commit(); else tx.rollback(); return r; } catch (e) { tx.rollback(); throw e; } finally { over = prev; }
  }
  function push1(desc, payload, tx) {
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
    if (desc.docAction) {
      if (desc.docAction.separateCall && tx) { tx.commit(); const a = act(t, h.id, desc.docAction.action); return a.ok ? { ok: true, id: h.id } : { ok: false, error: a.error, id: h.id, saved: true }; }
      const a = act(t, h.id, desc.docAction.action); if (!a.ok) return { ok: false, error: a.error, id: h.id }; }
    return { ok: true, id: h.id };
  }
  // state from legacy (WS query rows, CamelCase) into the kernel: the rows of one table matching `where`, replaced by legacy's
  // opts.rename: { LegacyCol: 'kernel_col' } — a legacy read through a VIEW names the key differently (M_Storage.M_Storage_UU = M_StorageOnHand_UU, §G6-d)
  const KERNEL_ID_BASE = 900000000, idSpace = {};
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
      k.apply([{ op_type: 'CRUD_CREATE', table, fields: o }]); n++;   // the kernel's own replayed-op door (ws_kernel.js applier: an op that carries its id is `seen`), so the kernel's next id stays above every adopted legacy id — a raw INSERT left the cached counter behind and a later kernel row collided (§G6-j, NEG-p2p-INV UNIQUE m_costhistory)
    }
    // two systems, one id range: legacy and the kernel both number new rows upward from the same place, so a row legacy made later can carry an id the kernel already gave to a row of ANOTHER
    //   product (m3_full_final_20261222.log: NEG-control UNIQUE m_costdetail). The kernel's own new rows of an adopted id-keyed table therefore start far above legacy's: one sentinel
    //   through the kernel's op door (the counter follows it), removed again.
    const idc = table + '_id';
    if (n && !needUU && cols.has(idc) && !idSpace[table]) {
      const first = q(`SELECT * FROM ${table} WHERE ${where} LIMIT 1`)[0];
      if (first) { const sent = Object.assign({}, first, { [idc]: KERNEL_ID_BASE }); if (cols.has(uuc)) sent[uuc] = 'm3-kernel-idspace-' + table;
        k.apply([{ op_type: 'CRUD_CREATE', table, fields: sent }]); k.db.run(`DELETE FROM ${table} WHERE ${idc}=?`, [KERNEL_ID_BASE]); idSpace[table] = true;
        if (log) log(`§M3_KERNEL_IDSPACE table=${table} kernel rows from ${KERNEL_ID_BASE + 1} (legacy max adopted ${Math.max.apply(null, legacyRows.map(r => Number(r[Object.keys(r).find(c => c.toLowerCase() === idc)] || 0)))})`); }
    }
    if (log) log(`§M3_KERNEL_ADOPT table=${table} where="${where}" rows=${n} of legacy ${legacyRows.length}${needUU ? ' no_uu=' + noUU : ''}`);
    return n;
  }
  // §G6-n: a denormalised value an arm reads as an ABSOLUTE (a bank account's running balance) starts where legacy's stands: the named columns of ONE row, nothing else of it
  function adoptCols(table, keyCol, id, legacyRow, colsWanted) {
    const lr = {}; for (const [c, v] of Object.entries(legacyRow || {})) lr[c.toLowerCase()] = v;
    const set = colsWanted.map(c => c.toLowerCase()).filter(c => lr[c] !== undefined), before = q(`SELECT ${set.join(',') || '1'} FROM ${table} WHERE ${keyCol}=?`, [id])[0];
    if (!before || !set.length) { if (log) log(`§M3_KERNEL_ADOPT_COL table=${table} ${keyCol}=${id} SKIPPED (${before ? 'legacy row has none of ' + colsWanted.join(',') : 'no kernel row'})`); return 0; }
    k.db.run(`UPDATE ${table} SET ${set.map(c => c + '=?').join(',')} WHERE ${keyCol}=?`, set.map(c => lr[c]).concat([id]));
    if (log) log(`§M3_KERNEL_ADOPT_COL table=${table} ${keyCol}=${id} ${set.map(c => `${c}: ${before[c]} -> ${lr[c]}`).join(' ')}`);
    return set.length;
  }
  // §G6-n: a plugin bundle of the twin, installed and started in THIS kernel through the plugin registry, as the page does (pattern: bim-ootb erp/tests/dd_common.js startLibero)
  const bundles = {}, regs = {};
  async function startBundle(file, name, lazyTable) {
    if (bundles[name]) return bundles[name];
    const MV = require(path.join(ERP, 'ad_modelval.js')), PR = require(path.join(ERP, 'plugin_registry.js')), tokens = {}, ops = [];
    const host = { engineVersion: '1.0.0', db: { query: (sql, p) => k.q(sql, p || []), run: (sql, p) => k.db.run(sql, p || []) }, ops: { append: t => { ops.push(t); return ops.length; } }, modelval: MV, callout: require(path.join(ERP, 'ad_callout.js')),
      process: require(path.join(ERP, 'ad_process.js')), postTokens: tokens, docAction: ML, docClass: require(path.join(ERP, 'doc_poster.js')), docFsm: require(path.join(ERP, 'ad_docfsm.js')), import: u => import(u) };
    const reg = PR.create(host), _l = console.log; console.log = () => {};
    try { await reg.installBundle('file://' + path.join(ERP, 'plugins', file)); await reg.startBundle(name); if (lazyTable) await reg.need({ table: lazyTable }); } finally { console.log = _l; }
    bundles[name] = reg.get(name).state; regs[name] = reg; if (log) log(`§M3_KERNEL_BUNDLE name=${name} file=${file} state=${bundles[name]}`);
    return bundles[name];
  }
  // stop it again: the arms that follow run what legacy runs for them (§G6-n.3: the pilot's Libero validator is not acting). hooks_left = the bundle's validators still registered (must be 0)
  async function stopBundle(name, hookNameRe) {
    const reg = regs[name]; if (!reg) return null;
    const _l = console.log; console.log = () => {}; try { await reg.stopBundle(name); } finally { console.log = _l; }
    const MV = require(path.join(ERP, 'ad_modelval.js')); let left = 0;
    for (const t of Object.keys(MV.REGISTRY || {})) for (const tm of Object.keys(MV.REGISTRY[t])) left += MV.REGISTRY[t][tm].filter(h => hookNameRe.test(String(h && h.name))).length;
    const st = reg.get(name).state; delete bundles[name]; delete regs[name];
    if (log) log(`§M3_KERNEL_BUNDLE name=${name} state=${st} hooks_left=${left}`);
    return { state: st, hooksLeft: left };
  }
  // §G6-j: the pilot's state of ONE product at one locator, so both sides start equal (§G6-SPEC State) — its m_cost rows, the cost rows the twin's cost engine reads at `today`
  // (§G6-c: model_cost.js historyByDate :140-149, cdSave :356-361, processProduct :552-568 — one WS read each, never the product's whole history) and its on-hand storage with its identity (§G6-d)
  async function adoptProduct({ query, cfg, product, client, locator, warehouse, dates }) {
    const P = `M_Product_ID=${Number(product)} AND AD_Client_ID=${Number(client)}`, Pk = `m_product_id=${Number(product)} AND ad_client_id=${Number(client)}`;
    adopt('m_cost', Pk, await query(cfg, 'QueryMCost', P));
    const t0 = Date.now(), GRP = 'PARTITION BY h.AD_Org_ID, h.M_CostType_ID, COALESCE(h.M_CostElement_ID,0), h.M_AttributeSetInstance_ID, cd.C_AcctSchema_ID';
    const pick = process.env.M3_ADOPT_BREAK === 'oldest' ? 'h.M_CostHistory_ID ASC' : 'h.M_CostHistory_ID DESC';   // falsifier: the group's OLDEST row instead of the newest
    // one pick per date a document of the scenario carries (today, and a back-date: MCostHistory.get reads the newest row at/before the DOCUMENT's DateAcct — §G6-k, S8a)
    const Hof = d => `SELECT x.id FROM (SELECT h.M_CostHistory_ID AS id, ROW_NUMBER() OVER (${GRP} ORDER BY CASE WHEN h.DateAcct < TO_DATE('${d}','YYYY-MM-DD')+1 THEN 0 ELSE 1 END, ${pick}) AS rn,`
      + ` RANK() OVER (${GRP} ORDER BY TRUNC(h.DateAcct)) AS rk FROM M_CostHistory h JOIN M_CostDetail cd ON cd.M_CostDetail_ID=h.M_CostDetail_ID`
      + ` WHERE h.M_Product_ID=${Number(product)} AND h.AD_Client_ID=${Number(client)} AND cd.Processed='Y') x WHERE x.rn=1 OR x.rk=1`;
    const ds = [...new Set([today].concat(dates || []).filter(Boolean).map(d => String(d).slice(0, 10)))];
    const H = ds.map(Hof).join(' UNION ');
    const hist = await query(cfg, 'QueryMCostHistory', `M_CostHistory_ID IN (${H})`);
    const HD = `SELECT M_CostDetail_ID FROM M_CostHistory WHERE M_CostHistory_ID IN (${H})`;
    const det = await query(cfg, 'QueryMCostDetail', `${P} AND (M_CostDetail_ID IN (${HD}) OR M_CostDetail_ID IN (SELECT Ref_CostDetail_ID FROM M_CostDetail WHERE M_CostDetail_ID IN (${HD}))`
      + ` OR Processed='N' OR M_CostDetail_ID=(SELECT MAX(M_CostDetail_ID) FROM M_CostDetail WHERE ${P} AND Processed='Y' AND DateAcct=(SELECT MAX(DateAcct) FROM M_CostDetail WHERE ${P} AND Processed='Y')))`);
    k.db.run(`DELETE FROM m_costhistory WHERE m_costdetail_id IN (SELECT m_costdetail_id FROM m_costdetail WHERE ${Pk})`);
    adopt('m_costdetail', Pk, det);
    adopt('m_costhistory', Pk, hist);
    const groups = new Set(hist.map(h => [h.AD_Org_ID, h.M_CostType_ID, h.M_CostElement_ID, h.M_AttributeSetInstance_ID].join('/'))).size;
    if (log) log(`§M3_KERNEL_ADOPT_BOUND product=${product} groups=${groups} hist=${hist.length} details=${det.length} dates=${ds.join(',')} ms=${Date.now() - t0}${pick.endsWith('ASC') ? ' BREAK=oldest' : ''}`);
    // QueryStorage reads the VIEW M_Storage (on-hand UNION reservation rows; key = m_storageonhand_uu AS m_storage_uu) — on-hand rows only, identity mapped back
    const LL = Array.isArray(locator) ? `M_Locator_ID IN (${locator.map(Number).join(',')})` : locator != null ? `M_Locator_ID=${Number(locator)}` : `M_Locator_ID IN (SELECT M_Locator_ID FROM M_Locator WHERE M_Warehouse_ID=${Number(warehouse)})`;   // one locator (the cycles) or a warehouse's (the order corpus sells from the warehouse)
    adopt('m_storageonhand', `m_product_id=${Number(product)} AND ${LL.toLowerCase()}`, await query(cfg, 'QueryStorage',
      `M_Product_ID=${Number(product)} AND ${LL} AND M_Storage_UU IN (SELECT M_StorageOnHand_UU FROM M_StorageOnHand WHERE M_Product_ID=${Number(product)} AND ${LL})`), { rename: { M_Storage_UU: 'm_storageonhand_uu' } });
  }
  // §G6-f: a partner's denormalised balance starts where its OWN documents say (the twin's MBPartner.setTotalOpenBalance, model_trade.js) — legacy's already does; no legacy value copied
  const bpOf = bp => { const b = q('SELECT totalopenbalance o, so_creditused c FROM c_bpartner WHERE c_bpartner_id=?', [bp])[0] || {}; return { open: b.o || 0, credit: b.c || 0 }; };
  function syncBP(bp) {
    const b0 = bpOf(bp), T = require(path.join(ERP, 'model_trade.js'));
    const r = commit(trx => { T.setTotalOpenBalance(trx, bp); return { ok: true }; }, 'bp sync ' + bp), b1 = bpOf(bp);
    if (log) log(`§M3_KERNEL_BP_SYNC bp=${bp} stored=${b0.open}/${b0.credit} recomputed=${b1.open}/${b1.credit} ok=${!!r.ok}`);
  }
  // §G6-n.4: an AD_Process port run on the kernel in its own transaction, as legacy runs a process. Used for 53187 (Tenant Accounting Processor): with CLIENT_ACCOUNTING = Q a completed document
  //   is posted by it, later, from committed rows - the kernel's own queued path, no engine logic here.
  function runProcess(id, params) { const AP = require(path.join(ERP, 'ad_process.js')); return commit(trx => { const r = AP.runInTrx(trx, id, { params: params || {} }); return { ok: !!(r && r.ok), error: r && r.summary }; }, 'process ' + id); }
  // the books of one document as the legacy readers print them (witness_m3_gap.js legacyFactsOf): per account sums, else 'none' (posted, no lines) / 'NO_FACT_ACCT_ROWS'; Posted=E = refused
  const HDR = { 259: ['c_order', 'c_order_id'], 318: ['c_invoice', 'c_invoice_id'], 319: ['m_inout', 'm_inout_id'], 335: ['c_payment', 'c_payment_id'], 472: ['m_matchinv', 'm_matchinv_id'], 473: ['m_matchpo', 'm_matchpo_id'], 735: ['c_allocationhdr', 'c_allocationhdr_id'],
    702: ['m_requisition', 'm_requisition_id'], 407: ['c_cash', 'c_cash_id'], 224: ['gl_journal', 'gl_journal_id'], 392: ['c_bankstatement', 'c_bankstatement_id'], 623: ['c_projectissue', 'c_projectissue_id'] };   // §G6-n: the tables legacy's own posted-without-lines check knows (witness_m3_gap.js legacyFactsOf); 323 M_Movement / 321 M_Inventory are not in it
  function readers({ fmtPostings, cents, SCHEMA, SCHEMA2 }) {
    const posted = (t, id) => { const h = HDR[t] ? q(`SELECT posted FROM ${HDR[t][0]} WHERE ${HDR[t][1]}=?`, [id])[0] : null; return h && h.posted; };
    const facts = (t, id, sc) => {
      const fa = q('SELECT account_id, amtacctdr, amtacctcr FROM fact_acct WHERE ad_table_id=? AND record_id=? AND c_acctschema_id=?', [t, id, sc]);
      const by = {}; for (const f of fa) { const a = f.account_id; by[a] = by[a] || { account_id: a, amtacctdr: 0, amtacctcr: 0 }; by[a].amtacctdr += Number(f.amtacctdr); by[a].amtacctcr += Number(f.amtacctcr); }
      if (fa.length) return fmtPostings(Object.values(by));
      return posted(t, id) === 'Y' ? 'none' : 'NO_FACT_ACCT_ROWS'; };
    const books = (t, id) => posted(t, id) === 'E' ? ['REFUSED:Posted=E', 'REFUSED:Posted=E'] : [facts(t, id, SCHEMA), facts(t, id, SCHEMA2)];
    const tax = (t, key, id) => q(`SELECT c_tax_id, taxbaseamt, taxamt FROM ${t} WHERE ${key}=?`, [id]).map(x => `${x.c_tax_id}:${cents(x.taxbaseamt)}:${cents(x.taxamt)}`).sort().join('|') || 'none';
    return { facts, books, tax };
  }
  return { k, ML, q, ootb, commit, make, act, push, runProcess, adopt, adoptCols, startBundle, stopBundle, adoptProduct, syncBP, bpOf, readers, S, sha: (() => { try { return require('child_process').execFileSync('git', ['-C', ootb, 'rev-parse', '--short', 'HEAD'], { encoding: 'utf8' }).trim(); } catch (e) { return '?'; } })() };
}
module.exports = { open };
