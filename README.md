> **The main gate is [bim-ootb](https://github.com/red1oon/bim-ootb)** — the browser product (viewer, modeller, ERP, the Revit connector). **This repo is where it was born, and where it is specified, witnessed and documented.**

<div align="center">

# BIM Intent Compiler

**[Construction is manufacturing. A building IS its Bill of Materials.](https://red1oon.github.io/BIMCompiler/)**

[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)
[![Main gate: bim-ootb](https://img.shields.io/badge/Main_gate-bim--ootb-4fc3f7.svg)](https://github.com/red1oon/bim-ootb)
[![Java 17+](https://img.shields.io/badge/Java-17+-orange.svg)](https://openjdk.org/)
[![SQLite](https://img.shields.io/badge/Database-SQLite-003B57.svg)](https://www.sqlite.org/)
[![Tests](https://img.shields.io/badge/Tests-382_PASS_%2F_94_intentional_RED-brightgreen.svg)](#project-stats)
[![Docs](https://img.shields.io/badge/Docs-90_pages-8CA1AF.svg)](https://red1oon.github.io/BIMCompiler/)

### [▶ Open the app — bim-ootb (zero install)](https://red1oon.github.io/bim-ootb/) · [Read the docs](https://red1oon.github.io/BIMCompiler/) · [Film: a Revit file in the browser, to 4D and ERP (2 min)](https://youtu.be/F9U6qZWBWVE)

</div>

---

## What this repo is now

The project started here as a deterministic Java compiler: IFC in, Bill of Materials out, six mathematical gates to prove every output. In 2026 the browser framework in **bim-ootb** replaced it as the main line, and this repo settled into four jobs:

| Role | Where | State |
|:---|:---|:---|
| **Documentation site** — 90 pages with search | [`docs/`](docs/) → [red1oon.github.io/BIMCompiler](https://red1oon.github.io/BIMCompiler/) | active; published only through `scripts/safe_gh_deploy.sh` |
| **Specification base** — the living lane specs the product is built against (BIM, ERP parity, Modeller, 4D/5D, the Revit connector) | [`prompts/`](prompts/) | active |
| **Witness and oracle base** — a claim here is a script you can run: the parity runner against legacy iDempiere, the Revit file readers and writers, the proofs and POCs | [`scripts/`](scripts/), `build/` | active |
| **The original compiler** — extract, classify, compile, six gates; the reference implementation of the BOM algebra and the Rosetta Stone proofs | `DAGCompiler/`, `IFCtoBOM/`, `BIM_COBOL/`, `BIMEyes/`, `orm-core/` | kept as reference: the pipeline last changed 2026-10-17, the other modules earlier; **not on the browser path** |

Also here: append-only SQL [`migration/`](migration/) scripts and the product catalogue in `library/`. `deploy/dev/` holds reader copies that are refreshed **from bim-ootb** (the source since 2026-10-23) for the oracles and tests; it is not the product. Large building databases are not in git; they are distributed through object storage.

## The higher picture, in short

BIM data lives in many tools and every hand-off loses some of it. The role of this project is the **data layer across them**: a building held once, owned once, and proven equal to its source — **one parent per building** (the authoring file), **one owner per field**, our copy a **twin** judged by parity exactly as our ERP kernel is judged against legacy iDempiere. Revit creates; we maintain and interoperate. The easy-read version, with what the `.rvt` mapping adds over IFC alone, is in the [**bim-ootb README**](https://github.com/red1oon/bim-ootb#the-higher-picture--a-bim-data-first-value-model); the full design (fields, owners, validation ladder, Solibri / Navisworks / Synchro / Bentley as parents or consumers) is [`prompts/RVT_FIELDSET.md`](prompts/RVT_FIELDSET.md).

---

## BIM Intent Compiler — Deterministic Pipeline

The original compiler, kept as the reference implementation (it is not on the browser path; the pipeline last changed 2026-10-17):

```
IFC file → extract → classify.yaml → IFCtoBOM → BOM.db → compile → output.db → gates
           (once)    (human intent)    (once)     (recipe)   (repeat)  (elements)   (proof)
```

**Three speed secrets:**

1. **Geometry hashing** — 1M elements compress to 50K unique meshes. A hospital
   has 10,000 doors but only 15 unique door shapes.

2. **Spatial ordering** — walls and slabs stream first (`ORDER BY bbox volume DESC`).
   The building looks complete after 5% of elements are placed.

3. **No format conversion** — IFC is tessellated once at extraction. After that,
   streaming is binary unpack into GPU buffers — both in Blender and the browser.

| Metric | Value |
|:---|:---|
| Time to first geometry (browser) | **2-3s** |
| InstancedMesh draw call reduction | **85%** |
| Geometry deduplication | **95%** (1M to 50K meshes) |
| Data footprint per building | **0.1-173 MB** (single SQLite file) |
| Server required | **None** |

See [RTree.md](docs/internal/RTree.md) for architecture, [CHANGELOG.md](CHANGELOG.md) for release history.

### nD Analysis (4D-8D)

Template-driven engine generates schedules (4D), cost estimates (5D), carbon (6D),
lifecycle (7D), and safety plans (8D) from the same compiled database. 37 buildings +
1M sandbox costed at MYR 1.59B. See [4D5DAnalysis.md](docs/4D5DAnalysis.md).

---

## Parity with legacy iDempiere — where the ERP is proven

The ERP kernel itself (a deterministic fold over a signed operation log) lives in **bim-ootb**. What lives **here** is the evidence that it matches the real thing:

- **AD → five relations** — iDempiere's Application Dictionary (≈925 tables) reduces to *documents, lines, journal, containers, items* plus a small verb set, validated by diffing the kernel's projection against iDempiere's executed records (the GardenWorld dataset).
- **Parity runner** — `scripts/bridge/run_all.sh` submits the same scenarios to a live legacy iDempiere and to the kernel and compares documents, books, stock, cost and refusals; every difference is a numbered finding fixed on the kernel side. It needs a legacy iDempiere to compare against (a local one is enough).
- **Witnessed, not asserted** — op-group atomicity, period-close checkpointing and a single compare-and-set class for the one shared resource are proven by `§`-tagged POCs (`scripts/poc_showstopper.js`, `poc_volume.js`, `diff_oracle.js`).

Read the [technical abstract](https://red1oon.github.io/bim-ootb/erp/OpLogERP.md) · explore the [engine as data — Glassbowl](https://red1oon.github.io/bim-ootb/erp/glassbowl.html) · specs: [AD-in-Browser](https://red1oon.github.io/bim-ootb/erp/ERP.md). This is a proven kernel and architecture, not a finished ERP.

[Film: a purchase, legacy iDempiere beside our twin (6 min)](https://youtu.be/A3RM2Uk0QMU)

---

## Live & Online

| Link | What |
|:---|:---|
| [bim-ootb — the app](https://red1oon.github.io/bim-ootb/) · [source](https://github.com/red1oon/bim-ootb) | The main gate: viewer, modeller, ERP, zero install |
| [Documentation](https://red1oon.github.io/BIMCompiler/) | 90 pages, full-text search |
| [Glassbowl](https://red1oon.github.io/bim-ootb/erp/glassbowl.html) | The ERP engine rendered from its own data |
| [Op-Log ERP abstract](https://red1oon.github.io/bim-ootb/erp/OpLogERP.md) | The fold-over-a-signed-log engine, technical |
| [Film](https://youtu.be/F9U6qZWBWVE) | A Revit file in the browser, to 4D and ERP (2 min) |
| [ERP film](https://youtu.be/A3RM2Uk0QMU) | A purchase, legacy iDempiere beside our twin (6 min) |
| [Pair-programming walkthrough](https://youtu.be/bOcwiILBVUE) | How the Creator pairs with Claude |

## Quick Start

**Browser (BIM OOTB):**
```
Open the live link above. Drop any IFC/OBJ file. Done.
```

**Compiler (Java pipeline):**
```bash
# Prerequisites: Java 17+, Maven 3.8+, SQLite3
git clone https://github.com/red1oon/BIMCompiler.git && cd BIMCompiler

mvn compile -q                                        # Compile all modules
./scripts/run_RosettaStones.sh classify_sh.yaml       # Compile Sample House + verify gates
./scripts/run_tests.sh                                # Full test gate (382 PASS / 94 intentional RED / 1 SKIP — see script header)
```

**Running a copy yourself (clean clone):**
- Databases are never committed (they would bloat the repo). `./scripts/fetch_fixture_dbs.sh` downloads the sample building databases the viewer default (`buildings/Duplex_extracted.db`) and the Playwright fixtures expect into `deploy/buildings/`, from the same bucket the live site uses. git-lfs is **not** needed any more.
- The Java modules depend on each other: if `mvn compile` cannot resolve a sibling module on a fresh machine, run `mvn install -DskipTests -q` once first.
- The `scripts/diff_oracle.js` / `poc_fold_complete.js` parity witnesses need databases that only exist on the maintainer's machine (`build/erp/*.db`, a legacy iDempiere oracle) and are machine-local; `node scripts/dev_env_fetch.js` restores the ones published to `dev_env/manifest.json`.
- Visitor counter: the pages load a GoatCounter beacon **only on the project's own site** (`red1oon.github.io`). On localhost, a self-hosted copy or any other host, nothing is loaded and nothing is sent.

## Documentation

**https://red1oon.github.io/BIMCompiler/**

90 pages with full-text search, dark mode, and sidebar navigation. Live demos and the film are in [Live & Online](#live--online) above.

Where to start: the [User Guide](https://red1oon.github.io/BIMCompiler/USER_GUIDE/) for everyone; the [Fast Script Guide](https://red1oon.github.io/BIMCompiler/FastScriptGuide/) to drive the apps from the command line or with an AI; the [Migration User Guide](https://red1oon.github.io/BIMCompiler/MigrationGuide/) to move a company in from Odoo, Business Central or SAP Business One; the [Developer Guide](https://red1oon.github.io/BIMCompiler/DeveloperGuide/) to read or change the code.

## Project Structure

```
BIMCompiler/
├── docs/                  # the documentation site source (90 pages in the nav)
├── prompts/               # the living specs and lane documents (the specification base)
├── scripts/               # witnesses, oracles, POCs, tools: parity runner (bridge/), Revit file bridge (rvt_bridge/), film builders
├── build/                 # run outputs and the GardenWorld oracle (ad_full.db)
├── migration/             # SQL migration scripts (append-only)
├── library/               # SQLite databases (product catalog, BOMs)
├── deploy/dev/            # reader copies refreshed FROM bim-ootb, for oracles and tests (not the product)
├── DAGCompiler/           # the original compiler: 11-stage pipeline (G1-G6 gates)
├── IFCtoBOM/              # IFC extraction → BOM database
├── BIM_COBOL/             # 77 domain verbs, witness engine
├── BIMEyes/               # geometric comprehension: 28 shape proofs
├── BonsaiBIMDesigner/     # earlier GUI server + validation (TCP :9876)
├── BIMBackOffice/         # earlier ERP reporting + portfolio (HTTP :9877)
└── orm-core/              # base ORM, BIMLogger, shared utilities
```

## About

**Redhuan D. Oon** ([red1](mailto:red1org@gmail.com)) — Kuala Lumpur, Malaysia.
Led ADempiere (2006), paved the way for
[iDempiere](https://idempiere.org/) (2010), authored
*[Open Source ERP](https://www.amazon.com/Open-Source-ERP-Redhuan-Oon/dp/9673490228)*
(Pearson Malaysia, 2010). Two decades of ERP manufacturing BOM expertise applied to construction — and the iDempiere model now extracted back into the browser as an operation-log engine.

## Project Stats

| | |
|:---|:---|
| **BIM OOTB (Browser)** — lives in the bim-ootb repo | ~3,480 JS + HTML files, ~1.08M lines tracked (app code 1,034 JS files / 316,459 lines + 63 HTML pages / 38,665 lines, by `scripts/code_arch/size_stack.sh` on 2026-11-18; the rest is witnesses, third-party libraries, tests, sandbox, scripts), 53 Playwright spec files |
| **Java Compiler** | 1,207 files, 278K lines across 10 Maven modules |
| **Java Tests** | 201 test classes; gate baseline 382 PASS / 94 intentional RED / 1 SKIP |
| **SQL** | 365 migration scripts (append-only) |
| **Databases** | 35 per-building single DBs (0.1-173 MB each) |
| **Documentation** | 90 pages in the site menu, counted 2026-12-31 (the spec set is governed by SystemContract.md) |
| **Buildings** | 35 compiled (34 extracted + 1 generative) |
| **Scale** | 1,063,563 elements federated, 35 buildings, 6 disciplines |

*Re-measured 2026-11-15: the BIM OOTB, SQL and documentation rows. The other rows (Java, tests, databases, buildings, scale) predate that and have not been re-measured.*

---

<div align="center">

**Alpha v1.0** — May 2026

Code: MIT

Copyright (c) 2025-2026 Redhuan D. Oon. All rights reserved.

</div>
