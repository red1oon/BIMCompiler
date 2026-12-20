#!/usr/bin/env node
// ⚠ DO NOT REMOVE — Civil Works plan film: the first day of each group as the 4D/5D page shows it, printed for the cards (spec prompts/FILM_CIVILWORKS_ERP_LIBERO.md §14.12).
//   Input = the hand-over the builder wrote (<out>.plan.json, the judged run); the page's OWN code builds the view (viewer/plan_view.js build) - nothing is worked out here.
//   The recorder's §SEQ_FACT line is cut at 500 characters, before the last groups; beats_plan.py cross-checks these dates against the ones the take did print.
// usage: node plan_groups.js <plan.json> [OOTB=<bim-ootb checkout>]   READ the §PLANFACT lines.
'use strict';
const fs = require('fs'), path = require('path');
const OOTB = process.env.OOTB || path.join(process.env.HOME, 'bim-ootb'), VW = path.join(OOTB, 'viewer');
const _log = console.log; console.log = function () {};
(async function () {
  const SQL = await require(process.env.SQLJS_DIR || path.join(OOTB, 'tests/node_modules/sql.js'))();
  const FS4 = require(path.join(VW, 'foreign_schedule.js')), SA = require(path.join(VW, 'schedule_author.js')), RD = require(path.join(VW, 'schedule_read_4d.js')), PV = require(path.join(VW, 'plan_view.js'));
  const pay = JSON.parse(fs.readFileSync(process.argv[2], 'utf8')), db = new SQL.Database(); FS4.adoptIntoDb(db, pay.schedule);
  const m = PV.build(db, { scheduleAuthor: SA, scheduleRead: RD });
  if (!m) { _log('§PLANFACT INCONCLUSIVE the page built no plan'); process.exit(1); }
  _log('§PLANFACT plan tasks=' + m.taskCount + ' total=' + m.total.toFixed(2) + ' span=' + m.start + '..' + m.finish);
  m.groups.forEach((g) => _log('§PLANFACT group="' + g.name + '" tasks=' + g.tasks + ' start=' + g.start + ' finish=' + g.finish + ' cost=' + g.cost.toFixed(2)));
})();
