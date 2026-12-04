#!/usr/bin/env node
// ⚠ DO NOT REMOVE — film "Post Quantum Security? Checked!" (prompts/FILM_QUANTUM_HARVEST.md): every fact, resolved ONCE into out/facts.json. READ out/facts.log after a run (exit code is not evidence).
//  (1) figures: each is a regex over a named log in scripts/film_relay_security/logs_src/ (the evidence logs); a figure with no match FAILS the build (nothing is invented). Chapter 7's figures are resolved from whatever logs are there at
//      build time, so the owner's refreshed logs (ML-KEM upgrade) flow in with no code change. Each carries its source `file:line`.
//  (2) typed lines: lines.js, run for real in a pty (script(1), 100 columns) in the bim-ootb checkout (or here); the real output is kept. Check E: every shown output line is a line of a logs_src log (hex ids and timings masked) or,
//      for c2, a line of the git object itself; a line that is in no log is reported and fails.
//  (3) the lower frames: capture_ootb.js output (out/ootb/shots) is copied under out/erp with its measured element boxes.
//  (4) the news: both sources are fetched at build time (curl) and every quoted sentence must be found in their text (§NEWS_QUOTE); not found / not fetched fails (never "inconclusive PASS").
//  (5) the licence line: the shown source files carry no GPL header (§LICENCE_CHECK).
// Usage (headless; no DBus session): env -u DBUS_SESSION_BUS_ADDRESS xvfb-run -a env OOTB=<bim-ootb at origin/main> node facts.js
'use strict';
const fs = require('fs'), path = require('path'), os = require('os'), { spawnSync } = require('child_process');
const LINES = require('./lines.js'), BC = path.resolve(__dirname, '..', '..'), OUT = path.join(__dirname, process.env.OUTD || 'out'), LOGS = path.join(BC, 'scripts', 'film_relay_security', 'logs_src');
const OOTB = process.env.OOTB; const L = (m) => console.log('§FACTS ' + m); const die = (m) => { console.error('§FACTS_FAIL ' + m); process.exit(1); };
if (!OOTB || !fs.existsSync(path.join(OOTB, 'erp/tests/witness_pq_seal.js'))) die('set OOTB to a bim-ootb checkout at origin/main that has erp/tests/witness_pq_seal.js (ERPSecurity §34)');
fs.mkdirSync(path.join(OUT, 'erp'), { recursive: true });
const rd = (f) => fs.readFileSync(path.join(LOGS, f), 'utf8'), lineOf = (txt, i) => txt.slice(0, i).split('\n').length;
const F = { made: new Date().toISOString(), ootb: spawnSync('git', ['-C', OOTB, 'rev-parse', '--short', 'HEAD'], { encoding: 'utf8' }).stdout.trim(), bc: spawnSync('git', ['-C', BC, 'rev-parse', '--short', 'HEAD'], { encoding: 'utf8' }).stdout.trim(), v: {}, src: {}, beats: {}, shots: {} };
// ── (1) figures ───────────────────────────────────────────────────────────────────────────────────────────────────────────
function fig(name, file, re, g, opt) { const t = rd(file), m = re.exec(t); if (!m && opt) { F.v[name] = ''; F.src[name] = file + ' (absent)'; L('fig ' + name + ' absent in ' + file + ' (optional)'); return; } if (!m) die('figure ' + name + ': no match of ' + re + ' in ' + file); F.v[name] = String(m[g || 1]); F.src[name] = file + ':' + lineOf(t, m.index); L('fig ' + name + '=' + F.v[name] + '  <- ' + F.src[name]); }
function count(name, file, re) { const t = rd(file), n = (t.match(re) || []).length; F.v[name] = String(n); F.src[name] = file + ' (count of ' + re + ')'; L('fig ' + name + '=' + n + '  <- ' + F.src[name]); }
const KG = 'pq_witness_keygrant_1024.log', KK = 'pq_witness_kemkey_1024.log', SL = 'pq_witness_seal.log', TN = 'pq_team_so_browser_1024.log', TO = 'pq_team_so_browser_origin_main.log', PC = 'pq_period_close_browser.log';
fig('pq.ctrl_grants', KG, /control classic grants (\d+), opened (\w+)/); fig('pq.ctrl_opened', KG, /control classic grants (\d+), opened (\w+)/, 2);
fig('pq.hyb_grants', KG, /hybrid grants (\d+), opened (\d+)/); fig('pq.hyb_opened', KG, /hybrid grants (\d+), opened (\d+)/, 2);
fig('pq.pq1_hybrid', KG, /PQ1 .* - (\d+) of (\d+) hybrid/); fig('pq.pq1_total', KG, /PQ1 .* - (\d+) of (\d+) hybrid/, 2);
fig('pq.m1_caught', KG, /(§PQ-MUTANT M1 .* FAILS as it must)/); fig('pq.judged', KG, /§PQ-VERDICT PASS judged=(\d+) failed=(\d+) mutants=(\d+)\/(\d+)/); fig('pq.failed', KG, /§PQ-VERDICT PASS judged=(\d+) failed=(\d+)/, 2);
fig('cost.grant_extra_bytes', KG, /§PQ_COST .*\(\+(\d+)\)/); fig('cost.enc_ms', KG, /encapsulate_ms=([\d.]+)/); fig('cost.dec_ms', KG, /decapsulate_ms=([\d.]+)/);
fig('cost.classic_bytes', KG, /classic=(\d+) hybrid=(\d+)/); fig('cost.hybrid_bytes', KG, /classic=(\d+) hybrid=(\d+)/, 2);
{ const m = /§PQ-ENV .*lib=(\S+)/.exec(rd(KG)); F.v['pq.lib'] = m ? m[1] : ''; }
fig('pq.kem_level', KG, /§PQ_COST level=ML-KEM-(\d+)/); fig('pq.older_level', KG, /PQ7 .* D (\d+) ct/); fig('cost.hybrid_older_bytes', KG, /hybrid_768=(\d+)/); fig('pq.pq7_opened', KG, /PQ7 .*attacker opened (\d+)\+(\d+)/); fig('pq.pq8_refused', KG, /PQ8 .*REFUSED by the roster \((bad-kem-ct)\)/);
fig('k.k1_v1', KK, /after visit 1: (\d+), after visit 2: (\d+)/); fig('k.k1_v2', KK, /after visit 1: (\d+), after visit 2: (\d+)/, 2);
fig('k.k3_from', KK, /PQK-K3 .*epoch (\d+) -> (\d+), grants (\d+) \(hybrid (\d+)\), attacker opened (\d+)/); fig('k.k3_to', KK, /PQK-K3 .*epoch (\d+) -> (\d+), grants (\d+) \(hybrid (\d+)\), attacker opened (\d+)/, 2);
fig('k.k3_opened', KK, /PQK-K3 .*attacker opened (\d+)/); fig('k.limit_grants', KK, /§PQK-LIMIT .*\((\d+) grant\)/);
fig('k.judged', KK, /§PQK-VERDICT PASS judged=(\d+) failed=(\d+) mutants=(\d+)\/(\d+)/); fig('k.k5a_diff', KK, /§PQK-K5a .*differing (\d+)/); fig('k.failed', KK, /§PQK-VERDICT PASS judged=(\d+) failed=(\d+)/, 2);
fig('seal.s2_hybrid', SL, /PQSEAL-S2 .*hybrid (REFUSED|OK)/); fig('seal.s2_control', SL, /PQSEAL-S2 .*ECDSA-only (OK|REFUSED)/);
fig('seal.alg', SL, /§PQSEAL period=\d+ .*alg=(\S+)/); fig('seal.sign_ms', SL, /§PQSEAL_COST .*sign_ms=(\d+)/); fig('seal.verify_ms', SL, /§PQSEAL_COST .*verify_ms_per_seal=([\d.]+)/); fig('seal.sig_bytes', SL, /§PQSEAL_COST .*slh_sig_bytes=(\d+)/);
fig('seal.judged', SL, /§PQSEAL-VERDICT PASS judged=(\d+) failed=(\d+) mutants=(\d+)\/(\d+)/); fig('seal.failed', SL, /§PQSEAL-VERDICT PASS judged=(\d+) failed=(\d+)/, 2);
count('br.green_new', TN, /🟢/g); count('br.green_old', TO, /🟢/g); count('br.grants_hybrid', TN, /§PQ_GRANT mode=hybrid/g); count('br.grants_hybrid_old', TO, /§PQ_GRANT mode=hybrid/g);
count('br.crash_new', TN, /CRASH page\.click: Timeout/g); count('br.crash_old', TO, /CRASH page\.click: Timeout/g);
count('pc.green', PC, /🟢/g); fig('pc.result', PC, /§INTEG-WIRE-RESULT (PASS|FAIL)/);
{ // PR numbers: the table of ERPSecurity.md (#3684, #3689) and the subject of the merged seal commit in the bim-ootb checkout (§34)
  const es = fs.readFileSync(path.join(BC, 'prompts', 'ERPSecurity.md'), 'utf8'); const m32 = /\| 32 \|[^\n]*\| #(\d+) \|/.exec(es), m33 = /\| 33 \|[^\n]*\| #(\d+) \|/.exec(es);
  if (!m32 || !m33) die('PR numbers of ERPSecurity §32/§33 not found in the table'); F.v['pr.keygrant'] = m32[1]; F.src['pr.keygrant'] = 'prompts/ERPSecurity.md table row 32'; F.v['pr.kemkey'] = m33[1]; F.src['pr.kemkey'] = 'prompts/ERPSecurity.md table row 33';
  const gl = spawnSync('git', ['-C', OOTB, 'log', '--format=%h %s', '-n', '400'], { encoding: 'utf8' }).stdout.split('\n'), seal = gl.find(x => /ERPSecurity §34/.test(x) && /\(#\d+\)$/.test(x));
  if (!seal) die('the merged §34 seal commit (subject "... ERPSecurity §34 ... (#n)") is not in the history of ' + OOTB); F.v['pr.seal'] = /\(#(\d+)\)$/.exec(seal)[1]; F.src['pr.seal'] = 'git log of bim-ootb: ' + seal.slice(0, 60);
  { const sub = gl.find(x => /ERPSecurity §35/.test(x)); if (!sub) die('the §35 commit is not in the history of ' + OOTB); let n = (/\(#(\d+)\)$/.exec(sub) || [])[1], st = n ? 'merged' : '';
    if (!n) { const o = spawnSync('gh', ['pr', 'list', '--repo', 'red1oon/bim-ootb', '--state', 'all', '--search', 'ERPSecurity §35', '--json', 'number,state', '--limit', '3'], { encoding: 'utf8' }); try { const a = JSON.parse(o.stdout || '[]'); if (a.length) { n = String(a[0].number); st = a[0].state.toLowerCase(); } } catch (e) { /* none */ } }
    if (!n) die('no PR number for the §35 commit'); F.v['pr.mlkem1024'] = n; F.v['pr.mlkem1024_state'] = st; F.src['pr.mlkem1024'] = 'git log of bim-ootb: ' + sub.slice(0, 60) + (st !== 'merged' ? ' / gh pr state ' + st : '')+ ''; }
  ['pr.keygrant', 'pr.kemkey', 'pr.seal', 'pr.mlkem1024', 'pr.mlkem1024_state'].forEach(k => L('fig ' + k + '=' + F.v[k] + '  <- ' + F.src[k]));
}
// ── (2) the typed lines, for real, in a pty ────────────────────────────────────────────────────────────────────────────────
const env = Object.assign({}, process.env); delete env.DBUS_SESSION_BUS_ADDRESS; env.SQLJS_DIR = env.SQLJS_DIR || '/home/red1/bim-ootb/tests/node_modules/sql.js'; env.LANG = 'C.UTF-8';
const CWD = { ootb: OOTB, bc: BC }, strip = (s) => s.replace(/\x1b\[[0-9;?]*[A-Za-z]/g, '').replace(/\r\n/g, '\n').replace(/\r/g, '').replace(/\n+$/, '');
['pq_keygrant.log', 'pq_kemkey.log', 'pq_seal.log', 'team_so.log'].forEach(f => { try { fs.unlinkSync(path.join(OOTB, f)); } catch (e) { /* absent */ } });
const wrapTerm = (s, n) => { const out = []; String(s).split('\n').forEach(l => { const a = Array.from(l); if (!a.length) out.push(''); for (let i = 0; i < a.length; i += n) out.push(a.slice(i, i + n).join('')); }); return out; };
for (const t of LINES.TYPED) {
  const t0 = Date.now(), r = spawnSync('script', ['-qec', 'stty cols ' + LINES.COLS + ' rows 24; ' + t.cmd, '/dev/null'], { cwd: CWD[t.cwd], env, encoding: 'utf8', maxBuffer: 1 << 27, timeout: 900000 });
  const out = strip(r.stdout || ''); F.beats[t.id] = { cmd: t.cmd, cwd: t.cwd, status: r.status, out, rows: wrapTerm(out, LINES.COLS), shot: t.shot, after: t.after || t.shot, hl: t.hl, secs: +((Date.now() - t0) / 1000).toFixed(1) };
  L('line ' + t.id + ' exit=' + r.status + ' secs=' + F.beats[t.id].secs + ' rows=' + F.beats[t.id].rows.length + ' $ ' + t.cmd); out.split('\n').forEach(x => L('  | ' + x.slice(0, 230)));
  if (r.status !== 0 && !(t.id === 'c5a')) die('line ' + t.id + ' exited ' + r.status);   // c5a: the witness itself ends at its known Seatbelt click timeout, but grep's own exit status is what script returns; any other non-zero is a failure
  if (!out.trim()) die('line ' + t.id + ' printed nothing (a pipeline that judged nothing)');
  F.beats[t.id].hl = t.hl = t.hl.map(h => h.replace(/\{([\w.]+)\}/g, (m, k) => { if (F.v[k] === undefined) die('highlight placeholder ' + k + ' unknown'); return F.v[k]; })); t.hl.forEach(h => { if (out.indexOf(h) < 0) die('line ' + t.id + ': highlight "' + h + '" is not in the real output'); });
}
// ── Check E: every shown line is a line of an evidence log (hex and timings masked), or derived exactly from the figures ─────────
const mask = (s) => s.replace(/[0-9a-f]{8,}/g, 'H').replace(/((?:sign|encapsulate|decapsulate|verify)\w*ms\w*=)[\d.]+/g, '$1N').replace(/\bms=\d+/g, 'ms=N');
const ALL = [KG, KK, SL, TN, TO, PC].map(f => mask(rd(f))).join('\n');   // exactly the logs the film's figures come from (the older 768-only logs are not evidence for what is shown)
const expected = {
  c5b: ['pq_team_so_browser_1024.log:' + F.v['br.green_new'], 'pq_team_so_browser_origin_main.log:' + F.v['br.green_old']],
  c7: ['(+' + F.v['cost.grant_extra_bytes'] + ')', 'encapsulate_ms=' + F.v['cost.enc_ms'], 'sign_ms=' + F.v['seal.sign_ms']]
}, E = { ok: 0, bad: 0 };
for (const id of Object.keys(F.beats)) { const b = F.beats[id], lines = b.out.split('\n');
  if (id === 'c2') { const g = spawnSync('git', ['-C', OOTB, 'show', '8b1a2a13~1:common/comm/comm_store.js'], { encoding: 'utf8', maxBuffer: 1 << 26 }).stdout; lines.forEach(x => { const code = x.replace(/^\d+:/, ''), ok = g.indexOf(code) >= 0; ok ? E.ok++ : E.bad++; L('E ' + id + (ok ? ' OK  ' : ' FAIL') + ' line of the pre-#3684 file: ' + x.slice(0, 80)); }); continue; }
  if (expected[id]) { const ok = JSON.stringify(lines) === JSON.stringify(expected[id]); ok ? E.ok++ : E.bad++; L('E ' + id + (ok ? ' OK  ' : ' FAIL') + ' output ' + JSON.stringify(lines) + ' vs the figures ' + JSON.stringify(expected[id])); continue; }
  lines.forEach(x => { const ok = ALL.indexOf(mask(x)) >= 0; ok ? E.ok++ : E.bad++; L('E ' + id + (ok ? ' OK  ' : ' FAIL') + ' line is in an evidence log: ' + x.slice(0, 110)); }); }
F.checkE = E; L('CHECK_E lines ok=' + E.ok + ' bad=' + E.bad); if (E.bad || !E.ok) die('check E failed (a shown line is in no evidence log)');
// the live runs left their own logs in the bim-ootb checkout: the verdicts and counts of THIS run must equal the evidence logs'
const live = (f) => { try { return fs.readFileSync(path.join(OOTB, f), 'utf8'); } catch (e) { die('live log ' + f + ' missing'); } }; F.live = {};
const kg = live('pq_keygrant.log'), kk = live('pq_kemkey.log'), sl = live('pq_seal.log'), ts = live('team_so.log');
F.live.pq = (/§PQ-VERDICT PASS judged=(\d+) failed=(\d+) mutants=(\d+)\/(\d+)/.exec(kg) || [])[0]; F.live.k = (/§PQK-VERDICT PASS judged=(\d+) failed=(\d+) mutants=(\d+)\/(\d+)/.exec(kk) || [])[0]; F.live.seal = (/§PQSEAL-VERDICT PASS judged=(\d+) failed=(\d+) mutants=(\d+)\/(\d+)/.exec(sl) || [])[0];
F.live.green = (ts.match(/🟢/g) || []).length; F.live.red = (ts.match(/🔴/g) || []).length; F.live.crash = (ts.match(/CRASH page\.click: Timeout/g) || []).length; F.live.grantHybrid = (ts.match(/§PQ_GRANT mode=hybrid/g) || []).length;
const eq = (a, b, what) => { const ok = String(a) === String(b); L('LIVE ' + (ok ? 'OK  ' : 'FAIL') + ' ' + what + ' live=' + a + ' evidence=' + b); if (!ok) die('live run differs from the evidence log: ' + what); };
eq(F.live.pq, (/§PQ-VERDICT PASS judged=(\d+) failed=(\d+) mutants=(\d+)\/(\d+)/.exec(rd(KG)) || [])[0], 'keygrant verdict'); eq(F.live.k, (/§PQK-VERDICT PASS judged=(\d+) failed=(\d+) mutants=(\d+)\/(\d+)/.exec(rd(KK)) || [])[0], 'kemkey verdict'); eq(F.live.seal, (/§PQSEAL-VERDICT PASS judged=(\d+) failed=(\d+) mutants=(\d+)\/(\d+)/.exec(rd(SL)) || [])[0], 'seal verdict');
eq(F.live.green, F.v['br.green_new'], 'team-so green checks'); eq(F.live.grantHybrid, F.v['br.grants_hybrid'], 'team-so PQ_GRANT hybrid lines'); eq(F.live.crash, F.v['br.crash_new'], 'the known Seatbelt click timeout'); eq(F.live.red, (rd(TN).match(/🔴/g) || []).length, 'red marks');
['pq_keygrant.log', 'pq_kemkey.log', 'pq_seal.log', 'team_so.log'].forEach(f => fs.unlinkSync(path.join(OOTB, f)));
// ── (3) the lower frames ─────────────────────────────────────────────────────────────────────────────────────────────────────
const SH = path.join(OUT, 'ootb', 'shots'); if (!fs.existsSync(SH)) die('no captures: run capture_ootb.js first (out/ootb/shots)');
Object.keys(LINES.SHOTS).forEach(n => { const p = path.join(SH, n + '.png'), j = path.join(SH, n + '.json'); if (!fs.existsSync(p) || !fs.existsSync(j)) die('capture ' + n + ' is missing'); fs.copyFileSync(p, path.join(OUT, 'erp', n + '.png'));
  const box = JSON.parse(fs.readFileSync(j, 'utf8')); F.shots[n] = { file: 'erp/' + n + '.png', caption: LINES.SHOTS[n], vw: box.vw, vh: box.vh, chip: box.chip, conflicts: box.conflicts, text: box.chip ? box.chip.text : '' }; L('shot ' + n + ' ' + box.vw + 'x' + box.vh + (box.chip ? ' chip="' + box.chip.text.slice(0, 70) + '"' : '')); });
// ── (4) the news, fetched now ─────────────────────────────────────────────────────────────────────────────────────────────────
const plain = (h) => h.replace(/<script[\s\S]*?<\/script>|<style[\s\S]*?<\/style>/g, ' ').replace(/<[^>]+>/g, ' ').replace(/&amp;/g, '&').replace(/&#x27;|&#39;|&rsquo;|&lsquo;|’|‘/g, "'").replace(/&quot;|&ldquo;|&rdquo;|“|”/g, '"').replace(/&nbsp;/g, ' ').replace(/\s+/g, ' ').replace(/ ([.,;:])/g, '$1');
const SRC = { cirg: 'https://cirg.org/statements/1/', repo: 'https://github.com/anthropics/formal-math/tree/main/lattices' }, TXT = {}; F.news = { sources: {}, quotes: [] };
for (const k of Object.keys(SRC)) { const r = spawnSync('curl', ['-sL', '-m', '40', '-w', '\n%{http_code}', SRC[k]], { encoding: 'utf8', maxBuffer: 1 << 27 }), http = (r.stdout || '').trim().split('\n').pop(); TXT[k] = plain(r.stdout || ''); F.news.sources[k] = { url: SRC[k], http, chars: TXT[k].length }; L('NEWS_FETCH ' + k + ' ' + SRC[k] + ' http=' + http + ' chars=' + TXT[k].length); if (http !== '200') die('news source ' + k + ' not readable (http ' + http + ')'); }
const Q = [['cirg', 'a quantum, quasi-polynomial-time algorithm for attacking certain module-lattice problems'], ['cirg', 'the scale of the new attack is galactic.'], ['cirg', 'Anthropic said it found no improvement in classical (non-quantum) attacks on any mainstream lattice cryptosystems of either flavor'],
  ['cirg', 'We recommend continuing the transition to post-quantum cryptography'], ['cirg', 'choose the highest security level each application can support'], ['cirg', 'hybrids that combine schemes based on different mathematical foundations'], ['cirg', 'November 30, 2026'], ['repo', 'the algorithms are not practical for the parameter sets of ML-KEM and ML-DSA']];
let nb = 0; Q.forEach(([k, q]) => { const found = TXT[k].indexOf(q) >= 0; if (!found) nb++; F.news.quotes.push({ source: k, text: q, found }); L('NEWS_QUOTE ' + (found ? 'FOUND    ' : 'NOT-FOUND') + ' [' + k + '] "' + q + '"'); }); if (nb) die(nb + ' quoted sentence(s) are not in the fetched sources');
// ── (5) the licence line must be true for the files the film shows ──────────────────────────────────────────────────────────
const SHOWN = ['common/comm/comm_store.js', 'common/tests/witness_pq_keygrant.js', 'common/tests/witness_pq_kemkey.js', 'erp/tests/witness_pq_seal.js', 'erp/tests/witness_team_so.js', 'erp/tests/poc_period_close_wire.js', 'erp/erp_pq_seal.js', 'erp/period_close_ui.js', 'erp/team_sync.js', 'erp/idempiere.html', 'erp/glassbowl.html'];
const gpl = SHOWN.filter(f => /GPL/.test(fs.readFileSync(path.join(OOTB, f), 'utf8'))); F.licence = { files: SHOWN.length, gpl }; L('LICENCE_CHECK shown files=' + SHOWN.length + ' with a GPL header=' + gpl.length + (gpl.length ? ' ' + gpl.join(',') : '') + ' (LICENSE of bim-ootb says: ' + fs.readFileSync(path.join(OOTB, 'LICENSE'), 'utf8').split('\n')[0] + ')');
if (gpl.length) die('a shown file carries a GPL header; the licence line must say so (extend cards.js)');
fs.writeFileSync(path.join(OUT, 'facts.json'), JSON.stringify(F, null, 1)); L('wrote ' + path.join(OUT, 'facts.json') + ' figures=' + Object.keys(F.v).length + ' lines=' + Object.keys(F.beats).length + ' shots=' + Object.keys(F.shots).length + ' ootb=' + F.ootb + ' bc=' + F.bc);
L('FACTS_VERDICT PASS checkE=' + E.ok + '/0 live-equals-evidence news=' + Q.length + '/' + Q.length);
