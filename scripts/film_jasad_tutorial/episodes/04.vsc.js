// ⚠ DO NOT REMOVE — JASAD tutorial episode 4: inside the real VS Code: the function onPointerUp (viewer/grid_drag.js), the command "Outline of the function under the cursor" (its pick list), the row that writes the table selected
// with the arrow keys, Enter: the editor is on that line. Facts: the add-on's own outlineHere rows, and the editor's own cursor line after Enter.
'use strict';
exports.run = async X => { const { vscode, sleep, shoot, fire, log, SEC, open, cursor, api, closeQuick, path } = X, FILE = 'viewer/grid_drag.js', L = 682;
  const { ed } = await open(FILE); await cursor(ed, L);
  const out = await api.outlineHere(FILE, L, false), rows = out.rows, idx = rows.findIndex(r => /W table element_transforms/.test(r.Touches || ''));
  log(SEC + 'FILM_OUTLINE fn=' + out.fn.Name + ' rows=' + rows.length + ' writes_row_index=' + idx + ' writes_row_line=' + (rows[idx] || {}).Line);
  await cursor(ed, out.fn.Line, 8, true); await shoot('o_code', { kind: 'code', file: FILE, fn: out.fn.Name, line: out.fn.Line, endLine: out.fn.EndLine });
  await cursor(ed, L); fire('codeFacts.outlineHere'); await sleep(2600);
  await shoot('o_pick', { kind: 'outline_pick', fn: out.fn.Name, rows: rows.length, first: rows[0].Line + ' ' + rows[0].Step });
  for (let i = 0; i < idx; i++) { await vscode.commands.executeCommand('workbench.action.quickOpenSelectNext').then(() => {}, () => {}); await sleep(60); } await sleep(900);
  await shoot('o_sel', { kind: 'outline_selected', index: idx, line: rows[idx].Line, step: rows[idx].Step });
  await vscode.commands.executeCommand('workbench.action.acceptSelectedQuickOpenItem').then(() => {}, () => {}); await sleep(1800);
  const ae = vscode.window.activeTextEditor, line = ae.selection.active.line + 1;
  await shoot('o_jump', { kind: 'jump', expected_line: +rows[idx].Line, landed_line: line, text: ae.document.lineAt(line - 1).text.trim().slice(0, 100) }); };
