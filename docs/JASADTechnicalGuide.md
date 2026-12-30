---
description: JASAD Technical Guide — how the Code Dictionary is built and how sure each row is; every CF_ table and column, the writers contract, the ratchets, the where-used chain, the save engine, the limits, how to extend it, what the SDK is.
---

# JASAD Technical Guide

**▶ Watch:** [JASAD tutorial 8: the contract](https://youtu.be/LFW6kDgjl44) (1:24) · [JASAD tutorial 10: what did my change break](https://youtu.be/eCv77iBdSxc) (2:18)

*For a developer who wants to know how JASAD works inside, or to extend it. To use it, read the [JASAD Developer Guide](JASADDeveloperGuide.md) first.
Numbers marked "measured 2026-12-22" are from a dictionary built on bim-ootb `main` @ `1cb007479` (`code-facts dict`).*

---

## 1. The parts

**The idea.** Read the code once with a parser, write what it proves as rows of a small SQLite database, and let every tool ask that one database. The
tools hold no knowledge of the code themselves: an answer is a row, or a named reason why there is none.

| Part | File (bim-ootb) | Job |
|---|---|---|
| The generator | `scripts/gen_code_dict.js` | parses the three apps and the shared folder `common/`, and writes the dictionary |
| The field index | `scripts/gen_app_surface.js` | every write and read of the shared object `APP` / `A` |
| The dictionary | `~/.cache/bim_code_facts/code_facts.db`, or the file named in `$CODE_FACTS_DICT` | generated on your machine, never committed |
| The query class | `devtools/code-facts/query.js` | a read-only port of iDempiere's `org.compiere.model.Query`; it builds `SELECT`s only |
| The saved questions | `devtools/code-facts/queries.json`, read by `saved.js` | the `q @name` list |
| The terminal command | `devtools/code-facts/code-facts.js` | the verbs |
| The add-on | `devtools/vscode/code-facts/` | the same answers in VS Code |
| The facts server | `devtools/mcp/code-facts/server.js` | the same answers for an AI assistant; off by default ([Developer Guide §4.2](DeveloperGuide.md#42-working-with-an-ai-assistant-in-vs-code-optional)) |
| The declarations | `viewer/questions.json`, `modeller/questions.json`, `erp/questions.json` | who may write which table |
| The baselines | `devtools/code-facts/ratchets.json` | the numbers that must not get worse |

**One implementation per answer.** Each verb's logic is one file that returns rows; the terminal and the add-on both call it. Everything here is
developer-side: no app page loads any of it. (The one exception is the save engine of [§8](#8-the-dictionary-saves-engine), which is app code.)

---

## 2. The tables

**The tables, and what their coded columns mean.** `W` is not a switch you set: it is a VALUE of the column `Mode`, written by the generator
when it reads a statement. The coded columns are explained in [§3](#3-the-coded-values-and-how-sure-a-row-is); everything else is a name, a number or text.

| Table | One row per | Columns you will ask most |
|---|---|---|
| `CF_App` | app | `Name` (viewer, modeller, erp, and common: the shared folder `common/`, read as a fourth app) |
| `CF_Module` | code file | `Name` / `File`, `App`, `IsInManifest`, `LoadMode`, `Owner`, `DepsCount` |
| `CF_Function` | named function | `Name`, `Line`, `CF_Module_ID` |
| `CF_Table` | table any statement names | `Name`, `Apps`, `Kind`, `Source`, `Columns`, `Readers`, `Writers` |
| `CF_TableAccess` | place where a statement touches a table | `TableName`, `Mode`, `File`, `Line`, `FunctionName`, `Certainty`, `Why`, `SqlText`, `DbHandle` |
| `CF_ModuleTable` | file × table × mode | `Name`, `Mode`, `Sites` (how many places) |
| `CF_Field` / `CF_FieldAccess` | field of the shared object `APP` / place that sets or reads it | `FieldName`, `Mode` (`W` sets, `R` reads), `File`, `Line`, `FunctionName`, `Certainty` (`EXACT`: the name is the shared object by its declaration, whatever the name: `A`, `APP`, `app`, or another local name the file gives the object, `var a = window.APP`, `A().x`; `PROBABLE`: by its name only, as a parameter `A` or `D.A`, and only under the names `A` / `app`; `TEXT`: inside a string) |
| `CF_Tag` / `CF_TagSite` | `§` tag / place that prints it | `TagName`, `File`, `Line`, `FunctionName` |
| `CF_Global` / `CF_GlobalUse` | module a file publishes (`Bonsai`, `ModelTrade` …) / place another file uses it | `GlobalName`, `Member`, `Mode` (`C` calls, `R` reads, `W` sets), `File`, `Line`, `FunctionName` |
| `CF_DataName` | place where a property-set or property NAME stands as a literal in a data role | `Name`, `Kind` (`pset`, `prop`), `Of`, `Role` (`WRITE`, `READ`, `KEEP`, `DROP`, `TEST`), `File`, `Line`, `FunctionName`, `Certainty`, `Form`. Ask it with `q @pset-flow <name>` |
| `CF_Witness` / `CF_WitnessProof` | a witness / a file it proves | `WitnessFile`, `File`, `Rules`, `Strength` (`PROVES`: its header says so; `NAMES`: its text names the file in a string). The last verdict is not stored: `code-facts q @proofs-of <file>` reads it live |
| `CF_WitnessName` | place where an app file's header cites a witness name (`W-GRID-DRAG`) | `Name`, `CitedIn`, `CitedLine`, `ResolvesTo` (the witness whose own header declares that name; empty: none in this repository) |
| `CF_TestNeed` | file a test requires or reads that is not in the tree | `TestFile`, `Line`, `Kind` (`REQUIRE`, `READ`), `Needs`, `IsInTry`. Only paths the text fixes are judged; the build's `§CODE_DICT_UNPROVEN` line counts the rest as `not_judged` |
| `CF_Answer` | producer of a fact | `Fact`, `Role`, `File`, `Line`, `FunctionName`, `Note`, `Source` (`tag`: the comment above the function says so; `row`: only the fact's line names it) |
| `CF_Fact` / `CF_FactData` | fact / column that carries it | `Name`, `Means`, `Owner`, `Status` (`owner`, `owner undecided`, `second owner`, `no line`), `ProducerCount`, `DerivesCount` / `TableName`, `ColumnName`, `WhereText`, `Means`, `Was` |
| `CF_Says` | file header, or comment standing directly above a named function | `File`, `Line`, `FunctionName`, `FunctionLine`, `Kind` (`file`, `function`), `Text` (the whole comment as one line). What `code-facts about` searches for its rows `says` |
| `CF_Port` | place where a comment cites a legacy Java class with a line | `JavaClass`, `JavaLine`, `JavaEndLine`, `JavaPath`, `File`, `Line`, `FunctionName`, `Tie` (`above`: the comment stands above the function · `beside` · `in` · empty: a file header) |
| `CF_EngineLiteral` | table name the ERP's window engine compares or lists | `File`, `Line`, `TableName`, `Shape` (`===`, `case`, `array`, `object-key` …), `Class` (`legacy_hardcode`, `ours`, `uncited`), `Citation` |
| `CF_Concept` | row of a lane's `concepts.json`: a concept at one stage | `Concept`, `StageSeq`, `StageName`, `Kind` (`table`, `symbol`, `witness`, `none` …), `ItemName`, `WhereFile`, `Note`, `Source` (the JSON file) |
| `CF_Touch` (a view) | anything a function touches | `What` (`table`, `field`, `tag`, `module`), `Name`, `Mode`, `File`, `Line`, `FunctionName`, `App` |
| `CF_FunctionKind` (a view) | function that touches something | `Kind`, `WritesTables`, `ReadsTables`, `SetsFields`, `ReadsFields`, `Tags`, `Modules` |
| `CF_Meta` | fact about this build | `head` (the commit it was built from), `generated`, `stats`, `refs` |
| `CF_Step` | step of a named function, in order | `File`, `FunctionName`, `Seq`, `Depth`, `Line`, `Kind`, `Step` (the source text), `Calls`, `Touches`. Ask it with `q @outline <file> <function>` |
| `CF_Call` | call whose target the text proves | `Callee`, `How`, `Certainty`, `File`, `Line`, `FunctionName`, `TargetFile`, `TargetFunction`, `TargetLine` |

`Readers` and `Writers` on `CF_Table` count places; `Writers` includes the `DDL` places. `Source` says where the table's shape was read from:
`db:<file>` (a real database), `code:<file:line>` (the code creates it), or that no schema here has it.

**Every column** (read from the built database; rows measured 2026-12-30, the four apps):

| Table | Rows | Columns, in order |
|---|---|---|
| `CF_App` | 4 | `CF_App_ID`, `Name` |
| `CF_Module` | 1,086 | `CF_Module_ID`, `CF_App_ID`, `Name`, `App`, `File`, `IsInManifest`, `LoadMode`, `Owner`, `DepsCount`, `LoadedBy` |
| `CF_Function` | 23,939 | `CF_Function_ID`, `CF_Module_ID`, `Name`, `Line`, `EndLine` |
| `CF_Table` | 489 | `CF_Table_ID`, `Name`, `TableName`, `Apps`, `Source`, `Kind`, `Columns`, `Readers`, `Writers` |
| `CF_TableAccess` | 6,303 | `CF_TableAccess_ID`, `CF_App_ID`, `CF_Table_ID`, `CF_Module_ID`, `CF_Function_ID`, `Name`, `Module`, `FunctionName`, `FunctionLine`, `TableName`, `Mode`, `File`, `Line`, `DbHandle`, `Certainty`, `Why`, `SqlText` |
| `CF_ModuleTable` | 3,160 | `CF_ModuleTable_ID`, `CF_Module_ID`, `CF_Table_ID`, `Name`, `Mode`, `Sites` |
| `CF_Field` | 2,051 | `CF_Field_ID`, `Name`, `Apps`, `Kind`, `Writers`, `Readers` |
| `CF_FieldAccess` | 19,765 | `CF_FieldAccess_ID`, `CF_Field_ID`, `CF_Module_ID`, `Name`, `FieldName`, `Mode`, `File`, `Line`, `FunctionName`, `FunctionLine`, `Certainty` |
| `CF_Tag` | 4,916 | `CF_Tag_ID`, `Name`, `Apps`, `Sites` |
| `CF_TagSite` | 8,859 | `CF_TagSite_ID`, `CF_Tag_ID`, `CF_Module_ID`, `Name`, `TagName`, `File`, `Line`, `FunctionName`, `FunctionLine` |
| `CF_Global` | 493 | `CF_Global_ID`, `Name`, `PublishedBy`, `Publishers`, `Apps`, `Uses` |
| `CF_GlobalUse` | 2,933 | `CF_GlobalUse_ID`, `CF_Global_ID`, `CF_Module_ID`, `Name`, `GlobalName`, `Member`, `Mode`, `Via`, `File`, `Line`, `FunctionName`, `FunctionLine` |
| `CF_Step` | 258,109 | `CF_Step_ID`, `CF_Function_ID`, `CF_Module_ID`, `Name`, `File`, `FunctionName`, `FunctionLine`, `Seq`, `Depth`, `Line`, `EndLine`, `Kind`, `Step`, `Calls`, `Touches` |
| `CF_Call` | 52,832 | `CF_Call_ID`, `CF_Function_ID`, `CF_Module_ID`, `Name`, `File`, `Line`, `FunctionName`, `FunctionLine`, `Callee`, `How`, `Certainty`, `TargetFile`, `TargetFunction`, `TargetLine` |
| `CF_DataName` | 36 | `CF_DataName_ID`, `CF_Module_ID`, `Name`, `Kind`, `Of`, `File`, `Line`, `FunctionName`, `FunctionLine`, `Role`, `Certainty`, `Form`, `Gate`, `Stmt`, `TableName` |
| `CF_Witness` | 2,034 | `CF_Witness_ID`, `Name`, `App`, `ProvesLines`, `InFastTier` |
| `CF_WitnessProof` | 4,009 | `CF_WitnessProof_ID`, `CF_Witness_ID`, `CF_Module_ID`, `Name`, `WitnessFile`, `File`, `Rules`, `Strength` |
| `CF_EngineLiteral` | 109 | `CF_EngineLiteral_ID`, `CF_Module_ID`, `Name`, `File`, `Line`, `TableName`, `Shape`, `Class`, `Citation` |
| `CF_Answer` | 24 | `CF_Answer_ID`, `CF_Module_ID`, `Name`, `Fact`, `Role`, `Note`, `File`, `Line`, `FunctionName`, `FunctionLine`, `Source` |
| `CF_Fact` | 15 | `CF_Fact_ID`, `Name`, `App`, `Means`, `Owner`, `Status`, `ProducerCount`, `DerivesCount`, `Spec` |
| `CF_FactData` | 3 | `CF_FactData_ID`, `CF_Fact_ID`, `Name`, `Fact`, `TableName`, `ColumnName`, `WhereText`, `Means`, `Was`, `Owner`, `ProducerCount` |
| `CF_WitnessName` | 765 | `CF_WitnessName_ID`, `CF_Module_ID`, `CF_Witness_ID`, `Name`, `CitedIn`, `CitedLine`, `ResolvesTo` |
| `CF_TestNeed` | 116 | `CF_TestNeed_ID`, `Name`, `TestFile`, `Line`, `Kind`, `Needs`, `IsInTry` |
| `CF_Port` | 717 | `CF_Port_ID`, `CF_Module_ID`, `Name`, `File`, `Line`, `FunctionName`, `FunctionLine`, `Tie`, `JavaClass`, `JavaLine`, `JavaEndLine`, `JavaPath` |
| `CF_Says` | 8,866 | `CF_Says_ID`, `CF_Module_ID`, `Name`, `File`, `Line`, `FunctionName`, `FunctionLine`, `Kind`, `Text` |
| `CF_Concept` | 31 | `CF_Concept_ID`, `CF_Module_ID`, `Name`, `Concept`, `StageSeq`, `StageName`, `Kind`, `ItemName`, `WhereFile`, `Note`, `Source` |
| `CF_Meta` | 5 | `Name`, `Value` |
| `CF_Touch` | 37,802 | `What`, `Name`, `Mode`, `File`, `Line`, `FunctionName`, `FunctionLine`, `App` |
| `CF_FunctionKind` | 6,688 | `File`, `FunctionName`, `FunctionLine`, `App`, `WritesTables`, `ReadsTables`, `SetsFields`, `ReadsFields`, `Tags`, `Modules`, `Kind` |

`CF_Touch` and `CF_FunctionKind` are views: they hold no rows of their own. `CF_Touch` joins four tables (`CF_TableAccess`, `CF_FieldAccess`, `CF_TagSite`,
`CF_GlobalUse`), and `CF_FunctionKind` counts it per function. A column ending in `_ID` is a key, named the iDempiere way: `CF_Module_ID` points at
`CF_Module`. `FunctionLine` tells two functions of one name in a file apart. Code outside every named function has the function name `(top level)`.
`CF_Table` holds the 429 tables plus 60 stand-in rows: names built at run time, and `(none)` for statements that name no table.

---

## 3. The coded values, and how sure a row is

A coded value is written by the generator, never by hand. This table covers statements and files:

| Column | Value | Meaning |
|---|---|---|
| `Mode` | `R` | the statement reads the table (`SELECT … FROM`, a `JOIN`) |
| | `W` | the statement changes its rows (`INSERT`, `UPDATE`, `DELETE`, `REPLACE`) |
| | `DDL` | the statement changes the table itself (`CREATE`, `ALTER`, `DROP`, an index on it) |
| `Certainty` | `EXACT` | SQLite prepared the statement on a real schema and named the same tables |
| | `PARTIAL` | the same, with a run-time fragment left out to prepare it; the fragment may add tables |
| | `DYNAMIC` | the table's name is built while the program runs; listed, never guessed |
| | `UNKNOWN` | the tables were read from the text only; SQLite could not prepare it here (`Why` says why) |
| | `DIFF` | SQLite and the reader disagree; the build's witness fails on any such row |
| `Why` (only when `UNKNOWN`) | `no_table` | no reference database on this machine has that table |
| | `no_column` | the table is known, a column the statement names is not |
| | `column_count` | an `INSERT … VALUES` with a number of values that fits no known shape of the table |
| | `syntax` | SQLite cannot parse it once the run-time parts are taken out |
| | `ambiguous_column` | a column name that two joined tables both have, used without its table |
| | `no_function` / `no_module` / `other` | an SQL function or module this SQLite build lacks; anything else |
| `Kind` (of a table) | `table` / `view` | found in a reference database or made by the code's own `CREATE` |
| | `run-time name` | stands for names built while the program runs (shown as `${}`) |
| | `none` | a statement that names no table at all |
| | empty | named in code, in no reference database here |
| `IsInManifest` | `Y` / `N` | the file is listed in its app's `modules.json`, or not |
| `LoadMode` | `boot` / `lazy` / empty | loaded at start-up, on first use, or not in the manifest |

**A call** (`CF_Call`):

| `How` | the call | `Certainty` |
|---|---|---|
| `same file` | `helper()`, a function visible from the call by scope | `EXACT` |
| `module` | `ModelTrade.post()`, a member of a published module | `EXACT`, or `AMBIGUOUS` |
| `shared object` | `A.markDirty()`, where `A.markDirty` is set to a function | `EXACT`, or `AMBIGUOUS` when several files set it |
| `this` | `this.m()`, matched by name in the same file | `PROBABLE`, or `AMBIGUOUS` |
| `global function` | a top-level function of another file of the app | `PROBABLE`, or `AMBIGUOUS` |

`AMBIGUOUS` means 2 to 4 candidates, one row each. About one call in four gets a row. The rest are not followed: a method of an object (`list.push`,
`Math.abs`), a parameter or variable that holds a function, a built-in, a chained callee. So an empty `@callers` means "no call the text proves", never
"nobody calls it": a function handed over as a value or wired to an event has no row. In VS Code: **Code Facts: Who calls the function under the cursor**.

**The other coded columns:**

| Column | Value | Meaning |
|---|---|---|
| `CF_Field.Kind` | `field` / `read, no writer found` | some code sets it / no writer was found (a phantom) |
| `CF_GlobalUse.Via` | a name, or empty | the local name the file uses for that module (`var P = …`), or none |
| `CF_Witness.InFastTier` | `Y` / `N` | listed in `tests/ci_fast_tier.json`, the witnesses CI runs on every pull request, or not |
| `CF_DataName.Gate` | `1` / `0` | the name is one of a filter's whole list of what passes, so every other name of that kind is dropped there / not such a list |
| `CF_Touch.Mode` | `P` | a `§` tag is printed (the other values are those of the table it comes from) |

**`Certainty` is used by four tables.** The word means how the row was proved, so the values differ (rows, measured 2026-12-22):

| Table | `EXACT` | Less than exact |
|---|---|---|
| `CF_TableAccess` | 4,431 | `PARTIAL` 139 · `DYNAMIC` 391 · `UNKNOWN` 552 · `DIFF` 0 |
| `CF_FieldAccess` | 18,025 | `PROBABLE` 1,346 · `TEXT` 29 |
| `CF_Call` | 43,947 | `PROBABLE` 982 · `AMBIGUOUS` 1,183 |
| `CF_DataName` | 22 | `PARTIAL` 9 |

**`Role` in `CF_Answer`.** `owner`: the one implementation others should call. `asks`: takes the owner's answer and uses its own rule only when the
owner has none. `states`: holds the value the source file states. `derives`: computes the fact on its own; the note says why it cannot ask the owner.
`listed`: named by the fact's line, no tag in the code. The ratchet `facts_derived_independently` counts the `derives` tags; it is reported, not gating.

**The tag.** `@answers {role} <fact>[ — <note>]`, on one line of a `/** … */` block that directly precedes a named function. The fact is plain
lower-case words, the same in every tag. The tag is read from the parser's comment list, so one inside a string is no tag. A tag that cannot be read
(unknown role, no function below it) is printed with its reason (`§CODE_DICT_ANSWERS_BAD`), never dropped.

**What `CF_Says` reads, and what it leaves.** A file's header is its first comment that is not a licence line, with the comment lines directly under
it (six lines at most). A function's comment is the block that ends on the line above the function (or a comment at the end of a one-line
function): the same tie rule as `CF_Port`'s `above` and `beside`, one implementation (`scripts/lib/ports.js` `ties`). A comment in the middle of a
function, one with a blank line under it, and one beside a plain variable are not read. A comment inside a string is not a comment: the parser says so.

**`layer`, and `Class` in `CF_EngineLiteral`.** The engine is whatever `erp/modules.json` declares `"layer": "engine"`; a page declares it on its
`inline` rows, and then all its inline scripts are read. `layer` is one of `engine`, `model`, `callout`, `process`, `overlay`, `plugin`, `dev`: what the
file IS. A row without it is counted (`layer_undeclared=`), never refused. A literal is a row when it equals a table name of the started ERP's
dictionary and is compared (`===`, `==`, `!==`, `!=`, `case`) or listed (two or more in an array, or as keys of one object). `Class` is
`legacy_hardcode` when the line carries `// LEGACY: <Class>.java:<line>`, `ours` when it carries `// OURS: <why>`, else `uncited`.

**A concept file.** Any tracked file named `concepts.json` of the shape `{stages: {n: name}, rows: [{concept, stage, kind, name, where, note}]}` is
read: a file declares itself by its name and shape, and no lane's path is written into the tool. A row without `concept`, `stage`, `kind` or `name`
is printed (`§CODE_DICT_CONCEPTS_BAD`), never dropped; a row of kind `none` says that a stage has nothing for the concept and needs no name. A
table row's writers are not copied into `CF_Concept`: `q @concept` and `q @concepts-of` join `CF_TableAccess` when asked.

---

## 4. How the generator reads the code

**The principle: two readers that must agree.** A small tokenizer names the tables of a statement from its text. SQLite itself is then asked the same
question. A row is `EXACT` only when both say the same.

1. **Which files.** Every tracked `.js` / `.mjs` file of the three apps and of `common/` (the fourth app, since bim-ootb #4316), without tests, bundled
   libraries, locales and `*.min.js`. A file in a `lib/` folder is bundled code unless its entry in `<app>/modules.json` names an **owner**: then it is ours and
   is read (`viewer/lib/room_walker.js`, `level_deriver.js`, `mp4_mux.js`; bim-ootb #4328). The owner is taken from the file's own header, never typed into the list.
2. **Parse.** The parser `espree` reads each file. Comments are not code, and a table name inside a quoted value is not read as a table.
3. **Find the statements.** Each string, template or `+` chain that starts like an SQL statement. A part filled in at run time (`${…}`) is marked as such.
4. **Name the tables.** The tokenizer gives each table and its mode, `R`, `W` or `DDL`. When the table's own name is a run-time part, the row is `DYNAMIC` and
   SQLite is not asked.
5. **Ask SQLite.** The statement is prepared with `EXPLAIN`, never run, on reference schemas: the building databases and the apps' own small databases
   found on your machine, **the ERP's own database as the app starts it** (the started kernel is asked for its tables: the seed `erp/ad_seed.db`, its patch file and the boot overlays, 897 tables and views where the seed file alone has 402; when the kernel cannot start, the seed file answers and the `§CODE_DICT_REF` line says so), and every table the code itself creates. The first schema that accepts it judges it. `EXPLAIN` lists which tables SQLite would
   open for reading and for writing.
6. **Compare.** The same tables: `EXACT`, or `PARTIAL` when a run-time fragment had to be left out. Different: `DIFF`. Not accepted by any schema: `UNKNOWN`, with
   the reason in `Why`. For a `CREATE` / `ALTER` / `DROP`, SQLite only confirms that the statement is sound; the tokenizer names the table.

An SQL function the app registers itself (`to_char`, `invoiceopen` …) gets a stand-in, so its statement can still be prepared.

**The result, measured 2026-12-22:**

| | |
|---|---|
| Files read | 961 |
| Statements | 4,661 |
| Judged by SQLite, all the same as SQLite | 3,852 (3,755 exact, 97 partial) |
| Table name built at run time (`DYNAMIC`) | 360 |
| Not judged (`UNKNOWN`) | 449 |
| Tables | 442 |
| Named functions | 21,159 |

The number of `UNKNOWN` statements depends on which building databases your machine holds. The writers contract does not: it uses the tokenizer's names.

**Fields, tags, modules, steps.** The same parse gives the rest. The shared object's fields come from the field index, one implementation for the editor and the
dictionary, and each site is judged by the declaration it stands under. A step holds a touch when it is the smallest step around that place.

**How a module's local name is tied** (`CF_GlobalUse.Via`). A file often gives a module a short name (`var P = Dxf2Prep`). The use `P.x` is tied to that module
only by the **declaration** of `P`: every value it is given must be that one module (its name, `<root>.NAME`, a `require` of the file that publishes it, or one of
those behind `&&`, `||` or `?:` with an empty other side). A name the parse cannot tie stays untied; it is never matched by a same name elsewhere in the file. Before
this rule (bim-ootb #4328) a file-wide name match made more than a thousand wrong rows, and the editor offered members a module does not have: `CF_GlobalUse`
went from 4,387 rows to 2,785, with 0 wrong of the 1,617 tied through a local name (`scripts/tests/witness_code_dict_globals.js`).

**Names of property sets** (`CF_DataName`). A name counts only when it stands as a literal in one of these forms: SQL (`pset = '…'`, `pset IN (…)`), a comparison with a
variable that looks like a set or property name, a list of such names, or an `IFCPROPERTYSET` literal.

**The index looks after itself.** The committed `internal/APP_SURFACE.md` is only a snapshot: about two merges in three move its line
numbers (26 of 39, measured 2026-11-13). Code Facts runs the generator into VS Code's own storage folder when it starts, and again when
a lookup misses after you saved a file. One run takes about 4 seconds in the background. It never writes inside the repo, so there is
nothing to commit and nothing to conflict on. **Do not regenerate and commit `APP_SURFACE.md` in an unrelated PR** for Code Facts' sake.

---

## 5. The writers contract

**The contract.** `viewer/questions.json`, `modeller/questions.json` and `erp/questions.json` list, per table, the files allowed to write it.
They were extracted from the code as it stood on 2026-12-19 and frozen. Check them with:

```
node devtools/code-facts/code-facts.js contract
```

It fails when a file that is not on a table's line starts writing that table, or when a new table has no line, and it prints the line to add. That
one-line edit is what a reviewer then sees. A table name built at run time is listed, not judged (the ERP's generic engine writes most tables
that way, on purpose).

**One line per table**, in `<app>/questions.json`:

```
{"question":"writes bom_tree","owners":["viewer/import_db_builder.js"]}
```

| You do | What happens |
|---|---|
| a new file writes a declared table | `contract` fails and prints the file and the table. So does CI, for each of the three apps and for `common/` |
| `code-facts advise <file> --fix`, or the editor's quick fix | the file is added to that table's line |
| `code-facts dict --declare` | every missing line and owner is added. It never removes one: a person removes |
| an owner no longer writes the table | it is listed as `stale`; that alone does not fail. An owner file that no longer exists does |

**One line per fact**, in the same file, judged by the same function:
`{"question":"answers storey floor level","means":"…","owner":"<file> <function>","owners":["<file>", …],"data":[{"column":"<table>.<column>","where":"…","means":"…","was":[{"until":"…","means":"…"}]}],"spec":"…"}`.
A tagged function in a file that is not on the line fails, and so does a second `{owner}`. A fact with no owner yet is listed as "owner undecided"; that does not fail.

Several declared writers on one table are allowed. Only an undeclared one is red. The witness is `scripts/tests/witness_table_contract.js` (W-TABLE-CONTRACT); the
editor's warning calls the same function, so the two cannot disagree.

---

## 6. The ratchets

**The idea.** A ratchet is a number that one of the repo's own commands prints, and that may move only one way. `code-facts ratchet` runs each command and compares it
with ONE baseline file, `devtools/code-facts/ratchets.json`.

| Field of a line | Meaning |
|---|---|
| `name`, `what` | what is counted |
| `how` | the command that prints it. One that starts `manual:` needs a browser run and is reported NOT MEASURED |
| `read` | the pattern that takes the number out of the command's output. `sum` adds every match; `ratio` makes a percentage of two |
| `value`, or `baseline` | the baseline here, or the file and key that already holds it |
| `direction`, `tolerance` | `down` may only fall, `up` may only rise; by how much it may wobble |
| `measured_at` | the commit it was measured on |
| `gate` | `true`: checked on every pull request |
| `why`, `accepted_at` | the reason and commit of a worse value somebody accepted |

A verdict is `SAME`, `BETTER` or `WORSE`. A command that prints no number is a FAIL, never a 0. `--write` moves a better value in, and never a worse one.

**The gated ones** say how much of the code the dictionary can read:

| Ratchet | Counts | Baseline (2026-12-30) |
|---|---|---|
| `app_surface_phantom` | fields of the shared object read somewhere, set nowhere | 133, down |
| `app_surface_untied` | files whose `A` / `APP` the parse cannot tie to the shared object | 0, down |
| `code_dict_parse_errors` | app files the dictionary cannot parse | 0, down |
| `code_dict_dynamic` | statements whose table name is built at run time | 431, down |
| `code_dict_handles` | distinct database handle names that SQL is called through | 257, down |
| `hand_written_row_saves` | row saves of the Viewer and the Modeller written by hand, not through the dictionary save | 102, down |
| `code_dict_calls_ambiguous` | calls that land on more than one function | 381, down |
| `functions_outlined_pct` | named functions with an outline, in percent | 95.78, up (tolerance 0.5) |
| `table_contract_undeclared` | table writers not declared | 0, down |
| `erp_engine_table_literals` | table names compared or listed in the ERP window engine's files | 109, down |
| `erp_engine_table_literals_uncited` | the same, on a line that carries neither `// LEGACY:` nor `// OURS:` | 109, down |

**The window engine names no table** (the AD-layer law as two numbers; both gate): `erp_engine_table_literals` and
`erp_engine_table_literals_uncited` may only fall. Adding a table name to a file of layer `engine` fails CI and names the line
(`code-facts q @engine-literals [<file>]` lists them). To classify a line that must stay, write `// LEGACY: <Class>.java:<line>` or `// OURS: <why>` on
the same line as the name. Where nothing can be judged the build prints `NOT_JUDGED` and the ratchet fails; it never reads 0.

**Two counts of names that prove nothing** (reported, not gating): `witness_names_unresolved` (a witness name cited in a file's header that no
witness here declares; one that lives in another repository counts too) and `tests_that_cannot_start` (a test that requires or reads a file that is
not in the tree). `code-facts q @unproven --limit 0` lists both. To lower the first, write the name at the head of the witness that proves the file,
or take it out of the file's header; to lower the second, point the test at the file's new place, or delete the test.

The others (start-up bytes, memory, file length, vendored copies …) are measured locally and
do not stop a pull request. All of them on one page:
`code-facts ratchet --scorecard` ([Developer Guide §9.2](DeveloperGuide.md#92-changes-that-break-speed-or-memory)). What to do about a WORSE:
[JASAD Developer Guide §5.4](JASADDeveloperGuide.md#54-when-the-gate-says-worse).

---

## 7. The where-used chain

An editor follows names. Our code is coupled through tables and the shared object's fields: two files that never call each other can meet in a table.
`code-facts impact <file> <function>` follows that chain over the dictionary's rows, one hop:

| Level | Row (`Kind`) | From |
|---|---|---|
| 0 | `function` | `CF_Function` |
| 1 | `writes table`, `sets field`: what this function changes | `CF_TableAccess`, `CF_FieldAccess` |
| 2 | `reads that table`, `reads that field`: every other function that reads it | the same two |
| 2 | `called by` | `CF_Call` |
| 3 | `proved by`: the witnesses of all those files, `PROVES` before `NAMES`, with their last verdict | `CF_WitnessProof`; the verdict is read live |
| 3 | `reaches users as`: at start-up, on first use, or not in the manifest | `CF_Module` |

- What the function only READS is not followed, and neither are the readers of readers.
- A name with more than 40 reader functions is one summary row; `--all` lists them.
- A table name built at run time is shown and not followed.
- `impact --changed` takes the functions whose lines differ from `origin/main` and joins their `proved by` rows. It runs nothing, and it refuses a
  dictionary older than the change.

### 7.1 What a change broke, and what may be cut

*Arrives with bim-ootb #4268: `devtools/code-facts/fields.js` (`broken`, `unread`), `devtools/code-facts/comb.js` (`unread --reasons`, `--cut`). How to use them:
[JASAD Developer Guide §5.5](JASADDeveloperGuide.md#55-what-did-my-change-break) and [§5.6](JASADDeveloperGuide.md#56-clean-a-field-nobody-reads). They ask the field index
directly, so they need no built dictionary.*

- **The sites file.** The field index (`scripts/gen_app_surface.js`) can also write every place that sets or reads a field, with file, line and how sure it is
  (`APP_SITES.json`, asked for with `APPSURF_SITES=1`, only into a private folder). Both commands read that file. There is no second parser.
- **The base index, once per commit.** `broken` needs the same file for the base commit. It unpacks that commit's `.js`, `.mjs` and `.html` files with `git archive`,
  indexes them, and keeps the result in `~/.cache/bim_code_facts/sites/`. The key is the commit and the generator's own text, so a changed generator builds it
  again. The line says `base_index=built` or `kept`.
- **The own-write rule.** The index lists the place of a write as a read too. That place is not counted as a reader; if it were, no field would ever be unread.
- **App or test.** A file with `test`, `witness`, `probe`, `spike` or `poc` in its path is a test. A test that sets a field is not a writer, and one that reads it gives
  `TESTS-ONLY`, not `BROKEN`.
- **The classes.** `--reasons` checks in a fixed order and gives the first reason that holds:

| Class | The field stays because |
|---|---|
| `kept` | a line comment `// KEEP: <why>` stands on the line of one of its writes (bim-ootb #4279). Read by the parser, so a `//` inside a string is not a mark; the Detail is the reason |
| `KEEP with no reason` | the mark is there but empty: not kept, and not cut |
| `read by a test` | a test still reads it |
| `set in a page or a module file` | a write is not in a `.js` file |
| `fenced` · `skipped (--skip)` | the file is on the fences list, or you left it out |
| `a write the index does not tie exactly` | the write is not proved to be on the shared object |
| `named elsewhere in this repo` · `named in another repo` | the name stands somewhere else, in app code or in a page or data file, as `.name` or as a quoted word (`.md` and `.gen.json` files are not searched). A naming wholly inside a comment of a `.js` file does not count. In app code it can be a real read under a name the field index does not tie: a parameter that is handed the object (`function go(a) { a.x }`). A local the file itself gives the object (`var a = window.APP`, `A().x`) IS tied since bim-ootb #4294. Read the line before deciding |
| `named only by a test or a test's baseline` | besides its writes, every naming is in a test file or a test's recorded baseline: the test is the only reader, decide per test |
| `the write is inside a larger expression` · `the write is the whole body of an if or a loop` | taking it out would change something else |
| `a function nobody calls` · `the value comes from a call` | the value is more than a plain one: a person decides |
| `CUT` | none of the above |

- **Two counts that may only fall** (`devtools/code-facts/ratchets.json`, reported, not gating yet): `app_fields_set_never_read` reads `§UNREAD unexplained=`
  (the never-read fields less the kept ones; 288 on 2026-12-22, after the index began to tie a local name of the object: 29 fields the films read were on the list before), `app_functions_defined_twice` reads `§UNREAD defined_twice=` (a whole statement
  `X.name = function …` at a write the index ties exactly, in two files of one app; 6 on 2026-12-22).
- **The fences file.** `devtools/code-facts/fences.json` names the files the tool lists and never edits: `name`, `match` (a regular expression over the path) and
  `why`. Two today: the film family and the 4D schedule files. A fence is lifted by its owner, by removing its line in a reviewed pull request.
- **The cut.** Whole statements are removed and the file is parsed again; one that no longer parses is left as it was and counted as `refused`.

The witness is `devtools/code-facts/tests/witness_broken.js` (W-BROKEN).

### 7.2 The Application Dictionary, asked live

*Arrives with bim-ootb #4324: `devtools/code-facts/ad_ref.js`, the verb `ad`, seven saved questions. How to use them:
[JASAD Developer Guide §4.5](JASADDeveloperGuide.md#45-ask-the-business-dictionary).*

The Code Dictionary describes the CODE. The ERP's own Application Dictionary describes the BUSINESS: what a column is called, what its
reference holds, which rule narrows its picker, which callout or process is named on it, which windows show it. The tools join the two,
by one rule: **the Application Dictionary is asked, never copied.**

| Part | What it does |
|---|---|
| `ad_ref.js` `open()` | starts the headless kernel (`erp/ws_kernel.js` `load()`): the seed, its patch file and the boot overlays, the same database the page loads. About 2 to 5 seconds, once per process. `--ad <file>` asks another dictionary (a saved tenant) with the same code |
| `devtools/hover/erp_hover.js` `stackFor` | the ONE reader of what a column IS: its dictionary row, what its reference holds, and every layer of code registered on it, in the order it fires. The ERP page's hover and every answer here call it |
| `devtools/hover/erp_sites.js` | the registration lines (models, validators, callouts, processes), parsed fresh at each ask |
| `q` on the Code Dictionary | a `Query` on a table that is not a `CF_` table goes to the Application Dictionary; `AD.<name>(…)` are the questions that need both sides |

No `CF_` table and no generated file holds a row of the Application Dictionary. So a table, a column, a list value or a window staged later
answers at the next ask with no tool code and nothing rebuilt: the witness stages such rows into a scratch copy and asks.

**What a reference holds** is read as legacy reads it: a List or Button with a reference value gives the list's active values; a Table or
Search with a reference value gives the reference's table; a Table Direct, or a Search with no reference value, gives the column's name
without `_ID` (`MLookupFactory.java:812-823`), and only when the dictionary has a table of that name. Otherwise no target is named.

**Limits.**

| Limit | What you see instead |
|---|---|
| The two databases cannot be joined in one SQL statement (the repo's sql.js has no file system, so no `ATTACH`) | a question that needs both sides is one small function in `ad_ref.js`; a typed expression may still hold one `Query` on each |
| Rows a plugin stages in a browser session | not in the app's own answer: save the tenant and ask it with `--ad <file>` |
| `@unported` counts against the dictionary alone | a class that legacy's own jars lack is counted too (legacy refuses it as well); the summary row says "the dictionary names" |
| `@code-of-window`'s Reads and Writes are statements that NAME the table | the ERP's generic engine writes most tables by a name built at run time: those are `DYNAMIC` rows, not counted on a table |
| Inside VS Code | the hover, the completion and F12 on a column in a SQL string ask it (below); a saved question that names `AD` still says "ask it in a terminal" |
| `devtools/code-facts/tests/witness_cf_query.js` run with `CODE_FACTS_DICT` set | its `dict --app viewer` case writes that file: run it without the variable (it keeps its own temporary folder) |

The witness is `devtools/code-facts/tests/witness_ad_ref.js` (W-AD-REF): every list, table, table-direct and search column against hand
SQL; the staged rows; `@unported` against the engine's own count (`erp/ad_callout.js` `coverageScan`); two red controls.

**In the editor.** `devtools/code-facts/ad_editor.js` finds the place with the parser (the string, its `+` pieces, the statement's scopes and
aliases). The add-on cannot start the kernel (it has no dependencies), so it asks `code-facts ad <Table>[.<Column>] --json` in a child process and
keeps each answer per table and column until the window is reloaded. `codeFacts.adDatabase` (or `CODE_FACTS_AD`) asks a saved tenant file.
Limits: a hover never waits, so the dictionary part of a table or column appears from the second hover; completion and F12 wait, up to 60
seconds, and a child that never answers is killed and said; two children at most, the latest hover first; a file that does not parse offers
nothing; values are offered after `=`, `<>` and `!=` only, not inside `IN (…)`; outside SQL strings nothing is shown. The witness is
`devtools/code-facts/tests/witness_ad_editor.js` (W-AD-EDITOR): 40 real places against hand SQL, the add-on against the verb, a staged table
seen with nothing rebuilt, and "never waits" with its red control. It prints INCONCLUSIVE, not FAIL, when the Code Dictionary is older than
the tree: completion refuses a stale dictionary by design.

---

## 8. The dictionary save's engine

**State, 2026-12-22: merged (bim-ootb pull requests #4262 and #4267); a pilot on five Viewer tables.** How to call it:
[JASAD Developer Guide §6](JASADDeveloperGuide.md#6-saving-through-the-dictionary-a-pilot).

**Why.** Hand-written save statements, tests left out, measured 2026-12-22:

| App | Save statements | Tables | Files |
|---|---|---|---|
| Viewer | 225 | 47 | 36 |
| Modeller | 100 | 48 | 21 |
| ERP | 678 | 71 | 59 |

The apps also hold 4,195 read statements. Reads are free-form and are not in the dictionary save's scope.

**The design: one text builder, used twice.** `sqlOf(verb, table, columns, where)` returns the SQL text (`where`: the condition's columns, for an update only). The app calls it to run a save; the generator calls it to read one.
So, for a literal row, the dictionary judges exactly the statement the app will run.

| Decision | Reason |
|---|---|
| `common/dict_save.js` is one pure file: no page, no state, no fetch | it loads in the browser and in Node, so a witness runs the file that ships |
| A table or column name must be a plain identifier (`^[A-Za-z_][A-Za-z0-9_]*$`); anything else is a named error before any SQL runs | no text from a value can become SQL |
| Names are written without quotes | SQLite can silently take a quoted unknown name for a string; unquoted, it says there is no such column |
| Values are always bound (`?`), in the row's own key order | a value and its column cannot slip apart |
| `clear` is a separate verb | a forgotten `where` cannot empty a table |
| `questions.json` is not read at run time | that would cost a fetch at start-up. It is checked before a merge |

**How the dictionary reads a call:**

| In the call | The row |
|---|---|
| a literal table name and literal keys | judged by SQLite like any statement: `EXACT`, or `UNKNOWN` with `no_column` for a wrong name |
| a literal table, a row built elsewhere | the table and the writer are kept; the columns are a run-time part |
| a table name that is not a literal | `DYNAMIC` |

**How it was proved.** Each old statement was kept before it moved (`common/tests/dict_save_sites.json`), then the old statement and the new call were run side by side on
fresh databases: the same rows, and each value still goes to the same column. The dictionary reads each call as `EXACT`, and planted mistakes were caught. The witness's own
line (W-DICT-SAVE), as pull request #4267 records it:

```
§DICT_SAVE_W sites=12 files=3 tables=5 moved_proved=12/12 same_rows=12/12 binding_same=12/12 text_same=12/12 dict_exact=12/12 steps=54 calls_with_row=12/12 calls_in_dictionary=12/12 frozen_same_as_commit=12/12 hand_writes_left=0 contract=PASS(undeclared=0 lost=0) page_loads_engine=Y fixtures=5/5 verbs_proved=6/6 engine_bytes=5134 planted=8/8 red=7/7 verdict=PASS
```

**The three lists of `common/tests/dict_save_sites.json`** (written only by `scripts/dict_save_freeze.js`, a parse; never by hand):

| List | A row is | Written by | Judged by |
|---|---|---|---|
| `sites` | a save MOVED to the engine: its old statement and the source text of each value, as they stood at a commit | `<file>:<line>` before the move | `same_rows`, `binding_same`, `text_same`, `dict_exact` |
| `new` | a save WRITTEN NEW: the call's table, verb and column names (there is no old statement) | `--new <file>:<line>` | `runs` (the engine against the witness's own hand-written text for that verb, on the table's schema; a step must change the table) and `dict_exact` |
| `stays` | a hand-written save left beside a moved one, with its reason | `--stays "<reason>" <file>:<line>` | listed; it must still be in the tree |

Every engine call pairs with one row: a `new` row by file, function, table, verb and the call's own column names; a `sites` row as the n-th call of the same file,
function, table and verb. A call with no row, and a row with no call (`gone=`), both fail. `--new` refuses a move: when the same function at the base
(`git merge-base HEAD origin/main`) held a hand-written save of that table and the tree no longer does. Since bim-ootb #4278 the witness is a step of CI's `fast-checks`.

**The runs of a prepared statement** (bim-ootb #4293). For `st = db.prepare('…')` the values are at `st.run(…)`, so the freeze reads every run of a statement that is kept in a
plain variable, set once, and only run:

| The run is written | The row keeps | |
|---|---|---|
| `st.run([a, b])` | `args` | one array literal |
| `st.run(a, b)` | `args`, `each: true` | two or more plain values, one by one (the IFC extractor's database handle binds an array as ONE value, so the form is part of the save) |
| the same statement run from several places | `args` = the first run, `more` = the later runs in source order | every run in the same form, each with as many values as the statement has `?` |

Refused, each with its reason: a spread among the values (`st.run(id, ...box)`), a single value that is not an array literal (a value, or an array of values: the parse
cannot tell), runs of two forms. `binding_same` judges the form and EVERY run: a value swapped at the second run of a statement fails it.

**What it is not.** It is not yet the way every save works: on 2026-12-22 it carries 117 saves of 26 files (the Viewer, the Modeller, the shared IFC extractor and its
command-line tool) into 49 tables, and 95 hand-written row saves are left (the ratchet `hand_written_row_saves`, which gates: a new hand-written row save fails CI). The
Modeller's page and its IFC-open worker load the engine; the IFC extractor takes it when it is called. It is not joined to the ERP, which has its own save path with ids, stamps and a journal
(`erp/ws_kernel.js`).

---

## 9. Honest limits

**What it cannot see.** SQL put together from pieces while the program runs; writes that never pass through SQL (geometry buffers, the shared
object's fields: for those use *Find All References* of [JASAD Developer Guide §3](JASADDeveloperGuide.md#3-code-facts-the-repos-own-vs-code-extension-and-terminal-command)). The numbers behind this section: `prompts/CODE_ARCHITECTURE_DESIGN.md` PART G.

| Limit | What you see instead |
|---|---|
| A table name built while the program runs | a `DYNAMIC` row, listed and not guessed. The ERP's generic engine writes most tables that way, on purpose |
| A statement no reference schema accepts | an `UNKNOWN` row with its reason |
| A table the page creates and the headless kernel does not (the context-help tables: 19 columns on the page, 12 headless) | the statement is judged on the headless kernel's table |
| A function passed as a value, or wired to an event | no row: "not proven", never "nobody calls it" |
| The body of an SQL trigger | the trigger's own table only |
| A property-set name built at run time, or passed to a helper such as `pset(db, guid, name)` | no row, and `q @pset-flow` says so |
| A condition inside an expression (`a && b()`, `x ? y : z`) | it stays in the text of its step |
| Code of another project | not supported: the tools name our three apps and assume our one shared object |

JASAD is a dictionary, a checker and a query language. It gives the map and the question language; forming the hypothesis stays with the person.

---

## 10. How to extend it

Open an issue first ([Developer Guide §10](DeveloperGuide.md#10-contributing-issue-first-then-a-pull-request)). Every addition brings its witness, with a case that must fail.

**A saved question.** Add a line to `devtools/code-facts/queries.json`: `name`, `what`, `example`, `query`. `$1` to `$9` are its arguments; they are put in as quoted strings,
never as code. For yourself only, use `code-facts new question`; in your own file your name wins over the repo's.

**A verb of the terminal command.**

1. Write the logic as ONE file beside `devtools/code-facts/code-facts.js` that returns rows with named columns. `impact.js` is a model to copy.
2. In `code-facts.js`, add its help row to `EXTRA` (or to `VERBS`, when the facts server answers it too), and its name under exactly one heading in `GROUPS`.
   W-CF-QUERY fails when a verb is in no group, or in two.
3. If VS Code should have it, the add-on's command calls the same file.

**A rule of `advise`.** Add a row to `RULES` in `devtools/code-facts/advise.js`: `name`, `severity`, `on`, `ci`. A `Warning` is only for what CI would fail. A rule that fires on more
than 3 % of files is off by default; W-ADVISE counts it.

**A shape the generator does not read.** Teach `scripts/gen_code_dict.js` the shape in the same pull request that first uses it, and say so in the text. The pattern to follow
is the dictionary save ([§8](#8-the-dictionary-saves-engine)): the call becomes a statement, and the existing judge does the rest.

**A ratchet.** Add a line to `ratchets.json` ([§6](#6-the-ratchets)) whose `how` is a command that already prints the number. Never invent a ceiling: the first value is the one
measured on that commit.

**What a table means on the touch panel.** Add a line to `devtools/code-facts/light_model.json`, kept by hand.

---

## 11. The SDK: the repository itself, no separate download

**State, 2026-12-22: decided, not yet proved by its own check.** An earlier plan packed a `jasad-sdk-<version>.zip`. It was withdrawn the same day: the zip would
have been small (about 2 MB; 5.5 MB with the course book), but everything in it already has a home, so a link is enough.

| Part of the SDK | Where it already is |
|---|---|
| the terminal command and its files | the repository: `devtools/code-facts/` and the 34 files it loads (0.33 MB) |
| its libraries (`espree`, `acorn`, `acorn-jsx`, `eslint-visitor-keys`, `sql.js`) | fetched by the one set-up command, `node scripts/setup.js` ([Developer Guide §3](DeveloperGuide.md#3-start-from-scratch-download-run-set-up-vs-code)) |
| the VS Code add-on | `devtools/vscode/code-facts/`; packed as `code-facts-0.1.0.vsix` (82,926 bytes) on the releases page |
| sample data | `devtools/code-facts/starter/` |
| the witness kit | `witness_kit/` |
| the save engine | `common/dict_save.js` ([§8](#8-the-dictionary-saves-engine)), merged 2026-12-22 |
| the guides and the course | this site |
| the source of a release | GitHub attaches it to every release by itself |

**Not a download:** the built dictionary ([JASAD Developer Guide §8](JASADDeveloperGuide.md#8-download) says why).

**What is still to do:**

| Step | What | State |
|---|---|---|
| 1 | a check that a FRESH copy of the repository plus the one set-up command gives working tools, borrowing nothing from the developer's own machine | planned |
| 2 | each release carries a short JASAD section that links to the parts above and says why JASAD exists | merged (`JASAD.md`, bim-ootb pull request #4264): it starts with the next release |
| not planned yet | JASAD on another JavaScript codebase | only when an outside developer asks |
