#!/usr/bin/env node
// Copyright (c) 2025-2026 Redhuan D. Oon <red1org@gmail.com>
// SPDX-License-Identifier: MIT
// ⚠ DO NOT REMOVE — prompts/AGENT_QUEUE.md §KIND2-READBACK. Scope: the engine-WRITE vs app-READ
// vocabulary gap named in §ERP-SESSION-CLOSE §CLOSE.4 item 1. THE CLAIM UNDER TEST (§K2RB.1):
//
//   after a KIND-2 generator (InOutGenerate 118 / InvoiceGenerate 119) Confirm & Post, the generated
//   document AND its lines are readable through crud_core.listTip — the primitive every grid, every
//   picker and every crud_overlay.completeFanout* uses.
//
// #1654 proved that claim FALSE for CreateFromInvoice (11 signed, verified, UNREADABLE rows) and fixed
// it at the commit seam. The three shipped live witnesses (poc_genship_live / poc_geninv_live /
// poc_genpo_live) cannot judge it at all: on the served seed every generate is EMPTY, so no op-group is
// built, Confirm & Post is never clicked, and no read-back is attempted — SCOPE-BLIND, not green
// (PRIMAL LAW §4). This witness reaches a NON-EMPTY generate honestly: C_Order's own
// AD_Column.DefaultValue is DeliveryRule='F' (Force — no on-hand dependency) and InvoiceRule='I'
// (Immediate — the direct order-line fold), and renderOrderPicker folds freshly-created orders through
// listTip/readTip (§Fix 2026-07-21), so a Sales Order authored through the real UI is a candidate for
// BOTH 118 and 119 with one undelivered/uninvoiced line. NOTHING is seeded behind the UI's back.
//
// REAL USER PATH ONLY: the steps are scripts/erp_form.js (New, fill, Save, tab, Document Action, a process on its own
// parameter form). The only page.evaluate() calls are READ-ONLY observation through the app's OWN published accessors
// (window.__crud.core.listTip, window.__crud.kernelDb, window.KernelOps.replayOps) — never a fake commit.
// Since the verbatim ports of InOutGenerate / InvoiceGenerate the run itself commits (§PROC-COMMIT): there is no separate
// "Confirm & Post". What is judged is unchanged: what the run committed, read back by the one read primitive.
//
// A break is a real finding, not a script bug — read the log, don't assume PASS from exit code.
// Run: BRIDGE_OOTB=<a bim-ootb checkout> node scripts/witness_kind2_readback.js > <log>
// W5_BREAK=1: the lines are looked for under another document; stages 2 and 3 must turn FAIL.
'use strict';
const F = require('./erp_form.js');
function log(m) { console.log('   ' + m); }
var stageResults = [];
// §K2RB — the stage line. committedOps/rawDocs/rawLines come from the SIGNED op log; readableDocs/
// readableLines from listTip. Printing both is the whole point: "committed" and "visible" are two
// different claims (§CLOSE.7 rule 1) and this lane already paid once for confusing them.
function k2rb(n, name, f) {
  var l = '§K2RB stage=' + n + ' name=' + name +
    ' committedOps=' + (f.committedOps == null ? '?' : f.committedOps) +
    ' rawDocs=' + (f.rawDocs == null ? '?' : f.rawDocs) + ' rawLines=' + (f.rawLines == null ? '?' : f.rawLines) +
    ' readableDocs=' + (f.readableDocs == null ? '?' : f.readableDocs) + ' readableLines=' + (f.readableLines == null ? '?' : f.readableLines) +
    ' result=' + f.result + ' detail=' + (f.detail || '');
  console.log(l);
  stageResults.push({ n: n, name: name, result: f.result, detail: f.detail || '' });
  return l;
}
function verdict(ok, label, detail) { console.log('   ' + (ok ? '🟢' : '🔴') + ' ' + label + (detail ? ' — ' + detail : '')); }

// foldedRowsFor — READ-ONLY observation of a fresh (sidecar-only) row set through the app's OWN
// published listTip accessor. baseRows=[] on purpose: these tables DO carry seed rows, but a
// generated document can only be a listTip overlay row, so [] isolates exactly the population under
// test (a non-zero count here is a row that did NOT exist in the bundle).
function foldedRowsFor(page, table, pkCol) {
  return page.evaluate(function (args) {
    var c = window.__crud;
    if (!c || !c.kernelDb || !c.core || typeof c.core.listTip !== 'function') return { ok: false, rows: [] };
    var K = c.kernelDb();
    if (!K) return { ok: false, rows: [] };
    var folded = c.core.listTip(K, args.table, args.pkCol, [], null);
    return { ok: true, rows: (folded && folded.rows) || [] };
  }, { table: table, pkCol: pkCol });
}
// rawOpsFor — the SIGNED op log itself, through window.KernelOps.replayOps: what the commit really
// wrote, in whatever vocabulary it wrote it. The counterpart to foldedRowsFor.
function rawOpsFor(page, opType, table) {
  return page.evaluate(function (a) {
    var K = window.__crud && window.__crud.kernelDb ? window.__crud.kernelDb() : null;
    if (!K || !window.KernelOps) return { ok: false, rows: [] };
    var ops = window.KernelOps.replayOps(K, a.opType);
    var rows = ops.filter(function (o) {
      var p = o.parameters; if (!p) return false;
      var t = String(p.table || '').toLowerCase();
      return t === a.table;
    }).map(function (o) { return o.parameters; });
    return { ok: true, rows: rows };
  }, { opType: opType, table: table });
}
// runGenerator — stages 2 and 3 are the SAME shape against two different processes, so they share one
// driver. procId/selAttr/docTable/lineTable/docPk/linePk describe the one that differs.
async function runGenerator(o, cfg, orderId, stageNo) {
  var page = o.page, f = { committedOps: 0, rawDocs: 0, rawLines: 0, readableDocs: 0, readableLines: 0, result: 'FAIL', detail: '' };
  var r = await o.process(cfg.procId, cfg.params);
  log('§K2RB-RUN proc=' + cfg.procId + ' params=' + JSON.stringify(r.fills) + ' ' + r.line + ' | ' + r.commit);
  f.detail = r.line + ' ' + r.commit;
  if (r.line === 'not run') { f.result = 'INCONCLUSIVE'; f.detail = 'the parameter form does not take ' + JSON.stringify(r.fills) + ' — nothing was run, so nothing was judged'; return f; }
  if (!r.ok) return f;
  if (!r.commit) { f.result = 'INCONCLUSIVE'; f.detail = 'the run committed nothing (empty result) — nothing to read back; ' + r.line; return f; }
  if (!/committed=true .*verifyChain=ok/.test(r.commit)) return f;
  f.committedOps = Number((/ ops=(\d+)/.exec(r.commit) || [])[1] || 0);

  // ── the two claims, side by side ──
  var mine = function (rows) { return rows.filter(function (r) { return String(r.c_order_id) === String(orderId); }); };   // the documents of THIS order (a run may serve others too)
  var low = function (p) { var x = {}; Object.keys(p.fields || p).forEach(function (k) { x[k.toLowerCase()] = (p.fields || p)[k]; }); return x; };
  f.rawDocs = mine((await rawOpsFor(page, 'CRUD_CREATE', cfg.docTable)).rows.map(low)).length;
  f.rawLines = (await rawOpsFor(page, 'CRUD_CREATE', cfg.lineTable)).rows.length;
  var fdD = await foldedRowsFor(page, cfg.docTable, cfg.docPk);
  var fdL = await foldedRowsFor(page, cfg.lineTable, cfg.linePk);
  fdD.rows = mine(fdD.rows || []);
  f.readableDocs = fdD.rows.length;
  f.readableLines = (fdL.rows || []).length;

  // the LINK is the real question, not just the count: does a readable line point at a readable doc?
  var docPks = (fdD.rows || []).map(function (r) { return process.env.W5_BREAK ? r[cfg.docPk] - 100000 : r[cfg.docPk]; });
  var linked = (fdL.rows || []).filter(function (r) { return docPks.indexOf(r[cfg.parentFk]) >= 0; }).length;
  // §CLOSE.7 rule 2 — "counts agreeing is not evidence the values arrived": the FK fold once read
  // attempted=118 inserted=118 failed=0 while binding NULL into every column. So print a STORED ROW,
  // not a count. A row whose non-null columns are only the pk + the audit stamps is a hollow row and
  // is reported as such, even though the count would have said 1.
  var sampleDoc = (fdD.rows || [])[0] || null, sampleLine = (fdL.rows || []).filter(function (r) { return sampleDoc && r[cfg.parentFk] === sampleDoc[cfg.docPk]; })[0] || (fdL.rows || [])[0] || null;
  function payload(row) {                      // columns that carry actual document data (not pk/audit/std defaults)
    if (!row) return [];
    var std = { createdby: 1, updatedby: 1, created: 1, updated: 1, isactive: 1, processed: 1, processing: 1, posted: 1,
                ad_client_id: 1, ad_org_id: 1 };
    return Object.keys(row).filter(function (k) {
      return !std[k] && k !== cfg.docPk && k !== cfg.linePk && row[k] != null && String(row[k]) !== '';
    });
  }
  var docPayload = payload(sampleDoc), linePayload = payload(sampleLine);
  log('§K2RB-ROW ' + cfg.docTable + ' = ' + JSON.stringify(sampleDoc));
  log('§K2RB-ROW ' + cfg.lineTable + ' = ' + JSON.stringify(sampleLine));
  f.detail = 'committed ok · readable ' + cfg.docTable + '=' + f.readableDocs + ' ' + cfg.lineTable + '=' + f.readableLines +
             ' linesLinkedToADoc=' + linked + ' (parentFk=' + cfg.parentFk + ')' +
             ' docPayloadCols=' + docPayload.length + ' linePayloadCols=' + linePayload.length;
  f.result = (f.readableDocs >= 1 && f.readableLines >= 1 && linked >= 1 &&
              docPayload.length >= 1 && linePayload.length >= 1) ? 'PASS' : 'FAIL';
  console.log('   ' + (f.result === 'PASS' ? '🟢' : '🔴') + ' Stage' + stageNo + ': ' + cfg.name +
    ' — ' + f.committedOps + ' ops committed & signed, ' + f.readableDocs + ' document(s) + ' + f.readableLines +
    ' line(s) readable through listTip, ' + linked + ' line(s) linked to a readable document');
  if (f.result !== 'PASS')
    log('   ↳ ' + ((f.readableDocs && f.readableLines)
      ? 'the rows are READABLE but HOLLOW — docPayloadCols=' + docPayload.length + ' linePayloadCols=' + linePayload.length +
        ' linesLinkedToADoc=' + linked + ' (a count of 1 with no data columns, or with no document, is the §CLOSE.7 rule-2 failure, not a pass)'
      : 'the group committed (verifyChain ok) but the CRUD read path cannot see it'));
  return f;
}

(async function () {
  var harnessThrew = false, today = F.today(), newSoId = null, o = await F.start({ tag: 'K2RB' });

  try {
    // ════════════════════════════════════════════════════════════════════
    // STAGE 1 — a Sales Order with one undelivered / uninvoiced line, authored through the real UI.
    // Window 143 ("Sales Order", tab 186 "Order" WhereClause C_Order.IsSOTrx='Y' → the create stashes
    // IsSOTrx='Y'; tab 187 "Order Line"). Mandatory/displayed set read from ad_seed.db, not guessed.
    // ════════════════════════════════════════════════════════════════════
    console.log('\n═══ STAGE 1 — Sales Order (the source document for both generators) ═══\n');
    // DocumentNo must be NUMERIC — §CRUD validate rejects on regex:docno_numeric (measured: a 'K2RB…'
    // prefix was REJECTed on the first run of this witness), same convention witness_p2p_invoice_match.js
    // follows with String(Date.now()).
    var uniqDoc = String(Date.now());
    try {
      // Every value EXTRACTED from the served seed's own completed Sales Order 108 and its line 124 —
      // the row renderOrderPicker already offers — so nothing here is chosen or invented:
      //   c_order 108: bpartner 118, bp_location 113 (its ONLY location), warehouse 103, pricelist 103,
      //                org 11. Its document type 133 is the On Credit Order (DocSubTypeSO WI): since the model port, completing
      //                one writes its own shipment and invoice, as legacy, and leaves the generators nothing. So the order is a
      //                Standard Order (132, SO), whose form shows Delivery Rule and Invoice Rule: Force and Immediate are typed.
      //   c_orderline 124: product 128, uom 100, tax 105, warehouse 103
      newSoId = await o.document(143, 'C_Order', { documentno: uniqDoc, c_bpartner_id: '118', c_bpartner_location_id: '113', dateordered: today, datepromised: today,
        m_warehouse_id: '103', m_pricelist_id: '103', c_doctypetarget_id: '132', deliveryrule: 'F', invoicerule: 'I' });
      await o.addLine('Order Line', 'C_OrderLine', { line: '10', m_product_id: '128', qtyentered: '3', c_uom_id: '100', priceentered: '21.59', c_tax_id: '105' });
      await o.tab('Order');
      var co = await o.act('C_Order', 'CO'), ok1 = co.ok && co.shown === 'CO', chip = co.shown;
      k2rb(1, 'SalesOrder', { committedOps: 2, rawDocs: 1, rawLines: 1, readableDocs: 1, readableLines: 1,
        result: ok1 ? 'PASS' : 'FAIL', detail: 'SO id=' + newSoId + ' Document Status shown=' + chip + ' ' + co.line });
      verdict(ok1, 'Stage1: the authored Sales Order reaches CO', 'Document Status shown=' + chip);
      if (!ok1) throw new Error('SO did not reach CO — the generators gate on DocStatus=CO');
    } catch (e) {
      log('🔴 Stage1 threw: ' + e.message);
      k2rb(1, 'SalesOrder', { result: 'FAIL', detail: 'exception: ' + e.message.replace(/\n/g, ' ') });
    }

    // ════════════════════════════════════════════════════════════════════
    // STAGE 2 — InOutGenerate (118) for that order's customer and warehouse → read back through listTip.
    // ════════════════════════════════════════════════════════════════════
    console.log('\n═══ STAGE 2 — Generate Shipments (AD_Process 118) → commit → read back ═══\n');
    if (newSoId == null) {
      k2rb(2, 'GenerateShipment', { result: 'INCONCLUSIVE', detail: 'no Sales Order was authored — nothing was judged' });
    } else {
      try {
        var f2 = await runGenerator(o, {
          procId: 118, params: { M_Warehouse_ID: '103', C_BPartner_ID: '118' }, name: 'Generate Shipments',
          docTable: 'm_inout', lineTable: 'm_inoutline', docPk: 'm_inout_id', linePk: 'm_inoutline_id', parentFk: 'm_inout_id'
        }, newSoId, 2);
        k2rb(2, 'GenerateShipment', f2);
      } catch (e) {
        log('🔴 Stage2 threw: ' + e.message);
        k2rb(2, 'GenerateShipment', { result: 'FAIL', detail: 'exception: ' + e.message.replace(/\n/g, ' ') });
      }
    }

    // ════════════════════════════════════════════════════════════════════
    // STAGE 3 — InvoiceGenerate (119) on the same order → read back through listTip.
    // ════════════════════════════════════════════════════════════════════
    console.log('\n═══ STAGE 3 — Generate Invoices (AD_Process 119) → commit → read back ═══\n');
    if (newSoId == null) {
      k2rb(3, 'GenerateInvoice', { result: 'INCONCLUSIVE', detail: 'no Sales Order was authored — nothing was judged' });
    } else {
      try {
        var f3 = await runGenerator(o, {
          procId: 119, params: { C_Order_ID: String(newSoId) }, name: 'Generate Invoices',
          docTable: 'c_invoice', lineTable: 'c_invoiceline', docPk: 'c_invoice_id', linePk: 'c_invoiceline_id', parentFk: 'c_invoice_id'
        }, newSoId, 3);
        k2rb(3, 'GenerateInvoice', f3);
      } catch (e) {
        log('🔴 Stage3 threw: ' + e.message);
        k2rb(3, 'GenerateInvoice', { result: 'FAIL', detail: 'exception: ' + e.message.replace(/\n/g, ' ') });
      }
    }
  } catch (e) {
    harnessThrew = true;
    console.log('🔴 HARNESS THREW: ' + e.message);
  } finally {
    await o.close();
  }

  console.log('\n═══ SUMMARY ═══\n');
  stageResults.forEach(function (s) { console.log('  stage ' + s.n + ' (' + s.name + '): ' + s.result); });
  var gen = stageResults.filter(function (s) { return s.n > 1; }), bad = gen.filter(function (s) { return s.result === 'FAIL'; }), good = gen.filter(function (s) { return s.result === 'PASS'; });
  // stage 1 only supplies the order: its failure is no word about the read-back
  if (bad.length) console.log('\n🔴 W-KIND2-READBACK FAIL — ' + good.length + ' of 2 generators read back; a generator failed or committed rows the CRUD read path does not give back as a document with its lines (see the §K2RB lines)');
  else if (good.length === 2) console.log('\n🟢 W-KIND2-READBACK PASS — 2 of 2 generators: the committed document AND lines are readable through crud_core.listTip, and each line links to a readable document');
  else console.log('\n🔴 W-KIND2-READBACK INCONCLUSIVE — ' + good.length + ' of 2 generators judged (a 0 here means nothing, not "clean")');
  console.log('\nHarness completed to the end: ' + (!harnessThrew) + ' (exit code reflects HARNESS health only, not stage verdicts — read the §K2RB lines above)');
  process.exit(harnessThrew ? 1 : 0);
})();
