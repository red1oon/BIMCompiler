// ⚠ DO NOT REMOVE — Scope: prompts/FILM_SHOULDERS_OF_GIANTS.md §CAP C2 + "C2 measurement" (fills §TRUTH 3). Read cap_c2.log after the run.
// Hospital cold load from the local sandbox, recorded on the real GPU; prints §LOAD_TO_INTERACTIVE from the viewer's own § lines; then a short
// mouse orbit (the camera moves = interactive). usage: NODE_PATH=~/bim-ootb/tests/node_modules node cap_c2.js <outDir> [url]
const { open } = require('./cap_lib');
const OUT = process.argv[2], URL = process.argv[3] || 'http://localhost:8399/viewer/viewer.html?db=/buildings/Hospital_extracted.db';
(async () => {
  const c = await open('c2', OUT);
  await c.rec(); c.reset();
  await c.page.goto(URL, { waitUntil: 'load' });
  await c.renderer();
  const ms = {};
  const want = { meta: /§DB_META_LOADED/, boxes: /§BBOX_EARLY/, first_mesh: /§PROGRESSIVE_FLUSH/, all_meshes: /§CONTRACT_CHECK .*streamed=\d+ orphans=0/, oplog: /§KERNEL_OP committed .*BUILDING_OPEN/ };
  // the WebGL canvas = the largest visible canvas
  const glBox = async () => { const all = await c.page.$$('canvas'); let best = null;
    for (const e of all) { const b = await e.boundingBox(); if (b && b.width > 0 && (!best || b.width * b.height > best.width * best.height)) best = b; } return best; };
  let zoomed = false;
  for (const [k, re] of Object.entries(want)) {
    const h = await c.waitLine(re, 180000); ms[k] = h ? h[0] : null; c.log(`§C2_MILESTONE ${k}=${h ? h[0].toFixed(2) + 's' : 'MISSING'} ${h ? h[1].slice(0, 160) : ''}`);
    if (k === 'boxes' && h && !zoomed) {   // you can move while it loads: wheel in towards the building (CAP_ZOOM notches, default 6)
      const tq = c.T(); const bb = await glBox(); zoomed = true; c.log(`§C2_QUERY_LAG canvas lookup asked=${tq.toFixed(2)}s answered=${c.T().toFixed(2)}s (a page query while meshes stream)`);
      // input lag while meshes stream: CDP acks a mouse event only after the tab's main thread handled it
      if (bb) { const ts = c.T(); await c.page.mouse.move(bb.x + bb.width / 2, bb.y + bb.height / 2); const ta = c.T();
        c.log(`§C2_INPUT_LAG first_input sent=${ts.toFixed(2)}s handled=${ta.toFixed(2)}s lag=${(ta - ts).toFixed(2)}s (while meshes stream)`); const n = +(process.env.CAP_ZOOM || 6);
        for (let i = 0; i < n; i++) { const tw = c.T(); await c.page.mouse.wheel(0, -240); c.log(`§C2_WHEEL i=${i} sent=${tw.toFixed(2)}s handled=${c.T().toFixed(2)}s`); await c.page.waitForTimeout(120); } c.log(`§C2_ZOOM notches=${n} t=${c.T().toFixed(2)}s`); }
      else c.log('§C2_ZOOM no canvas');
    }
  }
  const posMiss = c.lines.some(([, s]) => /§POSITIONS_MISS/.test(s)), cacheHit = c.lines.find(([, s]) => /§GEO_CACHE_CHECK/.test(s));
  const contract = (c.lines.find(([, s]) => want.all_meshes.test(s)) || [0, ''])[1], n = (contract.match(/streamed=(\d+)/) || [])[1];
  const f = v => v == null ? 'MISSING' : v.toFixed(1);
  const verdict = Object.values(ms).every(v => v != null) ? 'MEASURED' : 'INCONCLUSIVE';
  c.log(`§LOAD_TO_INTERACTIVE Hospital ${verdict} meta=${f(ms.meta)}s boxes=${f(ms.boxes)}s first_mesh=${f(ms.first_mesh)}s all_meshes=${f(ms.all_meshes)}s oplog=${f(ms.oplog)}s elements=${n} ` +
        `cond: local static server :8399, cold (${cacheHit ? cacheHit[1].match(/hit=\w+/)[0] : 'cache ?'}), positions.bin=${posMiss ? 'absent' : 'used'}, recorded=yes, date=${new Date().toISOString().slice(0, 10)}`);
  // interactive: a slow drag-orbit on the canvas, 6 s
  await c.page.waitForTimeout(1500);
  const bb = await glBox();
  if (bb) {
    const cx = bb.x + bb.width / 2, cy = bb.y + bb.height / 2;
    await c.page.mouse.move(cx, cy); await c.page.mouse.down();
    for (let i = 1; i <= 120; i++) { await c.page.mouse.move(cx + i * 3, cy - i * 0.4); await c.page.waitForTimeout(50); }
    await c.page.mouse.up(); c.log(`§C2_ORBIT drag=360px t=${c.T().toFixed(2)}s`);
  } else c.log('§C2_ORBIT no canvas');
  await c.page.waitForTimeout(2000);
  await c.close(1.0);
})();
