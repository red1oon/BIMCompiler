<!-- Copyright (c) 2025-2026 Redhuan D. Oon <red1org@gmail.com> · SPDX-License-Identifier: MIT -->
# ⚠ DO NOT REMOVE — MODELLER RVT SPECS: the .rvt studies, specs and results written under the Modeller lane

```
SCOPE: reference. The rvt lane OWNS this work now: its state and next steps are in bim-ootb prompts/RVT_LANE.md
("resume rvt"), not here. These sections are the specs and measured results it stands on (2026-12-14 to 12-19).
Read the log after every run (Log Mandate). The team's .rvt sets are private: counts only, no names.
Moved here VERBATIM from MODELLER_MASTER.md on 2026-12-27; a reference elsewhere to "MODELLER_MASTER §RVT-…" means this file.
```

## §REVIT-VAULT-STUDY 2026-12-14 — reading the author's real family rules through the user's own Revit (owner: "check on those truly Revit vault stuff … Will they disturb the present pipeline roadmap")
**A study, nothing built.** Public pages only, fetched 2026-12-14: no account, no SDK or binary downloaded, no one contacted, no Revit run.
Tags: **[M]** measured here (cited) · **[E]** estimate, basis stated · **[?]** unknown. Status words per row: VERIFIED / PARTLY / NOT EXPOSED / UNKNOWN.
The Revit facts the coordinator gave from memory are checked row by row in table 1; where a row could not be read from a primary page it says so.

**Three routes** (the third added by the owner the same day):
- **(a) today — guess from the shape.** `family_flex.js`: stretch planes and count runs read off the mesh (bim-ootb `SPEC_PARAMETRIC_FAMILY.md` §0, §1), checked against a sibling size when the model has one (F6).
- **(b) the vault — the author's real rules, per user.** A small add-in inside the USER'S Revit writes an open sidecar beside the IFC; we re-solve from it and check against Revit's own mesh per type.
- **(c) calibrate once — Revit as a one-time oracle (owner: a reverse default mapping, like the 2D YELLOW markers).** We run Revit ourselves on a set of sample families, score route (a) against Revit's real behaviour per class, and write a per-class CONVENTION table. Every IFC-only user then gets: evidence → class convention → YELLOW default, user switches. No user installs anything.

**Where Revit runs (owner 2026-12-14):** on THIS machine, in a Windows dual-boot partition. A Revit run = the owner reboots into Windows; nothing runs from Linux, and every Linux session (builders included) is down meanwhile. Output is read back from Linux by mounting the Windows partition **READ-ONLY** (never read-write: Windows fast-startup / hibernation makes that unsafe). Do not boot that partition in a VM.

### 1. Verification table (primary sources; `AD` = `https://help.autodesk.com/cloudhelp/2026/ENU/Revit-API-MainReference/files/html`)
| # | Claim | Status | What the source says | Source |
|---|---|---|---|---|
| a1 | `Document.EditFamily(Family)` opens a loaded family's document | VERIFIED | "Gets the document of a loaded family to edit." "This creates an independent copy of the family for editing." Throws for an in-place or non-editable family (`Family.IsInPlace`, `IsEditable`); not callable inside an open transaction | revitapidocs.com/2025/56e636ee-5008-0ee5-9d6c-5f622dedfbcb.htm |
| a2 | `FamilyManager`: all parameters, all types, the current type | VERIFIED | `Parameters` "All family parameters in this family", `Types` "All family types in the family", `CurrentType` (get / set), `Set(FamilyParameter, …)` "of the current family type", `GetParameters` (in order) | AD/1cc4fe6c-0e9f-7439-0021-32d2e06f4c33.htm |
| a3 | Formula text per parameter | VERIFIED | `FamilyParameter.Formula` "The formula." (null when none), `IsDeterminedByFormula`, `CanAssignFormula` | AD/6175e974-870e-7fbc-3df7-46105f937a6e.htm |
| a4 | Formula language | PARTLY | Read: `+ - * / ^`, `log`, `ln`, `sqrt`, `exp`, `sin cos tan asin acos atan`, `abs`, `pi`, `round`, `roundup`, `rounddown`; "Parameter names in formulas are case sensitive". The conditional (`if / and / or / not`) page is linked from it but was NOT read; units-in-formula rules not read | help.autodesk.com/cloudhelp/2025/ENU/Revit-Model/files/GUID-B37EA687-2BDF-4712-9951-2088B2A8E523.htm |
| a5 | Instance vs type; shared; reporting | VERIFIED | `IsInstance`, `IsShared`, `GUID`, `IsReporting`, `StorageType`, `AssociatedParameters` ("parameters from elements in the family which are associated to this parameter") | same as a3 |
| a6 | Value of each parameter for each type | PARTLY | `Types` + `CurrentType` + the per-type read exist; the exact read call (`FamilyType.AsDouble(FamilyParameter)` from memory) was NOT on a page read this session | AD/1cc4fe6c… ; [?] for the accessor |
| b1 | Reference planes | VERIFIED | `ReferencePlane`: `GetPlane` ("the geometry plane to which the reference plane is assigned"), `GetReference`, `BubbleEnd`, `FreeEnd`. Its name / "Is Reference" strength: not read | AD/e7003ec7-1dbe-50a2-fb3d-a83a5a3b5b9f.htm (members via search listing) |
| b2 | Dimension with a parameter label | VERIFIED | `Dimension.FamilyLabel` "The family parameter label of the dimension."; `References` "an array of geometric references to which the dimension is attached" | AD/210f88be-e3c5-26a4-7dd8-3296f6725cce.htm |
| b3 | Locked dimensions | VERIFIED | `Dimension.IsLocked` "Indicates if this dimension is locked."; locked constraints are `Dimension` objects of category `OST_Constraints` and "return two Reference objects" | same; help.autodesk.com/cloudhelp/2016/ENU/Revit-API/files/GUID-B3F3A810-5372-49E8-8E00-DDBD729EA49E.htm |
| b4 | EQ constraints | PARTLY | `Dimension.AreSegmentsEqual` "Indicates if all segments are forced to be equal."; but "There is no direct way to distinguish linear dimension constraints from equality constraints in the API" except by reference count (3 or more) | same two pages |
| **c** | **How sketch lines and solids are tied to reference planes (alignment locks, the editor's own sketch constraints)** | **PARTLY — the explicit ones are readable, the solver's own are NOT EXPOSED** | (1) Readable: labelled dimensions, locked dimensions, EQ, each with its `References` (b2–b4). (2) Alignment locks: the guide says "Not all constraint elements are represented by the Dimension class but all belong to a Constraints (OST_Constraints) category such as alignment constraint" — so they can be FOUND by category, but no documented member gives what an alignment joins. An Autodesk blog post found such elements had "no access to their internal data". (3) `Sketch` has only `Profile`, `SketchPlane`, `OwnerId`, `GetAllElements`: no constraint member. (4) A 2025 Revit Ideas request, "API Access to Family Geometric Constraints", asks for exactly this because constraints "are managed internally by Revit's constraint solver" (seen as a search extract only: the forum refuses automated fetches). | guide page above; blog.autodesk.io/locked-dimensioning/ (read from its public mirror; written for Revit 2009, `IsLocked` came in 2010); AD/a7f463ef-1bb4-d7b7-a988-ddcbc3838a6e.htm; forums.autodesk.com/t5/revit-ideas/api-access-to-family-geometric-constraints/idi-p/13856162 |
| c′ | **Stand-in for c: Revit solves, we record** | VERIFIED as API calls; UNTESTED as a method | No hidden constraint is needed if Revit does the solving: for each driving parameter, `FamilyManager.Set` a nudged value, regenerate, read the geometry, and record which vertices moved and by how much (the vertex ↔ plane binding). Our side then needs only the formulas (a3) and the plane chain (b1–b3), a few linear steps per axis; a 2D constraint solver (planegcs) is not needed for this. Open risk: Revit may triangulate a flexed solid differently, so samples must be compared by planes and extents, as F6 does, not by vertex index [?] | a2; f1 |
| d1 | Yes/no visibility parameters | PARTLY | `FamilyElementVisibility` is the view / detail-level setting, not the yes/no switch. The switch is an element parameter tied to a family parameter: `FamilyManager.GetAssociatedFamilyParameter` ("Gets the associated family parameter of an element parameter") + `FamilyParameter.AssociatedParameters`. The built-in "Visible" parameter's id was not confirmed | AD/fae58e2d-817c-77f6-1747-58b0a4e01c7a.htm; AD/1cc4fe6c… |
| d2 | Arrays driven by a count parameter | VERIFIED | `BaseArray.Label`: the family parameter bound to the member count (integer, family documents only); `NumMembers`; 0 to 200 members in a family | AD/816d60e1-d4ea-cda1-4736-aa5f7d05594a.htm; AD/58e47064-607e-d52b-5930-7e371851a678.htm |
| d3 | Nested families | VERIFIED (shared ones UNKNOWN) | "You can filter a Family Document for FamilySymbols to get all of the FamilySymbols loaded into the Family"; a type-selector parameter exists (`AddParameter(String, ForgeTypeId, Category, Boolean)`: "to control the type of a nested family"). Reading the "Shared" flag: not checked | help.autodesk.com/cloudhelp/2016/ENU/Revit-API/files/GUID-DC143EB8-43CB-48AB-938E-7ADE3A9D2E63.htm; AD/1cc4fe6c… |
| d4 | Type catalogs (.txt) | PARTLY | A text file named like the family, beside the .rfa; header fields like `Length##length##centimeters`, one row per type. It is a file, not an API object: catalog types that were never loaded are NOT in the project, so the add-in sees only loaded types; the user must send the .txt | help.autodesk.com/cloudhelp/2024/ENU/Revit-Customize/files/GUID-FFA71D72-D4C5-416D-BF65-1757657C3CE9.htm |
| e | System families (walls, floors, roofs) | VERIFIED | "API access to system family editing is not available." What the API gives is the type's layers: `CompoundStructure` "Layers can be accessed via the GetLayers() method". **Ours already covers this layer** (drawn walls / slabs / roofs with layer types, bim-ootb #3970 #3972), and IFC carries the layer sets. Railings, stairs and curtain walls are system families too: route (b) cannot open them; only an oracle run (c) can observe them | same family-documents page; help.autodesk.com/cloudhelp/2016/ENU/Revit-API/files/GUID-93FA05F8-0A12-430E-9988-D0D0595F8AAD.htm |
| f1 | Geometry of each type through the API | PARTLY | Two documented paths: per-element geometry (used by an open-source connector, `Converters/Revit/…/DisplayValueExtractor.cs` in specklesystems/speckle-sharp-connectors, Apache-2.0 [M by code search]) and `CustomExporter` / `IExportContext.OnPolymesh` ("a tessellated polymesh of a 3d face"), which works per VIEW, not per type. Looping `CurrentType` and reading the mesh each time is a2 + f1 combined: plausible, not seen in a primary sample | AD/6a060c37-3225-217e-b150-2eaea3a22c29.htm; github.com/specklesystems/speckle-sharp-connectors |
| f2 | IFC drops the family rules | VERIFIED [M] | In Autodesk's own exporter source, `EditFamily` has **0** hits and `FamilyManager` 1 (a UI file): the exporter never opens a family document. The same search on the open-source connector: `EditFamily` 0 | github.com/Autodesk/revit-ifc (LGPL-2.0), GitHub code search 2026-12-14 |
| f3 | Does Revit's IFC export write door / window lining facts? | PARTLY [M] | The exporter writes `IfcDoorLiningProperties` / `IfcWindowLiningProperties`, but fills them only from family parameters NAMED `LiningDepth`, `LiningThickness`, … (`Source/Revit.IFC.Export/Utility/DoorWindowUtil.cs:257-258`, :561-583); nothing is derived from the geometry. Measured on the public Duplex IFC (a Revit 2011 export): 6 door + 6 window lining entities, **all 12 with every value empty**; 0 panel entities; `Pset_DoorCommon` on 14 doors holds only Reference / IsExternal / FireRating. So: read them when filled, expect them empty | revit-ifc file above; `Duplex_ARC.ifc` grep, 2026-12-14 |
| g1 | Compile the add-in on Linux | PARTLY | Metadata-only reference packages exist on NuGet (`Autodesk.Revit.Sdk.Refs.2026`, MIT, community-made with a reference-assembly tool: 2016–2024 → net48, 2025–2026 → net8.0-windows, 2026.5–2027 → net10.0-windows). .NET documents `EnableWindowsTargeting` "to build Windows apps … on a non-Windows platform", with the note "when the application is ready to be released, it should be built on Windows". `dotnet` is NOT installed on this machine [M]. Not tried | nuget.org/packages/Autodesk.Revit.Sdk.Refs.2026; learn.microsoft.com/en-us/dotnet/core/project-sdk/msbuild-props |
| g2 | Testing | VERIFIED | Needs Revit on Windows: here, a reboot (see "Where Revit runs"). No Revit behaviour can be tested from Linux | — |
| g3 | Licence: reference, do not redistribute | PARTLY | Autodesk's SDK licence text (as mirrored on NuGet by a third party, not read from Autodesk's own download) allows copies "used to develop applications for Autodesk products based on the Revit platform", forbids reverse engineering, and says "You may not use the Software for competitive analysis purposes". Our add-in would hold no Autodesk file (reference at build, Revit supplies the DLL at run). Community packages that bundle the real `RevitAPI.dll` exist: do not use them. **The "competitive analysis" clause and route (c)'s use of Revit's default content are for the owner to read in the real licence: not settled here** [?] | feed.nuget.org/packages/Autodesk.Revit.SDK/1.0.0/License |
| g4 | App Store optional | VERIFIED | Add-ins load from a `.addin` manifest in `%AppData%` or `%ProgramData%\Autodesk\Revit\Addins\<year>\`; "Revit will automatically load addins from newly added .addin manifest files" | help.autodesk.com/cloudhelp/2024/ENU/Revit-API/files/Revit_API_Developers_Guide/Introduction/Add_In_Integration/Revit_API_Revit_API_Developers_Guide_Introduction_Add_In_Integration_Add_in_Registration_html.html |
| g5 | Yearly churn | VERIFIED | ≤ 2024 .NET Framework 4.8; 2025–2026 .NET 8 ("Plugins from prior versions will not work 'as-is'"); 2027 .NET 10. One build per Revit year | blog.autodesk.io/revit-2027-sdk-net-10-api-changes-and-additions/ (search extract); g1 package notes |
| h1 | ODA Revit reader (BimRv) | VERIFIED (price of the Revit extension UNKNOWN) | Membership: Commercial $3,000 first year / $2,250 a year (100-seat limit); Sustaining $7,500 / $4,500 ("Web and SaaS usage permitted"); Founding $37,500 / $18,000 (source code). "Revit files" is an EXTENSION "Available for Sustaining or Founding level"; its own price shows only after picking a plan. Closed, member-only code: cannot sit in an MIT repo, and reads the file without the author's Revit | opendesign.com/pricing |
| h2 | APS Model Derivative / Design Automation | PARTLY | Rated since 2025-12-08 in Flex tokens. From Autodesk pages via search extract: Model Derivative 0.5 token per complex job (Revit / IFC / Navisworks), Automation 2.0 tokens per processing hour; a free monthly allowance, then "suspended until the following month" unless paid; 100-token minimum. The rate chart itself is an image and was not read; one Autodesk page gave 3.0 for Automation. A cloud call with the user's file leaving their machine: against local-first, and metered | aps.autodesk.com/blog/aps-business-model-evolution; autodesk.com/flex |
| h3 | What Qonic uses | UNKNOWN | Public pages say Revit models come in, a Revit re-export updates, and it has "Revit 2027 support"; none says by what mechanism | aecmag.com/bim/qonic-edges-towards-bim-authoring/ |

**The key unknown (row c), in one line:** the API gives the parameters, formulas, types, reference planes, labelled / locked / EQ dimensions and their references; it does NOT give the family editor's own sketch constraints or what an alignment lock joins. So "re-solve the family from its constraints" (planegcs) is not possible in general. "Revit solves, we record" (row c′) needs none of the hidden part.

**F3 revisited (TOP-STUDY refused a Revit plug-in for our no-install minimalism): does "a plug-in in the USER'S Revit" differ?** Partly.
- It holds for the PRODUCT: the page stays no-install; the add-in is optional, runs where a multi-GB native install already is, and hands over an open file. A user without it loses nothing they have today.
- It does not hold for the REPO: a second language (C#), a second toolchain, one build per Revit year, and no test from Linux. `EDITOR_MAINTAINABILITY_STUDY` §13 ("nothing reaches the browser, no TS / bundler / fork") is not broken, but its spirit (one small toolchain) is stretched.
- It fits §STRATEGY: families are still authored in Revit ("no original object making"); we read rules, we do not edit families. It narrows "the true parametry is ours" on one point: for a FAMILY the author's rule becomes the oracle; ours stays for the building's grammar.

### 2. Cost table (builder-hours and owner-side hours; all [E])
**Basis [M], this lane:** one well-specified JS mechanism with its witness = about 1 h first commit → merge (GEOM_WALL 1.1 h, GEOM_PARAM 1.0 h, types 0.9 h); Part IV (count rule + 4 fruits, 7 PRs) ≈ 2.7 h; Part V ≈ 4.5 h for one agent. **Factors applied:** ×1.5 on add-in work (C# the builder can compile at best, never run; every fault costs a reboot cycle to see) · a reboot cycle = the owner's ≈ 30–45 min including the Revit run, during which no builder works [E, not measured: time the first one].

| Route / phase | What it contains | Builder-hours | Owner-side |
|---|---|---|---|
| **(c) calibrate once** | **Recorder** (a dump-everything script run inside Revit: per family the a2–a5 / b1–b4 / d2 facts, each type's mesh, one nudged mesh per driving parameter; a log file read back read-only) 4–6 h [4 mechanisms × 1.0 × 1.5] · **scoring harness** (today's `flex()` on type A to B's size vs Revit's B, by planes and extents, X of N per class, INCONCLUSIVE when a class has no sample) 2–3 h · **convention table + ladder** in `family_flex.js` (evidence → convention → YELLOW; read lining properties when filled) 3–5 h | **9–14 h** | **2–4 h**: 3–5 reboot cycles; choosing the sample set; the licence read (g3) |
| **(b) spike** — one door family end to end | Sidecar format spec 1 h · exporter = the (c) recorder + the vertex ↔ plane binding, packaged as an add-in with a manifest 5–7 h · formula evaluator 1.5 h [one mechanism] · re-solve (plane chain per axis + move bound vertices) 2–3 h [`family_flex.js` is the same map with given planes] · witness against Revit's mesh per type 1 h | **9–12 h** (≈ **4–6 h** if (c) was done first: the recorder is shared) | **3–5 h**: 4–6 reboot cycles |
| **(b) v1** — doors, windows, furniture, railings; formulas, visibility, count | Exporter: visibility, arrays, nested, instance parameters, sweeps / blends / voids 6–8 h · ours: `if / and / or / not`, units, yes/no switching of sub-meshes, count from the label (reuses §1), a recorded-type fallback when the piece layout changes 8–12 h · a dictionary-style sweep, X of N families 3–4 h | **18–25 h** | **8–12 h**: about 8–12 cycles, two Revit years |
| **(b) full** — nested + shared, type catalogs, the long tail | Angular / radial parameters, hosts (face / line based), profiles, curtain panels, adaptive parts, builds for 2023–2027, an installer | **40–70 h**, low confidence: the tail is open-ended | **15–25 h** |
| **(b) upkeep** | One rebuild + re-run per Revit year (g5) | 2–4 h a year | 1–2 h a year |
**Totals:** (c) ≈ 9–14 h + 2–4 h owner · (b) spike ≈ 9–12 h + 3–5 h · (b) through v1 ≈ 27–37 h + 11–17 h · (b) through full ≈ 67–107 h + 26–42 h, then yearly upkeep. Calendar time is set by reboot cycles, not builder-hours.
**Risks:** (1) the share of real families whose behaviour the plane binding cannot express (piece layout changes, voids, angles): [?], and it is exactly what (c)'s score measures; (2) tessellation changing between flexes (row c′); (3) one reboot per fault makes a blind C# loop slow: the recorder must log everything and fail soft; (4) the two licence reads in g3; (5) a no-compile recorder (a script in the scripting tool that ships with Revit) would remove the toolchain for (c): not verified, check on the first cycle [?].

### 3. Roadmap impact (against §ROADMAP-LAYERS and the carry list)
- **Nothing is made obsolete.** Route (a)'s stretch and count rules become two things: the FALLBACK for every IFC-only user, and the thing (c) scores. The ladder, best first: the author's sidecar when present (b) → sibling sizes in the model (F6) → mesh bands / pitch (§0, §1) → IFC lining properties when filled (f3: expect empty) → the class convention (c) → YELLOW default, user switches.
- **What it changes:** "parametric families" moves from "guessed, checked on one sibling pair" (Duplex 0762 → 0864, [M]) to "scored against Revit per class" under (c), and to "the author's rule" under (b). The film claims F12–F16 stand; a new claim needs the score first.
- **The next order does not change:** mirror / split / offset-as-copy, joins for rotated / arc walls, the opened-storey level move, stairs + curtain walls (P7), then the palette list. None of them waits on this. Stairs, railings and curtain walls are SYSTEM families (row e): (b) cannot open them, so P7 gains only from (c)-style oracle runs.
- **Parallel or wait:** parallel as a side lane, but it is paced by reboots and each reboot stops the builders: batch the Revit runs between builder stints. It never takes one of the two builder seats for long.

**Recommendation.** Do (c) first, and treat it as the spike for (b): the recorder is the same code, it needs no user to install anything, it carries no yearly promise, and its output (an accuracy score per class plus a convention table) improves the default for every IFC-only user at once. Then decide (b) on evidence: build the user-side add-in only for the classes where (c) shows the shape-read rule and the convention both miss (expected: families with formulas, visibility switches and counts set by a parameter), and build it as "Revit solves, we record", never as a constraint re-solve, because the constraints themselves are not exposed. Keep the roadmap order as it is; the two licence points in g3 are the owner's to read before the first run.

### 4. For whoever runs Revit (the owner at the dual-boot; the Revit engineer advising)
1. Which Revit year(s) are installed, and is the scripting tool that ships with Revit present (so a script can run with no compile)?
2. In one stock door family, in the family editor: how many elements does the category "Constraints" hold, and of what class is an alignment lock (settles row c)?
3. Set a type's width to a new value twice and export the solid each time: same vertex and triangle count (settles c′'s tessellation risk)?
4. Does the per-type value read work for every parameter of every type (row a6), and what does a formula with `if` look like as text (row a4)?
5. A list of 5–10 stock families per class (door, window, railing, furniture) that are typical of real projects, with their type catalogs (.txt) where they have one.
6. The licence wording for (i) the SDK ("competitive analysis") and (ii) studying the stock content, from the installed product.
7. Send back, on the Windows partition for a read-only mount: the recorder's output folder and its log, untouched.

**Next film idea (owner 2026-12-14): "Breaking into the vault"**, staged after a famous insider-film scene. Our own staging only: no clips and no recreated footage from that film; the narration must make clear the vault opens with the public API, the user's own licence and the user's own files.

> **RVT lane entry point (2026-12-16):** `prompts/RVT_LANE.md` ("resume rvt") — the ordered next work and a map to the §RVT-* sections below.

## §RVT-BRIDGE — W-RVT-BRIDGE spec (2026-12-15). Written before any code. Reader: rvt-rs v0.29.0 (tag, commit 4980cbe), built from source.
**Question:** how much of a real Revit 2025 project does a clean-room reader give, measured against Revit's own IFC export of the same file?
The answer decides "Open .rvt" in Modeller + Viewer (go / no-go table at the end of this section). No code goes into bim-ootb until it is green and the owner says go.

**Inputs.** Pairs (`model.rvt`, `oracle.ifc`), where the oracle is Revit's own export of the same model. Paths are arguments; private sets are never
named in a public file (the run log names files; it stays local). **Reader run:** the pinned build under `bwrap` (no network namespace, input folder
bound read-only, output to `~/.cache/rvt_bridge/runs/`), `rvt-ifc model.rvt -o reader.ifc --diagnostics reader.diag.json`, plus `rvt-info`. (bwrap is refused on this machine: AppArmor restricts unprivileged user namespaces. Isolation is replaced by evidence: the reader runs under `strace`; `§RVT_BRIDGE_NONET` counts network syscalls and `§RVT_BRIDGE_WRITES` lists any path written outside the output folder; both must be 0.)

**What the witness measures** (`scripts/rvt_bridge/w_rvt_bridge.py`, ifcopenshell 0.8.4 reads both files the same way):
1. **Counts per class** (every `IfcProduct` subclass present in either file; spatial elements, openings and ports separate: openings and `IfcDistributionPort` are generated by the exporter with ids of its own, so they are never matched by id but scored per matched host as "same count of ports / openings" — measured 2026-12-15: 0 of 13,281 oracle ports share an id with the reader's): oracle N, reader M. `§RVT_BRIDGE_CLASS`.
2. **Identity:** share of oracle GlobalIds found in the reader file (Revit derives IFC GlobalIds from its element UniqueIds; a reader that does the same
   matches by id). `§RVT_BRIDGE_ID matched=X/N`. If no GlobalId is shared at all, identity falls back to the Revit ElementId that Revit's exporter and the
   reader both write in `Tag` (unique tags only; logged `§RVT_BRIDGE_KEY identity=tag(Revit ElementId)`); with neither, the per-element rows are
   INCONCLUSIVE, never guessed by position. (Measured 2026-12-15: an export made by a later Revit release shared 0 GlobalIds with the reader but
   4,016 of 4,349 element Tags.) IFC2X3 `…StandardCase` classes count as their IFC4 base class.
3. **Per matched element:** same class, and **compatible** class (the oracle's class is the reader's or one of its supertypes, e.g. IfcSanitaryTerminal for IfcFlowTerminal; the verdict uses compatible, both are logged); same type name (`IfcRelDefinesByType` → type `Name`); same storey (containing `IfcBuildingStorey` `Name`);
   same material names (set of `IfcMaterial.Name` through any material select). One `§RVT_BRIDGE_ATTR class=… field=… agree=X/N` per class × field.
4. **Geometry per matched element:** world-space axis-aligned box of each body (ifcopenshell.geom, world coordinates). The two files may sit in different
   frames (internal origin vs shared coordinates): the frame offset = the median of (oracle centre − reader centre) over matched pairs, logged
   `§RVT_BRIDGE_FRAME dx dy dz`, then applied; raw and aligned are both reported. **Turned frames** (a project turned to true north): a rigid fit (turn about the vertical axis + shift)
   of reader box centres onto oracle box centres over matched elements, refit without the worst 10 %, logged `§RVT_BRIDGE_ROT angle_deg`; when the
   turn is ≥ 0.01°, the reader's vertices are re-measured in the oracle's frame before boxes are taken (turning a box would inflate it). Measured
   2026-12-15: one set's frames differ by 28.30°; after the fit the median element-centre distance is 13 mm (3,739 of 3,838 within 0.1 m). Per element the worst of the six face distances `d`:
   **exact** d ≤ 10 mm, **close** ≤ 100 mm, **off** > 100 mm, **none** (no body in one file). **Shape:** a box at the right size passes the box test, so each body's mesh surface area is compared too: `area_ok` = within 2 %. The reader's body kind per element (extrusion / brep /
   tessellated / box-like = 8 vertices) is counted too, because a box that lands within 10 mm is still a box. `§RVT_BRIDGE_GEOM class=… exact close off none`.
5. **Verdict per class:** `X of N` for identity, each attribute, and geometry exact+close. **INCONCLUSIVE** when N = 0 or nothing matched (vacuous).
   Final `§RVT_BRIDGE_VERDICT` per file: the counts, never a bare PASS.

**Self-check (the witness must be able to say WRONG and VACUOUS):** (a) oracle vs itself → every row 100 %, frame offset 0; (b) oracle vs an IFC with
no products → `§RVT_BRIDGE_VACUOUS` and INCONCLUSIVE, exit non-zero; (c) oracle vs its own records with every element moved 0.5 m on X and one class deleted (record-level: it tests the comparison) →
frame offset found = 0.5 m, that class 0 / N, everything else exact; (d) every GlobalId replaced → the Tag fallback matches every unique tag; (e) the reader frame turned 30° and shifted → the fit removes the turn (residual < 0.01°) and every body is exact. A run whose self-check fails is not reported.

**Go / no-go table (filled from the measured run, per class):** a class is GO for "Open .rvt" when identity ≥ 95 %, type + storey ≥ 95 %, and geometry
exact+close ≥ 90 % of the elements the oracle gives a body (elements with no oracle body are not judged; a class with none is "geometry INCONCLUSIVE"), with a real body (not box-like) and area_ok ≥ 90 %, and the same IFC class ≥ 95 %; PARTIAL when identity and attributes pass but geometry does not (useful for schedules / BOM, not
for the view); NO-GO otherwise. These thresholds are the coordinator's default, YELLOW; the owner may change them.

### §RVT-BRIDGE RESULT 2026-12-15 — measured on the team's two local sets (anonymous totals; per-file logs stay in `~/.cache/rvt_bridge/runs/`)
**Witness health first:** self-check OK on all five cases (a–e). Every reader run: `§RVT_BRIDGE_NONET network_syscalls=0`, `§RVT_BRIDGE_WRITES outside_outdir=0`.
- **Set 1:** 7 disciplines (architecture, structure, electrical, 4 MEP), Revit 2025. Each oracle IFC was exported by Revit 25.0.2 one save before
  the .rvt was last saved, so this is a clean pair. Identity by GlobalId. Frames differ only by a shift (turn below 0.005°).
- **Set 2:** architecture + structure, Revit 2025 .rvt. The oracle is a LATER revision exported by Revit 2026.5, so every disagreement here mixes reader
  error with real model change; it is supporting evidence only. 0 GlobalIds were shared, so identity used Revit ElementIds (Tag). Frames are turned 28.28°.
- **Reader cost (native, this laptop):** 2.8–22 s and 0.3–1.6 GB peak for .rvt files of 31–175 MB; the 1.15 GB architecture file took 104 s at **7.4 GB peak**.

| | set 1 (clean pair) | set 2 (later revision) |
|---|---|---|
| elements matched by id (ports / openings excluded) | **9,330 / 10,005 (93 %)** | 6,081 / 6,437 (94 %, by ElementId) |
| bodies within 100 mm (of those the oracle gives a body) | **9,100 / 9,316 (98 %)** | 5,571 / 5,933 (94 %) |
| surface area within 2 % (shape, not just the box) | 7,085 / 9,316 (76 %) | 1,881 / 5,933 (32 %; beams 189 / 3,760) |
| connection ports (exporter-generated, by count) | 13,281 in the oracle vs 6,211 in the reader | — |

**Per class, set 1 (the verdict rule above; thresholds YELLOW):**
- **GO (8):** slabs 414 / 417, columns 244, plates 120, windows 83, duct fittings 180, alarms 8, railings 2, curtain walls + stairs (no oracle body to judge).
- **PARTIAL, the shape is off but id / type / storey hold (5):** pipe fittings (area 8 / 1,148: drawn coarse), walls (area 369 / 509; openings 306 in the reader vs 774 in the oracle),
  doors (51 / 65), light fixtures (163 / 189), stair flights (4 / 8).
- **NO-GO, why:**
  - **type name not recovered:** beams 0 / 189, members 0 / 575, conduit segments 0 / 1,216, conduit fittings 0 / 951. The reader writes no type
    for framing or conduits, only a category name and an element number; roofs 6 / 9.
  - **storey disagrees with Revit's export:** furniture 100 / 132, flow terminals 264 / 293, air terminals 13 / 26, shading devices 24 / 50 (samples: one
    level higher, or no storey). The reader takes the element's own Level ElementId (its diagnostics say so); Revit's exporter puts some
    hosted families on a different storey. Twin rule: Revit's export is the oracle.
  - **class:** 50 shading devices are written as windows; 84 of 575 members written as another class (samples: beams).
  - **not read at all:** valves 0 / 58, element assemblies 0 / 39, grids 0 / 7.
  - **missing elements:** conduit segments / fittings 83–84 %, duct segments 112 / 148, coverings 27 / 35. The reader's diagnostics list the skipped
    records (e.g. 51 windows / doors with an unresolved host in one file).

**Go / no-go for "Open .rvt":**
| Target | Verdict | Why (measured) |
|---|---|---|
| **Viewer, look at the model** (architecture / structure) | **GO-candidate, YELLOW per class** | 93 % of elements by id, 98 % of bodies within 100 mm; the 8 GO classes cover the building fabric. Each class gets the PARTIAL / NO-GO label above on screen. |
| Viewer, MEP | PARTIAL | Pipes and ducts are fine; fittings are coarse (pipe-fitting area 1 %), valves are missing, and half the ports are missing. |
| Viewer, in the browser tab (WASM) | **UNMEASURED: the gate** | The native peak was 7.4 GB on the 1.15 GB file; a tab holds about 3.4–3.8 GB (PERF BUDGET). A WASM run on each file size is the next measurement, never assumed. |
| **Modeller, open and edit by type / level** | **NO-GO now** | The Modeller keys on type and level: framing and conduit types are missing (0 %), and hosted families sit on another storey (50–90 %). |
| Schedules / BOM counts | PARTIAL | ids and types hold for the fabric classes; framing and conduit lines would have no type. |

**Licence / supply chain:** Apache-2.0, clean-room per its CLEANROOM.md, core library `#![forbid(unsafe_code)]`, no network code in `src/`;
pinned v0.29.0 @ 4980cbe, built from source (`cargo build --locked`). Shipping it = the owner's call (unchanged).
**Next, only on the owner's go:** (1) the WASM-in-tab memory measurement per file size (`rvt-wasm`, the 13 bindings); (2) an "Open .rvt" Viewer spike
behind a YELLOW per-class badge, reusing this witness as its gate; (3) report the four reader gaps (framing / conduit types, hosted-family storey,
shading-device class, valves) upstream with diagnostics only, never the buildings (the project invites that in its Discussion #982).

## §RVT-WASM-MEM + §RVT-OPEN-VIEWER — SPEC 2026-12-15 (owner: "Yes" to the in-tab memory measurement, then a small Viewer trial). Written before any code.
### Part 1 — §RVT-WASM-MEM: what one browser tab can read
**Build:** the same pinned reader (v0.29.0 @ 4980cbe), crate `rvt-wasm`, `cargo build --release --locked --target wasm32-unknown-unknown`, then
`wasm-bindgen 0.2.118 --target web` (the version Cargo.lock pins). wasm32 caps linear memory at 4 GB whatever the machine has.
**Harness** (`scripts/rvt_bridge/wasm_mem.mjs`, Playwright, headless Chromium, no GPU): a page on 127.0.0.1 only loads the reader in a Worker,
as a Viewer would. The worker fetches the .rvt from the same local server (private files never leave the machine), then calls
`open_rvt_bytes_with_diagnostics_mode(bytes, "default")` and `js_model_to_ifc_step(model)`.
**Logged per file:** `§RVT_WASM_MEM file_mb= step= wasm_mb= secs=`. `wasm_mb` = `WebAssembly.Memory.buffer.byteLength` after each step; linear memory never
shrinks, so the last value is the high-water mark. Also `peak_rss_mb` = the highest RSS of the Chromium renderer processes, sampled every 200 ms
from /proc, which counts the JS heap and the copies too. `§RVT_WASM_PARITY`: the WASM IFC's IfcProduct count vs the native `rvt-ifc` output of
the same file (they must be equal; a difference means the browser build reads differently). A failure prints its error text: `§RVT_WASM_FAIL`.
**Verdict:** the gate for Part 2 is the largest file size with `peak_rss_mb` ≤ 3,000 (leaves room for the Viewer's own model in a ~3.5 GB tab,
PERF BUDGET; YELLOW). Above it, the Viewer refuses .rvt with a plain message, never a partial model.

**§RVT-WASM-MEM RESULT 2026-12-15** (9 real Revit 2025 files from the two local sets, headless Chromium 1217, no GPU; logs local):
| .rvt size | tab peak RSS | reader's wasm memory | read time | parity with the native reader |
|---|---|---|---|---|
| 30 MB | 689 MB | 410 MB | 8 s | EQUAL (25,632 entities) |
| 50 MB | 1,073 MB | 630 MB | 13 s | EQUAL (52,085) |
| 52 MB | 956 MB | 684 MB | 12 s | EQUAL (6,270) |
| 59 MB | 1,200 MB | 720 MB | 15 s | EQUAL (81,357) |
| 69 MB | 1,471 MB | 896 MB | 20 s | EQUAL (75,264) |
| 118 MB | 2,030 MB | 1,404 MB | 58 s | EQUAL (85,797) |
| 119 MB | 2,044 MB | 1,260 MB | 36 s | EQUAL (113,840) |
| 160 MB | 2,215 MB | 1,698 MB | 54 s | EQUAL (221,137) |
| 1,099 MB | 4,700 MB | 3,467 MB | fails at 6 s: `unreachable` | — (no output) |
- **Parity:** on every file it read, the browser build's IFC equals the native `rvt-ifc` output entity type by entity type (`differing=0`).
- **Ceiling:** the 1.1 GB file stops at ~3.5 GB of wasm memory, the wasm32 4 GB address space every browser has; a setting cannot change it.
- **Gate (YELLOW, coordinator's default per the spec):** `RVT_MAX_BYTES = 167,362,560`, the largest measured pass (2.2 GB peak, under the 3 GB
  budget). Not extrapolated: a file between 160 MB and 1.1 GB may work, it was not measured; the Viewer refuses it and says to export IFC.
- Harness: `scripts/rvt_bridge/wasm_mem.mjs` (RSS from /proc via Playwright `launchServer`: plain `launch()` exposes no pid, the first run read 0).

### Part 2 — §RVT-OPEN-VIEWER: "Open .rvt" trial
- **Off by default** (owner flips it): `viewer.html?rvt=1`. The legal call on shipping the third-party reader stays the owner's; it ships with its
  LICENSE + NOTICE beside it (Apache-2.0 §4).
- **One import route, no new one:** the Open door also accepts `.rvt`. A Worker (`viewer/rvt_worker.js`, lazy: loaded only on a .rvt) converts it
  to IFC4 text, which becomes a `File` handed to the EXISTING `A._openIfcFiles` → `A.importMultiIFC`. Over the Part 1 size gate → refuse with a message.
- **YELLOW per class:** after open, one status line names the classes present in the file whose W-RVT-BRIDGE verdict (set-1 table, shipped as
  `viewer/vendor/rvt/rvt_bridge_classes.json`, anonymous counts) is PARTIAL or NO-GO, with the reason ("doors: shape partial", "beams: no type").
- **§ lines:** `§RVT_OPEN_START name bytes`, `§RVT_OPEN_CONVERT secs ifc_bytes products`, `§RVT_OPEN_YELLOW classes=…`, `§RVT_OPEN_REFUSE reason=…`.
- **Witness W-RVT-OPEN** (local, private files by path from env; never a committed fixture): headless Viewer at `?rvt=1` opens a .rvt → asserts
  `§RVT_OPEN_CONVERT products` = the native reader's product count for that file, then `§OPEN_IFC_DB` (the existing import produced a DB), then
  the opened DB's element count vs the IFC's element count. Without `?rvt=1`, a .rvt must NOT be accepted (the flag is real). INCONCLUSIVE when no file is given.

**§RVT-OPEN-VIEWER RESULT 2026-12-15: built, bim-ootb PR #4049 (off unless `?rvt=1`).** W-RVT-OPEN `verdict=PASS` (local, private files by env):
- **Flag off:** a .rvt is refused (`reason=flag_off`) and never reaches the DB route. **Size gate:** the 1.1 GB file is refused (`reason=size`) and not read.
- **End to end, 30 MB file:** the tab's IFC equals the native reader's (25,633 entities); the existing importer stored 486 elements; the DB holds
  6 of 6 measured classes with the same counts; the YELLOW banner showed after the reload; peak 0.8 GB.
- **End to end, 118 MB file:** EQUAL (85,798 entities); 1,331 of 1,340 measured-class rows in the DB, 14 of 16 classes equal; the 2 others are
  curtain walls 0 / 7 and stairs 0 / 2, bodiless containers whose panels and flights are stored, which the existing importer skips as for any IFC.
  Peak 2.2 GB for conversion and import together. A building already open asks "merge or new" (the existing door); the witness answers New.
- **Boot cost 0:** the 14 MB reader is fetched only when a .rvt is picked and is not precached; boot-weight ratchet PASS; manifest 68/68, order PASS.
- **Owner question open (2026-12-15):** a native "heavy" route for files above the tab gate (native read of the 1.1 GB file: 104 s, 7.4 GB, a
  78 MB IFC out). Recommended: a command-line converter the user runs (.rvt → IFC / Viewer DB), the Viewer's "too large" message pointing to it;
  not a localhost helper (server surface, install promise), not a page-spawned process (browsers forbid it).

## §RVT-VAULT-HELPER — SPEC 2026-12-15 (owner: *"our no install rule is for non RVT case. This is a serious parity objective Nd install exception is warranted. So if option 2 is more user friendly then it is the panel to open the vault."*). Written before any code.
**The rule, recorded:** "no install" holds for everything EXCEPT opening a .rvt. There, a small native helper on the user's own machine is allowed,
because the tab cannot read big models (§RVT-WASM-MEM: a 1.1 GB file stops at the wasm32 4 GB ceiling; natively it reads in 104 s at 7.4 GB).
The page still holds no Autodesk code and uploads nothing anywhere: the helper is the user's own process on the user's own machine.

**What it is: `rvt-vault`**, one native program per OS, built from the same pinned reader (rvt-rs v0.29.0 @ 4980cbe, Apache-2.0) plus ~200 lines
of ours. Source: bim-ootb `tools/rvt-vault/` (Rust; the second toolchain stays in that folder, nothing of it reaches the browser path).
Decided details (coordinator, one line each; the owner switches any):
1. **Listens on 127.0.0.1 only, port 47800** (fixed, so the page can find it; busy → it says so and exits). Never on a LAN address.
2. **Two endpoints, nothing else:** `GET /v1/hello` → `{name, version, reader}`; `POST /v1/convert` (body = the .rvt bytes the user picked in
   the page) → IFC4 text, plus a one-line diagnostics summary header. It never reads a path from a request, never writes a file, keeps nothing.
3. **Origin allow-list:** the Viewer's own origins (GitHub Pages, the OCI dev site, `http://localhost:*`, `http://127.0.0.1:*`); any other
   Origin, or none, → 403. CORS answers only those, plus `Access-Control-Allow-Private-Network: true` on the preflight.
4. **Viewer side, the Vault dialog — SIZE TIERS (owner 2026-12-15: *"Be practical set is 100Mb since it's faster and do for IFC file import
   too. We still non install for most long tail DIY projects. This option is for serious replacement. Mark an above browser limit with extra
   dialog line 'Definitely cannot hide in vault. Install local instrument.'"*):**
   | file | ≤ 100 MB | 100 MB < size ≤ browser limit | above the browser limit |
   |---|---|---|---|
   | .rvt (browser limit 167,362,560 B, §RVT-WASM-MEM) | the tab, no dialog | dialog: install the local instrument (faster) · **Continue in browser** | dialog + the line *"Definitely cannot hide in vault. Install local instrument."*, no browser option |
   | .ifc (browser limit 900 MB, the existing §OPEN_IFC_WASM_RISK / §KUL009 threshold) | the existing import, no dialog | same dialog · Continue in browser | same, + the line; the browser no longer imports a PARTIAL model above it |
   Helper already running (`/v1/hello` answers in 300 ms) → a .rvt over 100 MB goes to it with no dialog. The dialog's **Install** shows how
   to get and start the helper, then polls `/v1/hello` every 2 s and continues by itself when it answers (the user does not pick the file
   again). Stage 1: the helper converts .rvt only; an .ifc over 100 MB still imports in the browser after the dialog (Continue), and above
   900 MB waits for Stage 2 (the helper writes the Viewer DB itself and serves its geometry by range requests: boxes until loaded).
   The YELLOW per-class banner is the same either way. **The dialog stays behind `?rvt=1` until the helper ships** (coordinator: otherwise it
   would point real users at an install that does not exist yet); the owner flips both together.
5. **Install v1 = run one file:** the user downloads `rvt-vault` for their OS and runs it; no service, no auto-start, no updater (later, on ask).
   Binaries are built by CI from the pinned tag; their SHA-256 is printed on the panel.
**§ lines:** helper: `§VAULT_LISTEN port`, `§VAULT_CONVERT bytes secs ifc_bytes entities`, `§VAULT_REFUSE origin=…`; page: `§RVT_OPEN_ROUTE
via=helper|tab|refuse`, `§VAULT_PANEL shown reason=…`.
**Witness W-RVT-VAULT** (local, private files by env): (a) helper up, page on a localhost origin opens the 1.1 GB file → via=helper, IFC equal to
`rvt-ifc` (entity histogram), existing import done, DB rows per class, YELLOW after reload, tab peak RSS logged; (b) wrong Origin → 403, no body
read; (c) any other path or method → 404; (d) helper stopped → a ≤ 100 MB file opens in the tab with no dialog; 100–160 MB shows the dialog with Continue; above 160 MB shows the
dialog with the extra line and no Continue; (e) the same three tiers for .ifc at 100 MB / 900 MB. Unknown until measured on the real site: the browser's local-network permission prompt when an https page calls 127.0.0.1 [?] —
the first live trial records what Chrome / Edge / Firefox / Safari show.

## §RVT-PARAM-CENSUS 2026-12-15 — do the .rvt's family parameters push the needle? (owner: "Yes if it pushes the needle on our Revit quest", after an outside review proposed family depth)
**Method** (recorded AFTER the first exploratory run, not before: a spec-first slip, named here): `rvt-ifc --revit-property-sets` (the pinned
reader writes each element's and its type's saved Revit parameters, one set per parameter group) on the two local sets' architecture files;
for every door and window matched to Revit's own IFC export (GlobalId, else Revit ElementId; openings and ports excluded from the id table:
a first run mismatched, because the reader gives an opening its host door's id): count the parameters and yes/no switches per element; test
whether a parameter's value equals Revit's OverallWidth / OverallHeight (≤ 1 mm); test the reader's own IfcDoor / IfcWindow OverallWidth /
OverallHeight against Revit's (each file's unit scale; a first run assumed mm and read 0 / 80 wrongly).
**Outside review fact-checked:** "rvt-rs has not walked the parameter table": WRONG (it reads family parameter definitions and slots, RE-207,
and every element's saved parameters). "mitcad-rvt" as a clean-room reference: NOT FOUND (search 2026-12-15; `ParamElemFamily` is a name in
rvt-rs's own code); not to be studied or cited without a URL and a licence. "Families ~40 % → 60–70 %": unsourced.
**Result:**
| | set 1 (clean pair) | set 2 (later revision) |
|---|---|---|
| doors / windows carrying family parameters | 65 / 65 · 83 / 83 | 80 / 81 · 0 / 2 |
| parameters per door (median) · yes/no switches | 18 · 1 | 30 · 3 |
| what they hold (examples) | frame width and thickness, panel width / height / thickness, door width / height, handle position, visibility switches | top / bottom / lock / intermediate rail widths, stile, mullion, frame width and projection, top panel height |
| Revit's own IFC export of the same doors | none of these (Pset_DoorCommon: Reference, IsExternal; a set named after the type) | same |
| a parameter equal to Revit's overall width / height | windows 82 / 83, doors 13 / 65 (only where the author stored it in a named parameter) | 0 / 81 |
| the reader's own OverallWidth / OverallHeight equal to Revit's | **65 / 65 doors, 83 / 83 windows** | 59 / 80 doors (16 without one, 5 differ: mixed with revision changes), 2 / 2 windows |
**Not read:** Revit's BUILT-IN Width / Height type parameters (absent on every door whose size is not in a named parameter), and formulas
(no text, no evaluated value: the reader says so). Upstream report candidate, diagnostics only, never the building.
**Verdict: it moves the needle, on the part the IFC route can never reach.** The .rvt gives each door / window family's own dimension
parameters and switches (frame, rails, stiles, panels), which Revit's IFC export drops; overall size is already exact from the reader's IFC
(clean pair 148 / 148). For the Modeller: these become the top rung of the family ladder for a .rvt-opened model ("the author's own parameter
values" above sibling sizes / shape bands / convention / YELLOW), so resizing a door reads its real frame and rail widths instead of guessing
them from the mesh. Not built; next on the owner's go. Formulas stay a separate, larger item, only if the held-out census shows they matter.

## §RVT-4D5D-CENSUS 2026-12-15 — what 4D / 5D data can a .rvt give the DB? (owner: *"test what 4/5D metadata it can extract and set into the DB. Find any RVT that has such first"* → *"Return the verdict first if this solves the elusive 4D construction schedule hell of hanging items. It should also help our IFC only model to have any proper rules that RVT may possess. Advice if such assumptions are not true."*)
**Method:** the pinned reader's element dump (`rvt-elements`) per file; `scripts/rvt_bridge/w_rvt_4d5d_census.py` counts Revit built-in parameters by
id (ids from RvtIO's BuiltInParameter table: PHASE_CREATED −1012100, PHASE_DEMOLISHED −1012101, workset −1002053, ALL_MODEL_COST −1001205,
UNIFORMAT_CODE −1002500, OMNICLASS −1002502, KEYNOTE −1140422, computed area / volume / length) + the relation fields the reader decodes.
16 files: set 1 (8, Revit 2025), set 2 (7, the 1.1 GB architecture included: 82 s, 7.4 GB), and the two MIT public files (magnetar-io). Counts
only; logs local `~/.cache/rvt_bridge/runs/4d5d/`, `public/magnetar/`.
**Result:**
| data | found | worth for 4D / 5D |
|---|---|---|
| **phase created** | 12 of 16 files carry it; **every one has exactly ONE distinct phase**; structural / several MEP files carry none | **none**: no sequence in any file |
| phase demolished | 0 elements in all 16 | none |
| workset | 0 | none |
| **cost** | the field on materials / types in most files; **0 non-zero values in all 16** | none |
| Uniformat code | floor types only (set-1 arch 150, set-2 structure 32, set-2 arch 9) | thin: one code per file mostly |
| **keynote** | sparse, except set-2 architecture: **458 elements, 54 distinct keynotes**; set-2 mech 48 / 29 | the one usable 5D key (keynote → specification / cost item), where the author used it |
| computed area / volume / length | not stored (Revit computes them on demand) | ours from geometry already |
| **level binding** | 1,426 elements (set-1 arch: walls, floors, windows, furniture) | the correct storey (Revit's own IFC moves 50–90 % of hosted families to another storey, §RVT-BRIDGE) |
| **base / top level constraints** | 280 walls + all 117 columns (set-1 arch); structure files: every column | spans level A → level B: an ordering rule |
| wall tops joined / roofs cutting wall tops | 406 walls / 9 roofs | roof after the walls under it |
| wall-to-wall joins | ~170 each end | adjacency |
| hosts | doors / windows only (157) | IFC has them already (fills) |
| **beam centre lines** | 745 / 764 and 3,780 / 3,810 framing members, exact start / end points | a support relation can be COMPUTED (beam end on a column's footprint); none is STORED |
**Verdict (owner's question):** the .rvt does NOT hold a construction schedule (one phase everywhere, no sequence parameters) and does NOT store
gravity support ("this beam rests on that column" is not a field). It DOES hold the skeleton IFC lacks: true level / storey binding, base-top
level spans for walls and columns, roof-to-wall-top cuts, and exact beam centre lines. So it can fix the hanging items whose cause is a wrong
storey or an unknown span, and it can serve as the REFEREE for our IFC-side 4D inference on a model that has both (set 1: .rvt + Revit's IFC).
Rules transferred to IFC-only models must pass the held-out-building rule (adopted 2026-12-15) before use; most of these are ordinary building
logic, so the expected gain is the referee more than new rules. 5D: only keynotes, where authors use them. Not measured: an analytical
structural model, and any shared "construction sequence" parameter a contractor model may add (none in these 16).
**Next (spec before code; read `prompts/4D_MODEL_INTEGRITY.md` §I ownership table FIRST, per the PRIMAL LAW):** on set 1, run the shipped 4D
pipeline on the IFC (cached run if one exists), list its hanging items with the owner function's own `§` lines, and count how many the .rvt's
level spans / roof cuts / beam lines confirm or would correct. Only that count decides whether a "from .rvt" rung enters the 4D ladder.

## §RVT-WRITEBACK-STUDY 2026-12-15 — writing back to .rvt: the round-trip killer (owner: *"If write back rvt is also important round trip killer, proceed its research. We can clean room under FOSS objective under US law for interoperability and we have license in our RVT files."*) · status: STUDY, nothing built
**Measured / read here** (local clone of rvt-rs v0.29.0; web pages 2026-12-15; tags as in §REVIT-VAULT-STUDY):
| # | Fact | Status | Source |
|---|---|---|---|
| w1 | rvt-rs writes TODAY at the container level only: byte-exact copy, and replacing whole named streams (re-gzipped, framing kept), GUID / history preserved; "13/13 streams byte-preserving" on its family corpus | VERIFIED [code] | `src/writer.rs` header; `docs/evidence.md` row "Stream-level modifying writer" |
| w2 | Field-level semantic writing (e.g. "wall height = 3000") is NOT built and deliberately GATED: "Do not ship a stable user-facing semantic write API until … a written file can be shown to open in Revit"; any prototype behind `experimental-semantic-write` | VERIFIED [code] | `docs/decisions/ADR-002-semantic-write-api-gate.md` (Accepted 2026-04-25) |
| w3 | rvt-rs already has the per-field symmetric pieces it would need: `walker::write_field_by_type` / `encode_instance`, proven byte-exact against the reader by `round_trip::verify_instance_round_trip` | VERIFIED [code], scope per class UNKNOWN | `src/round_trip.rs` |
| w4 | A commercial writer exists: ODA BimRv saves .rvt / .rfa (full or incremental save), but only in the LATEST supported version; re-save for 2015+; creates simple elements; members-only licence (§REVIT-VAULT-STUDY h1: $3,000–$37,500 a year, the Revit extension priced separately) | PARTLY (2023 docs) | docs.intellicad.org/files/oda/2023_10/oda_bimrv_docs/bimrv_incremental_saving.html · opendesign.com/faq/bimrv |
| w5 | The public-API route exists and is what connectors do: Speckle's Revit connector "Update" mode modifies existing elements in place keyed on applicationId (keeps ElementIds, dimensions); its forum reports duplicates instead of updates in some round trips | PARTLY (docs + forum) | docs.speckle.systems/legacy/user/revit/receiving-models · speckle.community threads |
| w6 | US law (secondary sources, NOT legal advice; the owner / counsel decides): reverse engineering for interoperability has been held fair use (Sega v. Accolade, 9th Cir. 1992; Sony v. Connectix, 9th Cir. 2000); 17 U.S.C. §1201(f) permits circumvention for interoperability; BUT a contract term barring reverse engineering was enforced in Bowers v. Baystate (Fed. Cir.; citation given two ways in the sources: verify). So the EULA of the Revit the TEST files come from is the open point, not copyright | PARTLY | copyright.gov fair-use summary (Sega); EFF-hosted briefs (Blizzard v. bnetd, Bowers amicus) |
**Three routes:**
- **(A) Clean-room binary write** (extend rvt-rs's gated semantic writer, upstream, Apache-2.0): our Modeller's change → the exact field bytes in the
  element's partition record → a new .rvt. The only route with no Revit anywhere. Risk is the user's model: a wrong byte = a file Revit refuses or,
  worse, opens subtly wrong (history, element tables, checksums, join / host references). Every edit kind needs Revit itself as the oracle (open the
  written file, read the value back), which is exactly rvt-rs's own ADR-002 gate. Size: research-grade, open-ended; one field kind at a time.
- **(B) Change file + a Revit add-in that applies it** (public Revit API, no reverse engineering at all): our side writes a change set keyed on
  Revit UniqueId (parameter values, moves, new walls / doors by type); the add-in in the partner's Revit applies it in one transaction, Revit writes
  its own file. Round trip for the common case "our user edits, a Revit-using partner receives a native .rvt". Prior art w5 shows the hard part is
  identity (update, not duplicate): we have it, since the reader gives every element's UniqueId-based GlobalId and ElementId (W-RVT-BRIDGE 93 %).
  Costs as §REVIT-VAULT-STUDY (b): C#, one build per Revit year, testing needs Revit (the owner's Windows partition).
- **(C) ODA BimRv**: closed, paid, latest-version-only save; cannot sit in the MIT repo; only as a separate commercial instrument. Not recommended.
**Recommendation (coordinator):** both A and B, because they answer different users: **B first** (safe, buildable, legally clean, serves every team
that still has one Revit seat), **A as a measured research track** gated exactly as ADR-002, contributed UPSTREAM to rvt-rs rather than forked:
1. A0, the smallest experiment: change ONE text parameter (an element's Mark) through stream-level patching with a clean-room field encoder on a
   PUBLIC or team .rvt; the owner opens the written file in Revit (Windows partition) and reports: opens? value shown? anything else changed?
   (The read-back can be ours: re-read the written file with the reader and diff every element.) A1 = one numeric family parameter (a door's frame
   width, §RVT-PARAM-CENSUS), A2 = a move. Stop at the first kind Revit refuses and report why, never ship a file Revit has not opened.
2. Clean-room discipline for A: observation notes (what changed in the bytes when Revit saved a known edit) are written as a spec by one side and
   implemented from the spec; no Autodesk binary is disassembled; the test files are the team's own, saved by its licensed Revit. **The open point
   for the owner / counsel is the Revit EULA's reverse-engineering clause for the act of saving test files and comparing them** (w6), not the
   copyright law. **DECIDED 2026-12-16 by the owner: proceed under interoperability, the licensed user's prerogative (RVT_LANE.md decision 6).**
**A0 SET-UP, measured 2026-12-15 (owner go; local files only, values stay in `~/.cache/rvt_bridge/runs/a0/`):**
- **Target chosen:** a MATERIAL's Mark (6 characters), one of 133 Mark values and 496 text values that occur EXACTLY ONCE (UTF-16LE) across all
  of one team file's decompressed streams, so the edit cannot land in the wrong place. (On doors / walls the reader surfaced no Mark: empty in
  that model.) It lives in the bulk partition stream (95.6 MB stored, 560 MB decompressed).
- **Container measured:** a 44-byte header (u32s: 9, 0, 913, …, 4, 506, 18112, 122762, 101, 0: meanings partly in rvt-rs's own reconnaissance
  notes, F7 / F8), then gzip chunks of ~128 KB decompressed each, separated by **32-byte blocks** (very likely a per-chunk header: sizes and / or
  a checksum [?]). A naive magic-byte scan recovered 401 of 560 MB: some chunks start differently, so the chunk table must be read, not guessed.
- **So A0 = three steps, in order:** (1) decode the 32-byte block (compare its fields with each chunk's stored / inflated sizes; look for a
  CRC / Adler of the chunk); (2) re-compress ONLY the chunk holding the Mark, same-length text, and rewrite its 32-byte block (and the 44-byte
  header if a total changes); write through rvt-rs `writer::write_with_patches` (Verbatim framing for this stream); (3) our own check first: the
  reader re-reads the written file, every element identical except that one Mark (element-by-element diff), then the owner's Revit session:
  opens? Mark shows the new value? Revit's own "Audit" on open clean? Saved by Revit again → which streams changed? Only then A1.
**A0 STEP 1 MEASURED 2026-12-15 (one team file's bulk partition, 95.6 MB stored; scripts + logs local in `~/.cache/rvt_bridge/runs/a0/`
`a0_walk2.log`, `a0_map.log`; anonymous numbers only):**
- The stream = a 12-byte header (u32: 9, 0, 913) then, before a gzip member, a 32-byte block of 8 u32. Found by its constant fields (w2 = 4, w6 = 101,
  w7 = 0): 1,333 blocks. Measured on them: **w4 = the member's stored bytes + 8** (all 191 spans that hold exactly one regular member); **the
  inflated size = w5 + 16 × w3** (1,170 of 1,333; = the trailer's ISIZE on 1,257: so w3 counts 16-byte records); hi16(w0) = lo16 of the previous
  block's w4 (a back link, 241 of 1,332 consecutive found pairs); **no field is a checksum** (0 of 1,333 hold the CRC32). The CRC32 + ISIZE are in
  each member's own gzip trailer, correct on 5,129 members.
- **Not uniform:** 1,067 spans inflate to MORE than their trailer's ISIZE (e.g. 134,370 vs 130,978) and 75 do not inflate from the block's position;
  only 1,333 blocks carry the constant fields while the reader inflates 6,537 members. A plain magic scan finds 6,050 members (511.9 MB) against
  the reader's 6,537 (560.2 MB), so a candidate's offset in the reader's dump CANNOT yet be mapped to its member.
- **Decision for A0 (coordinator):** the SAME-LENGTH patch. Re-deflate the edited member to exactly its stored byte count (zlib level / strategy /
  empty stored blocks to pad) and rewrite only its DEFLATE bytes + its trailer CRC32; then no 32-byte block, no header and no stream length changes,
  so none of the unknown fields above is touched. Only on a REGULAR member.
- **Next A0 step:** a probe in the local rvt-rs clone that prints the reader's own member list (offset, consumed, inflated length;
  `compression.rs` `inflate_all_members_with_limits` already computes it) → map each of the 496 one-off values to its member → pick one in a regular
  member → same-length patch → `writer::write_with_patches` → our reader diff (only that value changed) → then the owner's Revit session.
**A0 ⛔ BLOCKED 2026-12-15 (late) — the page trailer, not the 32-byte block, is the wall.** The partition is CHECKSUM-PAGED: every 65,249 stored
bytes = 64,896 payload + a **353-byte trailer** (rvt-rs `compression.rs` `REVIT_STORED_PAGE_BYTES`, after Discussion #112 / reviter / ODA
`PagedStreamImplReader<…, 65249>`); this file: 1,464 full pages + 38,126. That trailer is exactly the 353 bytes inside every "irregular" member
above (18,284 − 17,931 = 353): a member that crosses a page boundary carries one. **rvt-rs's own writer refuses** any patch whose stream spans a page:
"Revit ends each page of this stream with a 353-byte checksum rvt-rs cannot compute" (`writer.rs:188-215`). Measured here: the trailer holds no
CRC32 / Adler-32 / MD5 / SHA-1 / SHA-256 of its payload (0 of 40 pages, both byte orders), and its bytes look random (185–204 distinct of 353, as
random bytes give): an error-correcting code is likely [?]. So Route A cannot write ANY element data (all of it lives in multi-page streams) until
that trailer is computed. **The one cheap, decisive test for the owner's Revit session (~5 min, on a COPY):** change one payload byte of one page,
leave its trailer, open in Revit: (a) opens showing the change → the trailer is not checked, A0 proceeds; (b) opens with the byte silently put
back → it is an ECC that Revit uses to repair, our edit would be undone; (c) refuses / audit error → the trailer must be computed (research,
upstream). Route B is unaffected and stays the critical path.
**A0 BYTE-PATTERN PAIR 2026-12-15 (owner: *"Can we avoid .Net check by comparing its format byte pattern between the rvt files?"*): the team's
architecture .rvt and its Revit backup `.0001.rvt` (two consecutive saves), every checksum-paged stream, logs local `~/.cache/rvt_bridge/runs/a0/pair/`:**
- **The trailer is DETERMINISTIC:** 1,851 page payloads occur in both saves at the same stream + position, and their trailers are identical in
  **1,851 of 1,851**: no per-save salt, time or random bytes. So it is a computable function of the page (and maybe its position: no payload
  repeats at another position, so that is untested). Trailer byte 0 never changed; bytes 1–352 change together.
- **Save identity:** BasicFileInfo "Unique Document GUID" differs between the two saves and "Unique Document Increments" goes 345 → 346, so the
  B2b whole-file guard is sound on the .rvt side (the Revit API name that reports it is still [?]).
- **Not yet decodable from these files:** only 6 pages changed between the saves, each rewritten almost whole (54,641–64,700 bytes), so the files
  do not show how ONE small change moves the trailer. What would: **two saves that differ by one tiny known edit** (e.g. one Mark changed, saved;
  changed back, saved). A pair like that lets a GF(2)-linearity test (an ECC parity is linear: T(a) ⊕ T(b) depends only on a ⊕ b) and a fit,
  with no .NET and no add-in: it needs Revit only to open, edit, save. Same owner session as the 5-min test above.
- **Answer to the owner:** byte comparison CAN replace the add-in for Route A (that is how Route A would be built), but only once the trailer is
  computed; for Route B, Revit itself writes the file, and the add-in (.NET) is the only public way to ask it to. RvtDelta.Core (B7) is written and
  COMPILES (net8.0, warnings as errors), bim-ootb branch `feat/rvtdelta-addin-core` (pushed, no PR); its witness W-RVTDELTA-CORE is next.
- **Owner, same day: *"Or sandbox an item round to modeller canvas to be correct? … by coming out correct isn't attributable?"*** — the sandbox round
  trip (.rvt → Modeller canvas → edit → write → our reader → canvas, element-by-element diff) is A0 step 3 and stays the FIRST check: it proves our
  edit changed exactly the intended bytes and nothing else. It cannot prove Revit accepts the file, because our reader STRIPS the 353-byte trailers
  without checking them: a stale trailer reads back "correct", so a green round trip there is attributable to the reader's tolerance, not to the
  file's validity (circular for exactly the part we cannot compute). Escape tried: a value in a ONE-page stream (< 65,249 bytes stored: no trailer,
  rvt-rs's writer allows it). Measured: 0 of the 496 one-off values are in one: 488 in the 95.6 MB partition, 8 in partitions of 168 KB–1 MB. A
  tiny owner-made .rvt (new project, one element, one Mark) MAY have single-page partitions [?]: then the round trip + one Revit open is a full A0.
**Nothing built.** Next on the owner's go: B's spec (change-file format + add-in scope), and the A0 experiment (needs one Revit session on the
Windows partition, ~30–45 min of the owner's time).

## §RVT-PAGE-HANDLER — SPEC 2026-12-15 (owner: *"We have to decide such a handler then."* → *"Yes just that I wanna avoid the hassle of reporting to windows Revit and also I am away. If code can do it I think as ability to open it back must be proof it's ok."*)
**The rule (owner's go):** ONE handler owns the page check bytes of every checksum-paged stream. It never writes a page whose check bytes it cannot
produce, and the proof of a written .rvt is OUR OWN re-open, with no Windows Revit. To make that proof non-circular, the re-open must CHECK every
page's check bytes with the same codec, not strip them unchecked as rvt-rs and our reader do today (a stale trailer would otherwise read back "correct").
**The codec is now computed by code, MEASURED 2026-12-15 (W-RVT-PAGE-CODEC, `scripts/rvt_bridge/w_rvt_page_codec.py`):**
- Source of the layout: RvtIO `PageCodec.cs` (MIT, (c) 2026 mahach666), as described in reviter `docs/rvt-writing.md` / `page-codec.ts`
  ("353 Hamming check bytes per 64,896-byte page"). Our encoder is written from that description, not copied: the page as a little-endian bit
  string; 519,168 payload bits + 12 zero bits = 255 interleaved lanes (bit k → lane k mod 255) of 2,036 data bits; each lane a cyclic Hamming
  (2047, 2036) code, generator y^11 + y^9 + 1; trailer = 12 zero bits + 2,805 parity bits + 7 zero bits. Of the 4 bit-order variants, exactly one
  reproduces Revit (data bits fed last-first, parity bits low-first).
- **Result: 9,662 of 9,662 non-last full pages reproduced byte for byte** (of 9,663 full-size pages; corrected 2026-12-15 from "9,663 of 9,663", an arithmetic slip caught by the Part VII film builder: the per-file counts sum to 9,662), on all 8 Revit 2025 files of set 1 (both saves of the architecture model:
  1,858 / 1,858 and 1,857 / 1,857; the other six: 1,087, 474, 943, 828, 794, 1,821 of 1,822). The one miss is a stream's LAST page (that stream
  ends exactly on a page boundary, 4 × 65,249 bytes): the last page has its own code (RvtIO: short-tail codes / odd lane count + 2 slack bytes),
  NOT built yet. RED: one flipped payload bit → the codec disagrees with the stored trailer (the check can say WRONG).
- **Corrections this makes:** the trailer is no longer "a checksum nobody can compute" (rvt-rs `writer.rs:188`): it is computable, and Route A is
  unblocked for edits inside non-last pages. A ONE-page stream is NOT trailer-free (RvtIO: the last page is "a shorter code word"), so the
  earlier "single-page escape" line below is withdrawn. Prior art to credit and to compare against before building further: RvtIO (.NET, MIT)
  and reviter already WRITE edited .rvt files (reviter: `PROJECT_NAME` on 4 files, accepted by RvtIO's `save-as --check`).
**Build order (code only, each spec → RED → build → witness):** (1) the last-page codes, until every page of all 8 files re-encodes;
(2) the checking re-open (verify every page, report the first bad one); (3) A0: one value in a non-last page, same-length re-deflate, page bytes
re-encoded, written through our own container patch; proof = the checking re-open + the element-by-element reader diff (only that value changed).
Revit opening it stays optional evidence, never a gate (owner).
**§RVT-PAGE-HANDLER RESULT 2026-12-15 (owner: *"Agree, proceed as you planned"*) — steps 1–3 BUILT and witnessed, code only, no Revit, no .NET:**
- **Step 1+2, `scripts/rvt_bridge/rvt_pages.py`** (port of RvtIO `PageCodec.cs`, MIT notice kept: seal / verify / encode / strip, full pages AND
  the six short last-page codes + odd lane counts). **W-RVT-PAGES-VERIFY: 423 of 423 paged streams verify on all 8 set-1 files** (last pages
  included); RED: one flipped bit caught on 3 / 3 full pages and 3 / 3 last pages. With the check bytes stripped first, the bulk partition is
  **6,537 members, 560,222,986 bytes = the reader's dump exactly, every CRC32 + ISIZE right**: the earlier "irregular members" were ALL page
  check bytes inside members, nothing else.
- **Step 3, A0 = one value written back** (`scripts/rvt_bridge/a0/`): one 6-character Material text value, last character changed (same UTF-16
  length), in member 227. Revit's compressor is not zlib (no level reproduces its bytes), so the member is re-deflated to EXACTLY its stored length
  (zlib level 9 + one byte-exact stored block, a standard DEFLATE stream); new gzip CRC32; only pages 69–70 re-sealed; same-length stream patched
  into a COPY of the .rvt (original untouched; `~/.cache/rvt_bridge/runs/a0/edit/`). **W-RVT-A0 (the checking re-open) 5 / 5 PASS:** V1 78 / 78
  paged streams verify · V2 only `Partitions/266` changed of 83 streams · V3 the inflated stream differs in 1 byte, inside the planned value ·
  V4 6,537 / 6,537 member CRCs right · V5 the pinned reader's element dump: 1,948 elements, ONLY element 423 differs, the new value read back.
  **RED:** the same edit with the OLD seals → `bad-page 69` (the re-open is not circular).
- **What our code does NOT check (stated, not hidden):** the record layer inside a member — RvtIO / reviter walk every record and check Adler-32s
  (channels 102, 103) and empty an edited block's `SignatureMarker`; whether either applies to this material record is unmeasured [?]. The
  independent check is RvtIO's own strict read (`rvtio … --strict`, exit 6 on a checksum mismatch) — its build needs NuGet downloads, refused by
  the session's permission gate 2026-12-15: one owner approval runs it. Revit opening the file stays optional evidence (owner's rule).
- **INDEPENDENT CHECK RAN 2026-12-15 (owner-approved: .NET 10 SDK + RvtIO built from source @14db78c, no prebuilt binaries, network = one local
  AF_UNIX socket only): `rvtio save-as <copy> --check`** — on the source: save-as / paged-stream-rewrite / partition-record-rewrite all supported;
  on A0 v1: pages + framing accepted, **record layer REFUSED: "mismatched Adler-32 checksum on channel 102, owner 423"** — exactly the gap stated
  above, found by the second implementation, not by ours (our checks were scope-blind to the record layer). Record framing (RvtIO
  `PartitionFraming.RecordSequence.cs`): channels ≠ 101 = owner id (8 bytes) + u32 Adler-32 of the body + u32 size + body + u32 size; the stored
  Adler-32 matched a standard Adler-32 of the original body (14,821 bytes). **A0 v2 (`a0/a0_edit2.py`): the value AND its record's Adler-32**,
  same member 227, pages 69–70 re-sealed. W-RVT-A0 on v2: **5 / 5 PASS**, 4 inflated bytes differ, all inside the two planned ranges.
  **RvtIO's check on v2: ACCEPTED on all three layers** (save-as / paged-stream-rewrite / partition-record-rewrite: supported; network = the one local
  AF_UNIX socket). **A0 is DONE under the owner's rule:** one value written back by our code, proven by our checking re-open AND by a second,
  independent implementation. Revit opening it stays optional evidence. Not claimed: any value kind other than a same-length text in a non-last page.
- **Prior art (credit in docs and film):** RvtIO (MIT, mahach666) already writes verified parameter edits (`rvtio set-parameter`, 2020–2027
  local projects) and reviter ports it; ours is the page layer + a one-value proof, not a new writer. Using RvtIO as the write engine for
  parameter hand-back is an open owner decision.

## §RVT-ROUNDTRIP-B — SPEC 2026-12-15: the change file + the Revit add-in that applies it (owner go, relaying an outside review: *"Go ahead with Route B's spec (change-file format with provenance, exact-id-only application, and a defined rule for the 7% id mismatches) and set up the A0 test"*). Written before any code.
**Goal:** our user edits a model opened from a .rvt; a partner who has Revit receives the SAME .rvt changed by Revit itself: updated, never
duplicated. Revit writes the file (public API, no reverse engineering); we only say what changed and prove where it came from.

### B1. The change file `<model>.rvtdelta.json` (one per hand-back; text, diffable, schema-versioned)
```
{ "format": "bimootb.rvtdelta", "version": 1,
  "source": { "sha256": "<the .rvt the reader read>", "revit": 2025, "file_guid": "<BasicFileInfo GUID>", "saved": "<last-saved stamp>",
              "reader": "rvt-rs 0.29.0 @ 4980cbe", "read_at": "…" },
  "made": { "by": "<user>", "at": "…", "app": "BIM OOTB Modeller <version>" },
  "ops": [ … ], "not_applied_here": [ … ] }
```
**Op kinds (v1, nothing else):** `set_param` (one parameter of one element), `move` (one element's location by a vector), `create` (one wall / door
/ window / slab of an existing Revit TYPE, by type UniqueId), `delete` (one element). Every op carries:
- `target`: `{ unique_id, element_id, category, class }` (absent for `create`; `create` carries `type_unique_id` and, for a hosted part, `host_unique_id`);
- `expect` (the precondition): the value / location / type the reader saw, so a model changed since it was read is detected, not overwritten;
- `value` in SI units with its kind (`length_m`, `angle_rad`, `text`, `int`, `bool`, `elem_ref`);
- `provenance`: where `expect` came from: `{ source: "rvt_element_record" | "rvt_saved_parameter" | "rvt_type_parameter", stream, offset,
  reader_confidence }`, and for `create` the user action that made it (`modeller:<tool>`).
### B2. EXACT-ID-ONLY application (the rule that prevents Speckle's duplicate-instead-of-update)
1. An op targets an element ONLY by its Revit **UniqueId**, as the reader read it from that element's own record. `element_id` is a cross-check
   only (ElementIds can change under worksharing / copy); a mismatch between the two is reported, and the op is skipped.
2. Before applying, the add-in checks in order: the document's file GUID == `source.file_guid` (else refuse the whole file); the target exists;
   its category == `target.category`; the current value / location == `expect` (tolerance: 0.5 mm, 0.01°, exact text). Any failure → the op is
   SKIPPED and reported with its reason. **It never falls back to "find something similar", and never creates an element in place of an
   update that failed.**
3. One TransactionGroup; each op in its own sub-transaction (one failure rolls back that op only); an `--all-or-nothing` switch rolls back all.
4. The add-in writes `<model>.rvtdelta.result.json`: per op `applied | skipped(reason) | failed(Revit message)`, and for `create` the new element's
   UniqueId and ElementId, so the next read keys on them (the loop closes).
### B3. The 7 % rule (measured 2026-12-15 on the clean pair, §RVT-BRIDGE RESULT)
- **(a) Revit elements the reader does not produce: 675 of 10,005 (6.7 %)**, all of them MISSING, not mis-identified: conduit segments + fittings
  428, pipe segments 67, valves 58, element assemblies 39, duct segments 36, proxies 29, coverings 8, grids 7, slabs 3. They are not in our model,
  so no op can target them: they stay exactly as Revit has them. The danger is a user ADDING one that already exists (a valve the reader did not
  show). Rule: a `create` op in a category with reader gaps carries `gap_category: true`; the add-in looks for an existing element of the same
  category whose bounding box overlaps the new one by > 50 %; found → SKIPPED (`probable_duplicate`, the existing UniqueId reported), never created.
- **(b) Reader-only elements: 140, MEASURED 2026-12-15 (W-RVT-EXTRA, `scripts/rvt_bridge/w_rvt_extra.py`; anonymous totals over set 1's
  seven files; per-file lists stay in `~/.cache/rvt_bridge/runs/set1/extra/`).** All 140 are REAL Revit elements (each is a Revit element record
  with its own ElementId and type); none is a piece the reader made up. Three kinds:
  | kind | n | what | measured by |
  |---|---|---|---|
  | same element, other GlobalId | **91** | pipe segments 67, conduits 22, duct segments 2: Revit's export holds the SAME ElementId (Tag) in the SAME class, under another GlobalId. The reader's id is off in its episode half on 48, in its ElementId half on 43 | `§RVT_EXTRA_WHY same_elementid_same_class:*` |
  | exported by Revit as an opening only | **28** | doors 10, void-cutting generic models 18 (scupper drains 16, rectangular voids 2): Revit's export has only an IfcOpeningElement with that ElementId; the reader writes the element itself (doors with their mesh; the generic models as a box) | `…exported_as_opening_only` |
  | not in Revit's export at all | **21** | mechanical equipment 18, rectangular voids 3. Each has NO saved graphics in the file (`SavedMeshRefusal=no_saved_mesh`), so the reader draws a box. Why Revit's exporter left them out is NOT measured (not visible in the exported view? [?]) | `…elementid_absent_from_export` |
  - **Bodies:** 40 of the 140 are boxes (`partition_element_record_bbox` 38, `…turned_box` 2): the Viewer's YELLOW badge covers them; the Modeller must
    not offer them for editing as if they were shapes (§no-cubes).
  - **The reader writes NO UniqueId** (0 of 140 here, and the word does not occur in any of the seven reader IFCs). Only GlobalId (derived from the
    UniqueId, RE-48) and Tag (= ElementId) reach us. That changes how B2 rule 1 is met, see **B2a** below.
  - **Rule, now measured:** the 140 stay read-only (YELLOW) and an edit to one goes to `not_applied_here` (reason `reader_only:<kind>`). The 91
    MEP segments are the only ones a later version could unlock, once the reader's GlobalId agrees with Revit's (reported upstream, counts only, Inside
    Man item 3). **→ Corrected 2026-12-16 (§RVT-READER-COMPARE): RvtIO computes the SAME GlobalIds for these segments; the
    difference is on Revit's exporter side, not an rvt-rs bug.** The 28 + 21 stay read-only: a door Revit exports only as an opening, and an element Revit does not export, are not hand-back targets.
- **B2a. Identity without a UniqueId (decided 2026-12-15, coordinator; owner rule "details inside a feature: decide yourself"):** since the reader
  gives no UniqueId, an op's `target` carries `{ element_id, global_id, category, class }`, and `unique_id` only when a later reader gives it. The
  add-in finds the element by ElementId, then requires `ExportUtils.GetExportId(doc, id)` (the public call revit-ifc uses to make the GlobalId,
  cited by rvt-rs RE-220) == `global_id`, and the category to match. Two independent keys must agree, so the rule stays EXACT-ID-ONLY; the 91 above
  would fail that check and be SKIPPED (`id_mismatch`), never applied to the wrong element. The result file reports the element's real UniqueId, so
  the next hand-back can carry it.
- **(c) Elements whose GlobalId came from the ElementId fallback** (no shared GlobalId, §RVT-BRIDGE KEY): editable only when the reader also gives
  the UniqueId; otherwise read-only, same as (b).
### B4. Scope v1 and costs
Parameters first (the family parameters of §RVT-PARAM-CENSUS: frame / rail / panel widths, switches), then move, then create / delete. System
families (walls, floors, roofs, stairs, railings) take `set_param` + `move` only in v1 (their type editing is not exposed by the API, §REVIT-VAULT-
STUDY e). C#, one build per Revit year (2025 first, the team's files), loaded by an `.addin` manifest; no App Store.
### B6. The change-file writer in the Modeller: BUILD SPEC (2026-12-15, written before any code; facts read from bim-ootb origin/main 15a2f2466)
**Measured facts it builds on:**
- An opened IFC element is keyed on its GlobalId (`elements_meta.guid`, `dxf2bim/ifc_extract_core.js:480`); edits reference it by the seed op's
  feature id, bridged both ways by `arc_editable.js` `buildBridge` (`window.__arcFidByGuid` / `__arcGuidByFid`, :520-531).
- **The ElementId is LOST at open today:** the extractor reads `el.GlobalId` and `el.Name` but never `el.Tag` (0 hits for `Tag` in
  `ifc_extract_core.js`), and `elements_meta` has no column for it (:1106). The reader puts the ElementId ONLY in Tag (B3(b)).
- Edit ops the Modeller already writes: `GEOM_MOVE {parent, dx, dy, dz, induced?}` (`induced` = a move the Modeller derived: `hosted-by`
  riders, `bay-add`, `block-shift`, `sdg-autoheal`, `copy-of-room-move`), `GEOM_DELETE {featureId, rows}`, `GEOM_PARAM {parent, path, value}` with
  Modeller paths (`w`, `h` …), `GEOM_RETYPE`, `GEOM_INSERT` (new elements).
**Build (bim-ootb), in order:**
1. **Keep the ElementId:** the extractor writes `element_source_id (guid TEXT PRIMARY KEY, tag TEXT)` for every element whose IFC Tag is set
   (additive table; residents and every other consumer untouched; any Revit-exported IFC fills it too). `ifc_open_db.js` lists it in
   `ELEMENT_TABLES` so the resident rule drops it with its element.
2. **`modeller/rvt_delta.js`** (pure, dual export browser / Node): `build({ db, ops, guidByFid, source, made })` → the B1 change file. Op mapping v1:
   - `GEOM_MOVE` → `move` with `value: {dx, dy, dz}` in metres, `expect` = the element's bbox centre as read (`element_world_bbox`) plus the
     recorded georef offset, so it is in the READER's frame. Consecutive moves of one element are summed into one op.
   - **`induced: 'hosted-by'` is NOT written:** Revit moves hosted elements with their host by itself, so writing the rider would move it twice.
     Every other `induced` move is a real move of an independent element and is written.
   - `GEOM_DELETE` → `delete`.
   - `GEOM_PARAM`, `GEOM_RETYPE`, `GEOM_INSERT` and everything else → `not_applied_here` with reason `v1_kind_not_mapped:<op>`. Parameters come
     with Inside Man item 2 (the door's real family parameters give the Revit parameter name a Modeller path maps to); until then nothing guesses
     a name. (So v1 = move + delete; B4's "parameters first" waits for a producer, decided by the coordinator.)
   - Target = B2a `{ element_id, global_id, category, class }`; an element with no `element_source_id` row, a reader-only element (B3(b): read
     from a `reader_only` list the open step records when a W-RVT-EXTRA result is present, else unknown), or a box body (`RvtElementRecordGeometry.
     BodySource` ending in `bbox` / `box`) → `not_applied_here` with the reason. Never a guessed id.
   - `source` from the opened file (sha256 of the .rvt when it came through the Vault / `?rvt=1`, else of the IFC, with `kind`), `made` from the app.
   - Log: `§RVTDELTA ops=N move=a delete=b not_applied=c (by reason …) hosted_rider_skipped=d`.
3. **W-RVTDELTA-MAKE** (`modeller/tests/witness_rvtdelta_make.js`, Node, no browser, no Revit): opens a reader IFC through `ifc_open_db.js`,
   seeds ops for a scripted session (move a wall, move a door hosted in it with `induced:'hosted-by'`, delete a column, flex a door `GEOM_PARAM`,
   move an element whose Tag is absent), runs `build`, then asserts: every `ops[]` target's (element_id, global_id) is a pair in the opened DB; the
   hosted rider is absent; the param op and the no-Tag element are in `not_applied_here` with their reasons; the file passes
   `RvtDelta.validate` (the B1 shape in code, no schema dependency). RED controls: (a) the extractor without step 1 → every op lands in `not_applied_here` (`no_element_id`) and the
   witness says so; (b) a forged op with a wrong GlobalId must FAIL the pair check. Private inputs: `RVTDELTA_IFC=<reader ifc>` only; log outside
   the repo. The public default runs on a public Revit-exported IFC (its Tags are ElementIds too) until a public .rvt fixture exists (Inside Man item 4).
**B6 RESULT 2026-12-15 — BUILT, bim-ootb #4051 (sw v446).** `element_source_id` kept at open; `modeller/rvt_delta.js` (`build` / `validate` /
`target`); W-RVTDELTA-MAKE: public Duplex 9 PASS + D7 INCONCLUSIVE (a Revit export has no reader box pset); a .rvt reader IFC of set 1 (log in
`~/.cache/rvt_bridge/runs/set1/extra/`) **10 of 10 PASS** incl. D7 (225 of 1,403 opened elements have a box body, all refused as targets), RED-A
(no kept ElementId → 0 ops, 5 listed `no_element_id`) and RED-B (forged GlobalId fails the pair check). Not on a menu yet: the add-in comes first.
**Next (Route B):** the C# add-in for Revit 2025 + W-RVTDELTA-APPLY = one owner Revit session (apply a known file to a COPY of the .rvt, read the
saved file back with the reader, apply again → all SKIPPED). Then the Modeller menu item "Hand back to Revit" once an add-in run is green.
**B6 CORRECTNESS REVIEW 2026-12-15 (owner: "test its correctness"): two real bugs + one wrong tolerance, found by reading the live op-log and measuring.**
- **Bug 1, op shape:** committed op-log rows carry `parameters` (an object from `Bonsai.oplog._geomOps()`, a JSON string in `kernel_ops`),
  `bonsai_oplog.js:399`; `rvt_delta.js` read `params` (the pre-commit shape) only, so a live session would have produced moves of 0. The witness
  missed it because it built its own ops in the pre-commit shape (scope-blind). Fix: read `parameters` (object or string) or `params`; skip a
  row with `undone` set (undo flips the flag, `bonsai_oplog.js:678`, it never deletes the row).
- **Bug 2, seed rows:** the live list also holds the open's seed `GEOM_INSERT` rows (one per element, the bridge's own ids, `arc_editable.js:520`),
  which v1 listed as thousands of `v1_kind_not_mapped`. Fix: an insert whose id is in the bridge is the opened model, not an edit: counted, not listed.
- **Checked, correct:** a Modeller ride (`ride:'derived'`) covers only `fills-opening` (`sdg_cascade.js` `LINK_KINDS`), the same doors / windows Revit
  carries with their wall, so writing the host move alone is right.
- **Tolerance, measured (W-RVT-EXPECT, set 1, reader box centre vs Revit's own export after a SHIFT-ONLY fit; the fitted turn was noise):**
  within 0.5 mm on 2,430 / 2,630 (structure), 1,164 / 1,355 (architecture), 61 / 78 (fire protection); within 50 mm on 99 % / 98 % / 99 %. The
  element's placement point is worse (16 / 1,367 within 0.5 mm: the reader and the exporter place elements differently). So a 0.5 mm box check
  would refuse 8–22 % of untouched elements as "changed".
- **B2b (decided, coordinator):** the EXACT freshness guard is the whole file: `source.document_guid` + `source.document_increments` (BasicFileInfo
  "Unique Document GUID" / "Unique Document Increments", read by the reader) vs the add-in's `Document.GetDocumentVersion` (VersionGUID /
  NumberOfSaves): mismatch → the whole file is refused. That these pairs correspond is [?] until the owner's Revit session; until then the add-in
  logs both. The per-op location check is a SANITY check: `tolerance_m: 0.1`, in a frame the add-in fits itself (median shift) from
  `frame_refs` = up to 50 unedited elements with an ElementId and a mesh body, carried in the file; the add-in reports the fit's residual.
**B6 FIX RESULT 2026-12-15 — bim-ootb #4052:** the builder reads the live op-log; W-RVTDELTA-MAKE gained D8 UNDONE / D9 SEEDS / D10 SHAPES / D11 FRAME.
RED: #4051's builder under the new witness = 6 FAIL + a crash (0 moves, 218 seed rows listed). New builder: Duplex 13 PASS + D7 INCONCLUSIVE; the reader IFC 14 / 14 PASS.
### B7. The add-in: BUILD SPEC (2026-12-15, written before any code)
**Shape (decided, coordinator): a Revit-free CORE + a thin Revit ADAPTER**, both in bim-ootb `tools/rvt-delta-addin/` (MIT):
- `RvtDelta.Core` (net8.0, NO Revit reference): read + validate the change file; the decisions; the frame fit; the result file. It talks to the model
  only through `IModel` { `DocumentGuid`, `DocumentIncrements`, `FileGuid`; `Find(elementId)` → { `ExportId`, `Category`, `BoxCentreM` } or null;
  `Move(elementId, dxM, dyM, dzM)`; `Delete(elementId)`; `AppliedDeltas` (read / add); `Begin/Commit/Rollback(op)` }. Compiled AND tested on Linux.
- `RvtDelta.Revit` (net8.0-windows, references the RevitAPI.dll / RevitAPIUI.dll of the Revit installed on that machine, copy-local off; no Autodesk
  binary is ever downloaded or committed): an `IExternalCommand` "Apply BIM OOTB change file" + the `IModel` adapter: `ExportUtils.GetExportId`,
  `Element.Category`, `get_BoundingBox(null)` (feet → metres), `ElementTransformUtils.MoveElement`, `Document.Delete`, one `TransactionGroup` with a
  `Transaction` per op, the applied-delta record in extensible storage (a project-level `DataStorage`), and the document version
  (`Document.GetDocumentVersion` [? confirm the name in the owner's Revit 2025 API]). Built only on the owner's Windows machine; README gives the steps.
**Decisions, in order (Core):**
1. The file fails `validate` → refuse all. `source.document_guid` / `document_increments` differ from the model's → refuse all (`file_saved_since_read`).
   The delta's SHA-256 is already in `AppliedDeltas` → refuse all (`already_applied`): this, not the location check, makes a second apply a no-op
   (a move smaller than the 0.1 m sanity tolerance would otherwise apply twice).
2. Frame: for each `frame.refs` entry found by ElementId with a matching ExportId, shift_i = model centre − reader location; shift = the median per
   axis; residual = the median distance after the shift. Fewer than 3 refs, or residual > 0.1 m → refuse all (`frame_not_established`).
3. Per op (each its own transaction; one failure rolls back that op only): `Find` null → `skipped(missing)`; ExportId ≠ global_id → `skipped(id_mismatch)`;
   category differs → `skipped(category_mismatch)`; for move / delete, |model centre − (expect + shift)| > tolerance → `skipped(expect_mismatch, gap)`.
   Then apply → `applied` or `failed(message)`. Never a lookup by anything but the ElementId, never a create in place of a failed update.
4. Result file `<model>.rvtdelta.result.json`: per op status + reason + measured gap, the frame shift / residual / refs used; on success the delta's
   SHA-256 joins `AppliedDeltas`.
**W-RVTDELTA-CORE (Linux, no Revit):** a fake `IModel` built from the opened reader IFC (ExportId = GlobalId, centres from the DB, shifted by a known
vector) applies W-RVTDELTA-MAKE's file. Asserts: moves land by the summed vector, the delete happens, the frame shift recovered = the known vector;
second apply → `already_applied`; REDs: version changed → refused all; a forged ExportId → `id_mismatch`; an element moved 0.5 m before apply →
`expect_mismatch`; refs removed → `frame_not_established`.
### B5. Witnesses
- **W-RVTDELTA-MAKE (ours, Linux, no Revit):** a scripted Modeller edit session on a .rvt-opened model produces a change file in which 100 % of ops
  target an (ElementId, GlobalId) pair present in the reader's output (B2a), 0 ops target a (b) / (c) element, every `create` in a gap category carries the flag, and the file
  validates against its JSON schema. RED-able: an edit on a reader-only element must land in `not_applied_here`.
- **W-RVTDELTA-APPLY (the owner's Revit session):** apply a known change file to a COPY of the source .rvt → the result file says applied N / N;
  reading the saved .rvt back with the reader shows exactly those changes and nothing else (element-by-element diff); applying the SAME file a
  second time → every op SKIPPED (`expect` no longer matches): idempotent, no duplicate.

## §RVT-READER-COMPARE 2026-12-16 — rvt-rs vs RvtIO on set 1, one ruler (RVT_LANE item 7a; owner "Yes", 2026-12-16)
**Spec (written before the runs):** the SAME witness (`w_rvt_bridge.py`), the SAME 7 clean pairs of set 1 (Revit 25.0.2 oracle exported one save
before), only the reader changes. RvtIO @14db78c (pinned) writes its IFC (`--ifc`, default "current" profile) through the no-network wrapper
(`scripts/rvt_bridge/rvtio_nonet.sh`, §RVTIO-NONET in RVT_LANE; a pair is judged only when its `§RVTIO_NONET` says PASS); driver
`scripts/rvt_bridge/run_rvtio_pair.sh`. Questions: id, class, type name, storey, body, area per class; the NO-GO classes; the 91 MEP segments.
Two helpers added because the first table judged FORMAT, not content: `w_rvt_typename.py` (splits the type column: exact / value right but the
family prefix missing / family recoverable from the reader's own IFC / wrong) and `w_rvt_idmiss.py` (an unmatched oracle element: not read, or
read under another GlobalId with the same ElementId). Logs (private, counts only here): `~/.cache/rvt_bridge/runs/rvtio_set1/`.

**RESULT (measured 2026-12-16; witness health: 7 / 7 `§RVTIO_NONET … socket=0 connect=0 verdict=PASS`; every pair judged):**
| set 1, 7 files, 10,005 oracle elements (ports / openings excluded) | rvt-rs 0.29.0 | RvtIO @14db78c |
|---|---|---|
| matched by GlobalId | 9,330 (93 %) | **9,840 (98 %)** |
| body within 100 mm (of those the oracle gives a body) | 9,100 / 9,316 (98 %) | **9,740 / 9,826 (99 %)** |
| surface area within 2 % | 7,085 / 9,316 (76 %) | 7,475 / 9,826 (76 %) |
| storey = Revit's | 8,673 / 9,330 (93 %) | 9,210 / 9,840 (94 %) |
| type name EXACTLY Revit's ("Family:Type") | **6,126 / 9,330 (66 %)** | 3 / 9,840 (0 %) |
| type VALUE right, family prefix missing | 0 | 9,827 / 9,840 |
| … of which the family name is in RvtIO's own IFC (so "Family:Type" is recoverable, no guessing) | — | 9,824 |
| type wrong | 3,204 (conduits, beams, members: category name only) | 10 |
| IFC schema written | IFC4 | IFC2X3 (no option for IFC4) |
| time / peak memory per file (31–124 MB .rvt) | 2.8–18 s / 0.3–1.1 GB | 18.7–45 s / **3.4–9.3 GB** |
- **The NO-GO classes of §RVT-BRIDGE RESULT:** RvtIO READS what rvt-rs misses: valves 58 / 58 (rvt-rs 0), conduit / cable-tray segments
  1,445 / 1,468 (rvt-rs 1,216), their fittings 1,127 / 1,127 (951), duct segments 146 / 148 (112), coverings 35 / 35 (27); beams body + area
  189 / 189 (rvt-rs 140 / 143), walls area 490 / 509 (369), doors area 65 / 65 (51), pipe fittings area 270 / 1,148 (8). Type VALUE right on
  beams 189, members 575, conduits all (rvt-rs 0 on each). Storey: air terminals 26 / 26 (rvt-rs 13).
- **Where RvtIO is worse:** furniture storey **0 / 132** (it writes NO storey for them; rvt-rs 100); flow terminals 267 / 293 by id (26
  plumbing terminals in one file not read); light fixtures body 107 / 189 (rvt-rs 189); members area 29 / 575 (rvt-rs 348). Both still read 0 of the
  39 element assemblies and 0 of the 7 grids; both write 84 of 575 members as another class.
- **Class:** against Revit's IFC4 export every MEP class reads 0 % "compatible" only because RvtIO writes IFC2X3 (IfcFlowSegment for
  IfcCableCarrierSegment …). Judged against Revit's own IFC2X3 export of the same save (`x3/`, exported 3–4 min earlier in the same session):
  every class compatible except members 85 %, coverings 80 %, proxies 97 % — a schema artefact, not a reading error.
- **The 91 "GlobalId off" MEP segments (B3(b)) are NOT an rvt-rs bug.** On the three files that hold 88 of them, RvtIO gives the SAME GlobalIds as
  rvt-rs for every one (`§RVT_IDMISS_OVERLAP both=24 / 41 / 23 only_rvtio=0`), and both carry the right ElementId in Tag. Two independent
  readers agree; the difference is on the Revit exporter's side (cause not measured). **Consequences:** (1) the upstream report to rvt-rs drops this
  point (RVT_LANE item 3); (2) for the RvtIO write route the change file names an element by **ElementId + category, cross-checked by the GlobalId
  BOTH readers compute** (two implementations must agree), not by Revit's exported GlobalId; B2a's `GetExportId` check stays for the parked add-in.
- **What it decides:** RvtIO is the better reader for identity, type values, MEP elements and beam / wall / door shape; rvt-rs stays better on
  furniture storeys, light fixtures and member shapes, writes IFC4, and is ~5–10× lighter (the browser keeps rvt-rs, decision 1). Under the twin rule
  the type name must equal Revit's "Family:Type": RvtIO's IFC does not, but carries both halves for 9,824 / 9,840. **Not yet decided, the next
  measurement:** a per-class "best reader" for the local instrument, with the composed "Family:Type" scored by the same witness (it must reach
  exact, not "recoverable") before the Modeller "Open .rvt" verdict moves.

## §RVT-WRITE-NUMERIC — SPEC 2026-12-16: one numeric value written by RvtIO, proven by two readers (RVT_LANE item 1b; owner decision 1)
**Scope measured first (RvtIO `docs/writing.md` @14db78c):** in a PROJECT .rvt RvtIO writes, among numbers: wall Unconnected Height
(`WALL_USER_HEIGHT_PARAM`, unconnected top), Base / Top Offset (`WALL_BASE_OFFSET` / `WALL_TOP_OFFSET`), level Elevation (`LEVEL_ELEV`), type Cost,
and project / shared parameters bound to walls, rooms, floors, roofs, ceilings. It does **not** write a door's or window's family dimensions inside
a project (only in a standalone .rfa). So a Modeller door resize (item 1a) has NO RvtIO hand-back in a .rvt: it goes to `not_applied_here`
(reason `rvtio_unsupported`), like move / delete. The first numeric hand-back is the WALL HEIGHT.
**The proof, on a COPY of one set-1 file (private, `~/.cache/rvt_bridge/runs/wb1/`), every RvtIO call through `rvtio_nonet.sh`:**
1. Pick, by measurement (RvtIO `--inspect`), one straight basic wall whose top is unconnected; record its height H0 as RvtIO reads it and its
   body height as rvt-rs reads it.
2. Apply ONE edit `{elementId, parameterId: WALL_USER_HEIGHT_PARAM, value: "H0+100 mm"}` with `edit-parameters` → `edited.rvt`.
3. Witness W-RVT-WRITE-NUM (each line a `§RVT_WNUM_*`):
   a. RvtIO `save-as edited.rvt --check` accepts it;  b. our page checker (`w_rvt_pages_verify.py`) passes on it (every paged stream valid);
   c. RvtIO `diff source edited`: the changed elements are ONLY the planned wall (and what Revit itself ties to it, listed, never hidden);
   d. RvtIO re-reads the parameter = H0+100 mm; e. **the INDEPENDENT reader** (rvt-rs) re-reads the wall: its body top rose 100 mm ± 1 mm, other
      elements' bodies unchanged — or, if RvtIO changes the parameter but not the stored geometry, that is logged as the finding (Revit would
      regenerate on open; we do not guess which);  f. idempotency: applying the same edit to `edited.rvt` again → refused, or a file whose
      parameter and bodies equal `edited.rvt` (BasicFileInfo's increment move recorded).
   RED first: run the witness on the UNEDITED copy → it must say WRONG at (d) / (e) (no change seen), proving it can fail.
4. Only after 3 is green: the change-file writer (bim-ootb `modeller/rvt_delta.js`) gains `set_param` for wall height, naming the element by
   ElementId + category cross-checked by the GlobalId both readers compute (§RVT-READER-COMPARE), the parameter by the built-in name RvtIO
   documents (no guessed names); and a `rvtdelta_apply.sh` turns `set_param` ops into one `edit-parameters` batch.

**RESULT 2026-12-16 — ⛔ RvtIO writes NOTHING into the team's files today (0 accepted edits).** Every attempt went through the no-network
wrapper (all `§RVTIO_NONET … verdict=PASS`); logs `~/.cache/rvt_bridge/runs/wb1/`, `wbcmt/`, `wbpub/` (private).
| attempt | tried | accepted | RvtIO's refusal (its own words, counts) |
|---|---|---|---|
| wall height (Unconnected Height / Top Offset +100 mm), every wall of the structure file | 110 | 0 | "wall height or dependent geometry does not have a verified layout" 57; "dependencies not verified for height changes" 53 |
| type Cost on that wall's type; Comments on that wall | 2 | 0 | "Element … has more than one project record" (`ParameterWriter.cs:233`: the file was saved in increments; the writer accepts only an element with ONE record copy) |
| Comments on walls / doors, structure + architecture files | 12 | 0 | structure: "the external path of image … could not be verified" 4; architecture: `missing-metadata` (TransmissionData lists no external reference with a saved path) 8 |
| Comments on fixtures, the 5 MEP / electrical files (output in another folder) | 10 | 0 | `missing-metadata` 6 (3 files); `relative-reference-relocation` 4 (2 files: output folder ≠ source folder) |
| the same 2 files, source and output in ONE folder; Comments, then Mark | 10 | 0 | the folder refusal is gone; then "cannot be written on this element class" 10 (fixtures are not among the classes its writer verifies) |
| public MIT files (wall height) | 62 | 0 | Core_Interior: `missing-metadata` 60; Einhoven: "no verified layout" 1, "outside the verified basic wall context" 1 |
- **What this changes:** decision 1 read "set 1 is writable" from `save-as --check`, which checks the FILE (format, release, not cloud), not an
  element edit. Measured per edit, the writer's own safety gates refuse every one: 4 of 7 set-1 files at the file level (TransmissionData), 1 on
  an image path, and on the rest the element classes / layouts it has verified do not cover what is there. It refuses cleanly (no file written,
  source untouched) — the right failure, but no write.
- **The witness is ready and proven able to fail:** `scripts/rvt_bridge/w_rvt_write_num.py` (W-RVT-WRITE-NUM). RED run (source vs an unedited copy):
  `a_rvtio_check=1 b_pages=1 (183 / 183 streams valid) c_diff_only_planned=0 d_value=0 e_independent=0 verdict=RED` — the file-level checks
  pass and the change checks say WRONG, as they must. Its GREEN path is unproven: no accepted edit exists yet (check (c) has never parsed a
  non-empty RvtIO diff).
- **Still true:** our own page code wrote one same-length text value that RvtIO's `--check` and our checker accept (§RVT-PAGE-HANDLER RESULT);
  that path is not RvtIO's writer and handles no numbers. Upstream candidates (a)–(c) in RVT_LANE §MIGRATION ⚑ come from this table.
- **⚠ CORRECTION, same day (2026-12-16, later): the table above overstates RvtIO's refusals; our test setup caused part of them.** Of the rows
  above, `missing-metadata`, `relative-reference-relocation` and the "external path of image" refusals came from writing the OUTPUT into a
  different folder than the source: RvtIO then must verify every external link across folders (`RvtWriter.cs:848`, the message ends "…cannot be
  verified across directories", which our log line had cut off). With the output BESIDE the source, those gates do not fire. **Fair re-sweep**
  (`wbfair/`, private; copy of each set-1 file, output in the same folder, Comments on the classes RvtIO documents: walls, doors, windows,
  furniture, generic models, up to 3 each): **3 of 36 accepted** (2 walls in the structure file, 1 window in the architecture file). Refusals:
  "cannot be written on this element class" 20 (the element is not of a class its writer has verified), "more than one project record" 11
  (10 in the architecture file: saved in many increments), "FamilyParams store could not be read exactly" 2. The 110 wall-HEIGHT refusals stand
  (they were run beside the source): numbers on walls are not writable in these files today.
- **W-RVT-WRITE-NUM GREEN on a real edit** (structure file, Comments on one wall, `ST/wn_green.log`): `a_rvtio_check=1 b_pages=1 (183 / 183)
  c_diff_only_planned=1 d_value=1 e_independent=1 verdict=GREEN`. RvtIO's diff lists 193 "modified": 1 real (the wall, `parameterChanges:
  ALL_MODEL_INSTANCE_COMMENTS added`), 192 only "geometry could not be decoded" — the same 192 appear when the file is diffed against ITSELF
  (RED run: `real=0 undecodable_only=192`), so the witness counts only real changes (parameter, geometry aspect, placement, relationship).
  RED run (file vs itself): `c=0 d=0 → RED`. For a text edit check (e) only proves nothing moved; it cannot see the value. Witness now takes
  `=TEXT` as well as a length delta.
  Second GREEN, architecture file, Comments on one window (`arc/wn_green.log`): 78 / 78 pages, diff 69 listed = 1 real + 68 undecodable,
  value read back, rvt-rs: 0 of 1,948 elements changed.
- **So, for item 1b:** RvtIO's writer works on our files where its scope reaches (text on verified classes, beside the source), and the whole
  two-reader proof holds on it. Numbers on walls and most elements of a many-times-saved file are out of its scope today. **Upstream:** a direct
  PR was judged NOT appropriate (owner allowed one only "if confident it will be welcome"): RvtIO's CONTRIBUTING asks for an issue first on
  larger changes, and the blocking gate ("more than one project record") is a write-safety check its maintainer validates against real Revit
  releases, which we cannot do from here. Drafted instead: one issue, a follow-up to their #32 (the reader already resolves the current copy;
  can the writer?), no names / counts / values from our files; posting it waits for the owner's word.

## §RVT-ROUNDTRIP-TOUR — SPEC 2026-12-16: the REDEMPTION round trip on the PUBLIC file (RVT_LANE ▶ REDEMPTION GATE rows G9, G3–G7). Written before any code.
**Goal:** an Autodesk user opens the public `2024_Core_Interior.rvt` in our app, changes ONE window's Mark, saves it back into a .rvt, and reopens
it; every link proven by a witness. Public file only (magnetar-io, MIT); the team's sets never appear here.
**Measured first (2026-12-16, this builder; logs `~/.cache/rvt_bridge/runs/rt/`):**
- M1: the fixture's SHA-256 `c805df44…600b8014`, 33,718,272 B, equals the hash rvt-rs pins for the same file in its own witness corpus
  (`research/witness`, source `magnetar-io/revit-test-datasets Revit/2024_Core_Interior.rvt`, MIT, authored by Revit 2024). 6 windows.
- M2: **rvt-rs's IFC carries NO Mark and NO Comments** (0 `'Mark'` properties in `rvt-ifc`'s output), but **its element read does**:
  `rvt-elements` `parameters[]` of window 20898 holds built-in `-1001203` (Mark) = `"93"` in the source and `"W-01"` after RvtIO wrote it. The
  browser build exposes the same read as `savedParameters(bytes, ids)` (lib/rvt-0.29.0). So the read route for G3 and G7 is that call, not the IFC.
- M3: RvtIO `edit-parameters` (Mark → `W-01` on window 20898, output beside the source) through `rvtio_nonet.sh`: `Saved`, `verdict=PASS`.
**Decisions (coordinator rule "details inside a feature: decide yourself, say it in one line"):**
1. **The edit happens in the MODELLER** (it alone keeps the ElementId: `element_source_id`, the op-log, `rvt_delta.js`); the Viewer's import drops
   the Tag. The Modeller gains "Open .rvt" behind `?rvt=1` (the same switch as the Viewer; G2 flips both): the Viewer's own worker
   (`viewer/rvt_worker.js`, the same vendored reader) converts it and the IFC text goes to the Modeller's EXISTING `openIfcFile` (no new import route).
2. **Saved parameters ride inside the IFC** (one place, both apps' existing IFC routes carry them): the worker, after `modelToIfcStep`, calls
   `savedParameters(bytes, <every IfcProduct Tag>)` once and appends, per element with a non-empty Mark or Comments, one `IfcPropertySet
   'RvtSavedParameters'` (`Mark`, `Comments`, IFCTEXT) + its `IfcRelDefinesByProperties`; the header's FILE_DESCRIPTION gains the word
   `RvtSavedParameters` so a reader can tell in its first 2 KB. Also returned: `fileMetadata(bytes)` (document GUID, save counter) for the change
   file's `source`. `§RVT_SAVED_PARAMS asked= mark= comments= secs=`.
3. **The op is the EXISTING `GEOM_PARAM`** `{parent: fid, path: 'rvt.ALL_MODEL_MARK' | 'rvt.ALL_MODEL_INSTANCE_COMMENTS', value: text, expect:
   <the value the reader read>}`: the fold drops GEOM_PARAM rows (`designer_param.js` `resolveAll`) and an insert reads only its `w` / `h` rows (`familyOf`), so a
   text path cannot move geometry (the G3 witness asserts the window's box unchanged); undo flips its flag,
   the op-log key `mo_ifc_<name>` survives a reload. No new op kind.
4. **Save back = bytes in, bytes out** (the page cannot know the source's path): the instrument writes the received .rvt into a private temp
   folder and RvtIO's output BESIDE it (the same-folder rule M3), returns the result + the edited bytes, deletes the folder; the page saves
   `<stem>.edited.rvt` next to wherever the user keeps it. Freshness guard = the SHA-256 of the .rvt the reader read (`source.sha256`): any other
   file is refused whole (`source_mismatch`); so a second apply of the same change file onto the edited file is refused, never doubled.
5. **move / delete stay in the change file for the add-in route**; `RvtDelta.build({engine:'rvtio'})` lists them in `not_applied_here` with
   reason `rvtio_unsupported`, so the RvtIO route never sees them and the UI shows them YELLOW.
### T-G9 the fixture
`scripts/rvt_bridge/fixtures/README.md` (committed; the .rvt never is): source URL, licence, SHA-256, size, Revit release, the measured writable
classes (windows: Mark + Comments, 6/6; doors / walls / furniture refused, with RvtIO's reasons), the same-folder rule; a copy lands beside the
file. `scripts/rvt_bridge/fixture_check.sh` → `§RVT_FIXTURE file=… sha256=… bytes=… verdict=MATCH|MISMATCH|MISSING` (RED: a copy with one byte changed → MISMATCH).
**T-G9 RESULT 2026-12-16 ✅** (`~/.cache/rvt_bridge/runs/rt/g9.log`): `§RVT_FIXTURE file=2024_Core_Interior.rvt sha256=c805df44…600b8014 bytes=33718272
readme=beside verdict=MATCH`; RED: one byte inverted → `verdict=MISMATCH` exit 1 (the first RED attempt wrote a byte that was already 0x00: same hash,
so the check said MATCH: the RED control was vacuous and was redone); no file → `MISSING` exit 2.
### T-G3 model change (Modeller) — W-RVT-PROP-EDIT
`modeller/rvt_params.js` (pure core + a small DOM block in the Properties panel): for a selected element with an ElementId and an
`RvtSavedParameters` / any reader-read row, two rows Mark / Comments: current = the latest active `rvt.*` GEOM_PARAM else the reader's value;
Edit commits ONE GEOM_PARAM (decision 3) with `expect` = the reader's value. Refused (nothing committed, `§RVT_PARAM_REFUSE reason=`): no
ElementId, unchanged value, a path other than the two. **Witness (headless Modeller `?rvt=1`, public file):** opens the .rvt → `§RVT_SAVED_PARAMS
mark>=6`; sets window 20898's Mark to `W-01` → the op-log holds one active row with that path/value/expect; RELOAD + reopen → the row is still
active and the panel's current value is `W-01`; Ctrl+Z (the shipped undo) → panel current = `93`, row `undone=1`. RED: the same steps with
the commit stubbed out → FAIL at the op-log check.
**T-G3 RESULT 2026-12-16 ✅ W-RVT-PROP-EDIT `verdict=PASS fail=0`** (bim-ootb `modeller/tests/witness_rvt_prop_edit.js`, log `~/.cache/rvt_bridge/runs/rt/g3_final.log`):
`§RVT_SAVED_PARAMS asked=1047 mark=6 comments=0 injected_elements=6 … secs=1.2 wasm_mb=267`; P1 DB Mark `"93"`; P2 panel `93 (Revit)`; P3 ONE row
`{path rvt.ALL_MODEL_MARK, value W-01, expect 93}`, panel `W-01 (you)`; P4 window box max diff 0 m; P6 the shipped Ctrl+Z (`__doUndo`): the row leaves
the live op list, panel back to `93`; P5 reload + reopen: the row still active, panel `W-01`. RED first (`RED_NOCOMMIT=1`, commit stubbed): P3 FAIL.
Open cost: the Modeller's .rvt open = 14–15 s on the 33.7 MB file (conversion + the second worker's 1.2 s parameter read).
- **Measured, not judged (the history bar is per session):** after a RELOAD, Ctrl+Z reaches no earlier row (cursor unchanged, any op kind:
  `ModellerHistory` keeps this session's nodes only). An edit made before a reload stays (P5) but is undone only by setting the value back.
  Not this lane's defect; noted for the Modeller history owner.
- First P6 attempt FAILED on the witness's own expectation (it looked for the undone row in `_geomOps()`, which is the LIVE list): fixed in the witness, not the code.
### T-G4 the change file — W-RVTDELTA-MAKE D12–D15
`rvt_delta.js`: `rvt.*` GEOM_PARAM → `{kind:'set_param', target (as move), param:{name, id}, value:{kind:'text', text}, expect:{text},
provenance:{source:'rvt_saved_parameter', user_action:'modeller:GEOM_PARAM', op_ids}}`; latest active row per (element, param) wins; a final
value equal to `expect` writes nothing. PARAMS whitelist = {ALL_MODEL_MARK: -1001203, ALL_MODEL_INSTANCE_COMMENTS: -1010106} (RvtIO's built-in
names); any other `rvt.*` path → `not_applied_here` `param_not_supported`. Other GEOM_PARAM paths stay `v1_kind_not_mapped` (door resize).
Witness additions: D12 SETPARAM (two Mark rows on one window → one op, latest value, expect kept); D13 ENGINE (engine rvtio: the move /
delete → `rvtio_unsupported`, set_param kept); D14 UNSUPPORTED (`rvt.FOO` listed); D15 NOOP (Mark set back to expect → no op); RED-C
(validate rejects a set_param without `param.id`).
**T-G4 RESULT 2026-12-16 ✅ W-RVTDELTA-MAKE `PASS_WITH_INCONCLUSIVE fail=0`** (D7 BOX stays INCONCLUSIVE on Duplex, as before; log `rt/g4_rvtdelta2.log`):
D12 one set_param `{name ALL_MODEL_MARK, id -1001203, text W-01, expect E0, op_ids [2 rows]}`; D13 engine rvtio → `rvtio_unsupported` = [move, delete],
set_param kept, validates; D14 `param_not_supported:FOO`; D15 noop=1; RED-C validate → `ops[2].param`; all 15 earlier checks still PASS. RED first: the
origin/main builder under the new witness = D12–D15 + RED-C FAIL (5). **Added after G6 found it (D9b):** on the LIVE Modeller the .rvt open also writes
294 inserts the bridge does not map (void anchors `anchorOnly` and other seeds); v1 listed them as 294 YELLOW "edits". Rule: an insert whose
`outputGuid` is an element of the opened model is the model (`seed_rows_by_guid`, `anchor_rows` counted); a NEW part is still listed (D9b PASS).
### T-G5 save back (the instrument) — W-RVT-APPLY
`tools/rvt-vault`: `POST /v1/apply`, body = 4-byte big-endian JSON length + the change file + the .rvt bytes; same Origin rule. Steps: sha256
== `source.sha256` else 409 `source_mismatch`; only `set_param` ops are taken (anything else → `rvtio_unsupported`); a private temp folder
(`src.rvt`, `edits.json`, `out.rvt` side by side); RvtIO runs ONLY through the no-network contract: the instrument execs the wrapper given by
`--rvtio-nonet <path>` (Linux/macOS; the Windows port of the contract is a later row) and requires its `§RVTIO_NONET … verdict=PASS`; no wrapper
→ 503 `no_rvtio`. One batch; if RvtIO refuses it, each op alone (chained) so every op gets RvtIO's own reason. Answer = 4-byte length + result
JSON (`{format:'bimootb.rvtdelta.result', ops:[{i, status: applied|refused, reason}], nonet, source_sha256, output_sha256}`) + the edited
bytes (none when nothing applied). The folder is removed before answering. `§VAULT_APPLY ops= applied= refused= nonet= secs=`.
**Witness** `scripts/rvt_bridge/w_rvt_apply.py` (bim-compiler): instrument up → POST the fixture + a change file (Mark `W-01` on 20898) → the
returned bytes saved BESIDE a copy of the source → `w_rvt_write_num.py` (W-RVT-WRITE-NUM, reused: RvtIO check, our pages, diff = only the
planned element, value read back, rvt-rs: nothing else moved) must say GREEN. REDs: the same change file posted with the EDITED bytes →
409 `source_mismatch`; a door (34913) Mark → `refused` with RvtIO's reason and no bytes; a foreign Origin → 403.
**Cloud-flagged file (owner 2026-12-16: "You may use on a real rvt"; the team's set-2 files are all cloud-flagged, RvtIO `save-as --check`
→ `refused (cloud-model)`):** the instrument answers a clean per-op result `refused: cloud-model — save a standalone local copy in Revit first`,
no bytes, and the source is untouched. Witnessed on ONE team file locally (SHA-256 before / after equal; logs only under
`~/.cache/rvt_bridge/runs/`, never in git; this file names no team file, path or coordinate).
**T-G5 RESULT 2026-12-16 ✅ W-RVT-APPLY `judged=7 fail=0 verdict=GREEN`** (log `rt/g5_green.log`): A1 `code=200 nonet=PASS`, 33,669,120 B back,
sha256 = `output_sha256` (`67c806a1…`), 6.5 s; **A2 `§RVT_WNUM_VERDICT a_rvtio_check=1 b_pages=1 c_diff_only_planned=1 d_value=1 e_independent=1
verdict=GREEN`** on the handed-back file saved beside a copy of the source; B the same change file on the edited bytes → 409 `source_mismatch`, no
bytes (never doubled); C door 34913 → `refused`, RvtIO's own words `error [unsupported-parameter-owner]: DOOR_NUMBER cannot be written on this element
class.`, no bytes; D foreign Origin → 403; **E one cloud-flagged team file (160 MB) → `refused: cloud-model — save a standalone local copy in Revit
first (RvtIO: …)`, no bytes, source SHA-256 before = after**; F no temp folder left. RED first (`VAULT_NO_NONET=1`: started without the contract):
A1, A2, C FAIL (503 `no_rvtio`), `verdict=RED`. The witness's first D sent a 33 MB body to a 403: the instrument answers before reading the body
and closes, the client saw a reset: D now sends 16 bytes (the rule judged is the same). Instrument: `src/apply.rs` (+~110 lines), `serde_json` /
`sha2` taken from the reader's own lock entries (built `--offline`, no new crate fetched). `--port` added for witnesses only (the page calls 47800).
- **Measured:** the reader's `fileMetadata` reports `single_user_cloud_model=false` for the team's workshared cloud models (the cloud flag RvtIO
  refuses on is the workshared central path); `§RVT_SAVED_PARAMS` therefore logs `cloud=` and `workshared=` both.
### T-G6 the menu — W-RVT-HANDBACK-UI
Modeller Export menu row "Save back to Revit…" (behind `?rvt=1`, enabled only after a .rvt open): RvtDelta.build(engine rvtio) over the live
op-log → `/v1/apply` with the kept .rvt bytes → a result panel: one row per op (green applied / YELLOW refused + reason) and one YELLOW row per
`not_applied_here` entry; downloads `<stem>.edited.rvt` + `<stem>.rvtdelta.result.json`. Instrument absent → `§RVT_HANDBACK refused
reason=no_instrument` and the panel says how to start it (the Vault dialog's text). `§RVT_HANDBACK ops= applied= yellow= bytes= sha256=`.
**Witness (data level, never a screenshot):** headless Modeller, instrument up: open, Mark → `W-01`, a move on a wall, Save back → the panel's
rows = [applied set_param] + [YELLOW rvtio_unsupported move]; the downloaded file's sha256 = the result's `output_sha256`. RED: instrument
stopped → `reason=no_instrument`, no download.
**T-G6 RESULT 2026-12-16 ✅ W-RVT-HANDBACK-UI `verdict=PASS fail=0`** (bim-ootb `modeller/tests/witness_rvt_handback_ui.js`, log `rt/g6.log`): the real
Export row → `§RVTDELTA ops=1 set_param=1 engine=rvtio not_applied=1 {"rvtio_unsupported":1} seed_rows=578 derived_rows=294` → `§RVT_HANDBACK ops=1
applied=1 yellow=1 bytes=33669120 sha256=67c806a19af3 code=200 nonet=PASS secs=9.5`; H1 rows = [applied: mark of element 20898 = "W-01"] + [YELLOW:
move, rvtio_unsupported], DOM 2 rows; H2 the downloaded `.edited.rvt` on disk = `output_sha256` (the same 67c806a1… as W-RVT-APPLY: the write is
deterministic), result JSON downloaded; RED instrument stopped → `reason=no_instrument`, no file. **Its first run was RED for a real reason:** 294
YELLOW "GEOM_INSERT not mapped" rows = the Modeller's own `provenance:'derived:grid'` columns placed at open (no user action): fixed in
rvt_delta.js (T-G4 D9b), not hidden in the UI.
### T-G7 reopen on the Viewer — W-RVT-REOPEN
The edited .rvt reopens through the Viewer's own Open door (`?rvt=1`); decision 2 puts the Mark into its IFC; the Viewer import's
`§CIVIL_PSETS` pass also runs when the header carries `RvtSavedParameters`, keeping ONLY that pset (every other building import unchanged,
`§RVT_PSETS kept=`); the info panel shows a "Revit" block (Mark, Comments) for the picked element. **Witness:** headless Viewer opens the
edited file → in the reopened DB, `element_psets` (window 20898's guid, `RvtSavedParameters`, `Mark`) = `W-01`; the source file gives `93`
(RED control: the same check against the source must FAIL); the pick path renders the block with that value (DOM text read, not pixels).
Also run once on one team .rvt (local only): the reopen path opens it and the witness logs the kept-pset counts (no values, no names in git).
**T-G7 RESULT 2026-12-16 ✅ W-RVT-REOPEN `judged=5 fail=0 verdict=PASS`** (bim-ootb `viewer/tests/witness_rvt_reopen.js`, log `rt/g7.log`): the G6
download reopened through the Viewer's Open door (`?rvt=1`, tab route): `§RVT_SAVED_PARAMS asked=1047 mark=6 … secs=1.0`, `§RVT_PSETS kept=6
(pset RvtSavedParameters only)`, R1 DB Mark = `W-01`, R3 info panel `§RVT_INFO … Mark="W-01"`; R2 the source through the same door = `93`; R4 a plain
IFC (Duplex_ARC.ifc) keeps 0 rows and logs no `§RVT_PSETS`; T one team file (160 MB, Vault dialog → Continue in browser): opened, `asked=4141
mark=32 comments=57 … wasm_mb=1430 cloud=false workshared=true`, 91 rows kept on 83 elements. Its first run was FAIL on R4 only: the check read
the Viewer's start page, which has no building (vacuous): R4 now imports a real plain IFC.
**Round trip, end to end, on the public file:** read 93 (rvt-rs) → set W-01 (one signed row) → RvtIO writes it through the no-network contract
(two-reader proof GREEN) → downloaded → reopened → rvt-rs reads W-01. Not covered here: G1 (release), G2 (flag flip), G8 (the tour), Windows.

### T-G1 install locally — the instrument's release (SPEC 2026-12-16, written before the code) — W-RVT-RELEASE
**What ships:** a GitHub pre-release of bim-ootb, tag `rvt-vault-v<version>-rc.<n>` (the owner promotes it), built ONLY by Actions
(`.github/workflows/rvt-vault-release.yml`, on that tag pattern; no local binary is ever uploaded). One archive per platform:
`rvt-vault-<version>-linux-x64.tar.gz`, `-macos-arm64.tar.gz`, `-windows-x64.zip`, each holding: `rvt-vault[.exe]` (cargo `--locked`, the
pinned reader rvt-rs 0.29.0 @ 4980cbe); `rvtio/` = RvtIO.Cli published SELF-CONTAINED for that platform (`dotnet publish src/RvtIO.Cli -f net8.0
-r <rid> --self-contained`, source IOExtend/RvtIO at the pinned `14db78c024f45a62e5e6e41e7cf9b592e586948d`, so the user installs no .NET);
`LICENSES/`: bim-ootb's MIT, rvt-rs's LICENSE + NOTICE (Apache-2.0 §4), RvtIO's LICENSE (MIT) + its THIRD-PARTY-NOTICES.md (OpenMcdf MPL-2.0,
SharpZipLib, BouncyCastle, IOScene, NwcIO); `README.md` (the tools/rvt-vault README); `NOTICE.md` naming each component, version, source and
licence. Plus `SHA256SUMS` over the archives; the release notes print the same sums. The Vault dialog's Install link opens the releases page
filtered to the tag prefix; its panel prints no sum yet (until a promoted release exists).
**The instrument finds RvtIO beside itself** (`rvtio/RvtIO.Cli[.exe]`, else `--rvtio <exe>`, else the lane's traced `--rvtio-nonet <wrapper>`);
`§VAULT_LISTEN … apply=rvtio-bundled|rvtio-nonet|off`.
**No-network on the user's machine — what the instrument itself enforces, every platform:** (1) it binds 127.0.0.1 only and makes no outbound
connection (its source holds one network call, `TcpListener::bind(("127.0.0.1", port))`: grep-checked by the witness); (2) the RvtIO child runs
with `DOTNET_EnableDiagnostics=0` (no diagnostics IPC socket, the one socket measured by §RVTIO-NONET), telemetry and logo off, its working
folder the private temp folder; (3) it accepts requests only from the Viewer's origins. In bundled mode the result says `nonet: "SELF"`
(self-enforced, not traced). **The traced proof is a LINUX witness:** the downloaded instrument + its bundled RvtIO under `strace -f`: the only
INET socket is the listener bound to 127.0.0.1, `connect=0`, and RvtIO opens no socket. **G1b (NOT built now):** Windows / macOS enforcement
(a per-program outbound firewall rule the user may add, or a connection check at start-up) is its own row.
**W-RVT-RELEASE** (`scripts/rvt_bridge/w_rvt_release.py`, bim-compiler): (a) the release exists, is a PRE-release, has the 3 archives +
SHA256SUMS, and every archive's SHA-256 matches; (b) the Linux archive holds the binary, `rvtio/RvtIO.Cli`, and the licence files (RvtIO LICENSE,
THIRD-PARTY-NOTICES naming OpenMcdf MPL-2.0, rvt-rs LICENSE + NOTICE); (c) the DOWNLOADED Linux instrument converts the public fixture
(`/v1/convert`: entities > 0, 6 IfcWindow) and (d) runs W-RVT-APPLY in bundled mode (`VAULT_BIN=<downloaded>`, no wrapper; A1–F GREEN, A1
accepts `nonet=SELF`); (e) the whole run under strace: INET sockets = 1 (the listener, 127.0.0.1), connect = 0. RED: a tampered archive (one
byte) fails (a); a release lacking `rvtio/` → (d) `no_rvtio`. Windows / macOS archives are judged by (a) only (CI built them; nothing here runs them).
**T-G1 RESULT 2026-12-16 ✅ W-RVT-RELEASE `verdict=GREEN judged=5 fail=0`** on `rvt-vault-v0.2.0-rc.1` (log `rt/g1_green.log`; workflow bim-ootb #4054,
all 3 platforms built on the first run: Linux x64, macOS arm64, Windows x64): (a) PRE-release, 3 archives, all match SHA256SUMS; (b) the Linux
archive holds the binary, `rvtio/RvtIO.Cli` self-contained (`libcoreclr.so` inside), every licence file, OpenMcdf MPL-2.0 named; (c) the DOWNLOADED
program, no .NET on the path, converts the fixture: 66,719 entities, 6 IfcWindow, 3.6 s, `§VAULT_LISTEN … apply=rvtio-bundled`; (d) W-RVT-APPLY in
bundled mode `judged=7 fail=0 verdict=GREEN` incl. `§RVT_WNUM_VERDICT … verdict=GREEN`; (e) traced `inet_sockets=1 binds=1 bind_127=True connect=0
unix_or_netlink=0`. RED first: one byte of the downloaded Linux archive inverted → (a) FAIL (+ (b) cannot unpack). The same direct mode was GREEN
locally first (`rt/g1_direct.log`). `rc.2` was then cut from main (`05e987cd`, same inputs: tools/rvt-vault, workflow, reader licences) for clean provenance:
**W-RVT-RELEASE on rc.2 `verdict=GREEN judged=5 fail=0`** (`rt/g1_rc2.log`; convert 4.9 s); rc.1 (built from the PR branch) was deleted. The owner promotes rc.2. W-RVT-APPLY gained `VAULT_BUNDLED` / `VAULT_RVTIO` / `STRACE_OUT` and check N; under strace it stops the traced
instrument by its port (strace forwards no SIGTERM: the first traced run hung there).
**G1b (named, not built):** Windows / macOS no-network enforcement beyond what the instrument does itself.
### T-G2 flip `?rvt=1` on (SPEC 2026-12-16) — W-RVT-OPEN without the flag
1. **Measure first:** headless Chromium, the LIVE https Viewer origin (GitHub Pages) calling `http://127.0.0.1:47800/v1/hello` and `/v1/convert`
   against the running instrument: record what the browser does (Private Network Access preflight with `Access-Control-Request-Private-Network`,
   mixed-content block or allow, the console message). The instrument already answers every allowed-origin preflight with
   `Access-Control-Allow-Private-Network: true`; change it only if the measurement says so. Logged `§RVT_PNA_MEASURE origin=… hello=… convert=…`.
2. Then the gate: `rvt` ON unless `?rvt=0` (the kill switch), in the Viewer (`A.rvtOpenOn`) and the Modeller (`_rvtOn`); a `localStorage`
   `rvt_off=1` also switches it off (owner's emergency switch with no deploy). The 14 MB reader stays lazy (boot-weight ratchet PASS).
3. **Witness:** W-RVT-OPEN phase A becomes "without any flag a .rvt IS accepted" and a new phase A0 "with `?rvt=0` it is refused
   (`reason=flag_off`)"; phase C runs with no flag on the PUBLIC fixture; W-RVT-PROP-EDIT runs without `?rvt=1`.

**T-G2 RESULT 2026-12-16 ✅ W-RVT-OPEN `verdict=PASS` with NO flag** (bim-ootb #4055; log `rt/g2/w_open_green.log`): A `?rvt=0` refused
(`flag_off`, no DB route); C the public fixture with no flag: tab IFC EQUAL to native (66,719 entities), 834 elements imported, YELLOW after the
reload; B INCONCLUSIVE (no file over the 160 MB gate given). RED: the same witness against main's scene.js → C FAIL (refused). W-RVT-PROP-EDIT
with no flag: PASS. Boot weight PASS, manifest PASS.
- **Measured (step 1), headless Chrome 147, LIVE origin `https://red1oon.github.io` → `http://127.0.0.1:47800`:** no grant → both calls blocked,
  console *"Permission was denied for this request to access the `loopback` address space"* (Chrome's local-network permission; a real user gets a
  prompt). Granting `localNetworkAccess` did NOT unblock it; granting `loopbackNetwork` did: hello 200, convert 200 (913 KB → 168 KB IFC). No
  mixed-content block; the instrument's existing CORS + `Access-Control-Allow-Private-Network` headers needed no change. The Vault dialog now tells
  the user to choose Allow. Not measured: Edge / Firefox / Safari, and the prompt's exact wording in a headed browser.
- Kill switch: `?rvt=0` or `localStorage rvt_off=1` (Viewer and Modeller).
## §RVT-TOUR AUDIT 2026-12-16 — RVT_LANE REDEMPTION GATE row G8: do the tour features work on a building opened from a .rvt? (measured, nothing built)
Method: the .rvt is opened through the Viewer's own Open door (`?rvt=1`; the 167 MB file through the running local instrument `tools/rvt-vault`, §RVT-VAULT-HELPER),
the opened building DB is exported once (`scripts/rvt_bridge/rvt_open_export.js`), and each feature is run with ITS OWN witness pointed at that DB (witness code unchanged;
where a witness hard-codes its building, a copy with that ONE path swapped). Features with no DB-parametric witness got the smallest whitebox probe
(`scripts/rvt_bridge/rvt_tour_probe.js`: `§`-log values and numbers read off app state, no screenshots). Every run was compared with the same witness on its usual IFC
building (Duplex, or the witness's own default). Software GL, headless, Xvfb, no network beyond localhost, no paid model. Logs: `~/.cache/rvt_bridge/runs/tour/` (private).
Fixtures: `fixture=public` = magnetar-io MIT `2024_Core_Interior.rvt` (opens to 834 elements; 15 storeys; walls / columns / doors / windows / slabs); `fixture=pjam_S` = one real
project structure file (owner 2026-12-16 allowed one real project file; opens through the helper in 24 s to 4,043 elements, no doors, no rooms). The file and its DB never leave `~/.cache`.

### The lines (`§RVT_TOUR feature=<name> witness=<file or none> verdict=PASS|FAIL|INCONCLUSIVE reason=<short>`)
```
§RVT_TOUR fixture=public feature=plan2d witness=none(whitebox rvt_tour_probe.js plan2d; wing_2d_browser needs >=3 storeys + a 2d sidecar) verdict=PASS reason=grid 11x5 lines read from the DB, 2 plan views drawn, door arcs see 14 doors; Front/Back/Left/Right elevations draw 0 edges (same 0 on Duplex); the GF preset picks 'Level 4' (row G8a)
§RVT_TOUR fixture=public feature=modeller witness=modeller/tests/witness_ifc_reopen_ride.js (IFC_FILE = the file's own IFC) verdict=PASS reason=same as Duplex: F1 F2 F4 pass (a 0.5 m wall move carries its 3 doors 0.5000 m each, other door 0.0000, 3 riders = 3 fills rows); F3 (undo/redo row-count wording) FAILS IDENTICALLY on Duplex (pre-existing, not .rvt)
§RVT_TOUR fixture=public feature=erp_dashboard witness=viewer/tests/witness_cost_one_basis.js + capex/tests/witness_fold_one_schedule.js + capex/tests/witness_taskdates.js verdict=PASS reason=Ask total = Find bar = > ERP push = oracle to the cent (C1-C5 5/5 on the .rvt building; the witness's other 4 checks are its Duplex slot), Project Order folded from the building: 4 phases / 40 tasks / 55 lines, 11/11 and 9/9 incl. the Schedule tab's 40 bars == 40 task rows
§RVT_TOUR fixture=public feature=4d5d_html witness=viewer/tests/witness_viewer_export_menu.js (copy, DB swapped) verdict=PASS reason=15/15: 4D schedule made (40 tasks) and MSP / PMXML / XER byte-equal to the drawer, 5D opens boq_charts.html and writes the .xlsx, IFC / BCF / DB exports ok; cache_4d_run schedules 834/834
§RVT_TOUR fixture=public feature=measure witness=viewer/tests/witness_measure_item.js + whitebox rvt_tour_probe.js measure verdict=PASS reason=witness judged only 1 of 400 candidates (399 occluded from its from-above aim in a 15-storey stack; its 2 vacuity checks fail, one of them also on Duplex); the judged row L/W/H = raw-blob oracle, area = own triangles; whitebox 28/28 double-clicks resolve the element under the cursor (slab, wall, column, door) (row G8e)
§RVT_TOUR fixture=public feature=clash witness=viewer/tests/witness_clash_mesh_narrowphase.js verdict=PASS reason=339 broad pairs, 328 mesh-true, I1 I2 I3 I4 I6 pass with an independent oracle; I5 (synthetic cases) fails identically on Duplex, which also fails I4
§RVT_TOUR fixture=public feature=share witness=none(whitebox rvt_tour_probe.js share) verdict=PASS reason=share URL carries the typed camera, the link reopens the same 834-element building at 0.00 m from the shared pose, a clash link lands on its two elements (5/5, same 4/4 on Duplex)
§RVT_TOUR fixture=public feature=walk_mobile witness=none(whitebox rvt_tour_probe.js walk, Pixel-7 emulation) verdict=PASS reason=phone path on, camera 3.00 m outside a real IfcDoor at eye height, a 60 deg phone turn turns the view 60.0 deg, 5 steps move 3.000 m (7/7, same on Duplex). Voice-guided "walk there" (probe_walk_there) is INCONCLUSIVE on this DB: no room graph (row G8g)
§RVT_TOUR fixture=pjam_S feature=plan2d witness=none(whitebox) verdict=PASS reason=grid 8x8 read, 2 plan views drawn; door-arc check not judged (0 IfcDoor in a structure file); elevations 0 edges as above
§RVT_TOUR fixture=pjam_S feature=modeller witness=modeller/tests/witness_ifc_reopen_ride.js verdict=INCONCLUSIVE reason=the Modeller opens it (4,043 of 4,046 kept, 9.4 s) but the witness needs a door-hosting wall and a structure file has none (3 void-only rows, 0 filled): the move/undo was not judged (row G8d)
§RVT_TOUR fixture=pjam_S feature=erp_dashboard witness=witness_cost_one_basis.js + witness_fold_one_schedule.js + witness_taskdates.js verdict=PASS reason=C1-C5 5/5 on the .rvt building to the cent, fold 11/11, task dates 9/9 on 4,038 scheduled elements
§RVT_TOUR fixture=pjam_S feature=4d5d_html witness=witness_viewer_export_menu.js (copy, DB swapped) verdict=PASS reason=14 of 15 pass incl. schedule MSP/PMXML/XER (14-15 tasks) and the 5D .xlsx (PK, logged); the 15th (E8) fails only because the witness reads the file name with \S+ and the building name holds spaces (row G8f)
§RVT_TOUR fixture=pjam_S feature=measure witness=witness_measure_item.js + whitebox verdict=PASS reason=12 judged (33 of 45 unreachable), 8 pass / 2 fail = the SAME two failures as Duplex; whitebox 13/13 double-clicks (beam, footing, proxy, wall)
§RVT_TOUR fixture=pjam_S feature=clash witness=witness_clash_mesh_narrowphase.js verdict=INCONCLUSIVE reason=the witness's independent oracle judged 0 of 2,936 broad pairs (geometry not resident: 2,899 'hash-not-in-cache'), so its I1 / I3 passes are vacuous and I4 had 0 samples; the module itself reports 1,099 mesh-true + 511 contained, 62.6 % of bbox pairs rejected (row G8c)
§RVT_TOUR fixture=pjam_S feature=share witness=none(whitebox) verdict=PASS reason=5/5 incl. a clash link landing on its two elements
§RVT_TOUR fixture=pjam_S feature=walk_mobile witness=none(whitebox) verdict=PASS reason=5/5 (gyro 60.0 deg, 5 steps = 3.000 m); door checks not judged: no IfcDoor, the walk falls back to the building centre
```
Notes the lines do not carry: (1) CORRECTED 2026-12-16 (see §RVT-TOUR FIXES, slab finding): the 5D slab quantity is NOT the mesh area of both faces; it is the bounding box's largest face (`_AREA_EXPR_SC`), which overstates irregular slabs; (2) every "same on Duplex" came from running the identical witness on the usual IFC building in the same session.

### Gap rows (also added to RVT_LANE REDEMPTION GATE as G8a-G8g; none is a FAIL of an .rvt feature, five are witness blind spots, two are product gaps)
| row | kind | what breaks | where | smallest fix |
|---|---|---|---|---|
| G8a | product, observed | 2D plan "GF" preset shows the wrong storey on the public building: it picks 'Level 4 - Wall Layouts 2' (door-aware sort: most doors wins) while 'Level 1' holds 1 door | `viewer/grid_overlay.js` §GRID_STOREY door-aware sort | choose the lowest storey that has >= 1 door (or the lowest by elevation); witness: a plan-preset witness on this DB |
| G8b | product, not .rvt-specific | Front / Back / Left / Right elevations log `edges=0` on both .rvt buildings and on Duplex: the 2D collage cannot show elevations | `viewer/grid_overlay.js` §GRID_VIEW contours=elevation | find why the edge list is empty (software GL? silhouette source), then a witness that counts edges > 0 |
| G8c | witness blind, INCONCLUSIVE | clash oracle judges 0 of 2,936 pairs on the structure file (geometry hash not in `A.meshCache`) | `viewer/tests/witness_clash_mesh_narrowphase.js` oracle reads `A.meshCache` | oracle loads the geometry by hash from `component_geometries` instead of the cache |
| G8d | witness blind, INCONCLUSIVE | the Modeller move/undo witness needs a wall that hosts a door: structure files have none | `modeller/tests/witness_ifc_reopen_ride.js` host choice | fall back to any wall (the move + undo does not depend on fills) |
| G8e | witness thin | measure witness reaches 1 of 400 candidates on the public 15-storey building (aims from above, slabs cover everything) | `viewer/tests/witness_measure_item.js` aim | aim from outside at mid-height, or hide other elements before the raycast |
| G8f | witness defect (one line) | `witness_viewer_export_menu.js` E8 compares the logged file name with `/file=(\S+)/`: a building name with a space (every .rvt named "X - S") fails a correct export | `viewer/tests/witness_viewer_export_menu.js` line ~206 | match `file=(.+?\.xlsx)` |
| G8g | product, not .rvt-specific | voice-guided "walk there" is INCONCLUSIVE (no clash with a route): the room graph reads `spatial_structure`, which the Viewer's IFC import does not write (it writes `ifc_spaces`: 116 rooms in the public DB, none in the structure file) | `common/room_graph.js` line ~323, `viewer/go_there.js`, `viewer/import_db_builder.js` §IMPORT_SPACES | room graph falls back to `ifc_spaces`; witness: `probe_walk_there` on this DB gets a route of >= 3 doors |

Reproduce: `OOTB_ROOT=<bim-ootb> RVT=<file.rvt> TAG=<name> node scripts/rvt_bridge/rvt_open_export.js`, then `node scripts/rvt_bridge/rvt_tour_probe.js <plan2d|share|walk|measure> <db> <label>`; the witnesses are run as named above with `BLDS` / `BLD` / `BLD_DIR` / `SHED_DB` / `IFC_FILE` / `BLD_DIR` + `node scripts/cache_4d_run.js <name>` pointing at the opened DB.
Pre-existing findings on the usual IFC buildings seen on the way (not .rvt): `witness_ifc_reopen_ride` F3, `witness_clash_mesh_narrowphase` I4 / I5, `witness_measure_item` two vacuity checks.


## §RVT-TOUR FIXES 2026-12-16 — rows G8a-G8g worked (owner: "fix the gaps of the whole process before the film"). Each: spec (the row above) → RED → fix → witness GREEN. bim-ootb PRs, auto-merge
| row | PR | witness | RED (main) | GREEN |
|---|---|---|---|---|
| G8g | #4056 | `viewer/tests/witness_room_graph_ifc_spaces.js` (HHS rooms moved into `ifc_spaces`, same room nodes + E1 edges) + `probe_walk_there.js` (`PWT_DB`, `PWT_MIN_DOORS`) | 3 of 4 fail (0 rooms); Duplex opened from its IFC: 140 clash places, 0 routes | 4/4; Duplex IFC-opened: 25 routes, each ends at the clash point (P1b, P2, P2b, P3 pass); HHS unchanged 13/13 |
| G8b | #4057 | `viewer/tests/witness_elevation_edges.js` (4 faces; elements == independent sql.js count) | 0 / 0 on Duplex and the public .rvt | Duplex 132/132, public 834/834, structure file 3,987/3,987 |
| G8a | #4058 | `viewer/tests/witness_plan_gf_preset.js` | 3 fail on Duplex ('Level 2') and public ('Level 4') | GF = lowest storey with a door on both; structure file (no doors) INCONCLUSIVE, said so |
| G8f | #4059 | `witness_viewer_export_menu.js` (`EXPORT_MENU_DB`) | 14/15 on the structure file (E8) | 15/15 |
| G8d | #4059 | `modeller/tests/witness_ifc_reopen_ride.js` | INCONCLUSIVE on the structure file; F3 failed on Duplex | structure file F2 + F3 judged (F1 / F4 N/A by name); Duplex and public 4/4 |
| G8c | #4059 | `witness_clash_mesh_narrowphase.js` (oracle builds its own geometry) | oracle judged 0 of 2,936 | judged 2,936 of 2,936: I1 PASS, I3 FAIL (new finding G8h) |
| G8e | #4059 | `witness_measure_item.js` (five aims) | judged 1 of 400 on the public building | judged 12 of 21 |
Root causes worth keeping: **G8b** `viewer/elevation.js` `loadGeometry()` selected `vertex_count, face_count`, columns no shipped DB has; the throw was swallowed; every elevation on every building drew nothing (counts now come from the blob lengths). **G8g** the Viewer's IFC import keeps rooms in `ifc_spaces` and, by design, never writes `spatial_structure`; the room graph and Go there read only `spatial_structure`. Real exits also need `storey_walkable_raster` (an offline build, `scripts/build_storey_walkable_raster.js`, which now runs on an IFC-opened DB because the graph reads `ifc_spaces`): the public .rvt building has no door to the outside (exits = 0), so "walk there" stays INCONCLUSIVE on it by the data, not by a bug.
New rows from the fixes: **G8g2** the IFC import does not build `storey_walkable_raster`, so an IFC-opened building has no entrance door for "walk there" until the offline script is run (fix: run the builder in the import worker, or lazily on first Go there); **G8h** the clash module's OBB stage clears pairs the mesh oracle says penetrate: Duplex 10 of 528, public .rvt 2 of 339, structure file 8 of 2,936 (classes wall / beam / column / slab) — not .rvt-specific, belongs to the clash lane (witness I3 now FAILS honestly; before, the oracle could not see them).
After-fix tour lines (`~/.cache/rvt_bridge/runs/tour/tour_summary.log`): `fixture=pjam_S feature=modeller verdict=PASS` (F2 F3 judged on a plain element), `fixture=pjam_S feature=clash verdict=FAIL reason=oracle judges 2,936 of 2,936; I1 pass, I3 fail = G8h (Duplex fails it too)`, `fixture=public feature=clash verdict=FAIL reason=same I3 finding, 2 of 339`, `fixture=public feature=measure verdict=PASS reason=witness judged 12`, `fixture=pjam_S feature=4d5d_html verdict=PASS 15/15`, `fixture=public|Duplex feature=walk_there verdict=PASS (Duplex IFC-opened: 25 routes) / INCONCLUSIVE (public: exits=0, no outside door)`.

### §RVT-TOUR FIXES, second pass 2026-12-16 — G8h (root cause, NOT a module bug: stopped, design call) and G8g2 (fixed, bim-ootb #4060)
**G8h root cause (measured, no code changed).** The 20 pairs the OBB stage clears while the mesh oracle says "penetrate" (Duplex 10 of 528, public .rvt 2 of 339, structure file 8 of 2,936) all have an OBB penetration depth **at or below 1 mm**: 18 of 20 are 1e-9 to 1e-6 m (two boxes touching face to face; the loose axis-aligned boxes still overlap by 3-25 cm because the elements are rotated), the other two 0.42 mm and 0.99999 mm. `viewer/clash_narrow.js`: `obbOf` l.102 builds the box from the LOCAL mesh box placed by the instance matrix (correct, no bbox_x/y/z), `satDepth` l.113 is the 15-axis SAT, and `testPair` clears a pair when `depth < TOUCH_EPS` (TOUCH_EPS = 0.001 m, l.37): the documented touch policy ("overlapping by less than a modelling contact"). The oracle (`witness_clash_mesh_narrowphase.js`) calls a pair a hit when any triangle-pair intersection segment is longer than 1 mm; for two flat faces in contact the triangle library returns an edge-length segment, so it says "penetrate". The module's OWN mesh stage has the same rule and the same blind spot, documented as S7b "RED on main" (`clash_narrow.js` l.335 §OVERLAP_FLAT): flat contacts are 4 of 373 CLASH pairs on Duplex, 0 of 328 on the public .rvt, 37 of 1,099 on the structure file. Changing either side so that a flat contact is "touch, not clash" at the mesh stage is the open owner call recorded in MEP_CLASH_REVEAL_MOVIE.md §MESH_OVERLAP_DEPTH MEASURED, so it is NOT made here. Clash counts before = after (Duplex 373 CLASH, public .rvt 328, structure file 1,099 + 511 contained): nothing changed. What the witness shows honestly: I3 fails on all three DBs only for flat or sub-millimetre contacts; I1 / I2 / I4 / I6 pass on all three. Smallest fix if the owner decides flat contact = not a clash: in `enumerateContact` (l.~290) count a segment as touch when both triangles lie within TOUCH_EPS of each other's plane (and give the oracle the same plane-distance rule, independently written); S7b then passes and I5 goes green.
**G8g2 result (PR #4060).** Builder moved verbatim into `common/storey_raster_build.js` (dual-export, read at call time so no load-order dependency); `scripts/build_storey_walkable_raster.js` now calls it, its SQL output byte-identical on the public .rvt DB; `viewer/go_there.js` `_ensureRaster()` builds the table once per opened DB (only when the table is absent AND the building keeps rooms in `ifc_spaces`; in memory, never written to the file). Manifest round trip 49/49. Witness `probe_walk_there.js`: RED on main: Duplex opened from its IFC 45 clash places, 45 no-route, INCONCLUSIVE; GREEN: 25 routes, 9 checks judged, 8 pass. HHS (has the table) unchanged, 13/13, nothing built. PERF BUDGET line `§GO_THERE_RASTER`: Duplex 3 storeys, 1,424 B, 44,472 vertices read, 17 ms, heap 51 -> 51 MB; public .rvt 10 storeys, 37 KB, 11,254 vertices, 101 ms, heap 38 -> 38 MB. The public .rvt building (and the small sample house) stay INCONCLUSIVE for "walk there" by their DATA: the raster is built, there is no door to the outside (exits = 0), so no entrance route exists. Open: **G8g3** `probe_walk_there` P1b (walk starts at the route's entrance door) fails about half of identical runs on the IFC-opened Duplex: the walk's start door differs from the route's entrance (camera (5.60, -8.88) vs entrance (0.17, -1.61)); not a timing race (a wait did not change it); two exit candidates, two code paths (`entranceRoute` vs the walk start); P4 / P5 are N/A below 3 doors by construction.

### Slab 5D quantity — INVESTIGATION (not fixed; belongs to the 5D lane, the coordinator decides with the owner)
**Correction first:** my earlier note ("the slab quantity is the mesh area of BOTH faces") was wrong. The 5D area for an M2 class is the **bounding box's largest face**: `MAX(bx,by,bz) × (the larger of the other two)`. The 2,438 m2 figure was the Measure tool's mesh area (both faces of a 1,219 m2 slab).
Measured 2026-12-16 (sql.js / python straight from the DBs; slabs only):
| building | slabs | 5D quantity (bbox face) | mesh area, one face (mesh / 2) | the IFC's own Qto GrossArea | 5D / mesh |
|---|---|---|---|---|---|
| public .rvt building | 80 | 116,198 m2 | 60,039 m2 | 57,738 m2 (79 slabs carry one; `Qto` names: GrossArea only) | 1.94 (5D / IFC Qto 2.01) |
| Duplex (IFC-opened and extracted DB agree) | 21 | 769 m2 | 710 m2 | none in the file | 1.08 |
The public interior's 11.4 M is therefore mostly this rule: irregular slabs (rings, L-shapes) are priced as their full bounding rectangle (example: one slab prices 1,670 m2 for a 315 m2 mesh). The .rvt route is not the cause; Duplex shows the same rule at 1.08, and HHS was measured 2.43x by the earlier §COST-ONE-BASIS sweep (CAPEX_DASHBOARD: 10,556 m2 true vs 25,600 priced).
**Owner functions (the same expression, FOUR copies):** `viewer/nf_highlight_cost.js:443` `_AREA_EXPR_SC` (the one the Find bar, Ask and the > ERP push use via `A.costBasis`), `capex/tools/fold_inputs.js:13` `areaExpr` (the Project Order fold), `viewer/analysis_sidecar.js:68` (BOQ / sidecar), `viewer/schedule_author.js:307` `_AREA_EXPR` (4D work content).
**Spec:** bim-ootb `prompts/CAPEX_DASHBOARD.md` §COST-ONE-BASIS ("rate x quantity in the rate's own unit"; M2 = dominant-face area) already records the overstatement and an unmerged candidate fix: branch `feat/cost-mesh-area` @ `9f758f46` (`viewer/mesh_volume.js` `planAreaOf` / `deriveArea`, mesh area for IfcSlab rows whose every element has a usable mesh, `basis:'mesh'|'bbox'` per row), held because the other pricing paths (`ProjOrderState.pricedRowsFor`, `fold_inputs`, the sidecar) would disagree: the one-basis rule.
**Smallest fix:** one shared quantity function (mesh plan area where the mesh is usable, bbox face otherwise) used by all four copies at once, witness = W-COST-ONE-BASIS C4's oracle moved to the same basis. Owner calls already listed there: walls net or gross of openings, IfcPlate, per-row all-or-nothing vs per-element, split buildings (no mesh) stay bbox.


## §RVT-SCHOOL-ELEC-WALK — can the Modeller's MEP walk add Electrical to the team's .rvt school? INVESTIGATION 2026-12-19 (owner: *"the bim-ootb/RVT school building seems well furnished but lacking Electrical fixtures can we MEP walk it in Modeller? … Investigate first."*). Counts only: the file is the team's private set (RVT_LANE standing rule). Nothing was built or committed to the model.
**Method:** the shipped walker, dry (`modeller/tools/walk_node.js` `loadStack` → `openBuildingRules` → `walkLive` → `summarize`, the same calls as `modeller/tools/walk_cli.js`, which only takes buildings in the Modeller's Open list), on the Viewer DB the .rvt open produced; log read in full.
**What the file holds (three sources agree):** our .rvt read and the Autodesk-written .nwd copy both carry **0** electrical elements and **14** ceilings; our read has 6,749 ARC / 1,226 plumbing / 714 STR / 5 other; 67 named rooms (66 distinct). So the missing Electrical is the source's, not the reader's.
**Dry walk, ELEC (5.1 s):** rules = `terminal_rules.db` (the name matches neither the residential nor the farm pattern of `common/walk_rules.js`, so the large-complex class), room schedule borrowed from `duplex_rules.db` (`SCHEDULE_SOURCE`, "projected rows, not measured on this class"). Result **1,503 items: 195 placed by room schedule, 1,308 provisional** (storey-band cadence measured on the Terminal) — 1,257 light fixtures, 195 flow terminals, 51 appliances. Rooms: 66 → **28 typed** (exact 7, alias 1, word 20), **38 untyped** (school room words — workshop, kitchen, store, staff, co-op shop … — are not in `rule_space_alias`), 21 served by a schedule. Lights: **1,257 of 1,257 have no ceiling host** (`§WALK-AREAHOST hosts=14 bound=0`), so they float at band heights. Data points: 56 refused, no real mesh in the catalog (`§LOD400-REFUSE`, correct: never a fallback shape).
**Reading:** the walk RUNS on a .rvt-opened building, but on this school most of what it would add is provisional: Terminal (airport) cadence, a residential room schedule, 58 % of rooms untyped, lights with nothing to hang from. Three gaps, each data, not code:
1. **School room words** → rows in `rule_space_alias` (the owner is a native Malay speaker; the words come from the file's own 66 room names, mapped to existing types). Lifts the typed share; costs no code (§DISC_WALK_SPACE_TYPE_WORDS resolution order).
2. **Building class:** a school is neither the residential nor the Terminal class (WalkerDoctrine §1: the walk axis is BUILDING-CLASS). No institutional reference is mined, so there is no measured cadence for a school. ⛔ owner question (one): walk a school as the large-complex class (today), or mine an institutional class from a school IFC the owner has?
3. **Ceilings:** 14 in the source, so lights cannot host; that is the source's state (the .nwd agrees), not ours to invent.
**Not checked:** a committed walk in the Modeller tab (clash gate against live placements, render), and the walk of ACMV/FP/PLB on this file. Pointer for 'resume rvt': bim-ootb `prompts/RVT_LANE.md`.
**Update 2026-12-19 (later, owner decisions):** (1) school room words added (bim-ootb #4113, DISC_WALK_SPACE_TYPE_WORDS §10: 21 → 55 of 57 labels); (2) owner: *"normal room only MEP walking"* → rule 5b (bim-ootb #4115, DISC_WALK_SCHEDULE_SOURCE §7, W-ROOM-ONLY 39/0): the school walks rooms only, 0 band items (dry: ELEC 768, ACMV 55, FP 233, PLB 43). The Terminal holds no rooms, so it cannot teach per-room rules; the room lists (classroom, office, staffroom, store, toilet …: light, ceiling fan, socket, switch, air-con point, sprinkler, diffuser) are the shared projected schedule. (3) Owner: the film walks the SCHOOL; the Jebel .rvt names MAY be shown in the file chooser.
**Chain measured in the real Modeller page (W-WALKED-EXPORT-DB on the school's Viewer DB, PASS 4/0):** Walk All Services placed ELEC 768 / ACMV 55 / FP 233, all 1,056 committed and present in the exported IFC. **Two film blockers found:** (a) every walked item is written as `IfcFlowTerminal` named `IfcFlowTerminal <n>`, so the Viewer's Find panel would list one anonymous group, not lights / fans / sockets (the device id and class — LIGHT, CEILING_FAN, OUTLET, IfcLightFixture, IfcOutlet … — are in the schedule row and are lost at the IFC write); (b) the export carries 0 storeys (`storeys:0`, all 8,868 contained in the building), so Find cannot group by floor. Both must be fixed before the Find-panel before / after shot.
**FILM PLAN (owner 2026-12-19; brief to write before any take):** Viewer Find panel BEFORE (school: no lights / fans / sockets listed) → Modeller Open: the file chooser, the Jebel .rvt files picked one by one, the new progress bar → the school opened, Walk up close (devices appearing in rooms) → zoom out, Find selection of the walked items → Viewer Find panel AFTER. Rules: split screen + real key sounds, voice after the return key; films never pushed; the school stays counts-only (no file name, no room names on screen beyond what the owner clears). Open: (a) and (b) above; the instrument must be running for the Jebel picks; a 7-file merge in one Viewer scene is unmeasured.
