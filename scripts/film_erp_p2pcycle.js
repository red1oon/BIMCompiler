// ⚠ DO NOT REMOVE — Scope guard
// Scope: §FILM-P2P (prompts/ERP_DEPTH_FILM.md §P2P-DEPTH SPEC): ONE take, CPU only (headless, no GPU). The purchase cycle typed into legacy iDempiere (left, pilot :8088) and the SQLite twin
//   (right) at the same time, with the books compared on cards. The take itself is judged by W-P2P-UI's compare (scripts/p2p_depth/witness_p2p_ui.js). Every spoken number is a §ERP_FILM_FACT
//   read in this run. READ <out>/erp_film.log before any conclusion; exit code is not evidence.
// Run: flock ~/.cache/bim_bridge/pilot.lock env OOTB=<bim-ootb tree> [BEAT_MIN='{"p1":9.6,…}'] node scripts/film_erp_p2pcycle.js <outDir>
'use strict';
const fs = require('fs'), path = require('path'), cp = require('child_process');
const HOME = require('os').homedir();
const { chromium } = require(HOME + '/bim-ootb/tests/node_modules/playwright');
const W = require('./p2p_depth/witness_p2p_ui.js'), LEG = require('./p2p_depth/legacy_ui.js'), TW = require('./p2p_depth/twin_ui.js'), { sleep } = require('./p2p_depth/ui.js');
const OOTB = process.env.OOTB || path.join(HOME, 'bim-ootb');
const OUT = path.resolve(process.argv[2] || '.'); fs.mkdirSync(OUT, { recursive: true });
const BEFORE = process.env.BEFORE_LOG || path.join(__dirname, '..', 'build', 'erp', 'logs_p2p_ui', 'before_fix_rejudged.log');
const VIEW = { width: 1280, height: 1066 };                       // each side is scaled to 960 x 800
const LOG = [], PAGELOG = [], KEYS = [], ACTS = [];   // ACTS = every pointer / key action on either side (the assembler cuts the server waits between them)
const say = (s) => { LOG.push(s); console.log(s); };
const fact = (k, v) => say('§ERP_FILM_FACT ' + k + '=' + String(v).replace(/\s+/g, ' ').slice(0, 400));
const CURSOR = `(() => { const go = () => { if (document.getElementById('__fc') || !document.documentElement) return;
  const c = document.createElement('div'); c.id = '__fc';
  c.style.cssText = 'position:fixed;left:-40px;top:-40px;width:24px;height:24px;margin:-3px 0 0 -3px;z-index:2147483647;pointer-events:none;background:url("data:image/svg+xml;utf8,<svg xmlns=%22http://www.w3.org/2000/svg%22 width=%2224%22 height=%2224%22><path d=%22M3 2 L3 18 L7.5 14 L10.5 20.5 L13 19.4 L10.1 13 L16 13 Z%22 fill=%22white%22 stroke=%22black%22 stroke-width=%221.4%22/></svg>") no-repeat';
  document.documentElement.appendChild(c);
  const at = (e) => { c.style.left = e.clientX + 'px'; c.style.top = e.clientY + 'px'; };
  addEventListener('mousemove', at, true);
  addEventListener('mousedown', (e) => { at(e); const r = document.createElement('div');
    r.style.cssText = 'position:fixed;z-index:2147483646;pointer-events:none;border:4px solid #ffb400;border-radius:50%;width:12px;height:12px;left:' + (e.clientX - 6) + 'px;top:' + (e.clientY - 6) + 'px;transition:all .45s ease-out;opacity:1';
    document.documentElement.appendChild(r); requestAnimationFrame(() => { r.style.transform = 'scale(4)'; r.style.opacity = '0'; }); setTimeout(() => r.remove(), 600); }, true); };
  if (document.documentElement) go(); else addEventListener('DOMContentLoaded', go); })();`;

// visible pointer + typed keys (each key press is timed: the key sounds are laid on those instants)
function actor(page, tally) {
  async function glide(loc) {
    ACTS.push(Date.now() / 1000);
    await loc.scrollIntoViewIfNeeded().catch(() => {});
    const b = await loc.boundingBox(); if (!b) return;
    await page.mouse.move(b.x + b.width / 2, b.y + b.height / 2, { steps: 16 }); await sleep(140);
    const c = await page.evaluate(() => { const e = document.getElementById('__fc'); return e ? [parseFloat(e.style.left), parseFloat(e.style.top)] : null; }).catch(() => null);
    tally.n++; if (c && Math.abs(c[0] - (b.x + b.width / 2)) < 3 && Math.abs(c[1] - (b.y + b.height / 2)) < 3) tally.ok++;
  }
  return {
    async click(loc) { await glide(loc); await loc.click(); ACTS.push(Date.now() / 1000); },
    async type(loc, text) { await glide(loc); await loc.click(); await loc.fill(''); for (const ch of String(text)) { KEYS.push(Date.now() / 1000); await page.keyboard.type(ch); await sleep(95); } },
    async key(p, k) { KEYS.push(Date.now() / 1000); await p.keyboard.press(k); },
    async select(loc, value) { await glide(loc); await loc.selectOption(value); ACTS.push(Date.now() / 1000); },
    async beat() {}, async pause(ms) { await sleep(ms || 0); },
  };
}

(async () => {
  const browser = await chromium.launch({ args: ['--no-sandbox', '--disable-gpu'] });
  const srv = await TW.serve(OOTB);
  const sides = {}, errs = [];
  for (const k of ['legacy', 'twin']) {
    const ctx = await browser.newContext({ viewport: VIEW, deviceScaleFactor: 1 }); await ctx.addInitScript(CURSOR);
    const page = await ctx.newPage(); page.on('pageerror', (e) => errs.push(k + ' ' + e.message)); page.on('dialog', (d) => { PAGELOG.push(k + ' DIALOG ' + d.message()); d.accept(); });
    sides[k] = { ctx, page, frames: [], tally: { n: 0, ok: 0 } };
  }
  const logs = []; sides.twin.page.on('console', (m) => { logs.push(m.text()); PAGELOG.push(m.text()); });
  const L = sides.legacy, T = sides.twin;
  const l = LEG.make(L.page, actor(L.page, L.tally), say), t = TW.make(T.page, actor(T.page, T.tally), say, logs);
  const lq = (s) => Promise.resolve(W.lq(s));
  let T0 = null;
  try {
    await t.boot('http://localhost:' + srv.address().port); await t.login(); await l.login();
    const run = { legacy: { before: await W.state(lq) }, twin: { before: await W.state(t.q) } };

    // ── screencasts of both sides on one clock
    for (const k of ['legacy', 'twin']) {
      const s = sides[k], dir = path.join(OUT, 'frames_' + k); fs.mkdirSync(dir, { recursive: true });
      s.cdp = await s.ctx.newCDPSession(s.page);
      s.cdp.on('Page.screencastFrame', (f) => { const fn = path.join(dir, String(s.frames.length).padStart(6, '0') + '.jpg'); fs.writeFileSync(fn, Buffer.from(f.data, 'base64')); s.frames.push({ fn, ts: f.metadata.timestamp });
        s.cdp.send('Page.screencastFrameAck', { sessionId: f.sessionId }).catch(() => {}); });
      await s.cdp.send('Page.startScreencast', { format: 'jpeg', quality: 90, maxWidth: VIEW.width, maxHeight: VIEW.height, everyNthFrame: 1 });
      await s.page.mouse.move(700, 600); await s.page.mouse.move(640, 533);
    }
    T0 = Date.now() / 1000; KEYS.length = 0; ACTS.length = 0;
    const now = () => Date.now() / 1000 - T0;
    const MIN = JSON.parse(process.env.BEAT_MIN || '{}');
    const beat = async (id, note) => { const t0 = now(); say('§ERP_FILM_BEAT id=' + id + ' t=' + t0.toFixed(2) + ' ' + note); const hold = (MIN[id] || 6) - (now() - t0); await sleep(Math.max(0, hold) * 1000);
      say('§ERP_FILM_BEAT id=q_' + id + ' t=' + now().toFixed(2) + ' (silent: the keys are typed)'); };
    const both = async (name) => { const t0 = now(); const n0 = KEYS.length; await Promise.all([l[name](), t[name]()]); ACTS.push(Date.now() / 1000); say('§P2P_FILM step=' + name + ' secs=' + (now() - t0).toFixed(1) + ' keys=' + (KEYS.length - n0)); await sleep(700); };

    fact('sides.open', 'legacy=iDempiere(pilot) twin=SQLite; vendor=' + LEG.VENDOR + ' product=' + LEG.PRODUCT + ' quantity=' + LEG.QTY);
    await beat('p1', 'both logged in');
    await both('po');
    const st = async (side, q, sql) => (await q(sql))[0] || {};
    const doc = (side, tbl, no) => side === 'legacy' ? "SELECT docstatus, documentno FROM " + tbl + " WHERE ad_client_id=11 AND documentno='" + no + "' AND created > now() - interval '30 minutes'" : "SELECT docstatus, documentno FROM " + tbl + " WHERE documentno='" + no + "' AND ad_client_id=11 ORDER BY created DESC LIMIT 1";
    const status = async (tbl, key, cols) => { const a = (await lq(doc('legacy', tbl, l.out[key]).replace('docstatus, documentno', cols)))[0] || {}, b = (await t.q(doc('twin', tbl, t.out[key]).replace('docstatus, documentno', cols)))[0] || {}; fact(key + '.legacy', JSON.stringify(a)); fact(key + '.twin', JSON.stringify(b)); };
    await status('c_order', 'po', 'docstatus, grandtotal'); await beat('p2', 'purchase order completed on both');
    await both('receipt'); await status('m_inout', 'receipt', 'docstatus');
    fact('onhand.delta', 'legacy=' + ((await W.state(lq)).onhand - run.legacy.before.onhand) + ' twin=' + ((await W.state(t.q)).onhand - run.twin.before.onhand));
    await beat('p3', 'receipt completed on both');
    await both('invoice'); await status('c_invoice', 'invoice', 'docstatus, grandtotal'); fact('createfrom.legacy', l.out.createFromRow); fact('createfrom.twin', t.out.createFromRow); await beat('p4', 'invoice completed on both');
    await both('payment'); fact('payment.form', 'legacy PayAmt=' + l.out.payForm.PayAmt + ' twin payamt=' + t.out.payForm.payamt); await status('c_payment', 'payment', 'docstatus, payamt'); await beat('p5', 'payment completed on both');

    // ── the take, judged
    const byNo = (tbl, key, no) => W.lq('SELECT ' + key + ' AS i FROM ' + tbl + " WHERE ad_client_id=11 AND documentno='" + no + "' AND created > now() - interval '30 minutes'");
    const one = (r) => { if (r.length !== 1) throw new Error('legacy document not found once'); return r[0].i; };
    const ids = { po: one(byNo('c_order', 'c_order_id', l.out.po)), receipt: one(byNo('m_inout', 'm_inout_id', l.out.receipt)), invoice: one(byNo('c_invoice', 'c_invoice_id', l.out.invoice)), payment: one(byNo('c_payment', 'c_payment_id', l.out.payment)) };
    await sleep(4000);
    run.legacy.docs = await W.documents(lq, ids); run.legacy.after = await W.state(lq);
    run.twin.docs = await W.documents(t.q, { po: t.out.poId, receipt: t.out.rcId, invoice: t.out.invId, payment: t.out.payId }); run.twin.after = await W.state(t.q);
    run.legacy.labels = { receipt_order_line: l.out.rcLine.C_OrderLine_ID, create_lines_row: l.out.createFromRow, payment_invoice: l.out.payForm.C_Invoice_ID };
    run.twin.labels = { receipt_order_line: t.out.rcLine.c_orderline_id, create_lines_row: t.out.createFromRow, payment_invoice: t.out.payForm.c_invoice_id };
    run.legacy.documentno = { po: l.out.po, receipt: l.out.receipt, invoice: l.out.invoice, payment: l.out.payment }; run.twin.documentno = { po: t.out.po, receipt: t.out.receipt, invoice: t.out.invoice, payment: t.out.payment };
    fs.writeFileSync(path.join(OUT, 'take_values.json'), JSON.stringify(run, null, 1));
    const c = W.compare(run.legacy, run.twin);
    const rows = Object.keys(c.rows).sort(), total = rows.reduce((a, n) => a + c.rows[n].n, 0);
    c.diffs.forEach((d) => say('§P2P_UI_DIFF ' + d));
    rows.forEach((n) => say('§P2P_UI_ROW ' + n + ' values=' + c.rows[n].n + ' differ=' + c.rows[n].bad));
    const before = fs.readFileSync(BEFORE, 'utf8'), bm = /§P2P_UI_VERDICT \w+ rows=\S+ values=(\d+)\/(\d+)/.exec(before), bq = /§P2P_UI_DIFF P6 currentqty_delta\[101\] legacy="(\d+)" twin="(\d+)"/.exec(before);
    fact('verdict', (c.diffs.length ? 'FAIL' : 'PASS') + ' values=' + (total - c.diffs.length) + '/' + total);
    fact('before_fix', 'values differing=' + (Number(bm[2]) - Number(bm[1])) + ' of ' + bm[2] + ' cost quantity added: legacy=' + bq[1] + ' twin=' + bq[2]);
    if (c.diffs.length) throw new Error('the take is not equal: ' + c.diffs.slice(0, 3).join(' | '));

    // ── cards (post-composited over the still panels; values from this take)
    const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;');
    const card = await (await browser.newContext({ viewport: { width: 1920, height: 880 } })).newPage();
    const shot = async (name, body, h) => { await card.setViewportSize({ width: 1920, height: h || 880 }); await card.setContent('<html><body style="margin:0;background:#000;color:#eceff2;font:30px \'Noto Sans\',\'DejaVu Sans\',sans-serif;width:1920px;height:' + (h || 880) + 'px;overflow:hidden">' + body + '</body></html>');
      const over = await card.evaluate(() => document.body.scrollHeight - document.body.clientHeight); say('§P2P_FILM card=' + name + ' overflow_px=' + Math.max(0, over)); await card.screenshot({ path: path.join(OUT, name + '.png') }); };
    const head = (k, title) => '<div style="padding:34px 120px 0"><div style="color:#ff8c1a;letter-spacing:5px;font-weight:700;font-size:26px">' + k + '</div><div style="font-size:52px;font-weight:700;margin:8px 0 20px">' + title + '</div>';
    const money = (v) => Number(v || 0) ? Number(v).toFixed(2) : '';
    const DOCS = [['Material Receipt', 'P2.books_receipt'], ['Vendor Invoice', 'P3.books_invoice'], ['Matched Invoice', 'P3.books_matchinv'], ['Payment', 'P4.books_payment'], ['Allocation', 'P4.books_allocation']];
    let tr = '', n101 = 0;
    for (const [title, k] of DOCS) {
      const pick = (x) => x.docs[k].filter((r) => Number(r.c_acctschema_id) === 101).map((r) => ({ a: r.account, d: money(r.amtacctdr), c: money(r.amtacctcr) })).sort((p, q) => (p.a + p.d) < (q.a + q.d) ? -1 : 1);
      const A = pick(run.legacy), B = pick(run.twin); n101 += A.length;
      A.forEach((r, i) => { const s = B[i] || {}; tr += '<tr style="' + (i === 0 ? 'border-top:1px solid #444' : '') + '"><td style="color:#9aa4ad">' + (i === 0 ? title : '') + '</td><td>' + esc(r.a) + '</td><td class=n>' + r.d + '</td><td class=n>' + r.c + '</td><td style="border-left:2px solid #4fc3f7;padding-left:30px">' + esc(s.a || '') + '</td><td class=n>' + (s.d || '') + '</td><td class=n>' + (s.c || '') + '</td></tr>'; });
      fact('books.' + k, 'legacy=' + JSON.stringify(A) + ' twin=' + JSON.stringify(B));
    }
    await shot('card_books', head('THE BOOKS · SCHEMA IN US DOLLARS', 'Legacy iDempiere | SQLite twin') + '<style>td{padding:5px 22px;font-size:28px}.n{text-align:right;width:130px}th{font-size:22px;color:#4fc3f7;padding:4px 22px;text-align:left}</style><table style="border-collapse:collapse;width:100%"><tr><th>Document</th><th>Account</th><th>Debit</th><th>Credit</th><th style="padding-left:30px">Account</th><th>Debit</th><th>Credit</th></tr>' + tr + '</table></div>');
    const NAMES = { P1: 'Purchase order, line, tax', P2: 'Receipt, line, books', P3: 'Invoice, line, tax, matching, books', P4: 'Payment, allocation, books', P5: 'Stock, partner balance, last price', P6: 'Average cost', P7: 'Order, line and invoice identifiers' };
    await shot('card_verdict', head('SAME DOCUMENTS, SAME BOOKS', (total - c.diffs.length) + ' of ' + total + ' values equal') + '<style>td{padding:9px 40px 9px 0;font-size:32px}</style><table>' + rows.map((r) => '<tr><td>' + NAMES[r] + '</td><td style="text-align:right">' + c.rows[r].n + '</td><td style="color:#7bd88f">' + (c.rows[r].bad ? c.rows[r].bad + ' differ' : 'all equal') + '</td></tr>').join('') + '</table><div style="margin-top:26px;color:#9aa4ad;font-size:27px">Columns of every document, match row and accounting line; two accounting schemas. Before the fixes: ' + (Number(bm[2]) - Number(bm[1])) + ' of ' + bm[2] + ' differed.</div></div>');
    await shot('card_cost', head('THE ONE THAT MATTERED', 'Average cost: quantity added by this purchase') + '<style>td,th{padding:16px 70px 16px 0;font-size:44px;text-align:left}th{color:#4fc3f7;font-size:28px}</style><table><tr><th>Legacy iDempiere</th><th>SQLite twin, before</th><th>SQLite twin, now</th></tr><tr><td style="color:#4fc3f7">+' + bq[1] + '</td><td style="color:#ff6b78">+' + bq[2] + '</td><td style="color:#7bd88f">+' + (Number(run.twin.after.cost[0].currentqty) - Number(run.twin.before.cost[0].currentqty)) + '</td></tr></table><div style="margin-top:40px;color:#c9d1d9;font-size:30px;max-width:1500px">Completing the vendor invoice read the cost history from before the receipt and wrote the old quantity back.<br>Records made in this session carry negative ids, and the history was sorted by id.</div></div>');
    const PRS = process.env.FILM_PRS || '';
    const steps = ['SQLite vs iDempiere parity: the same task run side by side', 'Smell out the gaps: every difference is logged', 'Fix them the iDempiere way, then prove it again', 'Move on to the next task', 'Your turn: suggest an important task for us to check'];
    const guide = 'https://red1oon.github.io/BIMCompiler/ERPUserGuide/#6-purchase-order-receipt-vendor-invoice-match';
    const g = cp.execFileSync('curl', ['-s', '-m', '30', '-w', '\n%{http_code}', guide.split('#')[0]]).toString();
    say('§FILM_GUIDE url=' + guide + ' http=' + g.trim().split('\n').pop() + ' anchor=' + (g.includes('id="' + guide.split('#')[1] + '"') ? 'Y' : 'N'));
    await shot('card_method', head('HOW THIS FILM IS MADE', '') + '<div style="margin-top:-8px">' + steps.map((s, i) => '<div style="display:flex;gap:28px;align-items:baseline;margin:6px 0"><span style="color:#4fc3f7;font-size:48px;font-weight:700;width:50px">' + (i + 1) + '</span><span style="font-size:36px">' + s + '</span></div>').join('') +
      '</div><div style="margin-top:26px;font-size:23px;color:#aeb8c2;line-height:1.55">Learned from iDempiere source: PO.setProcessedOn, MPayment.beforeSave, Doc_MatchInv.createMatchInvCostDetail, MLookupFactory.getDisplayColumn, X_C_InvoiceLine.setAD_OrgTrx_ID.<br>Proof: W-P2P-UI PASS ' + (total - c.diffs.length) + '/' + total + (PRS ? ' · ' + PRS : '') + '.<br>Waiting for the server is cut from both sides together.<br>Guide: ' + guide + '<br>MIT licensed, github.com/red1oon · red1org@gmail.com<br>Key sounds: eklee, OpenGameArt, CC BY 3.0 · Voices: AI-generated (Kokoro, local)</div></div>');
    await beat('p6', 'books card'); await beat('p7', 'verdict card'); await beat('p8', 'cost card'); await beat('p9', 'method card');
    await sleep(800);
    say('§ERP_FILM_BEAT id=end t=' + now().toFixed(2) + ' ');
    say('§ERP_FILM_CURSOR clicks=' + (L.tally.n + T.tally.n) + ' cursorOnTarget=' + (L.tally.ok + T.tally.ok) + ' legacy=' + L.tally.ok + '/' + L.tally.n + ' twin=' + T.tally.ok + '/' + T.tally.n);
    say('§P2P_FILM pageErrors=' + errs.length + ' ' + errs.slice(0, 2).join(' | '));
  } catch (e) { say('§ERP_FILM_ERROR ' + e.message.split('\n')[0]); }

  for (const k of ['legacy', 'twin']) if (sides[k].cdp) await sides[k].cdp.send('Page.stopScreencast').catch(() => {});
  const endTs = Date.now() / 1000; await sleep(300);
  fs.writeFileSync(path.join(OUT, 'keys.json'), JSON.stringify(KEYS.map((k) => +(k - T0).toFixed(3))));
  fs.writeFileSync(path.join(OUT, 'acts.json'), JSON.stringify(ACTS.map((a) => +(a - T0).toFixed(3))));
  fs.writeFileSync(path.join(OUT, 'erp_film.page.log'), PAGELOG.join('\n') + '\n');
  if (T0 !== null) for (const k of ['legacy', 'twin']) {
    const all = sides[k].frames, before = all.filter((f) => f.ts <= T0), fr = [before[before.length - 1] || all[0], ...all.filter((f) => f.ts > T0)];
    const lines = [];
    fr.forEach((f, i) => { const a = i === 0 ? T0 : f.ts, b = i + 1 < fr.length ? fr[i + 1].ts : endTs; lines.push("file '" + f.fn + "'", 'duration ' + Math.max(b - a, 0.001).toFixed(4)); });
    lines.push("file '" + fr[fr.length - 1].fn + "'");
    fs.writeFileSync(path.join(OUT, 'frames_' + k + '.txt'), lines.join('\n') + '\n');
    cp.execFileSync('ffmpeg', ['-v', 'error', '-y', '-f', 'concat', '-safe', '0', '-i', path.join(OUT, 'frames_' + k + '.txt'), '-vf', 'fps=24,scale=960:800:flags=lanczos,format=yuv420p', '-t', (endTs - T0).toFixed(3), '-c:v', 'libx264', '-crf', '17', '-preset', 'medium', path.join(OUT, k + '.mp4')]);
    say('§P2P_FILM side=' + k + ' frames=' + fr.length + ' dur=' + (endTs - T0).toFixed(2));
  }
  fs.writeFileSync(path.join(OUT, 'erp_film.log'), LOG.join('\n') + '\n');
  await browser.close(); srv.close();
  process.exit(LOG.some((x) => /§ERP_FILM_ERROR/.test(x)) ? 1 : 0);
})();
