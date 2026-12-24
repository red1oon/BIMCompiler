// ⚠ DO NOT REMOVE — film 9 "CH 0 · When the AI stops, ask the code" (prompts/FILM_IMMERSIVE_SOFTWARE.md FILM 9): the stills of the REAL ERP page, headless on the CPU (--disable-gpu).
// The generated Code Dictionary bundle is installed by its URL from the Plugins pill as System Administrator, the page is reloaded, GardenAdmin logs in, and each window is opened by its
// own record link. Every still has a §FILM_SHOT line with what the DOM held (tab titles, grid columns, row count, the record's name): guard.js reads those, never the picture.
// Usage: OOTB=<bim-ootb tree> node shoot.js <out dir>. READ out/shots.log.
'use strict';
const TABS = require('../erp_tabs.js');   // the window's tabs: the pane and the path row (the tab strip is gone, bim-ootb #4337)
const fs = require('fs'), path = require('path'), http = require('http');
const ROOT = path.resolve(process.env.OOTB || path.join(require('os').homedir(), 'bim-ootb')), OUT = path.resolve(process.argv[2] || 'out'), ST = path.join(OUT, 'stills');
const paths = require(path.join(ROOT, 'witness_kit', 'paths.js')), gen = require(path.join(ROOT, 'scripts', 'gen_code_dict.js'));
const MIME = { '.html': 'text/html', '.js': 'text/javascript', '.mjs': 'text/javascript', '.json': 'application/json', '.css': 'text/css', '.wasm': 'application/wasm', '.svg': 'image/svg+xml', '.png': 'image/png' };
const log = []; const say = l => { log.push(l); console.log(l); };
(async () => {
  fs.mkdirSync(ST, { recursive: true });
  const PW = require(paths.nodeModule('playwright'));
  const res = await gen.buildAll({ root: ROOT }), w = gen.writeBundle(res, path.join(ROOT, 'devtools', 'code-facts', 'code_dictionary.bundle.mjs'));
  say('§FILM_BUNDLE tables=' + w.tables + ' rows=' + w.rows + ' bytes=' + w.bytes);
  const srv = http.createServer((q, r) => { const p = decodeURIComponent(q.url.split('?')[0]), f = path.join(ROOT, p); if (!f.startsWith(ROOT)) { r.writeHead(403); r.end(); return; }
    fs.readFile(f, (e, b) => { if (e) { r.writeHead(404); r.end(); return; } r.writeHead(200, { 'Content-Type': MIME[path.extname(p)] || 'application/octet-stream' }); r.end(b); }); });
  await new Promise(r => srv.listen(0, '127.0.0.1', r)); const base = 'http://127.0.0.1:' + srv.address().port;
  const br = await PW.chromium.launch({ headless: true, args: ['--disable-gpu'] }), ctx = await br.newContext({ viewport: { width: 1500, height: 820 }, deviceScaleFactor: 2 }), pg = await ctx.newPage(), plog = [];
  pg.on('console', m => plog.push(m.text()));
  const ready = () => pg.waitForFunction(() => window.__idmpDb && window.__crud && window.PluginEngine && window.__idmpDb.exec('SELECT count(*) FROM ad_table')[0].values[0][0] > 0, null, { timeout: 180000 });
  await pg.goto(base + '/erp/idempiere.html?login=GardenAdmin&window=143&record=108', { waitUntil: 'load' }); await ready();
  await pg.evaluate(() => { window.APP = window.APP || {}; window.APP.roleId = 0; window.APP.actor = window.APP.actor || 'SuperUser'; const c = document.getElementById('pe-ov'); if (c) c.remove(); window.IdmpPillActions.plugin(); });
  await pg.waitForSelector('#pe-url', { timeout: 30000 }); await pg.waitForTimeout(800);
  const t0 = Date.now(); await pg.fill('#pe-url', base + '/devtools/code-facts/code_dictionary.bundle.mjs'); await pg.evaluate(() => { window.APP.roleId = 0; }); await pg.click('#pe-install');
  await pg.waitForFunction(() => (((window.PluginEngine._reg() || { list: () => [] }).list()).filter(b => b.id === 'org.codefacts.dictionary')[0] || {}).state === 'ACTIVE', null, { timeout: 120000 });
  say('§FILM_INSTALL state=ACTIVE ms=' + (Date.now() - t0) + ' ' + (plog.filter(l => /§CODE_DICT_BUNDLE staged/.test(l)).pop() || ''));
  const ids = await pg.evaluate(() => { const one = (s, p) => { const r = window.__idmpDb.exec(s, p || []); return r.length ? r[0].values : []; };
    return { wT: one("SELECT AD_Window_ID FROM AD_Table WHERE TableName='CF_Table'")[0][0], wM: one("SELECT AD_Window_ID FROM AD_Table WHERE TableName='CF_Module'")[0][0],
      et: one("SELECT CF_Table_ID, Readers, Writers, Apps FROM CF_Table WHERE Name='element_transforms'")[0], mod: one("SELECT CF_Module_ID, Name FROM CF_Module WHERE Name='viewer/scene.js'")[0] }; });
  say('§FILM_IDS ' + JSON.stringify(ids));
  const dom = () => pg.evaluate(() => ({ tabs: window.IdmpGridTab.tabs().map(t => t.name.trim() + (t.active ? '*' : '')),
    cols: [...document.querySelectorAll('#idmp-content .idmp-grid thead th[data-ad-col]')].filter(th => th.style.display !== 'none').map(th => th.getAttribute('data-ad-col')),
    rows: document.querySelectorAll('#idmp-content .idmp-grid tbody tr').length, form: !!document.querySelector('#idmp-content #idmp-form, #idmp-content .idmp-form'),
    fields: [...document.querySelectorAll('#idmp-content [data-col]')].slice(0, 30).map(e => e.getAttribute('data-col') + '=' + (e.value != null ? e.value : e.textContent).toString().trim().slice(0, 40)) }));
  const shot = async (name, sel) => { await pg.evaluate(() => { if (document.querySelector('#idmp-content .idmp-grid')) return;   /* a grid stays at its top (its header is sticky); a form is scrolled to its last fields */ document.querySelectorAll('#idmp-content, #idmp-content *').forEach(e => { if (e.scrollHeight > e.clientHeight + 40 && /auto|scroll/.test(getComputedStyle(e).overflowY)) e.scrollTop = e.scrollHeight; }); }); await pg.waitForTimeout(300); const d = await dom(), el = await pg.$(sel || '#idmp-main, #idmp-content'); const box = el ? await el.boundingBox() : null;
    await pg.screenshot({ path: path.join(ST, name + '.png'), clip: box ? { x: box.x, y: Math.max(0, box.y), width: box.width, height: Math.min(box.height, 820 - box.y) } : undefined });
    say('§FILM_SHOT name=' + name + ' ' + JSON.stringify(d)); return d; };
  const open = async (wid, rec) => { await pg.goto(base + '/erp/idempiere.html?login=GardenAdmin&window=' + wid + '&record=' + rec, { waitUntil: 'load' }); await ready(); await pg.waitForFunction(() => window.IdmpGridTab && window.IdmpGridTab.tabs().length > 0, null, { timeout: 60000 }); await pg.waitForTimeout(3500); };
  const tab = async i => { await TABS.openTab(pg, i); await pg.waitForTimeout(2500); };
  await open(ids.wT, ids.et[0]); await pg.screenshot({ path: path.join(ST, 'page_table.png') }); await shot('s_table');
  await tab(1); await shot('s_access');
  await open(ids.wM, ids.mod[0]); await shot('s_module'); await tab(2); await shot('s_module_tables'); await tab(1); await shot('s_module_functions');
  const heap = await pg.evaluate(() => (performance.memory ? Math.round(performance.memory.usedJSHeapSize / 1048576) : -1)); say('§FILM_HEAP mb=' + heap);
  await br.close(); srv.close(); fs.writeFileSync(path.join(OUT, 'shots.log'), log.join('\n') + '\n');
})().catch(e => { console.error('§FILM_SHOOT_FAIL ' + (e && e.stack || e)); process.exit(1); });
