# Viewer Ask — First Steps (5 minutes, no experience needed)

**▶ Watch:** [Ask the building](https://youtu.be/ijcETbx-8Sc) (1:35)
*[← Back to the **BIM Viewer guide**](BIMUserGuide.md) · [Home](index.md)*

One small job, start to finish: **open a building, ask four questions, save the answers, hand them to
your own AI.** Use a desktop browser (Chrome or Edge). Every step below was run by a script against the
live site and the numbers quoted are what the app itself reported.

---

*Numbers re-read from the live app on 27 December 2026. Some screenshots are older and show earlier figures.*

### Step 1 — Open Terminal

Go to the **[front door](https://red1oon.github.io/bim-ootb/)**, choose **Buildings / IFC**, and click
**Terminal**. Wait until the status line reads `DONE — TerminalMerged 48,384 elements` (of 48,428: 44 duplicate shapes are hidden on purpose). On a first visit, answer the red / blue pill that appears.

![Terminal loaded, status line DONE](img/viewer/ask-first-steps-1-terminal.png)

### Step 2 — Press F

The **Find** panel opens on the right.

![The Find panel, with the Find and Ask buttons](img/viewer/ask-first-steps-2-find-panel.png)

### Step 3 — Click **Ask**

A list of questions appears. Greyed lines are not available for that building.

![Ask: one question per line](img/viewer/ask-first-steps-3-ask-list.png)

### Step 4 — Type `cost MEP`, click **Find 5D cost of materials for MEP**

The list narrows to four cost lines (all, materials, labour, equipment). Click *materials*. An answer card
appears: *2,038,000 — materials, 9,733 elements in 62 cost rows.*

![Four cost lines for MEP](img/viewer/ask-first-steps-4-cost-list.png)
![The cost answer card](img/viewer/ask-first-steps-5-cost-card.png)

### Step 5 — Type `clash ARC MEP`, click the line

A second card: *199 mesh-level clashes (303 box overlaps: 104 cleared by the shape tests).*

![The clash answer card](img/viewer/ask-first-steps-6-clash-card.png)

### Step 6 — Type `exit`, click **Find path to exit (worst-case room)**

A third card: the best route (*105.6 m walk, 5 doors*) and *10 alternative exits*.

![The escape route card](img/viewer/ask-first-steps-7-exit-card.png)

### Step 7 — Type `schedule`, click **Find 4D schedule for the whole building**

Wait for it. A fourth card: *48,428 elements, 100 days, 9 trades, labour cost USD 1,737,403.*

![The 4D schedule card](img/viewer/ask-first-steps-8-schedule-card.png)

### Step 8 — Click **Save .xlsx**

One file downloads (*BIM_OOTB_TerminalMerged_Answers_….xlsx*, about 36 KB), one row per answer.

![Four answers, ready to save](img/viewer/ask-first-steps-9-save.png)

### Step 9 — Give the file to your own AI

Attach the file to ChatGPT, Claude, Gemini, or any AI you use, and paste the prompt from the file's first
rows: *"Answer only from this workbook. For every number you state, cite the Evidence tag and the Engine
column of the row it came from. If a row says INCONCLUSIVE, say the data is missing — do not estimate."*

**That is the whole loop:** open → Ask → pick a line → Save → your AI. Everything else is in the
[BIM Viewer guide](BIMUserGuide.md#find-panel-search-voice-query-and-axis-lenses).
