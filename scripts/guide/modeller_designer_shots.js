#!/usr/bin/env node
// ⚠ DO NOT REMOVE — Scope: the pictures of docs/ModellerGuide.md "Wall / Slab / Roof / Copy into wall / Change what you placed / Delete"
// (the Designer tools, bim-ootb prompts/SPEC_DESIGNER_PARITY.md §1–§4 + SPEC_INCREMENTAL_FOLD.md §7). Pictures are TEACHING material, never evidence:
// the claims they illustrate are proved by W-WALL-DRAW, W-CLASSED-OPS, W-PARAM-EDIT, W-TYPE-EDIT, W-DELETE-HOST. Each is a frame of the REAL Modeller
// page in software GL, driven through its own toolbar, fields and canvas clicks (the same steps those witnesses take): nothing is drawn by hand.
// READ the run log after every run: one §GUIDE_SHOT line per picture carries the commit line it was taken after; a picture whose step logged a
// REFUSE, no commit, or a §PAGEERR is not usable.
// usage: BIMOOTB=<bim-ootb checkout with the Designer tools> node scripts/guide/modeller_designer_shots.js <out dir> > shots.log 2>&1
'use strict';
const fs = require('fs'), path = require('path');
const ROOT = process.env.BIMOOTB, OUT = path.resolve(process.argv[2] || '.');
if (!ROOT || !fs.existsSync(path.join(ROOT, 'modeller/tests/e2e_harness.js'))) { console.log('§GUIDE_SHOT FAIL set BIMOOTB to a bim-ootb checkout'); process.exit(2); }
const { runE2E } = require(path.join(ROOT, 'modeller/tests/e2e_harness.js'));
fs.mkdirSync(OUT, { recursive: true });

runE2E('GUIDE-DESIGNER-SHOTS', async (t) => {
  const pg = t.pg, sleep = t.sleep;
  const waitLine = async (re, mark, ms) => { const t0 = Date.now(); while (Date.now() - t0 < (ms || 30000)) { const l = t.slog.slice(mark).find(x => re.test(x)); if (l) return l; await sleep(150); } return null; };
  const blur = () => pg.evaluate(() => document.activeElement && document.activeElement.blur && document.activeElement.blur());
  const typeIn = async (sel, v) => { await pg.click(sel, { clickCount: 3 }); await pg.keyboard.press('Backspace'); if (v !== '') await pg.keyboard.type(String(v)); await blur(); };
  await pg.evaluate(() => {
    window.__gs = {
      plan(cx, cy, h) { const cam = window.A.camera, ctl = window.A.controls; cam.up.set(0, 1, 0); cam.position.set(cx, cy, h); ctl.target.set(cx, cy, 0); ctl.update(); cam.updateMatrixWorld(true); if (window.A.requestRender) window.A.requestRender(); },
      view(cx, cy, cz, dx, dy, dz) { const cam = window.A.camera, ctl = window.A.controls; cam.up.set(0, 0, 1); cam.position.set(cx + dx, cy + dy, cz + dz); ctl.target.set(cx, cy, cz); ctl.update(); cam.updateMatrixWorld(true); if (window.A.requestRender) window.A.requestRender(); },
      px(x, y, z) { const v = new window.THREE.Vector3(x, y, z || 0).project(window.A.camera), r = window.A.renderer.domElement.getBoundingClientRect(); return [r.left + (v.x + 1) / 2 * r.width, r.top + (1 - v.y) / 2 * r.height]; },
      len() { return window.Bonsai.oplog._allGeom().length; },
      rows(n) { return window.Bonsai.oplog._allGeom().slice(n).map(o => ({ id: o.id, op_type: o.op_type })); },
    };
  });
  const click = async (x, y, z) => { const p = await pg.evaluate((a, b, c) => window.__gs.px(a, b, c), x, y, z || 0); await pg.mouse.move(p[0], p[1]); await sleep(40); await pg.mouse.down(); await sleep(30); await pg.mouse.up(); await sleep(250); };
  const settle = async (mark) => { await t.foldSettled(mark, 60000); await sleep(600); };
  const shot = async (name, line) => { await sleep(700); await pg.screenshot({ path: path.join(OUT, name + '.png') }); console.log('§GUIDE_SHOT ' + name + '.png after: ' + String(line || '(no line)').slice(0, 220)); };
  const cycle = async (btn, get, want) => { for (let i = 0; i < 6 && await pg.evaluate(get) !== want; i++) { await t.clickSel(btn); await sleep(150); } return pg.evaluate(get); };

  // ── open Duplex; clear ground east of it (the witnesses' own rule) ──
  await t.open('Duplex');
  { const t1 = Date.now(); while (Date.now() - t1 < 60000 && !t.slog.some(l => /§SLIDE-SEED building=Duplex /.test(l))) await sleep(300); }   // the door/cut data the copy reads
  await settle(0);
  const [gx, gy] = await pg.evaluate(() => { const all = new window.THREE.Box3(); for (const m of window.Bonsai.group().children) if (m.isMesh && !m.userData.anchor) { const b = new window.THREE.Box3().setFromObject(m); if (isFinite(b.min.x)) all.union(b); } return [Math.ceil(all.max.x + 4), Math.floor(all.min.y)]; });
  const X0 = gx + 1, Y0 = gy + 1, X1 = gx + 9, Y1 = gy + 7, CX = (X0 + X1) / 2, CY = (Y0 + Y1) / 2;
  console.log('§GUIDE_SHOT setup clear ground ' + gx + ',' + gy + ' rectangle [' + X0 + ',' + Y0 + ']–[' + X1 + ',' + Y1 + ']');

  // ── 1 Wall: a NEW layered type, a closed rectangle (one gesture) ──
  await t.clickSel('#b-wall'); await waitLine(/§WALL tool on/, 0, 30000);
  await pg.waitForFunction(() => { const s = document.getElementById('dim-wall-type'); return s && Array.from(s.options).some(o => o.value === 'new'); }, { timeout: 30000 }).catch(() => {});
  await pg.select('#dim-wall-type', 'new'); await sleep(200);
  await typeIn('#dim-wall-tname', 'Ext 250'); await typeIn('#dim-wall-layers', '0.1, 0.05, 0.1'); await typeIn('#dim-wall-h', '3');
  const wm = await cycle('#b-wallmode', () => window.DesignerWall.mode, 'rect');
  await pg.evaluate((x, y) => window.__gs.plan(x, y, 22), CX, CY);
  let mark = t.slog.length; await click(X0, Y0); await click(X1, Y1);
  const wl = await waitLine(/^§WALL commit |^§WALL-REFUSE /, mark, 30000); await settle(mark);
  await pg.evaluate((x, y) => window.__gs.view(x, y, 1.5, -9, -13, 9), CX, CY);
  await shot('wall-draw', 'mode=' + wm + ' ' + wl);
  await t.clickSel('#b-wall'); await sleep(300);
  const walls = await pg.evaluate(() => window.Bonsai.oplog._geomOps().filter(o => o.op_type === 'GEOM_WALL').map(o => o.id));
  const south = walls[0];
  console.log('§GUIDE_SHOT walls=' + walls.join(','));

  // ── 2 Copy into wall: a Duplex door into the south wall ──
  const src = await pg.evaluate(() => { const ops = window.Bonsai.oplog._geomOps(), by = new Map(ops.map(o => [o.id, o]));
    const c = ops.find(o => o.op_type === 'GEOM_CUT' && o.parameters && o.parameters.slide && o.parameters.slide.fillingFid != null && (by.get(o.parameters.slide.fillingFid) || { parameters: {} }).parameters.ifc_class === 'IfcDoor');
    return c ? c.parameters.slide.fillingFid : null; });
  await pg.evaluate(f => window.__e2e.framePickable(f), src); await t.clickOn(src); await sleep(400); await t.flySettle();
  if (await pg.evaluate(() => window.Bonsai._selId) !== src) { await pg.evaluate(f => window.Bonsai.select(f), src); await sleep(400); }   // a picture: an occluder took the click; select the door directly
  const selInfo = await pg.evaluate(() => ({ sel: window.Bonsai._selId, insopen: !(document.getElementById('b-insopen') || {}).disabled }));
  console.log('§GUIDE_SHOT copy source door=' + src + ' selected=' + selInfo.sel + ' copyIntoWall enabled=' + selInfo.insopen);
  await t.clickSel('#b-insopen'); await sleep(300); if (await pg.evaluate(() => !!window.__flyLive)) await t.flySettle();
  await pg.evaluate((x, y) => window.__gs.plan(x, y, 14), CX, Y0);
  mark = t.slog.length; await click(CX, Y0, 3);
  const il = await waitLine(/§INSOPEN commit |§INSOPEN REFUSED/, mark, 30000); await settle(mark);
  await pg.keyboard.press('Escape'); await sleep(300);
  await pg.evaluate((x, y) => window.__gs.view(x, y, 1.3, -3.5, -9, 2.2), CX, Y0);
  await shot('copy-into-wall', il);

  // ── 3 Change a dimension: the door's wall raised to 3.2 (then undone, so the type edit and the roof see one height) ──
  await pg.evaluate((x, y) => window.__gs.plan(x, y, 14), CX, Y0);
  { const p = await pg.evaluate((a, b) => window.__gs.px(a, b, 3), X0 + 1, Y0); await pg.mouse.click(p[0], p[1]); await sleep(400); if (await pg.evaluate(() => !!window.__flyLive)) await t.flySettle(); }
  mark = t.slog.length; await typeIn('#dim-param', ''); await pg.click('#dim-param'); await pg.keyboard.type('h=3.2'); await pg.keyboard.press('Enter');
  const pl = await waitLine(/^§PARAM commit |^§PARAM-REFUSE /, mark, 60000); await settle(mark);
  await pg.evaluate((x, y) => window.__gs.view(x, y, 1.5, -6, -11, 5), CX, Y0);
  await shot('param-edit', pl);
  await blur(); mark = t.slog.length; await pg.keyboard.down('Control'); await pg.keyboard.press('z'); await pg.keyboard.up('Control'); await settle(mark);

  // ── 4 Edit the type: layer 1 0.1 → 0.2 on a selected wall; every wall of the type follows ──
  await pg.evaluate((x, y) => window.__gs.plan(x, y, 14), CX, Y0);
  { const p = await pg.evaluate((a, b) => window.__gs.px(a, b, 3), X0 + 1, Y0); await pg.mouse.click(p[0], p[1]); await sleep(400); if (await pg.evaluate(() => !!window.__flyLive)) await t.flySettle(); }
  mark = t.slog.length; await typeIn('#dim-type', ''); await pg.click('#dim-type'); await pg.keyboard.type('layer1=0.2'); await pg.keyboard.press('Enter');
  const tl = await waitLine(/^§TYPE-EDIT |^§TYPE-REFUSE /, mark, 60000); await settle(mark);
  await pg.evaluate((x, y) => window.__gs.view(x, y, 1.5, -9, -13, 9), CX, CY);
  await shot('type-edit', tl);
  await pg.keyboard.press('Escape'); await sleep(200);

  // ── 5 Delete the wall that hosts the copied door: the toast says what went with it (shot while the 8 s toast shows); then Ctrl+Z brings both back ──
  await pg.evaluate(f => window.Bonsai.select(f), south); await sleep(400); if (await pg.evaluate(() => !!window.__flyLive)) await t.flySettle();
  console.log('§GUIDE_SHOT delete selected=' + await pg.evaluate(() => window.Bonsai._selId) + ' (the wall holding the copied door: ' + south + ')');
  mark = t.slog.length; await t.clickSel('#b-del');
  await waitLine(/§OPLOG|§FOLD-INCR|deleted/, mark, 15000); await sleep(800); if (await pg.evaluate(() => !!window.__flyLive)) await t.flySettle();
  await pg.evaluate((x, y) => window.__gs.view(x, y, 1.5, -9, -13, 9), CX, CY);
  const toast = await pg.evaluate(() => { const e = document.querySelector('#toast-stack .toast'); return e ? e.textContent.trim() : null; });
  await shot('delete-host', 'toast=' + JSON.stringify(toast));
  await blur(); mark = t.slog.length; await pg.keyboard.down('Control'); await pg.keyboard.press('z'); await pg.keyboard.up('Control'); await settle(mark);
  console.log('§GUIDE_SHOT undo restored walls=' + await pg.evaluate(() => window.Bonsai.oplog._geomOps().filter(o => o.op_type === 'GEOM_WALL').length));

  // ── 6 Slab: a floor by Pick walls ──
  await t.clickSel('#b-slab'); await waitLine(/§SLAB tool on/, mark, 30000);
  await cycle('#b-slabkind', () => window.DesignerWall.kind, 'floor');
  await typeIn('#dim-slab-t', '0.2');
  await cycle('#b-wallmode', () => window.DesignerWall.mode, 'pick');
  await pg.evaluate((x, y) => window.__gs.plan(x, y, 22), CX, CY);
  mark = t.slog.length; await click(CX, Y0, 3);
  const sl = await waitLine(/^§SLAB commit |^§SLAB-REFUSE |§SLAB-REFUSE/, mark, 30000); await settle(mark);
  await pg.evaluate((x, y) => window.__gs.view(x, y, 0.5, -6, -10, 9), CX, CY);
  await shot('slab-floor', sl);
  await t.clickSel('#b-slab'); await sleep(300);

  // ── 7 Roof: hip, by Pick walls (outer face), eaves at the walls' top ──
  await t.clickSel('#b-roof'); await waitLine(/§ROOF tool on/, mark, 30000);
  await typeIn('#dim-roof-t', '0.2'); await typeIn('#dim-roof-pitch', '30'); await typeIn('#dim-roof-oh', '0.4'); await typeIn('#dim-roof-z', '3');
  await cycle('#b-wallmode', () => window.DesignerWall.mode, 'pick');
  await pg.evaluate((x, y) => window.__gs.plan(x, y, 22), CX, CY);
  mark = t.slog.length; await click(CX, Y0, 3);
  await waitLine(/§ROOF outline |§ROOF-REFUSE/, mark, 30000); await blur(); await sleep(200);
  await pg.keyboard.press('Enter');
  const rl = await waitLine(/^§ROOF commit |§ROOF-REFUSE/, mark, 30000); await settle(mark);
  await t.clickSel('#b-roof'); await sleep(300);
  await pg.evaluate((x, y) => window.__gs.view(x, y, 2, -11, -15, 9), CX, CY);
  await shot('roof-hip', rl);

  console.log('§GUIDE_SHOT done errs=' + (t.errs ? t.errs.length : 'n/a'));
}, { protocolTimeout: 1800000 });
