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
# ---- v2 (prompts/FILM_4D_WHY_HARD.md §V2 SOLUTION-ORIENTED + §DEV CUT + the trail + the Wright analogy) ----
q T1 "$MI" 'played-layer midair 429/2395/247/144 → 245/343/135/40; NOT zero'
q T2 "$MI" 'the whole template path shipped, was witnessed, and was NEVER CALLED'
q T3 "$MI" 'Following that needs a cascade — a solver again'
q T4 "$MI" 'the shim face as a DIRECTION alone fixes ~0'
q T5 "$MI" 'proved the relation and failed on the big-bang'
q T6 "$MI" '§MIDAIR_REPAIR'
echo "§S_T6C $(git -C $OOTB show -s --format='%cs %s' bcec67065) || $(git -C $OOTB show -s --format='%cs %s' 1660c99f5)"
echo "§S_T7 $(grep -o -F 'the template solved stacking → the template was never wired → it was ruled dead → the election was removed → stacking returned' <<<"$(git -C $BC show $B:prompts/BIMEYES_STRUCTURAL_ORACLE.md | tr '\n' ' ' | tr -s ' ')")"
q B1 "$MI" 'Played-layer out of order 3 → 1 (Duplex 2 → 0)'
q B3 "$MI" 'HHS INCONCLUSIVE → PASS (2,096 children, 0 still Superstructure); Clinic INCONCLUSIVE → PASS (699, 0)'
q B4 "$MI" '| **v4 = v3 with the sequence half a step after the pipe (7.5: ordinal, between rough-in 7 and close-up 8)** | **0** |'
q B5 "$MI" 'Missing = an extraction step, not data'; q B5B "$MI" '`rel_aggregates` is the one fact that changes outcomes'
q B6 "$MI" 'Relay = one unit" makes units up to 69,931 pieces — not an'
q H60 "$MI" 'the shim-anchor table names NO host for 19'
q Q66 "$MI" 'durations straight from `installSecs` / crew, and a lock gate judged by the crawler'"'"'s truths. That is a design step with its own spec, not a deletion.'
q Q37 "$MI" 'S5 | **Renderer hold + lock gate + load-path film read bonds**'
OO=origin/main; sa(){ git -C $OOTB show $OO:viewer/schedule_author.js | grep -n -m1 -F "$1" | cut -d: -f1; }
echo "§S_CODE head=$(git -C $OOTB rev-parse --short $OO) methodRank=$(sa 'function methodRank(') methodLocationAxis=$(sa 'function _methodLocationAxis(') deckOver=$(sa 'var _dk = T.dependencies.deck_over') computeSchedule=$(sa 'SG.computeSchedule(') designatedSupport=$(git -C $OOTB show $OO:viewer/cpm_schedule.js | grep -n -m1 'function designatedSupport(' | cut -d: -f1) lpBuild=$(git -C $OOTB show $OO:viewer/lp_build.js | grep -n -m1 'SupportSweep.designatedSupport(items, G)' | cut -d: -f1) lpCard=$(git -C $OOTB show $OO:viewer/lp_hud.js | grep -n -m1 "CARD_FIXED_LINE = " | cut -d: -f1)"
echo "§S_LPCARD $(git -C $OOTB show $OO:viewer/lp_hud.js | grep -m1 -o "each layer rests on the one below it, as the 4D order built them")"
echo "§S_W1 $(pg https://www1.grc.nasa.gov/beginners-guide-to-aeronautics/1901-bicycle-tests 'Their kite and glider experiments convinced them' 'The wind tunnel tests were conducted from September to December of 1901')"
echo "§S_W2 $(pg https://www1.grc.nasa.gov/beginners-guide-to-aeronautics/drag-equation-of-the-1900s/ 'the data could not be applied to a wing with a very different geometry')"
echo "§S_W3 $(curl -s -A "$UA" 'https://en.wikipedia.org/w/api.php?action=query&prop=extracts&explaintext=1&titles=Langley_Aerodrome&format=json' | python3 -c "import json,sys; t=list(json.load(sys.stdin)['query']['pages'].values())[0]['extract']; i=t.find('On the second attempt, December 8'); print(t[i:i+120] if i>=0 else 'NOT FOUND')")"
echo "§S_W4 $(curl -s -A "$UA" 'https://commons.wikimedia.org/w/api.php?action=query&titles=File:First_flight2.jpg&prop=imageinfo&iiprop=extmetadata&format=json' | python3 -c "import json,sys; m=list(json.load(sys.stdin)['query']['pages'].values())[0]['imageinfo'][0]['extmetadata']; print('licence=' + m['LicenseShortName']['value'] + ' date=' + m.get('DateTimeOriginal',{}).get('value',''))")"
# ---- v3 (prompts/FILM_4D_WHY_HARD.md §V3 REVIEW: the wider field, the holy-grail frame, the report card, the closure) ----
FP=$(git -C "$(dirname "$(readlink -f "$0")")" show HEAD:prompts/FILM_4D_WHY_HARD.md | tr '\n' ' ' | tr -s ' ')   # this branch: §V3 REVIEW (red1's v3 words)
q R1 "$FP" 'we are not aiming for perfection but good enough and versatile editable schedule'
q R2 "$FP" 'in a way this is another holy grail - given all the IFC data, what is stopping to automate a construction schedule?'
q C1 "$MI" 'logic 0 % on all seven'; q C2 "$MI" 'All seven buildings now pass check 8'; q C3 "$MI" 'now 9 of 9'
q C4 "$MI" "from a Spon's row (not verified against the book)"; q C5 "$MI" 'gates GREEN 13 / 13'
# the IFC files on this disk (unique by content): how many carry a task, a work schedule / plan, or a sequence? (counts only, no file names)
IFCS=$(find $HOME/Projects/bim-compiler/DAGCompiler/lib/input/IFC $BC/internal $BC/reference $OOTB/buildings -iname '*.ifc' 2>/dev/null | xargs -d '\n' md5sum 2>/dev/null | sort -u -k1,1 | cut -c35-)
echo "§S_IFC files=$(grep -c . <<<"$IFCS") task=$(xargs -d '\n' grep -h -c -i '=IFCTASK(' <<<"$IFCS" | paste -sd+ | bc) schedule=$(xargs -d '\n' grep -h -c -i -E '=IFCWORKSCHEDULE\(|=IFCWORKPLAN\(' <<<"$IFCS" | paste -sd+ | bc) sequence=$(xargs -d '\n' grep -h -c -i '=IFCRELSEQUENCE(' <<<"$IFCS" | paste -sd+ | bc)"
echo "§S_O7 $(pg https://help.autodesk.com/cloudhelp/2016/ENU/Navisworks/files/GUID-2678DD24-97E7-4D7B-80D4-77A448884599.htm 'apply predefined and custom-made rules' 'It is a good practice to either use task names')"
echo "§S_O9 $(pg 'https://docs.bentley.com/LiveContent/web/ConstructSim%20Planner%20Help-v5/en/GUID-97353F09-7BD2-25C8-91BA-D0E4427904AD.html' 'the schedule needs to be set up so that tasks have information' 'put the corresponding level name')"
echo "§S_O10 $(curl -sL -A "$UA" https://cumincades.scix.net/pdfs/w78-2021-paper-043.pdf | pdftotext - - 2>/dev/null | tr -s ' \n' ' ' | grep -o -E 'these methods do not scale to real projects as they still require manual generation of work templates|logic into physical relationships, path interference, trade interactions, and code regulations' | sort -u | tr '\n' '|')"
echo "§S_O10B $(pg https://reference-global.com/article/10.2478/otmcj-2025-0014 'limited adoption of automated scheduling')"
echo "§S_O11 $(curl -s -A "$UA" 'https://api.crossref.org/works/10.1108/ECAM-12-2021-1105' | python3 -c "import json,sys; m=json.load(sys.stdin)['message']; print(m['title'][0], '|', m.get('published-online',{}).get('date-parts'), '|', 'can quickly generate the schedule' in m.get('abstract',''))")"
arx O12A 2402.01817; arx O12B 2411.14484; arx O13 2405.04215
echo "§S_O14 $(pg https://projectproduction.org/journal/ai-driven-4d-bim-a-framework-for-real-time-construction-planning/ 'restricts the language model to reasoning tasks' '29 July 2026')"
echo "§S_O16 $(pg 'https://help.deltek.com/Product/Acumen/8.11/GA/DCMA%2014%20Point%20Assessment%20Metric%20Descriptions.html' 'helps the Department of Defense evaluate schedules')"
