#!/bin/bash
# ⚠ DO NOT REMOVE — film "Revit — The Long March" PART V "Blitzkrieg": the recording takes, each ALONE under the GPU lock + the browser lock (nvidia-smi logged before and after,
# so a live bake of the owner's would be seen). usage: bash run_takes.sh [S C D]   Read logs/take_<k>.log after every run; the exit code is not evidence.
HERE=$(cd "$(dirname "$0")" && pwd); L=$HERE/logs; W=~/.cache/film_long_march/work_p5; OO=${OO:-/tmp/wt-film-p5-ootb}
for k in ${@:-S C D}; do case $k in S) n=shed;; C) n=clinic;; D) n=duplex;; esac
  nvidia-smi --query-gpu=memory.used --format=csv,noheader > $L/gpu_mem_pre_$k.log; nvidia-smi --query-compute-apps=pid,process_name,used_memory --format=csv,noheader >> $L/gpu_mem_pre_$k.log
  rm -rf $W/take$k; SHED_MARKED_DIR=${SHED_MARKED_DIR:-$HOME/Videos/_recipes_kept/dxf2bim_film_work/why/cli/marked} OO=$OO flock /tmp/claude-1000/gpu.lock flock /tmp/claude-1000/browser.lock timeout 2400 node $HERE/take_$n.js $W/take$k > $L/take_$k.log 2>&1; echo "exit=$?" >> $L/take_$k.log
  nvidia-smi --query-gpu=memory.used --format=csv,noheader > $L/gpu_mem_post_$k.log
  echo "§TAKES $k $(grep -o '§TAKE_'$k'_RESULT.*' $L/take_$k.log)" | tee -a $L/takes_run.log
done
