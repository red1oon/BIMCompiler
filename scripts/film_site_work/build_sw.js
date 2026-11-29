// ⚠ DO NOT REMOVE — FILM "Site work" rc2 build: the recording (rec.json stills) + the cards (cover + HQ zoom, scene-3 zoom out/in, the relay, the last card) -> the picture, the beat lengths from the MEASURED
// voice, the voice (Kokoro, local CPU), the key sounds, the mux. READ every log under <rec>/build/. Spec: bim-compiler prompts/FILM_M2_SITE_MISSIONS.md REVISION 2026-11-29 (i). Pipeline = the house one, reused:
//   fit = scripts/film_replication_engine/film6/fit6/fit_kokoro_v3_k.py · keys = scripts/film_cli_in_action/keys.py · mux = .../fit6/mux_two_pass.py · K2 = scripts/film_cli_in_action/k2.py
// LAYOUTS: 'full' = the office page full frame (a ring where a tap happens); 'phone' = the phone frame of cards_sw.js (phone_bg.png, the still at native pixels at +x+y from phone_frame.json, a ring at the tap);
//   'drawn' = a cards_sw.js animation (the relay), its frames one by one then a hold on its last frame.
// A scene whose recording is ok=false is DROPPED with its narration row (§BEAT_DROPPED). Typed lines: key sounds first, the voice starts after the return key (0.3 s). No synthetic keys.
// Run: node build_sw.js <rec dir> <cards dir> <out.mp4> [--partial]      (--partial: only the scenes present in rec.json + the cards; no last card)
'use strict';
const C = require('./common.js'), N = require('./narr_sw.js'), cp = require('child_process');
const REC = C.path.resolve(process.argv[2]), CARDS = C.path.resolve(process.argv[3]), OUTMP4 = C.path.resolve(process.argv[4]), PARTIAL = process.argv.includes('--partial');
const B = C.path.join(REC, 'build'), COMP = C.path.join(B, 'comp'), FIT = C.path.join(B, 'fit'), REPO = C.path.resolve(__dirname, '..', '..');
const PY = C.os.homedir() + '/.local/share/film_narration/venv/bin/python', FITPY = C.path.join(REPO, 'scripts/film_replication_engine/film6/fit6/fit_kokoro_v3_k.py'), MUXPY = C.path.join(REPO, 'scripts/film_replication_engine/film6/fit6/mux_two_pass.py');
for (const d of [B, COMP, FIT]) C.fs.mkdirSync(d, { recursive: true });
const LOG = []; const say = s => { LOG.push(s); console.log(s); }; const sh = (c, o) => cp.execSync(c, Object.assign({ maxBuffer: 1 << 28, encoding: 'utf8', env: Object.assign({}, process.env, { CUDA_VISIBLE_DEVICES: '' }) }, o || {}));
const J = JSON.parse(C.fs.readFileSync(C.path.join(REC, 'rec.json'), 'utf8')), FPS = J.fps;
if (OUTMP4 && C.fs.existsSync(OUTMP4)) { say('§REFUSED ' + OUTMP4 + ' exists (never overwritten)'); process.exit(5); }
const EV = C.fs.readFileSync(C.path.join(REC, 'evidence.log'), 'utf8');
const f = { n: J.listTotal, entrance: /^scene=5 beat=s5 §GO_THERE_ROUTE from=entrance/m.test(EV), gps: /^scene=6 beat=s6 §CLASH_REPLY .*gps=fix/m.test(EV) };
say('§FACTS n=' + f.n + ' (the opened pair\'s list total, §SW_LIST count_line in the take) entrance=' + f.entrance + ' (§GO_THERE_ROUTE from=entrance in scene 5) gps=' + f.gps + ' (§CLASH_REPLY gps=fix in scene 6)');
const rb = Object.fromEntries(J.beats.map(b => [b.id, b])), all = N.beats(f), film = [];
all.forEach(b => { if (b.card) { if (b.card === 'last' && PARTIAL) return; film.push(b); } else if (rb[b.id] && rb[b.id].ok) film.push(b); else if (!PARTIAL || rb[b.id]) say('§BEAT_DROPPED id=' + b.id + ' scene=' + b.scene + ' (' + (rb[b.id] ? 'recorded but an evidence line is missing: ok=false' : 'not recorded') + ')'); });
const narr = film.filter(b => b.text);
// ---- 1 measure the voice (every line of the script) ----
C.fs.copyFileSync(C.path.join(REPO, 'prompts/film_narration_ass_head.txt'), C.path.join(FIT, 'ass_head.txt'));
const tsv = (rows, file) => C.fs.writeFileSync(C.path.join(FIT, file), rows.map(r => [r.id, r.a.toFixed(2), r.b.toFixed(2), 'narr_sw.js ' + r.id, r.text, r.text].join('\t')).join('\n') + '\n');
const allText = all.filter(b => b.text); tsv(allText.map(b => ({ id: b.id, a: 0, b: 999, text: b.text })), 'measure.tsv');
sh('cd ' + FIT + ' && rm -f *.wav && FILM_SEC=400 ' + PY + ' ' + FITPY + ' measure.tsv m 1.15 > measure.log 2>&1');
const speech = {}; C.fs.readFileSync(C.path.join(FIT, 'measure.log'), 'utf8').split('\n').forEach(l => { const m = /^§NARR_FIT (\S+) cue=\S+ room=\S+ dur=([\d.]+) -> (DETAIL|SHORT)/.exec(l); if (m) speech[m[1]] = +m[2]; else if (/^§NARR_FIT/.test(l)) say('§BEATMIN_PROBLEM ' + l); });
say('§MEASURE lines=' + allText.length + ' speech_s=' + JSON.stringify(speech));
// ---- 2 beat lengths + the picture plan ----
const GAP = 0.3, TAIL = 1.4, MINFLEX = 1.2, plan = []; let tot = 0; const keys = [];
const frames = d => C.fs.readdirSync(C.path.join(CARDS, d)).filter(x => /\.png$/.test(x)).sort().map(z => C.path.join(CARDS, d, z));
film.forEach(b => {
  if (b.card === 'cover') { const hold = Math.round(b.hold * FPS), zf = frames('zoom');
    plan.push({ id: b.id, scene: 0, start: tot, frames: hold + zf.length, items: [{ img: C.path.join(CARDS, 'cover.png'), frames: hold }].concat(zf.map(z => ({ img: z, frames: 1 }))), voiceAt: null }); tot += hold + zf.length;
    say('§FILM_CUE beat=cover t=0.000 frames=' + (hold + zf.length) + ' seconds=' + ((hold + zf.length) / FPS).toFixed(2) + ' (cover ' + b.hold + ' s + zoom ' + (zf.length / FPS).toFixed(2) + ' s)'); return; }
  if (b.card === 'zoom3') { const hold = Math.round(b.hold * FPS), zo = frames('zoom_out'), zp = frames('zoom_phone'), n = zo.length + hold + zp.length;
    plan.push({ id: b.id, scene: 3, start: tot, frames: n, items: zo.map(z => ({ img: z, frames: 1 })).concat([{ img: C.path.join(CARDS, 'scene3_cover.png'), frames: hold }], zp.map(z => ({ img: z, frames: 1 }))), voiceAt: null });
    say('§FILM_CUE beat=zoom3 scene=3 t=' + (tot / FPS).toFixed(3) + ' frames=' + n + ' seconds=' + (n / FPS).toFixed(2) + ' (zoom out ' + (zo.length / FPS).toFixed(2) + ' s + cover ' + b.hold + ' s + zoom in to the phone ' + (zp.length / FPS).toFixed(2) + ' s)'); tot += n; return; }
  if (b.card === 'last') { const fr = Math.round(b.hold * FPS); plan.push({ id: b.id, scene: 9, start: tot, frames: fr, items: [{ img: C.path.join(CARDS, 'last.png'), frames: fr }], voiceAt: null }); tot += fr; say('§FILM_CUE beat=last t=' + (plan[plan.length - 1].start / FPS).toFixed(3) + ' frames=' + fr); return; }
  let st = []; rb[b.id].stills.forEach(x => { if (x.mode === 'drawn' && x.drawn === 'relay') { const rf = frames('relay'); rf.forEach(z => st.push({ img: z, frames: 1 })); st.push({ img: rf[rf.length - 1], frames: null }); } else st.push(Object.assign({}, x)); });
  const retIdx = st.findIndex(x => x.key === 'r');
  if (retIdx >= 0) st.forEach((x, i) => { if (i < retIdx) x.frames = x.frames == null ? 9 : Math.min(x.frames, 9); });
  const fixed = st.reduce((s, x) => s + (x.frames || 0), 0), nflex = st.filter(x => x.frames == null).length;
  let off = 0, retEnd = null; st.forEach(x => { if (x.key === 'r') retEnd = off + x.frames; off += x.frames || 0; });
  const sp = speech[b.id] || 0, voiceAt = retEnd != null ? retEnd / FPS + GAP : GAP, lenS = Math.max(voiceAt + sp + TAIL, fixed / FPS + nflex * MINFLEX);
  let want = Math.round(lenS * FPS); const flexEach = nflex ? Math.floor((want - fixed) / nflex) : 0; const items = []; let used = 0;
  st.forEach((x, i) => { let fr = x.frames != null ? x.frames : flexEach; const lastFlex = x.frames == null && st.slice(i + 1).every(y => y.frames != null); if (lastFlex) fr = want - used - st.slice(i + 1).reduce((s, y) => s + y.frames, 0);
    if (!nflex && i === st.length - 1) fr = want - used;
    if (x.key) keys.push({ t: +((tot + used) / FPS).toFixed(4), k: x.key }); if (x.keys) x.keys.forEach(o => keys.push({ t: +((tot + used + o) / FPS).toFixed(4), k: 'k' })); items.push(x.img ? { img: x.img, frames: fr } : { x, frames: fr }); used += fr; });
  plan.push({ id: b.id, scene: b.scene, start: tot, frames: want, items, voiceAt, speech: sp, typed: retEnd != null }); tot += want;
  say('§FILM_CUE beat=' + b.id + ' scene=' + b.scene + ' t=' + (plan[plan.length - 1].start / FPS).toFixed(3) + ' frames=' + want + ' seconds=' + (want / FPS).toFixed(2) + ' voice_at_s=' + voiceAt.toFixed(2) + ' speech_s=' + sp.toFixed(2) + ' slack_s=' + (want / FPS - voiceAt - sp).toFixed(2));
});
// ---- 3 the picture: office full frame, or the phone frame (cards_sw.js phone_bg.png + the still at native pixels); a ring where a tap happens ----
const PF = JSON.parse(C.fs.readFileSync(C.path.join(CARDS, 'phone_frame.json'), 'utf8')), PBG = C.path.join(CARDS, 'phone_bg.png');
const ring = (t, ox, oy) => t ? `-stroke '#FF6B78' -strokewidth 5 -fill 'rgba(255,107,120,0.18)' -draw 'circle ${Math.round(ox + t[0])},${Math.round(oy + t[1])} ${Math.round(ox + t[0] + 24)},${Math.round(oy + t[1])}' ` : '';
const cache = {}; let nComp = 0;
function composite(x) { const key = [x.mode, x.l, x.r, x.tap, x.tapR].join('|'); if (cache[key]) return cache[key]; const out = C.path.join(COMP, String(nComp++).padStart(5, '0') + '.png');
  // every picture is written as 8-bit RGB without alpha (PNG24): the concat demuxer keeps showing the previous picture when the pixel format changes between files (rgba after rgb24 or back;
  // measured on the first rc2 build, 2026-11-29: scene 5 played the scene-4 chat for its whole length, because a tap ring's translucent fill made those composites rgba)
  if (x.mode === 'phone') sh(`convert '${PBG}' '${C.path.join(REC, x.r)}' -geometry +${PF.x}+${PF.y} -composite ${ring(x.tapR, PF.x, PF.y)}-alpha off 'PNG24:${out}'`);
  else sh(`convert '${C.path.join(REC, x.l)}' ${ring(x.tap, 0, 0)}-alpha off 'PNG24:${out}'`);
  cache[key] = out; return out; }
const list = [], planned = [], norm = {};
// a card picture (cover, zooms, relay, last card) is used as it is when it is already RGB, else a PNG24 copy is used (same reason as above)
const rgb = img => { if (norm[img]) return norm[img]; const pf = sh(`ffprobe -v error -show_entries stream=pix_fmt -of csv=p=0 '${img}'`).trim(); if (pf === 'rgb24') return (norm[img] = img);
  const out = C.path.join(COMP, 'n' + String(Object.keys(norm).length).padStart(5, '0') + '.png'); sh(`convert '${img}' -alpha off 'PNG24:${out}'`); return (norm[img] = out); };
plan.forEach(p => p.items.forEach(it => { const img = it.img ? rgb(it.img) : composite(it.x); list.push("file '" + img + "'\nduration " + (it.frames / FPS).toFixed(6)); planned.push(it.frames); }));
const lastImg = list[list.length - 1].match(/file '([^']+)'/)[1]; C.fs.writeFileSync(C.path.join(B, 'list.txt'), list.join('\n') + "\nfile '" + lastImg + "'\n");
const fmts = {}; new Set(list.map(l => l.match(/file '([^']+)'/)[1])).forEach(f => { const pf = sh(`ffprobe -v error -show_entries stream=pix_fmt -of csv=p=0 '${f}'`).trim(); fmts[pf] = (fmts[pf] || 0) + 1; });
say('§PICTURE_FORMAT ' + JSON.stringify(fmts) + ' ' + (Object.keys(fmts).length === 1 && fmts.rgb24 ? 'OK one pixel format' : 'MIXED'));
if (!(Object.keys(fmts).length === 1 && fmts.rgb24)) process.exit(1);
say('§PICTURE composites=' + nComp + ' stills=' + planned.length + ' planned_frames=' + tot + ' office=full 1920x1080 phone_screen=' + PF.w + 'x' + PF.h + '@' + PF.x + ',' + PF.y + ' (phone_bg.png, cards_sw.js)');
sh('ffmpeg -y -v error -f concat -safe 0 -i ' + C.path.join(B, 'list.txt') + ' -vf fps=' + FPS + ',format=yuv420p -vsync cfr -frames:v ' + tot + ' -c:v libx264 -crf 17 ' + C.path.join(B, 'film_silent.mp4'));
const got = +sh('ffprobe -v error -count_frames -select_streams v:0 -show_entries stream=nb_read_frames -of csv=p=0 ' + C.path.join(B, 'film_silent.mp4')).trim();
say('§FILM_DONE dur=' + (got / FPS).toFixed(3) + ' frames=' + got + ' planned=' + tot + (got === tot ? '' : ' MISMATCH')); if (got !== tot) process.exit(1);
// the falsifier for a frozen picture: the encoded film, decoded at the middle of every picture that lasts 3 frames or more, must show THAT picture (MAE < 0.02 after the yuv420 round trip)
{ let at = 0, n = 0, bad = []; const chk = C.path.join(B, 'chk.png');
  list.forEach((l, i) => { const img = l.match(/file '([^']+)'/)[1], fr = planned[i]; if (fr >= 3) { n++; sh('ffmpeg -v error -y -ss ' + ((at + fr / 2) / FPS).toFixed(4) + ' -i ' + C.path.join(B, 'film_silent.mp4') + ' -frames:v 1 ' + chk);
      const r = cp.spawnSync('compare', ['-metric', 'MAE', chk, img, 'null:'], { encoding: 'utf8' }), m = Number((/\(([\d.e+-]+)\)/.exec(r.stderr || '') || [])[1]); if (!(m < 0.02)) bad.push({ i, t: (at / FPS).toFixed(2), img: C.path.basename(img), mae: m }); }
    at += fr; });
  say('§PICTURE_CHECK pictures_checked=' + n + ' wrong=' + bad.length + (bad.length ? ' first=' + JSON.stringify(bad.slice(0, 5)) : '') + ' ' + (bad.length ? 'FAIL' : 'OK')); if (bad.length) process.exit(1); }
const typed = keys.some(k => k.k === 'r'); say('§FILM_KEYS typed=' + keys.filter(k => k.k === 'k').length + ' returns=' + keys.filter(k => k.k === 'r').length); C.fs.mkdirSync(C.path.join(B, 'rec'), { recursive: true }); C.fs.writeFileSync(C.path.join(B, 'rec', 'keys.json'), JSON.stringify(keys));
// ---- 4 cues from the picture, fit, mux ----
const rows = []; narr.forEach(b => { const p = plan.find(x => x.id === b.id), nx = plan[plan.indexOf(p) + 1]; rows.push({ id: b.id, a: p.start / FPS + p.voiceAt, b: (nx ? nx.start : tot) / FPS, text: b.text }); });
tsv(rows, 'cues.tsv'); const SEC = (tot / FPS).toFixed(4);
sh('cd ' + FIT + ' && rm -f en_*.wav && FILM_SEC=' + SEC + ' ' + PY + ' ' + FITPY + ' cues.tsv en 1.15 > fit.log 2>&1');
const fitLog = C.fs.readFileSync(C.path.join(FIT, 'fit.log'), 'utf8'); C.fs.writeFileSync(C.path.join(B, 'fit.log'), fitLog);
const nf = fitLog.split('\n').filter(l => /^§NARR_FIT/.test(l)); nf.forEach(l => say(l.slice(0, 220))); fitLog.split('\n').filter(l => /^§NARR_TONE/.test(l)).forEach(l => say(l.slice(0, 200)));
const detail = nf.filter(l => /-> DETAIL/.test(l)).length, wrong = (fitLog.match(/§NARR_TONE .* WRONG/g) || []).length; say('§NARR_SUMMARY rows=' + nf.length + ' detail=' + detail + ' short_or_skip=' + (nf.length - detail) + ' tone_wrong=' + wrong + ' ' + (detail === nf.length && wrong === 0 ? 'PASS' : 'FAIL'));
C.fs.writeFileSync(C.path.join(B, 'record.log'), plan.map(p => '§FILM_CUE beat=' + p.id + ' t=' + (p.start / FPS).toFixed(3)).join('\n') + '\n§FILM_DONE dur=' + (tot / FPS).toFixed(3) + '\n');
C.fs.rmSync(C.path.join(B, 'film_voice.mp4'), { force: true });
sh('cd ' + FIT + ' && FILM_SEC=' + SEC + ' ' + PY + ' ' + MUXPY + ' en ' + C.path.join(B, 'film_silent.mp4') + ' ' + C.path.join(B, 'film_voice.mp4') + ' > mux.log 2>&1; tail -3 mux.log'); C.fs.writeFileSync(C.path.join(B, 'mux.log'), C.fs.readFileSync(C.path.join(FIT, 'mux.log'), 'utf8'));
C.fs.mkdirSync(C.path.dirname(OUTMP4), { recursive: true });
if (typed) { sh(PY + ' ' + C.path.join(REPO, 'scripts/film_cli_in_action/keys.py') + ' ' + C.path.join(B, 'rec/keys.json') + ' ' + SEC + ' ' + C.path.join(B, 'keys.wav') + ' > ' + C.path.join(B, 'keys.log') + ' 2>&1'); say(C.fs.readFileSync(C.path.join(B, 'keys.log'), 'utf8').trim());
  sh('ffmpeg -y -v error -i ' + C.path.join(B, 'film_voice.mp4') + ' -i ' + C.path.join(B, 'keys.wav') + ' -filter_complex "[1:a]volume=0.8[k];[0:a][k]amix=inputs=2:duration=first:normalize=0[a]" -map 0:v -c:v copy -map "[a]" -c:a aac -b:a 192k ' + OUTMP4);
  const k2 = cp.spawnSync(PY, [C.path.join(REPO, 'scripts/film_cli_in_action/k2.py'), B, C.path.join(B, 'film_voice.mp4'), OUTMP4, C.path.join(FIT, 'en.ass')], { encoding: 'utf8' }); C.fs.writeFileSync(C.path.join(B, 'k2.log'), k2.stdout + k2.stderr); say((k2.stdout || '').trim().split('\n').slice(-3).join('\n'));
} else { C.fs.copyFileSync(C.path.join(B, 'film_voice.mp4'), OUTMP4); say('§KEYS none: no typed line in this cut; K2 not applicable'); }
// ---- 5 the numbers of the result ----
const pr = (f, s) => cp.spawnSync('ffprobe', ['-v', 'error'].concat(s ? ['-select_streams', s] : [], ['-show_entries', f, '-of', 'csv=p=0', OUTMP4]), { encoding: 'utf8' }).stdout.trim();
const vd = pr('stream=duration', 'v:0'), ad = pr('stream=duration', 'a:0'), fd = pr('format=duration');
const sil = cp.spawnSync('ffmpeg', ['-hide_banner', '-i', OUTMP4, '-af', 'silencedetect=n=-40dB:d=1', '-f', 'null', '-'], { encoding: 'utf8' }).stderr; const gaps = [...sil.matchAll(/silence_duration: ([\d.]+)/g)].map(m => +m[1]);
say('§RESULT out=' + OUTMP4 + ' format_s=' + fd + ' video_stream_s=' + vd + ' audio_stream_s=' + ad + ' equal=' + (Math.abs(vd - ad) < 0.1) + ' longest_silence_s=' + (gaps.length ? Math.max(...gaps).toFixed(2) : '0') + ' silences>=1s=' + gaps.length);
plan.forEach(p => say('§SCENE scene=' + p.scene + ' id=' + p.id + ' start_s=' + (p.start / FPS).toFixed(2) + ' end_s=' + ((p.start + p.frames) / FPS).toFixed(2)));
C.fs.writeFileSync(C.path.join(B, 'build.log'), LOG.join('\n') + '\n'); say('§BUILD_DONE ' + OUTMP4);
