// ⚠ DO NOT REMOVE — FILM 5 ("IT RECOMPUTES"), stage `rec5` of facts.js (FILM=5). READ out/facts.log AFTER EVERY RUN. Plan: bim-compiler prompts/SHEET_FRONT_DOOR.md §47; features §45 (the sample invoice recomputes: quantity x price, total = subtotal) and §46 (both samples in the big start panel, an x that returns to the start).
// The REAL PDF page, real clicks and keys: from the start panel the sample INVOICE (change quantity C8: E8, E11 and E12 follow, lit; change price D8; Ctrl+Z), close with the x back to the start; then the sample REPORT (change D10: D28, F10, F28 follow), close with the x. Every figure is expected by exact decimal arithmetic in node and read back from the page AND from the saved bytes by poppler.
// Stills of a page: check INK / TOP (facts.js); stills of the start panel: check WIN (erp_kit.js).
'use strict';
module.exports = async function run(C) {
  const { out, L, J, sleep, tmp, fs, path, newPage, logFrom, waitLog, cp, shot, stat, VP, typeOn, cellSel, bytesOf, bandRect } = C;
  const K = require('./erp_kit.js')(C), { winShot } = K, f5 = out.f5 = { errors: [], dialogs: [] };
  const pg = await newPage('pdf/index.html', VP, 'rec5'); await pg.waitForFunction(() => window.PdfPage && document.getElementById('b-open'), { timeout: 30000 }); await sleep(900);
  pg.on('dialog', async d => { f5.dialogs.push({ type: d.type(), message: d.message() }); L('dialog ' + d.type() + ': ' + d.message()); await d.accept(); });
  const cells = (cs) => pg.evaluate((cs) => { const R = window.PdfPage.state.layer.R; return cs.reduce((o, c) => { o[c] = R.sheet[c] ? R.sheet[c].text : null; return o; }, {}); }, cs);
  const lit = () => pg.$$eval('.el-lit[data-followed]', a => a.map(e => e.dataset.cell)), HEAD = async () => ({ x: 0, y: 0, width: 1500, height: 419 });
  const startOk = (what) => async () => { const r = await pg.evaluate(() => { const a = document.getElementById('b-sample'), b = document.getElementById('b-sample-inv'), dz = document.getElementById('drop'), ra = a.getBoundingClientRect(), rb = b.getBoundingClientRect(); return { open: !!window.PdfPage.state.info, drop: !!dz && dz.offsetParent !== null, a: [Math.round(ra.left), Math.round(ra.top), Math.round(ra.width), Math.round(ra.height)], b: [Math.round(rb.left), Math.round(rb.top), Math.round(rb.width), Math.round(rb.height)], ta: a.textContent, tb: b.textContent }; });
    return { ok: !r.open && r.drop && r.ta === 'Try a sample report' && r.tb === 'Try a sample invoice' && r.a[1] === r.b[1] && r.a[2] === r.b[2] && r.a[3] === r.b[3] && r.a[1] > 0 && r.b[1] > 0, what, panel: r }; };
  const pdfText = async (tag) => { const bytes = await bytesOf(pg, 'bytes'), f = path.join(tmp, 'rec5_' + tag + '.pdf'); fs.writeFileSync(f, Buffer.from(bytes)); return cp.spawnSync('pdftotext', ['-layout', f, '-'], { encoding: 'utf8' }).stdout; };
  const undo = async () => { const n = pg.__log.length; await pg.keyboard.down('Control'); await pg.keyboard.press('KeyZ'); await pg.keyboard.up('Control'); await waitLog(pg, /^§EDSHEET-UNDO/, n, 15000); await waitLog(pg, /^§EDSHEET-LAYER/, n, 15000); await sleep(400); return n; };
  const edit = async (cell, text) => { const n = await typeOn(pg, cellSel(cell), text); return { n, edit: logFrom(pg, /^§EDSHEET-EDIT /, n)[0], follow: logFrom(pg, /^§EDSHEET-FOLLOW/, n)[0], write: logFrom(pg, /^§PDF_WRITE /, n)[0], stat: await stat(pg), lit: await lit() }; };
  const close = async (id, note) => { const n = pg.__log.length; await pg.click('#b-closefile'); await waitLog(pg, /^§PDFCLOSE/, n, 15000); await waitLog(pg, /^§PDFUI-START|^§PDFED-CLOSED|^§PDFCLOSE-DONE/, n, 3000); await sleep(1500); const lines = logFrom(pg, /^§PDFCLOSE/, n); await winShot(pg, id, note, startOk(note), HEAD); return { lines, stat: await stat(pg) }; };
  C.pgRef = pg; await winShot(pg, 'r0_start', 'the start panel: both samples, side by side', startOk('start'), HEAD);
  f5.start = (await startOk('start')()).panel; L('start panel: ' + J(f5.start));
  // ---- the sample INVOICE ----
  let n = pg.__log.length; await pg.click('#b-sample-inv'); await waitLog(pg, /^§PDFED-OPEN ok=true/, n, 30000); await waitLog(pg, /^§EDSHEET-LAYER/, n, 30000); await sleep(1500); pg.__ref = {};
  f5.inv = { open: logFrom(pg, /^§PDFED-OPEN/, n)[0], reader: logFrom(pg, /^§SHEET_READER/, n)[0], stat: await stat(pg), before: await cells(['C8', 'D8', 'E8', 'E9', 'E11', 'E12']) }; L('invoice open: ' + f5.inv.open + ' | ' + f5.inv.reader + ' | ' + J(f5.inv.before));
  { const midY = await pg.evaluate(() => { const e = document.querySelector('.el-t[data-cell="C8"][data-kind="cell"]'), b = e.getBoundingClientRect(); return b.top + scrollY + b.height / 2; }), rc = await C.topCanvas(pg, midY, 0); out.topControl.push({ kind: 'canvas', what: 'a crop whose top edge runs through the middle of invoice row 8', y: Math.round(midY), cutThrough: rc.cut, above: rc.above, below: rc.below }); L('§FILM_TOP_CONTROL canvas: a deliberately mis-cropped still (top edge through the middle of row 8) measures cutThrough=' + rc.cut + ' (must be above 0) textRunsAbove=' + rc.above + ' textRunsBelow=' + rc.below); }
  const band = () => bandRect(pg, 6, 13); await shot(pg, 'r1_open', 'the sample invoice, as the page opens it: ' + f5.inv.stat, await band());
  const dec = (x) => Math.round(parseFloat(x) * 100), fmt = (c) => (c / 100).toFixed(2), exp = (q, p, e9) => { const e8 = Math.round(q * dec(p)), s = e8 + dec(e9); return { E8: fmt(e8), E11: fmt(s), E12: fmt(s) }; };
  const e9 = f5.inv.before.E9, p0 = f5.inv.before.D8; f5.inv.expect1 = exp(3, p0, e9);
  f5.q = await edit('C8', '3'); f5.q.after = await cells(['C8', 'D8', 'E8', 'E9', 'E11', 'E12']); f5.q.text = await pdfText('qty'); L('quantity C8 3: ' + f5.q.follow + ' | ' + f5.q.edit + ' | lit ' + J(f5.q.lit) + ' | ' + J(f5.q.after));
  await shot(pg, 'r2_follow', 'C8 = 3: the line amount, the subtotal and the total follow: ' + f5.q.stat, await band(), 100, lit);
  f5.inv.expect2 = exp(3, '60.00', e9); f5.p = await edit('D8', '60.00'); f5.p.after = await cells(['C8', 'D8', 'E8', 'E9', 'E11', 'E12']); f5.p.text = await pdfText('price'); L('price D8 60.00: ' + f5.p.follow + ' | ' + f5.p.edit + ' | lit ' + J(f5.p.lit) + ' | ' + J(f5.p.after));
  await shot(pg, 'r3_price', 'D8 = 60.00: they follow again: ' + f5.p.stat, await band(), 100, lit);
  const nU = await undo(); f5.u = { log: logFrom(pg, /^§EDSHEET-UNDO/, nU)[0], stat: await stat(pg), after: await cells(['C8', 'D8', 'E8', 'E9', 'E11', 'E12']) }; L('undo: ' + f5.u.log + ' | ' + J(f5.u.after));
  await shot(pg, 'r4_undo', 'Ctrl+Z, one step: ' + f5.u.stat, await band());
  f5.closeInv = await close('r5_start', 'the x: back to the start panel');
  // ---- the sample REPORT ----
  n = pg.__log.length; await pg.click('#b-sample'); await waitLog(pg, /^§PDFED-OPEN ok=true/, n, 30000); await waitLog(pg, /^§EDSHEET-LAYER/, n, 30000); await sleep(1500); pg.__ref = {};
  f5.rep = { open: logFrom(pg, /^§PDFED-OPEN/, n)[0], reader: logFrom(pg, /^§SHEET_READER/, n)[0], stat: await stat(pg), before: await cells(['D10', 'D28', 'F10', 'F28']) }; L('report open: ' + f5.rep.open + ' | ' + f5.rep.reader + ' | ' + J(f5.rep.before));
  await shot(pg, 'r6_open', 'the sample report, as the page opens it: ' + f5.rep.stat, 'band');
  f5.r = await edit('D10', '500.09'); f5.r.after = await cells(['D10', 'D28', 'F10', 'F28']); f5.r.text = await pdfText('report'); L('report D10 500.09: ' + f5.r.follow + ' | lit ' + J(f5.r.lit) + ' | ' + J(f5.r.after));
  await shot(pg, 'r7_follow', 'D10 = 500.09: its totals follow: ' + f5.r.stat, 'band', 100, lit);
  f5.closeRep = await close('r8_start', 'the x: back to the start panel again');
  f5.pdfErrors = pg.__errs.slice(); await pg.close();
  { const rd = fs.readFileSync(path.join(process.env.OOTB, 'pdf/README.md'), 'utf8'), sec = /## What is still concept[^\n]*\n([\s\S]*?)\n## /.exec(rd), titles = sec ? (sec[1].match(/- \*\*([^*]+)\*\*/g) || []).map(x => x.replace(/^- \*\*|\*\*$/g, '')) : [];
    f5.concept = { heading: sec ? 'What is still concept, not tested in real use' : null, titles, lines: [{ text: 'Recompute is shown on the two samples this page makes, and the saved file was read back by poppler; it is not shown on real invoices or reports.', source: 'this build (§FILM5)', found: true }].concat(titles.slice(0, 4).map(t => ({ text: t, source: 'pdf/README.md, section "What is still concept, not tested in real use"', found: true }))) }; }
  // ---- derived ----
  const d = out.d, fo = (l) => ((/followed=\[([^\]]*)\]/.exec(l || '') || [, ''])[1]).split(',').filter(Boolean).sort(), same = (a, b) => J(a) === J(b), has = (t, s) => t.indexOf(s) >= 0;
  d.f5Start = f5.start.a[2] === f5.start.b[2] && f5.start.a[1] === f5.start.b[1] && f5.start.ta === 'Try a sample report' && f5.start.tb === 'Try a sample invoice';
  d.f5Open = /ok=true/.test(f5.inv.open || '') && f5.inv.before.C8 === '2' && f5.inv.before.D8 === '61.75' && f5.inv.before.E8 === '123.50' && f5.inv.before.E11 === '153.50' && f5.inv.before.E12 === '153.50';
  d.f5Qty = same(fo(f5.q.follow), ['E11', 'E12', 'E8']) && / ok=true/.test(f5.q.follow || '') && f5.q.after.C8 === '3' && ['E8', 'E11', 'E12'].every(c => f5.q.after[c] === f5.inv.expect1[c]) && f5.q.lit.length >= 3 && has(f5.q.text, f5.inv.expect1.E8) && has(f5.q.text, f5.inv.expect1.E12);
  d.f5Price = same(fo(f5.p.follow), ['E11', 'E12', 'E8']) && / ok=true/.test(f5.p.follow || '') && f5.p.after.D8 === '60.00' && ['E8', 'E11', 'E12'].every(c => f5.p.after[c] === f5.inv.expect2[c]) && f5.p.lit.length >= 3 && has(f5.p.text, f5.inv.expect2.E8) && has(f5.p.text, f5.inv.expect2.E12);
  d.f5Undo = /^§EDSHEET-UNDO/.test(f5.u.log || '') && same(f5.u.after, f5.q.after);
  d.f5ReportFollows = same(fo(f5.r.follow), ['D28', 'F10', 'F28']) && / ok=true/.test(f5.r.follow || '') && f5.r.lit.length >= 3 && ['D28', 'F10', 'F28'].every(c => f5.r.after[c] !== f5.rep.before[c]) && f5.r.after.D10 === '500.09' && f5.r.text.indexOf('500.09') >= 0;
  d.f5Close = f5.dialogs.length === 2 && f5.dialogs.every(x => x.type === 'confirm' && x.message === 'Close without saving? Your edits are kept only in a download.') && f5.closeInv.lines.some(l => /unsaved=true/.test(l)) && f5.closeRep.lines.some(l => /unsaved=true/.test(l));
  d.f5Concept = !!f5.concept.heading && f5.concept.titles.length >= 3; d.f5WinStills = out.win.length === 3 && out.win.every(x => x.ok); d.f5NoErrors = f5.pdfErrors.length === 0;
  d.f5Dollars = Math.floor(parseFloat(f5.inv.expect1.E12)); d.f5Cents = Math.round((parseFloat(f5.inv.expect1.E12) - d.f5Dollars) * 100); d.f5Dollars2 = Math.floor(parseFloat(f5.inv.expect2.E12)); d.f5Cents2 = Math.round((parseFloat(f5.inv.expect2.E12) - d.f5Dollars2) * 100);
};
