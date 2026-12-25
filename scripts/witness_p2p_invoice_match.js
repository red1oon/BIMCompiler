#!/usr/bin/env node
// Copyright (c) 2025-2026 Redhuan D. Oon <red1org@gmail.com>
// SPDX-License-Identifier: MIT
// ⚠ DO NOT REMOVE — prompts/ERP_P2P_INVOICE_MATCH.md. DISCOVERY/PROOF WITNESS for the fixes landed there
// (§Fix 1/2/3/5): Material Receipt (Stage 7) unblocked via manual header+line entry against a real PO,
// M_MatchPO emitted on Receipt Complete; Vendor Invoice (Stage 8) unblocked the same way, M_MatchInv
// emitted on Invoice Complete; the shared M_InOutLine_ID linkage between the two IS the three-way match.
// A break is a real finding, not a script bug — read the log, don't assume PASS from exit code.
//
// REAL USER PATH ONLY: the steps are scripts/erp_form.js (New, fill, Save, tab, Create Lines From, Document Action). The
// match records are read through the model layer's own reader (bundle + this session's signed ops), read-only.
//
// Run: BRIDGE_OOTB=<a bim-ootb checkout> node scripts/witness_p2p_invoice_match.js > <log>
// W5_BREAK=1: the invoice line is typed by hand instead of made from the receipt; Stage 4 must turn FAIL.
'use strict';
const F = require('./erp_form.js');
function log(m) { console.log('   ' + m); }
var stageResults = [];
function cycleLine(n, name, driven, result, detail) {
  var l = '§P2P stage=' + n + ' name=' + name + ' driven=' + driven + ' result=' + result + ' detail=' + detail;
  console.log(l);
  stageResults.push({ n: n, name: name, driven: driven, result: result, detail: detail });
  return l;
}
function verdict(ok, label, detail) { console.log('   ' + (ok ? '🟢' : '🔴') + ' ' + label + (detail ? ' — ' + detail : '')); }

(async function () {
  var harnessThrew = false, o = await F.start({ tag: 'P2P' }), page = o.page;
  var today = F.today(), newPoId = null, newRcptId = null, newInvId = null, rcptLineId = null, stage = {};

  try {
    // ════════════════════════════════════════════════════════════════════
    // STAGE 1 — Purchase Order (source doc for the whole match chain), window 181. Same recipe as
    // witness_e2e_business_cycle.js's own Stage 6.
    // ════════════════════════════════════════════════════════════════════
    console.log('\n═══ STAGE 1 — Purchase Order (source doc) ═══\n');
    var uniqPoDoc = String(Date.now());
    try {
      newPoId = await o.document(181, 'C_Order', { documentno: uniqPoDoc, c_bpartner_id: '120', dateordered: today, m_pricelist_id: '102', bill_bpartner_id: '120' });
      await o.addLine('PO Line', 'C_OrderLine', { line: '10', m_product_id: '130', qtyentered: '5', c_uom_id: '100', priceentered: '9.00', c_tax_id: '104' });
      await o.tab({ table: 'C_Order' });
      var co1 = await o.act('C_Order', 'CO'); stage[1] = co1.ok && co1.shown === 'CO';
      verdict(stage[1], 'Stage1: PO reaches CO', 'Document Status shown=' + co1.shown);
      cycleLine(1, 'PurchaseOrder', 'UI', stage[1] ? 'PASS' : 'FAIL', 'PO id=' + newPoId + ' Document Status shown=' + co1.shown + ' ' + co1.line);
    } catch (e) {
      log('🔴 Stage1 threw: ' + e.message);
      cycleLine(1, 'PurchaseOrder', 'UI', 'FAIL', 'exception: ' + e.message.replace(/\n/g, ' '));
    }

    // ════════════════════════════════════════════════════════════════════
    // STAGE 2 — Material Receipt against the PO (ERP_P2P_INVOICE_MATCH.md §Fix 1: m_warehouse_id/
    // c_bpartner_id/c_order_id header fields; §Fix 2: movementtype/issotrx derived from the window).
    // ════════════════════════════════════════════════════════════════════
    console.log('\n═══ STAGE 2 — Material Receipt (header + line against the PO) ═══\n');
    var uniqRcptDoc = String(Date.now() + 1);
    try {
      if (!stage[1]) throw new Error('INCONCLUSIVE no completed purchase order to receive against');
      await o.open(184); await o.newRecord();
      var rcptFields = await o.fields();
      log('§P2P-FORM m_inout header fields shown: ' + rcptFields.join(','));
      var hasWh = rcptFields.indexOf('m_warehouse_id') >= 0, hasBp = rcptFields.indexOf('c_bpartner_id') >= 0, hasPo = rcptFields.indexOf('c_order_id') >= 0;
      verdict(hasWh && hasBp && hasPo, 'Stage2: Material Receipt New form now exposes warehouse+vendor+PO (§Fix 1)', 'fields=' + rcptFields.join(','));
      // STALE-WITNESS FIX 2026-09-04 (§E4.7): bim-ootb #1636's whole-row §PARITY-MANDATORY check now
      // enforces the AD's OWN mandatory set on create, and this save was rejected on exactly two columns:
      //   §CRUD validate key=m_inout verb=create REJECT errors=[c_doctype_id required, c_bpartner_location_id required]
      // Queried the seed: on M_InOut both are IsMandatory='Y', IsDisplayed='Y' (tabs 257/296) and NEITHER
      // carries an AD_Column or AD_Field DefaultValue — a real iDempiere user picks both on the form, and
      // real iDempiere additionally defaults the location via CalloutInOut.bpartner (not yet in our 6-atom
      // callout registry; one of the 139 named-deferred). Values EXTRACTED from the seed, not chosen:
      //   c_doctype_id 122 = "MM Receipt" (DocBaseType MMR, IsSOTrx N) — the same doctype the seed's own
      //     purchase receipt M_InOut 105 carries.
      //   c_bpartner_location_id 114 = bpartner 120's only C_BPartner_Location ("Small Village").
      newRcptId = await o.document(184, 'M_InOut', { documentno: uniqRcptDoc, movementdate: today, c_doctype_id: '122', m_warehouse_id: '103', c_bpartner_id: '120', c_bpartner_location_id: '114', c_order_id: String(newPoId) });
      await o.tab('Receipt Line'); await o.newRecord();
      log('§P2P-FORM m_inoutline fields shown: ' + (await o.fields()).join(','));
      // The FINDING this block used to carry — "populateRefs reads the RAW bundle only, so a freshly
      // created parent can never be offered" — is FIXED (prompts/ERP_FK_PICKER_SIDECAR.md §FKFOLD): the
      // picker now queries the tip-folded row set. Measured on this very run:
      //   §VALRULE col=c_orderline_id vr=203 "C_OrderLine of Order" before=117 after=1 offered=1
      //            verdict=applied ctx={"C_Order_ID":-1}          (it was offered=0)
      // So the old sidestep — anchoring on SEED PO line 108 of order 104 — is now not merely unnecessary,
      // it is WRONG: AD_Val_Rule 203 correctly restricts the picker to lines of the order being received
      // against, and line 108 belongs to a different order. Take whatever the picker OFFERS instead of a
      // hardcoded id — that is what a user can actually pick, and it keeps the chain on Stage 1's own PO.
      var offered = await o.offered('c_orderline_id');
      log('§P2P-PICKER c_orderline_id offered=' + JSON.stringify(offered));
      if (!offered.length) throw new Error('c_orderline_id picker offered NOTHING for the fresh PO — the §FKFOLD fold did not reach it');
      var poLineId = offered[0];
      // the order line's callout fills product, unit and the open quantity; the user corrects the quantity to 2 of 5.
      // m_locator_id 101 = warehouse 103's only locator: a line without one moves no stock (prompts/ERP_STOCK_EFFECT.md §E4.3).
      await o.fillAll({ c_orderline_id: String(poLineId), line: '10', qtyentered: '2', m_locator_id: '101' });
      var p2b = await o.save('M_InOutLine');
      if (!p2b.committed) throw new Error('m_inoutline create did not persist: ' + p2b.reason);
      rcptLineId = p2b.id;
      log('§P2P-STATE receipt line ' + JSON.stringify(await o.sql('SELECT m_inout_id, c_orderline_id, m_product_id, movementqty, m_locator_id FROM m_inoutline WHERE m_inoutline_id=' + rcptLineId)));
      await o.tab({ table: 'M_InOut' });
      var co2 = await o.act('M_InOut', 'CO'); stage[2] = co2.ok && co2.shown === 'CO';
      verdict(stage[2], 'Stage2: Material Receipt reaches CO through the real UI', 'Document Status shown=' + co2.shown);
      cycleLine(2, 'MaterialReceipt', 'UI', stage[2] ? 'PASS' : 'FAIL', 'm_inout id=' + newRcptId + ' Document Status shown=' + co2.shown + ' ' + co2.line);
    } catch (e) {
      log('🔴 Stage2 threw: ' + e.message);
      cycleLine(2, 'MaterialReceipt', 'UI', /^INCONCLUSIVE/.test(e.message) ? 'INCONCLUSIVE' : 'FAIL', 'exception: ' + e.message.replace(/\n/g, ' '));
    }

    // ════════════════════════════════════════════════════════════════════
    // STAGE 3 — Vendor Invoice against the same PO (§Fix 1: "create" verb + c_bpartner_id/c_order_id;
    // §Fix 2: issotrxFromWindow derivation).
    // ════════════════════════════════════════════════════════════════════
    console.log('\n═══ STAGE 3 — Vendor Invoice (header + line against the PO) ═══\n');
    var uniqInvDoc = String(Date.now() + 2);
    try {
      if (!stage[2]) throw new Error('INCONCLUSIVE no completed receipt to invoice');
      // STALE-WITNESS FIX 2026-09-04 (§E4.7) — the same #1636 whole-row mandatory check as Stage 2.
      // c_invoice's own required set (measured: §PARITY-MANDATORY key=c_invoice verb=create) includes
      // c_doctypetarget_id, c_bpartner_location_id and m_pricelist_id, none of which carry a default.
      // Values EXTRACTED from the seed's OWN vendor invoice for this very vendor (C_Invoice 105,
      // C_BPartner 120): c_doctypetarget_id=123, c_bpartner_location_id=114, m_pricelist_id=102.
      newInvId = await o.document(183, 'C_Invoice', { documentno: uniqInvDoc, dateinvoiced: today, c_doctypetarget_id: '123', c_bpartner_id: '120', c_bpartner_location_id: '114', m_pricelist_id: '102' });
      verdict(true, 'Stage3: Vendor Invoice "New" mounts a real form and saves', 'c_invoice id=' + newInvId);
      // THE INVOICE LINE IS MADE BY THE PROCESS, NOT BY TYPING (prompts/ERP_P2P_INVOICE_MATCH.md §Fix 2026-09-04b): AD_Field
      // locks C_InvoiceLine.M_InOutLine_ID, only CreateFromInvoice sets it. The user presses the invoice's own Create Lines
      // From button (Info Window 200024), picks the receipt, ticks its line, OK.
      if (process.env.W5_BREAK) { await o.tab('Invoice Line'); await o.newRecord(); await o.fillAll({ m_product_id: '130', qtyentered: '2', priceentered: '9.00', c_tax_id: '104' }); await o.save('C_InvoiceLine'); await o.tab({ table: 'C_Invoice' }); }
      else { var cf = await o.createLinesFrom('M_InOut_ID', newRcptId, [rcptLineId]); if (cf.picked !== 1) throw new Error('the Info Window lists ' + JSON.stringify(cf.listed) + ' for receipt ' + newRcptId + ', not its line ' + rcptLineId); }
      var il = await o.sql('SELECT c_invoiceline_id, m_inoutline_id, c_orderline_id, m_product_id, qtyinvoiced, priceactual FROM c_invoiceline WHERE c_invoice_id=' + newInvId);
      log('§P2P-STATE invoice lines ' + JSON.stringify(il));
      if (!il.length) throw new Error('no invoice line was written');
      var co3 = await o.act('C_Invoice', 'CO'); stage[3] = co3.ok && co3.shown === 'CO';
      verdict(stage[3], 'Stage3: Vendor Invoice reaches CO through the real UI', 'Document Status shown=' + co3.shown);
      cycleLine(3, 'VendorInvoice', 'UI', stage[3] ? 'PASS' : 'FAIL', 'c_invoice id=' + newInvId + ' lines=' + il.length + ' Document Status shown=' + co3.shown + ' ' + co3.line);
    } catch (e) {
      log('🔴 Stage3 threw: ' + e.message);
      cycleLine(3, 'VendorInvoice', 'UI', /^INCONCLUSIVE/.test(e.message) ? 'INCONCLUSIVE' : 'FAIL', 'exception: ' + e.message.replace(/\n/g, ' '));
    }

    // ════════════════════════════════════════════════════════════════════
    // STAGE 4 — Three-way match observation: do M_MatchPO and M_MatchInv both exist, and do they share
    // the same M_InOutLine_ID (the real invariant MMatchPO.java enforces at beforeSave)?
    // ════════════════════════════════════════════════════════════════════
    console.log('\n═══ STAGE 4 — Three-way match linkage ═══\n');
    try {
      var mpo = stage[2] ? await o.sql('SELECT m_matchpo_id, c_orderline_id, m_inoutline_id, c_invoiceline_id, qty FROM m_matchpo WHERE m_inoutline_id=' + rcptLineId) : [];
      var minv = stage[3] ? await o.sql('SELECT i.m_matchinv_id, i.m_inoutline_id, i.c_invoiceline_id, i.qty FROM m_matchinv i JOIN c_invoiceline l ON l.c_invoiceline_id=i.c_invoiceline_id WHERE l.c_invoice_id=' + newInvId) : [];
      log('§P2P-MATCH M_MatchPO rows=' + JSON.stringify(mpo)); log('§P2P-MATCH M_MatchInv rows=' + JSON.stringify(minv));
      var qty = function (r) { return r.reduce(function (a, x) { return a + Number(x.qty); }, 0); }, res = 'INCONCLUSIVE';
      if (stage[2] && stage[3]) {
        var a4 = mpo.length > 0, b4 = minv.length > 0, c4 = a4 && b4 && minv.every(function (i) { return String(i.m_inoutline_id) === String(rcptLineId); }) && qty(minv) === 2;
        verdict(a4, 'Stage4a: M_MatchPO written on Receipt Complete', 'count=' + mpo.length);
        verdict(b4, 'Stage4b: M_MatchInv written on Invoice Complete', 'count=' + minv.length);
        verdict(c4, 'Stage4c: M_MatchPO and M_MatchInv share the same M_InOutLine_ID (three-way match invariant), quantity 2', 'receipt line=' + rcptLineId + ' invoiced quantity matched=' + qty(minv));
        res = a4 && b4 && c4 ? 'PASS' : 'FAIL';
      }
      cycleLine(4, 'ThreeWayMatch', 'observed', res, 'm_matchpo=' + JSON.stringify(mpo) + ' m_matchinv=' + JSON.stringify(minv));
    } catch (e) {
      log('🔴 Stage4 threw: ' + e.message);
      cycleLine(4, 'ThreeWayMatch', 'observed', 'FAIL', 'exception: ' + e.message.replace(/\n/g, ' '));
    }

  } catch (e) {
    harnessThrew = true;
    console.log('🔴 HARNESS THREW (outside per-stage try/catch): ' + e.message + '\n' + (e.stack || '').split('\n').slice(1, 8).join('\n'));
  } finally {
    await o.close();
  }

  console.log('\n═══ SUMMARY ═══\n');
  stageResults.forEach(function (s) { console.log('  stage ' + s.n + ' (' + s.name + '): ' + s.result); });
  var n = function (r) { return stageResults.filter(function (s) { return s.result === r; }).length; };
  console.log('\n§P2P_INVOICE_MATCH_VERDICT ' + (n('FAIL') ? 'FAIL' : harnessThrew || n('PASS') < 4 ? 'INCONCLUSIVE' : 'PASS') + ' ' + n('PASS') + ' of 4 stages');
  console.log('\nHarness completed to the end: ' + !harnessThrew + ' (exit code reflects HARNESS health only, not stage verdicts — read the §P2P lines above)');
  process.exit(harnessThrew ? 1 : 0);
})().catch(function (e) { console.log('🔴 THREW (top-level) ' + e.message + '\n' + (e.stack || '').split('\n').slice(1, 8).join('\n')); process.exit(1); });
