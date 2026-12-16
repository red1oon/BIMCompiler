// ⚠ DO NOT REMOVE — film "Revit — The Long March" PART VIII "Redemption", TAKE D = chapter 4 "reopen on Viewer" + the tour chapters 5-9
// (prompts/FILM_REVIT_LONG_MARCH.md PART VIII STORYBOARD v1, beats 11, 13-17). The REAL Viewer (OO, no flag) opens take B's 2024_Core_Interior.edited.rvt
// (tab route) → a real canvas click on window 20898 → the info panel's Revit block (§RVT_INFO Mark) → 2D plans: GF + Front elevation (pointerup on the panel's
// buttons, §GRID_VIEW) → 4D Time Machine (window.toggleTimeMachine, §TIME_MACHINE ON; the Gantt via #tm-gantt; #tm-dash / #tm-var NOT opened: money) →
// measure (A.toggleMeasure + a real double-click, §MEASURE_ITEM) → clash (the 'c' shortcut → the matrix's largest cell → the list's first row, §CLASH_PAIR_VIEW)
// → share (A.quickShare overlay, §SHARE_PREVIEW; the URL reopened in a second page, camera distance logged) → Export ▸ 5D (the cost5d row; the charts page
// filmed in its own page with every money element hidden: §MASK lines). Entry points: the Explore report recorded in the PART VIII handoff.
// usage: OO=<bim-ootb worktree> EDITED=<.edited.rvt> node take_d.js <out dir>     Read the log after every run; the exit code is not evidence.
'use strict';
const fs = require('fs'), path = require('path');
const C = require('./take_common.js');
const OUT = process.argv[2], OO = process.env.OO || '/tmp/wt-film-p8', EDITED = process.env.EDITED, GID = '2vrSC4nbr48vzSSOTHS460';
const MONEY_CSS = '#info, .total-row, .chart-box.full, #carbon6d, #find-selected-cost, #info-cost, #tm-dash-col, #tm-var-box { visibility: hidden !important; }';
(async () => {
  const S = await C.serve(OO, 0), base = 'http://127.0.0.1:' + S.port;
  const br = await C.launch({ udd: path.join(OUT, 'udd') }); const R = await C.rig(br, base, OUT, 'D'), pg = R.pg; const res = {};
  const at = async (sel) => pg.evaluate(s => { const e = document.querySelector(s); if (!e || !e.offsetParent) return null; const r = e.getBoundingClientRect(); return [r.x + r.width / 2, r.y + r.height / 2]; }, sel);
  const tap = async (sel, ptr) => { const p = await at(sel); if (!p) { console.log('§TAKE_D_MISS ' + sel); return false; } await R.glide(p[0], p[1], 600); await R.hold(200);
    if (ptr) await pg.evaluate(s => document.querySelector(s).dispatchEvent(new PointerEvent('pointerup', { bubbles: true })), sel); else await R.press(); return true; };
  try {
    await pg.evaluateOnNewDocument(() => { try { delete window.showOpenFilePicker; } catch (e) { } window.open = function (u) { console.log('§TAKE_POPUP ' + u); window.__popup = String(u); return null; }; });
    await pg.goto(base + '/viewer/viewer.html', { waitUntil: 'domcontentloaded', timeout: 120e3 });
    await pg.waitForFunction(() => window.APP && typeof window.APP.openModelDb === 'function', { timeout: 120e3 });
    await R.startRec(); await R.hold(1500); await R.mark('boot');
    const mergeWatch = setInterval(async () => { try { const r = await at('#merge-new-btn'); if (r) await pg.click('#merge-new-btn'); } catch (e) { } }, 800);
    const [fc] = await Promise.all([pg.waitForFileChooser({ timeout: 30e3 }), pg.evaluate(() => window.APP.openModelDb())]); await fc.accept([EDITED]); await R.mark('picked');
    const mm = R.slog.length; await R.waitLine(/§RVT_OPEN_YELLOW_SHOWN|§RVT_OPEN_FAIL/, mm, 600e3); clearInterval(mergeWatch);
    await R.stopRec(); await R.startRec();   // the page reloads at ?db=…: the screencast is restarted on the new document (logged by §TAKE_CLOCK)
    await pg.waitForFunction(() => { try { return window.APP.db && window.APP.streaming === false && window.APP.dbQuery('SELECT COUNT(*) FROM elements_meta')[0][0] > 0; } catch (e) { return false; } }, { timeout: 300e3 });
    await R.hold(3e3); res.elements = await pg.evaluate(() => window.APP.dbQuery('SELECT COUNT(*) FROM elements_meta')[0][0]); await R.mark('reopened', { elements: res.elements });
    // the window: framed, then a REAL click on its centre (picking.js: pointerdown + pointerup < 5 px) → info panel + #info-rvt
    await pg.evaluate(() => window.APP.loadNavigate && window.APP.loadNavigate()).catch(() => { });
    await pg.evaluate(g => window.APP.focusElement([g], { item: true, frame: true }), GID).catch(e => console.log('§TAKE_D focus fail ' + e.message)); await R.hold(2500);
    const wp = await pg.evaluate(g => { const A = window.APP, c = A.dbQuery('SELECT center_x,center_y,center_z FROM element_transforms WHERE guid=?', [g])[0]; if (!c) return null; const t = A.ifc2three(c[0], c[1], c[2]), V3 = A.camera.position.constructor, v = new V3(t.x != null ? t.x : t[0], t.y != null ? t.y : t[1], t.z != null ? t.z : t[2]).project(A.camera), r = A.canvas.getBoundingClientRect(); return [r.left + (v.x + 1) / 2 * r.width, r.top + (1 - v.y) / 2 * r.height]; }, GID);
    const m1 = R.slog.length; if (wp) { await R.glide(wp[0], wp[1], 800); await R.press(); }
    let info = await R.waitLine(/§RVT_INFO/, m1, 8e3);
    if (!info) { console.log('§TAKE_D canvas pick did not reach the window: APP._rvtInfo(guid) used'); await pg.evaluate(g => { const p = document.getElementById('info-panel'); if (p) p.style.display = 'block'; window.APP._rvtInfo(g); }, GID); info = await R.waitLine(/§RVT_INFO/, m1, 8e3); }
    res.rvt_info = info; res.shown = await pg.evaluate(() => { const b = document.querySelector('#info-rvt [data-rvt-info="Mark"] b'); return b ? b.textContent : null; });
    await R.mark('rvt_info', { line: info, shown: res.shown }); await R.hold(6e3);
    // 2D plans: GF, then Front elevation
    const m2 = R.slog.length; await pg.evaluate(() => window.open2DPlans()); await R.waitLine(/§GRID_MODE state=enter/, m2, 30e3); await R.hold(2500);
    await tap('#grid-overlay-panel .grid-view-btn[data-view="floor"]', true); res.gf = await R.waitLine(/§GRID_VIEW/, m2, 30e3); await R.mark('plan_gf', { line: res.gf }); await R.hold(4500);
    const m3 = R.slog.length; await tap('#grid-overlay-panel .grid-view-btn[data-view="front"]', true); res.front = await R.waitLine(/§GRID_VIEW contours=elevation/, m3, 30e3); await R.mark('elev_front', { line: res.front }); await R.hold(4500);
    await pg.evaluate(() => window.open2DPlans()); await R.hold(2e3);
    // 4D
    const m4 = R.slog.length; await pg.evaluate(() => window.toggleTimeMachine()); res.tm = await R.waitLine(/§TIME_MACHINE ON/, m4, 60e3); await R.mark('tm_on', { line: res.tm }); await R.hold(3e3);
    await tap('#tm-gantt', true); await R.hold(5e3); await R.mark('tm_gantt'); await pg.evaluate(() => window.toggleTimeMachine()); await R.hold(1500);
    // measure: a real double-click on a wall seen on screen
    await pg.evaluate(() => window.APP.toggleMeasure()); await R.hold(800);
    const mp = await pg.evaluate(() => { const A = window.APP, W = innerWidth, H = innerHeight; for (let j = 5; j < 9; j++) for (let i = 6; i < 14; i++) { const x = W * i / 20, y = H * j / 12, g = A.hoverGuidAt(x, y); if (g) { const c = (A.dbQuery('SELECT ifc_class FROM elements_meta WHERE guid=?', [g])[0] || [])[0]; if (/wall/i.test(c || '')) return [x, y, g, c]; } } return null; });
    const m5 = R.slog.length; if (mp) { await R.glide(mp[0], mp[1], 700); await pg.mouse.click(mp[0], mp[1], { clickCount: 2 }); }
    res.measure = await R.waitLine(/§MEASURE_ITEM/, m5, 10e3); res.measure_target = mp && mp[2]; await R.mark('measure', { line: res.measure, target: mp }); await R.hold(5e3);
    await pg.evaluate(() => { window.APP.clearMeasures && window.APP.clearMeasures(false); window.APP.toggleMeasure(); }); await R.hold(800);
    // clash: the 'c' shortcut → the matrix → its largest cell → the list's first row
    const m6 = R.slog.length; await pg.evaluate(() => window._shortcuts['c']()); await R.waitLine(/§CLASH_MATRIX shown/, m6, 60e3); await R.hold(2500);
    const cell = await pg.evaluate(() => { let best = null; document.querySelectorAll('[data-pair]').forEach(e => { const n = parseInt(e.textContent, 10) || 0; if (!best || n > best.n) best = { n, pair: e.getAttribute('data-pair') }; }); return best; });
    if (cell) await tap(`[data-pair="${cell.pair}"]`); res.clash_reveal = await R.waitLine(/§CLASH_REVEAL/, m6, 60e3); await R.hold(3e3);
    await tap('[data-clash-idx="0"]'); res.clash_view = await R.waitLine(/§CLASH_PAIR_VIEW/, m6, 20e3); await R.mark('clash', { cell, reveal: res.clash_reveal, view: res.clash_view }); await R.hold(5e3);
    // share
    const m7 = R.slog.length; await pg.evaluate(() => window.APP.quickShare()); res.share_preview = await R.waitLine(/§SHARE_PREVIEW shown|§SHARE_CLASH/, m7, 20e3);
    res.share_url = await pg.evaluate(() => window.APP.buildShareUrl()); const cam0 = await pg.evaluate(() => window.APP.camera.position.toArray()); await R.mark('share', { line: res.share_preview }); await R.hold(5e3);
    const R2 = await C.rig(br, base, OUT, 'D2'); await R2.pg.goto(res.share_url, { waitUntil: 'domcontentloaded' }); await R2.startRec();
    await R2.pg.waitForFunction(() => { try { return window.APP.db && window.APP.streaming === false; } catch (e) { return false; } }, { timeout: 240e3 }).catch(() => { }); await R2.hold(5e3);
    const cam1 = await R2.pg.evaluate(() => window.APP.camera.position.toArray()); res.share_dist_m = Math.hypot(cam0[0] - cam1[0], cam0[1] - cam1[1], cam0[2] - cam1[2]); await R2.mark('share_opened', { dist_m: res.share_dist_m }); await R2.hold(4e3); await R2.stopRec(); R2.save({});
    // 5D: Export ▸ cost5d (the click on the main page), the charts page filmed in its own page, money hidden
    await pg.bringToFront(); await pg.evaluate(() => { const o = document.getElementById('share-preview-overlay'); if (o) o.remove(); });
    await pg.evaluate(() => window.APP.openExportMenu()); await R.hold(1200); await tap('#v-export-panel .ve-row[data-key="cost5d"]'); await R.hold(2e3);
    res.boq_url = await pg.evaluate(() => window.__popup || null); await R.mark('cost5d_click', { url: res.boq_url });
    if (res.boq_url) { const R3 = await C.rig(br, base, OUT, 'D3'); await R3.pg.evaluateOnNewDocument(css => { document.addEventListener('DOMContentLoaded', () => { const s = document.createElement('style'); s.textContent = css; document.head.appendChild(s); console.log('§MASK css=' + JSON.stringify(css)); }); }, MONEY_CSS);
      await R3.pg.goto(new URL(res.boq_url.replace('&export=5d', ''), base + '/viewer/').href, { waitUntil: 'domcontentloaded' }); await R3.startRec();
      res.charts = await R3.waitLine(/§RENDER_CHARTS: done/, 0, 120e3);
      const n = await R3.pg.evaluate(() => document.querySelectorAll('#charts .chart-box.pie-chart').length);
      for (let i = 0; i < Math.min(n, 3); i++) { await R3.pg.evaluate(i => document.querySelectorAll('#charts .chart-box.pie-chart')[i].scrollIntoView({ block: 'center' }), i); await R3.hold(3500); }
      await R3.mark('charts', { line: res.charts, pies: n }); await R3.stopRec(); R3.save({ slog: R3.slog.filter(l => /§(RENDER|CHART|MASK)/.test(l)).slice(0, 80) }); res.mask = R3.slog.filter(l => /§MASK/.test(l)).length; }
  } catch (e) { console.log('§TAKE_D_ERROR ' + (e && e.message)); res.error = String(e && e.message); }
  await R.stopRec(); R.save({ res, slog: R.slog.filter(l => /§(RVT_|GRID_|TIME_MACHINE|MEASURE_ITEM|CLASH_|SHARE_|VIEWER_EXPORT|TAKE)/.test(l)).slice(0, 300), errs: R.errs.slice(0, 20), outside: R.outside.slice(0, 20) });
  console.log('§TAKE_D_RESULT ' + (res.error ? 'FAIL ' + res.error : 'OK') + ' ' + JSON.stringify(res).replace(/127\.0\.0\.1:\d+/g, 'HOST').slice(0, 2500));
  await br.close(); await S.close(); process.exit(0);
})();
