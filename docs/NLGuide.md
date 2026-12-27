---
title: Talk to your building and your books — the NL tab
description: One box, one tree. Type or say what you need about your BIM model or your ERP; the answer, the next step and what it touches appear around the box. No language model, no server.
---

# Talk to your building and your books — the NL tab

**▶ Watch:** [Natural language in BIM](https://youtu.be/j6opaFR-0d4) (3:29) · [Voice control of BIM and ERP](https://youtu.be/zT6NCSX-2ZU) (2:26)

*← Back to [User Guide](USER_GUIDE.md) · [BIM Viewer Guide](BIMUserGuide.md) · [ERP guide](ERPUserGuide.md) · [What's New](WhatsNew.md)*

!!! tip "In one minute"
    - **One box in the middle, one tree around it.** Type (or say) a few letters: the branches that match open around the box, each already showing its answer.
    - **The tree is read from your own file** — the building's storeys, element types and materials, or the ERP's own menu for your role. Nothing is written per question, and nothing leaves your machine: there is **no language model and no server**.
    - **It answers, it acts, and it says what it cannot do.** A question gets a counted answer; a feature runs in the app; anything outside the tree is refused with alternatives you *can* ask.
    - **Every number below was checked against the database** in the project's automated tests and in a recorded take on the public HHS Office sample.

## Open it

1. Open the **viewer** (a building) or the **ERP**, as usual.
2. In the same browser, open the **NL tab**: `…/nl/index.html` next to the viewer (on this site: [the NL tab](https://red1oon.github.io/bim-ootb/nl/)).
3. It finds the open app by itself and says so: *"linked to the viewer: HHS Office · 6,880 elements"* or *"linked to the erp: GardenWorld · 467 menu entries"*. Close the app and open the other one: the NL tab follows.

The **One** tab is the box-in-the-middle view described here; **Talk** and **Map** are the same tree laid out the classic way.

## Reading the tree at a glance

| What you see | What it means |
|---|---|
| A **colour band** on a node | how much is there: red = nothing, then orange → green → blue → violet = the whole building (in the ERP: a window's records for your client) |
| An **outline** (white on dark, black on light) | an **action** — it does something in the app |
| A **thicker** outline | it takes longer (measured on your own device: instant · seconds · a minute or more) |
| A **fill** on an action | its reach: *view only* · *this model* (undoable on the history timeline) · *beyond this device* (exported, shared, posted) |
| A small **dot**, blue or brown | a setting that is ON (blue) or OFF (brown) |
| An **amber** label | a match for what you are typing |
| A **glow** | what the action you point at **touches** — measured from the app's own operation log |

## Examples — the building (HHS Office, the public sample)

**1. Just start typing.** Type `sla`: the slab branches unfold around the box (6 matches). ↓ to *how many slabs*, Enter → **83**. The answer grows its next step as an outlined offshoot: *show slabs*.

**2. A conversation, not a form.** *how many doors on level 2* → **39** · *and on level 3* → **34** · *what about level 1* → **43**. Say only what changes; the rest is kept, and every answer says it is a follow-up.

**3. Compare two things.** *compare walls vs stairs* → walls **193**, stairs **20** in one answer.

**4. Work it out from the shapes.** The file has no volume take-off, so *what is the volume of the slabs* is **measured from the geometry**: **2,517 m³** from 83 closed meshes. *volume of the columns* is **refused**, with the reason: **249 of 257** column meshes are not closed — it does not guess.

**5. Find one element by its id.** `#07Ny9J` (a hash and the first characters of an IFC GlobalId) → the **19** elements whose id starts so, highlighted in 3D.

**6. Ask what to fix.** *model health* opens a branch: **No storey 2,120** · **No material 4,251** · **No geometry 41** — each a set you can open.

**7. See what an action touches before you run it.** After *how many slabs*, point at the outlined *show slabs*: the **Slab** node and its path (*Element types*) glow — 83 of 83 elements. After a feature has run once, pointing at it lights what it really changed last time, read from the operation log.

**8. Change a setting without hunting for its panel.** Type `sun palette` → the *Sun* setting of the Palette appears as a twig; set it and the 3D lighting follows. *Night* shows a **blue** dot when on, **brown** when off — press `n` on the canvas and the dot flips too.

**9. When it does not understand.** *which walls are next to the stairs* is refused (a relation it cannot answer soundly) — and offers questions it **can** answer, built from your own words, e.g. *compare walls vs stairs*.

**10. Help.** Type **help me**: the viewer opens *Find › Ask*, and the NL tab lists what you can say right here. Say **help** to hear what you can say.

## Examples — the ERP

**11. Open a window by name.** With the ERP open, type `sales order` + Enter: the **Sales Order** window opens in the ERP. Every menu entry your role can see is in the tree (folders are branches you can type).

**12. Reports, processes and what is final.** Reports are *view only*; processes are *this model*; document actions such as *Complete* are **final**. A process opens its parameter dialog **in the ERP**, where you confirm it.

**13. What did that change?** After a process runs, the windows whose records it really changed light up — read from the ERP's operation log, not guessed from a schema.

**14. Help in the ERP.** Type **help me**: the ERP's *How To* panel opens for the window you are in, with its question box ready.

## Talk in the ERP's own help panel — no extra tab

If you only use the ERP, you do not need the NL tab. The ERP's **How To** panel (the `?` help door, on the right) carries the useful parts of the tree. The ERP's windows and menu look and work exactly as before; Talk lives only in that help panel.

**15. Type a few letters.** Type `inv` in the How To box. A short list opens under it: the menu entries and how-tos of your role that match, at most 8, each with its colour band. In the recorded take, *Import Invoice* and *Import Inventory* showed red (0 records), *Invoice Schedule* yellow (1 record), *Expenses (to be invoiced)* green (18 records), and three actions, such as *Generate Invoices (manual)*, drawn outlined. Move with ↓ ↑, pick with Enter, or tap a row.

**16. The answer shows where it lives.** Pick *Invoice Schedule*. The answer card fills, the **Invoice Schedule** row in the menu on the left **glows** (its folder opens), and the answer's links become buttons under the card: **Open Invoice Schedule** · **New Invoice Schedule**. Tapping a button is the same as saying it: *New Invoice Schedule* opens the window on a new, unsaved record.

**17. Talk.** Press **Talk** above the box (it turns to *Listening*, with a moving waveform) and say a menu name, for example *Open Requisitions*. The ERP answers in one short sentence, *"Open Requisitions: a report."*, then offers the next step: *"Do you want to run Open Requisitions?"* **yes** runs it (its parameter dialog opens, where you confirm), **no** or **next** moves to the next offer. Later offers are short keywords (*"New?"*). Something already done is not offered again. While Talk is on, a question you **type** is answered aloud too.

**18. A document or a record by its number.** Type `#200000`, or say **number** and the digits (*"number two zero zero zero zero zero"*): that sales invoice opens, read-only, and the ERP says *"Document 200000: opened."* A document number is tried first; if there is none, the number is looked up as the record number of every window your role can open. One match opens it (*"Project 990001: opened."*); if several windows hold that number you get a list and say **open** and the window's name, for example *"open Project"*. No match says *"No document or record …"*.

**19. Words that always work.** **help** says the choices for the current answer · **menu** puts the cursor in the menu's own filter box · **clear** empties the box · **shutdown** asks *"Close everything?"* and only **yes** closes (typed, it is *shutdown* twice) · **thanks** stops listening (*"You're welcome. Tap Talk when you want to speak again."*). Typing still accepts the longer forms (*what can I say*, *reset*, *start over*, *close all*).

## Talk in the viewer's own Find › Ask

In the viewer you no longer need the NL tab either: **Find › Ask** has the same **Talk** button.

**20. Ask out loud.** Open Find › Ask, press **Talk** and say *how many doors*: the answer shows as usual and is spoken as one sentence, *"There are 133 doors."* (HHS Office, the whole building). Suggestions in the list carry the same colour bands as the tree (how much of the building each covers); actions are outlined.

**21. A category by voice.** Say a storey or a discipline, e.g. *Level 1*: it does exactly what tapping it does — the elements are selected and the cost bar appears — and Talk reads the bar back: *"Level 1: 1505 elements, cost USD 3,011,829.51."*

**22. Send it to the ERP.** With the cost bar showing, say **send to ERP**. This writes records in another system, so Talk first asks *"Say yes to run send to ERP"* — only **yes** sends it; **no** sends nothing. Then it reads the page's own result, e.g. *"Project Order: 13 lines, contract USD 3,011,830 (saved). Linked as HHS_Office_Federated #990001."* Its **open ↗** link opens the ERP straight on that order when you are already signed in to the ERP on this device (otherwise the ERP's login screen comes first). In the ERP, *number nine nine zero zero zero one* finds it too (item 18).

**23. Three sizes.** The panel can be **open**, folded to just the **Talk** pill, or **audio only**: the panel is put away, answers and choices are spoken, and the only thing on screen is a small dot while the microphone is on (a live microphone is never invisible). Your device remembers the size you chose.

**24. "And on level two" — right after a count.** Ask *how many doors* (*"There are 133 doors."*), then say **and on level two**: the answer keeps your question and changes only the storey — *"There are 39 doors on Level 2 (follow-up of how many doors)."* (HHS Office). Every storey of the open model is offered this way, in its own name. The phrase is **heard only right after a count**: after a list, a storey you picked, a refusal or a reset it is not listened for, so it can never be mistaken for something else. Saying just **Level 2** still does what tapping it does — it selects the storey. Typing *and on level 2* works too.

**25. Leave walk mode?** Walk mode no longer ends by accident. Pressing the **Walk** button while you are walking asks *"Leave walk mode?"* with two buttons, **Stay** and **Leave**. With Talk listening it is also said aloud, and only **yes** leaves. **No**, **Stay** or the **Escape** key keeps you walking (by voice: *"Staying in walk mode."*). Opening **Find** does not leave the walk — Find now opens beside it. A route started during your own walk, then stopped, does not end the walk either.

**26. A category said while walking.** Say *Level 1* while you are walking: the elements are selected and the cost bar appears as usual, but the camera **stays where you are** — it does not fly out to the building overview. (Not walking, the camera frames the selection as before.)

**27. Send to ERP with no network.** The first time you select something in Find (or send to ERP) while online, the ERP's data is downloaded and **kept on this device**. After that, *send to ERP* works without a connection. If you go offline **before** it was ever downloaded, you are told at once — *"The ERP data is not on this device yet. Connect once to download it."* — instead of waiting. If the network is only cut while the phone still thinks it is online, the browser's own waiting time applies: that case is not shortened yet.

## On the phone, hands free

On a phone, **Talk starts by itself** in the viewer. Tap its icon to turn it off; your phone remembers that. The first time, it asks before downloading the speech model. On a desktop, Talk stays off until you press it. If something takes a while, it says *"Please wait."*

**28. The Menu.** Say **menu**. It offers one thing at a time: *"Do you want to find something?"*, then walking the site, a fly tour, measuring, clash analysis, seeing through walls, logging an issue and sharing, then the other buttons of the viewer. You only answer **yes**, **no** (or **next**) or **stop**. **off** or **close** puts the Menu away and the panel folds, so you see the building again.

**29. Move the view by voice** (whenever the Menu is closed). The view starts moving at once and nothing is said back.

| Say | What happens | Then |
|---|---|---|
| **zoom** | zooms in | **out** · **in** |
| **rotate** | turns right | **left** · **right** · **up** · **down** |
| **move** | slides right | **left** · **right** · **up** · **down** |
| **no** or **other** | reverses | |
| **stop** | stops | |

In one breath also works: *zoom out*, *rotate up*, *move down*. If **up** or **down** is not caught, say **higher** or **lower** (for zoom, **closer** or **further**). It also stops by itself after 12 seconds, or when you touch the screen. To change from one kind of move to another, say **stop** first.

**30. Clash analysis by voice.** Say **clash**: the first clash is framed and named, for example *"Clash analysis. Architecture and MEP. Clash 1 of 20: wall and flow segment."* (HHS Office). Say **next**, or *second one*, *third one* and so on. **send** or **share** sends the view, after you say **yes**. The clash list rests as **one line** at the bottom, so the building stays visible; pull its handle up for the whole list.

**31. Walk there.** After a clash is framed it asks *"Do you want to walk there?"* Say **yes**: the **whole path** is shown from above, and it says *"Map to walk there is displayed. Are you ready?"* You can **zoom** or **rotate** that view first (say **no** to the question, then move it; **reset** asks again). **yes** puts you at the entrance door. Now **go** or **move** takes one step. The box at the top shows the level; drag its handle down for the steps in words.

If there is no path it says *"There is no route to that clash."* and asks *"Do you want the next one?"* In the HHS Office sample, many clashes are on the roof level, which has no rooms, so they have no path.

**32. Going back.** When a list runs out or you seem stuck, it offers the way out: *"Back to Menu?"* or *"Go back to clash analysis?"* **yes** takes you there.

## On the phone: the arrow cue

A small arrow at the top of the viewer that points to what you selected and says how far away it is. It is **off by default**; turn it on by adding `?hud=1` to the viewer's address. Nothing extra is downloaded when it is off.

- **What it shows:** an arrow, a distance such as *12 m* (under 10 m, one decimal, e.g. *5.5 m*), and a short name of at most three words. Arrow straight up = straight ahead; to the right = on your right; down = behind you.
- **What it points at:** whatever you selected in Find — a storey or discipline you tapped or said, or a list. Nothing selected, no cue.
- **Walking:** the target is the **nearest selected element**, and the name is its type, for example *Door · 12 m* (say *doors* to point at doors). The nearest is judged along the floor. Not walking, it points to the middle of the whole selection and names it, for example *Level 2*.
- **It follows you:** turn the phone and the arrow turns; walk and the distance changes. It redraws only when the arrow moves by about 2 degrees or the distance by half a metre.

**Honest edges.** The arrow is relative to **the model's own north**, which on a site with a rotated project is not compass north. The distance is **horizontal**; a target on another floor shows the same distance as one beside it. The phone's compass has only been tried with simulated turns, **not yet on a real phone**. The target is a Find selection, or, while you walk there (item 31), the next door on the route. Viewed from the orbit camera, a whole-building selection is tens of metres away and reads as a demo; the cue is meant for walk mode.

## Scan, tap or pass — where am I

Doors, rooms and warehouse bins carry a **label whose code is an id the model already knows**: a QR code, an NFC tag or, at a warehouse gate, an RFID tag. Reading one tells the app where you are, so you never read a code out loud. The ERP prints the labels (Bin Label, Job Tag) from its Report button. Everything below works with the network off.

**33. Scan a label on the way (QR).** While you walk there (item 31), tap **Scan** and point the camera at a door's label. On the route it says, for example, *"You are at Door 2. Go through door 3"*; off the route, *"You are at <that door>. You are still 7 metres out."* The arrow then points from where you really are.

**34. Tap a tag (NFC) or pass a gate (RFID).** On Android (Chrome), holding the phone to a door's NFC tag does the same as scanning its QR code. Walking in through a warehouse gate, its RFID reader reports you: *"You are at Warehouse gate."* In this proof of concept the NFC taps and the gate reader are **simulated** (add `?simreaders=1` to the viewer's address); the screen then says *NFC tap · simulated* or *RFID gate reader · simulated*.

**35. What is here.** A label read when no walk is open says where you are and what is here. Next to a listed clash: *"There is a clash here."*, then it offers to share it; say **no** and it offers how the two elements are connected, for example *"Both are on Level 1."* A warehouse bin's label offers what is in it (*"19 products here. Mulch 10#, 50."*), then the order behind it, read out by its number, and the record when you say **yes**.

**36. Pick by the label.** On a pick walk, scanning the bin's label confirms you are at the right bin, so you do not have to say which one: it asks *"4 picked?"* and you answer **yes**. The screen shows the bin before (done), the one now and the one after.

**37. Stopping to work.** On a site walk, a label read at a spot with services or structure near asks *"Are you stopping to work here?"* **yes** offers the trade with the most elements around you (for example *"Do you want to see the services here?"*), and **yes** shows only the building shell and that trade. Walk on (about 5 m) and the full view comes back.

**The glasses** (when connected, see below) wake up at the **first confirmed point**: your **yes** to *"Are you ready?"*, a bin confirmed, or a label the model knows. From then on they get only what the phone sends: the arrow, the pick strip (before ✓ · NOW · after), or a document's number.

**Only the id is used.** A label holding a web address, a script or anything the model does not know is refused (*"That label is not in this model."*); nothing is opened or downloaded.

### What is next — built, partly built, planned

What follows is our plan. Each item says what exists today; none of the planned parts is promised by a date.

| | Today | Our plan |
|---|---|---|
| **Real NFC tags and RFID gate readers** | Simulated in this proof of concept (`?simreaders=1`). The simulated readers feed the same single entry a real reader will use. | Try real NFC tags on an Android phone (Chrome reads them directly, nothing to install). Then plug a UHF RFID gate reader in through that same entry. Nothing else in the app changes. |
| **The path from where you scanned** | Off the route, the arrow points from the scanned spot, but the route itself stays the same. | Plan a new route from the scanned room or door. |
| **Materials for the job: from the model to the site** | **Warehouse half built:** the products and quantities come from the model's own takeoff, priced from the CIDB Malaysia 2024 rate file in RM. They are received into bins, and each pick is issued to the project (the ERP's Issue to Project). | **Site half:** at a scanned element, say how much of its material the project planned and how much was issued. Then ask *"Is a part missing here?"*: **yes** makes a Request at the office, linked to the project and that element, and offers to request the missing part as a new pick. |
| **Install data at a spot** (tolerances, clearances, install dates) | Not read yet: the extracted models carry none of it. | First extract it from the source IFC (the standard property sets and the clearance zones), never invent it. Then say only what the file holds, for example *"Keep 600 millimetres clear in front."* An element without such data gets nothing. |
| **A site task list walked by voice** | Site tasks exist as Requests from the Project Order and can be walked on the phone. | Walk the task list by voice through the same yes/no questions. Photos from one walk go to the office together in one email that carries the task number, and the office turns it into a Request. |
| **Glasses** | Not connected; the phone already sends what they would show. | Pilot the Brilliant Labs Halo straight from the browser over Bluetooth, Android first (see below). |

**Known rough edges we are fixing:** when a door sits right next to a clash, two spoken lines can start at the same moment; and the next step and the *"Are you stopping to work here?"* question are run together without a full stop.

## AR glasses (planned, not connected yet)

The arrow cue is meant to go to light **display glasses** as well: they show only the arrow, the distance and a short name (for example *Door 3 · 12 m*), so you still see the site around you. The phone keeps the model and does the work; the glasses only show what the phone sends. **No glasses are connected yet.** These are the ones that can show it (market check, 9 December 2026, from vendor pages and press, not tried on a device):

| Glasses | How the viewer reaches them | Phone |
|---|---|---|
| **Brilliant Labs Halo** (about US$299, shipping) — **the first one we will pilot** | straight from the browser over Bluetooth, no app to install; open source | Android (Chrome or Edge) |
| **Even Realities G2** (and G1) | a web app inside Even's own phone app (G1: also straight over Bluetooth) | through Even's app |
| **Meta Ray-Ban Display** (about US$799) | Meta's "web apps", still a developer preview (shared links, up to 100 testers) | through Meta's app |

An **iPhone** browser cannot talk to Bluetooth glasses itself, so on an iPhone only the maker's own app can carry the cue.

**Does it help on real sites?** In warehouses, picking with glasses is the best-studied use: DHL's 2015 pilot reported pickers 25 % faster (its later, wider roll-out about 15 %), and a published field study measured picking errors falling from 36 to 11 per 10,000 lines with a smaller speed gain of 5 %. Studies also report eye strain with some devices and that simpler screens can be as accurate. These are other people's results, not ours.

## By voice

Press **Listen** under the box (in the ERP and in Find › Ask: **Talk**) and speak in **single words**. Speech is recognised **on your device**: by the browser's own on-device recogniser when it has one (nothing to download), otherwise by an open-source engine that downloads its English model (39 MB) **once** and then works offline. A network recogniser is never used. Replies are spoken by your device's own voice; a speaker button turns them off.

**The words.** At any moment the recogniser listens only for the words that make sense right then — that is what makes it reliable:

| When | Say |
|---|---|
| it offers you a choice | **yes** · **no** (or **next**) · **more** · **repeat** · **back** · **stop** |
| any time | **help** · **menu** · **clear** · **shutdown** · **thanks** |
| the Menu is open | **off** · **close** (or **stop**) |
| moving the view (phone) | **left** · **right** · **up** · **down** · **in** · **out** · **no** · **other** · **stop** |
| sound | **louder** · **softer** · **slower** · **faster** (remembered on this device) |
| a record by number (ERP) | **number**, then the digits |
| a final step (send to ERP, close, share) | only **yes** runs it; **no** cancels |

While it is reading you choices, say **stop** first if you want to ask something new.

**When it does not catch you,** it says so and shows the same line: *"Sorry, I didn't catch that."* In the viewer it then offers the main things two at a time, and ends with a way out, such as *"Do you want to start again?"*; after a second miss it says *"Still not clear. Try a quieter place, or touch the screen."* In the ERP and the NL tab, a second miss offers to take your words **letter by letter**: say **yes**, then spell with **alpha, bravo, charlie** …; each letter narrows the list, and when a few names are left it offers them. (The letter X cannot be heard yet: the offline model has no "x-ray".) A word it is unsure of is treated as a miss, never guessed. While the view is moving, a miss is silent.

**Interrupt it:** hold the **Talk** button — its voice stops at once and it listens; let go to send. A tap still turns listening on and off.

**Honest limits:** the voice tests so far used clean synthetic speech; real voices, accents and a noisy site are not yet measured. In those tests a bare **up** was caught for only 4 of 8 voices, which is why **higher** is also accepted.

## What it does not do (yet)

- It answers only what is in the tree. A genuinely new kind of question is refused, never guessed.
- With the viewer and the ERP **both** open, the NL tab stays with the first one until it closes (one tree with two roots is the next step).
- Voice has been tested with clean recorded speech; a noisy room is not yet measured.
- The arrow cue's compass has not yet been tried on a real phone (see *On the phone: the arrow cue*), and no glasses are connected yet (see *AR glasses*).
- NFC tags and the RFID gate reader are simulated in this proof of concept; no real reader has been tried yet (see *Scan, tap or pass*).

## Prior art

This builds on known ideas, and we name them: menu-based natural language (NLMenu, Texas Instruments, 1983), per-dialog speech grammars (VoiceXML / SRGS), offline voice on fixed sentence lists (Rhasspy), "what can I say" (Windows Voice Access, Talon), suggestions from the data's own words (ThoughtSpot, Power BI Q&A), answer-or-refuse (PRECISE), typed schema trees (GraphQL), focus+context trees (the hyperbolic browser, Xerox PARC 1995), impact highlighting (data-lineage tools), and patents on voice commands tied to the menu on screen (US5890122, US20060136221, US20150279389, US10019993). What we combine: the tree is read from **your own model and dictionary**, the same tree is typed, drawn and spoken, impact is **measured** from your own operation log, and it all runs in your browser with no server.

If any fact here is not correct, please contact the author: red1org@gmail.com
