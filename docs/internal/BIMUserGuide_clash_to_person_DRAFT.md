<!-- DRAFT, NOT DEPLOYED, SUPERSEDED in part: written before the owner changed the mechanism (no "To a person" step; the Request is made on the device that opens the link). Lives in docs/internal/ (excluded from the public build). Reuse only the Go there and Reply paragraphs after they are re-checked against the code. -->

<a id="clash-to-a-person"></a>
#### Send a clash to a person, then Go there and Reply

The office finds a clash and gives it to one person on site. The person opens a link on the phone, the model lands on the
clash, **Go there** says where it is in words, and **Reply** sends back a photo and a line. Each clash has one *Request* in the
ERP, in that person's name, and the answer is an *Update* on it. You need to be signed in to the built-in ERP on each device
(the office computer and the phone), because the Request and its Updates are written there.

**At the office: give the clash to a person** (computer only; the button is not offered on a phone).

1. Open the clash list (**Inspect**, **Clash**), choose a pair, and **press and hold** a row. The snag preview opens with the
   clash's picture and the button **To a person**.
2. Tap **To a person**. The sheet *Share this clash to a person* has ONE field: *Their email or WhatsApp number*. Type an
   email address, or a phone number with its country code (**+** and the digits). The ERP's known users are offered as you type.
   Anything else is refused with one line that says what to type.
3. Tap **Share and open the thread**. In the same moment the Request thread of that person is made in the ERP of this device:
   the person is looked up in the ERP by that address (a person it does not know is added with only what you typed); if that
   person already has an open Request of the type **Site Task**, the clash is added to it as a new Update, otherwise a new
   Request is opened for them with the first Update. The sheet says *Request thread opened for …* or *Added to the Request thread of …*.
   Without an ERP login on this device nothing is written, the sheet says *Sign in to the ERP on this device to open the
   Request thread. The link goes out without one.*, and the link has no thread in it.
4. Tap **Send by email** (or **Send by WhatsApp** for a number). The message is addressed to that person and carries the
   clash link. **Share another way** sends the plain link by the phone's share sheet, with no Request.

The link ends with the clash, the camera and the Request: `#clash=<a>~<b>&st=…&cam=…&tgt=…&tol=…&req=<Request id>`.

**The Request in the ERP.** In the Request window the new Request is the person's thread; its **Updates** tab holds the first
Update: the clash (the two disciplines, the two element names, the storey, the overlap and tolerance in millimetres) and the link.

**On the phone: open the link.**

1. Open the link you were sent. The model opens and the camera flies to the clash. Two buttons are on the screen, top left:
   **Go there** and, because the link names a Request, **Reply**.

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

**Reply.**

1. Tap **Reply** (beside **Go there**). The sheet has a note field (*Your answer…*), **Photo**, **Voice** (where the browser can
   record) and **Send**. **Photo** opens the Site Camera and takes the picture; **Voice** records until you tap **Stop**.
2. Tap **Send**. The answer is ONE Update on the Request the link names, written into the ERP on this phone, and the sheet says
   *Saved to the Request on this device.* The note is the Update's text, followed by one line per file (`photo: <name>
   (<bytes> B, sha256 <12 characters>)`). The picture and voice bytes are never in the Update; they are kept on the phone as the
   Request's attachment. When the phone is in a team, the files also go out as one sealed team drop (the sheet says so); otherwise
   they stay on the phone.
3. The Reply works only when that Request is already in the ERP on this phone. If it is not, the sheet says *This Request has not
   reached this device yet. Open the ERP and sync, then reply.* and nothing is written. Without an ERP login it says *Sign in
   to the ERP on this device first…*. A second Reply is a second Update; the first is never changed.

**Back at the office.** The Update is in the ERP on the phone. When the office ERP has the phone's row (the ERP's own team
sync), the Request's **Updates** tab shows it under the first one. *Written from the code: a row the viewer commits on the
phone is not handed to the team sync by the viewer itself today (`viewer/request_ledger.js`, `hooks:{}`), so what the sheet
promises is only that the Update is saved on the phone.*

*Written from the merged code (`viewer/clash_request.js`, `viewer/clash_reply.js`, `viewer/go_there.js`, `viewer/measure.js`
`_goThereButton`) and the witnesses W-CLASH-REQUEST (bim-ootb #3549), W-CLASH-REPLY (#3550) and W-GO-THERE (#3545), 2026-11-29.
No screenshot.*

