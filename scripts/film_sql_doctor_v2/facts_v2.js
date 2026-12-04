// ⚠ DO NOT REMOVE — SCOPE: Film 7 v2 "The Flying Doctor" (prompts/FILM_IMMERSIVE_SOFTWARE.md FILM 7 v2 SCRIPT): the TYPED COMMANDS of the film, each run byte for byte in the pinned tree (~/.cache/film_sql_doctor/ootb_v2),
//   its output persisted to out/cmd_<id>.log (RUN ONCE, PERSIST, READ FOREVER; the terminal strip of the film is drawn from these logs, never typed). STEP=line runs BEFORE the VS Code fix (the search for
//   the line that writes the total); STEP=git runs AFTER it (the one-line diff, the test, the commit - a LOCAL commit in the pinned tree, never pushed). READ out/facts_v2.log; the exit code is not evidence.
'use strict';
const fs = require('fs'), path = require('path'), os = require('os'), cp = require('child_process');
const OUT = path.join(__dirname, 'out'), OOTB = process.env.OOTB || path.join(os.homedir(), '.cache', 'film_sql_doctor', 'ootb_v2'), STEP = process.env.STEP || 'line';
const L = (m) => { const s = '§FACTS2 ' + m; console.log(s); fs.appendFileSync(path.join(OUT, 'facts_v2.log'), s + '\n'); }, clean = (s) => (s || '').replace(/\u001b\[[0-9;]*m/g, '');
const T = (id, typed, o) => { const r = cp.spawnSync('bash', ['-c', typed], Object.assign({ cwd: OOTB, encoding: 'utf8', maxBuffer: 1 << 26, timeout: 900000 }, o || {})), out = clean((r.stdout || '') + (r.stderr || ''));
  fs.writeFileSync(path.join(OUT, 'cmd_' + id + '.log'), '$ ' + typed + '\n' + out + '\n§CMD_EXIT ' + r.status + '\n'); L('cmd ' + id + ' exit=' + r.status + ' lines=' + out.split('\n').filter(Boolean).length + ' $ ' + typed); return { r, out }; };
let bad = 0;
if (STEP === 'line') {
  const g = T('grep', 'grep -n "totallines: N" erp/model_invoice.js'), hits = g.out.split('\n').filter((l) => /^\d+:/.test(l));
  L('grep hits=' + hits.length + ' first=' + JSON.stringify((hits[0] || '').slice(0, 120)));
  if (hits.length !== 1 || !/^47:.*total\.add\(D\(10\)\)/.test(hits[0])) { bad++; L('FAIL the search must name ONE line, line 47, with the planted .add(D(10))'); }
} else {
  const d = T('diff', 'git diff --stat && git diff -U0 erp/model_invoice.js | grep "^[-+] "');
  if (!/1 file changed, 1 insertion\(\+\), 1 deletion\(-\)/.test(d.out) || !/^- .*total\.add\(D\(10\)\)/m.test(d.out) || !/^\+ .*totallines: N\(total\),/m.test(d.out)) { bad++; L('FAIL the diff is not the one-line fix'); }
  const w = T('test', 'node erp/tests/witness_prove_page.js 2>&1 | grep -E "§PRV verdict"'); if (!/§PRV verdict=PASS judged=\d+ failed=0/.test(w.out)) { bad++; L('FAIL the test line'); }
  const c = T('commit', 'git -c user.name=film -c user.email=film@localhost commit -qam "fix: the invoice header total is the sum of its lines (model_invoice.js:47)" && git log --oneline -1');
  if (c.r.status !== 0) { bad++; L('FAIL the commit'); }
}
L('VERDICT step=' + STEP + ' ' + (bad ? 'FAIL' : 'PASS')); process.exit(bad ? 1 : 0);
