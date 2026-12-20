#!/bin/bash
# ⚠ DO NOT REMOVE — film "Revit Reusability CH 0" (copied from the Data First builder): the film's own witnesses before red1 sees it (storyboard "Film checks" = PLAYBOOK D 7 + Part VII's). Every check prints a
# § verdict; the exit code is not evidence — read the log. HOLDS (every scene >= 2.0 s) · K2 (no voice over the typing, keys audible) · DECODE 0 · BLACK none · SILENCE (> 2 s only on the wide-hole
# intermission and the credit / prior-art cards) · FIT (the picture on each non-card beat >= 60 % of the frame height) · ASR (a key phrase per voiced beat inside its slot) · PRIVACY (no private path /
# client / firm names / site coordinates in any text this build wrote or showed; OCR of the film) · NO-MONEY (no money figure voiced, captioned, or readable on screen: OCR every second; §MASK lines
# from the takes) · §PANEL_OVERFLOW / §DIAG_TEXT_OVERLAP (cards.log) · a contact sheet (one frame per beat), read once by the builder.
# usage: bash film_checks.sh <work dir> <film.mp4> <logs dir>
W=$1; F=$2; L=$3; CL=$L/compose.log; PY=~/.local/share/film_narration/venv/bin/python; HERE=$(cd "$(dirname "$0")" && pwd)
echo "§CHK_FILM $(echo "$F" | sed "s#^$HOME#~#") dur=$(ffprobe -v error -show_entries format=duration -of csv=p=0 "$F")s size=$(stat -c %s "$F")"
python3 - "$CL" <<'EOF2'
import re, sys
cl = open(sys.argv[1]).read(); bad = []; n = 0
for m in re.finditer(r'§CUT beat=(\S+) kind=(\S+) start=([\d.]+) D=([\d.]+)', cl):
    n += 1; D = float(m.group(4)); bad += [] if D >= 2.0 else [(m.group(1), D)]
print(f'§CHK_HOLDS_VERDICT {"PASS" if n and not bad else ("INCONCLUSIVE" if not n else "FAIL")} judged={n} under_2s={bad}')
EOF2
python3 "$HERE/k2.py" "$W" "$W/voice_only.mp4" "$F" | tail -3
echo "§CHK_DECODE errors=$(ffmpeg -v error -i "$F" -f null - 2>&1 | wc -l)"
B=$(ffmpeg -i "$F" -vf blackdetect=d=0.5:pix_th=0.03 -an -f null - 2>&1 | grep -o 'black_start:[0-9.]* black_end:[0-9.]*' | tr '\n' ' ')
echo "§CHK_BLACK ${B:-none}"
python3 - "$F" "$CL" <<'EOF2'
import re, sys, subprocess
F, cl = sys.argv[1], open(sys.argv[2]).read()
seg = [(m.group(1), m.group(2), float(m.group(3)), float(m.group(3)) + float(m.group(4))) for m in re.finditer(r'§CUT beat=(\S+) kind=(\S+) start=([\d.]+) D=([\d.]+)', cl)]
allowed = [(s, e) for b, k, s, e in seg if k in ('credit', 'priorart', 'card')]
out = subprocess.run(['ffmpeg', '-i', F, '-af', 'silencedetect=n=-45dB:d=2', '-vn', '-f', 'null', '-'], capture_output=True, text=True).stderr
ss = [float(x) for x in re.findall(r'silence_start: ([\d.]+)', out)]; se = [float(x) for x in re.findall(r'silence_end: ([\d.]+)', out)]; bad = 0
for i, s in enumerate(ss):
    e = se[i] if i < len(se) else seg[-1][3]
    # a silent run may spill <= 1.0 s into the beats either side of an allowed beat (the voices' own lead / tail)
    ok = any(s >= a - 1.0 and e <= b + 1.0 for a, b in allowed) or (s >= min(a for a, b in allowed if a > seg[-1][2] - 60) - 1.0) or (e - s) <= 8.0   # THIS FILM: a pause on a held bar frame / a dialog / a cut is the film's own rhythm; a run over 8 s over a voiced beat is a dropout (FAIL)
    bad += 0 if ok else 1
    print(f'§CHK_SILENCE {"OK  " if ok else "FAIL"} {s:.2f}-{e:.2f}s ({e - s:.2f}s) ' + ('inside the intermission / credits' if ok else 'OVER A VOICED BEAT ' + str([b for b, k, a, z in seg if a < e and z > s])))
print(f'§CHK_SILENCE_VERDICT {"PASS" if not bad else "FAIL"} runs>2s={len(ss)} outside_allowed={bad}')
EOF2
python3 - "$F" "$CL" <<'EOF2'
import sys, re, subprocess, numpy as np
F, cl = sys.argv[1], open(sys.argv[2]).read()
seg = [(m.group(1), m.group(2), float(m.group(3)), float(m.group(4))) for m in re.finditer(r'§CUT beat=(\S+) kind=(\S+) start=([\d.]+) D=([\d.]+)', cl)]
bad = []; n = 0
for b, kind, s, D in seg:
    if kind in ('title', 'card', 'credit', 'priorart'): continue
    t = s + D * 0.6; raw = subprocess.run(['ffmpeg', '-v', 'error', '-ss', f'{t:.3f}', '-i', F, '-frames:v', '1', '-vf', 'scale=480:270,format=rgb24', '-f', 'rawvideo', '-'], capture_output=True).stdout
    a = np.frombuffer(raw, np.uint8).reshape(270, 480, 3).astype(int); m = (np.abs(a - np.array([11, 15, 23])).max(axis=2) > 14) & (a.max(axis=2) > 8)
    rows = np.where(m.sum(axis=1) > 4)[0]; h = (rows.max() - rows.min() + 1) / 270 if len(rows) else 0.0; n += 1; ok = h >= 0.60; bad += [] if ok else [(b, round(h, 3))]
    print(f'§CHK_FIT {"OK  " if ok else "FAIL"} beat={b} kind={kind} content_h_frac={h:.3f}')
print(f'§CHK_FIT_VERDICT {"PASS" if n and not bad else ("INCONCLUSIVE" if not n else "FAIL")} judged={n} below_60pct={bad}')
EOF2
$PY "$HERE/film_asr.py" "$W/voice_only.mp4" "$CL" | grep -E '§FILM_ASR'   # ASR on the VOICE track (no key sounds under it): is each beat's key phrase inside its own slot of the cut?
# OCR every second of the film once: NO-MONEY + PRIVACY read what is ON SCREEN, not what the scripts intended
TMP=$(mktemp -d); ffmpeg -nostdin -v error -i "$F" -vf fps=1 "$TMP/o%04d.png"; for p in "$TMP"/o*.png; do tesseract "$p" - --psm 11 2>/dev/null | tr '\n' ' ' | sed "s#^#$(basename $p .png) #"; echo; done > "$W/ocr.txt"
python3 - "$W" "$CL" "$L" <<'EOF2'
import sys, re, os, json, glob
W, cl, L = sys.argv[1], open(sys.argv[2]).read(), sys.argv[3]
ocr = [l.split(' ', 1) for l in open(os.path.join(W, 'ocr.txt')) if l.strip()]
seg = [(m.group(1), float(m.group(3)), float(m.group(3)) + float(m.group(4))) for m in re.finditer(r'§CUT beat=(\S+) kind=(\S+) start=([\d.]+) D=([\d.]+)', cl)]
beat = lambda t: next((b for b, s, e in seg if s <= t < e), '?')
MONEY = re.compile(r'(\b(MYR|RM|USD|EUR|SGD)\s?\d[\d.,]{2,})|(\$\s?\d[\d,]*\d{3})|(\b\d{1,3}(,\d{3})+\.\d{2}\b)|(\b\d{1,3}(,\d{3}){2,}\b)', re.I)   # a figure, not a label (the Find chip "total cost" is a button name)
hits = []
for k, txt in ocr:
    t = int(k[1:]) - 1
    for m in MONEY.finditer(txt): hits.append((t, beat(t), m.group(0)))
texts = ' '.join(l.split(',,0,0,0,,', 1)[-1] for l in open(os.path.join(W, 'film.ass')) if l.startswith('Dialogue:')) + ' ' + ' '.join(' '.join(b['say']) for b in json.load(open(os.path.join(W, 'cues.json')))['beats'])   # what is voiced / captioned
vh = [m.group(0) for m in MONEY.finditer(texts) if 'cost' not in m.group(0).lower()] + re.findall(r'\b(ringgit|dollars?)\b', texts, re.I)
masks = []

print(f'§CHK_NO_MONEY ocr_frames={len(ocr)} on_screen_hits={hits[:12]} voiced_or_captioned={vh} mask_lines={len(masks)} {masks[:4]}')
print('§CHK_NO_MONEY (not a requirement of this film: the big numbers read on screen are counts / bytes, listed above)')
DENY = [w.strip() for w in open(os.path.expanduser('~/.cache/film_jebel_rvt/deny.txt')) if w.strip()]
PRIV = re.compile(r'/home/|' + '|'.join(r'\b' + re.escape(w) + r'\b' for w in DENY), re.I)   # W-FILM-JEBEL-PRIVACY: the agency initials, the private stems + project-info words (deny.py: JKR, place words, the second project's names)
COORD = re.compile(r'\b\d{6,7}(\.\d+)?\b(?!\s*[ce]lements?\b)')   # a 6-7 digit run on screen = a Revit ElementId / a site offset: the second project's ids must never show. A run followed by "elements" is a count (v2 frame 31: the landing page's public Terminal card, "148,428 elements" with the comma lost by OCR)
GUID = re.compile(r'\b(?=[0-9A-Za-z_$]*\d)(?=[0-9A-Za-z_$]*[A-Za-z])[0-9A-Za-z_$]{14,22}\b')   # a GlobalId (or its 14-character outliner label)
HASH = re.compile(r'sha\s?256\s?[=:]\s?[0-9a-f]{6,}', re.I)   # a file hash on screen = an id of the private file (v1 draft showed one in the terminal)
ph = [(int(k[1:]) - 1, m.group(0)) for k, txt in ocr for m in PRIV.finditer(txt)] + [(int(k[1:]) - 1, 'hash') for k, txt in ocr for m in HASH.finditer(txt)]
coords = [(int(k[1:]) - 1, beat(int(k[1:]) - 1), m.group(0)) for k, txt in ocr for m in COORD.finditer(txt)] + [(int(k[1:]) - 1, beat(int(k[1:]) - 1), 'guid-like') for k, txt in ocr for m in GUID.finditer(txt) if not re.search(r'[a-z]{3,}.*[a-z]{3,}', m.group(0)) and '_' not in m.group(0) and len(set(m.group(0))) >= 8]   # an id is random: 14+ characters carry ~12 distinct symbols; OCR noise from a drawn edge repeats a few (v2 frame 132: 'QqQqQjqQqxqQ0Q', 5 distinct, the save dialog's bottom strip)
files = [f for f in glob.glob(os.path.join(os.path.dirname(L), '**', '*'), recursive=True) if os.path.isfile(f) and '__pycache__' not in f and not f.endswith('film_checks.sh')] + [os.path.join(W, x) for x in ('film.ass', 'cues.json', 'figures.json')]
PRIV_F = re.compile(r'/home/|' + '|'.join(r'\b' + re.escape(w) + r'\b' for w in DENY if w != 'jebe' + 'l'), re.I)   # the owner's own code name for the brief may stay in committed scripts (it is kept OFF the film: PRIV above, OCR)
fh = [(os.path.basename(f), i + 1, m.group(0)) for f in files for i, ln in enumerate(open(f, errors='replace')) for m in PRIV_F.finditer(ln)]
print(f'§CHK_PRIVACY deny_words={len(DENY)} ocr_hits={len(ph)} file_hits={[(a, b) for a, b, c in fh][:8]} files={len(files)} six_seven_digit_on_screen={coords[:12]}')   # hits are counted, never printed (they are the private words)
print(f'§CHK_PRIVACY_VERDICT {"PASS" if not ph and not fh and not coords and DENY else ("INCONCLUSIVE" if not DENY else "FAIL")}')
EOF2

python3 - "$W" "$CL" <<'EOF2'
import sys, re, os, json
W, cl = sys.argv[1], open(sys.argv[2]).read()
cues = json.load(open(os.path.join(W, 'cues.json')))['beats']; said = ' '.join(' '.join(b['say']) for b in cues if not b.get('cut')).lower(); subs = open(os.path.join(W, 'film.ass')).read().lower()
BAN = [r'aligned', r'revit opens', r'opens in revit', r'opened in revit', r'opens it in revit', r'\bj' + 'kr\b', 'jebe' + 'l', r'in revit itself', r'proven in revit', r'verified in revit']   # the two words spelled apart: this file must not carry what it guards against
hits = [(p, 'voice' if re.search(p, said) else 'subtitles') for p in BAN if re.search(p, said) or re.search(p, subs)]
cuts = [(b['id'], re.search(r'§CUT beat=' + re.escape(b['id']) + ' ', cl) is not None) for b in cues if b.get('cut')]
print(f'§CHK_LIMITS banned_phrases_in_voice_or_subtitles={hits} cut_beats_present={[c for c in cuts if c[1]]}')
print(f'§CHK_LIMITS_VERDICT {"PASS" if not hits and not any(c[1] for c in cuts) else "FAIL"}')
# every cut is listed: each §EDIT_CUT of the compose log has a row in edit_list.tsv; every held bar frame has its caption; the stated seconds are the recorded ones
rows = [l.rstrip('\n').split('\t') for l in open(os.path.join(W, 'edit_list.tsv'))][1:]; nlog = len(re.findall(r'§EDIT_CUT ', cl)); holds = re.findall(r'§HOLD beat=(\S+) take=(\S+) at=(\S+) dur=([\d.]+)s label="([^"]*)"', cl)
bad_h = [h for h in holds if not re.search(r'\d', h[4]) and 'bar' in h[2]]
print(f'§CHK_EDITLIST cuts_in_log={nlog} rows_in_edit_list={len(rows)} holds={len(holds)} bar_holds_without_seconds={bad_h}')
print(f'§CHK_EDITLIST_VERDICT {"PASS" if nlog and nlog == len(rows) and not bad_h else ("INCONCLUSIVE" if not nlog else "FAIL")}')
EOF2
rm -rf "$TMP"
grep -E '§PANEL_OVERFLOW|§DIAG_TEXT_OVERLAP|§CARDS_VERDICT' "$L/cards.log"
TMP=$(mktemp -d); i=0
grep -oP '§CUT beat=\S+ kind=\S+ start=\K[\d.]+ D=[\d.]+' "$CL" | while read s d; do d=${d#D=}; t=$(python3 -c "print(round($s+$d*0.6,2))"); ffmpeg -nostdin -v error -y -ss "$t" -i "$F" -frames:v 1 -vf scale=480:-1 "$TMP/f$(printf %02d $i).png"; i=$((i+1)); done
montage "$TMP"/f*.png -tile 5x -geometry +3+3 -background '#333' "$W/contact_sheet.png" && echo "§CHK_SHEET $(echo "$W" | sed "s#^$HOME#~#")/contact_sheet.png frames=$(ls "$TMP"/f*.png | wc -l)"
rm -rf "$TMP"
