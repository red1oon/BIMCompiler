// ⚠ DO NOT REMOVE — the beats of the Civil Works sequel recorder (rec_seq.js); spec bim-compiler prompts/FILM_CIVILWORKS_ERP_LIBERO.md §13. Every number a beat
//   states is read from the page's own database (the sequel film DB in the browser) or its screen, printed as §SEQ_FACT; a beat whose row is absent says INCONCLUSIVE.
'use strict';
module.exports = async function beats(K) {
  const { page, PL, FACT, NO, say, hold, beat, hclick, shot, sql, status, openMenu } = K; K.dry = process.env.DRY !== '0';
  const one = async (s) => (await sql(s))[0] || null;
  const CL = (await one("SELECT ad_client_id AS c FROM ad_client WHERE name='Civil Works'")).c;
  const tabGo = async (name) => {
    const h = await page.evaluateHandle((n) => Array.from(document.querySelectorAll('#idmp-tabstrip .idmp-adtab')).find((t) => t.textContent.trim() === n) || null, name);
    const el = h.asElement(); if (!el) { say('§SEQ_WARN no tab "' + name + '" tabs=' + JSON.stringify(await page.$$eval('#idmp-tabstrip .idmp-adtab', (e) => e.map((x) => x.textContent.trim())))); return false; }
    await el.scrollIntoViewIfNeeded().catch(() => {}); const b = await el.boundingBox(); await page.mouse.move(b.x + b.width / 2, b.y + b.height / 2, { steps: 20 }); await hold(200); await page.mouse.down(); await page.waitForTimeout(60); await page.mouse.up(); await hold(900);
    return (await page.evaluate(() => { const a = document.querySelector('#idmp-tabstrip .idmp-adtab.active'); return a ? a.textContent.trim() : ''; })) === name;
  };
  const visRows = () => page.$$eval('.idmp-grid tbody tr[data-ad-record]', (e) => e.filter((x) => x.offsetParent).map((x) => ({ i: x.dataset.i, t: x.textContent.replace(/\s+/g, ' ').trim() })));
  const toGrid = async () => { if (!(await visRows()).length) { await hclick('#idmp-toolbar [data-tb="toggle"]'); for (let i = 0; i < 40 && !(await visRows()).length; i++) await page.waitForTimeout(250); await hold(600); } };
  const toForm = async () => { if ((await visRows()).length) { await hclick('#idmp-toolbar [data-tb="toggle"]'); await hold(900); } };
  async function find(value) {   // the window's initial Find dialog (legacy: shown first on a large tab) - Search Key typed, OK
    const open = await page.evaluate(() => { const d = document.getElementById('idmp-find-ov'); return !!d && !!d.offsetParent; }); if (!open) return false;
    await hclick('#idmp-find-ov input[data-find-s="Value"]'); await page.type('#idmp-find-ov input[data-find-s="Value"]', value, { delay: K.dry ? 0 : 60 }); await hold(500);
    await hclick('#idmp-find-ov .fw-ok'); for (let i = 0; i < 40 && await page.evaluate(() => { const d = document.getElementById('idmp-find-ov'); return !!d && !!d.offsetParent; }); i++) await page.waitForTimeout(250);
    await hold(1200); return true;
  }
  async function pickCell(header, value) {   // the row whose cell under <header> reads exactly <value>
    await toGrid(); const i = await page.evaluate(([h, v]) => { const ths = Array.from(document.querySelectorAll('.idmp-grid thead th')); const ci = ths.findIndex((x) => x.offsetParent && x.textContent.trim() === h); if (ci < 0) return 'nohdr';
      const tr = Array.from(document.querySelectorAll('.idmp-grid tbody tr[data-ad-record]')).find((r) => r.offsetParent && r.children[ci] && r.children[ci].textContent.trim() === v); return tr ? tr.dataset.i : null; }, [header, value]);
    if (!i || i === 'nohdr') { say('§SEQ_WARN no row ' + header + '=' + value + ' (' + i + ')'); return false; }
    await hclick('.idmp-grid tbody tr[data-ad-record][data-i="' + i + '"] td:nth-child(3)'); await hold(900); return true;
  }
  async function pick(re) {   // the grid row whose text matches, clicked (GridView ON_CLICK makes it current)
    await toGrid(); const rows = await visRows(); const r = rows.find((x) => re.test(x.t));
    if (!r) { say('§SEQ_WARN no row ' + re + ' among ' + rows.length + ': ' + rows.slice(0, 4).map((x) => x.t.slice(0, 60)).join(' | ')); return false; }
    await hclick('.idmp-grid tbody tr[data-ad-record][data-i="' + r.i + '"] td:nth-child(3)'); await hold(900); return true;
  }
  // the side panels: the menu is shown to open a window (the cursor walks the tree), then menu + help are hidden so the window's numbers have the width
  const panelW = (sel) => page.evaluate((s0) => { const e = document.querySelector(s0); return e ? e.getBoundingClientRect().width : 0; }, sel);
  const showMenu = async () => { if ((await panelW('#idmp-tree')) < 50) { await hclick('#idmp-tab-left'); await hold(500); } };
  const hidePanels = async () => { if ((await panelW('#idmp-tree')) > 50) { await hclick('#idmp-tab-left'); await hold(400); } if ((await panelW('#idmp-help')) > 50) { await hclick('#idmp-tab-right'); await hold(400); } };
  const win = async (menuId, label) => { await showMenu(); const ok = await openMenu(menuId); if (!ok) say('§SEQ_WARN menu ' + menuId + ' (' + label + ') not in the tree'); else await hidePanels(); return ok; };
  async function cols(beatId, want) {   // log the grid's headers; scroll the first wanted header into the middle of the view
    const H = await page.$$eval('.idmp-grid thead th', (e) => e.filter((x) => x.offsetParent).map((x) => x.textContent.trim()));
    say('§SEQ_COLS ' + beatId + ' ' + JSON.stringify(H));
    for (const w of want || []) { const ok = await page.evaluate((t) => { const th = Array.from(document.querySelectorAll('.idmp-grid thead th')).find((x) => x.offsetParent && x.textContent.trim() === t); if (!th) return false; th.scrollIntoView({ inline: 'center', block: 'nearest', behavior: 'smooth' }); return true; }, w);
      if (ok) { await hold(900); return w; } }
    return null;
  }
  const COLS = {   // the number column of each beat, scrolled to the middle (headers read from §SEQ_COLS of a DRY run, 2026-12-19)
    b1_project_lines: ['Planned Quantity'], b2_rates: ['Standard Price'], b3_recipe: ['Quantity'], b4_cost: ['Current Cost Price'], b5_quote: ['Standard Price'],
    b7_routing: ['Units by Cycles'], b7_planning: ['Workflow'], b8_orders: ['Quantity'], b8_mo_activities: ['Duration Real'], b9_po: ['Price'], b10_collectors: ['Movement Quantity'] };
  const fmt = (n) => Number(n).toLocaleString('en-US', { maximumFractionDigits: 4 });

  // FILM_PLAN=only: film 3 (planning) - its own beats file, no baseline beats; every helper above is handed over
  if (process.env.FILM_PLAN === 'only') { await require(process.env.PLAN_BEATS || './rec_plan_beats.js')({ win, pick, pickCell, find, toGrid, toForm, hidePanels, cols, visRows, tabGo, sql, one, page, PL, FACT, NO, say, hold, beat, hclick, shot, status, CL }); return; }

  // ── B1 the BOQ is a project: 5 lines, quantities from the model, prices from the tender list ──
  beat('b1_project');
  if (await win(116, 'Project') && await pick(/CW-SEQ|Civil Works Project/)) {
    await tabGo('Project Line') || await tabGo('Line'); await toGrid(); await hold(2400); await cols('b1_project_lines', COLS['b1_project_lines']); await shot('b1_project_lines');
    const L = await sql("SELECT pl.line, m.value v, pl.plannedqty q, pl.plannedprice p, pl.plannedamt a, pl.plannedmarginamt mg FROM c_projectline pl JOIN c_project p ON p.c_project_id=pl.c_project_id JOIN m_product m ON m.m_product_id=pl.m_product_id WHERE p.value='CW-SEQ' AND p.ad_client_id=" + CL + ' ORDER BY pl.line');
    const H = await one("SELECT plannedamt a, c_currency_id c FROM c_project WHERE value='CW-SEQ' AND ad_client_id=" + CL);
    (L.length ? FACT : NO)('b1', 'project_lines=' + L.length + ' total=' + (H && H.a) + ' grid_rows=' + (await visRows()).length + ' lines=' + JSON.stringify(L.map((r) => [r.v, r.q, r.p, r.a, r.mg])));
  } else NO('b1', 'project CW-SEQ not opened');

  // ── B2 where each price comes from: the public rates list (PWD SoR 2022 Zone A) ──
  beat('b2_rates');
  if (await win(132, 'Price List') && await pick(/PWD SoR 2022/)) {
    await tabGo('Version'); await hold(700); await tabGo('Product Price'); await toGrid(); await hold(2400); await cols('b2_rates', COLS['b2_rates']); await shot('b2_rates');
    const P = await sql("SELECT m.value v, pp.pricestd s FROM m_productprice pp JOIN m_pricelist_version v ON v.m_pricelist_version_id=pp.m_pricelist_version_id JOIN m_pricelist l ON l.m_pricelist_id=v.m_pricelist_id JOIN m_product m ON m.m_product_id=pp.m_product_id WHERE l.name LIKE 'PWD SoR 2022%' AND l.ad_client_id=" + CL + " AND m.value IN ('PLT-PILERIG-PC','LAB-ORDINARY','PLT-MIXER','LAB-RODBINDER') ORDER BY m.value");
    (P.length === 4 ? FACT : NO)('b2', 'rates=' + JSON.stringify(P.map((r) => [r.v, r.s])) + ' grid_rows=' + (await visRows()).length);
  } else NO('b2', 'rates list not opened');

  // ── B3 the recipe: a pile = concrete + steel; a driven pile = the pile + rig + labour (Bill of Materials and Formula) ──
  beat('b3_recipe');
  if (await win(53298, 'Bill of Materials and Formula') && await pick(/CW-GT-01-COST/)) {
    await tabGo('Components of the BOM & Formula'); await toGrid(); await hold(2400); await cols('b3_recipe', COLS['b3_recipe']); await shot('b3_recipe');
    const B = await sql("SELECT m.value v, bl.qtybom q FROM pp_product_bomline bl JOIN pp_product_bom b ON b.pp_product_bom_id=bl.pp_product_bom_id JOIN m_product m ON m.m_product_id=bl.m_product_id WHERE b.value='CW-GT-01-COST' AND b.ad_client_id=" + CL + ' ORDER BY bl.line');
    (B.length ? FACT : NO)('b3', 'recipe CW-GT-01 per pile=' + JSON.stringify(B.map((r) => [r.v, r.q])) + ' grid_rows=' + (await visRows()).length);
  } else NO('b3', 'costing BOM not opened');

  // ── B4 rolled-up cost: Product Costs of the driven pile (Rollup BOM Cost ran 3 times in the build) ──
  beat('b4_cost');
  const cost = await sql("SELECT m.value v, c.currentcostprice p FROM m_cost c JOIN m_product m ON m.m_product_id=c.m_product_id JOIN m_costelement e ON e.m_costelement_id=c.m_costelement_id WHERE c.ad_client_id=" + CL + " AND e.costelementtype='M' AND m.value IN ('CON-124','REB-60','PILE-PC-350','CW-GT-01') ORDER BY m.value");
  if (await win(126, 'Product') && (await find('CW-GT-01'), await hidePanels(), await pick(/CW-GT-01/))) {
    const okT = await tabGo('Costs'); await toGrid(); await hold(2400); await cols('b4_cost', COLS['b4_cost']); await shot('b4_cost');
    (cost.length === 4 ? FACT : NO)('b4', 'rolled_up=' + JSON.stringify(cost.map((r) => [r.v, r.p])) + ' tab=' + okT);
  } else NO('b4', 'product CW-GT-01 not opened; rolled_up=' + JSON.stringify(cost));

  // ── B5 the tender price list (own cost x 1.135) ──
  beat('b5_quote');
  if (await win(132, 'Price List') && await pick(/Tender quote 2026/)) {
    await tabGo('Version'); await hold(700); await tabGo('Product Price'); await toGrid(); await hold(2200); await cols('b5_quote', COLS['b5_quote']); await shot('b5_quote');
    const Q = await sql("SELECT m.value v, pp.pricestd s FROM m_productprice pp JOIN m_pricelist_version v ON v.m_pricelist_version_id=pp.m_pricelist_version_id JOIN m_pricelist l ON l.m_pricelist_id=v.m_pricelist_id JOIN m_product m ON m.m_product_id=pp.m_product_id WHERE l.name='Tender quote 2026' AND l.ad_client_id=" + CL + ' ORDER BY m.value');
    (Q.length ? FACT : NO)('b5', 'quote=' + JSON.stringify(Q.map((r) => [r.v, r.s])));
  } else NO('b5', 'tender list not opened');

  // ── B6 award: the Project Order (ProjectGenOrder), switched to Standard Order and completed ──
  beat('b6_order');
  if (await win(129, 'Sales Order') && await pickCell('Document No', '60000')) {
    await toForm(); await hold(1800); await shot('b6_order');
    const O = await one("SELECT o.documentno n, o.docstatus s, o.grandtotal g, d.name dt FROM c_order o JOIN c_doctype d ON d.c_doctype_id=o.c_doctype_id WHERE o.ad_client_id=" + CL + " AND o.documentno='60000' AND o.issotrx='Y'");
    (O ? FACT : NO)('b6', 'order=' + JSON.stringify(O) + ' status="' + (await status()).slice(0, 80) + '"');
  } else NO('b6', 'order 60000 not opened');

  // ── B7 Libero set-up: crews, routings, product planning ──
  beat('b7_crews');
  if (await win(53018, 'Manufacturing Resource') && await pick(/WC-PILING/)) {
    await toForm(); await hold(2200); await shot('b7_crew');
    const C = await sql("SELECT r.value v, r.name n, r.manufacturingresourcetype t, c.currentcostprice rate FROM s_resource r JOIN m_product p ON p.s_resource_id=r.s_resource_id JOIN m_cost c ON c.m_product_id=p.m_product_id JOIN m_costelement e ON e.m_costelement_id=c.m_costelement_id WHERE r.ad_client_id=" + CL + " AND e.costelementtype='R' AND r.value LIKE 'WC-%' ORDER BY r.value");
    (C.length === 4 ? FACT : NO)('b7', 'crews=' + JSON.stringify(C.map((r) => [r.v, r.n, r.rate])));
  } else NO('b7', 'Manufacturing Resource WC-PILING not opened');
  beat('b7_routing');
  if (await win(53020, 'Manufacturing Workflows') && await pick(/Driven piles/)) {
    await tabGo('Activity'); await toGrid(); await hold(2200); await cols('b7_routing', COLS['b7_routing']); await shot('b7_routing');
    const N = await sql("SELECT w.value wf, n.name, n.setuptime s, n.duration d, n.unitscycles u FROM ad_wf_node n JOIN ad_workflow w ON w.ad_workflow_id=n.ad_workflow_id WHERE w.ad_client_id=" + CL + " AND w.workflowtype='M' ORDER BY w.value, n.value");
    (N.length ? FACT : NO)('b7r', 'routings=' + JSON.stringify(N.map((r) => [r.wf, r.name, r.s, r.d, r.u])));
  } else NO('b7r', 'routing CW-GT-01 not opened');
  beat('b7_planning');
  if (await win(53032, 'Product Planning Data') && (await find('CW-GT-01'), await hidePanels(), await pick(/CW-GT-01/))) {
    await tabGo('Data Planning'); await toGrid(); await hold(2200); await cols('b7_planning', COLS['b7_planning']); await shot('b7_planning');
    const P = await sql("SELECT m.value v, b.value bom, w.value wf FROM pp_product_planning pl JOIN m_product m ON m.m_product_id=pl.m_product_id LEFT JOIN pp_product_bom b ON b.pp_product_bom_id=pl.pp_product_bom_id LEFT JOIN ad_workflow w ON w.ad_workflow_id=pl.ad_workflow_id WHERE pl.ad_client_id=" + CL + ' ORDER BY m.value');
    (P.length ? FACT : NO)('b7p', 'planning=' + JSON.stringify(P.map((r) => [r.v, r.bom, r.wf])) + ' grid_rows=' + (await visRows()).length);
  } else NO('b7p', 'Product Planning Data not opened');

  // ── B8 the works orders: the Make-to-Order MO for the piles and the three below it, all closed ──
  beat('b8_orders');
  if (await win(53055, 'Manufacturing Order')) {
    await toGrid(); await hold(2600); await cols('b8_orders', COLS['b8_orders']); await shot('b8_orders');
    const M = await sql("SELECT o.documentno n, m.value v, o.qtyordered q, o.qtydelivered d, o.docstatus s, o.description x FROM pp_order o JOIN m_product m ON m.m_product_id=o.m_product_id WHERE o.ad_client_id=" + CL + ' ORDER BY o.documentno');
    (M.length === 4 ? FACT : NO)('b8', 'orders=' + JSON.stringify(M.map((r) => [r.n, r.v, r.q, r.d, r.s, String(r.x || '').slice(0, 40)])) + ' grid_rows=' + (await visRows()).length);
    // the Document No cell, not a description that names the order ("For 1000000")
    if (await pickCell('Document No', '1000000')) { await tabGo('Workflow'); await hold(900); await tabGo('Order Activity'); await hold(1600); await toGrid(); await hold(2200); await cols('b8_mo_activities', COLS['b8_mo_activities']); await shot('b8_mo_activities');
      const A = await sql("SELECT n.name, n.durationrequiered d, n.durationreal r, n.setuptimereal s, n.docstatus st FROM pp_order_node n JOIN pp_order o ON o.pp_order_id=n.pp_order_id WHERE o.ad_client_id=" + CL + " AND o.documentno='1000000' ORDER BY n.value");
      (A.length ? FACT : NO)('b8a', 'driving_mo_activities=' + JSON.stringify(A.map((r) => [r.name, r.d, r.r, r.s, r.st]))); }
  } else NO('b8', 'Manufacturing Order not opened');

  // ── B9 materials bought, not typed: Purchase Order + Material Receipt ──
  // FILM_PLAN=1: the PLAN film (§14.11) replaces the one-order purchase + collector beats with the plan beats (rec_seq_plan_beats.js)
  if (process.env.FILM_PLAN === '1') { await require('./rec_seq_plan_beats.js')({ win, pick, toGrid, cols, visRows, tabGo, sql, one, page, PL, FACT, NO, say, hold, beat, hclick, shot }); return; }
  beat('b9_purchase');
  if (await win(205, 'Purchase Order') && await pickCell('Document No', '800000')) {
    await tabGo('PO Line') || await tabGo('Order Line') || await tabGo('Line'); await toGrid(); await hold(2400); await cols('b9_po', COLS['b9_po']); await shot('b9_po');
    const P = await sql("SELECT m.value v, ol.qtyordered q, ol.priceactual p, ol.linenetamt a FROM c_orderline ol JOIN c_order o ON o.c_order_id=ol.c_order_id JOIN m_product m ON m.m_product_id=ol.m_product_id WHERE o.ad_client_id=" + CL + " AND o.issotrx='N' ORDER BY ol.line");
    const R = await one("SELECT documentno n, docstatus s FROM m_inout WHERE ad_client_id=" + CL + " AND issotrx='N'");
    (P.length === 4 ? FACT : NO)('b9', 'po_lines=' + JSON.stringify(P.map((r) => [r.v, r.q, r.p, r.a])) + ' receipt=' + JSON.stringify(R));
  } else NO('b9', 'PO 800000 not opened');

  // ── B10 the site's reports: cost collectors (Activity Control by the crews, issues, receipts) ──
  beat('b10_collectors');
  if (await win(53082, 'Cost Collector')) {
    await toGrid(); await hold(2600); await cols('b10_collectors', COLS['b10_collectors']); await shot('b10_collectors');
    const C = await sql("SELECT o.documentno mo, c.costcollectortype t, COUNT(*) n, SUM(c.movementqty) q, SUM(c.durationreal) d FROM pp_cost_collector c JOIN pp_order o ON o.pp_order_id=c.pp_order_id WHERE c.ad_client_id=" + CL + ' GROUP BY o.documentno, c.costcollectortype ORDER BY o.documentno, c.costcollectortype');
    const A = await sql("SELECT o.documentno mo, SUM(cd.amt) a FROM m_costdetail cd JOIN pp_cost_collector c ON c.pp_cost_collector_id=cd.pp_cost_collector_id JOIN pp_order o ON o.pp_order_id=c.pp_order_id WHERE c.ad_client_id=" + CL + " AND c.costcollectortype='160' GROUP BY o.documentno ORDER BY o.documentno");
    const F = await one("SELECT SUM(cd.amt) a FROM m_costdetail cd JOIN pp_cost_collector c ON c.pp_cost_collector_id=cd.pp_cost_collector_id JOIN pp_order o ON o.pp_order_id=c.pp_order_id WHERE c.ad_client_id=" + CL + " AND o.documentno='1000000' AND c.costcollectortype='100'");
    (C.length ? FACT : NO)('b10', 'collectors=' + JSON.stringify(C.map((r) => [r.mo, r.t, r.n, r.q, r.d])) + ' grid_rows=' + (await visRows()).length);
    (A.length ? FACT : NO)('b10c', 'activity_cost=' + JSON.stringify(A.map((r) => [r.mo, r.a])) + ' driven_piles_receipt_cost=' + (F && F.a) + ' per_pile=' + (F && (Number(F.a) / 7575).toFixed(2)));
  } else NO('b10', 'Cost Collector not opened');
  beat('end'); await hold(1500);
  say('§SEQ_FORMAT sample ' + fmt(36842.54));
};
