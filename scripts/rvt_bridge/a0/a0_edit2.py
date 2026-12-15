#!/usr/bin/env python3
# ⚠ DO NOT REMOVE — A0 step 3c v2 (MODELLER_MASTER §RVT-PAGE-HANDLER): v1 changed the value but not its RECORD's Adler-32 (RvtIO `save-as --check`
# refused: "mismatched Adler-32 checksum on channel 102, owner 423"). Record framing (RvtIO PartitionFraming.RecordSequence.cs, MIT): channels other
# than 101 = owner id (8 bytes here) + u32 Adler-32 of the body + u32 body size + body + u32 size. v2: patch the value AND that Adler-32, re-deflate
# EVERY member the patches touch to exactly its stored length, new gzip CRC32s, re-seal only touched full pages. Run in the a0 cache folder. Read the log.
import json, zlib, bisect, sys, struct, os
sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), "..")); import rvt_pages as RP
stored = open("raw/Partitions_266.raw", "rb").read(); pay = bytearray(RP.strip(stored))
mem = json.load(open("members266.json")); starts = [m[2] for m in mem]
E = json.load(open("a0_edit.json")); dec = bytearray(open("dump/Partitions_266.decomp", "rb").read())
# the record holding the value (owner = the element, 8-byte ids), found backwards from the value
off = E["offset"]; rec = None
for h in range(off - 1, max(0, off - 3_000_000), -1):
    if int.from_bytes(dec[h:h + 8], "little") != E["element"]: continue
    adl, size = struct.unpack("<II", dec[h + 8:h + 16]); b0 = h + 16
    if b0 + size + 4 <= len(dec) and b0 <= off < b0 + size and struct.unpack("<I", dec[b0 + size:b0 + size + 4])[0] == size and adl == zlib.adler32(bytes(dec[b0:b0 + size])):
        rec = (h, b0, size); break
assert rec, "record not found"
h, b0, size = rec
old, new = E["old"].encode("utf-16-le"), E["new"].encode("utf-16-le")
dec[off:off + len(old)] = new
newadl = zlib.adler32(bytes(dec[b0:b0 + size])); dec[h + 8:h + 12] = struct.pack("<I", newadl)
print(f"§A0_EDIT2 record header_at={h} body={size} adler_old_ok=True adler_new={newadl:#010x}")
touched = sorted({bisect.bisect_right(starts, o) - 1 for o in list(range(off, off + len(new))) + list(range(h + 8, h + 12))})
def stored_blocks(d):
    r = b""
    for i in range(0, len(d), 65535):
        ch = d[i:i + 65535]; r += b"\x00" + struct.pack("<HH", len(ch), len(ch) ^ 0xFFFF) + ch
    return r
def exact(out, target):
    def enc(s0, m):
        c1 = zlib.compressobj(9, zlib.DEFLATED, -15, 9); A = c1.compress(out[:s0]) + c1.flush(zlib.Z_SYNC_FLUSH)
        c2 = zlib.compressobj(9, zlib.DEFLATED, -15, 9); B = c2.compress(out[s0 + m:]) + c2.flush()
        return A + stored_blocks(out[s0:s0 + m]) + B
    for s0 in range(len(out) // 2, len(out), 4093):
        lo, hi = 0, len(out) - s0
        while lo < hi:
            mid = (lo + hi) // 2
            if len(enc(s0, mid)) < target: lo = mid + 1
            else: hi = mid
        for m in range(max(0, lo - 40), min(len(out) - s0, lo + 40)):
            b = enc(s0, m)
            if len(b) == target and zlib.decompress(b, -15) == out: return b
    return None
pages = set()
for k in touched:
    j, mlen, a, dl, ok = mem[k]; out = bytes(dec[a:a + dl]); target = mlen - 18
    b = exact(out, target); assert b, f"no exact-length encoding for member {k}"
    pay[j:j + mlen] = bytes(pay[j:j + 10]) + b + struct.pack("<II", zlib.crc32(out), len(out))
    pages |= set(range(j // RP.PAYLOAD, (j + mlen - 1) // RP.PAYLOAD + 1))
    print(f"§A0_EDIT2 member={k} deflate={target} exact=True")
full = len(stored) // RP.STRIDE; new_stored = bytearray(stored)
for p in sorted(pages):
    assert p < full, "edit reached the last page"
    new_stored[p * RP.STRIDE:(p + 1) * RP.STRIDE] = RP.seal(bytes(pay[p * RP.PAYLOAD:(p + 1) * RP.PAYLOAD]) + bytes(RP.STRIDE - RP.PAYLOAD), RP.FULL_LANES)
print(f"§A0_EDIT2 members_touched={touched} pages_resealed={sorted(pages)} stored_len_same={len(new_stored) == len(stored)} verify={RP.verify(bytes(new_stored))}")
open("Partitions_266.edited2.raw", "wb").write(new_stored)
