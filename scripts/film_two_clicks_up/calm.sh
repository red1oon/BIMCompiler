#!/bin/bash
# waits (up to 110 minutes) until no code-facts run / witness is running; exit 1 = still busy, and the caller must not start
for i in $(seq 1 1320); do P=$(pgrep -f 'code-facts\.js run|witness_[^ ]*\.js'); [ -z "$P" ] && { sleep 4; P=$(pgrep -f 'code-facts\.js run|witness_[^ ]*\.js'); }; [ -z "$P" ] && { echo "§CALM after ${i} checks load=$(cut -d' ' -f1 /proc/loadavg)"; exit 0; }; sleep 5; done; echo "§CALM_NOT still running: $P"; exit 1
