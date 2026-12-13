// ⚠ DO NOT REMOVE — ModellerGuide picture "edit the borrowed type: every wall follows" (owner 2026-12-13: "The Change chapter … not that clear in canvas
// … add zoom detail of the effect in the guide"). In the film's take P the 5 cm is real (§DP-TYPE P: 4 × 0.184 → 0.234) but hidden under the roof's overhang.
// This run makes the effect visible: Duplex opened, its types added to the Palette, Clear, the palette wall type drawn as a rectangle (no roof), then a
// top-down close-up on one corner BEFORE and AFTER `layer1=<L0+0.05>` on that type. Every label on the picture is a number read off app state here and
// asserted (each wall's thickness, the type's layers); the two crops come from the page itself (the same camera, nothing selected). Read the log.
// usage: OO=<bim-ootb worktree> GL=sw node guide_shot_type_edit.js <out.png>
'use strict';
const path = require('path'), fs = require('fs');
const C = require('./take_common');
const OO = process.env.OO, OUTP = path.resolve(process.argv[2]);
const sharp = require(path.join(process.env.HOME, 'bim-compiler', 'node_modules', 'sharp'));
let pass = 0, fail = 0; const assert = (n, ok, x) => { if (ok) pass++; else fail++; console.log('  ' + (ok ? '✅ ' : '❌ ') + n + (x ? '  ' + x : '')); };

(async () => {
  const S = await C.serve(OO), base = 'http://127.0.0.1:' + S.port, br = await C.launch({});
  const pg = await br.newPage(); await pg.setViewport({ width: C.VW, height: C.VH });
  const slog = []; pg.on('console', m => { const x = m.text(); if (/^§/.test(x)) slog.push(x); });
  const wl = async (re, mark, ms) => { const t0 = Date.now(); while (Date.now() - t0 < (ms || 30000)) { const l = slog.slice(mark).find(x => re.test(x)); if (l) return l; await C.sleep(150); } return null; };
  const settle = async (mark) => { const t0 = Date.now(); while (Date.now() - t0 < 90000) { if (slog.slice(mark).some(l => /^§BONSAI chain ops=/.test(l)) && await pg.evaluate(() => !!(window.Bonsai && window.Bonsai._pending && window.Bonsai._pending.size === 0))) return true; await C.sleep(200); } return false; };
  const blur = () => pg.evaluate(() => document.activeElement && document.activeElement.blur && document.activeElement.blur());
  await pg.goto(base + '/modeller/modeller.html', { waitUntil: 'load', timeout: 120000 }); await pg.waitForFunction('window.__sceneReady===true && !!window.Bonsai', { timeout: 180000 });
  await pg.click('#b-open'); await C.sleep(300); await pg.click('#m-open-panel .mo-row[data-key="Duplex"]');
  await pg.waitForFunction(() => !!window.__dwBuf, { timeout: 120000 }).catch(() => { });
  { const t1 = Date.now(); while (Date.now() - t1 < 120000 && !slog.some(l => /§SLIDE-SEED building=Duplex /.test(l))) await C.sleep(300); } await settle(0);
  await C.installHelpers(pg);
  let m = slog.length; await pg.click('#b-palette'); await wl(/^§PALETTE panel open/, m, 60000);
  m = slog.length; await pg.click('#pal-add'); const al = await wl(/^§PALETTE-ADD /, m, 60000);
  const W = await pg.evaluate(() => { const model = window.__dwName; return window.DesignerPalette.cached().filter(e => e.source && e.source.model === model && e.cls === 'IfcWallType' && e.params && e.params.layers && !e.greyed)
    .map(e => ({ key: e.key, name: e.name, t: e.params.thickness, layers: e.params.layers.map(l => ({ m: l.material || l.name || null, t: l.thickness })), h: e.params.height }))
    .sort((a, b) => ((b.h > 0) - (a.h > 0)) || b.layers.length - a.layers.length || (a.name < b.name ? -1 : 1))[0]; });   // the witness's rule (W-DESIGNER-CHAIN addTypes)
  console.log('§SHOT_ADD ' + (al || '').slice(0, 120) + ' W=' + JSON.stringify(W));
  await pg.click('#b-palette'); await C.sleep(200);
  m = slog.length; await pg.click('#b-clear'); await C.sleep(1500);
  // the palette wall type, a rectangle 0,0 – 8,6 (plan clicks, the witness's way)
  m = slog.length; await pg.click('#b-palette'); await wl(/^§PALETTE panel open/, m, 30000);
  await pg.evaluate(k => document.querySelector('#palette-panel .pal-row[data-key="' + k + '"]').scrollIntoView({ block: 'center' }), W.key); await C.sleep(150);
  m = slog.length; await pg.click('#palette-panel .pal-row[data-key="' + W.key + '"]'); await wl(/§WALL tool on/, m, 30000); await C.sleep(300);
  console.log('§SHOT_WALLTOOL ' + JSON.stringify(await pg.evaluate(() => ({ active: window.DesignerWall.active, tool: window.DesignerWall.tool, type: (document.getElementById('dim-wall-type') || {}).value }))));
  for (let i = 0; i < 6 && (await pg.evaluate(() => window.DesignerWall.mode)) !== 'rect'; i++) { await pg.click('#b-wallmode'); await C.sleep(120); }
  if (!(W.h > 0)) { await pg.click('#dim-wall-h', { clickCount: 3 }); await pg.keyboard.type('3'); await blur(); }
  await pg.evaluate(() => window.__dc.plan(4, 3, 22));
  const click = async (x, y) => { const p = await pg.evaluate((a, b) => window.__dc.px(a, b, 0), x, y); await pg.mouse.move(p[0], p[1]); await C.sleep(50); await pg.mouse.down(); await C.sleep(30); await pg.mouse.up(); await C.sleep(250); };
  const n0 = await pg.evaluate(() => window.__dc.len()); m = slog.length;
  await click(0, 0); await click(8, 6);
  const wline = await wl(/^§WALL commit |^§WALL-REFUSE /, m, 30000); await settle(m);
  await pg.click('#b-wall'); await C.sleep(200);
  const walls = (await pg.evaluate(n => window.__dc.rows(n), n0)).filter(r => r.op_type === 'GEOM_WALL').map(r => r.id);
  const th = () => pg.evaluate(ids => ids.map(f => +window.__dc.thin(f).toFixed(6)), walls);
  // the close-up: straight down on the corner at (8, 0), the wall tops 2.9 m up; nothing selected
  const top = await pg.evaluate(f => window.__dc.box(f)[5], walls[0]);
  const shot = async () => { await pg.keyboard.press('Escape'); await pg.evaluate(() => { try { if (window.Bonsai.select) window.Bonsai.select(null); } catch (e) { } }); await C.sleep(300);
    { const t1 = Date.now(); let last = null, still = 0; while (Date.now() - t1 < 30000 && still < 4) { const p = await pg.evaluate(() => { const c = window.A.camera.position; return [c.x, c.y, c.z, !!window.__flyLive]; }); if (last && !p[3] && Math.hypot(p[0] - last[0], p[1] - last[1], p[2] - last[2]) < 1e-4) still++; else still = 0; last = p; await C.sleep(200); } }   // the select fly-to has ended
    await pg.evaluate(z => window.__dc.plan(7.2, 0.8, z + 3.2), top); await C.sleep(900); await pg.evaluate(z => window.__dc.plan(7.2, 0.8, z + 3.2), top); await C.sleep(400);
    const c = await pg.evaluate(z => window.__dc.px(8, 0, z), top); const box = { x: Math.round(c[0] - 330), y: Math.round(c[1] - 330), width: 520, height: 520 };
    return { png: await pg.screenshot({ clip: box }), c, box }; };
  const screen = () => pg.evaluate(() => ({ stat: ((document.getElementById('stat') || {}).textContent || '').trim(), hist: ((document.getElementById('hist-label') || {}).textContent || '').trim(),
    rows: Array.from(document.querySelectorAll('#bonsai-outliner *')).filter(e => e.children.length === 0 && /^Wall\b/.test((e.parentElement || {}).textContent || '') && /×/.test(e.textContent)).map(e => e.parentElement.textContent.replace(/\s+/g, ' ').trim()).filter((v, i, a) => a.indexOf(v) === i).slice(0, 8) }));
  const t0 = await th(); const A = await shot(); const S0 = await screen();
  const L1 = +(W.layers[0].t + 0.05).toFixed(9), T1 = +(W.t + 0.05).toFixed(9);
  await pg.evaluate(f => window.Bonsai.select(f), walls[1]); await C.sleep(1500);
  m = slog.length; await pg.click('#dim-type', { clickCount: 3 }); await pg.keyboard.press('Backspace'); await pg.keyboard.type('layer1=' + L1); await pg.keyboard.press('Enter');
  const tl = await wl(/^§TYPE-EDIT |^§TYPE-REFUSE /, m, 60000); await settle(m); await blur();
  const S1a = await screen(); const t1 = await th(); const B = await shot(); const S1 = await screen();
  console.log('§SHOT_SCREEN before ' + JSON.stringify(S0));
  console.log('§SHOT_SCREEN after_edit ' + JSON.stringify(S1a));
  console.log('§SHOT_SCREEN after ' + JSON.stringify(S1));
  console.log('§SHOT_WALLS ' + (wline || '').slice(0, 120) + ' walls=' + walls.length + ' top=' + top);
  console.log('§SHOT_TYPE ' + (tl || '(no line)').slice(0, 160) + ' before=' + JSON.stringify(t0) + ' after=' + JSON.stringify(t1) + ' corner_px=' + JSON.stringify(A.c.map(Math.round)) + '/' + JSON.stringify(B.c.map(Math.round)));
  assert('SHOT 4 palette walls, each Σ layers = ' + W.t + ' m before; layer1=' + L1 + ' → all 4 = ' + T1 + ' m (≤1e-5); the same camera both shots', walls.length === 4 && t0.every(v => Math.abs(v - W.t) <= 1e-5) && t1.every(v => Math.abs(v - T1) <= 1e-5) && JSON.stringify(A.box) === JSON.stringify(B.box), JSON.stringify([t0, t1]));
  // the picture: two crops side by side, 1.6×, labels = the asserted numbers
  const k = 1.6, w = Math.round(520 * k), pad = 24, lab = 92, Wd = w * 2 + pad * 3, Hd = w + lab + pad;
  const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;');
  const lay = W.layers.map(l => l.t).join(' + '), lay1 = [L1].concat(W.layers.slice(1).map(l => l.t)).join(' + ');
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${Wd}" height="${Hd}"><rect width="100%" height="100%" fill="#0b0f17"/>
    <text x="${pad}" y="40" font-family="DejaVu Sans" font-size="30" font-weight="bold" fill="#F3EEE8">Before: ${W.t} m</text>
    <text x="${pad}" y="76" font-family="DejaVu Sans" font-size="22" fill="#8a94a6">layers ${esc(lay)}</text>
    <text x="${pad * 2 + w}" y="40" font-family="DejaVu Sans" font-size="30" font-weight="bold" fill="#8fd3ff">After layer1=${L1}: ${T1} m</text>
    <text x="${pad * 2 + w}" y="76" font-family="DejaVu Sans" font-size="22" fill="#8a94a6">layers ${esc(lay1)} · all 4 walls, one row</text></svg>`;
  const a = await sharp(A.png).resize(w, w).toBuffer(), b = await sharp(B.png).resize(w, w).toBuffer();
  await sharp(Buffer.from(svg)).composite([{ input: a, left: pad, top: lab }, { input: b, left: pad * 2 + w, top: lab }]).png().toFile(OUTP);
  console.log('§SHOT_OUT ' + OUTP + ' ' + fs.statSync(OUTP).size + ' bytes  type="' + W.name + '"');
  console.log('§SHOT_RESULT ' + pass + ' PASS / ' + fail + ' FAIL');
  await br.close(); await S.close(); process.exit(fail ? 1 : 0);
})().catch(e => { console.log('§SHOT crash ' + String(e && e.stack || e).slice(0, 800)); process.exit(1); });
