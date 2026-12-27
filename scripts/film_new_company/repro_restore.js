// ⚠ DO NOT REMOVE — reproduction for the finding in prompts/ERP_FIRST_SETUP_GUIDE.md (2026-12-27): does a signed Backup bring a NEW company back after the browser's data is cleared? LIVE ERP, fresh profile, by the
// page's own controls (the tenant setup, Backup (signed), CDP "clear site data", Restore). Prints §REPRO lines; VERDICT says LOST or KEPT. Read the log.   usage: bash run.sh repro_restore.js <outdir> <log>
const fs = require('fs'), path = require('path'); const { chromium } = require(require('os').homedir() + '/bim-ootb/tests/node_modules/playwright');
const OUT = process.argv[2], ERP = 'https://red1oon.github.io/bim-ootb/erp/idempiere.html';
(async () => {
  const br = await chromium.launch({ args: ['--no-sandbox', '--disable-gpu'] }), ctx = await br.newContext({ viewport: { width: 1600, height: 700 }, acceptDownloads: true }), pg = await ctx.newPage();
  pg.on('dialog', d => d.accept()); const w = ms => pg.waitForTimeout(ms);
  const tenants = async () => { await pg.goto(ERP); await pg.waitForSelector('#idmp-login-clients .nm', { timeout: 180000 }); await w(1500); return pg.$$eval('#idmp-login-clients .nm', e => e.map(x => x.textContent.trim())); };
  await tenants();
  await pg.click("#idmp-login-clients .idmp-login-user:has(.nm:text-is('System'))"); await pg.click("#idmp-login-users .idmp-login-user:has(.nm:text-is('System'))"); await pg.click('#idmp-login-ok'); await w(2000);
  await pg.click('#idmp-search'); await pg.keyboard.type('tenant setup', { delay: 40 }); await w(900);
  await pg.click('#idmp-gpop .gs-row[data-menu-id="' + await pg.$$eval('#idmp-gpop .gs-row', e => e.filter(x => x.querySelector('.nm').innerText.trim() === 'Initial Tenant Setup')[0].dataset.menuId) + '"] .nm'); await pg.waitForSelector('[data-genesis-create]');
  await pg.fill('[data-genesis-name]', 'FirstCo'); await pg.fill('[data-genesis-admin]', 'owner'); await pg.click('[data-genesis-create]'); await pg.waitForSelector('[data-genesis-enter]', { timeout: 90000 });
  const before = await tenants(); console.log('§REPRO created tenants=' + JSON.stringify(before));
  const openDiy = async () => { await pg.goto(ERP + '?login=owner'); await w(6000); await pg.evaluate(() => window.AboutDIY.open('diy')); await w(1000); await pg.click('.adq-segb[data-tab="diy"]').catch(() => {}); await w(600); };
  await openDiy();
  const [dl] = await Promise.all([pg.waitForEvent('download'), pg.click('[data-erp-backup] .persist-btn >> nth=0')]); const file = path.join(OUT, 'backup.json'); await dl.saveAs(file);
  const j = JSON.parse(fs.readFileSync(file, 'utf8')); console.log('§REPRO backup ops=' + j.ops.length + ' opsNamingFirstCoOrClientRow=' + j.ops.filter(o => /"ad_client"|FirstCo/i.test(o.parameters || '')).length);
  await pg.goto(ERP.replace('idempiere.html', 'manifest.json'));
  const cdp = await ctx.newCDPSession(pg); await cdp.send('Storage.clearDataForOrigin', { origin: 'https://red1oon.github.io', storageTypes: 'all' }); await w(1500);
  const wiped = await tenants(); console.log('§REPRO after_clear tenants=' + JSON.stringify(wiped));
  await pg.goto(ERP + '?login=GardenAdmin'); await w(6000); await pg.evaluate(() => window.AboutDIY.open('diy')); await w(1000); await pg.click('.adq-segb[data-tab="diy"]').catch(() => {}); await w(600);
  await pg.setInputFiles('[data-erp-backup] .persist-ctl input[type=file]', file); await w(7000);
  console.log('§REPRO restore_panel="' + (await pg.$eval('[data-erp-backup]', e => e.innerText)).replace(/\s+/g, ' ') + '"');
  const after = await tenants(); console.log('§REPRO after_restore tenants=' + JSON.stringify(after));
  console.log('§REPRO_VERDICT ' + (before.includes('FirstCo') ? (after.includes('FirstCo') ? 'KEPT' : 'LOST: the restored books have no FirstCo to open them') : 'INCONCLUSIVE FirstCo never created'));
  await br.close();
})().catch(e => { console.log('§REPRO_FAIL ' + e.stack); process.exit(1); });
