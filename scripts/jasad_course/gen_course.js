#!/usr/bin/env node
// SPDX-License-Identifier: MIT
//
// # ⚠ DO NOT REMOVE — SCOPE: bim-compiler prompts/JASAD_ROADMAP.md section H, items H1 (rows + generator) and H6 (the course BOOK). Read the log after EVERY run:
// an exit code is not evidence. Witness: scripts/tests/witness_jasad_course.js (W-JASAD-COURSE).
// ISSUE: a hand-typed course goes stale (a count moved, a function was renamed) and nobody notices for weeks.
// WHAT:  the exercises are ROWS (units / exercises / steps) in scripts/jasad_course/exercises.json. This script RUNS every step that types a command against a bim-ootb checkout and a
//        PRIVATE Code Dictionary built from it (never the shared cache file), then
//          · without --write: prints one line per exercise  SAME | DRIFT (step, was, now) | NOT RUN (why)  and  §JASAD_COURSE units= exercises= steps= run= same= drift= not_run= verdict=
//          · with --write:    puts what came back into the steps' `value`s, saves each step's real output (scripts/jasad_course/out/shots/<id>.txt), draws the pictures that changed
//                             (shots.js) and writes docs/JASADCourse.md. The page is a pure function of the json + book_template.md (render()). Nobody types an answer into it.
// RUN:   node scripts/jasad_course/gen_course.js --root <bim-ootb checkout> [--write] [--worktree] [--dict <file>] [--only 1.1,2.3] [--json <file>] [--page <file>] [--no-shots]
//        The checkout is found by --root, else $BIM_OOTB_ROOT, else the sibling folder ../bim-ootb. It needs node_modules (sql.js). `cf` in the book = node devtools/code-facts/code-facts.js.
// RUNS:  needs "dictionary" and "building:<name>" in the checkout; needs "worktree" in a scratch worktree this script makes and removes (only with --worktree or --write);
//        --render [--pics <pattern>] [--template <file>] [--films <file>]: another course's pictures ({id} {slug} {nn}), page text and films; without them the JASAD course's.
//        --render writes the page from the rows without running anything.
//        "vscode" steps by the editor script (only with --vsc); "hand" never.
'use strict';
const fs = require('fs'), path = require('path'), cp = require('child_process'), os = require('os');
const HERE = __dirname, REPO = path.join(HERE, '..', '..'), SHOTS = path.join(HERE, 'out', 'shots'), IMG = path.join(REPO, 'docs', 'img', 'jasad_course');
const CF = 'node devtools/code-facts/code-facts.js', DICT_SHOWN = '~/.cache/bim_code_facts/code_facts.db';
/** What belongs to one course and not to the generator; the JASAD course's values are the defaults. */
const BOOK = { pics: '../img/jasad_course/{id}.png', template: path.join(HERE, 'book_template.md'), films: path.join(HERE, 'films.json') };
const say = s => process.stdout.write(s + '\n');

// ---- where things are ------------------------------------------------------------------------------------------------------------------------------
function findRoot(flag) {
  const c = [flag, process.env.BIM_OOTB_ROOT, path.join(REPO, '..', 'bim-ootb')].filter(Boolean).map(p => path.resolve(p));
  return c.find(p => fs.existsSync(path.join(p, 'devtools', 'code-facts', 'code-facts.js'))) || null;
}
/** The folder holding the building databases: <root>/buildings, $BUILDINGS_DIR, or the main checkout of a worktree (its git common dir). */
function buildingsDir(root, name) {
  const want = name + '_extracted.db', c = [path.join(root, 'buildings'), process.env.BUILDINGS_DIR];
  try { c.push(path.join(path.dirname(path.resolve(root, cp.execFileSync('git', ['-C', root, 'rev-parse', '--git-common-dir'], { encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'] }).trim())), 'buildings')); } catch (e) { /* no git */ }
  return c.filter(Boolean).find(d => { try { return fs.statSync(path.join(d, want)).size > 4096; } catch (e) { return false; } }) || null;
}
const head = root => { try { return cp.execFileSync('git', ['-C', root, 'rev-parse', '--short=9', 'HEAD'], { encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'] }).trim(); } catch (e) { return ''; } };
const dirty = root => { try { return cp.execFileSync('git', ['-C', root, 'status', '--porcelain', '--untracked-files=no'], { encoding: 'utf8' }).trim().length > 0; } catch (e) { return false; } };

// ---- the shape --------------------------------------------------------------------------------------------------------------------------------------
/** The films of the course: rows of films.json (its `address` stays empty until the owner gives it; an empty address prints plain text, never a guessed link). */
const FILMROWS = () => JSON.parse(fs.readFileSync(BOOK.films, 'utf8')), FILMS = () => FILMROWS().films;
const filmName = f => f.kind + ' ' + f.id + ', ' + f.title;
const watch = (key, id) => { const l = FILMS().filter(f => f[key].includes(id)); return l.length ? '<p class="lab-watch"><strong>Watch first:</strong> ' + l.map(f => (f.address ? '<a href="' + esc(f.address) + '">' + esc(filmName(f)) + '</a>' : esc(filmName(f))) + ' (' + esc(f.length) + ')').join(' · ') + '</p>' : ''; };
/** The picture id of step i (0-based) of an exercise: the same rule everywhere (page, shots, witness). */
const sid = (ex, i) => 'ex' + String(ex.id).replace(/\./g, '-') + '-s' + (i + 1);
/** The step whose measured values a step's {n} / {last0} tokens read: itself when it has checks, else the nearest earlier typed step that has. */
const refOf = (ex, i) => { for (let k = i; k >= 0; k--) if (checksOf(ex.steps[k]).length) return ex.steps[k]; return ex.steps[i]; };
/** Where step i's picture lies, as the page names it. */
const picOf = (ex, i) => BOOK.pics.replace('{id}', sid(ex, i)).replace('{slug}', ex.slug || '').replace('{nn}', String(i + 1).padStart(2, '0'));
const checksOf = st => (Array.isArray(st.check) ? st.check : st.check ? [st.check] : []);
const isVsc = ex => ex.needs === 'vscode';

// ---- running a step --------------------------------------------------------------------------------------------------------------------------------
/** The text typed in the book -> the command that runs here: `cf` expanded, the private dictionary and the building folder put in. */
function expand(cmd, ctx) {
  let c = cmd.replace(/^cf(?=\s)/, CF);
  const verb = (/^node devtools\/code-facts\/code-facts\.js (\S+)/.exec(c) || [])[1];
  // `q` reads the private dictionary from CODE_FACTS_DICT (runCmd sets it): with --db the questions that also ask the Application Dictionary (1.10) are refused by the tool
  if (verb === 'dict' && !/--out\b/.test(c)) c += " --out '" + ctx.dict + "'";
  if (verb === 'check' && !/ HEAD\b/.test(c)) c += ' HEAD';
  if (verb === 'impact' && /--changed/.test(c) && !/--base\b/.test(c)) c += ' --base HEAD';
  if (ctx.buildings) c = c.replace(/<main-checkout>\/buildings/g, ctx.buildings);
  return c;
}
function runCmd(cmd, ctx, extra) {
  const r = cp.spawnSync('bash', ['-c', expand(cmd, ctx) + (extra || '')], { cwd: ctx.cwd, encoding: 'utf8', maxBuffer: 1 << 28, env: Object.assign({}, process.env, { CODE_FACTS_DICT: ctx.dict }) });
  return { out: r.stdout || '', err: r.stderr || '', exit: r.status == null ? 1 : r.status };
}
/** What the learner sees, as the saved text of a picture: the typed line, then the output with this machine's paths shown the way a learner's would be. */
function shownText(typed, r, ctx) {
  let t = (r.out + r.err).replace(/\r/g, '');
  if (ctx.dict) t = t.split(ctx.dict).join(DICT_SHOWN);
  if (ctx.cwd) t = t.split(ctx.cwd).join('.');
  t = t.split('\n').map(l => l.replace(/\s+$/, '')).join('\n').replace(/\n+$/, '');
  return '$ ' + typed + '\n' + t + (t ? '\n' : '');
}
const rowsOf = out => { const m = [...out.matchAll(/^(\d+) row\(s\)/gm)]; return m.length ? +m[m.length - 1][1] : null; };
const countOf = out => { const m = /^\s*(\d+)\s*$/m.exec(out); return m ? +m[1] : null; };
/** Judge one check on one run. -> { now, same } (`now` = the value this run says, null when nothing matched). */
function judge(chk, run, st, ctx) {
  const all = run.out + run.err;
  switch (chk.kind) {
    case 'rows': { const n = rowsOf(run.out); return { now: n, same: n != null && Math.abs(n - chk.value) <= (chk.tolerance || 0) }; }
    case 'count': { const n = countOf(run.out); return { now: n, same: n != null && Math.abs(n - chk.value) <= (chk.tolerance || 0) }; }
    case 'last_row': {
      const j = runCmd(st.type, ctx, ' --json'); let rows = null; try { rows = JSON.parse(j.out); } catch (e) { /* not JSON */ }
      const last = Array.isArray(rows) && rows.length ? rows[rows.length - 1] : null, now = last ? chk.cols.map(c => String(last[c])) : null;
      return { now, same: !!now && now.length === chk.value.length && now.every((v, i) => v === chk.value[i]) };
    }
    case 'contains': { let at = 0, ok = true; for (const w of [].concat(chk.value)) { const i = all.indexOf(w, at); if (i < 0) { ok = false; break; } at = i + w.length; } return { now: ok ? chk.value : null, same: ok }; }
    case 'exit': return { now: run.exit, same: run.exit === chk.value };
    case 'none': return { now: null, same: true };
    default: return { now: null, same: false };
  }
}
const show = v => Array.isArray(v) ? v.join(' · ') : String(v);

// ---- the page --------------------------------------------------------------------------------------------------------------------------------------
const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
/** A little inline markup for the row texts: `code` and **bold**; everything else is escaped. */
const md = s => esc(s).replace(/`([^`]+)`/g, '<code>$1</code>').replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>');
/** {n} {last0} {last1}: the numbers and names the run measured, put into a step's text. */
function tokens(text, st) {
  if (text == null) return text;
  const cs = checksOf(st), num = cs.find(c => c.kind === 'rows' || c.kind === 'count'), last = cs.find(c => c.kind === 'last_row');
  return String(text).replace(/\{n\}/g, num ? num.value : '?').replace(/\{last(\d)\}/g, (m, d) => last && last.value[+d] != null ? last.value[+d] : '?');
}
const NEEDS = { dictionary: 'the dictionary built (`cf dict`)', worktree: 'your own worktree and the dictionary (`cf dict`)', vscode: 'VS Code with the Code Facts add-on', hand: 'paper and a pencil' };
const needsText = n => n && n.indexOf('building:') === 0 ? 'the dictionary built (`cf dict`) and the ' + n.slice(9) + ' building file (in your main checkout\'s `buildings` folder)' : (NEEDS[n] || '');
let J_cur = null;
/** A course's own words, from its rows' meta.words; the JASAD course's are the defaults. */
const WORDS = { unit: 'Unit', size: 'Time', start: 'You start able to', finish: 'You finish able to', why: 'Why this matters', need: 'You need', values: 'The values every step measured:', value: 'What the run measured' };
const word = k => ((J_cur && J_cur.meta.words) || {})[k] || WORDS[k];
/** How long an exercise is: its minutes, or its steps when nobody measured minutes. */
const sizeOf = e => e.minutes != null ? e.minutes + ' min' : e.steps.length + ' steps';

function stepRow(ex, st, i, example) {
  const n = i + 1, ref = refOf(ex, i), mark = tokens(st.mark, ref);
  const tipLabel = { note: 'Note', tip: 'Tip', why: 'Why', wrong: 'If it goes wrong' };
  const note = st.note ? '<div class="lab-note"><b>' + tipLabel[st.note.kind] + '.</b> ' + md(tokens(st.note.text, ref)) + '</div>' : '';
  const left = '<div class="lab-n"><span class="lab-box">☐</span>' + (example ? 'Step ' : '') + n + '.</div><p>' + md(tokens(st.do, ref)) + '</p>' +
    (st.type ? '<pre class="lab-type">' + esc(st.type) + '</pre>' : '') + (st.expect ? '<p class="lab-see"><strong>You should see:</strong> ' + md(tokens(st.expect, ref)) + '</p>' : '');
  const alt = 'Step ' + n + ' of exercise ' + ex.id + (mark ? ', boxed: ' + mark : '');
  const pic = st.pic === false ? '' : '<img src="' + picOf(ex, i) + '" alt="' + esc(alt) + '"><p class="lab-cap">Step ' + n + '</p>';   // pic false = a step of words only, or one whose picture is not taken
  return '<tr' + (pic ? '' : ' class="lab-words"') + '><td class="lab-step">' + left + '</td><td class="lab-pic">' + pic + note + '</td></tr>';
}
function exercisePage(ex, J) {
  const L = [], u = J.units.find(x => x.id === ex.unit);
  L.push('### Exercise ' + ex.id + ' — ' + ex.title + ' {#ex-' + ex.id.replace(/\./g, '-') + '}', '');
  L.push('<p class="lab-strip"><strong>' + word('size') + '</strong> ' + sizeOf(ex) + ' · <strong>' + word('need') + '</strong> ' + md(ex.need || needsText(ex.needs)) + ' · <strong>Outcome</strong> ' + md(ex.outcome) + '</p>', '', ...[watch('shows', ex.id)].filter(Boolean), '');
  L.push('<p class="lab-why"><strong>' + word('why') + '.</strong> ' + md(ex.why) + '</p>', '');
  L.push('<table class="lab-steps"><tbody>', ...ex.steps.map((st, i) => stepRow(ex, st, i)), '</tbody></table>', '');
  const foot = ['<div class="lab-foot">', '<div class="lab-check"><strong>Checkpoint.</strong> ' + md(ex.checkpoint) + '</div>'];
  foot.push('<p><strong>Review.</strong> Answer on paper first; the answers are in Appendix A.</p><ol>');
  (ex.review || []).forEach(r => foot.push('<li>' + md(r.q) + '<details class="lab-ans"><summary>Answer</summary>' + md(r.a) + '</details></li>'));
  foot.push('</ol>');
  if (ex.undo && ex.undo.length) foot.push('<p><strong>Put it back.</strong> Your tree must be clean again: ' + ex.undo.map(c => '<code>' + esc(c) + '</code>').join(', ') + '. Then <code>git status --short</code> prints nothing.</p>');
  foot.push('</div>');
  L.push(...foot, '');
  void u; return L;
}
function render(J, book) {
  J_cur = J; Object.assign(BOOK, book || {});
  const T = fs.readFileSync(BOOK.template, 'utf8'), M = J.meta;
  const unitMin = u => J.exercises.filter(e => e.unit === u.id).reduce((a, e) => a + e.minutes, 0), total = J.units.reduce((a, u) => a + unitMin(u), 0);
  const U = word('unit'), timed = J.exercises.every(e => e.minutes != null), sizeU = u => timed ? hm(unitMin(u)) : J.exercises.filter(e => e.unit === u.id).reduce((a, e) => a + e.steps.length, 0) + ' steps';
  const hm = m => m >= 90 ? (Math.round(m / 6) / 10) + ' hours' : m + ' minutes';
  const toc = ['- [About this course](#about)', '- [The films of this course](#films)', '- [How to read this book](#how-to-read)', '- [Progress sheet](#progress)'];
  J.units.forEach(u => { toc.push('- [' + U + ' ' + u.id + '. ' + u.title + '](#u' + u.id + ')'); J.exercises.filter(e => e.unit === u.id).forEach(e => toc.push('    - [Exercise ' + e.id + ' — ' + e.title + '](#ex-' + e.id.replace(/\./g, '-') + ')')); if (u.mistakes) toc.push('    - [' + U + ' ' + u.id + ' summary](#u' + u.id + '-summary)'); });
  for (const m of T.matchAll(/^## (Appendix .+?) \{#(appx-\w+)\}$/gm)) toc.push('- [' + m[1] + '](#' + m[2] + ')');
  const path_ = ['| ' + U + ' | ' + word('start') + ' | ' + word('finish') + ' | ' + word('size') + ' | Then go to |', '|---|---|---|---|---|'].concat(J.units.map(u => '| ' + u.id + '. ' + u.title + ' | ' + u.start_able + ' | ' + u.finish_able + ' | ' + sizeU(u) + ' | ' + u.then + ' |'));
  const sheet = ['| ' + U + ' | Exercise | ' + word('size') + ' | Done ☐ | Date | Without the answer key ☐ |', '|---|---|---|---|---|---|'].concat(J.exercises.map(e => '| ' + e.unit + ' | ' + e.id + ' ' + e.title + ' | ' + sizeOf(e) + ' | ☐ | | ☐ |'));
  const inBook = f => [...f.shows_units.map(u => U.toLowerCase() + ' ' + u), ...f.shows.map(e => 'exercise [' + e + '](#ex-' + e.replace(/\./g, '-') + ')'), ...(f.used_in ? [f.used_in] : [])].join('; ');   // where the film helps: the units and exercises of this book, and the case study step that stands on it
  const films = ['| Film | Title | What it shows | Length | Used in |', '|---|---|---|---|---|'].concat(FILMS().map(f => '| ' + f.kind + ' ' + f.id + ' | ' + (f.address ? '[' + f.title + '](' + f.address + ')' : f.title) + ' | ' + f.topic + ' | ' + f.length + ' | ' + inBook(f) + ' |'));
  const units = [];
  for (const u of J.units) {
    units.push('## ' + U + ' ' + u.id + '. ' + u.title + ' {#u' + u.id + '}', '');
    units.push('<p class="lab-strip"><strong>' + word('size') + '</strong> ' + sizeU(u) + ' · <strong>' + word('need') + '</strong> ' + md(u.needs.join(', ')) + '</p>', '', ...[watch('shows_units', u.id)].filter(Boolean), '');
    units.push('**After this ' + U.toLowerCase() + ' you can:**', '', ...u.objectives.map(o => '- ' + o), '', '**Where this sits on the path.** ' + u.path_note, '');
    for (const e of J.exercises.filter(x => x.unit === u.id)) units.push(...exercisePage(e, J));
    if (u.mistakes) units.push('### ' + U + ' ' + u.id + ' summary {#u' + u.id + '-summary}', '', '**What you can now do.**', '', ...u.did.map(o => '- ' + o), '', '**Three mistakes people make.**', '', ...u.mistakes.map((m, i) => (i + 1) + '. ' + m), '');
  }
  const ak = ['| Exercise | Review question | Answer |', '|---|---|---|'];
  J.exercises.forEach(e => (e.review || []).forEach(r => ak.push('| ' + e.id + ' | ' + r.q.replace(/\|/g, '\\|') + ' | ' + r.a.replace(/\|/g, '\\|') + ' |')));
  const mv = ['| Exercise | Step | ' + word('value') + ' |', '|---|---|---|'];
  J.exercises.forEach(e => e.steps.forEach((st, i) => checksOf(st).forEach(c => {
    if (c.kind === 'none') return;
    const v = c.kind === 'log' ? c.label + ': ' + c.value : c.kind === 'rows' || c.kind === 'count' ? (c.tolerance ? 'about ' : '') + c.value + (c.kind === 'rows' ? ' rows' : '') : c.kind === 'last_row' ? 'last row: ' + c.value.join(' · ') : c.kind === 'exit' ? 'exit code ' + c.value : 'the output holds: ' + [].concat(c.value).join(' · ');
    mv.push('| ' + e.id + ' | ' + (i + 1) + ' | ' + v.replace(/\|/g, '\\|') + ' |'); })));
  const appxA = [...ak, '', word('values'), '', ...mv];
  const ap = J.appendix || {}, appxB = ap.text ? [ap.text] : ['**`cf help`**', '', '<pre class="lab-ref">' + esc(ap.help || '') + '</pre>', '', '**`cf q @`**', '', '<pre class="lab-ref">' + esc(ap.saved || '') + '</pre>'];
  const tr = []; J.exercises.forEach(e => (e.trouble || []).forEach(t => tr.push([t.symptom, t.cause, t.fix, e.id]))); tr.sort((a, b) => (a[0] < b[0] ? -1 : a[0] > b[0] ? 1 : 0));
  const appxC = ['| You see | Why | Do this | Exercise |', '|---|---|---|---|'].concat(tr.map(t => '| ' + t.map(x => String(x).replace(/\|/g, '\\|')).join(' | ') + ' |'));
  const [exId, exAt] = M.example || ['1.1', 1], ex1 = J.exercises.find(e => e.id === exId), exStep = ex1 ? ['<table class="lab-steps"><tbody>', stepRow(ex1, ex1.steps[exAt], exAt, true), '</tbody></table>'].join('\n') : '';
  const revs = (M.revisions || []).map(r => '| ' + r[0] + ' | ' + r[1] + ' |').join('\n');
  const out = T.replace('{{REVISION}}', M.revision).replace('{{COMMIT}}', M.commit || 'not yet measured').replace('{{DATE}}', M.date || '').replace('{{REVISIONS}}', revs).replace('{{TOC}}', toc.join('\n'))
    .replace('{{TOTAL_TIME}}', hm(total)).replace('{{UNIT_TIMES}}', J.units.map(u => 'unit ' + u.id + ' ' + hm(unitMin(u))).join(', ')).replace('{{LEARNING_PATH}}', path_.join('\n'))
    .replace('{{EXAMPLE_STEP}}', exStep).replace('{{PLAYLIST}}', (p => p && p.address ? 'All the tutorials that are out are in one playlist: [' + p.title + '](' + p.address + ').' : '')(FILMROWS().playlist)).replace('{{FILMS}}', films.join('\n')).replace('{{SHEET}}', sheet.join('\n')).replace('{{UNITS}}', units.join('\n')).replace('{{APPX_A}}', appxA.join('\n')).replace('{{APPX_B}}', appxB.join('\n')).replace('{{APPX_C}}', appxC.join('\n'));
  return out.replace(/\n{3,}/g, '\n\n').replace(/\s+$/, '') + '\n';
}

// ---- the json file (one exercise per line so a change reads as a diff) -----------------------------------------------------------------------------------
function serialise(J) {
  return '{\n"meta": ' + JSON.stringify(J.meta) + ',\n"units": [\n' + J.units.map(u => ' ' + JSON.stringify(u)).join(',\n') + '\n],\n"exercises": [\n' +
    J.exercises.map(e => ' {' + Object.keys(e).filter(k => k !== 'steps').map(k => JSON.stringify(k) + ':' + JSON.stringify(e[k])).join(',') + ',\n  "steps": [\n' + e.steps.map(s => '   ' + JSON.stringify(s)).join(',\n') + '\n  ]}').join(',\n') +
    '\n],\n"appendix": ' + JSON.stringify(J.appendix || {}) + '\n}\n';
}

// ---- main ------------------------------------------------------------------------------------------------------------------------------------------
async function main() {
  const argv = process.argv.slice(2), opt = n => { const i = argv.indexOf(n); return i >= 0 ? argv[i + 1] : null; }, WRITE = argv.includes('--write');
  const jsonFile = path.resolve(opt('--json') || path.join(HERE, 'exercises.json')), pageFile = path.resolve(opt('--page') || path.join(REPO, 'docs', 'JASADCourse.md'));
  const only = opt('--only') ? new Set(opt('--only').split(',')) : null, J = JSON.parse(fs.readFileSync(jsonFile, 'utf8')), WT = WRITE || argv.includes('--worktree');
  for (const k of ['pics', 'template', 'films']) if (opt('--' + k)) BOOK[k] = k === 'pics' ? opt('--pics') : path.resolve(opt('--' + k));
  if (argv.includes('--render')) { fs.writeFileSync(pageFile, render(J)); say('rendered ' + pageFile + ' from the rows (nothing was run)'); return; }
  const nSteps = J.exercises.reduce((a, e) => a + e.steps.length, 0), root = findRoot(opt('--root'));
  if (!root) { say('§JASAD_COURSE units=' + J.units.length + ' exercises=' + J.exercises.length + ' steps=' + nSteps + ' run=0 verdict=INCONCLUSIVE (no bim-ootb checkout: pass --root, or set BIM_OOTB_ROOT, or put it beside this repo)'); process.exit(2); }
  if (WRITE && dirty(root)) { say('§JASAD_COURSE refused: ' + root + ' has uncommitted changes to tracked files; the numbers on the page must be of a commit'); process.exit(1); }
  let dict = opt('--dict'), tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'jasad-course-')), wtDir = null;
  const need = e => (!only || only.has(e.id));
  if (J.exercises.some(e => need(e) && /^(dictionary|building:)/.test(e.needs || '')) && !dict) {
    dict = path.join(tmp, 'code_facts.db'); const gen = require(path.join(root, 'scripts', 'gen_code_dict.js')); await gen.writeDb(await gen.buildAll({ root }), dict);
    say('private dictionary: built from ' + (head(root) || 'the folder') + ' at a temporary path (the shared file is not touched)');
  }
  const saved = {}, lines = []; let run = 0, same = 0, drift = 0, notRun = 0, wtCtx = null;
  const getWt = () => {
    if (wtCtx) return wtCtx;
    wtDir = fs.mkdtempSync(path.join(os.tmpdir(), 'wt-jasad-gen-')); cp.execFileSync('git', ['-C', root, 'worktree', 'add', '--detach', wtDir, 'HEAD'], { stdio: ['ignore', 'ignore', 'pipe'] });
    const nm = path.join(root, 'node_modules'); if (fs.existsSync(nm)) fs.symlinkSync(fs.realpathSync(nm), path.join(wtDir, 'node_modules'));
    wtCtx = { root, cwd: wtDir, dict: path.join(tmp, 'wt_dict.db') }; return wtCtx;
  };
  try {
    for (const ex of J.exercises) {
      if (!need(ex)) continue;
      const nd = ex.needs || '';
      let ctx = null, why = null;
      if (nd === 'hand') why = 'by hand';
      else if (nd === 'vscode') why = argv.includes('--vsc') ? null : 'a VS Code exercise (vsc_shots.js makes its pictures)';
      else if (nd === 'worktree') { if (!WT) why = 'a change exercise: run with --worktree (or --write)'; else ctx = getWt(); }
      else if (nd.indexOf('building:') === 0) { const b = buildingsDir(root, nd.slice(9)); if (!b) why = 'no ' + nd.slice(9) + ' building file found (looked in <root>/buildings, $BUILDINGS_DIR, the main checkout)'; else ctx = { root, cwd: root, dict, buildings: b }; }
      else if (nd === 'dictionary') ctx = { root, cwd: root, dict };
      if (why || !ctx) { notRun++; lines.push('NOT RUN  ' + ex.id + '  (' + (why || 'no way to run it') + ')'); continue; }
      let last = null, exDrift = [];
      ex.steps.forEach((st, i) => {
        let r = null;
        if (st.type) { r = runCmd(st.type, ctx); last = { typed: st.type, r }; run++; } else if (last) r = last.r;
        if (last) saved[sid(ex, i)] = shownText(last.typed, last.r, ctx); else saved[sid(ex, i)] = '$ \n';
        if (!st.type) return;
        for (const c of checksOf(st)) {
          const j = judge(c, r, st, ctx), fills = ['rows', 'count', 'last_row', 'exit'].includes(c.kind);
          if (WRITE && fills && j.now != null) c.value = j.now;
          const ok = WRITE && fills ? j.now != null : j.same;
          if (!ok) exDrift.push('step ' + (i + 1) + ' ' + c.kind + ' (was ' + show(c.value === undefined ? '-' : c.value) + ', now ' + (j.now == null ? 'nothing matched' : show(j.now)) + ') exit=' + r.exit);
        }
      });
      if (exDrift.length) { drift++; lines.push('DRIFT    ' + ex.id + '  ' + exDrift.join('; ')); } else { same++; lines.push('SAME     ' + ex.id); }
    }
    if (WRITE && !only) {   // the reference appendix is the tool's own help, as it prints today
      const c = { root, cwd: root, dict }, h = runCmd('cf help', c), q = runCmd('cf q @', c);
      J.appendix = { help: h.out.replace(/\s+$/, ''), saved: q.out.replace(/\s+$/, '') };
    }
  } finally {
    if (wtDir) {
      try { fs.unlinkSync(path.join(wtDir, 'node_modules')); } catch (e) { /* none */ }
      try { cp.execFileSync('git', ['-C', root, 'worktree', 'remove', wtDir], { stdio: ['ignore', 'ignore', 'pipe'] }); } catch (e) { say('could not remove the scratch worktree ' + wtDir + ': ' + String(e.stderr || e.message).trim().slice(0, 200)); }
    }
  }
  lines.forEach(say);
  const verdict = run === 0 ? 'INCONCLUSIVE' : drift ? 'FAIL' : 'PASS';
  if (WRITE && verdict === 'PASS') {
    J.meta.commit = head(root); J.meta.date = new Date().toISOString().slice(0, 10);
    fs.mkdirSync(SHOTS, { recursive: true });
    for (const k of Object.keys(saved)) fs.writeFileSync(path.join(SHOTS, k + '.txt'), saved[k]);
    fs.writeFileSync(jsonFile, serialise(J)); fs.writeFileSync(pageFile, render(J));
    say('wrote ' + path.relative(process.cwd(), jsonFile) + ', ' + Object.keys(saved).length + ' saved outputs and ' + path.relative(process.cwd(), pageFile) + ' (measured on ' + J.meta.commit + ')');
    if (!argv.includes('--no-shots')) { const S = require(path.join(HERE, 'shots.js')); const r = await S.makeAll(J, { sid, tokens, refOf }); say(r.line); if (r.failed) verdictOverride = 'FAIL'; }
  }
  const pageNow = fs.existsSync(pageFile) ? fs.readFileSync(pageFile, 'utf8') : null;
  say('page: ' + (pageNow === render(JSON.parse(fs.readFileSync(jsonFile, 'utf8'))) ? 'matches the rows' : 'DOES NOT match the rows (run with --write)'));
  const final = verdictOverride || verdict;
  say('§JASAD_COURSE units=' + J.units.length + ' exercises=' + J.exercises.filter(need).length + ' steps=' + nSteps + ' run=' + run + ' same=' + same + ' drift=' + drift + ' not_run=' + notRun + ' verdict=' + final);
  fs.rmSync(tmp, { recursive: true, force: true });
  process.exit(final === 'PASS' ? 0 : final === 'FAIL' ? 1 : 2);
}
let verdictOverride = null;
if (require.main === module) main().catch(e => { say('§JASAD_COURSE error: ' + (e && e.stack || e)); process.exit(1); });
module.exports = { refOf, render, serialise, checksOf, findRoot, buildingsDir, expand, sid, tokens, CF, SHOTS, IMG, DICT_SHOWN, isVsc };
