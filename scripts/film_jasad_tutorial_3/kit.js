// SPDX-License-Identifier: MIT
// # ⚠ DO NOT REMOVE — JASAD tutorial, second builder (prompts/FILM_IMMERSIVE_SOFTWARE.md "JASAD TUTORIAL 09 AND 10"): the take kit. Taken from scripts/film_m2d_user_pov/lib.js (one frame at a time, the user's hand recorded with
// the frame it was made on) and adapted from a web page to the REAL VS CODE: a private virtual display (Xvfb, never the owner's screen: no session bus), a throwaway profile, no GPU, the Code Facts add-on of the filmed tree.
// A take writes NNNNN.jpg (one per change of the screen) + take.json: frames [{ i: picture, x, y: pointer }], events [{ f, kind, label }], marks, and per picture the TEXT on the screen with its place, read from the
// editor's own layout (never off a picture). Read take.log after every run.
'use strict';
const fs = require('fs'), path = require('path'), os = require('os'), cp = require('child_process');
const W = process.env.WORK || path.join(os.homedir(), '.cache', 'film_jasad_tutorial_3'), TREE = process.env.OOTB || '/tmp/wt-ootb-film-jasad';
const VW = 1280, VH = 536, REHEARSE = !!process.env.REHEARSE, DSF = 3, DISP = process.env.FILM_DISPLAY || ':95', PORT = +(process.env.FILM_CDP || 9355), BIN = process.env.VSCODE_BIN || '/snap/code/current/usr/share/code/code';
const puppeteer = require(process.env.PUPPETEER_PATH || path.join(os.homedir(), 'bim-compiler', 'node_modules', 'puppeteer'));
const sleep = ms => new Promise(r => setTimeout(r, ms));
const git = (...a) => cp.execFileSync('git', ['-C', TREE].concat(a), { encoding: 'utf8' }).trim();
const SETTINGS = { 'window.zoomLevel': 0, 'window.titleBarStyle': 'native', 'window.menuBarVisibility': 'hidden', 'window.commandCenter': false, 'workbench.layoutControl.enabled': false, 'workbench.activityBar.location': 'hidden', 'workbench.statusBar.visible': false,
  'workbench.startupEditor': 'none', 'workbench.tips.enabled': false, 'workbench.colorTheme': 'Default Dark Modern', 'breadcrumbs.enabled': false, 'editor.minimap.enabled': false, 'editor.fontSize': 14, 'editor.fontFamily': "'DejaVu Sans Mono'", 'editor.stickyScroll.enabled': false,
  'editor.wordWrap': 'off', 'editor.codeLens': false, 'editor.inlayHints.enabled': 'off', 'editor.cursorBlinking': 'solid', 'editor.smoothScrolling': false, 'editor.occurrencesHighlight': 'off', 'editor.quickSuggestions': { other: 'off', comments: 'off', strings: 'off' }, 'editor.suggestOnTriggerCharacters': false,
  'editor.hover.enabled': false, 'security.workspace.trust.enabled': false, 'telemetry.telemetryLevel': 'off', 'update.mode': 'none', 'extensions.autoUpdate': false, 'extensions.ignoreRecommendations': true, 'git.enabled': false, 'chat.commandCenter.enabled': false, 'chat.disableAIFeatures': true,
  'terminal.integrated.gpuAcceleration': 'off', 'terminal.integrated.fontFamily': "'DejaVu Sans Mono'", 'terminal.integrated.fontSize': 12, 'terminal.integrated.lineHeight': 1.25, 'terminal.integrated.cursorBlinking': false, 'terminal.integrated.shellIntegration.enabled': false, 'terminal.integrated.stickyScroll.enabled': false,
  'terminal.integrated.initialHint': false, 'terminal.integrated.showLinkHover': false, 'terminal.integrated.tabs.enabled': false, 'terminal.integrated.defaultProfile.linux': 'film', 'problems.defaultViewMode': 'table', 'workbench.panel.opensMaximized': 'never', 'files.autoSave': 'off', 'files.hotExit': 'off', 'typescript.tsserver.useSyntaxServer': 'always' };

async function open(name, o = {}) {
  const dir = path.join(W, 'take_' + name), prof = path.join(W, 'vscode_' + name); [dir, prof].forEach(d => { fs.rmSync(d, { recursive: true, force: true }); fs.mkdirSync(d, { recursive: true }); });
  if (git('status', '--short')) throw new Error('the filmed tree is not clean before the take');
  const T = { name, head: git('rev-parse', '--short=9', 'HEAD'), vw: VW, vh: VH, dsf: DSF, frames: [], events: [], marks: {}, screens: {} }, lf = fs.openSync(path.join(dir, 'take.log'), 'w'), log = s => { fs.writeSync(lf, s + '\n'); console.log(s); };
  const rc = path.join(prof, 'rc'); fs.writeFileSync(rc, ["PS1='\\[\\e[1;38;5;210m\\]bim-ootb\\[\\e[0m\\] $ '", "alias cf='node devtools/code-facts/code-facts.js'", 'cd "' + TREE + '"', "printf '\\e[?7l'", 'HISTFILE=', 'clear'].join('\n') + '\n');   // ?7l: a line longer than the window is cut at its edge, not wrapped
  fs.mkdirSync(path.join(prof, 'user', 'User'), { recursive: true });
  fs.writeFileSync(path.join(prof, 'user', 'User', 'settings.json'), JSON.stringify(Object.assign({}, SETTINGS, { 'terminal.integrated.profiles.linux': { film: { path: 'bash', args: ['--noprofile', '--rcfile', rc, '-i'] } } }, o.settings || {}), null, 1));
  const x = cp.spawn('Xvfb', [DISP, '-screen', '0', VW * DSF + 'x' + (VH * DSF + 240) + 'x24', '-nolisten', 'tcp'], { stdio: 'ignore' }); await sleep(1500); if (x.exitCode != null) throw new Error('display ' + DISP + ' is taken');
  const env = Object.assign({}, process.env, { DISPLAY: DISP, CUDA_VISIBLE_DEVICES: '' }); ['DBUS_SESSION_BUS_ADDRESS', 'WAYLAND_DISPLAY', 'XDG_RUNTIME_DIR', 'ELECTRON_RUN_AS_NODE'].forEach(k => delete env[k]);
  if (!env.CODE_FACTS_DICT || !env.CODE_FACTS_CACHE) throw new Error('set CODE_FACTS_DICT and CODE_FACTS_CACHE to private paths');
  const c = cp.spawn(BIN, ['--no-sandbox', '--disable-gpu', '--force-device-scale-factor=' + DSF, '--disable-workspace-trust', '--skip-welcome', '--skip-release-notes', '--disable-extension=vscode.extension-editing', '--extensions-dir=' + prof + '/ext', '--user-data-dir=' + prof + '/user', '--extensionDevelopmentPath=' + TREE + '/devtools/vscode/code-facts', '--remote-debugging-port=' + PORT, TREE],
    { env, stdio: ['ignore', fs.openSync(path.join(dir, 'vsc.log'), 'w'), fs.openSync(path.join(dir, 'vsc_err.log'), 'w')], detached: true });
  let br, pg; for (let k = 0; k < 240 && !pg; k++) { await sleep(500); try { br = br || await puppeteer.connect({ browserURL: 'http://127.0.0.1:' + PORT, defaultViewport: null }); for (const p of await br.pages()) if (await p.evaluate(() => !!document.querySelector('.monaco-workbench')).catch(() => 0)) pg = p; } catch (e) { br = null; } }
  if (!pg) throw new Error('VS Code did not open'); await sleep(4000);
  for (let k = 0; k < 40; k++) { const wid = (() => { try { return cp.execFileSync('xdotool', ['search', '--onlyvisible', '--name', 'Visual Studio Code'], { env, encoding: 'utf8' }).trim().split('\n').pop(); } catch (e) { return ''; } })(); if (wid) { const size = h => cp.execFileSync('xdotool', ['windowsize', wid, VW * DSF, h, 'windowmove', wid, 0, 0], { env }); size(VH * DSF); await sleep(1500); const ih = await pg.evaluate(() => innerHeight); if (ih !== VH) { size(VH * DSF + (VH - ih) * DSF); await sleep(1500); } break; }   /* the window's own frame is not part of the page */ await sleep(500); }
  // the desk, before the take: no side bars, the add-on awake, no old notices
  await pg.bringToFront(); await sleep(12000); const chord = async (...k) => { for (const x of k.slice(0, -1)) await pg.keyboard.down(x); await pg.keyboard.press(k[k.length - 1]); for (const x of k.slice(0, -1)) await pg.keyboard.up(x); await sleep(700); };
  const has = q => pg.evaluate(s => { const e = document.querySelector(s); return !!(e && e.getBoundingClientRect().width > 20); }, q); if (await has('.part.sidebar')) await chord('Control', 'KeyB'); if (await has('.part.auxiliarybar')) await chord('Control', 'Alt', 'KeyB');
  await chord('F1'); await pg.keyboard.type('Notifications: Clear All'); await sleep(1500); await pg.keyboard.press('Enter'); await sleep(1200);
  log('§TAKE_DESK side_bars=' + ((await has('.part.sidebar')) || (await has('.part.auxiliarybar')) ? 'Y' : 'N') + ' notices=' + await pg.evaluate(() => document.querySelectorAll('.notification-toast').length)); log('§TAKE_OPEN ' + name + ' head=' + T.head + ' window=' + JSON.stringify(await pg.evaluate(() => [innerWidth, innerHeight, devicePixelRatio])));
  const cdp = await pg.createCDPSession(); let mx = VW * 0.7, my = VH * 0.75, img = -1;
  /** every line of text on the screen with the left edge of each of its characters (css px) */
  const screen = () => pg.evaluate(() => { const S = { term: '.terminal-wrapper.active .xterm-rows > div', ed: '.editor-group-container.active .view-line', prob: '.markers-panel .monaco-table-tr, .markers-panel .monaco-list-row', quick: '.quick-input-widget:not([style*="display: none"]) .quick-input-list .monaco-list-row, .quick-input-widget:not([style*="display: none"]) input, .quick-input-widget:not([style*="display: none"]) .quick-input-message', toast: '.notification-toast .notification-list-item-message', tab: '.tabs-container .tab, .panel .action-item a', search: '.search-view .messages .message, .search-view .messages, .search-view .monaco-list-row', sinput: '.search-view textarea, .search-view .monaco-inputbox input', out: '.part.panel .view-line', action: '.action-widget .monaco-list-row' }, out = {};
    for (const k in S) out[k] = [...document.querySelectorAll(S[k])].map(row => { const b = row.getBoundingClientRect(); if (!b.width || !b.height || b.bottom < 0 || b.top > innerHeight) return null; if (row.tagName === 'INPUT' || row.tagName === 'TEXTAREA') return { t: row.value, y: b.top, h: b.height, x: [b.left, b.right] };
      let t = ''; const x = [], w = document.createTreeWalker(row, NodeFilter.SHOW_TEXT), r = document.createRange(); let n; while ((n = w.nextNode())) { const s = n.textContent; for (let i = 0; i < s.length; i++) { r.setStart(n, i); r.setEnd(n, i + 1); const q = r.getBoundingClientRect(); x.push(Math.round(q.left * 10) / 10); t += s[i] === '\u00a0' ? ' ' : s[i]; if (i === s.length - 1) x.end = q.right; } if (k === 'prob') { t += ' '; x.push(x.end || 0); } }
      if (!t.trim()) return null; const L = t.replace(/\s+$/, '').length; return { t: t.slice(0, L), y: Math.round(b.top * 10) / 10, h: b.height, x: x.slice(0, L).concat([x[L] || x.end || b.right]) }; }).filter(Boolean).sort((a, b) => a.y - b.y); return out; });
  const K = { pg, T, dir, log, sleep, screen, git, TREE,
    /** a new picture, held for n film frames */
    async shot(n = 1, text) { img++; if (REHEARSE) { K.hold(n); if (text) await screen(); return; } const r = await cdp.send('Page.captureScreenshot', { format: 'jpeg', quality: 92, fromSurface: true }); fs.writeFileSync(path.join(dir, String(img).padStart(5, '0') + '.jpg'), Buffer.from(r.data, 'base64')); if (text) T.screens[img] = await screen(); K.hold(n); },
    hold(n) { for (let k = 0; k < n; k++) T.frames.push({ i: img, x: Math.round(mx * 10) / 10, y: Math.round(my * 10) / 10 }); },
    ev(kind, label) { T.events.push({ f: T.frames.length, kind, label }); },
    /** the screen is at rest: a picture with its text, and a name the cut uses */
    async mark(k, n = 6) { await K.shot(n, true); T.marks[k] = { f: T.frames.length - 1, i: img }; log('§TAKE_MARK ' + name + ' ' + k + ' frame=' + (T.frames.length - 1) + ' picture=' + img); },
    async type(text, hold = 3) { for (const ch of text) { K.ev('key', ch === ' ' ? 'space' : ch); await pg.keyboard.type(ch); await sleep(40); await K.shot(hold); } },
    async press(combo, label, n = 5, kind = 'key') { const ks = combo.split('+'); K.ev(kind, label || combo); for (const k of ks.slice(0, -1)) await pg.keyboard.down(k); await pg.keyboard.press(ks[ks.length - 1]); for (const k of ks.slice(0, -1).reverse()) await pg.keyboard.up(k); await sleep(350); await K.shot(n); },
    async enter(n = 6) { await K.press('Enter', '↵', n, 'return'); },
    /** the pointer goes to a place: the picture does not change, so it is not shot again */
    async to(x, y, steps = 16) { const x0 = mx, y0 = my; for (let k = 1; k <= steps; k++) { const t = k / steps, e = t * t * (3 - 2 * t); mx = x0 + (x - x0) * e; my = y0 + (y - y0) * e; K.hold(1); } await pg.mouse.move(mx, my); },
    async wheel(dy, steps, n = 2) { K.ev('wheel', dy < 0 ? 'scroll up' : 'scroll down'); for (let k = 0; k < steps; k++) { await pg.mouse.wheel({ deltaY: dy / steps }); await sleep(120); await K.shot(n); } },
    async click(label, o = {}) { K.ev('click', label); if (o.ctrl) await pg.keyboard.down('Control'); await pg.mouse.click(mx, my, { count: o.count || 1 }); if (o.ctrl) await pg.keyboard.up('Control'); await sleep(o.wait || 600); await K.shot(4); },
    /** the middle of a text on the screen now */
    async find(kind, re, sub) { const s = await screen(), r = s[kind].find(q => re.test(q.t)); if (!r) throw new Error('not on the screen: ' + kind + ' ' + re + '\n' + s[kind].map(q => q.t).join('\n')); const m = (sub || re).exec(r.t); return [(r.x[m.index] + r.x[m.index + m[0].length]) / 2, r.y + r.h / 2]; },
    async wait(what, test, ms = 900e3) { const t0 = Date.now(); while (Date.now() - t0 < ms) { if (test(await screen())) { log('§TAKE_WAIT ' + what + ' s=' + ((Date.now() - t0) / 1000).toFixed(1) + ' (cut from the film)'); await sleep(500); return; } await sleep(300); } throw new Error('waited in vain for ' + what); },
    /** a command has answered: the last line of the terminal is a prompt again */
    answered(w) { return K.wait(w, s => { const L = s.term.map(r => r.t); return L.length > 1 && /^bim-ootb \$$/.test(L[L.length - 1]); }); },
    async done() { fs.writeFileSync(path.join(dir, 'take.json'), JSON.stringify(T)); await br.disconnect(); K.kill(); log('§TAKE_DONE ' + name + ' pictures=' + (img + 1) + ' frames=' + T.frames.length + ' events=' + T.events.length + ' tree_dirty=' + (git('status', '--short') ? 'Y' : 'N')); },
    kill() { try { process.kill(-c.pid, 'SIGTERM'); } catch (e) { /* gone */ } try { x.kill(); } catch (e) { /* gone */ } fs.rmSync(prof, { recursive: true, force: true, maxRetries: 10, retryDelay: 500 }); } };
  process.on('exit', () => { try { process.kill(-c.pid, 'SIGKILL'); } catch (e) { /* gone */ } try { x.kill(); } catch (e) { /* gone */ } });
  return K;
}
module.exports = { open, W, TREE, VW, VH, DSF };
