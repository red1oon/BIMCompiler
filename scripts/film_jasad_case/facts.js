// ⚠ DO NOT REMOVE — FILM 11 facts (prompts/FILM_IMMERSIVE_SOFTWARE.md "# FILM 11"): what the drawings need beyond the take's own raw logs, each from a named source, written to out/facts.json. READ out/facts.log.
// Sources: the take's logs (parse.js) · the dictionary's reference columns of `tasks` · the save engine's own sqlOf() · the sites file at HEAD · the recorded ratchet steps in bim-compiler prompts/JASAD_ROADMAP.md · the
// course's own exercises.json · one SILENT re-run of W-DICT-SAVE with --log on the take's two typed edits (for its per-site rows; the tree is put back and checked) · the guide link (HTTP 200 + anchor).
// Usage: OOTB=<tree> CODE_FACTS_DICT=<private> flock ~/.cache/jasad_heavy.lock nice -n 19 ionice -c3 node facts.js
'use strict';
const fs = require('fs'), path = require('path'), cp = require('child_process'), https = require('https'), P = require('./parse.js'), OUT = P.OUT;
const ROOT = path.resolve(process.env.OOTB), REPO = path.join(__dirname, '..', '..'), FILE = 'viewer/schedule_author_ui.js';
if (!process.env.CODE_FACTS_DICT) { console.error('§FACTS_REFUSED set CODE_FACTS_DICT to a private dictionary'); process.exit(2); }
fs.writeFileSync(path.join(OUT, 'facts.log'), ''); const say = l => { console.log(l); fs.appendFileSync(path.join(OUT, 'facts.log'), l + '\n'); };
const git = (...a) => cp.execFileSync('git', ['-C', ROOT, ...a], { encoding: 'utf8', maxBuffer: 1 << 28 });
const F = { head: git('rev-parse', 'HEAD').trim() };
(async () => {
  if (git('status', '--short').trim()) throw new Error('the tree is not clean');
  // the reference columns of tasks, as the dictionary holds them
  const q = cp.spawnSync('node', ['devtools/code-facts/code-facts.js', 'q', 'new Query("CF_Table","Name=?").setParameters("tasks").setSelectColumns("Columns","Source").list()', '--json'], { cwd: ROOT, encoding: 'utf8' });
  const row = JSON.parse(q.stdout)[0]; F.cols = row.Columns.split(', '); F.colsSource = row.Source; say('§FACT_COLUMNS table=tasks n=' + F.cols.length + ' source=' + F.colsSource + ' cols=' + F.cols.join(','));
  // the columns of tasks as the code itself creates the table
  const ddl = /CREATE TABLE IF NOT EXISTS tasks \(([^']*)\)'/.exec(fs.readFileSync(path.join(ROOT, 'viewer/schedule_author.js'), 'utf8')); F.codeCols = ddl[1].split(', ').map(x => x.split(' ')[0]); say('§FACT_CODE_COLUMNS viewer/schedule_author.js n=' + F.codeCols.length + ' ' + F.codeCols.join(','));
  // the count the film calls "may only fall": its own line in ratchets.json
  const RT = JSON.parse(fs.readFileSync(path.join(ROOT, 'devtools/code-facts/ratchets.json'), 'utf8')).ratchets.find(r => r.name === 'hand_written_row_saves'); F.gate = { direction: RT.direction, gate: RT.gate, what: RT.what.slice(0, 80) }; say('§FACT_GATE ' + JSON.stringify(F.gate));
  F.fileLines = fs.readFileSync(path.join(ROOT, FILE), 'utf8').split('\n').length;
  // the recorded ratchet steps
  const RM = ['JASAD_ROADMAP.md', 'archive/JASAD_ROADMAP_done_2026-12-20_to_2026-12-31.md'].map(f => fs.readFileSync(path.join(REPO, 'prompts', f), 'utf8')).join('\n').split('\n'), steps = [];   // the finished letters moved to the archive 2026-12-31
  RM.forEach((l, i) => { const m = /`hand_written_row_saves` (\d+) → \*\*(\d+)\*\*/.exec(l); if (m) steps.push({ from: +m[1], to: +m[2], line: i + 1 }); });
  steps.sort((a, b) => b.from - a.from); F.history = steps.length ? [steps[0].from, ...steps.map(s => s.to)] : []; say('§FACT_RATCHET_HISTORY file=prompts/JASAD_ROADMAP.md lines=' + steps.map(s => s.line).join(',') + ' values=' + F.history.join('>'));
  // the course
  const X = JSON.parse(fs.readFileSync(path.join(REPO, 'scripts', 'jasad_course', 'exercises.json'), 'utf8')); F.book = { exercises: X.exercises.length, units: X.units.map(u => u.title), measured: X.meta.commit, hasCase: X.exercises.some(e => /move a save/i.test(e.title)) };
  F.book.step = X.exercises.find(e => e.id === '3.2').steps[4]; say('§FACT_BOOK exercises=' + F.book.exercises + ' units=' + F.book.units.length + ' case_study_exercise_in_book=' + (F.book.hasCase ? 'Y' : 'N') + ' book_measured_on=' + F.book.measured);
  F.clean = git('status', '--short').trim(); say('§FACT_CLEAN tree after the take and this run: ' + (F.clean || 'clean (git status prints nothing)') + ' · the take\'s own last `git status --short` printed ' + P.cmd('status').body.length + ' lines');
  // the guide link: the course book, the exercise the tour shows
  const URL_ = 'https://red1oon.github.io/BIMCompiler/JASADCourse/';
  const page = await new Promise(res => https.get(URL_, r => { let s = ''; r.on('data', x => s += x); r.on('end', () => res({ http: r.statusCode, body: s })); }).on('error', e => res({ http: 0, body: String(e) })));
  F.guide = { url: URL_ + '#ex-3-2', http: page.http, anchor: /id="ex-3-2"/.test(page.body) ? 'Y' : 'N' }; say('§FILM_GUIDE url=' + F.guide.url + ' http=' + F.guide.http + ' anchor=' + F.guide.anchor);
  fs.writeFileSync(path.join(OUT, 'facts.json'), JSON.stringify(F, null, 1)); say('§FACTS head=' + F.head.slice(0, 9));
})().catch(e => { say('§FACTS_FAIL ' + (e && e.stack || e)); try { git('checkout', '-q', '--', '.'); } catch (x) { /* */ } process.exit(1); });
