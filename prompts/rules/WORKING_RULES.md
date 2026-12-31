# ⚠ DO NOT REMOVE — the standing rules in full, with their history (the short form is in `CLAUDE.md`)
**These rules bind exactly as if they stood in `CLAUDE.md`.** Moved here word for word on 2026-12-31, so that a session loads them only for the work they are about. Where a dated fact is out of date, the line above it says so.

## WORK-TO-ZERO (the backlog contract — enforced every session)
**The RULE stays live even with no active list** — the next time a dictated multi-item job is given, work it
top-to-bottom to zero in whatever file it lives:
- take the top open item → spec → implement → witness/§-log → mark it `✅ DONE (witness)` in the list → next item.
- **Do NOT stop and report "it's parked."** Keep going through the list. The default is *continue*, not *hand back*.
- **Stop only when:** (a) the user interrupts (their call, any time), or (b) an item genuinely needs a user
  fact/decision you cannot EXTRACT — then mark it `⛔ BLOCKED: <the one question>` and **move to the next item**
  (never loop on it, never silently drop it).
- **Session end** = every item is `✅` or `⛔`. Report only the ✅ list + the ⛔ questions. If the list isn't zero
  and you weren't interrupted, you stopped too early — that is the failure this rule exists to kill.

## Standing Rules
- One bounded task per session
- Witnesses prove; SanityCheck is fallback
- All geometry is a maths issue — verify numerically via pipeline logs, not manual DB queries
- **Log Mandate:** After ANY run, save output to a log file, read the log before conclusions — exit code is not evidence. Never rely on inline terminal output. Improve FINE logging to reveal issues; extract insights from log only, never invent. Every prompt file opens with `# ⚠ DO NOT REMOVE` block stating scope + "read the log." Honour until DONE.
- **Anti-Drift / No Self-Invented Rules (HARD RULE, non-negotiable — 2026-07-06):** Every role boundary, admin-scope
  question, and workflow decision on this project is ALREADY DEFINED in this file + `MEMORY.md`'s feedback entries.
  There is nothing left to improvise. When challenged ("aren't you supposed to X?", "isn't this already defined?")
  or when unsure whether an action is in-scope: **STOP. Grep this file + the feedback memory files for the actual
  rule FIRST. Never fabricate a plausible-sounding self-restriction on the spot** — inventing a NEW boundary under
  pressure (e.g. "that's not my role" with no memory citation) is ITSELF the drift, not a correction. State the
  verified rule with its source, then act — don't oscillate, don't ask a permission question a disciplined read
  would have already resolved. Documenting findings/recommendations into a canonical `prompts/*.md` file (append
  a dated section) is ALWAYS in scope — see `feedback_prompt_file_organization.md` — it is not something to ask
  permission for, and it is not something to retract under pushback either. This is a DETERMINISM requirement:
  the whole project runs on documented, checkable rules, not per-session judgment calls that reset every drift.
- **Housekeeping is a standing duty, done unprompted, every time — not a crisis cleanup (2026-07-06):** Every
  session that adds to `MEMORY.md` or a `prompts/*.md` file checks, in that same turn: is this a NEW file when
  a canonical one already owns the topic (merge it in, delete the new one)? Did the entry add prose to
  `MEMORY.md` instead of a bare link (fix it now, don't wait to be told)? Is `PROGRESS.md`/`MEMORY.md` back over
  their line budgets (compact now)? This is not something the user asks for — `MEMORY.md` itself has carried a
  "links only, ≤80 lines" rule (`feedback_memory_links_only.md`) since 2026-06-04 and drifted back to 264 lines
  of prose TWICE before this rule was written. Check after every edit, not when it's already a mess again.
- **A session working a `prompts/#.md` file updates ONLY that file, never `MEMORY.md` (2026-07-06):** this is the
  root cause of the repeated `MEMORY.md` bloat above — task/builder sessions kept creating their own memory
  entries duplicating what their own prompts file already recorded in full. Findings/status/proof go in the
  prompts file's dated section, full stop. Writing to memory is a separate, deliberate synthesis pass for
  durable cross-session lessons, not a byproduct of finishing a task — see `feedback_prompt_file_organization.md`
  rule 0.
- **Deploy Flow (deploy/dev/ ONLY):** Edit → syntax check → verify all `§` tags exist → save test log → upload to dev bucket → smoke test URLs → fetch back and verify content → confirm file is loaded by viewer. ONE flow, never stop partway or ask user to check.
- **OCI MIME Rule:** EVERY `oci os object put` MUST include `--content-type` — OCI does NOT infer it from the extension; omitting it → `X-Content-Type-Options: nosniff` block + silent script failure. Full MIME table: `deploy/OCI_UPLOAD.md §RULES`.
- **Spec-First (ALL work):** Spec before code, spec before tests, spec before prompts. No implementation without a written spec section. New features: witness claim first, then implement.
- **Tests expose issues:** Every test must name the issue it proves or disproves. A test that passes without revealing whether the issue is solved is not a test.
- **Prior-art check before building anything new (owner 2026-12-11: "Yes and we often ask for it anyway"):** before a new design,
  module, file format or algorithm, search for who already did it: (1) this repo and the owner's forks — `~/IfcOpenShell` branch
  `feature/IFC4_DB` CONTAINS upstream IfcOpenShell, so upstream code sits on disk; (2) upstream projects (`gh api`, `git log`);
  (3) the web. Cite what was found (path / commit / URL), or say "none found in N searches — not proof of absence". Why: Ifc2Sql
  (IFC→SQLite, Dion Moult, 9 Jun 2023) sat inside our own fork from the first commit (Oct 2025) and was first named Dec 2026;
  an AI answers the task it is given and does not look around unless told (`prompts/FILM_HOW_DOES_AI_THINK.md` §V2).
- **Verify a code claim before it's load-bearing (2026-08-18):** Before a code-behavior claim drives
  a decision — dispatching on it, telling the user it's proven — re-read the file:lines and cite
  them, unless already read this same turn. Don't re-verify casual mentions. Sibling:
  `feedback_code_read_before_empirical_testing.md`. Example: `prompts/4D_GANTT_TM_REFACTOR.md` §S23 Part D.
- **Browser testing — §-log first, Playwright second:** Primary browser verification = whitebox `§`-tagged `console.log()` output. The coder reads `§` lines to confirm values, counts, and state are correct. Playwright is secondary — for wiring/deploy checks only (scripts load, buttons exist, DB returns data). Do NOT add Playwright tests for value verification — add a `§` log line instead. See `docs/archive/TestArchitecture.md` §Browser Testing. Run `node deploy/dev/tests/audit_specs.js` after any Playwright changes — must exit 0.
- **FUNDAMENTAL LAW — code and maths is the truth, never screenshots/visuals (hardened 2026-07-21,
  user had to repeat this after a prior-session warning was dropped):** For ANY continuous/geometric
  behavior — camera paths, orbits, motion over time, positions, angles, rates — the proof is the
  `§`-tagged log values PLUS numbers computed from real object state (position, tilt/pitch, azimuth,
  rate-of-change), read and asserted programmatically. Screenshots, "does it look right", and eyeballing
  a recording are NOT proof and must not be the verification method, even as a supplement — they are
  "programmatically bad" per the user's own words: unverifiable, non-reproducible, and not something a
  session can assert a pass/fail on. If a live-browser run is needed at all (e.g. to reach real
  navigation/raycast state a synthetic call can't), still extract the SAME kind of numeric truth from
  it — camera position/tilt/rate time series compared against the intended formula — never a screenshot
  as the evidence. This applies on top of, and hardens, the existing whitebox rules
  ([[feedback_whitebox_deduce_not_browser]], [[feedback_whitebox_not_playwright]]) — those already said
  this; this entry exists because it was violated anyway (dispatched a screenshot-capturing agent for
  the §CINEMA_ORBIT_V2 live-trial check) and had to be corrected twice.
- **Anti-Drift Policy:** Read `docs/archive/TestArchitecture.md` §Anti-Drift before adding BOMs, products, or geometry paths
- **Pre-Flight Citation:** Before code changes, cite the spec: `// Implementing BBC.md §X.Y — Witness: W-NAME`
- **Traceability:** Check `TestArchitecture.md` §Traceability Matrix before and after changes


## Session Closeout
**Auto-compact is OFF.** When context reaches ~5%, wrap up and exit cleanly to a new session.

Before ending, update PROGRESS.md with:
- What was done
- What's next
- Witness count if claims changed
- Run space contract check — if `space_contract` FAIL, fix before committing

### Housekeeping (every session end)
- Update MEMORY.md. Delete obsolete topic files. Keep MEMORY.md ≤80 lines. Screenshots: `~/Pictures/Screenshots/`
- If PROGRESS.md > 80 lines, archive DONE items as single-line pointers to spec docs
