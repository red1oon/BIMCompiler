<!-- ⚠ DO NOT REMOVE — DRAFT, NOT DEPLOYED. Target: docs/BIMUserGuide.md, a new section placed after "Site missions" (#site-missions).
     This file lives in docs/internal/ (excluded from the public build by mkdocs.yml `exclude_docs`), so it cannot publish by itself.
     Deployment is phase 2 only, through scripts/safe_gh_deploy.sh (never `mkdocs gh-deploy`), after the share -> Request and Reply paragraphs are written from the MERGED code.
     The film's last card links to the anchor below only when the live page answers HTTP 200 and holds that anchor (§FILM_GUIDE). -->

<a id="clash-to-a-person"></a>
#### Send a clash to a person, then Go there and Reply

A clash that the office finds can be given to one person on site. The person opens a link on the phone, the model lands on the
clash, **Go there** says where it is in words, and **Reply** sends back a photo and a line.

**At the office: share the clash to a person.**  *PENDING phase 2: to be written from the merged code (share step, the
address, the Request that opens in that person's name).*

**On the phone: open the link.**

1. Open the link you were sent. The model opens and the camera flies to the clash. The
   button **Go there** is on the screen (top left).

**Go there.**

1. Tap **Go there**. A sheet says where the clash is, in one line made of the floor, the room, the door to enter by, and how
   far and to which side from that door, for example *Level 2 · Bedroom 1 A202 · enter by door Single-Flush — 0864 x 2032mm ·
   1.5 m ahead, 1.5 m to the right*. The same button is on the clash view when you tap a row in the clash list.
2. The words are only what the model holds: the name of the floor, of the room and of the door as the model names them.
   A door the model does not name reads *door 2 of 3*; a room the model does not name reads *a room with no name*; a room with
   no known door reads *no door known for this room*.
3. **How the distance is read.** Stand in the doorway facing into the room. *Ahead* is how far in front of you, *left* or
   *right* how far to the side of that line. Distances are rounded to half a metre; a side smaller than half a metre is not
   said. A point behind the door line reads *m behind the door*.
4. **When the clash is in no room** (no rooms in the model, or it sits in a wall or a void) the sheet says the floor and
   the nearest named element within one storey height, for example *Level 1 · near Fire door, 1.5 m away* or *Level 1 · at
   Slab*; with nothing named nearby it says *no room or named element nearby*; with no named floor it says *this model
   names no level here*.
5. **Show the way** appears under the sentence when the clash is in a room whose door is known. It draws a line on the floor
   from that door to the clash. Closing the sheet takes the line away.
6. Nothing of this loads until you tap **Go there**; a phone that never taps it carries none of it.

**Reply.**  *PENDING phase 2: to be written from the merged code (the Reply button, the photo, the note, the one-line
confirmation, where the answer is saved, how it reaches the office).*

**Back at the office: the answer in the Request.**  *PENDING phase 2: to be written from the merged code (the Request's
thread now holds the second Update with the note).*

*Written from the code (`viewer/go_there.js`, `viewer/measure.js` `_goThereButton`) and the witness W-GO-THERE
(bim-ootb #3545), 2026-11-29. Paragraphs marked PENDING are not written yet. No screenshot.*
