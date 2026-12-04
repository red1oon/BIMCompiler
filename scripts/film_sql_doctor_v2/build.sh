#!/bin/bash
# ⚠ DO NOT REMOVE — build the film "CH 0 · The Flying Doctor" (prompts/FILM_IMMERSIVE_SOFTWARE.md FILM 7 v2 SCRIPT; pattern of scripts/film_immersive_software/build.sh) end to end, English only, CPU only (CUDA hidden from the voice, Chrome --disable-gpu). No paid call. No server is asked anything.
# READ every log under out/film/ after the run; an exit code is not evidence. Needs, in order: ./shoot_all.sh (out/page_*.json, out/stills, out/vsc, out/cmd_*.log) -> cards.js (out/cards) -> scenes.js (out/film/scenes.json).
# steps: guard -> measure the voice -> beat lengths -> the narration with real cues -> fit the voice -> word times (faster-whisper) -> the picture (claims -> highlight windows) -> mux + captions -> the key sounds -> checks (K2, shown pixels in the ENCODED file).
# Usage: [OUTMP4=...] ./build.sh        Refuses to overwrite an existing output.
set -e; cd "$(dirname "$0")"; HERE="$PWD"; OD="$HERE/out/film"; W="$OD/work"; mkdir -p "$W/fm" "$W/fit"
OUTMP4="${OUTMP4:-$HOME/Videos/SQL_Doctor_FlyingDoctor_EN_AFTER_$(date +%F)_v1.mp4}"; [ -e "$OUTMP4" ] && { echo "§REFUSED $OUTMP4 exists (never overwritten); set OUTMP4="; exit 5; }
PY=~/.local/share/film_narration/venv/bin/python; FITD="$HERE/../film_replication_engine/film6/fit6"; FIT="$FITD/fit_kokoro_v3_k.py"; MUX="$FITD/mux_two_pass.py"; HEAD="$HERE/../../prompts/film_narration_ass_head.txt"; KEYVOL="${KEYVOL:-0.8}"
export CUDA_VISIBLE_DEVICES=""
for f in page_before.json page_after.json stills/plan.json vsc/rects.json cards/plan.json film/scenes.json; do [ -s "out/$f" ] || { echo "§MISSING out/$f (run the earlier steps)"; exit 3; }; done
if [ -z "${REUSE_VOICE:-}" ]; then
node guard.js > $OD/guard.log 2>&1 || { echo "§GUARD_FAIL see $OD/guard.log"; exit 3; }; grep VERDICT $OD/guard.log
node timeline.js tsv measure > $OD/tsv_measure.log 2>&1
cp "$HEAD" $W/fm/ass_head.txt; (cd $W/fm && rm -f *.wav && FILM_SEC=400 $PY "$FIT" ../narration_en.tsv m 1.15 > ../../fit_measure.log 2>&1)
node ../film_terms/beatmin.js $OD/fit_measure.log $OD/beatmin.json > $OD/beatmin.log 2>&1; cat $OD/beatmin.log | tail -2
node timeline.js lengths > $OD/beatlen.log 2>&1; tail -1 $OD/beatlen.log
node timeline.js tsv build > $OD/tsv_build.log 2>&1
D=$(node -e "console.log(require('$OD/plan_times.json').total_f/24)")
cp "$HEAD" $W/fit/ass_head.txt; rm -f $W/film_voice.mp4
(cd $W/fit && rm -f *.wav en_raw.ass && FILM_SEC=$D $PY "$FIT" ../narration_en.tsv en 1.15 > ../../fit.log 2>&1 && python3 "$HERE/../film_neuro/ass_noverlap.py" en.ass > ../../ass_noverlap.log && $PY "$HERE/align.py" ../../words.json > ../../align.log 2>&1)
fi   # REUSE_VOICE=1 skips guard + measure + fit + align (the fitted voice and words.json of the last run are used as they are)
D=$(node -e "console.log(require('$OD/plan_times.json').total_f/24)")
node timeline.js build > $OD/timeline.log 2>&1 || { echo "§TIMELINE_FAIL see $OD/timeline.log"; grep -E "FAIL|LOW" $OD/timeline.log | head; exit 3; }; tail -1 $OD/timeline.log
# captions: at most two lines, inside the 170 px band (y >= 910), MEASURED on the rendered pixels (sub_fit.py): a caption in the lower panel is a defect found 2026-12-04
(cd $W/fit && { [ -f en_raw.ass ] || cp en.ass en_raw.ass; } && python3 "$HERE/ass_band7.py" en_raw.ass en.ass > ../../ass_band.log && python3 "$FITD/sub_fit.py" en.ass 910 > ../../sub_fit.log) || { echo "§CAPTION_FAIL see $OD/sub_fit.log"; tail -3 $OD/sub_fit.log; exit 3; }; tail -1 $OD/sub_fit.log
rm -f $W/film_voice.mp4
(cd $W/fit && FILM_SEC=$D python3 "$MUX" en "$OD/rec/film_silent.mp4" ../film_voice.mp4 > ../../mux.log 2>&1)
$PY "$HERE/../film_immersive_software/keys.py" $OD/rec/keys.json $D $W/keys.wav > $OD/keys.log 2>&1 || { echo "§KEYS_FAIL see $OD/keys.log"; exit 3; }
ffmpeg -y -v error -i $W/film_voice.mp4 -i $W/keys.wav -filter_complex "[1:a]volume=$KEYVOL[k];[0:a][k]amix=inputs=2:duration=first:normalize=0[a]" -map 0:v -c:v copy -map "[a]" -c:a aac -b:a 192k "$OUTMP4" > $OD/keysmix.log 2>&1
echo "§KEYSMIX frames=$(ffprobe -v error -count_frames -select_streams v:0 -show_entries stream=nb_read_frames -of csv=p=0 "$OUTMP4") audio_s=$(ffprobe -v error -select_streams a:0 -show_entries stream=duration -of csv=p=0 "$OUTMP4") video_s=$D" >> $OD/keysmix.log
$PY "$HERE/../film_immersive_software/k2.py" $OD $W/film_voice.mp4 "$OUTMP4" $W/fit/en.ass > $OD/k2.log 2>&1 || true; tail -2 $OD/k2.log
node timeline.js verify "$OUTMP4" > $OD/shown_pixels.log 2>&1 || true; tail -1 $OD/shown_pixels.log
echo "§BUILD_DONE $OUTMP4"
