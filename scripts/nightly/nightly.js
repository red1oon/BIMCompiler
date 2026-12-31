#!/usr/bin/env node
// ⚠ DO NOT REMOVE — bim-compiler prompts/WITNESS_INTERFACE_FRAMEWORK.md §NIGHTLY: the private regression run, in idle time. Read the run's logs, not its exit code.
// Implementing §NIGHTLY — Witness: N1-N5 (`node nightly.js selftest`, each with its falsifier).
// Subcommands: due (cron, every 15 min) · run (started by due, or by hand) · notice (Claude Code SessionStart hook) · postpone <n>h|<n>d · stop · status · selftest
// Private paths come from ~/.config/bim-nightly/sets.json (never committed); state, worktrees and logs live in ~/.cache/bim-nightly/. Never commits, pushes or deploys.
'use strict';
const fs = require('fs'), path = require('path'), os = require('os'), cp = require('child_process'), crypto = require('crypto');
const HOME = os.homedir(), HERE = __dirname;
const DIR = process.env.NIGHTLY_DIR || path.join(HOME, '.cache', 'bim-nightly');
const CONF = process.env.NIGHTLY_CONF || path.join(HOME, '.config', 'bim-nightly', 'sets.json');
const STATE = () => path.join(DIR, 'state.json'), LOCK = () => path.join(DIR, 'run.lock'), MAP = () => path.join(DIR, 'map.json');
const H = 3600e3, DAY = 24 * H, WEEK = 7 * DAY, IDLE = 20 * 60e3, KEEP = 30;
const rd = (f, d) => { try { return JSON.parse(fs.readFileSync(f, 'utf8')); } catch (e) { return d; } };
const wr = (f, o) => { fs.mkdirSync(path.dirname(f), { recursive: true }); fs.writeFileSync(f + '.tmp', JSON.stringify(o, null, 1)); fs.renameSync(f + '.tmp', f); };
const sh = (c, o) => cp.execSync(c, Object.assign({ encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'] }, o || {})).trim();
const iso = t => new Date(t).toISOString().replace('T', ' ').slice(0, 16) + 'Z';

// ── N1 the due rule: pure, every input given ──
function dueRule(st, now, env) {
  if (env.locked) return { go: false, why: 'a run is going (lock)' };
  // new code since the last completed run = due at the next 20 min idle (owner 2026-12-31: "each time 20 mins idle, it can do so when there is code change"); no new code = at most once a day
  if (st.last_completed && now - st.last_completed < DAY && !env.newCode && !process.env.NIGHTLY_BREAK_24H) return { go: false, why: 'last completed ' + ((now - st.last_completed) / H).toFixed(1) + ' h ago (< 24 h), no new code' };
  if (st.postpone_until && now < st.postpone_until) return { go: false, why: 'postponed until ' + iso(st.postpone_until) };
  if (env.load > env.cpus / 2) return { go: false, why: 'load ' + env.load.toFixed(1) + ' > ' + env.cpus / 2 + ' (half the CPUs)' };
  if (env.claude) return { go: false, why: 'a Claude Code session is active' };
  if (st.last_claude_seen && now - st.last_claude_seen < IDLE) return { go: false, why: 'Claude Code went idle ' + Math.round((now - st.last_claude_seen) / 60e3) + ' min ago (< 20)' };
  return { go: true, why: 'due' };
}
/** Has origin moved past the heads the last completed run judged? Asked only inside the 24 h (after it the run is due anyway). Unreadable = no. */
function newCode(st, now) {
  if (!st.last_completed || now - st.last_completed >= DAY || !st.heads) return false;
  const C = rd(CONF, {});
  return [['ootb', C.OOTB_REPO, 'main'], ['bc', C.BC_REPO, 'master']].some(([k, repo, br]) => {
    try { const h = sh('git -C ' + repo + ' ls-remote origin refs/heads/' + br, { timeout: 30000 }).split(/\s+/)[0]; return !!h && h !== st.heads[k]; } catch (e) { return false; } });
}
// ── N2 + N3 the selection: pure ──
// changed = { ootb: [files], bc: [files] } (null = no change in that repo); inputsChanged = [set names]; map = { id: ['ootb:viewer/nlp.js', 'ootb:viewer/', ...] }
function select(reg, changed, inputsChanged, map, weekly) {
  const anyCode = Object.values(changed).some(a => a && a.length), anyInput = inputsChanged.length > 0;
  if (!weekly && !anyCode && !anyInput) return { kind: 'skipped', ids: [], why: {} };
  const why = {}, add = (id, w) => { if (!why[id]) why[id] = w; };
  reg.forEach(w => {
    if (weekly) { add(w.id, 'weekly full'); return; }
    if (w.weekly) return;
    if (w.core && anyCode) { add(w.id, 'core'); return; }
    if ((w.inputs || []).some(n => inputsChanged.indexOf(n) >= 0)) { add(w.id, 'input changed: ' + (w.inputs || []).filter(n => inputsChanged.indexOf(n) >= 0).join(', ')); return; }
    const m = map[w.id];
    if (!m || !m.length) { if (anyCode) add(w.id, 'no map yet'); return; }
    const hit = Object.keys(changed).reduce((a, r) => a.concat((changed[r] || []).map(f => r + ':' + f)), []).find(f => m.some(e => e.endsWith('/') ? f.startsWith(e) : f === e));
    if (hit) add(w.id, 'touches ' + hit);
  });
  let grew = true; while (grew) { grew = false; reg.forEach(w => { if (why[w.id]) (w.needs || []).forEach(n => { if (!why[n]) { why[n] = 'needed by ' + w.id; grew = true; } }); }); }
  const order = []; const seen = {}; const visit = id => { if (seen[id]) return; seen[id] = 1; const w = reg.find(x => x.id === id); (w && w.needs || []).forEach(visit); order.push(id); };
  reg.forEach(w => { if (why[w.id]) visit(w.id); });
  return { kind: weekly ? 'weekly full' : 'impacted', ids: order, why: why };
}
// ── N4 verdicts and the diff: pure ──
function verdictOf(out, code, expect, timedOut) {
  if (timedOut) return 'TIMEOUT';
  const L = String(out).split('\n').filter(l => /VERDICT|§RESULT|§ALLWITNESS|^W-[A-Z0-9-]+ (PASS|FAIL)|verdict=|ALL PASS|^(FAIL|PASS) —/.test(l));
  const last = L[L.length - 1] || '';
  let v = !last ? 'INCONCLUSIVE' : /INCONCLUSIVE|VACUOUS/.test(last) ? 'INCONCLUSIVE' : /\bSKIP\b(?!=)/.test(last) ? 'SKIP' : /FAIL/.test(last) && !/fails=0\b|FAIL=0\b/.test(last) ? 'FAIL' : /PASS/.test(last) ? 'PASS' : 'INCONCLUSIVE';
  if (v === 'PASS' && code !== 0) v = 'FAIL';
  if (expect === 'FAIL') v = v === 'FAIL' ? 'PASS' : v === 'PASS' ? 'FAIL' : v;   // a BREAK run must fail
  return v;
}
function splitRunner(out) {   // the Modeller runner's own per-witness lines: "PASS  witness_x (…)" / "FAIL  witness_x (…)"
  const r = {}; String(out).split('\n').forEach(l => { const m = /^(PASS|FAIL|ENV|SKIP)\s+(witness_\S+)/.exec(l); if (m) r[m[2]] = m[1] === 'ENV' ? 'SKIP' : m[1]; }); return r;
}
// each check line a witness prints ("§UATCK A … PASS {…}", "§UATCH V viewer: … FAIL") is its own result, so one known failing check cannot hide a new one
function splitChecks(out) {
  const r = {}; String(out).split('\n').forEach(l => { const m = /^§[A-Z][\w-]*\s+([A-Za-z][\w.'-]{0,11})\s.*?\s(PASS|FAIL)(?:\s+\{|\s*$)/.exec(l); if (m && !/VERDICT|RESULT/.test(l)) r[m[1]] = m[2]; }); return r;
}
// the file of a split runner's sub-result: a row of the entry's list (JASAD_ROADMAP §CI-NEXT item 1: tests/nightly_heavy.json), else the Modeller suite's folder
function subFile(sub, listed) { return (listed || []).find(f => path.basename(f, '.js') === sub) || 'modeller/tests/' + sub + '.js'; }
function listOf(w, root) { return w && w.list && root ? ((rd(path.join(root, w.list), {}).witnesses) || []).map(x => x.file) : []; }
function diff(prev, cur) {
  const nw = [], fixed = [], still = [], first = [];
  Object.keys(cur).sort().forEach(k => { const a = prev[k], b = cur[k];
    if (b === 'FAIL' || b === 'TIMEOUT') (a === undefined ? first : a === 'FAIL' || a === 'TIMEOUT' ? still : nw).push(k);
    else if (b === 'PASS' && (a === 'FAIL' || a === 'TIMEOUT')) fixed.push(k); });
  return { nw: nw, fixed: fixed, still: still, first: first };
}
// ── N6 the trace: a failing witness names its own owner (its header cites prompts/<FILE>.md §<section>): pure ──
function ownersOf(text) {
  const head = String(text).split('\n').slice(0, 25).join('\n'), r = [], seen = {};
  (head.match(/prompts\/[A-Za-z0-9_\/.-]+\.md(?:\s*§\s*[\w.'-]*\w)?/g) || []).forEach(m => { const k = m.replace(/\s+/g, ' '); if (!seen[k]) { seen[k] = 1; r.push(k); } });
  return r;
}
// one witness command, at low priority (a session may start while a run is going): its folder, its time limit and room for its whole output
function runOne(cmd, cwd, seconds, env) {
  return cp.spawnSync('nice', ['-n', '19', 'bash', '-c', cmd], { cwd: cwd, encoding: 'utf8', timeout: seconds * 1000, maxBuffer: 256e6, env: env });
}
function firstFail(out) { const l = String(out).split('\n').find(x => /(^|\s)(§FAIL|FAIL |❌)/.test(x) && !/VERDICT|§ALLWITNESS/.test(x)); return l ? l.trim().slice(0, 300) : null; }
// ── N5 the session notice: pure (returns the text and the state marks to set) ──
function noticeRule(st, now, running) {
  if (running) { const el = Math.round((now - running.started) / 60e3), left = st.last_duration ? Math.max(1, Math.round((st.last_duration - (now - running.started)) / 60e3)) : null;
    return { text: 'Regression run (§NIGHTLY) is running since ' + iso(running.started) + ' (' + el + ' min' + (left ? ', ~' + left + ' min left' : '') + '). Tell the owner; if they say "stop regression", run: node ' + path.join(HERE, 'nightly.js') + ' stop', set: {} }; }
  if (st.result_line && st.reported !== st.last_completed) return { text: 'Regression run (§NIGHTLY) finished: ' + st.result_line + ' — tell the owner in one line.', set: { reported: st.last_completed } };
  const due = !st.last_completed || now - st.last_completed >= DAY, postponed = st.postpone_until && now < st.postpone_until;
  if (due && !postponed && st.asked !== (st.last_completed || 0)) {
    const ago = st.last_completed ? ((now - st.last_completed) / H).toFixed(0) + ' h ago' : 'never';
    return { text: 'Regression run (§NIGHTLY) is DUE (last completed ' + ago + '). Ask the owner ONCE, in one line: how long to postpone (e.g. "postpone 6h" / "postpone 2d"), or let it start when every Claude Code terminal has been idle for 20 min (open terminals are fine). On their answer run: node ' + path.join(HERE, 'nightly.js') + ' postpone <n>h|<n>d', set: { asked: st.last_completed || 0 } };
  }
  return { text: '', set: {} };
}

// ── the machine side ──
// §NIGHTLY-IDLE (owner 2026-12-14: terminals stay open while the owner sleeps; they sit idle): a Claude Code session counts only when it is ACTIVE.
// Active = a session transcript, or a background agent / task output, written within IDLE, or the shared browser / GPU lock held by someone.
const ACT_DIRS = () => (process.env.NIGHTLY_ACTIVITY_DIRS || [path.join(HOME, '.claude', 'projects'), '/tmp/claude-' + process.getuid()].join(':')).split(':');
const BROWSER_LOCK = process.env.NIGHTLY_BROWSER_LOCK || ('/tmp/claude-' + process.getuid() + '/browser.lock');
const GPU_LOCK = process.env.NIGHTLY_GPU_LOCK || ('/tmp/claude-' + process.getuid() + '/gpu.lock');
function lockHeld(f) { if (!fs.existsSync(f)) return false; try { sh('flock -n ' + JSON.stringify(f) + ' true'); return false; } catch (e) { return true; } }
function claudeActive(idleMin) {
  const m = Math.max(1, Math.round((idleMin || IDLE / 60e3)));
  for (const d of ACT_DIRS()) {
    if (!fs.existsSync(d)) continue;
    let hit = '';
    try { hit = sh('find ' + JSON.stringify(d) + ' -maxdepth 6 \\( -name "*.jsonl" -o -name "*.output" \\) -mmin -' + m + ' -print -quit 2>/dev/null || true'); } catch (e) { hit = ''; }
    if (hit) return { active: true, why: 'Claude Code activity < ' + m + ' min (' + path.basename(hit) + ')' };
  }
  if (lockHeld(BROWSER_LOCK)) return { active: true, why: 'browser lock held' };
  if (lockHeld(GPU_LOCK)) return { active: true, why: 'GPU lock held' };
  return { active: false, why: '' };
}
function lockInfo() { const l = rd(LOCK(), null); if (!l) return null; try { process.kill(l.pid, 0); return l; } catch (e) { return null; } }
function conf() { const c = rd(CONF, null); if (!c) throw new Error('§NIGHTLY no private config at ' + CONF); return c; }
function hashSet(p) {   // content hash of every file under a set (a file or a folder)
  const h = crypto.createHash('sha256'); const walk = f => { let s; try { s = fs.statSync(f); } catch (e) { return; }
    if (s.isDirectory()) fs.readdirSync(f).sort().forEach(n => walk(path.join(f, n))); else { h.update(f + '\0'); h.update(fs.readFileSync(f)); } };
  walk(p); return h.digest('hex').slice(0, 16);
}
function log(f, s) { fs.appendFileSync(f, s + '\n'); }

function cmdDue() {
  fs.mkdirSync(DIR, { recursive: true });
  const st = rd(STATE(), {}), now = Date.now(), act = claudeActive(), claude = act.active;
  if (claude) { st.last_claude_seen = now; wr(STATE(), st); }
  const r = dueRule(st, now, { locked: !!lockInfo(), load: os.loadavg()[0], cpus: os.cpus().length, claude: claude, newCode: newCode(st, now) });
  log(path.join(DIR, 'due.log'), iso(now) + ' §NIGHTLY_DUE ' + (r.go ? 'yes' : 'no ' + r.why + (act.why ? ' [' + act.why + ']' : '')));
  if (!r.go) return;
  fs.mkdirSync(path.dirname(BROWSER_LOCK), { recursive: true });
  const child = cp.spawn('flock', ['-n', BROWSER_LOCK, process.execPath, path.join(HERE, 'nightly.js'), 'run'], { detached: true, stdio: 'ignore' }); child.unref();
}

function prepWorktree(repoDir, wt, ref) {
  sh('git -C ' + repoDir + ' fetch -q origin');
  if (!fs.existsSync(path.join(wt, '.git'))) sh('git -C ' + repoDir + ' worktree add -q --detach ' + wt + ' ' + ref, { env: Object.assign({}, process.env, { GIT_LFS_SKIP_SMUDGE: '1' }) });
  else sh('git -C ' + wt + ' checkout -q --detach ' + ref + ' && git -C ' + wt + ' clean -qfd', { env: Object.assign({}, process.env, { GIT_LFS_SKIP_SMUDGE: '1' }) });
  return sh('git -C ' + wt + ' rev-parse HEAD');
}
// the run's checkout borrows the main checkout's installed modules (the root's and the test folder's, where the browser lives)
function linkModules(repoDir, wt) { ['node_modules', path.join('tests', 'node_modules')].forEach(d => { const from = path.join(repoDir, d), to = path.join(wt, d); if (fs.existsSync(from) && !fs.existsSync(to)) fs.symlinkSync(from, to); }); }

// <app>/sw.js is generated, not committed (bim-ootb gen_manifest.js --sw; the deploy job and CI run the same): without it the page tests of a run meet a 404 and fail for no fault of the code
function makeWorkers(wt, L) { const g = path.join(wt, 'scripts', 'gen_manifest.js'); if (!fs.existsSync(g)) return null; let e = ''; try { sh('cd ' + wt + ' && node scripts/gen_manifest.js --sw'); } catch (x) { e = String(x.message).split('\n')[0].slice(0, 160); }
  const have = ['viewer', 'modeller', 'erp'].filter(a => fs.existsSync(path.join(wt, a, 'sw.js'))); L('§NIGHTLY_WORKERS made=' + have.length + '/3 ' + have.join(',') + (e ? ' error=' + e : '')); return have.length; }

function cmdRun() {
  fs.mkdirSync(DIR, { recursive: true });
  if (lockInfo()) { console.log('§NIGHTLY already running'); return; }
  const started = Date.now(); wr(LOCK(), { pid: process.pid, started: started });
  const C = conf(), st = rd(STATE(), {}), reg = rd(path.join(HERE, 'witnesses.json'), {}).witnesses || [];
  const RUN = path.join(DIR, 'runs', new Date(started).toISOString().replace(/[:T]/g, '-').slice(0, 16)); fs.mkdirSync(RUN, { recursive: true });
  const RL = path.join(RUN, 'run.log'); const L = s => { log(RL, s); console.log(s); };
  try {
    const WT = { ootb: path.join(DIR, 'wt-ootb'), bc: path.join(DIR, 'wt-bc') };
    const heads = { ootb: prepWorktree(C.OOTB_REPO, WT.ootb, 'origin/main'), bc: prepWorktree(C.BC_REPO, WT.bc, 'origin/master') };
    linkModules(C.OOTB_REPO, WT.ootb);
    makeWorkers(WT.ootb, L);
    const changed = {}; ['ootb', 'bc'].forEach(r => { const old = (st.heads || {})[r];
      changed[r] = !old ? ['(first run)'] : old === heads[r] ? [] : sh('git -C ' + WT[r] + ' diff --name-only ' + old + '..' + heads[r]).split('\n').filter(Boolean); });
    const sets = Object.keys(C.SETS || {}), hashes = {}; sets.forEach(n => { hashes[n] = [].concat(C.SETS[n]).map(hashSet).join('.'); });   // a set = one path or a list of input paths (never a folder the runs write into)
    const inputsChanged = sets.filter(n => (st.input_hashes || {})[n] !== hashes[n]);
    const weekly = !st.last_full || started - st.last_full >= WEEK;
    const ONLY = (process.argv.find(a => a.startsWith('--only=')) || '').slice(7).split(',').filter(Boolean);   // a supervised re-run of named witnesses: results merged, heads and the 24 h clock untouched
    const sel = ONLY.length ? (() => { const why = {}; ONLY.forEach(i => { why[i] = 'asked (--only)'; }); const o = select(reg.filter(w => why[w.id]).map(w => Object.assign({}, w, { core: true, weekly: false })), { ootb: ['x'] }, [], {}, false); o.kind = 'only'; Object.assign(o.why, why); return o; })() : select(reg, changed, inputsChanged, rd(MAP(), {}), weekly);
    L('§NIGHTLY_RUN ' + sel.kind + ' ootb ' + ((st.heads || {}).ootb || '-').slice(0, 9) + '..' + heads.ootb.slice(0, 9) + ' (' + changed.ootb.length + ' files) bc ' + ((st.heads || {}).bc || '-').slice(0, 9) + '..' + heads.bc.slice(0, 9) + ' (' + changed.bc.length + ' files) inputs changed: ' + (inputsChanged.join(', ') || 'none'));
    const results = {}, map = rd(MAP(), {});
    if (sel.kind !== 'skipped') {
      try { sh('rm -rf ' + path.join(RUN, 'pack') + ' && mkdir -p ' + path.join(RUN, 'pack') + ' && cd ' + path.join(RUN, 'pack') + ' && unzip -q -o ' + C.VARS.UAT_PACK); } catch (e) { L('§NIGHTLY pack unzip failed: ' + e.message.split('\n')[0]); }
      const V = Object.assign({}, C.VARS, { RUN: RUN, OOTB: WT.ootb, BC: WT.bc });
      sel.ids.forEach(id => {
        const w = reg.find(x => x.id === id); if (!w) return;
        const cmd = w.cmd.replace(/\$\{(\w+)\}/g, (m, k) => V[k] !== undefined ? V[k] : m);
        const cov = path.join(RUN, 'cov', id); fs.mkdirSync(cov, { recursive: true });
        const t0 = Date.now(); let out = '', code = 0, timedOut = false;
        const r = runOne(cmd, WT[w.repo], w.timeout || 900, Object.assign({}, process.env, { NODE_PATH: path.join(C.BC_REPO, 'node_modules'), NODE_V8_COVERAGE: cov, LOG: path.join(RUN, id + '.detail.log') }));
        out = (r.stdout || '') + (r.stderr || ''); code = r.status === null ? -1 : r.status; timedOut = !!(r.error && r.error.code === 'ETIMEDOUT') || r.signal === 'SIGTERM';
        fs.writeFileSync(path.join(RUN, id + '.log'), out);
        const v = verdictOf(out, code, w.expect, timedOut); results[id] = v;
        if (w.split) Object.entries(splitRunner(out)).forEach(([k, s]) => { results[id + ':' + k] = s; });
        else Object.entries(splitChecks(out)).forEach(([k, s]) => { results[id + ':' + k] = w.expect === 'FAIL' ? 'INFO' : s; });   // a BREAK run's checks are meant to fail: kept as information only
        // the map: the source files its Node processes executed + the app folders it serves
        const files = new Set((w.dirs || []).map(d => w.repo + ':' + d));
        try { fs.readdirSync(cov).forEach(f => { (rd(path.join(cov, f), {}).result || []).forEach(s => { const u = String(s.url || '');
          ['ootb', 'bc'].forEach(rp => { const pre = 'file://' + WT[rp] + '/'; if (u.startsWith(pre) && u.indexOf('/node_modules/') < 0) files.add(rp + ':' + u.slice(pre.length)); }); }); }); } catch (e) {}
        sh('rm -rf ' + cov);
        map[id] = Array.from(files).sort();
        L('§NIGHTLY_WITNESS ' + id + ' ' + v + ' ' + Math.round((Date.now() - t0) / 1000) + ' s (' + sel.why[id] + ') map=' + map[id].length);
      });
      wr(MAP(), map);
    }
    const prev = st.results || {}, merged = Object.assign({}, prev, results), d = diff(prev, results);
    const unreg = (() => { try { const known = new Set(reg.map(w => (/(\S*witness_[\w.]+\.(js|py))/.exec(w.cmd) || [])[1]).filter(Boolean));
      const all = sh('cd ' + WT.ootb + ' && git ls-files "*witness_*.js" | grep -v node_modules || true').split('\n').filter(Boolean).concat(sh('cd ' + WT.bc + ' && git ls-files "*witness_*.py" "*witness_*.js" || true').split('\n').filter(Boolean));
      reg.forEach(w => listOf(w, WT[w.repo]).forEach(f => known.add(f)));
      return all.filter(f => !known.has(f)).length; } catch (e) { return '?'; } })();
    // N6 triage: every failing result traced to its witness file, its log, its first failing line and the prompts file(s) its header names
    const triage = d.nw.concat(d.still, d.first).map(k => {
      const [id, sub] = k.split(':'), w = reg.find(x => x.id === id) || {};
      const wf = sub && /^witness_/.test(sub) ? subFile(sub, listOf(w, WT[w.repo || 'ootb'])) : ((/(\S*witness_[\w.]+\.(?:js|py))/.exec(w.cmd || '') || [])[1] || null);
      const repo = w.repo || 'ootb', abs = wf ? path.join(WT[repo], wf) : null;
      let owners = []; try { if (abs) owners = ownersOf(fs.readFileSync(abs, 'utf8')); } catch (e) {}
      let ff = null; try { const lg = fs.readFileSync(path.join(RUN, id + '.log'), 'utf8'); ff = sub && /^witness_/.test(sub) ? (lg.split('\n').find(l => l.indexOf(sub) >= 0 && /^FAIL/.test(l)) || '').trim().slice(0, 300) : firstFail(lg); } catch (e) {}
      return { result: k, class: d.nw.indexOf(k) >= 0 ? 'NEW FAIL' : d.still.indexOf(k) >= 0 ? 'STILL FAILING' : 'FIRST SEEN', repo: repo, witness: wf, owners: owners, first_fail: ff, log: path.join(RUN, id + '.log'),
        range: { ootb: ((st.heads || {}).ootb || '') + '..' + heads.ootb, bc: ((st.heads || {}).bc || '') + '..' + heads.bc } };
    });
    if (sel.kind !== 'skipped') wr(path.join(RUN, 'triage.json'), { run: RUN, kind: sel.kind, items: triage });
    const done = Date.now();
    const line = sel.kind === 'skipped' ? 'skipped: no new commits and no changed input since ' + (st.last_completed ? iso(st.last_completed) : 'never')
      : sel.kind + ': ' + Object.keys(results).filter(k => k.indexOf(':') < 0).length + ' witnesses (' + Object.values(results).filter(v => v === 'PASS').length + ' PASS) · NEW FAIL ' + d.nw.length + ' · FIXED ' + d.fixed.length + ' · STILL FAILING ' + d.still.length;
    const block = ['=== ' + iso(started) + ' — ' + line,
      '    commits: ootb ' + ((st.heads || {}).ootb || '-').slice(0, 9) + '..' + heads.ootb.slice(0, 9) + ' (' + changed.ootb.length + ' files), bc ' + ((st.heads || {}).bc || '-').slice(0, 9) + '..' + heads.bc.slice(0, 9) + ' (' + changed.bc.length + ' files); inputs changed: ' + (inputsChanged.join(', ') || 'none')]
      .concat(sel.kind === 'skipped' ? [] : [
        '    NEW FAIL: ' + (d.nw.join(', ') || 'none') + (d.nw.length ? '  (appeared in the commit range above)' : ''),
        '    FIXED: ' + (d.fixed.join(', ') || 'none'),
        '    STILL FAILING: ' + (d.still.join(', ') || 'none'),
        '    first seen failing (no earlier result to compare): ' + (d.first.join(', ') || 'none'),
        '    not PASS otherwise: ' + (Object.keys(results).filter(k => ['INCONCLUSIVE', 'SKIP'].indexOf(results[k]) >= 0).map(k => k + '=' + results[k]).join(', ') || 'none'),
        '    owners: ' + (triage.filter(t => t.class !== 'FIRST SEEN').map(t => t.result + ' -> ' + (t.owners[0] || 'no prompts file in its header')).join(' | ') || 'none') + '  (full list: triage.json; resume nightly = prompts/NIGHTLY_RESUME.md)',
        '    unregistered witness files: ' + unreg + ' · minutes: ' + Math.round((done - started) / 60e3) + ' · logs: ' + RUN]);
    writeSummary(C.SUMMARY, block);
    if (sel.kind === 'only') { st.results = merged; wr(STATE(), st); L('§NIGHTLY_DONE ' + line); return; }
    Object.assign(st, { last_completed: done, heads: heads, input_hashes: hashes, results: merged, result_line: line, last_duration: done - started });
    if (sel.kind === 'weekly full') st.last_full = done;
    wr(STATE(), st); L('§NIGHTLY_DONE ' + line);
  } catch (e) { L('§NIGHTLY_ERROR ' + (e && e.stack || e)); }
  finally { try { fs.unlinkSync(LOCK()); } catch (e) {} }
}
function writeSummary(f, block) {
  const old = fs.existsSync(f) ? fs.readFileSync(f, 'utf8') : '';
  const runs = old.split(/\n(?==== )/).filter(s => s.trim());
  fs.mkdirSync(path.dirname(f), { recursive: true });
  fs.writeFileSync(f, [block.join('\n')].concat(runs).slice(0, KEEP).join('\n') + '\n');
  try { const repo = sh('git -C ' + path.dirname(f) + ' rev-parse --show-toplevel'), ex = path.join(repo, '.git', 'info', 'exclude'), rel = path.relative(repo, f);
    if (!fs.readFileSync(ex, 'utf8').split('\n').includes(rel)) fs.appendFileSync(ex, '\n' + rel + '\n'); } catch (e) {}
}
function cmdNotice() {
  const st = rd(STATE(), null); if (!st && !fs.existsSync(CONF)) return;
  const s = st || {}, r = noticeRule(s, Date.now(), lockInfo());
  if (r.text) { console.log(r.text); if (Object.keys(r.set).length) wr(STATE(), Object.assign(s, r.set)); }
}
function cmdPostpone(a) {
  const m = /^(\d+(?:\.\d+)?)\s*([hd])$/i.exec(String(a || '')); if (!m) { console.log('usage: nightly.js postpone <n>h|<n>d'); process.exit(1); }
  const st = rd(STATE(), {}); st.postpone_until = Date.now() + Number(m[1]) * (m[2].toLowerCase() === 'd' ? DAY : H); wr(STATE(), st);
  console.log('§NIGHTLY postponed until ' + iso(st.postpone_until));
}
function cmdStop() { const l = lockInfo(); if (!l) { console.log('§NIGHTLY not running'); return; } try { process.kill(-l.pid, 'SIGTERM'); } catch (e) { process.kill(l.pid, 'SIGTERM'); } try { fs.unlinkSync(LOCK()); } catch (e) {} console.log('§NIGHTLY stopped pid ' + l.pid); }
function cmdStatus() { const st = rd(STATE(), {}), l = lockInfo(); console.log(JSON.stringify({ running: l, last_completed: st.last_completed && iso(st.last_completed), postpone_until: st.postpone_until && iso(st.postpone_until), last_full: st.last_full && iso(st.last_full), result: st.result_line }, null, 1)); }

// ── N1-N5 with their falsifiers ──
function selftest() {
  let pass = 0, fail = 0; const ok = (id, c, m) => { if (c) pass++; else fail++; console.log((c ? 'PASS ' : 'FAIL ') + id + ' ' + m); };
  const now = 1e13, env = { locked: false, load: 1, cpus: 20, claude: false };
  const due = (st, e) => dueRule(st, now, Object.assign({}, env, e || {}));
  ok('N1a', !due({ last_completed: now - 23 * H }).go, '< 24 h -> no start: ' + due({ last_completed: now - 23 * H }).why);
  ok('N1b', !due({ last_completed: now - 25 * H, postpone_until: now + H }).go, 'postponed -> no start');
  ok('N1c', !due({ last_completed: now - 25 * H }, { locked: true }).go, 'locked -> no start');
  ok('N1d', !due({ last_completed: now - 25 * H }, { load: 15 }).go, 'load > half the CPUs -> no start');
  ok('N1e', !due({ last_completed: now - 25 * H }, { claude: true }).go && !due({ last_completed: now - 25 * H, last_claude_seen: now - 5 * 60e3 }).go, 'a Claude session active, or active 5 min ago -> no start');
  { const td = fs.mkdtempSync(path.join(os.tmpdir(), 'nact-')), f = path.join(td, 's.jsonl'); fs.writeFileSync(f, '{}');
    const save = process.env.NIGHTLY_ACTIVITY_DIRS; process.env.NIGHTLY_ACTIVITY_DIRS = td;
    const fresh = claudeActive(20).active; const old = new Date(Date.now() - 40 * 60e3); fs.utimesSync(f, old, old); const stale = claudeActive(20).active;
    if (save === undefined) delete process.env.NIGHTLY_ACTIVITY_DIRS; else process.env.NIGHTLY_ACTIVITY_DIRS = save; fs.rmSync(td, { recursive: true, force: true });
    ok('N1g', fresh && !stale, 'a transcript written now -> active; the same file 40 min old (terminal open but idle) -> idle'); }
  ok('N1f', due({ last_completed: now - 25 * H, last_claude_seen: now - 25 * 60e3 }).go && due({}).go, 'all clear (or never run) -> start');
  ok('N1h', due({ last_completed: now - 2 * H }, { newCode: true }).go && !due({ last_completed: now - 2 * H }, { newCode: false }).go && !due({ last_completed: now - 2 * H }, { newCode: true, claude: true }).go, 'new code -> due inside 24 h, but never beside an active session');
  { const td = fs.realpathSync(fs.mkdtempSync(path.join(os.tmpdir(), 'nrun-')));
    const r = runOne('pwd; nice; head -c 3000000 /dev/zero | tr "\\0" x', td, 60, process.env), slow = runOne('sleep 30', td, 1, process.env), out = String(r.stdout);
    ok('N8a', out.split('\n')[0] === td && out.split('\n')[1] === '19' && out.length > 3000000 && r.status === 0, 'a witness runs in its own folder, at nice 19, with 3 MB of output kept: ' + out.split('\n').slice(0, 2).join(' ') + ' bytes=' + out.length + ' status=' + r.status);
    ok('N8b', !!slow.error && slow.error.code === 'ETIMEDOUT', 'a witness over its limit is stopped'); fs.rmSync(td, { recursive: true, force: true }); }
  const reg = [{ id: 'chain', core: true, inputs: ['SHED'] }, { id: 'cost', core: true, needs: ['chain'] }, { id: 'nl', }, { id: 'mod' }, { id: 'eight', weekly: true, core: true }];
  const map = { nl: ['ootb:viewer/nlp.js', 'ootb:viewer/tests/witness_nlp_theme.js'], mod: ['ootb:modeller/'] };
  const s0 = select(reg, { ootb: [], bc: [] }, [], map, false);
  ok('N2a', s0.kind === 'skipped' && s0.ids.length === 0, 'equal heads + equal inputs + no weekly -> skipped, nothing run');
  const s1 = select(reg, { ootb: [], bc: [] }, ['SHED'], map, false);
  ok('N2b', s1.ids.join() === 'chain', 'one changed input (SHED), no commit -> only the witness that reads it: ' + s1.ids.join());
  const s2 = select(reg, { ootb: ['viewer/nlp.js'], bc: [] }, [], map, false);
  ok('N3a', s2.ids.indexOf('nl') >= 0 && s2.ids.indexOf('mod') < 0 && s2.ids.indexOf('chain') >= 0 && s2.ids.indexOf('eight') < 0, 'viewer/nlp.js -> its mapped witness + the core; not the modeller-only one, not the weekly one: ' + s2.ids.join());
  ok('N3b', select([{ id: 'cost', needs: ['chain'] }, { id: 'chain' }], { ootb: ['x.js'], bc: [] }, [], { cost: ['ootb:x.js'], chain: ['ootb:y.js'] }, false).ids.join() === 'chain,cost', 'a selected witness pulls what it needs, run first');
  ok('N3c', select(reg, { ootb: ['a'], bc: [] }, [], {}, false).ids.indexOf('nl') >= 0, 'no map yet -> it runs (conservative)');
  ok('N3d', select(reg, { ootb: [], bc: [] }, [], map, true).ids.length === reg.length, 'weekly -> everything');
  const dd = diff({ a: 'FAIL', b: 'PASS', c: 'FAIL' }, { a: 'PASS', b: 'FAIL', c: 'FAIL', e: 'INCONCLUSIVE', f: 'FAIL' });
  ok('N4a', dd.fixed.join() === 'a' && dd.nw.join() === 'b' && dd.still.join() === 'c' && dd.first.join() === 'f', 'FAIL->PASS = FIXED, PASS->FAIL = NEW FAIL, FAIL->FAIL = STILL, never seen -> first seen (not NEW)');
  const ck = splitChecks('§UATCK K1a the manifest states what its chain run read FAIL {"x":1}\n§UATCK A a run equal to the proven one: all four rows PASS PASS {"v":1}\n§UATCK_VERDICT FAIL judged=6 fails=1\n§UATCH V viewer: the same cost FAIL');
  ok('N4c', ck.K1a === 'FAIL' && ck.A === 'PASS' && ck.V === 'FAIL' && Object.keys(ck).length === 3, 'each check line is its own result (K1a FAIL, A PASS, V FAIL; the verdict line is not a check): ' + JSON.stringify(ck));
  ok('N4b', verdictOf('nothing here', 0) === 'INCONCLUSIVE' && verdictOf('§UATCH_VERDICT PASS judged=8 fails=0', 0) === 'PASS' && verdictOf('§UATCH_VERDICT FAIL judged=8 fails=5 (BREAK: M, C, D and V must FAIL)', 1, 'FAIL') === 'PASS'
    && verdictOf('§ALLWITNESS PASS=126 FAIL=17', 1) === 'FAIL' && verdictOf('§WITNESS_X pass=21 fail=0 inconclusive=1 verdict=INCONCLUSIVE', 2) === 'INCONCLUSIVE' && verdictOf('', 0, null, true) === 'TIMEOUT'
    && verdictOf('§ALLWITNESS PASS=127 FAIL=17 ENV=9 SKIP=4 of 157', 1) === 'FAIL' && verdictOf('§ALLWITNESS PASS=150 FAIL=0 ENV=9 SKIP=4 of 157', 0) === 'PASS' && verdictOf('§UATSRC SKIP no private Shed set', 0) === 'INCONCLUSIVE',
    'a missing verdict line = INCONCLUSIVE, never PASS; a BREAK run that fails = PASS; ALLWITNESS FAIL=17 = FAIL; timeout = TIMEOUT; the runner\'s SKIP=n count is not a SKIP verdict; a skip with no verdict line judged nothing = INCONCLUSIVE');
  const st = { last_completed: now - 30 * H };
  const n1 = noticeRule(st, now, null); Object.assign(st, n1.set); const n2 = noticeRule(st, now, null);
  ok('N5a', /DUE/.test(n1.text) && n2.text === '', 'due -> one notice; the next session -> none');
  ok('N5b', noticeRule({ last_completed: now - 30 * H, postpone_until: now + 6 * H }, now, null).text === '', 'postponed -> no notice');
  ok('N5c', /running/.test(noticeRule({}, now, { started: now - 10 * 60e3 }).text), 'running -> says so');
  const rep = { last_completed: now - H, result_line: 'impacted: 9 witnesses' }; const r1 = noticeRule(rep, now, null); Object.assign(rep, r1.set);
  ok('N5d', /finished/.test(r1.text) && noticeRule(rep, now, null).text === '', 'a finished run is reported once');
  const ow = ownersOf('// ⚠ DO NOT REMOVE — W-UAT-B0 (bim-ootb prompts/PDF2BIM_VECTOR_PROBE.md §91; prompts/CAPEX_DASHBOARD.md §5.87)\n// spec prompts/CAPEX_DASHBOARD.md §5.87 again\ncode');
  ok('N6a', ow.length === 2 && ow[0] === 'prompts/PDF2BIM_VECTOR_PROBE.md §91' && ow[1] === 'prompts/CAPEX_DASHBOARD.md §5.87', 'a failing witness names its owners from its own header (deduplicated): ' + JSON.stringify(ow));
  ok('N6b', ownersOf('no header here').length === 0 && firstFail('ok\n§FAIL K1a the manifest X\n§UATCK_VERDICT FAIL') === '§FAIL K1a the manifest X', 'no citation -> no owner (said so in the summary); the first failing line, never the verdict line');
  const hv = splitRunner('PASS  witness_a  (1 s, PASS) x verdict=PASS\nSKIP  witness_b  (1 s, NO-VERDICT) x\nFAIL  witness_c  (1 s, FAIL) x\n§NIGHTLY_HEAVY listed=3 pass=1 fail=1 not_judged=1 verdict=FAIL');
  ok('N7a', hv.witness_a === 'PASS' && hv.witness_b === 'SKIP' && hv.witness_c === 'FAIL' && verdictOf('§NIGHTLY_HEAVY listed=3 pass=3 fail=0 not_judged=0 records=/x verdict=PASS', 0) === 'PASS' && verdictOf('§NIGHTLY_HEAVY listed=3 pass=2 fail=0 not_judged=1 records=/x verdict=INCONCLUSIVE', 1) === 'INCONCLUSIVE', 'the night runner\'s lines are sub-results and its summary is the entry\'s verdict');
  ok('N7b', subFile('witness_c', ['erp/tests/witness_c.js']) === 'erp/tests/witness_c.js' && subFile('witness_dxf_x', []) === 'modeller/tests/witness_dxf_x.js', 'a failing listed witness is traced to its own folder, a suite one to modeller/tests');
  { const td = fs.mkdtempSync(path.join(os.tmpdir(), 'nlink-')), a = path.join(td, 'main'), b = path.join(td, 'wt');
    fs.mkdirSync(path.join(a, 'node_modules'), { recursive: true }); fs.mkdirSync(path.join(a, 'tests', 'node_modules'), { recursive: true }); fs.mkdirSync(path.join(b, 'tests'), { recursive: true });
    linkModules(a, b); linkModules(a, b);
    ok('N7c', fs.lstatSync(path.join(b, 'node_modules')).isSymbolicLink() && fs.lstatSync(path.join(b, 'tests', 'node_modules')).isSymbolicLink(), 'the run checkout gets both module folders, twice without error'); fs.rmSync(td, { recursive: true, force: true }); }
  // falsifiers: each rule broken -> its check must fail
  process.env.NIGHTLY_BREAK_24H = '1'; ok('F1', due({ last_completed: now - 23 * H, last_claude_seen: now - H }).go, 'BREAK the 24 h rule -> N1a would start (the rule is what stops it)'); delete process.env.NIGHTLY_BREAK_24H;
  ok('F3', select(reg.map(w => Object.assign({}, w, { core: false })), { ootb: ['viewer/nlp.js'], bc: [] }, [], Object.assign({}, map, { chain: ['ootb:modeller/'], cost: ['ootb:modeller/'] }), false).ids.indexOf('chain') < 0, 'without the core flag, a modeller-mapped witness is NOT picked by viewer/nlp.js (the map is what selects)');
  console.log('§NIGHTLY_SELFTEST ' + (fail ? 'FAIL' : 'PASS') + ' ' + pass + '/' + (pass + fail)); process.exit(fail ? 1 : 0);
}

const [cmd, arg] = process.argv.slice(2);
({ due: cmdDue, run: cmdRun, notice: cmdNotice, postpone: () => cmdPostpone(arg), stop: cmdStop, status: cmdStatus, selftest: selftest }[cmd] || (() => { console.log('usage: nightly.js due|run|notice|postpone <n>h|<n>d|stop|status|selftest'); process.exit(1); }))();
