#!/bin/bash
# ⚠ DO NOT REMOVE — film "Revit — The Long March" PART VI "Normandy" v2: the CPU half of the build, after the gate (prewit.sh) and the takes (run_takes.sh: take_viewer.js /
# take_modeller.js / take_roundtrip.js, each alone under `flock /tmp/claude-1000/gpu.lock` + the browser lock, logs in logs/). commons -> flash -> morph (the Force line, take V's axis) -> facts -> cues
# -> voice (Kokoro) -> per-line ASR -> cards -> compose -> the film's own checks -> the phone copy. Read every log; the exit code is not evidence. Outputs stay in ~/Videos.
# usage: bash build.sh [version]   (default v2)
set -e
HERE=$(cd "$(dirname "$0")" && pwd); L=$HERE/logs; W=~/.cache/film_long_march/work_p6v2; PY=~/.local/share/film_narration/venv/bin/python
V=${1:-v2}; DT=${DT:-$(date +%F)}; OUT=~/Videos/Revit_The_Long_March_Part_VI_EN_${V}_${DT}.mp4; PHONE=~/Videos/Revit_The_Long_March_Part_VI_EN_${V}_${DT}_phone.mp4
python3 $HERE/commons.py ~/.cache/film_long_march/commons_p6 > $L/commons.log
for k in V M R; do python3 $HERE/flash.py $W/take$k $k > $L/flash_$k.log; done
python3 $HERE/morph.py ~/.cache/film_long_march/commons_p6/allied_invasion_force_usma.jpg $L/take_V.log $W > $L/morph.log
python3 $HERE/facts.py $L $W > $L/facts.log
python3 $HERE/cues.py $W > $L/cues.log
$PY $HERE/voice.py $W/cues.json $W/voice > $L/voice.log 2>&1
$PY $HERE/voice_asr.py $W/voice > $L/voice_asr.log 2>&1
python3 $HERE/cards.py $W > $L/cards.log
python3 $HERE/compose.py $W $OUT > $L/compose.log 2>&1
bash $HERE/film_checks.sh $W $OUT $L > $L/film_checks.log 2>&1
ffmpeg -v error -y -i $OUT -vf scale=1280:-2 -c:v libx264 -crf 25 -preset medium -c:a aac -b:a 128k -movflags +faststart $PHONE
echo "§BUILD film=$OUT phone=$PHONE dur=$(ffprobe -v error -show_entries format=duration -of csv=p=0 $OUT)s phone_bytes=$(stat -c %s $PHONE)" | tee $L/build.log
