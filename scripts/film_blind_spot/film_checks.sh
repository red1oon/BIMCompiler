#!/bin/bash
# ⚠ DO NOT REMOVE — Scope: prompts/FILM_NARRATION.md PLAYBOOK D 7 (witnesses before red1 sees it), for prompts/FILM_UNDER_THE_HOOD.md (copied from scripts/film_ai_think/).
# decode errors 0 · no black · silence > 2 s only on the credits · every video card t == D (train.log) · one frame per card (contact sheet I check).
# usage: bash film_checks.sh <film.mp4> <train.log> <sheet.png>   → read the § lines; the exit code is not evidence.
F=$1; TL=$2; SHEET=$3
echo "§CHK_FILM $F dur=$(ffprobe -v error -show_entries format=duration -of csv=p=0 "$F")s"
echo "§CHK_DECODE errors=$(ffmpeg -v error -i "$F" -f null - 2>&1 | wc -l)"
B=$(ffmpeg -i "$F" -vf blackdetect=d=0.5:pix_th=0.05 -an -f null - 2>&1 | grep -o 'black_start:[0-9.]* black_end:[0-9.]*')
echo "§CHK_BLACK ${B:-none}"
CRED=$(grep -oP '§TRAIN_SLOT \d+ play=\K[\d.]+(?=-[\d.]+ kicker="CREDITS")' "$TL")
ffmpeg -i "$F" -af silencedetect=n=-45dB:d=2 -vn -f null - 2>&1 | grep -oP 'silence_start: \K[\d.]+' | while read s; do
  if python3 -c "import sys; sys.exit(0 if float('$CRED') - float('$s') < 2 else 1)"; then echo "§CHK_SILENCE start=${s}s runs into the credits, $(python3 -c "print(round($CRED-$s,2))") s before them (< 2 s, allowed)"; else echo "§CHK_SILENCE start=${s}s OUTSIDE credits — FAIL"; fi
done
echo "§CHK_SILENCE_DONE credits_at=${CRED}s"
python3 - "$TL" <<'EOF'
import re, sys
s = open(sys.argv[1]).read(); bad = [(m.group(1), m.group(2), m.group(3)) for m in re.finditer(r'§TRAIN_CARD (\d+) video \S+ ss=\S+ t=([\d.]+) D=([\d.]+)', s) if m.group(2) != m.group(3)]
print('§CHK_T_EQ_D', 'all video cards t == D' if not bad else f'MISMATCH {bad}')
EOF
TMP=$(mktemp -d); i=0
grep -oP '§TRAIN_SLOT \d+ play=\K[\d.]+-[\d.]+' "$TL" | while IFS=- read a b; do
  t=$(python3 -c "print(round(($a+$b)/2*0.35+$b*0.65-0.6,2))"); ffmpeg -nostdin -v error -y -ss "$t" -i "$F" -frames:v 1 -vf scale=640:-1 "$TMP/f$(printf %02d $i).png"; i=$((i+1)); done
montage "$TMP"/f*.png -tile 4x -geometry +3+3 -background '#333' "$SHEET" && echo "§CHK_SHEET $SHEET cards=$(ls "$TMP"/f*.png | wc -l)"
