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
  const fp = p === '/erp/CivilWorksERP.db' ? FILM_DB : path.join(REPO, p);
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
  const ctx = await browser.newContext({ viewport: { width: 1440, height: 810 } });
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
      // b4: the link the "BIM Model" field carries (the viewer leg opens it)
      const lk = await q("SELECT BIM_ViewerURL FROM C_Project WHERE C_Project_ID=" + pid);
      if (Array.isArray(lk) && lk[0] && lk[0][0]) FACT('b4', 'bim_link=' + lk[0][0] + ' model_db=' + new URL(lk[0][0]).searchParams.get('db') + ' (viewer leg reads elements/load ms)'); else NO('b4', 'no BIM_ViewerURL');
      // b7: the Request per order (JOB = REQUEST RULE) — what exists; the take creates it live
      const rq = await q("SELECT COUNT(*) FROM R_Request WHERE C_Project_ID=" + pid);
      FACT('b7', 'line CW-GT-01 qty=' + L['CW-GT-01'] + ' requests_on_project=' + (Array.isArray(rq) ? rq[0][0] : rq) + ' (find piles=7575 → ' + (Number(L['CW-GT-01']) === 7575 ? 'MATCH' : 'DIFF') + ')');
    }

    // ── b8 LIBERO: the window opens in the Civil Works tenant; its packages are read from the db ──
    const pk = await q("SELECT p.Value, (SELECT COUNT(*) FROM pp_product_bomline bl WHERE bl.pp_product_bom_id=pl.pp_product_bom_id), (SELECT COUNT(*) FROM ad_wf_node n WHERE n.ad_workflow_id=pl.ad_workflow_id) FROM pp_product_planning pl JOIN m_product p ON p.m_product_id=pl.m_product_id WHERE pl.ad_client_id=17 ORDER BY p.Value");
    if (Array.isArray(pk) && pk.length === 3) FACT('b8', 'packages=' + pk.map(r => r[0] + ' bomlines=' + r[1] + ' nodes=' + r[2]).join(' | '));
    else NO('b8', 'packages=' + JSON.stringify(pk));
    const menuMO = await page.evaluate(() => !!Array.from(document.querySelectorAll('#idmp-tree .idmp-row.leaf')).find(r => /Manufacturing Order/.test(r.textContent)));
    menuMO ? FACT('b8', 'Manufacturing Order window in the Civil Works menu=true') : NO('b8', 'Manufacturing Order not in the menu (Libero plugin not started in this tenant: the live beat must start it, window 53009 lazy start)');
    NO('b9', 'dashboard leg is separate: node ~/Projects/SYSNOVA/Prospect1_work/film_dry.js <db> prints the §DASH numbers; the browser page is read in the dashboard leg');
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
