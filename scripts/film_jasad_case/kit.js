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
const TAG = { vsc: 'THE REAL VS CODE', book: 'THE REAL COURSE BOOK', draw: 'A DRAWN PANEL · over the real screen', card: 'A CARD' };
const rect = (b, c, pad, w, dash) => { pad = pad == null ? 5 : pad; return `<rect x="${b[0] - pad}" y="${b[1] - pad}" width="${b[2] - b[0] + 2 * pad}" height="${b[3] - b[1] + 2 * pad}" rx="7" fill="none" stroke="${c}" stroke-width="${w || 4}"/>`; };
const chip = (x, y, text, c) => { const w = text.length * 11.6 + 26; return `<rect x="${x}" y="${y}" width="${w}" height="30" rx="15" fill="${c}"/><text x="${x + 13}" y="${y + 21}" font-size="18" font-weight="700" fill="#0b0f17" font-family="DejaVu Sans">${esc(text)}</text>`; };
/** The real screen: a still 1:1 with boxes placed from the DOM's own layout. ann = [{ box:[l,t,r,b] in still pixels, c, label, at: 'right'|'left'|'above'|'below' }] */
const used = [];
function real(o) {
  const cut = o.file ? 0 : CUT, f = o.file || stillPath(o.still, o.dir);
  let svg = '';
  (o.ann || []).forEach(a => { used.push({ file: f, box: a.box }); const b = [a.box[0], a.box[1] - cut, a.box[2], a.box[3] - cut], c = a.c || W; svg += rect(b, c, a.pad, a.w);
    if (a.label) { const w = a.label.length * 11.6 + 26, at = a.at || 'right'; let x = at === 'right' ? b[2] + 14 : at === 'left' ? b[0] - w - 14 : b[0], y = at === 'above' ? b[1] - 42 : at === 'below' ? b[3] + 12 : (b[1] + b[3]) / 2 - 15; x = Math.max(6, Math.min(1914 - w, x)); svg += chip(x, y, a.label, c); } });
  return frame(`<img src="${img(f)}" style="top:${-cut}px;width:1920px"><svg width="1920" height="${STAGE}" xmlns="http://www.w3.org/2000/svg">${svg}</svg>`, { tag: o.tag || TAG.vsc, step: o.step, bar: o.bar });
}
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
module.exports = { used, OUT, O, B, G, R, W, DIM, MONO, HEAD, STAGE, CUT, esc, real, illus, union, grow, full, page, stillPath, bookPath, TAG };
