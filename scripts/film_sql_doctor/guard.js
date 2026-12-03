// ⚠ DO NOT REMOVE — film 7 "CH 0 · The SQL Doctor" (prompts/FILM_IMMERSIVE_SOFTWARE.md FILM 7): §FILM_GUARD. Resolves every fact the narration speaks INDEPENDENTLY from the RAW logs (out/page_facts.log, out/cmd_*.log, the journal files, the iDempiere and ERP source lines), never from
// facts.json, and FAILS if one is not as stated (R), if a number in the voice is not covered by a fact it says (N), if a spoken fact has no highlighted target or a target has no measured rectangle (S, the structural half of the shown-and-highlighted rule; the
// word-timed pixel half runs after the shoot), if the voice uses a banned word (T), if a prior-art row's text is not where it says (P), if a witness the last card quotes is not PASS (W), if a card overflows or its caption band is not empty (K), if the
// script narrates a repair the facts could not show (F), and it REPORTS the guide link's state (G). Run AFTER facts.js + cards.js. READ out/guard.log.
'use strict';
const fs = require('fs'), path = require('path'), os = require('os'), cp = require('child_process'), N = require('./narr.js'), OUT = path.join(__dirname, 'out');
const R = (f) => { try { return fs.readFileSync(path.join(OUT, f), 'utf8'); } catch (e) { return ''; } }, g = (t, re, i) => { const m = re.exec(t); return m ? m[i || 1] : null; }, H = (p) => p.replace(/^~/, os.homedir());
const OOTB = path.join(os.homedir(), '.cache', 'film_sql_doctor', 'ootb'), PA = JSON.parse(fs.readFileSync(path.join(__dirname, 'priorart.json'), 'utf8'));
let fails = 0, oks = 0; const ok = (key, rule, cond, info) => { if (cond) oks++; else fails++; console.log('§FILM_GUARD ' + (cond ? 'OK  ' : 'FAIL') + ' ' + key + ' ' + rule + (cond ? '' : ' got=' + JSON.stringify(info).slice(0, 300))); };
const PFL = R('page_facts.log'), A = g(PFL, /§PAGEFACTS A (.*)/) || '', B = g(PFL, /§PAGEFACTS B (.*)/) || '', C = g(PFL, /§PAGEFACTS C (.*)/) || '', SRC = R('cmd_source.log'), VER = R('cmd_w_verb.log'), STO = R('cmd_w_story.log'), EDI = R('cmd_story_edited.log');
let SHOOT = null; try { SHOOT = JSON.parse(R('stills/plan.json')); } catch (e) { /* S fails for dom targets */ }
const shotHas = (nm) => !!SHOOT && Object.keys(SHOOT.shots).some((k) => { const s = SHOOT.shots[k]; return s.verdict === 'PASS' && (s.boxed || []).indexOf(nm) >= 0 && s.rects && s.rects[nm]; });
let PLAN = null; try { PLAN = JSON.parse(R('cards/plan.json')); } catch (e) { /* K and S fail */ }
let PJ = {}; try { PJ = JSON.parse(R('page_facts.json')); } catch (e) { /* R:fix fails */ }   // the page run's own raw output (page_facts.js writes it next to the log)
const runL = g(B, /(§DOCTOR-RUN [^"]*)/) || '', rn = (k) => g(runL, new RegExp(k + '=(\\d+)'));
const lineHolds = (file, line, text) => { try { return fs.readFileSync(H(file), 'utf8').split('\n')[line - 1].indexOf(text) >= 0; } catch (e) { return false; } };
const ruleLines = SRC.split('\n').filter((l) => /^  rule: /.test(l)).map((l) => /^  rule: (\S+?):(\d+) (.+?)  vscode:\/\/file(\/\S+):(\d+)$/.exec(l)).filter(Boolean), codeLines = SRC.split('\n').filter((l) => /^  code: \S+: (model|docaction|validator) /.test(l)).map((l) => /(\S+:\d+)  vscode:\/\/file(\/\S+):(\d+)$/.exec(l)).filter(Boolean);
const kernelLine = (() => { const r = cp.spawnSync(process.execPath, ['-e', "const K=require('./erp/ws_kernel.js');console.log(K.verifyJournal(require('fs').readFileSync(process.argv[1],'utf8')).brokenAt)", path.join(OUT, 'journal', 'edited.jsonl')], { cwd: OOTB, encoding: 'utf8' }); return g(r.stdout || '', /(\d+)\s*$/); })();
const plantNums = [g(C, /"before":"[^"]*?(\d+) findings/), g(C, /"planted":"[^"]*?(\d+) findings/)].map(Number);
const resolved = {
  'plugin.before': g(A, /"before":\[\{[^}]*"state":"(\w+)"/), 'menu.beside': (g(A, /"menu":\[\{"name":"Sequence Check","parent":(\d+)/) && g(A, /"menu":\[\{"name":"Sequence Check","parent":(\d+)/) === g(A, /"name":"SQL Doctor","parent":(\d+)/)) ? 'Y' : 'N', 'role.admin': g(B, /^\{"role":(\d+)/),
  'ops.zero': rn('ops'), 'run.ms': rn('ms'), 'run.ran': rn('ran'), 'run.findings': rn('findings'), 'run.inconclusive': rn('inconclusive'), 'finding.amount': g(B, /sum to ([\d.]+) \(c_order/), 'zoom.landed': /landed=true/.test(B) ? 'Y' : 'N',
  'source.ok': ruleLines.length >= 1 && ruleLines.every((m) => lineHolds(m[4].replace(/:\d+$/, ''), Number(m[5]), m[3])) ? 'Y' : 'N', 'owner.lines': codeLines.length >= 1 && codeLines.every((m) => lineHolds(m[2].replace(/:\d+$/, '').replace(/^.*\/ootb\//, OOTB + '/'), Number(m[3]), '')) ? 'Y' : 'N',
  'proof.links': g(VER, /V1b-link-lands-on-symbol OK rule="[^"]*\((\d+) of \d+\)/), 'proof.pairs': g(VER, /V2a-code-lines-equal-the-hover-relation OK rule="[^"]*X of N = (\d+) of \d+/), 'proof.stories': g(STO, /records_touched_explicit_id=\d+ equal=(\d+)/),
  'fix.line': /\[DOC-TOTALS\] repair through: /.test(JSON.stringify((PJ.sections || {}).B || {})) ? 'Y' : 'N', 'plant.delta': String(plantNums[1] - plantNums[0]), 'tamper.line': g(EDI, /chain=BROKEN\(line (\d+)/), 'tamper.kernel': g(EDI, /chain=BROKEN\(line (\d+)/) && g(EDI, /chain=BROKEN\(line (\d+)/) === kernelLine ? 'same' : 'DIFFER:' + kernelLine,
  'five.count': PLAN ? String(Object.keys(PLAN.targets).filter((k) => /^card_five_lines:/.test(k)).length) : null };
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
// F: the script does not narrate what the facts could not show (the repair beat)
const all = N.EN.map((b) => b.text || '').join(' ').toLowerCase();
ok('F:repair', 'no sentence claims a repair was done or a count came back (facts section D was INCONCLUSIVE: ProductNotOnPriceList)', !/back where it started|we repair it|count is back|repaired through/.test(all) && /"verdict":"INCONCLUSIVE"/.test(g(PFL, /§PAGEFACTS D (.*)/) || '"verdict":"INCONCLUSIVE"'), {});
// P: prior art, check P
PA.items.forEach((i) => { const w = i.where; let found = false, where = '';
  if (w.saved) { const t = (() => { try { return fs.readFileSync(path.join(__dirname, w.saved), 'utf8'); } catch (e) { return ''; } })(); found = t.replace(/\s+/g, ' ').replace(/<[^>]+>/g, '').indexOf(w.text) >= 0 || t.indexOf(w.text) >= 0; where = w.saved + ' (' + t.length + ' bytes)'; }
  else { found = lineHolds(w.file, w.line, w.text); where = w.file.split('/').pop() + ':' + w.line; }
  ok('P:' + i.name, 'the quoted text is where the row says (' + where + ')', found, { text: w.text }); });
// W: the witnesses the last card quotes
const WV = { plugin: /§DOCP-ALL judged=\d+ failed=0 verdict=PASS/, verb: /§DOCV verdict=PASS judged=\d+ failed=0/, story: /§DOCS verdict=PASS judged=\d+ failed=0/, proclogs: /§PLG verdict=PASS judged=\d+ failed=0/, links: /§DOC-LINKS verdict=PASS judged=\d+ failed=0/, access: /§DAP verdict=PASS judged=\d+ failed=0/, phase0: /§DOC-WITNESS-ALL judged=\d+ failed=0/ };
Object.keys(WV).forEach((k) => ok('W:' + k, 'the witness verdict line is in its raw log and says PASS / failed=0', WV[k].test(R('cmd_w_' + (k === 'proclogs' ? 'proclogs' : k) + '.log')), {}));
// K: cards
if (!PLAN) ok('K', 'out/cards/plan.json exists (run cards.js)', false, {}); else Object.keys(PLAN.cards).forEach((id) => { const c = PLAN.cards[id]; ok('K:' + id, 'no overflow' + (c.bandMean != null ? ', the 170 px caption band is empty (mean ' + c.bandMean + ' = blank ' + PLAN.blankMean + ')' : ''), c.overflow === 0 && (c.bandMean == null || c.bandEmpty === true), c); });
// R2: the two logins
{ const aRole = g(A, /"role":(\d+)/), bRole = g(B, /^\{"role":(\d+)/); ok('R:logins', 'before/after as System (role 0), run and finding as GardenWorld Admin (role 102)', aRole === '0' && bRole === '102', { aRole, bRole }); }
// G: the guide link (reported; a blocker for POSTING, not for the build)
{ const url = 'https://red1oon.github.io/BIMCompiler/DeveloperGuide/'; const r = cp.spawnSync('curl', ['-sL', '-m', '40', '-o', '-', '-w', '\n§HTTP %{http_code}', url], { encoding: 'utf8', maxBuffer: 1 << 26 }), body = r.stdout || '', http = g(body, /§HTTP (\d+)/), anchor = body.indexOf('id="41-code-facts-the-repos-own-vs-code-extension-and-terminal-command"') >= 0 || body.indexOf('41-code-facts') >= 0, doc = body.indexOf('The SQL Doctor in your terminal and editor') >= 0;
  console.log('§FILM_GUIDE url=' + url + ' http=' + http + ' anchor=' + (anchor ? 'Y' : 'N') + ' doctor_section=' + (doc ? 'Y' : 'N') + (doc ? '' : '   GUIDE_BLOCKER=Y (the live guide does not describe the doctor yet: docs deploy is held by the owner; the film is not posted until this reads doctor_section=Y)')); }
console.log('§FILM_GUARD VERDICT ' + (fails ? 'FAIL' : 'PASS') + ' ok=' + oks + ' fail=' + fails + ' says=' + says + ' targets=' + targetsN + ' beats=' + N.EN.length); process.exit(fails ? 1 : 0);
