// # ⚠ DO NOT REMOVE — JASAD tutorials 11 onwards: the take is ROWS (rowsNN.json), played by this one engine in the real VS Code (kit.js). Borrowed from the Modeller film factory
// (a lesson is rows; REHEARSE=1 plays and judges every row with no pictures; say the words first, then move the hand; wait for a list to come to rest). The filmed tree is a scratch
// worktree; the take ends with it clean. Read take.log: §STEP lines, then §LESSON verdict. usage: [REHEARSE=1] node take.js <NN>
'use strict';
const fs = require('fs'), path = require('path');
(async () => {
  const EP = process.argv[2], R = JSON.parse(fs.readFileSync(path.join(__dirname, 'rows' + EP + '.json'), 'utf8').replace(/\$IDEMPIERE/g, () => { if (!process.env.IDEMPIERE) throw new Error('set IDEMPIERE to an iDempiere checkout'); return process.env.IDEMPIERE; }));
  const K = await require('./kit.js').open('L' + EP, { settings: Object.assign({ 'editor.autoClosingBrackets': 'never', 'editor.autoClosingQuotes': 'never', 'editor.autoClosingDelete': 'never', 'editor.autoIndent': 'keep', 'editor.formatOnType': false, 'editor.autoSurround': 'never', 'editor.matchBrackets': 'never', 'editor.parameterHints.enabled': false }, R.settings || {}) });
  const re = s => new RegExp(s), PROMPT = /bim-ootb \$/; let pass = 0, bad = null;
  const span = async (kind, rx) => { const s = await K.screen(), r = s[kind].find(q => re(rx).test(q.t)); if (!r) throw new Error('not on the screen: ' + kind + ' ' + rx); const m = re(rx).exec(r.t); return { a: r.x[m.index], z: r.x[m.index + m[0].length], y: r.y + r.h / 2 }; };
  const V = {
    mark: (name, n) => K.mark(name, n || 8),
    /** Ctrl+P, the file and line, return */
    open: async (what, row) => { await K.press('Control+KeyP', 'Ctrl+P', 6); await K.type(what, 2); await K.wait('the file', s => s.quick.some(r => re(row).test(r.t))); await K.enter(6); },
    wait: (what, kind, rx) => K.wait(what, s => s[kind].some(r => re(rx).test(r.t))),
    /** the terminal: opened, or cleared when it already stands */
    term: async first => { await K.press('Control+Backquote', 'Ctrl+`', 6); await K.wait('the terminal', s => s.term.some(r => PROMPT.test(r.t))); if (!first) { await K.type('clear'); await K.enter(4); } },
    clear: async () => { await K.type('clear'); await K.enter(4); },
    run: async (cmd, m, hold) => { await K.type(cmd, hold || 3); await K.mark(m + '_typed', 6); await K.enter(6); await K.answered(m); await K.mark(m, 8); },
    press: (combo, label) => K.press(combo, label, 6),
    /** a stretch of one editor line: a click at its first character, a shift-click after its last */
    select: async (from, to) => { let p = await span('ed', from); await K.to(p.a + 1, p.y, 18); await K.click('click'); const q = await span('ed', to); await K.to(q.z, q.y, 18); K.ev('click', 'shift click'); await K.pg.keyboard.down('Shift'); await K.pg.mouse.click(q.z, q.y); await K.pg.keyboard.up('Shift'); await K.sleep(600); await K.shot(4); },
    type: (text, hold) => K.type(text, hold || 3),
    save: async m => { await K.press('Control+KeyS', 'Ctrl+S', 6); await K.sleep(6000); await K.mark(m, 8); },
    /** the command palette: the words typed, the command waited for, return */
    palette: async (words, label) => { await K.press('Control+Shift+KeyP', 'Ctrl+Shift+P', 5); await K.type(words, 2); await K.wait('the command', s => s.quick.some(r => re(label).test(r.t))); await K.shot(8, true); await K.enter(6); },
    /** words typed into the box that is open, then return */
    answer: async (words, kind, rx, title) => { await K.wait('the box', s => s.quick.some(r => re(title || 'What do we already have about').test(r.t))); await K.shot(6, true); await K.type(words, 3); await K.enter(6); await K.wait('the answer', s => s[kind].some(r => re(rx).test(r.t))); },
    /** a click on a text on the screen */
    click: async (kind, rx, label) => { const p = await span(kind, rx); await K.to(p.a + 4, p.y, 18); await K.click(label || 'click', { wait: 1500 }); },
    /** Ctrl+Alt+click on a link in the text: what it leads to opens beside this file; wait for its text in the editor that is now active */
    beside: async (rx, want) => { const p = await span('ed', rx); await K.to(p.a + 40, p.y, 18); await K.pg.keyboard.down('Control'); await K.sleep(900); await K.pg.mouse.move(p.a + 42, p.y); await K.sleep(900); await K.shot(5); await K.pg.keyboard.down('Alt');
      K.ev('click', 'Ctrl+Alt+click'); await K.pg.mouse.click(p.a + 42, p.y); await K.pg.keyboard.up('Alt'); await K.pg.keyboard.up('Control'); await K.wait('the file beside', s => s.ed.some(r => re(want).test(r.t))); await K.shot(6, true); },
    /** a double click on a row of Problems: the line opens AND the editor takes the keys (one click leaves them in the panel, whose own Ctrl+. menu is not the editor's) */
    dblclick: async (kind, rx) => { const p = await span(kind, rx); await K.to(p.a + 4, p.y, 18); await K.click('double click', { wait: 1500, count: 2 }); },
    /** a click into an element the editor names (a box with no text in it yet) */
    box: async (css, label) => { const b = await K.pg.evaluate(q => { const e = document.querySelector(q); if (!e) return null; const r = e.getBoundingClientRect(); return { x: r.x + r.width / 2, y: r.y + r.height / 2 }; }, css); if (!b) throw new Error('no element ' + css); await K.to(b.x, b.y, 18); await K.click(label || 'click', { wait: 600 }); },
    /** the pointer rests on a text (and off a button whose tip would cover the screen) */
    point: async (kind, rx) => { const p = await span(kind, rx); await K.to(p.a + 4, p.y + 14, 18); await K.sleep(900); await K.shot(4); },
    enter: () => K.enter(6),
    expect: async (kind, rx) => { const s = await K.screen(); if (!s[kind].some(r => re(rx).test(r.t))) throw new Error('expected on the screen: ' + kind + ' ' + rx + '\n' + s[kind].map(r => r.t).join('\n')); }
  };
  for (let i = 0; i < R.rows.length && !bad; i++) { const [verb, ...a] = R.rows[i];
    try { if (!V[verb]) throw new Error('no such verb: ' + verb); await V[verb](...a); pass++; K.log('§STEP ' + (i + 1) + '=PASS ' + verb + ' ' + String(a[0] || '').slice(0, 70)); }
    catch (e) { bad = i + 1; K.log('§STEP ' + bad + '=FAIL ' + verb + ' ' + e.message.slice(0, 600)); try { await K.mark('fail'); } catch (x) { /* no picture */ } } }
  if (process.env.KEEP_OUT) fs.writeFileSync(process.env.KEEP_OUT, require("child_process").execSync("cat " + path.join(process.env.HOME, ".cache/film_jasad_tutorial_3/vscode_L" + EP + "/user/logs") + "/*/window1/exthost/output_logging_*/*Facts*.log"));
  await K.done(); if (R.restore && K.git('status', '--short')) { K.log('§TAKE_PUT_BACK by git'); K.git('checkout', '--', ...R.restore); }
  K.log('§LESSON ep=' + EP + ' mode=' + (process.env.REHEARSE ? 'rehearse' : 'take') + ' steps=' + pass + '/' + R.rows.length + ' tree_dirty=' + (K.git('status', '--short') ? 'Y' : 'N') + ' verdict=' + (!bad && pass === R.rows.length ? 'PASS' : 'FAIL'));
  process.exit(bad ? 1 : 0);
})().catch(e => { console.log('§TAKE_FAIL ' + e.stack); process.exit(1); });
