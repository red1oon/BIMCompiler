#!/bin/bash
# ⚠ DO NOT REMOVE — film M2D user POV ("The plan inside the model"; spec prompts/FILM_M2D_USER_POV.md). The whole route, each step re-runnable alone; READ each log, the exit code is not evidence. No GPU, no paid or network speech.
#  0 the product tree filmed: git -C ~/bim-ootb worktree add --detach /tmp/wt-film-m2d 5ff4df4f6        (feat/m2d-rosetta with part 2, 2026-12-24; v1 was shot on e4739d66b; TREE=<path> for another commit)
#  1 the names-only copy of the private model:  python3 -I mk_db.py <S_after.db> ~/.cache/film_m2d/Structure.db         the hospital as served:  sh fetch_live_hospital.sh ~/.cache/film_m2d/hosp
#  2 the takes, one at a time:  sh run.sh takes_structure.js S1 S2 S3 S4 S5 S6 S7      sh run.sh takes_hospital.js H1       (re-shoot one: name only that one)
#  3 private helpers: python3 -I mk_deny.py <DXF folder> <ifc or -> ~/.cache/film_m2d/deny.txt     (alternate cut only) node author_lines.js <sheet.dxf> ~/.cache/film_m2d/work/author.json
#  4 this file: cues -> voice (Kokoro, local) -> cut -> checks -> phone copy.   usage: bash build.sh v1 [alt]
# The film, frames, sounds, voices stay out of git (films are never pushed, only their scripts).
set -e
HERE=$(cd "$(dirname "$0")" && pwd); W=~/.cache/film_m2d/work; PY=~/.local/share/film_narration/venv/bin/python; V=${1:-v1}; ALT=$2; L=$HERE/logs; mkdir -p $L; T=main; [ -n "$ALT" ] && T=alt
OUT=~/Videos/Modeller_2D_The_Plan_Inside_The_Model_EN${ALT:+_with_engineers_sheet}_${V}_${DT:-$(date +%F)}.mp4; N="nice -n 19 ionice -c3 taskset -c 0-9"
python3 $HERE/cues.py $W > $L/cues.log; python3 $HERE/cards.py $W > $L/cards.log
SPEED_F=1.05 SPEED_M=1.05 $N $PY $HERE/voice.py $W/cues.json $W/voice > $L/voice.log 2>&1
$N python3 $HERE/compose.py $W $OUT $ALT > $L/compose_$T.log 2>&1
$N $PY $HERE/checks.py $W $OUT $L/compose_$T.log > $L/checks_$T.log 2>&1
$N ffmpeg -v error -y -i $OUT -vf scale=1280:-2 -c:v libx264 -crf 24 -c:a aac -b:a 128k -movflags +faststart ${OUT%.mp4}_phone.mp4
echo "§BUILD $(basename $OUT) dur=$(ffprobe -v error -show_entries format=duration -of csv=p=0 $OUT)s $(tail -1 $L/checks_$T.log)" | tee $L/build_$T.log
