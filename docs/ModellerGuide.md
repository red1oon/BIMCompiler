# DAGeVu Modeller — User Guide

**▶ Watch:** [The Modeller, step by step](course/index.md) — short lessons, each a film of about a minute and a page with pictures · [Modelling in the browser](https://youtu.be/3ZQDB-TriD4) (3:19) · [The Modeller challenge, part I](https://youtu.be/lbVq1Z1SB9E) (2:04) · [Reusing types from your own models](https://youtu.be/jTuhWGAXKz0) (2:07)

*[← Back to the **User Guide**](USER_GUIDE.md) · [Home](index.md)*

DAGeVu is a **BIM editor in the browser**. You draw walls, place doors, move, cut and measure on a real building. Every change is one step in a log, so **every edit is exact and can be undone**.

**Open it:** [red1oon.github.io/bim-ootb/modeller](https://red1oon.github.io/bim-ootb/modeller/) (on a computer, not a phone). The first time, a real house is on the screen with three choices: **Change this house**, **Open my own file**, **Start from an empty page**.
After that it opens where you chose to work; **? Help → Start again: the three choices** brings them back. To use it with no network: [Keep it on this computer](OFFLINE_INSTALL_GUIDE.md).

**On this page:** [The ribbon](#the-ribbon) · [Start](#getting-started-your-first-five-minutes) · [The list of parts](#outliner-find-focus-and-manage-whats-shown) ·
[Draw](#assemble-draw) · [Measure](#measure-the-distance-between-two-points) · [Palette](#palette-draw-and-place-with-your-own-models-types) · [Change sizes and types](#change-what-you-placed-dimensions-and-types) ·
[Move, turn, copy, delete](#transform) · [Fill with services](#generate-walkers-fill-the-arc) · [Cabling](#cabling-follow-the-cables-along-their-trays) · [Upgrade](#upgrade-add-rule-based-detail-lod-400) ·
[History](#history-the-slider-is-the-timeline) · [Save](#save) · [Cost and ERP](#see-what-your-edit-costs) ·
[Export](#export-db-ifc-reports-bcf-issue-2d-drawings) · [Team](#collaborate-on-the-design-team-mode) ·
[**Where every tool stands**](#toolbar-icon-index) · [Troubleshooting](#troubleshooting)

Every tool on this page is tested the way a person uses it, and the pictures are real frames of the app. The measured results stand on their own page: [Modeller: measured results](ModellerMeasured.md).

---

## The ribbon

Click the **red and blue pill**, bottom right. The tools stand in tabs across the top, under the names and in the places a Revit user knows. Click the pill again for the round buttons. Your computer remembers which one you use.

![The Modeller with the ribbon on: the Architecture tab across the top, the Project Browser at the left, our own tools in the box below it, and the red and blue pill at the bottom right](img/modeller/ribbon-workspace.png)

| On the screen | What it is |
|---|---|
| **The small row, top left** | Home, Open, Save, Undo, Redo, the view, Section |
| **The tabs** | **Architecture** draws: Wall, Door, Window, Component, Column, Roof, Ceiling, Floor, Stair, Room. **Modify** changes what you selected. The other tabs are not compared yet and stay grey |
| **A blue or orange picture** | The command works. Blue: it does what you know. Orange: it does part of it; rest the pointer on it and it says which part |
| **A grey command** | The Modeller does not have it. Rest the pointer on it: it says what to use instead |
| **Project Browser** (left) | Your views, levels, schedules, sheets and families |
| **The DAGeVu box** (bottom left) | The Modeller's own tools, which have no place on the ribbon: Move Grid, Upgrade, X-ray, Rules, Export, Team and more. Click a group to open it. While a tool runs, its own buttons stand here |

### With the ribbon on: change what you select

Click a part. The tab **Modify | Walls** (or Doors, Floors, Furniture …) opens by itself, and the part's sizes stand in boxes at the bottom left. Click on nothing, or press **Esc**, and the tab you had comes back.
Most buttons of this tab are pictures without words, in the places you know; rest the pointer on one for its name. The blue cross of four arrows is **Move**, the round arrow **Rotate**, the two sheets **Copy**, the bin **Delete**.

![A wall selected with the ribbon on: the tab Modify | Walls is open across the top, and the wall's Length and Height stand in boxes at the bottom left](img/modeller/ribbon-modify-walls.png)

- **A size:** click a box, type the new size in metres (`4.2`, `4.2 m` or `4200 mm`), press **Enter**. A wall made longer keeps its door in its hole. This works with the ribbon off too.
- **Move:** click **Move**, then a start point, then an end point. For an exact distance: after the start point, point the way, type the distance, **Enter**. **Shift** keeps to one direction.
- **Rotate:** click **Rotate**, type the angle, **Enter**.
- **Copy:** click **Copy to Clipboard**, then **Paste ▸ Paste from Clipboard**, then click where the copy goes.
- **Delete:** click **Delete**, or press the key.
- **Undo:** **Ctrl + Z**, one press for one change.

### With the ribbon on: the Project Browser

| Branch | What is in it | A click |
|---|---|---|
| **Views** | a floor plan for each level that has a height, the 3D and Top views, two sections | shows that view; the open one is marked. Nothing in the model changes |
| **Levels** | the building itself: level, room, discipline, class, part | selects, as in the Outliner |
| **Schedules** | doors, windows and walls | opens the schedule |
| **Sheets** | the drawings you opened with this project, when there are any | opens the 2D Drawings panel |
| **Families** | every type in the building with how many parts it has | selects all parts of that type |

A floor plan is a cut 1 m above its level, seen from the top. You can turn the house and work in it while it is cut open; click **3D** to close it again.

![Level 1 opened from the Project Browser and turned: the house is cut open a metre above the floor, and you look into the rooms](img/modeller/ribbon-floor-plan.png)

## The workspace

Without the ribbon the same tools stand in **six round buttons** at the right edge: **File, Build, Change, View, Fill, Share**. Click one and its tools open below it.

![The Modeller with the round buttons: the Outliner at the left, the building on the grid, the tools down the right edge, the history along the bottom](img/modeller/workspace-open.png)

The rest is the same in both:

- **The list of parts** (left): the [Outliner](#outliner-find-focus-and-manage-whats-shown), or the Project Browser with the ribbon on. Its small arrow folds the whole left side away.
- **The building** (centre): click a part to select it. **Shift-drag** selects many.
- **Properties** (right): the name, type, material and property sets of the part you selected.
- **History** (bottom): drag the slider back to undo, forward to redo. The line below it says what each step did.
- **? Help** lists every tool and key. **Esc** leaves any tool.

In this guide a tool's place is written like this: *Ribbon: **Architecture ▸ Wall** · round buttons: **Build ▸ Wall***.

### Hide the list or the properties
*Ribbon: **DAGeVu box ▸ View ▸ Browser**; **Modify ▸ Properties** · round buttons: **View ▸ Browser**, **View ▸ Properties***

Each panel has its own switch, so you can give the building more room.

- **Browser** hides the list at the left; the same button brings it back. With the ribbon on, the DAGeVu box below the list stays.
- **Properties** hides the panel at the right, and it stays away when you select the next part. Press again and it shows what is selected now.
- The button is lit while its panel is shown. Your computer remembers both choices.

The **×** on the Properties panel closes it only until you select something else.

## The big idea — open a building and edit it

You can draw from an empty page, but you rarely need to. **Open** a real building and change *that*: its walls, doors and floors, and its own columns, beams and footings where the file has them.
The rest follows your changes: pipes and cables, the schedule, the cost and the ERP. They are worked out from the building by the **Walk** tools, never drawn again by hand.

> **From 2D drawings:** open a set of `.dxf` plans, elevations, roof and section and turn them into a model: [2D Drawings → BIM](DXF2BIMGuide.md).

---

## Getting started — your first five minutes

> **Brand new?** Take [the first lesson](course/your-first-change/index.md), or the longer **[First Steps](ModellerFirstSteps.md)** page.

1. **Open** [the Modeller](https://red1oon.github.io/bim-ootb/modeller/) and click **Change this house**.
2. Click the **red and blue pill** for the ribbon, if you want it.
3. **Click a wall.** It lights up, and its name stands at the right.
4. **Move it:** click **Move**, a start point, an end point. Its door goes with it.
5. **Undo it:** **Ctrl + Z**.

That is the whole loop: open, select, change, undo if you like. Everything below is a variation on it.

### Open your own building — straight from an `.ifc`

To open your own building, click **📂 Open** ▸ **Open local .db / .ifc…** and pick your `.ifc`, or a `.db` you exported earlier. A set of 2D drawings (`.dxf`) opens from the same menu.

An IFC opens with its **architecture**, and its own **structure** where the file has it, both yours to edit. Pipes, ducts and cables are not loaded; you add them by [walking](#generate-walkers-fill-the-arc). Your own file may show more parts than the same building picked from the list: your file is simply richer.

---

## Outliner — find, focus, and manage what's shown

- **Every part is listed by its name** as the file states it, then its number: `Basic Wall: Interior - Partition (92mm Stud) #138584`. Rest the pointer on a row for its GlobalId.
- **Click a row** to select the part and fly to it. **The arrow** in front of a row folds or opens it; **⤒** folds everything.
- **Type in the find box**: a name, a number or a GlobalId. The list narrows, and everything that does not match goes dim in the model too.
- **The eye** on a row hides or shows that part, without deleting it.

### Building Parts — Stairway / Lift Shaft / Plant Room

When the building has stairs, a lift or plant (fans, air handlers, chillers, pumps), a **Building Parts** row lists them. Click a group to see all of it, or one row for that part. The Viewer's Find panel has the same groups.

---

## How the building is drawn

### Realistic glass

Windows are see-through, by the transparency the model itself states. A part with no such value is drawn solid.

### What a wall is made of

A wall can be drawn as its real layers (plasterboard, stud, block, air gap), each at its own thickness. **Only the Duplex carries those layers today**; other buildings draw each wall as the one shape their file gives.
A wall whose layers cannot be found is left out and named, never replaced by a plain box. [More, with one wall measured](ModellerMeasured.md#what-a-wall-is-made-of).

---

## Assemble & draw

### Insert — assemble from the catalog
*Ribbon: **DAGeVu box ▸ Build ▸ Insert** · round buttons: **Build ▸ Insert***

1. Click **Insert**, then search or filter the catalog (**All · Structure · Openings · Furniture · Sets**) and pick a part, or a whole **Set**.
2. Point at the grid (**R** turns it, **Elev** sets its height) and click.

A part with no real shape is refused; nothing is drawn as a box. For doors, windows and furniture with their proper place in a wall or on a floor, use the [Palette](#palette-draw-and-place-with-your-own-models-types).

### Wall — draw walls by line, polyline, rectangle or arc
*Ribbon: **Architecture ▸ Wall ▸ Wall: Architectural** · round buttons: **Build ▸ Wall***

1. Click **Wall**. A shape button appears: **Line → Polyline → Rectangle → Arc** (click to change).
2. In the boxes at the bottom, pick the **level**, type the **thickness** (`t`) and the **height** (`h`), or pick a [wall type](#wall-types-edit-the-type-once-every-wall-follows).
3. Click in the model:
   - **Line**: the start, then the end.
   - **Polyline**: point after point; **Enter** ends it, a click on the first point closes it.
   - **Rectangle**: two opposite corners, four walls.
   - **Arc**: the centre, the start, then the end direction.
4. For an exact wall, type a **length** and a **direction** in degrees and press **Enter**.

![A closed rectangle of four walls, drawn in one go](img/modeller/wall-draw.png)

**It takes hold of what is there.** A click within 0.3 m of a wall lands on its corner or its face. So a wall drawn between two others fits exactly, and its corners join.

**Limits:** two walls that cross in an X stay two walls, and [Save](#save) names them as a clash · a door in a curved wall cannot be slid along the curve.

### Slab — floors, ceilings and flat roofs
*Ribbon: **Architecture ▸ Floor** or **Ceiling** · round buttons: **Build ▸ Slab***

1. Click the tool. With the round buttons, choose the kind: **Floor → Ceiling → Flat roof**. On the ribbon a flat roof is the same button, in the DAGeVu box.
2. Type the **thickness**. A ceiling or flat roof also needs the **height of its underside**.
3. Draw the edge: **Outline** (click the corners, the first one closes it), **Rectangle**, or **Pick walls** (click one wall of a closed chain you drew).

![A floor picked from a closed chain of drawn walls](img/modeller/slab-floor.png)

### Roof — a pitched roof from its outline
*Ribbon: **Architecture ▸ Roof ▸ Roof by Footprint** · round buttons: **Build ▸ Roof***

1. Type the **thickness**, the **pitch** (up to 75°), the **overhang** and the **eaves height**.
2. Draw the outline as for a floor. It may be an L, a U or a T: one roof covers it.
3. Every edge starts as a slope. Click an edge to make it a **gable**.
4. Press **Enter**.

![An L-shaped house: the outline round its walls, then one roof over the whole L, with its valley](img/modeller/roof-l-outline.png)

**Limits:** one pitch for the whole roof · no dormers · no gable beside an inward corner.

**Move the edge of a floor, ceiling or roof** you drew: select it and type `o=0.5`. Its outline moves out by half a metre (`o=-0.5`: in), counted from the outline as you drew it.

### Column and Beam — by section
*Ribbon: **Architecture ▸ Column ▸ Structural Column**; the beam: **DAGeVu box ▸ Build** · round buttons: **Build ▸ Column**, **Build ▸ Beam***

Pick a section in the **Palette** (**Add this model's types** lists the building's own), or type one: `0.3x0.5` (width x depth), `0.4` (square), `d0.4` (round).

- **Column:** click where it stands; **R** turns it. It reaches the level above.
- **Beam:** click its two ends. Near a column it takes the column's centre.

![Two columns and a beam in the Garage's own sections: the beam runs from column centre to column centre](img/modeller/column-beam.png)

A section in yellow means that few of the building's pieces agree on that size. **Limits:** a beam ends at the column's centre and is not trimmed · no sloped beams.

### Stair — a straight flight between two levels
*Ribbon: **Architecture ▸ Stair** · round buttons: **Build ▸ Stair***

1. Choose the level it stands on. It rises to the next level above.
2. Pick a stair type or type one: `0.2x0.25` is the highest riser and the tread depth; `0.2x0.25x0.9` adds the width.
3. Click the **foot**, then the **direction** it rises in.

The Modeller counts the steps, and **the floor above opens by itself**. If you widen, move or turn the stair, or raise a level, the count and the opening follow.

![A stair drawn under the Duplex's upper floor: the floor is open over the flight, and the panel lists what was opened, by name](img/modeller/stair-opening.png)

A stair that does not fit is placed all the same, and the panel **What this edit did** says why: a wall it passes through, a floor that could not be cut, nothing to arrive on. It does **not** check headroom, columns, beams, furniture or services in its way.
**Change it later:** select it and type `w=1.1` (width), `riser=0.18`, `tread=0.28`, `waist=0.18` or `z=0.1`.

**Limits:** one straight flight; no landing, turn or rail · a stair is not copied or mirrored · a floor drawn after the stair gets no opening by itself.

### Room — a room and its area from your walls
*Ribbon: **Architecture ▸ Room** · round buttons: **Build ▸ Slab**, kind **Room***

Turn the shape to **Pick walls** and click one wall of a closed chain. The room fills the inside, as high as the lowest wall, and the line at the bottom gives its area.

![A room picked from an L-shaped chain of walls (18.84 m²)](img/modeller/room-pick.png)

### Levels and corners — draw on a level, raise a level, join two walls
*Ribbon: **Architecture ▸ Level** for a new one; **Modify** for the joins · round buttons: the **Level** list of the drawing tools*

**Levels.** The first box of every drawing tool is the level: "no level (z 0)", the levels of your model, the storeys of the opened building, and **+ new level…**.

- **Draw on a level:** pick it; everything you draw then stands on it.
- **Add one:** **+ new level…**, type its name and height, **Enter**.
- **Up to a level:** in the wall tool's top list choose "up to …"; the wall follows that level's height.
- **Raise or rename one:** choose it, type `z=7.2` or `name=Roof 2`, **Enter**. Everything on it moves along, doors and holes too. This works on a storey of an opened building as well.

**Corners.** Walls drawn one by one join by themselves, as an L or a T, and stay joined when you move one. To make a corner afterwards, select drawn walls and use:

| What you want | On the ribbon (Modify) | Key |
|---|---|---|
| Two walls run to one corner | **Trim/Extend to Corner** | `J` |
| The second wall stops at the first one's face | | `Shift+J` |
| Move a wall sideways, doors included | **Offset**, then `o=0.5` | type `o=0.5` |
| The same, as a copy | | type `oc=0.5` |
| Mirror about a line of two clicks | **Mirror - Draw Axis** | `Shift+M` |
| Cut one wall into two | **Split Element**, then click the wall | `Shift+S` |

These work on what you **drew**, not on a wall of an opened file; a refusal says so. A door is never cut in two. **Limits:** floors and roofs are not split or copied.

### Copy into wall — a door or window with its own opening
*Ribbon: **DAGeVu box ▸ Change ▸ Copy into wall** · round buttons: **Change ▸ Copy into wall***

Select a door or window, click the tool, then click a wall. The copy goes in with its hole, and from then on moves with that wall. It is refused where the hole would run past the wall's end or into another opening.

![A door copied into a drawn wall, the opening cut with it](img/modeller/copy-into-wall.png)

### Palette — draw and place with your own models' types
*Ribbon: **Architecture ▸ Door**, **Window**, or **Component ▸ Place a Component** · round buttons: **Build ▸ Palette***

**A library is there at the first click:** 102 types from three sample buildings (21 doors, 8 windows, 32 pieces of furniture, 29 wall, floor, ceiling and roof build-ups, 12 column and beam sections).

![The Library on an empty model: the doors listed, and one of them placed in a wall with its opening cut](img/modeller/palette-library.png)

- **A door or window:** click its row, then click a wall. It goes in with its hole.
- **Furniture:** open **Furniture types**, click a row, then click the floor. **R** turns it a quarter; click again for another one; **Esc** stops.
- **A wall, floor, ceiling or roof type:** click its row, and the matching tool starts with it.
- **(other hand)** after a name is the mirror image. Of two rows with one name, take the one made for your wall's thickness.

![Two sofas and a table placed on a new floor; the second sofa was turned with R](img/modeller/palette-furniture.png)

**Add your own models' types.** Open a model you have, then **Palette ▸ Add this model's types**. They are listed first, under **Your types**, and stay in this browser for every later model, with no network too.

**Find on…** opens a free online library (NBS Source or BIMobject) in a new tab and puts what you look for on your clipboard. A file you download there cannot be added to the Palette yet.

**Limits:** no parts hung on a wall or ceiling · a door or window needs a wall · a greyed row says why it cannot be used.

### Sketch → Extrude — a free-form solid (placeholder)
*Ribbon: **Architecture ▸ Component ▸ Model In-Place** · round buttons: **Build ▸ Sketch***

<a id="type-an-exact-dimension-rect-square"></a>For a shape no tool covers; it leaves the file as a wall. Click three or more points, set the **depth**, click **Extrude**. Set **Axis** to **Rect** or **Square** and boxes for width, height and angle appear: type one and the whole shape follows.

### Circle → Extrude — draw a cylinder

In Sketch, set **Axis** to **Circle**, click the centre, click or type the radius, set the depth, click **Extrude**.

### Route → Sweep-Run — lay a run / duct
*Ribbon: **DAGeVu box ▸ Fill ▸ Route** · round buttons: **Fill ▸ Route***

Click two or more points, set the size, click **Sweep-Run**.

### Cut — open a wall
*Ribbon: **Architecture ▸ Opening ▸ Wall** · round buttons: **Change ▸ Cut***

Cut an opening of the size you want, where you want it.

1. Select a wall, then click the tool. (Selecting the wall opens the Modify tab; go back to **Architecture** for this command.)
2. Four boxes open at the bottom left: **Width**, **Height**, **From the end** and **Above its foot**. Type the sizes in metres. The outline on the wall moves as you type, and it is red when it does not fit.
3. Press **Enter** to cut. **Esc** leaves the wall as it was.

- **From the end** is measured from the end of the wall where the orange line starts.
- **Above its foot** is the height of the lower edge. Type `0` for a passage.
- The boxes start with a place that is free: the middle of the wall, or the nearest place beside its doors and windows.

Straight, angled and curved walls that you drew can all be cut. One **Ctrl + Z** closes the hole again.

**Refused, with the reason:** past the end of the wall · higher than the wall · over another opening, a door or a window · a wall of an opened building that stands at an angle.

For a hole with a door or window in it, use the [Palette](#palette-draw-and-place-with-your-own-models-types). A part that is not a wall gets a hole in its middle, with no boxes.

### Fillet — round a solid's edge
*Ribbon: **DAGeVu box ▸ Change ▸ Fillet** · round buttons: **Change ▸ Fillet***

Select a solid you sketched, click **Fillet**, click its edges, set the radius, click **Apply**. A wall of an opened file has no edges to round.

---

### Section — cut the view
*Ribbon: **the small row, top left**, or **Project Browser ▸ Views** · round buttons: **View ▸ Section***

Click it to go **Plan → Section X → Section Y → Off**. Type a position in metres and press **Enter** to move the cut. It is a view only: nothing is written, and what is cut away cannot be clicked.

### Schedule — a table you can edit
*Ribbon: **Project Browser ▸ Schedules** · round buttons: **View ▸ Schedule***

A table of the doors, windows and drawn walls with their types and sizes. Type a new size in a cell and press **Enter**, or pick another type: the part changes as if you had typed it there. Click a row to select its part.

![The schedule beside the model; the first wall's height edited to 3.4 in its cell](img/modeller/schedule.png)

### Measure — the distance between two points
*Ribbon: **Modify ▸ Measure ▸ Measure Between Two References** · round buttons: **View ▸ Measure***

1. Click **Measure**.
2. Click the first point, then the second. Near a corner or an edge the click lands exactly on it, and a pink mark shows where. On the ground it also takes the grid.
3. Read the length on the line. Its **X**, **Y** and **Z** parts are drawn in red, green and blue, and all four numbers stand at the bottom left, in metres to the millimetre.

You can drag to turn the view between the two clicks, so the second point may be on the other side of the building.
The measure stays until you take the next one or press **Esc**. A second **Esc** puts the tool away. Nothing in the model changes, and the measure is not saved.

**Limits:** it takes two points only; it does not follow a curve, and it leaves no dimension in the drawing.

## Change what you placed — dimensions and types

Every change below is one step and **one Ctrl + Z**, however many parts it moves. Doors and windows stay in their holes.

### Change a dimension after placing

**Select one part.** Its sizes stand in boxes at the bottom left: Length and Height of a wall, Width and Height of a door. Type a new one, press **Enter**. It works on what you drew and on the parts of an opened file.

The field beside them takes the rest: `z=0.1` (its base), `j=left`, `j=centre` or `j=right` (which side of its line a drawn wall stands on).

Refused, with the reason: a wall lower than its door, a wall too thin for its door, moving the base of a wall that holds openings (use **Move**).

### Load-bearing — say which parts carry load
*The tick **Load-bearing**, beside the sizes at the bottom left*

Mark the walls, floors and columns that carry load. The mark goes into the IFC, so the structural engineer finds it there.

- **While you draw:** set the tick while the Wall, Slab or Column tool runs, and what you draw next is marked. On the ribbon, **Wall: Structural**, **Floor: Structural** and **Structural Column** start with the tick on.
- **Afterwards:** select one or more walls, floors or columns and set or clear the tick. It changes all of them, and one **Ctrl + Z** takes it back.

**Properties** says where the answer comes from: *Yes, marked here*, *Yes, as its file says*, or *not stated*. A part nobody marked stays *not stated*; it never becomes a "no" by itself. Your tick wins over what the opened file says.

The tick does not show when something else, such as a door, is selected too. It is a mark only: nothing is calculated from it.

### Wall types — edit the type once, every wall follows
*Ribbon: **Modify ▸ Type Properties** · both: the field marked `type:`*

- **Draw with a type:** in the Wall tool's list, pick one or **+ new type…**: a name, and its layers from outside to inside (`brick:0.1, insulation:0.05`).
- **Edit the type:** select any wall of it and type `layer1=0.12`, `t=0.25`, `h=3.4` or `name=Ext 300` in the type field. Every wall of the type follows; a wall that set its own height keeps it.
- **Change type:** select walls and pick another type from the list beside the field.

![One type edit: every wall of the type is thicker](img/modeller/type-edit.png)

### Door and window sizes — resize a part taken from your model

Type a new **Width** or **Height** in the boxes. The part changes the way a real one would: the frame keeps its size, the part between grows, and the hole in the wall follows.

![The same door twice in one wall: as it came, and 0.3 m wider. The frames are the same](img/modeller/family-flex.png)

**Keep the size as a type:** type `new=Wide door` in the type field. After that, `w=1.3` in the type field changes every door of the type.

Refused, with the reason: smaller than the frame · a part whose middle is curved or sloped · a hole past the wall's end, above its top, or into the next door.

### Turn a door over — swap its hinges or its side
*The buttons **Swap hinges** and **Swap side**, beside the sizes of a selected door*

For a door that opens the wrong way. It works on a door you placed and on a door of an opened building.

1. Select the door.
2. Click **Swap hinges** to hang it on its other side, or **Swap side** to let it open to the other side of the wall.

The door stays in its hole. Click the same button again, or press **Ctrl + Z**, to turn it back.

**Refused, with the reason:** a plain door that looks the same turned over, when its file does not say which way it opens. There is nothing to turn. Most doors of the library are like this for **Swap hinges**. Where the file does say it, the door is turned, and only the 2D plan and the IFC show it.

**Limit:** **Copy into wall** and the Palette take the door as it was before you turned it.

### Railings that grow — more balusters, not wider gaps

Make a railing longer and it gets **more balusters at the same spacing**, not wider gaps. The line at the bottom says how many: `repeated pieces 13 → 17 at the same pitch`. A railing that joins a sloped flight to a level landing in one piece is refused.

### How a part resizes — yellow means a guess you can switch

Select a door, window, railing or piece of furniture: **Properties** shows **How it resizes**, one rule a row, and where each rule comes from. Best first: **sibling** (the same design in your model at another size) · **ifc** (the file states it) · **shape** (no other choice) ·
**convention** (a published rule, with its clause) · **default** (the Modeller's own guess) · **you** (you chose it).

A **yellow** row is a guess, and has a list: choose which part stretches, or how repeated pieces are counted. If the part has a type, the whole type follows.

![A glass door's rules: the part that stretches in yellow, the parts that keep their size, and why](img/modeller/family-yellow.png)

[How the rules are found, and what was measured](ModellerMeasured.md#change-what-you-placed).

## Transform

Every tool here is one step and one **Ctrl + Z**. After a change the Modeller checks what **you** broke: **red** is a real clash or a door outside its wall, **orange** is a neighbour now very close. It never blames an edit for what the building already had. A door always goes with its wall.
How it works inside: [the geometry log and its checks](ModellerKernelFold.md).

### Move
*Ribbon: **Modify ▸ Move**, open as soon as you select · round buttons: **Change ▸ Move** · key `M`*

- **Two clicks:** a start point, then the end point. The part moves by exactly that way.
- **An exact distance:** click the start point, point the way, type `1.25`, **Enter**. **Shift** keeps to one direction.
- **By eye:** pull one of the coloured arrows, or press the arrow keys.

**Esc** leaves the tool. A wall takes its doors and windows along.

![The Move handles on a selected element](img/modeller/gizmo.png)

### Snap-to-geometry

When you pull the handle in the middle, the part takes hold of corners, edges and faces of its neighbours; a small mark shows where. **G** turns that off and on. Moving by two clicks does not snap: it goes where you clicked.

### Multi-select

**Shift-drag** a box round several parts, or **Shift-click** them one by one. Move, Rotate and Delete then act on all of them.

### Scale
*Ribbon: **Modify ▸ Scale** · round buttons: **Change ▸ Move**, then the cubes · key `S`*

Pull a small **cube** to stretch one part along its own direction; the other end stays. For an exact size use the [size boxes](#change-a-dimension-after-placing) instead. What you drew is not stretched: it changes by its sizes.

### Rotate
*Ribbon: **Modify ▸ Rotate** · round buttons: **Change ▸ Move**, then the ring · key `T`*

Type the angle and press **Enter**, or pull the yellow ring (steps of 15°, **Shift** for any angle). The part turns about its own middle.

### Keyboard-arm a handle (`T` / `S`)

With a part selected, **T** takes you straight to the ring and **S** to the cubes. The same key again, or **Esc**, lets go.

### Grid-Stretch
*Ribbon: **DAGeVu box ▸ Change ▸ Move Grid** · round buttons: **Change ▸ Move Grid***

Pull a grid line, and the building goes with it.

1. Click **Move Grid**. An opened building shows the grid lines of its own file, with the author's names; where the file has none, they are worked out from the columns.
2. Press on a line and pull. **Blue** parts move whole, **orange** ones get longer or shorter. Nothing is written until you let go; **Esc** drops it.
3. Let go. The panel **What this edit did** lists what the pull broke, by name. **Ctrl + Z** or **Revert** puts all of it back.

![Hospital's line AI pulled half a metre and still held: blue walls move along, orange ones change length](img/modeller/move-grid-held.png)

<a id="on-a-real-building-not-a-diagram"></a>

- **Everything on the line comes along**: walls, slabs, columns, beams, footings. Furniture in a bay moves whole with its bay.
- **Another wing stays.** A line acts only along its own length.
- **Doors and windows keep their place and size**, and their holes with them. **Ctrl-click** one before you pull, and it keeps its share of the wall's length instead.
- A pull that would put a door outside its own wall is refused, and the line at the bottom names the door.

![The same pull after the release: the panel What this edit did, and the note with Revert](img/modeller/move-grid-report.png)

**Limits:** a grid line at an angle is shown faint and cannot be pulled · pipes, ducts and cables read from a file do not follow · on a very large building the pull is not smooth yet. [Measured on real buildings](ModellerMeasured.md#grid-stretch).

#### Grid span colours

On a building framed with columns, the bays show while you pull: **green** is fine, **orange** needs a deeper beam than the building has, **red** is over the limit for the material. Letting go on red offers **Add one more** (a new column line in the middle of the bay) or **Cancel**.
The limits are preliminary; the structural engineer confirms. [The rules used](ModellerMeasured.md#grid-stretch).

### Delete
*Ribbon: **Modify ▸ Delete** · round buttons: **Change ▸ Delete** · key `Del`*

Deleting a **wall** also deletes the doors and windows in it. A note says what went, with an **Undo** button.

![A wall that held a door, deleted: the note says what went with it, with Undo](img/modeller/delete-host.png)

### Copy & paste
*Ribbon: **Modify ▸ Copy to Clipboard**, then **Paste ▸ Paste from Clipboard** · keys `Ctrl+C`, `Ctrl+V`*

Copy, paste, then click where the copy goes. <a id="drawn-walls"></a>A wall brings its doors, windows and holes. A copy keeps its type, so a later change of the type reaches it too. Floors, roofs and stairs you drew are not copied.

### Add a bay (repeating-bay buildings)

For a shed or farm building made from 2D drawings (*Element defaults ▸ `building.type`*, for example **Farming Shed**): the **2D Drawings** panel offers **Add a bay** at the first or the last grid line. One click copies the typical bay, moves what stands beyond it, lengthens what runs through, and shows what it costs. Fans are not copied: their number follows the airflow.

### Room Move

Move a whole room with what is in it.

1. In the list of parts, open the building down to the room, and click the **⛶** beside its name.
2. Drag anywhere in the model, and let go. **Esc** before that drops it.

What comes along is what the file says is in the room, loose items that stand inside it, and doors in a wall that moves. The room's walls come along only where the file names them as its walls. An empty room is refused.

### Item Drag
*Ribbon: **DAGeVu box ▸ Change ▸ Drag Item** · round buttons: **Change ▸ Drag Item***

<a id="slide-a-door-or-window-along-its-wall"></a>**Slide a door or window along its wall:** click the tool, take the door, pull. It stays in its wall, its hole goes with it, and it cannot leave the wall's end.

It can also set a fixture on a real surface: **green** where it may stand, **red** where not. Today that works only for a part whose product the model still knows; the fixtures a walk placed are refused.

---

## Generate — walkers fill the ARC

A building opened as architecture only has no pipes, cables or sprinklers. The **walkers** add them, by rules measured on real buildings. Where a rule or a real shape is missing they refuse, and say so.

![Walk ALL on the Duplex with X-ray on: the services show through the building](img/modeller/duplex-walk-all-xray.png)

### What a walk actually places

The list of parts shows, for each trade, how many devices were **placed** and how many are **provisional**. Provisional means the position follows a spacing borrowed from another building, or the file has no rooms to go by: drawn and marked, never counted as placed. On the Duplex a full walk places 139 devices and marks 38 as provisional.

Houses use rules measured on the Duplex; large buildings use rules measured on an airport terminal. [The counts for each building](ModellerMeasured.md#what-a-walk-actually-places).

### Walk them all at once

1. Open a building without services.
2. In the list, under **Not extracted — walk from …**, click **▶▶ Walk ALL Services**.

It adds the missing services one after the other. Structure and roof plates keep their own rows. The devices stand inside the rooms, so turn on **X-ray** (`X`) to see them.

### Find a walked type, and see one device up close

After a walk, the list has **Walked Fixtures**, one row for each type. Click a row to see all of them, or click one device to see it close.

### Cabling — follow the cables along their trays

A data centre is full of cables in trays, and its model often does not say which pieces of tray join. The cabling walker finds the joints, follows each cable of your list from panel to panel, and gives its length beside the engineer's. It asks; you answer.

**What the file must hold:** the trays with their ends, the panels, and the cable list. Such a file is a `.db` prepared for this outside the Modeller. An `.ifc` you open yourself does not bring all of it yet, and then the row below is not there.

1. **Open** the building. In the list, under **In the model — walk it**, click **Cabling**. A panel opens at the right.
2. **The joints.** *Shall I walk the joints?* Click **Yes, walk**. Each joint it finds lights up, in a colour for how the two pieces meet, and you see the network of trays grow. **Show the end** skips the play.
3. **One cable on trial.** The panel offers one cable and names its two ends. Click **Yes** to follow it, or **Another**. Its way lights up, and two lengths stand side by side: **along the trays** and **the engineer**.
4. *Is this right?* Click **Yes**. Or click **No**, change a setting, and click **Walk it again**.
5. **All the others.** *Walk all the others with the same settings?* Click **Yes, all …**. Orange ways use only joints the model states. Yellow ways use a joint that the walker found or you confirmed.
6. **Its questions.** It may ask one or both of these:
    - *The engineer's lengths are usually … longer than the way along the trays. Shall I add … at each panel?* This is the cable left over at each end.
    - *… cables go a long way round. A tray stops here, … from the next. Do the cables cross here?* It shows you the place. On **Yes** all cables are walked again with that crossing. On **No** it does not ask about that place again.
7. **Keep it.** *Keep these routes in the model?* Click **Yes, keep**. All routes together are one step, and one **Ctrl + Z** takes them back. Before this click nothing in the model has changed.
8. **Save for the Viewer.** This downloads a copy of the building, with `_cabled` at the end of its name. Open it in the Viewer and choose **Cable** in the Find panel. The file you opened stays as it was.

**The settings** stand at the foot of the panel:

| Setting | Starts at | You can type |
|---|---|---|
| **Gap a joint may close** | 1 m | 0 to 3 m |
| **From a panel to its tray, at most** | 3 m | 0.5 to 10 m |
| **Cable left at each panel** | 0 m | 0 to 50 m |
| **Slack for cutting** | 5 % | 0 to 50 %. It is shown apart, never added to the length |

**A cable it cannot follow** is counted under **Not followed**, with the reason: a panel at one of its ends is not in the model, no tray is near that panel, or the trays between the two are not joined. It never guesses a length.

**Limits:** it follows the trays that are there and lays no new ones · it does not check how full a tray is · once the routes are kept the settings are locked; click **Walk again** to start over.

### Rules — read and edit what the walker uses
*Ribbon: **DAGeVu box ▸ Fill ▸ Rules** · round buttons: **Fill ▸ Rules***

Change a value, **Save**, and walk again. **Download edits** saves your changes to send to us; **Reset to shipped** removes them. A rule belongs to a kind of building, not to one: the heading names every building that uses it.

<a id="what-a-walk-gives-you-now-pipes-one-step-undo-and-pipes-that-follow"></a>

### What a walk gives you now — devices, one-step undo, runs where there is a main

- **Runs are drawn only from a main** that the file holds or a drawing gives. A building opened bare has neither, so
  its walk places the devices and says `no runs drawn`. Cables can be routed without one.
- **One Ctrl + Z** takes the whole walk back.
- Where a walk did draw runs, **move a grid line** and they find their way again to the devices.

### Seed-Trunk — route a service trunk

After a walk, open the trade's **Route trunk** row, choose where the service enters (a door or a stair), and click **Route ▶**. The main run goes along the corridors, through real doors and up between the storeys.

### The evidence behind the walk

<a id="why-the-right-standard-matters-clash-collapse"></a><a id="does-the-residential-standard-reproduce-a-real-houses-mep"></a><a id="does-it-generalize-to-a-building-it-never-saw"></a>How close the walkers come to pipes and cables designed by people, and where they do not, stands with the [measured results](ModellerMeasured.md#the-evidence-behind-the-walk).

---

## Upgrade — add rule-based detail (LOD 400)

The **↑ Upgrade** arrow adds detail to the open building by rule: it reads what the model and its drawings
already state, applies a published rule where they say nothing, and adds the parts (rebar, welds, material
layers, steel joints, gussets). It never changes or removes a part that is already there.

### 1. Open the Upgrade panel

Open your building, then click **Upgrade**.
*Ribbon: **DAGeVu box ▸ Fill ▸ Upgrade** · round buttons: **Fill ▸ ↑ arrow***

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

To send away only what your upgrade added, use the foot of the Upgrade panel:

1. Pick the schema beside **Export (IFC) as**: **IFC2X3** or **IFC4**.
2. Tap **Export (IFC)** (hover: *Exports out what was added from this upgrade*). It is greyed out until a run
   has added parts.
3. The browser saves the file to your downloads folder, named after the model:
   `<model>_upgrade_IFC2X3.ifc`. The line under the buttons says what went in:

![The bottom of the panel: Export (IFC) as IFC2X3, Load frame…, Change list (.txt), Export (IFC), and the line "Export (IFC, IFC2X3): 256 parts, 10.5 MB"](img/modeller/upgrade-4-export.png)

The file holds **only what this upgrade added**, every part of every pack you ran (no discipline is picked; Undo a
run to leave it out), and nothing of the model itself. Send it with the original model: the receiving team lays
it over their own. For the **whole building** as IFC, use **Export ▸ IFC** instead.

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

---

## History — the slider *is* the timeline

- **Ctrl + Z** undoes, **Ctrl + Y** redoes. On the ribbon both stand in the small row, top left.
- **Drag the slider** at the bottom to go back and forward through every step.
- **The dots** above it, one for each edit, only *show* that moment; they change nothing.
- **Chips** such as **+ Walls (2)** count the edits of one kind. Double-click one to step through those alone with **‹ ›**; **Esc** leaves it. Undoing only one kind is not available yet. Step by step: [First Steps, Part 5](ModellerFirstSteps.md#part-5-see-the-history-of-one-thing).

---

## Save
*Ribbon: **the small row, top left** · round buttons: **File ▸ Save***

Save checks the whole building first. Small gaps it can close safely, it closes. If a real clash is left, it does not save and names the clash: mend it, then save again.

---

## See what your edit costs

When you change a part's size, its cost changes. Rest the pointer on the part: a label shows its quantity **before → after**, the change in **material** and the change in **labour**. Click the part and the line stays at the bottom left.

![The label on a stretched wall](img/modeller/first-steps-s8-1-hover-label.png)

- **Material** is the change in quantity times the price in the rate pack of your language; the amount is in that pack's currency.
- **Labour** is the time of one crew. An ordinary wall takes a fixed time, so a longer one changes the material and not the labour.
- A plain **move** costs nothing. The finish date is not worked out again.

**The change line** above the history adds up the whole model. Click it to open the Project Order for the parts you edited.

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
*Ribbon: **DAGeVu box ▸ File ▸ Export** · round buttons: **File ▸ Export***

| In the menu | What you get |
|---|---|
| **Native .db** | Everything, with every edit you made. Open it again on any computer with **📂 Open** |
| **Viewer database (.db)** | The building for the Viewer |
| **IFC (IFC4)** | The building for any other BIM tool ([below](#ifc-the-whole-building-you-opened)) |
| **2D drawings (DXF)** | Plans, elevations, roof and section; several views on one printed sheet ([below](#sheets-views-at-a-scale-on-one-iso-sheet-as-dxf-and-pdf)) |
| **BCF issue (.bcfzip)** | Your view and selection as an issue ([below](#bcf-share-an-issue)) |
| **Check against IDS…** | Does the model carry what a client asks for? ([below](#check-against-an-ids-file)) |
| **Load Summary…** | Own weight by part and by footing, for the structural engineer (needs a converted 2D set) |
| **Regulatory Report…** | The facts of the model as a page to attach to a submission (needs a converted 2D set) |
| **Analytical model (STAAD)…** | A `.std` file to start from, not a design |

### Sheets — views at a scale on one ISO sheet, as DXF and PDF

In **Export ▸ 2D drawings**, below its report, the **SHEET** section puts several views on one printed sheet.

1. Tick the views and give each its **scale** (1:10 to 1:500).
2. Pick the **paper** (A4 to A0), or leave **Auto** for the smallest that holds them, and the **line group**.
3. **Compose sheet.** Views are placed for you (yellow rows: a first fit). Type an x / y to move one, then **Apply rows + title block**. A view never lands on another.
4. **Download sheet PDF** (true size, real lines and text) or **Download sheet DXF**.

![The SHEET section after Compose: views with their scales, the paper, and one row for each view](img/modeller/sheet-panel.png)

- **The title block** fills itself from the model. What the model does not say stays yellow with a `?` until you type it, or until you load the project's **Register** from the ERP.
- **After an edit**, export again: your sheet comes back as you composed it. **Redraw from the current model** draws what you changed.
- **A foundation plan** is made for a building with footings; its cutting height is yellow, and you can type your own.

[The standards it follows, and the details](ModellerMeasured.md#sheets).

<a id="round-trip"></a>
### Round trip — model → drawings → model

Drawings made here can be read back into a model.

1. **Export ▸ 2D drawings (DXF)**.
2. **📂 Open ▸ Open 2D drawings (.dxf)…** and select all sheets of the set.
3. **Convert** ([the 2D guide, step 5](DXF2BIMGuide.md#5-convert)).

On the Duplex every wall, door, window, floor and stair that was drawn comes back in its place. On the Clinic about 98% of the walls and doors do. Not drawn, so not back: furniture, beams, ceilings, railings, rooms, and floor finishes under 50 mm. A sheet as **PDF** is not read back. [Every number, and each difference with its reason](ModellerMeasured.md#round-trip).

### IFC — the whole building you opened

**Export ▸ IFC** writes every part of the building you opened, and everything you drew, placed or cut. Each part keeps its class; holes travel with their walls; levels, rooms and types go along. A part you did not change keeps its source shape. A part whose shape cannot be found is left out and counted, never replaced by a box.

- **Doors:** where the opened file says which way a door opens, the IFC says it too, also after you [turned the door over](#turn-a-door-over-swap-its-hinges-or-its-side). The 2D drawings show the same swing. A door of the library, or of a file that does not say it, leaves without it, and its plan shows a default swing.
- **Load-bearing:** your [mark](#load-bearing-say-which-parts-carry-load) goes along, and so does what the opened file says about it.

**Not in the file yet**, for the parts of the building you opened: their other property sets, the names of their materials, and the rooms their file declared. [Details and counts](ModellerMeasured.md#ifc).

### BCF — share an issue

**Export ▸ BCF issue** saves your view and what you selected as a BCF 2.1 file, which other BIM tools open. An issue someone sends back is read in the **Viewer** (Issues ▸ Import BCF). For many clashes at once, see [Clash Detection](CLASH_DETECTION.md#85-bcf-export-shipped).

### Check against an IDS file

A client may send an **IDS** file: what the model must carry, for example "every door has a fire rating". Pick **Export ▸ Check against IDS…** and choose it. Each requirement reads **pass**, **fail** (click it to select the parts) or **not checked**. *Not checked* is never counted as a pass.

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
| **17 U.S.C. § 1201(f)** (DMCA) | An **exception to the ban on getting around access controls**: a person who has lawfully obtained the right to use a program may circumvent a control on a portion of it, **solely** to identify and analyse the elements needed for an *independently created* program to interoperate (§ 1201(f)(1)–(3)). | It matters only where an access control is circumvented. It is not a general right to reverse engineer, and it does not override a licence agreement. |
| **17 U.S.C. § 117(a)** | The **owner** of a copy of a program may copy or adapt it as an essential step in using it. | **Not relied on here.** In *Vernor v. Autodesk*, 621 F.3d 1102 (9th Cir. 2010), Autodesk's customers were held to be **licensees, not owners**, so this right may not reach a Revit user. |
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

*Written 2026-12-17 from `prompts/RVT_LANE.md` (decision 6 and the measured results) and the statutes and cases named above (the § 117 and § 1201(f) rows corrected 2026-12-31); citations are from the project's own notes and should be confirmed against the primary sources before any formal use.*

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

Where every tool stands. **DAGeVu box** is our own box at the bottom left when the ribbon is on. A tool in *italics* shows only while its tool runs.

| Tool | With the ribbon | Round buttons | What it does | Key |
|---|---|---|---|---|
| **Home · Open · Save** | small row, top left | File | The landing page · a building of the list, an `.ifc`, a `.db` or 2D drawings · check and [save](#save) | |
| **Undo · Redo** | small row, top left | | One step back, one forward | `Ctrl+Z` `Ctrl+Y` |
| **Iso** | small row, top left; Project Browser ▸ Views | View | From the corner, or from the top | |
| **Section** | small row, top left; Project Browser ▸ Views | View | [Cut the view](#section-cut-the-view) | |
| **Measure** | Modify ▸ Measure | View | [The distance between two points](#measure-the-distance-between-two-points) | |
| **Browser · Properties** | DAGeVu box ▸ View; Modify ▸ Properties | View | [Hide or show a panel](#hide-the-list-or-the-properties) | |
| **Wall** | Architecture ▸ Wall | Build | [Draw walls](#wall-draw-walls-by-line-polyline-rectangle-or-arc) | |
| **Door · Window · furniture** | Architecture ▸ Door, Window, Component | Build ▸ Palette | [Pick one, click where it goes](#palette-draw-and-place-with-your-own-models-types) | `R` turns |
| **Column** | Architecture ▸ Column | Build | [Stand a column](#column-and-beam-by-section) | `R` turns |
| **Beam** | DAGeVu box ▸ Build | Build | [Two clicks](#column-and-beam-by-section) | |
| **Roof** | Architecture ▸ Roof | Build | [A pitched roof](#roof-a-pitched-roof-from-its-outline) | |
| **Floor · Ceiling · Room** | Architecture ▸ Floor, Ceiling, Room | Build ▸ Slab | [By outline or by picked walls](#slab-floors-ceilings-and-flat-roofs) | |
| **Stair** | Architecture ▸ Stair | Build | [One straight flight](#stair-a-straight-flight-between-two-levels) | |
| **Level** | Architecture ▸ Level | in the drawing tools | [Add, raise, rename](#levels-and-corners-draw-on-a-level-raise-a-level-join-two-walls) | |
| **Grid** | Architecture ▸ Grid | View | Show the grid lines | |
| **Cut** | Architecture ▸ Opening ▸ Wall | Change | [An opening of a typed size in the selected wall](#cut-open-a-wall) | |
| **Sketch** | Architecture ▸ Component ▸ Model In-Place | Build | [A free shape](#sketch-extrude-a-free-form-solid-placeholder); then *Extrude*, *Axis* | |
| **Move · Rotate · Scale** | Modify | Change ▸ Move | [Move](#move), [turn](#rotate), [stretch](#scale) | `M` `T` `S` |
| **Sizes** | in boxes, on selection | in boxes, on selection | [Type a size](#change-a-dimension-after-placing) | |
| **Load-bearing** | a tick beside the sizes | a tick beside the sizes | [Mark what carries load](#load-bearing-say-which-parts-carry-load) | |
| **Swap hinges · Swap side** | beside the sizes of a door | beside the sizes of a door | [Turn a door over](#turn-a-door-over-swap-its-hinges-or-its-side) | |
| **Copy · Paste** | Modify | | [Copy, click where it goes](#copy-paste) | `Ctrl+C` `Ctrl+V` |
| **Offset · Mirror · Trim · Split** | Modify | | [Drawn walls](#levels-and-corners-draw-on-a-level-raise-a-level-join-two-walls) | `o=` `Shift+M` `J` `Shift+S` |
| **Delete** | Modify | Change | [Delete](#delete) | `Del` |
| **Move Grid** | DAGeVu box ▸ Change | Change | [Pull a grid line](#grid-stretch) | |
| **Drag Item** | DAGeVu box ▸ Change | Change | [Slide a door along its wall](#item-drag) | |
| **Copy into wall** | DAGeVu box ▸ Change | Change | [A door or window with its hole](#copy-into-wall-a-door-or-window-with-its-own-opening) | |
| **Fillet** | DAGeVu box ▸ Change | Change | [Round an edge](#fillet-round-a-solids-edge); then *Apply* | |
| **Clear** | DAGeVu box | Change | A new, empty model; the Palette is kept | |
| **Insert** | DAGeVu box ▸ Build | Build | [The catalog](#insert-assemble-from-the-catalog) | `R` turns |
| **Schedule** | Project Browser ▸ Schedules | View | [Doors, windows, walls in a table](#schedule-a-table-you-can-edit) | |
| **Fit · X-ray** | DAGeVu box ▸ View | View | The whole building in sight · see through it | `F` `X` |
| **2D** | DAGeVu box ▸ View | View | The 2D Drawings panel, once drawings are open | `D` |
| **Route** | DAGeVu box ▸ Fill | Fill | [A run along a line](#route-sweep-run-lay-a-run-duct); then *Sweep Run* | |
| **Upgrade** | DAGeVu box ▸ Fill | Fill | [Rebar, welds, layers, joints](#upgrade-add-rule-based-detail-lod-400) | |
| **Cabling** | in the list of parts | in the list of parts | [Follow the cables along their trays](#cabling-follow-the-cables-along-their-trays) | |
| **Rules** | DAGeVu box ▸ Fill | Fill | [The walkers' rules](#rules-read-and-edit-what-the-walker-uses) | |
| **Export · Language · Guide · Sound** | DAGeVu box ▸ File | File | [Export](#export-db-ifc-reports-bcf-issue-2d-drawings) · 13 languages · a short guide · sounds | |
| **History · Connect · Team** | DAGeVu box ▸ Share | Share | The shared timeline · the same selection in the Viewer · [work together](#collaborate-on-the-design-team-mode) | |
| **? Help** | DAGeVu box ▸ Help | below the groups | Every tool and key | |
| **The red and blue pill** | bottom right | bottom right | Ribbon or round buttons | |

**Esc** leaves any tool, and clears the selection. A click on nothing clears it too.

---

## Troubleshooting

| What you see | What to do |
|---|---|
| **The tab changed by itself** | You selected a part, so the ribbon opened **Modify**. Click on nothing, or click the tab you want |
| **A command is grey** | The Modeller does not have it; rest the pointer on it for what to use instead |
| **I cannot find a tool with the ribbon on** | Look in the **DAGeVu box**, bottom left, or in the [table above](#toolbar-icon-index) |
| **I cannot find Extrude, Sweep Run, Apply or the shape button** | They show only while their tool runs: in its group, or first in the DAGeVu box |
| **A size box says no** | The line at the bottom gives the reason, for example a wall lower than its door. Nothing was changed |
| **Cut is refused** | The opening does not fit there, or that part can be cut only approximately. The line at the bottom says which, and nothing was changed |
| **The list or the properties are gone** | Their [switch](#hide-the-list-or-the-properties) is off. Press **Browser** or **Properties** |
| **Fillet finds no edge** | It works on a solid you sketched, not on a wall of an opened file |
| **A wall I drew stands far below the building** | Choose the building's level in the **Level** box first. **Ctrl + Z** removes the wall |
| **A Palette row is grey** | The reason is on the row. Take another type of the same kind |
| **A walk seems to hang** | On a big building it takes a few seconds; the line at the bottom says when it is done |
| **"Update ready — tap to refresh"** | A new version is there. Tap it when it suits you: your model comes back. The **✕** puts it off |
| **An edit went wrong** | **Ctrl + Z** |

---

*Part of [BIM OOTB](USER_GUIDE.md). Copyright (c) 2025–2026 Redhuan D. Oon. MIT Licensed.*
