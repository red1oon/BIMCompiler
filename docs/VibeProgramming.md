# Vibe Programming — How This Compiler Was Built

> **Foundation:** [The Drift](LAST_MILE_PROBLEM.md) · [TestArchitecture](https://github.com/red1oon/BIMCompiler/blob/master/docs/archive/TestArchitecture.md) · [MANIFESTO](MANIFESTO.md)
> **By the numbers:** [Project Chronology](PROJECT_CHRONOLOGY.md) — dated milestones + commit/fix ledger, Federation → Compiler → Browser.
> **Outside view:** [An outside assessment, fact-checked](#2026-11-an-outside-assessment-fact-checked) (2026-11-18): what an AI reviewer got right, what needed rephrasing, and what it got wrong.
> **Deep dive:** [The 4D Generator](4DGenerator.md) — a full technical case study of the 2026-08-27 turnaround referenced in the Capability Snapshot below: the failure catalogue, the AI-agent process fix, and what's still open.

<div class="bim-banner" markdown>
<b>One human. Zero traditional coding.</b> This compiler was built by a Java-literate ERP architect using AI as a force multiplier — domain expertise steers, AI types at the speed of thought. Current metrics in [PROGRESS.md](https://github.com/red1oon/BIMCompiler/blob/master/PROGRESS.md).
</div>

---

## What Is Vibe Programming?

In February 2025, Andrej Karpathy (co-founder of OpenAI, former Tesla AI director) coined the term:

> *"There's a new kind of coding I call 'vibe coding', where you fully give in to the vibes, embrace exponentials, and forget that the code even exists."*

He described accepting LLM suggestions without fully reading the code, running the app, seeing if it works, and iterating. He noted this works for throwaway weekend projects, not production code.

**This project disagrees with half of that statement.** The BIM Compiler is production-grade — 33 buildings compiled, 6 mathematical gates, deterministic output. But it was built entirely through AI-assisted programming. The difference: **domain expertise is the guard rail, not the code.**

---

## The Industry Numbers

The shift is real. These are the numbers the sceptics should weigh:

| Metric | Figure | Source |
|--------|--------|--------|
| Developers using or planning to use AI tools | 76% (2024) → 84% (2025) | Stack Overflow Developer Survey 2024 / 2025 |
| GitHub Copilot paid users | 2M+ | GitHub, late 2024 |
| Code suggestions accepted (Copilot) | ~30% | GitHub Blog, 2023-2024 |
| Developer task completion speed with AI | 55% faster | GitHub/Microsoft Research, 2023 |
| AI-generated code share in enabled repos | ~46% | GitHub Octoverse 2024 |
| Code churn (new code revised within 2 weeks) | 3.1% (2020) → 5.7% (2024) → 7.1% (2025) | GitClear, 211M-line study, 2025-2026 reports (as first cited; the page answered HTTP 403 on 2026-11-18, so not re-checked) |

That churn trajectory is the one that matters — and it kept climbing after this paper first cited it. Adoption went up; stability did not follow. More usage produced more code, written faster, more of which got rewritten within two weeks. This is the central risk — and the central problem this project solved.

---

## 2026: The Industry Starts Lamenting "Vibe Slop"

Sixteen months after Karpathy's tweet, the term earned an unflattering sequel. In a May 2026 *Wall Street Journal* interview, **Mario Zechner** — an engineer behind Pi, OpenClaw's foundational engine — put it bluntly:

> *"You see infrastructure crumbling, and software is now much, much more buggy than before. We can keep playing this game for a few more months, maybe even years, but eventually it's going to come back to bite us."*

His collaborator **Armin Ronacher** coined the harsher phrase: "vibe slop at inference speeds." Even Karpathy walked part of it back — building his `nanochat` model, he found AI tools "just didn't work well enough at all and net unhelpful," and wrote it by hand instead.

The trend data backs the lament:

| Metric | Figure | Source |
|--------|--------|--------|
| Developers who distrust vs trust the accuracy of AI tools | 46% distrust · 33% trust (2025) | Stack Overflow Developer Survey 2025, survey.stackoverflow.co/2025/ai (read 2026-11-18; corrects an earlier "40% → 29%" row that page does not contain) |
| Developers with a positive opinion of AI tools | 70%+ (2023 and 2024) → 60% (2025) | same page (corrects an earlier "72% (2024)") |
| Cite "almost right, but not quite" as their #1 AI frustration | 45% | Stack Overflow Developer Survey 2025 |
| Spend more time fixing AI output than writing it themselves | 66% | Stack Overflow Developer Survey 2025 |
| Copy-pasted code, share of all lines | 8.3% (2020) → 12.3% (2024) | GitClear AI Copilot Code Quality 2025 (not re-checked, see above) |
| Refactored ("moved") code, share of all lines | 24.1% (2020) → 9.5% (2024) | GitClear AI Copilot Code Quality 2025 (not re-checked, see above) |
| AI-generated code that introduced risky security flaws | in 45% of tests | Veracode, 2025 GenAI Code Security Report page (read 2026-11-18; it names no Java figure, so the earlier "72% for Java" is withdrawn) |
| Enterprise tech leaders seeing more production issues from AI code | 81% | CloudBees State of Code Abundance 2026 |
| ...same leaders still confident shipping it anyway | 92% | CloudBees State of Code Abundance 2026 |
| Fortune 50 monthly AI-code security findings, Dec 2024 → Jun 2025 | ~1,000 → 10,000+ | Apiiro, via Cloud Security Alliance research note 2026 |

**A concrete case:** in March 2026, Amazon suffered two outages within one week, traced in part to AI-assisted code changes — the first cost 120,000 lost orders and 1.6 million website errors, the second 6.3 million lost orders (Business Insider, via CloudBees).

**This project's answer to the lament is not "the sceptics are wrong."** They're right, and the numbers above are worse than when this paper was first written. The disagreement is about the fix. The industry-wide pattern is AI code shipped *without* an independent, deterministic check — trust the vibes, ship, discover the crumbling infrastructure later. This project inverts that: [6 mathematical gates](https://github.com/red1oon/BIMCompiler/blob/master/docs/archive/TestArchitecture.md) that don't care about vibes, where G3 alone can fail a build over one wrong coordinate in 48,428 elements. The backlash is evidence the industry needs more projects built this way, not fewer.

---

## Why It Works Here (And Fails Elsewhere)

Most vibe-coded projects fail because the human doesn't know what correct looks like. They accept whatever the AI produces because they can't evaluate it. The AI is both the author and the reviewer — a closed loop with no external ground truth.

This project has three things most don't:

### 1. A domain expert who knows what correct looks like

The creator, [Redhuan D. Oon](mailto:red1org@gmail.com), has two decades in ERP systems — [ADempiere](https://github.com/adempiere/adempiere) (2006), [iDempiere](https://idempiere.org/) (2010), and the BIM Compiler (2025). He helped start the ADempiere fork that led to iDempiere, wrote plugins and core improvements in Java, and knows the language and the ERP internals. But vibe programming changes the role: instead of typing Java line by line, he **supervises at the speed of thought** — his Java insight provides the key questions that steer the AI, while the AI handles the typing at a pace no human can match.

He writes **specifications**: what M_BOM means, how C_Order flows, why a wall must sit on a slab. The AI writes the Java. The domain expert evaluates whether the output is correct — not just by reading the compiled building, but by asking the precise Java questions that expose whether the AI's implementation actually honours the spec.

This is not a non-programmer hoping AI gets it right. This is a **Java-literate ERP architect using AI as a force multiplier for his domain expertise**.

### 2. Deterministic verification (no "looks right")

Every compiled building passes through [6 mathematical gates](https://github.com/red1oon/BIMCompiler/blob/master/docs/archive/TestArchitecture.md):

| Gate | What it proves |
|------|---------------|
| G1 COUNT | Input BOM quantity = output element count |
| G2 VOLUME | Compiled bounding volume matches reference |
| G3 DIGEST | Per-element spatial SHA-256: reference vs compiled |
| G4 TAMPER | Self-inspection: 20 regex rules (T1–T20) scan source and git history for forbidden shortcuts |
| G5 PROVENANCE | Every output element traces back to a BOM line |
| G6 ISOLATION | No cross-building contamination between compilations |

The AI cannot cheat these gates. G3 alone — a cryptographic digest of the entire output — means a single wrong coordinate in a 48,428-element building fails the build. There is no "close enough."

> **Correction (2026-11-18):** these gates are a *local* discipline, run before committing. No CI job in either repo runs `RosettaStoneGateTest` or the full bim-ootb witness suite. CI runs syntax checks, lint, wiring audits, `scripts/system_is_real.sh`, and about 20 of bim-ootb's 1,491 witness scripts (Code Facts, core purity, the manifest round-trip, the BIM tools; counted from the workflow files 2026-11-18). "Must pass before a commit lands" is a working habit, not a mechanical block.

The same rule reached drawings in December 2026. Our 2D plans looked right, yet the fills of the cut walls lay mirrored, north to south. What stopped "it looks right" from passing was an oracle and a measure: the author's own finished sheets of the same building, compared with ours line by line, in place. [The Rosetta Stone Strategy](TheRosettaStoneStrategy.md#a-second-use-judging-drawings) tells how it was done, what it found, and what one building cannot prove.

### 3. The Drift is tracked, not hidden

When AI-generated code drifts from spec — and it does, consistently — the drift is documented. [The Drift](LAST_MILE_PROBLEM.md) tracks every known failure mode: walls that don't sit on slabs, columns that overlap, coordinates that shift by millimetres. 11 drift points, each citing the spec section it violates.

The project doesn't pretend AI code is perfect. It assumes AI code will drift and builds the infrastructure to catch it.

### 4. Build on known frameworks, never from scratch

This may be the most important lesson after months of vibe programming: **LLMs extrapolate well from established patterns. They hallucinate when there is no pattern to follow.**

Every major module in this project is built on a framework the LLM already knows:

| Module | Framework it builds on | Why the AI gets it right |
|--------|----------------------|------------------------|
| Data model | [iDempiere](https://idempiere.org/) ERP tables (M_Product, M_BOM, C_Order) | 20 years of open-source ERP code in training data |
| Compilation pipeline | [Bill of Materials](https://en.wikipedia.org/wiki/Bill_of_materials) explosion — standard MRP pattern | Textbook manufacturing algorithm, widely documented |
| Geometry verbs | Trigonometry, linear algebra, coordinate transforms | Maths doesn't drift — `cos(30°)` is `cos(30°)` in every language |
| Validation rules | [iDempiere AD_Val_Rule](https://wiki.idempiere.org/) pattern | Same validation framework used across the ERP ecosystem |
| 3D viewport | ~~[Bonsai](https://bonsaibim.org/) / Blender Python API~~ **Deprecated since S195 (2026-04-18):** now Three.js + sql.js WASM in the browser, see [The Browser Pivot](#case-study-the-browser-pivot-s165s231) | Both are heavily represented in training data |
| Test architecture | JUnit 5 + SQLite assertions | Standard Java testing — the AI writes these fluently |

When the AI is asked to "write a BOM explosion algorithm," it draws on thousands of MRP implementations it has seen. When asked to "compute a rafter length from pitch and span," it applies trigonometry it has been trained on extensively. When asked to "create a Blender panel with property fields," it follows Bonsai patterns it has seen in the IfcOpenShell codebase.

The failures come when the AI is asked to do something with **no framework precedent** — spatial reasoning about whether a wall sits on a slab, or whether two columns overlap in 3D space. These are the [drift points](LAST_MILE_PROBLEM.md). The pattern: **known framework = reliable code. Novel spatial reasoning = drift.**

The practical rule: if you can frame your problem as an instance of a pattern the LLM has seen before, vibe programming works. If you're inventing a new pattern, write the spec first and supervise every line.

---

## The Toolchain

This project uses [Claude Code](https://claude.ai/), Anthropic's CLI agent, as the primary development environment. The tools that make it work:

| Tool | Role |
|------|------|
| **Agent** (parallel subprocesses) | ~~4 research threads simultaneously~~ (2025 figure, deprecated) — codebase search, spec verification, test runs in parallel. As of 2026-08-23: also dispatches fully autonomous dev-agent sessions in parallel (write code, prove via witness, commit, push, open PR) — see [Capability Snapshot](#capability-snapshot-dated-baseline) below |
| **Bash** (unrestricted shell) | `mvn compile`, `git`, `sqlite3`, pipeline scripts — the AI runs the full build chain |
| **Grep + Glob** (ripgrep-speed search) | Pattern matching across ~1,300 Java files here plus ~3,300 first-party JS files in bim-ootb (counted 2026-11-18), in milliseconds |
| **Edit** (surgical diff) | One exact string replacement — not whole-file rewrites |
| **Read** (multimodal file access) | Code, images, PDFs, screenshots — the AI reads the same artefacts the architect reads. **Since 2026-08-26 a screenshot is never evidence:** claims are proven by `§`-tagged log values and witness scripts |

### Capability Snapshot — Dated Baseline

A living comparison point, not a one-time claim. **Each revisit adds a new row below — never edit or delete a prior one.** The model roster is pulled from this repo's own commit history (`git log --format="%H" --grep="Claude <name>"`, oldest/newest `%ai`), not from memory — this project's own no-invent rule applies to its own documentation.

| Date | Model roster active in this repo | What was demonstrated | Evidence |
|------|-----------------------------------|------------------------|----------|
| 2026-08-23 | Sonnet 5 (active since 2026-07-02) · Opus 5 (since 2026-07-25) · Fable 5 (since 2026-06-11) — all three were *already* active before this doc's prior 2026-08-09 update. No new model generation shipped in that 2-week window, per this repo's own git history. | 6 parallel, fully autonomous dev-agent sessions (not read-only research threads) — each independently wrote code, ran before/after witness proof, committed, pushed, and opened a PR, across 2 repos. 3 of the 6 hit a mid-task session limit and resumed cleanly with zero rework once it reset. One caught a real bug on its own (a `sql.js` instance-aliasing trap in a memory-leak fix) that the original spec's naive fix would have shipped. A separate review pass caught an ESLint regression in one PR before merge. | bim-ootb PRs #1487, #1488, #1489 · bim-compiler PRs #87, #88, #89, #90 — all reviewed, CI-checked, and squash-merged in the same session |
| 2026-08-27 | Same roster as 2026-08-23 (Sonnet 5, Opus 5, Fable 5) — no new model generation. What changed was the **working pattern**, not the model. | A 4D-scheduling lane had produced three retractions of the same finding in one session the day before, entirely from an unforced habit: a long-running session re-deriving answers its own spec already contained, with no external checkpoint. The fix was not a smarter prompt — it was making the *coordinator* (this session) hold the plan and verify, while every actual code change went to a fresh, single-purpose Opus dispatch with an explicit stop-and-report condition, required to prove its result as a numeric before/after diff of real persisted state, never a screenshot. Six such dispatches ran end-to-end in one sitting: a wrong storey-elevation datum fixed and measured fleet-wide; a safety check proven to have gone stale by reverting the real bug and watching the *old* check stay green on it while the *extended* one correctly failed; a genuine silent-data-loss bug traced to an unrelated cache-eviction module racing against a save (not the save path itself, which is why two earlier sessions searching inside the save path never found it); a broken level-relation swapped for an already-correct one that had been running unused two files away — shipped behind a flag, and correctly left off when its own precondition data was found missing; and a closing audit that caught the coordinator's own blind spot — none of the day's new checks were actually wired into CI, so "green" had been an unrelated smoke suite the whole time. Two of the six also caught the coordinator being wrong: a proposed reuse of an existing UI module's storey logic was refuted with cited evidence before any code was written on it, and a wrong file citation in a dispatch brief was corrected by the agent that received it. A `PreToolUse` hook was also added mid-session to mechanically block edits to the retired code path fleet-wide — proven live with a real blocked `Edit` call, not just documented. Machine/checkout-local only, not portable — the hook lives in `.claude/settings.local.json`, which is gitignored, so it protects every session rooted at this checkout but neither a fresh clone nor a session rooted elsewhere. | bim-ootb PRs #1552, #1554, #1555, #1556, #1557 · bim-compiler `prompts/4D_MODEL_INTEGRITY.md` §A/§I/§L · [4D Generator](4DGenerator.md) · hook at `bim-compiler/.claude/hooks/block_bar_model.sh` |

**How to compare next time:** re-run the model-roster query per name; note whether a new model name appears in the git history since the last row. Describe the largest capability jump as an *actual demonstrated task* from that session's own work — not a benchmark figure pulled from memory, which this doc has no way to verify. **2026-08-27 adds a second axis worth tracking even when the roster doesn't change: did the *working pattern* — bounded dispatch, numeric proof, an audited coordinator — get better, worse, or stay the same?**

The workflow:

```
Architect writes spec (what to build, why, constraints)
     ↓
AI reads spec + existing code + test architecture
     ↓
AI writes code (Java, SQL, YAML)
     ↓
AI runs tests (mvn test, Rosetta Stone gates)
     ↓
Gates pass? → commit. Gates fail? → AI reads drift doc, fixes, retries.
     ↓
Witness scripts assert the result as numbers (§-log values)
     ↓
Witness green? → next task. Witness red? → fix, or log a new drift point.
```

> **Deprecated step (2026-08-26):** the old last step, "architect reviews the compiled building in the Bonsai viewport", is gone. Bonsai left at S195, and a project rule now says the human's eyes are never the test. A witness script replaces every visual check, all the way to editing a Gantt bar.

**Session discipline:** One bounded task per session. The AI reads the spec before writing code. Every code change cites the spec section it implements. Pre-flight citation is mandatory:
```java
// Implementing BBC.md §3.5.2 — Witness: W-FORGE-1
```

---

## What the Sceptics Get Right

The concerns are valid. This project has lived through all of them:

**"AI code drifts from architecture."** Yes. Relentlessly. The AI will invent shortcuts, merge concerns that should be separate, and silently change assumptions. [The Drift](LAST_MILE_PROBLEM.md) exists because this happened dozens of times. The solution is not to stop using AI — it's to build gates that catch the drift before it ships.

**"AI code has more bugs."** True, and getting worse, not better — GitClear's code churn climbed from a 3.1% pre-AI baseline to 7.1% by 2025, and Veracode found risky security flaws in 45% of its tests of AI-generated code (see [2026: The Industry Starts Lamenting "Vibe Slop"](#2026-the-industry-starts-lamenting-vibe-slop) above). This project's answer: 6 gates, 408 tests, 35 reference buildings. The bug rate per shipped line is lower than most hand-written projects because the verification is more rigorous, not because the AI writes better code.

**"You don't understand your own codebase."** Partially true. The architect understands the *architecture* — what each module does, how data flows, what correct output looks like. He does not memorise every Java method signature. This is a feature, not a bug: the spec is the source of truth, not the code. If the code drifts from spec, the code is wrong — regardless of what it says internally.

**"It won't scale."** Tens of thousands of elements in the Terminal building. Multiple pipeline stages. Multiple databases. Dozens of specification documents. The project is larger than most startups' entire codebases. It scales because the architecture scales — not because the AI understands scale.

---

## The Honest Ledger

| What works | What doesn't |
|---|---|
| Spec → code → test → ship pipeline | AI cannot see spatial geometry — walls, slabs, collisions |
| Parallel agents: research threads in 2025, autonomous dev sessions with PRs since 2026-08 | AI invents plausible-looking code that violates spec |
| Deterministic gates catch all regressions | AI cannot evaluate aesthetic quality of compiled buildings |
| Domain expert catches architectural drift | AI forgets constraints from earlier in the conversation |
| Hundreds of bounded sessions, each meant to end with a witness | Long sessions degrade — quality drops past ~80% context |

The project succeeds not because AI is reliable, but because the verification infrastructure assumes AI is unreliable and proves correctness independently.

---

## 2026-11: An Outside Assessment, Fact-Checked

In November 2026 an AI-written assessment of the browser repo, [bim-ootb](https://github.com/red1oon/bim-ootb), came in. Its verdict: the repo is *"not suffering from the typical vibe coding collapse"*, and its design is *"a textbook example of how to engineer around AI scaling limits"*. It is worth keeping because it shows what an outsider concludes from the README alone. It is also worth checking, because this project's own rule is *extract, never invent*. Every claim below was checked against bim-ootb `origin/main` on 2026-11-18.

### What it gets right

| Claim | Check |
|---|---|
| "One person, a machine, various AI led by Claude Code as pair programmer" | The README says this word for word. The repo's first commit is 2026-05-23. |
| The 3D viewer and the ERP share one append-only, hash-chained, signed op-log over SQLite WASM | True. The README says *"Both engines share one signed operation log"*. `erp/kernel_ops.js` chains each op to the previous one by SHA-256 hash, and ops are signed with ECDSA P-256 keys made in the browser (`erp/erp_signer.js`). |
| Vanilla JS, no heavy build chain | True. `package.json` reads *"static browser app (no build)"* and has one runtime dependency (sql.js), with eslint as the only dev tool. Three.js, web-ifc and sql.js are copied into `common/lib`. Keeping it this way is a written owner rule (no TypeScript, bundler or fork reaches the browser). |
| Documentation and stat drift | True. The *"331 files, ~311K lines"* the assessment quoted was a stale row in the BIMCompiler README, so the assessment is itself an example of the drift it describes. A check on 2026-11-18 found more: bim-ootb's README still said *"now 208 modules"* (a July count), and both READMEs called ~2,600 files "app code" when over half were files in `tests/` folders. All three were fixed the same day. |
| Steep learning curve | Fair. A B-rep kernel (occt-wasm), the iDempiere Application Dictionary rewritten as JavaScript folds, and the project's own verbs are a lot to take in before a first useful change. |
| AI pair-programmers invent duplicate helper logic | True, and it is the worst recurring defect. The project now has written rules against it: an ownership table naming the one function that owns each 4D question, and the AD-layer law, *"one implementation per responsibility"*, for the ERP UI. |

### What needs rephrasing

**"Not suffering from collapse."** Better wording: the collapse happens here too, and it gets caught. Three examples from 2026:

- **2026-08-25:** an audit found witness scripts reporting PASS when they had judged nothing.
- **2026-08-26:** one 4D session retracted the same finding three times. Each error was already listed in its own spec.
- **2026-10-04:** a sales cycle marked "fully tested" shipped with master→detail broken on every ERP window.

What differs from typical vibe coding is what came next. Each failure was written down as a rule that the next session reads, and the faulty check was rebuilt so it can report "nothing judged" instead of passing. Collapse is the default. Here the guardrails catch it, usually on a branch, sometimes later.

**"Geometry verified to 0.000 mm by witness scripts that must pass before any commit lands."** The README makes this claim, but nothing enforces it mechanically. bim-ootb CI runs syntax checks, eslint, wiring audits and about 20 of its 1,491 witness scripts (the code-structure and tool checks). The geometry witnesses behind the 0.000 mm claim are not among them. In this repo, no CI job runs the G1–G6 `RosettaStoneGateTest`. "Must pass" is a habit kept by each session, and in August a session found that a day of new checks had never been wired into CI at all.

**"An agent can change one lens without corrupting global state."** The op-log makes state replayable and makes tampering detectable. It does not stop an agent from writing a wrong fold: the master→detail breakage above happened on top of this same log. What keeps changes contained is the rule of one generic engine, not the log by itself.

**"When a module fails, the blast radius stays in that file."** Too strong. Without a build step there is no bundler or dependency tree to break, which is a real gain. But the modules share globals and one service-worker cache list (`viewer/sw.js`). That file is the repo's main source of merge conflicts, and a stale cache version once served old JavaScript to every open tab.

**The numbers.** *"311,000 lines across 331 files"* comes from a stale README table. Measured on 2026-11-18 with the project's own `scripts/code_arch/size_stack.sh`: 1,034 app JS files (316,459 lines) and 63 HTML pages (38,665 lines), out of 4,730 files and 1,087,977 lines in the whole tree. *"119 BIM + 89 ERP modules"* was a July 2026 count; there are now 236 JS files directly under `viewer/` and 189 under `erp/`. *"1,200+ commits in two months"* holds for the first two months (1,258 commits by 2026-07-23). The total is 3,501 commits in six months.

### What it gets wrong

**"Roughly 45% of unreviewed AI code introduces backend or API security flaws."** The source is the Veracode figure cited [above](#2026-the-industry-starts-lamenting-vibe-slop): AI-generated code introduced risky security flaws in 45% of its tests, of every kind. It is not a figure for backend or API flaws.

**"No backend, no cloud API keys, no external connections, so whole classes of bugs are gone by design."** Only partly true. With no app server there is no server-side injection to worry about. But the app does connect out: building databases come from OCI object storage, libraries have a CDN fallback, the Teamwork relay passes through GitHub and Gmail, and the legacy-parity run talks to a real iDempiere over web services. The risk also moves into the browser: script injection, third-party scripts, and signing keys that live in the tab. The attack surface is smaller, not zero.

### A second outside view: does it scale?

A second AI review (Gemini, also November 2026) looked at scale. Its claims were checked the same day against bim-ootb `origin/main` @ `aa427638`, using the project's own measuring command (`scripts/code_arch/size_stack.sh`).

| Claim | Check |
|---|---|
| *"~288,000 lines across ~3,300 files"* | That was this page's own first, wrong figure, corrected the same day. Measured: **1,034 app JS files, 316,459 lines**, plus 63 HTML pages, 38,665 lines. There are also 2,151 witness files (288,521 lines) and 131 third-party library files (421,186 lines). The whole tree is 4,730 files, 1,087,977 lines. |
| *"Most no-build JavaScript projects hit a wall around 30,000–50,000 lines"* | No source given, so not repeated here. |
| Part A's pure core: *"125 files, forbidden=0"* | True, and it runs in CI (W-CORE-PURE). |
| *"Parts B, C and D give you the same guarantees: explicit dependency graphs, typed namespaces with @typedefs, single-owner rules"* | **Not yet, at the time.** Part B had only its check (B0, in CI). Since then the lists are built: the Modeller (2026-11-18), the ERP and the Viewer (2026-11-20) are written from their own `modules.json`. Parts C and D are not started. There are no typed namespaces. Generated declarations (`types/globals.gen.d.ts`) only let the editor follow globals. |
| Part F, Code Facts, works with no AI | True: that is the film *When AI Dies*. |
| *"AST-enforced via espree and TypeScript's parser in CI"* | Partly. W-CORE-PURE and W-MANIFEST-ROUNDTRIP parse with espree in CI. The two Code Facts witnesses that need TypeScript's parser run locally only, because a CI runner does not have the copy inside VS Code. |
| Bottleneck 1: slow checks (*C7 ~57 s re-reading 1,208 loader files; the parity gate 5.5–16 min*) | True, quoted correctly from `prompts/CODE_ARCHITECTURE_DESIGN.md`. CI skips C7 for that reason. |
| Bottleneck 2: one global scope and one precache list per app, with a ceiling *"around 400–500 modules"* | The shared scope is real: 255 script tags in the viewer page, 212 in the ERP page, 66 in the Modeller. The ceiling is a guess, but the ERP's precache list already holds **411 entries** (viewer 296, Modeller 164). The boot-byte budgets it relies on (§F.3) are not set yet; they are due to be proposed on 2026-11-30. |
| Bottleneck 3: onboarding is hard | True. Same as the learning-curve point above. |

### Against the legacy and the peers

The Kernel ERP is a JavaScript fold of iDempiere, so the fair comparison is with iDempiere itself and with the two best-known open-source ERPs. Language shares are GitHub's own byte counts (`gh api repos/<repo>/languages`, read 2026-11-18). iDempiere's size comes from the local source checkout (`87968daa73`, 2026-01-16); the others' databases come from their own dependency files.

| | iDempiere (legacy) | Odoo | ERPNext (on Frappe) | Kernel ERP (this) |
|---|---|---|---|---|
| Main languages | Java 81.9 %, JavaScript 11.4 % | Python 52.5 %, JavaScript 43.2 % | Python 82.6 %, JavaScript 11.8 % (Frappe: Python 52.5 %, JavaScript 26.4 %) | JavaScript 93.7 %, HTML 5.7 % |
| Where the books live | a Java server (OSGi, Jetty, ZK web UI) | a Python server | a Python server | the browser tab, no server |
| Database | PostgreSQL or Oracle | PostgreSQL (`psycopg2`) | MariaDB (`PyMySQL`), PostgreSQL (`psycopg`) | SQLite in the browser (WebAssembly) |
| Developer tools | Eclipse: static types, a compiler, a debugger | Python tooling | Python tooling | VS Code + Code Facts; no static types, by rule |
| Size | 4,465 Java files, 1,427,147 lines | — | — | `erp/`: 318 JS files, 70,362 lines |
| GitHub stars | 677 | 55,875 | 41,393 | 17 (bim-ootb) |
| Proof of equal results | the oracle | — | — | 113 of 113 scenarios match legacy books, 0 differ; 19 of 34 document tables covered; 350 of 370 windows identical (parallel run log, 2026-10-12) |

**What the choice of JavaScript buys:** the browser runs only JavaScript (and WebAssembly), so one language covers the screen *and* the books, and the whole ERP works offline in a tab. Odoo and ERPNext already write a large share of their code in JavaScript for the screen, but their books still need a server and a database server.

**What it costs:** no static types and no compiler to catch a wrong call before it runs, which is iDempiere's strongest point; that gap is filled by witnesses and Code Facts, not by the language. Money needs exact decimals (`bigdecimal.js`), because JavaScript numbers are floating point. One tab has the memory of one tab: the measured cost is about 0.17 GB of heap per million vertices on the BIM side, fitted over three buildings and so only indicative ([BrowserScaleBenchmark](BrowserScaleBenchmark.md)). And the peers have communities thousands of times larger.

---

## Case Study: RTree Federation Viewer (S180–S189)

The strongest evidence for vibe programming at scale is the RTree federation viewer — a city-scale BIM viewer built inside Blender's Bonsai addon in ~3 weeks of Claude-assisted sessions.

### What was built

| Component | Lines | What it does |
|-----------|-------|-------------|
| `operator.py` | ~9,200 | Modal loaders, BACKEND bake pipeline, live-link, navigation, shred, distro |
| `bbox_visualization.py` | ~1,300 | GPU draw handler, RTree spatial queries, search, drill-down (L0→L1→L2) |
| `blend_cache.py` | ~1,400 | Full load, BLOB tessellation from SQLite, LOD manager |
| `blob_tessellate_worker.py` | ~420 | Discipline-based chunk baking subprocess |
| UI panels, logging, tests | ~800 | N-panel cockpit, discipline bars, storey filter |
| **Total** | **~13,000** | **Complete BIM federation viewer** |

### Proven at scale

- **1,063,911 elements** in sandbox city (12 disciplines, 33 buildings)
- **190,000 meshes** tessellated from SQLite BLOBs in <45s
- **Fine-grained Outliner** — VENT/HEAT/PLB/SAN/HVAC/ARC/STR/VOID, not generic MEP
- **Session .blend ~1MB** — links to baked chunks, instant save
- Posted to [osARCH forum](https://community.osarch.org/) with video proof (April 2026)

### What it would cost without AI

| Approach | Team | Duration | Cost (USD) |
|----------|------|----------|------------|
| Expert team (3–4 people) | Blender dev + BIM domain + perf engineer | 6–9 months | $150–300K |
| Single senior generalist | Blender + IFC + SQLite + GPU (rare unicorn) | 12–18 months | $120–200K |
| Outsource to BIM software firm | Contract team | 9–12 months | $200–400K |
| **Claude-assisted (actual)** | **1 domain expert + Claude Code** | **~3 weeks** | **Subscription** |

The skill intersection — `bpy.data.libraries.load(link=True)` + `IfcOpenShell geom.iterator()` + SQLite RTree + Blender GPU instancing + BIM domain knowledge — exists in perhaps 50 people worldwide. Hiring even one of them takes months.

### Why the multiplier is so large

**Iteration speed.** Each "try → see in Blender → fix" loop (baked-link path, disc suffixes, chunk naming, fly-to distance, Outliner hierarchy) takes 5–10 minutes with Claude. A developer would need a day per loop — reading Blender API docs, testing, debugging. S189 alone had ~30 such loops.

**Dead-end detection.** GN mode (Geometry Nodes instancing) was explored S165–S176 then halted — 8-minute evaluation overhead at 500 modifier trees made it unviable. A hired team would have burned weeks before discovering that. Claude explored it in 3 sessions.

**Domain bridging.** The architect brings "PLB pipes should not inflate the building bbox" and "disciplines must be contiguous per chunk." Claude brings `bpy.ops.wm.redraw_timer(type='DRAW_WIN_SWAP', iterations=1)` to force status bar updates during blocking loads. Neither alone could have built this.

---

## Case Study: The Browser Pivot (S165–S231)

The second case study is more instructive than the first, because it documents a **complete architectural reversal** — built collaboratively across 190+ sessions with Claude Code (1,400+ commits to date), where each session's constraints forced the next decision.

### Key turning points at a glance

| Date | Event | Significance |
|------|-------|-------------|
| [2025-10-30](https://github.com/red1oon/IfcOpenShell/commit/f410e32a13297355d8d5aed444ed176dd18e70a0) | "Full IFC4 database extraction and loading — MILESTONE" in the IfcOpenShell federation branch | **True origin.** First proof that IFC could become a queryable SQLite DB inside Bonsai/Blender. |
| [2025-12-18](https://github.com/red1oon/IfcOpenShell/commit/bc76b7123ef8ebc73155fc20a4714f42eaec1029) | PDF Terrain + federation GI database | DB-as-scene-data extended beyond pure IFC geometry |
| [2026-01-25](https://github.com/red1oon/BIMCompiler/commit/1702488d9c974310179d4d111e99e40cfaf1f113) | BIM Compiler repo created; Phase 3+4 Wall/Pipe builders | Work moved into standalone compiler repo; 190+ sessions begin |
| [2026-04-11](https://github.com/red1oon/BIMCompiler/commit/f116fdde35eeccbc1d69dc533a89df17bf38a687) | S173 — library-linked geometry pipeline | **Two-DB split born:** BLOBs in `library.db`, hashes in `extracted.db` |
| [2026-04-11](https://github.com/red1oon/BIMCompiler/commit/f3d2902b2b7fb578b8916565d9db7f1ee76f69bf) | S172 — `geom.iterator()` replaces `create_shape()` | Hash-addressed geometry dedup; 123K unique meshes serve 1M elements |
| [2026-04-12](https://github.com/red1oon/BIMCompiler/commit/2bb9335ed64d6fa8b352cc438872f6a6d4d5e70a) | S175 — GN 500-tree overhead confirmed | **GN halted.** Blender's own instancer had a hard ceiling at building scale |
| [2026-04-18](https://github.com/red1oon/BIMCompiler/commit/66fc9413a9ed8c3ac0b9d900634c57ba2a7e9e65) | S195 — "Direct DB Streaming — no .blend files" | **Bonsai out. Browser in.** Float32 BLOBs work in Python *and* JavaScript — the schema was always the portable part |
| [2026-04-20](https://github.com/red1oon/BIMCompiler/commit/7a19d6e2543aeae89d93d80042bb8704793da193) | S200 — BIM OOTB: single HTML + two DBs + sql.js WASM | **Bonsai becomes optional.** 126K elements in a browser tab, zero install |
| [2026-04-24](https://github.com/red1oon/BIMCompiler/commit/788eb47cc302b680025af07d7f55cc20de0ae742) | S220 — IFC import direct in browser via web-ifc WASM | Full round-trip closes: IFC → browser → same schema → viewer |
| [2026-04-27](https://github.com/red1oon/BIMCompiler/commit/9cca45a365d6dfaa650995288f62f1e08fec8926) | S231 — InstancedMesh, 85% draw call reduction | Hash-addressed schema pays dividends: instancing needed no schema change |
| 2026-04-29 | `docs/SQLite3D_Schema.md` published | Schema formalised as a candidate open standard |

### The assumption we started with

From S165 onward, the viewer was Blender + Bonsai. The BIM compiler produced SQLite databases; Bonsai loaded them. This was the right assumption at the time: Bonsai had GPU rendering, IFC awareness, and a Python plugin API. The goal was city-scale BIM federation inside Blender — a direct extension of the work that began in the [IfcOpenShell federation branch in October 2025](https://github.com/red1oon/IfcOpenShell/commit/f410e32a13297355d8d5aed444ed176dd18e70a0).

### S165–S174: Building the world's most sophisticated Blender BIM viewer

The first attempt at scale used **Geometry Nodes (GN)** — Blender's node-based instancing system — to render 1M elements as GPU instances. By S172, [`geom.iterator()` replaced the slower `create_shape()`](https://github.com/red1oon/BIMCompiler/commit/f3d2902b2b7fb578b8916565d9db7f1ee76f69bf) per-element tessellator, and BLOBs started flowing from SQLite into Blender via `from_pydata()`.

The architecture at S174 was impressive:

- 3-building pipeline (Clinic / Hospital / Terminal), parallel discipline merge
- 123,573 unique meshes in a 305MB `library.blend`
- Hash-addressed geometry deduplication: identical components share one mesh
- `element_instances.geometry_hash` → `component_geometries.vertices BLOB` — [the two-DB split was born here](https://github.com/red1oon/BIMCompiler/commit/f116fdde35eeccbc1d69dc533a89df17bf38a687), not in the browser

### S175: The wall that stopped GN

**One number killed Geometry Nodes:** at 500 modifier trees (each GN instance is a modifier), Blender's evaluation overhead hit **8 minutes per viewport interaction**. The user could not orbit the model. No GN optimisation — chunking, lazy eval, batch size tuning — changed this. [S175 session 2 confirmed it](https://github.com/red1oon/BIMCompiler/commit/2bb9335ed64d6fa8b352cc438872f6a6d4d5e70a): `Collection Info` node with >7K objects causes viewport hang. GN was [halted at S176](https://github.com/red1oon/BIMCompiler/commit/9d1fc6d810993677a4bccab6bc6fa60a7988d5c4).

This was the first crack: the assumed viewer technology had a hard ceiling we hit at real building scale.

### S180–S189: RTree rescues Blender

With GN abandoned, S180 introduced the **RTree Stingy Loader** — load geometry only for elements near the camera, shred everything else, query the SQLite R-tree for the next batch. This worked: `<1s` to first mesh in the viewport at S184. S189 added BLOB tessellation via `from_pydata()` — no `library.blend` file, geometry reconstructed directly from SQLite bytes in Python.

But Blender's save pipeline had its own ceiling. A session `.blend` linking 190K meshes to a baked library file was 300MB+. Every code change required baking. The bake took 45 minutes for a full city. Users needed Blender installed. They needed the Python addon configured. They needed the DB file paths set in the N-panel.

The second crack: Blender was the bottleneck, not the data.

### S192–S193: The last Blender steps

S192 bridged the BLOB gap to the browser — the first time geometry from `component_geometries` was served to a client other than Blender. S193 implemented DLOD auto-linker: `.blend` link/unlink by camera position. These were still Blender sessions. The pivot hadn't happened yet. (DLOD later rewritten as S274 per-slot frustum culling — see `docs/FeatureComparison.md` §Visibility Culling.)

### S195: Bonsai out. Browser in.

The [S195 commit](https://github.com/red1oon/BIMCompiler/commit/66fc9413a9ed8c3ac0b9d900634c57ba2a7e9e65) is where everything flips:

```
[S195] Direct DB Streaming — camera-driven mesh from BLOBs, no .blend files
```

Five months of Blender sessions. 500 modifier trees. 45-minute bake cycles. A 300MB session `.blend`. All of it dissolved by a single realisation: **the data format was the viewer interface, not the Blender addon API.**

If `from_pydata()` in Python could reconstruct a mesh from a BLOB, so could `new Float32Array(blob)` in JavaScript. The BLOB didn't care what consumed it. The SQLite file didn't care what opened it — Blender or a browser tab. Both were doing the same thing: deserialising `float32` bytes and handing them to a renderer.

Bonsai had been the assumed destination since October 2025. S195 made it optional in one session. The schema — built under Blender's constraints — turned out to be the portable part. Everything else was just a renderer.

### S200: BIM OOTB — Two DBs. One browser. Zero install.

```
[S200] BIM OOTB — single HTML + Two DBs + sql.js WASM + Three.js. No server.
Proven at 126K elements (LTU AHouse).
```
([commit 7a19d6e](https://github.com/red1oon/BIMCompiler/commit/7a19d6e2543aeae89d93d80042bb8704793da193))

No Bonsai. No Blender. No server. The same two DBs — `_extracted.db` (semantic index) and `_library.db` (BLOB geometry pool) — that the Blender viewer had been reading since S168 were now loaded into a browser tab via `fetch()` and opened with `new SQL.Database(new Uint8Array(buf))`.

The coordinate transform (`IFC X,Y,Z → Three.js X,Z,-Y`) was the only thing that changed. The schema was identical. The BLOBs were identical. The hash-addressed deduplication was identical.

### S220: IFC import in the browser

```
[S220] IFC import: coord fix, unit scaling, material extraction, boolean openings
```
([commit 788eb47](https://github.com/red1oon/BIMCompiler/commit/788eb47cc302b680025af07d7f55cc20de0ae742))

With web-ifc WASM parsing IFC directly in the browser, the full round-trip closed: IFC → browser → same `_extracted.db` + `_library.db` schema → viewer. Bonsai was no longer needed to create the DBs either.

The Bonsai addon — the assumed viewer from S165 — became one of several *optional* consumers of a schema that now ran everywhere.

### S231: InstancedMesh — the schema pays dividends

```
[S231] TE BOM storey fix + InstancedMesh 85% draw call reduction
```
([commit 9cca45a](https://github.com/red1oon/BIMCompiler/commit/9cca45a365d6dfaa650995288f62f1e08fec8926))

Because geometry is hash-addressed from the beginning — not as a performance optimisation but as a consequence of how the extractor works — instancing in the browser required no schema change. Elements with the same `geometry_hash` were grouped in one SQL query result. `THREE.InstancedMesh` consumed them directly. 85% draw call reduction on a 48K-element Terminal building, with no change to the DB.

### What vibe programming produced

The schema in [SQLite3D_Schema.md](https://github.com/red1oon/BIMCompiler/blob/master/docs/internal/SQLite3D_Schema.md) was not designed top-down. It emerged from 60+ sessions of constraint-driven iteration:

| Session | Constraint | Schema consequence |
|---------|-----------|-------------------|
| S168 | Blender session save was too large with BLOBs inlined | Two-DB split: BLOBs in `library.db`, hashes in `extracted.db` |
| S172 | `create_shape()` per element was O(n) and slow | `geom.iterator()` + SHA256 hash-addressed `component_geometries` |
| S173 | 30 buildings needed the same door mesh without copying it | Hash dedup: 123K unique meshes serve 1M elements |
| S175 | GN 500-tree overhead — Blender viewer had a hard ceiling | R-tree virtual table for spatial queries without in-memory BVH |
| S195 | Blender save pipeline was the bottleneck, not the data | Float32 BLOB format works in any language — Python or JS |
| S200 | Zero-install requirement for site use | sql.js WASM opens the same SQLite file in the browser |
| S231 | Mobile draw call budget | `geometry_hash` grouping → `THREE.InstancedMesh` with no schema change |

Each constraint was discovered in practice, not anticipated. Claude Code explored the solution space; the domain expert evaluated whether each result was correct. The schema that emerged is now published as a candidate open standard — not because it was designed to be one, but because 60 sessions of real-world pressure produced something that actually works.

---

## The Technology Convergence — Why This Was Impossible Before 2025

The BIM OOTB browser viewer and clash detection system depends on a stack that only became viable in 2025-2026. None of these components existed in production-ready form two years earlier.

### Timeline of Key Dependencies (npm / GitHub release dates)

The packages existed for years. But **production stability** — the point where you can trust them with a 48K-element building on a phone — converged in a narrow window.

| Technology | First release | Production-stable | Exact date | What it enabled |
|-----------|--------------|-------------------|------------|----------------|
| **sql.js** | v0.1.1 (May 2014) | v1.10.3 | **14 Apr 2024** | WASM SQLite — reliable memory, large DBs, no crashes |
| **sql.js** | | v1.12.0 | **29 Oct 2024** | Last stability fix before our Oct 2025 discovery |
| **rtree-sql.js** | v1.0.0 (Oct 2019) | v1.7.0 | **3 Jun 2022** | R-tree WASM — O(n log N) spatial clash queries in browser |
| **Three.js** | r1 (2010) | r128 | **23 Apr 2021** | Stable InstancedMesh — 48K elements, mobile GPU viable |
| **web-ifc** | v0.0.36 (Aug 2022) | v0.0.57-0.0.66 | **Aug–Nov 2024** | 10 releases in 4 months — IFC4 tessellation hardened |
| **web-ifc** | | v0.0.72 | **2 Oct 2025** | Released the same month we discovered spatial DB |
| **Web Share API** | Chrome 89 (Mar 2021) | Safari 15 | **Sep 2021** | File sharing (images + text) to WhatsApp/Telegram |
| **Service Workers** | Chrome 40 (2015) | Safari + Chrome stable | **2023–2024** | Reliable offline PWA with WASM + DB caching |
| **Claude Code** | | Anthropic CLI | **2025** | AI pair programming — domain expert + AI |
| **rvt-rs** | repo 19 Apr 2026; v0.2.0 (23 Sep 2026) | v0.29.0 | **9 Dec 2026** | Open clean-room reader of Revit's native `.rvt` (Apache-2.0): a Revit file read to IFC inside a browser tab — no Revit, no Autodesk code |
| **RvtIO** | v0.1.0 (**31 Oct 2026**) | v0.9.0 | **15 Dec 2026** | Open clean-room `.rvt` reader that also **writes** parameters (MIT, IOExtend). Our write engine from 16 Dec 2026; Revit 2026.1 opened a file it edited and the edited Marks read back on 17 Dec 2026 |
| **NwcIO** | v0.1.1 (10 Nov 2026) | v0.21.0 | **14 Dec 2026** | Open reader of Navisworks `.nwc` / `.nwd` (MIT), same main author as RvtIO — the coordination layer (federated model, clash, Timeliner) |

### The Critical Convergence

Three things happened in the same narrow window:

1. **sql.js v1.12.0** (29 Oct 2024) — fixed WASM memory stability for large databases. Without this, a 48K-element building would crash the browser tab.
2. **web-ifc v0.0.57–0.0.72** (Aug 2024 – Oct 2025) — a burst of 16 releases that hardened IFC4 tessellation. The parser we built on (v0.0.72) was released the same month we started the project.
3. **rtree-sql.js v1.7.0** (Jun 2022) — existed for 3 years but was obscure. Nobody had combined it with Three.js for BIM clash detection. The discovery was ours.

### The Second Convergence — Native Revit Files (Dec 2026)

The first convergence opened IFC in the browser. The second opened **Revit's own file format**, and it came even closer in time:

1. **rvt-rs** (repo April 2026, v0.29.0 on 9 Dec 2026) — read a native `.rvt` to IFC with no Revit installed; we pinned v0.29.0 and run it in the tab and in a local helper.
2. **RvtIO** — its first release (v0.1.0) is dated **31 Oct 2026**. The version we pinned (v0.9.0) was released on **15 Dec 2026, one day before we adopted it** as our write engine (16 Dec 2026). On **17 Dec 2026** Revit 2026.1 opened a file it had edited for us and the edited Marks read back: **47 days** from RvtIO's first release to a Revit-accepted write-back. For comparison, the IFC parser of the first convergence (web-ifc v0.0.72) was released in the same month the project started.
3. **NwcIO** (10 Nov 2026, same main author) — the Navisworks side, read the same way.

**Years, months, then days.** Read the dates in the table above as lead times, from the release we depend on to the day we first leaned on it:

| What we leaned on | Its release | The day we first stood on it | Lead time |
|---|---|---|---|
| Three.js instancing (r128) | 23 Apr 2021 | 20 Apr 2026, the first browser viewer | 5 years |
| The R-tree in the browser (rtree-sql.js v1.7.0) | 3 Jun 2022 | 20 Apr 2026 at the earliest | at least 3 years 10 months |
| SQLite in the browser, stable for large files (sql.js v1.12.0) | 29 Oct 2024 | 20 Apr 2026, the first browser viewer | about 18 months |
| The IFC parser (web-ifc v0.0.72) | 2 Oct 2025 | 24 Apr 2026, IFC opened in the browser | about 6½ months |
| The Revit reader (rvt-rs v0.29.0) | 9 Dec 2026 | 15 Dec 2026, the proof of concept | **6 days** |
| The Revit writer (RvtIO v0.9.0) | 15 Dec 2026 | 16 Dec 2026, adopted as the write engine | **1 day** |

The first-convergence days are this project's own dated milestones (see [Project Chronology](PROJECT_CHRONOLOGY.md)); the work began in Oct 2025 inside Bonsai, and reached the browser in Apr 2026.

The first convergence stood on tools that had been ripening for years and months. The second stood on tools that were days old, which makes it the most uncanny of the four jumps. And it took a different road, in the owner's words (23 Dec 2026): it *"scales the steep wall from the other side, bypassing the front moat"*. The front moat is matching Revit's authoring feature for feature, the long march the film was about. The other side is the user's own file, opened where it lies.

What this enabled: a licensed Revit user's own file read, edited and handed back as a `.rvt`, proven without Revit by two independent readers (rvt-rs and RvtIO) judging every write. The legal basis is interoperability (the RVT lane's decision 6). Credit for the format work is theirs. Our part is the change file, the control table that decides what may be written, the witnesses, and the writers for move / retype / delete built on RvtIO's public writer.

#### How it was found — turning points at a glance (12 to 23 Dec 2026)

**The four jumps, by the owner's count** (sketched off the cuff, 23 Dec 2026). Each has a subtext, the quieter idea that made the jump hold:

| # | The jump | Its subtext | When |
|---|---|---|---|
| 1 | IFC became a queryable SQLite database, while the work still lived inside Bonsai | The R-tree: space itself becomes something you query | Oct 2025; the R-tree federation Apr 2026 |
| 2 | The whole viewer in a browser tab: WebAssembly, an installable app that works offline | No server | Apr 2026 |
| 3 | Convergence with ERP: one kernel under the model and the books | Parity with the legacy system, the bridge across a moat: a twin has to match what it replaces before anyone will cross. The BOM compiler and the Rosetta Stone gates were the same idea earlier: output judged against a reference | from May 2026; the parity rule Oct 2026 |
| 4 | Native Revit files | Parity again: every element of ours against Revit's own export | Dec 2026 |

The fourth did not begin as a plan to read Revit files. It began as an old itch, the Modeller closing the authoring gap with Revit, and as a side chat during a film build.

| When | What happened |
|---|---|
| 12 to 14 Dec | The film series "Revit — The Long March" starts. Its own scoring table (14 Dec) is kept honest: the row "exchange with Revit" says *no .rvt*, and `.rvt` and family depth stand under "Revit ahead". |
| 14 Dec, 4 am | While two film parts build, the owner asks from the side: *"What it means rvt read? Why can't we have our own version or features rvt is?"* The answer then: the format is closed, and what it holds beyond an IFC is supporting data, the families with their parameters and rules. "The vault" becomes the name for those rules, and a study weighs three ways to reach them. None of the three reads the `.rvt` file. The owner names the next film after a heist story: the insider who is already inside the bank. |
| 15 Dec, 3 am | The owner pastes an outside AI review that names an open-source, clean-room reader, **rvt-rs**, and asks: *"can we make the RVT bridge as the main story in The Vault?"* One search confirms the project is real, and finds the review overstated it: the reader's own page said "not yet a full Revit model reader", its version numbers disagreed between sites, and the accuracy figures quoted could not be confirmed, so they were not repeated. It is framed as the vault's outer door (exchange, real type and family names), not the inner box (family rules). The same search turns up a second project beside it, **RvtIO**, noted that night only as an alternative to compare. |
| 15 Dec, same day | Proof of concept on public files only: the reader's output against Revit's own IFC export of the same model, class by class, shapes included (drawn exactly, or as a box). Its go / no-go table leads to a trial the same day: "Open .rvt" in the Viewer, with a local helper for large files. This is where the work turns from supporting data to shapes. |
| 16 to 17 Dec | The work gets its own lane. RvtIO is adopted as the write engine, and Revit opens a file we edited. |
| 22 to 23 Dec | Revit's own export of 19 models (7 of a real project, 12 public Autodesk samples) becomes the referee: every element of ours against Revit's, one row each. The first score counts 13,125 of the project's 14,286 elements right within 50 mm. Judged again at each part's own scale and by volume, it is 9,571, and 8,100 by both measures: one cause, 3,432 round bars drawn as square boxes, had hidden inside the 50 mm bar. |

**Chance, and timing.** Nobody here was looking for a reader. The step itself was the audacious part: a film that dared to walk into Revit's moat, with a study that weighed three ways in and found none that opened the file. The reader's name arrived by chance, in a pasted review, in the same hour. And it could not have arrived much earlier: the rvt-rs release we pinned was six days old on the day of the proof of concept (its repository dates from April 2026), and RvtIO's first release was six weeks old. One find led to the next: RvtIO was not looked for either. It surfaced in the single search made to check rvt-rs, and a day later it became the engine that writes back into the file. A few weeks sooner, the same daring step would have met a closed door, and no way back out of it.

**What this chain teaches that the first one does not.** The first Discovery Chain (below) is the AI finding what a search engine could not. This one ran the other way round: the lead came from the owner and from another AI's review, and the work here was to check it before repeating it, to say plainly which door it opened, and then to keep measuring until our own first score was corrected by a harder one.

### Giving Back — How We Talk to Upstream (Dec 2026)

Pinning someone's library means their bugs become ours, and so do our fixes. The owner set out how we report them (21 Dec 2026), in the spirit of Eric S. Raymond's hacker etiquette:

1. **Look for precedent first.** Search the tracker. If someone already reported it, add to their thread rather than opening a new one.
2. **Follow the project's own forms.** Read its issue forms and pull request template, and look at how other outsiders report and fix there.
3. **Make it reproducible.** Give the steps and the command, and say what the output shows. If the file is private, say so, give counts only, and offer to run their branch on it.
4. **Link the fix.** Point to our public patch, or offer a pull request in their format.
5. **Answer every reply.** A maintainer who fixes something the same day deserves a test result, not silence.
6. **Write like a person.** Short and plain, in the owner's voice. The owner reads the full text before anything is posted.
7. **Be sure and sharp (owner, 23 Dec 2026).** One point per message, shown on public files. Every number re-run on the maintainer's build of that day. Two measures that do not share a tool agree before anything is called right or wrong, and the message says what it does not show. Until a point has had those checks, nothing is posted and nothing is drafted.
8. **Open with an abstract any maintainer can grasp (owner, 23 Dec 2026).** Two or three plain sentences first, in nobody's private vocabulary; the detail after.

**What happened so far:**

| Thread | What we reported | Their answer | Our follow-up |
|---|---|---|---|
| [RvtIO #452](https://github.com/IOExtend/RvtIO/issues/452) (16 Dec) | The parameter writer refuses elements whose record is stored in several save increments: most windows, doors and walls of a project saved many times | Same day: reproduced, fixed in draft [PR #453](https://github.com/IOExtend/RvtIO/pull/453), tested in Revit 2022, asked us to run their steps on our Revit 2025 model | 21 Dec (5 days late, because nothing was watching the thread): 18 edits refused before the fix, 18 of 18 accepted with it; every check passes (theirs, the one-change diff, the source checksum and our own page check) |
| [rvt-rs #2373](https://github.com/DrunkOnJava/rvt-rs/issues/2373) (20 Dec) | A door's one-way flip grip (`GFlipControl`) makes the reader throw away the door's whole saved shape, so it draws as a box. Skipping it like its two-way twin: doors drawn as boxes 73 → 4, and 76 of 80 doors within 5 cm of Revit's own export | First reply 1.2 days after the report. The fault is fixed upstream, so our patch for it was dropped (22 Dec). The maintainer also took our two other reader patches into his own change (#2410, with co-author credit) and asked for our list of refused shapes | 22 Dec: the list sent, his switch run on his build as he asked, the result reported; thread closed. Our door figures were later re-measured against Revit's export of the very same save: the same, digit for digit |
| [rvt-rs #2547](https://github.com/DrunkOnJava/rvt-rs/issues/2547) (25 Dec) | A report, not a fault: one building as seven Revit 2025 models, the reader's output against Revit's own IFC export, counts only because the files are private, with an offer to run any probe he names | Same day: *"the largest comparison anyone has sent me, and it tells me where to look next"*. He found a mistake of his own from it (grid lines given to the wrong one of two levels at the same height). With a second contributor's lead, 20 electrical fixtures that were left out are written again ([#2569](https://github.com/DrunkOnJava/rvt-rs/pull/2569)). On 28 Dec he asked to take two more of our reader patches in under the project's licence, with co-author credit | 26 Dec: his fix run on the seven models, all 20 fixtures written, 1,561 → 1,581 elements, nothing else changed. 28 Dec: yes to both patches. 29 Dec: his explanation of three grid lines confirmed with Revit 2025's own export of the same file. Thread still open |
| [RvtIO #568](https://github.com/IOExtend/RvtIO/pull/568) → [#571](https://github.com/IOExtend/RvtIO/pull/571) (31 Dec) | Our first code for RvtIO: when an edit of a wall's height or offsets is refused, the message names the condition that was not met, instead of a bare refusal | The review found three faults in it: the refusal code changed for a wall in a group, and two messages said more than the check proves. We closed our own pull request. The maintainer moved the change to #571 with our commit kept under our name, fixed the three points in commits of his own, and merged it the same day | 31 Dec, on #571 before and after: 273 edits asked on 91 walls of two public sample files, no refusal code changed, 205 refusals now say why (the reason named most often: the wall bounds a room, 102 of them). His answer on 1 Jan: the evidence the change needed; and next time leave the pull request open, or mark it a draft |

**Lesson:** the slow reply on #452 was ours, not theirs. Every thread we open now goes into a watch that reports only what changed: daily while a message of ours is unanswered (the maintainer's usual reply time plus two days), weekly after that, until the thread closes. It only reads; nothing is ever posted by it.

**A second lesson (31 Dec 2026):** we closed #568 ourselves when the review found faults, so as not to take more of the maintainer's time. He did not see it as noise: he finished the change and asked why we had closed it. A pull request with faults stays open, or becomes a draft, and is finished together.

#### What we contributed upstream, in plain words (as of 2 Jan 2027)

We stand on two outside programs for Revit's own files: **rvt-rs** reads a `.rvt` without Revit, and **RvtIO** writes changes back into one. So far we have given them one code change of our own that was merged, reader patches that their maintainer took into his own changes, two fault reports that led to fixes, and one large measured comparison.

| Program | What a person met | What we gave | Where it stands |
|---|---|---|---|
| RvtIO | An edit of a simple field such as Comments is refused on most doors, windows and walls of a project that was saved many times | The fault report with its cause, then their fix tried on our own model and opened in Revit: no repair prompt, the values there, and still there after a Save As | Fixed by the maintainer (#452, his #453) |
| rvt-rs | Doors are drawn as plain boxes | The cause (a door's one-way flip grip made the reader drop the door's saved shape) and a patch: boxes 73 → 4 | Fixed upstream; two other reader patches of ours went into his change #2410 with co-author credit (#2373) |
| rvt-rs | What the reader makes of a Revit 2025 building differs from what Revit itself exports | A comparison on seven models of one building, and every probe he asked for run on them | Open (#2547). It led to a fix of his own for grid lines, to 20 electrical fixtures written again, and to two more of our patches accepted |
| RvtIO | A wall's new height is refused and the program does not say why | Code: the refusal names the condition that was not met | Merged (#571). About a fifth of the merged lines are ours (+73 −26 of +346 −73); the rest is the maintainer's, who corrected three faults of our first version |

Read plainly:

- **None of this adds a new ability to their programs.** Each makes an existing one fail less often, or say more truthfully why it failed.
- **Our strongest contribution is the checking, not the code.** Their program run on real files and in real Revit, with the numbers before and after, on public files wherever the point can be shown there.
- **The credit for the format work is theirs.** We are an ERP developer's project that leans on their readers and writers; what we send back is what that leaning finds.
- **Every message was written with AI assistance and says so.** What made a change acceptable was never the tool: it was the measurement, and a person who answers for it.

#### Best practice we are learning from them

Giving back is also how we are taught. Each line is something their maintainers did, in a thread above, that we now do ourselves or mean to:

| What they did | Where | What we take from it |
|---|---|---|
| **Claim only what the check establishes.** The maintainer rewrote our refusal messages so that each says no more than the file proves, and marks a reason as unverified where one stored copy could not be read | RvtIO #571, his commits after ours | The same rule for our own messages and reports: a sentence follows its evidence, and says what it does not show |
| **A review that an outsider can pass.** An automated reviewer and the maintainer read our change and named three faults, one of them a case we had not tested (a wall in a group) | RvtIO #568 | Test the case the description claims, before claiming it. Our own changes already go through a second reader; this showed what it is for |
| **Keep a contributor's authorship.** He finished our change in a new pull request with our commit under our name and his fixes in commits of their own | RvtIO #571 | When we take a patch from someone, their commit stays theirs and our corrections are separate |
| **Unfinished work stays open.** He asked us to leave a faulty pull request open, or mark it a draft, so that it is finished together | RvtIO #568, his reply of 1 Jan 2027 | We do not close our own work out of politeness. A draft says "not ready" better than a closed thread |
| **Reproduce first, fix the same day, then ask the reporter to confirm on their own file** | RvtIO #452 | A fault someone reports to us gets its reproduction and its fix before the discussion, and the reporter's own file is the last test |
| **Say "my mistake" plainly, and explain from the source.** He read Revit's exporter source to explain why grid lines landed on the other level, and named the error as his own | rvt-rs #2547 | An explanation cites the line it rests on; a mistake is named as ours in the first sentence |
| **Ask before taking.** He asked in so many words whether two of our patches may go in under the project's licence, and how to credit them | rvt-rs #2547 | Licence and credit are asked and answered in the thread, never assumed, in both directions |
| **Thank a comparison, even a large and critical one.** A report that listed where his reader differs from Revit was received as "where to look next" | rvt-rs #2547 | A report that measures us against a reference is a gift, and is answered with the probes it asks for |

The rules at the top of this section were ours before these threads; the table is what the threads added.

### The Discovery Chain — How AI Found What Google Could Not

The turning point of this entire project was not a line of code. It was a **discovery**: that an obscure npm package called `rtree-sql.js` — a fork of sql.js with one Makefile flag changed (`-DSQLITE_ENABLE_RTREE=1`) — could turn a browser tab into a spatial database engine capable of O(n log N) clash detection on 48,000 building elements.

Consider the chain of people who made this possible, none of whom knew each other or intended what we built:

| Who | When | What they did | Why they did it |
|-----|------|--------------|-----------------|
| **Alon Zakai** (Mozilla, `kripken`) | 2010 | Created Emscripten — C/C++ → JavaScript compiler | Wanted to port his C++ game fork (Syntensity/Sauerbraten) to the browser |
| **Zakai** | Feb 2012 | First commit to `sql.js` — SQLite compiled to JS | Side-project demo of Emscripten's power. Not a product — one `db.exec()` method, all data coerced to strings, no tests. |
| **Ophir Lojkine** (Paris, `lovasoa`) | 2014 | Found sql.js stalled (last commit over a year old, author unresponsive). Rewrote the API: prepared statements, BLOB support, types, tests. | Needed to test SQL commands on a machine with no database software. [Wrote about it on LinuxFr.org](https://linuxfr.org/news/retour-d-experience-sur-sql-js), 15 June 2014. Kripken added him as contributor; he has maintained it ever since. |
| **W3C / browser vendors** | Mar 2017 | WebAssembly MVP ships — Firefox 52 (Mar 7), Chrome 57 (Mar 9), Safari 11 (Sep), Edge 16 (Oct) | Cross-vendor binary format for compiled languages in the browser |
| **Taylor Brown** (`Taytay`) | Apr 2019 | [PR #255](https://github.com/sql-js/sql.js/pull/255) — switched sql.js from asm.js to WASM output | WASM was faster and smaller. Opened Nov 2018, merged Apr 29, 2019. |
| **Daniel Barela** (`danielbarela`) | Oct 2019 | Published [`rtree-sql.js`](https://www.npmjs.com/package/rtree-sql.js) — sql.js recompiled with one flag: `-DSQLITE_ENABLE_RTREE=1` | Needed spatial queries in the browser. Likely GIS background, not BIM. Three versions ever published (1.0.0, 1.0.1, 1.7.0). Minimal downloads. |
| **Stephan Beal** (SQLite team) | Nov 2022 | SQLite 3.40.0 — [first official WASM build](https://sqlite.org/wasm/doc/trunk/about.md). Explicitly credits sql.js as "the first-ever published use of sqlite3 for the web." | Making WASM a "first-class member of the family of supported SQLite deliverables." |
| **Lojkine + contributors** | Oct 2024 | sql.js v1.12.0 — WASM memory stability for large DBs | Bug fixes. No idea anyone would stream 48K building elements through it. |
| **Redhuan D. Oon** | Oct 2025 | Connected SQLite BLOBs → Float32Array → Three.js GPU | Needed zero-install BIM viewer for site foremen on phones |

A Mozilla game developer's side project → a French developer's maintenance rescue → a GIS engineer's one-flag fork → a Malaysian ERP architect who knew what a BOM was. **Four communities that never intersect** (compilers, databases, 3D graphics, construction) produced the ingredients. AI connected them.

#### Without AI, what path leads here?

An ERP architect who knows Java, iDempiere, and BIM would need to:

1. **Know that SQLite can run in a browser.** This means knowing about Emscripten, knowing that C libraries can compile to WASM, and knowing that sql.js exists. None of this appears in BIM literature, ERP forums, or construction technology conferences. The search term "SQLite in browser" leads to sql.js — but only if you already know to ask.

2. **Know that SQLite has a spatial index.** R-tree is a compile-time extension in SQLite, off by default. It is documented in SQLite's C API docs, not in any JavaScript context. The search term "spatial index JavaScript" leads to Turf.js, RBush, or PostGIS — not to SQLite R-tree.

3. **Know that someone compiled sql.js with the R-tree flag.** Daniel Barela published `rtree-sql.js` in October 2019 — three versions ever, minimal downloads, no blog posts, no tutorials, no Stack Overflow answers. Searching "R-tree WASM" or "spatial query browser" does not surface it. You would need to read sql.js GitHub issue [#390](https://github.com/sql-js/sql.js/issues/390) ("How to turn on rtree?"), follow the thread, and find Barela's fork. This is a needle in a mass of unrelated search results.

4. **Know that geometry BLOBs can go straight to WebGL.** The idea that `new Float32Array(blob)` produces a valid `BufferGeometry` for Three.js is not documented anywhere. It requires knowing both the SQLite BLOB storage format (just raw bytes) and the Three.js buffer attribute API (just typed arrays). These two facts live in different documentation universes.

5. **Connect all four in the right order.** Even if you discovered each piece independently, the architectural insight — that the SQLite file IS the delivery format, no server, no conversion, no API — requires seeing across all four domains simultaneously.

**No search engine connects these.** Google returns results within a domain. "SQLite spatial browser 3D BIM" returns nothing useful — the intersection has zero prior art. An AI trained across all four domains can hold the connection in a single context window: "You have geometry as BLOBs in SQLite. There is a WASM build of SQLite with R-tree. Three.js accepts Float32Array. The browser is the viewer." That sentence crosses four knowledge boundaries. It took one AI conversation to say it. It would have taken a human years of accidental discovery — or never.

### Why R-tree Is Load-Bearing — Not Optional

The R-tree spatial index is not an optimisation. It is the reason the product works on a phone. Without it, clash detection is a mathematical impossibility at building scale.

**What it is:** SQLite's R-tree is a compile-time extension (off by default) that creates a virtual table indexing objects by their bounding boxes in N dimensions. A query like "which elements overlap this box?" completes in **O(log N)** instead of scanning every row. It was designed by [Antonin Guttman in 1984](https://en.wikipedia.org/wiki/R-tree) for spatial databases — and it sat inside SQLite for years, unused in the browser, because nobody compiled it into the WASM build. In October 2019, Daniel Barela (`danielbarela`) added one flag (`-DSQLITE_ENABLE_RTREE=1`) to the sql.js Makefile and published [`rtree-sql.js`](https://www.npmjs.com/package/rtree-sql.js) to npm — three versions ever, minimal downloads. That single flag is the difference between a product and a demo.

**Where it runs in BIM OOTB** (three modules, 43 code references):

| Module | What R-tree does | Without R-tree |
|--------|-----------------|----------------|
| `measure.js` (clash detection) | For each MEP element, probe R-tree for overlapping ARC/STR elements. 500 probes × O(log 48K) = **sub-second**. | O(n²) cross-join: 500 × 47,500 = **23.75 million** row comparisons. Browser tab freezes or crashes. |
| `section_cut.js` (storey slicing) | Query elements within a Z-range slab. R-tree returns only elements in that band. | Full-table scan of all transforms, then filter by Z in JavaScript. Slow on large buildings. |
| `elevation.js` (building extents) | Min/max of all bounding boxes along any axis — one R-tree aggregate. | Full scan of `element_transforms` — works but slower, no spatial pruning. |

**The maths:** A 48,000-element airport terminal with 7 disciplines and 12 clash rules requires checking every discipline pair. Without R-tree, the naïve approach is a cross-join — `O(n²)` per pair. With 12 rules and ~7,000 elements per discipline on average, that's 12 × 7,000² = **588 million** comparisons. The browser has ~5 seconds before the user assumes it's broken. R-tree reduces this to 12 × 7,000 × O(log 48,000) ≈ **12 × 7,000 × 16 = 1.3 million** operations — a **450× speedup**. That's the difference between "instant" and "dead."

**The irony:** R-tree has been part of SQLite since [version 3.6.10 (2009)](https://sqlite.org/changes.html). It has been available as a compile flag for 17 years. The browser WASM build of SQLite (sql.js) existed since 2012. But nobody compiled the two together until `rtree-sql.js` appeared in 2019 — and even then, almost nobody used it. Our clash detection, running live on phones in 2026, depends on a 1984 algorithm, compiled through a 2010 toolchain, into a 2019 package, discovered by an AI in 2025.

**What actually runs in the viewer (verified from `loader.js`, spring 2026):**

> **Outdated (checked 2026-11-18):** the viewer now loads Three.js **r184** ESM, not r160. SQLite loads from a local `common/lib/sql-wasm.js`, and `rtree-sql.js@1.7.0` on the CDN is only the fallback. The package list in bim-ootb's README is the current one.

| Package | Version | Date | Role |
|---------|---------|------|------|
| **rtree-sql.js** | v1.7.0 | 3 Jun 2022 | All DB queries + R-tree clash detection — loaded on **every page view** |
| **Three.js** | r160 | 13 Dec 2023 | 3D rendering, BatchedMesh, clipping — loaded on **every page view** |
| **web-ifc** | v0.0.77 | 6 Mar 2026 | IFC parsing — loaded **only when user drops an IFC file** |
| **SheetJS** | v0.20.3 | — | Excel export — loaded on **every page view** |

The core viewer (DB streaming, 3D rendering, clash detection, sharing) runs entirely on **rtree-sql.js v1.7.0 (2022)** and **Three.js r160 (2023)**. Both are 2-3 years old. The sql.js stability fixes from 2024 are not in our build (rtree-sql.js is a separate fork). web-ifc only matters for IFC import — the viewer never touches it. **This product could have been built in 2022** — the technology was ready. Nobody connected the pieces until Oct 2025.

### No Prior Art — In Any Industry

A search across npm, GitHub, academic databases, and industry tools confirms: **no application in the world streams 3D geometry from a SQLite database directly to the GPU in a browser.** Not in BIM. Not in GIS. Not in CAD. Not in gaming. Not in mapping.

The closest prior art:

| Project | What it does | Why it's not the same |
|---------|-------------|----------------------|
| `sdlgl3c-sqlite` (GitHub) | Loads 3D models from SQLite via OpenGL | Desktop native (C/C++), not browser, not WASM |
| SpatiaLite / GeoPackage | SQLite with spatial extensions | 2D GIS data, no 3D geometry BLOBs, no GPU rendering |
| CesiumJS / deck.gl | Browser 3D for GIS | Server-side tile rendering, not client-side SQLite |
| IFC.js / That Open Engine | Browser IFC viewer | Loads IFC files directly, not from SQLite DB |
| Speckle / Bimdata | Browser BIM viewers | Server-rendered, require accounts, no offline |

The BIM OOTB pipeline — **SQLite BLOB → Float32Array → BufferGeometry → GPU** — has no precedent in any industry. Every other 3D browser application either uses server-side rendering, proprietary file formats, or requires a backend. None store geometry as SQLite BLOBs and stream them to WebGL in the client. The combination was invisible because it crosses three communities (database, 3D graphics, construction) that don't talk to each other.

### The Solo Multiplier — It's Not Speed, It's Capability

This is not "I could have done it in 36 months, AI did it in 1." **It could not have been done at all.** A solo developer — even a competent one — hitting the WASM R-tree wall, Three.js clipping planes, service worker cache invalidation, and mobile touch event handling would not eventually get there slower. They would **stop**. You can't Google what you don't know to search for.

**Actual project timeline (git history):**

| Phase | Duration | What was built |
|-------|----------|---------------|
| Spatial DB discovery → Blender pipeline (S165-S193) | Oct-Dec 2025 (~2 months) | R-tree, GN instancing, DLOD — hit Blender's hard ceiling |
| Browser pivot (S195-S231) | Jan-Apr 2026 (~3 months) | sql.js WASM, Three.js streaming, InstancedMesh, mobile PWA |
| Clash detection + snag + share (S245-S246) | May 2026 (~2 days) | R-tree queries, matrix, fly-to, annotate, deep-link |
| **Total elapsed** | **~6 months** | Full browser BIM viewer + clash detection + sharing |
| **Compressed (hindsight, no dead ends)** | **~1 month** | If you already knew what worked |

**Cost comparison:**

| Scenario | Duration | Cost | Outcome |
|----------|----------|------|---------|
| Traditional team (5-6 people) | 3-4 months | $150K-$300K | Delivered but slow to pivot |
| Solo developer, pre-AI | 36 months | Time | **Abandoned** — too many unknowns outside domain expertise |
| Solo domain expert + AI | 6 months (1 month compressed) | ~$500 total API cost | Shipped, deployed, live on phones |

The team comparison is not a speed ratio. A team *can* build it — but they'd never pivot from Blender to browser in one conversation. The sunk cost of 3 engineers hired for Blender would anchor the project for months. The solo pre-AI comparison is not a speed ratio either — it's a binary: **possible vs impossible**. The WASM R-tree spatial index, the Three.js clipping planes with depth buffer management, the service worker cache versioning — these are not things a BIM domain expert learns by Googling. They are outside the search radius entirely.

AI doesn't make you faster. **AI makes the unreachable reachable.** The domain expert provides judgment that AI cannot: whether 25mm tolerance makes engineering sense, whether a pipe through a wall is a false positive, whether the building loads correctly on a foreman's phone. Speed without domain judgment produces fast garbage. Domain judgment without AI produces slow abandonment.

The combination — domain expert steering, AI building — is a new category. Not faster programming. Not no-code. Not outsourcing. A single mind with the full context, building at the speed of thought, with guard rails that only decades of industry experience can provide.

> **The parallel SQLite/Turso ferment of 2024–2026** — and what an LLM got *wrong* when asked to date it — is recorded in the [Enabling-Tech Timeline → The Turso / core-SQLite ferment](EnablingTechTimeline.md#the-turso-core-sqlite-ferment-20242026-parallel-mostly-routed-around), where the ROUTED-AROUND thesis already lives.

---

## For the Bonsai/BlenderBIM Community

If you're evaluating this project and wondering whether vibe-programmed code can be trusted:

1. **Clone it.** `git clone https://github.com/red1oon/BIMCompiler.git`
2. **Run the gates.** `./scripts/run_RosettaStones.sh classify_sh.yaml` — watch a building compile and pass 6 mathematical proofs.
3. **Read [The Drift](LAST_MILE_PROBLEM.md).** Every known failure is documented. Nothing is hidden.
4. **Check the tests.** `mvn test` — 408+ tests, not mocked, not stubbed, running against real SQLite databases with real BOM data.

The code was written by AI. The architecture was not. The proofs are mathematical. The buildings compile deterministically. Judge by the output, not the author.

---

*Built with [Claude Code](https://claude.ai/) (Anthropic) in ~190 sessions over 5 months (figure as of spring 2026; bim-ootb alone has 3,501 commits since 2026-05-23). 1M elements compiled, 35 buildings, city-scale federation. Kuala Lumpur, 2025–2026.*

*Copyright (c) 2025-2026 Redhuan D. Oon. MIT Licensed.*
