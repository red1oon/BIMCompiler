#!/usr/bin/env bash
# ⚠ DO NOT REMOVE — FILM 11: one take from a clean tree. (1) the private Code Dictionary of the clean tree, (2) the developer's session in the real VS Code (shoot_vsc.sh), (3) the tree must be clean again (§FACT_CLEAN).
# Usage: OOTB=<bim-ootb worktree> CODE_FACTS_DICT=<private> flock ~/.cache/jasad_heavy.lock nice -n 19 ionice -c3 ./take.sh < /dev/null > out/take.log 2>&1
set -u
HERE="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"; mkdir -p "$HERE/out"; : "${CODE_FACTS_DICT:?private dictionary}" "${OOTB:?bim-ootb worktree}"
git -C "$OOTB" checkout -q -- . ; [ -z "$(git -C "$OOTB" status --short)" ] || { echo "§TAKE REFUSED: $OOTB is not clean"; exit 2; }
( cd "$OOTB" && node devtools/code-facts/code-facts.js dict > "$HERE/out/dict0.full.log" 2>&1 ); echo "§TAKE_DICT exit=$?"; grep -E '^§CODE_DICT (app=viewer\+modeller\+erp )|^§CODE_DICT_OUT' "$HERE/out/dict0.full.log" > "$HERE/out/dict0.log"; rm -f "$HERE/out/dict0.full.log"; cat "$HERE/out/dict0.log"
"$HERE/shoot_vsc.sh"
echo "§TAKE_TREE_AFTER status_lines=$(git -C "$OOTB" status --short | wc -l) head=$(git -C "$OOTB" rev-parse --short HEAD)"
