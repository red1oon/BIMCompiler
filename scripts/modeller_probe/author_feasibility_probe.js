#!/usr/bin/env node
/**
 * # ⚠ DO NOT REMOVE — §AUTHOR-FEASIBILITY probe (MODELLER_MASTER §AUTHOR-FEASIBILITY items b, c, e). MEASURE ONLY, no repo change.
 * Read the log after every run. Each number answers one named question:
 *   Q-b  "Is one edit's cost a function of op-log length (whole-log re-fold), and where does the time go?"  → §AF-EDIT lines
 *   Q-c  "What does 'edit the type, every instance follows' cost for K = 10/100/1000 instances today?"   → §AF-TYPE lines
 *   Q-e  "Does save cost grow with the op-log (whole-DB rewrite)?"                                         → §AF-SAVE lines
 * A phase reading 0 calls prints VACUOUS for that phase. Runs the REAL Open path (e2e_harness, swiftshader, headless).
 * BLDG=Duplex|SampleCastle|Terminal  K=10,100,1000
 */
'use strict';
const path = require('path');
const { runE2E } = require(path.join(process.env.HOME, 'bim-ootb/modeller/tests/e2e_harness.js'));
const BLDG = process.env.BLDG || 'Duplex';
const KS = (process.env.K == null ? '10,100,1000' : process.env.K).split(',').map(Number).filter(k => k > 0);

runE2E('AF-' + BLDG, async (t) => {
  const pg = t.pg;
  const cdp = await pg.target().createCDPSession();
  const heap = async () => { await cdp.send('HeapProfiler.collectGarbage'); const h = await cdp.send('Runtime.getHeapUsage'); return +(h.usedSize / 1048576).toFixed(1); };
  const tOpen = Date.now();
  await t.open(BLDG);
  // seed settles when the op-log length is stable for 4 s
  let last = -1, stable = 0;
  for (let i = 0; i < 300 && stable < 4; i++) {
    const n = await pg.evaluate(() => (window.Bonsai && window.Bonsai.oplog && window.Bonsai.oplog.db) ? window.Bonsai.oplog.length : -1);
    if (n > 0 && n === last) stable++; else stable = 0; last = n; await t.sleep(1000);
  }
  console.log('§AF-OPEN building=' + BLDG + ' ops=' + last + ' openWallS=' + ((Date.now() - tOpen) / 1000).toFixed(1));
  if (last <= 0) { t.assert('open seeded an op-log', false, 'ops=' + last + ' → VACUOUS, nothing measured'); return; }

  // instrument: timers around each stage of one edit (wrappers only; the app's functions run unchanged)
  await pg.evaluate(() => {
    const T = window.__AF = { t: {}, n: {}, stats: [] };
    const rec = (k, ms) => { T.t[k] = (T.t[k] || 0) + ms; T.n[k] = (T.n[k] || 0) + 1; };
    const wrapA = (o, name, k, after) => { const f = o[name]; o[name] = async function (...a) { const t0 = performance.now(); try { const r = await f.apply(this, a); if (after) after(r); return r; } finally { rec(k, performance.now() - t0); } }; };
    const wrapS = (o, name, k) => { const f = o[name]; o[name] = function (...a) { const t0 = performance.now(); try { return f.apply(this, a); } finally { rec(k, performance.now() - t0); } }; };
    const B = window.Bonsai, KO = window.KernelOps, L = B.library;
    wrapA(KO, 'commitGroup', 'sign');
    wrapA(KO, 'verifyChain', 'verify');
    wrapA(B, 'foldChainToScene', 'foldTotal');
    wrapA(B, '_foldChain', 'workerRT', (d) => { if (d && d.stats) T.stats.push(d.stats); });
    wrapS(B, '_computeSeeds', 'seeds');
    wrapS(L, 'foldInsert', 'insertFold');
    wrapS(B.oplog, '_save', 'save');
    window.__AFreset = () => { T.t = {}; T.n = {}; T.stats = []; };
    window.__AFread = () => JSON.parse(JSON.stringify(T));
  });
  const fmt = (r, wall) => {
    const k = ['sign', 'verify', 'foldTotal', 'seeds', 'workerRT', 'insertFold', 'save'];
    const s = k.map(x => x + '=' + (r.t[x] != null ? r.t[x].toFixed(0) + 'ms/' + r.n[x] : 'VACUOUS')).join(' ');
    const st = r.stats.length ? r.stats[r.stats.length - 1] : null;
    return 'wallMs=' + wall.toFixed(0) + ' ' + s + (st ? ' worker{rebuilt=' + st.rebuilt + ' hits=' + st.hits + ' tess=' + st.tess + ' tessHits=' + st.tessHits + '}' : ' worker{VACUOUS: no worker fold}');
  };
  const timed = async (label, fnSrc, arg) => {
    await pg.evaluate(() => window.__AFreset());
    const out = await pg.evaluate(async (src, a) => { const f = eval(src); const t0 = performance.now(); const r = await f(a); return { wall: performance.now() - t0, r: r === undefined ? null : r }; }, fnSrc, arg);
    const r = await pg.evaluate(() => window.__AFread());
    const ops = await pg.evaluate(() => window.Bonsai.oplog.length);
    console.log(label + ' building=' + BLDG + ' ops=' + ops + ' ' + fmt(r, out.wall) + (out.r != null ? ' ret=' + JSON.stringify(out.r).slice(0, 120) : ''));
    return out;
  };

  const census = await pg.evaluate(() => {
    const ops = window.Bonsai.oplog._geomOps(); const c = {};
    ops.forEach(o => { c[o.op_type] = (c[o.op_type] || 0) + 1; });
    const ins = ops.filter(o => o.op_type === 'GEOM_INSERT' && !o.parameters.anchorOnly && o.parameters.realGeomHash && !(o.parameters.placement && (o.parameters.placement.rotX || o.parameters.placement.rotY)));
    const meshes = window.Bonsai.group().children.filter(m => m.isMesh);
    let verts = 0; meshes.forEach(m => { const p = m.geometry && m.geometry.attributes.position; if (p) verts += p.count; });
    return { byType: c, src: ins.length ? ins[0].id : null, srcVerts: null, meshes: meshes.length, verts };
  });
  console.log('§AF-CENSUS building=' + BLDG + ' ' + JSON.stringify(census.byType) + ' sceneMeshes=' + census.meshes + ' sceneVerts=' + census.verts + ' heapMB=' + await heap());

  // Q-b: warm no-change re-fold, then ONE real edit (GEOM_MOVE on one insert), then its undo
  await timed('§AF-REFOLD-WARM', 'async () => { await window.Bonsai.oplog._foldUpto(); }');
  await timed('§AF-REFOLD-WARM2', 'async () => { await window.Bonsai.oplog._foldUpto(); }');
  // Q-b decomposition: the worker round trip with the SAME seeds and NO ops — isolates the per-fold seed build
  const dec = await pg.evaluate(async () => {
    const B = window.Bonsai; const ops = B.oplog._geomOps().filter(o => o.op_type !== 'GEOM_INSERT'); const s = B._computeSeeds(B.oplog._geomOps());
    const sl = s.seedLayers || {}, sb = s.seedBoxes || {};
    const tris = Object.values(sl).reduce((a, l) => a + l.indices.length / 3, 0);
    const t0 = performance.now(); await B._foldChain([], s.hasSeed ? sb : undefined, s.hasLayerSeed ? sl : undefined); const seedOnly = performance.now() - t0;
    return { layerHosts: Object.keys(sl).length, boxHosts: Object.keys(sb).length, layerTris: tris, kernelOps: ops.length, seedOnlyMs: seedOnly };
  });
  console.log('§AF-SEED building=' + BLDG + ' layerSeedHosts=' + dec.layerHosts + ' boxSeedHosts=' + dec.boxHosts + ' layerTris=' + dec.layerTris + ' kernelOps=' + dec.kernelOps + ' seedOnlyWorkerMs=' + dec.seedOnlyMs.toFixed(0) + (dec.layerHosts + dec.boxHosts === 0 ? ' VACUOUS(no seeds)' : ''));
  if (census.src == null) { console.log('§AF-EDIT building=' + BLDG + ' VACUOUS: no real-mesh, untilted GEOM_INSERT to move'); return; }
  await timed('§AF-EDIT op=GEOM_MOVE', 'async (fid) => { const r = await window.Bonsai.oplog.commit({ op_type: "GEOM_MOVE", parameters: { parent: fid, dx: 0.1, dy: 0, dz: 0 } }, {}); return { id: r.id, verify: r.verify }; }', census.src);
  await timed('§AF-UNDO', 'async () => { await window.Bonsai.oplog.undo(); }');
  // Q-b leaf: draw a NEW wall (the from-scratch gesture: sketch -> GEOM_EXTRUDE_POLY, optimistic append, no re-fold), twice (1st may warm the kernel), then cut it (non-leaf -> full re-fold), then undo all 3
  for (const lab of ['§AF-DRAW-WALL#1', '§AF-DRAW-WALL#2']) await timed(lab, 'async () => { const r = await window.Bonsai.oplog.commit({ op_type: "GEOM_EXTRUDE_POLY", parameters: { profile: { points: [[0, -60], [4, -60], [4, -59.8], [0, -59.8]] }, depth: 3 } }, {}); window.__AFwall = r.id; return { id: r.id, appended: !!r.appended }; }');
  await timed('§AF-CUT-NEW-WALL', 'async () => { const r = await window.Bonsai.oplog.commit({ op_type: "GEOM_CUT", parameters: { parent: window.__AFwall, void: { c1: [1, -61, 1], c2: [2, -58, 2] } } }, {}); return { id: r.id }; }');
  await timed('§AF-UNDO3', 'async () => { await window.Bonsai.oplog.undo(); await window.Bonsai.oplog.undo(); await window.Bonsai.oplog.undo(); }');
  // Q-b slope inside one building: fold of the first n ops (scrub), warm (2nd pass of each)
  const N = census.byType ? Object.values(census.byType).reduce((a, b) => a + b, 0) : 0;
  for (const frac of [0.25, 0.5, 1]) {
    const n = Math.max(1, Math.round(N * frac));
    await pg.evaluate(async (n) => { await window.Bonsai.oplog.scrubTo(n); }, n);
    await timed('§AF-SCRUB n=' + n, 'async (n) => { await window.Bonsai.oplog.scrubTo(n); }', n);
  }
  // Q-e: save cost = the whole-DB export the app does after every commit
  const sv = await pg.evaluate(() => { const db = window.Bonsai.oplog.db; const t0 = performance.now(); const b = db.export(); const tx = performance.now() - t0; const t1 = performance.now(); window.Bonsai.oplog._save(); return { bytes: b.length, exportMs: tx, saveMs: performance.now() - t1, idbOnly: !!window.Bonsai.oplog._useIdbOnly }; });
  console.log('§AF-SAVE building=' + BLDG + ' ops=' + N + ' dbBytes=' + sv.bytes + ' exportMs=' + sv.exportMs.toFixed(0) + ' saveMs=' + sv.saveMs.toFixed(0) + ' target=' + (sv.idbOnly ? 'IndexedDB' : 'localStorage'));

  // Q-c: K instances of one real element (K GEOM_INSERT copies), then the "type edit" = one gesture moving all K
  for (const K of KS) {
    const h0 = await heap();
    await timed('§AF-TYPE K=' + K + ' step=insert', 'async (a) => { const src = window.Bonsai.oplog._geomOps().find(o => o.id === a.src); const ops = []; for (let i = 0; i < a.K; i++) { const P = JSON.parse(JSON.stringify(src.parameters)); P.placement = Object.assign({}, P.placement, { x: (P.placement.x || 0) + 0.5 * (i % 50), y: (P.placement.y || 0) + 0.5 * Math.floor(i / 50) + 40 }); ops.push({ op_type: "GEOM_INSERT", params: P }); } const r = await window.Bonsai.oplog.commitGesture(ops); return { n: r.ids.length, verify: r.verify, first: r.ids[0] }; }', { src: census.src, K });
    const h1 = await heap();
    await timed('§AF-TYPE K=' + K + ' step=edit-all', 'async (a) => { const ops = window.Bonsai.oplog._geomOps(); const ids = ops.slice(-a.K).filter(o => o.op_type === "GEOM_INSERT").map(o => o.id); const r = await window.Bonsai.oplog.commitGesture(ids.map(id => ({ op_type: "GEOM_MOVE", params: { parent: id, dx: 0, dy: 0, dz: 0.2 } }))); return { n: r.ids.length, verify: r.verify }; }', { K });
    const h2 = await heap();
    const vk = await pg.evaluate(() => { let v = 0; window.Bonsai.group().children.forEach(m => { const p = m.isMesh && m.geometry && m.geometry.attributes.position; if (p) v += p.count; }); return v; });
    console.log('§AF-TYPE-HEAP building=' + BLDG + ' K=' + K + ' heapMB before=' + h0 + ' afterInsert=' + h1 + ' afterEdit=' + h2 + ' sceneVerts=' + vk);
    await timed('§AF-TYPE K=' + K + ' step=undo-both', 'async () => { await window.Bonsai.oplog.undo(); await window.Bonsai.oplog.undo(); }');
  }
  const errs = t.errs.length; t.assert('no page errors during the probe', errs === 0, 'pageerrors=' + errs + (errs ? ' first=' + t.errs[0] : ''));
}, { protocolTimeout: 1800000 });
