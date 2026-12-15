# ⚠ A0 step 3c: edit ONE character of one one-off value (UTF-16, same length) in its member; re-deflate to EXACTLY the member's stored DEFLATE
# length (levels x strategies x sync-flush splits); new gzip CRC32; re-seal only the touched full pages. Writes candidate stream bytes. Read the log.
import json, zlib, bisect, sys, struct
sys.path.insert(0, __import__("os").path.join(__import__("os").path.dirname(__import__("os").path.abspath(__file__)), "..")); import rvt_pages as RP
stored = open("raw/Partitions_266.raw", "rb").read(); pay = bytearray(RP.strip(stored))
mem = json.load(open("members266.json")); starts = [m[2] for m in mem]
cands = [c for c in json.load(open("a0_candidates.json")) if c["stream"] == "Partitions_266.decomp" and len(c["value"]) == 6]
c = cands[0]; k = bisect.bisect_right(starts, c["offset"]) - 1; j, mlen, a, dl, ok = mem[k]
deflate = bytes(pay[j + 10:j + mlen - 8]); out = bytearray(zlib.decompress(deflate, -15)); assert len(out) == dl
old = c["value"].encode("utf-16-le"); at = c["offset"] - a; assert bytes(out[at:at + len(old)]) == old and bytes(out).count(old) == 1
ch = c["value"][-1]; newch = "Q" if ch != "Q" else "Z"; new_value = c["value"][:-1] + newch
out[at:at + len(old)] = new_value.encode("utf-16-le")
target = len(deflate)
def stored_blocks(data):   # non-final stored blocks; the stream is byte-aligned after a sync flush
    r = b""
    for i in range(0, len(data), 65535):
        ch = data[i:i + 65535]; r += b"\x00" + struct.pack("<HH", len(ch), len(ch) ^ 0xFFFF) + ch
    return r
def enc(s0, m, lvl=9):
    c1 = zlib.compressobj(lvl, zlib.DEFLATED, -15, 9); A = c1.compress(bytes(out[:s0])) + c1.flush(zlib.Z_SYNC_FLUSH)
    c2 = zlib.compressobj(lvl, zlib.DEFLATED, -15, 9); B = c2.compress(bytes(out[s0 + m:])) + c2.flush()
    return A + stored_blocks(bytes(out[s0:s0 + m])) + B
found = None; tried = 0
for s0 in range(len(out) // 2, len(out), 4093):
    lo, hi = 0, len(out) - s0
    while lo < hi:                       # the shortest stored stretch that is not too short
        mid = (lo + hi) // 2; tried += 1
        if len(enc(s0, mid)) < target: lo = mid + 1
        else: hi = mid
    for m in range(max(0, lo - 40), min(len(out) - s0, lo + 40)):
        b = enc(s0, m); tried += 1
        if len(b) == target and zlib.decompress(b, -15) == bytes(out): found = (9, 9, s0, [m], b); break
    if found: break
print(f"§A0_EDIT member={k} value_chars=6 changed_char=last target_deflate={target} tried={tried} exact_length_found={bool(found)}" + (f" level=9 split_at={found[2]} stored_bytes={found[3][0]}" if found else ""))
if not found: sys.exit(1)
newmem = bytes(pay[j:j + 10]) + found[4] + struct.pack("<II", zlib.crc32(bytes(out)), len(out))
assert len(newmem) == mlen
pay[j:j + mlen] = newmem
# back to stored: payload offset o -> page o // PAYLOAD; re-seal only touched full pages
new_stored = bytearray(stored); touched = sorted({o // RP.PAYLOAD for o in (j, j + mlen - 1)})
full = len(stored) // RP.STRIDE
for p in range(touched[0], touched[-1] + 1):
    assert p < full, "edit reached the last page"
    blk = bytes(pay[p * RP.PAYLOAD:(p + 1) * RP.PAYLOAD]) + bytes(RP.STRIDE - RP.PAYLOAD)
    new_stored[p * RP.STRIDE:(p + 1) * RP.STRIDE] = RP.seal(blk, RP.FULL_LANES)
diff_pages = [p for p in range(full) if new_stored[p * RP.STRIDE:(p + 1) * RP.STRIDE] != stored[p * RP.STRIDE:(p + 1) * RP.STRIDE]]
print(f"§A0_EDIT stored_len_same={len(new_stored) == len(stored)} pages_changed={diff_pages} pages_resealed={list(range(touched[0], touched[-1] + 1))} verify={RP.verify(bytes(new_stored))}")
open("Partitions_266.edited.raw", "wb").write(new_stored)
json.dump({"member": k, "element": c["element"], "param": c["param"], "offset": c["offset"], "old": c["value"], "new": new_value}, open("a0_edit.json", "w"))
