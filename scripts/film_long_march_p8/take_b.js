// ⚠ DO NOT REMOVE — film "Revit — The Long March" PART VIII "Redemption", TAKE B = chapter 2 "model change" + chapter 3's public round trip
// (prompts/FILM_REVIT_LONG_MARCH.md PART VIII STORYBOARD v1, beats 6, 7, 9). The REAL Modeller (bim-ootb origin/main worktree OO, no flag) opens the PUBLIC
// MIT sample 2024_Core_Interior.rvt through its Open panel's local-file row → window 20898 selected (the Outliner seam Bonsai.selectByGuid, as W-RVT-PROP-EDIT)
// → the Properties panel's Revit block: Mark typed key by key, Set (real click) → Export → "Save back to Revit…" (real click) → the result rows; the
// downloaded .edited.rvt is kept for take D. Gestures + checks = W-RVT-PROP-EDIT / W-RVT-HANDBACK-UI. The local instrument = the release downloaded in take A,
// started here off camera on its fixed port 47800.  usage: OO=<bim-ootb worktree> VAULT=<downloaded rvt-vault> node take_b.js <out dir>   Read the log after every run.
'use strict';
const fs = require('fs'), path = require('path'), crypto = require('crypto'), cp = require('child_process');
const C = require('./take_common.js');
const OUT = process.argv[2], OO = process.env.OO || '/tmp/wt-film-p8', TAG = 'B', NEWV = 'W-01';
const RVT = process.env.RVT_FILE || path.join(process.env.HOME, '.cache/rvt_bridge/public/magnetar/2024_Core_Interior.rvt'), VAULT = process.env.VAULT;
const sha = f => crypto.createHash('sha256').update(fs.readFileSync(f)).digest('hex');
(async () => {
  const DL = path.join(OUT, 'dl'); fs.rmSync(DL, { recursive: true, force: true }); fs.mkdirSync(DL, { recursive: true });
  const vlog = fs.openSync(path.join(OUT, 'vault.log'), 'w'); const vault = cp.spawn(VAULT, [], { cwd: path.dirname(VAULT), stdio: ['ignore', vlog, vlog] });
  const S = await C.serve(OO, 0), base = 'http://127.0.0.1:' + S.port;
  const br = await C.launch({ udd: path.join(OUT, 'udd') }); const R = await C.rig(br, base, OUT, TAG), pg = R.pg; const res = {};
  try {
    const cdp = await pg.target().createCDPSession(); await cdp.send('Page.setDownloadBehavior', { behavior: 'allow', downloadPath: DL });
    await pg.evaluateOnNewDocument(() => { try { delete window.showOpenFilePicker; } catch (e) { } });
    await pg.goto(base + '/modeller/modeller.html', { waitUntil: 'load', timeout: 120e3 });
    await pg.evaluate(() => { try { localStorage.clear(); } catch (e) { } }); await pg.goto(base + '/modeller/modeller.html', { waitUntil: 'load', timeout: 120e3 });
    await pg.waitForFunction(() => window.__sceneReady && window.__openRvt, { timeout: 120e3 });
    await R.startRec(); await R.hold(1500); await R.mark('boot');
    // Open → the Open panel → its local-file row → the OS picker (the file chooser, given the file)
    const ob = await pg.evaluate(() => { const r = document.getElementById('b-open').getBoundingClientRect(); return [r.x + r.width / 2, r.y + r.height / 2]; });
    await R.glide(ob[0], ob[1], 700); await R.press(); await R.hold(900);
    const lr = await pg.evaluate(() => { const e = document.querySelector('#m-open-panel .mo-row[data-key="__local"]'); if (!e) return null; const r = e.getBoundingClientRect(); return [r.x + Math.min(120, r.width / 2), r.y + r.height / 2]; });
    if (!lr) throw new Error('no local-file row in the Open panel');
    await R.glide(lr[0], lr[1], 600); await R.hold(300);
    const [fc] = await Promise.all([pg.waitForFileChooser({ timeout: 20e3 }), R.press()]); await fc.accept([RVT]); await R.mark('picked');
    await pg.waitForFunction(() => window.__rvtSource && window.__arcFidByGuid && Object.keys(window.__arcFidByGuid).length > 0, { timeout: 240e3 });
    await R.settle(0, 120e3); await C.installHelpers(pg); await R.hold(2500); await R.mark('opened', { line: R.slog.find(l => /§RVT_SAVED_PARAMS/.test(l)) });
    const g = await pg.evaluate(async () => { const db = await window.OpenBuildingDb.get(); const r = db.exec("SELECT s.guid FROM element_source_id s JOIN elements_meta m ON m.guid=s.guid WHERE s.tag='20898' AND m.ifc_class='IfcWindow'"); return r[0] ? r[0].values[0][0] : null; });
    const box0 = await pg.evaluate(g => { const f = window.__arcFidByGuid[g]; return window.__dc.box(f); }, g);
    await pg.evaluate(g => window.Bonsai.selectByGuid(g), g); await pg.waitForSelector('#pp-rvt [data-rvt-param="Mark"]', { timeout: 30e3 }); await R.hold(3e3);
    const p0 = await pg.evaluate(() => { const r = document.querySelector('#pp-rvt [data-rvt-param="Mark"]'); return { value: r.querySelector('input').value, src: r.querySelector('.dm-src').textContent }; });
    await R.mark('selected', { guid: g, panel: p0 }); await R.hold(2500);
    // the Mark field: click, clear, type key by key, then the Set button (real clicks)
    const fi = await pg.evaluate(() => { const e = document.querySelector('#pp-rvt [data-rvt-input="Mark"]'); e.scrollIntoView({ block: 'center' }); const r = e.getBoundingClientRect(); return [r.x + r.width / 2, r.y + r.height / 2]; });
    await R.glide(fi[0], fi[1], 700); await pg.mouse.click(fi[0], fi[1], { clickCount: 3 }); await R.hold(250); await pg.keyboard.press('Backspace');
    await R.mark('type_start'); await R.type(NEWV, 7); await R.mark('type_end');
    const sb = await pg.evaluate(() => { const r = document.querySelector('#pp-rvt [data-rvt-set="Mark"]').getBoundingClientRect(); return [r.x + r.width / 2, r.y + r.height / 2]; });
    await R.glide(sb[0], sb[1], 500); R.keys.push({ t: Date.now() / 1e3, k: 'r', take: TAG }); await R.press(); await R.hold(2500);
    const st = await pg.evaluate(g => { const fid = window.__arcFidByGuid[g]; const rows = window.Bonsai.oplog._geomOps().filter(o => o.op_type === 'GEOM_PARAM').map(o => { const p = typeof o.parameters === 'string' ? JSON.parse(o.parameters) : o.parameters; return { parent: p.parent, path: p.path, value: p.value, expect: p.expect }; }).filter(r => String(r.parent) === String(fid));
      const r = document.querySelector('#pp-rvt [data-rvt-param="Mark"]'); return { rows, panel: { value: r.querySelector('input').value, src: r.querySelector('.dm-src').textContent }, box: window.__dc.box(fid) }; }, g);
    res.edit = st; res.box_diff = box0 && st.box ? Math.max(...box0.map((v, i) => Math.abs(v - st.box[i]))) : null; res.panel0 = p0;
    await R.mark('set', { rows: st.rows, panel: st.panel, box_diff: res.box_diff }); await R.hold(3500);
    // Export → "Save back to Revit…"
    const eb = await pg.evaluate(() => { const r = document.getElementById('b-export').getBoundingClientRect(); return [r.x + r.width / 2, r.y + r.height / 2]; });
    await R.glide(eb[0], eb[1], 700); await R.press(); await pg.waitForSelector('#m-export-panel .me-row[data-key="rvt"]', { timeout: 15e3 }); await R.hold(1200);
    const rr = await pg.evaluate(() => { const r = document.querySelector('#m-export-panel .me-row[data-key="rvt"]').getBoundingClientRect(); return [r.x + Math.min(120, r.width / 2), r.y + r.height / 2]; });
    await R.glide(rr[0], rr[1], 600); await R.hold(300); await R.mark('saveback_click'); await R.press();
    const mm = R.slog.length; const hl = await R.waitLine(/§RVT_HANDBACK/, mm, 300e3);
    await pg.waitForFunction(() => window.__rvtHandback && (window.__rvtHandback.reason || window.__rvtHandback.downloaded), { timeout: 300e3 }).catch(() => { });
    await R.hold(1500);
    const hb = await pg.evaluate(() => ({ hb: window.__rvtHandback, dom: Array.from(document.querySelectorAll('#rvt-handback .rvt-hb-row')).map(d => ({ status: d.getAttribute('data-status'), text: d.textContent })) }));
    await R.mark('saveback_result', { line: hl, rows: hb.dom }); await R.hold(7e3); await R.mark('end');
    await new Promise(r => setTimeout(r, 2500));
    const ed = path.join(DL, '2024_Core_Interior.edited.rvt');
    res.handback = { line: hl, rows: (hb.hb || {}).rows, dom: hb.dom, output_sha256: (hb.hb || {}).output_sha256 }; res.edited = fs.existsSync(ed) ? { sha256: sha(ed), bytes: fs.statSync(ed).size } : null;
    res.download_eq_output = !!(res.edited && res.edited.sha256 === res.handback.output_sha256);
  } catch (e) { console.log('§TAKE_B_ERROR ' + (e && e.message)); res.error = String(e && e.message); }
  await R.stopRec(); R.save({ res, slog: R.slog.filter(l => /§(RVT|EXPORT-MENU|MODELLER-OPEN|TAKE)/.test(l)).slice(0, 200), errs: R.errs.slice(0, 20), outside: R.outside.slice(0, 20) });
  try { vault.kill(); } catch (e) { }
  R.slog.filter(l => /§(RVT_|EXPORT-MENU)/.test(l)).forEach(l => console.log('  page: ' + l.slice(0, 300)));
  fs.readFileSync(path.join(OUT, 'vault.log'), 'utf8').split('\n').filter(l => /^§VAULT/.test(l)).forEach(l => console.log('  vault: ' + l));
  console.log('§TAKE_B_RESULT ' + (res.error ? 'FAIL ' + res.error : 'OK') + ' ' + JSON.stringify(res).slice(0, 1500));
  await br.close(); await S.close(); process.exit(0);
})();
