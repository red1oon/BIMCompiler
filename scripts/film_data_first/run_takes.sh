#!/bin/bash
# ⚠ DO NOT REMOVE — film "Data First BIM Concept" (bim-compiler prompts/FILM_DATA_FIRST_BIM.md STORYBOARD v1): the takes, each ALONE under the shared browser lock
# (`flock -o /tmp/rvt_browser.lock`), headless Chrome under Xvfb with no DBus session; nvidia-smi logged first (> 3 GB used = skip, the owner's tab must not be starved).
# The private files are opened through neutral-named HARD LINKS made here (privacy by construction): FILES=~/.cache/film_data_first/files/{Project model,Large project model}.rvt.
# The committed excerpt (logs/take_*.excerpt.log) is cut from these by the builder (counts, timings, verdict lines; hashes / areas / dialog text masked).
# usage: SMALL=<64 MB .rvt> BIG=<1.1 GB .rvt> bash run_takes.sh [A B]   Read logs/take_<k>.log after every run; the exit code is not evidence.
HERE=$(cd "$(dirname "$0")" && pwd); L=~/.cache/film_data_first/logs_private;   # full take logs carry file hashes + room areas of the private model: kept OUT of git (an excerpt of counts / timings is committed in logs/)
 W=~/.cache/film_data_first/work; FD=~/.cache/film_data_first/files; OO=${OO:-/tmp/wt-film-datafirst}; mkdir -p $L $W $FD
[ -n "$SMALL" ] && ln -f "$SMALL" "$FD/Project model.rvt"; [ -n "$BIG" ] && ln -f "$BIG" "$FD/Large project model.rvt"
VAULT=${VAULT:-$HOME/.cache/rvt_bridge/vault-target/release/rvt-vault}; mkdir -p $W/inst_b && cp -f "$VAULT" $W/inst_b/rvt-vault
for k in ${@:-A B}; do
  flock -o /tmp/rvt_browser.lock true
  used=$(nvidia-smi --query-gpu=memory.used --format=csv,noheader,nounits); echo "§GPU_PRE take=$k used_mib=$used" | tee -a $L/takes_run.log
  [ "$used" -gt 3000 ] && { echo "§TAKE_SKIP $k gpu busy" | tee -a $L/takes_run.log; continue; }
  case $k in
    A) rm -rf $W/takeA; FILE="$FD/Project model.rvt" OO=$OO timeout 2400 xvfb-run -a env -u DBUS_SESSION_BUS_ADDRESS flock -o /tmp/rvt_browser.lock node $HERE/take_a.js $W/takeA > $L/take_A.log 2>&1 ;;
    B) rm -rf $W/takeB; FILE="$FD/Large project model.rvt" VAULT_DIR=$W/inst_b OO=$OO timeout 3000 xvfb-run -a env -u DBUS_SESSION_BUS_ADDRESS flock -o /tmp/rvt_browser.lock node $HERE/take_b.js $W/takeB > $L/take_B.log 2>&1
       for p in $(pgrep -x rvt-vault); do [ "$(readlink /proc/$p/exe)" = "$W/inst_b/rvt-vault" ] && kill $p && echo "§TAKE_B_CLEANUP stopped the take's own instrument pid=$p" | tee -a $L/takes_run.log; done ;;   # only the instrument THIS take started (its exe path), never another's
  esac
  echo "§TAKES $k exit=$? $(grep -o '§TAKE_'$k'_RESULT.\{0,200\}' $L/take_$k.log | head -1)" | sed "s#$HOME#~#g" | tee -a $L/takes_run.log
done
