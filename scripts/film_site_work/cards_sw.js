// ⚠ DO NOT REMOVE — FILM "Site work" cards: scene 0 (the owner's graphic: HQ control tower in the middle, small phones around it joined by thin lines, drawn in code, house two-colour cover type) + its
// ZOOM into the tower that ends on the office screen, and scene 8 (the last card, slots). READ <out>/cards.log after every run; exit code is not evidence.
// Issues it proves or disproves: O no overflow (the cover's blocks do not overlap, stay inside the side margins and the top/bottom band; the last card's columns stay above the credit line);
//   Z the zoom's LAST frame equals the office screen picture pixel for pixel (mean abs diff measured), its FIRST frame is the cover; S the zoom moves (consecutive frames differ);
//   L the last card carries only rows whose slot is filled from a log; with --final an empty slot (pending PR, guide link) REFUSES the build (exit 3), never prints a guess.
// Run: node cards_sw.js <out dir> <office screen png 1920x1080> [--last-only] [--final]
'use strict';
const C = require('./common.js'), SRC = require('./sources_sw.js'), { chromium } = require(C.NM + 'playwright');
const OUT = C.path.resolve(process.argv[2] || '.'), SCREEN = C.path.resolve(process.argv[3] || ''), FINAL = process.argv.includes('--final'), LASTONLY = process.argv.includes('--last-only');
C.fs.mkdirSync(OUT, { recursive: true }); const ZD = C.path.join(OUT, 'zoom'); C.fs.mkdirSync(ZD, { recursive: true });
const LOG = []; const say = s => { LOG.push(s); console.log(s); }; const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;');
const FPS = 30, ZOOM_S = 2.4, ZF = Math.round(ZOOM_S * FPS);
const CSS = `*{box-sizing:border-box;margin:0;padding:0} body{width:1920px;height:1080px;background:#0b0f17;color:#F3EEE8;font-family:'DejaVu Sans',sans-serif;overflow:hidden;position:relative}
.k{font-size:34px;color:#FF6B78;letter-spacing:6px;white-space:pre} .t1{font-size:84px;font-weight:700;margin-top:16px;line-height:1.15}
.ch{position:absolute;left:160px;width:1600px;top:0;height:1080px;display:flex;flex-direction:column;justify-content:center;align-items:center;text-align:center} .ch svg{margin-top:30px;display:block}
.lc{padding:96px 56px 0} .lc h1{font-size:38px} .lc h1 span{color:#FF6B78} .cols{display:grid;grid-template-columns:580px 580px 560px;gap:34px;margin-top:20px}
.col h2{font-size:20px;color:#94a3b8;letter-spacing:2px;text-transform:uppercase;margin-bottom:8px} .r{font-size:19px;line-height:1.27;padding:5px 0;border-top:1px solid #334155;overflow-wrap:anywhere} .r b{color:#7dd3fc} .r i{color:#fbbf24;font-style:normal}
.cr{position:absolute;left:56px;bottom:190px;font-size:17px;color:#94a3b8;width:1800px;line-height:1.4}`;
const page = inner => `<!doctype html><html><head><meta charset="utf-8"><style>${CSS}</style></head><body>${inner}</body></html>`;
// ---- the graphic (viewBox 1500 x 520): the tower at x=750; the screen is 120 x 67.5 (16:9) so the zoom ends on a full frame ----
const SCR = { x: 690, y: 150, w: 120, h: 67.5 };
function graphic(imgHref) {
  const cx = 750, cy = SCR.y + SCR.h / 2, phones = [];
  const ring = [[-560, -150], [-440, 60], [-600, 250], [-300, 330], [-250, -170], [250, -170], [300, 330], [600, 250], [440, 60], [560, -150]];
  ring.forEach((p, i) => phones.push({ x: cx + p[0], y: 230 + p[1] * 0.9 + 60, i }));
  const lines = phones.map(p => `<line x1="${cx}" y1="${cy}" x2="${p.x}" y2="${p.y}" stroke="#475569" stroke-width="2"/>`).join('');
  const ph = phones.map(p => { const x = p.x - 22, y = p.y - 38; return `<g><rect x="${x}" y="${y}" width="44" height="76" rx="8" fill="#1e293b" stroke="#64748b" stroke-width="2.5"/><rect x="${x + 5}" y="${y + 9}" width="34" height="56" rx="3" fill="#0f172a"/>` +
    `<rect x="${x + 10}" y="${y + 16}" width="6" height="6" rx="1" fill="#FF6B78"/><line x1="${x + 20}" y1="${y + 19}" x2="${x + 34}" y2="${y + 19}" stroke="#7dd3fc" stroke-width="2.5"/>` +
    `<rect x="${x + 10}" y="${y + 30}" width="6" height="6" rx="1" fill="none" stroke="#94a3b8" stroke-width="1.5"/><line x1="${x + 20}" y1="${y + 33}" x2="${x + 34}" y2="${y + 33}" stroke="#7dd3fc" stroke-width="2.5"/>` +
    `<rect x="${x + 10}" y="${y + 44}" width="6" height="6" rx="1" fill="none" stroke="#94a3b8" stroke-width="1.5"/><line x1="${x + 20}" y1="${y + 47}" x2="${x + 34}" y2="${y + 47}" stroke="#7dd3fc" stroke-width="2.5"/></g>`; }).join('');
  const tower = `<g><polygon points="735,470 765,470 770,250 730,250" fill="#334155" stroke="#64748b" stroke-width="2"/><rect x="705" y="478" width="90" height="30" rx="4" fill="#1e293b" stroke="#64748b" stroke-width="2"/>` +
    `<text x="750" y="500" text-anchor="middle" font-family="DejaVu Sans" font-weight="700" font-size="20" fill="#94a3b8" letter-spacing="3">HQ</text>` +
    `<polygon points="650,250 850,250 835,225 665,225" fill="#475569" stroke="#64748b" stroke-width="2"/><rect x="665" y="124" width="170" height="101" fill="#1e3a4f" stroke="#7dd3fc" stroke-width="2.5"/>` +
    `<rect x="645" y="108" width="210" height="16" rx="3" fill="#475569" stroke="#64748b" stroke-width="2"/><line x1="750" y1="108" x2="750" y2="64" stroke="#94a3b8" stroke-width="3"/><circle cx="750" cy="58" r="7" fill="#FF6B78"/>` +
    `<rect x="${SCR.x - 6}" y="${SCR.y - 6}" width="${SCR.w + 12}" height="${SCR.h + 12}" fill="#0b0f17" stroke="#94a3b8" stroke-width="2"/><image href="${imgHref}" x="${SCR.x}" y="${SCR.y}" width="${SCR.w}" height="${SCR.h}" preserveAspectRatio="none"/></g>`;
  return `<svg id="g" width="1500" height="520" viewBox="0 0 1500 520" xmlns="http://www.w3.org/2000/svg">${lines}${ph}${tower}</svg>`; }
const coverHtml = href => page(`<div class="ch" id="ch"><div class="k">${esc(SRC.COVER.kicker)}</div><div class="t1">${esc(SRC.COVER.title)}</div>${graphic(href)}</div>`);
(async () => {
  if (!(await C.waitFree(say))) { say('§CARDS_FAIL another browser run never ended'); process.exit(2); }
  const br = await chromium.launch({ args: ['--disable-gpu'] }), pg = await br.newPage({ viewport: { width: 1920, height: 1080 } }); let bad = 0;
  if (!LASTONLY) {
    if (!C.fs.existsSync(SCREEN)) { say('§CARDS_FAIL office screen picture missing: ' + SCREEN); process.exit(1); }
    const href = 'file://' + SCREEN; C.fs.writeFileSync(C.path.join(OUT, 'cover.html'), coverHtml(href));
    await pg.goto('file://' + C.path.join(OUT, 'cover.html'), { waitUntil: 'load' }); await pg.waitForTimeout(500);
    const m = await pg.evaluate(() => { const R = e => e.getBoundingClientRect(), ch = document.getElementById('ch'), kids = Array.from(ch.children).map(R); let ov = 0; for (let i = 1; i < kids.length; i++) ov = Math.max(ov, kids[i - 1].bottom - kids[i].top);
      const sideL = Math.min(...kids.map(r => r.left)), sideR = Math.max(...kids.map(r => r.right)), wT = Array.from(ch.querySelectorAll('.t1, .k')).reduce((w, e) => Math.max(w, e.scrollWidth - e.clientWidth), 0);
      const top = Math.min(...kids.map(r => r.top)), bot = Math.max(...kids.map(r => r.bottom)); const over = Math.max(ov, 120 - sideL, sideR - 1800, wT, bot - 1040, 40 - top);
      const bg = getComputedStyle(document.body).backgroundColor, kc = getComputedStyle(document.querySelector('.k')).color, ls = getComputedStyle(document.querySelector('.k')).letterSpacing, tc = getComputedStyle(document.querySelector('.t1')).color;
      const sr = R(document.querySelector('#g image')); return { over, lines: kids.length, sideL, sideR, top, bot, bg, kc, ls, tc, scr: [sr.left, sr.top, sr.width, sr.height], img: document.querySelector('#g image').getBoundingClientRect().width }; });
    say('§CARD kind=cover kicker="' + SRC.COVER.kicker + '" title="' + SRC.COVER.title + '" background=' + m.bg + ' kicker_colour=' + m.kc + ' letter_spacing=' + m.ls + ' title_colour=' + m.tc + ' blocks=' + m.lines + ' left=' + m.sideL.toFixed(0) + ' right=' + m.sideR.toFixed(0) + ' top=' + m.top.toFixed(0) + ' bottom=' + m.bot.toFixed(0) + ' overflow_px=' + Math.max(0, m.over).toFixed(1) + ' ' + (m.over > 0 ? 'TOO-TALL' : 'OK')); if (m.over > 0) bad++;
    await pg.screenshot({ path: C.path.join(OUT, 'cover.png') });
    // ---- the zoom: the screen centre travels to the frame centre while the scale grows exponentially until the screen fills 1920 x 1080 ----
    const sc = m.scr, s0 = 1, s1 = 1920 / sc[2], cx0 = sc[0] + sc[2] / 2, cy0 = sc[1] + sc[3] / 2;
    await pg.evaluate(() => { document.body.style.transformOrigin = '0 0'; });
    for (let i = 0; i < ZF; i++) { const t = (i + 1) / ZF, e = t * t * (3 - 2 * t), s = Math.exp(Math.log(s0) * (1 - e) + Math.log(s1) * e), px = cx0 + (960 - cx0) * e, py = cy0 + (540 - cy0) * e;
      await pg.evaluate(([s, tx, ty]) => { const b = document.body; b.style.transform = 'translate(' + tx + 'px,' + ty + 'px) scale(' + s + ')'; }, [s, px - s * cx0, py - s * cy0]);
      await pg.screenshot({ path: C.path.join(ZD, String(i).padStart(4, '0') + '.png') }); }
    say('§ZOOM frames=' + ZF + ' fps=' + FPS + ' seconds=' + ZOOM_S + ' scale_end=' + s1.toFixed(3) + ' (screen ' + sc[2] + 'x' + sc[3].toFixed(1) + ' px in the cover -> 1920x1080)');
    await br.close();
    const cp = C.cp, cmp = (a, b) => { const r = cp.spawnSync('compare', ['-metric', 'MAE', a, b, 'null:'], { encoding: 'utf8' }); return (r.stderr || '').trim(); };
    const lastF = C.path.join(ZD, String(ZF - 1).padStart(4, '0') + '.png'), firstF = C.path.join(ZD, '0000.png');
    const dEnd = cmp(lastF, SCREEN), dStart = cmp(C.path.join(OUT, 'cover.png'), firstF), dMove = cmp(C.path.join(ZD, '0000.png'), C.path.join(ZD, '0001.png')), dMove2 = cmp(C.path.join(ZD, String(ZF - 2).padStart(4, '0') + '.png'), lastF);
    const mae = s => Number((/\(([\d.e+-]+)\)/.exec(s) || [])[1]);
    say('§ZOOM_CHECK Z_end office screen vs last zoom frame MAE=' + dEnd + ' (normalised ' + mae(dEnd) + ') ' + (mae(dEnd) < 0.01 ? 'OK' : 'FAIL')); if (!(mae(dEnd) < 0.01)) bad++;
    say('§ZOOM_CHECK Z_start cover vs first zoom frame MAE=' + dStart + ' (normalised ' + mae(dStart) + ') ' + (mae(dStart) < 0.05 ? 'OK' : 'FAIL')); if (!(mae(dStart) < 0.05)) bad++;
    say('§ZOOM_CHECK S_moves first pair ' + mae(dMove) + ' last pair ' + mae(dMove2) + ' ' + (mae(dMove) > 0 && mae(dMove2) > 0 ? 'OK' : 'NO-OP')); if (!(mae(dMove) > 0 && mae(dMove2) > 0)) bad++;
    const br2 = await chromium.launch({ args: ["--disable-gpu"] }); const pg2 = await br2.newPage({ viewport: { width: 1920, height: 1080 } });
    await lastCard(pg2); await br2.close();
  } else { await lastCard(pg); await br.close(); }
  async function lastCard(p) {
    const miss = what => say('§CARD_ROW_DROPPED ' + what);
    const prior = [], creds = [], empties = [];
    for (const r of SRC.verifyPrior(SRC.PRIOR)) { if (r.ok) { prior.push('<b>' + esc(r.it.name) + '</b> <i>(read ' + r.read + ', line ' + r.line + ')</i><br>' + esc(r.it.does) + '<br><i>→ ' + esc(r.it.took) + '</i>'); say('§PRIOR_ROW ok name="' + r.it.name + '" line=' + r.line + ' read=' + r.read); } else { miss('prior art "' + r.it.name + '": ' + r.why); bad++; } }
    for (const v of SRC.verifyCreds(SRC.CREDS)) { if (v.ok) { creds.push('<b>#' + v.c.pr + '</b> ' + esc(v.c.label) + '<br><i>' + esc(v.line.replace(/^§/, '')) + '</i>'); say('§CRED_ROW ok #' + v.c.pr + ' ' + v.c.label + ' <- ' + v.line); } else { miss('credential "' + v.c.label + '": ' + v.why); if (v.empty) empties.push(v.c.label); else bad++; } }
    let gLive = false; if (SRC.GUIDE.url) { const r = C.cp.spawnSync('curl', ['-s', '-w', '\n%{http_code}', SRC.GUIDE.url.split('#')[0]], { encoding: 'utf8', maxBuffer: 1 << 26 }); const out = r.stdout || '', code = out.slice(out.lastIndexOf('\n') + 1), anc = out.indexOf('id="' + SRC.GUIDE.anchor + '"') >= 0;
      gLive = code === '200' && anc; say('§FILM_GUIDE url=' + SRC.GUIDE.url + ' http=' + code + ' anchor=' + (anc ? 'Y' : 'N')); }
    const guide = gLive ? '<b>Guide</b><br>' + esc(SRC.GUIDE.url) : null; if (!guide) { miss('guide link: slot empty (the guide section is not live)'); empties.push('guide link'); }
    const typed = C.fs.existsSync(C.path.join(OUT, 'typed.flag'));
    const cost = 'Pictures: the real viewer and ERP pages (bim-ootb ' + esc(C.gitHead(C.APP).slice(0, 8)) + ') recorded headless on the CPU · voices: Kokoro, run locally' + (typed ? ' · key sounds: eklee / qubodup, OpenGameArt "Single Key Press Sounds", CC BY 3.0' : '');
    const col = (h, rs) => '<div class="col"><h2>' + h + '</h2>' + rs.map(r => '<div class="r">' + r + '</div>').join('') + '</div>';
    await p.setContent(page('<div class="lc"><h1>What it <span>borrows</span>, who stands behind it</h1><div class="cols">' + col('prior art — learned from', prior) + col('credentials', creds) + col('guide', guide ? [guide] : ['<i>slot empty: the guide section is not live yet</i>']) + '</div><div class="cr">' + cost + '</div></div>'), { waitUntil: 'load' });
    const mk = await p.evaluate(() => { const R = e => e.getBoundingClientRect(); const wide = Array.from(document.querySelectorAll('.r, .col, .lc h1, .cr')).reduce((w, e) => Math.max(w, e.scrollWidth - e.clientWidth, R(e).right - 1920 + 56, 56 - R(e).left), 0);
      const colB = Math.max(...Array.from(document.querySelectorAll('.col')).map(c => R(c).bottom)), crT = R(document.querySelector('.cr')).top, h1T = R(document.querySelector('.lc h1')).top;
      const over = Math.max(h1T < 80 ? 80 - h1T : 0, colB - (1080 - 170), colB + 6 - crT, R(document.querySelector('.cr')).bottom - (1080 - 170), wide); return { over, why: 'cols_bottom=' + colB.toFixed(0) + ' credit_top=' + crT.toFixed(0) + ' wide=' + wide.toFixed(1) }; });
    await p.screenshot({ path: C.path.join(OUT, 'last.png') });
    say('§CARD kind=last prior_art=' + prior.length + '/' + SRC.PRIOR.length + ' credential_rows=' + creds.length + ' empty_slots=' + JSON.stringify(empties) + ' ' + mk.why + ' overflow_px=' + Math.max(0, mk.over).toFixed(1) + ' ' + (mk.over > 0 ? 'TOO-TALL' : 'OK')); if (mk.over > 0) bad++;
    C.fs.writeFileSync(C.path.join(OUT, 'last.json'), JSON.stringify({ prior, creds, empties, guide: SRC.GUIDE }, null, 1));
    if (FINAL && empties.length) { say('§CARDS_REFUSED --final with empty slots: ' + empties.join(' ; ')); C.fs.writeFileSync(C.path.join(OUT, 'cards.log'), LOG.join('\n') + '\n'); process.exit(3); }
  }
  say('§CARDS_DONE out=' + OUT + ' problems=' + bad + ' ' + (bad ? 'FAIL' : 'OK')); C.fs.writeFileSync(C.path.join(OUT, 'cards.log'), LOG.join('\n') + '\n'); process.exit(bad ? 1 : 0);
})().catch(e => { say('§CARDS_FAIL ' + (e && e.stack || e)); C.fs.writeFileSync(C.path.join(OUT, 'cards.log'), LOG.join('\n') + '\n'); process.exit(1); });
