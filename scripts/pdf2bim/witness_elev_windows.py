# ⚠ DO NOT REMOVE — W-S82b1 (PDF2BIM_VECTOR_PROBE.md §82.1 (b1)). Read the log after every run; exit code is not evidence.
# THE ISSUE THIS PROVES OR DISPROVES: raster_emit.py draws every window without its own rule at the registry's window.height (1200) as if the
# scanned elevation showed it (W-NO-LAUNDER RED). This judges the emit log: is each such window MEASURED on its elevation (or listed when it
# cannot be), with a measure that can fail (width check, scale agreement, an independent sill check), and does the measure disagree with 1200?
# Usage: python3 -P witness_elev_windows.py <raster_emit log>   (DE-1: logs/34_emit.log of a scan2dxf run)
import re, sys
T = open(sys.argv[1]).read().splitlines()
fails = judged = 0
def ok(i, c, m=''):
    global fails, judged
    judged += 1; print(('§PASS ' if c else '§FAIL ') + i + ('  ' + m if m else ''), flush=True); fails += 0 if c else 1
EW = [l for l in T if l.startswith('§RASTER_ELEV_WIN')]; WH = [l for l in T if l.startswith('§RASTER_EMIT_WINDOW_HEIGHT')]
if not EW or not WH:
    print(f'§RESULT judged=0 fails=0 INCONCLUSIVE (no §RASTER_ELEV_WIN / §RASTER_EMIT_WINDOW_HEIGHT lines: the measure did not run, e.g. no section)'); sys.exit(2)
# 1 one scale for the four elevations
m = next((re.search(r'scale k=([\d.]+) px/m .*spread ([\d.]+) %', l) for l in EW if 'scale k=' in l), None)
ok('W1 scale: the elevations agree on one scale (spread <= 2 %)', m and float(m.group(2)) <= 2.0, m.group(0) if m else 'no scale line')
# 2 completeness: every window the plans list (§RASTER_EMIT_SILL) + the garage's has exactly one verdict line (scope-blind guard)
plan = []
for l in T:
    s = re.match(r'§RASTER_EMIT_SILL (\w+) .*windows: (.*)', l)
    if s: plan += [(s.group(1), w) for w in re.findall(r'([NSEW]\d+):(?:\d+|none)\(', s.group(2))]
for l in T:   # after the sill list: a house window behind the garage becomes a T30 door (§54.1); a door's side light is a window too (§48)
    t = re.match(r'§RASTER_EMIT_T30 (\w+) face=(\w) .*opening (\d+)\)', l)
    if t and (t.group(1), t.group(2) + t.group(3)) in plan: plan.remove((t.group(1), t.group(2) + t.group(3)))
    d = re.match(r'§RASTER_EMIT_SIDELIGHT (\w+) face=(\w) .*width=(\d+) ', l)
    if d: plan.append((d.group(1), d.group(2) + d.group(3)))
got = [m_.groups() for m_ in (re.match(r'§RASTER_EMIT_WINDOW_HEIGHT (\w+) ([NSEW]\d+) along', l) for l in WH) if m_]   # one line per window (summary lines excluded)
house = [g for g in got if g[0] != 'GARAGE']
ok('W2 every plan window has one verdict line (house)', sorted(house) == sorted(plan), f'plan {len(plan)} lines {len(house)}' + ('' if sorted(house) == sorted(plan) else f' missing {sorted(set(plan) - set(house))} extra {sorted(set(house) - set(plan))}'))
# 3 the falsifiers can fire: matched boxes carry a width check; at least one check is printed with its delta
wc = [float(x) for x in re.findall(r'\(d=([+-][\d.]+) px\)', '\n'.join(EW))]
ok('W3 width check ran on the matched boxes (|d| printed, limit 1.5 px)', len(wc) >= 6, f'{len(wc)} checks, {sum(1 for d in wc if abs(d) > 1.5)} over the limit (listed as FINDING, not used)')
# 4 upper storey: windows on the registry default (§82.2 a: with no height read) are measured; the ones not measured are listed with a reason
og = [l for l in WH if l.split()[1] == 'OG']
isread = lambda l: '-> READ-GEOM' in l or re.search(r'APPLIED height (\d+ \(DEFAULT registry\)|not read) -> \d+ READ-GEOM', l)   # (b1) log-only form, (b1 apply) form, §82.2 (a) form (no registry)
read = [l for l in og if isread(l)]; listed = [l for l in og if not isread(l) and ('FINDING' in l or 'NOT-VISIBLE' in l)]
ok('W4 upper storey: every registry-height window READ-GEOM or listed with its reason', len(read) + len(listed) == len(og) and len(read) >= 1, f'{len(read)} READ-GEOM, {len(listed)} listed, of {len(og)}')
# 5 the group class of the upper storey's windows is accepted (median within 1 px of the series value)
gr = [l for l in EW if l.startswith('§RASTER_ELEV_WIN_GROUP OG')]
ok('W5 upper storey groups classed within 1 px', gr and all('ACCEPTED' in l and 'NOT ACCEPTED' not in l for l in gr), ' | '.join(re.sub(r'§RASTER_ELEV_WIN_GROUP ', '', l)[:110] for l in gr))
# 6 independent sill check: a ground-storey window measured at a sill goes through the section's storey level, not the upper storey's labels
eg = [int(x) for x in re.findall(r'EG \w+ along [\d.]+\.\.[\d.]+ own rule sill 0 height \d+ vs elevation sill (\d+) height \d+ \(READ-GEOM\): (?:FINDING|APPLIED)', '\n'.join(WH))]
brh = re.search(r"at the set's BRH (\d+)", '\n'.join(WH)); kx = float(m.group(1)) if m else 25.0
ok('W6 ground-storey window sills (via the section level) agree with the set BRH within 1.5 px', bool(eg) and brh and all(abs(s - int(brh.group(1))) <= 1.5 * 1000 / kx for s in eg),
   f'sills {eg} vs BRH {brh.group(1) if brh else None} (1.5 px = {1.5 * 1000 / kx:.0f} mm)')
# 7 the issue: does the drawing's height differ from the registry's 1200?
med = [int(x) for x in re.findall(r'OG width 1510: n=\d+ heights \[[^\]]*\] median (\d+)', '\n'.join(gr))]
ok('W7 the issue: the upper storey 1510 windows measure > 2 px away from the registry 1200 (the drawn 1200 is not the drawing)', med and abs(med[0] - 1200) > 2 * 1000 / kx,
   f'median {med[0] if med else None} vs 1200: {abs(med[0] - 1200) / (1000 / kx):.2f} px' if med else 'no group')
# 8 (b1 apply) when the writer applies: every applied size is the group class it measured, and elev_windows.json names the sizes the family migration must hold
ap = re.search(r'applied=(\d+) sizes=(\[.*?\]) ->', '\n'.join(WH))
if ap:
    bad = [l for l in WH if 'APPLIED height' in l and not re.search(r'-> (\d+) READ-GEOM .*class \1\)', l)]
    ok('W8 (b1 apply) each applied height = its measured group class; the sizes are listed for the families', int(ap.group(1)) > 0 and not bad, f'applied {ap.group(1)} sizes {ap.group(2)}' + (f' | not the class: {bad[:2]}' if bad else ''))
print(f'§RESULT judged={judged} fails={fails} ' + ('PASS' if not fails else 'FAIL'))
sys.exit(1 if fails else 0)
