# ⚠ A0 step 3a: the member list of a partition AFTER the page check bytes are stripped; must equal the reader's dump (6,537 / 560,222,986). Read the log.
import sys, os, struct, zlib, json
sys.path.insert(0, __import__("os").path.join(__import__("os").path.dirname(__import__("os").path.abspath(__file__)), "..")); import rvt_pages as RP
stored = open(sys.argv[1], "rb").read(); pay = RP.strip(stored)
full_payload_end = (len(stored) // RP.STRIDE) * RP.PAYLOAD
mem = []; i = 0; acc = 0; reg = 0
while True:
    j = pay.find(b"\x1f\x8b\x08", i)
    if j < 0: break
    i = j + 1
    q = j + 10
    if pay[j + 3] & 0xE0: continue
    try:
        d = zlib.decompressobj(-15); out = d.decompress(pay[q:q + (1 << 21)])
        if not d.eof: continue
    except zlib.error: continue
    de = q + min(len(pay) - q, 1 << 21) - len(d.unused_data)
    crc, isz = struct.unpack("<II", pay[de:de + 8])
    ok = crc == zlib.crc32(out) and isz == len(out); reg += ok
    mem.append([j, de + 8 - j, acc, len(out), ok]); acc += len(out); i = de + 8
print(f"§A0_MEMBERS stripped_len={len(pay)} members={len(mem)} inflated={acc} dump={sys.argv[2]} equal={acc == int(sys.argv[2])} crc_isize_ok={reg} full_page_payload_end={full_payload_end}")
json.dump(mem, open(sys.argv[3], "w"))
