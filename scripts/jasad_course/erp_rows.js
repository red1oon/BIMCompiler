#!/usr/bin/env node
// SPDX-License-Identifier: MIT
//
// # ⚠ DO NOT REMOVE — SCOPE: bim-compiler prompts/ERP_COURSE.md section 3, the printed guide. Read the §ERP_GUIDE lines after every run. Witness: scripts/tests/witness_erp_guide.js.
// ISSUE: the ERP course has lessons, each a file of rows with a test run, and no printed guide.
// WHAT:  turns the lessons (scripts/film_factory/lessons/erp/*.json) into the units that gen_course.js render() prints. Every number in an answer is read from the lesson's own log; nobody types one.
//        --collect  copies each lesson's newest log that passes (and its pictures, made by the film factory's page.py) from the work folders into scripts/jasad_course/erp/logs and docs/course/erp/<slug>/
//        --write    writes docs/ERPCourse.md from the lessons, guide.json and the copied logs; the same input gives the same page
//        A lesson is left out when its row has "draft", when guide.json holds it, or when no log of it passes. The page says nothing about it; this output names it.
// RUN:   node scripts/jasad_course/erp_rows.js [--collect] [--write] [--work <folder, ~/.cache/film_factory>] [--page <file>]
'use strict';
const fs = require('fs'), path = require('path'), os = require('os'), cp = require('child_process'), crypto = require('crypto');
const GEN = require('./gen_course.js');
const REPO = path.join(__dirname, '..', '..'), OWN = path.join(__dirname, 'erp'), LOGS = path.join(OWN, 'logs'), LESSONS = path.join(REPO, 'scripts', 'film_factory', 'lessons', 'erp'), PICS = path.join(REPO, 'docs', 'course', 'erp'), PAGE = path.join(REPO, 'docs', 'ERPCourse.md');
const say = s => process.stdout.write(s + '\n'), readJson = f => JSON.parse(fs.readFileSync(f, 'utf8'));
const BOOK = { pics: '../course/erp/{slug}/{nn}.jpg', template: path.join(OWN, 'book_template.md') };
const shaOf = L => crypto.createHash('sha1').update(JSON.stringify(L)).digest('hex').slice(0, 12);   // as run.js stamps it: a log or a picture belongs to today's text when it carries this
const lessons = () => fs.readdirSync(LESSONS).filter(f => /^\d+_.*\.json$/.test(f)).sort().map(f => ({ file: f, nn: f.slice(0, 2), L: readJson(path.join(LESSONS, f)) }));
const lastLine = log => (/^§LESSON \S+ mode=.*$/m.exec(log) || [''])[0], passed = log => / fail=0 .*verdict=PASS$/.test(lastLine(log)), shaIn = log => (/ lesson=(\w+)/.exec(lastLine(log)) || [])[1];

// ---- what a log says ---------------------------------------------------------------------------------------------------------------------------------
const stepLines = log => { const o = {}; for (const m of log.matchAll(/^§LESSON_STEP (\d+)=PASS (.*)$/gm)) o[m[1]] = m[2]; return o; };
const fill = (text, facts) => String(text).replace(/\{(\w+)(?::(\d))?\}/g, (m, k, d) => { if (!(k in facts)) throw new Error('the log gives no value for {' + k + '}'); return d ? Number(facts[k]).toFixed(+d) : String(facts[k]); });
/** The value one check printed on its step's line, or null. data: the row it read · reads: the words it found · field, tab, front: what stood there. */
function printed(c, line, facts) {
  const after = s => { const i = line.indexOf(s); return i < 0 ? null : line.slice(i + s.length); };
  if (c.is === 'data') { const t = after(c.what + ': '), m = t && /^(\[\[.*?\]\])(?= asked | rows=| \||$)/.exec(t); return m ? JSON.parse(m[1])[0] : null; }
  if (c.is === 'reads') { let t = after('| ' + c.place + ': '); if (t == null) return null; try { const m = new RegExp(fill(c.match, facts)).exec(t); return m ? [...m] : null; } catch (e) { return null; } }
  if (c.is === 'field') { const m = (after('| ' + c.field + ' says "') || '').match(/^([^"]*)"/); return m ? m[1] : null; }
  if (c.is === 'tab') { const t = after('the open tab is '); return t && t.split(' | ')[0]; }
  return null;
}
const checks = s => [].concat(s.check || []);
/** The values a lesson read, by the names its checks give them ("as"); first those of the lesson it stands on. */
function factsOf(x, all, logOf) {
  const from = x.L.from && all.find(y => y.nn === x.L.from), f = from ? factsOf(from, all, logOf) : {}, log = logOf(x); if (!log) return f;
  const lines = stepLines(log);
  x.L.steps.forEach((s, i) => checks(s).forEach(c => { if (!c.as || !lines[i + 1]) return; const v = printed(c, lines[i + 1], f); if (v) c.as.forEach((n, k) => { const w = v[c.is === 'reads' ? k + 1 : k]; if (n && w !== undefined) f[n] = w; }); }));
  // the engine cuts a step's line at 500 letters: a value lost there is read where a later check that passed compared it by name ("=topay") and printed what it found
  x.L.steps.forEach((s, i) => checks(s).forEach(c => { if (c.is !== 'data' || !lines[i + 1]) return; [].concat(c.equals === undefined ? [] : c.equals).forEach((e, k) => { const n = (/^=(\w*[a-z]\w*)$/i.exec(e) || [])[1]; if (!n || n in f) return; const v = printed(c, lines[i + 1], f); if (v && v[k] !== undefined) f[n] = v[k]; }); }));
  return f;
}
const STATUS = { DR: 'Drafted', IP: 'In Progress', CO: 'Completed' }, cell = v => STATUS[v] || (typeof v === 'number' && !Number.isInteger(v) ? v.toFixed(2) : String(v));

// ---- a lesson -> a unit and its exercise -----------------------------------------------------------------------------------------------------------------
const cap = s => s[0].toUpperCase() + s.slice(1), dot = s => s.replace(/\.$/, '') + '.';
/** The checkpoint: what the last judged step leaves on the screen. Its own "see" when it has one, else what its checks read there, as far as the log tells it (a long line is cut in the log); else the judged step before it. */
function checkpoint(L, lines, facts) {
  for (let i = L.steps.length - 1; i >= 0; i--) {
    const s = L.steps[i]; if (!checks(s).length) continue; const did = s.book ? dot(fill(s.book, facts)) + ' ' : ''; if (s.see) return did + dot(fill(s.see, facts));
    const out = checks(s).map(c => { const v = printed(c, lines[i + 1] || '', facts); return v == null ? null : c.is === 'tab' ? 'The open tab is **' + v + '**' : c.is === 'field' ? '**' + c.field + '** says **' + v + '**' : null; }).filter(Boolean);
    if (out.length) return did + out.join('. ').replace(/\.\*\*\. /g, '.** ').replace(/\.?\*\*$/, m => m[0] === '.' ? '.**' : '**.');
  }
  throw new Error('no check leaves something to look at');
}
function unitOf(x, facts, log, G, pictured, next) {
  const L = x.L, id = String(L.unit), lines = stepLines(log), steps = []; let held = [];
  L.steps.forEach((s, i) => {
    checks(s).forEach(c => { const v = printed(c, lines[i + 1] || '', facts); if (v == null || v === '' || (c.is === 'data' && !c.as) || !['data', 'field'].includes(c.is)) return;
      held.push({ kind: 'log', label: c.is === 'data' ? c.what : c.field, value: c.is === 'data' ? v.map(cell).join(', ') : v }); });
    if (!s.book) return;
    const see = s.see ? dot(fill(s.see, facts)) : null, cut = see && /^(.*?\.) (If it [^.]*\.)$/.exec(see);   // "If it shows another one, press New" is help for a screen that differs: under the picture
    const o = { do: fill(s.book, facts), expect: cut ? cut[1] : see || undefined, pic: s.picture === false || !pictured ? false : undefined, check: held }; if (cut) o.note = { kind: 'wrong', text: cut[2] }; steps.push(o); held = [];
  });
  if (held.length) steps[steps.length - 1].check.push(...held);
  const ask = G.ask[L.slug]; if (!ask || !ask.length) throw new Error('guide.json asks nothing about it');
  const review = ask.map(r => { if (/\d/.test(r.a.replace(/\{\w+(:\d)?\}/g, ''))) throw new Error('an answer in guide.json holds a typed number: ' + r.a); if (!/\{\w+(:\d)?\}/.test(r.a)) throw new Error('an answer in guide.json takes nothing from the log: ' + r.a); return { q: r.q, a: fill(r.a, facts) }; });
  const can = L.outcome.replace(/^You can /, ''), story = (L.cover || [])[0];
  return { unit: { id, title: L.title, needs: [L.start], objectives: [dot(can).replace(/\.$/, '')], path_note: (L.from ? 'It goes on from lesson ' + Number(L.from) + '.' : L.unit === 1 ? 'Start here: every other lesson needs it.' : 'It can be done at any time after lesson 1.'), start_able: L.start, finish_able: dot(can).replace(/\.$/, ''), then: next ? 'Lesson ' + next.L.unit : 'Your own work' },
    exercise: { id, unit: id, slug: L.slug, title: cap(L.sub), need: L.from ? 'what you made in lesson ' + Number(L.from) : 'the ERP open in your browser', outcome: L.outcome, why: story ? story.replace(/^[FM]: /, '') : L.tip, steps, checkpoint: checkpoint(L, lines, facts) + ' **In one line:** ' + L.tip, review } };
}
/** Everything render() needs, from the lessons, guide.json and the saved logs. out.left: the lessons left out, and why. out.open: what keeps a lesson that is in from being proven whole. */
function build() {
  const G = readJson(path.join(OWN, 'guide.json')), takenF = path.join(OWN, 'taken.json'), taken = fs.existsSync(takenF) ? readJson(takenF) : {}, all = lessons(), left = [], open = [], cache = {};
  const logOf = x => cache[x.nn] !== undefined ? cache[x.nn] : (cache[x.nn] = (f => fs.existsSync(f) ? fs.readFileSync(f, 'utf8') : null)(path.join(LOGS, x.nn + '.log')));
  let inn = all.filter(x => { const why = x.L.draft ? 'draft: ' + x.L.draft : G.held[x.L.slug] ? 'held: ' + G.held[x.L.slug] : !logOf(x) || !passed(logOf(x)) ? 'no log of it passes' : null; if (why) left.push([x.nn, why]); return !why; });
  const made = new Map();
  for (const x of inn.slice()) { const pictured = (taken[x.L.slug] || {}).pictures_of === shaOf(x.L);
    try { const i = inn.indexOf(x); made.set(x.nn, unitOf(x, factsOf(x, all, logOf), logOf(x), G, pictured, inn[i + 1])); } catch (e) { left.push([x.nn, e.message]); inn = inn.filter(y => y !== x); continue; }
    const why = [shaIn(logOf(x)) === shaOf(x.L) ? null : 'its log is of an older text', pictured ? null : 'no pictures of today\'s text']; if (why.some(Boolean)) open.push([x.nn, why.filter(Boolean).join(', ')]); }
  inn.forEach((x, i) => { made.get(x.nn).unit.then = inn[i + 1] ? 'Lesson ' + inn[i + 1].L.unit : 'Your own work'; });
  const films = Object.entries(readJson(path.join(REPO, 'scripts', 'film_factory', 'films.json'))).map(([slug, address]) => { const x = inn.find(y => y.L.slug === slug); return x && { id: String(x.L.unit), kind: 'Film', title: x.L.title, topic: cap(x.L.sub), length: (taken[slug] || {}).film || '', address, shows_units: [String(x.L.unit)], shows: [] }; }).filter(Boolean);
  // Appendix B: the windows the lessons open, and the keys they press, in the lessons' own words
  const win = new Map(), keys = new Map(); inn.forEach(x => x.L.steps.forEach(s => { if (s.do === 'open') win.set(s.window, [...new Set([...(win.get(s.window) || []), x.L.unit])]); const m = s.do === 'key' && /^Press \*\*(.+?)\*\* (?:to|for) (.*)$/.exec(s.book || ''); if (m && !keys.has(m[1])) keys.set(m[1], [cap(m[2].replace(/\.$/, '')), x.L.unit]); }));
  const text = ['**The keys.**', '', '| Press | What it does | First used in |', '|---|---|---|', '| Alt+G, the name of a window, Enter | Opens that window | Lesson ' + (inn[0] ? inn[0].L.unit : '') + ' |', ...[...keys].map(([k, v]) => '| ' + k + ' | ' + v[0] + ' | Lesson ' + v[1] + ' |'), '', '**The windows.**', '', '| Window | Used in |', '|---|---|', ...[...win].sort((a, b) => a[0] < b[0] ? -1 : 1).map(([w, l]) => '| ' + w + ' | Lesson ' + l.join(', ') + ' |')].join('\n');
  const of = inn.map(x => taken[x.L.slug] || {}), J = { meta: { revision: G.revision, revisions: G.revisions, example: G.example, commit: [...new Set(of.map(t => t.version).filter(Boolean))].join(', '), date: of.map(t => t.date || '').sort().pop() || '', words: { unit: 'Lesson', size: 'Length', start: 'You start here', finish: 'After it you can', why: 'The story', need: 'To start', values: 'The values read on the screens and in the data of the ERP while the steps were done:', value: 'What stood there' } }, units: inn.map(x => made.get(x.nn).unit), exercises: inn.map(x => made.get(x.nn).exercise), appendix: { text } };
  return { J, films, left, open, all, inn };
}
function page(b) {
  const f = path.join(fs.mkdtempSync(path.join(os.tmpdir(), 'erp-guide-')), 'films.json'); fs.writeFileSync(f, JSON.stringify({ films: b.films }));
  const keep = GEN.render(b.J, Object.assign({ films: f }, BOOK)); fs.rmSync(path.dirname(f), { recursive: true }); return keep;
}

// ---- the logs and the pictures, out of the work folders ------------------------------------------------------------------------------------------------------
function collect(work) {
  fs.mkdirSync(LOGS, { recursive: true }); const held = readJson(path.join(OWN, 'guide.json')).held, takenF = path.join(OWN, 'taken.json'), taken = fs.existsSync(takenF) ? readJson(takenF) : {};
  for (const x of lessons()) {
    if (x.L.draft || held[x.L.slug]) continue;
    const W = path.join(work, 'erp_' + x.file.replace('.json', '')), now = shaOf(x.L), c = ['take', 'stills', 'rehearse'].map(m => { const f = path.join(W, m + '.log'); if (!fs.existsSync(f)) return null; const log = fs.readFileSync(f, 'utf8'); return { m, log, ok: passed(log), same: shaIn(log) === now, at: fs.statSync(f).mtimeMs }; }).filter(r => r && r.ok).sort((a, b) => b.same - a.same || b.at - a.at)[0];
    if (!c) { say('§ERP_GUIDE_COLLECT ' + x.nn + ' log=none passes'); continue; }
    fs.writeFileSync(path.join(LOGS, x.nn + '.log'), c.log); const d = new Date(c.at), t = taken[x.L.slug] = Object.assign(taken[x.L.slug] || {}, { log: path.basename(W) + '/' + c.m + '.log', date: d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0') });
    const chk = path.join(W, 'checks.log'), len = fs.existsSync(chk) && /§CHK_STREAMS_VERDICT PASS video=([\d.]+)/.exec(fs.readFileSync(chk, 'utf8')); if (len) { const s = Math.round(+len[1]); t.film = Math.floor(s / 60) + ':' + String(s % 60).padStart(2, '0'); }
    const src = ['take', 'stills'].map(m => path.join(W, m)).find(p => { try { return readJson(path.join(p, 'take.json')).lesson_sha === now && passed(fs.readFileSync(p + '.log', 'utf8')); } catch (e) { return false; } }); let n = 0;
    if (src) { const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'erp-guide-')), made = readJson(path.join(src, 'take.json')); fs.symlinkSync(src, path.join(tmp, path.basename(src)));
      const r = cp.spawnSync('python3', [path.join(REPO, 'scripts', 'film_factory', 'engine', 'page.py'), path.join(LESSONS, x.file), tmp], { encoding: 'utf8' });
      if (r.status === 0) { const to = path.join(PICS, x.L.slug); fs.mkdirSync(to, { recursive: true }); fs.readdirSync(to).filter(f => /^\d+\.jpg$/.test(f)).forEach(f => fs.unlinkSync(path.join(to, f)));
        for (const f of fs.readdirSync(path.join(tmp, 'page')).filter(f => /^\d+\.jpg$/.test(f))) { fs.copyFileSync(path.join(tmp, 'page', f), path.join(to, f)); n++; } t.pictures_of = now; t.version = made.build; } else say('§ERP_GUIDE_COLLECT ' + x.nn + ' page.py failed: ' + (r.stderr || r.stdout).trim().split('\n').pop());
      fs.rmSync(tmp, { recursive: true }); }
    say('§ERP_GUIDE_COLLECT ' + x.nn + ' log=' + c.m + ' text=' + (c.same ? 'today' : 'older') + ' pictures=' + (src ? n : 'none of today\'s text'));
  }
  fs.writeFileSync(takenF, JSON.stringify(taken, null, 1) + '\n');
}
function main() {
  const argv = process.argv.slice(2), opt = n => { const i = argv.indexOf(n); return i >= 0 ? argv[i + 1] : null; };
  if (argv.includes('--collect')) collect(opt('--work') || path.join(os.homedir(), '.cache', 'film_factory'));
  const b = build(), out = page(b), f = path.resolve(opt('--page') || PAGE); if (argv.includes('--write')) fs.writeFileSync(f, out);
  b.left.forEach(l => say('§ERP_GUIDE_LEFT_OUT ' + l[0] + ' ' + l[1])); b.open.forEach(l => say('§ERP_GUIDE_OPEN ' + l[0] + ' ' + l[1]));
  const same = fs.existsSync(f) && fs.readFileSync(f, 'utf8') === out;
  say('§ERP_GUIDE lessons=' + b.all.length + ' in=' + b.inn.length + ' left_out=' + b.left.length + ' steps=' + b.J.exercises.reduce((a, e) => a + e.steps.length, 0) + ' answers=' + b.J.exercises.reduce((a, e) => a + e.review.length, 0) + ' page=' + (same ? 'matches the rows' : 'DOES NOT match the rows') + ' verdict=' + (!b.inn.length ? 'INCONCLUSIVE' : !same ? 'FAIL' : b.open.length ? 'INCONCLUSIVE (lessons ' + b.open.map(o => o[0]).join(', ') + ')' : 'PASS'));
}
if (require.main === module) main();
module.exports = { build, page, lessons, shaOf, LOGS, PICS, PAGE, BOOK };
