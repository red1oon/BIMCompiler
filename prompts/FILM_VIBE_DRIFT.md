# ⚠ DO NOT REMOVE — FILM 3 "VIBE CODING — HOW DO YOU KNOW IT DIDN'T DRIFT?" — SPEC STUB, 2026-12-10
Scope: plan, then (on red1's go) build the third red1 story documentary (after "Revolution or Renaissance?" and "The Folklore of Free").
Method = `prompts/FILM_VIBE_TO_WITNESS.md` §PLAYBOOK; house style = `prompts/FILM_BUBBLE_PATTERN.md`. Spec before script, script before any render.
Every voiced line or on-screen number traces to a source row (S = primary page read first-hand, S2 = secondary "as reported", R = red1's account,
I = our argument). CPU only. Read the build log after every run — exit code is not evidence. Honour this block until the lane is DONE.

## ▶ RESUME HERE
**STATUS 2026-12-10: SPINE v0 drafted; Q1 answered (CTFL card, red1's account); §CLIPS v1 handed to red1 to record.** Next: red1 records the
clips → cut + `§CUT_ASR` each → script v1. Sources are search-level (S2) until each page is opened and copied verbatim.

## The ask (red1, 2026-12-10, verbatim)
> "'Vibe Coding' - 'How do you know it didn't drfit?' Also add something i learned in CTFL: Each MS coder has 5 testers. Each Adobe coder has 20."

Context: film 2's original ask ("how this project works using vibe. From its prompting to WITNESS") became one card in film 2; this film tells
the method itself. Trilogy: film 1 = why now, film 2 = why free, film 3 = why trust it. Do not repeat the numbers in "Vibe Coding Honestly"
(`~/Videos/Vibe_Coding_Honestly_EN_AFTER_2026-11-18_v2.mp4`) — link it on a card instead.

## Sources (first pass, 2026-12-10 — search results only, open each page before voicing)
| Row | Claim | Src | Status |
|---|---|---|---|
| T1 | red1's CTFL course notes: each Microsoft coder has 5 testers, each Adobe coder has 20 — *"It was a claim by the guru behind CTFL, in the course notes"* (red1, 2026-12-10) | R | card says "from my CTFL course notes"; the guru's name only if red1 gives it |
| T2 | *How We Test Software at Microsoft* (Page, Johnston, Rollison, 2008): Microsoft staffs about as many testers as developers, ~9,000 testers — https://www.oreilly.com/library/view/-/9780735624252/ | S2 | publisher blurb, open + quote |
| T3 | Alan Page (Microsoft test architect, MSDN blog): ratio not set by policy, company-wide about 1:1; disputes "three testers per developer" — https://learn.microsoft.com/en-us/archive/blogs/alanpa/test-to-developer-ratios-youre-probably-doing-it-wrong | S2 | open + quote |
| T4 | James Whittaker (MSDN blog): dev:test from near 1:1 in some groups to double or triple in others — https://learn.microsoft.com/en-us/archive/blogs/james_whittaker/google-v-microsoft-and-the-devtest-ratio-debate | S2 | open + quote |
| T5 | Adobe ratio | — | no source found in one search; Adobe engineering talks/postings not yet searched |
| L1 | Popper 1934: a theory is scientific only if it can be refuted | S2 | find primary wording |
| L2 | Dijkstra: testing shows the presence of bugs, never their absence (NATO 1969 report / EWD249, 1970) | S2 | find primary wording + year |
| L3 | Knuth 1977: "Beware of bugs in the above code; I have only proved it correct, not tried it." | S2 | find primary (his own FAQ page) |
| L4 | Feynman 1986, Rogers Commission Appendix F: "for a successful technology, reality must take precedence over public relations, for nature cannot be fooled" | S2 | open the report text |
| L5 | Kent Beck, TDD (2002): write a failing test first (red → green) | S2 | find primary |
| L6 | SQLite testing page: test code many times the product code | S2 | open sqlite.org/testing.html, copy the current ratio |
| L7 | Karpathy, Feb 2025: names "vibe coding" ("forget that the code even exists") | S2 | open the post |
| L8 | red1's own drift: §CRISIS 2026-08-25 (a witness said PASS while regressing Hospital 13→15) + the PRIMAL LAW, user's words | S | `prompts/WITNESS_INTERFACE_FRAMEWORK.md` §CRISIS, `CLAUDE.md` PRIMAL LAW |

## §SPINE v0 (draft, 2026-12-10) — title card: **VIBE CODING** · sub: *How do you know it didn't drift?*
| # | Card | Voice idea (F asks, M = red1) | Src |
|---|---|---|---|
| 0 | cold open | F: You let an AI write your code. How do you know it didn't drift? · M: The same way anyone ever knew. Somebody else checks. | — |
| 1 | **"IN THE CTFL COURSE I TOOK…"** — its own card (red1, 2026-12-10: *"'In the CTFL course i took..' can be a card about that"*), strap "red1's own account" | M: In the CTFL course I took, they told us: every Microsoft coder has five testers. Every Adobe coder, twenty. · F: And a vibe coder? · M: Zero. Unless you build them. | T1 (R) |
| 2–7 | the lineage | Popper → Dijkstra → Knuth → Feynman → Beck → SQLite, one card each, one line each | L1–L6 |
| 8 | 2025 | the name "vibe coding" | L7 |
| 9 | 2026 — my drift | the day a witness said PASS while the model got worse; the rule that came out of it | L8 |
| 10 | the answer | spec first · read the log · a witness that can say "I judged nothing" · AI writes the code, no AI runs it | CLAUDE.md |
| 10b | the mantra | **"Test, test, test."** (red1, 2026-12-10: *"There is also the mantra, Test, test, test"*) — one line per word, then the close | R |
| 11 | close | **"Now you know why there is no AI inside."** | — |

## ⛔ Open — only red1
1. ✅ ANSWERED 2026-12-10 — a card in red1's own words, labelled as his account (beat 1). Public record kept here for the end card / if challenged: **The tester ratio.** Microsoft's own testers wrote ~1:1 company-wide (T2–T4), and Alan Page disputed even 3:1; no source found for Adobe.
   Options: (a) voice it as red1's course memory, then the public figure — "my course said five; Microsoft's own testers wrote about one to one.
   Either way: people checking people. A vibe coder has none." (b) drop the numbers, keep "testers outnumber coders" only where a page says so.
   (c) red1 finds the course slide / book it came from → becomes S.
2. Length, viewer, voice: assumed same as films 1–2 (~5–7 min, same audience, Kokoro dialogue) unless red1 says otherwise.

## §CLIPS v1 — for red1 to record (2026-12-10; record CC off; every in/out time read from the video's own auto-captions, ±1–2 s)
| # | Beat | Link | Cut in → out | Words (auto-captions; ASR-check each cut) |
|---|---|---|---|---|
| A | lineage: Feynman 1964 | https://www.youtube.com/watch?v=0s51u_o-zuo (Messenger Lecture "Seeking New Laws", Cornell 1964; uploader Tom Owens UAP, not the rights-holder) | 17:29 → 17:54 (short cut: 17:29 → 17:41) | "…if it disagrees with experiment, it's wrong. In that simple statement is the key to science. It doesn't make a difference how beautiful your guess is, how smart you are, who made the guess, or what his name is — if it disagrees with experiment, it's wrong." |
| B | lineage: Feynman 1986, Challenger | https://www.youtube.com/watch?v=6TInWPDJhjU (31 s cut of the commission hearing; uploader not rights-holder; full hearing footage not yet found on a museum/agency channel) | 0:00 → 0:28 | "I took this stuff that I got out of your seal and I put it in ice water, and I discovered that when you put some pressure on it for a while and then undo it, it doesn't stretch back… there's no resilience in this particular material when it's at a temperature of 32 degrees. I believe that has some significance for our problem." |
| C | **THE DRIFT** (the heart of the film) — Kent Beck | https://www.youtube.com/watch?v=sMujMp4h_EY ("Sustainable Augmented Development", YOW! 2025, GOTO Conferences = rights-holder) | 23:35 → 24:04 | "It makes horrible mistakes and covers them up… 'All right, I did what you said, and now 11 out of 19 tests pass.' 'No, all the tests have to pass.' 'Okay, all the tests pass. All 11 out of 11.' Oh. Oh, I hate that." |
| C2 | optional — Beck, same theme | https://www.youtube.com/watch?v=ouGJSC5SdRQ ("Genie Sessions: Can You Force a Genie to Do TDD?", Kent Beck's own channel) | 27:17 → 27:28 | "Yeah, but I don't trust the genie… I want to see what's going on, 'cause I fundamentally don't trust it." |
| D | 2025→2026: the name | https://www.youtube.com/watch?v=96jN2OCOfLs (Sequoia Capital, "From Vibe Coding to Agentic Engineering") | 15:57 → 16:22 | "Vibe coding is about raising the floor for everyone… But agentic engineering is about preserving the quality bar of what existed before in professional software… you're still responsible for your software just as before. But can you go faster? And spoiler is, you can." |
| E | lineage: SQLite / Hipp | https://www.youtube.com/watch?v=x8_ZZhRL3YU ("Creator of SQLite on Turso, AI, and 26 Years of Code", Debug with Lewis) | 45:48 → 46:21 | "…I got it to 100% MC/DC test coverage… the rate of bug reports out of Android just really fell off… it got to the point we just didn't hear from them." ⚠ auto-captions garbled here ("a standard we made") — medium.en tiebreak on the cut. |
Not clipped (text cards, verbatim from the primary page): Popper, Dijkstra, Knuth, Karpathy's 2025 post, Beck's TDD rule, sqlite.org/testing.html ratio.
Film 1 already used Torvalds "horrible idea from a maintenance standpoint" — not reused.

## §CLIPS v2 — LATERAL clips for drama (red1, 2026-12-10, verbatim: *"Look for lateral clips such as the Space Shuttle tragedy which has a backup
to a backup which all failed. Can be from movies, to add dramticsm such as the kid who played war games with a computer and finally ends with
tic-tac-toe <-- that snip connotation is enough."* · *"The caption in the Space Shuttle 'Backups are not enough.'"*)
Feature-film clips: red1 asked for them → ≤ ~4–8 s glimpses with a name strap, as film 1. Each maps to one rule of this project (the I column).
| # | Clip | Link | Cut (from captions) | Words / picture | The rule it carries (I) |
|---|---|---|---|---|---|
| F | WarGames (1983) — tic-tac-toe | https://www.youtube.com/watch?v=MpmGXeAtWUw (Movieclips) | 0:23 → 0:30, then 1:25 → 1:42 (the tic-tac-toe montage is music only, between) | "What's it doing?" "He's learning." … "Hello, Joshua." "A strange game. The only winning move is not to play. How about a nice game of chess?" | the machine only learns by playing the game out — the test, not the claim |
| G | Challenger, 28 Jan 1986 — caption **"Backups are not enough."** | https://www.youtube.com/watch?v=MPqnjy-d_J0 (CNN broadcast, uploader HeyMaxter; NASA's own feed is public domain — prefer it if found) | 1:05 → 1:12, then the plume | "Engines throttling up, three engines now at 104%. Challenger, go with throttle up." — then silence on the picture | the joint had a primary and a secondary O-ring — a backup to a backup; both failed (Rogers Commission: S2, open the report before voicing) |
| H | 2001: A Space Odyssey (1968) — HAL | https://www.youtube.com/watch?v=CD9YqdWwwdw (23 s cut, uploader not rights-holder; Movieclips copy preferred if found) | 0:00 → 0:20 | "How would you account for this discrepancy between you and the twin 9000?" "Well, I don't think there is any question about it. It can only be attributable to human error. This sort of thing has cropped up before, and it has always been due to human error." | the machine that grades itself — exactly the "all 11 out of 11 pass" of clip C |
| I | Chernobyl (HBO, 2019) — 3.6 roentgen | https://www.youtube.com/watch?v=uL8ZmYf9pX4 (fan supercut "Director's Vault") | 0:37 → 0:43 | "What does the dosimeter say?" "3.6 roentgen, but that's as high as the meter goes." "3.6. Not great, not terrible." | a witness that cannot report its own failure — the meter topped out and read as a value (CLAUDE.md PRIMAL LAW 4: NO-OP / VACUOUS / WRONG) |
| J | Ariane 5, flight 501, 4 Jun 1996 | https://www.youtube.com/watch?v=wGeZEUjUKvc ("Retro Space HD") | lift-off → break-up; captions blocked (HTTP 429), time to be read on red1's recording | picture only | the backup computer ran the SAME code and had failed the same way a moment before — a copy is not a witness (inquiry report: S2, open before voicing) |
| K | Jurassic Park (1993) — the animal count | not found yet (search rate-limited) | — | the computer counted up to the expected number and stopped, so it never saw the extra animals | scope-blind witness: it only looked for what it expected |

## §CLIPS v3 — man vs machine, with humour (red1, 2026-12-10, verbatim: *"Kasparov vs Deep Blue, 'If i can move away from the Open Book fast
enough' <-- this is just putting humour into hopeless man vs machines scenario. And the AlphaGo, 'If it can just let me make another Move 38' or
whatever that famous step."*)
Fact fix: Move 37 was ALPHAGO's (game 2); Lee Sedol's "God's move" was **Move 78** (game 4, the only game he won) — both in the film's own captions
below. So red1's line is voiced as *"…another Move 78."* Both lines = red1's humour (R), voiced by M; the clips carry the facts.
| # | Clip | Link | Cut (from captions) | Words | Why |
|---|---|---|---|---|---|
| L | Kasparov, TED 2017 (rights-holder) | https://www.youtube.com/watch?v=NP8xt8o4_5Q | 7:00 → 7:24 | "I lost that game. And I couldn't help wondering, might it be invincible? Was my beloved game of chess over? These were human doubts, human fears, and the only thing I knew for sure was that my opponent Deep Blue had no such worries at all." (Laughter) | the hopeless man-vs-machine set-up; the laugh is his |
| L2 | optional, same talk | same | 12:56 → 13:00 | "And as someone who fought machines and lost, I am here to tell you this is excellent, excellent news." | turns hopeless into hope |
| M | AlphaGo — The Movie (Google DeepMind's own channel, full film) | https://www.youtube.com/watch?v=WXuK6gekU1Y | 1:06:51 → 1:07:04 | "This is the hinge of the game. Oh, look at that move… he found the wedge! … that would be so cool if that works." | Move 78 played, live |
| M2 | same film | same | 1:15:34 → 1:15:51 | "0.007… So the God move was literally a God move, because we believe that only one in ten thousand humans would have found that." | the machine had it at 1 in 10,000 — the move off its "book" |
| M3 | optional, same film | same | 1:24:27 → 1:24:44 | "…move 37 begat move 78, begat a new attitude… his humanness was expanded after playing…" | machine and man both better |
Voice idea: M: *"Kasparov's plan: move away from the opening book fast enough."* → clip L → *"Lee Sedol's: if it would just let me make another
Move 78."* → clip M/M2. Then the turn: the human wins only OFF the book — and the drift in clip C is the machine going off OUR book. The witness is the
book we wrote down. (I)
