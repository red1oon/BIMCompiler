// ⚠ DO NOT REMOVE — FILM 11 "JASAD case study 1" (prompts/FILM_IMMERSIVE_SOFTWARE.md "# FILM 11"): the half that runs INSIDE the real VS Code (a private display, a throwaway profile, the Code Facts add-on loaded from the
// bim-ootb tree). It gives cases/01.vsc.js the developer's desk: the real INTEGRATED TERMINAL (recorded whole by `script`, so every command's raw output and exit status are kept as they happened), the real editor, the
// Problems list, the touch panel. Each still asks shoot_vsc.sh for a screenshot and logs `§FILM_SHOT name=… {facts}` with what the terminal's own rows / the editor / the panel's DOM held, plus `§FILM_BOXES` rectangles
// taken from the DOM's own layout (device pixels of the still). Nothing is read off a picture. Read out/shots_vsc.log after every run.
'use strict';
const fs = require('fs'), path = require('path'), vscode = require('vscode');
const sleep = ms => new Promise(r => setTimeout(r, ms)), OUT = process.env.FILM_OUT, WORK = process.env.FILM_WORK, SEC = '§', PORT = process.env.FILM_CDP || '9343', SESSION = path.join(OUT, 'session.typescript'), MARK = '\u001b]777;M;';
const log = l => fs.appendFileSync(path.join(OUT, 'shots_vsc.log'), l + '\n');
let br = null, term = null;
async function frames() { if (!br) { const pp = require(process.env.PUPPETEER_PATH || path.join(require('os').homedir(), 'bim-compiler', 'node_modules', 'puppeteer')); br = await pp.connect({ browserURL: 'http://127.0.0.1:' + PORT, defaultViewport: null }); } const ps = await br.pages(); return ps.reduce((a, p) => a.concat(p.frames()), []); }
async function pageFrame() { for (const f of await frames()) { try { if (await f.evaluate(() => !!document.querySelector('.monaco-workbench'))) return f; } catch (e) { /* no */ } } return null; }
async function panelFrame() { for (const f of await frames()) { try { if (await f.evaluate(() => !!document.getElementById('shapes') && !!document.getElementById('rows'))) return f; } catch (e) { /* not this one */ } } return null; }

// ---- where things are on the screen: rectangles from the DOM's own layout ------------------------------------------------------------------------------------------------------
// find(rowSelector, regexSource[, nth]) -> the rectangle of the matched text inside the first (or nth) row whose text matches; device pixels of the window.
async function find(sel, re, nth) {
  const f = await pageFrame();
  return f.evaluate((sel, re, nth) => {
    const rx = new RegExp(re); let n = 0;
    for (const row of document.querySelectorAll(sel)) {
      const nodes = [], w = document.createTreeWalker(row, NodeFilter.SHOW_TEXT); let t; let s = '';
      while ((t = w.nextNode())) { nodes.push({ t, at: s.length }); s += t.textContent.replace(/\u00a0/g, ' '); }
      const m = rx.exec(s); if (!m || !row.getBoundingClientRect().width) continue;
      if (n++ < (nth || 0)) continue;
      const pos = i => { let k = nodes.length - 1; while (k > 0 && nodes[k].at > i) k--; return [nodes[k].t, i - nodes[k].at]; };
      const r = document.createRange(), a = pos(m.index), b = pos(m.index + m[0].length - 1); r.setStart(a[0], a[1]); r.setEnd(b[0], Math.min(b[1] + 1, b[0].textContent.length));
      const bx = r.getBoundingClientRect(), d = devicePixelRatio; return [bx.left * d, bx.top * d, bx.right * d, bx.bottom * d].map(Math.round);
    }
    return null;
  }, sel, re, nth || 0);
}
const boxOf = async sel => { const f = await pageFrame(); return f.evaluate(sel => { const e = [...document.querySelectorAll(sel)].find(x => x.getBoundingClientRect().width > 0); if (!e) return null; const r = e.getBoundingClientRect(), d = devicePixelRatio; return [r.left * d, r.top * d, r.right * d, r.bottom * d].map(Math.round); }, sel); };
const TERMROWS = '.terminal-wrapper.active .xterm-rows > div', EDROWS = '.editor-group-container.active .view-line, .editor-instance .view-line';
async function termRows() { const f = await pageFrame(); return f.evaluate(sel => [...document.querySelectorAll(sel)].map(d => d.textContent.replace(/\u00a0/g, ' ').replace(/\s+$/, '')), TERMROWS); }

/** every text row on the screen now, with the rectangle of its own text (device pixels of the still): terminal rows, editor lines, Problems rows */
async function screenText() { const f = await pageFrame(); return f.evaluate((T, E) => { const d = devicePixelRatio, one = sel => [...document.querySelectorAll(sel)].map(row => { if (!row.getBoundingClientRect().width) return null; const t = row.textContent.replace(/\u00a0/g, ' ').replace(/\s+$/, ''); if (!t.trim()) return null; const r = document.createRange(); r.selectNodeContents(row); const rs = [...r.getClientRects()].filter(x => x.width); if (!rs.length) return null; const b = row.getBoundingClientRect(); const w = document.createTreeWalker(row, NodeFilter.SHOW_TEXT); let n, last = null, len = 0; while ((n = w.nextNode())) { const s = n.textContent.replace(/\u00a0/g, ' '); if (len + s.length >= t.length) { last = [n, t.length - len]; break; } len += s.length; } const end = document.createRange(); if (last) { const first = document.createTreeWalker(row, NodeFilter.SHOW_TEXT).nextNode(); end.setStart(first, 0); end.setEnd(last[0], Math.min(last[1], last[0].textContent.length)); } const x = last ? end.getBoundingClientRect() : b; return { t, r: [x.left * d, b.top * d, x.right * d, b.bottom * d].map(Math.round) }; }).filter(Boolean);
  return { term: one(T), ed: one(E), problems: one('.markers-panel .monaco-list-row') }; }, TERMROWS, EDROWS); }

// ---- the stills -------------------------------------------------------------------------------------------------------------------------------------------------------------
async function still(name) { const req = path.join(OUT, 'shoot.req'); fs.writeFileSync(req, name); for (let i = 0; i < 200 && fs.existsSync(req); i++) await sleep(50); if (fs.existsSync(req)) throw new Error('no still ' + name); }
/** A still with its facts. finds = { boxName: [rowSelector | 'term' | 'editor', regex] | [null, cssSelector] } */
async function shoot(name, facts, finds) {
  const f = Object.assign({}, facts); await still(name);
  f.screen = await screenText();
  const boxes = {}; for (const [k, v] of Object.entries(finds || {})) boxes[k] = v[0] === null ? await boxOf(v[1]) : await find(v[0] === 'term' ? TERMROWS : v[0] === 'editor' ? EDROWS : v[0], v[1], v[2]);
  log(SEC + 'FILM_SHOT name=' + name + ' ' + JSON.stringify(f)); if (finds) log(SEC + 'FILM_BOXES name=' + name + ' ' + JSON.stringify(boxes));
  const miss = Object.entries(boxes).filter(([, b]) => !b).map(([k]) => k); if (miss.length) log(SEC + 'FILM_BOX_MISSING name=' + name + ' ' + miss.join(','));
  return boxes;
}

// ---- the integrated terminal -----------------------------------------------------------------------------------------------------------------------------------------------
const session = () => { try { return fs.readFileSync(SESSION, 'utf8'); } catch (e) { return ''; } };
const marks = () => session().split(MARK).length - 1;
async function openTerm() {
  const rc = path.join(OUT, 'deskrc');
  fs.writeFileSync(rc, "PS1='bim-ootb $ '\nexport GIT_PAGER=cat PAGER=cat HISTFILE=/dev/null\nPROMPT_COMMAND='printf \"\\033]777;M;%s\\007\" \"$?\"'\ncd \"" + WORK + "\"\n");
  term = vscode.window.createTerminal({ name: 'bash', shellPath: '/usr/bin/script', shellArgs: ['-qfc', 'bash --noprofile --rcfile ' + rc + ' -i', SESSION], cwd: WORK });
  term.show(false); for (let i = 0; i < 200 && marks() < 1; i++) await sleep(100); if (!marks()) throw new Error('the terminal did not start');
  await sleep(800);
}
/**
 * The developer types a command and runs it. Stills: <id>_k01.. while typing (2 characters each), <id>_ret (typed, not yet run), <id>_wait (only when the command is still running after 3 s), <id>_out (its answer).
 * The raw output of this command alone goes to out/cmd_<id>.log with its exit status and its measured seconds.
 */
async function run(id, typed, opt) {
  opt = opt || {}; await vscode.commands.executeCommand('notifications.clearAll').then(() => {}, () => {}); term.show(false); await sleep(500);
  if (opt.clear !== false) { await vscode.commands.executeCommand('workbench.action.terminal.clear'); await sleep(300); }
  const n0 = marks(), at = session().length; let k = 0;
  await shoot(id + '_k00', { kind: 'type', typed: '' });
  for (let i = 0; i < typed.length; i += 3) { term.sendText(typed.slice(i, i + 3), false); await sleep(90); await still(id + '_k' + String(++k).padStart(2, '0')); log(SEC + 'FILM_SHOT name=' + id + '_k' + String(k).padStart(2, '0') + ' {"kind":"type"}'); }
  await sleep(300); await shoot(id + '_ret', { kind: 'typed', typed });
  const t0 = Date.now(); term.sendText('', true); let waited = false;
  while (marks() <= n0) { await sleep(200); if (!waited && Date.now() - t0 > 3000) { waited = true; await shoot(id + '_wait', { kind: 'wait', after_s: +((Date.now() - t0) / 1000).toFixed(1) }); } if (Date.now() - t0 > (opt.timeout || 900000)) throw new Error(id + ' did not finish'); }
  const secs = +((Date.now() - t0) / 1000).toFixed(1); await sleep(900);
  const chunk = session().slice(at), exit = +(new RegExp('\\u001b\\]777;M;(\\d+)\\u0007').exec(chunk) || [0, -1])[1];
  const plain = chunk.split(MARK)[0].replace(/\u001b\][^\u0007]*\u0007/g, '').replace(/\u001b\[[0-9;?]*[ -\/]*[@-~]/g, '').replace(/\r\n/g, '\n').replace(/\r/g, '');
  const body = plain.indexOf('\n') >= 0 ? plain.slice(plain.indexOf('\n') + 1) : '';   // the first line is the echo of what was typed
  fs.writeFileSync(path.join(OUT, 'cmd_' + id + '.log'), '$ ' + typed + '\n' + body + '§EXIT ' + exit + '\n§SECONDS ' + secs + '\n');
  log(SEC + 'FILM_CMD id=' + id + ' exit=' + exit + ' seconds=' + secs + ' lines=' + body.split('\n').filter(Boolean).length);
  await shoot(id + '_out', { kind: 'out', typed, exit, seconds: secs }, opt.finds);
  return { exit, secs, body };
}
const maximize = async on => { const f = await pageFrame(), h = await f.evaluate(() => { const p = document.querySelector('.part.panel'); return p && p.getBoundingClientRect().height; }), big = h > 500; if (on !== big) { await vscode.commands.executeCommand('workbench.action.toggleMaximizedPanel'); await sleep(900); } };

// ---- the touch panel: its own DOM -----------------------------------------------------------------------------------------------------------------------------------------
async function panelFacts() {
  const f = await panelFrame(); if (!f) throw new Error('the touch panel page was not found over the debugging port');
  return f.evaluate(() => { const q = s => [...document.querySelectorAll(s)], txt = s => (document.querySelector(s) || {}).textContent || '', mode = t => t.classList.contains('writes') ? 'writes' : t.classList.contains('reads') ? 'reads' : 'calls';
    return { head: txt('#head'), rows: q('#rows tr.row').map(tr => [...tr.children].slice(1).map(c => c.textContent).join(' ')), chipsLit: q('#chips .shape.lit').map(t => t.querySelector('b').textContent + ' ' + mode(t)), lit: q('.shape.lit').length, litWrites: q('.shape.lit.writes').length, litReads: q('.shape.lit.reads').length }; });
}
async function panelBoxes() {
  const f = await panelFrame(); let x = 0, y = 0, cur = f; while (cur.parentFrame()) { const fe = await cur.frameElement(); if (!fe) break; const r = await fe.evaluate(e => { const b = e.getBoundingClientRect(); return [b.left, b.top]; }); x += r[0]; y += r[1]; cur = cur.parentFrame(); }
  const page = await pageFrame(), dpr = await page.evaluate(() => devicePixelRatio);
  const raw = await f.evaluate(() => { const b = e => { if (!e) return null; const r = e.getBoundingClientRect(); return r.width ? [r.left, r.top, r.right, r.bottom] : null; }, q = s => [...document.querySelectorAll(s)];
    return { head: b(document.getElementById('head')), wrow: b(q('#rows tr.row').find(tr => tr.children[1].textContent === 'table')), rows: b(document.getElementById('rows')), chip: b(document.querySelector('#chips .shape.lit')) }; });
  const conv = v => v && [(v[0] + x) * dpr, (v[1] + y) * dpr, (v[2] + x) * dpr, (v[3] + y) * dpr].map(Math.round);
  const o = {}; for (const k of Object.keys(raw)) o[k] = conv(raw[k]); return o;
}
async function panelShot(name, extra) { const fa = await panelFacts(), bx = await panelBoxes(); await still(name); fa.screen = await screenText(); log(SEC + 'FILM_SHOT name=' + name + ' ' + JSON.stringify(Object.assign({ kind: 'panel' }, fa, extra || {}))); log(SEC + 'FILM_BOXES name=' + name + ' ' + JSON.stringify(bx)); return fa; }

exports.run = async function () {
  try {
    for (const c of ['workbench.action.closeAuxiliaryBar', 'workbench.action.closePanel', 'workbench.action.closeSidebar']) await vscode.commands.executeCommand(c).then(() => {}, () => {});
    const ext = vscode.extensions.getExtension('bim-devtools.code-facts'); if (!ext) throw new Error('Code Facts is not loaded');
    const api = await ext.activate(), st = await api.whenDict();
    log(SEC + 'FILM_CODEFACTS active=' + ext.isActive + ' version=' + ext.packageJSON.version + ' dict_ok=' + !!(st && st.ok) + ' dict_stale=' + !!(st && st.stale) + ' dict_file=' + (st && st.file) + ' tables=' + (st && st.ok ? st.tables.size : 0) + ' vscode=' + vscode.version);
    if (!st || !st.ok) throw new Error('the dictionary did not open: ' + (st && st.why));
    const fire = (c, ...a) => { vscode.commands.executeCommand(c, ...a).then(() => {}, () => {}); };
    const ctx = { vscode, fs, path, sleep, log, SEC, WORK, OUT, api, ext, fire, shoot, still, find, boxOf, run, openTerm, maximize, termRows, pageFrame, panelFrame, panelShot, EDROWS, TERMROWS, frames };
    await require(path.join(__dirname, 'cases', (process.env.FILM_CASE || '01') + '.vsc.js')).run(ctx);
    log(SEC + 'FILM_VSC_DONE');
  } catch (e) { log(SEC + 'FILM_ERROR ' + (e && e.stack || e)); }
  try { if (br) br.disconnect(); } catch (e) { /* closing */ }
  fs.writeFileSync(path.join(OUT, 'done.vsc'), '1');
  await vscode.commands.executeCommand('workbench.action.closeWindow').then(() => {}, () => {});
};
