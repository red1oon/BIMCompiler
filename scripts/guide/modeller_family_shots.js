#!/usr/bin/env node
// ⚠ DO NOT REMOVE — Scope: the two pictures of docs/ModellerGuide.md "Door and window sizes" (bim-ootb prompts/SPEC_PARAMETRIC_FAMILY.md §0.1–§0.2).
// Pictures are TEACHING material, never evidence: the claims are proved by W-FAMILY-FLEX, W-FAMILY-TYPE and W-DESIGNER-CHAIN PART=3. Each is a
// frame of the REAL Modeller page in software GL driven through its own toolbar, fields and canvas clicks (the witnesses' steps): nothing is drawn
// by hand. READ the run log after every run: one §GUIDE_SHOT line per picture carries the commit line it was taken after; a picture whose step
// logged a REFUSE, no commit, or a page error is not usable.
// usage: BIMOOTB=<bim-ootb checkout with the family code> node scripts/guide/modeller_family_shots.js <out dir> > shots.log 2>&1
'use strict';
const fs = require('fs'), path = require('path');
const ROOT = process.env.BIMOOTB, OUT = path.resolve(process.argv[2] || '.');
if (!ROOT || !fs.existsSync(path.join(ROOT, 'modeller/tests/e2e_harness.js'))) { console.log('§GUIDE_SHOT FAIL set BIMOOTB to a bim-ootb checkout'); process.exit(2); }
const { runE2E } = require(path.join(ROOT, 'modeller/tests/e2e_harness.js'));
fs.mkdirSync(OUT, { recursive: true });

runE2E('GUIDE-FAMILY-SHOTS', async (t) => {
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
      rows(n) { return window.Bonsai.oplog._allGeom().slice(n).map(o => ({ id: o.id, op_type: o.op_type, p: o.p || o.parameters })); },
    };
  });
  const click = async (x, y, z) => { const p = await pg.evaluate((a, b, c) => window.__gs.px(a, b, c), x, y, z || 0); await pg.mouse.move(p[0], p[1]); await sleep(40); await pg.mouse.down(); await sleep(30); await pg.mouse.up(); await sleep(250); };
  const settle = async (mark) => { await t.foldSettled(mark, 60000); await sleep(600); };
  const shot = async (name, line) => { await sleep(700); await pg.screenshot({ path: path.join(OUT, name + '.png') }); console.log('§GUIDE_SHOT ' + name + '.png after: ' + String(line || '(no line)').slice(0, 220)); };
  const typed = async (sel, fid, text, re) => { await pg.evaluate(f => window.Bonsai.select(f), fid); await sleep(500); const mark = t.slog.length;
    await typeIn(sel, ''); await pg.click(sel); await pg.keyboard.type(text); await pg.keyboard.press('Enter');
    const l = await waitLine(re, mark, 60000); if (l && !/REFUSE/.test(l)) await settle(mark); await blur(); return l; };

  await t.open('Duplex');
  { const t1 = Date.now(); while (Date.now() - t1 < 60000 && !t.slog.some(l => /§SLIDE-SEED building=Duplex /.test(l))) await sleep(300); }
  await settle(0);
  const [gx, gy] = await pg.evaluate(() => { const all = new window.THREE.Box3(); for (const m of window.Bonsai.group().children) if (m.isMesh && !m.userData.anchor) { const b = new window.THREE.Box3().setFromObject(m); if (isFinite(b.min.x)) all.union(b); } return [Math.ceil(all.max.x + 4), Math.floor(all.min.y)]; });
  // one wall, two copies of one Duplex door (the source: the first door the witnesses' aim reaches and a click selects)
  await t.clickSel('#b-wall'); await waitLine(/§WALL tool on/, 0, 30000);
  await typeIn('#dim-wall-t', '0.2'); await typeIn('#dim-wall-h', '3');
  for (let i = 0; i < 5 && await pg.evaluate(() => window.DesignerWall.mode) !== 'line'; i++) { await t.clickSel('#b-wallmode'); await sleep(120); }
  await pg.evaluate((x, y) => window.__gs.plan(x + 4, y + 2, 18), gx, gy);
  let mark = t.slog.length; await click(gx + 1, gy + 2); await click(gx + 8, gy + 2);
  const wl = await waitLine(/^§WALL commit |^§WALL-REFUSE /, mark, 30000); await settle(mark); await t.clickSel('#b-wall'); await sleep(200);
  console.log('§GUIDE_SHOT wall ' + String(wl).slice(0, 120));
  const srcs = await pg.evaluate(() => { const ops = window.Bonsai.oplog._geomOps(), by = new Map(ops.map(o => [o.id, o]));
    return ops.filter(o => o.op_type === 'GEOM_CUT' && o.parameters && o.parameters.slide && o.parameters.slide.fillingFid != null).map(o => by.get(o.parameters.slide.fillingFid)).filter(f => f && f.parameters.ifc_class === 'IfcDoor' && f.parameters.realGeomHash).map(f => f.id); });
  const copy = async (x) => {
    for (const s of srcs) { await t.flySettle(); const fr = await t.framePickable(s); if (!fr) continue; await pg.mouse.click(fr.pt[0], fr.pt[1]); await sleep(400); if (await pg.evaluate(() => !!window.__flyLive)) await t.flySettle();
      if (await pg.evaluate(() => window.Bonsai._selId) !== s) continue;
      await t.clickSel('#b-insopen'); await sleep(300); if (await pg.evaluate(() => !!window.__flyLive)) await t.flySettle();
      await pg.evaluate((a, b) => window.__gs.plan(a, b, 12), x, gy + 2);
      const n0 = await pg.evaluate(() => window.__gs.len()), m = t.slog.length, p = await pg.evaluate((a, b) => window.__gs.px(a, b, 3), x, gy + 2);
      await pg.mouse.click(p[0], p[1]); const l = await waitLine(/§INSOPEN commit |§INSOPEN REFUSED/, m, 30000); if (l && /commit/.test(l)) await settle(m);
      await pg.keyboard.press('Escape'); await sleep(200);
      const ins = (await pg.evaluate(n => window.__gs.rows(n), n0)).find(r => r.op_type === 'GEOM_INSERT'); console.log('§GUIDE_SHOT copy ' + String(l).slice(0, 140)); return ins ? ins.id : null; }
    return null; };
  const d1 = await copy(gx + 3), d2 = await copy(gx + 6);
  if (d1 == null || d2 == null) { console.log('§GUIDE_SHOT FAIL no copies ' + d1 + ',' + d2); return; }
  const w0 = await pg.evaluate(f => { const m = window.Bonsai.group().children.find(o => o.isMesh && o.userData.featureId === f); const b = new window.THREE.Box3().setFromObject(m); return Math.max(b.max.x - b.min.x, b.max.y - b.min.y); }, d2);
  // a selection starts a zoom-to-selection fly that overwrites a placed camera until it ends: clear the selection, settle the fly, then place
  const front = async () => { await pg.evaluate(() => window.Bonsai.select && window.Bonsai.select(null)); await sleep(300); await t.flySettle();
    await pg.evaluate((x, y) => window.__gs.view(x, y, 1.3, 0, -8.5, 1.2), gx + 4.5, gy + 2); await sleep(400);
    const cam = await pg.evaluate(() => { const c = window.A.camera.position; return [c.x, c.y, c.z].map(v => +v.toFixed(2)); }); console.log('§GUIDE_SHOT camera ' + JSON.stringify(cam)); };
  // 1 family-flex: d2 typed 0.3 m wider, d1 as it came
  const l1 = await typed('#dim-param', d2, 'w=' + (Math.round((w0 + 0.3) * 1e4) / 1e4), /^§PARAM commit |^§PARAM-REFUSE /);
  const wf = await pg.evaluate((a, b) => [a, b].map(f => { const m = window.Bonsai.group().children.find(o => o.isMesh && o.userData.featureId === f); const bx = new window.THREE.Box3().setFromObject(m); return +Math.max(bx.max.x - bx.min.x, bx.max.y - bx.min.y).toFixed(4); }), d1, d2);
  console.log('§GUIDE_SHOT family-flex widths left d1=' + wf[0] + ' right d2=' + wf[1]);
  await front(); await shot('family-flex', l1);
  // 2 family-type: new type from d2, d1 retyped to it, the type 0.1 wider again → both
  const l2 = await typed('#dim-type', d2, 'new=Wide door', /^§FAMILY-TYPE duplicate |^§TYPE-REFUSE /);
  const key = await pg.evaluate(() => { const o = window.Bonsai.oplog._geomOps().filter(r => r.op_type === 'GEOM_TYPE').pop(); return o ? o.id : null; });
  await pg.evaluate(f => window.Bonsai.select(f), d1); await sleep(500); mark = t.slog.length; await pg.select('#dim-retype', String(key)); const l3 = await waitLine(/^§TYPE-RETYPE |^§TYPE-REFUSE /, mark, 60000); if (l3 && !/REFUSE/.test(l3)) await settle(mark);
  const l4 = await typed('#dim-type', d1, 'w=' + (Math.round((w0 + 0.4) * 1e4) / 1e4), /^§FAMILY-TYPE edit |^§TYPE-REFUSE /);
  const widths = await pg.evaluate((a, b) => [a, b].map(f => { const m = window.Bonsai.group().children.find(o => o.isMesh && o.userData.featureId === f); const bx = new window.THREE.Box3().setFromObject(m); return +Math.max(bx.max.x - bx.min.x, bx.max.y - bx.min.y).toFixed(4); }), d1, d2);
  console.log('§GUIDE_SHOT family-type widths d1=' + widths[0] + ' d2=' + widths[1] + ' (both must be the type\'s ' + (Math.round((w0 + 0.4) * 1e4) / 1e4) + ')');
  await front(); await shot('family-type', [l2, l3, l4].map(x => String(x).slice(0, 110)).join(' | '));
}, { protocolTimeout: 1200000 });
