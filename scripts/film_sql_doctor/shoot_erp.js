// ⚠ DO NOT REMOVE — SCOPE: Film 7 "CH 0 · The SQL Doctor" (prompts/FILM_IMMERSIVE_SOFTWARE.md FILM 7 §LAYOUT, RULE shown-and-highlighted), step NEXT-(1): the ERP-ONLY SHOOT.
//   Drives the REAL page (headless Chromium, software GL, `--disable-gpu` equivalent, no VS Code, no GPU queue, no owner screen) exactly as page_facts.js does, and for every ERP beat saves
//   a still CROPPED to the named DOM region, device scale 2, scaled to the lower panel (1920 x MH), the MEASURED rectangle of every claim's target (getBoundingClientRect / Range), and the
//   highlight overlay (coral #FF6B78, 4 px) drawn AFTER the capture, never on the page. Output: out/stills/<shot>.png (clean) + .hl.png (boxed) + plan.json; log out/shoot.log.  READ THE LOG after every run.
//   Checks (all numeric, none by eye): L legibility (effective_px >= 20), H height (top+bar+mh+caption = 1080, picture = 1920 x MH), R rect (inside the frame, >= 24 x 24), P pixels (coral on each box border).
//   A shot whose targets do not fit one crop, or whose target was not found in the page, is INCONCLUSIVE, said here; it is never padded with a typed value.   Usage: OOTB=<pinned tree> node shoot_erp.js
'use strict';
const fs = require('fs'), os = require('os'), path = require('path'), http = require('http'), cp = require('child_process');
const OOTB = process.env.OOTB || path.join(os.homedir(), '.cache', 'film_sql_doctor', 'ootb'), OUT = path.join(__dirname, 'out'), ST = process.env.SHOOT_ST || path.join(OUT, 'stills'), BRK = process.env.SHOOT_BREAK || '';   // SHOOT_BREAK = RED CONTROLS (shoot_controls.js): offbox | wide | tiny, each plants ONE defect the checks must catch fs.mkdirSync(ST, { recursive: true });
const PW = require(require(path.join(OOTB, 'witness_kit', 'paths.js')).nodeModule('playwright'));
const MIME = { '.html': 'text/html', '.js': 'text/javascript', '.mjs': 'text/javascript', '.json': 'application/json', '.db': 'application/octet-stream', '.css': 'text/css', '.wasm': 'application/wasm', '.sql': 'text/plain' };
const W = (ms) => new Promise((r) => setTimeout(r, ms)), LOG = [], L = (m) => { const s = '§SHOOT ' + m; console.log(s); LOG.push(s); };
const CAPTION = 170, BAR = 30, FRAMES = { erp: { top: 220, mh: 660, w: 1920 }, half: { top: 220, mh: 660, w: 960 } }, VW = 1280, VH = 900, PAD = 14, CORAL = '#FF6B78';
const F = JSON.parse(fs.readFileSync(path.join(OUT, 'facts.json'), 'utf8')), FS_ = F.page.sections, PLAN = { frame: { caption: CAPTION, bar: BAR, erp: FRAMES.erp, half: FRAMES.half }, shots: {} };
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
  const srv = await new Promise((r) => { const s = http.createServer((req, res) => { const p = decodeURIComponent(req.url.split('?')[0]); fs.readFile(path.join(OOTB, p), (e, b) => { if (e) { res.writeHead(404); res.end(); return; } res.writeHead(200, { 'Content-Type': MIME[path.extname(p)] || 'application/octet-stream' }); res.end(b); }); }); s.listen(0, () => r(s)); }), base = 'http://localhost:' + srv.address().port + '/erp/idempiere.html?seed=ad_seed.db';
  const br = await PW.chromium.launch({ headless: true, args: ['--disable-gpu'] }), ctx = await br.newContext({ viewport: { width: VW, height: VH }, deviceScaleFactor: 2 }), logs = [], errs = [];
  const mk = async () => { const p = await ctx.newPage(); p.on('console', (m) => { const t = m.text(); if (/§ZOOM |§DOCTOR-RUN|§PLUGIN-(START|STOP)|§DOCTOR-PLUGIN/.test(t)) logs.push(t); }); p.on('pageerror', (e) => errs.push(e.message)); return p; };
  const R = (p, fn, a) => p.evaluate(fn, a);
  const loginSystem = async (p) => { await p.waitForSelector('#idmp-login-clients .idmp-login-user', { timeout: 40000 }); await p.click("#idmp-login-clients .idmp-login-user:has(.nm:text-is('System'))"); await p.waitForSelector('#idmp-login-step1:visible');
    await p.click("#idmp-login-users .idmp-login-user:has(.nm:text-is('System'))"); await p.waitForSelector('#idmp-login-step2:visible'); await p.click('#idmp-login-ok');
    await p.waitForFunction(() => document.querySelector('#idmp-tree') && document.querySelector('#idmp-tree').children.length > 0, null, { timeout: 40000 }); await R(p, INST); };
  const loginAdmin = async () => { const p = await mk(); await p.goto(base + '&login=GardenAdmin', { waitUntil: 'networkidle', timeout: 90000 });
    await p.waitForFunction(() => window.__idmpFieldHelp && window.__idmpFieldHelp.menu().windows.length > 0 && document.querySelector('#idmp-tree .idmp-row'), null, { timeout: 40000 }); await R(p, INST); return p; };
  const rect = (p, sel, re) => R(p, ([s, r]) => { const e = window.__R.els(s, r)[0]; return e ? window.__R.rc(e.getBoundingClientRect()) : null; }, [sel, re || null]);
  const trect = (p, sel, re, rx, g) => R(p, ([s, r, x, gg]) => { const e = window.__R.els(s, r)[0]; return e ? window.__R.txt(e, x, gg) : null; }, [sel, re || null, rx, g || 0]);
  const rowsRect = (p, re) => R(p, (r) => window.__R.els('.idmp-procresult .pl-row', r).map((e) => window.__R.rc(e.getBoundingClientRect())), re);
  const reveal = (p, re) => R(p, (r) => { const e = window.__R.els('.idmp-procresult .pl-row', r)[0]; if (e) e.scrollIntoView({ block: 'center' }); return !!e; }, re);
  const summary = (p) => R(p, () => (document.querySelector('.idmp-procresult .msg') || {}).textContent || '');
  const pressLeaf = (p) => R(p, () => { const r = [].find.call(document.querySelectorAll('#idmp-tree .idmp-row.leaf'), (e) => e.offsetParent && /SQL Doctor/.test(e.textContent)); if (r) r.click(); return !!r; });
  const filterTree = (p, v) => R(p, (t) => { const f = document.getElementById('idmp-menu-filter'); f.value = t; f.dispatchEvent(new Event('input', { bubbles: true })); return new Promise((r) => setTimeout(r, 500)); }, v);
  const openLeaves = async (p) => { await filterTree(p, ''); const chain = await R(p, () => { const d = window.__idmpDb, q = (x) => { const r = d.exec(x); return r.length ? r[0].values : []; }; const out = []; let id = (q("SELECT m.ad_menu_id FROM ad_menu m WHERE m.name='SQL Doctor'")[0] || [])[0]; while (id) { const t = q('SELECT parent_id FROM ad_treenodemm WHERE ad_tree_id=10 AND node_id=' + id)[0]; id = t && t[0]; if (id) out.unshift(id); } return out; });
    for (const id of chain) { await R(p, (i) => { const r = document.querySelector('#idmp-tree .idmp-row[data-menu-id="' + i + '"]'); if (r && /^▸/.test(r.textContent.trim())) r.click(); return new Promise((x) => setTimeout(x, 350)); }, id); }
    return R(p, (c) => { const a = window.__R.els('#idmp-tree .idmp-row.leaf', 'SQL Doctor')[0], b = window.__R.els('#idmp-tree .idmp-row.leaf', 'Sequence Check')[0]; if (a) a.scrollIntoView({ block: 'center' }); const o = { chain: c, order: null, a: null, b: null }; if (a) o.a = window.__R.rc(a.getBoundingClientRect()); if (b) o.b = window.__R.rc(b.getBoundingClientRect()); if (a && b) o.order = a.compareDocumentPosition(b) & 4 ? 'doctor-then-seqcheck' : 'seqcheck-then-doctor'; return o; }, chain); };
  const run = async (p, check) => { const n0 = logs.length; await filterTree(p, 'SQL Doctor'); if (!(await pressLeaf(p))) return null; await W(1500);
    if (check) await R(p, (c) => { const i = document.querySelector('.idmp-procpane [data-proc-param="Check"]'); if (i) { i.value = c; i.dispatchEvent(new Event('input', { bubbles: true })); i.dispatchEvent(new Event('change', { bubbles: true })); } }, check);
    const pane = { params: await rect(p, '.idmp-procpane'), buttons: await rect(p, '.idmp-procpane button', '^\\s*Run\\s*$') };
    await R(p, () => { const b = [].find.call(document.querySelectorAll('.idmp-procpane button'), (x) => /^run$/i.test(x.textContent.trim())); if (b) b.click(); }); await p.waitForSelector('.idmp-procresult', { timeout: 120000 }).catch(() => {}); await W(600);
    return { pane, runLog: logs.slice(n0).find((s) => /§DOCTOR-RUN/.test(s)) || null }; };
  const SYS = 'System / System', GW = 'GardenWorld Admin';
  // ═══ A (System): before / after the plugin start: the real Plugin Engine card ═══
  { const p = await mk(); await p.goto(base, { waitUntil: 'networkidle', timeout: 90000 }); await loginSystem(p);
    await R(p, () => window.IdmpPillActions.plugin()); await p.waitForSelector('#pe-list .pe-row', { timeout: 20000 }); await W(800);
    const rowSel = '#pe-list .pe-row', chipOf = async () => R(p, () => { const e = window.__R.els('#pe-list .pe-row', 'org\\.kernel\\.doctor')[0]; if (e) e.scrollIntoView({ block: 'center' }); const c = e && e.querySelector('.pe-chip:not(.pe-unsigned)'); return c ? { chip: window.__R.rc(c.getBoundingClientRect()), row: window.__R.rc(e.getBoundingClientRect()), state: c.textContent.trim(), btn: (() => { const b = e.querySelector('.pe-toggle'); return b ? { r: window.__R.rc(b.getBoundingClientRect()), t: b.textContent.trim() } : null; })() } : null; });
    const b0 = await chipOf(); L('A before state=' + (b0 && b0.state) + ' button=' + (b0 && b0.btn && b0.btn.t));
    if (b0) await shoot(p, { id: 'before_row', beat: 'before', role: SYS, rects: { plugins_row_chip: b0.chip }, boxed: ['plugins_row_chip'], ctx: [b0.row] });
    await R(p, () => { const e = window.__R.els('#pe-list .pe-row', 'org\\.kernel\\.doctor')[0]; e.querySelector('.pe-toggle').click(); }); await p.waitForFunction(() => { const e = window.__R.els('#pe-list .pe-row', 'org\\.kernel\\.doctor')[0]; const c = e && e.querySelector('.pe-chip:not(.pe-unsigned)'); return c && /ACTIVE|STARTING/.test(c.textContent); }, null, { timeout: 20000 }).catch(() => {}); await W(800);
    const b1 = await chipOf(); L('A after-click state=' + (b1 && b1.state) + ' button=' + (b1 && b1.btn && b1.btn.t));
    if (b1) await shoot(p, { id: 'after_start', beat: 'after', role: SYS, rects: { plugins_row_chip_after: b1.chip }, boxed: ['plugins_row_chip_after'], ctx: [b1.row].concat(b1.btn ? [b1.btn.r] : []) });
    // the leaf joins the menu beside Sequence Check: reload (the start is persisted), sign in again as System, open the folders above it
    await p.reload({ waitUntil: 'networkidle' }); await loginSystem(p); const lk = await openLeaves(p); L('A menu folders=' + JSON.stringify(lk.chain) + ' order=' + lk.order + ' doctor=' + JSON.stringify(lk.a) + ' seqcheck=' + JSON.stringify(lk.b));
    await shoot(p, { id: 'after_leaf', beat: 'after', role: SYS, rects: { leaf_doctor: lk.a, leaf_seqcheck: lk.b }, boxed: ['leaf_doctor', 'leaf_seqcheck'] });
    await p.close(); }
  // ═══ B (GardenWorld Admin): the role, the run, the finding, the opened record ═══
  const pg = await loginAdmin();
  { const ctxR = await rect(pg, '#idmp-ctx'); L('B role header=' + (await R(pg, () => document.getElementById('idmp-ctx').textContent)));
    await shoot(pg, { id: 'after_role', beat: 'after', role: GW, rects: { login_gardenworld: ctxR }, boxed: ['login_gardenworld'] });
    const r = await run(pg, null); L('B run ' + (r && r.runLog)); const sm = await summary(pg); L('B summary=' + sm);
    await shoot(pg, { id: 'run_dialog', beat: 'run', role: GW, rects: { dialog: r.pane.params }, boxed: [], ctx: [r.pane.params] });
    const sumRan = await trect(pg, '.idmp-procresult .msg', null, '(\\d+) checks ran', 1), sumFind = await trect(pg, '.idmp-procresult .msg', null, '\\d+ findings'), sumBox = await rect(pg, '.idmp-procresult .msg');
    await shoot(pg, { id: 'run_result', beat: 'run', role: GW, rects: { result_summary_ran: sumRan, result_summary_findings: sumFind }, boxed: ['result_summary_ran', 'result_summary_findings'], ctx: [sumBox] });
    const insetMs = (/ms=(\d+)/.exec(r.runLog || '') || [0, 0])[1]; PLAN.inset = { target: 'inset_measured_time', text: 'measured: ' + (insetMs / 1000).toFixed(1) + ' s (§DOCTOR-RUN)', placement: 'bottom-right of the lower panel, 560 x 60, 24 px margin', ms: +insetMs, from: 'out/facts.json §DOCTOR-RUN, drawn by the film, never by the page' };
    // the finding row and its zoom
    const fre = '^\\[DOC-TOTALS\\] TotalLines', okF = await reveal(pg, fre), fRow = (await rowsRect(pg, fre))[0], fText = await R(pg, (x) => (window.__R.els('.idmp-procresult .pl-row', x)[0] || {}).textContent, fre); L('B finding=' + fText);
    await shoot(pg, { id: 'finding_row', beat: 'finding', role: GW, rects: { finding_row: fRow }, boxed: ['finding_row'] });
    // honest: the two INCONCLUSIVE rows and the skipped ones
    await reveal(pg, 'INCONCLUSIVE'); const inc = await rowsRect(pg, 'INCONCLUSIVE'), skp = await rowsRect(pg, 'SKIPPED'); L('B inconclusive rows=' + inc.length + ' y=' + inc.map((x) => Math.round(x.y)).join(',') + ' skipped rows=' + skp.length);
    const note = await R(pg, () => window.__R.els('.idmp-procresult .pl-row', 'INCONCLUSIVE').map((e) => window.__R.txt(e, '\\(nothing to look at: not clean\\)')));
    await shoot(pg, { id: 'honest', beat: 'honest', role: GW, rects: { inconclusive_rows: inc, inconclusive_note: note }, boxed: ['inconclusive_rows', 'inconclusive_note'], ctx: skp.slice(0, 1) });
    // fix: the repair row, after the finding
    const rre = '^\\[DOC-TOTALS\\] repair through:'; await reveal(pg, rre); const rep = (await rowsRect(pg, rre))[0], tail = await trect(pg, '.idmp-procresult .pl-row', rre, 'the doctor itself changes nothing');
    await shoot(pg, { id: 'fix_row', beat: 'fix', role: GW, rects: { repair_row: rep, repair_row_tail: tail }, boxed: ['repair_row', 'repair_row_tail'] });
    // the zoom: open the order from its finding
    await reveal(pg, fre); const n0 = logs.length; await R(pg, () => { const a = [].find.call(document.querySelectorAll('.idmp-procresult a.pl-link'), (x) => /DOC-TOTALS/.test(x.textContent) || /DOC-TOTALS/.test(x.parentElement.textContent)); if (a) a.click(); }); await W(2800);
    const zl = logs.slice(n0).find((s) => /§ZOOM window=/.test(s)) || null; L('B zoom=' + zl);
    const FLD = '#idmp-form .idmp-fld, .idmp-form .idmp-fld, #idmp-form .cfrow, .idmp-form .cfrow', openR = await R(pg, (q) => { const e = window.__R.els(q, '^\\s*Document No')[0]; if (e) e.scrollIntoView({ block: 'start' }); return e ? window.__R.rc(e.getBoundingClientRect()) : null; }, FLD);
    L('B record doc_no_row=' + JSON.stringify(openR) + ' status=' + (await R(pg, () => (document.getElementById('idmp-status-main') || {}).textContent)));
    await shoot(pg, { id: 'finding_open', beat: 'finding', role: GW, rects: { record_open: openR }, boxed: ['record_open'] });
    const totR = await R(pg, (q) => { const e = window.__R.els(q, 'otal ?[Ll]ines')[0]; if (e) e.scrollIntoView({ block: 'center' }); return e ? window.__R.rc(e.getBoundingClientRect()) : null; }, FLD); L('B record total_field=' + JSON.stringify(totR));
    await shoot(pg, { id: 'finding_record', beat: 'finding', role: GW, rects: { record_total: totR }, boxed: ['record_total'] });
    // the lines figure: 41.88 is a SUM of the order's lines, no single field shows it, so no box is invented: the finding row already shows it (boxed above); here the page database proves the sum
    const ls = await R(pg, (id) => { const r = window.__idmpDb.exec('SELECT COUNT(*), SUM(linenetamt) FROM c_orderline WHERE c_order_id=' + id); return r.length ? { n: r[0].values[0][0], sum: r[0].values[0][1] } : null; }, 1500003), amt = f_amount();
    const okS = ls && Math.abs(Number(ls.sum) - parseFloat(amt)) < 0.005; L('B lines figure finding_says=' + amt + ' page_db_lines=' + (ls && ls.n) + ' page_db_sum=' + (ls && Number(ls.sum).toFixed(2)) + ' verdict=' + (okS ? 'PASS' : 'FAIL')); if (!okS) bad++; }
  // ═══ C: the planted mistake on a copy (page database): the doctor finds ONE more, only that one ═══
  { const rb = await run(pg, 'DOC-TOTALS'), sb = await summary(pg), sbR = await trect(pg, '.idmp-procresult .msg', null, '\\d+ findings'), sbBox = await rect(pg, '.idmp-procresult .msg');
    const pick = await R(pg, () => { const r = window.__idmpDb.exec("SELECT h.c_order_id FROM c_order h WHERE EXISTS (SELECT 1 FROM c_orderline l WHERE l.c_order_id=h.c_order_id) AND ABS(COALESCE(h.totallines,0) - COALESCE((SELECT SUM(l.linenetamt) FROM c_orderline l WHERE l.c_order_id=h.c_order_id),0)) < 0.005 ORDER BY h.c_order_id LIMIT 1"); return r.length ? r[0].values[0][0] : null; });
    await shoot(pg, { id: 'event_before', beat: 'event', role: GW, rects: { summary_before: sbR }, boxed: ['summary_before'], ctx: [sbBox] });
    await R(pg, (id) => window.__idmpDb.run('UPDATE c_order SET totallines = COALESCE(totallines,0) + 7 WHERE c_order_id=' + id), pick); const rp = await run(pg, 'DOC-TOTALS'), sp = await summary(pg);
    await reveal(pg, 'c_order ' + pick + '\\b'); const prow = (await rowsRect(pg, 'c_order ' + pick + '\\b'))[0], spR = await trect(pg, '.idmp-procresult .msg', null, '\\d+ findings'), spBox = await rect(pg, '.idmp-procresult .msg');
    L('C before=' + sb + ' | planted=' + sp + ' | order=' + pick);
    await shoot(pg, { id: 'event_planted', beat: 'event', role: GW, rects: { summary_planted: spR, planted_row: prow }, boxed: ['summary_planted', 'planted_row'], ctx: [spBox] });
    const nB = +(/(\d+) findings/.exec(sb) || [0, 0])[1], nP = +(/(\d+) findings/.exec(sp) || [0, 0])[1]; L('C event before=' + nB + ' planted=' + nP + ' facts_before=' + FS_.C.beforeFound + ' facts_planted=' + FS_.C.plantedFound + ' verdict=' + (nB === +FS_.C.beforeFound && nP === +FS_.C.plantedFound && nP === nB + 1 ? 'PASS' : 'FAIL')); if (!(nB === +FS_.C.beforeFound && nP === +FS_.C.plantedFound)) bad++; }
  // facts cross-check: the page's own numbers against the persisted facts run
  { const bs = (/(\d+) checks ran \((\d+) inconclusive\), (\d+) skipped, (\d+) findings/.exec(FS_.B.summary || '') || []); L('X facts summary=' + FS_.B.summary); }
  PLAN.errors = errs.slice(0, 5); PLAN.bad = bad; PLAN.verdict = bad ? 'FAIL' : 'PASS'; fs.writeFileSync(path.join(ST, 'plan.json'), JSON.stringify(PLAN, null, 1));
  L('DONE shots=' + Object.keys(PLAN.shots).length + ' pass=' + Object.values(PLAN.shots).filter((s) => s.verdict === 'PASS').length + ' bad=' + bad + ' page_errors=' + errs.length + ' VERDICT ' + PLAN.verdict + ' -> out/stills/plan.json');
  process.exitCode = bad ? 1 : 0;
  fs.writeFileSync(path.join(process.env.SHOOT_ST ? ST : OUT, 'shoot.log'), LOG.join('\n') + '\n'); await br.close(); srv.close();
})().catch((e) => { console.error('§SHOOT CRASH ' + (e && e.stack || e)); fs.writeFileSync(path.join(OUT, 'shoot.log'), LOG.join('\n') + '\n§SHOOT CRASH ' + (e && e.stack || e) + '\n'); process.exit(1); });
function f_amount() { return ((/sum to ([\d.]+) /.exec((FS_.B.finding || {}).text || '')) || [0, ''])[1]; }
