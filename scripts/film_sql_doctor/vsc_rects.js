// ⚠ DO NOT REMOVE — SCOPE: Film 7 (FILM 7 RULE: shown + highlighted), step after vsc_shoot.sh: MEASURE the rectangle of the selected token in each editor still from its PIXELS (the `_m` still has the selection painted #FF00FF, the film uses the same-state still without it).
//   Writes out/vsc/rects.json {name: {x,y,w,h (window px), win:{w,h}, token, chars, charW}}. Checks (numeric): the calibration colour exists in `_m` and NOT in the film still; the height is one text line; the character width (w / token length) is the SAME for both tokens (a monospace
//   editor: if the box were not the token, the two widths per character would differ). §VSC_RECT lines; READ THEM.
'use strict';
const fs = require('fs'), path = require('path'), cp = require('child_process');
const V = path.join(__dirname, 'out', 'vsc'), log = fs.readFileSync(path.join(__dirname, 'out', 'vsc.log'), 'utf8'), res = {}; let bad = 0;
const sh = (a) => cp.spawnSync('convert', a, { encoding: 'utf8' }).stdout.trim();
['source', 'owner'].forEach((n) => {
  const facts = JSON.parse((new RegExp('§VSC_SHOT name=' + n + ' (\\{.*\\})').exec(log) || [0, '{}'])[1]), mp = path.join(V, n + '_m.png'), np = path.join(V, n + '.png');
  const t = sh([mp, '-fill', 'black', '+opaque', '#FF00FF', '-trim', '-format', '%w %h %X %Y', 'info:']).split(/\s+/).map(Number), dim = sh([np, '-format', '%w %h', 'info:']).split(/\s+/).map(Number);
  const cnt = (p) => Number(sh([p, '-fill', 'black', '+opaque', '#FF00FF', '-fill', 'white', '-opaque', '#FF00FF', '-format', '%[fx:mean*w*h]', 'info:']));
  const m = cnt(mp), c = cnt(np), r = { x: t[2], y: t[3], w: t[0], h: t[1], win: { w: dim[0], h: dim[1] }, token: facts.token, chars: facts.token.length, charW: +(t[0] / facts.token.length).toFixed(2), magenta_px: Math.round(m), magenta_px_in_film_still: Math.round(c), line_text: facts.line_text };
  const ok = m > 200 && c === 0 && r.h >= 16 && r.h <= 60 && r.w > 40; if (!ok) bad++; res[n] = r; console.log('§VSC_RECT name=' + n + ' rect=' + JSON.stringify({ x: r.x, y: r.y, w: r.w, h: r.h }) + ' window=' + dim.join('x') + ' token=' + facts.token + ' charW=' + r.charW + ' magenta_px=' + r.magenta_px + ' in_film_still=' + r.magenta_px_in_film_still + ' verdict=' + (ok ? 'PASS' : 'FAIL'));
});
const cw = [res.source, res.owner].map((r) => r && r.charW), same = cw[0] && cw[1] && Math.abs(cw[0] - cw[1]) <= 1.0; if (!same) bad++;
console.log('§VSC_RECT char_width source=' + cw[0] + ' owner=' + cw[1] + ' same_within_1px=' + !!same + ' (the box spans the token, not a guess)');
fs.writeFileSync(path.join(V, 'rects.json'), JSON.stringify(res, null, 1)); console.log('§VSC_RECT_DONE bad=' + bad + ' VERDICT ' + (bad ? 'FAIL' : 'PASS')); process.exit(bad ? 1 : 0);
