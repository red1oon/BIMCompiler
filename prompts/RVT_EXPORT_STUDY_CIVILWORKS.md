# ⚠ DO NOT REMOVE — STUDY (novelty): can the Civil Works model be written out as a Revit .rvt?
SCOPE: THEORY / CONCEPT PROVING ONLY (owner 2026-12-18: "just in theory for concept proving, not for production use. Not part of the scope nor film"): not part of the prospect work, the film, or any deliverable. A study plan only, to be merged into `prompts/RVT_LANE.md` (on master; not in this working branch) as its own section. Nothing is built or run.
The owner (2026-12-18): "on the rvt write out it is to prove if it works. It is a novelty to study." Read the log after every run; a verdict that judged nothing is INCONCLUSIVE, never PASS.
Names: say "Civil Works" only (no project or agency names, per the owner's rule of 2026-12-18).

## 1. What is known (from the lane's own records, 2026-12-18)
- Lane rule (RVT_LANE.md, "Reading"): Revit CREATES; this lane MAINTAINS and INTEROPERATES: no element creation (insert, wall, slab, loft ...).
- Control table `modeller/rvt_write_capability.json`: insert / move / delete = `engine_refuses` for RvtIO (write scope is parameters only); the other geometry kinds are `untested`; only window Mark (`revit_opened`) and a few Comments rows are proven.
- So "Civil Works → .rvt" is NOT a gap in one witness: no route creates elements. The study asks which route could, and what proves it.

## 2. The ladder (each rung = one measurable claim, in this order; stop at the first that fails)
| Rung | Claim | Route | Proof (a data row, not eyes) |
|---|---|---|---|
| R0 | a person with Revit imports the source IFC and saves a .rvt | Revit's own IFC import, on a Revit machine | our reader (rvt-rs) and RvtIO read the saved file: element count and classes == the acceptance targets (section 3); an independent count by IFC class |
| R1 | the same on the SMALL slice first (section 3 slice S1) | as R0 | same, plus the file opens in a second Revit release if available |
| R2 | ~~a commercial toolkit writes a .rvt~~ DROPPED 2026-12-18 | ODA's BimRv SDK is a closed, licensed commercial toolkit; the lane works with open, clean-room readers and writers (rvt-rs, RvtIO), so it is not needed for a concept study | none; revisit only if the owner asks |
| R3 | our own writer creates elements | see section 7 (the curiosity PoC, owner 2026-12-18); the lane's boundary lines apply (read via third-party clean-room readers, observe owned files only, never disassemble Autodesk code) | section 7 |

## 3. Acceptance targets (from `CivilWorks.db`, read 2026-12-18; fill the "got" column from the .rvt)
Whole model 19,892 elements. Slice S1 (typed classes that have native Revit categories): IfcBeam 1,851; IfcSlab 587; IfcRailing 2; IfcPipeSegment 1,355; IfcPipeFitting 707 = **4,502**. The 15,390 `IfcBuildingElementProxy` elements (piles, road pieces, lamps ...) can only arrive as generic models: judge them by COUNT, not by category. Compare per class, and say which are lost, merged or renamed. Geometry check: total volume of closed shells per class vs the volume read back (tolerance stated before the run).
| Class | expected | got (reader) |
|---|---|---|
| IfcBeam | 1,851 | |
| IfcSlab | 587 | |
| IfcRailing | 2 | |
| IfcPipeSegment | 1,355 | |
| IfcPipeFitting | 707 | |
| IfcBuildingElementProxy (all disciplines) | 15,390 | |

## 4. Owner decisions needed (⛔)
- ~~Q1~~ **ANSWERED:** concept only, not scope, not film: no Revit visit is spent on it.
- ~~Q2~~ **ANSWERED:** ODA not needed (closed source).
- ~~Q3~~ **ANSWERED:** "works" as the industry understands it, section 6.

## 5. Not claimed
No export has been run. IFC proxies from Civil 3D (IFC2X3) are expected to import as generic models; that is an expectation, not a measurement.

## 6. "Works", as the industry understands it (owner 2026-12-18; model-exchange acceptance in the buildingSMART sense, to be tightened with the owner's sources if wanted)
A conversion works when ALL of these hold, each read by a reader, not by eye:
1. the receiving tool opens the file clean: no corrupt / repair / audit message (the lane already logs the Revit journal for this);
2. element counts per class or category match the source (section 3), with losses, merges and renames named;
3. geometry is faithful within a tolerance stated BEFORE the run (volume per class, and position of a sample);
4. properties survive: names, types, levels and the property sets that carry meaning (for example the piles' length and diameter);
5. identity survives: the global ids (IFC GlobalId) round-trip, so a later change can be matched back.
Anything short of 1 to 5 is reported as partial, with the failing item named. Because this is a concept study, a partial result is a valid finding.

## 7. THE CURIOSITY PoC: a pure IFC to .rvt, no Revit, no Autodesk code (owner 2026-12-18: *"We got RvtIO and done rvt work to infer. Saying there has never been a pure IFC to rvt begs a poc out of curiosity."*)
Still concept-only: not the prospect, not the film, not production. A falsified rung is a result.
**Prior art (web search 2026-12-18, one pass, not exhaustive):** no library found that writes a native .rvt from IFC without Revit; RvtIO ([IOExtend/RvtIO](https://github.com/IOExtend/RvtIO)) reads .rvt/.rfa and exports IFC/JSON, its maintainers state no general .rvt writer; rvt-rs ([DrunkOnJava/rvt-rs](https://github.com/DrunkOnJava/rvt-rs), Apache-2.0, clean-room) has a stream-level writer that is byte-preserving on 13 of 13 streams while its field-level semantic writer is pending; Autodesk's own routes need Revit (desktop, LT, or cloud automation). So "never a pure IFC to .rvt" is consistent with what I found; I cannot prove "never".
**Ladder (stop at the first rung that fails; each rung is proved by TWO independent readers, rvt-rs and RvtIO, per the lane's standing rule, no Revit):**
| Rung | Claim | Proof |
|---|---|---|
| P0 | container round trip: the public MIT sample .rvt, re-emitted stream by stream, reads identically | both readers: same element count and class list; sha of unchanged streams equal |
| P1 | clone-insert: one existing element record copied as a NEW element id (instance table, partition entries, counts updated) | both readers: count +1, the new id found, class and parameters equal the source's |
| P2 | placement from IFC: an IFC with N instances of one class (columns) becomes N cloned records at the IFC positions; shapes stay the template family's | both readers: N new elements, positions within the stated tolerance (the lane's tuple-move rule: positions are channel-102/103 record bodies); GlobalIds mapped back |
| P3 | arbitrary shape from IFC mesh (a direct-shape style solid) | only if the solid encoding is found by observing owned files; may be impossible; say so |
| P4 | Revit opens it clean | needs a Revit session: NOT in scope (owner); parked |
**Where it can run:** RvtIO is .NET and rvt-rs is Rust/Python; this Linux machine has neither `dotnet` nor `cargo` (checked 2026-12-18), and the lane's tools and files are staged at `~/rvt_luggage` for the Windows partition. Run P0 to P2 there, or install the toolchains here first. Use the public MIT sample only; private .rvt sets stay private (counts only in any repo). Credit RvtIO and rvt-rs.
**Acceptance wording:** a rung PASSes only when both readers agree and the numbers are printed from the readers; otherwise PARTIAL with the failing item; nothing judged = INCONCLUSIVE.

## 8. FIRST RAW-WRITE RESULT, 2026-12-18 ("IFC-driven re-placement", rung P2-lite; NOT creation)
Owner: "do a raw write best to our notes and then open as rvt in Modeller"; the multi-format open/save capability is the reason it matters.
**What was done (all offline, public MIT sample `2024_Core_Interior.rvt`, no Revit, no network: RvtIO ran through `rvtio_nonet.sh`, 0 sockets):** four existing columns (ids 20391, 20381, 20375, 63298) were moved by the lane's tuple writer (`w_rvt_move_learn.py --tuples`, chained) to positions taken from four Civil Works IFC beams (centres from `CivilWorks.db`, metres x 3.28084 = feet; deltas 90 to 1,150 ft). Output `~/revit_open_test/poc_ifc_driven/CivilWorks_IFC_driven_poc.rvt` (sha256 9ae7b85b...cded), plan and scripts beside it.
**Honest label:** the file carries the sample's own 1,056 elements; only four positions changed. No element was created, no IFC geometry was written. It shows the write path and the IFC-to-position mapping, not an IFC-to-.rvt conversion.
| Reader | Result |
|---|---|
| rvt-rs (`rvt-elements`) | 4/4 columns at the IFC-derived target, max error 5e-10 ft; 1,056 elements before and after, same ids; 0 other element locations changed; 0 parameter differences |
| Modeller (the real page, `__openRvt`, headless, its own building DB) | opened clean, 834 elements both before and after; 4/4 columns moved exactly as planned (max error 0.0000 m, e.g. +310.338, +27.386, +42.210 m); column sizes unchanged (size_same = true) |
| RvtIO (pinned, no-network; `--full-json`) | reads the file, no error; 26,562 element records before and after; **exactly 4 records differ** (the four columns): `BoundingBox` x,y centre + base z = the IFC-derived target, max error 5e-10 ft, sizes unchanged. (Its CSV, per-element quantities, is identical, as expected for a move.) Its IFC export does NOT show the move: the IFC takes these columns' geometry from elsewhere, so an IFC-based comparison is the wrong ruler; the JSON is the right one. My first reading of this as a failure was my comparison error (centre vs base z), corrected |
**Verdict by the lane's own standard (our reader + an independent RvtIO check): PASS for the positions** (three readers: rvt-rs, the Modeller, RvtIO JSON). Revit has not opened it (out of scope). Both independent readers read the header box cache (lane caveat: only Revit can confirm the record bodies), and this is a re-placement of four existing elements, not creation.

## 9. STUDY: what stands between IFC / the SQLite building DB and a real .rvt (from the lane's own artifacts, 2026-12-18)
Sources: RVT_LANE.md (placement found, insert second look, forensic leads), the writer table, the files above. Each item says what is KNOWN, what is OPEN.
| # | Issue | Known | Open / next measurable step |
|---|---|---|---|
| I1 | **Insert** (a new element id) | The public writer replaces existing records only. Insert second look: **no usable leftover slot** in the public file: 22,485 ids have a channel-101 chain record, 154 have no `ElemTable` row, and those are small link / symbol records (193 to 241 bytes) with no channel 102 / 103 record to replace. A real insert needs an operation that ADDS a record | A Revit-made save appends **one new partition** and updates `ElemTable`, the increment table, `History`, `Latest` (lane forensic lead 2). **Research path:** write the new element's cloned record bodies into a NEW `Partitions/N` stream with the container-level writer (rvt-rs `rvt-write`, byte-preserving stream writer) plus an `ElemTable` row (paged-stream edit works, as the delete probe shows). Measure: both readers list the new id. Our in-place edits already leave `ElemTable` / increment table / `History` stale and Revit 2026 still opened the earlier edited file: stale bookkeeping was tolerated once |
| I2 | **Body semantics** (which bytes are placement / profile / parameters) | Placement = absolute coordinate copies (learned per layout group by the writer, 90 % of Revit's own shifts explained); column 20391 passes every reopen check | Per class and per layout: not general. A clone-insert only needs the **same layout** as the template element, so P1 and P2 can reuse learned offsets; an arbitrary class does not |
| I3 | **Geometry from an IFC mesh / SQLite `component_geometries`** | Our DB holds meshes (vertices, faces). Revit stores parametric elements (extrusions, family type geometry); a free mesh would be a direct-shape style solid whose byte encoding is not located | Locate the solid encoding by observing owned files (lane boundary lines). Until then: instances of types the template already holds (the family supplies the shape); report "shape not carried" per element |
| I4 | **Types and families** | An instance needs its family symbol (type) record in the file | The template file must already carry the needed types (or a type clone is a second insert); map IFC class + type name to a template type, else refuse that element and count it |
| I5 | **Units, frame, levels** | Revit internal units are feet; positions are absolute copies; our DB is metres with a georef offset; elements belong to levels / hosts | Fix a frame rule (the PoC used metres x 3.28084, local frame); level / host association is OPEN: a clone keeps the template's level |
| I6 | **Identity** | `ElemTable` ids, sentinel ids inside records (the record's own id slot holds `0xffffffff` on many records; id comes from the enclosing record or `ElemTable`) | New id allocation rule + a table of `IFC GlobalId -> Revit id` (the Modeller already keeps `element_source_id`) |
| I7 | **Does Revit accept it** | A re-save by Revit 2026 of an edited public file passed; positions written by the tuple writer have NOT been opened in Revit (owner: no more visits) | Out of scope by owner's rule; each claim stays "two readers agree", never "Revit opens it" |
| I8 | **Sources of truth for SQLite DB to RVT** | DB tables: `elements_meta`, `element_transforms` (centre, bbox), `component_geometries`, `element_psets`, `element_source_id` (tag = Revit id for opened .rvt) | A `change file` already exists for .rvt-opened buildings (`rvt_delta.js`); an IFC / SQLite-only building has no tags, so the first export step is the id and type mapping of I4 / I6 |
**Order the study recommends (all offline, public sample, counts only):** (1) clone-insert ONE element into a NEW partition and read it with both readers (I1); (2) N clones at IFC positions (P2); (3) type mapping table IFC class + type name -> template type, with refusal counts for the whole Civil Works model (I4: how many of the 19,892 elements could be placed at all); (4) only then geometry (I3). Step (3) can be measured NOW without any writing: it tells the owner what share of a real model a template-based export would carry.

### 9.1 Measured now: how much of the Civil Works model a TEMPLATE-BASED export could place (step 3 of the order above; no writing)
Template = the public MIT sample `2024_Core_Interior.rvt` (the only file the study may use). Its element classes (rvt-rs census, 1,056 records): Wall 360, Column 256, Door 132, Room 116, Floor 99, Material 86, Window 6, BuildingPad 1. It holds **no** structural-framing instance, no pipe, no pipe fitting, no railing, no generic model / direct shape.
Civil Works classes: IfcBuildingElementProxy 15,390 (generic) · IfcBeam 1,851 · IfcPipeSegment 1,355 · IfcPipeFitting 707 · IfcSlab 587 · IfcRailing 2 (total 19,892). The classes the writer has a learned or proven placement layout for are Column and Wall; the model has neither.
**Result: 0 of 19,892 elements could be placed by cloning from this template** (slabs map only to Floor, whose footprint is a sketch profile the writer cannot edit). A usable template for this model must be made in Revit and carry at least one instance of each needed class (structural framing, generic model, pipe and fitting, railing, floor), each in a layout group the writer can learn (3 or more similar instances). That is the honest first requirement of any IFC / SQLite DB to .rvt export, and it can only be met on a Revit machine; not pursued (concept-only, owner).
