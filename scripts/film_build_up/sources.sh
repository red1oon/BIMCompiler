#!/bin/bash
# ⚠ DO NOT REMOVE — Scope: prompts/FILM_4D_WHY_HARD.md §SCRIPT v1. The ONE log every film number/date/quote is read from: our 4D lane (git show
# MI/BO/GEN, git log), and the outside sources' OWN pages/abstracts/PDF (curl, arXiv API, pdftotext), quoted whole. figures.py parses it.
# usage: bash sources.sh > logs/sources.log   → read it after the run.
BC=$HOME/bim-compiler; OOTB=$HOME/bim-ootb; UA='Mozilla/5.0 (X11; Linux x86_64) film-builder'
git -C $BC fetch -q origin; git -C $OOTB fetch -q origin; B=origin/master
echo "§S_DATE $(date +%F)"   # MI below is read with its lines joined: a quote may wrap a line
MI=$(git -C $BC show $B:prompts/4D_MODEL_INTEGRITY.md | tr '\n' ' ' | tr -s ' '); BO=$(git -C $BC show $B:prompts/BIMEYES_STRUCTURAL_ORACLE.md); GEN=$(git -C $BC show $B:docs/4DGenerator.md)
q(){ echo "§S_$1 $(grep -m1 -o -F "$3" <<<"$2" || echo "NOT FOUND: $3")"; }
q U3 "$MI" 'What is wrong with Claude Code in modelling the solution?'
for s in 'this is the constant hell dealing with u' 'Drifting and forgetting' 'Trashing all over' 'your design must have been spaghetti' 'u truly have no sense of geometry' 'i am utterly frustrated do not ask me to make any decisions'; do q RQ "$MI" "$s"; done
q RQ "$MI" 'it is still horrible. So do review back.'; q RQ "$MI" 'I need to unravel this hell. Give a sane way out'
q U13 "$MI" 'The issue is simple. Build up properly.'
q U4 "$BO" 'A schedule built to satisfy a predicate satisfies it.'
q U8 "$BO" 'IFC has no vertical support relation. Any building, any schema.'; q U8B "$BO" 'The building never wrote down what holds what.'
q U6A "$MI" 'a **pipe "bears" a wall**'; q U6B "$MI" 'a 6.4m riser "bears" **everything above its base**'; q U6C "$MI" "every **ceiling-hung pipe** read as floating"
q U6D "$MI" "**438 curtain-wall glazing panels** as load-bearing"; q U6E "$MI" "a duct elbow **7.09m up**"
q U7A "$MI" 'four times in one session, and a fifth happened the day after'; q U7B "$MI" 'IS RE-TYPED SEVEN TIMES'
q U9 "$MI" 'we have never fully solved the hanging beams problem during build up construction in Time Machine.'
q U10 "$MI" 'any model dropped into it, will get a good enough if not perfect 4D/5D rendition worked out'
echo "§S_U10B $(grep -m1 -o 'any model dropped in | \*\*UNPROVEN\.\*\*' <<<"$MI" || echo NOT FOUND)"
echo "§S_U11G $(grep -m1 -o 'run_4d_gates.sh` \*\*GREEN 17/17\*\*' <<<"$MI")"
echo "§S_U11T $(git -C $BC show $B:prompts/4D_MODEL_INTEGRITY.md | grep -E '^\s*\| (Duplex|HHS|JKR|Clinic|Terminal|Hospital|LTU) \|[^|]*\|[^|]*\| 0 → [0-9,]+ \|' | head -7 | sed -E 's/^\s*\| ([A-Za-z]+) \|[^|]*\|[^|]*\| (0 → [0-9,]+) \|.*/\1=\2/' | tr '\n' ' ')"
q U11Q "$MI" 'Solver and judge share the same wrong box, so they agree with each other and the gate is green'
echo "§S_U11N $(grep -m1 -o '[0-9,]* of [0-9,]* played elements are scheduled AND judged on a box' <<<"$MI")"
q U12 "$MI" 'the gates judged a node COPY of the Time Machine'
q U14 "$MI" 'the product orders the build-up by METHOD x LOCATION, as the industry does.'
echo "§S_U14N $(grep -m1 -o 'worse=1 better=48 same=26 on nine buildings' <<<"$MI")"
echo "§S_U14D $(grep -m1 -o 'DELETED (bim-ootb #3404, merged; +[0-9]* / −[0-9]* lines' <<<"$MI")"
q U15 "$MI" 'where pipe / duct INSULATION is filed'
echo "§S_U16 $(grep -m1 -o "the mapping isn't textual, it's physical" <<<"$GEN")"
echo "§S_U17 $(git -C $OOTB log origin/main --format='%cs %s' | grep -iE '^\S+ \w+\(4d' | awk '{print $1}' | sort | sed -n '1p;$p' | tr '\n' ' ') n=$(git -C $OOTB log origin/main --format='%s' | grep -ciE '^\w+\(4d')"
echo "§S_U1 $(git -C $OOTB show -s --format='%cs %s' ca1d65635)"
pg(){ curl -sL --compressed -A "$UA" "$1" | python3 -c "
import sys,re,html; t=html.unescape(re.sub(r'\s+',' ',re.sub(r'<[^>]+>',' ',sys.stdin.read())))
for k in sys.argv[1:]:
    i=t.find(k); print('['+(t[i:i+260] if i>=0 else 'NOT FOUND '+k)+']', end=' ')" "${@:2}"; }
echo "§S_O1 $(curl -sL -A "$UA" 'https://mosaicprojects.com.au/PDF/PM-History_Critical_Path_Planning_&_Scheduling_Kelley_and_Walker_1959.pdf' | pdftotext - - 2>/dev/null | tr -s ' \n' ' ' | grep -o -E '1959 PROCEEDINGS OF THE EASTERN JOINT COMPUTER CONFERENCE|all work must be performed in some well-defined order\. For example, in construction work, forms must be built before concrete can be poured|undertaken by Remington Rand and duPont' | tr '\n' '|')"
echo "§S_O2 $(pg https://www.iaarc.org/publications/proceedings_of_the_5th_isarc/construction_planex_a_knowledge_intensive_planner_for_construction_projects.html 'CONSTRUCTION PLANEX can plan')"
echo "§S_O3A $(pg https://help.autodesk.com/cloudhelp/2022/ENU/Navisworks/files/GUID-96D92B8A-CD9D-4E25-A549-0EB2BF15B5CE.htm 'Attach objects in the model to tasks')"
echo "§S_O3B $(pg https://www.autodesk.com/autodesk-university/article/Express-4D-Simulation-Scheduling-and-Construction-Management-Dynamo-2021 'My first 4D simulation project')"
echo "§S_O4 $(pg https://oasis.library.unlv.edu/fac_articles/779/ 'no method properly utilized')"
echo "§S_O5 $(pg https://www.mdpi.com/2075-5309/16/22/4570 'Buildings 2026' 'reproducible in its inventory of steps' 'the sequence of a single map cannot serve')"
arx(){ echo "§S_ROW $1 arxiv=$2"; curl -s -A "$UA" "https://export.arxiv.org/api/query?id_list=$2" | python3 -c "
import sys,re,html; t=sys.stdin.read(); e=t.split('<entry>')[1]
g=lambda k: html.unescape(re.sub(r'\s+',' ',re.search(rf'<{k}>(.*?)</{k}>',e,re.S).group(1))).strip()
print('  §S_TITLE', g('title')); print('  §S_PUB', g('published')); print('  §S_ABS', g('summary'))"; echo "§S_END $1"; sleep 3; }
arx O6A 2206.10498; arx O6B 2409.13373
