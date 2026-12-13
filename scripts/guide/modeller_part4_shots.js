#!/usr/bin/env node
// ⚠ DO NOT REMOVE — Scope: the pictures of docs/ModellerGuide.md "Railings that grow", "Section", "Room", "Copy & paste ▸ Drawn walls" and "Schedule"
// (bim-ootb prompts/SPEC_PARAMETRIC_FAMILY.md §1, SPEC_DESIGNER_PARITY.md §9a–§9d). Pictures are TEACHING material, never evidence: the claims are
// proved by W-FAMILY-COUNT, W-SECTION-CUT, W-ROOM-AREA, W-WALL-COPY, W-SCHEDULE-EDIT and W-DESIGNER-CHAIN PART=4. Each is a frame of the REAL Modeller
// page in software GL driven through its own toolbar, fields and canvas clicks: nothing is drawn by hand. READ the run log after every run: one
// §GUIDE_SHOT line per picture carries the line it was taken after; a picture whose step logged a REFUSE, no commit, or a page error is not usable.
// usage: BIMOOTB=<bim-ootb checkout with the Part IV code> node scripts/guide/modeller_part4_shots.js <out dir> > shots.log 2>&1
'use strict';
const fs = require('fs'), path = require('path');
const ROOT = process.env.BIMOOTB, OUT = path.resolve(process.argv[2] || '.');
if (!ROOT || !fs.existsSync(path.join(ROOT, 'modeller/tests/e2e_harness.js'))) { console.log('§GUIDE_SHOT FAIL set BIMOOTB to a bim-ootb checkout'); process.exit(2); }
const { runE2E } = require(path.join(ROOT, 'modeller/tests/e2e_harness.js'));
fs.mkdirSync(OUT, { recursive: true });

const helpers = () => {
  window.__gs = {
    plan(cx, cy, h) { const cam = window.A.camera, ctl = window.A.controls; cam.up.set(0, 1, 0); cam.position.set(cx, cy, h); ctl.target.set(cx, cy, 0); ctl.update(); cam.updateMatrixWorld(true); if (window.A.requestRender) window.A.requestRender(); },
    view(cx, cy, cz, dx, dy, dz) { const cam = window.A.camera, ctl = window.A.controls; cam.up.set(0, 0, 1); cam.position.set(cx + dx, cy + dy, cz + dz); ctl.target.set(cx, cy, cz); ctl.update(); cam.updateMatrixWorld(true); if (window.A.requestRender) window.A.requestRender(); },
    px(x, y, z) { const v = new window.THREE.Vector3(x, y, z || 0).project(window.A.camera), r = window.A.renderer.domElement.getBoundingClientRect(); return [r.left + (v.x + 1) / 2 * r.width, r.top + (1 - v.y) / 2 * r.height]; },
    len() { return window.Bonsai.oplog._allGeom().length; },
    rows(n) { return window.Bonsai.oplog._allGeom().slice(n).map(o => ({ id: o.id, op_type: o.op_type, p: o.p || o.parameters })); },
    box(f) { const m = window.Bonsai.group().children.find(o => o.isMesh && o.userData.featureId === f); if (!m) return null; const b = new window.THREE.Box3().setFromObject(m); return [b.min.x, b.min.y, b.min.z, b.max.x, b.max.y, b.max.z]; },
    bbox() { const b = new window.THREE.Box3(); for (const m of window.Bonsai.group().children) if (m.isMesh && m.visible && !m.userData.anchor) b.union(new window.THREE.Box3().setFromObject(m)); return [b.min.x, b.min.y, b.min.z, b.max.x, b.max.y, b.max.z]; },
  };
};
async function kit(t) {
  const pg = t.pg, sleep = t.sleep;
  const waitLine = async (re, mark, ms) => { const t0 = Date.now(); while (Date.now() - t0 < (ms || 30000)) { const l = t.slog.slice(mark).find(x => re.test(x)); if (l) return l; await sleep(150); } return null; };
  const blur = () => pg.evaluate(() => document.activeElement && document.activeElement.blur && document.activeElement.blur());
  const typeIn = async (sel, v) => { await pg.click(sel, { clickCount: 3 }); await pg.keyboard.press('Backspace'); if (v !== '') await pg.keyboard.type(String(v)); await blur(); };
  const click = async (x, y, z) => { const p = await pg.evaluate((a, b, c) => window.__gs.px(a, b, c), x, y, z || 0); await pg.mouse.move(p[0], p[1]); await sleep(40); await pg.mouse.down(); await sleep(30); await pg.mouse.up(); await sleep(250); };
  const settle = async (mark) => { await t.foldSettled(mark, 90000); await sleep(600); };
  const shot = async (name, line) => { await sleep(700); await pg.screenshot({ path: path.join(OUT, name + '.png') }); console.log('§GUIDE_SHOT ' + name + '.png after: ' + String(line || '(no line)').slice(0, 220)); };
  const unselect = async () => { await pg.evaluate(() => window.Bonsai.select && window.Bonsai.select(null)); await sleep(300); await t.flySettle(); };
  const mode = async (m) => { for (let i = 0; i < 6 && await pg.evaluate(() => window.DesignerWall.mode) !== m; i++) { await t.clickSel('#b-wallmode'); await sleep(120); } };
  return { pg, sleep, waitLine, blur, typeIn, click, settle, shot, unselect, mode };
}

(async () => {
  // ═════ Clinic: the railing that grows ═════
  await runE2E('GUIDE-PART4-CLINIC', async (t) => {
    const K = await kit(t), pg = K.pg; await pg.evaluate(helpers);
    await t.open('Clinic'); await K.settle(0); await pg.evaluate(() => window.Bonsai.paramLib());
    const R = await pg.evaluate(async () => { const DP = window.DesignerParam, ops = DP.liveOps(), L = window.Bonsai.library;
      for (const o of ops) { const P = o.parameters || {}; if (o.op_type !== 'GEOM_INSERT' || P.ifc_class !== 'IfcRailing' || !P.realGeomHash) continue; const e = L.realGeometryEntry(P.realGeomHash); if (!e) continue;
        const A = window.FamilyFlex.planFor(P.realGeomHash, e.v, e.f); if (A.axes.w.ok && A.axes.w.runs) return { fid: o.id, ext: A.axes.w.ext }; } return null; });
    if (!R) { console.log('§GUIDE_SHOT FAIL no railing with a run'); return; }
    await pg.evaluate(f => window.Bonsai.select(f), R.fid); await K.sleep(500); const m = t.slog.length;
    await K.typeIn('#dim-param', ''); await pg.click('#dim-param'); await pg.keyboard.type('w=' + (Math.round((R.ext + 0.5) * 1e4) / 1e4)); await pg.keyboard.press('Enter');
    const l = await K.waitLine(/^§FAMILY commit |^§PARAM-REFUSE /, m, 60000); await K.settle(m); await K.unselect();
    const b = await pg.evaluate(f => window.__gs.box(f), R.fid), c = [(b[0] + b[3]) / 2, (b[1] + b[4]) / 2, (b[2] + b[5]) / 2], kw = (b[3] - b[0]) >= (b[4] - b[1]) ? 0 : 1;
    await pg.evaluate((x, y, z, k) => window.__gs.view(x, y, z, k === 0 ? 0 : 2.6, k === 0 ? -2.6 : 0, 0.4), c[0], c[1], c[2], kw);
    await K.shot('family-count', l);
  }, { protocolTimeout: 1200000, noExit: true });
  // ═════ Duplex: section, room, wall copy, schedule ═════
  await runE2E('GUIDE-PART4-DUPLEX', async (t) => {
    const K = await kit(t), pg = K.pg; await pg.evaluate(helpers);
    await t.open('Duplex'); { const t1 = Date.now(); while (Date.now() - t1 < 60000 && !t.slog.some(l => /§SLIDE-SEED building=Duplex /.test(l))) await K.sleep(300); } await K.settle(0);
    const B = await pg.evaluate(() => window.__gs.bbox()), gx = Math.ceil(B[3]) + 4, gy = Math.floor(B[1]);
    // section: plan
    let m = t.slog.length; await t.clickSel('#b-section'); const ls = await K.waitLine(/^§SECTION plan at /, m, 30000);
    await pg.evaluate((x, y, z) => window.__gs.view(x, y, 0, -9, -13, 14), (B[0] + B[3]) / 2, (B[1] + B[4]) / 2, 0); await K.shot('section-plan', ls);
    for (let i = 0; i < 4 && (await pg.evaluate(() => window.SectionPlane.mode)) !== 'off'; i++) await t.clickSel('#b-section');
    // an L-shaped chain beside the building and its room
    await t.clickSel('#b-wall'); await K.waitLine(/§WALL tool on/, 0, 30000); await K.mode('polyline'); await K.typeIn('#dim-wall-t', '0.2'); await K.typeIn('#dim-wall-h', '3');
    await pg.evaluate((x, y) => window.__gs.plan(x + 3, y + 3, 24), gx, gy);
    m = t.slog.length; for (const p of [[0, 0], [6, 0], [6, 2], [3, 2], [3, 5], [0, 5], [0, 0]]) await K.click(gx + p[0], gy + p[1]);
    await K.waitLine(/^§WALL commit /, m, 30000); await K.settle(m);
    await t.clickSel('#b-slab'); await K.waitLine(/§SLAB tool on/, m, 30000);
    for (let i = 0; i < 5 && await pg.evaluate(() => window.DesignerWall.kind) !== 'room'; i++) { await t.clickSel('#b-slabkind'); await K.sleep(120); }
    await K.mode('pick'); await K.typeIn('#dim-slab-t', ''); m = t.slog.length; await K.click(gx + 4, gy, 3);
    const lr = await K.waitLine(/^§SLAB commit |^§SLAB-REFUSE /, m, 30000); await K.settle(m); await t.clickSel('#b-slab'); await K.sleep(200);
    await pg.evaluate((x, y) => window.__gs.view(x + 3, y + 2.5, 0, -7, -9, 9), gx, gy); await K.shot('room-pick', lr);
    // copy the 6 walls 9 m east
    const walls = await pg.evaluate(() => window.Bonsai.oplog._geomOps().filter(o => o.op_type === 'GEOM_WALL').map(o => o.id));
    await pg.evaluate(ids => window.Bonsai.selectMany(ids), walls); await K.sleep(400); await t.flySettle(); await K.blur();   // a selection's zoom fly would move the camera under the paste click
    m = t.slog.length; await pg.keyboard.down('Control'); await pg.keyboard.press('KeyC'); await pg.keyboard.press('KeyV'); await pg.keyboard.up('Control');
    const lp = await K.waitLine(/^§CLIPBOARD place /, m, 10000), an = lp ? lp.match(/anchor=([-\d.]+),([-\d.]+)/) : null;
    await pg.evaluate((x, y) => window.__gs.plan(x + 7, y + 3, 30), gx, gy);
    if (an) { const t1 = Date.now(); while (Date.now() - t1 < 30000 && await pg.evaluate(() => !!window.__flyLive)) await K.sleep(250); await pg.evaluate((x, y) => window.__gs.plan(x + 7, y + 3, 30), gx, gy); const p = await pg.evaluate((x, y) => window.__gs.px(x, y, 0), +an[1] + 9, +an[2]); await pg.mouse.move(p[0], p[1]); await K.sleep(150); await pg.mouse.move(p[0] + 1, p[1]); await K.sleep(150); await pg.mouse.click(p[0] + 1, p[1]); }
    const lc = await K.waitLine(/^§CLIPBOARD paste /, m, 60000); await K.settle(m); await K.unselect();
    await pg.evaluate((x, y) => window.__gs.view(x + 7.5, y + 2.5, 0, -8, -14, 12), gx, gy); await K.shot('wall-copy', lc);
    // schedule: open, edit one wall's h in its cell
    m = t.slog.length; await t.clickSel('#b-schedule'); await K.waitLine(/^§SCHEDULE rows=/, m, 30000);
    const sel = '#sched-panel tr[data-fid="' + walls[0] + '"] input[data-k="h"]'; m = t.slog.length;
    if (await pg.$(sel)) { await pg.click(sel, { clickCount: 3 }); await pg.keyboard.press('Backspace'); await pg.keyboard.type('3.4'); await pg.keyboard.press('Enter'); }
    const lh = await K.waitLine(/^§PARAM commit |^§PARAM-REFUSE /, m, 60000); await K.settle(m); await K.shot('schedule', lh);
  }, { protocolTimeout: 1200000, noExit: true });
  process.exit(0);
})();
