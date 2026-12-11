#!/bin/bash
# ⚠ DO NOT REMOVE — Scope: prompts/FILM_BLIND_SPOT.md §SCRIPT v1. The ONE log every film number/date/quote is read from: our git history (git show),
# our records (prompts/done/S207, S208), and the papers' OWN abstracts (arXiv API) / pages (curl), quoted whole. figures.py parses it. Re-run before every build.
# usage: bash sources.sh > logs/sources.log   → read it after the run.
BC=$HOME/bim-compiler; OOTB=$HOME/bim-ootb; UA='film-builder/1.0'
git -C $BC fetch -q origin; B=origin/master
echo "§S_DATE $(date +%F)"
row(){ echo "§S_ROW $1 commit=$2"; git -C $BC show -s --format='§S_WHEN %ci%n§S_SUBJ %s' "$2" | sed 's/^/  /'; echo "§S_END $1"; }
row T1 14275a3f3; row T2 0400c3703; row T3 794740745; row T4 82285eb80; row T5 f414016bc; row T6 22b9e8cd3; row T8 88c49ce64; row T9 eaac195b9
echo "§S_T4_DIFF $(git -C $BC show 82285eb80 | grep -E '^[-+] +const modelAzimuth' | tr '\n' '|')"
echo "§S_T8_STAT $(git -C $BC show --shortstat --format= 88c49ce64 | tr -s ' ')"
echo "§S_GAP_COMMITS $(git -C $BC log --all --format=%h --since='2026-04-21 11:54' --until='2026-04-21 21:04' | wc -l)"
S207=$(git -C $BC show $B:prompts/done/S207_mobile_ux_viewer.md); S208=$(git -C $BC show $B:prompts/done/S208_walk_orientation_fix.md)
echo "§S_W1 $(grep -m1 'Compass azimuth is inverted' <<<"$S207")"
echo "§S_W3 $(grep -m1 'All 4 formula attempts' <<<"$S208")"
echo "§S_W4 $(grep -E '^(STILL|RIGHT|LEFT):' <<<"$S208" | tr -s ' ' | tr '\n' '|')"
echo "§S_W5 $(grep -m1 'Wasted 4 sessions' <<<"$S208")"
echo "§S_W6 $(grep -m1 'overwrites quaternion even when' <<<"$S208")"
echo "§S_W6B $(grep -m1 'nothing may overwrite' <<<"$S208")"
echo "§S_W7 $(grep -m1 'A-Frame solved this' <<<"$S208")"
echo "§S_G7 $(git -C $BC show 82285eb80:deploy/rtree_browser_demo.html | grep -m1 -o 'webkitCompassHeading ?? (e.alpha != null ? (360 - e.alpha) % 360 : null)')"
echo "§S_G8 $(git -C $BC show 88c49ce64:deploy/sandbox/walk.js | grep -m1 -o "new THREE.Euler(beta, alpha, -gamma, 'YXZ')")"
arx(){ echo "§S_ROW $1 arxiv=$2"; curl -s -A "$UA" "https://export.arxiv.org/api/query?id_list=$2" | python3 -c "
import sys,re,html; t=sys.stdin.read(); e=t.split('<entry>')[1]
g=lambda k: html.unescape(re.sub(r'\s+',' ',re.search(rf'<{k}>(.*?)</{k}>',e,re.S).group(1))).strip()
print('  §S_TITLE', g('title')); print('  §S_PUB', g('published')); print('  §S_ABS', g('summary'))
j=re.search(r'<arxiv:(journal_ref|comment)[^>]*>(.*?)</arxiv:', e, re.S); print('  §S_REF', html.unescape(re.sub(r'\\s+',' ',j.group(2))).strip() if j else 'none')" ; echo "§S_END $1"; sleep 3; }
arx H1 2310.13548; arx H2 2412.06593; arx H3 2310.01798; arx H4 2403.16437; arx H5 2402.16906; arx H6 2503.21557
arx B1 cs/9906002   # Harnad 1990, the author's own arXiv copy (his Southampton page serves gzip without a header)
echo "§S_H7 $(curl -s -A "$UA" https://developer.chrome.com/blog/devtools-for-agents-v1 | python3 -c "
import sys,re,html; t=re.sub(r'<[^>]+>',' ',sys.stdin.read()); t=html.unescape(re.sub(r'\s+',' ',t))
m=re.search(r'(Published:?\s*[A-Z][a-z]+ \d+, 20\d\d)',t); i=t.find('1.0'); print((m.group(1) if m else 'DATE NOT FOUND'),'|',t[max(0,i-200):i+200])")"
echo "§S_P1 $(gh api repos/richtr/Full-Tilt --jq '"created=\(.created_at) desc=\(.description)"' 2>&1)"
echo "§S_P4 published=$(gh api repos/mrdoob/three.js/releases/tags/r134 --jq .published_at) $(gh api repos/mrdoob/three.js/releases/tags/r134 --jq .body | grep -m1 'Removed `DeviceOrientationControls`')"   # NOT PR #22646 (a search summary said so; that PR is a PCSS demo)
echo "§S_P2 $(gh api repos/mrdoob/three.js/issues/9047 --jq '"created=\(.created_at) title=\(.title)"' 2>&1)"
echo "§S_B1_PAGE $(curl -sL --compressed -A "$UA" https://www.southampton.ac.uk/~harnad/Papers/Harnad/harnad90.sgproblem.html | python3 -c "
import sys,re,html; t=html.unescape(re.sub(r'\s+',' ',re.sub(r'<[^>]+>',' ',sys.stdin.read())))
for k in ('Harnad, S. (1990)','The trip through the dictionary would amount to a merry-go-round'):
    i=t.find(k); print('['+(t[i:i+200] if i>=0 else 'NOT FOUND '+k)+']', end=' ')")"
