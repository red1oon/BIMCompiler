#!/usr/bin/env node
// SPDX-License-Identifier: MIT
//
// # ⚠ DO NOT REMOVE — WITNESS W-ERP-GUIDE (bim-compiler prompts/ERP_COURSE.md section 3, the printed guide). Read the log after every run: an exit code is not evidence.
// ISSUE THIS PROVES OR DISPROVES: "the printed ERP guide gives an answer that the run did not give" (typed or changed by hand, or from an older run), "an exercise has no answer", "a step has no picture",
//   "a link leads nowhere", "the guide speaks of a lesson that is left out", "the printed PDF cuts a step".
// PROVES: scripts/jasad_course/erp_rows.js, scripts/jasad_course/erp/guide.json, docs/ERPCourse.md
// INDEPENDENT SIDE: it reads the PAGE as plain text and the saved logs (scripts/jasad_course/erp/logs/<nn>.log) with its own reader; it takes nothing from erp_rows.js but the page to compare in E7.
// CLAIMS: E1 every exercise has a question, each with an answer, the same beside the exercise and in Appendix A · E2 each value in an answer equals the value in the lesson's log · E3 each log passes, and is of today's text
//   (else INCONCLUSIVE for that lesson) · E4 every step's picture is there and is at least 600 points wide (a step without one: INCONCLUSIVE for that lesson) · E5 every link inside the page has its place, every picture its file ·
//   E6 nothing unfilled, no path of this machine, no refused word, no lesson that is left out · E7 the page is what the rows give · E8 the PDF passes W-GUIDE-PRINT (scripts/guide/print_check.js), its pages counted · E9 no checkpoint is cut: in the PDF each one stands on one page with the review questions under it (print_check.js does not look at it).
// RED CONTROLS: every answer in turn changed by one digit (E2 must see each) · an answer emptied (E1) · a picture's name changed (E4). For E9: --page with the template's .lab-foot rule taken out (three were cut so, 2027-01-02).
// RUN:   nice -n 19 node scripts/tests/witness_erp_guide.js [--page <file>] [--skip-print] [--pdf <file>]
'use strict';
const fs = require('fs'), path = require('path'), os = require('os'), cp = require('child_process'), crypto = require('crypto');
const REPO = path.join(__dirname, '..', '..'), argv = process.argv.slice(2), opt = n => { const i = argv.indexOf(n); return i >= 0 ? argv[i + 1] : null; };
const PAGE = path.resolve(opt('--page') || path.join(REPO, 'docs', 'ERPCourse.md')), DIR = path.join(REPO, 'scripts', 'film_factory', 'lessons', 'erp'), OWN = path.join(REPO, 'scripts', 'jasad_course', 'erp');
const say = s => process.stdout.write(s + '\n'), J = f => JSON.parse(fs.readFileSync(f, 'utf8')), G = J(path.join(OWN, 'guide.json')), text = fs.readFileSync(PAGE, 'utf8');
const plain = s => s.replace(/<[^>]+>/g, '').replace(/\*\*/g, '').replace(/&quot;/g, '"').replace(/&gt;/g, '>').replace(/&lt;/g, '<').replace(/&amp;/g, '&').replace(/\\\|/g, '|').replace(/\s+/g, ' ').trim();
const rows = fs.readdirSync(DIR).filter(f => /^\d+_/.test(f)).sort().map(f => ({ nn: f.slice(0, 2), L: J(path.join(DIR, f)) })), byUnit = id => rows.find(r => String(r.L.unit) === id);
const logOf = nn => { const f = path.join(OWN, 'logs', nn + '.log'); return fs.existsSync(f) ? fs.readFileSync(f, 'utf8') : ''; };
let judged = 0, fails = 0; const open = new Map(), ck = (id, ok, x) => { judged++; if (!ok) fails++; say('§ERP_GUIDE_W ' + id + '=' + (ok ? 'PASS' : 'FAIL') + ' ' + x); return ok; }, unsure = (nn, why) => open.set(nn, [...(open.get(nn) || []), why]);

// ---- the page, read as text ------------------------------------------------------------------------------------------------------------------------------
function book(t) {
  const parts = t.split(/^### Exercise (\d+) — .+ \{#ex-\d+\}$/m), ex = [], key = {};
  for (let i = 1; i < parts.length; i += 2) { const body = parts[i + 1].split(/^## /m)[0];
    ex.push({ id: parts[i], review: [...body.matchAll(/<li>(.*?)<details class="lab-ans"><summary>Answer<\/summary>(.*?)<\/details><\/li>/gs)].map(m => ({ q: plain(m[1]), a: plain(m[2]) })), steps: [...body.matchAll(/^<tr.*<td class="lab-step">.*$/gm)].map(m => (/<img src="([^"]+)"/.exec(m[0]) || [])[1] || null), check: plain((/Checkpoint\.<\/strong>(.*?)<\/div>/s.exec(body) || [])[1] || '') }); }
  const A = (t.split('{#appx-a}')[1] || '').split(/^## /m)[0].split('| What stood there |')[0];
  for (const m of A.matchAll(/^\| (\d+) \| (.*?) \| (.*?) \|$/gm)) (key[m[1]] = key[m[1]] || []).push({ q: plain(m[2]), a: plain(m[3]) });
  return { ex, key };
}
/** The value a lesson's log holds under a name its checks give ("as"); a lesson that goes on from another knows that one's names too. */
function value(row, name) {
  let v;
  row.L.steps.forEach((s, i) => [].concat(s.check || []).forEach(c => { const k = (c.as || []).indexOf(name); if (k < 0) return;
    const line = (logOf(row.nn).match(new RegExp('^§LESSON_STEP ' + (i + 1) + '=PASS .*$', 'm')) || [''])[0]; let at = line.indexOf((c.what || c.place) + ': '); if (at < 0) return; at += (c.what || c.place).length + 2;
    if (c.is === 'data') { const end = line.indexOf(']]', at); if (line.slice(at, at + 2) === '[[' && end > 0) v = JSON.parse(line.slice(at, end + 2))[0][k]; }
    else { const m = new RegExp(c.match).exec(line.slice(at)); if (m) v = m[k + 1]; } }));
  // a step's line is cut at 500 letters: a value lost there stands again where a later check that passed compared it by name ("=topay")
  if (v === undefined) row.L.steps.forEach((s, i) => [].concat(s.check || []).forEach(c => { const k = [].concat(c.equals === undefined ? [] : c.equals).indexOf('=' + name); if (c.is !== 'data' || k < 0 || v !== undefined) return;
    const line = (logOf(row.nn).match(new RegExp('^§LESSON_STEP ' + (i + 1) + '=PASS .*$', 'm')) || [''])[0], at = line.indexOf(c.what + ': [['), end = line.indexOf(']]', at); if (at >= 0 && end > 0) v = JSON.parse(line.slice(at + c.what.length + 2, end + 2))[0][k]; }));
  if (v === undefined && row.L.from) return value(rows.find(r => r.nn === row.L.from), name); return v;
}
/** What is wrong with the answers of a page: [] when each value in each answer is the log's. */
function wrong(b) {
  const bad = []; let values = 0;
  for (const e of b.ex) { const row = byUnit(e.id), ask = (row && G.ask[row.L.slug]) || [];
    (b.key[e.id] || []).forEach((r, i) => { const t = ask[i]; if (!t) { bad.push(e.id + ': no question of guide.json stands behind "' + r.q + '"'); return; }
      const names = [...t.a.matchAll(/\{(\w+)(?::(\d))?\}/g)], re = new RegExp('^' + plain(t.a).split(/\{\w+(?::\d)?\}/).map(x => x.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')).join('(.+?)') + '$'), m = re.exec(r.a);
      if (!m) { bad.push(e.id + ' answer ' + (i + 1) + ': its words are not those of guide.json'); return; }
      names.forEach((n, k) => { values++; const v = value(row, n[1]), want = v === undefined ? undefined : n[2] ? Number(v).toFixed(+n[2]) : String(v); if (m[k + 1] !== want) bad.push(e.id + ' answer ' + (i + 1) + ': the page says ' + m[k + 1] + ', the log says ' + want + ' (' + n[1] + ')'); }); }); }
  return { bad, values };
}
const unanswered = b => b.ex.filter(e => !e.review.length || e.review.length !== (b.key[e.id] || []).length || e.review.some((r, i) => !r.q || !r.a || r.a !== b.key[e.id][i].a || r.q !== b.key[e.id][i].q)).map(e => e.id);
const fileOf = src => path.join(REPO, 'docs', src.replace(/^\.\.\//, ''));
/** The width written in a JPEG's own header. */
const wide = f => { let d; try { d = fs.readFileSync(f); } catch (e) { return 0; } for (let i = 2; i < d.length - 9 && d[i] === 0xff;) { if (d[i + 1] >= 0xc0 && d[i + 1] <= 0xc2) return d.readUInt16BE(i + 7); i += 2 + d.readUInt16BE(i + 2); } return 0; };
const lost = b => b.ex.flatMap(e => e.steps.filter(s => s && wide(fileOf(s)) < 600).map(s => e.id + ' ' + s));

// ---- the claims --------------------------------------------------------------------------------------------------------------------------------------------
const b = book(text), inBook = b.ex.map(e => byUnit(e.id)), nAns = b.ex.reduce((a, e) => a + e.review.length, 0);
if (!b.ex.length || !nAns) { say('§ERP_GUIDE_W exercises=' + b.ex.length + ' answers=' + nAns + ' verdict=INCONCLUSIVE (nothing to judge)'); process.exit(2); }
const un = unanswered(b), noCheck = b.ex.filter(e => e.check.length < 10).map(e => e.id); ck('E1 every exercise has its answers', !un.length && !noCheck.length, 'exercises=' + b.ex.length + ' answers=' + nAns + ' without=' + JSON.stringify(un) + ' without a checkpoint=' + JSON.stringify(noCheck));
const w = wrong(b); ck('E2 each answer equals its log', !w.bad.length && w.values > 0, 'answers=' + nAns + ' values=' + w.values + ' wrong=' + JSON.stringify(w.bad));
{ const bad = []; for (const r of inBook) { const l = (/^§LESSON \S+ mode=.*$/m.exec(logOf(r.nn)) || [''])[0]; if (!/ fail=0 .*verdict=PASS$/.test(l)) bad.push(r.nn); else if ((/ lesson=(\w+)/.exec(l) || [])[1] !== crypto.createHash('sha1').update(JSON.stringify(r.L)).digest('hex').slice(0, 12)) unsure(r.nn, 'its log is of an older text'); } ck('E3 each log passes', !bad.length, 'logs=' + inBook.length + ' not passing=' + JSON.stringify(bad)); }
{ let n = 0; const extra = []; b.ex.forEach(e => { const L = byUnit(e.id).L.steps.filter(s => s.book); if (L.length !== e.steps.length) extra.push(e.id + ': ' + e.steps.length + ' steps on the page, ' + L.length + ' in the lesson'); const none = e.steps.filter((s, i) => !s && L[i] && L[i].picture !== false).length; n += e.steps.filter(Boolean).length; if (none) unsure(byUnit(e.id).nn, none + ' steps without a picture'); }); const l = lost(b); ck('E4 every picture is there', !l.length && !extra.length, 'pictures=' + n + ' missing=' + JSON.stringify(l.slice(0, 5)) + ' steps=' + JSON.stringify(extra)); }
{ const ids = new Set([...text.matchAll(/\{#([\w-]+)\}/g)].map(m => m[1])), dead = [...text.matchAll(/\]\(#([\w-]+)\)/g)].map(m => m[1]).filter(i => !ids.has(i)), files = [...text.matchAll(/\]\((?!#|https?:)([^)]+)\)/g)].map(m => m[1]).filter(f => !fs.existsSync(path.join(REPO, 'docs', f.split('#')[0]))); ck('E5 no link leads nowhere', !dead.length && !files.length, 'places=' + ids.size + ' dead=' + JSON.stringify([...dead, ...files])); }
{ const t = plain(text.replace(/<style>[\s\S]*?<\/style>/g, '')), out = rows.filter(r => !inBook.includes(r)), names = J(path.join(REPO, 'scripts', 'film_factory', 'engine', 'names_erp.json')), refused = [].concat(names.refused_words || []).filter(x => typeof x === 'string' && t.toLowerCase().includes(x.toLowerCase())), bad = [];
  if (/\{\w+(:\d)?\}|undefined|\bNaN\b|\bnull\b/.test(t)) bad.push('something unfilled'); if (/\/home\/|\/tmp\/|\.cache/.test(t)) bad.push('a path of this machine'); if (/not yet|coming soon/i.test(t)) bad.push('a promise'); refused.forEach(x => bad.push('refused word: ' + x));
  out.forEach(r => { if (t.includes(r.L.title) || new RegExp('\\blesson ' + r.L.unit + '\\b', 'i').test(t)) bad.push('speaks of lesson ' + r.L.unit); }); ck('E6 nothing unfilled, nothing of a lesson left out', !bad.length, 'left out=' + JSON.stringify(out.map(r => r.nn)) + ' found=' + JSON.stringify(bad)); }
{ const R = require(path.join(REPO, 'scripts', 'jasad_course', 'erp_rows.js')); ck('E7 the page is what the rows give', R.page(R.build()) === text, path.relative(REPO, PAGE)); }
// ---- red controls: each must be seen ------------------------------------------------------------------------------------------------------------------------
{ const turn = a => a.replace(/\d/, d => String((+d + 1) % 10)); let n = 0, seen = 0;
  for (const id of Object.keys(b.key)) b.key[id].forEach((r, i) => { const c = JSON.parse(JSON.stringify(b)); c.key[id][i].a = turn(r.a); n++; if (wrong(c).bad.some(x => x.startsWith(id + ' answer ' + (i + 1) + ':'))) seen++; }); ck('RED an answer changed by hand is seen', n > 0 && n === seen, 'changed=' + n + ' seen=' + seen);
  const c = JSON.parse(JSON.stringify(b)); c.ex[0].review[0].a = ''; c.key[c.ex[0].id][0].a = ''; ck('RED an empty answer is seen', unanswered(c).length > un.length, 'exercise ' + c.ex[0].id);
  const d = JSON.parse(JSON.stringify(b)), e = d.ex.find(x => x.steps.some(Boolean)); if (e) { const k = e.steps.findIndex(Boolean); e.steps[k] = e.steps[k].replace(/\d+\.jpg/, '99.jpg'); ck('RED a missing picture is seen', lost(d).length > lost(b).length, 'exercise ' + e.id); } }
// ---- the PDF ---------------------------------------------------------------------------------------------------------------------------------------------------
if (argv.includes('--skip-print')) unsure('the PDF', 'not printed (--skip-print)');
else { const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'erp-guide-')), pdf = path.resolve(opt('--pdf') || path.join(tmp, 'ERPCourse.pdf')), site = require(path.join(REPO, 'scripts', 'jasad_course', 'mini_site.js')).build(path.join(tmp, 'site'), PAGE, { name: 'ERPCourse', folders: ['course/erp'], pages: [] });
  const r = cp.spawnSync('node', [path.join(REPO, 'scripts', 'guide', 'print_check.js'), '--site', site, '--page', 'ERPCourse', '--out', pdf], { encoding: 'utf8', maxBuffer: 1 << 26 }), v = (/§PRINT_VERDICT .*/.exec(r.stdout || '') || ['none'])[0], pages = (/clean_pages=(\d+)/.exec(r.stdout || '') || [])[1];
  (r.stdout || '').split('\n').filter(l => / FAIL | INCONCLUSIVE/.test(l)).forEach(l => say('  ' + l.slice(0, 400))); if (/INCONCLUSIVE|none/.test(v)) unsure('the PDF', v); else ck('E8 the PDF is whole', /VERDICT PASS/.test(v), 'pages=' + pages + ' ' + v.replace(/ pdf=.*/, ''));
  if (pages) { const flat = s => s.replace(/\s+/g, ''), P = Array.from({ length: +pages }, (_, i) => flat(cp.execFileSync('pdftotext', ['-f', String(i + 1), '-l', String(i + 1), pdf, '-'], { encoding: 'utf8' })));
    const cut = b.ex.filter(e => { const first = flat('Checkpoint. ' + e.check).slice(0, 40), end = flat(e.check).slice(-25), q = flat(e.review[e.review.length - 1].q).slice(0, 40); return !P.some(t => t.includes(first) && t.includes(end) && t.includes(q)); }).map(e => e.id);
    ck('E9 no checkpoint is cut', !cut.length, 'judged=' + b.ex.length + ' cut=' + JSON.stringify(cut)); }
  fs.rmSync(tmp, { recursive: true, force: true }); }
for (const [nn, why] of open) say('§ERP_GUIDE_W_OPEN ' + nn + ' INCONCLUSIVE ' + why.join(', '));
say('§ERP_GUIDE_W exercises=' + b.ex.length + ' answers=' + nAns + ' values=' + w.values + ' judged=' + judged + ' fails=' + fails + ' open=' + JSON.stringify([...open.keys()]) + ' verdict=' + (fails ? 'FAIL' : open.size ? 'INCONCLUSIVE' : 'PASS'));
process.exit(fails ? 1 : open.size ? 2 : 0);
