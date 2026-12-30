#!/bin/bash
# ⚠ DO NOT REMOVE — film "Two Clicks Up": copies the build to film (read only) to the film's own folder and names its state. Run once before the takes, not between them: both takes must show one build. usage: bash sync.sh <bim-ootb worktree>   READ the §SYNC line.
S=${1:?worktree}; W=~/.cache/film_two_clicks_up; mkdir -p $W/tree
rsync -a --delete --exclude .git --exclude node_modules --exclude 'buildings/HHS*' --exclude 'modeller/tests' --exclude 'Terminal*' --exclude 'Hospital*' --exclude logs $S/ $W/tree/ || exit 1
D=$(git -C $S diff HEAD --name-only -- modeller ':!modeller/tests' | xargs -r -n1 basename | paste -sd,); X=$(diff -rq $S/modeller $W/tree/modeller | grep -vc '^Only in')
echo "$(git -C $S rev-parse --short HEAD)${D:+ with uncommitted $D}" > $W/tree_commit.txt; echo "§SYNC build=$(cat $W/tree_commit.txt) files_differing=$X $([ "$X" = 0 ] && echo PASS || echo FAIL)"; [ "$X" = 0 ]
