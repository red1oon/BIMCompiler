// ⚠ DO NOT REMOVE — LEGACY side of W-P2P-UI (prompts/ERP_DEPTH_FILM.md §P2P-DEPTH SPEC): the purchase cycle keyed into the iDempiere web UI (pilot, :8088). Scope: windows 181/184/183/195 only,
// no SQL write. Run it under `flock ~/.cache/bim_bridge/pilot.lock`. READ the log (§P2P_UI legacy lines); exit code is not evidence.
'use strict';
const { sleep } = require('./ui');
const URL_ = process.env.LEGACY_URL || 'http://127.0.0.1:8088/webui/';
const VENDOR = 'Seed Farm Inc.', PRODUCT = 'Mulch', QTY = '10';
const DLG = '.z-window-highlighted:visible, .z-window-modal:visible, .z-window-overlapped:visible';

function make(page, U, say) {
  const inst = (n) => page.locator('[instancename="' + n + '"]:visible').first();
  const inp = (n) => page.locator('[instancename="' + n + '"]:visible input, input[instancename="' + n + '"]:visible').first();
  const tbtn = (t) => page.locator('[title^="' + t + '"]:visible').first();
  async function idle(ms) { await sleep(ms || 700); await page.waitForFunction(() => !/Processing \.\.\. Please wait/.test(document.body.innerText) && ![...document.querySelectorAll('.z-loading, .z-apply-loading-indicator, .z-loading-indicator, .z-apply-mask')].some((m) => m.getBoundingClientRect().width), null, { timeout: 120000 }).catch(() => {}); await sleep(400); }
  async function values(prefix) { return page.evaluate((pre) => { const o = {}; for (const e of document.querySelectorAll('[instancename^="' + pre + '"]')) { if (!e.offsetParent) continue; const i = e.matches('input,textarea') ? e : e.querySelector('input,textarea'); o[e.getAttribute('instancename').slice(pre.length)] = i ? (i.type === 'checkbox' ? i.checked : i.value) : (e.innerText || '').trim(); } return o; }, prefix); }
  async function status() { return page.evaluate(() => [...document.querySelectorAll('.adwindow-status, .adwindow-statusbar, .z-south')].filter(e => e.offsetParent).map(e => e.innerText.replace(/\s+/g, ' ').trim()).filter(Boolean)[0] || ''); }
  async function problems() { return page.evaluate(() => [...document.querySelectorAll('.z-window-highlighted, .z-messagebox-window, .z-notification')].filter(e => e.getBoundingClientRect().width).map(e => e.innerText.replace(/\s+/g, ' ').slice(0, 300))); }
  async function login() {
    await page.goto(URL_, { timeout: 120000 }); await page.waitForSelector('input.z-textbox', { timeout: 90000 });
    const f = await page.$$('input.z-textbox'); await f[0].fill('GardenAdmin'); await f[1].fill('GardenAdmin'); await page.keyboard.press('Enter');
    await page.waitForSelector('input.z-bandbox-input', { timeout: 90000 }); await idle();
  }
  async function openWindow(name) {
    const s = page.locator('input.z-bandbox-input').first(); await U.type(s, name); await idle(2000);
    const hit = page.locator('.z-bandbox-popup:visible .z-comboitem, .z-bandbox-popup:visible tr.z-listitem, .z-bandpopup:visible tr, .z-bandpopup:visible .z-treerow').filter({ hasText: name }).first();
    if (await hit.count()) await U.click(hit); else await U.key(page, 'Enter'); await idle(4000);
  }
  async function setText(n, v) { await U.type(inp(n), v); await U.key(page, 'Tab'); await idle(2200); return inp(n).inputValue(); }
  async function setCombo(n, label) { await U.click(inst(n).locator('a.z-combobox-button')); await idle(1200);
    const it = page.locator('.z-combobox-popup:visible .z-comboitem').filter({ hasText: label }).first(); await U.click(it); await idle(2000); return inp(n).inputValue(); }
  async function save() { await U.click(tbtn('Save Changes    Alt+S')); await idle(2500); const p = await problems(); if (p.length) throw new Error('save refused: ' + p.join(' | ')); }
  async function newRec() { await U.click(tbtn('New    Alt+N')); await idle(3000); }
  async function detail() { await U.click(tbtn('Detail record')); await idle(3000); }
  async function parent() { await U.click(tbtn('Parent Record')); await idle(3000); }
  async function complete(prefix) {
    await U.click(inst(prefix + 'DocAction')); await idle(2000); await U.pause(1200);
    await U.click(page.locator('button[title="OK"]:visible, button.btn-ok:visible').last()); await idle(6000);
    let v = await values(prefix);
    for (let i = 0; i < 60 && v.DocStatus !== 'Completed'; i++) { await sleep(2000); await idle(200); v = await values(prefix); }   // a busy server answers late: wait for the status, not for a fixed time
    say('§P2P_UI legacy ' + prefix + ' DocStatus=' + v.DocStatus + ' status="' + (await status()) + '"');
    if (v.DocStatus !== 'Completed') throw new Error(prefix + ' not completed: ' + (await problems()).join(' | ') + ' ' + (await status()));
    return v;
  }
  async function linePrefix(col) { const names = await page.$$eval('[instancename]', (e) => e.filter((x) => x.offsetParent).map((x) => x.getAttribute('instancename'))); const n = names.find((x) => new RegExp('\\d' + col + '$').test(x)); if (!n) throw new Error('no line field ' + col); return n.slice(0, -col.length); }
  async function createLines(pre, comboIdx, pick, btn) {
    await U.click(inst(pre + 'CreateLinesFrom')); await idle(8000);
    const d = page.locator(DLG).last();
    await U.click(d.locator('.z-combobox:visible').nth(comboIdx).locator('a.z-combobox-button')); await idle(3000);
    await U.click(page.locator('.z-combobox-popup:visible .z-comboitem').filter({ hasText: pick }).first()); await idle(3000);
    await U.click(d.locator('button:visible:has(i.z-icon-Refresh)').first()); await idle(9000);
    const rows = d.locator('tr.z-listitem'); say('§P2P_UI legacy createfrom rows=' + await rows.count() + ' ' + JSON.stringify((await rows.allInnerTexts()).map((t) => t.replace(/\s+/g, ' '))));
    out.createFromRow = (await rows.first().innerText()).replace(/\s+/g, ' ').trim();
    await U.click(rows.first().locator('.z-listitem-checkable').first()); await idle(2000); await U.pause(1200);
    await U.click(d.getByRole('button', { name: btn })); await idle(9000);
  }
  const out = {};
  return {
    out, values, status, login, idle,
    async po() {
      await openWindow('Purchase Order'); await newRec();
      await setText('C_Order0C_BPartner_ID', VENDOR); await setCombo('C_Order0AD_Org_ID', /^\s*HQ\s*$/); await setText('C_Order0M_Warehouse_ID', 'HQ Warehouse'); await save();
      await detail(); await newRec(); const pre = await linePrefix('M_Product_ID');
      await setText(pre + 'M_Product_ID', PRODUCT); await setText(pre + 'QtyEntered', QTY); await save();
      out.poLine = await values(pre); await parent(); const v = await complete('C_Order0'); out.po = v.DocumentNo; say('§P2P_UI legacy PO documentno=' + out.po);
    },
    async receipt() {
      await openWindow('Material Receipt'); await newRec();
      await setCombo('M_InOut0AD_Org_ID', /^\s*HQ\s*$/); await setText('M_InOut0C_Order_ID', out.po); await save();
      await detail(); await newRec(); const pre = await linePrefix('C_OrderLine_ID');
      await setCombo(pre + 'C_OrderLine_ID', new RegExp('^' + out.po + '_')); await save(); out.rcLine = await values(pre);
      await parent(); const v = await complete('M_InOut0'); out.receipt = v.DocumentNo; say('§P2P_UI legacy RECEIPT documentno=' + out.receipt);
    },
    async invoice() {
      await openWindow('Purchase Invoice and Credit/Debit Note'); await newRec();
      await setCombo('C_Invoice0AD_Org_ID', /^\s*HQ\s*$/); await setText('C_Invoice0C_BPartner_ID', VENDOR); await save();
      await createLines('C_Invoice0', 2, out.receipt, 'Create lines from Invoice');
      const v = await complete('C_Invoice0'); out.invoice = v.DocumentNo; say('§P2P_UI legacy INVOICE documentno=' + out.invoice);
    },
    async payment() {
      await openWindow('Payment and Receipt'); await newRec();
      await setCombo('C_Payment0AD_Org_ID', /^\s*HQ\s*$/); await setCombo('C_Payment0C_DocType_ID', /AP.Payment/); await setText('C_Payment0C_Invoice_ID', out.invoice);
      out.payForm = await values('C_Payment0'); say('§P2P_UI legacy PAY form PayAmt=' + out.payForm.PayAmt + ' partner=' + out.payForm.C_BPartner_ID); await save();
      const v = await complete('C_Payment0'); out.payment = v.DocumentNo; say('§P2P_UI legacy PAYMENT documentno=' + out.payment);
    },
  };
}
module.exports = { make, VENDOR, PRODUCT, QTY };
