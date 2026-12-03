// ⚠ DO NOT REMOVE — film 7: the SHOOT's RED CONTROLS (a shoot that cannot fail is not a witness; PRIMAL LAW 4). Each control runs shoot_erp.js into its OWN scratch directory (SHOOT_ST) with ONE defect planted (SHOOT_BREAK), and the shoot must exit 1 with the named check failing.
//   The unplanted run (the real one, out/stills/plan.json) is the CONTROL and must be PASS and not caught.   READ the output: `§SHOOT_RED control=... caught_by=[...]`.
'use strict';
const cp = require('child_process'), fs = require('fs'), os = require('os'), path = require('path');
let bad = 0, n = 0;
const real = JSON.parse(fs.readFileSync(path.join(__dirname, 'out', 'stills', 'plan.json'), 'utf8')); console.log('§SHOOT_RED control=none plan_verdict=' + real.verdict + ' bad=' + real.bad + ' verdict=' + (real.verdict === 'PASS' ? 'PASS' : 'FAIL')); if (real.verdict !== 'PASS') bad++;
[['offbox', 'P'], ['wide', 'L'], ['tiny', 'R']].forEach(([brk, chk]) => { n++; const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'shoot_red_')); const r = cp.spawnSync(process.execPath, [path.join(__dirname, 'shoot_erp.js')], { encoding: 'utf8', env: Object.assign({}, process.env, { SHOOT_BREAK: brk, SHOOT_ST: dir }) });
  let plan = null; try { plan = JSON.parse(fs.readFileSync(path.join(dir, 'plan.json'), 'utf8')); } catch (e) { /* a crash is not a detection */ }
  const caught = plan ? Object.keys(plan.shots).filter((k) => plan.shots[k].checks && plan.shots[k].checks[chk] === false) : [], ok = r.status === 1 && plan && plan.verdict === 'FAIL' && caught.length > 0;
  console.log('§SHOOT_RED control=' + brk + ' exit=' + r.status + ' check=' + chk + ' caught_by=' + JSON.stringify(caught.slice(0, 4)) + ' (' + caught.length + ' shots) verdict=' + (ok ? 'DETECTED' : 'MISSED')); if (!ok) bad++; fs.rmSync(dir, { recursive: true, force: true }); });
console.log('§SHOOT_RED_DONE controls=' + n + ' bad=' + bad); process.exit(bad ? 1 : 0);
