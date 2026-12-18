#!/usr/bin/env bash
# ⚠ DO NOT REMOVE — scope: §RVTIO-NONET (prompts/RVT_LANE.md item 7b). Read the log after every run.
# Every RvtIO run in the RVT lane goes through this script. It refuses an unpinned RvtIO, turns the .NET diagnostics
# socket off, runs RvtIO under strace and prints ONE verdict line; it exits non-zero unless the run opened no socket at all.
# usage: RVTIO_NONET_LOG=<trace-file> rvtio_nonet.sh <rvtio args...>
#   RVTIO_NONET_LOG  where the strace trace goes (default: a temp file; give a path outside every git repo for private runs)
#   RVTIO_PIN        the pinned RvtIO commit (default 14db78c; moving it = the UPDATE RULE in RVT_LANE.md first)
#   RVTIO_SRC        the RvtIO source checkout (default ~/.cache/rvt_bridge/src/RvtIO)
#   RVTIO_BIN        the executable to run (default RvtIO.Cli in RVTIO_SRC). The same wrapper runs the NWD lane's tools
#                    (§NWD-R1): NwcIO (RVTIO_SRC=~/.cache/rvt_bridge/src/NwcIO RVTIO_PIN=421d248) and RvtIO's tools/RvtIO.Nwc.
#   RVTIO_NONET_KEEP_DIAG=1  leave the .NET diagnostics socket ON (W-RVTIO-NONET's RED case only)
# exit: RvtIO's own code when PASS; 90 REFUSED (pin); 91 FAIL (a socket); 92 INCONCLUSIVE (nothing traced / no strace).
set -u
PIN=${RVTIO_PIN:-14db78c}
SRC=${RVTIO_SRC:-$HOME/.cache/rvt_bridge/src/RvtIO}
BIN=${RVTIO_BIN:-$SRC/src/RvtIO.Cli/bin/Release/net8.0/RvtIO.Cli}
TRACE=${RVTIO_NONET_LOG:-$(mktemp -t rvtio_nonet.XXXXXX)}

head=$(git -C "$SRC" rev-parse --short=7 HEAD 2>/dev/null || echo none)
dirty=$(git -C "$SRC" status --porcelain --untracked-files=no 2>/dev/null | grep -c .)
if [ "$head" != "${PIN:0:7}" ] || [ "$dirty" != 0 ] || [ ! -x "$BIN" ] || [ "$BIN" -ot "$SRC/.git/HEAD" ]; then
  echo "§RVTIO_PIN head=$head pin=${PIN:0:7} dirty=$dirty bin=$([ -x "$BIN" ] && echo present || echo missing) verdict=REFUSED" >&2
  exit 90
fi
echo "§RVTIO_PIN head=$head pin=${PIN:0:7} dirty=0 verdict=OK" >&2

if ! command -v strace >/dev/null; then
  echo "§RVTIO_NONET exit=- execve=0 socket=- verdict=INCONCLUSIVE reason=no-strace" >&2; exit 92
fi

export DOTNET_ROOT=${DOTNET_ROOT:-$HOME/.dotnet} DOTNET_CLI_TELEMETRY_OPTOUT=1
if [ "${RVTIO_NONET_KEEP_DIAG:-0}" = 1 ]; then unset DOTNET_EnableDiagnostics; else export DOTNET_EnableDiagnostics=0; fi

strace -f -qq -o "$TRACE" -e trace=execve,socket,socketpair,connect,bind,sendto,sendmsg "$BIN" "$@"
rc=$?

n() { grep -cE "$1" "$TRACE"; }
execve=$(n '^[0-9]+ +execve\(.* = 0$')
sock=$(n '^[0-9]+ +socket\(')
pair=$(n '^[0-9]+ +socketpair\(')
conn=$(n '^[0-9]+ +connect\(')
inet=$(n '^[0-9]+ +socket\(AF_INET,')
inet6=$(n '^[0-9]+ +socket\(AF_INET6,')
unix=$(n '^[0-9]+ +socket(pair)?\(AF_(UNIX|LOCAL),')
nl=$(n '^[0-9]+ +socket\(AF_NETLINK,')
if [ "$execve" -lt 1 ]; then verdict=INCONCLUSIVE; out=92
elif [ $((sock + pair + conn)) -gt 0 ]; then verdict=FAIL; out=91
else verdict=PASS; out=$rc; fi
echo "§RVTIO_NONET exit=$rc execve=$execve socket=$sock socketpair=$pair inet=$inet inet6=$inet6 unix=$unix netlink=$nl connect=$conn trace=$TRACE verdict=$verdict" >&2
exit $out
