// ⚠ DO NOT REMOVE — FILM "Site work" call 3: pick the building and the clash. READ <out>/sweep_<building>_<profile>.log after every run; exit code is not evidence.
// ISSUE THIS PROVES OR DISPROVES: a clash exists in the building (opened from the LANDING PAGE as a user does: hub card -> viewer) whose "Go there" sentence is level=room WITH a door
//   (door= non-empty), so the film can show "floor · room · door · metres · side". Sweeps EVERY clash of the matrix (every pair's list), asks the page's own describeClashPlace (the function the
//   Go there button calls), reads the §GO_THERE line the page printed for each, and records the pair, the clash row, the deep link (A._buildClashDeepLink) and the full §GO_THERE line.
//   INCONCLUSIVE (never PASS) when the sweep saw 0 clashes or the §GO_THERE count differs from the clashes swept.
// Run: node sweep_clash.js <Clinic|Hospital> <phone|desktop> [outdir]
'use strict';
const C = require('./common.js'), S = require('./serve.js'), { chromium } = require(C.NM + 'playwright');
const BLD = process.argv[2] || 'Clinic', PROF = process.argv[3] || 'desktop', OUT = C.path.resolve(process.argv[4] || C.path.join(C.WORK, 'sweep')); C.fs.mkdirSync(OUT, { recursive: true });
const LOG = []; const say = s => { LOG.push(s); console.log(s); try { C.fs.appendFileSync(C.path.join(OUT, 'sweep_' + BLD + '_' + PROF + '.live'), s + '\n'); } catch (e) {} };
const save = () => C.fs.writeFileSync(C.path.join(OUT, 'sweep_' + BLD + '_' + PROF + '.log'), LOG.join('\n') + '\n');
(async () => {
  const T0 = Date.now();
  if (!(await C.waitFree(say))) { say('§SWEEP ABORT another browser run never ended'); save(); process.exit(2); }
  const srv = await S.start(C.APP, C.BLD, C.PORT, { port: C.OCI_PORT, certDir: C.CERT_DIR, localOf: C.LOCAL_OF }), base = 'http://127.0.0.1:' + C.PORT;
  say('§SWEEP app=' + C.APP + ' head=' + C.gitHead(C.APP) + ' building=' + BLD + ' profile=' + PROF);
  const br = await chromium.launch({ args: C.CHROME_ARGS }), ctx = await br.newContext(Object.assign({ ignoreHTTPSErrors: true }, PROF === 'phone' ? C.PHONE_CTX : C.DESK_CTX));
  const land = await ctx.newPage(); const cons = [];
  await land.goto(base + '/index.html', { waitUntil: 'load' }); await land.waitForTimeout(2500);
  await land.evaluate(() => openHub()); await land.waitForSelector('.hub-card[data-bld="' + BLD + '"]', { timeout: 60000 });
  const [pop] = await Promise.all([ctx.waitForEvent('page', { timeout: 60000 }), land.click('.hub-card[data-bld="' + BLD + '"]')]);
  pop.on('console', m => cons.push(m.text())); pop.on('close', () => say('§SWEEP popup closed')); pop.on('crash', () => say('§SWEEP popup CRASHED')); pop.on('console', m => { if (/§INIT|ERR|error|§BOOT|§DB/i.test(m.text())) say('  [console] ' + m.text().slice(0, 200)); }); pop.on('pageerror', e => say('  [pageerror] ' + String(e.message).slice(0, 200))); pop.setDefaultTimeout(300000);
  say('§SWEEP landing card clicked -> viewer url=' + pop.url().replace(/https:\/\/objectstorage[^/]*\/n\/[^/]*\/b\/[^/]*\/o\//, '<OCI>/'));
  const ready = await C.readyViewer(pop, 300); say('§SWEEP viewer_ready=' + ready); if (!ready) { say('§SWEEP INCONCLUSIVE viewer never ready'); save(); await br.close(); process.exit(1); }
  await pop.waitForTimeout(2000);
  await pop.evaluate(() => window._shortcuts.c());
  for (let i = 0; i < 120 && !(await pop.evaluate(() => !!(APP._clashMatrixDiv && APP._clashMatrixDiv.querySelector('[data-pair]')))); i++) await pop.waitForTimeout(500);
  await pop.waitForTimeout(3000);
  const pairs = await pop.evaluate(() => [...APP._clashMatrixDiv.querySelectorAll('[data-pair]')].map(c => c.getAttribute('data-pair') + ' | ' + c.textContent.replace(/\s+/g, ' ').trim().slice(0, 60)));
  say('§SWEEP matrix shown t=' + Math.round((Date.now() - T0) / 1000) + 's');
  say('§SWEEP matrix pairs=' + pairs.length + ' ' + JSON.stringify(pairs));
  const pkeys = await pop.evaluate(() => [...APP._clashMatrixDiv.querySelectorAll('[data-pair]')].map(c => c.getAttribute('data-pair')));
  const all = [];
  for (const pk of pkeys) {
    if (!(await pop.evaluate(() => !!APP._clashMatrixDiv))) { await pop.evaluate(() => window._shortcuts.c()); await pop.waitForTimeout(3500); }
    await pop.evaluate(k => { APP._clashMatrixDiv.querySelector('[data-pair="' + k + '"]').click(); }, pk);
    for (let i = 0; i < 60; i++) { await pop.waitForTimeout(300); if (await pop.evaluate(() => !!(APP._clashListDiv && APP._clashListDiv.querySelector('[data-clash-idx]')))) break; }
    await pop.waitForTimeout(300);
    const rows = await pop.evaluate(() => (APP._currentClashes || []).map(c => ({ c: c.slice(0, 9), link: APP._buildClashDeepLink(c) })));
    rows.forEach((r, i) => all.push({ pair: pk, idx: i, c: r.c, link: r.link }));
    say('§SWEEP pair ' + pk + ' list_rows=' + rows.length);
    await pop.evaluate(() => APP._dismissClashes(true));
  }
  say('§SWEEP clashes_swept=' + all.length);
  await pop.evaluate(async () => { await APP.lazy('gothere'); await APP.loadNavigate(); await APP.ensureRooms({}); });
  say('§SWEEP gothere module + rooms ready t=' + Math.round((Date.now() - T0) / 1000) + 's');
  const out = [];
  for (const it of all) {
    const n0 = cons.length; const d = await pop.evaluate(async c => { const r = await APP.describeClashPlace(c); return r; }, it.c);
    for (let i = 0; i < 20 && !cons.slice(n0).some(t => /^§GO_THERE level=/.test(t)); i++) await pop.waitForTimeout(100);
    const gl = cons.slice(n0).filter(t => /^§GO_THERE level=/.test(t)).pop() || null;
    out.push(Object.assign({}, it, { desc: d, line: gl })); if (out.length % 10 === 0) say('§SWEEP progress described=' + out.length + '/' + all.length);
  }
  const lv = {}; out.forEach(o => { const l = o.desc ? o.desc.level : 'null'; lv[l] = (lv[l] || 0) + 1; });
  const room = out.filter(o => o.desc && o.desc.level === 'room'), roomDoor = room.filter(o => o.desc.door && String(o.desc.door).trim() !== '' && o.line && /door=\S/.test(o.line));
  say('§SWEEP RESULT building=' + BLD + ' profile=' + PROF + ' clashes_swept=' + out.length + ' by_level=' + JSON.stringify(lv) + ' level_room=' + room.length + ' room_with_door=' + roomDoor.length + ' go_there_lines=' + out.filter(o => o.line).length);
  roomDoor.slice(0, 12).forEach(o => say('§SWEEP CANDIDATE pair=' + o.pair + ' idx=' + o.idx + ' guids=' + o.c.slice(0, 2).join(',') + ' | ' + (o.desc.text || '') + ' | ' + o.line));
  C.fs.writeFileSync(C.path.join(OUT, 'sweep_' + BLD + '_' + PROF + '.json'), JSON.stringify(out, null, 1));
  const verdict = out.length === 0 || out.filter(o => o.line).length !== out.length ? 'INCONCLUSIVE' : 'DONE';
  say('§SWEEP ' + verdict + ' (' + out.length + ' clashes, ' + out.filter(o => o.line).length + ' §GO_THERE lines read)');
  save(); await br.close(); srv.server.close(); process.exit(0);
})().catch(e => { say('§SWEEP_FAIL ' + (e && e.stack || e)); save(); process.exit(1); });
