#!/bin/bash
# ⚠ DO NOT REMOVE — film "Author On The Fly" (prompts/FILM_M2D_USER_POV.md): the whole route, each step re-runnable alone. READ each log; the exit code is not evidence. Films are never pushed, only their scripts.
#  1 the private model for the picture: python3 -I mk_ids.py <names-only Structure.db> ~/.cache/film_author_on_the_fly/Structure.db
#  2 the takes on the graphics card, one at a time: OO=<bim-ootb worktree> bash run_takes.sh roof frame chair hospital ; SCRIPT=take_line.js bash run_takes.sh line
#  3 the plan of the exported file (software drawing): SDB=$W/take/line/Structure.db TREE=<bim-ootb worktree> WORK=$W node take_plan.js > $W/logs/take_plan.log
#  4 this file: cues -> voice (Kokoro, local) -> cards -> cut -> the closer with this film's credits card -> join -> checks -> phone copy.   usage: bash build.sh v1
set -e
H=$(cd "$(dirname "$0")" && pwd); W=~/.cache/film_author_on_the_fly; PY=~/.local/share/film_narration/venv/bin/python; V=${1:-v1}; L=$W/logs; N="nice -n 15"; export PYTHONDONTWRITEBYTECODE=1
OUT=~/Videos/Author_On_The_Fly_EN_${V}_$(date +%F).mp4; [ -e "$OUT" ] && { echo "§BUILD_FAIL $OUT exists"; exit 1; }
python3 -c "import sys,json; sys.path.insert(0,'$H'); import narration as N; json.dump({'beats':[dict(id=b['id'],say=b['say'],pron=N.PRON) for b in N.BEATS]},open('$W/cues.json','w'))"
SPEED_F=1.05 SPEED_M=1.05 $N $PY $H/voice.py $W/cues.json $W/voice > $L/voice.log 2>&1; python3 $H/cards.py $W > $L/cards.log
rm -f $W/body.mp4 $W/closer_silent.mp4 $W/closer.mp4; $N python3 $H/compose.py $W $W/body.mp4 > $L/compose.log 2>&1 & A=$!
( $N python3 $H/../film_closer/closer.py ~/.local/share/film_narration/closer $W/card_last.png $W/closer_silent.mp4 && $N python3 $H/../film_closer/tension.py $W/closer_silent.mp4 $W/closer.mp4 ) > $L/closer.log 2>&1 & B=$!
wait $A; wait $B; grep -h "§COMPOSE_DONE\|§END\|§TENSION_VERDICT" $L/compose.log $L/closer.log
$N ffmpeg -v error -y -i $W/body.mp4 -i $W/closer.mp4 -filter_complex "[0:v]setsar=1,fps=24[a];[1:v]scale=1920:1080,setsar=1,fps=24[b];[0:a]aformat=sample_rates=48000:channel_layouts=stereo[x];[1:a]aformat=sample_rates=48000:channel_layouts=stereo[y];[a][x][b][y]concat=n=2:v=1:a=1[v][s]" -map "[v]" -map "[s]" -c:v libx264 -preset medium -crf 18 -pix_fmt yuv420p -c:a aac -b:a 192k -movflags +faststart "$OUT"
$N ffmpeg -v error -y -i "$OUT" -vf scale=1280:-2 -c:v libx264 -crf 24 -c:a aac -b:a 128k -movflags +faststart "${OUT%.mp4}_phone.mp4" &
$N $PY $H/checks.py $W $W/body.mp4 $L/compose.log > $L/checks.log 2>&1 || true; wait
grep "_VERDICT\|§FILM_CHECKS" $L/checks.log | cut -c1-260; echo "§BUILD $(basename $OUT) dur=$(ffprobe -v error -show_entries format=duration -of csv=p=0 $OUT)"
