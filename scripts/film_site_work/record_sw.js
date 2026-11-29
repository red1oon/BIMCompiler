// ⚠ DO NOT REMOVE — FILM "Site work" recorder, scenes 1, 4, 5 (spec: bim-compiler prompts/FILM_M2_SITE_MISSIONS.md REVISION 2026-11-29 (b); scene table, third column = the evidence line). READ <out>/record.log,
// <out>/evidence.log and the two full console logs (console_office.log, console_phone.log) after every run; the exit code is not evidence.
// ISSUE THIS PROVES OR DISPROVES: each scene the film shows really happened in the shipped viewer at the recorded commit. A beat is kept only when ALL its evidence lines are found in ITS slice of the page's console
//   (§SW_BEAT id= ok=true|false); a beat with a missing line is ok=false and the builder drops it (never faked). Stills are screenshots of the real pages (headless, CPU only, software rendering):
//   L/NNNN.png = the office (1920x1080), R/NNNN.png = the phone (456x933); rec.json lists the stills with their frame counts. The ONLY drawn things: the message card of scene 4 (it holds the product's own link text).
// PARAMETERS for phase 2 (re-take with `req`): SW_LINK_EXPR = a JS expression evaluated in the OFFICE page that returns the link to put on the message card (default: A._buildClashDeepLink of the chosen clash);
//   SW_S4_EXTRA = a regexp (source) that the phone's §HASH_PARSE line must also match (phase 2: 'req=' ... the `req` key in keys=...).
// Run: node record_sw.js <out dir> <sweep json> [pickIndex]
'use strict';
const C = require('./common.js'), S = require('./serve.js'), { chromium } = require(C.NM + 'playwright');
const OUT = C.path.resolve(process.argv[2]), SWEEP = C.path.resolve(process.argv[3]), PICK = Number(process.argv[4] || 0);
const FPS = 30, REC = [], LOG = [], EVID = [], FORBID = /HHS|Federated|JELAPANG|PJAM|ARTEX/i;
const say = s => { LOG.push(s); console.log(s); };
const cons = { O: [], P: [] }; let curL = null, curR = null, nL = 0, nR = 0, BEAT = null, stills = [];
for (const d of ['L', 'R']) C.fs.mkdirSync(C.path.join(OUT, d), { recursive: true });
const pad = n => String(n).padStart(4, '0');
async function names(page, f) { const txt = await page.evaluate(() => { if (!document.body) return ''; const out = [], w = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT); let n; while ((n = w.nextNode())) { const p = n.parentElement; if (!p || /^(OPTION|SELECT|SCRIPT|STYLE)$/.test(p.tagName) || !p.getClientRects().length) continue; out.push(n.nodeValue); } return out.join(' '); }).catch(() => ''); const m = FORBID.exec(txt); if (m) say('§SW_NAMESCAN HIT "' + m[0] + '" on ' + f); }
async function snapL(page) { const f = 'L/' + pad(nL++) + '.png'; await page.screenshot({ path: C.path.join(OUT, f) }); curL = f; await names(page, f); return f; }
async function snapR(page) { const f = 'R/' + pad(nR++) + '.png'; await page.screenshot({ path: C.path.join(OUT, f) }); curR = f; await names(page, f); return f; }
const still = o => stills.push(Object.assign({ beat: BEAT.id, l: curL, r: curR, frames: null, mode: 'full', tap: null, tapR: null }, o || {}));
async function beat(id, scene, need, fn, which) {
  BEAT = { id, scene }; stills = []; const arr = cons[which], m0 = arr.length; let err = null;
  try { await fn(); } catch (e) { err = String(e && e.message || e).split('\n')[0].slice(0, 220); }
  const all = arr.slice(m0), found = need.map(re => all.find(t => re.test(t)) || null), ok = !err && found.every(Boolean);
  found.forEach((l, i) => EVID.push('scene=' + scene + ' beat=' + id + ' ' + (l ? l.slice(0, 700) : 'MISSING ' + need[i])));
  REC.push({ id, scene, ok, stills: ok ? stills : [], dropped_stills: ok ? 0 : stills.length });
  say('§SW_BEAT id=' + id + ' scene=' + scene + ' ok=' + ok + ' stills=' + stills.length + ' evidence=' + JSON.stringify(found.map(l => l ? l.slice(0, 200) : null)) + (err ? ' error="' + err + '"' : ''));
  return ok;
}
const center = (page, sel) => page.evaluate(s => { const e = document.querySelector(s); if (!e) return null; const r = e.getBoundingClientRect(); return [Math.round(r.left + r.width / 2), Math.round(r.top + r.height / 2)]; }, sel);
(async () => {
  if (!(await C.waitFree(say))) { say('§SW_RECORD_FAIL another browser run never ended'); process.exit(2); }
  const sw = JSON.parse(C.fs.readFileSync(SWEEP, 'utf8')), cand = sw.filter(o => o.desc && o.desc.level === 'room' && o.line && /door=\S/.test(o.line));
  if (!cand.length) { say('§SW_RECORD_FAIL the sweep has no level=room clash with a door'); process.exit(1); }
  const pick = cand[PICK], head = C.gitHead(C.APP), BLDG = process.env.SW_BUILDING || 'Clinic';
  const srv = await S.start(C.APP, C.BLD, C.PORT, { port: C.OCI_PORT, certDir: C.CERT_DIR, localOf: C.LOCAL_OF }), base = 'http://127.0.0.1:' + C.PORT;
  say('§SW_RECORD app=' + C.APP + ' head=' + head + ' dirty=' + C.cp.execSync('git -C ' + C.APP + ' status --short | wc -l').toString().trim() + ' building=' + BLDG + ' pick=' + PICK + ' of ' + cand.length + ' candidates pair=' + pick.pair + ' idx=' + pick.idx + ' guids=' + pick.c.slice(0, 2).join('~'));
  say('§SW_RECORD building_file=' + C.LOCAL_OF[BLDG + '.db'] + ' md5=' + S.md5(C.path.join(C.BLD, C.LOCAL_OF[BLDG + '.db'])) + ' (the landing card opens ' + BLDG + '.db; the same name is answered from this local file)');
  say('§SW_RECORD uptime=' + C.cp.execSync('uptime').toString().trim());
  const br = await chromium.launch({ args: C.CHROME_ARGS });
  const wire = (page, k, tag) => { page.setDefaultTimeout(300000); page.on('console', m => cons[k].push(m.text())); page.on('pageerror', e => say('  [' + tag + ' pageerror] ' + String(e.message).slice(0, 200))); page.on('dialog', d => d.dismiss().catch(() => {})); };
  // ================= OFFICE: the landing page -> the building card, as a user does =================
  const octx = await br.newContext({ ignoreHTTPSErrors: true, viewport: { width: 1920, height: 1080 } }), land = await octx.newPage();
  await land.goto(base + '/index.html', { waitUntil: 'load' }); await land.waitForTimeout(2500); await land.evaluate(() => openHub());
  await land.waitForSelector('.hub-card[data-bld="' + BLDG + '"]', { timeout: 60000 });
  const [O] = await Promise.all([octx.waitForEvent('page', { timeout: 60000 }), land.click('.hub-card[data-bld="' + BLDG + '"]')]); wire(O, 'O', 'office');
  say('§SW_READY office viewer_ready=' + await C.readyViewer(O, 400) + ' url=' + O.url().replace(/https:\/\/objectstorage[^/]*\/n\/[^/]*\/b\/[^/]*\/o\//, '<OCI>/') + ' (not filmed)'); await O.waitForTimeout(2500);
  const pairKey = pick.pair;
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
    const info = await O.evaluate(k => { const rows = APP._clashListDiv ? APP._clashListDiv.querySelectorAll('[data-clash-idx]').length : -1; return { total: (APP._currentClashes || []).length, rows }; }, pairKey);
    const cl = [...cons.O].reverse().find(t => new RegExp('^§CLASH_MATRIX_COUNT ' + pairKey.replace(/[|]/g, '\\|') + ' = (\\d+)').test(t)), cn = cl ? Number((/ = (\d+)/.exec(cl) || [])[1]) : -1;
    cons.O.push('§SW_LIST pair=' + pairKey + ' total=' + info.total + ' rows=' + info.rows + ' count_line=' + cn + ' equal=' + (info.total === info.rows && info.total === cn)); listTotal = info.total;
    await snapL(O); still({ frames: null }); }, 'O');
  // ---- link production (not filmed): fly to the chosen clash in the office view, then the product's own link builder ----
  const linkExpr = process.env.SW_LINK_EXPR || '(function(){ var c = APP._currentClashes[' + pick.idx + ']; return APP._buildClashDeepLink(c); })()';
  const sameGuids = await O.evaluate(i => { const c = APP._currentClashes[i]; return c ? c[0] + '~' + c[1] : null; }, pick.idx);
  await O.evaluate(i => APP._flyToClash(i), pick.idx); await O.waitForTimeout(3500);
  const link = await O.evaluate(linkExpr);
  say('§SW_LINK chosen_row_guids=' + sameGuids + ' sweep_guids=' + pick.c.slice(0, 2).join('~') + ' same=' + (sameGuids === pick.c.slice(0, 2).join('~')) + ' link=' + link);
  if (sameGuids !== pick.c.slice(0, 2).join('~')) throw new Error('the office list row ' + pick.idx + ' of ' + pairKey + ' is not the swept clash');
  const lastOffice = curL;
  // ================= PHONE =================
  const pctx = await br.newContext(Object.assign({ ignoreHTTPSErrors: true }, C.PHONE_CTX)), P = await pctx.newPage(); wire(P, 'P', 'phone');
  const esc = x => String(x).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;');
  const card = `<html><head><meta name="viewport" content="width=device-width,initial-scale=1"></head><body style="margin:0;background:#0b1220;font-family:'DejaVu Sans',sans-serif;color:#e2e8f0">
    <div style="padding:18px 16px 12px;background:#111c33;border-bottom:1px solid #1e2c4a;font-size:18px"><b>Office</b><span style="color:#7d8db0;font-size:14px;margin-left:10px">to Site worker</span></div>
    <div style="margin:22px 14px;padding:14px 14px 12px;background:#1b2a4a;border-radius:16px;border-top-left-radius:4px;max-width:420px">
      <div style="font-size:19px;margin-bottom:10px">Clash to check on site:</div>
      <a id="lnk" href="${esc(link)}" style="color:#7dd3fc;font-size:14px;line-height:1.35;word-break:break-all;text-decoration:underline">${esc(link)}</a>
      <div style="text-align:right;color:#7d8db0;font-size:12px;margin-top:8px">example.com</div></div></body></html>`;
  await beat('s4', 4, [/^§HASH_PARSE keys=.*clash=\S+~\S+ db=true/, /^§CLASH_DETAIL guidA=/], async () => {
    await P.setContent(card, { waitUntil: 'load' }); await P.waitForTimeout(600); await snapR(P); still({ mode: 'split', l: lastOffice, frames: 60 });
    const c = await center(P, '#lnk'); await snapR(P); still({ mode: 'split', l: lastOffice, frames: 14, tapR: c });
    await Promise.all([P.waitForNavigation({ waitUntil: 'domcontentloaded', timeout: 120000 }), P.tap('#lnk')]);
    say('§SW_READY phone viewer_ready=' + await C.readyViewer(P, 400) + ' url=' + P.url().replace(/https:\/\/objectstorage[^/]*\/n\/[^/]*\/b\/[^/]*\/o\//, '<OCI>/').slice(0, 220));
    for (let i = 0; i < 60 && !cons.P.some(t => /^§CLASH_DETAIL guidA=/.test(t)); i++) await P.waitForTimeout(500);
    await P.waitForTimeout(3500); await snapR(P); still({ mode: 'split', l: lastOffice, frames: null });
    if (process.env.SW_S4_EXTRA) { const hp = cons.P.find(t => /^§HASH_PARSE /.test(t)) || ''; if (!new RegExp(process.env.SW_S4_EXTRA).test(hp)) throw new Error('§HASH_PARSE lacks ' + process.env.SW_S4_EXTRA + ': ' + hp); } }, 'P');
  // ---- scene 5: Go there -> the sentence -> Show the way ----
  await beat('s5', 5, [/^§GO_THERE level=room storey=\S.* door=\S/, /^§GO_THERE_ROUTE door=\S.* meshes=[1-9]/], async () => {
    for (let i = 0; i < 40 && !(await P.evaluate(() => { const b = document.getElementById('clash-gothere-btn'); return !!(b && b.style.display !== 'none'); })); i++) await P.waitForTimeout(500);
    const c = await center(P, '#clash-gothere-btn'); if (!c) throw new Error('no Go there button'); await snapR(P); still({ mode: 'split', l: lastOffice, frames: 16, tapR: c });
    await P.tap('#clash-gothere-btn'); for (let i = 0; i < 60 && !(await P.evaluate(() => { const t = document.getElementById('gothere-text'); return !!(t && t.textContent && t.textContent.indexOf('·') > 0); })); i++) await P.waitForTimeout(300);
    await P.waitForTimeout(800); await snapR(P); still({ mode: 'split', l: lastOffice, frames: null });
    const sentence = await P.evaluate(() => document.getElementById('gothere-text').textContent); cons.P.push('§SW_SENTENCE ' + sentence);
    const c2 = await center(P, '#gothere-route'); if (!c2) throw new Error('no Show the way button'); await snapR(P); still({ mode: 'split', l: lastOffice, frames: 16, tapR: c2 });
    await P.tap('#gothere-route'); for (let i = 0; i < 40 && !cons.P.some(t => /^§GO_THERE_ROUTE /.test(t)); i++) await P.waitForTimeout(300); await P.waitForTimeout(1800); await snapR(P); still({ mode: 'split', l: lastOffice, frames: null }); }, 'P');
  C.fs.writeFileSync(C.path.join(OUT, 'rec.json'), JSON.stringify({ fps: FPS, head, building: BLDG, link, pick: { pair: pick.pair, idx: pick.idx, guids: pick.c.slice(0, 2), line: pick.line, text: pick.desc && pick.desc.text }, listTotal, beats: REC }, null, 1));
  C.fs.writeFileSync(C.path.join(OUT, 'evidence.log'), EVID.join('\n') + '\n'); C.fs.writeFileSync(C.path.join(OUT, 'record.log'), LOG.join('\n') + '\n');
  C.fs.writeFileSync(C.path.join(OUT, 'console_office.log'), cons.O.join('\n') + '\n'); C.fs.writeFileSync(C.path.join(OUT, 'console_phone.log'), cons.P.join('\n') + '\n');
  const ocisum = srv.ociLog.reduce((a, r) => { a[r.p.split('/').pop()] = (a[r.p.split('/').pop()] || 0) + 1; return a; }, {}); say('§SW_RECORD oci_host_requests=' + JSON.stringify(ocisum).slice(0, 400));
  await br.close(); srv.close(); process.exit(0);
})().catch(e => { say('§SW_RECORD_FAIL ' + (e && e.stack || e)); C.fs.writeFileSync(C.path.join(OUT, 'record.log'), LOG.join('\n') + '\n'); C.fs.writeFileSync(C.path.join(OUT, 'evidence.log'), EVID.join('\n') + '\n'); C.fs.writeFileSync(C.path.join(OUT, 'console_office.log'), cons.O.join('\n') + '\n'); C.fs.writeFileSync(C.path.join(OUT, 'console_phone.log'), cons.P.join('\n') + '\n'); process.exit(1); })
