// ⚠ DO NOT REMOVE — film 7 v2 "The Flying Doctor" (prompts/FILM_IMMERSIVE_SOFTWARE.md FILM 7 v2 SCRIPT): the GUARD. Every `says` of narr.js is resolved INDEPENDENTLY from the shoot's raw files (out/page_*.json, out/cmd_*.log, out/vsc.log, the pinned tree itself),
//   never from narr.js's own arithmetic; plus v1's checks N (every number the voice says is covered), T (no banned word), S (every claim has a measured target), P (prior art quoted where it says), K (cards). FAILS the build on any miss. READ THE LOG.
'use strict';
const fs = require('fs'), path = require('path'), os = require('os'), cp = require('child_process'), N = require('./narr.js'), OUT = path.join(__dirname, 'out');
const R = (f) => { try { return fs.readFileSync(path.join(OUT, f), 'utf8'); } catch (e) { return ''; } }, g = (t, re, i) => { const m = re.exec(t || ''); return m ? m[i || 1] : null; }, H = (p) => p.replace(/^~/, os.homedir());
const OOTB = process.env.OOTB || path.join(os.homedir(), '.cache', 'film_sql_doctor', 'ootb_v2'), PA = JSON.parse(fs.readFileSync(path.join(__dirname, 'priorart.json'), 'utf8'));
let fails = 0, oks = 0; const ok = (key, rule, cond, info) => { if (cond) oks++; else fails++; console.log('§FILM_GUARD ' + (cond ? 'OK  ' : 'FAIL') + ' ' + key + ' ' + rule + (cond ? '' : ' got=' + JSON.stringify(info).slice(0, 300))); };
const JS = (f) => { try { return JSON.parse(R(f)); } catch (e) { return {}; } }, PB = JS('page_before.json'), PF = JS('page_after.json'), VLOG = R('vsc.log'), GREP = R('cmd_grep.log'), DIFF = R('cmd_diff.log'), TEST = R('cmd_test.log'), COMMIT = R('cmd_commit.log');
let SHOOT = null; try { SHOOT = JSON.parse(R('stills/plan.json')); } catch (e) { /* S fails for dom targets */ }
const shotHas = (nm) => !!SHOOT && Object.keys(SHOOT.shots).some((k) => { const s = SHOOT.shots[k]; return s.verdict === 'PASS' && (s.boxed || []).indexOf(nm) >= 0 && s.rects && s.rects[nm]; });
let PLAN = null; try { PLAN = JSON.parse(R('cards/plan.json')); } catch (e) { /* K and S fail */ }
const lineHolds = (file, line, text) => { try { return fs.readFileSync(H(file), 'utf8').split('\n')[line - 1].indexOf(text) >= 0; } catch (e) { return false; } };
// the finding row of the Draft invoice, read from the raw rows (its invoice key from the same file)
const frow = (PB.findRows || []).find((r) => r.indexOf('(c_invoice ' + PB.invoice + ')') >= 0) || '', fnum = [g(frow, /TotalLines ([\d.]+) but/), g(frow, /lines sum to ([\d.]+) \(/)].map(Number);
// the line the search named, checked against the tree's file AT THE PLANTED COMMIT (git show), not against narr.js
const hit = /^(\d+):(.*)$/m.exec(GREP.split('\n').slice(1).join('\n')) || [], planted = cp.spawnSync('git', ['-C', OOTB, 'show', '3fc581d7:erp/model_invoice.js'], { encoding: 'utf8', maxBuffer: 1 << 26 }).stdout || '';
const plantedLine = hit[1] ? planted.split('\n')[Number(hit[1]) - 1] || '' : '';
const resolved = {
  'find.diff': fnum.every((x) => !isNaN(x)) ? String(Math.round((fnum[0] - fnum[1]) * 100) / 100) : null,
  // the opened invoice's own fields (read from the page DOM by the shoot), each CROSS-CHECKED against the finding row's two numbers (an independent source in the same run)
  // the verdict row the page printed: how many totals were judged and found; the found count is CROSS-CHECKED against the finding rows themselves
  'how.judged': g((PB.findRows || [])[0], /^\[DOC-TOTALS\] FOUND judged=(\d+) found=\d+/), 'how.found': (() => { const k = g((PB.findRows || [])[0], /found=(\d+)/), n = (PB.findRows || []).filter((r) => /^\[DOC-TOTALS\] TotalLines /.test(r)).length; return k != null && Number(k) === n ? k : 'verdict ' + k + ' vs rows ' + n; })(),
  'find.one': (PB.findRows || []).filter((r) => r.indexOf('(c_invoice ' + PB.invoice + ')') >= 0).length === 1 ? '1' : 'not one',
  'open.total': PB.open && Number(PB.open.total) === fnum[0] ? String(Number(PB.open.total)) : 'field ' + (PB.open && PB.open.total) + ' vs finding ' + fnum[0],
  'open.line': PB.openLine && Number(PB.openLine.value) === fnum[1] ? String(Number(PB.openLine.value)) : 'field ' + (PB.openLine && PB.openLine.value) + ' vs finding ' + fnum[1],
  'blame.found': /verdict=FOUND culprit=\d+ of=\d+/.test(PB.blame || '') && (PB.blameRows || []).some((r) => /changed by it: c_invoice /.test(r)) ? 'Y' : 'N',
  'control.still': /verdict=NOT-OK gone=N/.test(PB.prove || '') ? 'Y' : 'N',
  'line.hits': String(GREP.split('\n').filter((l) => /^\d+:/.test(l)).length), 'line.no': hit[1] || null,
  'line.adds': plantedLine.indexOf(hit[2] ? hit[2].trim() : '###') >= 0 ? g(plantedLine, /\.add\(D\((\d+)\)\)/) : 'search line not in the planted file',
  'fix.removed': /^- .*totallines: N\(total\.add\(D\((\d+)\)\)\)/m.test(DIFF) && /^\+ .*totallines: N\(total\),/m.test(DIFF) ? g(DIFF, /^- .*\.add\(D\((\d+)\)\)/m) : null,
  'fix.saved': /§VSC_FIX applied=true saved=true on_disk=".*totallines: N\(total\),/.test(VLOG) ? 'Y' : 'N',
  'prove.gone': /verdict=OK gone=Y/.test(PF.prove || '') ? 'Y' : 'N', 'prove.new': g(PF.prove, / new=(\d+)/), 'prove.ops': g(PF.prove, / ops=(\d+)/),
  'git.test': g(TEST, /§PRV verdict=(PASS) judged=\d+ failed=0/), 'git.commit': /^[0-9a-f]{7,} fix: /m.test(COMMIT) && /§CMD_EXIT 0/.test(COMMIT) ? 'Y' : 'N',
  'speed.blame': g(PB.blame, / ms=(\d+)/), 'speed.prove': g(PF.prove, / ms=(\d+)/) };
// the words for a time must match the measured value (not only the value): under a second <=> < 1000 ms; about N seconds <=> round(ms/1000) = N
const WORDS = { 'speed.blame': (v, w) => (/under a second/.test(w) ? +v < 1000 : new RegExp('about ' + N.W(+v / 1000) + ' seconds').test(w)), 'speed.prove': (v, w) => (/under a second/.test(w) ? +v < 1000 : new RegExp('about ' + N.W(+v / 1000) + ' seconds').test(w)) };
N.EN.forEach((b) => (b.says || []).forEach(([key, val, words]) => { if (WORDS[key]) ok('R2:' + b.id + '/' + key, 'the words "' + words + '" match the measured ' + val + ' ms', WORDS[key](resolved[key], words), { got: resolved[key] }); }));
// R: every `says`
const NUMW = /\b(zero|one|two|three|four|five|six|seven|eight|nine|ten|eleven|twelve|thirteen|fourteen|fifteen|sixteen|seventeen|eighteen|nineteen|twenty|thirty|forty|fifty|sixty|seventy|eighty|ninety|hundred|\d+)\b/gi, BAN = ['invariant', 'transaction', 'journal', 'hash chain', 'plugin', 'query', 'webassembly', 'round trip', 'free of', 'zero cost', 'no cost', 'licence fee', 'license fee', 'for free'];
let says = 0, targetsN = 0;
N.EN.forEach((b) => {
  (b.says || []).forEach(([key, val, words]) => { says++; const got = resolved[key]; ok('R:' + b.id + '/' + key, '"' + words + '" = ' + val + ' (raw logs say ' + got + ')', got != null && String(got) === String(val), { got, val }); });
  const t = (b.text || '').replace(/^.*\| M: |^M: /, ''), txt = b.text || '';
  // N: every number the voice says is inside a fact's words
  const cov = []; (b.says || []).forEach(([, , w]) => { const i = txt.toLowerCase().indexOf(w.toLowerCase()); if (i >= 0) cov.push([i, i + w.length]); });
  const scan = txt.replace(/\b(which|each|any|every|no) one\b/gi, (x) => x.replace(/one$/i, '___'));   // 'which one' / 'each one' are pronouns, not a count
  let m, uncovered = []; NUMW.lastIndex = 0; while ((m = NUMW.exec(scan))) { if (!cov.some(([a, z]) => m.index >= a && m.index + m[0].length <= z)) uncovered.push(m[0] + '@' + m.index); }
  if (b.text) ok('N:' + b.id, 'every number the voice says is covered by a fact it says', uncovered.length === 0, uncovered);
  // T: banned words
  const hit = BAN.filter((w) => txt.toLowerCase().indexOf(w) >= 0); if (b.text) ok('T:' + b.id, 'no banned word (jargon, "free", "no cost") in the voice', hit.length === 0, hit);
  // S: every says has a target; every target has kind + rect; card targets are measured in plan.json
  (b.says || []).forEach(([key]) => ok('S:' + b.id + '/' + key, 'a highlighted target for the spoken fact', (b.targets || []).some((x) => x.key === key), {}));
  (b.targets || []).forEach((x) => { targetsN++; const names = x.target.split('+'); const okRect = !!x.rect && ['dom', 'card', 'overlay', 'terminal', 'editor'].indexOf(x.kind) >= 0;
    const measured = x.kind === 'dom' ? names.every(shotHas) : x.kind === 'overlay' ? !!(SHOOT && SHOOT.inset && names.every((nm) => SHOOT.inset.target === nm)) : x.kind !== 'card' || (PLAN && names.every((nm) => Object.keys(PLAN.targets).some((k) => k === nm || k.indexOf(nm + ':') === 0)));
    ok('S:' + b.id + '/' + x.target, 'target "' + x.target + '" (' + x.kind + ') has a rectangle source' + (x.kind === 'card' ? ' and is MEASURED in out/cards/plan.json' : x.kind === 'dom' ? ' and is MEASURED + BOXED in a PASS shot of out/stills/plan.json (shoot_erp.js)' : x.kind === 'overlay' ? ' and is placed in out/stills/plan.json' : ''), okRect && measured, { okRect, measured }); });
  if (b.text && !(b.targets || []).length) ok('S:' + b.id, 'a voiced beat has at least one highlighted target', false, {});
});
// P: prior art, check P
PA.items.forEach((i) => { const w = i.where; let found = false, where = '';
  if (w.saved) { const t = (() => { try { return fs.readFileSync(path.join(__dirname, w.saved), 'utf8'); } catch (e) { return ''; } })(); found = t.replace(/\s+/g, ' ').replace(/<[^>]+>/g, '').indexOf(w.text) >= 0 || t.indexOf(w.text) >= 0; where = w.saved + ' (' + t.length + ' bytes)'; }
  else { found = lineHolds(w.file, w.line, w.text); where = w.file.split('/').pop() + ':' + w.line; }
  ok('P:' + i.name, 'the quoted text is where the row says (' + where + ')', found, { text: w.text }); });
// K: cards
if (!PLAN) ok('K', 'out/cards/plan.json exists (run cards.js)', false, {}); else Object.keys(PLAN.cards).forEach((id) => { const c = PLAN.cards[id]; ok('K:' + id, 'no overflow' + (c.bandMean != null ? ', the 170 px caption band is empty (mean ' + c.bandMean + ' = blank ' + PLAN.blankMean + ')' : ''), c.overflow === 0 && (c.bandMean == null || c.bandEmpty === true), c); });
// F: the bug is said to be PLANTED, and the film's fix commit stays in the pinned tree (never pushed)
const all = N.EN.map((b) => b.text || '').join(' ').toLowerCase();
ok('F:planted', 'the voice says the bug was planted for this film', /we planted that bug for this film/.test(all), {});
const br = cp.spawnSync('git', ['-C', OOTB, 'branch', '-r', '--contains', 'HEAD'], { encoding: 'utf8' }).stdout.trim(); ok('F:not-pushed', 'the film\'s fix commit is on no remote branch (never pushed)', br === '', br);
// W: the test the film types is the witness of Prove, PASS
ok('W:prove', 'the typed test is W-PROVE-PAGE and its verdict line says PASS / failed=0', /witness_prove_page\.js/.test(TEST) && /§PRV verdict=PASS judged=\d+ failed=0/.test(TEST), {});
console.log('§FILM_GUARD VERDICT ' + (fails ? 'FAIL' : 'PASS') + ' ok=' + oks + ' fail=' + fails + ' says=' + says + ' targets=' + targetsN + ' beats=' + N.EN.length); process.exit(fails ? 1 : 0);
