// ⚠ DO NOT REMOVE — film "Revit — The Long March" PART VIII "Redemption", TAKE A = chapter 1 "Revit open" with its first step "install locally"
// (prompts/FILM_REVIT_LONG_MARCH.md PART VIII STORYBOARD v1, beats 3-5). The REAL Viewer (bim-ootb origin/main worktree OO, served from disk, no flag) opens Jebel's
// 1.1 GB architecture model → the Vault dialog → "Install local instrument" → beside it, the REAL terminal: the pre-release rvt-vault-v0.2.0-rc.2 is downloaded from
// the bim-ootb releases, its SHA-256 checked, unpacked and run → the page finds it by itself → the instrument converts → the building on screen.
// Private: JEBEL_A (the file's path) is given by env and never printed; the terminal shows only "$JEBEL" never the folder. No georef / site panel is opened.
// usage: JEBEL_A=<path to PJAM - A.rvt> OO=<bim-ootb worktree> node take_a.js <out dir>     Read the log after every run; the exit code is not evidence.
'use strict';
const fs = require('fs'), path = require('path');
const C = require('./take_common.js');
const OUT = process.argv[2], OO = process.env.OO || '/tmp/wt-film-p8', FILE = process.env.JEBEL_A, TAG = 'A';
const INST = path.join(OUT, 'install'), REL = 'rvt-vault-v0.2.0-rc.2';
(async () => {
  if (!FILE || !fs.existsSync(FILE)) { console.log('§TAKE_A_RESULT INCONCLUSIVE no JEBEL_A'); process.exit(2); }
  fs.rmSync(INST, { recursive: true, force: true }); fs.mkdirSync(INST, { recursive: true });
  const S = await C.serve(OO, 0), base = 'http://127.0.0.1:' + S.port;
  const br = await C.launch({ udd: path.join(OUT, 'udd') }); const R = await C.rig(br, base, OUT, TAG), pg = R.pg;
  let inst = null; const res = { file_mb: Math.round(fs.statSync(FILE).size / 1e6) };
  try {
    await pg.evaluateOnNewDocument(() => { try { delete window.showOpenFilePicker; } catch (e) { } window.__popups = []; const o = window.open; window.open = function (u) { window.__popups.push(String(u)); console.log('§TAKE_POPUP ' + u); return null; }; });
    await pg.goto(base + '/viewer/viewer.html', { waitUntil: 'domcontentloaded', timeout: 120e3 });
    await pg.waitForFunction(() => window.APP && typeof window.APP.openModelDb === 'function', { timeout: 120e3 });
    await R.startRec(); await R.hold(2500); await R.mark('boot');
    // Open: the user's Open (APP.openModelDb = the toolbar Open's own call) → the OS file picker (here: the file chooser, given the file)
    const [fc] = await Promise.all([pg.waitForFileChooser({ timeout: 30e3 }), pg.evaluate(() => window.APP.openModelDb())]);
    await fc.accept([FILE]); await R.mark('picked', { name: path.basename(FILE), mb: res.file_mb });
    // a merge/new modal may come first (a building already open): answer "new" as a user would
    for (let i = 0; i < 40; i++) { const st = await pg.evaluate(() => ({ dlg: !!document.getElementById('vault-dialog'), merge: !!(document.getElementById('merge-new-btn') && document.getElementById('merge-new-btn').offsetParent) })); if (st.merge) { await pg.click('#merge-new-btn'); console.log('§TAKE_MODAL new'); } if (st.dlg) break; await R.hold(250); }
    const dl = await pg.evaluate(() => { const d = document.getElementById('vault-dialog'); return d ? d.innerText : null; });
    await R.mark('dialog', { text: dl }); await R.hold(5500);
    const ib = await pg.evaluate(() => { const b = document.getElementById('vault-install'); if (!b) return null; const r = b.getBoundingClientRect(); return [r.x + r.width / 2, r.y + r.height / 2]; });
    if (!ib) throw new Error('no Install button in the Vault dialog');
    await R.glide(ib[0], ib[1], 900); await R.hold(300); await R.press(); await R.mark('install_clicked'); await R.hold(3500);
    // the REAL terminal beside the page
    await R.mark('term_start');
    await R.termRun(`gh release download ${REL} -R red1oon/bim-ootb -p '*linux-x64.tar.gz' -p SHA256SUMS`, `gh release download ${REL} -R red1oon/bim-ootb -p '*linux-x64.tar.gz' -p SHA256SUMS`, { cwd: INST });
    await R.termRun('sha256sum -c --ignore-missing SHA256SUMS', 'sha256sum -c --ignore-missing SHA256SUMS', { cwd: INST });
    await R.termRun('tar xzf rvt-vault-*-linux-x64.tar.gz && cd rvt-vault-*-linux-x64', 'tar xzf rvt-vault-*-linux-x64.tar.gz && cd rvt-vault-*-linux-x64', { cwd: INST });
    const dir = fs.readdirSync(INST).find(f => /^rvt-vault-.*-linux-x64$/.test(f) && fs.statSync(path.join(INST, f)).isDirectory());
    const r4 = await R.termRun('./rvt-vault', './rvt-vault', { cwd: path.join(INST, dir), background: true, until: /§VAULT_LISTEN/, waitMs: 30e3 }); inst = r4.child;
    // after the conversion the Viewer asks Merge or New (a building was open at boot): a user answers New — clicked as soon as it shows (logged)
    let mergeDone = false; const mergeWatch = setInterval(async () => { if (mergeDone) return; try { const r = await pg.evaluate(() => { const b = document.getElementById('merge-new-btn'); if (!b || !b.offsetParent) return null; const q = b.getBoundingClientRect(); return [q.x + q.width / 2, q.y + q.height / 2]; }); if (r) { mergeDone = true; await R.hold(1800); await R.glide(r[0], r[1], 600); await R.press(); await R.mark('merge_new'); } } catch (e) { } }, 700);
    await R.mark('listen', { line: (r4.rec.lines.find(l => /§VAULT_LISTEN/.test(l.text)) || {}).text });
    // the page finds it by itself (it polls /v1/hello every 2 s) and converts
    const mm = R.slog.length;
    const found = await R.waitLine(/§VAULT_PANEL helper_found/, mm, 30e3); await R.mark('helper_found', { line: found });
    const conv = await R.waitLine(/§RVT_OPEN_CONVERT|§RVT_OPEN_FAIL/, mm, 900e3); await R.mark('converted', { line: conv });
    const shown = await R.waitLine(/§RVT_OPEN_YELLOW_SHOWN|§RVT_OPEN_FAIL/, mm, 900e3);
    // v1b: the page reloads at ?db=… — every evaluate here may meet a detached frame (run 2 died on it): retried, and the screencast restarted on the new document (as take D)
    await R.stopRec(); await R.startRec(); await R.mark('rec_restart');
    for (let i = 0; i < 600; i++) { const ok = await pg.evaluate(() => { try { return window.APP.db && window.APP.streaming === false && window.APP.dbQuery('SELECT COUNT(*) FROM elements_meta')[0][0] > 0; } catch (e) { return false; } }).catch(() => false); if (ok) break; await R.hold(500); }
    clearInterval(mergeWatch);
    res.elements = await pg.evaluate(() => { try { return window.APP.dbQuery('SELECT COUNT(*) FROM elements_meta')[0][0]; } catch (e) { return null; } }).catch(() => null);
    res.status_line = await pg.evaluate(() => { const e = document.getElementById('status') || document.querySelector('.status-bar, #status-bar'); return e ? e.innerText.slice(0, 200) : null; }).catch(() => null);
    await R.mark('model_loaded', { elements: res.elements, yellow: shown, status: res.status_line });
    // hold 1: the default view with the YELLOW note + status line (the handoff's "different hold")
    await R.hold(6e3); await R.mark('model_hold_end');
    // hold 2 (handoff finding: the default view is dominated by one large box): what dominates, measured, then the building's own shell framed the way Find frames a group
    res.biggest = await pg.evaluate(() => { try { return window.APP.dbQuery("SELECT m.ifc_class, m.guid, t.bbox_x*t.bbox_y*t.bbox_z v, t.bbox_x, t.bbox_y, t.bbox_z FROM elements_meta m JOIN element_transforms t ON t.guid=m.guid ORDER BY v DESC LIMIT 3"); } catch (e) { return String(e.message); } }).catch(e => String(e.message));
    console.log('§TAKE_A_BIGGEST ' + JSON.stringify(res.biggest));
    const cam0 = await pg.evaluate(() => window.APP.camera.position.toArray()).catch(() => null);
    await pg.evaluate(() => window.APP.loadNavigate && window.APP.loadNavigate()).catch(() => { }); await R.hold(1500);   // v1b run 1: focusElement lives in the lazily loaded navigate module
    const shell = await pg.evaluate(() => { try { const g = window.APP.dbQuery("SELECT guid FROM elements_meta WHERE ifc_class IN ('IfcWall','IfcWallStandardCase','IfcCurtainWall','IfcWindow','IfcDoor','IfcSlab','IfcRoof','IfcColumn','IfcStair')").map(r => r[0]); window.APP.focusElement(g, { item: false, frame: true }); return g.length; } catch (e) { return 'ERR ' + e.message; } }).catch(e => 'ERR ' + e.message);
    await R.hold(3e3); const cam1 = await pg.evaluate(() => window.APP.camera.position.toArray()).catch(() => null);
    res.frame = { shell, moved_m: cam0 && cam1 ? +Math.hypot(cam0[0] - cam1[0], cam0[1] - cam1[1], cam0[2] - cam1[2]).toFixed(2) : null };
    console.log('§TAKE_A_FRAME shell_elements=' + shell + ' camera_moved_m=' + res.frame.moved_m + ' (focusElement group frame = Find\'s group zoom)'); await R.mark('framed', res.frame);
    await R.hold(6e3); await R.mark('framed_hold_end');
    res.convert = conv; res.helper_found = found; res.listen = (r4.rec.lines.find(l => /§VAULT_LISTEN/.test(l.text)) || {}).text; res.popups = await pg.evaluate(() => window.__popups);
    res.sha_ok = R.term[1] && R.term[1].lines.some(l => / OK$/.test(l.text)) && R.term[1].code === 0;
    res.download_ok = R.term[0] && R.term[0].code === 0;
  } catch (e) { console.log('§TAKE_A_ERROR ' + (e && e.message)); res.error = String(e && e.message); }
  await R.stopRec(); R.save({ res, slog: R.slog.filter(l => /§(RVT_|VAULT_|TAKE)/.test(l)).slice(0, 200), errs: R.errs.slice(0, 20), outside: R.outside.slice(0, 20) });
  if (inst) { try { process.kill(-inst.pid); } catch (e) { try { inst.kill(); } catch (e2) { } } }
  R.slog.filter(l => /§(RVT_OPEN|VAULT_PANEL|RVT_SAVED)/.test(l)).forEach(l => console.log('  page: ' + l.slice(0, 300)));
  console.log('§TAKE_A_RESULT ' + (res.error ? 'FAIL ' + res.error : 'OK') + ' ' + JSON.stringify(res).slice(0, 900));
  await br.close(); await S.close(); process.exit(0);
})();
