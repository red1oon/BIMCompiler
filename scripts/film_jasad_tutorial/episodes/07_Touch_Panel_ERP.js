// ⚠ DO NOT REMOVE — JASAD tutorial episode 7 "the touch panel: the ERP picture" (prompts/FILM_IMMERSIVE_SOFTWARE.md "# JASAD TUTORIAL SERIES", table row 7; the panel's third part "On the trade cycle", bim-ootb #4192).
// The ONE question: and what would an ERP function touch? The same command, the cursor in postERPLedger (erp/doc_cycle_validator.js, it writes the accounting table fact_acct): the document Posting lights. Facts: the panel's own DOM.
'use strict';
exports.meta = { n: '07', stem: '07_Touch_Panel_ERP', question: 'What would an E. R. P. function touch?', coverTitle: K => 'JASAD: ' + K.CO + 'the touch panel' + K.CE + '<br>the E. R. P. picture', coverSub: 'A table of the E. R. P. lights the document of the trade cycle its window belongs to' };
exports.guideAnchor = 'a45';
exports.cmds = [{ id: 'touches_erp', typed: 'node devtools/code-facts/code-facts.js q @touches erp/doc_cycle_validator.js postERPLedger --limit 20', hidden: true }];
exports.facts = (F, X) => { F.panel = { top: F.shots.q_top, docs: F.shots.q_docs, palette: F.shots.q_palette, code: F.shots.q_code }; F.windows = +((/of (\d+) windows/.exec(F.shots.q_docs.esrc) || [])[1]); };
exports.beats = (F, W, cap) => { const P = F.panel;
  return [
  { id: 'cover', hold: 5 },
  { id: 'q1', slow: 2, text: 'F: And in the E. R. P.? | M: The same command, in a file of the E. R. P. This function posts a ledger entry.', says: [['vsc.palette', 'Y', 'The same command']] },
  { id: 'q2', lay: 'c', slow: 2.5, text: 'M: It writes one table, the accounting table, in ' + W(P.top.tableRows) + ' places. No tile of the building lights: this is not a building table.', says: [['panel.erp.rows', String(P.top.tableRows), W(P.top.tableRows) + ' places'], ['panel.erp.building_dark', 'Y', 'No tile of the building lights']] },
  { id: 'q3', lay: 'c', slow: 3, text: 'M: But the table belongs to a window, and the window to a document of the trade cycle. Posting lights, orange: it writes.', says: [['panel.erp.doc', 'Y', 'Posting lights']] },
  { id: 'q4', lay: 'c', slow: 3, text: 'F: How does it know? | M: The dictionary says which window holds a table, of ' + W(F.windows) + ' windows. A short list kept by hand says which document each window belongs to. Nothing is run.', says: [['panel.erp.windows', String(F.windows), W(F.windows) + ' windows']] },
  { id: 'trial', text: 'M: Still on trial. Testers are welcome.', says: [] },
  { id: 'close', hold: 9 }]; };
exports.resolvers = X => ({
  'vsc.palette': () => /Show what this function touches/.test((X.vshots.q_palette || {}).top_item || '') ? 'Y' : 'N',
  'panel.erp.rows': () => { const t = X.vshots.q_top || {}; return t.fn === 'postERPLedger' && (t.tablesRows || []).every(r => r === 'fact_acct W') ? String(t.tableRows) : 'not only fact_acct W'; },
  'panel.erp.building_dark': () => (X.vshots.q_top || {}).buildingLit === 0 && (X.vshots.q_top || {}).litReads === 0 ? 'Y' : 'N',
  'panel.erp.doc': () => { const d = X.vshots.q_docs || {}; return (d.litDocs || []).length === 1 && /^Posting \[writes\]$/.test(d.litDocs[0]) && d.docs > 0 ? 'Y' : 'N'; },
  'panel.erp.windows': () => (/of (\d+) windows/.exec((X.vshots.q_docs || {}).esrc || '') || [])[1] });
exports.checks = X => [{ name: 'the panel rows = @touches rows (the editor = the command line)', ok: String((X.vshots.q_top || {}).rows) === X.nrows('cmd_touches_erp.log'), why: 'panel ' + (X.vshots.q_top || {}).rows + ' command ' + X.nrows('cmd_touches_erp.log') },
  { name: 'fact_acct has a writer in this function by the dictionary too', ok: /fact_acct\s+W/.test(X.rd('cmd_touches_erp.log')), why: '' }];
exports.last = F => ({ credentials: [], cost: ['Nothing is run: it shows what the code would touch', 'A window in no document of the hand-kept list is another module: its tables are listed under "Not on the picture", never drawn', 'Table to window comes from the dictionary of the E. R. P. (erp_model.gen.json, generated); window to document is a short list kept by hand (light_model.json)'] });
exports.cards = (K, F, S) => { const { N, C, esc, cut, real, seq, hold, boxesOf, ORG, AMB } = K, c = {}, P = F.panel, pad = (b, d) => [b[0] - d, b[1] - d, b[2] + d, b[3] + d], TT = 'IN THE COMMAND PALETTE', bT = boxesOf('q_top'), bD = boxesOf('q_docs');
  const t1 = seq([{ cmd: 'Code Facts: Show what this function touches', pal: true, low: real('q_code', 0, 70, 1920, C, 'an E. R. P. file: ' + P.code.fn + ' in erp/doc_cycle_validator.js (no panel yet)', null), low2: [real('q_palette', 300, 30, 1320, C, 'Ctrl+Shift+P: the same command is the top match', null), real('q_top', 0, 70, 1920, C, 'the panel opens beside the code: ' + P.top.head.replace(/\s+/g, ' '), null)], holdFrames: 24 }], [], C, TT); c.q1 = t1.stills;
  const pl = t1.lines;
  c.q2 = hold(pl, [real('q_top', 610, 100, 1310, C, 'what it touches: ' + P.top.tableRows + ' rows, all fact_acct W; the building tiles stay dim (' + P.top.buildingLit + ' lit)', [{ box: pad(bT.trows, 2), c: ORG, label: 'fact_acct, written' }, { box: pad(bT.tiles, 2), c: '#94a3b8', label: 'none lit' }])], C, TT);
  const w = bD.wrow, ld = bD.litDoc;
  c.q3 = hold(pl, [real('q_docs', 420, 130, 1500, C, 'On the trade cycle: the document ' + P.docs.litDocs[0] + ' lights, of ' + P.docs.docs + ' documents', [{ box: pad(bD.trows, 1), c: ORG, label: 'the table written' }, { box: pad(ld, 3), c: ORG, label: 'Posting · writes' },
    { line: [1690, (w[1] + w[3]) / 2, (ld[0] + ld[2]) / 2, ld[1] - 6, 1790, (w[1] + w[3]) / 2, (ld[0] + ld[2]) / 2, ld[1] - 90], c: ORG }])], C, TT);
  c.q4 = hold(pl, [real('q_docs', 420, 440, 1500, C, 'the trade cycle: documents in order, a table stands on the window the dictionary gives it, of ' + F.windows + ' windows', [{ box: pad(bD.docs, 3), c: AMB, label: 'the documents of the cycle' }])], C, TT);
  return c; };
