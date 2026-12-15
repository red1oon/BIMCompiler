#!/usr/bin/env python3
# ⚠ DO NOT REMOVE — W-RVT-PAGES-VERIFY (§RVT-PAGE-HANDLER step 1+2): every checksum-paged stream of each .rvt verifies with rvt_pages.verify
# (full pages AND the last page), and a flipped bit is caught in each. Counts only; private paths are arguments, logs stay outside the repo.
# usage: w_rvt_pages_verify.py FILE.rvt [...]   Read the log.
import sys, os, olefile
from collections import Counter
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import rvt_pages as RP
PAGED = lambda s: s.startswith("Partitions/") or s.startswith("Global/") or s == "Formats/Latest"
tot, red = Counter(), Counter()
for n, path in enumerate(sys.argv[1:]):
    ole = olefile.OleFileIO(path); C = Counter(); bad = []
    for e in ole.listdir():
        s = "/".join(e)
        if not PAGED(s): continue
        b = ole.openstream(e).read()
        st, pg = RP.verify(b); C[st] += 1
        if st != "valid" and len(bad) < 4: bad.append((s, len(b), st, pg))
        if st == "valid" and red["tail_tried"] < 3 and len(b) % RP.STRIDE:   # RED on a last page
            t = bytearray(b); t[len(b) // RP.STRIDE * RP.STRIDE + 3] ^= 1; red["tail_tried"] += 1; red["tail_caught"] += RP.verify(bytes(t))[0] != "valid"
        if st == "valid" and red["full_tried"] < 3 and len(b) >= 2 * RP.STRIDE:   # RED on a full page
            t = bytearray(b); t[1000] ^= 0x10; red["full_tried"] += 1; red["full_caught"] += RP.verify(bytes(t)) == ("bad-page", 0)
    ole.close(); tot.update(C)
    print(f"§RVT_PAGES_VERIFY file#{n} streams={sum(C.values())} {dict(C)} first_not_valid={bad}", flush=True)
print(f"§RVT_PAGES_VERIFY_TOTAL files={len(sys.argv)-1} {dict(tot)}")
print(f"§RVT_PAGES_RED full {red['full_caught']}/{red['full_tried']} caught · last-page {red['tail_caught']}/{red['tail_tried']} caught")
v = "INCONCLUSIVE" if not sum(tot.values()) else ("PASS" if tot["valid"] == sum(tot.values()) and red["full_caught"] == red["full_tried"] > 0 and red["tail_caught"] == red["tail_tried"] > 0 else "FAIL")
print(f"§RVT_PAGES_VERDICT {v}")
