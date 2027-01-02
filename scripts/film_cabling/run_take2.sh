#!/bin/bash
# ⚠ DO NOT REMOVE — film "Data Centre cabling, part 2: the ERP": the take. No graphics card (software GL, 3D draw calls off). One browser, through the shared door.
# usage: bash run_take2.sh <dry|take>      Read $FILM_DIR/logs/<mode>_e.log to its last line; the exit code is not evidence.
H=$(cd "$(dirname "$0")" && pwd); export FILM_DIR=${FILM_DIR:-$HOME/.cache/jasad_2027d/film_cabling} NODE_PATH=$HOME/bim-ootb/tests/node_modules
mkdir -p "$FILM_DIR/logs"; MODE=$1; L=$FILM_DIR/logs/${MODE}_e.log
[ -e "$L" ] && mv "$L" "$L.$(date +%H%M%S)"
DOOR=${DOOR:-$HOME/.cache/jasad_2027c/one.sh}
$DOOR timeout 2700 env -u DBUS_SESSION_BUS_ADDRESS GTK_USE_PORTAL=0 node $H/take2.js $MODE > $L 2>&1
grep -h '§TAKE_VERDICT\|§TAKE_RESULT\|§TAKE_PUSH\|§TAKE_SET' $L | cut -c1-330
