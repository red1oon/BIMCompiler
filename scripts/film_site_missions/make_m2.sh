#!/usr/bin/env bash
# ⚠ DO NOT REMOVE — FILM-M2 in order: stage (once) -> record -> cards -> card guard -> build -> witness. READ every log it prints / copies to logs_<tag>/ (text only; no media ever enters git).
# Run: make_m2.sh <tag> <out.mp4>        e.g. make_m2.sh rc1 ~/Videos/Office_site_missions_EN_rc1_PARTIAL.mp4
#   env: SKIP_STAGE=1 (reuse ~/Videos/film_m2_work/profile_golden)   SKIP_RECORD=1 (reuse <work>/<tag>)    M2_APP=<clean bim-ootb origin/main checkout>
# Browsers: headless, CPU only (no GPU flag, no bake). Money: none (Kokoro local). The guard's verdict gates the build: a card guard that is not PASS stops here.
set -uo pipefail
TAG=${1:?tag}; OUT=${2:?out.mp4}; D=$(cd "$(dirname "$0")" && pwd); W=${M2_WORK:-$HOME/Videos/film_m2_work}; REC=$W/$TAG; LOGD=$D/logs_$TAG; mkdir -p "$LOGD" "$W"
nvidia-smi --query-gpu=memory.used,memory.total --format=csv 2>/dev/null | tee "$LOGD/gpu_before.log"; uptime | tee "$LOGD/uptime_before.log"
[ -n "${SKIP_STAGE:-}" ] || { node "$D/stage_m2.js" "$W/profile_golden" > "$LOGD/stage.out" 2>&1 || { echo "§MAKE FATAL stage (see $LOGD/stage.out)"; exit 2; }; }
cp "$W/stage.log" "$LOGD/stage.log"
[ -n "${SKIP_RECORD:-}" ] || { rm -rf "$REC"; node "$D/record_m2.js" "$REC" "$W/profile_golden" > "$W/$TAG.out" 2>&1 || { echo "§MAKE FATAL recorder (see $W/$TAG.out)"; exit 3; }; }
cp "$REC/record.log" "$REC/evidence.log" "$LOGD/"
node "$D/cards_m2.js" "$REC" > "$LOGD/cards.out" 2>&1 || { echo "§MAKE FATAL cards"; cat "$LOGD/cards.out"; exit 4; }; cp "$REC/cards/cards.log" "$LOGD/cards.log"
node "$D/guard_cards_m2.js" "$REC" > "$LOGD/guard.out" 2>&1; GRC=$?; cp "$REC/cards/guard.log" "$LOGD/guard_cards.log"; grep -E "§GUARD_CARDS|§FILM_GUIDE|§GUARD FAIL|§GUARD INFO" "$LOGD/guard_cards.log"
[ $GRC -eq 0 ] || { echo "§MAKE guard verdict is not PASS: no film (read $LOGD/guard_cards.log)"; exit 5; }
node "$D/build_m2.js" "$REC" "$OUT" > "$LOGD/build.out" 2>&1 || { echo "§MAKE FATAL build (see $LOGD/build.out)"; tail -5 "$LOGD/build.out"; exit 6; }
cp "$REC/build/build.log" "$REC/build/fit.log" "$REC/build/k2.log" "$REC/build/keys.log" "$REC/build/mux.log" "$REC/build/record.log" "$LOGD/" 2>/dev/null; mv "$LOGD/record.log" "$LOGD/film_cues.log" 2>/dev/null; cp "$REC/record.log" "$LOGD/record.log"
# witness of the finished file: stream facts, silences >= 4 s, loudness, frames = the silent picture's
ffprobe -v error -show_entries stream=codec_type,codec_name,width,height,r_frame_rate,duration,nb_frames -show_entries format=duration,size -of default=nw=1 "$OUT" | tee "$LOGD/ffprobe.log"
ffmpeg -nostats -i "$OUT" -af silencedetect=n=-40dB:d=4 -f null - 2>&1 | grep -E "silence_(start|end)" | tee "$LOGD/silence.log"; [ -s "$LOGD/silence.log" ] || echo "(no silence of 4 s or more)" | tee "$LOGD/silence.log"
I=$(ffmpeg -nostats -i "$OUT" -af ebur128 -f null - 2>&1 | grep -A2 "Integrated loudness" | grep "I:" | awk '{print $2}'); echo "§LOUDNESS integrated=${I} LUFS" | tee "$LOGD/loudness.log"
SF=$(ffprobe -v error -count_frames -select_streams v:0 -show_entries stream=nb_read_frames -of csv=p=0 "$OUT"); echo "§FRAMES counted=$SF (silent picture: $(ffprobe -v error -count_frames -select_streams v:0 -show_entries stream=nb_read_frames -of csv=p=0 "$REC/build/film_silent.mp4"))" | tee "$LOGD/frames.log"
echo "§MAKE done out=$OUT"
