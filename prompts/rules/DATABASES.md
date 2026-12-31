# ⚠ DO NOT REMOVE — databases, LFS, OCI: read before a change of any .db, a patch script or an upload
**These rules bind exactly as if they stood in `CLAUDE.md`.** Moved here word for word on 2026-12-31, so that a session loads them only for the work they are about. Where a dated fact is out of date, the line above it says so.

> **2026-12-31:** the LFS month named below (2026-11-01) is past; the hard stop has NOT been lifted, and stands until the owner lifts it.

## ⛔ NO-LFS HARD STOP (2026-10-07, user: "Hard stop. Let a workaround happen by necessity.")
GitHub LFS bandwidth 10/10 GB used; resets 2026-11-01. LFS is OFF: global + repo config skip all LFS
downloads (`smudge --skip`, `lfs.fetchexclude=*`), and `~/.config/git/no-lfs/guard.sh` (pre-commit +
pre-push in bim-compiler and bim-ootb) rejects any LFS pointer or `filter=lfs` rule. Pushes no longer
call `git lfs pre-push`. LFS files in a checkout are now small pointer stubs, not data. Do NOT undo
this or `--no-verify` past it; get DBs via OCI / migration SQL instead.


## DB CHANGES = MIGRATION SCRIPT + SELF-HEAL LOADER, ALWAYS (hardened 2026-07-11 — read this FIRST)
**This is the PERMANENT architecture, not a workaround for LFS bandwidth.** Every DB content change —
schema/rules DB or a shipped extracted/library DB — ships as a small SQL script (`migration/*.sql`, or
`<app>/patches/<dbfile>.sql` for the self-heal convention below) plus, where the target is a live-served
app, a runtime loader that applies it client-side on load. **We would do this even with unlimited LFS
bandwidth** — it's smaller, reviewable as text, and reaches a live user without a binary ever moving.
**NEVER cite "LFS block"/"LFS quota" as the reason a DB fix isn't live.** That framing is WRONG — it
implies binary-push is the normal path and LFS is what's stopping it. It is not: binary `.db` commits are
banned outright, unconditionally, regardless of LFS quota status (see `.gitignore` — most DB paths are
already excluded on purpose, keep it that way). The only real reasons a DB fix isn't live are: (a) the
patch script hasn't been written yet, or (b) the consuming app's self-heal loader hasn't been wired yet
(Modeller has one — `str_walker_outliner.js` `_applyPendingPatch()`; Viewer got its own port 2026-07-11 —
`viewer/scene.js` `A._applyPendingPatch()` + `buildings/patches/*.sql`, mirror this pattern for any new
target). Report status in those terms, not "blocked by LFS."
- **Schema/rules/pattern DBs** (small, structurally regenerable — `duplex_rules.db`, `terminal_rules.db`,
  `ERP.db` seed data): `migration/*.sql` (Sacred Files below — `DV_<prefix>_rules.sql` is this pattern for
  mined rules) or the mining scripts that generate them (`run_RosettaStones.sh`/`onboard_ifc.sh`/
  `project_rule_mesh_binding.py`) — regenerate on demand, don't version the binary.
- **Extracted/derived building DBs** (`deploy/buildings/*_extracted.db`/`*_library.db`, mesh/geo DBs — NOT
  reproducible from a short SQL script, only from re-running extraction on the source IFC): distribute the
  FULL rebuilt binary via **OCI** (`deploy/OCI_UPLOAD.md` §RULES), never git/LFS; ship an incremental FIX
  to an already-distributed one via the patch+self-heal-loader pattern above.
- **Deliverable = patch AND loader together, not the patch alone.** A committed-but-unapplied migration
  script is not "done" — the loader wiring is part of the same task, not a follow-up.
- **A `git push` can be slow OR hang regardless of DB policy — it is INTERMITTENT, not a fixed cost and
  not a hard quota block (corrected 2026-08-12, superseding the 2026-07-11 note below).**
  `GIT_TRACE=1 git lfs pre-push` shows the mechanism: git-lfs first tries a "pure SSH transfer" protocol
  GitHub doesn't support, fails after ~3-7s, retries once more, THEN falls back to `git-lfs-authenticate`
  over SSH for the real push. **Measured behavior is inconsistent**, same repo, same session, back to back
  (2026-08-12, `bim-ootb` batch of 49 branch pushes): branch 1 completed in ~18.5s, branch 2
  (`feat/erp-odoo-descriptor`) still hadn't returned after 90s. Do not assume a longer fixed timeout
  "fixes" it — it doesn't reliably. **Working approach for a batch of pushes:** try each with a ~90s
  timeout; on a timeout, do NOT retry that same branch in a loop — skip it and move to the next one (this
  is trying a *different* operation, not retry-looping a failing one). Come back to any skipped branches
  standalone later. Applies to `bim-ootb`/`bim-compiler` regardless of whether the diff touches LFS
  content, since the pre-push hook always runs. Not a reason to fall back to committing a DB binary — the
  DB rule above holds regardless of push speed. (Original 2026-07-11 note, `bim-ootb` `fix/dw-datum-port` @
  `4ff22c0`, 2+ min hang on a zero-LFS-diff push — consistent with this same intermittent mechanism.)
- **Worktree/checkout caution, same mechanical cause:** don't `git worktree add`/`checkout` a branch whose
  LFS blobs aren't already in the local cache (`.git/lfs/objects`) without expecting a possible hang; branches
  already checked out in an existing worktree are safe (blobs already local). Applies to spawned Agent-tool
  workers too — tell them the same caution, not "don't touch DB binaries" (that's unconditional anyway).


## OCI
- **OCI MIME Rule:** EVERY `oci os object put` MUST include `--content-type` — OCI does NOT infer it from the extension; omitting it → `X-Content-Type-Options: nosniff` block + silent script failure. Full MIME table: `deploy/OCI_UPLOAD.md §RULES`.
