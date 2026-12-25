// erp_form.js — how a script of this repository keys a record into the ERP's page as it is (prompts/ERP_IDEMPIERE_UX_PARITY.md §LF-DETAILPANE, §LF-TOOLBAR-STATE, §LF-FORMBUTTONS): New, fill, Save, and the
//   form then stands on the saved record; a tab through the pane (erp_tabs.js); a document action through the Document Action button and its dialog (bim-ootb erp/tests/doc_action.js). READ THE LOG, not the exit code.
// The tree served is the environment's: WITNESS_ROOT, BRIDGE_OOTB or OOTB; none set = stop (an old worktree written here as a default was a witness of code nobody runs).
// Every step is the user's own control. page.evaluate only READS: window.IdmpGridTab.snapshot() (the open tab) and window.__crud.withModelTrx (bundle + this session's signed ops).
'use strict';
const http = require('http'), fs = require('fs'), path = require('path'), os = require('os'), TABS = require('./erp_tabs.js');
const MIME = { '.html': 'text/html', '.js': 'text/javascript', '.mjs': 'text/javascript', '.json': 'application/json', '.css': 'text/css', '.wasm': 'application/wasm', '.png': 'image/png', '.svg': 'image/svg+xml', '.sql': 'text/plain' };
function root() {
  const r = process.env.WITNESS_ROOT || process.env.BRIDGE_OOTB || process.env.OOTB;
  if (!r || !fs.existsSync(path.join(r, 'erp', 'idempiere.html'))) { console.log('§ERP_FORM INCONCLUSIVE set BRIDGE_OOTB (or OOTB) to a bim-ootb checkout; got ' + JSON.stringify(r || '')); process.exit(2); }
  return path.resolve(r);
}
const today = () => { const d = new Date(); return [d.getFullYear(), d.getMonth() + 1, d.getDate()].map((x) => String(x).padStart(2, '0')).join('-'); };   // the local day, as the page's own default
const docAction = () => require(path.join(root(), 'erp', 'tests', 'doc_action.js'));
const CELL = (col) => ['input', 'select', 'textarea'].map((t) => '#idmp-inline-mount ' + t + '[data-col="' + col + '"]').join(', ');

// on(page, lines): the steps over a page some other harness opened; lines = that page's console texts, growing
function on(page, lines) {
  const o = { page, lines };
  o.wait = (ms) => page.waitForTimeout(ms);
  o.until = async (fn, ms) => { for (const t0 = Date.now(); ;) { const v = await fn(); if (v) return v; if (Date.now() - t0 > (ms || 12000)) return null; await page.waitForTimeout(100); } };
  o.line = (re, n0, ms) => o.until(() => lines.slice(n0).find((l) => re.test(l)), ms);                                  // the first console line since n0, or null
  o.sql = (q) => page.evaluate((s) => window.__crud.withModelTrx((x) => x(s)), q);                                       // bundle + this session's signed ops, as the model layer reads
  o.snap = () => page.evaluate(() => window.IdmpGridTab && window.IdmpGridTab.snapshot());
  o.status = () => page.$eval('#idmp-status-main', (e) => e.textContent.trim()).catch(() => '');
  // the stored value of a field of the open form (a number or date box shows legacy's text and keeps the stored value beside it); null = no such field
  o.value = (col) => page.evaluate((s) => { const e = document.querySelector(s); if (!e) return null; if (e.type === 'checkbox') return e.checked ? 'Y' : 'N'; const sh = e.getAttribute('data-shown'); return sh != null && sh === e.value ? e.getAttribute('data-raw') || '' : e.value; }, CELL(col));
  o.offered = (col) => page.$$eval(CELL(col), (e) => (e[0] && e[0].options ? Array.from(e[0].options).map((x) => x.value).filter((v) => v !== '') : []));
  o.fields = () => page.$$eval('#idmp-inline-mount [data-col]', (e) => Array.from(new Set(e.map((x) => x.getAttribute('data-col')))));
  // fill -> 'ok', or why a user cannot: 'absent' | 'locked' | 'hidden' | 'no-option'. The box is left (blur): that is what fires its callout and the dependent lookups.
  o.fill = async (col, v) => {
    const l = page.locator(CELL(col)).first(); if (!(await l.count())) return 'absent'; if (await l.isDisabled()) return 'locked'; if (!(await l.isVisible())) return 'hidden';
    const kind = await l.evaluate((e) => (e.tagName === 'SELECT' ? 'select' : e.type));
    if (kind === 'select') { if ((await o.offered(col)).indexOf(String(v)) < 0) return 'no-option'; await l.selectOption(String(v)); }
    else if (kind === 'checkbox') await l.setChecked(v === true || v === 'Y');
    else { await l.fill(String(v)); await l.blur(); }
    await page.waitForTimeout(350); return 'ok';
  };
  o.fillAll = async (vals) => { const r = []; for (const c of Object.keys(vals)) if (vals[c] !== undefined) r.push(c + '=' + (await o.fill(c, vals[c]))); console.log('   §ERP_FORM fills ' + r.join(' ')); return r; };
  o.openWindow = async (win, base) => { await page.goto(base + '/erp/idempiere.html?login=GardenAdmin&window=' + win, { waitUntil: 'load' }); await page.waitForSelector('#idmp-toolbar [data-tb="new"]', { timeout: 40000 }); await page.waitForTimeout(900); };
  // New. A tab without rows opens on an inserted record already (legacy: AbstractADWindowContent initQueryOnNew): then there is nothing to press.
  o.newRecord = async () => {
    if (!((await o.snap()) || {}).newMode) await page.click('#idmp-toolbar [data-tb="new"]:not([disabled])', { timeout: 8000 });
    if (!(await o.until(async () => ((await o.snap()) || {}).newMode && (await page.$('#idmp-inline-mount [data-col]')), 10000))) throw new Error('New did not insert a record: status "' + (await o.status()) + '"');
    await page.waitForTimeout(500);
  };
  // Save, then the record is read where the user reads it: the form stands on it. -> { committed, id, documentno, status } or { committed: false, reason }
  o.save = async (table) => {
    const n0 = lines.length, was = (await o.snap()) || {}, key = table.toLowerCase();
    await page.click('#idmp-toolbar [data-tb="save"]:not([disabled])', { timeout: 8000 });
    const l = await o.line(new RegExp('§(CRUD-PERSIST key=' + key + ' |CRUD-GATE key=' + key + '.*REJECT|CRUD validate key=' + key + ' .*REJECT|AD-MODELVAL-LIVE table=' + key + ' .*REJECT|MODEL-SAVE-ROLLBACK table=' + key + ' )'), n0, 20000);
    if (!l || !/§CRUD-PERSIST/.test(l)) return { committed: false, reason: l || 'no answer to Save; status "' + (await o.status()) + '"' };
    const at = await o.until(async () => { const s = await o.snap(); return s && !s.newMode && s.currentKey != null && (!was.newMode || s.rows.some((r) => r.pk === s.currentKey)) ? s : null; }, 8000);
    await page.waitForTimeout(600); const s = at && (await o.snap());
    const r = { committed: true, id: s ? s.currentKey : null, documentno: await o.value('documentno'), status: await o.status(), line: l };
    console.log('   §ERP_FORM saved table=' + key + ' the form stands on id=' + r.id + ' documentno=' + r.documentno + ' status="' + r.status + '"'); return r;
  };
  // a header typed into its window and saved: the form must then show the number that was typed. -> the record's key
  //   The number is typed last: choosing a numbered document type writes its own next number into the field (CalloutOrder.docType), as in legacy.
  o.document = async (win, table, vals, base) => {
    await o.openWindow(win, base || o.base); await o.newRecord(); await o.fillAll(Object.assign({}, vals, { documentno: undefined })); await o.fillAll({ documentno: vals.documentno }); const r = await o.save(table);
    if (!r.committed) throw new Error(table + ' did not save: ' + r.reason);
    if (r.id == null || r.documentno !== vals.documentno) throw new Error('after Save the form shows ' + table + ' ' + r.documentno + ' (key ' + r.id + '), not the one typed (' + vals.documentno + ')');
    return r.id;
  };
  // one line typed on a child tab -> its key
  o.addLine = async (spec, table, vals) => { await o.tab(spec); await o.newRecord(); await o.fillAll(vals); const r = await o.save(table); if (!r.committed || r.id == null) throw new Error(table + ' did not save: ' + (r.reason || 'the form does not stand on it')); return r.id; };
  o.tab = async (spec) => { await TABS.openTab(page, spec); await page.waitForTimeout(600); return o.snap(); };
  // a document action by the button and its dialog -> { ran, ok, shown (the form's Document Status after it), line }
  o.act = async (table, code) => {
    const key = table.toLowerCase(), n0 = lines.length, ran = await docAction().run(page, code);
    const l = ran && (await o.line(new RegExp('§(CRUD process committed key=' + key + ' |CRUD process key=' + key + ' .*REFUSED|FSM-CTX refused|AD-DOCFSM-LIVE .*REJECTED)'), n0, 30000)); await page.waitForTimeout(1200);
    const r = { ran, ok: /CRUD process committed/.test(l || ''), shown: await o.value('docstatus'), line: l || 'no answer' };
    console.log('   §ERP_FORM action=' + code + ' table=' + key + ' offered=' + ran + ' documentStatus=' + r.shown + ' ' + (r.line || '').slice(0, 220)); return r;
  };
  // a menu entry ('W' window, 'P' / 'R' process) by the one search box, as a user reaches it: the name typed, its row picked. The page is not reloaded.
  o.fromMenu = async (id, action) => {
    const col = action === 'W' ? 'AD_Window_ID' : 'AD_Process_ID', m = await page.evaluate(([k, i]) => { const r = window.__idmpDb.exec('SELECT AD_Menu_ID, Name FROM AD_Menu WHERE ' + k + '=' + Number(i) + " AND IsActive='Y'"); return (r.length ? r[0].values : []).filter((x) => document.querySelector('#idmp-tree .idmp-row.leaf[data-menu-id="' + x[0] + '"]'))[0]; }, [col, id]);
    if (!m) throw new Error('the menu has no entry for ' + col + ' ' + id);
    await page.fill('#idmp-search', m[1]); const row = '#idmp-gpop .gs-row[data-menu-id="' + m[0] + '"] .nm'; await page.waitForSelector(row, { timeout: 8000 }); await page.click(row);
    await page.waitForSelector(action === 'W' ? '#idmp-toolbar [data-tb="new"]' : '[data-proc-param]', { timeout: 40000 }); await page.waitForTimeout(900); return m[0];
  };
  // a menu process with its own parameter form: every value goes into the control the form shows. -> { ok, line, commit, fills }
  o.process = async (id, params) => {
    await o.fromMenu(id, 'P');
    const fills = {};
    for (const c of Object.keys(params)) { const l = page.locator('[data-proc-param="' + c + '"]').first(); if (!(await l.count())) { fills[c] = 'absent'; continue; }
      const op = await l.evaluate((e) => (e.options ? Array.from(e.options).map((x) => x.value) : null)); if (op && op.indexOf(String(params[c])) < 0) { fills[c] = 'no-option of ' + op.filter(Boolean).length; continue; }
      if (op) await l.selectOption(String(params[c])); else await l.fill(String(params[c])); await page.waitForTimeout(300); fills[c] = 'ok'; }
    if (Object.keys(fills).some((c) => fills[c] !== 'ok')) return { ok: false, line: 'not run', commit: '', fills };
    const n0 = lines.length; await page.click('[data-proc-run]'); const l = await o.line(new RegExp('§AD-PROC-LIVE proc=' + id + ' .*dispatched=|§PROC_PARAM_VALIDATE proc=' + id + ' .*REJECTED'), n0, 60000), c = /ok=Y/.test(l || '') && (await o.line(new RegExp('§PROC-COMMIT proc=' + id + ' '), n0, 30000));
    await page.waitForTimeout(1000); return { ok: /ok=Y/.test(l || ''), line: l || 'no answer', commit: c || '', fills };
  };
  // the form's "Create lines from" button: its Info Window, the given document picked in `col`, the rows whose key is in `keys` ticked, OK, the process dialog. -> { listed: [keys], picked }
  o.createLinesFrom = async (col, value, keys) => {
    const IW = '#idmp-infowin ', PD = '#idmp-procdlg '; await page.click('#idmp-content [data-proc-btn="CreateLinesFrom"]', { timeout: 10000 }); await page.waitForSelector(IW, { timeout: 10000 }); await page.waitForTimeout(500);
    const sel = IW + 'select[data-col="' + col + '"]', has = await page.$$eval(sel + ' option', (e) => e.map((x) => x.value)); if (has.indexOf(String(value)) < 0) throw new Error('the Info Window does not offer ' + col + ' ' + value + ': ' + JSON.stringify(has));
    await page.selectOption(sel, String(value)); await page.waitForTimeout(500);
    for (const c of ['C_Order_ID', 'M_InOut_ID']) if (c !== col && (await page.$(IW + 'select[data-col="' + c + '"]'))) await page.selectOption(IW + 'select[data-col="' + c + '"]', '').catch(() => {});
    await page.click(IW + '[data-act="refresh"]'); await page.waitForTimeout(900);
    const listed = await page.$$eval(IW + 'tbody tr', (e) => e.map((x) => x.getAttribute('data-key'))); let picked = 0;
    for (let i = 0; i < listed.length; i++) if (!keys || keys.map(String).indexOf(String(listed[i])) >= 0) { await page.check(IW + 'input[data-pick="' + i + '"]'); picked++; }
    if (picked) { await page.click(IW + '[data-infoproc]'); await page.waitForSelector(PD, { timeout: 10000 }); await page.click(PD + '[data-proc-run]'); await page.waitForSelector(PD + '[data-procdlg-ok]', { timeout: 20000 }); await page.click(PD + '[data-procdlg-ok]'); await page.waitForTimeout(1500); }
    console.log('   §ERP_FORM createLinesFrom ' + col + '=' + value + ' listed=' + JSON.stringify(listed) + ' picked=' + picked); return { listed, picked };
  };
  return o;
}
// start({ tag }): serves the tree, opens a browser with an empty op-log, echoes every § line of the page. -> the steps above + { base, errs, close, open(win) }
async function start(opts) {
  const R = root(), tag = (opts && opts.tag) || 'ERP';
  const srv = http.createServer((q, r) => { const f = path.join(R, decodeURIComponent(q.url.split('?')[0])); fs.stat(f, (e, s) => { if (!f.startsWith(R) || e || s.isDirectory()) { r.writeHead(404); r.end(); return; } r.writeHead(200, { 'Content-Type': MIME[path.extname(f)] || 'application/octet-stream', 'Content-Length': s.size }); fs.createReadStream(f).pipe(r); }); });
  await new Promise((r) => srv.listen(0, r));
  const { chromium } = require(process.env.PW || os.homedir() + '/bim-ootb/tests/node_modules/playwright'), browser = await chromium.launch({ args: ['--no-sandbox', '--disable-gpu'] }), page = await browser.newPage({ viewport: { width: 1440, height: 900 } }), lines = [], errs = [];
  page.on('console', (m) => { const t = m.text(); lines.push(t); if (/^§/.test(t)) console.log('   [' + tag + '] ' + t); }); page.on('pageerror', (e) => { errs.push(e.message); console.log('   [' + tag + '] PAGEERROR ' + String(e.stack || e).split('\n').slice(0, 5).join(' | ')); }); page.on('dialog', (d) => { console.log('   [' + tag + '] ALERT: ' + d.message()); d.accept(); });
  const o = on(page, lines); o.errs = errs; o.base = 'http://localhost:' + srv.address().port; o.root = R; o.open = (win) => o.openWindow(win, o.base); o.close = async () => { await browser.close(); srv.close(); };
  console.log('§ERP_FORM tree=' + R + ' base=' + o.base); return o;
}
module.exports = { root, on, start, docAction, today };
