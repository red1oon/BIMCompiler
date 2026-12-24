#!/usr/bin/env node
// Copyright (c) 2025-2026 Redhuan D. Oon <red1org@gmail.com>
// SPDX-License-Identifier: MIT
// ⚠ DO NOT REMOVE — prompts/ERP_BUSINESS_CYCLE_E2E.md §Fix (2026-07-20). THIS IS A REGRESSION WITNESS for
// the Sales Order child-tab parent-binding bug: after New+Save, the Order Line tab was locking onto a
// STALE pre-existing order (C_Order_ID=108) instead of the order just created. Root cause: the
// overlay:committed CRUD_CREATE handler in erp/idempiere.html folded the new row into _records but never
// updated _recIdx/_selByLevel — master-detail child tabs filter by _selByLevel[level-1] (renderActiveTab
// ~line 1723), so it stayed pinned to whatever record was current at window open. Fix: capture the new
// row's synthetic pk from _overlayListTip's listTip() `created` fold (NOT the overlay:committed event's
// `id` field — verified buildOp() in crud_overlay.js never sets base.id for a CRUD_CREATE, so that field
// is always null) and thread it through _setSel(ct) so _selByLevel updates to the REAL new record.
// Scope: THIS bug only — not the DocAction/CO or procure-to-pay gaps tracked elsewhere in
// ERP_BUSINESS_CYCLE_E2E.md. Run: BRIDGE_OOTB=<a bim-ootb checkout> node scripts/witness_so_child_bind.js > <log>,
// then READ the log before any conclusion (Log Mandate). Real clicks only: the steps are scripts/erp_form.js.
// W5_BREAK=1 moves the form to another order before the child tab is opened: the verdict must turn FAIL.
'use strict';
const F = require('./erp_form.js'), log = (m) => console.log('   ' + m);
(async () => {
  const o = await F.start({ tag: 'W' }), doc = String(Date.now()), today = new Date().toISOString().slice(0, 10), rows = [];   // the number must be numeric (c_order.documentno rule docno_numeric)
  const claim = (id, ok, name, d) => { rows.push(ok); console.log('   ' + (ok ? '🟢' : '🔴') + ' ' + id + ' ' + name + ' — ' + d); };
  let threw = '';
  try {
    await o.open(143); const n0 = o.lines.length, before = (await o.sql('SELECT c_order_id AS i FROM c_order')).map((r) => String(r.i));
    await o.newRecord(); await o.fillAll({ documentno: doc, c_bpartner_id: '112', dateordered: today, m_pricelist_id: '101', bill_bpartner_id: '112' });
    const s = await o.save('C_Order'); if (!s.committed) throw new Error('the order did not save: ' + s.reason);
    // ground truth = the order that carries the typed number in the books, not what the page says about itself
    const own = (await o.sql("SELECT c_order_id AS i FROM c_order WHERE documentno='" + doc + "'")).map((r) => String(r.i)), id = own[0];
    const sel = await o.line(/§CRUD-CREATE-SEL table=c_order /, n0, 5000), selPk = (/ sel=(-?\d+)/.exec(sel || '') || [])[1];
    claim('B1', own.length === 1 && before.indexOf(id) < 0 && String(s.id) === id && s.documentno === doc && selPk === id, 'after Save the form stands on the order just created', 'books=' + JSON.stringify(own) + ' form=' + s.id + ' number shown=' + s.documentno + ' ' + (sel || 'no §CRUD-CREATE-SEL line'));
    if (process.env.W5_BREAK) { await o.page.click('#idmp-breadcrumb [data-nav="prev"]:not([disabled]), #idmp-breadcrumb [data-nav="first"]:not([disabled])'); await o.wait(1200); log('§W5_BREAK the form moved to record ' + ((await o.snap()) || {}).currentKey); }
    const n1 = o.lines.length, c = await o.tab('Order Line'), md = await o.line(/§IDEMPIERE-MD tab=Order Line/, n1, 5000);
    const filter = (/filter=C_Order_ID=(-?\d+)/.exec(md || '') || [])[1];
    claim('B2', String(c.linkValue) === id && filter === id && c.rows.every((r) => String(r.link) === id), 'the Order Line tab is bound to the NEW order, not to a stale one', 'link=' + c.linkValue + ' filter=' + filter + ' rows=' + c.rows.length + ' new order=' + id);
    // the binding is what a line is written under: one typed line must carry the new order's key
    await o.newRecord(); await o.fillAll({ m_product_id: '130', qtyentered: '2' }); const l = await o.save('C_OrderLine'); if (!l.committed) throw new Error('the line did not save: ' + l.reason);
    const w = (await o.sql('SELECT c_order_id AS o, m_product_id AS p, qtyordered AS q FROM c_orderline WHERE c_orderline_id=' + l.id))[0] || {};
    claim('B3', String(w.o) === id && Number(w.p) === 130, 'a line typed there is written under the new order', JSON.stringify(w));
  } catch (e) { threw = e.message; console.log('🔴 THREW: ' + threw); } finally { await o.close(); }
  const fail = rows.filter((x) => !x).length;
  console.log('\n§SO_CHILD_BIND_VERDICT ' + (fail ? 'FAIL' : threw || rows.length < 3 ? 'INCONCLUSIVE' : 'PASS') + ' ' + (rows.length - fail) + ' of ' + rows.length + ' judged (3 claims)' + (threw ? ' stopped at: ' + threw.split('\n')[0] : ''));
  process.exit(fail || threw ? 1 : 0);
})().catch((e) => { console.log('§SO_CHILD_BIND_VERDICT INCONCLUSIVE harness: ' + e.stack); process.exit(2); });
