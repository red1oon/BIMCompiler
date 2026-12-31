# Modeller — measured results

*[← The Modeller guide](ModellerGuide.md)*

What the Modeller was measured to do, on named buildings, with dates where the run is dated. You do not need this page to use the program: the [guide](ModellerGuide.md) says how. The passages below stood in the guide until 2026-12-31 and are kept word for word.

## What a wall is made of

A real wall is not one solid lump — it is a stack of layers. Take the party wall between two Duplex
units (`2O2Fr$t4X7Zf8NOew3FKRH`): it is built from 7 layers — plasterboard (16mm), metal stud (41mm),
block (193mm), an air gap (50mm), block again (193mm), metal stud (41mm), plasterboard (16mm), 550mm in
all. The source file draws that wall as **one outer shape** and keeps the 7 thicknesses in a side list
("this shape is made of, in order..."). The Modeller reads that list and draws the wall as **7 real
slabs**, one per layer, each at its own measured thickness.

Two of the Duplex party walls (`2O2Fr$t4X7Zf8NOew3FNbT` and its twin `2O2Fr$t4X7Zf8NOew3FKRi`) show
**5 slabs, not 7** — and that is correct. The source file itself trims off the neighbour-side stud and
plasterboard, because those belong to the wall on the other side. The Modeller draws the 5 layers that
are really there (493mm) and makes up nothing for the 2 that aren't.

On Duplex, 50 of its 57 walls draw as layer stacks this way. The other 7 are not authored with more than one
layer, so they stay one plain box — which is exactly what their source says. Floor slabs and coverings carry layers
too.

**No layers, no stand-in.** If an element is authored with several layers but its layer slabs can't be
found, the Modeller does not draw a plain box in its place — it leaves that element out and reports it by
name in the browser console.

**Only Duplex, for now.** Duplex is the only resident that ships the layer data of each wall today (its patch adds the per-element
layer table). The other residents ship the *types'* layer sets (Clinic, Garage, HHS, Hospital, SampleCastle and SampleHouse each carry
their wall-type layers, which the [Palette](ModellerGuide.md#palette-draw-and-place-with-your-own-models-types) lists), but not the per-wall layer slabs, so they
still draw each wall as the one outer shape its file gives — real geometry at the detail the file authored, not a placeholder.

**Why the Viewer shows more on the same building.** The Viewer also loads the services (pipes, ducts and the
rest: 904 more parts on Duplex). The Modeller opens architecture and structure only; the services are added by
[walking](ModellerGuide.md#generate-walkers-fill-the-arc).

## Stair

**The count.** It takes the fewest risers that keep each one at or under your limit, and divides the rise evenly, so the top lands exactly
on the floor above. On the Duplex, from Level 1 to Level 2 (3.1 m) with `0.2x0.25`: 16 risers of 194 mm and 15 treads, a run of 3.75 m.
Nobody types a step count.

**The floor above opens by itself.** Where a floor of the level above lies over the flight, its opening is cut in the same action, through
the slab, its finishes and the ceiling that hangs under it. The opening is read from the stair: widen the stair, change its type, move or
turn it, raise a level, and the opening follows. A floor of an opened file that is not a plain box cannot be cut: the stair is placed and
that floor is named (on the Duplex 18 of its 21 floors can be cut).

On export it is an `IfcStair` holding one `IfcStairFlight` (the number of risers and treads, the riser height and the tread length
stated), with its `IfcStairType`, and one `IfcOpeningElement` for each floor or ceiling it opened.

## Palette

**What you see when you edit a borrowed type** (here: four walls drawn with Duplex's *Basic Wall:Interior - Plumbing (152mm
Stud)*, then `layer1=0.066` typed in the type field). The change is 5 cm, small on screen, so check it in these places:

![Straight down on one corner of the four walls, the same camera before and after: 0.184 m (layers 0.016 + 0.152 + 0.016), then 0.234 m (0.066 + 0.152 + 0.016) on all four walls](img/modeller/palette-type-edit-zoom.png)

- **The canvas:** zoom in on a corner from above. Every wall of the type gets thicker at once (the picture: 0.184 m → 0.234 m).
- **The status line** (bottom):
  `Type Basic Wall:Interior - Plumbing (152mm Stud): layers[0].thickness 0.016 → 0.066 — 4 of 4 element(s) follow (one signed row, Ctrl+Z undoes it)`
- **The Outliner's Walls rows:** `Wall 8.00m × 0.18` becomes `Wall 8.00m × 0.23` (thickness rounded to 2 decimals), on every wall of the type.
- **The history counter** (right of the slider): `5/5 · TYPE` becomes `6/6 · TYPE_OVERRIDE`: one new row for all four walls.
- **Ctrl+Z** puts all four back to 0.184 m in one step.

*Taken from a real run that read each wall's thickness off the model before and after (`scripts/film_long_march_p2/guide_shot_type_edit.js`).*
layers and a door type as an `IfcDoorType` with its doors; the door type keeps the ID it had in the model it came from.

Measured on Duplex (2026-12-13, the film's recording run): **Add** took 27 types in 68 ms (8 wall, 5 slab, 1 covering,
1 roof, 6 door, 6 window); four walls of *Basic Wall:Interior - Plumbing (152mm Stud)* came out 0.184 m, the sum of its
three layers; the door *0762 x 2032mm* went into one of them in 22 ms.

## Change what you placed

Measured: a height or thickness change on a wall holding a door lands in under 0.1 s. Refused, with the reason and
nothing written: a height below a door's top, a wall too thin for its door, a base move on a wall that holds
openings (use **Move**, which carries them), a value that is not a change.

Measured (headless test machine): one type edit moved 10 walls in 44 ms, 100 in 121 ms, 1,000 in 0.95 s — always one
row. On export each type is an `IfcWallType` with its walls tied to it (`IfcRelDefinesByType`) and its layers as an
`IfcMaterialLayerSet`, checked by IfcOpenShell.

### Doors and windows

**How the rule is found.** Nothing is drawn or named by hand. The Modeller looks at the part's own shape: along
each axis it finds the slice through the middle that no edge crosses, and stretches only there. It never reads
what kind of part it is: on Duplex it accepts every door design, 5 of 6 window designs and 12 of 13 furniture
designs, and refuses the round fittings. A door from your model made as wide as the model's own wider door of the
same design lands on that door's shape exactly.

Measured on Duplex (headless test machine): a size change lands in about 60 ms, re-cutting only that door's wall.
On export each door keeps its type (`IfcDoorType`) and carries its new `OverallWidth` / `OverallHeight`.

### Railings

**How the rule is found.** The Modeller splits the part into its pieces and looks for three or more that are exact
copies of each other in a row at one spacing. It never reads what kind of part it is (a switchboard's stacked panels
multiply on its height the same way). The first piece keeps its distance from the start; the leftover of less than
one spacing goes to the end.

### Where each rule comes from

- **sibling**: your model holds the same design at another size, and that size confirms the rule.
- **ifc**: the part's IFC file states the frame (lining) thickness, and it matches.
- **shape**: the part's own shape leaves no other choice.
- **convention** (yellow): a published rule for that kind of part. Every one cites its standard and clause, for
  example the 100 mm sphere for guard openings (Approved Document K, England) and the 4 inch sphere (IBC 1015.4).
- **default** (yellow): the Modeller's own choice, because nothing above decides it.
- **you** (blue): you switched it.

**Sloped rails.** A rail whose members all run along one slope, such as a ramp's guard rail or a stair handrail,
grows along that slope. Its posts are added at the same step, its low end stays put, and the rule shows as a
default. A rail that mixes a sloped flight with a level landing in one piece (Duplex's guard rails) is still
refused: one rule cannot keep both directions.

## Grid-Stretch

Which door belongs to which wall is read from the building's own IFC, never guessed from what looks close; where a
model never states it, the Modeller says so. The relationship is exact on
*SampleHouse* (all 7 hosted openings), *Duplex* (36 of its 38), *SampleCastle* (all 74 — its
window-frame walls are consumed by their own openings, so they take part as invisible anchors that are
never drawn or counted), *HHS* (99), *Clinic* (302), *Hospital* (506) and *Garage* (36). *Terminal*
has none: its source IFC declares no opening/filling relationship at all, so there is nothing to follow.

**A carved hole comes along too.** If the held or ridden opening has a real cut-through void (a door or
window opening actually subtracted from the wall, not a catalog frame sitting in front of it), the hole
itself is kept in sync with it — its centre never drifts off the door under a stretch, its width is held
exactly (not silently widened by the stretch's own scale factor), and it survives the host wall being
rotated a multiple of 90° after the cut. The status line names it directly: `N hole(s) held`, with a
`(Δw ±x.xxm)` suffix only on the rare axis this can't correct (the wall's own thickness direction, where
holding the width could stop the cut from reaching all the way through).

#### On a real building, not a diagram

The two frames above are a teaching diagram. It works the same on a full building, with nothing cleared first.
On Duplex's ground floor, near the stair, gridline "2" dragged 0.5 m with a real mouse:

- the wall it governs grew from **2.920 m to 3.420 m**, exactly the drag;
- its door (the door the IFC itself puts in that wall) **held its place** (Anchor, the default); Ctrl+click it first
  and repeat the drag to see it **Ride**;
- the whole drag is **one** step: one Ctrl+Z restores the wall exactly.

The clash check runs on every drag here too. If a stretch pushes an element into its neighbours, the status line
names it at once: `⛔ N RED` for a hard clash, `⚠ N ORANGE` for a soft one.

![Before — Duplex's real ground floor near the stair, the authoring grid aligned to a real wall's own measured edge](img/modeller/grid-editor-before.png)
![After — gridline "2" dragged 0.5 m: the wall stretched, its door held in place](img/modeller/grid-editor-after.png)

#### Grid span colours

On a building framed with columns (measured on *HospitalGarage*), **Move Grid** lays the building's own column lines as the grid, and a drag
colours each bay it widens or narrows: **green** fine, **orange** the span needs a deeper beam than the building has (hover shows the depth,
span / ratio), **red** over the limit for the material (hover: "Limit for this column span (12 m, RC). Add one more?"). The rules are the
preliminary Eurocode-cited table in `str_walker.js` (RC: depth about span/12, max 12 m; steel: span/20, max 18 m); ORANGE uses the building's own
median beam depth (0.535 m on Garage, so orange from 6.42 m). The material is the majority material of the building's own beam names
(Garage: RC, 166 of 195). Release on red opens **Add one more** / **Cancel**: Add one more inserts a column line at the bay midpoint (5 columns on
Garage, real copies of the building's own column, one Ctrl+Z); Cancel stops the drag at the limit. Wall-bearing or hand-drawn grids get no
colours. Every message says "preliminary — the structural engineer confirms". 

Roofs follow the same way. *SampleHouse*'s barrel-vault roof spans the two outer gridlines; dragging the far one
**0.5 m** grows the roof from **14.841 m to 15.341 m**, exactly the drag, with the near edge held at the other
gridline, while the wall under it moves with it in the same step. Undo restores it exactly.

![The roof stretched 0.5 m along with the wall it sits on — gridline "2" dragged for real on SampleHouse](img/modeller/grid-editor-roof.png)

## Room Move

Checked on SampleHouse's "1 - Living room": 16 members (12 contained, 4 by footprint) move as one step, each landing
exactly on the offset; moving back returns all 16 to where they were (0.000 mm off). On Duplex the same is checked
through the Outliner's ⛶ grab with a real mouse drag.

## The walkers

**How real is the fixture mesh, up close?** It depends on whether the rule-set was mined from *this*
building. Duplex is the building `duplex_rules.db`'s residential standard was mined from, so its own
walked fixtures resolve to their own real extracted device mesh — a genuine ceiling fan, motor housing and
all, not a box:

![Close-up of a Duplex-walked ceiling fan — a real rule-mined LOD400 device mesh (motor housing, blades, mount stem), not a box stand-in](img/modeller/duplex-fixture-lod400-closeup.png)

SampleCastle walks the *same* residential rule-set (it's a different building — see the table below). A
walk places a fixture only when it can seat a real extracted mesh for it (LOD400). Where a fixture class has
no mesh match, the walk **refuses** that placement and says so; it never stands a box in for the real shape.
Today that is why SampleHouse gets no plumbing devices (table below). SampleCastle has no rooms in its file, so its devices come from the measured bands: since 2026-11-10 each band device takes one of the real meshes its rule row was measured from, in the measured mix, and is always *provisional* (drawn and flagged, never counted as placed). SampleHouse's electrical devices are placed since 2026-11-10: its source IFC states four rooms, the Modeller now reads them, and a device placed from a room schedule carries its own real mesh.

**One engine, two standards.** A single walker drives every discipline; the discipline is just a data
filter. It carries two measured rule-sets and auto-selects by building class:

| Building class | Standard used | Mined from | Why |
|---|---|---|---|
| House / residential (SampleHouse, Duplex, SampleCastle) | **residential** (`duplex_rules.db`) | the Duplex's *own* real MEP — 908 elements | tight residential cadence (~0.5 m trade separation) |
| Large / complex (airport, hospital) | **large-complex** (`terminal_rules.db`) | a real airport terminal | sparse, plenum-scale cadence |

When a building opens, the browser console names the standard in force and where it was mined from. The tables
below are the evidence; every figure comes from a test run's log, not an estimate.

![SampleCastle opened as its bare ARC twin — the largest of the residential-class buildings the tables below cover, 7 storeys / 3,621 features in the Outliner's BOM tree, real per-element geometry (dormers, window frames, skylights), before any walk](img/modeller/samplecastle-arc-open.png)

## What a walk actually places

**Walk ALL** on the three residential buildings, measured on a real Open → Walk ALL (Modeller sw v267,
2026-11-09; the walk's own `§DISC-WALK` lines). *Placed* = devices seated with a real mesh; *provisional* =
see below; *refused* = what the walk declined and why:

| Building | Discipline | Placed | Provisional | What the walk reported |
|---|---|---:|---:|---|
| **SampleHouse** | HVAC (ACMV) | 0 | 0 | refused: 4 duct or pipe pieces with no main |
| | Electrical | 21 | 0 | from its own 4 rooms: Living room 11, Bedroom 7, Entrance hall 3; the Roof space gets none (re-measured 2026-11-10, sw v269) |
| | Plumbing | 0 | 0 | refused: no real mesh for any of 7; none of its rooms has a plumbing schedule (the file has no bathroom or kitchen space) |
| | Fire-Protection | 0 | 0 | refused: no real mesh for any of 17 |
| **Duplex** | HVAC (ACMV) | 19 | 0 | — |
| | Electrical | 102 | 0 | 15 gated, 27 clashes flagged |
| | Plumbing | 18 | 0 | 8 gated, 2 clashes flagged |
| | Fire-Protection | 0 | 38 | sprinklers at borrowed spacing |
| **SampleCastle** | HVAC (ACMV) | 0 | 0 | refused: 12 duct or pipe pieces with no main |
| | Electrical | 0 | 88 | band devices with the meshes of their rule row's own source elements, in the measured mix (re-measured 2026-11-10, sw v272) |
| | Plumbing | 0 | 21 | same: band devices in the measured mix |
| | Fire-Protection | 0 | 126 | sprinklers at borrowed spacing |

The status line says the same: *Walk ALL — 4/4 disciplines · 139 placed · 38 provisional* on the Duplex.
Structure is not part of Walk ALL; it keeps its own row. Walking an *unknown* discipline returns
**REFUSE — no measured rule** rather than guessing.

**Provisional devices.** Two kinds. A building with no rooms gets its devices from measured bands: their count follows the measured density and each takes a mesh from the mix its rule row was measured from, so neither its position nor which device it is can be claimed for this building. And some devices are placed at a spacing *borrowed* from another building, because this
building's own rules have none for that trade (the residential rules hold no sprinkler rule, so FP borrows
the Terminal's). Their positions follow that borrowed spacing, so their count is not a claim about this
building. They are drawn, flagged *provisional* in the Outliner row and the status line, and **left out of
the placed totals**.

**Plumbing is routed, not just placed.** Walking **PLB** on a bare building also draws the pipe runs
between the fixtures: cold water and waste. It works through the same path as any walk; measured on a real Open → Walk:

| Building | PLB fixtures | Pipe runs drawn | Runs signed into the log |
|---|---:|---:|---:|
| Duplex | 18 | 22 | 22 |
| SampleCastle | 84 | 18 | 18 |
| Terminal | 969 | 2,915 | 60 (a size cap; every run is drawn) |

Typical run length is 2–3 m. The pipe sizes are real, measured from the Duplex plumbing model:
- cold water 25.4 mm (1″, the mains size; the Duplex also has ½″ branches)
- waste 48.3 mm (1½″)

A pipe is never drawn at an invented size. A stand-alone PLB walk on the live Duplex measured 18 fixtures and 22 pipe runs (1 cold-water 25.4 mm, 21 waste 48.3 mm), all signed. In **Walk ALL** the Duplex also routes ducts (ACMV, 8 runs) and sprinklers (FP, 4 runs), signed; cable (ELEC) is placed but not routed (0 runs on Duplex).

**Move a fixture and its pipes follow.** Moving a walked fixture, by dragging it or a gridline, re-routes
that trade's pipes from the new positions (a 1 m move re-routes the Duplex network so a
run ends at the fixture's new spot). Undo the move and the pipes route back. The re-routed runs and their bend fittings are written to
the signed history too (measured on the live Duplex: after a 0.5 m move, 14 runs kept, 2 new, 8 superseded; fittings 3 kept, 1 new, 2 superseded; re-route about 0.5 s).
Walked fixtures have no drag handle yet (clicking one only identifies it), so that move is made by the engine — see [First Steps, Part 3](ModellerFirstSteps.md#part-3-fill-the-building-with-services-mep-walk).

## The evidence behind the walk

> These three tables quote logs written before the real-mesh-only rule above (the clash and Duplex re-growth logs
> are dated 2026-06-28) and have not been re-run since: read them as that walker's results, not today's counts.

#### Why the right standard matters — clash collapse

The walk gates clashes between the fixtures it placed. Using the **right** standard for the building class
collapses the phantom clashes a mismatched (too-wide) standard would raise — same layout, only the
clearance standard changes (`witness_disc_walk_duplex_generalize.log`, gated irreducible residual):

| Building | Residual @ large-complex standard | Residual @ residential standard | Collapse |
|---|---:|---:|---:|
| SampleHouse | 9 | **4** | 56 % |
| Duplex | 32 | **2** | 94 % |
| SampleCastle | 501 | **3** | 99.4 % |

Every residual is **flagged, none silent** — the walk never hides a clash to make the number look good.

#### Does the residential standard reproduce a real house's MEP?

The residential standard was mined from the Duplex's own MEP, so the acid test is whether it *re-grows*
that MEP (`witness_duplex_rules.log`, `§DXM-RT`):

| Discipline | Verdict | What it means |
|---|---|---|
| Plumbing | ✅ **GREEN** (4/4 classes) | the bulk of a house's MEP reproduces — segments 0.93, fittings 0.85 |
| Electrical | 🟡 **WEAK** | fixtures (n = 89) GREEN; the sparse 8-segment conduit is honestly WEAK |
| HVAC | 🔴 **RED** (n = 2) | a house has ~no ductwork — honest RED, *not* a failure |

RED/WEAK here are **honesty**, not breakage: a single-family house genuinely has almost no ducting, so the
walk declines to fabricate it.

#### Does it generalize to a building it never saw?

We routed the residential rules (mined from the Duplex) onto held-out buildings and scored each against
*that building's own pipes* (`witness_generalize_curve_*.log`, `§GC`). Precision is the **don't-fabricate**
score: of the joins the walker drew, how many land on a real pipe touch.

| Building | Type | In/out of domain | Segments | Precision @0.15 m | Fabricated |
|---|---|---|---:|---:|---:|
| Duplex *(self-consistency ceiling)* | house | — | 358 | **0.969** | 0 |
| **LTU_AHouse** | house | **in-domain** | 32 138 | **0.839** | 0 |
| WBDG_Office | office | out-of-domain | 2 241 | 0.749 | 0 |
| Clinic | healthcare | out-of-domain | 4 906 | 0.705 | 0 |
| HHS_Office | office | out-of-domain | 1 380 | 0.620 | 0 |

The model **degrades gracefully** and never collapses. On **every** building **0 joins were fabricated** and
**0 exceeded the gap bound**. That table scores the walker against a building's *own* pipes. On an ARC-only
building there are none to join, so the walk **generates** plumbing instead — see [What a walk gives you now](ModellerGuide.md#what-a-walk-gives-you-now-pipes-one-step-undo-and-pipes-that-follow)
above.

## Sheets

**Export ▸ 2D drawings** draws the standard set (plans, elevations, roof, section). Below its report, the **SHEET** section puts
several of those views on **one printed sheet**:

1. Tick the views you want and give each its **scale** (1:10 … 1:500, the ISO 5455 list). Plans at 1:50 and elevations at 1:100 on
   the same sheet is fine: every view keeps its own scale in its title, the title block names the main one.
2. Pick the **paper** (A4 … A0, ISO 5457) or leave **Auto**: the smallest sheet that holds the views. The sample sheet of two plans at 1:50 with the front and the section at 1:100 still needs **A0**: on A1 the section, with its level labels, is 18.3 mm wider than the column A1 leaves beside the two plans, so a view you pick for A1 is refused (no fit). Pick the **line group**
   (0.5 by default: cut walls 0.5 mm, everything seen, dimensions and grid 0.25 mm, symbols 0.35 mm, the frame 0.7 mm).
3. **Compose sheet.** The views are placed automatically (their rows show in yellow: a first fit). Type an x / y for a view to move
   it, then **Apply rows + title block**. A view never lands on another view or on the title block: such a row is refused.

![The SHEET section after Compose: views with their scales, the paper, and one row per view (yellow = placed automatically). This picture was taken before the Register input was added, which now sits in the same section](img/modeller/sheet-panel.png)

**The title block** (ISO 7200) fills itself from your model where the model says it: the project name from the IFC project, the
author from the IFC's owner. What the model does not say (drawing number, date of issue, revision, approved by, legal owner) stays a
**yellow placeholder with a `?`** until you type it or, for the drawing number, revision and status, load the project's register (below) (the TITLE BLOCK rows in the picture above). Nothing is made up.

**Download sheet PDF** gives a vector PDF at the true paper size: lines are real lines with their weights, text is real text (you
can search and copy it), and a 1 m wall at 1:50 measures exactly 20 mm on the printed page. **Download sheet DXF** gives the same
sheet as one drawing in paper millimetres, which any DXF viewer shows the same way (the per-view DXF set in the .zip stays in model
millimetres, for CAD work and for re-import).

**Dimension values** stand just above their dimension line and run along it (the left and right strings read sideways), so the
strings beside each other never print over one another. A value too long for its own short piece is moved off the line and slid
along it until it is clear of every other value, at any scale.

**General notes** under a plan (such as the slab edge note) wrap to the width of the plan they belong to, so they never make a view
wider than its drawing on the sheet.

**The sheet frame follows ISO 5457:** four **centring marks** in the middle of each edge, and the **grid reference system** around the
frame: fields 50 mm long counted from those marks, numbered 1, 2, 3 … along the top and bottom and lettered A, B, C … (no I or O) down
the sides (on A4 only along the top and the right). Say "detail in C4" and everyone finds it. Views are placed so a centring mark never
runs into a drawing.

**Title block from the project register.** If the project keeps its sheets as **BIM Documents** in the ERP, run **Export Register
(JSON)** there and load that file with **Register** in the SHEET section. The register row of the file you opened (matched by the file's
own fingerprint, never by name) fills the **drawing number**, the **revision** and the **document status** (the register's own words,
for example "Published - A Authorized and accepted"). Nothing else is taken from it: the date of issue, approval and legal owner stay
yellow until you type them. The ERP is only read, never changed.

**Foundation plan cut.** A building with footings gets a foundation plan, cut at a height the Modeller states as its own method (shown
in yellow, for example 0.562 m above the foundation level). Type another height in **Foundation plan cut** in the 2D export panel to
set it yourself, or empty the field to go back. If a foundation wall is not cut at your height, the panel says so beside the field.

![The downloaded PDF sheet: two plans at 1:50, an elevation and the section at 1:100, the ISO frame and the title block. This picture was taken before the centring marks and the grid reference were added to the frame, so it does not show them](img/modeller/sheet-pdf.png)

**After an edit**, export again: the sheet you composed comes back (same paper, scales, positions and title block), so only what you
changed moves on paper. The 2D export reads the IFC you opened; **Redraw from the current model** draws from the Modeller's own IFC
of your edited model instead, with the opened building's own storeys and the parts you do not edit here (footings, beams, the
roof) carried along, so an unedited model draws the same set as the opened file.

## Round trip

*Writing drawings changes nothing in the model. Reading them back is the same reader as [2D Drawings → BIM](DXF2BIMGuide.md).*

**How to do it**

1. **Export ▸ 2D drawings (DXF)** writes the standard set: plans, elevations, roof and section, with the markings that state what a drawing cannot (see [the metadata, for CAD users](DXF2BIMGuide.md#the-metadata-for-cad-users)). The per-view `.dxf` files are in the `.zip`, in model millimetres.
2. **📂 Open ▸ Open 2D drawings (.dxf)…**, and select all the sheets of the set at once ([step 1 of the 2D guide](DXF2BIMGuide.md#1-open-the-drawings)).
3. **Convert** ([step 5](DXF2BIMGuide.md#5-convert)).
4. **Compare** the converted building with the one you started from. The comparison below was made by a test (W-ROUNDTRIP-CLOSED) that pairs every element by its position: a plan position must agree within 6.25 mm and a height within 12.5 mm (half of a 0.25 mm line, at 1:50 for plans and 1:100 for heights). Every difference is written in the test's log with its reason.

**What comes back — the Duplex (public sample), class by class.** Every class matches, at 0.000 m deviation:

| Class | In the model | Back from the drawings | Left out by rule |
|---|---|---|---|
| Walls | 57 | 43 of 43 drawn | 14 (7 of the 43 are a yellow default, see the foundation plan below) |
| Doors | 14 | 14 of 14 | 0 |
| Windows | 24 | 24 of 24, the 2 roof skylights included | 0 |
| Slabs | 20 | 6 of 6 drawn | 14 floor finishes |
| Footings | 7 | 7 of 7 | 0 |
| Stairs | 2 | 2 of 2 | 0 |
| Roof, grid lines, levels | 1, 7, 3 | 1, 7, 3 | 0 |

**A second lap also holds.** The building that came back was written out as IFC and drawn again: its grid is the original's (3 lines one way, 4 the other), and a wall moved 0.5 m moves exactly its 2 drawn lines by 10.00 mm at 1:50, with every other line unchanged.

**What stays out of the drawing, by a plain rule** (each is named in the writer's log, so it is a stated difference, not a loss):

- **Floor finishes under 50 mm.** A slab thinner than 50 mm is not drawn as a floor (Duplex: 14 finishes, 13 and 19 mm thick).
- **Walls above a plan's cut.** A plan draws a wall only where its cut plane crosses it. Duplex has 10 thin walls (furring of 54 mm, a 124 mm partition) above their plan's cut, and 4 roof-level parapets (6.000 to 6.609 m) under any 1.2 m cut.
- **Furniture, beams, coverings, railings and spaces.** A 2D set does not carry them: the set writer does not read these classes (Duplex: 61 furniture items, 8 beams, 13 coverings, 4 railings, 21 spaces).

**The foundation plan.** A building with footings gets a foundation plan: its footings are drawn dashed below the cut and the reader makes them back as footings (`@BODYZ=footing`). The foundation walls are usually lower than the 1.2 m cut of the other plans, so, when the lowest foundation wall's top is under 1.2 m above the foundation level, this plan is cut at half of that height (Duplex: 0.562 m above its level), which cuts every foundation wall. No published drafting rule for this height was found, so it is the Modeller's own stated method and it is **yellow**, with `@DEFAULT=plan.foundation_cut` written on the sheet. To set it yourself, type a height in **Foundation plan cut** in the 2D export panel (empty the field to go back to the method). Try 1.2 m on the Duplex and the panel warns in amber that one of its 7 foundation walls is not cut.

**The Clinic (public sample), honestly: about 98%.** Walls come back 989 of 1012 (97.7%) and doors 243 of 250 on the set (97.2%); windows 58 of 58, slabs 3 of 3, stairs 6 of 6, grid lines 52 of 52 and levels 3 of 3 match, and roofs and footings had nothing to judge. The remainder, each with its measured reason:

- **7 doors.** Six curtain-wall glass doors come back 40 to 45 mm off the centre of their curtain band: the set states no door depth inside a band. One 1.73 m double door comes back 0.183 m off, because its wall is only the part over the door, which no plan cuts.
- **14 walls** where the plan draws less than the wall, or an empty opening it hosts is not marked. Two 18.5 m parapets among them still start 5.18 m late.
- **7 walls** whose original is not a rectangle at the cut (an L, or a narrowing outline): the wall comes back as its box.
- **2 walls** not yet probed.
- **Four fence-gate doors** lie wholly below the lowest plan cut, so they are outside the set by the cut rule above: they are not counted in the 250.

**Not read back.** A sheet exported as **PDF** is not read back: the PDF reader knows its own house types only. A skylight comes back as an opening record in the roof (size, sill and head), not as its library body.

**After an edit.** Edit the building, then **Redraw from the current model**: the opened building's storeys are written (Duplex: T/FDN, Level 1, Level 2, Roof) and the parts you do not edit here (footings, beams, the roof) are carried along, so an unedited model draws the same views, grid and storeys as the file you opened. Then read the new set back as above.

## IFC

Export ▸ IFC downloads `bonsai_model.ifc`. It carries **every element of the building you opened** plus
everything you drew, placed or cut:

- Each element keeps its **real class** — a door stays an `IfcDoor`, a slab an `IfcSlab`, a stair an
  `IfcStair`. A class the exporter doesn't know becomes a generic `IfcBuildingElementProxy`, never
  dropped.
- An element of **your own IFC** keeps its **source shape** (the same representation the authoring tool wrote,
  not triangles) as long as you did not edit it; Duplex 196 of 215, SampleHouse 44 of 58, every pairable element.
  An edited element, or one from a resident building or a `.db`, is written as the triangles you see on screen.
- **Openings travel with their walls** (`IfcOpeningElement` + voids + fills), and a door you copied into a wall
  adds its own.
- What you **drew** leaves as what it is: walls `IfcWall`, floors `IfcSlab` FLOOR, ceilings `IfcCovering`
  CEILING, flat roofs `IfcSlab` ROOF, pitched roofs `IfcRoof` with their type; wall types as `IfcWallType` with
  their layers; [Palette](ModellerGuide.md#palette-draw-and-place-with-your-own-models-types) door and window types as `IfcDoorType` /
  `IfcWindowType` with their doors and windows (checked for doors: IfcOpenShell reads the type with its door, no schema
  complaint on what was drawn, and the door type keeps its ID from the model it came from). The file opens again in the
  Modeller with all of it.
- An element whose shape can't be found is **left out and counted**, never swapped for a plain box.
- The invisible ride anchors some buildings carry (SampleCastle has 65) are left out — they aren't real
  building parts.

Checked by re-reading the exported file: Duplex's 196 elements come back as 196 products (about 4 MB);
SampleCastle's 3,225 come back as 3,225 (about 26 MB).

Each storey the opened building declares leaves as an `IfcBuildingStorey` (its own name, height and GlobalId) with its
elements in it; an element the source puts in no storey stays in the building.
**Not in the file yet** for the opened building's own elements: the property sets they carry (the file's only property set is the
Modeller's own, on walked devices), the materials they named, and the rooms (`IfcSpace`) the source declares. An unedited element keeps its
source shape together with the colour (style) the source gave that shape; an edited one is written as the triangles you see. It carries the
building's real shapes, openings and storeys, not yet a fully furnished IFC. What you **drew**
does carry its structure: each level as an `IfcBuildingStorey` with its elements in it, and each room as an `IfcSpace`
with its floor area.

The status line after an IFC export (`IFC exported walls=4 openings=1 24832 bytes`) counts only the walls and
openings you drew, so on an opened building it can read `walls=0` even though the file is full: the byte count is
the one to trust.

## BCF and IDS

The camera in the file is in the **model's own coordinates** (IFC world, metres, Z up), the frame every other BIM tool reads: the
Modeller's 3D view already works in that frame, measured against IfcOpenShell on the Duplex sample (12 of 12 elements equal to
0.0004 mm). The file is valid BCF 2.1 (checked against buildingSMART's schema). An issue someone sends back can be read in the
**Viewer** (Issues ▸ Import BCF), and the Viewer exports it again unchanged — same issue, title, comments and dates — so their tool
sees its own issue come back, with only the status you changed.

The checks are the ones buildingSMART's own tester (`ifctester`, IfcOpenShell) makes: on the Duplex sample against our own IDS, 11
of 11 requirements give the same verdict and the same failing elements; on buildingSMART's *wooden windows* example, 27 of 28, the
28th shown as *not checked*. Checked today: entity, attribute, property, classification, material and part-of (aggregation and
containment). Other part-of relations are listed as *not checked*.

## What each tool writes in the log

| Tool | Rows |
|---|---|
| Insert | Commits `GEOM_INSERT`. |
| Wall | Commits one `GEOM_WALL` row per wall, all in ONE gesture (one Ctrl+Z). |
| Slab | Commits one `GEOM_SLAB` row; the kind is a field of the row, so each leaves the file as what it is. |
| Roof | Commits one `GEOM_ROOF` row. |
| Column and Beam | Commits one `GEOM_COLUMN` or `GEOM_BEAM` row. |
| Stair | Commits one `GEOM_STAIR` row, and one `GEOM_CUT` row for each floor or ceiling it opens: one Ctrl+Z takes all of it. |
| Room | Commits one `GEOM_SLAB` row of kind room; it leaves the file as an `IfcSpace`. |
| Levels and corners | A new level is one `GEOM_LEVEL` row; a level edit is one `GEOM_LEVEL_SET` row. |
| Copy into wall | Commits ONE gesture: `GEOM_INSERT` (the copy) + `GEOM_CUT` (its opening) + `GEOM_LINK` (the copy belongs to the wall). |
| Palette | Adds nothing to the model by itself; drawing with a type writes the type (`GEOM_TYPE`) in the same gesture as its first element. |
| Sketch → Extrude | Commits `GEOM_EXTRUDE_POLY` (a real occt B-rep solid). |
| Circle → Extrude | Commits `GEOM_EXTRUDE_POLY` with a `circle` profile (a real occt cylinder, not a tessellated polygon). |
| Route → Sweep-Run | Commits `GEOM_SWEEP`. |
| Cut | Commits `GEOM_CUT` (a child of the selected wall). |
| Fillet | Commits `GEOM_FILLET`. |
| Schedule | A cell edit is the same one-row change as typing on the element (`GEOM_PARAM` or `GEOM_RETYPE`), with the same refusals. |
| Change a dimension after placing | Commits one `GEOM_PARAM` row. |
| Wall types | A type is one `GEOM_TYPE` row; an edit of the type is one `GEOM_TYPE_OVERRIDE` row; a change of type is `GEOM_RETYPE`. |
| Door and window sizes | A size change is one `GEOM_PARAM` row; a new type is one gesture (`GEOM_TYPE` + `GEOM_RETYPE`); a type size is one `GEOM_TYPE_OVERRIDE` row. |
| Railings that grow | A length change is one `GEOM_PARAM` row, the same as a door's width. |
| Move | Commits `GEOM_MOVE {dx,dy,dz}`. |
| Scale | Commits `GEOM_SCALE {fx,fy,fz}`. |
| Rotate | Commits `GEOM_ROTATE {drot}`. |
| Grid-Stretch | Commits `GEOM_GRID_MOVE`. |
| Copy & paste | Commits one gesture: a `GEOM_INSERT` per copied element plus every edit it carries. |
| Room Move | Commits `GEOM_ROOM_MOVE {spaceGuid,dx,dy,members[]}`. |
| Item Drag | Commits `GEOM_MOVE {parent,dx,dy,dz}`. |
