#!/bin/bash
# ⚠ DO NOT REMOVE — JASAD tutorial 09 "Ask the business dictionary" and 10 "What did my change break?" (spec: prompts/FILM_IMMERSIVE_SOFTWARE.md "JASAD TUTORIAL 09 AND 10"). READ each log; the exit code is not evidence. CPU only, local voice.
#  0 the filmed tree: git -C <bim-ootb> worktree add --detach /tmp/wt-ootb-film-jasad origin/main; ln -s <bim-ootb>/node_modules there (OOTB=<path> for another). Lesson 9 also needs IDEMPIERE=<the iDempiere source folder>.
#  1 the take, the facts, the film, each one heavy job:   bash run.sh take09 node take09.js · bash run.sh facts09 python3 facts.py 09 · bash run.sh build09 bash build.sh 09 v1
# The film, the pictures and the sounds stay in ~/.cache and ~/Videos: films are never pushed, only their scripts, words and small logs.
set -e; H=$(cd "$(dirname "$0")" && pwd); EP=$1; V=${2:-v1}; W=${WORK:-~/.cache/film_jasad_tutorial_2}; PY=~/.local/share/film_narration/venv/bin/python; O=$H/out/ep$EP; mkdir -p $O; export CUDA_VISIBLE_DEVICES="" OMP_NUM_THREADS=4 PYTHONDONTWRITEBYTECODE=1
OUT=${OUTMP4:-~/Videos/$(cd $H && python3 -c "import lesson$EP as N; print(N.STEM)")_EN_AFTER_${DT:-$(date +%F)}_$V.mp4}
python3 $H/cues.py $EP $W | tee $O/cues.log
GAP=${GAP:-0.5} SPEED_F=1.0 SPEED_M=1.0 $PY $H/voice.py $W/cues$EP.json $W/voice$EP > $O/voice.log 2>&1; tail -1 $O/voice.log
python3 $H/compose.py $EP $W $OUT > $O/compose.log 2>&1 || { tail -5 $O/compose.log; exit 3; }; tail -1 $O/compose.log
[ -n "$DRAFT" ] && exit 0
$PY $H/checks.py $EP $W $OUT $O/compose.log $W/logs/facts${FACTS:-$EP}.log > $O/checks.log 2>&1 || true; grep -E '_VERDICT|§FILM_CHECKS' $O/checks.log
ffmpeg -v error -y -i $OUT -vf scale=1280:-2 -threads 4 -c:v libx264 -crf 24 -c:a aac -b:a 128k -movflags +faststart ${OUT%.mp4}_mobile.mp4
echo "§BUILD $(basename $OUT) dur=$(ffprobe -v error -show_entries format=duration -of csv=p=0 $OUT)s bytes=$(stat -c %s $OUT) mobile_bytes=$(stat -c %s ${OUT%.mp4}_mobile.mp4) $(tail -1 $O/checks.log)" | tee $O/build.log
