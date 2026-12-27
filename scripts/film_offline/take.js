// ⚠ DO NOT REMOVE — film "Working with the network off" (prompts/FILM_GUIDE_SCRIPTS.md §5, guide docs/OFFLINE_INSTALL_GUIDE.md): the one take on the LIVE Viewer and ERP, a fresh browser profile, one tab. The guide's order:
// open each bookmark once while online (Viewer: the building, then "Make available offline"; ERP), cut the network of this browser only (proxy.js), then work. Every step prints §TAKE_STEP with what the app itself reports and
// PASS / FAIL; §NET_* lines prove the cut. facts.json is written from those reports. Read the log after every run; the exit code is not evidence.
const fs = require('fs');
const { rig, sleep, ROOT, ERP, OOTB } = require('./lib');
const { goTab } = require(OOTB + '/erp/tests/tab_nav.js');
const OUT = process.argv[2], GUIDE = 'https://red1oon.github.io/BIMCompiler/OFFLINE_INSTALL_GUIDE/';
const VIEWER = ROOT + 'viewer/viewer.html?db=https://objectstorage.ap-kulai-2.oraclecloud.com/n/ax3cp6tzwuy2/b/bim-ootb/o/buildings/Duplex_extracted.db&ghost=1';
const APPERP = ERP + 'idempiere.html';
(async () => {
  const R = await rig(OUT, 'main'), pg = R.pg, F = {}, rects = {}; let fail = 0;
  const ok = (name, pass, d) => { if (!pass) fail++; console.log('§TAKE_STEP ' + name + ' ' + d + ' => ' + (pass ? 'PASS' : 'FAIL')); };
  const M = R.mark, hold = R.hold, click = R.click, type = R.type, pick = R.pick;
  const since = (n, re) => R.slog.slice(n).filter(l => re.test(l));
  const waitLog = async (n, re, ms) => { const t0 = Date.now(); while (Date.now() - t0 < (ms || 30000)) { const l = since(n, re).pop(); if (l) return l; await hold(150); } return ''; };
  const status = () => pg.$eval('#idmp-status', e => e.innerText.trim()).catch(() => '');
  const vstatus = () => pg.evaluate(() => (document.body.innerText.match(/DONE — [^\n]*/) || [''])[0]);
  const F_ = c => '#idmp-inline-mount input[data-col="' + c + '"]', S = c => '#idmp-inline-mount select[data-col="' + c + '"]';
  const SAVE = '#idmp-toolbar [data-tb="save"]', NEW = '#idmp-toolbar [data-tb="new"]';
  const save = async (name, key) => { const n = R.slog.length; await click(SAVE, 'Save'); const l = await waitLog(n, new RegExp('§CRUD validate key=' + key + ' ')); await hold(900); ok(name, / ok/.test(l), '"' + l.slice(0, 90) + '" status="' + await status() + '"'); };
  const tab = async name => { const r = await goTab(pg, name, { click: s => click(s, typeof name === 'string' ? name : 'tab') }); await hold(700); return r; };
  const q = sql => pg.evaluate(s => { const r = window.__idmpDb.exec(s); return r.length ? r[0].values : []; }, sql);
  const loaded = async () => pg.waitForFunction(() => /DONE — /.test(document.body.innerText), null, { timeout: 240000 }).then(() => true).catch(() => false);
  const signin = () => pg.waitForSelector('#idmp-login-clients .nm', { timeout: 180000 }).then(() => true).catch(() => false);
  const login = async () => { await click("#idmp-login-clients .idmp-login-user:has(.nm:text-is('GardenWorld'))", 'GardenWorld'); await hold(500);
    await click("#idmp-login-users .idmp-login-user:has(.nm:text-is('GardenAdmin'))", 'GardenAdmin'); await hold(900);
    F.org_opts = await pg.evaluate(() => { const s = [...document.querySelectorAll('#idmp-login-step2 select')]; const o = s.find(s => [...s.options].some(o => /^HQ$/.test(o.text.trim()))); if (o) o.setAttribute('data-film-org', '1'); return s.map(x => [...x.options].map(o => o.text).slice(0, 8).join('/')); });
    if (await pg.locator('[data-film-org] >> visible=true').count()) await pick('[data-film-org]', /^HQ$/); await hold(400); await click('#idmp-login-ok', 'OK'); await hold(1800); };
  const netProbe = () => pg.evaluate(async () => { try { await fetch('https://example.com/?n=' + Date.now(), { mode: 'no-cors', cache: 'no-store' }); return 'REACHED onLine=' + navigator.onLine; } catch (x) { return 'FAILED "' + x.message + '" onLine=' + navigator.onLine; } });

  await pg.mouse.move(900, 500); await R.startRec(); await M('start'); await hold(500);
  // ── once, while online ──
  await M('v_open'); F.v_nav_on = await R.open(VIEWER, 'Viewer bookmark'); await M('v_loading'); const l1 = await loaded(); await hold(1500); await M('v_on');
  F.status_on = await vstatus(); F.streamed_on = await pg.evaluate(() => window.APP && APP.streamedCount); F.net_on = await netProbe(); await hold(2200); await M('v_on_end');
  ok('viewer_online', l1 && F.streamed_on > 0 && /^REACHED/.test(F.net_on), 'nav=' + F.v_nav_on + ' streamed=' + F.streamed_on + ' status="' + F.status_on + '" probe=' + F.net_on);
  await M('set_go'); await R.key('=', '='); await pg.waitForSelector('#settings-panel', { timeout: 30000 }); await hold(1000);
  await click('#settings-panel span:has-text("Pill Icons") >> nth=0', 'Pill Icons'); await hold(700);
  await click('#settings-panel span:has-text("Cache Info")', 'Cache Info'); await hold(900);
  const row = '#settings-panel div:has(> span:text-is("Make available offline"))';
  await R.box(row); await hold(1200); await M('set'); rects.row = await R.box(row); F.row_on_screen = rects.row[1] + rects.row[3] <= 840;
  let n = R.slog.length; F.offline_before = await pg.locator(row + ' span').nth(1).textContent();
  await click(row + ' button', 'Download'); await M('dl_go'); const ver = await waitLog(n, /§PWA_VERIFY cache=/, 120000); await hold(1500); await M('dl');
  F.offline = { expected: +((ver.match(/expected=(\d+)/) || [])[1]), actual: +((ver.match(/actual=(\d+)/) || [])[1]), skipped: +((ver.match(/skipped=(\d+)/) || [])[1]), ok: /ok=true/.test(ver) };
  F.offline_box = await pg.evaluate(() => { const e = document.getElementById('pwa-status'); const t = [...document.querySelectorAll('body > div')].map(d => d.innerText).filter(t => /cache|offline|install/i.test(t)).pop() || (e && e.innerText) || ''; return t.replace(/\s+/g, ' ').slice(0, 300); });
  await hold(2200); await M('dl_end'); F.offline_after = await pg.locator(row + ' span').nth(1).textContent().catch(() => '');
  for (const sel of ['#pwa-done-ok', 'button:text-is("OK")', 'button:text-is("Close")']) if (await pg.locator(sel + ' >> visible=true').count()) { await click(sel, 'OK'); break; }
  ok('make_offline', F.offline.ok && F.offline.actual > 0, 'row_on_screen=' + F.row_on_screen + ' "' + ver + '" box="' + F.offline_box + '" row_after="' + F.offline_after + '"'); await pg.screenshot({ path: OUT + '/dl.png' });
  await M('e_open'); F.e_nav_on = await R.open(APPERP, 'ERP bookmark'); const l2 = await signin(); await hold(5000); await M('e_on'); await hold(1500); await M('e_on_end');
  ok('erp_online', l2, 'nav=' + F.e_nav_on);

  // ── the switch ──
  await M('off_go'); F.passed_before = R.P.passed; await R.netOff(); await hold(300); F.net_off = await netProbe(); await M('off'); await hold(2500); await M('off_end');
  ok('net_off', /^FAILED .*onLine=false/.test(F.net_off), '§NET_OFF proxy_tunnels_before=' + F.passed_before + ' probe=' + F.net_off);
  const cut = R.P.refused.length; F.off_t = Date.now() / 1000;

  await M('v2_open'); let nlog = R.slog.length; F.v_nav_off = await R.open(VIEWER, 'Viewer bookmark'); await M('v2_loading'); const l3 = await loaded(); await hold(1800); await M('v2');
  F.status_off = await vstatus(); F.streamed_off = await pg.evaluate(() => window.APP && APP.streamedCount); F.badge = await pg.evaluate(() => [...document.querySelectorAll('body *')].some(e => e.children.length === 0 && /^OFFLINE$/.test(e.textContent.trim()) && e.offsetParent !== null || /^OFFLINE$/.test(e.textContent.trim()) && getComputedStyle(e).position === 'fixed'));
  F.viewer_load_fail = since(nlog, /LOAD_FAIL/).length; await R.glide(560, 500); await pg.mouse.down(); for (let i = 1; i <= 30; i++) { await pg.mouse.move(560 + i * 9, 500 + i); R.cur = [560 + i * 9, 500 + i]; await hold(40); } await pg.mouse.up(); R.hand.push({ t: Date.now() / 1000, kind: 'click', label: 'drag to turn' }); await hold(1800); await M('v2_end');
  F.net_off_v = await netProbe();
  ok('viewer_offline', l3 && F.streamed_off === F.streamed_on && /^FAILED/.test(F.net_off_v), 'nav=' + F.v_nav_off + ' streamed=' + F.streamed_off + ' status="' + F.status_off + '" badge=' + F.badge + ' load_fail=' + F.viewer_load_fail + ' probe=' + F.net_off_v);

  await M('e2_open'); nlog = R.slog.length; F.e_nav_off = await R.open(APPERP, 'ERP bookmark'); const l4 = await signin(); await hold(1500); await M('e2');
  F.erp_load_fail = since(nlog, /kind=resource/).map(l => (l.match(/SCRIPT \S+?\/([^/?"]+)\?/) || [])[1]).filter(Boolean);
  await login(); await M('in'); F.who = await pg.evaluate(() => (document.body.innerText.match(/GardenAdmin@[^\n]*/) || [''])[0]); ok('erp_offline_signin', l4, 'nav=' + F.e_nav_off + ' org_opts=' + JSON.stringify(F.org_opts) + ' who="' + F.who + '" missing_scripts=' + JSON.stringify(F.erp_load_fail));

  // a sale
  await M('so_go'); await type('#idmp-search', 'sales order'); await hold(600);
  const id = await pg.$$eval('#idmp-gpop .gs-row', e => e.filter(x => x.querySelector('.nm').innerText.trim() === 'Sales Order')[0].dataset.menuId);
  await click('#idmp-gpop .gs-row[data-menu-id="' + id + '"] .gs-new', '+ New'); await hold(1800); await M('so_form');
  F.bp = await pick(S('c_bpartner_id'), /^Joe Block/); F.doctype = await pick(S('c_doctypetarget_id'), /^On Credit Order/); await save('order', 'c_order'); await M('so_saved'); await hold(500);
  ok('line_tab', await tab('Order Line'), 'tab Order Line'); await click(NEW, 'New'); await hold(900); await M('line_form'); F.product = await pick(S('m_product_id'), /^Azalea Bush/); await hold(500); await type(F_('qtyentered'), '3'); await R.tab(); await hold(900);
  F.line = await pg.evaluate(() => ['priceentered', 'linenetamt'].map(c => (document.querySelector('#idmp-inline-mount [data-col="' + c + '"]') || {}).value));
  await M('line_priced'); await hold(1200); await save('line', 'c_orderline'); await M('line_saved'); await hold(500);
  ok('order_back', await tab(0), 'tab header'); await hold(500); await M('co_go');
  await click('#idmp-content [data-proc-btn="DocAction"]', 'Document Action'); await pg.waitForSelector('#idmp-docaction-ov'); await hold(600); await pick('#idmp-docaction-ov select', /^Complete/);
  n = R.slog.length; await click('#idmp-docaction-ov [data-docaction="ok"]', 'OK'); const co = await waitLog(n, /§CRUD process committed key=c_order|§MODEL-THREW|FailedProcessing/, 60000); await hold(900); await M('co_done');
  await pg.evaluate(() => { const e = [...document.querySelectorAll('#idmp-inline-mount [data-col="docstatus"]')].find(e => e.tagName === 'SELECT'); if (e) e.scrollIntoView({ block: 'center', behavior: 'smooth' }); }); await hold(900);
  rects.status = await R.box(S('docstatus')); await M('co_status'); await hold(2600); await M('co_end');
  F.docstatus = await pg.$eval(S('docstatus'), e => e.options[e.selectedIndex].text); F.grandtotal = await pg.$eval(F_('grandtotal'), e => e.value); F.docno = await pg.$eval(F_('documentno'), e => e.value).catch(() => '');
  F.co_lines = since(n, /§CRUD process|posted=|§POST|§CO-|§ORDER/).map(l => l.slice(0, 200));
  ok('complete', /to=CO verifyChain=ok/.test(co) && F.docstatus === 'Completed', 'docstatus=' + F.docstatus + ' doc=' + F.docno + ' line=' + JSON.stringify(F.line) + ' grand=' + F.grandtotal + ' "' + co.slice(0, 160) + '"');
  console.log('§TAKE_CO_LINES ' + JSON.stringify(F.co_lines));

  // "and posts": the invoice the completion wrote, its own journal
  F.invoices = await q("SELECT i.documentno, i.docstatus, i.posted, i.grandtotal FROM c_invoice i JOIN c_order o ON o.c_order_id=i.c_order_id WHERE o.documentno='" + F.docno + "'");
  console.log('§TAKE_INVOICE db=' + JSON.stringify(F.invoices));
  await M('inv_go'); await type('#idmp-search', 'sales invoice'); await hold(600);
  const id2 = await pg.$$eval('#idmp-gpop .gs-row', e => e.filter(x => /^Sales Invoice/.test(x.querySelector('.nm').innerText.trim()))[0].dataset.menuId);
  await click('#idmp-gpop .gs-row[data-menu-id="' + id2 + '"] .nm', 'Sales Invoice'); await hold(1800); await M('inv_open');
  F.shown_invoice = await pg.evaluate(() => [...document.querySelectorAll('#idmp-inline-mount input[data-col="documentno"], #idmp-inline-mount input[data-col="grandtotal"]')].map(e => e.value));
  F.inv_screen = await pg.evaluate(() => document.querySelector('#idmp-content').innerText.replace(/\s+/g, ' ').slice(0, 200));
  console.log('§TAKE_INVOICE_SCREEN fields=' + JSON.stringify(F.shown_invoice) + ' "' + F.inv_screen + '"'); await pg.screenshot({ path: OUT + '/invoice.png' });
  n = R.slog.length; const hasPosted = await pg.locator('#idmp-content [data-proc-btn="Posted"] >> visible=true').count();
  if (hasPosted) { await click('#idmp-content [data-proc-btn="Posted"]', 'Posted'); const pf = await waitLog(n, /§POSTED-FACTS/, 30000); await hold(600); await M('journal'); await hold(3600); await M('journal_end');
    const m = pf.match(/lines=(\d+).*dr=([\d.]+) cr=([\d.]+) balanced=(\w+)/) || []; F.journal = { lines: +m[1], dr: +m[2], cr: +m[3], balanced: m[4] };
    ok('journal', m[4] === 'true' && +m[2] === +m[3] && +m[2] === +F.grandtotal, '"' + pf.slice(0, 200) + '"'); await pg.screenshot({ path: OUT + '/journal.png' }); await click('.posted-ov-x', 'close'); await hold(600); }
  else ok('journal', false, 'no Posted button on the invoice window');
  F.net_off_e = await netProbe(); ok('still_off', /^FAILED/.test(F.net_off_e) && !R.P.on, 'probe=' + F.net_off_e);

  // ── the front door, cold ──
  await M('front_go'); F.front = await R.open(ROOT, 'front door'); await hold(1200); await M('front'); await hold(2800); await M('front_end');
  F.front_text = await pg.evaluate(() => document.body.innerText.replace(/\s+/g, ' ').slice(0, 200)).catch(() => '');
  ok('front_fails', /ERR_INTERNET_DISCONNECTED|ERR_/.test(F.front), 'result="' + F.front + '" page="' + F.front_text + '"'); await pg.screenshot({ path: OUT + '/front.png' });
  await R.stopRec();
  F.refused = R.P.refused.length - cut; F.refused_hosts = [...new Set(R.P.refused.slice(cut).map(x => x.host))];
  F.passed_after = R.P.passed - F.passed_before; console.log('§NET_REFUSED while_off=' + F.refused + ' hosts=' + JSON.stringify(F.refused_hosts) + ' passed_after_cut=' + (R.P.passed - F.passed_before));
  ok('nothing_passed', R.P.passed === F.passed_before, 'tunnels opened after the cut=' + (R.P.passed - F.passed_before));

  // the guide page, with the network back (another browser context, not the recorded one)
  const { chromium } = require(OOTB + '/tests/node_modules/playwright'); const b2 = await chromium.launch(); const gp = await b2.newPage(); const resp = await gp.goto(GUIDE, { waitUntil: 'load', timeout: 120000 }); F.guide_http = resp.status();
  ok('guide', resp.status() === 200 && /Offline/.test(await gp.evaluate(() => document.body.innerText.slice(0, 800))), '§FILM_GUIDE url=' + GUIDE + ' http=' + resp.status()); await b2.close();
  console.log('§TAKE_PAGEERR ' + JSON.stringify(R.errs.slice(0, 8)));
  console.log('§TAKE_FACTS ' + JSON.stringify(F));
  fs.writeFileSync(OUT + '/slog.txt', R.slog.join('\n'));
  R.save({ rects, facts: F }); fs.writeFileSync(OUT + '/facts.json', JSON.stringify(F, null, 1));
  console.log('§TAKE_VERDICT ' + (fail ? 'FAIL ' + fail : 'PASS'));
  await R.br.close(); R.P.close();
})().catch(e => { console.log('§TAKE_FAIL ' + e.stack); process.exit(1); });
