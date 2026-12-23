#!/bin/bash
# ⚠ DO NOT REMOVE — build FILM 11 "JASAD case study 1" (prompts/FILM_IMMERSIVE_SOFTWARE.md "# FILM 11"; from scripts/film_jasad_tutorial/build.sh), English, CPU only (CUDA hidden from the voice, Chrome --disable-gpu).
# Run BEFORE: take.sh (the developer's session, the real VS Code), take.sh with FILM_SUB=drill FILM_CASE=01drill, bookshot.js, facts.js. Then: guard -> cards -> measure the voice -> beat lengths -> silent picture -> fit the voice
# -> two-pass loudnorm mux -> key sounds -> checks. READ every log under out/; an exit code is not evidence. Usage: [OUTMP4=…] ./build.sh
set -e; HERE="$(cd "$(dirname "$0")" && pwd)"; cd "$HERE"; OD=out; mkdir -p $OD/work/fm $OD/work/fit
STEM="$(node -e "console.log(require('./cases/01_change_and_prove.js').meta.stem)")"; OUTMP4="${OUTMP4:-$HOME/Videos/${STEM}_EN_AFTER_$(date +%F)_v2.mp4}"; [ -e "$OUTMP4" ] && { echo "§REFUSED $OUTMP4 exists (never overwritten); set OUTMP4="; exit 5; }
PY=~/.local/share/film_narration/venv/bin/python; FIT=$HERE/../film_replication_engine/film6/fit6/fit_kokoro_v3_k.py; MUX=$HERE/../film_replication_engine/film6/fit6/mux_two_pass.py; HEAD=$HERE/../../prompts/film_narration_ass_head.txt; NOV=$HERE/../film_neuro/ass_noverlap.py
# caps (the machine is shared): run this whole script as ONE job: flock ~/.cache/jasad_heavy.lock nice -n 19 ionice -c3 taskset -c 0-3 ./build.sh
export OMP_NUM_THREADS=2 MKL_NUM_THREADS=2 OPENBLAS_NUM_THREADS=2 NUMEXPR_NUM_THREADS=2; taskset -cp 0-3 $$ >/dev/null
export CUDA_VISIBLE_DEVICES=""; FTAG=en; FARG="${VOICE_RATE:-1.05}"; KEYVOL="${KEYVOL:-1.0}"
[ -s $OD/facts.json ] && [ -s $OD/shots_vsc.log ] && [ -s $OD/book.log ] || { echo "§FACTS_MISSING run take.sh, the drill take, bookshot.js and facts.js first"; exit 3; }
if [ "${FROM:-}" != measured ]; then   # FROM=measured: the stills and the measured voice of the last run are kept (nothing that changed them)
node guard.js > $OD/guard.log 2>&1 || { echo "§GUARD_FAIL see $OD/guard.log"; grep -E "FAIL" $OD/guard.log | head; exit 3; }
rm -rf $OD/cards; node cards.js $OD/cards > $OD/cards.log 2>&1 || { echo "§CARDS_FAIL see $OD/cards.log"; tail -8 $OD/cards.log; exit 3; }
node tsv.js measure $OD/work > $OD/tsv_measure.log 2>&1
cp $HEAD $OD/work/fm/ass_head.txt; (cd $OD/work/fm && rm -f *.wav && FILM_SEC=900 $PY $FIT ../narration_en.tsv m $FARG ../captions_en.tsv > ../../fit_measure.log 2>&1)
fi
node ../film_terms/beatmin.js $OD/fit_measure.log $OD/beatmin.json > $OD/beatmin.log 2>&1
node beatlen.js $OD/beatmin.json $OD/cards/plan.json $OD/beatlen.json > $OD/beatlen.log 2>&1
rm -rf $OD/rec; node record.js $OD/rec $OD/cards $OD/beatlen.json $OD/work/fm/m.ass > $OD/record.log 2>&1 || { echo "§RECORD_FAIL"; tail -5 $OD/record.log; exit 3; }
node tsv.js build $OD/work $OD/record.log $OD/cards/plan.json > $OD/tsv_build.log 2>&1
cp $HEAD $OD/work/fit/ass_head.txt; D=$(ffprobe -v error -show_entries format=duration -of csv=p=0 $OD/rec/film_silent.mp4)
rm -f $OD/work/film_voice.mp4
(cd $OD/work/fit && rm -f *.wav && FILM_SEC=$D $PY $FIT ../narration_en.tsv $FTAG $FARG ../captions_en.tsv > ../../fit.log 2>&1 && python3 $NOV ${FTAG}.ass > ../../ass_noverlap.log && FILM_SEC=$D python3 $MUX $FTAG ../../rec/film_silent.mp4 ../film_voice.mp4 > ../../mux.log 2>&1)
$PY keys.py $OD/rec/keys.json $D $OD/work/keys.wav > $OD/keys.log 2>&1 || { echo "§KEYS_FAIL see $OD/keys.log"; exit 3; }
ffmpeg -threads 2 -y -v error -i $OD/work/film_voice.mp4 -i $OD/work/keys.wav -filter_complex "[1:a]volume=$KEYVOL[k];[0:a][k]amix=inputs=2:duration=first:normalize=0[a]" -map 0:v -c:v copy -map "[a]" -c:a aac -b:a 192k "$OUTMP4" > $OD/keysmix.log 2>&1
echo "§KEYSMIX frames=$(ffprobe -v error -count_frames -select_streams v:0 -show_entries stream=nb_read_frames -of csv=p=0 "$OUTMP4") audio_s=$(ffprobe -v error -select_streams a:0 -show_entries stream=duration -of csv=p=0 "$OUTMP4") video_s=$D" >> $OD/keysmix.log
node check_cue.js > $OD/cue.log 2>&1 || { echo "§CUE_FAIL see $OD/cue.log"; grep FAIL $OD/cue.log | head; exit 3; }; grep '^§CUECHECK' $OD/cue.log
$PY k2.py $OD $OD/work/film_voice.mp4 "$OUTMP4" $OD/work/fit/$FTAG.ass > $OD/k2.log 2>&1 || true; tail -2 $OD/k2.log
ffmpeg -threads 2 -v info -i "$OUTMP4" -af silencedetect=n=-40dB:d=4,ebur128 -f null - 2> $OD/audio_check.log || true
echo "§AUDIO longest_silence_s=$(grep -o 'silence_duration: [0-9.]*' $OD/audio_check.log | awk '{if($2>m)m=$2}END{print m+0}') integrated_lufs=$(grep -A8 'Summary:' $OD/audio_check.log | grep 'I:' | head -1 | awk '{print $2}')" | tee $OD/audio.log
grep -E "§NARR_FIT|§NARR_TONE" $OD/fit.log | awk '{d+=/-> DETAIL/; s+=/-> SHORT|-> SKIP/; w+=/WRONG/} END {print "§FIT detail=" d " short_or_skip=" s " tone_wrong=" w}' | tee $OD/fit_summary.log
echo "§PROBE $(ffprobe -v error -show_entries format=duration -of csv=p=0 "$OUTMP4") s; streams: $(ffprobe -v error -show_entries stream=codec_type -of csv=p=0 "$OUTMP4" | tr '\n' ' ')" | tee $OD/probe.log
python3 framecheck.py "$OUTMP4" | tee $OD/framecheck.log || true
MOB="${OUTMP4%.mp4}_mobile.mp4"; ffmpeg -threads 2 -y -v error -i "$OUTMP4" -vf scale=1280:720 -c:v libx264 -threads 2 -crf 24 -preset medium -c:a aac -b:a 128k "$MOB" && echo "§MOBILE $MOB bytes=$(stat -c %s "$MOB")" | tee -a $OD/audio.log
echo "§BUILD_DONE $OUTMP4" | tee -a $OD/audio.log
