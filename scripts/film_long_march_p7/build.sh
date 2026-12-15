#!/bin/bash
# ⚠ DO NOT REMOVE — film "Revit — The Long March" PART VII "Inside Man" v1 (prompts/FILM_REVIT_LONG_MARCH.md "PART VII STORYBOARD v1" + §PART VII BUILD RESULT v1). The whole CPU build, no GPU, no browser, no paid call:
# frames (the trailer stills) -> term_run (the REAL split-screen command, timed) -> evidence (count lines + the page-codec re-run) -> facts -> cues -> voice (Kokoro) -> per-line ASR -> cards -> compose -> the film's checks
# -> the phone copy. Read every log in logs/; the exit code is not evidence. The film, the trailer, the stills and the audio stay OUT of git (films are never pushed, only their scripts).
# env: RVT_DIR = the folder of the eight private .rvt (required, never printed) · TRAILER (default ~/.cache/film_vault/trailer.mp4) · BR = the rvt_bridge dir (W-RVT-PAGES-VERIFY / PAGE-CODEC)
# usage: RVT_DIR=<dir> bash build.sh [version]   (default v1)
set -e
HERE=$(cd "$(dirname "$0")" && pwd); L=$HERE/logs; W=~/.cache/film_long_march/work_p7; PY=~/.local/share/film_narration/venv/bin/python; mkdir -p $L $W
V=${1:-v1}; DT=${DT:-$(date +%F)}; OUT=~/Videos/Revit_The_Long_March_Part_VII_EN_${V}_${DT}.mp4; PHONE=~/Videos/Revit_The_Long_March_Part_VII_EN_${V}_${DT}_phone.mp4
# w_rvt_pages_verify.py / w_rvt_page_codec.py come with PR #1964 (prompts/rvt-a0-written); until it merges BR falls back to its worktree
BR=${BR:-$HERE/../rvt_bridge}; [ -f "$BR/w_rvt_pages_verify.py" ] || BR=/tmp/wt-rvt-extra/scripts/rvt_bridge; TRAILER=${TRAILER:-~/.cache/film_vault/trailer.mp4}
python3 $HERE/frames.py $TRAILER $W/frames > $L/frames.log
python3 $HERE/term_run.py $BR $W/term_run.json > $L/term_run.log 2>&1
bash $HERE/evidence.sh $BR > $L/evidence.log 2>&1
python3 $HERE/facts.py $L $W $BR > $L/facts.log
python3 $HERE/cues.py $W > $L/cues.log
$PY $HERE/voice.py $W/cues.json $W/voice > $L/voice.log 2>&1
$PY $HERE/voice_asr.py $W/voice > $L/voice_asr.log 2>&1
python3 $HERE/cards.py $W > $L/cards.log
python3 $HERE/compose.py $W $OUT > $L/compose.log 2>&1
bash $HERE/film_checks.sh $W $OUT $L > $L/film_checks.log 2>&1
ffmpeg -v error -y -i $OUT -vf scale=1280:-2 -c:v libx264 -crf 25 -preset medium -c:a aac -b:a 128k -movflags +faststart $PHONE
echo "§BUILD film=$(echo $OUT | sed "s#^$HOME#~#") phone=$(echo $PHONE | sed "s#^$HOME#~#") dur=$(ffprobe -v error -show_entries format=duration -of csv=p=0 $OUT)s phone_bytes=$(stat -c %s $PHONE)" | tee $L/build.log
