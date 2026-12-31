#!/bin/bash
# ⚠ DO NOT REMOVE — JASAD tutorials 11 onwards (prompts/FILM_IMMERSIVE_SOFTWARE.md "JASAD TUTORIAL 11"): cues -> voice (local) -> cut -> last card + the shared closer -> join -> checks -> phone copy.
# READ each log; the exit code is not evidence. CPU only. Films stay in ~/Videos/_drafts and are never committed.   usage: bash build.sh <NN> <version>
#   first: OOTB=<filmed tree> REHEARSE=1 node take.js NN · node take.js NN · python3 facts.py NN
set -e; H=$(cd "$(dirname "$0")" && pwd); EP=$1; V=${2:-v1}; W=${WORK:-$HOME/.cache/film_jasad_tutorial_3}; PY=$HOME/.local/share/film_narration/venv/bin/python; O=$H/out/ep$EP; mkdir -p $O $W/logs; export CUDA_VISIBLE_DEVICES="" OMP_NUM_THREADS=4 PYTHONDONTWRITEBYTECODE=1
Q="jobq systemd-run --user --scope -q -p MemoryMax=5G -p MemorySwapMax=0"; STEM=$(cd $H && python3 -c "import lesson$EP as N; print(N.STEM)"); OUT=$HOME/Videos/_drafts/${STEM}_EN_$(date +%F)_$V; mkdir -p $HOME/Videos/_drafts
[ -e $OUT.mp4 ] && { echo "§BUILD_FAIL $OUT.mp4 exists: give a new version"; exit 1; }
python3 $H/cues.py $EP $W > $O/cues.log; GAP=${GAP:-0.5} SPEED_F=1.0 SPEED_M=1.0 $Q $PY $H/voice.py $W/cues$EP.json $W/voice$EP > $O/voice.log 2>&1; tail -1 $O/voice.log
rm -f $W/body$EP.mp4; $Q python3 $H/compose.py $EP $W $W/body$EP.mp4 > $O/compose.log 2>&1 || { tail -5 $O/compose.log; exit 3; }; tail -1 $O/compose.log
(cd $H && python3 -c "import cards as C, lesson$EP as N; C.last(N.CARDS).save('$W/card_last$EP.png'); print('§LAST_CARD overflow=%d' % len(C.bad))") | tee $O/card.log
rm -f $W/closer$EP*.mp4; $Q python3 $H/../film_closer/closer.py $HOME/.local/share/film_narration/closer $W/card_last$EP.png $W/closer${EP}_silent.mp4 1080 11 > $O/closer.log 2>&1; $Q python3 $H/../film_closer/tension.py $W/closer${EP}_silent.mp4 $W/closer$EP.mp4 11 >> $O/closer.log 2>&1; grep -E 'VERDICT|§END' $O/closer.log | tail -3
$Q ffmpeg -v error -y -i $W/body$EP.mp4 -i $W/closer$EP.mp4 -filter_complex "[0:v]setsar=1,fps=24[a];[1:v]scale=1920:1080,setsar=1,fps=24[b];[0:a]aformat=sample_rates=48000:channel_layouts=stereo[x];[1:a]aformat=sample_rates=48000:channel_layouts=stereo[y];[a][x][b][y]concat=n=2:v=1:a=1[v][s]" -map "[v]" -map "[s]" -threads 4 -c:v libx264 -preset medium -crf 18 -pix_fmt yuv420p -c:a aac -b:a 192k -movflags +faststart $OUT.mp4
$Q $PY $H/checks.py $EP $W $W/body$EP.mp4 $O/compose.log $W/logs/facts$EP.log > $O/checks.log 2>&1 || true; grep -E '_VERDICT|§FILM_CHECKS|Error' $O/checks.log
$Q ffmpeg -v error -y -i $OUT.mp4 -vf scale=1280:-2 -threads 4 -c:v libx264 -crf 24 -c:a aac -b:a 128k -movflags +faststart ${OUT}_mobile.mp4
D=$(ffprobe -v error -show_entries format=duration -of csv=p=0 $OUT.mp4); E=$(ffmpeg -v error -i $OUT.mp4 -f null - 2>&1 | wc -l)
echo "§BUILD $OUT.mp4 dur=${D}s decode_errors=$E bytes=$(stat -c %s $OUT.mp4) mobile_bytes=$(stat -c %s ${OUT}_mobile.mp4) $(tail -1 $O/checks.log)" | tee $O/build.log
