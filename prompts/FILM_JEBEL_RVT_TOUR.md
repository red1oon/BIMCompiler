# ⚠ DO NOT REMOVE — FILM "Jebel from Revit": brief and gates (owner 2026-12-19). Spec before any take. Read the log after every run.
SCOPE: one film, Jebel only, opened from its own .rvt files in the browser (owner: *"we be opening from rvts for Jebel if existing, not the ready DBs"*). The PJAM name may be shown, and the .rvt file names in the file chooser (owner 2026-12-19). No other team file, no site offsets. Films are never pushed; their scripts are. Split screen + real key sounds, voice after the return key (standing film rules). Record on Xvfb with `env -u DBUS_SESSION_BUS_ADDRESS`; no headless GPU beside the owner's live session; any bake only with the owner's go.

## Script (owner's order, verbatim intent)
1. Landing page → the Blank card → the three-dots pill tray → Open from folder → the Jebel .rvt file(s) chosen in the real file chooser (the wow beat for Revit users: the pick is shown, not skipped).
2. The new progress bar while the files read (bim-ootb #4108).
3. Zoom into the yellow card; the voice explains it in detail: a caution for a third-party reader, the classes it names come from a table measured once against Revit's own IFC export, filtered to the classes this file holds; not a list of faults found in this file.
4. A quick cross-section cut, up close on the canvas.
5. Time Machine: scrub the Gantt chart and the resource panel to show the build-up is coherent.
6. The 4D5D HTML report, through to its last page.
7. The Find panel BEFORE the walk (the walked items not listed) → the Modeller, Walk, up close → zoom out, Find selection of the walked items → the Find panel AFTER.

## Gates before the first take (each a measured § line, not a look)
| # | gate | state 2026-12-19 |
|---|---|---|
| G1 | the instrument running (`~/.cache/rvt_bridge/vault-target/release/rvt-vault`, `§VAULT_LISTEN port=47800`): every Jebel .rvt is over 100 MB | built, not running |
| G2 | which Jebel files the film opens, and does a multi-file open (merge) fit one tab | UNMEASURED (7 files, 118 MB to 1.1 GB; the 1.1 GB file alone: first open 168-229 s, reopen 34 s) |
| G3 | the walk generalises to Jebel | **NOT YET.** Measured on the architecture .rvt read by the pinned reader (`~/.cache/rvt_bridge/runs/jebel_walk/`): 97 Revit rooms, English names; 74 distinct labels, 31 typed; 86 spaces, 38 known (44 %) → below the room-only share (DISC_WALK_SCHEDULE_SOURCE §7), so the Terminal bands still run: ELEC 182 room / 2,736 provisional, PLB 33 / 1,824, ACMV 35 / 13, FP 40 / 78. Gaps: mosque and service words (prayer, ablution, courtyard, vestibule, circulation, electrical closet, services, security, waste, water tank, substation …) and **plurals** ("MALE TOILETS" untyped while TOILET is an alias: the word step has no plural rule — a code gap, DISC_WALK_SPACE_TYPE_WORDS) |
| G4 | walked items readable in Find | **BLOCKER:** exported as `IfcFlowTerminal` named `IfcFlowTerminal <n>`; the export has 0 storeys (W-WALKED-EXPORT-DB on the school, MODELLER_MASTER §RVT-SCHOOL-ELEC-WALK) |
| G5 | Time Machine / 4D5D on a .rvt-opened Jebel | UNMEASURED (no construction schedule in any .rvt, MODELLER_MASTER §RVT-4D5D-CENSUS: the generated schedule is what shows) |
| G6 | the yellow card wording for beat 3 | the box text is generic today; a per-file version (vs a Navisworks copy) is not built |
Order of work: G3 (words + plural, data first) → G4 (device name + class + storey at the IFC write) → G2 / G5 measured → script lines + take.
