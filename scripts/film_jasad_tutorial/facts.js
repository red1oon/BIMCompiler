// ⚠ DO NOT REMOVE — JASAD tutorial series (prompts/FILM_IMMERSIVE_SOFTWARE.md "# JASAD TUTORIAL SERIES"; from scripts/film_touch_panel/facts.js): the facts of episode EP. Every command the episode TYPES is RUN here, once, on the bim-ootb tree
// named by OOTB (origin/main worktree with the dictionary built), and its own output is kept as out/epNN/cmd_<id>.log; out/epNN/facts.json holds what narr.js and cards.js read; guard.js re-reads the raw logs on its own.
// A command is { id, typed, run?, pre?, post? }: `typed` is what the strip shows; `run` is what is executed when it differs (stated in the log); `pre` / `post` are scratch steps around it. The editor's own facts are the §FILM_SHOT lines
// of out/epNN/shots_vsc.log (shoot_vsc.sh runs BEFORE this). Usage: EP=NN OOTB=<tree> node facts.js. READ out/epNN/facts.log.
'use strict';
const fs = require('fs'), path = require('path'), cp = require('child_process');
const Cm = require('./common.js'), ep = Cm.ep, OUT = Cm.OUT, ROOT = path.resolve(process.env.OOTB);
const say = l => { console.log(l); fs.appendFileSync(path.join(OUT, 'facts.log'), l + '\n'); }; fs.writeFileSync(path.join(OUT, 'facts.log'), '');
const bash = (c, cwd) => cp.spawnSync('bash', ['-c', c], { cwd, encoding: 'utf8', maxBuffer: 64 << 20 });
const rowsOf = l => { const m = /^(\d+) row\(s\)/.exec(l.filter(x => /^\d+ row\(s\)/.test(x)).pop() || ''); return m ? +m[1] : null; };
const F = { ep: Cm.EPN, head: cp.execFileSync('git', ['-C', ROOT, 'rev-parse', 'HEAD'], { encoding: 'utf8' }).trim(), cmds: {} };
for (const c of ep.cmds || []) { const t0 = Date.now(); if (c.pre) bash(c.pre, ROOT); const r = bash('nice -n 19 ionice -c3 ' + (c.run || c.typed), ROOT), out = (r.stdout || '') + (r.stderr || ''); if (c.post) bash(c.post, ROOT);
  fs.writeFileSync(path.join(OUT, 'cmd_' + c.id + '.log'), '$ ' + c.typed + '\n' + (c.run && c.run !== c.typed ? '(executed as: ' + c.run + ')\n' : '') + out + '§EXIT ' + r.status + '\n');
  const lines = out.split('\n').filter(Boolean); F.cmds[c.id] = { typed: c.typed, exit: r.status, ms: Date.now() - t0, shown: lines, rows: rowsOf(lines) }; say('§FACT_CMD id=' + c.id + ' exit=' + r.status + ' ms=' + (Date.now() - t0) + ' lines=' + lines.length + ' rows=' + F.cmds[c.id].rows); }
// the editor's own facts: every §FILM_SHOT line of the editor shoot
const sv = fs.existsSync(path.join(OUT, 'shots_vsc.log')) ? fs.readFileSync(path.join(OUT, 'shots_vsc.log'), 'utf8') : ''; F.shots = {};
sv.split('\n').forEach(l => { const m = /^§FILM_SHOT name=(\S+) (.*)$/.exec(l); if (m) F.shots[m[1]] = JSON.parse(m[2]); }); say('§FACT_SHOTS ' + Object.keys(F.shots).join(','));
// the guide link (HOUSE STYLE: always give a guide link, checked): the page and the anchor were checked once for the series (shared.js)
const S = JSON.parse(fs.readFileSync(path.join(Cm.SHARED, 'shared.json'), 'utf8')), anc = S.guide[ep.guideAnchor || 'a44'];
F.guide = { url: S.guide.url + '#' + anc, http: S.guide.http, anchor: anc && S.guide.anchors.includes(anc) ? 'Y' : 'N' }; say('§FILM_GUIDE url=' + F.guide.url + ' http=' + F.guide.http + ' anchor=' + F.guide.anchor);
if (ep.facts) ep.facts(F, { ROOT, OUT, say, bash, rowsOf, fs, path, sv });
fs.writeFileSync(path.join(OUT, 'facts.json'), JSON.stringify(F, null, 1)); say('§FACTS ep=' + Cm.EPN + ' head=' + F.head.slice(0, 9) + ' cmds=' + Object.keys(F.cmds).join(',') + ' shots=' + Object.keys(F.shots).length);
