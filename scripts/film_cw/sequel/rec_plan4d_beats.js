// ⚠ DO NOT REMOVE — the beats of the Civil Works PLAN film (recorder rec_seq.js with BEATS_FILE=this file; spec bim-compiler prompts/FILM_CIVILWORKS_ERP_LIBERO.md §14.12).
//   Every number a beat states is read from the page's own database or screen and printed as §SEQ_FACT; a beat whose row is absent says INCONCLUSIVE. READ <out>/rec_seq.log after every run.
'use strict';
module.exports = async function beats(K) {
  const { page, PL, FACT, NO, say, hold, beat, hclick, sql, status, openMenu } = K; K.dry = process.env.DRY !== '0';
  const one = async (s) => (await sql(s))[0] || null;
  const CL = (await one("SELECT ad_client_id AS c FROM ad_client WHERE name='Civil Works'")).c;
  const tabGo = async (name) => {
    const h = await page.evaluateHandle((n) => Array.from(document.querySelectorAll('#idmp-tabstrip .idmp-adtab')).find((t) => t.textContent.trim() === n) || null, name);
    const el = h.asElement(); if (!el) { say('§SEQ_WARN no tab "' + name + '" tabs=' + JSON.stringify(await page.$$eval('#idmp-tabstrip .idmp-adtab', (e) => e.map((x) => x.textContent.trim())))); return false; }
    await el.scrollIntoViewIfNeeded().catch(() => {}); const b = await el.boundingBox(); await page.mouse.move(b.x + b.width / 2, b.y + b.height / 2, { steps: 20 }); await hold(200); await page.mouse.down(); await page.waitForTimeout(60); await page.mouse.up(); await hold(900);
    return (await page.evaluate(() => { const a = document.querySelector('#idmp-tabstrip .idmp-adtab.active'); return a ? a.textContent.trim() : ''; })) === name;
  };
  const visRows = () => page.$$eval('.idmp-grid tbody tr[data-ad-record]', (e) => e.filter((x) => x.offsetParent).map((x) => ({ i: x.dataset.i, t: x.textContent.replace(/\s+/g, ' ').trim() })));
  const toGrid = async () => { if (!(await visRows()).length) { await hclick('#idmp-toolbar [data-tb="toggle"]'); for (let i = 0; i < 40 && !(await visRows()).length; i++) await page.waitForTimeout(250); await hold(600); } };
  const toForm = async () => { if ((await visRows()).length) { await hclick('#idmp-toolbar [data-tb="toggle"]'); await hold(900); } };
  async function find(value) {   // the window's initial Find dialog (legacy: shown first on a large tab) - Search Key typed, OK
    const open = await page.evaluate(() => { const d = document.getElementById('idmp-find-ov'); return !!d && !!d.offsetParent; }); if (!open) return false;
    await hclick('#idmp-find-ov input[data-find-s="Value"]'); await page.type('#idmp-find-ov input[data-find-s="Value"]', value, { delay: K.dry ? 0 : 60 }); await hold(500);
    await hclick('#idmp-find-ov .fw-ok'); for (let i = 0; i < 40 && await page.evaluate(() => { const d = document.getElementById('idmp-find-ov'); return !!d && !!d.offsetParent; }); i++) await page.waitForTimeout(250);
    await hold(1200); return true;
  }
  async function pickCell(header, value) {   // the row whose cell under <header> reads exactly <value>
    await toGrid(); const i = await page.evaluate(([h, v]) => { const ths = Array.from(document.querySelectorAll('.idmp-grid thead th')); const ci = ths.findIndex((x) => x.offsetParent && x.textContent.trim() === h); if (ci < 0) return 'nohdr';
      const tr = Array.from(document.querySelectorAll('.idmp-grid tbody tr[data-ad-record]')).find((r) => r.offsetParent && r.children[ci] && r.children[ci].textContent.trim() === v); return tr ? tr.dataset.i : null; }, [header, value]);
    if (!i || i === 'nohdr') { say('§SEQ_WARN no row ' + header + '=' + value + ' (' + i + ')'); return false; }
    await hclick('.idmp-grid tbody tr[data-ad-record][data-i="' + i + '"] td:nth-child(3)'); await hold(900); return true;
  }
  async function pick(re) {   // the grid row whose text matches, clicked (GridView ON_CLICK makes it current)
    await toGrid(); const rows = await visRows(); const r = rows.find((x) => re.test(x.t));
    if (!r) { say('§SEQ_WARN no row ' + re + ' among ' + rows.length + ': ' + rows.slice(0, 4).map((x) => x.t.slice(0, 60)).join(' | ')); return false; }
    await hclick('.idmp-grid tbody tr[data-ad-record][data-i="' + r.i + '"] td:nth-child(3)'); await hold(900); return true;
  }
  // the side panels: the menu is shown to open a window (the cursor walks the tree), then menu + help are hidden so the window's numbers have the width
  const panelW = (sel) => page.evaluate((s0) => { const e = document.querySelector(s0); return e ? e.getBoundingClientRect().width : 0; }, sel);
  const showMenu = async () => { if ((await panelW('#idmp-tree')) < 50) { await hclick('#idmp-tab-left'); await hold(500); } };
  const hidePanels = async () => { if ((await panelW('#idmp-tree')) > 50) { await hclick('#idmp-tab-left'); await hold(400); } if ((await panelW('#idmp-help')) > 50) { await hclick('#idmp-tab-right'); await hold(400); } };
  const win = async (menuId, label) => { await showMenu(); const ok = await openMenu(menuId); if (!ok) say('§SEQ_WARN menu ' + menuId + ' (' + label + ') not in the tree'); else await hidePanels(); return ok; };
  async function cols(beatId, want) {   // log the grid's headers; scroll the first wanted header into the middle of the view
    const H = await page.$$eval('.idmp-grid thead th', (e) => e.filter((x) => x.offsetParent).map((x) => x.textContent.trim()));
    say('§SEQ_COLS ' + beatId + ' ' + JSON.stringify(H));
    for (const w of want || []) { const ok = await page.evaluate((t) => { const th = Array.from(document.querySelectorAll('.idmp-grid thead th')).find((x) => x.offsetParent && x.textContent.trim() === t); if (!th) return false; th.scrollIntoView({ inline: 'center', block: 'nearest', behavior: 'smooth' }); return true; }, w);
      if (ok) { await hold(900); return w; } }
    return null;
  }
  // ════ the PLAN film (spec prompts/FILM_CIVILWORKS_ERP_LIBERO.md §14.12). Data = the plan DB (seq_build.js --plan). Every number is read from the page's own database or screen. ════
  const { cast, ctx, loginAs, toLogin, STILLS, DRY } = K, path = require('path');
  const shot = async (n) => { try { await K.shot(n); } catch (e) { say('§SEQ_WARN still ' + n + ' not taken: ' + String(e && e.message).slice(0, 80)); } };   // a still is a help for the cards, never a reason to lose the take
  const PLANT = 'Civil Works site (plant)';
  const procOpen = async (menuId, label) => {   // a process leaf: the cursor walks the tree, the parameter panel opens (no window toolbar to wait for)
    await showMenu();
    const chain = await page.evaluate((i) => { const leaf = document.querySelector('#idmp-tree .idmp-row.leaf[data-menu-id="' + i + '"]'); if (!leaf) return null; const out = []; let n = leaf.parentElement.parentElement;
      while (n && n.id !== 'idmp-tree') { if (n.classList.contains('idmp-node')) out.unshift(n.querySelector(':scope > .idmp-row').getAttribute('data-menu-id')); n = n.parentElement; } return out; }, menuId);
    if (!chain) { say('§SEQ_WARN process menu ' + menuId + ' (' + label + ') not in the tree'); return false; }
    for (const f of chain) { const open = await page.evaluate((i) => { const r = document.querySelector('#idmp-tree .idmp-row[data-menu-id="' + i + '"]'); return r && r.parentElement.classList.contains('open'); }, f); if (!open) await hclick('#idmp-tree .idmp-row[data-menu-id="' + f + '"]'); }
    await page.locator('#idmp-tree .idmp-row.leaf[data-menu-id="' + menuId + '"]').scrollIntoViewIfNeeded(); await hclick('#idmp-tree .idmp-row.leaf[data-menu-id="' + menuId + '"]');
    await page.waitForSelector('[data-proc-run]', { timeout: 20000 }); await hold(900); await hidePanels(); return true;
  };
  const params = () => page.$$eval('[data-proc-param]', (e) => e.filter((x) => x.offsetParent).map((x) => x.getAttribute('data-proc-param') + ':' + x.tagName + ':' + (x.type || '') + ':' + (x.tagName === 'SELECT' ? Array.from(x.options).map((o) => o.textContent.trim()).filter(Boolean).slice(0, 6).join('/') : x.value)));
  const choose = async (col, labelRe) => {   // a drop-down parameter chosen by its visible text, the cursor on it
    const sel = '[data-proc-param="' + col + '"]'; if (!(await page.$(sel))) return false;
    const v = await page.$eval(sel, (x, src) => { const re = new RegExp(src); const o = Array.from(x.options || []).find((q) => re.test(q.textContent)); return o ? o.value : null; }, labelRe.source);
    if (v == null) return false; await K.glideTo(sel); await hold(350); await page.selectOption(sel, v); await hold(600); return true;
  };
  const runProc = async () => {   // Run, then the result pane's own message (legacy: the summary of the process), read from the screen
    await hclick('[data-proc-run]'); for (let i = 0; i < 480; i++) { const t = await page.evaluate(() => { const d = document.querySelector('.idmp-procresult .msg'); return d && d.offsetParent ? { t: d.innerText.replace(/\s+/g, ' ').trim(), br: d.querySelectorAll('br').length, raw: /<br/i.test(d.textContent) } : null; });
      if (t && t.t) { await hold(2600); say('§SEQ_RESULT lines=' + (t.br + 1) + ' literal_br=' + t.raw + ' "' + t.t.slice(0, 200) + '"'); return t.t; } await page.waitForTimeout(500); } return ''; };

  // ── P0 the award: the Project Order on its own panel (the date it was ordered, the date promised) ──
  beat('p0_award');
  if (await win(129, 'Sales Order')) {
    await toGrid(); await hold(2400); await cols('p0_award', ['Date Ordered']); await shot('p0_award');
    const O = await one("SELECT o.documentno n, o.dateordered d, o.datepromised p, o.docstatus s, (SELECT SUM(l.qtyordered) FROM c_orderline l JOIN m_product m ON m.m_product_id=l.m_product_id WHERE l.c_order_id=o.c_order_id AND m.value='CW-GT-01') q FROM c_order o WHERE o.ad_client_id=" + CL + " AND o.issotrx='Y' ORDER BY o.c_order_id LIMIT 1");
    (O ? FACT : NO)('p0', O ? 'order=' + O.n + ' ordered=' + String(O.d).slice(0, 10) + ' promised=' + String(O.p).slice(0, 10) + ' status=' + O.s + ' piles=' + O.q + ' grid_rows=' + (await visRows()).length : 'no sales order');
  } else NO('p0', 'Sales Order not opened');

  // ── P1 the weekly driving programme: the planner's own works orders (completed), one a week ──
  beat('p1_weekly');
  if (await win(53055, 'Manufacturing Order')) {
    await toGrid(); await hold(2600); const h1 = await cols('p1_weekly', ['Date Start Schedule']); await shot('p1_weekly');
    const W = await sql("SELECT o.documentno n, o.qtyordered q, o.datestartschedule ds, o.datepromised p, w.value wf FROM pp_order o JOIN m_product m ON m.m_product_id=o.m_product_id JOIN ad_workflow w ON w.ad_workflow_id=o.ad_workflow_id WHERE o.ad_client_id=" + CL + " AND m.value='CW-GT-01' AND o.docstatus='CO' ORDER BY o.datepromised");
    (W.length ? FACT : NO)('p1', 'weekly_orders=' + W.length + ' total=' + W.reduce((a, r) => a + Number(r.q), 0) + ' week_qty=' + (W[1] && W[1].q) + ' last_qty=' + W[W.length - 1].q + ' first_promised=' + String(W[0].p).slice(0, 10) + ' last_promised=' + String(W[W.length - 1].p).slice(0, 10) +
      ' routings=' + JSON.stringify([W[0].wf, W[1] && W[1].wf]) + ' grid_rows=' + (await visRows()).length);
  } else NO('p1', 'Manufacturing Order not opened');

  // ── P2 one run plans the year: Calculate Material Plan, then Calculate Capacity Plan (the two Libero processes, from the menu) ──
  beat('p2_mrp');
  if (await procOpen(53038, 'Calculate Material Plan')) {
    say('§SEQ_PARAMS p2_mrp ' + JSON.stringify(await params()));
    await choose('AD_Org_ID', /Civil Works/); await choose('S_Resource_ID', /site \(plant\)/); await choose('M_Warehouse_ID', /./);
    await shot('p2_mrp_params'); const t = await runProc(); await shot('p2_mrp_done');
    const m = /Created MO=(\d+), DO=(\d+), MR=(\d+), Notice=(\d+)/.exec(t);
    (m ? FACT : NO)('p2', m ? 'mrp planned_orders=' + m[1] + ' requisitions=' + m[3] + ' notices=' + m[4] + ' text="' + t.slice(0, 160) + '"' : 'no result text: "' + t.slice(0, 200) + '"');
  } else NO('p2', 'Calculate Material Plan not opened');
  beat('p2_crp');
  if (await procOpen(53045, 'Calculate Capacity Plan')) {
    say('§SEQ_PARAMS p2_crp ' + JSON.stringify(await params()));
    await choose('S_Resource_ID', /site \(plant\)/); await choose('ScheduleType', /Backward/i);
    await shot('p2_crp_params'); const t = await runProc(); await shot('p2_crp_done');
    const m = /Total Orders: ?(\d+) Processed: ?(\d+)/.exec(t);
    (m ? FACT : NO)('p2c', m ? 'crp orders=' + m[1] + ' processed=' + m[2] : 'no result text: "' + t.slice(0, 200) + '"');
  } else NO('p2c', 'Calculate Capacity Plan not opened');

  // ── P3 what the run wrote: planned works orders (Drafted) for casting, concrete, rebar ──
  beat('p3_planned');
  if (await win(53055, 'Manufacturing Order')) {
    await toGrid(); await hold(2600); const h3 = await cols('p3_planned', ['Planned Cost']); await shot('p3_planned');
    const top3 = (await visRows()).slice(0, 3).map((r) => r.t.slice(0, 150)); say('§SEQ_ROWS p3_planned planned_cost_column=' + !!h3 + ' top=' + JSON.stringify(top3));
    const P = await sql("SELECT m.value v, COUNT(*) n, MIN(o.datestartschedule) s, SUM(o.qtyordered) q FROM pp_order o JOIN m_product m ON m.m_product_id=o.m_product_id WHERE o.ad_client_id=" + CL + " AND o.docstatus='DR' GROUP BY m.value ORDER BY m.value");
    (P.length === 3 ? FACT : NO)('p3', 'planned=' + JSON.stringify(P.map((r) => [r.v, r.n, String(r.s).slice(0, 19), Math.round(Number(r.q) * 1000) / 1000])) + ' grid_rows=' + (await visRows()).length);
  } else NO('p3', 'Manufacturing Order not opened');

  // ── P4 the buying: one requisition a week for each material, dated by its lead time ──
  beat('p4_buying');
  if (await win(463, 'Requisition')) {
    await toGrid(); await hold(2600); const h4 = await cols('p4_buying', ['Date Required']); await shot('p4_buying');
    const top4 = (await visRows()).slice(0, 3).map((r) => r.t.slice(0, 150)); say('§SEQ_ROWS p4_buying material_column=' + (await page.$$eval('.idmp-grid thead th', (e) => e.some((x) => x.offsetParent && x.textContent.trim() === 'Material'))) + ' top=' + JSON.stringify(top4));
    const R = await sql("SELECT m.value v, COUNT(*) n, MIN(r.daterequired) d, SUM(l.qty) q FROM m_requisition r JOIN m_requisitionline l ON l.m_requisition_id=r.m_requisition_id JOIN m_product m ON m.m_product_id=l.m_product_id WHERE r.ad_client_id=" + CL + " GROUP BY m.value ORDER BY m.value");
    const A = await one("SELECT dateordered d FROM c_order WHERE ad_client_id=" + CL + " AND issotrx='Y' ORDER BY c_order_id LIMIT 1");
    (R.length === 4 ? FACT : NO)('p4', 'requisitions=' + R.reduce((a, r) => a + Number(r.n), 0) + ' by_material=' + JSON.stringify(R.map((r) => [r.v, r.n, String(r.d).slice(0, 10), Math.round(Number(r.q) * 100) / 100])) + ' award=' + String(A && A.d).slice(0, 10) + ' grid_rows=' + (await visRows()).length);
  } else NO('p4', 'Requisition not opened');

  // ── P5 the Home's 4D/5D button -> the plant -> the 4D/5D page (a second tab; the screencast follows it) ──
  PL.filter((l) => /§UDP-ORDER-TIP/.test(l)).slice(-4).forEach((l) => say('§SEQ_PAGE ' + l.slice(0, 200)));
  beat('x_relogin');   // a cut marker: the Home is reached by signing in again (off the film), so the buying beat ends here
  await toLogin(); await loginAs('Civil Works', 'cwadmin'); await hold(1200);
  beat('p5_home');
  const btn = '#idmp-home button[data-menu-id="9541002"]';
  if (await page.$(btn)) {
    await K.glideTo(btn); await hold(1600); await shot('p5_home'); await hclick(btn); await page.waitForSelector('[data-proc-run]', { timeout: 15000 }); await hold(900);
    const okP = await choose('S_Resource_ID', /site \(plant\)/); await hold(900); await shot('p5_dialog');
    const n0 = PL.length, popP = ctx.waitForEvent('page', { timeout: 30000 }).catch(() => null);
    await hclick('[data-proc-run]'); const pop = await popP;
    let line = ''; for (let i = 0; i < 240 && !line; i++) { line = (PL.slice(n0).filter((l) => /§PLAN-4D5D/.test(l)).pop() || '').slice(0, 300); if (!line) await page.waitForTimeout(500); }   // the tab opens first; the plan is stored a moment later
    (okP && pop && /stored=/.test(line) ? FACT : NO)('p5', line || 'no §PLAN-4D5D line (plant chosen=' + okP + ' popup=' + !!pop + ')');
    if (pop) {
      const PP = []; pop.on('console', (m) => PP.push(m.text())); pop.on('pageerror', (e) => PP.push('PAGEERR ' + e));
      beat('x_open');   // a cut marker: the page loading in its new tab
      await pop.setViewportSize({ width: 1440, height: 810 }); await pop.bringToFront(); await cast.on(pop);
      await pop.waitForFunction(() => !!window.__planView, null, { timeout: 60000 }).catch(() => {});
      const pg = (sel) => pop.locator(sel).first();
      const glide = async (sel, dx) => { const b = await pg(sel).boundingBox(); if (!b) return null; await pop.mouse.move(b.x + (dx == null ? b.width / 2 : dx), b.y + b.height / 2, { steps: DRY ? 2 : 26 }); return b; };
      const still = async (n) => { if (STILLS) await pop.screenshot({ path: path.join(STILLS, n + '.png') }); };
      beat('p6_page'); await hold(3200); await still('p6_page');
      const info = await pop.evaluate(() => { const m = window.__planView && window.__planView.model; return m ? { name: m.name, tasks: m.taskCount, groups: m.groups.length, links: m.linkCount, start: m.start, finish: m.finish, days: m.days, total: m.total, cur: m.currency, moved: m.shiftedStarts,
        bars: document.querySelectorAll('.plan-bar').length, g: m.groups.map((x) => [x.name, x.tasks, x.start, x.cost]), curveEnd: m.curve.length ? m.curve[m.curve.length - 1].cum : null, weeks: m.curve.length } : null; });
      (info && info.bars === info.tasks ? FACT : NO)('p6', info ? 'page tasks=' + info.tasks + ' bars=' + info.bars + ' groups=' + info.groups + ' links=' + info.links + ' span=' + info.start + '..' + info.finish + ' days=' + info.days + ' total=' + info.total + ' ' + info.cur + ' curve_end=' + info.curveEnd + ' weeks=' + info.weeks + ' moved=' + info.moved + ' by_group=' + JSON.stringify(info.g) : 'the page built no plan: ' + PP.filter((l) => /§PLAN|PAGEERR/.test(l)).join(' | ').slice(0, 300));
      beat('p6_bars'); await glide('#plan-gantt svg', 420); await hold(900); for (const x of [520, 700, 900, 1100, 1300]) { await glide('#plan-gantt svg', x); await hold(700); } await still('p6_bars');
      beat('p6_links'); await glide('#plan-links-toggle'); await hold(500); await pop.mouse.down(); await pop.waitForTimeout(70); await pop.mouse.up(); await hold(3200); await still('p6_links');
      const shown = await pop.evaluate(() => getComputedStyle(document.getElementById('plan-links')).display !== 'none' ? document.querySelectorAll('.plan-link').length : 0);
      (shown ? FACT : NO)('p6l', 'links_drawn=' + shown);
      beat('p6_cost'); await pop.evaluate(() => document.getElementById('plan-cost').scrollIntoView({ behavior: 'smooth', block: 'center' })); await hold(1800); await glide('#plan-total'); await hold(2600); await still('p6_cost');
      beat('p6_curve'); await glide('#plan-curve svg'); await hold(3400); await still('p6_curve');
      beat('p6_save'); await pop.evaluate(() => window.scrollTo({ top: 0, behavior: 'smooth' })); await hold(1500); await glide('[data-plan-save="schedule"]'); await hold(1100); await glide('[data-plan-save="template"]'); await hold(1100); await glide('[data-plan-save="rates"]'); await hold(1800); await still('p6_save');
      FACT('p6s', 'save_buttons=' + (await pop.$$eval('[data-plan-save]', (e) => e.map((x) => x.textContent))).join('|') + ' page_errors=' + PP.filter((l) => /^PAGEERR/.test(l)).length);
    }
  } else NO('p5', 'the Home shows no 4D/5D button');
  beat('end'); await hold(1500);
};
