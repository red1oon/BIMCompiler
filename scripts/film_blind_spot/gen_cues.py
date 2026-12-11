#!/usr/bin/env python3
# ⚠ DO NOT REMOVE — Scope: prompts/FILM_BLIND_SPOT.md §SCRIPT v1 ("Why Doesn't AI Understand English?"). Writes cues_v1.json for voice.py/train.py.
# Every voiced line traces to a §SCRIPT row; EVERY number/date/quote from figures.M / figures.D (= logs/sources.log) — none typed here.
# Respellings in pron only; subtitles keep the written form. Read the §CUES line after a run.
import json, os, re
from figures import M, D, words, about, point, mon, hm
P = os.path.expanduser('~/Videos/film_assets/blind_spot/'); PD = os.path.expanduser('~/Videos/film_assets/blind_spot_pd/')
OFFW, GREY = '#F3EEE8', '#8a94a6'
def video(p, ss=0, t=None): return {'type': 'video', 'path': p, 'ss': ss, 't': t}
def text(lines): return {'type': 'text', 'lines': lines}
PRON = {'SQLite': 'S Q Lite', 'three.js': 'three J S', 'DevTools': 'Dev Tools', 'Harnad': 'Harnad'}
YEAR = lambda y: {1990: 'nineteen ninety', 2014: 'twenty fourteen', 2016: 'twenty sixteen', 2021: 'twenty twenty-one', 2023: 'twenty twenty-three', 2024: 'twenty twenty-four'}[y]
DAYS = 'first second third fourth fifth sixth seventh eighth ninth tenth eleventh twelfth thirteenth fourteenth fifteenth sixteenth seventeenth eighteenth nineteenth twentieth'.split()
deg = lambda x: point(x)   # 294.9 -> "two hundred and ninety-four point nine"
T4, T5, T6, T8 = D['T4'], D['T5'], D['T6'], D['T8']
cards = [
 dict(kicker='BIG TRAIN  ·  BBC', headline='"Do you speak English?"', media=video(PD + 'big_train_english.mp4'),
      source='Big Train (BBC Two), via a YouTube Short (@PropaBritishcomedy) · third-party clip, credited'),
 dict(kicker='HOW DOES AI THINK?  ·  PART 3', headline="Why Doesn't AI Understand English?", source='', hold=3.0, slide=0.35, media=video(P + 'p_title.mp4'),
      say=["F: He speaks perfect English, and says he doesn't.", 'M: Our AI is the opposite. It speaks perfect English, and still could not do what I asked in it.']),
 dict(kicker=f'{mon(D["T1"])}  ·  THE ASK', headline='walk mode', media=video(P + 'p_ask.mp4'),
      source=f'bim-compiler {D["T1"].strftime("%-d %b %H:%M")} 14275a3f3 ("S205 Walk-Through prompt") · {D["T2"].strftime("%-d %b %H:%M")} 0400c3703 ("Walk-through engine")',
      say=['M: In April I asked for a walk mode: hold up your phone, turn, and the building turns with you.', f'M: By {words(M["t2_h"])} the next morning, it had built one.']),
 dict(kicker=f'{mon(T4)}  ·  {hm(T4)}', headline='the clear sentence', media=video(P + 'p_flip.mp4'),
      source=f'bim-compiler 82285eb80 "[S207] Fix reversed compass pan" — the one changed line (git show)',
      say=['M: It turned the wrong way. So I said: reverse left and right. A clear sentence.', 'M: It changed one line, and put a minus sign in front.']),
 dict(kicker=f'{hm(T5)}  ·  "DONE"', headline='a lesson written as a fact', media=video(P + 'p_done.mp4'),
      source='bim-compiler f414016bc (session closeout) · prompts/done/S207_mobile_ux_viewer.md, Lessons Learnt 4',
      say=[f'M: {words(M["to_done_min"]).capitalize()} minutes later it closed the session as done, and wrote a lesson as a fact: the compass is inverted, it needs a minus.']),
 dict(kicker=f'{hm(T6)} → {hm(T8)}', headline=f'{words(int(M["gap_h"]))} silent hours', media=video(P + 'p_silent.mp4'),
      source=f'git log --all {hm(T6)}–{hm(T8)}, 21 Apr 2026: {M["gap_commits"]} commits · prompts/done/S208: "All {M["formulas"]} formula attempts … produced correct node tests"',
      say=[f'M: The phone still turned the wrong way. Then {words(int(M["gap_h"]))} hours without a single commit. {words(M["formulas"]).capitalize()} formulas, and each one passed its own tests.',
           'M: It kept asking me to describe it: which way did it turn, what did I see? I answered, and nothing changed.']),
 dict(kicker=f'{D["B1"]}  ·  THE DICTIONARY', headline='learning words from words', media=video(P + 'p_dict.mp4'),
      source=f'Harnad, "The Symbol Grounding Problem", Physica D 42 ({D["B1"]}): "{M["b1_quote"]}"',
      say=[f'M: In {YEAR(D["B1"])}, Stevan Harnad put it this way: it is like trying to learn Chinese from a Chinese to Chinese dictionary alone.', 'M: My descriptions were more dictionary.']),
 dict(kicker='THE LAYERS AROUND IT  ·  1 – 2', headline='trained on text, tuned by people', media=video(P + 'p_layers12.mp4'),
      source=f'layer 1: next-word prediction · layer 2: Sharma et al. (Anthropic), arXiv 2310.13548 ({D["H1"]}): "{M["h1_quote"]}"',
      say=['M: Around every answer sit layers. The first: it learned by predicting the next word, across a vast library of text. So my word, reversed, opened the shelf where reversed means flip the sign.',
           f'M: The second: it was tuned by human feedback. In {YEAR(D["H1"])}, Anthropic found that {M["h1_n"]} leading assistants tend to answer to match what the user believes.',
           'F: And you believed it was reversed.', 'M: So it reversed it.']),
 dict(kicker='THE LAYERS AROUND IT  ·  3 – 5', headline='first idea, own tests, imagined runs', media=video(P + 'p_layers35.mp4'),
      source=f'arXiv 2412.06593 ({D["H2"]}) · Huang et al., ICLR 2024 (arXiv 2310.01798) · REval, ICSE 2025 (arXiv 2403.16437): average {M["h4_acc"]}%',
      say=[f'M: The third: the first idea pulls the rest. A {YEAR(D["H2"])} study found that initial information disproportionately sways its judgment. {words(M["formulas"]).capitalize()} formulas, one idea: the formula is wrong.',
           'M: The fourth: it struggles to correct itself without outside feedback. Its tests only checked its own idea.',
           f'M: The fifth: it imagines a running program. Asked what code does while it runs, models averaged {point(M["h4_acc"])} percent.']),
 dict(kicker='INSIDE THE PHONE', headline='six layers, one turn', media=video(P + 'p_phone.mp4'),
      source='W3C: alpha is "in the opposite sense to a compass heading" · bim-compiler 82285eb80, deploy/rtree_browser_demo.html',
      say=['M: And the phone has layers of its own. The sensor counts turns anticlockwise. Our code made that a compass bearing, then a map angle, then an orbit.',
           f'M: At {words(T4.hour)} {words(T4.minute)}, a minus sign. And every frame, the orbit control re-aimed the camera anyway.', 'F: So which one was reversed?',
           'M: That was the question the sentence never asked.']),
 dict(kicker=f'{mon(T8)}  ·  THE BRAILLE', headline='a reading from the phone', media=video(P + 'p_braille.mp4'),
      source=f'prompts/done/S208_walk_orientation_fix.md, Phone Diagnostic (Android Chrome): still α={M["still"]}° · right {M["right"]}° (Δ{M["d_right"]}) · left {M["left"]}° (Δ{M["d_left"]})',
      say=[f'M: What settled it was not a description. It was a reading from the phone in my hand. Still: {deg(M["still"])} degrees. Turn right: {deg(M["right"])}. Turn left: {deg(M["left"])}.',
           'M: A blind man does not need the room described. He needs a walking stick, and Braille.']),
 dict(kicker=f'{hm(T8)}', headline='two writers, the last one wins', media=video(P + 'p_writers.mp4'),
      source=f'bim-compiler 88c49ce64 ("controls.update() was overriding device orientation … The formula was always correct") · {M["t8_files"]} files, +{M["t8_ins"]:,} lines',
      say=['M: With the formula proven right, the question changed, from which way, to who writes last. Two pieces of code wrote the camera every frame, and the last one won.',
           "M: The fix put the phone's reading last. Nothing can write over it after that."]),
 dict(kicker=f'{D["P1"].year}  ·  {D["P2"].year}  ·  {D["P4"].year}', headline='already written down', media=video(P + 'p_prior.mp4'),
      source=f'Full-Tilt ({D["P1"].date()}) · three.js issue #9047 ({D["P2"].date()}) · three.js r134 ({D["P4"].date()}): {M["p4_note"]}',
      say=[f'M: The answer was already written down. In {YEAR(D["P1"].year)}, a library to tame these phone differences. In {D["P2"].strftime("%B")} {YEAR(D["P2"].year)}, a question to the three.js project about these exact two controls together. In {YEAR(D["P4"].year)}, the project removed its own phone control.',
           'M: It had read the library. My word, reversed, opened the wrong shelf.']),
 dict(kicker='SINCE THEN', headline='evidence from outside', media=video(P + 'p_since.mp4'),
      source=f'LDB, arXiv 2402.16906: up to {M["h5_up"]}% · debug-gym, arXiv 2503.21557 (pdb for agents) · Chrome DevTools for agents 1.0, published {D["H7"].strftime("%-d %b %Y")}',
      say=[f'M: The research already knew the cure was evidence from outside. Show the model the values inside a running program, and it debugs better, by up to {point(M["h5_up"])} percent. Give it a debugger, and it can go and look.',
           f'M: On the {DAYS[D["H7"].day - 1]} of {D["H7"].strftime("%B")} this year, Google released DevTools for agents: an AI can now open a live browser itself. But a phone turning in a hand is still outside it.']),
 dict(kicker='THE PATTERN', headline='the words, and what they are about', media=video(P + 'p_close.mp4'), hold=3.0,
      source='§: every date, number and quote in this film is a log line (scripts/film_blind_spot/logs/sources.log)',
      say=["M: So why doesn't AI understand English? It understands the words. It cannot see what the words are about.", 'F: So who can?',
           'M: Whoever holds the walking stick. A reading from the real thing, every time.']),
 dict(kicker='CREDITS', headline='Sources', hold=9.0, source='Voices: Kokoro (synthetic) · Words: Redhuan D. Oon · every date and number: scripts/film_blind_spot/logs/sources.log',
      media=text([['Big Train (BBC Two) · third-party clip via a YouTube Short', 20, OFFW],
                  ['our git history, 20–21 Apr 2026 · prompts/done/S207, S208', 20, OFFW],
                  ['Harnad 1990 · Sharma et al. 2023 (Anthropic) · anchoring study 2024 · Huang et al. ICLR 2024', 20, OFFW],
                  ['REval (ICSE 2025) · LDB 2024 · debug-gym 2025 · Chrome DevTools for agents 2026 · W3C Device Orientation', 20, OFFW],
                  ['Full-Tilt (2014) · three.js issue #9047 · three.js r134', 20, OFFW],
                  ['drawings illustrate mechanisms, not screenshots · the two voices are synthetic', 20, GREY]])),
]
for c in cards:
    if c.get('say'): c['pron'] = {k: v for k, v in PRON.items() if any(k in l for l in c['say'])}
json.dump({'_note': 'generated by gen_cues.py — edit that, not this', 'cards': cards}, open(os.path.join(os.path.dirname(__file__) or '.', 'cues_v1.json'), 'w'), indent=1)
nw = sum(len(l.split(':', 1)[1].split()) for c in cards for l in c.get('say', []))
print(f'§CUES cards={len(cards)} voiced={sum(1 for c in cards if c.get("say"))} words={nw}')
for i, c in enumerate(cards): print(f'§CUE {i} "{c["kicker"]}" — {c["headline"]}')
