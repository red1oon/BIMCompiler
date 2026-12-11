// ⚠ DO NOT REMOVE — film "Financials ERP, fully web based: a glimpse of the back and the front" (prompts/FILM_FINANCIALS_BACK_FRONT.md §1, §3; house style FILM_NARRATION.md 1-6): the stills (1920x1080 PNG, headless Chrome on the CPU, --disable-gpu).
// ABOVE the REAL terminal (rec.py's pyte screens), at ONE font for the whole film (30 px: no per-beat shrinking), a window of ROWS rows that follows the terminal; an answer taller than the window SCROLLS up one row every SCROLLF frames, then holds;
// the pty has exactly the columns the strip holds, so long lines wrap where the terminal wraps them. BELOW the REAL ERP page (facts.js), CROPPED to the part that changes and scaled to fill the frame (while a line is typed the lower frame still
// holds the picture of the beat before). Cover = the two-colour chapter card; then the honesty card, the trial invitation card, and the LAST CARD (prior art · costs · credentials · licence + the owner's email · guide link).
// A typed character = 2 frames + a key sound; Return = 8 frames + its sound; the answer holds the rest of the beat. Usage: node cards.js <outDir>. READ THE LOG (§CARD, §CARD_T, §CARD_Z).
'use strict';
const fs = require('fs'), path = require('path'), os = require('os'), R = require('./render.js'), N = require('./narr.js');
const puppeteer = require(process.env.PUPPETEER_PATH || path.join(os.homedir(), 'bim-compiler', 'node_modules', 'puppeteer'));
const OD = process.env.OUTD || 'out', rec = JSON.parse(fs.readFileSync(path.join(__dirname, OD, 'rec', 'frames.json'), 'utf8')), F = JSON.parse(fs.readFileSync(path.join(__dirname, OD, 'facts.json'), 'utf8'));
const out = path.resolve(process.argv[2] || OD + '/cards'); fs.mkdirSync(out, { recursive: true });
const FONT = 30, LH = 38, ROWS = 10, SCROLLF = 6, CW = 0.602, LEFT = 30, STRIP_H = 420, BAR_H = 30, LOW_Y = STRIP_H + BAR_H, LOW_H = 450, GAP = 10;
const CONTACT = 'red1org@gmail.com', GUIDE = 'red1oon.github.io/BIMCompiler/ERPUserGuide/#8-financial-reporting';
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;');
if (Math.floor((1920 - 2 * LEFT) / (FONT * CW)) < rec.cols) { console.error('§CARDS_FAIL the pty has ' + rec.cols + ' columns, the strip holds ' + Math.floor((1920 - 2 * LEFT) / (FONT * CW)) + ' at ' + FONT + ' px'); process.exit(1); }
const frames = rec.frames.map((f, i) => Object.assign({ i }, f)), byStep = {}; frames.forEach(f => { (byStep[f.step] = byStep[f.step] || []).push(f); });
const used = (f) => { let r = 0; f.text.forEach((l, y) => { if (l.trim()) r = y + 1; }); if (!f.hidden) r = Math.max(r, f.cy + 1); return r; };
const stOf = (k) => F.states[k], statesOf = (beat) => F.order.filter(k => F.states[k].beat === beat);
const inDepth = (() => { const g = fs.readdirSync(path.join(os.homedir(), 'Videos')).filter(f => /^Cutting_ERP_Bloat_EN_v2_.*\.mp4$/.test(f)); return g.length ? 'Cutting ERP Bloat' : null; })();   // D3: only a film that is in ~/Videos is named
const LABEL = { login: 'GardenWorld Admin, after login: the dashboard', so: 'Sales Order window, grid: orders ' + F.fixture.orderANo + ' and ' + F.fixture.orderBNo + ' (made by the door)' + (inDepth ? '   ·   In depth: ' + inDepth : ''), tb: 'Trial Balance panel, GardenWorld: its totals row',
  match: 'Matching PO-Receipt-Invoice: Invoice to Material Receipt', inv: 'Sales Invoice ' + F.fixture.invoiceNo + ' (completed): the Document Action list its period allows', req: 'Requisition ' + F.fixture.reqNo + ' after completion: status and Posted',
  kb_move: 'Kanban board grouped by Priority: order ' + F.fixture.orderBNo + ' moved ' + (F.states.kb_move.dom.labels[F.states.kb_move.dom.cols.indexOf(F.states.kb_move.dom.from)]) + ' to ' + (F.states.kb_move.dom.labels[F.states.kb_move.dom.cols.indexOf(F.states.kb_move.dom.to)]), kb_refuse: 'the status line after completed order ' + F.fixture.orderANo + ' was dragged away: refused' };
const CSS = `*{margin:0;padding:0;box-sizing:border-box} body{width:1920px;height:1080px;background:#0f172a;overflow:hidden;font-family:'DejaVu Sans',sans-serif}
.term{position:absolute;left:0;top:0;width:1920px;height:${STRIP_H}px;background:${R.BG};overflow:hidden}
.t{position:absolute;left:${LEFT}px;top:12px;font-family:'DejaVu Sans Mono',monospace;font-size:${FONT}px;line-height:${LH}px;color:${R.FG};white-space:pre} .r{height:${LH}px;white-space:pre}
.bar{position:absolute;left:0;top:${STRIP_H}px;width:1920px;height:${BAR_H}px;background:#1e293b;color:#94a3b8;font-size:20px;line-height:${BAR_H}px;padding:0 28px;letter-spacing:1px;white-space:nowrap;overflow:hidden} .bar b{color:#7dd3fc} .bar i{float:right;font-style:normal;color:#fbbf24;font-weight:700;letter-spacing:2px}
.low{position:absolute;left:0;top:${LOW_Y}px;width:1920px;height:${LOW_H}px;display:flex;flex-direction:column;align-items:center;justify-content:center;background:#0f172a} .low img{display:block;box-shadow:0 0 0 2px #334155}
.pcard{width:1500px;background:#111827;border:2px solid #334155;border-radius:16px;padding:22px 34px} .pcard h3{font-size:30px;letter-spacing:4px;color:#FF6B78;margin-bottom:14px} .pcard p{font-size:27px;line-height:1.45;color:#e2e8f0;white-space:pre} .pcard b{color:#7dd3fc} .pcard .s{color:#94a3b8;font-size:22px}`;
const imgs = {}; const img = (f) => imgs[f] || (imgs[f] = 'data:image/png;base64,' + fs.readFileSync(path.join(__dirname, OD, f)).toString('base64'));
const fitK = (s) => { const stack = s.layout === 'stack', w = Math.max(...s.px.map(p => p[0])), h = stack ? s.px.reduce((a, p) => a + p[1], 0) + GAP * (s.px.length - 1) * 2 : s.px[0][1]; return { k: Math.min((1920 - 40) / w, (LOW_H - 20) / h), w, h }; };   // px are at device scale 2
function lowHtml(s) {
  if (!s) return '';
  if (s.card) { const pl = F.parity.lines; return '<div class="pcard"><h3>RECORDED 2026-12-11 · AGAINST THE LOCAL PILOT · NOT LIVE</h3>' + pl.map(p => '<p><b>' + p.pr + '</b>  ' + p.witnesses + ' bridge witnesses · new=' + esc(p.new) + ' · known=' + esc(p.known) + ' · verdict ' + p.verdict + '</p>').join('') + '<p class="s">' + esc(F.parity.bridge.join('   ')) + '</p></div>'; }
  const { k } = fitK(s); return s.files.map((f, i) => '<img src="' + img(f) + '" style="width:' + Math.round(s.px[i][0] * k) + 'px;height:' + Math.round(s.px[i][1] * k) + 'px;margin-top:' + (i && s.layout === 'stack' ? GAP : 0) + 'px">').join('');
}
const barOf = (s) => s ? (s.card ? '▼ <b>a recorded log</b>, 2026-12-11 · from evidence/bump_2026-12-11.log, not the app' : '▼ <b>the ERP window</b>, opened on the same data · ' + esc(LABEL[s.key])) : '▼ <b>the ERP window</b> · opened by the first line';
function split(f, top, cursor, s) {
  const win = { rows: f.rows.slice(top, top + ROWS), cx: f.cx, cy: f.cy - top, hidden: f.hidden || f.cy < top || f.cy >= top + ROWS };
  return '<!doctype html><html><head><meta charset="utf-8"><style>' + CSS + '</style></head><body><div class="term"><div class="t">' + R.lines(win, { cursor }).join('') + '</div></div><div class="bar">' + barOf(s) + '<i>PROTOTYPE</i></div><div class="low">' + lowHtml(s) + '</div></body></html>';
}
// ── the cards ──
const CH = `*{box-sizing:border-box;margin:0;padding:0} body{width:1920px;height:1080px;background:#0b0f17;color:#F3EEE8;font-family:'DejaVu Sans',sans-serif;overflow:hidden} .ch{text-align:center;margin-top:300px} .k{font-size:34px;color:#FF6B78;letter-spacing:6px;font-weight:700} .t1{font-size:100px;font-weight:700;margin-top:36px;line-height:1.15;padding:0 60px} .t2{font-size:48px;color:#94a3b8;margin-top:34px}
.ttl{text-align:center;font-size:50px;font-weight:700;margin-top:34px} .cols{display:flex;gap:26px;margin:30px 40px 0 40px} .col{flex:1;background:#111827;border:2px solid #334155;border-radius:18px;padding:20px 22px} .col h2{font-size:30px;letter-spacing:5px;color:#FF6B78;margin-bottom:14px} .col p{font-size:23px;line-height:1.36;color:#e2e8f0;margin-bottom:11px} .col b{color:#7dd3fc} .col .s{color:#94a3b8;font-size:19px}
.lines{margin:40px 120px 0 120px} .lines p{font-size:34px;line-height:1.4;color:#e2e8f0;margin-bottom:22px} .lines b{color:#7dd3fc} .lines .s{font-size:24px;color:#94a3b8}
.big{text-align:center;margin-top:250px} .big .a{font-size:84px;font-weight:700} .big .b{font-size:60px;color:#FF6B78;margin-top:24px;font-weight:700} .big .c{font-size:48px;color:#7dd3fc;margin-top:40px}
.glink{text-align:center;font-size:27px;color:#94a3b8;margin-top:20px} .glink b{color:#7dd3fc;font-family:'DejaVu Sans Mono',monospace} .lic{text-align:center;font-size:21px;color:#94a3b8;margin-top:10px}`;
const card = (inner) => '<!doctype html><html><head><meta charset="utf-8"><style>' + CH + '</style></head><body>' + inner + '</body></html>';
const PA = require('./priorart.json'), pr = F.proof.map(p => '<b>W-' + esc(p.name) + '</b> ' + p.judged + '/' + p.failed + ' ' + p.verdict).join('<br>');
const rb = F.reqButton, honest = [
  '<b>Commitment posting for orders.</b> The twin posts no PO commitment for CommitmentType A, B, C or O yet (FINANCIALS_GROUNDING, open list).',
  '<b>One legacy comparison still fails in its own harness:</b> M3, a known harness failure listed in scripts/bump_parity.json. Bridge line 2026-12-11: <span class="s">' + esc(F.parity.bridge[0]) + '</span>',
  '<b>' + F.demo.n + ' demo companies</b> (clients ' + F.demo.clients.join(', ') + ') own no accounting schema, calendar or document type of their own (Q6, seed integrity).',
  rb && /DR/.test(rb.after || '') ? '<b>The page\'s own Complete button on a Purchase Requisition</b> still stops at a workflow step the page does not model (§MODEL-WF abort); the requisition in this film was completed by the engine call W-REQPOST uses.' : null].filter(Boolean);
const CARDS = {
  cover: card('<div class="ch"><div class="k">FINANCIALS ERP  ·  WEB</div><div class="t1">Financials ERP, fully web based</div><div class="t2">A glimpse of the back and the front</div></div>'),
  honest: card('<div class="ttl" style="margin-top:70px">What is not proven yet</div><div class="lines" style="margin-top:50px">' + honest.map(h => '<p>' + h + '</p>').join('') + '</div>'),
  invite: card('<div class="big"><div class="a">Still on trial.</div><div class="b">Testers are welcome.</div><div class="c">Please contact ' + CONTACT + '</div></div>'),
  end: card('<div class="ttl" style="margin-top:84px">What we learned from, what it costs, who stands behind it</div><div class="cols">' +
    '<div class="col"><h2>PRIOR ART</h2>' + PA.map(p => '<p><b>' + esc(p.who) + '</b>: ' + esc(p.what) + '<br><span class="s">→ ' + esc(p.took) + '</span></p>').join('') + '</div>' +
    '<div class="col"><h2>COSTS</h2><p>the page <b>' + esc(F.files.html) + '</b> + the data <b>' + esc(F.files.seed) + '</b>, measured by the first line; no server, no licence fee</p><p>the five checks, from Return to answer, for real on this laptop\'s CPU: <b>' + F.costs.total + ' s</b> in all (' + Object.keys(F.costs).filter(k => !/total|node/.test(k)).map(k => k + ' ' + F.costs[k] + ' s').join(', ') + ')</p><p>Node ' + esc(F.costs.node) + '</p>' +
      '<p class="s">real key sounds: eklee, cut by qubodup, OpenGameArt, CC BY 3.0 · the voice is synthetic (Kokoro, local)</p></div>' +
    '<div class="col"><h2>CREDENTIALS</h2><p><b>bim-ootb</b> ' + Object.keys(F.prs).map(k => k + ' ' + esc(F.prs[k])).join(' · ') + '</p><p>run during this build:<br>' + pr + '</p><p>legacy gate, recorded 2026-12-11 on the local pilot: ' + F.parity.lines.length + ' presses, each <b>new=[]</b>, known <b>M3:HARNESS-FAIL</b> (no new difference; not "identical")</p></div></div>' +
    '<div class="glink">the guide: <b>' + GUIDE + '</b></div><div class="lic">' + esc(F.credits.licence) + ' · ' + esc(F.credits.copyright) + ' · ' + CONTACT + ' · source github.com/red1oon/BIMCompiler</div>')
};
(async () => {
  const gh = await new Promise(r => require('https').get('https://' + GUIDE.split('#')[0], res => { let d = ''; res.on('data', c => d += c); res.on('end', () => r({ status: res.statusCode, body: d })); }).on('error', () => r({ status: 0, body: '' })));
  const anchor = gh.body.indexOf('id="' + GUIDE.split('#')[1] + '"') >= 0; console.log('§FILM_GUIDE url=https://' + GUIDE + ' http=' + gh.status + ' anchor=' + (anchor ? 'Y' : 'N')); if (gh.status !== 200 || !anchor) { console.error('§CARDS_FAIL the guide link does not answer 200 with its anchor'); process.exit(1); }
  const b = await puppeteer.launch({ headless: true, args: ['--no-sandbox', '--disable-gpu', '--window-size=1920,1080'] }), pg = await b.newPage(); await pg.setViewport({ width: 1920, height: 1080 });
  const plan = {}, seen = new Map(); let n = 0, keys = 0, rets = 0, scrolls = 0, overflow = 0; const fontsSeen = new Set();
  const shot = async (html, name) => { if (seen.has(html)) return seen.get(html); await pg.setContent(html, { waitUntil: 'load' }); await pg.screenshot({ path: path.join(out, name) }); seen.set(html, name); n++; return name; };
  let top = 0, prev = null;
  for (const bt of N.beats) {
    const id = bt.id; plan[id] = [];
    if (CARDS[id]) { const nm = await shot(CARDS[id], id + '_001.png'); plan[id].push({ file: nm, frames: null });
      const ck = await pg.evaluate(() => { const bad = Array.from(document.querySelectorAll('.col,.ttl,.t1,.t2,.k,.col p,.lines p,.big div')).filter(e => (e.classList.contains('col') && e.scrollHeight > e.clientHeight + 2) || e.getBoundingClientRect().bottom > 1080 - 150 || e.getBoundingClientRect().right > 1920 || e.getBoundingClientRect().left < 0).map(e => e.className + ' bottom=' + Math.round(e.getBoundingClientRect().bottom) + ' right=' + Math.round(e.getBoundingClientRect().right));
        const gl = document.querySelector('.glink'), lc = document.querySelector('.lic'), cols = Array.from(document.querySelectorAll('.col')), cb = cols.length ? Math.max(...cols.map(e => e.getBoundingClientRect().bottom)) : 0; if (gl) { const g = gl.getBoundingClientRect(), l = lc.getBoundingClientRect(); if (g.top < cb + 4 || l.bottom > 1076 || false) bad.push('glink/lic g.top=' + Math.round(g.top) + ' cols_bottom=' + Math.round(cb) + ' lic_bottom=' + Math.round(l.bottom)); }
        const w = Array.from(document.querySelectorAll('.glink,.lic,.t1')).map(e => { const r = document.createRange(); r.selectNodeContents(e); return Math.round(r.getBoundingClientRect().width); }); return { bad, w, cols_bottom: Math.round(cb) }; });
      const ov = ck.bad.length; if (ov) overflow++; console.log('§CARD beat=' + id + ' card overflow=' + ov + (ov ? ' ' + JSON.stringify(ck.bad) : '') + ' text widths(glink,lic,t1)=' + JSON.stringify(ck.w) + ' cols_bottom=' + ck.cols_bottom + ' (the caption band is the bottom 150 px)'); continue; }
    const FR = byStep[id]; if (!FR || !FR.length) throw new Error('no recording for beat ' + id);
    const sts = statesOf(id).map(stOf); if (!sts.length) throw new Error('no state for beat ' + id);
    let i = 0; const add = async (f, t, fr, key, cursor, s) => { const name = id + '_' + String(++i).padStart(3, '0') + '.png'; plan[id].push(Object.assign({ file: await shot(split(f, t, cursor, s), name), frames: fr }, key ? { key } : {})); if (key === 'k') keys++; if (key === 'r') rets++; fontsSeen.add(FONT); };
    const goTo = async (f, frames, key, cursor, last, s) => {   // the window follows the terminal; a jump down is scrolled, one row per SCROLLF frames; Ctrl-L (the screen cleared) jumps back
      const want = Math.max(0, used(f) - ROWS); if (want < top) top = want; while (top < want) { top++; scrolls++; await add(f, top, SCROLLF, null, cursor, s); } await add(f, top, last ? null : frames, key, cursor, s); };
    let lastK = null;
    for (let j = 0; j < FR.length; j++) { const f = FR[j];
      if (f.kind === 'k') { lastK = f; await goTo(f, 2, 'k', true, false, prev); }
      else if (f.kind === 'r') { await goTo(lastK, 8, 'r', false, false, prev); }
      else if (f.kind === 'a') { const want = Math.max(0, used(f) - ROWS); if (want < top) top = want; while (top < want) { top++; scrolls++; await add(f, top, SCROLLF, null, true, sts[0]); }   // the answer is on screen: the lower frame is now the picture of this beat
        for (let q = 0; q < sts.length; q++) await add(f, top, null, null, true, sts[q]); }
    }
    prev = sts[sts.length - 1]; console.log('§CARD beat=' + id + ' stills=' + plan[id].length + ' font=' + FONT + 'px rows_shown=' + ROWS + ' top_at_end=' + top + ' lower=' + sts.map(s => s.key).join('+') + ' typed="' + (F.typed[id] || '').slice(0, 90) + '"');
  }
  Object.keys(F.states).forEach(k => { const s = F.states[k]; if (s.card) return; const f2 = fitK(s); console.log('§CARD_Z state=' + k + ' zoom=' + (f2.k * 2).toFixed(2) + 'x over the page\'s CSS pixels, shown ' + Math.round(f2.w * f2.k) + 'x' + Math.round(f2.h * f2.k) + ' of ' + (1920 - 40) + 'x' + (LOW_H - 20) + ' available (fills ' + Math.round(100 * Math.max(f2.w * f2.k / 1880, f2.h * f2.k / 430)) + '%)'); });
  await b.close(); fs.writeFileSync(path.join(out, 'plan.json'), JSON.stringify(plan, null, 1));
  console.log('§CARD_T fonts=' + JSON.stringify([...fontsSeen]) + ' pty_cols=' + rec.cols + ' strip_cols=' + Math.floor((1920 - 2 * LEFT) / (FONT * CW)) + ' scroll_stills=' + scrolls + ' (one row every ' + SCROLLF + ' frames) in_depth=' + inDepth);
  console.log('§CARDS_DONE beats=' + Object.keys(plan).length + ' pngs=' + n + ' key_stills=' + keys + ' return_stills=' + rets + ' card_overflow=' + overflow);
  if (overflow || fontsSeen.size !== 1) process.exit(1);
})().catch(e => { console.error('§CARDS_FAIL ' + (e && e.stack || e)); process.exit(1); });
