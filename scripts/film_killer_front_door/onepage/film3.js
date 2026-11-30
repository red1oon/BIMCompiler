// ⚠ DO NOT REMOVE — FILM 3 (ORGANISE + THE INVOICE INSIDE), stage `org3` of facts.js (FILM=3). READ out/facts.log AFTER EVERY RUN. Plan: bim-compiler prompts/FILM_KILLER_FRONT_DOOR.md "FILM 3"; features: prompts/SHEET_FRONT_DOOR.md §41 / §41.1 (Organise, what it does with the attachments) and §40 (the ERP drafts from the data inside a PDF).
// The file is MADE (film3_invoice.js: 3 pages, Factur-X data inside, addressed to the demo client, from the demo books' own vendor, tax at the books' own default rate); nothing of the owner's or a third party's. Part 1 drives the REAL PDF page (pdf/index.html) with real clicks and keys:
// open -> Organise -> Rotate right on the sideways page, Delete the blank page, Undo, Redo -> Alt+Left / Alt+Right -> Download (the REAL downloaded file is re-read by poppler / pdfdetach) -> Done -> Extract (the honest contrast). Part 2 drives the REAL ERP page (erp/idempiere.html): the REAL downloaded file is dropped
// (a synthetic DragEvent carrying a real File, as Film 2; a real drag from a file manager is not verified) -> the draft from the data inside; then the same invoice with its data's total changed by "another tool" -> refused naming the rule. Every still of a PDF page is judged by check INK / TOP (facts.js), every still of the Organise grid and of the ERP by check WIN (erp_kit.js).
'use strict';
module.exports = async function run(C) {
  const { br, out, L, J, sleep, BASE, OOTB, tmp, fs, path, newPage, logFrom, waitLog, SHOTS, cp, shot, pick, download, stat, inkWait, VP } = C;
  const K = require('./erp_kit.js')(C), { erpQT, snap, grid, tabTo, homeCount, closeWindow, dropFiles, sig, doneRe, winShot, clipTop, noteIs, topControlDom } = K;
  const FI = require('./film3_invoice.js'), IX = require(path.join(OOTB, 'pdf/invoice_xml.js')), DX = require(path.join(OOTB, 'pdf/door_xml.js')), SD = require(path.join(OOTB, 'erp/sheet_door.js'));
  const f3 = out.f3 = { errors: [], org: {}, erp: {} }, sha = (b) => require('crypto').createHash('sha256').update(b).digest('hex').slice(0, 12);
  const sh = (c, a) => cp.spawnSync(c, a, { encoding: 'utf8', maxBuffer: 1 << 26 });
  const pdfinfo = (f, p) => { const o = sh('pdfinfo', p ? ['-f', String(p), '-l', String(p), f] : [f]).stdout; return { pages: +(/Pages:\s+(\d+)/.exec(o) || [])[1], rot: p ? +(new RegExp('Page\\s+' + p + ' rot:\\s+(\\d+)').exec(o) || [])[1] : null }; };
  const text = (f, p) => sh('pdftotext', ['-f', String(p), '-l', String(p), '-layout', f, '-']).stdout;
  const attach = (f) => { const l = sh('pdfdetach', ['-list', f]).stdout, m = /^(\d+) embedded files?/m.exec(l); return { n: m ? +m[1] : 0, list: l.split('\n').filter(x => /^\d+: /.test(x)).map(x => x.replace(/^\d+: /, '')) }; };
  const xmlOf = (f) => { const d = path.join(tmp, 'xo_' + path.basename(f)); fs.mkdirSync(d, { recursive: true }); sh('pdfdetach', ['-saveall', '-o', d + '/', f]); const n = fs.existsSync(d) && fs.existsSync(path.join(d, 'factur-x.xml')) ? 'factur-x.xml' : null; return n ? { name: n, bytes: fs.readFileSync(path.join(d, n)) } : null; };

  // ================= the made file, and what it must be (§FILM3_INVOICE_VALID is printed at the end, once the books have drafted it) =================
  // the books' own default tax rate, read from the ERP in part 2; the file needs it first, so a probe session reads it (the same login the film uses, no still taken)
  const erpLogin = async (tag) => { const A = await newPage('erp/idempiere.html', { width: 1700, height: 900, deviceScaleFactor: 1920 / 1700 }, tag); await waitLog(A, /^§IDEMPIERE boot db=/, 0, 240000); await waitLog(A, /^§DOOR-DROP overlay ready/, 0, 90000).catch(() => { f3.noOverlay = true; });
    const pk = (list, nm) => A.evaluate((l, n) => { const e = Array.prototype.filter.call(document.querySelectorAll(l + ' .idmp-login-user'), x => { const m = x.querySelector('.nm'); return m && m.textContent.trim() === n; })[0]; if (e) e.click(); return !!e; }, list, nm);
    await A.waitForFunction(() => document.getElementById('idmp-login').style.display === 'flex', { timeout: 90000 }); await sleep(600); if (await pk('#idmp-login-clients', 'GardenWorld')) await sleep(400); await A.waitForFunction(() => document.querySelectorAll('#idmp-login-users .idmp-login-user').length > 0, { timeout: 30000 });
    if (!(await pk('#idmp-login-users', 'GardenAdmin'))) throw new Error('GardenAdmin is not on the login card'); await A.waitForFunction(() => { const e = document.getElementById('idmp-login-step2'); return e && e.style.display !== 'none'; }, { timeout: 30000 });
    await A.evaluate(() => { const s = document.getElementById('idmp-login-org'); s.value = '11'; s.dispatchEvent(new Event('change')); }); await sleep(400); await A.click('#idmp-login-ok'); await A.waitForFunction(() => { const t = document.getElementById('idmp-tree'); return t && t.children.length > 0; }, { timeout: 90000 });
    await A.evaluate(() => new Promise(r => { window.__crud.withSidecar(() => r(1)); })); await sleep(1800); return A; };
  const P0 = await erpLogin('erp3probe'); const taxRows = await erpQT(P0)("SELECT name, rate FROM c_tax WHERE isdefault='Y' AND ad_client_id=11", []); f3.defaultTax = taxRows.map(r => ({ name: r.name, rate: Number(r.rate) }));
  const vend = await erpQT(P0)("SELECT name, isvendor FROM c_bpartner WHERE ad_client_id=11 AND name=?", [FI.BASE.seller]); const prods = await erpQT(P0)("SELECT value FROM m_product WHERE ad_client_id=11 AND value IN ('Oak','Elm','Azalea Bush')", []);
  f3.booksKnow = { seller: vend.length === 1 && vend[0].isvendor === 'Y', products: prods.map(r => r.value).sort() }; await P0.close();
  if (f3.defaultTax.length !== 1) throw new Error('the books do not have ONE default tax rate: ' + J(f3.defaultTax)); const RATE = f3.defaultTax[0].rate;
  const made = await FI.make(OOTB, RATE), FILE = path.join(tmp, 'inv.pdf'); fs.writeFileSync(FILE, made.bytes);
  const alt = await FI.make(OOTB, RATE, { grand: '199.50' }, true), ALT = Buffer.from(alt.bytes);   // the same invoice, its DATA's total changed by another tool; the printed page is the original's
  const ex0 = xmlOf(FILE), inv0 = ex0 && IX.parse(IX.decode(ex0.bytes)), judge0 = inv0 && DX.judge(SD, inv0);
  const p1 = text(FILE, 1), amts = (p1.match(/^\s*\S.*?\s(\d+\.\d\d)\s*$/gm) || []).map(l => +/(\d+\.\d\d)\s*$/.exec(l)[1]), printedTotal = +(/Total\s+(\d+\.\d\d)/.exec(p1) || [])[1], printedSub = +(/Subtotal\s+(\d+\.\d\d)/.exec(p1) || [])[1];
  const lineAmts = made.v.lines.map(l => +l.amount), pageSum = Math.round(lineAmts.reduce((s, x) => s + x, 0) * 100) / 100;
  f3.file = { name: 'inv.pdf', bytes: made.bytes.length, sha: sha(made.bytes), pages: pdfinfo(FILE).pages, rot2: pdfinfo(FILE, 2).rot, attach: attach(FILE), reader: inv0 ? { number: inv0.number, lines: inv0.lines.length, seller: inv0.seller.name, buyer: inv0.buyer.name, grand: inv0.grand, tax: inv0.tax } : null, judge: judge0 && { ok: judge0.ok, rule: judge0.rule }, printed: { sub: printedSub, total: printedTotal, lineSum: pageSum, amts }, ratePct: RATE, text2: text(FILE, 2).split('\n')[0].trim() };
  L('the made file: ' + J(f3.file)); L('books know: ' + J(f3.booksKnow) + ' default tax: ' + J(f3.defaultTax));

  // ================= PART 1: the PDF page =================
  const pg = await newPage('pdf/index.html', VP, 'pdf3'); await pg.waitForFunction(() => window.PdfPage && document.getElementById('b-open'), { timeout: 30000 }); await sleep(800);
  const key = async (mods, k) => { for (const m of mods) await pg.keyboard.down(m); await pg.keyboard.press(k); for (const m of mods) await pg.keyboard.up(m); };
  const HEAD = async () => ({ x: 0, y: 0, width: 1500, height: 419 }), docRect = (N) => pg.evaluate((n) => { const e = document.querySelector('.pg[data-p="' + n + '"]'); if (!e) return null; const b = e.getBoundingClientRect(); return { x: b.left + scrollX, y: b.top + scrollY, width: b.width, height: b.height }; }, N);
  await shot(pg, 'b1_empty', 'the PDF page, empty, before a file is opened', 'head');
  const n0 = await pick(pg, FILE); f3.o1 = { chosen: { name: 'inv.pdf', bytes: made.bytes.length } };
  f3.o1.open = await waitLog(pg, /^§PDFED-OPEN ok=true/, n0, 30000); await waitLog(pg, /^§EDSHEET-LAYER/, n0, 30000); await sleep(1000); f3.o1.stat = await stat(pg); f3.o1.pages = +(/pages=(\d+)/.exec(f3.o1.open || '') || [])[1];
  L('o1 open: ' + f3.o1.open + ' | page says "' + f3.o1.stat + '"');
  await shot(pg, 'o1_open', 'the 3-page invoice as the PDF page opens it: ' + f3.o1.stat, await HEAD());
  { // page 2 reads sideways: scrolled into view, drawn (check INK on page 2), the sideways text in the clip
    await pg.evaluate(() => document.querySelector('.pg[data-p="2"]').scrollIntoView({ block: 'start' })); await sleep(700); pg.__N = 2; pg.__fileTag = 'p2'; pg.__ref = {};
    const r2 = await docRect(2); f3.o1.page2 = { w: Math.round(r2.width), h: Math.round(r2.height), landscape: r2.width > r2.height };
    await shot(pg, 'o1_p2', 'page 2 as the page draws it: it reads sideways (the page is ' + f3.o1.page2.w + ' x ' + f3.o1.page2.h + ' px)', { x: Math.max(0, r2.x - 20), y: r2.y + r2.height - 419, width: Math.min(1500, r2.width + 40), height: 419 });
    pg.__N = 1; pg.__fileTag = ''; await pg.evaluate(() => window.scrollTo(0, 0)); await sleep(500); }
  const og = pg.__og = {};   // the Organise grid: what the page shows, read from its own DOM
  const ogInfo = () => pg.evaluate(() => ({ say: (document.getElementById('og-say') || {}).textContent, count: (document.getElementById('og-count') || {}).textContent, nodes: Array.prototype.map.call(document.querySelectorAll('#og-grid .og'), n => { const th = n.querySelector('.th'), c = th && th.querySelector('canvas'), b = th.getBoundingClientRect(); let ink = -1; if (c && c.width > 0) { const d = c.getContext('2d').getImageData(0, 0, c.width, c.height).data; let k = 0, t = 0; for (let i = 0; i < d.length; i += 4 * 3) { t++; if (d[i + 3] > 0 && d[i] < 120 && d[i + 1] < 120 && d[i + 2] < 120) k++; } ink = k / t; }
    return { cap: n.querySelector('.cap').textContent, sel: n.classList.contains('sel'), tw: Math.round(b.width), thh: Math.round(b.height), canvasW: c ? c.width : 0, ink: +ink.toFixed(5) }; }) }));
  // an Organise still is taken only when the grid is what the facts name: n thumbnails, which are selected, which are blank / sideways, all drawn; before AND after the picture (check WIN)
  const ogExpect = (e) => async () => { const i = await ogInfo(), ok = i.nodes.length === e.n && i.nodes.every(x => x.canvasW > 0) && J(i.nodes.map(x => x.sel)) === J(e.sel) && i.nodes.every((x, k) => (x.ink > 0.0003) === !e.blank[k]) && i.nodes.every((x, k) => (x.tw > x.thh) === !!e.land[k]);
    return { ok, n: i.nodes.length, sel: i.nodes.map(x => x.sel ? 1 : 0).join(''), ink: i.nodes.map(x => x.ink).join('/'), land: i.nodes.map(x => x.tw > x.thh ? 'L' : 'P').join(''), say: (i.say || '').slice(0, 90), expect: J(e) }; };
  const ogShot = async (id, note, e) => { C.pgRef = pg; await winShot(pg, id, note, ogExpect(e), HEAD); };
  const nodes = () => pg.$$('#og-grid .og'), opLine = (n) => logFrom(pg, /^§PDFORG-(OP|UNDO|REDO) /, n).pop(), sel = async (i) => { const n = pg.__log.length, ns = await nodes(); await ns[i].click(); await waitLog(pg, /^§PDFORG-SELECT/, n, 8000); await sleep(400); };
  await topControlDom(pg).catch(() => null);
  // ---- o2: Organise ----
  { const n = pg.__log.length; await pg.click('#b-org'); await waitLog(pg, /^§PDFORG-OPEN/, n, 30000); for (let t = 0; t < 120; t++) { const i = await ogInfo(); if (i.nodes.length === 3 && i.nodes.every(x => x.canvasW > 0)) break; await sleep(250); } await sleep(500);
    og.open = logFrom(pg, /^§PDFORG-OPEN/, n)[0]; f3.o2 = { open: og.open, say: (await ogInfo()).say };
    await ogShot('o2_grid', 'Organise: the grid of the three pages', { n: 3, sel: [false, false, false], blank: [false, false, true], land: [false, true, false] });
    await sel(1); const nR = pg.__log.length; await pg.click('#og-rr'); await waitLog(pg, /^§PDFORG-OP op="rotated/, nR, 8000); await sleep(1500); for (let t = 0; t < 40; t++) { const i = await ogInfo(); if (i.nodes.every(x => x.canvasW > 0) && !(i.nodes[1].tw > i.nodes[1].thh)) break; await sleep(250); }
    f3.o2.rotate = { op: opLine(nR), say: (await ogInfo()).say }; L('o2 rotate: ' + f3.o2.rotate.op); await ogShot('o2_rot', 'page 2 selected, Rotate right: it is upright', { n: 3, sel: [false, true, false], blank: [false, false, true], land: [false, false, false] });
    await sel(2); const nD = pg.__log.length; await pg.click('#og-del'); await waitLog(pg, /^§PDFORG-OP op="removed/, nD, 8000); await sleep(1200); f3.o2.del = { op: opLine(nD), say: (await ogInfo()).say };
    L('o2 delete: ' + f3.o2.del.op); await ogShot('o2_del', 'the blank page 3 selected, Delete: two pages', { n: 2, sel: [false, false], blank: [false, false], land: [false, false] });
    const nU = pg.__log.length; await key(['Control'], 'KeyZ'); await waitLog(pg, /^§PDFORG-UNDO/, nU, 8000); await sleep(1300); f3.o2.undo = { op: opLine(nU), say: (await ogInfo()).say }; L('o2 undo: ' + f3.o2.undo.op);
    await ogShot('o2_undo', 'Ctrl+Z: the blank page is back', { n: 3, sel: [false, false, true], blank: [false, false, true], land: [false, false, false] });
    const nY = pg.__log.length; await key(['Control'], 'KeyY'); await waitLog(pg, /^§PDFORG-REDO/, nY, 8000); await sleep(1300); f3.o2.redo = { op: opLine(nY), say: (await ogInfo()).say }; L('o2 redo: ' + f3.o2.redo.op);
    await ogShot('o2_redo', 'Ctrl+Y: it is gone again', { n: 2, sel: [false, false], blank: [false, false], land: [false, false] }); }
  // ---- o3: the keyboard moves a page ----
  { await sel(1); const n1 = pg.__log.length; await key(['Alt'], 'ArrowLeft'); await waitLog(pg, /^§PDFORG-OP op="moved/, n1, 8000); await sleep(1300); f3.o3 = { first: opLine(n1), firstSay: (await ogInfo()).say }; L('o3 Alt+Left: ' + f3.o3.first);
    await ogShot('o3_first', 'Alt+Left: page 2 is first', { n: 2, sel: [true, false], blank: [false, false], land: [false, false] });
    const n2 = pg.__log.length; await key(['Alt'], 'ArrowRight'); await waitLog(pg, /^§PDFORG-OP op="moved/, n2, 8000); await sleep(1300); f3.o3.back = opLine(n2); f3.o3.backSay = (await ogInfo()).say; L('o3 Alt+Right: ' + f3.o3.back);
    await ogShot('o3_back', 'Alt+Right: back in order', { n: 2, sel: [false, true], blank: [false, false], land: [false, false] }); }
  // ---- o4: Download (the real file), Done ----
  { const n = pg.__log.length, dl = await download(pg, '#og-dl', /_organised\.pdf$/); await sleep(500); const dlog = logFrom(pg, /^§PDFORG-DOWNLOAD/, n)[0], inpl = logFrom(pg, /^§PDFORG-INPLACE/, n)[0], hist = logFrom(pg, /^§PDFORG-HISTORY/, n)[0], i = await ogInfo();
    f3.o4 = { file: dl && path.basename(dl).replace(/^pdf3_/, ''), say: i.say, download: dlog, inplace: inpl, history: hist }; if (!dl) throw new Error('Download gave no file'); const OF = path.join(tmp, 'inv_organised.pdf'); fs.copyFileSync(dl, OF); const orgBytes = fs.readFileSync(OF);
    const a = attach(OF), x = xmlOf(OF), inv1 = x && IX.parse(IX.decode(x.bytes));
    f3.o4.result = { bytes: orgBytes.length, sha: sha(orgBytes), pages: pdfinfo(OF).pages, rot2: pdfinfo(OF, 2).rot, page1: /INVOICE/.test(text(OF, 1)), page2: text(OF, 2).split('\n')[0].trim(), attach: a, xmlSame: !!x && !!ex0 && sha(x.bytes) === sha(ex0.bytes), reader: inv1 ? { number: inv1.number, lines: inv1.lines.length, grand: inv1.grand } : null, gs: sh('gs', ['-q', '-dNODISPLAY', '-dNOSAFER', '-dBATCH', '-dNOPAUSE', OF]).stderr.trim().slice(0, 120) };
    L('o4 download: ' + dlog + ' | ' + inpl + ' | page says "' + i.say + '" | result ' + J(f3.o4.result)); f3.orgBytes = orgBytes;
    await ogShot('o4_saved', 'Download: ' + i.say, { n: 2, sel: [false, true], blank: [false, false], land: [false, false] });
    const nd = pg.__log.length; await pg.click('#og-done'); await waitLog(pg, /^§PDFORG-DONE/, nd, 30000); await waitLog(pg, /^§PDFED-OPEN ok=true/, nd, 30000).catch(() => null); await sleep(1500); pg.__ref = {}; f3.o4.done = logFrom(pg, /^§PDFORG-DONE/, nd)[0]; f3.o4.doneStat = await stat(pg); L('o4 done: ' + f3.o4.done + ' | page says "' + f3.o4.doneStat + '"');
    await inkWait(pg, 'o4_done', 1); await shot(pg, 'o4_done', 'Done: the page view of the organised file: ' + f3.o4.doneStat, await HEAD()); }
  // ---- o5: Extract (the honest contrast) ----
  { const n = pg.__log.length; await pg.click('#b-org'); await waitLog(pg, /^§PDFORG-OPEN/, n, 30000); for (let t = 0; t < 120; t++) { const i = await ogInfo(); if (i.nodes.length === 2 && i.nodes.every(x => x.canvasW > 0)) break; await sleep(250); } await sleep(600);
    await sel(0); const nE = pg.__log.length, dl = await download(pg, '#og-extract', /_pages_1\.pdf$/); await sleep(500); const i = await ogInfo(), el = logFrom(pg, /^§PDFORG-DOWNLOAD kind=extract/, nE)[0], loss = logFrom(pg, /^§PDFORG-LOSS/, nE)[0];
    if (!dl) throw new Error('Extract gave no file'); const XF = path.join(tmp, 'extracted.pdf'); fs.copyFileSync(dl, XF); f3.o5 = { say: i.say, download: el, loss, result: { pages: pdfinfo(XF).pages, attach: attach(XF), page1: /INVOICE/.test(text(XF, 1)) } }; L('o5 extract: ' + el + ' | ' + loss + ' | page says "' + i.say + '" | ' + J(f3.o5.result));
    await ogShot('o5_extract', 'Extract page 1: ' + i.say, { n: 2, sel: [true, false], blank: [false, false], land: [false, false] }); }
  f3.pdfErrors = pg.__errs.slice(); await pg.close();

  // ================= PART 2: the ERP =================
  const A = await erpLogin('erp3'); C.pgRef = A; const EQT = erpQT(A); f3.erp.session = await A.evaluate(() => ({ actor: window.APP.actor, client: window.APP.clientId, org: window.APP.orgId }));
  const u0 = await homeCount(A, 'Unprocessed Documents'); f3.erp.u0 = u0; await topControlDom(A);
  const homeExpect = (n) => async () => { const v = await A.evaluate(() => { const t = Array.prototype.filter.call(document.querySelectorAll('#idmp-home .ds'), x => { const d = x.querySelector('.dl'); return d && d.textContent.trim() === 'Unprocessed Documents'; })[0]; return t ? Number(t.getAttribute('data-ds-count')) : null; }); return { ok: v === n, homeCount: v, expect: n }; };
  const tileClip = async () => { const r = await A.evaluate(() => { const t = Array.prototype.filter.call(document.querySelectorAll('#idmp-home .ds'), x => { const d = x.querySelector('.dl'); return d && d.textContent.trim() === 'Unprocessed Documents'; })[0]; if (!t) return null; const b = t.getBoundingClientRect(); return { cy: b.top + b.height / 2 }; }), cy = r ? r.cy : 300; return { x: 0, y: Math.max(0, Math.min(900 - 540, Math.round(cy - 270))), width: 1700, height: 540 }; };
  await winShot(A, 'h0_home', 'the ERP home, logged in at HQ: Unprocessed Documents ' + u0, homeExpect(u0), tileClip);
  const NAME = 'inv_organised.pdf', docno = made.v.number;
  { const n0e = A.__log.length, s0 = await sig(A), nInv0 = Number((await EQT('SELECT count(*) AS n FROM c_invoice', []))[0].n);
    const tk = await dropFiles(A, [{ name: NAME, bytes: f3.orgBytes }], '#idmp-content'); await waitLog(A, doneRe(NAME), n0e, 120000); await sleep(2800);
    const say = logFrom(A, /^§DOOR-DROP-SAY/, n0e)[0], draft = logFrom(A, /^§DOOR-DROP-DRAFT/, n0e)[0], xl = logFrom(A, /^§DOOR-DROP-XML/, n0e), attachLog = logFrom(A, /^§DOOR-DROP-ATTACH/, n0e)[0];
    const inv = (await EQT('SELECT i.*, bp.name AS bpname, dt.name AS dtname FROM c_invoice i LEFT JOIN c_bpartner bp ON bp.c_bpartner_id=i.c_bpartner_id LEFT JOIN c_doctype dt ON dt.c_doctype_id=COALESCE(i.c_doctype_id,i.c_doctypetarget_id) WHERE i.documentno=?', [docno]))[0] || {}, ID = inv.c_invoice_id;
    const ls = await EQT('SELECT il.line, il.qtyinvoiced, il.priceactual, il.linenetamt, p.value AS pv FROM c_invoiceline il LEFT JOIN m_product p ON p.m_product_id=il.m_product_id WHERE il.c_invoice_id=? ORDER BY il.line', [ID == null ? -1 : ID]);
    const fa = Number((await EQT('SELECT count(*) AS n FROM fact_acct WHERE ad_table_id=318 AND record_id=?', [ID == null ? -999999 : ID]))[0].n), nInv1 = Number((await EQT('SELECT count(*) AS n FROM c_invoice', []))[0].n), winId = +(/ window=(\d+)/.exec(draft || '') || [])[1];
    f3.erp.draft = { say, draft, xml: xl, attach: attachLog, taken: tk, record: ID, window: winId, partner: inv.bpname, doctype: inv.dtname, issotrx: inv.issotrx, docstatus: inv.docstatus, posted: inv.posted, totallines: inv.totallines, grandtotal: inv.grandtotal, facts: fa, invoicesBefore: nInv0, invoicesAfter: nInv1, lines: ls.map(l => ({ product: l.pv, qty: Number(l.qtyinvoiced), price: Number(l.priceactual), net: Number(l.linenetamt) })), asked: logFrom(A, /^§DOOR-DROP-ASK-SHOWN/, n0e).length };
    L('drop: ' + say + ' | ' + draft + ' | ' + xl.join(' | ') + ' | ' + attachLog + ' | invoice ' + J({ id: ID, status: inv.docstatus, posted: inv.posted, facts: fa, grand: inv.grandtotal }));
    const tabs = (await erpQT(A)('SELECT Name AS n FROM AD_Tab WHERE AD_Window_ID=? AND IsActive=\'Y\' ORDER BY SeqNo', [winId])).map(r => r.n); f3.erp.tabs = tabs;
    const sayText = ((/text="(.*)"$/.exec(say || '') || [])[1] || ''); await winShot(A, 'd1_drafted', 'the page says: ' + sayText, async () => { const s = await snap(A), r = s.note.filter(x => x.file === NAME)[0]; return { ok: !!r && r.state === 'drafted' && /Drafted: /.test(r.text) && s.form.documentno === docno && s.form.docstatus === 'IP' && s.formVisible && !s.lookupVisible, note: r && r.text, form: [s.form.documentno, s.form.docstatus, s.form.grandtotal] }; }, clipTop);
    await grid(A); await tabTo(A, tabs[1]); const gl = await grid(A); const lDb = await EQT('SELECT c_invoiceline_id FROM c_invoiceline WHERE c_invoice_id=? ORDER BY line', [ID]);
    await winShot(A, 'd2_lines', 'the window\'s line tab on that record, no Save pressed', async () => { const s = await snap(A); return { ok: s.active === tabs[1] && s.rows.length === lDb.length && J(s.rows.map(r => Number(r.id)).sort()) === J(lDb.map(r => Number(r.c_invoiceline_id)).sort()), tab: s.active, rows: s.rows.length }; }, clipTop);
    f3.erp.lineRows = gl.rows.map(r => ({ product: r.cells.M_Product_ID, qty: r.cells.QtyEntered || r.cells.QtyInvoiced || r.cells.Quantity || '', net: r.cells.LineNetAmt })); await tabTo(A, tabs[0]);
    await closeWindow(A); const u1 = await homeCount(A, 'Unprocessed Documents'); f3.erp.u1 = u1; await winShot(A, 'd4_home', 'the home: Unprocessed Documents ' + u1, homeExpect(u1), tileClip); }
  // ---- e2: the same invoice, its data's total changed by another tool: refused naming the rule ----
  { const s0 = await sig(A), n0e = A.__log.length, ALTN = 'inv_total_changed.pdf'; await dropFiles(A, [{ name: ALTN, bytes: ALT }], '#idmp-content'); await waitLog(A, doneRe(ALTN), n0e, 120000); await sleep(1000); const s1 = await sig(A);
    f3.erp.refuse = { say: logFrom(A, /^§DOOR-DROP-SAY/, n0e)[0], arith: logFrom(A, /^§DOOR-DROP-XML-ARITH/, n0e)[0], unchanged: s0 === s1, groups: logFrom(A, /^§CRUD-GROUP-PERSIST/, n0e).length, altTotal: '199.50', paperTotal: printedTotal }; L('refusal: ' + f3.erp.refuse.say + ' | ' + f3.erp.refuse.arith + ' | books unchanged=' + (s0 === s1));
    await winShot(A, 'r_total', 'the same invoice, its data\'s total changed by another tool', noteIs(A, ALTN, 'refused', /BR-CO-15/), clipTop); }
  f3.erp.errors = A.__errs.slice(); await A.close();

  // ================= §FILM3_INVOICE_VALID and the facts the narration rests on =================
  const dr = f3.erp.draft, eqn = (a, b) => Math.abs(Number(a) - Number(b)) < 0.005, say = (l) => (/ text="(.*)"$/.exec(l || '') || [])[1] || '';
  const valid = { reader: !!f3.file.reader && f3.file.reader.lines === 3 && f3.file.attach.list.indexOf('factur-x.xml') >= 0 && !!f3.file.judge && f3.file.judge.ok === true, pageSum: f3.file.printed.sub === pageSum && f3.file.printed.total === pageSum && eqn(f3.file.printed.lineSum, pageSum), drafted: !!dr && eqn(dr.grandtotal, f3.file.printed.total) && eqn(dr.totallines, f3.file.printed.sub), ratePct: RATE };
  valid.ok = valid.reader && valid.pageSum && valid.drafted; f3.valid = valid;
  L('§FILM3_INVOICE_VALID ok=' + valid.ok + ' reader_reads_the_data=' + valid.reader + ' (number ' + (f3.file.reader && f3.file.reader.number) + ', ' + (f3.file.reader && f3.file.reader.lines) + ' lines, EN 16931 arithmetic ' + (f3.file.judge && f3.file.judge.ok) + ') page_sum=' + valid.pageSum + ' (lines ' + pageSum.toFixed(2) + ' = printed subtotal ' + f3.file.printed.sub + ' = printed total ' + f3.file.printed.total + ') drafted_total_equals_paper=' + valid.drafted + ' (drafted ' + (dr && dr.grandtotal) + ' vs paper ' + f3.file.printed.total + ') books_default_tax=' + RATE + ' %');
  // the numbers card: counts only, each read from the tracked spec text that records the real-file runs (prompts/SHEET_FRONT_DOOR.md §40.1 table, and the W-PDF-ORGANISE corpus line); a number whose source is not found fails the build
  { const spec = fs.readFileSync(path.join(__dirname, '..', '..', '..', 'prompts', 'SHEET_FRONT_DOOR.md'), 'utf8'), m = (re) => re.exec(spec), a = m(/(\d+) of the 90 public invoices \(§37\.1\) carry one/), b = m(/\| sound \| (\d+) \|/), c = m(/per file: drafted \| (\d+) \/ (\d+) \((\d+) refused per side/), e = m(/draft equals the data on every field judged, except the tax total\*\* \| \*\*(\d+) \/ (\d+) per side/), g = m(/and the grand total too \| (\d+) \/ (\d+) \(the other/), h = m(/corpus (\d+) files: rotate \/ extract \/ split \/ merge right on (\d+)\/(\d+) by poppler and ghostscript/);
    f3.numbers = { source: 'prompts/SHEET_FRONT_DOOR.md', carry: a && +a[1], of: a && 90, sound: b && +b[1], drafted: c && +c[1], draftedOf: c && +c[2], refusedPerSide: c && +c[3], equalExceptTax: e && +e[1], equalOf: e && +e[2], grandEqual: g && +g[1], grandOf: g && +g[2], organiseFiles: h && +h[1], organiseRight: h && +h[2], organiseOf: h && +h[3],
      found: { xmlDrop: !!(a && b && c && e && g), organise: !!h }, lines: [a && a[0], b && b[0], c && c[0], e && e[0].replace(/\*/g, ''), g && g[0], h && h[0]] };
    f3.numbers.ok = f3.numbers.found.xmlDrop && f3.numbers.found.organise && f3.numbers.drafted + f3.numbers.refusedPerSide === f3.numbers.sound && f3.numbers.equalExceptTax === f3.numbers.drafted && f3.numbers.organiseRight === f3.numbers.organiseFiles && f3.numbers.organiseOf === f3.numbers.organiseFiles;
    L('§FILM3_NUMBERS ok=' + f3.numbers.ok + ' ' + J(f3.numbers)); }
  const d = out.d, o2 = f3.o2, r = f3.o4.result; d.f3NumbersOk = f3.numbers.ok === true; d.f3Dollars = Math.floor(parseFloat(made.v.grand)); d.f3Cents = Math.round((parseFloat(made.v.grand) - d.f3Dollars) * 100);
  d.f3Made = f3.file.pages === 3 && f3.file.rot2 === 270 && f3.file.attach.n === 1 && f3.booksKnow.seller === true && J(f3.booksKnow.products) === J(['Azalea Bush', 'Elm', 'Oak']);
  d.f3InvoiceValid = valid.ok;
  d.f3Open = f3.o1.pages === 3 && /3 pages/.test(f3.o1.stat) && f3.o1.page2.landscape === true;
  d.f3Rotate = /rotated page 2 right/.test((o2.rotate.op || '')) && /order=1,2@90,3/.test(o2.rotate.op || '');
  d.f3Says = /^Rotated page 2 right\. 3 pages\.$/.test(o2.rotate.say || '') && /^Removed page 3\. 2 pages\.$/.test(o2.del.say || '') && /^Undone: removed page 3\. 3 pages\.$/.test(o2.undo.say || '') && /^Redone/.test(o2.redo.say || '') && /^Page moved to position 1 of 2\./.test(f3.o3.firstSay || '') && /^Page moved to position 2 of 2\./.test(f3.o3.backSay || '');
  d.f3Delete = /removed page 3/.test(o2.del.op || '') && /pages=2 /.test(o2.del.op || '');
  d.f3UndoRedo = /§PDFORG-UNDO pages=3 /.test(o2.undo.op || '') && /§PDFORG-REDO pages=2 /.test(o2.redo.op || '') && / order=1,2@90,3$/.test(o2.undo.op || '') && / order=1,2@90$/.test(o2.redo.op || '');
  d.f3Keys = /moved page 2 earlier/.test(f3.o3.first || '') && / order=2@90,1$/.test(f3.o3.first || '') && /moved page 1 later/.test(f3.o3.back || '') && / order=1,2@90$/.test(f3.o3.back || '');
  d.f3Downloaded = /kind=organise file="inv_organised\.pdf" .* pages=2 /.test(f3.o4.download || '') && r.pages === 2 && r.rot2 === 0 && r.page1 === true && /DELIVERY NOTE/.test(r.page2) && /^Saved inv_organised\.pdf: 2 pages\. The attached invoice data still lists every line\.$/.test(f3.o4.say || '');
  d.f3InvoiceKept = / einvoice=true /.test(f3.o4.inplace || '') && r.attach.list.indexOf('factur-x.xml') >= 0 && r.xmlSame === true && !!r.reader && r.reader.number === made.v.number && r.reader.lines === 3 && r.reader.grand === made.v.grand;
  d.f3DoneView = /pages=2 /.test(f3.o4.done || '') && /2 pages/.test(f3.o4.doneStat || '');
  d.f3History = /kind=organise /.test(f3.o4.history || '') && /entries=\d+/.test(f3.o4.history || '');
  d.f3ExtractLoss = /^Extracted 1 page to inv_organised_pages_1\.pdf\. The invoice data attached to this file was not kept: it describes the whole document\.$/.test(f3.o5.say || '') && f3.o5.result.pages === 1 && f3.o5.result.attach.list.indexOf('factur-x.xml') < 0 && f3.o5.result.page1 === true;
  d.f3Drafted = dr.invoicesAfter === dr.invoicesBefore + 1 && dr.docstatus === 'IP' && dr.posted === 'N' && dr.facts === 0 && dr.asked === 0 && dr.issotrx === 'N' && /AP Invoice/.test(dr.doctype || '') && dr.partner === FI.BASE.seller && / attached=true/.test(dr.draft || '') && f3.erp.u1 === f3.erp.u0 + 1;
  d.f3DraftEqualsData = dr.lines.length === 3 && made.v.lines.every((l, i) => dr.lines[i].product === l.name && eqn(dr.lines[i].qty, l.qty) && eqn(dr.lines[i].price, l.price) && eqn(dr.lines[i].net, l.amount)) && eqn(dr.totallines, made.v.lineTotal) && eqn(dr.grandtotal, made.v.grand);
  d.f3Refused = /BR-CO-15/.test(say(f3.erp.refuse.say)) && / ok=false rule=BR-CO-15/.test(f3.erp.refuse.arith || '') && f3.erp.refuse.unchanged === true && f3.erp.refuse.groups === 0;
  d.f3WinStills = out.win.length >= 8 && out.win.every(x => x.ok);
  d.f3NoErrors = f3.pdfErrors.length === 0 && f3.erp.errors.length === 0;
  L('FILM3 derived ' + J({ u: [f3.erp.u0, f3.erp.u1], total: made.v.grand, rate: RATE }));
};
