// ⚠ DO NOT REMOVE — film "Data First BIM Concept", TAKE B (bim-compiler prompts/FILM_DATA_FIRST_BIM.md STORYBOARD v1, beats 6-9).
// The REAL Viewer opens a 1.1 GB team Revit model through a hard link named "Large project model.rvt" (privacy by construction): Open → the licence
// box → the Vault dialog (its own text: the size + the over-limit line) → "Install local instrument" → beside the page, the REAL terminal: ./rvt-vault
// (the instrument 0.4.0 built from this bim-ootb worktree) typed key by key and run → the page finds it by itself → the instrument converts (live
// progress in the status line) → the model → the DB's bytes → Open the SAME file again → the convert-once cache (by=instrument) → the model back.
// usage: FILE=<'Large project model.rvt'> VAULT=<rvt-vault binary> OO=<bim-ootb worktree> node take_b.js <out dir>   Read the log; the exit code is not evidence.
'use strict';
const fs = require('fs'), path = require('path');
const C = require('./take_common.js');
const INST = process.env.VAULT_DIR; let inst = null, progWatch = null, lastProg = '';
const OUT = process.argv[2], OO = process.env.OO || '/tmp/wt-film-datafirst', FILE = process.env.FILE, TAG = 'B';
const DENY = fs.readFileSync(path.join(process.env.HOME, '.cache/film_data_first/deny.txt'), 'utf8').split('\n').filter(Boolean);
const ROOM_OK = /^(BILIK|PEJABAT|RUANG|STOR|BENGKEL|SETOR)\b/;   // generic function names only (the brief: rooms whose names are generic)
(async () => {
  if (!FILE || !fs.existsSync(FILE) || path.basename(FILE) !== 'Large project model.rvt') { console.log('§TAKE_B_RESULT INCONCLUSIVE FILE must be a copy named "Project model.rvt"'); process.exit(2); }
  const S = await C.serve(OO, 0), base = 'http://127.0.0.1:' + S.port;
  const br = await C.launch({ udd: path.join(OUT, 'udd') }); const R = await C.rig(br, base, OUT, TAG), pg = R.pg;
  const res = { file_bytes: fs.statSync(FILE).size };
  let navs = 0; pg.on('framenavigated', f => { if (f === pg.mainFrame()) navs++; });
  // a watcher answers the Merge / New modal as a user would (a building is open): New, after a beat so it is seen
  let watchOn = true, merges = 0; const pauses = [];   // [seen, clicked] of every Merge / New prompt: the user's think time, not the machine's
  const watch = (async () => { while (watchOn) { try { const r = await pg.evaluate(() => { const b = document.getElementById('merge-new-btn'); if (!b || !b.offsetParent) return null; const q = b.getBoundingClientRect(); return [q.x + q.width / 2, q.y + q.height / 2]; }); if (r) { const seen = Date.now() / 1e3; await R.hold(1500); await R.glide(r[0], r[1], 500); await R.press(); merges++; await R.mark('merge_new_' + merges, { seen, wait_s: +(Date.now() / 1e3 - seen).toFixed(2) }); pauses.push([seen, Date.now() / 1e3]); await C.sleep(2500); } } catch (e) { } await C.sleep(400); } })();
  // loaded = the page holds a DB whose elements are not the boot building's (its project_name differs) and streaming has ended
  let bootName = null;
  const loaded = async (mm) => { for (let i = 0; i < 900; i++) { const ok = await pg.evaluate((b) => { try { const n = window.APP.dbQuery("SELECT value FROM project_metadata WHERE key='project_name'")[0][0]; return !!(window.APP.db && window.APP.streaming === false && n !== b && window.APP.dbQuery('SELECT COUNT(*) FROM elements_meta')[0][0] > 0); } catch (e) { return false; } }, bootName).catch(() => false); if (ok) return true; await R.hold(400); } return false; };
  const nameIsCopy = () => pg.evaluate(() => { try { return window.APP.dbQuery("SELECT value FROM project_metadata WHERE key='project_name'")[0][0] === 'Large project model'; } catch (e) { return null; } }).catch(() => null);
  const restartRec = async () => { await R.stopRec().catch(() => { }); await C.sleep(300); await R.startRec(); };
  // one open: the user's Open (APP.openModelDb = the toolbar Open's own call) → the file chooser given the copy; returns page-clock seconds pick → model
  const openOnce = async (label) => {
    const mm = R.slog.length, nav0 = navs;
    const [fc] = await Promise.all([pg.waitForFileChooser({ timeout: 30e3 }), pg.evaluate(() => window.APP.openModelDb())]);
    await fc.accept([FILE]); const t0 = Date.now(); await R.mark(label + '_picked', { mb: Math.round(res.file_bytes / 1048576) }); await R.mark(label + '_answer');
    // the licence box (a fresh profile shows it once)
    for (let i = 0; i < 40; i++) { const b = await pg.evaluate(() => { const y = document.getElementById('rvt-affirm-yes'); if (!y) return null; const r = y.getBoundingClientRect(); return [r.x + r.width / 2, r.y + r.height / 2]; }).catch(() => null);
      if (b) { await R.mark(label + '_affirm_box', { text: await pg.evaluate(() => document.getElementById('rvt-affirm').innerText) }); await R.hold(7000); await R.glide(b[0], b[1], 900); await R.hold(300); await R.press(); await R.mark(label + '_affirmed'); break; }
      if (R.slog.slice(mm).some(l => /§RVT_AFFIRM state=already/.test(l))) break; await R.hold(250); }
    if (label === 'first') {
      for (let i = 0; i < 80 && !(await pg.evaluate(() => !!document.getElementById('vault-dialog')).catch(() => false)); i++) await R.hold(250);
      const dl = await pg.evaluate(() => { const d = document.getElementById('vault-dialog'); return d ? d.innerText : null; }).catch(() => null);
      res.dialog = dl; await R.mark('dialog', { text: dl }); await R.hold(7000);
      const ib = await pg.evaluate(() => { const b = document.getElementById('vault-install'); if (!b) return null; const r = b.getBoundingClientRect(); return [r.x + r.width / 2, r.y + r.height / 2]; });
      if (!ib) throw new Error('no Install button in the Vault dialog');
      await R.glide(ib[0], ib[1], 900); await R.hold(300); await R.press(); await R.mark('install_clicked'); await R.hold(3500);
      await R.mark('term_start');
      const r4 = await R.termRun('./rvt-vault', './rvt-vault', { cwd: INST, background: true, until: /§VAULT_LISTEN/, waitMs: 30e3 }); inst = r4.child;
      res.popups = await pg.evaluate(() => window.__popups).catch(() => null); res.listen = (r4.rec.lines.find(l => /§VAULT_LISTEN/.test(l.text)) || {}).text || null; await R.mark('listen', { line: res.listen });
      const found = await R.waitLine(/§VAULT_PANEL helper_found/, mm, 30e3); res.helper_found = found; await R.mark('helper_found', { line: found }); await R.mark(label + '_answer');   // from here the page carries on by itself
      // the live progress the status line shows while the instrument reads (sampled, for the time-lapse label)
      progWatch = setInterval(async () => { try { const t = await pg.evaluate(() => (document.getElementById('status') || {}).innerText || ''); if (t && t !== lastProg) { lastProg = t; R.marks.push({ name: 'progress', t: Date.now() / 1e3, take: TAG, state: { status: t.slice(0, 160) } }); } } catch (e) { } }, 1000);
    }
    const conv = await R.waitLine(/§RVT_OPEN_CONVERT|§RVT_OPEN_FAIL/, mm, 1500e3);
    if (progWatch) { clearInterval(progWatch); progWatch = null; } await R.mark(label + '_converted', { line: conv });
    // the page reloads at ?db=… : the screencast restarts on the new document
    for (let i = 0; i < 300 && navs === nav0; i++) await R.hold(200);
    console.log('§TAKE_B_RELOAD ' + label + ' navigated=' + (navs > nav0));
    await R.hold(1500); await restartRec(); await R.mark(label + '_rec_restart');
    const ok = await loaded(mm); const tEnd = Date.now() / 1e3, secs = tEnd - t0 / 1e3;
    const ans = R.marks.slice().reverse().find(m => m.name === label + '_answer'); const tA = ans ? ans.t : t0 / 1e3;
    const wait = pauses.filter(p => p[0] >= tA && p[1] <= tEnd).reduce((a, p) => a + (p[1] - p[0]), 0), machine = tEnd - tA - wait;
    console.log('§TAKE_B_TIME ' + label + ' from=' + (ans ? label + '_answer' : 'picked') + ' to=model wall_s=' + (tEnd - tA).toFixed(1) + ' prompt_wait_s=' + wait.toFixed(1) + ' machine_s=' + machine.toFixed(1));
    const n = await pg.evaluate(() => { try { const q = s => window.APP.dbQuery(s)[0][0]; return { elements: q('SELECT COUNT(*) FROM elements_meta'), spaces: q('SELECT COUNT(*) FROM ifc_spaces'), outlines: q('SELECT COUNT(*) FROM ifc_spaces WHERE outline_json IS NOT NULL'), status: (document.getElementById('status') || {}).innerText }; } catch (e) { return { err: e.message }; } }).catch(e => ({ err: e.message }));
    n.name_is_copy = await nameIsCopy();
    console.log('§TAKE_B_OPEN ' + label + ' name_is_copy=' + n.name_is_copy + ' loaded=' + ok + ' secs=' + secs.toFixed(1) + ' elements=' + n.elements + ' spaces=' + n.spaces + ' outlines=' + n.outlines + ' convert="' + (conv || '').replace(/ name=[^ ]*/g, '').slice(0, 220) + '"');
    await R.mark(label + '_model_loaded', { secs, machine, n, convert: conv });
    await R.hold(3000); await R.mark(label + '_default_view');
    await pg.evaluate(() => window.APP.loadNavigate && window.APP.loadNavigate()).catch(() => { }); await R.hold(1200);
    const cam0 = await pg.evaluate(() => window.APP.camera.position.toArray()).catch(() => null);
    const shell = await pg.evaluate(() => { try { const g = window.APP.dbQuery("SELECT guid FROM elements_meta WHERE ifc_class IN ('IfcWall','IfcWallStandardCase','IfcCurtainWall','IfcWindow','IfcDoor','IfcSlab','IfcRoof','IfcColumn','IfcStair')").map(r => r[0]); window.APP.focusElement(g, { item: false, frame: true }); return g.length; } catch (e) { return 'ERR ' + e.message; } }).catch(e => 'ERR ' + e.message);
    await R.hold(3000); const cam1 = await pg.evaluate(() => window.APP.camera.position.toArray()).catch(() => null);
    const moved = cam0 && cam1 ? +Math.hypot(cam0[0] - cam1[0], cam0[1] - cam1[1], cam0[2] - cam1[2]).toFixed(2) : null;
    console.log('§TAKE_B_FRAME ' + label + ' shell_elements=' + shell + ' camera_moved_m=' + moved + ' (focusElement group frame = Find\'s group zoom)'); await R.mark(label + '_framed', { shell, moved });
    return { ok, secs, machine, wait, n, conv, cache: R.slog.slice(mm).find(l => /§RVT_CACHE (hit|miss)/.test(l)) || null };
  };
  try {
    // Install opens the instrument's releases page in a NEW TAB (rvt_open.js); in a headless take that tab comes to the front and the recorded page stops painting
    // (take B v1/v2: frames stopped right after the click). The page's own call is kept and logged (§TAKE_POPUP), not followed: the instrument here is the local build.
    await pg.evaluateOnNewDocument(() => { try { delete window.showOpenFilePicker; } catch (e) { } window.__popups = []; window.open = function (u) { window.__popups.push(String(u)); console.log('§TAKE_POPUP ' + u); return null; }; });
    await pg.goto(base + '/viewer/viewer.html', { waitUntil: 'domcontentloaded', timeout: 120e3 });
    await pg.waitForFunction(() => window.APP && typeof window.APP.openModelDb === 'function', { timeout: 120e3 });
    await pg.waitForFunction(() => { try { return !!window.APP.db && window.APP.streaming === false; } catch (e) { return false; } }, { timeout: 180e3 }).catch(() => { });
    bootName = await pg.evaluate(() => { try { return window.APP.dbQuery("SELECT value FROM project_metadata WHERE key='project_name'")[0][0]; } catch (e) { return null; } }).catch(() => null);
    await R.startRec(); await R.hold(3000); await R.mark('boot');
    res.first = await openOnce('first');
    await R.hold(5000); await R.mark('first_hold_end');
    res.db_bytes = await pg.evaluate(() => { try { return window.APP.db.export().length; } catch (e) { return null; } }).catch(() => null);
    console.log('§TAKE_B_DB bytes=' + res.db_bytes);
    // the SAME file again: converted once, it comes back from the kept reader output
    res.again = await openOnce('again');
    await R.hold(5000); await R.mark('again_hold_end');
  } catch (e) { console.log('§TAKE_B_ERROR ' + (e && e.message)); res.error = String(e && e.message); }
  watchOn = false; await watch.catch(() => { });
  if (inst) { try { process.kill(-inst.pid); } catch (e) { try { inst.kill(); } catch (e2) { } } }
  await R.stopRec();
  const privL = R.slog.filter(l => DENY.some(w => l.toLowerCase().includes(w))), priv = privL.length;
  const privTags = Array.from(new Set(privL.map(l => (l.match(/^§[A-Z0-9_]+/) || ['?'])[0])));
  R.save({ res, slog: R.slog.filter(l => /§(RVT_|VAULT_|ROOM_MARK|IMPORT_SPACES|TAKE)/.test(l)).map(l => l.replace(/guid=\S+/g, 'guid=…')).slice(0, 300), errs: R.errs.slice(0, 20), outside: R.outside.slice(0, 20), deny_hits_in_slog: priv });
  R.slog.filter(l => /§(RVT_OPEN_CONVERT|RVT_CACHE|RVT_AFFIRM|IMPORT_SPACES_DB|ROOM_MARK)/.test(l)).forEach(l => console.log('  page: ' + l.replace(/guid=\S+/g, 'guid=…').replace(/ name=.*?( bytes=|$)/, ' name=<copy>$1').slice(0, 260)));
  console.log('§TAKE_B_PRIVACY slog_deny_hits=' + priv + ' tags=' + privTags.join(',') + ' outside=' + R.outside.length);
  console.log('§TAKE_B_RESULT ' + (res.error ? 'FAIL ' + res.error : 'OK') + ' ' + JSON.stringify({ first: res.first && { ok: res.first.ok, secs: res.first.secs, n: res.first.n, cache: res.first.cache }, again: res.again && { ok: res.again.ok, secs: res.again.secs, cache: res.again.cache }, dialog: res.dialog, listen: res.listen, helper_found: !!res.helper_found, db_bytes: res.db_bytes }).slice(0, 1200));
  await br.close(); await S.close(); process.exit(0);
})();
