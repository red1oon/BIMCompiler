// ⚠ DO NOT REMOVE — FILM "Malaysian E-Invoice Integration" CH 0, stage `ei0` of facts.js (FILM=ei0). READ out/facts.log AFTER EVERY RUN. Plan: bim-compiler prompts/EINVOICE_MY.md §7 (beats §7.1, Part II §7.2).
// Shows ONLY what is built and live: (1) LHDN's own rules, READ from EINVOICE_MY.md §0.1 (each row cites the LHDN guideline it was read from; a row not found = the build stops);
// (2) the RECEIVING side (SHEET_FRONT_DOOR §48.3, bim-ootb #3573): a MADE validated e-invoice (erp/tests/myinvois_fixture.js: LHDN's shape, invented names and TINs, the SDK's own example
//   UUID) dropped on the real ERP at HQ -> asked, then drafted with the UUID and the validation link; another of its documents, Cancelled at LHDN, refused, the books unchanged.
//   The demo books first get, through the ERP's OWN save paths (copied from erp/tests/witness_xml_drop.js setTaxes / setPriceLists / setOurs, the W-MYINVOIS SETUP): an 8 % service tax,
//   a MYR purchase price list, and HQ's tax number = the buyer TIN of the made file. The strip says so.
// (3) the E1 shell (EINVOICE_MY §6, #3574): the System Administrator Starts "e-Invoice Malaysia" in Plugins & Releases (Starting, no lhdn_ table), then GardenWorld Admin opens its window
//   from the menu: the tables are made on that open, the window shows its two tabs. Every ERP still by check WIN (erp_kit.js): taken only when the screen holds what the facts name.
'use strict';
module.exports = async function run(C) {
  const { out, L, J, sleep, OOTB, fs, path, logFrom, waitLog, newPage } = C;
  const K = require('./erp_kit.js')(C), { erpQT, erpQ, snap, closeWindow, dropFiles, sig, doneRe, winShot, clipTop, noteIs, topControlDom, erpLogin } = K;
  const FX = require(path.join(OOTB, 'erp/tests/myinvois_fixture.js')), e = out.ei0 = { errors: [] };
  // ---- (1) LHDN's rules: extracted from the lane file (which read them from LHDN's own PDFs); every figure below is a fact of this build ----
  const LANE = fs.readFileSync(path.join(__dirname, '..', '..', '..', 'prompts', 'EINVOICE_MY.md'), 'utf8');
  const row = (id, re) => { const m = re.exec(LANE); if (!m) throw new Error('EINVOICE_MY.md §0 row not found: ' + id); L('§EI0_RULE ' + id + ' found="' + m[0].replace(/\*\*/g, '').slice(0, 220) + '"'); return m; };
  const r1 = row('exempt', /\*\*Exempt from issuing: annual turnover or revenue below RM([\d,]+)\*\*[^|]*\| (G §[^|]+?) \|/), r2 = row('phase', /up to RM(\d+)m (\d+ \w+ \d{4})\*\* \(turnover of FY\d{4}\) \| (G §[^|]+?) \|/);
  const r3 = row('relax', /\*\*Interim relaxation, up to RM(\d+)m: until (\d+ \w+ \d{4})\*\*[^|]*\| (S §[^|]+?) \|/), r4 = row('monthly', /aggregates such transactions \*\*monthly\*\* and submits a consolidated e-invoice \*\*within (\d+) calendar days after month end\*\* \| (S §[^|]+?) \|/);
  const src = row('sources', /\*\*G\*\* = IRBM \*e-Invoice Guideline\* \*\*Version ([\d.]+)\*\*, published ([^(]+?) \(/), srcS = row('sourceS', /\*\*S\*\* = IRBM \*e-Invoice Specific Guideline\* \*\*Version ([\d.]+)\*\*, published ([^(]+?) \(/);
  e.rules = { exemptBelow: r1[1], exemptSrc: r1[2].trim(), mustFromM: '3', mustToM: r2[1], mustSince: r2[2], phaseSrc: r2[3].trim(), relaxUpToM: r3[1], relaxUntil: r3[2], relaxSrc: r3[3].trim(), monthlyDays: r4[1], monthlySrc: r4[2].trim(),
    G: { version: src[1], published: src[2].trim() }, S: { version: srcS[1], published: srcS[2].trim() } };
  L('rules: ' + J(e.rules));
  // ---- (2) the receiving side ----
  const A = await erpLogin('ei0'); C.pgRef = A; const EQT = erpQT(A); e.session = await A.evaluate(() => ({ actor: window.APP.actor, client: window.APP.clientId, org: window.APP.orgId, role: window.APP.roleId }));
  const org0 = (await erpQ(A)('SELECT o.name AS name, i.taxid AS taxid FROM ad_org o LEFT JOIN ad_orginfo i ON i.ad_org_id=o.ad_org_id WHERE o.ad_org_id=11', []))[0] || {};
  const inTrx = (fnSrc, arg) => A.evaluate((fs0, a) => new Promise((res) => { const Cr = window.__crud, ML = window.ModelLayer, box = { ops: null, err: null }; const fn = new Function('trx', 'ML', 'a', fs0);
    try { Cr.withModelTrx((query, env) => { const trx = new ML.Trx(query, env); fn(trx, ML, a); box.ops = trx.groupOps(); }); } catch (x) { box.err = String(x && x.message || x); }
    if (!box.ops) { res({ ok: false, err: box.err }); return; } Cr.applyOpGroup(box.ops, (cr) => res({ ok: !!(cr && cr.committed), ops: box.ops.length, err: box.err })); }), fnSrc, arg);
  // the W-MYINVOIS SETUP, through the books' own save paths (witness_xml_drop.js setTaxes / setPriceLists / setOurs, same rows)
  e.setup = {
    tax: await inTrx("ML.newRecord(trx, 'c_tax', { ad_org_id: 0, name: a.name, rate: a.rate, isdocumentlevel: 'N', c_taxcategory_id: 107, validfrom: '1990-01-01 00:00:00', sopotype: 'B', c_country_id: 100, to_country_id: 100 }).saveEx();", { name: 'Service Tax 8 %', rate: 8 }),
    priceList: await inTrx("ML.newRecord(trx, 'm_pricelist', { ad_org_id: 0, name: a.name, c_currency_id: a.cur, issopricelist: 'N', isdefault: 'N', priceprecision: 2, istaxincluded: 'N', enforcepricelimit: 'N' }).saveEx();", { name: 'Purchase MYR', cur: 301 }),
    tin: await inTrx("ML.po(trx, 'ad_orginfo', 11).set('taxid', a.tin).saveEx();", { tin: FX.CONTROL.buyer.tin })
  };
  const org1 = (await EQT('SELECT o.name AS name, i.taxid AS taxid FROM ad_org o LEFT JOIN ad_orginfo i ON i.ad_org_id=o.ad_org_id WHERE o.ad_org_id=11', []))[0] || {};
  e.setup.orgBefore = org0; e.setup.orgAfter = org1; e.setup.ok = e.setup.tax.ok && e.setup.priceList.ok && e.setup.tin.ok && org1.taxid === FX.CONTROL.buyer.tin; L('§EI0_SETUP ' + J(e.setup)); if (!e.setup.ok) throw new Error('setup through the books\' own save paths failed');
  await topControlDom(A);
  await winShot(A, 'm0_home', 'the ERP, logged in at HQ (GardenWorld Admin)', async () => { const v = await A.evaluate(() => { const h = document.getElementById('idmp-home'); return !!h && h.offsetParent !== null && document.querySelectorAll('#idmp-home .ds').length > 0; }); return { ok: v }; }, clipTop);
  const inv = FX.CONTROL, N_OK = 'kedai_contoh_' + inv.number + '_validated.json', DOC_OK = FX.getDocument(inv);
  const inv2 = Object.assign({}, inv, { number: 'MI-2026-0008' }), N_CX = 'kedai_contoh_' + inv2.number + '_cancelled.json', DOC_CX = FX.getDocument(inv2, { status: 'Cancelled', cancelDateTime: '2026-11-21T01:00:00Z' });
  const meta = JSON.parse(DOC_OK); e.file = { name: N_OK, bytes: Buffer.byteLength(DOC_OK), seller: inv.seller.name, sellerTin: inv.seller.tin, buyer: inv.buyer.name, buyerTin: inv.buyer.tin, number: inv.number, total: inv.taxIncl, tax: inv.tax, lines: inv.lines.length, uuid: meta.uuid, status: meta.status, longId: meta.longId, made: 'erp/tests/myinvois_fixture.js: LHDN\'s shape, invented names and TINs, the SDK\'s own example UUID' };
  L('file: ' + J(e.file));
  // the drop: answer each question the page asks (the first is filmed), as witness_xml_drop.js dropAndAnswer does
  { const s0 = await sig(A), n0 = A.__log.length, nInv0 = Number((await EQT('SELECT count(*) AS n FROM c_invoice', []))[0].n); await dropFiles(A, [{ name: N_OK, bytes: Buffer.from(DOC_OK) }], '#idmp-content');
    const asked = []; let filmed = false; const t0 = Date.now();
    while (Date.now() - t0 < 120000) { if (A.__log.slice(n0).some(l => doneRe(N_OK).test(l))) break;
      const ask = await A.evaluate(() => { const d = document.getElementById('door-drop-ask'); return d ? { text: (d.querySelector('[data-ask="text"]') || {}).textContent, buttons: Array.prototype.map.call(d.querySelectorAll('button'), b => b.getAttribute('data-ask')) } : null; });
      if (ask && ask.text && !asked.some(a => a.text === ask.text)) { const k = ask.buttons.indexOf('use') >= 0 ? 'use' : 'ok'; asked.push({ text: ask.text, buttons: ask.buttons, answered: k });
        if (!filmed) { filmed = true; await winShot(A, 'm1_ask', 'the page asks before it adds the supplier: ' + ask.text.slice(0, 120), async () => { const v = await A.evaluate(() => { const d = document.getElementById('door-drop-ask'); return d ? (d.querySelector('[data-ask="text"]') || {}).textContent : null; }); return { ok: !!v && v.indexOf(inv.seller.name) >= 0, text: v }; }, async () => { const r = await A.evaluate(() => { const d = document.getElementById('door-drop-ask'), b = d.getBoundingClientRect(); return { cy: b.top + b.height / 2 }; }); return { x: 0, y: Math.max(0, Math.min(900 - 540, Math.round(r.cy - 270))), width: 1700, height: 540 }; }); }
        await A.evaluate((kk) => { const bt = document.querySelector('#door-drop-ask [data-ask="' + kk + '"]'); if (bt) bt.click(); }, k); }
      await sleep(150); }
    await waitLog(A, doneRe(N_OK), n0, 120000); await sleep(2800);
    const say = logFrom(A, /^§DOOR-DROP-SAY/, n0)[0] || '', draft = logFrom(A, /^§DOOR-DROP-DRAFT/, n0)[0] || '', done = logFrom(A, doneRe(N_OK), n0)[0] || '';
    const iv = (await EQT("SELECT i.c_invoice_id AS id, i.documentno, i.docstatus, i.posted, i.issotrx, i.grandtotal, i.totallines, bp.name AS bpname, cur.iso_code AS cur FROM c_invoice i LEFT JOIN c_bpartner bp ON bp.c_bpartner_id=i.c_bpartner_id LEFT JOIN c_currency cur ON cur.c_currency_id=i.c_currency_id WHERE i.documentno=?", [inv.number]))[0] || {};
    const nInv1 = Number((await EQT('SELECT count(*) AS n FROM c_invoice', []))[0].n), facts = iv.id ? Number((await EQT('SELECT count(*) AS n FROM fact_acct WHERE ad_table_id=318 AND record_id=?', [iv.id]))[0].n) : -1;
    e.drop = { asked, say, draft, done, record: iv, invoicesBefore: nInv0, invoicesAfter: nInv1, factAcct: facts, sigChanged: s0 !== await sig(A) }; L('drop: ' + done + ' | ' + say + ' | ' + draft + ' | ' + J(iv) + ' | asked ' + J(asked.map(a => a.text)));
    const sayText = ((/text="(.*)"$/.exec(say) || [])[1] || ''); e.drop.text = sayText;
    await winShot(A, 'm1_drafted', 'the page says: ' + sayText.slice(0, 160), async () => { const s = await snap(A), r = s.note.filter(x => x.file === N_OK)[0]; return { ok: !!r && r.state === 'drafted' && r.text.indexOf(meta.uuid) >= 0 && s.form.documentno === inv.number && s.form.docstatus === 'IP' && s.formVisible && !s.lookupVisible, note: r && r.text.slice(0, 260), form: [s.form.documentno, s.form.docstatus, s.form.grandtotal] }; }, clipTop);
    await closeWindow(A); }
  // the Cancelled one: refused, the books unchanged
  { const s0 = await sig(A), n0 = A.__log.length; await dropFiles(A, [{ name: N_CX, bytes: Buffer.from(DOC_CX) }], '#idmp-content'); await waitLog(A, doneRe(N_CX), n0, 120000); await sleep(1200); const s1 = await sig(A);
    const say = logFrom(A, /^§DOOR-DROP-SAY/, n0)[0] || '', done = logFrom(A, doneRe(N_CX), n0)[0] || ''; e.cancel = { file: N_CX, say, done, text: ((/text="(.*)"$/.exec(say) || [])[1] || ''), unchanged: s0 === s1 }; L('cancelled: ' + done + ' | ' + say + ' | unchanged=' + (s0 === s1));
    await winShot(A, 'm2_refused', 'the cancelled one, dropped: ' + e.cancel.text.slice(0, 140), noteIs(A, N_CX, 'refused', /Cancelled/), clipTop); }
  e.erpErrors = A.__errs.slice(); await A.close();
  // ---- (3) the plugin shell: the System Administrator, then GardenWorld Admin, in ONE page (the registry is the page's) ----
  const BUNDLE = 'org.kernel.einvoice-my', LEAF = 9547001;
  const P = await newPage('erp/idempiere.html' + (process.env.FILM_LANG === 'ms' ? '?lang=ms_MY' : ''), { width: 1700, height: 900, deviceScaleFactor: 1920 / 1700 }, 'ei0plug'); C.pgRef = P; await waitLog(P, /^§IDEMPIERE boot db=/, 0, 240000);
  await P.waitForFunction(() => document.getElementById('idmp-login').style.display === 'flex', { timeout: 90000 }); await sleep(2500);   // the built-in bundles install after boot
  const PQ = erpQ(P), state = () => P.evaluate((id) => { const r = window.PluginEngine && window.PluginEngine._reg(); const b = r && r.list().filter(x => x.id === id)[0]; return b ? b.state : null; }, BUNDLE);
  const lhdn = async () => (await PQ("SELECT name FROM sqlite_master WHERE type='table' AND name LIKE 'lhdn_%' ORDER BY 1", [])).map(r => r.name);
  const band = async () => Number((await PQ('SELECT (SELECT count(*) FROM ad_table WHERE ad_table_id BETWEEN 9547001 AND 9547999)+(SELECT count(*) FROM ad_column WHERE ad_column_id BETWEEN 9547001 AND 9547999)+(SELECT count(*) FROM ad_window WHERE ad_window_id BETWEEN 9547001 AND 9547999)+(SELECT count(*) FROM ad_tab WHERE ad_tab_id BETWEEN 9547001 AND 9547999)+(SELECT count(*) FROM ad_field WHERE ad_field_id BETWEEN 9547001 AND 9547999)+(SELECT count(*) FROM ad_menu WHERE ad_menu_id BETWEEN 9547001 AND 9547999) AS n', []))[0].n);
  const pick = (list, nm) => P.evaluate((l, n) => { const x = Array.prototype.filter.call(document.querySelectorAll(l + ' .idmp-login-user'), y => { const m = y.querySelector('.nm'); return m && m.textContent.trim() === n; })[0]; if (x) x.click(); return !!x; }, list, nm);
  async function login(client, user, role, org) { if (await P.evaluate(() => document.getElementById('idmp-login').style.display !== 'flex')) { await P.click('#idmp-switch-btn'); await sleep(800); }
    if (await pick('#idmp-login-clients', client)) await sleep(400); await P.waitForFunction(() => document.querySelectorAll('#idmp-login-users .idmp-login-user').length > 0, { timeout: 30000 });
    if (!(await pick('#idmp-login-users', user))) throw new Error(user + ' is not on the login card'); await P.waitForFunction(() => { const x = document.getElementById('idmp-login-step2'); return x && x.style.display !== 'none'; }, { timeout: 30000 });
    if (role != null) await P.evaluate((r) => { const s = document.getElementById('idmp-login-role'); s.value = String(r); s.dispatchEvent(new Event('change')); }, role); await sleep(300);
    if (org != null) await P.evaluate((o) => { const s = document.getElementById('idmp-login-org'); if (s) { s.value = String(o); s.dispatchEvent(new Event('change')); } }, org); await sleep(300);
    await P.click('#idmp-login-ok'); await P.waitForFunction(() => { const t = document.getElementById('idmp-tree'); return t && t.children.length > 0; }, { timeout: 90000 }); await sleep(1800); return P.evaluate(() => ({ role: window.APP.roleId, client: window.APP.clientId, org: window.APP.orgId })); }
  e.plug = { s0: await state(), t0: await lhdn(), b0: await band() }; L('plugin before: ' + J(e.plug));
  e.plug.sys = await login('System', 'System', null, null);
  await P.evaluate(() => window.PluginRelease.open()); await P.waitForSelector('#pr-osgi table.oc-t', { timeout: 15000 }); await sleep(800);
  const rowOf = () => P.evaluate(() => { const tr = Array.prototype.filter.call(document.querySelectorAll('#pr-osgi tbody tr'), t => /e-Invoice Malaysia/.test(t.innerText))[0]; if (!tr) return null; const st = tr.querySelector('.oc-st'), b = tr.getBoundingClientRect(); return { status: st && st.textContent.trim(), text: tr.innerText.replace(/\s+/g, ' ').trim(), cy: b.top + b.height / 2 }; });
  const rowClip = async () => { const r = await rowOf(); const cy = r ? r.cy : 450; return { x: 0, y: Math.max(0, Math.min(900 - 540, Math.round(cy - 270))), width: 1700, height: 540 }; };
  e.plug.rowBefore = await rowOf(); L('console row before: ' + J(e.plug.rowBefore));
  await winShot(P, 'p1_installed', 'Plugins & Releases, as the System Administrator: e-Invoice Malaysia is ' + (e.plug.rowBefore && e.plug.rowBefore.status), async () => { const r = await rowOf(); return { ok: !!r && r.status === 'Installed', row: r }; }, rowClip);
  { const n0 = P.__log.length; await P.click('[data-oc-start="' + BUNDLE + '"]'); await waitLog(P, /^§PLUGIN-START\s+id=org\.kernel\.einvoice-my/, n0, 30000); await sleep(1500);
    e.plug.start = logFrom(P, /^§PLUGIN-START\s+id=org\.kernel\.einvoice-my/, n0)[0]; e.plug.access = logFrom(P, /^§PLUGIN-ROLE-ACCESS bundle=org\.kernel\.einvoice-my/, n0)[0] || null; }
  e.plug.s1 = await state(); e.plug.t1 = await lhdn(); e.plug.b1 = await band(); e.plug.rowAfter = await rowOf(); e.plug.activateLines = P.__log.filter(l => /^§EINV-SHELL activate/.test(l)).length; L('plugin started: ' + J({ s1: e.plug.s1, t1: e.plug.t1, b1: e.plug.b1, row: e.plug.rowAfter, start: e.plug.start, access: e.plug.access }));
  await winShot(P, 'p2_starting', 'Start pressed: ' + (e.plug.rowAfter && e.plug.rowAfter.status) + ', no lhdn_ table yet', async () => { const r = await rowOf(), t = await lhdn(); return { ok: !!r && r.status === 'Starting' && t.length === 0, row: r, tables: t }; }, rowClip);
  await P.evaluate(() => window.PluginRelease.close()); await sleep(500);
  e.plug.admin = await login('GardenWorld', 'GardenAdmin', 102, 11);
  const leafInfo = () => P.evaluate((a) => { const lf = document.querySelector('#idmp-tree .idmp-row.leaf[data-menu-id="' + a + '"]'); if (!lf) return null; let n = lf.parentElement, parent = null, parentId = null; while (n && n.id !== 'idmp-tree') { if (n.classList && n.classList.contains('idmp-node')) { n.classList.add('open'); const h = n.querySelector(':scope > .idmp-row'); if (!parent && h && h !== lf) { parent = h.innerText.replace(/[▸▾📁\s]+/g, ' ').trim(); parentId = h.dataset.menuId; } } n = n.parentElement; } lf.scrollIntoView({ block: 'center' }); const b = lf.getBoundingClientRect(); return { parent, parentId, text: lf.innerText.replace(/^[^A-Za-z]+/, '').trim(), cy: b.top + b.height / 2, x: b.left }; }, LEAF);
  e.plug.leaf = await leafInfo(); await sleep(600); L('menu leaf: ' + J(e.plug.leaf));
  await winShot(P, 'p3_menu', 'the menu, as GardenWorld Admin: ' + (e.plug.leaf && e.plug.leaf.text) + ' under ' + (e.plug.leaf && e.plug.leaf.parent), async () => { const r = await leafInfo(); return { ok: !!r && !!r.text && r.parentId === '166', leaf: r }; }, async () => { const r = await leafInfo(); const cy = r ? r.cy : 450; return { x: 0, y: Math.max(0, Math.min(900 - 540, Math.round(cy - 270))), width: 1700, height: 540 }; });
  { const n0 = P.__log.length; await P.evaluate((a) => document.querySelector('#idmp-tree .idmp-row.leaf[data-menu-id="' + a + '"]').click(), LEAF); await waitLog(P, /^§EINV-SHELL activate/, n0, 60000);
    await P.waitForSelector('#idmp-toolbar [data-tb="new"]', { timeout: 30000 }).catch(() => {}); await sleep(2500); e.plug.activate = logFrom(P, /^§EINV-SHELL activate/, n0)[0]; e.plug.activateFirst = P.__log.filter(l => /^§EINV-SHELL activate/.test(l)).length; }
  e.plug.s2 = await state(); e.plug.t2 = await lhdn();
  const gridOf = () => P.evaluate(() => { const t = Array.prototype.filter.call(document.querySelectorAll('#idmp-content table'), x => x.querySelectorAll('thead th').length >= 8)[0]; return { head: t ? Array.prototype.map.call(t.querySelectorAll('thead th'), h => h.innerText.trim()).filter(Boolean) : [], tabs: Array.prototype.map.call(document.querySelectorAll('#idmp-tabstrip .idmp-adtab'), x => x.textContent.trim()), rows: document.querySelectorAll('tr[data-ad-record]').length }; });
  e.plug.grid = await gridOf(); e.plug.gridFields = (await PQ("SELECT name FROM ad_field WHERE ad_tab_id=9547001 AND isdisplayedgrid='Y' AND isactive='Y' ORDER BY seqnogrid, seqno", [])).map(r => r.name);
  L('window: ' + J({ s2: e.plug.s2, t2: e.plug.t2, activate: e.plug.activate, grid: e.plug.grid, fields: e.plug.gridFields.length }));
  await winShot(P, 'p4_window', 'the window "e-Invoice (Malaysia)": tabs ' + e.plug.grid.tabs.join(' / '), async () => { const g = await gridOf(); return { ok: g.tabs.length === 2 && g.head.length >= 8, grid: g }; }, clipTop);
  e.plugErrors = P.__errs.slice(); await P.close();
  // ---- the witness lines this film rests on (witnesses.sh, logs in WITD) ----
  const W = process.env.WITD, rd = (f) => W && fs.existsSync(path.join(W, f)) ? fs.readFileSync(path.join(W, f), 'utf8') : '';
  const shell = rd('w_einvshell_local.log'), live = rd('w_einvshell_live_local.log'), mi = rd('w_myinvois_live.log');
  e.w = { shell: (/§EINV-SHELL verdict=(\w+) judged=(\d+) failed=(\d+)/.exec(shell) || []).slice(1), unique: /§EINV-SHELL-CHECK case=S5 key=second-refused OK/.test(shell), mutants: (/§EINV-SHELL-MUTANTS killed=(\d+) of=(\d+) verdict=(\w+)/.exec(shell) || []).slice(1),
    live: (/§EINVL verdict=(\w+) judged=(\d+) failed=(\d+)/.exec(live) || []).slice(1), myinvois: (/§MYINV-VERDICT (\S+) judged=(\d+) failed=(\d+)/.exec(mi) || []).slice(1) };
  L('witnesses: ' + J(e.w));
  // ---- derived ----
  const d = out.d, money = (x) => { const v = Math.round(parseFloat(String(x).replace(/,/g, '')) * 100); return [Math.floor(v / 100), v % 100]; };
  d.ei0Rules = !!(e.rules.exemptBelow && e.rules.mustToM && e.rules.relaxUntil && e.rules.monthlyDays); d.ei0ExemptMillions = Math.round(Number(e.rules.exemptBelow.replace(/,/g, '')) / 1e6); d.ei0MustToM = Number(e.rules.mustToM); d.ei0MonthlyDays = Number(e.rules.monthlyDays);
  d.ei0SinceYear = Number(/(\d{4})$/.exec(e.rules.mustSince)[1]); d.ei0RelaxYear = Number(/(\d{4})$/.exec(e.rules.relaxUntil)[1]);
  d.ei0Setup = e.setup.ok; d.ei0Asked = e.drop.asked.length >= 1 && e.drop.asked[0].text.indexOf(inv.seller.name) >= 0;
  d.ei0Drafted = / state=drafted/.test(e.drop.done) && e.drop.record.docstatus === 'IP' && e.drop.record.posted === 'N' && e.drop.record.issotrx === 'N' && e.drop.factAcct === 0 && e.drop.invoicesAfter === e.drop.invoicesBefore + 1 && e.drop.record.bpname === inv.seller.name;
  d.ei0UuidKept = e.drop.text.indexOf(meta.uuid) >= 0 && /status Valid/.test(e.drop.text) && /myinvois\.hasil\.gov\.my/.test(e.drop.text);
  d.ei0TotalEqual = Number(e.drop.record.grandtotal) === Number(inv.taxIncl); [d.ei0Ringgit, d.ei0Sen] = money(e.drop.record.grandtotal);
  d.ei0CancelRefused = / state=refused/.test(e.cancel.done) && /Cancelled/.test(e.cancel.text) && e.cancel.unchanged;
  d.ei0Installed = e.plug.s0 === 'INSTALLED' && e.plug.t0.length === 0 && e.plug.b0 === 0 && e.plug.rowBefore && e.plug.rowBefore.status === 'Installed' && e.plug.sys.role === 0;
  d.ei0Starting = e.plug.s1 === 'STARTING' && e.plug.t1.length === 0 && e.plug.b1 > 0 && e.plug.activateLines === 0 && e.plug.rowAfter && e.plug.rowAfter.status === 'Starting';
  d.ei0Leaf = !!e.plug.leaf && !!e.plug.leaf.text && e.plug.leaf.parentId === '166' && e.plug.admin.role === 102;
  d.ei0TablesOnOpen = e.plug.s2 === 'ACTIVE' && J(e.plug.t2) === J(['lhdn_einvoice', 'lhdn_einvoicesource']) && / created=2 /.test(e.plug.activate || '') && e.plug.activateFirst === 1;
  d.ei0Window = e.plug.grid.tabs.length === 2 && (process.env.FILM_LANG === 'ms' ? e.plug.grid.head.length >= e.plug.gridFields.length : J(e.plug.grid.tabs) === J(['e-Invoice', 'Sources']) && e.plug.gridFields.every(n => e.plug.grid.head.some(h => h === n || h.indexOf(n) === 0))); d.ei0GridColumns = e.plug.gridFields.length; d.ei0TablesMade = e.plug.t2.length;
  d.ei0Unique = e.w.unique && e.w.shell[0] === 'PASS'; d.ei0NoErrors = e.erpErrors.length === 0 && e.plugErrors.length === 0;
};
