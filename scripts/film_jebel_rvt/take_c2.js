// ⚠ DO NOT REMOVE — film "Revit Reusability CH 0", CH 2 TAKE (bim-compiler prompts/FILM_JEBEL_RVT_TOUR.md FINAL SCRIPT beats 7-12): the second project (a PRIVATE team file: counts only, NEVER named on screen; it is staged as
// "Project model.rvt" by stage.sh) in the REAL Modeller: open → Properties (family / type names) → Find before the walk → the outliner's "In the model — fill the rooms that have none" row for plumbing → Find after →
// Export ▸ Save back to Revit… (the result panel) → a FRESH page opens the saved copy: the walked items are still there (count before → after). Same rig as take_c1.js (private Xvfb, headed Chrome, software GL, x11grab).
// The instrument is already running from CH 1 (started here silently, the same flags). Read the log after every run; the exit code is not evidence.
// usage: OO=<bim-ootb worktree> [EXPLORE=1] node take_c2.js <out dir>   (under `env -u DBUS_SESSION_BUS_ADDRESS`)
'use strict';
const fs = require('fs'), path = require('path'), cp = require('child_process');
const L = require('./lib.js'), sleep = L.sleep;
const FINDW = process.env.FINDW || 'sink', OUT = process.argv[2], OO = process.env.OO, TAG = 'C2', HOME = process.env.HOME, INST = '/tmp/RevitInstrument', DIR2 = '/tmp/RevitFiles2', SRC = DIR2 + '/Project model.rvt', EDITED = DIR2 + '/Project model.edited.rvt', DISC = 'PLB';
const DENY = fs.existsSync(HOME + '/.cache/film_jebel_rvt/deny.txt') ? fs.readFileSync(HOME + '/.cache/film_jebel_rvt/deny.txt', 'utf8').split('\n').filter(Boolean) : [];
fs.mkdirSync(OUT, { recursive: true });
(async () => {
  try { fs.unlinkSync(EDITED); } catch (e) { }
  const srcBytes = fs.statSync(SRC).size, AFF = require(path.join(OO, 'common/rvt_affirm.js')).TEXT_HASH;
  const udd = path.join(OUT, 'udd'); fs.rmSync(udd, { recursive: true, force: true }); fs.mkdirSync(udd + '/Default', { recursive: true });
  fs.writeFileSync(udd + '/Default/Preferences', JSON.stringify({ selectfile: { last_directory: DIR2 }, savefile: { default_directory: DIR2 }, download: { default_directory: DIR2, prompt_for_download: false } }));
  const X = await L.startX(), S = await L.serve(OO, 8398), base = 'http://127.0.0.1:' + S.port, br = await L.launch(X, udd), pg = (await br.pages())[0] || await br.newPage(), R = L.rig(pg, OUT, TAG); R.setX(X);
  const cdp = await br.target().createCDPSession(); await cdp.send('Browser.setDownloadBehavior', { behavior: 'allow', downloadPath: DIR2 }).catch(e => console.log('§TAKE_DL setDownloadBehavior ' + e.message));
  await pg.evaluateOnNewDocument(h => { try { localStorage.setItem('bimootb_rvt_affirm_v1', JSON.stringify({ v: 1, textHash: h, at: 'film' })); } catch (e) { } }, AFF);

  // PRIVACY REDACTION (owner: the second project's ids never show; counts only). A DOM text pass over the panels that print ids: ElementIds (6-7 digit runs), GlobalIds (20-22 character tokens), the outliner's truncated GlobalId labels (token + …) become bullets. The data and the handlers are untouched; the film shows "•••••••" where an id would be.
  await pg.evaluateOnNewDocument(() => { const RN = /\b\d{6,7}\b/g, RG = /\b[0-9A-Za-z_$]{20,22}\$*/g, RT = /\b[0-9A-Za-z_$]{8,14}…/g, SEL = '#rvt-handback, #pp-panel, #bo-tree, #bo-foot';
    const mask = s => s.replace(RN, m => '•'.repeat(m.length)).replace(RG, m => (/\d/.test(m) && /[A-Za-z]/.test(m)) ? '•'.repeat(m.length) : m).replace(RT, m => '•'.repeat(m.length - 1) + '…');
    const fix = n => { const t = n.nodeValue; if (!t || t.length < 6) return; const u = mask(t); if (u !== t) n.nodeValue = u; };
    const walk = root => { if (root.nodeType === 3) { if (root.parentElement && root.parentElement.closest(SEL)) fix(root); return; } if (root.nodeType !== 1) return; if (!root.closest(SEL) && !root.querySelector(SEL)) return; const w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT); let n; while ((n = w.nextNode())) if (n.parentElement && n.parentElement.closest(SEL)) fix(n); };
    // SYNCHRONOUS: a MutationObserver callback runs as a microtask, before the next paint — no frame shows an id (a timer-based pass ran seconds late on a busy page: measured)
    const start = () => { new MutationObserver(recs => { for (const r of recs) { if (r.type === 'characterData') { if (r.target.parentElement && r.target.parentElement.closest(SEL)) fix(r.target); } else r.addedNodes.forEach(walk); } }).observe(document.documentElement, { subtree: true, childList: true, characterData: true }); document.querySelectorAll(SEL).forEach(walk); };
    if (document.documentElement) start(); else document.addEventListener('DOMContentLoaded', start); });
  const res = {}; let inst = null;
  if (!process.env.INST_RUNNING) { const lg = fs.openSync(path.join(OUT, 'vault.log'), 'w'); inst = cp.spawn('./rvt-vault', ['--rvtio-nonet', INST + '/rvtio_nonet.sh', '--rvtmove', INST + '/move/rvtmove', '--rvtclone', INST + '/clone/RvtIO.RootProbe'], { cwd: INST, env: Object.assign({}, process.env, { DOTNET_ROOT: HOME + '/.dotnet' }), stdio: ['ignore', lg, lg], detached: true }); await sleep(2000); }
  const visible = sel => pg.evaluate(s => { const e = document.querySelector(s); if (!e) return false; const r = e.getBoundingClientRect(), cs = getComputedStyle(e); return r.width > 4 && r.height > 4 && cs.display !== 'none' && cs.visibility !== 'hidden'; }, sel).catch(() => false);
  const waitVisible = async (sel, ms) => { const t0 = Date.now(); while (Date.now() - t0 < (ms || 30e3)) { if (await visible(sel)) return true; await sleep(250); } return false; };
  const idle = async (ms) => { try { await pg.evaluate((lim) => new Promise(res => { let n = 0, last = performance.now(); const t0 = last; (function f() { const t = performance.now(); n = (t - last < 150) ? n + 1 : 0; last = t; if (n >= 6) return res(true); if (t - t0 > lim) return res(false); requestAnimationFrame(f); })(); }), ms || 60e3); } catch (e) { } };
  const model = () => pg.evaluate(async (disc) => { const db = await window.OpenBuildingDb.get(), q = (s, a) => { try { const st = db.prepare(s); if (a) st.bind(a); const o = []; while (st.step()) o.push(st.get()); st.free(); return o; } catch (e) { return []; } };
    const byClass = {}; q("SELECT ifc_class, COUNT(*) FROM elements_meta WHERE ifc_class LIKE 'Ifc%Terminal' AND discipline=? GROUP BY 1", [disc]).forEach(r => { byClass[r[0]] = r[1]; });
    return { byClass, terminals: Object.values(byClass).reduce((a, b) => a + b, 0), elements: (q('SELECT COUNT(*) FROM elements_meta')[0] || [0])[0] }; }, DISC).catch(() => null);
  const ruleBar = { last: '' };
  let sampling = true;
  (async () => { while (sampling) { try { const b = await pg.evaluate(() => { const e = document.getElementById('rvt-progress'); if (!e || getComputedStyle(e).display === 'none') return null; return { text: (e.querySelector('.rvt-progress-text') || {}).innerText, now: e.getAttribute('aria-valuenow') }; }).catch(() => null); if (b && JSON.stringify(b) !== ruleBar.last) { ruleBar.last = JSON.stringify(b); R.marks.push({ name: 'bar', t: Date.now() / 1e3, take: TAG, state: b }); } } catch (e) { } await sleep(700); } })();
  const settle = async (label) => { for (let i = 0; i < 400; i++) { const st = await pg.evaluate(() => (document.body.innerText.match(/verifying \d+\/\d+ elements/) || [''])[0]).catch(() => 'x'); if (!st) break; await sleep(1500); } await idle(120e3); await sleep(1500); await R.clickEl('#b-fit', 900); R.mark(label + 'fit'); await sleep(4000); };   // the Modeller's own 'verifying n/N elements' pass ends first; then Zoom to fit
  const openLocal = async (label, file) => {
    const mm = R.slog.length; await idle(); await R.clickEl('#b-open', 900); R.mark(label + '_b_open'); await waitVisible('#m-open-panel .mo-row[data-key="__local"]', 15e3); await sleep(1200);
    await idle(); await R.clickEl('#m-open-panel .mo-row[data-key="__local"]', 800); R.mark(label + '_local_clicked');
    if (!(await L.chooserPick(R, X, path.basename(file), { label, title: '^(Open|Select|Warning)', dwell: 3000 }))) throw new Error('no chooser ' + label);
    R.mark(label + '_picked'); const t0 = Date.now(); R.waitLine(/§RVT_OPEN_CONVERT|§RVT_OPEN_FAIL/, mm, 1500e3).then(l => R.mark(label + '_converted', { line: l }));
    await pg.waitForFunction(() => window.__rvtSource && window.__arcFidByGuid && Object.keys(window.__arcFidByGuid).length > 0, { timeout: 1500e3, polling: 1000 }); await sleep(2500);
    const conv = R.slog.slice(mm).find(l => /§RVT_OPEN_CONVERT/.test(l)) || null; R.mark(label + '_ready', { line: conv, wall_s: (Date.now() - t0) / 1e3 }); return conv;
  };
  try {
    await pg.goto(base + '/modeller/modeller.html', { waitUntil: 'load', timeout: 120e3 }); await pg.waitForFunction(() => window.__sceneReady && window.__openRvt, { timeout: 120e3 }); await sleep(3000);
    const rec = L.startRec(X.env, path.join(OUT, 'take_C2.mkv'), 15), wallStart = Date.now() / 1e3; console.log('§TAKE_REC started wall=' + wallStart.toFixed(3)); R.mark('modeller');
    res.rec = rec; res.wallStart = wallStart;
    // beat 7: open the project .rvt (the real chooser), the progress bar, then the Properties panel with a family / type name
    res.openConv = await openLocal('o', SRC); const m0 = await model(); res.before = m0; console.log('§TAKE_C2_OPEN ' + (res.openConv || 'NO §RVT_OPEN_CONVERT').replace(/ sha256=\S+/, '').replace(/ name=\S+/, '').slice(0, 200) + ' ' + PLB(m0));
    await settle('');
    res.openFit = R.slog.filter(l => /§OPEN-FIT building=/.test(l)).map(l => l.replace(/building=.*? size=/, 'size=')).pop() || null; console.log('§TAKE_C2_OPENFIT ' + res.openFit);   // v2 (owner: 'too near to canvas on first load'): the Modeller frames the model itself when the open settles
    // a plumbing fixture selected through the model's own table (one whose family name is generic: checked by the OCR at the end), its Properties panel shown
    const sel = await pg.evaluate(async () => { const keys = Object.keys(window.__arcFidByGuid || {}); const g = keys[Math.floor(keys.length / 2)]; const ok = g ? window.Bonsai.selectByGuid(g) : false; return { n: keys.length, ok, via: (window.__lastGuidSelect || {}).via }; });
    await sleep(3500); const pp = await pg.evaluate(() => { const e = document.getElementById('pp-panel'); if (!e) return null; const r = e.getBoundingClientRect(); return { vis: r.width > 4 && getComputedStyle(e).display !== 'none', rect: [r.x | 0, r.y | 0, r.width | 0, r.height | 0], text: e.innerText }; });
    fs.writeFileSync(path.join(OUT, 'props_private.json'), JSON.stringify(pp)); console.log('§TAKE_C2_PROPS selected=' + JSON.stringify(sel) + ' vis=' + (pp && pp.vis) + ' rect=' + JSON.stringify(pp && pp.rect) + ' text_len=' + (pp && pp.text.length)); R.mark('props', pp && { vis: pp.vis, rect: pp.rect }); await sleep(7000); R.mark('props_end'); await pg.keyboard.press('Escape'); await pg.evaluate(() => { try { if (window.Bonsai.clearSelection) window.Bonsai.clearSelection(); } catch (e) { } }); await idle(60e3); await R.clickEl('#b-fit', 900); R.mark('fit2'); await sleep(3500);
    if (process.env.EXPLORE) { await pg.screenshot({ path: path.join(OUT, 'explore_props.png') }); }
    // beat 8: the Find panel (the Outliner) BEFORE the walk: collapsed to its top level; the walked items are not listed
    const topText = () => pg.evaluate(() => ({ tree: ((document.getElementById('bo-tree') || {}).innerText || '').slice(0, 600), foot: ((document.getElementById('bo-foot') || {}).innerText || '').slice(0, 60), walked: ((((document.getElementById('bo-tree') || {}).innerText || '').match(/Walked Fixtures\s*\((\d+)\)/)) || [])[1] || null }));
    await pg.evaluate(() => { const e = document.getElementById('bo-tree'); if (e) e.scrollTop = 0; }); await sleep(1500); res.findBefore = await topText(); fs.writeFileSync(path.join(OUT, 'find_before_private.json'), JSON.stringify(res.findBefore)); R.mark('find_before', { foot: res.findBefore.foot, walked: res.findBefore.walked }); console.log('§TAKE_C2_FIND_BEFORE foot="' + res.findBefore.foot + '" walked_fixtures_listed=' + res.findBefore.walked); await sleep(7000); R.mark('find_before_end');
    // beat 9: the walk row (cleared Find first, so the roster shows)
    const rowSel = '[data-bnode="dw-' + DISC + '"]'; const row = await visible(rowSel);
    R.mark('walk_row_visible', { visible: row }); if (!row) { fs.writeFileSync(path.join(OUT, 'outliner_dump_private.json'), JSON.stringify(await pg.evaluate(() => Array.from(document.querySelectorAll('#bo-tree [data-bnode]')).slice(0, 120).map(e => e.getAttribute('data-bnode') + '|' + (e.innerText || '').trim().split('\n')[0].slice(0, 60))))); throw new Error('no walk row ' + DISC); }
    await sleep(2500); await idle(); await R.clickEl(rowSel, 900); R.mark('walk_clicked'); const mmW = R.slog.length;
    let W = [], stable = 0; const walked = () => pg.evaluate(d => window.Bonsai.oplog._geomOps().filter(o => o.parameters && o.parameters._dw && o.parameters._dw.disc === d && o.parameters._dw.ifc && !o.undone).length, DISC).catch(() => 0);
    for (let i = 0; i < 240 && stable < 4; i++) { await sleep(2000); const w = await walked(); stable = (w && w === res.walked) ? stable + 1 : 0; res.walked = w; }
    res.unfinished = R.slog.slice(mmW).filter(l => /§DW-UNFINISHED/.test(l)).map(l => l.slice(0, 400)); console.log('§TAKE_C2_WALK walked_rows=' + res.walked + ' ' + res.unfinished.join(' || ')); R.mark('walk_done', { walked: res.walked, lines: res.unfinished }); await sleep(6000);
    // beat 10: the Find panel AFTER the walk: the outliner itself scrolls the new "Walked Fixtures (N)" category into view (§OL-REVEAL); the footer count has grown
    await sleep(2500); res.findAfter = await topText(); R.mark('find_after', { foot: res.findAfter.foot, walked: res.findAfter.walked }); console.log('§TAKE_C2_FIND_AFTER foot="' + res.findAfter.foot + '" walked_fixtures_listed=' + res.findAfter.walked + ' reveal=' + R.slog.filter(l => /§OL-REVEAL/.test(l)).length);
    fs.writeFileSync(path.join(OUT, 'find_after_private.json'), JSON.stringify(res.findAfter)); await sleep(8000); R.mark('find_after_end');
    // beat 11: Export ▸ Save back to Revit… → the result panel
    const mmS = R.slog.length; await idle(); await R.clickEl('#b-export', 900); R.mark('export_menu'); await waitVisible('#m-export-panel .me-row[data-key="rvt"]', 15e3); await sleep(2500);
    await idle(); await R.clickEl('#m-export-panel .me-row[data-key="rvt"]', 800); R.mark('saveback_clicked');
    await pg.waitForFunction(() => window.__rvtHandback && (window.__rvtHandback.reason || document.getElementById('rvt-handback')), { timeout: 900e3, polling: 1000 }); await sleep(3500);
    const hb = await pg.evaluate(() => { const h = window.__rvtHandback || {}; const rows = h.rows || []; const t = {}; rows.forEach(r => { const k = r.status === 'applied' ? 'applied' : String(r.reason || r.status).split(':')[0].split(' (')[0]; t[k] = (t[k] || 0) + 1; }); const p = document.getElementById('rvt-handback'); const r = p && p.getBoundingClientRect(); return { rows: rows.length, tally: t, sha: h.output_sha256 || null, panel: !!p, rect: r ? [r.x | 0, r.y | 0, r.width | 0, r.height | 0] : null, dom_rows: document.querySelectorAll('#rvt-handback .rvt-hb-row').length }; });
    res.handback = hb; const vlog = fs.existsSync(path.join(OUT, 'vault.log')) ? fs.readFileSync(path.join(OUT, 'vault.log'), 'utf8') : ''; res.vault = (vlog.match(/^§VAULT_(INSERT|APPLY) .*$/gm) || []).map(l => l.replace(/\d{6,}/g, 'N'));
    console.log('§TAKE_C2_SAVEBACK ' + JSON.stringify(hb) + ' vault=' + JSON.stringify(res.vault)); R.mark('saveback_done', hb); await sleep(9000); R.mark('saveback_end');
    for (let i = 0; i < 60 && !fs.existsSync(EDITED); i++) await sleep(500); res.edited_bytes = fs.existsSync(EDITED) ? fs.statSync(EDITED).size : null; console.log('§TAKE_C2_EDITED bytes=' + res.edited_bytes + ' source_bytes=' + srcBytes + ' source_unchanged=' + (fs.statSync(SRC).size === srcBytes));
    // (the spot shots are taken AFTER the Save back: twice the Save back's reach to the instrument failed on a page left busy by the X-ray; the film places the shots at the walk, the take's order is free: holds are stills)
    await pg.evaluate(() => { const p = document.getElementById('rvt-handback'); const b = p && p.querySelector('button'); if (b) b.click(); }); await sleep(1500); console.log('§TAKE_C2_PANEL closed=' + !(await visible('#rvt-handback')));
    // v2 beat (owner 2026-12-20: "zoom in to a spot where it has not before and then has after, also highlighted see thru … snap shots replacing each other with labels before/after"):
    // ONE room the walk filled (the rule: only rooms with none of that kind), framed by the Modeller's own verb (Bonsai.frameBox), X-ray on (the X key: structure glass, walked fixtures glow),
    // then the walk's own outliner eye off = the same camera WITHOUT the walked items (BEFORE), on again (AFTER). Every state is a number read off the scene, never a look.
    const vis = () => pg.evaluate(d => { const g = window.Bonsai.group(), root = g.children.find(o => o.userData && o.userData.dwRoot); let n = 0, all = 0; if (root) root.children.forEach(o => { if (o.isInstancedMesh && o.userData.dwDisc === d) { const M = new (o.matrixWorld.constructor)(); for (let i = 0; i < o.count; i++) { all++; o.getMatrixAt(i, M); const e = M.elements, sc = Math.hypot(e[0], e[1], e[2]); if (o.visible && sc > 1e-6) n++; } } }); return { visible: n, instances: all }; }, DISC);
    const spot = await pg.evaluate(d => { const g = window.Bonsai.group(), root = g.children.find(o => o.userData && o.userData.dwRoot), by = {}; if (!root) return null;
      root.children.forEach(o => { if (!(o.isInstancedMesh && o.userData.dwDisc === d && o.userData.dwSub)) return; o.updateMatrixWorld(true); const M = new (o.matrixWorld.constructor)(); for (let i = 0; i < o.count; i++) { const r = o.userData.dwSub[i]; if (!r) continue; o.getMatrixAt(i, M); M.premultiply(o.matrixWorld); const e = M.elements, k = r.spaceGuid || '?'; (by[k] || (by[k] = [])).push({ p: [e[12], e[13], e[14]], b: Math.max(r.bx || 0.5, r.by || 0.5, r.bz || 0.5), device: r.device }); } });
      const ks = Object.keys(by).filter(k => k !== '?').sort((a, b) => by[b].length - by[a].length); if (!ks.length) return null; const it = by[ks[0]], mn = [1e9, 1e9, 1e9], mx = [-1e9, -1e9, -1e9]; it.forEach(x => { for (let a = 0; a < 3; a++) { mn[a] = Math.min(mn[a], x.p[a] - x.b); mx[a] = Math.max(mx[a], x.p[a] + x.b); } });
      const m = 2.0; for (let a = 0; a < 3; a++) { mn[a] -= m; mx[a] += m; } return { rooms: ks.length, items: it.length, devices: it.map(x => x.device), min: mn, max: mx }; }, DISC);
    console.log('§TAKE_C2_SPOT ' + JSON.stringify(spot && { rooms_filled: spot.rooms, items_in_room: spot.items, devices: spot.devices, box: spot.min.map(v => +v.toFixed(1)).concat(spot.max.map(v => +v.toFixed(1))) })); if (!spot) throw new Error('no walked room to show');
    res.spot = spot; const camOf = () => pg.evaluate(() => (R => R ? R : null)(window.__filmCam ? window.__filmCam() : null)).catch(() => null);
    const eyeSel = '.bn-eye[data-eye="dwg|' + DISC + '"]'; const eyeUi = await visible(eyeSel); const toggle = async () => { if (eyeUi) await R.clickEl(eyeSel, 700); else await pg.evaluate(d => window.Bonsai.outliner._toggleHide('dwg|' + d), DISC); await sleep(4000); };
    // v3 (§RVT-FILM-V3 F7, owner 2026-12-20: "school overall view before/after is not highlighting to see thru"): the WHOLE model first, X-ray on (structure glass + its edges, F8),
    // BEFORE / AFTER at the model scale with the walk's own outliner eye; X-ray then stays on for the zoom into one room, so the room keeps its outline (F8: "room context").
    await R.clickEl('#b-fit', 900); await sleep(3000); R.mark('overall_fit');
    const mmX = R.slog.length; await pg.keyboard.press('x'); R.key('x'); await sleep(5000); res.xray = R.slog.slice(mmX).find(l => /§MODELLER xray on/.test(l)) || null; res.edges = R.slog.slice(mmX).find(l => /§MODELLER xray_edges/.test(l)) || null;
    const oA = await vis(); R.mark('overall_after', { xray: res.xray, edges: res.edges, vis: oA }); console.log('§TAKE_C2_OVERALL_AFTER ' + JSON.stringify(oA) + ' ' + res.xray + ' || ' + res.edges); await sleep(5000);
    await toggle(); const oB = await vis(); R.mark('overall_before', { vis: oB }); console.log('§TAKE_C2_OVERALL_BEFORE ' + JSON.stringify(oB)); await sleep(5000);
    await toggle(); const oA2 = await vis(); R.mark('overall_after2', { vis: oA2 }); await sleep(4000);
    const ev = +((/verts=(\d+)/.exec(res.edges || '') || [])[1] || 0); res.overallAfter = oA.visible; res.overallOk = !!res.xray && ev > 0 && oA.visible > 0 && oB.visible === 0 && oA2.visible === oA.visible;
    console.log('§TAKE_C2_OVERALL_VERDICT ' + (res.overallOk ? 'PASS' : 'FAIL') + ' after=' + oA.visible + ' before=' + oB.visible + ' after_again=' + oA2.visible + ' xray=' + !!res.xray + ' edges_verts=' + ev);
    R.mark('spot_overview'); await sleep(1500); const mmF = R.slog.length; await pg.evaluate(sp => window.Bonsai.frameBox(sp.min, sp.max), spot); await sleep(4000); res.spotFrame = R.slog.slice(mmF).find(l => /§FRAME-BOX/.test(l)) || null; R.mark('spot_zoomed', { line: res.spotFrame });
    const vA = await vis(); R.mark('spot_after', { xray: res.xray, vis: vA }); console.log('§TAKE_C2_SPOT_AFTER ' + JSON.stringify(vA) + ' ' + res.xray); await sleep(5000);
    await toggle(); const vB = await vis(); R.mark('spot_before', { vis: vB, eye_clicked_in_ui: eyeUi }); console.log('§TAKE_C2_SPOT_BEFORE ' + JSON.stringify(vB) + ' eye_ui=' + eyeUi); await sleep(5000);
    await toggle(); const vA2 = await vis(); R.mark('spot_after2', { vis: vA2 }); console.log('§TAKE_C2_SPOT_AFTER2 ' + JSON.stringify(vA2)); await sleep(5000);
    res.spotOk = !!res.spotFrame && !!res.xray && vA.visible > 0 && vB.visible === 0 && vA2.visible === vA.visible; console.log('§TAKE_C2_SPOT_VERDICT ' + (res.spotOk ? 'PASS' : 'FAIL') + ' after=' + vA.visible + ' before=' + vB.visible + ' after_again=' + vA2.visible + ' framed=' + !!res.spotFrame + ' xray=' + !!res.xray);
    await pg.keyboard.press('x'); await sleep(2500); await idle(60e3); await R.clickEl('#b-fit', 900); R.mark('spot_end'); await sleep(3000);
    // beat 12: a FRESH page opens the saved copy
    await pg.goto(base + '/modeller/modeller.html', { waitUntil: 'load', timeout: 120e3 }); await pg.waitForFunction(() => window.__sceneReady && window.__openRvt, { timeout: 120e3 }); await sleep(3000); R.mark('reopen_modeller');
    res.reopenConv = await openLocal('r', EDITED); const m1 = await model(); await settle('r_'); res.after = m1; console.log('§TAKE_C2_REOPEN ' + (res.reopenConv || 'NO §RVT_OPEN_CONVERT').replace(/ sha256=\S+/, '').slice(0, 200) + ' before=' + PLB(res.before) + ' after=' + PLB(m1)); R.mark('reopen_counts', { before: res.before && res.before.terminals, after: m1 && m1.terminals });
    await sleep(8000); R.mark('reopen_end');
  } catch (e) { console.log('§TAKE_C2_ERROR ' + (e && e.stack || e)); res.error = String(e && e.message || e); }
  sampling = false; const rec = res.rec; delete res.rec;
  R.save({ res, wallStart: res.wallStart }); fs.writeFileSync(path.join(OUT, 'slog.txt'), R.slog.join('\n'));
  const priv = R.slog.filter(l => DENY.some(w => l.toLowerCase().includes(w))); console.log('§TAKE_C2_PRIVACY slog_deny_hits=' + priv.length + ' tags=' + Array.from(new Set(priv.map(l => (l.match(/^§[A-Z0-9_]+/) || ['?'])[0]))).join(',') + ' outside=' + R.outside.length + ' errs=' + R.errs.length);
  console.log('§TAKE_C2_RESULT ' + (res.error ? 'FAIL ' + res.error : 'OK') + ' ' + JSON.stringify({ before: res.before, after: res.after, walked: res.walked, handback: res.handback }));
  if (process.env.HOLD) await sleep(+process.env.HOLD * 1e3);
  if (inst) { try { process.kill(-inst.pid); } catch (e) { } }
  if (rec) await rec.stop(); await br.close(); await S.close(); X.stop(); process.exit(0);
  function PLB(m) { return m ? 'terminals=' + m.terminals + ' classes=' + JSON.stringify(m.byClass) + ' elements=' + m.elements : 'n/a'; }
})();
