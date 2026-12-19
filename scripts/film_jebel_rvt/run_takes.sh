#!/bin/bash
# ⚠ DO NOT REMOVE — film "Revit Reusability CH 0": the takes, each ALONE on a private Xvfb screen (:77), headed Chrome, SOFTWARE GL only (no GPU, no bake), no DBus session (a headed browser otherwise pops dialogs on the owner's
# real screen). stage.sh first (neutral hard links). Read logs/take_*.log after every run; the exit code is not evidence.
# usage: OO=<bim-ootb worktree> bash run_takes.sh [C1 C2]
HERE=$(cd "$(dirname "$0")" && pwd); W=~/.cache/film_jebel_rvt/work; L=~/.cache/film_jebel_rvt/logs_private; OO=${OO:-/tmp/wt-jebel-film-ootb}; mkdir -p $W $L
bash $HERE/stage.sh | tee -a $L/takes_run.log
for k in ${@:-C1 C2}; do
  rm -rf $W/take$k; mkdir -p $W/take$k
  # the GTK file dialog lists the process's working folder as a shortcut: run from the neutral staging folder of the take
  D=/tmp/RevitFiles; [ $k = C2 ] && D=/tmp/RevitFiles2
  (cd $D && OO=$OO timeout 5400 env -u DBUS_SESSION_BUS_ADDRESS node $HERE/take_$(echo $k | tr A-Z a-z).js $W/take$k > $L/take_$k.log 2>&1)
  echo "§TAKES $k exit=$? $(grep -o '§TAKE_'$k'_RESULT.\{0,200\}' $L/take_$k.log | head -1)" | sed "s#$HOME#~#g" | tee -a $L/takes_run.log
done
