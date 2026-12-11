# ⚠ DO NOT REMOVE — Scope: film "How Does AI Think? Part 4" (working title) — why our vibe-coded 4D cannot yet GUARANTEE a proper construction order:
# the challenge in the real world, at the algorithm level, what others have done, and why the AI finds it hard. Sequel to Part 3 (prompts/FILM_BLIND_SPOT.md,
# the phone walk). FILM STYLE 2 (prompts/FILM_NARRATION.md ▶ PLAYBOOK D), story method prompts/FILM_VIBE_TO_WITNESS.md §PLAYBOOK. Builder (when built): copy
# scripts/film_blind_spot/ (v2 graphics kit). Read the log after every run; a beat is voiced only from a § line or a sources.log row. History only on the cards.

## ▶ RESUME HERE
**STATUS (2026-12-11): spec v0 — the ask, the outside rows (summaries, to be read first-hand before voicing), our-lane rows mined (§OURS) from
`prompts/4D_MODEL_INTEGRITY.md` + `prompts/BIMEYES_STRUCTURAL_ORACLE.md`. Next: red1 on §ARC (opener + title), then §SCRIPT v1.**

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
