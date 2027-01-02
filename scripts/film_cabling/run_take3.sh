#!/bin/bash
# ⚠ DO NOT REMOVE — film "Data Centre cabling, part 2: the ERP": the PHONE scene's take (after run_take2.sh of the same mode, which writes the address). dry = no graphics card. take = on the graphics card, under its lock and the browser lock.
# usage: [SITE=<app url>] bash run_take3.sh <dry|take>      Read $FILM_DIR/logs/<mode>_p.log to its last line; the exit code is not evidence.
H=$(cd "$(dirname "$0")" && pwd); export FILM_DIR=${FILM_DIR:-$HOME/.cache/jasad_2027e/film5} NODE_PATH=$HOME/bim-ootb/tests/node_modules
mkdir -p /tmp/claude-1000 "$FILM_DIR/logs"; MODE=$1; L=$FILM_DIR/logs/${MODE}_p.log
[ -e "$L" ] && mv "$L" "$L.$(date +%H%M%S)"
DOOR=${DOOR:-$HOME/.cache/jasad_2027c/one.sh}
G=""; if [ "$MODE" = take ]; then
  free=$(nvidia-smi --query-gpu=memory.free --format=csv,noheader,nounits); used=$(nvidia-smi --query-gpu=memory.used --format=csv,noheader,nounits); load=$(cut -d' ' -f1 /proc/loadavg)
  echo "§GPU_BEFORE free_mb=$free used_mb=$used load=$load apps=$(nvidia-smi --query-compute-apps=pid,used_memory --format=csv,noheader | tr '\n' ';')" > $L
  if [ "$free" -lt 2000 ] || [ "${load%.*}" -ge 12 ]; then echo "§GPU_BUSY card or machine busy: take not started" | tee -a $L; exit 3; fi
  G="flock -o /tmp/claude-1000/gpu.lock flock -o /tmp/claude-1000/browser.lock"
fi
MEM=8G $DOOR timeout 1800 $G env -u DBUS_SESSION_BUS_ADDRESS GTK_USE_PORTAL=0 node $H/take3.js $MODE >> $L 2>&1
if [ "$MODE" = take ]; then echo "§GPU_AFTER free_mb=$(nvidia-smi --query-gpu=memory.free --format=csv,noheader,nounits) used_mb=$(nvidia-smi --query-gpu=memory.used --format=csv,noheader,nounits) load=$(cut -d' ' -f1 /proc/loadavg)" >> $L; fi
grep -h '§TAKE_VERDICT\|§TAKE_RESULT\|§TAKE_PHONE\|§GPU_' $L | cut -c1-330
