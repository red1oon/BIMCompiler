// ⚠ DO NOT REMOVE — PLAN beats for the Civil Works sequel film (§14.2 / §14.11 of prompts/FILM_CIVILWORKS_ERP_LIBERO.md). Replaces the one-order
//   baseline beats b9 (purchase order) and b10 (cost collectors), which the plan DB does not contain. READ rec_seq.log after every run: §SEQ_FACT p* lines are
//   the evidence; a beat whose fact is absent prints INCONCLUSIVE and is not voiced. The plan DB is built by `seq_build.js <db> --plan`.
// Each beat opens a real window (menu id from the dictionary), then reads its facts from the DB the window shows. Numbers come from rows, never typed.
'use strict';
module.exports = async function ({ page, PL, FACT, NO, say, hold, beat, hclick, glideTo, shot, sql, status, openMenu, last, win, pick, toGrid, cols, visRows, tabGo, one }) {
  const CL = (await one('SELECT ad_client_id c FROM ad_client WHERE name=\'Civil Works\'')).c;
  // ── P1 the planner's answer: MRP notices (what the material plan says, in the dictionary's own words) ──
  beat('p1_notices');
  if (await win(53040, 'MRP Notice')) {
    await toGrid(); await hold(2400); await shot('p1_notices');
    const N = await sql("SELECT m.value code, COUNT(*) n FROM ad_note n JOIN ad_message m ON m.ad_message_id=n.ad_message_id WHERE n.ad_client_id=" + CL + " AND n.ad_table_id=(SELECT ad_table_id FROM ad_table WHERE tablename='PP_MRP') GROUP BY m.value ORDER BY m.value");
    (N.length ? FACT : NO)('p1', 'notices=' + JSON.stringify(N.map((r) => [r.code, r.n])));
  } else NO('p1', 'MRP Notice window not opened');
  // ── P2 the purchase needs: requisitions, one a week per material, each dated before its need ──
  beat('p2_requisitions');
  if (await win(463, 'Requisition')) {
    await toGrid(); await hold(2400); await shot('p2_requisitions');
    const R = await sql("SELECT m.value v, COUNT(*) n, ROUND(SUM(l.qty),3) q, MIN(r.daterequired) first FROM m_requisitionline l JOIN m_requisition r ON r.m_requisition_id=l.m_requisition_id JOIN m_product m ON m.m_product_id=l.m_product_id WHERE r.ad_client_id=" + CL + " GROUP BY m.value ORDER BY m.value");
    (R.length === 4 ? FACT : NO)('p2', 'requisitions=' + JSON.stringify(R.map((r) => [r.v, r.n, r.q, String(r.first).slice(0, 10)])));
  } else NO('p2', 'Requisition window not opened');
  // ── P3 the weekly driving programme: 49 works orders, each one week's piles, each on Saturday ──
  beat('p3_programme');
  if (await win(53055, 'Manufacturing Order')) {
    await toGrid(); await hold(2400); await shot('p3_programme');
    const W = await sql("SELECT COUNT(*) n, SUM(o.qtyordered) q, MIN(o.datepromised) first, MAX(o.datepromised) last, MAX(o.qtyordered) per_week FROM pp_order o JOIN m_product m ON m.m_product_id=o.m_product_id WHERE o.ad_client_id=" + CL + " AND m.value='CW-GT-01' AND o.docstatus='CO'");
    (W[0] && Number(W[0].n) === 49 ? FACT : NO)('p3', 'driving_orders=' + JSON.stringify(W[0]));
  } else NO('p3', 'Manufacturing Order window not opened');
  beat('end'); await hold(1500);
};
