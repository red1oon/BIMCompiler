# Kernel-ERP — iDempiere-faithful Browser ERP — User Guide
*[← Back to the **User Guide**](USER_GUIDE.md) · [Home](index.md)*


*The browser kernel renders the full iDempiere Application Dictionary from SQLite — no Java, no server,
no install. This guide walks from first load to POS sale to financial report.*

> **New here?** Start at the [BIM OOTB User Guide](USER_GUIDE.md) for the full picture.

![The landing page — "The Server Is Obsolete" — explains the concept before you open the app](figs/glassbowl_landing.png)

> **Where to read the full concept:** the landing page links to
> [Migrate & Compare (ERP)](MigrateComparisonPaper.md) — start with the six pillars (double-entry
> ledger · log-is-truth · event-sourcing · active dictionary · hash-trees · SQLite embeddable), then
> the Roadmap section for POS and warehouse-walk. The paper is the architectural rationale; this guide
> is the operating manual.

---

## Quick start — the front door opens the ERP

From the [front door](USER_GUIDE.md), the **ERP** icon opens the ERP forms (**idempiere.html**) directly. A login card
appears at once: no password, just pick a client, a user and a role.

[**→ Open the ERP (idempiere.html)**](https://red1oon.github.io/bim-ootb/erp/idempiere.html)

> **The bubbles page and its two concept views are archived (2026-12-01).** The earlier front door `erp.html`
> (a rotating constellation of bubbles, one per Application-Dictionary entity) and its two concept lenses,
> **Glass** (`glassbowl.html`) and **Gravity** (`glassbowl_gravity.html`), were early experiments. Nothing links to them
> any more. Their files stay in the repository unchanged, so they can still be opened by their own address.

---

## The lay of the land

Before the window-by-window detail, here is the map: what's where, and why. Every box below is a real
surface with its own section later in this guide — this is navigation only, not a feature tour.

```mermaid
flowchart TD
    A["front door<br/>(the ERP icon)"] --> B["Login<br/>(§1) — pick a role"]
    B --> C["Bottom Pill Bar<br/>(§3) — the one entry point for every tool"]
    C --> D["Windows / Tabs / Fields<br/>(§4, §5) — role-pruned menu → records → forms"]
    D --> E["the Process Button<br/>(§6) — the ▶ on any doc-bearing form"]
    E --> F["where documents live<br/>Sales Order · Purchase Order · Shipment · Invoice · Payment"]
    F --> G["where the books live<br/>Posting Preview · Trial Balance · Financial Reports (§8)"]
```

**How to read it, left to right:**

- **The front door** (§Quick start above): its ERP icon opens `idempiere.html`, the classic renderer described below.
- **Login (§1)** picks the *role* — GardenUser, Admin, WebService — and the menu you see next is pruned
  live by that role's real `AD_Window_Access`/`AD_Process_Access` grants, not a mock.
- **The Bottom Pill Bar (§3)** is the one control surface you return to for everything else: opening the
  menu (⌂), finding a record (🔍), the process/plugin/history tools, and Help. Everything past this
  point is reached FROM the pill bar, not around it.
- **Windows → Tabs → Fields (§4, §5)** is the drill-down: a role-pruned window list, a record list per
  window, a detail form per record, tabs/fields on that form driven by real `AD_Tab`/`AD_Field` rows
  (DisplayLogic, mandatory flags — nothing hand-styled).
- **The Process Button (§6)** is how a document *moves* — Complete, Void, Close, whatever the current
  `AD_Docfsm` state legally allows. This is the same button whether you're on a Sales Order, a Purchase
  Order, a Payment, or a GL Journal — one dispatch spine, not one-off per window.
- **Where documents live** is simply "which window": Sales Order, Purchase Order, Shipment (`M_InOut`),
  Invoice (`C_Invoice`), Payment (`C_Payment`) — each a normal AD window reached via ⌂, nothing special
  about its URL or location.
- **Where the books live** is the destination every document eventually posts to: open **Posting
  Preview** on any completed document to see its journal before/after it posts, or jump straight to
  **Trial Balance**/the **Financial Reports** (§8) to see the ledger as a whole. **"The standard
  flow"** section below walks this entire left-to-right path as one continuous story, with the demo data.

---

## Other views of the same log — the lens family

Every surface in this table reads the **same signed op-log** the windows write to; none keeps data of its own. A lens
changes how you *see* the log, not what it says. **Kanban, Chat and Pivot are concept lenses:** they read the demo data
and have no section of their own yet, so the table below is their documentation.

| Lens | What you see | Open | More |
|---|---|---|---|
| **Data Globe · Glass · Gravity** *(archived prototypes, not linked)* | The former bubbles front door and its two concept views | by address only: erp.html, glassbowl.html, glassbowl_gravity.html | *Quick start*, above |
| **Dashboard** | Any window's records grouped, as donuts, a list or a timeline | the Dashboard tab of a window | §2 |
| **Kanban** | Columns are document states; cards are real documents; dragging a card sends a status change, and only the moves that document's workflow allows are offered | [kanban_lens.html](https://red1oon.github.io/bim-ootb/erp/kanban_lens.html) | concept, demo data |
| **Chat** | The log as a mobile-first conversation; each bubble is one real operation, and absent data is labelled *absent* | [chat_lens.html](https://red1oon.github.io/bim-ootb/erp/chat_lens.html) | concept, demo data |
| **Pivot** | A read-only cross-tab; a cell opens its records; the result can be exported | [pivot_lens.html](https://red1oon.github.io/bim-ootb/erp/pivot_lens.html) | concept, demo data |
| **Till & Kitchen** (the uniCenta twin) | A cash-register screen, a kitchen screen and a branch admin page; head office imports the sales and closes the day | [till.html](https://red1oon.github.io/bim-ootb/erp/till.html) · [kitchen.html](https://red1oon.github.io/bim-ootb/erp/kitchen.html) · [branch_admin.html](https://red1oon.github.io/bim-ootb/erp/branch_admin.html) | **[Till & Kitchen User Guide](TillUserGuide.md)**, §7 |
| **Teams overlay** | Who did what, a chat that is the log, dashboard graphs | the overlay toggle | [Teams Overlay guide](TeamsOverlayGuide.md) |
| **Tenancy · Occupancy · Tickets** | Leases, bookable rooms and service requests on the building's own geometry | the Tenancy section below | [HR · BIM · Asset guide](HRBIMAssetGuide.md) |
| **Warehouse Walk** | The warehouse as a 3D model, picked bin by bin | the Warehouse pill | §10 |
| **Excel report** | Your workbook is the report | the Excel Report process | §8, [NinjaExcel manual](NinjaExcelReport_UserManual.md) |
| **Command line** | The same actions as one-line commands, for you or an AI | a terminal | [Fast Script Guide](FastScriptGuide.md) |

---

## Initial Tenant Setup — born a new client *(LIVE)*

This is iDempiere's **Initial Client Setup**, on our engine. Open **genesis.html**, give the new
tenant a name, a currency, and an admin user — three inputs — then press **⚡ Birth tenant**.

![Initial Tenant Setup — three inputs birth a complete tenant: 6 signed op-groups, the 311-account default chart, and a test sales invoice that posts to the cent (DR 12110 / CR 41000 / CR 21610). The "Install as resident tenant" button makes it real.](figs/genesis_born.png)

What you get, instantly:

- **A complete, postable tenant** expressed as a *signed op-log* (git-for-a-tenant) — 6 op-groups
  (identity, calendar, the full **311-account** default chart, acctschema + default-account wiring,
  doctypes, base masters). No migration import.
- **Proof before it's permanent** — a test sales invoice is posted through the *same* shipped
  `doc_poster` + `post_resolver` verbs the live Posting-Preview uses, and the journal matches the
  iDempiere oracle **to the cent** (DR 12110 Receivable / CR 41000 Revenue / CR 21610 Tax-due, balanced).
- The whole birth is **replayable, branchable, reversible** — and ECDSA-signed.

Press **⬇ Install as resident tenant** to make it real: the tenant is re-banded into a free client
slot, merged into the live dictionary (sharing the System AD), its admin role granted the standard
windows, and persisted. You're dropped at the login switcher — the new tenant is now listed and
**you log in to it and work** (its windows, its data). It survives a reload.

![The login switcher after install — the born tenant "AcmeCo" (1 user · client 17) is now a resident client right beside GardenWorld and the demos, with zero cross-leak](figs/genesis_resident_switcher.png)

---

## 1. Login

The login card lists all AD roles in the seed. Pick one and tap it:

| Role | Use |
|---|---|
| **GardenUser** | The default demo persona — access to Sales, Purchasing, Inventory, POS |
| **Admin** (GardenAdmin) | Full menu (294 / 332 windows); sees all process / form leaves |
| **WebService** | 0 windows — confirms the access-gate works (empty menu is correct) |

The menu is pruned immediately by real `AD_Window_Access` / `AD_Process_Access` grants from the seed —
if a window is absent for your role, that is correct, not a bug.

---

## 2. Bring your data in — the DIY box (Help → *Run it yourself*)

> **Moving your company in?** The step-by-step guide for every source (Odoo · Business Central · SAP Business One) is the
> **[Migration User Guide](MigrationGuide.md)**. This section is the overview.

Migration is **delegate-to-install**: the browser never connects to your database. The **Help pill**
opens one **About / Run it yourself (DIY)** box. On the DIY tab you **pick your source ERP → download
its self-contained agent zip → run the commands its README gives you, in your own terminal → load the
one file it writes back here**. Your credentials never leave your machine; every value is a recorded
row (nothing is faked). The README is the single "what to run" — you copy-paste from it, not from the UI.

| Source | Agent (extract YOUR data) | Resident demo tenant (login front door) |
|---|---|---|
| **Odoo** | `odoo_agent.zip` → `cd odoo_agent && npm install && node agent.js` → writes `odoo_chain.json` (the browser re-folds + verifies it) | **Client 12** — the full migrated Odoo catalog (**38 partners · 35 products · 27 sale orders**, `12-odoo.db`), books diffed to the cent |
| **iDempiere** | `idempiere_agent.zip` → `cd idempiere_agent && npm install && node migrate_agent.js --masters` → writes `ad_masters.db` | **Client 13** — real PG-agent extraction, PKs re-banded |
| **SAP Business One** | **alpha**: `sap_agent.zip` → `cd sap_agent && node agent.js --url https://<server>:50000 --company <db> --user <user>` → writes `sap_export.json` (read only; [guide](MigrationGuide.md#sap-business-one-alpha)) | **Client 14 "SAP Flights"** — PoC: the documented **SFLIGHT** flight-booking reference model (carriers → Business Partners, connections → Products) |
| **Oracle** | on the roadmap | **Client 15 "Oracle Scott"** — PoC: the canonical **EMP/DEPT (SCOTT)** schema (departments → BP Groups, employees → Business Partners) |
| **MS Dynamics 365 Business Central** | **alpha**: no agent — Business Central's own Excel export (a configuration package) → **Migrate from Business Central (alpha)** ([guide](MigrationGuide.md#business-central-alpha)) | **Client 16 "Dynamics Cronus"** — PoC: the Business Central **CRONUS** demo company (items → Products, customers → Business Partners) |

**Point an agent at your own server with environment variables** (defaults shown — every value is real):

- **Odoo** — `ODOO_HOST=localhost ODOO_PORT=8069 ODOO_DB=odoodemo ODOO_LOGIN=admin ODOO_PASSWORD=admin ODOO_SO=S00023 node agent.js`
- **iDempiere** — `ERP_PG_CONTAINER=postgres ERP_PG_DB=idempiere ERP_PG_USER=adempiere ERP_PG_SCHEMA=adempiere node migrate_agent.js --masters` (also `--list-clients` to enumerate tenants, `ERP_OUT=…` for the output path)

The three PoC tenants carry each vendor's *documented public demo model* — reference data labeled as
such, proving the master-table mapping; a delegate agent (like Odoo's) is the production path for real
extractions. The **DIY box also self-hosts the whole app**: one install script downloads BIM OOTB and
serves the landing on `localhost:8080` — BIM and ERP, your domain, your branding.

**What a resident tenant leaves behind:** it is merged into the seed in browser IndexedDB — it survives
a plain reload, re-install is a guarded no-op, and the install appears as a dot on the **W**
world-history timeline.

![Once the data is in, every window folds into the Dashboard lens — here Orders, broken into donuts across every dimension (location, currency, payment rule, document type, date promised…). Long-press any slice to drill into the records behind it. A migrated Odoo tenant's catalog and its sale orders read exactly this way.](figs/dashboard_order.png)

**Reading the Dashboard.** The **Dashboard** pill (on the ⋯ rail) opens the current window's records as one
surface with five tabs — **Graph · Cards · Pivot · List · Timeline** — all folding the *same* live records:

- **Graph** is a grid of donuts, one per dimension (status, partner, location, date…) — the % sits on the arc,
  the centre shows the total. **Long-press to drill** to the records behind any segment: one record opens its
  form, several narrow the window grid with a *Show all* to step back. A plain tap/hover only previews;
  **double-tap** a donut to flip it to a plain table. The same long-press drills from any tab — a **List** row,
  a **Timeline** or **Cards** tile, or a **Pivot** cell.
- The **Explore** panel on the right lists every dimension as a chip. The chips already drawn on the left are
  **highlighted** — tap a lit one to remove its chart, tap any other to add one. *Top 3* and *Anything unusual?*
  answer in a sentence.
- **Pivot** cross-tabs any two dimensions by a measure (count / amount / qty); foreign-key columns read their
  real names (e.g. *Manufacturing Order*, *Business Partner*) and a cell lists its records.
- **List** is the grid distilled; **Timeline** scrubs the records along their dates (a date-less window such as
  Business Partner falls back to *Created / Updated*).
- **Export** (top-right, plus the ⤓ on each donut) writes the real folds out as **CSV**, or a donut as
  **SVG / PNG** — nothing invented, just the numbers on screen.

A window with few, uniform records — say three demo Projects all of one type — honestly shows near-single
donuts: there is simply no spread to chart. The same window on a real tenant fans into full segments.

**Forecast — reading the future.** The **Forecast** toggle at the top-right of the Dashboard projects a
*run-rate* future onto the two time-axis tabs and leaves the others untouched (a donut or a kanban has no
future tense). On **Graph** a cumulative **S-curve** card shows the running total to date — a real fold;
switch Forecast on and a dashed-blue tail extends it past a *now* marker, the average of the recent
run-rate, drawn dashed so it is never mistaken for an actual. **Timeline** gains the same — dashed
projected columns past a *now* divider that the slider scrubs into. On a **Project** window the S-curve
reads as a **variance** curve instead: the planned baseline (the contract) against the committed outturn,
with the Δ (e.g. the Hospital plan, planned 64.7M → committed 87.4M, +35%). Every dashed point is a
*labelled extrapolation* of the real folds — nothing invented; the committed baseline is extracted, not
modelled. (The interactive schedule what-if — dragging a phase to slip and folding the ripple on a
reversible blue branch — lives on the 4D Time Machine, not the Dashboard.)

![Forecast on the Timeline — dashed "forecast" columns sit past the **NOW** divider, and the slider scrubs into them (here landing on a projected order, ≈180, labelled *projection*). The solid cards on the left are real records; the dashed ones are a run-rate extrapolation, never mistaken for an actual.](figs/dashboard_forecast_timeline.png)

Two more reads sit on the same tabs. On **Pivot**, each cell is shaded by its size — *darker = higher* — so
the busy spots stand out without reading every number. On **Graph**, a **Web** button folds the pies you have
on the board into one radar: each pie becomes a spoke, reaching out by how *lopsided* it is (its biggest
slice's share). A spiky web flags a cut dominated by one value; a round web means it is evenly spread — a fast
way to see which cut is worth a look, then tap **Pies** to flip back and drill. Because it reads the live
pies, adding or removing a cut with the Explore chips reshapes the web.

![The concentration Web — the six pies on the board folded into one radar. Each spoke is a cut (Document Status, Business Partner, Partner / Invoice Location, Invoice Rule…) reaching out by its biggest slice's share: Document Status at 70% is the most lopsided, the two Locations at 42% the most even. The Explore chips on the right pick which pies — and therefore which spokes — appear.](figs/dashboard_web.png)

**Choosing a tenant at login — the front door:** the login card opens on a **five-tenant front door**.
Even on a cold seed it lists **GardenWorld plus five migrated demo tenants** (Odoo · iDempiere · SAP ·
Oracle · Dynamics), each tagged *demo · ready* or *demo · PoC* (the login step unions the resident
tenants with the demo manifest). Picking a demo tenant **lazy-installs its shard on the spot** — no
dialog, no `?shard=`, no server. Once installed it survives a reload and joins the
resident list (System, GardenWorld, and every installed tenant). Each tenant is entered through its
**own Admin user** (e.g. *SAP Flights Admin*); the System user belongs to the System(0) client only.
(In-tenant test links that skip the picker enter via `?client=garden`.)

---

## Working at the same time — many tabs, many people  *(LIVE)*

Most ERPs put a database server between you and everyone else, so every save waits on the network and
the server referees who wins. This one has **no server in the middle**. Each browser holds its own
**signed op-log** — a tamper-evident chain of every change — and works at local speed whether you are
online, on a plane, or on hospital Wi‑Fi. Your work is yours, on your device, immediately.

That design invites the honest question: *if two of us — or two of my own windows — edit the same order
at once, whose change wins, and does anyone's work quietly disappear?* Here is the answer, and you can
see it for yourself.

### Your work is never silently lost

**Open the same record in two windows and edit both.** Put an order's header in one tab and its lines in
another, or just keep two copies open. Save in either — **both edits are kept.** Every save *appends* to
the log; nothing is overwritten, so one window can never erase what another just saved. If two people
change the *same field*, the later change shows as the current value — but the earlier one is still
recorded in the history, not gone. Nothing vanishes behind a reassuring *"saved (signed)."*

> **Try it.** Open the same order in two browser tabs. In tab 1 change the *Description*; in tab 2 change
> the *Grand Total*. Save both, then reload. **Both changes are there.** This is checked on every
> release — most recently with **ten windows editing at once: 10 of 10 edits survived, the signed chain
> intact.**

### Bringing several people together — Sync

Everyone starts out working **independently and offline-first** — full local speed, no spinner, no
dropped work when the connection does. When you want your separate copies to become *one shared set of
books*, point each person at a shared **relay** and press **Sync** (the `⟳` pill on the bar, or open the
app with `?relay=<url>`).

Sync folds every device's log into **one identical signed history on all of them** — the order of events
is decided by the chain itself, not by who happened to save last. Proven with **ten devices editing the
same order and all ten converging to a single signed history, zero edits lost.**

| You want to… | Do this | You get |
|---|---|---|
| Use several windows yourself | Nothing — it is on by default | Every edit kept, always |
| Work with no connection | Just keep working | Local-speed edits; Sync later when you reconnect |
| Share one set of books across people | Point each at a relay → **⟳ Sync** | Every device folds to one identical signed history |

**Setting up the relay.** The relay is a deliberately *dumb* post office: it only receives, orders, and
hands back logs — it holds no business logic and makes no accounting decisions. Run it once, give each
person its URL, and everyone keeps logging in as their own real user. The relay carries only the *log*;
the accounting still folds from that log on each device, identical to single-user.

> **Where the attribution trail stands — read this before you rely on it for approvals.** Every device
> now signs its own edits with its own device key, and that signature survives a cross-device sync intact
> — proven with two real devices, real edits, real sync: each edit is independently verifiable back to
> the device that actually made it, and a forged attribution is rejected, not silently accepted. Two
> honest limits remain, both about *reach*, not the signing mechanism itself:
> 1. **Checking a signature today means comparing it against a roster of device public keys you assemble
>    yourself** — there is no built-in "share my device with the team" step yet, so this is a capability
>    proven to work, not yet a one-click feature in the app.
> 2. This has been proven on **field edits** (change a value → save → sync). *Document actions* —
>    *Complete / Void / Close* and similar workflow steps — use the identical signing mechanism, so we
>    expect it to carry the same guarantee, but that specific case has not yet been separately confirmed
>    live (blocked by an unrelated rendering issue on the Complete button in this build, not by the
>    signing mechanism).
> Everything on a **single device** is, and always was, unaffected by either limit. We would rather tell
> you where the edge of what's proven sits than have you find it during an audit.

> **For auditors & compliance officers.** How this serverless, hash-chained model maps to **SOX §404 /
> PCAOB, COSO (2013), and ISO/IEC 27001:2022** control objectives — what is *strengthened*, what
> *relocates*, and the *open* items disclosed above (including the two limits just above) — is set out
> in a companion control-objective map: [**Times Have Changed — And So Must ISO for ERP**](AssuranceControlMap.html)
> (a control-mapping position paper, not a certification).

---

## Spatial BIM → ERP — Find a selection → Project Order  *(LIVE)*

![The live 4D/5D twin — the Time Machine plays the build (here Day 88 of the program, RM501K committed) in the real model while the dashboard tracks phase progress, site resources, and the cost S-curve; the left readout folds Budget-vs-Actual variance (RM44.7M → +35%) straight off the same project. One signed op-log unifies what is normally four tools — schedule, cost, 4D, and 5D — with no drift.](figs/whatif_live_twin.png)

The BIM viewer can fold a priced building selection straight into a real iDempiere **`C_Project`**
tree — phases, tasks, and priced lines — that this ERP then reads in its standard Project windows. The
whole building, or any slice you select, becomes work to be done.

**How.** In the viewer's **Find** panel select a scope (whole building, a storey, a discipline, or a
type). The selected bar shows its indicative 5D cost in the active rate pack. Tap **`› ERP`** to push
it. The fold (`proj_fold.js`):

![The viewer's Find panel — the MEP discipline selected on a real model (RM169,209 indicative 5D, lit up in 3D). The selection bar at the bottom carries the actions: **› ERP** pushes the selection as a Project Order, and **▶** navigates. (Schedule authoring and What-if now live on the Time Machine — see below.)](figs/find_panel_erp.png)

| What you selected | becomes |
|---|---|
| whole building | a `C_Project` (header, span, planned amount) |
| storey / discipline | a `C_ProjectPhase` (name + `SeqNo` + dates from the 4D rules) |
| type | a `C_ProjectLine` (qty × rate, find-or-creating its `M_Product`) |
| category | the `M_Product_Category` grouping those lines |

Phases, sequence, and dates come from `sequence_rules.json` (the same 4D rules the Time Machine plays);
price from the active 5D rate pack; quantity from the model's QTO. **Nothing is invented** — amounts
fold via BigDecimal. A Purchase Order is generated **only** if the phase carries a supplier; otherwise
it stays a plan-only project (the non-invent gate). The push is **idempotent** (a second push adds zero
rows) and persists to the same browser origin as this ERP, so the folded project appears in the standard
**`C_Project` / `C_Order`** windows on the next boot — round-trip complete.

![The pushed selection landed: iDempiere's standard Project window → **Task Line** tab, every trade folded as a real `C_ProjectLine` — Concrete Gang, Steel Erector, Electrician, Plumber, HVAC Tech, Mason, Carpenter — each with its description, quantity, and product. What you picked in 3D is now work in the ERP, in native windows, round-trip complete.](figs/erp_project_lines.png)

**Verified on the Duplex:** 6 phases · 9 tasks · 16 lines, `PlannedAmt` folding to the 5D golden **to
the cent**, every phase `SeqNo` tracing to `sequence_rules.json`. See the **[BIM → Project blueprint](BIMtoProject.md)**.

> A sibling **`› VO`** button (in the model-diff panel) folds a model revision into a signed `C_Order`
> variation amendment against the same project.

### Authoring, editing, and importing the 4D/5D schedule

The Time Machine's own topic — the generated schedule, the box-cube LOD toggle for large
buildings, What-if slips, direct Gantt editing (drag / resize / link / marquee-group-move /
**⏪ Pull Back**), and Primavera P6 / MS Project import — is now
documented on its own page:

**→ [Time Machine — the 4D construction timeline](TimeMachine.md)**

---

<a id="hr-tenancy"></a>
## Tenancy — lease the actual geometry  *(ALPHA — HR_BIM_Asset demonstrator)*

> **⚠ DEMONSTRATOR, NOT OFFICIAL.** Tenancy lives in the **HR_BIM_Asset** module (the building's *operate*
> phase). Every screen and generated output carries the **`CONTOH — TIDAK RASMI` / `SAMPLE — NOT OFFICIAL`**
> watermark. Demo values only; no statutory/contract figure is asserted.
>
> This page is the **money + contract** side (lease → rent run → AR). The **spatial** side — the FM/Operate
> lenses (Occupancy · Presence · Unit class · Assets) and the dashboard, on the building — is in the
> **[HR / Tenancy / Operate Module guide](HRBIMAssetGuide.md)**.

> **Collaborate on any ERP window — the Teams overlay.** Toggle it on and each document row grows **who-dots**
> (who touched it, a `+N` for a crowd), a **Teams Outliner** pane opens (Tree / Chat / Dashboard), and the
> involvement · flow · gate · post-it-aging graphs fold from the same signed log — every value read, never typed.
> → **[Teams Overlay guide (with screenshots)](TeamsOverlayGuide.md).**

Most property tools treat a unit as a database row. Here a unit **is** a room in the model — so a lease binds
to **real geometry**, and the ERP's money cycle runs against it. One lease threads **three apps over one signed
op-log**:

| App | Contributes | On the kernel |
|---|---|---|
| **Viewer** (BIM) | the **WHERE** — the unit lit on the model; the **Tenancy lens** colors units occupied / vacant / expiring (see the [Viewer guide → Find lenses](BIMUserGuide.md#find-lenses-tenancy)) | `unit_guid` → a real `IfcSpace` room |
| **ERP** (this app) | the **DEAL + MONEY** — the lease as an agreement, and the **rent run → AR** | `C_BPartner` (tenant) · `C_Invoice (ARI)` → `C_Payment (ARR)` → allocation → GL |
| **HR** | the **PEOPLE + ACCESS** — tenant party, signed check-in / access to the leased zone | `C_BPartner` · signed `kernel_op` |

**Rent run = the payroll engine inverted.** HR_BIM_Asset has **one** generic periodic RUN —
`(period × parties × element-rules) → signed lines → GL post` — and tenancy is just **profile #2**: a `RENTRUN`
emits one rent invoice per *active* lease (cash **IN**, AR), where payroll emits payslips (cash **OUT**). Same
deterministic, glass-box, tamper-evident engine; same balanced journal. The GL **dotted line** lights up only
when this ERP is present — standalone, HR_BIM_Asset runs the full cycle on its own seed.

**Non-invent binding.** A demo lease references a **real** `IfcSpace` guid extracted from the building (e.g. an
`≈ Level 1` room on the office demo). The join hits → the unit lights up; a non-matching guid is **honestly shown
un-linked** — never a fabricated binding.

**Witnessed (alpha, node):** the rent run filters to in-term leases and posts a **balanced AR journal**
(`§HBA P-tenancy-term`, `P-tenancy-gl`); **one** engine serves payroll · tenancy · strata · maintenance
(`P-one-engine`). Spec: **`prompts/RESUME_HR_BIM_ASSET.md`** (§PILLAR-4, §CROSS-APP, §BINDING).

> **Siblings on the same engine:** *strata* (charge owners — profile #4) and *asset maintenance* (profile #3,
> a derived 4D PM timeline off `next_due`/`pm_cycle`) — the building's **7D operate cockpit**.

### Occupancy & Availability — the room as a bookable Resource  *(ALPHA — HR_BIM_Asset demonstrator)*

Rent answers *how much*; **occupancy answers *who* and *when-free*.** Here a room is modelled exactly as
iDempiere does a bookable thing: a **`S_Resource`** (which **IS-A `M_Product`**), and a lease/booking is a
**`S_ResourceAssignment`** over `AssignDateFrom→AssignDateTo`. The live availability is a **replay** of a signed
op-log — `ASSIGN` / `RELEASE` (early move-out) / `UNAVAIL` (the `S_ResourceUnAvailable` blackout) — so each
room resolves to **occupied · expiring · vacant · unavailable** at any period. **Non-invent:** a room only
enters the graph through a real `IfcSpace` guid (a phantom room is REFUSED), and **vacancy is the *absence* of
an assignment** — never a fabricated tenant. The demo populates **HHS Office across its 14 real rooms**.

### Requests / Tickets — service on the same geometry  *(ALPHA)*

A maintenance job or tenant issue is an **`R_Request`** whose **status is a signed FSM**
(`OPEN→ASSIGN→START→RESOLVE→CLOSE`, with `REOPEN`; an illegal jump is REFUSED) and whose target is the **same
room/asset guid**. That shared guid is the join: `byResource` lists every ticket on a unit, `aging` and
`myWork` give the SLA and deskless-queue views, and a request **drives availability** — a `maintenance` ticket
emits the `UNAVAIL` blackout, a `move-out` a `RELEASE`, a `move-in` an `ASSIGN` — closing the loop between the
help-desk and the occupancy graph.

### The occupancy dashboard — the pivot, rendered free

`S_Resource`/`S_ResourceAssignment` pivots into an interesting display **for free**: the same replayed data
becomes a **per-storey utilization** bar, a **room-availability-over-time** stacked bar, and an **open-ticket
aging** doughnut (+ KPIs: rooms · avg utilization · open tickets). Every series is **read** from the logs (no
invented numbers), rendered by the charting library already bundled in the viewer. Demo pane:
`hr_bim_asset/demo/occupancy_dashboard.html`.

*(Alpha.)* See also the [Viewer guide → Find lenses](BIMUserGuide.md#find-lenses-tenancy) for the
on-model Occupancy lens.

---

## 3. The Bottom Pill Bar (cheat sheet)

The pill is the single entry point for every tool. Left-to-right:

| Icon | Pill ID | What it opens |
|---|---|---|
| ⌂ | `home` | Top-level AD menu (window list, role-pruned) |
| ⊙ | `toggle` / `settings` | Settings panel (language, theme) |
| 🔍 | `search` (red circle) | Record find / filter across the current window |
| 🔴 (ring) | `redpill` | "Just the pill" ⟷ classic iDempiere look — master toggle (key `,`) |
| 🔌 | `plugin` | Plugin Engine — Install (PackIn) / Create (PackOut) your own models (§9) |
| **W** | `history` | World history overlay — scrub the op-log timeline (‹ dots ›) |
| ❔ | `showme` | **Help** — opens the shared **About / Run it yourself (DIY)** box (§2): the project at a glance + self-host + bring-your-data-in agents |
| ⋯ | `more` | About · Tour · Read/Compare paper · help badges |

**Tip:** long-press the **W** pill to open the Z+bomb drawer (undo / fold-back to a past state).
Long-press a history **dot** inside the W overlay to fork a **Blue Future** speculative branch — the
built-in pre-release test harness (§15).

---

## 4. Navigating Windows

1. Tap **⌂** — the menu tree opens (role-pruned).
2. Browse by category (Sales, Purchasing, Inventory, …) or use the search leaf.
3. Tap a window — the record list loads from the seed db.
4. Tap a record row — the detail form opens with all AD tabs.
5. Breadcrumb at the top shows `Window › Record`. Tap any crumb to go back.

**Keyboard shortcuts** (desktop):

| Key | Action |
|---|---|
| `←` / `→` | Step back / forward in the history bar |
| `?` | Toggle help badges (ShowMe mode) |

---

## 5. Forms, Tabs, and Fields

- **DisplayLogic** is live: fields hide/show based on real `AD_Field.DisplayLogic` expressions (27 of
  60 Sales-Order fields hidden by the evaluator — `ad_evaluator.js`).
- **DocAction bar**: when a document is open the action chips at the top are the *legal* next actions
  for its current DocStatus, derived from `ad_docfsm.js`. Completed orders show Close / Void — never
  ReActivate unless the DocType allows it.
- **Editable fields**: tap a field to edit. Changes are staged in a CRUD overlay. Hit **Save** to
  commit as a signed sidecar op.

### Help on every field, and a question box *(LIVE)*

- **Hover a field** to see its own description, the same text legacy iDempiere shows (the field's
  Description in the dictionary). A field with no description shows no tooltip, as legacy does.
- **Click into a field** and the **Tool Tip** panel on the right shows its name, its description and its
  longer help. With nothing focused it says *Place your cursor into a field on the screen*. Click the panel's
  title to fold it.
- **How To**, under the Tool Tip, explains the window you have open. Every window of the trade cycle and the
  books has one (see [The Help panel](#the-help-panel-what-to-have-in-place-and-a-check-before-you-complete) below).
  A window name in it opens that window.
  Running real iDempiere? The same How To text is available there as an add-on: [iDempiere add-on for the How To panel](https://github.com/red1oon/bim-ootb/tree/main/erp/legacy).
- **Ask a question** in the box at the top of How To, in plain words, then press Enter, for example
  *How do I close a Sales Order?* The answer card names the window (click it to open), the document action,
  the statuses it is allowed from, the command line that does it where one is offered, and the guide
  section. Every part is read from the dictionary; there is no AI inside.
- **In your language:** choose it in the header (or at login). Field help comes from the published iDempiere
  language packs: French, German, Chinese and Japanese today. A field the pack does not cover stays in
  English, as in legacy. Questions can be asked in that language too, e.g. *如何关闭销售订单？*. The How To
  steps are in Chinese as well; they were translated by the build, not by a native speaker, and say so. The
  pack's own words are shown unchanged, even where they read oddly (the Chinese pack calls Void 空白).
- **At the command line**, the same question works: `ask "How do I close a Sales Order?"` at the `red1`
  prompt, or the door line `erp.ask question="…"`. The language is your saved preference when you are
  logged in, else your terminal's `LANG`, else the system's; `lang=zh_CN` chooses one. It only reads.

> *Proven by* **W-FIELD-HELP** (every displayed field's text equals the real legacy `AD_Field_v`, 15,849 of
> 15,849), **W-HELP-SHOWCASE** (packs extracted from the published packs, the question sets in English and
> Chinese, the links) and **W-ERP-ASK** (the same answers at the command line, and the language order).

### The Help panel: what to have in place, and a check before you complete

**What a newcomer needs.** Before pressing an action, you need to know two things: what must already be in
place, and what the action will do. The Help panel tells you both, for every window. With the **Friendly**
plugin switched on, it also checks the document in front of you and shows what would stop it.

**Opening it.** Press **?** on the right-hand strip. The panel opens on the right. Its top line links to this
guide (the section for the window you are on), the guided **Tour**, and **About / Run it yourself**.

**What every window shows (for everyone).** The window's own description comes first, exactly as in
iDempiere. Below it:

- **Before you start**: the records that must exist first, each a link to the window where you make it
  (for a Sales Order: document type, customer and address, warehouse, price list, sales rep, payment term).
- **Do it**: the tabs in the order you fill them, then the action that finishes the job.
- **What Complete does**: what Complete makes and changes, by kind of document. For example, a POS Order
  also creates the shipment and the invoice; a Standard Order reserves the stock.

The reasons that can stop Complete are not listed here: a fixed list of everything that could go wrong hides the
one thing that is wrong. With the Friendly plugin on, **Check** (below) lists the ones that apply to your document.

This text is read from iDempiere's own rules, and each line traces to the code it comes from. iDempiere users
get the same text in their own system through a small help script, the [iDempiere add-on for the How To panel](https://github.com/red1oon/bim-ootb/tree/main/erp/legacy) (what it changes, and how to install it).

**Check before you complete (Friendly plugin).** Press the light-bulb **Check** in the panel. It runs the same
Complete on your document as a trial, and nothing is saved. It then lists everything that would stop it, not
only the first thing:

> **Before you complete: 2 to fix**
> 1. Period Closed
> 2. Business Partner is on Credit Hold - Open Balance=269.23, Credit Limit=10000 · **Open**

The field each problem is about turns red (here *Date Ordered* and *Business Partner*), and **Open** takes you
to the record that fixes it. iDempiere tells you these one at a time, only after you press Complete.

**▶ Fix.** When one field value would clear a problem, the panel offers it, for example
*▶ Fix 1: Date Ordered → today*. Pressing it fills that field as if you had typed it, and the panel checks
again. Some rules:

- A fix is offered only after the check has tried it and seen the problem go away.
- It changes only a field of the document you are on. It never completes, posts or runs a process.
- Nothing is saved: **Save** keeps it, **Undo Changes** puts the old value back.

**Checking while you work.** With the Friendly plugin on, a saved document is checked by itself when you open
it and after each save. The number of problems shows on **?** (and on **⋯** while the strip is folded).
For a problem on a line, **Show line N** jumps to it, and **Show lines with issues** shows only those lines
(**Show all lines** brings the rest back). The switch *Checking while you work* in the panel turns it off.

**What is covered.** All 15 kinds of document in the core windows are checked, including Requisition, Payments into
Batch, Ship/Receipt Confirm and Bank/Cash Transfer. If the form has unsaved changes, **Check** asks you to save
first.

> *Proven by* **W-HELP-PEEK**. After every check the data is byte-for-byte the same, and the check always agrees
> with what Complete then does. It also checks that every problem is listed in iDempiere's order, that the fields
> are marked on screen, and that **Open** lands on the right record. Each fix is tried before it is offered, and
> saving it lets Complete pass. All 9 fixes were tried on a document that really stops there (a date in a closed
> period on six kinds of document, a date older than the allowed back-dating on a movement, a wrong control
> amount on a journal and on a journal batch). Without the plugin there is no check at all.
> *The same idea elsewhere:* Microsoft Business Central checks journals and documents while you work and
> offers recommended fixes. SAP's purchase order has a **Check** button. Here the check runs the very same
> Complete, so the two cannot disagree.

#### Developer note: how the help is organised in its own files

Help content never goes into `ad_seed.db` and never into legacy iDempiere: it lives in the ERP twin as
separate files, one per language, fetched only when that language is chosen. Each concern has one file.

| File (bim-ootb) | What it holds or does |
|---|---|
| `erp/field_help.js` | The ONE tooltip setter and the Tool Tip panel (a port of legacy `WEditor` / `HelpController`). Every field-render path calls it. |
| `erp/help_search.js` | The question box: a question becomes an answer card. `indexFrom()` builds the index from the dictionary and a help pack; the page, the witnesses and `erp.ask` all call it. No page code, so it runs in Node. |
| `erp/i18n/help/<lang>/help.json` | The help pack of one language. `en_US`: the how-to rows and the document actions. Other languages: field Description/Help (each text stored once, fields point at it), the names of windows, tables, actions and statuses, and translated how-to rows where they exist. Loaded by `ErpI18n.loadHelp(lang)`, cached by the service worker. |
| `erp/tools/build_help_pack.js` | Builds every pack: the published language packs (the same pinned sources as `build_i18n.py`, legacy's `SynchronizeTerminology` rule), `ad_seed.db`, `common/door/verbs.json`, and the trade-cycle sections of this guide. |
| `erp/tools/help_howto_<lang>.json` | A translated how-to source (today `zh_CN`), marked as the build's translation, its English sentences kept beside it. |
| `erp/i18n/chrome.json` (`help.*` keys) | The answer card's labels: the dictionary's own names where one exists (Window, Document Action), otherwise marked machine entries. |
| `common/door/lang_rule.js` | The command line's language order (preference, `LANG`, system), written once. |
| `common/door/erp_cli.js` (`ask`) and `common/door/vocab/hand.json` (`erp.ask`) | The command-line verb; `verbs.json` is composed from `hand.json` by `scripts/compose_door_verbs.js`. |
| `erp/tests/fixtures/help_questions.json` | The question sets (English, Chinese) that the page and the command-line witnesses both read. |

**To add a language:** add its pinned source to `SOURCES` in `build_help_pack.js`, run
`node erp/tools/build_help_pack.js` and read its `§HELP_PACK` lines, then run
`node erp/tests/witness_help_showcase.js` (S1 checks every text against the published pack).
**To add how-to steps:** write the section in this guide, add its window and heading to `HOWTO` in the
builder; for a translation, add a row to `help_howto_<lang>.json`. Spec and results:
`prompts/VOCAB_MESSAGE_CATALOG.md` §7 and §10–§13.

---

## 6. The Process Button

When a menu leaf or a form has a **▶ Process** button (type P/R in the menu), tapping it:

1. The `ad_process.js` dispatch spine resolves `AD_Process.classname` → a registered handler.
2. If the process has `AD_Process_Para` rows, a **parameter dialog** appears first — fields are
   validated (`§PROC_PARAM_VALIDATE`) before the handler fires.
3. The handler returns an op-group; `kernel_ops.commitGroup` writes it as a **signed op** to IDB.
4. The form re-reads and shows the updated status.

**Does the record persist?** Yes — every committed op is written to IDB as a signed op-log entry.
The op-log is append-only: every change has a timestamp, a hash chain, and a reversible trail.
No traditional row-update happens; the current state is the fold of all ops on that record.

**Unregistered classnames** show an honest "absent handler" card (the 333-falsifier) — 454 of the
476 `SvrProcess` handlers are named-deferred; the 5 registered ones cover the demo flows.

---

## The standard flow — order to cash, procure to pay, books to reports

Everything above (§3-§6) is *mechanism* — the pill bar, the menu, the form, the process button. This
section is the *trade cycle itself*, told once as a continuous story over the GardenWorld demo data:
one sale pulls stock down, stock falling triggers a purchase, the purchase brings stock back, and every
step along the way lands in the books. Each step below is already **live and oracle-proven** — the
aside after each one names the witness that proves it, so this walkthrough inherits that credibility
instead of re-arguing it. (Addon lenses — POS, Kitchen, Warehouse Walk, Tenancy, BIM-4D scheduling,
Ninja mode — ride this SAME cycle from a friendlier surface; they are documented in their own sections
and are not repeated here.)

```mermaid
flowchart LR
    SO["1 Sales Order"] --> SH["2 Shipment"]
    SH --> INV["3 Customer Invoice → AR"]
    INV --> AL["4 Receipt & Allocation"]
    SH -.on-hand falls.-> RP["5 Replenishment"]
    RP --> PO["6a Purchase Order"]
    PO --> RC["6b Receipt"]
    RC --> VI["6c Vendor Invoice"]
    VI --> MI["6d Match"]
    AL --> FA["7 Final accounts"]
    MI --> FA
    FA --> FR["8 Financial reporting"]
```

### 1 · Sales Order

Open **Sales Order** from the menu (⌂ → Sales), create a line or two, and press the **Process** button
(§6) → **Complete**. Completion is not just a status flip: `completeIt` fans out into the shipment and
invoice that follow it, in the SAME signed op-group.

> *Proven by* **W-FOLD-COMPLETE** (`poc_fold_complete.js`) — the whole Order→Ship→Invoice fan-out folds
> against the real `m_inoutline`/`c_invoiceline`/`fact_acct` rows, `maxDiff=0c`.

### 2 · Shipment

The **Shipment** (`M_InOut`) that Complete generated is a real window of its own (⌂ → Inventory →
Shipment) — open it to see the same document from the warehouse side. On-hand for every shipped product
drops immediately; the shipment also carries its own GL leg (Cost of Goods Sold against Inventory), not
just a paper movement.

> *Proven by* **W-FOLD-QTYONHAND** (on-hand = the signed movement ledger, 28/28 real movements
> reconstructed, `maxDiff=0`) and **W-FOLD-INOUTGL** (the shipment's COGS/Inventory posting, folded as
> part of W-FOLD-COMPLETE's `fact_acct(319)` diff).

### 3 · Customer Invoice → AR

The **Invoice** the same Complete generated posts DR **Receivable** / CR **Revenue** (per line) / CR
**Tax Due**. Open **Posting Preview** on the invoice (any completed document has this) to see that exact
journal before you take our word for it — it is the SAME derivation the guide's Posting-Preview panel
runs live, not a separate report-only calculation.

> *Proven by* **W-POST-HARDEN** (4/4 sales invoices resolve iDempiere's exact accounts, 3/4 to the cent —
> the 4th is a named post-posting source edit, not a derivation gap) and **W-DOC-POSTER** (the shipped
> `derivePostings` verb Posting Preview actually calls, oracle-anchored to `fact_acct(318)`).

### 4 · Receipt & Allocation

Record the customer's **Payment** (⌂ → Sales → Payment) against the invoice, then run **Allocation**
to match payment to invoice. A real allocation is rarely an exact match — it can carry a discount, a
write-off, and (because tax rides the discounted portion too) a VAT correction, all in the same posting.

> *Proven by* **W-FOLD-PAYMENT** (`Doc_Payment` receipt, `fact_acct(335)` `maxDiff=0c`) and
> **W-FOLD-ALLOC** / **W-FOLD-ALLOC-FX** (the allocation incl. discount/write-off + the proportional
> tax-correction sub-cents, `fact_acct(735)` `maxDiff=0c` in both the home and the foreign-currency
> accounting schema).

### 5 · Replenishment

The sale just dropped on-hand. Rather than reorder on every sale, **Replenishment** is the staged,
reviewable action that watches on-hand against each product's stock policy and proposes what to order —
walked in detail in the POS section's **§P-4** (the same engine, reached from a friendlier panel there;
not repeated here).

> *Proven by* **W-FOLD-REPLENISH** (the proposal == iDempiere's own `ReplenishReport` formula-SQL,
> 8/8 products, `maxDiff=0`).

### 6 · Purchase Order → Receipt → Vendor Invoice → Match

Accepting a replenishment proposal (or creating one by hand, ⌂ → Purchasing → Purchase Order) and
completing it is the buy-side mirror of step 1. It flows the same way in reverse:

- **Purchase Order** — completes; under this seed's configuration (commitment accounting off) it posts
  no commitment/reservation entry — an honest, config-derived ∅, not a gap.
- **Receipt** (`M_InOut`, incoming) — stock arrives, on-hand rises.
- **Vendor Invoice** — posts DR **Inventory Clearing** / CR **Vendor Liability**.
- **Match** (`M_MatchInv`) — clears the Inventory-Clearing/Not-Invoiced-Receipts pair the receipt and
  invoice each opened, including any invoice-price-variance split against on-hand at match time.
  `M_MatchPO`'s own leg stays an honest ∅ under this seed's Average costing (the variance-posting branch
  only fires under Standard costing) — a config fact, proven by flipping it in the witness, not assumed.

> *Proven by* **W-MORDER-POST** (the PO's zero-set is config-derived, the order-posting chain diffs per
> fact line against the real oracle), **W-FOLD-AP-INVOICE** (4/4 vendor invoices, exact accounts,
> `maxDiff=0c`), **W-FOLD-MATCHINV** / **W-FOLD-MATCHINV-FX** (18/18 matches incl. the IPV split, both
> accounting schemas, `maxDiff=0c`), and **W-POST-TAIL** (`M_MatchPO`'s ∅ over all 37 real matched docs,
> falsified by flipping the costing method to prove the gate — not the witness — is what closes it).

### 7 · Final accounts

Two more postings close the period: a **GL Journal** for anything that isn't a document (a manual
accrual, an inter-org transfer) and a **Bank Statement** reconciling the bank's own records against
what the ledger expects. Once every document for the period is posted, the period's `fact_acct` **is**
the ledger — there is no separate "close" step that recomputes anything; Trial Balance is a live fold
of the same rows, and it balances to the cent.

> *Proven by* **W-FOLD-GLJOURNAL** (manual journal incl. per-org intercompany balancing, both schemas,
> `maxDiff=0c`) and **W-POST-TAIL**'s `C_BankStatement` band (the real 13-row statement, `maxDiff=0c`
> incl. the currency-balancing residual). Trial Balance: `ΣDr==ΣCr=46574.97` over the real GardenWorld
> ledger (`test_report_fin.js`).

### 8 · Financial reporting

From here, everything is read-only fold: **Balance Sheet**, **Income Statement**, **Cash Flow**, and
**Trial Balance** are all oracle-equivalent to the real ledger (§8 *Financial Reporting*, below, has the
per-report cell counts), and the same ledger is what the **NinjaExcel** workbook lens (§8, "Excel
Report") binds into your own spreadsheet layout.

### Also in the books: fixed assets and projects

Six more document classes — asset addition, transfer, revaluation, and disposal, plus depreciation
entries and project-issue postings — fold to the cent against the real compiled posters the same way
(oracle-generated on a scratch clone over a GardenWorld-model seed, since this demo tenant carries no
source documents for them out of the box). They ride the same Posting-Preview/Trial-Balance surfaces as
everything above; see `docs/internal/ERP_COVERAGE_MATRIX.md` (B-3, W-POST-B3) for the per-class detail —
this guide's walkthrough stays the trade cycle.

---

## 7. POS — Point of Sale

> **The in-ERP POS pill was removed on 2026-11-03.** Selling now happens on the standalone uniCenta-style till and
> kitchen screen; head office imports their sales with **Import POS Sales** and **Branch Day Close**. The full
> walkthrough (cashier, branch manager, head-office clerk) is the
> **[uniCenta-style Till & Kitchen Screen — User Guide](TillUserGuide.md)**.

### Backflush (§P-3)

If any product has a BOM (e.g. Patio Furniture Set), `erp_engine.explodeBOM` recursively
expands the recipe and adds a `CONSUME P−` op for every leaf component. The on-hand fold
(`qtyOnHand`) reflects the deduction immediately.

### Replenishment (§P-4)

Replenishment is a **staged, reviewable action** — nothing reorders automatically after a sale.

1. Run the **Replenish Report** (it is also step 2 of **Branch Day Close**, see the [Till guide](TillUserGuide.md)). The system folds every sale and movement to
   find current on-hand per product, compares it against each product's stock policy
   (`Level_Min`/`Level_Max`), and proposes an editable staging list — nothing is committed yet.
2. **Review the list.** Adjust the quantity on any row, or deselect a row you don't want ordered
   this round. Batch sizes round up to the product's packing quantity automatically.
3. Tap **Confirm** to commit. Every accepted row goes out as one signed group: a **Purchase
   Order** for products sourced externally, or a **stock Move** for products sourced from
   another warehouse — routed automatically per product.
4. Tapping **Generate Replenishment** again is safe to repeat: it only proposes what's still
   outstanding. Anything already ordered this round is never re-ordered, even if you generate
   again before it arrives.


---

## 8. Financial Reporting

Tap **⌂ → Performance Analysis → Financial Report** (or use the Statements pill from the Dictionary):

| Report | Status | Notes |
|---|---|---|
| **Balance Sheet** | ✅ oracle-equivalent | 108 cells, `maxDiff=0c` vs real GardenWorld `fact_acct` |
| **Income Statement** | ✅ oracle-equivalent | 148 cells |
| **Cash Flow** | ✅ oracle-equivalent | 140 cells |
| **Trial Balance** | ✅ oracle-equivalent | `ΣDr==ΣCr=46574.97` (GardenWorld real ledger) |
| **Invoice Print** | ✅ oracle-equivalent | 8/8 invoices, 48 cells |

The **⎙ Print** button on an invoice form opens a single-page print view generated from the real
`AD_PrintFormat` metadata — not a template, a fold of the dictionary's print format rows.

### Excel Report — your workbook is the report (NinjaExcel)

Tap the **Excel Report** pill (grid icon ▦) on the iDempiere bottom bar. This lens turns any Excel
workbook into a live report over the open tenant — Excel stays the designer (layout, formatting,
subtotals, charts: zero learning curve, it *is* Excel); the lens is only the **binder** that fills
the data cells from the database. No Jasper, no print-format authoring, no server.
The full walk-through for report authors is the **[NinjaExcel Report — User Manual](NinjaExcelReport_UserManual.md)**.

One workbook, three sheets:

| Sheet | Role | Who writes it |
|---|---|---|
| **BACKUP** | a *filled sample* of the finished report — design-by-example | you (keep a real filled copy) |
| **Input** | the layout with `@field_row_col@` holes where data goes, plus `#1/#2` parameter cells | scaffolded for you |
| **Process** | one row per data cell: `SELECT / TABLE / JOIN / WHERE / ADDRESS` — plain SQL in cells | scaffolded, **you finish it** |

The flow:

1. **Try the sample first** — the lens links a `ninja_sample.xlsx` (GardenWorld invoice summary),
   runnable as-is: drop it back in and it fills from the open tenant.
2. **MAKE** — drop a workbook holding only your filled **BACKUP** sheet. The lens detects the data
   grid by shape, proposes a SELECT for each cell from its column label, and hands back a scaffold.
   A proposal is not an answer — open the **Process** sheet in Excel and finish the `TABLE`/`WHERE`
   columns (this is where your SQL skill goes; everything else is already placed).
3. **RUN** — drop the finished workbook. Every Process row is folded over the loaded tenant db,
   values land in their addressed cells, and you download the filled workbook. Your own `=SUM(...)`
   subtotals are never computed by the engine — Excel recalculates them when you open the file.

**Verify-by-example** is the honesty gate: if the BACKUP sample travels with the workbook, every
folded value is compared against the sample **to the cent** — a wrong binding shows red, not
plausible. An incomplete workbook (empty `TABLE`, a `#2` parameter with no value, a data hole no
Process row addresses) is **refused before running** with the exact list of what's missing — never
silently skipped.

| Status | Notes |
|---|---|
| ✅ LIVE | sample runs 9 cells `maxDiff=0c` against the seed; works on any installed/migrated tenant (one SQL dialect — SQLite) |
| ✅ LIVE | RULE tier — the lens's **"Or describe a data point"** box: type a business phrase (`SUM GrandTotal of Invoices, completed, from 2002-01-01 to 2003-12-31`), it compiles to SQL from the tenant's own dictionary; the sample falsifies wrong candidates to the cent; a tie is yours to pick (radio), then **Apply & run** writes the row and re-verifies the whole workbook |
| Phase 2 | bidirectional cells (`<` direction: an edited cell appends a signed op) — designed, not built |

---

## 9. Extending the ERP — Ninja mode (a friendlier Red1 Ninja)

This is **Red1 Ninja** — define an entire ERP module in one Excel sheet, no code — brought into the
browser and made friendlier: no JVM, no 2Pack zip, no server restart; it installs **live**. The
**Plugin Engine** pill (🔌 plug) is its home. Two faces, which map to iDempiere's PackIn / PackOut
*in spirit* — but it's more than that: a spreadsheet becomes a running module.

- **Install (≈ PackIn)** — paste a bundle URL → one click → the model is live and navigable.
- **Create (≈ PackOut)** — turn a model into a shareable, editable artifact: a `.foldbundle`.

> *Ninja mode ports **Red1 Ninja** (Redhuan D. Oon's iDempiere plugin — Excel-defines-the-model) into
> the browser. The friendlier truth under the PackOut/PackIn analogy.*

A `.foldbundle` is a single ES module that carries **both halves** of a customization — its
*structure* (windows/tables/columns) and its *behavior* (rules). That is the whole point of the
format, and what makes it more than 2Pack (see below).

### Create is two-way

**Forward — author from a sheet (✅ live).** Open the pill → **Create** tab → drop an `.xlsx` model
sheet. The lens previews the AD tables it derives (column chips `name:refType`, master `↳ detail`),
shows any warnings, and **Emit & Install** stages them into the live tenant — the new window appears
in the menu immediately. Don't know the grammar? **Download starter template** gives you a filled
two-table shell to learn from and edit.

**Reverse — export an existing window (✅ live).** In the Ninja pill, pick a window already in the AD
from the list and press **Export**: its definition is written *back* into the same sheet format, you edit it
in Excel, and re-emit. This is the literal **PackOut** — most customizations start as "a window like Business
Partner, plus three fields," not a blank sheet.

### One bundle = structure + behavior

The grammar of the sheet only describes **structure** — tables, columns, reference types,
master/detail. **Behavior** (a field rule) is plain JS you craft inside the bundle's `activate()`.
The two halves are joined by exactly **one line**: the column's `AD_Column.Callout` names the JS
handler the engine should fire on a field change.

The dumb-simplest worked example (`build/erp/fixtures/plugins/asset_status_callout.mjs`) — a
one-table window whose `Description` becomes `'Ready'` when `IsActive` is On and `'Starting'` when
Off:

```js
const HANDLER = 'com.acme.AssetCallout.statusFromActive';   // must match AD_Column.Callout on IsActive
export async function activate(ctx) {
  ctx.callout.registerHandler(HANDLER, function (c, info) {
    var r = info.record || {};
    var on = (r.IsActive != null ? r.IsActive : r.isactive) === 'Y';
    return { derived: { Description: on ? 'Ready' : 'Starting' } };   // a callout DERIVES, it does not validate
  });
}
```

A callout *derives* sibling-field values; it never validates (that is a separate rule layer). The
sample rule fires
through the real callout spine *because* `AD_Column.Callout` names it — structure without the JS derives
nothing, and the JS without that one wiring line never fires.

### Why this replaces 2Pack

2Pack never actually carried behavior. It packaged the dictionary XML plus a *reference*
(`AD_Column.Callout = "org.compiere.model.CalloutX"`); the real logic lived in a JAR you dropped on
the classpath and restarted the server for. The honest equivalence:

> **one `.foldbundle`  ≡  2Pack (structure)  +  JAR (behavior)  +  classpath  +  restart**

Four artifacts and a restart fold into one editable ES module that installs live. (Stated precisely:
this is the *fold-engine's JS callout layer* — not a reimplementation of iDempiere's Java callout
engine.)

### Model backup ≠ oplog backup

Two different layers, both useful:

| Backup | What it captures | Artifact |
|---|---|---|
| **oplog** (the **W** pill / `kernel_ops`) | *what happened to your data* — the event history | replayable op-log |
| **model** (a `.foldbundle`) | *the definition itself* — structure + its JS rules | one small, git-diffable, editable file |

"Export my live window" produces one file that is simultaneously a **distro artifact**, a **model
backup**, and a **teaching sample** — versionable in git, not a DB dump or an opaque zip.

| Status | Notes |
|---|---|
| ✅ LIVE | **Install (PackIn)** — paste a raw ES-module bundle URL → ACTIVE. |
| ✅ LIVE | **Create (PackOut, forward)** — drop sheet → preview → Emit & Install through the live writable handle. |
| ✅ Verified | the **behavior sample** fires through `AdCallout` via the `AD_Column.Callout` seam |
| 🔧 Proposed | **reverse-export** (`extractModel`) existing window → sheet; and a grammar token so the sheet itself can set `AD_Column.Callout` (today the bundle wires that one line by hand — the mechanism is proven, the live forward-path auto-wiring is the open gap) |
| ⚠ Caveat | the round-trip is *structural* — the grammar has tokens for table/column/ref-type/master-detail, not for the full behavioral richness of a real iDempiere window. Export reproduces the skeleton faithfully; behavior travels as the JS you craft, not as auto-extracted logic |

> Not to be confused with the **Excel Report** lens (§8) — that's the *reporting* Ninja (a workbook
> *reads* the tenant). This is the *model-authoring* Ninja (a workbook *defines* the tenant). They
> share only the spreadsheet-reading code.

---

### Getting plugins running — what starts by itself, what you switch on, and what depends on what

A plugin is one file (a bundle) that adds windows, processes or rules to the ERP while it runs. Nothing
is installed on a server: each browser keeps its own list of plugins and their state.

**Where to look.** Two doors open the same list:

- the **Plugins & Releases** link on the login screen (beside *System Monitor*): the list in the layout
  iDempiere administrators know from the OSGi console (Id, Name, Version, Status, Actions);
- the **Plugin Engine** pill (🔌) in the bottom bar.

**Who may change it.** Every role can see the list. Only the **System Administrator** role gets the
Install, Start, Stop and Uninstall buttons (log in as *SuperUser / System*). Other roles see
*Read-only* above the list.

**What you have to do, by plugin:**

| Plugin | State on a first visit | What you do |
|---|---|---|
| Ninja Excel Report | starts by itself | nothing |
| Ninja (model from Excel) | starts by itself | nothing |
| BIM Document (project deliverables) | starts by itself | nothing; its window is in the menu and as a tab under Project → Task |
| Ninja data migration (Migrate Excel Data) | installed, **stopped** | **Start** it before any migration |
| Migrate from Odoo | installed, stopped | Start *Ninja data migration* first, then Start this one |
| Migrate from Business Central (alpha) | installed, stopped | same: *Ninja data migration* first |
| Migrate from SAP Business One (alpha) | installed, stopped | same: *Ninja data migration* first |
| Web Services (ADInterface) | installed, stopped | Start it when you want the web service endpoints |
| POS integration (head office) | installed, stopped | Start it at head office only |
| Micro Finance lens (home page) | installed, stopped | Start it if you use it |
| Friendly operations | not installed, offered in the list | Install, then Start |

The three that start by themselves do so **once per browser**. After that your own choice is kept: a
plugin you stop or uninstall is not brought back on the next visit. Clearing the site's data starts
the first visit again.

**Do I need Ninja switched on before the others?** Mostly no, and it helps to know there are three
different Ninja plugins:

- **Ninja (model from Excel)** builds a module from a workbook. No other shipped plugin needs it.
- **Ninja Excel Report** turns a workbook into a report. No other plugin needs it.
- **Ninja data migration** loads master data and opening balances from a workbook. **The three
  "Migrate from …" plugins do need this one.**

Why: each migration plugin is only a reader. It reads the other system's export and turns it into the
same 17-sheet workbook; the loading into the books is done by one loader, the Ninja data migration
process. There is one loader on purpose, so a migration from Odoo, Business Central or SAP is checked
by the same code and cannot drift apart. If the loader is stopped, the migration form opens but tells
you: *Start the plugin "Ninja data migration" first*. Nothing is loaded until you do.

BIM Document, Web Services, POS integration, Friendly operations and the Micro Finance lens stand on
their own. They need no Ninja plugin.

**If a plugin does not appear or will not start.** Open *Plugins & Releases* and read its Status:
*Active* is running, *Resolved* is stopped (press Start), *Installed* has never been started. A start
that fails undoes itself completely and names the reason in the browser console on a line beginning
`§PLUGIN-START-FAILED`.

#### For developers — what a plugin must and must not do

- **One file, three exports:** `manifest`, `activate(ctx)`, `deactivate(ctx)`. A worked example and the
  full contract are in bim-ootb `erp/plugins/README.md`.
- **Dictionary rows go in the manifest** (`manifest.dictionary`: tables, columns, windows, tabs, fields,
  processes, menu). The host stages them when the plugin starts and removes them when it stops. Give
  them ids in your own band; the shipped bands are checked by the witness W-PLUGIN-ID-BANDS.
- **Do not write access rows for your own window, process or form.** When a plugin starts, the host
  gives every active, non-manual role its access by the record's access level, the way legacy's pack-in
  does (`PackInHandler.updateRoleAccess`). A plugin that also inserted its own `AD_Window_Access` rows
  hit the unique key and failed to start (this happened to BIM Document in November 2026). If you ship
  access rows for a role other than the login role, the host treats your list as explicit and adds
  nothing.
- **Declare what you need.** `manifest.requires = { 'other.plugin.id': '>=1.0.0' }` makes the host refuse
  the start with a clear message until that plugin is active. The three migration plugins do not
  declare the loader today; they check for it when the form opens and say so there. Either way, tell
  the user.
- **Actions belong in the dictionary, not in a side panel.** A record action is an `AD_Process` behind
  a Button column, so it appears under the gear, gets a process log and role access, and is counted by
  the tools that read the dictionary. The witness W-PLUGIN-AD-ACTIONS fails a bundle that registers
  actions any other way.
- **A process that produces a file** hands it back with `this.processUI.download(name, bytes, mime)`.
- **Which plugins start by themselves** is two lists in `erp/plugin_overlay.js`: `BUILTINS` (installed
  and started once) and `INSTALL_ONLY` (installed, left stopped). Offers shown in the list are
  `PluginOffers` in `erp/osgi_console.js`.
- **Prove it in a page.** Start your plugin in a real browser run and read the log. A plugin can pass
  every headless check and still fail to start in the page.

## 10. Warehouse Walk

The **Warehouse** pill (box icon ◫) on the iDempiere bottom bar opens the GardenWorld warehouse
as a live 3D spatial model — a new tab pointing at the short GH Pages URL
(`viewer/viewer.html?db=../buildings/warehouse_gardenworld.db`). No login required for the viewer;
the ⌂ home button in the top-left flies you back to iDempiere.

> **The warehouse db lives in the repo** (GH Pages `buildings/` — the old OCI bucket copy was
> retired). If your device ever opened the walk through the old OCI link, a bare viewer open used
> to resume that dead URL and show *"Failed to fetch …"*; since viewer sw **v647** it self-heals:
> the stale resume key is cleared and the viewer returns to the landing page once
> (`§PWA_RESUME_CLEAR`). Opening through the Warehouse pill always works directly.

### What you see

The warehouse is compiled from real `m_locator` records — 11 bins arranged in two rows on a
flat floor, each bin's position derived from the GardenWorld ERP inventory schema (not hand-drawn).
26 elements total: 11 bin boxes (IfcBuildingElementProxy, each GUID == `m_locator_id`) + ground slab.

![Warehouse overview — 11 bins on the GardenWorld floor, top-down isometric](figs/wh_overview.png)

**Controls (same as the BIM viewer):**
- **Orbit** — click-drag or one-finger drag
- **Zoom** — scroll wheel or pinch
- **Pan** — middle-drag or two-finger drag
- **Reset** — double-tap / double-click

### Warehouse Walk pill (inside the viewer)

The **Walk** pill (📦 bottom bar) appears only when the loaded db has locator-GUID bins — the §S-1
compile stamps both `m_bom_line` BIN rows and the element GUIDs with real `m_locator_id` values.
Any other building → the pill stays off the bar.

**Walk flow:**

1. **Open** — tap the Walk pill. The engine builds a draft `M_Movement` pick list from
   replenishment needs (`qtyOnHand` fold vs `m_replenish.level_min`).
2. **Fly** — the camera flies to the first bin; the target bin is highlighted bright blue; the rack
   group is shown as a solid overlay; all other geometry is ghosted (x-ray dim 0.1).
3. **Scan** — tap **Scan bin** to:
   - Use the device camera (`BarcodeDetector` / `getUserMedia`) to scan the bin's QR label, or
   - Type the locator ID in the fallback field.
   Wrong bin is refused ("wrong bin, expected …"). Correct bin moves to the next step.
4. **Complete** — after all bins the strip shows **Walk complete ✓**. A single signed
   `M_Movement CO` is committed through `KernelOps.commitGroup`; `qtyOnHand` is folded from the
   op-log (no direct DB write).

![Walk complete on mobile — M_Movement CO, on-hand folded (4 bins, all match)](figs/wh_walk_complete.png)

### Implementation status

| Step | Status | What |
|---|---|---|
| **§S-1** ✅ | Compiled | Bins map to real `m_locator_id`; render gate green (61 KB db, GH Pages) |
| **§S-2** ✅ | Route verb | `wh_route.js` sorts pick lines by spatial walk sequence (`m_bom_line.ordinal`) |
| **§S-3** ✅ | Walk UI | Phone-first fly-to strip; depth model (ghost/rack/bin); step strip + camera easing |
| **§S-4** ✅ | QR scan | `BarcodeDetector` + typed fallback; wrong-bin refusal gate |
| **§S-5** ✅ | Signed op | `M_Movement CO` via `KernelOps.commitGroup`; on-hand folded from op-log |
| **§S-2b** ✅ LIVE | POS→pick loop | Sell **deliver-later** at the POS → the walk offers that open shipment → pick it to completion (on-hand moves at the pick). See §7 → *Deliver later*. |

### Deliver later → pick at the warehouse (§S-2b)

The POS and the Warehouse Walk are **one ledger, two lenses**. When you ring a sale and choose
**Deliver later · pick at warehouse** (in the ⋯ dock — shown only when the tenant has a deliver-later
sale doctype, seed `132`), the order completes (`C_Order → CO`) but the shipment is born **`DR`** (not
yet picked). As a demo convenience the Warehouse Walk **opens in a new browser tab** straight away
so you can pick immediately. That open shipment also appears as a
**route source in the Warehouse Walk** on any open: walk to the bin, scan/confirm, and the shipment
completes by the **picked** quantity — on-hand moves *at the pick*, not at the sale. Short-picks leave
the remainder open on the document. Once picked, the walk writes the completion back to the shared
ledger so the selector never re-offers a picked shipment. A "with-pick QA confirm" doctype (148) routes
completion through the warehouse-confirm gate first.

### Share

Tap the **⌂ share** route from the Warehouse pill action or the viewer share button to copy
the short GH Pages URL for this walk session. The URL is self-contained — opening it on a phone
immediately lands on the spatial model ready for the walk.

---

## System Monitor — paradigm vitals & the deploy version  *(LIVE)*

iDempiere ships a **System Monitor** (the `/idempiere-monitor` servlet) where an admin watches Memory,
Cache, Logs/Trace, Servers, Cluster and Database. Kernel-ERP keeps the *same sections* but on a serverless
browser kernel — so each one shows **your real device value** where one exists, and an honest **"No longer
needed"** badge where the server is simply gone (background processors, cluster nodes, the Postgres host).

**Open it:** on the login card, the info panel → **System Monitor** (it's also reachable in-session). Nothing
is faked — where the browser doesn't expose a number (e.g. JS heap on Firefox) the row says `n/a`.

### Field health · paradigm vitals
A classic ERP watches a *server's* vitals (CPU, heap, connection pool). With no server, you watch the
**paradigm's** vitals instead — four widgets, each folded from a **real live signal** (never invented), each
with a status dot. On open the four dots pulse amber **"checking…"** while the live signals are gathered, then
**settle** — lighting up one-by-one to their real colour, so you can see the panel is genuinely polling the
device, not painting a cached picture:

| Widget | What it tells the SysAdmin |
|---|---|
| **Field errors** | Uncaught errors captured **this session** (the G2 remedy — silent field failures are surfaced, not swallowed). Green `0` = a clean run. |
| **Durability** | The offline op queue: how many edits are **relayed (durable)** vs still **in-flight**. The A1 safety invariant holds — an unsynced op is **never** shown as "safe". |
| **Op-log DB** | The signed op-log's real size (`PRAGMA page_count × page_size`) against the in-memory **200 MB** ceiling, with headroom — the reassuring "you're nowhere near the wall" optic. Reads `n/a` until a tenant has folded a rule or posted a doc. |
| **Environment** | The storage backend the device actually negotiated — **OPFS** when cross-origin-isolated, else **IndexedDB** (named honestly, e.g. *"OPFS API present but NOT crossOriginIsolated → IndexedDB VFS"* on GitHub Pages). |

![The System Monitor on a live device (build **v753**) — the **Release** row reads the real deployed version linking to its GitHub release, and the four **Field health · paradigm vitals** have settled: **Field errors 🟢 0** (clean session), **Durability ⚪ n/a** (no offline queue in this fresh session), **Op-log DB ⚪ n/a** (no op-log until the first fold), **Environment 🟢 IDB** (IndexedDB VFS — the correct backend on GitHub Pages). Below, the iDempiere-faithful Memory / Cache / Logs sections carry real device numbers (heap, storage) or an honest "No longer needed" reframe.](figs/system_monitor_v753.png)

### Reading the dots — what each state means

The dot colour is a **traffic light**, and a widget shows **grey when it simply has no signal yet** — grey is
*not* an error, it means "nothing to report" (e.g. an op-log that hasn't been written to). The header dot is the
**worst** of the four.

| Dot | Meaning |
|---|---|
| 🟢 **green** (OK) | healthy — nothing to do |
| 🟠 **amber** (attention) | within limits but worth watching |
| 🔴 **red** (action) | a real problem — act now |
| ⚪ **grey** (n/a) | no signal yet — not an error |

What each widget shows in **every** state (so the panel reads the same on any device):

| Widget | 🟢 green | 🟠 amber | 🔴 red | ⚪ grey |
|---|---|---|---|---|
| **Field errors** | `0` — no uncaught errors this session | a soft/resource error captured | a **hard** error (JS exception / rejected promise) this session | error beacon not installed |
| **Durability** | every queued edit **relayed** (`inflight 0`), within quota | unsynced work exists (`inflight > 0`), or oldest unacked edit **> 6 days**, or storage **> 70 %** of quota | unsynced edits **and** the browser hasn't granted persistent storage (eviction could lose them) | no offline queue this session |
| **Op-log DB** | **≤ 100 MB** — shows headroom + "N× under the 200 MB ceiling" | **> 100 MB** — "compact recommended" | **> 200 MB** — at the in-memory ceiling | no op-log yet (fold a rule or post a doc to populate) |
| **Environment** | a named backend — **OPFS** (when cross-origin-isolated) or **IDB** (the correct choice on GitHub Pages) | a **misconfiguration** — e.g. IndexedDB on a COOP/COEP origin where OPFS was expected | **genesis bootstrap** — the local checkpoint was missing/corrupt and the tenant rebuilt from seed | storage backend not detected |

> The screenshot above is a *fresh, just-opened* session: nothing has been queued and no op-log written yet, so
> **Durability** and **Op-log DB** honestly read grey `n/a` (there is nothing to measure), while **Field errors**
> and **Environment** are green. Log in and post a document and you'll watch **Op-log DB** turn into a real
> megabyte figure and **Durability** start counting `durable@N · inflight M`.

### The Release row — the deployed build, linked to its release
The **Release** row reads the version that is actually deployed to this device (the service-worker
`CACHE_VERSION`, e.g. `v753`) and links to that build's **GitHub Release** page — the release notes are the
merge commit, so the link literally shows *what was last shipped*. Releases are **cut automatically at deploy**:
a new `vNNN` can't go live without its release page existing. (Earlier builds briefly showed "(uncontrolled)"
in the moment right after a service-worker update — before the page was controlled again; the version is now
stamped deterministically so the row always tells the truth.)

---

## 11. Clearing Cache / Resetting Demo Data

The app state lives in **IndexedDB** (key `bim_erp_db`, version 14). To reset to a clean demo:

**Chrome / Edge / Firefox:**
1. Open DevTools (`F12`) → **Application** (Chrome) or **Storage** (Firefox).
2. Find **IndexedDB → bim_erp_db** → right-click → **Delete database**.
3. Reload the page → the Install flow runs again from the bundled seed.

**Quick reset via the browser console:**

```js
indexedDB.deleteDatabase('bim_erp_db');
location.reload();
```

**Service Worker cache** (if the app served a stale version):

```
DevTools → Application → Service Workers → Unregister
DevTools → Application → Cache Storage → Delete All
```

Then hard-reload (`Ctrl+Shift+R`). The sw version is bumped on every deploy so this is only
needed if you see an old `CACHE_VERSION` number in the console.

---

## 12. Pending Roadmap — known gaps and on-demand conditions

### Data-gated (seed doesn't contain these yet)

| Gap | Condition | Fix |
|---|---|---|
| **Posting Preview** empty | Same — acct linkage absent in default seed | Same fix |
| **POS live ring to the cent** | posting-config needed for the live ring | `MIGRATE_POSTING_CONFIG.md` |
| **T_Aging / T_ReportStatement** folds | 13 `T_*` temp-table folds not yet built | Phase B §H-7..§H-11 (future) |
| **Warehouse viewer: "Failed to fetch …oraclecloud…"** on a bare open | OCI-era `pwa_last_db` resumed the retired bucket URL | Fixed — self-heals to the landing; or clear site data once |

### Engine-gated (code exists, not yet wired to live UI)

| Gap | Engine status | UI status |
|---|---|---|
| `AD_Callout` derived fields on field-change | ✅ engine ready | ✅ wired to field changes |
| `AD_Val_Rule` picklist filter | ✅ engine ready | ✅ reaches the live pickers |
| `AD_Workflow` node-walk | 🟡 `ad_workflow.js` built, no seed activity oracle | Parked |
| Column-level / Record-level access | `AD_Column_Access` / `AD_Record_Access` empty in seed | n/a |
| 454 SvrProcess handlers | 5 registered, 454 named-deferred | Honest absent-handler card shown |

### Coverage matrix summary (2026-06-12)

```
✅  7  (live UI witnesses)
🟡 32  (headless-green, render-wiring pending)
⛔  3  (n/a-in-seed: AD_Rule SQL + 2 empty *_Access)
```

The 🟡 ceiling means: every behaviourally interpretable surface that *has seed data* is exercised —
the remaining work is wiring headless-proven engines into live DOM.

---

## 13. Pill Quick-Reference (cheat sheet)

```
Bottom bar
  ⌂          Home — AD menu tree
  ⊙ / ▣      Settings
  🔍 (red)   Record search / filter
  🔴 (ring)  Red pill — "just the pill" ⟷ classic iDempiere look (key ,)
  🔌         Plugin Engine — Install (PackIn) / Create (PackOut) models
  W          History — world op-log scrubber
  ⋯          More: Install · Migrate · About · Tour · ShowMe

Inside a record form
  ▶ (Process) Run an AD_Process (parameter dialog if needed)
  DocAction chips  (Complete · Close · Void · …) — legal set only

Help
  ?            Toggle ShowMe badges
  Tap a badge  Context card with tip + screenshot
  ‹ · ›        Step through ShowMe sequence

History (W pill)
  Click a dot         Jump to that op in the log
  ← / →               Step back/forward one op
  Long-press W        Open Z+bomb drawer (undo / fold-back)
  Long-press dot      Enter Blue Future — speculative branch (§15)
  Long-press blue dot Accept blue branch up to here · Tap blue dot Zoom children
```

---

## 14. Testing & Verification

Two pills in the bottom bar prove the system works. Show them during demos — they signal a serious,
verifiable foundation, not a mock.

### Verify Ledger (`checkList` icon)

Reads your **live** op-log from IndexedDB and walks the SHA-256 hash chain sealing every operation.
Opens a **card** showing one summary row: `✓ N ops — chain intact` or `✗ Tamper at op N — <reason>`.
Tap the pill again to dismiss. Hover tooltip: *"Verify Ledger — hash-chain tamper check on your live op-log"*.

Use it after running real transactions (sales, document completions). On a fresh seed with 0
transactions it reports "0 ops" — that is correct, not a failure.

**What it proves:** nobody modified, deleted, or injected rows in the audit trail. Each op's hash
depends on the previous one; any change breaks the chain at that exact point.

### Doc Cycle Validator (`check` / tick icon)

Bootstraps a **fresh in-memory SQLite database** on the spot, runs 13 engine unit-tests, and shows a
✓ / ✗ row per check. The footer turns green **"✓ 13 / 13 PASS — doc cycle proven in-browser"** when
all pass. Tap again to dismiss. Hover tooltip: *"Doc Cycle — 13 engine tests (always green)"*.

Both testing pills share the same card chrome — same glass panel, same tick/cross row style.

Use it any time — it never touches your real data and needs no network. Always green; deterministic.

**What it proves (the 13 checks):**

| Section | Checks |
|---|---|
| FSM legal-action sets | DR/CO/VO each return the correct legal action list |
| Strict transitions | CO-from-Closed, PR-from-Completed, CO-from-Voided all throw `DocStateError` |
| Forward progression | `PR` advances `DR → IP` correctly |
| Atomic ERP + BIM sync | Completing a receipt writes both `fact_acct` (DR Inventory + CR AP) and `bim_element_status` under one SAVEPOINT |
| SAVEPOINT rollback | A document with no lines triggers rollback: 0 `fact_acct` rows, `docstatus` reverted to `DR` |
| Falsifier | `CO → CO` is rejected as `DocStateError`, not silently passed |

### The distinction

| | Verify Ledger | Doc Cycle |
|---|---|---|
| Input | Your live op-log (real user transactions) | Fresh in-memory seed (no user data) |
| Tests | Data integrity — was anything tampered? | Engine correctness — does the logic work? |
| Always green? | Only after real transactions | Yes — same result every run |

---

## 15. Blue Future — the speculative branch (built-in pre-release test harness)

Blue Future is non-obvious the first time, so read this once. It lets you fork the live ledger
into an **unofficial** speculative branch, run **real** operations inside it, then either **accept**
them into the official books or **discard** them atomically — the official books never move until
you accept. It is the app's built-in **pre-release test harness**: drive a client's whole lifecycle
in blue, decide go / no-go, accept or discard before go-live.

### Entering it — the gesture

1. Tap the **W** pill to open the world-history overlay (the dot rail).
2. **Long-press an official (white) history dot.** You enter BLUE.

The whole surface switches to an **unmistakably unofficial** skin so you can never confuse it with
the real books:

- a **blue rim** on every window (including the GL canvas),
- an **UNOFFICIAL** banner across the top,
- and a **print watermark** — anything you print or export from blue is stamped *UNOFFICIAL*.

### What you do inside blue — real, not a mock

Everything you'd do for real, and it *is* real — just on the speculative branch. **CompleteIt** a
document with its full fan-out (shipment · invoice · the GL postings), create records, run
processes. Each op is a signed op-log entry carrying a `branch_id`, so it lands on the blue branch
and **never touches the official tip**. The official chrome filters to `branch_id IS NULL`, so your
real books read exactly as before while blue is open.

### Closing the branch — accept or discard

| Gesture | Result |
|---|---|
| **Long-press a blue dot** | **Accept up to here** — the branch is rebased into the official books up to that point; what was speculative becomes the record |
| **Long-press the white anchor dot** (blue open) → confirm | **Discard** — the whole blue branch folds back atomically; the books never moved, so there is nothing to undo |
| **Tap a blue dot** | **Zoom** into its children (the fan-out that op produced) |

### Why it is the test harness

Because blue runs the *real* engine — the same signed-commit fold, the same GL — a blue run is a
faithful rehearsal, not a simulation. Take a freshly-migrated client through its entire first cycle
(orders → ship → invoice → post → reports) in blue, read the consolidated result, then **accept** to
go live or **discard** to try again. Nothing provisional ever reaches the official ledger.

> Engine: `blue_future.js` (`window.BlueFuture`) over the kernel op-log `branch_id` lane.

---

## 16. e-Invoice Malaysia (MyInvois)

Malaysia's tax office, LHDN, asks businesses to issue e-invoices through its MyInvois system. This section covers what works today: **who must issue**, **receiving** a supplier's validated e-invoice, and the **e-Invoice Malaysia plugin** that files your own sales, makes the portal's file, takes LHDN's answer back and prints the QR. Nothing here calls LHDN; you use your own MyInvois Portal login for anything that goes to LHDN.

### Who must issue (LHDN's own guidelines)

| Your yearly turnover | What LHDN asks | Source |
|---|---|---|
| Below RM 3,000,000 | Not required to issue (you still receive e-invoices from bigger suppliers) | e-Invoice Guideline v4.8 §1.6.1(e) |
| Up to RM 5 million | Must issue since 1 January 2026 | Guideline v4.8 §1.5 Table 1.1 |
| Up to RM 5 million, until 31 December 2027 | One consolidated e-invoice a month is enough | Specific Guideline v4.7 §16 |
| The monthly consolidated e-invoice | Within 7 days after the month ends | Specific Guideline v4.7 §3.6 |

LHDN revises these documents. Read the newest version on hasil.gov.my before relying on a number. This guide is not tax advice.

### Receiving a validated e-invoice

1. Download the validated e-invoice from the MyInvois Portal: the XML, LHDN's JSON, or the "Get Document" answer.
2. Log in to the ERP under your organisation (for example HQ), then drag the file onto the ERP window.
3. If the supplier is not in your books yet, the page **asks first**. Cancel writes nothing.
4. A **draft purchase invoice** appears: In Progress, nothing posted. Its note keeps LHDN's **UUID**, the status and the **validation link**. You press Complete yourself when you are ready.

The page matches your organisation as the buyer by its name or by its tax number (Organization Info). It refuses, in words and without writing anything: an e-invoice whose LHDN status is not Valid (for example Cancelled), credit, debit and refund notes (not drafted yet), and a file whose own sums do not add up.

### The e-Invoice Malaysia plugin

The plugin ships switched off.

1. Log in as **System Administrator**, open **Plugins & Releases**, and press **Start** on *e-Invoice Malaysia*. It shows **Starting**. Nothing is loaded yet.
2. Log in as your company's administrator. The menu **Quote-to-Invoice (Sales)** now has **e-Invoice (Malaysia)**. Opening it makes the plugin's two tables. The window has two tabs: **e-Invoice** and **Sources** (the sales inside each e-invoice). It is read-only, because the plugin's own steps fill it.
3. A sale can be in **one e-invoice at most**. The database refuses a second.
4. **Stop** removes the window and the menu entry. The e-invoice records stay.

### Do I have to? (a page for any business, no ERP needed)

Open **red1oon.github.io/bim-ootb/einvois/** (Bahasa Malaysia first; EN at the top right). Answer four questions: do you run a business, when it started, your yearly turnover, and whether a related company or shareholder of RM 3 million or more stands behind it. The page answers with LHDN's own rule and the section it comes from: exempt below RM 3,000,000; the date you must start; the relaxation until 31 December 2027 for firms up to RM 5 million. Where LHDN's text does not settle a point, the page says **"To be confirmed"** instead of guessing. Your answers stay on your device. It is not tax advice.

### Your own sales: one file a month (when you must issue)

Before the first month, type LHDN's facts once, in the plugin's fields: **Organization > Organization Info** (LHDN ID type and number, MSIC code, business activity, state, a default classification), **Tax Rate** (the LHDN tax type of each tax), and for a buyer that wants its own e-invoice **Business Partner** (tax number, ID type and number) and its **Location** (phone). A missing fact is named later, with the window and field to type it in.

1. **Sell as usual.** When you **Complete** a sales invoice, it is filed for LHDN in the same save: a buyer with a tax number gets its **own** e-invoice (so does a sale above RM 10,000, unless your organisation has switched on LHDN's relaxation, *LHDN_EINVOICE_RELAXATION* in System Configurator); the rest go into the **month's consolidated** e-invoice. The invoice's **e-Invoice** tab shows which one.
2. **Make the file.** After the month ends, run **Make e-Invoice batch file** (menu *Quote-to-Invoice*) for the month. It hands you the Excel file the MyInvois Portal's **Batch Upload** takes (at most 100 e-invoices per file). An e-invoice with a missing fact is left out and named. A month that is not over yet is held back.
3. **Upload it yourself** on the MyInvois Portal, with your own login (Drafts > Batch Upload). LHDN validates it there. Nothing is sent by the ERP.
4. **Bring LHDN's answer back.** From the portal, export your documents (Documents > Export) or keep its *Upload Result*, and **drag the file onto the ERP**. Each e-invoice gets LHDN's status (Valid, Cancelled, Invalid, rejection requested), its UUID and its validation link. An Invalid one can be fixed and filed again.
5. **Print.** **Print** on an invoice whose own e-invoice is Valid shows LHDN's QR code and UUID. A cancelled one says so, with no QR.

### Received e-invoices

When a supplier's validated e-invoice is dropped on the ERP (see *Receiving a validated e-invoice* above), it is also recorded in the **e-Invoice (Malaysia)** register as a received one, and the purchase invoice's **e-Invoice** tab shows it. A later portal export that says the supplier **cancelled** it marks it Cancelled.

### Not covered yet

LHDN's acceptance of the generated batch file has not yet been confirmed by a real upload. The QR is not yet stamped onto your own PDF on the PDF page. Self-billed e-invoices and credit or debit notes are not handled.

## Appendix — maintenance cost, a rough 5-year comparison

**This is a planning estimate, not a measurement.** Unlike the witness-cited claims throughout this
guide, nothing here is benchmarked against a real deployment history on either side — there is no
10-user install of either stack with 5 years of support tickets to pull numbers from. Treat every
figure below as order-of-magnitude, for internal planning, not a quotable external claim.

**Scope:** a 10-user shop, comparing this engine (static CDN + browser + signed op-log) against a
self-hosted traditional stack (iDempiere/Odoo-shaped: a DB server + an app server, on-prem or a VM).

| Category | Traditional, self-hosted (mandays/yr) | This engine (mandays/yr) |
|---|---|---|
| OS/DB/app-server patching, restarts | 5–8 | 0 — no server exists to patch |
| Backup/DR + restore drills | 2 | 1 — exporting/verifying an op-log is a simpler shape, still needs discipline |
| Networking (VPN/reverse-proxy/TLS for remote access) | 1–2 | ~0 — the CDN handles TLS/DNS |
| Security fire-drills (amortized — e.g. a Log4Shell-class event) | 1–3 | ~1 — a much smaller vendored-JS surface, not zero |
| User/access admin, support tickets | 3–5 | 3–5 — same order; still 10 humans needing help |
| Device/key management (signed op-log needs per-device keys + revocation) | n/a to their model | 2–4 — a genuinely new admin task class |
| Browser/platform-drift watch (the COOP/COEP-class constraint) | n/a | 2–4 |
| Periodic major-version upgrade (real migrations run 10–30 mandays every 2–3 yrs, amortized) | 4–12 | ~0–2 — no server version to migrate off of |
| **Async multi-writer fold, maturing to production-solid for 10 concurrent users** | n/a — RDBMS row-locking transactions solved this decades ago, at no extra cost to them | **front-loaded: ~20–60 mandays, mostly years 1–2** |
| **Steady-state total/yr (years 3–5)** | **≈ 16–30** | **≈ 9–17** |
| **5-year total** | **≈ 80–150** | **≈ 65–110 (front-loaded, not flat)** |

**Where this favors the traditional stack, honestly:** multi-writer conflict resolution is a *solved*
problem in a row-locking RDBMS, and has been for decades, at zero incremental cost to them. Taking
this engine's async signed op-log from single-writer to a mature 10-node fold is real, front-loaded
engineering — not routine maintenance. That line is this engine paying now what row-locking databases
already paid down in the 1980s; it is not minimized here just to make the table favorable.

**Where this favors this engine:** the entire server-ops block (patching, backup/DR of a live DB,
networking, the version-upgrade treadmill) is not a discount — it is a cost *category* that does not
exist when there is no server process to run.

**The shape matters more than the 5-year sum.** The traditional curve is close to flat forever, with
recurring upgrade spikes every 2–3 years indefinitely (year 8 costs about what year 3 did). This
engine's curve is a hump in years 1–2 (maturing the fold) that converts into a materially lighter
tail — once the fold is solid, there is no server-upgrade treadmill to keep paying into. A 10-year
window would separate the two curves more than this 5-year one does, since the traditional side's
recurring tax does not decay and this engine's does.

---

*For architecture details see ERP.md. For the coverage evidence see
ERP_COVERAGE_MATRIX.md. For the migration story see
[MigrateComparisonPaper.md](MigrateComparisonPaper.md).*
