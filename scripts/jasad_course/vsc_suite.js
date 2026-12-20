// ⚠ DO NOT REMOVE — SCOPE: bim-compiler prompts/JASAD_ROADMAP.md H6 (the VS Code pictures of the course book). Adapted from scripts/film_jasad_tutorial/vsc_suite.js (read it: same mechanics, much less).
// The half that runs INSIDE the real VS Code (a private virtual display, a throwaway profile, the Code Facts add-on loaded from the bim-ootb tree). It reads the rows of the book
// (exercises.json: every exercise with needs "vscode"), performs each step's `vsc` action with the editor's own commands, and asks shoot_vsc.sh for a full-window still named after the step's
// picture id. The picture is then cropped by vsc_shots.js to the step's `crop`. Nothing is guessed: a line is found by TEXT in the file, and what a hover held is logged from the hover provider.
'use strict';
const fs = require('fs'), path = require('path'), vscode = require('vscode');
const sleep = ms => new Promise(r => setTimeout(r, ms)), OUT = process.env.FILM_OUT, WORK = process.env.FILM_WORK, SEC = '§';
const log = l => fs.appendFileSync(path.join(OUT, 'shots_vsc.log'), l + '\n');
const ex = (c, ...a) => vscode.commands.executeCommand(c, ...a).then(() => {}, () => {});
const fire = (c, ...a) => { vscode.commands.executeCommand(c, ...a).then(() => {}, () => {}); };   // a command that opens a pick list answers only when something is picked
async function shoot(name) {
  await ex('notifications.clearAll'); await sleep(500);
  const req = path.join(OUT, 'shoot.req'); fs.writeFileSync(req, name); for (let i = 0; i < 100 && fs.existsSync(req); i++) await sleep(100);
  log(SEC + 'FILM_SHOT name=' + name);
}
/** Typed keys: shoot_vsc.sh types the text into the focused editor window with xdotool (a quick-open box cannot be filled through the API). */
async function typeText(text) { const req = path.join(OUT, 'type.req'); fs.writeFileSync(req, text); for (let i = 0; i < 200 && fs.existsSync(req); i++) await sleep(100); await sleep(1200); }
const findLine = (file, re) => { const L = fs.readFileSync(path.join(WORK, file), 'utf8').split('\n'); for (let i = 0; i < L.length; i++) if (re.test(L[i])) return i + 1; return 0; };
exports.run = async function () {
  try {
    for (const c of ['workbench.action.closeAuxiliaryBar', 'workbench.action.closePanel', 'workbench.action.closeAllEditors']) await ex(c);
    const ext = vscode.extensions.getExtension('bim-devtools.code-facts'); if (!ext) throw new Error('Code Facts is not loaded');
    const api = await ext.activate(), st = await api.whenDict();
    log(SEC + 'FILM_CODEFACTS active=' + ext.isActive + ' version=' + ext.packageJSON.version + ' from=' + ext.extensionPath + ' dict_ok=' + !!(st && st.ok) + ' dict_stale=' + !!(st && st.stale));
    if (!st || !st.ok) throw new Error('the dictionary did not open: ' + (st && st.why));
    const J = JSON.parse(fs.readFileSync(process.env.FILM_JSON, 'utf8')), sid = (e, i) => 'ex' + e.id.replace(/\./g, '-') + '-s' + (i + 1);
    let doc = null, ed = null;
    for (const e of J.exercises.filter(x => x.needs === 'vscode')) for (let i = 0; i < e.steps.length; i++) {
      const v = e.steps[i].vsc || { action: 'hold' }, a = v.action;
      if (a === 'explorer') { if (v.file) { doc = await vscode.workspace.openTextDocument(vscode.Uri.file(path.join(WORK, v.file))); ed = await vscode.window.showTextDocument(doc, { preview: false }); await sleep(1200); } await ex('workbench.view.explorer'); await sleep(1800); }
      else if (a === 'quickOpen') { await ex('workbench.action.closeQuickOpen'); fire('workbench.action.quickOpen'); await sleep(1500); if (v.arg) await typeText(v.arg); }
      else if (a === 'closeQuick') { await ex('workbench.action.closeQuickOpen'); await sleep(500); }
      else if (a === 'openFile') { await ex('workbench.action.closeQuickOpen'); doc = await vscode.workspace.openTextDocument(vscode.Uri.file(path.join(WORK, v.file))); ed = await vscode.window.showTextDocument(doc, { preview: false }); await sleep(1500); }
      else if (a === 'find') { await ex('actions.find'); await ex('editor.actions.findWithArgs', { searchString: v.text, isRegex: false }); await sleep(1200); }
      else if (a === 'goto') { await ex('closeFindWidget'); const ln = findLine(v.file, new RegExp(v.regex)); ed = vscode.window.activeTextEditor; const pos = new vscode.Position(ln - 1, v.col || 0);
        ed.selection = new vscode.Selection(pos, pos); ed.revealRange(new vscode.Range(pos, pos), vscode.TextEditorRevealType.AtTop); await sleep(1200); log(SEC + 'FILM_AT file=' + v.file + ' line=' + ln); }
      else if (a === 'hover') { const ln = findLine(v.file, new RegExp(v.regex)), txt = fs.readFileSync(path.join(WORK, v.file), 'utf8').split('\n')[ln - 1], col = txt.indexOf(v.token) + 2;
        ed = vscode.window.activeTextEditor; const pos = new vscode.Position(ln - 1, col); ed.selection = new vscode.Selection(pos, pos); ed.revealRange(new vscode.Range(pos, pos), vscode.TextEditorRevealType.InCenter); await sleep(800);
        const hv = await vscode.commands.executeCommand('vscode.executeHoverProvider', ed.document.uri, pos) || [];
        log(SEC + 'FILM_HOVER_TEXT ' + sid(e, i) + ' ' + JSON.stringify((hv || []).map(h => (Array.isArray(h.contents) ? h.contents : [h.contents]).map(c => (typeof c === 'string' ? c : (c && c.value) || '')).join(' ')).join(' | ').slice(0, 400)));
        await ex('editor.action.showHover'); await sleep(2500); }
      await shoot(sid(e, i));
    }
    log(SEC + 'FILM_VSC_DONE');
  } catch (e) { log(SEC + 'FILM_ERROR ' + (e && e.stack || e)); }
  fs.writeFileSync(path.join(OUT, 'done.vsc'), '1');
  await vscode.commands.executeCommand('workbench.action.closeWindow').then(() => {}, () => {});
};
