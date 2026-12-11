#!/bin/bash
# ⚠ DO NOT REMOVE — Scope: prompts/FILM_HOW_DOES_AI_THINK.md §BUILD v1 (Part 1 "It Cannot See"). The ONE log every film number is read from: `git show`
# of each §HELL / §WALK / honest-beat commit (rows H*, W*, R0), quoted whole. figures.py parses it; gen_cues.py + diagrams.py never type a number.
# H14 corrected 2026-12-11: the 11.97 m drift is d2d8c2043 + the docs line 2b2eb9d71 (both 30 Mar 2026), not ddd6771e4 as §HELL first said.
# Re-run before every build; read logs/sources.log after the run. usage: bash sources.sh > logs/sources.log
IOS=$HOME/IfcOpenShell; BC=$HOME/bim-compiler; D2=$HOME/Projects/2Dto3D
echo "§S_DATE $(date +%F)"
row(){ echo "§S_ROW $1 repo=$(basename $2) commit=$3"; git -C "$2" show -s --format='§S_WHEN %ci%n§S_SUBJ %s%n%b' "$3" | sed 's/^/  /'; echo "§S_END $1"; }
row H1 $IOS fd987677f; row H2a $IOS 631094546; row H2b $IOS aec703d5b; row H2c $IOS 680976369; row H3 $IOS 852f3eca7; row H4 $IOS c861f61f5
row H5 $IOS 91cb99e6e; row H6 $IOS bcfaeb9e1; row H7 $IOS 97dc5de43; row H8 $IOS 9381904dd; row H9 $IOS 15e83cd22
row H10a $D2 a9ef4b0; row H10b $D2 78ef022
row H11 $BC d36c64fe7; row H12 $BC 9d01932bd; row H13 $BC eaf958d70; row H14a $BC d2d8c2043; row H14b $BC 2b2eb9d71; git -C $BC show 2b2eb9d71 | grep -A3 'Significance:' | sed 's/^/  /'; row H15 $BC 5306ad9ed; row H16c $BC 2bb9335ed
row W1 $BC 82285eb80; row W2 $BC 88c49ce64
row R0 $IOS ed990c3e8     # honest beat: the reference IFC→SQLite, in the open (Dion Moult)
# §V2 rows (two roads to a million): ours X2/X3 from git; Dion's X4/X5 from the upstream repo via the GitHub API; X1 = Ifc2Sql spatial-index grep
row X2 $IOS d30a52176; row X3a $BC 060d67e79; row X3b $BC 5c26801b3; row X3c $BC bc1a1ef34
up(){ echo "§S_ROW $1 repo=IfcOpenShell-upstream commit=$2"; gh api repos/IfcOpenShell/IfcOpenShell/commits/$2 --jq '"§S_WHEN " + (.commit.author.date|sub("T";" ")|sub("Z";" +0000")) + "\n§S_SUBJ " + .commit.message' | sed 's/^/  /'; echo "§S_END $1"; }
up X4a 06eca938d74e50c1bb91c50be51155085e8d1e2f; up X4b d33055bb72148ab78e40fcee3d45b778faabb3e0; up X5 ed6e8d831e60350bdad7ba8c9c942c3c3bf1d2e7
echo "§S_X4_PLAN $(gh api 'repos/IfcOpenShell/IfcOpenShell/contents/src/ifcviewer/README.md?ref=d33055bb72148ab78e40fcee3d45b778faabb3e0' -H 'Accept: application/vnd.github.raw' | grep -m1 'targets smooth orbiting')"
echo "§S_X4_DOCS $(gh api 'repos/IfcOpenShell/IfcOpenShell/contents/src/bonsaiviewer/docs/index.rst' -H 'Accept: application/vnd.github.raw' | sed -n '4,6p' | tr '\n' ' ')"
echo "§S_X1_IFC2SQL lines=$(gh api 'repos/IfcOpenShell/IfcOpenShell/contents/src/ifcpatch/ifcpatch/recipes/Ifc2Sql.py?ref=v0.8.0' -H 'Accept: application/vnd.github.raw' | tee /tmp/ifc2sql_$$.py | wc -l) spatial_index_hits=$(grep -ciE 'rtree|r-tree|aabb' /tmp/ifc2sql_$$.py)"; rm -f /tmp/ifc2sql_$$.py
for p in src/ifcviewer src/ifcviewer-web src/bonsaiviewer; do gh api -X GET repos/IfcOpenShell/IfcOpenShell/commits -f path=$p -f per_page=100 --paginate --jq '.[] | .sha[:9] + " " + .commit.author.date[:10] + " " + (if (.commit.message|test("Co-Authored-By: Claude";"i")) then "CLAUDE" else "-" end)'; done | sort -u > /tmp/viewer_$$.txt
echo "§S_X6_COAUTHOR all=$(wc -l < /tmp/viewer_$$.txt) claude=$(grep -c CLAUDE /tmp/viewer_$$.txt) to_20apr=$(awk '$2<="2026-04-20"' /tmp/viewer_$$.txt | wc -l) to_20apr_claude=$(awk '$2<="2026-04-20" && $3=="CLAUDE"' /tmp/viewer_$$.txt | wc -l)"; rm -f /tmp/viewer_$$.txt
echo "§S_FIRST_OURS $(git -C $IOS log --reverse --format='%ci %h' --author=red1 feature/IFC4_DB | head -1)"
