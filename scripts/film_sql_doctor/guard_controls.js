// ⚠ DO NOT REMOVE — film 7: the guard's RED CONTROLS. A guard that cannot fail is not a guard: each control plants ONE defect through narr.js (NARR_BREAK=...) and the guard must exit 1 with the named check failing; the unplanted run must pass.
'use strict';
const cp = require('child_process'), path = require('path');
const run = (brk) => { const r = cp.spawnSync(process.execPath, [path.join(__dirname, 'guard.js')], { encoding: 'utf8', env: Object.assign({}, process.env, brk ? { NARR_BREAK: brk } : {}) }); return { code: r.status, fails: (r.stdout || '').split('\n').filter((l) => /^§FILM_GUARD FAIL/.test(l)).map((l) => l.split(' ')[2]) }; };
const base = run(''); console.log('§GUARD_RED control=none exit=' + base.code + ' fails=' + base.fails.length + ' expect=0 verdict=' + (base.code === 0 ? 'PASS' : 'FAIL'));
let bad = base.code === 0 ? 0 : 1;
[['ran', /^R:run\/run\.ran$/], ['amount', /^R:finding\/finding\.amount$/], ['notarget', /^S:finding\/(finding\.amount|zoom\.landed)$/], ['jargon', /^T:idea$/], ['number', /^N:honest$/], ['repair', /^F:repair$/], ['unmeasured', /^S:fix\/repair_row_unmeasured$/]].forEach(([b, re]) => { const r = run(b), hit = r.fails.some((k) => re.test(k)); if (!(r.code === 1 && hit)) bad++;
  console.log('§GUARD_RED control=' + b + ' exit=' + r.code + ' caught_by=' + JSON.stringify(r.fails.filter((k) => re.test(k))) + ' expect=' + re + ' verdict=' + (r.code === 1 && hit ? 'DETECTED' : 'MISSED')); });
console.log('§GUARD_RED_DONE controls=8 bad=' + bad); process.exit(bad ? 1 : 0);
