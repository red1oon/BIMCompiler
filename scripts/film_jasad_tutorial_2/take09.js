// # ⚠ DO NOT REMOVE — JASAD tutorial 09 "Ask the business dictionary": the developer's session, in its true order, in the real VS Code (kit.js). Nothing is edited. Read take.log after every run.
'use strict';
(async () => {
  const K = await require('./kit.js').open('L09'); let bad = null;
  try {
    await K.mark('start', 12); await K.press('Control+Backquote', 'Ctrl+`', 6); await K.wait('the terminal', s => s.term.some(r => /^bim-ootb \$$/.test(r.t))); await K.mark('terminal', 8);
    // 1 one column
    await K.type('cf ad C_Order.DocStatus'); await K.enter(); await K.answered('cf ad C_Order.DocStatus'); await K.mark('col_end', 8);
    await K.to(900, 260); await K.wheel(-1400, 7); await K.mark('col_top', 8);
    // the lines of code: down again, then open the one he knows
    await K.wheel(1400, 7); await K.mark('col_save', 6);
    let p = await K.find('term', /MOrder\.warehouseMandatory/, /erp\/ad_modelval\.js:\d+/); await K.to(p[0], p[1], 22); await K.mark('col_link', 4);
    await K.click('Ctrl + click', { ctrl: true, wait: 2500 }); await K.mark('opened', 6); await K.cmd('F1'); await K.pg.keyboard.press('Escape'); await K.sleep(300);
    await K.press('Control+j', 'Ctrl+J', 6); await K.mark('code', 8);
    // 2 the whole table
    await K.press('Control+Backquote', 'Ctrl+`', 6); await K.type('clear'); await K.enter(); await K.mark('t2', 4);
    await K.type('cf ad C_Order'); await K.enter(); await K.answered('cf ad C_Order'); await K.mark('tab_end', 8);
    await K.to(900, 260, 8); for (let k = 0; k < 12; k++) { await K.wheel(-400, 2); if ((await K.screen()).term.some(r => /^Column +Name/.test(r.t))) break; } await K.mark('tab_top', 8);
    await K.wheel(4000, 6); await K.type('clear'); await K.enter(); await K.mark('t3', 4);
    // 3 the window
    await K.type('cf q @code-of-window "Sales Order"'); await K.enter(); await K.answered('cf q @code-of-window'); await K.mark('win', 8);
  } catch (e) { bad = e; K.log('§TAKE_FAIL ' + e.message); try { await K.mark('fail'); } catch (x) { /* no picture */ } }
  await K.done(); process.exit(bad ? 1 : 0);
})().catch(e => { console.log('§TAKE_FAIL ' + e.stack); process.exit(1); });
