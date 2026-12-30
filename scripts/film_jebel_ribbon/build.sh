#!/bin/bash
# ⚠ DO NOT REMOVE — film "Jebel, under the ribbon" (prompts/FILM_JEBEL_UNDER_THE_RIBBON.md): the whole route after the takes, each step re-runnable alone. READ each log; the exit code is not evidence. Films are never pushed, only their scripts.
#  before: bash run_take.sh air str plumb arch   (OO = the app tree).   this file: the lane's figures -> cues -> voice (local) -> cards -> cut -> the closer with the last card (5 s) -> join -> phone copy -> checks.
#  usage: OOTB=<bim-ootb tree holding the lane files> bash build.sh draft1        (goes to ~/Videos/_drafts)
set -e
H=$(cd "$(dirname "$0")" && pwd); W=${JEBEL:-$HOME/.cache/rvt_bridge/runs/film_jebel}; PY=$HOME/.local/share/film_narration/venv/bin/python; V=${1:-draft1}; L=$W/logs; export PYTHONDONTWRITEBYTECODE=1
C="jobq systemd-run --user --scope -q -p MemoryMax=8G -p MemorySwapMax=0"; OUT=$HOME/Videos/_drafts/Jebel_Under_The_Ribbon_EN_${V}_2026-12-31.mp4; [ -e "$OUT" ] && { echo "§BUILD_FAIL $OUT exists"; exit 1; }
T=$W/out_$V.mp4; rm -f "$T"   # the film is joined here and moved to _drafts only when whole
python3 $H/gap_data.py ${OOTB:-/tmp/wt-rvt-swipe} $W > $L/gap_data.log; python3 $H/narration.py $W > $L/cues.log; python3 $H/cards.py $W > $L/cards.log; grep -h "§GAP_DATA\|VERDICT" $L/gap_data.log $L/cards.log
$C env SPEED_F=1.12 SPEED_M=1.12 $PY $H/voice.py $W/cues.json $W/voice > $L/voice.log 2>&1; tail -1 $L/voice.log
rm -f $W/body.mp4 $W/closer_silent.mp4 $W/closer.mp4; $C python3 $H/compose.py $W $W/body.mp4 > $L/compose.log 2>&1 || { tail -5 $L/compose.log; exit 1; }
$C bash -c "python3 $H/../film_closer/closer.py ~/.local/share/film_narration/closer $W/card_last.png $W/closer_silent.mp4 && python3 $H/../film_closer/tension.py $W/closer_silent.mp4 $W/closer.mp4" > $L/closer.log 2>&1
grep -h "§COMPOSE_DONE\|§HAND_STRIP\|§END\|§TENSION_VERDICT" $L/compose.log $L/closer.log | cut -c1-220
$C ffmpeg -v error -y -i $W/body.mp4 -i $W/closer.mp4 -filter_complex "[0:v]setsar=1,fps=24[a];[1:v]scale=1920:1080,setsar=1,fps=24[b];[0:a]aformat=sample_rates=48000:channel_layouts=stereo[x];[1:a]aformat=sample_rates=48000:channel_layouts=stereo[y];[a][x][b][y]concat=n=2:v=1:a=1[v][s]" -map "[v]" -map "[s]" -c:v libx264 -preset medium -crf 18 -pix_fmt yuv420p -c:a aac -b:a 192k -movflags +faststart "$T"; mkdir -p "$(dirname "$OUT")"; mv "$T" "$OUT"
$C ffmpeg -v error -y -i "$OUT" -vf scale=1280:-2 -c:v libx264 -crf 24 -c:a aac -b:a 128k -movflags +faststart "${OUT%.mp4}_phone.mp4"
$C $PY $H/checks.py $W $W/body.mp4 $L/compose.log > $L/checks.log 2>&1 || true
grep "_VERDICT\|§FILM_CHECKS" $L/checks.log | cut -c1-260; echo "§BUILD $(basename $OUT) dur=$(ffprobe -v error -show_entries format=duration -of csv=p=0 $OUT)"
