// ⚠ DO NOT REMOVE — FILM "When do I need E-Invoice?" CH 0, stage `ei1` of facts.js (FILM=ei1). READ out/facts.log AFTER EVERY RUN. Plan: bim-compiler prompts/EINVOICE_MY.md §18 (beats §18.1).
// REAL, on the LIVE site: (1) the "Do I have to?" page (einvois/, D0 #3585), answered for three businesses, each answer read back from the page's own §EINVOIS-PERLU line and its result box;
// (2) the ERP at HQ: the e-Invoice plugin started by the System Administrator, LHDN's facts typed through the ERP's OWN saves (said in the strip), three November sales completed (one buyer with
//   a tax number, two cash sales) -> the register; "Make e-Invoice batch file" -> the file it hands over, read back by SheetJS; LHDN's Documents export dropped back -> Valid; Print -> the QR,
//   decoded IN THE PAGE by the vendored jsQR.
// MOCKED, said on screen (owner: "Any gaps, close it mocked up"): the MyInvois Portal step is a card, never filmed; LHDN's export file is MADE here exactly as the portal's code writes it
//   (EINVOICE_MY §14.0: json_to_sheet, row 1 = the translated labels, the link cell { v: "View", l: { Target } }), with INVENTED UUIDs.
'use strict';
module.exports = async function run(C) {
  const { out, L, J, sleep, BASE, OOTB, fs, path, XLSX, newPage, logFrom, waitLog } = C;
  const MS = process.env.FILM_LANG === 'ms';   // the Malay cut (owner 2026-12-02 "Do Malay version"): the page in Bahasa Malaysia, the ERP in its own machine translation (?lang=ms_MY); the plugin's own words stay English, as in ei0
  const K = require('./erp_kit.js')(C), { erpQ, erpQT, snap, closeWindow, dropFiles, doneRe, winShot, clipTop, clipAround, noteIs, topControlDom } = K;
  const e = out.ei1 = { errors: [] };
  // ---- (1) the "Do I have to?" page, English, three businesses ----
  const W = await newPage('einvois/index.html?lang=' + (MS ? 'ms' : 'en'), { width: 850, height: 1000, deviceScaleFactor: 2 }, 'ei1perlu'); C.pgRef = W;
  await W.waitForFunction(() => { const t = document.getElementById('t-title'); return t && t.textContent.length > 0 && document.querySelector('#qs fieldset'); }, { timeout: 60000 }); await sleep(800);
  e.page = await W.evaluate(() => ({ title: document.getElementById('t-title').textContent, lang: document.documentElement.lang, wait: document.getElementById('result').textContent }));
  const labels = await W.evaluate(() => { const o = {}; document.querySelectorAll('#qs input').forEach((i) => { o[i.name + '=' + i.value] = i.parentElement.textContent.trim(); }); return o; });
  const clipOf = (sel, pad) => async () => W.evaluate((s, p) => { const r = document.querySelector(s).getBoundingClientRect(); return { x: 0, y: Math.max(0, r.top + window.scrollY - p), width: 850, height: Math.round(r.height + p * 2) }; }, sel, pad || 8);
  const result = () => W.evaluate(() => { const h = document.querySelector('#result .head'); return { outcome: h ? h.dataset.outcome : null, head: h ? h.textContent : null, items: Array.prototype.map.call(document.querySelectorAll('#result li'), (li) => ({ id: li.dataset.id, text: li.textContent })), gaps: Array.prototype.map.call(document.querySelectorAll('#result [data-gap]'), (g) => g.dataset.gap) }; });
  await winShot(W, 'w0_page', 'the "Do I have to?" page, live, in ' + (MS ? 'Bahasa Malaysia' : 'English') + ', nothing answered', async () => { const r = await result(); return { ok: !r.outcome && /Answer every question|Jawab semua soalan/.test(await W.evaluate(() => document.getElementById('result').textContent)) }; }, clipOf('main', 0));
  async function answer(tag, picks, want) {
    const n0 = W.__log.length;
    for (const [k, v] of picks) { await W.click('input[name="' + k + '"][value="' + v + '"]'); await sleep(250); }
    await waitLog(W, /^§EINVOIS-PERLU /, n0, 20000); await sleep(400);
    const r = await result(), line = logFrom(W, /^§EINVOIS-PERLU /, n0).pop() || '';
    e[tag] = { picks: picks.map(([k, v]) => labels[k + '=' + v]), result: r, line }; L('§EI1_PERLU ' + tag + ' ' + J(e[tag]).slice(0, 900));
    await winShot(W, tag + '_q', 'the four answers: ' + e[tag].picks.join(' · '), async () => { const ok = await W.evaluate((ps) => ps.every(([k, v]) => { const i = document.querySelector('input[name="' + k + '"][value="' + v + '"]'); return i && i.checked; }), picks); return { ok }; }, clipOf('#qs', 4));
    await winShot(W, tag + '_r', 'the answer: ' + (r.head || ''), async () => { const x = await result(); return { ok: x.outcome === want, outcome: x.outcome }; }, clipOf('#result', 6));
    return r;
  }
  const r1 = await answer('w1', [['business', 'Y'], ['started', 'pre2023'], ['band', 'lt3m'], ['related', 'N']], 'TIDAK_WAJIB');
  const r2 = await answer('w2', [['band', '3to5m']], 'WAJIB_RELAKSASI');
  const r3 = await answer('w3', [['band', '5to25m']], 'WAJIB');
  e.perluErrors = W.__errs.slice(); e.perluRequests = W.__reqs ? W.__reqs.slice() : null; await W.close();

  // ---- (2) the ERP: start the plugin (System Administrator), then HQ ----
  const RULES = JSON.parse(fs.readFileSync(path.join(OOTB, 'erp/einvoice/my/lhdn_rules.json'), 'utf8')), LAB = JSON.parse(fs.readFileSync(path.join(OOTB, 'erp/einvoice/my/lhdn_portal_labels.json'), 'utf8'));
  const BUNDLE = 'org.kernel.einvoice-my', LEAF_REG = 9547001, LEAF_BATCH = 9547003;
  const P = await newPage('erp/idempiere.html' + (MS ? '?lang=ms_MY' : ''), { width: 1700, height: 900, deviceScaleFactor: 1920 / 1700 }, 'ei1erp'); C.pgRef = P; await waitLog(P, /^§IDEMPIERE boot db=/, 0, 240000);
  await P.waitForFunction(() => document.getElementById('idmp-login').style.display === 'flex', { timeout: 90000 }); await sleep(2500);
  const PQ = erpQ(P), EQT = erpQT(P), state = () => P.evaluate((id) => { const r = window.PluginEngine && window.PluginEngine._reg(); const b = r && r.list().filter((x) => x.id === id)[0]; return b ? b.state : null; }, BUNDLE);
  const pick = (list, nm) => P.evaluate((l, n) => { const x = Array.prototype.filter.call(document.querySelectorAll(l + ' .idmp-login-user'), (y) => { const m = y.querySelector('.nm'); return m && m.textContent.trim() === n; })[0]; if (x) x.click(); return !!x; }, list, nm);
  async function login(client, user, role, org) {
    if (await P.evaluate(() => document.getElementById('idmp-login').style.display !== 'flex')) { await P.click('#idmp-switch-btn'); await sleep(800); }
    if (await pick('#idmp-login-clients', client)) await sleep(400); await P.waitForFunction(() => document.querySelectorAll('#idmp-login-users .idmp-login-user').length > 0, { timeout: 30000 });
    if (!(await pick('#idmp-login-users', user))) throw new Error(user + ' is not on the login card'); await P.waitForFunction(() => { const x = document.getElementById('idmp-login-step2'); return x && x.style.display !== 'none'; }, { timeout: 30000 });
    if (role != null) await P.evaluate((r) => { const s = document.getElementById('idmp-login-role'); s.value = String(r); s.dispatchEvent(new Event('change')); }, role); await sleep(300);
    if (org != null) await P.evaluate((o) => { const s = document.getElementById('idmp-login-org'); if (s) { s.value = String(o); s.dispatchEvent(new Event('change')); } }, org); await sleep(300);
    await P.click('#idmp-login-ok'); await P.waitForFunction(() => { const t = document.getElementById('idmp-tree'); return t && t.children.length > 0; }, { timeout: 90000 }); await sleep(1800);
    return P.evaluate(() => ({ role: window.APP.roleId, client: window.APP.clientId, org: window.APP.orgId })); }
  e.plug = { s0: await state() }; e.plug.sys = await login('System', 'System', null, null);
  await P.evaluate(() => window.PluginRelease.open()); await P.waitForSelector('#pr-osgi table.oc-t', { timeout: 15000 }); await sleep(800);
  { const n0 = P.__log.length; await P.click('[data-oc-start="' + BUNDLE + '"]'); await waitLog(P, /^§PLUGIN-START\s+id=org\.kernel\.einvoice-my/, n0, 30000); await sleep(1200); }
  await P.evaluate(() => window.PluginRelease.close()); await sleep(500); e.plug.s1 = await state();
  e.plug.admin = await login('GardenWorld', 'GardenAdmin', 102, 11); await P.evaluate(() => new Promise((r) => { window.__crud.withSidecar(() => r(1)); })); await sleep(1200);
  // the ERP's OWN save path (withModelTrx + applyOpGroup = what a window's Save commits), as ei0 / W-MYINVOIS SETUP
  const inTrx = (fnSrc, arg) => P.evaluate((fs0, a) => new Promise((res) => { const Cr = window.__crud, ML = window.ModelLayer, box = { ops: null, err: null, out: null }; const fn = new Function('trx', 'ML', 'a', fs0);
    try { Cr.withModelTrx((query, env) => { const trx = new ML.Trx(query, env); box.out = fn(trx, ML, a); box.ops = trx.groupOps(); }); } catch (x) { box.err = String(x && x.message || x); }
    if (!box.ops) { res({ ok: false, err: box.err }); return; } Cr.applyOpGroup(box.ops, (cr) => res({ ok: !!(cr && cr.committed), ops: box.ops.length, err: box.err, out: box.out })); }), fnSrc, arg);
  await P.evaluate(() => window.PluginEngine.need({ table: 'c_invoice' })); await sleep(800);   // the page's own lazy seam: the plugin wakes on the first invoice activity (its columns are made then)
  e.setup = {
    books: await inTrx("ML.po(trx, 'c_location', 114).set('c_country_id', 238).saveEx(); ML.newRecord(trx, 'm_pricelist', { ad_org_id: 0, name: 'Sales MYR', c_currency_id: 301, issopricelist: 'Y', isdefault: 'N', priceprecision: 2, istaxincluded: 'N', enforcepricelimit: 'N' }).saveEx();", null),
    facts: await inTrx("ML.po(trx, 'ad_orginfo', trx.q('SELECT * FROM ad_orginfo WHERE ad_org_id=11')[0]).set('taxid', a.sellerTin).set('phone', '+60312345678').set('lhdn_idtype', 'BRN').set('lhdn_idno', '202601000001').set('lhdn_msic', '46510').set('lhdn_businessactivity', 'Wholesale of garden supplies').set('lhdn_statecode', '14').set('lhdn_classification', '022').saveEx();" +
      " ML.po(trx, 'c_tax', 104).set('lhdn_taxtype', '02').saveEx(); ML.po(trx, 'c_bpartner', 118).set('taxid', a.buyerTin).set('lhdn_idtype', 'BRN').set('lhdn_idno', '202601000002').saveEx();" +
      " ML.po(trx, 'c_bpartner_location', trx.q('SELECT * FROM c_bpartner_location WHERE c_bpartner_id=118 ORDER BY 1')[0]).set('phone', '+60387654321').saveEx();", { sellerTin: 'C99000000001', buyerTin: 'C99000000003' })
  }; L('§EI1_SETUP ' + J(e.setup)); if (!e.setup.books.ok || !e.setup.facts.ok) throw new Error('setup through the ERP\'s own saves failed: ' + J(e.setup));
  await topControlDom(P);
  await winShot(P, 'n0_home', 'the ERP, logged in at HQ (GardenWorld Admin), the plugin started', async () => ({ ok: await P.evaluate(() => { const h = document.getElementById('idmp-home'); return !!h && h.offsetParent !== null; }) }), clipTop);
  // three November sales, completed in the window's own way (__crud.process), as W-EINV-SHELL-LIVE L4 / L10
  const SALES = [{ bp: 118, day: '2026-11-12', qty: 2, price: 50, tag: 'tax number' }, { bp: 117, day: '2026-11-13', qty: 1, price: 30, tag: 'cash' }, { bp: 120, day: '2026-11-14', qty: 1, price: 20, tag: 'cash' }];
  e.sales = [];
  for (const s of SALES) {
    const desc = 'FILM-EI1 ' + s.bp + ' ' + s.day;
    const dr = await inTrx(`const H = trx.q('SELECT * FROM c_invoice WHERE c_invoice_id=109')[0], L0 = trx.q('SELECT * FROM c_invoiceline WHERE c_invoice_id=109')[0], PL = trx.q("SELECT m_pricelist_id FROM m_pricelist WHERE name='Sales MYR'")[0];
      const f = {}; Object.keys(H).forEach((c) => { if (!/^(c_invoice_id|c_invoice_uu|documentno|docstatus|docaction|processed|posted|processing|ispaid|totallines|grandtotal|created|updated|c_order_id|ref_invoice_id|reversal_id|isapproved)$/.test(c) && H[c] != null) f[c] = H[c]; });
      Object.assign(f, { ad_org_id: 11, c_bpartner_id: a.bp, c_bpartner_location_id: trx.q('SELECT c_bpartner_location_id AS l FROM c_bpartner_location WHERE c_bpartner_id=? ORDER BY 1', [a.bp])[0].l, m_pricelist_id: PL.m_pricelist_id, c_currency_id: 301, dateinvoiced: a.day + ' 00:00:00', dateacct: a.day + ' 00:00:00', docstatus: 'DR', docaction: 'CO', description: a.desc });
      const inv = ML.newRecord(trx, 'c_invoice', f).saveEx(), lf = {}; Object.keys(L0).forEach((c) => { if (!/^(c_invoiceline_id|c_invoiceline_uu|c_invoice_id|linenetamt|linetotalamt|taxamt|created|updated|c_orderline_id|m_inoutline_id|processed)$/.test(c) && L0[c] != null) lf[c] = L0[c]; });
      Object.assign(lf, { ad_org_id: 11, c_invoice_id: inv.id(), qtyentered: a.qty, qtyinvoiced: a.qty, priceentered: a.price, priceactual: a.price, pricelist: a.price, c_tax_id: 104 }); ML.newRecord(trx, 'c_invoiceline', lf).saveEx(); return 1;`, Object.assign({ desc }, s));
    await sleep(800); const row = (await EQT('SELECT c_invoice_id AS id, documentno AS no FROM c_invoice WHERE description=?', [desc]))[0] || {};
    const n0 = P.__log.length; await P.evaluate((id) => window.__crud.process('c_invoice', id, 'CO', { from: 'DR', to: 'CO', outcome: 'success' }), row.id); await sleep(2500);
    const done = (await EQT('SELECT docstatus AS st FROM c_invoice WHERE c_invoice_id=?', [row.id]))[0] || {}, filed = logFrom(P, /^§EINV-FILE invoice=/, n0)[0] || '';
    e.sales.push(Object.assign({}, s, { draft: dr.ok, id: row.id, no: row.no, st: done.st, filed })); L('§EI1_SALE ' + J(e.sales[e.sales.length - 1]));
  }
  const reg = async () => EQT("SELECT documentno, isconsolidated, status, uuid, longid, batchfile, (SELECT count(*) FROM lhdn_einvoicesource s WHERE s.lhdn_einvoice_id=e.lhdn_einvoice_id) AS n FROM lhdn_einvoice e WHERE COALESCE(issotrx,'Y')='Y' ORDER BY isconsolidated, documentno", []);
  e.reg1 = await reg(); L('§EI1_REGISTER after sales ' + J(e.reg1));
  const openLeaf = (a) => P.evaluate((x) => { const lf = document.querySelector('#idmp-tree .idmp-row.leaf[data-menu-id="' + x + '"]'); let n = lf && lf.parentElement; while (n && n.id !== 'idmp-tree') { if (n.classList && n.classList.contains('idmp-node')) n.classList.add('open'); n = n.parentElement; } if (lf) lf.click(); return !!lf; }, a);
  const gridRows = () => P.evaluate(() => Array.prototype.map.call(document.querySelectorAll('#idmp-content tr'), (r) => r.innerText.replace(/\s+/g, ' ').trim()).filter((t) => /CONS-|^\S*\d{5,}/.test(t) || /Prepared|Filed|Valid/.test(t)));
  await openLeaf(LEAF_REG); await P.waitForSelector('#idmp-toolbar [data-tb="new"]', { timeout: 30000 }).catch(() => {}); await sleep(2500);
  const own = e.sales[0].no, cons = (e.reg1.filter((r) => r.isconsolidated === 'Y')[0] || {}).documentno;
  await winShot(P, 'n1_register', 'the register "e-Invoice (Malaysia)": ' + own + ' (its own) and ' + cons + ' (the month), Prepared', async () => { const g = await gridRows(); return { ok: g.some((t) => t.indexOf(own) >= 0 && /Prepared/.test(t)) && g.some((t) => t.indexOf(cons) >= 0 && /Prepared/.test(t)), rows: g.slice(0, 4) }; }, clipTop);
  await closeWindow(P);
  // ---- "Make e-Invoice batch file", November: the file the process hands over (AdProcess.download, the ONE hand-off), read back here by SheetJS ----
  await P.evaluate(() => { window.__procNoDownload = true; });   // the browser's own save is not filmed; the bytes are read from the page's hand-off
  await openLeaf(LEAF_BATCH); await P.waitForSelector('[data-proc-param="DateFrom"]', { timeout: 20000 });
  await P.select('[data-proc-param="AD_Org_ID"]', '11').catch(() => {}); await P.evaluate(() => { const set = (c, v) => { const i = document.querySelector('[data-proc-param="' + c + '"]'); i.value = v; i.dispatchEvent(new Event('input', { bubbles: true })); i.dispatchEvent(new Event('change', { bubbles: true })); }; set('DateFrom', '2026-11-01'); set('DateTo', '2026-11-30'); });
  { const n0 = P.__log.length; await P.click('[data-proc-run]'); await waitLog(P, /^§EINV-BATCH org=11 /, n0, 60000); await sleep(2500); e.batchLine = logFrom(P, /^§EINV-BATCH org=11 /, n0)[0]; e.batchFileLine = logFrom(P, /^§EINV-BATCH-FILE /, n0)[0]; }
  const dl = await P.evaluate(async () => { const r = await window.AdProcess.lastDownload(); if (!r) return null; let s = ''; for (let i = 0; i < r.bytes.length; i++) s += String.fromCharCode(r.bytes[i]); return { file: r.file, sha: r.sha256, n: r.bytes.length, b64: btoa(s) }; });
  e.resultText = await P.evaluate(() => (document.getElementById('idmp-content') || { innerText: '' }).innerText.replace(/\s+/g, ' ').slice(0, 600));
  if (dl) { const wb = XLSX.read(Buffer.from(dl.b64, 'base64'), { type: 'buffer' }), docs = XLSX.utils.sheet_to_json(wb.Sheets.Documents, { header: 1, defval: null }), head = docs[3] || [];
    e.file = { name: dl.file, bytes: dl.n, sha: dl.sha, sheets: wb.SheetNames.length, numbers: docs.slice(5).map((r) => r[head.indexOf('eInvoiceNumber')]).filter(Boolean), buyerTins: docs.slice(5).map((r) => r[head.indexOf('Buyer.TIN')]) }; }
  e.reg2 = await reg(); L('§EI1_BATCH ' + J({ line: e.batchLine, file: e.file, result: e.resultText.slice(0, 300), reg: e.reg2 }));
  await winShot(P, 'n2_made', 'the process answers: ' + e.resultText.slice(0, 160), async () => { const t = await P.evaluate(() => (document.getElementById('idmp-content') || { innerText: '' }).innerText); return { ok: /Filed 2 e-invoice\(s\) in LHDN-eInvoice-/.test(t) }; }, clipTop);
  await closeWindow(P).catch(() => {});
  // ---- LHDN's answer: the Documents export, MADE as the portal's own code writes it (EINVOICE_MY §14.0), INVENTED UUIDs ----
  const LE = LAB.langs.en, vword = Object.keys(LE.status).filter((w) => LE.status[w] === 'Valid')[0], UU = (i) => 'FILMEI1UUID00000000000' + i, LG = (i) => 'FILMEI1LONGID000000000000000000' + i;
  const docsAns = (e.file ? e.file.numbers : []).map((no, i) => ({ documentUUId: UU(i + 1), internalId: no, status: vword, submittedDateTime: '2/12/2026 \n 9:15 AM', issuedDateTime: '2/12/2026 \n 9:10 AM', rejectedDateTime: ' \n ', typeName: 'Invoice', typeVersionName: '1.1', currency: 'RM',
    totalSales: '0.00', supplierName: 'HQ', supplierTIN: 'C99000000001', buyerName: i === 0 && /CONS-/.test(no) ? 'General Public' : 'Buyer', buyerTIN: e.file.buyerTins[i], submissionUID: 'FILM-SUBMISSION', submissionChannelInfo: 'Portal', intermediaryName: null, intermediaryTIN: null,
    publicLink: { v: LE.view, l: { Target: 'https://myinvois.hasil.gov.my/' + UU(i + 1) + '/share/' + LG(i + 1) + '?lang=en' } } }));
  const ws = XLSX.utils.json_to_sheet(docsAns, { cellStyles: true }); LE.headers.forEach((h, c) => { ws[XLSX.utils.encode_cell({ c, r: 0 })] = { v: h }; }); const wbA = XLSX.utils.book_new(); XLSX.utils.book_append_sheet(wbA, ws, 'Documents');
  const ANS = 'Documents_export_MADE.xlsx', ansBytes = Buffer.from(XLSX.write(wbA, { bookType: 'xlsx', type: 'array' }));
  e.answer = { file: ANS, bytes: ansBytes.length, rows: docsAns.length, uuids: docsAns.map((x) => x.documentUUId) };
  { const n0 = P.__log.length; await dropFiles(P, [{ name: ANS, bytes: ansBytes }], '#idmp-content'); await waitLog(P, doneRe(ANS), n0, 90000); await sleep(1500);
    e.answer.claim = logFrom(P, /^§DOOR-CLAIM file=/, n0)[0] || ''; e.answer.ret = logFrom(P, /^§EINV-RETURN kind=/, n0)[0] || ''; e.answer.say = ((/text="(.*)"$/.exec(logFrom(P, /^§DOOR-DROP-SAY/, n0)[0] || '') || [])[1] || ''); }
  e.reg3 = await reg(); L('§EI1_ANSWER ' + J({ answer: e.answer, reg: e.reg3 }));
  await winShot(P, 'n3_answer', 'the drop says: ' + e.answer.say.slice(0, 160), noteIs(P, ANS, 'recorded', /updated \(2 Valid\)/), clipTop);
  await openLeaf(LEAF_REG); await P.waitForSelector('#idmp-toolbar [data-tb="new"]', { timeout: 30000 }).catch(() => {}); await sleep(2500);
  await winShot(P, 'n3_register', 'the register: both Valid, each with its UUID', async () => { const g = await gridRows(); return { ok: g.filter((t) => /Valid/.test(t) && /FILMEI1UUID/.test(t)).length >= 2, rows: g.slice(0, 4) }; }, clipTop);
  await closeWindow(P);
  // ---- Print on the buyer's invoice: the LHDN block and its QR, decoded IN THE PAGE ----
  const sid = e.sales[0].id; await P.evaluate((id) => window.IdmpHost.zoom(167, null, id), sid); await P.waitForSelector('#idmp-toolbar [data-tb="print"]', { timeout: 30000 }); await sleep(2500);
  { const n0 = P.__log.length; await P.click('#idmp-toolbar [data-tb="print"]'); await P.waitForSelector('#reportPanel img[data-qr]', { timeout: 30000 }); await sleep(1000);
    e.print = { contrib: logFrom(P, /^§PRINT-CONTRIB /, n0)[0] || '', read: logFrom(P, /^§REPORT-PRINT-READ /, n0)[0] || '' }; }
  Object.assign(e.print, await P.evaluate(async (base) => {
    const img = document.querySelector('#reportPanel img[data-qr]'), blk = document.querySelector('#reportPanel .rpcontrib');
    if (!window.jsQR) await new Promise((res, rej) => { const s = document.createElement('script'); s.src = base + 'pdf/lib/jsqr/jsQR.js'; s.onload = res; s.onerror = rej; document.head.appendChild(s); });
    if (!img.complete) await new Promise((r) => { img.onload = r; });
    const c = document.createElement('canvas'); c.width = img.naturalWidth; c.height = img.naturalHeight; const x = c.getContext('2d'); x.fillStyle = '#fff'; x.fillRect(0, 0, c.width, c.height); x.drawImage(img, 0, 0);
    const got = window.jsQR(x.getImageData(0, 0, c.width, c.height).data, c.width, c.height);
    return { dataQr: img.getAttribute('data-qr'), decoded: got ? got.data : null, text: blk ? blk.innerText.replace(/\s+/g, ' ').trim() : null, w: c.width };
  }, BASE));
  e.print.link = 'https://myinvois.hasil.gov.my/' + UU((e.file ? e.file.numbers.indexOf(e.sales[0].no) : 0) + 1) + '/share/' + LG((e.file ? e.file.numbers.indexOf(e.sales[0].no) : 0) + 1);
  L('§EI1_PRINT ' + J(e.print));
  await winShot(P, 'n4_print', 'Print: ' + (e.print.text || ''), async () => { const ok = await P.evaluate(() => !!document.querySelector('#reportPanel img[data-qr]') && /LHDN e-Invoice/.test((document.querySelector('#reportPanel .rpcontrib') || { innerText: '' }).innerText)); return { ok }; }, async () => P.evaluate(() => { const pn = document.getElementById('reportPanel').getBoundingClientRect(), bk = document.querySelector('#reportPanel .rpcontrib').getBoundingClientRect(), y = Math.max(0, Math.floor(pn.top) - 4);   // from the panel's own top edge (no line cut), down past the LHDN block
      return { x: 0, y, width: 1700, height: Math.min(900 - y, Math.ceil(bk.bottom - y + 14)) }; }));
  e.erpErrors = P.__errs.slice(); await P.close();

  // ---- the witnesses this film rests on (witnesses.sh, logs in WITD) ----
  const WD = process.env.WITD, rd = (f) => WD && fs.existsSync(path.join(WD, f)) ? fs.readFileSync(path.join(WD, f), 'utf8') : '';
  e.w = { perlu: (/§EINV-PERLU verdict=(\w+) judged=(\d+) failed=(\d+)/.exec(rd('w_perlu_local.log')) || []).slice(1), batch: (/§EINV-BATCH verdict=(\w+) judged=(\d+) failed=(\d+)/.exec(rd('w_batch_local.log')) || []).slice(1),
    ret: (/§EINV-RETURN verdict=(\w+) judged=(\d+) failed=(\d+)/.exec(rd('w_return_local.log')) || []).slice(1), qr: (/§EINV-QR verdict=(\w+) judged=(\d+) failed=(\d+)/.exec(rd('w_qr_local.log')) || []).slice(1),
    live: (/§EINVL verdict=(\w+) judged=(\d+) failed=(\d+)/.exec(rd('w_einvshell_live_local.log')) || []).slice(1) };
  L('witnesses: ' + J(e.w));
  // ---- the mock-up card's facts (the portal step, from the MyInvois Portal FAQ, EINVOICE_MY §0.6 / §14.0) ----
  e.mock = { maxDocs: RULES.batchMaxDocs.value, maxMB: RULES.batchMaxMB.value, faq: { template: 23, limits: 25, drafts: 31, export: 20, exportMax: 100, print: 21 } };
  // ---- derived ----
  const d = out.d, yr = (s) => Number((/(\d{4})/.exec(s || '') || [])[1] || 0), itemText = (r, id) => ((r.items || []).filter((x) => x.id === id)[0] || {}).text || '';
  d.ei1Page = e.page.title === (MS ? 'Perlu ke saya?' : 'Do I have to?') && e.page.lang === (MS ? 'ms' : 'en');
  d.ei1Stall = r1.outcome === 'TIDAK_WAJIB' && /RM3,000,000/.test(r1.head || '') && !!itemText(r1, 'note.stillReceive') && !!itemText(r1, 'note.reviewed') && !!itemText(r1, 'note.voluntary');   // the page's own text ids (BM or EN)
  d.ei1ExemptMillions = /RM3,000,000/.test(r1.head || '') ? 3 : 0;
  d.ei1Small = r2.outcome === 'WAJIB_RELAKSASI' && /1 (January|Januari) 2026/.test(r2.head || '') && /31 (December|Disember) 2027/.test(itemText(r2, 'relax')); d.ei1SmallYear = yr(r2.head); d.ei1RelaxYear = yr(itemText(r2, 'relax'));
  d.ei1Bigger = r3.outcome === 'WAJIB' && /1 (July|Julai) 2025/.test(r3.head || '') && /RM10,000/.test(itemText(r3, 'note.perTransaction')); d.ei1BiggerYear = yr(r3.head); d.ei1PerSale = /RM10,000/.test(itemText(r3, 'note.perTransaction')) ? 10000 : 0;
  d.ei1Sales = e.sales.filter((s) => s.st === 'CO' && /^§EINV-FILE /.test(s.filed)).length;
  d.ei1Filed = d.ei1Sales === 3 && /kind=individual/.test(e.sales[0].filed) && e.sales.slice(1).every((s) => /kind=consolidated/.test(s.filed)) && e.reg1.length === 2 && e.reg1.every((r) => r.status === 'PR');
  d.ei1Made = !!e.file && e.file.sheets === 11 && e.file.numbers.length === 2 && e.reg2.every((r) => r.status === 'FI' && r.batchfile === e.file.name) && / files=1 docs=2 /.test(e.batchLine || ''); d.ei1FileDocs = e.file ? e.file.numbers.length : 0;
  d.ei1Answer = / state=recorded/.test(e.answer.claim) && /changed=2 /.test(e.answer.ret) && /updated \(2 Valid\)/.test(e.answer.say) && e.reg3.every((r) => r.status === 'VA' && /^FILMEI1UUID/.test(r.uuid || '')); d.ei1Valid = e.reg3.filter((r) => r.status === 'VA').length;
  d.ei1Qr = !!e.print.decoded && e.print.decoded === e.print.link && e.print.dataQr === e.print.link && /Status Valid/.test(e.print.text || '') && /block=Y qr=Y/.test(e.print.contrib) && /via=tip/.test(e.print.read);
  d.ei1NoErrors = e.perluErrors.length === 0 && e.erpErrors.length === 0;
  L('§EI1_DERIVED ' + J(Object.keys(d).filter((k) => /^ei1/.test(k)).reduce((o, k) => { o[k] = d[k]; return o; }, {})));
};
