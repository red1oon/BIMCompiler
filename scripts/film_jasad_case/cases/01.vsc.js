// ⚠ DO NOT REMOVE — FILM 11 case 1 "Change it, and prove it" (prompts/FILM_IMMERSIVE_SOFTWARE.md "# FILM 11", owner's direction 3: "from a dev pov real life step thru"): the developer's WHOLE session, in the true order, in the real
// VS Code: every command typed into the integrated terminal and run once, every edit typed into the editor, the Problems list, the palette, the touch panel. Nothing is staged, nothing is skipped; the tree is put back at the end
// by the developer's own `git checkout -- .`. Read out/shots_vsc.log after every run.
'use strict';
const FILE = 'viewer/schedule_author_ui.js';
const CF = 'cf', W = "node common/tests/witness_dict_save.js | grep -oE '^  FAIL.*|(sites|moved_proved|same_rows|text_same|hand_writes_left|verdict)=[^ ]*'";
exports.run = async X => {
  const { vscode, fs, path, sleep, log, SEC, WORK, api, fire, shoot, still, run, openTerm, maximize, panelShot, panelFrame } = X;
  const cmd = c => vscode.commands.executeCommand(c).then(() => {}, () => {});
  const quiet = () => cmd('notifications.clearAll');
  const uri = vscode.Uri.file(path.join(WORK, FILE));
  const openFile = async () => { const doc = await vscode.workspace.openTextDocument(uri), ed = await vscode.window.showTextDocument(doc, { preview: false, viewColumn: vscode.ViewColumn.One }); return { doc, ed }; };
  const lineText = async n => (await openFile()).doc.lineAt(n - 1).text;
  const at = async (line, col, how) => { const { ed } = await openFile(), p = new vscode.Position(line - 1, col); ed.selection = new vscode.Selection(p, p); ed.revealRange(new vscode.Range(p, p), how == null ? vscode.TextEditorRevealType.InCenter : how); await sleep(700); return ed; };
  const diags = () => vscode.languages.getDiagnostics(uri).map(d => ({ line: d.range.start.line + 1, source: d.source, code: String(d.code || ''), sev: vscode.DiagnosticSeverity[d.severity], msg: d.message }));
  const waitDiag = async pred => { for (let i = 0; i < 300; i++) { if (pred(diags())) return true; await sleep(200); } return false; };
  /** select from `from` (text on line a) to the end of line b, delete it, and type `text` in the editor, a still every few characters */
  const retype = async (id, a, b, from, text) => {
    const { ed, doc } = await openFile(), c = doc.lineAt(a - 1).text.indexOf(from); if (c < 0) throw new Error(id + ': "' + from + '" is not on line ' + a);
    ed.selection = new vscode.Selection(new vscode.Position(a - 1, c), new vscode.Position(b - 1, doc.lineAt(b - 1).text.length)); ed.revealRange(ed.selection, vscode.TextEditorRevealType.InCenter); await sleep(900);
    await shoot(id + '_sel', { kind: 'select', lines: [a, b], selected: ed.document.getText(ed.selection) });
    await cmd('deleteRight'); await sleep(300);
    let k = 0; await still(id + '_k00'); log(SEC + 'FILM_SHOT name=' + id + '_k00 {"kind":"type"}');
    for (let i = 0; i < text.length; i += 3) { for (const ch of text.slice(i, i + 3)) await vscode.commands.executeCommand('type', { text: ch }); await sleep(60); const n = id + '_k' + String(++k).padStart(2, '0'); await still(n); log(SEC + 'FILM_SHOT name=' + n + ' {"kind":"type"}'); }
    log(SEC + 'FILM_TYPED id=' + id + ' lines=' + JSON.stringify((await openFile()).doc.getText().split('\n').slice(a - 1, a - 1 + text.split('\n').length)));
  };
  /** wait until the editor's own diagnostics stop changing (the language service marks half-typed code) */
  const settle = async () => { let last = '', same = 0; for (let i = 0; i < 80 && same < 6; i++) { await sleep(500); const now = JSON.stringify(diags().map(d => d.line + d.code + d.msg)); same = now === last ? same + 1 : 0; last = now; } };
  const save = async () => { await cmd('workbench.action.files.save'); await sleep(1500); };

  // ---- the desk: the file open, a terminal below ----------------------------------------------------------------------------------------------------------------------------------
  await openFile(); await openTerm(); await at(209, 4, vscode.TextEditorRevealType.AtTop); await quiet(); await sleep(800);
  await shoot('desk', { kind: 'desk', file: FILE, line209: await lineText(209), line211: await lineText(211) }, { fn: ['editor', 'function renamePhase\\(tid, name\\)'], save: ['editor', 'd\\.run\\(.*'] });
  await run('alias', "alias cf='node devtools/code-facts/code-facts.js'", { clear: false });

  // ---- Look --------------------------------------------------------------------------------------------------------------------------------------------------------------------
  await maximize(true);
  await run('impact', CF + ' impact viewer/schedule_author_ui.js renamePhase', { finds: { writes: ['term', 'writes table +tasks'], reads: ['term', 'reads that table +tasks'], places: ['term', 'tasks: \\d+ places in \\d+ files \\(\\d+ functions\\)'] } });
  await run('map', CF + " impact viewer/schedule_author_ui.js renamePhase --all --limit 400 | grep 'reads that table' | awk '{print $6}' | sort | uniq -c", { finds: { first: ['term', '^ +\\d+ viewer/\\S+'], big: ['term', '33 viewer/schedule_author\\.js'] } });
  await maximize(false); await cmd('workbench.action.closePanel'); await at(211, 6); await quiet();
  fire('workbench.action.quickOpen', '>Code Facts: Show what this function touches'); await sleep(2000);
  await shoot('pal_touch', { kind: 'palette', typed: 'Code Facts: Show what this function touches' }, { item: ['.quick-input-list .monaco-list-row', 'Show what this function touches'] });
  await cmd('workbench.action.closeQuickOpen');
  const openPanel = async () => { await cmd('codeFacts.touchPanel'); for (let i = 0; i < 100; i++) { await sleep(150); const p = await panelFrame().catch(() => null); if (p && await p.evaluate(() => document.querySelectorAll('#rows tr.row').length > 0).catch(() => false)) break; } await sleep(1200); await at(211, 6); await sleep(1500); await quiet(); await sleep(400); };
  await openPanel(); await panelShot('panel_before', { cursor_line: 211 });
  await cmd('workbench.action.closeEditorsInOtherGroups'); await at(211, 6);

  // ---- Keep --------------------------------------------------------------------------------------------------------------------------------------------------------------------
  await run('freeze1', 'node scripts/dict_save_freeze.js viewer/schedule_author_ui.js:211', { finds: { frozen: ['term', 'FROZEN .*'], sql: ['term', 'UPDATE tasks SET name=\\? WHERE task_id=\\?'], values: ['term', '<- \\d+ value\\(s\\)'] } });

  // ---- Write: the first save, typed by hand, with the typo a developer really makes -------------------------------------------------------------------------------------------------
  await quiet(); await at(211, 4);
  await retype('type1', 211, 211, 'd.run', "DictSave.update(d, 'tasks', { nam: name }, { task_id: tid });");
  await settle(); await shoot('typed1', { kind: 'editor', line: await lineText(211), diags: diags() }, { call: ['editor', 'DictSave\\.update'], table: ['editor', "'tasks'"], cols: ['editor', '\\{ nam: name \\}'], key: ['editor', '\\{ task_id: tid \\}'], word: ['editor', 'nam(?=:)'] });
  await save(); await waitDiag(d => d.some(x => /advise\.unknown-column/.test(x.code)));
  await cmd('workbench.actions.view.problems'); await sleep(1500); await quiet(); await sleep(500);
  await shoot('problems1', { kind: 'problems', diags: diags() }, { row: ['.markers-panel .monaco-list-row', 'nam is not a column of tasks.*'], word: ['editor', 'nam(?=:)'] });
  await run('advise', CF + ' advise viewer/schedule_author_ui.js', { finds: { row: ['term', 'unknown-column.*'], msg: ['term', 'the column nam is not a column of tasks'], nearest: ['term', 'nearest: .*'] } });
  await quiet(); { const t = await lineText(211), c = t.indexOf('nam:') + 3; await at(211, c); await still('fix_before'); log(SEC + 'FILM_SHOT name=fix_before {"kind":"editor"}'); await vscode.commands.executeCommand('type', { text: 'e' }); await sleep(300); await shoot('fix_typed', { kind: 'editor', line: await lineText(211) }, { cols: ['editor', '\\{ name: name \\}'] }); }
  await save(); await waitDiag(d => !d.some(x => /advise\./.test(x.code)));
  await cmd('workbench.actions.view.problems'); await sleep(1500); await quiet(); await sleep(500);
  await shoot('problems2', { kind: 'problems', diags: diags() });

  // ---- Prove: one save moved, the other still by hand -------------------------------------------------------------------------------------------------------------------------------
  await maximize(true);
  await run('w1', W, { finds: { fail: ['term', 'FAIL a hand-written row save is left beside a moved one.*'], where: ['term', 'viewer/schedule_author_ui\\.js:180'], left: ['term', 'hand_writes_left=1'], verdict: ['term', 'verdict=FAIL'] } });
  await run('freeze2x', 'node scripts/dict_save_freeze.js viewer/schedule_author_ui.js:180', { finds: { refused: ['term', 'REFUSED .*'] } });
  await run('freeze2', 'node scripts/dict_save_freeze.js --rev HEAD viewer/schedule_author_ui.js:180', { finds: { frozen: ['term', 'FROZEN .*'], values: ['term', '<- \\d+ value\\(s\\)'] } });
  await maximize(false); await cmd('workbench.action.closePanel'); await at(180, 6); await quiet();
  await shoot('old180', { kind: 'editor', line180: await lineText(180), line181: await lineText(181) }, { sql: ['editor', 'd\\.run\\(.*'], vals: ['editor', "\\[s, f, .*\\]"] });
  await retype('type2', 180, 181, 'd.run', "DictSave.update(d, 'tasks', { schedule_start: s, schedule_finish: f, schedule_duration: 'P' + dur + 'D' },\n  { task_id: tid });");
  await settle(); await shoot('typed2', { kind: 'editor', diags: diags(), line180: await lineText(180), line181: await lineText(181) }, { c1: ['editor', 'schedule_start: s'], c2: ['editor', 'schedule_finish: f'], c3: ['editor', "schedule_duration: 'P' \\+ dur \\+ 'D'"], key: ['editor', '\\{ task_id: tid \\}'] });
  await save(); await sleep(2500);
  await maximize(false); await cmd('workbench.action.closePanel'); await at(184, 4); await settle(); await quiet();
  await shoot('line188', { kind: 'editor', line188: await lineText(188), line189: await lineText(189), diags: diags() });
  await run('dry188', 'node scripts/dict_save_freeze.js --dry viewer/schedule_author_ui.js:188');
  await maximize(true);
  await run('diff', 'git diff -U0 viewer/schedule_author_ui.js', { finds: { old1: ['term', '^- +d\\.run\\("UPDATE tasks SET schedule_start.*'], new2: ['term', "^\\+ +DictSave\\.update\\(d, 'tasks', \\{ name: name \\}.*"] } });
  await run('w2', W, { finds: { moved: ['term', 'moved_proved=\\S+'], rows: ['term', 'same_rows=\\S+'], text: ['term', 'text_same=\\S+'], verdict: ['term', 'verdict=PASS'] } });
  await run('sqlprint', "node -e \"const s=require('./common/dict_save.js').sqlOf; console.log(s('update','tasks',['name'],['task_id'])); console.log(s('update','tasks',['schedule_start','schedule_finish','schedule_duration'],['task_id']))\"");
  await run('ratchet', CF + ' ratchet --gate', { finds: { row: ['term', 'hand_written_row_saves +\\d+ +\\d+ +BETTER'], gate: ['term', 'verdict=PASS'] } });

  // ---- the picture again: the dictionary must read the new lines first ------------------------------------------------------------------------------------------------------------
  await maximize(false); await cmd('workbench.action.closePanel'); await at(211, 6); await quiet();
  fire('workbench.action.quickOpen', '>Code Facts: Build the Code Dictionary'); await sleep(2000);
  await shoot('pal_dict', { kind: 'palette', typed: 'Code Facts: Build the Code Dictionary' }, { item: ['.quick-input-list .monaco-list-row', 'Build the Code Dictionary'] });
  await cmd('workbench.action.closeQuickOpen');
  { const t0 = Date.now(); const p = vscode.commands.executeCommand('codeFacts.dictBuild'); await sleep(4000); await quiet(); await sleep(400); await shoot('dict_wait', { kind: 'wait' }, { line: ['.output-view .view-line, .panel .view-line', 'Code Dictionary: building.*'] }); const r = await p, secs = +((Date.now() - t0) / 1000).toFixed(1); await sleep(1500); await quiet(); await sleep(400);
    await shoot('dict_done', { kind: 'output', ok: !!(r && r.ok), seconds: secs }, { line: ['.panel .view-line', 'Code Dictionary: built.*'] }); log(SEC + 'FILM_CMD id=dictbuild ok=' + !!(r && r.ok) + ' seconds=' + secs); }
  await cmd('workbench.action.closePanel'); await at(211, 6);
  await openPanel(); await panelShot('panel_after', { cursor_line: 211 });
  await cmd('workbench.action.closeEditorsInOtherGroups'); await at(211, 6);

  // ---- what is left: the page's version code ------------------------------------------------------------------------------------------------------------------------------------------
  await cmd('workbench.actions.view.problems'); await sleep(1500); await quiet(); await sleep(500);
  await shoot('problems3', { kind: 'problems', diags: diags() });
  fire('workbench.action.quickOpen', '>Code Facts: Bump the cache version for this file'); await sleep(2000);
  await shoot('pal_bump', { kind: 'palette', typed: 'Code Facts: Bump the cache version for this file' }, { item: ['.quick-input-list .monaco-list-row', 'Bump the cache version for this file'] });
  await cmd('workbench.action.closeQuickOpen'); await openFile();
  fire('codeFacts.bumpThisFile'); await sleep(6000);
  await shoot('bump_ask', { kind: 'notice', diag: diags() }, { ask: ['.notifications-toasts .monaco-list-row', 'apply this bump.*'], line: ['.panel .view-line', '§BUMP page=.*'], done: ['.panel .view-line', '§BUMP_DONE.*'] });
  await quiet();   // not applied: the notice is dismissed, nothing is written
  await maximize(true);
  await run('manifest', "node scripts/gen_manifest.js --check | grep -E 'MANIFEST_FAIL|MANIFEST_CHECK'", { finds: { fail: ['term', '§MANIFEST_FAIL viewer/schedule_author_ui\\.js.*'], old: ['term', '\\?v=[0-9a-f]{8}'], run: ['term', 'run: node scripts/bump\\.js.*'] } });
  await run('bump', 'node scripts/bump.js viewer/schedule_author_ui.js | grep BUMP', { finds: { line: ['term', '§BUMP page=.*'], done: ['term', 'mode=dry-run written=0'] } });

  // ---- put it back: this was practice -------------------------------------------------------------------------------------------------------------------------------------------------
  await run('pre_status', 'git status --short', { finds: { a: ['term', ' M common/tests/dict_save_sites\\.json'], b: ['term', ' M viewer/schedule_author_ui\\.js'] } });
  await run('putback', 'git checkout -- .');
  await run('status', 'git status --short', { clear: false });
  await maximize(false);
  log(SEC + 'FILM_SESSION_END');
};
