# ⚠ DO NOT REMOVE — Docs deploy policy (authored 2026-06-16, after the 2nd GH-Pages wipe)

**Scope:** how docs publish to https://red1oon.github.io/BIMCompiler/ . Read this before touching
`mkdocs.yml`, `.github/workflows/docs.yml`, or running any `gh-deploy`. Read the deploy log after every run.

## TL;DR for every session — code, commit, forget
1. Do your work on your branch. **Commit normally.** You do NOT need to be a git admin.
2. To publish docs: run **`scripts/safe_gh_deploy.sh`** from a full docs tree of `master`, `DRY_RUN=1` first. **Never bare `mkdocs gh-deploy`**: it has no guard and has wiped live pages twice. (Corrected 2026-12-31: this file still named the bare command.)
3. That's it. Forget the rest — the guard below has your back.

## What changed and why (the landmine)
`docs.yml` USED to auto-run `mkdocs gh-deploy --force` on every push to `master`. `gh-deploy --force`
**rebuilds the whole site and force-pushes `gh-pages`** — it is total replacement, not a patch. Because
real doc work lives on a long-lived `feat/*` branch and `master` had gone stale, a routine master push
force-published a THIN site and **WIPED live pages** (migrate_status_panel.html, glassbowl*.html, …). Twice.

## The rules now (do not undo these)
- **`master` is reconciled to the live superset** (2026-06-16, commit `21f7bbd2`) and is the truthful trunk.
- **`docs.yml` is DISARMED**: `workflow_dispatch` only (no auto-fire on master push) + a **no-deletion guard**
  step that ABORTS the deploy if the build would remove any page currently live on `gh-pages`.
- **Deploy docs ONLY from a full docs tree** via `scripts/safe_gh_deploy.sh`. Never from a partial/thin checkout.
- **Do NOT re-arm `docs.yml` auto-deploy on master push.** If you think you need it, you don't — the manual
  path + guard is the policy. (Re-arming is only safe if master is kept continuously equal to what's live.)
- **If the guard ABORTS your deploy:** that is the safety net working. It means your branch is missing pages
  that are live. Fix: `git fetch origin master && git merge origin/master` (or rebase onto the trunk) so your
  tree is the superset, then re-run `scripts/safe_gh_deploy.sh`. **Never** work around it with `--force` from a thin tree.

## Why a worktree didn't contain the blast
Worktrees isolate your working-dir + checked-out branch. They do NOT isolate the **deploy target**:
`gh-pages` is a force-pushed shared branch, so any deploy's blast radius is the WHOLE site regardless of
which files you touched. The fix is the guard, not the worktree.

See memory `feedback_docs_deploy_landmine.md`.

## Glassbowl retired from this site (2026-12-23) — do NOT restore it
Owner, 2026-12-23: *"We have deprecated glassbowl but it kept returning"*, then *"No more links on it. Proceed"*.
**What was removed:** `docs/glassbowl.html`, `docs/glassbowl_gravity.html` (from git) and `glassbowl_data.db` (never in git; it lived only on the live site and as an ignored file in
one checkout). They were removed from the live site with ONE blessed deploy: `ALLOW_SHRINK=1 paths="glassbowl.html,glassbowl_gravity.html,glassbowl_data.db,sw.js" scripts/safe_gh_deploy.sh`.
**Why it kept returning, so nobody rebuilds the loop:** (1) the two pages were still in the docs source, so every build published them; (2) the guard refuses any publish that drops a
live file; (3) THIS file told every session (note of 2026-09-27) to copy `glassbowl_data.db` back into the deploy tree instead of letting it go; (4) the pages' own offline service worker
kept them on visitors' devices. **The old instruction is withdrawn: never copy or `curl` `glassbowl_data.db` into a deploy tree again.** If the guard ever names a glassbowl file as a
deletion, that deletion is wanted: bless the path.
**`docs/sw.js` stays, as a remover:** it deletes the old worker's caches and unregisters itself, and answers no request (`node scripts/witness_glassbowl_retired.js`, which also fails if a
glassbowl page or the data file comes back into `docs/`). Delete it from the site only when no installed copy can remain.
**Not touched, on purpose:** `build/erp/glassbowl_data.db` (the oracle data `scripts/system_is_real.sh` and the extract scripts read: a build input, not a page); the overlay scripts
(`crud_overlay.js`, `help_overlay.js`, `report_overlay.js`, `kernel_ops.js` and their JSON), which `bench_suite.html` also loads; the figure `figs/glassbowl_landing.png` (the ERP guide's
landing picture); the storage name `glassbowl_kernel_ops` (it holds live business data); bim-ootb's own `erp/glassbowl.html` and `erp/glassbowl_gravity.html`.

## Translated guides (2026-11-16)
A language chooser and translated guides are LIVE (`prompts/DOCS_I18N.md` §6e): `mkdocs-static-i18n==1.3.1` builds `/<lang>/` copies beside the English root. **A deploy needs the plugin installed** (`pip install --user --break-system-packages mkdocs-static-i18n==1.3.1`); `safe_gh_deploy.sh` aborts early naming it. A branch without the translated pages would DELETE live `/<lang>/` pages and the guard aborts it: merge `origin/master` first. Pages must add only: English URLs unchanged, the guard passes with no `ALLOW_SHRINK`. Check a translated page with `node scripts/guide/witness_docs_i18n.js <built_site>`.
