#!/bin/bash
# ⚠ DO NOT REMOVE — film "Revit — The Long March" PART VI "Normandy": the build gate (the work since Part V: coordination, sheets, the closed round trip, the
# palette link-out; v2 adds the everyday tools: mirror, split, offset a copy, floors from separately drawn walls), re-run on the recording machine before the takes; browser witnesses one at a time under the browser lock. Read every log; the exit code is not evidence.
L=$(cd "$(dirname "$0")" && pwd)/logs; OO=${OO:-/tmp/wt-film-p6v2-ootb}; cd $OO
export NODE_PATH=$HOME/bim-compiler/node_modules SQLJS_DIR=$HOME/bim-compiler/node_modules/sql.js BLD_DIR=$HOME/bim-ootb/buildings
echo "§PREWIT ootb=$(git rev-parse --short HEAD) $(date -Iseconds)" > $L/prewit.log
run() { n=$1; lock=$2; shift 2; if [ "$lock" = b ]; then flock /tmp/claude-1000/browser.lock env "$@" > $L/$n.log 2>&1; else env "$@" > $L/$n.log 2>&1; fi; echo "$n exit=$?" >> $L/prewit.log; }
run w_pq_badge n timeout 900 node common/tests/witness_pq_badge.js
run w_roundtrip_closed n timeout 3600 node modeller/tests/witness_roundtrip_closed.js
run w_sheet_grade n timeout 2400 node modeller/tests/witness_sheet_grade.js
run w_bcf_roundtrip b timeout 1500 node viewer/tests/witness_bcf_roundtrip.js
run w_clash_diff b timeout 1800 node viewer/tests/witness_clash_diff.js
run w_ids_app b timeout 1500 node modeller/tests/witness_ids_app.js
run w_e2e_sheet b timeout 1500 node modeller/tests/witness_e2e_sheet.js
run w_e2e_sheet_regen b timeout 1500 node modeller/tests/witness_e2e_sheet_regen.js
run w_palette_linkout b timeout 900 node modeller/tests/witness_palette_linkout.js
run w_bimdoc_iso b timeout 900 node erp/tests/witness_bimdoc_iso.js
run w_mirror b timeout 1500 node modeller/tests/witness_mirror.js
run w_split b timeout 1500 node modeller/tests/witness_split.js
run w_offset_copy b timeout 1500 node modeller/tests/witness_offset_copy.js
run w_pick_joined b timeout 1500 node modeller/tests/witness_pick_joined.js
echo "§PREWIT done $(date -Iseconds)" >> $L/prewit.log
