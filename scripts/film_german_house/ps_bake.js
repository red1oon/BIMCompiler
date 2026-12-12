// ⚠ DO NOT REMOVE — POSTSCRIPT film (prompts/FILM_GERMAN_HOUSE.md §PS SPEC): Alt+S stills of ONE converted catalogue house. The real Viewer, the real Alt+S key (as
// bim-ootb viewer/tests/smoke_alts.js: headless on the NVIDIA EGL GPU), the house's exported Viewer DB. Owner's go 2026-12-12 ("Perhaps some Alt-S bake stills").
// RUN under `flock /tmp/claude-1000/gpu.lock`, only with free VRAM (feedback: a headless GPU render beside red1's live tab can kill it). One render at a time.
// Prints §GI_STILL / §FAULT lines and §PS_BAKE per pose; 0 shader errors / context lost / page errors or it says FAIL.
// usage: OO=<ootb wt> node ps_bake.js <viewer.db> <out dir> [turns=0,0.9]
'use strict';
const fs = require('fs'), path = require('path'), http = require('http');
const puppeteer = require(path.join(process.env.HOME, 'bim-compiler', 'node_modules', 'puppeteer')), sleep = ms => new Promise(r => setTimeout(r, ms));
const OO = process.env.OO, DB = path.resolve(process.argv[2]), OUT = path.resolve(process.argv[3]), TURNS = (process.argv[4] || '0,0.9').split(',').map(Number); fs.mkdirSync(OUT, { recursive: true });
const MIME = { '.html': 'text/html', '.js': 'text/javascript', '.mjs': 'text/javascript', '.wasm': 'application/wasm', '.json': 'application/json', '.css': 'text/css', '.png': 'image/png', '.svg': 'image/svg+xml', '.db': 'application/octet-stream', '.hdr': 'application/octet-stream', '.ktx2': 'application/octet-stream' };
(async () => {
  const srv = http.createServer((q, s) => { const p = decodeURIComponent(q.url.split('?')[0]); const f = p === '/buildings/ps_house.db' ? DB : path.join(OO, p); fs.readFile(f, (e, b) => { if (e) { s.writeHead(404); s.end(); return; } s.writeHead(200, { 'Content-Type': MIME[path.extname(f)] || 'application/octet-stream' }); s.end(b); }); });
  await new Promise(r => srv.listen(0, '127.0.0.1', r)); const port = srv.address().port; const T0 = Date.now();
  const b = await puppeteer.launch({ headless: true, protocolTimeout: 900000, env: Object.assign({}, process.env, { __EGL_VENDOR_LIBRARY_FILENAMES: '/usr/share/glvnd/egl_vendor.d/10_nvidia.json' }), args: ['--no-sandbox', '--use-angle=gl-egl', '--ignore-gpu-blocklist', '--window-size=1940,1180'] });
  const p = await b.newPage(); await p.setViewport({ width: 1920, height: 1080 }); const L = []; let se = 0, cl = 0, pe = 0;
  p.on('console', m => { const t = m.text(); L.push(t); if (/Shader Error/.test(t)) se++; if (/Context Lost|CONTEXT_LOST/i.test(t)) cl++; }); p.on('pageerror', e => { pe++; console.log('PAGEERROR ' + e.message.slice(0, 200)); });
  await p.goto('http://127.0.0.1:' + port + '/viewer/viewer.html?db=/buildings/ps_house.db', { waitUntil: 'domcontentloaded' });
  let t = ''; for (let i = 0; i < 240; i++) { await sleep(1000); t = await p.evaluate(() => document.body.innerText.replace(/\s+/g, ' ').slice(0, 200)); if (/DONE/.test(t)) break; }
  console.log('§PS_BAKE_LOADED ' + (t.match(/DONE[^.]*\./) || [t.slice(0, 80)])[0]); await sleep(2500);
  // frame the HOUSE (the home view takes in the whole site): the box of the building's own meshes, the camera kept on its home bearing
  const home = await p.evaluate(() => { const A = window.APP, T = window.THREE, box = new T.Box3(); A.collectMeshes(o => o.isMesh && o.userData && (o.userData.guid || o.userData.isBatched)).forEach(m => box.expandByObject(m));   // the building's own meshes: per-element (guid, as A.zoomToGuids in viewer/diff.js) or the storey batches (isBatched: a small house is drawn batched, measured)
    const c = box.getCenter(new T.Vector3()), r = box.getSize(new T.Vector3()).length(), dir = A.camera.position.clone().sub(A.controls.target).normalize();
    const cam = c.clone().addScaledVector(dir, r * 1.25); return { cam: cam.toArray(), tgt: c.toArray(), up: A.camera.up.toArray(), box: [box.min.toArray(), box.max.toArray()] }; });
  console.log('§PS_BAKE_MESHES ' + JSON.stringify(await p.evaluate(() => { const A = window.APP, all = A.collectMeshes ? A.collectMeshes(o => o.isMesh) : [], keys = {}; all.slice(0, 400).forEach(m => Object.keys(m.userData || {}).forEach(k => keys[k] = (keys[k] || 0) + 1));
    let sc = 0; A.scene.traverse(o => { if (o.isMesh || o.isInstancedMesh) sc++; }); return { collect: all.length, sceneMeshes: sc, userDataKeys: keys, hasCollect: typeof A.collectMeshes }; })).slice(0, 600));
  console.log('§PS_BAKE_FRAME ' + JSON.stringify(home).slice(0, 300));
  for (const [k, turn] of TURNS.entries()) {
    await p.evaluate((h, turn) => { const A = window.APP, T = window.THREE, c = new T.Vector3().fromArray(h.cam), g = new T.Vector3().fromArray(h.tgt), up = new T.Vector3().fromArray(h.up).normalize();
      c.sub(g).applyAxisAngle(up, turn).add(g); A.camera.position.copy(c); A.controls.target.copy(g); A.controls.update(); }, home, turn);
    await sleep(800); const n0 = L.length;
    await p.keyboard.down('Alt'); await p.keyboard.press('s'); await p.keyboard.up('Alt');
    for (let i = 0; i < 300 && !L.slice(n0).some(x => /§GI_STILL result|§GI_STILL_FAIL|§GI_STILL_OFF/.test(x)); i++) await sleep(1000);
    await sleep(1500); const f = path.join(OUT, 'bake_' + k + '.png'); await p.screenshot({ path: f });
    L.slice(n0).filter(x => /§GI_STILL|§FAULT|§METER camera/.test(x)).slice(-4).forEach(x => console.log('  ' + x.slice(0, 260)));
    console.log('§PS_BAKE pose=' + k + ' turn=' + turn + ' -> ' + f);
    await p.keyboard.press('Escape'); await sleep(1500);
  }
  console.log('§PS_BAKE_RESULT ' + ((se || cl || pe) ? 'FAIL' : 'PASS') + ' shaderError=' + se + ' contextLost=' + cl + ' pageError=' + pe + ' secs=' + ((Date.now() - T0) / 1000).toFixed(0));
  await b.close(); srv.close(); if (se || cl || pe) process.exitCode = 2;
})().catch(e => { console.log('§PS_BAKE crash ' + e.message.slice(0, 300)); process.exit(1); });
