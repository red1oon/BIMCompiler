// ⚠ DO NOT REMOVE — Scope: prompts/FILM_SHOULDERS_OF_GIANTS.md §CAP C4 (section cut on today's UI) + C5 (Find → jump to an element). Read cap_c45.log.
// One recorded session on Hospital (real GPU): wait for every mesh, then C4 = the real Section Cut tool (toggleSection, axis buttons, the slider's own
// updateSectionPlane, the ⊕ bookmark = a SCISSORS_BOOKMARK op), then C5 = the real Find panel (openFindPanel → first result row clicked →
// §NAV_FIND_SELECT fly-to). §C45_MARK lines give the cut points; §C45_OPLOG reads kernel_ops at the end (which actions reached the signed log).
// usage: NODE_PATH=~/bim-ootb/tests/node_modules node cap_c45.js <outDir> [url]
const { open } = require('./cap_lib');
const OUT = process.argv[2], URL = process.argv[3] || 'http://localhost:8399/viewer/viewer.html?db=/buildings/Hospital_extracted.db';
const TERM = process.env.FIND_TERM || 'Plug Valve';
(async () => {
  const c = await open('c45', OUT);
  await c.rec(); c.reset();
  await c.page.goto(URL, { waitUntil: 'load' });
  await c.renderer();
  const done = await c.waitLine(/§CONTRACT_CHECK .*orphans=0/, 180000);
  c.log(`§C45_LOADED t=${done ? done[0].toFixed(2) : 'MISSING'}`);
  await c.page.waitForTimeout(1500);
  { const all = await c.page.$$('canvas'); let bb = null; for (const e of all) { const b = await e.boundingBox(); if (b && b.width > 0 && (!bb || b.width * b.height > bb.width * bb.height)) bb = b; }
    if (bb) { await c.page.mouse.move(bb.x + bb.width / 2, bb.y + bb.height / 2); for (let i = 0; i < 5; i++) { await c.page.mouse.wheel(0, -240); await c.page.waitForTimeout(150); } } c.log(`§C45_ZOOM notches=5 canvas=${!!bb}`); }
  await c.page.waitForTimeout(1500);
  const mark = s => c.log(`§C45_MARK ${s} t=${c.T().toFixed(2)}s`);
  // from/to = FRACTIONS of the slider's own range (it is in metres, set per axis by applySectionAxis)
  const sweep = async (from, to, secs) => { const n = Math.round(secs * 12);
    const r = await c.page.evaluate(() => { const el = document.getElementById('section-slider'); return [+el.min, +el.max]; });
    c.log(`§C4_SWEEP range=[${r[0]}, ${r[1]}] m from=${(r[0] + (r[1] - r[0]) * from).toFixed(1)} to=${(r[0] + (r[1] - r[0]) * to).toFixed(1)}`);
    for (let i = 0; i <= n; i++) { const v = r[0] + (r[1] - r[0]) * (from + (to - from) * i / n); await c.page.evaluate(v => { const el = document.getElementById('section-slider'); el.value = v; window.updateSectionPlane(v); }, v); await c.page.waitForTimeout(1000 / 12); } };
  // ── C4: section cut ──
  mark('C4_start');
  const sec = await c.page.evaluate(() => { if (!APP.sectionOn) APP.toggleSection(); return { on: !!APP.sectionOn, panel: getComputedStyle(document.getElementById('section-slider-panel')).display }; });
  c.log(`§C4_OPEN on=${sec.on} panel=${sec.panel}`);
  await c.page.click('#sec-axis-y'); mark('C4_axisY'); await sweep(1, 0.42, 6); await c.page.waitForTimeout(1500);
  await c.page.click('#sec-axis-x'); mark('C4_axisX'); await sweep(1, 0.5, 5); await c.page.waitForTimeout(1500);
  await c.page.click('#bookmark-add-btn'); mark('C4_bookmark'); await c.page.waitForTimeout(1500);
  const secVal = await c.page.evaluate(() => document.getElementById('section-val').textContent);
  c.log(`§C4_VALUE section-val="${secVal}"`);
  await c.page.evaluate(() => { if (APP.sectionOn) APP.toggleSection(); }); mark('C4_end'); await c.page.waitForTimeout(800);
  for (let i = 0; i < 5; i++) { await c.page.mouse.wheel(0, 240); await c.page.waitForTimeout(150); } c.log('§C45_UNZOOM notches=5 (Find flies from the opening view, as in a fresh session)'); await c.page.waitForTimeout(1000);
  // ── C5: Find → jump ──
  mark('C5_start');
  await c.page.evaluate(t => APP.openFindPanel(t), TERM); await c.page.waitForTimeout(2500);
  const nres = await c.page.evaluate(() => document.querySelectorAll('#find-results .find-result-item').length);
  c.log(`§C5_RESULTS term="${TERM}" items=${nres}`); mark('C5_results');
  const from = c.lines.length;
  if (nres) { await c.page.click('#find-results .find-result-item'); mark('C5_click');
    const h = await c.waitLine(/§NAV_FIND_SELECT/, 15000, from); c.log(`§C5_JUMP ${h ? 'OK ' + h[1].slice(0, 200) : 'MISSING'}`); }
  await c.page.waitForTimeout(+(process.env.C5_HOLD || 9000)); mark('C5_end');
  // which of these reached the signed op log?
  const ops = await c.page.evaluate(() => { try { const r = APP.db.exec("SELECT op_type, COUNT(*) FROM kernel_ops GROUP BY op_type ORDER BY 1"); return r.length ? r[0].values.map(v => v.join('=')).join(' ') : 'empty'; } catch (e) { return 'ERR ' + e.message; } });
  c.log(`§C45_OPLOG ${ops}`);
  await c.close(1.0);
})();
