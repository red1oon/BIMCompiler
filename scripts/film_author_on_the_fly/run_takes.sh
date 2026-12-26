#!/bin/bash
# ⚠ DO NOT REMOVE — film "Author On The Fly": the recording takes on the graphics card, each ALONE under the GPU lock and the browser lock, memory capped. usage: bash run_takes.sh roof frame chair hospital   Read the log of each take; the exit code is not evidence.
export PUPPETEER_EXECUTABLE_PATH=${PUPPETEER_EXECUTABLE_PATH:-$HOME/.cache/ms-playwright/chromium-1217/chrome-linux64/chrome}
H=$(cd "$(dirname "$0")" && pwd); O=~/.cache/film_author_on_the_fly
for k in "$@"; do echo "§GPU_BEFORE $k $(nvidia-smi --query-gpu=memory.used,utilization.gpu --format=csv,noheader)"; rm -rf $O/take/$k; mkdir -p $O/take
  flock /tmp/claude-1000/gpu.lock flock /tmp/claude-1000/browser.lock systemd-run --user --scope -q -p MemoryMax=8G -p MemorySwapMax=0 timeout 400 env OO=${OO:-/tmp/wt-mod-hospital} node $H/${SCRIPT:-takes_new.js} $k $O/take/$k > $O/logs/take_$k.log 2>&1
  grep -h "§TAKE_VERDICT\|§TAKE_RESULT" $O/logs/take_$k.log | cut -c1-330; done
