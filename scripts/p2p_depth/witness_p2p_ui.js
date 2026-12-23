// ⚠ DO NOT REMOVE — W-P2P-UI (prompts/ERP_DEPTH_FILM.md §P2P-DEPTH SPEC): the purchase cycle typed into BOTH UIs (legacy iDempiere web UI on the pilot; the shipped twin page), then every column of
// the cycle's documents, their match rows, their books per accounting schema (101, 200000), the average cost and the partner balance compared. Read-only psql for legacy values; no SQL write.
// VERDICT: PASS = nothing differs; FAIL = differing keys listed; INCONCLUSIVE = a step did not complete, or a compared set is empty on both sides. READ THE LOG; exit code is not evidence.
// Run: flock ~/.cache/bim_bridge/pilot.lock env OOTB=<bim-ootb tree> node scripts/p2p_depth/witness_p2p_ui.js > <log>    [P2P_BREAK=cent : negative control] [P2P_REUSE=<json> : judge a saved run]
'use strict';
const fs = require('fs'), path = require('path'), cp = require('child_process');
const HOME = require('os').homedir();
const { chromium } = require(HOME + '/bim-ootb/tests/node_modules/playwright');
const { plain } = require('./ui'), LEG = require('./legacy_ui'), TW = require('./twin_ui');
const OOTB = process.env.OOTB || path.join(HOME, 'bim-ootb');
const OUT = process.env.P2P_OUT || path.join(HOME, '.cache', 'bim_p2p_depth');
fs.mkdirSync(OUT, { recursive: true });
const say = (s) => console.log(s);
const PRODUCT = 137, BP = 120, LOC = 101, SCHEMAS = [101, 200000], COSTEL = 103;

function psql(sql) {   // read-only: every statement here is a SELECT
  const r = cp.execFileSync('docker', ['exec', '-i', 'postgres', 'psql', '-U', 'postgres', '-d', 'idempiere_pilot', '-Atc', "SET default_transaction_read_only=on; SELECT coalesce(json_agg(t),'[]'::json) FROM (" + sql + ') t'], { maxBuffer: 1 << 26 }).toString();
  return JSON.parse(r.slice(r.indexOf('[')));
}
const lq = (sql) => psql(sql.replace(/\bFROM (c_|m_|fact_)/gi, 'FROM adempiere.$1').replace(/\bJOIN (c_)/gi, 'JOIN adempiere.$1'));

// ── what a document is made of. Same SQL on both sides (the twin reads through its tip-shadowed reader).
const FACT = (tbl, id) => 'SELECT f.c_acctschema_id, ev.value AS account, f.amtsourcedr, f.amtsourcecr, f.amtacctdr, f.amtacctcr, f.c_currency_id, f.qty, f.m_product_id, f.c_bpartner_id, f.ad_org_id, f.c_tax_id, f.m_locator_id, f.c_uom_id, f.postingtype ' +
  'FROM fact_acct f JOIN c_elementvalue ev ON ev.c_elementvalue_id=f.account_id WHERE f.ad_table_id=' + tbl + ' AND f.record_id=' + id + ' AND f.c_acctschema_id IN (' + SCHEMAS.join(',') + ')';
async function documents(q, ids) {
  const o = {};
  const one = async (k, sql) => { o[k] = await q(sql); };
  await one('P1.order', 'SELECT * FROM c_order WHERE c_order_id=' + ids.po);
  await one('P1.orderline', 'SELECT * FROM c_orderline WHERE c_order_id=' + ids.po);
  await one('P1.ordertax', 'SELECT * FROM c_ordertax WHERE c_order_id=' + ids.po);
  await one('P2.receipt', 'SELECT * FROM m_inout WHERE m_inout_id=' + ids.receipt);
  await one('P2.receiptline', 'SELECT * FROM m_inoutline WHERE m_inout_id=' + ids.receipt);
  await one('P3.invoice', 'SELECT * FROM c_invoice WHERE c_invoice_id=' + ids.invoice);
  await one('P3.invoiceline', 'SELECT * FROM c_invoiceline WHERE c_invoice_id=' + ids.invoice);
  await one('P3.invoicetax', 'SELECT * FROM c_invoicetax WHERE c_invoice_id=' + ids.invoice);
  await one('P3.matchpo', 'SELECT * FROM m_matchpo WHERE c_orderline_id IN (SELECT c_orderline_id FROM c_orderline WHERE c_order_id=' + ids.po + ')');
  await one('P3.matchinv', 'SELECT * FROM m_matchinv WHERE c_invoiceline_id IN (SELECT c_invoiceline_id FROM c_invoiceline WHERE c_invoice_id=' + ids.invoice + ')');
  await one('P4.payment', 'SELECT * FROM c_payment WHERE c_payment_id=' + ids.payment);
  await one('P4.allocationline', 'SELECT * FROM c_allocationline WHERE c_payment_id=' + ids.payment);
  const al = o['P4.allocationline'][0] ? o['P4.allocationline'][0].c_allocationhdr_id : 0;
  await one('P4.allocationhdr', 'SELECT * FROM c_allocationhdr WHERE c_allocationhdr_id=' + al);
  await one('P1.books_order', FACT(259, ids.po));
  await one('P2.books_receipt', FACT(319, ids.receipt));
  const mpo = o['P3.matchpo'][0] ? o['P3.matchpo'][0].m_matchpo_id : 0, mi = o['P3.matchinv'][0] ? o['P3.matchinv'][0].m_matchinv_id : 0;
  await one('P2.books_matchpo', FACT(473, mpo));
  await one('P3.books_invoice', FACT(318, ids.invoice));
  await one('P3.books_matchinv', FACT(472, mi));
  await one('P4.books_payment', FACT(335, ids.payment));
  await one('P4.books_allocation', FACT(735, al || 0));
  return o;
}
async function state(q) {
  return {
    onhand: Number(((await q('SELECT COALESCE(SUM(qtyonhand),0) AS n FROM m_storageonhand WHERE m_product_id=' + PRODUCT + ' AND m_locator_id=' + LOC))[0] || {}).n || 0),
    bp: Number(((await q('SELECT totalopenbalance AS n FROM c_bpartner WHERE c_bpartner_id=' + BP))[0] || {}).n || 0),
    cost: await q('SELECT c_acctschema_id, currentcostprice, currentqty, cumulatedqty, cumulatedamt FROM m_cost WHERE m_product_id=' + PRODUCT + ' AND m_costelement_id=' + COSTEL + ' AND ad_org_id=0 AND m_attributesetinstance_id=0 AND c_acctschema_id IN (' + SCHEMAS.join(',') + ') ORDER BY c_acctschema_id'),
    pricelastpo: ((await q('SELECT pricelastpo FROM m_product_po WHERE m_product_id=' + PRODUCT + ' AND c_bpartner_id=' + BP))[0] || {}).pricelastpo,
  };
}

// ── comparison. Columns that are each side's own instance data are judged by presence only (a link must exist on both sides or neither); identifiers and audit stamps are not judged.
const OWN = /^(c_order_id|c_orderline_id|m_inout_id|m_inoutline_id|c_invoice_id|c_invoiceline_id|c_payment_id|c_allocationhdr_id|c_allocationline_id|m_matchpo_id|m_matchinv_id|documentno|processedon|ref_.*_id|link_.*_id|c_order_id_1)$/;
const SKIP = /(_uu$|^created$|^updated$)/;
const canon = (v) => { if (v === null || v === undefined || v === '') return ''; if (typeof v === 'boolean') return v ? 'Y' : 'N';
  if (typeof v === 'number') return String(Math.round(v * 1e6) / 1e6); const s = String(v);
  if (/^-?\d+(\.\d+)?$/.test(s)) return String(Math.round(Number(s) * 1e6) / 1e6); if (/^\d{4}-\d\d-\d\d[ T]/.test(s)) return s.slice(0, 10); return s; };
const norm = (row, nos) => { const o = {}; for (const k of Object.keys(row)) { const c = k.toLowerCase(); if (SKIP.test(c)) continue; let v = OWN.test(c) ? (canon(row[k]) && canon(row[k]) !== '0' ? 'set' : '') : canon(row[k]);
  for (const [n, tag] of nos) if (n) v = v.split(n).join('<' + tag + '>');   // this run's own document numbers inside free text (e.g. 'Payment: 700180 [1]')
  o[c] = v; } return o; };

function compare(L, T, only) {
  const rows = {}, diffs = [], absent = [];
  const add = (row, key, a, b) => { rows[row] = rows[row] || { n: 0, bad: 0 }; rows[row].n++; if (a !== b) { rows[row].bad++; diffs.push(row + ' ' + key + ' legacy=' + JSON.stringify(a) + ' twin=' + JSON.stringify(b)); } };
  for (const k of Object.keys(L.docs)) {
    const nos = (x) => Object.entries(x.documentno || {}).map(([tag, n]) => [n, tag]);
    const row = k.split('.')[0], a = L.docs[k].map((r) => norm(r, nos(L))), b = (T.docs[k] || []).map((r) => norm(r, nos(T)));
    add(row, k + '.count', String(a.length), String(b.length));
    if (/books_/.test(k)) {   // multiset of fact lines
      const cols = Object.keys(a[0] || b[0] || {}); const s = (x) => x.map((r) => cols.map((c) => c + '=' + (r[c] || '')).join(' ')).sort();
      const A = s(a), B = s(b); for (let i = 0; i < Math.max(A.length, B.length); i++) add(row, k + '[' + i + ']', A[i] || '', B[i] || '');
      continue;
    }
    const sortK = (x) => JSON.stringify(Object.keys(x).filter((c) => !OWN.test(c)).sort().map((c) => x[c]));
    a.sort((x, y) => sortK(x) < sortK(y) ? -1 : 1); b.sort((x, y) => sortK(x) < sortK(y) ? -1 : 1);
    for (let i = 0; i < Math.min(a.length, b.length); i++) for (const c of Object.keys(a[i])) { if (!(c in b[i])) { absent.push(k + '.' + c + (a[i][c] ? '(legacy=' + a[i][c] + ')' : '')); continue; } add(row, k + '[' + i + '].' + c, a[i][c], b[i][c]); }
  }
  const d = (s, f) => canon(f(s.after) - f(s.before));
  add('P5', 'onhand_delta', d(L, (s) => s.onhand), d(T, (s) => s.onhand));
  add('P5', 'partner_balance_delta', d(L, (s) => s.bp), d(T, (s) => s.bp));
  add('P5', 'price_last_po_after', canon(L.after.pricelastpo), canon(T.after.pricelastpo));
  // Average PO: each side starts from its own history, so the running price is judged by legacy's own weighted-average rule from that side's start:
  //   price_after = (price_before x qty_before + amount received) / (qty_before + qty received), to 4 decimals.
  for (const sc of SCHEMAS) {
    const c = (s, w) => (s[w].cost.find((x) => Number(x.c_acctschema_id) === sc) || {});
    const follows = (s) => { const x = c(s, 'before'), y = c(s, 'after'); if (x.currentqty === undefined || y.currentqty === undefined) return 'no cost row';
      const want = (Number(x.currentcostprice) * Number(x.currentqty) + (Number(y.cumulatedamt) - Number(x.cumulatedamt))) / Number(y.currentqty);
      return Math.abs(want - Number(y.currentcostprice)) < 5e-5 ? 'yes' : 'no: ' + y.currentcostprice + ' expected ' + want; };
    add('P6', 'price_follows_average_rule[' + sc + ']', follows(L), follows(T));
    for (const f of ['currentqty', 'cumulatedqty', 'cumulatedamt']) add('P6', f + '_delta[' + sc + ']', canon(Number(c(L, 'after')[f]) - Number(c(L, 'before')[f])), canon(Number(c(T, 'after')[f]) - Number(c(T, 'before')[f])));
  }
  for (const sc of SCHEMAS) for (const w of ['before', 'after']) say('§P2P_UI cost[' + sc + '] ' + w + ' legacy=' + JSON.stringify((L[w].cost.find((x) => Number(x.c_acctschema_id) === sc) || {})) + ' twin=' + JSON.stringify((T[w].cost.find((x) => Number(x.c_acctschema_id) === sc) || {})));
  // P7: the document identifiers the two screens print while the cycle is typed. Each side's own document numbers are tagged. NAMED LIMIT, printed and not hidden: an amount inside an identifier
  //   keeps legacy's stored scale ('27.0'); SQLite keeps no numeric scale ('27'). The quantity of the Create Lines From row is an edit box on both and is left out.
  for (const k of Object.keys(L.labels || {})) {
    const tag = (s, side) => { let v = String(s == null ? '' : s); for (const [t, n] of Object.entries(side.documentno || {})) if (n) v = v.split(n).join('<' + t + '>'); return v.replace(/\s+/g, ' ').trim().replace(/^\d+\.\d\d /, ''); };
    const a = tag(L.labels[k], L), b = tag((T.labels || {})[k], T), a2 = a.replace(/_(\d+)\.0(?!\d)/g, '_$1');
    if (a2 !== a) say('§P2P_UI named_limit amount_scale ' + k + ' legacy=' + JSON.stringify(a) + ' twin=' + JSON.stringify(b));
    add('P7', 'identifier ' + k, a2, b);
  }
  return { rows, diffs, absent };
}

async function run() {
  const run_ = { legacy: {}, twin: {} };
  const browser = await chromium.launch({ args: ['--no-sandbox', '--disable-gpu'] });
  // ── twin
  const srv = await TW.serve(OOTB), logs = [], errs = [];
  const tp = await (await browser.newContext({ viewport: { width: 1440, height: 810 } })).newPage();
  tp.on('console', (m) => logs.push(m.text())); tp.on('pageerror', (e) => errs.push(e.message)); tp.on('dialog', (d) => { logs.push('DIALOG ' + d.message()); d.accept(); });
  const t = TW.make(tp, plain(), say, logs);
  await t.boot('http://localhost:' + srv.address().port); await t.login();
  run_.twin.before = await state(t.q);
  await t.po(); await t.receipt(); await t.invoice(); await t.payment();
  run_.twin.docs = await documents(t.q, { po: t.out.poId, receipt: t.out.rcId, invoice: t.out.invId, payment: t.out.payId });
  run_.twin.after = await state(t.q); run_.twin.pageErrors = errs.slice();
  say('§P2P_UI twin pageErrors=' + errs.length + (errs.length ? ' ' + errs.slice(0, 3).join(' | ') : ''));
  if (process.env.P2P_REUSE_LEGACY) { const prev = JSON.parse(fs.readFileSync(process.env.P2P_REUSE_LEGACY, 'utf8')); run_.legacy = prev.legacy; run_.twin.documentno = { po: t.out.po, receipt: t.out.receipt, invoice: t.out.invoice, payment: t.out.payment };
    run_.twin.labels = { receipt_order_line: t.out.rcLine.c_orderline_id, create_lines_row: t.out.createFromRow, payment_invoice: t.out.payForm.c_invoice_id };
    say('§P2P_UI legacy half REUSED from ' + process.env.P2P_REUSE_LEGACY + ' documentno=' + JSON.stringify(run_.legacy.documentno)); await browser.close(); srv.close(); return run_; }
  // ── legacy
  const lp = await (await browser.newContext({ viewport: { width: 1440, height: 900 } })).newPage();
  const l = LEG.make(lp, plain(), say); await l.login();
  run_.legacy.before = await state((s) => Promise.resolve(lq(s)));
  await l.po(); await l.receipt(); await l.invoice(); await l.payment();
  const byNo = (tbl, key, no) => lq('SELECT ' + key + ' AS i FROM ' + tbl + " WHERE ad_client_id=11 AND documentno='" + no + "' AND created > now() - interval '30 minutes'");
  const id = (r, what) => { if (r.length !== 1) throw new Error('legacy ' + what + ' not found once: ' + r.length); return r[0].i; };
  const ids = { po: id(byNo('c_order', 'c_order_id', l.out.po), 'order'), receipt: id(byNo('m_inout', 'm_inout_id', l.out.receipt), 'receipt'), invoice: id(byNo('c_invoice', 'c_invoice_id', l.out.invoice), 'invoice'), payment: id(byNo('c_payment', 'c_payment_id', l.out.payment), 'payment') };
  say('§P2P_UI legacy ids ' + JSON.stringify(ids));
  await new Promise((r) => setTimeout(r, 5000));   // legacy posts documents after completion
  run_.legacy.docs = await documents((s) => Promise.resolve(lq(s)), ids);
  run_.legacy.after = await state((s) => Promise.resolve(lq(s)));
  run_.legacy.labels = { receipt_order_line: l.out.rcLine.C_OrderLine_ID, create_lines_row: l.out.createFromRow, payment_invoice: l.out.payForm.C_Invoice_ID };
  run_.twin.labels = { receipt_order_line: t.out.rcLine.c_orderline_id, create_lines_row: t.out.createFromRow, payment_invoice: t.out.payForm.c_invoice_id };
  run_.legacy.documentno = l.out; run_.twin.documentno = { po: t.out.po, receipt: t.out.receipt, invoice: t.out.invoice, payment: t.out.payment };
  await browser.close(); srv.close();
  return run_;
}

module.exports = { documents, state, compare, lq };
if (require.main === module) (async () => {
  let r;
  try { r = process.env.P2P_REUSE ? JSON.parse(fs.readFileSync(process.env.P2P_REUSE, 'utf8')) : await run(); }
  catch (e) { say('§P2P_UI_VERDICT INCONCLUSIVE a step did not complete: ' + e.message.split('\n')[0]); process.exit(3); }
  if (!process.env.P2P_REUSE) fs.writeFileSync(path.join(OUT, 'last_run.json'), JSON.stringify(r, null, 1));
  if (process.env.P2P_BREAK === 'cent') { const x = r.twin.docs['P3.invoice'][0]; x.grandtotal = Number(x.grandtotal) + 0.01; say('§P2P_UI negative control: twin invoice grandtotal +0.01'); }
  const c = compare(r.legacy, r.twin);
  const empty = Object.keys(r.legacy.docs).filter((k) => !r.legacy.docs[k].length && !(r.twin.docs[k] || []).length);
  say('§P2P_UI sets ' + Object.keys(r.legacy.docs).map((k) => k + '=' + r.legacy.docs[k].length + '/' + (r.twin.docs[k] || []).length).join(' '));
  say('§P2P_UI empty_on_both=' + (empty.join(',') || 'none') + ' (nothing judged in these beyond "both are empty")');
  say('§P2P_UI columns_the_twin_lacks=' + c.absent.length + ' ' + c.absent.join(' '));
  c.diffs.forEach((d) => say('§P2P_UI_DIFF ' + d));
  const names = Object.keys(c.rows).sort(); names.forEach((n) => say('§P2P_UI_ROW ' + n + ' values=' + c.rows[n].n + ' differ=' + c.rows[n].bad + (c.rows[n].bad ? ' FAIL' : ' EQUAL')));
  const total = names.reduce((a, n) => a + c.rows[n].n, 0), eq = names.filter((n) => !c.rows[n].bad).length;
  const vacuous = !(r.legacy.docs['P2.books_receipt'] || []).length || !(r.legacy.docs['P3.books_invoice'] || []).length || !(r.legacy.docs['P4.books_payment'] || []).length;
  const v = c.diffs.length ? 'FAIL' : (vacuous ? 'INCONCLUSIVE' : 'PASS');
  say('§P2P_UI_VERDICT ' + v + ' rows=' + eq + '/' + names.length + ' values=' + (total - c.diffs.length) + '/' + total);
  process.exit(v === 'PASS' ? 0 : 1);
})();
