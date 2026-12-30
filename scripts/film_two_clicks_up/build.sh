#!/bin/bash
# ⚠ DO NOT REMOVE — film "Two Clicks Up" (prompts/FILM_STAIRS.md): the whole route, each step re-runnable alone. READ each log; the exit code is not evidence. Films are never pushed, only their scripts. No graphics card, no paid call.
# Every heavy step runs in its own scope of at most 6 GB, no swap, one at a time (four sessions share 31 GB; the coordinator, 2026-12-30).
#   bash build.sh voice            the words (Kokoro, local): first, the takes read their lengths
#   bash sync.sh <bim-ootb worktree>      then      OO=~/.cache/film_two_clicks_up/tree bash build.sh take a   (then b)      the real page, drawn in software, picture by picture
#   bash build.sh cut v1           cards, cut, the closer with this film's last card, join, phone copy, checks
set -e
H=$(cd "$(dirname "$0")" && pwd); A=$H/../film_author_on_the_fly; W=~/.cache/film_two_clicks_up; L=$W/logs; PY=~/.local/share/film_narration/venv/bin/python; SC="systemd-run --user --scope -q -p MemoryMax=6G -p MemorySwapMax=0"; N="$SC nice -n 15 taskset -c 0-7"; export PYTHONDONTWRITEBYTECODE=1 OMP_NUM_THREADS=4; mkdir -p $L $W/take
case "$1" in
voice) python3 $H/narration.py $W/cues.json; SPEED_F=1.05 SPEED_M=1.05 $N $PY $A/voice.py $W/cues.json $W/voice > $L/voice.log 2>&1; grep "§VOICE" $L/voice.log;;
take) export PUPPETEER_EXECUTABLE_PATH=${PUPPETEER_EXECUTABLE_PATH:-$HOME/.cache/ms-playwright/chromium-1217/chrome-linux64/chrome}; rm -rf $W/take/$2
  flock /tmp/claude-1000/browser.lock $SC nice -n 10 node $H/take.js $2 $W/take/$2 > $L/take_$2.log 2>&1 || true; grep "§TAKE_VERDICT\|§TAKE_RESULT\|§TAKE_TREE" $L/take_$2.log | cut -c1-420;;
cut) V=${2:-v1}; OUT=~/Videos/Two_Clicks_Up_EN_${V}_$(date +%F).mp4; [ -e "$OUT" ] && { echo "§BUILD_FAIL $OUT exists"; exit 1; }
  python3 $H/cards.py $W > $L/cards.log; rm -f $W/body.mp4 $W/closer_silent.mp4 $W/closer.mp4; $N python3 $H/compose.py $W $W/body.mp4 > $L/compose.log 2>&1
  ( $N python3 $H/../film_closer/closer.py ~/.local/share/film_narration/closer $W/card_last.png $W/closer_silent.mp4 && $N python3 $H/../film_closer/tension.py $W/closer_silent.mp4 $W/closer.mp4 ) > $L/closer.log 2>&1
  grep -h "§COMPOSE_DONE\|§END\|§TENSION_VERDICT\|§KEYS_VERDICT\|§CARDS_VERDICT" $L/cards.log $L/compose.log $L/closer.log
  $N ffmpeg -v error -y -i $W/body.mp4 -i $W/closer.mp4 -filter_complex "[0:v]setsar=1,fps=24[a];[1:v]scale=1920:1080,setsar=1,fps=24[b];[0:a]aformat=sample_rates=48000:channel_layouts=stereo[x];[1:a]aformat=sample_rates=48000:channel_layouts=stereo[y];[a][x][b][y]concat=n=2:v=1:a=1[v][s]" -map "[v]" -map "[s]" -threads 6 -c:v libx264 -preset medium -crf 18 -pix_fmt yuv420p -c:a aac -b:a 192k -movflags +faststart "$OUT"
  $N ffmpeg -v error -y -i "$OUT" -vf scale=1280:-2 -threads 6 -c:v libx264 -crf 24 -c:a aac -b:a 128k -movflags +faststart "${OUT%.mp4}_phone.mp4"
  $N $PY $H/checks.py $W $W/body.mp4 $L/compose.log "$OUT" > $L/checks.log 2>&1 || true; grep "_VERDICT\|§FILM_CHECKS" $L/checks.log | cut -c1-260; echo "§BUILD $(basename $OUT) dur=$(ffprobe -v error -show_entries format=duration -of csv=p=0 $OUT)";;
esac
