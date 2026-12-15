#!/usr/bin/env python3
# ⚠ DO NOT REMOVE — W-RVT-PAGE-CODEC (MODELLER_MASTER §RVT-WRITEBACK-STUDY A0): does OUR encoder, written from RvtIO's published description
# (MIT, (c) 2026 mahach666: 255 interleaved lanes, bit k -> lane k mod 255, each lane a Hamming(2047,2036) code, generator y^11 + y^9 + 1;
# page = 519,168 payload bits + 12 zero bits = data, then 2,805 parity bits, then 7 zero bits), reproduce the 353 check bytes Revit wrote?
# usage: w_rvt_page_codec.py STREAM.raw N [--rvt FILE.rvt ...] [--red]   (counts only; private paths are arguments, logs stay outside the repo). Read the log.
import sys
import numpy as np
P_, S_, L, DB, PB = 64896, 65249, 255, 2036, 11
G = (1 << 11) | (1 << 9) | 1
def bits_le(b): return np.unpackbits(np.frombuffer(b, np.uint8), bitorder="little")
def lane_parity(lanebits, msb_first):
    # systematic cyclic encoding: remainder of d(y) * y^11 mod g(y); try both data-bit orders
    r = 0
    seq = lanebits if msb_first else lanebits[::-1]
    for bit in seq:
        fb = ((r >> 10) & 1) ^ int(bit)
        r = (r << 1) & 0x7FF
        if fb: r ^= (G & 0x7FF)
    return [(r >> (10 - i)) & 1 for i in range(11)]   # highest-degree first
def encode(payload, msb_first, par_rev):
    d = np.concatenate([bits_le(payload), np.zeros(12, np.uint8)])   # 519,180 data bits
    lanes = d.reshape(DB, L).T                                       # lane j = bits j, j+255, ...
    par = np.zeros((PB, L), np.uint8)
    for j in range(L):
        p = lane_parity(lanes[j], msb_first)
        if par_rev: p = p[::-1]
        par[:, j] = p
    tbits = np.concatenate([np.zeros(12, np.uint8), par.reshape(-1), np.zeros(7, np.uint8)])   # 2,824 bits
    return np.packbits(tbits, bitorder="little").tobytes()
raw = open(sys.argv[1], "rb").read(); n = min(len(raw) // S_, int(sys.argv[2]) if len(sys.argv) > 2 else 3)
for msb in (True, False):
    for rev in (False, True):
        ok = sum(encode(raw[i*S_:i*S_+P_], msb, rev) == raw[i*S_+P_:(i+1)*S_] for i in range(min(n, 2)))
        print(f"§PAGE_CODEC_VARIANT msb_first={msb} parity_reversed={rev} pages_equal={ok}/{min(n,2)}", flush=True)

# ---- full run (fast linear form of the SAME variant: msb_first=False, parity_reversed=True) ----
def contrib_matrix():
    C = np.zeros((DB, PB), np.uint8)
    for i in range(DB):
        e = np.zeros(DB, np.uint8); e[i] = 1
        C[i] = lane_parity(e, False)[::-1]
    return C
def encode_fast(payload, C):
    d = np.concatenate([bits_le(payload), np.zeros(12, np.uint8)])
    lanes = d.reshape(DB, L).T.astype(np.int32)
    par = ((lanes @ C.astype(np.int32)) & 1).astype(np.uint8).T          # (11, 255)
    tbits = np.concatenate([np.zeros(12, np.uint8), par.reshape(-1), np.zeros(7, np.uint8)])
    return np.packbits(tbits, bitorder="little").tobytes()
if len(sys.argv) > 3 and sys.argv[3] == "--rvt":
    import olefile
    C = contrib_matrix()
    a = raw[:P_]; assert encode_fast(a, C) == encode(a, False, True), "fast form disagrees with the reference form"
    for path in sys.argv[4:]:
        ole = olefile.OleFileIO(path); tot = ok = 0; streams = 0; bad = []
        for e in ole.listdir():
            s = "/".join(e)
            if not (s.startswith("Partitions/") or s.startswith("Global/") or s == "Formats/Latest"): continue
            b = ole.openstream(e).read(); streams += 1
            for i in range(len(b) // S_):
                tot += 1
                if encode_fast(b[i*S_:i*S_+P_], C) == b[i*S_+P_:(i+1)*S_]: ok += 1
                elif len(bad) < 3: bad.append((s, i))
        ole.close()
        print(f"§PAGE_CODEC_FULL file={'new' if '.0001' not in path else 'backup'} paged_streams={streams} full_pages={tot} equal={ok} first_bad={bad}", flush=True)
        if tot == 0: print("§PAGE_CODEC_VACUOUS no full page → INCONCLUSIVE")
if len(sys.argv) > 3 and sys.argv[3] == "--red":
    C = contrib_matrix(); p = bytearray(raw[:P_]); stored = raw[P_:S_]
    same0 = encode_fast(bytes(p), C) == stored
    p[30000] ^= 0x04
    same1 = encode_fast(bytes(p), C) == stored
    print(f"§PAGE_CODEC_RED unflipped_equal={same0} one_bit_flipped_equal={same1} → {'PASS (the check can say WRONG)' if same0 and not same1 else 'FAIL'}")
