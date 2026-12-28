#!/bin/bash
# ⚠ DO NOT REMOVE — trailer "Stopping AI Slop with MCP" (prompts/FILM_STOP_AI_SLOP.md): the whole route, each step re-runnable alone. READ each log; the exit code is not evidence. Films are never pushed, only their scripts.
#  1 the real session + the ERP page on the link : OO=<bim-ootb checkout> node capture.js $W      (NODE_PATH with puppeteer 24; no model is called)
#  2 the Modeller screens and click points       : OO=<bim-ootb checkout> node shot_bim2.js $W    (CPU rendering)
#  3 this file: cues -> voice (Kokoro, local) -> body -> the closer with this film's last card -> join -> phone copy.   usage: bash build.sh v1
set -e
H=$(cd "$(dirname "$0")" && pwd); W=~/.cache/film_stop_ai_slop; PY=~/.local/share/film_narration/venv/bin/python; V=${1:-v1}; L=$W/logs; N="nice -n 15"; export PYTHONDONTWRITEBYTECODE=1
OUT=~/Videos/Stopping_AI_Slop_with_MCP_EN_${V}_$(date +%F).mp4; [ -e "$OUT" ] && { echo "§BUILD_FAIL $OUT exists"; exit 1; }
mkdir -p $L; $PY $H/compose.py cues $W
SPEED_F=1.05 SPEED_M=1.05 $N $PY $H/../film_author_on_the_fly/voice.py $W/cues.json $W/voice > $L/voice.log 2>&1
rm -f $W/body.mp4 $W/silent.mp4 $W/closer_silent.mp4 $W/closer.mp4; $N $PY $H/compose.py render $W > $L/compose.log 2>&1; grep "§TRAILER" $L/compose.log
( $N python3 $H/../film_closer/closer.py ~/.local/share/film_narration/closer $W/last.png $W/closer_silent.mp4 && $N python3 $H/../film_closer/tension.py $W/closer_silent.mp4 $W/closer.mp4 ) > $L/closer.log 2>&1; grep -h "§END\|§TENSION_VERDICT" $L/closer.log
$N ffmpeg -v error -y -i $W/body.mp4 -i $W/closer.mp4 -filter_complex "[0:v]setsar=1,fps=24[a];[1:v]scale=1920:1080,setsar=1,fps=24[b];[0:a]aformat=sample_rates=48000:channel_layouts=stereo[x];[1:a]aformat=sample_rates=48000:channel_layouts=stereo[y];[a][x][b][y]concat=n=2:v=1:a=1[v][s]" -map "[v]" -map "[s]" -c:v libx264 -preset medium -crf 18 -pix_fmt yuv420p -c:a aac -b:a 192k -movflags +faststart "$OUT"
$N ffmpeg -v error -y -i "$OUT" -vf scale=1280:-2 -c:v libx264 -crf 24 -c:a aac -b:a 128k -movflags +faststart "${OUT%.mp4}_phone.mp4"
echo "§BUILD $(basename $OUT) dur=$(ffprobe -v error -show_entries format=duration -of csv=p=0 $OUT) video=$(ffprobe -v error -select_streams v -show_entries stream=duration -of csv=p=0 $OUT) audio=$(ffprobe -v error -select_streams a -show_entries stream=duration -of csv=p=0 $OUT)"
