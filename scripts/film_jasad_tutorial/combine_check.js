// ⚠ DO NOT REMOVE — JASAD tutorial series, COMBINED CUT: the numeric checks of the combined film (prompts/FILM_IMMERSIVE_SOFTWARE.md "## JASAD TUTORIAL — COMBINED CUT", checks 1-8). The owner's eyes are not the test instrument.
// Every check can FAIL; nothing is judged from a picture. Reads out/combined/cutlist.json (written by combine.js plan) and out/epNN/fit.log. Usage: node combine_check.js <combined.mp4>. READ out/combined/combine.log.
'use strict';
const fs = require('fs'), path = require('path'), os = require('os'), cp = require('child_process');
const OUTD = path.join(__dirname, 'out', 'combined'), mp4 = path.resolve(process.argv[2]), VID = path.join(os.homedir(), 'Videos'), L = JSON.parse(fs.readFileSync(path.join(OUTD, 'cutlist.json'), 'utf8'));
const say = l => { console.log(l); fs.appendFileSync(path.join(OUTD, 'combine.log'), l + '\n'); }, nice = (c, a, o) => cp.spawnSync('nice', ['-n', '19', c].concat(a), Object.assign({ encoding: 'utf8', maxBuffer: 1 << 28 }, o || {}));
const SR = 16000, pcm = (f) => { const r = nice('ffmpeg', ['-v', 'error', '-i', f, '-vn', '-ac', '1', '-ar', String(SR), '-f', 'f32le', '-'], { encoding: 'buffer' }).stdout; return new Float32Array(r.buffer, r.byteOffset, Math.floor(r.length / 4)); };
const db = (a, t0, t1) => { const i0 = Math.max(0, Math.floor(t0 * SR)), i1 = Math.min(a.length, Math.floor(t1 * SR)); let s = 0; for (let i = i0; i < i1; i++) s += a[i] * a[i]; return i1 > i0 ? 10 * Math.log10(s / (i1 - i0) + 1e-12) : -120; };
let bad = 0; const ck = (name, ok, why) => { if (!ok) bad++; say('§COMBINE_CHECK ' + name + ' ' + (ok ? 'OK' : 'FAIL') + ' ' + (why || '')); };
const LIST_S = 7, CREDITS_S = 9, keptTotal = L.reduce((a, e) => a + e.keep.reduce((x, k) => x + k[1] - k[0], 0), 0);
// 1. duration vs the sum of the kept stretches
const dur = +nice('ffprobe', ['-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', mp4]).stdout, want = keptTotal + LIST_S + CREDITS_S;
ck('1 duration = sum of kept stretches + the two closing cards', Math.abs(dur - want) < 0.5, 'output ' + dur.toFixed(3) + ' s, expected ' + want.toFixed(3) + ' s (kept ' + keptTotal.toFixed(3) + ' + ' + (LIST_S + CREDITS_S) + '), diff ' + (dur - want).toFixed(3) + ' s');
// 2. streams
const pr = JSON.parse(nice('ffprobe', ['-v', 'error', '-show_entries', 'stream=codec_type,codec_name,width,height,r_frame_rate,sample_rate,channels', '-of', 'json', mp4]).stdout).streams, v = pr.filter(s => s.codec_type === 'video'), a = pr.filter(s => s.codec_type === 'audio');
ck('2 one video (h264 1920x1080 24 fps) and one audio (aac 48000 Hz)', pr.length === 2 && v.length === 1 && a.length === 1 && v[0].codec_name === 'h264' && v[0].width === 1920 && v[0].height === 1080 && v[0].r_frame_rate === '24/1' && a[0].codec_name === 'aac' && a[0].sample_rate === '48000', JSON.stringify(pr.map(s => [s.codec_type, s.codec_name, s.width || s.sample_rate, s.height || s.channels, s.r_frame_rate || ''])));
// 3. blank frames
const fc = nice('python3', [path.join(__dirname, 'framecheck.py'), mp4]).stdout.trim(); say('§COMBINE_FRAMES ' + fc.replace(/^§FRAMES /, '')); ck('3 blank frames 0', /blank=0 /.test(fc) && /verdict=PASS/.test(fc), '');
// 4. silences in the output
const sd = nice('ffmpeg', ['-v', 'info', '-i', mp4, '-af', 'silencedetect=n=-40dB:d=2.0', '-f', 'null', '-']).stderr, sil = [...sd.matchAll(/silence_end: ([\d.]+) \| silence_duration: ([\d.]+)/g)].map(m => [+m[1] - +m[2], +m[2]]);
// A silence across an episode join holds the silent title card by design (rule 1: 2.5 s) plus the 1.2 s after the last voice (rule 2) and the lead-in to the first voice: limit 4.5 s there, 3.5 s anywhere else. The last silence runs into the two final cards: only its part BEFORE them is judged.
const joins = []; { let o = 0; L.forEach((e, i) => { if (i) joins.push(o); o += e.keep.reduce((x, k) => x + k[1] - k[0], 0); }); }
const judged = sil.filter(s => s[0] < keptTotal - 0.05).map(s => { const end = Math.min(s[0] + s[1], keptTotal), atJoin = joins.some(j => j > s[0] && j < s[0] + s[1]); return { at: s[0], len: end - s[0], atJoin, lim: atJoin ? 4.5 : 3.5 }; });
const over = judged.filter(s => s.len > s.lim), joinN = judged.filter(s => s.atJoin).length, longIn = judged.filter(s => !s.atJoin).reduce((m, s) => Math.max(m, s.len), 0), longJoin = judged.filter(s => s.atJoin).reduce((m, s) => Math.max(m, s.len), 0); say('§COMBINE_SILENCES (>= 2 s) ' + sil.map(s => s[0].toFixed(1) + '+' + s[1].toFixed(1)).join(' ') + ' | final cards start at ' + keptTotal.toFixed(2));
ck('4 no silence over 3.5 s inside an episode, none over 4.5 s across a title card, outside the two final cards', judged.length > 0 && over.length === 0 && joinN === joins.length, 'judged ' + judged.length + ' silences; longest inside an episode ' + longIn.toFixed(2) + ' s; at a title card ' + longJoin.toFixed(2) + ' s (' + joinN + ' of ' + joins.length + ' joins hold one)' + (over.length ? '; OVER: ' + over.map(s => s.at.toFixed(1) + '+' + s.len.toFixed(1)).join(' ') : ''));
// 5. the narration: every narrated beat of every episode lies inside a kept stretch, and is present in the output at its mapped time
const out = pcm(mp4); let off = 0, nb = 0, weak = 0, clipped = 0, firsts = [];
for (const e of L) { const fit = fs.readFileSync(path.join(__dirname, 'out', 'ep' + e.ep, 'fit.log'), 'utf8'), beats = [...fit.matchAll(/§NARR_FIT (\S+) cue=([\d.]+) room=[\d.]+ dur=([\d.]+)/g)].map(m => ({ id: m[1], s: +m[2], e: +m[2] + +m[3] })).filter(b => b.id !== 'trial');
  const map = t => { let o = off; for (const k of e.keep) { if (t >= k[0] - 1e-6 && t <= k[1] + 1e-6) return o + (t - k[0]); o += k[1] - k[0]; } return null; };
  beats.forEach((b, i) => { nb++; const m0 = map(b.s), m1 = map(b.e); if (m0 === null || m1 === null || Math.abs((m1 - m0) - (b.e - b.s)) > 0.02) { clipped++; say('§COMBINE_NARR_CLIPPED ep=' + e.ep + ' ' + b.id + ' ' + b.s + '-' + b.e); return; } const r = db(out, m0, m1); if (r < -40) { weak++; say('§COMBINE_NARR_WEAK ep=' + e.ep + ' ' + b.id + ' rms ' + r.toFixed(1)); } if (i === 0) firsts.push('ep' + e.ep + ':' + b.id + '@' + m0.toFixed(2) + 's rms ' + r.toFixed(1) + ' dB'); });
  off += e.keep.reduce((x, k) => x + k[1] - k[0], 0); }
ck('5 every narrated beat (' + nb + ') is whole inside a kept stretch and audible in the output', clipped === 0 && weak === 0, 'clipped=' + clipped + ' weak=' + weak + ' | first narrated line of each episode: ' + firsts.join('; '));
// 6. the source is silent at every cut point (no voice or key sound clipped)
let cutsN = 0, loud = 0, worst = -120; for (const e of L) { const src = pcm(path.join(VID, e.file)), pts = [[e.keep[0][0], e.keep[0][0] + 0.3, 'start']];
  e.keep.forEach((k, i) => { if (i + 1 < e.keep.length) { pts.push([k[1] - 0.3, k[1], 'cut-before']); pts.push([e.keep[i + 1][0], e.keep[i + 1][0] + 0.3, 'cut-after']); } else pts.push([k[1] - 0.3, k[1], 'end']); });
  for (const [t0, t1, kind] of pts) { cutsN++; const r = db(src, t0, t1); worst = Math.max(worst, r); if (r > -45) { loud++; say('§COMBINE_CUT_LOUD ep=' + e.ep + ' ' + kind + ' ' + t0.toFixed(2) + '-' + t1.toFixed(2) + ' rms ' + r.toFixed(1) + ' dB'); } } }
ck('6 the source audio is silent (< -45 dB over 0.3 s) at all ' + cutsN + ' cut points', loud === 0, 'loudest cut point ' + worst.toFixed(1) + ' dB (the start of a title card, an inside-silence cut, the end 1.2 s after the last voice)');
// 7. loudness
const eb = nice('ffmpeg', ['-v', 'info', '-i', mp4, '-af', 'ebur128=peak=true', '-f', 'null', '-']).stderr, sum = eb.slice(eb.lastIndexOf('Summary:')), I = +(/I:\s+(-?[\d.]+) LUFS/.exec(sum) || [])[1], TP = +(/Peak:\s+(-?[\d.]+) dBFS/.exec(sum) || [])[1], LRA = +(/LRA:\s+([\d.]+) LU/.exec(sum) || [])[1];
ck('7 integrated loudness within -18.5 … -16.7 LUFS and true peak below -1 dBTP', I >= -18.5 && I <= -16.7 && TP < -1, 'integrated ' + I + ' LUFS, true peak ' + TP + ' dBTP, LRA ' + LRA + ' LU (the episodes were -16.7 … -18.5)');
// 8. the LinkedIn limit
ck('8 duration under 10 minutes', dur < 600, dur.toFixed(1) + ' s = ' + (dur / 60).toFixed(2) + ' min');
say('§COMBINE_VERDICT checks_failed=' + bad + ' duration=' + dur.toFixed(3) + ' ' + (bad ? 'FAIL' : 'PASS')); process.exit(bad ? 1 : 0);
