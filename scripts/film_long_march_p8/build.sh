#!/bin/bash
# ⚠ DO NOT REMOVE — film "Revit — The Long March" PART VIII "Redemption" (prompts/FILM_REVIT_LONG_MARCH.md "PART VIII STORYBOARD v1" + §PART VIII BUILD RESULT v1). The CPU build after the takes
# (run_takes.sh A B C D E, browser + GPU, done first): facts -> prior art -> cues -> voice (Kokoro af_heart / am_michael) -> per-turn ASR -> cards -> compose -> the film's checks -> the phone copy.
# No browser, no GPU, no paid call. Read every log in logs/; the exit code is not evidence. The film, the stills, the frames and the audio stay OUT of git (films are never pushed, only their scripts).
# usage: OO=<bim-ootb worktree> bash build.sh [version]   (default v1)
set -e
HERE=$(cd "$(dirname "$0")" && pwd); L=$HERE/logs; W=~/.cache/film_long_march/work_p8; PY=~/.local/share/film_narration/venv/bin/python; OO=${OO:-/tmp/wt-film-p8}; mkdir -p $L
V=${1:-v1}; DT=${DT:-$(date +%F)}; OUT=~/Videos/Revit_The_Long_March_Part_VIII_Redemption_EN_${V}_${DT}.mp4; PHONE=${OUT%.mp4}_phone.mp4
python3 $HERE/facts.py $W > $L/facts.log
python3 $HERE/prior_art.py $W $OO > $L/prior_art.log
python3 $HERE/cues.py $W > $L/cues.log
$PY $HERE/voice.py $W/cues.json $W/voice > $L/voice.log 2>&1
$PY $HERE/voice_asr.py $W/voice > $L/voice_asr.log 2>&1
python3 $HERE/cards.py $W > $L/cards.log
python3 $HERE/compose.py $W $OUT > $L/compose.log 2>&1
bash $HERE/film_checks.sh $W $OUT $L > $L/film_checks.log 2>&1
ffmpeg -v error -y -i $OUT -vf scale=1280:-2 -c:v libx264 -crf 25 -preset medium -c:a aac -b:a 128k -movflags +faststart $PHONE
echo "§BUILD film=$(echo $OUT | sed "s#^$HOME#~#") phone=$(echo $PHONE | sed "s#^$HOME#~#") dur=$(ffprobe -v error -show_entries format=duration -of csv=p=0 $OUT)s phone_bytes=$(stat -c %s $PHONE)" | tee $L/build.log
