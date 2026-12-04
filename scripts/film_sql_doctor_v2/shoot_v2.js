// ⚠ DO NOT REMOVE — SCOPE: Film 7 v2 "The Flying Doctor" (prompts/FILM_IMMERSIVE_SOFTWARE.md FILM 7 v2 SCRIPT; v1's §LAYOUT and RULE shown-and-highlighted unchanged): the ERP SHOOT, in two PHASES on ONE persistent browser profile
//   (PHASE=before: the planted bug runs - find, Blame, Prove NOT OK;  PHASE=after: after the fix in VS Code + a reload - Prove OK). v1's shoot() below is reused unchanged.
//   Drives the REAL page (headless Chromium, software GL, `--disable-gpu` equivalent, no VS Code, no GPU queue, no owner screen) exactly as page_facts.js does, and for every ERP beat saves
//   a still CROPPED to the named DOM region, device scale 2, scaled to the lower panel (1920 x MH), the MEASURED rectangle of every claim's target (getBoundingClientRect / Range), and the
//   highlight overlay (coral #FF6B78, 4 px) drawn AFTER the capture, never on the page. Output: out/stills/<shot>.png (clean) + .hl.png (boxed) + plan.json; log out/shoot.log.  READ THE LOG after every run.
//   Checks (all numeric, none by eye): L legibility (effective_px >= 20), H height (top+bar+mh+caption = 1080, picture = 1920 x MH), R rect (inside the frame, >= 24 x 24), P pixels (coral on each box border).
//   A shot whose targets do not fit one crop, or whose target was not found in the page, is INCONCLUSIVE, said here; it is never padded with a typed value.   Usage: OOTB=<pinned tree> node shoot_erp.js
'use strict';
const fs = require('fs'), os = require('os'), path = require('path'), http = require('http'), cp = require('child_process');
const OOTB = process.env.OOTB || path.join(os.homedir(), '.cache', 'film_sql_doctor', 'ootb_v2'), PHASE = process.env.PHASE || 'before', OUT = path.join(__dirname, 'out'), ST = process.env.SHOOT_ST || path.join(OUT, 'stills'), BRK = process.env.SHOOT_BREAK || '';   // SHOOT_BREAK = RED CONTROLS (shoot_controls.js): offbox | wide | tiny, each plants ONE defect the checks must catch fs.mkdirSync(ST, { recursive: true });
fs.mkdirSync(ST, { recursive: true });   // (in v1 this call sat inside the comment above and never ran)
const PW = require(require(path.join(OOTB, 'witness_kit', 'paths.js')).nodeModule('playwright'));
const MIME = { '.html': 'text/html', '.js': 'text/javascript', '.mjs': 'text/javascript', '.json': 'application/json', '.db': 'application/octet-stream', '.css': 'text/css', '.wasm': 'application/wasm', '.sql': 'text/plain' };
const W = (ms) => new Promise((r) => setTimeout(r, ms)), LOG = [], L = (m) => { const s = '§SHOOT ' + m; console.log(s); LOG.push(s); };
const CAPTION = 170, BAR = 30, FRAMES = { erp: { top: 220, mh: 660, w: 1920 }, half: { top: 220, mh: 660, w: 960 } }, VW = 1280, VH = 900, PAD = 14, CORAL = '#FF6B78';
const PLANF = path.join(ST, 'plan.json'), PLAN = fs.existsSync(PLANF) && PHASE === 'after' ? JSON.parse(fs.readFileSync(PLANF, 'utf8')) : { frame: { caption: CAPTION, bar: BAR, erp: FRAMES.erp, half: FRAMES.half }, shots: {} };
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
  // no-store: a reload must fetch the file VS Code just saved (the browser cache never serves the old code); service workers BLOCKED for the same reason (trap 7: an old worker serves old code)
  const srv = await new Promise((r) => { const s = http.createServer((req, res) => { const p = decodeURIComponent(req.url.split('?')[0]); fs.readFile(path.join(OOTB, p), (e, b) => { if (e) { res.writeHead(404); res.end(); return; } res.writeHead(200, { 'Content-Type': MIME[path.extname(p)] || 'application/octet-stream', 'Cache-Control': 'no-store' }); res.end(b); }); }); s.listen(Number(process.env.PORT || 8471), () => r(s)); }), base = 'http://localhost:' + srv.address().port + '/erp/idempiere.html?seed=ad_seed.db';
  const PROF = path.join(OUT, 'chrome_profile'); if (PHASE === 'before') fs.rmSync(PROF, { recursive: true, force: true });
  const ctx = await PW.chromium.launchPersistentContext(PROF, { headless: true, args: ['--disable-gpu'], viewport: { width: VW, height: VH }, deviceScaleFactor: 2, serviceWorkers: 'block' }), logs = [], errs = [];
  const mk = async () => { const p = await ctx.newPage(); p.on('console', (m) => { const t = m.text(); if (/§DOCTOR-|§PROC-FOLLOWUP|§MODEL-AFTER-SAVE|§CRUD|§ZOOM /.test(t)) logs.push(t); }); p.on('pageerror', (e) => errs.push(e.message)); return p; };
  const R = (p, fn, a) => p.evaluate(fn, a);
  const FACTS = { phase: PHASE, tree: cp.spawnSync('git', ['-C', OOTB, 'rev-parse', '--short', 'HEAD'], { encoding: 'utf8' }).stdout.trim(), line47: fs.readFileSync(path.join(OOTB, 'erp', 'model_invoice.js'), 'utf8').split('\n')[46].trim() };
  L('phase=' + PHASE + ' tree=' + FACTS.tree + ' line47=' + JSON.stringify(FACTS.line47));
  if (PHASE === 'before') {   // the administrator starts the plugin once (System), as in v1
    const t0 = Date.now(), p = await mk(); await p.goto(base, { waitUntil: 'networkidle', timeout: 180000 }); await p.waitForSelector('#idmp-login-clients .idmp-login-user', { timeout: 150000 });   // a FRESH profile loads the whole seed + wasm (no cache, no-store): 40 s timed out twice under load (2026-12-04)
    L('first page ready ms=' + (Date.now() - t0));
    await p.click("#idmp-login-clients .idmp-login-user:has(.nm:text-is('System'))"); await p.waitForSelector('#idmp-login-step1:visible'); await p.click("#idmp-login-users .idmp-login-user:has(.nm:text-is('System'))"); await p.waitForSelector('#idmp-login-step2:visible'); await p.click('#idmp-login-ok');
    await p.waitForFunction(() => document.querySelector('#idmp-tree') && document.querySelector('#idmp-tree').children.length > 0, null, { timeout: 40000 });
    await R(p, async () => { await window.PluginEngine._reg().startBundle('org.kernel.doctor'); await window.PluginEngine.persist(); }); await p.close(); }
  const p = await mk(); await p.goto(base + '&login=GardenAdmin', { waitUntil: 'networkidle', timeout: 90000 });
  await p.waitForFunction(() => window.__idmpFieldHelp && document.querySelector('#idmp-tree .idmp-row'), null, { timeout: 40000 }).catch(async () => { const u = await p.$('#idmp-login-users .idmp-login-user:not(.disabled)'); if (u) { await u.click(); const o = await p.$('#idmp-login-ok'); if (o) await o.click(); } await p.waitForFunction(() => window.__idmpFieldHelp && document.querySelector('#idmp-tree .idmp-row'), null, { timeout: 40000 }); });
  await R(p, INST);
  if (PHASE === 'before') {   // a Draft invoice and ONE line, saved through the page's own save path (the seed's GardenWorld invoices are all Completed; SQL_DOCTOR.md §D11.21 RESULT). The LINE save runs the planted line 47.
    const apply = (op) => R(p, (o) => new Promise((res) => { window.__crud.withSidecar(() => { const d0 = window.__crud.kernelDb(), n0 = d0.exec('SELECT COALESCE(MAX(id),0) FROM kernel_ops')[0].values[0][0]; window.__crud.applyOp(o);
      let k = 0; const t = setInterval(() => { const n = window.__crud.kernelDb().exec('SELECT COALESCE(MAX(id),0) FROM kernel_ops')[0].values[0][0]; if (n > n0 || ++k > 150) { clearInterval(t); setTimeout(() => res({ first: n0 + 1, last: n }), 300); } }, 100); }); }), op);
    const tpl = await R(p, () => { const one = (s) => { const r = window.__idmpDb.exec(s); if (!r.length) return null; const o = {}; r[0].columns.forEach((c, i) => { o[c.toLowerCase()] = r[0].values[0][i]; }); return o; }; return { h: one('SELECT * FROM c_invoice WHERE c_invoice_id=100'), l: one('SELECT * FROM c_invoiceline WHERE c_invoice_id=100 ORDER BY c_invoiceline_id LIMIT 1') }; });
    const strip = (o, drop) => { const c = {}; Object.keys(o).forEach((k) => { if (drop.indexOf(k) < 0 && o[k] != null) c[k] = o[k]; }); return c; };
    const hf = Object.assign(strip(tpl.h, ['c_invoice_id', 'c_invoice_uu', 'documentno', 'created', 'updated', 'dateprinted', 'ref_invoice_id', 'reversal_id', 'c_payment_id', 'c_cashline_id']), { docstatus: 'DR', docaction: 'CO', processed: 'N', posted: 'N', ispaid: 'N', totallines: 0, grandtotal: 0, documentno: 'FLY-1' });
    const ch = await apply({ op_type: 'CRUD_CREATE', key: 'c_invoice', table: 'c_invoice', verb: 'create', fields: hf, stdDefaults: { actor: 100, clientId: 11, orgId: hf.ad_org_id || 11 } });
    // the header's key = -<its OWN kernel_ops row id>, found by its document number (the login commits rows of its own at the same time: "the newest row" is not the header; a race seen 2026-12-04)
    const rowOf = (sql) => R(p, (q) => new Promise((res) => { let k = 0; const t = setInterval(() => { const r = window.__crud.kernelDb().exec(q); if ((r.length && r[0].values.length) || ++k > 150) { clearInterval(t); res(r.length && r[0].values.length ? r[0].values[0][0] : null); } }, 100); }), sql);
    const hid = await rowOf("SELECT id FROM kernel_ops WHERE op_type='CRUD_CREATE' AND json_extract(parameters,'$.table')='c_invoice' AND json_extract(parameters,'$.fields.documentno')='FLY-1' ORDER BY id DESC LIMIT 1");
    FACTS.invoice = -hid; L('header row id=' + hid + ' (by its document number) apply=' + JSON.stringify(ch));
    const lf = Object.assign(strip(tpl.l, ['c_invoiceline_id', 'c_invoiceline_uu', 'created', 'updated', 'c_invoice_id', 'm_inoutline_id', 'c_orderline_id', 'processed']), { c_invoice_id: FACTS.invoice, processed: 'N' });
    const sv = await apply({ op_type: 'CRUD_CREATE', key: 'c_invoiceline', table: 'c_invoiceline', verb: 'create', fields: lf, stdDefaults: { actor: 100, clientId: 11, orgId: lf.ad_org_id || 11 } });
    const lid = await rowOf("SELECT id FROM kernel_ops WHERE op_type='CRUD_CREATE' AND json_extract(parameters,'$.table')='c_invoiceline' AND json_extract(parameters,'$.fields.c_invoice_id')=" + FACTS.invoice + ' ORDER BY id DESC LIMIT 1'); await W(800);
    FACTS.line = { linenetamt: lf.linenetamt, rows: sv, row_id: lid, after_save: logs.filter((t) => /§MODEL-AFTER-SAVE table=c_invoiceline/.test(t)).slice(-1)[0] || null };
    L('draft invoice=' + FACTS.invoice + ' line rows=' + JSON.stringify(sv) + ' ' + FACTS.line.after_save);
  } else FACTS.invoice = JSON.parse(fs.readFileSync(path.join(OUT, 'page_before.json'), 'utf8')).invoice;
  const filterTree = (v) => R(p, (t) => { const f = document.getElementById('idmp-menu-filter'); f.value = t; f.dispatchEvent(new Event('input', { bubbles: true })); return new Promise((r) => setTimeout(r, 500)); }, v);
  // ARRIVE (v2 edit 1, owner 2026-12-04): how the user gets to the doctor - the menu filtered on its name (still `menu`), then its process dialog with the check chosen (still `dialog`)
  const runDoctor = async (arrive) => { const n0 = logs.length; await filterTree('SQL Doctor'); await R(p, INST);
    const leafRe = '^(?!.*(Blame|Prove)).*SQL Doctor', leaf = async (re) => R(p, (r) => { const e = [].find.call(document.querySelectorAll('#idmp-tree .idmp-row.leaf'), (x) => x.offsetParent && new RegExp(r).test(x.textContent)); return e ? window.__R.rc(e.getBoundingClientRect()) : null; }, re);   // the leaf's text carries its icon: the same match as the click below
    if (arrive) await shoot(p, { id: 'menu', beat: 'arrive', role: 'GardenWorld Admin', rects: { leaf_doctor: await leaf(leafRe), filter_box: await R(p, () => window.__R.rc(document.getElementById('idmp-menu-filter').getBoundingClientRect())) }, boxed: ['leaf_doctor'], ctx: [await leaf('Blame'), await leaf('Prove')] });
    await R(p, () => { const r = [].find.call(document.querySelectorAll('#idmp-tree .idmp-row.leaf'), (e) => e.offsetParent && /SQL Doctor/.test(e.textContent) && !/Blame|Prove/.test(e.textContent)); if (r) r.click(); }); await W(1500);
    await R(p, () => { const i = document.querySelector('.idmp-procpane [data-proc-param="Check"]'); if (i) { i.value = 'DOC-TOTALS'; i.dispatchEvent(new Event('input', { bubbles: true })); i.dispatchEvent(new Event('change', { bubbles: true })); } });
    if (arrive) { await R(p, INST); await shoot(p, { id: 'dialog', beat: 'arrive', role: 'GardenWorld Admin', rects: { param_check: await R(p, () => { const i = document.querySelector('.idmp-procpane [data-proc-param="Check"]'); return i ? window.__R.rc(i.getBoundingClientRect()) : null; }), run_button: await R(p, () => { const b = [].find.call(document.querySelectorAll('.idmp-procpane button'), (x) => /^run$/i.test(x.textContent.trim())); return b ? window.__R.rc(b.getBoundingClientRect()) : null; }) }, boxed: ['param_check', 'run_button'], ctx: [await R(p, () => { const h = document.querySelector('.idmp-procpane h3'); return h ? window.__R.rc(h.getBoundingClientRect()) : null; })] }); }
    await R(p, () => { const b = [].find.call(document.querySelectorAll('.idmp-procpane button'), (x) => /^run$/i.test(x.textContent.trim())); if (b) b.click(); }); await p.waitForSelector('.idmp-procresult .pl-row', { timeout: 120000 }).catch(() => {}); await W(600);
    return logs.slice(n0).find((t) => /§DOCTOR-RUN/.test(t)) || null; };
  const follow = async (rowRe, label, paneRe, tagRe) => { const n0 = logs.length; const hit = await R(p, (a) => { const rx = new RegExp(a.re), row = [].find.call(document.querySelectorAll('.idmp-procresult .pl-row'), (r) => rx.test(r.textContent) && [].some.call(r.querySelectorAll('a.pl-follow'), (x) => x.textContent === a.label)); if (!row) return null; const t = row.textContent; [].find.call(row.querySelectorAll('a.pl-follow'), (x) => x.textContent === a.label).click(); return t; }, { re: rowRe, label });
    if (!hit) return { hit: null, line: '' };
    await p.waitForFunction((pr) => { const h = document.querySelector('.idmp-procresult h3'); return h && new RegExp(pr).test(h.textContent) && document.querySelectorAll('.idmp-procresult .pl-row').length > 0; }, paneRe, { timeout: 180000 }).catch(() => {});
    for (let i = 0; i < 300 && !logs.slice(n0).some((t) => new RegExp(tagRe).test(t)); i++) await W(200); await W(500); await R(p, INST);
    return { hit, line: logs.slice(n0).filter((t) => new RegExp(tagRe).test(t)).pop() || '' }; };
  const rowR = (re) => R(p, (r) => { const e = window.__R.els('.idmp-procresult .pl-row', r)[0]; if (!e) return null; e.scrollIntoView({ block: 'center' }); return true; }, re).then(() => R(p, (r) => { const e = window.__R.els('.idmp-procresult .pl-row', r)[0]; return e ? window.__R.rc(e.getBoundingClientRect()) : null; }, re));
  const linkR = (re, label) => R(p, (a) => { const e = window.__R.els('.idmp-procresult .pl-row', a.re)[0], l = e && [].find.call(e.querySelectorAll('a.pl-follow'), (x) => x.textContent === a.label); return l ? window.__R.rc(l.getBoundingClientRect()) : null; }, { re, label });
  const head = () => R(p, () => { const h = document.querySelector('.idmp-procresult h3'); return h ? window.__R.rc(h.getBoundingClientRect()) : null; });
  const rows = () => R(p, () => [].map.call(document.querySelectorAll('.idmp-procresult .pl-row'), (r) => r.textContent));
  const inv = String(FACTS.invoice), fre = '^\\[DOC-TOTALS\\] TotalLines .*\\(c_invoice ' + inv.replace('-', '\\-') + '\\)';
  FACTS.run = await runDoctor(PHASE === 'before'); FACTS.findRows = await rows(); await R(p, INST);
  const findRow = await rowR(fre);
  // HOW (v2 edit 3, owner 2026-12-04: "In between is missing"): the verdict row (how many totals were checked, how many do not match) and the row naming the rule's source in iDempiere
  if (PHASE === 'before') { const vr = await rowR('^\\[DOC-TOTALS\\] FOUND judged='), rr = await rowR('^\\[DOC-TOTALS\\] rule from:');
    await shoot(p, { id: 'checked', beat: 'how', role: 'GardenWorld Admin', rects: { judged_row: vr, rule_row: rr }, boxed: ['judged_row', 'rule_row'], ctx: [await head()] }); }
  const allFind = PHASE === 'before' ? await R(p, () => window.__R.els('.idmp-procresult .pl-row', '^\\[DOC-TOTALS\\] TotalLines ').map((e) => window.__R.rc(e.getBoundingClientRect()))) : [];
  if (PHASE === 'before') await R(p, (r) => { const e = window.__R.els('.idmp-procresult .pl-row', r)[0]; if (e) e.scrollIntoView({ block: 'center' }); }, fre);
  const findRow2 = PHASE === 'before' ? await rowR(fre) : findRow, allFind2 = PHASE === 'before' ? await R(p, () => window.__R.els('.idmp-procresult .pl-row', '^\\[DOC-TOTALS\\] TotalLines ').map((e) => window.__R.rc(e.getBoundingClientRect()))) : [];
  FACTS.findingRows = allFind2.length;
  if (PHASE === 'before') await shoot(p, { id: 'find', beat: 'find', role: 'GardenWorld Admin', rects: { finding_row: findRow2, finding_rows: allFind2, blame_link: await linkR(fre, 'Blame') }, boxed: ['finding_row', 'finding_rows', 'blame_link'], ctx: [await head()] });
  if (PHASE === 'before') {   // OPEN (v2 edit 2, owner 2026-12-04: "it does not show any on the screen"): the finding's link opens the invoice: its Total Lines, then its line's amount; back to the doctor
    const z0 = logs.length; FACTS.openLink = await R(p, (iv) => { const row = [].find.call(document.querySelectorAll('.idmp-procresult .pl-row'), (r) => r.textContent.indexOf('(c_invoice ' + iv + ')') >= 0), a = row && row.querySelector('a.pl-link'); if (!a) return null; const z = { w: a.dataset.zoomWindow, r: a.dataset.zoomRecord }; a.click(); return z; }, inv);
    for (let i = 0; i < 100 && !logs.slice(z0).some((t) => /§ZOOM /.test(t)); i++) await W(100); await W(1800); await R(p, INST);
    FACTS.zoom = logs.slice(z0).find((t) => /§ZOOM /.test(t)) || null; L('open link=' + JSON.stringify(FACTS.openLink) + ' ' + FACTS.zoom);
    // a field = its visible LABEL (own text matches) + the nearest ancestor holding an input/select/textarea (the form's own row), whatever classes the form uses; the value is read from that control
    const fld = (src, notTh) => R(p, (a) => { const rx = new RegExp(a.src), lab = [].find.call(document.querySelectorAll('body *'), (x) => x.offsetParent && (!a.notTh || x.tagName !== 'TH') && [].some.call(x.childNodes, (k) => k.nodeType === 3 && rx.test(k.nodeValue.trim())));
      if (!lab) return null; let row = lab; while (row && row !== document.body && !row.querySelector('input, select, textarea')) row = row.parentElement; if (!row || row === document.body) return null; row.scrollIntoView({ block: 'center' });
      const v = row.querySelector('input, select, textarea'); return { rect: window.__R.rc(row.getBoundingClientRect()), value: v ? (v.value != null && v.value !== '' ? v.value : (v.textContent || '').trim()) : null, tag: row.tagName + '.' + row.className }; }, { src, notTh });
    const dno = await fld('^Document No'); await fld('^Total Lines'); await R(p, INST); const tot = await fld('^Total Lines');   // the TARGET is measured LAST: nothing scrolls after it (a later scroll left the box on Date Ordered, 2026-12-04)
    // ON-TARGET check (numeric, not by eye): the element at the box's centre must be inside the row whose label is the target's
    const onTarget = (rect, src) => R(p, (a) => { const e = document.elementFromPoint(a.r.x + a.r.w / 2, a.r.y + a.r.h / 2); let n = e; while (n && n !== document.body) { if ([].some.call(n.querySelectorAll('*'), (x) => [].some.call(x.childNodes, (k) => k.nodeType === 3 && new RegExp(a.src).test(k.nodeValue.trim())))) return (n.innerText || '').replace(/\s+/g, ' ').slice(0, 60); if (n.querySelectorAll('input, select, textarea').length > 1) break; n = n.parentElement; } return null; }, { r: rect, src });
    const okT = tot ? await onTarget(tot.rect, '^Total Lines') : null; L('open on_target total=' + JSON.stringify(okT)); if (!okT) bad++;
    FACTS.open = { total: tot && tot.value, docno: dno && dno.value }; L('open field rows total=' + JSON.stringify(tot) + ' docno=' + JSON.stringify(dno && dno.value));
    await shoot(p, { id: 'invoice', beat: 'open', role: 'GardenWorld Admin', rects: { inv_total: tot && tot.rect }, boxed: ['inv_total'], ctx: [] });
    const tabs = await R(p, () => [].map.call(document.querySelectorAll('#idmp-tabstrip .idmp-adtab'), (t) => t.textContent.trim())); L('open tabs ' + JSON.stringify(tabs));
    await R(p, () => { const t = [].find.call(document.querySelectorAll('#idmp-tabstrip .idmp-adtab'), (x) => /^Invoice Line$/.test(x.textContent.trim())); if (t) t.click(); }); await W(2200); await R(p, INST);
    // the line tab: a form row "Line Amount" or a grid column "Line Amount" with the cell under it: whichever the page shows, measured, said in the log
    const grid = () => R(p, () => { const th = [].find.call(document.querySelectorAll('th'), (x) => x.offsetParent && /^Line Amount/.test(x.textContent.trim())); if (!th) return null; const tr = th.closest('table').querySelector('tbody tr'), td = tr && tr.children[th.cellIndex]; if (!td) return { mode: 'grid-empty' };
      td.scrollIntoView({ block: 'center', inline: 'center' }); return { mode: 'grid', rect: window.__R.rc(td.getBoundingClientRect()), head: window.__R.rc(th.getBoundingClientRect()), value: td.textContent.trim() }; });
    let la = await grid(); if (la && la.mode === 'grid') { await R(p, INST); la = await grid(); } else { await fld('^Line Amount', true); await R(p, INST); const f = await fld('^Line Amount', true); la = f ? Object.assign({ mode: 'form' }, f) : { mode: 'none', diag: await R(p, () => ((document.body.innerText || '').replace(/\s+/g, ' ')).slice(0, 600)) }; }
    FACTS.openLine = { mode: la && la.mode, value: la && la.value, diag: la && la.diag }; L('open line ' + JSON.stringify(FACTS.openLine).slice(0, 900));
    const okL = la && la.rect ? await onTarget(la.rect, '^Line Amount') : null; L('open on_target line_amount=' + JSON.stringify(okL)); if (!okL) bad++;
    await shoot(p, { id: 'invoice_line', beat: 'open', role: 'GardenWorld Admin', rects: { line_amount: la && la.rect }, boxed: ['line_amount'], ctx: la && la.head ? [la.head] : [] });
    FACTS.run2 = await runDoctor(false); await R(p, INST);   // back to the doctor (its result again) for Blame
  }
  const bl = await follow(fre, 'Blame', 'Blame', '§DOCTOR-BLAME '); FACTS.blame = bl.line; FACTS.blameRows = await rows(); L('blame ' + bl.line);
  if (PHASE === 'before') await shoot(p, { id: 'blame', beat: 'blame', role: 'GardenWorld Admin', rects: { culprit_row: await rowR('made by transaction'), changed_row: await rowR('changed by it: c_invoice '), prove_link: await linkR('made by transaction', 'Prove') }, boxed: ['culprit_row', 'changed_row', 'prove_link'], ctx: [await head()] });
  const pv = await follow('made by transaction', 'Prove', 'Prove', '§DOCTOR-PROVE '); FACTS.prove = pv.line; FACTS.proveRows = await rows(); L('prove ' + pv.line);
  if (PHASE === 'before') await shoot(p, { id: 'control', beat: 'control', role: 'GardenWorld Admin', rects: { control_row: await rowR('the finding is STILL THERE'), control_verdict: await rowR('^\\[DOC-TOTALS\\] NOT OK') }, boxed: ['control_row', 'control_verdict'], ctx: [await head()] });
  else await shoot(p, { id: 'prove', beat: 'prove', role: 'GardenWorld Admin', rects: { prove_gone: await rowR('the finding is GONE'), prove_changed: await rowR('what the code changed: .*totallines'), prove_new: await rowR('new findings: 0'), prove_ok: await rowR('^\\[DOC-TOTALS\\] OK\\.') }, boxed: ['prove_gone', 'prove_changed', 'prove_new', 'prove_ok'], ctx: [await head()] });
  FACTS.errors = errs.slice(0, 5); fs.writeFileSync(path.join(OUT, 'page_' + PHASE + '.json'), JSON.stringify(FACTS, null, 1)); fs.writeFileSync(PLANF, JSON.stringify(PLAN, null, 1));
  await ctx.close(); srv.close();
  const want = PHASE === 'before' ? /verdict=NOT-OK gone=N/ : /verdict=OK gone=Y new=0/;
  L('VERDICT phase=' + PHASE + ' blame=' + (/verdict=FOUND/.test(FACTS.blame) ? 'FOUND' : 'NO') + ' prove=' + (want.test(FACTS.prove) ? 'AS-EXPECTED' : 'UNEXPECTED') + ' shots_bad=' + bad + ' page_errors=' + errs.length);
  fs.writeFileSync(path.join(OUT, 'shoot_' + PHASE + '.log'), LOG.join('\n') + '\n'); process.exit(bad || !want.test(FACTS.prove) || !/verdict=FOUND/.test(FACTS.blame) ? 1 : 0);
})().catch((e) => { L('CRASH ' + (e && e.stack || e)); fs.writeFileSync(path.join(OUT, 'shoot_' + PHASE + '.log'), LOG.join('\n') + '\n'); process.exit(3); });
