// ⚠ DO NOT REMOVE — FILM 7 (ANTI PHISHING QR SCANNER), stage `fil7` of facts.js (FILM=7). READ out7/facts.log AFTER EVERY RUN; an exit code is not evidence. Plan: bim-compiler prompts/FILM_KILLER_FRONT_DOOR.md "FILM 7";
// feature: prompts/SHEET_FRONT_DOOR.md §49 / §49.1 / §49.2 (a bubble on any code says what it holds, before anything opens), live W-CODE-BUBBLE (pdf/tests/witness_code_bubble.js: its payload shapes and its way of pointing are copied here).
// THE PAGES ARE MADE for the film, here, in the temp folder (never committed): plain one-page letters drawn with pdf-lib (bim-ootb's vendored copy, via pdf/tests/code_fixture.js), each with ONE QR code drawn by code_fixture.addQr as an embedded picture (the vector form of 2,760 small squares was NOT found by the live page's whole-page jsQR pass on this layout: §PDFCODES-PAGE paths=2760 found=0, first dry run)
// (qrcode-generator 1.4.4, MIT, a test-only dependency, hash-checked). Every address is a RESERVED test name / address (192.0.2.x TEST-NET-1 of RFC 5737, the .example names of RFC 2606, the +1 555 01xx fiction numbers); no real brand, courier,
// bank, shop or person is named; the payment code is PayNet's own published DuitNow V1.5 "Example 1" (the witness's copy: its merchant QRCSDNBHD / BANGI is PayNet's example), and its doctored copy changes the amount and keeps the CRC.
// On the LIVE PDF page: a real file chooser opens each file, the real mouse is moved onto the code's target (.codehit) and RESTS there; the bubble (#code-bubble) is pictured; NOTHING is clicked: no link, no Show, no Copy.
// While pointing, every request of the page and every new tab is counted (pg.__req of facts.js; the browser's targetcreated): the film may say "nothing was opened" only if that count is 0 (d.f7NoRequests).
// The bubble's words are the page's own (§CODE-BUBBLE words="..." and the bubble's innerText), compared with code_formats.decode() of the same bytes in node (d.f7WordsEqual).
'use strict';
module.exports = async function run(C) {
  const { out, L, J, sleep, OOTB, tmp, fs, path, newPage, logFrom, waitLog, shot, pick, stat, VP, br } = C;
  const FX = require(path.join(OOTB, 'pdf/tests/code_fixture.js')), CFm = require(path.join(OOTB, 'pdf/code_formats.js')), PDFLib = FX.PDFLib, sha = (b) => require('crypto').createHash('sha256').update(b).digest('hex').slice(0, 12);
  const f7 = out.f7 = { files: {}, beats: {} };
  const CACHE = path.join(require('os').homedir(), '.cache', 'bim_film4_codes'), C0 = await FX.ensureCorpus(CACHE); if (!C0.encoder.ok) throw new Error('the QR encoder was not fetched / its hash differs: ' + C0.encoder.why);
  f7.encoder = { name: 'qrcode-generator 1.4.4', ok: C0.encoder.ok, sha256: C0.encoder.sha256, licence: FX.MAN.encoder.licence, role: 'test-only: draws the QR codes of the MADE pages' };
  // ---- the payloads (reserved test names only) ----
  const tl = (i, v) => i + String(v.length).padStart(2, '0') + v;
  const PAY_BODY = tl('00', '02') + tl('01', '11') + tl('26', tl('00', 'A0000006150001') + tl('01', '501664') + tl('02', '123456789')) + tl('52', '9999') + tl('53', '458') + tl('54', '10.00') + tl('58', 'MY') + tl('59', 'QRCSDNBHD') + tl('60', 'BANGI') + '6304';
  const PAY = PAY_BODY + '343F', PAY_BAD = PAY.replace('5405' + '10.00', '5405' + '90.00');   // PayNet DuitNow V1.5 Example 1 (CRC 343F as PayNet prints it); the copy: the amount changed, the CRC kept
  const PUNY_HOST = require('url').domainToASCII('mybаnk.example');   // "mybank.example" with a CYRILLIC small a (U+0430): a look-alike of a generic word, no brand
  const P = {
    p1: { file: 'delivery_notice.pdf', title: 'Delivery notice', lines: ['We tried to deliver your parcel today, but nobody was at home.', 'Your parcel is held at our depot.', 'Scan the code to pay the re-delivery fee.', 'Unpaid parcels are returned to the sender.'], payload: 'http://redelivery.example@192.0.2.10/pay-fee', kind: 'url' },
    p2: { file: 'account_notice.pdf', title: 'Account notice', lines: ['Unusual sign-in activity was noticed on your account.', 'Scan the code and log in to keep your account open.', 'If you do not log in, your account will be closed.'], payload: 'https://' + PUNY_HOST + '/login', kind: 'url' },
    p3a: { file: 'invoice_pay.pdf', title: 'Invoice', lines: ['Invoice for services.', 'Amount due: MYR 10.00', 'Pay with the payment code on this page.'], payload: PAY, kind: 'emvco' },
    p3b: { file: 'invoice_pay_copy.pdf', title: 'Invoice', lines: ['Invoice for services.', 'Amount due: MYR 10.00', 'Pay with the payment code on this page.'], payload: PAY_BAD, kind: 'emvco' },
    p4: { file: 'cafe_wifi.pdf', title: 'Free Wi-Fi', lines: ['Welcome to our cafe.', 'Scan the code to join our guest network.'], payload: 'WIFI:T:WPA;S:Cafe Guest;P:s3cret-pass-9;;', kind: 'wifi' },
    p5: { file: 'prize_notice.pdf', title: 'You have won', lines: ['Congratulations!', 'Scan the code to claim your prize.'], payload: 'SMSTO:+15555550100:Reply YES to claim your prize', kind: 'unknown' }
  };
  const MADE_NOTE = 'Made for a film. Every name and address in it is a reserved test name.';
  // a plain one-page letter: the text on the left half, the code on the right half at the same height (so one picture shows both); a footer says it is made
  async function letter(o) {
    const doc = await PDFLib.PDFDocument.create(), page = doc.addPage([595, 842]), f = await doc.embedFont(PDFLib.StandardFonts.Helvetica), fb = await doc.embedFont(PDFLib.StandardFonts.HelveticaBold);
    page.drawText(o.title, { x: 50, y: 770, size: 22, font: fb }); let y = 738;
    const wrap = (t, w) => { const out = []; let cur = ''; t.split(' ').forEach(x => { const n = cur ? cur + ' ' + x : x; if (f.widthOfTextAtSize(n, 12) > w && cur) { out.push(cur); cur = x; } else cur = n; }); if (cur) out.push(cur); return out; };
    o.lines.forEach(t => { wrap(t, 300).forEach(s => { page.drawText(s, { x: 50, y, size: 12, font: f }); y -= 17; }); y -= 6; });
    page.drawText(MADE_NOTE, { x: 50, y: 50, size: 8, font: f, color: PDFLib.rgb(0.4, 0.4, 0.4) });
    const bytes = new Uint8Array(await doc.save({ useObjectStreams: false }));
    return FX.addQr(bytes, o.payload, { enc: C0.encoder.path, as: 'image', x: 395, y: 625, size: 150, page: 0 });
  }
  for (const id of Object.keys(P)) { const o = P[id], b = await letter(o); fs.writeFileSync(path.join(tmp, o.file), b); const dec = CFm.decode(o.payload);
    f7.files[id] = { file: o.file, bytes: b.length, sha: sha(b), payload: o.payload, expectFormat: o.kind, decodeWords: dec.words, decodeId: dec.id, title: o.title, lines: o.lines, made: 'MADE for this film (pdf-lib + qrcode-generator, temp folder, never committed)' };
    if (dec.id !== o.kind) throw new Error('the payload of ' + id + ' does not decode as ' + o.kind + ' in node: ' + dec.id); }
  f7.payNote = 'PayNet DuitNow QR Merchant-Presented Mode V1.5, Example 1 (the witness W-CODE-BUBBLE N1 copy, CRC 343F); the copy changes the amount 10.00 -> 90.00 and keeps the CRC';
  L('made: ' + J(Object.keys(f7.files).map(k => [k, f7.files[k].file, f7.files[k].bytes, f7.files[k].payload])));
  // ---- the live PDF page ----
  const pg = await newPage('pdf/index.html', VP, 'pdf7'); await pg.waitForFunction(() => window.PdfPage && document.getElementById('b-open'), { timeout: 30000 }); await sleep(800);
  let tabs = 0; const onTarget = () => { tabs++; }; br.on('targetcreated', onTarget);
  await shot(pg, 'b1_empty', 'the PDF page, empty, before a file is opened', 'head');
  // the letter's band: from just above its title to just below its code (pdf points from the page top: title 56, code 67-217), the page's own width at the lower frame's shape (1500 x 419)
  const pageClip = async () => { const r = await pg.evaluate(() => { const e = document.querySelector('.pg[data-p="1"]'), b = e.getBoundingClientRect(); return { x: b.left + scrollX, y: b.top + scrollY, w: b.width }; }), k = r.w / 595, R = 1500 / 419;
    const w = Math.min(1500, r.w + 20), h = w / R; return { x: Math.round(Math.max(0, r.x - 10)), y: Math.round(r.y + 46 * k), width: Math.round(w), height: Math.round(h) }; };   // the page only (no side panel): title top 56 pt to code 210 pt
  const bubbleClip = async () => { const r = await pg.evaluate(() => { const t = document.querySelector('.codehit.sel'), b = document.getElementById('code-bubble'); if (!t || !b || b.hidden) return null; const a = t.getBoundingClientRect(), z = b.getBoundingClientRect(); return { x0: Math.min(a.left, z.left), y0: Math.min(a.top, z.top), x1: Math.max(a.right, z.right), y1: Math.max(a.bottom, z.bottom), pl: document.querySelector('.pg[data-p="1"]').getBoundingClientRect().left, pt: document.querySelector('.pg[data-p="1"]').getBoundingClientRect().top, pw: document.querySelector('.pg[data-p="1"]').getBoundingClientRect().width, sx: scrollX, sy: scrollY }; });
    if (!r) throw new Error('no bubble open to picture'); const R = 1500 / 419, L0 = Math.max(0, r.pl - 10), WM = 1500 - L0; let x0 = r.x0 - 18, y0 = Math.min(r.y0 - 14, r.pt + 46 * r.pw / 595), w = r.x1 - r.x0 + 36, h = r.y1 + 14 - y0;   // the top edge starts ABOVE the letter's title (56-77 pt incl. descenders): dry run 3 cut the descender of "Delivery"   // never left of the page: the side panel's text would be cut at the top edge (dry run 2: "This PDF has no outline" cut)
    if (w / h < R) { const w2 = Math.min(WM, h * R); x0 = Math.max(L0, Math.min(1500 - w2, x0 - (w2 - w) / 2)); w = w2; } else { const h2 = w / R; y0 = Math.max(0, y0 - (h2 - h) / 2); h = h2; }   // a bubble too tall for the shape keeps its height: the frame letterboxes it
    return { x: Math.round(x0 + r.sx), y: Math.round(y0 + r.sy), width: Math.round(w), height: Math.round(h) }; };
  const SID = (id) => id.replace(/^p/, 's');   // the stills are s1_page, s1_bubble ...: an id starting "p<digit>" is a PHONE still in facts.js shot() (its dark-share crop), first rc1 run failed on it
  for (const id of Object.keys(P)) {
    const o = P[id], fx = f7.files[id], beat = f7.beats[id] = {}; pg.__fileTag = id;
    const n = await pick(pg, path.join(tmp, o.file)); beat.read = await waitLog(pg, /^§PDFCODES-(READ|ERROR)/, n, 120000); await waitLog(pg, /^§PDFED-OPEN ok=true/, n, 30000);
    await pg.waitForFunction(() => document.querySelectorAll('.codehit').length > 0, { timeout: 30000 }).catch(() => {}); await sleep(1800);
    beat.show = logFrom(pg, /^§PDFCODES-SHOW /, n); beat.targets = await pg.$$eval('.codehit', a => a.map(t => t.dataset.format)); beat.stat = await stat(pg); beat.say = await pg.$eval('#codes-say', e => e.textContent).catch(() => '');
    L(id + ' opened: ' + beat.read + ' | targets ' + J(beat.targets) + ' | ' + beat.show.join(' | ').slice(0, 300));
    if (beat.targets.length !== 1) throw new Error(id + ': the page shows ' + beat.targets.length + ' code targets, the film needs exactly one');
    if (id !== 'p3b') await shot(pg, SID(id) + '_page', 'the page made for this film: ' + o.title, await pageClip());
    if (id === 'p1') { const midY = await pg.evaluate(() => { const e = document.querySelector('.pg[data-p="1"]'), b = e.getBoundingClientRect(); return b.top + scrollY + 64 * b.width / 595; }), rc = await C.topCanvas(pg, midY, 0);   // the letter's title runs 56-72 pt from the page top: a crop whose top edge cuts it must measure as cut
      out.topControl.push({ kind: 'canvas', what: 'a crop whose top edge runs through the middle of the letter title', y: Math.round(midY), cutThrough: rc.cut, above: rc.above, below: rc.below }); L('§FILM_TOP_CONTROL canvas: a deliberately mis-cropped still (top edge through the middle of the title) measures cutThrough=' + rc.cut + ' (must be above 0) textRunsAbove=' + rc.above + ' textRunsBelow=' + rc.below); }
    // ---- POINT: the real mouse onto the target, and it rests there; nothing is clicked ----
    const box = await pg.$eval('.codehit', t => { const r = t.getBoundingClientRect(); return { x: r.left + r.width / 2, y: r.top + r.height / 2 }; }), reqBefore = pg.__req.length, tabsBefore = tabs, urlBefore = pg.url(), nb = pg.__log.length;
    await pg.mouse.move(Math.max(5, box.x - 260), Math.max(5, box.y - 160), { steps: 3 }); await pg.mouse.move(box.x, box.y, { steps: 12 }); beat.bubbleLog = await waitLog(pg, /^§CODE-BUBBLE i=/, nb, 8000); await sleep(600);
    beat.bubble = await pg.evaluate(() => { const b = document.getElementById('code-bubble'); if (!b || b.hidden) return null; return { text: b.innerText, title: (b.querySelector('.t') || {}).textContent, notes: Array.from(b.querySelectorAll('.n')).map(x => x.textContent), rows: Array.from(b.querySelectorAll('tr')).map(tr => Array.from(tr.children).map(td => td.textContent)), raw: (b.querySelector('.raw') || {}).textContent, links: Array.from(b.querySelectorAll('a')).map(a => ({ href: a.getAttribute('href'), text: a.textContent, target: a.target, rel: a.rel })), buttons: Array.from(b.querySelectorAll('button')).map(x => x.textContent), lim: Array.from(b.querySelectorAll('.lim')).map(x => x.textContent), hoverSel: !!document.querySelector('.codehit.sel') }; });
    if (!beat.bubble) throw new Error(id + ': no bubble opened by pointing (' + beat.bubbleLog + ')');
    await shot(pg, SID(id) + '_bubble', 'the pointer rests on the code: the bubble says ' + (beat.bubble.title || ''), await bubbleClip());
    const still = await pg.evaluate(() => { const b = document.getElementById('code-bubble'); return !!b && !b.hidden; });
    beat.pointing = { requests: pg.__req.slice(reqBefore), tabs: tabs - tabsBefore, urlSame: pg.url() === urlBefore, bubbleStillOpenAfterThePicture: still, mouse: box };
    beat.wordsLog = (/ words="(.*)"$/.exec(beat.bubbleLog || '') || [])[1] || null; beat.wordsEqual = beat.wordsLog === fx.decodeWords;
    L('§FILM7_POINT beat=' + id + ' format=' + ((/format=(\w+)/.exec(beat.bubbleLog || '') || [])[1]) + ' requestsWhilePointing=' + beat.pointing.requests.length + ' tabs=' + beat.pointing.tabs + ' urlSame=' + beat.pointing.urlSame + ' wordsEqualDecode=' + beat.wordsEqual + ' notes=' + J(beat.bubble.notes) + ' links=' + J(beat.bubble.links));
    await pg.mouse.move(5, 5, { steps: 4 }); await sleep(700);
  }
  br.off('targetcreated', onTarget); f7.pdfErrors = pg.__errs.slice(); await pg.close();
  // ---- the live witness of the feature (this build's witnesses.sh run, W-CODE-BUBBLE against the live site) ----
  const W = process.env.WITD && fs.existsSync(path.join(process.env.WITD, 'w_codebub_live.log')) ? fs.readFileSync(path.join(process.env.WITD, 'w_codebub_live.log'), 'utf8') : '', wv = /§CODEBUB-VERDICT PASS judged=(\d+) failed=(\d+)/.exec(W) || [], b4 = /key=B4 OK rule="([^"]*)"/.exec(W);
  f7.witness = { judged: +wv[1], failed: +wv[2], line: wv[0] || null, b4: b4 ? b4[1] : null, live: /CODEBUB_URL|red1oon\.github\.io/.test(W) || !!process.env.WITD };
  L('§FILM7_WITNESS ' + J(f7.witness));
  // ---- derived facts (each is what it says; guard.js reads them) ----
  const d = out.d, B = f7.beats, bt = (id) => (B[id] && B[id].bubble) || { notes: [], rows: [], links: [], text: '', buttons: [], lim: [] }, row = (id, k) => (bt(id).rows.filter(r => r[0] === k)[0] || [])[1];
  const allReq = Object.keys(B).reduce((s, k) => s + B[k].pointing.requests.length, 0), allTabs = Object.keys(B).reduce((s, k) => s + B[k].pointing.tabs, 0);
  d.f7Made = f7.encoder.ok && Object.keys(f7.files).length === 6;
  d.f7Pointed = Object.keys(B).filter(k => B[k].bubble && B[k].bubble.hoverSel).length;
  d.f7Requests = allReq; d.f7Tabs = allTabs; d.f7NoRequests = allReq === 0 && allTabs === 0 && Object.keys(B).every(k => B[k].pointing.urlSame) && d.f7Pointed === 6;
  d.f7WordsEqual = Object.keys(B).every(k => B[k].wordsEqual === true);
  const u1 = bt('p1'); d.f7P1 = /format=url/.test(B.p1.bubbleLog) && u1.text.indexOf(P.p1.payload) >= 0 && u1.notes.some(n => /It is http, not https/.test(n)) && u1.notes.some(n => /bare IP number \(192\.0\.2\.10\)/.test(n)) && u1.notes.some(n => /user name before "@" \("redelivery\.example"\); the site it really goes to is 192\.0\.2\.10/.test(n))
    && u1.links.length === 1 && u1.links[0].href === new URL(P.p1.payload).href && u1.links[0].target === '_blank' && /noopener/.test(u1.links[0].rel);
  const u2 = bt('p2'); d.f7P2 = /format=url/.test(B.p2.bubbleLog) && u2.notes.some(n => n.indexOf('reads "mybаnk.example"') >= 0 && /letters from another alphabet can look like familiar ones/.test(n)) && u2.text.indexOf(PUNY_HOST) >= 0;
  d.f7P3 = /format=emvco/.test(B.p3a.bubbleLog) && row('p3a', 'pay to') === 'QRCSDNBHD' && row('p3a', 'city') === 'BANGI' && row('p3a', 'amount') === 'MYR 10.00' && row('p3a', 'check digits') === 'match its content';
  d.f7P3b = /format=emvco/.test(B.p3b.bubbleLog) && row('p3b', 'amount') === 'MYR 90.00' && /^DO NOT match its content: the code was damaged or altered$/.test(row('p3b', 'check digits') || '') && bt('p3b').notes.some(n => /do not match its content: the code was damaged or altered after it was made/.test(n));
  const w4 = bt('p4'); d.f7P4 = /format=wifi/.test(B.p4.bubbleLog) && row('p4', 'network') === 'Cafe Guest' && w4.text.indexOf('s3cret-pass-9') < 0 && w4.buttons.indexOf('Show') >= 0 && w4.lim.some(x => /A network's NAME says nothing about who runs it\./.test(x));
  const w5 = bt('p5'); d.f7P5 = /format=unknown/.test(B.p5.bubbleLog) && /A code this page does not know/.test(w5.text) && w5.raw === P.p5.payload && w5.links.length === 0;
  d.f7Ringgit = 10; d.f7RinggitChanged = 90; d.f7Judged = f7.witness.judged; d.f7Witness = f7.witness.failed === 0 && f7.witness.judged > 0 && !!f7.witness.b4;
  d.f7NoErrors = f7.pdfErrors.length === 0;
  L('§FILM7_FACTS ' + J({ pointed: d.f7Pointed, requestsWhilePointing: allReq, tabs: allTabs, wordsEqual: d.f7WordsEqual, p1: d.f7P1, p2: d.f7P2, p3: d.f7P3, p3b: d.f7P3b, p4: d.f7P4, p5: d.f7P5, witness: f7.witness.line }));
};
