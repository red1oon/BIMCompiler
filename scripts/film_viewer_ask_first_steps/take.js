// ⚠ DO NOT REMOVE — film "Viewer Ask, first steps" (prompts/FILM_GUIDE_SCRIPTS.md §2): the one take, on the LIVE front door and Viewer, then the saved file opened in the real LibreOffice Calc on the same virtual
// display. Every step prints §TAKE_STEP with what the app itself reports and PASS / FAIL; the film's numbers are written to facts.json from those reports. Read the log after every run; the exit code is not evidence.
const fs = require('fs'), path = require('path'), { spawn, execFileSync } = require('child_process');
const { launch, rig, sleep, LIVE, VW, VH } = require('./lib');
const OUT = process.argv[2], GUIDE = 'https://red1oon.github.io/BIMCompiler/AskFirstSteps/';
(async () => {
  const br = await launch(); const R = await rig(br, LIVE, OUT, 'main'); let pg = R.pg; const F = { answers: {} }, hand = [], rects = {}; let fail = 0;
  const ok = (name, pass, d) => { if (!pass) fail++; console.log('§TAKE_STEP ' + name + ' ' + d + ' => ' + (pass ? 'PASS' : 'FAIL')); };
  const H = (kind, label) => hand.push({ t: Date.now() / 1000, kind, label });   // exactly what the hand did, at the moment it did it: the film's top strip draws from this list only
  const centre = (sel) => pg.evaluate(s => { const e = document.querySelector(s); if (!e) return null; const r = e.getBoundingClientRect(); return [r.x + r.width / 2, r.y + r.height / 2, r.x, r.y, r.width, r.height]; }, sel);
  const click = async (x, y, ms, label) => { await R.glide(x, y, ms || 700); await R.hold(150); H('click', label || 'click'); await R.press(); };
  const clickSel = async (sel, ms) => { const r = await centre(sel); await click(r[0], r[1], ms); };
  const waitFor = async (fn, ms) => { const t0 = Date.now(); while (Date.now() - t0 < ms) { if (await fn()) return true; await R.hold(200); } return false; };

  await pg.goto(LIVE + '/', { waitUntil: 'networkidle2', timeout: 180000 }); await sleep(3000);
  await pg.mouse.move(640, 560); R.cur = [640, 560];
  await R.startRec(); await R.mark('gate'); await R.hold(1500);
  const red = await centre('.hot.red'); await click(735, 325, 800); await R.mark('red');
  await waitFor(() => pg.evaluate(() => document.getElementById('portal').classList.contains('ready')), 60000); await R.hold(500); await R.mark('icons');
  await clickSel('#por-gps', 800); await waitFor(() => pg.evaluate(() => !!document.querySelector('#hub .hub-card[data-bld="Terminal"]')), 30000); await R.hold(1500); await R.mark('hub');
  await pg.evaluate(() => document.querySelector('#hub [data-bld="Terminal"]').scrollIntoView({ block: 'center', behavior: 'smooth' })); await R.hold(1200);
  F.hub_card = await pg.evaluate(() => document.querySelector('#hub [data-bld="Terminal"] .mt').textContent); rects.card = (await centre('#hub [data-bld="Terminal"]')).slice(2);
  const created = new Promise(res => br.on('targetcreated', async t => { if (t.type() === 'page' && /viewer\.html/.test(t.url())) res(t); })); await R.mark('card'); await R.hold(600); await clickSel('#hub [data-bld="Terminal"]', 800);
  const tg = await Promise.race([created, sleep(30000).then(() => null)]); if (!tg) throw new Error('no viewer tab'); await R.hold(500); await R.mark('opened'); await R.stopRec();

  // the Viewer tab: same recorder, same clock
  pg = await tg.page(); await pg.setViewport({ width: VW, height: VH, deviceScaleFactor: 1 }); await pg.bringToFront(); R.pg = pg; R.cdp = null;
  pg.on('console', m => { const x = m.text(); R.logs.push(x); if (/^§/.test(x)) R.slog.push(x); }); pg.on('pageerror', e => R.errs.push(String(e).slice(0, 200)));
  { const M = pg.mouse, mv = M.move.bind(M), dn = M.down.bind(M), up = M.up.bind(M); let at = [R.cur[0], R.cur[1]]; const lg = k => R.mouse.push([Date.now() / 1000, Math.round(at[0] * 10) / 10, Math.round(at[1] * 10) / 10, k]);
    M.move = (x, y, o) => { at = [x, y]; lg('m'); return mv(x, y, o); }; M.down = o => { lg('d'); return dn(o); }; M.up = o => { lg('u'); return up(o); }; }
  await R.startRec(); await R.mark('loading');
  const loaded = await pg.waitForFunction(() => /DONE — TerminalMerged/.test(document.body.innerText), { timeout: 600000, polling: 300 }).then(() => true).catch(() => false);
  await R.mark('loaded'); F.status = await pg.evaluate(() => (document.body.innerText.match(/DONE — [^\n]*/) || [''])[0]); await R.hold(4200); await R.mark('status_end');
  const meta = await pg.evaluate(() => APP.db.exec('select count(*) from elements_meta')[0].values[0][0]);
  const dup = R.slog.find(l => /^§DUP_SHELL building=/.test(l)) || ''; F.drawn = await pg.evaluate(() => APP.streamedCount); F.elements = meta; F.duplicates = +((dup.match(/hidden=(\d+)/) || [])[1] || NaN);
  ok('load', loaded && meta - F.duplicates === F.drawn && /48,384 elements/.test(F.status), 'status="' + F.status + '" elements_meta=' + meta + ' streamed=' + F.drawn + ' "' + dup + '" hub_card="' + F.hub_card + '"');

  await pg.mouse.move(800, 400); R.cur = [800, 400];
  await R.mark('f'); H('key', 'F'); R.keys.push({ t: Date.now() / 1000, k: 'k', take: 'main' }); await pg.keyboard.press('f');
  await pg.waitForSelector('#find-mode-ask', { visible: true, timeout: 120000 }); await R.hold(400); await R.mark('panel_up'); await R.hold(1500);
  await R.mark('ask'); await clickSel('#find-mode-ask', 900); await waitFor(() => pg.evaluate(() => document.querySelectorAll('#find-ask-catalog .ask-q').length > 3), 60000); await R.hold(3500); await R.mark('listed');
  const cat = await pg.evaluate(() => [...document.querySelectorAll('#find-ask-catalog .ask-q')].map(e => e.textContent.trim())); ok('list', cat.length >= 5, 'lines=' + cat.length + ' ' + JSON.stringify(cat));
  rects.list = (await centre('#find-ask-catalog')).slice(2);

  const inp = await centre('#find-name');
  async function ask(id, typed, pickRe, holdMs) {
    await R.mark(id + '_go'); await R.glide(inp[0], inp[1], 700); H('click', 'click'); await pg.mouse.click(inp[0], inp[1], { clickCount: 3 }); await R.hold(300);
    await R.mark(id + '_type'); let t = ''; for (const ch of typed) { t += ch; R.keys.push({ t: Date.now() / 1000, k: 'k', take: 'main' }); await pg.keyboard.type(ch); H('type', t); await R.hold(75); }
    await R.mark(id + '_typed');
    const want = await waitFor(() => pg.evaluate(src => [...document.querySelectorAll('#find-ask-catalog .ask-q')].some(e => new RegExp(src).test(e.textContent)), pickRe.source), 60000); await R.hold(1300);
    const lines = await pg.evaluate(() => [...document.querySelectorAll('#find-ask-catalog .ask-q')].map(e => e.textContent.trim()));
    const p = await pg.evaluate(src => { const e = [...document.querySelectorAll('#find-ask-catalog .ask-q')].find(e => new RegExp(src).test(e.textContent)); if (!e) return null; const r = e.getBoundingClientRect(); return [r.x + r.width * 0.55, r.y + r.height / 2, e.textContent.trim()]; }, pickRe.source);
    console.log('§TAKE_LINES ' + id + ' typed="' + typed + '" ' + JSON.stringify(lines)); if (!want || !p) { ok(id, false, 'line not offered'); return; }
    const n0 = await pg.evaluate(() => APP.askAnswers.length); await click(p[0], p[1], 800); const t0 = Date.now(); await R.mark(id + '_run');
    await waitFor(() => pg.evaluate(n => APP.askAnswers.length > n, n0), 600000); const secs = (Date.now() - t0) / 1000; await R.hold(600); await R.mark(id + '_ans');
    const a = await pg.evaluate(() => { const a = APP.askAnswers[APP.askAnswers.length - 1]; return { q: a.question, verdict: a.verdict, summary: a.summary, value: a.value }; });
    // the newest card is below the list's visible part once there are two: scroll to it with the wheel, as a user would
    const vis = () => pg.evaluate(() => { const l = document.getElementById('find-ask-answers'), c = l.lastElementChild, a = l.getBoundingClientRect(), b = c.getBoundingClientRect(); return { off: b.top - a.top, fits: b.top >= a.top - 1 && (b.bottom <= a.bottom + 1 || b.top - a.top < 8), h: b.height, lh: a.height, st: l.scrollTop }; });
    let v = await vis(); const before = v; if (!v.fits) { const L = await centre('#find-ask-answers'); await R.glide(L[0], L[1], 500); await R.mark(id + '_scroll'); H('wheel', 'scroll');
      for (let i = 0; i < 40 && !v.fits; i++) { const st = v.st; await pg.mouse.wheel({ deltaY: Math.max(20, Math.min(120, v.off)) }); await R.hold(140); v = await vis(); if (v.st === st) break; } }
    await R.hold(400); rects[id] = await pg.evaluate(() => { const r = document.getElementById('find-ask-answers').lastElementChild.getBoundingClientRect(); return [r.x, r.y, r.width, r.height]; });
    await R.mark(id + '_card'); await R.hold(holdMs || 5500); await R.mark(id + '_end');
    F.answers[id] = a; ok(id, a.verdict === 'OK', 'engine_s=' + secs.toFixed(1) + ' newest_card_visible_before_scroll=' + before.fits + ' card=' + JSON.stringify(rects[id].map(Math.round)) + ' summary="' + a.summary + '"');
  }
  await ask('cost', 'cost MEP', /cost of materials for MEP/);
  await ask('clash', 'clash ARC MEP', /clashes between ARC and MEP/, 8000);
  await ask('exit', 'exit', /worst-case room/);
  await ask('sched', 'schedule', /schedule for the whole building/);

  const dl = path.join(OUT, 'download'); fs.mkdirSync(dl, { recursive: true });
  const cdp = await br.target().createCDPSession(); await cdp.send('Browser.setDownloadBehavior', { behavior: 'allow', downloadPath: dl, eventsEnabled: true });
  rects.save = (await centre('#find-ask-save')).slice(2); await R.mark('save'); await clickSel('#find-ask-save', 900);
  await waitFor(async () => fs.readdirSync(dl).some(f => /\.xlsx$/.test(f)) && R.slog.some(l => /^§ASK_SAVE/.test(l)), 120000); await R.hold(2500); await R.mark('saved');
  const file = fs.readdirSync(dl).find(f => /\.xlsx$/.test(f)); F.file = file; F.bytes = file ? fs.statSync(path.join(dl, file)).size : 0;
  ok('save', !!file && F.bytes > 10000, '"' + R.slog.find(l => /^§ASK_SAVE/.test(l)) + '" file=' + file + ' bytes=' + F.bytes);
  await R.stopRec();

  // the saved file in the real LibreOffice Calc, on this same virtual display (no real screen: the DISPLAY is xvfb-run's, the DBus session unset)
  console.log('§TAKE_DISPLAY ' + process.env.DISPLAY + ' dbus=' + (process.env.DBUS_SESSION_BUS_ADDRESS || 'unset') + ' wayland=' + (process.env.WAYLAND_DISPLAY || 'unset'));
  const lo = spawn('soffice', ['-env:UserInstallation=file://' + path.join(OUT, 'lo'), '--norestore', '--nologo', path.join(dl, file)], { env: Object.assign({}, process.env, { SAL_USE_VCLPLUGIN: 'gen' }), stdio: 'ignore', detached: true });
  const shot = async () => { const f = 'main_' + String(R.n++).padStart(5, '0') + '.jpg'; execFileSync('import', ['-window', 'root', '-quality', '92', path.join(OUT, 'frames', f)]); R.frames.push({ file: f, ts: Date.now() / 1000 }); };
  const xd = a => execFileSync('xdotool', a).toString();
  let win = ''; for (let i = 0; i < 90 && !win; i++) { await sleep(500); try { win = xd(['search', '--name', file.replace('.xlsx', '')]).trim(); } catch (e) { } } await sleep(8000);
  await shot(); await R.mark('sheet'); await sleep(200); await shot(); await sleep(3500); await shot();
  // the sheet tabs of the window: "2 clash_pair" (position read on a 1600x700 screen)
  const tab = [318, 665]; for (let i = 1; i <= 12; i++) { const x = 900 + (tab[0] - 900) * i / 12, y = 380 + (tab[1] - 380) * i / 12; R.mouse.push([Date.now() / 1000, Math.round(x), Math.round(y), 'm']); await shot(); }
  H('click', 'click'); R.mouse.push([Date.now() / 1000, tab[0], tab[1], 'd']); xd(['mousemove', String(tab[0]), String(tab[1]), 'click', '1']); await sleep(150); R.mouse.push([Date.now() / 1000, tab[0], tab[1], 'u']); await sleep(1500);
  await shot(); await R.mark('tab'); await sleep(3500); await shot(); await R.mark('sheet_end');
  ok('sheet', !!win, 'calc_window=' + win + ' file=' + file);
  try { process.kill(-lo.pid); } catch (e) { }

  const gp = await br.newPage(); const resp = await gp.goto(GUIDE, { waitUntil: 'load', timeout: 120000 }); F.guide_http = resp.status();
  ok('guide', resp.status() === 200 && /Ask — First Steps/.test(await gp.evaluate(() => document.body.innerText.slice(0, 600))), '§FILM_GUIDE url=' + GUIDE + ' http=' + resp.status());
  ok('page_errors', R.errs.length === 0, JSON.stringify(R.errs.slice(0, 5)));
  console.log('§TAKE_OUTSIDE ' + JSON.stringify(R.outside)); console.log('§TAKE_FAILED_REQ ' + JSON.stringify(R.failed.slice(0, 10)));
  fs.writeFileSync(OUT + '/slog.txt', R.slog.join('\n'));
  R.save({ hand, rects, facts: F }); fs.writeFileSync(OUT + '/facts.json', JSON.stringify(F, null, 1));
  console.log('§TAKE_VERDICT ' + (fail ? 'FAIL ' + fail : 'PASS'));
  await br.close();
})().catch(e => { console.log('§TAKE_FAIL ' + e.stack); process.exit(1); });
