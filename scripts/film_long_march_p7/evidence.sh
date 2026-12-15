#!/bin/bash
# ⚠ DO NOT REMOVE — film "Revit — The Long March" PART VII "Inside Man" v1: copies the recorded measurements the narration rests on into logs/evidence/, as COUNT LINES ONLY
# (grep of the § lines; the source logs carry private file names and stay in ~/.cache/rvt_bridge). Also re-runs the page-codec witness (W-RVT-PAGE-CODEC) on the eight files.
# usage: RVT_DIR=<folder of the eight .rvt> bash evidence.sh [rvt_bridge dir]   READ THE LOGS.
HERE=$(cd "$(dirname "$0")" && pwd); E=$HERE/logs/evidence; R=~/.cache/rvt_bridge/runs; BR=${1:-/tmp/wt-rvt-extra/scripts/rvt_bridge}; mkdir -p $E
grep -h '^§RVT_WASM_PARITY' $R/wasm/wasm_mem.log | sed 's/^/§EVID_WASM /' > $E/wasm_parity.log
grep -h '§RVT_OPEN_CONVERT\|§W_RVT_VAULT_B \|§W_RVT_VAULT_T \|§W_RVT_VAULT verdict' $R/witness_rvt_vault_B.log | sed -E 's/^ +//; s/^/§EVID_VAULT /' | sed -E 's/helper_diag="[^"]*"//' > $E/vault.log
grep -h 'PASS V\|FAIL V\|W_RVT_A0_VERDICT' $R/a0/a0_verify2.log | sed 's/^/§EVID_A0V2 /' > $E/a0_verify_v2.log
SET1=(); while IFS= read -r -d '' f; do SET1+=("$f"); done < <(find "$RVT_DIR" -maxdepth 1 -name '*.rvt' -print0 | sort -z)
python3 $BR/w_rvt_page_codec.py $R/a0/raw/Partitions_313.raw 3 --rvt "${SET1[@]}" > $HERE/logs/page_codec.log 2>&1
python3 $BR/w_rvt_page_codec.py $R/a0/raw/Partitions_313.raw 3 --red >> $HERE/logs/page_codec.log 2>&1
grep -c . $E/*.log $HERE/logs/page_codec.log
grep -E '/home|Downloads|\w\.rvt' $E/*.log $HERE/logs/page_codec.log && echo "§EVID_PRIVATE FAIL" || echo "§EVID_PRIVATE none"
