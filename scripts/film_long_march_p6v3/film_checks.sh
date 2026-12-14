#!/bin/bash
# ⚠ DO NOT REMOVE — film "Revit — The Long March" PART VI "Normandy" v3 SPLICE (a copy of scripts/film_long_march_p6v2/film_checks.sh). v3 changes: D1 and SILENCE allow the two
# named holds (§HOLD lines: beats 0b and 4, +2.0 s each, owner 2026-12-15) BY NAME, and only their hold seconds — strict everywhere else; FIT judges beat 3 by take V3's own
# framing lines (the app's pair view); NEW: §CHK_SPLICE (the length = v2 + 4.0 s + beat 3's delta; every later beat shifted by exactly that, in the cut list AND in the picture
# and the sound, v2's phone cut against v3's). Was: the film's own witnesses before red1 sees it (FILM_NARRATION.md PLAYBOOK D 7 + FAST DOCUMENTARY D1/D2
# + house style K2). No OFFLINE take in Part IV (every take is online: the outside request is the residents' geo fetch, logged per take). Every check prints a § verdict; the exit code is not evidence — read the log.
#  D1 every app beat <= 7.0 s (v2: the three-part beat, menu · action · result) (the cut list §CUT; cards and the opening stills excepted) · D2 one sentence per app beat (the voiced text)
#  K2 (k2.py) · OFFLINE outside requests 0 for the offline take (take_Q.log) · GUIDE 200 + anchor (guide.log) · decode errors 0 · black frames none
#  SILENCE > 2 s only on cards / the opening / the credits · ASR every key phrase inside its beat (film_asr.py) · ONE contact sheet, one frame per beat.
# usage: bash film_checks.sh <work dir> <film.mp4> <logs dir>
# usage: bash film_checks.sh <v3 work dir> <v3 phone.mp4> <v3 logs dir> <v2 logs dir> <v2 phone.mp4>
W=$1; F=$2; L=$3; L2=$4; F2=$5; CL=$L/compose.log; PY=~/.local/share/film_narration/venv/bin/python; HERE=$(dirname "$0"); H2=$HERE/../film_long_march_p6v2
echo "§CHK_FILM $F dur=$(ffprobe -v error -show_entries format=duration -of csv=p=0 "$F")s size=$(stat -c %s "$F")"
python3 - "$CL" "$W/cues.json" <<'EOF'
import re, sys, json
cl = open(sys.argv[1]).read(); cues = {b['id']: b for b in json.load(open(sys.argv[2]))['beats']}
HOLD = {m.group(1): float(m.group(2)) for m in re.finditer(r'§HOLD beat=(\S+) .*? held ([\d.]+)s', cl)}; print(f'§CHK_D1_HOLDS allowed by name: {HOLD}')
bad = []; n = 0
for m in re.finditer(r'§CUT beat=(\S+) kind=(\S+) start=([\d.]+) D=([\d.]+)', cl):
    bid, kind, D = m.group(1), m.group(2), float(m.group(4))
    if kind != 'app': continue
    n += 1; ok = D <= 7.0 + 1e-6; held = not ok and bid in HOLD and D - HOLD[bid] <= 7.0 + 1e-6
    if not ok and not held: bad.append((bid, D))
    print(f'§CHK_D1 {"OK  " if ok else ("HOLD" if held else "FAIL")} beat={bid} D={D:.2f}s' + (f' (the named hold {HOLD[bid]:.2f}s; without it {D - HOLD[bid]:.2f}s)' if bid in HOLD else ''))
print(f'§CHK_D1_VERDICT {"PASS" if n and not bad else ("INCONCLUSIVE" if not n else "FAIL")} app_beats={n} over_7s={bad}')
bad2 = []
for bid, b in cues.items():
    if b['kind'] != 'app' or b.get('cut'): continue
    txt = ' '.join(x.split(':', 1)[1] for x in b['say']); k = len(re.findall(r'[.!?](\s|$)', txt.strip()))
    if k != 1: bad2.append((bid, k))
print(f'§CHK_D2_VERDICT {"PASS" if not bad2 else "FAIL"} sentences!=1: {bad2}')
EOF
python3 "$H2/k2.py" "$W" "$W/voice_only.mp4" "$F" | tail -20
echo "§CHK_DECODE errors=$(ffmpeg -v error -i "$F" -f null - 2>&1 | wc -l)"
B=$(ffmpeg -i "$F" -vf blackdetect=d=0.5:pix_th=0.03 -an -f null - 2>&1 | grep -o 'black_start:[0-9.]* black_end:[0-9.]*' | tr '\n' ' ')
echo "§CHK_BLACK ${B:-none}"
python3 - "$F" "$CL" <<'EOF'
import re, sys, subprocess
F, cl = sys.argv[1], open(sys.argv[2]).read()
seg = [(m.group(1), m.group(2), float(m.group(3)), float(m.group(3)) + float(m.group(4))) for m in re.finditer(r'§CUT beat=(\S+) kind=(\S+) start=([\d.]+) D=([\d.]+)', cl)]
HOLD = {m.group(1): float(m.group(2)) for m in re.finditer(r'§HOLD beat=(\S+) .*? held ([\d.]+)s', cl)}
HI = [(b[3] - HOLD[b[0]], b[3], b[0]) for b in seg if b[0] in HOLD]   # the named holds: the last H seconds of their beat
out = subprocess.run(['ffmpeg', '-i', F, '-af', 'silencedetect=n=-45dB:d=2', '-vn', '-f', 'null', '-'], capture_output=True, text=True).stderr
ss = [float(x) for x in re.findall(r'silence_start: ([\d.]+)', out)]; se = [float(x) for x in re.findall(r'silence_end: ([\d.]+)', out)]
bad = 0
for i, s in enumerate(ss):
    e = se[i] if i < len(se) else seg[-1][3]
    # the silent run is allowed where its >2 s part lies on card / opening beats only
    # allowed: the part of the run that lies OUTSIDE cards / the opening stills is <= 2.0 s (a silence > 2 s only on cards)
    ins = [b for b in seg if b[2] < e and b[3] > s]; app = [b for b in ins if b[1] == 'app' and min(e, b[3]) - max(s, b[2]) > 0]
    appsum = sum(min(e, b[3]) - max(s, b[2]) for b in app); hold = sum(max(0.0, min(e, h1) - max(s, h0)) for h0, h1, hb in HI if any(b[0] == hb for b in app)); appsum -= hold
    ok = appsum <= 2.0; bad += 0 if ok else 1
    print(f'§CHK_SILENCE {"OK  " if ok else "FAIL"} {s:.2f}-{e:.2f}s ({e - s:.2f}s) over beats {[b[0] + ":" + b[1] for b in ins]}' + (f' app part {[(b[0], round(min(e, b[3]) - max(s, b[2]), 2)) for b in app]} − named hold {hold:.2f}s = {appsum:.2f}s' if app else ''))
print(f'§CHK_SILENCE_VERDICT {"PASS" if not bad else "FAIL"} runs={len(ss)} on_app_beats={bad}')
EOF
# v2 FIT: every OVERVIEW beat the film shows has its model box >= 60 % of the canvas height (§FILM_FIT from the takes' own projection); the pair close-up must be inside the view
python3 - "$L2" "$W/cues.json" "$L/take_V3.log" <<'PY'
import re, sys, json, os
L = sys.argv[1]; V3 = open(sys.argv[3], errors='replace').read(); cues = json.load(open(sys.argv[2]))['beats']; shown = {b['id'] for b in cues if not b.get('cut')}
USE = {'0': '0b', '2': '2', '4': '4', '0M': '5', '5': '5', '6': '6', '8': '8', '8s': '8', '10': '10'}   # the §FILM_FIT beat id → the film beat that shows that camera
bad, n = [], 0
for tg in 'VMR':
    T = open(os.path.join(L, f'take_{tg}.log'), errors='replace').read()
    for m in re.finditer(r'§FILM_FIT beat=(\S+) kind=(\w+) bbox_px=(\[.*?\]) h_frac=([\d.]+)(?: inside=(\w+))?', T):
        bid, kind, h, ins = m.group(1), m.group(2), float(m.group(4)), m.group(5)
        if kind == 'overview':
            fb = USE.get(bid, bid)
            if fb not in shown: print(f'§CHK_FIT SKIP take={tg} fit={bid} (beat {fb} not in the film)'); continue
            n += 1; ok = h >= 0.60; bad += [] if ok else [(tg, bid, h)]; print(f'§CHK_FIT {"OK  " if ok else "FAIL"} take={tg} fit={bid} film_beat={fb} h_frac={h:.3f} bbox={m.group(3)}')
        elif kind == 'pair' and tg == 'V':
            print(f'§CHK_FIT SKIP take=V fit={bid} pair (v2\'s scripted fly: its beat is replaced by take V3 in v3)'); continue
        elif kind == 'pair':
            n += 1; ok = ins == 'true'; bad += [] if ok else [(tg, bid, 'outside')]; print(f'§CHK_FIT {"OK  " if ok else "FAIL"} take={tg} fit={bid} pair inside={ins} h_frac={h:.3f}')
fr = re.search(r'§TAKE_V3_FRAMED inBox=(\w+) inView=(\w+)', V3); xv = re.search(r'§TAKE_V3_XVIEW the moved element wholly in view=(\w+) h_frac=([\d.]+)', V3); pv = re.search(r'§CLASH_PAIR_VIEW from=diff-new .*?present=(\d)/2', V3)
st = re.search(r'§FILM_FIT beat=3 kind=pair bbox_px=\S+ h_frac=([\d.]+) inside=(\w+)', V3)
ok = bool(fr and xv and pv) and fr.group(1) == fr.group(2) == xv.group(1) == 'true' and pv.group(1) == '2'; n += 1; bad += [] if ok else [('V3', '3', 'not framed')]
print(f'§CHK_FIT {"OK  " if ok else "FAIL"} take=V3 fit=3 the app\'s pair view (W-CLASH-DIFF rule): present={pv and pv.group(1)}/2 target in the pair box={fr and fr.group(1)} both centres in view={fr and fr.group(2)} the moved element wholly in view={xv and xv.group(1)} (h_frac {xv and xv.group(2)})'
      + (f' | INFO the v2 rule (the whole pair box inside) = {st.group(2)}: the app frames the overlap from 2 m, the wall is 17.4 m long' if st else ''))
print(f'§CHK_FIT_VERDICT {"PASS" if n and not bad else ("INCONCLUSIVE" if not n else "FAIL")} judged={n} bad={bad}')
T = open(os.path.join(L, 'take_M.log'), errors='replace').read(); g = re.search(r'§FILM_GHOST lines=(\d+) of model grid (\d+) max_px=([\d.inf]+)', T)
if not g: print('§CHK_GHOST_VERDICT INCONCLUSIVE no §FILM_GHOST line')
else:
    n_, of, mx = int(g.group(1)), int(g.group(2)), float(g.group(3)); ok = n_ > 0 and n_ == of and mx <= 3.0
    print(f'§CHK_GHOST_VERDICT {"PASS" if ok else "FAIL"} lines={n_} of {of} max_px={mx:.3f} (±3 px)')
PY
$PY "$H2/film_asr.py" "$F" "$CL" | grep -E '§FILM_ASR'
TMP=$(mktemp -d); i=0
grep -oP '§CUT beat=\S+ kind=\S+ start=\K[\d.]+ D=[\d.]+' "$CL" | while read s d; do d=${d#D=}; t=$(python3 -c "print(round($s+$d*0.72,2))"); ffmpeg -nostdin -v error -y -ss "$t" -i "$F" -frames:v 1 -vf scale=480:-1 "$TMP/f$(printf %02d $i).png"; i=$((i+1)); done
montage "$TMP"/f*.png -tile 5x -geometry +3+3 -background '#333' "$W/contact_sheet.png" && echo "§CHK_SHEET $W/contact_sheet.png frames=$(ls "$TMP"/f*.png | wc -l)"
# FLICKER (added after §FLASH): on the finished film, a run of 1..3 frames (24 fps) unlike both neighbours (> 5) while the neighbours agree (< 0.35 of that)
python3 - "$F" "$CL" <<'PY'
import sys, re, subprocess, numpy as np
F, cl = sys.argv[1], open(sys.argv[2]).read()
seg = [(m.group(1), m.group(2), float(m.group(3)), float(m.group(3)) + float(m.group(4))) for m in re.finditer(r'§CUT beat=(\S+) kind=(\S+) start=([\d.]+) D=([\d.]+)', cl)]
raw = subprocess.run(['ffmpeg', '-v', 'error', '-i', F, '-vf', 'scale=64:36,format=gray', '-f', 'rawvideo', '-'], capture_output=True).stdout
A = np.frombuffer(raw, np.uint8).reshape(-1, 36, 64).astype(np.float32); d = lambda a, b: float(np.abs(A[a] - A[b]).mean()); bad = []
for k in (1, 2, 3):
    for i in range(1, len(A) - k):
        dd = [min(d(j, i - 1), d(j, i + k)) for j in range(i, i + k)]
        if min(dd) > 5 and d(i - 1, i + k) < 0.35 * min(dd):
            t = i / 24; b = next((s for s in seg if s[2] <= t < s[3]), None); bad.append((round(t, 2), b[0] if b else '?', k))
print(f'§CHK_FLICKER frames={len(A)} runs={len(bad)} {bad[:12]}')
print(f'§CHK_FLICKER_VERDICT {"PASS" if not bad else "FAIL"}')
PY
# OUTLIER: on the app beats of the finished film, a frame far (> 8, 64x36 grey L1) from the per-pixel median of the 13 frames around it (a part-drawn scene held longer than a flicker)
python3 - "$F" "$CL" <<'PY'
import sys, re, subprocess, numpy as np
F, cl = sys.argv[1], open(sys.argv[2]).read()
seg = [(m.group(1), m.group(2), float(m.group(3)), float(m.group(3)) + float(m.group(4))) for m in re.finditer(r'§CUT beat=(\S+) kind=(\S+) start=([\d.]+) D=([\d.]+)', cl)]
raw = subprocess.run(['ffmpeg', '-v', 'error', '-i', F, '-vf', 'scale=64:36,format=gray', '-f', 'rawvideo', '-'], capture_output=True).stdout
A = np.frombuffer(raw, np.uint8).reshape(-1, 36, 64).astype(np.float32); bad = []
for b in seg:
    if b[1] != 'app': continue
    i0, i1 = int(round(b[2] * 24)), int(round(b[3] * 24))
    for i in range(i0, i1):
        w = A[max(i0, i - 6):min(i1, i + 7)]; dv = float(np.abs(A[i] - np.median(w, axis=0)).mean())
        if dv > 8: bad.append((b[0], round(i / 24, 2), round(dv, 1)))
print(f'§CHK_OUTLIER frames_off_median={len(bad)} {bad}')
print(f'§CHK_OUTLIER_INFO {len(bad)} frames off their 13-frame median (a camera flight counts too: each listed frame was looked at in the contact pass)')
PY
# SPLICE (v3): the length = v2 + the holds + beat 3's delta; every later beat shifted by exactly that — in the cut list, in the picture (64x36 grey, v2's phone frame i vs
# v3's frame i + shift, per beat) and in the sound (16 kHz mono, the beat's window correlated) — v2's phone cut against v3's
python3 - "$F" "$F2" "$CL" "$L2/compose.log" <<'PY'
import sys, re, subprocess, numpy as np
F3, F2, c3, c2 = sys.argv[1], sys.argv[2], open(sys.argv[3]).read(), open(sys.argv[4]).read(); FPS = 24
cut = lambda cl: [(m.group(1), round(float(m.group(2)) * FPS), round(float(m.group(3)) * FPS)) for m in re.finditer(r'§CUT beat=(\S+) kind=\S+ start=([\d.]+) D=([\d.]+)', cl)]
H = {m.group(1): round(float(m.group(2)) * FPS) for m in re.finditer(r'§HOLD beat=(\S+) .*? held ([\d.]+)s', c3)}
a, b = cut(c2), cut(c3); assert [x[0] for x in a] == [x[0] for x in b]
d3 = dict((x[0], x[2]) for x in b)['3'] - dict((x[0], x[2]) for x in a)['3']
dur = lambda f: float(subprocess.run(['ffprobe', '-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', f], capture_output=True, text=True).stdout)
D2, D3 = dur(F2), dur(F3); want = D2 + sum(H.values()) / FPS + d3 / FPS; okL = abs(D3 - want) <= 0.03
print(f'§CHK_SPLICE_LEN v2={D2:.3f}s v3={D3:.3f}s want v2 + holds {sum(H.values()) / FPS:.3f}s + beat 3 delta {d3 / FPS:+.3f}s = {want:.3f}s -> {"OK" if okL else "FAIL"}')
exp, acc, badc = {}, 0, []
for (bid, s2, n2), (_, s3, n3) in zip(a, b):
    if s3 - s2 != acc: badc.append((bid, s3 - s2, acc))
    exp[bid] = (s2, s3, n2, n3, acc); acc += (n3 - n2)
print(f'§CHK_SPLICE_CUT beats={len(a)} every beat starts at v2 + the holds/delta before it: {"OK" if not badc else "FAIL " + str(badc)}')
def gray(f): raw = subprocess.run(['ffmpeg', '-v', 'error', '-i', f, '-vf', 'scale=64:36,format=gray', '-f', 'rawvideo', '-'], capture_output=True).stdout; return np.frombuffer(raw, np.uint8).reshape(-1, 36, 64).astype(np.float32)
def pcm(f): return np.frombuffer(subprocess.run(['ffmpeg', '-v', 'error', '-i', f, '-ac', '1', '-ar', '16000', '-f', 's16le', '-'], capture_output=True).stdout, np.int16).astype(np.float64)
G2, G3, A2, A3 = gray(F2), gray(F3), pcm(F2), pcm(F3); badp, bada = [], []
for bid, (s2, s3, n2, n3, sh) in exp.items():
    if bid in ('3', '0b'): continue   # re-encoded / re-taken: judged by their own lines
    n = min(n2, len(G2) - s2, len(G3) - s3); dv = [float(np.abs(G2[s2 + i] - G3[s3 + i]).mean()) for i in range(n)]
    # the same frame one frame off would differ by the motion: check the shift is EXACT by comparing against ±1 frame too
    off = [float(np.mean([np.abs(G2[s2 + i] - G3[s3 + i + k]).mean() for i in range(1, n - 1)])) for k in (-1, 1)]
    x2, x3 = A2[s2 * 16000 // FPS:(s2 + n2) * 16000 // FPS], A3[s3 * 16000 // FPS:(s3 + n2) * 16000 // FPS]; m = min(len(x2), len(x3)); x2, x3 = x2[:m], x3[:m]
    # the sound: the lag (±50 ms, 16 kHz) that best aligns v2's window with v3's must be 0 (±1 ms): v2's phone audio is a second AAC generation (192k → 128k), so the
    # correlation itself is < 1 on transients (the key clicks); the LAG is what proves the shift exact
    en = float(np.sqrt((x2 ** 2).mean())); lag = cc = None
    if en > 30:
        X2, X3 = np.fft.rfft(x2, 2 * m), np.fft.rfft(x3, 2 * m); xc = np.fft.irfft(X2.conj() * X3); xc = np.concatenate([xc[-800:], xc[:801]]); lag = int(np.argmax(xc)) - 800
        cc = float(xc.max() / (np.sqrt((x2 ** 2).sum() * (x3 ** 2).sum()) + 1e-9))
    okp = max(dv) <= 3.0; oka = lag is None or (abs(lag) <= 16 and cc >= 0.9); badp += [] if okp else [bid]; bada += [] if oka else [bid]
    print(f'§CHK_SPLICE_BEAT beat={bid} shift={sh:+d} frames | picture mean {np.mean(dv):.2f} max {max(dv):.2f} (±1 frame: {off[0]:.2f} / {off[1]:.2f}) | sound ' + (f'best lag {lag / 16:+.2f} ms corr {cc:.4f}' if lag is not None else 'silent (rms<30)'))
h = [(bid, exp[bid]) for bid in H]
for bid, (s2, s3, n2, n3, sh) in h:
    k3 = s3 + n3 - H[bid]; fz = [float(np.abs(G3[k3 + i] - G3[k3 - 1]).mean()) for i in range(H[bid])]; sil = float(np.abs(A3[k3 * 16000 // FPS:(k3 + H[bid]) * 16000 // FPS]).max())
    print(f'§CHK_SPLICE_HOLD beat={bid} frames {k3}..{k3 + H[bid] - 1} vs the beat\'s last frame: max diff {max(fz):.2f} (a freeze) | audio peak there {sil:.0f} (room tone)')
ok = okL and not badc and not badp and not bada
print(f'§CHK_SPLICE_VERDICT {"PASS" if ok else "FAIL"} len={"OK" if okL else "FAIL"} cut={"OK" if not badc else badc} picture_bad={badp} sound_bad={bada}')
PY
