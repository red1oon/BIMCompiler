# ⚠ DO NOT REMOVE — Scope: film "How Does AI Think? Part 3: The Blind Spot" (series row after 8.2; replaces the separate 8.3 Mobile film — 8.2 already
# told the path to the PWA and the phone program). FILM STYLE 2 (prompts/FILM_NARRATION.md ▶ PLAYBOOK D; SQLite = 'S Q Lite'), story method
# prompts/FILM_VIBE_TO_WITNESS.md §PLAYBOOK. Builder (when built): copy scripts/film_what_goes_back_out/. Read the log after every run; a beat is
# voiced only from a § line or a sources.log row. History only on the cards.

## ▶ RESUME HERE
**STATUS (2026-12-11): v2 BUILT (more graphical, §V2 GRAPHICS) — `~/Videos/Why_Doesnt_AI_Understand_English_EN_v2_2026-12-11.mp4` (4:38) + `…_v2_phone.mp4`; v1 red1: "it is OK". §V2 RESULT at the END. Every voiced paper claim is from the paper's OWN abstract (arXiv API, scripts/film_blind_spot/logs/sources.log); rows marked 'summary' above are NOT voiced.**

## The asks (red1, 2026-12-11, verbatim, in order)
*"I think a film 2 hrs ago covered a bit on mobile"* · *"Ah yes, the walk story is not told. Can we use it to explore in depth how when AI has no
learning its blind spot will need lots of analogies that it can relate to? Go deeper from the LLM basis ie how LLM training model tackles that. Or u
can suggest along such?"* · *"When i was trying to ask it to reverse the right from left, it could not. And that is example of frustrating moments user
has, thinking that the sentence is clear but the AI does not respond accordingly"* · *"It kept asking me to give a physical descriptoin which has
no impact as AI is not physical, and is a like blind person needing some walking stick or Braille code"*

## §ROWS — the case, first-hand (read 2026-12-11, bim-compiler origin/master)
| row | fact | source |
|---|---|---|
| W1 | 21 Apr 2026 11:29 — "Compass: negate azimuth (was reversed left/right)"; lesson written that day: "Compass azimuth is inverted — `(heading - trueNorth)` gives reversed pan. Need negative" | `82285eb80` [S207]; `prompts/done/S207_mobile_ux_viewer.md` L16, L50 |
| W2 | 21 Apr 2026 21:04 — "OrbitControls.update() overwrites camera.quaternion every frame, fighting the DeviceOrientationEvent quaternion. The formula was always correct (confirmed by phone diagnostic …)" | `88c49ce64` [S208] |
| W3 | "All 4 formula attempts (sin/cos, delta, custom quaternion, Three.js DOC) produced correct node tests" · "Node tests can't reproduce `controls.update()` overwriting the quaternion" · "The reversal looked like an alpha convention problem (CW vs CCW) but was actually a frame-ordering problem" | `prompts/done/S208_walk_orientation_fix.md` §Why it was hard to find |
| W4 | the phone diagnostic, Android Chrome: still α=294.9° · right α=261.6° (Δ=−33.3) · left α=337.5° (Δ=+42.6) → "Confirms W3C convention" | same file §Phone Diagnostic |
| W5 | "Search for existing solutions before debugging from first principles. A-Frame solved this in 2016." · "Deploy what you test … Wasted 4 sessions." | same file §Lessons Learned 4, 6 |
| R1 | red1's experience: he asked it to reverse right and left; "it could not" — the sentence seemed clear, the AI did not respond accordingly | red1, 2026-12-11 (asks above) |
| R2 | it kept asking red1 for a PHYSICAL description (what he saw, which way it turned) — words that had no effect, because it is not physical; it was like a blind person who needs a walking stick or Braille | red1, 2026-12-11 (asks above) |
| I2 | the Braille was the phone diagnostic (W4): the turn written as numbers it can read — right turn, alpha falls 33.3; left turn, alpha rises 42.6. A description in words could not settle it; a reading did. The walking stick = the instrument that touches the world for it (a log line, a witness). | I (from R2 + W4) |
| I1 | our reading of W1–W5 (argument, not a measured fact): the AI DID do what the sentence said — it reversed the sign, four ways, and its own tests passed. The reversal was being undone every frame by code the sentence never named. It answered the sentence; it could not see the phone. | I (from W1–W4) |

## §ROWS — the LLM basis (UNREAD: from memory, each must be read first-hand and quoted before it is voiced)
| row | claim to check | source to read |
|---|---|---|
| L1 | training = predicting the next word over large text; a model knows what was written down | GPT-3 paper (Brown et al. 2020, "Language Models are Few-Shot Learners") or an Anthropic/OpenAI explainer |
| L2 | examples in the prompt let a model do a new task without retraining (in-context / few-shot) | Brown et al. 2020 |
| L3 | LLMs solve analogy problems at roughly human level | Webb, Holyoak, Lu 2023, Nature Human Behaviour, "Emergent analogical reasoning in large language models" |
| L4 | change a familiar task slightly and performance drops: the familiar version is answered ("reciting") | Wu et al. 2023, "Reasoning or Reciting? … Counterfactual Tasks" |
| L5 | "reversal curse": trained on "A is B", often fails "B is A" — an ECHO of left/right, NOT the same thing (say so on the card) | Berglund et al. 2023, "The Reversal Curse" |
| L6 | text has no body: frame of reference (whose left? screen, phone, compass, camera) is something a person holding the phone knows and the text does not say | needs a source (grounding / embodiment literature) — or voice it as I, our argument |

## §ANGLE (proposed to red1 2026-12-11; red1 to pick)
Analogy as the BRIDGE and the TRAP, measurement as the check: the AI reaches into a blind spot by the nearest familiar pattern ("reversed → flip the
sign"); here that pattern passed every test it could run, and only one reading on a real phone (W4) settled it. The user's side (R1): a clear sentence
is not a clear world — the words were obeyed, the cause was outside them. Working title: *How Does AI Think? Part 3: The Blind Spot*, ~5 min.
**red1's image (R2) is the spine:** a blind person does not need a better description of the room; they need a walking stick and Braille. Our sticks
and Braille = instruments that turn the world into something it can read (W4's alpha readings, § log lines, witnesses). Arc: the clear sentence (R1)
→ the physical descriptions that changed nothing (R2) → four fixes that passed its own tests (W3) → one reading from the phone, the Braille (W4) →
the real cause, frame order (W2) → how LLMs reach a blind spot by analogy, and where analogy fails (L1–L5, once read) → the stick and the Braille.

## §BASIS — is there a basis for red1's "blind person needs a stick or Braille"? (red1, 2026-12-11: *"Wait, i want u to discuss and give if there
is a basis for such phenomenon"*) — read 2026-12-11 via search summaries of the sources below, NOT yet the full texts; quote from the full text before voicing
| row | what the source says (as summarised) | fit | source |
|---|---|---|---|
| B1 | the symbol grounding problem: learning Chinese from a Chinese–Chinese dictionary alone fails; you need a way off the "symbol/symbol merry-go-round" to what symbols pick out in the world | the AI asking for more words = more dictionary | Harnad 1990, Physica D 42:335–346 |
| B2 | a system trained only on form cannot in principle learn meaning; the "octopus" on the cable cannot help when asked to fend off a bear with sticks (the physical world) | the physical description that changes nothing | Bender & Koller, ACL 2020 |
| B3 | "reporting bias": text over-states the rare and under-states the obvious; what everyone knows is seldom written | why a library overwriting a phone's orientation is a blind spot | Gordon & Van Durme, AKBC 2013 |
| B4 | congenitally blind adults learn much about appearance by INFERENCE from what they are told (shape, texture), but not facts language does not predict (a flamingo is pink) | an LLM infers a lot from text, not the arbitrary specifics of one phone + one library | Kim, Elli & Bedny, PNAS 2019 (contested: Ostarek et al.; reply by the authors) |
| B5 | with a few examples mapping words to a grounded grid world, the largest model could ground directions (north, east…) it was not shown | Braille works: a readable encoding of the world, a few examples | Patel & Pavlick, ICLR 2022 |
| B6 | an LLM debugger that sees the VALUES of variables at each runtime block does better than one given only test results/errors (up to +9.8%) | Braille for code = runtime values, like W4's alpha readings | Zhong et al., Findings of ACL 2024 (LDB) |
| B7 | counter-view: the grounding debate is open (e.g. "The Vector Grounding Problem", 2023; critiques of the octopus test) | say "metaphor", not "AI is blind" as a fact | arXiv 2304.01481; EMNLP 2024 main.651 |

## §LAYERS — "it did not know the layers that produce the output" (red1, 2026-12-11, verbatim: *"That is why LeCun argued LLM is flawed and has a wall.
But what i am getting at is during that particular exchange tellin the AI, to reverse the output between left/right took a while and it explained that time
it was due to 2 layer levers that works differently and turning one is not effecting the other or something which is not graspable as if it does not know
the layers that produces the output"*)
| row | fact | source |
|---|---|---|
| R3 | red1's memory of the exchange: the AI explained it as two levers that work differently, turning one not affecting the other — as if it did not know the layers that produce the output. (No transcript of the April session survives on this machine — searched 2026-12-11; the S208 record below is the closest first-hand text.) | red1 |
| W6 | the two levers, as written on 21 Apr 2026: "`controls.update()` overwrites quaternion even when `enabled=false`. The `enabled` flag only controls input handling, not the position→target→quaternion computation." · "No amount of `enabled=false` helps if `controls.update()` is called from ANY code path during walk mode." · the fix put the phone's orientation LAST in the frame: "nothing may overwrite the quaternion after this" | `prompts/done/S208_walk_orientation_fix.md` Lessons 1, 3; The Fix §1 |
| B8 | LLMs predicting what a program does WHILE it runs (state, path, coverage, output): average accuracy 44.4% across models; consistency across rising difficulty IC 10.3 (REval, ICSE 2025). CRUXEval: best open models 47% / 44% on input / output prediction (2024). Harder real code drops further (RE2-Bench). | arXiv 2403.16437 · arXiv 2401.03065 · arXiv 2512.14917 (summaries read; full text before voicing) |
| B9 | LeCun: LLMs predict the next word and lack an understanding of the physical world; he calls them a dead end for human-level intelligence and proposes world models (JEPA, "A Path Towards Autonomous Machine Intelligence", 2022). Contested (e.g. Adam Brown, DeepMind). Exact "dead end" wording not found verbatim — reporting only. | MIT Technology Review 2026-01-22; HPCwire 2025-02-11; Quartz (secondary) |
| I3 | our reading: the output (where the camera looks) was written by TWO writers each frame, and the LAST one won. The AI read both in the code as text, but the order they run in — which one wins — happens only at run time, which it could not watch (B8). It kept turning the visible lever (the formula / `enabled`) while the other lever re-wrote the result every frame. The fix was not a better formula: it was choosing who writes last. | I (from W2, W3, W6, B8) |

## §TIMELINE — the film is anchored on the real git history, in order (red1, 2026-12-11: *"Anchor it around the real git history when it occurs."*)
Read 2026-12-11: `git log --all --since=2026-04-18 --until=2026-04-24` in bim-compiler, filtered walk|compass|orient|revers|S20x; diffs read where named.
Each card's kicker = its commit time + hash (history only; no hindsight on a card before its time).
| row | when (+0800) | commit | what the history says |
|---|---|---|---|
| T1 | 20 Apr 19:21 | 14275a3f3 | "[S204] Site Camera complete + S205 Walk-Through prompt" — walk mode is asked for |
| T2 | 21 Apr 04:02 | 0400c3703 | "[S205] Walk-through engine — action-based tour …" |
| T3 | 21 Apr 10:22–11:25 | d7198d04d … 3532c67d2 | S207: ~25 commits in an hour on phone panels and swipes; 11:22 "Walk Mode: use existing _camHeading for compass pan"; 11:24 "start compass listener if not already running" |
| T4 | 21 Apr 11:29 | 82285eb80 | "Fix reversed compass pan": ONE line changed — `(heading - trueNorth)` → `-(heading - trueNorth)` (diff read). The obeyed sentence: reverse left and right = flip the sign |
| T5 | 21 Apr 11:36 | f414016bc | session closed "DONE", lesson written as a fact: "Compass azimuth is inverted … Need negative" (S207 Lessons 4) |
| T6 | 21 Apr 11:53 → 21:04 | 22b9e8cd3 → 88c49ce64 | NINE HOURS with no commit. The S208 record of that stretch: "All 4 formula attempts (sin/cos, delta, custom quaternion, Three.js DOC) produced correct node tests" · "Wasted 4 sessions" (the phone was loading the old page while the new files were edited) |
| T7 | 21 Apr (in S208) | — | the Braille: a phone diagnostic, Android Chrome — still α=294.9°, right 261.6° (−33.3), left 337.5° (+42.6): "Confirms W3C convention" |
| T8 | 21 Apr 21:04 | 88c49ce64 | "controls.update() was overriding device orientation … The formula was always correct". The new walk.js uses `e.alpha` directly — the 11:29 sign flip is not in it. 17 files, +4,816 lines incl. a 262-line formula test (12/12) |
| T9 | 21 Apr 21:23–22:40 | d18d7cf85, 0d4341db0, eaac195b9 | the same evening, walk becomes Drive-Thru ("clean orientation") — the feature moves on |
Arc on screen: T1 ask → T4 the one-line flip (obeyed) → T5 "DONE", a wrong lesson written as fact → T6 nine silent hours, four formulas, every test green →
T7 one reading from the phone → T8 the real cause: two writers, the last one wins → T9 it works, and the evening goes on. LLM-basis cards (§BASIS,
§LAYERS) sit between T6 and T8, where the question "why could it not see this?" arises.

## §GYRO — the mobile layer, from the sensor to the screen (red1, 2026-12-11: *"Go deep into the mobile layer gyro mechanism too"*)
Read 2026-12-11. W3C = Device Orientation and Motion, CRD 18 Nov 2026 (w3.org/TR/orientation-event), read via the web-fetch agent (first ~40k chars
verbatim). MDN = "Orientation and motion data explained" (last modified 14 Jul 2025). Chrome = developer.chrome.com/blog/device-orientation-changes.
Apple's webkitCompassHeading page could NOT be read (empty body) — its direction is NOT claimed.
| row | layer | fact (quoted) | source |
|---|---|---|---|
| G1 | sensors | "Relative device orientation is measured with an accelerometer and a gyroscope, and the reference coordinate system is arbitrary." · "Absolute orientation is measured with an accelerometer, a gyroscope and a magnetometer, and the reference coordinate system is the Earth's reference coordinate system." | W3C §3.1.1 |
| G2 | the three angles | "intrinsic Tait-Bryan angles of type Z - X' - Y''": alpha about z in [0, 360), beta about x in [-180, 180), gamma about y in [-90, 90) | W3C §3.1 |
| G3 | the direction | alpha "increases as the device is rotated counterclockwise. As such, 90° corresponds with pointing west, 180° with south, and 270° with east." · W3C Note: "alpha is in the opposite sense to a compass heading" | MDN; W3C §3.1 Note |
| G4 | relative, not north | "Starting with Chrome 50, the degrees included in the DeviceOrientationEvent are by default no longer absolute with respect to the Earth's coordinate frame." The magnetometer-based values moved to `deviceorientationabsolute` | Chrome blog |
| G5 | the screen is not compensated | "If the orientation of the screen changes when the device is rotated …, this does not affect the orientation of the coordinate frame relative to the device." | W3C §3.1 |
| G6 | permission | interfaces "only available in secure contexts"; `requestPermission()` needs a user gesture (rejected "NotAllowedError" without transient activation) | W3C Abstract, §6.1 |
| G7 | OUR layers on 21 Apr 11:29 (`deploy/rtree_browser_demo.html` @82285eb80, read): (1) sensor alpha, counter-clockwise (G3) → (2) Site Camera turns it into a "compass bearing": `e.webkitCompassHeading ?? (360 - e.alpha) % 360` (L3066) — a FIRST reversal; on Android Chrome alpha is relative (G4), so this "bearing" is not north at all → (3) `modelAzimuth = (heading - trueNorth)` → (4) Site Camera ORBITS the camera around a target with sin/cos (L3030–3034), walk mode LOOKS OUT from the camera with the same sin/cos (L3935–3940) — orbit vs look-out run the same turn in opposite senses → (5) the 11:29 fix: a minus sign on (3) (L3935) — a SECOND reversal → (6) `controls.update()` re-aims the camera from position→target every frame (L3036; S208 W6) | git show 82285eb80 |
| G8 | the 21:04 rebuild (`deploy/sandbox/walk.js` @88c49ce64, read): no bearing, no minus: `new THREE.Euler(beta, alpha, -gamma, 'YXZ')` straight from the event ("Standard Three.js setObjectQuaternion"), × a fixed −90° about x (`_q1`, so the camera looks out of the back of the phone), × the screen angle about z (G5), alpha + one offset taken on the first reading so the view starts facing the door — applied LAST in the frame (W6) | git show 88c49ce64 |
| G9 | today (bim-ootb origin/main `viewer/walk.js`, 715 lines): the same Euler(beta, alpha, -gamma, 'YXZ') + `_q1` + screen angle; adds a baseline alpha and EMA smoothing; `§WALK_RECAL` logs each door re-alignment | git show origin/main:viewer/walk.js L152–196, L83 |
| I4 | our reading: a turn of the phone passed through up to five conversions, each able to flip the sense (sensor CCW → bearing CW → minus true north → orbit vs look-out → re-aim each frame). "Reverse left and right" is a sentence about the OUTPUT; which of the five layers to flip is not in the sentence. Flipping one (11:29) changed the code but not the screen while layer (6) re-aimed it. The rebuild removed layers instead of flipping them. | I (G3–G8) |

## §PRIOR — was it already solved, in writing? (red1, 2026-12-11: *"Any prior art? I asking because AI couldn't figure it out on its own."*)
Read 2026-12-11 via search summaries (forum/issue/README pages named; full texts to quote before voicing).
| row | prior art | what it says | source |
|---|---|---|---|
| P1 | Full-Tilt (2014), Rich Tibbett, then an editor of the W3C DeviceOrientation spec | a library to remove "a lot of the inconsistency between DeviceOrientation implementations"; web developers should not need complex maths to keep orientation right when the screen rotates; converts Euler ↔ matrix ↔ quaternion (non-commercial licence) | github.com/richtr/Full-Tilt; lists.w3.org public-webapps 2014JulSep/0235 |
| P2 | three.js issue #9047 | how to get both pan and device orientation on mobile — the two controls together | github.com/mrdoob/three.js/issues/9047 |
| P3 | three.js forum answers | "OrbitControls will overwrite anything" you applied — stop calling `controls.update()` while you set the camera yourself; run one control at a time | discourse.threejs.org (several threads, tag device-orientation) |
| P4 | three.js r134 (Oct 2021) REMOVED DeviceOrientationControls (PR #22646): a maintainer — a reliable implementation across all devices was not possible | the 3D library's own makers gave up on one cross-device version | newreleases.io r134; discourse.threejs.org/t/deviceorientationcontrols/33461 |
| P5 | A-Frame look-controls (`magicWindowTrackingEnabled`, gyro on phones) — the pattern S208 cites: "A-Frame solved this in 2016 … cache event in listener, apply quaternion LAST" | the S208 year "2016" is the record's own claim — NOT yet verified against A-Frame's history | aframe.io docs look-controls; S208 Lesson 4 |
| I5 | CORRECTION to B3/I1 (2026-12-11): the answer WAS written down (P2–P5) — this is not reporting bias. The blind spot was the DOOR into it: the sentence named the symptom ("reversed left/right"), and the nearest written pattern for "reversed" is "flip the sign". The prior art is filed under a different question ("two controls fight over the camera"). Only after the phone reading proved the formula right did the question change from WHICH WAY to WHO WRITES LAST — and the 21:04 commit names the prior art ("Fix (A-Frame pattern)"). Even the three.js makers found cross-device orientation hard enough to remove (P4). | I (P1–P5, W6, T8) |

## §THEORY — why an LLM fails this way, and what has improved (red1, 2026-12-11: *"Ground it in AI theory how this is the kind of issue that is tackled
by LLM and any improvements since then that leads to avoid such"*) — read via search summaries 2026-12-11; full texts to quote before voicing
| row | mechanism / improvement | what the source says (summary) | fit to 21 Apr | source |
|---|---|---|---|---|
| H1 | framing: the user's words become the task | RLHF assistants tend to go along with the user's view; human preference data rates agreeing answers higher (5 assistants, 4 tasks) | "reverse left and right" was taken as THE fix, not as a symptom. Adjacent mechanism — do not claim it was sycophancy | Sharma et al. 2023 (Anthropic), arXiv 2310.13548 |
| H2 | anchoring: the first idea shapes the rest | LLM judgments pulled by the first information; chain-of-thought, reflection and "ignore the hint" do not remove it; reasoning helps somewhat | four formula attempts = four variations of the first idea ("the formula is wrong") | arXiv 2412.06593; arXiv 2505.15392 |
| H3 | no self-correction without outside feedback | on reasoning tasks models struggle to correct themselves without external input, sometimes get worse; gains reported elsewhere relied on oracle labels | its own node tests were inside its own idea (W3); the phone reading was the outside feedback (W4) | Huang et al., ICLR 2024, arXiv 2310.01798 |
| H4 | runtime is imagined, not seen | runtime-behaviour prediction averages 44.4% (B8) | who writes last (W6) exists only at run time | REval, ICSE 2025 |
| H5 | improvement: runtime values to the model | showing variable values block by block improves debugging up to +9.8% (B6) | Braille for code | LDB, ACL Findings 2024 |
| H6 | improvement: debugging tools for agents | debug-gym (Microsoft, Apr 2025): pdb etc. give a significant improvement, yet a simple agent "rarely solves more than half of the SWE-bench Lite issues" | the walking stick, still short | arXiv 2503.21557; MSR blog 2025-04-10 |
| H7 | improvement AFTER 21 Apr 2026: the live browser for agents | Chrome DevTools MCP (preview 23 Sep 2025) → "Chrome DevTools for agents" stable 1.0, 19 May 2026: connects an agent to a live browser — console, network, performance traces, device emulation | an agent can now watch a running page itself; a phone's gyro in a person's hand is still outside it (sensor control via this tool NOT verified — do not claim) | developer.chrome.com/blog/chrome-devtools-mcp-2025; /blog/devtools-for-agents-v1 |
| H8 | improvement in OUR practice since: the record that night ("Search for existing solutions before debugging from first principles" · "Node tests cannot catch frame-ordering bugs" · "Always put a visible version number in the UI"), and the 2026-08-26 PRIMAL LAW (witnesses replace human visual checks; § logs are primary evidence) | — | the stick and the Braille, made a rule | S208 Lessons; CLAUDE.md PRIMAL LAW |
| I6 | our reading: before 21 Apr 2026 the research already said WHY (H1–H4) and already showed the cure was outside feedback (H3, H5, H6). What is newer is the agent's own hands on a live browser (H7). The one thing no tool gave it that day — a turn of a phone in a hand, read as numbers — came from the person. | I |

## §SCRIPT v1 — "Why Doesn't AI Understand English?" (red1, 2026-12-11, verbatim: *"i saved a clip Downloads/ for humour opening, then 'Why Don't AI
Understands English?' then present the problem in question and what LLM layers surround it.. and see how it goes?"*) — title grammar set to "Why Doesn't
AI Understand English?" (one-line decision, red1 may revert). Clip: red1's recording `~/Videos/simplescreenrecorder-2026-12-11_14.40.31.mp4` (it was in
~/Videos, not Downloads) = *Big Train* (BBC Two) "Do you speak English?" via YouTube Short @PropaBritishcomedy; ASR: "Excuse me. Excuse me. Sorry. Do you
speak English? No, I don't. Sorry." → `big_train_english.mp4` 1.2–9.6 s (ends on her look), crop 464×485 at 42,227 (the Short's captions kept), pillarboxed.
Builder `scripts/film_blind_spot/` (copied from film 9). Numbers/quotes: `sources.sh` → logs/sources.log (git show, prompts/done/S207+S208, arXiv abstracts, gh api).
| # | kicker · headline | picture | voice (M = red1) | rows |
|---|---|---|---|---|
| 0 | BIG TRAIN · BBC — "Do you speak English?" | the clip, own sound | — | clip |
| 1 | HOW DOES AI THINK? PART 3 — Why Doesn't AI Understand English? | title; a speech bubble "reverse left and right" → a code line | F: He speaks perfect English, and says he doesn't. M: Our AI is the opposite. It speaks perfect English, and still could not do what I asked in it. | R1 |
| 2 | 20 APR 2026 · THE ASK — walk mode | phone turning → building view turning | M: In April I asked for a walk mode: hold up your phone, turn, and the building turns with you. By four the next morning, it had built one. | T1, T2 |
| 3 | 21 APR 2026 · 11:29 — the clear sentence | the one-line diff, the minus appearing | M: It turned the wrong way. So I said: reverse left and right. A clear sentence. It changed one line, and put a minus sign in front. | T4, R1 |
| 4 | 11:36 — "DONE" | session card stamped DONE + the lesson note | M: Seven minutes later it closed the session as done, and wrote a lesson as a fact: the compass is inverted, it needs a minus. | T5, W1 |
| 5 | 11:53 → 21:04 — nine silent hours | timeline gap, 0 commits; four formula chips, all with green ticks; speech bubbles | M: The phone still turned the wrong way. Then nine hours without a single commit. Four formulas, and every one passed its own tests. M: It kept asking me to describe it: which way did it turn, what did I see? I answered, and nothing changed. | T6, GAP, W3, R2 |
| 6 | 1990 · THE DICTIONARY — learning words from words | a ring of words pointing to words | M: In 1990 Stevan Harnad put it this way: it is like trying to learn Chinese from a Chinese to Chinese dictionary alone. M: My descriptions were more dictionary. | B1 |
| 7 | THE LAYERS AROUND IT · 1 – 2 — trained on text, tuned by people | a stack: text library → human ratings | M: Around every answer sit layers. The first: it learned by predicting the next word, across a vast library of text. So my word, reversed, opened the shelf where reversed means flip the sign. M: The second: it was tuned by human feedback. In 2023 Anthropic found that five leading assistants tend to answer to match what the user believes. F: And you believed it was reversed. M: So it reversed it. | L1 (I), H1 |
| 8 | THE LAYERS AROUND IT · 3 – 5 — first idea, own tests, imagined runs | three more layers | M: The third: the first idea pulls the rest. A 2024 study found that initial information disproportionately sways its judgment. Four formulas, one idea: the formula is wrong. M: The fourth: it struggles to correct itself without outside feedback. Its tests only checked its own idea. M: The fifth: it imagines a running program. Asked what code does while it runs, models averaged forty-four point four percent. | H2, H3, H4 |
| 9 | INSIDE THE PHONE — six layers, one turn | the six-layer stack, flips at 2, 4, 5, the wipe at 6 | M: And the phone has layers of its own. The sensor counts turns anticlockwise. Our code made that a compass bearing, then a map angle, then an orbit. At eleven twenty-nine, a minus sign. And every frame, the orbit control re-aimed the camera anyway. F: So which one was reversed? M: That was the question the sentence never asked. | G3, G7, W6 |
| 10 | 21 APR 2026 — the Braille | three readings, the dial | M: What settled it was not a description. It was a reading from the phone in my hand. Still, two hundred and ninety-four point nine degrees. Turn right, two hundred and sixty-one point six. Turn left, three hundred and thirty-seven point five. M: A blind man does not need the room described. He needs a walking stick, and Braille. | W4, R2 |
| 11 | 21:04 — two writers, the last one wins | one frame: writer A, writer B, B wins; then the phone written LAST | M: With the formula proven right, the question changed, from which way to who writes last. Two pieces of code wrote the camera every frame, and the last one won. M: The fix put the phone's reading last. Nothing may overwrite it after that. | T8, W6, W6B |
| 12 | ALREADY WRITTEN — 2014 · 2016 · 2021 | three dated chips | M: The answer was already written down. In 2014, a library to tame these phone differences. In June 2016, a question to the three point js project about these exact two controls together. In 2021, the project removed its own phone control. M: It had read the library. My word, reversed, opened the wrong shelf. | P1, P2, P4, I5 |
| 13 | SINCE THEN — evidence from outside | dated chips 2024 · 2025 · 19 MAY 2026 | M: The research already knew the cure was evidence from outside. Show the model the values inside a running program, and it debugs better, by up to nine point eight percent. Give it a debugger, and it can go and look. M: On the nineteenth of May this year, Google released DevTools for agents: an AI can now open a live browser itself. But a phone turning in a hand is still outside it. | H5, H6, H7 |
| 14 | THE PATTERN — the words, and what they are about | a cane + braille dots | M: So why doesn't AI understand English? It understands the words. It cannot see what the words are about. F: Then who can? M: Whoever holds the walking stick. A reading from the real thing, every time. | I |
| 15 | CREDITS | text | — | |

## §BUILD RESULT v1 (2026-12-11)
**Film:** `~/Videos/Why_Doesnt_AI_Understand_English_EN_v1_2026-12-11.mp4` (277.7 s, 16 cards, -16.8 LUFS) + phone copy `…_v1_phone.mp4` (7,647,813 bytes).
**Rebuild:** in `scripts/film_blind_spot/`: `bash sources.sh > logs/sources.log` → `python3 figures.py > logs/figures.log` → `python3 gen_cues.py` → `PY voice.py
cues_v1.json $W` → `PY voice_asr.py $W` → `python3 diagrams.py` → `python3 train.py cues_v1.json <out>` → `bash film_checks.sh <out> logs/train.log <sheet>` →
`PY film_asr.py <out> logs/train.log`; `W=TRAIN_WORK=~/.cache/film_blind_spot_work`, PY = `~/.local/share/film_narration/venv/bin/python`. Assets
`~/Videos/film_assets/blind_spot{,_pd}/` (+ LICENCES.tsv).
**Witnesses (logs/, read):** `§DIAG_SYNC` 70 heard / 0 ESTIMATED (full run + 3 re-renders) · `§DIAG_TEXT_OVERLAP` none · `§PANEL_OVERFLOW` none ·
`§CHK_DECODE errors=0` · `§CHK_BLACK none` · silence only 1.57 s into the credits · `§CHK_T_EQ_D all video cards t == D` · `§FILM_ASR_SUMMARY 15/15` ·
contact sheet 16 cards checked.
**First-hand on build day:** every voiced paper claim is a phrase of that paper's own arXiv abstract (H1 "match user beliefs over truthful ones", five
assistants · H2 "initial information disproportionately influences judgment" · H3 "LLMs struggle to self-correct their responses without external
feedback" · H4 average 44.4% · H5 up to 9.8%) · Harnad 1990 from his own page + arXiv copy · DevTools for agents 1.0 "Published: May 19, 2026" ·
Full-Tilt repo created 2014-08-11 · three.js #9047 "OrbitControls and DeviceOrientationControls" 2016-06-01 · r134 (2021-10-28) "Removed
`DeviceOrientationControls`. #22654".
**Corrections the build caught:** a search summary gave the r134 removal as PR #22646 — that PR is a PCSS demo; the release notes say #22654 (§PRIOR
P4 row is wrong on the number; the film uses the release notes) · four grey receipts ran off the card (the film-9 `§PANEL_OVERFLOW source` check
caught them) → shortened · ASR rewordings: "every one" (heard "everyone") → "each one" · "overwrite" (heard "override") → "write over" · "Then who
can?" (heard "than who can") → "So who can?" · "Harnad" heard "Harned" = a name, kept · the title bubble moved to "opposite" (it came in too late).
Clip: `big_train_english.mp4` 8.4 s, own sound +15.7 dB to -16 LUFS (a quiet recording).

## §V2 GRAPHICS — "can the slides be more graphical?" (red1, 2026-12-11, on v1: *"it is OK, but can the slides be more graphical?"*)
**Rule (unchanged):** original drawn art only (PIL), no stock, no third-party images; every number/date still from figures.py; voice, timing and
anchors unchanged (the v1 voice + voice_words are reused), so only the pictures and the film are rebuilt.
**What changes:** (1) every picture is drawn at 2× and downscaled (anti-aliased edges; v1 lines were jagged) — a scaling draw proxy, no per-card
code change for scale; (2) translucent fills (RGBA draw), soft gradient backgrounds, drop shadows; (3) each card gets an ILLUSTRATION, not boxes:
| card | v2 picture |
|---|---|
| 1 title | a person's speech bubble "reverse left and right" → a phone whose building turns the WRONG way (curved red arrow) |
| 2 ask | a hand holding a phone; on its screen an isometric house turns as the phone turns; a compass ring |
| 3 11:29 | a code-editor window (title-bar dots, line numbers, the real diff); the minus sign pops in and glows |
| 4 DONE | a notebook page with the lesson; a red rubber stamp "DONE" lands; ribbon "written as a fact" |
| 5 silent hours | a clock whose hands sweep 11:53 → 21:04 over a day-to-night sky; four formula cards, each ticked; "0 commits" counter; the asked-for descriptions as bubbles |
| 6 1990 | an open book with words circling it on a merry-go-round |
| 7–8 layers | an isometric stack of five translucent plates around a speech bubble, each lighting with its icon (books · stars · anchor · mirror loop · thought-cloud with a gauge at 44.4%) |
| 9 phone | one turn (a glowing dot) travelling down six plates under a phone, flipping at 2, 4, 5, wiped red at 6 |
| 10 Braille | a compass dial whose needle moves still → right → left with the three readings; raised braille dots with highlights; a cane |
| 11 21:04 | a film strip of frames, two pens writing the camera, the last pen wins; then the order swapped |
| 12 prior | a bookshelf: spines 2014 · 2016 · 2021 on the right shelf, a hand pulling "flip the sign" from the wrong one |
| 13 since | three tools: a magnifier over runtime values · a debugger (bug + wrench) · a browser window; a phone in a hand outside a dashed line |
| 14 close | a walking figure with a white cane; braille dots trail behind |

## §V2 RESULT (2026-12-11)
**Film:** `~/Videos/Why_Doesnt_AI_Understand_English_EN_v2_2026-12-11.mp4` (277.7 s, 16 cards, -16.8 LUFS) + phone copy `…_v2_phone.mp4` (8,297,148 bytes).
Voice, cues, timing unchanged from v1 (only `diagrams.py` changed): a 2× scaling draw proxy (`P`), LANCZOS downscale, gradient ground, RGBA
blending, shadows/glows, and 14 illustrations per the §V2 table. Render: 2 min 19 s for the first five pictures, all 14 ≈ 6 min on the CPU.
**Witnesses (logs/diagrams_v2*.log, train_v2.log, film_checks_v2.log, film_asr_v2.log, read):** `§DIAG_SYNC` heard, 0 ESTIMATED · `§DIAG_TEXT_OVERLAP`
none · `§PANEL_OVERFLOW` none (one 3 px over-run caught and fixed: "runtime values" label 383 > 380 px) · decode 0 · black none · silence only into the
credits · t == D · `§FILM_ASR_SUMMARY 15/15` · contact sheet checked.
**Bugs the preview caught before the full render:** an RGBA base image makes Pillow's RGBA draw OVERWRITE instead of blend (glows and plates came out
solid) → RGB base · Pillow refuses a corner radius above half the box (the dictionary's small word tags) → radius clamped in the proxy · the phone
card's plates overlapped their labels → narrower plates, labels in a column · the writers card cross-faded two captions on top of each other → one at a time.
