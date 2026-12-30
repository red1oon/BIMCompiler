# DAGeVu Modeller — User Guide

**▶ Watch:** [Modelling in the browser](https://youtu.be/3ZQDB-TriD4) (3:19) · [The Modeller challenge, part I](https://youtu.be/lbVq1Z1SB9E) (2:04) · [Reusing types from your own models](https://youtu.be/jTuhWGAXKz0) (2:07)

*[← Back to the **User Guide**](USER_GUIDE.md) · [Home](index.md)*

DAGeVu is a **BIM editor in the browser**, beside the read-only Viewer. Every action (draw a wall, place a
door, move, cut, route a duct) is written as **one signed step** in a log. The 3D on screen is built from that
log, so **every edit is exact, can be undone, and can be checked**. The same log engine drives the Kernel-ERP.

**Open it:** [red1oon.github.io/bim-ootb/modeller](https://red1oon.github.io/bim-ootb/modeller/)
(desktop — the B-rep kernel is heavy). The first time, a real house is on the screen with three choices: **Change this house**, **Open my own file**, **Start from an empty page**. After that it opens
where you chose to work; **? Help → Start again: the three choices** brings them back. To use it with no network: [Keep it on this computer](OFFLINE_INSTALL_GUIDE.md). The **Home** pill returns to the Matrix landing.

> **Every tool on this page is checked by a test that uses it like a person does** (real mouse and keyboard),
> and the result is checked by numbers, not by eye. **The screenshots are real frames from those test runs.**

**On this page:** [Start](#getting-started-your-first-five-minutes) · [Outliner](#outliner-find-focus-and-manage-whats-shown) ·
[Draw](#assemble-draw) · [Palette](#palette-draw-and-place-with-your-own-models-types) · [Change](#change-what-you-placed-dimensions-and-types) ·
[Transform](#transform) · [Generate](#generate-walkers-fill-the-arc) · [Upgrade](#upgrade-add-rule-based-detail-lod-400) ·
[History](#history-the-slider-is-the-timeline) · [Save](#save) · [Cost and ERP](#see-what-your-edit-costs) ·
[Export](#export-db-ifc-reports-bcf-issue-2d-drawings) · [Team](#collaborate-on-the-design-team-mode) ·
[Toolbar](#toolbar-icon-index) · [Troubleshooting](#troubleshooting)

---

## The big idea — open a building and edit it

You can draw from an empty grid, but you rarely need to. **📂 Open** a real building's model — its *digital twin* — and edit
*that*: its architecture, and its own columns, beams, footings and members where the file has them. The rest isn't
re-drawn; it **follows**: the services (MEP), a structure the file does not have, the 4D schedule, the 5D cost and the ERP
auto-complete by *crawling* against the building (the **Walk** tools), and every edit and every follow is one signed operation
the enterprise folds from.

<svg viewBox="0 0 820 320" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="The modelling inversion: open a ready ARC twin, edit it, and the rest auto-completes from one signed op-log." style="max-width:100%;height:auto;font-family:system-ui,-apple-system,sans-serif">
  <rect x="0" y="0" width="820" height="320" fill="#fbfcfe"/>
  <text x="20" y="28" font-size="16" font-weight="700" fill="#1b2b3a">Open a ready ARC twin · edit · the rest auto-completes</text>
  <g font-size="12" fill="#16324a">
    <rect x="20" y="70" width="170" height="74" rx="8" fill="#e9f2fb" stroke="#3f78b5" stroke-width="1.5"/>
    <text x="105" y="98" text-anchor="middle" font-weight="700">📂 Open extracted.db</text>
    <text x="105" y="116" text-anchor="middle">the ARC twin</text>
    <text x="105" y="134" text-anchor="middle" fill="#5b6473">(real building, verbatim)</text>
    <rect x="232" y="70" width="170" height="74" rx="8" fill="#e9f2fb" stroke="#3f78b5" stroke-width="1.5"/>
    <text x="317" y="98" text-anchor="middle" font-weight="700">Edit the ARC</text>
    <text x="317" y="116" text-anchor="middle">move · cut · insert · grid</text>
    <text x="317" y="134" text-anchor="middle" fill="#5b6473">each a signed op</text>
    <rect x="444" y="70" width="170" height="74" rx="8" fill="#eef6ee" stroke="#5a9e5a" stroke-width="1.5"/>
    <text x="529" y="98" text-anchor="middle" font-weight="700">Followers crawl</text>
    <text x="529" y="116" text-anchor="middle">Walk · RouteWalk</text>
    <text x="529" y="134" text-anchor="middle" fill="#5b6473">STR · MEP regenerate</text>
    <rect x="656" y="70" width="144" height="74" rx="8" fill="#eef6ee" stroke="#5a9e5a" stroke-width="1.5"/>
    <text x="728" y="98" text-anchor="middle" font-weight="700">Auto-complete</text>
    <text x="728" y="116" text-anchor="middle">4D · 5D · ERP</text>
    <text x="728" y="134" text-anchor="middle" fill="#5b6473">the live twin</text>
  </g>
  <g fill="#3f78b5" font-size="20" font-weight="700">
    <text x="201" y="113">→</text><text x="413" y="113">→</text><text x="625" y="113">→</text>
  </g>
  <rect x="20" y="178" width="780" height="44" rx="8" fill="#1b1d23"/>
  <text x="410" y="199" text-anchor="middle" font-size="13" font-weight="700" fill="#dce6f4">ONE signed op-log</text>
  <text x="410" y="216" text-anchor="middle" font-size="11.5" fill="#aab4c4">every edit &amp; every follow is a signed fact — model · structure · MEP · 4D · 5D · ERP all fold from it</text>
  <text x="20" y="250" font-size="12" fill="#16324a" font-weight="700">Why it's faster</text>
  <text x="20" y="270" font-size="11.5" fill="#5b6473">Speed — you start complete (a real building), not a blank canvas.   ·   Completion — open a bare ARC and the rest fills itself in.</text>
  <text x="20" y="288" font-size="11.5" fill="#5b6473">Reuse — the real building is the substrate; you edit batches, never reconstruct.   ·   Trust — a verified twin, so editing starts from truth.</text>
  <text x="20" y="310" font-size="10.5" fill="#8a93a0">Open = the architecture and the file's own structure, both editable. MEP / 4D / 5D / ERP are derived: they regenerate against your edits.</text>
</svg>

---

> **New: 2D drawings → BIM.** Open a set of `.dxf` plans, elevations, roof and section and convert them into a model — see [2D Drawings → BIM (DXF2BIM)](DXF2BIMGuide.md); for what a plain drawing set asks of you (the yellow rows, the datums, doors and windows) and how long it took, see [Raw drawings: fill in what is missing](DXF2BIMGuide.md#3-raw-drawings-fill-in-what-is-missing).

## The workspace

![The modeller workspace: the Outliner (left) over the BOM tree, the ARC building on the grid, the toolbar down the right edge, and the history scrubber along the bottom](img/modeller/workspace-open.png)

- **Outliner** (left) — the BOM tree of the opened building (`Building → Level → Room → ARC → element`), plus the **Walk** rows and a live **find** filter. Collapse it with its chevron to free the canvas.
- **Properties panel** — select a part of an opened building and the panel shows what its IFC carries: class, name, type, material and its property sets (for a converted 2D set, also where it came from and its size basis). A raw `.ifc` is read once to fill it.
- **Canvas** (centre) — the 3D building on the construction grid. Click an element to select it; **Shift-drag** marquee-selects many. Elements cast real shadows onto each other and the ground, so massing and floor-to-floor relationships read correctly at a glance — not a flat, shadowless render.
  A large building opens whole: Hospital, with its own structure, is 14,400 pieces, and each one can still be picked, hidden and edited.
- **Tools** (right edge) — six round buttons: **File, Build, Change, View, Fill, Share**. Click one and its tools open below it; click another and the first folds. Hover a button for its name. **? Help** lists every tool + shortcut, whatever group it is in. `Esc` cancels any active mode.
- **The red and blue pill** (bottom right) — switches the layout: our tools at the right edge, or a **ribbon** across the top for hands that know Revit's places. The same tools either way; what the ribbon's tabs do not hold yet stands on its **DAGeVu** tab. Click the pill again to come back.
- **History scrubber** (bottom) — the signed op-log *is* the timeline. Drag it to travel through every edit. The status line beneath it echoes what each op did (e.g. `scaled #183 X ×1.50  verify=true`).

![Hospital in the Modeller with its own structure: 14,400 pieces](img/modeller/hospital-structure.png)

**How to read it:** the op-log is the model, the 3D is a fold of it, and the slider is the single honest
retreat across every tool below.

---

## Getting started — your first five minutes

> **Brand new?** Start with the **[First Steps](ModellerFirstSteps.md)** page — a nine-step first edit, then [what your edit costs and sending it to ERP](ModellerFirstSteps.md#part-2-see-what-your-edit-costs-and-send-it-to-erp), then [filling the building with services](ModellerFirstSteps.md#part-3-fill-the-building-with-services-mep-walk).

1. **Open the app** — [red1oon.github.io/bim-ootb/modeller/modeller.html](https://red1oon.github.io/bim-ootb/modeller/modeller.html)
   (desktop; the B-rep kernel is heavy). The tools stand in six groups at the right edge; **File** is open the first time.
2. **Open a building** — tap **📂 Open** (in **File**) and pick a resident building (e.g. *Duplex*). Its **ARC** model loads
   onto the grid and its BOM tree fills the Outliner on the left. You're now editing a real building, not a
   blank canvas.
3. **Frame it** — press **`F`** (or tap **View ▸ Fit**) to zoom the whole building into view.
4. **Select something** — click an element (a wall, a door). It highlights; the status line names it.
   **Shift-drag** to marquee-select many.
5. **Do one edit** — tap **Change ▸ Move**, drag an axis arrow, and release. Watch the status line print the signed op
   (e.g. `moved #142 Δ(0.50,0.00,0.00)  verify=true`). That edit is now one fact in the op-log.
6. **Undo it** — drag the **history scrubber** (bottom) one notch left. The edit reverses exactly, because the
   3D is a pure fold of the log. Drag right to redo.

That's the whole loop: **open → select → tool → commit → scrub**. Every tool below is a variation on it. Press
**? Help** any time for the live list of pills and shortcuts, or **`Esc`** to cancel a mode.

### Open your own building — straight from an `.ifc`

The resident buildings are there so you can start in one click, but **📂 Open** takes your own model too.
Besides a resident, it accepts an **`.ifc` file**, a local **`.db`** and a set of **2D drawings (`.dxf`)**.

1. Tap **📂 Open**.
2. Choose **Open local .db / .ifc…** and pick your `.ifc` — or a local `.db` you exported earlier. (The **FROM IFC (ARC only)** rows in the list open the two sample ARC `.ifc` files, SampleHouse and Duplex, the same way.)
3. The building lands on the grid the same way a resident does: it walks the structure and seeds the
   editable ARC substrate, so you can select and edit immediately.

Two things to know. First, an IFC opens **filtered to ARC** — the architectural model only, the single
editable substrate; the other disciplines follow by walking, exactly as they do for a resident. Second,
it's read by the **same extractor the Viewer uses** — not a second, differently-behaved importer — so a
building reads the same in both tools.

Because an IFC carries more than the pre-filtered resident `.db` does, an IFC-opened building often shows
*more* ARC elements than the same building opened as a resident. That's the source file being richer, not
a discrepancy.

---

## Outliner — find, focus, and manage what's shown

The Outliner is more than a tree of rows — it's the fastest way to find an element and control what the
canvas shows, especially on a large building.

- **Every part is listed by its name**, as the file states it: `Basic Wall: Interior - Partition (92mm Stud)`,
  then its number (`#138584`). Rest the pointer on a row for the whole GlobalId.
- **The arrow in front of a row folds or opens it**; the row's name selects. The **⤒** button folds everything.
- **Click a row** to select that element and fly the camera to it — this works even for a row with no
  direct canvas widget of its own; it flies to the element's real position, not a fallback toast.
- **Selecting anything expands its ancestors automatically** — you never have to manually drill down
  through Building → Level → Room to see where a selected element sits in the tree.
- **The selected element gets a highlighted outline** on the canvas, in addition to the existing status-line
  name — easier to spot on a busy, similarly-coloured floor.
- **Type in the find filter**: a name, a number or a GlobalId. The tree narrows to matches — everything that doesn't match **dims** on
  the canvas too, so filtering the list and seeing where those elements actually are happen together.
- **Toggle the eye icon** on any row to hide or show that element (and its children) on the canvas without
  deleting it — useful for looking inside a wall or floor you'd otherwise have to work around.
- The tree stays responsive on large buildings — rows render only as you scroll near them, so opening a
  building with thousands of elements doesn't stall the panel.

### With the ribbon on: change what you select

Click a part. The tab **Modify | Walls** (or Doors, Floors, Furniture …) opens by itself, with **Move**, **Rotate**, **Copy**, **Scale** and **Delete**. Click on nothing, or press **Esc**, and the tab you had comes back.

- **A size:** the boxes at the bottom left hold the part's sizes in metres. Type a new one, press **Enter**. This works with the ribbon off too.
- **Move:** click **Move**, a start point, an end point. Or, after the start point, point the way, type the distance, **Enter**. Hold **Shift** to keep to one direction.
- **Rotate:** click **Rotate**, type the angle, **Enter**.
- **Take it back:** **Ctrl + Z**, one press for one change.

A grey command is one the Modeller does not have; rest the pointer on it and it says what to use instead. The Modeller's own tools stand in the box at the foot of the left column, by group.

### With the ribbon on: the Project Browser

Press the red and blue pill and the same panel becomes the **Project Browser**, in the order a Revit user looks for things:

| Branch | What is in it | A click |
|---|---|---|
| **Views** | a floor plan for each level that has a height, the 3D and Top views, two sections | shows that view; the open one is marked. Nothing in the model changes |
| **Levels** | the building itself: level, room, discipline, class, part | selects, as in the Outliner |
| **Schedules** | doors, windows and walls | opens the schedule |
| **Sheets** | the drawings you opened with this project, when there are any | opens the 2D Drawings panel |
| **Families** | every type in the building with how many parts it has | selects all parts of that type |

A floor plan is a cut 1 m above its level, seen from the top; click **3D** to come back to the whole building.
Press the pill again for the Outliner.

### Building Parts — Stairway / Lift Shaft / Plant Room

Below the BOM tree, a **Building Parts** row appears in the Outliner whenever the open building actually
contains one of three part types — it's the Modeller-side twin of the Viewer's Find-panel **Parts** axis
(same building, same categories, same underlying match rules), so a building looks the same way in both
tools. Each category is independently gated: a building with stairs but no lift shows only **Stairway**;
a small house typically shows Stairway and, if the ARC data has HVAC-plant elements, Plant Room — no
empty categories, no clutter.

- **Stairway** — every `IfcStair`/`IfcRamp` element.
- **Lift Shaft** — elements named for a lift/elevator (works across a few languages — e.g. "liftdeur").
- **Plant Room** — HVAC-plant elements (ducts, fans, air-handling units, dampers, chillers, pumps).

Click **Building Parts** to select and zoom to every real element across all three categories at once,
which also expands the tree to show them; click **Stairway** (or Lift Shaft / Plant Room) the same way to
zoom to just that category; click one specific item inside a category to fly the camera to that exact
element, same as any other Outliner row.

![The Outliner's Building Parts category expanded on Duplex — Stairway holding its 2 real IfcStair elements plus their 2 IfcStairFlight children](img/modeller/outliner-building-parts.png)

---

## How the building is drawn

### Realistic glass

Windows are see-through glass, not a solid panel. The Modeller uses each element's own transparency from the
model (the same value the Viewer uses); an element without glass data is drawn solid.

![A Duplex window rendered as real transparent glass, recessed into its wall opening — not an opaque panel](img/modeller/glass-window-transparent.png)

### What a wall is made of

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
their wall-type layers, which the [Palette](#palette-draw-and-place-with-your-own-models-types) lists), but not the per-wall layer slabs, so they
still draw each wall as the one outer shape its file gives — real geometry at the detail the file authored, not a placeholder.

**Why the Viewer shows more on the same building.** The Viewer also loads the services (pipes, ducts and the
rest: 904 more parts on Duplex). The Modeller opens architecture and structure only; the services are added by
[walking](#generate-walkers-fill-the-arc).

---

## Assemble & draw

### Insert — assemble from the catalog
*Commits `GEOM_INSERT`.*

The fastest way to build is to **assemble, not draw**.

1. Tap **Insert** (the cube pill) to open the **BOM catalog** on the left.
2. Search or filter (**All · Structure · Openings · Furniture · Sets**), then click a **component** — or a whole **Set** (an assembly that drops its entire recipe at once).
3. Aim on the grid (press **R** to rotate, set **Elev** for storey height) — a ghost previews the landing — then **click** to place.

![The Insert catalog armed — a component picked, ghost preview following the cursor on the grid](img/modeller/insert-catalog.png)

The component lands as one signed `GEOM_INSERT` with its real library mesh at once. A catalog entry that has
no real mesh is refused with its reason (nothing is written): a part is never drawn as a box. An assembly drops as one grouped op of *N* seated, oriented parts — a door takes its host wall's
facing automatically. Undo removes it exactly.

![After the click — the component placed on the grid as a signed operation](img/modeller/insert-placed.png)

### Wall — draw walls by line, polyline, rectangle or arc
*Commits one `GEOM_WALL` row per wall, all in ONE gesture (one Ctrl+Z).*

1. Tap **Wall**. A shape button appears next to it: **Line → Polyline → Rectangle → Arc** (click to change).
2. Type the **thickness** (`t m`) and **height** (`h m`), or pick a **wall type** from the list beside them (see [Wall types](#wall-types-edit-the-type-once-every-wall-follows) and the [Palette](#palette-draw-and-place-with-your-own-models-types)).
3. Click on the grid:
   - **Line** — the start, then the end.
   - **Polyline** — click points; **Enter** ends the chain, a click on the first point closes it (every corner mitred).
   - **Rectangle** — two opposite corners: four walls, mitred.
   - **Arc** — the centre, the start, then the end direction: one curved wall.
4. For an exact wall, type a **length** (`len m`) and a **direction** (`∠°`, degrees from +x) and press **Enter**: the next point lands there.

**Snapping to the building.** A click within 0.3 m of an existing wall lands exactly on it: on a **corner** first, otherwise on
the nearest point of a **face**; anywhere else it snaps to the grid. It reads each wall's real outline, so it works on walls at any
angle (on Hospital's diagonal outline the start lands on the wall's own corner, in plan). A marker shows the snap point as you hover.
The Slab and Roof outlines snap the same way.

![The Wall tool — a closed rectangle of four walls, one gesture](img/modeller/wall-draw.png)

The floating dimension shows the length of the wall the next click would make. A drawn wall is a real `IfcWall` on
export, and a door or window can be copied into it (below). What the tool refuses, it says, and nothing is written: a
zero-length segment, a polyline that crosses itself, an arc thicker than its radius.

Walls drawn in separate gestures join at their corners: an L where one starts on the other's end, a T where one
starts on the other's face (see [Levels and corners](#levels-and-corners-draw-on-a-level-raise-a-level-join-two-walls)).

**Known limits:**
- New walls stand on the **active level** (the Level list, below). With "no level" chosen they stand on height 0 of
  the model, as before.
- Two walls that simply cross (an X, with no corner) still overlap and **Save** names them: that is a real clash, kept on purpose. An L or a T drawn as above is a corner, not a clash.
- In a curved wall a door or window goes in with its opening cut, but it cannot then be slid along the curve.

### Slab — floors, ceilings and flat roofs
*Commits one `GEOM_SLAB` row; the kind is a field of the row, so each leaves the file as what it is.*

1. Tap **Slab**. Two buttons appear: the **kind** (**Floor → Ceiling → Flat roof**) and the **shape** (**Outline → Rectangle → Pick walls**).
2. Type the **thickness**. A ceiling or flat roof also needs the **height of its underside** above the level.
3. Draw the boundary:
   - **Outline** — click the corners; a click on the first corner closes it.
   - **Rectangle** — two opposite corners.
   - **Pick walls** — click one wall of a closed chain you drew: a floor or ceiling takes the inner face line, a flat roof the outer one. Nothing is written to the walls.

![A floor picked from a closed chain of drawn walls](img/modeller/slab-floor.png)

On export a floor is an `IfcSlab` FLOOR, a ceiling an `IfcCovering` CEILING, a flat roof an `IfcSlab` ROOF. An
outline that does not close, crosses itself or has no area is refused with the reason.

### Roof — a pitched roof from its outline
*Commits one `GEOM_ROOF` row.*

1. Tap **Roof**, type the **thickness**, the **pitch** (degrees, up to 75), the **overhang** and the **eaves height**.
2. Draw the outline (**Outline**, **Rectangle** or **Pick walls**, as for a slab). It may be an L, a U or a T: one roof covers it, with its valleys.
3. Every edge starts as a slope. Click an edge to make it a **gable** (click again: slope).
4. Press **Enter**: the roof is placed — hip, gable or shed, named from the edges you marked.

![A hip roof on the same chain of walls](img/modeller/roof-hip.png)

![An L-shaped house: the outline round its walls, then one roof over the whole L, with its valley](img/modeller/roof-l-outline.png)

On export it is an `IfcRoof` with its type (HIP_ROOF, GABLE_ROOF, SHED_ROOF).

**Known limits:** one pitch for the whole roof; no dormers; no gable on an edge beside an inward corner (the click says so and the drawing goes on).

**Move the edge of a floor, ceiling or roof.** Select one you drew and type `o=0.5`: its whole outline moves out by half a metre
(`o=-0.5`: in). The number counts from the outline as you drew it, so typing the same value twice changes nothing. One **Ctrl+Z** puts it back.

![The same roof before and after o=0.5: half a metre further out on every side](img/modeller/outline-offset.png)

### Column and Beam — by section
*Commits one `GEOM_COLUMN` or `GEOM_BEAM` row.*

The sections come from the building itself: **Palette ▸ Add this model's types** lists its column and beam sections, one line for each
family and size, measured on the real shapes. A line in yellow means that walls or floors cut most of those pieces, so fewer of them
agree on the size (`31 of 167 agree`). You can also type a section: `0.3x0.5` (width x depth), `0.4` (square) or `d0.4` (round).

- **Column:** tap **Column**, pick or type the section, click where it stands. **R** turns the next one by 90°. It stands on the
  active level and reaches the level above; with no level chosen, type the height.
- **Beam:** tap **Beam**, pick or type the section, click its two ends. A click on or beside a column takes that column's **centre**.
  Its top is at the active level, or the typed height above it.

Raise the level later and they follow. **Ctrl+C / Ctrl+V** copies them. On export they are an `IfcColumn` or `IfcBeam` with their type.

![Two columns and a beam in the Garage's own sections, drawn beside it: the beam runs from column centre to column centre](img/modeller/column-beam.png)

**Known limits:** a round section is drawn with 64 sides; a beam ends at the column's centre and is not trimmed at its face; no sloped beams.

### Stair — a straight flight between two levels
*Commits one `GEOM_STAIR` row, and one `GEOM_CUT` row for each floor or ceiling it opens: one Ctrl+Z takes all of it.*

You give the stair its place and its type. The Modeller counts the steps.

1. Tap **Stair** and choose the level it stands on. It rises to the next level above.
2. Pick a stair type, or type one: `0.2x0.25` is the highest riser you allow and the tread depth, in metres; `0.2x0.25x0.9` adds the width.
   With nothing typed the values come from the defaults table (riser 0.175, tread 0.25, width 1.0).
3. Click the **foot** (the middle of the first riser), then click the **direction** it rises in. After the first click the outline under
   your hand is the size the stair will have.

**The count.** It takes the fewest risers that keep each one at or under your limit, and divides the rise evenly, so the top lands exactly
on the floor above. On the Duplex, from Level 1 to Level 2 (3.1 m) with `0.2x0.25`: 16 risers of 194 mm and 15 treads, a run of 3.75 m.
Nobody types a step count.

**The floor above opens by itself.** Where a floor of the level above lies over the flight, its opening is cut in the same action, through
the slab, its finishes and the ceiling that hangs under it. The opening is read from the stair: widen the stair, change its type, move or
turn it, raise a level, and the opening follows. A floor of an opened file that is not a plain box cannot be cut: the stair is placed and
that floor is named (on the Duplex 18 of its 21 floors can be cut).

**A stair that does not fit is placed, and says so.** Through a wall, with part of it off its floor, or arriving where the level above has
no floor: the stair stands where you clicked, and the **What this edit did** panel lists each of these, the wall by its name in your file
(`It passes through wall "Basic Wall:Exterior - Brick on Block:138157" #110`). The panel also lists the floors and ceilings it opened, and what it
did **not** check: headroom, columns, beams, furniture and services in its way, another stair in the same place, rails. It stays until
the model changes.

**Change it later.** Select the stair and type in the dimension field: `w=1.1` (width), `riser=0.18` (its limit), `tread=0.28`,
`waist=0.18` (the thickness under the steps), `z=0.1` (base). **Edit type** changes the same values on the type, and every stair of the
type is counted again. Raise a level and its stairs are counted again too.

On export it is an `IfcStair` holding one `IfcStairFlight` (the number of risers and treads, the riser height and the tread length
stated), with its `IfcStairType`, and one `IfcOpeningElement` for each floor or ceiling it opened.

![A stair drawn under the Duplex's upper floor, seen from above with the storey over it hidden: the floor is open over the flight, and the panel lists the seven floors and the ceiling it opened, each by its name in the file](img/modeller/stair-opening.png)

**Known limits:** one straight flight only: no landings, no turns, no rails yet. A stair is not copied or mirrored. A floor drawn after
the stair, or a stair moved under another floor later, gets no opening by itself. Stair types are not yet read from an opened file:
type one.

### Room — a room and its area from your walls
*Commits one `GEOM_SLAB` row of kind room; it leaves the file as an `IfcSpace`.*

1. Draw a closed chain of walls (a rectangle, or a polyline closed on its first point).
2. Tap **Slab**, turn the kind button to **Room** and the shape to **Pick walls**.
3. Click one of the walls. The room fills the inside of the chain — up to the walls' inner faces — and stands as
   high as the lowest wall (or type a height first). The status line shows its area.

![A room picked from an L-shaped chain of walls: the light green volume inside the wall faces (18.84 m²)](img/modeller/room-pick.png)

On export each room is an `IfcSpace` in the building with its **NetFloorArea** (Qto_SpaceBaseQuantities); another
tool reading the file finds the rooms and their areas. A chain that does not close is refused.

### Levels and corners — draw on a level, raise a level, join two walls
*A new level is one `GEOM_LEVEL` row; a level edit is one `GEOM_LEVEL_SET` row.*

The Wall, Slab and Roof tools show a **Level** list. It holds "no level (z 0)", every level of the model with its
height (`Level 2 · 3.100 m`), the opened building's own storeys (marked `· model`), and **+ new level…**.

1. **Draw on a level.** Pick a level in the list: the drawing plane, the preview and the floating dimension move to
   its height, and what you draw records that level. On Hospital, Level 3 draws at 176.811 m, where the building's
   own Level 3 is.
2. **Add a level.** Choose **+ new level…**, type its name and height, press **Enter**. One row, one **Ctrl+Z**.
3. **Bind a wall's top.** The Wall tool's top list offers "height h" (the typed or type height) or "up to <level>":
   the wall then reaches that level, whatever its height becomes.
4. **Raise or rename a level.** With the level chosen, type `z=7.2` (its new height) or `name=Roof 2` in the level
   field and press **Enter**. Everything on that level moves with it, the doors in its walls and their holes
   included, and every wall whose top is "up to" that level takes the new height. One row, one **Ctrl+Z**.

The Properties panel of a drawn element names its level and its top binding. On **Export ▸ IFC** each level becomes an
`IfcBuildingStorey` and every element drawn on it is contained in it; a level nobody declared is never written.
SampleHouse offers no model storeys: its data is not in the frame of its source IFC, so its storey heights cannot be
proved.

**Corners between walls drawn separately** are worked out from where the walls stand each time the model is drawn,
so they hold when you move a wall: its neighbour grows or shrinks to meet it.

- **L corner** — start the second wall on the first one's end (the snap finds it).
- **T junction** — start a wall on another wall's face: it stops at that face.
- **Trim / Extend to a corner (`J`)** — select two walls and press **J**: both run to their meeting point and join as
  an L. One row, one **Ctrl+Z**. Two parallel walls are refused with the reason.
- **Trim / Extend to a wall (`Shift+J`)** — select the wall to stop at first, then the wall to change, and press **Shift+J**: the
  second is cut back or extended to the first one's face, a T. If the first wall moves, the second follows it.
- **Turned and curved walls, and corners where three walls meet,** join in the same way.
- **Offset (`o=`)** — select a drawn wall and type `o=0.5` in the dimension field: the wall moves 0.5 m along its own
  normal, its doors ride it and its corners follow. A rotated or a mirrored wall is refused, with the reason.
- **Offset as a copy (`oc=`)** — type `oc=0.5` instead: a copy of the wall at that distance, of the same type, with copies
  of its doors and their holes. It is the same paste as **Ctrl+C / Ctrl+V**, placed by the typed distance. One **Ctrl+Z**.
- **Mirror (`Shift+M`)** — select drawn walls, floors, ceilings or roofs, press **Shift+M**, then click two points of the
  mirror line (it snaps to wall corners and faces like the Wall tool). The elements are mirrored in place; their holes go
  with them, and their doors and windows go into the mirrored holes on the same side of the wall (a door keeps its hand:
  Revit would flip it). Corners between mirrored walls stay joined. One row, one **Ctrl+Z**. To keep the original, copy it
  first (**Ctrl+C / Ctrl+V**) and mirror the copy. A mirrored wall joined to one that was not mirrored is no longer joined to it. A wall of the opened model is not mirrored (refused, with the reason).
- **Split (`Shift+S`)** — select one drawn wall, press **Shift+S**, click the point on it: the wall becomes two walls of the
  same type, level and height meeting there. A door stays with the piece that holds it; a click inside a door's hole is
  refused (a door is never cut in two). Corners follow: the piece that now ends where the old wall ended takes its corner.
  One row, one **Ctrl+Z**.
- **Pick walls over walls drawn separately** — the Slab and Roof tools' **Pick walls** now follows the joined corners, so
  four walls drawn one by one (each started on the previous one's corner, in either direction) give a floor or a roof
  like a single drawn rectangle does. Walls moved together (a room move, or a grid translate) keep their corners; a wall you
  rotate keeps the corner it had.

**A storey of an opened building** can be raised or renamed the same way (`z=`, `name=`): what the file places on that storey moves
with it. On Hospital, Level 3 is 1,035 elements, moved in about 2 seconds.

**Not yet:** split of slabs or roofs; copying a drawn slab or roof.

### Copy into wall — a door or window with its own opening
*Commits ONE gesture: `GEOM_INSERT` (the copy) + `GEOM_CUT` (its opening) + `GEOM_LINK` (the copy belongs to the wall).*

1. Select a door or window — on an opened building or one you placed. The **Copy into wall** button turns on.
2. Tap it, then click a wall at the point the copy should go.

![A door copied into a drawn wall — the opening cut with it](img/modeller/copy-into-wall.png)

The copy takes the wall's facing, its hole is cut through, and from then on it moves with the wall. It is refused
when the opening would run past the wall's end, overlap another opening, or land on a curved wall, a slab or
anything that is not a wall. On export it adds its own `IfcOpeningElement`, `IfcRelVoidsElement` and
`IfcRelFillsElement`.

### Palette — draw and place with your own models' types
*Adds nothing to the model by itself; drawing with a type writes the type (`GEOM_TYPE`) in the same gesture as its first element.*

**A library is there at the first click**, with no model opened: tap **Palette** and, under **Library**, pick a door, a window, a piece of furniture, or a wall, floor, ceiling or roof build-up.
It holds 102 types taken from three sample buildings (Duplex, SampleHouse and Hospital): 21 doors, 8 windows, 32 pieces of furniture, 29 build-ups and 12 column and beam sections.

- Doors and windows are listed open; click another heading, such as **Wall types (14)**, to open it.
- Each row gives the size of its opening and the wall it was made for (`0.915 × 2.134 m · from a 0.123 m wall`): of two rows with one name, take the one nearest your wall's thickness.
- **(other hand)** after a name is the mirror image of the row with the same name.
- The library needs the network once, the first time you open it; after that it works with no network.

![The Library on a new, empty model: the doors listed, and one of them placed in a wall with its opening cut](img/modeller/palette-library.png)

**Your own models add to it.** The types already in them (wall, floor, ceiling and roof build-ups, doors, windows, furniture, column and beam sections) become a palette you draw and place with,
in any model, offline too. They are listed first, under **Your types**.

1. Open a model you have (**📂 Open**, a resident or your own `.ifc`).
2. Tap **Palette** and then **Add this model's types**. The panel lists the model's types by kind (walls, slabs,
   coverings, roofs, doors, windows), each with its size, its layers and how many the model uses.

![Palette ▸ Add this model's types on Duplex: 27 types, grouped by kind, each with its thickness, layers and count](img/modeller/palette-add.png)

3. **Draw with a wall, floor, ceiling or roof type:** click its row. The matching tool turns on with that type and takes its thickness from it. For a wall type: The Wall tool turns on with that type; draw as usual. Each wall is
   as thick as its layers add up to, and the type remembers which model it came from.
4. **Place a door or window:** click a door or window type row, then click a wall. The door goes in at that point with
   its own real shape, at the height above the floor it had in the building it came from, and its opening is cut, in **one** step (one Ctrl+Z). **Esc** cancels.

![A palette door placed into a wall drawn with a palette wall type, on an empty model; the opening is cut](img/modeller/palette-door.png)

5. **Place furniture:** click a furniture type row, then a floor, a table top or empty ground. It stands on the point you clicked;
   **R** turns it by 90° before the click, **Esc** stops. A click on a wall or a slope is refused: wall-hung parts are not built yet.

![Two sofas and a table from Duplex, placed on a new floor; the second sofa was turned with R](img/modeller/palette-furniture.png)

**Find on…** — the row under the Palette's title opens a free online library in a new tab: choose door, window or wall
type, type a size if you like (`900 x 2100`), and press **NBS Source** or **BIMobject**. Sign in and download there, with
your own account and under their terms. What you chose (`door 900 × 2100 mm`) is put on your clipboard to paste into
their search box. Each link is the page their terms allow (NBS Source: its home page; BIMobject: its doors page for
doors, else its home page). The Modeller sends and fetches nothing; with no network the row is hidden.

The palette is kept **in this browser**: it stays when you **Clear** to start a new model, after the browser restarts, and with
no network. A type you have used is changed like any other ([Wall types](#wall-types-edit-the-type-once-every-wall-follows)):
edit it once and every wall of it follows.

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

**Not yet:** **Add types from a file…** (bringing the types of a file you downloaded from **Find on…** into the palette) is specified, not built, so a downloaded file does not come back through the palette yet; a door or window cannot stand free of a wall; a type with no opening to copy is
greyed with the reason (`entry-no-opening`). Where a model names the wall but states no opening, the opening is measured from the hole in that wall; greyed are those with no such hole, or one that is not a clean rectangle
(on Duplex, one roof window; on Hospital, its glass walls and window bands).

### Sketch → Extrude — a free-form solid (placeholder)
*Commits `GEOM_EXTRUDE_POLY` (a real occt B-rep solid).*

For walls, floors and roofs use the tools above: they write the element as what it is. Sketch → Extrude stays for a
shape no tool covers. Its solid is a placeholder, and exports as a wall.

1. Tap **Sketch** and click **≥3 points** on the grid to lay a closed profile.
2. Set the **depth**, then tap **Extrude**.

![Sketch — a closed profile laid on the grid, ready to extrude](img/modeller/sketch-profile.png)

The solved polygon is swept to depth and committed as one signed operation.

![Extrude — the profile pushed into a B-rep wall solid](img/modeller/sketch-wall.png)

#### Type an exact dimension (rect / square)

Cycle **Axis** to **Rect** or **Square** before or during your 4 clicks — once the profile closes,
**W / H / ∠** fields appear showing the sketch's current width, height, and corner angle. Type a new
number into any of them and press **Enter**: the WHOLE profile re-solves from that one value, not just
the one edge — a rectangle at 90°, or a true parallelogram at any other typed angle.

![A closed 4-point sketch in Rect mode — W/H/∠ fields read the current shape (3.00m × 3.00m, 90°)](img/modeller/sketch-dims-square.png)

![The same sketch after typing a new width, height, and a 70° corner angle — one number changes the whole shape](img/modeller/sketch-dims-angled.png)

A click that lands near an **earlier point in the same sketch** welds the new point exactly onto it
(the status line reads `welded to p«N»`) instead of adding a near-duplicate point a few centimetres off —
useful for closing a hand-drawn polygon precisely back onto its own start.

![A 5-click L-shape where the last click landed near the 2nd point — welded exactly onto it, not a stray near-duplicate](img/modeller/sketch-weld.png)

### Circle → Extrude — draw a cylinder
*Commits `GEOM_EXTRUDE_POLY` with a `circle` profile (a real occt cylinder, not a tessellated polygon).*

1. Cycle **Axis** to **Circle**.
2. Click a **centre** point, then click a second point to set the **radius** — or type an exact radius
   into the field that appears.
3. Set the **depth**, then tap **Extrude**.

![Circle mode — centre clicked, radius set to 1.75m either by the second click or by typing it](img/modeller/sketch-circle.png)

The circle sweeps into a genuine cylindrical solid (`makeCircleEdge` → a real curved B-rep face), the same
signed-op path as a polygon extrude.

![Extrude on a circle profile — a real cylinder standing next to the building, not an approximated polygon](img/modeller/sketch-circle-extruded.png)

### Route → Sweep-Run — lay a run / duct
*Commits `GEOM_SWEEP`.*

1. Tap **Route** and click **≥2 points** to lay a spine.
2. Set the **profile** size, then tap **Sweep-Run**.

![Route — a poly-line spine laid across the grid](img/modeller/route-spine.png)

The profile is swept along the spine (an occt pipe) as one signed op — the way MEP runs are authored.

![Sweep-Run — the profile swept along the spine into a run](img/modeller/route-run.png)

### Cut — open a wall
*Commits `GEOM_CUT` (a child of the selected wall).*

1. Click a wall to **select** it.
2. Tap **Cut** — a window void is derived from the wall and subtracted.

![Select the wall to open](img/modeller/cut-select.png)

The opening shows immediately; undo closes it to the exact original frame. (Cutting a seeded ARC wall
promotes it to a B-rep just-in-time — from its measured box, or, on a layered wall, from its real layer
slabs — so it is never approximated. See [What a wall is made of](#what-a-wall-is-made-of).)

**This works on a layered wall.** Checked with a real click on the Duplex: a 5-layer
wall is selected, one signed `GEOM_CUT` lands, the opening is visible, and undo closes it again. Two limits:
- **Rounding an edge (Fillet) right after cutting a layered wall** is not reliable yet.
- **A wall boxed in on every side by other walls** can't be clicked. On the Duplex that is the 7-layer party-wall core,
  which touches its neighbours on four sides and is covered from above.

![Cut — a signed opening void subtracted from the wall](img/modeller/cut-open.png)

### Fillet — round a solid's edge
*Commits `GEOM_FILLET`.*

1. Select a B-rep solid and tap **Fillet** — its edges become pickable markers.
2. Click an edge (or several), set the **radius**, then tap **Apply**.

![Fillet — the solid's edges shown as pickable markers](img/modeller/fillet-edges2.png)

The picked edge is rounded in place (the wall's triangle count grows exactly where the round lands); undo
restores it.

![Apply — the picked edge rounded](img/modeller/fillet-rounded.png)

---

### Section — cut the view
*A view, not an edit: nothing is written and there is nothing to undo.*

1. Tap **Section**. It cycles **Plan** (a horizontal cut 1 m above the floor most of the model stands on) →
   **Section X** → **Section Y** → **Off**.
2. Type a position (m) in the field beside it and press **Enter** to move the cut.

Everything beyond the cut is not drawn, and a click never picks it: the click goes through to what you see. Walls you
draw while the cut is on are cut too. **Off** brings the whole model back as it was.

![Section ▸ Plan on Duplex: the cut 1 m above the floor most of the model stands on](img/modeller/section-plan.png)

### Schedule — a table you can edit
*A cell edit is the same one-row change as typing on the element (`GEOM_PARAM` or `GEOM_RETYPE`), with the same refusals.*

Tap **Schedule**: a table of the model's doors, windows and drawn walls — their type and sizes (doors and windows:
w and h; walls: t and h). Click a row to select its element.

- Type a new value in a size cell and press **Enter**: the element changes exactly as if you had typed `w=…` (or
  `h=…`) on it. A refused value is named in the status line and the cell goes back. **Esc** cancels.
- Pick another type in the type cell: the element moves to it (the **Change type** list's own action).
- **Ctrl+Z** undoes a cell edit like any other; the table follows.

![The schedule beside the model: doors, windows and drawn walls with their sizes; the first wall's height edited to 3.4 in its cell](img/modeller/schedule.png)

## Change what you placed — dimensions and types

Every change below is **one signed row** in the history and **one Ctrl+Z**, however many elements it moves.
Doors and windows stay in their holes.

### Change a dimension after placing
*Commits one `GEOM_PARAM` row.*

1. Select ONE element you drew (a wall, or a sketched solid).
2. In the field marked `h=3.2`, type what to change and press **Enter**:
   `h=3.2` (height), `t=0.25` (thickness), `z=0.1` (base), `j=left|centre|right` (a wall's justification).

![A drawn wall raised from 3 m to 3.2 m — its door stays in its hole](img/modeller/param-edit.png)

Measured: a height or thickness change on a wall holding a door lands in under 0.1 s. Refused, with the reason and
nothing written: a height below a door's top, a wall too thin for its door, a base move on a wall that holds
openings (use **Move**, which carries them), a value that is not a change.

### Wall types — edit the type once, every wall follows
*A type is one `GEOM_TYPE` row; an edit of the type is one `GEOM_TYPE_OVERRIDE` row; a change of type is `GEOM_RETYPE`.*

**Draw with a type.** In the Wall tool, the list beside `t` and `h` offers this model's wall types, the
[Palette](#palette-draw-and-place-with-your-own-models-types)'s wall types, **+ new type…**, or **no type**. A new type takes a name and either one thickness or its **layers**, outside to inside
(`0.1, 0.05, 0.1` or `brick:0.1, insulation:0.05`); its height becomes the type's default. The type is written in
the same gesture as its first walls, so one Ctrl+Z removes both.

**Edit the type.** Select any wall of the type. In the field marked `type: layer1=0.12`, type the change and press
**Enter**: `layer1=0.12` (a layer's thickness), `t=0.25` (a type without layers), `h=3.4` (its default height),
`name=Ext 300`. Every wall of that type follows. A wall that set its own height keeps it.

![One type edit: every wall of the type is thicker — one row in the history](img/modeller/type-edit.png)

**Change type.** Select one or more walls and pick another type from the list beside it: one gesture, one Ctrl+Z.
A door cannot take a wall type.

Measured (headless test machine): one type edit moved 10 walls in 44 ms, 100 in 121 ms, 1,000 in 0.95 s — always one
row. On export each type is an `IfcWallType` with its walls tied to it (`IfcRelDefinesByType`) and its layers as an
`IfcMaterialLayerSet`, checked by IfcOpenShell.

### Door and window sizes — resize a part taken from your model
*A size change is one `GEOM_PARAM` row; a new type is one gesture (`GEOM_TYPE` + `GEOM_RETYPE`); a type size is one `GEOM_TYPE_OVERRIDE` row.*

A door or window you placed with **Copy into wall** or the **Palette** is a real part from a model. Type a new
size and it changes the way the real part would: the frame, the stiles and the rails keep their size, only the
part between them grows. The hole in the wall follows.

1. Select the door or window. The Properties panel lists **Width (overall)** and **Height (overall)**; next to each it
   says where the value comes from: `mesh` (the part as it came), `type …`, or `override #…`.
2. In the field marked `h=3.2`, type `w=1.1` or `h=2.2` and press **Enter**. The width grows evenly about the
   centre, the height grows upwards from the bottom.

![The same door twice in one wall: on the left as it came, on the right typed 0.3 m wider — the frames are the same, the leaf and the hole are wider](img/modeller/family-flex.png)

**Save a size as a type.** With the door selected, type `new=Wide door` in the type field (`type: …`) and press
**Enter**: a new door type holding this door's size, and the door moves to it. Pick that type for other doors of
the same design from the list beside it. Then `w=1.3` in the type field changes every door of the type in one
row. A door that was given its own width keeps it; `h=` on the type still moves its height.

![Two doors of the type "Wide door": one type edit, both doors wider](img/modeller/family-type.png)

**How the rule is found.** Nothing is drawn or named by hand. The Modeller looks at the part's own shape: along
each axis it finds the slice through the middle that no edge crosses, and stretches only there. It never reads
what kind of part it is: on Duplex it accepts every door design, 5 of 6 window designs and 12 of 13 furniture
designs, and refuses the round fittings. A door from your model made as wide as the model's own wider door of the
same design lands on that door's shape exactly.

**Refused, with the reason and nothing written:** a size smaller than the frame; a part whose middle is curved
or sloped (a round fitting, a skylight's height), where stretching would bend it; a hole that would run past the
end of the wall, above its top, or into the next door or its frame; depth (`d=`); moving a door to a type of
another design (that is a different part).

Not yet: a door or window that gets more pieces as it grows (more glazing bars) and a stair, whose treads cannot be separated from the flight. A railing does get more balusters: see [the next section](#railings-that-grow-more-balusters-not-wider-gaps).

Measured on Duplex (headless test machine): a size change lands in about 60 ms, re-cutting only that door's wall.
On export each door keeps its type (`IfcDoorType`) and carries its new `OverallWidth` / `OverallHeight`.

---

### Railings that grow — more balusters, not wider gaps
*A length change is one `GEOM_PARAM` row, the same as a door's width.*

Some parts are made of repeated pieces: a railing's balusters, set at one spacing along its length. Make such a part
longer and it gets **more pieces at the same spacing** — each one a copy of the railing's own first baluster — instead
of one gap stretching. Its rails grow by the door rule above; its end posts keep their place at the ends.

1. Select the railing (a level guard rail of an opened model, e.g. Clinic's).
2. Type `w=2.1` (its new overall length) in the `h=3.2` field and press **Enter**. The status line says how many
   pieces it now holds: `repeated pieces 13 → 17 at the same pitch`.
3. **Ctrl+Z** puts the railing back exactly. Copy it (**Ctrl+C**, **Ctrl+V**, click) and the copy grows by the same rule.

![Clinic's guard rail typed 0.5 m longer: 17 balusters at the same spacing instead of 13, the rail longer, the end posts at the ends](img/modeller/family-count.png)

**How the rule is found.** The Modeller splits the part into its pieces and looks for three or more that are exact
copies of each other in a row at one spacing. It never reads what kind of part it is (a switchboard's stacked panels
multiply on its height the same way). The first piece keeps its distance from the start; the leftover of less than
one spacing goes to the end.

**Refused, with the reason and nothing written:** a length that would keep fewer than two pieces (it names the least
length); a railing whose members slope in two directions in one piece, such as a flight rail joined to a level landing
rail (Duplex's guard rails). A rail that slopes in ONE direction grows along its slope (below).

### How a part resizes — yellow means a guess you can switch
*Each resize rule says where it came from. A switch is one signed row and one Ctrl+Z.*

Select a door, window, railing or piece of furniture and the Properties panel shows **How it resizes**. That is the
part's rules, one per row: which band stretches, which bands keep their size, and how repeated pieces are counted.
Each row says where its rule comes from, best first:

- **sibling**: your model holds the same design at another size, and that size confirms the rule.
- **ifc**: the part's IFC file states the frame (lining) thickness, and it matches.
- **shape**: the part's own shape leaves no other choice.
- **convention** (yellow): a published rule for that kind of part. Every one cites its standard and clause, for
  example the 100 mm sphere for guard openings (Approved Document K, England) and the 4 inch sphere (IBC 1015.4).
- **default** (yellow): the Modeller's own choice, because nothing above decides it.
- **you** (blue): you switched it.

A yellow row has a list. Change it and the part follows:

1. **Which band stretches.** A glass door has stiles beside its glass, so the Modeller stretches the glass and says
   so in yellow. Pick a stile instead, and the stile takes the change while the glass keeps its size. To keep a sill
   as it is, pick another band.
2. **How pieces are counted.** **Keep pitch** adds pieces at the same spacing. **Fixed number** keeps the count and
   spreads the pieces evenly. **Max gap** appears only when a convention gives one: it adds the fewest pieces whose
   gaps stay under it.
3. A door or window that has a **type** switches the type, so every element of that type follows.

![A glass door's rules: the stretch band in yellow (default), the kept bands and their evidence](img/modeller/family-yellow.png)

![The same door after its band was switched in the list: the row reads "you"](img/modeller/family-yellow-chosen.png)

**Sloped rails.** A rail whose members all run along one slope, such as a ramp's guard rail or a stair handrail,
grows along that slope. Its posts are added at the same step, its low end stays put, and the rule shows as a
default. A rail that mixes a sloped flight with a level landing in one piece (Duplex's guard rails) is still
refused: one rule cannot keep both directions.

## Transform

Every transform below (move, scale, rotate, grid-stretch, delete) is one signed step, undone with one Ctrl+Z.
Before it settles it is checked against the building's own relationships: a door rides its wall instead of being
left behind, and a check flags only what **this** edit broke (**RED**) or disturbed (**ORANGE**), never something
the building already had. Which elements touch is worked out from each element's real shape where it sits, not a
rough box. How it works: **[Event-Sourced Geometry & the Graph-Cascade Conformity Layer](ModellerKernelFold.md)**.

Select an element and tap **Move** to raise the **transform gizmo** — the shared handle for moving,
scaling and rotating.

![The transform gizmo on a selected element — XYZ arrows (move), cube handles (scale), yaw ring (rotate)](img/modeller/gizmo.png)

While you drag any handle, a **floating readout** follows your cursor showing the live delta (distance
moved, scale factor, or degrees turned) — the same number the status line prints on release, just visible
mid-drag instead of only after.

### Move
*Commits `GEOM_MOVE {dx,dy,dz}`.*

1. Select an element to raise the transform gizmo.
2. Drag an **axis arrow** (X/Y/Z, grid-snapped) — or nudge with the arrow keys for a free move.
3. Release to commit. A moved host **drags its hosted fillings** (a door rides its wall); undo is exact to the micron.

A wall move is written as **one row**, however many doors and windows it carries: they follow on screen, worked out
from the wall's links, instead of each writing its own row. A history saved before this change folds to the same
scene. Measured on Duplex: a move lands in about 17 ms; on a 35,552-element building in 0.1–0.2 s.

![Move engaged on a selected element — dragging the X arrow moves it on that axis only (the commit is X-only, exact, reversible)](img/modeller/move-gizmo.png)

### Snap-to-geometry

While dragging the ground-plane hub (not a single axis arrow), the handle also snaps to nearby
**vertices, edge-midpoints, and face-centers of OTHER elements** — not just the grid. A small marker
appears at the candidate point, and the status line reads `snap-to-geometry`; releasing commits the exact
snapped coordinate, read from the other element's own real bounding box (never invented).

![Dragging one wall toward another — the ground-plane hub snapped exactly onto the neighbour's corner, a marker shows the snap point, the status line reads snap-to-geometry](img/modeller/snap-to-geometry.png)

### Multi-select

**Shift-drag** an empty-space marquee to select every element whose on-screen footprint falls inside the
box (shift-click adds/removes one at a time). The transform gizmo then acts on the WHOLE set — a group
move/rotate/scale commits the same delta to every selected element about their shared centre.

![Shift-drag marquee over three elements — all three highlight and the status line reads the new selection count](img/modeller/multiselect-marquee.png)

### Scale
*Commits `GEOM_SCALE {fx,fy,fz}`.*

1. Select a single component to raise the gizmo.
2. Drag a **cube handle** to stretch that axis — it's edge-anchored, so the opposite face stays put.
   The preview follows the element's own **local axes** (not the world grid), so a rotated element
   previews and commits identically — no snap-back or mismatch on release.
3. Release to commit. The rendered extent grows by exactly the committed factor (the status line reads the signed factor).

Walls, slabs and roofs you drew are **not scaled**: scaling would stretch their layers. Change their size by typing it
instead (`h=`, `t=`, `w=`, see [Change a dimension after placing](#change-a-dimension-after-placing)).

![Scale — dragging the cube handle stretched the element; the status line reads the signed factor](img/modeller/scale-stretched.png)

### Rotate
*Commits `GEOM_ROTATE {drot}`.*

1. Select an element to raise the gizmo.
2. Drag the yellow **yaw ring** to spin the selection about its centre — 15° snap, hold `Shift` for a free angle.
3. Release to commit. The rendered footprint turns by exactly the committed angle.

![Rotate — the yaw ring spins the element in place](img/modeller/rotate-yaw.png)

### Keyboard-arm a handle (`T` / `S`)

With an element selected, press **`T`** to arm the rotate ring or **`S`** to arm the scale cubes directly
— no need to first tap Move and then find the right handle. Arming is a pure affordance: the armed handle
lights at full opacity while the rest of the gizmo dims, and dragging it commits through the exact same
`GEOM_ROTATE`/`GEOM_SCALE` path as clicking the handle normally would. Press the same key again (or `Esc`)
to disarm. `R` is reserved for Insert, so it doesn't arm anything here.

### Grid-Stretch
*Commits `GEOM_GRID_MOVE`.*

1. Tap **Move Grid**.
2. Drag a **gridline**.
3. Release to commit. Walls attached to that line **recompose** — a span stretches, an attached wall translates — as one signed operation. A hosted door or window **holds its position** by default rather than stretching or divorcing from it, same as Move.

What that recompose actually does, in plain terms:

1. **Walls fill the gap, never leave one.** Every wall on the dragged gridline is classified against it first — a wall that only touches the gridline **translates** with it, a wall that **spans** across to another gridline **stretches**, with its far end staying anchored on that other gridline. Either way the wall keeps meeting the gridline; it can't detach or overshoot.
2. **Only the grabbed bay moves.** The edit is scoped to the walls actually connected to the dragged gridline — a wall elsewhere in the building that happens to sit at the same coordinate, but belongs to an unrelated room, is left alone.
3. **Doors and windows hold their place by default (Anchor), never distort.** A filling keeps its own size and its own world position while its host stretches around it — zero induced move. Ctrl+click an opening before dragging to opt it into **Ride** instead, where it keeps its *proportional* position along the host and moves by its own share of the stretch. Either mode, it never scales and never divorces from its host.
4. **Furniture and fixtures stay put.** They aren't part of the grid at all — a couch sitting in a room doesn't drag when the room's wall stretches.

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

**On an opened building the lines are its own.** If the file states a grid, **Move Grid** shows those lines with the author's own names.
If it states none, the lines are worked out from the columns. Then:

- **Everything that stands on the line comes along**, the structure too: columns, beams, footings, walls and slabs, wherever they are along
  that line. A piece with both ends on it moves whole; a piece with one end on it gets longer or shorter and keeps its section.
- **It moves with your hand:** you see the building change while you drag. Nothing is written until you let go; **Esc** drops it.
- **Another wing stays.** A line acts only along its own length.
- **One Ctrl+Z** puts all of it back. The exported IFC file carries the moved line and the moved pieces, under their own ids and names.

While you hold the line, **blue** pieces move along whole and **orange** ones get longer or shorter; the status line counts them
(`grid AI Δ0.50 — 108 move, 26 stretch`).

![Hospital's line AI pulled half a metre and still held: blue walls move along, orange ones change length](img/modeller/move-grid-held.png)

After you let go, the panel **What this edit did** lists what was checked and what this edit caused: here five real clashes, named, with
their depth. The edit stands until you decide; **Revert** or **Ctrl+Z** takes it back.

![The same pull after the release: the panel What this edit did, and the note with Revert](img/modeller/move-grid-report.png)

A pull that would leave a door or window outside its own wall is refused when you let go, and the status line says which one. Drag less,
or **Ctrl+click** the opening first so that it rides along.

Points 1 and 2 above, and their limit to the bay near your hand, describe the app's own practice grid (A to D, 1 to 3).
**Known limits:** a line at an angle to the page is shown faint and cannot be dragged; pipes, ducts and cables read from a file do not follow;
on a very large model (Hospital, 14,400 elements) the drag is not smooth yet.

![Before — a wall spanning two gridlines](img/modeller/gridstretch-before.png)
![After — dragging the gridline stretched the attached wall by exactly the drag distance](img/modeller/gridstretch-after.png)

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

### Delete
*Soft-deletes from the signed log (reversible).*

1. Select it. Deleting a **wall** also deletes the doors and windows in it and their holes, as ONE step.
2. Tap **Delete** (or press `Del`). When hosted parts went too, a note says what (for example
   `Deleted wall + 2 doors, 1 window`) with an **Undo** button.
3. **Undo** (or `Ctrl+Z`) brings everything back exactly; `Ctrl+Y` after that deletes it again. Nothing is erased
   from the signed log, so the chain stays valid.

![A wall that held a door, deleted — the note says what went with it, with Undo](img/modeller/delete-host.png)

![Delete — the selected feature removed; Undo restores it](img/modeller/delete-gone.png)

### Copy & paste
*Commits one gesture: a `GEOM_INSERT` per copied element plus every edit it carries.*

1. Select one or more elements and press **`Ctrl+C`**. Nothing is written yet.
2. Press **`Ctrl+V`**. A blue ghost of the copy follows the pointer and snaps to the grid like **Insert** does. **`Esc`** cancels.
3. Click where the copy goes. It lands with its centre on the snapped point and is selected, ready to move.

A copy is the element **as it is now**: its later moves, stretches and grid drags come with it, not just the shape it was first inserted with. Copying a wall brings the doors and windows it hosts and the holes they sit in. The pasted door belongs to the pasted wall, so moving the copy drags its door the way the original does. One **`Ctrl+Z`** removes the whole paste. If the copy lands on something, the conformity check reports the overlap in red or orange, as it does after a move.

#### Drawn walls
Copy & paste works on walls you drew too: select them (shift-click or a box), **Ctrl+C**, **Ctrl+V**, click. The
copies keep their **type** (so a later type edit moves them as well), the doors and windows copied into them come
along with their holes, and the pasted door belongs to the pasted wall. One **Ctrl+Z** removes the whole paste.

![An L-shaped chain of walls and its copy pasted 9 m to the side, in one gesture](img/modeller/wall-copy.png)

### Add a bay (repeating-bay buildings)
A farm or industrial shed is lengthened by whole bays. When the building type in force allows it (*Element defaults ▸ `building.type`*, e.g. **Farming Shed**), the **2D Drawings** panel shows a row **Add a bay (Farming Shed)** with the buttons **at <first grid line>** and **at <last grid line>**. One click copies the typical bay **as it is** (frame, side walls, purlins, sheets, and any opening, door or window it holds) one bay on, moves everything beyond it one bay further (hosted doors ride their walls), stretches the full-length members and sheets by one bay, and adds the new grid line. The panel shows the cost of the change (copies as added, stretched members as changed). It is one step in the history, so **`Ctrl+Z`** undoes it. Fans are not copied: their number is sized for the airflow, not repeated per bay. See [2D Drawings → BIM](DXF2BIMGuide.md) for converting the drawings first.

### Room Move
*Commits `GEOM_ROOM_MOVE {spaceGuid,dx,dy,members[]}`.*

Moving furniture around a room one piece at a time divorces the room from its contents the moment anything
gets left behind. Room Move grabs the **whole room** instead — everything it actually contains, plus
anything sitting freestanding inside its footprint, plus any hosted door or window riding a wall that moves
with it — and translates it all by one shared delta, as a single signed operation with one-step undo.

1. Open the **Outliner**'s BOM Tree and expand down to the room you want (Building → Storey → Room).
   An `IfcSpace` has no rendered mesh of its own, so the room's Outliner row — not a click in the 3D view —
   is the grab target.
2. Click the **⛶** icon next to the room's name. It enumerates every real member for that room right then
   (logged to the status line and the console) and arms the drag; a room with nothing honest to move (zero
   members across every leg) refuses the grab instead of dragging an empty box.
3. Drag anywhere on the canvas — it's the **ground-plane delta** that moves the room, not where inside the
   room you happened to click.
4. Release to commit. Everything the grab found moves together, as one signed operation with one-step undo
   (`Esc` cancels an armed grab before you release).

What comes along is never a guess by nearness. An element joins the move only when the model says it belongs:

- it is **contained in the room** in the IFC;
- it is a **wall bounding the room**, if the model states that (most do not yet, so walls usually stay put);
- it is a **free-standing item** (not structure) with no containment, whose footprint centre is inside the room
  (marked as found by footprint, so you can see why it came);
- it is a **door or window in a wall** that is already moving.

Everything moves by the same offset, so the room's contents keep their arrangement. The move is in plan only (moving a
room to another storey is not offered) and an empty room refuses the grab. The clash check runs as for Move.

Checked on SampleHouse's "1 - Living room": 16 members (12 contained, 4 by footprint) move as one step, each landing
exactly on the offset; moving back returns all 16 to where they were (0.000 mm off). On Duplex the same is checked
through the Outliner's ⛶ grab with a real mouse drag.

![Room Move armed on Duplex — the Outliner's ⛶ glyph next to A101 grabbed 4 real members; the status line tracks the live ground-plane delta as the drag continues](img/modeller/room-move.png)

### Item Drag
*Commits `GEOM_MOVE {parent,dx,dy,dz}`.*

A free drag for one fixture, fitting or loose furnishing, dropped onto a real surface. It is its own **Drag Item**
button, separate from [Move](#move): Move drags anything along an axis; Item Drag checks the item's real size and
the surface it lands on.

1. Tap **Drag Item**, then click a fixture or fitting. It refuses, and nothing moves, when:
   - the item's **real product size** cannot be found (no stand-in box is ever used), or
   - it is a **wall** or something that holds a door or window (move those with Grid-Stretch or Room Move).
2. Drag. The preview is **green** where the drop is valid and **red** where not: a wall-mounted item needs a wall face
   under the cursor, a floor item a floor, a ceiling item a ceiling, and a drop into another element is refused, naming it.
3. Release. A valid drop is one ordinary move step; an invalid release puts the item back. `Esc` cancels.

**Today, fixtures already in a model refuse at step 1:** the product a walk placed is not kept in the log, so there is
nothing to look its size up by. A future catalog drop that still knows its product reaches steps 2 and 3. Both paths are
checked on SampleHouse and Duplex (a real 0.5 × 0.45 × 0.2 m sink: refused against a neighbour, committed onto a wall face).

#### Slide a door or window along its wall

With **Drag Item**, grab a door or window of an opened building: it slides only **along its own wall**, and its hole
moves with it — one gesture (the move + the hole's move), one Ctrl+Z. Works on every door and window of Duplex (36 on
18 layered walls; each layer of the wall is cut, not a box around it) and on SampleCastle's walls where the wall's own
opening allows it. A slide that would leave the wall is refused.

![Item Drag armed on Duplex — a real fixture grabbed and dragged to a wall face; the status line reads "valid drop — release to commit" as the live preview tints green](img/modeller/item-drag.png)

---

## Generate — walkers fill the ARC

When you open a bare **ARC** building, the other disciplines *fill themselves in*. You pick a discipline
that is **absent** — Structure, Electrical, Fire-Protection, Plumbing, HVAC — and the modeller **walks**
it: it places that trade's elements at the **measured cadence** of a real coordinated building, chains the
runs it can, gates the clashes, and **honestly refuses** when the building has nothing to hang the trade
on. Nothing is invented — every placement uses a spacing/clearance rule *mined from a real IFC model*.

![Walk ALL on the Duplex, X-ray: 202 service elements glow through 196 near-transparent building elements. The Outliner rows read ACMV 19 placed, ELEC 102, PLB 18, FP 0 placed · 38 provisional](img/modeller/duplex-walk-all-xray.png)

A normal (non-X-ray) view of this same walk is honestly near-empty: a real electrical outlet or light
lives inside a room, not poking through an exterior wall, so from outside the sealed shell it's naturally
occluded — same as it would be in a real building. Tap **X-ray** (or press `X`) to see it:
structure turns to near-transparent glass and the fixtures glow through it in their discipline colour, room by room.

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

### What a walk actually places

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

### Walk them all at once

You don't have to pick the trades one at a time. Under **Not extracted — walk from …** in the Outliner,
the first row is **▶▶ Walk ALL Services**; its sub-label tells you how many service trades the building is
missing (e.g. *4 services not extracted · x-ray reveal*).

1. Open a bare ARC building.
2. Click **▶▶ Walk ALL Services**.

It walks every absent **service** (ACMV, ELEC, PLB, FP) in turn. Structure and roof plates are *not* part of
it: on a large building they are tens of thousands of elements (Terminal's roof alone is 10,584 plates), so
they keep their own rows and you walk them only when you want them. It works through exactly the same production path a single click uses —
same rules, same gating, same honest refusal when a trade has nothing to hang on. The difference is the
presentation: X-ray brackets the whole run so you can watch it land. Each discipline **builds up** after
its walk is committed: its devices come on one by one over a few seconds, so you see *which* trade just
filled in rather than one undifferentiated wave. On a big building the commit can take a few seconds; the
build-up waits for it and then plays in full.

X-ray is restored afterwards even if a discipline refuses part-way. On a very large building the
per-element flash is dropped in favour of one batched hold-and-settle — the geometry committed is
identical either way, only the reveal animation is coarser.

### Find a walked type, and see one device up close

After a walk, the Outliner's **Walked Fixtures** category scrolls into view. Each type row shows its count,
e.g. *FlowTerminal (102)*.

- **Click a type row**: every device of that type is selected (tinted) and the camera frames the whole set.
  `Escape` clears it. A device you have hidden with its eye is left out.
- **Click one device**: the camera frames it at a size you can see, from the side it **faces**: from below
  for a ceiling device, from in front for a wall device. The close-up stays inside the space the device
  faces.

![Walked Fixtures, X-ray: the Electrical type row FlowTerminal (102) clicked on the Duplex; all 102 devices are selected and in frame](img/modeller/walked-fixtures-typeset.png)

### Rules — read and edit what the walker uses

The walker's rules are tables mined from real buildings: room schedules, placement bands, clearances,
routing. Tap **Rules** (the `{ }` button) to see them as JSON, one section per table.

![The Rules editor on the Duplex: duplex_rules.db, 12 tables, 364 rows; the header says the rules are shared by every residential building (SampleHouse, Duplex, SampleCastle)](img/modeller/rules-editor.png)

1. Change a value (for example a device's height in a room schedule).
2. **Save**, then walk that discipline again: the walk uses your value.
3. **Download edits (JSON)** saves your changes (each cell, plus the same change as SQL) to send back.
4. **Reset to shipped** removes your changes.

Your edits are kept in this browser and applied every time the rules load. **The rules belong to a building
type, not to one building**: the header names every building that uses them, and one edited cell changes
all of them. The downloaded file carries `checkedOn: []`. Before an edit is contributed, a fleet check
(`modeller/tests/rules_edit_fleet_check.js`) walks every building that reads that rules file with and without
the edit, lists what moved, and fills `checkedOn`. That includes buildings of the other type: complex
buildings read their room schedules from the residential rules, and residential buildings borrow sprinkler
rules from the Terminal's.

### What a walk gives you now — pipes, one-step undo, and pipes that follow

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

**One Ctrl+Z takes the whole walk back.** A walk appears in the history as one step, e.g. *Walk PLB (45)*:
the fixtures, the pipe runs and their bend fittings together. `Ctrl+Z` removes all of it from the model and
the screen, and `Ctrl+Y` brings it all back.

**Move a fixture and its pipes follow.** Moving a walked fixture, by dragging it or a gridline, re-routes
that trade's pipes from the new positions (a 1 m move re-routes the Duplex network so a
run ends at the fixture's new spot). Undo the move and the pipes route back. The re-routed runs and their bend fittings are written to
the signed history too (measured on the live Duplex: after a 0.5 m move, 14 runs kept, 2 new, 8 superseded; fittings 3 kept, 1 new, 2 superseded; re-route about 0.5 s).
Walked fixtures have no drag handle yet (clicking one only identifies it), so that move is made by the engine — see [First Steps, Part 3](ModellerFirstSteps.md#part-3-fill-the-building-with-services-mep-walk).

### Seed-Trunk — route a service trunk

After walking a discipline, route its **service trunk** from a real entry.

1. In the Outliner, open the **Route trunk** row for the walked discipline.
2. A popup offers the real service **entry** elements (doors / stairs) — confirm the default or choose one.
3. Tap **Route ▶**.

![Route trunk — choose the service entry (a real door / stair) from the popup, then Route ▶](img/modeller/seedtrunk-entry.png)

A corridor-aware trunk is routed from that entry through the walked fixtures — around walls, through real
doors, up risers between storeys.

![The Duplex after Route ▶ — a real ELEC trunk is now rendered (0→3,922 segments, verified by framebuffer diff), threaded through the walked fixtures and recoloured magenta for this shot (its real default is gold, the same family as the ELEC fixture boxes, which read as low-contrast clutter against the wall in a static frame); the important thing this proves is that nothing renders outside the building anymore](img/modeller/seedtrunk-trunk.png)

### The evidence behind the walk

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
building there are none to join, so the walk **generates** plumbing instead — see [What a walk gives you now](#what-a-walk-gives-you-now-pipes-one-step-undo-and-pipes-that-follow)
above.

---

## Upgrade — add rule-based detail (LOD 400)

The **↑ Upgrade** arrow adds detail to the open building by rule: it reads what the model and its drawings
already state, applies a published rule where they say nothing, and adds the parts (rebar, welds, material
layers, steel joints, gussets). It never changes or removes a part that is already there.

### 1. Open the Upgrade panel

Open your building (**📂 Open**), then tap **Fill** at the right edge and its **↑ arrow**.

![The Upgrade arrow, top right of the Modeller toolbar](img/modeller/upgrade-1-arrow.png)

### 2. See what each pack can do on this building

The panel lists the rule packs, one row each. Every row says what it **applies to** on the open building (or
*0 not applicable here*), how many **rule rows** are stated, default or unset (**Rules** opens them), and
what the **last run** added, refused and did not build.

![The Upgrade panel: one row per rule pack, each with what it applies to, its rule rows and its last run](img/modeller/upgrade-2-panel.png)

| Pack | Adds | Needs |
|------|------|-------|
| **Rebar (from schedules)** | bar sets in footings and columns | schedules attached by a 2D conversion ([DXF2BIM](DXF2BIMGuide.md)) |
| **Truss welds** | fillet welds where a steel member meets a gusset plate | members and plates in the model |
| **Layers** | one part per material layer of a wall, floor or ceiling | the IFC's layer sets (an extracted architecture model) |
| **Steel joints** | fin plate, bolts and welds at steel beam ends | steel beams with I-sections and their supports |
| **Bracing gussets** | a gusset plate, bolts and welds at brace ends | diagonal steel braces |
| **Beam rebar (schedule)** | bars and stirrups in concrete beams | the beam schedule: tap **Load schedule…** first (below) |

### 3. Run a pack

Tap **Run** on a row. A long run shows its progress in the row (*Beam rebar: beam 50 of 92*) and the page keeps
working. When it ends, the row and the status line say what was added, and the parts are in the model.
**Ctrl+Z** removes the whole run in one step.

![After Run on Rebar (from schedules): the row says added 256 / refused 0 / not built 35; the status line says Ctrl+Z removes it all](img/modeller/upgrade-3-run.png)

Where a rule cannot be applied, the part is **refused** with its reason (for example *would clash with a
neighbouring element*); nothing is guessed. Steel joints and gussets are **configuration only: capacity is not
checked**, a starting detail for the engineer, not a design.

### 4. Export (IFC): send what this upgrade added

At the bottom of the panel:

1. Pick the schema beside **Export (IFC) as**: **IFC2X3** or **IFC4**.
2. Tap **Export (IFC)** (hover: *Exports out what was added from this upgrade*). It is greyed out until a run
   has added parts.
3. The browser saves the file to your downloads folder, named after the model:
   `<model>_upgrade_IFC2X3.ifc`. The line under the buttons says what went in:

![The bottom of the panel: Export (IFC) as IFC2X3, Load frame…, Change list (.txt), Export (IFC), and the line "Export (IFC, IFC2X3): 256 parts, 10.5 MB"](img/modeller/upgrade-4-export.png)

The file holds **only what this upgrade added**, every part of every pack you ran (no discipline is picked; Undo a
run to leave it out), and nothing of the model itself. Send it with the original model: the receiving team lays
it over their own. For the **whole building** as IFC, use **Export ▸ IFC** on the toolbar instead.

**Change list (.txt)**, beside it, downloads the same runs as a plain list: every added, refused and not-built row.

**If Export (IFC) refuses** with *Storey "…" has no elevation*: the model does not carry its storey heights, and
none is invented. Tap **Load frame…** and pick a small JSON file with them, then tap **Export (IFC)** again:

```json
{ "frame_name": "storey heights from the author's IFC",
  "storey_elevations_m": { "GROUND FLOOR": 0.0, "LEVEL 1": 4.8, "ROOF": 9.05 } }
```

The file may also hold `site` (the original model's site placement) and `shift_m` (the move from this model's
coordinates to the original's), so the export lands exactly on the original.

### Beam schedules — where they come from, and other firms' layouts

**Load schedule…** (in the **Beam rebar (schedule)** row) takes the drawing's **schedule sheet as a `.dxf`** (the
beam table is read from the sheet itself) or a **marks file (`.json`)** made from it. The row then says what it
read, for example *22 marks read from the drawing (format revit-s401-style, one building)*.

How a table is read (which heading is which bar, how `8T25` or `2T10-150` is read) and how a beam finds its row
(its type mark in the element name) is **data, not code**: tap **Formats** in the same row to see and edit it. A
schedule with other headings is refused with the headings it found; one new entry in **Formats** for that layout
is enough to read it. **Download edits** saves your formats to share.

## History — the slider *is* the timeline

- Drag the **history scrubber** back to undo, forward to redo — it scrubs the signed op-log and re-folds the
  geometry deterministically. It is a strict superset of the keyboard shortcuts.
- **`Ctrl+Z`** undo · **`Ctrl+Y`** (or `Ctrl+Shift+Z`) redo · **`Del`** delete selection · **`F`** fit · **`Esc`** cancel mode · **`R`** rotate a pending insert.
- Every retreat is exact because the geometry is a pure fold of the log — there is no separate "undo buffer"
  to drift out of sync.

**The dots.** Above the slider sits a row of dots, one per edit gesture (a square dot = a model edit, a round dot =
a milestone such as *Opened Duplex*). Clicking a dot, or the **‹ ›** arrows beside them, only *shows* that moment —
the camera and highlight go there, the model is not changed. Undo stays **Ctrl+Z** (or the slider).

**History threads — see the history of one kind of thing.** Next to the dots, chips such as **`+ Walls (2)`**,
**`+ Openings (2)`**, **`+ MEP (1)`**, **`+ Inserts (1)`** count the edits of each kind (seven kinds: Grid/Structure,
Walls, Openings, MEP, Inserts, Shapes, Other). An edit that touched several kinds — a wall move that drags its door
along — is counted in each. Double-click a chip (tap on a phone) to open that kind's strip: just those edits, in the
order you made them. Inside it, `+ Wall #112 (1)` opens one element's own thread. Tap a strip and it glows blue with
the badge **Viewing: Walls**; now **‹ ›** step through the wall edits only, skipping the walk, the insert and
everything in between. This is a viewer: it never changes the model. Leave it by tapping the strip again, pressing
**Esc**, or making a new edit. Undoing just one kind of edit is not available yet. Walked through step by step in
[First Steps, Part 5](ModellerFirstSteps.md#part-5-see-the-history-of-one-thing).

---

## Save

*Clash-check + auto-heal, then write a physical-DB snapshot — blocks on residual RED.*

Every edit lives in the signed op-log the moment you commit it, but the op-log isn't a physical-DB
snapshot on its own. **Save** is the gate between the two: it re-verifies the WHOLE building's conformity,
tries to heal what it safely can, and only then writes.

1. Tap **Save**.
2. If the building is clean (or every finding is soft **ORANGE**), it auto-heals what it can, re-verifies,
   and writes a real physical-DB snapshot — the same one **Open** reads back.
3. If a hard **RED** clash survives healing, Save refuses the write outright rather than persisting a
   broken state — go fix the flagged clash (the status line names it, same as any other tool's gate) and
   try again.

**Auto-heal is real, but narrow.** An ORANGE finding it recognises as a safe abuts-realign (two elements
that drifted apart but were clearly meant to still touch) gets one corrective `GEOM_MOVE`, re-verified as
gap-closed before the snapshot writes. If that heal itself nudges a *third*, previously-fine element into
a new soft finding, Save reports that new ORANGE by name rather than chasing it with a second heal pass —
one heal, never an unbounded cascade.

In practice: a real hard clash blocks the write outright (no snapshot is written); a real auto-healable pair
heals, re-verifies clean, and the snapshot lands; a heal that disturbs a third element reports that one new
finding by name without touching it further.

---

## See what your edit costs

*Commits nothing new — it reads the edit you already made. First-timer version: [First Steps, Part 2](ModellerFirstSteps.md#part-2-see-what-your-edit-costs-and-send-it-to-erp).*

When you **stretch** an element (the cube handles of the Move gizmo), its quantity changes — and so do its material
cost and, for some classes, its labour time. The Modeller shows that change on the element itself:

1. **Stretch a wall** with the Move gizmo's cube handle, then press **Esc**.
2. **Hover** the wall: a label shows the class, the quantity **before → after**, the **material** change and the **labour** change.

   ![Hover label on a stretched wall](img/modeller/first-steps-s8-1-hover-label.png)

3. **Click** the wall: the same line stays pinned at the bottom-left.

   ![The same line pinned after a click](img/modeller/first-steps-s8-2-click-line.png)

4. **Ctrl+Z**: the line reads `Δ 0 — edit undone`.
5. Tap **Connect**, open the Viewer with `?connect=1` and hover the same wall: the Viewer shows the **identical** line.

   ![The Viewer's hover label for the same wall](img/modeller/first-steps-s8-viewer-hover.png)

**What the numbers are** (honest labels): the quantity basis is the bounding box, the same one the 5D cost report uses
(length, face area, volume or count, by the class's unit). **Material** = the change in quantity × the price of the
active **rate pack** — your language setting picks it (the tested run used US English: 48 per m² for a wall) — rounded the same way the Project Order line is, so the hover, a fresh order and a Variation Order all show **one number**. It is
*projected*, per element. **Labour** comes from the shipped duration rule: an ordinary wall (priced per m²) takes a
**flat time per element**, so stretching it changes cost but not labour (`+0 s`); a linear class such as a beam or duct
scales with length. A plain **move** changes no quantity, so it reads `+0.00`. The **finish date is not re-solved** — that
would need a whole-programme re-run, and whether a hover may trigger one is an open question.
A grid stretch is priced too, from the commands the stretch stored.

**The change line.** One line above the history bar sums up the model as a whole:
`Walk generated G (F fixtures · R runs and fittings) · flagged K for review · you edited E (k of the generated) ·
material Δ · labour-days (finish date not re-solved) · gate RED/ORANGE`. Click it to open the Project Order panel
on the parts you edited. A Variation Order sent from there carries a **seal**: the Modeller can later check it
was not changed after sending (tamper-evident; not yet a signature that names a person).

## Send it to ERP — Project Order, variant, VO

*Works across the Modeller, the Viewer and the ERP app; first-timer
version: [First Steps, Part 2](ModellerFirstSteps.md#part-2-see-what-your-edit-costs-and-send-it-to-erp).*

Select parts and click **ERP ▸ Project Order** (bottom-left). It reads the ERP's Project Order for those parts:

1. **No Project Order yet** → the panel prices the parts and offers **Generate Project Order** (the same engine as the Viewer's **› ERP** button; a second Generate adds nothing).

   ![Not generated yet](img/modeller/first-steps-s9-1-read-not-generated.png)

2. After generating, the panel shows the order, its planned amount and **Open in ERP ↗** (opens the ERP app on that record).

   ![Generated](img/modeller/first-steps-s9-2-generated.png)

3. **Edit a part that is already in the order** → it is a **variant item of the same Project Order**. Two options:

   ![Variant: A or B](img/modeller/first-steps-s9-3-variant.png)

   - **A · Delete & re-issue** — only while the order is **not committed**. It leaves exactly one order, issued from the selected parts.

     ![After A](img/modeller/first-steps-s9-4-option-a.png)
   - **B · Issue Variation Order** — required once the order is **committed to a vendor** (a completed purchase order on the project, read from the ERP records). A is then disabled with its reason. The VO is the **priced difference of the order line it amends**: original order + VO = a fresh order for the edited parts, to the cent. It is sent as **Drafted**; the Modeller only shows the status the ERP record carries — approval is done on the ERP side.

     ![Committed: A disabled](img/modeller/first-steps-s9-5-committed.png)

     ![After B](img/modeller/first-steps-s9-6-option-b.png)

4. Undo the edit (**Ctrl+Z**) and the panel's price for the parts returns to the original.

The Viewer reads the same store: the same parts folded from the Viewer give the same planned amount and find the existing order.
Any IFC you open works: the order is keyed by the model's own name (the Duplex resident keeps its measured Viewer label).

### After the order: documents, the dashboard, and the walker

The drawings filed against the order (BIM Document), the register the walkers read, and the CAPEX dashboard are described in one place: [BIM → ERP and the CAPEX Dashboard](CapexDashboardGuide.md#from-the-bim-model-to-the-dashboard-the-whole-flow).

---

## Export — .db, IFC, reports, BCF issue, 2D drawings

Tap the **Export** pill. The menu offers:

- **Native .db** — the full-fidelity signed op-log, every edit you made, with the shapes it needs, so it re-opens to
  the same scene on another machine. Re-open it later with **📂 Open ▸ Open local .db / .ifc…**.
- **Viewer database (.db)** — the building (elements, materials, positions) in the form the Viewer opens.
- **IFC (IFC4)** — the building as a standard IFC4 file other BIM tools can read.
- **Load Summary…** — own weight by part and per footing, as a report for the structural engineer (needs a converted 2D set).
- **Regulatory Report…** — the facts of the model for a submission (checks, loads, bill, assumptions) as a page to attach (needs a converted 2D set). A facts form asks for what the model cannot state.
- **Analytical model (STAAD)…** — nodes, members, sections, supports and self-weight as a `.std` file, from a converted drawing set or any `.ifc`: a starting model, not a design.
- **Check against IDS…** — check the model against an IDS file ([below](#check-against-an-ids-file)).
- **BCF issue (.bcfzip)** — your current view and selection, as an issue (see below).
- **2D drawings (DXF)** — plans, elevations, roof and section with markings, so a model goes back to drawings (the reverse of [2D Drawings → BIM](DXF2BIMGuide.md)). Its **SHEET** section puts several views on one ISO sheet at chosen scales, with a title block, as DXF and vector PDF ([Sheets](#sheets-views-at-a-scale-on-one-iso-sheet-as-dxf-and-pdf)). To read the set back into a model and see what comes back, see [Round trip](#round-trip).

### Sheets — views at a scale on one ISO sheet, as DXF and PDF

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

<a id="round-trip"></a>
### Round trip — model → drawings → model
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

### IFC — the whole building you opened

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
  their layers; [Palette](#palette-draw-and-place-with-your-own-models-types) door and window types as `IfcDoorType` /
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

### BCF — share an issue

Pick **Export ▸ BCF issue** to export your current view as a **BCF 2.1** file (`.bcfzip`) — the open
buildingSMART format for exchanging issues between BIM tools. The export carries your live camera
viewpoint and the real `IfcGuid`s of whatever's selected, so the file opens correctly in Navisworks,
Solibri, BIMcollab, Revit (via plugin), or Trimble Connect — never a synthetic ID that only means
something inside this app. See [Clash Detection §8.5](CLASH_DETECTION.md#85-bcf-export-shipped) for exporting a
whole batch of detected clashes as one topic set.

The camera in the file is in the **model's own coordinates** (IFC world, metres, Z up), the frame every other BIM tool reads: the
Modeller's 3D view already works in that frame, measured against IfcOpenShell on the Duplex sample (12 of 12 elements equal to
0.0004 mm). The file is valid BCF 2.1 (checked against buildingSMART's schema). An issue someone sends back can be read in the
**Viewer** (Issues ▸ Import BCF), and the Viewer exports it again unchanged — same issue, title, comments and dates — so their tool
sees its own issue come back, with only the status you changed.

*Written from the code and the witnesses W-E2E-BCF and W-BCF-ROUNDTRIP, 2026-12-14. No screenshot yet.*

### Check against an IDS file

A client or a consultant may send an **IDS** file (buildingSMART *Information Delivery Specification*, IDS 1.0): the information
your model must carry, for example "every door has a fire rating" or "every element has a material". Pick **Export ▸ Check
against IDS…** and choose the `.ids` file. The check runs on the model you opened (the `.ifc` you opened, or the current model as it
would export), in the browser, and a panel lists every specification and, under it, every requirement:

- **pass** — every element the specification applies to meets the requirement;
- **fail** — with the number of failing elements; click the row to select them in the model;
- **not checked** — a requirement this checker does not evaluate yet (for example a value that needs a unit conversion). It is
  never counted as a pass.

The checks are the ones buildingSMART's own tester (`ifctester`, IfcOpenShell) makes: on the Duplex sample against our own IDS, 11
of 11 requirements give the same verdict and the same failing elements; on buildingSMART's *wooden windows* example, 27 of 28, the
28th shown as *not checked*. Checked today: entity, attribute, property, classification, material and part-of (aggregation and
containment). Other part-of relations are listed as *not checked*.

*Written from the code and the witness W-IDS-APP, 2026-12-14. No screenshot yet.*

---

## Revit files (.rvt) — alpha proof of concept, and the legal basis

**Status: alpha, a proof of concept.** Open a Revit file, make quick edits in the Modeller, and write them back into a copy of the `.rvt`. Measured on the public *2024_Core_Interior* sample, read back by Revit 2026.1 (trial), 2026-12-17: window **Marks** written and kept (6 of 6, also after Revit's own re-save); a **deleted** element is gone when Revit opens the file (754 → 753); a **retyped** door shows its new type; **walls** moved, with Revit's location and box following; **columns** moved, Revit reads the new location, but the stored box is not yet regenerated (4 of 4). One machine, one file; not every edit is verified in Revit. Details and the open items: `prompts/RVT_LANE.md`.

**How.** Open the `.rvt` in the Modeller, edit, then **Export ▸ Save back to Revit (trial)…**. Your edits are written into a **copy** of the file you opened, by the local instrument on your machine; nothing is uploaded. With no `.rvt` opened it refuses and says why. Cloud-model and workshared files are refused (work on a standalone local copy: in Revit, *Detach / Save As*).

### Legal basis (United States) — why reading and writing a `.rvt` for interoperability is allowed

*This is the project's reading of the law, written down so the boundary stays visible. It is **not legal advice**; check with a lawyer before relying on it, especially outside the United States.*

| Provision | What it says, in short | How it applies here |
|---|---|---|
| **17 U.S.C. § 102(b)** | Copyright never covers an idea, procedure, process, system or method of operation, however it is described or embodied. | A file format's *layout* (where a coordinate or a Mark sits) is a functional fact about how the program stores data, not protected expression. |
| **17 U.S.C. § 107** (fair use) | Use for purposes such as criticism, comment, research and teaching can be fair, judged on four factors: purpose, nature of the work, amount used, market effect. | Studying files we are licensed to hold, to make our own program work with them, takes no Revit code and does not replace Revit in the market. |
| **17 U.S.C. § 1201(f)** (DMCA, reverse engineering) | A person who has **lawfully obtained** a program may identify and analyse the elements needed to achieve **interoperability** of an *independently created* program with other programs, to the extent that does not infringe, and may develop and use the tools for it (§ 1201(f)(1)–(2)); the information and tools may be shared with others **solely** to enable that interoperability (§ 1201(f)(3)). | Our writer is an independently created program that must read and write Revit's files. Files and Revit copies are lawfully obtained (the user's licence, or a public sample under its own licence). |
| **17 U.S.C. § 117(a)** | The owner of a copy of a program may make a copy or adaptation as an essential step in using it, and in no other manner. | Covers the user's own use of their own licensed copy; it is not a licence to publish Autodesk's code, and we do not. |
| ***Sega v. Accolade***, 977 F.2d 1510 (9th Cir. 1992) · ***Sony v. Connectix***, 203 F.3d 596 (9th Cir. 2000) · ***Atari v. Nintendo***, 975 F.2d 832 (Fed. Cir. 1992) | Copying done only to reach the unprotected, functional elements of a program, so that a new, independent product can work with it, can be fair use. | The closest case law for studying a format so that an independent tool can interoperate. |
| ***Google LLC v. Oracle America***, 593 U.S. 1 (2021) | The Supreme Court held that copying the declaring code of an API, as needed to let programmers use their skills in a new product, was fair use. | Supports reuse of what is needed to interoperate, with new expression of our own. |

**The three boundary lines this project keeps** (owner decision 2026-12-16, `prompts/RVT_LANE.md`):
1. We read the file format with third-party, clean-room open readers (rvt-rs, RvtIO), never Revit's program code.
2. We observe only files saved by a licensed copy of Revit, or public files under a stated licence.
3. We never disassemble an Autodesk binary and never use an Autodesk SDK outside the user's own Revit.

**What this does *not* settle — said plainly:**
- **Contract is a separate question.** A licence agreement (EULA) can forbid reverse engineering even where copyright law would allow it, and some courts enforce such terms (*Bowers v. Baystate Technologies*, 320 F.3d 1317, Fed. Cir. 2003). The owner has decided to proceed under the interoperability right of the licensed user; whether a given licence's wording changes that for **you** is yours to check.
- **Other countries differ** (for example the EU Software Directive 2009/24/EC, Art. 6, has its own interoperability rule). This table is US only.
- **No trademark or endorsement is implied.** "Revit" and "Autodesk" belong to Autodesk; this project is independent and not affiliated.
- **Credits:** RvtIO (MIT, mahach666), rvt-rs (Apache-2.0) and reviter, whose open work this stands on.

*Written 2026-12-17 from `prompts/RVT_LANE.md` (decision 6 and the measured results) and the statutes and cases named above; citations are from the project's own notes and should be confirmed against the primary sources before any formal use.*

---

## Collaborate on the design — Team mode

The Modeller shares **one signed op-log** with the Viewer and the Kernel-ERP, so a team can work on **one model
from two browsers** over the same comm layer the ERP uses. Tap **Share ▸ Team** at the right edge: the Team
panel lets you **Start a team** or **Join** one and pick an avatar; once you are in a team the same icon opens
the **people strip** (who is on what). See the **[Team guide](https://red1oon.github.io/bim-ootb/erp/team_guide.html)**.

The older **Teams overlay** — who-dots on the Outliner rows, git-style design branches, a spatial merge gate,
the tabbed Outliner (Tree / Chat / Dashboard) — is reached from the Team panel (**Show dots on this machine**).
→ **[Teams Overlay guide (with screenshots)](TeamsOverlayGuide.md).**

---

## Toolbar — icon index

The tools stand in **six groups** at the right edge. Click a group and its tools open below it; click another and the first folds. Hover for a name, and open
**? Help** for the live registry (icon · name · shortcut). A button in *italics* below shows only while its tool runs. `Esc` always cancels the current mode.

**File**

| Icon | Does |
|------|------|
| **Home** | Back to the Matrix landing |
| **📂 Open** | Load a resident building, a local `.db`, your own `.ifc` (filtered to ARC, walked + BOM-graphed), or a set of 2D drawings (`.dxf`, see [DXF2BIM](DXF2BIMGuide.md)) |
| **Save** | Clash-check + auto-heal, then write a physical-DB snapshot — blocks on residual RED (see [Save](#save)) |
| **Export** | Export menu — Native `.db`, Viewer `.db`, IFC4, Load Summary, Regulatory Report, Analytical model (STAAD), Check against IDS, BCF 2.1 issue, 2D drawings (DXF) (see [Export](#export-db-ifc-reports-bcf-issue-2d-drawings)) |
| **Language** | Flag button — the Modeller speaks the 13 film languages |
| **Guide** | A short in-app user guide — how to Open, walk, edit & export |
| **Sound** | Toggle authoring sound feedback |

**Build**

| Icon | Does |
|------|------|
| **Sketch** | Start a 2D sketch (a free-form placeholder solid) |
| ***Extrude*** | Push a sketch profile into a solid (`GEOM_EXTRUDE_POLY`) |
| ***Axis*** | Set the constraint intent the solver enforces on the sketch (Rect / Square / Circle) |
| **Wall** | Draw walls by line, polyline, rectangle or arc, with a typed thickness and height or a wall type (`GEOM_WALL`, see [Wall](#wall-draw-walls-by-line-polyline-rectangle-or-arc)) |
| **Slab** | Draw a floor, ceiling or flat roof by outline, rectangle or picked walls (`GEOM_SLAB`); `o=0.5` moves its edge out |
| **Roof** | A pitched roof from any outline, an L, U or T too, with one pitch; click an edge for a gable (`GEOM_ROOF`) |
| **Column** | Stand a column in one of the building's own sections or a typed one (`GEOM_COLUMN`, see [Column and Beam](#column-and-beam-by-section)) |
| **Beam** | Two clicks; near a column it takes the column's centre (`GEOM_BEAM`) |
| **Stair** | One straight flight between two levels: click its foot, then its direction; the steps are counted from the type's highest riser, and the floor above is opened (`GEOM_STAIR`, see [Stair](#stair-a-straight-flight-between-two-levels)) |
| **Palette** | A library of doors, windows, furniture and build-ups, and your own models' types (**Add this model's types**): draw with a wall, floor or roof type, place doors, windows and furniture, or pick a column or beam section, offline too (see [Palette](#palette-draw-and-place-with-your-own-models-types)) |
| **Insert** | Insert a library component — assemble, don't draw (`GEOM_INSERT`) |

**Change**

| Icon | Does |
|------|------|
| **Move Grid** | Drag a gridline — everything that stands on it follows, columns and beams included (`GEOM_GRID_MOVE`); hosted openings hold or ride (see [Grid-Stretch](#grid-stretch)) |
| **Move** | Transform gizmo — move / scale / rotate the selection (`M`) |
| **Drag Item** | Free single-item drag for a fixture/fitting, gated by real product data and a real drop surface (see [Item Drag](#item-drag)) |
| **Cut** | Cut an opening in the selected wall (`GEOM_CUT`) |
| **Copy into wall** | Place a copy of the selected door/window into a wall you click, cutting its opening (see [Copy into wall](#copy-into-wall-a-door-or-window-with-its-own-opening)) |
| **Fillet** | Round a selected solid's picked edges (`GEOM_FILLET`) |
| ***Apply*** | Commit the pending fillet / chamfer |
| **Delete** | Delete the selection (`Del`) |
| **Clear** | Start a new, empty model (the history starts empty; the Palette is kept) |

**View**

| Icon | Does |
|------|------|
| **2D** | Show or hide the 2D Drawings panel, once drawings are open (`D`) |
| **Fit** | Zoom to fit — the selection, or the whole scene (`F`) |
| **Iso** | Cycle the view: Iso ⇄ Top |
| **Grid** | Show / add a construction grid |
| **Schedule** | A table of the model's doors, windows and drawn walls; an edited cell is the same change as typing it on the element |
| **Section** | Cut the view: Plan, Section X, Section Y, Off. A view, nothing is written |
| **X-ray** | Reveal — structure goes glass so routed MEP glows through in its discipline colours (`X`) |

**Fill**

| Icon | Does |
|------|------|
| **Route** | Lay a spine to sweep a profile along (e.g. an MEP run) |
| ***Sweep Run*** | Sweep the profile along the route (`GEOM_SWEEP`) |
| **↑ Upgrade** | Add rule-based detail: rebar, welds, layers, steel joints, gussets, beam bars; change list and **Export (IFC)** of what was added (see [Upgrade](#upgrade-add-rule-based-detail-lod-400)) |
| **Rules** | Read and edit the rules the walker uses for this building type |

**Share**

| Icon | Does |
|------|------|
| **History** | World History — the cross-page timeline shared with the Viewer, iDempiere, and Gravity |
| **Connect** | Connect Scene — share selection / timeline with the Viewer & ERP (opt-in) |
| **Team** | Start or join a team (the Team panel); once you are in one, it opens the people strip (see [Collaborate](#collaborate-on-the-design-team-mode)) |

**Always in sight**

| Icon | Does |
|------|------|
| **? Help** | Toolbar & shortcuts — the live list |
| **The red and blue pill** | Switch layout: the six groups, or the ribbon |
| **Undo / Redo** | Undo (`Ctrl+Z`) · Redo (`Ctrl+Y`) |

---

## Troubleshooting

Each row below is a real behaviour the tool suite exercised (and, where it was a defect, fixed) — not a
hypothetical. If you hit something else, **? Help** lists every tool and shortcut, and the history scrubber is
always a safe retreat.

| Symptom | Why | What to do |
|---|---|---|
| **I cannot find Extrude, Sweep Run or Apply** | They show only while their tool runs. | Start the tool first (e.g. **Build ▸ Sketch**); its own buttons then open in the same group. |
| **Cut / Scale seems to do nothing on a wall from an opened building** | A seeded ARC wall is a *baked* mesh, not a B-rep. Cut promotes it to a B-rep just-in-time — from its box, or on a layered wall from its real layer slabs; an insert that is neither a plain box nor layered is refused up-front (logged) rather than approximated. | Nothing to do for a normal axis-aligned wall — the op commits and renders. If a specific insert is *refused*, it can't be cut exactly, so it is left as it is: nothing is approximated. |
| **A Walk seems to hang on a big building** | A discipline walk places hundreds of fixtures; they commit as **one batched signed group**, so a large walk takes a couple of seconds, not a frozen minute. | Wait for the batch — the status line reports the result when it lands (e.g. `ELEC — 267 placed across 5 storeys · 0 routed`). Scrub the slider back to clear them. |
| **I want to "make an opening" but there's no Opening tool** | Opening is not a separate authoring tool — the real "cut a window/door" is the **Cut** tool (`GEOM_CUT`). | Select the wall, tap **Cut**. `GEOM_OPENING` is only a legacy sample primitive, never a user action. |
| **Fillet won't pick an edge** | Fillet needs a **B-rep solid**; a seeded ARC insert has no worker edges to round. | Author a solid first (Sketch → Extrude), select it, then **Fillet** — its edges become pickable markers. |
| **A wall I drew stands far below the building** | With "no level" chosen, new walls stand on height 0 of the model; some buildings' ground floor sits high above it (Hospital: about 165 m). | Pick the building's level in the **Level** list of the Wall tool first (see [Levels and corners](#levels-and-corners-draw-on-a-level-raise-a-level-join-two-walls)); Ctrl+Z removes the wall. |
| **A palette row is greyed** | The source model has no opening to copy for that type, or no real shape (the reason is on the row, e.g. `entry-no-opening`). | Pick another type of the same kind; nothing is guessed for a greyed one. |
| **"Update ready — tap to refresh" appears at the bottom** | A new version of the Modeller was released and is stored in your browser; the page you are on still runs the one it opened with. | Tap it when it suits you: the page reloads once and your model comes back from its saved history. The **✕** puts it off; nothing reloads by itself. A tab left open for days learns of a release when you come back to it. |
| **An edit didn't land the way I expected** | Every edit is a signed op; nothing is silently applied. | Drag the **history scrubber** back one notch to undo it exactly, then retry. There is no separate undo buffer to drift out of sync. |

---

*Part of [BIM OOTB](USER_GUIDE.md). Copyright (c) 2025–2026 Redhuan D. Oon. MIT Licensed.*
