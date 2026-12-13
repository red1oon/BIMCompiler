// ⚠ DO NOT REMOVE — film "Revit — The Long March" PART IV, take H (prompts/FILM_REVIT_LONG_MARCH.md PART IV STORYBOARD v1, beat 12 — the Part V act, V1):
// Hospital online, NVIDIA GPU, under `flock /tmp/claude-1000/gpu.lock` + the browser lock, alone. The step and the check are W-LEVELS L1 / L2 on Hospital
// (bim-ootb modeller/tests/witness_levels.js BLDG=Hospital): the Wall tool's level list (#dim-level) holds the model's storeys; "Level 3" picked; a 2-click wall
// beside the building → its mesh zmin = Level 3's height, which is ALSO read here independently from the source IFC by IfcOpenShell (levels_ifc.py storeys:
// IfcBuildingStorey placement z), ≤1e-5. Every number on screen is a § line of THIS run. Read take_H.log after every run; the exit code is not evidence.
// usage: OO=<bim-ootb worktree> node take_hospital.js <out dir>
'use strict';
const path = require('path'), fs = require('fs'), cp = require('child_process'), os = require('os');
const C = require('./take_common');
const OO = process.env.OO, OUT = path.resolve(process.argv[2]); fs.mkdirSync(OUT, { recursive: true });
const SRC = path.join(os.homedir(), 'bim-compiler', 'internal', 'UNMERGED', 'Hospital_IFC4_ARC.ifc'), STOREY = 'Level 3';
let pass = 0, fail = 0; const V = {};
const assert = (k, n, ok, x) => { V[k] = !!ok; if (ok) pass++; else fail++; console.log('  ' + (ok ? '✅ ' : '❌ ') + 'H ' + k + ' ' + n + (x ? '  ' + String(x).slice(0, 500) : '')); console.log('§TAKE_H_VERDICT ' + k + '=' + (ok ? 'PASS' : 'FAIL')); };

(async () => {
  const py = cp.spawnSync(require(path.join(OO, 'modeller', 'tests', 'pyenv.js')), [path.join(OO, 'modeller', 'tests', 'levels_ifc.py'), 'storeys', SRC], { encoding: 'utf8', maxBuffer: 1 << 26 });
  let src = {}; try { src = JSON.parse(py.stdout.trim().split('\n').pop()); } catch (e) { src = { error: (py.stderr || '').slice(-300) }; }
  const S3 = (src.storeys || []).find(s => s.name === STOREY);
  console.log('§TAKE_H_IFC source=' + SRC + ' storeys=' + JSON.stringify((src.storeys || []).map(s => [s.name, s.z])) + (src.error ? ' ERROR ' + src.error : ''));
  const S = await C.serve(OO), base = 'http://127.0.0.1:' + S.port, br = await C.launch({});
  const R = await C.rig(br, base, OUT, 'H'), pg = R.pg, K = C.kit(R);
  console.log('§TAKE_MACHINE ' + JSON.stringify(C.machine()) + ' chrome=' + await br.version());
  const t0 = Date.now(); await C.openResident(R, base, 'Hospital', t0);
  const elements = await pg.evaluate(() => window.__dc.elements());
  const BB = await pg.evaluate(() => { const all = new window.THREE.Box3(); for (const m of window.Bonsai.group().children) if (m.isMesh && !m.userData.anchor) { const b = new window.THREE.Box3().setFromObject(m); if (isFinite(b.min.x)) all.union(b); } return [all.min.x, all.min.y, all.min.z, all.max.x, all.max.y, all.max.z]; });
  console.log('§TAKE_H_SETUP bldg=Hospital elements=' + elements + ' open_s=' + ((Date.now() - t0) / 1000).toFixed(1) + ' box=' + JSON.stringify(BB.map(v => +v.toFixed(2))));
  await K.toolOn('wall'); await K.setMode('line'); await pg.select('#dim-wall-type', '').catch(() => { }); await K.typeIn('#dim-wall-t', '0.2'); await K.typeIn('#dim-wall-h', '3');
  const lv = await pg.evaluate(() => { const W = window.DesignerWall; if (!W || !W._levelChoices) return null; const C = W._levelChoices(); return { model: C.model.map(L => ({ name: L.name, z: L.z, guid: L.guid })) }; });
  const L3 = lv && lv.model.find(m => m.name === STOREY);
  console.log('§TAKE_H_LEVELS app model storeys=' + JSON.stringify(lv && lv.model.map(m => [m.name, m.z])) + ' Level 3=' + JSON.stringify(L3));
  if (!L3 || !S3) { console.log('§TAKE_H FATAL no "' + STOREY + '" in the app list or the IFC'); process.exit(1); }
  const zL = L3.z, X0 = Math.ceil(BB[3] + 5), Y0 = Math.round((BB[1] + BB[4]) / 2), X1 = X0, Y1 = Y0 + 8;
  const CAM = [[X0 + 17, Y0 - 13, zL + 7.5], [X0 - 3, Y0 + 4, zL - 0.5]];
  await K.camCut(CAM[0], CAM[1]);
  await R.startRec(); await R.hold(700);
  await R.mark('lvl3_start'); await R.hold(300);
  // the level list, picked as a user does: the select shown, then the storey chosen
  await R.glide(...(await K.centre('#dim-level')), 600); await R.hold(250);
  await pg.select('#dim-level', 'm:' + L3.guid); await R.hold(500); await R.mark('lvl3_picked', { level: await K.rect('#dim-level'), stat: await K.stat() });
  const n0 = await K.len(), m = R.slog.length;
  await K.clickAt(X0, Y0, zL, 650); await R.mark('lvl3_click2'); await K.clickAt(X1, Y1, zL, 800);
  const wl = await R.waitLine(/^§WALL commit |^§WALL-REFUSE /, m, 30000); if (wl && / commit /.test(wl)) await R.settle(m); await R.hold(1600); await R.mark('lvl3_done');
  const rows = await K.rows(n0), w = rows.find(r => r.op_type === 'GEOM_WALL'), lr = rows.find(r => r.op_type === 'GEOM_LEVEL'), bx = w ? await K.box(w.id) : null;
  console.log('§TAKE_H_WALL ' + (wl || '(no line)').slice(0, 220) + ' rows=' + JSON.stringify(rows.map(r => r.op_type)) + ' zmin=' + (bx && bx[2]) + ' app z=' + zL + ' IFC z=' + S3.z + ' level row=' + JSON.stringify(lr && lr.p));
  assert('LEVEL3', 'a 2-click wall with "' + STOREY + '" picked stands at its height: mesh zmin = ' + zL + ' = the source IFC\'s IfcBuildingStorey placement z ' + S3.z + ' (IfcOpenShell, ≤1e-5); the wall records the storey (V1)',
    !!bx && Math.abs(bx[2] - zL) <= 1e-5 && Math.abs(zL - S3.z) <= 1e-5 && !!lr && String(w.p.level) === String(lr.id) && lr.p.source && lr.p.source.guid === S3.guid, JSON.stringify({ zmin: bx && bx[2], zL, ifc: S3.z }));
  await K.toolOff(); await R.hold(400);
  console.log('§TAKE_H_OUTSIDE requests=' + R.outside.length + ' hosts=' + JSON.stringify([...new Set(R.outside.map(x => x.split('/').slice(0, 3).join('/')))]));
  console.log('§TAKE_H_ERRORS page=' + R.errs.length + ' ' + R.errs.slice(0, 3).join(' | '));
  await R.stopRec();
  R.save({ elements, verdicts: V, zL, ifcZ: S3.z, storey: STOREY, wallZmin: bx && bx[2] });
  console.log('§TAKE_H_RESULT ' + pass + ' PASS / ' + fail + ' FAIL');
  await br.close(); await S.close(); process.exit(fail ? 1 : 0);
})().catch(e => { console.log('§TAKE_H crash ' + String(e && e.stack || e).slice(0, 800)); process.exit(1); });
