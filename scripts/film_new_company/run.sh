#!/bin/bash
# ⚠ DO NOT REMOVE — film "A new company in the ERP": one browser job on Xvfb with the DBus session unset, memory capped. No graphics card is used (the take runs --disable-gpu).
# The machine's shared browser lock is taken when free within 30 s; if another holder keeps it, this light job runs beside it and says so (§LOCK). usage: bash run.sh <script.js> <outdir> <log>   READ THE LOG.
H=$(cd "$(dirname "$0")" && pwd); mkdir -p "$2" "$(dirname "$3")" /tmp/claude-1000
echo "§GPU_BEFORE $(nvidia-smi --query-gpu=memory.used --format=csv,noheader) ram_avail=$(free -g | awk '/Mem:/{print $7}')G mem_pressure='$(head -1 /proc/pressure/memory)'" > "$3"
JOB=(systemd-run --user --scope -q -p MemoryMax=8G -p MemorySwapMax=0 timeout 900 env -u DBUS_SESSION_BUS_ADDRESS GTK_USE_PORTAL=0 xvfb-run -a -s "-screen 0 1600x700x24" nice -n 10 node "$H/$1" "$2")
exec 9>/tmp/claude-1000/browser.lock
if flock -w 30 9; then echo "§LOCK browser.lock held" >> "$3"; else echo "§LOCK browser.lock busy for 30 s (held by another process): run without it" >> "$3"; fi
"${JOB[@]}" >> "$3" 2>&1 9>&-
