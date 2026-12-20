#!/usr/bin/env node
// # ⚠ DO NOT REMOVE — SPEC: prompts/JASAD_ROADMAP.md J5 (the Fable review's step 6: every `file:line` cited, checked at the commit measured).
// Read the log after every run: exit code is not evidence. Verdict line: §CITES cites=N ok=N bad=N verdict=PASS|FAIL|INCONCLUSIVE.
// USE: node scripts/code_arch/check_cites.js <file.md> [--from "<heading text>"] [--to "<heading text>"] --ootb <bim-ootb tree> [--legacy <iDempiere source root>]
// A cite is `path/to/file.ext:N` (or `:N-M`): it is OK when that file exists in one of the trees given (bim-ootb, this repo, the legacy source,
// where a bare Java class name is looked up by name) and has at least N lines. A cite of a file that does not exist, or a line past its end, is BAD.
'use strict';
const fs = require('fs'), path = require('path'), cp = require('child_process');
const a = process.argv.slice(2), opt = n => { const i = a.indexOf(n); return i >= 0 ? a[i + 1] : null; }, md = a[0];
if (!md || !fs.existsSync(md)) { console.log('§CITES verdict=INCONCLUSIVE (no markdown file given)'); process.exit(1); }
let text = fs.readFileSync(md, 'utf8');
const from = opt('--from'), to = opt('--to');
if (from) { const i = text.indexOf(from); if (i < 0) { console.log('§CITES verdict=INCONCLUSIVE (heading not found: ' + from + ')'); process.exit(1); } text = text.slice(i); }
if (to) { const j = text.indexOf(to, 1); if (j > 0) text = text.slice(0, j); }
const roots = [opt('--ootb'), path.resolve(__dirname, '..', '..'), opt('--legacy')].filter(Boolean);
const javaIndex = new Map();
function findJava(name) {
  if (!opt('--legacy')) return null; if (javaIndex.has(name)) return javaIndex.get(name);
  let hit = null; try { hit = cp.execSync(`find ${JSON.stringify(opt('--legacy'))} -name ${JSON.stringify(name)} -path '*/src/*' | head -1`, { encoding: 'utf8' }).trim() || null; } catch (e) { /* none */ }
  javaIndex.set(name, hit); return hit;
}
const cites = [...text.matchAll(/(?<![\w/.-])((?:[\w.-]+\/)*[\w.-]+\.(?:js|mjs|java|json|md|sh|py|html|sql)):(\d+)(?:-(\d+))?/g)].map(m => ({ cite: m[0], file: m[1], line: +(m[3] || m[2]) }));
const rows = [];
for (const c of cites) {
  let f = null; for (const r of roots) { const p = path.join(r, c.file); if (fs.existsSync(p)) { f = p; break; } }
  if (!f && /\.java$/.test(c.file) && !c.file.includes('/')) f = findJava(c.file);
  const n = f ? fs.readFileSync(f, 'utf8').split('\n').length : 0;
  rows.push(Object.assign(c, { found: f, lines: n, ok: !!f && n >= c.line }));
}
for (const r of rows.filter(x => !x.ok)) console.log('  BAD ' + r.cite + (r.found ? ' (the file has ' + r.lines + ' lines)' : ' (no such file in ' + roots.join(' / ') + ')'));
const ok = rows.filter(r => r.ok).length, verdict = !rows.length ? 'INCONCLUSIVE' : ok === rows.length ? 'PASS' : 'FAIL';
console.log(`§CITES file=${path.basename(md)} cites=${rows.length} ok=${ok} bad=${rows.length - ok} verdict=${verdict}`);
process.exitCode = verdict === 'PASS' ? 0 : 1;
