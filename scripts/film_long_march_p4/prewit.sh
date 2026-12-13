#!/bin/bash
# ⚠ DO NOT REMOVE — film "Revit — The Long March" PART IV: the build gate. Read every log after the run; the exit code is not evidence.
# pre-take witness re-runs (Part IV build gate), one browser witness at a time under the browser lock; logs kept in the film's logs dir
L=/tmp/wt-film-p4/scripts/film_long_march_p4/logs; OO=/tmp/wt-film-p4-ootb; cd $OO
echo "§PREWIT ootb=$(git rev-parse --short HEAD) $(date -Iseconds)" > $L/prewit.log
run() { n=$1; shift; flock /tmp/claude-1000/browser.lock env "$@" > $L/$n.log 2>&1; echo "$n exit=$?" >> $L/prewit.log; }
run w_designer_chain_p4_clinic PART=4 timeout 2400 node modeller/tests/witness_designer_chain.js
run w_family_count_node timeout 900 node modeller/tests/witness_family_count.js
run w_family_count_page timeout 1800 node modeller/tests/witness_family_count_page.js
run w_section_cut timeout 1500 node modeller/tests/witness_section_cut.js
run w_room_area timeout 1500 node modeller/tests/witness_room_area.js
run w_wall_copy timeout 1500 node modeller/tests/witness_wall_copy.js
run w_schedule_edit timeout 1500 node modeller/tests/witness_schedule_edit.js
echo "§PREWIT done $(date -Iseconds)" >> $L/prewit.log
