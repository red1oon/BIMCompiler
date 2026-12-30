#!/bin/bash
# ⚠ DO NOT REMOVE — film "Jebel, under the ribbon": one take, alone under the graphics card's lock and the browser lock, 10 GB at most. usage: bash run_take.sh <arch|str|plumb|air> ...   Read logs/take_<name>.log; the exit code is not evidence.
H=$(cd "$(dirname "$0")" && pwd); export JEBEL=${JEBEL:-$HOME/.cache/rvt_bridge/runs/film_jebel} OO=${OO:-/tmp/wt-rvt-swipe} PUPPETEER_EXECUTABLE_PATH=$HOME/.cache/ms-playwright/chromium-1217/chrome-linux64/chrome; mkdir -p /tmp/claude-1000 "$JEBEL/take" "$JEBEL/logs"
export OO_COMMIT=$(git -C "$OO" rev-parse HEAD 2>/dev/null || cat "$OO/COMMIT")
for n in "$@"; do L=$JEBEL/logs/take_$n.log
u=$(nvidia-smi --query-gpu=memory.used --format=csv,noheader,nounits); echo "§GPU_BEFORE used_mb=$u" > $L; if [ "$u" -gt 3500 ]; then echo "§GPU_BUSY another program holds the card: take not started" | tee -a $L; exit 3; fi
jobq systemd-run --user --scope -q -p MemoryMax=10G -p MemorySwapMax=0 timeout 1500 flock /tmp/claude-1000/gpu.lock flock /tmp/claude-1000/browser.lock env -u DBUS_SESSION_BUS_ADDRESS GTK_USE_PORTAL=0 node $H/take.js $JEBEL/take $n >> $L 2>&1
grep -h '§TAKE_VERDICT\|§TAKE_RESULT\|§TAKE_OPEN\|§TAKE ' $L | cut -c1-420; done
