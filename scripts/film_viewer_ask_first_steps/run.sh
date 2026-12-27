#!/bin/bash
# ⚠ DO NOT REMOVE — film "Viewer Ask, first steps": one browser job, on Xvfb with the DBus session unset, under the GPU and browser locks, memory capped. usage: bash run.sh <script.js> <outdir> <log>   READ THE LOG.
H=$(cd "$(dirname "$0")" && pwd); export PUPPETEER_EXECUTABLE_PATH=${PUPPETEER_EXECUTABLE_PATH:-$HOME/.cache/ms-playwright/chromium-1217/chrome-linux64/chrome}
mkdir -p "$2" "$(dirname "$3")" /tmp/claude-1000; echo "§GPU_BEFORE $(nvidia-smi --query-gpu=memory.used --format=csv,noheader) ram_avail=$(free -g | awk '/Mem:/{print $7}')G" > "$3"
flock /tmp/claude-1000/gpu.lock flock /tmp/claude-1000/browser.lock systemd-run --user --scope -q -p MemoryMax=8G -p MemorySwapMax=0 timeout 900 env -u DBUS_SESSION_BUS_ADDRESS GTK_USE_PORTAL=0 xvfb-run -a -s "-screen 0 1600x700x24" nice -n 10 node "$H/$1" "$2" >> "$3" 2>&1
