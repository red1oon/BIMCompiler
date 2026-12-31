# ⚠ DO NOT REMOVE — git, branches, worktrees, docs deploy, translations: read before a worktree, a merge, a push or a docs publish
**These rules bind exactly as if they stood in `CLAUDE.md`.** Moved here word for word on 2026-12-31, so that a session loads them only for the work they are about. Where a dated fact is out of date, the line above it says so.

> **When to push** is ruled by the memory note `feedback_publish_and_push`: commit locally, push once at the close; a fix for a fault that is live goes as soon as its checks pass.

- Shared working tree: editing `~/bim-ootb/` is now **BLOCKED by a PreToolUse hook** (verified 2026-06-06) —
  work in a `/tmp/wt-*` worktree, never the shared checkout. See `~/.claude/hooks/block-shared-tree.sh`.
  **⚠ `bim-compiler` has NO equivalent hook** — this checkout (`/home/red1/bim-compiler`) is fully editable
  by any concurrent session. Confirmed live 2026-07-11: two parallel sessions both directly edited
  `build/room_walker.js`/`scripts/compile_rooms.py` in this shared tree at the same time — non-destructive
  only by luck (verified after the fact, nothing lost). Prefer a `/tmp/wt-*` worktree here too when a task
  might overlap with concurrent work on the same files; if editing the shared tree directly, expect this
  risk and verify post-hoc (diff/syntax-check) rather than assume no collision occurred.
- **Concurrent branches (N-terminal workflow):** with multiple terminals, `main` advances under you.
  - A PR showing **`BEHIND`/`DIRTY` is *sync*, NOT a redo** — `git fetch origin && git merge origin/main`,
    re-run witnesses, push. Your commits are preserved (you layer main's in).
  - Let **auto-merge** keep it current (`gh pr merge <n> --auto --squash`; the github-actions bot also enables it)
    — but **verify it actually landed**: a squash-merge + a late push *orphans* the new commit (observed PR #138,
    2026-06-05). After a branch is squash-merged, start the follow-up off **fresh `origin/main`** — never re-use it
    (its history collides with the squash → `DIRTY`).
  - **`sw.js` is no longer committed** (2026-12-21, owner yes; J6-L3, bim-ootb #4245/#4247, `prompts/JASAD_ROADMAP.md` §J6-L3):
    `viewer|erp|modeller/sw.js` are WRITTEN from `<app>/sw.src.js` by `node scripts/gen_manifest.js --sw` (the deploy job, CI and
    `scripts/dev.js` run it). `CACHE_VERSION` is derived from the files the worker serves: never type or bump it. A fresh `/tmp/wt-*`
    worktree runs `--sw` once before serving an app or running a test that reads `sw.js`. A merge conflict can now only be in
    `<app>/sw.src.js` or `modules.json` `precacheOrder` (two branches adding precache entries): keep BOTH entries, then run
    `node scripts/gen_manifest.js --write <app>`; `--check` must print `verdict=PASS`. Never hand-edit a tag or a `?v=`;
    `node scripts/bump.js <file> --write` works as before. (pdf / xls / oplogpic `sw.js` stay committed: no version to derive.)
  - The worktree isolates working-dir + checked-out branch, **NOT** line-level merge conflicts on shared files.
- **Docs deploy (READ `prompts/DOCS_DEPLOY_POLICY.md` + `prompts/DOCS_DEPLOY_GUARD.md`):** publish docs ONLY
  via **`scripts/safe_gh_deploy.sh`** (the no-shrink seatbelt — W-DEPLOY-GUARD) from your FULL working branch.
  **NEVER run bare `mkdocs gh-deploy`** — it overwrites the whole `gh-pages` site and a stale/thin tree silently
  wipes live pages (happened twice). The seatbelt aborts SOFT (exit 1, `gh-pages` untouched) if a publish would
  DELETE a live page or SHRINK an html/asset >`SHRINK_TOL`% — recoverable, never a hard lock. `docs.yml` is
  DISARMED (manual-only + a no-deletion guard). **Do NOT re-arm its master auto-deploy.** `master` was reconciled
  to the live superset 2026-06-16 (`21f7bbd2`). If the guard ABORTS: your tree is missing live pages — `git merge
  origin/master` to become the superset (or `ALLOW_SHRINK=1 paths=...` to bless an intentional removal), then
  re-deploy. Never `--force` a thin tree over `gh-pages`.
- **Translated pages travel with their English (owner 2026-11-16, *"once those pages are touched, translations automatically done, without your session been active. Responsibility belongs to whichever session touches them."*):** a session that changes an English page that has translations (`docs/<Page>.<lang>.md` exists) syncs and translates them in the SAME PR and docs deploy. Use `scripts/guide/i18n_sync.js` and W-DOCS-I18N; the steps are in `prompts/DOCS_I18N.md` §6g. No handing off to another session.
- **Push before you finish (every session):** committing saves work to THIS disk only — `git push` is the backup
  and the only thing that lets work reach `master`/other branches. Leave NO committed-but-unpushed branch at
  session end (it caused a 63-commit single-copy near-miss, 2026-06-16). Pushing is a clean fast-forward to your
  own branch = pure upload, deletes nothing. Verify zero local-only: `git rev-list --count origin/<branch>..HEAD`.


## Worktree Hygiene — the OTHER LFS bandwidth drain (2026-07-10, same root cause, different mechanism)
**Committing new DBs (above) was only half the bandwidth story.** The other half: bim-ootb's
`modeller/mesh.db` (120MB) + `modeller/*_geo.db` are LFS-tracked, and DOZENS of parallel worktrees
(peaked at 49 in bim-ootb, 20 in bim-compiler) each pull a fresh 100–250MB blob from GitHub the moment a
branch whose mesh/geo data isn't already in the local LFS cache gets checked out. **Real end users never
cost LFS bandwidth at all** — they hit the deployed static site (GH Pages / OCI), never `git clone` — so
100% of the quota is dev/agent-side worktree churn. A second, fully separate clone (`~/Projects/bim-ootb`,
its own independent LFS cache) doubled bandwidth on any overlapping blob and has been removed (2026-07-10,
confirmed clean + 100+ commits stale first). Rules going forward:
- **Before `git worktree add`, always run `git worktree list` first.** If a worktree already exists for
  the branch/commit you need, reuse it (`cd` in, `git fetch`/`pull` if needed) — do NOT create a second one
  at a different path. This applies to Agent-tool prompts too: any prompt that spawns a verification/build
  agent must instruct it to check for and reuse an existing worktree before creating a fresh one.
- **One local clone per repo, no exceptions** — never `git clone` a second copy of `bim-ootb` or
  `bim-compiler` alongside the primary checkout.
- **Prune on sight, not on a schedule.** When a worktree's branch is fully pushed (`git rev-list --count
  origin/<branch>..<branch>` = 0) AND clean (`git status --short` empty), remove it
  (`git worktree remove <path>`) — don't let dozens accumulate "just in case." A worktree with unpushed
  commits or uncommitted changes is NOT safe to prune — leave those alone, they're someone's in-progress work.
- **`.claude/worktrees/agent-*` are harness-managed** — never manually `git worktree remove` these; they're
  the Claude Code tool's own isolation mechanism, not dev-created clutter.
- **MANDATORY at session closeout, not "when you notice" (hardened 2026-07-21 — 61 worktrees found
  accumulated, 26 confirmed prunable in one pass, despite a prior verbal "everyone clean up" that only
  reached sessions live at that moment):** a spoken/one-off cleanup ask does not persist — a fresh session
  has no memory of it unless it's a standing rule read here. So every session that used `~/bim-ootb` runs
  this before ending, not only when asked: for each worktree, check `ahead` (`git rev-list --count
  origin/<branch>..<branch>`) and `dirty` (`git status --short`); if both are 0, it's prunable. **Before
  removing, check nobody's actively inside it** — scan `for p in /proc/[0-9]*; do readlink -f "$p/cwd";
  done | grep '^/tmp/wt-'` and skip any path that shows up live, even if git-clean (a concurrent session may
  be mid-command there — pulling the directory out from under them is disruptive even when no data is at
  risk). Prune everything else that qualifies; leave dirty/unpushed/actively-occupied ones alone and move on.
