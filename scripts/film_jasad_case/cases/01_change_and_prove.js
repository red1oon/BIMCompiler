// ⚠ DO NOT REMOVE — FILM 11 case 1 "Change it, and prove it", SECOND CUT (prompts/FILM_IMMERSIVE_SOFTWARE.md "# FILM 11" + "## FILM 11 v1 REVIEW"). The script first: a spoken explanation to a developer who knows JavaScript and SQL and
// none of these tools. Every line names the picture it is spoken over (real:<shot> · draw:<name> · book:<name> · card:<name>); check_cue.js proves from the final subtitle times that each line is heard while that picture is on
// screen. At most ONE spoken number per beat. "Row" means a row of a database table and nothing else. Read out/guard.log, out/cards.log, out/cue.log.
'use strict';
const fs = require('fs'), path = require('path'), P = require('../parse.js'), K = require('../kit.js');
const { O, B, G, R, W: WHITE, DIM, MONO, esc } = K;

exports.meta = { stem: 'JASAD_Case_Study_01_Change_And_Prove', question: 'I changed one line that saves data. How do I know nothing else moved?' };

// ---------------------------------------------------------------------------------------------------------------- what the logs say
const c = id => P.cmd(id), S = () => P.shots(), body = id => c(id).body.join('\n');
const edRows = shot => (((S()[shot] || {}).screen || {}).ed || []).map(r => r.t).join('\n');
const sqlLines = () => body('sqlprint').split('\n').filter(l => /^UPDATE /.test(l));
const frozenSql = id => P.m1(body(id), /:: (.*?) <- \d+ value/);
const squash = s => String(s).replace(/\s*,\s*/g, ',');
exports.resolvers = () => ({
  'desk.question': () => /d\.run\("UPDATE tasks SET name=\? WHERE task_id=\?"/.test(edRows('desk')) ? 'Y' : 'N',
  'practice.back': () => c('status').exit === 0 && c('status').body.length === 0 && c('putback').exit === 0 ? 'Y' : 'N',
  'impact.writes': () => /writes table\s+tasks\s+viewer\/schedule_author_ui\.js\s+211/.test(body('impact')) ? 'Y' : 'N',
  'impact.places': () => P.m1(body('impact'), /tasks: (\d+) places in \d+ files/) || 'none',
  'map.top': () => { const L = body('map').split('\n').map(l => /^\s*(\d+) (\S+)/.exec(l)).filter(Boolean).sort((a, b) => b[1] - a[1]); const sum = L.reduce((s, m) => s + +m[1], 0); return String(sum) === P.m1(body('impact'), /tasks: (\d+) places/) && String(L.length) === P.m1(body('impact'), /places in (\d+) files/) && +L[0][1] * 2 > sum ? L[0][2] : 'no single file holds most of them'; },
  'panel.writes': () => { const s = S().panel_before || {}; return (s.chipsLit || []).join('|') === 'schedule writes' && (s.rows || [])[0] === 'table tasks W' ? 'Y' : 'N'; },
  'freeze1.kept': () => /FROZEN viewer\/schedule_author_ui\.js:211 /.test(body('freeze1')) && /wrote=common\/tests\/dict_save_sites\.json/.test(body('freeze1')) ? 'Y' : 'N',
  'freeze1.values': () => P.m1(body('freeze1'), /<- (\d+) value\(s\)/) || 'none',
  'typed1.form': () => /DictSave\.update\(d, 'tasks', \{ nam: name \}, \{ task_id: tid \}\);/.test((S().typed1 || {}).line || '') ? 'Y' : 'N',
  'typed1.nosql': () => !/UPDATE|\?/.test((S().typed1 || {}).line || 'UPDATE') ? 'Y' : 'N',
  'advise.nocolumn': () => /unknown-column .*nam is not a column of tasks \(SQLite: no such co/.test(body('advise')) && ((S().problems1 || {}).diags || []).some(d => /SQLite: no such column: nam\b/.test(d.msg)) ? 'Y' : 'N',
  'advise.nearest': () => /nearest: name, status, task_id/.test(body('advise')) ? 'Y' : 'N',
  'fix.gone': () => /\{ name: name \}/.test((S().fix_typed || {}).line || '') && !((S().problems2 || {}).diags || []).some(d => /advise/.test(d.code)) ? 'Y' : 'N',
  'w1.fail': () => /FAIL a hand-written row save is left beside a moved one: viewer\/schedule_author_ui\.js:180 /.test(body('w1')) && /hand_writes_left=1\b/.test(body('w1')) && /verdict=FAIL/.test(body('w1')) ? 'Y' : 'N',
  'freeze2x.edited': () => /REFUSED viewer\/schedule_author_ui\.js:180: the file has uncommitted edits/.test(body('freeze2x')) && c('freeze2x').exit === 1 ? 'Y' : 'N',
  'freeze2.values': () => /FROZEN viewer\/schedule_author_ui\.js:180 /.test(body('freeze2')) ? P.m1(body('freeze2'), /<- (\d+) value\(s\)/) : 'not kept',
  'typed2.cols': () => { const t = S().typed2 || {}; return /\{ schedule_start: s, schedule_finish: f, schedule_duration: 'P' \+ dur \+ 'D' \}/.test(t.line180 || '') && /\{ task_id: tid \}/.test(t.line181 || '') ? 'Y' : 'N'; },
  'l188.notplain': () => /not a plain row save \(a value or a condition is written in the SQL\)/.test(body('dry188')) && c('dry188').exit === 1 && /AND is_summary=1/.test((S().line188 || {}).line188 || '') ? 'Y' : 'N',
  'w2.pass': () => /verdict=PASS/.test(body('w2')) && /hand_writes_left=0\b/.test(body('w2')) ? 'Y' : 'N',
  'sql.same': () => { const q = sqlLines(); return q.length === 2 && q[0] === frozenSql('freeze1') && squash(q[1]) === squash(frozenSql('freeze2')) && q[1] !== frozenSql('freeze2') ? 'Y' : 'N'; },
  'moves.both': () => /DictSave\.update/.test((S().typed1 || {}).line || '') && /DictSave\.update/.test((S().typed2 || {}).line180 || '') && (body('diff').match(/^\+\s+DictSave\.update/gm) || []).length === 2 ? 'Y' : 'N',
  'w2.sites': () => { const t = body('w2'), s = P.m1(t, /^sites=(\d+)/m), m = /moved_proved=(\d+)\/(\d+)/.exec(t), x = /text_same=(\d+)\/(\d+)/.exec(t), y = /same_rows=(\d+)\/(\d+)/.exec(t); return m && x && y && m[1] === m[2] && x[1] === x[2] && y[1] === y[2] && m[1] === s && /verdict=PASS/.test(t) ? s : 'not all proved'; },
  'ratchet.now': () => { const m = /hand_written_row_saves\s+(\d+)\s+(\d+)\s+BETTER/.exec(body('ratchet')); return m && +m[1] - +m[2] === 2 && /verdict=PASS/.test(body('ratchet')) ? m[2] : 'not two lower'; },
  'ratchet.gate': () => { const x = P.rd('facts.json'); const g = JSON.parse(x).gate; return g && g.direction === 'down' && g.gate === true && /Viewer and the Modeller/.test(g.what) ? 'Y' : 'N'; },
  'panel.same': () => { const a = S().panel_before || {}, b = S().panel_after || {}; return JSON.stringify([a.rows, a.chipsLit, a.lit]) === JSON.stringify([b.rows, b.chipsLit, b.lit]) && (a.rows || []).length ? 'Y' : 'N'; },
  'manifest.stale': () => /MANIFEST_FAIL viewer\/schedule_author_ui\.js changed but viewer\/viewer\.html:\d+ still says \?v=[0-9a-f]{8}; run: node scripts\/bump\.js viewer\/schedule_author_ui\.js --write/.test(body('manifest')) ? 'Y' : 'N',
  'bump.dry': () => /mode=dry-run written=0/.test(body('bump')) && !!(P.boxes().bump_ask || {}).ask ? 'Y' : 'N',
  'book.exercises': () => String((P.bookShots().contents || {}).exercises),
  'book.start': () => /^Exercise 3\.2 /.test((P.bookShots().ex_head || {}).heading || '') ? '3.2' : 'N',
  'book.notyet': () => { const X = JSON.parse(fs.readFileSync(path.join(__dirname, '..', '..', 'jasad_course', 'exercises.json'), 'utf8')); return X.exercises.some(e => /move a save/i.test(e.title)) ? 'written' : 'not written'; } });

// ---------------------------------------------------------------------------------------------------------------- the script
exports.beats = (F, W, cap) => {
  const n = k => exports.resolvers()[k](), places = +n('impact.places'), v1 = +n('freeze1.values'), v2 = +n('freeze2.values'), sites = +n('w2.sites'), now = +n('ratchet.now'), ex = +n('book.exercises');
  const beat = (id, lines, says, o) => Object.assign({ id, lines, text: lines.map(l => l[0] + ': ' + l[1]).join(' | '), says: says || [] }, o || {});
  return [
  { id: 'cover', hold: 3 },
  beat('a0', [['F', 'This line builds its own S Q L, with question marks. I want it to name its columns, without changing what gets saved.', 'real:desk'], ['M', 'This is a practice copy. We put it back at the end.', 'real:desk']], [['desk.question', 'Y', 'question marks'], ['practice.back', 'Y', 'put it back at the end']]),
  beat('a1', [['M', 'Do not start with the line. Start with the table it writes.', 'real:impact_out'], ['M', 'C F is this project\'s command for asking about the code.', 'real:impact_out'], ['M', cap(W(places)) + ' places read that table.', 'draw:I-MAP']], [['impact.writes', 'Y', 'the table it writes'], ['impact.places', String(places), cap(W(places)) + ' places']]),
  beat('a1b', [['M', 'Here they are, counted file by file.', 'real:map_out'], ['M', 'Most of them are in a single file: the schedule author file.', 'draw:I-MAP2']], [['map.top', 'viewer/schedule_author.js', 'schedule author']]),
  beat('a2', [['M', 'The editor shows it too: this function writes the tasks table, the schedule.', 'real:panel_before'], ['M', 'Keep this picture. At the end it must look the same.', 'draw:I-SAME']], [['panel.writes', 'Y', 'writes the tasks table']]),
  beat('b1', [['F', 'Before I touch it?', 'real:freeze1_out'], ['M', 'Keep the old statement as a record in a file. The command calls that freeze.', 'real:freeze1_out'], ['M', 'The record holds its text, and what each of its ' + W(v1) + ' question marks was given.', 'draw:I-KEEP'], ['M', 'What could go wrong? Swap those values, and nothing on screen would complain.', 'draw:I-SWAP']], [['freeze1.kept', 'Y', 'record in a file'], ['freeze1.values', String(v1), W(v1) + ' question marks']]),
  beat('c0', [['M', 'Now the new line. Dict Save is this project\'s save engine.', 'real:desk'], ['M', 'You give it the table, the columns and the values. It writes the S Q L.', 'real:desk']], [['desk.question', 'Y', 'the new line']]),
  beat('c1', [['M', 'So the new line names the table, and sets each column beside its value.', 'real:typed1'], ['M', 'No S Q L, and no question marks.', 'draw:I-POSITION']], [['typed1.form', 'Y', 'names the table'], ['typed1.nosql', 'Y', 'no question marks']]),
  beat('c2', [['F', 'I saved, and the editor puts a warning on a word. What is it?', 'real:problems1'], ['M', 'S Q Lite says the table has no such column.', 'real:problems1']], [['advise.nocolumn', 'Y', 'no such column']]),
  beat('c2b', [['M', 'The same check from the terminal. It also offers the nearest names.', 'real:advise_out'], ['M', 'You typed nam, for name.', 'draw:I-NEAREST']], [['advise.nearest', 'Y', 'nearest names']]),
  beat('c3', [['M', 'Put it right, save, and the warning is gone.', 'real:problems2']], [['fix.gone', 'Y', 'the warning is gone']]),
  beat('d1', [['F', 'It failed.', 'real:w1_out'], ['M', 'This check script tries every moved save, and says pass or fail.', 'real:w1_out'], ['M', 'Why? Another save in this file, of a single row, is still written by hand.', 'real:w1_out'], ['M', 'A file moves all of those, or says why not.', 'draw:I-HALF']], [['w1.fail', 'Y', 'It failed']]),
  beat('d2', [['F', 'Now it will not keep a record of it. The file is already edited.', 'real:freeze2x_out']], [['freeze2x.edited', 'Y', 'already edited']]),
  beat('d2r', [['M', 'So read the old line from the last commit. ' + cap(W(v2)) + ' values this time.', 'real:freeze2_out']], [['freeze2.values', String(v2), cap(W(v2)) + ' values']]),
  beat('d2b', [['M', 'Before, they were paired only by their position.', 'draw:I-BEFORE'], ['M', 'Now each column stands beside its value.', 'draw:I-AFTER']], [['typed2.cols', 'Y', 'each column stands beside its value']]),
  beat('d2c', [['F', 'And the statement a few lines below? Does it move too?', 'real:line188']], [['l188.notplain', 'Y', 'the statement a few lines below']]),
  beat('d2d', [['M', 'No. Its condition is written inside the S Q L, so the engine does not cover it. It stays.', 'real:dry188_out']], [['l188.notplain', 'Y', 'written inside']]),
  beat('d3a', [['M', 'Read what changed first, before any proof.', 'real:diff_out']]),
  beat('d3b', [['M', 'Now it passes.', 'real:w2_out']], [['w2.pass', 'Y', 'Now it passes']]),
  beat('d3s', [['M', 'What did the engine write? Here it is, for both calls.', 'real:sqlprint_out']], [['sql.same', 'Y', 'for both calls']]),
  beat('d3c', [['M', 'You typed no S Q L this time.', 'draw:P1'], ['M', 'The save engine wrote it from your call.', 'draw:P2'], ['M', 'It is the same statement as before. Both run on copies of the same test rows, and match.', 'draw:P3'], ['M', 'The second save is the same too, spacing aside.', 'draw:P4'], ['M', 'Your two, and every save moved before them: ' + W(sites) + ', all matching.', 'real:w2_out']], [['w2.sites', String(sites), W(sites) + ', all matching'], ['moves.both', 'Y', 'your two']]),
  beat('d4', [['M', 'A count that may only fall: saves still written by hand, in the viewer and the modeller.', 'real:ratchet_out'], ['M', cap(W(now)) + ' are left.', 'real:ratchet_out'], ['M', 'If a change pushes that up, this check fails.', 'draw:I-RATCHET']], [['ratchet.now', String(now), cap(W(now)) + ' are left'], ['ratchet.gate', 'Y', 'this check fails']]),
  beat('d5a', [['M', 'The panel reads an index of the code, so rebuild it first.', 'real:pal_dict']]),
  beat('d5b', [['M', 'Same table, same picture.', 'real:panel_after'], ['M', 'Only the way it is written changed.', 'draw:I-SAME2']], [['panel.same', 'Y', 'Same table, same picture']]),
  beat('e1', [['M', 'Something no compiler tells you here.', 'real:manifest_out'], ['M', 'The page still names the old version code, so a browser would keep using its cached copy.', 'draw:I-VERSION'], ['M', 'The check names the command that puts it right.', 'real:manifest_out']], [['manifest.stale', 'Y', 'the old version code']]),
  beat('e1b', [['M', 'The editor shows that change first, and asks. We do not apply it.', 'real:bump_ask'], ['M', 'Without the write flag, the terminal only shows it: a dry run.', 'real:bump_out']], [['bump.dry', 'Y', 'a dry run']]),
  beat('e2a', [['F', 'And my edits?', 'real:pre_status_out']]),
  beat('e2b', [['M', 'Put them back. This throws away every uncommitted change, so only in a practice copy.', 'real:status_out'], ['M', 'Then git status prints nothing.', 'real:status_out']], [['practice.back', 'Y', 'git status prints nothing']]),
  beat('answer', [['F', 'So how do I know nothing else moved?', 'card:answer'], ['M', 'Same statement, same rows, same panel. No save of a single row is left half moved.', 'card:answer'], ['M', 'What is written did not change, so neither did what the readers read.', 'card:answer'], ['M', 'Left over: the page still names an old version code. The check told us.', 'card:answer']], [['w2.sites', String(sites), 'Same statement, same rows'], ['panel.same', 'Y', 'same panel']]),
  beat('limits', [['M', 'It proves the statement and its rows. Not the screen.', 'card:limits'], ['M', 'What it cannot move, it refuses with a reason, as you saw.', 'card:limits']]),
  { id: 'recap1', hold: 4.5 }, { id: 'recap2', hold: 4.5 },
  beat('f1', [['F', 'Where do I practise this?', 'book:cover'], ['M', 'In the course book: ' + W(ex) + ' exercises.', 'book:contents'], ['M', 'Read the code, trust a change, change it and put it back.', 'book:contents3']], [['book.exercises', String(ex), W(ex) + ' exercises']]),
  beat('f2', [['M', 'Each exercise is a table of single steps: what to type, what you should see,', 'book:ex_step'], ['M', 'and a picture of that very step.', 'book:ex_step']]),
  beat('f3', [['M', 'A person writes the line to expect, once. A script checks it still appears.', 'draw:BOOK']]),
  beat('f4', [['M', 'It prints as a book, with the answers at the back.', 'book:pdf']]),
  beat('f5', [['M', 'Start at exercise three point two: change, see it fail, put it back.', 'card:next'], ['M', 'An exercise for this film is not written yet.', 'card:next']], [['book.start', '3.2', 'exercise three point two'], ['book.notyet', 'not written', 'not written yet']]),
  beat('trial', [['M', 'Still on trial. Testers are welcome.', 'card:trial']]),
  { id: 'close', hold: 7 }];
};

// ---------------------------------------------------------------------------------------------------------------- the pictures
// each beat -> { fixed: [stills before the voice], stages: [one per line, {tag, html}], real: [real shot names], ill: [drawings] }
exports.cards = (F) => {
  const SH = P.shots(), BX = P.boxes(), BK = P.bookShots(), BB = P.bookBoxes(), out = {}, DR = P.shots('drill');
  const has = n => fs.existsSync(K.stillPath(n));
  const bx = (n, k) => { const b = (BX[n] || {})[k]; if (!b) throw new Error('no box ' + n + '.' + k); return b; };
  const shot = (name, dir) => (dir === 'drill' ? DR : SH)[name] || (() => { throw new Error('no shot ' + name); })();
  const rows = (name, kind, dir) => ((shot(name, dir).screen || {})[kind || 'term'] || []);
  const row = (name, re, kind, dir) => { const r = rows(name, kind, dir).find(x => re.test(x.t)); if (!r) throw new Error('no ' + (kind || 'term') + ' row ' + re + ' on ' + name); return r; };
  /** the row that matches, and the screen rows it wraps onto (until one matches `stop` or `max` rows) */
  const block = (name, re, max, kind, dir) => { const L = rows(name, kind, dir), i = L.findIndex(x => re.test(x.t)); if (i < 0) throw new Error('no row ' + re + ' on ' + name); return L.slice(i, i + (max || 1)); };
  /** where a piece of a row's text sits on the screen (monospace) */
  const at = (r, re) => { const m = re.exec(r.t); if (!m) return null; const cw = (r.r[2] - r.r[0]) / r.t.length; return [Math.round(r.r[0] + m.index * cw), r.r[1], Math.round(r.r[0] + (m.index + m[0].length) * cw), r.r[3]]; };
  const fx = (html, frames, key) => Object.assign({ html }, frames ? { frames } : {}, key ? { key } : {});
  const st = (tag, html) => ({ tag, html });
  const real = (still, step, bar, ann, more) => K.real(Object.assign({ still, step, bar, ann }, more || {}));
  /** the full screen, then grown towards the rows that matter (3 pictures) */
  const growTo = (still, rs, step, dir) => { const u = K.union(...rs.map(r => r.r)); return [0.3, 0.65, 1].map(k => fx(K.growStill({ still, dir, step, target: u, k }), 2)); };
  /** the developer types a command in the terminal and runs it: one still per 3 characters, a key sound each, Enter, the real wait (cut, and said so), the answer on the full screen, then grown to what matters */
  const typing = (id, step, o) => {
    o = o || {}; const L = [], cm = P.cmd(id, o.dir), bar = o.bar || 'the real terminal inside VS Code · typed as shown';
    const s = (n, t) => K.real({ still: n, dir: o.dir, step, bar: t || bar });
    for (let k = 0; fs.existsSync(K.stillPath(id + '_k' + String(k).padStart(2, '0'), o.dir)); k++) L.push(fx(s(id + '_k' + String(k).padStart(2, '0')), k ? 2 : 6, k ? 'k' : null));
    L.push(fx(s(id + '_ret', bar + ' · <b>Enter</b>'), 8, 'r'));
    if (fs.existsSync(K.stillPath(id + '_wait', o.dir))) L.push(fx(s(id + '_wait', 'a real wait: the command ran <b>' + cm.seconds.toFixed(0) + ' s</b> · <b>cut</b> to the answer'), 20));
    if (o.full !== 0) L.push(fx(s(id + '_out', 'its answer, as printed'), o.full || 12));
    if (o.grow) L.push(...growTo(id + '_out', o.grow, step, o.dir));
    return L; };
  /** typed into the editor */
  const editing = (id, step, bar) => { const L = [fx(real(id + '_sel', step, 'the old line, selected'), 20), fx(real(id + '_k00', step, bar), 6, 'r')];
    for (let k = 1; has(id + '_k' + String(k).padStart(2, '0')); k++) L.push(fx(real(id + '_k' + String(k).padStart(2, '0'), step, bar), 2, 'k')); return L; };
  const z = (still, rs, step, o) => K.zoomRows(Object.assign({ still, rows: rs, step }, o || {}));
  const T = (x, y, text, style, id) => `<div class="t" ${id ? 'id="' + id + '" ' : ''}style="left:${x}px;top:${y}px;${style || ''}">${text}</div>`;
  const BOX = (x, y, w, h, inner, col, id, style) => `<div class="box" ${id ? 'id="' + id + '" ' : ''}style="left:${x}px;top:${y}px;width:${w}px;height:${h}px;border-color:${col || '#475569'};${style || ''}">${inner}</div>`;
  const Q = K.quote;   // text drawn as coming from the screen: checked against its source (cards.log §QUOTE)

  const typed1 = (SH.typed1 || {}).line || '', t2 = SH.typed2 || {}, diffL = P.cmd('diff').body, oldSql1 = frozenSql('freeze1'), oldSql2 = frozenSql('freeze2'), newSql = sqlLines(), sqlSrc = body('sqlprint');

  // cover
  out.cover = { fixed: [fx(K.full(`<div class="ch"><div class="k">JASAD &nbsp;·&nbsp; CASE STUDY 1</div><div class="t1">I changed one line that saves data.<br><span style="color:${R}">How do I know nothing else moved?</span></div><div class="s">JASAD: our JavaScript, described in an application dictionary</div><div class="c">One developer's real session in VS Code · every command typed and run once · numbers read from the logs · English</div></div>`))], stages: [] };

  // a0 · the job
  const L211 = row('desk', /d\.run\("UPDATE tasks SET name=\?/, 'ed');
  const desk = (bar, label) => real('desk', 'Look', bar, [{ box: L211.r, c: O, label, under: false }]);
  out.a0 = { fixed: [], stages: [st('real:desk', desk('viewer/schedule_author_ui.js, line 211: the save inside renamePhase', 'the line that saves')), st('real:desk', desk('a practice copy of the code; put back at the end', 'the line that saves'))], real: ['desk'], ill: [] };

  // a1 · the table and its readers
  const wr = () => block('impact_out', /writes table\s+tasks/, 1), rd = () => block('impact_out', /reads that table\s+tasks/, 2);
  const impactZ = (marks, labels) => z('impact_out', [...block('impact_out', /^Level\s+Kind/, 1), ...wr(), ...rd()], 'Look', { marks, labels, bar: 'cf impact: what the function writes, and who reads that' });
  const places = P.m1(body('impact'), /tasks: (\d+) places/);
  const mapDraw1 = K.illus({ step: 'Look', bar: 'drawn from the answer above', zoom: [K.rowsZoom('impact_out', [...wr(), ...rd()], { max: 0.95, h: 200 })], legend: true,
    draw: y => BOX(200, y + 90, 460, 150, '<div style="font-size:28px;color:' + DIM + '">the function</div><div class="m" style="font-size:44px">' + Q('renamePhase', body('impact')) + '</div>', WHITE, 'fn', 'height:150px') + BOX(820, y + 90, 340, 150, '<div style="font-size:28px;color:' + DIM + '">writes the table</div><div class="m" style="font-size:52px">' + Q('tasks', body('impact')) + '</div>', O, 'tb', 'height:150px') + BOX(1340, y + 75, 420, 180, '<div style="font-size:84px;font-weight:700;color:' + B + '">' + Q(places, body('impact')) + '</div><div style="font-size:30px">places read it</div>', B, 'rdb', 'height:180px'), links: [['fn', 'tb', O, 'side'], ['tb', 'rdb', B, 'side']] });
  out.a1 = { fixed: [...typing('alias', 'Look', { full: 0, bar: 'once per terminal, as the course book says: <b>cf</b> is the Code Facts command' }), ...typing('impact', 'Look', { full: 12, grow: [...wr(), ...rd()] })], stages: [
    st('real:impact_out', impactZ([{ row: /writes table/, re: /writes table\s+tasks/, c: O }], [['writes: the table tasks', O]])), st('real:impact_out', impactZ([], [['cf = the Code Facts command: questions about the code', WHITE]])), st('draw:I-MAP', mapDraw1)], real: ['impact_out'], ill: ['I-MAP'] };

  // a1b · the readers file by file
  const files = body('map').split('\n').map(l => /^\s*(\d+) (\S+)/.exec(l)).filter(Boolean).map(m => ({ n: +m[1], f: m[2] })).sort((a, b) => b.n - a.n), top = files[0].n;
  const mapRows = () => rows('map_out').filter(r => /^\s*\d+ viewer\//.test(r.t));
  const mapDraw2 = K.illus({ step: 'Look', bar: 'one line per file that reads the table, the bar sized by its places (the counts are the terminal\'s own)', zoom: [],
    draw: () => files.map((f, i) => { const col = i < 7 ? 0 : 1, rw = i < 7 ? i : i - 7, x = 80 + col * 920, y = 20 + rw * 96; return BOX(x, y, 860, 84, '<div style="display:flex;align-items:center;gap:22px"><div class="m" style="font-size:28px;width:420px">' + Q(f.f.replace('viewer/', ''), body('map')) + '</div><div style="height:30px;width:' + Math.max(12, Math.round(f.n / top * 300)) + 'px;background:' + B + ';border-radius:4px"></div><b style="font-size:40px">' + Q(String(f.n), body('map')) + '</b></div>', i === 0 ? WHITE : '#475569', 'f' + i, 'height:84px;' + (i === 0 ? 'border-width:6px;background:#13294a' : '')); }).join('') });
  out.a1b = { fixed: [...typing('map', 'Look', { full: 12, grow: mapRows(), bar: 'every reader, counted per file' })], stages: [st('real:map_out', z('map_out', mapRows(), 'Look', { marks: [{ row: /schedule_author\.js/, re: /\d+ viewer\/schedule_author\.js/, c: WHITE }], labels: [['reads of the table, counted per file', B]], bar: 'the counts, file by file' })), st('draw:I-MAP2', mapDraw2)], real: ['map_out'], ill: ['I-MAP2'] };

  // a2 · the picture before
  const pr = name => [BX[name].rows[0] - 8, BX[name].head[1] - 4, BX[name].rows[2] + 8, BX[name].chip[3] + 10];
  const panelAnn = name => [{ box: bx(name, 'wrow'), c: O, label: 'tasks: written (W)', at: 'left' }, { box: bx(name, 'chip'), c: O, label: 'the schedule', at: 'left' }];
  const sameDraw = two => K.illus({ step: two ? 'Prove' : 'Look', bar: two ? 'before the move and after it' : 'the picture, kept for the end', zoom: [{ still: 'panel_before', region: pr('panel_before'), x: 30, y: 70, w: 870, h: 320, max: 1.5, label: 'BEFORE (real)', hl: [{ id: 'sa', box: bx('panel_before', 'chip'), c: O }] }].concat(two ? [{ still: 'panel_after', region: pr('panel_after'), x: 1010, y: 70, w: 870, h: 320, max: 1.5, label: 'AFTER (real)', hl: [{ id: 'sb', box: bx('panel_after', 'chip'), c: O }] }] : []),
    draw: () => { const words = x => T(x, 430, Q('tasks', (SH.panel_before.rows || []).join(' ')) + ' · written (W)', 'font-size:52px;font-weight:700') + T(x, 510, 'the ' + Q('schedule', (SH.panel_before.chipsLit || []).join(' ')) + ' tile: orange', 'font-size:44px;color:' + O); return words(60) + (two ? words(1040) + T(930, 200, '=', 'font-size:90px;font-weight:700;color:' + G) + T(620, 640, 'same lines · same orange tile', 'font-size:46px;font-weight:700;color:' + G) : BOX(1010, 70, 870, 320, '<div style="font-size:84px;color:' + DIM + ';text-align:center;line-height:290px">AFTER ?</div>', '#475569', 'q', 'height:320px') + T(520, 640, 'at the end it must look the same', 'font-size:46px')); } });
  out.a2 = { fixed: [fx(real('pal_touch', 'Look', '<b>Ctrl+Shift+P</b> · Code Facts: Show what this function touches', [{ box: bx('pal_touch', 'item'), c: WHITE }]), 10), fx(real('pal_touch', 'Look', '<b>Ctrl+Shift+P</b> · <b>Enter</b>', [{ box: bx('pal_touch', 'item'), c: WHITE }]), 30, 'r')], stages: [st('real:panel_before', real('panel_before', 'Look', 'the touch panel beside the code: what renamePhase touches (nothing is run)', panelAnn('panel_before'))), st('draw:I-SAME', sameDraw(false))], real: ['pal_touch', 'panel_before'], ill: ['I-SAME'] };

  // b1 · keep the old statement
  const fzRows = () => block('freeze1_out', /FROZEN/, 2);
  const fzZ = (marks, labels, bar) => z('freeze1_out', [...block('freeze1_out', /dict_save_freeze\.js/, 1), ...fzRows()], 'Keep', { marks, labels, bar });
  const keepDraw = K.illus({ step: 'Keep', bar: 'common/tests/dict_save_sites.json: the record written (its words are the answer\'s own)', zoom: [K.rowsZoom('freeze1_out', fzRows(), { max: 0.9, h: 120 })],
    draw: y => { const kv = [['file', 'viewer/schedule_author_ui.js'], ['line', '211'], ['function', Q('renamePhase', body('freeze1'))], ['statement', Q(oldSql1, body('freeze1'))], ['values', 'name, tid']]; return T(120, y + 6, 'one record in the file', 'font-size:30px;color:' + DIM) + BOX(120, y + 50, 1680, 410, kv.map(k => '<div style="display:flex;font-size:36px;line-height:1.95"><div style="width:300px;color:' + DIM + '">' + k[0] + '</div><div class="m"' + (k[0] === 'values' ? ' style="background:#fff;color:#000;padding:0 14px;border-radius:6px"' : '') + '>' + esc(k[1]) + '</div></div>').join(''), WHITE, 'rec', 'height:410px'); } });
  const swapDraw = K.illus({ step: 'Keep', bar: 'a drawing of the risk, not a run', zoom: [], draw: () => T(120, 20, 'WHAT COULD GO WRONG · not run', 'font-size:44px;font-weight:700;color:' + R) +
      T(160, 140, 'UPDATE tasks SET name=<span id="q1" style="color:' + O + ';border:4px solid ' + O + ';border-radius:8px;padding:0 14px">?</span> WHERE task_id=<span id="q2" style="color:' + O + ';border:4px solid ' + O + ';border-radius:8px;padding:0 14px">?</span>', 'font-family:' + MONO + ';font-size:56px') +
      BOX(520, 380, 300, 110, '<div class="m" style="font-size:52px;text-align:center">name</div>', R, 'v1', 'height:110px') + BOX(1200, 380, 300, 110, '<div class="m" style="font-size:52px;text-align:center">tid</div>', R, 'v2', 'height:110px') + T(260, 600, 'swapped: the name would go to task_id. No error anywhere.', 'font-size:40px;font-weight:700;color:' + R), links: [['q1', 'v2', R, 'down'], ['q2', 'v1', R, 'down']] });
  out.b1 = { fixed: [...typing('freeze1', 'Keep', { full: 12, grow: fzRows(), bar: 'before touching the line: keep it' })], stages: [
    st('real:freeze1_out', fzZ([], [['the old statement, and how many values it was given', WHITE]], 'its answer')), st('real:freeze1_out', fzZ([{ row: /FROZEN/, re: /FROZEN/, c: WHITE }], [['freeze = keep the old statement as a record', WHITE]], 'kept in common/tests/dict_save_sites.json')), st('draw:I-KEEP', keepDraw), st('draw:I-SWAP', swapDraw)], real: ['freeze1_out'], ill: ['I-KEEP', 'I-SWAP'] };

  // c0 · the save engine, before the first edit
  const c0still = () => real('desk', 'Write', 'the line to be replaced, and what replaces it: DictSave, the project\'s save engine', [{ box: L211.r, c: O, label: 'this line goes' }]);
  out.c0 = { fixed: [], stages: [st('real:desk', c0still()), st('real:desk', c0still())], real: ['desk'], ill: [] };

  // c1 · the first edit, typed
  const E1 = () => row('typed1', /DictSave\.update/, 'ed');
  const t1m = /DictSave\.update\(d, ('tasks'), \{ (\w+): (\w+) \}, \{ (\w+): (\w+) \}\);/.exec(typed1) || [];
  const under = (r, re, c2) => ({ box: at(r, re), c: c2, under: true });
  const typedAnn = () => [under(E1(), /'tasks'/, O), under(E1(), /\{ nam: name \}/, O), under(E1(), /\{ task_id: tid \}/, B)];
  const pairBox = (x, y, col, val, c2, id) => BOX(x, y, 520, 150, '<div class="m" style="font-size:44px;text-align:center"><b>' + col + '</b> <span style="color:' + DIM + '">←</span> ' + val + '</div><div style="font-size:26px;color:' + DIM + ';text-align:center;margin-top:8px">column ← value</div>', c2, id, 'height:150px');
  const posDraw = K.illus({ step: 'Write', bar: 'what the line says, taken apart (drawn from the line as typed)', zoom: [K.rowsZoom('typed1', [E1()], { kind: 'ed', max: 1.6, h: 120 })],
    draw: y => BOX(80, y + 110, 360, 150, '<div style="font-size:28px;color:' + DIM + '">table</div><div class="m" style="font-size:44px">' + Q(t1m[1], typed1) + '</div>', O, 'p0', 'height:150px') + pairBox(560, y + 110, Q(t1m[2], typed1), Q(t1m[3], typed1), O, 'p1') + pairBox(1290, y + 110, Q(t1m[4], typed1), Q(t1m[5], typed1), B, 'p2') + T(560, y + 320, 'no SQL, no ? : each value is named', 'font-size:40px') });
  out.c1 = { fixed: [...editing('type1', 'Write', 'line 211, retyped (completion list switched off for this take)')], stages: [st('real:typed1', real('typed1', 'Write', 'the new line, as typed, not yet saved', typedAnn())), st('draw:I-POSITION', posDraw)], real: ['typed1'], ill: ['I-POSITION'] };

  // c2 · the warning
  const prow = () => row('problems1', /nam is not a column/, 'problems');
  const probAnn = () => [{ box: at(row('problems1', /DictSave\.update/, 'ed'), /nam/), c: R, under: true }, { box: prow().r, c: R, label: 'the warning, in the Problems list', at: 'below' }];
  const probZ = K.zoomRows({ still: 'problems1', rows: [row('problems1', /DictSave\.update/, 'ed'), Object.assign({ whole: true }, prow())], step: 'Write', kind: 'ed', marks: [{ row: /DictSave/, re: /nam/, c: R }, { row: /DictSave/, re: /'tasks'/, c: WHITE }], labels: [['the line', WHITE], ['the warning in the Problems list, in SQLite\'s words', R]], bar: 'saved: the add-on checks the file and the Problems list says why' });
  out.c2 = { fixed: [fx(real('typed1', 'Write', '<b>Ctrl+S</b> · save', typedAnn()), 16, 'r'), fx(real('problems1', 'Write', 'saved: a warning appears', probAnn()), 20)], stages: [st('real:problems1', real('problems1', 'Write', 'saved: a warning appears', probAnn())), st('real:problems1', probZ)], real: ['problems1'], ill: [] };

  // c2b · the same check in the terminal, and the nearest names
  const advRows = () => [...block('advise_out', /^Line\s+Col\s+Rule/, 1), ...block('advise_out', /unknown-column/, 2)];
  const nearestNames = F.codeCols;
  const nearDraw = K.illus({ step: 'Write', bar: 'the columns of tasks as the code creates the table (viewer/schedule_author.js), and the names offered', zoom: [K.rowsZoom('advise_out', block('advise_out', /unknown-column/, 2), { max: 0.9, h: 130 })],
    draw: y => T(80, y + 10, 'you typed', 'font-size:30px;color:' + DIM) + BOX(80, y + 56, 240, 100, '<div class="m" style="font-size:52px;color:' + R + '">' + Q('nam', typed1) + '</div>', R, 'bad', 'height:100px') +
      T(420, y + 10, 'columns of tasks', 'font-size:30px;color:' + DIM) + nearestNames.map((col, i) => { const near = ['name', 'status', 'task_id'].includes(col), x = 420 + (i % 4) * 365, yy = y + 56 + Math.floor(i / 4) * 86; return BOX(x, yy, 345, 74, '<div class="m" style="font-size:26px">' + col + '</div>', near ? WHITE : '#475569', 'col' + i, 'height:74px;padding:14px 16px;' + (near ? 'border-width:6px;background:#1e293b' : 'opacity:.75')); }).join(''), links: [] });
  out.c2b = { fixed: [...typing('advise', 'Write', { full: 12, grow: advRows(), bar: 'the same check from the terminal' })], stages: [st('real:advise_out', z('advise_out', advRows(), 'Write', { marks: [{ row: /unknown-column/, re: /nearest: .*/, c: WHITE }, { row: /unknown-column/, re: /the column nam is not a column of tasks/, c: R }], labels: [['nearest: the names it offers', WHITE]], bar: 'cf advise, the same check' })), st('draw:I-NEAREST', nearDraw)], real: ['advise_out'], ill: ['I-NEAREST'] };

  // c3 · put it right
  const fixAnn = () => [under(row('fix_typed', /DictSave\.update/, 'ed'), /\{ name: name \}/, G)];
  out.c3 = { fixed: [fx(real('fix_before', 'Write', 'the cursor after nam'), 14), fx(real('fix_typed', 'Write', 'one letter typed', fixAnn()), 8, 'k'), fx(real('fix_typed', 'Write', '<b>Ctrl+S</b> · saved', fixAnn()), 8, 'r')], stages: [st('real:problems2', real('problems2', 'Write', 'saved: no warning left for this file', [{ box: at(row('problems2', /DictSave\.update/, 'ed'), /\{ name: name \}/), c: G, under: true }]))], real: ['fix_typed', 'problems2'], ill: [] };

  // d1 · FAIL, held and spoken over
  const failRows = () => block('w1_out', /FAIL a hand-written row save/, 2), countRows = () => rows('w1_out').filter(r => /^(hand_writes_left=|verdict=)/.test(r.t));
  const w1z = (marks, labels) => z('w1_out', [...failRows(), ...countRows()], 'Prove', { marks, labels, bar: 'the check script, its FAIL lines and counts' });
  const half = () => { const L = F.fileLines, x = n => 160 + Math.round(n / L * 1600); return K.illus({ step: 'Prove', bar: 'the file as a strip, with its two saves of a single row', zoom: [K.rowsZoom('w1_out', failRows(), { max: 0.9, h: 130 })], draw: y => T(160, y + 40, Q('viewer/schedule_author_ui.js', body('w1')) + ' · ' + L + ' lines', 'font-size:32px;color:' + DIM) + BOX(160, y + 100, 1600, 80, '', '#475569', 'strip', 'height:80px;padding:0') +
    `<div id="s180" style="position:absolute;left:${x(180) - 10}px;top:${y + 100}px;width:20px;height:80px;background:${R}"></div><div id="s211" style="position:absolute;left:${x(211) - 10}px;top:${y + 100}px;width:20px;height:80px;background:${G}"></div>` + BOX(120, y + 260, 700, 130, '<div class="m" style="font-size:38px;color:' + R + '">line 180 · applyDates</div><div style="font-size:30px">still written by hand</div>', R, 'l180', 'height:130px') + BOX(960, y + 260, 700, 130, '<div class="m" style="font-size:38px;color:' + G + '">line 211 · renamePhase</div><div style="font-size:30px">moved, and checked</div>', G, 'l211', 'height:130px'), links: [['l180', 's180', R, 'up'], ['l211', 's211', G, 'up']] }); };
  out.d1 = { fixed: [...typing('w1', 'Prove', { full: 12, grow: [...failRows(), ...countRows()], bar: 'the check script of the save engine' })], stages: [
    st('real:w1_out', w1z([{ row: /^verdict=/, re: /verdict=FAIL/, c: R }], [['FAIL', R]])), st('real:w1_out', w1z([{ row: /^verdict=/, re: /verdict=FAIL/, c: R }], [['a check script: pass or fail', WHITE]])), st('real:w1_out', w1z([{ row: /FAIL a/, re: /viewer\/schedule_author_ui\.js:180/, c: R }, { row: /^hand_writes_left/, re: /hand_writes_left=1/, c: R }], [['why: line 180 is still written by hand', R]])), st('draw:I-HALF', half())], real: ['w1_out'], ill: ['I-HALF'] };

  // d2 · refused: the file is edited
  const refRows = () => block('freeze2x_out', /REFUSED/, 2);
  out.d2 = { fixed: [...typing('freeze2x', 'Keep', { full: 12, grow: refRows() })], stages: [st('real:freeze2x_out', z('freeze2x_out', [...block('freeze2x_out', /dict_save_freeze\.js/, 1), ...refRows()], 'Keep', { marks: [{ row: /REFUSED/, re: /REFUSED/, c: R }, { row: /REFUSED|uncommitted/, re: /the file has uncommitted edits/, c: R }], labels: [['refused: the file has uncommitted edits', R]], bar: 'refused, with the reason' }))], real: ['freeze2x_out'], ill: [] };
  const fz2 = () => block('freeze2_out', /FROZEN/, 2);
  out.d2r = { fixed: [...typing('freeze2', 'Keep', { full: 12, grow: fz2(), bar: 'the same command, reading the file as the last commit holds it: --rev HEAD' })], stages: [st('real:freeze2_out', z('freeze2_out', [...block('freeze2_out', /dict_save_freeze\.js/, 1), ...fz2()], 'Keep', { marks: [{ row: /--rev|dict_save_freeze/, re: /--rev HEAD/, c: WHITE }, { row: /FROZEN|WHERE task_id|value/, re: /<- \d+ value\(s\)/, c: WHITE }], labels: [['--rev HEAD: read the old line from the last commit', WHITE]], bar: 'kept: the second record' }))], real: ['freeze2_out'], ill: [] };

  // d2b · before and after of the second move
  const oldRows = () => [row('old180', /d\.run\("UPDATE tasks SET schedule_start/, 'ed'), row('old180', /\[s, f, /, 'ed')];
  const colsOld = ['schedule_start', 'schedule_finish', 'schedule_duration', 'task_id'], vals = ['s', 'f', "'P' + dur + 'D'", 'tid'], src2 = (t2.line180 || '') + '\n' + (t2.line181 || ''), srcOld = oldRows().map(r => r.t).join('\n');
  const beforeDraw = K.illus({ step: 'Write', bar: 'the old lines 180-181: four values in a row, matched to the question marks by counting', zoom: [K.rowsZoom('old180', oldRows(), { kind: 'ed', max: 1.45, h: 190, label: '▼ BEFORE: the old lines (real)' })],
    draw: y => colsOld.map((col, i) => { const x = 60 + i * 465; return T(x + 10, y + 70, (i < 3 ? col : 'WHERE ' + col) + '=<b style="color:' + O + '">?</b>', 'font-family:' + MONO + ';font-size:30px', 'q' + i) + BOX(x + 50, y + 260, 340, 90, '<div class="m" style="font-size:34px;text-align:center">' + Q(vals[i], srcOld) + '</div>', '#475569', 'v' + i, 'height:90px') + T(x + 190, y + 370, String(i + 1) + '.', 'font-size:30px;color:' + DIM); }).join(''), links: [0, 1, 2, 3].map(i => ['q' + i, 'v' + i, O, 'down']) });
  const newRows = () => [row('typed2', /DictSave\.update\(d, 'tasks', \{ schedule_start/, 'ed'), row('typed2', /\{ task_id: tid \}\);/, 'ed')];
  const afterDraw = K.illus({ step: 'Write', bar: 'the new lines 180-181: each column beside its value', zoom: [K.rowsZoom('typed2', newRows(), { kind: 'ed', max: 1.35, h: 190, label: '▼ AFTER: the new lines (real)' })],
    draw: y => colsOld.map((col, i) => { const x = 60 + i * 465, c2 = i < 3 ? O : B; return BOX(x, y + 80, 430, 230, '<div class="m" style="font-size:32px;text-align:center">' + Q(col, src2) + '</div><div style="text-align:center;font-size:40px;color:' + DIM + '">←</div><div class="m" style="font-size:36px;text-align:center">' + Q(vals[i], src2) + '</div>', c2, 'n' + i, 'height:230px;padding:24px 10px'); }).join('') });
  out.d2b = { fixed: [fx(real('old180', 'Write', 'lines 180-181: four question marks, four values in a row', [under(oldRows()[0], /UPDATE tasks SET .*task_id=\?/, O), under(oldRows()[1], /\[s, f, .*\]/, O)]), 30), ...editing('type2', 'Write', 'lines 180-181, retyped'), fx(real('typed2', 'Write', '<b>Ctrl+S</b> · saved', [under(newRows()[0], /\{ schedule_start.*\}/, O), under(newRows()[1], /\{ task_id: tid \}/, B)]), 16, 'r')], stages: [st('draw:I-BEFORE', beforeDraw), st('draw:I-AFTER', afterDraw)], real: ['old180', 'typed2'], ill: ['I-BEFORE', 'I-AFTER'] };

  // d2c, d2d · the third statement
  const l188 = () => [row('line188', /AND is_summary=1/, 'ed'), row('line188', /_state\.schedId\]\);/, 'ed')];
  out.d2c = { fixed: [], stages: [st('real:line188', real('line188', 'Prove', 'a third statement by hand, below the two moved ones', [{ box: l188()[0].r, c: O, label: 'line 188', at: 'below' }]))], real: ['line188'], ill: [] };
  const dr = () => block('dry188_out', /REFUSED/, 2);
  out.d2d = { fixed: [...typing('dry188', 'Prove', { full: 12, grow: dr(), bar: 'ask the tool about that line: --dry writes nothing' })], stages: [st('real:dry188_out', z('dry188_out', [...block('dry188_out', /dict_save_freeze\.js/, 1), ...dr()], 'Prove', { marks: [{ row: /REFUSED|condition/, re: /a value or a condition is written in the SQL/, c: R }, { row: /REFUSED|is_summary/, re: /AND is_summary=1/, c: R }], labels: [['not a plain save of one row: is_summary=1 is written inside the SQL', R]], bar: 'refused, with the reason: the statement stays' }))], real: ['dry188_out'], ill: [] };

  // d3a · the diff
  const dRows = () => rows('diff_out').filter(r => /^[-+@]/.test(r.t) || /^\s*\{ task_id|^\s*\[s, f/.test(r.t)).filter(r => !/^(---|\+\+\+)/.test(r.t));
  out.d3a = { fixed: [...typing('diff', 'Prove', { full: 12, grow: dRows(), bar: 'before any proof: what changed' })], stages: [st('real:diff_out', z('diff_out', dRows(), 'Prove', { marks: [{ row: /^-/, re: /^-/, c: O }, { row: /^\+/, re: /^\+/, c: G }], labels: [['-180 / +180 : applyDates', WHITE], ['-211 / +211 : renamePhase', WHITE]], bar: 'git diff: two saves changed, nothing else' }))], real: ['diff_out'], ill: [] };

  // d3b · PASS, held
  const passRows = () => rows('w2_out').filter(r => /^(sites|moved_proved|same_rows|text_same|hand_writes_left|verdict)=/.test(r.t));
  const w2z = (marks, labels) => z('w2_out', passRows(), 'Prove', { marks, labels, bar: 'the check script again' });
  out.d3b = { fixed: [...typing('w2', 'Prove', { full: 12, grow: passRows(), bar: 'the check script again' })], stages: [st('real:w2_out', w2z([{ row: /^verdict=/, re: /verdict=PASS/, c: G }], [['PASS', G]]))], real: ['w2_out'], ill: [] };

  // d3s · what the engine wrote
  const qr = () => rows('sqlprint_out').filter(r => /^UPDATE /.test(r.t));
  const qz = labels => z('sqlprint_out', qr(), 'Prove', { marks: [{ row: /SET name/, re: /^UPDATE/, c: G }], labels, bar: 'the SQL the engine writes for the two calls, printed by the engine itself' });
  out.d3s = { fixed: [...typing('sqlprint', 'Prove', { full: 12, grow: qr(), bar: 'ask the engine for its SQL' })], stages: [st('real:sqlprint_out', qz([['written by the save engine', G], ['first: line 211 · second: line 180', WHITE]]))], real: ['sqlprint_out'], ill: [] };

  // d3c · the panel that was 2:48
  const delL = diffL.find(l => /^-\s+d\.run\("UPDATE tasks SET name/.test(l)).replace(/^-\s+/, ''), addL = diffL.find(l => /^\+\s+DictSave\.update\(d, 'tasks', \{ name/.test(l)).replace(/^\+\s+/, ''), diffSrc = body('diff');
  const codeBox = (x, y, head, text, c2, id, size) => T(x, y, head, 'font-size:32px;font-weight:700;color:' + c2) + BOX(x, y + 48, 880, 150, '<div class="m" style="font-size:' + (size || 27) + 'px;white-space:pre-wrap;line-height:1.5">' + text + '</div>', c2, id, 'white-space:normal;height:150px');
  const two = () => codeBox(40, 20, 'the line you DELETED (git diff)', esc(Q(delL, diffSrc)), O, 'del') + codeBox(1000, 20, 'the line you TYPED', esc(Q(addL, diffSrc)), B, 'typ');
  const sqlBox = (x, head, text, c2, id) => T(x, 588, head, 'font-size:27px;color:' + DIM) + BOX(x, 478, 880, 96, '<div class="m" style="font-size:31px">' + esc(text) + '</div>', c2, id, 'height:96px;padding:24px 18px');
  const engine = BOX(1140, 280, 600, 90, '<div style="font-size:32px;font-weight:700;text-align:center">DictSave writes the SQL</div>', WHITE, 'eng', 'height:90px;padding:22px 8px');
  const p = k => K.illus({ step: 'Prove', bar: k === 1 ? 'the two lines: one has SQL words in it, the other has none' : k === 2 ? 'who wrote each SQL text' : 'the check compares the two statements and runs both on copies of the same test rows', zoom: [], tag: K.TAG.drawOnly,
    draw: () => two() + (k > 1 ? engine + sqlBox(40, 'OLD SQL: typed by a person, kept in dict_save_sites.json', Q(oldSql1, body('freeze1')), O, 'osql') + sqlBox(1000, 'NEW SQL: written by the engine from your call', Q(newSql[0], sqlSrc), B, 'nsql') : '') + (k > 2 ? T(930, 484, '=', 'font-size:80px;font-weight:700;color:' + G) + T(430, 660, 'the same statement · same test rows changed on both', 'font-size:42px;font-weight:700;color:' + G) : ''), links: k > 1 ? [['typ', 'eng', WHITE, 'down'], ['eng', 'nsql', WHITE, 'down'], ['del', 'osql', WHITE, 'down']] : [] });
  const p4 = K.illus({ step: 'Prove', bar: 'the second save: the same statement; the engine writes no space after a comma', zoom: [], tag: K.TAG.drawOnly,
    draw: () => T(60, 60, 'OLD SQL, line 180: typed by a person', 'font-size:34px;color:' + O + ';font-weight:700') + BOX(60, 116, 1800, 100, '<div class="m" style="font-size:30px">' + esc(Q(oldSql2, body('freeze2'))) + '</div>', O, 'o2', 'height:100px;padding:28px 22px') + T(60, 320, 'NEW SQL: written by the engine from your call', 'font-size:34px;color:' + B + ';font-weight:700') + BOX(60, 376, 1800, 100, '<div class="m" style="font-size:30px">' + esc(Q(newSql[1], sqlSrc)) + '</div>', B, 'n2', 'height:100px;padding:28px 22px') + T(930, 230, '=', 'font-size:80px;font-weight:700;color:' + G) + T(560, 560, 'the same statement, spacing aside', 'font-size:44px;font-weight:700;color:' + G) });
  out.d3c = { fixed: [], stages: [st('draw:P1', p(1)), st('draw:P2', p(2)), st('draw:P3', p(3)), st('draw:P4', p4), st('real:w2_out', w2z([{ row: /^sites=/, re: /sites=\d+/, c: G }, { row: /^moved_proved=/, re: /moved_proved=\d+\/\d+/, c: G }, { row: /^same_rows=/, re: /same_rows=\d+\/\d+/, c: G }], [['every save ever moved, plus your two', G]]))], real: ['diff_out', 'freeze1_out', 'sqlprint_out', 'w2_out'], ill: ['I-PROOF'] };

  // d4 · the count
  const headR = () => row('ratchet_out', /^Name\s+Baseline\s+Now\s+Verdict/), hw = () => row('ratchet_out', /^hand_written_row_saves/);
  const rz = (marks, labels) => z('ratchet_out', [headR(), hw()], 'Prove', { marks, labels, bar: 'cf ratchet --gate: fails if any count got worse' });
  const nowV = P.m1(body('ratchet'), /hand_written_row_saves\s+\d+\s+(\d+)/), wasV = P.m1(body('ratchet'), /hand_written_row_saves\s+(\d+)/), hist = F.history.concat([+nowV]);
  const fall = K.illus({ step: 'Prove', bar: 'the recorded steps (prompts/JASAD_ROADMAP.md) and this run', zoom: [K.rowsZoom('ratchet_out', [headR(), hw()], { max: 1.4, h: 130 })],
    draw: y => T(140, y + 60, 'saves still written by hand, over time', 'font-size:34px;color:' + DIM) + hist.map((v, i) => { const x = 140 + i * 340, h = Math.round(v / hist[0] * 260); return `<div style="position:absolute;left:${x}px;top:${y + 440 - h}px;width:200px;height:${h}px;background:${i === hist.length - 1 ? G : '#475569'};border-radius:8px 8px 0 0"></div>` + T(x + 50, y + 440 - h - 66, i >= hist.length - 2 ? Q(String(v), body('ratchet')) : String(v), 'font-size:48px;font-weight:700;color:' + (i === hist.length - 1 ? G : WHITE)); }).join('') + T(140, y + 470, 'it may only go down', 'font-size:40px;color:' + G + ';font-weight:700') });
  out.d4 = { fixed: [...typing('ratchet', 'Prove', { full: 12, grow: [headR(), hw()], bar: 'the counts that may only get better' })], stages: [st('real:ratchet_out', rz([{ row: /^hand_written/, re: /hand_written_row_saves/, c: WHITE }], [['saves still written by hand', WHITE]])), st('real:ratchet_out', rz([{ row: /^hand_written/, re: new RegExp('\\s' + nowV + '\\s'), c: G }], [['Now: ' + nowV + ' left', G]])), st('draw:I-RATCHET', fall)], real: ['ratchet_out'], ill: ['I-RATCHET'] };

  // d5 · rebuild, then the same picture
  const palDict = () => real('pal_dict', 'Prove', '<b>Ctrl+Shift+P</b> · Code Facts: Build the Code Dictionary (the index of the code)', [{ box: bx('pal_dict', 'item'), c: WHITE }]);
  out.d5a = { fixed: [fx(palDict(), 10), fx(palDict(), 20, 'r')], stages: [st('real:pal_dict', palDict())], real: ['pal_dict'], ill: [] };
  out.d5b = { fixed: [fx(real('dict_wait', 'Prove', 'a real wait: the index took <b>' + Math.round(SH.dict_done.seconds) + ' s</b> to build · <b>cut</b>', []), 20), fx(real('dict_done', 'Prove', 'built', [{ box: bx('dict_done', 'line'), c: G, label: 'built' }]), 26)], stages: [st('real:panel_after', real('panel_after', 'Prove', 'the same panel on the changed function', panelAnn('panel_after'))), st('draw:I-SAME2', sameDraw(true))], real: ['dict_done', 'panel_after'], ill: ['I-SAME2'] };

  // e1 · the page's version code
  const mf = () => rows('manifest_out').filter(r => !/^bim-ootb|MANIFEST_CHECK|^\s*$/.test(r.t) && !/^\$/.test(r.t)).slice(0, 2);
  const mfRows = () => block('manifest_out', /MANIFEST_FAIL .*viewer\.html/, 2);
  const oldV = P.m1(body('manifest'), /\?v=([0-9a-f]{8})/), newV = P.m1(body('bump'), /v=[0-9a-f]{8}->([0-9a-f]{8})/), pageLine = P.m1(body('manifest'), /viewer\.html:(\d+)/);
  const mz = (marks, labels) => z('manifest_out', mfRows(), 'Prove', { marks, labels, bar: 'the check of what each page loads: it FAILS' });
  const verOld = K.illus({ step: 'Prove', bar: 'a version code is part of the address the page asks for', zoom: [K.rowsZoom('manifest_out', mfRows(), { max: 0.95, h: 140 })],
    draw: y => BOX(80, y + 90, 820, 210, '<div style="font-size:30px;color:' + DIM + '">the page (viewer.html, line ' + pageLine + ') asks for</div><div class="m" style="font-size:36px;margin-top:24px">schedule_author_ui.js?v=<b style="color:' + R + '">' + Q(oldV, body('manifest')) + '</b></div>', R, 'pg', 'height:210px') + BOX(1040, y + 90, 800, 210, '<div style="font-size:30px;color:' + DIM + '">the file on disk</div><div class="m" style="font-size:36px;margin-top:24px">schedule_author_ui.js <b>(changed)</b></div>', '#475569', 'fl', 'height:210px') + T(930, y + 150, '✗', 'font-size:90px;color:' + R) + T(360, y + 380, 'same address → the browser keeps its cached copy', 'font-size:42px;color:' + R + ';font-weight:700') });
  out.e1 = { fixed: [...typing('manifest', 'Prove', { full: 12, grow: mfRows(), bar: 'the check of what each page loads' })], stages: [st('real:manifest_out', mz([{ row: /MANIFEST_FAIL/, re: /MANIFEST_FAIL/, c: R }], [['FAIL', R]])), st('draw:I-VERSION', verOld), st('real:manifest_out', mz([{ row: /MANIFEST_FAIL|run:|bump/, re: /node scripts\/bump\.js/, c: WHITE }, { row: /--write/, re: /--write/, c: WHITE }], [['run: node scripts/bump.js … --write', WHITE]]))], real: ['manifest_out'], ill: ['I-VERSION'] };

  // e1b · the change shown, not applied; then the dry run
  const bumpA = () => [{ box: bx('bump_ask', 'ask'), c: WHITE, label: 'it asks first', at: 'above' }, { box: bx('bump_ask', 'line'), c: G, label: 'the change, shown', at: 'above' }];
  const bRows = () => [row('bump_out', /§BUMP page=/), row('bump_out', /mode=dry-run/)];
  const verNew = K.illus({ step: 'Prove', bar: 'what the dry run showed; nothing was written', zoom: [K.rowsZoom('bump_out', bRows(), { max: 1.0, h: 140 })],
    draw: y => BOX(260, y + 100, 1400, 150, '<div class="m" style="font-size:46px;text-align:center;margin-top:30px">v=' + Q(oldV, body('bump')) + ' → ' + Q(newV, body('bump')) + '</div>', G, 'nv', 'height:150px') + T(620, y + 320, 'shown, not written', 'font-size:52px;font-weight:700') });
  out.e1b = { fixed: [fx(real('pal_bump', 'Prove', '<b>Ctrl+Shift+P</b> · Code Facts: Bump the cache version for this file', [{ box: bx('pal_bump', 'item'), c: WHITE }]), 10), fx(real('pal_bump', 'Prove', '<b>Ctrl+Shift+P</b> · <b>Enter</b>', [{ box: bx('pal_bump', 'item'), c: WHITE }]), 30, 'r'), ...typing('bump', 'Prove', { full: 12, bar: 'the terminal twin, without --write (the editor\'s question is left unanswered)' })], stages: [st('real:bump_ask', real('bump_ask', 'Prove', 'the editor shows the change, then asks: not applied', bumpA())), st('real:bump_out', z('bump_out', bRows(), 'Prove', { marks: [{ row: /§BUMP page=/, re: /v=[0-9a-f]{8}->[0-9a-f]{8}/, c: G }, { row: /mode=dry-run/, re: /mode=dry-run written=0/, c: G }], labels: [['the new code, shown', G], ['written=0', G]], bar: 'node scripts/bump.js, without --write' }))], real: ['pal_bump', 'bump_ask', 'bump_out'], ill: [] };

  // e2 · put it back
  const ps = () => rows('pre_status_out').filter(r => /^\s?M /.test(r.t));
  out.e2a = { fixed: [...typing('pre_status', 'Prove', { full: 12, grow: ps(), bar: 'what this session changed' })], stages: [st('real:pre_status_out', z('pre_status_out', [...block('pre_status_out', /git status/, 1), ...ps()], 'Prove', { marks: [], labels: [['two files changed', WHITE]], bar: 'git status: two files' }))], real: ['pre_status_out'], ill: [] };
  const sr = () => rows('status_out').filter(r => /git (checkout|status)|bim-ootb \$\s*$/.test(r.t));
  const backz = labels => z('status_out', sr(), 'Prove', { marks: [{ row: /git checkout/, re: /git checkout -- \./, c: R }], labels, bar: 'git checkout -- . : then git status' });
  out.e2b = { fixed: [...typing('putback', 'Prove', { full: 0, bar: 'put everything back' }), ...typing('status', 'Prove', { full: 12, grow: sr() })], stages: [st('real:status_out', backz([['git checkout -- .  discards ALL uncommitted edits', R], ['only ever in a scratch copy', R]])), st('real:status_out', backz([['git status prints nothing: as it was', G]]))], real: ['putback_out', 'status_out'], ill: [] };

  // answer, limits
  const card = (title, inner) => K.full(`<div style="margin:60px 100px 0"><h1 style="font-size:58px">${title}</h1>${inner}</div>`);
  const nums = body('w2');
  const ans = [['Same statement, same rows', 'the check script: ' + (nums.match(/same_rows=\S+/) || [])[0] + ' · ' + (nums.match(/text_same=\S+/) || [])[0] + ' · PASS'], ['No save of one row left half moved in this file', (nums.match(/hand_writes_left=\S+/) || [])[0] + ' · line 188 stays, with its reason'], ['Same panel before and after', 'the tasks table, written; the same orange tile'], ['What is written did not change', 'so what the readers read did not either'], ['Left over: an old version code on the page', 'named by the check (2 places); not applied here']];
  out.answer = { fixed: [], stages: (() => { const h = k => card('How do I know <span style="color:' + R + '">nothing else moved?</span>', '<div style="margin-top:40px">' + ans.slice(0, k).map((a, i) => `<div style="margin-bottom:26px"><div style="font-size:44px;font-weight:700;color:${i === 4 ? R : G}">${i === 4 ? '✗' : '✓'} ${a[0]}</div><div style="font-size:32px;color:#cbd5e1;margin-left:54px">${esc(a[1])}</div></div>`).join('') + '</div>'); return [st('card:answer', h(0)), st('card:answer', h(3)), st('card:answer', h(4)), st('card:answer', h(5))]; })(), real: [], ill: [] };
  const li = a => '<ul style="margin:50px 0 0 50px;font-size:44px;line-height:1.7">' + a.map(x => '<li>' + x + '</li>').join('') + '</ul>';
  const lim = card('What this does <span style="color:' + R + '">not</span> prove', li(['The statement and the rows it writes, not the screen', 'What it cannot keep a record of, or cannot move, it refuses with a reason: the edited file, and line 188', 'The change was put back: moving it for real is a separate step', 'The panel shows what the code would touch; nothing is run']));
  out.limits = { fixed: [], stages: [st('card:limits', lim), st('card:limits', lim)], real: [], ill: [] };

  // recap: two cards, larger type
  const cmds = ['impact', 'map', 'freeze1', 'advise', 'w1', 'freeze2x', 'freeze2', 'dry188', 'diff', 'w2', 'sqlprint', 'ratchet', 'manifest', 'bump', 'pre_status'].map(id => P.cmd(id).typed).concat(['git checkout -- common/tests/dict_save_sites.json viewer/schedule_author_ui.js', P.cmd('status').typed]);
  const recap = (from, to, n) => card('The session, in order <span style="color:' + DIM + ';font-size:36px">(' + n + ' of 2)</span>', `<div style="margin-top:24px;font-family:${MONO};font-size:27px;line-height:1.35;color:#f1f5f9">` + (n === 1 ? `<div style="color:${DIM};margin-bottom:12px">alias cf='node devtools/code-facts/code-facts.js'</div>` : '') + cmds.slice(from, to).map((x, i) => `<div style="white-space:pre-wrap;word-break:break-word;padding-left:64px;text-indent:-64px;margin-bottom:14px"><span style="color:${DIM}">${String(from + i + 1).padStart(2)}  </span>${esc(x)}</div>`).join('') + '</div>' + (n === 2 ? '<div style="font-size:28px;color:' + DIM + ';margin-top:10px">To put back, name your own files (as above): git checkout -- . would discard everything.</div>' : ''));
  out.recap1 = { fixed: [fx(recap(0, 8, 1))], stages: [] }; out.recap2 = { fixed: [fx(recap(8, cmds.length, 2))], stages: [] };

  // the course book
  const book = (name, bar, ann) => K.real({ file: K.bookPath(name), bar, ann, tag: K.TAG.book });
  const bbx = (n, k) => { const b = (BB[n] || {})[k]; if (!b) throw new Error('no book box ' + n + '.' + k); return [b[0], b[1], b[2], Math.min(b[3], 760)]; };
  out.f1 = { fixed: [], stages: [st('book:cover', book('cover', 'the live page: red1oon.github.io/BIMCompiler/JASADCourse')), st('book:contents', book('contents', 'its Contents', [{ box: bbx('contents', 'u1'), c: O, label: 'read the code' }])), st('book:contents3', book('contents3', 'unit 3', [{ box: bbx('contents3', 'u'), c: O, label: 'change it, put it back' }]))], real: ['contents'], ill: [] };
  const exs = (ann, bar) => book('ex_step', bar || 'exercise 3.2, step 5 (a check that only listed files may write a table goes red)', ann);
  out.f2 = { fixed: [], stages: [st('book:ex_step', exs([{ box: bbx('ex_step', 'typed'), c: O, label: 'what to type', at: 'left' }, { box: bbx('ex_step', 'see'), c: G, label: 'you should see', at: 'left' }])), st('book:ex_step', exs([{ box: bbx('ex_step', 'pic'), c: O, label: 'the picture of that step', at: 'above' }]))], real: ['ex_step'], ill: [] };
  const stp = F.book.step, stpSrc = JSON.stringify(stp);
  const genRow = [['do', stp.do], ['type', stp.type], ['check: the line', stp.check.value[0]], ['mark', stp.mark]];
  const gen = k => K.illus({ step: null, tag: 'A DRAWN PANEL · how the book is made', bar: 'scripts/jasad_course: one row of exercises.json, run by gen_course.js', zoom: [],
    draw: () => BOX(60, 60, 860, 470, '<div style="font-size:36px;font-weight:700;margin-bottom:16px">one step, written by a person, once</div>' + genRow.map(g => '<div style="margin-bottom:14px"><div style="font-size:24px;color:' + DIM + '">' + g[0] + '</div><div class="m" style="font-size:27px;white-space:pre-wrap">' + esc(Q(g[1], g[1] + ' ' + stpSrc)) + '</div></div>').join(''), WHITE, 'g1', 'white-space:normal;height:470px') + (k ? BOX(1060, 60, 800, 130, '<div style="font-size:34px;font-weight:700">a script runs the command</div>', WHITE, 'g2', 'height:130px;padding:40px 24px') + BOX(1060, 230, 800, 130, '<div style="font-size:34px;font-weight:700">is the line still there?</div>', WHITE, 'g3', 'height:130px;padding:40px 24px') + BOX(1060, 400, 800, 130, '<div style="font-size:34px;font-weight:700">draws the picture · builds the page</div>', WHITE, 'g4', 'height:130px;padding:40px 24px') : ''), links: k ? [['g1', 'g2', WHITE, 'side'], ['g2', 'g3', WHITE, 'down'], ['g3', 'g4', WHITE, 'down']] : [] });
  out.f3 = { fixed: [], stages: [st('draw:BOOK', gen(1))], real: ['ex_step'], ill: ['BOOK'] };
  const pdfCard = K.full(`<div class="hd"><span class="tag">THE REAL COURSE BOOK</span></div><div class="stage"><img src="file://${K.bookPath('pdf_p1')}" style="left:180px;top:6px;height:754px"><div style="position:absolute;left:880px;top:220px;font-size:52px;line-height:1.5">The same page<br>as a PDF, to print<div style="font-size:36px;color:${DIM};margin-top:24px">${P.bookLine('BOOK_PDF').match(/pages=(\d+)/)[1]} pages · tick the boxes by hand</div></div></div><div class="bar">page 1 of the real JASADCourse.pdf, fetched from the live site</div>`);
  out.f4 = { fixed: [], stages: [st('book:pdf', pdfCard)], real: [], ill: [] };
  const nx = card('Where to go next', `<div style="margin-top:80px;font-size:52px;line-height:1.7">Start at <b style="color:${O}">exercise 3.2</b>:<br>change, see it fail, put it back.</div><div style="margin-top:60px;font-size:40px;color:${DIM}">An exercise for this film's change is not written yet (the book has ${F.book.exercises} exercises in ${F.book.units.length} units).</div><div style="margin-top:50px;font-size:34px;color:#7dd3fc;font-family:${MONO}">${esc(F.guide.url)}</div>`);
  out.f5 = { fixed: [], stages: [st('card:next', nx), st('card:next', nx)], real: [], ill: [] };
  out.trial = { fixed: [], stages: [st('card:trial', K.full(`<div class="ch" style="margin-top:330px"><div class="t1" style="font-size:72px">Still on trial. <span style="color:${R}">Testers are welcome.</span></div><div class="s">Please contact red1org@gmail.com</div></div>`))], real: [], ill: [] };
  // the last card
  const col = (h, items) => '<div><h2>' + h + '</h2><ul>' + items.map(x => '<li>' + x + '</li>').join('') + '</ul></div>';
  const css = '<style>.lc{margin:80px 70px 0} .lc h1{font-size:42px} .cols{display:grid;grid-template-columns:1fr 1fr 1fr;gap:34px;margin-top:24px} .cols h2{font-size:22px;color:#94a3b8;letter-spacing:2px;text-transform:uppercase;font-weight:400;margin-bottom:10px} .cols li{font-size:22px;line-height:1.34;margin:0 0 10px 22px;color:#e2e8f0} .cols code{font-family:"DejaVu Sans Mono",monospace;font-size:19px;color:#cbd5e1} .cr{position:absolute;left:70px;right:70px;top:890px;font-size:18px;color:#94a3b8;line-height:1.4}</style>';
  const prior = ['iDempiere <code>Query.java</code> and the Application Dictionary: the shape the code\'s questions are asked in', 'VS Code\'s own Problems list, command palette and terminal: the add-on adds answers, not a second editor', '<code>prompts/JASAD_ROADMAP.md</code> G2 (the save engine) and H (the course book)', 'Not looked up for this film: other tools that prove a query was rewritten; none is claimed to be absent'];
  const cred = ['bim-ootb <code>' + esc(F.head.slice(0, 9)) + '</code> (origin/main, a throwaway worktree)', '<code>W-DICT-SAVE ' + esc((nums.match(/moved_proved=\S+/) || [])[0] + ' ' + (nums.match(/text_same=\S+/) || [])[0] + ' ' + (nums.match(/verdict=\S+/) || [])[0]) + '</code>', '<code>§RATCHET_GATE ' + esc((body('ratchet').match(/ratchets=\d+/) || [])[0] + ' ' + (body('ratchet').match(/worse=\d+/) || [])[0] + ' ' + (body('ratchet').match(/verdict=\w+/) || [])[0]) + '</code>'];
  const cost = ['The check after a move: <b>' + P.cmd('w2').seconds.toFixed(0) + ' s</b>; the counts: <b>' + (P.cmd('ratchet').seconds / 60).toFixed(1) + ' min</b>; the index again: <b>' + Math.round(SH.dict_done.seconds) + ' s</b> (this laptop, under load, measured)', 'No assistant inside the tools', 'Guide: <code>' + esc(F.guide.url.replace('https://', '')) + '</code>', 'MIT licence · github.com/red1oon/bim-ootb · red1org@gmail.com'];
  out.close = { fixed: [fx(K.full(css + '<div class="lc"><h1>What it learned from, <span style="color:' + R + '">what proves it</span>, what it costs</h1><div class="cols">' + col('prior art', prior) + col('credentials · from the logs', cred) + col('cost · licence', cost) + '</div><div class="cr">Key sounds: eklee and qubodup, OpenGameArt "Single Key Press Sounds", CC BY 3.0 · pictures: the real VS Code (a private display, a throwaway profile, on the CPU), the live course book, and drawn panels marked as drawn · voice: Kokoro, on this machine</div></div>'))], stages: [] };
  return out;
};
