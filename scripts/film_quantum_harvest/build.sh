#!/bin/bash
# ⚠ DO NOT REMOVE — build "Post Quantum Security? Checked!" (prompts/FILM_QUANTUM_HARVEST.md, CH 0) end to end, English, CPU only (CUDA hidden from the voice, Chrome --disable-gpu, headless under Xvfb without the DBus session). No paid call.
# capture (the REAL pages, from the bim-ootb witnesses) -> facts (figures from logs_src, the typed lines run for real, the news fetched) -> cards -> guard -> measure the voice -> beat lengths -> the silent picture -> fit the voice -> two-pass loudnorm mux -> key sounds -> verify.
# READ every log under $OD/; an exit code is not evidence. Usage: OOTB=<bim-ootb checkout at origin/main> [OUTMP4=…] [SKIP_CAPTURE=1] [SKIP_FACTS=1] ./build.sh
# Chapter 7 (and every figure) is re-resolved from scripts/film_relay_security/logs_src/ at build time; refresh the logs and the bim-ootb checkout, rebuild.
set -e; cd "$(dirname "$0")"
OD=out; export OUTD=$OD; mkdir -p $OD/work/fm $OD/work/fit
OUTMP4="${OUTMP4:-$HOME/Videos/Post_Quantum_Security_Checked_CH0_EN_AFTER_2026-12-04_v1.mp4}"; [ -e "$OUTMP4" ] && { echo "§REFUSED $OUTMP4 exists (never overwritten); set OUTMP4="; exit 5; }
[ -n "$OOTB" ] || { echo "§BUILD_FAIL set OOTB to a bim-ootb checkout at origin/main"; exit 3; }
PY=~/.local/share/film_narration/venv/bin/python; FIT=../film_replication_engine/film6/fit6/fit_kokoro_v3_k.py; MUX=../film_replication_engine/film6/fit6/mux_two_pass.py; HEAD=../../prompts/film_narration_ass_head.txt
export CUDA_VISIBLE_DEVICES=""; FTAG=en; FARG=1.15; KEYVOL="${KEYVOL:-0.8}"
HL="env -u DBUS_SESSION_BUS_ADDRESS xvfb-run -a"
[ -n "$SKIP_CAPTURE" ] || { $HL env OOTB="$OOTB" node capture_ootb.js $OD/ootb > $OD/capture.log 2>&1 || { echo "§CAPTURE_FAIL see $OD/capture.log"; exit 3; }; }
[ -n "$SKIP_FACTS" ] || { $HL env OOTB="$OOTB" node facts.js > $OD/facts.log 2>&1 || { echo "§FACTS_FAIL see $OD/facts.log"; exit 3; }; }
node guide_check.js > $OD/guide.log 2>&1 || { echo "§GUIDE_FAIL see $OD/guide.log"; exit 3; }
rm -rf $OD/cards; node cards.js $OD/cards > $OD/cards.log 2>&1 || { echo "§CARDS_FAIL see $OD/cards.log"; exit 3; }
node guard.js > $OD/guard.log 2>&1 || { echo "§GUARD_FAIL see $OD/guard.log"; exit 3; }
node tsv.js measure $OD/work > $OD/tsv_measure.log 2>&1
cp $HEAD $OD/work/fm/ass_head.txt; (cd $OD/work/fm && rm -f *.wav && FILM_SEC=600 $PY ../../../$FIT ../narration_en.tsv m $FARG > ../../fit_measure.log 2>&1)
node ../film_terms/beatmin.js $OD/fit_measure.log $OD/beatmin.json > $OD/beatmin.log 2>&1 || { echo "§BEATMIN_FAIL see $OD/beatmin.log"; exit 3; }
node beatlen.js $OD/beatmin.json $OD/cards/plan.json $OD/beatlen.json > $OD/beatlen.log 2>&1
rm -rf $OD/rec; node record.js $OD/rec $OD/cards $OD/beatlen.json > $OD/record.log 2>&1 || { echo "§RECORD_FAIL see $OD/record.log"; exit 3; }
node tsv.js build $OD/work $OD/record.log $OD/cards/plan.json > $OD/tsv_build.log 2>&1
cp $HEAD $OD/work/fit/ass_head.txt; D=$(ffprobe -v error -show_entries format=duration -of csv=p=0 $OD/rec/film_silent.mp4)
rm -f $OD/work/film_voice.mp4
(cd $OD/work/fit && rm -f *.wav && FILM_SEC=$D $PY ../../../$FIT ../narration_en.tsv $FTAG $FARG > ../../fit.log 2>&1 && python3 ../../../../film_neuro/ass_noverlap.py ${FTAG}.ass > ../../ass_noverlap.log && FILM_SEC=$D python3 ../../../$MUX $FTAG ../../rec/film_silent.mp4 ../film_voice.mp4 > ../../mux.log 2>&1)
$PY keys.py $OD/rec/keys.json $D $OD/work/keys.wav > $OD/keys.log 2>&1 || { echo "§KEYS_FAIL see $OD/keys.log"; exit 3; }
ffmpeg -y -v error -i $OD/work/film_voice.mp4 -i $OD/work/keys.wav -filter_complex "[1:a]volume=$KEYVOL[k];[0:a][k]amix=inputs=2:duration=first:normalize=0[a]" -map 0:v -c:v copy -map "[a]" -c:a aac -b:a 192k "$OUTMP4" > $OD/keysmix.log 2>&1
echo "§KEYSMIX frames=$(ffprobe -v error -count_frames -select_streams v:0 -show_entries stream=nb_read_frames -of csv=p=0 "$OUTMP4") audio_s=$(ffprobe -v error -select_streams a:0 -show_entries stream=duration -of csv=p=0 "$OUTMP4") video_s=$D" >> $OD/keysmix.log
$PY k2.py $OD $OD/work/film_voice.mp4 "$OUTMP4" $OD/work/fit/$FTAG.ass > $OD/k2.log 2>&1; tail -3 $OD/k2.log
python3 verify_frames.py $OD "$OUTMP4" > $OD/verify.log 2>&1; tail -4 $OD/verify.log
echo "§BUILD_DONE $OUTMP4"
