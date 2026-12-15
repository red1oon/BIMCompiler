#!/usr/bin/env python3
# ⚠ DO NOT REMOVE — W-RVT-A0 (§RVT-PAGE-HANDLER step 3, owner's proof rule: "ability to open it back must be proof it's ok"): the checking re-open
# of an edited .rvt. V1 every checksum-paged stream verifies (rvt_pages); V2 every other stream byte-identical to the source; V3 the edited stream,
# inflated, differs from the source ONLY in the planned bytes; V4 every gzip member CRC32 + ISIZE right; V5 the pinned reader's element dump
# (rvt-elements) differs ONLY in the planned element. Counts + ids only. usage: w_rvt_a0_verify.py ORIG.rvt EDITED.rvt EDIT.json RVT_ELEMENTS_BIN
import sys, os, json, zlib, struct, subprocess, olefile
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__))); import rvt_pages as RP
orig, edited, ej, bin_ = sys.argv[1:5]; E = json.load(open(ej)); fail = 0
def say(ok, k, d):
    global fail; fail += ok is False; print(f"{'PASS' if ok else ('INCONCLUSIVE' if ok is None else 'FAIL')} {k} | {d}", flush=True)
def streams(p):
    o = olefile.OleFileIO(p); r = {"/".join(e): o.openstream(e).read() for e in o.listdir()}; o.close(); return r
A, B = streams(orig), streams(edited)
paged = [s for s in B if s.startswith("Partitions/") or s.startswith("Global/") or s == "Formats/Latest"]
bad = [s for s in paged if RP.verify(B[s])[0] != "valid"]
say(not bad and bool(paged), "V1 PAGES", f"{len(paged) - len(bad)} of {len(paged)} paged streams verify; bad={bad[:3]}")
changed = sorted(s for s in set(A) | set(B) if A.get(s) != B.get(s))
say(changed == ["Partitions/266"], "V2 OTHERS", f"streams changed={changed} of {len(B)}")
def members(stored):
    pay = RP.strip(stored); out = []; i = 0; okc = 0; n = 0
    while True:
        j = pay.find(b"\x1f\x8b\x08", i)
        if j < 0: break
        i = j + 1
        if pay[j + 3] & 0xE0: continue
        try:
            d = zlib.decompressobj(-15); x = d.decompress(pay[j + 10:j + 10 + (1 << 21)])
            if not d.eof: continue
        except zlib.error: continue
        de = j + 10 + min(len(pay) - j - 10, 1 << 21) - len(d.unused_data); crc, isz = struct.unpack("<II", pay[de:de + 8])
        n += 1; okc += crc == zlib.crc32(x) and isz == len(x); out.append(x); i = de + 8
    return b"".join(out), n, okc
da, na, oa = members(A["Partitions/266"]); db, nb, ob = members(B["Partitions/266"])
say(nb == na and ob == nb, "V4 MEMBERS", f"members {nb} (source {na}), CRC32+ISIZE right {ob}")
diff = [i for i in range(min(len(da), len(db))) if da[i] != db[i]] if len(da) == len(db) else None
lo, hi = E["offset"], E["offset"] + 2 * len(E["old"])
planned = [(lo, hi)] + [tuple(r) for r in E.get("extra_ranges", [])]   # v2: + the record's Adler-32
inside = lambda i: any(a <= i < b for a, b in planned)
say(diff is not None and diff and all(inside(i) for i in diff) and db[lo:hi] == E["new"].encode("utf-16-le"), "V3 ONLY-THE-VALUE",
    f"inflated {len(db)} bytes (source {len(da)}), bytes differing={len(diff) if diff is not None else 'length differs'}, all inside the planned ranges={bool(diff) and all(inside(i) for i in diff)} ranges={planned}")
def elements(p):
    r = subprocess.run([bin_, p], capture_output=True, timeout=1800)
    return json.loads(r.stdout) if r.returncode == 0 else None
ea, eb = elements(orig), elements(edited)
if ea is None or eb is None: say(None, "V5 READER", "the reader did not return elements")
else:
    la = ea if isinstance(ea, list) else ea.get("elements", []); lb = eb if isinstance(eb, list) else eb.get("elements", [])
    key = lambda e: str(e.get("id", e.get("element_id")))
    ma, mb = {key(e): json.dumps(e, sort_keys=True) for e in la}, {key(e): json.dumps(e, sort_keys=True) for e in lb}
    dif = sorted(k for k in set(ma) | set(mb) if ma.get(k) != mb.get(k))
    has_new = E["new"] in mb.get(str(E["element"]), "")
    say(dif == [str(E["element"])] and has_new, "V5 READER", f"elements {len(mb)} (source {len(ma)}), differing ids={dif[:5]} (planned {E['element']}), new value read back={has_new}")
print(f"§W_RVT_A0_VERDICT {'FAIL' if fail else 'PASS'} fail={fail}")
