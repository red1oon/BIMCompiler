// ⚠ DO NOT REMOVE — film 9 v4 (prompts/FILM_IMMERSIVE_SOFTWARE.md FILM 9 v4): the half that runs INSIDE the real VS Code (a private display, a throwaway profile; the Code Facts
// add-on loaded from the bim-ootb tree itself). It does the real thing in the editor (hover on a table name inside SQL, Find All References, Ask a saved question), asks
// shoot_vsc.sh for a still, and logs a §FILM_SHOT line with what the EDITOR'S OWN providers answered (vscode.executeHoverProvider / executeReferenceProvider, the command's rows).
// The film's numbers come from those lines, never from the picture. Read out/shots_vsc.log after every run.
'use strict';
const fs = require('fs'), path = require('path'), vscode = require('vscode');
const sleep = ms => new Promise(r => setTimeout(r, ms)), OUT = process.env.FILM_OUT, WORK = process.env.FILM_WORK, SEC = '§', TABLE = 'element_transforms';
const log = l => fs.appendFileSync(path.join(OUT, 'shots_vsc.log'), l + '\n');
const hoverText = hs => (hs || []).map(h => (Array.isArray(h.contents) ? h.contents : [h.contents]).map(c => (typeof c === 'string' ? c : (c && c.value) || '')).join(' ')).join(' | ');
async function shoot(name, facts) {
  await vscode.commands.executeCommand('notifications.clearAll').then(() => {}, () => {}); await sleep(400);
  const req = path.join(OUT, 'shoot.req'); fs.writeFileSync(req, name); for (let i = 0; i < 100 && fs.existsSync(req); i++) await sleep(100);
  log(SEC + 'FILM_SHOT name=' + name + ' ' + JSON.stringify(facts));
}
const fire = (c, ...a) => { vscode.commands.executeCommand(c, ...a).then(() => {}, () => {}); };   // a command that opens a pick list answers only when something is picked
exports.run = async function () {
  try {
    for (const c of ['workbench.action.closeAuxiliaryBar', 'workbench.action.closePanel', 'workbench.action.closeSidebar']) await vscode.commands.executeCommand(c).then(() => {}, () => {});
    const ext = vscode.extensions.getExtension('bim-devtools.code-facts'); if (!ext) throw new Error('Code Facts is not loaded');
    const api = await ext.activate(), st = await api.whenDict();
    log(SEC + 'FILM_CODEFACTS active=' + ext.isActive + ' version=' + ext.packageJSON.version + ' from=' + ext.extensionPath + ' dict_ok=' + !!(st && st.ok) + ' dict_stale=' + !!(st && st.stale) + ' tables=' + (st && st.ok ? st.tables.size : 0) + ' vscode=' + vscode.version);
    if (!st || !st.ok) throw new Error('the dictionary did not open: ' + (st && st.why));
    // the place: the first writer of the table whose own line names it (asked from the add-on's own command)
    const who = await api.askSaved('writers', [TABLE], false); let place = null;
    for (const r of who.rows) { const L = fs.readFileSync(path.join(WORK, r.File), 'utf8').split('\n')[r.Line - 1] || ''; const m = new RegExp('(?<![A-Za-z0-9_])' + TABLE + '(?![A-Za-z0-9_])').exec(L); if (m && r.Mode === 'W' && /^viewer\//.test(r.File) && L.length < 150) { place = { file: r.File, line: r.Line, col: m.index + 3, fn: r.FunctionName, text: L.trim().slice(0, 140) }; break; } }
    if (!place) throw new Error('no single-line writer of ' + TABLE + ' found');
    const doc = await vscode.workspace.openTextDocument(vscode.Uri.file(path.join(WORK, place.file))), ed = await vscode.window.showTextDocument(doc, { preview: false });
    const pos = new vscode.Position(place.line - 1, place.col); ed.selection = new vscode.Selection(pos, pos); ed.revealRange(new vscode.Range(pos, pos), vscode.TextEditorRevealType.InCenter); await sleep(1500);
    await shoot('v_code', { kind: 'code', file: place.file, line: place.line, fn: place.fn, text: place.text });
    // 1. the hover
    const hv = hoverText(await vscode.commands.executeCommand('vscode.executeHoverProvider', doc.uri, pos)), m = /\*\*(\d+)\*\* writing places? · \*\*(\d+)\*\* reading/.exec(hv) || [];
    await vscode.commands.executeCommand('editor.action.showHover'); await sleep(1800);
    await shoot('v_hover', { kind: 'hover', file: place.file, line: place.line, dictionary_hover: /\(Code Dictionary\)/.test(hv), writers: +m[1], readers: +m[2], apps: (/a table of ([^(]+) \(Code Dictionary\)/.exec(hv) || [])[1], links: (hv.match(/\]\(file:[^)]+\)/g) || []).length });
    await vscode.commands.executeCommand('editor.action.hideHover').then(() => {}, () => {}); await vscode.commands.executeCommand('cancelSelection').then(() => {}, () => {});
    // 2. Find All References (the peek the editor draws for Shift+F12's sibling)
    const refs = await vscode.commands.executeCommand('vscode.executeReferenceProvider', doc.uri, pos) || [], files = new Set(refs.map(r => r.uri.fsPath));
    fire('editor.action.referenceSearch.trigger'); await sleep(4500);
    await shoot('v_refs', { kind: 'refs', places: refs.length, files: files.size });
    await vscode.commands.executeCommand('closeReferenceSearch').then(() => {}, () => {}); await sleep(500);
    // 3. the saved questions, then one of them
    const S = require(path.join(WORK, 'devtools', 'code-facts', 'saved.js')).list();
    fire('codeFacts.askSaved'); await sleep(2200);
    await shoot('v_savedlist', { kind: 'savedlist', questions: S.length, names: S.map(q => '@' + q.name).join(' ') });
    await vscode.commands.executeCommand('workbench.action.closeQuickOpen').then(() => {}, () => {}); await sleep(600);
    fire('codeFacts.askSaved', 'writers', [TABLE]); await sleep(2500);
    await shoot('v_saved', { kind: 'saved', question: '@writers ' + TABLE, rows: who.rows.length, first: who.rows[0].File + ':' + who.rows[0].Line });
    await vscode.commands.executeCommand('workbench.action.closeQuickOpen').then(() => {}, () => {}); await sleep(400);
    log(SEC + 'FILM_VSC_DONE stills=5');
  } catch (e) { log(SEC + 'FILM_ERROR ' + (e && e.stack || e)); }
  fs.writeFileSync(path.join(OUT, 'done.vsc'), '1');
  await vscode.commands.executeCommand('workbench.action.closeWindow').then(() => {}, () => {});
};
