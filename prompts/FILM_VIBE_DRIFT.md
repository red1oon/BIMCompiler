# ⚠ DO NOT REMOVE — FILM 3 "VIBE CODING — HOW DO YOU KNOW IT DIDN'T DRIFT?" — SPEC STUB, 2026-12-10
Scope: plan, then (on red1's go) build the third red1 story documentary (after "Revolution or Renaissance?" and "The Folklore of Free").
Method = `prompts/FILM_VIBE_TO_WITNESS.md` §PLAYBOOK; house style = `prompts/FILM_BUBBLE_PATTERN.md`. Spec before script, script before any render.
Every voiced line or on-screen number traces to a source row (S = primary page read first-hand, S2 = secondary "as reported", R = red1's account,
I = our argument). CPU only. Read the build log after every run — exit code is not evidence. Honour this block until the lane is DONE.

## ▶ RESUME HERE
**STATUS 2026-12-10: SPINE v0 drafted, waiting on red1's answer to ⛔ Q1 (the tester ratio) before the script.** Sources below are search-level
(S2) until each page is opened and copied verbatim.

## The ask (red1, 2026-12-10, verbatim)
> "'Vibe Coding' - 'How do you know it didn't drfit?' Also add something i learned in CTFL: Each MS coder has 5 testers. Each Adobe coder has 20."

Context: film 2's original ask ("how this project works using vibe. From its prompting to WITNESS") became one card in film 2; this film tells
the method itself. Trilogy: film 1 = why now, film 2 = why free, film 3 = why trust it. Do not repeat the numbers in "Vibe Coding Honestly"
(`~/Videos/Vibe_Coding_Honestly_EN_AFTER_2026-11-18_v2.mp4`) — link it on a card instead.

## Sources (first pass, 2026-12-10 — search results only, open each page before voicing)
| Row | Claim | Src | Status |
|---|---|---|---|
| T1 | red1's CTFL course: each Microsoft coder has 5 testers, each Adobe coder has 20 | R | red1's account of the course; no public page found yet |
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
| 1 | THE TESTERS | M: In my tester course, CTFL, I learned: Microsoft, five testers per coder. Adobe, twenty. (wording depends on ⛔ Q1) · F: And a vibe coder? · M: Zero. Unless you build them. | T1–T5 |
| 2–7 | the lineage | Popper → Dijkstra → Knuth → Feynman → Beck → SQLite, one card each, one line each | L1–L6 |
| 8 | 2025 | the name "vibe coding" | L7 |
| 9 | 2026 — my drift | the day a witness said PASS while the model got worse; the rule that came out of it | L8 |
| 10 | the answer | spec first · read the log · a witness that can say "I judged nothing" · AI writes the code, no AI runs it | CLAUDE.md |
| 11 | close | **"Now you know why there is no AI inside."** | — |

## ⛔ Open — only red1
1. **The tester ratio.** Microsoft's own testers wrote ~1:1 company-wide (T2–T4), and Alan Page disputed even 3:1; no source found for Adobe.
   Options: (a) voice it as red1's course memory, then the public figure — "my course said five; Microsoft's own testers wrote about one to one.
   Either way: people checking people. A vibe coder has none." (b) drop the numbers, keep "testers outnumber coders" only where a page says so.
   (c) red1 finds the course slide / book it came from → becomes S.
2. Length, viewer, voice: assumed same as films 1–2 (~5–7 min, same audience, Kokoro dialogue) unless red1 says otherwise.
