#!/usr/bin/env node
// ⚠ DO NOT REMOVE — Scope: the pictures of docs/ModellerGuide.md "Sheets — views at a scale on one ISO sheet, as DXF and PDF" (bim-ootb prompts/SPEC_SHEETS.md).
// Pictures are TEACHING material, never evidence: the claims are proved by W-SHEET-GRADE (scale, weights, text, title block, regenerate: numbers read back from
// the files), W-E2E-SHEET (the page) and W-ROUNDTRIP-CLOSED. Each picture is a frame of the REAL Modeller page in software GL, driven through its own Export
// menu, selects and buttons; the sheet picture is the PDF the page downloaded, rendered by poppler. READ the run log after every run: one §GUIDE_SHOT line per
// picture carries the § line it was taken after; a picture whose step logged an error is not usable.
// usage: BIMOOTB=<bim-ootb checkout with SPEC_SHEETS items 1-5> node scripts/guide/modeller_sheets_shots.js <out dir> > shots.log 2>&1
'use strict';
const fs = require('fs'), path = require('path'), cp = require('child_process');
const ROOT = process.env.BIMOOTB, OUT = path.resolve(process.argv[2] || '.');
if (!ROOT || !fs.existsSync(path.join(ROOT, 'modeller/sheet_compose.js'))) { console.log('§GUIDE_SHOT FAIL set BIMOOTB to a bim-ootb checkout with modeller/sheet_compose.js'); process.exit(2); }
const { runE2E } = require(path.join(ROOT, 'modeller/tests/e2e_harness.js'));
fs.mkdirSync(OUT, { recursive: true });
runE2E('GUIDE-SHEETS', async (t) => {
  const pg = t.pg, sleep = t.sleep;
  const shot = async (name, line, clip) => { await sleep(600); await pg.screenshot(Object.assign({ path: path.join(OUT, name + '.png') }, clip ? { clip } : {})); console.log('§GUIDE_SHOT ' + name + ' after: ' + String(line || '-').slice(0, 200)); };
  const panelBox = () => pg.evaluate(() => { const r = document.getElementById('m-dxfexp-panel').getBoundingClientRect(); return { x: Math.max(0, r.left - 4), y: Math.max(0, r.top - 4), width: r.width + 8, height: Math.min(r.height + 8, window.innerHeight - r.top) }; });
  await t.open(null, { rowText: 'Duplex · ARC' }); await sleep(3000);
  await pg.evaluate(() => { try { localStorage.removeItem('m-sheet:DUPLEX'); } catch (e) { } window.__dl = null; const o = URL.createObjectURL.bind(URL); URL.createObjectURL = (b) => { window.__dl = b; return o(b); }; });
  await pg.click('#b-export'); await sleep(300); await pg.click('#m-export-panel .me-row[data-key="dxf"]');
  await pg.waitForFunction(() => { const p = document.getElementById('m-dxfexp-panel'); return p && /Drawable|Not drawable|Could not/.test(p.textContent); }, { timeout: 180000 });
  for (const id of ['FLOOR_LEVEL_1', 'FLOOR_LEVEL_2']) await pg.select(`#dxfexp-sheet select[data-ss="${id}"]`, '50');
  for (const id of ['FRONT', 'SECTION']) { await pg.click(`#dxfexp-sheet input[data-sv="${id}"]`); await pg.select(`#dxfexp-sheet select[data-ss="${id}"]`, '100'); }
  const m0 = t.slog.length; await pg.click('#dxfexp-compose');
  await pg.waitForFunction(() => !!document.querySelector('#dxfexp-sheet [data-rx]'), { timeout: 60000 });
  const l0 = t.slog.slice(m0).find(l => /^§SHEET paper=/.test(l));
  await pg.evaluate(() => { const s = document.getElementById('dxfexp-sheet'); s.scrollIntoView(); });
  await shot('sheet-panel', l0, await panelBox());
  const ttl = await pg.evaluate(() => { const e = document.querySelector('#dxfexp-sheet [data-tb]'); if (e) e.scrollIntoView(); return !!e; });
  if (ttl) await shot('sheet-titleblock', t.slog.slice(m0).find(l => /^§SHEET_TB_SUMMARY/.test(l)), await panelBox());
  const m1 = t.slog.length; await pg.click('#dxfexp-sheetpdf');
  { const t1 = Date.now(); while (Date.now() - t1 < 60000 && !t.slog.slice(m1).some(l => /§SHEET downloaded .*\.pdf/.test(l))) await sleep(300); }
  const l1 = t.slog.slice(m1).find(l => /^§SHEET_PDF bytes=/.test(l));
  const b64 = await pg.evaluate(async () => { if (!window.__dl) return null; const u = new Uint8Array(await window.__dl.arrayBuffer()); let s = ''; for (let i = 0; i < u.length; i += 8192) s += String.fromCharCode.apply(null, u.subarray(i, i + 8192)); return btoa(s); });
  if (!b64) { console.log('§GUIDE_SHOT FAIL no PDF downloaded'); return; }
  const pdf = path.join(OUT, 'sheet.pdf'); fs.writeFileSync(pdf, Buffer.from(b64, 'base64'));
  cp.execFileSync('pdftoppm', ['-r', '60', '-png', '-singlefile', pdf, path.join(OUT, 'sheet-pdf')]); fs.unlinkSync(pdf);
  console.log('§GUIDE_SHOT sheet-pdf after: ' + String(l1 || '-').slice(0, 200));
}, { protocolTimeout: 1200000, width: 1500, height: 1000 });
