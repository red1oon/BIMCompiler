#!/bin/bash
# ⚠ DO NOT REMOVE — film "Author On The Fly": rehearse the takes in software drawing (no graphics card), one after another through the machine's one door (calm.sh). usage: bash rehearse.sh [frame roof chair hospital]   Read logs in ~/.cache/film_author_on_the_fly/logs
H=$(cd "$(dirname "$0")" && pwd); O=~/.cache/film_author_on_the_fly
for k in ${@:-roof frame chair hospital}; do rm -rf $O/reh/$k; ~/.cache/rvt_bridge/calm.sh systemd-run --user --scope -q -p MemoryMax=8G -p MemorySwapMax=0 nice -n 15 timeout 500 env GL=sw OO=${OO:-/tmp/wt-mod-hospital} node $H/takes_new.js $k $O/reh/$k > $O/logs/reh_$k.log 2>&1; grep -h "§TAKE_VERDICT\|§TAKE_RESULT" $O/logs/reh_$k.log | cut -c1-330; done
