// ⚠ DO NOT REMOVE — film 9 "CH 0 · When the AI stops, ask the code" (prompts/FILM_IMMERSIVE_SOFTWARE.md FILM 9): the facts. Every command the film types is RUN here, once, on the
// bim-ootb tree named by OOTB (main, after bim-ootb #4162), and its own output is kept as out/cmd_<id>.log; out/facts.json holds what narr.js and cards.js read. guard.js re-reads the raw
// logs on its own. The contract beat runs on a SCRATCH worktree (CONTRACT=<path>, made by build.sh) where one file with one line was added; nothing in OOTB is edited.
// Usage: OOTB=<tree> CONTRACT=<scratch worktree> node facts.js. READ out/facts.log.
'use strict';
const fs = require('fs'), path = require('path'), cp = require('child_process'), https = require('https');
const OUT = path.join(__dirname, 'out'), ROOT = path.resolve(process.env.OOTB), CT = path.resolve(process.env.CONTRACT); fs.mkdirSync(OUT, { recursive: true });
const say = l => { console.log(l); fs.appendFileSync(path.join(OUT, 'facts.log'), l + '\n'); }; fs.writeFileSync(path.join(OUT, 'facts.log'), '');
const sh = (id, typed, cwd) => { const t0 = Date.now(), r = cp.spawnSync('bash', ['-c', typed], { cwd, encoding: 'utf8', maxBuffer: 64 << 20 }), out = (r.stdout || '') + (r.stderr || '');
  fs.writeFileSync(path.join(OUT, 'cmd_' + id + '.log'), '$ ' + typed + '\n' + out + '§EXIT ' + r.status + '\n'); say('§FACT_CMD id=' + id + ' exit=' + r.status + ' ms=' + (Date.now() - t0) + ' lines=' + out.split('\n').length);
  return { id, typed, exit: r.status, ms: Date.now() - t0, lines: out.split('\n').filter(Boolean) }; };
const Q = 'node devtools/code-facts/code-facts.js q ';
const QW = Q + `'new Query("CF_TableAccess","TableName=? AND Mode=?").setParameters("element_transforms","W").setSelectColumns("Module","Line","FunctionName").setOrderBy("Module, Line").list()' --limit 5`;
const QB = Q + `'new Query("elements_meta","ifc_class=?").setParameters("IfcDoor").count()' --db buildings/Duplex_extracted.db`;
const DEMO = 'viewer/zz_second_writer_demo.js', DEMO_SRC = '// added for the film: a second writer of the tasks table\nfunction renameTask(db, id, name) {\n  db.run("UPDATE tasks SET name = ? WHERE task_id = ?", [name, id]);\n}\n';
(async () => {
  const head = cp.execFileSync('git', ['-C', ROOT, 'rev-parse', 'HEAD'], { encoding: 'utf8' }).trim();
  const F = { head, steps: {} };
  const g = sh('gen', 'node scripts/gen_code_dict.js', ROOT), tot = g.lines.filter(l => /^§CODE_DICT app=viewer\+modeller\+erp /.test(l)).pop() || '';
  F.gen = { typed: g.typed, ms: g.ms, total: tot, files: +(/files=(\d+)/.exec(tot) || [])[1], statements: +(/statements=(\d+)/.exec(tot) || [])[1], judged: +(/judged_by_sqlite=(\d+)/.exec(tot) || [])[1], same: (/same_as_sqlite=(\S+)/.exec(tot) || [])[1] };
  const q = sh('query', QW, ROOT), rl = q.lines.filter(l => /^\d+ row\(s\)/.test(l)).pop() || '';
  F.query = { typed: q.typed, shown: q.lines, rows: +(/^(\d+) row/.exec(rl) || [])[1], rowLine: rl };
  // the Ninja sheet the generator writes for the windows (FILM 9 v4, the "how is that one" beat): read from the generator itself, on this tree
  { const gen = require(path.join(ROOT, 'scripts', 'gen_code_dict.js')), parts = gen.bundleParts(await gen.build({ root: ROOT, app: 'viewer' }));
    F.sheet = parts.model.tables.map(t => ({ name: t.name, master: t.master || '', own: t.columns.filter(c => !c.isStandard).map(c => c.name) })); say('§FACT_SHEET tables=' + F.sheet.length + ' ' + F.sheet.map(t => t.name + (t.master ? '<' + t.master : '') + ':' + t.own.length).join(' ')); }
  const b = sh('building', QB, ROOT); F.building = { typed: b.typed, shown: b.lines, doors: +b.lines[b.lines.length - 1] };
  // the contract, on the scratch worktree
  const gitC = a => cp.spawnSync('git', ['-C', CT].concat(a), { encoding: 'utf8' });
  gitC(['reset', '-q', '--hard']); try { fs.unlinkSync(path.join(CT, DEMO)); } catch (e) { /* clean */ }   // the scratch worktree starts as the commit it stands on
  F.contractHead = gitC(['rev-parse', 'HEAD']).stdout.trim(); if (F.contractHead !== head) throw new Error('the scratch worktree is at ' + F.contractHead + ', the facts tree at ' + head);
  const c0 = sh('contract_before', 'node scripts/tests/witness_table_contract.js --app viewer', CT);
  fs.writeFileSync(path.join(CT, DEMO), DEMO_SRC);
  gitC(['add', DEMO]);   // a new file is part of the change once it is added, as in any pull request (an untracked file is not in git's list of the tree)
  const c1 = sh('contract_red', 'node scripts/tests/witness_table_contract.js --app viewer', CT);
  const d = sh('declare', 'node scripts/gen_code_dict.js --app viewer --declare', CT);
  const c2 = sh('contract_green', 'node scripts/tests/witness_table_contract.js --app viewer', CT);
  const diff = cp.spawnSync('git', ['-C', CT, 'diff', '--', 'viewer/questions.json'], { encoding: 'utf8' }).stdout; fs.writeFileSync(path.join(OUT, 'cmd_contract_diff.log'), diff);
  const vl = c => c.lines.filter(l => /^§TABLE_CONTRACT app=viewer/.test(l)).pop() || '';
  F.contract = { demoFile: DEMO, demoSrc: DEMO_SRC, typed: c1.typed, before: vl(c0), red: vl(c1), redLine: c1.lines.find(l => /UNDECLARED writer/.test(l)) || '', redExit: c1.exit, declareTyped: d.typed, declare: d.lines.filter(l => /§CODE_DICT_DECLARE/.test(l)).pop() || '',
    green: vl(c2), greenExit: c2.exit, minus: (diff.split('\n').find(l => /^-\s*\{"question":"writes tasks"/.test(l)) || '').slice(1).trim(), plus: (diff.split('\n').find(l => /^\+\s*\{"question":"writes tasks"/.test(l)) || '').slice(1).trim() };
  // the credentials of the last card: the four witnesses, run here on this tree; their own last line is kept whole in out/cmd_w_*.log
  const wv = (id, file, re, keep) => { const r = sh(id, 'node ' + file, ROOT), l = r.lines.filter(x => re.test(x)).pop() || ''; return keep.map(k => (new RegExp('(?:^|\\s)(' + k + '=\\S+)').exec(l) || [])[1]).filter(Boolean).join(' '); };
  F.witness = { dict: 'W-CODE-DICT ' + wv('w_dict', 'scripts/tests/witness_code_dict.js', /^§CODE_DICT_W_ALL/, ['apps', 'verdict']), query: 'W-CF-QUERY ' + wv('w_query', 'devtools/code-facts/tests/witness_cf_query.js', /^§CF_QUERY /, ['cases', 'same_rows', 'red', 'verdict']),
    window: 'W-CODE-DICT-WINDOW ' + wv('w_window', 'scripts/tests/witness_code_dict_window.js', /^§CODE_DICT_WINDOW /, ['windows', 'parents', 'red', 'verdict']), contract: 'W-TABLE-CONTRACT ' + wv('w_contract', 'scripts/tests/witness_table_contract.js', /^§TABLE_CONTRACT_ALL/, ['apps', 'verdict']),
    vsc: 'W-CODEFACTS-DICT ' + wv('w_vsc', 'devtools/vscode/code-facts/tests/witness_codefacts_dict.js', /^§CODEFACTS_DICT /, ['tables', 'hover_same', 'refs', 'verdict']) };
  say('§FACT_WITNESS ' + JSON.stringify(F.witness));
  // read by narr.js (v4): what the staging wrote (the ERP shoot's own line) and what the real VS Code answered (the editor shoot's own lines); shoot.js and shoot_vsc.sh run BEFORE facts.js
  { const rdl = f => { try { return fs.readFileSync(path.join(OUT, f), 'utf8'); } catch (e) { return ''; } }, sh1 = rdl('shots.log'), sv = rdl('shots_vsc.log'), shot = n => { const l = sv.split('\n').filter(x => x.startsWith('§FILM_SHOT name=' + n + ' ')).pop(); return l ? JSON.parse(l.slice(('§FILM_SHOT name=' + n + ' ').length)) : {}; };
    const st = /§CODE_DICT_BUNDLE staged .*tables=(\d+) windows=(\d+) tabs=(\d+) fields=(\d+)/.exec(sh1) || [];
    F.stage = { tables: +st[1], windows: +st[2], tabs: +st[3], fields: +st[4] };
    const h = shot('v_hover'), r = shot('v_refs'), sl = shot('v_savedlist'), sd = shot('v_saved'), c = shot('v_code');
    F.vsc = { file: c.file, line: c.line, fn: c.fn, hover: h.dictionary_hover ? 'Y' : 'N', writers: h.writers, readers: h.readers, places: r.places, files: r.files, questions: sl.questions, savedRows: sd.rows };
    say('§FACT_STAGE ' + JSON.stringify(F.stage) + ' §FACT_VSC ' + JSON.stringify(F.vsc)); }
  // the guide link (HOUSE STYLE: always give a guide link, checked)
  const GUIDE = 'https://red1oon.github.io/BIMCompiler/DeveloperGuide/', ANCHOR = '44-the-code-dictionary-the-code-as-tables-asked-with-query';
  const page = await new Promise(res => https.get(GUIDE, r => { let s = ''; r.on('data', c => s += c); r.on('end', () => res({ http: r.statusCode, body: s })); }).on('error', e => res({ http: 0, body: String(e) })));
  F.guide = { url: GUIDE + '#' + ANCHOR, http: page.http, anchor: page.body.includes('id="' + ANCHOR + '"') ? 'Y' : 'N' }; say('§FILM_GUIDE url=' + F.guide.url + ' http=' + F.guide.http + ' anchor=' + F.guide.anchor);
  fs.writeFileSync(path.join(OUT, 'facts.json'), JSON.stringify(F, null, 1));
  say(`§FACTS head=${head.slice(0, 9)} files=${F.gen.files} statements=${F.gen.statements} judged=${F.gen.judged} same=${F.gen.same} query_rows=${F.query.rows} doors=${F.building.doors} contract_red_exit=${F.contract.redExit} green_exit=${F.contract.greenExit} guide=${F.guide.http}/${F.guide.anchor}`);
})().catch(e => { say('§FACTS_FAIL ' + (e && e.stack || e)); process.exit(1); });
