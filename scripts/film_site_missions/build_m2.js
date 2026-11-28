// ⚠ DO NOT REMOVE — FILM-M2 build: the recording (rec.json stills) + the cards -> the two-pane picture, the beat lengths from the MEASURED voice, the key sounds, the voice (Kokoro, local CPU), the mux. READ every log under <rec>/build/.
// Pipeline = the CLI-in-Action one (measure the voice -> beat lengths -> picture -> cues from the picture -> fit -> keys -> two-pass loudnorm mux -> K2), reused, not rewritten:
//   fit = scripts/film_replication_engine/film6/fit6/fit_kokoro_v3_k.py · keys = scripts/film_cli_in_action/keys.py · mux = .../fit6/mux_two_pass.py · K2 = scripts/film_cli_in_action/k2.py
// A beat whose recording is ok=false is DROPPED with its narration row (§CUE_DROPPED / §BEAT_DROPPED). Typed lines: key sounds first, the voice starts after the return key (0.3 s). No synthetic keys.
// Run: node build_m2.js <rec dir> <out.mp4>
'use strict';
const C = require('./common.js'), N = require('./narr_m2.js'), cp = require('child_process');
const REC = C.path.resolve(process.argv[2]), OUTMP4 = C.path.resolve(process.argv[3]), B = C.path.join(REC, 'build'), COMP = C.path.join(B, 'comp'), FIT = C.path.join(B, 'fit');
const REPO = C.path.resolve(__dirname, '..', '..'), PY = C.os.homedir() + '/.local/share/film_narration/venv/bin/python', FITPY = C.path.join(REPO, 'scripts/film_replication_engine/film6/fit6/fit_kokoro_v3_k.py'), MUXPY = C.path.join(REPO, 'scripts/film_replication_engine/film6/fit6/mux_two_pass.py');
for (const d of [B, COMP, FIT]) C.fs.mkdirSync(d, { recursive: true });
const LOG = []; const say = s => { LOG.push(s); console.log(s); }; const sh = (c, o) => cp.execSync(c, Object.assign({ maxBuffer: 1 << 28, encoding: 'utf8', env: Object.assign({}, process.env, { CUDA_VISIBLE_DEVICES: '' }) }, o || {}));
const J = JSON.parse(C.fs.readFileSync(C.path.join(REC, 'rec.json'), 'utf8')), FPS = J.fps, EV = C.fs.readFileSync(C.path.join(REC, 'evidence.log'), 'utf8');
if (OUTMP4 && C.fs.existsSync(OUTMP4)) { say('§REFUSED ' + OUTMP4 + ' exists (never overwritten)'); process.exit(5); }
// ---- facts for the voice (read from the recording's log, words made here) ----
const bw = /§BOOT_WEIGHT eager_bytes=(\d+) eager_MB=([\d.]+)/.exec(EV), gt = /§M2_GATES merged_gate_groups=(\S+)/.exec(EV);
const GN = { rules: 'rule check', 'film+filmsound': 'film', fourd: 'four D', still: 'photoreal still' };
const named = gt ? ['rules', 'film+filmsound', 'fourd', 'still'].filter(x => gt[1].split(',').indexOf(x) >= 0) : [];
const f = { eager_MB: bw ? Number(bw[2]) : null, groups_words: named.length ? named.map(x => GN[x]).join(', ').replace(/, ([^,]*)$/, ' and $1') : null };
say('§FACTS eager_MB=' + f.eager_MB + ' groups_named=' + named.join('+') + ' voice_groups="' + f.groups_words + '"');
const rb = Object.fromEntries(J.beats.map(b => [b.id, b])), all = N.beats(f), film = [];
all.forEach(b => { if (b.card) film.push(b); else if (rb[b.id] && rb[b.id].ok) film.push(b); else say('§BEAT_DROPPED id=' + b.id + ' scene=' + b.scene + ' (' + (rb[b.id] ? 'recorded but its evidence line is missing: ok=false' : 'not recorded') + ')'); });
J.beats.forEach(b => { if (!all.find(x => x.id === b.id)) say('§BEAT_NO_NARRATION id=' + b.id); });
const narr = film.filter(b => b.text);
// ---- 1 measure the voice ----
C.fs.copyFileSync(C.path.join(REPO, 'prompts/film_narration_ass_head.txt'), C.path.join(FIT, 'ass_head.txt'));
const tsv = (rows, file) => C.fs.writeFileSync(C.path.join(FIT, file), rows.map(r => [r.id, r.a.toFixed(2), r.b.toFixed(2), 'narr_m2.js ' + r.id, r.text, r.text].join('\t')).join('\n') + '\n');
tsv(narr.map(b => ({ id: b.id, a: 0, b: 999, text: b.text })), 'measure.tsv');
sh('cd ' + FIT + ' && rm -f *.wav && FILM_SEC=400 ' + PY + ' ' + FITPY + ' measure.tsv m 1.15 > measure.log 2>&1');
const speech = {}; C.fs.readFileSync(C.path.join(FIT, 'measure.log'), 'utf8').split('\n').forEach(l => { const m = /^§NARR_FIT (\S+) cue=\S+ room=\S+ dur=([\d.]+) -> (DETAIL|SHORT)/.exec(l); if (m) speech[m[1]] = +m[2]; else if (/^§NARR_FIT/.test(l)) say('§BEATMIN_PROBLEM ' + l); });
say('§MEASURE narrated=' + narr.length + ' speech_s=' + JSON.stringify(speech));
// ---- 2 beat lengths + the picture plan ----
const GAP = 0.3, TAIL = 1.2, plan = []; let tot = 0; const keys = []; const stillsOut = [];
film.forEach(b => {
  if (b.card) { const fr = Math.round(b.hold * FPS); plan.push({ id: b.id, start: tot, frames: fr, card: b.card, items: [{ card: b.card, frames: fr }], voiceAt: null }); tot += fr; return; }
  const st = rb[b.id].stills.map(x => Object.assign({}, x)), retIdx = st.findIndex(x => x.key === 'r');
  if (retIdx >= 0) st.forEach((x, i) => { if (i < retIdx) x.frames = x.frames == null ? 9 : Math.min(x.frames, 9); });   // before the return key every still is a fixed 0.3 s (the pace of a click-through): the voice cue is then exact (K2) and no silence passes ~7 s
  const fixed = st.reduce((s, x) => s + (x.frames || 0), 0), nflex = st.filter(x => x.frames == null).length;
  let off = 0, retEnd = null; st.forEach(x => { if (x.key === 'r') retEnd = off + x.frames; off += x.frames || 0; });
  const sp = speech[b.id] || 0, voiceAt = retEnd != null ? retEnd / FPS + GAP : GAP, lenS = Math.max(voiceAt + sp + TAIL, (fixed + nflex * 20) / FPS + (retEnd != null ? 3.0 : 0.5) * (nflex ? 1 : 0));
  let want = Math.round(lenS * FPS); const flexEach = nflex ? Math.floor((want - fixed) / nflex) : 0; if (nflex && flexEach < 8) want = fixed + nflex * 8;
  const items = []; let used = 0;
  st.forEach((x, i) => { let fr = x.frames != null ? x.frames : flexEach; const lastFlex = x.frames == null && st.slice(i + 1).every(y => y.frames != null); if (lastFlex) fr = want - used - st.slice(i + 1).reduce((s, y) => s + y.frames, 0);
    if (!nflex && i === st.length - 1) fr = want - used;   // no flex still: the last still holds the rest
    if (x.key) keys.push({ t: +((tot + used) / FPS).toFixed(4), k: x.key }); if (x.keys) x.keys.forEach(o => keys.push({ t: +((tot + used + o) / FPS).toFixed(4), k: 'k' }));
    items.push({ l: x.l, r: x.r, tap: x.tap, frames: fr }); used += fr; });
  plan.push({ id: b.id, start: tot, frames: want, items, voiceAt, speech: sp, typed: retEnd != null }); tot += want;
  say('§FILM_CUE beat=' + b.id + ' t=' + (plan[plan.length - 1].start / FPS).toFixed(3) + ' frames=' + want + ' typing_until_s=' + (retEnd != null ? (retEnd / FPS).toFixed(2) : '-') + ' voice_at_s=' + voiceAt.toFixed(2) + ' speech_s=' + sp.toFixed(2));
});
// ---- 3 the two-pane picture (ImageMagick, one composite per distinct pair of panes) ----
const W = 1920, H = 1080, PX = 16, PYY = 14, PH = C.PANE.h, PWm = C.PANE.w, PHONEH = PH, PHONEW = Math.round(C.PHONE.w * PH / C.PHONE.h), PHX = W - PX - PHONEW;
const ring = t => t ? `-stroke '#FF6B78' -strokewidth 5 -fill 'rgba(255,107,120,0.18)' -draw 'circle ${t[0]},${t[1]} ${t[0] + 24},${t[1]}' ` : '';
const cache = {}; let nComp = 0;
const idle = C.path.join(COMP, 'idle_phone.png');
sh(`convert -size ${C.PHONE.w}x${C.PHONE.h} xc:'#05070b' -fill '#1e293b' -pointsize 26 -gravity center -annotate +0+0 'no app open' ${idle}`);
function composite(l, r, tap) { const key = (l || '') + '|' + (r || '') + '|' + (tap ? tap.join(',') : ''); if (cache[key]) return cache[key]; const out = C.path.join(COMP, String(nComp++).padStart(5, '0') + '.png');
  const L = l ? C.path.join(REC, l) : null, R = r ? C.path.join(REC, r) : idle;
  const cmd = `convert -size ${W}x${H} xc:'#0b0f17' ` + (L ? `\\( '${L}' ${ring(tap)}\\) -geometry +${PX}+${PYY} -composite ` : '') +
    `\\( '${R}' -resize ${PHONEW}x${PHONEH}! \\) -geometry +${PHX}+${PYY} -composite -fill none -stroke '#475569' -strokewidth 3 -draw 'roundrectangle ${PHX - 2},${PYY - 2} ${PHX + PHONEW + 1},${PYY + PHONEH + 1} 10,10' ` +
    `-stroke none -fill '#94a3b8' -font DejaVu-Sans -pointsize 20 -annotate +${PX}+${PYY + PH + 26} 'OFFICE  (desktop)' -annotate +${PHX}+${PYY + PH + 26} 'SITE  (phone)   recorded in sequence' '${out}'`;
  sh(cmd); cache[key] = out; return out; }
const list = [];
plan.forEach(p => p.items.forEach(it => { const img = it.card ? C.path.join(REC, 'cards', it.card === 'cover' ? 'cover.png' : 'last.png') : composite(it.l, it.r, it.tap); list.push("file '" + img + "'\nduration " + (it.frames / FPS).toFixed(6)); stillsOut.push(it.frames); }));
const lastImg = list[list.length - 1].match(/file '([^']+)'/)[1]; C.fs.writeFileSync(C.path.join(B, 'list.txt'), list.join('\n') + "\nfile '" + lastImg + "'\n");
say('§PICTURE composites=' + nComp + ' stills=' + stillsOut.length + ' planned_frames=' + tot + ' panes: office ' + PWm + 'x' + PH + ' at x=' + PX + ', phone ' + PHONEW + 'x' + PHONEH + ' at x=' + PHX);
sh('ffmpeg -y -v error -f concat -safe 0 -i ' + C.path.join(B, 'list.txt') + ' -vf fps=' + FPS + ',format=yuv420p -vsync cfr -frames:v ' + tot + ' -c:v libx264 -crf 17 ' + C.path.join(B, 'film_silent.mp4'));
const got = +sh('ffprobe -v error -count_frames -select_streams v:0 -show_entries stream=nb_read_frames -of csv=p=0 ' + C.path.join(B, 'film_silent.mp4')).trim();
say('§FILM_DONE dur=' + (got / FPS).toFixed(3) + ' frames=' + got + ' planned=' + tot + (got === tot ? '' : ' MISMATCH')); if (got !== tot) process.exit(1);
C.fs.mkdirSync(C.path.join(B, 'rec'), { recursive: true }); C.fs.writeFileSync(C.path.join(B, 'rec', 'keys.json'), JSON.stringify(keys));
say('§FILM_KEYS typed=' + keys.filter(x => x.k === 'k').length + ' returns=' + keys.filter(x => x.k === 'r').length);
// ---- 4 cues from the picture (the voice of a typed beat starts after its return key), fit, keys, mux, K2 ----
const rows = []; narr.forEach((b, i) => { const p = plan.find(x => x.id === b.id), nx = plan[plan.indexOf(p) + 1]; rows.push({ id: b.id, a: p.start / FPS + p.voiceAt, b: (nx ? nx.start : tot) / FPS, text: b.text }); });
tsv(rows, 'cues.tsv'); const SEC = (tot / FPS).toFixed(4);
sh('cd ' + FIT + ' && rm -f *.wav && FILM_SEC=' + SEC + ' ' + PY + ' ' + FITPY + ' cues.tsv en 1.15 > fit.log 2>&1');
const fitLog = C.fs.readFileSync(C.path.join(FIT, 'fit.log'), 'utf8'); C.fs.writeFileSync(C.path.join(B, 'fit.log'), fitLog);
const nf = fitLog.split('\n').filter(l => /^§NARR_FIT/.test(l)); nf.forEach(l => say(l.slice(0, 200))); fitLog.split('\n').filter(l => /^§NARR_TONE/.test(l)).forEach(l => say(l.slice(0, 200)));
const detail = nf.filter(l => /-> DETAIL/.test(l)).length, wrong = (fitLog.match(/§NARR_TONE .* WRONG/g) || []).length; say('§NARR_SUMMARY rows=' + nf.length + ' detail=' + detail + ' short_or_skip=' + (nf.length - detail) + ' tone_wrong=' + wrong + ' ' + (detail === nf.length && wrong === 0 ? 'PASS' : 'FAIL'));
plan.forEach(p => say('§FILM_CUE_LOG beat=' + p.id + ' t=' + (p.start / FPS).toFixed(3)));
C.fs.writeFileSync(C.path.join(B, 'record.log'), plan.map(p => '§FILM_CUE beat=' + p.id + ' t=' + (p.start / FPS).toFixed(3)).join('\n') + '\n§FILM_DONE dur=' + (tot / FPS).toFixed(3) + '\n');
C.fs.rmSync(C.path.join(B, 'film_voice.mp4'), { force: true });
sh('cd ' + FIT + ' && FILM_SEC=' + SEC + ' ' + PY + ' ' + MUXPY + ' en ' + C.path.join(B, 'film_silent.mp4') + ' ' + C.path.join(B, 'film_voice.mp4') + ' > mux.log 2>&1; cat mux.log | tail -3'); C.fs.writeFileSync(C.path.join(B, 'mux.log'), C.fs.readFileSync(C.path.join(FIT, 'mux.log'), 'utf8'));
sh(PY + ' ' + C.path.join(REPO, 'scripts/film_cli_in_action/keys.py') + ' ' + C.path.join(B, 'rec/keys.json') + ' ' + SEC + ' ' + C.path.join(B, 'keys.wav') + ' > ' + C.path.join(B, 'keys.log') + ' 2>&1'); say(C.fs.readFileSync(C.path.join(B, 'keys.log'), 'utf8').trim());
C.fs.mkdirSync(C.path.dirname(OUTMP4), { recursive: true });
sh('ffmpeg -y -v error -i ' + C.path.join(B, 'film_voice.mp4') + ' -i ' + C.path.join(B, 'keys.wav') + ' -filter_complex "[1:a]volume=0.8[k];[0:a][k]amix=inputs=2:duration=first:normalize=0[a]" -map 0:v -c:v copy -map "[a]" -c:a aac -b:a 192k ' + OUTMP4);
const k2 = cp.spawnSync(PY, [C.path.join(REPO, 'scripts/film_cli_in_action/k2.py'), B, C.path.join(B, 'film_voice.mp4'), OUTMP4, C.path.join(FIT, 'en.ass')], { encoding: 'utf8' }); C.fs.writeFileSync(C.path.join(B, 'k2.log'), k2.stdout + k2.stderr); say((k2.stdout || '').trim().split('\n').slice(-3).join('\n'));
C.fs.writeFileSync(C.path.join(B, 'build.log'), LOG.join('\n') + '\n'); say('§BUILD_DONE ' + OUTMP4);
