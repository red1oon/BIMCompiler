# ⚠ DO NOT REMOVE — FILM "FROM VIBE TO WITNESS" (follow-up to "Revolution or Renaissance?") — SPEC STUB, 2026-12-09
Scope: plan, then (on red1's go) build a follow-up documentary. Spec before script, script before any render. Every claim on screen or in the voice
traces to a source row or a `§` log line (PRIME RULE). CPU only, harvest what exists (red1, 2026-12-09: "Don't use any heavy GPU. Just harvest
what we got"). Read the build log after every run — exit code is not evidence. Honour this block until the lane is DONE.

## ▶ RESUME HERE ('resume film')
**STATUS 2026-12-10: DONE.** "The Folklore of Free" v2 (`~/Videos/Folklore_of_Free_EN_v2_2026-12-09.mp4`, 6:33) — red1: *"Amazing. i enjoyed it."*
Builder `scripts/film_vibe_witness/` (PR #1744). Notes on v2 → v3 via the rebuild line at the end of this file.
**FILM 3 (2026-12-10): "Vibe Coding — How do you know it didn't drift?" → `prompts/FILM_VIBE_DRIFT.md`.**
**FILM 4 (planned 2026-12-10): "Finding the Holy Grail of ERP" → `prompts/FILM_HOLY_GRAIL.md` (then "The Twin").**
**FILM 5 (2026-12-10): "Cutting ERP Bloat — how we convert iDempiere to SQLite" (= "The Twin") → `prompts/FILM_CUTTING_ERP_BLOAT.md`.**
**BUILD STANDARD = FILM STYLE 2 (owner 2026-12-10): `prompts/FILM_NARRATION.md` ## ▶ PLAYBOOK D.** Starting a NEW documentary? Read §PLAYBOOK below
(the story method) and PLAYBOOK D (the build), then copy `scripts/film_cutting_bloat/` (film 5, the reference build) to a new folder. Film 1's spec
(`prompts/FILM_BUBBLE_PATTERN.md`) holds the house style; this file holds the documentary method.

## §PLAYBOOK — how a red1 story documentary gets made (lessons of films 1 and 2, 2026-12-09/10)
**The story.**
1. Ask red1 once: length + viewer + voice. Then let him give pointers in a stream — he dictates mid-build ("frictionless", "opportunity cost",
   "Cluetrain", "the army", "reborn"). Fold each one in as a beat in his own words; never ask him to restate.
2. **Folklore beats a pitch.** A lineage of real people, year by year, with red1 walking in as one of them (2006), beats any argument about our app.
   The app arrives only at the end, as the consequence ("Now you know why BIM-OOTB is MIT licensed"). red1: "Such literature and narrative is not
   much pushed, so it be good we make such stories."
3. **Open contrarian, with the other side's own words**, then let the people who were there answer on camera (Gates 1976 quote card → the Homebrew
   copiers 2013: "we made Microsoft's fortune for them"). Tell the antagonist with respect; the clip carries the humour.
4. **Two schools, tagged on every card** (COMMERCIAL / COMMUNITY) gives a long timeline a spine; a "crossing over" card (Microsoft ♥ Linux) pays it off.
5. **red1's own archive is the richest source**: his ADempiere wiki pages + essays via the Internet Archive (`archive.org/wayback/available?url=…`,
   then the `…/web/<ts>id_/<url>` raw copy), and `~/Projects/red1org/` (2011 forum posts). His 2006 essay already said what he dictated in 2026 —
   quoting his younger self is the strongest proof of conviction. His own dates win only when his own page agrees (the wiki said "mid 80s"; he confirmed).
6. **Close on a mantra, then one line.** Motto card (full three lines when the film is about how it pays), then the single closing sentence.

**Sources and clips (PRIME RULE: every voiced line = a row in the spec, S / S2 / R).**
7. Text quotes: fetch the primary page (gnu.org, sqlite.org source header, cluetrain.com, catb.org, Stanford Report, Homebrew newsletter via digibarn)
   and copy verbatim; Wikipedia only as S2 with "as reported" on the card; red1's words as R, labelled "red1's own account/count" on screen.
8. **Clips: find the timestamp from captions, never from memory.** `yt-dlp --skip-download --write-auto-subs --sub-langs en --sub-format vtt`
   (works without a JS runtime), `ytsearch6:<query>` with `--flat-playlist --print "%(id)s | %(title)s | %(channel)s"` to find candidates; TED's own
   transcript JSON has ms cue times (ted.com times ≠ YouTube times by ~8 s). Prefer the rights-holder's own channel (TED, Stanford). Give red1 a table:
   link · cut in → out · the exact words. He records with SimpleScreenRecorder into `~/Videos/`.
9. **Cutting red1's recordings**: faster-whisper word timestamps + 50 ms RMS at each edge for the cut points; crop burned YouTube captions
   (`crop=1600:900:160:0`); re-transcribe every cut (`§CUT_ASR`); if small.en and the source captions disagree on a word, run medium.en as the tiebreak
   ("portrait" → "fortune"). Clips live in `~/Videos/film_assets/<film>_clips/`, never in git.
10. Pictures: draw text-heavy cards with PIL (`make_panels.py`, verbatim text, `§PANEL_OVERFLOW` check) — headless-Chrome screenshots of Wayback pages
    come out blank. Archived images may arrive gzip-compressed (`file` it). Feature-film clips: only if red1 insists; he dropped Dirty Harry himself.

**Voice and build (CPU only).**
11. Kokoro dialogue (F asks / M answers as red1, first person) via `voice.py`; voice-only respellings in each card's `pron` (years, BIM-OOTB, GPL, MIT,
    ADempiere, SQLite, ERP, Cluetrain). Speech-check every card's wav (`§VOICE_ASR`) — Kokoro cannot say "theses" ("the C's"/"VCs"): REWORD the line,
    don't respell. Say on screen that the voices are synthetic.
12. `train.py` exits 0 even when a card fails — read the log (`§TRAIN FAIL`); an empty text line (`['', …]`) kills ImageMagick. Run it with
    `PYTHONUNBUFFERED=1` so the log is live.
12b. **Every inserted clip gets its words printed on screen, in good print, at the right moment** (red1, 2026-12-10: *"during inserted clips to
    transcribe what is said in good print over in the film at right spot so can be read also"*). Source of the text = the cut's own `§CUT_ASR` word
    timings, corrected against the source's captions (e.g. "fortune", not "portrait"); one phrase per caption, timed to the words, in the same bottom
    band as the dialogue subtitles but its own style (guest name + quote marks, e.g. white italic) so a viewer can tell guest from narrator.
    v2 does NOT have this: `train.py` only subtitles the Kokoro turns. Fix for the next build: a per-card `"captions": [[t0, t1, "text"], …]` (seconds
    within the clip) in the cue sheet, emitted as ASS events at `plays[i] + t0`; witness = every guest card has ≥1 caption event and the whole-film ASR
    key phrases fall inside a caption's time span. Skip only where the card already prints the same words (the Gates quote card).
13. Film-level witnesses before showing red1: decode errors 0, blackdetect, silencedetect (> 2 s silence only on the credits card — a silent title card
    gets a voice line), a contact sheet of one frame per card (I check layout; red1's eyes are never the test), whole-film ASR with key-phrase FOUND lines.
14. Git: a follow-up commit goes on a FRESH branch off `origin/master` once the PR auto-merged (#1739 merged under a push; moved to #1742). Never
    `git stash` in a worktree (the stash is shared with every other session's).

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

## §SPINE v1 (SUPERSEDED by v2 below — kept for its beats 5–8, which v2 reuses) — "From Vibe to WITNESS" · sub-line *"Why I give it all away"* (2026-12-09)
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

## More pointers (red1, 2026-12-09, verbatim)
> "anyone has similar conviction that going for fame is easier than trying to be rich? Fame has a bigger chance of hitting wealth but if not, there is
> nothing to lose and a life worth passion" · "u can make the entire film about such folklore, and just closing 'Now you know why BIM-OOTB is MIT
> Licensed' .. to make a good story" · "same slide train technique" · "suggest good punchy movie clips for me to capture"

## Folklore sources (S = read first-hand 2026-12-09; S2 = secondary, the page named)
- **1976 · S2** Wikipedia "An Open Letter to Hobbyists" (Gates, letter dated February 3, 1976): "As the majority of hobbyists must be aware, most of you
  steal your software. Hardware must be paid for, but software is something to share. Who cares if the people who worked on it get paid?"
- **1984 · S2** Wikipedia "Information wants to be free" (transcript of the video, ref. Joshua Gans): Brand to Wozniak, "information sort of wants to be
  expensive because it is so valuable … information almost wants to be free because the costs of getting it out is getting lower and lower all of the
  time. So you have these two things fighting against each other." Video = Getty Images footage only (no YouTube upload found) → text card, no clip.
- **1991 · S2** Wikipedia "History of Linux": 25 Aug 1991, comp.os.minix: "I'm doing a (free) operating system (just a hobby, won't be big and
  professional like gnu) for 386(486) AT clones."
- **1991 → 2016 · S** TED2016 "The mind behind Linux", ted.com transcript cues (ms): 192.7 "the project grows and becomes something you want to show off
  to people." 198.6 "Really, this is more of a, "Wow, look at what I did!"" 202.7 "And trust me -- it was not that great back then." 222.8 ""Look, I've
  been working on this for half a year, I'd love to have comments."" 254.2 "I was actually worried about the whole commercial interests coming in."
  1008.6 "And I am not a visionary." 1024.7 "and I want to fix the pothole that's right in front of me".
- **1997 · S** ESR, Cathedral and the Bazaar §4: "7. Release early. Release often. And listen to your customers." · ESR, Homesteading the Noosphere
  (catb.org …/homesteading/ar01s06.html): "In gift cultures, social status is determined not by what you control but by what you give away."
- **1999 · S** Cluetrain + **2015 · S** New Clues (rows above).
- **2001 · S** SQLite blessing (`src/main.c`, "2001 September 15", row above). **S2** Hipp later (search summary, not read first-hand): he "probably would
  have gone with something like the Apache license" knowing what he knows now → NOT voiced unless read first-hand (Changelog #201/#454, simonwillison.net).
- **2001 · S2** Wikipedia "Steve Ballmer": June 2001 he called Linux a "cancer ... in the intellectual property sense"; "viral" = his word for the GPL's
  terms. (Primary = Chicago Sun-Times, 1 June 2001 — not read; card cites "as reported".)
- **2002 · S** Tim O'Reilly, "Piracy is Progressive Taxation" (openp2p.com, 11 Dec 2002, Wayback copy): "Lesson 1 : Obscurity is a far greater threat to
  authors and creative artists than piracy." ← red1's opportunity-cost pointer, in someone else's words 24 years earlier.
- **2005 · S** Jobs, Stanford commencement, 12 June 2005 (Stanford Report text + Stanford's own YouTube upload `UF8uR6Z6KLc`, oEmbed author "Stanford";
  auto-captions read): 13:11 "The Whole Earth Catalog … created by a fellow named Stewart Brand" · "sort of like Google in paperback form" · 14:10 "Stay
  Hungry. Stay Foolish." → the folklore closes its own circle: Brand (1984) → Jobs (2005).
- **2006 · S** red1's essay + red1.org fork + 3-line mantra (rows above). Plus, same essay: "When you make your manuals open and free, you are called in to
  write more as a famous author, or lecture as a famous author" and "The Open Source promise is that you will never be out of a high-value job, but you
  just cannot cash out and retire." ← red1's fame-before-riches, in his own 2006 words.
- **2014 · S2** Nadella's "Microsoft ♥ Linux" slide, San Francisco cloud webcast, Oct 2014 (PCWorld 20 Oct 2014; Microsoft Windows Server blog 6 May 2015
  "Microsoft loves Linux"). No video found → still of the slide.

## §SPINE v2 — FOLKLORE · working title *"The Folklore of Free"* (red1 may keep "From Vibe to WITNESS") · slide train like film 1
Story: fifty years of people who chose fame, sharing and fun over cashing out, told year by year as cards with guest clips; red1 walks in as one of them
in 2006; 2026 adds the new twist (a voice can be faked → the proof is a witness); the choice (MIT, frictionless, opportunity cost) is the payoff;
the last line is red1's: **"Now you know why BIM-OOTB is MIT licensed."** It also answers his motto's first line ("Information is free. You have to
know.") — the film ends on "now you know". ~880 spoken words ≈ 7:00 with clips. F asks, M answers (first person = red1 from 2006 on).

| # | Year card | Picture / guest | Voice (draft) | Src |
|---|---|---|---|---|
| 0 | cold open | black → title | F: Why would anyone give away years of work? · M: There is a folklore about that. Older than me. Let me tell it. | — |
| 1 | 1976 | Gates letter, text card (no scan unless licence checked) | M: 1976. A young founder writes to the hobbyists: most of you steal your software. · F: So sharing was stealing? · M: That was the frame. Hold on to it. | S2 |
| 2 | 1984 | text card, Brand's words, two halves split | M: 1984, a hackers' conference. Stewart Brand to Steve Wozniak: information wants to be expensive, because it is so valuable. And it almost wants to be free, because getting it out costs less every year. Two things, fighting. | S2 |
| 3 | 1991 | Usenet post typed; **CLIP A** Torvalds TED | M: 1991. A student posts: I'm doing a free operating system. Just a hobby. Won't be big and professional. · CLIP A: "…something you want to show off to people. Wow, look at what I did!" · F: Not for money? · M: To show it off. And to get comments. | S2 · S |
| 4 | 1997 | ESR lines, typed | M: 1997. Eric Raymond writes the rule down: release early, release often. And why people do it: in a gift culture, status comes not from what you control, but from what you give away. | S |
| 5 | 1999 | Cluetrain page + banner | M: 1999. Four authors nail it to the web: markets are conversations. · Card: *we are human beings - and our reach exceeds your grasp. deal with it.* | S |
| 6 | 2001 | the blessing, typed into `main.c` | M: 2001. A database engine, in place of a licence, carries a blessing: may you share freely, never taking more than you give. Today there are over a trillion SQLite database files. | S (+ film 1 row: sqlite.org mostdeployed.html "over one trillion" database files) |
| 7 | 2001 | text card | M: Same year. A software giant calls Linux a cancer, in the intellectual-property sense. · F: The frame again. | S2 |
| 8 | 2002 | O'Reilly line, big | M: 2002. Tim O'Reilly answers it: obscurity is a far greater threat to authors than piracy. · F: Being ignored is worse than being copied? · M: Much worse. | S |
| 9 | 2005 | **CLIP B** Jobs, Stanford | M: 2005. Steve Jobs, at Stanford, remembers a catalogue made by that same Stewart Brand. · CLIP B: "Stay hungry. Stay foolish." · M: The folklore, quoting itself. | S |
| 10 | 2006 | red1.org forum + Wayback essay, signature | M: 2006. That is where I come in. On my own forum, a community forks an ERP to keep it free: ADempiere. Two months later I write: you are not the smartest person on the planet. Someone else may have the same idea. The first who contributes stakes the flag on the mountain. If you do not, someone else will. And what is free cannot be stolen. · F: And the money? · M: Open your work and you are called in as the author. You will never be out of a high-value job. You just cannot cash out and retire. | S |
| 11 | 2014 | Nadella slide still | M: 2014. The giant that called it a cancer puts up a slide: Microsoft loves Linux. · F: Thirteen years. · M: The free thing outlived the fight. | S2 |
| 12 | 2015 | New Clues page | M: 2015. The Cluetrain authors warn of new hordes: the Marauders, and us, leaning back. The net's super-power: connection without permission. | S |
| 13 | 2026 | film 1's YouTube card → `§` log lines | M: 2026. A new twist. A voice can be faked now, at scale. Even ours: these two voices are synthetic. · F: Then what is proof? · M: Not the voice. A witness that can fail. AI helps me write the code. No AI runs it. From vibe to witness. | S · film 1 |
| 14 | the choice | GPLv3 §5(c) card vs MIT's one condition; red1's 2011 GPL line | M: So when I chose a licence, I chose the one with no friction. The GPL says: ship a changed copy, license the entire work under it. Fair. And a lawyer's meeting. MIT asks one thing: keep my name on it. In 2011 I wrote: what matters most, we allow everyone to take it. · F: And if nobody listens? · M: Then I lose nothing. Obscurity is the default. Fame may lead to wealth. If not, I still had a life worth the passion. Merit before credit before profit. | S · R |
| 15 | close | motto, three lines; then the last card | M: Information is free. You have to know. People are not. You have to pay. Contributors are priceless. You have to be. · (beat) · **M: Now you know why BIM-OOTB is MIT licensed.** (spoken B-I-M-O-O-T-B via `voice.py` pron map, film 1 fix) · end card: links + every source above. | S wiki · R |

Rules kept from film 1: name no person or company in a TAUNT — beats 1/7/11 quote what they said, dated and sourced, no mockery in the voice; S2 rows
carry "as reported" on the card; the voice says nothing that is not in a row above.

## §CLIPS — for red1 to capture (same as film 1: record CC off; I cut + ASR-check each cut against the words below)
| id | clip | where | cut | words (must match ASR) |
|---|---|---|---|---|
| **A** | Torvalds, TED2016 "The mind behind Linux" | ted.com/talks/linus_torvalds_the_mind_behind_linux (TED's own times; a YouTube copy may differ) | 3:12 → 3:22 (opt. to 3:47) | "the project grows and becomes something you want to show off to people. Really, this is more of a, 'Wow, look at what I did!'" (opt. "…I'd love to have comments.") |
| **B** | Jobs, Stanford 2005 | youtube.com/watch?v=UF8uR6Z6KLc (Stanford channel) | 13:08 → 13:20 and 14:08 → 14:16 | "…The Whole Earth Catalog … created by a fellow named Stewart Brand" · "Stay Hungry. Stay Foolish." |
| C (opt.) | Torvalds, same talk | ted.com, as A | 4:12 → 4:20 | "I was actually worried about the whole commercial interests coming in." |
| D (still) | "Microsoft ♥ Linux" slide, Oct 2014 | Microsoft Windows Server blog, 6 May 2015 ("Microsoft loves Linux") — screenshot the slide image | — | — |
NOT clips (text cards instead): Brand 1984 (Getty footage only), Gates 1976 letter, Linus 1991 post, Ballmer 2001, O'Reilly 2002, the SQLite blessing.
Already used in film 1 — do NOT reuse: Torvalds LF 2025 "horrible idea from a maintenance standpoint", Hipp "Why can't I just read it directly from the disk".

## red1, 2026-12-09 (answers + new opener, verbatim)
> "mid 80s is right, go with full motto. Give me links to the YTs to capture. It be nice if we open with the contrarian Bill Gates story asking people
> not to copy his work - it fits into the narrative, it get stolen anyway, might as well give it away and gain the upper hand - thus the split between
> Commercial vs Community school of thought" · "Such literature and narrative is not much pushed, so it be good we make such stories"
→ ⛔1 RESOLVED: "Merit Before Credit Before Profit (mid 80s)" as on his wiki. ⛔2 RESOLVED: full three-line motto. ⛔3 (ChatGPT testimony) stays out.

## Opener sources (2026-12-09)
- **S · the letter itself**, Homebrew Computer Club Newsletter Vol 2 Issue 1 (digibarn.com reproduction, read): "less than 10% of all Altair owners have
  bought BASIC" · "makes the time spent on Altair BASIC worth less than $2 an hour" · "As the majority of hobbyists must be aware, most of you steal your
  software. Hardware must be paid for, but software is something to share. Who cares if the people who worked on it get paid?" · signed "Bill Gates,
  General Partner, Micro-Soft". Video of the first printing (Computer Notes, Feb 1976): youtube `Mm_x5LRP-fQ`, The Manhattan Rare Book Company, 2:01.
- **S · the copier, on camera** — youtube `Z6KkMAwxuq4` "Bill Gates - First Software Pirate - never seen" (channel Macintosh Anniversary, uploaded
  2014-01-28; description: "filmed at the Homebrew Computer Club reunion November 11, 2013 … Lee Feldenstein is the other person filmed while Dan Sokol"
  — speaker names AS UPLOADED; the card says "Dan Sokol and Lee Felsenstein, Homebrew reunion 2013"). YouTube captions read:
  1:30 "we copied it we passed it around and in doing so we made microsoft's fortune for them" · 2:01 "made about 75 copies brought him to the next club
  meeting … they disappeared in about two minutes" · 2:21 "had bill gates call me and everyone else at the club pirates" · 2:41 "while i may be the first
  software pirate he's definitely the best" · 2:48 "we did the marketing we filled the market with that basic" · 4:27 "what's the most popular basic and
  everyone said microsoft everyone had it no they didn't pay for it mostly but they had it".
  ⚠ copy count: Wikipedia says 50, Sokol says "about 75" → the voice says neither; the clip says its own.
- **S2 · Felsenstein, CHM Oral History 2008** (X4653.2008, as quoted by Wikipedia): the letter "delineated a rift [between] the actual industry where
  there's trying to make money and there's those hobbyist where we're trying to make things happen" · "[Gates' later success] was in a certain measure
  because of what we did, that he said we shouldn't do" → **the two schools, named by someone who was in the room.**
- **S2 · same year, the other school:** early-1976 Apple I ads (Wikipedia, same article): "our philosophy is to provide software for our machines free or at
  minimal cost". And Microsoft moved to fixed-price licences with companies (MITS $31,200 for 6800 BASIC) — the commercial school adapted; hobbyist
  royalties never worked.

## §SPINE v3 — opener replaces v2 beats 0–1; beats 2–15 of v2 follow, each year card tagged **COMMERCIAL** or **COMMUNITY** (two chip colours)
| # | Card | Picture / guest | Voice (draft) | Src |
|---|---|---|---|---|
| 0a | 1976 | **QUOTE CARD first** (red1: "a card first showing that Bill Gates' quote then the clip"): big coloured quotation card, film 1 style, with citation "Bill Gates, An Open Letter to Hobbyists, Homebrew Computer Club Newsletter, 3 Feb 1976" over a dimmed push-in on the first printing (clip L) | F: Can you stop people copying your work? · M: In 1976, a twenty-year-old tried. He wrote to the hobbyists: less than ten percent of you bought my BASIC. My time is worth less than two dollars an hour. Most of you steal your software. | S letter |
| 0b | — | **CLIP C1** Sokol 1:29–1:37 | (guest) "we copied it, we passed it around, and in doing so we made Microsoft's fortune for them." | S |
| 0c | — | **CLIP C2** 2:38–2:47 | (guest) "…while I may be the first software pirate, he's definitely the best." | S |
| 0d | — | **CLIP C3** 4:25–4:36, or text card of Felsenstein 2008 | (guest) "what's the most popular BASIC? … everyone said Microsoft. Everyone had it. No, they didn't pay for it mostly. But they had it." · M: It got copied anyway. And the copying made it the standard. | S · S2 |
| 0e | THE SPLIT | two-colour title card: COMMERCIAL · COMMUNITY | M: That letter split the world into two schools. One guards its work and charges for every copy. The other gives it away, and wins by being everywhere first. · F: Same year? · M: Same year, another small company advertised: our philosophy is to provide software free, or at minimal cost. · F: Which school wins? · M: Watch. | S2 |
| 0f | title | "The Folklore of Free" | — | — |
| → | v2 beats 2–15 | 1984 Brand (both schools in one sentence) · 1991 Linus COMMUNITY · 1997 ESR COMMUNITY · 1999 Cluetrain COMMUNITY · 2001 blessing COMMUNITY · 2001 "cancer" COMMERCIAL · 2002 O'Reilly COMMUNITY · 2005 Jobs (Brand's catalogue) · 2006 red1 COMMUNITY · **2014 "Microsoft ♥ Linux" = COMMERCIAL crosses over** · 2015 New Clues · 2026 witness · the choice · motto · "Now you know why BIM-OOTB is MIT licensed." | |
Beat 14 gains red1's hinge line: "It gets copied anyway. Might as well give it away, and gain the upper hand." (red1, 2026-12-09 — his words.)
Tone rule: the 1976 letter is told as history, with respect: Gates was right that it was his work and that he was not being paid; the film's point is
only which school won the long game, said by the copiers themselves. No mockery in the voice; Sokol's "he's definitely the best" carries the humour.

## §CLIPS v3 — capture list (record CC off; each cut is ASR-checked against the words before use)
| id | link | cut | words |
|---|---|---|---|
| **C1** | https://www.youtube.com/watch?v=Z6KkMAwxuq4 | 1:29 → 1:38 | "we copied it, we passed it around, and in doing so we made Microsoft's fortune for them" |
| **C2** | same | 2:38 → 2:48 | "…while I may be the first software pirate, he's definitely the best" |
| **C3** | same | 4:25 → 4:36 | "what's the most popular BASIC … everyone said Microsoft, everyone had it … they didn't pay for it mostly but they had it" |
| **L** | https://www.youtube.com/watch?v=Mm_x5LRP-fQ | any 8–10 s of the printed letter, no talk needed | (silent B-roll) |
| **A** | https://www.youtube.com/watch?v=o8NPllzkFhE (TED's own channel) | 3:20 → 3:33 | "…something you want to show off to people. Really, this is more of a, 'Wow, look at what I did!'" |
| C (opt.) | same | 4:22 → 4:28 | "I was actually worried about the whole commercial interests coming in." |
| **B** | https://www.youtube.com/watch?v=UF8uR6Z6KLc (Stanford's own channel) | 13:08 → 13:20 and 14:08 → 14:16 | "The Whole Earth Catalog … a fellow named Stewart Brand" · "Stay Hungry. Stay Foolish." |
| D (still) | https://www.microsoft.com/en-us/windows-server/blog/2015/05/06/microsoft-loves-linux | screenshot of the slide | — |
YouTube times above are from each video's own captions (read 2026-12-09); TED's YouTube times differ from ted.com's by ~8 s (ted.com 3:12 = YouTube 3:20).

## Clips CAPTURED + CUT (2026-12-09) → `~/Videos/film_assets/folklore_clips/` (never committed)
Recordings `~/Videos/simplescreenrecorder-2026-12-09_21.{20.56,23.25,25.35,28.04}.mp4` (1920x1080). Cut points from word timings (faster-whisper
small.en, `word_timestamps`) + 50 ms RMS at each edge; x264 crf 17, 24 fps, AAC 48 k, 50/80 ms fades. Each cut re-transcribed (`§CUT_ASR`):
| file | from rec @ | dur | §CUT_ASR (what the cut says) |
|---|---|---|---|
| `Homebrew_CopiedIt_MadeMSFortune_cut_2026-12-09.mp4` | 21.20.56 @6.20–14.30, crop 1600x900+160+0 → 1920x1080 (drops YouTube's burned captions; frames at 1/4/7.5 s checked clean) | 8.17 s | "We copied it, we passed it around, and in doing so, we made Microsoft's fortune for them." (small.en heard "portrait"; medium.en "fortune" p=0.75 = YouTube's own captions → subtitle "fortune"). Shot changes mid-clip (two men: card names "Dan Sokol and Lee Felsenstein, Homebrew reunion 2013", as uploaded) |
| `GatesLetter_1976_Reading_cut_2026-12-09.mp4` | 21.23.25 @17.00–26.95 | 9.96 s | "As the majority of hobbyists must be aware, most of you steal your software. Hardware must be paid for, but software is something to share. Who cares if the people who work on it get paid?" — the bookseller reading the first printing aloud (hands on the page) → plays UNDER the quote card (beat 0a); card text = the letter ("worked"), the reader says "work" |
| `Torvalds_TED2016_ShowOff_cut_2026-12-09.mp4` | 21.25.35 @12.95–25.15 | 12.25 s | "The project grows and becomes something you want to show off to people, right? Really? This is more of a, wow, look at what I did, and trust me, it was not that great back then." |
| `Jobs_Stanford2005_StayHungry_cut_2026-12-09.mp4` | 21.28.04 @5.85–8.38 | 2.58 s | "Stay hungry. Stay foolish." (red1: "just that short phrase"; pillarboxed 4:3 source kept as is) |
C2/C3 (Sokol "first software pirate", "everyone had it") NOT captured → beat 0c/0d drop; C1 carries it, Felsenstein's 2008 line stays a text card.
~~Still to come from red1: Dirty Harry "Go ahead, make my day"** (red1: "Will catch a Dirty Harry make my day clip for u") → slot below. Feature-film
clip: keep it to the one line, ~2 s, credit on the end card (Sudden Impact, 1983, Warner Bros.).~~ **DROPPED (red1: "drop the dirty harry part.. proceed").**

## red1 (2026-12-09, verbatim) → beat 10 grows into THE PROOF
> "and also my story where i became famous as proof that the strategy worked, i ended up learning so much from the big contributors among the
> commnuity, traelled to 41 countries, met many who were amazed and give me kudos. Made my day"
Sources: **R** "41 countries", "learning so much from the big contributors", "kudos", "made my day" = red1's account. **S** his ADempiere wiki `User:Red1`
(Wayback 2021-09-19) lists the travel by date: 2013 Apr–Jul Germany (conference training), Russia, Slovakia, Hungary, Brazil, Venezuela, Japan · Oct 2011–
Feb 2012 Austria, Czech Rep., Germany, France, Colombia, Ecuador, Brazil · 2011 the Philippines · 2010 Tripoli, Benghazi, Damascus, Homs, Aleppo, Singapore,
Bangkok · June 2009 Europe · Feb 2010 Paris · India · Brunei · Cebu · "Meeting with Thai's PM - October 2010" · "Interview in Tokyo - September 2012" ·
the first ADempiere book (Pearson) · "This user is the Benevolent Dictator of ADempiere". **S** his 2006 essay already predicted it: "Or in Red1's case,
you get to lead a global movement."

| # | Card | Picture / guest | Voice (draft) | Src |
|---|---|---|---|---|
| 10b | THE PROOF | world map, pins dropping in date order for the places on his wiki page; counter ends on **41** (labelled "red1's count"); wiki snapshot of "Spreading The Word" | F: Did it work for you? · M: I gave everything away. And I ended up learning from the best contributors in the community. Forty-one countries. Brazil to Japan, Paris to Bangkok. People came up to me amazed, and said thank you. · M: In 2006 I wrote: in Red1's case, you get to lead a global movement. · F: Not rich? · M: Rich enough. It made my day. | R · S wiki · S essay |

## red1 (2026-12-09, verbatim) → two lines for beat "THE ARMY" (2026), before THE TWIST
> "During my travels i came to know how big and complex ERP can be but to finish a full stack to fight the big boys, i would need a huge army and
> probably a decade. Today with Claude Code, i suddenly got that army and it has proven not only convert one but two big projects into a single kernel
> (Bonsai + iDempiere) within a matter of weeks. The vast experience and background pays off as vibe assistant often drift, and i know what guardrails
> to put in to keep it on track" · "ERP's BOM and Hipp's minimalist strategy and local first JS becomes a unified whole in this solo project. I was
> reborn and came back from the cold"
All R (red1's account), voiced in first person; no number added ("weeks" is his word).

## BUILD v1 (2026-12-09) — `scripts/film_vibe_witness/` (copied from film 1's builder, unchanged: voice.py, train.py)
- `make_panels.py` → `~/Videos/film_assets/folklore_pd/p_*.png` + `folklore_clips/GatesLetter_1976_QuoteCard_2026-12-09.mp4` (quote overlay on the
  bookseller's reading; red1: "a card first showing that Bill Gates' quote then the clip"). `§PANEL` 11/11, 0 `§PANEL_OVERFLOW` after two fixes
  (proof panel: years made to match the wiki exactly, Oct 2011–Feb 2012 tour on one row; spacing).
- Wayback page screenshots (headless Chrome) came out blank → not used; the essay is a drawn page with its verbatim text + signature line.
- `gen_cues.py` → `cues_v1.json`: 26 cards, 20 voiced, 787 words; voice-only respellings in `pron` (years, BIM-OOTB, GPL, MIT, ADempiere, SQLite, ERP,
  Cluetrain). `voice.py` `§VOICE_DONE cards=20 total=306.6s`.
- Voice witness (faster-whisper small.en on every card's wav, `§VOICE_ASR` 20/20): misses are digit/spelling forms only (1976, 10%, Stuart/Stewart,
  licence/license, kernel→"colonel" = homophone). Two real faults fixed: "theses" (Kokoro → "the C's"/"VCs") → line reworded "post a manifesto on the
  web. Its first line: markets are conversations."; "Cluetrain" respelled "Clue train".
- v1 film found 3 faults by its own checks (silencedetect + contact sheet): title card 5.7 s silent → voiced ("This is the folklore of free." / "Fifty years
  of it."); essay page cropped by the push-in → still; the army card repeated the close card's picture → text card in red1's words. Build also failed
  silently at card 8 (`convert label:''` on an empty spacer line, exit code 0) — caught in the log, line removed.
- **v2 = `~/Videos/Folklore_of_Free_EN_v2_2026-12-09.mp4`** (never committed): `§TRAIN cards=26 T=393.45` (6:33), `§TRAIN_LOUD I=-16.9 LUFS`,
  66+ subtitle lines, decode errors 0, blackdetect 0, only silence = the 7.6 s credits card. Whole-film ASR (`§FILM_ASR`): 874 heard / 790 scripted
  words, 22 vocab misses all digit/spelling forms; keys FOUND: "made microsoft", "steal your software", "show off", "stay hungry", "now you know why".
  v1 deleted. **Next: red1 watches v2 → notes → v3.** Rebuild: `python3 make_panels.py && python3 gen_cues.py`, then `voice.py cues_v1.json $W`,
  `TRAIN_WORK=$W train.py cues_v1.json <out>` (narration venv python).
