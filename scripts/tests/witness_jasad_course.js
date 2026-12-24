#!/usr/bin/env node
// SPDX-License-Identifier: MIT
//
// # ⚠ DO NOT REMOVE — WITNESS W-JASAD-COURSE (bim-compiler prompts/JASAD_ROADMAP.md section H: H1 + H3 claim C6 + H6 claims B1-B9). Read the log after every run: an exit code is not evidence.
// Verdict lines: §JASAD_COURSE_W … and §JASAD_BOOK_W … each verdict=PASS|FAIL|INCONCLUSIVE; the command's exit code follows the worse of the two.
// ISSUE THIS PROVES OR DISPROVES: "the course book says something the tool no longer says" (a count moved, a function was renamed, an answer was hand-typed), "a step has no picture, a picture
//   is blank, the picture is not beside its step, a note sits inside the step", "an answer is printed next to its question", "a change exercise leaves the learner's tree dirty", and
//   "the printed PDF splits a step row, shares a page between exercises, or holds more than four steps on a page".
// PROVES: scripts/jasad_course/gen_course.js H1, scripts/jasad_course/shots.js H6, scripts/jasad_course/exercises.json, docs/JASADCourse.md
// INDEPENDENT SIDE: this file reads the BOOK as plain text (never the json for an answer: the json is read only for a row's tolerance), takes each command from the page's step, runs it with its OWN
//   runner against a private dictionary it builds itself, and compares with the value the page's Appendix A prints. The layout is measured on the BUILT page (a small mkdocs site, scripts/jasad_course/mini_site.js)
//   in headless Chrome; the print rules are scripts/guide/print_check.js (W-GUIDE-PRINT) on that built page.
// CLAIMS: C1 every runnable step's value on the page equals the run (within the row's tolerance) · C2 page_same: the committed page equals render(json) · C3 no machine path and no private name in the page,
//   the json or the saved outputs · C5 planted: a copy of the json with one wrong value is named DRIFT and fails (red), the untouched exercise is SAME · C6 changed_then_clean: each lesson-3 exercise is applied
//   in a scratch worktree this witness makes and removes (never --force): the commands run, the printed values are found, the tree hash equals the hash before; red: the same exercise with its undo steps left out is caught.
//   B1 pictured: every step has a picture file, not blank, at least 600 px wide · B2 on the built page at 1280 px the picture is right of its step, at 600 px below it · B3 every note is in the picture cell, none in the step
//   cell · B4 one action: no step has two typed texts or " then " in its sentence · B5 every exercise's first step names a window or folder · B6 every mark is in its saved output · B7 every review answer is in Appendix A and
//   not on the printed exercise page · B8 one learning-path row per unit, 3 to 5 objectives each · B9 the printed PDF passes W-GUIDE-PRINT, with the 4-rows rule.
//   B10 terminal_type_pt_min: a terminal picture's letters, on paper, are at least 7 pt tall (type px x printed picture width / picture pixel width, each picture; the printed width is measured in print media) ·
//   B11 empty_area_max: no VS Code picture has more than 70 % near-uniform area (16 px blocks whose luminance range is under 12).
//   RED CONTROLS: a step with its picture removed (B1) · a note moved into the step cell (B3) · a sentence joined with " then " (B4) · an exercise that shares a page (B9, PRINT_BREAK=h3) ·
//   a picture drawn at 160 columns (B10: must fall under 7 pt) · a blank picture with a faint watermark (B11: must exceed 70 %): each must FAIL.
// INCONCLUSIVE: no bim-ootb checkout (--root, $BIM_OOTB_ROOT, ../bim-ootb), fewer than 10 steps run, --skip-worktree or --skip-print (something was not judged).
// Command: nice -n 19 node scripts/tests/witness_jasad_course.js [--root <bim-ootb>] [--dict <file>] [--skip-worktree] [--skip-print]     (heavy: ~1 min the dictionary, ~4 min with C6 and the print)
'use strict';
const fs = require('fs'), path = require('path'), cp = require('child_process'), os = require('os'), crypto = require('crypto');
const REPO = path.join(__dirname, '..', '..'), PAGE = path.join(REPO, 'docs', 'JASADCourse.md'), JSONF = path.join(REPO, 'scripts', 'jasad_course', 'exercises.json'), GEN = path.join(REPO, 'scripts', 'jasad_course', 'gen_course.js');
const IMG = path.join(REPO, 'docs', 'img', 'jasad_course'), SAVED = path.join(REPO, 'scripts', 'jasad_course', 'out', 'shots');
const argv = process.argv.slice(2), opt = n => { const i = argv.indexOf(n); return i >= 0 ? argv[i + 1] : null; };
const say = s => process.stdout.write(s + '\n'), CF = 'node devtools/code-facts/code-facts.js';
const root = [opt('--root'), process.env.BIM_OOTB_ROOT, path.join(REPO, '..', 'bim-ootb')].filter(Boolean).map(p => path.resolve(p)).find(p => fs.existsSync(path.join(p, 'devtools', 'code-facts', 'code-facts.js')));

// ---- read the BOOK as plain text -----------------------------------------------------------------------------------------------------------------
const unesc = s => String(s).replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&amp;/g, '&');
const plain = s => unesc(String(s).replace(/`([^`]*)`/g, (m, x) => '`' + x.replace(/</g, '&lt;').replace(/>/g, '&gt;') + '`').replace(/<[^>]+>/g, '')).replace(/`/g, '').replace(/\*\*/g, '').replace(/\\\|/g, '|').replace(/\s+/g, ' ').trim();
function parseBook(text) {
  const parts = text.split(/^### Exercise (\d+\.\d+) — (.+?) \{#ex-[\d-]+\}$/m), ex = [];
  for (let i = 1; i < parts.length; i += 3) {
    const id = parts[i], title = parts[i + 1], body = parts[i + 2].split(/^## /m)[0].split(/^### /m)[0];
    const steps = [...body.matchAll(/<tr><td class="lab-step">(.*?)<\/td><td class="lab-pic">(.*?)<\/td><\/tr>/gs)].map(m => {
      const L = m[1], P = m[2], img = /<img src="([^"]+)" alt="([^"]*)"/.exec(P) || [];
      return { n: +(/lab-box">☐<\/span>(?:Step )?(\d+)\./.exec(L) || [])[1], do: plain((/<\/div><p>(.*?)<\/p>/s.exec(L) || [])[1] || ''), nTypes: (L.match(/<pre class="lab-type">/g) || []).length,
        type: unesc(((/<pre class="lab-type">(.*?)<\/pre>/s.exec(L)) || [])[1] || ''), expect: plain((/You should see:<\/strong> (.*?)<\/p>/s.exec(L) || [])[1] || ''), src: img[1] || '', alt: unesc(img[2] || ''),
        notesInStep: (L.match(/lab-note/g) || []).length, notesInPic: (P.match(/class="lab-note"/g) || []).length, id: ((img[1] || '').match(/([^/]+)\.png$/) || [])[1] || '' };
    });
    const review = [...body.matchAll(/<li>(.*?)<details class="lab-ans"><summary>Answer<\/summary>(.*?)<\/details><\/li>/gs)].map(m => ({ q: plain(m[1]), a: plain(m[2]) }));
    const undoM = /Put it back\.<\/strong> [^:]*: (.*?)\. Then/s.exec(body), undo = undoM ? [...undoM[1].matchAll(/<code>(.*?)<\/code>/g)].map(m => unesc(m[1])) : [];
    ex.push({ id, title, body, steps, review, undo, needs: plain((/You need<\/strong> (.*?) ·/.exec(body) || [])[1] || '') });
  }
  return ex;
}
/** Appendix A's measured values: { 'ex|step' -> [{ kind, value, about }] } */
function parseValues(text) {
  const at = text.indexOf('The values every step measured:'), out = {}; if (at < 0) return out;
  for (const l of text.slice(at).split('\n')) {
    const m = /^\| (\d+\.\d+) \| (\d+) \| (.*) \|$/.exec(l); if (!m) continue;
    const key = m[1] + '|' + m[2], v = m[3].replace(/\\\|/g, '|'); let c = null, x;
    if ((x = /^(about )?(\d+) rows?$/.exec(v))) c = { kind: 'rows', value: +x[2], about: !!x[1] };
    else if ((x = /^last row: (.*)$/.exec(v))) c = { kind: 'last_row', value: x[1].split(' · ') };
    else if ((x = /^exit code (\d+)$/.exec(v))) c = { kind: 'exit', value: +x[1] };
    else if ((x = /^the output holds: (.*)$/.exec(v))) c = { kind: 'contains', value: x[1].split(' · ') };
    else if ((x = /^(about )?(\d+)$/.exec(v))) c = { kind: 'count', value: +x[2], about: !!x[1] };
    if (c) (out[key] = out[key] || []).push(c);
  }
  return out;
}
// ---- this witness's own runner ---------------------------------------------------------------------------------------------------------------------
function buildingsDir(name) {
  const want = name + '_extracted.db', c = [path.join(root, 'buildings'), process.env.BUILDINGS_DIR];
  try { c.push(path.join(path.dirname(path.resolve(root, cp.execFileSync('git', ['-C', root, 'rev-parse', '--git-common-dir'], { encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'] }).trim())), 'buildings')); } catch (e) { /* no git */ }
  return c.filter(Boolean).find(d => { try { return fs.statSync(path.join(d, want)).size > 4096; } catch (e) { return false; } }) || null;
}
/** Run a typed command in `cwd`: `cf` becomes node …; the private dictionary is put in; the checks that look at origin/main look at HEAD (a learner's fresh worktree has HEAD = origin/main; the scratch worktree is detached at the root's HEAD). */
function run(cmd, cwd, dict, extra, bdir) {
  let c = cmd.replace(/^cf(?=\s)/, CF);
  const verb = (/^node devtools\/code-facts\/code-facts\.js (\S+)/.exec(c) || [])[1];
  // `q` reads the private dictionary from CODE_FACTS_DICT (runCmd sets it): with --db the questions that also ask the Application Dictionary (1.10) are refused by the tool
  if (verb === 'dict' && !/--out\b/.test(c)) c += " --out '" + dict + "'";
  if (verb === 'check' && !/ HEAD\b/.test(c)) c += ' HEAD';
  if (verb === 'impact' && /--changed/.test(c) && !/--base\b/.test(c)) c += ' --base HEAD';
  if (bdir) c = c.replace(/<main-checkout>\/buildings/g, bdir);
  const r = cp.spawnSync('bash', ['-c', c + (extra || '')], { cwd, encoding: 'utf8', maxBuffer: 1 << 28, env: Object.assign({}, process.env, { CODE_FACTS_DICT: dict }) });
  return { out: r.stdout || '', err: r.stderr || '', exit: r.status == null ? 1 : r.status };
}
const lastRows = out => { const m = [...out.matchAll(/^(\d+) row\(s\)/gm)]; return m.length ? +m[m.length - 1][1] : null; };
const inOrder = (hay, ws) => { let at = 0; for (const w of ws) { const i = hay.indexOf(w, at); if (i < 0) return false; at = i + w.length; } return ws.length > 0; };
/** Does one run satisfy one measured value of the page? -> '' or why not */
function holds(c, r, cmd, cwd, dict, bdir, tol) {
  const all = r.out + r.err;
  if (c.kind === 'rows') { const n = lastRows(r.out); return n != null && Math.abs(n - c.value) <= (c.about ? tol : 0) ? '' : `rows page=${c.value} run=${n} tol=${c.about ? tol : 0}`; }
  if (c.kind === 'count') { const n = (/^\s*(\d+)\s*$/m.exec(r.out) || [])[1]; return n != null && Math.abs(+n - c.value) <= (c.about ? tol : 0) ? '' : `count page=${c.value} run=${n}`; }
  if (c.kind === 'last_row') { const j = run(cmd, cwd, dict, ' --json', bdir); let rows = null; try { rows = JSON.parse(j.out); } catch (e) { /* not json */ }
    const last = Array.isArray(rows) && rows.length ? Object.values(rows[rows.length - 1]).map(String) : []; return c.value.every(w => last.includes(w)) ? '' : `last_row page=${c.value.join('|')} run=${last.join('|')}`; }
  if (c.kind === 'contains') return inOrder(all, c.value) ? '' : 'output lacks ' + c.value.join(' ');
  if (c.kind === 'exit') return r.exit === c.value ? '' : `exit page=${c.value} run=${r.exit}`;
  return 'unreadable value';
}
const pngWidth = f => { const b = fs.readFileSync(f); return b.readUInt32BE(16); };
function puppeteer() { try { return require('puppeteer'); } catch (e) { return require(path.join(process.env.HOME || '', 'bim-compiler', 'node_modules', 'puppeteer')); } }

(async () => {
  const log = s => say(s);
  const J = JSON.parse(fs.readFileSync(JSONF, 'utf8')), pageText = fs.readFileSync(PAGE, 'utf8'), gen = require(GEN), book = parseBook(pageText), values = parseValues(pageText);
  const tolOf = (id, n, kind) => { const e = J.exercises.find(x => x.id === id), st = e && e.steps[n - 1], c = st ? gen.checksOf(st).find(x => x.kind === kind) : null; return c ? c.tolerance || 0 : 0; };
  const incW = [], incB = [], nSteps = book.reduce((a, e) => a + e.steps.length, 0);
  if (!root) { log('§JASAD_COURSE_W exercises=' + book.length + ' run=0 verdict=INCONCLUSIVE (no bim-ootb checkout: --root, $BIM_OOTB_ROOT, or ../bim-ootb)'); log('§JASAD_BOOK_W verdict=INCONCLUSIVE (no checkout)'); process.exit(2); }
  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'jasad-wit-'));
  let dict = opt('--dict'); if (!dict) { dict = path.join(tmp, 'code_facts.db'); const g = require(path.join(root, 'scripts', 'gen_code_dict.js')); await g.writeDb(await g.buildAll({ root }), dict); }

  // ============ C1: every runnable step, the command taken from the PAGE, the value from Appendix A ============
  let ran = 0, matched = 0, notRun = 0, valuesJudged = 0; const wrong = [];
  for (const e of book) {
    const runnable = /^the dictionary built/.test(e.needs) && !/worktree/.test(e.needs) && !/VS Code/.test(e.needs) && !/paper/.test(e.needs);
    if (!runnable) { notRun += e.steps.filter(s => s.type).length; continue; }
    const bm = /the (\w+) building file/.exec(e.needs); let bdir = null; if (bm) { bdir = buildingsDir(bm[1]); if (!bdir) { notRun += e.steps.filter(s => s.type).length; log('  §JASAD_COURSE_NOTRUN ' + e.id + ' no ' + bm[1] + ' building file found'); continue; } }
    for (const s of e.steps) {
      if (!s.type) continue;
      const r = run(s.type, root, dict, '', bdir); ran++; let why = '';
      for (const c of values[e.id + '|' + s.n] || []) { valuesJudged++; const w = holds(c, r, s.type, root, dict, bdir, tolOf(e.id, s.n, c.kind)); if (w) why += ' ' + w + ';'; }
      if (why.trim()) { wrong.push(e.id + '.' + s.n); log('  §JASAD_COURSE_WRONG ' + e.id + ' step ' + s.n + ' (' + s.type.slice(0, 50) + ')' + why); } else matched++;
    }
  }
  log(`  §JASAD_COURSE_C1 steps_run=${ran} matched=${matched} values_judged=${valuesJudged} wrong=[${wrong.join(',')}]`);

  // ============ C2 C3 ============
  const pageSame = gen.render(J) === pageText;
  const BAD = /\/home\/|\/Users\/|~\/bim-ootb|~\/bim-compiler|jelapang/gi;
  const savedTxt = fs.existsSync(SAVED) ? fs.readdirSync(SAVED).filter(f => f.endsWith('.txt')).map(f => fs.readFileSync(path.join(SAVED, f), 'utf8')) : [];
  const badHits = [pageText, fs.readFileSync(JSONF, 'utf8')].concat(savedTxt).map(t => t.match(BAD) || []).flat();

  // ============ C5: a planted wrong value in a copy of the json ============
  let planted = false, control = false, plantedId = '';
  { const pickEx = J.exercises.find(e => e.needs === 'dictionary' && e.steps.some(s => gen.checksOf(s).some(c => c.kind === 'rows')));
    if (pickEx) {
      const copy = JSON.parse(JSON.stringify(J)), cEx = copy.exercises.find(e => e.id === pickEx.id), st = cEx.steps.find(s => gen.checksOf(s).some(c => c.kind === 'rows')); gen.checksOf(st).find(c => c.kind === 'rows').value += 1000;
      const cj = path.join(tmp, 'planted.json'); fs.writeFileSync(cj, JSON.stringify(copy));
      const go = j => cp.spawnSync(process.execPath, [GEN, '--root', root, '--dict', dict, '--json', j, '--page', path.join(tmp, 'planted.md'), '--only', pickEx.id], { encoding: 'utf8' });
      const bad = go(cj), good = go(JSONF); plantedId = pickEx.id;
      planted = new RegExp('^DRIFT\\s+' + pickEx.id + '\\b', 'm').test(bad.stdout) && /verdict=FAIL/.test(bad.stdout) && bad.status === 1;
      control = new RegExp('^SAME\\s+' + pickEx.id + '\\b', 'm').test(good.stdout) && /verdict=PASS/.test(good.stdout) && good.status === 0;
    } }
  log(`  §JASAD_COURSE_C5 planted=${planted ? 'Y' : 'N'} (exercise ${plantedId}) control_same=${control ? 'Y' : 'N'}`);

  // ============ C6: the lesson-3 exercises in a scratch worktree ============
  const wrows = book.filter(e => /worktree/.test(e.needs));
  let cleanN = 0, redW = false, wtRemoved = 'n/a'; const wrongW = [], skippedW = argv.includes('--skip-worktree');
  if (skippedW) incW.push('--skip-worktree: C6 was not judged');
  else if (!wrows.length) incW.push('the book has no worktree exercises');
  else {
    const nm = path.join(root, 'node_modules'), wt = fs.mkdtempSync(path.join(os.tmpdir(), 'wt-jasad-course-')), wdict = path.join(tmp, 'wt_dict.db');
    const git = (...a) => cp.execFileSync('git', ['-C', wt, ...a], { encoding: 'utf8', maxBuffer: 1 << 28 });
    const hash = () => crypto.createHash('sha256').update(git('status', '--porcelain=v1', '--untracked-files=all') + '\n--\n' + git('diff', 'HEAD')).digest('hex');
    try {
      cp.execFileSync('git', ['-C', root, 'worktree', 'add', '--detach', wt, 'HEAD'], { stdio: ['ignore', 'ignore', 'pipe'] });
      if (fs.existsSync(nm)) fs.symlinkSync(fs.realpathSync(nm), path.join(wt, 'node_modules'));
      const base = hash();
      const apply = (e, skipUndo) => {
        const probs = [];
        for (const s of e.steps) {
          if (!s.type) continue;
          if (skipUndo && e.undo.includes(s.type)) continue;
          const r = run(s.type, wt, wdict);
          for (const c of values[e.id + '|' + s.n] || []) { const w = holds(c, r, s.type, wt, wdict, null, tolOf(e.id, s.n, c.kind)); if (w) probs.push('step ' + s.n + ': ' + w); }
        }
        return probs;
      };
      for (const e of wrows) {
        const probs = apply(e, false), after = hash(), clean = after === base && git('status', '--short').trim() === '';
        if (!probs.length && clean) cleanN++; else { wrongW.push(e.id); log('  §JASAD_COURSE_WRONG ' + e.id + ' ' + probs.join(' | ') + (clean ? '' : ' | tree not clean afterwards')); try { git('checkout', '--', '.'); git('clean', '-fdq', '--', 'viewer', 'erp'); } catch (er) { /* best effort */ } }
        log('  §JASAD_COURSE_C6_ROW ' + e.id + ' steps=' + e.steps.filter(s => s.type).length + ' problems=' + probs.length + ' tree_clean=' + (clean ? 'Y' : 'N'));
      }
      const cheap = wrows.find(e => e.id === '3.3') || wrows[0], b2 = hash(); apply(cheap, true); redW = hash() !== b2;
      log('  §JASAD_COURSE_C6_RED exercise=' + cheap.id + ' undo_left_out_detected=' + (redW ? 'Y' : 'N'));
      try { git('checkout', '--', '.'); git('clean', '-fdq', '--', 'viewer', 'erp'); } catch (er) { /* best effort */ }
    } catch (er) { incW.push('C6 could not run: ' + String(er.stderr || er.message).trim().slice(0, 200)); }
    finally {
      try { fs.unlinkSync(path.join(wt, 'node_modules')); } catch (er) { /* none */ }
      try { cp.execFileSync('git', ['-C', root, 'worktree', 'remove', wt], { stdio: ['ignore', 'ignore', 'pipe'] }); } catch (er) { log('  §JASAD_COURSE_WT could not remove ' + wt + ': ' + String(er.stderr || er.message).trim().slice(0, 160)); }
      wtRemoved = fs.existsSync(wt) ? 'N' : 'Y';
    }
  }

  // ============ the BOOK: B1 B4 B5 B6 B7 B8 from the text; B2 B3 from the built page; B9 from the PDF ============
  const steps = book.flatMap(e => e.steps.map(s => Object.assign({ ex: e.id }, s)));
  const b1 = list => list.filter(s => { const f = path.join(IMG, s.id + '.png'); return !s.id || !fs.existsSync(f) || pngWidth(f) < 600; }).map(s => s.ex + '.' + s.n);
  const b4 = list => list.filter(s => s.nTypes > 1 || /\bthen\b/i.test(s.do) || /\n/.test(s.type)).map(s => s.ex + '.' + s.n);
  const missing = b1(steps), twoActions = b4(steps);
  const firstBad = book.filter(e => !e.steps.length || !/terminal|window|folder|VS Code|editor/i.test(e.steps[0].do)).map(e => e.id);
  const marksBad = []; let marksN = 0;
  for (const s of steps) { const m = /, boxed: (.*)$/.exec(s.alt); if (!m) continue; marksN++; const f = path.join(SAVED, s.id + '.txt'), t = fs.existsSync(f) ? fs.readFileSync(f, 'utf8').split('\n').slice(0) .join('\n') : ''; if (!t.includes(m[1])) marksBad.push(s.ex + '.' + s.n + ' "' + m[1] + '"'); }
  const appendixA = pageText.slice(pageText.indexOf('## Appendix A'), pageText.indexOf('## Appendix B')), appxPlain = plain(appendixA);
  const ansBad = []; let ansN = 0;
  for (const e of book) for (const r of e.review) { ansN++; const inAppx = appxPlain.includes(r.a), outsideDetails = plain(e.body.replace(/<details class="lab-ans">.*?<\/details>/gs, '')); if (!inAppx) ansBad.push(e.id + ' not in Appendix A: ' + r.a.slice(0, 40)); if (outsideDetails.includes(r.a)) ansBad.push(e.id + ' answer printed outside its collapsed block'); }
  const printHidden = /details\.lab-ans \{ display: none; \}/.test(pageText);
  const pathSec = pageText.slice(pageText.indexOf('**The learning path.**'), pageText.indexOf('**The method.**')), pathRows = pathSec.split('\n').filter(l => /^\| \d+\. /.test(l)).length;
  const unitSecs = pageText.split(/^## Unit (\d+)\. /m), objBad = []; let units = 0;
  for (let i = 1; i < unitSecs.length; i += 2) { units++; const o = (/\*\*After this unit you can:\*\*\n\n((?:- .*\n)+)/.exec(unitSecs[i + 1]) || [])[1]; const n = o ? o.trim().split('\n').length : 0; if (n < 3 || n > 5) objBad.push('unit ' + unitSecs[i] + ': ' + n); }
  // red controls on the text claims
  const redB1 = b1(steps.map((s, i) => i === 0 ? Object.assign({}, s, { id: 'no_such_picture' }) : s)).length === missing.length + 1;
  const redB4 = b4(steps.map((s, i) => i === 0 ? Object.assign({}, s, { do: s.do + ' then press Enter' }) : s)).length === twoActions.length + 1;

  // the built page, measured in headless Chrome
  let b2 = null, b3 = null, redB3 = false, printedPx = [], emptyMax = -1, redEmpty = false;
  const mini = require(path.join(REPO, 'scripts', 'jasad_course', 'mini_site.js')); let site = null;
  try { site = mini.build(path.join(tmp, 'mini')); } catch (er) { incB.push('the built page could not be made: ' + er.message.slice(0, 160)); }
  if (site) {
    const pup = puppeteer(), br = await pup.launch({ headless: 'new', args: ['--no-sandbox'] });
    try {
      const url = 'file://' + path.join(site, 'JASADCourse', 'index.html'), pg = await br.newPage();
      const measure = () => pg.evaluate(() => { const rows = [...document.querySelectorAll('table.lab-steps tr')], out = { rows: rows.length, bad: [], noteBad: 0, noteN: 0 };
        rows.forEach((r, i) => { const s = r.querySelector('td.lab-step'), im = r.querySelector('td.lab-pic img'); if (!s || !im) { out.bad.push(i); return; } const a = s.getBoundingClientRect(), b = im.getBoundingClientRect(); out.bad.push(null); out['r' + i] = [Math.round(a.right), Math.round(b.left), Math.round(a.bottom), Math.round(b.top)]; });
        document.querySelectorAll('table.lab-steps .lab-note').forEach(n => { out.noteN++; const td = n.closest('td'); if (!td || !td.classList.contains('lab-pic')) out.noteBad++; });
        return out; });
      await pg.setViewport({ width: 1280, height: 900 }); await pg.goto(url, { waitUntil: 'networkidle0', timeout: 120000 }); await pg.emulateMediaType('screen');
      const wide = await pg.evaluate(() => [...document.querySelectorAll('table.lab-steps tr')].map(r => { const s = r.querySelector('td.lab-step'), im = r.querySelector('td.lab-pic img'); return !!s && !!im && im.getBoundingClientRect().left >= s.getBoundingClientRect().right - 1; }));
      const m1 = await measure();
      await pg.setViewport({ width: 600, height: 900 }); await new Promise(r => setTimeout(r, 400));
      const narrow = await pg.evaluate(() => [...document.querySelectorAll('table.lab-steps tr')].map(r => { const s = r.querySelector('td.lab-step'), im = r.querySelector('td.lab-pic img'); return !!s && !!im && im.getBoundingClientRect().top >= s.getBoundingClientRect().bottom - 1; }));
      b2 = { rows: wide.length, right: wide.filter(Boolean).length, below: narrow.filter(Boolean).length };
      b3 = { notes: m1.noteN, bad: m1.noteBad };
      // the type size ON PAPER: each terminal picture's printed width (print media, the 186 mm text width = 703 px), its pixel width, its type size in px (shots.js FONT)
      await pg.emulateMediaType('print'); await pg.setViewport({ width: 703, height: 900 }); await new Promise(r => setTimeout(r, 300));
      printedPx = await pg.evaluate(() => [...document.querySelectorAll('table.lab-steps img')].map(im => [im.getAttribute('src').split('/').pop(), im.getBoundingClientRect().width]));
      await pg.emulateMediaType('screen');
      // red: a note moved into the step cell must be caught by the same measurement
      await pg.setViewport({ width: 1280, height: 900 });
      await pg.evaluate(() => { const n = document.querySelector('table.lab-steps .lab-note'), s = n && n.closest('tr').querySelector('td.lab-step'); if (n && s) s.appendChild(n); });
      const m2 = await measure(); redB3 = m2.noteBad === m1.noteBad + 1;
      // blank pictures: the standard deviation of each picture's luminance
      const files = steps.map(s => path.join(IMG, s.id + '.png')).filter(f => fs.existsSync(f)), blank = [];
      const EMPTY = 'function emptyShare(c) { const x = c.getContext("2d"), d = x.getImageData(0, 0, c.width, c.height).data; let e = 0, n = 0; for (let by = 0; by + 16 <= c.height; by += 16) for (let bx = 0; bx + 16 <= c.width; bx += 16) { let lo = 255, hi = 0; for (let y = by; y < by + 16; y++) for (let xx = bx; xx < bx + 16; xx++) { const i = (y * c.width + xx) * 4, l = 0.3 * d[i] + 0.59 * d[i + 1] + 0.11 * d[i + 2]; if (l < lo) lo = l; if (l > hi) hi = l; } n++; if (hi - lo < 12) e++; } return n ? e / n : 0; }';
      const vscList = steps.filter(s => /VS Code/.test((book.find(e => e.id === s.ex) || {}).needs || '')).map(s => path.join(IMG, s.id + '.png')).filter(f => fs.existsSync(f));
      const em = await pg.evaluate(async (list, src) => { eval(src); const out = []; for (const b64 of list) { const im = new Image(); im.src = 'data:image/png;base64,' + b64; await im.decode(); const c = document.createElement('canvas'); c.width = im.width; c.height = im.height; c.getContext('2d').drawImage(im, 0, 0); out.push(emptyShare(c)); }
        const w = document.createElement('canvas'); w.width = 804; w.height = 400; const wx = w.getContext('2d'); wx.fillStyle = '#fff'; wx.fillRect(0, 0, 804, 400); wx.fillStyle = '#f3f3f3'; wx.fillRect(300, 150, 200, 100); return { shares: out, planted: emptyShare(w) }; }, vscList.map(f => fs.readFileSync(f).toString('base64')), EMPTY);
      emptyMax = em.shares.length ? Math.max(...em.shares) : -1; redEmpty = em.planted > 0.7;
      const sds = await pg.evaluate(async list => { const out = []; for (const [name, b64] of list) { const im = new Image(); im.src = 'data:image/png;base64,' + b64; await im.decode(); const c = document.createElement('canvas'); c.width = im.width; c.height = im.height; const x = c.getContext('2d'); x.drawImage(im, 0, 0);
        const d = x.getImageData(0, 0, c.width, c.height).data; let s = 0, q = 0, n = 0; for (let i = 0; i < d.length; i += 4) { const y = 0.3 * d[i] + 0.59 * d[i + 1] + 0.11 * d[i + 2]; s += y; q += y * y; n++; } const mu = s / n; out.push([name, Math.sqrt(Math.max(0, q / n - mu * mu))]); } return out; }, files.map(f => [path.basename(f), fs.readFileSync(f).toString('base64')]));
      sds.forEach(([n, sd]) => { if (sd < 4) blank.push(n); }); b3.blank = blank; b3.pictures = files.length;
    } finally { await br.close(); }
  }
  // B9: the printed PDF
  let printOk = null, printLine = '', redPrint = false, p13 = false;
  if (argv.includes('--skip-print')) incB.push('--skip-print: B9 was not judged');
  else if (site) {
    const pc = (env, out) => cp.spawnSync(process.execPath, [path.join(REPO, 'scripts', 'guide', 'print_check.js'), '--site', site, '--page', 'JASADCourse', '--out', path.join(tmp, out || 'book.pdf')], { encoding: 'utf8', env: Object.assign({}, process.env, env || {}), maxBuffer: 1 << 26 });
    const ok = pc({ PRINT_NO_NET: process.env.PRINT_NO_NET || '' }); const L = ok.stdout.split('\n').filter(l => /^§PRINT (P\d+b?|TOC|page)|^§PRINT_VERDICT/.test(l));
    printOk = /^§PRINT_VERDICT PASS/m.test(ok.stdout); p13 = /^§PRINT P13 .* PASS/m.test(ok.stdout); printLine = (ok.stdout.match(/^§PRINT_VERDICT.*$/m) || [''])[0]; L.filter(l => /FAIL/.test(l)).forEach(l => log('  ' + l.slice(0, 300)));
    const bad = pc({ PRINT_BREAK: 'h3', PRINT_NO_NET: '1' }, 'red_h3.pdf'); redPrint = /^§PRINT P2b .* FAIL/m.test(bad.stdout) && /^§PRINT_VERDICT FAIL/m.test(bad.stdout);
    try { fs.copyFileSync(path.join(tmp, 'book.pdf'), path.join(os.tmpdir(), 'JASADCourse.check.pdf')); } catch (er) { /* none */ }
  }
  fs.rmSync(tmp, { recursive: true, force: true });

  // ============ verdicts ============
  if (ran < 10) incW.push('only ' + ran + ' steps ran (needs at least 10)');
  const c6ok = skippedW ? null : wrows.length > 0 && cleanN === wrows.length && redW && wtRemoved === 'Y';
  const failW = ran > 0 && (matched !== ran || !pageSame || badHits.length || !planted || !control || c6ok === false);
  const verdictW = failW ? 'FAIL' : incW.length ? 'INCONCLUSIVE' : 'PASS';
  incW.forEach(x => log('  §JASAD_COURSE_INCONCLUSIVE ' + x)); badHits.slice(0, 4).forEach(x => log('  §JASAD_COURSE_PATH ' + x));
  log(`§JASAD_COURSE_W exercises=${book.length} run=${ran} matched=${matched}/${ran} not_run=${notRun} page_same=${pageSame ? 'Y' : 'N'} no_machine_path=${badHits.length ? 'N' : 'Y'} planted=${planted ? 'Y' : 'N'} red=${planted && control && (skippedW || redW) ? 'Y' : 'N'} changed_then_clean=${skippedW ? 'skipped' : cleanN + '/' + wrows.length} worktree_removed=${wtRemoved} verdict=${verdictW}`);

  const rightN = b2 ? b2.right : 0, noteOk = b3 && b3.bad === 0 && b3.notes > 0, blankN = b3 ? (b3.blank || []).length : -1;
  const SH = require(path.join(REPO, 'scripts', 'jasad_course', 'shots.js')), termIds = new Set(steps.filter(s => !/VS Code/.test((book.find(e => e.id === s.ex) || {}).needs || '')).map(s => s.id + '.png'));
  const ptOf = (printedPx_, w) => SH.FONT * (printedPx_ * 186 / 703) / w * 2.8346;   // letters of FONT px type, the picture w px wide printed printedPx_ px wide of 703
  const cellPx = (printedPx.find(x => termIds.has(x[0])) || [0, 0])[1];
  const pts = printedPx.filter(x => termIds.has(x[0]) && fs.existsSync(path.join(IMG, x[0]))).map(x => ptOf(x[1], pngWidth(path.join(IMG, x[0])))), ptMin = pts.length ? Math.min(...pts) : 0;
  const redPt = cellPx > 0 && ptOf(cellPx, 160 * SH.CHAR + SH.PAD + 2) < 7;   // a picture drawn at 160 columns, printed in the same cell, must fall under 7 pt
  const redOk = [redB1, redB3, redB4, redPrint, redPt, redEmpty].filter(Boolean).length;
  const failB = missing.length || twoActions.length || firstBad.length || marksBad.length || ansBad.length || !printHidden || pathRows !== units || objBad.length || !units || !b2 || b2.right !== b2.rows || b2.below !== b2.rows || !noteOk || blankN !== 0 ||
    (printOk === false) || (printOk && !p13) || ptMin < 7 || emptyMax < 0 || emptyMax > 0.7 || (!argv.includes('--skip-print') && redOk !== 6) || (argv.includes('--skip-print') && redOk < 5);
  const verdictB = failB ? 'FAIL' : incB.length ? 'INCONCLUSIVE' : 'PASS';
  missing.slice(0, 5).forEach(x => log('  §JASAD_BOOK_NOPICTURE ' + x)); twoActions.slice(0, 5).forEach(x => log('  §JASAD_BOOK_TWO_ACTIONS ' + x)); firstBad.forEach(x => log('  §JASAD_BOOK_FIRST_STEP ' + x)); marksBad.slice(0, 5).forEach(x => log('  §JASAD_BOOK_MARK ' + x)); ansBad.slice(0, 5).forEach(x => log('  §JASAD_BOOK_ANSWER ' + x)); objBad.forEach(x => log('  §JASAD_BOOK_OBJECTIVES ' + x));
  incB.forEach(x => log('  §JASAD_BOOK_INCONCLUSIVE ' + x));
  log(`§JASAD_BOOK_W units=${units} exercises=${book.length} steps=${nSteps} pictured=${nSteps - missing.length}/${nSteps} picture_right_of_step=${b2 ? b2.right + '/' + b2.rows : 'n/a'} stacked_below_at_600=${b2 ? b2.below + '/' + b2.rows : 'n/a'} notes_out_of_step=${b3 ? (b3.notes - b3.bad) + '/' + b3.notes : 'n/a'} one_action=${nSteps - twoActions.length}/${nSteps} first_step_places=${book.length - firstBad.length}/${book.length} blank_pictures=${blankN} marks_found=${marksN - marksBad.length}/${marksN} review_answers_in_appendix=${ansN - ansBad.length}/${ansN} path_rows=${pathRows}/${units} print=${printOk == null ? 'skipped' : printOk ? 'PASS' : 'FAIL'} four_rows_rule=${p13 ? 'Y' : printOk == null ? 'skipped' : 'N'} terminal_type_pt_min=${ptMin.toFixed(1)} empty_area_max=${Math.round(emptyMax * 100)}% red=${redOk}/6 verdict=${verdictB}`);
  void printLine; void rightN;
  const worst = [verdictW, verdictB].includes('FAIL') ? 'FAIL' : [verdictW, verdictB].includes('INCONCLUSIVE') ? 'INCONCLUSIVE' : 'PASS';
  process.exit(worst === 'PASS' ? 0 : worst === 'FAIL' ? 1 : 2);
})().catch(e => { say('§JASAD_COURSE_W verdict=FAIL error: ' + (e && e.stack || e)); process.exit(1); });
