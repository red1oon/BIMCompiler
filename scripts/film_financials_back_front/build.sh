#!/bin/bash
# ⚠ DO NOT REMOVE — build "Financials ERP, fully web based: a glimpse of the back and the front" (prompts/FILM_FINANCIALS_BACK_FRONT.md) end to end, English, CPU only (CUDA hidden from the voice, Chrome --disable-gpu). No paid call.
# The legacy server is NOT started and NOT asked anything (the parity beat types a grep over the committed evidence log). Copied from scripts/film_inside_record + film_cli_in_action (the typed-line frames: real pty, ONE font, scrolled answers, cropped page).
# record the real shell in a pty (rec.py) -> facts + the lower frame + checks (facts.js) -> guard -> stills (cards.js) -> measure the voice -> beat lengths -> the silent picture -> fit the voice -> two-pass loudnorm mux -> the key sounds mixed in -> K2
# -> the film checks (film_checks.sh, film_asr.py). READ every log under out/; an exit code is not evidence.
# Usage: OOTB=<bim-ootb worktree at origin/main> [OUTMP4=…] ./build.sh        (SKIP_REC=1 keeps out/rec/; SKIP_FACTS=1 keeps out/facts.json too)
set -e; cd "$(dirname "$0")"
OD=out; export OUTD=$OD; mkdir -p $OD/work/fm $OD/work/fit
OUTMP4="${OUTMP4:-$HOME/Videos/Financials_ERP_Web_Back_And_Front_EN_v1_2026-12-11.mp4}"; [ -e "$OUTMP4" ] && { echo "§REFUSED $OUTMP4 exists (never overwritten); set OUTMP4="; exit 5; }
PY=~/.local/share/film_narration/venv/bin/python; FIT=../film_replication_engine/film6/fit6/fit_kokoro_v3_k.py; MUX=../film_replication_engine/film6/fit6/mux_two_pass.py; HEAD=../../prompts/film_narration_ass_head.txt
export CUDA_VISIBLE_DEVICES=""; FTAG=en; FARG=1.15
export OOTB="${OOTB:?set OOTB to a bim-ootb worktree at origin/main}"
if [ -z "$SKIP_REC" ]; then rm -rf $OD/rec; $PY rec.py $OD/rec > $OD/rec.log 2>&1 || { echo "§REC_FAIL see $OD/rec.log"; exit 3; }; fi
if [ -z "$SKIP_FACTS" ]; then node facts.js > $OD/facts.log 2>&1 || { echo "§FACTS_FAIL see $OD/facts.log"; exit 3; }; fi
node guard.js > $OD/guard.log 2>&1 || { echo "§GUARD_FAIL see $OD/guard.log"; exit 3; }
rm -rf $OD/cards; node cards.js $OD/cards > $OD/cards.log 2>&1 || { echo "§CARDS_FAIL see $OD/cards.log"; exit 3; }
node tsv.js measure $OD/work > $OD/tsv_measure.log 2>&1
cp $HEAD $OD/work/fm/ass_head.txt; (cd $OD/work/fm && rm -f *.wav && FILM_SEC=400 $PY ../../../$FIT ../narration_en.tsv m $FARG ../narration_cap.tsv > ../../fit_measure.log 2>&1)
node ../film_terms/beatmin.js $OD/fit_measure.log $OD/beatmin.json > $OD/beatmin.log 2>&1
node beatlen.js $OD/beatmin.json $OD/cards/plan.json $OD/beatlen.json > $OD/beatlen.log 2>&1
rm -rf $OD/rec_video; node record.js $OD/rec_video $OD/cards $OD/beatlen.json > $OD/record.log 2>&1
node tsv.js build $OD/work $OD/record.log $OD/cards/plan.json > $OD/tsv_build.log 2>&1
cp $HEAD $OD/work/fit/ass_head.txt; D=$(ffprobe -v error -show_entries format=duration -of csv=p=0 $OD/rec_video/film_silent.mp4)
rm -f $OD/work/film_voice.mp4
(cd $OD/work/fit && rm -f *.wav && FILM_SEC=$D $PY ../../../$FIT ../narration_en.tsv $FTAG $FARG ../narration_cap.tsv > ../../fit.log 2>&1 && python3 ../../../../film_neuro/ass_noverlap.py $FTAG.ass > ../../ass_noverlap.log && FILM_SEC=$D python3 ../../../$MUX $FTAG ../../rec_video/film_silent.mp4 ../film_voice.mp4 > ../../mux.log 2>&1)
$PY keys.py $OD/rec_video/keys.json $D $OD/work/keys.wav > $OD/keys.log 2>&1 || { echo "§KEYS_FAIL see $OD/keys.log"; exit 3; }
KEYVOL="${KEYVOL:-0.8}"
ffmpeg -y -v error -i $OD/work/film_voice.mp4 -i $OD/work/keys.wav -filter_complex "[1:a]volume=$KEYVOL[k];[0:a][k]amix=inputs=2:duration=first:normalize=0[a]" -map 0:v -c:v copy -map "[a]" -c:a aac -b:a 192k "$OUTMP4" > $OD/keysmix.log 2>&1
echo "§KEYSMIX frames=$(ffprobe -v error -count_frames -select_streams v:0 -show_entries stream=nb_read_frames -of csv=p=0 "$OUTMP4") audio_s=$(ffprobe -v error -select_streams a:0 -show_entries stream=duration -of csv=p=0 "$OUTMP4") video_s=$D" >> $OD/keysmix.log
$PY k2.py $OD $OD/work/film_voice.mp4 "$OUTMP4" $OD/work/fit/$FTAG.ass > $OD/k2.log 2>&1; tail -3 $OD/k2.log
echo "§BUILD_DONE $OUTMP4"
