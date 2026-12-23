// ⚠ DO NOT REMOVE — TWIN side of W-P2P-UI (prompts/ERP_DEPTH_FILM.md §P2P-DEPTH SPEC): the same purchase cycle keyed into the shipped erp/idempiere.html (windows 181/184/183/195), headless,
// no GPU. READ the log (§P2P_UI twin lines); exit code is not evidence.
'use strict';
const http = require('http'), fs = require('fs'), path = require('path');
const VENDOR = /^Seed Farm/, PRODUCT = /Mulch/, QTY = '10';
const MIME = { '.html': 'text/html', '.js': 'text/javascript', '.mjs': 'text/javascript', '.json': 'application/json', '.wasm': 'application/wasm', '.css': 'text/css', '.png': 'image/png', '.db': 'application/octet-stream', '.sql': 'text/plain', '.svg': 'image/svg+xml' };
async function serve(root) {
  const srv = http.createServer((q, r) => { const p = decodeURIComponent(q.url.split('?')[0]), f = path.join(root, p);
    fs.stat(f, (e, s) => { if (e || s.isDirectory()) { r.writeHead(404); r.end(); return; } r.writeHead(200, { 'Content-Type': MIME[path.extname(p)] || 'application/octet-stream', 'Content-Length': s.size }); fs.createReadStream(f).pipe(r); }); });
  await new Promise((r) => srv.listen(0, r)); return srv;
}
function make(page, U, say, logs) {
  const w = (ms) => page.waitForTimeout(ms);
  const L = (s) => page.locator(s).first();
  const click = async (s, ms) => { await U.click(L(s)); await w(ms || 450); };
  const F = (c, t) => '#idmp-inline-mount ' + (t || 'input') + '[data-col="' + c + '"]';
  const opts = (c) => page.$$eval('#idmp-inline-mount select[data-col="' + c + '"] option', (o) => o.map((x) => ({ v: x.value, t: x.text })));
  const pick = async (c, re) => { let o; for (let i = 0; i < 20 && !o; i++) { o = (await opts(c)).find((x) => x.v && re.test(x.t)); if (!o) await w(300); } if (!o) throw new Error('no option ' + c + ' ' + re + ' ' + JSON.stringify((await opts(c)).slice(0, 8))); await U.select(L(F(c, 'select')), o.v); await w(900); return o; };
  const q = (sql) => page.evaluate((s) => window.__crud.withModelTrx((x) => x(s)), sql);
  const save = async () => { const n = logs.length; await click('#idmp-toolbar [data-tb="save"]', 2000); const bad = logs.slice(n).filter((l) => /§CRUD validate .*REJECT|DIALOG/.test(l)); if (bad.length) throw new Error('save refused: ' + bad.join(' | ').slice(0, 300)); };
  const tab = async (t) => { await click('#idmp-tabstrip .idmp-adtab[title="' + t + '"]', 1200); };
  const header = async (t) => { await tab(t); if (!(await page.$('#idmp-inline-mount [data-col]'))) await click('#idmp-toolbar [data-tb="toggle"]', 900); };
  const newRec = async () => { await click('#idmp-toolbar [data-tb="new"]', 1200); };
  async function openWindow(win) {
    const mid = await page.evaluate((id) => { const r = window.__idmpDb.exec("SELECT AD_Menu_ID FROM AD_Menu WHERE Action='W' AND AD_Window_ID=" + id + " AND IsActive='Y'"); return (r.length ? r[0].values.map((x) => x[0]) : []).find((i) => document.querySelector('#idmp-tree .idmp-row.leaf[data-menu-id="' + i + '"]')); }, win);
    const chain = await page.evaluate((id) => { const leaf = document.querySelector('#idmp-tree .idmp-row.leaf[data-menu-id="' + id + '"]'); const out = []; let n = leaf.parentElement.parentElement; while (n && n.id !== 'idmp-tree') { if (n.classList.contains('idmp-node')) out.unshift(n.querySelector(':scope > .idmp-row').getAttribute('data-menu-id')); n = n.parentElement; } return out; }, mid);
    for (const id of chain) { const open = await page.evaluate((i) => { const r = document.querySelector('#idmp-tree .idmp-row[data-menu-id="' + i + '"]'); return r && r.parentElement.classList.contains('open'); }, id); if (!open) await click('#idmp-tree .idmp-row[data-menu-id="' + id + '"]', 300); }
    await click('#idmp-tree .idmp-row.leaf[data-menu-id="' + mid + '"]'); await page.waitForSelector('#idmp-toolbar [data-tb="new"]'); await w(900);
  }
  async function form() { return page.$$eval('#idmp-inline-mount [data-col]', (e) => e.filter((x) => x.offsetParent && /INPUT|SELECT|TEXTAREA/.test(x.tagName)).reduce((o, x) => { o[x.getAttribute('data-col')] = x.tagName === 'SELECT' ? (x.selectedOptions[0] || {}).text : x.type === 'checkbox' ? x.checked : x.value; return o; }, {})); }
  async function complete(table, pk) {
    const n = logs.length; await click('[data-doc-action="CO"]', 4500);
    const da = logs.slice(n).filter((l) => new RegExp('§MODEL-DOCACTION table=' + table + ' ').test(l)).pop() || '';
    say('§P2P_UI twin ' + da.slice(0, 120)); if (!/ok=true status=CO/.test(da)) throw new Error(table + ' not completed: ' + (da || logs.slice(n).slice(-5).join(' | ')).slice(0, 300));
    logs.slice(n).filter((l) => /§MODEL-POST /.test(l)).forEach((l) => say('§P2P_UI twin ' + l.slice(0, 160)));
    return (/id=(-?\d+)/.exec(da) || [])[1];
  }
  const out = {};
  return {
    out, q, form,
    async boot(base) {
      await page.goto(base + '/erp/idempiere.html?lang=en_US', { waitUntil: 'networkidle' });
      await page.waitForFunction(() => !!window.__idmpDb && document.querySelector('#idmp-login-clients') && document.querySelector('#idmp-login-clients').children.length > 0, null, { timeout: 90000 });
    },
    async login() {
      await click("#idmp-login-clients .idmp-login-user:has(.nm:text-is('GardenWorld'))"); await page.waitForSelector('#idmp-login-step1:visible');
      await click("#idmp-login-users .idmp-login-user:has(.nm:text-is('GardenAdmin'))"); await page.waitForSelector('#idmp-login-step2:visible'); await click('#idmp-login-ok');
      await page.waitForFunction(() => document.querySelector('#idmp-tree') && document.querySelector('#idmp-tree').children.length > 0);
    },
    async po() {
      await openWindow(181); await newRec(); await pick('c_doctypetarget_id', /^Purchase Order/); await pick('c_bpartner_id', VENDOR); await pick('ad_org_id', /^HQ/); await save();
      await tab('TabLevel 1 · C_OrderLine'); await newRec(); await pick('m_product_id', PRODUCT); await U.type(L(F('qtyentered')), QTY); await L(F('qtyentered')).blur(); await w(900); out.poLine = await form(); await save();
      await header('TabLevel 0 · C_Order'); out.poId = await complete('c_order');
      out.po = (await q('SELECT documentno AS d FROM c_order WHERE c_order_id=' + out.poId))[0].d; say('§P2P_UI twin PO documentno=' + out.po);
    },
    async receipt() {
      await openWindow(184); await newRec(); await pick('ad_org_id', /^HQ/); await pick('c_bpartner_id', VENDOR); await pick('c_order_id', new RegExp(out.po)); await save();
      await tab('TabLevel 1 · M_InOutLine'); await newRec(); await pick('c_orderline_id', /./); out.rcLine = await form(); await save();
      await header('TabLevel 0 · M_InOut'); out.rcId = await complete('m_inout');
      out.receipt = (await q('SELECT documentno AS d FROM m_inout WHERE m_inout_id=' + out.rcId))[0].d; say('§P2P_UI twin RECEIPT documentno=' + out.receipt);
    },
    async invoice() {
      await openWindow(183); await newRec(); await pick('ad_org_id', /^HQ/); await pick('c_bpartner_id', VENDOR); await w(600); await save();
      await click('#idmp-content [data-proc-btn="CreateLinesFrom"]', 600); await page.waitForSelector('#idmp-infowin');
      await U.select(L('#idmp-infowin select[data-col="M_InOut_ID"]'), String(out.rcId)); await w(600);
      if (await page.$('#idmp-infowin select[data-col="C_Order_ID"]')) await page.selectOption('#idmp-infowin select[data-col="C_Order_ID"]', '').catch(() => {});
      await click('#idmp-infowin [data-act="refresh"]', 900);
      const rows = await page.$$eval('#idmp-infowin tbody tr', (e) => e.map((x) => x.innerText.replace(/\s+/g, ' ').trim())); say('§P2P_UI twin createfrom rows=' + rows.length + ' ' + JSON.stringify(rows));
      out.createFromRow = rows[0];
      await U.click(L('#idmp-infowin input[data-pick="0"]')); await w(600); await U.pause(1200); await click('#idmp-infowin [data-infoproc]', 1500);
      if (await page.$('#idmp-procdlg')) { await click('#idmp-procdlg [data-proc-run]', 3500); if (await page.waitForSelector('#idmp-procdlg [data-procdlg-ok]', { timeout: 15000 }).then(() => true, () => false)) await click('#idmp-procdlg [data-procdlg-ok]'); }
      await w(1500); out.invId = await complete('c_invoice');
      out.invoice = (await q('SELECT documentno AS d FROM c_invoice WHERE c_invoice_id=' + out.invId))[0].d; say('§P2P_UI twin INVOICE documentno=' + out.invoice);
    },
    async payment() {
      await openWindow(195); await newRec(); await pick('ad_org_id', /^HQ/); await pick('c_doctype_id', /^AP Payment/); await w(900); await pick('c_invoice_id', new RegExp(out.invoice)); await w(1500);
      out.payForm = await form(); say('§P2P_UI twin PAY form payamt=' + out.payForm.payamt + ' partner=' + out.payForm.c_bpartner_id); await save();
      out.payId = await complete('c_payment'); out.payment = (await q('SELECT documentno AS d FROM c_payment WHERE c_payment_id=' + out.payId))[0].d; say('§P2P_UI twin PAYMENT documentno=' + out.payment);
    },
  };
}
module.exports = { make, serve };
