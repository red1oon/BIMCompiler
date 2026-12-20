// ⚠ DO NOT REMOVE — JASAD tutorial series (prompts/FILM_IMMERSIVE_SOFTWARE.md "# JASAD TUTORIAL SERIES"; adapted from scripts/film_touch_panel/vsc_suite.js): the half that runs INSIDE the real VS Code (a private display, a throwaway profile).
// It activates the Code Facts add-on (loaded from the bim-ootb tree, or INSTALLED from its .vsix in episode 1), then runs episodes/<EP>.vsc.js with a context of helpers: shoot(name, facts, boxes) asks shoot_vsc.sh for a still and logs
// `§FILM_SHOT name=… {facts}` with what the editor's own providers / the panel's own DOM held (read over the debugging port); the film's numbers come from those lines, never from a picture. Read out/epNN/shots_vsc.log.
'use strict';
const fs = require('fs'), path = require('path'), vscode = require('vscode');
const sleep = ms => new Promise(r => setTimeout(r, ms)), OUT = process.env.FILM_OUT, WORK = process.env.FILM_WORK, EP = process.env.FILM_EP, SEC = '§', PORT = process.env.FILM_CDP || '9340';
const log = l => fs.appendFileSync(path.join(OUT, 'shots_vsc.log'), l + '\n');
let br = null;
async function frames() { if (!br) { const pp = require(process.env.PUPPETEER_PATH || require('path').join(require('os').homedir(), 'bim-compiler', 'node_modules', 'puppeteer')); br = await pp.connect({ browserURL: 'http://127.0.0.1:' + PORT, defaultViewport: null }); } const ps = await br.pages(); return ps.reduce((a, p) => a.concat(p.frames()), []); }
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
      lit: un(lit), litFirst: lit[0] || null, litCount: lit.length, offHead: b(hs[2]), off: b(document.getElementById('off')), stepsHead: b(hs[3]), steps: b(document.getElementById('steps')), msg: b(document.getElementById('msg')), legend: b(document.querySelector('.legend')), docsHead: b(hs[3] && hs[3].textContent.indexOf('trade cycle') >= 0 ? hs[3] : null), docs: b(document.getElementById('docs')), litDoc: un(q('#docs .shape.lit').map(b)) }; });
  const conv = v => v && v.map((n, i) => Math.round((n + (i % 2 ? off.y : off.x)) * dpr * 10) / 10);
  const out = { dpr, origin: off }; for (const k of Object.keys(raw)) out[k] = Array.isArray(raw[k]) ? conv(raw[k]) : raw[k]; out.wrowCells = raw.wrowCells ? raw.wrowCells.map(conv) : null; out.litFirst = conv(raw.litFirst); return out;
}
async function shoot(name, facts, boxes, keepNotes) {
  if (!keepNotes) { await vscode.commands.executeCommand('notifications.clearAll').then(() => {}, () => {}); await sleep(400); }
  const req = path.join(OUT, 'shoot.req'); fs.writeFileSync(req, name); for (let i = 0; i < 100 && fs.existsSync(req); i++) await sleep(100);
  log(SEC + 'FILM_SHOT name=' + name + ' ' + JSON.stringify(facts)); if (boxes) log(SEC + 'FILM_BOXES name=' + name + ' ' + JSON.stringify(boxes));
}
const fire = (c, ...a) => { vscode.commands.executeCommand(c, ...a).then(() => {}, () => {}); };   // a command that opens a pick list answers only when something is picked
const closeQuick = async () => { await vscode.commands.executeCommand('workbench.action.closeQuickOpen').then(() => {}, () => {}); await sleep(500); };

const hoverText = hs => (hs || []).map(h => (Array.isArray(h.contents) ? h.contents : [h.contents]).map(c => (typeof c === 'string' ? c : (c && c.value) || '')).join(' ')).join(' | ');
// the first line of a file (1-based) whose text matches the regex (the cheat sheet's own line numbers drift: the function name and the text are trusted, not the number)
const findLine = (file, re, nth) => { const L = fs.readFileSync(path.join(WORK, file), 'utf8').split('\n'); let n = 0; for (let i = 0; i < L.length; i++) if (re.test(L[i]) && ++n > (nth || 0)) return i + 1; return 0; };
exports.run = async function () {
  try {
    for (const c of ['workbench.action.closeAuxiliaryBar', 'workbench.action.closePanel', 'workbench.action.closeSidebar']) await vscode.commands.executeCommand(c).then(() => {}, () => {});
    const ext = vscode.extensions.getExtension('bim-devtools.code-facts'); if (!ext) throw new Error('Code Facts is not loaded');
    const api = await ext.activate(), st = await api.whenDict();
    log(SEC + 'FILM_CODEFACTS ep=' + EP + ' active=' + ext.isActive + ' version=' + ext.packageJSON.version + ' from=' + ext.extensionPath + ' dict_ok=' + !!(st && st.ok) + ' dict_stale=' + !!(st && st.stale) + ' tables=' + (st && st.ok ? st.tables.size : 0) + ' vscode=' + vscode.version);
    if (!st || !st.ok) throw new Error('the dictionary did not open: ' + (st && st.why));
    const open = async file => { const doc = await vscode.workspace.openTextDocument(vscode.Uri.file(path.join(WORK, file))), ed = await vscode.window.showTextDocument(doc, { preview: false }); return { doc, ed }; };
    const cursor = async (ed, line, col, top) => { const pos = new vscode.Position(line - 1, col == null ? 8 : col); ed.selection = new vscode.Selection(pos, pos); ed.revealRange(new vscode.Range(pos, pos), top ? vscode.TextEditorRevealType.AtTop : vscode.TextEditorRevealType.InCenter); await sleep(1200); return pos; };
    const snap = async (name, extra) => { const p = await panelFrame(), fa = await panelFacts(p), bx = await panelBoxes(p); await shoot(name, Object.assign({ kind: 'panel' }, fa, extra || {}), bx); return fa; };
    const ctx = { vscode, fs, path, sleep, log, SEC, WORK, OUT, EP, api, st, ext, shoot, fire, closeQuick, frames, panelFrame, pageFrame, panelFacts, panelBoxes, snap, open, cursor, findLine, hoverText };
    await require(path.join(__dirname, 'episodes', EP + '.vsc.js')).run(ctx);
    log(SEC + 'FILM_VSC_DONE ep=' + EP);
  } catch (e) { log(SEC + 'FILM_ERROR ' + (e && e.stack || e)); }
  try { if (br) br.disconnect(); } catch (e) { /* closing */ }
  fs.writeFileSync(path.join(OUT, 'done.vsc'), '1');
  await vscode.commands.executeCommand('workbench.action.closeWindow').then(() => {}, () => {});
};
