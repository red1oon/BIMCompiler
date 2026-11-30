// ⚠ DO NOT REMOVE — FILM 4 (CONCEPT: A CODE ON THE PAGE IS DATA), stage `cod4` of facts.js (FILM=4). READ out/facts.log AFTER EVERY RUN. Plan: bim-compiler prompts/FILM_KILLER_FRONT_DOOR.md "FILM 4"; feature: prompts/SHEET_FRONT_DOOR.md §43 (invoice QR codes), live W-INVOICE-CODES.
// A MOCKUP: the invoice is MADE for the film (film3_invoice.js, one page, Factur-X data inside, addressed to the demo client, from the demo books' vendor) and a QR code is drawn on it by pdf/tests/code_fixture.js (qrcode-generator, a test-only dependency, hash-checked): (1) a MyInvois-style link built on the SDK's own example identifiers;
// (2) a ZATCA-style code whose TOTAL differs from the page (a MyInvois link holds no total, so the disagreement is shown with the format that does). No real MyInvois or ZATCA invoice is read (none is available): the strip SAYS made. Part 1: the real PDF page (Codes panel, the verify link SHOWN, never opened: the network log proves it);
// part 2: the real ERP drops the same files (the contradicted one refused, the books unchanged; the MyInvois one drafted with the code's words). Every PDF still by check INK / TOP (facts.js), every ERP / Codes still by check WIN (erp_kit.js).
'use strict';
module.exports = async function run(C) {
  const { out, L, J, sleep, OOTB, tmp, fs, path, newPage, logFrom, waitLog, cp, shot, pick, stat, VP } = C;
  const K = require('./erp_kit.js')(C), { erpQT, snap, homeCount, closeWindow, dropFiles, sig, doneRe, winShot, clipTop, noteIs, topControlDom, erpLogin } = K;
  const FI = require('./film3_invoice.js'), FX = require(path.join(OOTB, 'pdf/tests/code_fixture.js')), CFm = require(path.join(OOTB, 'pdf/code_formats.js'));
  const f4 = out.f4 = { errors: [], erp: {} }, sha = (b) => require('crypto').createHash('sha256').update(b).digest('hex').slice(0, 12);
  // ---- the made files ----
  const CACHE = path.join(require('os').homedir(), '.cache', 'bim_film4_codes'), C0 = await FX.ensureCorpus(CACHE); if (!C0.encoder.ok) throw new Error('the QR encoder was not fetched / its hash differs: ' + C0.encoder.why);
  f4.encoder = { name: 'qrcode-generator 1.4.4', ok: C0.encoder.ok, sha256: C0.encoder.sha256, licence: FX.MAN.encoder.licence, role: 'test-only: draws the QR of the MADE pages' };
  const tlv = (a) => Buffer.concat(a.map((v, i) => { const b = Buffer.from(v, 'utf8'); return Buffer.concat([Buffer.from([i + 1, b.length]), b]); })).toString('base64');
  const MYI = { host: 'preprod.myinvois.hasil.gov.my', uuid: 'F9D425P6DS7D8IU', longId: 'LIJAF97HJJKH8298KHADH09908570FDKKS2LSIUHB377373' }; MYI.url = 'https://' + MYI.host + '/' + MYI.uuid + '/share/' + MYI.longId;
  const P0 = await erpLogin('erp4probe'), taxRows = await erpQT(P0)("SELECT name, rate FROM c_tax WHERE isdefault='Y' AND ad_client_id=11", []); await P0.close();
  if (taxRows.length !== 1) throw new Error('the books do not have ONE default tax rate'); const RATE = Number(taxRows[0].rate); f4.books = { defaultTax: taxRows.map(r => ({ name: r.name, rate: Number(r.rate) })) };
  const inv = await FI.make(OOTB, RATE, {}, false, true), pos = { enc: C0.encoder.path, x: 60, y: 460, size: 110, page: 0 };
  const F_MYI = await FX.addQr(inv.bytes, MYI.url, Object.assign({ as: 'image' }, pos));
  const zTlv = tlv([FI.BASE.seller, '100025906700003', '2026-11-20T00:00:00Z', '199.50', '0.00']), F_BAD = await FX.addQr(inv.bytes, zTlv, Object.assign({ as: 'vector' }, pos));
  const N_MYI = 'invoice_myinvois_code.pdf', N_BAD = 'invoice_code_contradicts.pdf'; fs.writeFileSync(path.join(tmp, N_MYI), F_MYI); fs.writeFileSync(path.join(tmp, N_BAD), F_BAD);
  f4.made = { invoice: { number: inv.v.number, seller: inv.v.seller, buyer: inv.v.buyer, total: inv.v.grand, ratePct: RATE }, myinvois: { file: N_MYI, bytes: F_MYI.length, sha: sha(F_MYI), uuid: MYI.uuid, url: MYI.url, source: 'MADE: the SDK\'s own example identifiers in a link of the SDK\'s shape' }, contradicts: { file: N_BAD, bytes: F_BAD.length, sha: sha(F_BAD), codeTotal: '199.50', printedTotal: inv.v.grand, format: 'ZATCA-style TLV, MADE' } };
  L('made: ' + J(f4.made));
  // ---- part 1: the PDF page ----
  const pg = await newPage('pdf/index.html', VP, 'pdf4'); await pg.waitForFunction(() => window.PdfPage && document.getElementById('b-open'), { timeout: 30000 }); await sleep(800);
  const pageRect = () => pg.evaluate(() => { const e = document.querySelector('.pg[data-p="1"]'), b = e.getBoundingClientRect(); return { x: b.left + scrollX, y: b.top + scrollY, width: b.width, height: b.height }; });
  const codesClip = async () => { const r = await pg.evaluate(() => { const e = document.getElementById('codes'), b = e.getBoundingClientRect(); return { y: b.top + scrollY }; }); return { x: 0, y: Math.max(0, r.y - 70), width: 1500, height: 419 }; };
  const cardsOf = () => pg.evaluate(() => Array.from(document.querySelectorAll('#codes .code')).map(d => ({ page: Number(d.dataset.page), format: d.dataset.format, disagree: Number(d.dataset.disagree), lines: Array.from(d.children).map(c => ({ cls: c.className, text: c.innerText })), links: Array.from(d.querySelectorAll('a')).map(a => ({ href: a.href, text: a.textContent, rel: a.rel, target: a.target })) })));
  const ctext = (c) => c.lines.map(l => l.text).join(' | ');
  await shot(pg, 'b1_empty', 'the PDF page, empty, before a file is opened', 'head');
  async function open(name, file) { const n = await pick(pg, file); const rd = await waitLog(pg, /^§PDFCODES-(READ|ERROR)/, n, 120000); await waitLog(pg, /^§PDFED-OPEN ok=true/, n, 30000); await sleep(1800); const cards = await cardsOf(); return { n, read: rd, show: logFrom(pg, /^§PDFCODES-SHOW /, n), sum: logFrom(pg, /^§PDFCODES /, n)[0] || '', cards, say: await pg.$eval('#codes-say', e => e.textContent), stat: await stat(pg) }; }
  const q1 = f4.q1 = await open('myinvois', path.join(tmp, N_MYI)); L('q1: ' + q1.read + ' | ' + q1.sum + ' | say "' + q1.say + '" | cards ' + J(q1.cards.map(ctext)) + ' | links ' + J(q1.cards.map(c => c.links)));
  { const r = await pageRect(); await shot(pg, 'q1_page', 'the invoice made for this film, with the code drawn on it: ' + q1.stat, { x: Math.max(0, r.x - 20), y: r.y + 330, width: Math.min(1500, r.width + 40), height: 419 }); }
  C.pgRef = pg; const codeExpect = (fmt, rx, dis) => async () => { const cs = await cardsOf(), c = cs[0]; return { ok: cs.length === 1 && c.format === fmt && c.disagree === dis && rx.test(ctext(c)), cards: cs.map(ctext).join(' || ').slice(0, 300) }; };
  await winShot(pg, 'q1_codes', 'the Codes panel: ' + q1.say, codeExpect('myinvois', /MyInvois e-invoice/, 0), codesClip);
  f4.q1.link = q1.cards[0] && q1.cards[0].links[0]; f4.q1.noPortalRequest = !pg.__req.some(u => /hasil\.gov\.my/.test(u)); f4.q1.requests = pg.__req.length;
  const q2 = f4.q2 = await open('contradicts', path.join(tmp, N_BAD)); L('q2: ' + q2.read + ' | cards ' + J(q2.cards.map(ctext)));
  await winShot(pg, 'q2_codes', 'the Codes panel on the page whose total differs from its code', codeExpect('zatca', /The QR code says the total is 199\.50; the page prints 189\.50\./, 1), codesClip);
  f4.noPortalRequest = !pg.__req.some(u => /hasil\.gov\.my|zatca\.gov|lhdn/i.test(u)); f4.pdfErrors = pg.__errs.slice(); await pg.close();
  // ---- part 2: the ERP ----
  const A = await erpLogin('erp4'); C.pgRef = A; const EQT = erpQT(A); f4.erp.session = await A.evaluate(() => ({ actor: window.APP.actor, client: window.APP.clientId, org: window.APP.orgId }));
  const u0 = await homeCount(A, 'Unprocessed Documents'); f4.erp.u0 = u0; await topControlDom(A);
  const homeEx = (n) => async () => { const v = await A.evaluate(() => { const t = Array.prototype.filter.call(document.querySelectorAll('#idmp-home .ds'), x => { const d = x.querySelector('.dl'); return d && d.textContent.trim() === 'Unprocessed Documents'; })[0]; return t ? Number(t.getAttribute('data-ds-count')) : null; }); return { ok: v === n, homeCount: v, expect: n }; };
  const tile = async () => { const r = await A.evaluate(() => { const t = Array.prototype.filter.call(document.querySelectorAll('#idmp-home .ds'), x => { const d = x.querySelector('.dl'); return d && d.textContent.trim() === 'Unprocessed Documents'; })[0]; if (!t) return null; const b = t.getBoundingClientRect(); return { cy: b.top + b.height / 2 }; }), cy = r ? r.cy : 300; return { x: 0, y: Math.max(0, Math.min(900 - 540, Math.round(cy - 270))), width: 1700, height: 540 }; };
  await winShot(A, 'h0_home', 'the ERP home, logged in at HQ: Unprocessed Documents ' + u0, homeEx(u0), tile);
  { const s0 = await sig(A), n0 = A.__log.length; await dropFiles(A, [{ name: N_BAD, bytes: Buffer.from(F_BAD) }], '#idmp-content'); await waitLog(A, doneRe(N_BAD), n0, 120000); await sleep(1200); const s1 = await sig(A);
    f4.erp.refuse = { say: logFrom(A, /^§DOOR-DROP-SAY/, n0)[0], code: logFrom(A, /^§DOOR-DROP-CODE/, n0), unchanged: s0 === s1, groups: logFrom(A, /^§CRUD-GROUP-PERSIST/, n0).length }; L('refusal: ' + f4.erp.refuse.say + ' | ' + J(f4.erp.refuse.code) + ' | unchanged=' + (s0 === s1));
    await winShot(A, 'r_code', 'the page whose code contradicts its data, dropped', noteIs(A, N_BAD, 'refused', /The QR code says the total is 199\.50; the invoice data says 189\.50\./), clipTop); }
  { const n0 = A.__log.length, nInv0 = Number((await EQT('SELECT count(*) AS n FROM c_invoice', []))[0].n); await dropFiles(A, [{ name: N_MYI, bytes: Buffer.from(F_MYI) }], '#idmp-content'); await waitLog(A, doneRe(N_MYI), n0, 120000); await sleep(2800);
    const say = logFrom(A, /^§DOOR-DROP-SAY/, n0)[0], draft = logFrom(A, /^§DOOR-DROP-DRAFT/, n0)[0], code = logFrom(A, /^§DOOR-DROP-CODE/, n0), att = logFrom(A, /^§DOOR-DROP-ATTACH/, n0)[0];
    const iv = (await EQT('SELECT i.*, bp.name AS bpname FROM c_invoice i LEFT JOIN c_bpartner bp ON bp.c_bpartner_id=i.c_bpartner_id WHERE i.documentno=?', [inv.v.number]))[0] || {}, ID = iv.c_invoice_id, nInv1 = Number((await EQT('SELECT count(*) AS n FROM c_invoice', []))[0].n);
    f4.erp.draft = { say, draft, code, attach: att, record: ID, partner: iv.bpname, docstatus: iv.docstatus, posted: iv.posted, grandtotal: iv.grandtotal, invoicesBefore: nInv0, invoicesAfter: nInv1 }; L('drop: ' + say + ' | ' + code.join(' | ') + ' | ' + draft);
    const sayText = ((/text="(.*)"$/.exec(say || '') || [])[1] || ''); await winShot(A, 'd1_drafted', 'the page says: ' + sayText.slice(0, 160), async () => { const s = await snap(A), r = s.note.filter(x => x.file === N_MYI)[0]; return { ok: !!r && r.state === 'drafted' && /Drafted: /.test(r.text) && s.form.documentno === inv.v.number && s.form.docstatus === 'IP' && s.formVisible && !s.lookupVisible, note: r && r.text.slice(0, 200), form: [s.form.documentno, s.form.docstatus, s.form.grandtotal] }; }, clipTop);
    await closeWindow(A); const u1 = await homeCount(A, 'Unprocessed Documents'); f4.erp.u1 = u1; await winShot(A, 'd4_home', 'the home: Unprocessed Documents ' + u1, homeEx(u1), tile); }
  f4.erp.errors = A.__errs.slice(); await A.close();
  // ---- the formats card: the live table, and what the live witness measured (W-INVOICE-CODES, the log of this build's witnesses run) ----
  const W = process.env.WITD && fs.existsSync(path.join(process.env.WITD, 'w_invcodes_live.log')) ? fs.readFileSync(path.join(process.env.WITD, 'w_invcodes_live.log'), 'utf8') : '', wv = /§INVCODES-VERDICT PASS judged=(\d+) failed=(\d+)/.exec(W) || [];
  const keys = {}; (W.match(/§INVCODES-CHECK key=\S+ (OK|FAIL|INCONCLUSIVE)/g) || []).forEach(l => { const m = /key=(\S+) (\w+)/.exec(l); keys[m[1]] = m[2]; });
  const rx = { myinvois: /^(Y1|M1|E4)/, zatca: /^(Y2|Z1|Z2|E1|E2|E3)/, swissqr: /^(Y3|P2)/, epc: /^(Y4|P1)/ };
  f4.formats = CFm.FORMATS.map(r => { const ks = Object.keys(keys).filter(k => rx[r.id] && rx[r.id].test(k)); return { id: r.id, name: r.name, holds: r.parts.map(p => p[0]), limits: String(r.limits), checks: ks.length, ok: ks.filter(k => keys[k] === 'OK').length }; });
  f4.witness = { judged: +wv[1], failed: +wv[2], line: wv[0] || null, keys: Object.keys(keys).length };
  L('§FILM4_FORMATS ' + J({ formats: f4.formats.map(x => [x.id, x.ok + '/' + x.checks]), witness: f4.witness }));
  // ---- the concept list of the last card: taken from the live README's "What is still concept" section and §43's limits; each line shown only if its source text is found ----
  const rd = fs.readFileSync(path.join(OOTB, 'pdf/README.md'), 'utf8'), sec = /## What is still concept[^\n]*\n([\s\S]*?)\n## /.exec(rd), qrb = sec && /- \*\*QR codes on an invoice page\.\*\*([^\n]*)/.exec(sec[1]), spec = fs.readFileSync(path.join(__dirname, '..', '..', '..', 'prompts', 'SHEET_FRONT_DOOR.md'), 'utf8');
  const hn = /a QR has no line items, so it checks the header and\s+total/.exec(spec), india = /India GST e-invoice \(the IRP's signed payload/.exec(spec), nol = f4.noPortalRequest;
  f4.concept = { readmeHeading: sec ? 'What is still concept, not tested in real use' : null, readme: qrb ? qrb[1].trim() : null, headerAndTotalOnly: !!hn, indiaNotRead: /India's GST code is not read/.test(qrb ? qrb[1] : ''), noPortalRequestMeasured: nol, mintedBy: 'made pages only: no real MyInvois or ZATCA invoice exists in this film', source: 'pdf/README.md (live) and prompts/SHEET_FRONT_DOOR.md section 43' };
  { const hits = (re) => (re.exec(spec) || [])[0]; f4.concept.lines = [
      { text: 'QR codes on an invoice page: ' + (qrb ? qrb[1].trim().replace(/\s+/g, ' ') : ''), source: 'pdf/README.md, section "What is still concept, not tested in real use"', found: !!qrb },
      { text: 'A QR code holds no lines, so it checks the header and the total, nothing more.', source: 'prompts/SHEET_FRONT_DOOR.md section 43', found: !!hn },
      { text: 'No real MyInvois or ZATCA invoice was read: the invoice and the codes in this film are made, and the public examples come from the publishers\' own documents.', source: 'made files, said in this build (§FILM4 made)', found: true },
      { text: 'No taxpayer login and no LHDN or ZATCA service was used: ' + (f4.noPortalRequest ? 'this recording made 0 requests to a MyInvois, ZATCA or LHDN host.' : 'REQUESTS WERE MADE'), source: 'the recording\'s own network log (§FILM4 noPortalRequest)', found: f4.noPortalRequest === true },
      { text: 'Not used by anyone in production: it is a concept, tested here and by the live witness.', source: 'pdf/README.md heading "What is still concept, not tested in real use"', found: !!sec }]; }
  // ---- the derived facts ----
  const d = out.d, c1 = q1.cards[0] || {}, c2 = q2.cards[0] || {}, say = (l) => (/ text="(.*)"$/.exec(l || '') || [])[1] || '', dr = f4.erp.draft, rf = f4.erp.refuse, eqn = (a, b) => Math.abs(Number(a) - Number(b)) < 0.005;
  d.f4Made = f4.encoder.ok && inv.v.grand === '189.50' && RATE === 0;
  d.f4Found = q1.cards.length === 1 && c1.format === 'myinvois' && /UUID F9D425P6DS7D8IU/.test(ctext(c1)) && /Verify on the MyInvois portal/.test(ctext(c1));
  d.f4LinkShown = !!f4.q1.link && f4.q1.link.href === MYI.url && f4.q1.link.target === '_blank' && /noopener/.test(f4.q1.link.rel) && f4.q1.noPortalRequest === true;
  d.f4NotValid = !/\bvalid(ated)?\b|\bverified\b/i.test(c1.lines[0].text) && /can be told only by the portal/.test(ctext(c1)) && /does not say "valid"/.test(ctext(c1));
  d.f4Disagrees = q2.cards.length === 1 && c2.format === 'zatca' && c2.disagree === 1 && c2.lines.some(l => l.cls === 'bad' && l.text === 'The QR code says the total is 199.50; the page prints 189.50.');
  d.f4Refused = /^Not filed: The QR code says the total is 199\.50; the invoice data says 189\.50\. \(the QR code on page 1 is ZATCA e-invoice \(Saudi Arabia\)\)\.$/.test(say(rf.say)) && /refused/.test(rf.say) && rf.unchanged === true && rf.groups === 0;
  d.f4Drafted = /state=drafted/.test(dr.say || '') && dr.docstatus === 'IP' && dr.posted === 'N' && dr.invoicesAfter === dr.invoicesBefore + 1 && dr.partner === FI.BASE.seller && eqn(dr.grandtotal, inv.v.grand) && f4.erp.u1 === f4.erp.u0 + 1;
  d.f4CodeWords = /MyInvois e-invoice/.test(say(dr.say)) && say(dr.say).indexOf(MYI.uuid) >= 0 && say(dr.say).indexOf(MYI.url) >= 0 && /does not say "valid"/.test(say(dr.say));
  d.f4Formats = f4.formats.length >= 4 && f4.formats.every(x => x.checks > 0 && x.ok === x.checks) && f4.witness.failed === 0 && f4.witness.judged > 0;
  d.f4Concept = !!f4.concept.readme && f4.concept.headerAndTotalOnly && f4.concept.indiaNotRead && f4.concept.noPortalRequestMeasured === true;
  d.f4Judged = f4.witness.judged; d.f4CodeDollars = 199; d.f4CodeCents = 50; d.f4Dollars = Math.floor(parseFloat(inv.v.grand)); d.f4Cents = Math.round((parseFloat(inv.v.grand) - d.f4Dollars) * 100);
  d.f4WinStills = out.win.length >= 6 && out.win.every(x => x.ok); d.f4NoErrors = f4.pdfErrors.length === 0 && f4.erp.errors.length === 0;
  L('§FILM4_CODES ' + J({ q1: ctext(c1).slice(0, 200), q2: ctext(c2).slice(0, 200), draft: say(dr.say).slice(0, 300), refuse: say(rf.say) }));
};
