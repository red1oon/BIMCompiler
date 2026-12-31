---
description: JASAD Developer Guide — how to use Code Facts and the Code Dictionary day to day; set up, find things, ask the dictionary, check a change, write with it, save through it, deploy, download.
---

# JASAD Developer Guide

**▶ Watch:** [JASAD tutorial 1: install](https://youtu.be/8E6TDQD5vs0) (1:28) · [JASAD tutorial 3: ask the code](https://youtu.be/RqqDMROh8Zo) (1:14)

*For a developer who reads or changes the code of the Viewer, the Modeller or the Kernel ERP. Split out of the [Developer Guide](DeveloperGuide.md) on 2026-12-22.*

---

## 1. What JASAD is, and which page to read

The tools of this guide have one name: **JASAD, "JS in AD"**: our JavaScript described in an Application Dictionary (tables, fields, functions, calls as rows), so the code can be read, asked and changed with near the help of an AI assistant, and with no AI in the tool. Code Facts ([§3](#3-code-facts-the-repos-own-vs-code-extension-and-terminal-command)) is its hands, the Code Dictionary ([§4](#4-the-code-dictionary-the-code-as-tables-asked-with-query)) its tables, the cockpit ([§2](#2-the-cockpit-which-seat-answers-which-question)) its map.

| Page | Its one job |
|---|---|
| [JASAD course](JASADCourse.md), [hands-on sheet](JASADQuickStart.md) | learn by doing |
| **This guide** | use it day to day: the task first, then the command |
| [JASAD Technical Guide](JASADTechnicalGuide.md) | how it works inside, every table and column, how to extend it |

| You want to… | Go to |
|---|---|
| know which tool answers which question | [§2](#2-the-cockpit-which-seat-answers-which-question) |
| install it, and use it in the editor or a terminal | [§3](#3-code-facts-the-repos-own-vs-code-extension-and-terminal-command) |
| ask which code reads or writes a table, a field, a name | [§4](#4-the-code-dictionary-the-code-as-tables-asked-with-query) |
| check a change, or start new code | [§5](#5-check-a-change-write-a-change) |
| save rows without writing SQL (a pilot on five Viewer tables) | [§6](#6-saving-through-the-dictionary-a-pilot) |
| put `main` on the live site | [§7](#7-deploying-from-vs-code-what-you-need) |
| download something | [§8](#8-download) |

Commands are typed in the top folder of a bim-ootb checkout. Where a table says `code-facts …`, type
`node devtools/code-facts/code-facts.js …`.

---

## 2. The cockpit: which seat answers which question

There are four seats. Learn which question belongs to which, and the rest is one line each.

| Seat | What it is | Who it is for |
|---|---|---|
| **Product command line** | `bim`, `mis`, `erp` and their `red1` help, inside the apps and in a terminal | anyone running the business or the model |
| **Developer terminal** | `node devtools/code-facts/code-facts.js <verb>` (`help` lists the verbs in four groups) | a developer, with no editor and no assistant needed |
| **VS Code** | the Code Facts add-on: hover, F12, Find All References, Run & Ship, the Bump button ([§3](#3-code-facts-the-repos-own-vs-code-extension-and-terminal-command)) | a developer reading a file |
| **The browser on localhost** | the *Developer Tools (VS Code)* process, the code-layer hover, the Code Dictionary windows ([Developer Guide §4.3](DeveloperGuide.md#43-the-provenance-hover-the-code-behind-what-you-see-on-the-page), [§4](#4-the-code-dictionary-the-code-as-tables-asked-with-query)) | a developer looking at a live page |

Only the first seat reaches users. The other three are developer tools: free software like the rest (MIT), run on your own machine, and never
loaded by a deployed page.

| I want to know… | Seat | The one line |
|---|---|---|
| who writes (or reads) this table | terminal | `code-facts q @writers <table>` · `q @readers <table>` |
| what tables this file touches | terminal | `code-facts q @tables-of <file>` |
| where the three apps meet | terminal | `code-facts q @shared` |
| the same, while reading the code | VS Code | hover a table name inside SQL · Shift+F12 · *Code Facts: Ask a saved question* |
| the same, as windows with Zoom | browser | `code-facts dict --bundle`, then install it from the Plugins pill ([§4.3](#43-ask-a-building-the-erp-or-a-live-page)) |
| where a field of the shared object is written | VS Code / terminal | hover or F12 on it · `code-facts where <field>` |
| what a `§TAG` means and its last value | VS Code / terminal | hover on it · `code-facts tag <§TAG>` · `code-facts last <file>` |
| everything known about one file | VS Code / terminal | *Context for this file* · `code-facts context <file>` |
| which code is behind this field on the page | browser | *Developer Tools (VS Code)*, hover the field, press 1-9 |
| is my change safe to ship | terminal / VS Code | `code-facts check` · `code-facts cost` · the Bump button |
| what must I re-check if I change this function | terminal / VS Code | `code-facts impact <file> <function>` · *Code Facts: Impact of the function under the cursor* |
| which witnesses my uncommitted change should run | terminal | `code-facts impact --changed` (a list; it runs nothing) |
| who keeps, drops or reads a property-set NAME (a value inside a table) | terminal | `code-facts q @pset-flow <name>` ([§4.4](#44-ask-by-name), *Ask by name*) |
| which witnesses prove this file | terminal | `code-facts q @proofs-of <file>` · `q @proves <witness>` |
| what the ERP's dictionary says of a column, and what code runs on it | terminal | `code-facts ad <Table>.<Column>` ([§4.5](#45-ask-the-business-dictionary)) |
| which code is behind a window; which windows a file serves | terminal | `code-facts q @code-of-window "<Window>"` · `q @window-of <file>` |
| what the dictionary names that nothing is registered for | terminal | `code-facts q @unported` |
| are the numbers that may only fall still falling (phantom fields, parse errors, boot bytes …) | terminal | `code-facts ratchet` (`--write` locks a gain in, never a loss) |
| did I add a writer nobody declared | terminal | `code-facts contract` |
| give me something to practise on | terminal | `code-facts drill` (one function a day, five questions), then `code-facts drill --answer` |
| the numbers that must not get worse, all on one page | terminal | `code-facts ratchet --scorecard` (`--md` for a page) · `code-facts sustain` · `code-facts scale` |
| what changed this record, and who | terminal | `code-facts story <journal> --record <table>:<id>` |
| is this database healthy | terminal | `code-facts doctor <file.db>` |
| a question on a building or the ERP data | terminal / browser console | `code-facts q '<Query>' --db <file>` · `new Query(…)` in the console |
| did my change make the code harder to read for the tools | terminal | `code-facts ratchet --gate` ([§5.4](#54-when-the-gate-says-worse)) |
| what did my change break (*arrives with bim-ootb #4268*) | terminal | `code-facts broken` ([§5.5](#55-what-did-my-change-break)) |
| which shared fields are set and read by nobody (*arrives with bim-ootb #4268*) | terminal | `code-facts unread` ([§5.6](#56-clean-a-field-nobody-reads)) |
| what would CI say about this file | VS Code / terminal | save the file · `code-facts advise <file>` ([§5.1](#51-what-ci-will-say-on-save)) |
| start a writer, a shared field, a witness or a saved question | terminal / VS Code | `code-facts new …` · *Code Facts: New …* ([§5.3](#53-start-something-new-from-a-row)) |
| what do we already have about a word, before I write it | terminal / VS Code | `code-facts about <word> [<word>]` · *Code Facts: What do we already have about…* ([§4.6](#46-ask-first-and-who-else-answers-this)) |
| who else computes this fact | terminal / VS Code | `code-facts q @answers "<fact>"` · the line above a tagged function ([§4.6](#46-ask-first-and-who-else-answers-this)) |
| which concept (a room, a storey, a grid) is this file part of | terminal | `code-facts q @concepts-of <file>` · `q @concept room` ([§4.7](#47-concepts-and-the-java-a-function-ports)) |
| where is this Java method ported, and what does this function port | terminal / VS Code | `code-facts q @ports-of <Class>[.<method>]` · `q @port <file> <function>` ([§4.7](#47-concepts-and-the-java-a-function-ports)) |
| the review of my branch, as rows | terminal / VS Code | `code-facts review` ([§5.7](#57-before-you-ask-for-a-review)) |
| may I merge: did the witnesses of my change run | terminal | `code-facts run <witness>` · `code-facts impact --changed --gate` ([§5.7](#57-before-you-ask-for-a-review)) |
| which table names are written into the ERP's window engine | terminal | `code-facts q @engine-literals [<file>]` |
| which names in the headers prove nothing, and which tests stop at a missing file | terminal | `code-facts q @unproven --limit 0` |

**How the names relate.** *Code Facts* is the tool (the add-on and the terminal command). The *Code Dictionary* is one of its data sets, the SQL
of the three apps as tables. *Developer Tools (VS Code)* is the ERP process that brings Code Facts into a running page. The *SQL Doctor* looks at
business data, not at code.

---

## 3. Code Facts: the repo's own VS Code extension and terminal command

Code Facts answers questions about this code from the repo's own indexes (where a name is written, what a tag means, how a file reaches users, what a change costs). Read-only, no network. Two forms: a VS Code extension (this section) and a terminal command ([§3.4](#34-in-a-terminal-and-the-sql-doctor)). *Formerly X0 (a numbering label from the parked DEV_TOOLKIT_NO_AI's X1–X6); the screenshots below were taken before the rename and still show the old name.*

The extension lives in bim-ootb `devtools/vscode/code-facts/`. It is plain JavaScript with no dependencies and no build step, it never
calls an AI model, and no page loads it. Only *Fetch back* and *Deploy main now* talk to the network (GitHub). Everything else is
answered from the repo's own files (table below), so it keeps working with no AI assistant and no connection.

### 3.1 Set up

**Install it without a checkout:** download `code-facts-<version>.vsix` from the latest release (github.com/red1oon/bim-ootb/releases,
under *Assets*; attached to every release from the first one cut after 2026-12-21), then `code --install-extension code-facts-<version>.vsix`,
or in VS Code: Extensions view ▸ `…` ▸ *Install from VSIX*, then *Developer: Reload Window*.

**Install it from a checkout** (proven in VS Code 1.146.0 by `devtools/vscode/code-facts/tests/realvsc/install.js`):

1. In the bim-ootb folder: `node devtools/vscode/pack.js`. It writes `devtools/vscode/dist/code-facts-0.1.0.vsix` (plain node, no npm, no internet).
2. `code --install-extension devtools/vscode/dist/code-facts-0.1.0.vsix`. No `code` command? In VS Code: Extensions view ▸ `…` ▸
   **Install from VSIX…** and pick that file. (`node devtools/vscode/pack.js --install` does steps 1 and 2.)
3. Reload VS Code (**Developer: Reload Window**).
4. Check: open any `viewer/*.js` and hover a field such as `APP.db`. The hover starts with `written at`.

![The Extensions view after the install: "BIM DevTools: Code Facts", publisher bim-devtools](figs/x0/00_installed.png)

*After step 3, the Extensions view (filter `@installed Code Facts`) lists it.*

After you pull changes to the add-on, run steps 1–3 again (the installed copy is a copy). Remove it with
`code --uninstall-extension bim-devtools.code-facts`. **Do not symlink the folder into `~/.vscode/extensions/`:** VS Code ignores a
folder its `extensions.json` does not list, so nothing loads and nothing warns you (this guide said to symlink until 2026-11-13).

**One dictionary for each checkout.** The Code Dictionary is one file for each checkout and each worktree: `~/.cache/bim_code_facts/<key>/code_facts.db`,
where `<key>` is a short hash of the checkout's own top folder. A build in one worktree never changes what another folder's editor or terminal
answers. `CODE_FACTS_DICT=<file>` still names a file of your own. The older single file `~/.cache/bim_code_facts/code_facts.db` is moved once, to
the checkout it was built from, and a build removes the folders of this repository's worktrees that are gone. After you update, pack and
install the add-on again, so that it reads the new place.

For bim-compiler specs to show in a `§TAG` hover, keep the two clones side by side (`bim-ootb/` next to `bim-compiler/`), or set
`bimDevtools.compilerRoot`. Its witnesses (node only, no VS Code needed) are listed in its `README.md`.

### 3.2 In the editor: what you do, what you get

| You do | You get | Read from |
|---|---|---|
| **F12** on `APP.camera` (also `A.x` / `app.x` in a file that binds that name) | a jump to the line where the field is written | the APP field index made by `scripts/gen_app_surface.js` |
| Hover the same field | `written at <file:line> · N writes · N reads` | the same index |
| Hover a `§TAG` in any `.js` file | up to 5 places in `prompts/` and `docs/` of both repos that name the tag (headings first), then up to 5 lines of code that print it | the specs and the source |
| Explorer side bar ▸ **Run & Ship** (6 steps, also as commands) | *Run local*: the serve task plus each app's URL and cache version on disk. *Check*: `node --check` on the JS that differs from `origin/main`, the precache audit (the service workers are written first, as the deploy writes them: `§SHIP_SW`), and the bump rule. *Cost if deployed*: see next row. *Fetch back*: is the live site on `main`'s versions and commit? *Deploy main now*: publishes `main` to the live site with your own GitHub login (it asks first; see *Deploying from VS Code* below) | the repo's own scripts and git; Fetch back reads the live site and Deploy starts GitHub's Pages build (the only two steps that use the network) |
| Status bar, and command **Cost if deployed** | `viewer: start-up · 103 KB` for the open file; the command prints, per app, start-up and offline-cache bytes of your tree against `origin/main` | each `sw.js` cache list and the pages' script tags |
| Run & Ship ▸ **3m · Memory of the three pages** (command *Memory of the three pages*) | boots the viewer, ERP and Modeller pages headless, your tree and `origin/main` side by side, and prints the JS heap each holds after boot: `§HEAP_IMPACT_DELTA page=erp/idempiere.html jsMB=+0.0 … verdict=SAME`. The status bar keeps the last result, `MB V 18.4 · E 4.2 · M 10.9`, marked *(stale)* after a save. A few minutes; **runs only when you press it**; needs the Playwright that `tests/` installs | a headless Chromium on this machine (software GL, service worker off); the same building data on both sides, so the delta is the code's (§F.31) |
| **Shift+F12** (Find All References) on the same field | every place the field is written and read, under any of its spellings; VS Code's own JavaScript support cannot give this, because the object is written under one name and read under another | every site the repo's generator recorded, kept beside Code Facts' own fresh index (nothing added to the repo) |
| A warning on line 1 after you save an edited file, with a quick fix (the light bulb, or **Ctrl+.**) | *Bump the cache version for this file* (one click: the repo's `scripts/bump.js --write`), or *Show what the bump would change* (the dry run). Never done silently. **You no longer get it for the Viewer, the ERP or the Modeller:** since 2026-12-21 their cache version is worked out from the files ([Developer Guide §5.1](DeveloperGuide.md#51-any-edit-to-a-file-the-browser-loads)). It is left for an app that still keeps its `sw.js` in git | the *Check* step's own bump rule, for this one file |
| Status bar ▸ **Bump** (press when your feature is complete) | one background check of every file your branch changed that a page loads: the legacy-parity check and each changed file's own witnesses. You can keep working. It shows `Bump: checking n/N`, then **Bump ✓** (press again: the new `?v=` codes are written in a second, nothing re-runs) or **Bump ✗** with the first failing check (its lines are in the *Code Facts* output). Saving a file after the check puts it back to plain **Bump** | `scripts/bump.js --changed --check`, then `--write` |
| A yellow underline on a clock, random or network call in a **core** file, when you open or save it | the reason (`… reads the clock itself, so a replay or a test gets a different value`) and what to call instead (`Env.edge().nowMs()`, `Env.edge().uuid()`, `Env.elapsed()` for a timing); CI fails the same call (W-CORE-PURE). A comment, a string or a file outside the core list gets no warning | the one scanner and core list in bim-ootb `scripts/lib/core_pure.js` ([Developer Guide §5.6](DeveloperGuide.md#56-the-clock-rule-time-dates-and-ids-in-erp-code)) |
| A grey line above code that prints a `§TAG` | `last: <the line a saved log holds for that tag> · <log> @ <commit>`; click it to open the log | `logs/*.log` whose first line is a `§LOG_STAMP` ([Developer Guide §6](DeveloperGuide.md#6-proving-it)) |
| Hover a `§TAG` on the line that prints it | the same hover, ending in `last value: <line> — <log>:<line> @ <commit>`, or `last value not shown: <reason>` (`no stamped log found` · `tag not in any stamped log` · `file changed since the log` · `file was dirty when the log was made`) | the same stamped logs; the grey line stays silent without proof, the hover says why |
| Command **Code Facts: Context for this file** | one block of markdown about the open file, opened beside the code and copied: its header comment, how it reaches a user and the bump command, the `APP` fields set in it, each `§TAG` it prints with its spec place and last provable value | all the indexes above. Code Facts calls no model: you paste the block where you like ([Developer Guide §4.2](DeveloperGuide.md#42-working-with-an-ai-assistant-in-vs-code-optional)) |
| Commands **Code Facts: What did my change break?** and **Code Facts: Fields this file sets that no app code reads** (*arrive with bim-ootb #4272*) | each line that reads a shared field nothing sets any more, in the Problems list; and hints on the fields of the open file that nobody reads ([§5.5](#55-what-did-my-change-break)) | the same check as `code-facts broken` and `code-facts unread` |

**It never guesses.** Each answer below is on purpose:

| It shows | Meaning | What to do |
|---|---|---|
| `PHANTOM — read, never written`, and F12 does nothing | no code sets this field: the guard can never be true, or its writer was removed | do not rely on the field; see [Developer Guide §11](DeveloperGuide.md#11-recommended-refactoring-when-you-are-in-a-file-anyway) item 4 |
| `PHANTOM? — no writer the index can tie …`, with a `file:line` | the index found no writer it can prove, but that line assigns a field of this name through a local name it could not tie to the shared object | probably live: read that line. It is a gap in the index, not a dead field |
| nothing at all on an `APP.x` | the field is not in the index (new and unsaved, or `A` is an unrelated local in this file) | save the file and hover again |
| `index stale`, and F12 does nothing | the line the index points at no longer mentions the field | hover again in a few seconds, or run **Code Facts: Rebuild indexes** |
| `no spec found` on a `§TAG` | no file in `prompts/` or `docs/` names the tag | the code that prints it is all there is: read that |

**The business dictionary, inside a SQL string.** Hover a column in a SQL string: the Application Dictionary's row (name, reference, mandatory,
default, help) and every layer of code that fires on it, each with its line as a link. A column completion shows the dictionary's name and
reference; after a list column and `= '` the list's values are offered (`CO — Completed`). F12 on a column that points at a table lists that
table's columns. A table's hover also names the windows that show it. A column the statement does not tie to one table offers nothing and says
*which table?*; a BIM or tool table says *not in the AD*. A hover never waits: the dictionary's part of a table or column appears from the
second hover, because the first one starts the ERP's kernel in the background (a few seconds, once for each table and column, until the window
is reloaded). The setting `codeFacts.adDatabase` asks a saved tenant file in place of the app's own dictionary. It is the same answer as
`code-facts ad <Table>.<Column>` ([§4.5](#45-ask-the-business-dictionary)).

**What Run & Ship, the cost figures and the grey value line do not do yet** (first versions, 2026-11-13):

- **Run & Ship** does not commit, open a PR or merge; it deploys only when you press *Deploy main now*, and it runs no browser.
- **Cost** counts raw bytes (not minified), all of an app's pages together, with no budget.
- **The grey value line** appears only when the log names its commit and the file that prints the tag is unchanged since. Otherwise it shows nothing, so expect few at
  first. It reads the checkout's `logs/` and the folders in the setting `bimDevtools.extraLogDirs` (default `~/.cache/bim4d`, where bake logs are kept; read-only). A
  bake log counts from the first bake after 2026-11-14, when the bake script began writing the `§LOG_STAMP` line.
- ***Fetch back*** answers INCONCLUSIVE when the live site carries no deploy stamp, and FAIL when a version or the commit differs: right after a merge, wait a minute or
  two and press it again.

### 3.3 What you see, step by step

Every picture below is the real editor (VS Code 1.146), recorded on this repo as shipped. Nothing is a mock-up.

**1. The plain editor.** The project opens like any folder: the tree on the left, the code on the right.

![VS Code with the bim-ootb folders in the Explorer and viewer/scene.js open](figs/x0/01_editor.png)

**2. Before: the editor cannot say where a field is set.** Go to Definition (F12) on `APP.db` answers "No definition found", because the
code writes that field as `A.db`.

![F12 on APP.db without the add-on: "No definition found for 'db'"](figs/x0/02_before_no_definition.png)

**3. With Code Facts: hover.** The same line now says where the field is written, and how often it is written and read.

![Hover on APP.db: written at viewer/city.js:717, 14 writes, 704 reads](figs/x0/03_hover_written_at.png)

**4. F12 jumps to that line.**

![After F12: viewer/city.js line 717, A.db = …](figs/x0/04_jumped_to_the_write.png)

**5. A field nothing sets says so.** `PHANTOM` means the field is read but never written: do not rely on it. Here line 357 copies a
function that no code ever defines.

![Hover on APP.closeSunglass: PHANTOM, read, never written (first read viewer/main.js:357)](figs/x0/05_phantom.png)

*Picture retaken 2026-11-14. Until that day the index missed files that had been split into parts, and called 130 of these fields
phantom when they were written (bim-ootb #2961, #2974). The count went from 281 to 171; where the index still cannot be sure it now says
`PHANTOM?` and names the line to read.*

**6. Hover a `§TAG`.** You get the spec pages that name it (headings first) and the code line that prints it.

![Hover on §HOSTED_BEFORE_HOST: five spec places in bim-compiler prompts, then "printed by: viewer/schedule_gate.js:1014"](figs/x0/06_tag_hover.png)

A tag that no spec names says `no spec found`:

![Hover on a made-up tag: "no spec found"](figs/x0/07_no_spec_found.png)

**7. The code moved? It refuses a wrong jump, then catches up.** A line was added above the write and the file saved. The next hover
says `index stale`; a few seconds later the same hover gives the new line.

![Right after the save: "index stale, hover again in a few seconds"](figs/x0/08_index_stale.png)

![A few seconds later: written at viewer/city.js:718](figs/x0/09_new_line.png)

**8. Which code made this log?** A log saved by *Run this witness* starts with a `§LOG_STAMP` line. Here it names the commit, and
`viewer/city.js` as the one file that had been edited.

![A saved witness log: line 1 is §LOG_STAMP with commit, dirty=1 and dirty_files=viewer/city.js](figs/x0/10_log_stamp.png)

**9. Run & Ship.** The list sits at the bottom of the Explorer side bar. *Check* prints its three steps in the *Code Facts* output.

![The Run & Ship list (Run local, Check, Cost if deployed, Fetch back) and the output of Check: syntax, audit, bump, verdict PASS](figs/x0/11_run_and_ship_check.png)

**10. Cost if deployed.** The output lists start-up and offline-cache bytes per app; the status bar (bottom right) says how the open
file reaches a user: `viewer: start-up · 234 KB`.

![Cost if deployed output, and the status bar note "viewer: start-up · 234 KB"](figs/x0/12_cost_if_deployed.png)

**11. The value beside the code.** The grey line above line 143 is what that line last printed, with the log and commit it came from.
It appears only when that can be proven.

![A grey line above console.log: "last: §APP_SURFACE files=… fields=1693 …", with the log name and commit](figs/x0/13_value_beside_code.png)

### 3.4 In a terminal, and the SQL Doctor

**The same facts in a terminal: `code-facts`.** `node devtools/code-facts/code-facts.js help` lists its verbs. No page loads it.

| To ask | Type |
|---|---|
| where a field is written, or every use of it | `where <field>` · `uses <field>` |
| what a tag means, and its last logged value | `tag <§TAG>` · `last <file>` |
| how a file reaches a user, or all that is known about it | `loaded <file>` · `context <file>` |
| what a deploy would cost, and whether the change is safe to ship | `cost [base]` · `check [base]` · `pure` |
| to write the new file codes | `bump …` (it is `scripts/bump.js`) |
| about business data | `doctor <db>` · `story <journal>` (below) |

The other verbs are in [§2](#2-the-cockpit-which-seat-answers-which-question), [§4](#4-the-code-dictionary-the-code-as-tables-asked-with-query) and
[§5](#5-check-a-change-write-a-change).

- It runs the same code as Code Facts and the code-facts server, so all three give the same answer (W-CODEFACTS-CLI checks each verb against the server).
- It writes only when you tell it to ([§9](#9-practise) lists the ways).
- A shorter way to type it, optional (the repo adds no alias and puts nothing on your PATH): from inside `devtools/code-facts/`, `node code-facts.js where camera`;
  or add `alias code-facts='node devtools/code-facts/code-facts.js'` to your shell.

**The SQL Doctor in your terminal and editor (read-only).** It looks at business data, not at code: is this database sound, and if not, which rule does it break?

```
code-facts doctor <file.db> [--as-of YYYY-MM-DD] [--check ID,ID] [--limit N] [--legacy-root DIR]
```

It runs 15 invariant checks over any SQLite file that carries the AD dictionary (for example `erp/ad_seed.db`, or a tenant you saved). For each rule that found
something it prints:

1. the findings;
2. **the iDempiere source line the rule comes from**, with a `vscode://` link (the line is found by searching for the method, so it survives upstream edits);
3. **the ERP code that owns the table**: the same registrations the field hover lists, from `devtools/hover/erp_index.json` (run `node scripts/dev.js` to write it);
4. the ERP process that repairs it.

A check that had nothing to look at says `INCONCLUSIVE`, never clean. `DOC-STUCK` needs `--as-of`, because the tool never reads the clock.

**One record's history:** `code-facts story <journal.jsonl> [--record table:key]` shows its transactions from a kernel journal (who, when as recorded, each column
before -> after) and whether the hash chain verifies. It needs the journal only, no database.

Both write nothing and use no network. The same answers come from the code-facts server (`doctor_findings`, `doctor_story`), and the same checks run inside the ERP
as **System Admin > General Rules > SQL Doctor** (enable the plugin as the System Administrator).

*Proof:* `devtools/code-facts/tests/witness_doctor_verb.js` (W-DOCTOR-VERB: same answer as the library, 8 of 8 source links land on the cited symbol, every ERP code
line equals the hover's own, the file is never written) and `witness_doctor_story.js` (W-DOCTOR-STORY: 97 of 97 stories equal an independent walk of the raw journal,
tampering is seen). Spec: bim-compiler `prompts/SQL_DOCTOR.md` §D10.

---

## 4. The Code Dictionary: the code as tables, asked with Query

**The idea.** In iDempiere you start from a table and ask who touches it. All three apps here are SQLite underneath, so the same start works:
the ERP's tables, a building's tables (`elements_meta`, `element_transforms`, `tasks`), the Modeller's rule tables. The Code Dictionary is a small
generated database that holds, for every SQL statement in the code, which function in which file reads or writes which table. You ask it with the
`Query` class you know from iDempiere. Nothing here reaches a user: it is generated on your machine and never stored in the repository.

| The same question: "who writes element positions?" | |
|---|---|
| **Before** | ask an AI, or search 961 files by hand |
| **Now** | one line in the terminal, or open the window *CF_Table* on `element_transforms` |

**Build it** (about half a minute; do it again after a pull, the tool says `stale` when the code has moved):

```
cd ~/bim-ootb
node devtools/code-facts/code-facts.js dict
```

**Ask in the terminal.** `Query` is a read-only port of `org.compiere.model.Query`. The database takes the place of `ctx` and `trxName`, the rest
is as you know it:

```
node devtools/code-facts/code-facts.js q 'new Query("CF_TableAccess","TableName=? AND Mode=?").setParameters("element_transforms","W").setOrderBy("Module, Line").list()'
node devtools/code-facts/code-facts.js q 'new Query("CF_Table","Apps LIKE ?").setParameters("%,%").setOrderBy("Writers DESC").list()'
node devtools/code-facts/code-facts.js q 'new Query("CF_Module","App=?").setParameters("modeller").count()'
```

**Saved questions.** The questions you ask often have names. `code-facts q @` lists them:

```
node devtools/code-facts/code-facts.js q @writers element_transforms
node devtools/code-facts/code-facts.js q @tables-of viewer/scene.js
node devtools/code-facts/code-facts.js q @shared
```

The starter list is `devtools/code-facts/queries.json`. Put your own in `~/.config/code-facts/queries.json` (the same shape; your name wins): they
are your saved reports, and they keep working with no assistant.

`Mode` is `R` (reads), `W` (writes) or `DDL` (creates or alters). `Certainty` says how sure a row is: `EXACT` means SQLite itself confirmed the
tables of that statement; `PARTIAL` means confirmed with a run-time fragment left out; `DYNAMIC` means the table name is built while the program
runs, so it is listed and not guessed; `UNKNOWN` means the statement could not be checked against any real database on this machine.
End a query with `.getSQL()` to see the statement instead of running it. `--json` prints whole values, `--limit 200` shows more rows.

**Which tables are there?** Every `CF_` table, its columns and what each coded value means are in the
[Technical Guide §2](JASADTechnicalGuide.md#2-the-tables) and [§3](JASADTechnicalGuide.md#3-the-coded-values-and-how-sure-a-row-is).

### 4.1 A function: what it touches, its steps, its callers

**The two ends and the middle.** Only about 1 function in 12 holds SQL: reading from tables and writing to them are the two ENDS of the work. The middle is in
memory, and it hangs on different things in each app: in the Viewer on the fields of one shared object (`APP`, written `A.x` inside modules); in the Modeller
and the ERP on named modules (`Bonsai`, `AdProcess`, `ModelTrade`); in all three on the `§` lines a step prints. The dictionary holds all of these, so one
question gives a function's whole profile and its kind:

```
node devtools/code-facts/code-facts.js q @touches viewer/grid_overlay.js A.replayGridMove
node devtools/code-facts/code-facts.js q @kinds viewer/grid_overlay.js
node devtools/code-facts/code-facts.js q @field-writers camera
node devtools/code-facts/code-facts.js q @uses-of ModelTrade
node devtools/code-facts/code-facts.js q @who-prints §GRID_REPLAY
```

`Kind` is the first that applies: *writes data*, *reads data*, *sets shared state*, *reads shared state*, *calls other modules*, *prints only*. A function that
touches none of the four has no row there: it computes or draws, or works only on what it is handed.

**The steps inside a function (the outline).** About two functions in three touch none of the four kinds, so the dictionary also keeps every named function's
STEPS in order (`CF_Step`): each condition, loop, `try`, `return`, each statement that calls something, with the real source text, the names it calls and what
that step touches. Read a function this way before you open it:

```
node devtools/code-facts/code-facts.js q @outline viewer/grid_overlay.js A.replayGridMove
```

```
Line  Step                                                          Calls                   Touches
2000  cascade.forEach(function(cm)                                  cascade.forEach
2000  · function(cm)
2001  · · try
2002  · · · DictSave.update(A.db, 'element_transforms', { center_…  DictSave.update         W table element_transforms; R field db; C DictSave.update
2003  · · catch (e)
2003  · · · log('§REPLAY_PERSIST_ERR guid=' + cm.guid + ' ' + e.m…  log                     P §REPLAY_PERSIST_ERR
2005  if (cascade.length)
2005  · moveSceneMeshes(cascade, direction);                        moveSceneMeshes
2008  if (line)
2010  · shiftLine(label, axis, delta);                              shiftLine
2013  · buildPanel(gridData);                                       buildPanel
2018  log('§GRID_REPLAY label=' + label + ' axis=' + axis + ' dir…  log, targetPos.toFixed  P §GRID_REPLAY
```

(a cut from its 22 rows). `·` marks the depth. The kinds of step: `if` / `else if` / `else`, `loop`, `switch` / `case`, `try` / `catch` / `finally`, `return` /
`throw`, `call`, `set` (a plain statement a touch sits on), `callback` (an unnamed function written inside a statement: its body follows one level deeper),
`defines` (a named inner function: ask for its own outline). `q @steps-of-kind <file> throw` lists one kind across a file. In VS Code the same rows come from
**Code Facts: Outline of the function under the cursor**: nothing to type, and Enter on a step jumps to its line.
What it does not do: a step is a statement, so a condition inside an expression (`a && b()`, `x ? y : z`) stays in the text of its step; a plain statement that
calls nothing and touches nothing (`var i = 0;`) is left out; code outside any named function has no outline.

**Where a call lands, and who calls a function.** The outline's `Calls` are names as written. `CF_Call` adds where each one goes, when the text proves it:

```
node devtools/code-facts/code-facts.js q @calls-of viewer/grid_overlay.js A.replayGridMove
node devtools/code-facts/code-facts.js q @callers buildPanel
```

```
File                    Line  FunctionName               How        Certainty  TargetFile              TargetLine
viewer/grid_overlay.js  1785  A.toggleGridOverlay        same file  EXACT      viewer/grid_overlay.js  1265
viewer/grid_overlay.js  1836  A.toggleTheme              same file  EXACT      viewer/grid_overlay.js  1265
viewer/grid_overlay.js  2013  A.replayGridMove           same file  EXACT      viewer/grid_overlay.js  1265
```

(three of its 9 rows; one of the others is the Modeller's own `buildPanel`: `TargetFile` tells two functions of one name apart.) How a call is followed, what `How` and `Certainty` say, and why an empty answer is not "nobody calls it":
[Technical Guide §3](JASADTechnicalGuide.md#3-the-coded-values-and-how-sure-a-row-is).

### 4.2 See it on a model, and in VS Code

**See it on a model: the touch panel.** In VS Code run **Code Facts: Show what this function touches**. A side panel opens and follows the cursor. Nothing is run: the
panel shows what the code would touch. From top to bottom:

| Part | What it shows |
|---|---|
| The rows | the same rows as `q @touches` |
| Picture 1, *a light model of a building* | one tile for each element class of the Duplex sample (wall, slab, door, window, beam, pipe segment …). A tile lights when a table the function touches concerns it: orange when it writes, blue when it reads, with what that table means (`moves`, `shapes`, `identifies`, `relates`, `schedules` …) |
| Picture 2, *the ERP tables* | the documents of the trade cycle in order (requisition, order, shipment / receipt, invoice, matching, payment, inventory, posting, costing). A table lights the document its window belongs to, with the window's name on the tile (`c_order` lights *Order* as `Sales Order + Purchase Order`); the window is the one the dictionary gives the table (its Zoom window) |
| Picture 3, *On the app* | the fields of the shared object (`A.camera`, `A.dbQuery` …). A field lights the file that SETS it, its owner, as a column belongs to a table. Blue = the function reads it, orange = it sets it, green = the field holds a function and this function calls it |
| *Not on the picture* | rows that have no place on any picture (a field no file sets, a `§` line, a call into another module, a table of another ERP module), so nothing is hidden |
| The steps | the function's steps |

- A click on a row or a step opens its line.
- When the SQL tests the class itself (`ifc_class = 'IfcDoor'`) only that tile lights, marked *named in the SQL*. A statement the text does not prove narrow (a `NOT`,
  a `CASE`, an outer join …) keeps the whole building lit.
- One look at picture 3 says which parts of the app a function leans on (`helpers.js` for the query, `A.dbQuery`). Nobody keeps that list: it is read from the
  dictionary's own rows.
- What a table means is one hand-kept file, `devtools/code-facts/light_model.json`: add a line for a new table.

**In VS Code.** With the Code Facts add-on ([§3](#3-code-facts-the-repos-own-vs-code-extension-and-terminal-command)), point at a table name inside SQL: the hover says which apps use the table and how many places write
and read it, and links the first writers. **Shift+F12** lists every reading and writing place. From the command palette: *Code Facts: Ask a saved
question* (the list of `q @`; Enter on a row opens the place), *Who touches this table*, *Build the Code Dictionary*. It reads the same file as the terminal.

After a pull, install the add-on again to get new commands ([§3.1](#31-set-up)).

### 4.3 Ask a building, the ERP, or a live page

**Ask a building or the ERP with the same words:**

```
node devtools/code-facts/code-facts.js q 'new Query("elements_meta","ifc_class=?").setParameters("IfcDoor").count()' --db buildings/Duplex_extracted.db
node devtools/code-facts/code-facts.js q 'new Query("AD_Window","Name LIKE ?").setParameters("Sales%").setOnlyActiveRecords(true).list()' --db erp/ad_seed.db
```

**Open it as windows in the ERP** (on your own machine only; it refuses on a deployed site):

1. `node devtools/code-facts/code-facts.js dict --bundle` then `node scripts/dev.js` (the local server).
2. Open the ERP on `localhost`, log in as **System Administrator** (only that role may install a plugin).
3. Plugins pill, Install, paste `http://localhost:<port>/devtools/code-facts/code_dictionary.bundle.mjs`.
4. Reload the page and log in with your usual role (a role's menu is built at login).

Two windows are then in the menu of every automatic role. **Code: Tables**: one record per table, with a tab *Read and written at*, every
place that reads or writes it; Zoom on a row's table. **Code: Files**: one record per file, with the tabs *Tables it touches*, *Functions*,
*Calls* (each call, where it lands and how sure that is) and *Fields it uses* (the shared object's fields, read or written); a call or a field
use that sits outside any function is still on its file. A table used by more than one app is one record (`Apps` lists them), so you see where
the viewer, the modeller and the ERP meet. Stop the bundle in the Plugins pill and windows and rows are gone.
The windows are **read-only**: the dictionary describes the code, so its tables are staged as views (`AD_Table.IsView`), and the one generic
grid shows a tab on a view without New, Copy or Delete, as iDempiere does. A function's steps are not a tab (they would be most of the bundle):
ask them with `q @outline <file> <function>` or the add-on's outline command.
There is no window code for this: the bundle is a Ninja model, staged by the same engine that stages any Ninja module. All three apps are about
96,000 rows, a 19 MB bundle and about 170 MB of page memory while it is active; `dict --app viewer --bundle` makes a smaller one.

**Query in the browser console** (localhost only). ERP: run *Developer Tools (VS Code)* with *Load Query into the console* ticked, then type
`new Query("C_Order","DocStatus=?").setParameters("CO").count()`: it asks the page's live database. Viewer or Modeller: use the bookmark in
`devtools/code-facts/README.md`, then `Q = Query.on(APP.db)`.

### 4.4 Ask by name

**Ask by NAME: a set no table can show.** The dictionary above is by TABLE. But some of what matters is a VALUE inside a table: the name of a
property set sits as text in a column of `element_psets`, so "who reads it?" is not a table question. A table-level dictionary cannot see a set that a
plain JS filter throws away on the way in. For that, ask by name: `code-facts q @pset-flow <name>`. It lists the places where the name stands in the code
(SQL such as `pset = '…'`, a JS filter or list, an `IFCPROPERTYSET` literal) and what each place does with it: `WRITE`, `KEEP`, `DROP`, `READ`. When nothing
reads it, it says `UNREAD`.

*The real case.* Opening a team architecture file made from a `.rvt`, some elements showed as plain boxes. The reader had marked those bodies in a property
set `RvtElementRecordGeometry` (two properties, `BodySource` and `SavedMeshRefusal`: "this body is a stand-in box, the real mesh was refused"). The question,
at the commit just before the fix (bim-ootb #4257):

```
node devtools/code-facts/code-facts.js q @pset-flow RvtElementRecordGeometry
Stage     Role    File                     Line  FunctionName    Certainty  Note
2 import  DROP    viewer/import_worker.js  1093  self.onmessage  PARTIAL    a filter that passes only: RvtSavedParameters
5 result  UNREAD                                                            no SQL or filter reads it (a helper call such as pset(db, guid, name) is not followed)
2 row(s)
```

Read it top down: the import has a filter, on line 1093, that lets only `RvtSavedParameters` through, so `RvtElementRecordGeometry` is dropped there; and no
SQL or filter anywhere reads the name. The mark never reached the database, so nothing could refuse the box. The asking of `@tables-of viewer/import_worker.js`
gave 0 rows: the worker builds the rows and another file writes them, so the table questions were blind to this. After the fix:

```
Stage     Role  File                      Line  FunctionName       Certainty  Note
2 import  KEEP  viewer/import_worker.js   1093  self.onmessage     PARTIAL    !== in a skip filter
3 reader  READ  modeller/arc_editable.js  271   _readerRefusedMap  EXACT      sql pset = · table element_pset_native
3 reader  READ  viewer/streaming.js       507   A.streamBuilding   EXACT      sql pset = · table element_psets
4 test    TEST  viewer/import_worker.js   1094  self.onmessage     PARTIAL    ===
4 row(s)
```

The filter on line 1093 now keeps the set, and two files read it. The same question on `RvtSavedParameters`, a set the fix did not touch, gives the same
files before and after: that is the control. The witness `W-CF-PSET-FLOW` runs both commits and asserts exactly this.

**The lesson in one line:** a table-level dictionary cannot see a set dropped by a JS filter; ask by NAME. Limits: a name built while the program runs is
not followed, nor a helper call such as `pset(db, guid, name)`; a JS filter row is `PARTIAL` because its sense (keep or drop) is read from where the
comparison stands, not proved.

**See it in four minutes:** the film *When the AI stops, ask the code* (CH 0) walks these steps slowly, on the real page and in the real VS Code.

### 4.5 Ask the business dictionary

**The principle.** The Code Dictionary describes the code. The ERP's own Application Dictionary describes the business: what a column is
called, what its reference holds, which windows show it. The tools ask that dictionary **at the moment of your question, and never keep a
copy**. So what you stage later (a table, a column, a list value, a window, through Ninja or a plugin) answers at the next ask, with no tool
code written for it. For an iDempiere person this is the same reflex as opening *Table and Column*, with the code attached.

**One column: its dictionary row, then the code that runs on it.**

```
node devtools/code-facts/code-facts.js ad C_Order.DocStatus
Step     Kind             Name                                     Owner     At                      Note
field    dictionary       C_Order.DocStatus                        entity D                          List · mandatory · default DR · values ??,AP,CL,CO,DR,…
field    name             Document Status                                                            The Document Status indicates the status of a document…
field    value            CO                                                                         Completed
field    value            DR                                                                         Drafted
field    shown on         Sales Order > Order
field    shown on         Purchase Order > Purchase Order
on save  model            beforeSave,initialClock,initialDefaults  core@0    erp/model_order.js:57
on save  doc action       C_Order                                  core@0    erp/model_order.js:789
on save  model validator  MOrder.issotrxFromWindow (BEFORE_SAVE)   base      erp/ad_modelval.js:272
36 row(s)
```

(Shortened here: the real answer lists all 12 values, the 5 windows and 16 layers, and has one more column, `Legacy`: the Java file a callout was ported from.)
Read it top down, as the field lives: what it IS, where a user meets it, then what fires **on change** (callouts), in the **picker**
(the validation rule), **on save** (model hooks, the document action, validators) and on its **button** (a process). Each code row
carries its file and line. It is the answer the ERP page's own developer hover gives, from the terminal, for any column.

**A whole table.** `code-facts ad C_Order` lists every column with its name, its reference and what that reference HOLDS (a list's values,
or `-> C_BPartner` for the table it points at), then where a user meets the table:

```
Column                  Name                  Reference     Holds                   Mandatory  OnChange                   Rule
C_BPartner_ID           Business Partner      Search        -> C_BPartner           Y          CalloutOrder.bPartner      C_BPartner (Trx)
C_DocTypeTarget_ID      Target Document Type  Table         -> C_DocType            Y          CalloutOrder.docType       C_DocTypeTarget PO or SO
…
where a user meets it:
Menu                   Window                 Tab             Level  ReadOnly
Purchase Order         Purchase Order         Purchase Order  0      N
Sales Order            Sales Order            Order           0      N
```

**From a window to the code.** You know the screen, not the file:

```
node devtools/code-facts/code-facts.js q @code-of-window "Sales Order"
Tab               Level  Table               Reads  Writes  Files  TopWriter            OnChange  OnSave  Buttons
Order             0      C_Order             37     9       24     viewer/blue_fold.js  8         17      3
Order Line        1      C_OrderLine         14     4       14     viewer/blue_fold.js  7         1       2
Order Tax         1      C_OrderTax          1      0       1                           0         0       0
Payment Schedule  1      C_OrderPaySchedule  1      0       1                           0         0       0
POS Payment       1      C_POSPayment        0      0       0                           1         0       0
```

Each tab, its table, how many statements of the code read and write that table and in how many files, and how much code is registered on
its columns. Then `q @readers c_order`, `q @writers c_order` or `ad C_Order.<Column>` take you to the lines. (Reads and Writes count
statements that NAME the table. The ERP's own generic engine saves a record by a table name it gets at run time, so its saves are not in
that number: that is why the file with the most named writes here is a Viewer file.)

**From a file to the business.** `code-facts q @window-of <file>` is the same road backwards: the dictionary tables the file touches
(by a statement, or by a model hook, a validator or a callout it registers) and the windows and tabs that show them.

**More questions of the same kind.** `q @list C_Order DocStatus` (a list's values, never typed from memory) · `q @columns <Table>` ·
`q @windows-of <Table>` · `q @unported`: what the dictionary names and no JavaScript is registered for, counted against the dictionary
(today: callouts 77 of 141 ported, button processes 49 of 166), then each missing name with a column that carries it.

**Both dictionaries in one question.** On the Code Dictionary, a `Query` on a table that is not a `CF_` table goes to the Application
Dictionary:

```
node devtools/code-facts/code-facts.js q '({ windows: new Query("AD_Window","Name LIKE ?").setParameters("Sales%").count(), code: new Query("CF_TableAccess","lower(TableName)=?").setParameters("c_order").count() })'
```

**Another dictionary.** `--ad <file>` asks a saved tenant instead of the app's own: that is how you ask about a module you staged.
**Limits:** [JASAD Technical Guide §7.2](JASADTechnicalGuide.md#72-the-application-dictionary-asked-live). Not yet inside VS Code: the
hover on a column and the list's values offered while you type are the next step.

---

### 4.6 Ask first, and who else answers this

**▶ Watch:** [JASAD tutorial 12: I don't know its name](https://youtu.be/taz7Ec2Jwas) (1:43)

**Ask first.** Before you compute a thing, or write what to do when it is missing, ask what the code already has about the noun:

```
node devtools/code-facts/code-facts.js about storey floor      # in VS Code: Code Facts: What do we already have about…
node devtools/code-facts/code-facts.js about floor hole
```

It searches the Code Dictionary, not the text. The rows come in this order: `fact` (a declared fact and its producers) · `table` and `column` ·
`writes` (EVERY function that writes a found table, whatever its own name) · `tag` · `function` · `says` · `witness`. A word matches a piece of a
name: `storey_elevation`, `detectStoreys` and `§STOREY_DATUM_FLOOR` all hold "storey".

The rows `says` answer for the code whose NAME does not hold your words: a file whose header line holds every word, or a function whose comment
directly above it does. `about floor hole` finds no name at all, and two `says` rows: `modeller/stair_geom.js hole` ("the opening the flight needs
in the floor above") and `modeller/bonsai_kernel.js stairHoles`. That is the code that cuts a stair's opening in the floor above. Geometry code
touches no table, so its name and its comment are most of what there is to ask: write the comment above a function as the sentence you would
type to find it. `q @says <word>` lists the plain rows. A comment in the middle of a function is not read.

`code-facts context <file>` ends with *Related by name*, five names from other files. `advise --rules ask-first` hints when a new function's name
shares a pair of words with three or more other files; it is off by default (it fired on about one changed file in twenty).

**Who else answers this.** The dictionary says who writes a table. It also says who computes a FACT: "a storey's floor level", "how long an
element takes to install". Before you write a function that works such a thing out, ask who already does:

```
node devtools/code-facts/code-facts.js q @facts                          # every declared fact and its owner
node devtools/code-facts/code-facts.js q @facts-of storey_elevation      # the facts a table carries, what each column means, what it meant before
node devtools/code-facts/code-facts.js q @answers "storey floor level"   # everyone who produces it, the owner first
```

You also meet the answer without asking. `code-facts context <file>` has an ANSWERS block: what the file's functions answer, and who else does.
In VS Code the hover on a table name says which fact the table carries, and a line above a tagged function reads *answers: storey floor level ·
4 other producers · owner …*; press Enter on it to jump to any of them.

To declare your own function, write one line in the comment directly above it. It says only what this function does; it lists nobody, the tool
joins the rest:

```js
/** The storeys of the model, lowest first, each with its floor level.
 *  @answers {asks} storey floor level — the file's stated levels first, else the lowest element */
```

The file must stand on the fact's line in `<app>/questions.json`. If it does not, the contract fails and names the owner: call that function, or
add your file.

### 4.7 Concepts, and the Java a function ports

**A concept's chain.** A room is not one place in the code. It is a category in the source file, a rule of the reader, an IFC class, tables of
the Viewer, a derived layer, and the witnesses that judge it. A lane keeps that chain as rows of a tracked file named `concepts.json`
(`{stages, rows: [{concept, stage, kind, name, where, note}]}`; the first one is the Revit route's, `tools/rvt-readers/concepts.json`: room,
storey, grid). The dictionary reads every such file:

```
node devtools/code-facts/code-facts.js q @concept room                         # the whole chain, stage by stage
node devtools/code-facts/code-facts.js q @concepts-of viewer/nf_tree_lens.js   # the concepts this file is part of
```

A file is part of a concept when a row names it, or when it writes one of the concept's tables (asked of the dictionary at that moment, never
copied into the file). `code-facts context <file>` says it in a CONCEPTS block, and `code-facts impact --changed` prints one line
`§IMPACT_CONCEPTS concepts=…` when your change touches a concept: a change at one stage is a change to the concept, so look at the other stages.
For a table row of the chain, `q @writers <table>` lists who writes it.

**▶ Watch:** [JASAD tutorial 17: where is MInvoice here?](https://youtu.be/nrWNi_xJ8rI) (1:32)

**The Java a function ports.** The ERP code cites its iDempiere source at each port (`MInvoice.java:1234`). Those citations are rows:

```
node devtools/code-facts/code-facts.js q @ports-of MTax                         # every place here that cites the class
node devtools/code-facts/code-facts.js q @ports-of MTax.calculateTax --legacy <an iDempiere checkout>
node devtools/code-facts/code-facts.js q @port erp/doc_poster.js postInvoice    # what one function says it ports
node devtools/code-facts/code-facts.js q @ported-twice                          # one Java place cited by functions of more than one file
```

The method form needs the Java source (`--legacy <dir>`, or `$CODE_FACTS_LEGACY` once); without it the answer is the whole class, and says so.
In VS Code, with the setting `bimDevtools.legacyRoot` filled, a citation in a comment is a link to the Java line, and *Code Facts: Find the port
of a Java class…* lists the places.

---

## 5. Check a change, write a change

The dictionary can only describe code written in shapes it reads. So look before you change, copy the shape the app already uses, and let
the tools say what CI will say before you push.

| When | Do | What you get |
|---|---|---|
| Before you change | `code-facts context <file>` | what the indexes say about the file |
| | `code-facts impact <file> <function>` | what you must re-check: who reads what it writes, who calls it, which witnesses prove those files, how they load. It runs nothing |
| While you write | save the file in VS Code, or `code-facts advise <file>` | what CI would say ([§5.1](#51-what-ci-will-say-on-save)) |
| | `code-facts pattern <table> --mode R --file <file>` (`W` for a write) | the app's own statements to copy ([§5.2](#52-copy-how-the-app-already-does-it)) |
| | `code-facts complete <file> <line> <col>` | what the editor offers at that place: tables and columns inside SQL, fields of the shared object, `§` tags, members of a module |
| | `code-facts new <kind> …` | a skeleton with its declaration ([§5.3](#53-start-something-new-from-a-row)) |
| After you remove or rename something | `code-facts broken` (*arrives with bim-ootb #4268*) | each line that still reads a shared field nothing sets any more ([§5.5](#55-what-did-my-change-break)) |
| Before you push | `code-facts impact --changed` | the witnesses your change should run: a list, run them yourself |
| | `code-facts contract` | is every table writer declared |
| | `code-facts ratchet --gate` | does the dictionary still read as much as before ([§5.4](#54-when-the-gate-says-worse)) |
| | `code-facts check --ci` | CI's own fast checks, here ([Developer Guide §5.1](DeveloperGuide.md#51-any-edit-to-a-file-the-browser-loads)) |

`impact` needs a dictionary of this tree: after a pull or a commit run `code-facts dict` again. `impact --changed` refuses a stale one.
How the chain is followed: [Technical Guide §7](JASADTechnicalGuide.md#7-the-where-used-chain).

### 5.1 What CI will say, on save

**What CI will say, on save** (`code-facts advise <file>`). The add-on marks, in its `code-facts-advise` list, a table this file writes
without being on that table's line in `<app>/questions.json` (a Warning: CI fails it; the quick fix adds the file to the line). It also marks,
as Information and Hints: a column the named table does not have, a table name built at run time from literals, the first write anywhere of a
field of the shared object, and a write of the shared object the index cannot tie. A rule that fires on more than 3 % of files is off by
default (`unknown-table`, 9.5 %): `codeFacts.adviseRules` turns it on, and `codeFacts.assist` turns off the hints or everything.

### 5.2 Copy how the app already does it

**Copy how the app already does it.** Before you write a new read or write of a table, ask how this app already does it.
`code-facts pattern <table> --mode R|W --file <your file>` lists the app's own statements on that table, grouped by shape (literals and
parameters as `?`), most used first. Each row names the file and line it was copied from, and the database handle your file already uses for
that kind of statement; `--insert 1` prints the top one. In VS Code, *Code Facts: Insert a read / write of a table…* puts it at the cursor
with a comment naming its example. It inserts text only. If the app never reads or writes that table it says "no example in this app" and
offers nothing. For a write, save the file: the editor shows `undeclared-writer` until the file is on the table's line (use the quick fix,
or `code-facts advise <file> --fix`).

### 5.3 Start something new from a row

Say what the new thing is, as columns; `code-facts new` prints the skeleton, the line that declares it and the witness to run. It is a dry run
unless you add `--write`, and it never overwrites. In VS Code: *Code Facts: New …*.

| Kind | You type | It makes |
|---|---|---|
| `writer` | `new writer --file <f> --table <t> --function <fn>` | a function skeleton that writes the table, and the file's name on that table's line in `<app>/questions.json` |
| `field` | `new field --file <f> --name <n> --holds <what>` | `A.<n> = null;` in the file's setup function, with a comment naming its owner. Refused, naming the owner, when the shared object already holds the name |
| `witness` | `new witness --for <file>` | the *New witness for this file* stub, plus its `// PROVES:` line. It fails on purpose until you fill it |
| `question` | `new question --name <n> --query 'new Query(…)…'` | a line in your own `~/.config/code-facts/queries.json` |

When the file's shape is not one the tool knows (an ES module, code after the module body), `new writer` prints the skeleton for you to paste
and does not write it into the file.

### 5.4 When the gate says WORSE

`code-facts ratchet --gate` runs on every pull request. When the dictionary reads less after your change, it prints the new rows
(file, line, function, what) and two ways out:

1. **Write it in a shape the dictionary reads.** See how the app already does it: `code-facts q @writers <table>`, or §5.2.
2. **Accept it, with the reason:** `code-facts ratchet --accept <name> --why "<reason>"`. The reason becomes a line of
   `devtools/code-facts/ratchets.json`, so a reviewer reads it in your pull request. Without `--why` it is refused.

The shapes to keep to, unless the same pull request teaches the dictionary a new one: no new name for the shared object (`A` / `APP`), no new
database handle name, no SQL assembled at run time where a literal works, no classes or ES modules in app code (the plugins are the exception).
What each number means: [Technical Guide §6](JASADTechnicalGuide.md#6-the-ratchets).

### 5.5 What did my change break

**▶ Watch:** [JASAD tutorial 10: what did my change break?](https://youtu.be/eCv77iBdSxc) (2:18)

> *Arrives with bim-ootb #4268. On an older checkout `code-facts help` does not list it.*

**The idea.** A Java editor lists compile errors the moment you remove something that is still used. JavaScript does not: a field of the shared object
(`A` / `APP`) is only a name, so when you delete the line that sets it, the lines that read it stay quiet and get nothing. `code-facts broken` gives
you that list. It compares your working tree with the last commit.

*Example, on a small sample.* The line that set `count` was deleted from `viewer/a.js`:

```
node devtools/code-facts/code-facts.js broken
viewer/a.js:4: error: APP.count is read here; nothing sets it now (it was set at viewer/a.js:2)
viewer/b.js:2: error: APP.count is read here; nothing sets it now (it was set at viewer/a.js:2)
§BROKEN base=ae5662610 fields=4->4 gone=0 lost_writer=1 new_no_writer=0 read_sites=2 (app=2 tests=0) set_never_read=2->2 base_index=built seconds=0.3 verdict=BROKEN
```

Go to each line and fix it, or put the setting line back. Then run it again until it says `CLEAN`.

| The last word | Meaning |
|---|---|
| `CLEAN` | no line reads a field your change left without a setter |
| `TESTS-ONLY` | only a test still reads it: change the test too |
| `BROKEN` | app code still reads it (exit code 1) |

It also lists each read of a new name that nothing sets, which is how a typing mistake shows up. A field that nothing set before your change is not
listed: it is not your change's doing. To compare with the main line and not with your last commit: `code-facts broken --base origin/main`. On the
whole code it takes about 15 seconds; the first run on a commit takes longer, because the index of that commit is built once and kept.

**In VS Code** (*arrives with bim-ootb #4272*). *Code Facts: What did my change break?* runs the same check and puts each row in the Problems list, at its
line: an error for app code, a warning for a test. Put the change back, run it again, and the list is empty. The setting `codeFacts.brokenBase` says what it
compares with (`HEAD`, your last commit, unless you change it; for example `origin/main`). *Code Facts: Fields this file sets that no app code reads* marks
those fields in the open file as hints. New commands reach the editor only when the add-on is installed again ([§3.1](#31-set-up)).

**After you change a CREATE or an ALTER.** `code-facts broken --tables` adds what your table change broke: each SQL statement and each
`DictSave` call that SQLite accepted at the base commit and refuses now, with SQLite's own message and the CREATE that changed. A changed table
is judged against the code's own CREATE, also when a reference database holds a table of that name; what still cannot be judged is listed as
`not judged`, with the reason. It judges what the Code Dictionary reads: app `.js` and `.mjs` files, not pages, tests or a table name built at
run time. The VS Code button shows these rows too.

What it cannot see is at the end of [§5.6](#56-clean-a-field-nobody-reads). How it works:
[Technical Guide §7.1](JASADTechnicalGuide.md#71-what-a-change-broke-and-what-may-be-cut).

### 5.6 Clean a field nobody reads

> *Arrives with bim-ootb #4268.*

**The idea.** A field that is set and never read is work done for nobody, and the next reader still has to wonder about it. The tool lists such
fields, says why each one must stay, and removes only those that are safe by rule.

1. **See the list.** `code-facts unread`, or `code-facts unread viewer/` for one folder. Each line names the field, where it is set, and the tests that still read it.
2. **Ask why.** `code-facts unread --reasons viewer/` gives each field ONE reason it stays, or `CUT`. (On the whole code this took a minute and a half, 2026-12-22.)
3. **Look before you cut.** `code-facts unread viewer/ --cut` prints only the `CUT` ones and changes nothing.
4. **Cut.** `code-facts unread viewer/ --cut --write` removes those lines. A file that would no longer parse is left as it was.
5. **Prove it.** `code-facts broken` must say `lost_writer=0`. Then run the witnesses of each changed file (`code-facts q @proofs-of <file>` lists them) and read their logs.

*Example, on the same sample.* `viewer/a.js` sets `spare`, which only a test reads, and `zoomHint`, which nothing reads:

```
node devtools/code-facts/code-facts.js unread --reasons
viewer/a.js:3: APP.spare: read by a test (viewer/tests/t.js)
viewer/a.js:4: APP.zoomHint: CUT (1 statement(s))
§COMB set_never_read=2 cut_fields=1 statements=1 files=1 stay=1 (read by a test=1) written=0 lines_removed=0 refused=0
```

**`CUT` means all of these hold:** no test reads the field; every line that sets it is a whole statement giving it a plain value (no call, no function);
its name stands nowhere else in the repository, as `.name` or as a quoted word (`.md` files are not searched); and the file is not fenced. Fenced files (the film and the 4D
schedule families) are listed, never cut. `--limit 200` shows more than the first 50 lines.

| Add | To |
|---|---|
| `--also <repo>[@ref]` | search another repository for the name too |
| `--skip <regex>` | leave files out |

**What neither command can see.** A field name put together while the program runs. A field somebody reads only by typing it in the browser console.
A function nobody calls is listed, but the tool never cuts it: that is your decision.

**Keep one on purpose** (arrives with bim-ootb #4279). A field you set for the console, or for a script outside the code, is not a leftover. Say so where
it is set, with the reason, as a comment on the same line:

```
A.lastBakeStats = stats;   // KEEP: read from the console when a bake stalls
```

`unread --reasons` then lists it as `kept` with your reason, and `--cut` never touches it. `KEEP:` with no reason keeps nothing: the field stays on the
list as `KEEP with no reason` until you write one (it is not cut either). `code-facts unread --twice` also lists the functions that two files of one app
both define, where the last file loaded wins.

### 5.7 Before you ask for a review

**The review of your branch, as rows.** `code-facts review` reads your branch against the commit it left `origin/main` at and answers in rows
Kind / File / Line / What / Verdict / Do: new tables and writers and whether they are declared, new row saves, statements SQLite cannot read,
fields, module globals, § tags, witnesses, the gated ratchets that moved, and each changed file the dictionary did not read. It holds what
`broken`, `contract` and `advise` say of each changed file, in one list. `--md` prints the same rows as a table to paste into the pull request;
`--all` adds every ratchet (minutes more). It edits nothing and gates nothing. In VS Code: *Code Facts: Review my branch*.

**Did the witnesses of my change run?** A change can pass every check and still break another layer: the checks ask about names (a table, a
writer, a field), and what changed may be a VALUE a function hands out. So before a merge:

```
node devtools/code-facts/code-facts.js impact --changed            # the witnesses your change should run, those that PROVE a changed file first
node devtools/code-facts/code-facts.js run <witness> [<witness>…]   # start a witness the one way; its own § line is the verdict; the run is recorded
node devtools/code-facts/code-facts.js impact --changed --gate     # every such witness has a recorded PASS on this state of the files, else BLOCKED
```

The gate runs nothing: it reads the records `code-facts run` writes and prints the command for what is missing. A run made before a later edit
of a changed file is stale. A witness known to be red on main is a row of `tests/known_red.json` with its reason: listed every time, never a
block. A missing module is `NOT-STARTED`, not a failure of the code. Paste the `§IMPACT_GATE` line in the pull request.

**A dictionary one commit old answers less.** Completion, `impact --changed` and the witnesses that use them refuse a dictionary built before
your last commit and say so (*stale: run dict*). Build it again after you commit: `code-facts dict`.

---

## 6. Saving through the dictionary (a pilot)

**▶ Watch:** [JASAD tutorial 11: keep the old, prove the new](https://youtu.be/BY282TXJHMw) (2:25)

> **State, 2026-12-22: merged.** It began as a pilot on ONE table, `saved_sections` (the Viewer's saved section cards; bim-ootb pull request
> #4262). The second batch (#4267) added four tables: `issue_snags`, `cinema_path`, `scene_state`, `light_field_cache`. All five are the Viewer's.

**The idea.** Today a save is an SQL string written by hand, and the dictionary reads it afterwards. A column and its value are paired only by
their position in two lists. With the dictionary save, the call names the table and gives a row; one engine writes the SQL.

| | The same save, in `viewer/grid_overlay.js` |
|---|---|
| **Now** | `A.db.run('INSERT INTO saved_sections (name,cut_value,plane_normal,detected_grids,timestamp,view_state) VALUES(?,?,?,?,?,?)', [name, cutVal, normal, dwellJson, ts, vsJson]);` |
| **Ours** | `DictSave.insert(A.db, 'saved_sections', { name: name, cut_value: cutVal, plane_normal: normal, detected_grids: dwellJson, timestamp: ts, view_state: vsJson });` |

**The verbs** (`common/dict_save.js`, 5,134 bytes):

| Call | What it runs |
|---|---|
| `DictSave.insert(db, table, row)` | `INSERT INTO` |
| `DictSave.replace(db, table, row)` | `INSERT OR REPLACE INTO` |
| `DictSave.remove(db, table, where)` | `DELETE … WHERE`, every key of `where` joined by `AND` |
| `DictSave.clear(db, table)` | `DELETE` of every row. It is its own verb, so an empty `where` can never empty a table: `remove` with no key is an error |
| `DictSave.update(db, table, set, where)` | `UPDATE … SET … WHERE`; both rows need at least one column |
| `DictSave.insertIgnore(db, table, row)` | `INSERT OR IGNORE INTO` |
| `DictSave.prepare(db, verb, table, columns)` | nothing yet: it hands you the database's own prepared statement of that verb, for a loop. You run it with the values in column order, and free it. For `update`, add the `where` columns as a fifth argument |

Reads stay ordinary SQL.

**Every `DictSave` call has a row in one list.** The list is `common/tests/dict_save_sites.json`. A check before a merge (W-DICT-SAVE) fails on a
call with no row, and its FAIL line prints the command to run:

| Your change | The command | What the check then proves |
|---|---|---|
| You wrote a save that was never there before | `node scripts/dict_save_freeze.js --new <file>:<line>` | the save runs on the table's own schema and changes the table; the dictionary reads it `EXACT` |
| You are moving an old hand-written save to `DictSave` | BEFORE the edit: `node scripts/dict_save_freeze.js <file>:<line>` | the old statement and your call save the same rows, value by value |
| You changed a moved save on purpose (a new column, say) | `node scripts/dict_save_freeze.js --new <file>:<line> --changed` | as a new save; the old statement's row is dropped, and the reviewer sees that in the diff |
| You deleted a save | `node scripts/dict_save_freeze.js --drop <file>` | nothing; the row is removed |

**The move, inside VS Code** (Command Palette, `Ctrl+Shift+P`, type "move a save"). The same scripts run underneath; each step says its own line:

| Command | What you get |
|---|---|
| *Code Facts: Move a save 1: keep the old statement* | cursor on the save's line, before the edit: the statement and its values are kept (`FROZEN`) |
| *Code Facts: Move a save 2: write it as a dictionary save* | the `DictSave` call, written for you, as one edit you can undo. It is written only when the engine gives back the kept statement; a form it cannot prove equal (a save run in a loop, a value inside the SQL) is refused with the reason |
| *Code Facts: Move a save 3: prove the moved saves* | the check W-DICT-SAVE; each failure is a row in the Problems list, on its line |

On "left beside a moved one", `Ctrl+.` on that line offers **Record why this save stays hand-written**. After an update of the repo, install the add-on
again (`node devtools/vscode/pack.js --install`) and reload the window.

`--new` is refused when the same function held a hand-written save of that table on main and no longer does: that is a move, and a move is
proved against its old statement, never declared.

**What the dictionary then shows.** The writer is still the file that makes the call. This is the real answer on main after the first merge; the first two
rows are the table's own `CREATE` and `ALTER`, the six `W` rows are `DictSave` calls:

```
node devtools/code-facts/code-facts.js q @writers saved_sections
File                    Line  FunctionName              Mode  Certainty
viewer/grid_overlay.js  737   ensureSavedSectionsTable  DDL   EXACT
viewer/grid_overlay.js  742   ensureSavedSectionsTable  DDL   EXACT
viewer/grid_overlay.js  797   loadSavedSections         W     EXACT
viewer/grid_overlay.js  800   loadSavedSections         W     EXACT
viewer/grid_overlay.js  846   saveSectionToDb           W     EXACT
viewer/grid_overlay.js  871   deleteSavedSection        W     EXACT
viewer/grid_overlay.js  1174  autoCreateCards           W     EXACT
viewer/grid_overlay.js  1189  autoCreateCards           W     EXACT
8 row(s)
```

**Who decides what.** The table's line in `questions.json` says WHO may save it, and that is checked before a merge. The SQL comes from the one
engine plus the names in your call. SQLite judges those names when the dictionary is built: a column the table does not have shows as
`UNKNOWN`, `no_column`.

How it is built, how it was proved, and what it does not do: [Technical Guide §8](JASADTechnicalGuide.md#8-the-dictionary-saves-engine).

---

## 7. Deploying from VS Code: what you need

*Deploy main now* (step 5 of Run & Ship, added 2026-11-16) publishes the repo's `main` branch to the live site. It does not publish your
own branch: get your change merged first. Nothing else is needed, and no extra key or secret: it uses the login already on your machine.

1. **Write access** to the repo on GitHub (you can push to it or merge its pull requests).
2. **The GitHub CLI**, installed (<https://cli.github.com>) and logged in on this machine: run `gh auth login` once and pick the GitHub
   account that has that access. `gh auth status` should say *Logged in*.
3. **The Code Facts extension**, installed ([§3](#3-code-facts-the-repos-own-vs-code-extension-and-terminal-command)) and on a current build (it warns when it is older than the source, [§3](#3-code-facts-the-repos-own-vs-code-extension-and-terminal-command)).
4. Press **4 · Fetch back**. If it says the live site is behind `main` (a version or the commit differs), press **5 · Deploy main now**
   and confirm **Deploy**. The output prints `§SHIP_DEPLOY started=Y` and a link to the run on GitHub.
5. Wait one to two minutes, then press **Fetch back** again: it must say PASS.

If something is missing, the output says what to do, and nothing is started: *install the GitHub CLI*, *run gh auth login*, or *this
workflow has no workflow_dispatch*. **Why it is needed:** a pull request that CI's bot merges starts no deploy (GitHub runs no workflow
for a merge made with the workflow's own token), so the live site stays on the last deploy until someone publishes `main`.

---

## 8. Download

| What | State, 2026-12-22 | Where |
|---|---|---|
| **The VS Code add-on**, `code-facts-0.1.0.vsix` (82,926 bytes) | you can download it today | the *Assets* of bim-ootb release [`v1.99.4`](https://github.com/red1oon/bim-ootb/releases/tag/v1.99.4). Install steps: [§3.1](#31-set-up) |
| **The code itself**, with the terminal command, the starter data and the witness kit | today | [Developer Guide §3](DeveloperGuide.md#3-start-from-scratch-download-run-set-up-vs-code): one `curl`, then `node scripts/setup.js` |
| **The course book** | today | [JASAD course](JASADCourse.md): the page, and a PDF to print |
| **The JASAD SDK** | it is the rows above, not one more file | each release will link to them under a short JASAD section ([Technical Guide §11](JASADTechnicalGuide.md#11-the-sdk-the-repository-itself-no-separate-download)) |

**What the SDK is, and who needs it.** There is no separate SDK download (decided 2026-12-22): the tools are in the repository, the add-on file is on
the releases page, the guides and the course are on this site. Someone who only USES the apps needs none of it, local and offline use included.
It is for a person who wants to read or change the code.

**The dictionary is not a download, and will not be one.** Built, it is 59.8 MB (14.2 MB gzipped) and out of date as soon as the code moves. You build it
from a clone in about 30 seconds: `node devtools/code-facts/code-facts.js dict`.

---

## 9. Practise

**To practise:** `code-facts help`, then `code-facts q @`, then one line from the table of [§2](#2-the-cockpit-which-seat-answers-which-question) each day. Nothing here changes a file of the code except
`bump --write`, `dict --declare`, `new … --write`, `advise --fix`, `ratchet --write` or `--accept`, and `unread --cut --write` (with bim-ootb #4268).

**The course.** For practice with a question first, a picture of every step and an answer key, work through the [JASAD course: student exercise guide](JASADCourse.md) (a printable PDF too): reading, trusting a change, and changing the code and putting it back.
