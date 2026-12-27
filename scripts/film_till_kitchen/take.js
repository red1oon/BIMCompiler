// ⚠ DO NOT REMOVE — film "Till and kitchen" (prompts/FILM_GUIDE_SCRIPTS.md §4, guide docs/TillUserGuide.md): the one take on the LIVE till and kitchen pages, a fresh browser profile, ONE tab (one browser). Every step prints §TAKE_STEP with
// what the page itself reports and PASS / FAIL; facts.json is written from those reports. Also measured, not filmed: a kitchen page already open does not show a new Send Order (§FIND_LIVE). Read the log after every run.
const fs = require('fs');
const { rig, sleep, ERP } = require('./lib');
const OUT = process.argv[2], GUIDE = 'https://red1oon.github.io/BIMCompiler/TillUserGuide/';
(async () => {
  const R = await rig(OUT, 'main'), pg = R.pg, F = {}, rects = {}; let fail = 0;
  const ok = (name, pass, d) => { if (!pass) fail++; console.log('§TAKE_STEP ' + name + ' ' + d + ' => ' + (pass ? 'PASS' : 'FAIL')); };
  const M = R.mark, hold = R.hold, click = R.click, type = R.type;
  const since = (n, re) => R.slog.slice(n).filter(l => re.test(l));
  const waitLog = async (n, re, ms) => { const t0 = Date.now(); while (Date.now() - t0 < (ms || 30000)) { const l = since(n, re).pop(); if (l) return l; await hold(150); } return ''; };
  const body = () => pg.evaluate(() => document.body.innerText.replace(/[ \t]+/g, ' '));
  const total = () => body().then(t => (t.match(/Total\s+(-?[\d.]+)\s/) || [])[1]);
  const cat = async (c) => { await click("button:text-is('" + c + "')", c); await hold(350); };
  const prod = async (p) => { const n = R.slog.length; await click('button.prod:has-text("' + p + '")', p); await waitLog(n, /§TILL_LINE add/, 8000); };
  // §FILM_TILL_F1: the kitchen redraws its cards every 1 s and a press that spans a redraw is lost (a reported defect). The take presses right AFTER a redraw: a real press, timed, and said in the log.
  const pressBetweenRedraws = async (sel, label) => { const [x, y, w, h] = await R.box(sel); await R.glide(x + Math.min(w / 2, 90), y + h / 2);
    await pg.evaluate(() => new Promise(r => new MutationObserver((m, o) => { o.disconnect(); r(); }).observe(document.querySelector('#k-cards'), { childList: true })));
    R.hand.push({ t: Date.now() / 1000, kind: 'click', label }); await pg.mouse.down(); await sleep(50); await pg.mouse.up(); console.log('§BUMP_AFTER_REDRAW pressed within one redraw period'); await hold(200); };
  const back = async () => { await click('[data-cat-up]', 'back'); await hold(300); };
  const signIn = async () => { await pg.waitForSelector('.u-user', { timeout: 180000 }); await hold(900); };

  await pg.goto(ERP + 'till.html', { waitUntil: 'load', timeout: 180000 }); await signIn();
  await pg.mouse.move(900, 500); await R.startRec(); await M('login'); await hold(2000);
  F.users = await pg.$$eval('.u-user', e => e.map(x => x.textContent.trim()));
  F.trial = ((await body()).match(/Trial: one browser[^.]*\./) || [''])[0];
  rects.login = await R.box('.u-user');
  await click(".u-user:text-is('GardenAdmin')", 'GardenAdmin'); await hold(1200); await M('menu');
  ok('login', F.users.includes('GardenAdmin') && /one browser/.test(F.trial), 'users=' + JSON.stringify(F.users) + ' trial="' + F.trial + '"');
  await click("#extras >> xpath=.. >> button:text-is('Sales') >> nth=0", 'Sales'); await hold(1200); await M('sales');

  await cat('Patio'); await prod('Patio Chair'); await back(); await cat('Tools'); await prod('Hoe 4 ft'); await back(); await cat('Bushes'); await prod('Rose Bush'); await prod('Rose Bush'); await hold(700);
  F.total_full = await total(); await M('rung'); await hold(2200); await M('rung_end');
  ok('sale', F.total_full === '104.25', 'total=' + F.total_full + ' last_line="' + since(0, /§TILL_LINE/).pop() + '"');

  await M('disc_go'); await click('text=Patio Chair', 'Patio Chair'); await hold(300);
  await click("button.key:text-is('1')", '1'); await click("button.key:text-is('0')", '0'); await click("button:text-is('Line discount')", 'Line discount'); await hold(900);
  F.total_disc = await total(); F.disc_line = ((await body()).match(/Line Discount 10%\s+(-[\d.]+)/) || [])[1]; await M('disc'); await hold(2000); await M('disc_end');
  ok('discount', F.disc_line === '-3.38' && F.total_disc === '100.88', 'line=' + F.disc_line + ' total=' + F.total_disc);

  await M('send_go'); let n = R.slog.length; await click("button:text-is('Send Order')", 'Send Order'); const sent = await waitLog(n, /§KDS_SEND till=/); await hold(1600); await M('sent'); await hold(1200);
  F.order = (sent.match(/order=(\S+)/) || [])[1]; F.chip_sent = await pg.$eval('#kchip', e => e.textContent);
  ok('send', /lines=3/.test(sent) && F.chip_sent === 'Kitchen: waiting', 'chip="' + F.chip_sent + '" "' + sent.slice(0, 150) + '"');

  // the kitchen page, opened after the send, in the same browser
  await M('kit_go'); n = R.slog.length; await R.open(ERP + 'kitchen.html', 'kitchen.html'); await M('kit_loading');
  await pg.waitForFunction(() => window.Kitchen && window.Kitchen.ready && document.querySelector('.kcard'), null, { timeout: 180000 }); await hold(800); await M('kit'); await hold(3200); await M('kit_end');
  F.kitchen_card = await pg.$$eval('.kcard .kline', e => e.map(x => x.textContent.trim())); F.kitchen_lines = F.kitchen_card.length; rects.card = await R.box('.kcard');
  ok('kitchen', F.kitchen_lines === 3 && /2 x Rose Bush/.test(F.kitchen_card.join()), 'card=' + JSON.stringify(F.kitchen_card));
  await M('bump_go'); n = R.slog.length; await pressBetweenRedraws("button:text-is('Bump')", 'Bump'); const bump = await waitLog(n, /§KDS_BUMP till=/); await hold(1400); await M('bumped'); await hold(1200);
  F.open_after = await pg.$eval('#k-count', e => e.textContent); ok('bump', /state=D/.test(bump) && F.open_after === '0 open', 'count="' + F.open_after + '" "' + bump.slice(0, 130) + '"');

  // the till, reopened
  await M('till_go'); n = R.slog.length; await R.open(ERP + 'till.html', 'till.html'); await M('till_loading'); await signIn(); await M('till_login');
  await click(".u-user:text-is('GardenAdmin')", 'GardenAdmin'); await hold(700); await click("#extras >> xpath=.. >> button:text-is('Sales') >> nth=0", 'Sales');
  const notice = await waitLog(n, /§TILL_KITCHEN_NOTICE/); await hold(900); await M('ready'); await hold(3000); await M('ready_end');
  F.chip_back = await pg.$eval('#kchip', e => e.textContent); F.ready_after_reopen = /state=ready/.test(notice) && F.chip_back === 'Kitchen: ready';
  F.total_back = await total(); ok('ready', F.ready_after_reopen && F.total_back === '100.88', 'chip="' + F.chip_back + '" total=' + F.total_back + ' "' + notice + '"');

  // two ways to pay
  await M('pay_go'); await click("button.key:text-is('=')", '='); await hold(1100); await M('pay');
  await click("#tabs button:text-is('Card')", 'Card'); await hold(500); F.card = '50.00'; F.cash = '60.00';
  await type('#tender-amount', F.card); await type('#card-ref', 'T1'); await type('#card-auth', 'A1'); await M('card_typed'); await hold(400);
  await click('#addpart', 'Add Part Payment'); await hold(1000); await M('part1');
  await click("#tabs button:text-is('Cash')", 'Cash'); await type('#tender-amount', F.cash); await click('#addpart', 'Add Part Payment'); await hold(900);
  F.change = await pg.$eval('#change', e => e.textContent); F.remaining = await pg.$eval('#remaining', e => e.textContent); rects.pay = await R.box('#u8 .dlg'); await M('change'); await hold(2600); await M('change_end');
  ok('pay', F.change === '9.12' && F.remaining === '0.00', 'change=' + F.change + ' remaining=' + F.remaining);

  await M('ok_go'); n = R.slog.length; await click('#pay-ok', 'OK'); const dep = await waitLog(n, /§TILL_DEPOSIT key=/); await hold(1200); await M('receipt');
  const rc = await pg.$eval('#receipt', e => e.innerText); F.ticket = (dep.match(/key=(.+?) type=/) || [])[1]; F.receipt_has_change = /Change[^\n]*9\.12/.test(rc) && /100\.88/.test(rc);
  F.popup = await pg.$eval('#changepop', e => !e.hidden); rects.receipt = await R.box('#receipt'); await pg.screenshot({ path: OUT + '/receipt.png' }); await hold(3600); await M('receipt_end');
  ok('receipt', !!F.ticket && F.receipt_has_change, 'ticket=' + F.ticket + ' popup=' + F.popup + ' receipt="' + rc.replace(/\s+/g, ' ').slice(0, 600) + '"');
  await R.stopRec();

  // measured, not filmed: a kitchen already open, then a second Send Order from another tab of the same browser
  const kp = await R.ctx.newPage(); await kp.goto(ERP + 'kitchen.html'); await kp.waitForFunction(() => window.Kitchen && window.Kitchen.ready, null, { timeout: 180000 });
  await pg.bringToFront(); await click('#rc-ok', 'OK'); await hold(900); await click("button:text-is('Patio')", 'Patio').catch(() => { }); await hold(400); await click('button.prod:has-text("Patio Table")', 'Patio Table'); await hold(500);
  n = R.slog.length; await click("button:text-is('Send Order')", 'Send Order'); const s2 = await waitLog(n, /§KDS_SEND till=/); await sleep(25000);
  const live = await kp.$eval('#k-count', e => e.textContent); await kp.reload(); await kp.waitForFunction(() => window.Kitchen && window.Kitchen.ready, null, { timeout: 180000 }); await sleep(3000); const after = await kp.$eval('#k-count', e => e.textContent);
  console.log('§FIND_LIVE sent="' + s2.slice(0, 90) + '" kitchen_open_after_25s="' + live + '" kitchen_reloaded="' + after + '" poll_s=10');
  F.live_open = live; F.live_reloaded = after;

  const gp = await R.ctx.newPage(); const resp = await gp.goto(GUIDE, { waitUntil: 'load', timeout: 120000 }); F.guide_http = resp.status(); const anchor = await gp.$('#try-it-now-no-install');
  ok('guide', resp.status() === 200 && !!anchor, '§FILM_GUIDE url=' + GUIDE + '#try-it-now-no-install http=' + resp.status() + ' anchor=' + (anchor ? 'Y' : 'N'));
  ok('page_errors', R.errs.length === 0, JSON.stringify(R.errs.slice(0, 5)));
  console.log('§TAKE_FAILED_REQ ' + JSON.stringify(R.failed.slice(0, 10))); console.log('§TAKE_FACTS ' + JSON.stringify(F));
  fs.writeFileSync(OUT + '/slog.txt', R.slog.join('\n'));
  R.save({ rects, facts: F }); fs.writeFileSync(OUT + '/facts.json', JSON.stringify(F, null, 1));
  console.log('§TAKE_VERDICT ' + (fail ? 'FAIL ' + fail : 'PASS'));
  await R.br.close();
})().catch(e => { console.log('§TAKE_FAIL ' + e.stack); process.exit(1); });
