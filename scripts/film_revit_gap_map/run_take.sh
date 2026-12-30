#!/bin/bash
# ⚠ DO NOT REMOVE — film "The Gap Map": one take, alone under the graphics card's lock and the browser lock, 8 GB at most, through the lane's calm door. usage: bash run_take.sh <plumb|hvac|str|arch|cmp_ours|cmp_revit|turn>   Read logs/take_<name>.log; the exit code is not evidence.
H=$(cd "$(dirname "$0")" && pwd); export GAP=${GAP:-$HOME/.cache/rvt_bridge/runs/film_gap_map} PUPPETEER_EXECUTABLE_PATH=$HOME/.cache/ms-playwright/chromium-1217/chrome-linux64/chrome; mkdir -p /tmp/claude-1000 "$GAP/take" "$GAP/logs"
for n in "$@"; do L=$GAP/logs/take_$n.log
u=$(nvidia-smi --query-gpu=memory.used --format=csv,noheader,nounits); echo "§GPU_BEFORE used_mb=$u" > $L; if [ "$u" -gt 3500 ]; then echo "§GPU_BUSY another program holds the card: take not started" | tee -a $L; exit 3; fi
~/.cache/rvt_bridge/calm.sh systemd-run --user --scope -q -p MemoryMax=8G -p MemorySwapMax=0 timeout 1500 flock /tmp/claude-1000/gpu.lock flock /tmp/claude-1000/browser.lock env -u DBUS_SESSION_BUS_ADDRESS GTK_USE_PORTAL=0 node $H/take.js $GAP/take $n >> $L 2>&1
grep -h '§TAKE_VERDICT\|§TAKE_RESULT\|§TAKE_FINER\|§TAKE_ROOM' $L | cut -c1-420; done
