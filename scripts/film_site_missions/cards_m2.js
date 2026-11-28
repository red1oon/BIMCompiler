// ⚠ DO NOT REMOVE — FILM-M2 cover card + last card (FILM_NARRATION.md: cover = the two-colour chapter card; last card = prior art · credentials · measured cost · guide link). READ <rec>/cards/cards.log.
// Every line of the last card comes from the recording's logs (what you saw, measured cost), a cited file (prior art) or MOBILE_PERF.md (credentials); a row whose source is missing is LEFT OFF (§CARD_ROW_DROPPED).
// "What you saw" lists ONLY beats that are in the film (ok=true); beats that are not are listed as "not in this cut" with the log line that says why.
// Run: node cards_m2.js <rec dir>      (reads rec.json, evidence.log, record.log; writes <rec>/cards/cover.png, last.png, last.json, cards.log)
'use strict';
const C = require('./common.js'), SRC = require('./m2_sources.js'), { chromium } = require(C.NM + 'playwright');
const REC = C.path.resolve(process.argv[2] || '.'), OUT = C.path.join(REC, 'cards'); C.fs.mkdirSync(OUT, { recursive: true });
const LOG = []; const say = s => { LOG.push(s); console.log(s); };
const rd = f => { try { return C.fs.readFileSync(C.path.join(REC, f), 'utf8'); } catch (e) { return ''; } }, EV = rd('evidence.log'), RL = rd('record.log'), J = JSON.parse(rd('rec.json') || '{"beats":[]}');
const okB = id => (J.beats.find(b => b.id === id) || {}).ok === true, g = (t, re, i) => { const m = re.exec(t); return m ? m[i || 1] : null; }, esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;');
const CSS = `*{box-sizing:border-box;margin:0;padding:0} body{width:1920px;height:1080px;background:#0b0f17;color:#F3EEE8;font-family:'DejaVu Sans',sans-serif;overflow:hidden;position:relative}
.k{font-size:34px;color:#FF6B78;letter-spacing:6px;white-space:pre} .t1{font-size:92px;font-weight:700;margin-top:18px;line-height:1.15} .s{font-size:38px;line-height:1.35;color:#cbd5e1;margin:26px auto 0;max-width:1300px}
.ch{position:absolute;left:160px;width:1600px;top:0;height:1080px;display:flex;flex-direction:column;justify-content:center;text-align:center}
.lc{padding:96px 56px 0} .lc h1{font-size:38px} .lc h1 span{color:#FF6B78} .cols{display:grid;grid-template-columns:580px 580px 560px;gap:34px;margin-top:20px}
.col h2{font-size:20px;color:#94a3b8;letter-spacing:2px;text-transform:uppercase;margin-bottom:8px} .r{font-size:19px;line-height:1.27;padding:5px 0;border-top:1px solid #334155;overflow-wrap:anywhere} .r b{color:#7dd3fc} .r i{color:#fbbf24;font-style:normal}
.cr{position:absolute;left:56px;bottom:190px;font-size:17px;color:#94a3b8;width:1800px;line-height:1.4}`;
const page = inner => `<!doctype html><html><head><meta charset="utf-8"><style>${CSS}</style></head><body>${inner}</body></html>`;
const miss = what => { say('§CARD_ROW_DROPPED ' + what); return null; };
const saw = [], notIn = [];
{ const a = g(EV, /scene=2 beat=ask §TOOLBAR_REQUESTS popup .* active=(\d+) inactive=(\d+) .* items=(\[.*\])/, 0), b0 = /scene=2 beat=ask §TOOLBAR_REQUESTS popup .* active=(\d+) inactive=(\d+) .* items=(\[.*\])/.exec(EV);
  saw.push(okB('ask') && b0 ? '<b>The project, before</b><br>More › Check Requests on the project: <i>active=' + b0[1] + ' inactive=' + b0[2] + '</i>, offers only ' + esc(b0[3]) + ' (<i>§TOOLBAR_REQUESTS popup</i>)' : miss('saw: ask'));
  const nw = /scene=3 beat=new §TOOLBAR_REQUESTS open entry=new window=(\d+) .*"c_project_id":(\d+)/.exec(EV), fl = /§M2_FIELDS type="([^"]+)" product="([^"]+)" response="([^"]+)" project="([^"]+)"/.exec(EV), sv = (EV.match(/beat=(save|b2) §CRUD-PERSIST key=r_request .* op=CRUD_CREATE/g) || []).length;
  saw.push(okB('new') && okB('fill') && okB('save') && nw && fl ? '<b>A request, from the project</b><br>Create New Request opened window <i>' + nw[1] + '</i> already linked to the project (<i>c_project_id=' + nw[2] + '</i>); type ' + esc(fl[1]) + ', product ' + esc(fl[2]) + ', standard response ' + esc(fl[3]) + '; saved (<i>§CRUD-PERSIST … CRUD_CREATE</i> x' + sv + ') with status New' : miss('saw: new/fill/save'));
  const b2 = /beat=b2 §TOOLBAR_REQUESTS popup .* active=(\d+) inactive=(\d+) .* items=(\[.*\])/.exec(EV);
  saw.push(okB('b2') && b2 ? '<b>Another request</b><br>the project now counts <i>active=' + b2[1] + '</i>: ' + esc(b2[3]) : miss('saw: b2'));
  const bw = /^§BOOT_WEIGHT eager_bytes=(\d+) eager_MB=([\d.]+) tags=(\d+)/m.exec(EV.replace(/scene=\d+ beat=\w+ /g, '')), bc = /§M2_BOOTCHK tool_eager_bytes=(\d+) phone_page_script_bytes=(\d+) tags=(\d+) page_fetched_tags=(\d+) page_other_scripts=(\d+) /.exec(EV), gt = /§M2_GATES merged_gate_groups=(\S+)/.exec(EV);
  saw.push(okB('light') && bw && bc && gt ? '<b>The lighter phone</b><br>start-up scripts <i>eager_MB=' + bw[2] + '</i> (' + bw[1] + ' bytes, ' + bw[3] + ' tags); the phone page really fetched <i>' + bc[2] + '</i> bytes of those (<i>equal</i>); gated groups merged: ' + esc(gt[1].replace(/,/g, ', ')) : miss('saw: light'));
  require('./narr_m2.js').beats({}).filter(b => b.scene && !okB(b.id)).forEach(b => notIn.push(b)); }
const blocks = (RL.match(/§M2_BLOCK prepare_line=.*/g) || []).map(x => x.slice(0, 300));
const prior = [], creds = [];
for (const r of SRC.verifyPrior(SRC.PRIOR)) { if (r.ok) { prior.push('<b>' + esc(r.it.name) + '</b> <i>(read ' + r.read + ', line ' + r.line + ')</i><br>' + esc(r.it.does) + '<br><i>→ ' + esc(r.it.took) + '</i>'); say('§PRIOR_ROW ok name="' + r.it.name + '" cited=' + C.path.basename(r.it.file) + ':' + r.line + ' read=' + r.read); } else say('§CARD_ROW_DROPPED prior art "' + r.it.name + '": ' + r.why); }
const states = SRC.prStates([...SRC.CREDS.map(c => c.pr), ...SRC.PLAIN_PRS.map(c => c.pr)]); say('§PR_STATES ' + JSON.stringify(states));
const vc = SRC.verifyCreds(SRC.CREDS, states), okC = vc.filter(v => v.ok);
vc.forEach(v => say(v.ok ? '§CRED_ROW ok #' + v.c.pr + ' ' + v.c.witness + ' MOBILE_PERF.md:' + v.line : '§CARD_ROW_DROPPED credential #' + v.c.pr + ': ' + v.why));
if (okC.length) creds.push('<b>bim-ootb merged</b><br>' + okC.map(v => '#' + v.c.pr).join(' ') + ' <i>(state read from GitHub)</i>');
if (okC.length) creds.push('<b>Witnessed</b> (MOBILE_PERF.md)<br>' + okC.map(v => esc(v.c.witness) + ' <i>' + v.c.verdict + '</i> #' + v.c.pr).join(' · '));
SRC.PLAIN_PRS.forEach(p => { if (states[p.pr] === 'MERGED') creds.push('<b>#' + p.pr + '</b> ' + esc(p.what)); else say('§CARD_ROW_DROPPED PR #' + p.pr + ' state=' + states[p.pr]); });
creds.push('<b>Guide</b><br>' + esc(SRC.GUIDE));
(async () => {
  const br = await chromium.launch({ args: ['--disable-gpu'] }), pg = await br.newPage({ viewport: { width: 1920, height: 1080 } });
  const measure = kind => pg.evaluate(kind => { const R = e => e.getBoundingClientRect(); let over = 0, why = '';
    if (kind === 'last') { const wide = Array.from(document.querySelectorAll('.r, .col, .lc h1, .cr')).reduce((w, e) => Math.max(w, e.scrollWidth - e.clientWidth, R(e).right - 1920 + 56, 56 - R(e).left), 0);
      const colB = Math.max(...Array.from(document.querySelectorAll('.col')).map(c => R(c).bottom)), crT = R(document.querySelector('.cr')).top, h1T = R(document.querySelector('.lc h1')).top;
      over = Math.max(h1T < 80 ? 80 - h1T : 0, colB - (1080 - 170), colB + 6 - crT, R(document.querySelector('.cr')).bottom - (1080 - 170), wide); why = 'cols_bottom=' + colB.toFixed(0) + ' credit_top=' + crT.toFixed(0) + ' wide=' + wide.toFixed(1); }
    else { const ch = document.querySelector('.ch'), kids = Array.from(ch.children).map(R); let ov = 0; for (let i = 1; i < kids.length; i++) ov = Math.max(ov, kids[i - 1].bottom - kids[i].top);
      const sideL = Math.min(...kids.map(r => r.left)), sideR = Math.max(...kids.map(r => r.right)), wT = Array.from(ch.querySelectorAll('.t1, .s, .k')).reduce((w, e) => Math.max(w, e.scrollWidth - e.clientWidth), 0);
      over = Math.max(ov, 120 - sideL, sideR - 1800, wT, Math.max(...kids.map(r => r.bottom)) - 1000, 80 - Math.min(...kids.map(r => r.top))); why = 'lines=' + kids.length + ' left=' + sideL.toFixed(0) + ' right=' + sideR.toFixed(0); }
    return { over, why }; }, kind);
  const K = SRC.COVER; await pg.setContent(page('<div class="ch"><div class="k">' + esc(K.kicker) + '</div><div class="t1">' + esc(K.title) + '</div><div class="s">' + esc(K.sub) + '</div></div>'), { waitUntil: 'load' });
  const mc = await measure('cover'); await pg.screenshot({ path: C.path.join(OUT, 'cover.png') }); const bg = await pg.evaluate(() => getComputedStyle(document.body).backgroundColor), imgs = await pg.evaluate(() => document.images.length);
  say('§CARD kind=cover kicker="' + K.kicker + '" title="' + K.title + '" sub="' + K.sub + '" background=' + bg + ' images_behind=' + imgs + ' ' + mc.why + ' overflow_px=' + Math.max(0, mc.over).toFixed(1) + ' ' + (mc.over > 0 ? 'TOO-TALL' : 'OK'));
  const col = (h, rs) => '<div class="col"><h2>' + h + '</h2>' + rs.map(r => '<div class="r">' + r + '</div>').join('') + '</div>';
  const notInRow = notIn.length ? '<b>Not in this cut</b> (no evidence line, so not shown): scenes ' + [...new Set(notIn.map(b => b.scene))].join(', ') + (blocks.length ? '<br>scene 5 stopped at the viewer: <i>' + esc(blocks[0].replace(/^§M2_BLOCK prepare_line=/, '').replace(/ start=.*$/, '')) + '</i> while the ERP page holds the two requests it saved: the two keep their requests in different stores' : '') : null;
  const cost = 'Pictures: the real ERP page and viewer (bim-ootb ' + esc(J.head ? J.head.slice(0, 8) : '?') + ') recorded headless on the CPU, never a drawing · the two panes were recorded in sequence, not live-linked · voices: Kokoro, run locally · key sounds: eklee / qubodup, OpenGameArt "Single Key Press Sounds", CC BY 3.0';
  await pg.setContent(page('<div class="lc"><h1>What you saw, <span>what it borrows</span>, who stands behind it</h1><div class="cols">' + col('what you saw', saw.filter(Boolean).concat(notInRow ? [notInRow] : [])) + col('prior art', prior) + col('credentials', creds) + '</div><div class="cr">' + cost + '</div></div>'), { waitUntil: 'load' });
  const mk = await measure('last'); await pg.screenshot({ path: C.path.join(OUT, 'last.png') });
  say('§CARD kind=last rows_saw=' + saw.filter(Boolean).length + ' not_in_cut=' + notIn.length + ' prior_art=' + prior.length + '/' + SRC.PRIOR.length + ' credential_rows=' + creds.length + ' witnessed=' + okC.length + '/' + SRC.CREDS.length + ' ' + mk.why + ' overflow_px=' + Math.max(0, mk.over).toFixed(1) + ' ' + (mk.over > 0 ? 'TOO-TALL' : 'OK'));
  const text = await pg.evaluate(() => Array.from(document.querySelectorAll('.r, h1, .cr')).map(e => e.innerText.replace(/\s+/g, ' ').trim()));
  C.fs.writeFileSync(C.path.join(OUT, 'last.json'), JSON.stringify({ saw: saw.filter(Boolean), prior, creds, text, guide: SRC.GUIDE, notIn: notIn.map(b => b.id) }, null, 1)); await br.close();
  const bad = (mc.over > 0 ? 1 : 0) + (mk.over > 0 ? 1 : 0); say('§CARDS_DONE cover=' + C.path.join(OUT, 'cover.png') + ' last=' + C.path.join(OUT, 'last.png') + ' too_tall=' + bad + ' ' + (bad ? 'FAIL' : 'OK'));
  C.fs.writeFileSync(C.path.join(OUT, 'cards.log'), LOG.join('\n') + '\n'); process.exit(bad ? 1 : 0);
})().catch(e => { say('§CARDS_FAIL ' + (e && e.stack || e)); C.fs.writeFileSync(C.path.join(OUT, 'cards.log'), LOG.join('\n') + '\n'); process.exit(1); });
