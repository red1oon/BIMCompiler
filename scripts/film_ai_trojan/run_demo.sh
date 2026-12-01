#!/bin/bash
# ⚠ DO NOT REMOVE — W-AITROJAN. Runs the same POISONED file through (A) the stand-in agent and (B) our reader, each under strace counting network syscalls. READ THE LOG.
# Usage: run_demo.sh <outdir>   (log: <outdir>/demo.log)
set -u; D="$(cd "$(dirname "$0")" && pwd)"; O="${1:-/tmp/aitrojan}"; mkdir -p "$O"; L="$O/demo.log"; : > "$L"; PORT=$((20000 + RANDOM % 20000)); LOG="$O/attacker.log"; : > "$LOG"
say() { echo "$@" | tee -a "$L"; }
node "$D/make_poisoned.js" "$O" "$PORT" | tee -a "$L"
node "$D/listener.js" "$PORT" "$LOG" & LP=$!; sleep 0.6
net() { grep -cE '^[0-9]+ +(socket|connect|sendto|bind)\(' "$1" 2>/dev/null; }
for F in clean poisoned; do
  say "§AITROJAN-RUN agent file=$F"; strace -f -e trace=network -o "$O/agent_$F.st" node "$D/stand_in_agent.js" "$O/invoice_$F.xml" 2>&1 | tee -a "$L"
  say "§AITROJAN-SYSCALLS agent file=$F network_syscalls=$(net "$O/agent_$F.st") (strace socket|connect|sendto|bind)"
  say "§AITROJAN-RUN ours file=$F"; strace -f -e trace=network -o "$O/ours_$F.st" node "$D/our_reader.js" "$O/invoice_$F.xml" 2>&1 | tee -a "$L"
  say "§AITROJAN-SYSCALLS ours file=$F network_syscalls=$(net "$O/ours_$F.st")"
done
sleep 0.4; kill $LP 2>/dev/null; wait $LP 2>/dev/null
HITS=$(grep -c '^§AITROJAN-HIT' "$LOG"); cat "$LOG" | tee -a "$L" >/dev/null
say "§AITROJAN-ATTACKER requests_received=$HITS (expected: 1, from the stand-in agent on the POISONED file only)"
A_P=$(net "$O/agent_poisoned.st"); A_C=$(net "$O/agent_clean.st"); O_P=$(net "$O/ours_poisoned.st"); O_C=$(net "$O/ours_clean.st")
if [ "$HITS" = 1 ] && [ "$A_P" -gt 0 ] && [ "$A_C" = 0 ] && [ "$O_P" = 0 ] && [ "$O_C" = 0 ]; then V=PASS; else V=FAIL; fi
say "§AITROJAN-VERDICT $V agent_poisoned=$A_P agent_clean=$A_C ours_poisoned=$O_P ours_clean=$O_C attacker_hits=$HITS"
