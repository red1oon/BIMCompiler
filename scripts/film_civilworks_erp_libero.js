// ⚠ DO NOT REMOVE — Scope guard
// Scope: the recorder of the film "How a Civil Works project is integrated to ERP and Libero" — spec prompts/FILM_CIVILWORKS_ERP_LIBERO.md §3 (beats), §0 (film rules).
//   DRY=1 (default): headless, NO screencast, NO video. Drives the ERP beats in a real browser on the film DB and prints every §ERP_FILM_FACT the beat needs.
//   A beat whose fact is absent prints INCONCLUSIVE and is not voiced. Never a PASS when nothing was judged.
//   DRY=0: the ONE cursor-led take (frames → <out>/frames). Run ONLY on the owner's explicit go and never beside a live tab (GPU rule).
// Beats here: c0 b1 b2 b3 (ERP: login → projects → BOQ) · b7 (Request per order) · b8 (Libero window readout). Viewer beats b4/b5/b6 are measured by bim-ootb witnesses
//   (witness_civil_find_erp_push PASS 2026-12-18, witness_ew_volume_surfaces 11/0); their facts are re-read in the viewer leg (VIEWER=1, ~15 min headless).
// §-log first — READ <out>/film_cw.log before any conclusion. Exit code is not evidence.
// Run:  FILM_DB=~/Projects/SYSNOVA/CivilWorksERP.db [ERP_REPO=<worktree>] node scripts/film_civilworks_erp_libero.js <outDir>
// Names: "Civil Works" only — never the project's old name or an agency name in this file or its output.
'use strict';
const { chromium } = require(require('os').homedir() + '/bim-ootb/tests/node_modules/playwright');
const http = require('http'), fs = require('fs'), path = require('path');

const HOME = require('os').homedir();
const REPO = process.env.ERP_REPO || path.join(HOME, 'bim-ootb');
const FILM_DB = process.env.FILM_DB || path.join(HOME, 'Projects/SYSNOVA/CivilWorksERP.db');
const DRY = process.env.DRY !== '0';
const MODEL_DB = process.env.MODEL_DB || '';   // the owner's private Civil Works model db (outside the repos), served as /viewer/buildings/CivilWorks.db for the viewer leg
const VIEWER = process.env.VIEWER === '1';
const STILLS = process.env.STILLS ? path.resolve(process.env.STILLS) : null;   // STILLS=<dir>: a 1920x1080 still of the REAL page at each beat (the film's cards are built from them, PLAYBOOK C)
if (STILLS) fs.mkdirSync(STILLS, { recursive: true });
const OUT = path.resolve(process.argv[2] || path.join(process.env.TMPDIR || '/tmp', 'film_cw_out')); fs.mkdirSync(OUT, { recursive: true });
const FR = path.join(OUT, 'frames'); if (!DRY) fs.mkdirSync(FR, { recursive: true });
const LOG = [], PAGELOG = [];
const say = (s) => { LOG.push(s); console.log(s); };
let judged = 0, inconclusive = 0;
const FACT = (beat, s) => { judged++; say('§ERP_FILM_FACT ' + beat + ' ' + String(s).replace(/\s+/g, ' ').slice(0, 400)); };
const NO = (beat, why) => { inconclusive++; say('§ERP_FILM_FACT ' + beat + ' INCONCLUSIVE ' + why); };

const MIME = { '.html': 'text/html', '.js': 'text/javascript', '.mjs': 'text/javascript', '.json': 'application/json', '.db': 'application/octet-stream',
  '.png': 'image/png', '.css': 'text/css', '.wasm': 'application/wasm', '.svg': 'image/svg+xml', '.sql': 'text/plain' };
const server = http.createServer((req, res) => {
  let p = decodeURIComponent(req.url.split('?')[0]);
  // the film DB stands in for the seed: /erp/CivilWorksERP.db → the owner's private film DB (outside the repos)
  const fp = p === '/erp/CivilWorksERP.db' ? FILM_DB : p === '/viewer/buildings/CivilWorks.db' ? MODEL_DB : path.join(REPO, p);
  fs.stat(fp, (e, st) => {
    if (e || st.isDirectory()) { res.writeHead(404); res.end('404 ' + p); return; }
    res.writeHead(200, { 'Content-Type': MIME[path.extname(p)] || 'application/octet-stream', 'Content-Length': st.size }); fs.createReadStream(fp).pipe(res);
  });
});

// visible cursor + click ripple (headless has no pointer of its own) — same as scripts/film_erp_*.js
const CURSOR = `(() => { const go = () => { if (document.getElementById('__fc')) return;
  const c = document.createElement('div'); c.id = '__fc';
  c.style.cssText = 'position:fixed;left:0;top:0;width:22px;height:22px;margin:-3px 0 0 -3px;z-index:2147483647;pointer-events:none;' +
    'background:url("data:image/svg+xml;utf8,<svg xmlns=%22http://www.w3.org/2000/svg%22 width=%2222%22 height=%2222%22><path d=%22M3 2 L3 18 L7.5 14 L10.5 20.5 L13 19.4 L10.1 13 L16 13 Z%22 fill=%22white%22 stroke=%22black%22 stroke-width=%221.5%22/></svg>")';
  document.documentElement.appendChild(c);
  addEventListener('mousemove', (e) => { c.style.left = e.clientX + 'px'; c.style.top = e.clientY + 'px'; }, true); };
  if (document.documentElement) go(); else addEventListener('DOMContentLoaded', go); })();`;

(async () => {
  if (!fs.existsSync(FILM_DB)) { say('§ERP_FILM_DRY INCONCLUSIVE film db missing: ' + FILM_DB); process.exit(2); }
  await new Promise(r => server.listen(0, r));
  const base = 'http://127.0.0.1:' + server.address().port;
  const browser = await chromium.launch({ args: ['--no-sandbox', '--disable-gpu'] });
  const ctx = await browser.newContext({ viewport: { width: 1440, height: 810 }, deviceScaleFactor: STILLS ? 4 / 3 : 1 });
  const shot = async (p, name) => { if (!STILLS) return; const f = path.join(STILLS, name + '.png'); await p.screenshot({ path: f }).catch(e => say('§ERP_FILM_STILL_ERR ' + name + ' ' + e.message)); say('§ERP_FILM_STILL ' + name + ' ' + f); };
  await ctx.addInitScript(CURSOR);
  const page = await ctx.newPage();
  page.on('console', m => PAGELOG.push(m.text())); page.on('pageerror', e => PAGELOG.push('PAGEERR ' + e));
  page.on('dialog', async d => { PAGELOG.push('DIALOG ' + d.message()); await d.accept().catch(() => {}); });
  const hold = (ms) => page.waitForTimeout(DRY ? Math.min(ms, 120) : ms);
  const q = (sql) => page.evaluate(s => { try { const r = window.__idmpDb.exec(s); return r.length ? r[0].values : []; } catch (e) { return 'ERR ' + e.message; } }, sql);

  // cursor-led click: glide, then press (DRY: same path, short holds)
  async function hclick(sel) {
    const loc = page.locator(sel).first(); await loc.scrollIntoViewIfNeeded().catch(() => {});
    const b = await loc.boundingBox(); if (!b) throw new Error('no box for ' + sel);
    await page.mouse.move(b.x + b.width / 2, b.y + b.height / 2, { steps: DRY ? 3 : 22 }); await hold(160);
    await page.mouse.down(); await hold(60); await page.mouse.up(); await hold(280);
  }
  async function openMenu(leaf) {   // open each closed folder on the way, then the leaf (by visible name)
    const chain = await page.evaluate(ln => {
      const l = Array.from(document.querySelectorAll('#idmp-tree .idmp-row.leaf')).find(r => r.querySelector('.nm').textContent.trim() === ln);
      const out = []; let n = l && l.parentElement;
      while (n && n.id !== 'idmp-tree') { if (n.classList.contains('idmp-node') && n !== l.parentElement) out.unshift(n.querySelector(':scope > .idmp-row .nm').textContent.trim()); n = n.parentElement; }
      return l ? out : null;
    }, leaf);
    if (!chain) throw new Error('menu leaf not found: ' + leaf);
    for (const name of chain) {
      const open = await page.evaluate(nm => { const r = Array.from(document.querySelectorAll('#idmp-tree .idmp-row:not(.leaf)')).find(x => x.querySelector('.nm').textContent.trim() === nm); return r && r.parentElement.classList.contains('open'); }, name);
      if (!open) await hclick('#idmp-tree .idmp-row:not(.leaf):has(> .nm:text-is("' + name + '"))');
    }
    await hclick('#idmp-tree .idmp-row.leaf:has(.nm:text-is("' + leaf + '"))');
    return chain.concat(leaf).join(' > ');
  }

  try {
    // ── b1 LOGIN: the tenant list, then Civil Works ──
    await page.goto(base + '/erp/idempiere.html?seed=CivilWorksERP.db', { waitUntil: 'networkidle' });
    await page.waitForFunction(() => !!window.__idmpDb && !!window.ErpI18n, null, { timeout: 60000 });
    await page.waitForFunction(() => document.querySelector('#idmp-login-clients') && document.querySelector('#idmp-login-clients').children.length > 0, null, { timeout: 30000 });
    const tenants = await page.$$eval('#idmp-login-clients .idmp-login-user .nm', e => e.map(x => x.textContent.trim()));
    const cwIdx = tenants.indexOf('Civil Works');
    if (tenants.length >= 2 && cwIdx >= 0) FACT('b1', 'tenants_listed=' + tenants.length + ' list=' + tenants.join(' | ') + ' civil_works_listed=true');
    else NO('b1', 'tenants=' + JSON.stringify(tenants));
    await shot(page, 'b1_login_tenants');
    await hclick("#idmp-login-clients .idmp-login-user:has(.nm:text-is('Civil Works'))"); await page.waitForSelector('#idmp-login-step1:visible'); await hold(400);
    const users = await page.$$eval('#idmp-login-users .idmp-login-user .nm', e => e.map(x => x.textContent.trim()));
    say('§ERP_FILM_BEAT b1 users=' + users.join('|'));
    await hclick("#idmp-login-users .idmp-login-user:has(.nm:text-is('" + (users.includes('cwadmin') ? 'cwadmin' : users[0]) + "'))"); await page.waitForSelector('#idmp-login-step2:visible'); await hold(400);
    await hclick('#idmp-login-ok');
    await page.waitForFunction(() => document.querySelector('#idmp-tree') && document.querySelector('#idmp-tree').children.length > 0, null, { timeout: 30000 });
    FACT('b1', 'logged_in_client=' + JSON.stringify(await q("SELECT AD_Client_ID, Name FROM AD_Client WHERE Name='Civil Works'")));

    // ── b2 / b3 PROJECT window: list, then the BOQ by phase ──
    FACT('b2', 'menu_path=' + await openMenu('Project'));
    await page.waitForSelector('#idmp-toolbar [data-tb="new"]', { timeout: 30000 }); await hold(900);
    await page.waitForFunction(() => document.querySelectorAll('.idmp-grid tbody tr').length > 0, null, { timeout: 20000 }).catch(() => {});   // the grid fills after the window paints
    say('§ERP_FILM_BEAT b2 grid_tr=' + await page.$$eval('.idmp-grid tbody tr', e => e.length) + ' with_record_attr=' + await page.$$eval('.idmp-grid tbody tr[data-ad-record]', e => e.length) + ' status="' + (await page.$eval('#idmp-status', e => e.innerText).catch(() => '')) + '"');
    const st = await page.$eval('#idmp-status', e => e.innerText).catch(() => '');
    const cwRow = await q("SELECT C_Project_ID, Value, PlannedAmt FROM C_Project WHERE Value='Civil Works BOQ'");
    // the window is tenant-scoped: it opens on the tenant's own project(s) (form view when there is one). Hospital and the injected projects are other tenants' — the dashboard (b9) is where they sit together.
    const perClient = await q("SELECT AD_Client_ID, COUNT(*) FROM C_Project GROUP BY 1 ORDER BY 1");
    const m = /Record (\d+) of (\d+)/.exec(st);
    if (m && Array.isArray(cwRow) && cwRow.length) FACT('b2', 'window_shows=' + m[2] + ' project(s) in this tenant (status "' + st + '") db_projects_by_client=' + JSON.stringify(perClient) + ' civil_project_id=' + cwRow[0][0] + ' NARRATION: do NOT say it sits with the others here; that is the dashboard beat');
    else NO('b2', 'status="' + st + '" civil=' + JSON.stringify(cwRow));
    const rows = m ? [String(cwRow[0] && cwRow[0][0])] : [];

    const pid = Array.isArray(cwRow) && cwRow[0] ? cwRow[0][0] : null;
    if (pid != null) {
      const ph = await q("SELECT Name FROM C_ProjectPhase WHERE C_Project_ID=" + pid + " ORDER BY SeqNo");
      const ln = await q("SELECT m.Value, l.plannedqty FROM C_ProjectLine l JOIN M_Product m ON m.M_Product_ID=l.m_product_id WHERE l.c_project_id=" + pid + " ORDER BY l.line");
      const L = Object.fromEntries((Array.isArray(ln) ? ln : []).map(r => [r[0], r[1]]));
      if (Array.isArray(ph) && ph.length && L['CW-GT-01'] != null && L['CW-EW-01'] != null)
        FACT('b3', 'phases=' + ph.length + ' (' + ph.map(r => r[0]).join(',') + ') lines=' + ln.length + ' CW-GT-01 qty=' + L['CW-GT-01'] + ' CW-EW-01 qty=' + L['CW-EW-01']);
      else NO('b3', 'no phases/lines for project ' + pid);
      // open the record on screen (cursor-led): the form shows the project header the audience sees
      if (await page.locator('.idmp-grid tbody tr[data-ad-record="' + pid + '"]').count()) { await hclick('.idmp-grid tbody tr[data-ad-record="' + pid + '"]'); await hold(700); }   // one project → the window is already on its form
      FACT('b3', 'ui_status="' + (await page.$eval('#idmp-status', e => e.innerText).catch(() => 'no status')) + '" form_fields_visible=' + (await page.$$eval('#idmp-inline-mount input, #idmp-inline-mount select', e => e.length)));
      await shot(page, 'b3_project_window');
      // b4: the link the "BIM Model" field carries (the viewer leg opens it)
      const lk = await q("SELECT BIM_ViewerURL FROM C_Project WHERE C_Project_ID=" + pid);
      if (Array.isArray(lk) && lk[0] && lk[0][0]) FACT('b4', 'bim_link=' + lk[0][0] + ' model_db=' + new URL(lk[0][0]).searchParams.get('db') + ' (viewer leg reads elements/load ms)'); else NO('b4', 'no BIM_ViewerURL');
      // b7: the Request per order (JOB = REQUEST RULE) — what exists; the take creates it live
      const rq = await q("SELECT COUNT(*) FROM R_Request WHERE C_Project_ID=" + pid);
      FACT('b7', 'line CW-GT-01 qty=' + L['CW-GT-01'] + ' requests_on_project_before=' + (Array.isArray(rq) ? rq[0][0] : rq) + ' (find piles=7575 → ' + (Number(L['CW-GT-01']) === 7575 ? 'MATCH' : 'DIFF') + ')');
      // b7 LIVE: the Request on the project (JOB = REQUEST RULE; toolbar More → Requests → New = WRequest, idempiere.html §TOOLBAR_REQUESTS).
      //   OFF CAMERA, in memory only: the tenant has NO R_RequestType (Initial Client Setup creates none; R_Request.R_RequestType_ID is mandatory). One is set up as
      //   GardenWorld's own rows copied column for column (status category 'Default' 100, status 'Open' 100, request type 101), named "Site Task" (the type name of the
      //   JOB = REQUEST RULE work, erp/tests/witness_toolbar_requests.js Q4). Announced on the card "set up for this demonstration".
      const rqSetup = await page.evaluate(() => { const db = window.__idmpDb; const one = (s) => { const r = db.exec(s); return r.length ? r[0] : null; };
        const org = one("SELECT AD_Org_ID FROM AD_Org WHERE AD_Client_ID=17 AND IsSummary='N' ORDER BY AD_Org_ID LIMIT 1").values[0][0];
        const copy = (table, key, srcId, over) => { const r = one('SELECT * FROM ' + table + ' WHERE ' + key + '=' + srcId); if (!r) return null; const row = {}; r.columns.forEach((c, i) => { row[c.toLowerCase()] = r.values[0][i]; });
          const nid = (one('SELECT COALESCE(MAX(' + key + '),0)+1 FROM ' + table).values[0][0]); Object.assign(row, { [key.toLowerCase()]: nid, ad_client_id: 17, ad_org_id: 0 }, over || {});
          const uu = Object.keys(row).find(k => /_uu$/.test(k)); if (uu) row[uu] = 'film-cw-' + table.toLowerCase() + '-' + nid;
          const ks = Object.keys(row); db.run('INSERT INTO ' + table + ' (' + ks.join(',') + ') VALUES (' + ks.map(() => '?').join(',') + ')', ks.map(k => row[k])); return nid; };
        if (one("SELECT 1 FROM R_RequestType WHERE AD_Client_ID=17")) return { existed: true };
        const sc = copy('R_StatusCategory', 'R_StatusCategory_ID', 100, {});
        const st = copy('R_Status', 'R_Status_ID', 100, { r_statuscategory_id: sc });
        const rt = copy('R_RequestType', 'R_RequestType_ID', 101, { r_statuscategory_id: sc, name: 'Site Task', isdefault: 'Y' });
        return { org, statuscategory: sc, status: st, requesttype: rt }; });
      say('§ERP_FILM_BEAT b7 offcamera_setup ' + JSON.stringify(rqSetup));
      try {
        await hclick('#idmp-toolbar button[data-tb="showmore"]'); await hold(300);
        await hclick('#idmp-tb-more [data-tb-more="requests"]'); await hold(450);
        await hclick('#idmp-req-pop [data-req="new"]'); await page.waitForSelector('#idmp-inline-mount .cfrow', { timeout: 15000 }); await hold(900);
        const pre = await page.evaluate(() => ['ad_table_id', 'record_id', 'c_project_id'].map(c => { const e = document.querySelector('#idmp-inline-mount [data-col="' + c + '"]'); return c + '=' + (e ? (e.tagName === 'SELECT' ? e.value : e.value) : 'absent'); }));
        const sumSel = '#idmp-inline-mount [data-col="summary"]';
        await hclick(sumSel); await page.fill(sumSel, ''); await page.type(sumSel, 'Geotechnical piles: 7,575 from the model', { delay: DRY ? 0 : 60 }); await hold(300);
        const typeSel = '#idmp-inline-mount select[data-col="r_requesttype_id"]';
        if (await page.locator(typeSel).count()) { await page.selectOption(typeSel, String(rqSetup.requesttype)); await hold(500); }
        const nR = PAGELOG.length; await hclick('#idmp-toolbar [data-tb="save"]');
        for (let i = 0; i < 40 && !PAGELOG.slice(nR).some(l => /§CRUD-PERSIST key=r_request .*op=CRUD_CREATE/.test(l)); i++) await page.waitForTimeout(250);
        await hold(700);
        // a new row lives in the model transaction (negative key) until folded: read through it, as the b8 reads do
        const rq2r = await page.evaluate(x => window.__crud.withModelTrx(f => f(x)), "SELECT COUNT(*) AS n, MAX(Summary) AS s, MAX(R_RequestType_ID) AS t, MAX(SalesRep_ID) AS sr FROM R_Request WHERE C_Project_ID=" + pid);
        const rq2 = [[rq2r[0].n, rq2r[0].s, rq2r[0].t, rq2r[0].sr]];
        const saved = PAGELOG.slice(nR).some(l => /§CRUD-PERSIST key=r_request .*op=CRUD_CREATE/.test(l));
        (saved && Array.isArray(rq2) && rq2[0][0] > 0 ? FACT : NO)('b7', 'request saved=' + saved + ' prefill=' + JSON.stringify(pre) + ' requests_on_project_after=' + JSON.stringify(rq2) + ' ' + PAGELOG.slice(nR).filter(l => /CRUD validate .*REJECT|refused|MODEL-ERR/.test(l)).slice(-1).join('').slice(0, 200));
        await shot(page, 'b7_request_saved');
      } catch (e) { NO('b7', 'request flow: ' + e.message.split('\n')[0].slice(0, 200)); }
    }

    // ── VIEWER LEG (VIEWER=1 + MODEL_DB=...; ~15 min headless): b4 load · b5 reports · b6 Find piles › ERP ──
    if (VIEWER) {
      if (!MODEL_DB || !fs.existsSync(MODEL_DB)) NO('b4', 'MODEL_DB not set or missing — viewer leg skipped');
      else {
        const vp = await ctx.newPage(); const VLOG = [];
        vp.on('console', m => { VLOG.push(m.text()); PAGELOG.push('[viewer] ' + m.text()); }); vp.on('pageerror', e => PAGELOG.push('PAGEERR [viewer] ' + e));
        const seen = re => VLOG.some(l => re.test(l));
        await vp.bringToFront();   // a background tab gets no animation frames: the model streams on them (stalled with 2 s CPU in 25 min, 2026-12-18)
        const t0 = Date.now();
        await vp.goto(base + '/viewer/viewer.html?db=buildings/CivilWorks.db&bld=CivilWorks', { waitUntil: 'domcontentloaded', timeout: 180000 });
        let done = false;
        for (let i = 0; i < 360 && !done; i++) { await vp.waitForTimeout(5000); done = seen(/§MERGE_CONTRACT .*verdict=COMPLETE/); }   // 30 min: one software-GL load measured 891 s (2026-12-18)
        const loadMs = Date.now() - t0;
        if (!done) NO('b4', 'load never reached §MERGE_CONTRACT verdict=COMPLETE in 1800 s');
        else {
          await vp.waitForTimeout(3000);
          const el = await vp.evaluate(() => window.APP.dbQuery('SELECT COUNT(*) FROM elements_meta')[0][0]);
          FACT('b4', 'model elements=' + el + ' load_ms=' + loadMs + ' contract=' + (VLOG.filter(l => /§MERGE_CONTRACT/.test(l)).pop() || '').trim().slice(0, 160));
          // b5: the earthworks volume line on the ground card (ONE formatter, earthworks_volume.js) — the same line the report and the charts page show
          const card = await vp.evaluate(() => { const A = window.APP; const g = typeof A.roadPanelsCardOf === 'function' ? A.roadPanelsCardOf('ground') : null; return g ? JSON.stringify(g).slice(0, 400) : null; });
          const evl = await vp.evaluate(() => { try { const m = window.EarthworksVolume.measure(function (sql, p) { return window.APP.dbQuery(sql, p) || []; }, null); return { line: window.EarthworksVolume.line(m), verdict: m.verdict, E: m.E }; } catch (e) { return { err: String(e) }; } });
          if (evl && evl.line) FACT('b5', 'earthworks_line="' + evl.line + '" verdict=' + evl.verdict + ' (ground card: ' + (card || 'n/a') + ')'); else NO('b5', 'earthworks line ' + JSON.stringify(evl));
          // b6: Find → Discipline lens → GEOTECH: the selection bar's count + cost, then › ERP
          await vp.evaluate(() => window.APP.openFindPanel());
          for (let i = 0; i < 120 && !(await vp.evaluate(() => !!document.getElementById('find-axis-toggle') && !!document.getElementById('find-erp-btn'))); i++) await vp.waitForTimeout(1000);
          await vp.waitForTimeout(1500);
          for (let k = 0; k < 6; k++) {
            const ax = await vp.evaluate(() => { const b = document.getElementById('find-axis-toggle'); return b && b.getAttribute('data-axis'); });
            if (ax === 'disc') break;
            await vp.evaluate(() => { const b = document.getElementById('find-axis-toggle'); if (b) b.dispatchEvent(new PointerEvent('pointerup', { bubbles: true })); });
            await vp.waitForTimeout(800);
          }
          const cats = await vp.evaluate(() => Array.from(document.querySelectorAll('[data-find-parent]')).map(r => ({ v: r.getAttribute('data-find-parent'), n: parseInt((r.lastChild.textContent.match(/\((\d+)\)/) || [0, 0])[1], 10) })));
          const gt = cats.find(c => c.v === 'GEOTECH');
          if (!gt) NO('b6', 'no GEOTECH category in Find: ' + JSON.stringify(cats));
          else {
            // spec b6 "Geotech → piles": expand the discipline (its arrow), then tap the piles TYPE row under it (nf_isolate_drill.js _treeNode: arrow = expand, label = select)
            await vp.evaluate(() => { const r = document.querySelector('[data-find-parent="GEOTECH"]'); r.children[0].dispatchEvent(new PointerEvent('pointerup', { bubbles: true })); });
            await vp.waitForTimeout(3000);
            const kids = await vp.evaluate(() => { const r = document.querySelector('[data-find-parent="GEOTECH"]'); const box = r.nextElementSibling; return box ? Array.from(box.querySelectorAll(':scope > .find-tree-row')).map(k => k.children[1].textContent.trim() + ' ' + k.children[2].textContent.trim()) : []; });
            say('§ERP_FILM_BEAT b6 GEOTECH children=' + JSON.stringify(kids).slice(0, 400));
            // §KIND_PROPERTY (bim-ootb prompts/BIM_PROJECT_FINANCE_LANE.md): the type row's arrow lists the KINDS from the data; tap the piles kind row
            await vp.evaluate(() => { const r = document.querySelector('[data-find-parent="GEOTECH"]'); const t = r.nextElementSibling && r.nextElementSibling.querySelector(':scope > .find-tree-row');
              if (t) t.children[0].dispatchEvent(new PointerEvent('pointerup', { bubbles: true })); });
            for (let i = 0; i < 30 && !seen(/§FIND_KIND (col=|none)/); i++) await vp.waitForTimeout(1000);
            say('§ERP_FILM_BEAT b6 ' + ((VLOG.find(l => /§FIND_KIND (col=|none)/.test(l)) || '§FIND_KIND (no line: viewer without §KIND_PROPERTY)').trim().slice(0, 300)));
            await vp.waitForTimeout(2500);   // on camera: the four kinds stay on screen before the tap
            const tapped = await vp.evaluate(() => { const k = document.querySelector('[data-find-kind="PILE EMBANKMENT"]');
              if (!k) return null; k.children[1].dispatchEvent(new PointerEvent('pointerup', { bubbles: true })); return k.children[1].textContent.trim() + ' ' + k.children[2].textContent.trim(); });
            if (!tapped) {   // a viewer without §KIND_PROPERTY: the only type row is "Building Element Proxy (9145)" (measured 2026-12-18). Select the discipline (a real Find tap).
              say('§ERP_FILM_BEAT b6 no piles kind row under GEOTECH: selecting the Geotechnical discipline instead (the 7,575 is then NOT on a Find screen)');
              await vp.evaluate(() => { const r = document.querySelector('[data-find-parent="GEOTECH"]'); r.children[1].dispatchEvent(new PointerEvent('pointerup', { bubbles: true })); });
            } else say('§ERP_FILM_BEAT b6 tapped=' + tapped);
            await vp.waitForTimeout(4000);
            const bar = await vp.evaluate(() => ({ t: (document.getElementById('find-selected-text') || {}).textContent, c: (document.getElementById('find-selected-cost') || {}).textContent }));
            FACT('b6', 'find GEOTECH discipline=' + gt.n + ' selected=' + (tapped || 'GEOTECH (no piles row)') + ' bar_text="' + bar.t + '" bar_cost="' + bar.c + '" (GEOTECH has no civil rate: the push line reads rate not set)');
            await shot(vp, 'b6_find_piles_bar');
            await vp.evaluate(() => { const b = document.getElementById('find-erp-btn'); if (b) b.click(); });
            for (let i = 0; i < 400 && !seen(/§PROJ_PUSH_LINK|§PROJ_PUSH_DEFER|§PROJ_PUSH_DBERR|§PROJ_PUSH_ERR/); i++) await vp.waitForTimeout(1000);
            const pl = VLOG.filter(l => /§PROJ_PUSH_LINK|§PROJ_PUSH /.test(l)).map(l => l.trim().slice(0, 220)).join(' || ');
            pl ? FACT('b6', '› ERP ' + pl) : NO('b6', '› ERP produced no §PROJ_PUSH line');
            await vp.waitForTimeout(1500); await shot(vp, 'b6_pushed');
          }
        }
        await vp.close(); await page.bringToFront();
      }
    } else NO('b4', 'viewer leg not run (VIEWER=1 MODEL_DB=<private model db>); b4/b5/b6 model facts re-read there');

    // ── b8 LIBERO: the window opens in the Civil Works tenant; its packages are read from the db ──
    const pk = await q("SELECT p.Value, (SELECT COUNT(*) FROM pp_product_bomline bl WHERE bl.pp_product_bom_id=pl.pp_product_bom_id), (SELECT COUNT(*) FROM ad_wf_node n WHERE n.ad_workflow_id=pl.ad_workflow_id) FROM pp_product_planning pl JOIN m_product p ON p.m_product_id=pl.m_product_id WHERE pl.ad_client_id=17 ORDER BY p.Value");
    if (Array.isArray(pk) && pk.length === 3) FACT('b8', 'packages=' + pk.map(r => r[0] + ' bomlines=' + r[1] + ' nodes=' + r[2]).join(' | '));
    else NO('b8', 'packages=' + JSON.stringify(pk));
    // b8 LIVE: the Libero plugin is installed + started (System, off camera, as scripts film_mfg_intro.js B1), then the Civil Works user opens
    //   Manufacturing Order (menu 53055 → window 53009, the lazy trigger), types a package order for PKG-EW, saves, completes. Facts from the in-browser db.
    const last = (n, re) => PAGELOG.slice(n).filter(l => re.test(l)).pop() || '';
    const tip = (x) => page.evaluate(v => window.__crud.withModelTrx(f => f(v)), x);
    const toLogin = async () => { await page.evaluate(() => window.PluginRelease && window.PluginRelease.close()); await page.click('#idmp-switch-btn'); await page.waitForSelector('#idmp-login-clients .idmp-login-user', { timeout: 15000 }); await page.waitForTimeout(600); };
    const loginAs = async (client, user, cursor) => { const c = cursor ? hclick : (sel) => page.click(sel);
      await c("#idmp-login-clients .idmp-login-user:has(.nm:text-is('" + client + "'))"); await page.waitForSelector('#idmp-login-step1:visible');
      await c("#idmp-login-users .idmp-login-user:has(.nm:text-is('" + user + "'))"); await page.waitForSelector('#idmp-login-step2:visible'); await c('#idmp-login-ok');
      await page.waitForFunction(() => document.querySelector('#idmp-tree') && document.querySelector('#idmp-tree').children.length > 0, null, { timeout: 30000 }); };
    await toLogin(); await loginAs('System', 'System', false);
    await page.evaluate(() => window.PluginRelease.open()); await page.waitForSelector('#pr-osgi table.oc-t', { timeout: 10000 });
    await page.click('#pr-osgi [data-oc-installtoggle]'); await page.waitForSelector('#pr-osgi [data-oc-url]');
    const nI = PAGELOG.length; await page.fill('#pr-osgi [data-oc-url]', 'plugins/libero_manufacturing.mjs'); await page.click('#pr-osgi [data-oc-doinstall]');
    for (let i = 0; i < 60 && !last(nI, /§PLUGIN-START/); i++) await page.waitForTimeout(250);
    say('§ERP_FILM_BEAT b8 offcamera_install ' + (last(nI, /§PLUGIN-START|§PLUGIN-INSTALL/) || 'no §PLUGIN-START line').slice(0, 200));
    await toLogin(); await loginAs('Civil Works', 'cwadmin', true);
    const n3 = PAGELOG.length;
    const inTree = await page.evaluate(() => !!document.querySelector('#idmp-tree .idmp-row.leaf[data-menu-id="53055"]'));
    if (!inTree) NO('b8', 'Manufacturing Order (menu 53055) not in the Civil Works menu after the plugin start: ' + last(nI, /§PLUGIN/).slice(0, 200));
    else {
      const chain = await page.evaluate(id => { const leaf = document.querySelector('#idmp-tree .idmp-row.leaf[data-menu-id="' + id + '"]'); const out = []; let n = leaf.parentElement.parentElement;
        while (n && n.id !== 'idmp-tree') { if (n.classList.contains('idmp-node')) out.unshift(n.querySelector(':scope > .idmp-row').getAttribute('data-menu-id')); n = n.parentElement; } return out; }, 53055);
      for (const id of chain) { const open = await page.evaluate(i => { const r = document.querySelector('#idmp-tree .idmp-row[data-menu-id="' + i + '"]'); return r && r.parentElement.classList.contains('open'); }, id); if (!open) await hclick('#idmp-tree .idmp-row[data-menu-id="' + id + '"]'); }
      await page.locator('#idmp-tree .idmp-row.leaf[data-menu-id="53055"]').scrollIntoViewIfNeeded(); await hclick('#idmp-tree .idmp-row.leaf[data-menu-id="53055"]');
      await page.waitForSelector('#idmp-toolbar [data-tb="new"]', { timeout: 20000 }); await hold(1200);
      const act = PAGELOG.slice(n3).findIndex(l => /§PLUGIN-ACTIVATE id=org.idempiere.mfg/.test(l)), win = PAGELOG.slice(n3).findIndex(l => /§IDEMPIERE window=Manufacturing Order\(53009\)/.test(l));
      FACT('b8', 'window=Manufacturing Order(53009) activate@' + act + ' windowOpen@' + win + ' (activate first)');
      // the order, typed in the real form
      const F = (c, t) => '#idmp-inline-mount ' + (t || 'input') + '[data-col="' + c + '"]';
      const optBy = async (col, re) => { const o = (await page.$$eval('#idmp-inline-mount select[data-col="' + col + '"] option', os => os.map(x => ({ v: x.value, t: x.text })))).find(x => x.v && re.test(x.t)); if (!o) throw new Error('no option ' + col + ' ' + re); return o; };
      const hselect = async (sel, val) => { const b = await page.locator(sel).first().boundingBox(); if (b) await page.mouse.move(b.x + b.width / 2, b.y + b.height / 2, { steps: DRY ? 3 : 22 }); await page.selectOption(sel, val); await hold(500); };
      await hclick('#idmp-toolbar [data-tb="new"]'); await page.waitForSelector('#idmp-inline-mount .cfrow', { timeout: 10000 }); await hold(900);
      await hselect(F('c_doctypetarget_id', 'select'), (await optBy('c_doctypetarget_id', /^Manufacturing Order/)).v);
      await hselect(F('ad_org_id', 'select'), (await optBy('ad_org_id', /Civil Works HQ/)).v);
      await hselect(F('m_warehouse_id', 'select'), (await optBy('m_warehouse_id', /Standard/)).v);
      await hselect(F('s_resource_id', 'select'), (await optBy('s_resource_id', /Excavation fleet/)).v);
      await hselect(F('m_product_id', 'select'), (await optBy('m_product_id', /Earthworks package/)).v); await hold(1500);
      FACT('b8', 'product_callout ' + JSON.stringify(await page.evaluate(() => ['ad_workflow_id', 'pp_product_bom_id', 'c_uom_id'].map(c => { const e = document.querySelector('#idmp-inline-mount [data-col="' + c + '"]'); return c + '=' + (e ? (e.tagName === 'SELECT' ? (e.options[e.selectedIndex] || {}).text : e.value) : 'absent'); }))));
      // Date Promised is mandatory (§CRUD REJECT datepromised required): typed = the form's own Date Start Schedule (default), never a made-up date
      const dss = await page.$eval(F('datestartschedule'), e => e.value).catch(() => '');
      if (dss && !(await page.$eval(F('datepromised'), e => e.value).catch(() => ''))) { await page.fill(F('datepromised'), dss); await hold(400); }
      say('§ERP_FILM_BEAT b8 dates datestartschedule=' + dss + ' datepromised=' + (await page.$eval(F('datepromised'), e => e.value).catch(() => 'absent')));
      const nS = PAGELOG.length, cnt0 = (await tip('SELECT COUNT(*) AS n FROM pp_order'))[0].n; await hclick('#idmp-toolbar [data-tb="save"]');
      for (let i = 0; i < 60 && (await tip('SELECT COUNT(*) AS n FROM pp_order'))[0].n === cnt0; i++) await page.waitForTimeout(200);
      await hold(1500);
      const ord = (await tip("SELECT pp_order_id AS id, documentno, qtyordered, docstatus FROM pp_order WHERE ad_client_id=17 ORDER BY pp_order_id LIMIT 1"))[0];
      if (!ord) NO('b8', 'order not saved: ' + last(nS, /refused|MODEL-SAVE-ROLLBACK|MODEL-ERR|CRUD validate .*REJECT/).slice(0, 240));
      else {
        const bl = await tip("SELECT COUNT(*) AS n FROM pp_order_bomline WHERE pp_order_id=" + ord.id);
        const nd = await tip("SELECT value AS v, name AS nm, setuptime AS su FROM pp_order_node WHERE pp_order_id=" + ord.id + " ORDER BY CAST(value AS INTEGER)");   // new rows carry negative keys until folded: order by the node value (10, 20, ...), as the routing lists them
        FACT('b8', 'order=' + JSON.stringify(ord) + ' bomlines=' + bl[0].n + ' nodes=' + nd.length + ' first_node=' + JSON.stringify(nd[0] || null));
        await shot(page, 'b8_package_order');
        const mrp = await tip("SELECT typemrp AS t, ordertype AS o, COUNT(*) AS n FROM pp_mrp WHERE pp_order_id=" + ord.id + " GROUP BY 1,2");
        FACT('b8', 'mrp_rows=' + JSON.stringify(mrp));
        // complete (doc action, not posting) — the posting box is narrated WITHOUT pressing it (owner 2026-12-18)
        const nC = PAGELOG.length; if (await page.locator('[data-doc-action="CO"]').count()) { await hclick('[data-doc-action="CO"]'); await page.waitForTimeout(3500); }
        const o2 = (await tip("SELECT docstatus, qtyreserved FROM pp_order WHERE pp_order_id=" + ord.id))[0];
        FACT('b8', 'after_complete=' + JSON.stringify(o2) + ' pp_order_cost=' + (await tip("SELECT COUNT(*) AS n FROM pp_order_cost WHERE pp_order_id=" + ord.id))[0].n + ' ' + last(nC, /§MODEL-DOCACTION table=pp_order|refused|MODEL-ERR/).slice(0, 200));
        // ── b8 cost collector: actual against the recipe. OFF CAMERA, in the browser's memory only (the film DB file is untouched), announced on the card
        //    "set up for this demonstration" as in erp/tests/film_mfg_intro.js B4: Standard costing on the component's category (the tenant's own schema),
        //    standard price = the BOQ line's price (owner D1: standard MYR rates), on hand = the recipe quantity. Then Order Receipt & Issue (menu 53059, form 53007) backflushes.
        if (o2 && o2.docstatus === 'CO') {
          const setup = await page.evaluate(() => { const db = window.__idmpDb, one = (s) => { const r = db.exec(s); return r.length ? r[0].values : []; };
            const comp = one("SELECT bl.m_product_id, bl.qtybom, p.m_product_category_id FROM pp_product_bomline bl JOIN m_product p ON p.m_product_id=bl.m_product_id JOIN m_product pk ON pk.m_product_id=(SELECT m_product_id FROM pp_product_bom WHERE pp_product_bom_id=bl.pp_product_bom_id) WHERE pk.value='PKG-EW'")[0];
            const as = one("SELECT c_acctschema_id, m_costtype_id FROM c_acctschema WHERE ad_client_id=17")[0];
            const el = one("SELECT m_costelement_id FROM m_costelement WHERE ad_client_id=17 AND costingmethod='S'")[0][0];
            const price = one("SELECT l.plannedprice FROM c_projectline l WHERE l.m_product_id=" + comp[0])[0][0];
            const loc = one("SELECT m_locator_id, ad_org_id FROM m_locator WHERE ad_client_id=17 AND isdefault='Y' ORDER BY m_locator_id LIMIT 1")[0] || one("SELECT m_locator_id, ad_org_id FROM m_locator WHERE ad_client_id=17 LIMIT 1")[0];
            db.run("UPDATE m_product_category_acct SET costingmethod='S' WHERE m_product_category_id=" + comp[2] + " AND c_acctschema_id=" + as[0]);
            db.run("DELETE FROM m_cost WHERE m_product_id=" + comp[0] + " AND c_acctschema_id=" + as[0]);
            db.run("INSERT INTO m_cost (ad_client_id, ad_org_id, m_product_id, m_costtype_id, c_acctschema_id, m_costelement_id, m_attributesetinstance_id, isactive, created, createdby, updated, updatedby, currentcostprice, currentqty, cumulatedamt, cumulatedqty, futurecostprice, percent, currentcostpricell, iscostfrozen, m_cost_uu) VALUES (17,0," + comp[0] + "," + as[1] + "," + as[0] + "," + el + ",0,'Y','2026-12-18 09:00:00',100,'2026-12-18 09:00:00',100," + price + ",0,0,0,0,0,0,'N','film-cw-cost')");
            db.run("DELETE FROM m_storageonhand WHERE m_product_id=" + comp[0]);
            db.run("INSERT INTO m_storageonhand (ad_client_id, ad_org_id, isactive, m_locator_id, m_product_id, m_attributesetinstance_id, qtyonhand, datematerialpolicy, m_storageonhand_uu) VALUES (17," + loc[1] + ",'Y'," + loc[0] + "," + comp[0] + ",0," + comp[1] + ",'2026-12-18 00:00:00','film-cw-oh')");
            return { component: comp[0], recipe_qty: comp[1], category: comp[2], schema: as[0], costtype: as[1], element: el, std_price: price, locator: loc[0] }; });
          say('§ERP_FILM_BEAT b8 offcamera_setup ' + JSON.stringify(setup));
          const nF = PAGELOG.length;
          const chain2 = await page.evaluate(id => { const leaf = document.querySelector('#idmp-tree .idmp-row.leaf[data-menu-id="' + id + '"]'); if (!leaf) return null; const out = []; let n = leaf.parentElement.parentElement;
            while (n && n.id !== 'idmp-tree') { if (n.classList.contains('idmp-node')) out.unshift(n.querySelector(':scope > .idmp-row').getAttribute('data-menu-id')); n = n.parentElement; } return out; }, 53059);
          if (!chain2) NO('b8', 'Order Receipt & Issue (menu 53059) not in the menu');
          else {
            for (const id of chain2) { const open = await page.evaluate(i => { const r = document.querySelector('#idmp-tree .idmp-row[data-menu-id="' + i + '"]'); return r && r.parentElement.classList.contains('open'); }, id); if (!open) await hclick('#idmp-tree .idmp-row[data-menu-id="' + id + '"]'); }
            await page.locator('#idmp-tree .idmp-row.leaf[data-menu-id="53059"]').scrollIntoViewIfNeeded(); await hclick('#idmp-tree .idmp-row.leaf[data-menu-id="53059"]');
            await page.waitForSelector('[data-gform]', { timeout: 20000 }).catch(() => {});
            const ordLabel = await page.$$eval('[data-gform-param=PP_Order_ID] option', (os, dn) => (os.map(o => o.textContent).find(t => t.indexOf(dn + ' ') === 0) || ''), ord.documentno).catch(() => '');
            if (!ordLabel) NO('b8', 'order ' + ord.documentno + ' not offered by the form: ' + last(nF, /§AD-FORM|refus|ERR/).slice(0, 200));
            else {
              await hselect('[data-gform-param=PP_Order_ID]', { label: ordLabel }); await hold(1500);
              FACT('b8', 'form_grid=' + JSON.stringify(await page.evaluate(() => Array.from(document.querySelectorAll('tr[data-gform-row]')).map(tr => Array.from(tr.querySelectorAll('td')).slice(1).map(td => td.textContent.trim()).join('|')))).slice(0, 300));
              const nP = PAGELOG.length; await hclick('[data-gform-run]');
              for (let i = 0; i < 80 && !(await page.$eval('[data-gform-msg]', e => e.textContent).catch(() => '')); i++) await page.waitForTimeout(250);
              await hold(1500);
              FACT('b8', 'form_message=' + (await page.$eval('[data-gform-msg]', e => e.className + ' | ' + e.textContent).catch(() => 'none')) + ' ' + last(nP, /§AD-FORM-GENERIC commit|refus|ERR/).slice(0, 200));
              const cc = await tip("SELECT costcollectortype AS t, m_product_id AS p, movementqty AS q, docstatus AS s FROM pp_cost_collector WHERE pp_order_id=" + ord.id + " ORDER BY pp_cost_collector_id");
              const bl2 = await tip("SELECT m_product_id AS p, qtyrequiered AS req, qtydelivered AS del FROM pp_order_bomline WHERE pp_order_id=" + ord.id);
              const cd = await tip("SELECT c.costcollectortype AS t, d.amt, d.qty FROM m_costdetail d JOIN pp_cost_collector c ON c.pp_cost_collector_id=d.pp_cost_collector_id WHERE c.pp_order_id=" + ord.id + " AND d.c_acctschema_id=" + setup.schema);
              const varN = cc.filter(r => ['120', '130', '140', '150'].includes(String(r.t))).length;   // X_PP_Cost_Collector: 120 usage, 130 method change, 140 rate, 150 mix variance (100 receipt, 110 issue, 160 activity)
              (cc.length ? FACT : NO)('b8', 'collectors=' + JSON.stringify(cc) + ' recipe_vs_actual=' + JSON.stringify(bl2) + ' cost_details=' + JSON.stringify(cd).slice(0, 300) + ' variance_collectors=' + varN);
            }
          }
        }
      }
    }
    // ── b9 DASHBOARD: the CAPEX page on the same film db (Source A = the SQLite twin); every number from the page's own §DASH lines ──
    {
      const dp = await ctx.newPage(); const DL = []; dp.on('console', m => { DL.push(m.text()); PAGELOG.push('[dash] ' + m.text()); }); dp.on('pageerror', e => PAGELOG.push('PAGEERR [dash] ' + e));
      await dp.bringToFront();
      await dp.goto(base + '/capex/index.html?db=../erp/CivilWorksERP.db', { waitUntil: 'domcontentloaded', timeout: 60000 });
      for (let i = 0; i < 120 && !DL.some(l => /§DASH_RENDER/.test(l)); i++) await dp.waitForTimeout(500);
      const pick = re => DL.filter(l => re.test(l)).map(l => l.trim().slice(0, 260));
      const src = pick(/§DASH_SOURCE sqlite/).pop(), pa = pick(/§DASH_PA /).pop(), tiles = pick(/§DASH_TILE /);
      await dp.waitForTimeout(1500); await shot(dp, 'b9_dashboard');
      if (src && tiles.length) FACT('b9', src + ' || ' + (pa || 'no §DASH_PA') + ' || tiles: ' + tiles.map(t => t.replace(/^.*tile=/, '')).join(' ; ').slice(0, 600));
      else NO('b9', 'no §DASH_SOURCE/§DASH_TILE line: ' + DL.slice(-3).join(' | ').slice(0, 300));
      const civ = await dp.evaluate(() => !!Array.from(document.querySelectorAll('select option, [data-open-project], td, b')).find(e => /Civil Works BOQ/.test(e.textContent)));
      FACT('b9', 'Civil Works BOQ on the dashboard page=' + civ + ' projsel=' + (pick(/§DASH_PROJSEL/).pop() || 'none'));
      await dp.close(); await page.bringToFront();
    }
  } catch (e) {
    say('§ERP_FILM_ERR ' + e.message.split('\n')[0]);
    inconclusive++;
  }
  const errs = PAGELOG.filter(l => /^PAGEERR/.test(l));
  say('§ERP_FILM_PAGE pageerrors=' + errs.length + (errs.length ? ' first=' + errs[0].slice(0, 200) : ''));
  say('§ERP_FILM_DRY mode=' + (DRY ? 'DRY' : 'TAKE') + ' judged=' + judged + ' inconclusive=' + inconclusive + ' ' + (judged === 0 ? 'INCONCLUSIVE' : inconclusive ? 'PARTIAL' : 'PASS'));
  fs.writeFileSync(path.join(OUT, 'film_cw.log'), LOG.join('\n') + '\n'); fs.writeFileSync(path.join(OUT, 'film_cw.page.log'), PAGELOG.join('\n') + '\n');
  await browser.close(); server.close();
})().catch(e => { console.log('FATAL', e.stack.split('\n').slice(0, 3).join(' | ')); process.exit(1); });
