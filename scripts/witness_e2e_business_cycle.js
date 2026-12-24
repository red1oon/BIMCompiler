#!/usr/bin/env node
// Copyright (c) 2025-2026 Redhuan D. Oon <red1org@gmail.com>
// SPDX-License-Identifier: MIT
// ⚠ DO NOT REMOVE — prompts/ERP_BUSINESS_CYCLE_E2E.md. DISCOVERY WITNESS, not a green-run hunt.
//
// THE ONE QUESTION: can a real user drive a full business cycle end-to-end through the live iDempiere
// surface today (Sales Order -> Shipment -> Sales Invoice -> stock effect -> replenishment signal ->
// Purchase Order -> Material Receipt -> vendor invoice + three-way match), and if not, exactly WHERE
// does it break? A break IS the deliverable. This file does NOT bend the test, skip a stage, or
// substitute engine-level calls to manufacture a pass. Where a stage cannot be driven through the UI,
// that is recorded as the finding and the witness CONTINUES to the next stage from whatever state is
// legitimately reachable.
//
// REAL USER PATH ONLY (feedback_test_real_user_path_not_seams.md): the steps are scripts/erp_form.js: New, fill, Save, a tab
// through the pane, the Document Action button and its dialog, a process on its own parameter form, the invoice's Create
// Lines From. The books are read, never written, through the model layer's own reader (bundle + this session's signed ops).
//
// NON-INVENT: the keys typed below are GardenWorld's own (AD_Client_ID 11): product 130 "Plum Tree", warehouse 103 with its one
// locator 101, customer 112 "Standard", vendor 120 "Seed Farm Inc." with its one ship-to location 114, document types 122
// "MM Receipt" and 123 "AP Invoice" (those of the seed's own purchase receipt and vendor invoice). Quantities on hand and
// the replenishment levels are read from the books at run time.
//
// 2026-12-25: the page's routes this file once recorded as breaks exist now, so the stages drive them instead of repeating
// the old finding: Replenish Report (process 53267, menu) for the signal, a receipt line, and the vendor invoice made from
// the receipt by its Create Lines From button. Stage 8 used to print BLOCKED / ABSENT whatever it saw.
//
// Results: PASS, FAIL (driven, wrong outcome), ABSENT (the page has no way), BLOCKED (an earlier stage did not deliver).
// Run: BRIDGE_OOTB=<a bim-ootb checkout> node scripts/witness_e2e_business_cycle.js > <log> and READ the log. The exit code
// is the HARNESS's health; the finding is the §CYCLE lines and §E2E_CYCLE_VERDICT.
// W5_BREAK=1: the shipment is never generated; stages 2 and 4 must not pass.
'use strict';
const F = require('./erp_form.js');
const log = (m) => console.log('   ' + m), J = JSON.stringify, NAMES = ['SalesOrder', 'Shipment', 'SalesInvoice', 'StockEffect', 'ReplenishmentSignal', 'PurchaseOrder', 'MaterialReceipt', 'VendorInvoiceThreeWayMatch'];
const WH = '103', PROD = '130', VENDOR = '120', results = [];
(async () => {
  const o = await F.start({ tag: 'CYC' }), today = F.today(), id = {}, passed = (n) => (results[n] || {}).result === 'PASS';
  let seq = Date.now();   // document numbers must be numeric (c_order.documentno rule docno_numeric)
  const onHand = async () => Number((await o.sql('SELECT COALESCE(SUM(s.qtyonhand),0) AS n FROM m_storageonhand s JOIN m_locator l ON l.m_locator_id=s.m_locator_id WHERE s.m_product_id=' + PROD + ' AND l.m_warehouse_id=' + WH))[0].n);
  const doc = (table, key) => o.sql('SELECT * FROM ' + table + ' WHERE ' + table + '_id=' + key).then((r) => r[0] || {});
  // one stage: fn returns { result, detail }; needs = the stages that must have delivered
  async function stage(n, needs, fn) {
    console.log('\n═══ STAGE ' + n + ' — ' + NAMES[n - 1] + ' ═══\n'); let r; const miss = needs.filter((x) => !passed(x));
    if (miss.length) r = { result: 'BLOCKED', detail: 'stage ' + miss.join(', ') + ' did not deliver what this one starts from' };
    else try { r = await fn(); } catch (e) { r = { result: 'FAIL', detail: 'stopped at: ' + e.message.replace(/\s+/g, ' ').slice(0, 400) }; }
    results[n] = r; console.log('§CYCLE stage=' + n + ' name=' + NAMES[n - 1] + ' result=' + r.result + ' detail=' + r.detail);
  }
  const complete = async (table, tab, key, more) => { if (tab) await o.tab(tab); const a = await o.act(table, 'CO'), d = await doc(table.toLowerCase(), key); return { result: a.ok && a.shown === 'CO' && d.docstatus === 'CO' ? 'PASS' : 'FAIL', detail: table + ' ' + d.documentno + ' (id=' + key + ') Document Status shown=' + a.shown + ' stored=' + d.docstatus + (more || '') + (a.ok ? '' : ' ' + a.line) }; };
  let threw = '', stock0 = null;
  try {
    await stage(1, [], async () => {
      id.so = await o.document(143, 'C_Order', { documentno: String(seq++), c_bpartner_id: '112', dateordered: today, m_pricelist_id: '101', bill_bpartner_id: '112' });
      stock0 = await onHand();
      const c = await o.tab('Order Line'); if (String(c.linkValue) !== String(id.so)) throw new Error('the Order Line tab is bound to ' + c.linkValue + ', not to the new order ' + id.so);
      id.sol = await o.addLine('Order Line', 'C_OrderLine', { line: '10', m_product_id: PROD, qtyentered: '2', c_uom_id: '100', priceentered: '15.00', c_tax_id: '104' });
      const l = await doc('c_orderline', id.sol), r = await complete('C_Order', 'Order', id.so, ' line qty=' + l.qtyordered + ' under order ' + l.c_order_id);
      if (Number(l.qtyordered) !== 2 || String(l.c_order_id) !== String(id.so)) r.result = 'FAIL'; return r;
    });
    await stage(2, [1], async () => {
      const p = process.env.W5_BREAK ? { fills: {}, line: '§W5_BREAK not run', commit: '' } : await o.process(118, { M_Warehouse_ID: WH, C_BPartner_ID: '112' });
      const s = await o.sql('SELECT m_inout_id, documentno, docstatus, movementtype FROM m_inout WHERE c_order_id=' + id.so), l = s.length ? await o.sql('SELECT m_product_id, movementqty, c_orderline_id FROM m_inoutline WHERE m_inout_id=' + s[0].m_inout_id) : [];
      return { result: s.length === 1 && s[0].docstatus === 'CO' && l.length === 1 && Number(l[0].movementqty) === 2 ? 'PASS' : 'FAIL', detail: 'Generate Shipments ' + J(p.fills) + ' shipment=' + J(s) + ' lines=' + J(l) + ' ' + p.line.slice(0, 220) + ' ' + p.commit.slice(0, 160) };
    });
    await stage(3, [1], async () => {
      const p = await o.process(119, { C_Order_ID: String(id.so) });
      const i = await o.sql('SELECT c_invoice_id, documentno, docstatus, grandtotal, issotrx FROM c_invoice WHERE c_order_id=' + id.so), l = i.length ? await o.sql('SELECT m_product_id, qtyinvoiced, priceactual, isdescription, description FROM c_invoiceline WHERE c_invoice_id=' + i[0].c_invoice_id) : [], g = l.filter((x) => x.isdescription !== 'Y');   // InvoiceGenerate also writes a comment line naming the shipment (:createLine), as legacy
      return { result: i.length === 1 && i[0].docstatus === 'CO' && g.length === 1 && Number(g[0].qtyinvoiced) === 2 ? 'PASS' : 'FAIL', detail: 'Generate Invoices ' + J(p.fills) + ' invoice=' + J(i) + ' lines=' + J(l) + ' ' + p.line.slice(0, 220) + ' ' + p.commit.slice(0, 160) };
    });
    await stage(4, process.env.W5_BREAK ? [1] : [2], async () => { const now = await onHand(); return { result: now === stock0 - 2 ? 'PASS' : 'FAIL', detail: 'on hand product=' + PROD + ' warehouse=' + WH + ' before=' + stock0 + ' after=' + now + ' shipped=2' }; });
    await stage(5, [], async () => {
      const p = await o.process(53267, { M_Warehouse_ID: WH }); if (!p.ok) return { result: p.line === 'not run' ? 'ABSENT' : 'FAIL', detail: 'Replenish Report ' + J(p.fills) + ' ' + p.line };
      const t = await o.sql('SELECT m_product_id AS p, qtyonhand AS h, qtyreserved AS r, qtyordered AS o, level_min AS mn, level_max AS mx, qtytoorder AS q, replenishtype AS t FROM t_replenish WHERE m_warehouse_id=' + WH), sig = t.filter((x) => Number(x.q) > 0);
      // type 1 = reorder below the minimum: such a product must be signalled, one at or above it must not
      const wrong = t.filter((x) => String(x.t) === '1' && (Number(x.h) - Number(x.r) + Number(x.o) <= Number(x.mn)) !== Number(x.q) > 0);
      return { result: sig.length && !wrong.length ? 'PASS' : 'FAIL', detail: 'Replenish Report rows=' + t.length + ' to order=' + sig.length + ' against the minimum=' + wrong.length + ' ' + J(sig.slice(0, 4)) + (wrong.length ? ' wrong=' + J(wrong.slice(0, 4)) : '') };
    });
    await stage(6, [], async () => {
      id.po = await o.document(181, 'C_Order', { documentno: String(seq++), c_bpartner_id: VENDOR, dateordered: today, m_pricelist_id: '102', bill_bpartner_id: VENDOR });
      const c = await o.tab('PO Line'); if (String(c.linkValue) !== String(id.po)) throw new Error('the PO Line tab is bound to ' + c.linkValue + ', not to the new order ' + id.po);
      id.pol = await o.addLine('PO Line', 'C_OrderLine', { line: '10', m_product_id: PROD, qtyentered: '5', c_uom_id: '100', priceentered: '9.00', c_tax_id: '104' });
      return complete('C_Order', { table: 'C_Order' }, id.po);
    });
    await stage(7, [6], async () => {
      const before = await onHand(); await o.open(184); await o.newRecord(); const f = await o.fields(), miss = ['m_warehouse_id', 'c_bpartner_id'].filter((c) => f.indexOf(c) < 0);
      if (miss.length) return { result: 'ABSENT', detail: 'the receipt form has no ' + miss.join(', ') + ' (both mandatory on M_InOut)' };
      id.rc = await o.document(184, 'M_InOut', { documentno: String(seq++), movementdate: today, c_doctype_id: '122', c_bpartner_id: VENDOR, c_bpartner_location_id: '114', m_warehouse_id: WH, c_order_id: String(id.po) });
      id.rcl = await o.addLine('Receipt Line', 'M_InOutLine', { c_orderline_id: String(id.pol), m_locator_id: '101' });
      const r = await complete('M_InOut', { table: 'M_InOut' }, id.rc), after = await onHand(); if (after !== before + 5) r.result = 'FAIL'; r.detail += ' on hand ' + before + ' -> ' + after + ' (received 5)'; return r;
    });
    await stage(8, [7], async () => {
      id.vi = await o.document(183, 'C_Invoice', { documentno: String(seq++), dateinvoiced: today, c_doctypetarget_id: '123', c_bpartner_id: VENDOR, c_bpartner_location_id: '114', m_pricelist_id: '102' });
      const cf = await o.createLinesFrom('M_InOut_ID', id.rc, [id.rcl]); if (cf.picked !== 1) throw new Error('Create Lines From lists ' + J(cf.listed) + ', not the receipt line ' + id.rcl);
      const r = await complete('C_Invoice', null, id.vi), po = await o.sql('SELECT qty, m_inoutline_id FROM m_matchpo WHERE c_orderline_id=' + id.pol + ' AND m_inoutline_id=' + id.rcl), inv = await o.sql('SELECT qty, m_inoutline_id FROM m_matchinv WHERE m_inoutline_id=' + id.rcl);
      if (!po.length || inv.length !== 1 || Number(inv[0].qty) !== 5) r.result = 'FAIL';
      // the sales generator must not offer a purchase order (its parameter's own validation rule: IsSOTrx='Y')
      await o.fromMenu(119, 'P');
      const offered = await o.page.$$eval('[data-proc-param="C_Order_ID"] option', (e) => e.map((x) => x.value)), leak = offered.indexOf(String(id.po)) >= 0; if (leak) r.result = 'FAIL';
      r.detail += ' M_MatchPO=' + J(po) + ' M_MatchInv=' + J(inv) + ' the purchase order offered by Generate Invoices=' + (offered.filter(Boolean).length ? leak + ' of ' + offered.filter(Boolean).length : 'not judged, the list is empty'); return r;
    });
  } catch (e) { threw = e.stack; console.log('🔴 HARNESS THREW: ' + threw); } finally { await o.close(); }
  console.log('\n═══ SUMMARY ═══\n'); results.forEach((r, n) => console.log('   Stage ' + n + ' (' + NAMES[n - 1] + '): ' + r.result));
  const n = (x) => results.filter((r) => r && r.result === x).length;
  console.log('\n§E2E_CYCLE_VERDICT ' + (threw ? 'INCONCLUSIVE' : n('FAIL') || n('ABSENT') ? 'BREAKS' : n('PASS') === 8 ? 'PASS' : 'INCONCLUSIVE') + ' ' + n('PASS') + ' of 8 stages (fail=' + n('FAIL') + ' absent=' + n('ABSENT') + ' blocked=' + n('BLOCKED') + ') pageerrors=' + o.errs.length + (o.errs.length ? ' ' + J(o.errs.slice(0, 2)) : ''));
  process.exit(threw ? 1 : 0);
})().catch((e) => { console.log('§E2E_CYCLE_VERDICT INCONCLUSIVE harness: ' + e.stack); process.exit(1); });
