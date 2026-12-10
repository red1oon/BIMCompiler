#!/usr/bin/env python3
# ⚠ DO NOT REMOVE — Scope: prompts/FILM_SHOULDERS_OF_GIANTS.md §SCRIPT v1 ("On the Shoulders of Giants — how a building fits in a browser tab").
# Writes cues_v1.json for voice.py/train.py. Every voiced line traces to a spec row (G*, O*, R*, B*, L*, C1–C5); EVERY measured number comes from
# figures.M (= logs/measure.log) — none is typed here. Respellings live in pron only; subtitles keep the written form. Read the §CUES line after a run.
import json, os
from figures import M, words, about_times
P = os.path.expanduser('~/Videos/film_assets/shoulders_giants/')
OFFW, GREY = '#F3EEE8', '#8a94a6'
DSHORT = '10 Dec 2026' if M['date'] == '2026-12-10' else M['date']
def s(x): return 'under two' if x < 2 else words(round(x))          # seconds, spoken
def video(p, ss=0, t=None): return {'type': 'video', 'path': p, 'ss': ss, 't': t}
def text(lines): return {'type': 'text', 'lines': lines}
PRON = {'SQLite': 'S. Q. Lite', 'IFC': 'I. F. C.', 'IfcOpenShell': 'I. F. C. Open Shell', 'IfcGit': 'I. F. C. Git', 'web-ifc': 'web I. F. C.',
        'BIMserver': 'BIM server', 'BIMRL': 'BIM R. L.', 'iModel': 'eye model', 'URDF': 'U. R. D. F.', 'GlobalId': 'Global I. D.',
        'SHA-256': 'shah two fifty-six', 'phiresky': 'fie-resky', 'Orlicky': 'Orlickey', 'Hooke': 'Hook', 'buildingSMART': 'building smart',
        'R-tree': 'R tree', 'WebAssembly': 'Web Assembly', 'Ink and Switch': 'Ink and Switch'}
PL, SH, R3 = M['placed'], M['shapes'], M['ratio']
REC = f'recorded {DSHORT} on one laptop GPU (RTX 4060), local static server'
cards = [
 dict(kicker='1676  ·  ISAAC NEWTON', headline='to Robert Hooke', hold=2.0, media=video(P + 'p_quote.mp4'),
      source='letter of 5 Feb 1675 (Old Style) = 15 Feb 1676 · as given on Wikiquote (the facsimile page was not reachable)',
      say=['F: In 1676, Isaac Newton wrote to Robert Hooke: if I have seen further, it is by standing on the shoulders of giants.']),
 dict(kicker='BIM-OOTB  ·  A SHORT FILM', headline='', source='', hold=2.0, media=video(P + 'p_title.mp4'),
      say=['M: None of this is ours alone.', 'M: This is how a whole building fits in a browser tab, and whose shoulders it stands on.']),
 dict(kicker='A HOSPITAL', headline=f'{PL:,} placed things', source=f'Hospital_extracted.db, measured {DSHORT} · {REC}', media=video(P + 'c2.mp4', ss=28.0),
      say=['F: How big is a building?', f'M: This hospital is {words(PL)} things, each with a shape: walls, pipes, valves, lights.',
           'M: For decades, a model like this lived on a server.']),
 dict(kicker='THE GIANTS  ·  I', headline='the database years', media=video(P + 'p_climb1.mp4'),
      source='BIMserver (Beetz et al., c. 2010, papers via search) · BIMRL (Solihin et al., 2017) · buildingSMART forum threads 1883, 1524 (2019) · Ink & Switch, Local-first software (2019)',
      say=['M: Look at who came before.', 'M: Around 2010, BIMserver kept building models on a server, with a revision for every object.',
           'M: In 2017, BIMRL put IFC into a relational database, to check building rules.',
           'M: In 2019, on the buildingSMART forum, people asked for IFC in SQLite. The same year, Ink and Switch wrote the local-first essay: your data on your own device, the network optional.']),
 dict(kicker='THE GIANTS  ·  II', headline='the browser years', media=video(P + 'p_climb2.mp4'),
      source='phiresky, sql.js-httpvfs (17 Apr 2021) · IfcOpenShell git log, Dion Moult (Jun 2023) · Bonsai IfcGit + ifcmerge (2022–23) · web-ifc / That Open Company · itwinjs.org (iModel)',
      say=['M: In 2021, phiresky ran SQLite, compiled to WebAssembly, against a database on plain web hosting. No server at all. His code ships inside ours.',
           'M: In 2023, Dion Moult put IFC into SQLite in IfcOpenShell, in the open. And IfcGit brought history and branches to IFC files.',
           'M: web-ifc reads IFC in the browser through WebAssembly. Our extractor is built on it.',
           'M: And Bentley\'s iModel is a building model that is a SQLite file, with a chained history. Our closest relative.']),
 dict(kicker='THE GROUND  ·  PWA + WASM', headline='two ideas from the web itself', media=video(os.path.expanduser('~/Videos/film_assets/holy_grail/p_pwa_timeline.mp4')),
      source='timeline from our film “Finding the Holy Grail of ERP” · W3C, Mozilla, SQLite and NIST pages (rows T1–T5, A6)',
      say=['M: Under all of it lie two ideas from the web itself.', 'M: An app you install from a web page, that works offline. And WebAssembly: compiled code, running in the page.']),
 dict(kicker='21 OCT 2025  ·  I WALKED IN', headline='a fork, and a paper', media=video(P + 'p_walkin.mp4'),
      source='github.com/red1oon/IfcOpenShell branch feature/IFC4_DB, first commit 2025-10-21 · Spatial Compilation paper, priority date 2026-03-30',
      say=['M: I walked in on the twenty-first of October 2025, with a fork of IfcOpenShell: a SQLite R-tree, to find things across models in space.',
           'M: On the thirtieth of March 2026, I dated a paper on compiling a building back from a recipe.']),
 dict(kicker=f'RECORDED {DSHORT.upper()}  ·  IFC INTO THE TAB', headline=f'{M["ifc_mb"]:.0f} MB → SQLite in {M["c1_saved_s"]:.0f} s',
      source=f'{REC} · shown at 2× speed · this IFC gives {M["c1_el"]:,} elements (another extraction than the hospital above) · cap_c1.log',
      media=video(P + 'c1_2x.mp4'),
      say=['M: Step one: the IFC file goes into the tab. One extractor, built on web-ifc, runs the same in Node and in the browser.',
           f'M: This hospital file is {words(round(M["ifc_mb"]))} megabytes. It became SQLite inside the tab in {s(M["c1_saved_s"])} seconds, on a laptop.',
           'F: Where does it live after that?', 'M: In the browser\'s own storage. Nothing went to a server.']),
 dict(kicker='THE LAYOUT', headline='one key everywhere: the IFC GlobalId', media=video(P + 'p_layout.mp4'),
      source='sqlite3 .schema of Duplex_extracted.db / Hospital_extracted.db · scripts/ifc_extract_core.js',
      say=['M: Inside the file, every element is keyed by its IFC GlobalId.', 'M: One table says what it is. One says where it is. One points to its shape.',
           'M: And the shapes live once, in a table of their own. Storeys and rooms are a tree beside them.']),
 dict(kicker='ONE SHAPE, MANY PLACES', headline=f'{PL:,} things · {SH:,} shapes', media=video(P + 'p_mesh.mp4'),
      source=f'measured {DSHORT}: element_instances, distinct geometry_hash (Hospital_extracted.db) · hash = FNV-1a at extraction · THREE.InstancedMesh',
      say=[f'M: Every shape is hashed when it is extracted. So {words(PL)} things share {words(SH)} shapes: {about_times(R3)} times fewer.',
           'F: So a valve used again and again…', 'M: is stored once, and drawn as many times as it is needed.']),
 dict(kicker='WHERE THE BYTES ARE', headline='the small part first', media=video(P + 'p_bytes.mp4'),
      source=f'measured {DSHORT}: file size and sum of geometry blobs (Hospital_extracted.db) · viewer/streaming.js load order (§S260b, sorted by camera distance)',
      say=[f'M: Most of the weight is shape: {words(round(M["geo_mb"]))} of {words(round(M["file_mb"]))} megabytes.',
           'M: So the tab takes the small part first: what each thing is, and a box for it. The shapes come after, the nearest first.']),
 dict(kicker=f'RECORDED {DSHORT.upper()}  ·  OPENING THE HOSPITAL', headline=f'boxes {M["boxes_s"]:.0f} s · every mesh {M["all_s"]:.0f} s',
      source=f'{REC}, cold cache · shown at 1.3× speed · §LOAD_TO_INTERACTIVE + §C2_WHEEL (cap_c2.log)', media=video(P + 'c2_load.mp4'),
      say=[f'M: Measured today, on one laptop: the panels are ready in {s(M["meta_s"])} seconds, every box is on screen in about {s(M["boxes_s"])}, every mesh in about {s(M["all_s"])}.',
           'F: And while it loads?', f'M: Honestly, the tab answers slowly until the last mesh is in. One zoom step took {about_times(M["lag_max"])} seconds. That one is ours to fix.']),
 dict(kicker='ONE FILE', headline='three kinds of record', media=video(P + 'p_records.mp4'),
      source='erp/kernel_ops.js · erp/erp_signer.js (non-extractable key) · schedule_author.js:3635 · cinema_path_editor.js:1301 · nf_ui_history.js:369',
      say=['M: It all stays in a single SQLite file, with three kinds of record.',
           'M: Edits go on a signed log: each row chained to the last by a SHA-256 hash, and signed with a key that never leaves the browser.',
           'M: The schedule keeps its own tables. And looking around, a section, a search, goes to a read-only view log.']),
 dict(kicker=f'RECORDED {DSHORT.upper()}  ·  AN EDIT', headline='and its undo', source=f'{REC} · Duplex · kernel_ops row read back before and after (cap_c3.log, §C3_VERDICT {M["c3"]})',
      media=video(P + 'c3.mp4', ss=6.0),
      say=['M: Here I drag a grid line. The furniture follows, and the whole move becomes one signed row.',
           'M: Undo does not delete it. It marks the row undone, and the history keeps it.']),
 dict(kicker=f'RECORDED {DSHORT.upper()}  ·  SECTION CUT', headline='a view, not an edit', source=f'{REC} · shown at 1.6× speed · viewer/tools.js clipping planes · cap_c45.log',
      media=video(P + 'c4_cut.mp4'),
      say=['M: A section cut is a view, not an edit.', 'M: The graphics card clips the model, here in the tab, and nothing is written.', 'M: Down through the floors, then straight across the building.']),
 dict(kicker=f'RECORDED {DSHORT.upper()}  ·  FIND', headline=f'one valve among {PL:,}', source=f'{REC} · §NAV_FIND_SELECT (cap_c45.log)',
      media=video(P + 'c45.mp4', ss=49.3),
      say=['F: And finding one thing?', f'M: Search for a plug valve: {words(M["c5_hits"])} found. Pick one, and the camera flies to it, with what it is and what it costs.']),
 dict(kicker='THE RECIPE', headline='a building as a bill of materials', media=video(P + 'p_recipe.mp4'),
      source='CLAUDE.md §BOM PRINCIPLE · docs/SpatialCompilationPaper.md L50–108 (its own claim) · Orlicky, Material Requirements Planning (McGraw-Hill 1975) via Wikipedia',
      say=['M: In the Modeller, a building is a recipe: a bill of materials. A building has floors, a floor has rooms, a room has furniture, each with a quantity.',
           'M: What our paper adds is where each child goes: its offset from the parent. Then the building is compiled back, and checked element by element against the original.',
           'F: Whose idea was the recipe?', 'M: Joseph Orlicky\'s, in 1975: material requirements planning. And a tree of transforms is how robots are described, in URDF. We put the place into the recipe.']),
 dict(kicker='SIDE BY SIDE', headline='what others did first', media=video(P + 'p_matrix.mp4'),
      source='cells only from the source rows of this film · ? = not found in one search pass, 10 Dec 2026 · not proof of absence',
      say=['M: Side by side, almost every column was done first by someone else.',
           'M: Range reads came from phiresky, and we have not switched them on yet. What may be different is having all of it in one file, in one tab, with no server.',
           'M: We found no equal in one search pass. That is not proof there is none.']),
 dict(kicker='WHAT BIT US', headline='and what is still open', media=video(P + 'p_limits.mp4'),
      source='docs/BrowserScaleBenchmark.md (6 Oct 2026, 3 buildings, indicative) · prompts/MOBILE_PERF.md WO-6, bim-ootb #3526 · cap_c2.log',
      say=['M: What bit us. Memory, not drawing, is the wall. Our biggest model, a road and a bridge, peaks between three and four gigabytes.',
           f'M: On phones, we cut the start-up code from nearly ten megabytes to just under five. The target is three. Not met.',
           'M: The tab is busy while shapes stream. And range reads, which would help, are still switched off.']),
 dict(kicker='IF WE SEE FURTHER', headline='', source='after Newton, 1676', hold=3.0, media=video(P + 'p_close.mp4'),
      say=['M: If we see further, it is because of them.', 'M: Now it is your turn.']),
 dict(kicker='CREDITS', headline='The giants, and the sources', hold=9.0,
      source='Voices: Kokoro (synthetic) · Words: Redhuan D. Oon · captures on one laptop GPU, 10 Dec 2026',
      media=text([['Isaac Newton, letter to Robert Hooke (1676), via Wikiquote · Bernard of Chartres, via John of Salisbury', 22, OFFW],
                  ['BIMserver (Beetz et al.) · BIMRL (Solihin et al.) · buildingSMART forum · Ink & Switch, Local-first software', 22, OFFW],
                  ['phiresky, sql.js-httpvfs · Dion Moult, IfcOpenShell / Bonsai · IfcGit, Bruno Postle (ifcmerge)', 22, OFFW],
                  ['That Open Company, web-ifc · Creoox, xeokit · Bentley, iTwin iModel · Autodesk APS · Speckle', 22, OFFW],
                  ['Joseph Orlicky, Material Requirements Planning (1975) · URDF · W3C, Mozilla, SQLite, NIST', 22, OFFW],
                  ['our logs: cap_c1–c5, measure.log · BrowserScaleBenchmark.md · MOBILE_PERF.md · Spatial Compilation paper', 22, GREY],
                  ['the two voices in this film are synthetic', 22, GREY]])),
]
for c in cards:
    if c.get('say'): c['pron'] = dict(PRON)
json.dump({'_note': 'generated by gen_cues.py — edit that, not this', 'cards': cards}, open(os.path.join(os.path.dirname(__file__) or '.', 'cues_v1.json'), 'w'), indent=1)
nw = sum(len(l.split(':', 1)[1].split()) for c in cards for l in c.get('say', []))
print(f'§CUES cards={len(cards)} voiced={sum(1 for c in cards if c.get("say"))} words={nw}')
