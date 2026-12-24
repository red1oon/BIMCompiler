// ⚠ DO NOT REMOVE — FILM "Site work" rc2 recorder, scenes 1-8 (spec: bim-compiler prompts/FILM_M2_SITE_MISSIONS.md REVISION 2026-11-29 (i), the owner's scene list; the scene table's third column = the evidence lines).
// READ <out>/record.log, <out>/evidence.log and the console logs (console_office.log, console_phone.log, console_erp.log, console_phone_erp.log) after every run; the exit code is not evidence.
// ISSUE THIS PROVES OR DISPROVES: each scene the film shows really happened in the shipped viewer + ERP pages at the recorded commit. A beat is kept only when ALL its evidence lines are found in ITS slice of the
//   page consoles (§SW_BEAT id= ok=true|false); a beat with a missing line is ok=false and the builder drops it (never faked). Stills are screenshots of the real pages (headless, CPU only, software rendering):
//   L/NNNN.png = the office (1920x1080), R/NNNN.png = the phone (456x933); rec.json lists the stills with frame counts and key cues.
// DRAWN (recorder pages, never product code; the film never says so): the WhatsApp-style "Send to…" picker over the office frame (scene 2) and the chat on the phone (scene 4) — both hold EXACTLY the text the
//   product handed to wa.me (checked: text_equal=true); the relay diagram (scene 7, cards_sw.js) over the recorder's hand-over (handover.js); the photo in the HQ Update panel (scene 8) = a DOM insertion of the
//   same JPEG bytes the phone attached (§SW_MOCK_PHOTO). Everything else is the real application.
// TWO DEVICES = TWO BROWSER CONTEXTS (two IndexedDB ledgers). The worker's device: switch on (localStorage bim_clash_request=1), an ERP login (staging, not filmed), a fixed geolocation (§SW_GEO).
// rc1 FINDING handled here (scene 8): `?record=<ledger id>` is read before the ERP page's ledger sidecar is hydrated -> 0 records on screen (rc1 take2/console_erp.log:966). The office window is opened, the sidecar
//   awaited (__crud.withSidecar), THEN zoomed (IdmpHost.zoom) — and the beat requires `§ZOOM … landed=true` plus the note read back from the form's own fields.
// Run: node record_sw.js <out dir> <sweep json | dry> [candidate index]       (dry = the first clash of the first pair; evidence of Go there relaxed; only for debugging a flow, never a take)
'use strict';
const TABS = require('../erp_tabs.js');   // the window's tabs: the pane and the path row (the tab strip is gone, bim-ootb #4337)
const C = require('./common.js'), S = require('./serve.js'), H = require('./handover.js'), { chromium } = require(C.NM + 'playwright');
const OUT = C.path.resolve(process.argv[2]), SWEEP = process.argv[3] || 'dry', PICK = Number(process.argv[4] || 0), DRY = SWEEP === 'dry';
const BLDG = process.env.SW_BUILDING || 'Hospital', NOTE = process.env.SW_NOTE || 'Pipe moved, the clash is clear now.';
// the phone's position: the Hospital DBs hold no IfcSite latitude/longitude (project_metadata, spatial_structure of Hospital_extracted/meta/geo/library checked 2026-11-29) -> a neutral, stated coordinate
const GEO = { latitude: Number(process.env.SW_LAT || 3.1478), longitude: Number(process.env.SW_LON || 101.6953), accuracy: 12 };
const HOSP_DB = process.env.SW_DB || C.path.join(C.BLD, BLDG + '_extracted.db');
const FPS = 30, KEYF = 4, REC = [], LOG = [], EVID = [], FORBID = /HHS|Federated|JELAPANG|PJAM|ARTEX/i;
const say = s => { LOG.push(s); console.log(s); };
const cons = { O: [], P: [], E: [], PE: [] }; let curL = null, curR = null, nL = 0, nR = 0, BEAT = null, stills = [];
for (const d of ['L', 'R']) C.fs.mkdirSync(C.path.join(OUT, d), { recursive: true });
const pad = n => String(n).padStart(4, '0');
async function names(page, f) { const txt = await page.evaluate(() => { if (!document.body) return ''; const out = [], w = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT); let n; while ((n = w.nextNode())) { const p = n.parentElement; if (!p || /^(OPTION|SELECT|SCRIPT|STYLE)$/.test(p.tagName) || !p.getClientRects().length) continue; out.push(n.nodeValue); } return out.join(' '); }).catch(() => ''); const m = FORBID.exec(txt); if (m) say('§SW_NAMESCAN HIT "' + m[0] + '" on ' + f); }
async function snapL(page) { const f = 'L/' + pad(nL++) + '.png'; await page.screenshot({ path: C.path.join(OUT, f) }); curL = f; await names(page, f); return f; }
async function snapR(page) { const f = 'R/' + pad(nR++) + '.png'; await page.screenshot({ path: C.path.join(OUT, f) }); curR = f; await names(page, f); return f; }
// mode: 'full' (office, full frame) | 'phone' (the phone, centred; build_sw.js composites it into the phone frame measured by cards_sw.js) | 'drawn' (a cards_sw.js animation: the relay)
const still = o => stills.push(Object.assign({ beat: BEAT.id, l: curL, r: curR, frames: null, mode: 'full', tap: null, tapR: null, key: null, keys: null }, o || {}));
async function beat(id, scene, need, fn, which) {
  BEAT = { id, scene }; stills = []; const arr = [].concat(which).map(k => cons[k]), m0 = arr.map(a => a.length); let err = null;
  try { await fn(); } catch (e) { err = String(e && e.message || e).split('\n')[0].slice(0, 260); }
  const all = [].concat(...arr.map((a, i) => a.slice(m0[i]))), found = need.map(re => all.find(t => re.test(t)) || null), ok = !err && found.every(Boolean);
  found.forEach((l, i) => EVID.push('scene=' + scene + ' beat=' + id + ' ' + (l ? l.slice(0, 900) : 'MISSING ' + need[i])));
  REC.push({ id, scene, ok, stills: ok ? stills : [], dropped_stills: ok ? 0 : stills.length, error: err });
  say('§SW_BEAT id=' + id + ' scene=' + scene + ' ok=' + ok + ' stills=' + stills.length + ' evidence=' + JSON.stringify(found.map(l => l ? l.slice(0, 220) : null)) + (err ? ' error="' + err + '"' : ''));
  return ok;
}
const center = (page, sel) => page.evaluate(s => { const e = document.querySelector(s); if (!e) return null; const r = e.getBoundingClientRect(); if (!r.width || !r.height) return null; return [Math.round(r.left + r.width / 2), Math.round(r.top + r.height / 2)]; }, sel);
const waitFor = async (page, fn, arg, n, ms) => { for (let i = 0; i < (n || 60); i++) { if (await page.evaluate(fn, arg).catch(() => false)) return true; await page.waitForTimeout(ms || 300); } return false; };
// typed text: pairs of characters, a still each with key-sound offsets; the last still carries the return key
async function typeInto(page, sel, text) {
  const c = await center(page, sel); await page.waitForTimeout(250); await snapR(page); still({ mode: 'phone', frames: 12, tapR: c });
  await page.click(sel);
  for (let i = 0; i < text.length; i += 2) { const ch = text.slice(i, i + 2); await page.keyboard.type(ch); await snapR(page); still({ mode: 'phone', frames: KEYF * ch.length, keys: ch.length > 1 ? [0, KEYF] : [0] }); }
  await page.keyboard.press('Tab'); await page.waitForTimeout(300); await snapR(page); still({ mode: 'phone', frames: 8, key: 'r' }); }
const erpReady = p => p.waitForFunction(() => document.querySelector('#idmp-toolbar button[data-tb="new"]') && window.IdmpGridTab && window.__crud, null, { timeout: 120000 });
const erpOpen = async (ctx, url, tag) => { const p = await ctx.newPage(); p.setDefaultTimeout(300000); p.on('dialog', d => d.dismiss().catch(() => {})); const k = tag === 'phone' ? 'PE' : 'E'; p.on('console', m => cons[k].push(m.text())); p.on('pageerror', e => say('  [erp pageerror] ' + String(e.message).slice(0, 200)));
  await p.goto(url, { waitUntil: 'load' }); await erpReady(p); await p.waitForTimeout(2500); return p; };
// the Request thread read back from the ERP page's ledger: rows + text (never typed here)
const readThread = (page, uu) => page.evaluate(uu => { const c = window.__crud; return c.withModelTrx(q => { const r = q('SELECT r_request_id AS id, documentno, summary, salesrep_id FROM r_request WHERE r_request_uu = ?', [uu])[0]; if (!r) return null;
  const u = q('SELECT name, email FROM ad_user WHERE ad_user_id = ?', [r.salesrep_id])[0] || {}; const ups = q('SELECT r_requestupdate_uu AS uu, result, created FROM r_requestupdate WHERE r_request_id = ? ORDER BY created, ABS(r_requestupdate_id)', [r.id]);
  return { id: r.id, documentno: r.documentno, summary: r.summary, assignee: u.name || null, email: u.email || null, updates: ups.map(x => ({ uu: x.uu, text: x.result, created: x.created })) }; }); }, uu);
// what the ERP form shows: labels and the VALUES of its fields (innerText does not carry input values)
const formShows = page => page.evaluate(() => { const c = document.getElementById('idmp-content'); if (!c) return { text: '', values: [] }; const values = [...c.querySelectorAll('input, textarea, select')].filter(e => e.offsetWidth).map(e => e.tagName === 'SELECT' ? (e.options[e.selectedIndex] || {}).text || '' : e.value);
  return { text: (c.innerText || '').replace(/\s+/g, ' ').slice(0, 600), values, status: (document.querySelector('#idmp-statusbar, .idmp-status') || {}).textContent || '' }; });
const GPS_RE = /GPS|maps\.google\.com\/\?q=|google\.com\/maps/;
const esc = x => String(x).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;');
// ---- the DRAWN pages: WhatsApp-style, generic (no logo, no real person) ----
const pickerHtml = (bg, text) => `<html><head><meta charset="utf-8"><style>*{box-sizing:border-box;margin:0;padding:0} body{width:1920px;height:1080px;overflow:hidden;font-family:'DejaVu Sans',sans-serif;background:#000 url('${bg}') 0 0/1920px 1080px no-repeat}
  .sh{position:absolute;inset:0;background:rgba(0,0,0,.55)} .dl{position:absolute;left:640px;top:70px;width:640px;height:940px;background:#111b21;border-radius:14px;color:#e9edef;display:flex;flex-direction:column;overflow:hidden;box-shadow:0 12px 48px rgba(0,0,0,.6)}
  .hd{background:#202c33;padding:22px 26px;font-size:24px;font-weight:700;display:flex;align-items:center;gap:18px} .hd span{color:#8696a0;font-size:26px}
  .sr{margin:16px 22px 6px;background:#202c33;border-radius:10px;padding:12px 16px;color:#8696a0;font-size:17px} .sec{color:#00a884;font-size:15px;letter-spacing:1px;margin:14px 26px 6px}
  .ct{display:flex;align-items:center;gap:16px;padding:12px 26px;font-size:19px;cursor:pointer} .ct.sel{background:#2a3942} .av{width:46px;height:46px;border-radius:50%;background:#6b7c85;display:flex;align-items:center;justify-content:center;font-weight:700;font-size:17px;color:#111b21}
  .ct .nm{flex:1} .ct .sub{display:block;color:#8696a0;font-size:14px;margin-top:3px} .ck{width:24px;height:24px;border-radius:50%;border:2px solid #8696a0;display:flex;align-items:center;justify-content:center;font-size:15px;color:#111b21}
  .ct.sel .ck{background:#00a884;border-color:#00a884} .pv{margin:auto 22px 0;background:#0b141a;border-radius:10px;padding:12px 14px} .pv b{display:block;color:#8696a0;font-size:13px;margin-bottom:6px;font-weight:400}
  #msg{white-space:pre-wrap;overflow-wrap:anywhere;font-size:14px;line-height:1.35;color:#d1d7db} .ft{display:flex;align-items:center;justify-content:space-between;padding:16px 22px 20px;font-size:17px;color:#8696a0;min-height:84px}
  #send{width:60px;height:60px;border-radius:50%;background:#00a884;color:#111b21;font-size:28px;display:none;align-items:center;justify-content:center} body.sel #send{display:flex}
  #toast{display:none;position:absolute;left:760px;top:960px;width:400px;text-align:center;background:#202c33;color:#e9edef;border-radius:10px;padding:14px;font-size:19px} body.sent .sh,body.sent .dl{display:none} body.sent #toast{display:block}</style></head>
  <body><div class="sh"></div><div class="dl"><div class="hd"><span>✕</span>Send to…</div><div class="sr">Search…</div><div class="sec">RECENT CHATS</div>
  ${[['SW', 'Site worker', 'Level 4 crew'], ['SS', 'Site supervisor', ''], ['PT', 'Project team', 'group'], ['SK', 'Store keeper', ''], ['SO', 'Safety officer', '']].map((c, i) => `<div class="ct" id="ct${i}"><div class="av">${c[0]}</div><div class="nm">${c[1]}${c[2] ? '<span class="sub">' + c[2] + '</span>' : ''}</div><div class="ck">✓</div></div>`).join('')}
  <div class="pv"><b>Message</b><div id="msg"></div></div><div class="ft"><span id="who">&nbsp;</span><div id="send">➤</div></div></div><div id="toast">Sent to Site worker</div></body></html>`;
const chatHtml = () => `<html><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><style>*{box-sizing:border-box;margin:0;padding:0} body{background:#0b141a;font-family:'DejaVu Sans',sans-serif;color:#e9edef;height:100vh;display:flex;flex-direction:column}
  .hd{background:#202c33;padding:14px 12px;display:flex;align-items:center;gap:12px} .hd .bk{font-size:26px;color:#aebac1} .av{width:40px;height:40px;border-radius:50%;background:#6b7c85;display:flex;align-items:center;justify-content:center;font-weight:700;color:#111b21}
  .nm{font-size:18px;font-weight:700} .nm span{display:block;font-size:12px;font-weight:400;color:#8696a0;margin-top:2px} .bd{flex:1;padding:14px 10px;overflow:hidden} .day{text-align:center;margin:4px 0 14px} .day span{background:#182229;color:#8696a0;font-size:12px;padding:5px 10px;border-radius:8px}
  .bb{max-width:92%;background:#202c33;border-radius:10px;border-top-left-radius:2px;padding:9px 11px 6px;font-size:14.5px;line-height:1.38} #txt{white-space:pre-wrap;overflow-wrap:anywhere} #lnk{color:#53bdeb;text-decoration:underline}
  .tm{text-align:right;font-size:11px;color:#8696a0;margin-top:4px} .in{background:#202c33;margin:8px;border-radius:24px;padding:12px 18px;color:#8696a0;font-size:16px}</style></head>
  <body><div class="hd"><div class="bk">‹</div><div class="av">O</div><div class="nm">Office<span>online</span></div></div><div class="bd"><div class="day"><span>Today</span></div><div class="bb"><div id="txt"></div><div class="tm">now</div></div></div><div class="in">Message</div></body></html>`;
// a bubble/preview whose text content is EXACTLY the product's text, the link made tappable
const fillText = (page, sel, text, link) => page.evaluate(([sel, text, link]) => { const el = document.querySelector(sel), i = text.lastIndexOf(link); el.textContent = '';
  if (link && i >= 0) { el.appendChild(document.createTextNode(text.slice(0, i))); const a = document.createElement('a'); a.id = 'lnk'; a.href = link; a.textContent = link; el.appendChild(a); el.appendChild(document.createTextNode(text.slice(i + link.length))); } else el.textContent = text;
  const ov = Math.max(0, el.scrollHeight - el.clientHeight); let box = el.parentElement, cut = 0; while (box && box !== document.body) { cut = Math.max(cut, box.scrollHeight - box.clientHeight); box = box.parentElement; }
  return { equal: el.textContent === text, chars: text.length, overflow: Math.max(ov, 0), clipped: cut }; }, [sel, text, link]);
(async () => {
  if (!(await C.waitFree(say))) { say('§SW_RECORD_FAIL another browser run never ended'); process.exit(2); }
  const sw = DRY ? null : JSON.parse(C.fs.readFileSync(C.path.resolve(SWEEP), 'utf8')), cand = DRY ? [] : sw.filter(o => o.desc && o.desc.level === 'room' && o.line && /door=\S/.test(o.line));
  if (!DRY && !cand.length) { say('§SW_RECORD_FAIL the sweep has no level=room clash with a door'); process.exit(1); }
  const pick = DRY ? null : cand[PICK], head = C.gitHead(C.APP);
  // ---- the pick: the Request's storey (elements_meta.storey of guid A) must AGREE with Go there's (owner: "Mock to not show conflict"); row < 20; an upper floor; the sweep's pair = the row's own disciplines ----
  if (pick) {
    const st = g => C.cp.execFileSync('sqlite3', [HOSP_DB, "SELECT storey FROM elements_meta WHERE guid = '" + String(g).replace(/'/g, "''") + "'"], { encoding: 'utf8' }).trim();
    const sa = st(pick.c[0]), sb = st(pick.c[1]), gt = pick.desc.storey, pairOwn = [pick.c[4] + '|' + pick.c[5], pick.c[5] + '|' + pick.c[4]].indexOf(pick.pair) >= 0, upper = !/^Level 1$/.test(gt || '');
    const agree = sa === gt;
    say('§SW_PICK candidate=' + PICK + ' of ' + cand.length + ' pair=' + pick.pair + ' row=' + pick.idx + ' storey_A="' + sa + '" storey_B="' + sb + '" go_there="' + gt + '" agree=' + agree + ' row_lt_20=' + (pick.idx < 20) + ' upper_floor=' + upper + ' pair_is_rows_own=' + pairOwn +
      ' sentence="' + pick.desc.text + '" why="the Request line and Go there name the same floor; the row is on the first page of the list; above the entrance floor, so the way in crosses stairs; a door and a distance in the sentence"');
    if (!agree || pick.idx >= 20 || !pairOwn) { say('§SW_RECORD_FAIL the pick breaks the rule (agree/row/pair)'); process.exit(1); }
  }
  const srv = await S.start(C.APP, C.BLD, C.PORT, { port: C.OCI_PORT, certDir: C.CERT_DIR, localOf: C.LOCAL_OF }), base = 'http://127.0.0.1:' + C.PORT;
  const wo51 = /from=entrance/.test(C.fs.readFileSync(C.path.join(C.APP, 'viewer/go_there.js'), 'utf8'));
  say('§SW_RECORD app=' + C.APP + ' head=' + head + ' dirty=' + C.cp.execSync('git -C ' + C.APP + ' status --short | wc -l').toString().trim() + ' building=' + BLDG + ' mode=' + (DRY ? 'DRY (not a take)' : 'take') + ' wo51_on_main=' + wo51 + (pick ? ' pair=' + pick.pair + ' idx=' + pick.idx + ' guids=' + pick.c.slice(0, 2).join('~') : ''));
  say('§SW_RECORD uptime=' + C.cp.execSync('uptime').toString().trim());
  say('§SW_GEO source=neutral lat=' + GEO.latitude + ' lon=' + GEO.longitude + ' accuracy_m=' + GEO.accuracy + ' (the Hospital DBs hold no IfcSite latitude/longitude; a public square, not the model\'s site)');
  const br = await chromium.launch({ args: C.CHROME_ARGS });
  const wire = (page, k, tag) => { page.setDefaultTimeout(300000); page.on('console', m => cons[k].push(m.text())); page.on('pageerror', e => say('  [' + tag + ' pageerror] ' + String(e.message).slice(0, 200))); page.on('dialog', d => d.dismiss().catch(() => {})); };
  // ================= OFFICE (one context = one ledger). The office only shares, as always: no switch. =================
  const octx = await br.newContext({ ignoreHTTPSErrors: true, viewport: { width: 1920, height: 1080 } });
  const E0 = await erpOpen(octx, base + '/erp/idempiere.html?login=GardenAdmin&window=232', 'office'); await E0.close();   // this device's ERP login (staging, not filmed)
  say('§SW_STAGE office device: ERP login recorded by a real ERP page (not filmed)');
  const land = await octx.newPage(); await land.goto(base + '/index.html', { waitUntil: 'load' }); await land.waitForTimeout(2500); await land.evaluate(() => openHub());
  await land.waitForSelector('.hub-card[data-bld="' + BLDG + '"]', { timeout: 60000 });
  const [O] = await Promise.all([octx.waitForEvent('page', { timeout: 60000 }), land.click('.hub-card[data-bld="' + BLDG + '"]')]); wire(O, 'O', 'office');
  say('§SW_READY office viewer_ready=' + await C.readyViewer(O, 600) + ' url=' + O.url().replace(/https:\/\/objectstorage[^/]*\/n\/[^/]*\/b\/[^/]*\/o\//, '<OCI>/') + ' (not filmed)'); await O.waitForTimeout(2500);
  let pairKey = pick && pick.pair, idx = pick && pick.idx;
  if (DRY) { pairKey = await (async () => { await O.evaluate(() => window._shortcuts.c()); await waitFor(O, () => !!(APP._clashMatrixDiv && APP._clashMatrixDiv.querySelector('[data-pair]')), null, 120, 500); await O.waitForTimeout(3000);
    const ks = await O.evaluate(() => [...APP._clashMatrixDiv.querySelectorAll('[data-pair]')].map(c => c.getAttribute('data-pair'))); await O.evaluate(() => APP._dismissClashes(true)); await O.waitForTimeout(1500); return ks[0]; })(); idx = 0; }
  // ---- scene 1: the building framed big (the viewer's own Home frame), the clash matrix, the pair, TAP the row -> the camera flies to the clash ----
  let listTotal = null;
  const s1need = [/^§ROOM_HOME reset=cycle\+frame /, /^§SW_CAMERA home pos=/, /§CLASH_MATRIX shown discs=/, /§CLASH_MATRIX_COUNT \S+ = \d+/, /§SW_LIST pair=\S+ total=\d+ rows=[1-9]\d* count_line=[1-9]\d* row_on_screen=true/, pick ? new RegExp('^§CLASH_DETAIL guidA=' + pick.c[0].replace(/[$]/g, '\\$') + ' ') : /^§CLASH_DETAIL guidA=/];
  await beat('s1', 1, s1need, async () => {
    // the viewer's own tight exterior frame: the keyboard Home (scene.js _homeResetAndFrame -> _homeFillFrame, §ROOM_HOME), pressed with no panel focused
    await O.evaluate(() => { if (document.activeElement && document.activeElement.blur) document.activeElement.blur(); }); await O.mouse.move(960, 600); await O.keyboard.press('Home');
    for (let i = 0; i < 20 && !cons.O.some(t => /^§ROOM_HOME /.test(t)); i++) await O.waitForTimeout(300);
    await O.waitForTimeout(3000);
    // the building's extent ON SCREEN: the box of the element boxes (centre -/+ half size), 1st-99th percentile per axis (a stray tree or site object far off does not count), its 8 corners projected.
    // Home leaves it small on a wide site, so the recorder dollies in ALONG Home's own view direction (and pans) until that box is 92% of the frame height or width — a recorder camera move, logged.
    // (The take of 2026-11-29 23:00 fitted the element CENTRES to 80% height: the hull ran past the frame at the top and bottom; the corners of the box keep the whole building inside.)
    const cam = await O.evaluate(() => { const A = window.APP, hb = !!A._hasBbox, rows = A.dbQuery(hb ? 'SELECT center_x, center_y, center_z, bbox_x, bbox_y, bbox_z FROM element_transforms' : 'SELECT center_x, center_y, center_z, 0, 0, 0 FROM element_transforms'), W = innerWidth, Hh = innerHeight;
      const pc = (a, q) => { a.sort((x, y) => x - y); return a[Math.min(a.length - 1, Math.max(0, Math.round(q * (a.length - 1))))]; };
      const lo = [0, 1, 2].map(k => pc(rows.map(r => r[k] - (r[k + 3] || 0) / 2), 0.01)), hi = [0, 1, 2].map(k => pc(rows.map(r => r[k] + (r[k + 3] || 0) / 2), 0.99));
      const V = []; for (const x of [lo[0], hi[0]]) for (const y of [lo[1], hi[1]]) for (const z of [lo[2], hi[2]]) { const p = A.ifc2three(x, y, z); V.push(new THREE.Vector3(p.x, p.y, p.z)); }
      const box = () => { A.camera.updateMatrixWorld(); const S = V.map(v => { const q = v.clone().project(A.camera); return [(q.x + 1) / 2 * W, (1 - q.y) / 2 * Hh]; }); return [Math.min(...S.map(s => s[0])), Math.max(...S.map(s => s[0])), Math.min(...S.map(s => s[1])), Math.max(...S.map(s => s[1]))]; };
      const f = a => a.toArray().map(v => v.toFixed(2)).join(','), b0 = box(), home = { pos: f(A.camera.position), tgt: f(A.controls.target) };
      const dir = A.camera.position.clone().sub(A.controls.target), tgt = A.controls.target.clone(); let dist = dir.length(); dir.normalize(); let b = b0, k = 0;
      for (k = 0; k < 16; k++) { const ew = b[1] - b[0], eh = b[3] - b[2], r = Math.max(ew / (W * 0.92), eh / (Hh * 0.92)), cx = (b[0] + b[1]) / 2 - W / 2, cy = (b[2] + b[3]) / 2 - Hh / 2;
        if (Math.abs(r - 1) < 0.02 && Math.abs(cx) < 6 && Math.abs(cy) < 6) break;
        const wpp = 2 * Math.tan(A.camera.fov * Math.PI / 360) * dist / Hh, right = new THREE.Vector3().setFromMatrixColumn(A.camera.matrixWorld, 0), up = new THREE.Vector3().setFromMatrixColumn(A.camera.matrixWorld, 1);
        tgt.addScaledVector(right, cx * wpp).addScaledVector(up, -cy * wpp); dist *= Math.min(Math.max(r, 0.6), 1.6); A.camera.position.copy(tgt).addScaledVector(dir, dist); A.controls.target.copy(tgt); A.controls.update(); b = box(); }
      if (A.markDirty) A.markDirty(); const fill = bb => ((bb[1] - bb[0]) / W).toFixed(3) + 'x' + ((bb[3] - bb[2]) / Hh).toFixed(3);
      return { home, pos: f(A.camera.position), tgt: f(A.controls.target), before: fill(b0), after: fill(b), iters: k, box: b.map(v => Math.round(v)).join(','), hb }; });
    cons.O.push('§SW_CAMERA home pos=' + cam.pos + ' tgt=' + cam.tgt + ' home_pos=' + cam.home.pos + ' home_tgt=' + cam.home.tgt + ' building_fill_home=' + cam.before + ' building_fill=' + cam.after + ' box_px=' + cam.box + ' iters=' + cam.iters +
      ' bbox_cols=' + cam.hb + ' (fill = the building box (1st-99th percentile of the element boxes) on screen, width x height of the frame; a recorder dolly along the Home view direction)');
    await O.waitForTimeout(2500);
    await snapL(O); still({ frames: null });
    await O.evaluate(() => window._shortcuts.c());
    await waitFor(O, () => !!(APP._clashMatrixDiv && APP._clashMatrixDiv.querySelector('[data-pair]')), null, 120, 500);
    await O.waitForTimeout(3500); await snapL(O); still({ frames: null });
    const sel = '[data-pair="' + pairKey + '"]'; const c = await O.evaluate(s => { const e = APP._clashMatrixDiv.querySelector(s); if (!e) return null; const r = e.getBoundingClientRect(); return [Math.round(r.left + r.width / 2), Math.round(r.top + r.height / 2)]; }, sel);
    if (!c) throw new Error('pair cell not on screen: ' + pairKey); await snapL(O); still({ frames: 14, tap: c });
    await O.evaluate(s => { APP._clashMatrixDiv.querySelector(s).click(); }, sel);
    await waitFor(O, () => !!(APP._clashListDiv && APP._clashListDiv.querySelector('[data-clash-idx]')), null, 60, 300); await O.waitForTimeout(1500);
    const info = await O.evaluate(() => ({ total: (APP._currentClashes || []).length, rows: APP._clashListDiv ? APP._clashListDiv.querySelectorAll('[data-clash-idx]').length : -1 }));
    const pk2 = pairKey.split('|').reverse().join('|'), cl = [...cons.O].reverse().find(t => t.indexOf('§CLASH_MATRIX_COUNT ' + pairKey + ' = ') === 0 || t.indexOf('§CLASH_MATRIX_COUNT ' + pk2 + ' = ') === 0), cn = cl ? Number((/ = (\d+)/.exec(cl) || [])[1]) : -1;
    const onScreen = await O.evaluate(i => !!(APP._clashListDiv && APP._clashListDiv.querySelector('[data-clash-idx="' + i + '"]')), idx);
    cons.O.push('§SW_LIST pair=' + pairKey + ' total=' + info.total + ' rows=' + info.rows + ' count_line=' + cn + ' row_on_screen=' + onScreen); listTotal = cn;
    const cc = await O.evaluate(i => { const c = APP._currentClashes[i]; return c ? c.slice(0, 9) : null; }, idx);
    if (pick && (!cc || cc.slice(0, 2).join('~') !== pick.c.slice(0, 2).join('~'))) throw new Error('the office list row ' + idx + ' of ' + pairKey + ' is not the swept clash');
    say('§SW_CLASH pair=' + pairKey + ' row=' + idx + ' guids=' + cc.slice(0, 2).join('~') + ' (' + (pick ? 'the swept clash: ' + pick.desc.text : 'dry') + ')');
    await snapL(O); still({ frames: null });
    // TAP the row (a quick press: measure.js pointerup -> ListKeyNav -> A._flyToClash -> §CLASH_DETAIL; the camera flies 2 s)
    const pt = await O.evaluate(i => { const r = APP._clashListDiv.querySelector('[data-clash-idx="' + i + '"]'); if (!r) return null; r.scrollIntoView({ block: 'center' }); const b = r.getBoundingClientRect(); return [Math.round(b.left + Math.min(b.width / 2, 160)), Math.round(b.top + b.height / 2)]; }, idx);
    if (!pt) throw new Error('list row not on screen: ' + idx); await O.waitForTimeout(400); await snapL(O); still({ frames: 14, tap: pt });
    const n0 = cons.O.length; await O.mouse.move(pt[0], pt[1]); await O.mouse.down(); await O.waitForTimeout(80); await O.mouse.up();
    for (let i = 0; i < 40 && !cons.O.slice(n0).some(t => /^§CLASH_DETAIL /.test(t)); i++) await O.waitForTimeout(150);
    await O.waitForTimeout(700); await snapL(O); still({ frames: 12 });
    await O.waitForTimeout(2600); await snapL(O); still({ frames: null }); }, 'O');
  // ---- scene 2: long-press the row -> the snag preview -> Share -> WhatsApp (the product's #share-wa; window.open held in-page) -> the drawn "Send to…" picker -> Site worker -> send ----
  let waHref = null, waText = null, link = null;
  await beat('s2', 2, [/^§CLASH_SNAG_SHARE_PANEL shown/, /^§SW_CARRIER_OPEN href=https:\/\/wa\.me\/\?text=/, /^§CLASH_SNAG_WA$/, /^§SW_DRAWN picker receiver="Site worker" contacts=5 text_equal=true overflow_px=0/], async () => {
    const pt = await O.evaluate(i => { const r = APP._clashListDiv.querySelector('[data-clash-idx="' + i + '"]'); if (!r) return null; r.scrollIntoView({ block: 'center' }); const b = r.getBoundingClientRect(); return [Math.round(b.left + Math.min(b.width / 2, 160)), Math.round(b.top + b.height / 2)]; }, idx);
    if (!pt) throw new Error('list row not on screen: ' + idx); await O.waitForTimeout(500); await snapL(O); still({ frames: 20, tap: pt });
    await O.mouse.move(pt[0], pt[1]); await O.mouse.down();
    await waitFor(O, () => document.getElementById('site-cam-preview').classList.contains('active'), null, 60, 250);
    await O.mouse.up(); await waitFor(O, () => !!window.APP._pendingClashSnag, null, 40, 250); await O.waitForTimeout(1500); await snapL(O); still({ frames: null });
    const SHARE = '#site-cam-preview-controls button[onclick="shareSitePhoto()"]';
    const bc = await center(O, SHARE); if (!bc) throw new Error('no Share button on the snag preview'); await snapL(O); still({ frames: 14, tap: bc });
    await O.evaluate(s => document.querySelector(s).click(), SHARE); await waitFor(O, () => !!document.getElementById('share-wa'), null, 80, 250);
    await O.waitForTimeout(800); await snapL(O); still({ frames: null });
    const wc = await center(O, '#share-wa'); if (!wc) throw new Error('no WhatsApp button on the share panel'); await snapL(O); still({ frames: 14, tap: wc });
    // the carrier (WhatsApp) is outside the product: the recorder holds window.open IN this page (an init script does not reach it) and logs what the product handed over
    await O.evaluate(() => { window.open = function (u) { console.log('§SW_CARRIER_OPEN href=' + u); return null; }; });
    const n0 = cons.O.length; await O.evaluate(() => document.getElementById('share-wa').click());
    for (let i = 0; i < 80 && !cons.O.slice(n0).some(t => /^§SW_CARRIER_OPEN /.test(t)); i++) await O.waitForTimeout(250); await O.waitForTimeout(1200);
    const l = cons.O.slice(n0).find(t => /^§SW_CARRIER_OPEN /.test(t)); waHref = l ? l.replace(/^§SW_CARRIER_OPEN href=/, '') : null;
    if (!waHref || !/^https:\/\/wa\.me\/\?text=/.test(waHref)) throw new Error('the product handed no wa.me link: ' + waHref);
    waText = new URL(waHref).searchParams.get('text') || ''; link = (/(https?:\/\/\S+)\s*$/.exec(waText) || [])[1];
    if (!link || !/#clash=/.test(link)) throw new Error('the product\'s share holds no clash link: ' + link);
    if (/[#&]req=/.test(link)) throw new Error('the share link carries req (superseded by WO-50): ' + link);
    say('§SW_LINK wa_text_chars=' + waText.length + ' first_line=' + JSON.stringify(waText.split('\n')[0]) + ' link=' + link);
    await snapL(O); still({ frames: 10 });
    // the DRAWN picker over the office frame (WhatsApp's own "Send to…" is outside the product)
    const bg = 'data:image/png;base64,' + C.fs.readFileSync(C.path.join(OUT, curL)).toString('base64');
    const D = await octx.newPage(); await D.setContent(pickerHtml(bg, waText), { waitUntil: 'load' }); await D.waitForTimeout(300);
    const ft = await fillText(D, '#msg', waText, null);
    cons.O.push('§SW_DRAWN picker receiver="Site worker" contacts=5 text_equal=' + ft.equal + ' overflow_px=' + Math.max(ft.overflow, ft.clipped) + ' text_chars=' + ft.chars + ' (drawn; the text = the product\'s wa.me ?text=)');
    await snapL(D); still({ frames: null, drawn: 'picker' });
    const sc = await center(D, '#ct0'); await snapL(D); still({ frames: 16, tap: sc, drawn: 'picker' });
    await D.evaluate(() => { document.getElementById('ct0').classList.add('sel'); document.body.classList.add('sel'); document.getElementById('who').textContent = 'Site worker'; }); await snapL(D); still({ frames: 22, drawn: 'picker' });
    const sd = await center(D, '#send'); await snapL(D); still({ frames: 14, tap: sd, drawn: 'picker' });
    await D.evaluate(() => document.body.classList.add('sent')); await snapL(D); still({ frames: null, drawn: 'picker' }); await D.close(); }, 'O');
  if (!link) throw new Error('scene 2 produced no share');
  const lastOffice2 = curL;
  // ================= WORKER DEVICE (a second context = a second ledger): switch on, an ERP login (staging, not filmed), a fixed position =================
  const pctx = await br.newContext(Object.assign({ ignoreHTTPSErrors: true, geolocation: GEO, permissions: ['geolocation'] }, C.PHONE_CTX)); await pctx.addInitScript(() => { try { localStorage.setItem('bim_clash_request', '1'); } catch (e) {} });   // WO-49: this device's switch
  const PE = await erpOpen(pctx, base + '/erp/idempiere.html?login=GardenAdmin&window=232', 'phone');
  const sinceLogin = await PE.evaluate('(' + H.maxIdInPage.toString() + ')()'); await PE.close();
  say('§SW_STAGE worker device: switch on, ERP login recorded by a real ERP page (not filmed); ledger max row id=' + sinceLogin);
  // ---- scene 4: the drawn chat from "Office" (the product's text + link, exactly) -> tap the link -> the model opens at the clash (and, not shown, the opener's Request is made on this device) ----
  const P = await pctx.newPage(); wire(P, 'P', 'phone');
  let TH = null;
  await beat('s4', 4, [/^§SW_DRAWN chat from="Office" text_equal=true/, /^§HASH_PARSE keys=\S*clash\S* clash=\S+~\S+ db=true/, /^§CLASH_DETAIL guidA=/, /^§CLASH_OPEN_REQUEST flag=1 user=-?\d+ request=new update=1 why=new$/], async () => {
    await P.setContent(chatHtml(), { waitUntil: 'load' }); const ft = await fillText(P, '#txt', waText, link); await P.waitForTimeout(400);
    cons.P.push('§SW_DRAWN chat from="Office" text_equal=' + ft.equal + ' text_chars=' + ft.chars + ' overflow_px=' + ft.overflow + ' (drawn; the text = the product\'s wa.me ?text=)');
    await snapR(P); still({ mode: 'phone', frames: null, drawn: 'chat' });
    const c = await center(P, '#lnk'); await snapR(P); still({ mode: 'phone', frames: 16, tapR: c, drawn: 'chat' });
    await Promise.all([P.waitForNavigation({ waitUntil: 'domcontentloaded', timeout: 120000 }), P.tap('#lnk')]);
    say('§SW_READY phone viewer_ready=' + await C.readyViewer(P, 600) + ' url=' + P.url().replace(/https:\/\/objectstorage[^/]*\/n\/[^/]*\/b\/[^/]*\/o\//, '<OCI>/').slice(0, 260));
    for (let i = 0; i < 90 && !(cons.P.some(t => /^§CLASH_DETAIL guidA=/.test(t)) && cons.P.some(t => /^§CLASH_OPEN_REQUEST /.test(t))); i++) await P.waitForTimeout(500);
    await P.waitForTimeout(3500); TH = await P.evaluate(() => window.APP._clashThread || null); say('§SW_THREAD_ON_PHONE ' + JSON.stringify(TH));
    await snapR(P); still({ mode: 'phone', frames: null }); }, 'P');
  if (!TH || !TH.uu) throw new Error('opening the link made no Request on the worker device');
  const reqUU = TH.uu;
  // ---- scene 5: Go there -> the sentence (the description box) -> Show the way -> the route from the entrance (framed by a recorder camera move when the product leaves it out of view) ----
  // WO-51 on main: the route from the entrance + the description box; without it (adapted, said in the log): the product's door -> clash route, no box
  const s5need = [DRY ? /^§GO_THERE level=\w+ / : /^§GO_THERE level=room storey=\S.* door=\S/].concat(wo51 ? [/^§GO_THERE_ROUTE from=entrance\b/, /^§GO_THERE_DESC shown=1/] : [/^§GO_THERE_ROUTE door=\S.* meshes=[1-9]/]);
  if (!wo51) say('§SW_ADAPTED WO-51 is not on main: scene 5 shows the door -> clash route (no entrance route, no description box), scene 6/8 carry no GPS line');
  await beat('s5', 5, s5need, async () => {
    await waitFor(P, () => { const b = document.getElementById('clash-gothere-btn'); return !!(b && b.style.display !== 'none' && b.offsetWidth); }, null, 40, 500);
    const c = await center(P, '#clash-gothere-btn'); if (!c) throw new Error('no Go there button'); await snapR(P); still({ mode: 'phone', frames: 16, tapR: c });
    await P.tap('#clash-gothere-btn'); await waitFor(P, () => { const t = document.getElementById('gothere-text'); return !!(t && t.textContent && t.textContent.indexOf('·') > 0); }, null, 80, 300);
    await P.waitForTimeout(800); await snapR(P); still({ mode: 'phone', frames: null });
    const sentence = await P.evaluate(() => document.getElementById('gothere-text').textContent); cons.P.push('§SW_SENTENCE ' + sentence);
    // the route's points, as the product hands them to its one drawer (route_line.js A.drawRoutePoints): read only, to frame them
    await P.evaluate(() => { const A = window.APP; if (A.drawRoutePoints && !A.__swWrapped) { const o = A.drawRoutePoints; A.__swWrapped = 1; A.drawRoutePoints = function (p, m, opt) { if (opt && opt.owner === 'gothere') A.__swRoute = (p || []).map(q => ({ x: q.x, y: q.y, z: q.z || 0 })); return o.apply(this, arguments); }; } });
    const c2 = await center(P, '#gothere-route'); if (!c2) throw new Error('no Show the way button'); await snapR(P); still({ mode: 'phone', frames: 16, tapR: c2 });
    const n0 = cons.P.length; await P.tap('#gothere-route'); for (let i = 0; i < 60 && !cons.P.slice(n0).some(t => /^§GO_THERE_ROUTE /.test(t)); i++) await P.waitForTimeout(300); await P.waitForTimeout(1500);
    const camSave = await P.evaluate(() => ({ p: window.APP.camera.position.toArray(), t: window.APP.controls.target.toArray() }));
    // frame the route: every route point inside the free part of the screen (below the description box / panel), the camera moved by the recorder only when needed
    const fr = await P.evaluate(() => { const A = window.APP, pts = A.__swRoute; if (!pts || pts.length < 2) return { n: 0 };
      const W = innerWidth, Hh = innerHeight; let top = 90, bot = Hh - 60;   // the clash buttons' row on top; the corner buttons at the bottom
      ['gothere-desc', 'gothere-panel'].forEach(id => { const e = document.getElementById(id); if (e && e.offsetWidth) { const r = e.getBoundingClientRect(); if (r.top < Hh / 2) top = Math.max(top, r.bottom); else bot = Math.min(bot, r.top); } });
      const free = { x0: 14, x1: W - 14, y0: top + 12, y1: bot - 12 }, V = pts.map(p => { const t = A.ifc2three(p.x, p.y, p.z); return new THREE.Vector3(t.x, t.y + 0.05, t.z); });
      const inView = () => V.filter(v => { const q = v.clone().project(A.camera), sx = (q.x + 1) / 2 * W, sy = (1 - q.y) / 2 * Hh; return q.z < 1 && sx >= free.x0 && sx <= free.x1 && sy >= free.y0 && sy <= free.y1; }).length;
      const before = inView(); if (before === V.length) return { n: V.length, before, after: before, moved: 0 };
      const bb = new THREE.Box3().setFromPoints(V), ctr = bb.getCenter(new THREE.Vector3()), size = bb.getSize(new THREE.Vector3()), dir = new THREE.Vector3(0.45, 0.8, 0.45).normalize();
      let dist = Math.max(size.x, size.y, size.z, 4) * 1.1, tgt = ctr.clone(), k = 0;
      const place = () => { A.camera.position.copy(tgt).addScaledVector(dir, dist); A.controls.target.copy(tgt); A.camera.lookAt(tgt); A.controls.update(); A.camera.updateMatrixWorld(); };
      for (k = 0; k < 24; k++) { place(); const S = V.map(v => { const q = v.clone().project(A.camera); return [(q.x + 1) / 2 * W, (1 - q.y) / 2 * Hh]; });
        const sx0 = Math.min(...S.map(s => s[0])), sx1 = Math.max(...S.map(s => s[0])), sy0 = Math.min(...S.map(s => s[1])), sy1 = Math.max(...S.map(s => s[1]));
        if (sx0 >= free.x0 && sx1 <= free.x1 && sy0 >= free.y0 && sy1 <= free.y1) break;
        if (sx1 - sx0 > (free.x1 - free.x0) * 0.92 || sy1 - sy0 > (free.y1 - free.y0) * 0.92) { dist *= 1.2; continue; }
        // pan: move the projected centre to the free region's centre (world units per pixel at the target's distance)
        const wpp = 2 * Math.tan(A.camera.fov * Math.PI / 360) * dist / Hh, dx = ((sx0 + sx1) / 2 - (free.x0 + free.x1) / 2) * wpp, dy = ((sy0 + sy1) / 2 - (free.y0 + free.y1) / 2) * wpp;
        const right = new THREE.Vector3().setFromMatrixColumn(A.camera.matrixWorld, 0), up = new THREE.Vector3().setFromMatrixColumn(A.camera.matrixWorld, 1); tgt.addScaledVector(right, dx).addScaledVector(up, -dy); }
      if (A.markDirty) A.markDirty(); const f = a => a.toArray().map(v => v.toFixed(2)).join(','); return { n: V.length, before, after: inView(), moved: 1, iters: k, pos: f(A.camera.position), tgt: f(A.controls.target), free_top: Math.round(free.y0) }; });
    cons.P.push('§SW_CAMERA route points=' + fr.n + ' in_view_before=' + fr.before + ' in_view_after=' + fr.after + ' moved=' + fr.moved + (fr.moved ? ' pos=' + fr.pos + ' tgt=' + fr.tgt + ' iters=' + fr.iters + ' free_top_px=' + fr.free_top + ' (a recorder camera move: the product leaves the camera on the clash)' : ''));
    // the route is a hairline over a busy building: the viewer's own X-ray (A.toggleXray, the one the walk mode switches on by itself, viewer/walk.js) fades the building for this shot, then goes off again
    const xr = await P.evaluate(() => { const A = window.APP; if (A.xrayOn || typeof A.toggleXray !== 'function') return { on: !!A.xrayOn, by: 'none' }; try { A.toggleXray(); } catch (e) { return { on: false, by: 'error ' + e.message }; } if (A.markDirty) A.markDirty(); return { on: !!A.xrayOn, by: 'recorder' }; });
    say('§SW_XRAY route shot ' + JSON.stringify(xr) + ' (the viewer\'s own X-ray for the route still; off again before the photo)');
    await P.waitForTimeout(2500);
    const desc = await P.evaluate(() => { const e = document.getElementById('gothere-desc'); return e ? { shown: !!e.offsetWidth, text: e.textContent } : null; }); cons.P.push('§SW_DESC ' + JSON.stringify(desc));
    await snapR(P); still({ mode: 'phone', frames: null });
    if (xr.by === 'recorder') { await P.evaluate(() => { const A = window.APP; if (A.xrayOn) A.toggleXray(); if (A.markDirty) A.markDirty(); }); await P.waitForTimeout(1500); say('§SW_XRAY off'); }
    // the camera back on the clash (where the link landed it), so the Reply's photo is the clash, not the route view
    if (fr.moved) { await P.evaluate(s => { const A = window.APP; A.camera.position.fromArray(s.p); A.controls.target.fromArray(s.t); A.controls.update(); if (A.markDirty) A.markDirty(); }, camSave); await P.waitForTimeout(1500); say('§SW_CAMERA restored to the clash view pos=' + camSave.p.map(v => v.toFixed(2)).join(',')); }
    // done with the way: the worker taps the box's × (the product's own close: the route and the box go, §GO_THERE_DESC shown=0 why=close), so the Reply's photo is the clash itself
    const xc = await center(P, '#gothere-desc-close'); if (xc) { await snapR(P); still({ mode: 'phone', frames: 16, tapR: xc }); await P.tap('#gothere-desc-close'); await P.waitForTimeout(1200); await snapR(P); still({ mode: 'phone', frames: 20 }); } }, 'P');
  // ---- scene 6: Reply -> a note typed -> the product's own capture as the photo -> Send -> the one-line confirmation (the phone adds where it is: gps=fix) ----
  let photoMeta = null, photoB64 = null;
  await beat('s6', 6, [wo51 ? /^§CLASH_REPLY request=\S+ thread=found note_chars=\d+ photo=[1-9]\d* voice=none update=1 .*gps=fix/ : /^§CLASH_REPLY request=\S+ thread=found note_chars=\d+ photo=[1-9]\d* voice=none update=1 /, /^§SW_REPLY_STATUS "Saved to the Request on this device\./], async () => {
    if (!(await P.evaluate(() => { const b = document.getElementById('clash-reply-btn'); if (!b || b.style.display === 'none' || !b.offsetWidth) return false; const r = b.getBoundingClientRect(), e = document.elementFromPoint(r.left + r.width / 2, r.top + r.height / 2); return !!(e && (e === b || b.contains(e))); }))) {
      if (await P.evaluate(() => { const b = document.querySelector('#gothere-panel .bim-panel-close'); return !!(b && b.offsetWidth); })) { await P.tap('#gothere-panel .bim-panel-close'); await P.waitForTimeout(800); say('§SW_STAGE the Go there panel closed: it covered Reply'); } }
    await waitFor(P, () => { const b = document.getElementById('clash-reply-btn'); return !!(b && b.style.display !== 'none' && b.offsetWidth); }, null, 40, 500);
    const rc = await center(P, '#clash-reply-btn'); if (!rc) throw new Error('no Reply button (no thread on this device?)'); await snapR(P); still({ mode: 'phone', frames: 14, tapR: rc });
    await P.tap('#clash-reply-btn'); await waitFor(P, () => !!document.getElementById('clash-reply-note'), null, 100, 300); await P.waitForTimeout(1200);
    await typeInto(P, '#clash-reply-note', NOTE);
    // the photo: the product's own capture of the model at the clash (the clash snag's JPEG), added through the function Photo calls after a capture (a headless browser has no camera)
    const ph = await P.evaluate(async () => { const A = window.APP; A._snagClash(0); for (let i = 0; i < 60; i++) { await new Promise(r => setTimeout(r, 250)); const mc = document.getElementById('site-cam-markup'); if (mc && mc.width > 10 && A._pendingClashSnag) break; }
      const blob = await A._getMarkupBlob(); if (A.closeSitePreview) A.closeSitePreview(); const name = 'reply_photo_' + new Date().toISOString().replace(/[-:]/g, '').replace(/\..*$/, '') + '.jpg'; await A.addClashReplyFile(blob, name);
      const b64 = await new Promise(r => { const fr = new FileReader(); fr.onload = () => r(String(fr.result).split(',')[1]); fr.readAsDataURL(blob); }); return { name, type: blob.type, bytes: blob.size, b64 }; });
    photoB64 = ph.b64; photoMeta = { name: ph.name, type: ph.type, bytes: ph.bytes };
    say('§SW_PHOTO the product\'s own capture of the model at the clash: ' + JSON.stringify(photoMeta)); await P.waitForTimeout(800); await snapR(P); still({ mode: 'phone', frames: null });
    const sc = await center(P, '#clash-reply-send'); await snapR(P); still({ mode: 'phone', frames: 14, tapR: sc });
    const n0 = cons.P.length; await P.tap('#clash-reply-send'); for (let i = 0; i < 200 && !cons.P.slice(n0).some(t => /^§CLASH_REPLY(_REFUSED)? /.test(t)); i++) await P.waitForTimeout(300); await P.waitForTimeout(1500);
    const st = await P.evaluate(() => (document.getElementById('clash-reply-status') || {}).textContent); cons.P.push('§SW_REPLY_STATUS ' + JSON.stringify(st)); await snapR(P); still({ mode: 'phone', frames: null }); }, 'P');
  // ---- scene 7: the relay, DRAWN (cards_sw.js); underneath the worker's rows (the Request + its Updates) go to the office ledger by the recorder (handover.js) ----
  const PE2 = await erpOpen(pctx, base + '/erp/idempiere.html?login=GardenAdmin&window=232', 'phone');   // a fresh page: it reads the ledger the viewer wrote
  const E8 = await erpOpen(octx, base + '/erp/idempiere.html?login=GardenAdmin&window=232', 'office'); await E8.waitForTimeout(500);
  await beat('s7', 7, [/^§SW_HANDOVER worker->office replayed groups=(\d+)\/\1 committed=[1-9]\d* verifyOk=true/], async () => {
    const sayE = s => { say(s); cons.E.push(s); };
    await H.handOver(PE2, E8, sinceLogin, sayE, 'worker->office', ['ad_session', 'ad_attachment']);
    still({ mode: 'drawn', drawn: 'relay', frames: null }); }, 'E');
  await PE2.close();
  // ---- scene 8: HQ — the office's Request window (opened, ledger loaded, THEN zoomed), Updates tab: the worker's Update (note + GPS line) and the photo in the panel ----
  await beat('s8', 8, [/^§ZOOM window=232 R_Request\.R_Request_ID=\S+ rows=[1-9]\d* landed=true/, wo51 ? /^§SW_THREAD scene=8 request=\S+ updates=2 second_holds_note=true gps_line=true/ : /^§SW_THREAD scene=8 request=\S+ updates=2 second_holds_note=true /, wo51 ? /^§SW_ERP updates_on_screen note=true gps=true/ : /^§SW_ERP updates_on_screen note=true /, /^§SW_MOCK_PHOTO bytes=[1-9]\d*/], async () => {
    await E8.goto(base + '/erp/idempiere.html?login=GardenAdmin&window=232', { waitUntil: 'load' }); await erpReady(E8); await E8.waitForTimeout(2000);
    await E8.evaluate(() => new Promise(r => { const c = window.__crud; if (c && typeof c.withSidecar === 'function') c.withSidecar(() => r(true)); else r(false); }));
    const t = await readThread(E8, reqUU); if (!t) throw new Error('the Request is not in the ERP ledger of the office');
    const second = (t.updates[1] || {}).text || '', eq = second.split('\n').indexOf(NOTE) >= 0, gps = GPS_RE.test(second);
    cons.E.push('§SW_THREAD scene=8 request=' + t.documentno + ' updates=' + t.updates.length + ' second_holds_note=' + eq + ' gps_line=' + gps + ' note=' + JSON.stringify(NOTE) + ' second=' + JSON.stringify(second.slice(0, 400)));
    const n0 = cons.E.length; await E8.evaluate(id => window.IdmpHost.zoom(232, null, id), t.id);
    for (let i = 0; i < 60 && !cons.E.slice(n0).some(x => /^§ZOOM window=232 /.test(x)); i++) await E8.waitForTimeout(300); await E8.waitForTimeout(2500);
    await snapL(E8); still({ frames: null });
    const info = await TABS.tabNames(E8); say('§SW_ERP tabs=' + JSON.stringify(info));
    const ti = info.findIndex(x => /^updates$/i.test(x)); if (ti < 0) throw new Error('the Request window shows no Updates tab; tabs=' + JSON.stringify(info));
    await TABS.openTab(E8, ti, { click: async s => {   // the film shows where the finger lands, then the tap
      const tc = await E8.evaluate(q => { const r = document.querySelector(q).getBoundingClientRect(); return [Math.round(r.left + r.width / 2), Math.round(r.top + r.height / 2)]; }, s); await snapL(E8); still({ frames: 14, tap: tc }); await E8.click(s); } }); await E8.waitForTimeout(2500);
    // the worker's Update on screen: step through the tab's records (the toolbar's next) until a field shows the note
    let fs = await formShows(E8), steps = 0;
    while (!fs.values.some(v => String(v).indexOf(NOTE) >= 0) && steps < 4) { const moved = await E8.evaluate(() => { const b = [...document.querySelectorAll('#idmp-toolbar button, #idmp-toolbar [title]')].find(x => /^next/i.test(x.title || x.getAttribute('aria-label') || '')); if (b && !b.disabled) { b.click(); return true; } return false; }); if (!moved) break; steps++; await E8.waitForTimeout(1500); fs = await formShows(E8); }
    say('§SW_ERP updates_form steps=' + steps + ' values=' + JSON.stringify(fs.values.map(v => String(v).slice(0, 160))) + ' text=' + JSON.stringify(fs.text));
    const onNote = fs.values.some(v => String(v).indexOf(NOTE) >= 0), onGps = fs.values.some(v => GPS_RE.test(String(v)));
    cons.E.push('§SW_ERP updates_on_screen note=' + onNote + ' gps=' + onGps + ' steps=' + steps);
    await snapL(E8); still({ frames: null });
    // the PHOTO in the Update panel: the same JPEG bytes the phone attached, placed under the field that shows the note (recorder-side DOM insertion)
    const mp = await E8.evaluate(([b64, note]) => { const c = document.getElementById('idmp-content'), f = [...c.querySelectorAll('input, textarea')].find(e => e.offsetWidth && String(e.value).indexOf(note) >= 0); if (!f) return null;
      let host = f.parentElement; while (host && host.parentElement && host.parentElement !== c && host.getBoundingClientRect().width < 500) host = host.parentElement;
      const box = document.createElement('div'); box.id = 'sw-photo'; box.style.cssText = 'margin:10px 0 6px;padding:8px;border:1px solid #cbd5e1;border-radius:6px;background:#fff;display:inline-block';
      const im = document.createElement('img'); im.src = 'data:image/jpeg;base64,' + b64; im.style.cssText = 'display:block;max-width:560px;max-height:400px'; const cap = document.createElement('div'); cap.style.cssText = 'font:12px sans-serif;color:#475569;margin-top:4px';
      box.appendChild(im); box.appendChild(cap); (host || f.parentElement).insertAdjacentElement('afterend', box);
      return new Promise(r => { im.onload = () => { cap.textContent = 'photo'; const R = box.getBoundingClientRect(); r({ w: im.naturalWidth, h: im.naturalHeight, rect: [R.left, R.top, R.width, R.height].map(Math.round), field: f.tagName }); }; im.onerror = () => r(null); }); }, [photoB64, NOTE]);
    if (!mp) throw new Error('no field shows the note: the photo has nowhere to go');
    const sha = require('crypto').createHash('sha256').update(Buffer.from(photoB64, 'base64')).digest('hex').slice(0, 12);
    cons.E.push('§SW_MOCK_PHOTO bytes=' + Buffer.from(photoB64, 'base64').length + ' sha256=' + sha + ' phone_bytes=' + photoMeta.bytes + ' image=' + mp.w + 'x' + mp.h + ' rect=' + mp.rect.join(',') + ' under=' + mp.field + ' (a recorder-side DOM insertion of the phone\'s own JPEG)');
    await E8.waitForTimeout(600); await snapL(E8); still({ frames: null });
    // the end of the Result line (the photo name and, with WO-51, the GPS line) scrolled into the field's view, as a person scrolls a long field
    const tail = await E8.evaluate(note => { const f = [...document.querySelectorAll('#idmp-content input, #idmp-content textarea')].find(e => e.offsetWidth && String(e.value).indexOf(note) >= 0); if (!f) return null; f.scrollLeft = f.scrollWidth; f.scrollTop = f.scrollHeight; return { scrollLeft: f.scrollLeft, width: f.clientWidth, chars: String(f.value).length }; }, NOTE);
    say('§SW_ERP result_scrolled_to_end ' + JSON.stringify(tail)); await E8.waitForTimeout(500); await snapL(E8); still({ frames: null }); }, 'E');
  C.fs.writeFileSync(C.path.join(OUT, 'rec.json'), JSON.stringify({ fps: FPS, keyf: KEYF, head, building: BLDG, wo51, link, waText, reqUU, note: NOTE, geo: GEO, photo: photoMeta, lastOffice2, phoneFirst: 'R/0000.png', officeFirst: 'L/0000.png',
    pick: pick ? { candidate: PICK, pair: pick.pair, idx: pick.idx, guids: pick.c.slice(0, 2), line: pick.line, text: pick.desc && pick.desc.text } : null, listTotal, beats: REC }, null, 1));
  C.fs.writeFileSync(C.path.join(OUT, 'evidence.log'), EVID.join('\n') + '\n'); C.fs.writeFileSync(C.path.join(OUT, 'record.log'), LOG.join('\n') + '\n');
  for (const [k, f] of [['O', 'console_office.log'], ['P', 'console_phone.log'], ['E', 'console_erp.log'], ['PE', 'console_phone_erp.log']]) C.fs.writeFileSync(C.path.join(OUT, f), cons[k].join('\n') + '\n');
  await br.close(); srv.close(); process.exit(0);
})().catch(e => { say('§SW_RECORD_FAIL ' + (e && e.stack || e)); C.fs.writeFileSync(C.path.join(OUT, 'record.log'), LOG.join('\n') + '\n'); C.fs.writeFileSync(C.path.join(OUT, 'evidence.log'), EVID.join('\n') + '\n');
  C.fs.writeFileSync(C.path.join(OUT, 'rec_partial.json'), JSON.stringify({ beats: REC }, null, 1));
  for (const [k, f] of [['O', 'console_office.log'], ['P', 'console_phone.log'], ['E', 'console_erp.log'], ['PE', 'console_phone_erp.log']]) C.fs.writeFileSync(C.path.join(OUT, f), cons[k].join('\n') + '\n'); process.exit(1); });
