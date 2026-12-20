// ⚠ DO NOT REMOVE — JASAD tutorial series (prompts/FILM_IMMERSIVE_SOFTWARE.md "# JASAD TUTORIAL SERIES"): the facts every episode's LAST CARD and guide link share, run ONCE per series on the bim-ootb tree named by OOTB
// (origin/main worktree): the dictionary build (its time and size are the measured cost), the four witnesses of the code dictionary (their own last line is the credential), and the guide link check (HTTP 200 + anchors).
// Output: out/shared/shared.json, out/shared/cmd_*.log, out/shared/shared.log. Usage: OOTB=<tree> node shared.js. READ out/shared/shared.log.
'use strict';
const fs = require('fs'), path = require('path'), cp = require('child_process'), https = require('https');
const OUT = path.join(__dirname, 'out', 'shared'), ROOT = path.resolve(process.env.OOTB); fs.mkdirSync(OUT, { recursive: true });
const say = l => { console.log(l); fs.appendFileSync(path.join(OUT, 'shared.log'), l + '\n'); }; fs.writeFileSync(path.join(OUT, 'shared.log'), '');
const sh = (id, typed) => { const t0 = Date.now(), r = cp.spawnSync('bash', ['-c', 'nice -n 19 ionice -c3 ' + typed], { cwd: ROOT, encoding: 'utf8', maxBuffer: 64 << 20 }), out = (r.stdout || '') + (r.stderr || '');
  fs.writeFileSync(path.join(OUT, 'cmd_' + id + '.log'), '$ ' + typed + '\n' + out + '§EXIT ' + r.status + '\n'); say('§SHARED_CMD id=' + id + ' exit=' + r.status + ' ms=' + (Date.now() - t0)); return { exit: r.status, ms: Date.now() - t0, lines: out.split('\n').filter(Boolean) }; };
(async () => {
  const head = cp.execFileSync('git', ['-C', ROOT, 'rev-parse', 'HEAD'], { encoding: 'utf8' }).trim(), S = { head };
  const d = sh('dict', 'node devtools/code-facts/code-facts.js dict');
  S.dict = { ms: d.ms, exit: d.exit, total: d.lines.filter(l => /^§CODE_DICT app=viewer\+modeller\+erp /.test(l)).pop() || '', out: d.lines.filter(l => /^§CODE_DICT_OUT /.test(l)).pop() || '' };
  S.dict.bytes = +((/bytes=(\d+)/.exec(S.dict.out) || [])[1]);
  const wv = (id, file, re, keep) => { const r = sh(id, 'node ' + file), l = r.lines.filter(x => re.test(x)).pop() || ''; return keep.map(k => (new RegExp('(?:^|\\s)(' + k + '=\\S+)').exec(l) || [])[1]).filter(Boolean).join(' '); };
  S.witness = { outline: 'W-CODE-DICT-OUTLINE ' + wv('w_outline', 'scripts/tests/witness_code_dict_outline.js', /^§CODE_DICT_OUTLINE_W /, ['functions', 'text_miss', 'order_bad', 'red', 'verdict']),
    calls: 'W-CODE-DICT-CALLS ' + wv('w_calls', 'scripts/tests/witness_code_dict_calls.js', /^§CODE_DICT_CALLS_W /, ['caller_miss', 'target_miss', 'planted', 'red', 'verdict']),
    panel: 'W-CODEFACTS-PANEL ' + wv('w_panel', 'devtools/vscode/code-facts/tests/witness_codefacts_panel.js', /^§CODEFACTS_PANEL /, ['functions', 'rows_same', 'lit_backed', 'drawn_same', 'mapped', 'not_on_picture', 'red', 'verdict']),
    contract: 'W-TABLE-CONTRACT ' + wv('w_contract', 'scripts/tests/witness_table_contract.js --app viewer', /^§TABLE_CONTRACT /, ['declared', 'undeclared', 'red', 'verdict']) };
  say('§SHARED_WITNESS ' + JSON.stringify(S.witness));
  const GUIDE = 'https://red1oon.github.io/BIMCompiler/DeveloperGuide/';
  const page = await new Promise(res => https.get(GUIDE, r => { let s = ''; r.on('data', x => s += x); r.on('end', () => res({ http: r.statusCode, body: s })); }).on('error', e => res({ http: 0, body: String(e) })));
  const ids = [...page.body.matchAll(/id="(4[0-9a-z-]*)"/g)].map(m => m[1]).filter(x => /^4[45]-/.test(x));
  S.guide = { url: GUIDE, http: page.http, anchors: ids, a44: ids.find(x => /^44-/.test(x)) || '', a45: ids.find(x => /^45-/.test(x)) || '', mentionsTouchPanel: /touchPanel|Show what this function touches/i.test(page.body) ? 'Y' : 'N', mentionsOutline: /@outline/.test(page.body) ? 'Y' : 'N' };
  say('§SHARED_GUIDE http=' + S.guide.http + ' a44=' + S.guide.a44 + ' a45=' + S.guide.a45 + ' touch_panel=' + S.guide.mentionsTouchPanel + ' outline=' + S.guide.mentionsOutline);
  fs.writeFileSync(path.join(OUT, 'shared.json'), JSON.stringify(S, null, 1)); say('§SHARED head=' + head.slice(0, 9) + ' dict_ms=' + S.dict.ms + ' bytes=' + S.dict.bytes);
})().catch(e => { say('§SHARED_FAIL ' + (e && e.stack || e)); process.exit(1); });
