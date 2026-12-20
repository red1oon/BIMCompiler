// ⚠ DO NOT REMOVE — film "Revit Reusability CH 0", CH 1 TAKE (bim-compiler prompts/FILM_JEBEL_RVT_TOUR.md FINAL SCRIPT beats 1-6). Read the log after every run; the exit code is not evidence.
// The REAL Viewer (bim-ootb worktree OO, served from disk) in headed Chrome on a private Xvfb screen, SOFTWARE GL only, recorded by x11grab so the REAL file chooser is on the film.
// Path: landing → red pill → Buildings/IFC → Blank Viewer → ⋯ tray → Open Building → the chooser (the path typed key by key) × 3 (architecture; structure and plumbing through the merge dialog)
// → the yellow card → rooms (Find) + saved Mark / Comments → Export ▸ Building (.db) (the native Save As, typed name) → a FRESH page → Open → that .db. Waits are NOT cut here: the marks say where
// the bar was seen / the open finished; compose.py cuts them. Nothing is written into any .rvt. Seconds shown in the film come from this take's § lines (`§RVT_OPEN_CONVERT secs=`, `§SAVE_DONE ms=`, `§DB_REOPEN secs=`).
// usage: OO=<bim-ootb worktree> [FILES=a|b|c] [STOP_AFTER=<n files>] node take_c1.js <out dir>   (run under `env -u DBUS_SESSION_BUS_ADDRESS`)
'use strict';
const fs = require('fs'), path = require('path'), cp = require('child_process');
const L = require('./lib.js'), sleep = L.sleep;
const OUT = process.argv[2], OO = process.env.OO, TAG = 'C1', HOME = process.env.HOME, INST = '/tmp/RevitInstrument';
const FILES = (process.env.FILES || '/tmp/RevitFiles/PJAM - A.rvt|/tmp/RevitFiles/PJAM - S.rvt|/tmp/RevitFiles/PJAM-PL.rvt').split('|'), STOP = +(process.env.STOP_AFTER || FILES.length), SAVE_AS = '/tmp/RevitFiles/PJAM merged.db', SAVE_TYPED = '/tmp/RevitFiles/PJAM merged';   // the picker adds the .db itself: typing the extension gave 'x.db.db' (measured)
const DENY = fs.existsSync(HOME + '/.cache/film_jebel_rvt/deny.txt') ? fs.readFileSync(HOME + '/.cache/film_jebel_rvt/deny.txt', 'utf8').split('\n').filter(Boolean) : [];
fs.mkdirSync(OUT, { recursive: true });
(async () => {
  try { fs.unlinkSync(SAVE_AS); } catch (e) { }
  const AFF = require(path.join(OO, 'common/rvt_affirm.js')).TEXT_HASH;
  const WARM = '<button id=o style="position:fixed;left:50px;top:50px;width:300px;height:80px">open</button><button id=s style="position:fixed;left:50px;top:160px;width:300px;height:80px">save</button><script>o.onclick=async()=>{try{await showOpenFilePicker({multiple:true});console.log("§WARM open ok")}catch(e){console.log("§WARM open "+e.name)}};s.onclick=async()=>{try{const h=await showSaveFilePicker({suggestedName:"warm.db"});const w=await h.createWritable();await w.write("x");await w.close();console.log("§WARM save ok")}catch(e){console.log("§WARM save "+e.name)}}</script>';
  const X = await L.startX(), S = await L.serve(OO, 8397, { '/__warm.html': WARM }), base = 'http://127.0.0.1:' + S.port, udd = path.join(OUT, 'udd'); fs.rmSync(udd, { recursive: true, force: true });
  const br = await L.launch(X, udd), pg = (await br.pages())[0] || await br.newPage(), R = L.rig(pg, OUT, TAG), res = { opens: [] };
  pg.on('request', r => { const u = r.url(); if (!u.startsWith(base) && !/^(data|blob|chrome-extension|chrome|about):/.test(u) && !/^http:\/\/127\.0\.0\.1:47800/.test(u)) R.outside.push(u.slice(0, 160)); });
  await pg.evaluateOnNewDocument(h => { try { localStorage.setItem('bimootb_rvt_affirm_v1', JSON.stringify({ v: 1, textHash: h, at: 'film' })); } catch (e) { } document.addEventListener('click', e => { try { console.log('§TAKE_ACT click target=' + ((e.target && (e.target.id || e.target.className)) + '').slice(0, 40) + ' isTrusted=' + e.isTrusted + ' active=' + navigator.userActivation.isActive); } catch (x) { } }, true); window.open = function (u) { console.log('§TAKE_OPEN_STUB ' + String(u).slice(0, 80)); return null; }; }, AFF);
  R.setX(X);
  // WARM-UP (before the recording): Chrome's file pickers remember the last folder per origin; one pick and one save in the staging folder make the film's dialogs OPEN there (not in the owner's Documents)
  await pg.goto(base + '/__warm.html', { waitUntil: 'domcontentloaded' }); await sleep(800);
  await R.glide(200, 90, 300); await R.press(); await L.chooserPick(R, X, '/tmp/RevitFiles/PJAM-PL.rvt', { label: 'warm_open', dwell: 500 });
  console.log('§TAKE_WARM open_slog=' + JSON.stringify(R.slog.filter(l => /WARM/.test(l)))); await sleep(800); await R.glide(200, 200, 300); await R.press(); await L.chooserPick(R, X, '/tmp/RevitFiles/warm', { label: 'warm_save', dwell: 500, save: true }); await sleep(1500); console.log('§TAKE_WARM save_slog=' + JSON.stringify(R.slog.filter(l => /WARM/.test(l))));
  try { fs.unlinkSync('/tmp/RevitFiles/warm'); } catch (e) { }
  R.marks.length = 0; R.keys.length = 0; R.slog.length = 0;
  let inst = null, rec = L.startRec(X.env, path.join(OUT, 'take_C1.mkv'), 15);
  const wallStart = Date.now() / 1e3; console.log('§TAKE_REC started wall=' + wallStart.toFixed(3));
  const stat = () => pg.evaluate(() => (document.getElementById('status') || {}).innerText || '').catch(() => '');
  const visible = sel => pg.evaluate(s => { const e = document.querySelector(s); if (!e) return false; const r = e.getBoundingClientRect(); const cs = getComputedStyle(e); return r.width > 4 && r.height > 4 && cs.display !== 'none' && cs.visibility !== 'hidden'; }, sel).catch(() => false);
  const waitVisible = async (sel, ms) => { const t0 = Date.now(); while (Date.now() - t0 < (ms || 30e3)) { if (await visible(sel)) return true; await sleep(250); } return false; };
  const idle = async (ms) => { try { await pg.evaluate((lim) => new Promise(res => { let n = 0, last = performance.now(); const t0 = last; (function f() { const t = performance.now(); n = (t - last < 150) ? n + 1 : 0; last = t; if (n >= 6) return res(true); if (t - t0 > lim) return res(false); requestAnimationFrame(f); })(); }), ms || 60e3); } catch (e) { } };   // a picker needs a LIVE user gesture (5 s): wait for a responsive page first
  const ready = () => pg.evaluate(() => { try { return !!window.APP && !!APP.db && APP.streaming === false && APP.db.exec('SELECT COUNT(*) FROM elements_meta')[0].values[0][0] > 0; } catch (e) { return false; } }).catch(() => false);
  const q = (s) => pg.evaluate(s => { try { return window.APP.db.exec(s)[0].values; } catch (e) { return null; } }, s).catch(() => null);
  // progress sampler: the bar's own text + fill and the status line, stamped (the film keeps ONE frame of each bar; these marks say when)
  let sampling = true, lastBar = '';
  (async () => { while (sampling) { try { const b = await pg.evaluate(() => { const e = document.getElementById('rvt-progress'); if (!e || getComputedStyle(e).display === 'none') return null; return { text: (e.querySelector('.rvt-progress-text') || {}).innerText, now: e.getAttribute('aria-valuenow'), r: (r => [r.x | 0, r.y | 0, r.width | 0, r.height | 0])(e.getBoundingClientRect()) }; }).catch(() => null);
    if (b && JSON.stringify(b) !== lastBar) { lastBar = JSON.stringify(b); R.marks.push({ name: 'bar', t: Date.now() / 1e3, take: TAG, state: b }); }
    const st = await stat(); if (/\(\d+%\)/.test(st) && st !== R._lastSt) { R._lastSt = st; R.marks.push({ name: 'stream', t: Date.now() / 1e3, take: TAG, state: { status: st.slice(0, 90) } }); } } catch (e) { } await sleep(700); } })();
  try {
    await pg.goto(base + '/index.html', { waitUntil: 'domcontentloaded', timeout: 120e3 }); await sleep(2500); R.mark('landing');
    // beat 1 (split screen): the instrument, typed key by key (key sounds) and run; the page finds it by itself later
    const cmd = './rvt-vault --rvtio-nonet /tmp/RevitInstrument/rvtio_nonet.sh --rvtmove /tmp/RevitInstrument/move/rvtmove --rvtclone /tmp/RevitInstrument/clone/RvtIO.RootProbe';
    R.mark('term_start'); const tr = await R.termRun(cmd, cmd, { cwd: INST, env: { DOTNET_ROOT: HOME + '/.dotnet' }, until: /§VAULT_LISTEN/, waitMs: 30e3, cps: 15 }); inst = tr.child;
    res.listen = (tr.rec.lines.find(l => /§VAULT_LISTEN/.test(l.text)) || {}).text || null; R.mark('listen', { line: res.listen }); if (!res.listen) throw new Error('the instrument did not listen');
    await sleep(2500);
    // landing → red pill → the matrix → Buildings/IFC (centre) → the Blank Viewer card
    await R.glide(790, 540, 1200); await sleep(400); await R.press(); R.mark('red_pill'); await sleep(8500);
    await R.glide(960, 540, 1100); await sleep(300); await R.press(); R.mark('hub_icon'); await sleep(3000);
    const blank = await pg.evaluate(() => { const c = Array.from(document.querySelectorAll('.hub-card')).find(e => /Blank/.test(e.innerText)); if (!c) return null; const r = c.getBoundingClientRect(); return [r.x + r.width / 2, r.y + r.height / 2]; });
    if (!blank) throw new Error('no Blank card in the hub'); await R.glide(blank[0], blank[1], 900); await sleep(900); R.mark('blank_card'); await R.press();
    await pg.waitForFunction(() => window.APP && typeof window.APP.openModelDb === 'function', { timeout: 120e3 }); await sleep(3500); R.mark('blank_viewer', { status: await stat() });
    // beats 2-3: each file picked in the REAL chooser; the 2nd and 3rd through the merge dialog
    for (let k = 0; k < Math.min(STOP, FILES.length); k++) {
      const f = FILES[k], n = k + 1, mm = R.slog.length, o = { n, name: path.basename(f), mb: Math.round(fs.statSync(f).size / 1048576) };
      if (k === 0) { if (!(await visible('#pill-open'))) { await R.clickEl('#mobile-trigger', 900); await waitVisible('#pill-open', 10e3); await sleep(800); } await R.clickEl('#pill-open', 800); }
      else { await idle(); await R.chord('o'); }   // Ctrl+O = Open Building: the real key (a click on a loaded scene reached the page with its gesture expired)
      R.mark('o' + n + '_open_clicked');
      if (!(await L.chooserPick(R, X, path.basename(f), { label: 'o' + n, title: '^(Open|Select|Warning)', dwell: 3000 }))) throw new Error('no chooser for file ' + n);
      R.mark('o' + n + '_picked', o);
      if (k > 0) { if (!(await waitVisible('#merge-btn', 60e3))) throw new Error('no merge dialog for file ' + n); R.mark('o' + n + '_merge_dialog'); await sleep(3500); await R.clickEl('#merge-btn', 700); R.mark('o' + n + '_merge_clicked'); }
      const conv = await R.waitLine(/§RVT_OPEN_CONVERT|§RVT_OPEN_FAIL/, mm, 1500e3); R.mark('o' + n + '_converted', { line: conv }); o.conv = conv;
      if (k === 0) { for (let i = 0; i < 1200 && !(await ready()); i++) await sleep(500); }
      else { o.merged = await R.waitLine(/§MERGE_DONE|§MERGE_FAIL/, mm, 600e3); await sleep(3000); for (let i = 0; i < 1200 && !(await ready()); i++) await sleep(500); }
      // v2 GATE (the v1 fault: frames shown while placeholder boxes stood for the model): the model is DRAWN = no placeholder box left, nothing queued, not streaming. Read off the page, logged, and the take stops if it is not so.
      let dr = null; for (let i = 0; i < 1200; i++) { dr = await pg.evaluate(() => ({ boxes: (APP._bboxPlaceholders || []).length, queued: (APP._mergePending || []).length, streaming: !!APP.streaming, drawn: Object.keys(APP.guidMap || {}).length + Object.keys(APP._mergedIndex || {}).length })).catch(() => null); if (dr && !dr.boxes && !dr.queued && !dr.streaming) break; await sleep(500); }
      console.log('§TAKE_C1_DRAWN file=' + n + ' ' + JSON.stringify(dr)); if (!dr || dr.boxes || dr.queued || dr.streaming) throw new Error('file ' + n + ' not fully drawn: ' + JSON.stringify(dr));
      const sbl = R.slog.slice(mm).filter(l => /§RVT_STANDIN_BOXES bld=/.test(l) && !/VACUOUS/.test(l)).pop() || ''; o.standin = { n: +((/standins=(\d+)/.exec(sbl) || [])[1] || NaN), left: +((/max_share_left=([\d.]+)%/.exec(sbl) || [])[1] || NaN) };   // v3 §RVT-FILM-V3 F6
      const bxl = R.slog.slice(mm).filter(l => /§GEOM_BOX_SHAPES bld=/.test(l)).pop() || ''; o.box = { elements: +((/elements=(\d+)/.exec(bxl) || [])[1] || NaN), box: +((/box_shaped=(\d+)/.exec(bxl) || [])[1] || NaN), pct: +((/pct=([\d.]+)/.exec(bxl) || [])[1] || NaN), blocky: /BLOCKY/.test(bxl), byClass: ((/byClass\(box\/all\)=(.*?)( BLOCKY|$)/.exec(bxl) || [])[1] || '').trim() };
      console.log('§TAKE_C1_BOX file=' + n + ' ' + JSON.stringify(o.box)); await sleep(2500);
      R.mark('o' + n + '_ready', { elements: (await q('SELECT COUNT(*) FROM elements_meta') || [[0]])[0][0], line: o.merged || null });
      const m = /secs=([\d.]+)/.exec(conv || ''); o.secs = m ? +m[1] : null; o.elements = (await q('SELECT COUNT(*) FROM elements_meta') || [[0]])[0][0]; res.opens.push(o);
      console.log('§TAKE_C1_OPEN ' + n + ' mb=' + o.mb + ' convert_secs=' + o.secs + ' elements=' + o.elements + ' merged=' + (o.merged ? o.merged.replace(/file=\S+/, 'file=…').slice(0, 120) : '-') + ' bar_marks=' + R.marks.filter(x => x.name === 'bar' && x.t >= R.marks.find(y => y.name === 'o' + n + '_picked').t).length);
      if (k === Math.min(STOP, FILES.length) - 1) {   // beat 4: the yellow card (after the last file, as the script has it) (the page's own banner), its rectangle logged for the zoom
        let y = null; for (let t = 0; t < 40 && !y; t++) { y = await pg.evaluate(() => { const c = Array.from(document.querySelectorAll('body *')).filter(x => x.children.length < 4 && /YELLOW/.test(x.innerText || '') && x.getBoundingClientRect().width > 4 && getComputedStyle(x).display !== 'none'); const e = c.sort((a, b) => a.getBoundingClientRect().width * a.getBoundingClientRect().height - b.getBoundingClientRect().width * b.getBoundingClientRect().height)[0]; if (!e) return null; let b = e; for (let i = 0; i < 3 && b.parentElement && b.parentElement.getBoundingClientRect().width < 900 && b.parentElement !== document.body; i++) b = b.parentElement; const r = b.getBoundingClientRect(); return { rect: [r.x | 0, r.y | 0, r.width | 0, r.height | 0], text: e.innerText.slice(0, 400) }; }); if (!y) await sleep(500); }
        res.yellow = y; R.mark('yellow', y); console.log('§TAKE_C1_YELLOW ' + JSON.stringify(y)); await sleep(16000); R.mark('yellow_end');
      }
    }
    res.counts = { elements: (await q('SELECT COUNT(*) FROM elements_meta') || [[0]])[0][0], rooms: (await q('SELECT COUNT(*) FROM ifc_spaces') || [[0]])[0][0], rooms_named: (await q("SELECT COUNT(*) FROM ifc_spaces WHERE COALESCE(long_name,'')<>''") || [[0]])[0][0],
      saved_rows: (await q("SELECT COUNT(*) FROM element_psets WHERE pset LIKE 'RvtSavedPar%'") || [[0]])[0][0], buildings: (await q('SELECT COUNT(DISTINCT building) FROM elements_meta') || [[0]])[0][0] };
    console.log('§TAKE_C1_SCENE ' + JSON.stringify(res.counts)); R.mark('scene', res.counts);
    // beat 5: rooms and saved parameters (Find ▸ Room axis; then one element that carries a saved Mark / Comments)
    await pg.keyboard.press('f'); R.key('r'); await sleep(1800); R.mark('find_open', { vis: await visible('#find-axis-toggle') });
    for (let i = 0; i < 6; i++) { const ax = await pg.evaluate(() => { const b = document.getElementById('find-axis-toggle'); return b ? b.getAttribute('data-axis') : null; }); if (ax === 'room') break; const c = await pg.evaluate(() => { const b = document.getElementById('find-axis-toggle'); if (!b) return null; const r = b.getBoundingClientRect(); return [r.x + r.width / 2, r.y + r.height / 2]; }); if (!c) break; await R.glide(c[0], c[1], 700); await pg.evaluate(() => document.getElementById('find-axis-toggle').dispatchEvent(new PointerEvent('pointerup', { bubbles: true }))); await sleep(900); }
    R.mark('room_axis', { axis: await pg.evaluate(() => (document.getElementById('find-axis-toggle') || { getAttribute() { return null; } }).getAttribute('data-axis')), rows: await pg.evaluate(() => document.querySelectorAll('.find-tree-row').length) }); await sleep(7000); R.mark('room_axis_end');
    await sleep(500);
    // saved Mark / Comments: counted from the scene's own table (the film captions these counts; the Find box does not search them: measured, 'No elements matching')
    res.saved_by_name = {}; for (const r of (await q("SELECT name, COUNT(*) FROM element_psets WHERE pset LIKE 'RvtSavedPar%' GROUP BY 1") || [])) res.saved_by_name[r[0]] = r[1]; console.log('§TAKE_C1_SAVED_BY_NAME ' + JSON.stringify(res.saved_by_name)); R.mark('saved_params', res.saved_by_name);
    if (process.env.EXPLORE) { await pg.screenshot({ path: path.join(OUT, 'explore_find.png') }); }
    // beat 6: Export ▸ Building (.db) (the native Save As, the name typed) → a FRESH page → Open → that .db. The bar of the reopen = the status line's n / N (%) readout.
    if (!process.env.NO_SAVE) {
      await pg.keyboard.press('Escape'); await sleep(500);
      const lost = await pg.evaluate(() => { const e = Array.from(document.querySelectorAll('div,span')).find(x => /3D view lost/.test(x.innerText || '') && x.children.length < 3 && x.getBoundingClientRect().width > 100); if (!e) return false; e.click(); return true; }).catch(() => false); console.log('§TAKE_C1_CTXLOST banner_seen=' + lost); if (lost) { await sleep(5000); for (let i = 0; i < 240 && !(await ready()); i++) await sleep(500); }
      const mmS = R.slog.length; await idle(); await R.chord('s'); R.mark('save_clicked');   // Ctrl+S = Save Building → the native Save As
      if (!(await L.chooserPick(R, X, path.basename(SAVE_TYPED), { label: 'save', title: '^(Save|Select|Warning)', save: true, dwell: 2500 }))) throw new Error('no Save As dialog');
      res.save = await R.waitLine(/§SAVE_DONE/, mmS, 300e3); R.mark('save_done', { line: res.save }); console.log('§TAKE_C1_SAVE ' + (res.save || 'NO §SAVE_DONE').replace(/name=\S+/, 'name=…')); await sleep(5000); R.mark('save_end');
      // a FRESH page: the Blank Viewer again, then Open → the saved file
      await pg.goto(base + '/viewer/viewer.html?blank=1&ghost=1', { waitUntil: 'domcontentloaded', timeout: 120e3 }); await pg.waitForFunction(() => window.APP && typeof window.APP.openModelDb === 'function', { timeout: 120e3 }); await sleep(3500); R.mark('reopen_blank');
      const mmR = R.slog.length; await R.clickEl('#mobile-trigger', 900); await waitVisible('#pill-open', 10e3); await sleep(800); await idle(); await R.clickEl('#pill-open', 800); R.mark('reopen_open_clicked');
      if (!(await L.chooserPick(R, X, path.basename(SAVE_AS), { label: 'reopen', title: '^(Open|Select|Warning)', dwell: 3000 }))) throw new Error('no chooser for the reopen');
      R.mark('reopen_picked'); res.reopen = await R.waitLine(/§DB_REOPEN /, mmR, 1800e3); R.mark('reopen_line', { line: res.reopen });   // v2: the line now fires when EVERY building is drawn (verdict=COMPLETE), not at the first
      if (!/verdict=COMPLETE/.test(res.reopen || '')) throw new Error('the reopen is not COMPLETE: ' + res.reopen);
      for (let i = 0; i < 1200 && !(await ready()); i++) await sleep(500); R.mark('reopen_ready'); await sleep(4000);
      res.after = { elements: (await q('SELECT COUNT(*) FROM elements_meta') || [[0]])[0][0], rooms: (await q('SELECT COUNT(*) FROM ifc_spaces') || [[0]])[0][0], rooms_named: (await q("SELECT COUNT(*) FROM ifc_spaces WHERE COALESCE(long_name,'')<>''") || [[0]])[0][0], saved_rows: (await q("SELECT COUNT(*) FROM element_psets WHERE pset LIKE 'RvtSavedPar%'") || [[0]])[0][0], buildings: (await q('SELECT COUNT(DISTINCT building) FROM elements_meta') || [[0]])[0][0] };
      console.log('§TAKE_C1_REOPEN ' + (res.reopen || 'NO §DB_REOPEN') + ' before=' + JSON.stringify(res.counts) + ' after=' + JSON.stringify(res.after) + ' same=' + (JSON.stringify(res.counts) === JSON.stringify(res.after)) + ' (rooms_named compared too)'); R.mark('reopen_counts', res.after); await sleep(3000);
    }
  } catch (e) { console.log('§TAKE_C1_ERROR ' + (e && e.stack || e)); res.error = String(e && e.message || e); }
  sampling = false;
  R.save({ res, wallStart }); fs.writeFileSync(path.join(OUT, 'slog.txt'), R.slog.join('\n'));
  const priv = R.slog.filter(l => DENY.some(w => l.toLowerCase().includes(w))); console.log('§TAKE_C1_PRIVACY slog_deny_hits=' + priv.length + ' tags=' + Array.from(new Set(priv.map(l => (l.match(/^§[A-Z0-9_]+/) || ['?'])[0]))).join(',') + ' outside=' + R.outside.length + ' errs=' + R.errs.length);
  console.log('§TAKE_C1_RESULT ' + (res.error ? 'FAIL ' + res.error : 'OK') + ' ' + JSON.stringify({ opens: res.opens.map(o => ({ n: o.n, mb: o.mb, secs: o.secs, elements: o.elements })), counts: res.counts }));
  if (process.env.HOLD) await sleep(+process.env.HOLD * 1e3);
  if (inst) { try { process.kill(-inst.pid); } catch (e) { } }
  await rec.stop(); await br.close(); await S.close(); X.stop(); process.exit(0);
})();
