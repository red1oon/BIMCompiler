// ⚠ DO NOT REMOVE — POSTSCRIPT v2 (prompts/FILM_GERMAN_HOUSE.md §PS v2): ONE 5-second take per converted catalogue house in the real Viewer (NVIDIA GPU, as
// viewer/tests/smoke_alts.js): Measure ON (A.toggleMeasure) + right-click on open sky = the Viewer's own "Whole Building" card (measure.js handleMeasureRightClick:
// volume, floor, height, class counts, from the DB), then a fly around the house that ends inside at eye height. The camera is stepped per frame (120 frames @ 24 fps),
// each frame a screenshot: the take is exactly 5 s. Owner 2026-12-12: "direct those 4 houses opened in Viewer, a fly around up till inside, compact good angle
// single takes, 5 secs each, with Measure ON that shows right away their stats". Run under flock /tmp/claude-1000/gpu.lock. Read the § lines.
// usage: OO=<ootb wt> node ps_fly.js <viewer.db> <out dir>
'use strict';
const fs = require('fs'), path = require('path'), http = require('http');
const puppeteer = require(path.join(process.env.HOME, 'bim-compiler', 'node_modules', 'puppeteer')), sleep = ms => new Promise(r => setTimeout(r, ms));
const OO = process.env.OO, DB = path.resolve(process.argv[2]), OUT = path.resolve(process.argv[3]), N = 120; fs.mkdirSync(OUT, { recursive: true });
const MIME = { '.html': 'text/html', '.js': 'text/javascript', '.mjs': 'text/javascript', '.wasm': 'application/wasm', '.json': 'application/json', '.css': 'text/css', '.png': 'image/png', '.svg': 'image/svg+xml', '.db': 'application/octet-stream' };
(async () => {
  const srv = http.createServer((q, s) => { const p = decodeURIComponent(q.url.split('?')[0]); const f = p === '/buildings/ps_house.db' ? DB : path.join(OO, p); fs.readFile(f, (e, b) => { if (e) { s.writeHead(404); s.end(); return; } s.writeHead(200, { 'Content-Type': MIME[path.extname(f)] || 'application/octet-stream' }); s.end(b); }); });
  await new Promise(r => srv.listen(0, '127.0.0.1', r)); const port = srv.address().port;
  const b = await puppeteer.launch({ headless: true, protocolTimeout: 900000, env: Object.assign({}, process.env, { __EGL_VENDOR_LIBRARY_FILENAMES: '/usr/share/glvnd/egl_vendor.d/10_nvidia.json' }), args: ['--no-sandbox', '--use-angle=gl-egl', '--ignore-gpu-blocklist', '--window-size=1940,1180'] });
  const p = await b.newPage(); await p.setViewport({ width: 1920, height: 1080 }); const L = []; let pe = 0, cl = 0;
  p.on('console', m => { const t = m.text(); L.push(t); if (/Context Lost|CONTEXT_LOST/i.test(t)) cl++; }); p.on('pageerror', e => { pe++; console.log('PAGEERROR ' + e.message.slice(0, 200)); });
  await p.goto('http://127.0.0.1:' + port + '/viewer/viewer.html?db=/buildings/ps_house.db', { waitUntil: 'domcontentloaded' });
  let t = ''; for (let i = 0; i < 240; i++) { await sleep(1000); t = await p.evaluate(() => document.body.innerText.replace(/\s+/g, ' ').slice(0, 200)); if (/DONE/.test(t)) break; }
  console.log('§PS_FLY_LOADED ' + (t.match(/DONE[^.]*\./) || [t.slice(0, 80)])[0]); await sleep(2000);
  // the house box (storey batches, as ps_bake.js), y-up
  const box = await p.evaluate(() => { const A = window.APP, T = window.THREE, bx = new T.Box3(); A.collectMeshes(o => o.isMesh && o.userData && (o.userData.guid || o.userData.isBatched)).forEach(m => bx.expandByObject(m)); return { min: bx.min.toArray(), max: bx.max.toArray() }; });
  const c = [0, 1, 2].map(k => (box.min[k] + box.max[k]) / 2), sz = [0, 1, 2].map(k => box.max[k] - box.min[k]), R = Math.hypot(sz[0], sz[2]) * 0.85, eye = box.min[1] + 1.6;
  // the inside end point: the eye-height spot with the most free room around it, found by the page's own raycaster (8 directions from a grid of candidates);
  // the camera looks along the longest free direction. (A fixed offset ended two takes inside a wall, measured 2026-12-12.)
  const inside = await p.evaluate((mn, mx, eye) => { const A = window.APP, T = window.THREE, ms = A.collectMeshes(o => o.isMesh && o.userData && (o.userData.guid || o.userData.isBatched)), rc = new T.Raycaster(); let best = null;
    for (let i = 1; i < 8; i++) for (let j = 1; j < 8; j++) { const o = new T.Vector3(mn[0] + (mx[0] - mn[0]) * i / 8, eye, mn[2] + (mx[2] - mn[2]) * j / 8); let lo = 1e9, far = null, fd = 0;
      for (let k = 0; k < 8; k++) { const d = new T.Vector3(Math.cos(k * Math.PI / 4), 0, Math.sin(k * Math.PI / 4)); rc.set(o, d); rc.far = 30; const h = rc.intersectObjects(ms, false); const dist = h.length ? h[0].distance : 30; lo = Math.min(lo, dist); if (dist > fd && dist < 30) { fd = dist; far = d; } }
      if (lo < 30 && (!best || lo > best.lo)) best = { p: o.toArray(), lo, look: far ? o.clone().addScaledVector(far, fd).toArray() : null }; }
    return best; }, box.min, box.max, eye);
  console.log('§PS_FLY_INSIDE ' + JSON.stringify(inside));
  console.log('§PS_FLY_BOX ' + JSON.stringify({ c: c.map(v => +v.toFixed(2)), size: sz.map(v => +v.toFixed(2)), eye: +eye.toFixed(2) }));
  const pose = async k => p.evaluate((k, N, c, R, eye, sz, IN) => { const A = window.APP, u = k / (N - 1), e = u * u * (3 - 2 * u);
    // 0..0.6: a quarter-plus turn around the house at roof height; 0.6..1: down and in, ending at eye height inside, looking across the rooms
    let x, y, z, tx, ty, tz; const a0 = 0.7, a1 = a0 + 1.9;
    if (u < 0.6) { const v = u / 0.6, a = a0 + (a1 - a0) * v; x = c[0] + R * Math.cos(a); z = c[2] + R * Math.sin(a); y = c[1] + sz[1] * 0.9; tx = c[0]; ty = c[1] - sz[1] * 0.1; tz = c[2]; }
    else { const v = (u - 0.6) / 0.4, s = v * v * (3 - 2 * v), sx = c[0] + R * Math.cos(a1), sz_ = c[2] + R * Math.sin(a1), sy = c[1] + sz[1] * 0.9, ex = c[0] + 0.15 * R * Math.cos(a1), ez = c[2] + 0.15 * R * Math.sin(a1);
      const E = IN ? IN.p : [ex, eye, ez], K = IN && IN.look ? IN.look : [c[0] - 0.6 * R * Math.cos(a1), eye, c[2] - 0.6 * R * Math.sin(a1)];
      x = sx + (E[0] - sx) * s; z = sz_ + (E[2] - sz_) * s; y = sy + (E[1] - sy) * s; tx = c[0] + (K[0] - c[0]) * s; tz = c[2] + (K[2] - c[2]) * s; ty = (c[1] - sz[1] * 0.1) * (1 - s) + K[1] * s; }
    A.camera.up.set(0, 1, 0); A.camera.position.set(x, y, z); A.controls.target.set(tx, ty, tz); A.controls.update(); if (A.markDirty) A.markDirty(); }, k, N, c, R, eye, sz, inside);
  await pose(0); await sleep(800);
  // Measure ON + right-click on open sky (top of the frame, nothing hit) = the Viewer's Whole Building card
  await p.evaluate(() => { if (!window.APP.measureActive) window.APP.toggleMeasure(); }); await sleep(300);
  await p.mouse.click(960, 60, { button: 'right' }); await sleep(1500);
  const card = await p.evaluate(() => { const d = window.APP._infoCardDiv; return d ? d.innerText.replace(/\s+/g, ' ').slice(0, 300) : null; });
  console.log('§PS_FLY_MEASURE_CARD ' + card);
  await p.evaluate(() => { const d = window.APP._infoCardDiv; if (d) { d.style.left = '24px'; d.style.top = '90px'; d.style.transformOrigin = 'top left'; d.style.transform = 'scale(1.8)'; } });   // readable at film size (picture only)
  // AFTER the card (a visible ground plane would take the right-click and give a storey card, measured 2026-12-12)
  // the Viewer's own switches (owner 2026-12-12: "u can put Night mode on abit, mix with sHadow ground"): MODE=day -> shadow ground; MODE=night -> shadow ground + Night
  const MODE = process.env.MODE || 'day';
  await p.evaluate(() => { if (window.APP.toggleShadow) window.APP.toggleShadow(); }); await sleep(2500);
  if (MODE === 'night') { await p.evaluate(() => { if (window.APP.toggleNightMode) window.APP.toggleNightMode(); if (window.APP._sky) window.APP._sky.visible = false; if (window.APP.markDirty) window.APP.markDirty(); }); await sleep(1500); }   // the day sky hidden at night (the picture only)
  console.log('§PS_FLY_MODE ' + MODE + ' ' + (L.filter(x => /§SHADOW_GROUND|§NIGHT|night/i.test(x)).slice(-3).join(' | ').slice(0, 300)));
  await sleep(800);
   // the card parked top-left, clear of the house
  for (let k = 0; k < N; k++) { await pose(k); await p.evaluate(() => new Promise(r => requestAnimationFrame(() => requestAnimationFrame(r)))); await p.screenshot({ path: path.join(OUT, String(k).padStart(3, '0') + '.jpg'), type: 'jpeg', quality: 92 }); }
  console.log('§PS_FLY frames=' + N + ' -> ' + OUT);
  console.log('§PS_FLY_RESULT ' + ((pe || cl) ? 'FAIL' : 'PASS') + ' pageError=' + pe + ' contextLost=' + cl + ' measure_card=' + (card ? 'yes' : 'NO'));
  await b.close(); srv.close(); if (pe || cl || !card) process.exitCode = 2;
})().catch(e => { console.log('§PS_FLY crash ' + e.message.slice(0, 300)); process.exit(1); });
