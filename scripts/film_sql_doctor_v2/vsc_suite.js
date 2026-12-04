// # ⚠ DO NOT REMOVE — SCOPE: Film 7 v2 "The Flying Doctor" (prompts/FILM_IMMERSIVE_SOFTWARE.md FILM 7 v2 SCRIPT), the half INSIDE the real VS Code: `line` (the typed `code --goto` lands on line 47, the planted .add(D(10)) selected) and `fix` (that text deleted by an edit, the file SAVED to disk).
//   The two targets are read from the verb's OWN output (out/cmd_source.log: the `vscode://file/<path>:<line>` links), never typed here. For each: open the file at the line, select the named token, reveal it in the centre, ask vsc_shoot.sh for a still. Each target is shot TWICE:
//   `<name>_m` with the selection painted a calibration colour (#FF00FF) so vsc_rects.js can MEASURE the token's rectangle from the pixels, and `<name>` with the editor's normal selection (the picture the film uses). Same editor state, so the rectangle carries over. Logs §VSC_SHOT lines with what the EDITOR reports.
'use strict';
const fs = require('fs'), path = require('path'), cp = require('child_process'), vscode = require('vscode');
const sleep = (ms) => new Promise((r) => setTimeout(r, ms)), OUT = process.env.FILM_OUT, log = (l) => fs.appendFileSync(path.join(OUT, 'vsc.log'), l + '\n');
const TREE = process.env.FILM_TREE, FILE = path.join(TREE, 'erp', 'model_invoice.js'), LINE = 47;   // the line the typed search named (out/cmd_grep.log, checked by facts_v2.js)
const GREP = fs.readFileSync(path.join(OUT, 'cmd_grep.log'), 'utf8'), gl = (/^(\d+):/m.exec(GREP) || [])[1];
// the film types `code --goto <file>:<line>`: run exactly that CLI against THIS editor (same user-data-dir: it forwards to the running window) and wait until the editor reports the file active
async function gotoCli(file, line, col) {
  const env = Object.assign({}, process.env); delete env.ELECTRON_RUN_AS_NODE; Object.keys(env).forEach((k) => { if (/^VSCODE_|^ELECTRON_/.test(k)) delete env[k]; });
  const r = cp.spawnSync(process.env.FILM_BIN, ['--no-sandbox', '--user-data-dir', path.join(process.env.FILM_PROF, 'user'), '--extensions-dir', path.join(process.env.FILM_PROF, 'ext'), '--reuse-window', '--goto', file + ':' + line + ':' + col], { env, encoding: 'utf8', timeout: 30000 });
  let ok = false; for (let i = 0; i < 80 && !ok; i++) { const ed = vscode.window.activeTextEditor; ok = !!ed && ed.document.uri.fsPath === file && ed.selection.active.line === line - 1; if (!ok) await sleep(150); }
  log('§VSC_GOTO via=code-cli exit=' + r.status + ' file=' + path.basename(file) + ' line=' + line + ' active_ok=' + ok + ' err=' + JSON.stringify((r.stderr || '').slice(0, 160))); return ok;
}
async function shoot(name, facts) {
  await vscode.commands.executeCommand('notifications.clearAll').then(() => {}, () => {}); await sleep(300);
  const req = path.join(OUT, 'shoot.req'); fs.writeFileSync(req, name); for (let i = 0; i < 100 && fs.existsSync(req); i++) await sleep(100);
  log('§VSC_SHOT name=' + name + ' ' + JSON.stringify(facts));
}
const paint = (c) => vscode.workspace.getConfiguration('workbench').update('colorCustomizations', c ? { 'editor.selectionBackground': c, 'editor.inactiveSelectionBackground': c, 'editor.selectionHighlightBackground': '#00000000', 'editor.wordHighlightBackground': '#00000000' } : {}, vscode.ConfigurationTarget.Global);
const select = (ed, doc, tok) => { const txt = doc.lineAt(LINE - 1).text, c0 = txt.indexOf(tok); if (c0 < 0) return null; ed.selection = new vscode.Selection(LINE - 1, c0, LINE - 1, c0 + tok.length); ed.revealRange(new vscode.Range(LINE - 1, 0, LINE - 1, 0), vscode.TextEditorRevealType.InCenter); return txt; };
const both = async (name, ed, doc, tok, extra) => { const txt = select(ed, doc, tok); if (txt == null) { log('§VSC_ERROR token ' + tok + ' not on line ' + LINE + ': ' + doc.lineAt(LINE - 1).text.trim()); return; }
  const facts = Object.assign({ file: path.basename(FILE), line: LINE, token: tok, sel_text: doc.getText(ed.selection), line_text: txt.trim().slice(0, 160), dirty: doc.isDirty, fontSize: vscode.workspace.getConfiguration('editor').get('fontSize'), zoom: vscode.workspace.getConfiguration('window').get('zoomLevel') }, extra || {});
  await paint('#FF00FF'); await sleep(1800); await shoot(name + '_m', facts); await paint(null); await sleep(1800); await shoot(name, facts); };
exports.run = async function () {
  try {
    for (const c of ['workbench.action.closeSidebar', 'workbench.action.closeAuxiliaryBar', 'workbench.action.closePanel']) await vscode.commands.executeCommand(c).then(() => {}, () => {});
    if (String(gl) !== String(LINE)) log('§VSC_ERROR the typed search named line ' + gl + ', not ' + LINE);
    const doc = await vscode.workspace.openTextDocument(vscode.Uri.file(FILE)), t0 = doc.lineAt(LINE - 1).text, BUG = '.add(D(10))';
    const viaCli = await gotoCli(FILE, LINE, Math.max(0, t0.indexOf(BUG)) + 1), ed = vscode.window.activeTextEditor || await vscode.window.showTextDocument(doc, { preview: false });
    await both('line', ed, doc, BUG, { goto: viaCli ? 'code-cli' : 'NOT-RUN' });
    // THE FIX: the planted .add(D(10)) removed by an edit of the document, then SAVED to disk (the page will load this file after a reload)
    const c0 = doc.lineAt(LINE - 1).text.indexOf(BUG), we = new vscode.WorkspaceEdit(); we.delete(doc.uri, new vscode.Range(LINE - 1, c0, LINE - 1, c0 + BUG.length)); const applied = await vscode.workspace.applyEdit(we), saved = await doc.save();
    const onDisk = fs.readFileSync(FILE, 'utf8').split('\n')[LINE - 1].trim();
    log('§VSC_FIX applied=' + applied + ' saved=' + saved + ' on_disk=' + JSON.stringify(onDisk));
    await both('fix', ed, doc, 'totallines: N(total)', { applied, saved, on_disk: onDisk });
  } catch (e) { log('§VSC_ERROR ' + String(e && e.stack || e).replace(/\n/g, ' | ')); }
  fs.writeFileSync(path.join(OUT, 'done.vsc'), 'x');
};
