// ⚠ DO NOT REMOVE — FILM-M2 "site missions" recorder (spec: bim-compiler prompts/FILM_M2_SITE_MISSIONS.md). READ <out>/record.log and <out>/evidence.log after every run; exit code is not evidence.
// Issue this proves: every beat the film shows really happened in the shipped viewer + ERP page — each beat prints §M2_BEAT id= ok=true|false evidence="<the product's own § line>"; a beat whose
// evidence line is missing is ok=false and the builder DROPS it (never faked). Two panes: LEFT = the office (ERP page / viewer / a terminal strip), RIGHT = the phone, recorded in sequence.
// Stills only (screenshots of the real pages, headless, CPU): <out>/L/NNNN.png (office 1400x910), <out>/R/NNNN.png (phone 456x933); rec.json lists the stills with frame counts and key cues.
// Run: node record_m2.js <out dir> <golden profile dir from stage_m2.js>
'use strict';
const C = require('./common.js'), S = require('./serve.js'), { chromium } = require(C.NM + 'playwright'), cp = require('child_process');
const OUT = C.path.resolve(process.argv[2]), GOLD = C.path.resolve(process.argv[3] || C.path.join(C.WORK, 'profile_golden'));
const FPS = 30, KEYF = 4;                        // typed characters: 4 frames each (7.5 characters a second)
const REC = [], LOG = [], EVID = [];
const say = s => { LOG.push(s); console.log(s); };
const FORBID = /HHS|Federated|JELAPANG|PJAM|ARTEX/i;
let cons = { E: [], V: [], P: [], T: [] }, curL = null, curR = null, nL = 0, nR = 0, BEAT = null, stills = [];
C.fs.mkdirSync(C.path.join(OUT, 'L'), { recursive: true }); C.fs.mkdirSync(C.path.join(OUT, 'R'), { recursive: true });
const pad = n => String(n).padStart(4, '0');
async function snapL(page) { const f = 'L/' + pad(nL++) + '.png'; await page.screenshot({ path: C.path.join(OUT, f) }); curL = f;
  const txt = await page.evaluate(() => { if (!document.body) return ''; const out = [], w = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT); let n; while ((n = w.nextNode())) { const p = n.parentElement; if (!p || /^(OPTION|SELECT|SCRIPT|STYLE)$/.test(p.tagName) || !p.getClientRects().length) continue; out.push(n.nodeValue); } return out.join(' '); }).catch(() => ''); const m = FORBID.exec(txt); if (m) say('§M2_NAMESCAN HIT "' + m[0] + '" on ' + f); return f; }
async function snapR(page) { const f = 'R/' + pad(nR++) + '.png'; await page.screenshot({ path: C.path.join(OUT, f) }); curR = f; return f; }
// one still = the current two panes held for `frames`; flex (frames=null) shares the rest of the beat; tap = [x,y] ring on the LEFT pane; keys = frame offsets of key sounds
function still(o) { stills.push(Object.assign({ beat: BEAT.id, l: curL, r: curR, frames: null, key: null, keys: null, tap: null }, o || {})); }
async function beat(id, scene, need, fn) {
  BEAT = { id, scene }; stills = []; const m0 = { E: cons.E.length, V: cons.V.length, P: cons.P.length, T: cons.T.length }; let err = null;
  try { await fn(); } catch (e) { err = String(e && e.message || e).split('\n')[0].slice(0, 220); }
  const all = [].concat(cons.E.slice(m0.E), cons.V.slice(m0.V), cons.P.slice(m0.P), cons.T.slice(m0.T)), found = [];
  for (const re of need) { const l = all.find(t => re.test(t)); found.push(l || null); }
  all.filter(t => /^§TOOLBAR_REQUESTS/.test(t)).forEach(t => say('  [' + id + '] ' + t.slice(0, 300)));
  const ok = !err && found.every(Boolean);
  found.forEach((l, i) => { if (l) EVID.push('scene=' + scene + ' beat=' + id + ' ' + l.slice(0, 400)); else EVID.push('scene=' + scene + ' beat=' + id + ' MISSING ' + need[i]); });
  REC.push({ id, scene, ok, stills: ok ? stills : [], dropped_stills: ok ? 0 : stills.length });
  say('§M2_BEAT id=' + id + ' scene=' + scene + ' ok=' + ok + ' stills=' + stills.length + ' evidence=' + JSON.stringify(found.map(l => l ? l.slice(0, 160) : null)) + (err ? ' error="' + err + '"' : ''));
  return ok;
}
const center = (page, sel) => page.evaluate(s => { const e = document.querySelector(s); if (!e) return null; e.scrollIntoView({ block: 'center', inline: 'nearest' }); const r = e.getBoundingClientRect(); return [Math.round(r.left + r.width / 2), Math.round(r.top + r.height / 2)]; }, sel);
// a tap: scroll to it, a still with the ring on it, the real click, the page after
async function tapL(page, sel, wait) { const c = await center(page, sel); if (!c) throw new Error('not on screen: ' + sel); await page.waitForTimeout(250); await snapL(page); still({ frames: 12, tap: c });
  await page.click(sel); await page.waitForTimeout(wait || 700); await snapL(page); still(); return c; }
async function typeL(page, sel, text) { const c = await center(page, sel); await page.waitForTimeout(250); await snapL(page); still({ frames: 10, tap: c }); await page.click(sel);
  for (let i = 0; i < text.length; i += 2) { const ch = text.slice(i, i + 2); await page.keyboard.type(ch); await snapL(page); still({ frames: KEYF * ch.length, keys: ch.length > 1 ? [0, KEYF] : [0] }); }
  await page.keyboard.press('Tab'); await page.waitForTimeout(300); await snapL(page); still({ frames: 8, key: 'r' }); }   // Tab = the return key of a field: the voice starts after it
async function pickL(page, col, text) { const sel = '#idmp-inline-mount select[data-col="' + col + '"]', c = await center(page, sel); await page.waitForTimeout(250); await snapL(page); still({ frames: 12, tap: c });
  const v = await page.evaluate(([s, t]) => { const e = document.querySelector(s), o = [...e.options].find(x => new RegExp(t).test(x.textContent)); return o ? o.value : null; }, [sel, text]); if (v == null) throw new Error('no option ' + text + ' in ' + col);
  await C.setFld(page, col, v); await page.waitForTimeout(500); await snapL(page); still(); return v; }
async function erpOpen(page, url) { await page.goto(url, { waitUntil: 'load' }); await page.waitForFunction(() => { if (!window.IdmpGridTab) return false; const s = IdmpGridTab.snapshot(); return s && s.currentKey != null && !s.newMode; }); await page.waitForTimeout(1800); }
(async () => {
  C.fs.rmSync(C.path.join(OUT, 'profile'), { recursive: true, force: true }); C.fs.cpSync(GOLD, C.path.join(OUT, 'profile'), { recursive: true });
  const folder = C.fs.mkdtempSync(C.path.join(C.os.tmpdir(), 'm2-relay-')), head = cp.execSync('git -C ' + C.APP + ' rev-parse HEAD').toString().trim();
  const srv = await S.start(C.APP, folder, { '/viewer/buildings/Office_extracted.db': C.OFFICE_DB }, C.PORT), base = 'http://127.0.0.1:' + C.PORT;
  say('§M2_RECORD app=' + C.APP + ' head=' + head + ' dirty=' + cp.execSync('git -C ' + C.APP + ' status --short | wc -l').toString().trim() + ' office_db=' + C.OFFICE_DB + ' md5=' + S.md5(C.OFFICE_DB) + ' source_md5=54bba61182d5aa4bdd82c6a1c17e3628 (the source file prefixed building label renamed to "Office" in a derived copy: the same model, only the label)');
  say('§M2_RECORD uptime=' + cp.execSync('uptime').toString().trim()); try { say('§M2_RECORD gpu=' + cp.execSync('nvidia-smi --query-gpu=memory.used,memory.total --format=csv,noheader').toString().trim()); } catch (e) { say('§M2_RECORD gpu=n/a'); }
  const projId = (/§ZOOM_LINKBACK_STORE project=(\d+)/.exec(C.fs.readFileSync(C.path.join(C.WORK, 'stage.log'), 'utf8')) || [])[1]; if (!projId) throw new Error('no project id in stage.log');
  const ctx = await chromium.launchPersistentContext(C.path.join(OUT, 'profile'), { headless: true, viewport: { width: C.PANE.w, height: C.PANE.h }, acceptDownloads: true });
  const wire = (page, k, tag) => { page.setDefaultTimeout(300000); page.on('console', m => cons[k].push(m.text())); page.on('pageerror', e => say('  [' + tag + ' pageerror] ' + String(e.message).slice(0, 200))); page.on('dialog', d => d.dismiss().catch(() => {})); };
  const E = ctx.pages()[0] || await ctx.newPage(); wire(E, 'E', 'erp');
  const erpUrl = base + '/erp/idempiere.html?login=GardenAdmin&window=130&record=' + projId;
  await erpOpen(E, erpUrl); say('§M2_READY erp project=' + projId + ' url=/erp/idempiere.html?window=130&record=' + projId + ' (not filmed)');
  const popup = async () => { await tapL(E, '#idmp-toolbar button[data-tb="showmore"]', 500); await tapL(E, '#idmp-tb-more [data-tb-more="requests"]', 900); };

  // ---- scene 2: the honest "before" ----
  await beat('ask', 2, [/§TOOLBAR_REQUESTS popup table=C_Project .* active=0 inactive=0 .* items=\["Create New Request"\]$/], async () => {
    await snapL(E); still({ frames: 20 }); await popup(); still(); });
  // ---- scene 3: Request A, from the project ----
  let reqA = null;
  const fill = async (k) => {
    await pickL(E, 'r_requesttype_id', '^Site Task'); await pickL(E, 'm_product_id', '^' + C.CLASSES[k] + ' \\(BIM\\)'); await pickL(E, 'r_standardresponse_id', '^' + C.STDRESP.name);
  };
  await beat('new', 3, [/§TOOLBAR_REQUESTS open entry=new window=232 .*"c_project_id":"?\d+/], async () => {
    await tapL(E, '#idmp-req-pop [data-req="new"]', 1500); await E.waitForSelector('.idmp-form-new #idmp-inline-mount .cfrow'); await E.waitForTimeout(1000);
    const c = await center(E, '#idmp-inline-mount select[data-col="c_project_id"]'); await E.waitForTimeout(300); await snapL(E); still({ frames: 20, tap: c }); });
  const readback = async () => { const v = await E.evaluate(() => { const g = c => { const e = document.querySelector('#idmp-inline-mount select[data-col="' + c + '"]'); return e ? e.options[e.selectedIndex].textContent : null; }; return { type: g('r_requesttype_id'), product: g('m_product_id'), response: g('r_standardresponse_id'), project: g('c_project_id') }; });
    cons.E.push('§M2_FIELDS type="' + v.type + '" product="' + v.product + '" response="' + v.response + '" project="' + v.project + '"'); };
  await beat('fill', 3, [/§M2_FIELDS type="Site Task \(\d+\)" product="IfcFlowTerminal \(BIM\) \(\d+\)" response="Site check \(-?\d+\)" project="BIM: Office/], async () => { await fill('A'); await readback(); still({ frames: 12 }); });
  await beat('save', 3, [/§CRUD-PERSIST key=r_request .* op=CRUD_CREATE/], async () => {
    await typeL(E, '#idmp-inline-mount input[data-col="summary"]', C.SUMMARY.A);
    await tapL(E, '#idmp-toolbar button[data-tb="save"]', 800); for (let i = 0; i < 40 && !cons.E.slice(-60).some(l => /§CRUD-PERSIST key=r_request .* op=CRUD_CREATE/.test(l)); i++) await E.waitForTimeout(250);
    await E.waitForTimeout(800); const c = await center(E, '#idmp-inline-mount select[data-col="r_status_id"]'); await E.waitForTimeout(300); await snapL(E); still({ frames: 20, tap: c });
    const st = await E.evaluate(() => { const e = document.querySelector('#idmp-inline-mount select[data-col="r_status_id"]'); return e ? e.options[e.selectedIndex].textContent : null; }); say('  [status after save A] "' + st + '"'); if (!/^New/.test(st || '')) throw new Error('status after save is ' + st); });
  // ---- scene 4: Request B ----
  await beat('b2', 4, [/§TOOLBAR_REQUESTS popup table=C_Project .* active=1 inactive=0 .* items=\["Create New Request","Show active Requests \(1\)"\]$/, /§CRUD-PERSIST key=r_request .* op=CRUD_CREATE/], async () => {
    await erpOpen(E, erpUrl);   // the project again by its own link (the window tab "Project" re-opens on the first record of the grid, not on this project)
    await snapL(E); still({ frames: 12 }); const n = cons.E.length; await popup(); still({ frames: 20 });
    await tapL(E, '#idmp-req-pop [data-req="new"]', 1500); await E.waitForSelector('.idmp-form-new #idmp-inline-mount .cfrow'); await E.waitForTimeout(1000);
    await fill('B'); await typeL(E, '#idmp-inline-mount input[data-col="summary"]', C.SUMMARY.B);
    await tapL(E, '#idmp-toolbar button[data-tb="save"]', 800); for (let i = 0; i < 40 && !cons.E.slice(n).some(l => /§CRUD-PERSIST key=r_request .* op=CRUD_CREATE/.test(l)); i++) await E.waitForTimeout(250);
    await E.waitForTimeout(800); await snapL(E); still({ frames: 20 }); });

  // ---- scene 5 (ATTEMPT): the viewer's "Prepare site mission" on the Requests the ERP just saved ----
  const V = await ctx.newPage(); wire(V, 'V', 'viewer');
  await V.goto(base + '/viewer/viewer.html?db=buildings/Office_extracted.db&pipe=' + encodeURIComponent(base + '/pipe'), { waitUntil: 'domcontentloaded' });
  say('§M2_READY viewer ready=' + await C.readyViewer(V) + ' (not filmed)');
  await V.evaluate(async g => { await APP.loadNavigate(); APP.applyFindScope(g); }, C.GUIDS.A + ',' + C.GUIDS.B); await V.waitForTimeout(3000);
  const erpReqs = await E.evaluate(p => { try { return window.__crud.withModelTrx(q => q("SELECT r_request_id, documentno, summary, r_status_id, c_project_id, m_product_id FROM r_request WHERE c_project_id=" + p + " ORDER BY r_request_id", [])); } catch (e) { return String(e); } }, Number(projId));
  say('§M2_BLOCK erp_side_requests=' + JSON.stringify(erpReqs).slice(0, 400));
  await beat('prep', 5, [/§MISSION_PREPARE project=\d+ requests=2 prepared=2 skipped=0 /, /§MISSION_PREPARE_SCOPE .* new_requests=2 /], async () => {
    await V.evaluate(() => { if (APP.openFindPanel) APP.openFindPanel(); const f = document.getElementById('find-mission-radius'); if (f) { f.value = '3'; f.dispatchEvent(new Event('input', { bubbles: true })); } }); await V.waitForTimeout(1500);
    const dl = V.waitForEvent('download', { timeout: 20000 }).catch(() => null);
    await V.evaluate(() => document.getElementById('find-mission-btn').click());
    for (let i = 0; i < 180 && !cons.V.slice(-80).some(t => /§MISSION_PREPARE project=|§MISSION_PREPARE_ERR/.test(t)); i++) await V.waitForTimeout(1000); await dl; });
  say('§M2_BLOCK scope_line=' + (cons.V.filter(t => /^§MISSION_PREPARE_SCOPE /.test(t)).pop() || 'none'));
  say('§M2_BLOCK prepare_line=' + (cons.V.filter(t => /^§MISSION_PREPARE project=/.test(t)).pop() || 'none (no §MISSION_PREPARE line)'));
  say('§M2_BLOCK viewer_prepare_result="' + (await V.evaluate(() => (document.getElementById('find-mission-result') || {}).textContent).catch(() => '')) + '"');
  say('§M2_BLOCK viewer_store_requests=' + JSON.stringify(await V.evaluate(async () => { const st = await window.ProjOrderState.shared(APP._SQL, () => APP.cachedFetch('../erp/ad_seed.db'), 'film'); const r = st.db.exec("SELECT COUNT(*) FROM r_request"); return r[0].values[0][0]; }).catch(e => String(e))));


  // ---- scene 6: the lighter phone. LEFT = a terminal strip (the command is typed, its OUTPUT is the real stdout of `node scripts/boot_weight.js` run in the recorded checkout);
  //      RIGHT = the phone page of the same commit. The tool counts the static script tags; the phone's own requests are logged by the server and compared (scope-blind guard).
  const br = await chromium.launch(); const pctx = await br.newContext({ viewport: { width: C.PHONE.w, height: C.PHONE.h }, deviceScaleFactor: 1, isMobile: true, hasTouch: true, userAgent: C.UA });
  const P = await pctx.newPage(); wire(P, 'P', 'phone'); const r0 = srv.reqLog.length, pageScripts = []; P.on('request', q => { if (q.resourceType() === 'script') pageScripts.push(new URL(q.url()).pathname); });
  await P.goto('http://localhost:' + C.PORT + '/viewer/viewer.html?db=buildings/Office_extracted.db', { waitUntil: 'domcontentloaded' });
  say('§M2_READY phone ready=' + await C.readyViewer(P) + ' (not filmed)'); await P.waitForTimeout(3000);
  const phoneReq = srv.reqLog.slice(r0).filter(r => /localhost/.test(r.host || '')), tagSrcs = [...C.fs.readFileSync(C.path.join(C.APP, 'viewer', 'viewer.html'), 'utf8').replace(/<!--[\s\S]*?-->/g, '').matchAll(/<script\b[^>]*\bsrc\s*=\s*["']([^"']+)["']/gi)].map(m => m[1]).filter(x => !/^(https?:)?\/\//.test(x));
  const tagPaths = tagSrcs.map(x => C.path.posix.normalize('/viewer/' + x.split('?')[0])), got = {}; phoneReq.forEach(r => { if (r.ok) got[r.p] = r.bytes; });
  const pageSet = [...new Set(pageScripts)], fetchedTag = tagPaths.filter(x => pageSet.indexOf(x) >= 0), fetchedBytes = fetchedTag.reduce((a, x) => a + (got[x] || 0), 0), otherPage = pageSet.filter(x => tagPaths.indexOf(x) < 0), otherPageBytes = otherPage.reduce((a, x) => a + (got[x] || 0), 0);
  const swOther = Object.keys(got).filter(x => /\.js$/.test(x) && pageSet.indexOf(x) < 0), swBytes = swOther.reduce((a, x) => a + got[x], 0);
  const wb = cp.execFileSync('node', ['scripts/boot_weight.js'], { cwd: C.APP, encoding: 'utf8' }), wbLine = wb.split('\n').find(l => /^§BOOT_WEIGHT eager_bytes=/.test(l)), eagerBytes = Number((/eager_bytes=(\d+)/.exec(wbLine) || [])[1]);
  const bootchk = '§M2_BOOTCHK tool_eager_bytes=' + eagerBytes + ' phone_page_script_bytes=' + fetchedBytes + ' tags=' + tagPaths.length + ' page_fetched_tags=' + fetchedTag.length + ' page_other_scripts=' + otherPage.length + ' page_other_bytes=' + otherPageBytes + ' background_fetches_not_by_the_page=' + swOther.length + ' background_bytes=' + swBytes + ' equal=' + (eagerBytes === fetchedBytes && otherPage.length === 0);
  say(bootchk); say('§M2_BOOTCHK_DETAIL page_other=' + JSON.stringify(otherPage.slice(0, 40)) + ' background_sample=' + JSON.stringify(swOther.slice(0, 8)));
  const gates = cp.execSync('git -C ' + C.path.resolve(__dirname, '..', '..') + ' show origin/master:prompts/MOBILE_PERF.md', { maxBuffer: 1 << 26 }).toString().split('\n').map(l => /§W-PHONE-AXE group=(\S+) checks=\d+ fail=0 inconclusive=\d+ verdict=PASS/.exec(l)).filter(Boolean).map(m => m[1]);
  const gatesLine = '§M2_GATES merged_gate_groups=' + gates.join(',') + ' (each: §W-PHONE-AXE group=<name> ... verdict=PASS, MOBILE_PERF.md at origin/master)'; say(gatesLine);
  const T = await ctx.newPage(); T.setDefaultTimeout(60000);
  const wrap = s => s.match(/.{1,64}/g) || [s];
  const esc = x => x.replace(/&/g, '&amp;').replace(/</g, '&lt;');
  const term = async (typed, out, big) => { await T.setContent('<html><body style="margin:0;width:' + C.PANE.w + 'px;height:' + C.PANE.h + 'px;background:#0c0f14;color:#d6e2ee;font:30px/1.35 \'DejaVu Sans Mono\',monospace;padding:34px 40px;box-sizing:border-box;overflow:hidden"><div><span style="color:#7ee787">red1@office</span>:<span style="color:#79c0ff">~/bim-ootb</span>$ ' + esc(typed) + (out ? '' : '<span style="background:#d6e2ee"> </span>') + '</div>' + (out ? '<div style="margin-top:14px;color:#b6c4d3">' + out.map(esc).join('<br>') + '</div>' : '') + (big ? '<div style="position:absolute;left:40px;right:40px;bottom:70px;border:5px solid #FF6B78;border-radius:18px;padding:22px 30px;font-size:84px;color:#fff;text-align:center;background:#161b22">' + esc(big) + '</div>' : '') + '</body></html>'); };
  await beat('light', 6, [/^§BOOT_WEIGHT eager_bytes=\d+ eager_MB=[\d.]+ /, /^§M2_BOOTCHK .* equal=true$/, /^§M2_GATES merged_gate_groups=.*rules.*film\+filmsound.*fourd.*still/], async () => {
    cons.T.push(bootchk); cons.T.push(gatesLine); await snapR(P); await term('', null); await snapL(T); still({ frames: 24 });
    const cmd = 'node scripts/boot_weight.js'; for (let i = 1; i <= cmd.length; i++) { await term(cmd.slice(0, i), null); await snapL(T); still({ frames: KEYF, key: 'k' }); }
    await term(cmd, null); await snapL(T); still({ frames: 6, key: 'r' });
    wb.split('\n').filter(l => l.trim()).forEach(l => cons.T.push(l));
    const lines = wb.split('\n').filter(l => /^§BOOT_WEIGHT /.test(l) && !/_TOP/.test(l)).flatMap(wrap), mb = (/eager_MB=([\d.]+)/.exec(wbLine) || [])[1];
    await term(cmd, lines, 'eager_MB=' + mb); await snapL(T); still({}); });
  C.fs.writeFileSync(C.path.join(OUT, 'rec.json'), JSON.stringify({ fps: FPS, keyf: KEYF, head, beats: REC }, null, 1));
  C.fs.writeFileSync(C.path.join(OUT, 'evidence.log'), EVID.join('\n') + '\n'); C.fs.writeFileSync(C.path.join(OUT, 'record.log'), LOG.join('\n') + '\n');
  await pctx.close(); await br.close(); await ctx.close(); process.exit(0);
})().catch(e => { say('§M2_RECORD_FAIL ' + (e && e.stack || e)); C.fs.writeFileSync(C.path.join(OUT, 'record.log'), LOG.join('\n') + '\n'); C.fs.writeFileSync(C.path.join(OUT, 'evidence.log'), EVID.join('\n') + '\n'); process.exit(1); });
