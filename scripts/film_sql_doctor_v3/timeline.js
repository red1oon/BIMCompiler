// ⚠ DO NOT REMOVE — SCOPE: Film 7 "CH 0 · The SQL Doctor" (FILM 7 RULE: everything narrated is SHOWN and HIGHLIGHTED, check S), the TIMELINE: beat lengths, the narration TSV, and the picture plan that puts every highlight ON from 0.3 s before the first word of its claim to 0.3 s after the last,
//   the words' times being the FITTED voice's own (align.py, faster-whisper). Modes (READ the log of each; an exit code is not evidence):
//     node timeline.js tsv measure          -> out/film/work/narration_en.tsv with every beat cue 0..999 (to measure the voice)
//     node timeline.js lengths              -> out/film/beatlen.json + plan_times.json (beat starts / frames from the measured voice, the typing frames and the holds)
//     node timeline.js tsv build            -> narration_en.tsv with the real cues (the voice of a typed beat starts 0.3 s after its LAST return key and output hold: K2)
//     node timeline.js build                -> reads out/film/words.json: claims -> windows -> segments; writes rec/film_silent.mp4, rec/keys.json, record.log (§FILM_CUE / §FILM_DONE for k2.py), shown.json (§FILM_SHOWN lines)
//     node timeline.js verify <film.mp4>    -> decodes the encoded file: the coral box is on each rectangle's border 0.5 s after its t_on, and gone after its window (§FILM_SHOWN_PIXELS)
'use strict';
const fs = require('fs'), path = require('path'), cp = require('child_process');
const FD = path.join(__dirname, 'out', 'film'), WORK = path.join(FD, 'work'), REC = path.join(FD, 'rec'), N = require('./narr.js'), SCN = JSON.parse(fs.readFileSync(path.join(FD, 'scenes.json'), 'utf8'));
const FPS = 24, GAP = 0.3, TAIL = 1.2, HOLD = 3.0, MARGIN = 0.3, MINSCENE = 12, CORAL = '#FF6B78';
const mode = process.argv[2], arg = process.argv[3], fr = (s) => Math.round(s * FPS); fs.mkdirSync(WORK, { recursive: true }); fs.mkdirSync(REC, { recursive: true });
const typingF = (id) => (SCN.beats[id] || []).filter((e) => e.type === 'typing').reduce((s, e) => s + e.frames, 0);
const cues = () => JSON.parse(fs.readFileSync(path.join(FD, 'plan_times.json'), 'utf8'));
if (mode === 'tsv') {
  let start = {}, end = null; if (arg === 'build') { const P = cues(); P.beats.forEach((b) => { start[b.id] = b.start_f / FPS; }); end = P.total_f / FPS; }
  const ix = N.EN.map((b) => b.id), rows = N.EN.filter((b) => b.text).map((b) => { let s = 0, e = 999; if (arg === 'build') { s = start[b.id] + typingF(b.id) / FPS + GAP; const nx = ix[ix.indexOf(b.id) + 1]; e = nx ? start[nx] : end; }
    return [b.id, s.toFixed(2), e.toFixed(2), 'narr.js ' + b.id + ((b.says || []).length ? ' facts ' + b.says.map((x) => x[0]).join(',') : ' (no figures)'), b.text, b.text].join('\t'); });
  fs.writeFileSync(path.join(WORK, 'narration_en.tsv'), rows.join('\n') + '\n'); console.log('§TSV mode=' + arg + ' narrated=' + rows.length + ' beats=' + N.EN.length); process.exit(0);
}
if (mode === 'lengths') {
  const min = JSON.parse(fs.readFileSync(path.join(FD, 'beatmin.json'), 'utf8')), o = {}, P = { beats: [], total_f: 0 }; let t = 0;
  N.EN.forEach((b) => { const T = typingF(b.id) / FPS, sp = min[b.id + '_speech'] || 0; let len;
    if (b.hold) len = b.hold; else if (T) len = Math.max(T + GAP + sp + TAIL, T + HOLD); else len = min[b.id]; if (!len) throw new Error('no length for beat ' + b.id);
    const f = fr(len); o[b.id] = +(f / FPS).toFixed(3); P.beats.push({ id: b.id, start_f: t, frames: f, typing_f: typingF(b.id) });
    console.log('§BEATLEN beat=' + b.id + ' voice=' + (min[b.id] || 0) + ' speech=' + sp + ' typing=' + T.toFixed(2) + ' -> ' + (f / FPS).toFixed(2) + 's (' + f + ' frames) start=' + (t / FPS).toFixed(3)); t += f; });
  P.total_f = t; fs.writeFileSync(path.join(FD, 'beatlen.json'), JSON.stringify(o, null, 1)); fs.writeFileSync(path.join(FD, 'plan_times.json'), JSON.stringify(P, null, 1)); console.log('§BEATLEN_DONE beats=' + P.beats.length + ' total=' + (t / FPS).toFixed(2) + 's frames=' + t); process.exit(0);
}
// ---- words ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------
const ONES = ['zero', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten', 'eleven', 'twelve', 'thirteen', 'fourteen', 'fifteen', 'sixteen', 'seventeen', 'eighteen', 'nineteen'];
const tok = (s) => String(s).toLowerCase().replace(/(\d+)\.(\d+)/g, (m, a, b) => N.W(+a) + ' point ' + b.split('').map((c) => ONES[+c]).join(' ')).replace(/\d+/g, (m) => N.W(+m)).replace(/[^a-z' ]+/g, ' ').replace(/'s\b/g, 's').split(/\s+/).filter(Boolean);
function lcs(a, b) { const n = a.length, m = b.length, d = Array.from({ length: n + 1 }, () => new Int16Array(m + 1)); for (let i = n - 1; i >= 0; i--) for (let j = m - 1; j >= 0; j--) d[i][j] = a[i] === b[j] ? d[i + 1][j + 1] + 1 : Math.max(d[i + 1][j], d[i][j + 1]);
  const pairs = []; let i = 0, j = 0; while (i < n && j < m) { if (a[i] === b[j]) { pairs.push([i, j]); i++; j++; } else if (d[i + 1][j] >= d[i][j + 1]) i++; else j++; } return pairs; }
function claimWindow(beat, words, claim, log) {   // the times of a claim's words: the beat's text tokens aligned to the recognised words (LCS), unmatched tokens interpolated; the claim must be found in the text
  const K = tok(beat.text.replace(/^F: /, '').replace(/ \| M: /, ' ')), Wt = words.map((w) => tok(w[0])), flat = [], idx = []; Wt.forEach((t, i) => t.forEach((x) => { flat.push(x); idx.push(i); }));
  const pairs = lcs(K, flat), T = new Array(K.length).fill(null); pairs.forEach(([i, j]) => { T[i] = [words[idx[j]][1], words[idx[j]][2]]; });
  for (let i = 0; i < K.length; i++) if (!T[i]) { let p = i - 1, q = i + 1; while (p >= 0 && !T[p]) p--; while (q < K.length && !T[q]) q++; const a = p >= 0 ? T[p][1] : words[0][1], b = q < K.length ? T[q][0] : words[words.length - 1][2]; T[i] = [a + (b - a) * (i - p - 1) / (q - p), a + (b - a) * (i - p) / (q - p)]; }
  const frags = claim.split('...').map((x) => tok(x)), spans = frags.map((f) => { for (let s = 0; s + f.length <= K.length; s++) if (f.every((x, k) => K[s + k] === x)) return [s, s + f.length - 1]; return null; });
  if (spans.some((x) => !x)) throw new Error('claim not found in the voice text of ' + beat.id + ': "' + claim + '"');
  log.matched = pairs.length; log.tokens = K.length; return { w0: T[spans[0][0]][0], w1: T[spans[spans.length - 1][1]][1] };
}
const SC = SCN.scenes;
const boxes = (rects) => rects.reduce((a, r) => a.concat(['-draw', 'rectangle ' + (r.x - 5) + ',' + (r.y - 5) + ' ' + (r.x + r.w + 5) + ',' + (r.y + r.h + 5)]), []);
if (mode === 'build') {
  const P = cues(), words = JSON.parse(fs.readFileSync(path.join(FD, 'words.json'), 'utf8')), HD = path.join(FD, 'hl'); fs.rmSync(HD, { recursive: true, force: true }); fs.mkdirSync(HD, { recursive: true });
  const list = [], keys = [], shown = [], used = {}; let bad = 0, total = 0, nvar = 0; const recLog = [];
  P.beats.forEach((pb) => {
    const b = N.EN.find((x) => x.id === pb.id), ent = SCN.beats[b.id], B0 = pb.start_f, B1 = pb.start_f + pb.frames; let t = B0;
    recLog.push('§FILM_CUE beat=' + b.id + ' t=' + (B0 / FPS).toFixed(3) + ' frames=' + pb.frames + ' typing=' + pb.typing_f);
    ent.filter((e) => e.type === 'typing').forEach((e) => { if (e.key) keys.push({ t: +(t / FPS).toFixed(4), k: e.key }); list.push({ file: path.join(FD, e.file), frames: e.frames }); t += e.frames; });
    const scenes = ent.filter((e) => e.type === 'scene').map((e) => e.scene), marks = (SCN.marks[b.id] || []), S0 = t;
    // claim windows (frames, absolute)
    const parts = []; marks.forEach((mk, mi) => { let lg = {}, w; try { w = claimWindow(b, (words[b.id] || { words: [] }).words, mk.claim, lg); } catch (e) { console.log('§FILM_FAIL ' + e.message); bad++; return; }
      const pp = []; mk.parts.forEach((p) => { const rr = SC[p.scene].rects[p.key]; if (mk.turn && rr.length > 1) rr.forEach((r, ix) => pp.push({ scene: p.scene, key: p.key, ix, rects: [r] })); else pp.push({ scene: p.scene, key: p.key, rects: rr }); });   // in turn: one rectangle after another (also the several rectangles of ONE target: the three boxes of the idea card)
      const n = pp.length, d = w.w1 - w.w0; pp.forEach((p, i) => { const turn = mk.turn && n > 1, a = turn ? w.w0 + i * d / n : w.w0, z = turn ? w.w0 + (i + 1) * d / n : w.w1;
        parts.push({ beat: b.id, claim: mk.claim, mi, turn, rects: p.rects, ix: p.ix, scene: p.scene, key: p.key, on: fr((i === 0 || !turn ? a - MARGIN : a)), off: fr((i === n - 1 || !turn ? z + MARGIN : z)), w0: w.w0, w1: w.w1, tokens: lg.tokens, matched: lg.matched }); }); });
    if (marks.length) { const m0 = parts[0] && parts[0].matched, tk = parts[0] && parts[0].tokens; console.log('§ALIGN_BEAT beat=' + b.id + ' matched=' + m0 + '/' + tk + (m0 / tk < 0.7 ? ' LOW' : '')); if (m0 / tk < 0.7) bad++; }
    // scene starts: the first right after the typing; the others at the onset of their first highlight
    const starts = scenes.map((s, k) => { if (k === 0) return S0; const ps = parts.filter((p) => p.scene === s); if (!ps.length) { console.log('§FILM_FAIL scene ' + s + ' of beat ' + b.id + ' has no highlight to time it'); bad++; return null; } return Math.min(...ps.map((p) => p.on)); });
    starts.forEach((st, k) => { if (k > 0 && st != null && st < starts[k - 1] + MINSCENE) { console.log('§FILM_FAIL beat=' + b.id + ' scene ' + scenes[k] + ' would show ' + ((st - starts[k - 1]) / FPS).toFixed(2) + ' s of the previous one (< 0.5 s)'); bad++; } });
    parts.forEach((p) => { const k = scenes.indexOf(p.scene), s0 = starts[k], s1 = k + 1 < scenes.length ? starts[k + 1] : B1; p.on_c = Math.max(p.on, s0, S0), p.off_c = Math.min(p.off, s1, B1); if (p.on_c !== p.on || p.off_c !== p.off) console.log('§CLIP beat=' + b.id + ' ' + p.key + ' window ' + ((p.on) / FPS).toFixed(2) + '-' + (p.off / FPS).toFixed(2) + ' clipped to ' + (p.on_c / FPS).toFixed(2) + '-' + (p.off_c / FPS).toFixed(2) + (p.on_c - p.on > 2 || p.off - p.off_c > 2 ? ' (a scene boundary or the beat edge)' : '')); });
    // segments
    const cuts = new Set([S0, B1]); starts.forEach((s) => s != null && cuts.add(s)); parts.forEach((p) => { cuts.add(p.on_c); cuts.add(p.off_c); }); const cs = [...cuts].filter((x) => x >= S0 && x <= B1).sort((a, c) => a - c);
    for (let i = 0; i + 1 < cs.length; i++) { const a = cs[i], z = cs[i + 1]; if (z <= a) continue; let k = 0; starts.forEach((s, j) => { if (s != null && s <= a) k = j; }); const scene = scenes[k], act = parts.filter((p) => p.scene === scene && p.on_c <= a && p.off_c >= z), base = path.join(FD, SC[scene].file);
      let file = base; if (act.length) { const key = scene + '|' + act.map((p) => p.key + (p.ix != null ? '#' + p.ix : '')).sort().join('+'); if (!used[key]) { const out = 'PNG24:' + path.join(HD, 'h_' + String(++nvar).padStart(3, '0') + '.png'); const rs = act.reduce((q, p) => q.concat(p.rects), []);
          const r = cp.spawnSync('convert', [base, '-fill', 'none', '-stroke', CORAL, '-strokewidth', '4'].concat(boxes(rs), [out])); if (r.status) { console.log('§FILM_FAIL convert ' + key); bad++; } used[key] = out.replace(/^PNG24:/, ''); } file = used[key]; }
      list.push({ file, frames: z - a }); }
    parts.forEach((p) => { const rs = p.rects; shown.push({ beat: p.beat, claim: p.claim, scene: p.scene, key: p.key + (p.ix != null ? '#' + p.ix : ''), turn: p.turn, rects: rs, on_f: p.on_c, off_f: p.off_c, on_s: +(p.on_c / FPS).toFixed(3), off_s: +(p.off_c / FPS).toFixed(3), word_on_s: +p.w0.toFixed(3), word_off_s: +p.w1.toFixed(3) });
      const okOn = p.on_c <= fr(p.w0 - MARGIN) + 1, okOff = p.off_c >= fr(p.w1 + MARGIN) - 1, big = rs.every((r) => r.w >= 24 && r.h >= 24), inside = rs.every((r) => r.x >= 0 && r.y >= 0 && r.x + r.w <= 1920 && r.y + r.h <= 1080);
      const turnPart = p.turn, v = (okOn || turnPart) && (okOff || turnPart) && big && inside; if (!v) bad++;
      console.log('§FILM_SHOWN beat=' + p.beat + ' claim="' + p.claim + '" target=' + p.key + ' scene=' + p.scene + ' on=' + (p.on_c / FPS).toFixed(2) + ' off=' + (p.off_c / FPS).toFixed(2) + ' word_on=' + p.w0.toFixed(2) + ' word_off=' + p.w1.toFixed(2) + ' rects=' + rs.length + ' min_wh=' + Math.min(...rs.map((r) => Math.min(r.w, r.h))) + ' verdict=' + (v ? 'PASS' : 'FAIL')); });
    total += (B1 - B0); });
  if (list.reduce((s, x) => s + x.frames, 0) !== P.total_f) { console.log('§FILM_FAIL frames planned ' + list.reduce((s, x) => s + x.frames, 0) + ' != beats ' + P.total_f); bad++; }
  // check H/C on every picture used: 1920 x 1080 and the 170 px caption band empty (a flat colour) in the PICTURE (the captions are burned later)
  const uniq = [...new Set(list.map((x) => x.file))]; let band = 0, dimBad = 0, alpha = 0; uniq.forEach((f) => { if (!/8-bit\/color RGB,/.test(cp.spawnSync('file', [f], { encoding: 'utf8' }).stdout)) alpha++; }); console.log('§FILM_FORMAT pictures=' + uniq.length + ' not_plain_RGB=' + alpha + ' verdict=' + (alpha ? 'FAIL' : 'PASS')); if (alpha) bad++; uniq.forEach((f) => { const r = cp.spawnSync('convert', [f, '-format', '%w %h %[fx:standard_deviation*1000000]', 'info:'], { encoding: 'utf8' }).stdout.trim().split(/\s+/); if (r[0] !== '1920' || r[1] !== '1080') dimBad++;
    const sd = Number(cp.spawnSync('convert', [f, '-crop', '1920x170+0+910', '+repage', '-format', '%[fx:standard_deviation*1000000]', 'info:'], { encoding: 'utf8' }).stdout); if (sd > 1) band++; });
  console.log('§FILM_LAYOUT_ALL pictures=' + uniq.length + ' not_1920x1080=' + dimBad + ' caption_band_not_empty=' + band + ' verdict=' + (dimBad || band ? 'FAIL' : 'PASS')); if (dimBad || band) bad++;
  fs.writeFileSync(path.join(REC, 'list.txt'), list.map((x) => "file '" + x.file + "'\nduration " + (x.frames / FPS).toFixed(6)).join('\n') + "\nfile '" + list[list.length - 1].file + "'\n");
  const r = cp.spawnSync('ffmpeg', ['-y', '-v', 'error', '-f', 'concat', '-safe', '0', '-i', path.join(REC, 'list.txt'), '-vf', 'fps=24,format=yuv420p', '-frames:v', String(P.total_f), '-c:v', 'libx264', '-crf', '17', path.join(REC, 'film_silent.mp4')], { encoding: 'utf8', maxBuffer: 1 << 26 }); if (r.status) { console.log('§FILM_FAIL ffmpeg ' + r.stderr.slice(-300)); bad++; }
  const got = +cp.spawnSync('ffprobe', ['-v', 'error', '-count_frames', '-select_streams', 'v:0', '-show_entries', 'stream=nb_read_frames', '-of', 'csv=p=0', path.join(REC, 'film_silent.mp4')], { encoding: 'utf8' }).stdout.trim();
  fs.writeFileSync(path.join(REC, 'keys.json'), JSON.stringify(keys)); fs.writeFileSync(path.join(FD, 'shown.json'), JSON.stringify(shown, null, 1));
  recLog.push('§FILM_KEYS typed=' + keys.filter((x) => x.k === 'k').length + ' returns=' + keys.filter((x) => x.k === 'r').length, '§FILM_DONE dur=' + (got / FPS).toFixed(3) + ' frames=' + got + ' planned=' + P.total_f + (got === P.total_f ? '' : ' MISMATCH')); if (got !== P.total_f) bad++;
  fs.writeFileSync(path.join(FD, 'record.log'), recLog.join('\n') + '\n'); console.log(recLog.slice(-2).join('\n')); console.log('§TIMELINE_DONE segments=' + list.length + ' highlight_variants=' + nvar + ' shown=' + shown.length + ' bad=' + bad + ' VERDICT ' + (bad ? 'FAIL' : 'PASS')); process.exit(bad ? 1 : 0);
}
if (mode === 'verify') {
  const BRK = process.env.VERIFY_BREAK || '';   // RED CONTROLS (film_controls.js): shift = every box expected 300 px away from where it is; late = every highlight expected 4 s later than it is
  const mp4 = path.resolve(arg), shown = JSON.parse(fs.readFileSync(path.join(FD, 'shown.json'), 'utf8')).map((x) => BRK === 'shift' ? Object.assign({}, x, { rects: x.rects.map((r) => Object.assign({}, r, { x: r.x + 300 })) }) : BRK === 'late' ? Object.assign({}, x, { on_s: x.on_s + 4, off_s: x.off_s + 4 }) : x), VD = path.join(FD, BRK ? 'verify_' + BRK : 'verify'); fs.rmSync(VD, { recursive: true, force: true }); fs.mkdirSync(VD, { recursive: true });
  // The page's own UI has coral-like pixels, so "coral near the border" proves nothing. PROOF = at the border's midpoint pixel the ENCODED frame is coral (within 45 per channel of #FF6B78, the file is lossy) AND the CLEAN scene picture is not (> 90 away): the box is
  // what put it there. The control: 0.4 s AFTER the window the same pixel is back to the clean scene's colour (§FILM_SHOWN_OFF), unless another highlight of the same beat is on there.
  const px = (f, X, Y) => (cp.spawnSync('convert', [f, '-format', '%[fx:round(255*p{' + X + ',' + Y + '}.r)] %[fx:round(255*p{' + X + ',' + Y + '}.g)] %[fx:round(255*p{' + X + ',' + Y + '}.b)]', 'info:'], { encoding: 'utf8' }).stdout.trim().split(/\s+/).map(Number));
  const dist = (c) => Math.max(Math.abs(c[0] - 255), Math.abs(c[1] - 107), Math.abs(c[2] - 120)), frame = (t, name) => { const f = path.join(VD, name + '.png'); cp.spawnSync('ffmpeg', ['-y', '-v', 'error', '-ss', t.toFixed(3), '-i', mp4, '-frames:v', '1', f]); return f; };
  const sides = (r) => [[r.x + Math.floor(r.w / 2), r.y - 5], [r.x + Math.floor(r.w / 2), r.y + r.h + 5], [r.x - 5, r.y + Math.floor(r.h / 2)], [r.x + r.w + 5, r.y + Math.floor(r.h / 2)]].filter(([X, Y]) => X >= 0 && Y >= 0 && X < 1920 && Y < 900);   // the caption band (y >= 910) carries the captions
  let ok = 0, bad = 0, offOk = 0, offN = 0; const base = (s) => path.join(FD, SC[s.scene].file);
  shown.forEach((s, i) => { const t = Math.min(s.on_s + 0.5, (s.on_s + s.off_s) / 2 + 0.001), f = frame(t, 's' + i + '_on'), pts = s.rects.reduce((a, r) => a.concat(sides(r)), []);
    const info = pts.filter(([X, Y]) => dist(px(base(s), X, Y)) > 90), hit = info.filter(([X, Y]) => dist(px(f, X, Y)) <= 45).length, all = info.length >= 2 && hit === info.length; if (all) ok++; else bad++;   // a point where the CLEAN picture is already coral (an arrow on the idea card) proves nothing: not counted
    console.log('§FILM_SHOWN_PIXELS beat=' + s.beat + ' target=' + s.key + ' t=' + t.toFixed(2) + ' border_points=' + pts.length + ' informative=' + info.length + ' coral_added_by_box=' + hit + ' verdict=' + (all ? 'PASS' : 'FAIL'));
    const t2 = s.off_s + 0.4, act = shown.filter((o, j) => j !== i && o.beat === s.beat && o.on_s <= t2 && o.off_s >= t2).reduce((a, o) => a.concat(o.rects.reduce((q, r) => q.concat(sides(r)), [])), []), keep = pts.filter(([X, Y]) => !act.some(([x, y]) => Math.abs(x - X) < 10 && Math.abs(y - Y) < 10));
    if (keep.length && t2 < shown.reduce((m, o) => Math.max(m, o.off_s), 0) + 99) { const f2 = frame(t2, 's' + i + '_off'), back = keep.filter(([X, Y]) => dist(px(f2, X, Y)) > 45 || dist(px(base(s), X, Y)) <= 45).length; const nextScene = false; offN++; const g = back === keep.length; if (g) offOk++; else bad++; console.log('§FILM_SHOWN_OFF beat=' + s.beat + ' target=' + s.key + ' t=' + t2.toFixed(2) + ' points=' + keep.length + ' back_to_clean=' + back + ' verdict=' + (g ? 'PASS' : 'FAIL')); } });
  console.log('§FILM_SHOWN_PIXELS_DONE highlights=' + shown.length + ' on_ok=' + ok + ' off_checked=' + offN + ' off_ok=' + offOk + ' VERDICT ' + (bad ? 'FAIL' : (shown.length ? 'PASS' : 'INCONCLUSIVE'))); process.exit(bad ? 1 : 0);
}
console.log('usage: see the header'); process.exit(2);
