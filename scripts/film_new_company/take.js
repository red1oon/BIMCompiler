// ⚠ DO NOT REMOVE — film "A new company in the ERP" (prompts/FILM_GUIDE_SCRIPTS.md §3, guide docs/ERP_FirstSetup.md): the one take on the LIVE ERP, a fresh browser profile. Every step prints §TAKE_STEP with what the
// app itself reports and PASS / FAIL; facts.json is written from those reports. Read the log after every run; the exit code is not evidence.
const fs = require('fs'), path = require('path');
const { rig, sleep, ERP, OOTB } = require('./lib');
const { goTab, tabs } = require(OOTB + '/erp/tests/tab_nav.js');
const OUT = process.argv[2], GUIDE = 'https://red1oon.github.io/BIMCompiler/ERP_FirstSetup/';
(async () => {
  const R = await rig(OUT, 'main'), pg = R.pg, F = {}, rects = {}; let fail = 0;
  const ok = (name, pass, d) => { if (!pass) fail++; console.log('§TAKE_STEP ' + name + ' ' + d + ' => ' + (pass ? 'PASS' : 'FAIL')); };
  const M = R.mark, hold = R.hold, click = R.click, type = R.type, pick = R.pick;
  const since = (n, re) => R.slog.slice(n).filter(l => re.test(l));
  const waitLog = async (n, re, ms) => { const t0 = Date.now(); while (Date.now() - t0 < (ms || 30000)) { const l = since(n, re).pop(); if (l) return l; await hold(150); } return ''; };
  const status = () => pg.$eval('#idmp-status', e => e.innerText.trim()).catch(() => '');
  const F_ = c => '#idmp-inline-mount input[data-col="' + c + '"]', S = c => '#idmp-inline-mount select[data-col="' + c + '"]';
  const SAVE = '#idmp-toolbar [data-tb="save"]', NEW = '#idmp-toolbar [data-tb="new"]';
  const save = async (name, key) => { const n = R.slog.length; await click(SAVE, 'Save'); const l = await waitLog(n, new RegExp('§CRUD validate key=' + key + ' ')); await hold(900); ok(name, / ok/.test(l), '"' + l.slice(0, 90) + '" status="' + await status() + '"'); };
  const menuId = async (words, name) => { await type('#idmp-search', words); await hold(500); return pg.$$eval('#idmp-gpop .gs-row', (e, n) => e.filter(x => x.querySelector('.nm').innerText.trim() === n)[0].dataset.menuId, name); };
  const open = async (words, name, plus) => { const id = await menuId(words, name); await click('#idmp-gpop .gs-row[data-menu-id="' + id + '"] ' + (plus ? '.gs-new' : '.nm'), plus ? '+ New' : name); await hold(1200); return id; };
  const tab = async name => { const r = await goTab(pg, name, { click: s => click(s, typeof name === 'string' ? name : 'click') }); await hold(700); return r; };
  const q = sql => pg.evaluate(s => { const r = window.__idmpDb.exec(s); return r.length ? r[0].values : []; }, sql);
  const tip = (t, cols) => pg.evaluate(([t, cols]) => { const c = window.__crud, r = c.core.listTip(c.kernelDb(), t, t + '_id', [], null); return ((r && r.rows) || []).map(x => cols.map(k => x[k])); }, [t, cols]);

  await pg.goto(ERP, { waitUntil: 'load', timeout: 180000 }); await pg.waitForSelector('#idmp-login-clients .nm', { timeout: 180000 }); await sleep(2500);
  await pg.mouse.move(800, 640); await R.startRec(); await M('signin'); await hold(2600);
  F.tenants = await pg.$$eval('#idmp-login-clients .nm', e => e.map(x => x.textContent.trim()));
  F.note = await pg.evaluate(() => (document.body.innerText.match(/[^\n]*no password[^\n]*/) || [''])[0]);
  await click("#idmp-login-clients .idmp-login-user:has(.nm:text-is('System'))", 'System'); await hold(500);
  await click("#idmp-login-users .idmp-login-user:has(.nm:text-is('System'))", 'System'); await hold(700);
  await click('#idmp-login-ok', 'OK'); await hold(1800); await M('in');
  ok('signin', F.tenants.length >= 2 && /no password/.test(F.note), 'tenants=' + JSON.stringify(F.tenants) + ' note="' + F.note + '"');

  await M('setup_go'); await open('tenant setup', 'Initial Tenant Setup', false);
  await pg.waitForSelector('[data-genesis-create]'); await hold(500); await M('form');
  await type('[data-genesis-name]', 'FirstCo'); F.currency = await pick('[data-genesis-currency]', /^MYR/); F.country = await pick('[data-genesis-country]', /^Malaysia/); await type('[data-genesis-admin]', 'owner'); await hold(400);
  rects.form = await R.box('[data-genesis-create]');
  let n = R.slog.length, t0 = Date.now(); await click('[data-genesis-create]', 'Create tenant'); await pg.waitForSelector('[data-genesis-enter]', { timeout: 90000 }); F.create_s = (Date.now() - t0) / 1000; await M('born'); await hold(2600); await M('born_end');
  const born = since(n, /§W-GENESIS-SYSADMIN-LIVE created client=/).pop() || ''; F.client = +((born.match(/client=(\d+)/) || [])[1]); F.rows = +((born.match(/rows=(\d+)/) || [])[1]);
  F.accounts = (await q('SELECT COUNT(*) FROM C_ElementValue WHERE AD_Client_ID=' + F.client))[0][0];
  F.cashbooks = (await q('SELECT COUNT(*) FROM C_CashBook WHERE AD_Client_ID=' + F.client))[0][0];
  F.setup_tax_rate = (await q('SELECT Rate FROM C_Tax WHERE AD_Client_ID=' + F.client))[0][0];
  ok('born', F.client >= 17 && F.rows > 0 && F.accounts === 311, 'client=' + F.client + ' rows=' + F.rows + ' accounts=' + F.accounts + ' cashbooks=' + F.cashbooks + ' tax_rate=' + F.setup_tax_rate + ' seconds=' + F.create_s);
  await click('[data-genesis-enter]', 'Enter FirstCo'); await hold(800);
  await click("#idmp-login-users .idmp-login-user:has(.nm:text-is('owner'))", 'owner'); await hold(700);
  const orgSel = await pg.evaluate(() => { const s = [...document.querySelectorAll('#idmp-login-step2 select')].find(s => [...s.options].some(o => / HQ$/.test(o.text))); if (s) s.setAttribute('data-film-org', '1'); return !!s; });
  if (orgSel) await pick('[data-film-org]', / HQ$/); await hold(500); await click('#idmp-login-ok', 'OK'); await hold(1800); await M('owner');
  F.who = await pg.evaluate(() => (document.body.innerText.match(/owner@[^\n]*/) || [''])[0]); ok('owner', /FirstCo HQ/.test(F.who), 'who="' + F.who + '"');

  // customer, its address, vendor
  await M('cust_go'); await open('business partner', 'Business Partner', true);
  await type(F_('value'), 'C-001'); await type(F_('name'), 'Acme Retail Sdn Bhd'); await click(F_('iscustomer'), 'Customer'); await save('customer', 'c_bpartner'); await M('cust_saved'); await hold(900); await M('addr_go');
  ok('loc_tab', await tab('Location'), 'tab Location'); await click(NEW, 'New'); await hold(600); await click('#idmp-inline-mount [data-loc-edit="c_location_id"]', 'Address…'); await hold(500); await M('addr_form');
  const L = k => '#idmp-inline-mount [data-loc="' + k + '"]'; await type(L('address1'), 'Jalan Ampang 1'); await type(L('city'), 'Kuala Lumpur'); await type(L('postal'), '50450'); await pick(L('c_country_id'), /^Malaysia/);
  n = R.slog.length; await click('#idmp-inline-mount [data-loc-ok="c_location_id"]', 'OK'); const loc = await waitLog(n, /§LOC-EDITOR created/); await hold(700);
  await save('address', 'c_bpartner_location'); F.address_saved = /created/.test(loc); await M('addr_saved'); await hold(900); await M('vend_go');
  ok('back', await tab(0), 'tab header'); await click(NEW, 'New'); await hold(700); await type(F_('value'), 'V-001'); await type(F_('name'), 'Kedai Bekalan Sdn Bhd'); await click(F_('isvendor'), 'Vendor'); await save('vendor', 'c_bpartner'); await M('vend_saved'); await hold(900);

  // something to sell: product, its price, the price list made usable for sales
  await M('prod_go'); await open('product', 'Product', true); await type(F_('value'), 'CHAIR'); await type(F_('name'), 'Office Chair'); await save('product', 'm_product'); await M('prod_saved'); await hold(700);
  await M('price_go'); ok('price_tab', await tab('Price'), 'tab Price'); await click(NEW, 'New'); await hold(700); await pick(S('m_pricelist_version_id'), /\S/); await M('price_form');
  for (const c of ['pricelist', 'pricestd', 'pricelimit']) { await type(F_(c), '250'); await R.tab(); } await save('price', 'm_productprice'); await M('price_saved'); await hold(900);
  await M('list_go'); await open('price list', 'Price List', false); await click(F_('issopricelist'), 'Sales Price list'); await save('saleslist', 'm_pricelist'); await M('list_saved'); await hold(900);

  // a real order
  await M('so_go'); await open('sales order', 'Sales Order', true); await M('so_form');
  await pick(S('c_bpartner_id'), /^Acme Retail/); await pick(S('c_doctypetarget_id'), /^Credit Order/); await save('order', 'c_order'); await M('so_saved'); await hold(700);
  ok('line_tab', await tab('Order Line'), 'tab Order Line'); await click(NEW, 'New'); await hold(900); await M('line_form'); await pick(S('m_product_id'), /Office Chair/); await hold(500); await type(F_('qtyentered'), '2'); await R.tab(); await hold(900);
  F.line = await pg.evaluate(() => ['priceentered', 'linenetamt'].map(c => (document.querySelector('#idmp-inline-mount [data-col="' + c + '"]') || {}).value));
  await M('line_priced'); await hold(1200); await save('line', 'c_orderline'); await M('line_saved'); await hold(700);
  ok('order_back', await tab(0), 'tab header'); await hold(500); await M('co_go');
  await click('#idmp-content [data-proc-btn="DocAction"]', 'Document Action'); await pg.waitForSelector('#idmp-docaction-ov'); await hold(600); await pick('#idmp-docaction-ov select', /^Complete/);
  n = R.slog.length; await click('#idmp-docaction-ov [data-docaction="ok"]', 'OK'); const co = await waitLog(n, /§CRUD process committed key=c_order|§MODEL-THREW|FailedProcessing/, 60000); await hold(900); await M('co_done');
  await pg.evaluate(() => { const e = [...document.querySelectorAll('#idmp-inline-mount [data-col="docstatus"]')].find(e => e.tagName === 'SELECT'); if (e) e.scrollIntoView({ block: 'center', behavior: 'smooth' }); }); await hold(900);
  rects.status = await R.box(S('docstatus')); await M('co_status'); await hold(2600); await M('co_end');
  F.docstatus = await pg.$eval(S('docstatus'), e => e.options[e.selectedIndex].text); F.grandtotal = await pg.$eval(F_('grandtotal'), e => e.value); F.totallines = await pg.$eval(F_('totallines'), e => e.value);
  F.posting_errors = since(n, /posted=E/).map(l => l.slice(0, 120));
  ok('complete', /to=CO verifyChain=ok/.test(co) && F.docstatus === 'Completed', 'docstatus=' + F.docstatus + ' line=' + JSON.stringify(F.line) + ' total=' + F.totallines + ' grand=' + F.grandtotal + ' "' + co.slice(0, 160) + '" posting_errors=' + JSON.stringify(F.posting_errors));

  // the books
  await M('inv_go'); await open('sales invoice', 'Sales Invoice and Credit/Debit Note', false); F.invoice = (await tip('c_invoice', ['documentno', 'docstatus', 'posted', 'grandtotal']))[0]; await M('inv_open'); await hold(1200);
  n = R.slog.length; await click('#idmp-content [data-proc-btn="Posted"]', 'Posted'); const pf = await waitLog(n, /§POSTED-FACTS/); await hold(600); await M('journal'); await hold(4200); await M('journal_end');
  const m = pf.match(/lines=(\d+).*dr=([\d.]+) cr=([\d.]+) balanced=(\w+)/) || []; F.journal = { lines: +m[1], dr: +m[2], cr: +m[3], balanced: m[4] };
  ok('journal', m[4] === 'true' && +m[2] === +m[3] && +m[2] > 0, 'invoice=' + JSON.stringify(F.invoice) + ' "' + pf.slice(0, 150) + '"');
  await click('.posted-ov-x', 'close'); await hold(600);
  await M('tb_go'); await open('trial balance', 'Trial Balance', false); await M('tb_form'); await pick('#idmp-content select', /US\/MYR/);
  n = R.slog.length; await click('#idmp-content button:has-text("Run")', 'Run'); const tb = await waitLog(n, /§TB1 /); await pg.waitForSelector('#idmp-content table', { timeout: 30000 }); await hold(700); await M('tb');
  rects.tb = await R.box('#idmp-content table'); await hold(4200); await M('tb_end');
  const tm = tb.match(/rows=(\d+) drCents=(\d+) crCents=(\d+)/) || []; F.tb = { rows: +tm[1], dr: +tm[2] / 100, cr: +tm[3] / 100 };
  ok('trial_balance', +tm[1] > 0 && +tm[2] === +tm[3], '"' + tb.slice(0, 200) + '"');
  await R.stopRec();

  const gp = await R.ctx.newPage(); const resp = await gp.goto(GUIDE, { waitUntil: 'load', timeout: 120000 }); F.guide_http = resp.status();
  ok('guide', resp.status() === 200 && /Your First Setup/.test(await gp.evaluate(() => document.body.innerText.slice(0, 800))), '§FILM_GUIDE url=' + GUIDE + ' http=' + resp.status());
  F.version = await pg.evaluate(() => (document.querySelector('#idmp-info-ver') || {}).textContent || '');
  ok('page_errors', R.errs.length === 0, JSON.stringify(R.errs.slice(0, 5)));
  console.log('§TAKE_FAILED_REQ ' + JSON.stringify(R.failed.slice(0, 10))); console.log('§TAKE_FACTS ' + JSON.stringify(F));
  fs.writeFileSync(OUT + '/slog.txt', R.slog.join('\n'));
  R.save({ rects, facts: F }); fs.writeFileSync(OUT + '/facts.json', JSON.stringify(F, null, 1));
  console.log('§TAKE_VERDICT ' + (fail ? 'FAIL ' + fail : 'PASS'));
  await R.br.close();
})().catch(e => { console.log('§TAKE_FAIL ' + e.stack); process.exit(1); });
