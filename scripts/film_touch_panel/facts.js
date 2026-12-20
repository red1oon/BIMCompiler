// ⚠ DO NOT REMOVE — film 10 "CH 0 · Read the function" (prompts/FILM_IMMERSIVE_SOFTWARE.md FILM 10): the facts. Every command the film types is RUN here, once, on the bim-ootb tree named by OOTB
// (origin/main, a worktree with the dictionary built: `node devtools/code-facts/code-facts.js dict`), and its own output is kept as out/cmd_<id>.log; out/facts.json holds what narr.js and cards.js read.
// guard.js re-reads the raw logs on its own. The light model's two files are COPIED to out/ (what the panel's tiles and effects come from). The real VS Code's own facts are the §FILM_SHOT lines of
// out/shots_vsc.log (shoot_vsc.sh runs BEFORE this). Usage: OOTB=<tree> node facts.js. READ out/facts.log.
'use strict';
const fs = require('fs'), path = require('path'), cp = require('child_process'), https = require('https');
const OUT = path.join(__dirname, 'out'), ROOT = path.resolve(process.env.OOTB); fs.mkdirSync(OUT, { recursive: true });
const say = l => { console.log(l); fs.appendFileSync(path.join(OUT, 'facts.log'), l + '\n'); }; fs.writeFileSync(path.join(OUT, 'facts.log'), '');
const sh = (id, typed, cwd) => { const t0 = Date.now(), r = cp.spawnSync('bash', ['-c', 'nice -n 19 ionice -c3 ' + typed], { cwd, encoding: 'utf8', maxBuffer: 64 << 20 }), out = (r.stdout || '') + (r.stderr || '');
  fs.writeFileSync(path.join(OUT, 'cmd_' + id + '.log'), '$ ' + typed + '\n' + out + '§EXIT ' + r.status + '\n'); say('§FACT_CMD id=' + id + ' exit=' + r.status + ' ms=' + (Date.now() - t0) + ' lines=' + out.split('\n').length);
  return { id, typed, exit: r.status, ms: Date.now() - t0, lines: out.split('\n').filter(Boolean) }; };
const CF = 'node devtools/code-facts/code-facts.js ', FILE = 'viewer/grid_drag.js';
const rowsOf = l => +((/^(\d+) row\(s\)/.exec(l.filter(x => /^\d+ row\(s\)/.test(x)).pop() || '') || [])[1]);
(async () => {
  const head = cp.execFileSync('git', ['-C', ROOT, 'rev-parse', 'HEAD'], { encoding: 'utf8' }).trim(), F = { head };
  // the dictionary: built here once (its own total lines and its time are the "measured cost" of the last card)
  const d = sh('dict', CF + 'dict', ROOT); F.dict = { typed: d.typed, ms: d.ms, exit: d.exit, total: d.lines.filter(l => /^§CODE_DICT app=viewer\+modeller\+erp /.test(l)).pop() || '', outline: d.lines.filter(l => /^§CODE_DICT_OUTLINE /.test(l)).pop() || '', calls: d.lines.filter(l => /^§CODE_DICT_CALLS /.test(l)).pop() || '' };
  const num = (s, k) => +((new RegExp('(?:^|\\s)' + k + '=(\\d+)').exec(s) || [])[1]); F.dict.functions = num(F.dict.total, 'app_functions') || num(F.dict.outline, 'functions'); F.dict.steps = num(F.dict.outline, 'steps'); F.dict.resolved = num(F.dict.calls, 'resolved'); F.dict.callsAll = num(F.dict.calls, 'calls');
  // the typed commands (b1, c1, c2) and the full outline (the drawn panel o1 shows its real rows, marked as a panel)
  const o = sh('outline', CF + 'q @outline ' + FILE + ' onPointerUp --limit 6', ROOT); F.outline = { typed: o.typed.replace(/^nice -n 19 ionice -c3 /, ''), shown: o.lines, rows: rowsOf(o.lines) };
  const of = sh('outline_full', CF + 'q @outline ' + FILE + ' onPointerUp --limit 100', ROOT); F.outlineFull = { shown: of.lines, rows: rowsOf(of.lines) };
  const c = sh('callsof', CF + 'q @calls-of ' + FILE + ' onPointerUp --limit 3', ROOT); F.callsof = { typed: c.typed, shown: c.lines, rows: rowsOf(c.lines) };
  const cf = sh('callsof_full', CF + 'q @calls-of ' + FILE + ' onPointerUp --limit 100', ROOT); F.callsofFull = { shown: cf.lines, rows: rowsOf(cf.lines) };
  const k1 = sh('callers_casc', CF + 'q @callers cascadeElements', ROOT); F.callersCasc = { typed: k1.typed, shown: k1.lines, rows: rowsOf(k1.lines) };
  const k2 = sh('callers_up', CF + 'q @callers onPointerUp', ROOT); F.callersUp = { typed: k2.typed, shown: k2.lines, rows: rowsOf(k2.lines) };
  const t = sh('touches_up', CF + 'q @touches ' + FILE + ' onPointerUp --limit 100', ROOT); F.touchesUp = { rows: rowsOf(t.lines) };
  // what wires onPointerUp to the mouse: the file's own line (a plain read, not the dictionary)
  const src = fs.readFileSync(path.join(ROOT, FILE), 'utf8').split('\n'), wi = src.findIndex(l => /addEventListener\('pointerup', onPointerUp\)/.test(l));
  F.wire = { file: FILE, line: wi + 1, text: wi >= 0 ? src[wi].trim() : '' };
  const w = sh('wire', "grep -n \"addEventListener('pointerup', onPointerUp)\" " + FILE, ROOT); F.wireCmd = { lines: w.lines };
  // the light model's two files, copied (what the tiles are and what each table means)
  for (const n of ['light_model.gen.json', 'light_model.json']) fs.copyFileSync(path.join(ROOT, 'devtools', 'code-facts', n), path.join(OUT, n));
  const gen = JSON.parse(fs.readFileSync(path.join(OUT, 'light_model.gen.json'), 'utf8')), hand = JSON.parse(fs.readFileSync(path.join(OUT, 'light_model.json'), 'utf8'));
  F.model = { source: gen.source, elements: gen.elements, classes: gen.classes.length, tables: Object.keys(hand.tables).length, effects: Object.keys(hand.effects).length, moves: hand.effects.moves, tableMoves: Object.keys(hand.tables).filter(n => hand.tables[n].effect === 'moves') };
  // what the real VS Code and its panel held (the editor shoot's own lines)
  const sv = fs.readFileSync(path.join(OUT, 'shots_vsc.log'), 'utf8'), shot = n => { const l = sv.split('\n').filter(x => x.startsWith('§FILM_SHOT name=' + n + ' ')).pop(); return l ? JSON.parse(l.slice(('§FILM_SHOT name=' + n + ' ').length)) : {}; };
  F.panel = { up: shot('t_up'), casc: shot('t_casc'), strat: shot('t_strat'), off: shot('t_off'), pick: shot('o_pick'), palette: shot('t_palette'), code: shot('b_code') };
  say('§FACT_PANEL up(lit=' + F.panel.up.lit + ' writes=' + F.panel.up.litWrites + ' rows=' + F.panel.up.rows + ' off=' + F.panel.up.off + ') casc(reads=' + F.panel.casc.litReads + ' tableRows=' + F.panel.casc.tableRows + ') strat(lit=' + F.panel.strat.lit + ' steps=' + F.panel.strat.steps + ') pick_rows=' + F.panel.pick.rows);
  // the credentials of the last card: the four witnesses, run here on this tree; their own last line is kept whole in out/cmd_w_*.log
  const wv = (id, file, re, keep) => { const r = sh(id, 'node ' + file, ROOT), l = r.lines.filter(x => re.test(x)).pop() || ''; return keep.map(k => (new RegExp('(?:^|\\s)(' + k + '=\\S+)').exec(l) || [])[1]).filter(Boolean).join(' '); };
  F.witness = { outline: 'W-CODE-DICT-OUTLINE ' + wv('w_outline', 'scripts/tests/witness_code_dict_outline.js', /^§CODE_DICT_OUTLINE_W /, ['functions', 'text_miss', 'order_bad', 'red', 'verdict']),
    calls: 'W-CODE-DICT-CALLS ' + wv('w_calls', 'scripts/tests/witness_code_dict_calls.js', /^§CODE_DICT_CALLS_W /, ['caller_miss', 'target_miss', 'planted', 'red', 'verdict']),
    panel: 'W-CODEFACTS-PANEL ' + wv('w_panel', 'devtools/vscode/code-facts/tests/witness_codefacts_panel.js', /^§CODEFACTS_PANEL /, ['functions', 'rows_same', 'lit_backed', 'drawn_same', 'mapped', 'not_on_picture', 'red', 'verdict']),
    dict: 'W-CODEFACTS-DICT ' + wv('w_dict', 'devtools/vscode/code-facts/tests/witness_codefacts_dict.js', /^§CODEFACTS_DICT /, ['outline_here', 'callers_here', 'verdict']) };
  say('§FACT_WITNESS ' + JSON.stringify(F.witness));
  // the guide link (HOUSE STYLE: always give a guide link, checked). The touch-panel paragraph was not live at build start: the link is §4.4 and the card says what the page covers.
  const GUIDE = 'https://red1oon.github.io/BIMCompiler/DeveloperGuide/', ANCHOR = '44-the-code-dictionary-the-code-as-tables-asked-with-query';
  const page = await new Promise(res => https.get(GUIDE, r => { let s = ''; r.on('data', x => s += x); r.on('end', () => res({ http: r.statusCode, body: s })); }).on('error', e => res({ http: 0, body: String(e) })));
  F.guide = { url: GUIDE + '#' + ANCHOR, http: page.http, anchor: page.body.includes('id="' + ANCHOR + '"') ? 'Y' : 'N', mentionsOutline: /@outline/.test(page.body) ? 'Y' : 'N', mentionsCallers: /@callers/.test(page.body) ? 'Y' : 'N', mentionsTouchPanel: /touchPanel|Show what this function touches/i.test(page.body) ? 'Y' : 'N' };
  say('§FILM_GUIDE url=' + F.guide.url + ' http=' + F.guide.http + ' anchor=' + F.guide.anchor + ' outline=' + F.guide.mentionsOutline + ' callers=' + F.guide.mentionsCallers + ' touch_panel=' + F.guide.mentionsTouchPanel);
  fs.writeFileSync(path.join(OUT, 'facts.json'), JSON.stringify(F, null, 1));
  say('§FACTS head=' + head.slice(0, 9) + ' outline_rows=' + F.outline.rows + ' callsof_rows=' + F.callsof.rows + ' callers_casc=' + F.callersCasc.rows + ' callers_up=' + F.callersUp.rows + ' model_classes=' + F.model.classes + ' model_tables=' + F.model.tables + ' wire_line=' + F.wire.line + ' guide=' + F.guide.http + '/' + F.guide.anchor);
})().catch(e => { say('§FACTS_FAIL ' + (e && e.stack || e)); process.exit(1); });
