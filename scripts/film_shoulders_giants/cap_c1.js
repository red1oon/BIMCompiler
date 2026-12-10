// ⚠ DO NOT REMOVE — Scope: prompts/FILM_SHOULDERS_OF_GIANTS.md §CAP C1 (an IFC dropped into the tab → extraction → tables → opened). Read cap_c1.log.
// The REAL landing-page import path (same flow as bim-ootb tests/test_s274_drop_open_whitebox.js): the page's own file input in #import-zone gets
// the IFC, its change handler runs the web-ifc WASM worker (viewer/import_worker.js) which writes the SQLite DBs in the tab; then the same tab
// opens the viewer and APP.openImported(name). Timings come from the page's own § lines (§IMPORT_PARSED, §IMPORT_SAVED, §DB_SPLIT*, §BBOX_EARLY,
// §CONTRACT_CHECK). usage: NODE_PATH=~/bim-ootb/tests/node_modules node cap_c1.js <outDir> [ifc path] [base url]
const { open } = require('./cap_lib');
const path = require('path'), fs = require('fs');
const OUT = process.argv[2], IFC = process.argv[3] || path.join(process.env.HOME, 'Downloads', 'Hospital 2.0.ifc'), BASE = process.argv[4] || 'http://localhost:8399';
const NAME = path.basename(IFC);
(async () => {
  const c = await open('c1', OUT);
  c.log(`§C1_INPUT ifc="${NAME}" bytes=${fs.statSync(IFC).size}`);
  await c.rec(); c.reset();
  await c.page.goto(BASE + '/index.html', { waitUntil: 'load' });
  await c.renderer();
  await c.page.evaluate(() => openHub());   // the landing's Buildings/IFC hub owns the import zone now (index.html openHub → buildHubBody)
  await c.page.waitForSelector('#m-import-zone', { timeout: 15000 });
  const zone = await c.page.evaluate(() => !!document.getElementById('m-import-zone'));
  c.log(`§C1_ZONE import-zone=${zone}`);
  await c.page.evaluate(async key => { if (typeof deleteProject === 'function') { try { await deleteProject(key); } catch (e) {} } }, NAME);   // clean slate (an earlier import of the same file)
  await c.page.evaluate(() => { const z = document.getElementById('m-import-zone'); if (z) z.scrollIntoView({ block: 'center' }); });
  await c.page.waitForTimeout(1500);
  const tDrop = c.T();
  await (await c.page.$('#m-import-file')).setInputFiles(IFC);
  // Playwright's setInputFiles already fires input + change (a second manual change event would start a second import)
  c.log(`§C1_DROP t=${tDrop.toFixed(2)}s`);
  // the import auto-opens the viewer in a NEW tab (import_own.js openProject → window.open); take its URL and open it in the recorded tab
  let popupUrl = null; c.ctx.on('page', async pg => { try { await pg.waitForLoadState('domcontentloaded'); popupUrl = pg.url(); await pg.close(); } catch (e) {} });
  const saved = await c.waitLine(/§IMPORT_SAVED/, 600000), split = c.lines.find(([, s]) => /§DB_SPLIT /.test(s)), disc = c.lines.find(([, s]) => /§IMPORT_DISC /.test(s));
  c.log(`§C1_IMPORT saved=${saved ? (saved[0] - tDrop).toFixed(1) + 's' : 'MISSING'} after the drop · ${saved ? saved[1].slice(0, 160) : ''} · ${split ? split[1].slice(0, 120) : 'no split line'}`);
  if (disc) c.log(`§C1_DISC ${disc[1].slice(0, 200)}`);
  for (let i = 0; i < 100 && !popupUrl; i++) await c.page.waitForTimeout(100);
  await c.page.waitForTimeout(2000);
  c.log(`§C1_AUTO_OPEN url=${popupUrl || 'NONE'}`);
  const tOpen = c.T();
  await c.page.goto(popupUrl || BASE + '/viewer/viewer.html', { waitUntil: 'load' });
  try { await c.rec(); } catch (e) {}
  const from = c.lines.length;
  if (!popupUrl) { await c.page.waitForFunction(() => typeof APP !== 'undefined' && APP.openImported, null, { timeout: 30000 }); await c.page.evaluate(n => APP.openImported(n), NAME); }
  const boxes = await c.waitLine(/§BBOX_EARLY/, 300000, from), all = await c.waitLine(/§CONTRACT_CHECK .*orphans=0/, 400000, from);
  c.log(`§C1_OPEN boxes=${boxes ? (boxes[0] - tOpen).toFixed(1) + 's' : 'MISSING'} all_meshes=${all ? (all[0] - tOpen).toFixed(1) + 's' : 'MISSING'} (after opening) ${all ? all[1].slice(0, 160) : ''}`);
  await c.page.waitForTimeout(3000);
  await c.close(1.0);
})();
