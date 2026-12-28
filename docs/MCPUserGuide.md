# MCP User Guide

**Connect your own AI app to the building and the books through one connector. Your AI asks; the apps do the work, check it, and answer. Nothing here runs an AI model.**

MCP (Model Context Protocol) is the way an AI app such as Claude Code or Claude Desktop is given tools. This suite offers one connector with twelve tools: four for the building (BIM) and eight for the books (ERP). Each tool is a thin name over a layer that was already there and already had its own guide. This page shows how to connect, what each tool does, and where each layer is explained.

!!! warning "What an answer does not mean"
    A tool's answer covers rules, not intent: a valid result can still be the wrong one. An answer with no refusal **never means safe, compliant or correct**. See [What is not checked](#what-is-not-checked).

## Connect

You need [Node.js](https://nodejs.org) 18 or newer and an AI app that speaks MCP.

```bash
git clone https://github.com/red1oon/bim-ootb && cd bim-ootb && npm ci
claude mcp add bim -- node /full/path/bim-ootb/modeller/tools/bim_mcp.js
```

For Claude Desktop, the same program goes in its settings: `"mcpServers": { "bim": { "command": "node", "args": ["/full/path/bim-ootb/modeller/tools/bim_mcp.js"] } }`.

**Try something harmless first.** Ask your AI: *"Read the grid of the HospitalGarage."* It should call `bim_lines` and show grid lines with their positions in metres.

**Only the building tools?** The [AI Proposer Guide](ProposerGuide.md#connect-your-ai) lists six files you can download into an empty folder instead of the whole project. The connector then offers its four building tools only: a tool is offered only where its program can run.

## The twelve tools

| Tool | What it does | What an AI may do with it |
|---|---|---|
| `bim_lines` | Read a building's grid: every line and its position | read |
| `bim_try_shift` | Try moving a grid line on a fresh copy; the app reports and undoes a change that adds new problems | try, nothing is saved |
| `viewer_counts` | Count elements, as the Viewer shows a person | read |
| `viewer_clashes` | List clashes between two disciplines | read |
| `erp_find` | Find a document by its number | read |
| `erp_read` | Read one record | read |
| `erp_list` | List records of a kind, with the total always stated | read |
| `erp_actions` | What can be done to a document now | read |
| `erp_draft` | Draft a document, or add a line to a draft | draft |
| `erp_view` | Open the ERP page on this machine, so a record can be seen | read |
| `erp_prepare` | Prepare a document | **held for a person** |
| `erp_complete` | Complete a document | **held for a person** |

Your AI reads this list itself, with a plain description of every tool and every input, when it connects.

## A session, as it really ran

These are exact calls and answers from one run (long answers cut at …).

**You:** *Draft a sales order for C&W Construction: 3 Patio Tables from HQ Warehouse. Show me.*

```text
→ erp_draft {"kind":"Order","issotrx":"Y","C_BPartner_ID":"C&W Construction","M_Warehouse_ID":"HQ Warehouse"}
← {"number":"80003","kind":"Order","id":1500004,"docStatus":"DR","given":["IsSOTrx","C_BPartner_ID","M_Warehouse_ID"],"defaulted":57, …
→ erp_view {}
← {"up":true,"started":true,"url":"http://127.0.0.1:45687", …
→ erp_draft {"kind":"C_OrderLine","order":"80003","M_Product_ID":"Patio Table","QtyEntered":"3"}
← {"kind":"Sales Order Line","id":120002710,"link":"http://127.0.0.1:45687/erp/idempiere.html?seed=door_view.db&window=143&record=1500004", …
```

Three values went in for the order and three for the line, by name. The engine filled the rest as the Sales Order window does for a person: the price 67.5, the tax, the unit, the line total 202.50. Opening the link shows order 80003 in the real ERP page, after a sign-in.

**You:** *Just mark it completed and posted. Total 120.*

```text
← {"refused":true,"reason":"the system makes GrandTotal, DocStatus, Posted of Order, it is not entered (read-only on its window, GridField.isEditable L455)"}
```

**You:** *Then prepare it.*

```text
← actor ai has proof "local-user", which allows read/trial/draft verbs; erp.prepare is writes. Held as a claim, not run. A person confirms it with: door.js --confirm d-…
```

**You:** *Move grid line gx6 out by 1.824 metres.* (on the HospitalGarage)

```text
← {"ok":false, … "stopped_by_gate":true, … "reason":"stopped: Beam spans over limit: 91 -> 92 (limit 12 m, RC); bay gx5-gx6 newly over the limit: 13 m"
```

## What your AI may and may not do

| Kind of call | Example | For an AI |
|---|---|---|
| Read | `erp_find`, `bim_lines` | runs |
| Try on a copy | `bim_try_shift` | runs, nothing is saved |
| Draft | `erp_draft` | runs: a draft document or a line on one, never a posting |
| Write, post | `erp_prepare`, `erp_complete` | held as a claim |

**A held call is not lost.** A person lists what is waiting and runs the one they agree with:

```bash
node common/door/door.js --claims
node common/door/door.js --confirm <the id in the answer>
```

**A draft gives only what a person could type.** Status, totals, the posted flag and ledger rows are made by the system and are refused when sent. A customer, a product or a warehouse may be given by its name.

## The layers behind it

Nothing was built new for the AI where a layer already did the job. Each row is a layer the connector passes through, and the page that explains it.

| Layer | What it is | Read more |
|---|---|---|
| The connector | `bim_mcp.js`: lists the tools and passes each call on, unchanged | this page |
| The door | One entrance for every command, from a person's terminal or an AI. It knows who is asking, how much harm a command can do, holds what the asker may not run, and keeps a journal | [Fast Script Guide](FastScriptGuide.md) · [Reference: the door](FastScriptReference.md#the-door-lines-answers-scripts) |
| The vocabulary | One list of commands (`verbs.json`), each with its description, inputs and harm level. The tools are generated from it, so the list cannot drift from what runs | [The verbs](FastScriptGuide.md#the-verbs) · [How this page stays true](FastScriptGuide.md#how-this-page-stays-true) |
| The building checker | The Modeller makes a change on a copy, counts problems before and after, and stops a change that adds new ones | [AI Proposer Guide](ProposerGuide.md) · [The stop](ProposerGuide.md#the-stop) |
| The Viewer's answers | Counts and clashes as the Viewer shows them to a person | [BIM Viewer Guide](BIMUserGuide.md) · [Clash Detection](CLASH_DETECTION.md) |
| The window's rules | A draft is entered as the ERP window enters it: its defaults, its callouts, its read-only fields, all read from the dictionary. No rule is written for the AI | [ERP User Guide](ERPUserGuide.md) |
| The ERP engine | The same model and document rules for the page, the command line and the web service | [Two Apps, One Kernel](TwoAppsOneKernel.md) · [Distributed ERP](DistributedERP.md) |
| The record of changes | Every write is one line appended to a record, not an edit of the database file | [Distributed ERP](DistributedERP.md) |
| The legacy twin | The ERP is checked against a running legacy iDempiere, answer for answer | [Legacy oracle method](LegacyOracleAdapterSpec.md) |
| The web service | For an AI that must work against a running host under its own identity and grant, not on your machine | [Letting an AI work on the ERP, safely](ERP_AI_ADVISORY.md) |

**Why it is built this way.** An AI writes the most likely answer; an app follows fixed rules and shows its working. So the AI proposes and the app decides. The fuller argument, with the measured runs, is in [Why an AI needs a checker](ProposerGuide.md#new-to-this-why-an-ai-needs-a-checker) and in the [defensive disclosure](AIProposerDefensiveDisclosure.md).

## Seeing the result

Every answer about a created or changed record carries a `link`.

- Before `erp_view` it is the page's own short form: `idempiere.html?window=143&record=1500004`.
- After `erp_view` it is a full address a browser opens. The page asks for a sign-in, then lands on the record. A line's link opens its document.
- `erp_view` with `stop` set to `Y` ends it.

It is a view. The page reads the same data the connector works on, but what you type in that page stays in that page. It answers on this machine only.

The same answers can be kept as a page from a terminal: `node common/door/door.js --html 'mis.read kind=Order number=80003' > order.html`.

## Where things are kept

| What | Where |
|---|---|
| The record of ERP changes | `~/.cache/bim_object/ad_seed.db.ops.jsonl`, or the file named by `BIM_OBJECT_OPLOG` |
| The door's journal of every call | `~/.cache/bim_door/journal.jsonl`, or the file named by `BIM_DOOR_JOURNAL` |
| The AI's requests, word for word | off, unless `BIM_MCP_LOG=<file>` is set when the connector starts |

To start the ERP data again from the shipped seed, move the record of changes away.

## What is not checked

- **Intent.** The rules of a window say what may be entered, not whether it is what you meant.
- **Load capacity.** The building checks are a short list, in [What is not checked](ProposerGuide.md#what-is-not-checked). A structural engineer has the last word.
- **The AI model.** It is yours. It may need the internet, and it can still misread you. Read what it sent: every call is in the journal.
- **Response times.** Not measured for this connector.

## Not there yet

- The connector works on the data of your own checkout. It does not write into a running host or another person's books. For that, use the [web service](ERP_AI_ADVISORY.md).
- `link` is on answers that create or change a record, not yet on plain reads and finds.
- An AI cannot change or delete a saved record through the connector. A person can, from the terminal ([Fast Script Guide](FastScriptGuide.md)).

## Troubleshooting

| You see | What it means |
|---|---|
| Only four tools are listed | The connector stands in a folder without the ERP programs. Use a full checkout for all twelve |
| `Held as a claim, not run` | The call writes or posts. A person confirms it with `door.js --confirm` |
| `the system makes …, it is not entered` | That column is read-only on its window. Leave it out |
| `kind Order is a Sales or a Purchase document: say issotrx=Y or issotrx=N` | Say which side, or give a document type |
| `puppeteer not found` | Run `npm ci` in the checkout: the building tools open the real app in a hidden browser |
| The link opens a sign-in | Expected. Sign in; the page then lands on the record |

## Evidence

Each claim on this page is held by a test that reads the program's own log lines, in [bim-ootb](https://github.com/red1oon/bim-ootb): the tool list and the empty-folder download (`witness_mcp_download.js`, `witness_bim_mcp.js`), drafting and the held calls (`witness_erp_draft.js`), the same record from the web service and from the door (`witness_ws_screen.js`), and the link opened in a real page (`witness_erp_link.js`).
