// ⚠ DO NOT REMOVE — Scope: prompts/FILM_CUTTING_ERP_BLOAT.md §G3 (red1 2026-12-10: "From our Server is Dead paper?" · "put in also the large tills POS
// concept to show how we handle data relay"). Headless Chromium, GPU OFF (CPU only; never beside a live bake's VRAM). Read the § log after the run.
//  A) p_tills_raw.webm — docs/RetailScaleStory.html's own animated flow figure (SMIL, loops), moved into a clean 1344x756 page; the benchmark lines
//     appear on the word the voice says them (voice_words.json, card = the cue whose media is p_tills.mp4). Every number = build/erp/poc_pos_wan_scale.log.
//  B) paper_banner.png + paper_arch.png — the live paper "The Server Is Dead": its title banner and its legacy-vs-ours architecture panel.
// usage: NODE_PATH=~/bim-ootb/tests/node_modules node capture_paper.js <repo root> <workdir>
const { chromium } = require('playwright');
const fs = require('fs'), path = require('path'), os = require('os');
const ROOT = process.argv[2], WORK = process.argv[3], A = path.join(os.homedir(), 'Videos/film_assets/cutting_bloat');
const VLEAD = 0.35, VTAIL = 0.75;   // = train.py
const CUES = JSON.parse(fs.readFileSync(path.join(__dirname, 'cues_v1.json'))).cards;
const K = CUES.findIndex(c => (c.media.path || '').endsWith('p_tills.mp4'));
const VI = JSON.parse(fs.readFileSync(path.join(WORK, 'voice_index.json')))[K];
const VW = JSON.parse(fs.readFileSync(path.join(WORK, 'voice_words.json')))[K];
const norm = w => w.toLowerCase().replace(/[^a-z0-9]/g, '');
function at(turn, word) {
  const h = VW.find(([t, j, w]) => j === turn && norm(w) === norm(word));
  if (h) { const t = VLEAD + h[0]; console.log(`§DIAG_SYNC card=${K} turn=${turn} "${word}" heard t=${t.toFixed(2)}s`); return t; }
  const tu = VI.turns[turn], k = Math.max(0, tu.text.toLowerCase().indexOf(word.toLowerCase()));
  const t = VLEAD + tu.start + (tu.end - tu.start) * k / tu.text.length; console.log(`§DIAG_SYNC card=${K} turn=${turn} "${word}" ESTIMATED t=${t.toFixed(2)}s`); return t;
}
// W-POS-WAN-SCALE log lines these come from: scalability table N=10000 (2N-ops 20000, accept 4597 ops/s); B3 reAccepted=0; PASS "to the cent";
// G1 docs=90000 partition-collisions=0 vs a global counter colliding 89991x.
const LINES = [
  [at(1, 'two'), '2 small messages a day per till: morning stock in · night close', '#ffcc80'],
  [at(2, 'tills'), '10,000 tills · 20,000 messages · ~4,600 accepted per second', '#e7edf3'],
  [at(2, 'twice'), 're-sent reports accepted: 0 — nothing counted twice', '#e7edf3'],
  [at(2, 'books'), 'head-office books rebuilt to the cent', '#9fd17a'],
  [at(3, 'numbers'), 'numbering per till: 0 collisions in 90,000 documents (a global counter: 89,991)', '#e7edf3'],
];
const SPAN = VLEAD + VI.dur + VTAIL;
(async () => {
  const b = await chromium.launch({ args: ['--disable-gpu', '--use-gl=swiftshader'] });
  // A) the tills flow
  const ctx = await b.newContext({ viewport: { width: 1344, height: 756 }, recordVideo: { dir: WORK, size: { width: 1344, height: 756 } } });
  const p = await ctx.newPage(); const t0 = Date.now();
  await p.goto('file://' + path.join(ROOT, 'docs/RetailScaleStory.html'), { waitUntil: 'load' });
  const ok = await p.evaluate(({ LINES }) => {
    const stage = document.querySelector('.flowsvg') && document.querySelector('.flowsvg').closest('.stage'); if (!stage) return false;
    const box = document.createElement('div');
    box.style.cssText = 'position:fixed;inset:0;background:#0b0f17;z-index:99;display:flex;flex-direction:column;align-items:center;padding:24px 30px;gap:10px;font-family:system-ui,sans-serif';
    document.body.appendChild(box); box.appendChild(stage); stage.classList.add('in');
    stage.style.cssText += ';width:100%;max-width:1284px;margin:0';
    const ul = document.createElement('div'); ul.style.cssText = 'width:1230px;display:flex;flex-direction:column;gap:7px;margin-top:6px'; box.appendChild(ul);
    for (const [t, s, col] of LINES) { const d = document.createElement('div'); d.textContent = s;
      d.style.cssText = `font:800 25px system-ui,sans-serif;color:${col};opacity:0;transition:opacity .45s`; d.dataset.t = t; ul.appendChild(d); }
    const f = document.createElement('div'); f.textContent = 'synthetic benchmark W-POS-WAN-SCALE · log of 16 Jun 2026 · figure from our Retail at Scale one-pager';
    f.style.cssText = 'position:absolute;bottom:12px;font:600 15px system-ui,sans-serif;color:#7e8b98'; box.appendChild(f);
    window.__go = () => ul.childNodes.forEach(d => setTimeout(() => d.style.opacity = 1, +d.dataset.t * 1000));
    return true;
  }, { LINES });
  await p.waitForTimeout(800);   // fonts + first SMIL frame
  const ready = (Date.now() - t0) / 1000; await p.evaluate(() => window.__go());
  const geo = await p.evaluate(() => { const r = document.querySelector('.stage').getBoundingClientRect(); const u = document.querySelector('.stage').nextSibling.getBoundingClientRect();
    return { stage_bottom: Math.round(r.bottom), lines_bottom: Math.round(u.bottom) }; });
  await p.waitForTimeout(SPAN * 1000 + 500);
  const vpath = await p.video().path(); await ctx.close();
  fs.renameSync(vpath, path.join(WORK, 'p_tills_raw.webm'));
  console.log(`§CAP_TILLS card=${K} isolated=${ok} ready_at=${ready.toFixed(2)}s span=${SPAN.toFixed(2)}s stage_bottom=${geo.stage_bottom} lines_bottom=${geo.lines_bottom} (frame 756)`);
  // B) the live paper
  const c2 = await b.newContext({ viewport: { width: 1280, height: 900 }, deviceScaleFactor: 2, colorScheme: 'dark' }); const q = await c2.newPage();
  await q.goto('https://red1oon.github.io/BIMCompiler/MigrateComparisonPaper/', { waitUntil: 'networkidle' });
  const ban = q.locator('xpath=//span[normalize-space()="The Server Is Dead"]/ancestor::div[1]').first();
  await ban.screenshot({ path: path.join(A, 'paper_banner.png') });
  const arch = q.locator('.arch').first(); await arch.scrollIntoViewIfNeeded(); await q.waitForTimeout(600);
  await arch.screenshot({ path: path.join(A, 'paper_arch.png') });
  for (const n of ['paper_banner.png', 'paper_arch.png']) console.log(`§CAP_PAPER ${n} bytes=${fs.statSync(path.join(A, n)).size}`);
  await b.close();
  fs.writeFileSync(path.join(WORK, 'tills_ready.txt'), ready.toFixed(3));
})().catch(e => { console.log('§CAP FAIL ' + e.message); process.exit(1); });
