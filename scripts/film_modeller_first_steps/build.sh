#!/bin/bash
# ⚠ DO NOT REMOVE — film "Modeller, first steps" (prompts/FILM_GUIDE_SCRIPTS.md §1): the whole route, each step re-runnable alone. READ each log; the exit code is not evidence. Films are never pushed, only their scripts.
#  1 the take (live app, graphics card, Xvfb):  W=~/.cache/film_modeller_first_steps; rm -rf $W/take; bash run.sh take.js $W/take $W/logs/take.log
#  2 this file: cues -> voice (Kokoro, local CPU) -> cards -> cut -> the closer with this film's last card -> join -> checks -> phone copy.   usage: bash build.sh v1
set -e
H=$(cd "$(dirname "$0")" && pwd); W=~/.cache/film_modeller_first_steps; PY=~/.local/share/film_narration/venv/bin/python; V=${1:-v1}; L=$W/logs; export PYTHONDONTWRITEBYTECODE=1
N="systemd-run --user --scope -q -p MemoryMax=8G -p MemorySwapMax=0 nice -n 15 taskset -c 0-3 env OMP_NUM_THREADS=2"
mkdir -p $L ~/Videos; OUT=~/Videos/Modeller_First_Steps_EN_${V}_$(date +%F).mp4; [ -e "$OUT" ] && { echo "§BUILD_FAIL $OUT exists"; exit 1; }
python3 -c "import sys,json; sys.path.insert(0,'$H'); import narration as N; json.dump({'beats':[dict(id=b['id'],say=b['say'],pron=N.PRON) for b in N.BEATS]},open('$W/cues.json','w'))"
SPEED_F=1.05 SPEED_M=1.05 $N $PY $H/voice.py $W/cues.json $W/voice > $L/voice.log 2>&1; python3 $H/cards.py $W > $L/cards.log
rm -f $W/body.mp4 $W/closer_silent.mp4 $W/closer.mp4; $N python3 $H/compose.py $W $W/body.mp4 > $L/compose.log 2>&1
$N python3 $H/../film_closer/closer.py ~/.local/share/film_narration/closer $W/card_last.png $W/closer_silent.mp4 > $L/closer.log 2>&1; $N python3 $H/../film_closer/tension.py $W/closer_silent.mp4 $W/closer.mp4 >> $L/closer.log 2>&1
$N ffmpeg -v error -y -i $W/body.mp4 -i $W/closer.mp4 -filter_complex "[0:v]setsar=1,fps=24[a];[1:v]scale=1920:1080,setsar=1,fps=24[b];[0:a]aformat=sample_rates=48000:channel_layouts=stereo[x];[1:a]aformat=sample_rates=48000:channel_layouts=stereo[y];[a][x][b][y]concat=n=2:v=1:a=1[v][s]" -map "[v]" -map "[s]" -c:v libx264 -preset medium -crf 18 -pix_fmt yuv420p -c:a aac -b:a 192k -movflags +faststart "$OUT"
$N ffmpeg -v error -y -i "$OUT" -vf scale=1280:-2 -c:v libx264 -crf 24 -c:a aac -b:a 128k -movflags +faststart "${OUT%.mp4}_phone.mp4"
$N $PY $H/checks.py $W $W/body.mp4 $L/compose.log "$OUT" > $L/checks.log 2>&1 || true
grep "_VERDICT\|§FILM_CHECKS" $L/checks.log | cut -c1-260; echo "§BUILD $OUT dur=$(ffprobe -v error -show_entries format=duration -of csv=p=0 "$OUT")"
