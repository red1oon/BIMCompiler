#!/bin/bash
# ⚠ DO NOT REMOVE — films "Data Centre cabling, part 1 and 2": make the last card again and put the film together again, from the body already cut (no take, no new voice, no new cut).
# usage: PRIVATE_SRC=<folder> bash recard.sh <1|2> <v4>     READ every §CHK line of logs/checks_<v>.log; the exit code is not evidence.
set -e
H=$(cd "$(dirname "$0")" && pwd); F0=${FILM_DIR:-$HOME/.cache/jasad_2027d/film_cabling}; PY=$HOME/.local/share/film_narration/venv/bin/python; P=$1; V=$2; export PYTHONDONTWRITEBYTECODE=1
C=${DOOR:-$HOME/.cache/jasad_2027c/one.sh}
if [ "$P" = 1 ]; then W=$F0; CARDS=cards.py; CHECKS=checks.py; CARD=card_last.png; NAME=Cabling_part_1_BIM_EN_$V; else W=$F0/part2; CARDS=cards2.py; CHECKS=checks2.py; CARD=card_last2.png; NAME=Cabling_part_2_ERP_EN_$V; fi
L=$W/logs; DIR=$HOME/Videos/_drafts/$NAME; OUT=$DIR/film.mp4; [ -e "$OUT" ] && { echo "§BUILD_FAIL $OUT exists"; exit 1; }
B=$(grep -o '§COMPOSE_DONE film=[0-9.]*' $L/compose.log | cut -d= -f2); D=$(ffprobe -v error -show_entries format=duration -of csv=p=0 $W/body.mp4)
echo "§RECARD body=$W/body.mp4 seconds=$D the_cut_log_says=$B sha=$(sha256sum $W/body.mp4 | cut -c1-16)"; awk -v a="$D" -v b="$B" 'BEGIN{exit !(a-b<0.1 && b-a<0.1)}' || { echo "§BUILD_FAIL the body is not the cut the log describes"; exit 1; }
python3 $H/$CARDS $W > $L/cards.log; grep "VERDICT\|OVERFLOW" $L/cards.log
rm -f $W/closer_silent.mp4 $W/closer.mp4; T=$W/out_$V.mp4; rm -f "$T"
$C bash -c "python3 $H/../film_closer/closer.py ~/.local/share/film_narration/closer $W/$CARD $W/closer_silent.mp4 1080 9 && python3 $H/../film_closer/tension.py $W/closer_silent.mp4 $W/closer.mp4 9" > $L/closer.log 2>&1
grep -h "§END\|§TENSION_VERDICT" $L/closer.log
$C ffmpeg -v error -y -i $W/body.mp4 -i $W/closer.mp4 -filter_complex "[0:v]setsar=1,fps=24[a];[1:v]scale=1920:1080,setsar=1,fps=24[b];[0:a]aformat=sample_rates=48000:channel_layouts=stereo[x];[1:a]aformat=sample_rates=48000:channel_layouts=stereo[y];[a][x][b][y]concat=n=2:v=1:a=1[v][s]" -map "[v]" -map "[s]" -c:v libx264 -preset medium -crf 19 -pix_fmt yuv420p -c:a aac -b:a 192k -movflags +faststart "$T"; mkdir -p "$DIR"; mv "$T" "$OUT"
$C ffmpeg -v error -y -i "$OUT" -vf scale=1280:-2 -c:v libx264 -crf 29 -c:a aac -b:a 96k -movflags +faststart "$DIR/film_phone.mp4"
$C taskset -c 0-2 env OMP_NUM_THREADS=3 $PY $H/$CHECKS $W "$OUT" $L/compose.log > $L/checks_$V.log 2>&1 || true
grep "_VERDICT\|§FILM_CHECKS\|UNREADABLE\|Error" $L/checks_$V.log | cut -c1-330; echo "§BUILD $DIR dur=$(ffprobe -v error -show_entries format=duration -of csv=p=0 $OUT) film=$(stat -c%s $OUT) phone=$(stat -c%s $DIR/film_phone.mp4)"
