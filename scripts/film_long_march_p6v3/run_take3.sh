#!/bin/bash
# ⚠ DO NOT REMOVE — film "Revit — The Long March" PART VI v3 SPLICE: take V3 (beat 3 only), ALONE under the GPU lock + the browser lock; nvidia-smi before and after (a live
# bake of the owner's would be seen: do not start if it holds significant VRAM). Headless Chrome (EGL) inside Xvfb with the DBus session unset — never a window on the owner's display.
# usage: OO=<bim-ootb origin/main worktree> bash run_take3.sh   Read logs/take_V3.log after every run; the exit code is not evidence.
HERE=$(cd "$(dirname "$0")" && pwd); L=$HERE/logs; W=~/.cache/film_long_march/work_p6v3; OO=${OO:?OO = a bim-ootb worktree}
export NODE_PATH=$HOME/bim-compiler/node_modules
nvidia-smi --query-gpu=memory.used --format=csv,noheader > $L/gpu_mem_pre_V3.log; nvidia-smi --query-compute-apps=pid,process_name,used_memory --format=csv,noheader >> $L/gpu_mem_pre_V3.log
echo "§TAKE_V3_OOTB $(git -C $OO log --oneline -1)" > $L/take_V3.log
rm -rf $W/takeV3; mkdir -p $W
OO=$OO flock /tmp/claude-1000/gpu.lock flock /tmp/claude-1000/browser.lock env -u DBUS_SESSION_BUS_ADDRESS xvfb-run -a timeout 2400 node $HERE/take_viewer.js $W/takeV3 >> $L/take_V3.log 2>&1; echo "exit=$?" >> $L/take_V3.log
[ -f $W/takeV3/take_V.json ] && mv $W/takeV3/take_V.json $W/takeV3/take_V3.json
nvidia-smi --query-gpu=memory.used --format=csv,noheader > $L/gpu_mem_post_V3.log
echo "§TAKES V3 $(grep -o '§TAKE_V_VERDICT NEWPAIR3=[A-Z]*' $L/take_V3.log) $(grep -o '§TAKE_V_RESULT.*' $L/take_V3.log)" | tee -a $L/takes_run.log
