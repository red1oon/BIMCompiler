#!/usr/bin/env node
// ⚠ DO NOT REMOVE — Scope: the pictures of docs/ModellerGuide.md "How a part resizes (yellow = a guess you can switch)" (bim-ootb prompts/SPEC_PARAMETRIC_FAMILY.md
// §2). Pictures are TEACHING material, never evidence: the claims are proved by W-FAMILY-YELLOW (node + page), W-FAMILY-BOM and W-FAMILY-BOM-REPLAY. Each is a
// frame of the REAL Modeller page in software GL driven through its own toolbar, fields, Properties panel and canvas clicks. READ the run log after every
// run: one §GUIDE_SHOT line per picture carries the line it was taken after; a picture whose step logged a REFUSE, no commit, or a page error is not usable.
// usage: BIMOOTB=<bim-ootb checkout with §2> node scripts/guide/modeller_yellow_shots.js <out dir> > shots.log 2>&1
'use strict';
const fs = require('fs'), path = require('path');
const ROOT = process.env.BIMOOTB, OUT = path.resolve(process.argv[2] || '.');
if (!ROOT || !fs.existsSync(path.join(ROOT, 'modeller/tests/e2e_harness.js'))) { console.log('§GUIDE_SHOT FAIL set BIMOOTB to a bim-ootb checkout'); process.exit(2); }
const { runE2E } = require(path.join(ROOT, 'modeller/tests/e2e_harness.js'));
fs.mkdirSync(OUT, { recursive: true });
runE2E('GUIDE-YELLOW', async (t) => {
  const pg = t.pg, sleep = t.sleep;
  const waitLine = async (re, mark, ms) => { const t0 = Date.now(); while (Date.now() - t0 < (ms || 30000)) { const l = t.slog.slice(mark).find(x => re.test(x)); if (l) return l; await sleep(150); } return null; };
  const blur = () => pg.evaluate(() => document.activeElement && document.activeElement.blur && document.activeElement.blur());
  const typeIn = async (sel, v) => { await pg.click(sel, { clickCount: 3 }); await pg.keyboard.press('Backspace'); if (v !== '') await pg.keyboard.type(String(v)); await blur(); };
  const px = (x, y, z) => pg.evaluate((a, b, c) => { const v = new window.THREE.Vector3(a, b, c).project(window.A.camera), r = window.A.renderer.domElement.getBoundingClientRect(); return [r.left + (v.x + 1) / 2 * r.width, r.top + (1 - v.y) / 2 * r.height]; }, x, y, z || 0);
  const plan = (x, y, h) => pg.evaluate((a, b, c) => { const cam = window.A.camera, ctl = window.A.controls; cam.up.set(0, 1, 0); cam.position.set(a, b, c); ctl.target.set(a, b, 0); ctl.update(); cam.updateMatrixWorld(true); if (window.A.requestRender) window.A.requestRender(); }, x, y, h);
  const shot = async (name, line, clip) => { await sleep(800); await pg.screenshot(Object.assign({ path: path.join(OUT, name + '.png') }, clip ? { clip } : {})); console.log('§GUIDE_SHOT ' + name + '.png after: ' + String(line || '(no line)').slice(0, 220)); };
  await t.open('Duplex'); { const t1 = Date.now(); while (Date.now() - t1 < 60000 && !t.slog.some(l => /§SLIDE-SEED building=Duplex /.test(l))) await sleep(300); } await t.foldSettled(0);
  // the door by RULE: the first door of the opened model whose w stretch is DEFAULT
  const D = await pg.evaluate(async () => { await window.Bonsai.paramLib(); const DP = window.DesignerParam; await DP.ladderLib(); const ops = DP.liveOps();
    for (const o of ops) { const P = o.parameters || {}; if (o.op_type !== 'GEOM_INSERT' || P.ifc_class !== 'IfcDoor' || !P.realGeomHash) continue; const L = DP.familyRules(o.id); const w = L && L.rules.find(r => r.key === 'w.stretch'); if (w && w.level === 'DEFAULT' && w.options.length > 2) return o.id; } return null; });
  if (D == null) { console.log('§GUIDE_SHOT FAIL no door with a DEFAULT w rule'); return; }
  const fr = await t.framePickable(D); if (fr) { await pg.mouse.click(fr.pt[0], fr.pt[1]); await sleep(600); if (await pg.evaluate(() => !!window.__flyLive)) await t.flySettle(); }
  { const t0 = Date.now(); while (Date.now() - t0 < 20000 && !(await pg.evaluate(() => !!document.querySelector('#pp-panel [data-pp-rule-key="w.stretch"]')))) await sleep(250); }
  const l0 = t.slog.filter(l => new RegExp('^§FAMILY-RULE fid=' + D + ' .*role=w kind=stretch').test(l)).pop();
  const box = await pg.evaluate(() => { const r = document.getElementById('pp-panel').getBoundingClientRect(); return { x: Math.max(0, r.left - 360), y: Math.max(0, r.top - 10), width: r.width + 370, height: Math.min(560, r.height + 20) }; });
  await shot('family-yellow', l0, box);
  const opts = await pg.evaluate(() => { const s = document.querySelector('#pp-panel select[data-pp-rule="rule.w.band"]'); return s ? { i: s.selectedIndex, v: Array.from(s.options).map(o => o.value) } : null; });
  if (!opts || opts.i < 1) { console.log('§GUIDE_SHOT FAIL no band switch'); return; }
  const m1 = t.slog.length; await pg.select('#pp-panel select[data-pp-rule="rule.w.band"]', opts.v[opts.i - 1]);
  const l1 = await waitLine(/^§FAMILY-RULE-SWITCH |^§PARAM-REFUSE /, m1, 30000); await t.foldSettled(m1, 60000);
  if (fr) { await pg.mouse.click(fr.pt[0], fr.pt[1]); await sleep(600); }
  { const t0 = Date.now(); while (Date.now() - t0 < 20000 && !(await pg.evaluate(() => !!document.querySelector('#pp-panel [data-pp-level="CHOSEN"]')))) await sleep(250); }
  const box2 = await pg.evaluate(() => { const r = document.getElementById('pp-panel').getBoundingClientRect(); return { x: Math.max(0, r.left - 360), y: Math.max(0, r.top - 10), width: r.width + 370, height: Math.min(560, r.height + 20) }; });
  await shot('family-yellow-chosen', l1, box2);
}, { protocolTimeout: 1200000, width: 1600, height: 1000 });
