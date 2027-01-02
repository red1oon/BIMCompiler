#!/bin/bash
# ⚠ DO NOT REMOVE — film "Data Centre cabling, part 2: the ERP": the whole route. READ each log; the exit code is not evidence. Films are never pushed, only their scripts.
#  1 bash run_take2.sh take   (no graphics card), then bash run_take3.sh take   (the phone: graphics card)     2 this file: cues -> voice (local) -> cards -> cut -> the closer with the last card -> join -> phone copy -> checks
#  usage: PRIVATE_SRC=<the private sources folder, for the name check> bash build2.sh v1        (goes to ~/Videos/_drafts/Cabling_part_2_ERP_EN_v1/)
set -e
H=$(cd "$(dirname "$0")" && pwd); F0=${FILM_DIR:-$HOME/.cache/jasad_2027e/film5}; W=$F0/part2; PY=$HOME/.local/share/film_narration/venv/bin/python; V=${1:-v5}; L=$W/logs; export PYTHONDONTWRITEBYTECODE=1
C=${DOOR:-$HOME/.cache/jasad_2027c/one.sh}; DIR=$HOME/Videos/_drafts/Cabling_part_2_ERP_EN_$V; OUT=$DIR/film.mp4; [ -e "$OUT" ] && { echo "§BUILD_FAIL $OUT exists"; exit 1; }
mkdir -p $L; ln -sfn $F0/take2 $W/take; ln -sfn $F0/take3 $W/take_p; ln -sfn $F0/model $W/model; cp $F0/logs/take_e.log $L/take_e.log; cp $F0/logs/take_p.log $L/take_p.log; [ -f $F0/private_allow.txt ] && cp $F0/private_allow.txt $W/private_allow.txt
T=$W/out_$V.mp4; rm -f "$T"
python3 $H/narration2.py $W > $L/cues.log; python3 $H/cards2.py $W > $L/cards.log; grep "VERDICT\|OVERFLOW" $L/cards.log
$C taskset -c 0-2 env OMP_NUM_THREADS=3 SPEED_F=1.15 SPEED_M=1.12 $PY $H/../film_revit_gap_map/voice.py $W/cues.json $W/voice > $L/voice.log 2>&1; tail -1 $L/voice.log
rm -f $W/body.mp4 $W/closer_silent.mp4 $W/closer.mp4; $C python3 $H/compose2.py $W $W/body.mp4 > $L/compose.log 2>&1 || { tail -5 $L/compose.log; exit 1; }
$C bash -c "python3 $H/../film_closer/closer.py ~/.local/share/film_narration/closer $W/card_last2.png $W/closer_silent.mp4 1080 9 && python3 $H/../film_closer/tension.py $W/closer_silent.mp4 $W/closer.mp4 9" > $L/closer.log 2>&1
grep -h "§COMPOSE_DONE\|§HAND_STRIP\|§END\|§TENSION_VERDICT" $L/compose.log $L/closer.log
$C ffmpeg -v error -y -i $W/body.mp4 -i $W/closer.mp4 -filter_complex "[0:v]setsar=1,fps=24[a];[1:v]scale=1920:1080,setsar=1,fps=24[b];[0:a]aformat=sample_rates=48000:channel_layouts=stereo[x];[1:a]aformat=sample_rates=48000:channel_layouts=stereo[y];[a][x][b][y]concat=n=2:v=1:a=1[v][s]" -map "[v]" -map "[s]" -c:v libx264 -preset medium -crf 19 -pix_fmt yuv420p -c:a aac -b:a 192k -movflags +faststart "$T"; mkdir -p "$DIR"; mv "$T" "$OUT"
$C ffmpeg -v error -y -i "$OUT" -vf scale=1280:-2 -c:v libx264 -crf 29 -c:a aac -b:a 96k -movflags +faststart "$DIR/film_phone.mp4"
$C env OMP_NUM_THREADS=3 $PY $H/checks2.py $W "$OUT" $L/compose.log > $L/checks_$V.log 2>&1 || true
grep "_VERDICT\|§FILM_CHECKS\|Error" $L/checks_$V.log | cut -c1-330; echo "§BUILD $DIR dur=$(ffprobe -v error -show_entries format=duration -of csv=p=0 $OUT) film=$(stat -c%s $OUT) phone=$(stat -c%s $DIR/film_phone.mp4)"
