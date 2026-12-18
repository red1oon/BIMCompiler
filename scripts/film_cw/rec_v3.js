#!/usr/bin/env node
// ⚠ DO NOT REMOVE — Civil Works film v3 real-screen recorder (spec: prompts/FILM_CIVILWORKS_ERP_LIBERO.md §10). READ <out>/rec_v3.log after every run: the
//   §CW3_BEAT lines (time in the leg's clip) and §CW3_FACT lines are the evidence and the cut list; the exit code is not.
// Legs (LEG=erp,dash,viewer default all): each leg is ONE continuous screencast clip (CDP Page.startScreencast, 1920x1080, a visible cursor) -> <out>/<leg>.mp4
//   erp    : Kernel ERP on the film DB, logged in as the Civil Works tenant: Project window -> Phase tab -> Project Line tab (the BOQ lines) -> the Excel Report
//            pill: the NinjaExcel template dropped in, From/To, Run report, preview, the .xlsx + PDF downloaded (-> <out>/boq_report.xlsx/.pdf) -> a Request.
//   dash   : the CAPEX dashboard on the same DB, Executive layout, the whole page.
//   viewer : the Viewer on the REAL GPU (the bake's measured NVIDIA EGL pin) on the Civil Works model: Time Machine (t) -> Gantt drawer -> Site Resources
//            drawer -> play -> the 4D / 5D page (key 4, a new tab, followed by the cast).
// Run: ERP_REPO=<bim-ootb tree> CW_BOQ_TEMPLATE=<private template> MODEL_DB_PATH=<private CivilWorksPath.db> node scripts/film_cw/rec_v3.js <out>
//   GPU rule: the viewer leg holds /tmp/claude-1000/gpu.lock (flock is taken by the caller) and must never run beside a live user tab.
'use strict';
const path = require('path'), fs = require('fs'), http = require('http'), os = require('os'), { execFileSync } = require('child_process');
const HOME = os.homedir();
const { chromium } = require(process.env.PW || path.join(HOME, 'bim-ootb/tests/node_modules/playwright'));
const REPO = process.env.ERP_REPO || path.join(HOME, 'bim-ootb');
const FILM_DB = process.env.FILM_DB || path.join(HOME, 'Projects/SYSNOVA/CivilWorksERP.db');
const TPL = process.env.CW_BOQ_TEMPLATE || path.join(HOME, 'Projects/SYSNOVA/Prospect1_work/CivilWorks_BOQ_template.xlsx');
const MODEL = process.env.MODEL_DB_PATH || '';
// BRAND (owner 2026-12-18: "replace the Kernel ERP logo with SYSNOVA's" ... "should be a img folder as in legacy for new client setup ease"): the film DB carries
//   AD_SysConfig ZK_LOGO_SMALL / ZK_LOGO_LARGE = theme/default/images/client-logo.png (system level, legacy ThemeManager; bim-ootb #4085 W-THEME-LOGO); this server
//   plays the installation's folder by serving the partner's file at that path. Nothing in the page is overridden.
const BRAND = process.env.BRAND_LOGO !== undefined ? process.env.BRAND_LOGO : path.join(HOME, 'Projects/SYSNOVA/Prospect1_work/brand/client-logo.png');
const LEGS = (process.env.LEG || 'erp,dash,viewer').split(',');
const OUT = path.resolve(process.argv[2] || 'rec_v3_out'); fs.mkdirSync(OUT, { recursive: true });
const CHROME = process.env.GPU_CHROME || (() => { const b = path.join(HOME, '.cache/puppeteer/chrome'); try { const v = fs.readdirSync(b).sort().pop(); return path.join(b, v, 'chrome-linux64/chrome'); } catch (e) { return null; } })();
const LOG = []; const say = s => { LOG.push(s); console.log(s); fs.writeFileSync(path.join(OUT, 'rec_v3.log'), LOG.join('\n') + '\n'); };
const MIME = { '.html': 'text/html', '.js': 'text/javascript', '.mjs': 'text/javascript', '.json': 'application/json', '.db': 'application/octet-stream', '.png': 'image/png', '.jpg': 'image/jpeg', '.css': 'text/css', '.wasm': 'application/wasm', '.svg': 'image/svg+xml', '.sql': 'text/plain', '.xlsx': 'application/octet-stream', '.ttf': 'font/ttf', '.otf': 'font/otf', '.woff2': 'font/woff2', '.hdr': 'application/octet-stream', '.bin': 'application/octet-stream', '.glb': 'model/gltf-binary' };
const server = http.createServer((req, res) => {
  const p = decodeURIComponent(req.url.split('?')[0]);
  const fp = p === '/erp/CivilWorksERP.db' ? FILM_DB : p === '/viewer/buildings/CivilWorksFilm.db' ? MODEL : (p === '/erp/theme/default/images/client-logo.png' && BRAND) ? BRAND : path.join(REPO, p);
  fs.stat(fp, (e, st) => { if (e || st.isDirectory()) { res.writeHead(404); res.end('404 ' + p); return; } res.writeHead(200, { 'Content-Type': MIME[path.extname(p)] || 'application/octet-stream', 'Content-Length': st.size }); fs.createReadStream(fp).pipe(res); });
});
const CURSOR = `(() => { const go = () => { if (document.getElementById('__fc')) return;
  const c = document.createElement('div'); c.id = '__fc';
  c.style.cssText = 'position:fixed;left:-40px;top:-40px;width:26px;height:26px;margin:-3px 0 0 -3px;z-index:2147483647;pointer-events:none;' +
    'background:url("data:image/svg+xml;utf8,<svg xmlns=%22http://www.w3.org/2000/svg%22 width=%2226%22 height=%2226%22><path d=%22M3 2 L3 20 L8 15.5 L11.5 23 L14.3 21.8 L11 14.5 L18 14.5 Z%22 fill=%22white%22 stroke=%22black%22 stroke-width=%221.6%22/></svg>")';
  document.documentElement.appendChild(c);
  addEventListener('mousemove', (e) => { c.style.left = e.clientX + 'px'; c.style.top = e.clientY + 'px'; }, true); };
  if (document.documentElement) go(); else addEventListener('DOMContentLoaded', go); })();`;

// ── one continuous cast per leg, following whichever page is in front ──
function caster(ctx, leg) {
  const frames = []; let T0 = null, cdp = null; const dir = path.join(OUT, leg + '_frames'); fs.rmSync(dir, { recursive: true, force: true }); fs.mkdirSync(dir, { recursive: true });
  return {
    async on(p) {
      if (cdp) await cdp.send('Page.stopScreencast').catch(() => {});
      cdp = await ctx.newCDPSession(p); const me = cdp;
      me.on('Page.screencastFrame', f => { if (me !== cdp) return; const fn = path.join(dir, String(frames.length).padStart(6, '0') + '.jpg');
        fs.writeFileSync(fn, Buffer.from(f.data, 'base64')); frames.push({ fn, ts: f.metadata.timestamp }); if (T0 === null) T0 = f.metadata.timestamp; me.send('Page.screencastFrameAck', { sessionId: f.sessionId }).catch(() => {}); });
      await me.send('Page.startScreencast', { format: 'jpeg', quality: 90, maxWidth: 1920, maxHeight: 1080, everyNthFrame: 1 });
    },
    t() { return T0 === null ? 0 : Date.now() / 1000 - T0; },
    async stop() {
      if (cdp) await cdp.send('Page.stopScreencast').catch(() => {});
      const end = Date.now() / 1000, L = [];
      frames.forEach((f, i) => { const d = (i + 1 < frames.length ? frames[i + 1].ts : end) - f.ts; L.push(`file '${f.fn}'`, `duration ${Math.max(d, 0.001).toFixed(4)}`); });
      if (frames.length) L.push(`file '${frames[frames.length - 1].fn}'`);
      fs.writeFileSync(path.join(OUT, leg + '_frames.txt'), L.join('\n') + '\n');
      const mp4 = path.join(OUT, leg + '.mp4');
      execFileSync('ffmpeg', ['-v', 'error', '-y', '-f', 'concat', '-safe', '0', '-i', path.join(OUT, leg + '_frames.txt'), '-vf', 'fps=24,scale=1920:1080:flags=lanczos,format=yuv420p', '-c:v', 'libx264', '-crf', '17', mp4]);
      say('§CW3_CLIP leg=' + leg + ' frames=' + frames.length + ' sec=' + (end - (T0 || end)).toFixed(2) + ' -> ' + mp4);
    }
  };
}
async function pageKit(ctx, page, cast, leg) {
  const hold = ms => page.waitForTimeout(ms);
  const beat = (id, note) => say('§CW3_BEAT leg=' + leg + ' id=' + id + ' t=' + cast.t().toFixed(2) + (note ? ' ' + note : ''));
  async function glideTo(p, sel) { const loc = p.locator(sel).first(); await loc.scrollIntoViewIfNeeded().catch(() => {}); const b = await loc.boundingBox(); if (!b) throw new Error('no box for ' + sel); await p.mouse.move(b.x + b.width / 2, b.y + b.height / 2, { steps: 24 }); return b; }
  async function hclick(sel, p) { p = p || page; await glideTo(p, sel); await p.waitForTimeout(220); await p.mouse.down(); await p.waitForTimeout(70); await p.mouse.up(); await p.waitForTimeout(380); }
  return { hold, beat, glideTo, hclick };
}

async function legErp(browser, base) {
  const ctx = await browser.newContext({ viewport: { width: 1440, height: 810 }, deviceScaleFactor: 4 / 3, acceptDownloads: true }); await ctx.addInitScript(CURSOR);
  const page = await ctx.newPage(); const PL = []; page.on('console', m => PL.push(m.text())); page.on('pageerror', e => PL.push('PAGEERR ' + e));
  const cast = caster(ctx, 'erp'); const K = await pageKit(ctx, page, cast, 'erp'); const { hold, beat, hclick } = K;
  try { await erpBody(); } finally { await cast.stop().catch(e => say('§CW3_ERR erp stitch ' + e.message)); await ctx.close(); }
  async function erpBody() {
  const q = s => page.evaluate(x => { const r = window.__idmpDb.exec(x); return r.length ? r[0].values : []; }, s);
  await page.goto(base + '/erp/idempiere.html?seed=CivilWorksERP.db', { waitUntil: 'networkidle' });
  await page.waitForFunction(() => document.querySelector('#idmp-login-clients') && document.querySelector('#idmp-login-clients').children.length > 0, null, { timeout: 60000 });
  await cast.on(page); await hold(1200); beat('login');
  await hclick("#idmp-login-clients .idmp-login-user:has(.nm:text-is('Civil Works'))"); await page.waitForSelector('#idmp-login-step1:visible'); await hold(500);
  await hclick("#idmp-login-users .idmp-login-user:has(.nm:text-is('cwadmin'))"); await page.waitForSelector('#idmp-login-step2:visible'); await hold(500);
  await hclick('#idmp-login-ok'); await page.waitForFunction(() => document.querySelector('#idmp-tree') && document.querySelector('#idmp-tree').children.length > 0, null, { timeout: 30000 }); await hold(1200);
  // the Project window (menu: Project Management > Project)
  beat('project');
  if (!(await page.evaluate(() => { const r = Array.from(document.querySelectorAll('#idmp-tree .idmp-row:not(.leaf)')).find(x => x.querySelector('.nm').textContent.trim() === 'Project Management'); return r && r.parentElement.classList.contains('open'); })))
    await hclick('#idmp-tree .idmp-row:not(.leaf):has(> .nm:text-is("Project Management"))');
  await hclick('#idmp-tree .idmp-row.leaf:has(.nm:text-is("Project"))');
  await page.waitForSelector('#idmp-toolbar [data-tb="new"]', { timeout: 30000 }); await hold(2600);
  say('§CW3_FACT project_status="' + (await page.$eval('#idmp-status', e => e.innerText).catch(() => '')) + '"');
  // legacy tab rules (AD_Tab.WhereClause): "Project Line" holds lines with NO phase; a phase's lines are under Phase > Phase Line
  const tabGo = async (name) => {   // a verified tab switch (the strip's exact label), cursor-led
    const h = await page.evaluateHandle(n => Array.from(document.querySelectorAll('#idmp-tabstrip .idmp-adtab')).find(t => t.textContent.trim() === n) || null, name);
    const el = h.asElement(); if (!el) throw new Error('no tab ' + name); const b = await el.boundingBox();
    await page.mouse.move(b.x + b.width / 2, b.y + b.height / 2, { steps: 22 }); await hold(200); await page.mouse.down(); await hold(60); await page.mouse.up(); await hold(700);
    const act = await page.evaluate(() => { const a = document.querySelector('#idmp-tabstrip .idmp-adtab.active'); return a ? a.textContent.trim() : ''; });
    if (act !== name) { await el.click(); await hold(500); }
    say('§CW3_FACT tab=' + name + ' active="' + await page.evaluate(() => { const a = document.querySelector('#idmp-tabstrip .idmp-adtab.active'); return a ? a.textContent.trim() : ''; }) + '"');
  };
  const toGrid = async () => { if (!(await page.$$eval('.idmp-grid tbody tr', e => e.filter(x => x.offsetParent).length))) { await hclick('#idmp-toolbar [data-tb="toggle"]'); await hold(900); } };
  beat('phase'); await tabGo('Phase'); await hold(1600); await toGrid(); await hold(2400);
  say('§CW3_FACT phase_grid_rows=' + await page.$$eval('.idmp-grid tbody tr', e => e.filter(x => x.offsetParent).length) + ' status="' + (await page.$eval('#idmp-status', e => e.innerText).catch(() => '')) + '"');
  { const gi = await page.evaluate(() => { const r = Array.from(document.querySelectorAll('.idmp-grid tbody tr[data-ad-record]')).find(x => x.offsetParent && /Geotechnical/.test(x.textContent)); return r ? r.dataset.i : null; });
    say('§CW3_FACT geotech_row data-i=' + gi);
    const nG = PL.length; await hclick('.idmp-grid tbody tr[data-ad-record][data-i="' + gi + '"] td:nth-child(4)'); await hold(1500);   // GridView ON_CLICK: a non-current row becomes the current row
    say('§CW3_FACT ' + (PL.slice(nG).find(l => /§GRID-SELECT|§GRID-CLICK/.test(l)) || 'no grid click line').slice(0, 200)); }
  say('§CW3_FACT phase_selected status="' + (await page.$eval('#idmp-status', e => e.innerText).catch(() => '')) + '"');
  // the film DB's lines hang under the phase's task (GENERAL): legacy shows them at Phase > Task > Task Line
  await tabGo('Task'); await hold(1600);
  beat('lines'); await tabGo('Task Line'); await hold(1200); await toGrid(); await hold(2600);
  say('§CW3_FACT taskline_grid_rows=' + await page.$$eval('.idmp-grid tbody tr', e => e.filter(x => x.offsetParent).length) + ' status="' + (await page.$eval('#idmp-status', e => e.innerText).catch(() => '')) + '" has_CW-GT-01=' + await page.$$eval('.idmp-grid tbody tr', e => e.some(x => /CW-GT-01|Driven piles/.test(x.textContent))));
  await page.mouse.move(900, 470, { steps: 20 }); await hold(2000);
  // the Excel Report pill: how NinjaExcel is called — the template dropped in, the From/To, Run
  beat('pill');
  if (await page.evaluate(() => { const d = document.getElementById('idmp-pill'); return !!d && getComputedStyle(d).display === 'none'; })) { const trig = '#idmp-pill-trigger,[data-pill-trigger]'; if (await page.$(trig)) await hclick(trig); }
  await K.glideTo(page, '#pill-ninja'); await hold(300);
  await page.evaluate(() => document.getElementById('pill-ninja').dispatchEvent(new PointerEvent('pointerup', { bubbles: true })));
  await page.waitForSelector('#np-drop', { timeout: 15000 }); await hold(1800);
  beat('drop', 'template=' + path.basename(TPL)); await K.glideTo(page, '#np-drop'); await hold(600);
  await page.setInputFiles('#np-file', TPL);
  await page.waitForSelector('#np-run', { timeout: 20000 }); await hold(1800);
  beat('run'); await hclick('#np-run');
  for (let i = 0; i < 240 && !PL.some(l => /§NINJA-PILL report done|§NINJA-REPORT-PILL ERROR/.test(l)); i++) await page.waitForTimeout(250);
  say('§CW3_FACT ' + (PL.filter(l => /§NINJA-PILL report client=|§NINJA_REPORT_RUN|§NINJA-PILL report done|§NINJA-REPORT-PILL ERROR/.test(l)).join(' || ')).slice(0, 600));
  beat('preview'); await page.mouse.move(1000, 520, { steps: 20 }); await hold(2500);
  await page.evaluate(() => { const t = document.querySelector('#np-preview'); if (t && t.parentElement) t.parentElement.scrollTo({ top: 400, behavior: 'smooth' }); }); await hold(2200);
  const [dx] = await Promise.all([page.waitForEvent('download', { timeout: 20000 }), hclick('#np-dl-xlsx')]); await dx.saveAs(path.join(OUT, 'boq_report.xlsx'));
  beat('pdf'); const [dp] = await Promise.all([page.waitForEvent('download', { timeout: 90000 }), hclick('#np-dl-pdf')]); await dp.saveAs(path.join(OUT, 'boq_report.pdf')); await hold(1500);
  say('§CW3_FACT downloads xlsx=' + fs.statSync(path.join(OUT, 'boq_report.xlsx')).size + ' pdf=' + fs.statSync(path.join(OUT, 'boq_report.pdf')).size);
  await page.keyboard.press('Escape').catch(() => {}); await hold(600);
  // a Request on the project (the site work): off camera the tenant gets a Request Type (GardenWorld's rows copied, "Site Task"; none exists for a new tenant)
  const rt = await page.evaluate(() => { const db = window.__idmpDb; const one = s => { const r = db.exec(s); return r.length ? r[0] : null; };
    const copy = (table, key, srcId, over) => { const r = one('SELECT * FROM ' + table + ' WHERE ' + key + '=' + srcId); if (!r) return null; const row = {}; r.columns.forEach((c, i) => { row[c.toLowerCase()] = r.values[0][i]; });
      const nid = one('SELECT COALESCE(MAX(' + key + '),0)+1 FROM ' + table).values[0][0]; Object.assign(row, { [key.toLowerCase()]: nid, ad_client_id: 17, ad_org_id: 0 }, over || {});
      const uu = Object.keys(row).find(k => /_uu$/.test(k)); if (uu) row[uu] = 'film-cw-' + table.toLowerCase() + '-' + nid;
      const ks = Object.keys(row); db.run('INSERT INTO ' + table + ' (' + ks.join(',') + ') VALUES (' + ks.map(() => '?').join(',') + ')', ks.map(k => row[k])); return nid; };
    const sc = copy('R_StatusCategory', 'R_StatusCategory_ID', 100, {}); copy('R_Status', 'R_Status_ID', 100, { r_statuscategory_id: sc });
    return copy('R_RequestType', 'R_RequestType_ID', 101, { r_statuscategory_id: sc, name: 'Site Task', isdefault: 'Y' }); });
  await page.keyboard.press('Escape').catch(() => {}); await hold(400); await tabGo('Project'); await hold(1200);
  beat('request');
  await hclick('#idmp-toolbar button[data-tb="showmore"]'); await hold(300); await hclick('#idmp-tb-more [data-tb-more="requests"]'); await hold(450);
  await hclick('#idmp-req-pop [data-req="new"]'); await page.waitForSelector('#idmp-inline-mount .cfrow', { timeout: 15000 }); await hold(900);
  const sumSel = '#idmp-inline-mount [data-col="summary"]'; await hclick(sumSel); await page.fill(sumSel, ''); await page.type(sumSel, 'Geotechnical piles: 7,575 from the model', { delay: 55 }); await hold(300);
  const typeSel = '#idmp-inline-mount select[data-col="r_requesttype_id"]'; if (await page.locator(typeSel).count()) { await page.selectOption(typeSel, String(rt)); await hold(500); }
  const nR = PL.length; await hclick('#idmp-toolbar [data-tb="save"]');
  for (let i = 0; i < 40 && !PL.slice(nR).some(l => /§CRUD-PERSIST key=r_request .*op=CRUD_CREATE/.test(l)); i++) await page.waitForTimeout(250);
  await hold(2500); beat('erp_end');
  say('§CW3_FACT request_saved=' + PL.slice(nR).some(l => /§CRUD-PERSIST key=r_request .*op=CRUD_CREATE/.test(l)) + ' pageerrors=' + PL.filter(l => /^PAGEERR/.test(l)).length);
  }
}

async function legDash(browser, base) {
  const ctx = await browser.newContext({ viewport: { width: 1440, height: 810 }, deviceScaleFactor: 4 / 3 }); await ctx.addInitScript(CURSOR);
  const page = await ctx.newPage(); const DL = []; page.on('console', m => DL.push(m.text())); page.on('pageerror', e => DL.push('PAGEERR ' + e));
  const cast = caster(ctx, 'dash'); const { hold, beat } = await pageKit(ctx, page, cast, 'dash');
  await page.goto(base + '/capex/index.html?db=../erp/CivilWorksERP.db&client=' + (process.env.DASH_CLIENT || '17'), { waitUntil: 'domcontentloaded', timeout: 60000 });   // §LOGIN-CLIENT (bim-ootb #4091): the Civil Works login's client
  for (let i = 0; i < 120 && !DL.some(l => /§DASH_RENDER/.test(l)); i++) await page.waitForTimeout(500);
  if (process.env.DASH_THEME) { await page.selectOption('#fTheme', process.env.DASH_THEME).catch(() => {}); await hold(1500); }   // default Classic: the UAT film's layout (tiles + the chart row)
  await cast.on(page); await hold(1500); beat('dash_top');
  say('§CW3_FACT ' + (DL.filter(l => /§DASH_SCOPE|§DASH_SOURCE sqlite|§DASH_PA |§DASH_TILE .*tile=(approved_budget|total_projects) /.test(l)).slice(-8).join(' || ')).slice(0, 1400));
  await page.mouse.move(900, 400, { steps: 20 }); await hold(2500);
  for (let k = 0; k < 8; k++) { await page.mouse.wheel(0, 240); await hold(1600); }
  beat('dash_bottom'); await hold(1500);
  await page.evaluate(() => window.scrollTo({ top: 0, behavior: 'smooth' })); await hold(2000); beat('dash_end');
  say('§CW3_FACT dash_pageerrors=' + DL.filter(l => /^PAGEERR/.test(l)).length);
  await cast.stop(); await ctx.close();
}

async function legViewer(base) {
  if (!MODEL || !fs.existsSync(MODEL)) { say('§CW3_FACT viewer INCONCLUSIVE MODEL_DB_PATH not set'); return; }
  if (!CHROME) { say('§CW3_FACT viewer INCONCLUSIVE no GPU-capable chrome found'); return; }
  const browser = await chromium.launch({ executablePath: CHROME, headless: true, args: ['--no-sandbox', '--use-angle=gl-egl', '--ignore-gpu-blocklist', '--enable-gpu-rasterization', '--autoplay-policy=no-user-gesture-required'],
    env: Object.assign({}, process.env, { __EGL_VENDOR_LIBRARY_FILENAMES: '/usr/share/glvnd/egl_vendor.d/10_nvidia.json' }) });
  const ctx = await browser.newContext({ viewport: { width: 1440, height: 810 }, deviceScaleFactor: 4 / 3 }); await ctx.addInitScript(CURSOR);
  const page = await ctx.newPage(); const VL = []; page.on('console', m => VL.push(m.text())); page.on('pageerror', e => VL.push('PAGEERR ' + e));
  const cast = caster(ctx, 'viewer'); const K = await pageKit(ctx, page, cast, 'viewer'); const { hold, beat, hclick } = K;
  try { await viewerBody(); } finally { await cast.stop().catch(e => say('§CW3_ERR viewer stitch ' + e.message)); await browser.close().catch(() => {}); }   // never hold the GPU lock past a failure
  async function viewerBody() {
  const t0 = Date.now();
  await page.goto(base + '/viewer/viewer.html?db=buildings/CivilWorksFilm.db&bld=CivilWorks', { waitUntil: 'domcontentloaded', timeout: 180000 });
  const gl = await page.evaluate(() => { const g = document.createElement('canvas').getContext('webgl2'); const d = g && g.getExtension('WEBGL_debug_renderer_info'); return d ? g.getParameter(d.UNMASKED_RENDERER_WEBGL) : 'none'; });
  say('§CW3_FACT viewer_gl="' + gl + '"');
  for (let i = 0; i < 360 && !VL.some(l => /§MERGE_CONTRACT .*verdict=COMPLETE/.test(l)); i++) await page.waitForTimeout(2000);
  say('§CW3_FACT viewer_load_ms=' + (Date.now() - t0) + ' ' + ((VL.find(l => /§MERGE_CONTRACT/.test(l)) || '').slice(0, 200)));
  await hold(4000);
  // the Time Machine opens by itself on this model (§TIME_MACHINE ON at load, probe 2026-12-18): a 't' here would CLOSE it — only open it if it is off
  if (!(await page.evaluate(() => !!(window.APP && window.APP._tmOn)))) { await page.evaluate(() => window.toggleTimeMachine && window.toggleTimeMachine()); await hold(6000); }
  for (let i = 0; i < 60 && !(await page.evaluate(() => { const e = document.getElementById('tm-gantt'); return !!e && e.getBoundingClientRect().width > 0; })); i++) await page.waitForTimeout(500);
  say('§CW3_FACT tm ' + (VL.filter(l => /§TIME_MACHINE ON/.test(l)).slice(-1).join('')).slice(0, 200));
  await cast.on(page); await hold(1800); beat('tm_open');
  await page.mouse.move(700, 300, { steps: 20 }); await hold(1200);
  beat('rewind'); await hclick('#tm-start-btn'); await hold(1800);
  beat('gantt'); await hclick('#tm-gantt'); await hold(2600);
  say('§CW3_FACT gantt_open=' + await page.evaluate(() => { const b = document.getElementById('tm-gantt-box'); return !!b && b.classList.contains('open'); }));
  beat('resources'); await hclick('#tm-dash'); await hold(2600);
  say('§CW3_FACT resources_open=' + await page.evaluate(() => { const b = document.getElementById('tm-dash-col'); return !!b && b.classList.contains('open'); }));
  // the build-up: the user drags the timeline slider from day 0 to the last day (play runs ~0.15 day/s here: 163 days would be 18 min of film)
  beat('scrub'); { const sb = await page.locator('#tm-slider').boundingBox(); const y = sb.y + sb.height / 2;
    await page.mouse.move(sb.x + 2, y, { steps: 18 }); await hold(300); await page.mouse.down();
    for (let k = 1; k <= 120; k++) { await page.mouse.move(sb.x + 2 + (sb.width - 4) * k / 120, y); await page.waitForTimeout(95); }
    await page.mouse.up(); }
  await hold(2500); beat('scrub_end');
  say('§CW3_FACT tm_day="' + (await page.$eval('#tm-big-counter', e => e.innerText.replace(/\s+/g, ' ')).catch(() => '')) + '" status="' + (await page.$eval('#tm-status', e => e.innerText).catch(() => '')) + '"');
  beat('open_4d5d'); await page.mouse.move(720, 300, { steps: 16 }); await page.evaluate(() => document.activeElement && document.activeElement.blur && document.activeElement.blur()); await hold(300);   // the slider kept focus: a key would move it
  const [np] = await Promise.all([ctx.waitForEvent('page', { timeout: 30000 }), page.keyboard.press('4')]);
  const NL = []; np.on('console', m => NL.push(m.text())); np.on('pageerror', e => NL.push('PAGEERR ' + e));
  await np.waitForLoadState('domcontentloaded'); await np.bringToFront(); await cast.on(np);
  for (let i = 0; i < 90 && !NL.some(l => /§BOQ|§4D|§5D|§CHART/i.test(l)); i++) await np.waitForTimeout(1000);
  await np.waitForTimeout(6000); beat('charts');
  say('§CW3_FACT charts_title="' + await np.title() + '" lines=' + NL.filter(l => /^§/.test(l)).length);
  await np.mouse.move(900, 450, { steps: 20 }); for (let k = 0; k < 7; k++) { await np.mouse.wheel(0, 380); await np.waitForTimeout(1600); }
  beat('viewer_end'); await np.waitForTimeout(1200);
  say('§CW3_FACT viewer_pageerrors=' + VL.filter(l => /^PAGEERR/.test(l)).length + ' charts_pageerrors=' + NL.filter(l => /^PAGEERR/.test(l)).length);
  }
}

// civil leg (owner 2026-12-18: "the CW reports dedicated for CW only ... 'Civil Works Dedicated Layers'"): the civil-only rows of the viewer's Inspect drawer
//   (panels.js civilOnly: Road standards j + its Speed zones, Earthworks u = Cut & Fill, Road report r) + the Section tool's civil Long / Cross modes + Night n
async function legCivil(base) {
  if (!MODEL || !fs.existsSync(MODEL)) { say('§CW3_FACT civil INCONCLUSIVE MODEL_DB_PATH not set'); return; }
  const browser = await chromium.launch({ executablePath: CHROME, headless: true, args: ['--no-sandbox', '--use-angle=gl-egl', '--ignore-gpu-blocklist', '--enable-gpu-rasterization'],
    env: Object.assign({}, process.env, { __EGL_VENDOR_LIBRARY_FILENAMES: '/usr/share/glvnd/egl_vendor.d/10_nvidia.json' }) });
  const ctx = await browser.newContext({ viewport: { width: 1440, height: 810 }, deviceScaleFactor: 4 / 3 }); await ctx.addInitScript(CURSOR);
  const page = await ctx.newPage(); const VL = []; page.on('console', m => VL.push(m.text())); page.on('pageerror', e => VL.push('PAGEERR ' + e));
  const cast = caster(ctx, 'civil'); const K = await pageKit(ctx, page, cast, 'civil'); const { hold, beat, hclick } = K;
  const key = async (k) => { await page.evaluate(() => document.activeElement && document.activeElement.blur && document.activeElement.blur()); await page.keyboard.press(k); };
  const seen = re => VL.filter(l => re.test(l)).slice(-1)[0] || '';
  try {
    await page.goto(base + '/viewer/viewer.html?db=buildings/CivilWorksFilm.db&bld=CivilWorks', { waitUntil: 'domcontentloaded', timeout: 180000 });
    for (let i = 0; i < 360 && !VL.some(l => /§MERGE_CONTRACT .*verdict=COMPLETE/.test(l)); i++) await page.waitForTimeout(2000);
    await hold(4000);
    if (await page.evaluate(() => !!(window.APP && window.APP._tmOn))) { await page.evaluate(() => window.toggleTimeMachine()); await hold(2500); }   // the TM opens itself on this model
    await cast.on(page); await hold(1500); beat('civil_start');
    beat('roadstd'); await page.mouse.move(720, 380, { steps: 16 }); await key('j'); await hold(3000);
    say('§CW3_FACT roadstd ' + seen(/§SIGN_CHECK|§ROAD_STD|§RS_/).slice(0, 220));
    if (await page.$('.sz-toggle')) { beat('speedzones'); await hclick('.sz-toggle'); await hold(4500); say('§CW3_FACT speed ' + seen(/§SPEED_ZONES_PANEL|§SPEED_ZONES /).slice(0, 220)); }
    await key('j'); await hold(800);
    beat('cutfill'); await key('u'); await hold(1500); if (await page.$('#ew-cutfill-cb')) { await hclick('#ew-cutfill-cb'); }
    for (let i = 0; i < 40 && !/§EW_CUTFILL|§CUTFILL/.test(seen(/§EW_CUTFILL|§CUTFILL/)); i++) await page.waitForTimeout(500);
    await hold(4500); say('§CW3_FACT cutfill ' + seen(/§EW_CUTFILL|§CUTFILL/).slice(0, 240) + ' panel="' + (await page.$eval('#ew-cutfill-out', e => e.innerText.replace(/\s+/g, ' ')).catch(() => '')).slice(0, 200) + '"');
    if (await page.$('#ew-cutfill-cb')) await hclick('#ew-cutfill-cb');
    await key('u'); await hold(800);
    beat('cross'); await key('x'); await hold(1500);
    if (await page.$('#sec-axis-cross')) { await hclick('#sec-axis-cross'); await hold(2000);
      const sb = await page.locator('#section-slider').boundingBox().catch(() => null);
      if (sb) { const y = sb.y + sb.height / 2; await page.mouse.move(sb.x + sb.width * 0.2, y, { steps: 12 }); await page.mouse.down();
        for (let k = 0; k <= 60; k++) { await page.mouse.move(sb.x + sb.width * (0.2 + 0.5 * k / 60), y); await page.waitForTimeout(90); } await page.mouse.up(); }
      await hold(2500); say('§CW3_FACT cross ' + seen(/§CROSS|§SECTION_CIVIL/).slice(0, 220)); }
    if (await page.$('#sec-axis-long')) { beat('long'); await hclick('#sec-axis-long'); await hold(4000); say('§CW3_FACT long ' + seen(/§LONG|§SECTION_CIVIL/).slice(0, 220)); }
    await key('x'); await hold(800);
    beat('roadreport'); await key('r'); await hold(3500);
    say('§CW3_FACT roadreport ' + seen(/§ROAD_REPORT/).slice(0, 220));
    await page.evaluate(() => { const p = document.getElementById('road-report-panel'); const sc = p && (Array.from(p.querySelectorAll('*')).find(e => e.scrollHeight > e.clientHeight + 40) || p); if (sc) sc.scrollTo({ top: 600, behavior: 'smooth' }); }); await hold(3500);
    await key('r'); await hold(800);
    beat('night'); await key('n'); await hold(6000); say('§CW3_FACT night ' + seen(/§NIGHT|§CIVIL_LAMP/).slice(0, 200));
    beat('civil_end'); await hold(600);
    say('§CW3_FACT civil_pageerrors=' + VL.filter(l => /^PAGEERR/.test(l)).length);
  } finally { await cast.stop().catch(e => say('§CW3_ERR civil stitch ' + e.message)); await browser.close().catch(() => {}); }
}

(async () => {
  await new Promise(r => server.listen(0, r)); const base = 'http://127.0.0.1:' + server.address().port;
  say('§CW3 rec_v3 legs=' + LEGS.join(',') + ' repo=' + REPO + ' out=' + OUT);
  try {
    if (LEGS.includes('erp') || LEGS.includes('dash')) {
      const browser = await chromium.launch({ args: ['--no-sandbox', '--disable-gpu'] });
      if (LEGS.includes('erp')) await legErp(browser, base).catch(e => say('§CW3_ERR erp ' + String(e.stack || e).slice(0, 600)));   // legErp stitches in its finally
      if (LEGS.includes('dash')) await legDash(browser, base).catch(e => say('§CW3_ERR dash ' + String(e.stack || e).slice(0, 600)));
      await browser.close();
    }
    if (LEGS.includes('viewer')) await legViewer(base).catch(e => say('§CW3_ERR viewer ' + String(e.stack || e).slice(0, 600)));
    if (LEGS.includes('civil')) await legCivil(base).catch(e => say('§CW3_ERR civil ' + String(e.stack || e).slice(0, 600)));
  } finally { server.close(); say('§CW3 done'); }
})();
