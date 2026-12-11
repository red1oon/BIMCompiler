#!/usr/bin/env python3
# ⚠ DO NOT REMOVE — Scope: prompts/FILM_UNDER_THE_HOOD.md §SCRIPT v1 (film 8.2 "Under the Hood"). Writes cues_v1.json for voice.py/train.py.
# Every voiced line traces to a §ROWS row; EVERY number/date from figures.M / figures.D (= logs/sources.log) — none typed here.
# Respellings live in pron only (each card carries just the entries its lines use); subtitles keep the written form. Read the §CUES line after a run.
import json, os, re, datetime
from figures import M, D, words, about, dmy
P = os.path.expanduser('~/Videos/film_assets/under_the_hood/'); PD = os.path.expanduser('~/Videos/film_assets/under_the_hood_pd/')
OFFW, GREY = '#F3EEE8', '#8a94a6'
def video(p, ss=0, t=None): return {'type': 'video', 'path': p, 'ss': ss, 't': t}
def text(lines): return {'type': 'text', 'lines': lines}
PRON = {'SQLite': 'S. Q. Lite', 'OpLog': 'Op Log', 'R-tree': 'R tree', 'WebAssembly': 'Web Assembly'}   # whole-phrase keys only (voice.py replaces substrings)
def mon(d): return d.strftime('%-d %b %Y').upper()
TODAY = datetime.date.fromisoformat(M['date'])
ROUND_K = M['b1_obj'] // 1000 * 1000
cards = [
 dict(kicker='NOV 2026  ·  TERENCE TAO', headline='Conversations with Tyler, Ep. 296', media=video(PD + 'tao_insight.mp4'),
      source='conversationswithtyler.com/episodes/terence-tao (11 Nov 2026) · clip via a YouTube Short · words checked against the episode transcript',
      captions=[[0.05, 2.95, '…now we have these machines that can give us answers,'], [3.10, 6.30, 'but we have to really work much harder than normal'],
                [6.30, 9.05, 'to extract out the useful insights from them.']]),
 dict(kicker='BIM-OOTB  ·  A SHORT FILM', headline='', source='', hold=2.0, media=video(P + 'p_title.mp4'),
      say=['M: Machines that give answers, and the hard work of finding the insight.',
           'M: In part one, the model could not see, so it had to measure.',
           'M: Part two: it builds faster than we can read.', 'F: Then how do you understand what it built?', 'M: We read its instruments.']),
 dict(kicker=f'{mon(D["B1"])} – {mon(D["B2"])}  ·  WHY WE LEFT BLENDER', headline='one object per element', media=video(P + 'p_leave.mp4'),
      source=f'IfcOpenShell fork f410e32a1 ("{M["b1_obj"]:,} objects loaded in {M["b1_min"]} minutes") · bim-compiler 2bb9335ed (">{M["b2_obj"] // 1000}K objects hangs viewport") · Bonsai import_ifc.py',
      say=['M: Keeping the model in SQLite changed where it was stored, not how Blender showed it. Every element still became one Blender object.',
           f'M: {words(ROUND_K).capitalize()} objects took {about(M["b1_min"])} minutes to load. In April 2026, more than {words(M["b2_obj"])} objects hung the viewport.']),
 dict(kicker=f'{mon(D["B3"])}  ·  THE WAY OUT', headline='stop making an object per element', media=video(P + 'p_wayout.mp4'),
      source='bim-compiler 5c26801b3 · docs/internal/RTree.md ("zero Blender objects")',
      say=['F: So how do you get past that?',
           f'M: Stop making an object per element. Our R-tree viewer drew {"a million" if M["b3_mil"] == 1 else words(M["b3_mil"]) + " million"} elements as boxes, straight to the graphics card, with no Blender objects at all.',
           'M: Once drawing no longer needed Blender, nothing tied us to it.']),
 dict(kicker=f'{mon(D["H16"])}  ·  THE JUMP', headline='one page, two databases', media=video(P + 'p_jump.mp4'),
      source=f'bim-compiler 7a19d6e25 ("Single HTML viewer (Three.js + sql.js WASM) streams IFC geometry from SQLite BLOBs") · viewer/streaming.js:{M["s1_streaming"]} initSqlJs',
      say=[f'M: {words(M["b3_h16_days"]).capitalize()} days later, the viewer became one web page and two database files, read by SQLite compiled to WebAssembly.',
           'M: A database inside a web page. No install, no server.']),
 dict(kicker='THE SERVICE WORKER', headline='a link you can install', media=video(P + 'p_sw.mp4'),
      source=f'bim-ootb viewer/sw.js ("Network-first for .html/.js … Cache-first for heavy assets … DB files skip SW (IndexedDB handles them)") · CACHE_VERSION v{M["s2_ver"]} on {M["date"]}',
      say=['M: A small script, the service worker, sits between the page and the network.',
           "M: Code comes fresh, heavy files come from the cache, and the building stays in the browser's own database. That is what lets a link install like an app, and open offline.",
           f'M: Its version number read {M["s2_ver"]} on the day we made this. Forget to raise it, and an installed copy keeps serving yesterday\'s code.']),
 dict(kicker='NOV 2026  ·  ONE PROGRAM, A PHONE PROGRAM', headline='one rule in one file', media=video(P + 'p_phone.mp4'),
      source=f'bim-ootb viewer/modules.json ({M["s3_off"]} rows "phone": false) · scripts/phone_census.js · scripts/boot_weight.js · prompts/MOBILE_PERF.md',
      say=['M: The same page had to become a phone app. Not a second program: one rule in one file.',
           f'M: {words(M["s3_off"]).capitalize()} modules are marked: not on a phone. A census prints what a phone loads, and a scale weighs it.',
           f'M: Group by group, the scripts a phone starts with went from {M["s4_a"]} to {M["s4_b"]} megabytes.']),
 dict(kicker=f'{mon(D["S5a"])}  ·  LOAD IT LATER', headline='one loader', media=video(P + 'p_lazy.mp4'),
      source=f'bim-ootb #3499 ("ONE table-driven loader") · #3503 · viewer/main.js _LAZY: {len(M["s5_rows"])} rows on {M["date"]}',
      say=['M: Anything you may never use loads later, through one loader.',
           f'M: Its first row took the path editor off every start-up: {words(M["s5_kb"])} kilobytes. Every later move added a row, not a loader.',
           f'M: On the day we made this, it had {words(len(M["s5_rows"]))} rows, and still one loader.']),
 dict(kicker=f'{mon(D["S6"])}  ·  THE {M["s6_a"]}-SECOND FREEZE', headline='shaders in the background', media=video(P + 'p_freeze.mp4'),
      source=f'bim-ootb #3460: longest frozen task after the DB {M["s6_a"]} s → {M["s6_b"]} s (phone profile) · red control ?shaderasync=0 · §SHADER_ASYNC',
      say=[f'M: On a phone, the screen froze for {M["s6_a"]} seconds while the graphics card prepared its shaders.',
           f'M: Now they are prepared in the background, and the longest freeze is {M["s6_b"]} seconds.',
           'F: How do you know it was the fix that helped?',
           'M: One switch brings the old blocking path back. The witness runs both, and only the fix passes.']),
 dict(kicker=f'{mon(D["S7a"])}  ·  ONE OWNER', headline=f'{words(M["s7_copies"])} answers became one', media=video(P + 'p_owner.mp4'),
      source=f'bim-ootb viewer/config.js ("Was {M["s7_copies"]} local copies that disagreed") · #3458 · #3469 ("One generic change under A.sheets")',
      say=[f'M: The code asked "is this a phone?" in {words(M["s7_copies"])} places, and they disagreed. Now one owner answers, and everything reads it.',
           "M: Panels became bottom sheets in the browser's top layer, through one change in one place."]),
 dict(kicker=f'{mon(D["K1"])}  ·  THE LOG IS THE MODEL', headline='the Kernel OpLog', media=video(P + 'p_oplog.mp4'),
      source=f'docs/BIM_Modeller_OOTB.md ("The file is not the source of truth — the log is.", afed96c59) · bim-ootb erp/kernel_ops.js ({M["k1_lines"]:,} lines)',
      say=['M: Now, under the floor: the Kernel OpLog.',
           'M: Every click is a row in a log, and the building is what you get by replaying the rows. Undo is a flag, not a delete. Each row is chained to the one before it.',
           'M: SolidWorks has its feature tree, and Revit regenerates, so the idea is not new. What is new is the log as the storage itself, in a browser.']),
 dict(kicker=f'{mon(D["K2"])}  ·  A CHECK THAT COULD NOT FAIL', headline='trust: OK', media=video(P + 'p_tautology.mp4'),
      source=f'prompts/KERNEL_TIMEBOMB_AUDIT_2026-07-03.md ("The only integrity self-check is a tautology") · bim-ootb erp/erp_seam.js verify(), unchanged since {D["K3"].strftime("%-d %b %Y")}',
      say=['M: In July, an audit found the mystery. The log itself was sound. But its only self-check replayed the same log twice, and compared the two results.',
           'M: Same input, same answer, every time. So it said trust OK, however far the live data had drifted.',
           'F: The AI wrote a check that could not fail?',
           "M: Yes. Part one's lesson, one floor down: a witness must be able to say wrong."]),
 dict(kicker=f'{mon(TODAY)}  ·  THE FIX, IN FLIGHT', headline='replay once, compare with the live data', media=video(P + 'p_fix.mp4'),
      source=f'bim-ootb #3911 ({M["k4_state"]} on {M["date"]}) · §W-VERIFY-IMAGE checks={M["k4_checks"]} fail={M["k4_fail"]} red={M["k4_red"]} · firstDiff=items live {M["k4_live"]} rows vs replay {M["k4_replay"]}',
      say=['M: The fix replays the log once, and compares it with the live data. Its witness runs the old check as well, and catches it.',
           f'M: On its first run it found something real: {words(M["k4_live"])} rows written straight into the data, around the log.',
           'M: On the day we made this, the fix was still waiting to merge.' if M['k4_state'] == 'OPEN' else 'M: It merged before we made this.']),
 dict(kicker=f'{mon(D["R2"])}  ·  HOW IT WROTE IT', headline='a designer, builders, work orders', media=video(P + 'p_wrote.mp4'),
      source=f'prompts/MOBILE_PERF.md ▶ ROLES (owner, 28 Nov 2026) · bim-ootb #3526 WO-6 · §BOOT_WEIGHT eager_MB={M["r2_a"]} → {M["r2_b"]} · §W-PHONE-AXE R1 control detected',
      say=['M: How was all this written? One model designed: the architecture, and the work orders. Builder sessions took one order each.',
           'M: Every order went: spec, then a witness that can fail, with a red control, then code, then a pull request.',
           f'M: Work order six: {words(M["r2_files"])} files a phone never needs. Its witness removes the phone test, and checks that it then fails. The phone start shrank from {M["r2_a"]} to {M["r2_b"]} megabytes.']),
 dict(kicker='26–29 NOV 2026  ·  THE SPEED', headline=f'{M["v_prs"]} pull requests in four days', media=video(P + 'p_speed.mp4'),
      source=f'gh pr list -R red1oon/bim-ootb --state merged --search "merged:2026-11-26..2026-11-29", titles matching mobile|phone|WO-n · sources.log §S_SPEED',
      say=[f'M: The twenty-sixth to the twenty-ninth of November: {words(M["v_prs"])} mobile pull requests. {M["v_add"]:,} lines added, {M["v_del"]:,} removed, {words(M["v_wo"])} work orders.',
           'F: Could anyone read all that?', 'M: No. We read its instruments.']),
 dict(kicker='29 NOV 2026  ·  WHEN THE SCALE WAS BLIND', headline='the instruments must be read too', media=video(P + 'p_blind.mp4'),
      source=f'prompts/MOBILE_PERF.md, 29 Nov 2026: boot_weight.js counts <script src> tags only · ≈ {M["o1_low"]} MB too low · really fetched ≈ {M["o1_a"]} → ≈ {M["o1_b"]} MB · target ≤ {M["s4_t"]} MB not met',
      say=['M: And the instruments must be read too. The scale counted only script tags.',
           f'M: Six graphics files loaded another way were missed, so every figure was about {M["o1_low"]} megabytes too low. The savings were real; the totals were not. The designer found it, and wrote it down.',
           f'M: The {words(int(M["s4_t"]))} megabyte target is not met. And no reading has come from a real phone yet.']),
 dict(kicker='THE PATTERN', headline="fast is its part  ·  understanding is ours", media=video(P + 'p_close.mp4'), hold=3.0,
      source='§: every number in this film is a log line (scripts/film_under_the_hood/logs/sources.log)',
      say=["M: Fast is the AI's part. Understanding is ours.", 'M: The instruments make it possible.', 'M: Next: what goes back out.']),
 dict(kicker='CREDITS', headline='Sources', hold=9.0, source='Voices: Kokoro (synthetic) · Words: Redhuan D. Oon · every date and number: scripts/film_under_the_hood/logs/sources.log',
      media=text([['Terence Tao, Conversations with Tyler Ep. 296 (Mercatus Center, 2026) · third-party clip, via a YouTube Short', 20, OFFW],
                  ['our git history: IfcOpenShell fork, bim-compiler, bim-ootb (pull requests named on each card)', 20, OFFW],
                  ['prompts/MOBILE_PERF.md · prompts/KERNEL_TIMEBOMB_AUDIT_2026-07-03.md · docs/BIM_Modeller_OOTB.md', 20, OFFW],
                  ['drawings are illustrations of the mechanisms, not screenshots', 20, GREY],
                  ['the two voices in this film are synthetic', 20, GREY]])),
]
DIG = 'zero one two three four five six seven eight nine'.split()
def point(x): i, f = x.split('.'); return f'{words(int(i))} point {" ".join(DIG[int(c)] for c in f.rstrip("0") or "0")}'   # 5.6 -> "five point six" (ASR heard Kokoro's "5.6" as "five, six")
for c in cards:
    if c.get('say'):
        c['pron'] = {k: v for k, v in PRON.items() if any(k in l for l in c['say'])}
        c['pron'].update({x: point(x) for l in c['say'] for x in re.findall(r'\d+\.\d+', l)})
json.dump({'_note': 'generated by gen_cues.py — edit that, not this', 'cards': cards}, open(os.path.join(os.path.dirname(__file__) or '.', 'cues_v1.json'), 'w'), indent=1)
nw = sum(len(l.split(':', 1)[1].split()) for c in cards for l in c.get('say', []))
print(f'§CUES cards={len(cards)} voiced={sum(1 for c in cards if c.get("say"))} words={nw}')
