#!/usr/bin/env python3
# ⚠ DO NOT REMOVE — W-RVT-L2-HEADER (bim-compiler prompts/RVT_LANE.md §RVT-PARITY §6 step 5, first L2 measurement). Read the log after EVERY run; exit 0 is not evidence.
# ISSUE IT EXPOSES: "track back in" needs an ENCODER that is the exact inverse of the reader, proven per structure BEFORE any new write class. Here: the fixed element-record header
#   (136 bytes, layout documented in rvt-rs src/research/partition_element_records.rs: id +0x00, flags +0x08, category +0x12, container +0x32, placement kind +0x42, class tag +0x4a,
#   bbox marker +0x50, bbox 6 x f64 +0x58). Judged per record, on the RAW inflated stream bytes (not the decoder's output: the decoder's fields are a projection, §RVT-PARITY first measurement).
#   L2a  every documented field re-encoded FROM ITS VALUE over a zeroed copy equals the original bytes (an encoder that is not the inverse fails here)
#   L2b  the documented fields equal the reader's own decode (id, category, class tag): the layout table is the reader's, not a guess. The id slot may hold the sentinel 0xffffffff
#        (a nested second-prologue frame: the reader takes the id of the ENCLOSING record, proven by W-RVT-L2-CHAIN L2f; NOT Global/ElemTable): counted on its own, not an error; any other id mismatch is.
#   L2c  PATCH LOCALITY: shifting the bbox by a vector changes exactly the 48 bbox bytes and no other byte of the record, and re-parses to the shifted box
#   L2d  coverage, stated: documented bytes / 136, the rest is OPAQUE and kept verbatim (never claimed understood)
#   RED  an encoder with a wrong offset must be caught (L2a DIFF > 0); a record with an unknown release marker must be counted, not judged; zero records judged = INCONCLUSIVE
#   Network: the reader tools run under strace; any socket/connect = FAIL. Private files: pass them as arguments, OUTDIR outside every git repo, counts only in any report.
# usage: w_rvt_l2_header.py FILE.rvt [OUTDIR]       (reader tools: RVT_BIN, default ~/.cache/rvt_bridge/src/rvt-rs/target/release)
import sys, os, struct, subprocess, json, shutil, collections
RVT_BIN = os.environ.get("RVT_BIN", os.path.expanduser("~/.cache/rvt_bridge/src/rvt-rs/target/release"))
HDR = 0x88
MARKERS = {2024: bytes([0x46, 0x01, 0xff, 0xff, 0xff, 0xff, 0xab, 0x05]), 2025: bytes([0x59, 0x01, 0xff, 0xff, 0xff, 0xff, 0xd3, 0x05]),
           2026: bytes([0x61, 0x01, 0xff, 0xff, 0xff, 0xff, 0xf1, 0x05]), 2027: bytes([0x64, 0x01, 0xff, 0xff, 0xff, 0xff, 0x10, 0x06])}   # rvt-rs BBOX_MARKER_*
# name: (offset, struct format): the documented fields. Anything not listed is OPAQUE.
LAYOUT = {"element_id": (0x00, "<I"), "size_or_flags": (0x08, "<I"), "category": (0x12, "<q"), "container": (0x32, "<Q"), "placement_kind": (0x42, "<I"), "class_tag": (0x4a, "<H"),
          "marker": (0x50, "8s"), "bbox": (0x58, "<6d")}
def parse(h, layout=LAYOUT):
    return {k: struct.unpack_from(f, h, o) if f.endswith("d") else struct.unpack_from(f, h, o)[0] for k, (o, f) in layout.items()}
def encode(vals, base_len=HDR, layout=LAYOUT):
    b = bytearray(base_len)
    for k, (o, f) in layout.items():
        v = vals[k]
        if f.endswith("d"): struct.pack_into(f, b, o, *v)
        else: struct.pack_into(f, b, o, v)
    return bytes(b)
def documented_mask(layout=LAYOUT):
    m = bytearray(HDR)
    for k, (o, f) in layout.items():
        for i in range(o, o + struct.calcsize(f)): m[i] = 1
    return m
def run_readers(rvt, out):
    """rvt-dump + rvt-elements under strace into OUTDIR (outside every git repo). → (els, streams_dir, network_syscalls, error)"""
    if subprocess.run(["git", "-C", out if os.path.isdir(out) else os.path.dirname(out) or ".", "rev-parse", "--show-toplevel"], capture_output=True).returncode == 0:
        print("§RVT_L2_REFUSE OUTDIR is inside a git repo"); return None, None, 0, 3
    os.makedirs(out, exist_ok=True); sd = os.path.join(out, "streams"); shutil.rmtree(sd, ignore_errors=True)
    sb = ["strace", "-f", "-qq", "-e", "trace=network"]; nets = {}
    for tool, args in (("rvt-dump", [rvt, "-o", sd]), ("rvt-elements", [rvt])):
        tr = os.path.join(out, tool + ".strace")
        with open(os.path.join(out, tool + (".json" if tool == "rvt-elements" else ".log")), "wb") as fo:
            r = subprocess.run(sb + ["-o", tr, os.path.join(RVT_BIN, tool)] + args, stdout=fo, stderr=subprocess.STDOUT if tool == "rvt-dump" else subprocess.DEVNULL)
        nets[tool] = (r.returncode, sum(1 for l in open(tr) if l.split(" ", 1)[-1].lstrip().startswith(("socket(", "connect(", "sendto(", "sendmsg(", "bind("))) if os.path.exists(tr) else None)
    print(f"§RVT_L2_STEP rvt-dump exit={nets['rvt-dump'][0]} network_syscalls={nets['rvt-dump'][1]} · rvt-elements exit={nets['rvt-elements'][0]} network_syscalls={nets['rvt-elements'][1]}")
    if any(v[0] != 0 for v in nets.values()) or any(v[1] is None for v in nets.values()): return None, sd, 0, 2
    return json.load(open(os.path.join(out, "rvt-elements.json"))), sd, sum(v[1] for v in nets.values()), 0
def main():
    if len(sys.argv) < 2: print("usage: w_rvt_l2_header.py FILE.rvt [OUTDIR]"); return 2
    rvt = sys.argv[1]; out = sys.argv[2] if len(sys.argv) > 2 else os.path.expanduser("~/.cache/rvt_bridge/runs/l2/" + os.path.basename(rvt).replace(" ", "_"))
    els, sd, net_bad, err = run_readers(rvt, out)
    if err == 3: return 3
    if els is None: print("§RVT_L2_VERDICT INCONCLUSIVE reason=reader_failed_or_untraced"); return 2
    cache = {}
    def stream(n):
        if n not in cache: cache[n] = open(os.path.join(sd, n.replace("/", "_") + ".decomp"), "rb").read()
        return cache[n]
    mask = documented_mask(); doc_bytes = sum(mask)
    C = collections.Counter(); markers = collections.Counter(); wrong = dict(LAYOUT); wrong["bbox"] = (0x50, "<6d")   # RED encoder: bbox one word early
    for e in els:
        br = e["byte_range"]
        if br["end"] <= br["start"]: C["no_record"] += 1; continue
        st = (e.get("provenance") or {}).get("source_stream")
        if not st: C["no_stream"] += 1; continue
        raw = stream(st)[br["start"]:br["end"]]
        if len(raw) < HDR: C["short"] += 1; continue
        h = raw[:HDR]; v = parse(h)
        rel = [y for y, m in MARKERS.items() if m == v["marker"]]
        markers[rel[0] if rel else "unknown"] += 1
        if not rel: C["unknown_marker"] += 1; continue
        C["judged"] += 1
        # L2a: encode from the values over a zeroed header, compare ONLY the documented bytes
        enc = encode(v); a_ok = all(enc[i] == h[i] for i in range(HDR) if mask[i]); C["l2a_equal" if a_ok else "l2a_DIFF"] += 1
        # RED encoder with the wrong offset, same comparison: must differ somewhere
        try: ew = encode(v, layout=wrong); C["red_wrong_offset_caught" if not all(ew[i] == h[i] for i in range(HDR) if mask[i]) else "red_wrong_offset_MISSED"] += 1
        except Exception: C["red_wrong_offset_caught"] += 1
        # L2b: layout vs the reader's decode
        f = {x["name"]: x["value"] for x in e["fields"] if "value" in x}
        # the id slot is the record's own ElementId, OR the sentinel 0xffffffff in a nested second-prologue frame, whose id is the ENCLOSING record's (W-RVT-L2-CHAIN L2f; first read wrongly as Global/ElemTable) (measured, set 1 Revit 2025: 554 of 2,645
        # structure records). A sentinel is counted on its own line, never as agreement with an id and never as a layout error; any OTHER mismatch is a layout error.
        idk = "equal" if v["element_id"] == e["id"] else ("sentinel" if v["element_id"] == 0xffffffff else "OTHER"); C["l2b_id_" + idk] += 1
        fa = (idk != "OTHER", v["category"] == f.get("m_builtinCategory"), v["class_tag"] == f.get("m_class_tag"))
        for nm, okf in zip(("id", "category", "class_tag"), fa): C["l2b_" + nm] += okf
        C["l2b_agree" if all(fa) else "l2b_DISAGREE"] += 1
        # informational: the reader's location / extent vs the header box (the decoder refines for walls / columns)
        bb = v["bbox"]; C["proj_agree" if all(abs(x - f.get(k, 1e99)) < 1e-9 for x, k in (((bb[0] + bb[3]) / 2, "m_locationX"), ((bb[1] + bb[4]) / 2, "m_locationY"), (bb[2], "m_locationZ"), (bb[3] - bb[0], "m_bboxWidth"), (bb[4] - bb[1], "m_bboxDepth"), (bb[5] - bb[2], "m_bboxHeight"))) else "proj_refined"] += 1
        # L2c: patch locality
        d = (1.25, -0.5, 0.125); nb = (bb[0] + d[0], bb[1] + d[1], bb[2] + d[2], bb[3] + d[0], bb[4] + d[1], bb[5] + d[2])
        p = bytearray(h); struct.pack_into("<6d", p, 0x58, *nb); changed = [i for i in range(HDR) if p[i] != h[i]]
        again = parse(bytes(p)); loc_ok = all(0x58 <= i < 0x88 for i in changed) and tuple(again["bbox"]) == nb and again["element_id"] == v["element_id"] and again["class_tag"] == v["class_tag"]
        C["l2c_local" if loc_ok else "l2c_NOT_LOCAL"] += 1
    j = C["judged"]
    print(f"§RVT_L2 records_with_range={j + C['unknown_marker'] + C['short'] + C['no_stream']} judged={j} no_record={C['no_record']} unknown_marker={C['unknown_marker']} markers={dict(markers)} "
          f"documented_bytes={doc_bytes}/{HDR} opaque_bytes_kept_verbatim={HDR - doc_bytes}")
    print(f"§RVT_L2 L2a header_encode_equal={C['l2a_equal']}/{j} L2b layout_equals_reader(id,category,class)={C['l2b_agree']}/{j} [id: equal={C['l2b_id_equal']} sentinel_0xffffffff_id_from_enclosing_record={C['l2b_id_sentinel']} OTHER={C['l2b_id_OTHER']} · category={C['l2b_category']} class_tag={C['l2b_class_tag']}] L2c patch_local={C['l2c_local']}/{j} "
          f"projection: reader_location_equals_header_box={C['proj_agree']}/{j} refined_from_other_structures={C['proj_refined']}")
    print(f"§RVT_L2_RED wrong_offset_encoder_caught={C['red_wrong_offset_caught']}/{j} network_syscalls={net_bad}")
    ok = j > 0 and C["l2a_equal"] == j and C["l2b_agree"] == j and C["l2c_local"] == j and C["red_wrong_offset_caught"] == j and net_bad == 0
    v = "INCONCLUSIVE" if j == 0 else ("PASS" if ok else "FAIL")
    if v == "PASS" and C["unknown_marker"]: v = "PASS_WITH_UNJUDGED"
    print(f"§RVT_L2_VERDICT {v} judged={j} unjudged_unknown_marker={C['unknown_marker']} revit=not_opened")
    if not os.environ.get("RVT_L2_KEEP"): shutil.rmtree(sd, ignore_errors=True)   # the inflated streams of a big file are ~1 GB: counts are the output
    return 0 if v.startswith("PASS") else (2 if v == "INCONCLUSIVE" else 1)
if __name__ == "__main__": sys.exit(main())
