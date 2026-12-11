#!/usr/bin/env python3
# ⚠ DO NOT REMOVE — Scope: prompts/FILM_WHAT_GOES_BACK_OUT.md §SCRIPT v2 (film 9 "The Hardest Part of the Trilogy" / What Goes Back Out). Writes cues_v1.json
# for voice.py/train.py. Every voiced line traces to a §ROWS row; EVERY number/date from figures.M / figures.D (= logs/sources.log) — none typed here.
# Respellings live in pron only; subtitles keep the written form. Read the §CUES line after a run.
import json, os, re, datetime
from figures import M, D, words, about, mon
P = os.path.expanduser('~/Videos/film_assets/what_goes_back_out/'); PD = os.path.expanduser('~/Videos/film_assets/what_goes_back_out_pd/')
OFFW, GREY = '#F3EEE8', '#8a94a6'
def video(p, ss=0, t=None): return {'type': 'video', 'path': p, 'ss': ss, 't': t}
def text(lines): return {'type': 'text', 'lines': lines}
PRON = {'SQLite': 'S Q Lite', 'OpenCascade': 'Open Cascade', 'ERP': 'E. R. P.', 'IFC': 'I F C', 'PWA': 'P W A', 'Chili3D': 'Chili 3 D', 'ArchiCAD': 'Archi CAD'}
no_code = 'no code' in M['e4_status']
TODAY = datetime.date.fromisoformat(M['date'])
YEAR_SAID = {2023: 'twenty twenty-three'}   # a year is said as a year, not as a number
cards = [
 dict(kicker='2024  ·  3 BODY PROBLEM', headline='Netflix, season 1, episode 5', media=video(PD + 'three_body_ages.mp4'),
      source='Netflix, "The San-Ti Explain how they Stop Science on Earth" (youtube.com/watch?v=caxiX38DK68) · third-party clip, credited'),
 dict(kicker='BIM-OOTB  ·  A SHORT FILM', headline='The Hardest Part of the Trilogy', source='', hold=3.0, slide=0.35, media=video(P + 'p_title.mp4'),
      say=['M: The ERP, the Viewer, and now the Modeller. The hardest part of the Trilogy.']),
 dict(kicker='1863  ·  DON QUIXOTE', headline='tilting at windmills', source='Gustave Doré, Don Quixote Part 1, Ch. 8 (1863) · public domain, Wikimedia Commons',
      media={'type': 'still', 'path': PD + 'dore_windmills_VII.jpg', 'crop': '3096:1741:0:800', 'push': True},
      say=['F: Is the Holy Grail real? Can we really take on a giant like Revit?',   # red1's confirmed sentence (#1819)
           'M: Will he ever reverse engineer Revit? That is the Modeller. And this is how AI is helping us code it, in the same kernel as the other two.',
           'M: A PWA, local first: it installs from a link, and your work stays on your own machine.']),
 dict(kicker=f'{mon(D["G1"])}  ·  THE STRATEGY', headline='assemble and hand off', media=video(P + 'p_strategy.mp4'),
      source='prompts/MODELLER_MASTER.md §STRATEGY-ASSEMBLE-HANDOFF ("leave fine detail creative authoring to those models that users are familiar with")',
      say=['M: We decided early: fine design stays in Revit and ArchiCAD. People bring their models to us, and we assemble and hand off the rest.',
           'M: We take any object, and mould it further.']),
 dict(kicker=f'{mon(D["L1"])}  ·  LEARNED FROM OTHERS', headline=f'two engines in {words(round(M["l_minutes"]))} minutes', media=video(P + 'p_learned.mp4'),
      source=f'bim-ootb e4dfcf738 ({D["L1"].strftime("%H:%M")}, occt-wasm) · 4dd641635 ({D["L2"].strftime("%H:%M")}, FreeCAD planegcs, LGPL) · the rules: prompts/BONSAI_KERNEL_RESEARCH.md',
      say=[f"M: On one morning in June, the AI brought in two engines it did not write. OpenCascade, a solid modelling kernel, compiled for the browser. And FreeCAD's sketch solver, {about(M['l_minutes'])} minutes later.",
           'M: Its own rules said: we do not write a geometry kernel, and we do not lift code whose licence would bind us.']),
 dict(kicker='THE GRID ENGINE', headline='borrowed from ourselves', media=video(P + 'p_gridengine.mp4'),
      source='bim-ootb modeller/bonsai_gridmove.js ("Bonsai modeller adapter for the shipped Grid Kinematics engine") · viewer/grid_kinematics.js',
      say=['M: The grid engine came from our own viewer.', 'F: Even from yourselves?', "M: Learning from others includes learning from yesterday's self."]),
 dict(kicker=f'{mon(TODAY)}  ·  ALIEN CODE', headline='threading it again', media=video(P + 'p_alien.mp4'),
      source=f'bim-ootb origin/main, modeller/*.js: {M["a1_files"]} files, {M["a1_lines"]:,} lines · modeller/lib/kernel/occt-wasm.wasm {M["a1_mb"]:.1f} MB (sources.log §S_A1)',
      say=[f'M: {words(M["a1_files"]).capitalize()} files, {about(M["a1_lines"] / 1000)} thousand lines, and a {about(M["a1_mb"])} megabyte engine. I did not write them.',
           'M: Once again, I have to thread my way through code that is alien to me.', 'F: Then how do you do it?',   # 'How?' alone was heard "HELL" (voice_asr v1)
           'M: The same way as before. Not by reading every line. By reading its instruments.']),
 dict(kicker='DRAG ONE GRID LINE', headline='one row in the log', media=video(P + 'p_drag.mp4'),
      source=f'bim-ootb modeller/bonsai_gridmove.js ("commits ONE signed GEOM_GRID_MOVE" · "one gridline drag, ~{M["m1_n"]} real elements swept into one commit")',
      say=[f'M: Drag one grid line, and the walls tied to it move or stretch. About {words(M["m1_n"])} elements in one drag, saved as one signed row.',
           'M: Undo, replay and tamper checks come with it.']),
 dict(kicker='THE DOOR RIDES THE WALL', headline='relations that follow', media=video(P + 'p_door.mp4'),
      source='bim-ootb modeller/sdg_cascade.js ("its hosted FILLINGS (door/window) ride by the SAME delta" · "a filling does NOT drag its host")',
      say=['M: Move a wall, and its doors and windows ride with it. Slide a door, and the wall stays put.']),
 dict(kicker='WHAT GOES BACK OUT', headline='drawn: the recipe', media=video(P + 'p_drawn.mp4'),
      source="bim-ootb modeller/bonsai_ifc.js: GEOM_EXTRUDE_POLY → IfcExtrudedAreaSolid · GEOM_CUT → IfcOpeningElement + IfcRelVoidsElement",
      say=['M: What we draw leaves as a recipe: this outline, pushed up this far. Another tool reading the file gets the dimensions, not just the look.']),
 dict(kicker='WHAT GOES BACK OUT', headline='opened: a skin of triangles', media=video(P + 'p_opened.mp4'),
      source="bim-ootb modeller/bonsai_ifc.js (\"One IfcTriangulatedFaceSet from a mesh's WORLD-space position/index buffers\") · prompts/MODELLER_MASTER.md §EXPORT-SHAPE",
      say=["M: But what we open from someone else's file leaves as a skin of triangles. It looks the same, and you can measure it, but there are no dimensions left to change.",
           'M: We kept the picture, and dropped the recipe when we read it in.', "F: Can't you turn the triangles back?", 'M: Only by guessing. And we do not guess.']),
 dict(kicker=f'{D["E3_YEAR"]}  ·  THE OTHER ROAD', headline='keep everything', media=video(P + 'p_road.mp4'),
      source='IfcOpenShell ifcpatch recipe Ifc2Sql.py (Dion Moult): full_schema = one table per IFC class, geometry an added layer · prompts/FILM_HOW_DOES_AI_THINK.md',
      say=[f"M: Dion Moult's design, in {YEAR_SAID[D['E3_YEAR']]}, kept the whole IFC, one table for each kind of thing, and added the shapes on top.",
           'M: Ours was built to view fast in a browser. Two sides of the same trade, again.']),
 dict(kicker=f'{mon(TODAY)}  ·  THE ORDER', headline='keep what we were given', media=video(P + 'p_order.mp4'),
      source=f'prompts/MODELLER_MASTER.md §EXPORT-SHAPE — status on {M["date"]}: {M["e4_status"]}',
      say=["M: The fix is written as an order: keep each element's original shape when we read it in, and hand it back untouched.",
           'M: Its test must turn red before any code is written.'] + (['M: On the day we made this, it was still an order, not code.'] if no_code else [])),
 dict(kicker='IN THEORY', headline='could a recipe replace Revit?', media=video(P + 'p_theory.mp4'),
      source='docs/BIM_Modeller_OOTB.md ("Revit has Regen.") · layers: OpenCascade · planegcs · sdg_cascade + grid engine · GEOM_ARRAY types',
      say=['F: Could a recipe ever replace Revit?', 'M: Revit itself is a recipe: parameters and rules, regenerated. So in theory, yes.',
           'M: We have the solid engine and a sketch solver. We have a start on relations and types. We do not have locked dimensions between elements, families, or full drawings.',
           'M: The gap is breadth, not the idea.']),
 dict(kicker=f'{mon(D["P1"])}  ·  OTHERS ON THE ROAD', headline='a browser suite, built with AI', media=video(P + 'p_others.mp4'),
      source='aecmag.com/bim/open-source-takes-aim-at-revit · aecplustech.com (That Open Platform, read 2026-12-11) · github.com/xiangechen/chili3d (AGPL-3.0)',
      say=['M: We are not alone on this road. In December, That Open Company launched a browser suite with a modelling app, built on its open source kits and, in their words, accelerated with AI coding. The platform itself is a paid service.',
           'M: Chili3D is open source browser CAD on the same OpenCascade engine, still in alpha.', 'F: So is either ready to replace Revit?',
           'M: A magazine that covered the launch said the industry will have to establish that for itself. That goes for us too.']),
 dict(kicker='THE OPEN DOOR', headline='the Grail not reached', media=video(P + 'p_opendoor.mp4'),
      source="red1's own hope (2026-12-11), not a claim about anyone else",
      say=['M: We chose not to chase Revit. But I leave the door open.', 'M: With AI as the builder, the free software world might yet finish that part, together.']),
 dict(kicker='THE PATTERN', headline='learned, threaded, handed on', media=video(P + 'p_close.mp4'), hold=3.0,
      source='§: every number in this film is a log line (scripts/film_what_goes_back_out/logs/sources.log)',
      say=['M: It learned from others. We read its instruments.', 'M: What goes back out must be as good as what came in.']),
 dict(kicker='CREDITS', headline='Sources', hold=9.0, source='Voices: Kokoro (synthetic) · Words: Redhuan D. Oon · every date and number: scripts/film_what_goes_back_out/logs/sources.log',
      media=text([['3 Body Problem (Netflix, 2024), season 1 episode 5 · third-party clip via Netflix on YouTube', 20, OFFW],
                  ['Gustave Doré, Don Quixote (1863) · public domain, Wikimedia Commons', 20, OFFW],
                  ['Open Cascade (occt-wasm) · FreeCAD planegcs (LGPL) · IfcOpenShell Ifc2Sql (Dion Moult)', 20, OFFW],
                  ['That Open Company · AEC Magazine · Chili3D (xiangechen)', 20, OFFW],
                  ['our git history: bim-ootb, bim-compiler · drawings illustrate mechanisms, not screenshots', 20, GREY],
                  ['the two voices in this film are synthetic', 20, GREY]])),
]
DIG = 'zero one two three four five six seven eight nine'.split()
def point(x): i, f = x.split('.'); return f'{words(int(i))} point {" ".join(DIG[int(c)] for c in f.rstrip("0") or "0")}'
for c in cards:
    if c.get('say'):
        c['pron'] = {k: v for k, v in PRON.items() if any(k in l for l in c['say'])}
        c['pron'].update({x: point(x) for l in c['say'] for x in re.findall(r'\d+\.\d+', l)})
json.dump({'_note': 'generated by gen_cues.py — edit that, not this', 'cards': cards}, open(os.path.join(os.path.dirname(__file__) or '.', 'cues_v1.json'), 'w'), indent=1)
nw = sum(len(l.split(':', 1)[1].split()) for c in cards for l in c.get('say', []))
print(f'§CUES cards={len(cards)} voiced={sum(1 for c in cards if c.get("say"))} words={nw}')
for i, c in enumerate(cards): print(f'§CUE {i} "{c["kicker"]}" — {c["headline"]}')
