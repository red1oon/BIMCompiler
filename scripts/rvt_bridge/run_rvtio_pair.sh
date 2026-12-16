#!/usr/bin/env bash
# ⚠ DO NOT REMOVE — scope: §RVT-READER-COMPARE (prompts/RVT_LANE.md item 7a). Read the log after every run.
# The RvtIO twin of run_pair.sh: RvtIO (pinned, through rvtio_nonet.sh) writes its IFC of one .rvt, then the SAME witness
# (w_rvt_bridge.py) judges it against Revit's own IFC export, so the two readers are scored by one ruler.
# usage: run_rvtio_pair.sh MODEL.rvt ORACLE.ifc OUTDIR [TAG]
# Private inputs: OUTDIR must be outside every git repo (default ~/.cache/rvt_bridge/runs/rvtio_set1).
set -u
RVT=$1; ORACLE=$2; OUT=${3:-$HOME/.cache/rvt_bridge/runs/rvtio_set1}; TAG=${4:-pair}
HERE=$(cd "$(dirname "$0")" && pwd)
mkdir -p "$OUT"
case "$(cd "$OUT" && git rev-parse --show-toplevel 2>/dev/null)" in ?*) echo "§RVT_BRIDGE_REFUSE OUTDIR is inside a git repo"; exit 3;; esac
log="$OUT/$TAG.log"
{
  echo "§RVT_BRIDGE_READER bin=RvtIO pin=${RVTIO_PIN:-14db78c} profile=current"
  t0=$(date +%s.%N)
  RVTIO_NONET_LOG="$OUT/$TAG.strace" /usr/bin/time -v "$HERE/rvtio_nonet.sh" "$RVT" --ifc "$OUT/$TAG.reader.ifc" \
      --report "$OUT/$TAG.report.json" > "$OUT/$TAG.rvtio.txt" 2>&1; rc=$?
  t1=$(date +%s.%N)
  grep -E '^§RVTIO_(PIN|NONET)' "$OUT/$TAG.rvtio.txt"
  echo "§RVT_BRIDGE_STEP rvtio-ifc exit=$rc secs=$(echo "$t1 - $t0" | bc) peak_kb=$(grep -o 'Maximum resident set size (kbytes): [0-9]*' "$OUT/$TAG.rvtio.txt" | grep -o '[0-9]*$') ifc_bytes=$(stat -c %s "$OUT/$TAG.reader.ifc" 2>/dev/null || echo 0)"
  grep -q '^§RVTIO_NONET .*verdict=PASS' "$OUT/$TAG.rvtio.txt" || { echo "§RVT_BRIDGE_VERDICT $TAG not judged: the no-network wrapper did not PASS (rc=$rc)"; exit 0; }
  python3 "$HERE/w_rvt_bridge.py" "$ORACLE" "$OUT/$TAG.reader.ifc" --json "$OUT/$TAG.json"
  echo "§RVT_BRIDGE_STEP witness exit=$?"
} > "$log" 2>&1
echo "log: $log"
