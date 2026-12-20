#!/usr/bin/env node
// # ⚠ DO NOT REMOVE — WITNESS W-QUICKSTART-DOC (prompts/JASAD_ROADMAP.md F1). Read the log after every run: exit code is not evidence.
// Verdict line: §QUICKSTART_W steps= run= matched= skipped_browser= finds= red= verdict=PASS|FAIL|INCONCLUSIVE.
// ISSUE THIS PROVES OR DISPROVES: "the hands-on page says a number or a place that is no longer true" (the film builder found counts and line
//   numbers stale after five weeks), and "the page names a machine path, so a stranger cannot follow it".
// POPULATION: every `<!-- check step=N: <command> => <expectations> -->` of docs/JASADQuickStart.md (N from the page), RUN in a bim-ootb checkout
//   (--ootb <dir>, else $BIM_OOTB_ROOT, else the bim-ootb folder beside this repo's home), and every `<!-- find <file>: <text> -->` read in that checkout.
//   `cf` = node devtools/code-facts/code-facts.js. The dictionary is built into a private file ($CODE_FACTS_DICT): the shared one is never touched.
// Independent side: the commands' own output (a plain regex read), and the checkout's files as plain text.
// RED CONTROL: one check's expected count raised by one is refused by the same judge.
// INCONCLUSIVE: no bim-ootb checkout, or nothing was run.
'use strict';
const fs = require('fs'), path = require('path'), os = require('os'), cp = require('child_process');
const ROOT = path.resolve(__dirname, '..', '..'), PAGE = path.join(ROOT, 'docs', 'JASADQuickStart.md'), say = l => console.log(l);
const arg = n => { const i = process.argv.indexOf(n); return i > 0 ? process.argv[i + 1] : null; };
const OOTB = path.resolve(arg('--ootb') || process.env.BIM_OOTB_ROOT || path.join(os.homedir(), 'bim-ootb'));
const page = fs.readFileSync(PAGE, 'utf8');

/** The expectations of one check line -> [{kind, re?, op?, n?, text?}] */
function parseExpect(s) {
  const out = [], re = /(?:(rows)|lines\(\/(.+?)\/\))([=~])(\d+)|has\(\/(.+?)\/\)|out=(\S+)/g; let m;
  while ((m = re.exec(s))) { if (m[1] || m[2]) out.push({ kind: m[1] ? 'rows' : 'lines', re: m[2] ? new RegExp(m[2]) : null, op: m[3], n: +m[4] }); else if (m[5]) out.push({ kind: 'has', re: new RegExp(m[5]) }); else out.push({ kind: 'out', text: m[6] }); }
  return out;
}
/** Is one expectation met by a command's output? -> {ok, got} */
function judge(e, text) {
  const L = text.split('\n'), near = (got, want, op) => op === '=' ? got === want : Math.abs(got - want) <= Math.max(1, Math.round(want * 0.15));   // "about N": within 15 %
  if (e.kind === 'rows') { const m = /^(\d+) row\(s\)/m.exec(text), got = m ? +m[1] : -1; return { ok: m && near(got, e.n, e.op), got }; }
  if (e.kind === 'lines') { const got = L.filter(l => e.re.test(l)).length; return { ok: near(got, e.n, e.op), got }; }
  if (e.kind === 'has') { const ok = L.some(l => e.re.test(l)); return { ok, got: ok ? 'found' : 'absent' }; }
  const got = text.trim(); return { ok: got === e.text, got };
}
const checks = [...page.matchAll(/<!-- check step=(\d+): (.+?) -->/g)].map(m => { const [cmd, exp] = m[2].split(' => '); return { step: +m[1], cmd: cmd.trim(), expect: exp ? parseExpect(exp) : [], raw: exp || '' }; });
const finds = [...page.matchAll(/<!-- find (\S+): (.+?) -->/g)].map(m => ({ file: m[1], text: m[2] }));
const machine = ['/home/', '~/bim-ootb', '/tmp/'].filter(p => page.includes(p));
say(`  ${machine.length ? 'FAIL' : 'PASS'} the page names no machine path (looked for /home/, ~/bim-ootb, /tmp/): ${machine.join(', ') || 'none'}`);
if (!fs.existsSync(path.join(OOTB, 'devtools', 'code-facts', 'code-facts.js'))) { say(`§QUICKSTART_W steps=${checks.length} run=0 verdict=INCONCLUSIVE (no bim-ootb checkout at ${OOTB}; pass --ootb <dir>)`); process.exit(1); }
let head = ''; try { head = cp.execFileSync('git', ['-C', OOTB, 'rev-parse', '--short=9', 'HEAD'], { encoding: 'utf8' }).trim(); } catch (e) { /* not git */ }
say(`  checkout ${OOTB} at ${head || '?'}`);
const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'quickstart-')), env = Object.assign({}, process.env, { CODE_FACTS_DICT: path.join(tmp, 'code_facts.db') });
let run = 0, matched = 0, skipped = 0; const outs = [];
for (const c of checks) {
  if (c.cmd === 'browser' || c.cmd === 'vscode') { skipped++; say(`  SKIP step ${c.step}: needs ${c.cmd === 'browser' ? 'a browser' : 'VS Code'}; its witness is the add-on's or the window's own`); continue; }
  const sh = c.cmd.replace(/^cf /, 'node devtools/code-facts/code-facts.js '), t0 = Date.now();
  const p = cp.spawnSync('sh', ['-c', sh], { cwd: OOTB, encoding: 'utf8', env, maxBuffer: 1 << 28 }), text = String(p.stdout || '') + String(p.stdout && p.stderr ? '\n' : '') + String(p.stderr || '');
  run++; const res = c.expect.map(e => judge(e, e.kind === 'out' ? String(p.stdout || '') : text)), ok = res.length > 0 && res.every(r => r.ok);
  if (ok) matched++; outs.push({ c, text });
  say(`  ${ok ? 'PASS' : 'FAIL'} step ${c.step}: ${c.cmd.slice(0, 90)} => ${c.raw} :: got ${res.map(r => r.got).join(', ')} (exit ${p.status}, ${Math.round((Date.now() - t0) / 1000)} s)`);
}
let found = 0; for (const f of finds) { let t = ''; try { t = fs.readFileSync(path.join(OOTB, f.file), 'utf8'); } catch (e) { /* missing */ } const ok = t.includes(f.text); if (ok) found++; say(`  ${ok ? 'PASS' : 'FAIL'} the text to search for is there: ${f.file} "${f.text}"`); }
// red: one count check with its expected number raised by one is refused by the same judge
const cnt = outs.find(o => o.c.expect.some(e => (e.kind === 'rows' || e.kind === 'lines') && e.op === '='));
let red = 0; if (cnt) { const e = Object.assign({}, cnt.c.expect.find(x => (x.kind === 'rows' || x.kind === 'lines') && x.op === '=')); e.n += 1; red = judge(e, cnt.text).ok ? 0 : 1; say(`  ${red ? 'PASS' : 'FAIL'} red: step ${cnt.c.step} with its expected count raised by one (${e.n}) is refused`); }
try { fs.rmSync(tmp, { recursive: true, force: true }); } catch (e) { /* temp */ }
const verdict = !run ? 'INCONCLUSIVE' : (!machine.length && matched === run && found === finds.length && red === 1) ? 'PASS' : 'FAIL';
say(`§QUICKSTART_W steps=${checks.length} run=${run} matched=${matched} skipped_browser=${skipped} finds=${found}/${finds.length} machine_paths=${machine.length} red=${red}/1 ootb=${head} verdict=${verdict}`);
process.exit(verdict === 'PASS' ? 0 : 1);
