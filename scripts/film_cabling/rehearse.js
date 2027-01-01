// ⚠ DO NOT REMOVE — the Cabling Film, REHEARSAL WITHOUT PICTURES of scenes 1 to 6 on the LIVE site (spec: prompts/datacentre_cabling.md, FILM part; prompts/FILM_NARRATION.md point 15).
// ISSUE it exposes: a step of the film's story that does not run on the public site, refuses, says something else than the story, is slow, or would lose a first-time viewer.
// One browser profile through all scenes. Real clicks and keys, headless, software GL with the draw calls switched off (no pictures; no graphics card). Nothing of the app is changed.
// window.showOpenFilePicker is removed (as the Gap Map take does): a headless browser cancels the native dialog at once, so the page's own <input type=file> is driven instead.
// PRIVACY: the model is a private client's. Use only the neutral copy, named DataCentre.db. Every output goes under $FILM_DIR (outside any repository). Read the log after every run.
// usage: NODE_PATH=$HOME/bim-ootb/tests/node_modules ~/.cache/jasad_2027c/one.sh timeout 3600 node scripts/film_cabling/rehearse.js [1] .. [6]      (no number = all six, on a new profile)
// Scene 5 types a contractor and a price of 1.00 that are REHEARSAL VALUES, never the film's: the owner gives the real rates, or the film says "rate not set".
//   FILM_DIR (default ~/.cache/jasad_2027c/film_cabling) holds DataCentre.db, profile/, saved/, logs/. Scenes run alone go on in the kept profile.
'use strict';
const fs = require('fs'), path = require('path'), os = require('os');
const { chromium } = require('playwright');
const SITE = 'https://red1oon.github.io/bim-ootb/';
const DIR = process.env.FILM_DIR || path.join(os.homedir(), '.cache/jasad_2027c/film_cabling'), FILE = path.join(DIR, 'DataCentre.db'), SAVED = path.join(DIR, 'saved', 'DataCentre_cabled.db');
const scenes = process.argv.slice(2).length ? process.argv.slice(2).map(Number) : [1, 2, 3, 4, 5, 6], fresh = !process.argv.slice(2).length || process.env.FRESH === '1';
const PROFILE = path.join(DIR, 'profile'), STAMP = new Date().toTimeString().slice(0, 8).replace(/:/g, ''), LOG = path.join(DIR, 'logs', 'rehearse_' + scenes.join('') + '_' + STAMP + '.log');
fs.mkdirSync(path.dirname(LOG), { recursive: true }); fs.mkdirSync(path.dirname(SAVED), { recursive: true });
if (fresh) fs.rmSync(PROFILE, { recursive: true, force: true });
const T0 = Date.now(), sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const note = (m) => { const l = ((Date.now() - T0) / 1000).toFixed(1).padStart(7) + ' ' + m; fs.appendFileSync(LOG, l + '\n'); console.log(l.slice(0, 700)); };
const SLOG = [], OUT = { posts: 0, hosts: {}, errors: [] };
let ctx, page, erp = null, scene = 0, steps = 0, stopped = 0;

// no pictures: the draw calls of WebGL do nothing, in every page of the profile. Scene, camera, clicks and texts work as ever.
const NO_DRAW = () => { delete window.showOpenFilePicker; [window.WebGLRenderingContext, window.WebGL2RenderingContext].forEach((C) => { if (!C) return; ['drawArrays', 'drawElements', 'drawArraysInstanced', 'drawElementsInstanced', 'drawRangeElements'].forEach((k) => { if (C.prototype[k]) C.prototype[k] = function () {}; });
  const ge = C.prototype.getExtension; C.prototype.getExtension = function (n) { const x = ge.call(this, n); if (x && n === 'WEBGL_multi_draw') return new Proxy(x, { get: () => function () {} }); return x; }; }); };

function watch(p) {
  p.on('console', (m) => { const t = m.text(); if (t.includes('§')) { SLOG.push(t); fs.appendFileSync(LOG, '        | ' + t.slice(0, 600) + '\n'); } else if (m.type() === 'error') { OUT.errors.push(t.slice(0, 300)); fs.appendFileSync(LOG, '        | [error] ' + t.slice(0, 300) + '\n'); } });
  p.on('pageerror', (e) => { OUT.errors.push('[pageerror] ' + e.message.slice(0, 300)); note('[pageerror] ' + e.message.slice(0, 300)); });
  p.on('dialog', (d) => { note('§REHEARSE_DIALOG type=' + d.type() + ' says="' + d.message() + '"'); d.dismiss().catch(() => {}); });
}
/** the words a person can read in the things that float over the page, and the buttons in sight */
const look = (p, why) => p.evaluate(() => {
  const vis = (e) => { const r = e.getBoundingClientRect(), s = getComputedStyle(e); return r.width > 2 && r.height > 2 && s.visibility !== 'hidden' && s.display !== 'none' && +s.opacity > 0.05 && r.top < innerHeight && r.left < innerWidth && r.bottom > 0 && r.right > 0; };
  const floats = Array.from(document.querySelectorAll('body *')).filter((e) => { const s = getComputedStyle(e); return (s.position === 'fixed' || s.position === 'absolute') && vis(e) && +s.zIndex >= 20 && e.innerText && e.innerText.trim(); });
  const top = floats.filter((e) => !floats.some((o) => o !== e && o.contains(e))).map((e) => (e.id || e.className || e.tagName) + ': ' + e.innerText.trim().replace(/\s+/g, ' ').slice(0, 400));
  const ctl = Array.from(document.querySelectorAll('button,a,[role=button],select,input')).filter(vis).map((e) => (e.id || e.tagName) + '=' + ((e.innerText || e.value || '').trim().replace(/\s+/g, ' ').slice(0, 30) || '(' + (e.title || e.getAttribute('aria-label') || '').slice(0, 40) + ')'));
  return { top, ctl };
}).then((d) => { fs.appendFileSync(LOG, '        # look ' + why + '\n' + d.top.map((x) => '        #   ' + x).join('\n') + '\n        #   controls: ' + d.ctl.join(' | ') + '\n'); return d; }, () => null);

/** one step: do(), with the clock and the page's own § lines of that time. A throw = the step stopped, recorded, the story goes on. */
async function step(name, doIt) {
  steps++; const from = SLOG.length, t = Date.now(); note('§REHEARSE_STEP scene=' + scene + ' step="' + name + '"');
  try { const said = await doIt(); const s = ((Date.now() - t) / 1000).toFixed(1); note('§REHEARSE_DONE scene=' + scene + ' step="' + name + '" seconds=' + s + ' new_log_lines=' + (SLOG.length - from) + ' said=' + JSON.stringify(said === undefined ? '' : said)); return true; }
  catch (e) { stopped++; note('§REHEARSE_STOPPED scene=' + scene + ' step="' + name + '" seconds=' + ((Date.now() - t) / 1000).toFixed(1) + ' why=' + JSON.stringify(String(e.message).split('\n')[0])); await look(page, 'after the stop'); return false; }
}
/** a real click on the middle of a control; says its visible name and whether something else lies over it */
async function press(p, sel, ms) {
  const loc = p.locator(sel).first(); await loc.waitFor({ state: 'visible', timeout: ms || 30000 });
  const first = await loc.boundingBox(); await loc.scrollIntoViewIfNeeded(); const b = await loc.boundingBox();
  const d = await loc.evaluate((e) => { const r = e.getBoundingClientRect(), hit = document.elementFromPoint(r.left + r.width / 2, r.top + r.height / 2); return { text: (e.innerText || '').trim().replace(/\s+/g, ' '), title: e.title || e.getAttribute('aria-label') || '', covered: hit && hit !== e && !e.contains(hit) ? ((hit.closest('[id]') || {}).id || hit.tagName) : '' }; });
  note('§REHEARSE_PRESS name="' + (d.text || d.title) + '"' + (d.text && d.title ? ' title="' + d.title + '"' : '') + ' at=' + Math.round(b.x + b.width / 2) + ',' + Math.round(b.y + b.height / 2) + (first && Math.abs(first.y - b.y) > 4 ? ' scrolled_into_view=1' : '') + (d.covered ? ' COVERED_BY=' + d.covered : ''));
  await p.mouse.move(b.x + b.width / 2, b.y + b.height / 2); await p.mouse.down(); await sleep(40); await p.mouse.up();
  return d;
}
const until = async (fn, ms, what) => { const t = Date.now(); while (Date.now() - t < ms) { const v = await fn().catch(() => null); if (v) return v; await sleep(200); } throw new Error('not in ' + Math.round(ms / 1000) + ' s: ' + what); };
const slog = (re, from, ms) => until(async () => SLOG.slice(from || 0).filter((x) => re.test(x)).pop(), ms || 60000, 'log line ' + re);
const textOf = (p, sel) => p.evaluate((s) => { const e = document.querySelector(s); return e && getComputedStyle(e).display !== 'none' ? e.innerText.trim().replace(/\s+/g, ' ') : ''; }, sel);

// ── scene 1 and 2: the Modeller ──
const panel = () => textOf(page, '#cable-walk');
const phase = (re, ms) => until(() => page.evaluate((q) => { const e = document.getElementById('cable-walk'); return e && new RegExp('^(' + q + ')$').test(e.dataset.phase) ? e.dataset.phase : null; }, re), ms || 300000, 'panel phase ' + re);
const bodyOnly = async () => (await panel()).replace(/ Settings of this layout.*$/, '');

async function scene1() {
  scene = 1;
  await step('the Modeller page', async () => { await page.goto(SITE + 'modeller/modeller.html', { waitUntil: 'load', timeout: 120000 }); await page.waitForFunction(() => window.__sceneReady === true, null, { timeout: 120000 }); await sleep(4000); await look(page, 'first visit of the Modeller');
    note('§REHEARSE_GL ' + await page.evaluate(() => { const g = document.createElement('canvas').getContext('webgl2'), x = g && g.getExtension('WEBGL_debug_renderer_info'); return x ? g.getParameter(x.UNMASKED_RENDERER_WEBGL) : 'no name'; })); return await textOf(page, '#stat'); });
  await step('Open: the choice of what to open', async () => { await press(page, '#b-open'); await page.waitForSelector('#m-open-panel .mo-row[data-key="__local"]', { state: 'visible', timeout: 30000 }); await sleep(1000); return (await textOf(page, '#m-open-panel')).slice(0, 600); });
  await step('Open: the file DataCentre.db', async () => { const ch = page.waitForEvent('filechooser', { timeout: 30000 }); await press(page, '#m-open-panel .mo-row[data-key="__local"]'); await (await ch).setFiles(FILE);
    await page.waitForFunction(() => window.__dwName === 'DataCentre.db' && window.Bonsai.oplog.length > 0 && !!document.querySelector('[data-bnode="dw-root"]'), null, { timeout: 600000, polling: 300 });
    await until(() => page.evaluate(() => window.FileServices && window.FileServices.state() && window.FileServices.state().n), 600000, 'the trays drawn'); await sleep(3000); await look(page, 'the file open');
    return { stat: await textOf(page, '#stat'), trays_drawn: await page.evaluate(() => window.FileServices.state().n) }; });
  await step('the Walk list, its row Cabling', async () => { const d = await page.evaluate(() => { const r = document.querySelector('[data-bnode="dw-cabling"]'); if (!r) return null; const box = r.getBoundingClientRect(), g = document.querySelector('[data-bnode="dw-cabling-root"]'); let p = r.parentElement; while (p && !(p.id && getComputedStyle(p).position !== 'static')) p = p.parentElement;
      return { row: r.innerText.trim().replace(/\s+/g, ' '), group: g ? g.innerText.trim().replace(/\s+/g, ' ').slice(0, 120) : '', panel: p ? p.id + ': ' + p.innerText.trim().replace(/\s+/g, ' ').slice(0, 300) : '', in_sight: box.width > 0 && box.top >= 0 && box.bottom <= innerHeight, y: Math.round(box.top) }; });
    if (!d) throw new Error('no Cabling row'); return d; });
  await step('Cabling › walk', async () => { const from = SLOG.length; await press(page, '[data-bnode="dw-cabling"] .bn-walk'); await phase('ready|kept'); await slog(/§CABLE-WALK open /, from); await sleep(500); await look(page, 'the Cabling panel');
    return { panel: await panel(), log: SLOG.slice(from).filter((x) => /§CABLE-WALK/.test(x)) }; });
  await step('Yes, walk (the joints)', async () => { const from = SLOG.length; await press(page, '#cw-yes'); await sleep(2500); note('§REHEARSE_WHILE panel="' + await bodyOnly() + '"'); await phase('offer|nolist'); await sleep(500); await look(page, 'after the joints');
    return { panel: await bodyOnly(), log: SLOG.slice(from).filter((x) => /§CABLE-WALK/.test(x)) }; });
}
async function scene2() {
  scene = 2;
  await step('one cable on trial: Yes', async () => { const from = SLOG.length; await press(page, '#cw-yes'); await phase('shown'); await sleep(500); return { panel: await bodyOnly(), log: SLOG.slice(from).filter((x) => /§CABLE-WALK/.test(x)) }; });
  await step('Is this right? Yes', async () => { await press(page, '#cw-yes'); await phase('others'); return { panel: await bodyOnly() }; });
  await step('Yes, all the others', async () => { const from = SLOG.length; await press(page, '#cw-yes'); await sleep(1500); note('§REHEARSE_WHILE panel="' + await bodyOnly() + '"'); await phase('ask|done'); await sleep(500); return { panel: await bodyOnly(), log: SLOG.slice(from).filter((x) => /§CABLE-WALK/.test(x)) }; });
  for (let n = 1; n <= 12; n++) {
    if (await page.evaluate(() => (document.getElementById('cable-walk') || { dataset: {} }).dataset.phase) !== 'ask') break;
    await step('the app asks (question ' + n + '): Yes', async () => { const q = await bodyOnly(), from = SLOG.length; note('§REHEARSE_ASKED "' + q + '"'); await press(page, '#cw-yes'); await sleep(800); await phase('ask|done'); return { asked: q, then: await bodyOnly(), log: SLOG.slice(from).filter((x) => /§CABLE-WALK/.test(x)) }; });
  }
  await step('Keep', async () => { const from = SLOG.length; await press(page, '#cw-yes'); await phase('kept|done'); await sleep(1000); await look(page, 'kept'); return { panel: await bodyOnly(), stat: await textOf(page, '#stat'), log: SLOG.slice(from).filter((x) => /§CABLE-WALK/.test(x)) }; });
  await step('Save for the Viewer', async () => { const from = SLOG.length, dl = page.waitForEvent('download', { timeout: 300000 }); await press(page, '#cw-save'); const d = await dl; await d.saveAs(SAVED); await sleep(1000);
    return { offered_name: d.suggestedFilename(), bytes: fs.statSync(SAVED).size, stat: await textOf(page, '#stat'), log: SLOG.slice(from).filter((x) => /§CABLE/.test(x)) }; });
}

// ── scene 3 and 4: the Viewer ──
const viewerReady = () => page.waitForFunction(() => { const A = window.APP; return !!(A && A.db && !A.streaming && !(A._bboxPlaceholders || []).length); }, null, { timeout: 900000, polling: 500 });
/** can a person hit this control now? (it is in sight and nothing lies over its middle) */
const hittable = (p, sel) => p.evaluate((s) => { const e = document.querySelector(s); if (!e) return false; const r = e.getBoundingClientRect(), st = getComputedStyle(e); if (r.width < 3 || r.height < 3 || st.visibility === 'hidden' || +st.opacity < 0.05) return false; const h = document.elementFromPoint(r.left + r.width / 2, r.top + r.height / 2); return !!h && (h === e || e.contains(h)); }, sel);
/** a row below the fold: the mouse wheel over its panel, as a person does it; says whether it came into reach */
async function wheelTo(p, sel, panelSel) {
  const at = () => p.locator(sel).first().evaluate((e) => { const r = e.getBoundingClientRect(); return { top: Math.round(r.top), bottom: Math.round(r.bottom), window: innerHeight }; });
  const before = await at(); if (before.bottom <= before.window) return;
  const geo = await p.evaluate((q) => { const el = document.querySelector(q), r = el.getBoundingClientRect(), sc = [el].concat(Array.from(el.querySelectorAll('*'))).filter((x) => /auto|scroll/.test(getComputedStyle(x).overflowY) && x.scrollHeight > x.clientHeight + 2).map((x) => (x.id || x.className || x.tagName) + ' ' + x.clientHeight + '/' + x.scrollHeight); return { panel_top: Math.round(r.top), panel_bottom: Math.round(r.bottom), scrollers: sc }; }, panelSel);
  const r = await p.locator(panelSel).boundingBox(); await p.mouse.move(r.x + r.width / 2, Math.min(r.y + r.height / 2, before.window - 120));
  for (let i = 0; i < 8 && (await at()).bottom > before.window; i++) { await p.mouse.wheel(0, 300); await sleep(500); }
  const after = await at(); note('§REHEARSE_NOTE below the fold: ' + sel + ' top=' + before.top + ' window=' + before.window + ' panel=' + JSON.stringify(geo) + ' after_wheel_top=' + after.top + ' reached=' + (after.bottom <= after.window ? 1 : 0));
  if (after.bottom <= after.window) return;
  await press(p, panelSel + ' >> text=Pill Icons'); await sleep(900); note('§REHEARSE_NOTE "Pill Icons" folded shut by hand: the row now stands at top=' + (await at()).top);
}
/** a button of the side rail: Menu first when the rail is folded away */
async function pill(sel) { if (!(await hittable(page, sel))) { await press(page, '#mobile-trigger'); await sleep(900); } return press(page, sel); }
async function openSaved() {
  // the address the hub's Viewer tile opens; the bare viewer.html loads the sample house by itself
  await page.goto(SITE + 'viewer/viewer.html?blank=1', { waitUntil: 'load', timeout: 120000 }); await sleep(5000); await look(page, 'the Viewer as a person comes to it');
  await page.waitForFunction(() => !!(window.APP && typeof window.APP.openModelDb === 'function' && window.APP._SQL), null, { timeout: 120000 }); await sleep(2500);
}
const findOpen = async () => { if (await hittable(page, '#find-axis-toggle')) return; await pill('#pill-navigate'); await sleep(900); await look(page, 'the Navigate drawer');
  if (await page.locator('#drawer-row-find').isVisible().catch(() => false)) await press(page, '#drawer-row-find'); else { note('§REHEARSE_PRESS name="key F" (no Find row in the Navigate drawer)'); await page.keyboard.press('f'); } await page.waitForSelector('#find-axis-toggle', { state: 'visible', timeout: 120000 }); await sleep(1500); };

async function scene3() {
  scene = 3;
  await step('the Viewer page', async () => { if (!fs.existsSync(SAVED)) throw new Error('no saved copy from scene 2'); await openSaved(); return await textOf(page, '#status'); });
  await step('Open: the saved copy DataCentre_cabled.db', async () => { const from = SLOG.length, ch = page.waitForEvent('filechooser', { timeout: 90000 }); ch.catch(() => {}); await pill('#pill-open'); await (await ch).setFiles(SAVED);
    await page.waitForFunction(() => !!(window.APP && window.APP.db && window.APP.activeBuilding), null, { timeout: 900000, polling: 500 }); await viewerReady(); await sleep(8000); await look(page, 'the saved copy open');
    return { status: await textOf(page, '#status'), building: await page.evaluate(() => window.APP.activeBuilding), elements: await page.evaluate(() => window.APP.dbQuery('SELECT COUNT(*) FROM elements_meta')[0][0]), log: SLOG.slice(from).filter((x) => /§(DUP|STANDIN|STREAM|LOAD)/.test(x)).slice(0, 12) }; });
  await step('Find', async () => { await findOpen(); await look(page, 'Find'); return { axis: await page.locator('#find-axis-toggle').getAttribute('data-axis'), toggle: await textOf(page, '#find-axis-toggle'), rows: await page.evaluate(() => Array.from(document.querySelectorAll('.find-tree-row')).filter((x) => x.offsetParent).slice(0, 20).map((x) => x.innerText.replace(/\s+/g, ' '))) }; });
  await step('Find › Discipline', async () => { for (let i = 0; i < 8 && await page.locator('#find-axis-toggle').getAttribute('data-axis') !== 'disc'; i++) { await press(page, '#find-axis-toggle'); await sleep(1200); } const a = await page.locator('#find-axis-toggle').getAttribute('data-axis'); if (a !== 'disc') throw new Error('no Discipline axis, stands at ' + a);
    return { toggle: await textOf(page, '#find-axis-toggle'), rows: await page.evaluate(() => Array.from(document.querySelectorAll('.find-tree-row')).filter((x) => x.offsetParent).map((x) => x.innerText.replace(/\s+/g, ' ')).slice(0, 20)) }; });
  await step('Find › Cable (where the Modeller status sends the person)', async () => { const rows = () => page.evaluate(() => Array.from(document.querySelectorAll('.find-tree-row')).filter((x) => x.offsetParent).map((x) => x.innerText.replace(/\s+/g, ' ')));
    await press(page, '#find-axis-toggle'); await sleep(1500); const toggle = await textOf(page, '#find-axis-toggle'), top = await rows(); if (!/Cable/.test(toggle.split('⇄')[0])) return { toggle, rows: top.slice(0, 12) };
    await press(page, '.find-tree-row >> nth=0 >> span >> nth=0'); await sleep(1500); const open = await rows(); const i = open.findIndex((t) => t.includes('→')); let bar = '';
    if (i > 0) { await press(page, '.find-tree-row:visible >> nth=' + i + ' >> span >> nth=1'); await sleep(4000); bar = await textOf(page, '#find-selected'); }
    await look(page, 'one cable picked'); return { toggle, top_rows: top.length, first_top: top.slice(0, 6), first_open: open.slice(0, 5), bar }; });
  await step('Find › back to Discipline', async () => { for (let i = 0; i < 8 && await page.locator('#find-axis-toggle').getAttribute('data-axis') !== 'disc'; i++) { await press(page, '#find-axis-toggle'); await sleep(1200); } return await textOf(page, '#find-axis-toggle'); });
  await step('Find › Discipline › Cabling', async () => { const from = SLOG.length; await press(page, '[data-find-parent="CABLE"] > span:nth-child(2)'); await until(async () => SLOG.slice(from).some((t) => /§FIND_COST scope=.* precision=\d/.test(t)), 60000, 'the cost of the selection').catch((e) => note('§REHEARSE_NOTE ' + e.message));
    let was = null, now = ''; for (let i = 0; i < 40; i++) { now = await textOf(page, '#find-selected'); if (now && now === was) break; was = now; await sleep(700); } await look(page, 'Cabling picked'); return { bar: now, cost: await textOf(page, '#find-selected-cost'), title: await page.evaluate(() => (document.getElementById('find-selected-cost') || {}).title || ''), log: SLOG.slice(from).filter((x) => /§(FIND_COST|ITEM_SELECT|FIND_SELECT|DISC_SELECT)/.test(x)).slice(-6) }; });
  await step('Settings', async () => { await pill('#pill-settings'); await page.waitForSelector('#settings-panel', { state: 'visible', timeout: 30000 }); await sleep(1500); return (await textOf(page, '#settings-panel')).slice(0, 400); });
  await step('Settings › Edit Project JSON', async () => { await press(page, '#settings-panel >> text=Edit Project JSON'); await sleep(1200); return (await textOf(page, '#settings-panel')).slice(-500); });
  await step('Settings › Edit Project JSON › 5D Rate Pack', async () => { await wheelTo(page, '#settings-panel >> text=/^5D Rate Pack \\(/', '#settings-panel'); const d = await press(page, '#settings-panel >> text=/^5D Rate Pack \\(/'); note('§REHEARSE_NOTE rate pack row pressed, covered=' + d.covered); await page.waitForSelector('[data-row-id^="materials/"] input', { state: 'attached', timeout: 120000 }); await sleep(2000); await look(page, 'the rate pack editor');
    const rows = await page.evaluate(() => Array.from(document.querySelectorAll('[data-row-id]')).filter((r) => /CABLE|Cabl/i.test(r.getAttribute('data-row-id'))).map((r) => { const i = r.querySelector('input,textarea'), b = r.getBoundingClientRect(); return { id: r.getAttribute('data-row-id'), value: i ? i.value : '', label: r.innerText.trim().replace(/\s+/g, ' ').slice(0, 80), in_sight: b.top >= 0 && b.bottom <= innerHeight && b.height > 0 }; }));
    const first = await page.evaluate(() => Array.from(document.querySelectorAll('[data-row-id^="materials/"]')).slice(0, 8).map((r) => r.getAttribute('data-row-id'))); return { cable_rows: rows, first_materials_rows: first }; });
  await step('close the editor and Settings', async () => { await page.keyboard.press('Escape'); await sleep(500); await page.keyboard.press('Escape'); await sleep(800); await look(page, 'after Escape twice');
    const left = await page.evaluate(() => ['settings-panel'].concat(Array.from(document.querySelectorAll('[id^="json-editor-"]')).map((e) => e.id)).filter((i) => { const e = document.getElementById(i); return e && getComputedStyle(e).display !== 'none'; })); return { still_open: left }; });
}
async function scene4() {
  scene = 4;
  await step('Find, Cabling again', async () => { if (!(await page.evaluate(() => !!(window.APP && window.APP.db && window.APP.activeBuilding)))) throw new Error('no model open in the Viewer');
    if (!(await page.locator('#find-erp-btn').isVisible().catch(() => false))) { await findOpen(); for (let i = 0; i < 8 && await page.locator('#find-axis-toggle').getAttribute('data-axis') !== 'disc'; i++) { await press(page, '#find-axis-toggle'); await sleep(1200); } await press(page, '[data-find-parent="CABLE"] > span:nth-child(2)'); await sleep(5000); }
    return { bar: await textOf(page, '#find-selected') }; });
  await step('Find › ERP', async () => { const from = SLOG.length;
    if (!(await hittable(page, '#find-erp-btn'))) { const over = await page.evaluate(() => { const e = document.getElementById('find-erp-btn'), r = e.getBoundingClientRect(), h = document.elementFromPoint(r.left + r.width / 2, r.top + r.height / 2); return h ? ((h.closest('[id]') || {}).id || h.tagName) : 'nothing'; }); note('§REHEARSE_NOTE the ERP button lies under ' + over + ' while the menu rail is open; Menu pressed to fold it'); await press(page, '#mobile-trigger'); await sleep(900); }
    await press(page, '#find-erp-btn'); await sleep(1000); note('§REHEARSE_WHILE status="' + await textOf(page, '#status') + '"');
    await until(async () => { const again = page.locator('#find-erp-again-push'); if (await again.isVisible().catch(() => false)) { note('§REHEARSE_ASKED "Push again?"'); await press(page, '#find-erp-again-push'); } return SLOG.slice(from).some((t) => /§PROJ_PUSH_(LINK|DEFER|ERR|DBERR|REFUSED) /.test(t)); }, 900000, 'the end of the push'); await sleep(3000); await look(page, 'after ERP');
    return { status: await textOf(page, '#status'), link: await textOf(page, '#find-erp-open'), href: await page.evaluate(() => (document.getElementById('find-erp-open') || { getAttribute: () => '' }).getAttribute('href')), bar: await textOf(page, '#find-selected'), log: SLOG.slice(from).filter((x) => /§(PROJ_|WORK_STEPS|ERP)/.test(x)).map((x) => x.slice(0, 400)) }; });
  await step('the link to the Project Order', async () => { const pop = ctx.waitForEvent('page', { timeout: 30000 }); await press(page, '#find-erp-open'); erp = await pop; erp.setDefaultTimeout(60000); await erp.waitForLoadState('load', { timeout: 300000 });
    await until(() => erp.evaluate(() => { const l = document.getElementById('idmp-login'); return (l && getComputedStyle(l).display !== 'none' && document.querySelector('.idmp-login-user')) || document.querySelector('.idmp-dtab'); }), 600000, 'the ERP page ready'); await sleep(2000); await look(erp, 'the ERP page as it opens');
    return { url: erp.url().replace(SITE, ''), login: await textOf(erp, '#idmp-login') }; });
  await step('ERP sign-in: the first user, OK', async () => { if (!erp) throw new Error('no ERP page'); const login = await erp.evaluate(() => { const l = document.getElementById('idmp-login'); return !!l && getComputedStyle(l).display !== 'none'; }); if (!login) return 'no sign-in asked';
    const users = await erp.evaluate(() => Array.from(document.querySelectorAll('.idmp-login-user')).map((x) => x.innerText.replace(/\s+/g, ' ').trim())); await press(erp, '.idmp-login-user:not(.disabled)'); await sleep(1500); const role = await textOf(erp, '#idmp-login'); await press(erp, '#idmp-login-ok');
    await erp.waitForSelector('.idmp-dtab', { state: 'attached', timeout: 600000 }); await sleep(8000); await look(erp, 'signed in'); return { users, role_page: role.slice(0, 300) }; });
  await step('the Project Order "Data Centre · Cabling"', async () => { if (!erp) throw new Error('no ERP page'); await sleep(3000); const d = await erp.evaluate(() => ({ tabs: Array.from(document.querySelectorAll('.idmp-dtab')).map((t) => ({ name: t.innerText.trim(), i: t.dataset.tabIdx, dim: t.classList.contains('dis') })), text: document.body.innerText.replace(/\s+/g, ' ').slice(0, 1500), has_name: document.body.innerText.includes('Data Centre · Cabling') || Array.from(document.querySelectorAll('input')).some((i) => i.value === 'Data Centre · Cabling') }));
    await look(erp, 'the project record'); return d; });
  await step('the numbers in the ERP store', async () => { if (!erp) throw new Error('no ERP page'); return erp.evaluate(() => { const db = window.__idmpDb, q = (s, p) => { const r = db.exec(s, p || []); return r.length ? r[0].values : []; }; const pr = q("SELECT c_project_id, name, value, plannedamt FROM c_project WHERE name LIKE '%Cabling%' OR value LIKE '%Cabling%'"); if (!pr.length) return { projects: 0 };
      const id = pr[0][0]; return { projects: pr.length, name: pr[0][1], planned: pr[0][3], lines: q('SELECT COUNT(*) FROM c_projectline WHERE c_project_id=?', [id])[0][0], priced: q('SELECT COUNT(*) FROM c_projectline WHERE c_project_id=? AND plannedprice<>0', [id])[0][0],
        phases: q('SELECT h.seqno, h.name, COUNT(l.c_projectline_id), ROUND(SUM(l.plannedqty),1), substr(h.startdate,1,10), substr(h.enddate,1,10) FROM c_projectphase h LEFT JOIN c_projectline l ON l.c_projectphase_id=h.c_projectphase_id WHERE h.c_project_id=? GROUP BY h.c_projectphase_id ORDER BY h.seqno', [id]),
        head: q('SELECT salesrep_id, m_warehouse_id, c_paymentterm_id, c_bpartner_id FROM c_project WHERE c_project_id=?', [id])[0] }; }); });
  // the way a person goes: the Phase tab under the project, the same tab again (it opens the phase), then its lines
  const pane = () => erp.evaluate(() => { const vis = (e) => e.offsetParent !== null || getComputedStyle(e).position === 'fixed', grids = Array.from(document.querySelectorAll('#idmp-detail table, table.idmp-grid, table.idmp-pgrid')).filter(vis), g = grids[grids.length - 1];
    const rows = g ? Array.from(g.querySelectorAll('tbody tr')) : [], bar = document.querySelector('#idmp-detail .dp-toolbar');
    return { tabs: Array.from(document.querySelectorAll('.idmp-dtab')).map((t) => t.innerText.trim() + (t.classList.contains('dis') ? ' (dim)' : '') + (t.classList.contains('sel') ? ' *' : '')), columns: g ? Array.from(g.querySelectorAll('thead th')).map((x) => x.innerText.trim()).filter(Boolean) : [], rows_drawn: rows.length, first: rows.slice(0, 6).map((r) => r.innerText.replace(/\s+/g, ' ').trim().slice(0, 160)), pane_bar: bar ? bar.innerText.replace(/\s+/g, ' ').trim() : '', title: (document.body.innerText.match(/[A-Za-z][A-Za-z ()]*\s*\[ ?[\d,]+\/[\d,]+ ?\]/) || [''])[0] }; });
  const tab = async (re) => { const i = await erp.evaluate((q) => { const t = Array.from(document.querySelectorAll('.idmp-dtab')).find((x) => new RegExp(q).test(x.innerText.trim())); return t ? t.dataset.tabIdx : null; }, re); if (i === null) throw new Error('no tab ' + re); return '.idmp-dtab[data-tab-idx="' + i + '"]'; };
  await step('the project record, its fields', async () => { if (!erp) throw new Error('no ERP page'); return erp.evaluate(() => Array.from(document.querySelectorAll('input,select,textarea')).filter((e) => e.offsetParent !== null).map((e) => (e.tagName === 'SELECT' ? (e.selectedOptions[0] || {}).text : e.value) || '').map((v) => v.trim()).filter(Boolean).slice(0, 30).map((v) => (/^cable_\d+(,cable_\d+)+$/.test(v) ? 'NOTE FIELD: ' + v.split(',').length + ' element ids' : v))); });
  await step('is the Note (the element ids) in sight', async () => erp.evaluate(() => { const e = Array.from(document.querySelectorAll('input,textarea')).find((x) => /^cable_\d+,/.test(x.value)); if (!e) return { note_field: false }; const r = e.getBoundingClientRect(); return { note_field: true, in_sight: r.height > 0 && r.top < innerHeight && r.bottom > 0, top: Math.round(r.top), height: Math.round(r.height), window: innerHeight, shows: e.value.slice(0, 40) }; }));
  await step('ERP tab "Phase"', async () => { const from = SLOG.length; await press(erp, await tab('^Phase$')); await slog(/§DETAILPANE window=.*selected=Phase/, from, 60000); await sleep(3000); await look(erp, 'the Phase tab'); return { pane: await pane(), log: SLOG.slice(from).filter((x) => /§DETAILPANE/.test(x)).map((x) => x.slice(0, 300)) }; });
  await step('ERP tab "Phase" again (opens the phase)', async () => { const from = SLOG.length; await press(erp, await tab('^Phase$')); await sleep(6000); await look(erp, 'the phase opened'); return { pane: await pane(), log: SLOG.slice(from).filter((x) => /§DETAILPANE|§PANE|§IDEMPIERE-(TAB|DRILL)/.test(x)).map((x) => x.slice(0, 300)) }; });
  // the Project window the link opens has no "Project Line" and no "Phase Line" tab here (Line Level = Task): the lines lie under a phase's task
  await step('ERP tab "Task" again (opens the task)', async () => { const from = SLOG.length; await press(erp, await tab('^Task$')); await sleep(6000); await look(erp, 'the task opened'); return { pane: await pane(), log: SLOG.slice(from).filter((x) => /§DETAILPANE/.test(x)).map((x) => x.slice(0, 300)) }; });
  await step('ERP tab "Task Line"', async () => { const from = SLOG.length, sel = await tab('^Task Line$'); if (!/ sel/.test(await erp.locator(sel).getAttribute('class'))) await press(erp, sel); else note('§REHEARSE_NOTE "Task Line" already shows under the opened task'); await sleep(5000); await look(erp, 'the task lines'); return { pane: await pane(), log: SLOG.slice(from).filter((x) => /§DETAILPANE/.test(x)).map((x) => x.slice(0, 300)) }; });
}

// ── scene 5 and 6: the ERP page again, then the Dashboard ──
const VENDOR = 'Tree Farm Inc.', RPRICE = '1.00';   // REHEARSAL VALUES, not the film's
const PRODUCTS = ['CABLE:Cutting', 'CABLE:Pulling', 'CABLE:Termination', 'CABLE:Testing (internal)', 'CABLE:Testing (IOW)'];
const DAY = (() => { const d = new Date(Date.now() + 86400000), p = (n) => String(n).padStart(2, '0'); return { iso: d.getFullYear() + '-' + p(d.getMonth() + 1) + '-' + p(d.getDate()), us: p(d.getMonth() + 1) + '/' + p(d.getDate()) + '/' + d.getFullYear() }; })();
const words = (p) => p.evaluate(() => (document.body.innerText.match(/Record saved|Fill mandatory[^\n]*|ProductNotOnPriceList[^\n]*|Failed[^\n]*|Error:[^\n]*|Read-only[^\n]*/g) || []).filter((v, i, a) => a.indexOf(v) === i).join(' | '));
const main = (p, n) => p.evaluate((k) => ((document.getElementById('idmp-main') || document.body).innerText || '').replace(/\s+/g, ' ').slice(0, k), n || 500);
const inSight = (p, sel) => p.locator(sel).first().isVisible().catch(() => false);
const paneBar = () => erp.evaluate(() => ((document.querySelector('#idmp-detail .dp-toolbar') || {}).innerText || '').replace(/\s+/g, ' ').trim());
async function erpSignIn(user) {
  await until(() => erp.evaluate(() => { const l = document.getElementById('idmp-login'); return (l && getComputedStyle(l).display !== 'none' && document.querySelector('.idmp-login-user')) || document.querySelector('#idmp-tree .idmp-row'); }), 600000, 'the ERP page ready'); await sleep(1500);
  if (await erp.evaluate(() => { const l = document.getElementById('idmp-login'); return !!l && getComputedStyle(l).display !== 'none'; })) { await press(erp, '#idmp-login-users .idmp-login-user:has(.nm:text-is("' + user + '"))'); await sleep(1200); await press(erp, '#idmp-login-ok'); }
  await erp.waitForSelector('#idmp-tree .idmp-row', { state: 'attached', timeout: 600000 }); await sleep(8000);
}
async function needErp() {
  if (erp && !erp.isClosed()) return;
  erp = await ctx.newPage(); erp.setDefaultTimeout(60000); await erp.goto(SITE + 'erp/idempiere.html?client=garden', { waitUntil: 'load', timeout: 300000 }); await erpSignIn('SuperUser');
}
/** a window or a process out of the menu, by the search box at the top */
async function menu(id, name) {
  await press(erp, '#idmp-search'); await erp.keyboard.press('Control+A'); await erp.keyboard.type(name); await sleep(1200); await press(erp, '#idmp-gpop .gs-row[data-menu-id="' + id + '"] .nm'); await sleep(5000);
}
/** a field of the form: typed or chosen; the label a person reads is noted with it */
async function put(col, value, how) {
  const loc = erp.locator('[data-col="' + col + '"]:not(span)').first(); await loc.waitFor({ state: 'visible', timeout: 30000 });
  const label = await loc.evaluate((e) => { const f = e.closest('.idmp-fld, .fld, tr'), l = f && f.querySelector('label'); return l ? l.innerText.replace(/\s+/g, ' ').trim() : e.getAttribute('data-col'); });
  if (how === 'choose') await loc.selectOption({ label: value }); else await loc.fill(value);
  note('§REHEARSE_TYPED field="' + label + '" value="' + value + '"'); await sleep(400);
}
async function detailTab(re) { const t = erp.locator('.idmp-dtab', { hasText: re }).first(); await t.waitFor({ state: 'visible', timeout: 30000 }); if (!/ sel/.test(await t.getAttribute('class'))) { await press(erp, '.idmp-dtab[data-tab-idx="' + (await t.getAttribute('data-tab-idx')) + '"]'); await sleep(2500); } }
async function findProduct(value) {
  const box = 'input[data-find-s="Value"]:visible';
  if (!(await inSight(erp, box))) { if (!(await inSight(erp, 'input[data-col="value"]'))) { await press(erp, '#idmp-toolbar [data-tb="parentrecord"]'); await sleep(2500); } await press(erp, '#idmp-toolbar [data-tb="find"]'); await sleep(1500); }
  await erp.locator(box).first().fill(value); note('§REHEARSE_TYPED field="Search Key" value="' + value + '"'); await press(erp, '#idmp-find-ov >> role=button[name="OK"]'); await sleep(3500);
  const got = await erp.evaluate(() => (document.querySelector('input[data-col="value"]') || {}).value); if (got !== value) throw new Error('looked up ' + value + ', stands on ' + got);
}
async function priceRow(value, tabRe, fill) {
  await findProduct(value); await detailTab(tabRe); const before = await paneBar(); await press(erp, '#idmp-detail [data-dp="new"]'); await sleep(2500); await fill(); await erp.keyboard.press('Tab'); await press(erp, '#idmp-toolbar [data-tb="save"]'); await sleep(3500);
  return { tab_before: before, says: await words(erp) };
}
async function generate() {
  await menu(402, 'Generate PO from Project'); await sleep(1500); const sel = erp.locator('select[data-proc-param="C_Project_ID"]'); await sel.waitFor({ state: 'visible', timeout: 30000 });
  const name = await sel.evaluate((e) => { const o = Array.from(e.options).find((x) => x.text.includes('Cabling')); return o ? o.value : ''; }); await sel.selectOption(name); await sleep(1500);
  const asks = await main(erp, 400), from = SLOG.length, t = Date.now(); await press(erp, '[data-proc-run]'); await sleep(3000); note('§REHEARSE_WHILE page="' + (await main(erp, 200)) + '"');
  const end = await slog(/§PROC-COMMIT proc=225|§PROC-EXCEPTION org\.compiere\.process\.ProjectGenPO/, from, 1800000), secs = ((Date.now() - t) / 1000).toFixed(1); await sleep(6000); await look(erp, 'after Generate PO');
  return { asks, seconds_to_the_end: secs, says: (await main(erp, 500)), log: [end.slice(0, 200)].concat(SLOG.slice(from).filter((x) => /§PROC_LOGS|§MODEL-SEVERE|§MODEL-PO/.test(x)).slice(0, 5).map((x) => x.slice(0, 200))), orders: await erp.evaluate(() => { let o = null; window.__crud.withTipQuery((q) => { o = q("SELECT o.documentno AS no, o.docstatus AS st, o.grandtotal AS total, (SELECT COUNT(*) FROM c_orderline l WHERE l.c_order_id=o.c_order_id) AS lines FROM c_order o JOIN c_project p ON p.c_project_id=o.c_project_id WHERE p.value LIKE '%Cabling%'"); }); return o; }) };
}
async function daySheet() {
  await menu(990101, 'Work Order Day Sheet'); await erp.waitForSelector('[data-proc-param="C_BPartner_ID"]', { timeout: 30000 });
  const asks = await main(erp, 300), today = await erp.locator('[data-proc-param="DateStartPlan"]').inputValue();
  await erp.selectOption('[data-proc-param="C_BPartner_ID"]', { label: VENDOR }); await erp.fill('[data-proc-param="DateStartPlan"]', DAY.iso); note('§REHEARSE_TYPED field="Contractor" value="' + VENDOR + '" field="Day" value="' + DAY.iso + '"'); await press(erp, '[data-proc-run]');
  await erp.waitForFunction(() => document.getElementById('reportPanel') && document.getElementById('reportPanel').classList.contains('open'), null, { timeout: 120000 }); await sleep(2000);
  const got = await erp.evaluate(() => { const P = document.getElementById('reportPanel'); return { said: Array.from(P.querySelectorAll('.rpparams [data-para]')).map((x) => x.textContent), heads: Array.from(P.querySelectorAll('th')).map((x) => x.textContent), rows: Array.from(P.querySelectorAll('tbody tr')).map((t) => Array.from(t.children).map((x) => x.textContent)) }; });
  await look(erp, 'the day sheet'); await erp.evaluate(() => window.__report.close()); await sleep(800); return Object.assign({ asks, day_offered: today }, got);
}

async function scene5() {
  scene = 5;
  await step('ERP: the page', async () => { await needErp(); await erp.bringToFront(); return (await main(erp, 200)); });
  await step('menu › Product', async () => { await menu(126, 'Product'); return (await main(erp, 250)); });
  note('§REHEARSE_NOTE REHEARSAL VALUES, NOT THE FILM\'S: vendor ' + VENDOR + ' (shipped GardenWorld data), price ' + RPRICE);
  for (const v of PRODUCTS) await step('product ' + v + ': Purchasing row (rehearsal vendor and price)', async () => priceRow(v, /^Purchasing$/, async () => { await put('c_bpartner_id', VENDOR, 'choose'); await put('pricepo', RPRICE); }));
  await step('Generate PO from Project (with the Purchasing rows only)', generate);
  await step('menu › Product again', async () => { await menu(126, 'Product'); return (await main(erp, 200)); });
  for (const v of PRODUCTS) await step('product ' + v + ': Price row on "Purchase 2003" (rehearsal price)', async () => priceRow(v, /^Price$/, async () => { await put('m_pricelist_version_id', 'Purchase 2003', 'choose'); for (const c of ['pricelist', 'pricestd', 'pricelimit']) await put(c, RPRICE); }));
  await step('Generate PO from Project (again)', generate);
  await step('menu › Purchase Order', async () => { await menu(205, 'Purchase Order'); await sleep(5000); await look(erp, 'the Purchase Order window'); return { document: await erp.evaluate(() => (document.querySelector('[data-col="documentno"]:not(span)') || {}).value || (document.body.innerText.match(/8000\d\d/) || [''])[0]), lines_tab: await paneBar(), page: await main(erp, 300) }; });
  await step('Purchase Order: tab "PO Line" (opens the lines)', async () => { const t = erp.locator('.idmp-dtab', { hasText: /^PO Line$/ }).first(); await press(erp, '.idmp-dtab[data-tab-idx="' + (await t.getAttribute('data-tab-idx')) + '"]'); await sleep(8000); await look(erp, 'a PO line'); return (await main(erp, 500)); });
  await step('a PO line › More › Requests › Create New Request', async () => { await press(erp, '#idmp-toolbar [data-tb="showmore"]'); await sleep(900); await press(erp, '#idmp-tb-more [data-tb-more="requests"]'); await sleep(1200); const pop = await textOf(erp, '#idmp-req-pop'); await press(erp, '#idmp-req-pop [data-req="new"]'); await erp.waitForSelector('textarea[data-col="summary"]', { timeout: 30000 }); await sleep(3000); await look(erp, 'the new Request'); return { popup: pop }; });
  await step('Request: type, summary, Start Plan, User/Contact, save', async () => { await put('r_requesttype_id', 'Site Task', 'choose'); await put('summary', 'Cut cable 1'); await put('datestartplan', DAY.us); await put('ad_user_id', 'Joe Sales', 'choose'); await erp.keyboard.press('Tab'); await press(erp, '#idmp-toolbar [data-tb="save"]'); await sleep(4000); return { says: await words(erp) }; });
  await step('Request: Sales Representative, save again', async () => { await put('salesrep_id', 'GardenAdmin', 'choose'); await press(erp, '#idmp-toolbar [data-tb="save"]'); await sleep(4000); return { says: await words(erp) }; });
  await step('menu › Work Order Day Sheet (the order still a draft)', daySheet);
  await step('Purchase Order: "Document Action" as offered', async () => { await menu(205, 'Purchase Order'); await sleep(3000); if (!(await inSight(erp, '[data-proc-btn="DocAction"]'))) { await press(erp, '#idmp-toolbar [data-tb="parentrecord"]'); await sleep(5000); }
    await press(erp, '[data-proc-btn="DocAction"]'); await erp.waitForSelector('#idmp-docaction-ov', { timeout: 120000 }); return erp.evaluate(() => { const s = document.querySelector('#idmp-docaction-ov select'); return { status_before: (document.querySelector('[data-col="docstatus"]:not(span)') || {}).value, chosen_for_you: s.selectedOptions[0].text, offered: Array.from(s.options).map((o) => o.text) }; }); });
  await step('choose "Complete", OK', async () => { await erp.selectOption('#idmp-docaction-ov select', { label: 'Complete' }); const from = SLOG.length; await press(erp, '#idmp-docaction-ov [data-docaction="ok"]'); const end = await slog(/§MODEL-DOCACTION table=c_order /, from, 1800000); await sleep(8000);
    return { status: await erp.evaluate(() => (document.querySelector('[data-col="docstatus"]:not(span)') || {}).value), says: await words(erp), log: [end.slice(0, 250)] }; });
  await step('menu › Work Order Day Sheet (the order completed)', daySheet);
}

const tiles = (d) => d.evaluate(() => ({ whose: (document.getElementById('whose') || {}).textContent || '', source: (window.__capex || {}).source, tiles: Array.from(document.querySelectorAll('#view .card')).map((c) => c.innerText.replace(/\s+/g, ' ').trim().slice(0, 130)), values: Array.from(document.querySelectorAll('#view [data-flat^="work_"]')).map((e) => e.getAttribute('data-flat') + '=' + e.getAttribute('data-value')) }));
async function dashboard(label) {
  let d = null;
  await step('Dashboard (' + label + '): the plain address capex/', async () => { d = await ctx.newPage(); d.setDefaultTimeout(60000); const from = SLOG.length; await d.goto(SITE + 'capex/', { waitUntil: 'load', timeout: 300000 }); await d.waitForFunction(() => window.__capex && window.__capex.rendered, null, { timeout: 600000 }); await sleep(4000); await look(d, 'the Dashboard ' + label);
    const g = await tiles(d); return Object.assign(g, { no_data: g.tiles.filter((t) => /no data|not available/i.test(t)).map((t) => t.slice(0, 60)), log: SLOG.slice(from).filter((x) => /§DASH_(OWN|SOURCE|WHOSE)|§PA_TILES/.test(x)).map((x) => x.slice(0, 250)) }); });
  await step('Dashboard (' + label + '): the Active Projects number › the project', async () => { await press(d, '#view [data-drill="active_projects"]'); await sleep(2000); const list = await textOf(d, '#drill'); await press(d, '#drill a.open:has-text("Cabling")'); await sleep(3000); await look(d, 'the project page'); return { list: list.slice(0, 400), page: (await textOf(d, '#view')).slice(0, 600) }; });
  for (const t of ['cost', 'schedule']) await step('Dashboard (' + label + '): tab ' + t, async () => { await press(d, 'button.ptab[data-tab="' + t + '"]'); await sleep(2500); await look(d, t);
    return { page: (await textOf(d, '#view')).slice(0, 900), phases: await d.evaluate(() => Array.from(document.querySelectorAll('tr[data-phase]')).map((r) => r.innerText.replace(/\s+/g, ' ').trim())) }; });
  if (d) await d.close();
}
async function signInAs(tenant, user) {
  await erp.waitForSelector('#idmp-login', { state: 'visible', timeout: 60000 }); await sleep(1500);
  if (!(await inSight(erp, '#idmp-login-clients .idmp-login-user')) && await inSight(erp, '#idmp-login-tenants-back')) { await press(erp, '#idmp-login-tenants-back'); await sleep(1200); }
  if (await inSight(erp, '#idmp-login-clients .idmp-login-user')) { await press(erp, '#idmp-login-clients .idmp-login-user:has(.nm:text-is("' + tenant + '"))'); await sleep(1500); }
  await press(erp, '#idmp-login-users .idmp-login-user:has(.nm:text-is("' + user + '"))'); await sleep(1500); await press(erp, '#idmp-login-ok'); await erp.waitForSelector('#idmp-tree .idmp-row', { state: 'attached', timeout: 600000 }); await sleep(8000);
}
async function scene6() {
  scene = 6;
  await step('ERP: the page', async () => { await needErp(); await erp.bringToFront(); return ''; });
  await step('menu › Material Receipt › New, Purchase Order, save', async () => { await menu(204, 'Material Receipt'); await press(erp, '#idmp-toolbar [data-tb="new"]'); await sleep(4000); const got = await erp.locator('select[data-col="c_order_id"]').evaluate((e) => ({ pick: (Array.from(e.options).find((x) => x.text.startsWith('800003')) || {}).text || '', offered: Array.from(e.options).map((x) => x.text).filter(Boolean) }));
    if (!got.pick) throw new Error('the work order is not offered: ' + got.offered.join(', ')); await put('c_order_id', got.pick, 'choose'); await sleep(3000); await press(erp, '#idmp-toolbar [data-tb="save"]'); await sleep(5000); return { orders_offered: got.offered, says: await words(erp) }; });
  await step('Material Receipt: "Create lines from", then ReQuery', async () => { await press(erp, '[data-proc-btn="CreateLinesFrom"]'); await erp.waitForSelector('#idmp-infowin [data-act="refresh"]', { timeout: 120000 }); await sleep(3000); await press(erp, '#idmp-infowin [data-act="refresh"]'); await erp.waitForFunction(() => document.querySelectorAll('#idmp-infowin tbody tr').length > 0, null, { timeout: 600000, polling: 1000 }); await sleep(3000); await look(erp, 'Create lines from');
    return erp.evaluate(() => { const w = document.getElementById('idmp-infowin'); return { columns: Array.from(w.querySelectorAll('thead th')).map((x) => x.innerText.trim()).filter(Boolean), rows_on_page: w.querySelectorAll('tbody tr').length, pager: ((w.querySelector('.iwpage') || {}).innerText || '').replace(/\s+/g, ' ').trim(), under: ((w.querySelector('.iwstat') || {}).innerText || '').replace(/\s+/g, ' ').trim() }; }); });
  await step('tick the first line, type part of it, run', async () => { await press(erp, '#idmp-infowin input[data-pick="0"]'); await sleep(800); const q = erp.locator('#idmp-infowin tbody tr').first().locator('[data-edit="Qty"]'); const was = await q.inputValue(); await q.fill('200'); await erp.keyboard.press('Tab'); note('§REHEARSE_TYPED field="Quantity" value="200" was="' + was + '"'); await sleep(800);
    await press(erp, '#idmp-infowin [data-infoproc]'); await erp.waitForSelector('#idmp-procdlg [data-procdlg-ok]', { timeout: 300000 }); await sleep(1500); const dlg = (await textOf(erp, '#idmp-procdlg')).slice(0, 200); await press(erp, '#idmp-procdlg [data-procdlg-ok]'); await sleep(6000); return { ordered: was, received: '200', dialog: dlg, lines: await paneBar(), says: await words(erp) }; });
  await step('Material Receipt: "Document Action" › Complete › OK', async () => { await press(erp, '[data-proc-btn="DocAction"]'); await erp.waitForSelector('#idmp-docaction-ov', { timeout: 60000 }); const chosen = await erp.evaluate(() => document.querySelector('#idmp-docaction-ov select').selectedOptions[0].text); const from = SLOG.length; await press(erp, '#idmp-docaction-ov [data-docaction="ok"]'); const end = await slog(/§MODEL-DOCACTION table=m_inout /, from, 600000); await sleep(8000);
    return { chosen_for_you: chosen, status: await erp.evaluate(() => (document.querySelector('[data-col="docstatus"]:not(span)') || {}).value), says: await words(erp), log: [end.slice(0, 250)] }; });
  await dashboard('before the plugin');
  await step('ERP: Log Out, sign in as System', async () => { await erp.bringToFront(); await press(erp, '#idmp-switch-btn'); await sleep(3000); await signInAs('System', 'System'); return (await main(erp, 150)); });
  let there = false;
  await step('menu › Plugin Manager', async () => { await press(erp, '#idmp-search'); await erp.keyboard.press('Control+A'); await erp.keyboard.type('Plugin Manager'); await sleep(1200); await press(erp, '#idmp-gpop .gs-row:has-text("Plugin Manager") >> nth=0 >> .nm'); await sleep(5000); await look(erp, 'Plugin Manager'); there = await inSight(erp, '[data-oc-installtoggle]'); return { page: (await main(erp, 300)), has_install: there }; });
  if (!there) await step('Log Out › "Plugins & Releases" on the sign-in page', async () => { await press(erp, '#idmp-switch-btn'); await sleep(3000); await press(erp, '#idmp-release-link'); await erp.waitForSelector('#pr-root', { timeout: 60000 }); await sleep(3000); await look(erp, 'Plugins & Releases'); return { page: (await textOf(erp, '#pr-root')).slice(0, 600), has_install: await erp.locator('[data-oc-installtoggle]').count() }; });
  await step('"Install/Update..." › Bundle URL › "Install and start"', async () => { await press(erp, '[data-oc-installtoggle]'); await sleep(800); await erp.fill('[data-oc-url]', '../capex/plugin/capex_dashboard.mjs'); note('§REHEARSE_TYPED field="Bundle URL" value="../capex/plugin/capex_dashboard.mjs"'); const from = SLOG.length; await press(erp, '[data-oc-doinstall]'); await until(async () => SLOG.slice(from).some((t) => /§PLUGIN-ROLE ok .*action=start|§PLUGIN-ROLE refused/.test(t)), 300000, 'the install'); await sleep(8000); await look(erp, 'after the install');
    return { row: await erp.evaluate(() => Array.from(document.querySelectorAll('.oc-t tbody tr')).map((r) => r.innerText.replace(/\s+/g, ' ').trim()).filter((t) => /CAPEX/i.test(t))), log: SLOG.slice(from).filter((x) => /§PACKIN-START|§PLUGIN-START|§CAPEX/.test(x)).map((x) => x.slice(0, 200)) }; });
  await dashboard('with the plugin');
  await step('ERP: close the console, sign in again', async () => { await erp.bringToFront(); if (await inSight(erp, '#pr-root .pr-x')) { await press(erp, '#pr-root .pr-x'); await sleep(1000); } else { await press(erp, '#idmp-switch-btn'); await sleep(3000); } await signInAs('GardenWorld', 'SuperUser'); return ''; });
  await step('menu › Work Order Day Sheet (after the receipt)', daySheet);
}

(async () => {
  if (!fs.existsSync(FILE)) { note('§REHEARSE verdict=INCONCLUSIVE no ' + FILE); process.exit(2); }
  note('§REHEARSE start scenes=' + scenes.join(',') + ' fresh_profile=' + fresh + ' load=' + os.loadavg()[0].toFixed(1) + ' site=' + SITE);
  const env = Object.assign({}, process.env); delete env.DBUS_SESSION_BUS_ADDRESS;
  ctx = await chromium.launchPersistentContext(PROFILE, { headless: true, env, viewport: { width: 1600, height: 900 }, acceptDownloads: true, args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--js-flags=--max-old-space-size=6144'] });
  await ctx.addInitScript(NO_DRAW);
  // the private model must not leave the machine: every request that is not a read from the site is counted
  ctx.on('request', (r) => { const u = new URL(r.url()); if (u.protocol === 'blob:' || u.protocol === 'data:') return; OUT.hosts[u.host] = (OUT.hosts[u.host] || 0) + 1; if (r.method() !== 'GET' && r.method() !== 'HEAD') { OUT.posts++; note('§REHEARSE_SEND method=' + r.method() + ' host=' + u.host + ' path=' + u.pathname.slice(0, 80) + ' bytes=' + ((r.postData() || '').length)); } });
  page = ctx.pages()[0] || await ctx.newPage(); ctx.pages().forEach(watch); ctx.on('page', watch); page.setDefaultTimeout(60000);
  note('§REHEARSE_SITE ' + await (await ctx.request.get(SITE + 'erp/version.json')).text());
  if (scenes.includes(1)) await scene1();
  if (scenes.includes(2)) await scene2();
  if (scenes.includes(3)) await scene3();
  else if (scenes.includes(4)) { scene = 3; await step('the Viewer again, the saved copy (scene 3 not run)', async () => { await openSaved(); const ch = page.waitForEvent('filechooser', { timeout: 90000 }); ch.catch(() => {}); await pill('#pill-open'); await (await ch).setFiles(SAVED); await page.waitForFunction(() => !!(window.APP && window.APP.db && window.APP.activeBuilding), null, { timeout: 900000, polling: 500 }); await viewerReady(); await sleep(8000); return ''; }); }
  if (scenes.includes(4)) await scene4();
  if (scenes.includes(5)) await scene5();
  if (scenes.includes(6)) await scene6();
  note('§REHEARSE_NET hosts=' + JSON.stringify(OUT.hosts) + ' requests_that_send=' + OUT.posts);
  note('§REHEARSE verdict=' + (!steps ? 'INCONCLUSIVE' : stopped ? 'STOPPED_STEPS' : 'RAN') + ' steps=' + steps + ' stopped=' + stopped + ' console_errors=' + OUT.errors.length + ' load=' + os.loadavg()[0].toFixed(1) + ' log=' + LOG);
  await ctx.close(); process.exit(stopped ? 1 : 0);
})().catch((e) => { note('§REHEARSE verdict=INCONCLUSIVE error ' + e.stack); process.exit(2); });
