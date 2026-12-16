#!/bin/bash
# ⚠ DO NOT REMOVE — film "Revit — The Long March" PART VIII "Redemption": the takes (STORYBOARD v1), each ALONE under the shared browser lock (`flock -o /tmp/rvt_browser.lock`,
# another builder runs browser witnesses), headless Chrome under Xvfb with no DBus session; nvidia-smi logged before each take (the owner's own tab must not be starved:
# > 3 GB used = wait). A first (it fetches the instrument the others use). usage: JEBEL=<Revit Models folder> bash run_takes.sh [A B C D E]   Read logs/take_<k>.log after every run.
HERE=$(cd "$(dirname "$0")" && pwd); L=$HERE/logs; W=~/.cache/film_long_march/work_p8; OO=${OO:-/tmp/wt-film-p8}; mkdir -p $L $W
VAULT=$(ls -d $W/takeA/install/rvt-vault-*-linux-x64 2>/dev/null | head -1)/rvt-vault
for k in ${@:-A B C D E}; do
  # v1b: a second invocation must not delete a take that is still recording (v1's take A frames were wiped by a queued re-run): wait for the lock before rm -rf
  [ "$k" != C ] && flock -o /tmp/rvt_browser.lock true
  used=$(nvidia-smi --query-gpu=memory.used --format=csv,noheader,nounits); echo "§GPU_PRE take=$k used_mib=$used" | tee -a $L/takes_run.log
  [ "$used" -gt 3000 ] && { echo "§TAKE_SKIP $k gpu busy" | tee -a $L/takes_run.log; continue; }
  case $k in
    A) rm -rf $W/takeA; JEBEL_A="$JEBEL/1. Architecture/PJAM - A.rvt" OO=$OO timeout 2400 xvfb-run -a env -u DBUS_SESSION_BUS_ADDRESS flock -o /tmp/rvt_browser.lock node $HERE/take_a.js $W/takeA > $L/take_A.log 2>&1 ;;
    B) rm -rf $W/takeB; VAULT=$VAULT OO=$OO timeout 1800 xvfb-run -a env -u DBUS_SESSION_BUS_ADDRESS flock -o /tmp/rvt_browser.lock node $HERE/take_b.js $W/takeB > $L/take_B.log 2>&1 ;;
    C) mkdir -p $W/takeC; rm -f $L/take_C.log; JEBEL="$JEBEL" VAULT=$VAULT timeout 1800 python3 $HERE/take_c.py $W/takeC/term.json $L/take_C.log >> $L/take_C.log 2>&1 ;;
    E) rm -rf $W/takeE; EDB=$W/takeD/edited_viewer.db OO=$OO timeout 1200 xvfb-run -a env -u DBUS_SESSION_BUS_ADDRESS flock -o /tmp/rvt_browser.lock node $HERE/take_e.js $W/takeE > $L/take_E.log 2>&1 ;;
    D) rm -rf $W/takeD; EDITED=$W/takeB/dl/2024_Core_Interior.edited.rvt OO=$OO timeout 2400 xvfb-run -a env -u DBUS_SESSION_BUS_ADDRESS flock -o /tmp/rvt_browser.lock node $HERE/take_d.js $W/takeD > $L/take_D.log 2>&1 ;;
  esac
  echo "§TAKES $k exit=$? $(grep -o '§TAKE_'$k'_RESULT.\{0,200\}' $L/take_$k.log | head -1)" | sed "s#$HOME#~#g" | tee -a $L/takes_run.log
done
