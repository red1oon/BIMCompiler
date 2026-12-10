#!/bin/bash
# ⚠ DO NOT REMOVE — Scope: prompts/FILM_SHOULDERS_OF_GIANTS.md §SCRIPT v1. The ONE log every film number is read from (figures.py parses it).
# Re-run before every build; read measure.log after the run. usage: bash measure.sh > measure.log
DB=${DB:-$HOME/bim-ootb/buildings/Hospital_extracted.db}; HERE=$(cd "$(dirname "$0")" && pwd); L=$HERE/logs
echo "§M_DATE $(date +%F)"
echo "§M_DB path=$DB bytes=$(stat -c %s "$DB")"
echo "§M_PLACED $(sqlite3 "$DB" 'select count(*) from element_instances') (elements with a placed shape)"
echo "§M_META_ROWS $(sqlite3 "$DB" 'select count(*) from elements_meta') (all rows incl. shapeless)"
echo "§M_SHAPES $(sqlite3 "$DB" 'select count(distinct geometry_hash) from element_instances')"
echo "§M_GEO_BYTES $(sqlite3 "$DB" 'select sum(length(vertices)+length(faces)) from component_geometries')"
echo "§M_IFC bytes=$(stat -c %s "$HOME/Downloads/Hospital 2.0.ifc")"
# the GPU captures (cap_*.js), copied into logs/ — their own § lines, quoted, not recomputed
grep -h '§LOAD_TO_INTERACTIVE\|§C2_WHEEL\|§C2_QUERY_LAG' $L/cap_c2.log
grep -h '§C1_IMPORT\|§C1_OPEN' $L/cap_c1.log
grep -h '§C3_VERDICT' $L/cap_c3.log
grep -h '§C5_RESULTS\|§C5_JUMP' $L/cap_c45.log
# recorded rows quoted from the spec (§LIM): phone boot JS (bim-ootb #3526 §W-PHONE-AXE), heap per million vertices + Civil Works peak (BrowserScaleBenchmark.md)
echo "§M_REC boot_from_mb=9.78 boot_to_mb=4.89 boot_target_mb=3 heap_gb_per_mvert=0.17 civil_peak_gb=3.4-3.8"
echo "§M_PAPER pairs=1653 worst_mm=0.002 (docs/SpatialCompilationPaper.md L50, the paper's own claim)"
