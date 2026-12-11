#!/bin/bash
# ⚠ DO NOT REMOVE — film "Financials ERP, fully web based" (prompts/FILM_FINANCIALS_BACK_FRONT.md §5): decode errors 0 · no black frame · silence > 2 s only on the last card · one frame per beat (a contact sheet the builder LOOKS at) · beat durations.
# usage: bash film_checks.sh <film.mp4> <record.log> <sheet.png>   -> read the § lines; the exit code is not evidence.
F=$1; RL=$2; SHEET=$3
echo "§CHK_FILM $F dur=$(ffprobe -v error -show_entries format=duration -of csv=p=0 "$F")s video=$(ffprobe -v error -select_streams v:0 -show_entries stream=width,height,r_frame_rate,codec_name -of csv=p=0 "$F") audio=$(ffprobe -v error -select_streams a:0 -show_entries stream=codec_name,sample_rate -of csv=p=0 "$F")"
echo "§CHK_DECODE errors=$(ffmpeg -v error -i "$F" -f null - 2>&1 | wc -l)"
B=$(ffmpeg -i "$F" -vf blackdetect=d=0.2:pix_th=0.05 -an -f null - 2>&1 | grep -o 'black_start:[0-9.]* black_end:[0-9.]*')
echo "§CHK_BLACK ${B:-none}"
LAST=$(grep -oP '§FILM_CUE beat=end t=\K[\d.]+' "$RL")
ffmpeg -i "$F" -af silencedetect=n=-45dB:d=2 -vn -f null - 2>&1 | grep -oP 'silence_start: \K[\d.]+' | while read s; do
  if python3 -c "import sys; sys.exit(0 if float('$s') >= float('$LAST') - 0.5 else 1)"; then echo "§CHK_SILENCE start=${s}s inside the last card (from ${LAST}s): allowed"; else echo "§CHK_SILENCE start=${s}s OUTSIDE the last card -- FAIL"; fi; done
echo "§CHK_SILENCE_DONE last_card_at=${LAST}s"
TMP=$(mktemp -d); i=0
python3 - "$RL" > $TMP/times.txt <<'PY'
import re, sys
r = open(sys.argv[1]).read(); c = [(m.group(1), float(m.group(2)), int(m.group(3))) for m in re.finditer(r'§FILM_CUE beat=(\S+) t=([\d.]+) frames=(\d+)', r)]
for b, t, f in c: print(b, round(t + f / 24.0 - 0.5, 2))   # the last half second of each beat: the typed line, its answer, the picture it asks for
PY
while read b t; do ffmpeg -nostdin -v error -y -ss "$t" -i "$F" -frames:v 1 -vf scale=800:-1 "$TMP/f$(printf %02d $i)_$b.png"; i=$((i+1)); done < $TMP/times.txt
montage "$TMP"/f*.png -tile 3x -geometry +4+4 -background '#333' "$SHEET" && echo "§CHK_SHEET $SHEET beats=$(ls "$TMP"/f*.png | wc -l)"
python3 - "$RL" <<'PY'
import re, sys
r = open(sys.argv[1]).read(); c = [(m.group(1), int(m.group(2))) for m in re.finditer(r'§FILM_CUE beat=(\S+) t=\S+ frames=(\d+)', r)]
print('§CHK_BEATS ' + ' '.join(f'{b}={f/24:.1f}s' for b, f in c))
PY
