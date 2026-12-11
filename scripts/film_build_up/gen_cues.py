#!/usr/bin/env python3
# ⚠ DO NOT REMOVE — Scope: prompts/FILM_4D_WHY_HARD.md §SCRIPT v1 ("Another Frustrating Episode Getting AI to Understand 4D Scheduling", How Does AI
# Think? Part 4). Writes cues_v1.json. Every number/date/quote from figures.M (= logs/sources.log) — none typed here. Respellings in pron only.
import json, os, re
from figures import M, words, about, point
P = os.path.expanduser('~/Videos/film_assets/build_up/'); PD = os.path.expanduser('~/Videos/film_assets/build_up_pd/')
OFFW, GREY = '#F3EEE8', '#8a94a6'
def video(p, ss=0, t=None): return {'type': 'video', 'path': p, 'ss': ss, 't': t}
def text(lines): return {'type': 'text', 'lines': lines}
PRON = {'IFC': 'I F C', '4D': 'four D', 'DuPont': 'Du Pont'}
TB = M['true_box']; low = min(TB.values())
cards = [
 dict(kicker='MR BEAN', headline='"Giving Order to Army Cadets"', media=video(PD + 'bean_cadets.mp4'),
      source='Back to School Mr Bean (Tiger Aspect), via the official Mr Bean channel, youtube.com/watch?v=ChlNVNbWCHs · third-party clip, credited'),
 dict(kicker='HOW DOES AI THINK?  ·  PART 4  ·  ANOTHER FRUSTRATING EPISODE', headline='Getting AI to Understand 4D Scheduling', source='', hold=3.0, slide=0.35, media=video(P + 'p_title.mp4'),
      say=['F: They followed every order.', 'M: Just not in the right order. This is our 4D: the building, put up in time, by the AI.']),
 dict(kicker='26 AUG – 22 NOV 2026  ·  !*#*@^$!', headline='what I said along the way', media=video(P + 'p_blurbs.mp4'),
      source='red1, verbatim: prompts/4D_MODEL_INTEGRITY.md (the 26 Aug block, §Q.52, §Q.56)',
      say=['F: Was it really that bad?', 'M: Some of it is not printable. All of it is in the log.']),
 dict(kicker='1959  ·  1987', headline='the human answer', media=video(P + 'p_human.mp4'),
      source='Kelley & Walker, "Critical-Path Planning and Scheduling", 1959 Eastern Joint Computer Conference · Hendrickson et al., CONSTRUCTION PLANEX (ISARC 1988, CMU)',
      say=[f'M: Ordering a build is an old problem. In nineteen fifty-nine, the paper that gave us the critical path wrote: {M["o1"]}.',
           f'M: By nineteen eighty-seven, a program at Carnegie Mellon planned the digging, and the steel or concrete frame, of buildings from {M["o2"]} storeys.']),
 dict(kicker='TODAY', headline='linked by hand', media=video(P + 'p_hand.mp4'),
      source='Navisworks TimeLiner help: "Attach objects in the model to tasks" · Autodesk University, Express 4D Simulation with Dynamo (2021)',
      say=['M: Most 4D tools today still ask a planner to attach each model part to its task, by hand.', 'M: One user wrote that a hospital of more than three hundred tasks became really complicated to link.']),
 dict(kicker='THE RESEARCH', headline='rules for automatic sequences', media=video(P + 'p_rules.mp4'),
      source='Kim, Park et al., "Framework for Automated Generation of Constructible Steel Erection Sequences …" (UNLV fac_articles/779)',
      say=['M: Researchers write the knowledge down as rules: lower columns before upper ones, steel erected in an order that stays stable.',
           'M: One study found that no method properly used the relations between elements to keep a 4D model stable during installation.']),
 dict(kicker='18 NOV 2026', headline='our ambition', media=video(P + 'p_ambition.mp4'),
      source='prompts/4D_MODEL_INTEGRITY.md §Q.20: "any model dropped into it, will get a good enough … 4D/5D" · "any model dropped in | UNPROVEN."',
      say=['M: Our aim was bolder: drop in any model, and get a good enough 4D by itself, no linking by hand.', 'M: Our own record still writes one word beside it: unproven.']),
 dict(kicker='THE FIRST WALL', headline='the file never says what holds what', media=video(P + 'p_wall.mp4'),
      source='prompts/BIMEYES_STRUCTURAL_ORACLE.md: "IFC has no vertical support relation. Any building, any schema." · "The building never wrote down what holds what."',
      say=['M: The first wall we hit: the file never says what holds what. There is no stands on relation in IFC, in any building.', 'M: So it has to be worked out, from the shapes.']),
 dict(kicker='SIX GUESSES', headline='all of them wrong', media=video(P + 'p_guesses.mp4'),
      source='prompts/4D_MODEL_INTEGRITY.md §E, the table of proxies measured wrong',
      say=[f'M: So the AI guessed. A pipe carried a wall. A {point(M["riser_m"])} metre riser carried everything above it. Every pipe hung from a ceiling looked like it was floating.',
           f'M: {words(M["glass"]).capitalize()} glass panels became load bearing. And a duct bend {about(M["duct_m"])} metres up counted as standing on the ground.']),
 dict(kicker='20 – 22 NOV 2026', headline='green, and wrong', media=video(P + 'p_green.mp4'),
      source=f'prompts/4D_MODEL_INTEGRITY.md: gates GREEN {M["gates"]}/{M["gates"]} · §Q.52 true boxes, 7 buildings, 0 → {min(TB.values())}…{M["worst"]:,} · §Q.56 "judged a node COPY"',
      say=[f'M: By November, all {words(M["gates"])} checks were green, and nothing floated on seven buildings. Then I said: it is still horrible.',
           f'M: Measured where the elements are really drawn, the floating count went from zero to between {words(low)} and {words(M["worst"])}.',
           'M: The solver and the judge shared the same wrong box, so they agreed with each other. And the checks were judging a copy, not the product.']),
 dict(kicker='26 AUG 2026', headline='a predicate', media=video(P + 'p_predicate.mp4'),
      source=f'prompts/BIMEYES_STRUCTURAL_ORACLE.md: "{M["u4"]}"',
      say=[f'M: One line in our notes says it all: {M["u4"]}', 'F: Like the phone, passing its own tests.', 'M: The same lesson, one floor up.']),
 dict(kicker='AMNESIA', headline='rebuilding what it already owned', media=video(P + 'p_amnesia.mp4'),
      source='prompts/4D_MODEL_INTEGRITY.md §G.0 / §I: re-derived "four times in one session, and a fifth happened the day after" · SEQUENCE_DEFAULT "RE-TYPED SEVEN TIMES"',
      say=['M: And it kept forgetting. Our code already owned the answer to what supports what, and fresh sessions wrote it again, five times. One list was typed out seven times.',
           'F: Why?', 'M: Each session starts with no memory. It rebuilds instead of finding.']),
 dict(kicker='22 NOV 2026', headline='"Build up properly."', media=video(P + 'p_properly.mp4'),
      source='red1, prompts/4D_MODEL_INTEGRITY.md §Q.57: "I cannot afford to give further rulings. … The issue is simple. Build up properly."',
      say=[f'M: On the twenty-second of November I said: I cannot give any more rulings. {M["u13"]}']),
 dict(kicker='22 NOV 2026', headline='method × location', media=video(P + 'p_method.mp4'),
      source=f'4D_MODEL_INTEGRITY.md §Q.59 "METHOD x LOCATION, as the industry does" · better {M["better"]} worse {M["worse"]} same {M["same"]}, {M["nine"]} buildings · bim-ootb #3389, #3404 (−{M["deleted"]})',
      say=['M: The turn came from the trade, not from geometry: order the work by method and by location, the way site planners already do. Nothing is ordered by which boxes touch.',
           f'M: Judged on {M["nine"]} buildings, it was better {words(M["better"])} times, worse {"once" if M["worse"] == 1 else words(M["worse"]) + " times"}, and the same {words(M["same"])} times. And {words(M["deleted"])} lines of the old order code were deleted.']),
 dict(kicker='STILL NOT A GUARANTEE', headline='what stays open', media=video(P + 'p_open.mp4'),
      source='prompts/4D_MODEL_INTEGRITY.md: "Not decided here (owner): where pipe / duct INSULATION is filed" · "any model dropped in | UNPROVEN."',
      say=['M: It is still not a guarantee. Where pipe insulation belongs in the order is undecided. And for any model you drop in, it is still unproven.']),
 dict(kicker='OUTSIDE US', headline='the same wall', media=video(P + 'p_outside.mp4'),
      source='Mihić & Vilibić, Buildings 16(22):4570 (2026) · PlanBench, arXiv 2206.10498 (2022) · "LLMs Still Can\'t Plan", arXiv 2409.13373 (2024)',
      say=['M: Others hit the same wall. In a study this year, a language model drafted construction process maps three times from the same input. Three quarters of the steps came back, but only a third of what must come before what.',
           'M: On planning puzzles, stacking blocks in order, the researchers found language models fall quite short. A newer reasoning model did far better, and is still far from saturating it.']),
 dict(kicker='THE OPEN QUESTION', headline='is build order a language problem?', media=video(P + 'p_question.mp4'), hold=3.0,
      source=f'docs/4DGenerator.md: "{M["u16"]}" · §: every number in this film is a log line (scripts/film_build_up/logs/sources.log)',
      say=[f'M: Our own notes end with a doubt: {M["u16"]}.', 'F: Then can a language model ever nail it alone?', 'M: That is the question we leave you with.']),
 dict(kicker='CREDITS', headline='Sources', hold=9.0, source='Voices: Kokoro (synthetic) · Words: Redhuan D. Oon · every date and number: scripts/film_build_up/logs/sources.log',
      media=text([['Back to School Mr Bean (Tiger Aspect) · third-party clip via the official Mr Bean channel', 20, OFFW],
                  ['Kelley & Walker 1959 · Hendrickson et al. (CONSTRUCTION PLANEX) · Autodesk Navisworks help, Autodesk University', 20, OFFW],
                  ['Kim, Park et al. (UNLV) · Mihić & Vilibić, Buildings 2026 · PlanBench 2022, 2024', 20, OFFW],
                  [f'our 4D lane: {M["commits"]} commits, {M["first"]} to {M["last"]} · 4D_MODEL_INTEGRITY.md · BIMEYES_STRUCTURAL_ORACLE.md', 20, OFFW],
                  ['drawings illustrate mechanisms, not screenshots · the two voices are synthetic', 20, GREY]])),
]
for c in cards:
    if c.get('say'): c['pron'] = {k: v for k, v in PRON.items() if any(k in l for l in c['say'])}
json.dump({'_note': 'generated by gen_cues.py — edit that, not this', 'cards': cards}, open(os.path.join(os.path.dirname(__file__) or '.', 'cues_v1.json'), 'w'), indent=1)
nw = sum(len(l.split(':', 1)[1].split()) for c in cards for l in c.get('say', []))
print(f'§CUES cards={len(cards)} voiced={sum(1 for c in cards if c.get("say"))} words={nw}')
for i, c in enumerate(cards): print(f'§CUE {i} "{c["kicker"]}" — {c["headline"]}')
