#!/bin/bash
# ⚠ DO NOT REMOVE — Scope: prompts/FILM_WHAT_GOES_BACK_OUT.md §ROWS + §SCRIPT v2. The ONE log every film number/date is read from (git show / grep, quoted whole).
# figures.py parses it; gen_cues.py + diagrams.py never type a number. Re-run before every build; read logs/sources.log after the run.
# usage: bash sources.sh > logs/sources.log
BC=$HOME/bim-compiler; OOTB=$HOME/bim-ootb
git -C $OOTB fetch -q origin; git -C $BC fetch -q origin; M=origin/main; B=origin/master
echo "§S_DATE $(date +%F)"; echo "§S_OOTB_HEAD $(git -C $OOTB rev-parse --short $M)"; echo "§S_BC_HEAD $(git -C $BC rev-parse --short $B)"
row(){ echo "§S_ROW $1 repo=$(basename $2) commit=$3"; git -C "$2" show -s --format='§S_WHEN %ci%n§S_SUBJ %s' "$3" | sed 's/^/  /'; echo "§S_END $1"; }
row G2 $OOTB 964ad3cc7; row L1 $OOTB e4dfcf738; row L2 $OOTB 4dd641635
ootb(){ git -C $OOTB show $M:$1; }; bc(){ git -C $BC show $B:$1; }
MM=$(bc prompts/MODELLER_MASTER.md)
echo "§S_G1_HEAD $(grep -m1 '§STRATEGY-ASSEMBLE-HANDOFF — the governing' <<<"$MM")"
echo "§S_G1 $(grep -m1 -A1 'Our strategy is to leave' <<<"$MM" | tr '\n' ' ')"
echo "§S_G1B $(grep -m1 -o 'we dispense off with original object making[^"]*' <<<"$MM")"
echo "§S_L1_DOC $(ootb modeller/lib/kernel/index.js | sed -n 2p)"
echo "§S_L2_DOC $(ootb modeller/bonsai_sketch.js | sed -n 2,3p | tr '\n' ' ')"
echo "§S_L3 $(bc prompts/BONSAI_KERNEL_RESEARCH.md | sed -n 8,9p | tr '\n' ' ')"
echo "§S_L4 $(ootb modeller/bonsai_gridmove.js | sed -n 1p)"
FILES=$(git -C $OOTB ls-tree --name-only $M modeller/ | grep '\.js$')
echo "§S_A1 scope=modeller/*.js(top-level) files=$(wc -l <<<"$FILES") lines=$(for f in $FILES; do ootb $f; done | wc -l) wasm_bytes=$(git -C $OOTB cat-file -s $M:modeller/lib/kernel/occt-wasm.wasm)"
echo "§S_M1 $(ootb modeller/bonsai_gridmove.js | grep -m1 -o 'one gridline drag, ~[0-9]* real elements swept into one commit')"
echo "§S_M1_CMD $(ootb modeller/bonsai_gridmove.js | grep -m1 -o 'commits ONE signed GEOM_GRID_MOVE')"
echo "§S_M1_ACT $(ootb viewer/grid_kinematics.js | grep -m1 -o 'allowedAction (.*)')"
echo "§S_M2 $(ootb modeller/sdg_cascade.js | sed -n 2,3p | tr '\n' ' ')"
echo "§S_M2B $(ootb modeller/sdg_cascade.js | grep -m1 -o 'a filling does NOT drag its host (you can slide a door without dragging')"
IFC=$(ootb modeller/bonsai_ifc.js)
echo "§S_E1 $(grep -c 'T.IFCEXTRUDEDAREASOLID' <<<"$IFC") extruded-solid writers · $(grep -m1 -o "op.op_type === 'GEOM_EXTRUDE_POLY'" <<<"$IFC") · $(grep -m1 -o 'IFCOPENINGELEMENT' <<<"$IFC") · $(grep -m1 -o 'IFCRELVOIDSELEMENT' <<<"$IFC")"
echo "§S_E2 $(grep -m1 -o 'One IfcTriangulatedFaceSet from a mesh.s WORLD-space position/index buffers' <<<"$IFC")"
echo "§S_E3 $(bc prompts/FILM_HOW_DOES_AI_THINK.md | grep -m1 -A2 'how the reference IFC→SQLite does it' | tr '\n' ' ' | cut -c1-520)"
echo "§S_E4 $(grep -m1 '^## §EXPORT-SHAPE' <<<"$MM")"
echo "§S_R1 $(bc docs/BIM_Modeller_OOTB.md | grep -m1 -o 'SolidWorks has the FeatureTree. Revit has Regen.[^.]*\.')"
echo "§S_P1 $(bc prompts/FILM_WHAT_GOES_BACK_OUT.md | grep -m1 '^| P1 ' | cut -c1-1400)"
echo "§S_TOP $(grep -m1 -o '§TOP-STUDY (clean-room study of That Open Platform[^)]*)' <<<"$MM")"
