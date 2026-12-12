#!/usr/bin/env bash
# ⚠ DO NOT REMOVE — bim-compiler prompts/WITNESS_INTERFACE_FRAMEWORK.md §NIGHTLY: install / switch off the private regression run. Read the output.
# Usage: scripts/nightly/install.sh          install (copy to ~/.local/share/bim-nightly, cron every 15 min, Claude Code SessionStart hook)
#        scripts/nightly/install.sh --off    switch off (cron line and hook removed; state, logs and the private config kept)
# The private set paths live in ~/.config/bim-nightly/sets.json (never committed); without it the run refuses and the notice stays silent.
set -euo pipefail
HERE=$(cd "$(dirname "$0")" && pwd); I=$HOME/.local/share/bim-nightly; S=$HOME/.claude/settings.json
CMD="node $I/nightly.js notice 2>/dev/null || true"
if [ "${1:-}" = "--off" ]; then
  (crontab -l 2>/dev/null | grep -v "bim-nightly/nightly.js") | crontab - || true
  if [ -f "$S" ]; then cp "$S" "$S.bak-nightly"; jq --arg c "$CMD" '(.hooks.SessionStart // []) |= map(.hooks |= map(select(.command != $c))) | .hooks.SessionStart |= map(select((.hooks | length) > 0)) | if (.hooks.SessionStart | length) == 0 then del(.hooks.SessionStart) else . end' "$S.bak-nightly" > "$S"; fi
  echo "§NIGHTLY_INSTALL off: cron line and SessionStart hook removed (settings backup: $S.bak-nightly)"; exit 0
fi
mkdir -p "$I" && cp "$HERE/nightly.js" "$HERE/witnesses.json" "$I/"
N=$(command -v node); P="$(dirname "$N"):/usr/local/bin:/usr/bin:/bin:$HOME/.local/bin"
(crontab -l 2>/dev/null | grep -v "bim-nightly/nightly.js"; echo "*/15 * * * * PATH=$P $N $I/nightly.js due >/dev/null 2>&1") | crontab -
if [ -f "$S" ] && ! jq -e --arg c "$CMD" '[.hooks.SessionStart[]?.hooks[]?.command] | index($c)' "$S" >/dev/null; then
  cp "$S" "$S.bak-nightly"; jq --arg c "$CMD" '.hooks.SessionStart = ((.hooks.SessionStart // []) + [{"hooks":[{"type":"command","command":$c,"timeout":10}]}])' "$S.bak-nightly" > "$S"
fi
[ -f "$HOME/.config/bim-nightly/sets.json" ] || echo "§NIGHTLY_INSTALL WARNING: no ~/.config/bim-nightly/sets.json (the private set paths): the run will refuse until it exists"
node "$I/nightly.js" selftest | tail -1
echo "§NIGHTLY_INSTALL on: $I, cron every 15 min, SessionStart hook in $S"
