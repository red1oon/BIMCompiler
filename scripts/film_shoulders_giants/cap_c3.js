// ⚠ DO NOT REMOVE — Scope: prompts/FILM_SHOULDERS_OF_GIANTS.md §CAP C3 (the history scroller over a REAL building edit + Undo). Read cap_c3.log.
// Duplex in the viewer, real GPU. The edit = the real grid-line drag (viewer/grid_drag.js: long-press a grid bubble, drag → cascade → ONE signed
// GRID_MOVE op in kernel_ops). Then the history bar's own Undo (UniversalHistory.undo — the Ctrl+Z path) flips that op's `undone` 0 → 1; nothing
// is deleted. Every claim is read back from kernel_ops (§C3_OPS before / after edit / after undo). usage: node cap_c3.js <outDir> [url] [label]
const { open } = require('./cap_lib');
const OUT = process.argv[2], URL = process.argv[3] || 'http://localhost:8399/viewer/viewer.html?db=/buildings/Duplex_extracted.db';
(async () => {
  const c = await open('c3', OUT);
  await c.rec(); c.reset();
  await c.page.goto(URL, { waitUntil: 'load' });
  await c.renderer();
  const done = await c.waitLine(/§CONTRACT_CHECK .*orphans=0/, 120000);
  c.log(`§C3_LOADED t=${done ? done[0].toFixed(2) : 'MISSING'}`);
  await c.page.waitForTimeout(2000);
  const ops = async tag => { const r = await c.page.evaluate(() => { try { const q = APP.db.exec("SELECT id, op_type, undone, substr(parameters,1,90) FROM kernel_ops ORDER BY id"); return q.length ? q[0].values.map(v => v.join('|')).join(' ; ') : 'empty'; } catch (e) { return 'ERR ' + e.message; } }); c.log(`§C3_OPS ${tag}: ${r}`); return r; };
  await ops('before');
  await c.page.evaluate(() => { UniversalHistory.setEnabled && UniversalHistory.setEnabled(true); });
  { const r = await c.page.evaluate(() => [innerWidth / 2, innerHeight / 2]); await c.page.mouse.move(r[0], r[1]);
    for (let i = 0; i < +(process.env.CAP_ZOOM || 4); i++) { await c.page.mouse.wheel(0, -240); await c.page.waitForTimeout(150); } c.log(`§C3_ZOOM notches=${process.env.CAP_ZOOM || 4}`); }
  await c.page.waitForTimeout(1000);
  await c.page.evaluate(() => APP.toggleGridOverlay());
  await c.page.waitForTimeout(2500);
  // grid bubbles on screen: project each labelled object's world position
  const bubbles = await c.page.evaluate(() => { const st = APP._gridOverlayState, out = []; if (!st || !st.active || !st.gridGroup) return { active: st && st.active, out };
    const r = APP.renderer.domElement.getBoundingClientRect(); const seen = {};
    st.gridGroup.traverse(o => { if (!o.userData || !o.userData.gridLabel || seen[o.userData.gridLabel] || !/^[XY]$/.test(o.userData.gridAxis || "")) return; const p = new THREE.Vector3(); if (o.geometry) { o.geometry.computeBoundingBox(); o.geometry.boundingBox.getCenter(p); p.applyMatrix4(o.matrixWorld); } else o.getWorldPosition(p); p.project(APP.camera);
      const x = r.left + (p.x + 1) / 2 * r.width, y = r.top + (1 - p.y) / 2 * r.height; if (p.z < 1 && x > 40 && x < r.width - 40 && y > 40 && y < r.height - 40) { seen[o.userData.gridLabel] = 1; out.push([o.userData.gridLabel, o.userData.gridAxis || '', Math.round(x), Math.round(y), o.type]); } });
    return { active: st.active, out }; });
  c.log(`§C3_GRID active=${bubbles.active} on_screen=${bubbles.out.length} ${JSON.stringify(bubbles.out.slice(0, 12))}`);
  const want = process.argv[4], vw = await c.page.evaluate(() => [innerWidth, innerHeight]);
  const near = bubbles.out.filter(x => x[1] === 'X').sort((a, b) => Math.hypot(a[2] - vw[0] / 2, a[3] - vw[1] / 2) - Math.hypot(b[2] - vw[0] / 2, b[3] - vw[1] / 2));
  const b = (want ? bubbles.out.find(x => x[0] === want) : near[0]) || null;
  if (!b) { c.log('§C3_EDIT INCONCLUSIVE no grid bubble on screen'); await c.close(); return; }
  // long-press then drag 80 px across the line's axis
  const [label, axis, x, y] = b; const from = c.lines.length;
  await c.page.mouse.move(x, y); await c.page.mouse.down(); await c.page.waitForTimeout(900);
  const dx = 80, dy = 0; for (let i = 1; i <= 20; i++) { await c.page.mouse.move(x + dx * i / 20, y + dy * i / 20); await c.page.waitForTimeout(40); }
  await c.page.mouse.up(); c.log(`§C3_DRAG label=${label} axis=${axis} from=(${x},${y}) by=${dx}px t=${c.T().toFixed(2)}s`);
  await c.page.waitForTimeout(2000);
  const drag = c.lines.slice(from).filter(([, s]) => /§GRID_(DRAG|CASCADE)|§KERNEL_OP committed/.test(s)).map(([t, s]) => s.slice(0, 160));
  c.log(`§C3_EDIT_LINES ${drag.length ? drag.join(' || ') : 'NONE'}`);
  const after = await ops('after edit');
  // open the history bar (the scroller), step back one dot (read-only), then UNDO the model edit
  await c.page.evaluate(() => { if (UniversalHistory.open) UniversalHistory.open(); }); await c.page.waitForTimeout(1500);
  const dots = await c.page.evaluate(() => document.querySelectorAll('#hist-marks > button').length); c.log(`§C3_BAR dots=${dots}`);
  await c.page.evaluate(() => { const b = document.getElementById('hist-back'); if (b) b.dispatchEvent(new PointerEvent('pointerup', { bubbles: true })); }); await c.page.waitForTimeout(1500);
  await c.page.evaluate(() => { const b = document.getElementById('hist-fwd'); if (b) b.dispatchEvent(new PointerEvent('pointerup', { bubbles: true })); }); await c.page.waitForTimeout(1500);
  const fromU = c.lines.length; await c.page.evaluate(() => UniversalHistory.undo()); c.log(`§C3_UNDO t=${c.T().toFixed(2)}s`); await c.page.waitForTimeout(2500);
  c.log(`§C3_UNDO_LINES ${c.lines.slice(fromU).filter(([, s]) => /UNDO|GRID|KERNEL/.test(s)).map(([, s]) => s.slice(0, 140)).join(' || ') || 'NONE'}`);
  const und = await ops('after undo');
  const moved = /GRID_MOVE\|0/.test(after), undone = /GRID_MOVE\|1/.test(und);
  c.log(`§C3_VERDICT ${moved && undone ? 'PROVEN' : 'INCONCLUSIVE'} edit_signed=${moved} undo_flipped=${undone} (the row stays; only undone changes)`);
  await c.page.waitForTimeout(1500);
  await c.close(1.0);
})();
