# CLAUDE.md: parts retired on 2026-12-31, word for word (no longer rules)

## ⏸ PUSH PAUSE — LIFTED 2026-07-17
Stood 2026-07-11→2026-07-17 (local/localhost-only verification while a large merge burst got
batch-verified). **User directive 2026-07-17: "now push permission is ON, ie always push to live
until user decides to pause."** Push freely (normal fast-forward pushes / PRs — not force-push, not
skipping the localhost/§-witness verification habit this project still runs on) until the user says
to pause again. If they do, the same discipline as before applies: commit locally, verify on
localhost, no push/PR, and every Agent-tool dispatch must carry that instruction explicitly since a
fresh worker has no memory of it.


(Why retired: replaced by the owner's word of 2026-12-27, push once at the session's end: memory note `feedback_publish_and_push`.)

**No standing backlog file right now — `prompts/archive/FRONTEND_LANE_MASTER.md §NEW BACKLOG` (archived 2026-07-11, prompts-audit) DRAINED 2026-07-08 (every
top-level item `✅`; same retirement treatment as the earlier `§OUTSTANDING` band, RETIRED 2026-06-20 → archived
to `prompts/archive/FRONTEND_LANE_MASTER_OUTSTANDING_drained_2026-06-20.md`). Do NOT re-walk either band, and
do NOT re-derive "is it still stale" by re-reading that 523-line file — it's settled. Two small real items were
found buried in its already-✅ prose (not lost, just not worth their own file): (1) bim-ootb `runSave()`'s 57s
wall-clock never profiled to WHERE the time goes (message-clarity was fixed, the budget wasn't); (2) bim-ootb
`38-offline-pwa.spec.js`'s hardcoded `VIEWER_URL` path blocks CI-wiring 3 offline/PWA specs (fix named in
`GH_DEPLOY_ISSUES.md` Issue 4). Pick either up directly if ever prioritized — no rediscovery needed.**


(Why retired: that backlog was drained on 2026-07-08.)
