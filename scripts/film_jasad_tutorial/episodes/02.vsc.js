// ⚠ DO NOT REMOVE — JASAD tutorial episode 2: inside the real VS Code: hover on the field `db` of APP.db (viewer/cost_panel.js), F12 to its write, Shift+F12 (Find All References), hover on a field nothing sets (PHANTOM).
// Lines are found by TEXT (the cheat sheet's line numbers drift): the first `APP.db` of cost_panel.js, the first `_applyViewFilter` of panels.js.
'use strict';
exports.run = async X => { const { vscode, sleep, shoot, fire, log, SEC, open, cursor, findLine, hoverText, WORK, path } = X, ex = c => vscode.commands.executeCommand(c).then(() => {}, () => {});
  const FILE = 'viewer/cost_panel.js', ln = findLine(FILE, /APP\.db\b/), txt = require('fs').readFileSync(path.join(WORK, FILE), 'utf8').split('\n')[ln - 1], col = txt.indexOf('APP.db') + 5;
  const { doc, ed } = await open(FILE); const pos = await cursor(ed, ln, col);
  const hv = hoverText(await vscode.commands.executeCommand('vscode.executeHoverProvider', doc.uri, pos));
  log(SEC + 'FILM_HOVER_TEXT db ' + JSON.stringify(hv));
  await ex('editor.action.showHover'); await sleep(2200);
  await shoot('h_hover', { kind: 'hover', file: FILE, line: ln, text: txt.trim(), hover: hv });
  await ex('editor.action.hideHover');
  // F12: go to the write
  const defs = await vscode.commands.executeCommand('vscode.executeDefinitionProvider', doc.uri, pos) || [];
  const d0 = defs[0] ? { file: path.relative(WORK, (defs[0].uri || defs[0].targetUri).fsPath), line: ((defs[0].range || defs[0].targetRange).start.line) + 1 } : null;
  await ex('editor.action.revealDefinition'); await sleep(2200);
  const ae = vscode.window.activeTextEditor, at = ae ? { file: path.relative(WORK, ae.document.uri.fsPath), line: ae.selection.active.line + 1, text: ae.document.lineAt(ae.selection.active.line).text.trim() } : null;
  await shoot('h_def', { kind: 'definition', provider: d0, landed: at, definitions: defs.length });
  await ex('workbench.action.navigateBack'); await sleep(1500);
  const back = vscode.window.activeTextEditor; await shoot('h_back', { kind: 'back', file: back ? path.relative(WORK, back.document.uri.fsPath) : null, line: back ? back.selection.active.line + 1 : 0 });
  // Shift+F12: every place
  await cursor(back.document ? back : ed, ln, col); const refs = await vscode.commands.executeCommand('vscode.executeReferenceProvider', doc.uri, pos) || [], files = new Set(refs.map(r => r.uri.fsPath));
  fire('editor.action.referenceSearch.trigger'); await sleep(5000);
  await shoot('h_refs', { kind: 'refs', places: refs.length, files: files.size, inCityJs: refs.filter(r => /viewer\/city\.js$/.test(r.uri.fsPath)).length });
  await ex('closeReferenceSearch'); await sleep(600);
  // a field nothing sets
  const F2 = 'viewer/panels.js', l2 = findLine(F2, /_applyViewFilter/), t2 = require('fs').readFileSync(path.join(WORK, F2), 'utf8').split('\n')[l2 - 1], c2 = t2.indexOf('_applyViewFilter') + 3;
  const o2 = await open(F2); const p2 = await cursor(o2.ed, l2, c2); const hv2 = hoverText(await vscode.commands.executeCommand('vscode.executeHoverProvider', o2.doc.uri, p2));
  log(SEC + 'FILM_HOVER_TEXT phantom ' + JSON.stringify(hv2));
  await ex('editor.action.showHover'); await sleep(2200);
  await shoot('h_phantom', { kind: 'hover', file: F2, line: l2, text: t2.trim(), hover: hv2, phantom: /PHANTOM/.test(hv2) });
  await ex('editor.action.hideHover'); };
