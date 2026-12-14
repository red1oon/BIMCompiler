#!/usr/bin/env bash
# ⚠ DO NOT REMOVE — scope: W-RVT-BRIDGE (prompts/MODELLER_MASTER.md §RVT-BRIDGE). Read the log after every run.
# Runs the pinned clean-room reader on one .rvt under strace (every network and file-open syscall recorded), then the
# witness against Revit's own IFC export of the same model. (bwrap/unshare are refused here: AppArmor restricts
# unprivileged user namespaces, so isolation is replaced by evidence: §RVT_BRIDGE_NONET counts network syscalls
# and §RVT_BRIDGE_WRITES lists every path opened for writing; both must show nothing outside OUTDIR.)
# usage: run_pair.sh MODEL.rvt ORACLE.ifc OUTDIR [TAG]
# Private inputs: OUTDIR must be outside every git repo (default ~/.cache/rvt_bridge/runs/<tag>).
set -u
RVT=$1; ORACLE=$2; OUT=$3; TAG=${4:-pair}
BIN=${RVT_BIN:-$HOME/.cache/rvt_bridge/src/rvt-rs/target/release}
HERE=$(cd "$(dirname "$0")" && pwd)
mkdir -p "$OUT"
case "$(cd "$OUT" && git rev-parse --show-toplevel 2>/dev/null)" in ?*) echo "§RVT_BRIDGE_REFUSE OUTDIR is inside a git repo"; exit 3;; esac
SB=(strace -f -qq -o "$OUT/$TAG.strace" -e trace=network,openat,creat,rename,renameat,unlink,unlinkat)
log="$OUT/$TAG.log"
{
  echo "§RVT_BRIDGE_READER bin=$BIN version=$("$BIN/rvt-info" --version 2>&1 | head -1)"
  t0=$(date +%s.%N)
  "$BIN/rvt-info" "$RVT" > "$OUT/$TAG.info.txt" 2>&1; echo "§RVT_BRIDGE_STEP rvt-info exit=$?"
  /usr/bin/time -v "${SB[@]}" "$BIN/rvt-ifc" "$RVT" -o "$OUT/$TAG.reader.ifc" --diagnostics "$OUT/$TAG.diag.json" \
      > "$OUT/$TAG.rvt-ifc.txt" 2>&1; rc=$?
  t1=$(date +%s.%N)
  echo "§RVT_BRIDGE_STEP rvt-ifc exit=$rc secs=$(echo "$t1 - $t0" | bc) peak_kb=$(grep -o 'Maximum resident set size (kbytes): [0-9]*' "$OUT/$TAG.rvt-ifc.txt" | grep -o '[0-9]*$') ifc_bytes=$(stat -c %s "$OUT/$TAG.reader.ifc" 2>/dev/null || echo 0)"
  net=$(grep -cE '^[0-9]+ +(socket|connect|sendto|sendmsg|bind|listen)\(' "$OUT/$TAG.strace")
  wr=$(grep -E 'O_WRONLY|O_RDWR|O_CREAT|creat\(|rename|unlink' "$OUT/$TAG.strace" | grep -v ' = -1 ' | grep -oE '"[^"]+"' | sort -u | grep -v "^\"$OUT" | grep -vE '^"/dev/(null|tty)"$' )
  echo "§RVT_BRIDGE_NONET rvt-ifc network_syscalls=$net"
  echo "§RVT_BRIDGE_WRITES outside_outdir=$(printf '%s' "$wr" | grep -c .) ${wr:+[$(echo $wr | tr '\n' ' ')]}"
  [ $rc -eq 0 ] || { echo "§RVT_BRIDGE_VERDICT $TAG reader failed → NO-GO for the whole file"; exit 0; }
  python3 "$HERE/w_rvt_bridge.py" "$ORACLE" "$OUT/$TAG.reader.ifc" --json "$OUT/$TAG.json"
  echo "§RVT_BRIDGE_STEP witness exit=$?"
} > "$log" 2>&1
echo "log: $log"
