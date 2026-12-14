// ⚠ DO NOT REMOVE — film "Revit — The Long March" PART V "Blitzkrieg", take C (prompts/FILM_REVIT_LONG_MARCH.md PART V STORYBOARD v1, beats 3, 4, 6, 10): Clinic online,
// NVIDIA GPU, under `flock /tmp/claude-1000/gpu.lock` + the browser lock, alone. Steps and checks after W-FAMILY-BOM (B1), W-FAMILY-COUNT page (P1), W-FAMILY-FLEX (§FAM-OTHER),
// W-FAMILY-YELLOW node (Y5 maxgap, Y8 slope) and W-BOM-ONE-ENGINE, at film tempo with real typed keys:
//   read at once: the app's own FamilyFlex.planFor + bomOf on EVERY live insert of the opened model (the page's memo by mesh hash), timed in the page;
//   each part's Σ qty = its piece count (W-FAMILY-BOM B1) · back to back: the railing (rule pick: the first IfcRailing whose w + 0.5 the app accepts with a run) w + 0.5,
//   then a furniture piece (the first IfcFurnishingElement accepted) w + 0.2 — one GEOM_PARAM each · one engine: window.BomStrategies REPEAT / SPAN counted during the
//   railing's resize · convention: the railing's count row (How it resizes, select data-pp-rule="rule.w.count") → "maxgap": ONE GEOM_PARAM rule.w.count; the
//   run's clear gap (pitch − baluster width) < the cited 0.100 m · slope: the first IfcRailing whose w plan takes the slope rule (§2.4) and accepts w + 1.0:
//   ONE GEOM_PARAM, §FAMILY-COUNT n → n + k along the slope, its w rule DEFAULT kind slope.
// Every number on screen is a § line of THIS run. Read take_C.log after every run; the exit code is not evidence.
'use strict';
const path = require('path'), fs = require('fs');
const C = require('./take_common');
const OO = process.env.OO, OUT = path.resolve(process.argv[2]); fs.mkdirSync(OUT, { recursive: true });
let pass = 0, fail = 0; const V = {};
const assert = (k, n, ok, x) => { V[k] = !!ok; if (ok) pass++; else fail++; console.log('  ' + (ok ? '✅ ' : '❌ ') + 'C ' + k + ' ' + n + (x ? '  ' + String(x).slice(0, 500) : '')); console.log('§TAKE_C_VERDICT ' + k + '=' + (ok ? 'PASS' : 'FAIL')); };
const cost = (step, line) => { const ms = ((line || '').match(/ ms=(\d+)/) || [])[1]; console.log('§TAKE_COST C step=' + step + ' ms=' + (ms != null ? ms : 'n/a')); };
const T4 = 1e-4, PRE = /^§PARAM commit |^§PARAM-REFUSE /;

(async () => {
  const S = await C.serve(OO), base = 'http://127.0.0.1:' + S.port, br = await C.launch({});
  const R = await C.rig(br, base, OUT, 'C'), pg = R.pg, K = C.kit(R);
  console.log('§TAKE_MACHINE ' + JSON.stringify(C.machine()) + ' chrome=' + await br.version());
  const t0 = Date.now(); await C.openResident(R, base, 'Clinic', t0);
  const elements = await pg.evaluate(() => window.__dc.elements());
  const BB = await pg.evaluate(() => { const all = new window.THREE.Box3(); for (const m of window.Bonsai.group().children) if (m.isMesh && !m.userData.anchor) { const b = new window.THREE.Box3().setFromObject(m); if (isFinite(b.min.x)) all.union(b); } return [all.min.x, all.min.y, all.min.z, all.max.x, all.max.y, all.max.z]; });
  console.log('§TAKE_C_SETUP bldg=Clinic elements=' + elements + ' open_s=' + ((Date.now() - t0) / 1000).toFixed(1) + ' box=' + JSON.stringify(BB.map(v => +v.toFixed(2))));
  await pg.evaluate(async () => { await window.Bonsai.paramLib(); if (window.DesignerParam.ladderLib) await window.DesignerParam.ladderLib(); });
  await pg.click('#ol-collapse').catch(() => { }); await C.sleep(300);
  const BCX = (BB[0] + BB[3]) / 2, BCY = (BB[1] + BB[4]) / 2;
  await K.camCut([BCX + 30, BB[1] - 26, 26], [BCX, BCY, 2]);
  await R.startRec(); await R.hold(400);

  // ═══ beat 3: every family of the opened model read as a BOM (the app's own planFor + bomOf), timed in the page ═══
  await R.mark('read_start');
  const RD = await pg.evaluate(() => { const FF = window.FamilyFlex, L = window.Bonsai.library, ops = window.DesignerParam.liveOps(), t0 = performance.now(); let parts = 0, lines = 0, pieces = 0, bad = 0, designs = new Set(), byCls = {};
    for (const o of ops) { const P = o.parameters || {}; if (o.op_type !== 'GEOM_INSERT' || !P.realGeomHash || P.anchorOnly) continue; const e = L.realGeometryEntry(P.realGeomHash); if (!e) continue;
      const A = FF.planFor(P.realGeomHash, e.v, e.f); if (!(A.axes.w.ok || A.axes.h.ok)) continue;
      const b = FF.bomOf(A, { w: A.axes.w.ok ? A.axes.w.ext : null, h: A.axes.h.ok ? A.axes.h.ext : null }); parts++; lines += b.lines.length; pieces += b.pieces; designs.add(P.realGeomHash); byCls[P.ifc_class] = (byCls[P.ifc_class] || 0) + 1;
      if (b.lines.reduce((s, x) => s + x.qty, 0) !== b.pieces) bad++; if (parts <= 3) console.log(FF.bomLine(b, 'fid ' + o.id)); }
    return { parts, designs: designs.size, lines, pieces, bad, byCls, ms: Math.round(performance.now() - t0) }; });
  await R.hold(2600); await R.mark('read_done', RD);
  console.log('§TAKE_C_READ parts=' + RD.parts + ' designs=' + RD.designs + ' lines=' + RD.lines + ' pieces=' + RD.pieces + ' sum_qty_mismatch=' + RD.bad + ' ms=' + RD.ms + ' byClass=' + JSON.stringify(RD.byCls));
  assert('READ', 'every accepted family of Clinic read as a BOM by the app\'s own planFor + bomOf: ' + RD.parts + ' parts, ' + RD.lines + ' lines; Σ qty = the piece count on every one (W-FAMILY-BOM B1)', RD.parts > 0 && RD.bad === 0, JSON.stringify(RD));

  // ═══ picks by rule ═══
  const pick = await pg.evaluate(async () => { const DP = window.DesignerParam, FF = window.FamilyFlex, L = window.Bonsai.library, ops = DP.liveOps(), tried = []; let rail = null, furn = null, slope = null;
    for (const o of ops) { const Q = o.parameters || {}; if (o.op_type !== 'GEOM_INSERT' || !Q.realGeomHash || Q.anchorOnly) continue;
      if (!rail && Q.ifc_class === 'IfcRailing') { const r = window.__dc.run(o.id); if (r && r.n >= 3) { const W = Math.round((r.w + 0.5) * 1e4) / 1e4, ck = await DP.checkFamily(o.id, o, 'w', W, ops); if (ck.ok) rail = Object.assign({ fid: o.id, W }, r); } }
      if (!slope && Q.ifc_class === 'IfcRailing') { const e = L.realGeometryEntry(Q.realGeomHash); if (e) { const A = FF.planFor(Q.realGeomHash, e.v, e.f); if (A.axes.w.ok && A.axes.w.slope) { const W = Math.round((A.axes.w.ext + 1.0) * 1e4) / 1e4, ck = await DP.checkFamily(o.id, o, 'w', W, ops); if (ck.ok) slope = { fid: o.id, W, ext: A.axes.w.ext, runs: (A.axes.w.runs || []).map(R => R.n) }; else tried.push(o.id + ':slope-plan but ' + ck.reason); } else if (tried.length < 40) tried.push(o.id + ':' + Q.realGeomHash.slice(0, 8) + ':' + (A.axes.w.ok ? 'ok-no-slope' : A.axes.w.reason)); } else tried.push(o.id + ':no-mesh'); }
      if (!furn && Q.ifc_class === 'IfcFurnishingElement') { const e = L.realGeometryEntry(Q.realGeomHash); if (e) { const A = FF.planFor(Q.realGeomHash, e.v, e.f); if (A.axes.w.ok) { const W = Math.round((A.axes.w.ext + 0.2) * 1e4) / 1e4, ck = await DP.checkFamily(o.id, o, 'w', W, ops); if (ck.ok) furn = { fid: o.id, W, ext: A.axes.w.ext }; } } }
      if (rail && furn && slope) break; }
    return { rail, furn, slope, tried }; });
  console.log('§TAKE_C_PICK ' + JSON.stringify(pick));
  if (!pick.rail || !pick.furn) { console.log('§TAKE_C FATAL no railing / furniture the rule accepts'); process.exit(1); }
  const camFor = (fid, back, up) => pg.evaluate((F, back, up) => { const T = window.THREE, b = window.__dc.box(F), c = new T.Vector3((b[0] + b[3]) / 2, (b[1] + b[4]) / 2, (b[2] + b[5]) / 2), kw = (b[3] - b[0]) >= (b[4] - b[1]) ? 0 : 1;
    const ms = window.Bonsai.group().children.filter(o => o.isMesh && o.visible && !o.userData.anchor && o.userData.featureId !== F); let best = null;
    for (const side of [1, -1]) for (const yaw of [0, 0.3, -0.3, 0.55, -0.55]) { const n = kw === 0 ? [Math.sin(yaw), side * Math.cos(yaw)] : [side * Math.cos(yaw), Math.sin(yaw)];
      const d = new T.Vector3(n[0], n[1], up).normalize(), h = new T.Raycaster(c.clone(), d, 0.05, 9).intersectObjects(ms, false)[0], free = h ? h.distance : 9; if (!best || free > best.free + 0.3) best = { d: [d.x, d.y, d.z], free }; }
    const dist = Math.max(1.6, Math.min(best.free - 0.25, back)); return { pos: [c.x + best.d[0] * dist, c.y + best.d[1] * dist, c.z + best.d[2] * dist], tgt: [c.x, c.y, c.z], free: best.free, dist }; }, fid, back, up);

  // ═══ beat 4: the railing, then the furniture piece, back to back (one row each); the engine counted on the railing ═══
  await pg.evaluate(() => { const B = window.BomStrategies; window.__bomCalls = { REPEAT: 0, SPAN: 0 }; if (B && !B.__wrapped) { ['REPEAT', 'SPAN'].forEach(k => { const f = B[k]; B[k] = function () { window.__bomCalls[k]++; return f.apply(this, arguments); }; }); B.__wrapped = true; } });
  const RC = await camFor(pick.rail.fid, 3.6, 0.32); await K.select(pick.rail.fid); await K.camCut(RC.pos, RC.tgt); await R.mark('rail_start'); await R.hold(300);
  const c0 = await pg.evaluate(() => Object.assign({}, window.__bomCalls)), h0 = await K.hash(pick.rail.fid);
  const e1 = await K.typed('rail', '#dim-param', 'w=' + pick.rail.W, PRE); await R.hold(900); await R.mark('rail_done');
  const c1 = await pg.evaluate(() => Object.assign({}, window.__bomCalls)), r1 = await K.run(pick.rail.fid), want = Math.floor((pick.rail.span + 0.5) / pick.rail.P + T4 / pick.rail.P) + 1;
  console.log('§TAKE_C_RAIL ' + (e1.line || '(no line)').slice(0, 220) + ' run ' + pick.rail.n + ' → ' + (r1 && r1.n) + ' want ' + want + ' | ' + (R.slog.slice(e1.mark).find(l => /^§FAMILY-BOM /.test(l)) || '(no §FAMILY-BOM)').slice(0, 220));
  console.log('§TAKE_C_ENGINE railing calls REPEAT=' + (c1.REPEAT - c0.REPEAT) + ' SPAN=' + (c1.SPAN - c0.SPAN) + ' (window.BomStrategies)');
  const FC = await camFor(pick.furn.fid, 3.2, 0.45); await K.select(pick.furn.fid); await K.camCut(FC.pos, FC.tgt); await R.mark('furn_start'); await R.hold(200);
  const e2 = await K.typed('furn', '#dim-param', 'w=' + pick.furn.W, PRE); await R.hold(1200); await R.mark('furn_done');
  const fb = await K.box(pick.furn.fid), fw = Math.max(fb[3] - fb[0], fb[4] - fb[1]);
  console.log('§TAKE_C_FURN ' + (e2.line || '(no line)').slice(0, 220) + ' w=' + fw);
  assert('BACK2BACK', 'the railing w=' + pick.rail.W + ' (ONE GEOM_PARAM; ' + pick.rail.n + ' → ' + want + ' balusters at the pitch) then a furniture piece w=' + pick.furn.W + ' (ONE GEOM_PARAM; overall w = typed) (F17, F16)',
    e1.rows.length === 1 && e1.rows[0].op_type === 'GEOM_PARAM' && !!r1 && r1.n === want && Math.abs(r1.P - pick.rail.P) <= T4 && e2.rows.length === 1 && e2.rows[0].op_type === 'GEOM_PARAM' && Math.abs(fw - pick.furn.W) <= 1e-3, JSON.stringify({ r1, fw }));
  assert('ENGINE', 'the railing\'s resize called window.BomStrategies REPEAT and SPAN (the module the shed\'s bay calls: one engine, W-BOM-ONE-ENGINE)', c1.REPEAT - c0.REPEAT >= 1 && c1.SPAN - c0.SPAN >= 1, JSON.stringify({ c0, c1 }));
  cost('rail', e1.line); cost('furn', e2.line);

  // ═══ beat 10: the railing's count row → "max gap (convention)" (the cited 100 mm sphere) ═══
  await K.select(pick.rail.fid); await K.camCut(RC.pos, RC.tgt);
  const panelRows = () => pg.evaluate(() => { const P = document.getElementById('pp-panel'); if (!P || P.style.display !== 'block') return null; return Array.from(P.querySelectorAll('.pp-rule')).map(r => ({ key: r.getAttribute('data-pp-rule-key'), level: r.getAttribute('data-pp-level'), title: r.getAttribute('title'), sel: r.querySelector('select') ? r.querySelector('select').getAttribute('data-pp-rule') : null, opts: r.querySelector('select') ? Array.from(r.querySelector('select').options).map(o => o.value) : [] })); });
  let pr = null; { const tw = Date.now(); while (Date.now() - tw < 15000) { pr = await panelRows(); if (pr && pr.some(r => r.sel === 'rule.w.count')) break; await R.hold(250); } }
  const cr = pr && pr.find(r => r.sel === 'rule.w.count');
  console.log('§TAKE_C_PANEL rows=' + JSON.stringify(pr).slice(0, 700));
  let gapOk = false, gap = null, e3 = null;
  if (cr && cr.opts.includes(JSON.stringify('maxgap'))) {
    const selp = await K.centre('#pp-panel select[data-pp-rule="rule.w.count"]'); await pg.evaluate(() => { const s = document.querySelector('#pp-panel select[data-pp-rule="rule.w.count"]'); s.scrollIntoView({ block: 'center' }); });
    await R.mark('gap_start', { panel: await K.rect('#pp-panel'), sel: await K.rect('#pp-panel select[data-pp-rule="rule.w.count"]') }); await R.glide(selp[0], selp[1], 600); await R.hold(300);
    const n0 = await K.len(), m = R.slog.length; await pg.select('#pp-panel select[data-pp-rule="rule.w.count"]', JSON.stringify('maxgap'));
    const l3 = await R.waitLine(/^§FAMILY-RULE-SWITCH |^§PARAM-REFUSE /, m, 30000); if (l3 && /SWITCH/.test(l3)) await R.settle(m); await R.hold(1500); await R.mark('gap_done', { panel: await K.rect('#pp-panel') });
    const rows3 = await K.rows(n0), r3 = await K.run(pick.rail.fid); gap = r3 && r3.pieceW != null ? r3.P - r3.pieceW : null; e3 = { line: l3, rows: rows3, run: r3 };
    const conv = (R.slog.filter(l => /CONVENTION|§FAMILY-CONVENTION/.test(l)).pop() || '').slice(0, 240);
    console.log('§TAKE_C_GAP ' + (l3 || '(no line)').slice(0, 240) + ' rows=' + JSON.stringify(rows3.map(r => [r.op_type, r.p && r.p.path, r.p && r.p.value])) + ' run=' + JSON.stringify(r3) + ' clear_gap=' + gap + ' | basis ' + JSON.stringify(cr.title).slice(0, 200) + ' | ' + conv);
    gapOk = rows3.length === 1 && rows3[0].op_type === 'GEOM_PARAM' && rows3[0].p.path === 'rule.w.count' && rows3[0].p.value === 'maxgap' && gap != null && gap < 0.100;
  } else console.log('§TAKE_C_GAP no "maxgap" option on the count row: ' + JSON.stringify(cr));
  assert('CONVENTION', 'the count row switched to "max gap (convention)" = ONE GEOM_PARAM rule.w.count; the clear gap between balusters < 0.100 m, the cited guard sphere (ADK 2013 ¶1.39 a; Y5 / Y6)', gapOk, JSON.stringify({ gap, rows: e3 && e3.rows.length }));

  // beat 11 (the slope) is shot in take D: the opened Clinic holds no railing that takes the slope rule (§TAKE_C_PICK tried: every other railing refused oblique)
  console.log('§TAKE_C_SLOPE moved to take D: ' + JSON.stringify(pick.tried));
  const v = await pg.evaluate(async () => { const r = await window.Bonsai.oplog.verify(); return { ok: !!(r && (r.ok === true || r === true)), r: JSON.stringify(r).slice(0, 160) }; });
  console.log('§DP-SIGNED C verify=' + v.r); assert('SIGNED', 'the whole op-log verifies (F10)', v.ok, v.r);
  console.log('§TAKE_C_OUTSIDE requests=' + R.outside.length + ' hosts=' + JSON.stringify([...new Set(R.outside.map(x => x.split('/').slice(0, 3).join('/')))]));
  console.log('§TAKE_C_ERRORS page=' + R.errs.length + ' ' + R.errs.slice(0, 3).join(' | '));
  await R.stopRec();
  R.save({ elements, verdicts: V, read: RD, pick, calls: { REPEAT: c1.REPEAT - c0.REPEAT, SPAN: c1.SPAN - c0.SPAN }, gap });
  console.log('§TAKE_C_RESULT ' + pass + ' PASS / ' + fail + ' FAIL');
  await br.close(); await S.close(); process.exit(fail ? 1 : 0);
})().catch(e => { console.log('§TAKE_C crash ' + String(e && e.stack || e).slice(0, 800)); process.exit(1); });
