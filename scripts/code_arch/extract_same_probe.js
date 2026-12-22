#!/usr/bin/env node
// # ⚠ DO NOT REMOVE — SPEC (W-EXTRACT-SAME): prompts/JASAD_ROADMAP.md, G2b "B3b — BUILD SPEC" item 5. Read the log after every run: the exit code is not evidence.
// ISSUE THIS PROVES OR DISPROVES: "the IFC extractor's saves moved to the dictionary save (common/dict_save.js) and it still writes the same database, no slower".
//   W-DICT-SAVE proves each moved statement apart, on a scratch table. Nothing there runs the extractor: a column list that names the right columns in the
//   wrong ORDER for the values the extractor gives, or an engine the extractor cannot find, would pass it.
// WHAT: two bim-ootb trees (before = main, after = the branch), the same IFC files. Each tree's OWN command-line tool (modeller/tools/extract_ifc2db.js) extracts each
//   file into a fresh database; then, per file:
//   S1 the two databases hold the same tables, each with the same CREATE text
//   S2 every table holds the same rows in the same order, compared through SQLite's quote() (types and blobs kept); the one clock value,
//      project_metadata.import_date, is compared by presence
//   With two or more files, one more pair of runs federates the second into the first (--federate): the tool's own two saves.
//   S3 WHICH MOVED SAVES RAN: the population is the after-tree's frozen rows of the two files (common/tests/dict_save_sites.json). A save is exercised when its table
//      got a row from it in at least one run (an update: a column it sets is not null; the tool's two: a row the single extract of file 1 does not hold).
//      A save no file exercised is NAMED: this probe proves nothing for it.
//   S4 time: the trees run in turn, --runs times each (default 5), the best of each; slower by more than 3 % FAILS (roadmap G2b, Decided 5).
//   RED: the after-tree's tool, extractor and common/ copied to a scratch folder, two column names of one moved call swapped: that table must differ.
//   INCONCLUSIVE when no file was read, when no moved save was exercised (two trees with no move between them), or when the red could not be planted.
// RUN (node only; one heavy job at a time; NODE_PATH = the node_modules that holds better-sqlite3 and web-ifc, which the tool itself needs: this repo's):
//   NODE_PATH=<bim-compiler>/node_modules nice -n 19 node scripts/code_arch/extract_same_probe.js <root before> <root after> [--runs N] <file.ifc> … < /dev/null > logs/extract_same.log 2>&1
'use strict';
const fs = require('fs'), path = require('path'), os = require('os'), cp = require('child_process');
const argv = process.argv.slice(2), ri = argv.indexOf('--runs'), RUNS = ri >= 0 ? +argv.splice(ri, 2)[1] : 5;
const [BEFORE, AFTER] = argv.slice(0, 2).map(p => path.resolve(p || '')), FILES = argv.slice(2).map(p => path.resolve(p));
const say = s => console.log(s), TOOL = 'modeller/tools/extract_ifc2db.js', CORE = 'modeller/dxf2bim/ifc_extract_core.js', SITES = 'common/tests/dict_save_sites.json';
if (!fs.existsSync(path.join(BEFORE, TOOL)) || !fs.existsSync(path.join(AFTER, TOOL))) { say('usage: extract_same_probe.js <bim-ootb root before> <bim-ootb root after> [--runs N] <file.ifc> …'); process.exit(2); }
let Database; try { Database = require('better-sqlite3'); } catch (e) { say('§EXTRACT_SAME verdict=INCONCLUSIVE reason="better-sqlite3 is not found: set NODE_PATH to the node_modules that holds it and web-ifc (the tool needs both)"'); process.exit(1); }
const SEP = '\u0001';   // between the quoted values of a row (a value's own text never holds it un-escaped: quote() writes text as '…' and a blob as X'…')
const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'extract-same-'));

/** One run of a tree's own tool: { ok, ms, db, log }. */
function extract(root, name, ifc, federate) {
  const out = path.join(tmp, name + '.db'), t0 = process.hrtime.bigint();
  const r = cp.spawnSync(process.execPath, [path.join(root, TOOL), '--ifc', ifc, '-o', out].concat(federate ? ['--federate', federate] : []), { encoding: 'utf8', maxBuffer: 256 << 20, stdio: ['ignore', 'pipe', 'pipe'] });
  return { ok: r.status === 0 && fs.existsSync(out), ms: Number(process.hrtime.bigint() - t0) / 1e6, db: out, log: (r.stdout || '') + (r.stderr || '') };
}
/** A database as { table: { create, cols, rows: [quoted row text] } }. */
function dump(file) {
  const d = new Database(file, { readonly: true }), out = {};
  for (const t of d.prepare("SELECT name, sql FROM sqlite_master WHERE type='table' ORDER BY name").all()) {
    const cols = d.prepare(`PRAGMA table_info(${t.name})`).all().map(c => c.name), clock = t.name === 'project_metadata';
    const rows = d.prepare(`SELECT ${cols.map(c => `quote(${c}) AS ${c}`).join(', ')} FROM ${t.name} ORDER BY rowid`).all().map(r => clock && r.key === "'import_date'" ? "'import_date'" + SEP + '<clock>' : cols.map(c => r[c]).join(SEP));
    out[t.name] = { create: t.sql, cols, rows };
  }
  d.close(); return out;
}
/** Two dumps compared: { tables, same, schema, rows, differ: [names] }. */
function compare(a, b) {
  const names = [...new Set(Object.keys(a).concat(Object.keys(b)))].sort(), differ = []; let same = 0, schema = 0, rows = 0;
  for (const t of names) {
    const x = a[t], y = b[t], sch = !!x && !!y && x.create === y.create, eq = !!x && !!y && x.rows.length === y.rows.length && x.rows.every((r, i) => r === y.rows[i]);
    if (sch) schema++; if (eq) same++; else differ.push(t + (x && y ? `(${x.rows.length} vs ${y.rows.length} rows, first differing row ${x.rows.findIndex((r, i) => r !== y.rows[i])})` : '(in one tree only)'));
    rows += y ? y.rows.length : 0;
  }
  return { tables: names.length, same, schema, rows, differ };
}

(async () => {
  const files = FILES.filter(f => fs.existsSync(f)); FILES.filter(f => !fs.existsSync(f)).forEach(f => say('  no such file: ' + f));
  const moved = JSON.parse(fs.readFileSync(path.join(AFTER, SITES), 'utf8')).sites.filter(o => o.file === CORE || o.file === TOOL);
  const movedBefore = JSON.parse(fs.readFileSync(path.join(BEFORE, SITES), 'utf8')).sites.filter(o => o.file === CORE || o.file === TOOL).length;
  say(`§EXTRACT_SAME_START before=${BEFORE} after=${AFTER} files=${files.length} runs=${RUNS} moved_saves_after=${moved.length} moved_saves_before=${movedBefore}`);
  let tables = 0, same = 0, schema = 0, rows = 0, fails = 0, pairs = 0; const afterDumps = [], best = { before: [], after: [] }, differ = [];
  for (const [i, f] of files.entries()) {
    const b = extract(BEFORE, 'before_' + i, f), a = extract(AFTER, 'after_' + i, f);
    if (!b.ok || !a.ok) { fails++; say(`  FAIL ${path.basename(f)}: the ${b.ok ? 'after' : 'before'} tree's tool did not write a database: ${(b.ok ? a : b).log.trim().split('\n').pop().slice(0, 300)}`); continue; }
    const da = dump(a.db), c = compare(dump(b.db), da); pairs++; afterDumps.push({ name: path.basename(f), d: da });
    tables += c.tables; same += c.same; schema += c.schema; rows += c.rows; differ.push(...c.differ.map(x => path.basename(f) + ':' + x));
    say(`  ${c.same === c.tables && c.schema === c.tables ? 'PASS' : 'FAIL'} ${path.basename(f)}: tables=${c.tables} same_rows=${c.same}/${c.tables} same_create=${c.schema}/${c.tables} rows=${c.rows}${c.differ.length ? ' differ=' + c.differ.join(',') : ''}`);
    let tb = b.ms, ta = a.ms;   // the trees in turn; the first pair above counts as one run of each
    for (let n = 1; n < RUNS; n++) { const x = extract(BEFORE, 'time_b', f), y = extract(AFTER, 'time_a', f); if (x.ok) tb = Math.min(tb, x.ms); if (y.ok) ta = Math.min(ta, y.ms); }
    best.before.push(tb); best.after.push(ta); say(`  time ${path.basename(f)}: best of ${RUNS} before=${tb.toFixed(0)} ms after=${ta.toFixed(0)} ms`);
  }
  let fed = null;
  if (files.length > 1 && !fails) {   // the tool's own two saves: the second file federated into the first
    const b = extract(BEFORE, 'before_fed', files[0], files[1]), a = extract(AFTER, 'after_fed', files[0], files[1]);
    if (!b.ok || !a.ok) { fails++; say(`  FAIL federate: the ${b.ok ? 'after' : 'before'} tree's tool did not write a database: ${(b.ok ? a : b).log.trim().split('\n').pop().slice(0, 300)}`); }
    else { fed = dump(a.db); const c = compare(dump(b.db), fed); pairs++; tables += c.tables; same += c.same; schema += c.schema; rows += c.rows; differ.push(...c.differ.map(x => 'federate:' + x));
      say(`  ${c.same === c.tables && c.schema === c.tables ? 'PASS' : 'FAIL'} federate ${path.basename(files[1])} into ${path.basename(files[0])}: tables=${c.tables} same_rows=${c.same}/${c.tables} same_create=${c.schema}/${c.tables} rows=${c.rows}${c.differ.length ? ' differ=' + c.differ.join(',') : ''}`); }
  }
  // S3: which moved saves ran
  const ran = [], idle = [];
  for (const o of moved) {
    const label = `${o.file === TOOL ? 'tool' : 'core'}:${o.verb}:${o.table}`; let hit = false;
    if (o.file === TOOL) { const one = afterDumps[0] && afterDumps[0].d[o.table], two = fed && fed[o.table]; hit = !!one && !!two && two.rows.some(r => !one.rows.includes(r)); }
    else if (o.verb === 'update') { const set = /\bSET\s+(\w+)\s*=/i.exec(o.sql)[1]; hit = afterDumps.some(x => { const t = x.d[o.table], at = t ? t.cols.indexOf(set) : -1; return at >= 0 && t.rows.some(r => r.split(SEP)[at] !== 'NULL'); }); }
    else hit = afterDumps.some(x => x.d[o.table] && x.d[o.table].rows.length > 0);
    (hit ? ran : idle).push(label);
  }
  // RED: two column names of one moved call swapped in a scratch copy of the after tree
  let red = 'not planted';
  if (afterDumps.length && moved.length) {
    const rd = path.join(tmp, 'red'), cpDir = (rel, only) => { fs.mkdirSync(path.join(rd, rel), { recursive: true }); for (const n of fs.readdirSync(path.join(AFTER, rel))) if (/\.js$/.test(n) && (!only || only.test(n))) fs.copyFileSync(path.join(AFTER, rel, n), path.join(rd, rel, n)); };
    cpDir('common'); cpDir('modeller/dxf2bim'); cpDir('modeller/tools', /^extract_ifc2db\.js$/); if (fs.existsSync(path.join(AFTER, 'node_modules'))) fs.symlinkSync(fs.realpathSync(path.join(AFTER, 'node_modules')), path.join(rd, 'node_modules'));
    const core = fs.readFileSync(path.join(rd, CORE), 'utf8'), from = "'element_transforms', ['guid', 'center_x', 'center_y'", to = "'element_transforms', ['guid', 'center_y', 'center_x'";
    if (core.includes(from)) { fs.writeFileSync(path.join(rd, CORE), core.replace(from, to)); const r = extract(rd, 'red', files[0]), ref = extract(BEFORE, 'red_ref', files[0]);
      red = r.ok && ref.ok ? (compare(dump(ref.db), dump(r.db)).differ.some(x => /^element_transforms\(/.test(x)) ? 'caught' : 'NOT CAUGHT') : 'the scratch copy did not run: ' + r.log.trim().split('\n').pop().slice(0, 200); }
    else red = 'not planted (the after tree has no such call)';
    say(`  ${red === 'caught' ? 'PASS' : 'FAIL'} red: element_transforms' center_x / center_y swapped in the call's column list: ${red}`);
  }
  const sum = a => a.reduce((x, y) => x + y, 0), tb = sum(best.before), ta = sum(best.after), delta = tb ? (ta - tb) / tb * 100 : 0;
  const verdict = !pairs || !moved.length || !ran.length || /^not planted/.test(red) ? 'INCONCLUSIVE' : !fails && same === tables && schema === tables && red === 'caught' && delta <= 3 ? 'PASS' : 'FAIL';
  if (differ.length) say('  differ: ' + differ.join(' · '));
  say(`§EXTRACT_SAME files=${files.length} pairs=${pairs} tables=${tables} rows=${rows} same_tables=${same}/${tables} schema_same=${schema}/${tables} saves_exercised=${ran.length}/${moved.length} unexercised=[${idle.join(', ')}] ms_before=${tb.toFixed(0)} ms_after=${ta.toFixed(0)} delta_pct=${delta.toFixed(2)} runs=${RUNS} red=${red === 'caught' ? '1/1' : '0/1'} verdict=${verdict}`);
  fs.rmSync(tmp, { recursive: true, force: true });
  process.exit(verdict === 'PASS' ? 0 : 1);
})().catch(e => { console.error(e); process.exit(1); });
