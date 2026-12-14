#!/bin/bash
# ⚠ DO NOT REMOVE — film "Revit — The Long March" PART V "Blitzkrieg": the build gate (the yellow ladder + family-as-BOM witnesses, bim-ootb #3998–#4004),
# re-run on the recording machine before the takes; browser witnesses one at a time under the browser lock. Read every log; the exit code is not evidence.
L=$(cd "$(dirname "$0")" && pwd)/logs; OO=${OO:-/tmp/wt-film-p5-ootb}; cd $OO
FFOLD=/tmp/claude-1000/ff_old_34c041963.js; git show 34c041963:modeller/family_flex.js > $FFOLD   # main's family_flex.js before #4001 (the B2 byte-for-byte reference)
echo "§PREWIT ootb=$(git rev-parse --short HEAD) $(date -Iseconds) FF_OLD=34c041963" > $L/prewit.log
run() { n=$1; lock=$2; shift 2; if [ "$lock" = b ]; then flock /tmp/claude-1000/browser.lock env "$@" > $L/$n.log 2>&1; else env "$@" > $L/$n.log 2>&1; fi; echo "$n exit=$?" >> $L/prewit.log; }
run w_family_bom n FF_OLD=$FFOLD timeout 1200 node modeller/tests/witness_family_bom.js
run w_bom_one_engine n timeout 600 node modeller/tests/witness_bom_one_engine.js
run w_family_yellow_node n timeout 1200 node modeller/tests/witness_family_yellow.js
run w_family_yellow_page b timeout 1500 node modeller/tests/witness_family_yellow_page.js
run w_family_bom_replay b DIR=$HOME/.cache/author_feas/designer/yellow/replay PHASE=replay timeout 2400 node modeller/tests/witness_family_bom_replay.js
run w_dxf_add_bay b SHED_MARKED_DIR=$HOME/Videos/_recipes_kept/dxf2bim_film_work/why/cli/marked NODE_PATH=$HOME/bim-compiler/node_modules timeout 2400 node modeller/tests/witness_dxf_add_bay.js
run w_insert_no_box b timeout 1500 node modeller/tests/witness_insert_no_box.js
run w_room_save b timeout 1500 node modeller/tests/witness_room_save.js
run w_ledger_clear b timeout 1500 node modeller/tests/witness_ledger_clear.js
run w_scale_drawn_key b timeout 1500 node modeller/tests/witness_scale_drawn_key.js
echo "§PREWIT done $(date -Iseconds)" >> $L/prewit.log
