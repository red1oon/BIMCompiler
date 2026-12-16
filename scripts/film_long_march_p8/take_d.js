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
// any element whose own text reads as an amount (1,234.56 · 1234.50 · MYR 12) is hidden; re-run on every DOM change; the count logged as §MASK (over-masking a quantity is safe)
const MONEY_JS = `(function(){var RE=/(^|[^\\d.])(\\d{1,3}(,\\d{3})+(\\.\\d+)?|\\d+\\.\\d{2})(?!\\d)|\\b(MYR|RM|USD|EUR|\\$)\\s*\\d/;var n=0,last=-1;function scan(){var w=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT);var t;while((t=w.nextNode())){var e=t.parentElement;if(!e||e.__mk)continue;if(RE.test(t.nodeValue)){e.style.setProperty('visibility','hidden','important');e.__mk=1;n++;}}document.querySelectorAll('input').forEach(function(i){if(!i.__mk&&RE.test(i.value||'')){i.style.setProperty('visibility','hidden','important');i.__mk=1;n++;}});if(n!==last){last=n;console.log('§MASK erp hidden='+n);}}document.addEventListener('DOMContentLoaded',function(){scan();new MutationObserver(scan).observe(document.body,{subtree:true,childList:true,characterData:true});setInterval(scan,500);});})();`;
const MONEY_CSS = '#info, .total-row, .chart-box.full, #carbon6d, #find-selected-cost, #info-cost, #tm-dash-col, #tm-var-box { visibility: hidden !important; }';
(async () => {
  const S = await C.serve(OO, 0), base = 'http://127.0.0.1:' + S.port;
  const br = await C.launch({ udd: path.join(OUT, 'udd') }); const R = await C.rig(br, base, OUT, 'D'), pg = R.pg; const res = {};
  const at = async (sel) => pg.evaluate(s => { const e = document.querySelector(s); if (!e || !e.offsetParent) return null; const r = e.getBoundingClientRect(); return [r.x + r.width / 2, r.y + r.height / 2]; }, sel);
  const tap = async (sel, ptr) => { const p = await at(sel); if (!p) { console.log('§TAKE_D_MISS ' + sel); return false; } await R.glide(p[0], p[1], 600); await R.hold(200);
    if (ptr) await pg.evaluate(s => document.querySelector(s).dispatchEvent(new PointerEvent('pointerup', { bubbles: true })), sel); else await R.press(); return true; };
  try {
    await pg.evaluateOnNewDocument(() => { try { delete window.showOpenFilePicker; } catch (e) { } window.open = function (u) { console.log('§TAKE_POPUP ' + u); window.__popup = String(u); return null; }; });
    await pg.evaluateOnNewDocument(() => { document.addEventListener('DOMContentLoaded', () => { const s = document.createElement('style'); s.textContent = '#tm-dash-col, [id^="tm-dash"], #tm-var-box, #find-selected-cost, #info-cost { visibility: hidden !important; }'; document.head.appendChild(s); console.log('§MASK viewer css=tm-dash*,tm-var-box,find-selected-cost,info-cost'); }); });
    await pg.goto(base + '/viewer/viewer.html', { waitUntil: 'domcontentloaded', timeout: 120e3 });
    await pg.waitForFunction(() => window.APP && typeof window.APP.openModelDb === 'function', { timeout: 120e3 });
    await R.startRec(); await R.hold(1500); await R.mark('boot');
    const mergeWatch = setInterval(async () => { try { const r = await at('#merge-new-btn'); if (r) await pg.click('#merge-new-btn'); } catch (e) { } }, 800);
    const [fc] = await Promise.all([pg.waitForFileChooser({ timeout: 30e3 }), pg.evaluate(() => window.APP.openModelDb())]); await fc.accept([EDITED]); await R.mark('picked');
    const mm = R.slog.length; await R.waitLine(/§RVT_OPEN_YELLOW_SHOWN|§RVT_OPEN_FAIL/, mm, 600e3); clearInterval(mergeWatch);
    await R.stopRec(); await R.startRec();   // the page reloads at ?db=…: the screencast is restarted on the new document (logged by §TAKE_CLOCK)
    await pg.waitForFunction(() => { try { return window.APP.db && window.APP.streaming === false && window.APP.dbQuery('SELECT COUNT(*) FROM elements_meta')[0][0] > 0; } catch (e) { return false; } }, { timeout: 300e3 });
    await R.hold(3e3); res.elements = await pg.evaluate(() => window.APP.dbQuery('SELECT COUNT(*) FROM elements_meta')[0][0]); await R.mark('reopened', { elements: res.elements });
    { const b64 = await pg.evaluate(() => { const b = window.APP.db.export(); let s = ''; for (let i = 0; i < b.length; i += 32768) s += String.fromCharCode.apply(null, b.subarray(i, i + 32768)); return btoa(s); });   // take E opens the SAME reopened building on the phone
      fs.writeFileSync(path.join(OUT, 'edited_viewer.db'), Buffer.from(b64, 'base64')); console.log('§TAKE_D_EXPORT db_bytes=' + Buffer.from(b64, 'base64').length); }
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
    if (res.boq_url) { const R3 = await C.rig(br, base, OUT, 'D3'); await R3.pg.evaluateOnNewDocument(css => { document.addEventListener('DOMContentLoaded', () => { const s = document.createElement('style'); s.textContent = css; document.head.appendChild(s); console.log('§MASK css=' + JSON.stringify(css)); }); }, MONEY_CSS); await R3.pg.evaluateOnNewDocument((src) => { eval(src); }, MONEY_JS);
      await R3.pg.goto(new URL(res.boq_url.replace('&export=5d', ''), base + '/viewer/').href, { waitUntil: 'domcontentloaded' }); await R3.startRec();
      res.charts = await R3.waitLine(/§RENDER_CHARTS: done/, 0, 120e3);
      res.chart_mask = await R3.pg.evaluate(() => { const hid = [], kept = []; document.querySelectorAll('.chart-box').forEach(b => { if (b.classList.contains('pie-chart') && !/\d{1,3}(,\d{3})+|\$\s?\d/.test(b.innerText || '')) { kept.push('pie: ' + ((b.querySelector('h1,h2,h3,h4,.chart-title') || {}).textContent || '').trim().slice(0, 34)); return; }   // a pie draws shares, no figure: kept
      const h = (b.querySelector('h1,h2,h3,h4,.chart-title,canvas[aria-label]') || {}); const tt = (h.textContent || h.getAttribute && h.getAttribute('aria-label') || '') + ' ' + (b.getAttribute('data-title') || '') + ' ' + (b.id || ''); if (/cost|budget|amount|value|price|carbon|\$|USD|MYR|RM\b/i.test(tt) || /cost|price/i.test(b.innerText || '')) { b.style.setProperty('visibility', 'hidden', 'important'); hid.push(tt.trim().slice(0, 40)); } else kept.push(tt.trim().slice(0, 40)); }); console.log('§MASK charts hidden=' + hid.length + ' ' + JSON.stringify(hid) + ' kept=' + JSON.stringify(kept)); return { hid, kept }; });
      const n = await R3.pg.evaluate(() => document.querySelectorAll('#charts .chart-box.pie-chart').length);
      for (let i = 0; i < Math.min(n, 3); i++) { await R3.pg.evaluate(i => document.querySelectorAll('#charts .chart-box.pie-chart')[i].scrollIntoView({ block: 'center' }), i); await R3.hold(3500); }
      await R3.mark('charts', { line: res.charts, pies: n }); await R3.stopRec(); R3.save({ slog: R3.slog.filter(l => /§(RENDER|CHART|MASK)/.test(l)).slice(0, 80) }); res.mask = R3.slog.filter(l => /§MASK/.test(l)).length; }
    // ERP dashboard (v1b, handoff entry point): Find ('f') → the whole model as the Find scope (APP.applyFindScope = the Viewer's own select entry, as W-COST-ONE-BASIS)
    // → "› ERP" (#find-erp-btn, §PROJ_PUSH) → "open ↗" (#find-erp-open) = the Project Order in the ERP window, filmed in its own page.
    // 5D rule: NO money on screen — the Find bar cost / info cost / status hidden by CSS, and in the ERP page every text that reads as an amount hidden by MONEY_JS (both logged §MASK).
    await pg.bringToFront(); await pg.addStyleTag({ content: '#find-selected-cost, #info-cost, #status { visibility: hidden !important; }' }).catch(() => { }); console.log('§MASK viewer css=#find-selected-cost,#info-cost,#status');
    await pg.mouse.click(960, 640).catch(() => { }); await R.hold(300); await pg.keyboard.press('f'); await R.hold(2e3);
    const m8 = R.slog.length; await pg.evaluate(() => { const A = window.APP; A.applyFindScope(A.dbQuery('SELECT guid FROM elements_meta').map(r => r[0]).join(',')); });
    res.find_cost = await R.waitLine(/§FIND_COST/, m8, 30e3); await R.mark('erp_find', { scoped: !!res.find_cost }); await R.hold(2500);
    await tap('#find-erp-btn'); res.push = await R.waitLine(/§PROJ_PUSH project=/, m8, 120e3);
    for (let i = 0; i < 40; i++) { res.erp_href = await pg.evaluate(() => { const a = document.getElementById('find-erp-open'); return a && a.offsetParent ? a.getAttribute('href') : null; }); if (res.erp_href) break; await R.hold(250); }
    await R.mark('erp_push', { push: res.push ? res.push.replace(/plannedAmt=\S+/, 'plannedAmt=MASKED') : null, href: !!res.erp_href }); await R.hold(3e3);
    if (res.erp_href) { const R4 = await C.rig(br, base, OUT, 'D4');
      await R4.pg.evaluateOnNewDocument((src) => { eval(src); }, MONEY_JS);
      await R4.pg.goto(new URL(res.erp_href, base + '/viewer/').href, { waitUntil: 'domcontentloaded', timeout: 120e3 }); await R4.startRec();
      await R4.hold(3e3); const u = await R4.pg.evaluate(() => { const us = Array.from(document.querySelectorAll('.idmp-login-user:not(.disabled)')).filter(x => x.offsetParent); const e = us.find(x => /GardenAdmin/.test(x.textContent)) || us.find(x => /Garden/.test(x.textContent)) || us[0]; if (!e) return null; console.log('§TAKE_D erp user=' + e.textContent.trim().slice(0, 30) + ' of ' + us.length + ' with roles'); const r = e.getBoundingClientRect(); return [r.x + r.width / 2, r.y + r.height / 2]; });
      if (u) { await R4.glide(u[0], u[1], 700); await R4.press(); await R4.mark('erp_login'); console.log('§TAKE_D erp login user clicked'); } else console.log('§TAKE_D erp no login list (already signed in?)');
      for (let i = 0; i < 6; i++) { const w = await R4.waitLine(/§IDEMPIERE window=|§OPEN-MODE window=/, 0, 4e3); if (w) { res.erp_window = w; break; }
        const b = await R4.pg.evaluate(() => { const e = [document.getElementById('idmp-login-ok')].concat(Array.from(document.querySelectorAll('button'))).find(x => x && x.offsetParent && (x.id === 'idmp-login-ok' || /^(OK|Login|Log in|Sign in|Continue)$/i.test(x.textContent.trim()))); if (!e) return null; const r = e.getBoundingClientRect(); return [r.x + r.width / 2, r.y + r.height / 2, e.textContent.trim()]; });
        if (b) { await R4.glide(b[0], b[1], 500); await R4.press(); console.log('§TAKE_D erp clicked ' + b[2]); } }
      await R4.hold(6e3); res.erp_rows = await R4.pg.evaluate(() => document.querySelectorAll('tr').length).catch(() => null);
      await R4.mark('erp_window', { rows: res.erp_rows }); await R4.hold(6e3); await R4.stopRec();
      res.erp_mask = R4.slog.filter(l => /§MASK/.test(l)).slice(-1)[0] || null; R4.save({ slog: R4.slog.filter(l => /§(MASK|ERP|PROJ|WIN|AD_|IDEMPIERE|OPEN-MODE|LOGIN)/.test(l)).slice(0, 80) }); }
  } catch (e) { console.log('§TAKE_D_ERROR ' + (e && e.message)); res.error = String(e && e.message); }
  for (const k of ['find_cost', 'push']) if (res[k]) res[k] = res[k].replace(/(costExact|cost|plannedAmt)=\S+/g, '$1=MASKED');
  await R.stopRec(); R.save({ res, slog: R.slog.filter(l => /§(RVT_|GRID_|TIME_MACHINE|MEASURE_ITEM|CLASH_|SHARE_|VIEWER_EXPORT|TAKE)/.test(l)).slice(0, 300), errs: R.errs.slice(0, 20), outside: R.outside.slice(0, 20) });
  console.log('§TAKE_D_RESULT ' + (res.error ? 'FAIL ' + res.error : 'OK') + ' ' + JSON.stringify(res).replace(/127\.0\.0\.1:\d+/g, 'HOST').slice(0, 2500));
  await br.close(); await S.close(); process.exit(0);
})();
