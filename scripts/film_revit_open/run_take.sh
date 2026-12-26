#!/bin/bash
# ⚠ DO NOT REMOVE — film "Revit Outside": the take, ALONE under the graphics card's lock and the browser lock, memory capped. usage: OO=<bim-ootb worktree> [STOP=2] bash run_take.sh <name>    Read logs/take_<name>.log; the exit code is not evidence.
H=$(cd "$(dirname "$0")" && pwd); O=~/.cache/film_revit_open; B=~/.cache/rvt_bridge; n=${1:-main}; export PUPPETEER_EXECUTABLE_PATH=~/.cache/ms-playwright/chromium-1217/chrome-linux64/chrome
export OO F=${F:-$B/runs/film_ready/rvt7} VAULT_BIN=${VAULT_BIN:-$B/vault-target-pin-ba1790f/release/rvt-vault} NOTCH=$(cat $O/notch.json) STOP GL PAIR
echo "§GPU_BEFORE $(nvidia-smi --query-gpu=memory.used,utilization.gpu --format=csv,noheader)"; rm -rf $O/take/$n; mkdir -p $O/take/$n $O/logs
$B/calm.sh systemd-run --user --scope -q -p MemoryMax=14G -p MemorySwapMax=0 timeout 2400 flock /tmp/claude-1000/gpu.lock flock /tmp/claude-1000/browser.lock env -u DBUS_SESSION_BUS_ADDRESS node $H/take.js $O/take/$n > $O/logs/take_$n.log 2>&1
grep -h '§TAKE_VERDICT\|§TAKE_RESULT\|§TAKE_PATHS\|§TAKE_PAIR' $O/logs/take_$n.log | cut -c1-300
