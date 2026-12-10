# ⚠ DO NOT REMOVE — Film 8 "How Does AI Think?" (FILM STYLE 2 = prompts/FILM_NARRATION.md PLAYBOOK D; story method FILM_VIBE_TO_WITNESS.md §PLAYBOOK)
# Scope: spec + sources + build record for this film (possibly a short series). Every voiced line names a source row; numbers from one § log.
# Read the log after every run; the exit code is not evidence.

## ▶ RESUME HERE
**STATUS 2026-12-11: spec + sources + §HELL (21 episodes from git) + §SP1 spine v0 written. NOT BUILT.**
Next: red1 reads §SP1 → read Tao's Mathstodon post first-hand (T1) → build per PLAYBOOK D (copy `scripts/film_shoulders_giants/`; the hell illustration = `diagrams.py`, every chip = a row here).

## The asks (red1, 2026-12-11, verbatim)
> "Perhaps a 'How Does AI Think?' - Using a Language model to figure out a BIM model is a tricky journey and here is why.. (my suggestion)"
> "i go for Film 8 first. We can begin with Terrence Tao statement and then explain the geometry blindness issue which we solved during initial
> IFC to SQLite on ThreeJS which gave us origin/mm-meter/ hell and how does it finally solve it. That can be a few part series on its own.
> Narrative: LLM can solve things but it cannot see. When I initially took IFC to store in SQLite spatial data, i faced geometry hell. You can
> draw out the concocted 'hell' example and then slowly explain how it got sorted out to finally a coherent in Bonsai at first and then the jump
> to ThreeJS PWA which is another wonderful jump from Bonsai Python framework. Again how is that done?"
> "leave the technical note on walk aspect as that can be next part 'Mobile' but we can mentoin in passing as example of how LLM has such
> geometry blindness"
Earlier the same thread: *"i was listening to Terence Tao … who said AI is solving too fast but not able to let humans understand fast enough, and
this gives further impetus to our films - allowing the audience to understand."*

## Sources — Tao (fetched 2026-12-11)
| row | words | where | level |
|---|---|---|---|
| T1 | "the indiscriminate use of powerful solution-extraction tools can achieve the immediate short-term goal … but at the cost of sustaining the ecosystem for the next wave of progress, or in understanding the progress already obtained" | Tao on Mathstodon (mathstodon.xyz/@tao/117237320796901560), as quoted in Decrypt, 9 Sep 2026 (decrypt.co/377818) — the post body itself did NOT load → S2 until read first-hand | S2 |
| T2 | "AI without validation is too unreliable to be of use in any serious application" | Quanta Magazine, "The AI Revolution in Math Has Arrived", K. Kakaes, 13 Apr 2026 | S2 (journalist's quote) |
| T3 | "scattered successes among a big sea of unreported failures" | same Quanta article | S2 |
| T4 | Klowden & Tao, "Mathematical methods and human thought in the age of AI", arXiv 2603.26524, 27 Mar 2026 (abstract speaks of "expanding the capacity for human thought and understanding") | arxiv.org/abs/2603.26524 | S (abstract only) |
Not Tao: "We needed to go back and forth…" in the Quanta piece is Ravi Vakil. "analysis-required" is the Decrypt journalist's framing.

## Sources — the walk, in passing only (full story = the later "Mobile" part)
| row | fact | source |
|---|---|---|
| W1 | 21 Apr 2026 11:29 — the AI "fixed" walk mode's reversed left/right by negating the compass azimuth: `-(heading - trueNorth)` | bim-compiler `82285eb80` "[S207] Fix reversed compass pan" |
| W2 | 21 Apr 2026 21:04 — the real cause was elsewhere: "OrbitControls.update() overwrites camera.quaternion every frame, fighting the DeviceOrientationEvent quaternion. The formula was always correct (confirmed by phone diagnostic: alpha decreases on right turn = W3C convention)." | bim-compiler `88c49ce64` "[S208] Fix walk mode left/right reversal" |
Use in film 8: one line — the model rewrote correct maths because it could not feel which way the phone turned; a person holding the phone settled it.

## §HELL — the geometry-blindness episodes (IFC → SQLite → Bonsai → Three.js PWA) — PENDING the record read
(one row per episode: date · repo + commit · the problem in the record's words · the fix · found by a person looking / a test / a log)
