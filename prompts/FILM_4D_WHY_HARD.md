# ⚠ DO NOT REMOVE — Scope: film "How Does AI Think? Part 4" (working title) — why our vibe-coded 4D cannot yet GUARANTEE a proper construction order:
# the challenge in the real world, at the algorithm level, what others have done, and why the AI finds it hard. Sequel to Part 3 (prompts/FILM_BLIND_SPOT.md,
# the phone walk). FILM STYLE 2 (prompts/FILM_NARRATION.md ▶ PLAYBOOK D), story method prompts/FILM_VIBE_TO_WITNESS.md §PLAYBOOK. Builder (when built): copy
# scripts/film_blind_spot/ (v2 graphics kit). Read the log after every run; a beat is voiced only from a § line or a sources.log row. History only on the cards.

## ▶ RESUME HERE
**STATUS (2026-12-11, v3.1 BUILT): "The Dilemma of Ordering a Schedule" — `~/Videos/The_Dilemma_Of_Ordering_A_Schedule_EN_v3.1_2026-12-11.mp4` (11:47,
29 cards) + `…_v3.1_phone.mp4`; every text-heavy card now illustrated (§V3.1 RESULT at the END); all witnesses green. red1 on v3: *"much better but make
all fully text only slides to have good illustration like the rest"*. Next: red1's notes (length 11:47 — cut list in §V3 BUILD RESULT if asked).**
(Earlier: v2 8:54 PR #1852; red1 *"It is good but it begs closure."*; §V3 REVIEW PR #1855.)

## The ask (red1, 2026-12-11, verbatim)
*"I rather something that is immensely educational and useful but different in view there are much content in our same context. Our project offers lessons
that might not be noted in mainstream is what i been after to add to the collective body of knowledge. Our films trigger lines of thought and we can leave
at that need not be perfect in closing any topics. Look thru our features to see which is of interest and challenge. The 4D is surely the next one. Up till
now, we cannot guarantee proper construction process. The film can give context of the challenge in both real world and algorithm level where others done
and again, ask the question, why is our vibe coding finding it hard to nail this. That is a good sequel to the phone walk bit."*
Also the same day: films 3, 4, 8.1 and the Financials film — *"I viewed and they looked OK"* → DONE. The proposed "Playing Field" film is set aside
(red1 wants lessons the mainstream may not have noted, not a comparison).

## §OUT — the challenge outside us (search summaries 2026-12-11; each to be read first-hand — abstract/page — before it is voiced)
| row | fact (as summarised) | source |
|---|---|---|
| O1 | CPM: Kelley (Remington Rand) & Walker (DuPont), developed 1956–59, first computer runs 1957 on plant shutdowns; "Critical-Path Planning and Scheduling", Eastern Joint Computer Conference 1959 | mosaicprojects.com.au PM-History Kelley & Walker 1959 PDF; pmi.org "The origins of CPM" |
| O2 | 1987 CONSTRUCTION PLANEX (Hendrickson, Zozaya-Gorostiza, Rehak, Baracco-Miller, Lim, CMU): a knowledge-intensive expert system that planned excavation + structural erection for concrete and steel buildings, 2–20 storeys | ASCE J. Comput. Civ. Eng. 1(4):253–269 (1987); ISARC 1987/1988 |
| O3 | the industry's 4D tools LINK schedule tasks to model objects by hand (Navisworks TimeLiner: "attach objects in the model to tasks"); a hospital of 300+ tasks was "really complicated to link all elements" | help.autodesk.com TimeLiner Workflow; Autodesk University "Express 4D Simulation … Dynamo 2021" |
| O4 | research on AUTOMATIC sequences: rule-based spatial reasoning over component topology; gravitational support + trade sequencing; constructability matrices ("upper-level columns after lower-level columns", Faghihi); structural stability from static indeterminacy for steel erection (Kim, Park & Cho 2020) | ASCE 2014 "Automated Generation of 4D BIM through Spatial Reasoning"; unlv.edu fac_articles/779 |
| O5 | LLMs on construction schedules: ChatGPT study (Buildings 2023) — simple case, a questionable door sequence; process maps from an LLM reproduced most steps but only about a third of predecessor relations on repeat runs (Buildings, MDPI); Constructa (2025): LLMs lack the domain knowledge for complex dependencies | doi 10.3390/buildings13040857; mdpi.com/2075-5309/16/22/4570; arXiv 2502.12066 |
| O6 | planning itself: PlanBench / "LLMs still can't plan" — Blocksworld (stacking blocks in order); a classical planner solves all instances; LLMs fell short (2022–24); reasoning models improved on standard but dropped on obfuscated variants | arXiv 2206.10498; 2409.13373; 2410.02162 |

## §OURS — our 4D lane, first-hand (mined 2026-12-11 by a read-only agent; the load-bearing quotes re-grepped and found: true-box table, "Solver and judge
share the same wrong box", "Build up properly", "it is still horrible", "worse=1 better=48 same=26", "hanging beams", "THREE RETRACTIONS", "What is wrong
with Claude Code", BO "IFC has no vertical support relation", "A schedule built to satisfy a predicate satisfies it", GEN "the mapping isn't textual")
MI = `prompts/4D_MODEL_INTEGRITY.md` (origin/master) · BO = `prompts/BIMEYES_STRUCTURAL_ORACLE.md` · GEN = `docs/4DGenerator.md`
| row | when | fact (verbatim) | source |
|---|---|---|---|
| U1 | 30 May 2026 | "fix(TM): support-gate fallback scheduler — solves floating beams (Z order) (#67)" | bim-ootb ca1d65635 |
| U2 | 12 Aug | "§MIDAIR_REPAIR — nothing appears before the first thing it touches (5,561 → 0)" · same day: "witness_midair_zero has been dead since #1313, and judging the wrong copy" | bcec67065 · 1660c99f5 |
| U3 | 26 Aug | red1: "What is wrong with Claude Code in modelling the solution?" · "WITNESS is moot if underlying design is poor." | MI:26–28, MI:56 |
| U4 | 26 Aug | "§S13's `midair → 0` IS SELF-CERTIFYING. The shipped judge says 3154." · "A schedule built to satisfy a predicate satisfies it." | BO:442, BO:449 |
| U5 | 27 Aug | "THREE RETRACTIONS IN ONE SESSION — ALL THREE ALREADY IN §E" · "the whole template path shipped, was witnessed, and was NEVER CALLED — green and dead at the same time" | MI:1641; MI:37 |
| U6 | — | the proxies measured wrong: a pipe "bears" a wall · a 6.4 m riser "bears" everything above its base · every ceiling-hung pipe read as floating · all-of instead of any-of (1961 → 95) · 438 curtain-wall glazing panels as load-bearing · a duct elbow 7.09 m up judged "ground" | MI:202–207 (§E) |
| U7 | — | "re-deriving a relation the codebase already owns — §G.0 counts four times in one session, and a fifth happened the day after" · "THE SUPPORT POOL HAS FIVE INLINE DEFINITIONS" · "`SEQUENCE_DEFAULT` IS RE-TYPED SEVEN TIMES" | MI:485–487; MI:816; MI:1259 |
| U8 | — | "IFC has no vertical support relation. Any building, any schema." · "'Stands on' is never authored; it must be computed." · "The building never wrote down what holds what." · "'What carries load' and 'what must be built first' are different questions." | BO:90, 100, 124, 114–115 |
| U9 | 14 Nov | red1: "we have never fully solved the hanging beams problem during build up construction in Time Machine." | MI:2985 |
| U10 | 18 Nov | red1's goal: "…any model dropped into it, will get a good enough if not perfect 4D/5D rendition worked out." → "any model dropped in \| UNPROVEN." | MI:3973–3983 |
| U11 | 20–22 Nov | "run_4d_gates.sh GREEN 17/17" → red1: "it is still horrible. So do review back." → true-box midair 0 → 3 (Duplex), 51 (HHS), 392 (JKR), 101 (Clinic), 406 (Terminal), 90 (Hospital), 1,228 (LTU) · "28,809 of 266,954 played elements are scheduled AND judged on a box that is not where the element is drawn. Solver and judge share the same wrong box, so they agree with each other and the gate is green" | MI:4858; MI:5512; MI:5519–5527 |
| U12 | 22 Nov | "the gates judged a node COPY of the Time Machine; the browser did four things the copy did not" | MI:5683 |
| U13 | 22 Nov | red1: "I need to unravel this hell. Give a sane way out" · "I cannot afford to give further rulings. You have to come out with a solution that works. The issue is simple. Build up properly." | MI:5682, 5700 |
| U14 | 22 Nov | "the product orders the build-up by METHOD x LOCATION, as the industry does." · "None derives order from box contacts." · judged on the real viewer: "worse=1 better=48 same=26 on nine buildings" · merged bim-ootb #3389; then #3404 deleted the old order code (+33 / −318 lines) | MI:5711, 5703, 5864, 5887, 5977 |
| U15 | open | insulation: "⛔ Not decided here (owner): where pipe / duct INSULATION is filed" (LTU has 24,321 lagging elements) · hung work: moving a piece behind its hanger "needs a cascade — a solver again" | MI:5199, 5177, 5847–5848 |
| U16 | — | why, in the lane's words: "it optimises the artefact in front of it and does not check whether the *model* can represent the answer — so every fix moves the defect sideways" · "no large corpus of 'IFC element → construction task sequence' examples in any LLM's training data … the mapping isn't textual, it's physical." | MI:42; GEN:25 |
| U17 | counts | bim-ootb: 318 commits with a 4D scope, 30 May → 23 Nov 2026 (Aug 199, Nov 70); bim-compiler MI file: 117 commits, 26 Aug → 23 Nov | git log (agent count; re-count in sources.sh) |

## §ARC (proposed to red1 2026-12-11) — working title *"Why Can't AI Build It Up Properly?"* (red1's own words, U13), ~6 min
Opener (proposal, public domain, no recording needed): Buster Keaton, *One Week* (1920) — a newlywed couple build a kit house; it ends up a crooked
wreck (Commons hosts the full film; the "numbers swapped on the crates" plot point is UNVERIFIED — read the plot first-hand before voicing it).
1 title · 2 the human answer: CPM 1959, PLANEX 1987 (O1, O2) · 3 the industry: link by hand (O3) · 4 the research: rules for automatic sequences (O4) ·
5 our ambition: any model dropped in (U10) · 6 the building never wrote down what holds what (U8) · 7 six guesses, all wrong (U6) · 8 green and wrong:
17/17 green, true boxes 0 → 1,228 (U11, U12) · 9 a schedule built to satisfy a predicate satisfies it (U4) — the Part 3 echo: its own tests · 10 the
amnesia: the same relation re-derived five times, a constant re-typed seven times (U7) · 11 red1: "What is wrong with Claude Code…" → "Build up
properly." (U3, U13) · 12 the turn: method × location, as planners do (U14) · 13 not a guarantee: UNPROVEN on any model, insulation open (U10, U15) ·
14 the outside evidence: LLM schedules (O5), stacking blocks (O6) · 15 the question left open: "the mapping isn't textual, it's physical" (U16) — is
build order a language problem at all? · credits.

## §OPEN v2 (red1, 2026-12-11, verbatim: *"I saved a Youtube clip showing in reverse of following orders, "Another Frustrating Episode getting AI to
understand 4D Scheduling".. then u can put blurbs of of my !*#*@^$! Pick a short quip suitable."* · credit: *"For credit check
https://www.youtube.com/watch?v=ChlNVNbWCHs&t=13s"*)
Clip = *Mr Bean*, "Giving Order to Army Cadets" (from *Back to School Mr Bean*), official channel Mr Bean (@MrBean), uploaded 2010-04-30 (yt-dlp
metadata) — red1's recording `~/Videos/simplescreenrecorder-2026-12-11_16.12.37.mp4` (33.9 s) → `bean_cadets.mp4` 17.5–33.9 s (his grin → the cadets
marching all wrong, arms up → the laugh). Title = red1's: *"Another Frustrating Episode Getting AI to Understand 4D Scheduling"*. Then a BLURBS card of
red1's own words (MI:317–324 + MI:5512, 5682, 5700), the quip voiced over it (F: "Was it really that bad?" M: "Some of it is not printable. All of it
is in the log."). This replaces the *One Week* opener of §ARC.

## §SCRIPT v1 (numbers/dates from sources.log via figures.py; outside rows voiced only from the source's own page/abstract)
| # | kicker · headline | picture | voice | rows |
|---|---|---|---|---|
| 0 | MR BEAN · "Giving Order to Army Cadets" | the clip, own sound | — | §OPEN v2 |
| 1 | HOW DOES AI THINK? · PART 4 — Another Frustrating Episode Getting AI to Understand 4D Scheduling | a building rising floor by floor, a beam left hanging | F: They followed every order. M: Just not in the right order. This is our 4D: the building, put up in time, by the AI. | — |
| 2 | 26 AUG – 22 NOV 2026 · !*#*@^$! — what I said along the way | red1's quotes popping up as blurbs | F: Was it really that bad? M: Some of it is not printable. All of it is in the log. | MI:317–324, 5512, 5682 |
| 3 | 1959 · 1987 — the human answer | a CPM network; an expert-system box | CPM at DuPont and Remington Rand; PLANEX at Carnegie Mellon | O1, O2 |
| 4 | TODAY — linked by hand | a Gantt bar dragged onto model parts | TimeLiner-style manual linking; the 300-task hospital | O3 |
| 5 | THE RESEARCH — rules for automatic sequences | columns stacking in order, a stability tick | lower columns first; stable steel erection | O4 |
| 6 | 18 NOV 2026 — our ambition | any model dropped into a funnel → a 4D | "any model dropped in … good enough"; our record: unproven | U10 |
| 7 | THE FIRST WALL — the file never says what holds what | two elements, a missing "stands on" arrow with a question mark | no stands-on relation in IFC; it must be worked out | U8 |
| 8 | SIX GUESSES — all wrong | six small vignettes | pipe carries wall · riser carries all · hung pipes "floating" · glass load-bearing · duct bend 7 m up = ground | U6 |
| 9 | 20 – 22 NOV — green and wrong | 17 green ticks; then the true-box bars 0 → 3 … 1,228 | 17/17 green, 0 floating → "it is still horrible" → true boxes; the same wrong box; a copy, not the product | U11, U12 |
| 10 | 26 AUG — a predicate | a test passing on a crooked building | "A schedule built to satisfy a predicate satisfies it." Part 3 echo | U4 |
| 11 | AMNESIA — rebuilding what it owned | the same function written five times | five re-derivations; one list re-typed seven times; each session starts without memory | U7 |
| 12 | 22 NOV 2026 — "Build up properly." | red1's line on a card | "The issue is simple. Build up properly." | U13 |
| 13 | 22 NOV — method × location | a grid of trades × floors filling in order | the trade's way, not touching boxes; better 48 / worse 1 / same 26 on nine buildings; −318 lines | U14 |
| 14 | STILL NOT A GUARANTEE | open items: insulation, any model | insulation undecided; "UNPROVEN" | U10, U15 |
| 15 | OUTSIDE US — the same wall | a predecessor web 1/3 lit; a block stack | LLM schedules: about a third of predecessor links; Blocksworld: a classical planner solves all, LLMs fall short | O5, O6 |
| 16 | THE OPEN QUESTION | text over a crane | "the mapping isn't textual, it's physical" → can a language model ever nail it alone? (left open) | U16 |
| 17 | CREDITS | | Mr Bean (Tiger Aspect) via the official channel; sources | |

## §BUILD RESULT v1 (2026-12-11)
**Film:** `~/Videos/Another_Frustrating_Episode_4D_Scheduling_EN_v1_2026-12-11.mp4` (291.0 s, 18 cards, -16.8 LUFS) + phone copy. Builder
`scripts/film_build_up/` (copied from film_blind_spot, v2 graphics kit + a `storey()` helper). Rebuild: `bash sources.sh > logs/sources.log` → `python3
figures.py > logs/figures.log` → `python3 gen_cues.py` → `PY voice.py cues_v1.json $W` → `PY voice_asr.py $W` → `python3 diagrams.py` (≈ 23 CPU-min) →
`python3 train.py cues_v1.json <out>` → `bash film_checks.sh …` → `PY film_asr.py …`; `W=TRAIN_WORK=~/.cache/film_build_up_work`.
**Witnesses (logs/, read):** sources.log 0 "NOT FOUND" (every quote grepped from its file / page / PDF / abstract) · `§DIAG_SYNC` 58 heard / 0 ESTIMATED ·
`§DIAG_TEXT_OVERLAP` none · `§PANEL_OVERFLOW` none after fixes · decode 0 · black none · silence only into the credits · t == D · `§FILM_ASR_SUMMARY 16/16`.
**First-hand on build day:** Kelley & Walker 1959 PDF: "all work must be performed in some well-defined order. For example, in construction work, forms
must be built before concrete can be poured" · PLANEX (IAARC page): "two to twenty stories" · TimeLiner help: "Attach objects in the model to tasks" ·
AU article: "more than 300 hundred tasks and it became really complicated to link all elements" · UNLV abstract: "no method properly utilized
relationships between building elements" · Mihić & Vilibić, Buildings 16(22):4570 (16 Nov 2026): "reproducible in its inventory of steps (three
quarters shared between repetitions) and much less so in its sequence (a third of the predecessor relations)" · PlanBench abstract (2022): "LLM
performance falls quite short, even with the SOTA models" · 2024 abstract: o1 "is still far from saturating it". Lane count: 322 bim-ootb commits with a
`(4d…)` scope, 2026-05-26 → 2026-11-23 (the agent's 318 used another filter; the log's number is used).
**Fixes from the witnesses:** "excavation and steel" heard "excavation in steel" → "the digging, and the steel or concrete frame" · "dropped in remains"
heard "dropped and remains" → "for any model you drop in, it is still unproven" · the long title (overflow at 36 pt) → kicker "…ANOTHER FRUSTRATING
EPISODE", headline "Getting AI to Understand 4D Scheduling" · five receipts + one credits line shortened · three picture labels resized · the title and
rules storeys rebuilt (first cut drew slabs bigger than the frame).

## §DEV CUT — a snip of a real bake + the code that decides it + the tension, so a developer can pick it up (red1, 2026-12-11, verbatim:
*"Can u chose a good sample snip of a baked buildup film to point out which code is handling a certain issue?"* · *"get a good expose of the underlying
code and the tension between so a dev can also pick up"*). Code read at bim-ootb origin/main `93d47e880` on 2026-12-11 (file:line below).
**The snip:** `~/Downloads/Terminal_silent_1920x1080_24fps_2026-11-22_2300.mp4` (the §Q.66 hi-res bake, bim-ootb main after #3404 = ONE order path),
**16.5 – 23 s**: the LOAD PATH card — "day 117, structure topped out · Near stack 6 layers · Aras 01 wall → GROUND FLOOR LEVEL slab → ground · each layer
rests on the one below it, as the 4D order built them" — and the stack assembling hop by hop (slab 1/6 → beam 2/6 → column 3/6 → column 4/6 → beam 5/6 →
wall 6/6, read off the frames). Its bake logs are no longer on disk (the record names `~/Videos/Terminal_silent_hires_bake_2026-11-22*.log`; not found
2026-12-11) — so a v2 of this cut re-derives the per-piece days with the CPU node copy (`node scripts/crawl_node_copy.js main Terminal_silent`) before any
day is voiced. Also on disk: `~/Videos/Hospital_4D_build_order_BEFORE_AFTER.mp4` (28 s, §Q.56: red = out of order when it appears, 1,077 → 587) — the
"issue" picture, pre-method; and `Hospital_4D_screenplay_{BEFORE,AFTER}.txt` (e.g. "✗ 109 appears before its floor … IfcColumn … day 54.5, IfcSlab … 60.4").
**Who decides what, today (the map):**
| question | owner (file:line) | model it uses |
|---|---|---|
| WHERE a piece is (which level) | `viewer/schedule_author.js:1783` `_methodLocationAxis` — a level is a height band; a piece is on the band that holds its BASE; `§METHOD_LOCATION` | trade / location |
| in what ORDER the pieces of one bar go up | `schedule_author.js:1758` `methodRank` — METHOD_STEPS shell → curtain wall (frame before its own glass, `rel_aggregates`) → windows and doors → stairs and railings, then bottom-up by base; `§METHOD_ORDER` | trade / method |
| when a level's fit-out may start | `schedule_author.js:1318` `§DECK_OVER` + `viewer/rates/4D_template.json` `dependencies.deck_over` — waits for the frame bar of the level above | trade / method |
| how LONG each piece's slot is | `schedule_author.js:1489` `SG.computeSchedule(…)` → `cpm_schedule.js` (the old solve, kept for durations; §Q.66 "NOT deleted") | geometry + crews |
| which ONE thing holds a piece | `cpm_schedule.js:235` `designatedSupport` (bearing-below, else embedded, else carrier-above); `support_sweep.js:403` delegates to it | geometry / contact |
| the LOAD PATH card in the bake | `viewer/lp_build.js:180` (contactGraph + designatedSupport) → `lp_hud.js:619` "each layer rests on the one below it, as the 4D order built them" | geometry / contact |
| the Gantt lock gate | `verifyGanttIntegrity` reads the same election (§Q.66) | geometry / contact |
| is the result right? | `scripts/crawl_node_copy.js` / `product_judge.js` truths: onNothing · beforeFloor · beforeWall · beforeFrame (+ early, nopath) | geometry, on true boxes |
**The tension (I = our reading, from the rows above):** since #3389 / #3404 the build ORDER comes from what a piece IS (trade: method × location), but the
DURATION, the LOAD-PATH explanation, the lock gate and the JUDGE still come from what a piece TOUCHES (geometry). Two models of one building live side by
side. The bake's card says "as the 4D order built them" — true only where the trade order and the geometric chain agree, which the judge checks (Terminal on
the CPU judge: onNothing 0 · beforeFloor 0 · beforeWall 0 · beforeFrame INCONCLUSIVE · early 5 · nopath 1,363). §Q.66's own next step names the way out —
"durations straight from `installSecs` / crew, and a lock gate judged by the crawler's truths. That is a design step with its own spec, not a deletion."
Open for a developer: (1) that spec; (2) `hungOf` (§Q.60, hung work after its hanger) is SPEC ONLY — not on main (grep 2026-12-11); (3) insulation's place.
**Film form (proposal):** a 2-minute chapter appended to Part 4 — the snip on the left, the real code lines on the right (a code-editor card per owner),
the map as a table card, the tension as two columns ("what it IS" / "what it TOUCHES"), ending on §Q.66's open design step.
**The third model — red1's shim-anchor insight, and his doubt** (red1, 2026-12-11, verbatim: *"i think our last idea i given as my own insight is
shim-anchor relationship to host (again, i am feeling doubtful if this is the magic wand)"*). What the record measured (MI, origin/master):
- §SHIM-FACING (9 Nov): the shim face as a DIRECTION alone "fixes ~0" — the carrier stayed scheduled later by the phase order, and the mined `rule_shim`
  rows cover few classes (terminal_rules 17 rows, 5 with a class key; duplex_rules 15, 3).
- §Q.33 (19 Nov): the model — each element as shape + shim faces + NEEDS (bears-on-top · hangs-below · fixes-on-side · opening-accepts · ground) meeting a
  host's OFFERS; "Bond = agreement", "Bond beats phase". Three sandboxes "proved the relation and failed on the big-bang".
- §Q.37 (20 Nov): shipped report-first — S1 bond table #3353, S2 persisted #3354, S3 as ADDED carriers (#3359/#3360), S4 as a second carrier #3358; S5
  (renderer hold, lock gate, load-path film read bonds) and S6 (mesh faces) NOT done. Prior art quoted there: physical relationships are one of FOUR
  sequencing factors beside trade interaction, access and regulation (Echeverry, Ibbs & Kim 1991); rule-based BIM sequencing "still require[s] hard-coded
  sequencing rules … unable to cover undefined rules" (CIB W78 2021).
- §Q.60 (22 Nov): for the 21 hung pieces left, "the shim-anchor table names NO host for 19" (pipe fittings, duct taps, valves: unanchored or no row) and a
  DIFFERENT host for 2.
- Then method × location (22 Nov, from the trade, not from bonds) moved the product most: better 48 · worse 1 · same 26 on nine buildings.
**I (our reading):** not a wand on its own — its answers depend on hosts the files do not author (IFC states fills/voids, not "fixed to"), and the small parts
that hang have no row. But it is the right SHAPE for the geometry side of the tension above: one two-sided "fixed to, by which face" relation could replace
the election (`designatedSupport`) as the single explainer / lock-gate / judge input (stage S5), while the trade keeps the order. Left open, as the film does.
## §V2 SOLUTION-ORIENTED (red1, 2026-12-11, verbatim: *"yes but did BOM concept in any way helped? - review the film with this so it is more solution
oriented"* — "yes" = build the §DEV CUT chapter)
**Did the BOM concept help? Yes — wherever the file still carried the parent → child link** (CLAUDE.md BOM PRINCIPLE: "one parent, N children … each level
atomic"). MI, origin/master:
| row | the BOM at work | measured | source |
|---|---|---|---|
| B1 | stairs go up with the frame (stair parts with their stair) | "Played-layer out of order 3 → 1 (Duplex 2 → 0)" | MI §Q.25.1, bim-ootb #3305 |
| B2 | a curtain wall's glass never before its OWN frame (`rel_aggregates` parent) | `methodRank` "a panel never goes in before the first member of ITS OWN curtain wall" | schedule_author.js (code) |
| B3 | parts take their assembly's rule (`assemblyRule`) — curtain-wall check after carrying the pairs | "HHS INCONCLUSIVE → PASS (2,096 children, 0 still Superstructure); Clinic INCONCLUSIVE → PASS (699, 0)" | MI §Q.33.11, #3344 |
| B4 | insulation goes with the pipe it wraps (lagging = child of the pipe) | v1–v3 rejected by the gates, "v4 … **0** played midair" on LTU | MI §Q.49.1, #3375 |
| B5 | the link is in the source, lost in extraction | "`rel_aggregates` absent in 4. The SOURCE IFCs carry them … Missing = an extraction step, not data" · "`rel_aggregates` is the one fact that changes outcomes" | MI §Q.33.10 |
| B6 | where the BOM fails: a parent too big to order its children, or a parent dropped | "Relay = one unit makes units up to 69,931 pieces — not an order" · one building: "every parent … is absent" (children present) | MI §Q.33.10, §Q.33.11 |
**CORRECTION to v1 card 14:** v1 said "Where pipe insulation belongs in the order is undecided" (from MI:5199, §Q.44). It was decided and SHIPPED the same
day (§Q.49.1, #3375, B4). v2 replaces it with what is really open: any model dropped in = UNPROVEN, and the small hung parts with no host (§Q.60: 19 of 21).
**v2 arc (solution-oriented):** cards 0–12 as v1 (the problem) → **WHAT WORKED:** 13 method × location · 14 the BOM: parts go with their parent (B1, B2,
B4) · 15 carry what the file already knows (B3, B5, B6) · 16 judge the real product, on true boxes (U11, U12) → **FOR A DEVELOPER (§DEV CUT):** 17 the
Terminal bake snip, the load-path card · 18 who decides what — IS vs TOUCHES · 19 the next step (§Q.66) and the shim anchor (red1's insight, S1–S4
shipped, 19 of 21 unhosted) → 20 still open (corrected) · 21 outside us · 22 the recipe + the open question: "Order by what it is. Keep parts with their
parent. Check by what it touches. Carry what the file already knows." — can a language model nail it alone? · credits.

## §TRAIL + §WRIGHT (red1, 2026-12-11, verbatim: *"we can give a history trail of what we have tried and fail with reasoning path"* · *"perhaps we draw an
anlogy from plane making again.. early days science couldn't figure it out"*)
- **Trail** (two cards, every step a sources.log row): sort by height (bim-ootb ca1d65635) → "nothing before what it touches" 5,561 → 0 (#1301, 2026-08-11) /
  its test "dead since #1313, and judging the wrong copy" (#1321) → elect one support from shapes (§E) → the template "shipped, was witnessed, and was NEVER
  CALLED" (MI:37; BO "the template solved stacking → … → stacking returned") → D1–D8 "NOT zero" (MI status line) → shim face "fixes ~0" (§SHIM-FACING),
  full model "proved the relation and failed on the big-bang" (§Q.37) → hung piece behind its hanger "needs a cascade — a solver again" (§Q.60.1) → method × location.
- **Wright** (NASA Glenn, first-hand): "Their kite and glider experiments convinced them that the accepted value of the Smeaton pressure coefficient (.005) …
  was in error … a value closer to .0033" · "the data could not be applied to a wing with a very different geometry" (Lilienthal) · "The wind tunnel tests were
  conducted from September to December of 1901" · Langley (Wikipedia, secondary): "On the second attempt, December 8, the craft collapsed after launch and
  again fell into the river" · photo: John T. Daniels, 17 Dec 1903, Commons, public domain.

## §V2 RESULT (2026-12-11)
**Film:** `~/Videos/Another_Frustrating_Episode_4D_Scheduling_EN_v2_2026-12-11.mp4` (533.6 s, 26 cards, -16.8 LUFS) + phone copy `…_v2_phone.mp4`
(15,267,840 bytes). Cues `scripts/film_build_up/gen_cues_v2.py` → `cues_v2.json`; pictures `CUES=cues_v2.json python3 diagrams.py`; ASR `film_asr_v2.py`.
**Witnesses (logs/*_v2.log, read):** sources.log 0 "NOT FOUND" · `§DIAG_SYNC` 87 heard / 0 ESTIMATED, 22 pictures · `§DIAG_TEXT_OVERLAP` none ·
`§PANEL_OVERFLOW` none · decode 0 · black none · silence only into the credits · t == D · `§FILM_ASR_SUMMARY 24/24` · contact sheet 26 cards checked.
**Fixes from the witnesses:** "sort by height" heard "sought" → "order by height" · "a parent too big" heard "apparent" → "an assembly too big" · the
assembly step needs > 590 s (run without a time limit). Length 8:54 — over PLAYBOOK D's 4–7 min, by red1's asks (trail, analogy, BOM, developer chapter).

## §V3 REVIEW — the v2 script against "automated 4D is a prior-art field" (2026-12-11; review only, NOT built)
red1, verbatim: *"don't redo film yet but review the script if it needs to lay out the underlying 4D challenge as an automated process which is quite a
prior art"* · *"we are not aiming for perfection but good enough and versatile editable schedule"*.

### V3.1 §OUT, WIDER — rows read first-hand 2026-12-11 (abstract / help page; quotes verbatim; a row with no quote is NOT voiced)
| row | family | fact (verbatim) | source |
|---|---|---|---|
| O7 | tool: Navisworks TimeLiner | "apply predefined and custom-made rules to instantly attach tasks to objects in the model" · the planner's part: "It is a good practice to either use task names, which correspond to Selection Tree layers" · "attach each geometry item in the model to each task with the same name" | help.autodesk.com Navisworks 2016 "Use Rules to Attach Tasks" (GUID-2678DD24…) |
| O8 | tool: TimeLiner, checking | "The rules will be applied in order." · validation is by hand: "To validate tasks in your schedule, click the Tasks tab, right-click in the Task View, and use the Find context menu." | Navisworks TimeLiner 2023 "Apply TimeLiner Rules" (GUID-8BB32D17…) |
| O9 | tool: Bentley (ConstructSim Planner, the Synchro line) | "You can automatically link graphic elements to schedule tasks." · "the schedule needs to be set up so that tasks have information about the related graphic elements" · "put the corresponding level name (from your standards) in a column" | docs.bentley.com ConstructSim Planner CONNECT U5 "Automatic Task Linking" (Synchro 4D wiki "auto-matching" redirected off-host — not read) |
| O10 | research review (rules / CBR / ML) | prior work grouped as "manually predefined activity sequencing rules", "case-based reasoning CBR methods", and "learning sequencing logic from existing data using machine learning" · "these methods do not scale to real projects as they still require manual generation of work templates and do not intuitively account for all project constraints" · rule-based: "unable to cover undefined rules" | Jung, Amer, Golparvar-Fard, "A systematic review on the requirements on BIM maturity and formal representation of sequencing knowledge for automated construction scheduling", CIB W78 2021 (PDF read via pdftotext) |
| O11 | research: ontology + genetic algorithm | title only: "Automatic generation of BIM-based construction schedule: combining an ontology constraint rule and a genetic algorithm" — Wu & Ma, ECAM 30(10), 2022 (abstract blocked 403; NAME ONLY, no claim voiced) | structurae.net record |
| O12 | LLM + verifier | "an LLM is paired with a complete set of sound verifiers that validate its output, re-prompting it if it fails" · "significant performance gains" across four scheduling domains · position paper: "auto-regressive LLMs cannot, by themselves, do planning or self-verification" | Gundawar, Valmeekam, Verma, Kambhampati, arXiv 2411.14484 (Nov 2024); Kambhampati et al., arXiv 2402.01817 (ICML 2024) |
| O13 | LLM writes the model, a planner solves | NL2Plan "uses an LLM to incrementally extract the necessary information from the short text input", "finally solved by a classical planner"; "outperforms directly generating the files with an LLM+validator combination" · survey: LLMs "often struggle with long-horizon planning problems requiring structured reasoning" | Gestrin, Kuhlmann, Seipp, arXiv 2405.04215 (2024); Tantakoun, Zhu, Muise, arXiv 2503.18971 (2025) |
| O14 | LLM in construction scheduling | CONSTRUCTA: "integrating construction-specific knowledge through static RAG"; "+79.1% in dependency analysis" — "on proprietary data" · AI-Driven 4D BIM: "restricts the language model to reasoning tasks while delegating all output generation to a deterministic engine"; "has not yet been tested on large-scale projects" | Zhang & Yang, arXiv 2502.12066 (2025); Delgado (Univ. of Houston), Project Production Institute journal vol. 9, page dated 29 Jul 2026 |
| O15 | physics check of LLM building | BuildArena benchmarks LLM construction with "a 3D Spatial Geometric Computation Library"; "their construction competencies remain largely unevaluated" — a benchmark, NOT a 4D scheduler; no paper found that checks an LLM-made 4D schedule against physics | Xia et al., arXiv 2510.16559 (ICML 2026); search 2026-12-11, nothing found |
| O16 | "industry compliant" = DCMA 14-point | "helps the Department of Defense evaluate schedules to see whether they are well-built and adhere to best practices" · logic "should not exceed 5%" · high float "> 44 working days" · high duration "should not exceed 5%" | Deltek Acumen 8.11 help, "DCMA 14-Point Assessment Metric Descriptions" (same source as MI §Q.23.2) |
Not read (named only, do not voice): Shakharov, Beach & Rezgui 2025 systematic review, OTMCJ 17(1) — Cardiff PDF 403. Fuzor / ACC: not searched
this pass (earnest-effort scope, `feedback_calibrate_research_depth_to_scope`).

### V3.2 VERDICT — yes, v2 under-lays the challenge as an automated process
v2 shows the field in three narrow cards (3 the human answer, 4 linked by hand, 5 rules) and then cuts to our own struggle. A viewer leaves thinking
we fought a new problem alone. The record says the opposite: **automated 4D is a pipeline the field has named and worked on for forty years**, and
every stage has prior art. What v2 lacks is that pipeline as one picture, with who does each stage today:
| stage | what it asks | the tools today | research | ours (record) |
|---|---|---|---|---|
| 1 work packages | which tasks exist? | the planner's schedule (P6 / MS Project) | templates, CBR, ML (O10) | method × location (U14) |
| 2 link | which element is in which task? | rules on names/levels the PLANNER must code into the model (O7, O9) | ontology (O11) | from the file: class, storey, BOM parent (B1–B5) |
| 3 sequence | what goes before what? | the planner | rules, topology/gravity, GA (O4, O10, O11) | trade order + "nothing before what holds it" (U14, U8) |
| 4 durations, crews | how long? | the planner | GA / optimisation (O11) | install time × crew (§Q.18, §Q.66) |
| 5 check | is it a proper schedule? | DCMA scorers (O16); 4D review by eye (O8) | constructability / stability (O4) | the judge on true boxes + DCMA gate 14 (U11, U12) |
| 6 edit | can the planner fix it? | the planner edits in P6 | — | the Gantt editor gates 9–13 (MI §Q.19) |
**The point the film can make that the mainstream has not:** the tools automate stage 2 only after a person has coded the model, and leave 1, 3
and 4 to the planner; the research automates 3 but "still require[s] manual generation of work templates" (O10); the new LLM work splits the job —
the language model proposes, a checker or planner decides (O12–O14). **That split is our witness doctrine, arrived at from the other side**: our
trail (U4 "a schedule built to satisfy a predicate satisfies it", U11 "solver and judge share the same wrong box", U12 a copy, not the product) is
the field's LLM-Modulo lesson measured on a real building — what happens when the verifier is NOT sound. No paper found that grounds an LLM-made 4D
schedule in a physical check (O15). Our record is a worked case of exactly that.

### V3.3 THE CLOSURE — red1's own target, and where the record stands against it
Target (red1, three times): *"good enough if not perfect"* (§Q.20, 18 Nov) · *"valid from engineers POV"* (§Q.17) · *"not aiming for perfection but good
enough and versatile editable schedule"* (today). So the definition of done is NOT zero defects; it is three checkable things, each already a gate:
| done = | measured by | state in the record (re-grep into sources.log before voicing) |
|---|---|---|
| a site engineer would accept the order | the product judge on true boxes (onNothing · beforeFloor · beforeWall · beforeFrame) | Terminal CPU judge: onNothing 0 · beforeFloor 0 · beforeWall 0 · beforeFrame INCONCLUSIVE (§DEV CUT); method × location better 48 / worse 1 / same 26 |
| a schedule an auditor accepts | DCMA 14-point, gate 14 (#3307) | logic 0 % on all seven (#3315); check 8 (high duration) PASS on all seven (MI §Q.29 line 4343) |
| a planner can fix what is wrong, safely | the editor gates 9–13 + live JSON witness (#3308) | needle, one commit pipeline, undo 9 of 9 edit kinds, reorder, linked shift — GREEN 13/13; JSON L0–L5 PASS in CI |
**So the closure line is:** *the machine drafts, the checks guard, the planner finishes.* That is what the tools leave to the planner anyway (O7–O9)
— we give him a draft order and a Gantt he can drag, where the old tools give him a blank one. Still open, stated as the road: any model dropped in
= UNPROVEN (22 unseen tried, §Q.21.2); the editor never driven by a real pointer (§Q.19.15 item 1); §Q.66's design step (durations from install time,
locks by the crawler's truths); the shim anchor at S5 where the file carries the host (§Q.60: 19 of 21 hung parts have none).

### V3.4 CARD PLAN (proposed; target ≤ v2's 8:54 — the pipeline replaces cards, it does not add a chapter)
- **Cards 3–5 (human answer · linked by hand · rules) → two cards:** **"THE PIPELINE"** — the six stages as one lane drawing, each stage coloured by
  who does it today (planner / tool / research); CPM 1959 + PLANEX 1987 stay as its first line (O1, O2). **"WHAT THE FIELD AUTOMATED"** — TimeLiner and
  Bentley link only by names the planner codes (O7, O9); the research's three families and where they stop (O10).
- **Trail cards (I, II): unchanged words**, plus a small stage tag on each step (height sort = stage 3 rule; support election = stage 3 topology;
  template = stage 1 template; shim anchor = stage 2 relation; method × location = stage 1+3 by trade; the judge = stage 5).
- **Card "Outside us" → "The new hybrids":** keep Mihić & PlanBench, add LLM-Modulo (O12) and the reasoning/deterministic split (O14), ending:
  "the language model proposes; a checker decides — if the checker is sound." Then cut to the predicate card's lesson in one line.
- **New closure card "GOOD ENOUGH, AND EDITABLE"** before the recipe: the three-row done table of §V3.3, red1's line as the kicker quote.
- **Recipe card:** keep the four lines, add the fifth: "And leave the last word to the planner." Keep the last voiced line: "Then can a language
  model ever nail it alone?" — answered once, from the field, not from us: "Not by itself, the planning researchers say (O12). With a sound
  checker, and a planner's hand, it is good enough. That is where we stand."
- **Cut to stay ≤ 8:54:** amnesia card folded into trail II (one line), Wright card voice trimmed by one sentence.
- **Build checks owed (v3):** every O7–O16 quote added to `sources.sh` as a grep on a saved copy of the page/abstract (`~/Videos/film_assets/
  build_up/pages/`) → 0 "NOT FOUND"; the §V3.3 numbers re-grepped from MI on origin/master; `§DIAG_SYNC`, `§PANEL_OVERFLOW`, `§FILM_ASR_SUMMARY` as v2.

### V3.5 THE FRAME — "another holy grail" (red1, 2026-12-11, verbatim: *"in a way this is another holy grail - given all the IFC data, what is stopping
to automate a construction schedule?"*)
This becomes the film's spine question (title card or the pipeline card's kicker), and links it to film 4 ("Finding the Holy Grail of ERP"). The
record's answer, row by row — what the IFC file carries and what a schedule needs:
| a schedule needs | in the IFC file? | record |
|---|---|---|
| WHAT is built, and WHERE | yes — classes, shapes, storeys | (extraction) — but storeys were not extracted on two buildings until §Q.36 |
| which part belongs to which whole | yes, as `rel_aggregates` — and lost in OUR extraction on 4 of 8 | B5 (MI §Q.33.10) |
| what HOLDS what | **no** — "IFC has no vertical support relation. Any building, any schema." · "'Stands on' is never authored; it must be computed." | U8 (BO:90, 100) |
| what a small part is FIXED TO | mostly no — "the shim-anchor table names NO host for 19" of 21 hung parts | §Q.60 |
| what must be built FIRST | **no**, and not the same question: "'What carries load' and 'what must be built first' are different questions." | U8 (BO:114–115) |
| the other three of the four sequencing factors — trade interaction, access, regulation (physical relations are only ONE of four) | no | Echeverry, Ibbs & Kim 1991, as cited in MI §Q.37 (read first-hand before voicing) |
| how long, by which crew | no — rates come from outside (a Spon's row for concrete beams) | §Q.18 |
| examples to learn from | "no large corpus of 'IFC element → construction task sequence' examples in any LLM's training data … the mapping isn't textual, it's physical" | U16 (GEN:25) |
**So the answer the film gives:** the file is a full description of the FINISHED building and says almost nothing about the BUILDING OF IT — what holds
what, what is fixed to what, who does it, how long, in what access order. Everything a schedule needs beyond "what and where" is computed, borrowed
from trade practice, or left to a planner — which is exactly where the tools stop (O7–O9) and the research stops (O10). That is why it is a grail, and
why "good enough, checked, and editable" (§V3.3) is the honest closure rather than "solved". Not checked this pass (do not voice): how often design
IFCs carry `IfcTask` / `IfcWorkSchedule` at all.

## §V3 BUILD RESULT (2026-12-11)
**Film:** `~/Videos/The_Dilemma_Of_Ordering_A_Schedule_EN_v3_2026-12-11.mp4` (707.2 s, 29 cards, -16.8 LUFS) + phone copy `…_v3_phone.mp4` (20,037,141
bytes, 1280 wide, crf 25). Title spelled "Dilemma" (red1 typed "Dilema"). Opener = the Mr Bean clip, unchanged.
**Rebuild:** `bash sources.sh > logs/sources.log` → `python3 figures.py > logs/figures.log` → `python3 gen_cues_v3.py` → `PY voice.py cues_v3.json $W` →
`PY voice_asr.py $W` → `python3 diagrams.py title grail pipeline tools field hybrids report closure recipe` (the other pictures are v2's, same voice) →
`python3 train.py cues_v3.json <out>` (> 590 s: run in the background) → `bash film_checks.sh <out> logs/train_v3.log <sheet>` → `PY film_asr_v3.py <out>
logs/train_v3.log`; `W=TRAIN_WORK=~/.cache/film_build_up_work`, `PY=~/.local/share/film_narration/venv/bin/python`.
**Loose literature, sorted (all now first-hand in sources.log, 0 "NOT FOUND"):** Shakharov, Beach & Rezgui, OTMCJ 17(1) 2025 (reference-global
abstract: "limited adoption of automated scheduling") · Wu & Ma, ECAM 2022 (Crossref abstract, credits only) · Echeverry, Ibbs & Kim 1991 — its own
abstract is not on Crossref / ASCE 403; the four factors are quoted from Jung et al. 2021, which cites it ("physical relationships, path interference,
trade interactions, and code regulations"), and voiced as such · NL2Plan, LLM-Modulo, Kambhampati 2024, Delgado 2026 (arXiv API / page) · Bentley Synchro
"auto matching" KB is JavaScript-only — DROPPED (ConstructSim Planner help used instead) · the open question in §V3.5 is now MEASURED: `§S_IFC files=128
task=0 schedule=0 sequence=0` (every IFC on this disk, unique by content; counts only, no file names voiced).
**New cards (graphics):** 3 ANOTHER HOLY GRAIL (IFC file → finished house; what ✓ where ✓; four ✗ needs; the 128-file count) · 4 the six-step pipeline
(1959 critical path, 1987 PLANEX, model in → schedule out) · 5 what the tools automate (name-matched links; unmatched ✗; the planner) · 6 what the research
automates (three families, the brick wall of hand-made templates, the four 1991 reasons, the 2025 gauge) · 24 the new hybrids (model proposes → checker
decides → plan; sent back on fail; checker becomes "our witnesses", then "itself wrong?") · 25 OUR REPORT CARD — a house built part by part, each part a
grade: foundation ✓ tasks from the model · frame ✓ the order, better 48 / worse 1 · roof ✓ auditors' test (DCMA logic 0 %, no task too long, all seven) ·
door ✓ edit, undo 9 of 9 · walls ◐ half up with scaffold, durations from crew rates, one Spon's row unchecked · extension ✗ in dashes, any model unproven ·
a hung valve ✗ "?", 19 of 21 with no host · 26 GOOD ENOUGH, AND EDITABLE (red1's line; drafts → checks guard → planner finishes; blank page vs checked
draft) · 27 recipe with a fifth line "leave the last word to the PLANNER", ending "what would make the checker sound?".
**Witnesses (logs/*_v3.log, read):** sources.log 0 "NOT FOUND" (v2 lines unchanged) · `§DIAG_SYNC` 66 heard / 0 ESTIMATED on the 9 new/changed pictures ·
`§DIAG_TEXT_OVERLAP` none · `§PANEL_OVERFLOW` none (after 3 fixes) · decode 0 · black none · silence only into the credits · t == D · `§FILM_ASR_SUMMARY
27/27` · contact sheet 29 cards checked (four layout faults fixed before the render: grail house, tools caption vs chip, brick wall past the edge,
last gantt bar on its label).
**Fixes from the witnesses:** "writing the construction schedule" heard "riding" → "making" · "the dilemma: a building" heard "the dilemma of building" →
"That is the dilemma. A building, …".
**Length:** 11:47 (v2 8:54 + the field, the grail, the hybrids, the report card, the closure). If red1 wants it shorter, the cut list in order: AMNESIA
(13), the Wright card's Langley line (15), FOR A DEVELOPER × 3 (20–22) as a separate developer cut.



## §V3.1 RESULT (2026-12-11) — an illustration on every text-heavy card
red1, verbatim: *"much better but make all fully text only slides to have good illustration like the rest"*. Same voice, same cues (`cues_v3.json`); only
pictures changed (`diagrams.py` v3.1 block): THE TRAIL I/II — a pictogram per try (a pipe hung under a slab marked "1st"; a flat-lined test wired to a
copy; a wall standing on a pipe; a green grid with its plug pulled; D1–D8 bars falling short of 0; a pipe on its hanger, "?"; dominoes for the cascade) ·
AMNESIA — a bookshelf with the owned answer glowing, a figure walking past with a "?" cloud · CARRY — a curtain wall whole (source), its glass loose with
no frame (our DB), whole again (patch) · WHO DECIDES WHAT — the table narrowed, beside it "what it IS" (a wall with its tag) and "what it TOUCHES" (a beam
on a column, contact spark) · THE NEXT STEP — a slab, a pipe fixed to its hangers ✓, a valve with no hanger "?" · BUILD UP PROPERLY — four storeys rising
on "simple", ticked floor by floor · THE RECIPE — an icon per rule (tag, parent tree, touching boxes, file, planner). Credits stay text.
**Witnesses (logs/*_v31.log, read):** `§DIAG_SYNC` 39 heard / 0 ESTIMATED · `§DIAG_TEXT_OVERLAP` none · `§PANEL_OVERFLOW` none · decode 0 · black none ·
silence only into the credits · t == D · `§FILM_ASR_SUMMARY 27/27` · 707.2 s, -16.8 LUFS · phone copy 20,205,529 bytes. Preview fixes before the render:
a label past its box, dominoes past their box, the storeys off the bottom, a label across a hanger rod, floors not finished by the card's end.
\n