// ⚠ DO NOT REMOVE — the ERP helpers SHARED by film2.js (a file dragged into the ERP) and film3.js (Organise + the invoice inside), lifted out of film2.js UNCHANGED (one copy): the page query helpers, the window snapshot, the drop of a file, and check WIN
// (winShot: a still of an ERP window / dialog / tile is taken only when what is on screen holds the record the facts name, judged before and after the picture, the picture not blank) with check TOP (topDom) inside it. kit(C) -> the helpers; C is the facts.js context.
'use strict';
module.exports = function kit(C) {
  const { out, L, J, sleep, tmp, fs, path, SHOTS, cp, waitLog } = C; const TOPH = 540;
  const erpQ = (page) => (sql, params) => page.evaluate((s, p) => { const st = window.__idmpDb.prepare(s), o = []; try { if (p && p.length) st.bind(p); while (st.step()) { const r = st.getAsObject(), x = {}; for (const k in r) x[k.toLowerCase()] = r[k]; o.push(x); } } finally { st.free(); } return o; }, sql, params || []);
  const erpQT = (page) => (sql, params) => page.evaluate((s, p) => window.__crud.withTipQuery(q => q(s, p || [])), sql, params || []);
  const snap = (page) => page.evaluate(() => {
    const cellsOf = tr => { const o = {}; Array.prototype.forEach.call(tr.querySelectorAll('td[data-ad-col]'), td => { o[td.getAttribute('data-ad-col')] = td.textContent.trim(); }); return o; };
    const form = {}; Array.prototype.forEach.call(document.querySelectorAll('#idmp-inline-mount input[data-col], #idmp-inline-mount select[data-col]'), e => { form[e.getAttribute('data-col')] = e.value; });
    return { tabs: Array.prototype.map.call(document.querySelectorAll('#idmp-tabstrip .idmp-adtab'), e => e.textContent.trim()), active: (document.querySelector('#idmp-tabstrip .idmp-adtab.active') || { textContent: '' }).textContent.trim(),
      rows: Array.prototype.map.call(document.querySelectorAll('tr[data-ad-record]'), tr => ({ table: tr.getAttribute('data-ad-table'), id: tr.getAttribute('data-ad-record'), cells: cellsOf(tr) })), form, status: document.getElementById('idmp-status-main').textContent, lookupVisible: Array.prototype.filter.call(document.querySelectorAll('*'), e => e.children.length === 0 && e.textContent.trim() === 'Lookup Record' && e.offsetParent !== null).length, formVisible: (() => { const f = document.querySelector('#idmp-inline-mount input[data-col]'); return !!(f && f.offsetParent !== null); })(),
      note: Array.prototype.map.call(document.querySelectorAll('#door-drop-note [data-door-drop-file]'), r => ({ file: r.getAttribute('data-door-drop-file'), state: r.getAttribute('data-state'), text: r.textContent })) };
  });
  const grid = async (page) => { let s = await snap(page); if (!s.rows.length) { await page.click('#idmp-toolbar [data-tb="toggle"]'); await sleep(900); s = await snap(page); } return s; };
  const tabTo = async (page, name) => { const ok = await page.evaluate(n => { const e = Array.prototype.filter.call(document.querySelectorAll('#idmp-tabstrip .idmp-adtab'), x => x.textContent.trim() === n)[0]; if (e) e.click(); return !!e; }, name); if (!ok) throw new Error('no tab ' + name);
    await page.waitForFunction(n => (document.querySelector('#idmp-tabstrip .idmp-adtab.active') || { textContent: '' }).textContent.trim() === n, { timeout: 20000 }, name); await sleep(1100); };
  const homeCount = async (page, label) => { await page.waitForFunction(() => !!document.querySelector('#idmp-home .ds'), { timeout: 60000 }); await sleep(1800); return page.evaluate(l => { const t = Array.prototype.filter.call(document.querySelectorAll('#idmp-home .ds'), x => { const d = x.querySelector('.dl'); return d && d.textContent.trim() === l; })[0]; return t ? Number(t.getAttribute('data-ds-count')) : null; }, label); };
  const closeWindow = async (page) => { for (let i = 0; i < 8; i++) { if (await page.evaluate(() => !!document.getElementById('idmp-placeholder'))) return; await page.evaluate(() => { const x = document.querySelector('#idmp-wintabs .idmp-wintab.active .x') || document.querySelector('#idmp-wintabs .idmp-wintab .x'); if (x) x.click(); }); await sleep(900); } await page.waitForFunction(() => !!document.getElementById('idmp-placeholder'), { timeout: 20000 }); };
  const dropFiles = (page, files, sel) => page.evaluate((fs0, s) => { const dt = new DataTransfer(); fs0.forEach(f => { const u = Uint8Array.from(atob(f.b64), c => c.charCodeAt(0)); dt.items.add(new File([u], f.name, { type: '' })); }); const el = document.querySelector(s) || document.body, r = {};
    ['dragenter', 'dragover', 'drop'].forEach(n => { r[n] = !el.dispatchEvent(new DragEvent(n, { bubbles: true, cancelable: true, dataTransfer: dt })); }); return r; }, files.map(f => ({ name: f.name, b64: f.bytes.toString('base64') })), sel || 'body');
  const sig = async (page) => { const q = erpQT(page), o = {}, ts = ['c_invoice', 'c_invoiceline', 'fact_acct', 'i_invoice', 'ad_attachment', 'c_bpartner', 'm_product']; for (const t of ts) o[t] = Number((await q('SELECT count(*) AS n FROM ' + t, []))[0].n);
    o.ops = await page.evaluate(() => { const d = window.__crud.kernelDb(); const r = d ? d.exec('SELECT count(*) FROM kernel_ops') : []; return r.length ? Number(r[0].values[0][0]) : -1; }); return J(o); };
  const doneRe = (name) => new RegExp('^§DOOR-DROP file="' + name.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + '" bytes=\\d+ state=');
  const waitAsk = async (pg, from) => { await waitLog(pg, /^§DOOR-DROP-ASK-SHOWN/, from, 60000); await sleep(400); };

  // ---- check WIN: a still of an ERP window / dialog / tile is taken only when what is on screen holds the record the facts name (read from the page); judged before and after the picture; a blank picture is retaken ----
  out.win = out.win || [];
  const stdev = (f) => parseFloat(cp.spawnSync('convert', [f, '-format', '%[fx:standard_deviation]', 'info:'], { encoding: 'utf8' }).stdout) || 0;
  async function winShot(pg, id, note, expect, clipFn) {
    let ok = false, info = null, tries = 0, topDone = false; const f = path.join(SHOTS, id + '.png');
    for (; tries < 12 && !ok; tries++) { info = await expect(); if (!info.ok) { await sleep(1000); continue; }
      await sleep(500); let c = clipFn ? await clipFn() : { x: 0, y: 0, width: 1700, height: TOPH }; if (!topDone) { c = await C.topDom(pg, id, c); topDone = true; } await pg.screenshot({ path: f, clip: c }); const post = await expect(), sd = stdev(f);
      ok = post.ok && sd > 0.04; info = Object.assign({}, post, { pictureStdev: +sd.toFixed(3), clip: [c.x, c.y, c.width, c.height].map(Math.round) }); if (!ok) await sleep(1000); }
    const row = { still: id, ok, info, tries }; out.win.push(row); out.states[id] = { file: 'shots/' + id + '.png', note, clip: 'rect' };
    L('§FILM_WIN still=' + id + ' ok=' + ok + ' tries=' + tries + ' ' + J(info).slice(0, 420)); L('shot ' + id + ' ' + note); if (!ok) throw new Error('WIN: ' + id + ' does not show what the facts name'); return row; }
  const clipTop = async () => ({ x: 0, y: 0, width: 1700, height: TOPH });
  const clipAround = (sel) => async () => { const r = await C.pgRef.evaluate(s => { const e = document.querySelector(s); if (!e) return null; const b = e.getBoundingClientRect(); return { cy: b.top + b.height / 2 }; }, sel); const cy = r ? r.cy : 450; return { x: 0, y: Math.max(0, Math.min(900 - TOPH, Math.round(cy - TOPH / 2))), width: 1700, height: TOPH }; };
  const noteIs = (pg, file, state, rx) => async () => { const s = await snap(pg), r = s.note.filter(n => n.file === file)[0]; return { ok: !!r && r.state === state && rx.test(r.text), note: r }; };

  const topControlDom = async (pg) => { const y = await pg.evaluate(() => { const w = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT); let n; while ((n = w.nextNode())) { if (!n.nodeValue.trim() || !n.parentElement || /^(SCRIPT|STYLE|OPTION)$/.test(n.parentElement.tagName)) continue; const rg = document.createRange(); rg.selectNodeContents(n); const b = rg.getBoundingClientRect(); if (b.top > 150 && b.top < 700 && b.height > 6 && b.height < 40 && b.width > 20) return b.top + scrollY + b.height / 2; } return null; }); const r = await C.topDomMeasure(pg, y, 0);
    out.topControl.push({ kind: 'dom', what: 'a crop whose top edge runs through the middle of a line of text on the ERP page', y: Math.round(y), cutThrough: r.cutBefore, sample: r.sample }); L('§FILM_TOP_CONTROL dom: a deliberately mis-cropped still (top edge through the middle of the text "' + (r.sample[0] || '') + '") measures cutThrough=' + r.cutBefore + ' (must be above 0)'); };
  return { erpQ, erpQT, snap, grid, tabTo, homeCount, closeWindow, dropFiles, sig, doneRe, waitAsk, winShot, clipTop, clipAround, noteIs, topControlDom, stdev };
};
