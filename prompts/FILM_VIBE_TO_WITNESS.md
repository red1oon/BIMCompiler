# ⚠ DO NOT REMOVE — FILM "FROM VIBE TO WITNESS" (follow-up to "Revolution or Renaissance?") — SPEC STUB, 2026-12-09
Scope: plan, then (on red1's go) build a follow-up documentary. Spec before script, script before any render. Every claim on screen or in the voice
traces to a source row or a `§` log line (PRIME RULE). CPU only, harvest what exists (red1, 2026-12-09: "Don't use any heavy GPU. Just harvest
what we got"). Read the build log after every run — exit code is not evidence. Honour this block until the lane is DONE.

## ▶ RESUME HERE ('resume film')
1. Read this file, then the predecessor's spec `prompts/FILM_BUBBLE_PATTERN.md` (style, tempo, sources, builder, lessons) — do not re-derive them.
2. ✅ 2026-12-09: red1 answered (5–7 min, same LinkedIn audience as film 1, Kokoro dialogue) and gave 7 pointers + "frictionless" + "opportunity
   cost" + "Cluetrain". The NARRATIVE SPINE v1 is below (§SPINE). **Next: red1 reads §SPINE; then the 3 ⛔ items; then cues_v1.json.**
3. Build with the same CPU tooling: `scripts/film_bubble_pattern/` (`voice.py` → `train.py <cues.json> <out>`; pictures via `make_panels.py`).
   New builder folder `scripts/film_vibe_witness/` (copy, don't edit film 1's).

## The ask (red1, 2026-12-09, verbatim)
*"I'm thinking of another follow-up film to be done in the new session. About how this project works using vibe. From its prompting to WITNESS.
But it's distinct principles me licensing strategy in face of a new ocean."*
Reading: the sequel answers the first film's question ("what will happen to us?") with HOW this project uses AI without becoming slop:
vibe prompting → spec-first → witnesses that can fail → deterministic runtime with no AI inside; plus WHY the licence (MIT / "information is free")
is the strategy for the new (blue) ocean.

## Sources to harvest (extract, don't invent)
- Rules as written: `CLAUDE.md` (PRIME RULE "extract or compile only", PRIMAL LAW "witness replaces every human visual check", TWIN CARDINAL RULE,
  AD-LAYER LAW, Spec-First, Prompt Preamble "read the log"), `prompts/WITNESS_INTERFACE_FRAMEWORK.md` (incl. §CRISIS: a witness must be able to
  say NO-OP / VACUOUS / WRONG), `reports/Outside_AI_Inside_Judge.md` ("only the application's own deterministic checks decide").
- Positioning memory: "No AI inside" = no AI in the runtime; AI helped write the code and red1 says so openly; guarantees only with a witness that
  can fail (two claims failed on 2026-10-02 and were fixed — tracker in the viewer, schema-invalid IFC export).
- Licence facts already verified: bim-ootb + bim-compiler LICENSE = MIT (FILM_VS_AI_SLOP.md L200); SQLite public domain (sqlite.org, checked
  2026-12-09); the motto — "Information is free, you have to know. Contributors are priceless, you have to be."
- Outside evidence already sourced in FILM_BUBBLE_PATTERN.md: LLM driver non-deterministic (Anthropic docs), AI-in-BIM benchmarks ≈ 50% (BIBIMBAP,
  BIM-Edit), Torvalds "horrible idea from a maintenance standpoint", YouTube/Kapwing 4.7 billion views, Hipp's "no database server" itch.
- ⚠ Existing films that overlap — watch their scripts before writing, do not repeat them: `~/Videos/Vibe_Coding_Honestly_EN_AFTER_2026-11-18_v2.mp4`,
  `When_AI_Dies_CH_EN_AFTER_2026-11-18_v1.mp4`, `Built_To_Be_Read_CH0_EN_AFTER_2026-11-23_v3.mp4`, `Information_is_Free_CH0_EN_rc2.mp4`,
  `Dev_Setup_CH0_EN_AFTER_2026-11-18_v4c.mp4` (find each one's spec via `grep -rl` of its title in prompts/ of bim-compiler and bim-ootb).

## Open questions for red1 (ask once, together)
1. Length and main viewer (developers? LinkedIn decision-makers? the first film's audience?).
2. Voice: Kokoro dialogue (house style) or red1's own voice for the licensing part (presenter lane, `FILM_NARRATION.md` §PRESENTER-OVERLAY)?
3. Licensing: show the full motto ("People are not — you have to pay" middle line, documented in FILM_NARRATION.md) or the two-line form?

## Answers + pointers (red1, 2026-12-09, verbatim — the narration source)
Length/viewer/voice: "~5-7 min, same audience" · "Kokoro dialogue". Motto question deferred by red1: *"Pause here and let me give some pointers then u
devise a suitable narrative. Basically i want to tell my story or strategy why i doing this. U can gather from my notes."*
> 1. FOSS is a amazing counter intuitive strategy to distribute novel works fastest.
> 2. No one can steal what is free, particularly the branding of the name which i have established as red1 as ChatGPT can easily testify.
> 3. A brand new novel idea such as Spatial ERP has to beat the pack and swim from scratch based on merit.
> 4. I am not the smartest person in this room, and someone else, somewhere may use the same idea. So speed of first mover planting on the hill and
> constantly move faster than the rest. IF Linus did not contribute Linux, someone else will. U can gather from my many essays in old adempiere.org wiki archives.
> 5. Vibe assistance is a dream come true. This is a once in a lifetime window to make an impact in this world.
> 6. Never worried about money as it will come to those - Merit before Credit before Profit was my 2001 mantra prior to Contributors are Priceless,
> You have to Be (3rd in the now famous mantra).
> 7. My forte based on ERP Java, is useless if not reinvented here and deployed fast. Particularly not many shared the same double domain interest. I love
> art same like Jobs and 3D gives me that balance out of the boring ERP end. Now it is a daily passion, a hobby that begins to make heads turn and securing
> consulting pieces. See if u can fill in the technical details why MIT License instead of GPL, why even prompting strategy is shared.
> — "basically i bet against the rest by topping the rest. No reason to hold back or half hearted. Frictionless is the best hope to hit the statosphere on this one"
> — "The downside is no one hears or pay attention so i got nothing to lose against another slop. It is opportunity cost economics"
> — "if u can find some MANIFESTO funky material on such spirit it be good" · "there was a MANIFESTO essay famous those days about conversation
> unstoppable as opposed to the corporate frame" → "Yes Cluetrain u got it!"

## Sources harvested 2026-12-09 (S = read first-hand this session, R = red1's account, I = our argument, labelled as such)
- **S · red1, "Contributors Are Priceless", ADempiere wiki, signed "Red1 22:15, 8 November 2006 (EST)"** (Wayback 2023-06-01,
  `web.archive.org/web/20230601011607/https://www.adempiere.com/Contributors_Are_Priceless`). Verbatim lines used:
  "Whenever you learnt of something, you should know that you are not the smartest person on the planet, and thus someone else might have also thought
  of it. The first person who contributes stakes the flag on the mountain" · "So if you do not contribute, someone else will." · heading "What is Free
  Cannot Be Stolen": "If you hide your work under clouds of NDAs, contracts, and lawyer fees you are not actually protecting your IP." · "However, Linux
  cannot be killed. It is free. How do you undercut what is free?" · "Netscape … only converted to Open Source at the very last minute which was in vain."
  · "Many who exploited it first gains. Those who lurks behind shall be losers." · "It is the simplest thing you can do by Releasing Early and Updating Often".
- **S · ADempiere wiki `User:Red1`** (Wayback 2021-09-19): "Red1's Other Mantras: Merit Before Credit Before Profit (mid 80s) · You Have No Idea (late 90s) ·
  Deliverable Has To Be Visible To Be Measurable (early 2000s) · Contributors Are Priceless (2004) · Do Nothing (2007) · I did a lousy job but i got it done
  (2010) · Think about it for a moment (2011) · Do not take my word for it (2012)"; also "Reading the most important Gospel on the subject The Magic Cauldron".
- **S · ADempiere wiki `Red1.org`** (Wayback 2023-03-24): "Red1 also crystalise the Open Source philosophy with a 3-line principle of: Information Is Free
  People Are Not Contributors Are Priceless"; "On September 1st 2006 in the forums of Red1.org the idea of a fork was brought to the compiere community".
- **S · red1, "Future of IDEMPIERE" roadmap post, red1.org forum 2011** (local copy `~/Projects/red1org/…Future of IDEMPIERE.html`): (12) "self publishing
  best protect your brand credit and work merit." (22) "Yes, stealing will still occur … but when well published, the origin and authors will be protected
  and honoured. Thus future is bright thanks to the rules and promise of GPL. … But heh, what is most important we allow EVERYONE to take it."
  (24) "Information is Free, always, and thus no information hiding has and will occur." (25) "I honor and look up to contributors to call them 'priceless'."
- **S · licences.** bim-compiler + bim-ootb `LICENSE` = MIT, "Copyright (c) 2025-2026 Redhuan D. Oon", both repos PUBLIC (`gh repo view`, 2026-12-09).
  MIT text: "to deal in the Software without restriction, including without limitation the rights to use, copy, modify, merge, publish, distribute,
  sublicense, and/or sell" · its one condition: "The above copyright notice and this permission notice shall be included in all copies or substantial
  portions of the Software." GPLv3 (gnu.org text, fetched): §1 "The "source code" for a work means the preferred form of the work for making
  modifications to it." · §5(c) "You must license the entire work, as a whole, under this License to anyone who comes into possession of a copy."
  (GPLv2 §3 has the same "preferred form" sentence.) Stack: SQLite public domain (sqlite.org/copyright.html, checked); three.js MIT (file header
  `SPDX-License-Identifier: MIT` + npm); sql.js MIT (npm); web-ifc MPL-2.0 (npm) — a file-level copyleft, so the card says "almost nothing", not "nothing".
- **S · SQLite's blessing**, header of `src/main.c` (sqlite.org/src raw, fetched): "2001 September 15 … The author disclaims copyright to this source code.
  In place of a legal notice, here is a blessing: May you do good and not evil. May you find forgiveness for yourself and forgive others. May you share
  freely, never taking more than you give."
- **S · The Cluetrain Manifesto** (cluetrain.com, "the site as it existed" when it went live April 1999; Levine, Locke, Searls, Weinberger; site under
  CC BY-SA 4.0 since 2015 — credit on the card, show the banner unaltered): banner image `images/not.gif` "we are not seats or eyeballs or end users or
  consumers. we are human beings - and our reach exceeds your grasp. deal with it." · "A powerful global conversation has begun." · thesis 1 "Markets are
  conversations." · "There are no secrets. The networked market knows more than companies do about their own products." · "We are immune to advertising.
  Just forget it." · close "We are watching. But we are not waiting." · footer "Rip it, steal it, web it, mail it, post it. This message wants to MOVE!"
- **S · New Clues, January 8, 2015** (cluetrain.com/newclues, Searls + Weinberger, the Cluetrain sequel; page says "Fork Me! Use, re-use, share, or
  modify the text of this page. No need to ask permission. This is an open source publishing project."): "It has been sixteen years since our previous
  communication." · three hordes: "The Fools, the businesses that have merely adopted the trappings of the Internet" · "The Marauders understand the
  Internet all too well. They view it as theirs to plunder, extracting our data and money from it" · "But most dangerous of all is the third horde: Us."
  · "The Net's super-power is connection without permission." · "We hold the Internet in common and as unowned." · "Web pages are about connecting.
  Apps are about control." · "It is therefore not time to lean back and consume the oh-so-tasty junk food created by Fools and Marauders".
- **"Is Cluetrain still valid?" (red1, 2026-12-09) — answer for beat 4 (I, built on S rows):** the core holds and its authors re-armed it in 2015
  (connection without permission; the Net held in common). ONE 1999 line broke: "the human voice is unmistakably genuine. It can't be faked." In 2026 it
  can be faked, at scale — that is the slop of film 1 (16 channels, 4.7 billion views, Kapwing count; YouTube's Halprin: viewers "find it off-putting").
  "We are immune to advertising" came true as audience push-back. So the proof moved: **1999 the human voice was the proof; 2026 the proof is a witness
  that can fail.** That is this film's title, said by history, not by us. Honesty rule: this film's own voices are synthetic (Kokoro) → beat 4 SAYS so.
- **S · ESR, The Cathedral and the Bazaar §4** (catb.org): "7. Release early. Release often. And listen to your customers." (red1's 2006 essay echoes it.)
- **S (secondary) · Stewart Brand, first Hackers Conference 1984**, per Wikipedia "Information wants to be free" (transcript from the video, ref. Joshua Gans):
  "information sort of wants to be expensive because it is so valuable … On the other hand, information almost wants to be free because the costs of getting
  it out is getting lower and lower all of the time." → optional card; red1's line 2 ("People are not") is his own answer to Brand's tension.
- **S · project facts (git, origin, 2026-12-09):** bim-compiler 7,564 commits since 2026-01-25; bim-ootb 4,118 since 2026-05-23. Positioning memory:
  2026-10-02 two of our own claims failed their witnesses (a tracker loaded in the viewer; IFC export with schema errors) and were fixed.
  `prompts/BIM_POSITIONING_RESEARCH.md`: researchers found "no sourced demand for ERP linkage" (= the new ocean has no map).
- **Overlap check (ASR of the five films, faster-whisper small.en CPU, `§ASR` 5/5):** "Information is Free" = WHAT is open (prompts counts, docs, languages,
  MIT); "Vibe Coding Honestly" = HOW the witnesses work, with numbers and failures; "When AI Dies" / "Built To Be Read" / "Dev Setup" = the editor and tools.
  NONE says WHY it is given away, the licence choice, or red1's history → this film owns the WHY; the witness beat stays short and points to those films.

## §SPINE v1 — "From Vibe to WITNESS" · sub-line *"Why I give it all away"* (2026-12-09)
**Thesis (red1):** I bet against the rest by topping the rest. Nothing held back. **Frictionless.** Downside = nobody listens, which is the default
anyway → opportunity cost ≈ zero, upside unbounded. Form = the conversation itself (Cluetrain): F asks, M answers as red1 (first person, as in film 1).
~850 spoken words ≈ 6:30–7:00 with cards (beat 4 grew for "still valid?"; trim beat 2 or 10 if over 7:00). Each turn below is the draft voice; the source tag is the row above it traces to.

| # | Beat (time) | Picture (harvest, CPU) | Voice (draft) | Src |
|---|---|---|---|---|
| 0 | COLD OPEN (0:00–0:15) | film 1's last card frozen, then title | F: Last time we asked: what will happen to us? · M: Here is what I did about it. I gave it all away. On purpose. | film 1 |
| 1 | THE BET (0:15–1:00) | Wayback page of the 2006 essay, slow push on the dated signature | F: Why give it away? · M: Because I am betting against the rest, by topping them. I wrote it in 2006: you are not the smartest person on the planet. Someone else might have thought of it too. The first person who contributes stakes the flag on the mountain. · F: And if you don't? · M: Then someone else will. | S essay · R |
| 2 | WHAT CAN'T BE UNDERCUT (1:00–1:25) | essay paragraph on Linux; Netscape line | M: Same essay: Linux cannot be killed. It is free. How do you undercut what is free? And Netscape opened up at the very last minute. In vain. · F: So open first, not last. | S essay |
| 3 | THE NEW OCEAN (1:25–2:05) | card: "Spatial ERP — no category yet"; research note "no sourced demand for ERP linkage" | F: Who is asking for a spatial ERP? · M: Nobody yet. That is the point. A brand-new idea has no shelf and no map. It must swim from scratch, on merit alone. · F: And if nobody listens? · M: Then I have lost nothing. Unheard is the default; the feed is full of slop. Closed and unheard loses everything. Open and unheard loses nothing. That is opportunity cost. | R · S research |
| 4 | CLUETRAIN → NEW CLUES → NOW (2:05–2:50) | cluetrain.com 1999 page, the banner unaltered (credit + CC BY-SA); then New Clues 2015 header; then film 1's YouTube card | F: Isn't that just marketing? · M: The opposite. 1999, four authors wrote it down: markets are conversations. The human voice, they said, can't be faked. · Card holds: *we are human beings - and our reach exceeds your grasp. deal with it.* · F: Still true? · M: Sixteen years on, two of them warned of new hordes: the Marauders who plunder the net, and us, leaning back on junk food. The net's super-power, they wrote, is connection without permission. · M: One line did break. Today a voice can be faked, at scale. Even ours: these two voices are synthetic. · F: Then what is the proof now? · M: Not the voice. A witness that can fail. | S Cluetrain · S New Clues · film 1 · I |
| 5 | FRICTIONLESS: WHY MIT (2:35–3:40) | 2011 forum post line on GPL; then two text cards side by side: GPLv3 §5(c) / MIT grant + its one condition | F: You led ADempiere under the GPL. · M: And in 2011 I wrote: the future is bright thanks to the rules and promise of GPL. But what matters most: we allow everyone to take it. · M: I still believe the last part. So this time, MIT. · F: What is the difference? · M: The GPL says: ship a changed copy, and you must license the entire work, as a whole, under it. A fair rule. And a meeting with a lawyer. MIT asks one thing: keep my name in every copy. Use it, change it, sell it. · F: Even a competitor? · M: Even a competitor. A newcomer cannot afford friction. | S forum · S GPL/MIT · I |
| 6 | THE GROUND UNDER IT (3:40–4:05) | stack card (SQLite PD · three.js MIT · sql.js MIT · web-ifc MPL-2.0), then the blessing in `main.c`, typed | M: And the ground under it asks almost nothing too. The database at its heart has no licence at all. In its place, since 2001, a blessing: may you share freely, never taking more than you give. | S stack · S blessing |
| 7 | WHAT IS FREE CANNOT BE STOLEN (4:05–4:35) | essay heading card; MIT notice line highlighted; paper's dated release | F: Won't someone steal it? · M: I wrote that too: what is free cannot be stolen. Hide your work under NDAs and lawyer fees, and you are not protecting it. Publish it, dated and public, and the record is the proof. MIT's one condition carries my name in every copy. | S essay · S MIT · S paper tag |
| 8 | EVEN THE PROMPTS (4:35–5:15) | the prompts folder scrolling (real repo, no count spoken: film "Information is Free" has them); GPL §1 card | F: But why share how you prompt? · M: The GPL itself defines source code: the preferred form of the work for making modifications to it. When an AI writes the code, that form is the spec and the prompt. Code without its prompts is half the source. · F: Doesn't that help copycats? · M: Copy the prompts and you copy the rules. Spec first. Read the log. A witness that can say it judged nothing. Keep those, and you are not a copycat. You are a contributor. | S GPL §1 · I · CLAUDE.md |
| 9 | FROM VIBE TO WITNESS (5:15–5:45) | red1's old mantras card (wiki) dissolving into real `§` log lines; the PRIMAL LAW line | M: My old mantras came back with new names. Deliverable has to be visible to be measurable: that is the witness line. Do not take my word for it: that is a witness that can fail. Ours did: twice in one day in October, and both got fixed. AI helps write it. No AI runs it. · F: Where are the numbers? · M: In "Vibe Coding Honestly". Link on the card. | S wiki · S memory · film |
| 10 | ONCE IN A LIFETIME (5:45–6:15) | ADempiere-era backdrop → Viewer + Modeller + ERP in one tab; commit-count card | M: Twenty years of ERP in Java is worth nothing unless it is reinvented and shipped fast. Few people love both the ledger and the art. 3D is my balance against the boring end. Vibe assistance is a dream come true: a once-in-a-lifetime window. Now it is a daily passion, and heads are turning. | R |
| 11 | CLOSE (6:15–6:40) | black cards, one line each | M: My oldest mantra: merit before credit before profit. · Motto card. · End card: repos (MIT), the 2006 essay URL, Cluetrain credit (CC BY-SA 4.0), SQLite blessing source. | S wiki · ⛔ |

**Facts the voice must NOT add:** no star/user counts; no "first in the world"; no legal advice (beat 5 states what the two texts SAY, the "lawyer meeting"
is the argument, labelled I here). Name no competitor in a taunt (film 1 rule).
**Not for the film, but red1 should know (surface, not decide):** iDempiere is GPLv2 and the SQLite twin ports its BEHAVIOUR (AD-LAYER LAW reads the GPL
source to port mechanisms). Whether a re-implementation in another language is a derivative work is a legal question this session can't settle; the
MIT claim on the twin rests on it. Owner's call whether to ask counsel; it does not change this film's wording.

## ⛔ Open — only red1 (ask together, once, when he reads §SPINE)
1. **Merit Before Credit Before Profit — year?** red1 today: "my 2001 mantra"; his own wiki page (2021 snapshot): "(mid 80s)". Voice says no year until he picks.
2. **Motto, recommended now = the full three lines** (on his wiki 2023 snapshot: "Information Is Free / People Are Not / Contributors Are Priceless"),
   because this film is about how it pays: the code free, people's time paid (consulting), contributors priceless. Endings "you have to know / you have to
   pay / you have to be" are red1's account (FILM_NARRATION.md §10).
3. **"As ChatGPT can easily testify" (pointer 2)** — kept OUT of §SPINE: a claim about an AI's answer needs a recorded answer (a free-tier query red1 runs
   and records), else it stays out. Also: "same like Jobs" — kept out of the voice; a Jobs quote only with an exact source.
