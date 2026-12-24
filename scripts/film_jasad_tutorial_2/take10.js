// # ⚠ DO NOT REMOVE — JASAD tutorial 10 "What did my change break?": one column renamed in the ERP kernel's own table, the question asked from the editor, the change put back: in its true order, in the real VS Code (kit.js).
// The filmed tree is a scratch worktree; the take ends with it clean (§TAKE_DONE tree_dirty=N). Read take.log after every run.
'use strict';
(async () => {
  const K = await require('./kit.js').open('L10'); let bad = null; const Q = 'what did my change';
  const ask = async (m, done) => { await K.press('Control+Shift+KeyP', 'Ctrl+Shift+P', 5); await K.type(Q); await K.wait('the command', s => s.quick.some(r => /What did my change break/.test(r.t))); await K.mark(m, 8); await K.enter(6); await K.wait('the answer', s => s.toast.some(r => done.test(r.t))); await K.mark(m + '_said', 8); };
  try {
    await K.mark('start', 12); await K.press('Control+KeyP', 'Ctrl+P', 6); await K.type('erp/erp_kernel.js:36'); await K.wait('the file', s => s.quick.some(r => /erp_kernel\.js/.test(r.t))); await K.mark('named', 6); await K.enter(6); await K.wait('the editor', s => s.ed.some(r => /documents \(id TEXT/.test(r.t))); await K.mark('line', 8);
    let p = await K.find('ed', /documents \(id TEXT/, /doc_status/); await K.to(p[0], p[1], 20); await K.click('double click', { count: 2 }); await K.mark('picked', 4); await K.type('docstatus', 4); await K.mark('typed', 4); await K.press('Control+KeyS', 'Ctrl+S', 6); await K.sleep(4000); await K.mark('saved', 8);
    await ask('ask', /refuses now/); await K.press('Control+Shift+KeyM', 'Ctrl+Shift+M', 6); await K.sleep(1500); await K.mark('list', 8);
    p = await K.find('prob', /kanban_host/, /no such column/); await K.to(p[0], p[1], 18); await K.click('click', { wait: 2500 }); await K.mark('jump', 8);
    for (let i = 0; i < 2; i++) { p = await K.find('tab', /erp_kernel\.js/).catch(() => null); if (p) break; await K.press('Control+KeyJ', 'Ctrl+J', 6); }
    await K.to(p[0], p[1], 16); await K.click('click', { wait: 1500 }); await K.mark('home', 6);
    for (let i = 0; i < 6; i++) { if ((await K.screen()).ed.some(r => /documents \(id TEXT.*doc_status TEXT/.test(r.t))) break; await K.press('Control+KeyZ', 'Ctrl+Z', 8); } await K.press('Control+KeyS', 'Ctrl+S', 6); await K.mark('undone', 8);
    await ask('again', /nothing broken/);
  } catch (e) { bad = e; K.log('§TAKE_FAIL ' + e.message); try { await K.mark('fail'); } catch (x) { /* no picture */ } }
  await K.done(); if (K.git('status', '--short')) { K.log('§TAKE_DIRTY put back by git'); K.git('checkout', '--', 'erp/erp_kernel.js'); } process.exit(bad ? 1 : 0);
})().catch(e => { console.log('§TAKE_FAIL ' + e.stack); process.exit(1); });
