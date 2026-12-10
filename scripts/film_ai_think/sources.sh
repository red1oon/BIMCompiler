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
echo "§S_FIRST_OURS $(git -C $IOS log --reverse --format='%ci %h' --author=red1 feature/IFC4_DB | head -1)"
