// ⚠ DO NOT REMOVE — FILM-M2 staging (OUTSIDE the film, as the script's staging list says): (1) the Project Order, made by the viewer's own Find "› ERP" push of two elements of two classes
// (the Zoom-Across scope path, one element of each); (2) ONE Standard Response made as ordinary master data in the ERP's Standard Response window. Result: a browser profile ("golden")
// that every recording run copies. Nothing here is on camera. READ <work>/stage.log after the run (exit code is not evidence).
// Run: node stage_m2.js <profile dir>
'use strict';
const C = require('./common.js'), S = require('./serve.js'), { chromium } = require(C.NM + 'playwright');
const PROF = C.path.resolve(process.argv[2] || C.path.join(C.WORK, 'profile_golden')), LOG = [];
const say = s => { LOG.push(s); console.log(s); };
(async () => {
  C.fs.rmSync(PROF, { recursive: true, force: true });
  const folder = C.fs.mkdtempSync(C.path.join(C.os.tmpdir(), 'm2-stage-'));
  await S.start(C.APP, folder, { '/viewer/buildings/Office_extracted.db': C.OFFICE_DB }, C.PORT);
  say('§M2_STAGE app=' + C.APP + ' head=' + require('child_process').execSync('git -C ' + C.APP + ' rev-parse HEAD').toString().trim() + ' office_db=' + C.OFFICE_DB + ' md5=' + S.md5(C.OFFICE_DB));
  const ctx = await chromium.launchPersistentContext(PROF, { headless: true, viewport: { width: C.PANE.w, height: C.PANE.h } });
  const page = await ctx.newPage(), cons = []; page.setDefaultTimeout(300000);
  page.on('console', m => cons.push(m.text())); page.on('pageerror', e => say('  [pageerror] ' + String(e.message).slice(0, 200)));
  await page.goto('http://127.0.0.1:' + C.PORT + '/viewer/viewer.html?db=buildings/Office_extracted.db', { waitUntil: 'domcontentloaded' });
  say('§M2_STAGE viewer_ready=' + await C.readyViewer(page));
  await page.evaluate(async g => { await APP.loadNavigate(); APP.applyFindScope(g); }, C.GUIDS.A + ',' + C.GUIDS.B); await page.waitForTimeout(3000);
  const n0 = cons.length; await page.evaluate(() => document.getElementById('find-erp-btn').click());
  const pl = await C.waitLine(cons, /§PROJ_PUSH_PERSIST|§PROJ_PUSH_ERR|§PROJ_PUSH_DEFER/, 300000, n0, page);
  cons.slice(n0).filter(t => /§PROJ_PUSH |§ZOOM_LINKBACK_STORE|§PROJ_PUSH_PERSIST/.test(t)).forEach(t => say('  ' + t.slice(0, 300)));
  say('§M2_STAGE push_done=' + /§PROJ_PUSH_PERSIST opfs=true/.test(pl || ''));
  const erp = await ctx.newPage(), ec = []; erp.setDefaultTimeout(120000); erp.on('console', m => ec.push(m.text())); erp.on('dialog', d => d.dismiss().catch(() => {}));
  await erp.goto('http://127.0.0.1:' + C.PORT + '/erp/idempiere.html?login=GardenAdmin&window=348', { waitUntil: 'load' });
  await erp.waitForSelector('#idmp-toolbar button[data-tb="new"]'); await erp.waitForTimeout(3000);
  await erp.click('#idmp-toolbar button[data-tb="new"]'); await erp.waitForTimeout(1500);
  await erp.fill('input[data-col="name"]', C.STDRESP.name); await erp.fill('input[data-col="responsetext"]', C.STDRESP.text); await erp.waitForTimeout(500);
  const n1 = ec.length; await erp.evaluate(() => document.querySelector('#idmp-toolbar button[data-tb="save"], .ic-vb[data-v="save"]').click());
  const sl = await C.waitLine(ec, /§CRUD-PERSIST key=r_standardresponse/, 30000, n1, erp);
  say('§M2_STAGE standard_response saved=' + !!sl + ' ' + (sl || '').slice(0, 200));
  await ctx.close(); C.fs.writeFileSync(C.path.join(C.WORK, 'stage.log'), LOG.join('\n') + '\n'); process.exit(sl && /opfs=true/.test(pl || '') ? 0 : 1);
})().catch(e => { say('§M2_STAGE_FAIL ' + (e && e.stack || e)); C.fs.writeFileSync(C.path.join(C.WORK, 'stage.log'), LOG.join('\n') + '\n'); process.exit(1); });
