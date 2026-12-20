// ⚠ DO NOT REMOVE — JASAD tutorial episode 5: inside the real VS Code: the cursor in cascadeElements (viewer/grid_drag.js), the command "Who calls the function under the cursor" (its pick list: the same rows as the command line), the second row picked with
// the arrow key and Enter (the editor is on that call), then the cursor in onPointerUp: no call the text proves, the editor's own message (read from its notification), kept on screen for the still.
'use strict';
exports.run = async X => { const { vscode, sleep, shoot, fire, log, SEC, open, cursor, api, closeQuick, pageFrame, path } = X, FILE = 'viewer/grid_drag.js';
  const { ed } = await open(FILE); await cursor(ed, 171);
  const res = await api.callersHere(FILE, 171, false); log(SEC + 'FILM_CALLERS fn=' + res.fn.Name + ' rows=' + res.rows.length + ' ' + res.rows.map(r => r.FunctionName + '@' + r.Line).join(','));
  await cursor(ed, res.fn.Line, 8, true); await shoot('c_code', { kind: 'code', fn: res.fn.Name, line: res.fn.Line });
  await cursor(ed, 171); fire('codeFacts.callersHere'); await sleep(2600);
  await shoot('c_pick', { kind: 'callers_pick', fn: res.fn.Name, rows: res.rows.length, list: res.rows.map(r => r.FunctionName + ':' + r.Line).join(' ') });
  await vscode.commands.executeCommand('workbench.action.quickOpenSelectNext').then(() => {}, () => {}); await sleep(900);
  await vscode.commands.executeCommand('workbench.action.acceptSelectedQuickOpenItem').then(() => {}, () => {}); await sleep(1800);
  const ae = vscode.window.activeTextEditor, line = ae.selection.active.line + 1;
  await shoot('c_jump', { kind: 'jump', expected_line: +res.rows[1].Line, expected_fn: res.rows[1].FunctionName, landed_line: line, text: ae.document.lineAt(line - 1).text.trim().slice(0, 100) });
  await cursor(ae, 682); const none = await api.callersHere(FILE, 682, false); fire('codeFacts.callersHere'); await sleep(2400);
  const pf = await pageFrame(), note = pf ? await pf.evaluate(() => [...document.querySelectorAll('.notifications-toasts .notification-list-item-message, .notification-toast .notification-list-item-message')].map(e => e.textContent.trim()).join(' | ')) : '';
  await shoot('c_none', { kind: 'callers_none', fn: none.fn ? none.fn.Name : 'onPointerUp', rows: (none.rows || []).length, message: note }, null, true);
  await vscode.commands.executeCommand('notifications.clearAll').then(() => {}, () => {}); const wl = X.findLine(FILE, /addEventListener\('pointerup', onPointerUp\)/); await cursor(ae, wl);
  await shoot('c_wire', { kind: 'code', line: wl, text: ae.document.lineAt(wl - 1).text.trim() }); };
