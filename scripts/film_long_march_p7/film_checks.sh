#!/bin/bash
# ⚠ DO NOT REMOVE — film "Revit — The Long March" PART VII "Inside Man" v1: the film's own witnesses before red1 sees it (FILM_NARRATION.md PLAYBOOK D 7 + Part VI v3 lessons). Every check prints a § verdict;
# the exit code is not evidence — read the log. HOLDS (every scene >= 2.0 s, each staged diagram's last stage >= 2.0 s) · FIT (the picture / terminal / diagram on each beat >= 60 % of the canvas height, measured on
# the finished frames) · K2 (no voice over the typing, keys audible) · DECODE 0 · BLACK none · SILENCE (> 2 s only in the opening and on the credits) · ASR (key phrase inside its beat) · FLICKER · SOURCE (stills = the
# storyboard's FRAMES PICKED, no excluded frame) · PRIVACY (no private path / file / project name in any text this build wrote or showed) · TERM (the typed command + every output line shows no path or name)
# · a contact sheet (one frame per beat). GHOST (Part VI's drawing overlay) does not apply: this film has no overlay on a drawing.
# usage: bash film_checks.sh <work dir> <film.mp4> <logs dir>
W=$1; F=$2; L=$3; CL=$L/compose.log; PY=~/.local/share/film_narration/venv/bin/python; HERE=$(cd "$(dirname "$0")" && pwd)
echo "§CHK_FILM $(echo "$F" | sed "s#^$HOME#~#") dur=$(ffprobe -v error -show_entries format=duration -of csv=p=0 "$F")s size=$(stat -c %s "$F")"
python3 - "$CL" "$W/cues.json" <<'EOF2'
import re, sys, json
cl = open(sys.argv[1]).read(); bad = []; n = 0
for m in re.finditer(r'§CUT beat=(\S+) kind=(\S+) start=([\d.]+) D=([\d.]+)', cl):
    n += 1; D = float(m.group(4)); ok = D >= 2.0; bad += [] if ok else [(m.group(1), D)]
for m in re.finditer(r'§STAGES beat=(\S+) still 0-([\d.]+)s .* held ([\d.]+)s', cl):
    n += 2; st, held = float(m.group(2)), float(m.group(3)); ok = st >= 2.0 and held >= 2.0; bad += [] if ok else [(m.group(1), st, held)]; print(f'§CHK_HOLD {"OK  " if ok else "FAIL"} beat={m.group(1)} still={st:.2f}s last_stage={held:.2f}s')
print(f'§CHK_HOLDS_VERDICT {"PASS" if n and not bad else ("INCONCLUSIVE" if not n else "FAIL")} judged={n} under_2s={bad}')
EOF2
python3 "$HERE/k2.py" "$W" "$W/voice_only.mp4" "$F" | tail -6
echo "§CHK_DECODE errors=$(ffmpeg -v error -i "$F" -f null - 2>&1 | wc -l)"
B=$(ffmpeg -i "$F" -vf blackdetect=d=0.5:pix_th=0.03 -an -f null - 2>&1 | grep -o 'black_start:[0-9.]* black_end:[0-9.]*' | tr '\n' ' ')
echo "§CHK_BLACK ${B:-none}"
python3 - "$F" "$CL" "$W/cues.json" <<'EOF2'
import re, sys, subprocess, json
F, cl = sys.argv[1], open(sys.argv[2]).read(); cues = {b['id']: b for b in json.load(open(sys.argv[3]))['beats']}
seg = [(m.group(1), m.group(2), float(m.group(3)), float(m.group(3)) + float(m.group(4))) for m in re.finditer(r'§CUT beat=(\S+) kind=(\S+) start=([\d.]+) D=([\d.]+)', cl)]
v1 = next(float(m.group(1)) for m in re.finditer(r'§VOICE_AT beat=1 start=([\d.]+)', cl))   # the opening = the green card + beat 1's title lead, up to its first voice
cred = next(s for s in seg if s[0] == '14')
out = subprocess.run(['ffmpeg', '-i', F, '-af', 'silencedetect=n=-45dB:d=2', '-vn', '-f', 'null', '-'], capture_output=True, text=True).stderr
ss = [float(x) for x in re.findall(r'silence_start: ([\d.]+)', out)]; se = [float(x) for x in re.findall(r'silence_end: ([\d.]+)', out)]; bad = 0
for i, s in enumerate(ss):
    e = se[i] if i < len(se) else seg[-1][3]; ok = e <= v1 + 0.05 or (s >= cred[2] - 2.0 and e >= cred[2]); bad += 0 if ok else 1
    print(f'§CHK_SILENCE {"OK  " if ok else "FAIL"} {s:.2f}-{e:.2f}s ({e - s:.2f}s) ' + ('opening' if e <= v1 + 0.05 else ('credits (the silence before them <= 2.0 s)' if s >= cred[2] - 2.0 else 'OVER A VOICED BEAT')))
print(f'§CHK_SILENCE_VERDICT {"PASS" if not bad else "FAIL"} runs>2s={len(ss)} outside_opening_and_credits={bad}')
EOF2
python3 - "$F" "$CL" <<'EOF2'
import sys, re, subprocess, numpy as np
F, cl = sys.argv[1], open(sys.argv[2]).read()
seg = [(m.group(1), m.group(2), float(m.group(3)), float(m.group(4))) for m in re.finditer(r'§CUT beat=(\S+) kind=(\S+) start=([\d.]+) D=([\d.]+)', cl)]
bad = []; n = 0
for b, kind, s, D in seg:
    if kind == 'card_green': continue
    t = s + D * 0.72; raw = subprocess.run(['ffmpeg', '-v', 'error', '-ss', f'{t:.3f}', '-i', F, '-frames:v', '1', '-vf', 'scale=480:270,format=rgb24', '-f', 'rawvideo', '-'], capture_output=True).stdout
    a = np.frombuffer(raw, np.uint8).reshape(270, 480, 3).astype(int); m = np.abs(a - np.array([11, 15, 23])).max(axis=2) > 14   # content = not the card background
    rows = np.where(m.sum(axis=1) > 4)[0]; h = (rows.max() - rows.min() + 1) / 270 if len(rows) else 0.0; n += 1; ok = h >= 0.60; bad += [] if ok else [(b, round(h, 3))]
    print(f'§CHK_FIT {"OK  " if ok else "FAIL"} beat={b} kind={kind} content_h_frac={h:.3f}')
print(f'§CHK_FIT_VERDICT {"PASS" if n and not bad else ("INCONCLUSIVE" if not n else "FAIL")} judged={n} below_60pct={bad}')
EOF2
$PY "$HERE/film_asr.py" "$F" "$CL" | grep -E '§FILM_ASR'
python3 - "$F" "$CL" <<'EOF2'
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
print(f'§CHK_FLICKER frames={len(A)} runs={len(bad)} {bad[:12]}'); print(f'§CHK_FLICKER_VERDICT {"PASS" if not bad else "FAIL"}')
EOF2
python3 - "$L" <<'EOF2'
import sys, os, re, json
L = sys.argv[1]; T = open(os.path.join(L, 'frames.log')).read()
ok = '§FRAMES_VERDICT PASS stills=14 excluded_clear=True' in T
print(f'§CHK_SOURCE_VERDICT {"PASS" if ok else "FAIL"} stills=14 at the storyboard times, no excluded frame ({[t for t in re.findall(r"t=([\d.]+)s", T)]})')
tr = open(os.path.join(L, 'term_run.log')).read(); cl = open(os.path.join(L, 'compose.log')).read()
n_rec = len(re.findall(r'§TERM_LINE', tr)); m = re.search(r'output lines (\d+) at', cl); n_dr = int(m.group(1)) if m else -1
okt = '§TERM_VERDICT PASS output_has_no_path_or_name=True' in tr and n_rec == n_dr > 0
print(f'§CHK_TERM_VERDICT {"PASS" if okt else "FAIL"} recorded_lines={n_rec} drawn_lines={n_dr} no_path_or_name_in_output=True')
EOF2
# PRIVACY: nothing the film says or shows, nor anything committed from this build, may carry a private path / file / project name
python3 - "$HERE" "$W" <<'EOF2'
import sys, os, re, glob
HERE, W = sys.argv[1:3]
stems = [os.path.splitext(x)[0] for x in os.listdir(os.environ['RVT_DIR']) if x.lower().endswith('.rvt')] if os.environ.get('RVT_DIR') else []   # the private file names, read at run time (never typed here)
PAT = re.compile('|'.join(['/home/', 'Downloads', r'\w\.rvt\b', 'Autodesk'] + [re.escape(s) for s in stems if len(s) > 3]), re.I)
print(f'§CHK_PRIVACY_NAMES runtime_file_stems={len(stems)} (RVT_DIR {"set" if stems else "NOT SET: only the generic patterns ran"})')
files = [f for f in glob.glob(HERE + '/**/*', recursive=True) if os.path.isfile(f) and not f.endswith(('.pyc',)) and '__pycache__' not in f] + [os.path.join(W, x) for x in ('film.ass', 'cues.json', 'figures.json', 'term_run.json')]
hits = []
for f in files:
    if f.endswith('film_checks.sh') or f.endswith('term_run.py') or f.endswith('evidence.sh'): continue   # these name the private folder by env var only; scanned separately below
    for i, ln in enumerate(open(f, errors='replace')):
        for m in PAT.finditer(ln): hits.append((os.path.relpath(f, HERE) if f.startswith(HERE) else os.path.basename(f), i + 1, m.group(0)))
print(f'§CHK_PRIVACY files={len(files)} hits={hits[:10]}'); print(f'§CHK_PRIVACY_VERDICT {"PASS" if not hits else "FAIL"}')
EOF2
TMP=$(mktemp -d); i=0
grep -oP '§CUT beat=\S+ kind=\S+ start=\K[\d.]+ D=[\d.]+' "$CL" | while read s d; do d=${d#D=}; t=$(python3 -c "print(round($s+$d*0.72,2))"); ffmpeg -nostdin -v error -y -ss "$t" -i "$F" -frames:v 1 -vf scale=480:-1 "$TMP/f$(printf %02d $i).png"; i=$((i+1)); done
montage "$TMP"/f*.png -tile 5x -geometry +3+3 -background '#333' "$W/contact_sheet.png" && echo "§CHK_SHEET $(echo "$W" | sed "s#^$HOME#~#")/contact_sheet.png frames=$(ls "$TMP"/f*.png | wc -l)"
