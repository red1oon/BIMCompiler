// ⚠ DO NOT REMOVE — beats of Civil Works FILM 3 (planning), spec prompts/FILM_CIVILWORKS_PLANNING_RESUME.md §2. Run through rec_seq.js with FILM_PLAN=only (rec_seq_beats.js hands over the helpers).
//   READ rec_seq.log after every run: §SEQ_BEAT = the cut list, §SEQ_FACT = the numbers the screen shows (read from the DB the window shows, never typed), §SEQ_COLS = the grid's headers.
//   A beat whose fact is absent prints INCONCLUSIVE and is not voiced. Plan DB = `seq_build.js <db> --plan`. Names: "Civil Works" only.
'use strict';
module.exports = async function ({ win, pick, pickCell, find, toGrid, toForm, hidePanels, cols, visRows, tabGo, sql, one, page, PL, FACT, NO, say, hold, beat, hclick, shot, status, CL }) {
  const J = (r) => JSON.stringify(r);
  const D10 = (x) => String(x).slice(0, 10);
  // ── pl1 one order becomes a programme: the weekly driving orders (Manufacturing Order window) ──
  beat('pl1_programme');
  if (await win(53055, 'Manufacturing Order')) {
    await toGrid(); await hold(1200);
    // the grid lists the planner's draft orders first; bring the weekly driving orders (80000 onward) to the top, as a user scrolls
    const sc = await page.evaluate(() => { const tr = Array.from(document.querySelectorAll('.idmp-grid tbody tr[data-ad-record]')).find((r) => r.offsetParent && /^\s*80000\s*$/.test((Array.from(r.children).find((c, i) => (document.querySelectorAll('.idmp-grid thead th')[i] || {}).textContent === 'Document No') || {}).textContent || '')); if (!tr) return false; tr.scrollIntoView({ block: 'start' }); return true; });
    say('§SEQ_SCROLL pl1 row 80000 at top: ' + sc); beat('pl1a_orders'); await hold(4200); await shot('pl1_left'); beat('pl1b_quantity'); await cols('pl1_programme', ['Quantity']); await hold(3600); await shot('pl1_programme');
    const W = await one("SELECT COUNT(*) n, SUM(o.qtyordered) q, MAX(o.qtyordered) per_week, MIN(o.datepromised) first, MAX(o.datepromised) last FROM pp_order o JOIN m_product m ON m.m_product_id=o.m_product_id WHERE o.ad_client_id=" + CL + " AND m.value='CW-GT-01' AND o.docstatus='CO'");
    const L = await one("SELECT o.qtyordered q, o.documentno d FROM pp_order o JOIN m_product m ON m.m_product_id=o.m_product_id WHERE o.ad_client_id=" + CL + " AND m.value='CW-GT-01' AND o.docstatus='CO' ORDER BY o.datepromised DESC LIMIT 1");
    const V = await one("SELECT COUNT(*) n FROM pp_order o WHERE o.ad_client_id=" + CL + " AND o.docstatus='VO'");
    (W && Number(W.n) > 0 ? FACT : NO)('pl1', 'driving_orders=' + W.n + ' piles=' + W.q + ' per_week=' + W.per_week + ' first=' + D10(W.first) + ' last=' + D10(W.last) + ' last_qty=' + (L && L.q) + ' voided_single=' + (V && V.n) + ' grid_rows=' + (await visRows()).length);
  } else NO('pl1', 'Manufacturing Order window not opened');
  // ── pl2 one weekly order, opened: its routing node (driving, per cycle) ──
  beat('pl2_order');
  if (await pickCell('Document No', '80000')) {
    await toForm(); await hold(1600); await shot('pl2_order_form');
    await tabGo('Workflow'); await hold(800); await tabGo('Order Activity'); await hold(1200); await toGrid(); beat('pl2a_activities'); await hold(3800); await cols('pl2_order', []);
    await page.evaluate(() => { const th = Array.from(document.querySelectorAll('.idmp-grid thead th')).find((x) => x.offsetParent && x.textContent.trim() === 'Units by Cycles'); if (th) th.scrollIntoView({ inline: 'start', block: 'nearest' }); }); beat('pl2b_duration'); await hold(3800); await shot('pl2_order');
    const A = await sql("SELECT o.documentno d, o.qtyordered q, n.name nm, n.setuptimerequiered s, n.durationrequiered r, n.unitscycles u FROM pp_order_node n JOIN pp_order o ON o.pp_order_id=n.pp_order_id WHERE o.ad_client_id=" + CL + " AND o.documentno IN ('80000','80001') ORDER BY o.documentno, n.value");
    (A.length ? FACT : NO)('pl2', 'weekly_order_nodes=' + J(A.map((r) => [r.d, r.q, r.nm, r.s, r.r, r.u])));
  } else NO('pl2', 'weekly order 80000 not opened');
  // ── pl3 purchase by need: the requisitions, dated by when each material is needed ──
  beat('pl3_requisitions');
  if (await win(463, 'Requisition')) {
    await toGrid(); await hold(800); beat('pl3a_grid'); await cols('pl3_requisitions', ['Date Required']); await hold(3600); await shot('pl3_requisitions');
    // the earliest need on the grid (the rod's, dated before the award): scrolled to the middle of the view, as a user scrolls to it
    beat('pl3b_first_needs');
    const first = await one("SELECT MIN(daterequired) d FROM m_requisition WHERE ad_client_id=" + CL);
    const sc = await page.evaluate((d) => { const r = Array.from(document.querySelectorAll('.idmp-grid tbody tr[data-ad-record]')).find((x) => x.offsetParent && x.textContent.indexOf(d) >= 0); if (!r) return false; r.scrollIntoView({ block: 'center' }); return true; }, D10(first.d));
    say('§SEQ_SCROLL pl3 earliest need ' + D10(first.d) + ' in view: ' + sc); await hold(4200); await shot('pl3_first_needs');
    const E = await sql("SELECT r.documentno d, r.daterequired dr, m.value v FROM m_requisition r JOIN m_requisitionline l ON l.m_requisition_id=r.m_requisition_id JOIN m_product m ON m.m_product_id=l.m_product_id WHERE r.ad_client_id=" + CL + " ORDER BY r.daterequired, r.documentno LIMIT 3");
    const AW = await one("SELECT value v FROM ad_sysconfig WHERE name='CW_PLAN_AWARD_DATE' AND ad_client_id=" + CL);
    (E.length ? FACT : NO)('pl3b', 'earliest_needs=' + J(E.map((r) => [r.d, D10(r.dr), r.v])) + ' award=' + (AW && AW.v));
    const R = await sql("SELECT m.value v, COUNT(*) n, ROUND(SUM(l.qty),3) q, MIN(r.daterequired) first, MAX(r.daterequired) last FROM m_requisitionline l JOIN m_requisition r ON r.m_requisition_id=l.m_requisition_id JOIN m_product m ON m.m_product_id=l.m_product_id WHERE r.ad_client_id=" + CL + " GROUP BY m.value ORDER BY m.value");
    (R.length === 4 ? FACT : NO)('pl3', 'requisitions=' + J(R.map((r) => [r.v, r.n, r.q, D10(r.first), D10(r.last)])) + ' grid_rows=' + (await visRows()).length);
  } else NO('pl3', 'Requisition window not opened');
  // ── pl4 the planner's notices ──
  beat('pl4_notices');
  if (await win(53040, 'MRP Notice')) {
    await toGrid(); beat('pl4a_grid'); await hold(4200); await cols('pl4_notices'); await shot('pl4_notices');
    const N = await sql("SELECT m.value code, COUNT(*) n FROM ad_note n JOIN ad_message m ON m.ad_message_id=n.ad_message_id WHERE n.ad_client_id=" + CL + " AND n.ad_table_id=(SELECT ad_table_id FROM ad_table WHERE tablename='PP_MRP') GROUP BY m.value ORDER BY m.value");
    const T = await sql("SELECT m.value code, m.msgtext name, MIN(n.textmsg) t FROM ad_note n JOIN ad_message m ON m.ad_message_id=n.ad_message_id WHERE n.ad_client_id=" + CL + " GROUP BY m.value, m.msgtext ORDER BY m.value");
    const pr = ((T.find((r) => r.code === 'MRP-030') || {}).t || '').match(/Date Promised:(\d{4}-\d\d-\d\d)/);
    (N.length ? FACT : NO)('pl4', 'notices=' + J(N.map((r) => [r.code, r.n])) + ' names=' + J(T.map((r) => [r.code, r.name])) + ' promise=' + (pr ? pr[1] : 'none') + ' grid_rows=' + (await visRows()).length);
  } else NO('pl4', 'MRP Notice window not opened');
  // ── pl5 the routings the plan uses: week 1 = mobilisation + driving, the other weeks = driving only (the window's own names say so) ──
  beat('pl5_routing');
  if (await win(53020, 'Manufacturing Workflows')) {
    await toGrid(); beat('pl5a_grid'); await hold(4600); await cols('pl5_routing', []); await shot('pl5_routing');
    const N = await sql("SELECT w.value wf, w.name nm, COUNT(n.ad_wf_node_id) k FROM ad_workflow w LEFT JOIN ad_wf_node n ON n.ad_workflow_id=w.ad_workflow_id WHERE w.ad_client_id=" + CL + " AND w.workflowtype='M' GROUP BY w.value, w.name ORDER BY w.value");
    const U = await sql("SELECT w.value wf, n.name, n.unitscycles u FROM ad_wf_node n JOIN ad_workflow w ON w.ad_workflow_id=n.ad_workflow_id WHERE w.ad_client_id=" + CL + " AND w.workflowtype='M' AND w.value LIKE 'CW-GT-01-%' ORDER BY w.value, n.value");
    (N.length ? FACT : NO)('pl5', 'routings=' + J(N.map((r) => [r.wf, r.nm, r.k])) + ' plan_rates=' + J(U.map((r) => [r.wf, r.name, Number(r.u)])) + ' grid_rows=' + (await visRows()).length);
  } else NO('pl5', 'Manufacturing Workflows not opened');
  // ── pl6 the planner's stated choices: AD_SysConfig of Civil Works (System Configurator window) ──
  beat('pl6_config');
  if (await win(50008, 'System Configurator')) {
    const isFind = () => page.evaluate(() => { const d = document.getElementById('idmp-find-ov'); return !!d && !!d.offsetParent; });
    for (let i = 0; i < 24 && !(await isFind()); i++) await page.waitForTimeout(250);
    if (await isFind()) {   // the window's Find dialog (legacy shows it first on a large tab): Name starts with CW_PLAN
      await hclick('#idmp-find-ov input[data-find-s="Name"]'); await page.type('#idmp-find-ov input[data-find-s="Name"]', 'CW_PLAN', { delay: process.env.DRY === '0' ? 70 : 0 }); await hold(500);
      await hclick('#idmp-find-ov .fw-ok'); for (let i = 0; i < 40 && await isFind(); i++) await page.waitForTimeout(250); await hold(1200); }
    await toGrid(); beat('pl6a_grid'); await hold(1200); await cols('pl6_config', ['Configured Value']); await hold(4600); await shot('pl6_config');
    const C = await sql("SELECT name, value FROM ad_sysconfig WHERE name LIKE 'CW_PLAN%' AND ad_client_id=" + CL + " ORDER BY name");
    (C.length ? FACT : NO)('pl6', 'config=' + J(C.map((r) => [r.name, r.value])) + ' grid_rows=' + (await visRows()).length);
  } else NO('pl6', 'System Configurator not opened');
  beat('end'); await hold(1500);
};
