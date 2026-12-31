#!/bin/bash
# SPDX-License-Identifier: MIT
# ⚠ DO NOT REMOVE — SPEC: prompts/JASAD_ROADMAP.md AB6. Read the §TREE line, not the exit code.
# ISSUE: the recipe for a small bim-compiler work folder was a note that is read and half followed; the commit hook compiles the Java, so a folder without the modules cannot commit.
# WHAT:  tree.sh <name> <new branch> [path ...]   makes /tmp/wt-bc-<name> from origin/master with only those paths (as /prompts/X.md, /docs/), pom.xml and every module pom.xml names.
#        An existing folder or branch is refused, never reused or forced.
set -u; R=${BIM_COMPILER:-$HOME/bim-compiler}; N=${1:-}; B=${2:-}
[ -n "$N" ] && [ -n "$B" ] || { echo "usage: tree.sh <name> <new branch> [/path ...]" >&2; exit 2; }
shift 2; T=/tmp/wt-bc-$N
[ -e "$T" ] && { echo "§TREE verdict=REFUSED folder $T exists: use it, or take another name"; exit 1; }
git -C "$R" show-ref -q --verify "refs/heads/$B" && { echo "§TREE verdict=REFUSED branch $B exists"; exit 1; }
git -C "$R" fetch -q origin || { echo "§TREE verdict=REFUSED fetch failed"; exit 1; }
export GIT_LFS_SKIP_SMUDGE=1
git -C "$R" worktree add -q --no-checkout --no-track -b "$B" "$T" origin/master || { echo "§TREE verdict=REFUSED git worktree add failed"; exit 1; }
mapfile -t M < <(git -C "$R" show origin/master:pom.xml | grep -oP '(?<=<module>)[^<]+')
printf '%s\n' /pom.xml "${M[@]/#//}" "$@" | git -C "$T" sparse-checkout set --no-cone --stdin && git -C "$T" checkout -q || { echo "§TREE verdict=FAIL checkout"; exit 1; }
miss=0; for m in "${M[@]}"; do [ -f "$T/$m/pom.xml" ] || { echo "missing module $m"; miss=$((miss+1)); }; done
none=0; for p in "$@"; do compgen -G "$T$p" >/dev/null || { echo "path not on master: $p"; none=$((none+1)); }; done
echo "§TREE folder=$T branch=$B modules=${#M[@]} missing=$miss paths=$# not_on_master=$none verdict=$([ ${#M[@]} -gt 0 ] && [ $miss = 0 ] && echo PASS || echo FAIL)"
