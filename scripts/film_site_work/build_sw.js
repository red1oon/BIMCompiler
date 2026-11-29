// ⚠ DO NOT REMOVE — FILM "Site work" build: the recording (rec.json stills) + the cards (cover, zoom) -> the picture, the beat lengths from the MEASURED voice, the voice (Kokoro, local CPU), the key sounds
// (only where a typed line exists), the mux. READ every log under <rec>/build/. Pipeline = the house one (CLI-in-Action / FILM-M2 rc1), reused, not rewritten:
//   fit = scripts/film_replication_engine/film6/fit6/fit_kokoro_v3_k.py · keys = scripts/film_cli_in_action/keys.py · mux = .../fit6/mux_two_pass.py · K2 = scripts/film_cli_in_action/k2.py (only with a typed line)
// A scene whose recording is ok=false is DROPPED with its narration row (§BEAT_DROPPED). Typed lines: key sounds first, the voice starts after the return key (0.3 s). No synthetic keys.
// Run: node build_sw.js <rec dir> <cards dir> <out.mp4> [--partial]      (--partial: only the scenes present in rec.json + the cover/zoom; no last card)
'use strict';
const C = require('./common.js'), N = require('./narr_sw.js'), cp = require('child_process');
const REC = C.path.resolve(process.argv[2]), CARDS = C.path.resolve(process.argv[3]), OUTMP4 = C.path.resolve(process.argv[4]), PARTIAL = process.argv.includes('--partial');
const B = C.path.join(REC, 'build'), COMP = C.path.join(B, 'comp'), FIT = C.path.join(B, 'fit'), REPO = C.path.resolve(__dirname, '..', '..');
const PY = C.os.homedir() + '/.local/share/film_narration/venv/bin/python', FITPY = C.path.join(REPO, 'scripts/film_replication_engine/film6/fit6/fit_kokoro_v3_k.py'), MUXPY = C.path.join(REPO, 'scripts/film_replication_engine/film6/fit6/mux_two_pass.py');
for (const d of [B, COMP, FIT]) C.fs.mkdirSync(d, { recursive: true });
const LOG = []; const say = s => { LOG.push(s); console.log(s); }; const sh = (c, o) => cp.execSync(c, Object.assign({ maxBuffer: 1 << 28, encoding: 'utf8', env: Object.assign({}, process.env, { CUDA_VISIBLE_DEVICES: '' }) }, o || {}));
const J = JSON.parse(C.fs.readFileSync(C.path.join(REC, 'rec.json'), 'utf8')), FPS = J.fps;
if (OUTMP4 && C.fs.existsSync(OUTMP4)) { say('§REFUSED ' + OUTMP4 + ' exists (never overwritten)'); process.exit(5); }
const EV = C.fs.readFileSync(C.path.join(REC, 'evidence.log'), 'utf8'), gl = /^scene=5 beat=s5 §GO_THERE level=room .* side=(\S*) side_m=/m.exec(EV);
const f = { n: J.listTotal, side: gl ? gl[1] !== '' : undefined }; say('§FACTS n=' + f.n + ' (the opened pair\'s list total, §SW_LIST in the take\'s log) side=' + f.side + ' (§GO_THERE side= of scene 5 is ' + (gl ? JSON.stringify(gl[1]) : 'not in the log') + ')');
const rb = Object.fromEntries(J.beats.map(b => [b.id, b])), all = N.beats(f), film = [];
all.forEach(b => { if (b.card) { if (b.card === 'last' && PARTIAL) return; film.push(b); } else if (rb[b.id] && rb[b.id].ok) film.push(b); else if (!PARTIAL || rb[b.id]) say('§BEAT_DROPPED id=' + b.id + ' scene=' + b.scene + ' (' + (rb[b.id] ? 'recorded but an evidence line is missing: ok=false' : 'not recorded') + ')'); });
const narr = film.filter(b => b.text);
// ---- 1 measure the voice (every line of the script, so scenes not assembled yet get their seconds too) ----
C.fs.copyFileSync(C.path.join(REPO, 'prompts/film_narration_ass_head.txt'), C.path.join(FIT, 'ass_head.txt'));
const tsv = (rows, file) => C.fs.writeFileSync(C.path.join(FIT, file), rows.map(r => [r.id, r.a.toFixed(2), r.b.toFixed(2), 'narr_sw.js ' + r.id, r.text, r.text].join('\t')).join('\n') + '\n');
const allText = all.filter(b => b.text); tsv(allText.map(b => ({ id: b.id, a: 0, b: 999, text: b.text })), 'measure.tsv');
sh('cd ' + FIT + ' && rm -f *.wav && FILM_SEC=400 ' + PY + ' ' + FITPY + ' measure.tsv m 1.15 > measure.log 2>&1');
const speech = {}; C.fs.readFileSync(C.path.join(FIT, 'measure.log'), 'utf8').split('\n').forEach(l => { const m = /^§NARR_FIT (\S+) cue=\S+ room=\S+ dur=([\d.]+) -> (DETAIL|SHORT)/.exec(l); if (m) speech[m[1]] = +m[2]; else if (/^§NARR_FIT/.test(l)) say('§BEATMIN_PROBLEM ' + l); });
say('§MEASURE lines=' + allText.length + ' speech_s=' + JSON.stringify(speech));
const VDIR = C.path.join(C.WORK, 'voice'); C.fs.mkdirSync(VDIR, { recursive: true }); C.fs.readdirSync(FIT).filter(x => /^m_.*\.wav$/.test(x)).forEach(x => C.fs.copyFileSync(C.path.join(FIT, x), C.path.join(VDIR, x))); say('§VOICE_SAVED ' + C.fs.readdirSync(VDIR).length + ' clips in ' + VDIR);
// ---- 2 beat lengths + the picture plan ----
const GAP = 0.3, TAIL = 1.4, MINFLEX = 1.2, plan = []; let tot = 0; const keys = [];
film.forEach(b => {
  if (b.card === 'cover') { const hold = Math.round(b.hold * FPS), zf = C.fs.readdirSync(C.path.join(CARDS, 'zoom')).filter(x => /\.png$/.test(x)).sort();
    plan.push({ id: b.id, scene: 0, start: tot, frames: hold + zf.length, items: [{ img: C.path.join(CARDS, 'cover.png'), frames: hold }].concat(zf.map(z => ({ img: C.path.join(CARDS, 'zoom', z), frames: 1 }))), voiceAt: null }); tot += hold + zf.length;
    say('§FILM_CUE beat=cover t=0.000 frames=' + (hold + zf.length) + ' seconds=' + ((hold + zf.length) / FPS).toFixed(2) + ' (cover ' + b.hold + ' s + zoom ' + (zf.length / FPS).toFixed(2) + ' s)'); return; }
  if (b.card === 'last') { const fr = Math.round(b.hold * FPS); plan.push({ id: b.id, scene: 8, start: tot, frames: fr, items: [{ img: C.path.join(CARDS, 'last.png'), frames: fr }], voiceAt: null }); tot += fr; say('§FILM_CUE beat=last t=' + (plan[plan.length - 1].start / FPS).toFixed(3) + ' frames=' + fr); return; }
  const st = rb[b.id].stills.map(x => Object.assign({}, x)), retIdx = st.findIndex(x => x.key === 'r');
  if (retIdx >= 0) st.forEach((x, i) => { if (i < retIdx) x.frames = x.frames == null ? 9 : Math.min(x.frames, 9); });
  const fixed = st.reduce((s, x) => s + (x.frames || 0), 0), nflex = st.filter(x => x.frames == null).length;
  let off = 0, retEnd = null; st.forEach(x => { if (x.key === 'r') retEnd = off + x.frames; off += x.frames || 0; });
  const sp = speech[b.id] || 0, voiceAt = retEnd != null ? retEnd / FPS + GAP : GAP, lenS = Math.max(voiceAt + sp + TAIL, fixed / FPS + nflex * MINFLEX);
  let want = Math.round(lenS * FPS); const flexEach = nflex ? Math.floor((want - fixed) / nflex) : 0; const items = []; let used = 0;
  st.forEach((x, i) => { let fr = x.frames != null ? x.frames : flexEach; const lastFlex = x.frames == null && st.slice(i + 1).every(y => y.frames != null); if (lastFlex) fr = want - used - st.slice(i + 1).reduce((s, y) => s + y.frames, 0);
    if (!nflex && i === st.length - 1) fr = want - used;
    if (x.key) keys.push({ t: +((tot + used) / FPS).toFixed(4), k: x.key }); if (x.keys) x.keys.forEach(o => keys.push({ t: +((tot + used + o) / FPS).toFixed(4), k: 'k' })); items.push({ x, frames: fr }); used += fr; });
  plan.push({ id: b.id, scene: b.scene, start: tot, frames: want, items, voiceAt, speech: sp, typed: retEnd != null }); tot += want;
  say('§FILM_CUE beat=' + b.id + ' scene=' + b.scene + ' t=' + (plan[plan.length - 1].start / FPS).toFixed(3) + ' frames=' + want + ' seconds=' + (want / FPS).toFixed(2) + ' voice_at_s=' + voiceAt.toFixed(2) + ' speech_s=' + sp.toFixed(2) + ' slack_s=' + (want / FPS - voiceAt - sp).toFixed(2));
});
// ---- 3 the picture: full frame (office) or split (office left, phone right); a ring where a tap happens ----
const W = 1920, H = 1080, LW = 1400, LH = 788, LX = 16, LY = 44, PHH = 836, PHW = Math.round(C.PHONE.w * PHH / C.PHONE.h), PHX = W - 16 - PHW, PHY = 44;
const ring = (t, sx, ox, oy) => t ? `-stroke '#FF6B78' -strokewidth 5 -fill 'rgba(255,107,120,0.18)' -draw 'circle ${Math.round(ox + t[0] * sx)},${Math.round(oy + t[1] * sx)} ${Math.round(ox + t[0] * sx + 24)},${Math.round(oy + t[1] * sx)}' ` : '';
const cache = {}; let nComp = 0; const FONT = 'DejaVu-Sans';
function composite(x) { const key = [x.mode, x.l, x.r, x.tap, x.tapR].join('|'); if (cache[key]) return cache[key]; const out = C.path.join(COMP, String(nComp++).padStart(5, '0') + '.png'), L = C.path.join(REC, x.l);
  if (x.mode === 'full') sh(`convert '${L}' ${ring(x.tap, 1, 0, 0)}'${out}'`);
  else { const R = C.path.join(REC, x.r), sL = LW / 1920, sP = PHW / C.PHONE.w;
    sh(`convert -size ${W}x${H} xc:'#0b0f17' \\( '${L}' -resize ${LW}x${LH}! \\) -geometry +${LX}+${LY} -composite \\( '${R}' -resize ${PHW}x${PHH}! \\) -geometry +${PHX}+${PHY} -composite ` +
      `-fill none -stroke '#475569' -strokewidth 3 -draw 'roundrectangle ${PHX - 2},${PHY - 2} ${PHX + PHW + 1},${PHY + PHH + 1} 10,10' ${ring(x.tapR, sP, PHX, PHY)}${ring(x.tap, sL, LX, LY)}` +
      `-stroke none -fill '#94a3b8' -font ${FONT} -pointsize 20 -annotate +${LX}+30 'OFFICE' -annotate +${PHX}+30 'SITE  (phone)' '${out}'`); }
  cache[key] = out; return out; }
const list = [], planned = [];
plan.forEach(p => p.items.forEach(it => { const img = it.img || composite(it.x); list.push("file '" + img + "'\nduration " + (it.frames / FPS).toFixed(6)); planned.push(it.frames); }));
const lastImg = list[list.length - 1].match(/file '([^']+)'/)[1]; C.fs.writeFileSync(C.path.join(B, 'list.txt'), list.join('\n') + "\nfile '" + lastImg + "'\n");
say('§PICTURE composites=' + nComp + ' stills=' + planned.length + ' planned_frames=' + tot + ' office_pane=' + LW + 'x' + LH + '@' + LX + ',' + LY + ' phone_pane=' + PHW + 'x' + PHH + '@' + PHX + ',' + PHY);
sh('ffmpeg -y -v error -f concat -safe 0 -i ' + C.path.join(B, 'list.txt') + ' -vf fps=' + FPS + ',format=yuv420p -vsync cfr -frames:v ' + tot + ' -c:v libx264 -crf 17 ' + C.path.join(B, 'film_silent.mp4'));
const got = +sh('ffprobe -v error -count_frames -select_streams v:0 -show_entries stream=nb_read_frames -of csv=p=0 ' + C.path.join(B, 'film_silent.mp4')).trim();
say('§FILM_DONE dur=' + (got / FPS).toFixed(3) + ' frames=' + got + ' planned=' + tot + (got === tot ? '' : ' MISMATCH')); if (got !== tot) process.exit(1);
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
} else { C.fs.copyFileSync(C.path.join(B, 'film_voice.mp4'), OUTMP4); say('§KEYS none: no typed line in this cut (scenes 0,1,4,5 type nothing); K2 not applicable'); }
// ---- 5 the numbers of the result ----
const pr = f => cp.spawnSync('ffprobe', ['-v', 'error', '-show_entries', f, '-of', 'csv=p=0', OUTMP4], { encoding: 'utf8' }).stdout.trim();
const vd = pr('stream=duration -select_streams v:0'), ad = pr('stream=duration -select_streams a:0'), fd = pr('format=duration');
const sil = cp.spawnSync('ffmpeg', ['-hide_banner', '-i', OUTMP4, '-af', 'silencedetect=n=-40dB:d=1', '-f', 'null', '-'], { encoding: 'utf8' }).stderr; const gaps = [...sil.matchAll(/silence_duration: ([\d.]+)/g)].map(m => +m[1]);
say('§RESULT out=' + OUTMP4 + ' format_s=' + fd + ' video_stream_s=' + vd + ' audio_stream_s=' + ad + ' equal=' + (Math.abs(vd - ad) < 0.1) + ' longest_silence_s=' + (gaps.length ? Math.max(...gaps).toFixed(2) : '0') + ' silences>=1s=' + gaps.length);
plan.forEach(p => say('§SCENE scene=' + p.scene + ' id=' + p.id + ' start_s=' + (p.start / FPS).toFixed(2) + ' end_s=' + ((p.start + p.frames) / FPS).toFixed(2)));
C.fs.writeFileSync(C.path.join(B, 'build.log'), LOG.join('\n') + '\n'); say('§BUILD_DONE ' + OUTMP4);
