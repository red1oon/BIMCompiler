// ⚠ DO NOT REMOVE — film 10 (prompts/FILM_IMMERSIVE_SOFTWARE.md FILM 10; adapted from scripts/film_code_dictionary/vsc_suite.js): the half that runs INSIDE the real VS Code (a private display, a throwaway
// profile; the Code Facts add-on loaded from the bim-ootb tree itself). It does the real thing in the editor: the code of onPointerUp, the command "Outline of the function under the cursor", the command
// palette typed with "Show what this function touches", the touch panel opened beside the code, the cursor moved into three functions of ONE file. After each step it asks shoot_vsc.sh for a still and
// logs `§FILM_SHOT name=…` with what the add-on's own commands answered AND what the PANEL'S OWN DOM held (read over the editor's debugging port: lit tiles by mode, rows, off-rows, steps, the message),
// plus `§FILM_BOXES name=…` (where each part sits in the still, in pixels of the still, from the DOM's own layout, never by hand). The film's numbers come from those lines, never from a picture.
'use strict';
const fs = require('fs'), path = require('path'), vscode = require('vscode');
const sleep = ms => new Promise(r => setTimeout(r, ms)), OUT = process.env.FILM_OUT, WORK = process.env.FILM_WORK, SEC = '§', FILE = 'viewer/grid_drag.js', PORT = process.env.FILM_CDP || '9340';
const log = l => fs.appendFileSync(path.join(OUT, 'shots_vsc.log'), l + '\n');
let br = null;
async function frames() { if (!br) { const pp = require(process.env.PUPPETEER_PATH || '/home/red1/bim-compiler/node_modules/puppeteer'); br = await pp.connect({ browserURL: 'http://127.0.0.1:' + PORT, defaultViewport: null }); } const ps = await br.pages(); return ps.reduce((a, p) => a.concat(p.frames()), []); }
async function panelFrame() { for (const f of await frames()) { try { if (await f.evaluate(() => !!document.getElementById('shapes') && !!document.getElementById('rows'))) return f; } catch (e) { /* not this one */ } } return null; }
async function pageFrame() { for (const f of await frames()) { try { if (await f.evaluate(() => !!document.querySelector('.monaco-workbench'))) return f; } catch (e) { /* no */ } } return null; }
// the DOM's own numbers for what the panel draws now, and where each part sits (device pixels of the whole window)
async function panelFacts(f) {
  return f.evaluate(() => { const q = s => [...document.querySelectorAll(s)], txt = s => (document.querySelector(s) || {}).textContent || '';
    return { head: txt('#head'), msg: txt('#msg'), rows: q('#rows tr.row').length, tableRows: q('#rows tr.row').filter(tr => tr.children[1].textContent === 'table').length, tableNames: q('#rows tr.row').filter(tr => tr.children[1].textContent === 'table').map(tr => tr.children[2].textContent + ' ' + tr.children[3].textContent),
      tiles: q('.shape').length, litWrites: q('.shape.lit.writes').length, litReads: q('.shape.lit.reads').length, lit: q('.shape.lit').length, off: q('#off tr.row').length, steps: q('#steps .step').length, effects: [...new Set(q('.shape.lit .eff').map(e => e.textContent.trim()))].join(' / ') }; });
}
async function offsetOf(f) { let x = 0, y = 0, cur = f; while (cur.parentFrame()) { const fe = await cur.frameElement(); if (!fe) break; const r = await fe.evaluate(e => { const b = e.getBoundingClientRect(); return [b.left, b.top]; }); x += r[0]; y += r[1]; cur = cur.parentFrame(); } return { x, y }; }
async function panelBoxes(f) {
  const off = await offsetOf(f), dpr = await f.evaluate(() => devicePixelRatio);
  const raw = await f.evaluate(() => { const b = e => { if (!e) return null; const r = e.getBoundingClientRect(); return [r.left, r.top, r.right, r.bottom]; }, q = s => [...document.querySelectorAll(s)];
    const un = bs => bs.length ? [Math.min(...bs.map(x => x[0])), Math.min(...bs.map(x => x[1])), Math.max(...bs.map(x => x[2])), Math.max(...bs.map(x => x[3]))] : null, hs = q('h3');
    const wrow = q('#rows tr.row').find(tr => tr.children[1].textContent === 'table'), lit = q('.shape.lit').map(b), trows = q('#rows tr.row').filter(tr => tr.children[1].textContent === 'table').map(b);
    return { head: b(document.getElementById('head')), rowsHead: b(hs[0]), rows: b(document.getElementById('rows')), wrow: b(wrow), trows: un(trows), wrowName: wrow ? wrow.children[2].textContent : null, wrowCells: wrow ? [...wrow.children].map(b) : null, buildingHead: b(hs[1]), tiles: b(document.getElementById('shapes')),
      lit: un(lit), litFirst: lit[0] || null, litCount: lit.length, offHead: b(hs[2]), off: b(document.getElementById('off')), stepsHead: b(hs[3]), steps: b(document.getElementById('steps')), msg: b(document.getElementById('msg')), legend: b(document.querySelector('.legend')) }; });
  const conv = v => v && v.map((n, i) => Math.round((n + (i % 2 ? off.y : off.x)) * dpr * 10) / 10);
  const out = { dpr, origin: off }; for (const k of Object.keys(raw)) out[k] = Array.isArray(raw[k]) ? conv(raw[k]) : raw[k]; out.wrowCells = raw.wrowCells ? raw.wrowCells.map(conv) : null; out.litFirst = conv(raw.litFirst); return out;
}
async function shoot(name, facts, boxes) {
  await vscode.commands.executeCommand('notifications.clearAll').then(() => {}, () => {}); await sleep(400);
  const req = path.join(OUT, 'shoot.req'); fs.writeFileSync(req, name); for (let i = 0; i < 100 && fs.existsSync(req); i++) await sleep(100);
  log(SEC + 'FILM_SHOT name=' + name + ' ' + JSON.stringify(facts)); if (boxes) log(SEC + 'FILM_BOXES name=' + name + ' ' + JSON.stringify(boxes));
}
const fire = (c, ...a) => { vscode.commands.executeCommand(c, ...a).then(() => {}, () => {}); };   // a command that opens a pick list answers only when something is picked
const closeQuick = async () => { await vscode.commands.executeCommand('workbench.action.closeQuickOpen').then(() => {}, () => {}); await sleep(500); };
exports.run = async function () {
  try {
    for (const c of ['workbench.action.closeAuxiliaryBar', 'workbench.action.closePanel', 'workbench.action.closeSidebar']) await vscode.commands.executeCommand(c).then(() => {}, () => {});
    const ext = vscode.extensions.getExtension('bim-devtools.code-facts'); if (!ext) throw new Error('Code Facts is not loaded');
    const api = await ext.activate(), st = await api.whenDict();
    log(SEC + 'FILM_CODEFACTS active=' + ext.isActive + ' version=' + ext.packageJSON.version + ' from=' + ext.extensionPath + ' dict_ok=' + !!(st && st.ok) + ' dict_stale=' + !!(st && st.stale) + ' tables=' + (st && st.ok ? st.tables.size : 0) + ' vscode=' + vscode.version + ' commands=' + (await vscode.commands.getCommands(true)).filter(c => /^codeFacts\.(touchPanel|outlineHere|callersHere)$/.test(c)).join(','));
    if (!st || !st.ok) throw new Error('the dictionary did not open: ' + (st && st.why));
    const doc = await vscode.workspace.openTextDocument(vscode.Uri.file(path.join(WORK, FILE))), ed = await vscode.window.showTextDocument(doc, { preview: false });
    const at = async (line, top) => { const pos = new vscode.Position(line - 1, 8); ed.selection = new vscode.Selection(pos, pos); ed.revealRange(new vscode.Range(pos, pos), top ? vscode.TextEditorRevealType.AtTop : vscode.TextEditorRevealType.InCenter); await sleep(1200); };
    // the three functions of the take, each found from the dictionary by the line the cursor will stand on (the add-on's own touchAt names the function that holds it)
    const L = { up: 682, casc: 171, strat: 225 }, O = {};
    for (const k of Object.keys(L)) { O[k] = await api.touchAt(FILE, L[k]); if (!O[k].ok) throw new Error('touchAt ' + k + ': ' + O[k].why); }
    log(SEC + 'FILM_FUNCTIONS ' + Object.keys(L).map(k => k + '=' + O[k].fn.Name + '@' + O[k].fn.Line + '-' + O[k].fn.EndLine + '(cursor ' + L[k] + ')').join(' '));
    // b1: the function as it is: the real code, no explanation
    await at(O.up.fn.Line, true);
    await shoot('b_code', { kind: 'code', file: FILE, fn: O.up.fn.Name, line: O.up.fn.Line, endLine: O.up.fn.EndLine });
    // o2: the add-on command "Outline of the function under the cursor": its pick list
    await at(L.up);
    const out = await api.outlineHere(FILE, L.up, false); fire('codeFacts.outlineHere'); await sleep(2500);
    await shoot('o_pick', { kind: 'outline_pick', fn: out.fn.Name, rows: out.rows.length, first: out.rows[0].Line + ' ' + out.rows[0].Step });
    await closeQuick();
    // t1: the command typed into the palette, then run: the panel opens beside the code
    await at(L.up);
    fire('workbench.action.quickOpen', '>Code Facts: Show what this function touches'); await sleep(2200);
    const pf = await pageFrame(), top = pf ? await pf.evaluate(() => { const r = document.querySelector('.quick-input-list .monaco-list-row.focused') || document.querySelector('.quick-input-list .monaco-list-row'); return r ? r.textContent.replace(/\s+/g, ' ').trim() : ''; }) : '';
    await shoot('t_palette', { kind: 'palette', typed: 'Code Facts: Show what this function touches', top_item: top });
    await closeQuick();
    const t0 = Date.now(), opened = await vscode.commands.executeCommand('codeFacts.touchPanel'); let ready = false; for (let i = 0; i < 100 && !ready; i++) { await sleep(100); const p = await panelFrame().catch(() => null); ready = !!p && await p.evaluate(() => document.querySelectorAll('#rows tr.row').length > 0).catch(() => false); }
    log(SEC + 'FILM_PANEL_OPEN ms_to_rows=' + (Date.now() - t0) + ' ready=' + ready); await sleep(2000); await at(L.up); await sleep(1500);
    let pnl = await panelFrame(); if (!pnl) throw new Error('the touch panel page was not found over the debugging port');
    const snap = async (name, extra) => { const p = await panelFrame(), fa = await panelFacts(p), bx = await panelBoxes(p); await shoot(name, Object.assign({ kind: 'panel' }, fa, extra || {}), bx); return fa; };
    const fUp = await snap('t_up', { fn: O.up.fn.Name, cursor_line: L.up, scrolled: 'top' });
    // the panel scrolled to its steps (the third part), and to "Not on the picture"
    await pnl.evaluate(() => document.getElementById('off').scrollIntoView({ block: 'start' })); await sleep(700);
    const fOff = await snap('t_off', { fn: O.up.fn.Name, cursor_line: L.up, scrolled: 'off' });
    await pnl.evaluate(() => document.getElementById('steps').scrollIntoView({ block: 'start' })); await sleep(700);
    await snap('t_steps', { fn: O.up.fn.Name, cursor_line: L.up, scrolled: 'steps' });
    await pnl.evaluate(() => window.scrollTo(0, 0)); await sleep(300);
    // the cursor into a function that only reads (the panel follows: no command)
    await at(L.casc); await sleep(1800); pnl = await panelFrame();
    const fCa = await snap('t_casc', { fn: O.casc.fn.Name, cursor_line: L.casc, scrolled: 'top' });
    // the cursor into a function that touches nothing
    await at(L.strat); await sleep(1800); pnl = await panelFrame();
    const fSt = await snap('t_strat', { fn: O.strat.fn.Name, cursor_line: L.strat, scrolled: 'top' });
    log(SEC + 'FILM_PANEL_SUMMARY up(writes=' + fUp.litWrites + ' reads=' + fUp.litReads + ' off=' + fOff.off + ') casc(writes=' + fCa.litWrites + ' reads=' + fCa.litReads + ' tableRows=' + fCa.tableRows + ') strat(lit=' + fSt.lit + ' steps=' + fSt.steps + ' msg=' + JSON.stringify(fSt.msg.slice(0, 60)) + ') opened=' + JSON.stringify(opened && { ok: opened.ok }));
    log(SEC + 'FILM_VSC_DONE stills=7');
  } catch (e) { log(SEC + 'FILM_ERROR ' + (e && e.stack || e)); }
  try { if (br) br.disconnect(); } catch (e) { /* closing */ }
  fs.writeFileSync(path.join(OUT, 'done.vsc'), '1');
  await vscode.commands.executeCommand('workbench.action.closeWindow').then(() => {}, () => {});
};
