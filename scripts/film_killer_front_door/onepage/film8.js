// ⚠ DO NOT REMOVE — FILM 8 (EDITING BASICS), stage `fil8` of facts.js (FILM=8). READ out8/facts.log AFTER EVERY RUN; an exit code is not evidence. Plan: bim-compiler prompts/FILM_KILLER_FRONT_DOOR.md "FILM 8";
// features: prompts/PDF_EDITING_BASICS.md E1 (any page), E2 (add text), E3a (adjust a picture), E3b (insert a picture / signature), E4 (fill a form); their witnesses (pdf/tests/witness_edit_pages, add_text, pictures_a, pictures_b, form_fill).
// THE FILES ARE MADE for the film, here, in the temp folder (never committed): the 3-page ledger of pdf/tests/pages_fixture.js, a one-page order form with a picture and a pale band drawn here with bim-ootb's vendored pdf-lib, the soft-masked picture page of pictures_fixture.raw('alpha'),
// the signature PNG of pictures_fixture.sigPng(), a one-page fillable form drawn here with pdf-lib's form API, and the same form made XFA-style by forms_fixture.xfa(). No owner file, no corpus file is opened by this film.
// On the LIVE PDF page: real file choosers, real mouse and keyboard; every claim the film makes is a value read from the page's own § lines / DOM, or from the downloaded file read by poppler (pdftotext) in node.
// Stills are the top 419 px of the 1500-px window (toolbar + side panel + the page band); the page is scrolled (the inner scroller #pages) with captureBeyondViewport off (facts.js shot: pg.__noBeyond).
'use strict';
module.exports = async function run(C) {
  const { out, L, J, sleep, OOTB, tmp, fs, path, cp, newPage, logFrom, waitLog, shot, pick, stat, VP, br, BASE, topCanvas, typeOn, cellSel, download } = C;
  const crypto = require('crypto'), sha = (b) => crypto.createHash('sha256').update(b).digest('hex').slice(0, 12), HOSTX = new URL(BASE).host;
  const PFX = require(path.join(OOTB, 'pdf/tests/pictures_fixture.js')), PGX = require(path.join(OOTB, 'pdf/tests/pages_fixture.js')), FFX = require(path.join(OOTB, 'pdf/tests/forms_fixture.js')), PDFLib = require(path.join(OOTB, 'pdf/lib/pdf-lib/pdf-lib.min.js'));
  const f8 = out.f8 = { files: {}, beats: {} }, d = out.d, CLIP = { x: 0, y: 0, width: 1500, height: 419 };
  // ---- the made files ----
  const MADE_NOTE = 'Made for a film. Every name in it is invented.';
  async function orderPdf() {   // one page: heading, a picture (the 4-colour test picture), a pale band where an inserted signature lands (the page centre), a footer
    const doc = await PDFLib.PDFDocument.create({ updateMetadata: false }), page = doc.addPage([595, 842]), f = await doc.embedFont(PDFLib.StandardFonts.Helvetica), fb = await doc.embedFont(PDFLib.StandardFonts.HelveticaBold);
    page.drawText('Delivery order', { x: 60, y: 770, size: 22, font: fb }); ['Goods: twelve garden chairs.', 'Deliver on Friday morning, to the side gate.', 'Please sign below to confirm.'].forEach((t, i) => page.drawText(t, { x: 60, y: 735 - i * 20, size: 12, font: f }));
    page.drawImage(await doc.embedPng(PFX.quadPng()), { x: 100, y: 600, width: 128, height: 96 });
    page.drawRectangle({ x: 200, y: 395, width: 200, height: 52, color: PDFLib.rgb(0.85, 0.9, 1) }); page.drawText('Signed:', { x: 60, y: 417, size: 12, font: f });
    page.drawText(MADE_NOTE, { x: 60, y: 50, size: 8, font: f, color: PDFLib.rgb(0.4, 0.4, 0.4) });
    return new Uint8Array(await doc.save({ useObjectStreams: false }));
  }
  async function formPdf() {   // one page, three fields near the top: a text field, a check box, a two-way choice (radio)
    const doc = await PDFLib.PDFDocument.create({ updateMetadata: false }), page = doc.addPage([595, 842]), f = await doc.embedFont(PDFLib.StandardFonts.Helvetica), fb = await doc.embedFont(PDFLib.StandardFonts.HelveticaBold), form = doc.getForm();
    page.drawText('Visitor registration', { x: 60, y: 770, size: 22, font: fb }); const lab = (t, x, y) => page.drawText(t, { x, y, size: 12, font: f });
    lab('Name', 60, 706); const t = form.createTextField('name'); t.addToPage(page, { x: 110, y: 700, width: 200, height: 22 }); t.setFontSize(12);
    lab('I agree to the house rules', 130, 666); const c = form.createCheckBox('agree'); c.addToPage(page, { x: 60, y: 660, width: 16, height: 16 });
    lab('Visit', 60, 626); lab('short', 150, 626); lab('long', 250, 626); const r = form.createRadioGroup('visit'); r.addOptionToPage('short', page, { x: 110, y: 622, width: 14, height: 14 }); r.addOptionToPage('long', page, { x: 210, y: 622, width: 14, height: 14 });
    page.drawText(MADE_NOTE, { x: 60, y: 50, size: 8, font: f, color: PDFLib.rgb(0.4, 0.4, 0.4) });
    return new Uint8Array(await doc.save({ useObjectStreams: false }));
  }
  const ledger = await PGX.ledger(), order = await orderPdf(), alpha = Buffer.from(PFX.raw('alpha')), sig = PFX.sigPng(), form = await formPdf(), xfa = await FFX.xfa(form);
  const FILES = { ledger: ['ledger.pdf', ledger, 'a 3-page ledger, one table and total per page'], order: ['order_form.pdf', order, 'a one-page order form with a picture, a pale band and a signature line'], alpha: ['logo_masked.pdf', alpha, 'a page whose picture has a soft mask'], sig: ['signature.png', Buffer.from(sig), 'a PNG of a made scribble on near-white paper'], form: ['visitor_form.pdf', form, 'a one-page fillable form: text, check box, choice'], xfa: ['visitor_form_xfa.pdf', xfa, 'the same form with an XFA entry added'] };
  Object.keys(FILES).forEach(k => { const [file, b, what] = FILES[k]; fs.writeFileSync(path.join(tmp, file), b); f8.files[k] = { file, bytes: b.length, sha: sha(Buffer.from(b)), what, made: 'MADE for this film (repo test fixtures + vendored pdf-lib, temp folder, never committed)' }; });
  L('§FILM8_MADE ' + J(Object.keys(f8.files).map(k => [k, f8.files[k].file, f8.files[k].bytes, f8.files[k].sha])));
  // ---- the live PDF page ----
  const pg = await newPage('pdf/index.html', VP, 'pdf8'); pg.__noBeyond = true; pg.__topDone = true;   // facts.js shot(): the crop starts at the window's top (toolbar); the real top edges of the two scrollers are measured by edgesClean below
  await pg.waitForFunction(() => window.PdfPage && document.getElementById('b-open'), { timeout: 30000 }); await sleep(800);
  let tabs = 0; const tabList = []; br.on('targetcreated', (t) => { if (t.type() === 'page') tabs++; tabList.push(t.type() + ' ' + String(t.url()).slice(0, 60)); });   // a TAB is a target of type page; pdf.js's own workers (type other, same origin) are listed, not counted
  const K = (N) => pg.evaluate((N) => document.querySelector('.pg[data-p="' + N + '"]').getBoundingClientRect().width / 595, N);
  const state = () => pg.evaluate(() => { const S = window.PdfPage.state; return { layer: S.layer ? S.layer.page : null, current: S.current, undo: S.undo.length, redo: S.redo.length, entries: S.history.length, ep: (document.getElementById('ep') || {}).value || null }; });
  const shaNow = () => pg.evaluate(async () => { const b = window.PdfPage.state.bytes, h = await crypto.subtle.digest('SHA-256', b); return Array.from(new Uint8Array(h)).map(x => x.toString(16).padStart(2, '0')).join('').slice(0, 12); });
  const cell = (c) => pg.evaluate((c) => { const t = window.PdfPage.state.layer.targets.list.filter(t => t.cell === c)[0]; return t ? t.text : null; }, c);
  const pageAt = async (N, ptY, yView) => { const k = await K(N); await pg.evaluate((N, k, ptY, yView) => { const sc = document.getElementById('pages'), p = document.querySelector('.pg[data-p="' + N + '"]'); sc.scrollTop += p.getBoundingClientRect().top - (yView - ptY * k); }, N, k, ptY, yView); await sleep(500); };
  const asideAt = (sel, y) => pg.evaluate((s, y) => { const a = document.querySelector('aside'), e = document.querySelector(s); a.scrollTop += e.getBoundingClientRect().top - y; }, sel, y);
  // the TOP-EDGE rule for the window's two scrolling regions: no line of the page canvas is cut by the scroller's top edge, and no line of the side panel is cut by the panel's top edge (measured; a cut is nudged away by a few px, else the build fails)
  async function edgesClean(id) {
    for (let i = 0; i < 80; i++) {
      const sTop = await pg.evaluate(() => document.getElementById('pages').getBoundingClientRect().top), cv = await topCanvas(pg, sTop, 0);
      const dom = await pg.evaluate(() => { const a = document.querySelector('aside'), y = a.getBoundingClientRect().top, w = document.createTreeWalker(a, NodeFilter.SHOW_TEXT); let n, cut = 0, s = '', mb = 0, mt = 1e9; while ((n = w.nextNode())) { if (!n.nodeValue.trim()) continue; const el = n.parentElement, cs = getComputedStyle(el); if (cs.display === 'none' || cs.visibility === 'hidden' || el.closest('[hidden]')) continue; const r = document.createRange(); r.selectNodeContents(n); Array.from(r.getClientRects()).forEach(b => { if (b.height > 0 && b.top < y - 2 && b.bottom > y + 2) {   // a line box straddling the edge by more than 2 px on both sides (a sliver of the line's own leading is not a cut line)
  cut++; s = n.nodeValue.trim().slice(0, 40); mb = Math.max(mb, b.bottom); mt = Math.min(mt, b.top); } }); } return { y, cut, sample: s, bottom: mb, top: mt }; });
      if (i % 8 === 7) L('§FILM8_EDGE_DEBUG2 ' + J(await pg.evaluate(() => { const a = document.querySelector('aside'); return { st: a.scrollTop, sh: a.scrollHeight, ch: a.clientHeight, top: a.getBoundingClientRect().top }; })) + ' dom=' + J({ top: dom.top, bottom: dom.bottom, y: dom.y }));
      if (i % 8 === 7) L('§FILM8_EDGE_DEBUG ' + id + ' try=' + i + ' canvasCut=' + cv.cut + ' dBest=' + cv.dBest + ' above=' + cv.above + ' below=' + cv.below + ' domCut=' + dom.cut + ' "' + dom.sample + '"');
      if (cv.cut === 0 && dom.cut === 0) { out.top.push({ still: id, kind: 'canvas', y0: Math.round(sTop), y1: Math.round(sTop), reframed: false, cutThrough: 0, ok: true, edge: false, note: 'scroller top edge (page canvas)' }); out.top.push({ still: id, kind: 'dom', y0: Math.round(dom.y), y1: Math.round(dom.y), reframed: false, cutBefore: 0, cutThrough: 0, ok: true, note: 'side panel top edge' }); L('§FILM_TOP still=' + id + ' cutThrough=0 ok=true scrollerTop=' + Math.round(sTop) + ' tries=' + i + ' (page canvas and side panel)'); return; }
      const dir = i < 20 ? 3 : -3; await pg.evaluate((dc, dd, dir, fix) => { if (dc) document.getElementById('pages').scrollTop += dir; if (dd) { const a = document.querySelector('aside'), t0 = a.scrollTop; a.scrollTop += Math.ceil(fix[0]) + 1; if (a.scrollTop === t0) a.scrollTop -= Math.ceil(fix[1]) + 1; } }, cv.cut > 0, dom.cut > 0, dir, dom.cut > 0 ? [dom.bottom - dom.y, dom.y - dom.top] : [0, 0]); await sleep(200);
    }
    throw new Error('TOP: a line stays cut at a scroller edge for ' + id);
  }
  // the PIXEL form of the same rule (the film's own frame check, check_topedge.js, judges the finished mp4 the same way): the 5 px just below the header's bottom edge (viewport y=51), taken from a real screenshot of the final state, hold no dark pixel
  //   in the side panel's column nor in the page's column; a nudge of a few px moves a touching / cut line away (both directions tried), else the build fails
  const inkBelowEdge = async (x0, w) => { const f = path.join(tmp, 'edge.png'); await pg.screenshot({ path: f, clip: { x: x0, y: 51, width: w, height: 7 }, captureBeyondViewport: false }); return parseFloat(cp.spawnSync('convert', [f, '-fx', '(u.r<0.47&&u.g<0.47&&u.b<0.47)?1:0', '-format', '%[fx:mean]', 'info:'], { encoding: 'utf8' }).stdout) || 0; };
  async function pixelEdges(id) {
    const regions = [['aside', 0, 240, 'aside'], ['pages', 245, 1255, 'pages']]; const res = {};
    for (const [nm, x0, w, sel] of regions) {
      const el = nm === 'aside' ? 'aside' : '#pages', start = await pg.evaluate((q) => document.querySelector(q).scrollTop, el); let k = await inkBelowEdge(x0, w), tries = 0, found = k === 0;
      for (const sign of [1, -1]) { for (let j = 1; j <= 40 && !found; j++) { await pg.evaluate((q, v) => { document.querySelector(q).scrollTop = v; }, el, start + sign * 2 * j); await sleep(150); k = await inkBelowEdge(x0, w); tries++; if (k === 0) found = true; } if (!found) { await pg.evaluate((q, v) => { document.querySelector(q).scrollTop = v; }, el, start); await sleep(150); } }
      res[nm] = { ink: k, tries, moved: found ? await pg.evaluate((q, v) => document.querySelector(q).scrollTop - v, el, start) : null };
      if (!found) throw new Error('TOP(pixels): ink stays just below the header edge in the ' + nm + ' column for ' + id + ' (dark share ' + k + ')');
    }
    out.top.push({ still: id, kind: 'pixels', y0: 51, y1: 51, reframed: false, cutThrough: 0, ok: true, note: 'rows 52-55 below the header edge: no dark pixel, ' + J(res) }); L('§FILM_TOP still=' + id + ' cutThrough=0 ok=true kind=pixels ' + J(res));
  }
  const still = async (id, note, N) => { pg.__N = N || 1; pg.__fileTag = id; await sleep(1500);   // let the panel's own messages settle before the edges are judged
    for (let a = 0; a < 4; a++) { await edgesClean(id); await pixelEdges(id); await shot(pg, id, note, CLIP); const post = [await inkBelowEdge(0, 240), await inkBelowEdge(245, 1255)];   // the SAME measure again right after the picture was taken: the picture is retaken if the edge moved meanwhile
      L('§FILM_TOP_POST still=' + id + ' attempt=' + (a + 1) + ' ink_after_picture=' + J(post)); if (post[0] === 0 && post[1] === 0) return; }
    throw new Error('TOP(pixels): the edge kept moving while the picture of ' + id + ' was taken'); };
  const open = async (key, N) => { const n = await pick(pg, path.join(tmp, FILES[key][0])); const o = await waitLog(pg, /^§PDFED-OPEN ok=true/, n, 60000); await waitLog(pg, /^§EDSHEET-LAYER page=1/, n, 30000); await sleep(1200); if (!o) throw new Error('no §PDFED-OPEN for ' + key); return { n, open: o }; };
  const ctrlZ = async () => { const n = pg.__log.length; await pg.keyboard.down('Control'); await pg.keyboard.press('KeyZ'); await pg.keyboard.up('Control'); await sleep(2500); return n; };
  const txt = (file, n) => cp.spawnSync('pdftotext', ['-f', String(n), '-l', String(n), '-layout', file, '-'], { encoding: 'utf8' }).stdout.replace(/\s+/g, ' ').trim();
  await shot(pg, 'b1_empty', 'the PDF page, empty, before a file is opened', 'head');
  const B = f8.beats, reqMark = () => pg.__req.length;
  // ================= g1  E1: a figure on PAGE TWO of a three-page file =================
  { const b = B.g1 = {}, o = await open('ledger'); b.open = o.open; b.fileState = await state();
    await pageAt(2, 100, 55); let n = pg.__log.length; await waitLog(pg, /^§EDSHEET-LAYER page=2/, 0, 8000); await sleep(600); await asideAt('#ep-h', 80);
    b.at2 = await state(); b.c4Before = await cell('cC4'.slice(1)); b.c8Before = await cell('C8'); b.shaOpen = await shaNow();
    L('§FILM8_G1 page selector: ' + J(b.at2) + ' C4=' + b.c4Before + ' C8=' + b.c8Before);
    pg.__N = 2; { const midY = await pg.evaluate(() => { const e = document.querySelector('.el-t[data-cell="C4"]'), r = e.getBoundingClientRect(); return r.top + r.height / 2; }), rc = await topCanvas(pg, midY, 0);   // a crop whose top edge runs through the middle of a table row must measure as cut
      out.topControl.push({ kind: 'canvas', what: 'a crop whose top edge runs through the middle of the Payables row', y: Math.round(midY), cutThrough: rc.cut, above: rc.above, below: rc.below }); L('§FILM_TOP_CONTROL canvas: a deliberately mis-cropped still (top edge through the middle of a table row) measures cutThrough=' + rc.cut + ' (must be above 0)'); }
    await still('g1_before', 'page 2 of the ledger, before the edit', 2);
    n = pg.__log.length; await typeOn(pg, cellSel('C4'), '2,530.40'); b.editLog = logFrom(pg, /^§EDSHEET-EDIT /, n)[0] || null; b.followLog = logFrom(pg, /^§EDSHEET-FOLLOW/, n).join(' | '); b.layerLog = logFrom(pg, /^§EDSHEET-LAYER/, n).slice(-1)[0] || null;
    await sleep(800); b.c4After = await cell('C4'); b.c8After = await cell('C8'); b.marks = await pg.$$eval('.el-mark', a => a.map(e => ({ cell: e.dataset.cell, ok: e.dataset.ok === 'true' }))); b.shaEdited = await shaNow(); b.after = await state();
    L('§FILM8_G1 edit=' + b.editLog + ' follow=' + b.followLog + ' C4=' + b.c4After + ' C8=' + b.c8After + ' marks=' + J(b.marks));
    await still('g1_after', 'page 2 of the ledger, after the edit: the total follows', 2);
    const dl = await download(pg, '#b-pdf', /\.pdf$/); b.download = dl ? 'ok' : null; if (!dl) throw new Error('g1: no download'); const T = (f, k) => txt(f, k), orig = path.join(tmp, FILES.ledger[0]);
    b.page = [1, 2, 3].map(k => ({ page: k, same: T(orig, k) === T(dl, k), has: T(dl, k).includes('2,530.40'), hasTotal: T(dl, k).includes('12,222.58'), hadOld: T(dl, k).includes('2,430.40') }));
    L('§FILM8_G1 file read by pdftotext per page: ' + J(b.page)); }
  // ================= g2  E2: add text anywhere; a Thai word is refused in words =================
  { const b = B.g2 = {}; await pageAt(2, 100, 55); await asideAt('#at-h', 80); b.shaBefore = await shaNow(); b.undoBefore = (await state()).undo; let n = pg.__log.length;
    await pg.click('#at-btn'); b.mode = await waitLog(pg, /^§ADDTEXT-MODE on=true/, n, 5000); const k = await K(2), click = await pg.evaluate((k) => { const r = document.querySelector('.pg[data-p="2"]').getBoundingClientRect(); return { x: r.left + 140 * k, y: r.top + 238 * k }; }, k);
    n = pg.__log.length; await pg.mouse.click(click.x, click.y); await pg.waitForSelector('.at-ed textarea', { timeout: 5000 }); await pg.keyboard.type('Checked by the board', { delay: 40 }); await pg.keyboard.press('Enter');
    b.addLog = await waitLog(pg, /^§ADDTEXT-PAGE /, n, 15000); b.uiLog = logFrom(pg, /^§ADDTEXT-UI /, n)[0] || null; await waitLog(pg, /^§EDSHEET-LAYER/, n, 15000); await sleep(1200); b.say = await pg.$eval('#at-say', e => e.textContent); b.shaAdded = await shaNow(); b.undoAdded = (await state()).undo;
    L('§FILM8_G2 add=' + b.addLog + ' ui=' + b.uiLog + ' say="' + b.say + '"');
    await still('g2_added', 'page 2 after adding a line of text', 2);
    const dl = await download(pg, '#b-pdf', /\.pdf$/); b.download = dl ? 'ok' : null; if (!dl) throw new Error('g2: no download'); b.page = [1, 2, 3].map(q => ({ page: q, has: txt(dl, q).includes('Checked by the board') })); L('§FILM8_G2 file read by pdftotext per page: ' + J(b.page));
    // the refusal: a Thai word, in the same way (nothing is written)
    const THAI = 'สวัสดี'; const click2 = await pg.evaluate((k) => { const r = document.querySelector('.pg[data-p="2"]').getBoundingClientRect(); return { x: r.left + 330 * k, y: r.top + 238 * k }; }, k);
    n = pg.__log.length; await pg.mouse.click(click2.x, click2.y); await pg.waitForSelector('.at-ed textarea', { timeout: 5000 }); await pg.keyboard.type(THAI, { delay: 40 }); b.thaiTyped = await pg.$eval('.at-ed textarea', t => t.value);
    if (b.thaiTyped !== THAI) await pg.$eval('.at-ed textarea', (t, v) => { t.value = v; t.dispatchEvent(new Event('input')); }, THAI);
    await pg.keyboard.press('Enter'); b.refuseLog = await waitLog(pg, /^§ADDTEXT-PAGE /, n, 15000); await sleep(1500); b.refuseSay = await pg.$eval('#at-say', e => e.textContent); b.refuseStat = await stat(pg); b.undoAfterRefusal = (await state()).undo; b.shaAfterRefusal = await shaNow();
    L('§FILM8_G2 refusal log=' + b.refuseLog + ' say="' + b.refuseSay + '" stat="' + b.refuseStat + '" undoSteps ' + b.undoAdded + ' -> ' + b.undoAfterRefusal);
    await still('g2_refused', 'a Thai word is refused in words', 2); await pg.click('#at-btn'); await sleep(300); }
  // ================= g3  Undo, once: the file before the add, byte for byte =================
  { const b = B.g3 = {}, n = await ctrlZ(); b.undoLog = logFrom(pg, /^§EDSHEET-UNDO /, n)[0] || null; await waitLog(pg, /^§EDSHEET-LAYER/, n, 8000); await sleep(800); b.shaAfter = await shaNow(); b.after = await state(); b.cellAfter = await cell('C4'); b.stat = await stat(pg);
    L('§FILM8_G3 undo=' + b.undoLog + ' sha before the add ' + B.g2.shaBefore + ' after the undo ' + b.shaAfter + ' stat="' + b.stat + '"'); await still('g3_undone', 'page 2 after one Undo: the added text is gone', 2); }
  // ================= g4  E3a: move and turn a picture; a masked picture is locked and says why =================
  { const b = B.g4 = {}; await open('order'); await pageAt(1, 100, 55); await asideAt('#pic-h', 0).catch(() => {}); b.layer = logFrom(pg, /^§PIC-LAYER/, 0).slice(-1)[0] || null;
    const box = () => pg.evaluate(() => { const e = document.querySelector('.el-t.img.adj'); if (!e) return null; const r = e.getBoundingClientRect(); return { x: r.left, y: r.top, w: r.width, h: r.height }; }), t = await box(); if (!t) throw new Error('g4: no adjustable picture on the page');
    let n = pg.__log.length; await pg.mouse.click(t.x + t.w / 2, t.y + t.h / 2); b.selLog = await waitLog(pg, /^§PIC-SELECT page=/, n, 8000); await sleep(700); b.panel = await pg.$eval('#pic-panel', e => e.innerText.replace(/\n+/g, ' | ')); await pg.evaluate(() => { document.querySelector('aside').scrollTop = 0; });
    await still('g4_selected', 'a click on the picture: its box, four corner handles and the Picture panel', 1);
    n = pg.__log.length; await pg.mouse.move(t.x + t.w / 2, t.y + t.h / 2); await pg.mouse.down(); for (let i = 1; i <= 8; i++) await pg.mouse.move(t.x + t.w / 2 + 33 * i, t.y + t.h / 2 + 4 * i, { steps: 2 }); await pg.mouse.up();
    b.moveLog = await waitLog(pg, /^§PIC-EDIT .* op=move /, n, 15000); await sleep(1500); b.moveStat = await stat(pg); await still('g4_moved', 'the picture dragged to a new place', 1);
    n = pg.__log.length; await pg.click('#pic-turn-r'); b.turnLog = await waitLog(pg, /^§PIC-EDIT .* op=rotate /, n, 15000); await sleep(1500); b.turnStat = await stat(pg); b.sha = await shaNow(); await still('g4_turned', 'the same picture turned right', 1);
    L('§FILM8_G4 select=' + b.selLog + ' move=' + b.moveLog + ' turn=' + b.turnLog + ' stat="' + b.turnStat + '"');
    await open('alpha'); await pageAt(1, 100, 55); const t2 = await pg.evaluate(() => { const e = document.querySelector('.el-t.img'); if (!e) return null; const r = e.getBoundingClientRect(); return { x: r.left + r.width / 2, y: r.top + r.height / 2, lock: e.dataset.lock }; }); if (!t2) throw new Error('g4: no picture on the masked page'); b.lockedTarget = t2;
    n = pg.__log.length; await pg.mouse.click(t2.x, t2.y); b.lockLog = await waitLog(pg, /^§EDSHEET-LOCKED /, n, 8000); await sleep(600); b.lockStat = await stat(pg); b.lockLayer = logFrom(pg, /^§PIC-LAYER/, 0).slice(-1)[0] || null;
    L('§FILM8_G4 locked=' + b.lockLog + ' stat="' + b.lockStat + '"'); await still('g4_locked', 'a picture with a soft mask is locked, and the page says why', 1); }
  // ================= g5  E3b: a picture of a signature, white made see-through; kept on this device =================
  { const b = B.g5 = {}; await open('order'); await pageAt(1, 330, 250); let n = pg.__log.length;
    await pg.evaluate(() => { document.getElementById('pa-sig').scrollIntoView({ block: 'start' }); }); const fc = await Promise.all([pg.waitForFileChooser({ timeout: 15000 }), pg.click('#pa-sig')]); await fc[0].accept([path.join(tmp, FILES.sig[0])]);
    b.addLog = await waitLog(pg, /^§PIC-ADD /, n, 20000); b.editLog = await waitLog(pg, /^§PIC-EDIT .* op=insert /, n, 20000); await sleep(1800); b.stat = await stat(pg); b.panelNotes = await pg.evaluate(() => ({ rule: (document.getElementById('pa-rule') || {}).textContent, legal: (document.getElementById('pa-legal') || {}).textContent, local: (document.getElementById('pa-local') || {}).textContent }));
    await pg.evaluate(() => { const a = document.querySelector('aside'), e = document.getElementById('pa-legal'); a.scrollTop += e.getBoundingClientRect().top - 150; }); await sleep(300);
    await still('g5_added', 'a made signature picture added to the page, its white made see-through; the panel says it is not a legal digital signature', 1);
    n = pg.__log.length; await pg.click('#pa-keep'); b.keepLog = await waitLog(pg, /^§PIC-KEEP /, n, 8000); await sleep(800); b.keepSay = await pg.$eval('#pa-say', e => e.textContent);
    L('§FILM8_G5 add=' + b.addLog + ' edit=' + b.editLog + ' keep=' + b.keepLog + ' say="' + b.keepSay + '" legal="' + b.panelNotes.legal + '"'); await still('g5_kept', 'the signature is kept on this device only', 1); }
  // ================= g6  E4: fill a form; an XFA-style form is refused whole =================
  { const b = B.g6 = {}; await open('form'); await pageAt(1, 80, 55); await asideAt('#ff-h', 80); b.say = await pg.$eval('#ff-say', e => e.textContent); b.listLog = logFrom(pg, /^§FORM_LIST/, 0).slice(-1)[0] || null; b.layerLog = logFrom(pg, /^§FORM-LAYER/, 0).slice(-1)[0] || null; b.shaOpen = await shaNow();
    await still('g6_empty', 'the form, before filling', 1);
    const c = (sel) => pg.evaluate((s) => { const e = document.querySelector(s); if (!e) return null; const r = e.getBoundingClientRect(); return { x: r.left + r.width / 2, y: r.top + r.height / 2 }; }, sel); let n = pg.__log.length;
    let p = await c('.ff-c[data-field="name"]'); await pg.mouse.click(p.x, p.y); await pg.keyboard.type('Ada Hopper', { delay: 40 }); await pg.keyboard.press('Enter'); b.nameLog = await waitLog(pg, /^§FORM-FILL-PAGE field="name"/, n, 15000); await waitLog(pg, /^§FORM-LAYER/, n, 15000); await sleep(1200);
    n = pg.__log.length; p = await c('.ff-c[data-field="agree"]'); await pg.mouse.click(p.x, p.y); b.agreeLog = await waitLog(pg, /^§FORM-FILL-PAGE field="agree"/, n, 15000); await sleep(1500);
    n = pg.__log.length; p = await c('.ff-c[data-field="visit"][title="long"]'); await pg.mouse.click(p.x, p.y); b.visitLog = await waitLog(pg, /^§FORM-FILL-PAGE field="visit"/, n, 15000); await sleep(1500); b.stat = await stat(pg); b.shaFilled = await shaNow(); b.undoSteps = (await state()).undo;
    L('§FILM8_G6 name=' + b.nameLog + ' agree=' + b.agreeLog + ' visit=' + b.visitLog); await still('g6_filled', 'the form filled: a name, a ticked box, a chosen visit', 1);
    const dl = await download(pg, '#b-pdf', /\.pdf$/); b.download = dl ? 'ok' : null; if (!dl) throw new Error('g6: no download'); b.filledText = txt(dl, 1); b.hasName = b.filledText.includes('Ada Hopper');
    for (let i = 0; i < 3; i++) { await ctrlZ(); } b.shaUndone = await shaNow(); L('§FILM8_G6 file read by pdftotext hasName=' + b.hasName + ' | three Ctrl+Z: sha ' + b.shaOpen + ' -> ' + b.shaUndone);
    await open('xfa'); await asideAt('#ff-h', 80); b.xfaSay = await pg.$eval('#ff-say', e => e.textContent); b.xfaControls = await pg.$$eval('.ff-c', a => a.length); b.xfaLog = logFrom(pg, /^§FORM-SAY/, 0).slice(-1)[0] || null; L('§FILM8_G6 xfa say="' + b.xfaSay + '" controls=' + b.xfaControls);
    await still('g6_xfa', 'a form that is an XFA form is refused whole, in words', 1); }
  // ---- the session's requests ----
  const reqs = pg.__req.slice(); f8.requests = { total: reqs.length, nonGet: reqs.filter(r => !/^GET /.test(r)), external: reqs.filter(r => { try { return new URL(r.replace(/^\w+ /, '')).host !== HOSTX; } catch (e) { return false; } }), tabs, tabList, errors: pg.__errs.slice() };
  L('§FILM8_NET requests=' + reqs.length + ' nonGet=' + f8.requests.nonGet.length + ' external=' + f8.requests.external.length + ' targetsCreated=' + tabs + ' ' + J(tabList.reduce((o, x) => { o[x] = (o[x] || 0) + 1; return o; }, {})) + ' pageErrors=' + f8.requests.errors.length); await pg.close();
  // ---- the witnesses' verdict lines (this build's witnesses.sh) and the corpus numbers (the witnesses' own logged corpus lines, as recorded in the lane file) ----
  const rdW = (f) => { const q = process.env.WITD && path.join(process.env.WITD, f); return q && fs.existsSync(q) ? fs.readFileSync(q, 'utf8') : ''; }, WV = {};
  [['epg', 'w_edit_pages.log', /§EPG-VERDICT PASS judged=(\d+) failed=(\d+) mutants=(\d+)\/(\d+)/], ['atx', 'w_add_text.log', /§ATX-VERDICT PASS judged=(\d+) failed=(\d+) mutants=(\d+)\/(\d+)/], ['pica', 'w_pictures_a.log', /§PICA-VERDICT (?:PASS|FAIL) judged=(\d+) failed=(\d+) mutants=(\d+)\/(\d+)/], ['picb', 'w_pictures_b.log', /§PICB-VERDICT PASS judged=(\d+) failed=(\d+) mutants=(\d+)\/(\d+)/], ['ff', 'w_form_fill.log', /§FF-VERDICT PASS judged=(\d+) failed=(\d+) mutants=(\d+)\/(\d+)/]].forEach(([k, f, re]) => { const m = re.exec(rdW(f)); WV[k] = m ? { line: m[0], judged: +m[1], failed: +m[2], mutantsKilled: +m[3], mutants: +m[4] } : null; L('§FILM8_WITNESS ' + k + ' ' + (WV[k] ? WV[k].line : 'NOT FOUND / not a PASS in ' + f)); });
  f8.witness = WV;
  const LANE = fs.readFileSync(path.join(__dirname, '..', '..', '..', 'prompts', 'PDF_EDITING_BASICS.md'), 'utf8'), cm = (re) => re.exec(LANE) || [];
  const e1 = cm(/§EPGC-COUNTS \{"files":(\d+),[^}]*"multi":(\d+),[^}]*"filesNewlyEditable":(\d+)/), e3 = cm(/§PICC-COUNTS \{"files":\d+,"pagesExamined":\d+,"popplerPictures":(\d+),"listed":(\d+),"adjustable":(\d+),"locked":(\d+),"lockedReasons":\{"masked-image":(\d+),"clipped-image":(\d+),"used-twice":(\d+)\}/), e4 = cm(/(\d+) of the (\d+) IRS forms looked at/);
  f8.corpus = { source: 'prompts/PDF_EDITING_BASICS.md E1.6 / E3a.6 / E4.5 (the witnesses\' own logged corpus lines)', multi: +e1[2], newlyEditable: +e1[3], pictures: +e3[1], adjustable: +e3[3], locked: +e3[4], masked: +e3[5], clipped: +e3[6], usedTwice: +e3[7], irsXfa: +e4[1], irsLooked: +e4[2] };
  L('§FILM8_CORPUS ' + J(f8.corpus));
  // ---- derived facts (each is what it says; guard.js reads them) ----
  const g1 = B.g1, g2 = B.g2, g3 = B.g3, g4 = B.g4, g5 = B.g5, g6 = B.g6, ok = (re, s) => re.test(s || '');
  d.f8Made = Object.keys(f8.files).length === 6;
  d.f8Pages = 3; d.f8PageTwo = g1.at2.layer === 2 && g1.at2.ep === '2' && /pages=3 /.test(g1.open);
  d.f8E1Edit = ok(/ok=true/, g1.editLog) && g1.c4After === '2,530.40' && g1.c4Before === '2,430.40';
  d.f8E1Follow = g1.c8Before === '12,122.58' && g1.c8After === '12,222.58' && ok(/followed=\[C8\] ops=\d+ ok=true/, g1.followLog);
  d.f8E1Others = g1.page[0].same && g1.page[2].same && !g1.page[1].same && g1.page[1].has && g1.page[1].hasTotal && !g1.page[1].hadOld;
  d.f8E2Add = ok(/ok=true page=2/, g2.addLog) && g2.page[1].has && !g2.page[0].has && !g2.page[2].has && g2.shaAdded !== g2.shaBefore;
  d.f8E2Refused = !!g2.refuseSay && /Thai|alphabet|font|character|cannot|can't|not/i.test(g2.refuseSay + ' ' + g2.refuseStat) && g2.undoAfterRefusal === g2.undoAdded && g2.shaAfterRefusal === g2.shaAdded && (g2.refuseLog == null || /ok=false/.test(g2.refuseLog));
  d.f8UndoByteSame = g3.shaAfter === g2.shaBefore && g3.shaAfter === g1.shaEdited;
  d.f8E3Move = ok(/ok=true/, g4.moveLog) && ok(/ok=true/, g4.turnLog);
  d.f8E3Locked = ok(/lock=masked-image/, g4.lockLog) && /^Locked: /.test(g4.lockStat || '');
  d.f8E3bAdd = ok(/kind=signature/, g5.addLog) && ok(/cutoff=200/, g5.addLog) && ok(/ok=true/, g5.editLog) && /see-through/.test(g5.stat || '');
  d.f8E3bLegal = /not a legal digital signature/.test(g5.panelNotes.legal || '') && /Nothing is uploaded/.test(g5.panelNotes.local || '');
  d.f8E3bKeep = ok(/ok=true/, g5.keepLog) && /kept on this device/.test(g5.keepSay || '');
  d.f8E4Fill = ok(/ok=true/, g6.nameLog) && ok(/ok=true/, g6.agreeLog) && ok(/ok=true/, g6.visitLog) && g6.hasName && g6.undoSteps >= 3;
  d.f8E4Xfa = /XFA form/.test(g6.xfaSay || '') && g6.xfaControls === 0 && /not offered for filling/.test(g6.xfaSay || '');
  d.f8NoUpload = f8.requests.nonGet.length === 0 && f8.requests.external.length === 0 && f8.requests.tabs === 0 && f8.requests.errors.length === 0; d.f8NonGet = f8.requests.nonGet.length; d.f8External = f8.requests.external.length;
  d.f8E4Undo = g6.shaUndone === g6.shaOpen;
  d.f8Corpus = f8.corpus.multi > 0 && f8.corpus.newlyEditable > 0 && f8.corpus.pictures > 0 && f8.corpus.irsLooked > 0; d.f8CorpusMulti = f8.corpus.multi; d.f8CorpusEditable = f8.corpus.newlyEditable; d.f8CorpusPictures = f8.corpus.pictures; d.f8CorpusAdjustable = f8.corpus.adjustable; d.f8CorpusLocked = f8.corpus.locked; d.f8IrsXfa = f8.corpus.irsXfa; d.f8IrsLooked = f8.corpus.irsLooked;
  d.noUpload = d.f8NoUpload; out.net.pdfNonGet = f8.requests.nonGet; out.net.pdfExternal = f8.requests.external; out.pdfErrors = f8.requests.errors;   // guard.js reads these for the upload claim
  d.f8Witnesses = Object.keys(WV).every(k => WV[k] && WV[k].failed === 0 && WV[k].judged > 0); f8.witnessMutantsAll = Object.keys(WV).every(k => WV[k] && WV[k].mutantsKilled === WV[k].mutants);   // false is a FACT to say (one E3a planted fault went stale after E3b), not a build failure
  L('§FILM8_FACTS ' + J({ e1: [d.f8E1Edit, d.f8E1Follow, d.f8E1Others], e2: [d.f8E2Add, d.f8E2Refused], undo: d.f8UndoByteSame, e3: [d.f8E3Move, d.f8E3Locked], e3b: [d.f8E3bAdd, d.f8E3bLegal, d.f8E3bKeep], e4: [d.f8E4Fill, d.f8E4Undo, d.f8E4Xfa], noUpload: d.f8NoUpload, corpus: d.f8Corpus, witnesses: d.f8Witnesses }));
};
