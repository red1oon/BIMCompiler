// # ⚠ DO NOT REMOVE — JASAD case study 1, third cut "Change it, and prove it" (spec: prompts/FILM_IMMERSIVE_SOFTWARE.md "FILM 11 v3"): the developer's whole session again, this time with real key presses recorded on their frames
// (the v2 take typed through the editor's API and kept stills only: no hand could be drawn from it). One take, two parts cut from it. Practice copy: the tree is put back at the end. Read take.log after every run.
'use strict';
const F = 'viewer/schedule_author_ui.js', WIT = "node common/tests/witness_dict_save.js | grep -oE '^  FAIL.*|(moved_proved|text_same|verdict)=[^ ]*'";
(async () => {
  const K = await require('./kit.js').open('C1', { settings: { 'editor.autoClosingBrackets': 'never', 'editor.autoClosingQuotes': 'never', 'editor.autoClosingDelete': 'never', 'editor.autoIndent': 'keep', 'editor.formatOnType': false, 'editor.autoSurround': 'never', 'editor.matchBrackets': 'never', 'editor.parameterHints.enabled': false } }); let bad = null;
  const go = async (what, re, m) => { await K.press('Control+KeyP', 'Ctrl+P', 6); await K.type(what, 2); await K.wait('the file', s => s.quick.some(r => /schedule_author_ui\.js/.test(r.t))); await K.enter(6); await K.wait('the line', s => s.ed.some(r => re.test(r.t))); await K.mark(m, 8); };
  const term = async (fresh) => { await K.press('Control+Backquote', 'Ctrl+`', 6); await K.wait('the terminal', s => s.term.some(r => /bim-ootb \$/.test(r.t))); if (!fresh) { await K.type('clear'); await K.enter(4); } };
  const ask = async (cmd, m, hold = 3) => { await K.type(cmd, hold); await K.mark(m + '_typed', 6); await K.enter(6); await K.answered(m); await K.mark(m, 8); };
  const save = async m => { await K.press('Control+KeyS', 'Ctrl+S', 6); await K.sleep(9000); await K.mark(m, 8); };
  try {
    await K.mark('start', 12); await go(F + ':211', /function renamePhase\(/, 'line');
    // look: who depends on it
    await term(true); await ask('cf impact ' + F + ' renamePhase', 'impact');
    // keep: the old statement
    await K.type('clear'); await K.enter(4); await K.mark('t_keep', 4); await ask('node scripts/dict_save_freeze.js ' + F + ':211', 'keep');
    // write: the first save, with the slip of a finger that a person makes
    await K.press('Control+KeyJ', 'Ctrl+J', 6); await K.press('Home', 'Home', 4); await K.press('Shift+End', 'Shift+End', 6); await K.mark('sel1', 8);
    await K.type("DictSave.update(d, 'tasks', { nam: name }, { task_id: tid });", 3); await K.mark('typed1', 8); await save('warned');
    await K.press('Control+Shift+KeyM', 'Ctrl+Shift+M', 6); await K.wait('the warning', s => s.prob.some(r => /nam is not a column/.test(r.t))); await K.mark('problem', 8);
    await K.press('Control+KeyJ', 'Ctrl+J', 6); let p = await K.find('ed', /\{ nam: name \}/, /nam(?=:)/); await K.to(p[0] + 11, p[1], 18); await K.click('click'); await K.mark('caret', 4); await K.type('e', 6); await K.mark('fixed', 8); await save('clean1');
    // prove: one of two
    await term(); await K.mark('t_w1', 4); await ask(WIT, 'w1', 2);
    // the second save
    await K.press('Control+KeyJ', 'Ctrl+J', 6); await go(F + ':180', /function applyDates\(/, 'line180');
    await term(); await K.mark('t_keep2', 4); await ask('node scripts/dict_save_freeze.js --rev HEAD ' + F + ':180', 'keep2');
    await K.press('Control+KeyJ', 'Ctrl+J', 6); await K.press('Home', 'Home', 4); await K.press('Shift+ArrowDown', 'Shift+Down', 4); await K.press('Shift+End', 'Shift+End', 6); await K.mark('sel2', 8);
    await K.type("DictSave.update(d, 'tasks', { schedule_start: s, schedule_finish: f, schedule_duration: 'P' + dur + 'D' }, { task_id: tid });", 2); await K.mark('typed2', 8); await save('saved2');
    await term(); await K.mark('t_diff', 4); await ask('git diff -U0 ' + F, 'diff');
    await K.type('clear'); await K.enter(4); await K.mark('t_w2', 4); await ask(WIT, 'w2', 2);
    await K.type('clear'); await K.enter(4); await K.mark('t_gate', 4); await ask('cf ratchet --gate', 'gate');
    await K.type('clear'); await K.enter(4); await K.mark('t_back', 4); await ask('git checkout -- ' + F + ' common/tests/dict_save_sites.json', 'back'); await ask('git status --short', 'status');
  } catch (e) { bad = e; K.log('§TAKE_FAIL ' + e.message); try { await K.mark('fail'); } catch (x) { /* no picture */ } }
  await K.done(); if (K.git('status', '--short')) { K.log('§TAKE_DIRTY put back by git'); K.git('checkout', '--', '.'); } process.exit(bad ? 1 : 0);
})().catch(e => { console.log('§TAKE_FAIL ' + e.stack); process.exit(1); });
