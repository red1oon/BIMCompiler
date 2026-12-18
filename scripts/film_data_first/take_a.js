// ⚠ DO NOT REMOVE — film "Data First BIM Concept", TAKE A (bim-compiler prompts/FILM_DATA_FIRST_BIM.md STORYBOARD v1, beats 1-5).
// The REAL Viewer (bim-ootb origin/main worktree OO, served from disk) opens the team's 64 MB Revit model through a COPY named "Project model.rvt"
// (privacy by construction: every name line the page prints carries only that name): Open → the licence box → "I affirm" → the tab reads it →
// the model → Find → Room axis → one generic room tapped → its real outline → Open the SAME file again → the convert-once cache → the model back.
// Every number the film uses is a § line of the page or a value read off the page (APP.dbQuery) — never typed here. Counts only in this log.
// usage: FILE=<path to 'Project model.rvt'> OO=<bim-ootb worktree> node take_a.js <out dir>     Read the log after every run; the exit code is not evidence.
'use strict';
const fs = require('fs'), path = require('path');
const C = require('./take_common.js');
const OUT = process.argv[2], OO = process.env.OO || '/tmp/wt-film-datafirst', FILE = process.env.FILE, TAG = 'A';
const DENY = fs.readFileSync(path.join(process.env.HOME, '.cache/film_data_first/deny.txt'), 'utf8').split('\n').filter(Boolean);
const ROOM_OK = /^(BILIK|PEJABAT|RUANG|STOR|BENGKEL|SETOR)\b/;   // generic function names only (the brief: rooms whose names are generic)
(async () => {
  if (!FILE || !fs.existsSync(FILE) || path.basename(FILE) !== 'Project model.rvt') { console.log('§TAKE_A_RESULT INCONCLUSIVE FILE must be a copy named "Project model.rvt"'); process.exit(2); }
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
  const nameIsCopy = () => pg.evaluate(() => { try { return window.APP.dbQuery("SELECT value FROM project_metadata WHERE key='project_name'")[0][0] === 'Project model'; } catch (e) { return null; } }).catch(() => null);
  const restartRec = async () => { await R.stopRec().catch(() => { }); await C.sleep(300); await R.startRec(); };
  // one open: the user's Open (APP.openModelDb = the toolbar Open's own call) → the file chooser given the copy; returns page-clock seconds pick → model
  const openOnce = async (label) => {
    const mm = R.slog.length, nav0 = navs;
    const [fc] = await Promise.all([pg.waitForFileChooser({ timeout: 30e3 }), pg.evaluate(() => window.APP.openModelDb())]);
    await fc.accept([FILE]); const t0 = Date.now(); await R.mark(label + '_picked', { mb: Math.round(res.file_bytes / 1048576) }); await R.mark(label + '_answer');
    // the licence box (a fresh profile shows it once)
    for (let i = 0; i < 40; i++) { const b = await pg.evaluate(() => { const y = document.getElementById('rvt-affirm-yes'); if (!y) return null; const r = y.getBoundingClientRect(); return [r.x + r.width / 2, r.y + r.height / 2]; }).catch(() => null);
      if (b) { await R.mark(label + '_affirm_box', { text: await pg.evaluate(() => document.getElementById('rvt-affirm').innerText) }); await R.hold(7000); await R.glide(b[0], b[1], 900); await R.hold(300); await R.press(); await R.mark(label + '_affirmed'); await R.mark(label + '_answer'); break; }
      if (R.slog.slice(mm).some(l => /§RVT_AFFIRM state=already/.test(l))) break; await R.hold(250); }
    const conv = await R.waitLine(/§RVT_OPEN_CONVERT|§RVT_OPEN_FAIL/, mm, 900e3); await R.mark(label + '_converted', { line: conv });
    // the page reloads at ?db=… : the screencast restarts on the new document
    for (let i = 0; i < 300 && navs === nav0; i++) await R.hold(200);
    console.log('§TAKE_A_RELOAD ' + label + ' navigated=' + (navs > nav0));
    await R.hold(1500); await restartRec(); await R.mark(label + '_rec_restart');
    const ok = await loaded(mm); const tEnd = Date.now() / 1e3, secs = tEnd - t0 / 1e3;
    const ans = R.marks.slice().reverse().find(m => m.name === label + '_answer'); const tA = ans ? ans.t : t0 / 1e3;
    const wait = pauses.filter(p => p[0] >= tA && p[1] <= tEnd).reduce((a, p) => a + (p[1] - p[0]), 0), machine = tEnd - tA - wait;
    console.log('§TAKE_A_TIME ' + label + ' from=' + (ans ? label + '_answer' : 'picked') + ' to=model wall_s=' + (tEnd - tA).toFixed(1) + ' prompt_wait_s=' + wait.toFixed(1) + ' machine_s=' + machine.toFixed(1));
    const n = await pg.evaluate(() => { try { const q = s => window.APP.dbQuery(s)[0][0]; return { elements: q('SELECT COUNT(*) FROM elements_meta'), spaces: q('SELECT COUNT(*) FROM ifc_spaces'), outlines: q('SELECT COUNT(*) FROM ifc_spaces WHERE outline_json IS NOT NULL'), status: (document.getElementById('status') || {}).innerText }; } catch (e) { return { err: e.message }; } }).catch(e => ({ err: e.message }));
    n.name_is_copy = await nameIsCopy();
    console.log('§TAKE_A_OPEN ' + label + ' name_is_copy=' + n.name_is_copy + ' loaded=' + ok + ' secs=' + secs.toFixed(1) + ' elements=' + n.elements + ' spaces=' + n.spaces + ' outlines=' + n.outlines + ' convert="' + (conv || '').replace(/ name=[^ ]*/g, '').slice(0, 220) + '"');
    await R.mark(label + '_model_loaded', { secs, machine, n, convert: conv });
    return { ok, secs, machine, wait, n, conv, cache: R.slog.slice(mm).find(l => /§RVT_CACHE (hit|miss)/.test(l)) || null };
  };
  try {
    await pg.evaluateOnNewDocument(() => { try { delete window.showOpenFilePicker; } catch (e) { } });
    await pg.goto(base + '/viewer/viewer.html', { waitUntil: 'domcontentloaded', timeout: 120e3 });
    await pg.waitForFunction(() => window.APP && typeof window.APP.openModelDb === 'function', { timeout: 120e3 });
    await pg.waitForFunction(() => { try { return !!window.APP.db && window.APP.streaming === false; } catch (e) { return false; } }, { timeout: 180e3 }).catch(() => { });
    bootName = await pg.evaluate(() => { try { return window.APP.dbQuery("SELECT value FROM project_metadata WHERE key='project_name'")[0][0]; } catch (e) { return null; } }).catch(() => null);
    await R.startRec(); await R.hold(3000); await R.mark('boot');
    res.first = await openOnce('first');
    await R.hold(5000); await R.mark('first_hold_end');
    // the room: Find → Room axis → a generic room with a non-rectangular outline (picked from the file's own list, never voiced)
    const pick = await pg.evaluate((reSrc) => { const re = new RegExp(reSrc), RO = window.RoomOutline; if (!RO) return { err: 'no RoomOutline' };
      const rows = window.APP.dbQuery('SELECT guid, name, long_name, size_x*size_y, outline_json FROM ifc_spaces WHERE outline_json IS NOT NULL');   // box area = size_x*size_y (W-ROOM-OUTLINE R2)
      const c = rows.map(r => { const a = RO.area(r[4]); return { guid: r[0], name: r[1], long: r[2], box: r[3], a, ratio: a && r[3] ? a / r[3] : null }; })
        .filter(r => re.test(r.long || '') && r.ratio && r.ratio < 0.97 && r.box > 15).sort((a, b) => b.box - a.box);
      return { n: rows.length, cands: c.length, room: c[0] || null }; }, ROOM_OK.source).catch(e => ({ err: e.message }));
    const denyHit = pick.room ? DENY.filter(w => ((pick.room.long || '') + ' ' + (pick.room.name || '')).toLowerCase().includes(w)) : [];
    console.log('§TAKE_A_ROOM_PICK outlined=' + pick.n + ' candidates=' + pick.cands + ' ratio=' + (pick.room && pick.room.ratio ? pick.room.ratio.toFixed(3) : 'none') + ' deny_hits=' + denyHit.length + (pick.err ? ' err=' + pick.err : ''));
    if (pick.room && !denyHit.length) {
      await pg.evaluate(() => window.APP.openFindPanel && window.APP.openFindPanel()); await R.hold(1500);
      for (let i = 0; i < 6; i++) { const ax = await pg.evaluate(() => { const b = document.getElementById('find-axis-toggle'); return b ? b.getAttribute('data-axis') : null; }); if (ax === 'room') break;
        const p = await pg.evaluate(() => { const b = document.getElementById('find-axis-toggle'); if (!b) return null; const r = b.getBoundingClientRect(); return [r.x + r.width / 2, r.y + r.height / 2]; }); if (!p) break;
        await R.glide(p[0], p[1], 500); await pg.evaluate(() => document.getElementById('find-axis-toggle').dispatchEvent(new PointerEvent('pointerup', { bubbles: true }))); await R.hold(700); }
      const axis = await pg.evaluate(() => { const b = document.getElementById('find-axis-toggle'); return b ? b.getAttribute('data-axis') : null; });
      await R.mark('room_axis', { axis }); await R.hold(3000);
      const mm = R.slog.length;
      // the leaf whose label is the room: its group opened first if it is folded (as a user taps the group)
      const tap = async () => pg.evaluate((names) => { const rows = Array.from(document.querySelectorAll('.find-tree-row:not([data-find-parent])')); const leaf = rows.find(l => names.some(n => n && l.textContent.trim().indexOf(n) >= 0));
        if (!leaf) return { hit: false, leaves: rows.length };
        if (!leaf.offsetParent) { const cont = leaf.closest('div') && leaf.parentElement; const grp = cont && cont.previousElementSibling; if (grp && grp.hasAttribute('data-find-parent')) { grp.children[0] && grp.children[0].dispatchEvent(new PointerEvent('pointerup', { bubbles: false })); return { hit: false, opened: true }; } }
        leaf.scrollIntoView({ block: 'center' }); const r = leaf.getBoundingClientRect(); return { hit: true, xy: [r.x + Math.min(120, r.width / 2), r.y + r.height / 2] }; }, [pick.room.long, pick.room.name]);
      let t = await tap(); if (!t.hit && t.opened) { await R.hold(800); t = await tap(); }
      if (t.hit) { await R.glide(t.xy[0], t.xy[1], 800); await R.hold(400);
        await pg.evaluate((names) => { const rows = Array.from(document.querySelectorAll('.find-tree-row:not([data-find-parent])')); const leaf = rows.find(l => names.some(n => n && l.textContent.trim().indexOf(n) >= 0)); (leaf.children[1] || leaf).dispatchEvent(new PointerEvent('pointerup', { bubbles: false })); }, [pick.room.long, pick.room.name]);
        const mk = await R.waitLine(/§ROOM_MARK /, mm, 20e3); res.room_mark = mk ? mk.replace(/guid=\S+/, 'guid=…') : null;
        await R.mark('room_tapped', { mark: res.room_mark }); await R.hold(9000); await R.mark('room_hold_end');
      } else { console.log('§TAKE_A_ROOM_TAP miss ' + JSON.stringify(t)); res.room_mark = null; }
      res.room = { ratio: +pick.room.ratio.toFixed(3), axis };
      await pg.keyboard.press('Escape').catch(() => { }); await R.hold(1500);
    }
    res.db_bytes = await pg.evaluate(() => { try { return window.APP.db.export().length; } catch (e) { return null; } }).catch(() => null);
    console.log('§TAKE_A_DB bytes=' + res.db_bytes);
    // the SAME file again: converted once, it comes back from the kept reader output
    res.again = await openOnce('again');
    await R.hold(5000); await R.mark('again_hold_end');
  } catch (e) { console.log('§TAKE_A_ERROR ' + (e && e.message)); res.error = String(e && e.message); }
  watchOn = false; await watch.catch(() => { });
  await R.stopRec();
  const privL = R.slog.filter(l => DENY.some(w => l.toLowerCase().includes(w))), priv = privL.length;
  const privTags = Array.from(new Set(privL.map(l => (l.match(/^§[A-Z0-9_]+/) || ['?'])[0])));
  R.save({ res, slog: R.slog.filter(l => /§(RVT_|VAULT_|ROOM_MARK|IMPORT_SPACES|TAKE)/.test(l)).map(l => l.replace(/guid=\S+/g, 'guid=…')).slice(0, 300), errs: R.errs.slice(0, 20), outside: R.outside.slice(0, 20), deny_hits_in_slog: priv });
  R.slog.filter(l => /§(RVT_OPEN_CONVERT|RVT_CACHE|RVT_AFFIRM|IMPORT_SPACES_DB|ROOM_MARK)/.test(l)).forEach(l => console.log('  page: ' + l.replace(/guid=\S+/g, 'guid=…').replace(/ name=.*?( bytes=|$)/, ' name=<copy>$1').slice(0, 260)));
  console.log('§TAKE_A_PRIVACY slog_deny_hits=' + priv + ' tags=' + privTags.join(',') + ' outside=' + R.outside.length);
  console.log('§TAKE_A_RESULT ' + (res.error ? 'FAIL ' + res.error : 'OK') + ' ' + JSON.stringify({ first: res.first && { ok: res.first.ok, secs: res.first.secs, n: res.first.n, cache: res.first.cache }, again: res.again && { ok: res.again.ok, secs: res.again.secs, cache: res.again.cache }, room: res.room, room_mark: res.room_mark, db_bytes: res.db_bytes }).slice(0, 1200));
  await br.close(); await S.close(); process.exit(0);
})();
