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
# ── CABLE PULLED: the same programs inside a network namespace with NO usable interface (sudo unshare -n; unprivileged user namespaces are blocked on this host) ──
AIR() { sudo -n unshare -n runuser -u "$(id -un)" -- "$@"; }
say "§AITROJAN-AIRGAP interfaces_inside=$(sudo -n unshare -n sh -c 'tail -n +3 /proc/net/dev | cut -d: -f1 | tr -d " " | tr "\n" ","') (loopback only, down: nothing can leave)"
HITS_BEFORE=$(grep -c '^§AITROJAN-HIT' "$LOG")
AIR node "$D/stand_in_agent.js" "$O/invoice_poisoned.xml" 2>&1 | sed 's/^/AIRGAP-AGENT  /' | tee -a "$L"
AIR_AGENT_FAIL=$(AIR node "$D/stand_in_agent.js" "$O/invoice_poisoned.xml" 2>&1 | grep -c 'fetch failed ENETUNREACH')
for F in clean poisoned; do
  node "$D/our_reader.js" "$O/invoice_$F.xml" > "$O/ours_online_$F.txt" 2>&1; AIR node "$D/our_reader.js" "$O/invoice_$F.xml" > "$O/ours_air_$F.txt" 2>&1
  if cmp -s "$O/ours_online_$F.txt" "$O/ours_air_$F.txt" && grep -q 'ok=true' "$O/ours_air_$F.txt"; then say "§AITROJAN-AIRGAP ours file=$F output_identical_to_online=true ($(cut -c1-120 "$O/ours_air_$F.txt"))"; AIR_SAME=$((${AIR_SAME:-0}+1)); else say "§AITROJAN-AIRGAP ours file=$F output_identical_to_online=FALSE"; fi
done
sleep 0.4; kill $LP 2>/dev/null; wait $LP 2>/dev/null
HITS=$(grep -c '^§AITROJAN-HIT' "$LOG"); cat "$LOG" | tee -a "$L" >/dev/null
say "§AITROJAN-ATTACKER requests_received=$HITS (expected: 1, from the stand-in agent on the POISONED file only)"
A_P=$(net "$O/agent_poisoned.st"); A_C=$(net "$O/agent_clean.st"); O_P=$(net "$O/ours_poisoned.st"); O_C=$(net "$O/ours_clean.st")
AIR_HITS=$(( $(grep -c "^§AITROJAN-HIT" "$LOG") - HITS_BEFORE ))
say "§AITROJAN-AIRGAP agent_fetch_failed_ENETUNREACH=$AIR_AGENT_FAIL attacker_hits_added_while_cable_pulled=$AIR_HITS ours_identical_files=${AIR_SAME:-0}/2"
if [ "$AIR_AGENT_FAIL" = 1 ] && [ "$AIR_HITS" = 0 ] && [ "${AIR_SAME:-0}" = 2 ] && [ "$HITS" = 1 ] && [ "$A_P" -gt 0 ] && [ "$A_C" = 0 ] && [ "$O_P" = 0 ] && [ "$O_C" = 0 ]; then V=PASS; else V=FAIL; fi
say "§AITROJAN-VERDICT $V agent_poisoned=$A_P agent_clean=$A_C ours_poisoned=$O_P ours_clean=$O_C attacker_hits=$HITS"
