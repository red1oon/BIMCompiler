// # ⚠ DO NOT REMOVE — SCOPE: Film 7 "CH 0 · The SQL Doctor" (prompts/FILM_IMMERSIVE_SOFTWARE.md FILM 7), the half that runs INSIDE the real VS Code: the `source` beat (the legacy Java method the rule cites) and the `owner` beat (the ERP line that owns the table).
//   The two targets are read from the verb's OWN output (out/cmd_source.log: the `vscode://file/<path>:<line>` links), never typed here. For each: open the file at the line, select the named token, reveal it in the centre, ask vsc_shoot.sh for a still. Each target is shot TWICE:
//   `<name>_m` with the selection painted a calibration colour (#FF00FF) so vsc_rects.js can MEASURE the token's rectangle from the pixels, and `<name>` with the editor's normal selection (the picture the film uses). Same editor state, so the rectangle carries over. Logs §VSC_SHOT lines with what the EDITOR reports.
'use strict';
const fs = require('fs'), path = require('path'), cp = require('child_process'), vscode = require('vscode');
const sleep = (ms) => new Promise((r) => setTimeout(r, ms)), OUT = process.env.FILM_OUT, log = (l) => fs.appendFileSync(path.join(OUT, 'vsc.log'), l + '\n');
const SRC = fs.readFileSync(path.join(OUT, 'cmd_source.log'), 'utf8').split('\n');
const link = (re) => { const l = SRC.find((x) => re.test(x)) || '', m = /vscode:\/\/file(\/\S+):(\d+)/.exec(l); return m ? { file: m[1], line: +m[2], text: l.trim() } : null; };
const ROWS = [{ name: 'source', t: link(/^\s*rule: MInvoiceLine\.java/), find: 'updateHeaderTax' }, { name: 'owner', t: link(/^\s*code: c_order: validator MOrder\.issotrxFromWindow/), find: 'MOrder.issotrxFromWindow' }];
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
exports.run = async function () {
  try {
    for (const c of ['workbench.action.closeSidebar', 'workbench.action.closeAuxiliaryBar', 'workbench.action.closePanel']) await vscode.commands.executeCommand(c).then(() => {}, () => {});
    for (const r of ROWS) {
      if (!r.t) { log('§VSC_ERROR no vscode:// link for ' + r.name + ' in out/cmd_source.log'); continue; }
      const doc = await vscode.workspace.openTextDocument(vscode.Uri.file(r.t.file)), txt0 = doc.lineAt(r.t.line - 1).text, c00 = txt0.indexOf(r.find);
      const viaCli = await gotoCli(r.t.file, r.t.line, Math.max(0, c00) + 1); const ed = vscode.window.activeTextEditor || await vscode.window.showTextDocument(doc, { preview: false, viewColumn: vscode.ViewColumn.One });
      const txt = doc.lineAt(r.t.line - 1).text, c0 = txt.indexOf(r.find); if (c0 < 0) { log('§VSC_ERROR token ' + r.find + ' not on ' + path.basename(r.t.file) + ':' + r.t.line + ': ' + txt.trim()); continue; }
      ed.selection = new vscode.Selection(r.t.line - 1, c0, r.t.line - 1, c0 + r.find.length); ed.revealRange(new vscode.Range(r.t.line - 1, 0, r.t.line - 1, 0), vscode.TextEditorRevealType.InCenter);
      const facts = { file: path.basename(r.t.file), line: r.t.line, token: r.find, goto: viaCli ? 'code-cli' : 'NOT-RUN', sel_text: doc.getText(ed.selection), line_text: txt.trim().slice(0, 160), link_line: r.t.text.slice(0, 200), fontSize: vscode.workspace.getConfiguration('editor').get('fontSize'), zoom: vscode.workspace.getConfiguration('window').get('zoomLevel') };
      await paint('#FF00FF'); await sleep(1800); await shoot(r.name + '_m', facts);
      await paint(null); await sleep(1800); await shoot(r.name, facts);
    }
  } catch (e) { log('§VSC_ERROR ' + String(e && e.stack || e).replace(/\n/g, ' | ')); }
  fs.writeFileSync(path.join(OUT, 'done.vsc'), 'x');
};
