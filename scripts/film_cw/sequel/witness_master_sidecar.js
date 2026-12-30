#!/usr/bin/env node
// §14.11 witness — the master schedule sidecars must match the viewer's contract (bim-ootb viewer/analysis_sidecar.js:137-156 for 4d.v1,
// viewer/export_4d.js for the task fields). THE ISSUE it proves/disproves: does the plan's output have the shape the 4D/5D viewer reads?
// Judged on the files the builder wrote (no browser; the OPFS load itself is NOT covered here).
// Usage: node witness_master_sidecar.js <out_4d.json> <out_5d.json>
'use strict';
const fs = require('fs');
const [f4, f5] = process.argv.slice(2);
let judged = 0, failed = 0;
const chk = (name, ok, info) => { judged++; if (!ok) failed++; console.log('§CW-MS-CHECK ' + name + ' ' + info + ' ' + (ok ? 'OK' : 'FAIL')); };
if (!f4 || !f5 || !fs.existsSync(f4) || !fs.existsSync(f5)) { console.log('§CW-MS-VERDICT INCONCLUSIVE sidecars missing - nothing judged'); process.exit(2); }
const s4 = JSON.parse(fs.readFileSync(f4, 'utf8')), s5 = JSON.parse(fs.readFileSync(f5, 'utf8'));
chk('4d-schema', s4.schema === '4d.v1' && Array.isArray(s4.tasks) && s4.tasks.length > 0, 'schema=' + s4.schema + ' tasks=' + (s4.tasks && s4.tasks.length));
const T = s4.tasks || [];
chk('4d-fields', T.every((t) => t.phase && t.startDate && t.finishDate && Number.isInteger(t.startDay) && Number.isInteger(t.finishDay)), 'every task has phase, startDate, finishDate, integer startDay/finishDay');
chk('4d-order', T.every((t) => t.startDay >= 0 && t.finishDay > t.startDay), 'day 0 anchored, each task finishes after it starts');
chk('4d-name-duration', T.every((t) => t.name && t.duration > 0), 'every task has a name and a positive duration (export_4d.js writes both)');
chk('4d-no-geometry', T.every((t) => Array.isArray(t.elements) && t.elements.length === 0), 'no element guid on any task (geometry is a later feature)');
chk('4d-piles', T.filter((t) => t.phase === 'Piling').reduce((a, t) => a + t.qty, 0) === 7575, 'driving quantity = Project Order 7,575');
chk('5d-schema', s5.schema === '5d.v1' && Array.isArray(s5.rows) && s5.rows.length > 0, 'schema=' + s5.schema + ' rows=' + (s5.rows && s5.rows.length));
chk('5d-fields', s5.rows.every((r) => r.disc && r.cls && typeof r.count === 'number' && r.count > 0), 'every row has disc, cls and a positive count');
console.log('§CW-MS-VERDICT ' + (!judged ? 'INCONCLUSIVE' : failed ? 'FAIL' : 'PASS') + ' judged=' + judged + ' failed=' + failed);
process.exit(failed ? 1 : 0);
