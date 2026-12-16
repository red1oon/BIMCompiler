#!/usr/bin/env bash
# ⚠ DO NOT REMOVE — W-RVTIO-NONET (prompts/RVT_LANE.md §RVTIO-NONET). Read the log after every run.
# Issue it exposes: can the no-network wrapper say WRONG? It must FAIL a run that opens the .NET diagnostics socket,
# PASS the same run with diagnostics off, and REFUSE an unpinned RvtIO. Any other outcome = RED. PUBLIC file only.
# usage: w_rvtio_nonet.sh [public.rvt] [outdir]
set -u
HERE=$(cd "$(dirname "$0")" && pwd)
RVT=${1:-$HOME/.cache/rvt_bridge/public/magnetar/2024_Core_Interior.rvt}
OUT=${2:-$HOME/.cache/rvt_bridge/runs/nonet}; mkdir -p "$OUT"
log=$OUT/w_rvtio_nonet.log; ok=0; bad=0
check() { # name expected-verdict expected-exit-class cmd...
  local name=$1 want=$2; shift 2
  local line rc
  line=$("$@" 2>&1 >/dev/null | grep '^§RVTIO_NONET\|verdict=REFUSED' | tail -1); rc=$?
  local got; got=$(grep -o 'verdict=[A-Z]*' <<<"$line" | cut -d= -f2)
  echo "$line"
  if [ "$got" = "$want" ]; then echo "§W_RVTIO_NONET case=$name want=$want got=$got OK"; ok=$((ok+1))
  else echo "§W_RVTIO_NONET case=$name want=$want got=${got:-none} RED"; bad=$((bad+1)); fi
}
{
  echo "§W_RVTIO_NONET file=$(basename "$RVT") sha256=$(sha256sum "$RVT" | cut -c1-16)"
  check diag_on  FAIL    env RVTIO_NONET_KEEP_DIAG=1 RVTIO_NONET_LOG="$OUT/diag_on.strace"  "$HERE/rvtio_nonet.sh" info "$RVT" --format json
  check diag_off PASS    env RVTIO_NONET_LOG="$OUT/diag_off.strace" "$HERE/rvtio_nonet.sh" info "$RVT" --format json
  check bad_pin  REFUSED env RVTIO_PIN=0000000 RVTIO_NONET_LOG="$OUT/bad_pin.strace" "$HERE/rvtio_nonet.sh" info "$RVT"
  check full_read PASS   env RVTIO_NONET_LOG="$OUT/full_read.strace" "$HERE/rvtio_nonet.sh" "$RVT" "$OUT/full_read.json"
  [ $bad -eq 0 ] && [ $ok -eq 4 ] && v=GREEN || v=RED
  echo "§W_RVTIO_NONET_VERDICT ok=$ok red=$bad of=4 verdict=$v"
} > "$log" 2>&1
echo "log: $log"
