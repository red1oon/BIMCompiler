// ⚠ DO NOT REMOVE — JASAD tutorial episode 6 (adapted from scripts/film_touch_panel/vsc_suite.js, Film 10): inside the real VS Code: the command typed into the palette, the touch panel opened beside the code, the cursor moved into three functions of ONE file
// (a writer, a reader, one that touches nothing); after each step the PANEL'S OWN DOM (read over the debugging port) gives the lit tiles by mode, the rows, the steps, the message, and where each part sits in the still.
'use strict';
exports.run = async X => { const { vscode, sleep, shoot, fire, log, SEC, open, cursor, api, closeQuick, pageFrame, panelFrame, snap, path } = X, FILE = 'viewer/grid_drag.js', L = { up: 682, casc: 171, strat: 225 }, O = {};
  for (const k of Object.keys(L)) { O[k] = await api.touchAt(FILE, L[k]); if (!O[k].ok) throw new Error('touchAt ' + k + ': ' + O[k].why); }
  log(SEC + 'FILM_FUNCTIONS ' + Object.keys(L).map(k => k + '=' + O[k].fn.Name + '@' + O[k].fn.Line + '-' + O[k].fn.EndLine + '(cursor ' + L[k] + ')').join(' '));
  const { ed } = await open(FILE); await cursor(ed, O.up.fn.Line, 8, true); await shoot('p_code', { kind: 'code', file: FILE, fn: O.up.fn.Name, line: O.up.fn.Line });
  await cursor(ed, L.up); fire('workbench.action.quickOpen', '>Code Facts: Show what this function touches'); await sleep(2200);
  const pf = await pageFrame(), top = pf ? await pf.evaluate(() => { const r = document.querySelector('.quick-input-list .monaco-list-row.focused') || document.querySelector('.quick-input-list .monaco-list-row'); return r ? r.textContent.replace(/\s+/g, ' ').trim() : ''; }) : '';
  await shoot('p_palette', { kind: 'palette', typed: 'Code Facts: Show what this function touches', top_item: top }); await closeQuick();
  const t0 = Date.now(), opened = await vscode.commands.executeCommand('codeFacts.touchPanel'); let ready = false; for (let i = 0; i < 100 && !ready; i++) { await sleep(100); const p = await panelFrame().catch(() => null); ready = !!p && await p.evaluate(() => document.querySelectorAll('#rows tr.row').length > 0).catch(() => false); }
  log(SEC + 'FILM_PANEL_OPEN ms_to_rows=' + (Date.now() - t0) + ' ready=' + ready); await sleep(2000); await cursor(ed, L.up); await sleep(1500);
  let pnl = await panelFrame(); if (!pnl) throw new Error('the touch panel page was not found over the debugging port');
  const fUp = await snap('p_up', { fn: O.up.fn.Name, cursor_line: L.up, scrolled: 'top' });
  await pnl.evaluate(() => document.getElementById('off').scrollIntoView({ block: 'start' })); await sleep(700); const fOff = await snap('p_off', { fn: O.up.fn.Name, cursor_line: L.up, scrolled: 'off' });
  await pnl.evaluate(() => document.getElementById('steps').scrollIntoView({ block: 'start' })); await sleep(700); await snap('p_steps', { fn: O.up.fn.Name, cursor_line: L.up, scrolled: 'steps' });
  await pnl.evaluate(() => window.scrollTo(0, 0)); await sleep(300);
  await cursor(ed, L.casc); await sleep(1800); pnl = await panelFrame(); const fCa = await snap('p_casc', { fn: O.casc.fn.Name, cursor_line: L.casc, scrolled: 'top' });
  await cursor(ed, L.strat); await sleep(1800); pnl = await panelFrame(); const fSt = await snap('p_strat', { fn: O.strat.fn.Name, cursor_line: L.strat, scrolled: 'top' });
  log(SEC + 'FILM_PANEL_SUMMARY up(writes=' + fUp.litWrites + ' reads=' + fUp.litReads + ' lit=' + fUp.lit + ' off=' + fOff.off + ' rows=' + fUp.rows + ') casc(writes=' + fCa.litWrites + ' reads=' + fCa.litReads + ' tableRows=' + fCa.tableRows + ') strat(lit=' + fSt.lit + ' steps=' + fSt.steps + ' msg=' + JSON.stringify(fSt.msg.slice(0, 60)) + ') opened=' + JSON.stringify(opened && { ok: opened.ok })); };
