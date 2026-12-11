#!/usr/bin/env node
// # ⚠ DO NOT REMOVE — §INCR-FOLD pre-spec probe. MEASURE ONLY. Read the log after every run.
// Q1 "Is clearing the group itself costly (front-removal is O(n) per child)?"  → §IF-CLEAR
// Q2 "How many materials does the scene carry (one per mesh?)"                   → §IF-MAT
// Q3 "Does a re-fold leak GPU geometry (removed, never disposed)?"               → §IF-GPU (VACUOUS if renderer.info absent)
// Q4 "What does the view-state re-apply cost per fold?"                           → §IF-DECOR
'use strict';
const path = require('path');
const { runE2E } = require(path.join(process.env.HOME, 'bim-ootb/modeller/tests/e2e_harness.js'));
const BLDG = process.env.BLDG || 'Terminal';
runE2E('IF-' + BLDG, async (t) => {
  const pg = t.pg; await t.open(BLDG);
  let last = -1, stable = 0;
  for (let i = 0; i < 300 && stable < 4; i++) { const n = await pg.evaluate(() => (window.Bonsai && window.Bonsai.oplog && window.Bonsai.oplog.db) ? window.Bonsai.oplog.length : -1); if (n > 0 && n === last) stable++; else stable = 0; last = n; await t.sleep(1000); }
  const r = await pg.evaluate(async () => {
    const B = window.Bonsai, g = B.group(), R = window.A.renderer, out = {};
    out.children = g.children.length;
    out.materials = new Set(g.children.map(m => m.material)).size;
    out.geometries = new Set(g.children.map(m => m.geometry)).size;
    const kids = g.children.slice(); let t0 = performance.now();
    while (g.children.length) g.remove(g.children[0]); out.clearFrontMs = performance.now() - t0;
    t0 = performance.now(); g.add(...kids); out.readdMs = performance.now() - t0;
    t0 = performance.now(); for (let i = g.children.length - 1; i >= 0; i--) g.remove(g.children[i]); out.clearBackMs = performance.now() - t0;
    g.add(...kids);
    const info = () => (R.info && R.info.memory) ? R.info.memory.geometries : null;
    R.render(window.A.scene, window.A.camera); out.gpuGeo0 = info();
    for (let k = 0; k < 3; k++) { await B.oplog._foldUpto(); R.render(window.A.scene, window.A.camera); }
    out.gpuGeo3 = info();
    t0 = performance.now(); B.decor.reapply('probe'); out.decorMs = performance.now() - t0;
    return out;
  });
  console.log('§IF-CLEAR building=' + BLDG + ' children=' + r.children + ' clearFrontMs=' + r.clearFrontMs.toFixed(0) + ' clearBackMs=' + r.clearBackMs.toFixed(0) + ' readdMs=' + r.readdMs.toFixed(0));
  console.log('§IF-MAT building=' + BLDG + ' meshes=' + r.children + ' distinctMaterials=' + r.materials + ' distinctGeometries=' + r.geometries);
  console.log('§IF-GPU building=' + BLDG + (r.gpuGeo0 == null ? ' VACUOUS(renderer.info absent)' : ' gpuGeometries before=' + r.gpuGeo0 + ' after3Refolds=' + r.gpuGeo3 + ' growth=' + (r.gpuGeo3 - r.gpuGeo0)));
  console.log('§IF-DECOR building=' + BLDG + ' reapplyMs=' + r.decorMs.toFixed(0));
  t.assert('no page errors', t.errs.length === 0, 'n=' + t.errs.length);
}, { protocolTimeout: 1800000 });
