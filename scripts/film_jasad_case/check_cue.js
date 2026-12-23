// ⚠ DO NOT REMOVE — FILM 11 check (c): every voice line is HEARD while its own picture is on screen. Read from the FINAL subtitle times of the voiced film (work/fit/en.ass), the picture actually encoded (rec/list.txt, the concat
// list with each still's duration) and the plan (which still shows which picture). Also: the lines that report a result are spoken over that real screen. Planted control: the same judge with one beat's pictures swapped must FAIL.
// Writes §CUE lines and §CUECHECK. READ out/cue.log. Exit 1 on FAIL.
'use strict';
const fs = require('fs'), path = require('path'), P = require('./parse.js'), N = require('./narr.js');
const plan = JSON.parse(P.rd('cards/plan.json')), tagOf = {}; Object.entries(plan).forEach(([b, es]) => es.forEach(e => { if (e.tag) tagOf[e.file] = { beat: b, tag: e.tag, line: e.line }; }));
const shown = []; { let t = 0; const L = P.rd('rec/list.txt').split('\n'); for (let i = 0; i < L.length; i++) { const f = /^file '(.*)'$/.exec(L[i]), d = /^duration ([\d.]+)/.exec(L[i + 1] || ''); if (f && d) { shown.push({ a: t, b: t + +d[1], file: path.basename(f[1]) }); t += +d[1]; } } }
const sec = s => { const p = s.split(':'); return +p[0] * 3600 + +p[1] * 60 + +p[2]; }, ev = {};
P.rd('work/fit/en.ass').split('\n').forEach(l => { const m = /^Dialogue: \d+,([\d:.]+),([\d:.]+),/.exec(l), id = /,([A-Za-z0-9]+)#(\d+),/.exec(l); if (m && id) { const k = id[1] + '#' + id[2], o = ev[k]; ev[k] = { a: o ? Math.min(o.a, sec(m[1])) : sec(m[1]), b: o ? Math.max(o.b, sec(m[2])) : sec(m[2]) }; } });
const at = t => shown.find(s => t >= s.a && t < s.b) || {};
const MUST = [['It failed', 'real:w1_out'], ['Now it passes', 'real:w2_out'], ['already edited', 'real:freeze2x_out'], ['written inside', 'real:dry188_out'], ['Read what changed first', 'real:diff_out'], ['rebuild it first', 'real:pal_dict']];
function judge(beats, out) {
  let n = 0, bad = 0;
  for (const b of beats) (b.lines || []).forEach((l, i) => { n++; const e = ev[b.id + '#' + i], want = l[2];
    if (!e) { bad++; out('§CUE beat=' + b.id + ' line=' + i + ' FAIL no subtitle time'); return; }
    const probe = [e.a + 0.25, (e.a + e.b) / 2, e.b - 0.25].map(t => { const s = at(t), g = tagOf[s.file] || {}; return g.beat === b.id ? g.tag : 'other(' + s.file + ')'; });
    const ok = probe.every(p => p === want); if (!ok) bad++; out('§CUE beat=' + b.id + ' line=' + i + ' t=' + e.a.toFixed(2) + '-' + e.b.toFixed(2) + ' declared=' + want + ' on_screen=' + probe.join('|') + ' ' + (ok ? 'OK' : 'FAIL')); });
  for (const [words, tag] of MUST) { const hit = beats.reduce((a, b) => a.concat((b.lines || []).filter(l => l[1].includes(words))), []); const ok = hit.length > 0 && hit.every(l => l[2] === tag); n++; if (!ok) bad++; out('§CUE_RESULT "' + words + '" spoken over ' + (hit.map(l => l[2]).join(',') || 'NOTHING') + ' must be ' + tag + ' ' + (ok ? 'OK' : 'FAIL')); }
  return { n, bad };
}
const r = judge(N.beats, l => console.log(l));
const planted = N.beats.map(b => b.id === 'd1' ? Object.assign({}, b, { lines: b.lines.map(l => [l[0], l[1], l[2] === 'real:w1_out' ? 'draw:I-HALF' : 'real:w1_out']) }) : b), red = judge(planted, () => {}).bad > 0;
console.log('§CUE_RED planted d1 with its pictures swapped: ' + (red ? 'FAILED it (good)' : 'PASSED it (the check cannot fail)'));
const ok = r.bad === 0 && r.n > 0 && red; console.log('§CUECHECK lines_and_results=' + r.n + ' bad=' + r.bad + ' red=' + (red ? '1/1' : '0/1') + ' ' + (ok ? 'PASS' : 'FAIL')); process.exit(ok ? 0 : 1);
