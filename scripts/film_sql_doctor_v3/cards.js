// ⚠ DO NOT REMOVE — film 8 "The Doctor on Call" (prompts/FILM_IMMERSIVE_SOFTWARE.md FILM 8 SCRIPT; v1's house-style cards, LAST CARD, LAYOUT, RULE): the plain CARDS as 1920x1080 stills (headless Chrome, CPU, --disable-gpu).
//   cover (silent) · limits (voiced: the bottom 170 px stay EMPTY for the captions) · close = the LAST CARD (prior art, credentials, measured cost, voice credit, licence + contact, guide link; silent).
//   v2's CSS, measuring and band checks are reused; every figure is read from the shoot (out/page.json) and the witness run (out/witness.log), every prior-art row from priorart.json (guard check P);
//   the contact and the guide link are READ from v2's cards.js (one source, never retyped). Each highlight target is MEASURED into out/cards/plan.json. Prints §CARD lines. READ THE LOG.
'use strict';
const fs = require('fs'), path = require('path'), os = require('os'), cp = require('child_process');
const puppeteer = require(process.env.PUPPETEER_PATH || path.join(os.homedir(), 'bim-compiler', 'node_modules', 'puppeteer'));
const OUT = path.join(__dirname, 'out'), out = path.resolve(process.argv[2] || 'out/cards'); fs.mkdirSync(out, { recursive: true });
const N = require('./narr.js'), PA = JSON.parse(fs.readFileSync(path.join(__dirname, 'priorart.json'), 'utf8')), P = JSON.parse(fs.readFileSync(path.join(OUT, 'page.json'), 'utf8'));
const TEST = (fs.readFileSync(path.join(OUT, 'witness.log'), 'utf8').split('\n').find((l) => /§CHK VERDICT/.test(l)) || '').trim();
const V2 = fs.readFileSync(path.join(__dirname, '..', 'film_sql_doctor_v2', 'cards.js'), 'utf8'), V2C = (k) => { const m = new RegExp(k + " = '([^']+)'").exec(V2); if (!m) throw new Error('v2 cards.js has no ' + k); return m[1]; };
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const BG = '#0b0f17', CORAL = '#FF6B78', OFF = '#F3EEE8', GREY = '#94a3b8', CONTACT = V2C('CONTACT'), GUIDE = V2C('GUIDE'), BAND = 170;
const CSS = `*{box-sizing:border-box;margin:0;padding:0} body{width:1920px;height:1080px;background:${BG};color:${OFF};font-family:'DejaVu Sans',sans-serif;overflow:hidden;position:relative}
.ch{text-align:center;margin-top:300px} .k{font-size:34px;color:${CORAL};letter-spacing:6px} .t1{font-size:112px;font-weight:700;margin-top:26px;line-height:1.08} .t2{color:${CORAL}} .s{font-size:40px;color:#cbd5e1;margin-top:38px}
.top{position:absolute;left:0;right:0;top:100px;text-align:center} .kk{font-size:30px;color:${CORAL};letter-spacing:6px} .h{font-size:64px;font-weight:700;margin-top:14px}
.row3{position:absolute;left:120px;right:120px;top:330px;display:flex;align-items:center;justify-content:space-between} .box{width:520px;height:250px;border:3px solid #334155;border-radius:18px;background:#10161f;display:flex;flex-direction:column;align-items:center;justify-content:center;font-size:44px;text-align:center;padding:20px} .box small{font-size:26px;color:${GREY};margin-top:14px} .arr{font-size:70px;color:${CORAL}}
.foot{position:absolute;left:0;right:0;top:700px;text-align:center;font-size:44px;color:#cbd5e1} .foot b{color:${OFF}}
.fig{position:absolute;top:300px;width:760px;text-align:center} .fig .n{font-size:190px;font-weight:700;color:${OFF};line-height:1} .fig .d{font-size:36px;color:#cbd5e1;margin-top:20px;line-height:1.3}
.wit{position:absolute;left:0;right:0;top:760px;text-align:center;font:26px 'DejaVu Sans Mono',monospace;color:${GREY};line-height:1.7}
.five{position:absolute;left:260px;right:260px;top:250px} .five div{font-size:46px;padding:14px 22px;margin:10px 0;border:3px solid transparent;border-radius:12px} .five b{color:${CORAL};margin-right:22px} .five span{float:right;font-size:30px;color:${GREY}}
.nb{position:absolute;left:0;right:0;top:230px;text-align:center;font-size:44px;font-weight:700;letter-spacing:8px;color:${CORAL}} .road{position:absolute;left:300px;right:300px;top:340px} .road div{font-size:50px;padding:18px 24px;margin:16px 0;border:3px solid transparent;border-radius:12px}
.inv{position:absolute;left:0;right:0;top:340px;text-align:center} .inv div{font-size:78px;font-weight:700;margin:22px 0;display:inline-block;border:3px solid transparent;border-radius:14px;padding:6px 30px} .inv p{margin-top:56px;font:40px 'DejaVu Sans Mono',monospace;color:#cbd5e1}
.last{position:absolute;left:60px;right:60px;top:34px;bottom:30px;display:flex;gap:46px} .col{flex:1;min-width:0} .col h2{font-size:21px;letter-spacing:3px;color:${CORAL};text-transform:uppercase;margin:12px 0 8px} .pa{font-size:18px;line-height:1.28;padding:5px 0;border-top:1px solid #243041} .pa b{color:${OFF}} .pa i{color:${GREY};font-style:normal}
.cr{font-size:19px;line-height:1.36;color:#cbd5e1} .cr code{font:17px 'DejaVu Sans Mono',monospace;color:#bfe0c9} .lic{font-size:19px;line-height:1.4;color:#cbd5e1;margin-top:6px} .lic b{color:${OFF}}`;
const page = (inner) => `<!doctype html><html><head><meta charset="utf-8"><style>${CSS}</style></head><body>${inner}</body></html>`;
const PR = [[3701, 'the twin logger'], [3718, 'About > Errors, as legacy'], [3723, 'Checkup + Inspect; the refusal as legacy shows it']];
const kl = ((P.checkupTags || []).find((t) => /§DOCTOR-KERNEL-LOG/.test(t)) || '').replace(/^§/, ''), il = String(P.inspect || '').replace(/^§/, '');
const cards = {
  cover: { voiced: false, html: page(`<div class="ch"><div class="k">CH 0  ·  THE DOCTOR ON CALL</div><div class="t1">Why was my save<br><span class="t2">refused?</span></div><div class="s">the SQL Doctor's checkup, and the SQL lens</div></div>`) },
  limits: { voiced: true, html: page(`<div class="nb">WHAT IT NEEDS</div><div class="road"><div data-t="card_limits_lines:0">Inspect needs the lens on when the save runs</div><div data-t="card_limits_lines:1">The lens is a developer tool, off for users</div><div data-t="card_limits_lines:2">The doctor never changes the books</div></div>`) },
  close: { voiced: false, html: page(`<div class="last"><div class="col"><h2>What this learned from</h2>${PA.items.map((i) => '<div class="pa"><b>' + esc(i.name) + '</b> <i>' + esc(i.where.file.split('/').pop() + ':' + i.where.line) + '</i><br>&ldquo;' + esc(i.where.text) + '&rdquo;<br>' + esc(i.does) + ' &rarr; ' + esc(i.took) + '</div>').join('')}</div>
    <div class="col"><h2>Credentials</h2><div class="cr">${PR.map((p) => '#' + p[0] + ' ' + esc(p[1])).join(' &nbsp;·&nbsp; ')}<br><br>the journey's test, run in the film's tree: <code>${esc(TEST.replace(/^§/, ''))}</code><br>the refusal is REAL missing data in the GardenWorld seed: nothing was planted</div>
    <h2>Measured in this film</h2><div class="cr"><code>${esc(kl.slice(0, 150))}</code><br><code>${esc(il.slice(0, 190))}</code></div>
    <h2>Credits</h2><div class="cr">Voice: AI-generated (Kokoro, local).</div>
    <h2>Licence</h2><div class="lic"><b>MIT</b> · source: github.com/red1oon/bim-ootb · contact: <b>${CONTACT}</b></div>
    <h2>Guide</h2><div class="cr"><code>${esc(GUIDE.replace(/^https?:\/\//, ''))}</code></div></div></div>`) }
};
(async () => {
  const br = await puppeteer.launch({ headless: 'new', args: ['--no-sandbox', '--disable-gpu'] }), pg = await br.newPage(); await pg.setViewport({ width: 1920, height: 1080, deviceScaleFactor: 1 });
  const plan = { targets: {}, cards: {} }; let bad = 0;
  for (const id of Object.keys(cards)) {
    await pg.setContent(cards[id].html, { waitUntil: 'load' }); const png = path.join(out, id + '.png'); await pg.screenshot({ path: png });
    const m = await pg.evaluate(() => { const t = {}; document.querySelectorAll('[data-t]').forEach((e) => { const r = e.getBoundingClientRect(), k = e.getAttribute('data-t'); t[k] = { x: Math.round(r.left), y: Math.round(r.top), w: Math.round(r.width), h: Math.round(r.height) }; });
      let over = 0; document.querySelectorAll('body *').forEach((e) => { const r = e.getBoundingClientRect(); if (r.width && (r.right > 1920.5 || r.bottom > 1080.5 || r.left < -0.5 || r.top < -0.5)) over++; if (e.scrollWidth > e.clientWidth + 1 && getComputedStyle(e).overflow !== 'visible') over++; });
      const lowest = Math.max(0, ...[].map.call(document.querySelectorAll('body *'), (e) => (e.children.length ? 0 : e.getBoundingClientRect().bottom))); return { t, over, lowest: Math.round(lowest) }; });
    let band = null; if (cards[id].voiced) { band = +cp.spawnSync('convert', [png, '-crop', '1920x' + BAND + '+0+' + (1080 - BAND), '-colorspace', 'Gray', '-format', '%[fx:mean]', 'info:'], { encoding: 'utf8' }).stdout; }
    plan.cards[id] = { overflow: m.over, lowest: m.lowest, bandMean: band }; Object.keys(m.t).forEach((k) => { plan.targets[k] = Object.assign({ card: id }, m.t[k]); });
    const ok = m.over === 0 && (!cards[id].voiced || m.lowest <= 1080 - BAND); if (!ok) bad++;
    console.log('§CARD id=' + id + ' voiced=' + cards[id].voiced + ' targets=' + Object.keys(m.t).length + ' overflow=' + m.over + ' lowest=' + m.lowest + (cards[id].voiced ? ' caption_band_top=' + (1080 - BAND) + ' band_mean=' + band : '') + ' verdict=' + (ok ? 'PASS' : 'FAIL'));
  }
  // the blank background, rendered the same way, is the caption band's expected mean
  await pg.setContent(page(''), { waitUntil: 'load' }); const bpng = path.join(out, '_blank.png'); await pg.screenshot({ path: bpng });
  plan.blankMean = +cp.spawnSync('convert', [bpng, '-crop', '1920x' + BAND + '+0+' + (1080 - BAND), '-colorspace', 'Gray', '-format', '%[fx:mean]', 'info:'], { encoding: 'utf8' }).stdout;
  Object.keys(plan.cards).forEach((id) => { const c = plan.cards[id]; if (c.bandMean != null) { c.bandEmpty = Math.abs(c.bandMean - plan.blankMean) < 1e-6; if (!c.bandEmpty) bad++; console.log('§CARD_BAND id=' + id + ' mean=' + c.bandMean + ' blank=' + plan.blankMean + ' empty=' + c.bandEmpty); } });
  fs.writeFileSync(path.join(out, 'plan.json'), JSON.stringify(plan, null, 1)); await br.close();
  console.log('§CARDS_DONE cards=' + Object.keys(cards).length + ' targets=' + Object.keys(plan.targets).length + ' bad=' + bad + ' contact=' + CONTACT); process.exit(bad ? 1 : 0);
})().catch((e) => { console.log('§CARDS_CRASH ' + (e && e.stack || e)); process.exit(1); });
