// ⚠ DO NOT REMOVE — JASAD tutorial series (prompts/FILM_IMMERSIVE_SOFTWARE.md "# JASAD TUTORIAL SERIES"; the render half of scripts/film_touch_panel/cards.js): the stills (1920x1080 PNG, headless Chrome on the CPU, --disable-gpu)
// of episode EP. The episode file builds its cards from the kit (kit.js) and its facts; cover, trial and the last card default to the series' own. Writes out/epNN/cards/plan.json; prints §CARD / §CARDS_DONE. READ THE LOG.
'use strict';
const fs = require('fs'), path = require('path'), os = require('os');
const puppeteer = require(process.env.PUPPETEER_PATH || path.join(os.homedir(), 'bim-compiler', 'node_modules', 'puppeteer'));
const Cm = require('./common.js'), K = require('./kit.js'), ep = Cm.ep, NR = require('./narr.js'), out = path.resolve(process.argv[2] || path.join(Cm.OUT, 'cards')); fs.mkdirSync(out, { recursive: true });
const F = Cm.readJson('facts.json'), S = Cm.readJson('shared.json', Cm.SHARED), cards = ep.cards(K, F, S);
if (!cards.cover) cards.cover = K.cover(ep.meta.n, ep.meta.question, ep.meta.coverTitle(K), ep.meta.coverSub);
if (!cards.trial) cards.trial = K.trial();
if (!cards.close) cards.close = K.closeCard(S, F, Object.assign({ guideUrl: F.guide.url }, ep.last ? ep.last(F, S) : {}));
(async () => {
  const br = await puppeteer.launch({ headless: true, args: ['--no-sandbox', '--disable-gpu', '--allow-file-access-from-files', '--window-size=1920,1080'] }), pg = await br.newPage(); await pg.setViewport({ width: 1920, height: 1080 });
  const planOut = {}, made = {}; let n = 0, tall = 0, keys = 0, rets = 0, lineCards = 0, lineTotal = 0;
  for (const id of NR.beats.map(b => b.id)) { if (!cards[id]) throw new Error('no cards for beat ' + id); planOut[id] = []; let worst = 0;
    for (const c of cards[id]) { let name = made[c.html];
      if (!name) { name = id + '_' + String(n).padStart(4, '0') + '.png'; await pg.setContent(c.html, { waitUntil: 'load' });
        const m = await pg.evaluate(() => { const imgs = [...document.images]; const t = document.querySelector('.term'); let over = 0; if (t) over = Math.max(over, t.scrollHeight - t.clientHeight);
          document.querySelectorAll('.lc, .ch').forEach(e => { const r = e.getBoundingClientRect(); over = Math.max(over, r.bottom - 1080, e.scrollWidth - e.clientWidth); });
          document.querySelectorAll('.low').forEach(e => { const lim = e.getBoundingClientRect().bottom; e.querySelectorAll('.bx,.ot,.note,.wire').forEach(k => { const r = k.getBoundingClientRect(); over = Math.max(over, r.bottom - lim); }); });
          return { loaded: imgs.every(i => i.complete && i.naturalWidth > 0), over, lines: document.body.getAttribute('data-lines') }; });
        if (m.lines != null) { lineCards++; lineTotal += +m.lines; }
        if (!m.loaded) throw new Error('a picture of ' + id + ' did not load'); worst = Math.max(worst, m.over); await pg.screenshot({ path: path.join(out, name) }); made[c.html] = name; n++; }
      const e = { file: name }; if (c.frames != null) e.frames = c.frames; if (c.key) { e.key = c.key; c.key === 'k' ? keys++ : rets++; } planOut[id].push(e); }
    if (worst > 0) tall++; console.log('§CARD beat=' + id + ' entries=' + cards[id].length + ' overflow_px=' + Math.max(0, Math.round(worst)) + (worst > 0 ? ' TOO-TALL' : '')); }
  await br.close(); fs.writeFileSync(path.join(out, 'plan.json'), JSON.stringify(planOut, null, 1));
  const bc = ep.boxcheck ? ep.boxcheck(K, F) : { ok: true, line: '' }; if (bc.line) console.log(bc.line);
  console.log('§CARDS_DONE ep=' + Cm.EPN + ' beats=' + Object.keys(planOut).length + ' stills=' + n + ' too_tall=' + tall + ' key_cues=' + keys + ' return_cues=' + rets + ' chars_per_line=' + K.CPL + ' rows_n=' + K.N.ROWS + ' rows_c=' + K.C.ROWS + ' font_px=' + K.FS + ' (one font for the whole film) lines_drawn_in_panels=' + lineTotal + ' boxcheck=' + (bc.ok ? 'OK' : 'FAIL'));
  if (!bc.ok || tall) process.exit(1);
})().catch(e => { console.error('§CARDS_FAIL ' + (e && e.stack || e)); process.exit(1); });
