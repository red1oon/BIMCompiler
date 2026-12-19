#!/usr/bin/env python3
# ⚠ DO NOT REMOVE — film "Revit Reusability CH 0": the narration SCRIPT as a TSV (like the earlier films): id, kind, the lines (F: / M:), the proof (the § line each number comes from), the words count (limits for the voice).
# Generated from cues.json (so the file the owner reads is the file the voice read). usage: python3 script_tsv.py <work dir> > script.tsv
import sys, json, os
W = sys.argv[1]; cues = json.load(open(os.path.join(W, 'cues.json')))['beats']
print('id\tkind\tchapter\tlines\twords\tproof (the § source of every number)\tstatus')
for b in cues:
    lines = ' | '.join(b['say']); n = sum(len(l.split(':', 1)[1].split()) for l in b['say'])
    print(f"{b['id']}\t{b['kind']}\t{b.get('ch', '')}\t{lines}\t{n}\t{b.get('proof', '')}\t{'CUT: ' + b['cut'] if b.get('cut') else 'in the film'}")
