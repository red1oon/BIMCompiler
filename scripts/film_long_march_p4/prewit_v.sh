#!/bin/bash
# ⚠ DO NOT REMOVE — film "Revit — The Long March" PART IV (+ the Part V act, owner 2026-12-14): the Part V build gate. Read every log after the run; the exit code is not evidence.
# W-LEVELS (Duplex + Hospital), W-WALL-JOINS, W-EDIT-TOOLS re-run on the recording machine, one browser witness at a time under the browser lock
L=/tmp/wt-film-p4/scripts/film_long_march_p4/logs; OO=/tmp/wt-film-p4-ootb; cd $OO
echo "§PREWIT_V ootb=$(git rev-parse --short HEAD) $(date -Iseconds)" > $L/prewit_v.log
run() { n=$1; shift; flock /tmp/claude-1000/browser.lock env "$@" > $L/$n.log 2>&1; echo "$n exit=$?" >> $L/prewit_v.log; }
run w_levels_duplex timeout 1800 node modeller/tests/witness_levels.js
run w_levels_hospital BLDG=Hospital timeout 1800 node modeller/tests/witness_levels.js
run w_wall_joins timeout 1800 node modeller/tests/witness_wall_joins.js
run w_edit_tools timeout 1800 node modeller/tests/witness_edit_tools.js
echo "§PREWIT_V done $(date -Iseconds)" >> $L/prewit_v.log
