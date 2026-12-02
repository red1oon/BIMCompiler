// ⚠ DO NOT REMOVE — check TOP-EDGE by COMPUTATION on the finished film (FILM 8; owner rule: "no still may crop through a line at its top edge"): the lower frame (1920 x 537 at y=312) shows a 1500 x 419 window crop scaled 1.28x; the two scrolling regions of the page
// (the side panel and the page) are clipped by the window's header at viewport y=51 -> frame row 312+51*1.28. Every sampled frame of the PDF-page beats must have NO dark (text) pixel in the 4 pixel rows just below that edge: ink there = a line cut by the edge.
// CONTROL: the same measure on a band that runs through the middle of a text row of a real still must see ink (so the check can fail). Usage: node check_topedge.js <film.mp4> <beatlen.json> <outdir>. READ THE LOG.
'use strict';
const fs = require('fs'), os = require('os'), path = require('path'), cp = require('child_process');
const [mp4, bl, od] = process.argv.slice(2), len = JSON.parse(fs.readFileSync(bl, 'utf8')), order = (process.env.BEAT_ORDER || 'cover,g1,g2,g3,g4,g5,g6,close,invite,prior').split(','), hold = { cover: 4.0 }, tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'topedge_'));
const SC = 1920 / 1500, EDGE = Math.round(312 + 51 * SC), ROWS = 4;
const dark = (file, y, h) => parseFloat(cp.spawnSync('convert', [file, '-crop', '1920x' + h + '+0+' + y, '+repage', '-fx', '(u.r<0.47&&u.g<0.47&&u.b<0.47)?1:0', '-format', '%[fx:mean]', 'info:'], { encoding: 'utf8' }).stdout) || 0;
let t = 0, rows = [], bad = 0; const spans = {}; order.forEach(id => { const L = hold[id] || len[id]; if (!L) return; spans[id] = [t, t + L]; t += L; });
const beats = order.filter(id => /^g\d$/.test(id) && spans[id]);
beats.forEach(id => { const [a, z] = spans[id]; for (let s = a + 0.5; s < z - 0.2; s += 1.0) { const f = path.join(tmp, 'f.png'); cp.spawnSync('ffmpeg', ['-y', '-v', 'error', '-ss', s.toFixed(3), '-i', mp4, '-frames:v', '1', f]); const k = dark(f, EDGE + 1, ROWS); rows.push({ beat: id, t: +s.toFixed(2), ink: k }); if (k > 0) { bad++; console.log('§TOPEDGE FAIL beat=' + id + ' t=' + s.toFixed(2) + ' dark_share_below_edge=' + k.toFixed(5)); } } });
console.log('§TOPEDGE frames=' + rows.length + ' beats=' + beats.join(',') + ' edge_row=' + EDGE + ' rows_checked=' + ROWS + ' bad=' + bad);
// control: the band through the middle of the Payables row of g1_after (the still's own text), same width and height as the measured band
const sh = path.join(__dirname, od, 'shots', 'g1_after.png'), idk = JSON.parse(fs.readFileSync(path.join(__dirname, od, 'facts.json'), 'utf8')), meta = idk.states.g1_after; let ctl = null;
if (fs.existsSync(sh)) { const sc = 2; for (let y = 140; y < 420 * 1 && ctl === null; y += 4) { const k = parseFloat(cp.spawnSync('convert', [sh, '-crop', '1500x' + ROWS * 1 + '+0+' + y * 1, '+repage', '-fx', '(u.r<0.47&&u.g<0.47&&u.b<0.47)?1:0', '-format', '%[fx:mean]', 'info:'], { encoding: 'utf8' }).stdout) || 0; if (k > 0.003) ctl = { y, ink: k }; } }
console.log('§TOPEDGE_CONTROL a 4-row band through a text row of a real still sees ink: ' + (ctl ? 'true (row ' + ctl.y + ', dark share ' + ctl.ink.toFixed(5) + ')' : 'false'));
console.log('§TOPEDGE_VERDICT ' + (!rows.length ? 'INCONCLUSIVE' : (bad || !ctl) ? 'FAIL' : 'PASS') + ' frames=' + rows.length + ' bad=' + bad); process.exit(!rows.length ? 2 : (bad || !ctl) ? 1 : 0);
