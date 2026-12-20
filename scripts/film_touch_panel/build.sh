#!/bin/bash
# ⚠ DO NOT REMOVE — build film 10 "CH 0 · Read the function" (prompts/FILM_IMMERSIVE_SOFTWARE.md FILM 10; copied from scripts/film_code_dictionary/build.sh), English, CPU only
# (CUDA hidden from the voice, Chrome --disable-gpu). Run BEFORE: shoot_vsc.sh (the real VS Code and its panel), then facts.js (the typed commands, on bim-ootb origin/main).
# Then: guard -> cards -> measure the voice -> beat lengths -> the silent picture -> fit the voice -> two-pass loudnorm mux -> the key sounds -> checks.
# READ every log under out/; an exit code is not evidence. Usage: [OUTMP4=…] ./build.sh
set -e; cd "$(dirname "$0")"; OD=out; export OUTD=$OD; mkdir -p $OD/work/fm $OD/work/fit
OUTMP4="${OUTMP4:-$HOME/Videos/Read_The_Function_CH0_EN_AFTER_$(date +%F)_v1.mp4}"; [ -e "$OUTMP4" ] && { echo "§REFUSED $OUTMP4 exists (never overwritten); set OUTMP4="; exit 5; }
PY=~/.local/share/film_narration/venv/bin/python; FIT=../film_replication_engine/film6/fit6/fit_kokoro_v3_k.py; MUX=../film_replication_engine/film6/fit6/mux_two_pass.py; HEAD=../../prompts/film_narration_ass_head.txt
export CUDA_VISIBLE_DEVICES=""; FTAG=en; FARG="${VOICE_RATE:-1.05}"; KEYVOL="${KEYVOL:-1.0}"   # 1.05: the pace the owner asked for on Film 9 v4; keys at 1.0 as Film 9 v5 really ran (its KEYVOL line sat inside a comment, so volume= took the default)
[ -s $OD/facts.json ] && [ -s $OD/shots_vsc.log ] && [ -d $OD/stills ] || { echo "§FACTS_MISSING run shoot_vsc.sh and facts.js first"; exit 3; }
node guard.js > $OD/guard.log 2>&1 || { echo "§GUARD_FAIL see $OD/guard.log"; tail -4 $OD/guard.log; exit 3; }
rm -rf $OD/cards; node cards.js $OD/cards > $OD/cards.log 2>&1 || { echo "§CARDS_FAIL see $OD/cards.log"; exit 3; }; grep -q TOO-TALL $OD/cards.log && { echo "§CARD_TOO_TALL see $OD/cards.log"; grep TOO-TALL $OD/cards.log; exit 3; }
node tsv.js measure $OD/work > $OD/tsv_measure.log 2>&1
cp $HEAD $OD/work/fm/ass_head.txt; (cd $OD/work/fm && rm -f *.wav && FILM_SEC=400 $PY ../../../$FIT ../narration_en.tsv m $FARG > ../../fit_measure.log 2>&1)
node ../film_terms/beatmin.js $OD/fit_measure.log $OD/beatmin.json > $OD/beatmin.log 2>&1
node beatlen.js $OD/beatmin.json $OD/cards/plan.json $OD/beatlen.json > $OD/beatlen.log 2>&1
rm -rf $OD/rec; node record.js $OD/rec $OD/cards $OD/beatlen.json > $OD/record.log 2>&1
node tsv.js build $OD/work $OD/record.log $OD/cards/plan.json > $OD/tsv_build.log 2>&1
cp $HEAD $OD/work/fit/ass_head.txt; D=$(ffprobe -v error -show_entries format=duration -of csv=p=0 $OD/rec/film_silent.mp4)
rm -f $OD/work/film_voice.mp4
(cd $OD/work/fit && rm -f *.wav && FILM_SEC=$D $PY ../../../$FIT ../narration_en.tsv $FTAG $FARG > ../../fit.log 2>&1 && python3 ../../../../film_neuro/ass_noverlap.py ${FTAG}.ass > ../../ass_noverlap.log && FILM_SEC=$D python3 ../../../$MUX $FTAG ../../rec/film_silent.mp4 ../film_voice.mp4 > ../../mux.log 2>&1)
$PY keys.py $OD/rec/keys.json $D $OD/work/keys.wav > $OD/keys.log 2>&1 || { echo "§KEYS_FAIL see $OD/keys.log"; exit 3; }
ffmpeg -y -v error -i $OD/work/film_voice.mp4 -i $OD/work/keys.wav -filter_complex "[1:a]volume=$KEYVOL[k];[0:a][k]amix=inputs=2:duration=first:normalize=0[a]" -map 0:v -c:v copy -map "[a]" -c:a aac -b:a 192k "$OUTMP4" > $OD/keysmix.log 2>&1
echo "§KEYSMIX frames=$(ffprobe -v error -count_frames -select_streams v:0 -show_entries stream=nb_read_frames -of csv=p=0 "$OUTMP4") audio_s=$(ffprobe -v error -select_streams a:0 -show_entries stream=duration -of csv=p=0 "$OUTMP4") video_s=$D" >> $OD/keysmix.log
$PY k2.py $OD $OD/work/film_voice.mp4 "$OUTMP4" $OD/work/fit/$FTAG.ass > $OD/k2.log 2>&1 || true; tail -2 $OD/k2.log
ffmpeg -v info -i "$OUTMP4" -af silencedetect=n=-40dB:d=4,ebur128 -f null - 2> $OD/audio_check.log || true
echo "§AUDIO longest_silence_s=$(grep -o 'silence_duration: [0-9.]*' $OD/audio_check.log | awk '{if($2>m)m=$2}END{print m+0}') integrated_lufs=$(grep -A8 'Summary:' $OD/audio_check.log | grep 'I:' | head -1 | awk '{print $2}')" | tee $OD/audio.log
grep -E "§NARR_FIT|§NARR_TONE" $OD/fit.log | awk '{d+=/-> DETAIL/; s+=/-> SHORT|-> SKIP/; w+=/WRONG/} END {print "§FIT detail=" d " short_or_skip=" s " tone_wrong=" w}' | tee $OD/fit_summary.log
MOB="${OUTMP4%.mp4}_mobile.mp4"; ffmpeg -y -v error -i "$OUTMP4" -vf scale=1280:720 -c:v libx264 -crf 24 -preset medium -c:a aac -b:a 128k "$MOB" && echo "§MOBILE $MOB bytes=$(stat -c %s "$MOB")" | tee -a $OD/audio.log
echo "§BUILD_DONE $OUTMP4"
