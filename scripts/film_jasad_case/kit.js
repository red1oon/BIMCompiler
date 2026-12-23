// ⚠ DO NOT REMOVE — FILM 11 card toolkit (prompts/FILM_IMMERSIVE_SOFTWARE.md "# FILM 11", three directions: illustrated; the course book tour; FROM A DEV'S POINT OF VIEW). The stage is the developer's REAL screen (the VS Code
// stills, 1:1, title bar cut off; the real book's stills). A drawn illustration never stands alone: it carries an ENLARGED CROP of the real screen it explains, with lines from the crop into the drawing. One colour law:
// ORANGE writes · BLUE reads · GREEN proved / the same · RED refused / fails. Header: what is on screen (left) and the progress strip Look · Keep · Write · Prove (right). Caption bar under the stage. Bottom 240 px: captions.
'use strict';
const fs = require('fs'), path = require('path'), OUT = path.join(__dirname, 'out');
const O = '#e0843a', B = '#4a9be8', G = '#4ade80', R = '#FF6B78', W = '#F3EEE8', DIM = '#94a3b8', MONO = "'DejaVu Sans Mono',monospace";
const HEAD = 44, STAGE = 766, CUT = 34;   // the VS Code title bar, cut off every editor still
const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const pics = {}, img = f => pics[f] || (pics[f] = 'file://' + f);
const stillPath = (name, dir) => path.join(OUT, dir || '', 'stills', name + '.png');
const bookPath = name => path.join(OUT, 'book', name + '.png');
const CSS = `*{box-sizing:border-box;margin:0;padding:0} body{width:1920px;height:1080px;background:#0b0f17;color:${W};font-family:'DejaVu Sans',sans-serif;overflow:hidden;position:relative}
.hd{position:absolute;left:0;top:0;width:1920px;height:${HEAD}px;background:#111827;border-bottom:2px solid #334155} .tag{position:absolute;left:16px;top:8px;font-size:19px;font-weight:700;letter-spacing:2px;color:#0b0f17;background:${W};padding:2px 14px;border-radius:4px}
.steps{position:absolute;right:16px;top:7px;display:flex;gap:8px} .st{font-size:20px;font-weight:700;letter-spacing:1px;padding:2px 20px;border-radius:14px;border:2px solid #475569;color:${DIM}} .st.on{background:${W};border-color:${W};color:#0b0f17}
.stage{position:absolute;left:0;top:${HEAD}px;width:1920px;height:${STAGE}px;overflow:hidden;background:#10161f} .stage>img{position:absolute;left:0} .stage>svg{position:absolute;left:0;top:0;pointer-events:none}
.bar{position:absolute;left:0;top:${HEAD + STAGE}px;width:1920px;height:30px;background:#1e293b;color:#cbd5e1;font-size:18px;line-height:30px;padding:0 24px;white-space:nowrap;overflow:hidden} .bar b{color:#fff}
.m{font-family:${MONO}} .o{color:${O}} .b{color:${B}} .g{color:${G}} .r{color:${R}} .dim{color:${DIM}}
.zl{position:absolute;font-size:16px;color:${DIM};letter-spacing:1px} .zoom{position:absolute;overflow:hidden;border:3px solid #64748b;border-radius:8px;background:#181818} .zoom img{position:absolute;max-width:none}
.hl{position:absolute;border:4px solid;border-radius:6px} .box{position:absolute;border:3px solid #475569;border-radius:12px;background:#0f172a;padding:10px 18px;white-space:nowrap} .t{position:absolute;white-space:nowrap}
.leg{position:absolute;right:24px;bottom:6px;font-size:17px;color:${DIM};white-space:nowrap} .leg i{display:inline-block;width:14px;height:14px;border-radius:3px;margin:0 6px 0 18px;vertical-align:-2px} .legend-big{font-size:22px}
.ch{text-align:center;margin-top:250px} .k{font-size:34px;color:${R};letter-spacing:6px} .t1{font-size:76px;font-weight:700;margin-top:26px;line-height:1.2} .s{font-size:34px;color:#cbd5e1;margin-top:34px} .c{font-size:23px;color:${DIM};margin-top:56px}`;
const STEPS = ['Look', 'Keep', 'Write', 'Prove'];
const page = inner => `<!doctype html><html><head><meta charset="utf-8"><style>${CSS}</style></head><body>${inner}</body></html>`;
const frame = (stage, o) => page(`<div class="hd"><span class="tag">${o.tag}</span>${o.step ? '<div class="steps">' + STEPS.map(s => `<span class="st${s === o.step ? ' on' : ''}">${s}</span>`).join('') + '</div>' : ''}</div><div class="stage" id="stage">${stage}</div><div class="bar">${o.bar || ''}</div>`);
const TAG = { vsc: 'THE REAL VS CODE', book: 'THE REAL COURSE BOOK', draw: 'A DRAWN PANEL · over the real screen', drawOnly: 'A DRAWN PANEL · its words are the diff\'s, the record\'s and the engine\'s', card: 'A CARD' };
const rect = (b, c, pad, w) => { pad = pad == null ? 4 : pad; return `<rect x="${b[0] - pad}" y="${b[1] - pad}" width="${b[2] - b[0] + 2 * pad}" height="${b[3] - b[1] + 2 * pad}" rx="7" fill="none" stroke="${c}" stroke-width="${w || 4}"/>`; };
// ---- where a label may stand: only where the still's own pixels hold no text -----------------------------------------------------------------------------------------------------
const gray = new Map(), grayOf = f => { if (!gray.has(f)) { const b = fs.readFileSync(f), w = b.readUInt32BE(16), h = b.readUInt32BE(20); gray.set(f, { w, h, p: require('child_process').execFileSync('convert', [f, '-colorspace', 'gray', '-depth', '8', 'gray:-'], { maxBuffer: 1 << 26 }) }); } return gray.get(f); };
/** share of the rectangle's pixels that differ from its own most common shade: 0 = empty background, text raises it */
function ink(f, r) { const g = grayOf(f), hist = new Array(256).fill(0); let n = 0; for (let y = Math.max(0, r[1] | 0); y < Math.min(g.h, r[3]); y++) for (let x = Math.max(0, r[0] | 0); x < Math.min(g.w, r[2]); x++) { hist[g.p[y * g.w + x]]++; n++; } if (!n) return 1; let m = 0; for (let v = 1; v < 256; v++) if (hist[v] > hist[m]) m = v; let off = 0; for (let v = 0; v < 256; v++) if (Math.abs(v - m) > 28) off += hist[v]; return off / n; }
const INK = 0.004, overlaps = (a, b) => a[0] < b[2] && b[0] < a[2] && a[1] < b[3] && b[1] < a[3];
const labels = [], quotes = [];
function place(f, box, w, at, cut, taken) {
  const h = 36, cx = (box[0] + box[2]) / 2, cy = (box[1] + box[3]) / 2, around = { right: [box[2] + 16, cy - h / 2], left: [box[0] - w - 16, cy - h / 2], below: [box[0], box[3] + 14], above: [box[0], box[1] - h - 14] };
  const cand = [at, 'right', 'below', 'above', 'left'].filter(Boolean).map(k => around[k]);
  const far = []; for (let y = cut + 6; y < cut + STAGE - h - 6; y += 22) for (let x = 8; x < 1912 - w; x += 40) far.push([x, y]);
  far.sort((p, q) => Math.hypot(p[0] + w / 2 - cx, (p[1] + h / 2 - cy) * 2) - Math.hypot(q[0] + w / 2 - cx, (q[1] + h / 2 - cy) * 2));
  for (const [x, y] of cand.concat(far)) { const r = [Math.round(x), Math.round(y), Math.round(x + w), Math.round(y + h)]; if (r[0] < 4 || r[2] > 1916 || r[1] < cut + 2 || r[3] > cut + STAGE - 2) continue; if (taken.some(t => overlaps(r, t))) continue; if (ink(f, [r[0] - 3, r[1] - 3, r[2] + 3, r[3] + 3]) < INK) return r; }
  throw new Error('no empty place for a label beside ' + JSON.stringify(box) + ' on ' + path.basename(f));
}
const chipSvg = (x, y, text, c) => `<rect x="${x}" y="${y}" width="${Math.round(text.length * 13.2 + 30)}" height="36" rx="18" fill="${c}"/><text x="${x + 15}" y="${y + 25}" font-size="22" font-weight="700" fill="#0b0f17" font-family="DejaVu Sans">${esc(text)}</text>`;
const used = [];
/** The real screen: a still 1:1 with marks placed from the screen's own layout. ann = [{ box:[l,t,r,b] in still pixels, c, label, at, under }] — `under` = a bar below the words (covers no character) */
function real(o) {
  const cut = o.file ? 0 : CUT, f = o.file || stillPath(o.still, o.dir);
  let svg = ''; const taken = (o.ann || []).map(a => { if (!a.box) throw new Error('a mark with no place on ' + path.basename(f)); return a.box; });
  (o.ann || []).forEach(a => { used.push({ file: f, box: a.box }); const c = a.c || W, b = a.box;
    svg += a.under ? `<rect x="${b[0]}" y="${b[3] - cut - 2}" width="${b[2] - b[0]}" height="5" fill="${c}"/>` : rect([b[0], b[1] - cut, b[2], b[3] - cut], c, a.pad, a.w);
    if (a.label) { const w = Math.round(a.label.length * 13.2 + 30), r = place(f, b, w, a.at, cut, taken); taken.push(r); labels.push({ file: f, rect: r, text: a.label });
      const mx = Math.max(b[0], Math.min(b[2], (r[0] + r[2]) / 2)), my = Math.max(b[1], Math.min(b[3], (r[1] + r[3]) / 2)); if (Math.hypot(mx - (r[0] + r[2]) / 2, my - (r[1] + r[3]) / 2) > w / 2 + 40) svg += `<line x1="${(r[0] + r[2]) / 2}" y1="${(r[1] + r[3]) / 2 - cut}" x2="${mx}" y2="${my - cut}" stroke="${c}" stroke-width="3" stroke-dasharray="7 6"/>`;
      svg += chipSvg(r[0], r[1] - cut, a.label, c); } });
  return frame(`<img src="${img(f)}" style="top:${-cut}px;width:1920px"><svg width="1920" height="${STAGE}" xmlns="http://www.w3.org/2000/svg">${svg}</svg>`, { tag: o.tag || TAG.vsc, step: o.step, bar: o.bar });
}
/** a text drawn in an illustration as coming from the screen or a log: cards.js checks it really stands in that source */
function quote(text, source) { quotes.push({ text: String(text), source: String(source) }); return String(text); }
/** the full screen grown towards the rows that matter (k = 0..1) */
function growStill(o) { const f = stillPath(o.still, o.dir), t = o.target, sT = Math.min(1.9, 1880 / (t[2] - t[0] + 40), 700 / (t[3] - t[1] + 40)), s = 1 + (Math.max(1, sT) - 1) * o.k;
  const cx = (t[0] + t[2]) / 2, cy = (t[1] + t[3]) / 2, tx = (960 - cx) * o.k, ty = (STAGE / 2 + CUT - cy) * o.k, x = 960 - 960 * s + tx - (s - 1) * (cx - 960) * o.k, y = -CUT;
  const left = Math.min(0, Math.max(1920 - 1920 * s, (1 - o.k) * 0 + o.k * (960 - cx * s))), top = Math.min(0, Math.max(STAGE - 800 * s, -CUT * (1 - o.k) + o.k * (STAGE / 2 - cy * s)));
  return frame(`<img src="${img(f)}" style="left:${left}px;top:${top}px;width:${1920 * s}px">`, { tag: TAG.vsc, step: o.step, bar: 'the lines that matter' }); }
/** the rows that matter, enlarged: each screen row cut into pieces that fit, stacked, with bars under the words being spoken about. rows = [{t, r}] from the still's own screen text */
function zoomRows(o) {
  const f = stillPath(o.still, o.dir), MAXC = o.maxc || 82, pieces = [];
  o.rows.forEach((row, ri) => { const t = row.t, cw = (row.r[2] - row.r[0]) / t.length; let a = 0;
    while (a < t.length) { let b = row.whole ? t.length : Math.min(t.length, a + MAXC); if (b < t.length) { const sp = Math.max(t.lastIndexOf(' ', b), t.lastIndexOf('|', b)); if (sp > a + 30) b = sp + 1; } pieces.push({ ri, a, b, cw, row }); a = b; } });
  const maxPx = Math.max(...pieces.map(p => (p.b - p.a) * p.cw)) + 16, rh = o.rows[0].r[3] - o.rows[0].r[1], need = (o.labels || []).length * 62 + 40;
  const s = Math.min(2.4, 1810 / maxPx, (STAGE - need - 60) / (pieces.length * (rh + 7))), H = rh * s, gap = 7 * s;
  const total = pieces.length * (H + gap); let y = Math.max(24, (STAGE - total - need) / 2), html = '';
  const x0 = Math.round((1920 - maxPx * s) / 2);
  pieces.forEach(p => { const w = (p.b - p.a) * p.cw + 2, left = p.row.r[0] + p.a * p.cw - 1, cont = p.a > 0;
    html += (cont ? `<div class="t" style="left:${x0 - 44}px;top:${y + 2}px;font-size:${Math.round(H * 0.6)}px;color:${DIM}">↳</div>` : '') + `<div style="position:absolute;left:${x0}px;top:${y}px;width:${w * s}px;height:${H}px;overflow:hidden;background:#181818"><img src="${img(f)}" style="position:absolute;max-width:none;left:${-left * s}px;top:${-p.row.r[1] * s}px;width:${1920 * s}px"></div>`;
    (o.marks || []).forEach(m => { if (!m.row.test(p.row.t)) return; const g = m.re.exec(p.row.t); if (!g) return; const i = Math.max(p.a, g.index), j = Math.min(p.b, g.index + g[0].length); if (j <= i) return; html += `<div style="position:absolute;left:${x0 + (1 + (i - p.a) * p.cw) * s}px;top:${y + H - 1}px;width:${(j - i) * p.cw * s}px;height:6px;background:${m.c}"></div>`; });
    y += H + gap; });
  (o.marks || []).forEach(m => { if (!o.rows.some(r => m.row.test(r.t) && m.re.test(r.t))) throw new Error('mark ' + m.re + ' finds nothing on ' + o.still); });
  y += 26; (o.labels || []).forEach(l => { html += `<div class="t" style="left:${x0}px;top:${y}px;font-size:34px;font-weight:700;color:#0b0f17;background:${l[1]};padding:4px 22px;border-radius:26px">${esc(l[0])}</div>`; y += 62; });
  return frame(html, { tag: 'THE REAL VS CODE · enlarged', step: o.step, bar: o.bar });
}
/** the same rows as an enlarged crop at the top of a drawn panel */
function rowsZoom(still, rows, o) { o = o || {}; const u = union(...rows.map(r => r.r)); return Object.assign({ still, region: [u[0] - 6, u[1] - 4, u[2] + 10, u[3] + 4], hl: [] }, o); }
/**
 * A drawn illustration anchored to the real screen: zoom = [{ still|file, dir, region:[x0,y0,x1,y1] in still pixels, hl:[{id, box, c}], max (scale), y }] enlarged crops stacked at the top,
 * then the drawing (absolute html in stage coordinates), then lines from id to id: links = [[from, to, colour, 'down'|'side'|'up']].
 */
function illus(o) {
  let y = 26, html = '', h;
  (o.zoom || []).forEach((z, i) => {
    const r = z.region, rw = r[2] - r[0], rh = r[3] - r[1], s = Math.min(z.max || 1.6, (z.w || 1840) / rw, (z.h || 190) / rh), w = Math.round(rw * s), x = z.x != null ? z.x : Math.round((1920 - w) / 2); h = Math.round(rh * s);
    const zy = z.y != null ? z.y : y, f = z.file || stillPath(z.still, z.dir), dims = fs.readFileSync(f).readUInt32BE(16);
    html += `<div class="zl" style="left:${x}px;top:${zy - 21}px">${z.label || '▼ enlarged from the real screen'}</div><div class="zoom" style="left:${x}px;top:${zy}px;width:${w + 6}px;height:${h + 6}px"><img src="${img(f)}" style="left:${-r[0] * s}px;top:${-r[1] * s}px;width:${dims * s}px"></div>`;
    (z.hl || []).forEach(k => { const b = k.box; html += `<div class="hl" id="${k.id}" style="border-color:${k.c};left:${x + 3 + (b[0] - r[0]) * s - 4}px;top:${zy + 3 + (b[1] - r[1]) * s - 3}px;width:${(b[2] - b[0]) * s + 8}px;height:${(b[3] - b[1]) * s + 6}px"></div>`; });
    y = zy + h + 36;
  });
  html += o.draw(y);
  const links = o.links || [];
  html += `<svg id="ln" width="1920" height="${STAGE}" xmlns="http://www.w3.org/2000/svg"></svg><script>(function(){var L=${JSON.stringify(links)},svg=document.getElementById('ln'),low=document.getElementById('stage').getBoundingClientRect();
function box(id){var e=document.getElementById(id);if(!e)return null;var r=e.getBoundingClientRect();return{l:r.left-low.left,r:r.right-low.left,t:r.top-low.top,b:r.bottom-low.top,cx:(r.left+r.right)/2-low.left,cy:(r.top+r.bottom)/2-low.top};}
var n=0,miss=0;L.forEach(function(k){var a=box(k[0]),b=box(k[1]);if(!a||!b){miss++;return;}var x1,y1,x2,y2,d;if(k[3]==='side'){var right=b.cx>a.cx;x1=right?a.r+3:a.l-3;x2=right?b.l-3:b.r+3;y1=a.cy;y2=b.cy;var m=(x1+x2)/2;d='M'+x1+','+y1+' C'+m+','+y1+' '+m+','+y2+' '+x2+','+y2;}else{var up=k[3]==='up';x1=a.cx;y1=up?a.t-2:a.b+2;x2=b.cx;y2=up?b.b+2:b.t-2;var my=(y1+y2)/2;d='M'+x1+','+y1+' C'+x1+','+my+' '+x2+','+my+' '+x2+','+y2;}
n++;svg.innerHTML+='<path d="'+d+'" fill="none" stroke="'+k[2]+'" stroke-width="4" stroke-linecap="round"/><circle cx="'+x1+'" cy="'+y1+'" r="6" fill="'+k[2]+'"/><circle cx="'+x2+'" cy="'+y2+'" r="6" fill="'+k[2]+'"/>';});document.body.setAttribute('data-lines',n);document.body.setAttribute('data-miss',miss);})();</script>`;
  if (o.legend) html += `<div class="leg legend-big" style="left:24px;right:auto"><i style="background:${O}"></i>writes<i style="background:${B}"></i>reads<i style="background:${G}"></i>proved, the same<i style="background:${R}"></i>refused, fails</div>`;
  else html += `<div class="leg"><i style="background:${O}"></i>writes<i style="background:${B}"></i>reads<i style="background:${G}"></i>same<i style="background:${R}"></i>fails</div>`;
  return frame(html, { tag: o.tag || TAG.draw, step: o.step, bar: o.bar });
}
const union = (...bs) => { bs = bs.filter(Boolean); return [Math.min(...bs.map(b => b[0])), Math.min(...bs.map(b => b[1])), Math.max(...bs.map(b => b[2])), Math.max(...bs.map(b => b[3]))]; };
const grow = (b, x, y) => [Math.max(0, b[0] - x), Math.max(0, b[1] - (y == null ? x : y)), Math.min(1920, b[2] + x), b[3] + (y == null ? x : y)];
const full = inner => page(inner);
module.exports = { used, labels, quotes, quote, ink, INK, growStill, zoomRows, rowsZoom, OUT, O, B, G, R, W, DIM, MONO, HEAD, STAGE, CUT, esc, real, illus, union, grow, full, page, stillPath, bookPath, TAG };
