#!/bin/bash
# ⚠ DO NOT REMOVE — Scope: prompts/FILM_UNDER_THE_HOOD.md §ROWS. The ONE log every film number is read from (git show / gh / grep, quoted whole).
# figures.py parses it; gen_cues.py + diagrams.py never type a number. Re-run before every build; read logs/sources.log after the run.
# usage: bash sources.sh > logs/sources.log
IOS=$HOME/IfcOpenShell; BC=$HOME/bim-compiler; OOTB=$HOME/bim-ootb; R=red1oon/bim-ootb
git -C $OOTB fetch -q origin; git -C $BC fetch -q origin; M=origin/main
echo "§S_DATE $(date +%F)"; echo "§S_OOTB_HEAD $(git -C $OOTB rev-parse --short $M)"
row(){ echo "§S_ROW $1 repo=$(basename $2) commit=$3"; git -C "$2" show -s --format='§S_WHEN %ci%n§S_SUBJ %s%n%b' "$3" | sed 's/^/  /'; echo "§S_END $1"; }
row B1 $IOS f410e32a1; row B2 $BC 2bb9335ed; row B3 $BC 5c26801b3; row H16 $BC 7a19d6e25
echo "§S_B3_DOC $(git -C $BC show origin/master:docs/internal/RTree.md | grep -m1 -o 'zero Blender objects')"
ootb(){ git -C $OOTB show $M:$1; }
echo "§S_S1 streaming=$(ootb viewer/streaming.js | grep -n 'initSqlJs(' | head -1 | cut -d: -f1) main=$(ootb viewer/main.js | grep -n 'await initSqlJs' | head -1 | cut -d: -f1)"
echo "§S_S2_HEAD $(ootb viewer/sw.js | sed -n '6,8p' | tr '\n' ' ')"
echo "§S_S2_BUMP $(ootb viewer/sw.js | sed -n '12,13p' | tr '\n' ' ')"
echo "§S_S2_VER $(ootb viewer/sw.js | grep -m1 -o "CACHE_VERSION = 'v[0-9]*'")"
echo "§S_S3 phone_false=$(ootb viewer/modules.json | grep -c '"phone": *false')"
MP=$(git -C $BC show origin/master:prompts/MOBILE_PERF.md)
echo "§S_S4 $(sed -n '19p' <<<"$MP")"
pr(){ echo "§S_ROW $1 repo=bim-ootb pr=$2"; gh pr view $2 -R $R --json title,state,mergedAt,body -q '"§S_WHEN \(.mergedAt // "unmerged")\n§S_STATE \(.state)\n§S_SUBJ \(.title)\n\(.body)"' | sed 's/^/  /'; echo "§S_END $1"; }
pr S5a 3499; pr S5b 3503; pr S6 3460; pr S7a 3458; pr S7b 3469; pr R2 3526; pr K4 3911
echo "§S_S7_CAPS $(ootb viewer/config.js | sed -n '13p')"
echo "§S_K1_DOC $(git -C $BC show origin/master:docs/BIM_Modeller_OOTB.md | grep -m1 'The file is not the source of truth')"
echo "§S_K1_PRIOR $(git -C $BC show origin/master:docs/BIM_Modeller_OOTB.md | grep -m1 'SolidWorks has the FeatureTree')"
echo "§S_K1_WHEN $(git -C $BC log --diff-filter=A --format='%ci %h' -- docs/BIM_Modeller_OOTB.md | tail -1)"
echo "§S_K1_LINES kernel_ops=$(ootb erp/kernel_ops.js | wc -l)"
echo "§S_K2_WHEN $(git -C $BC log --diff-filter=A --format='%ci %h' -- prompts/KERNEL_TIMEBOMB_AUDIT_2026-07-03.md | tail -1)"
echo "§S_K2 $(git -C $BC show origin/master:prompts/KERNEL_TIMEBOMB_AUDIT_2026-07-03.md | sed -n '11p;21,25p' | tr '\n' ' ')"
echo "§S_K3 $(git -C $OOTB blame -s -L '/function verify(ctx)/,+5' $M -- erp/erp_seam.js | tr '\n' '|')"
echo "§S_K3_WHEN $(git -C $OOTB show -s --format='%ci %h' $(git -C $OOTB blame -s -L '/function verify(ctx)/,+1' $M -- erp/erp_seam.js | head -1 | cut -c1-9))"
echo "§S_R1 $(grep -m1 '### ▶ ROLES' <<<"$MP")"
echo "§S_O1_HEAD $(grep -m1 'THE DIRECTION CHANGED AGAIN' <<<"$MP")"
echo "§S_O1 $(grep -m1 'Every "phone boot MB" in this file is' <<<"$MP")"
echo "§S_O2 $(grep -m1 'Speed so far (2026-11-28 late)' <<<"$MP")"
gh pr list -R $R --state merged --search "merged:2026-11-26..2026-11-29" --limit 500 --json number,title,additions,deletions > /tmp/speed_$$.json
python3 - /tmp/speed_$$.json <<'EOF'
import json, re, sys
d = json.load(open(sys.argv[1])); m = [p for p in d if re.search(r'mobile|phone|\bWO-?\d', p['title'], re.I)]
wo = sorted({x.upper().replace('WO', 'WO-').replace('--', '-') for p in m for x in re.findall(r'WO-?\d+', p['title'], re.I)})
print(f'§S_SPEED query="merged:2026-11-26..2026-11-29" filter="mobile|phone|WO-n" all={len(d)} prs={len(m)} add={sum(p["additions"] for p in m)} del={sum(p["deletions"] for p in m)} wo={len(wo)} ids={",".join(wo)}')
for p in sorted(m, key=lambda p: p['number']): print(f'  §S_SPEED_PR #{p["number"]} +{p["additions"]} -{p["deletions"]} {p["title"]}')
EOF
rm -f /tmp/speed_$$.json
echo "§S_S3_TOTAL modules=$(ootb viewer/modules.json | python3 -c 'import json,sys; print(len(json.load(sys.stdin)["modules"]))')"
echo "§S_S5_ROWS $(ootb viewer/main.js | awk '/var _LAZY = \{/{f=1;next} f&&/^  \};/{exit} f' | grep -oP '^    \K[a-zA-Z_]+(?=:)' | tr '\n' ' ')"
