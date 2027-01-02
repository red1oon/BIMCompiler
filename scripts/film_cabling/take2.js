// ⚠ DO NOT REMOVE — film "Data Centre cabling, part 2: the ERP": the take. Steps follow rehearse.js (FILM REHEARSAL 2) on the live site as of bim-ootb #4513.
// ISSUE each §TAKE_VERDICT answers: did the step named in the film really happen, with the figure the film says, and does the ERP hold part 1's push (1,571 lines, 5 phases, USD 836,062.50)?
// NO graphics card: software GL with the 3D draw calls switched off (the ERP and the Dashboard draw no 3D; the Viewer is used off camera for the push only). The app is the public site.
// Pictures are stills of the page, taken one after another while recording (sharp text); the pointer and the keys are drawn by the cut from this take's own record.
// PRIVACY: the model is a private client's neutral copy. Every output goes under $FILM_DIR (outside any repository). Read the log to its last line; the exit code is not evidence.
// usage: node take2.js <dry|take>      dry = no pictures kept, one screenshot at every mark (layout); take = the recorded run.
'use strict';
const fs = require('fs'), path = require('path'), os = require('os');
const { chromium } = require('playwright');
const MODE = process.argv[2];
if (!['dry', 'take'].includes(MODE)) { console.log('usage: node take2.js <dry|take>'); process.exit(2); }
const SITE = 'https://red1oon.github.io/bim-ootb/';
const DIR = process.env.FILM_DIR || path.join(os.homedir(), '.cache/jasad_2027d/film_cabling');
const SAVED = path.join(DIR, 'take', 'saved', 'DataCentre_cabled.db'), OUT = path.join(DIR, MODE === 'take' ? 'take2' : 'dry2');
const W = 1600, H = 760, DSF = 2;
// the SAME sample rates as part 1, and the rehearsal's vendor of the shipped demo data. All set off camera and logged.
const SAMPLES = { 'CABLE:Cutting': 1.5, 'CABLE:Pulling': 6, 'CABLE:Termination': 45, 'CABLE:Testing (internal)': 30, 'CABLE:Testing (IOW)': 60 };
const VENDOR = 'Tree Farm Inc.', CONTACT = 'Joe Sales', REP = 'GardenAdmin', PRICELIST = 'Purchase 2003', SUMMARY = 'Cut cable 1', RECEIVE = '200';
const WANT = { lines: 1571, phases: 5, amt: 836062.5 };   // part 1's figures
const DAY = (() => { const d = new Date(Date.now() + 86400000), p = (n) => String(n).padStart(2, '0'); return { iso: d.getFullYear() + '-' + p(d.getMonth() + 1) + '-' + p(d.getDate()), us: p(d.getMonth() + 1) + '/' + p(d.getDate()) + '/' + d.getFullYear(), keys: p(d.getMonth() + 1) + p(d.getDate()) + d.getFullYear() }; })();
fs.rmSync(OUT, { recursive: true, force: true }); for (const d of ['frames', 'shots']) fs.mkdirSync(path.join(OUT, d), { recursive: true });
const sleep = (ms) => new Promise((r) => setTimeout(r, ms)), T0 = Date.now(), now = () => Date.now() / 1000;
const say = (m) => console.log(m);
const note = (m) => say(((Date.now() - T0) / 1000).toFixed(1).padStart(7) + ' ' + m);
let pass = 0, fail = 0; const A = (k, ok, x) => { if (ok) pass++; else fail++; say('§TAKE_VERDICT e_' + k + '=' + (ok ? 'PASS' : 'FAIL') + ' ' + String(x === undefined ? '' : x).slice(0, 500)); return !!ok; };
const SLOG = [], NET = { sends: 0, hosts: {}, errors: [] };
const REC = { on: false, page: null, frames: [], n: 0, done: false };
const MARKS = [], KEYS = [], MOUSE = [];
let ctx, page, cur = [W / 2, H / 2];

const NO_PICKER = () => { delete window.showOpenFilePicker; };
const NO_DRAW = () => { [window.WebGLRenderingContext, window.WebGL2RenderingContext].forEach((C) => { if (!C) return; ['drawArrays', 'drawElements', 'drawArraysInstanced', 'drawElementsInstanced', 'drawRangeElements'].forEach((k) => { if (C.prototype[k]) C.prototype[k] = function () {}; });
  const ge = C.prototype.getExtension; C.prototype.getExtension = function (n) { const x = ge.call(this, n); if (x && n === 'WEBGL_multi_draw') return new Proxy(x, { get: () => function () {} }); return x; }; }); };
function watch(p) {
  p.on('console', (m) => { const t = m.text(), i = t.indexOf('§'); if (i >= 0) { SLOG.push(t.slice(i)); say('        | ' + t.slice(i, i + 400)); } else if (m.type() === 'error') { NET.errors.push(t.slice(0, 300)); say('        | [error] ' + t.slice(0, 300)); } });
  p.on('pageerror', (e) => { NET.errors.push('[pageerror] ' + e.message.slice(0, 300)); note('[pageerror] ' + e.message.slice(0, 300)); });
  p.on('dialog', (d) => { note('§TAKE_DIALOG type=' + d.type() + ' says="' + d.message() + '"'); d.dismiss().catch(() => {}); });
}
// ── recorder: stills one after another while REC.on ──
async function shoot() {
  if (MODE !== 'take' || !REC.on || !REC.page) return;
  const file = 'e_' + String(REC.n++).padStart(5, '0') + '.jpg', ts = now();
  try { await REC.page.screenshot({ path: path.join(OUT, 'frames', file), type: 'jpeg', quality: 90 }); REC.frames.push({ file, ts }); } catch (e) { /* the page is loading */ }
}
let busy = null;
async function recorder() { while (!REC.done) { if (REC.on) { busy = shoot(); await busy; await sleep(30); } else await sleep(50); } }
async function recOn(p) { REC.page = p; await p.bringToFront(); REC.on = true; await sleep(350); }
async function recOff() { await sleep(450); REC.on = false; await busy; }
const rects = (p, sels) => p.evaluate((o) => { const out = {}; for (const k in o) { const e = Array.from(document.querySelectorAll(o[k])).find((x) => { const r = x.getBoundingClientRect(); return r.width > 1 && r.height > 1; }); if (!e) continue; const r = e.getBoundingClientRect(); out[k] = [Math.round(r.x), Math.round(r.y), Math.round(r.width), Math.round(r.height)]; } return out; }, sels || {}).catch(() => ({}));
const SEL = { login: '#idmp-login', main: '#idmp-main', detail: '#idmp-detail', toolbar: '#idmp-toolbar', proc: '.idmp-procpane', result: '.idmp-procresult', docaction: '#idmp-docaction-ov select', dlg: '#idmp-docaction-ov > div', report: '#reportPanel.open', reporttable: '#reportPanel.open table', info: '#idmp-infowin', procdlg: '#idmp-procdlg', reqpop: '#idmp-req-pop', summary: 'textarea[data-col="summary"]', view: '#view', drill: '#drill', filter: '#fProject', cost: '#costTable', side: '#side', top: '#main', grand: '[data-col="grandtotal"]', docno: '[data-col="documentno"]:not(span)', partner: '[data-col="c_bpartner_id"]:not(span)', docstatus: '[data-col="docstatus"]:not(span)', name: 'input[data-col="name"]', loglink: '.idmp-procresult a.pl-link' };
async function mark(p, name, extra) {
  if (MODE === 'take' && REC.on) { await sleep(120); await shoot(); }
  const m = Object.assign({ name, t: now(), rect: await rects(p, SEL) }, extra || {}); MARKS.push(m);
  note('§TAKE_MARK ' + name + ' ' + JSON.stringify(Object.assign({}, m, { name: undefined, t: undefined })).slice(0, 900));
  if (MODE === 'dry') await p.screenshot({ path: path.join(OUT, 'shots', String(MARKS.length).padStart(2, '0') + '_' + name + '.png') }).catch(() => {});
}
// ── hand: a real mouse that glides, real keys ──
async function glide(p, x, y, ms) {
  const [x0, y0] = cur, n = Math.max(5, Math.round((ms || 450) / 30));
  for (let i = 1; i <= n; i++) { const u = i / n, e = u * u * (3 - 2 * u), px = x0 + (x - x0) * e, py = y0 + (y - y0) * e; await p.mouse.move(px, py); MOUSE.push([now(), +px.toFixed(1), +py.toFixed(1), 'm']); await sleep(22); }
  cur = [x, y];
}
async function press(p, sel, ms) {
  const loc = typeof sel === 'string' ? p.locator(sel).first() : sel; await loc.waitFor({ state: 'visible', timeout: 60000 }); await loc.scrollIntoViewIfNeeded(); const b = await loc.boundingBox();
  const d = await loc.evaluate((e) => { const r = e.getBoundingClientRect(), hit = document.elementFromPoint(r.left + r.width / 2, r.top + r.height / 2); return { text: (e.innerText || e.getAttribute('title') || '').trim().replace(/\s+/g, ' ').slice(0, 60), covered: hit && hit !== e && !e.contains(hit) ? ((hit.closest('[id]') || {}).id || hit.tagName) : '' }; });
  note('§TAKE_PRESS name="' + d.text + '" at=' + Math.round(b.x + b.width / 2) + ',' + Math.round(b.y + b.height / 2) + (d.covered ? ' COVERED_BY=' + d.covered : ''));
  const x = b.x + b.width / 2, y = b.y + b.height / 2; await glide(p, x, y, ms); await sleep(140); MOUSE.push([now(), x, y, 'd']); await p.mouse.down(); await sleep(70); MOUSE.push([now(), x, y, 'u']); await p.mouse.up(); await sleep(150);
}
/** real keys, one at a time; the strip shows what has been typed so far */
async function type(p, text) { let so = ''; for (const ch of text) { so += ch; KEYS.push({ t: now(), k: 'k', c: so }); await p.keyboard.type(ch); await sleep(85); } note('§TAKE_TYPED "' + text + '"'); await sleep(250); }
async function key(p, k) { KEYS.push({ t: now(), k: 'r', c: k === 'Control+A' ? 'Ctrl+A' : k }); note('§TAKE_KEY ' + k); await p.keyboard.press(k); await sleep(250); }
const until = async (fn, ms, what) => { const t = Date.now(); while (Date.now() - t < ms) { const v = await fn().catch(() => null); if (v) return v; await sleep(200); } throw new Error('not in ' + Math.round(ms / 1000) + ' s: ' + what); };
const slog = (re, from, ms) => until(async () => SLOG.slice(from || 0).filter((x) => re.test(x)).pop(), ms || 60000, 'log line ' + re);
const textOf = (p, sel) => p.evaluate((s) => { const e = document.querySelector(s); return e && getComputedStyle(e).display !== 'none' ? e.innerText.trim().replace(/\s+/g, ' ') : ''; }, sel);
const words = (p) => p.evaluate(() => (document.body.innerText.match(/Record saved|Fill mandatory[^\n]*|ProductNotOnPriceList[^\n]*|Failed[^\n]*|Error:[^\n]*|Row count: \d+/g) || []).filter((v, i, a) => a.indexOf(v) === i).join(' | '));
const fieldValue = (p, col) => p.evaluate((c) => { const e = Array.from(document.querySelectorAll('[data-col="' + c + '"]:not(span)')).find((x) => x.getBoundingClientRect().width > 1); return e ? (e.tagName === 'SELECT' ? ((e.selectedOptions[0] || {}).text || '') : (e.value !== undefined ? e.value : e.innerText)) : ''; }, col);
/** a choice in a list: a click on it, then the browser's own option call (a headless browser draws no drop-down list) */
async function choose(p, sel, label, shown) {
  const loc = p.locator(sel).first(); await loc.waitFor({ state: 'visible', timeout: 30000 });
  if (shown) await press(p, loc); await sleep(200);
  await loc.selectOption({ label }); await loc.evaluate((e) => e.blur()); note('§TAKE_CHOSE "' + label + '" in ' + sel); await sleep(450);
}
const F = (col) => '[data-col="' + col + '"]:not(span)';

// ── ERP helpers (rehearse.js) ──
async function signIn(user, tenant) {
  await until(() => page.evaluate(() => { const l = document.getElementById('idmp-login'); return l && getComputedStyle(l).display !== 'none' && document.querySelector('.idmp-login-user'); }), 600000, 'the sign-in page'); await sleep(1500);
  const vis = (s) => page.locator(s).first().isVisible().catch(() => false);
  if (tenant) { const row = '#idmp-login-clients .idmp-login-user:has(.nm:text-is("' + tenant + '"))'; if (!(await vis(row)) && await vis('#idmp-login-tenants-back')) { await press(page, '#idmp-login-tenants-back'); await sleep(1200); } if (await vis(row)) { await press(page, row); await sleep(1500); } }
  await press(page, '#idmp-login-users .idmp-login-user:has(.nm:text-is("' + user + '"))'); await sleep(1400); await press(page, '#idmp-login-ok');
}
const signedIn = async () => { await page.waitForSelector('#idmp-tree .idmp-row', { state: 'attached', timeout: 600000 }); await sleep(8000); };
async function menu(id, name, shown) {
  if (shown) await mark(page, 'menu_' + (MARKS.filter((m) => m.name.startsWith('menu_' + id)).length ? id + 'b' : id));
  await press(page, '#idmp-search'); await key(page, 'Control+A'); if (shown) await type(page, name); else { await page.keyboard.type(name); } await sleep(900); await press(page, '#idmp-gpop .gs-row[data-menu-id="' + id + '"] .nm'); await sleep(3500);
}
const inSight = (sel) => page.locator(sel).first().isVisible().catch(() => false);
async function detailTab(re) { const t = page.locator('.idmp-dtab', { hasText: re }).first(); await t.waitFor({ state: 'visible', timeout: 30000 }); if (!/ sel/.test(await t.getAttribute('class'))) { await press(page, '.idmp-dtab[data-tab-idx="' + (await t.getAttribute('data-tab-idx')) + '"]'); await sleep(2500); } }
async function findProduct(value) {
  const box = 'input[data-find-s="Value"]:visible';
  if (!(await inSight(box))) { if (!(await inSight('input[data-col="value"]'))) { await press(page, '#idmp-toolbar [data-tb="parentrecord"]'); await sleep(2500); } await press(page, '#idmp-toolbar [data-tb="find"]'); await sleep(1500); }
  await page.locator(box).first().fill(value); await press(page, '#idmp-find-ov >> role=button[name="OK"]'); await sleep(3500);
  const got = await page.evaluate(() => (document.querySelector('input[data-col="value"]') || {}).value); if (got !== value) throw new Error('looked up ' + value + ', stands on ' + got);
}
async function priceRow(value, tabRe, fill) {
  await findProduct(value); await detailTab(tabRe); await press(page, '#idmp-detail [data-dp="new"]'); await sleep(2500); await fill(); await page.keyboard.press('Tab'); await press(page, '#idmp-toolbar [data-tb="save"]'); await sleep(3500);
  return words(page);
}
async function put(col, value, how) { const loc = page.locator(F(col)).first(); await loc.waitFor({ state: 'visible', timeout: 30000 }); if (how === 'choose') await loc.selectOption({ label: value }); else await loc.fill(value); await sleep(400); }

// ── off camera: part 1's push on the same model copy and rates, then the samples a person enters by hand ──
const viewerReady = () => page.waitForFunction(() => { const X = window.APP; return !!(X && X.db && !X.streaming && !(X._bboxPlaceholders || []).length); }, null, { timeout: 900000, polling: 500 });
const hittable = (sel) => page.evaluate((s) => { const e = document.querySelector(s); if (!e) return false; const r = e.getBoundingClientRect(), st = getComputedStyle(e); if (r.width < 3 || r.height < 3 || st.visibility === 'hidden' || +st.opacity < 0.05) return false; const h = document.elementFromPoint(r.left + r.width / 2, r.top + r.height / 2); return !!h && (h === e || e.contains(h)); }, sel);
async function pill(sel) { if (!(await hittable(sel))) { await press(page, '#mobile-trigger'); await sleep(900); } return press(page, sel); }
async function openSaved() {
  await page.goto(SITE + 'viewer/viewer.html?blank=1', { waitUntil: 'load', timeout: 180000 });
  await page.waitForFunction(() => !!(window.APP && typeof window.APP.openModelDb === 'function' && window.APP._SQL), null, { timeout: 180000 }); await sleep(3500);
  const ch = page.waitForEvent('filechooser', { timeout: 90000 }); ch.catch(() => {}); await pill('#pill-open'); await (await ch).setFiles(SAVED);
  await page.waitForFunction(() => !!(window.APP && window.APP.db && window.APP.activeBuilding), null, { timeout: 900000, polling: 500 }); await viewerReady(); await sleep(6000);
}
async function findCabling() {
  await page.keyboard.press('f'); await page.waitForSelector('#find-axis-toggle', { state: 'visible', timeout: 120000 }); await sleep(1500);
  for (let i = 0; i < 8 && await page.locator('#find-axis-toggle').getAttribute('data-axis') !== 'disc'; i++) { await press(page, '#find-axis-toggle'); await sleep(1100); }
  const from = SLOG.length; await press(page, '[data-find-parent="CABLE"] > span:nth-child(2)'); await slog(/§FIND_COST scope=.* precision=\d/, from, 90000); await sleep(2500);
  return textOf(page, '#find-selected-cost');
}
let LINK = '';
async function thePush() {
  await openSaved(); const before = await findCabling(); A('before_rates_not_set', /rate not set/.test(before), before);
  await pill('#pill-settings'); await page.waitForSelector('#settings-panel', { state: 'visible', timeout: 30000 }); await sleep(1300);
  await press(page, '#settings-panel >> text=Edit Project JSON'); await sleep(1200);
  await press(page, '#settings-panel >> text=/^5D Rate Pack \\(/'); await page.waitForSelector('[data-row-id="materials/CABLE:Cutting"] input', { state: 'attached', timeout: 120000 }); await sleep(1500);
  for (const [id, rate] of Object.entries(SAMPLES)) { const inp = page.locator('[data-row-id="materials/' + id + '"] input'), was = JSON.parse(await inp.inputValue()); await inp.scrollIntoViewIfNeeded(); await inp.fill(JSON.stringify(Object.assign({}, was, { rate }))); await inp.press('Tab'); await sleep(400);
    note('§TAKE_SET where="Viewer rate pack rsmeans2024_us" row="' + id + '" unit=' + was.unit + ' value=' + rate); }
  await openSaved(); const cost = await findCabling(); A('cost_as_part1', cost === 'USD 836,062.50', cost);
  const from = SLOG.length; await press(page, '#find-erp-btn');
  await until(async () => SLOG.slice(from).some((t) => /§PROJ_PUSH_(LINK|DEFER|ERR|DBERR|REFUSED) /.test(t)), 900000, 'the end of the push'); await sleep(2500);
  const push = SLOG.slice(from).filter((x) => /§PROJ_PUSH project=/.test(x)).pop() || '', num = (re) => +((re.exec(push) || [])[1] || NaN);
  const got = { lines: num(/lines=\+(\d+)/), phases: num(/phases=\+(\d+)/), amt: num(/plannedAmt=([\d.]+)/) };
  note('§TAKE_PUSH got=' + JSON.stringify(got) + ' part1=' + JSON.stringify(WANT) + ' | ' + push.slice(0, 220));
  if (!A('push_equals_part1', got.lines === WANT.lines && got.phases === WANT.phases && got.amt === WANT.amt, 'this run ' + JSON.stringify(got) + ' / part 1 ' + JSON.stringify(WANT))) throw new Error('the push does not give part 1\'s figures');
  LINK = await page.evaluate(() => { const a = document.getElementById('find-erp-open'); return a ? a.href : ''; }); note('§TAKE_LINK ' + LINK.replace(SITE, ''));
  return { status: await textOf(page, '#status'), link: await textOf(page, '#find-erp-open') };
}
async function setUp() {
  await page.goto(LINK, { waitUntil: 'load', timeout: 300000 }); await signIn('SuperUser'); await signedIn();
  await menu(126, 'Product');
  for (const [value, rate] of Object.entries(SAMPLES)) {
    const a = await priceRow(value, /^Purchasing$/, async () => { await put('c_bpartner_id', VENDOR, 'choose'); await put('pricepo', String(rate)); });
    const b = await priceRow(value, /^Price$/, async () => { await put('m_pricelist_version_id', PRICELIST, 'choose'); for (const c of ['pricelist', 'pricestd', 'pricelimit']) await put(c, String(rate)); });
    note('§TAKE_SET where="Product ' + value + '" vendor="' + VENDOR + '" purchase_price=' + rate + ' price_list="' + PRICELIST + '" list_standard_limit=' + rate + ' says="' + a + ' / ' + b + '"');
    A('set_' + value.replace(/\W+/g, '_'), /Record saved/.test(a) && /Record saved/.test(b), a + ' / ' + b);
  }
  await press(page, '#idmp-switch-btn'); await sleep(3000); await signIn('System', 'System'); await signedIn();
  await press(page, '#idmp-search'); await page.keyboard.press('Control+A'); await page.keyboard.type('Plugin Manager'); await sleep(1200); await press(page, '#idmp-gpop .gs-row:has-text("Plugin Manager") >> nth=0 >> .nm'); await sleep(4000);
  const from = SLOG.length; await press(page, '#idmp-content [data-oc-offer="org.bimootb.capex"]');
  await until(async () => SLOG.slice(from).some((t) => /§PLUGIN-ROLE ok .*action=start|§PLUGIN-ROLE refused/.test(t)), 300000, 'the install'); await sleep(8000);
  const row = await page.evaluate(() => Array.from(document.querySelectorAll('#idmp-content .oc-t tbody tr')).map((r) => r.innerText.replace(/\s+/g, ' ').trim()).filter((t) => /CAPEX/i.test(t)));
  note('§TAKE_SET where="Plugin Manager, as System" installed="' + row.join(' ; ') + '"'); A('plugin', row.length === 1 && /Active/.test(row[0]), row.join(' ; '));
  await press(page, '#idmp-switch-btn'); await sleep(3000);
}

// ── on camera ──
const dump = () => page.evaluate(() => { const vis = (e) => { const r = e.getBoundingClientRect(); return r.width > 1 && r.height > 1; }, R = (e) => { const r = e.getBoundingClientRect(); return [Math.round(r.x), Math.round(r.y), Math.round(r.width), Math.round(r.height)]; };
  const grids = Array.from(document.querySelectorAll('#idmp-detail table, table.idmp-grid, table.idmp-pgrid')).filter(vis), g = grids[grids.length - 1];
  return { tabs: Array.from(document.querySelectorAll('.idmp-dtab')).filter(vis).map((t) => ({ n: t.innerText.trim(), r: R(t) })), grid: g ? R(g) : null,
    heads: g ? Array.from(g.querySelectorAll('thead th')).map((x) => ({ n: x.innerText.trim(), r: R(x) })) : [], rows: g ? Array.from(g.querySelectorAll('tbody tr')).filter(vis).slice(0, 10).map((x) => ({ t: x.innerText.replace(/\s+/g, ' ').trim().slice(0, 160), cells: Array.from(x.children).slice(0, 20).map((c) => c.innerText.trim().slice(0, 40)), r: R(x) })) : [],
    fields: Array.from(document.querySelectorAll('input,textarea,select')).filter(vis).map((e) => ({ col: e.dataset.col || '', v: (e.tagName === 'SELECT' ? ((e.selectedOptions[0] || {}).text || '') : e.value).slice(0, 60), r: R(e) })).filter((f) => f.col).slice(0, 60),
    count: (document.body.innerText.match(/[\d,]+ Records?( \/ \d+)?/g) || []).join(' | ') }; });
const paneBar = () => textOf(page, '#idmp-detail .dp-toolbar');
const sheetPanel = () => page.evaluate(() => { const P = document.getElementById('reportPanel'), R = (e) => { const r = e.getBoundingClientRect(); return [Math.round(r.x), Math.round(r.y), Math.round(r.width), Math.round(r.height)]; };
  const t = P.querySelector('table'); return { heads: Array.from(P.querySelectorAll('th')).map((x) => ({ n: x.textContent.trim(), r: R(x) })), rows: Array.from(P.querySelectorAll('tbody tr')).map((tr) => Array.from(tr.children).map((x) => x.textContent.trim())), table: t ? R(t) : null, panel: R(P), said: Array.from(P.querySelectorAll('.rpparams [data-para]')).map((x) => x.textContent) }; });
async function daySheet(tag) {
  await menu(990101, 'Work Order Day Sheet', true); await page.waitForSelector('[data-proc-param="C_BPartner_ID"]', { timeout: 30000 }); await sleep(900);
  await mark(page, tag + '_ask');
  await choose(page, '[data-proc-param="C_BPartner_ID"]', VENDOR, true);
  await press(page, '[data-proc-param="DateStartPlan"]'); await page.locator('[data-proc-param="DateStartPlan"]').fill(DAY.iso); note('§TAKE_CHOSE "' + DAY.iso + '" in Day'); await sleep(700);
  await press(page, '[data-proc-run]');
  await page.waitForFunction(() => document.getElementById('reportPanel') && document.getElementById('reportPanel').classList.contains('open'), null, { timeout: 120000 }); await sleep(2500);
  const s = await sheetPanel(); await mark(page, tag + '_sheet', { sheet: s, says: await words(page) });
  return s;
}
const cellBy = (sheet, head) => { const i = sheet.heads.findIndex((h) => h.n === head); return i < 0 ? null : (sheet.rows[0] || [])[i]; };   // by the column's exact name

async function film() {
  await page.goto(LINK, { waitUntil: 'load', timeout: 300000 });
  await until(() => page.evaluate(() => { const l = document.getElementById('idmp-login'); return l && getComputedStyle(l).display !== 'none' && document.querySelector('.idmp-login-user'); }), 600000, 'the sign-in page'); await sleep(2500);
  cur = [W / 2, H / 2]; await recOn(page); await mark(page, 'login'); await sleep(900);
  await press(page, '#idmp-login-users .idmp-login-user:has(.nm:text-is("SuperUser"))'); await sleep(1200); await press(page, '#idmp-login-ok'); await recOff();
  await page.waitForSelector('.idmp-dtab', { state: 'attached', timeout: 600000 }); await sleep(8000);
  await recOn(page); let d = await dump(); const nameF = d.fields.find((f) => f.col === 'name'); await mark(page, 'project', { dom: d });
  A('project', !!nameF && nameF.v === 'BIM: Data Centre · Cabling', nameF && nameF.v);
  A('note_has_no_ids', !d.fields.some((f) => /^cable_\d+/.test(f.v)), JSON.stringify(d.fields.filter((f) => f.col === 'note').map((f) => f.v)));
  await sleep(3500);
  let from = SLOG.length; const ph = page.locator('.idmp-dtab', { hasText: /^Phase$/ }).first(); await press(page, '.idmp-dtab[data-tab-idx="' + (await ph.getAttribute('data-tab-idx')) + '"]'); await slog(/§DETAILPANE window=.*selected=Phase/, from, 60000); await sleep(3000);
  d = await dump(); await mark(page, 'phases', { dom: d });
  A('phases', d.rows.length === 5 && ['Cutting', 'Pulling', 'Termination', 'Testing (internal)', 'Testing (IOW)'].every((p, i) => (d.rows[i] || { t: '' }).t.includes(p)), JSON.stringify(d.rows.map((r) => r.t)));
  await sleep(2500);
  const gb = d.grid; await glide(page, gb[0] + 500, gb[1] + 90, 500); const inView = (x) => x.rows.some((r) => /Testing \(IOW\)/.test(r.t) && r.r[1] + r.r[3] <= H + 2);
  for (let i = 0; i < 5 && !inView(d); i++) { MOUSE.push([now(), cur[0], cur[1], 'w']); await page.mouse.wheel(0, 120); await sleep(1500); d = await dump(); note('§TAKE_SCROLL wheel=' + (i + 1) + ' rows_at=' + JSON.stringify(d.rows.map((r) => r.r[1]))); }
  await mark(page, 'phases5', { dom: d });
  A('fifth_phase_in_view', d.rows.some((r) => /Testing \(IOW\)/.test(r.t) && r.r[1] + r.r[3] <= H + 2), JSON.stringify(d.rows.map((r) => r.r[1])));
  await sleep(2000);
  // ── Generate PO ──
  await menu(402, 'Generate PO', true); const psel = 'select[data-proc-param="C_Project_ID"]'; await page.locator(psel).waitFor({ state: 'visible', timeout: 30000 }); await sleep(900); await mark(page, 'genask');
  const opt = await page.locator(psel).evaluate((e) => { const o = Array.from(e.options).find((x) => x.text.includes('Cabling')); return o ? o.text : ''; });
  await choose(page, psel, opt, true); await sleep(900); await mark(page, 'genchosen');
  from = SLOG.length; await press(page, '[data-proc-run]'); await sleep(2500); await mark(page, 'genrun'); await recOff();
  const end = await slog(/§PROC-COMMIT proc=225|§PROC-EXCEPTION org\.compiere\.process\.ProjectGenPO/, from, 1800000); await page.waitForSelector('.idmp-procresult a.pl-link', { timeout: 300000 }); await sleep(5000);
  const gen = await page.evaluate(() => { const q = (s) => { let o = null; window.__crud.withTipQuery((f) => { o = f(s); }); return o; };
    return { orders: q("SELECT o.documentno AS no, o.docstatus AS st, o.grandtotal AS total, (SELECT COUNT(*) FROM c_orderline l WHERE l.c_order_id=o.c_order_id) AS lines, o.c_bpartner_id AS bp FROM c_order o JOIN c_project p ON p.c_project_id=o.c_project_id WHERE p.value LIKE '%Cabling%' AND o.issotrx='N'"),
      links: document.querySelectorAll('.idmp-procresult a.pl-link').length, first: (document.querySelector('.idmp-procresult .pl-row') || {}).innerText || '', chip: (document.querySelector('.idmp-procresult .ok-chip') || {}).textContent || '' }; });
  const o = (gen.orders || [])[0] || {};
  await recOn(page); await mark(page, 'genresult', { gen, end: end.slice(0, 200) });
  A('one_order', (gen.orders || []).length === 1 && Number(o.lines) === WANT.lines && Math.abs(Number(o.total) - WANT.amt) < 0.005, JSON.stringify(gen.orders));
  A('links', gen.links > 0 && gen.first.includes('Purchase Order:' + o.no), 'links=' + gen.links + ' first="' + gen.first.replace(/\s+/g, ' ') + '"');
  await sleep(3500);
  await press(page, '.idmp-procresult a.pl-link'); await sleep(6000);
  let docno = await fieldValue(page, 'documentno'); await mark(page, 'order', { dom: await dump(), docno, partner: await fieldValue(page, 'c_bpartner_id'), grand: await fieldValue(page, 'grandtotal'), total: await fieldValue(page, 'totallines'), bar: await paneBar() });
  A('order_opens', docno === String(o.no), 'opened=' + docno + ' made=' + o.no);
  await sleep(4000);
  // ── Complete ──
  await press(page, '[data-proc-btn="DocAction"]'); await page.waitForSelector('#idmp-docaction-ov', { timeout: 120000 }); await sleep(1200);
  const offered = await page.evaluate(() => { const s = document.querySelector('#idmp-docaction-ov select'); return { chosen: s.selectedOptions[0].text, offered: Array.from(s.options).map((x) => x.text) }; });
  await mark(page, 'docaction', { offered }); await sleep(2500);
  await choose(page, '#idmp-docaction-ov select', 'Complete', true); await mark(page, 'completechosen'); await sleep(1500);
  from = SLOG.length; await press(page, '#idmp-docaction-ov [data-docaction="ok"]'); await sleep(900); await mark(page, 'completing'); await recOff();
  const ce = await slog(/§MODEL-DOCACTION table=c_order /, from, 1800000); await sleep(8000); await recOn(page);
  const st = await fieldValue(page, 'docstatus'); await mark(page, 'completed', { docstatus: st, says: await words(page), dom: await dump() });
  A('completed', /^(CO|Completed)/.test(st) && / CO\b|action=CO|\bCO\b/.test(ce), 'status=' + st + ' | ' + ce.slice(0, 200));
  await sleep(3000);
  // ── one line, planned for a day: a Request on it ──
  const line = page.locator('.idmp-dtab', { hasText: /^PO Line$/ }).first(); await press(page, '.idmp-dtab[data-tab-idx="' + (await line.getAttribute('data-tab-idx')) + '"]'); await sleep(5000);
  if (!(await inSight('#idmp-toolbar [data-tb="showmore"]'))) note('§TAKE_NOTE no More button');
  const pos = await page.evaluate(() => (document.body.innerText.match(/1\/1571/) || [''])[0]);
  d = await dump(); const desc = await fieldValue(page, 'description'); await mark(page, 'poline', { dom: d, desc, product: await fieldValue(page, 'm_product_id'), position: pos }); A('po_lines', pos === '1/1571' && desc === 'Cable 1', 'position=' + pos + ' description=' + desc);
  await sleep(2500);
  await press(page, '#idmp-toolbar [data-tb="showmore"]'); await sleep(900); await press(page, '#idmp-tb-more [data-tb-more="requests"]'); await sleep(1500); await mark(page, 'reqpop', { pop: await textOf(page, '#idmp-req-pop') }); await sleep(1200);
  await press(page, '#idmp-req-pop [data-req="new"]'); await page.waitForSelector('textarea[data-col="summary"]', { timeout: 30000 }); await sleep(3500); await mark(page, 'reqnew', { dom: await dump() });
  await choose(page, F('r_requesttype_id'), 'Site Task', true); await sleep(300);
  await press(page, F('summary')); await type(page, SUMMARY); await mark(page, 'reqsummary', { dom: await dump() });
  await press(page, F('datestartplan')); await page.locator(F('datestartplan')).fill(DAY.us); note('§TAKE_CHOSE "' + DAY.us + '" in Start Plan'); await sleep(900);
  await choose(page, F('ad_user_id'), CONTACT, true); await choose(page, F('salesrep_id'), REP, true);
  await page.keyboard.press('Tab'); await mark(page, 'reqfilled', { dom: await dump() }); await sleep(900);
  await press(page, '#idmp-toolbar [data-tb="save"]'); await sleep(4500); const rs = await words(page); await mark(page, 'reqsaved', { says: rs, dom: await dump() }); A('request', /Record saved/.test(rs), rs);
  await sleep(2500);
  // ── the day sheet, before ──
  const s1 = await daySheet('before'); const want1 = { ordered: cellBy(s1, 'Ordered'), done: cellBy(s1, 'Done so far'), left: cellBy(s1, 'Left') };
  A('sheet_before', s1.rows.length === 1 && s1.rows[0].some((c) => /Cable 1$/.test(c) || c === 'Cable 1') && want1.ordered === '504' && want1.done === '0' && want1.left === '504', JSON.stringify({ heads: s1.heads.map((h) => h.n), row: s1.rows[0] }));
  await sleep(5000); await page.evaluate(() => window.__report.close()); await sleep(800);
  // ── a receipt of part of one line ──
  await menu(204, 'Material Receipt', true); await press(page, '#idmp-toolbar [data-tb="new"]'); await sleep(4000); await mark(page, 'mrnew', { dom: await dump() });
  const pick = await page.locator('select[data-col="c_order_id"]').evaluate((e, no) => (Array.from(e.options).find((x) => x.text.startsWith(no)) || {}).text || '', String(o.no));
  if (!pick) throw new Error('the work order is not offered on the receipt');
  await choose(page, 'select[data-col="c_order_id"]', pick, true); await sleep(2500); await press(page, '#idmp-toolbar [data-tb="save"]'); await sleep(4500); await mark(page, 'mrsaved', { says: await words(page), dom: await dump(), pick });
  await press(page, '[data-proc-btn="CreateLinesFrom"]'); await page.waitForSelector('#idmp-infowin [data-act="refresh"]', { timeout: 120000 }); await sleep(3000); await mark(page, 'clf');
  await press(page, '#idmp-infowin [data-act="refresh"]'); await sleep(900); await recOff();
  await page.waitForFunction(() => document.querySelectorAll('#idmp-infowin tbody tr').length > 0, null, { timeout: 600000, polling: 1000 }); await sleep(3500); await recOn(page);
  const info = () => page.evaluate(() => { const w = document.getElementById('idmp-infowin'), R = (e) => { const r = e.getBoundingClientRect(); return [Math.round(r.x), Math.round(r.y), Math.round(r.width), Math.round(r.height)]; };
    return { heads: Array.from(w.querySelectorAll('thead th')).map((x) => ({ n: x.innerText.trim(), r: R(x) })), rows: w.querySelectorAll('tbody tr').length, first: Array.from((w.querySelector('tbody tr') || { children: [] }).children).map((x) => (x.querySelector('input,select') || {}).value || x.innerText.trim()), under: ((w.querySelector('.iwstat') || {}).innerText || '').replace(/\s+/g, ' ').trim(), pager: ((w.querySelector('.iwpage') || {}).innerText || '').replace(/\s+/g, ' ').trim() }; });
  let iw = await info(); await mark(page, 'clfrows', { info: iw }); A('lines_offered', /1571/.test(iw.under + ' ' + iw.pager), iw.under + ' | ' + iw.pager);
  await sleep(3500);
  await press(page, '#idmp-infowin input[data-pick="0"]'); await sleep(900);
  const q = page.locator('#idmp-infowin tbody tr').first().locator('[data-edit="Qty"]'); const was = await q.inputValue(); await press(page, q); await key(page, 'Control+A'); await type(page, RECEIVE); await key(page, 'Tab'); await sleep(900);
  await mark(page, 'clfqty', { was, info: await info() }); A('first_line_qty', /^504(\.0+)?$/.test(was), 'quantity offered on the first line=' + was);
  await sleep(1200);
  await press(page, '#idmp-infowin [data-infoproc]'); await page.waitForSelector('#idmp-procdlg [data-procdlg-ok]', { timeout: 300000 }); await sleep(1800); await mark(page, 'clfdlg', { dlg: await textOf(page, '#idmp-procdlg') }); await press(page, '#idmp-procdlg [data-procdlg-ok]'); await sleep(6000);
  await mark(page, 'mrlines', { bar: await paneBar(), dom: await dump() });
  await press(page, '[data-proc-btn="DocAction"]'); await page.waitForSelector('#idmp-docaction-ov', { timeout: 60000 }); await sleep(1200); const ch2 = await page.evaluate(() => document.querySelector('#idmp-docaction-ov select').selectedOptions[0].text); await mark(page, 'mraction', { chosen: ch2 });
  from = SLOG.length; await press(page, '#idmp-docaction-ov [data-docaction="ok"]'); const re = await slog(/§MODEL-DOCACTION table=m_inout /, from, 600000); await sleep(8000);
  const mst = await fieldValue(page, 'docstatus'); await mark(page, 'mrdone', { docstatus: mst, says: await words(page) });
  A('receipt_completed', /^(CO|Completed)/.test(mst) && ch2 === 'Complete', 'status=' + mst + ' chosen_for_you=' + ch2 + ' | ' + re.slice(0, 200));
  await sleep(2500); await recOff();
  // ── the Dashboard ──
  const erpPage = page, dash = await ctx.newPage(); dash.setDefaultTimeout(60000); from = SLOG.length;
  await dash.goto(SITE + 'capex/', { waitUntil: 'load', timeout: 300000 }); await dash.waitForFunction(() => window.__capex && window.__capex.rendered, null, { timeout: 600000 }); await sleep(4000);
  page = dash; cur = [W / 2, H / 2]; await recOn(dash);
  const tiles = () => dash.evaluate(() => ({ whose: (document.getElementById('whose') || {}).textContent || '', tiles: Array.from(document.querySelectorAll('#view .card')).map((c) => { const r = c.getBoundingClientRect(); return { k: c.getAttribute('data-tile'), t: c.innerText.replace(/\s+/g, ' ').trim().slice(0, 160), r: [Math.round(r.x), Math.round(r.y), Math.round(r.width), Math.round(r.height)] }; }), values: Array.from(document.querySelectorAll('#view [data-flat]')).map((e) => e.getAttribute('data-flat') + '=' + e.getAttribute('data-value')) }));
  let g = await tiles(); await mark(dash, 'dashall', { dash: g }); await sleep(2000);
  const pl = await dash.locator('#fProject').evaluate((e) => (Array.from(e.options).find((x) => x.text.includes('Cabling')) || {}).text || ''); await mark(dash, 'filterask'); await choose(dash, '#fProject', pl, true); await sleep(3000);
  g = await tiles(); await mark(dash, 'dashours', { dash: g });
  const val = (k) => (g.values.find((v) => v.startsWith(k + '=')) || '').split('=').slice(1).join('=');
  note('§TAKE_DASH ' + JSON.stringify(g.values));
  A('dash_ours', /(^|\D)300\.00/.test(val('work_received')) && /836062\.50|836,062\.50/.test(val('work_ordered')), 'work_received=' + val('work_received') + ' work_ordered=' + val('work_ordered') + ' share=' + val('work_received_share') + ' active=' + val('active_projects') + ' | ' + g.whose);
  await sleep(5000);
  await press(dash, '#nav a[data-view="projects"]'); await dash.waitForSelector('table[data-tile="projects"]', { timeout: 30000 }); await sleep(1800); await mark(dash, 'dashlist', { text: await textOf(dash, '#view') });
  await press(dash, 'table[data-tile="projects"] a.open'); await dash.waitForSelector('.ppage', { timeout: 30000 }); await sleep(2500); await mark(dash, 'dashproject', { text: (await textOf(dash, '#view')).slice(0, 700), dom: await dash.evaluate(() => Array.from(document.querySelectorAll('button.ptab')).map((b) => { const r = b.getBoundingClientRect(); return { n: b.innerText.trim(), r: [Math.round(r.x), Math.round(r.y), Math.round(r.width), Math.round(r.height)] }; })) });
  await press(dash, 'button.ptab[data-tab="cost"]'); await dash.waitForSelector('#costTable', { timeout: 30000 }); await sleep(2500);
  const cost = await dash.evaluate(() => { const R = (e) => { const r = e.getBoundingClientRect(); return [Math.round(r.x), Math.round(r.y), Math.round(r.width), Math.round(r.height)]; }; const t = document.getElementById('costTable'), w = document.querySelector('[data-workcard]');
    return { table: R(t), work: w ? R(w) : null, heads: Array.from(t.querySelectorAll('th')).map((x) => x.innerText.trim()), rows: Array.from(t.querySelectorAll('tbody tr')).map((r) => Array.from(r.children).map((c) => c.innerText.trim())), text: w ? w.innerText.replace(/\s+/g, ' ').trim() : '', lines: (document.querySelector('#view').innerText.match(/[\d,]+ lines[^\n]*/) || [''])[0] }; });
  await mark(dash, 'dashcost', { cost });
  A('dash_cost', cost.rows.some((r) => r[0] === 'Cutting' && /300\.00/.test(r[3])) && /1571 lines|1,571 lines/.test(cost.lines), JSON.stringify(cost.rows) + ' | ' + cost.text + ' | ' + cost.lines);
  await sleep(6000); await recOff(); page = erpPage; cur = [W / 2, H / 2];
  // ── the end: the day sheet after the receipt ──
  await page.bringToFront(); await sleep(1500); await recOn(page); await mark(page, 'back');
  const s2 = await daySheet('after'); const v = { ordered: cellBy(s2, 'Ordered'), done: cellBy(s2, 'Done so far'), left: cellBy(s2, 'Left'), pct: cellBy(s2, 'Percent') };
  note('§TAKE_SHEET ' + JSON.stringify({ heads: s2.heads.map((h) => h.n), row: s2.rows[0] }));
  A('sheet_after', s2.rows.length === 1 && v.ordered === '504' && v.done === '200' && v.left === '304' && v.pct === '39.68', JSON.stringify(v));
  await sleep(7000); await mark(page, 'end'); await recOff();
}

(async () => {
  const env = Object.assign({}, process.env); delete env.DBUS_SESSION_BUS_ADDRESS;
  const args = ['--hide-scrollbars', '--js-flags=--max-old-space-size=6144', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'];
  const profile = path.join(OUT, 'profile'); fs.rmSync(profile, { recursive: true, force: true });
  note('§TAKE start mode=' + MODE + ' seg=e load=' + os.loadavg()[0].toFixed(1) + ' card=not used, args=' + JSON.stringify(args) + ' day=' + DAY.iso);
  ctx = await chromium.launchPersistentContext(profile, { headless: true, channel: 'chromium', env, viewport: { width: W, height: H }, deviceScaleFactor: DSF, locale: 'en-US', acceptDownloads: true, args });
  await ctx.addInitScript(NO_PICKER); await ctx.addInitScript(NO_DRAW);
  ctx.on('request', (r) => { const u = new URL(r.url()); if (u.protocol === 'blob:' || u.protocol === 'data:') return; NET.hosts[u.host] = (NET.hosts[u.host] || 0) + 1; if (r.method() !== 'GET' && r.method() !== 'HEAD') { NET.sends++; note('§TAKE_SEND method=' + r.method() + ' host=' + u.host + ' bytes=' + (r.postData() || '').length); } });
  page = ctx.pages()[0] || await ctx.newPage(); ctx.pages().forEach(watch); ctx.on('page', watch); page.setDefaultTimeout(90000);
  note('§TAKE_SITE ' + (await (await ctx.request.get(SITE + 'erp/version.json')).text()).trim());
  const rec = recorder();
  try { if (!fs.existsSync(SAVED)) throw new Error('no saved copy from part 1'); await thePush(); await setUp(); MOUSE.length = 0; KEYS.length = 0; await film(); }
  catch (e) { A('run', false, String(e && e.stack || e)); for (const p of ctx.pages()) await p.screenshot({ path: path.join(OUT, 'fail_' + ctx.pages().indexOf(p) + '.png') }).catch(() => {}); }
  REC.on = false; REC.done = true; await rec;
  fs.writeFileSync(path.join(OUT, 'take_e.json'), JSON.stringify({ frames: REC.frames, marks: MARKS, keys: KEYS, mouse: MOUSE, viewport: [W, H], dsf: DSF, res: { pass, fail }, net: NET, mode: MODE, day: DAY }));
  fs.writeFileSync(path.join(OUT, 'e_slog.txt'), SLOG.join('\n'));
  A('nothing_sent', NET.sends === 0, 'requests that send=' + NET.sends + ' hosts=' + JSON.stringify(NET.hosts));
  say('§TAKE_RESULT e ' + (fail ? 'FAIL' : pass ? 'PASS' : 'INCONCLUSIVE') + ' mode=' + MODE + ' pass=' + pass + ' fail=' + fail + ' frames=' + REC.frames.length + ' marks=' + MARKS.length + ' console_errors=' + NET.errors.length + ' load=' + os.loadavg()[0].toFixed(1));
  await ctx.close(); process.exit(fail ? 1 : 0);
})().catch((e) => { say('§TAKE_RESULT e INCONCLUSIVE error ' + e.stack); process.exit(2); });
