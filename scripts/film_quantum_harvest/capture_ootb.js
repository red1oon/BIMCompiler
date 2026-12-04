#!/usr/bin/env node
// ⚠ DO NOT REMOVE — film "Post Quantum Security? Checked!" (prompts/FILM_QUANTUM_HARVEST.md §5): the REAL lower frames. Runs the bim-ootb browser witnesses
// `erp/tests/witness_team_so.js` (the ERP Sales Order window in team mode, two browsers) and `erp/tests/poc_period_close_wire.js` (the glassbowl period-close page) with screenshot calls
// injected at fixed steps, stopping team_so BEFORE its Seatbelt step (a click timeout that also happens on origin/main, ERPSecurity §32). The witnesses' own logic is untouched: this file only
// copies each witness to a throw-away `_film_*.js` beside it, adds `__shot()` calls and (team_so) an early exit, runs it headless (run it under `env -u DBUS_SESSION_BUS_ADDRESS xvfb-run -a`), and deletes the copy.
// Output: <out>/shots/*.png + *.json (the page's element boxes, measured) + <out>/capture_*.log. READ THE LOGS. Usage: OOTB=<bim-ootb at origin/main> node capture_ootb.js [outDir]
'use strict';
const fs = require('fs'), path = require('path'), { spawnSync } = require('child_process');
const OOTB = process.env.OOTB; if (!OOTB) { console.error('§CAPTURE_FAIL set OOTB'); process.exit(2); }
const OUT = path.resolve(process.argv[2] || path.join(__dirname, 'out/ootb')), SH = path.join(OUT, 'shots'); fs.mkdirSync(SH, { recursive: true });
const HELPER = `
var __FS = require('fs'), __SH = process.env.FILM_SHOTS, __n = 0;
async function __shot(p, name) { await new Promise(function (r) { setTimeout(r, 600); }); await p.screenshot({ path: __SH + '/' + name + '.png' });
  var box = await p.evaluate(function () { var q = function (s) { var e = document.querySelector(s); if (!e) return null; var r = e.getBoundingClientRect(); return { x: r.x, y: r.y, w: r.width, h: r.height, text: (e.innerText || '').replace(/\\s+/g, ' ').trim().slice(0, 160) }; };
    return { vw: innerWidth, vh: innerHeight, chip: q('#team-chip'), toolbar: q('#idmp-toolbar'), tabs: q('#idmp-tabstrip'), grid: q('.idmp-grid'), conflicts: q('#team-conflicts'), body: q('body'), title: document.title, text: document.body.innerText.replace(/\\s+/g, ' ').slice(0, 600) }; });
  __FS.writeFileSync(__SH + '/' + name + '.json', JSON.stringify(box, null, 1)); console.log('§FILM_SHOT ' + name + ' viewport=' + box.vw + 'x' + box.vh + ' chip=' + (box.chip ? box.chip.text.slice(0, 80) : '-')); }
`;
function inject(src, anchor, add, label) { if (src.split(anchor).length !== 2) throw new Error('anchor not found exactly once: ' + label); return src.replace(anchor, (m) => m + add); }
function run(label, srcRel, cwd, edits) {
  const src = path.join(OOTB, srcRel), copy = path.join(path.dirname(src), '_film_' + path.basename(src)); let t = fs.readFileSync(src, 'utf8');
  edits.forEach(e => { t = e.replace ? t.replace(e.replace[0], e.replace[1]) : inject(t, e.after, e.add, e.after.slice(0, 40)); });
  fs.writeFileSync(copy, t);
  const log = path.join(OUT, 'capture_' + label + '.log'); const env = Object.assign({}, process.env, { FILM_SHOTS: SH }); delete env.DBUS_SESSION_BUS_ADDRESS;
  const r = spawnSync('xvfb-run', ['-a', 'node', copy], { cwd, env, encoding: 'utf8', maxBuffer: 1 << 28, timeout: 600000 }); fs.unlinkSync(copy);
  fs.writeFileSync(log, (r.stdout || '') + (r.stderr || '')); console.log('§CAPTURE ' + label + ' exit=' + r.status + ' log=' + log); return r.status;
}
const SHOT_A = (n) => "await __shot(pg.A, '" + n + "');\n", SHOT_B = (n) => "await __shot(pg.B, '" + n + "');\n";
const rc1 = run('team_so', 'erp/tests/witness_team_so.js', OOTB, [
  { replace: [/viewport: \{ width: 1400, height: 900 \}/g, 'viewport: { width: 1400, height: 900 }, deviceScaleFactor: 2'] },
  { after: "var fails = 0, judged = 0, inconclusive = [], errors = 0;", add: HELPER },
  { after: "var cA = await chip('A'), cB = await chip('B');", add: SHOT_A('team_A_open') + SHOT_B('team_B_open') },
  { after: "var projB = L.B.filter(function (t) { return /§TEAM_VISIT /.test(t); }).pop() || '';", add: SHOT_B('team_B_synced') },
  { after: "'A description=' + dA);", add: SHOT_A('team_A_edited') },
  { after: "'A=' + cfA.length + ' B=' + cfB.length);", add: SHOT_A('team_A_conflict') },
  { after: "console.log('\\n§TEAM-SEATBELT');", add: "await browser.close(); server.close(); console.log('§FILM_CAPTURE_STOP before the Seatbelt step'); process.exit(0);" }
]);
const rc2 = run('period_close', 'erp/tests/poc_period_close_wire.js', path.join(OOTB, 'erp'), [
  { replace: [/const context = await browser\.newContext\(\);/, 'const context = await browser.newContext({ viewport: { width: 1400, height: 900 }, deviceScaleFactor: 2 });'] },
  { after: "const ROOT = path.join(__dirname, '..');", add: HELPER },
  { after: "console.log('§WIRE-SEED ops=' + (seeded && seeded.n) + ' ok=' + (seeded && seeded.ok) + (seeded && seeded.err ? ' err=' + seeded.err : ''));", add: "await __shot(page, 'pc_seeded');" },
  { after: "console.log('§WIRE-PQSEAL rows=' + (seal && seal.rows) + ' ' + JSON.stringify(seal && (seal.v || seal.err)) + ' log=' + (logs.find(l => l.includes('§PQSEAL period=')) || '(no §PQSEAL line)'));", add: "await __shot(page, 'pc_sealed');" },
  { after: "console.log('§WIRE-RELOAD ' + bfLog);", add: "await __shot(page, 'pc_reload');" }
]);
console.log('§CAPTURE_DONE team_so=' + rc1 + ' period_close=' + rc2 + ' shots=' + fs.readdirSync(SH).filter(f => f.endsWith('.png')).length); process.exit(rc1 === 0 && rc2 === 0 ? 0 : 1);
