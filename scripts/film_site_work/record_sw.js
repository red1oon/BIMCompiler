// ⚠ DO NOT REMOVE — FILM "Site work" recorder, scenes 1-7 (spec: bim-compiler prompts/FILM_M2_SITE_MISSIONS.md REVISION 2026-11-29 (b); the scene table's third column = the evidence line). READ <out>/record.log,
// <out>/evidence.log and the three full console logs (console_office.log, console_phone.log, console_erp.log) after every run; the exit code is not evidence.
// ISSUE THIS PROVES OR DISPROVES: each scene the film shows really happened in the shipped viewer + ERP pages at the recorded commit. A beat is kept only when ALL its evidence lines are found in ITS slice of the
//   page consoles (§SW_BEAT id= ok=true|false); a beat with a missing line is ok=false and the builder drops it (never faked). Stills are screenshots of the real pages (headless, CPU only, software rendering):
//   L/NNNN.png = the office (1920x1080), R/NNNN.png = the phone (456x933); rec.json lists the stills with frame counts and key cues. The ONLY drawn thing besides the cards: the message card of scene 4 (it holds the
//   product's own link text, taken from the share the product made in scene 2).
// TWO DEVICES = TWO BROWSER CONTEXTS (two IndexedDB ledgers). Hand-overs (handover.js, recorder-side): (1) before scene 4 the office's rows -> the worker device's ledger; (2) before scene 7 the worker's Update -> the office ledger.
// Scene 3 / 7 read the Request thread back from the ERP page's ledger (rows + text) into §SW_THREAD lines and COMPARE them: scene 7's second Update must carry the note typed in scene 6, else the beat is not kept.
// Run: node record_sw.js <out dir> <sweep json | dry> [pickIndex]       (dry = the first clash of the first pair; evidence of Go there relaxed; only for debugging a flow, never a take)
'use strict';
const C = require('./common.js'), S = require('./serve.js'), H = require('./handover.js'), { chromium } = require(C.NM + 'playwright');
const OUT = C.path.resolve(process.argv[2]), SWEEP = process.argv[3] || 'dry', PICK = Number(process.argv[4] || 0), DRY = SWEEP === 'dry';
const BLDG = process.env.SW_BUILDING || 'Clinic', ADDR = 'site.worker@example.com', NOTE = process.env.SW_NOTE || 'Pipe moved, the clash is clear now.';
const FPS = 30, KEYF = 4, REC = [], LOG = [], EVID = [], FORBID = /HHS|Federated|JELAPANG|PJAM|ARTEX/i;
const say = s => { LOG.push(s); console.log(s); };
const cons = { O: [], P: [], E: [], PE: [] }; let curL = null, curR = null, nL = 0, nR = 0, BEAT = null, stills = [];
for (const d of ['L', 'R']) C.fs.mkdirSync(C.path.join(OUT, d), { recursive: true });
const pad = n => String(n).padStart(4, '0'), sleep = ms => new Promise(r => setTimeout(r, ms));
async function names(page, f) { const txt = await page.evaluate(() => { if (!document.body) return ''; const out = [], w = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT); let n; while ((n = w.nextNode())) { const p = n.parentElement; if (!p || /^(OPTION|SELECT|SCRIPT|STYLE)$/.test(p.tagName) || !p.getClientRects().length) continue; out.push(n.nodeValue); } return out.join(' '); }).catch(() => ''); const m = FORBID.exec(txt); if (m) say('§SW_NAMESCAN HIT "' + m[0] + '" on ' + f); }
async function snapL(page) { const f = 'L/' + pad(nL++) + '.png'; await page.screenshot({ path: C.path.join(OUT, f) }); curL = f; await names(page, f); return f; }
async function snapR(page) { const f = 'R/' + pad(nR++) + '.png'; await page.screenshot({ path: C.path.join(OUT, f) }); curR = f; await names(page, f); return f; }
const still = o => stills.push(Object.assign({ beat: BEAT.id, l: curL, r: curR, frames: null, mode: 'full', tap: null, tapR: null, key: null, keys: null }, o || {}));
async function beat(id, scene, need, fn, which) {
  BEAT = { id, scene }; stills = []; const arr = [].concat(which).map(k => cons[k]), m0 = arr.map(a => a.length); let err = null;
  try { await fn(); } catch (e) { err = String(e && e.message || e).split('\n')[0].slice(0, 260); }
  const all = [].concat(...arr.map((a, i) => a.slice(m0[i]))), found = need.map(re => all.find(t => re.test(t)) || null), ok = !err && found.every(Boolean);
  found.forEach((l, i) => EVID.push('scene=' + scene + ' beat=' + id + ' ' + (l ? l.slice(0, 900) : 'MISSING ' + need[i])));
  REC.push({ id, scene, ok, stills: ok ? stills : [], dropped_stills: ok ? 0 : stills.length });
  say('§SW_BEAT id=' + id + ' scene=' + scene + ' ok=' + ok + ' stills=' + stills.length + ' evidence=' + JSON.stringify(found.map(l => l ? l.slice(0, 220) : null)) + (err ? ' error="' + err + '"' : ''));
  return ok;
}
const center = (page, sel) => page.evaluate(s => { const e = document.querySelector(s); if (!e) return null; const r = e.getBoundingClientRect(); return [Math.round(r.left + r.width / 2), Math.round(r.top + r.height / 2)]; }, sel);
// typed text: pairs of characters, a still each with key-sound offsets; the last still carries the return key
async function typeInto(page, snap, sel, text, mode, l) {
  const c = await center(page, sel); await page.waitForTimeout(250); await snap(page); still(Object.assign({ frames: 12 }, mode === 'full' ? { tap: c } : { mode, l, tapR: c }));
  await page.click(sel);
  for (let i = 0; i < text.length; i += 2) { const ch = text.slice(i, i + 2); await page.keyboard.type(ch); await snap(page); still(Object.assign({ frames: KEYF * ch.length, keys: ch.length > 1 ? [0, KEYF] : [0] }, mode === 'full' ? {} : { mode, l })); }
  await page.keyboard.press('Tab'); await page.waitForTimeout(300); await snap(page); still(Object.assign({ frames: 8, key: 'r' }, mode === 'full' ? {} : { mode, l })); }
const erpOpen = async (ctx, url, tag) => { const p = await ctx.newPage(); p.setDefaultTimeout(300000); p.on('dialog', d => d.dismiss().catch(() => {})); const k = tag === 'phone' ? 'PE' : 'E'; p.on('console', m => cons[k].push(m.text())); p.on('pageerror', e => say('  [erp pageerror] ' + String(e.message).slice(0, 200)));
  await p.goto(url, { waitUntil: 'load' }); await p.waitForFunction(() => document.querySelector('#idmp-toolbar button[data-tb="new"]') && window.IdmpGridTab && window.__crud, null, { timeout: 120000 }); await p.waitForTimeout(2500); return p; };
// the Request thread read back from the ERP page's ledger: rows + text (never typed here)
const readThread = (page, uu) => page.evaluate(uu => { const c = window.__crud; return c.withModelTrx(q => { const r = q('SELECT r_request_id AS id, documentno, summary, salesrep_id FROM r_request WHERE r_request_uu = ?', [uu])[0]; if (!r) return null;
  const u = q('SELECT name, email FROM ad_user WHERE ad_user_id = ?', [r.salesrep_id])[0] || {}; const ups = q('SELECT r_requestupdate_uu AS uu, result, created FROM r_requestupdate WHERE r_request_id = ? ORDER BY created, ABS(r_requestupdate_id)', [r.id]);
  return { id: r.id, documentno: r.documentno, summary: r.summary, assignee: u.name || null, email: u.email || null, updates: ups.map(x => ({ uu: x.uu, text: x.result, created: x.created })) }; }); }, uu);
async function showUpdates(page) {   // the Updates tab of the Request window, as a person opens it; returns what the page shows
  const info = await page.evaluate(() => { const tabs = [...document.querySelectorAll('#idmp-tabstrip > *')].map(e => ({ t: (e.textContent || '').trim(), cls: e.className })); return { tabs, strip: document.getElementById('idmp-tabstrip').style.display }; });
  say('§SW_ERP tabstrip=' + JSON.stringify(info));
  const idx = info.tabs.findIndex(t => /update/i.test(t.t)); if (idx < 0) throw new Error('the Request window shows no Updates tab; tabs=' + JSON.stringify(info.tabs.map(t => t.t)));
  await page.evaluate(i => document.querySelectorAll('#idmp-tabstrip > *')[i].click(), idx); await page.waitForTimeout(2500);
  const body = await page.evaluate(() => (document.getElementById('idmp-content').innerText || '').replace(/\s+/g, ' ').slice(0, 800)); say('§SW_ERP updates_tab_text=' + JSON.stringify(body)); return { idx, body }; }
(async () => {
  if (!(await C.waitFree(say))) { say('§SW_RECORD_FAIL another browser run never ended'); process.exit(2); }
  const sw = DRY ? null : JSON.parse(C.fs.readFileSync(C.path.resolve(SWEEP), 'utf8')), cand = DRY ? [] : sw.filter(o => o.desc && o.desc.level === 'room' && o.line && /door=\S/.test(o.line));
  if (!DRY && !cand.length) { say('§SW_RECORD_FAIL the sweep has no level=room clash with a door'); process.exit(1); }
  const pick = DRY ? null : cand[PICK], head = C.gitHead(C.APP);
  const srv = await S.start(C.APP, C.BLD, C.PORT, { port: C.OCI_PORT, certDir: C.CERT_DIR, localOf: C.LOCAL_OF }), base = 'http://127.0.0.1:' + C.PORT;
  say('§SW_RECORD app=' + C.APP + ' head=' + head + ' dirty=' + C.cp.execSync('git -C ' + C.APP + ' status --short | wc -l').toString().trim() + ' building=' + BLDG + ' mode=' + (DRY ? 'DRY (not a take)' : 'take') + (pick ? ' pick=' + PICK + ' of ' + cand.length + ' pair=' + pick.pair + ' idx=' + pick.idx + ' guids=' + pick.c.slice(0, 2).join('~') : ''));
  say('§SW_RECORD uptime=' + C.cp.execSync('uptime').toString().trim());
  const br = await chromium.launch({ args: C.CHROME_ARGS });
  const wire = (page, k, tag) => { page.setDefaultTimeout(300000); page.on('console', m => cons[k].push(m.text())); page.on('pageerror', e => say('  [' + tag + ' pageerror] ' + String(e.message).slice(0, 200))); page.on('dialog', d => d.dismiss().catch(() => {})); };
  // ================= OFFICE (one context = one ledger) =================
  const octx = await br.newContext({ ignoreHTTPSErrors: true, viewport: { width: 1920, height: 1080 } }); await octx.addInitScript(() => { try { localStorage.setItem('bim_clash_request', '1'); } catch (e) {} });   // the clash -> Request switch of the served commit (harmless where it does not exist)
  // staging (not filmed): the ERP login of this device and ONE assignee known to the ERP by his address, written through a real ERP page the way the people who make these rows do
  const E0 = await erpOpen(octx, base + '/erp/idempiere.html?login=GardenAdmin&window=232', 'office'); const fxUU = require('crypto').randomUUID();
  const made = await E0.evaluate(async ([uu, name, mail]) => { const f = { name, email: mail, isactive: 'Y', ad_user_uu: uu, notificationtype: 'X', islocked: 'N', isexpired: 'N', isinpayroll: 'N', isfullbpaccess: 'Y', issaleslead: 'N', failedlogincount: 0, isaddmailtextautomatically: 'N', issupportuser: 'N', isshipto: 'N', isbillto: 'N', isnopasswordreset: 'N', isnoexpire: 'N', isvendorlead: 'N' };
    const r = await new Promise(res => window.__crud.applyOpGroup([{ op_type: 'CRUD_CREATE', table: 'ad_user', id: null, fields: f, cas: null, stdDefaults: { actor: window.APP.actor, clientId: window.APP.clientId, orgId: 0 } }], res));
    return { committed: !!(r && r.committed), reason: r && r.reason, row: window.__crud.withModelTrx(q => q('SELECT ad_user_id AS id FROM ad_user WHERE ad_user_uu = ?', [uu])[0] || null) }; }, [fxUU, 'Site worker', ADDR]);
  say('§SW_STAGE assignee "Site worker" <' + ADDR + '> written through the ERP page ' + JSON.stringify(made) + ' (not filmed)'); await E0.close();
  const land = await octx.newPage(); await land.goto(base + '/index.html', { waitUntil: 'load' }); await land.waitForTimeout(2500); await land.evaluate(() => openHub());
  await land.waitForSelector('.hub-card[data-bld="' + BLDG + '"]', { timeout: 60000 });
  const [O] = await Promise.all([octx.waitForEvent('page', { timeout: 60000 }), land.click('.hub-card[data-bld="' + BLDG + '"]')]); wire(O, 'O', 'office');
  say('§SW_READY office viewer_ready=' + await C.readyViewer(O, 400) + ' url=' + O.url().replace(/https:\/\/objectstorage[^/]*\/n\/[^/]*\/b\/[^/]*\/o\//, '<OCI>/') + ' (not filmed)'); await O.waitForTimeout(2500);
  // the clash to film: from the sweep, or (dry) the first clash of the first pair
  let pairKey = pick && pick.pair, idx = pick && pick.idx;
  if (DRY) { pairKey = await (async () => { await O.evaluate(() => window._shortcuts.c()); for (let i = 0; i < 120 && !(await O.evaluate(() => !!(APP._clashMatrixDiv && APP._clashMatrixDiv.querySelector('[data-pair]')))); i++) await O.waitForTimeout(500); await O.waitForTimeout(3000);
    const ks = await O.evaluate(() => [...APP._clashMatrixDiv.querySelectorAll('[data-pair]')].map(c => c.getAttribute('data-pair'))); await O.evaluate(() => APP._dismissClashes(true)); await O.waitForTimeout(1500); return ks[0]; })(); idx = 0; }
  // ---- scene 1: the building, the clash matrix, one pair opened, its list ----
  let listTotal = null;
  await beat('s1', 1, [/§CLASH_MATRIX shown discs=/, /§CLASH_MATRIX_COUNT \S+ = \d+/, /§SW_LIST pair=\S+ total=\d+ rows=\d+ count_line=\d+ equal=true/], async () => {
    await snapL(O); still({ frames: null });
    await O.evaluate(() => window._shortcuts.c());
    for (let i = 0; i < 120 && !(await O.evaluate(() => !!(APP._clashMatrixDiv && APP._clashMatrixDiv.querySelector('[data-pair]')))); i++) await O.waitForTimeout(500);
    await O.waitForTimeout(3500); await snapL(O); still({ frames: null });
    const sel = '[data-pair="' + pairKey + '"]'; const c = await O.evaluate(s => { const e = APP._clashMatrixDiv.querySelector(s); if (!e) return null; const r = e.getBoundingClientRect(); return [Math.round(r.left + r.width / 2), Math.round(r.top + r.height / 2)]; }, sel);
    if (!c) throw new Error('pair cell not on screen: ' + pairKey); await snapL(O); still({ frames: 14, tap: c });
    await O.evaluate(s => { APP._clashMatrixDiv.querySelector(s).click(); }, sel);
    for (let i = 0; i < 60; i++) { await O.waitForTimeout(300); if (await O.evaluate(() => !!(APP._clashListDiv && APP._clashListDiv.querySelector('[data-clash-idx]')))) break; } await O.waitForTimeout(1500);
    const info = await O.evaluate(() => ({ total: (APP._currentClashes || []).length, rows: APP._clashListDiv ? APP._clashListDiv.querySelectorAll('[data-clash-idx]').length : -1 }));
    const cl = [...cons.O].reverse().find(t => new RegExp('^§CLASH_MATRIX_COUNT ' + pairKey.replace(/[|]/g, '\\|') + ' = (\\d+)').test(t)), cn = cl ? Number((/ = (\d+)/.exec(cl) || [])[1]) : -1;
    cons.O.push('§SW_LIST pair=' + pairKey + ' total=' + info.total + ' rows=' + info.rows + ' count_line=' + cn + ' equal=' + (info.total === info.rows && info.total === cn)); listTotal = info.total;
    await snapL(O); still({ frames: null }); }, 'O');
  const cc = await O.evaluate(i => { const c = APP._currentClashes[i]; return c ? c.slice(0, 9) : null; }, idx);
  if (pick && cc.slice(0, 2).join('~') !== pick.c.slice(0, 2).join('~')) throw new Error('the office list row ' + idx + ' of ' + pairKey + ' is not the swept clash');
  say('§SW_CLASH pair=' + pairKey + ' row=' + idx + ' guids=' + cc.slice(0, 2).join('~') + ' (' + (pick ? 'the swept clash: ' + pick.desc.text : 'dry') + ')');
  // ---- scene 2: long-press the clash -> "To a person" -> the address typed -> the thread opens -> Send ----
  let shareHref = null;
  await beat('s2', 2, [/^§CLASH_REQUEST assignee=\S+ user=found request=new update=1/, /^§CLASH_SHARE via=mailto to=\S+ req=1/], async () => {
    const pt = await O.evaluate(i => { const r = APP._clashListDiv.querySelector('[data-clash-idx="' + i + '"]'); if (!r) return null; r.scrollIntoView({ block: 'center' }); const b = r.getBoundingClientRect(); return [Math.round(b.left + b.width / 2), Math.round(b.top + b.height / 2)]; }, idx);
    if (!pt) throw new Error('list row not on screen: ' + idx); await O.waitForTimeout(500); await snapL(O); still({ frames: 14, tap: pt });
    await O.mouse.move(pt[0], pt[1]); await O.mouse.down();
    for (let i = 0; i < 60 && !(await O.evaluate(() => document.getElementById('site-cam-preview').classList.contains('active'))); i++) await O.waitForTimeout(250);
    await O.mouse.up(); await O.waitForTimeout(1500); await snapL(O); still({ frames: null });
    const bc = await center(O, '#clash-toperson-btn'); if (!bc) throw new Error('no "To a person" button on the snag preview'); await snapL(O); still({ frames: 14, tap: bc });
    await O.evaluate(() => document.getElementById('clash-toperson-btn').click()); for (let i = 0; i < 150 && !(await O.evaluate(() => !!document.getElementById('clashreq-to'))); i++) await O.waitForTimeout(200);
    await O.waitForTimeout(1500); await snapL(O); still({ frames: null });
    await typeInto(O, snapL, '#clashreq-to', ADDR, 'full');
    const gc = await center(O, '#clashreq-go'); await snapL(O); still({ frames: 12, tap: gc });
    const n0 = cons.O.length; await O.evaluate(() => document.getElementById('clashreq-go').click());
    for (let i = 0; i < 300 && !cons.O.slice(n0).some(t => /^§CLASH_SHARE /.test(t)); i++) await O.waitForTimeout(200); await O.waitForTimeout(1200);
    await snapL(O); still({ frames: null });
    shareHref = await O.evaluate(() => { const a = document.getElementById('clashreq-send'); return a ? a.href : null; }); if (!shareHref) throw new Error('no Send button after the share');
    const sc = await center(O, '#clashreq-send'); await snapL(O); still({ frames: 14, tap: sc });
    await O.evaluate(() => { const a = document.getElementById('clashreq-send'); a.addEventListener('click', e => { e.preventDefault(); console.log('§SW_SEND_CLICK held (no mail client is opened by the take) href_scheme=' + a.href.split(':')[0]); }, true); a.click(); });
    await O.waitForTimeout(800); await snapL(O); still({ frames: null }); }, 'O');
  if (!shareHref) throw new Error('scene 2 produced no share');
  const mq = new URL(shareHref.replace(/^mailto:[^?]*\?/, 'http://x/?')).searchParams, MAILTO = shareHref.replace(/^mailto:/, '').split('?')[0], SUBJ = mq.get('subject') || '', BODY = mq.get('body') || '';
  const link = (/(https?:\/\/\S+)\s*$/.exec(BODY) || [])[1]; if (!link || !/[#&]req=[0-9a-f-]{36}/.test(link)) throw new Error('the product\'s share link carries no req: ' + link);
  const reqUU = /[#&]req=([0-9a-f-]{36})/.exec(link)[1];
  say('§SW_LINK to=' + MAILTO + ' subject=' + JSON.stringify(SUBJ) + ' req=' + reqUU + ' link=' + link);
  // ---- scene 3: the ERP's Request window: the thread, its assignee, the first Update ----
  const rid = await O.evaluate(async uu => { await APP.lazy('missionproc'); const RL = await APP.requestLedger(); await RL.who(); const r = RL.rows('SELECT r_request_id AS id FROM r_request WHERE r_request_uu = ?', [uu])[0]; return r ? r.id : null; }, reqUU);
  say('§SW_THREAD_ID request_uu=' + reqUU + ' r_request_id=' + rid);
  const E3 = await erpOpen(octx, base + '/erp/idempiere.html?login=GardenAdmin&window=232&record=' + rid, 'office');
  await beat('s3', 3, [/^§SW_THREAD scene=3 request=\S+ assignee="Site worker" updates=1 first=".+"/, /^§SW_ERP updates_tab rows=\d+/], async () => {
    await E3.waitForTimeout(1500); await snapL(E3); still({ frames: null });
    const t = await readThread(E3, reqUU); if (!t) throw new Error('the Request is not in the ERP ledger of the office');
    cons.E.push('§SW_THREAD scene=3 request=' + t.documentno + ' assignee="' + t.assignee + '" updates=' + t.updates.length + ' first="' + String((t.updates[0] || {}).text || '').split('\n')[0].slice(0, 90) + '"');
    const u = await showUpdates(E3); cons.E.push('§SW_ERP updates_tab rows=' + (t.updates.length) + ' tab_index=' + u.idx); await snapL(E3); still({ frames: null }); }, 'E');
  const lastOffice3 = curL;
  // ================= WORKER DEVICE (a second context = a second ledger) =================
  const pctx = await br.newContext(Object.assign({ ignoreHTTPSErrors: true }, C.PHONE_CTX)); await pctx.addInitScript(() => { try { localStorage.setItem('bim_clash_request', '1'); } catch (e) {} });
  const PE = await erpOpen(pctx, base + '/erp/idempiere.html?login=GardenAdmin&window=232', 'phone');   // this device's ERP login (not filmed)
  say('§SW_STAGE worker device: ERP login recorded by a real ERP page (not filmed)');
  await H.handOver(E3, PE, 0, say, 'office->worker'); await E3.close();
  const since2 = await PE.evaluate('(' + H.maxIdInPage.toString() + ')()'); say('§SW_HANDOVER office->worker done; worker ledger max row id=' + since2); await PE.close();
  // ---- scene 4: the message -> tap -> the model opens and lands on the clash ----
  const P = await pctx.newPage(); wire(P, 'P', 'phone');
  const esc = x => String(x).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;'), lines = BODY.replace(link, '').trim().split('\n').filter(Boolean);
  const card = `<html><head><meta name="viewport" content="width=device-width,initial-scale=1"></head><body style="margin:0;background:#0b1220;font-family:'DejaVu Sans',sans-serif;color:#e2e8f0">
    <div style="padding:16px 16px 10px;background:#111c33;border-bottom:1px solid #1e2c4a;font-size:17px"><b>Office</b><span style="color:#7d8db0;font-size:13px;margin-left:10px">to Site worker</span></div>
    <div style="margin:18px 12px;padding:14px;background:#1b2a4a;border-radius:16px;border-top-left-radius:4px"><div style="font-size:18px;font-weight:700;margin-bottom:8px">${esc(SUBJ)}</div>
      <div style="font-size:15px;line-height:1.4;margin-bottom:10px">${lines.map(esc).join('<br>')}</div>
      <a id="lnk" href="${esc(link)}" style="color:#7dd3fc;font-size:12px;line-height:1.35;word-break:break-all;text-decoration:underline">${esc(link)}</a></div></body></html>`;
  await beat('s4', 4, [/^§HASH_PARSE keys=\S*req\S* .*clash=\S+~\S+ db=true/, /^§CLASH_DETAIL guidA=/], async () => {
    await P.setContent(card, { waitUntil: 'load' }); await P.waitForTimeout(600); await snapR(P); still({ mode: 'split', l: lastOffice3, frames: 75 });
    const c = await center(P, '#lnk'); await snapR(P); still({ mode: 'split', l: lastOffice3, frames: 14, tapR: c });
    await Promise.all([P.waitForNavigation({ waitUntil: 'domcontentloaded', timeout: 120000 }), P.tap('#lnk')]);
    say('§SW_READY phone viewer_ready=' + await C.readyViewer(P, 400) + ' url=' + P.url().replace(/https:\/\/objectstorage[^/]*\/n\/[^/]*\/b\/[^/]*\/o\//, '<OCI>/').slice(0, 260));
    for (let i = 0; i < 60 && !cons.P.some(t => /^§CLASH_DETAIL guidA=/.test(t)); i++) await P.waitForTimeout(500);
    await P.waitForTimeout(3500); await snapR(P); still({ mode: 'split', l: lastOffice3, frames: null }); }, 'P');
  // ---- scene 5: Go there -> the sentence -> Show the way ----
  await beat('s5', 5, [DRY ? /^§GO_THERE level=\w+ / : /^§GO_THERE level=room storey=\S.* door=\S/, /^§GO_THERE_ROUTE door=\S.* meshes=[1-9]/], async () => {
    for (let i = 0; i < 40 && !(await P.evaluate(() => { const b = document.getElementById('clash-gothere-btn'); return !!(b && b.style.display !== 'none'); })); i++) await P.waitForTimeout(500);
    const c = await center(P, '#clash-gothere-btn'); if (!c) throw new Error('no Go there button'); await snapR(P); still({ mode: 'split', l: lastOffice3, frames: 16, tapR: c });
    await P.tap('#clash-gothere-btn'); for (let i = 0; i < 60 && !(await P.evaluate(() => { const t = document.getElementById('gothere-text'); return !!(t && t.textContent && t.textContent.indexOf('·') > 0); })); i++) await P.waitForTimeout(300);
    await P.waitForTimeout(800); await snapR(P); still({ mode: 'split', l: lastOffice3, frames: null });
    const sentence = await P.evaluate(() => document.getElementById('gothere-text').textContent); cons.P.push('§SW_SENTENCE ' + sentence);
    const c2 = await center(P, '#gothere-route'); if (!c2) throw new Error('no Show the way button'); await snapR(P); still({ mode: 'split', l: lastOffice3, frames: 16, tapR: c2 });
    await P.tap('#gothere-route'); for (let i = 0; i < 40 && !cons.P.some(t => /^§GO_THERE_ROUTE /.test(t)); i++) await P.waitForTimeout(300); await P.waitForTimeout(1800); await snapR(P); still({ mode: 'split', l: lastOffice3, frames: null }); }, 'P');
  // ---- scene 6: Reply -> a photo, a short note -> Send -> the one-line confirmation ----
  let photoMeta = null;
  await beat('s6', 6, [/^§CLASH_REPLY request=\S+ thread=found note_chars=\d+ photo=[1-9]\d* voice=none update=1 team=\S+/], async () => {
    if (await P.evaluate(() => { const b = document.querySelector('#gothere-panel .bim-panel-close'); return !!(b && b.offsetWidth); })) { await P.tap('#gothere-panel .bim-panel-close'); await P.waitForTimeout(800); }
    for (let i = 0; i < 40 && !(await P.evaluate(() => { const b = document.getElementById('clash-reply-btn'); return !!(b && b.style.display !== 'none' && b.offsetWidth); })); i++) await P.waitForTimeout(500);
    const rc = await center(P, '#clash-reply-btn'); if (!rc) throw new Error('no Reply button (the link carries req?)'); await snapR(P); still({ mode: 'split', l: lastOffice3, frames: 14, tapR: rc });
    await P.tap('#clash-reply-btn'); for (let i = 0; i < 100 && !(await P.evaluate(() => !!document.getElementById('clash-reply-note'))); i++) await P.waitForTimeout(300); await P.waitForTimeout(1200);
    await typeInto(P, snapR, '#clash-reply-note', NOTE, 'split', lastOffice3);
    // the photo: the product's own capture of the model at the clash (the clash snag's JPEG), added through the function Photo calls after a capture (a headless browser has no camera)
    photoMeta = await P.evaluate(async () => { const A = window.APP; A._snagClash(0); for (let i = 0; i < 60; i++) { await new Promise(r => setTimeout(r, 250)); const mc = document.getElementById('site-cam-markup'); if (mc && mc.width > 10 && A._pendingClashSnag) break; }
      const blob = await A._getMarkupBlob(); if (A.closeSitePreview) A.closeSitePreview(); const name = 'reply_photo_' + new Date().toISOString().replace(/[-:]/g, '').replace(/\..*$/, '') + '.jpg'; await A.addClashReplyFile(blob, name); return { name, type: blob.type, bytes: blob.size }; });
    say('§SW_PHOTO the product\'s own capture of the model at the clash: ' + JSON.stringify(photoMeta)); await P.waitForTimeout(800); await snapR(P); still({ mode: 'split', l: lastOffice3, frames: null });
    const sc = await center(P, '#clash-reply-send'); await snapR(P); still({ mode: 'split', l: lastOffice3, frames: 14, tapR: sc });
    const n0 = cons.P.length; await P.tap('#clash-reply-send'); for (let i = 0; i < 200 && !cons.P.slice(n0).some(t => /^§CLASH_REPLY(_REFUSED)? /.test(t)); i++) await P.waitForTimeout(300); await P.waitForTimeout(1200);
    const st = await P.evaluate(() => (document.getElementById('clash-reply-status') || {}).textContent); cons.P.push('§SW_REPLY_STATUS ' + JSON.stringify(st)); await snapR(P); still({ mode: 'split', l: lastOffice3, frames: null }); }, 'P');
  const lastOffice6 = lastOffice3;
  // ---- the worker's Update -> the office ledger (the second hand-over) ----
  const PE2 = await erpOpen(pctx, base + '/erp/idempiere.html?login=GardenAdmin&window=232', 'phone');   // a fresh page: it reads the ledger the viewer wrote
  const since3 = since2;                                                                                   // rows the replay + login made are <= since2; the worker's reply is after
  const E7 = await erpOpen(octx, base + '/erp/idempiere.html?login=GardenAdmin&window=232&record=' + rid, 'office'); await E7.waitForTimeout(500);
  await H.handOver(PE2, E7, since3, say, 'worker->office', ['ad_session', 'ad_attachment']); await PE2.close();
  // ---- scene 7: the same Request window: the thread now holds the second Update with the note ----
  await E7.goto(base + '/erp/idempiere.html?login=GardenAdmin&window=232&record=' + rid, { waitUntil: 'load' }); await E7.waitForFunction(() => document.querySelector('#idmp-toolbar button[data-tb="new"]') && window.IdmpGridTab && window.__crud, null, { timeout: 120000 }); await E7.waitForTimeout(2500);
  await beat('s7', 7, [/^§SW_THREAD scene=7 request=\S+ updates=2 second_first_line_equals_note=true /, /^§SW_ERP updates_tab rows=2/], async () => {
    await snapL(E7); still({ frames: null });
    const t = await readThread(E7, reqUU); if (!t) throw new Error('the Request is not in the ERP ledger of the office'); const second = (t.updates[1] || {}).text || '', eq = second.split('\n')[0] === NOTE;
    cons.E.push('§SW_THREAD scene=7 request=' + t.documentno + ' updates=' + t.updates.length + ' second_first_line_equals_note=' + eq + ' note=' + JSON.stringify(NOTE) + ' second=' + JSON.stringify(second.slice(0, 200)));
    if (!eq || t.updates.length !== 2) throw new Error('the thread does not carry the worker\'s note: updates=' + t.updates.length + ' second=' + JSON.stringify(second.slice(0, 120)));
    const u = await showUpdates(E7); cons.E.push('§SW_ERP updates_tab rows=' + t.updates.length + ' tab_index=' + u.idx); await snapL(E7); still({ frames: null }); }, 'E');
  C.fs.writeFileSync(C.path.join(OUT, 'rec.json'), JSON.stringify({ fps: FPS, keyf: KEYF, head, building: BLDG, link, reqUU, note: NOTE, photo: photoMeta, pick: pick ? { pair: pick.pair, idx: pick.idx, guids: pick.c.slice(0, 2), line: pick.line, text: pick.desc && pick.desc.text } : null, listTotal, beats: REC }, null, 1));
  C.fs.writeFileSync(C.path.join(OUT, 'evidence.log'), EVID.join('\n') + '\n'); C.fs.writeFileSync(C.path.join(OUT, 'record.log'), LOG.join('\n') + '\n');
  for (const [k, f] of [['O', 'console_office.log'], ['P', 'console_phone.log'], ['E', 'console_erp.log'], ['PE', 'console_phone_erp.log']]) C.fs.writeFileSync(C.path.join(OUT, f), cons[k].join('\n') + '\n');
  await br.close(); srv.close(); process.exit(0);
})().catch(e => { say('§SW_RECORD_FAIL ' + (e && e.stack || e)); C.fs.writeFileSync(C.path.join(OUT, 'record.log'), LOG.join('\n') + '\n'); C.fs.writeFileSync(C.path.join(OUT, 'evidence.log'), EVID.join('\n') + '\n');
  for (const [k, f] of [['O', 'console_office.log'], ['P', 'console_phone.log'], ['E', 'console_erp.log'], ['PE', 'console_phone_erp.log']]) C.fs.writeFileSync(C.path.join(OUT, f), cons[k].join('\n') + '\n'); process.exit(1); });
