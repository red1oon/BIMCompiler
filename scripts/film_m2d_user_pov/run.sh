#!/bin/sh
# ⚠ DO NOT REMOVE — one capture at a time, lowest priority, only under load 16, at most half the cores (the owner may be at the machine). usage: sh run.sh <script.js> <args>
while [ "$(cut -d. -f1 /proc/loadavg)" -ge 16 ]; do sleep 10; done
echo "§RUN load=$(cut -d' ' -f1 /proc/loadavg) $*"; exec taskset -c 0-9 nice -n 19 ionice -c3 node "$(dirname "$0")/$1" $(shift; echo "$@")
