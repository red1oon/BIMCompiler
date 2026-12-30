#!/usr/bin/env python3
# ⚠ DO NOT REMOVE — film "Jebel, under the ribbon": the numbers of the film, READ from the lane's own files, never typed. A figure that is not found stops the build (the card refuses to draw without gap.json).
# usage: python3 gap_data.py <bim-ootb tree> <work dir>  ->  <work>/gap.json ; read the §GAP_DATA line.
import json, re, sys, os
T, W = sys.argv[1:3]; lane = open(T + '/prompts/RVT_LANE.md').read(); log = open(T + '/prompts/RVT_LANE_LOG.md').read(); rows = json.load(open(T + '/modeller/revit_lens.json'))['rows']
def need(m, what):
    if not m: sys.exit('§GAP_DATA FAIL not found in the lane files: ' + what)
    return m
m = need(re.search(r'([\d,]+) of ([\d,]+) right \(', lane), 'right of total (LANE 5)'); right, total = m.group(1), m.group(2)
m = need(re.search(r'Write-back is PARTIAL: (\d+) of the Modeller\'s (\d+) kinds of edit', lane), 'kinds of edit that go back (LANE 5)'); back, kinds = int(m.group(1)), int(m.group(2))
need(re.search(r'outline 100 %', log), 'outline 100 % (LOG, close of 2026-12-30)'); need(re.search(r'W-SERVICE-HELD PASS', log), 'W-SERVICE-HELD PASS (LOG)')
arch = [r for r in rows if r.get('tab') == 'Architecture']; have = sum(r.get('state') == 'have' for r in arch); partly = sum(r.get('state') == 'partly' for r in arch)
d = dict(right=right, total=total, back=back, kinds=kinds, ribbon=dict(tab='Architecture', have=have, partly=partly, n=len(arch)), rows=[
  ['HAVE', 'Reads a Revit file without Revit', '%s of %s parts right against Revit\'s own export, on 19 models' % (right, total)],
  ['HAVE', 'The hard shapes of this building', 'the great roof, its edge, the tower, the roof cables, the ground with its roads'],
  ['HAVE', 'Edit, cost, undo', 'a wall, a column, a beam; a pipe or a duct once a click takes hold of it'],
  ['PART', 'Saving back into the .rvt', '%d of %d kinds of edit: marks, comments, a moved wall or column' % (back, kinds)],
  ['PART', 'The ribbon', 'one Revit tab compared so far: %s, %d done and %d partly of %d commands' % ('Architecture', have, partly, len(arch))],
  ['NOT YET', 'A pipe\'s or duct\'s edit', 'stays in our model: it does not reach the .rvt yet'],
  ['NOT YET', 'The drawing set', 'views, sheets and annotation do not come over yet'],
  ['NOT YET', 'Several Revit files as one model', 'here each file is opened by itself']])
json.dump(d, open(W + '/gap.json', 'w'), indent=1); print('§GAP_DATA right=%s of %s back=%d of %d ribbon=%d+%d of %d rows=%d PASS' % (right, total, back, kinds, have, partly, len(arch), len(d['rows'])))
