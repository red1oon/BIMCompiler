// ⚠ DO NOT REMOVE — FILM "Site work" rc2 cards (spec: bim-compiler prompts/FILM_M2_SITE_MISSIONS.md REVISION 2026-11-29 (i)). READ <out>/cards.log after every run; exit code is not evidence.
//   scene 0: rc1's cover (HQ control tower in the middle, small phones around it joined by thin lines, house two-colour cover type) + its ZOOM into the tower that ends on the office's FIRST still;
//   scene 3: the zoom OUT from the office's last scene-2 picture back to the cover graphic, then the zoom IN to one phone (its screen = the first phone still, the chat) that ends on the PHONE FRAME — the layout
//            every phone scene uses: the phone body filling the frame height, centred, its screen at native pixels (456x933 at +732+74). Writes phone_bg.png + phone_frame.json for build_sw.js.
//   scene 7: the relay, drawn: three stations left to right (the phone's browser ledger -> the team data relay -> HQ's Request Update), a dot travelling along the arrows;
//   scene 9: the last card (slots).
// Issues it proves or disproves: O no overflow (cover, relay card, last card); Z the HQ zoom's LAST frame equals the office's first still (MAE < 0.01), its FIRST frame is the cover;
//   ZO the zoom-out's FIRST frame equals the office's last scene-2 picture (MAE < 0.01); ZP the phone zoom's LAST frame equals the first phone composite (phone_bg + R/0000, MAE < 0.01);
//   S each zoom and the relay move (consecutive frames differ, else NO-OP); L the last card carries only rows whose slot is filled from a log; with --final an empty slot REFUSES the build (exit 3).
// Run: node cards_sw.js <out dir> <rec dir> [--last-only] [--final]
'use strict';
const C = require('./common.js'), SRC = require('./sources_sw.js'), { chromium } = require(C.NM + 'playwright');
const OUT = C.path.resolve(process.argv[2] || '.'), RECD = C.path.resolve(process.argv[3] || ''), FINAL = process.argv.includes('--final'), LASTONLY = process.argv.includes('--last-only');
C.fs.mkdirSync(OUT, { recursive: true }); for (const d of ['zoom', 'zoom_out', 'zoom_phone', 'relay']) C.fs.mkdirSync(C.path.join(OUT, d), { recursive: true });
const LOG = []; const say = s => { LOG.push(s); console.log(s); }; const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;');
const FPS = 30, ZOOM_S = 2.4, ZF = Math.round(ZOOM_S * FPS), ZP_S = 2.4, ZPF = Math.round(ZP_S * FPS);
// the phone frame: the screen at native pixels (scale 14 svg units -> px), its top-left at +732+74; the body (76 units) = 1064 px tall, centred
const PH = { scale: 14, sx: 732, sy: 74, w: C.PHONE.w, h: C.PHONE.h, chosen: 5 };
const CSS = `*{box-sizing:border-box;margin:0;padding:0} body{width:1920px;height:1080px;background:#0b0f17;color:#F3EEE8;font-family:'DejaVu Sans',sans-serif;overflow:hidden;position:relative}
.k{font-size:34px;color:#FF6B78;letter-spacing:6px;white-space:pre} .t1{font-size:84px;font-weight:700;margin-top:16px;line-height:97px}
.ch{position:absolute;left:160px;width:1600px;top:0;height:1080px;display:flex;flex-direction:column;justify-content:center;align-items:center;text-align:center} .ch svg{margin-top:30px;display:block}
.lc{padding:96px 56px 0} .lc h1{font-size:38px} .lc h1 span{color:#FF6B78} .cols{display:grid;grid-template-columns:580px 580px 560px;gap:34px;margin-top:20px}
.col h2{font-size:20px;color:#94a3b8;letter-spacing:2px;text-transform:uppercase;margin-bottom:8px} .r{font-size:19px;line-height:1.27;padding:5px 0;border-top:1px solid #334155;overflow-wrap:anywhere} .r b{color:#7dd3fc} .r i{color:#fbbf24;font-style:normal}
.cr{position:absolute;left:56px;bottom:190px;font-size:17px;color:#94a3b8;width:1800px;line-height:1.4}`;
const page = inner => `<!doctype html><html><head><meta charset="utf-8"><style>${CSS}</style></head><body>${inner}</body></html>`;
// ---- the graphic (viewBox 1500 x 520): the tower at x=750; the screen is 120 x 67.5 (16:9) so the HQ zoom ends on a full frame. opt.phone = {i, href}: that phone shows a picture at the phone's own aspect ----
const SCR = { x: 690, y: 150, w: 120, h: 67.5 };
function graphic(imgHref, opt) {
  opt = opt || {}; const cx = 750, cy = SCR.y + SCR.h / 2, phones = [];
  const ring = [[-560, -150], [-440, 60], [-600, 250], [-300, 330], [-250, -170], [250, -170], [300, 330], [600, 250], [440, 60], [560, -150]];
  ring.forEach((p, i) => phones.push({ x: cx + p[0], y: 230 + p[1] * 0.9 + 60, i }));
  const lines = phones.map(p => `<line x1="${cx}" y1="${cy}" x2="${p.x}" y2="${p.y}" stroke="#475569" stroke-width="2"/>`).join('');
  const one = p => { const x = p.x - 22, y = p.y - 38;
    if (opt.phone && opt.phone.i === p.i) { const w = PH.w / PH.scale, h = PH.h / PH.scale, ix = x + (44 - w) / 2, iy = y + (76 - h) / 2;
      return `<g id="chosen"><rect x="${x}" y="${y}" width="44" height="76" rx="7" fill="#1e293b" stroke="#64748b" stroke-width="1.2"/><rect x="${ix}" y="${iy}" width="${w}" height="${h}" fill="#0f172a"/>` +
        `<image id="pimg" href="${opt.phone.href}" x="${ix}" y="${iy}" width="${w}" height="${h}" preserveAspectRatio="none"/></g>`; }
    return `<g class="rest"><rect x="${x}" y="${y}" width="44" height="76" rx="8" fill="#1e293b" stroke="#64748b" stroke-width="2.5"/><rect x="${x + 5}" y="${y + 9}" width="34" height="56" rx="3" fill="#0f172a"/>` +
    `<rect x="${x + 10}" y="${y + 16}" width="6" height="6" rx="1" fill="#FF6B78"/><line x1="${x + 20}" y1="${y + 19}" x2="${x + 34}" y2="${y + 19}" stroke="#7dd3fc" stroke-width="2.5"/>` +
    `<rect x="${x + 10}" y="${y + 30}" width="6" height="6" rx="1" fill="none" stroke="#94a3b8" stroke-width="1.5"/><line x1="${x + 20}" y1="${y + 33}" x2="${x + 34}" y2="${y + 33}" stroke="#7dd3fc" stroke-width="2.5"/>` +
    `<rect x="${x + 10}" y="${y + 44}" width="6" height="6" rx="1" fill="none" stroke="#94a3b8" stroke-width="1.5"/><line x1="${x + 20}" y1="${y + 47}" x2="${x + 34}" y2="${y + 47}" stroke="#7dd3fc" stroke-width="2.5"/></g>`; };
  const ph = phones.map(one).join('');
  const tower = `<g class="rest"><polygon points="735,470 765,470 770,250 730,250" fill="#334155" stroke="#64748b" stroke-width="2"/><rect x="705" y="478" width="90" height="30" rx="4" fill="#1e293b" stroke="#64748b" stroke-width="2"/>` +
    `<text x="750" y="500" text-anchor="middle" font-family="DejaVu Sans" font-weight="700" font-size="20" fill="#94a3b8" letter-spacing="3">HQ</text>` +
    `<polygon points="650,250 850,250 835,225 665,225" fill="#475569" stroke="#64748b" stroke-width="2"/><rect x="665" y="124" width="170" height="101" fill="#1e3a4f" stroke="#7dd3fc" stroke-width="2.5"/>` +
    `<rect x="645" y="108" width="210" height="16" rx="3" fill="#475569" stroke="#64748b" stroke-width="2"/><line x1="750" y1="108" x2="750" y2="64" stroke="#94a3b8" stroke-width="3"/><circle cx="750" cy="58" r="7" fill="#FF6B78"/>` +
    `<rect x="${SCR.x - 6}" y="${SCR.y - 6}" width="${SCR.w + 12}" height="${SCR.h + 12}" fill="#0b0f17" stroke="#94a3b8" stroke-width="2"/><image id="hqimg" href="${imgHref}" x="${SCR.x}" y="${SCR.y}" width="${SCR.w}" height="${SCR.h}" preserveAspectRatio="none"/></g>`;
  // the chosen phone is drawn LAST so the zoom-in never has a line or the tower over it
  return `<svg id="g" width="1500" height="520" viewBox="0 0 1500 520" xmlns="http://www.w3.org/2000/svg"><g class="rest">${lines}</g>${ph.replace(/<g id="chosen">[\s\S]*?<\/g>/, '')}${tower}${(ph.match(/<g id="chosen">[\s\S]*?<\/g>/) || [''])[0]}</svg>`; }
const coverHtml = (href, opt) => page(`<div class="ch" id="ch"><div class="k rest">${esc(SRC.COVER.kicker)}</div><div class="t1 rest">${esc(SRC.COVER.title)}</div>${graphic(href, opt)}</div>`);
const cp = C.cp, cmp = (a, b) => { const r = cp.spawnSync('compare', ['-metric', 'MAE', a, b, 'null:'], { encoding: 'utf8' }); return (r.stderr || '').trim(); }, mae = s => Number((/\(([\d.e+-]+)\)/.exec(s) || [])[1]);
const fr = (d, i) => C.path.join(OUT, d, String(i).padStart(4, '0') + '.png');
let bad = 0;
async function coverCheck(pg, kind) {
  const m = await pg.evaluate(() => { const R = e => e.getBoundingClientRect(), ch = document.getElementById('ch'), kids = Array.from(ch.children).map(R); let ov = 0; for (let i = 1; i < kids.length; i++) ov = Math.max(ov, kids[i - 1].bottom - kids[i].top);
    const sideL = Math.min(...kids.map(r => r.left)), sideR = Math.max(...kids.map(r => r.right)), wT = Array.from(ch.querySelectorAll('.t1, .k')).reduce((w, e) => Math.max(w, e.scrollWidth - e.clientWidth), 0);
    const top = Math.min(...kids.map(r => r.top)), bot = Math.max(...kids.map(r => r.bottom)); const over = Math.max(ov, 120 - sideL, sideR - 1800, wT, bot - 1040, 40 - top);
    const bg = getComputedStyle(document.body).backgroundColor, kc = getComputedStyle(document.querySelector('.k')).color, ls = getComputedStyle(document.querySelector('.k')).letterSpacing, tc = getComputedStyle(document.querySelector('.t1')).color;
    const sr = R(document.querySelector('#hqimg')), pi = document.querySelector('#pimg'), pr = pi ? R(pi) : null;
    const g = R(document.querySelector('#g')); return { over, lines: kids.length, sideL, sideR, top, bot, bg, kc, ls, tc, scr: [sr.left, sr.top, sr.width, sr.height], ph: pr ? [pr.left, pr.top, pr.width, pr.height] : null, svgAt: [g.left, g.top] }; });
  say('§CARD kind=' + kind + ' kicker="' + SRC.COVER.kicker + '" title="' + SRC.COVER.title + '" background=' + m.bg + ' kicker_colour=' + m.kc + ' letter_spacing=' + m.ls + ' title_colour=' + m.tc + ' blocks=' + m.lines + ' left=' + m.sideL.toFixed(0) + ' right=' + m.sideR.toFixed(0) + ' top=' + m.top.toFixed(0) + ' bottom=' + m.bot.toFixed(0) + ' overflow_px=' + Math.max(0, m.over).toFixed(1) + ' ' + (m.over > 0 ? 'TOO-TALL' : 'OK')); if (m.over > 0) bad++;
  // a zoom of x16 turns a half-pixel layout snap of the graphic into an 8-px shift: the graphic must sit on whole pixels
  const whole = m.svgAt.every(v => v === Math.round(v)); say('§CARD_PIXEL kind=' + kind + ' graphic_at=' + m.svgAt.join(',') + ' ' + (whole ? 'OK' : 'FRACTIONAL')); if (!whole) bad++;
  return m; }
// a zoom: the point (cx0,cy0) at scale s0 travels to the frame point (px1,py1) at scale s1, scale exponential, position smoothstep; fade(e) = opacity of everything but the chosen phone (null = no fade)
async function zoom(pg, dir, n, from, to, fade, reverse) {
  await pg.evaluate(() => { document.body.style.transformOrigin = '0 0'; });
  const shots = [];
  for (let i = 0; i < n; i++) { const t = (i + 1) / n, e = t * t * (3 - 2 * t), s = Math.exp(Math.log(from.s) * (1 - e) + Math.log(to.s) * e);
    const fx = from.fx + (to.fx - from.fx) * e, fy = from.fy + (to.fy - from.fy) * e, ax = from.ax + (to.ax - from.ax) * e, ay = from.ay + (to.ay - from.ay) * e;   // the anchor (page point) shown at the frame point
    await pg.evaluate(([s, tx, ty, op]) => { const b = document.body; b.style.transform = 'translate(' + tx + 'px,' + ty + 'px) scale(' + s + ')'; if (op != null) document.querySelectorAll('.rest').forEach(x => { x.style.opacity = op; }); }, [s, fx - s * ax, fy - s * ay, fade ? fade(e) : null]);
    shots.push(i); await pg.screenshot({ path: fr(dir, reverse ? n - 1 - i : i) }); }
}
(async () => {
  if (!(await C.waitFree(say))) { say('§CARDS_FAIL another browser run never ended'); process.exit(2); }
  const br = await chromium.launch({ args: ['--disable-gpu'] }), pg = await br.newPage({ viewport: { width: 1920, height: 1080 } });
  if (!LASTONLY) {
    const J = JSON.parse(C.fs.readFileSync(C.path.join(RECD, 'rec.json'), 'utf8')), OF = C.path.join(RECD, J.officeFirst), OL = C.path.join(RECD, J.lastOffice2), PF = C.path.join(RECD, J.phoneFirst);
    for (const f of [OF, OL, PF]) if (!C.fs.existsSync(f)) { say('§CARDS_FAIL picture missing: ' + f); process.exit(1); }
    // ======== scene 0: rc1's cover + the zoom into the HQ screen (= the office's first still) ========
    C.fs.writeFileSync(C.path.join(OUT, 'cover.html'), coverHtml('file://' + OF));
    await pg.goto('file://' + C.path.join(OUT, 'cover.html'), { waitUntil: 'load' }); await pg.waitForTimeout(500);
    const m = await coverCheck(pg, 'cover'); await pg.screenshot({ path: C.path.join(OUT, 'cover.png') });
    const sc = m.scr, s1 = 1920 / sc[2], cx0 = sc[0] + sc[2] / 2, cy0 = sc[1] + sc[3] / 2;
    await zoom(pg, 'zoom', ZF, { s: 1, fx: cx0, fy: cy0, ax: cx0, ay: cy0 }, { s: s1, fx: 960, fy: 540, ax: cx0, ay: cy0 });
    say('§ZOOM frames=' + ZF + ' fps=' + FPS + ' seconds=' + ZOOM_S + ' scale_end=' + s1.toFixed(3) + ' (screen ' + sc[2] + 'x' + sc[3].toFixed(1) + ' px in the cover -> 1920x1080)');
    const chk = (name, a, b, lim, why) => { const d = cmp(a, b), v = mae(d); say('§ZOOM_CHECK ' + name + ' ' + why + ' MAE=' + d + ' (normalised ' + v + ') ' + (v < lim ? 'OK' : 'FAIL')); if (!(v < lim)) bad++; };
    const mv = (name, dir, n) => { const a = mae(cmp(fr(dir, 0), fr(dir, 1))), b = mae(cmp(fr(dir, n - 2), fr(dir, n - 1))); say('§ZOOM_CHECK ' + name + ' first pair ' + a + ' last pair ' + b + ' ' + (a > 0 && b > 0 ? 'OK' : 'NO-OP')); if (!(a > 0 && b > 0)) bad++; };
    chk('Z_end', fr('zoom', ZF - 1), OF, 0.01, 'office first still vs last zoom frame'); chk('Z_start', C.path.join(OUT, 'cover.png'), fr('zoom', 0), 0.05, 'cover vs first zoom frame'); mv('S_moves', 'zoom', ZF);
    // ======== scene 3: the zoom OUT (HQ screen = the office's last scene-2 picture) to the cover graphic, then IN to one phone (its screen = the chat) ========
    C.fs.writeFileSync(C.path.join(OUT, 'scene3.html'), coverHtml('file://' + OL, { phone: { i: PH.chosen, href: 'file://' + PF } }));
    await pg.goto('file://' + C.path.join(OUT, 'scene3.html'), { waitUntil: 'load' }); await pg.waitForTimeout(500);
    const m3 = await coverCheck(pg, 'scene3'); await pg.screenshot({ path: C.path.join(OUT, 'scene3_cover.png') });
    const s3 = m3.scr, so = 1920 / s3[2], hx = s3[0] + s3[2] / 2, hy = s3[1] + s3[3] / 2;
    // zoom out = the HQ zoom run backwards: frame k of the reversed run shows the cover at the scale of step ZF-1-k (the last frame written = the cover at step 0)
    await zoom(pg, 'zoom_out', ZF, { s: 1, fx: hx, fy: hy, ax: hx, ay: hy }, { s: so, fx: 960, fy: 540, ax: hx, ay: hy }, null, true);
    // the first zoom-out frame must be the full office picture: the reversed run's frame 0 is the step at e=1
    chk('ZO_start', fr('zoom_out', 0), OL, 0.01, 'office last scene-2 picture vs first zoom-out frame'); mv('ZO_moves', 'zoom_out', ZF);
    await pg.evaluate(() => { document.body.style.transform = ''; }); await pg.waitForTimeout(200); await pg.screenshot({ path: C.path.join(OUT, 'scene3_cover.png') });
    // zoom in: the phone screen's page box at scale 1 -> its top-left at (PH.sx, PH.sy) at scale PH.scale (native pixels), everything else fading out
    const pp = m3.ph; if (!pp) { say('§CARDS_FAIL the chosen phone has no picture'); process.exit(1); }
    const pxs = pp[2] / (PH.w / PH.scale);   // page px per svg unit at scale 1 (the svg is drawn 1:1, so 1)
    const sEnd = PH.scale / pxs, ax = pp[0], ay = pp[1];
    await zoom(pg, 'zoom_phone', ZPF, { s: 1, fx: ax, fy: ay, ax, ay }, { s: sEnd, fx: PH.sx, fy: PH.sy, ax, ay }, e => Math.max(0, 1 - e * 1.6));
    say('§ZOOM_PHONE frames=' + ZPF + ' seconds=' + ZP_S + ' phone=' + PH.chosen + ' screen_box_at_1=' + pp.map(v => v.toFixed(2)).join(',') + ' scale_end=' + sEnd.toFixed(3) + ' screen_end=' + PH.sx + ',' + PH.sy + ' ' + PH.w + 'x' + PH.h);
    // the phone frame (every phone scene): this end state without the picture; build_sw.js puts each phone still at +sx+sy
    const er = await pg.evaluate(() => { const r = document.getElementById('pimg').getBoundingClientRect(); document.getElementById('pimg').style.display = 'none'; return [r.left, r.top, r.width, r.height]; });
    await pg.screenshot({ path: C.path.join(OUT, 'phone_bg.png') });
    C.fs.writeFileSync(C.path.join(OUT, 'phone_frame.json'), JSON.stringify({ x: PH.sx, y: PH.sy, w: PH.w, h: PH.h, measured: er }));
    say('§PHONE_FRAME screen=' + PH.sx + ',' + PH.sy + ',' + PH.w + 'x' + PH.h + ' measured=' + er.map(v => v.toFixed(2)).join(',') + ' ' + (Math.abs(er[0] - PH.sx) < 0.5 && Math.abs(er[1] - PH.sy) < 0.5 && Math.abs(er[2] - PH.w) < 0.5 && Math.abs(er[3] - PH.h) < 0.5 ? 'OK' : 'FAIL'));
    if (!(Math.abs(er[0] - PH.sx) < 0.5 && Math.abs(er[1] - PH.sy) < 0.5 && Math.abs(er[2] - PH.w) < 0.5 && Math.abs(er[3] - PH.h) < 0.5)) bad++;
    const comp0 = C.path.join(OUT, 'phone_comp_first.png'); cp.execSync(`convert '${C.path.join(OUT, 'phone_bg.png')}' '${PF}' -geometry +${PH.sx}+${PH.sy} -composite '${comp0}'`);
    chk('ZP_end', fr('zoom_phone', ZPF - 1), comp0, 0.01, 'first phone composite vs last phone-zoom frame'); mv('ZP_moves', 'zoom_phone', ZPF);
    await relayCard(pg);
  }
  await lastCard(pg); await br.close();
  // ======== scene 7: the relay, drawn ========
  async function relayCard(p) {
    const ST = [['Phone', "saved in the browser's own ledger on the phone"], ['Team data relay', 'a copy of the change'], ['HQ', 'the Request Update']];
    const icon = i => i === 0 ? '<svg width="90" height="150" viewBox="0 0 44 76"><rect x="1" y="1" width="42" height="74" rx="8" fill="#1e293b" stroke="#64748b" stroke-width="2.5"/><rect x="6" y="10" width="32" height="54" rx="3" fill="#0f172a"/><rect x="11" y="18" width="6" height="6" fill="#FF6B78"/><line x1="20" y1="21" x2="34" y2="21" stroke="#7dd3fc" stroke-width="2.5"/><line x1="20" y1="34" x2="34" y2="34" stroke="#7dd3fc" stroke-width="2.5"/></svg>'
      : i === 1 ? '<svg width="170" height="150" viewBox="0 0 170 150"><rect x="20" y="30" width="130" height="34" rx="6" fill="#1e293b" stroke="#64748b" stroke-width="2.5"/><rect x="20" y="78" width="130" height="34" rx="6" fill="#1e293b" stroke="#64748b" stroke-width="2.5"/><circle cx="40" cy="47" r="5" fill="#7dd3fc"/><circle cx="40" cy="95" r="5" fill="#7dd3fc"/><line x1="58" y1="47" x2="132" y2="47" stroke="#475569" stroke-width="3"/><line x1="58" y1="95" x2="132" y2="95" stroke="#475569" stroke-width="3"/></svg>'
      : '<svg width="150" height="150" viewBox="600 40 300 480"><polygon points="735,470 765,470 770,250 730,250" fill="#334155" stroke="#64748b" stroke-width="4"/><polygon points="650,250 850,250 835,225 665,225" fill="#475569" stroke="#64748b" stroke-width="4"/><rect x="665" y="124" width="170" height="101" fill="#1e3a4f" stroke="#7dd3fc" stroke-width="5"/><rect x="645" y="108" width="210" height="16" rx="3" fill="#475569"/><line x1="750" y1="108" x2="750" y2="64" stroke="#94a3b8" stroke-width="6"/><circle cx="750" cy="58" r="12" fill="#FF6B78"/></svg>';
    const html = page(`<style>.rk{position:absolute;left:0;width:1920px;top:150px;text-align:center} .st{position:absolute;top:330px;width:440px;height:420px;border:3px solid #334155;border-radius:18px;background:#111827;display:flex;flex-direction:column;align-items:center;padding-top:34px;transition:none}
      .st.on{border-color:#7dd3fc;box-shadow:0 0 0 4px rgba(125,211,252,.18)} .st h3{font-size:34px;margin-top:22px} .st p{font-size:24px;color:#94a3b8;margin:12px 28px 0;text-align:center;line-height:1.3} .ar{position:absolute;top:288px;height:4px;background:#475569}
      .ar:after{content:'';position:absolute;right:-4px;top:-10px;border-left:18px solid #475569;border-top:12px solid transparent;border-bottom:12px solid transparent} #dot{position:absolute;width:34px;height:34px;border-radius:50%;background:#FF6B78;box-shadow:0 0 18px #FF6B78;top:273px}</style>
      <div class="rk"><div class="k">BEHIND THE SCENE</div></div>
      ${ST.map((s, i) => `<div class="st" id="st${i}" style="left:${110 + i * 620}px">${icon(i)}<h3>${esc(s[0])}</h3><p>${esc(s[1])}</p></div>`).join('')}
      <div class="ar" style="left:360px;width:556px"></div><div class="ar" style="left:980px;width:556px"></div><div id="dot"></div>`);
    await p.setContent(html, { waitUntil: 'load' }); await p.evaluate(() => { document.body.style.transform = ''; });
    const ov = await p.evaluate(() => { const R = e => e.getBoundingClientRect(); let o = 0; document.querySelectorAll('.st').forEach(s => { o = Math.max(o, s.scrollHeight - s.clientHeight, R(s).right - 1880, 40 - R(s).left); s.querySelectorAll('p,h3').forEach(t => { o = Math.max(o, R(t).bottom - R(s).bottom + 6, t.scrollWidth - t.clientWidth); }); }); return o; });
    // the dot: starts on the phone (x of station 0 centre), travels to the relay, waits, travels to HQ; each station lights when the dot is in it
    const cx = [330, 950, 1570], frames = [], HOLD0 = 15, LEG = 42, MID = 12;
    for (let i = 0; i < HOLD0; i++) frames.push({ x: cx[0], on: [1, 0, 0] });
    for (let i = 1; i <= LEG; i++) { const t = i / LEG, e = t * t * (3 - 2 * t); frames.push({ x: cx[0] + (cx[1] - cx[0]) * e, on: [1, t > 0.85 ? 1 : 0, 0] }); }
    for (let i = 0; i < MID; i++) frames.push({ x: cx[1], on: [1, 1, 0] });
    for (let i = 1; i <= LEG; i++) { const t = i / LEG, e = t * t * (3 - 2 * t); frames.push({ x: cx[1] + (cx[2] - cx[1]) * e, on: [1, 1, t > 0.85 ? 1 : 0] }); }
    for (let i = 0; i < frames.length; i++) { const f = frames[i]; await p.evaluate(f => { document.getElementById('dot').style.left = (f.x - 17) + 'px'; f.on.forEach((v, k) => document.getElementById('st' + k).classList.toggle('on', !!v)); }, f); await p.screenshot({ path: fr('relay', i) }); }
    const a = mae(cmp(fr('relay', HOLD0), fr('relay', HOLD0 + 10))), b = mae(cmp(fr('relay', frames.length - 20), fr('relay', frames.length - 10)));
    say('§RELAY_CARD frames=' + frames.length + ' seconds=' + (frames.length / FPS).toFixed(2) + ' stations=' + ST.map(s => s[0]).join('|') + ' moves=' + a + ',' + b + ' overflow_px=' + Math.max(0, ov).toFixed(1) + ' ' + (ov > 0 || !(a > 0 && b > 0) ? 'FAIL' : 'OK'));
    if (ov > 0 || !(a > 0 && b > 0)) bad++;
  }
  async function lastCard(p) {
    const miss = what => say('§CARD_ROW_DROPPED ' + what);
    const prior = [], creds = [], empties = [];
    for (const r of SRC.verifyPrior(SRC.PRIOR)) { if (r.ok) { prior.push('<b>' + esc(r.it.name) + '</b> <i>(read ' + r.read + ', line ' + r.line + ')</i><br>' + esc(r.it.does) + '<br><i>→ ' + esc(r.it.took) + '</i>'); say('§PRIOR_ROW ok name="' + r.it.name + '" line=' + r.line + ' read=' + r.read); } else { miss('prior art "' + r.it.name + '": ' + r.why); bad++; } }
    for (const v of SRC.verifyCreds(SRC.CREDS)) { if (v.ok) { creds.push('<b>#' + v.c.pr + '</b> ' + esc(v.c.label) + '<br><i>' + esc(v.line.replace(/^§/, '')) + '</i>'); say('§CRED_ROW ok #' + v.c.pr + ' ' + v.c.label + ' <- ' + v.line); } else { miss('credential "' + v.c.label + '": ' + v.why); if (v.empty) empties.push(v.c.label); else bad++; } }
    let gLive = false; if (SRC.GUIDE.url) { const r = C.cp.spawnSync('curl', ['-s', '-w', '\n%{http_code}', SRC.GUIDE.url.split('#')[0]], { encoding: 'utf8', maxBuffer: 1 << 26 }); const out = r.stdout || '', code = out.slice(out.lastIndexOf('\n') + 1), anc = out.indexOf('id="' + SRC.GUIDE.anchor + '"') >= 0;
      const words = (SRC.GUIDE.mustSay || []).map(w => [w, out.indexOf(w) >= 0]); gLive = code === '200' && anc && words.every(w => w[1]);
      say('§FILM_GUIDE url=' + SRC.GUIDE.url + ' http=' + code + ' anchor=' + (anc ? 'Y' : 'N') + (words.length ? ' says=' + JSON.stringify(words) : '')); }
    const guide = gLive ? '<b>Guide</b><br>' + esc(SRC.GUIDE.url) : null; if (!guide) { miss('guide link: slot empty (the guide section is not live or does not describe the film yet)'); empties.push('guide link'); }
    const typed = true;   // scene 6 types the note (real key sounds)
    const cost = 'Pictures: the real viewer and ERP pages (bim-ootb ' + esc(C.gitHead(C.APP).slice(0, 8)) + ') recorded headless on the CPU · voices: Kokoro, run locally' + (typed ? ' · key sounds: eklee / qubodup, OpenGameArt "Single Key Press Sounds", CC BY 3.0' : '');
    const col = (h, rs) => '<div class="col"><h2>' + h + '</h2>' + rs.map(r => '<div class="r">' + r + '</div>').join('') + '</div>';
    await p.setContent(page('<div class="lc"><h1>What it <span>borrows</span>, who stands behind it</h1><div class="cols">' + col('prior art — learned from', prior) + col('credentials', creds) + col('guide', guide ? [guide] : ['<i>slot empty: the guide section is not live yet</i>']) + '</div><div class="cr">' + cost + '</div></div>'), { waitUntil: 'load' });
    await p.evaluate(() => { document.body.style.transform = ''; });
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
