
---

## §J6-NEXT — separation of concern: version tags generated, shared files in `common/` (recorded 2026-12-31, owner: "can the codebase gain more separation of concern?" · "should this be in JASAD lane?")

Continues J6-L3 (`<app>/sw.js` generated, not committed). NOT STARTED; spec before code.

**Measured (bim-ootb, last 200 first-parent commits of main):** 260 diffs of `viewer.html` / `modeller.html` / `idempiere.html`, **156 only `?v=` codes**. 140 code commits: 47 stayed in one app (+ its tests/scripts), 44 touched two or more apps, 20 one app + shared, 29 shared only.
Files referring into another app (includes comment mentions, so an upper bound): modeller→viewer 14, viewer→erp 12, viewer→modeller 4, erp→viewer 2, modeller→erp 2, erp→modeller 1.

1. **Generate the `?v=` codes at deploy.** ⚠ `scripts/bump.js` also carries the ERP parity gate and the touch gate: both need a new home first (CI or deploy), never dropped.
2. **Move files two apps use into `common/`**, a few at a time.
3. **Then lane selection** (CI and the merge gate): a change inside one app folder runs that app's witnesses; anything shared runs all. CI/witness time items: `CODE_ARCHITECTURE_DESIGN.md` §CI-WASTE.
