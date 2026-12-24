#!/bin/bash
# ⚠ DO NOT REMOVE — JASAD tutorial 09 / 10: one heavy job (a take, a build) under the lane's shared lock, lowest priority, four cores. usage: bash run.sh <log name> <command ...>     READ the log it names.
W=${WORK:-$HOME/.cache/film_jasad_tutorial_2}; mkdir -p $W/logs $W/cf; export CODE_FACTS_DICT=$W/code_facts.db CODE_FACTS_CACHE=$W/cf OMP_NUM_THREADS=4; L=$W/logs/$1.log; shift; cd "$(dirname "$0")"
flock -w 14400 ~/.cache/jasad_heavy.lock nice -n 19 ionice -c3 taskset -c 8-11 "$@" < /dev/null > "$L" 2>&1; echo "exit=$? $L"; tail -3 "$L"
