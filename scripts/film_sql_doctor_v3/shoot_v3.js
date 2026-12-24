// ⚠ DO NOT REMOVE — SCOPE: Film 8 "The Doctor on Call" (bim-compiler prompts/FILM_IMMERSIVE_SOFTWARE.md FILM 8 SCRIPT; prompts/SQL_DOCTOR.md §D12 journey 2 + §D12.3): the ERP SHOOT, ONE pass, ONE persistent
//   browser profile. A REAL missing-data refusal (GardenWorld's Lawn Fertilizer has no price on the Standard list; nothing planted): the order line is refused -> Help > About > Errors (empty at the
//   default level, as legacy) -> the developer turns the SQL lens on and saves again -> SQL Doctor checkup (kernel log, runtime) -> Inspect (the read that found no row) + the lens panel -> the price is
//   added in the Product window -> the same line saves. v2's measuring helpers and shoot() are reused unchanged (cropped stills, device scale 2, the MEASURED rectangle of every claim's target, the
//   coral box drawn AFTER the capture; checks L H R P numeric). Output: out/stills/<shot>.png + .hl.png + plan.json, out/page.json (every fact the voice may say, as the page printed it), out/shoot.log.
//   READ THE LOG after every run. Usage: OOTB=<pinned tree> node shoot_v3.js
'use strict';
const TABS = require('../erp_tabs.js');   // the window's tabs: the pane and the path row (the tab strip is gone, bim-ootb #4337)
const fs = require('fs'), os = require('os'), path = require('path'), http = require('http'), cp = require('child_process');
const OOTB = process.env.OOTB || path.join(os.homedir(), '.cache', 'film_sql_doctor', 'ootb_v3'), PHASE = 'v3', OUT = path.join(__dirname, 'out'), ST = process.env.SHOOT_ST || path.join(OUT, 'stills'), BRK = process.env.SHOOT_BREAK || '';   // SHOOT_BREAK = RED CONTROLS (shoot_controls.js): offbox | wide | tiny, each plants ONE defect the checks must catch fs.mkdirSync(ST, { recursive: true });
fs.mkdirSync(ST, { recursive: true });   // (in v1 this call sat inside the comment above and never ran)
const PW = require(require(path.join(OOTB, 'witness_kit', 'paths.js')).nodeModule('playwright'));
const MIME = { '.html': 'text/html', '.js': 'text/javascript', '.mjs': 'text/javascript', '.json': 'application/json', '.db': 'application/octet-stream', '.css': 'text/css', '.wasm': 'application/wasm', '.sql': 'text/plain' };
const W = (ms) => new Promise((r) => setTimeout(r, ms)), LOG = [], L = (m) => { const s = '§SHOOT ' + m; console.log(s); LOG.push(s); };
const CAPTION = 170, BAR = 30, FRAMES = { erp: { top: 220, mh: 660, w: 1920 }, half: { top: 220, mh: 660, w: 960 } }, VW = 1280, VH = 900, PAD = 14, CORAL = '#FF6B78';
const PLANF = path.join(ST, 'plan.json'), PLAN = { frame: { caption: CAPTION, bar: BAR, erp: FRAMES.erp, half: FRAMES.half }, shots: {} };
let bad = 0;
// in-page measuring helpers (installed after every load): el(sel, re) -> rect of the first visible element whose text matches; txt(sel, re, group) -> rect of the matched words inside it (a Range, not a guess)
const INST = () => { const vis = (e) => e && e.offsetParent !== null || (e && e.getClientRects().length > 0), rc = (r) => ({ x: r.left, y: r.top, w: r.width, h: r.height });
  window.__R = { vis, rc,
    els: (sel, re) => [].filter.call(document.querySelectorAll(sel), (e) => vis(e) && (!re || new RegExp(re).test(e.textContent))),
    txt: (e, re, g) => { const rx = new RegExp(re), wk = document.createTreeWalker(e, NodeFilter.SHOW_TEXT); let n; while ((n = wk.nextNode())) { const m = rx.exec(n.nodeValue); if (m) { const s = g ? n.nodeValue.indexOf(m[g], m.index) : m.index, t = g ? m[g] : m[0], r = document.createRange(); r.setStart(n, s); r.setEnd(n, s + t.length); return rc(r.getBoundingClientRect()); } } return null; },
    smallest: (c) => { let mn = 999; document.querySelectorAll('body *').forEach((e) => { if (!vis(e)) return; const r = e.getBoundingClientRect(); if (r.right < c.x || r.left > c.x + c.w || r.bottom < c.y || r.top > c.y + c.h) return; const own = [].some.call(e.childNodes, (k) => k.nodeType === 3 && k.nodeValue.trim().length > 1); if (own) mn = Math.min(mn, parseFloat(getComputedStyle(e).fontSize)); }); return mn; } }; };
const im = (args) => cp.spawnSync('convert', args, { encoding: 'utf8' });
// shoot(): spec = { id, beat, role, frame, rects: { key: rect | [rect...] }, boxed: [keys to highlight], ctx: [rects kept in the crop, not boxed] } (rects in viewport css px, measured by the caller)
async function shoot(p, spec) {
  const fr = FRAMES[spec.frame || 'erp'], asp = fr.mh / fr.w, all = []; let missing = [];
  Object.keys(spec.rects).forEach((k) => { const v = spec.rects[k]; (Array.isArray(v) ? v : [v]).forEach((r) => { if (!r) missing.push(k); else all.push(r); }); }); (spec.ctx || []).forEach((r) => r && all.push(r));
  const rec = { beat: spec.beat, role: spec.role, frame: spec.frame || 'erp', boxed: spec.boxed, verdict: 'PASS' };
  if (missing.length || !all.length) { rec.verdict = 'INCONCLUSIVE'; rec.why = 'target not found in the page: ' + missing.join(','); PLAN.shots[spec.id] = rec; bad++; L('shot=' + spec.id + ' verdict=INCONCLUSIVE why=' + rec.why); return rec; }
  const u = { x0: Math.min(...all.map((r) => r.x)), y0: Math.min(...all.map((r) => r.y)), x1: Math.max(...all.map((r) => r.x + r.w)), y1: Math.max(...all.map((r) => r.y + r.h)) };
  const widths = BRK === 'wide' ? [1280] : (spec.frame === 'half' ? [440, 520, 600, 700, 820, 960] : [840, 960, 1100, 1280]); let cw = widths.find((w) => u.x1 - u.x0 + 2 * PAD <= w && u.y1 - u.y0 + 2 * PAD <= w * asp && w <= VW);
  if (!cw) { rec.verdict = 'INCONCLUSIVE'; rec.why = 'targets do not fit one crop: union ' + Math.round(u.x1 - u.x0) + ' x ' + Math.round(u.y1 - u.y0) + ' css px'; PLAN.shots[spec.id] = rec; bad++; L('shot=' + spec.id + ' verdict=INCONCLUSIVE why=' + rec.why); return rec; }
  const ch = Math.round(cw * asp), cx = Math.max(0, Math.min(VW - cw, Math.round((u.x0 + u.x1) / 2 - cw / 2))), cy = Math.max(0, Math.min(VH - ch, Math.round((u.y0 + u.y1) / 2 - ch / 2))), s = fr.w / cw;
  const smallest = await p.evaluate((c) => window.__R.smallest(c), { x: cx, y: cy, w: cw, h: ch }), eff = Math.round(smallest * s * 10) / 10;
  const raw = path.join(ST, spec.id + '.raw.png'), fin = path.join(ST, spec.id + '.png'), hl = path.join(ST, spec.id + '.hl.png');
  await p.screenshot({ path: raw, clip: { x: cx, y: cy, width: cw, height: ch } }); im([raw, '-resize', fr.w + 'x' + fr.mh + '!', fin]); fs.unlinkSync(raw);
  const dim = cp.spawnSync('identify', ['-format', '%wx%h', fin], { encoding: 'utf8' }).stdout.trim(); rec.rects = {}; const draw = [];
  Object.keys(spec.rects).forEach((k) => { const v = spec.rects[k], arr = (Array.isArray(v) ? v : [v]).map((r) => ({ x: Math.round((r.x - cx) * s), y: Math.round((r.y - cy) * s), w: Math.round(r.w * s), h: Math.round(r.h * s) })); rec.rects[k] = Array.isArray(v) ? arr : arr[0];
    if (spec.boxed.indexOf(k) >= 0) arr.forEach((r) => draw.push(BRK === 'tiny' ? { x: r.x, y: r.y, w: 10, h: 10 } : r)); });
  const small = draw.filter((r) => r.w < 24 || r.h < 24), outside = draw.filter((r) => r.x < 0 || r.y < 0 || r.x + r.w > fr.w || r.y + r.h > fr.mh);
  if (BRK === 'offbox') draw.forEach((r) => { r.dx = 300; });
  im([fin, '-fill', 'none', '-stroke', CORAL, '-strokewidth', '4'].concat(draw.reduce((a, r) => a.concat(['-draw', 'rectangle ' + (r.x - 5 + (r.dx || 0)) + ',' + (r.y - 5) + ' ' + (r.x + r.w + 5 + (r.dx || 0)) + ',' + (r.y + r.h + 5)]), []), [hl]));
  const px = draw.map((r) => { const sides = [[r.x + Math.floor(r.w / 2), r.y - 5], [r.x + Math.floor(r.w / 2), r.y + r.h + 5], [r.x - 5, r.y + Math.floor(r.h / 2)], [r.x + r.w + 5, r.y + Math.floor(r.h / 2)]].filter(([X, Y]) => X >= 0 && Y >= 0 && X < fr.w && Y < fr.mh);
    return sides.length > 0 && sides.every(([X, Y]) => /^FF6B78/i.test(cp.spawnSync('convert', [hl, '-format', '%[hex:p{' + X + ',' + Y + '}]', 'info:'], { encoding: 'utf8' }).stdout.trim())); });
  Object.assign(rec, { crop: { x: cx, y: cy, w: cw, h: ch }, scale: Math.round(s * 1000) / 1000, picture: dim, smallest_px: smallest, effective_px: eff });
  const okL = eff >= 20, okH = dim === fr.w + 'x' + fr.mh && (FRAMES[spec.frame || 'erp'].top + BAR + fr.mh + CAPTION === 1080), okR = !small.length && !outside.length && draw.length > 0 === (spec.boxed.length > 0), okP = px.every(Boolean);
  rec.checks = { L: okL, H: okH, R: okR, P: okP }; rec.verdict = okL && okH && okR && okP ? 'PASS' : 'FAIL'; if (rec.verdict !== 'PASS') bad++; PLAN.shots[spec.id] = rec;
  L('FILM_LEGIBLE beat=' + spec.beat + ' shot=' + spec.id + ' smallest_px=' + smallest + ' scale=' + rec.scale + ' effective_px=' + eff + ' verdict=' + (okL ? 'PASS' : 'FAIL'));
  L('FILM_LAYOUT beat=' + spec.beat + ' shot=' + spec.id + ' top=' + fr.top + ' bar=' + BAR + ' mh=' + fr.mh + ' caption=' + CAPTION + ' picture=' + dim + ' verdict=' + (okH ? 'PASS' : 'FAIL'));
  L('shot=' + spec.id + ' role=' + spec.role + ' crop=' + JSON.stringify(rec.crop) + ' boxed=' + spec.boxed.join('+') + ' rect_ok=' + okR + ' coral_on_border=' + px.filter(Boolean).length + '/' + px.length + ' verdict=' + rec.verdict); return rec;
}
(async () => {
  // no-store + service workers blocked (trap 7: an old worker serves old code)
  const srv = await new Promise((r) => { const s = http.createServer((req, res) => { const p = decodeURIComponent(req.url.split('?')[0]); fs.readFile(path.join(OOTB, p), (e, b) => { if (e) { res.writeHead(404); res.end(); return; } res.writeHead(200, { 'Content-Type': MIME[path.extname(p)] || 'application/octet-stream', 'Cache-Control': 'no-store' }); res.end(b); }); }); s.listen(0, () => r(s)); });
  const base = 'http://localhost:' + srv.address().port + '/erp/idempiere.html?seed=ad_seed.db';
  const PROF = path.join(OUT, 'chrome_profile'); fs.rmSync(PROF, { recursive: true, force: true });
  const ctx = await PW.chromium.launchPersistentContext(PROF, { headless: true, args: ['--disable-gpu'], viewport: { width: VW, height: VH }, deviceScaleFactor: 2, serviceWorkers: 'block' }), logs = [], errs = [];
  const mk = async () => { const p = await ctx.newPage(); p.on('console', (m) => { const t = m.text(); if (/§DOCTOR-|§ABOUT-WINDOW|§STATUS-LINE|§CRUD-PERSIST|§ERP_LENS|§PROC-FOLLOWUP|§ZOOM /.test(t)) logs.push(t); }); p.on('pageerror', (e) => errs.push(e.message)); return p; };
  const R = (p, fn, a) => p.evaluate(fn, a), sq = (q) => cp.spawnSync('sqlite3', [path.join(OOTB, 'erp', 'ad_seed.db'), q], { encoding: 'utf8' }).stdout.trim();
  const PRODUCT = 50008, BP = '114', VERSION = '104', LIKE = 136;   // LIKE: the prices are COPIED from Fertilizer #50's row on the same version (the seed's own data), never typed
  const like = sq('SELECT pricelist||"|"||pricestd||"|"||pricelimit FROM m_productprice WHERE m_pricelist_version_id=' + VERSION + ' AND m_product_id=' + LIKE).split('|');
  const FACTS = { tree: cp.spawnSync('git', ['-C', OOTB, 'rev-parse', '--short', 'HEAD'], { encoding: 'utf8' }).stdout.trim(), product: { id: PRODUCT, row: sq('SELECT value||" - "||name FROM m_product WHERE m_product_id=' + PRODUCT) },
    unpriced: sq('SELECT count(*) FROM m_productprice WHERE m_pricelist_version_id=' + VERSION + ' AND m_product_id=' + PRODUCT), like: { product: sq('SELECT name FROM m_product WHERE m_product_id=' + LIKE), pricelist: like[0], pricestd: like[1], pricelimit: like[2] } };
  L('tree=' + FACTS.tree + ' product=' + JSON.stringify(FACTS.product) + ' unpriced_rows=' + FACTS.unpriced + ' prices_from=' + JSON.stringify(FACTS.like));
  // the administrator starts the doctor once (System), as in v1 / v2
  { const t0 = Date.now(), p = await mk(); await p.goto(base + '&login=System', { waitUntil: 'networkidle', timeout: 180000 }); await p.waitForFunction(() => window.PluginEngine && document.querySelector('#idmp-tree .idmp-row'), null, { timeout: 150000 });
    L('first page ready ms=' + (Date.now() - t0)); await R(p, async () => { await window.PluginEngine._reg().startBundle('org.kernel.doctor'); await window.PluginEngine.persist(); }); await p.close(); }
  const p = await mk(); await p.goto(base + '&login=GardenAdmin&window=143', { waitUntil: 'networkidle', timeout: 150000 }); await p.waitForSelector('[data-ad-table]', { timeout: 120000 }); await W(1500);
  const status = () => R(p, () => { const s = document.getElementById('idmp-status-main'); return { text: s ? s.textContent : null, err: s ? s.getAttribute('data-error') : null }; });
  const statusR = () => R(p, () => window.__R.rc(document.getElementById('idmp-status-main').getBoundingClientRect()));
  const fieldR = (col) => R(p, (c) => { const e = [].find.call(document.querySelectorAll('#idmp-inline-mount [data-col="' + c + '"]'), (x) => x.offsetParent); if (!e) return null; const row = e.closest('.cfrow') || e; row.scrollIntoView({ block: 'center' }); return true; }, col)
    .then(() => R(p, (c) => { const e = [].find.call(document.querySelectorAll('#idmp-inline-mount [data-col="' + c + '"]'), (x) => x.offsetParent); if (!e) return null; const row = e.closest('.cfrow') || e; return window.__R.rc(row.getBoundingClientRect()); }, col));
  const newRow = async () => { await p.click('#idmp-toolbar [data-tb="new"]'); await p.waitForSelector('#idmp-inline-mount .cfrow', { timeout: 15000 }); await W(1200); };
  const save = async () => { await p.click('#idmp-toolbar [data-tb="save"]'); await W(3000); return status(); };
  const lineForm = async () => { await TABS.openTab(p, 'Order Line'); await W(1500); await newRow(); await p.selectOption('#idmp-inline-mount [data-col="m_product_id"]', String(PRODUCT)); await W(1500);
    const q = await p.$('#idmp-inline-mount [data-col="qtyentered"]'); await q.fill('1'); await q.evaluate((e) => e.dispatchEvent(new Event('change', { bubbles: true }))); await W(800); };
  // 1. the order and its line: refused
  await newRow(); await p.selectOption('#idmp-inline-mount [data-col="c_bpartner_id"]', BP); await W(1500); FACTS.header = await save();
  FACTS.orderKey = await R(p, () => { const f = [].find.call(document.querySelectorAll('#idmp-form[data-ad-table][data-ad-record]'), (e) => String(e.getAttribute('data-ad-table')).toLowerCase() === 'c_order'); return f ? f.getAttribute('data-ad-record') : null; });
  await lineForm(); FACTS.lineNo = await R(p, () => { const e = [].find.call(document.querySelectorAll('#idmp-inline-mount [data-col="line"]'), (x) => x.offsetParent); return e ? e.value : null; });
  FACTS.refused = await save(); L('order=' + FACTS.orderKey + ' line=' + FACTS.lineNo + ' refused=' + JSON.stringify(FACTS.refused)); await R(p, INST);
  await shoot(p, { id: 'refused_form', beat: 'refused', role: 'GardenWorld Admin', rects: { product_field: await fieldR('m_product_id'), qty_field: await fieldR('qtyentered') }, boxed: ['product_field'], ctx: [] });
  await R(p, INST); await shoot(p, { id: 'refused_status', beat: 'refused', role: 'GardenWorld Admin', rects: { status_line: await statusR() }, boxed: ['status_line'], ctx: [] });
  // 2. Help > About > Errors (the header logo, as legacy)
  await p.click('#idmp-logo'); await W(800); await p.click('#idmp-about [data-about-tab="3"]'); await W(800); await R(p, INST);
  FACTS.about = await R(p, () => { const t = document.querySelector('#idmp-about [data-about-tab="3"]'), s = document.querySelector('#idmp-about [data-about-level]'); return { label: t && t.textContent, level: s && s.value, disabled: s && s.disabled, rows: document.querySelectorAll('#idmp-about [data-about-log] tbody tr').length }; });
  await shoot(p, { id: 'errors_tab', beat: 'errors', role: 'GardenWorld Admin', rects: { errors_label: await R(p, () => window.__R.rc(document.querySelector('#idmp-about [data-about-tab="3"]').getBoundingClientRect())), level_box: await R(p, () => window.__R.rc(document.querySelector('#idmp-about [data-about-level]').getBoundingClientRect())) }, boxed: ['errors_label'], ctx: [] });
  await p.click('#idmp-about [data-about-ok]'); await W(600); L('about ' + JSON.stringify(FACTS.about));
  // 3. the developer turns the SQL lens on (the overlay, as its bookmarklet loads it) and saves again
  await p.addScriptTag({ url: '/devtools/hover/erp_lens.js' }); await p.waitForFunction(() => window.__ERP_LENS && window.SqlLens && window.SqlLens.isOn(), null, { timeout: 30000 }); await W(1000);
  FACTS.again = await save(); await R(p, INST); L('lens on; again=' + JSON.stringify(FACTS.again));
  await shoot(p, { id: 'lens_on', beat: 'lens', role: 'GardenWorld Admin', rects: { lens_title: await R(p, () => window.__R.rc(document.getElementById('erp-lens-title').getBoundingClientRect())) }, boxed: ['lens_title'], ctx: [] });
  await R(p, INST); await shoot(p, { id: 'refused_again', beat: 'lens', role: 'GardenWorld Admin', rects: { status_line: await statusR() }, boxed: ['status_line'], ctx: [] });
  // 4. SQL Doctor: the menu, Run (no check named: the checkup sections, then the rules)
  await R(p, () => { const f = document.getElementById('idmp-menu-filter'); f.value = 'SQL Doctor'; f.dispatchEvent(new Event('input', { bubbles: true })); }); await W(800); await R(p, INST);
  const leaf = () => R(p, () => { const e = [].find.call(document.querySelectorAll('#idmp-tree .idmp-row.leaf'), (x) => x.offsetParent && /^\W*SQL Doctor$/.test(x.textContent.trim())); return e ? window.__R.rc(e.getBoundingClientRect()) : null; });
  await shoot(p, { id: 'menu', beat: 'arrive', role: 'GardenWorld Admin', rects: { leaf_doctor: await leaf() }, boxed: ['leaf_doctor'], ctx: [] });
  await R(p, () => { const e = [].find.call(document.querySelectorAll('#idmp-tree .idmp-row.leaf'), (x) => x.offsetParent && /^\W*SQL Doctor$/.test(x.textContent.trim())); if (e) e.click(); }); await W(1500);
  const n0 = logs.length; await R(p, () => { const b = [].find.call(document.querySelectorAll('.idmp-procpane button'), (x) => /^run$/i.test(x.textContent.trim())); if (b) b.click(); });
  for (let i = 0; i < 300 && !logs.slice(n0).some((t) => /§DOCTOR-CHECKUP/.test(t)); i++) await W(200); await p.waitForSelector('.idmp-procresult .pl-row', { timeout: 60000 }).catch(() => {}); await W(1000); await R(p, INST);
  const rows = () => R(p, () => [].map.call(document.querySelectorAll('.idmp-procresult .pl-row'), (r) => r.textContent));
  const rowR = (re, nth) => R(p, (a) => { const e = window.__R.els('.idmp-procresult .pl-row', a.re)[a.n || 0]; if (!e) return null; e.scrollIntoView({ block: 'center' }); return true; }, { re, n: nth }).then(() => R(p, (a) => { const e = window.__R.els('.idmp-procresult .pl-row', a.re)[a.n || 0]; return e ? window.__R.rc(e.getBoundingClientRect()) : null; }, { re, n: nth }));
  const linkR = (re, label, nth) => R(p, (a) => { const e = window.__R.els('.idmp-procresult .pl-row', a.re)[a.n || 0], l = e && [].find.call(e.querySelectorAll('a.pl-follow'), (x) => x.textContent === a.label); return l ? window.__R.rc(l.getBoundingClientRect()) : null; }, { re, label, n: nth });
  FACTS.checkupRows = await rows(); FACTS.checkupTags = logs.slice(n0).filter((t) => /§DOCTOR-(KERNEL-LOG|RECENT|RUNTIME|CHECKUP)/.test(t)); L('checkup ' + FACTS.checkupTags.join(' | ').slice(0, 900));
  await rowR('^\\[KERNEL-LOG\\]'); await R(p, INST);
  await shoot(p, { id: 'checkup', beat: 'checkup', role: 'GardenWorld Admin', rects: { kernel_row: await rowR('^\\[KERNEL-LOG\\] intact'), runtime_error: await rowR('^\\[RUNTIME\\].*GridTable\\.fireDataStatusEEvent: Error - Product is not on Price List'), inspect_link: await linkR('^\\[RUNTIME\\].*MOrderLine\\.save', 'Inspect') }, boxed: ['kernel_row', 'runtime_error', 'inspect_link'], ctx: [] });
  // 5. Inspect on the refusal made with the lens on (the newest MOrderLine.save line), Run in its dialog
  const n1 = logs.length; await R(p, () => { const r = [].find.call(document.querySelectorAll('.idmp-procresult .pl-row'), (x) => /^\[RUNTIME\].*MOrderLine\.save/.test(x.textContent)); const a = r && r.querySelector('a.pl-follow'); if (a) a.click(); }); await W(1200);
  await R(p, () => { const b = [].find.call(document.querySelectorAll('.idmp-procpane button'), (x) => /^run$/i.test(x.textContent.trim())); if (b) b.click(); });
  for (let i = 0; i < 200 && !logs.slice(n1).some((t) => /§DOCTOR-INSPECT/.test(t)); i++) await W(200); await W(1200); await R(p, INST);
  FACTS.inspect = logs.slice(n1).filter((t) => /§DOCTOR-INSPECT/.test(t)).pop() || null; FACTS.inspectRows = await rows(); L('inspect ' + FACTS.inspect);
  await shoot(p, { id: 'inspect', beat: 'inspect', role: 'GardenWorld Admin', rects: { inspect_summary: await rowR('^\\[INSPECT\\] the lens recorded'), norow_first: await rowR('^\\[INSPECT\\] NO ROW 1:') }, boxed: ['inspect_summary', 'norow_first'], ctx: [] });
  FACTS.panel = await R(p, () => { const pn = document.getElementById('erp-lens-panel'), f = pn && pn.querySelector('.erp-lens-norow[data-rank="1"]'); return pn ? { mode: pn.getAttribute('data-mode'), norow: pn.getAttribute('data-norow'), title: document.getElementById('erp-lens-title').textContent, first: f ? f.textContent : null } : null; });
  await R(p, () => { const f = document.querySelector('#erp-lens-panel .erp-lens-norow[data-rank="1"]'); if (f) f.scrollIntoView({ block: 'nearest' }); }); await R(p, INST);
  await shoot(p, { id: 'lens_panel', beat: 'panel', role: 'GardenWorld Admin', rects: { panel_norow: await R(p, () => { const f = document.querySelector('#erp-lens-panel .erp-lens-norow[data-rank="1"]'); return f ? window.__R.rc(f.getBoundingClientRect()) : null; }), panel_link: await R(p, () => { const a = document.querySelector('#erp-lens-panel .erp-lens-norow[data-rank="1"] a.erp-lens-link'); return a ? window.__R.rc(a.getBoundingClientRect()) : null; }) }, boxed: ['panel_norow', 'panel_link'], ctx: [] });
  L('panel ' + JSON.stringify(FACTS.panel).slice(0, 600));
  // 6. the fix: the product's price, in its own window (Product > Price), the prices copied from Fertilizer #50's row
  FACTS.zoomProduct = await R(p, (id) => window.IdmpHost.zoom(140, 'M_Product_ID', id), PRODUCT); await W(2500);
  await TABS.openTab(p, /^Price$/); await W(1500); await newRow();
  await p.selectOption('#idmp-inline-mount [data-col="m_pricelist_version_id"]', VERSION); await W(800);
  for (const [c, v] of [['pricelist', FACTS.like.pricelist], ['pricestd', FACTS.like.pricestd], ['pricelimit', FACTS.like.pricelimit]]) { const q = await p.$('#idmp-inline-mount [data-col="' + c + '"]:visible'); await q.fill(String(v)); await q.evaluate((e) => e.dispatchEvent(new Event('change', { bubbles: true }))); }
  await W(600); await R(p, INST);
  await shoot(p, { id: 'fix', beat: 'fix', role: 'GardenWorld Admin', rects: { version_field: await fieldR('m_pricelist_version_id'), price_fields: [await fieldR('pricelist'), await fieldR('pricestd'), await fieldR('pricelimit')] }, boxed: ['version_field', 'price_fields'], ctx: [] });
  const nf = logs.length; FACTS.fixSaved = await save(); FACTS.fixPersist = logs.slice(nf).find((t) => /§CRUD-PERSIST key=m_productprice/.test(t)) || null;
  FACTS.priced = await R(p, (id) => { const r = window.__crud.withModelTrx((q) => q('SELECT count(*) AS n FROM m_productprice WHERE m_pricelist_version_id=104 AND m_product_id=' + id)); return r && r[0] ? Number(r[0].n) : null; }, PRODUCT);
  L('fix saved=' + JSON.stringify(FACTS.fixSaved) + ' rows=' + FACTS.priced + ' ' + FACTS.fixPersist);
  // 7. the same line again: saved
  FACTS.zoomOrder = await R(p, (k) => window.IdmpHost.zoom(143, 'C_Order_ID', k), FACTS.orderKey); await W(2500);
  await lineForm(); const nr = logs.length; FACTS.retry = await save(); FACTS.retryPersist = logs.slice(nr).find((t) => /§CRUD-PERSIST key=c_orderline/.test(t)) || null;
  FACTS.saved = await R(p, (id) => { const r = window.__crud.withModelTrx((q) => q('SELECT count(*) AS n FROM c_orderline WHERE m_product_id=' + id)); return r && r[0] ? Number(r[0].n) : null; }, PRODUCT);
  await R(p, INST);
  await shoot(p, { id: 'retry', beat: 'retry', role: 'GardenWorld Admin', rects: { status_line: await statusR() }, boxed: ['status_line'], ctx: [] });
  L('retry ' + JSON.stringify(FACTS.retry) + ' saved=' + FACTS.saved + ' ' + FACTS.retryPersist);
  FACTS.errors = errs.slice(0, 5); fs.writeFileSync(path.join(OUT, 'page.json'), JSON.stringify(FACTS, null, 1)); fs.writeFileSync(PLANF, JSON.stringify(PLAN, null, 1));
  await ctx.close(); srv.close();
  const story = FACTS.unpriced === '0' && FACTS.refused.err === '1' && FACTS.again.err === '1' && /verdict=NOROW/.test(FACTS.inspect || '') && FACTS.priced === 1 && FACTS.retry.err !== '1' && FACTS.saved >= 1;
  L('VERDICT story=' + (story ? 'AS-EXPECTED' : 'UNEXPECTED') + ' shots_bad=' + bad + ' page_errors=' + errs.length);
  fs.writeFileSync(path.join(OUT, 'shoot.log'), LOG.join('\n') + '\n'); process.exit(bad || !story ? 1 : 0);
})().catch((e) => { L('CRASH ' + (e && e.stack || e)); fs.writeFileSync(path.join(OUT, 'shoot.log'), LOG.join('\n') + '\n'); process.exit(3); });
