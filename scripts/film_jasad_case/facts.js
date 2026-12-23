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
  // the engine's own text for the two calls of the take
  const DS = require(path.join(ROOT, 'common', 'dict_save.js'));
  F.newSql1 = DS.sqlOf('update', 'tasks', ['name'], ['task_id']); F.newSql2 = DS.sqlOf('update', 'tasks', ['schedule_start', 'schedule_finish', 'schedule_duration'], ['task_id']); say('§FACT_ENGINE_SQL first=' + JSON.stringify(F.newSql1) + ' second=' + JSON.stringify(F.newSql2));
  F.refusedSrc = fs.readFileSync(path.join(ROOT, 'viewer/scene.js'), 'utf8').split('\n').slice(800, 802).map(l => l.trim()); say('§FACT_REFUSED_SRC viewer/scene.js:801-802 ' + JSON.stringify(F.refusedSrc));
  F.pageTag = fs.readFileSync(path.join(ROOT, 'viewer/viewer.html'), 'utf8').split('\n')[137].trim(); say('§FACT_PAGE_TAG viewer/viewer.html:138 ' + JSON.stringify(F.pageTag));
  F.fileLines = fs.readFileSync(path.join(ROOT, FILE), 'utf8').split('\n').length;
  // the sites file as committed: its last two rows (what a row looks like)
  const sites = JSON.parse(git('show', 'HEAD:common/tests/dict_save_sites.json')).sites; F.sitesBefore = sites.length; F.sitesTail = sites.slice(-2).map(s => ({ file: s.file, line: s.line, fn: s.fn, table: s.table, verb: s.verb, sql: s.sql })); say('§FACT_SITES rows_at_head=' + F.sitesBefore);
  // the recorded ratchet steps
  const RM = fs.readFileSync(path.join(REPO, 'prompts', 'JASAD_ROADMAP.md'), 'utf8').split('\n'), steps = [];
  RM.forEach((l, i) => { const m = /`hand_written_row_saves` (\d+) → \*\*(\d+)\*\*/.exec(l); if (m) steps.push({ from: +m[1], to: +m[2], line: i + 1 }); });
  steps.sort((a, b) => b.from - a.from); F.history = steps.length ? [steps[0].from, ...steps.map(s => s.to)] : []; say('§FACT_RATCHET_HISTORY file=prompts/JASAD_ROADMAP.md lines=' + steps.map(s => s.line).join(',') + ' values=' + F.history.join('>'));
  // the course
  const X = JSON.parse(fs.readFileSync(path.join(REPO, 'scripts', 'jasad_course', 'exercises.json'), 'utf8')); F.book = { exercises: X.exercises.length, units: X.units.map(u => u.title), measured: X.meta.commit, hasCase: X.exercises.some(e => /move a save/i.test(e.title)) };
  F.book.step = X.exercises.find(e => e.id === '3.2').steps[4]; say('§FACT_BOOK exercises=' + F.book.exercises + ' units=' + F.book.units.length + ' case_study_exercise_in_book=' + (F.book.hasCase ? 'Y' : 'N') + ' book_measured_on=' + F.book.measured);
  // W-DICT-SAVE once more, silently, on the two edits exactly as typed in the take, for its per-site rows
  const sv = P.rd('shots_vsc.log'), typed = id => JSON.parse(new RegExp('^§FILM_TYPED id=' + id + ' lines=(.*)$', 'm').exec(sv)[1]);
  const edit = (from, lines) => { const f = path.join(ROOT, FILE), L = fs.readFileSync(f, 'utf8').split('\n'); L.splice(from - 1, lines.length, ...lines); fs.writeFileSync(f, L.join('\n')); };
  try {
    const run = a => cp.spawnSync('node', a, { cwd: ROOT, encoding: 'utf8', maxBuffer: 1 << 28 });
    run(['scripts/dict_save_freeze.js', FILE + ':211']); edit(211, typed('type1').map(l => l.replace('nam: name', 'name: name')));
    run(['scripts/dict_save_freeze.js', '--rev', 'HEAD', FILE + ':180']); edit(180, typed('type2'));
    F.sameDiff = P.cmd('diff').body.join('\n').replace(/^index .*$/m, '').trim() === git('diff', '-U0', FILE).replace(/^index .*$/m, '').trim();
    const lf = path.join(OUT, 'w_full.log'), w = run(['common/tests/witness_dict_save.js', '--log', lf]); const full = fs.readFileSync(lf, 'utf8').split('\n');
    const site = at => JSON.parse(full.filter(l => l.includes('"at":"' + at + '"') && l.trim().startsWith('site ')).pop().trim().slice(5));
    F.site211 = site(FILE + ':211'); F.site180 = site(FILE + ':180'); F.witnessLine = (full.filter(l => /^§DICT_SAVE_W /.test(l)).pop() || ''); fs.writeFileSync(lf, full.filter(l => /^§DICT_SAVE_W |schedule_author_ui\.js:(180|211)"/.test(l)).join('\n') + '\n');
    say('§FACT_WITNESS_ROWS exit=' + w.status + ' same_diff_as_the_take=' + F.sameDiff + ' site211=' + JSON.stringify(F.site211)); say('§FACT_WITNESS_ROWS site180=' + JSON.stringify(F.site180)); say('§FACT_WITNESS_LINE ' + F.witnessLine.slice(0, 600));
  } finally { git('checkout', '-q', '--', '.'); }
  F.clean = git('status', '--short').trim(); say('§FACT_CLEAN tree after the take and this run: ' + (F.clean || 'clean (git status prints nothing)') + ' · the take\'s own last `git status --short` printed ' + P.cmd('status').body.length + ' lines');
  // the guide link: the course book, the exercise the tour shows
  const URL_ = 'https://red1oon.github.io/BIMCompiler/JASADCourse/';
  const page = await new Promise(res => https.get(URL_, r => { let s = ''; r.on('data', x => s += x); r.on('end', () => res({ http: r.statusCode, body: s })); }).on('error', e => res({ http: 0, body: String(e) })));
  F.guide = { url: URL_ + '#ex-3-2', http: page.http, anchor: /id="ex-3-2"/.test(page.body) ? 'Y' : 'N' }; say('§FILM_GUIDE url=' + F.guide.url + ' http=' + F.guide.http + ' anchor=' + F.guide.anchor);
  fs.writeFileSync(path.join(OUT, 'facts.json'), JSON.stringify(F, null, 1)); say('§FACTS head=' + F.head.slice(0, 9));
})().catch(e => { say('§FACTS_FAIL ' + (e && e.stack || e)); try { git('checkout', '-q', '--', '.'); } catch (x) { /* */ } process.exit(1); });
