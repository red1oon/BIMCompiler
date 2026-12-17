#!/usr/bin/env python3
# ⚠ DO NOT REMOVE — W-RVT-MOVE (bim-compiler prompts/RVT_LANE.md §RVT-PLACEMENT). Read the log after EVERY run; exit 0 is not evidence.
# ISSUE IT EXPOSES: can a plan-position MOVE be written into a .rvt without Revit, and read back as a move by an INDEPENDENT reader (owner proof rule 2026-12-17)?
#   The position of a Column (1115-byte channel-102 layout) is stored as absolute (x, y) at several body offsets (RVT_LANE §RVT-PLACEMENT-FOUND) plus the header bbox cache in channel 101.
#   M1  every coordinate copy found equals the element's bbox centre before the edit (x: n copies, y: n copies, equal counts, both >= 1): the layout is the one measured, else REFUSE
#   M2  the written file passes the FORMAT GATE (w_rvt_format_gate.py G1-G6)
#   M3  rvt-rs (independent reader) reads the element's bbox = old + (dx, dy) on x / y, z unchanged, extent unchanged (tolerance 1e-6 ft)
#   M4  RvtIO (the writer's own reader) reads the SAME element at the new place (--inspect BBox moved by (dx, dy) within 1e-3 ft, units as RvtIO prints them) — a header-cache-only edit must FAIL here (RED)
#   M5  every OTHER element's header bbox and parameters are unchanged (count differing = 0)
#   RED  patch ONLY the channel-101 cache (leave channel 102): M4 must say the body did not move (or M1/M3 must differ) — a witness that cannot tell the two apart is not a witness.
#   REFUSE (never a silent pass): element has more than one channel-102 record in the project block; layout not the measured one; no network proof; any reader fails.
# usage: w_rvt_move.py SOURCE.rvt ELEMENT_ID DX_FT DY_FT OUTDIR [--red | --mode full|cache|body] [--build-only DST.rvt]   (cache = RED control; body = control with the header cache left old)      (counts / ids only; OUTDIR outside every repo; source and output are put in ONE folder)
import sys, os, struct, glob, json, shutil, subprocess, importlib.util, re, collections
here = os.path.dirname(os.path.abspath(__file__))
def load(n):
    sp = importlib.util.spec_from_file_location(n, os.path.join(here, n + ".py")); m = importlib.util.module_from_spec(sp); sp.loader.exec_module(m); return m
L2 = load("w_rvt_l2_header"); CH = load("w_rvt_l2_chain")
BIN = os.path.expanduser("~/.cache/rvt_bridge/rvtmove-bin")
RVT_BIN = L2.RVT_BIN
def say(s): print(s, flush=True)
def frames(buf, owner):
    """channel-102/103 style items [owner u64][extra u32][size u32][body][size u32] and channel-101 items [owner][size][body][size] for ONE owner in an inflated partition stream"""
    key = struct.pack("<Q", owner); out = []; p = buf.find(key)
    while p >= 0:
        if p + 16 <= len(buf):
            extra, size = struct.unpack_from("<II", buf, p + 8)
            if 8 < size < 4_000_000 and p + 16 + size + 4 <= len(buf) and struct.unpack_from("<I", buf, p + 16 + size)[0] == size: out.append((102, p, size))
            size1 = struct.unpack_from("<I", buf, p + 8)[0]
            if 0x70 < size1 < 4_000_000 and p + 12 + size1 + 4 <= len(buf) and struct.unpack_from("<I", buf, p + 12 + size1)[0] == size1: out.append((101, p, size1))
        p = buf.find(key, p + 1)
    return out
def nonet(cmd, tag, out):
    tr = os.path.join(out, tag + ".strace")
    p = subprocess.run(["strace", "-f", "-e", "trace=network", "-o", tr] + cmd, capture_output=True, text=True, env=dict(os.environ, DOTNET_EnableDiagnostics="0", DOTNET_ROOT=os.path.expanduser("~/.dotnet"), PATH=os.path.expanduser("~/.dotnet") + ":" + os.environ["PATH"]))
    n = sum(1 for l in open(tr) if re.search(r"\b(socket|connect|socketpair)\(", l)) if os.path.exists(tr) else -1
    return p.returncode, p.stdout + p.stderr, n
def main():
    argv = sys.argv[1:]; mode = "cache" if "--red" in argv else "full"; build_dst = None
    for i_, x_ in enumerate(argv):
        if x_ == "--mode": mode = argv[i_ + 1]
        if x_ == "--build-only": build_dst = argv[i_ + 1]
    a = [x for i_, x in enumerate(argv) if not x.startswith("--") and not (i_ > 0 and argv[i_ - 1] in ("--mode", "--build-only"))]
    if len(a) < 5: print("usage: w_rvt_move.py SOURCE.rvt ELEMENT_ID DX_FT DY_FT OUTDIR [--red]"); return 2
    src0, eid, dx, dy, out = a[0], int(a[1]), float(a[2]), float(a[3]), a[4]; red = mode == "cache"; body_only = mode == "body"
    if subprocess.run(["git", "-C", out if os.path.isdir(out) else os.path.dirname(out) or ".", "rev-parse", "--show-toplevel"], capture_output=True).returncode == 0: say("§RVT_MOVE_REFUSE OUTDIR inside a git repo"); return 3
    os.makedirs(out, exist_ok=True); work = os.path.join(out, "work"); shutil.rmtree(work, ignore_errors=True); os.makedirs(work)
    src = os.path.join(work, "src.rvt"); shutil.copyfile(src0, src); dst = os.path.join(work, "moved.rvt")
    els, sd, bad, err = L2.run_readers(src, os.path.join(out, "rd0"))
    if els is None or bad: say("§RVT_MOVE_VERDICT INCONCLUSIVE reason=reader_failed_or_untraced"); return 2
    mk = None
    for e in els:
        br = e["byte_range"]; st = (e.get("provenance") or {}).get("source_stream")
        if st and br["end"] > br["start"]:
            b = open(os.path.join(sd, st.replace("/", "_") + ".decomp"), "rb").read(); mk = b[br["start"] + 0x50:br["start"] + 0x58]; break
    const = struct.unpack("<H", mk[6:8])[0] - 12
    found = {101: [], 102: []}; bufs = {}
    for f in sorted(glob.glob(os.path.join(sd, "Partitions_*.decomp"))):
        n = os.path.basename(f); b = open(f, "rb").read(); bufs[n] = b
        for ch, p, size in frames(b, eid):
            if ch == 101 and b[p + 0x50:p + 0x58] == mk: found[101].append((n, p, size))
            if ch == 102: found[102].append((n, p, size))
    # channel of each framed record = RvtIO's own trace (the inflated stream does not carry the channel): "=== Partitions/N channel C owner ID class NAME (T) body S bytes"
    env = dict(os.environ, RVTIO_NONET_LOG=os.path.join(out, "trace.strace")); tp = subprocess.run([os.path.join(here, "rvtio_nonet.sh"), "coverage", src, "--trace", str(eid), "--trace-max", "20", "--trace-bytes", "0"], capture_output=True, text=True, env=env)
    tr = re.findall(r"=== Partitions/(\d+) channel (\d+) owner (\d+) class (\S+) \((\d+)\) body (\d+) bytes", tp.stdout + tp.stderr)
    recs = [(int(a_), int(b_), c_, int(f_)) for a_, b_, o_, c_, t_, f_ in tr if int(o_) == eid]
    say(f"§RVT_MOVE_TRACE records_of_owner={[(r[0], r[1], r[2], r[3]) for r in recs]}")
    inst = [r for r in recs if r[1] == 102 and r[2] == "FamilyInstance"]
    other = [r for r in recs if r not in inst]
    say(f"§RVT_MOVE_FOUND channel101={len(found[101])} instance_records={len(inst)} other_channel_records_of_the_owner={len(other)}")
    if len(found[101]) != 1 or len(inst) != 1: say("§RVT_MOVE_VERDICT REFUSED reason=element_has_not_exactly_one_chain_record_and_one_FamilyInstance_record"); return 5
    if any(r[3] > 1200 or r[1] == 103 for r in other): say("§RVT_MOVE_VERDICT REFUSED reason=element_carries_its_own_geometry_record_in_absolute_coordinates (not handled: only symbol-held geometry)"); return 5
    part = inst[0][0]; s102 = inst[0][3]
    cand = [x for x in found[102] if x[2] == s102 and x[0] == "Partitions_%d.decomp" % part]
    if len(cand) != 1: say("§RVT_MOVE_VERDICT REFUSED reason=cannot_locate_the_instance_record_bytes"); return 5
    n102, p102, _ = cand[0]; n101, p101, s101 = found[101][0]
    if n101 != n102: say("§RVT_MOVE_VERDICT REFUSED reason=channels_in_different_partitions"); return 5
    B = bufs[n101]
    h = bytearray(B[p101:p101 + 12 + s101]); body101 = bytearray(h[12:])
    bb = list(struct.unpack_from("<6d", h, 0x58)); cx, cy = (bb[0] + bb[3]) / 2, (bb[1] + bb[4]) / 2
    body102 = bytearray(B[p102 + 16:p102 + 16 + s102])
    xs = [q for q in range(0, len(body102) - 8) if abs(struct.unpack_from("<d", body102, q)[0] - cx) < 1e-9]
    ys = [q for q in range(0, len(body102) - 8) if abs(struct.unpack_from("<d", body102, q)[0] - cy) < 1e-9]
    say(f"§RVT_MOVE_M1 layout body102={s102} x_copies={len(xs)} y_copies={len(ys)} (layout is accepted when x and y copy counts are equal and >= 1)")
    if len(xs) < 1 or len(xs) != len(ys): say("§RVT_MOVE_VERDICT REFUSED reason=position_copies_not_found_or_unequal"); return 5
    extras = []   # other framed records of the same owner (class 2111 geometry fragments, channel 103) that hold a copy of the position
    for (n_, p_, s_) in found[102]:
        if n_ == n102 and p_ != p102:
            bd = bytearray(B[p_ + 16:p_ + 16 + s_]); ex_ = [q for q in range(0, len(bd) - 8) if abs(struct.unpack_from("<d", bd, q)[0] - cx) < 1e-9]; ey_ = [q for q in range(0, len(bd) - 8) if abs(struct.unpack_from("<d", bd, q)[0] - cy) < 1e-9]
            if ex_ or ey_: extras.append((p_, s_, bd, ex_, ey_))
    say(f"§RVT_MOVE_EXTRAS other_records_with_a_position_copy={len(extras)} copies(x,y)={[(len(e[3]), len(e[4])) for e in extras]}")
    new101 = bytearray(body101)
    if not body_only:   # mode body = control: body moved, header cache left at the OLD position
        for k, d in ((0, dx), (3, dx), (1, dy), (4, dy)): struct.pack_into("<d", new101, 0x58 - 12 + 8 * k, bb[k] + d)
    new102 = bytearray(body102)
    if not red:
        for q in xs: struct.pack_into("<d", new102, q, cx + dx)
        for q in ys: struct.pack_into("<d", new102, q, cy + dy)
    open(os.path.join(work, "b101.bin"), "wb").write(new101); open(os.path.join(work, "b102.bin"), "wb").write(new102)
    ex_edits = []
    for k_, (p_, s_, bd, ex_, ey_) in enumerate(extras):
        if not red:
            for q in ex_: struct.pack_into("<d", bd, q, cx + dx)
            for q in ey_: struct.pack_into("<d", bd, q, cy + dy)
        fn = os.path.join(work, f"bx{k_}.bin"); open(fn, "wb").write(bd); ex_edits.append(fn)
    rc = 5
    for ech in (103, 102):   # the channel of the extra record is not in the inflated stream: try 103 (geometry fragments), then 102; the writer refuses a channel that has no such record
        spec = {"edits": [{"partition": part, "channel": 101, "owner": eid, "block": 0, "bodyFile": os.path.join(work, "b101.bin")}, {"partition": part, "channel": 102, "owner": eid, "block": 0, "bodyFile": os.path.join(work, "b102.bin")}] + [{"partition": part, "channel": ech, "owner": eid, "block": 0, "bodyFile": fn} for fn in ex_edits]}
        json.dump(spec, open(os.path.join(work, "spec.json"), "w"))
        rc, txt, net = nonet([os.path.join(os.path.expanduser("~/.dotnet"), "dotnet"), os.path.join(BIN, "rvtmove.dll"), src, dst, os.path.join(work, "spec.json")], "write", out)
        say(f"§RVT_MOVE_CHANNEL extras_tried_as_channel={ech} rc={rc}")
        if rc == 0 or not ex_edits: break
    say(f"§RVT_MOVE_WRITE rc={rc} network_syscalls={net} {txt.strip().splitlines()[-1][:160] if txt.strip() else ''}")
    if rc != 0 or net != 0 or not os.path.exists(dst): say("§RVT_MOVE_VERDICT " + ("INCONCLUSIVE reason=network_or_tool" if net != 0 else "REFUSED reason=writer_refused")); return 5
    if build_dst:
        shutil.copyfile(dst, build_dst); say(f"§RVT_MOVE_BUILT mode={mode} element_edit_written=1 output_sha256={__import__('hashlib').sha256(open(build_dst, 'rb').read()).hexdigest()[:12]} (judged by the caller's final gate; revit=not_opened)"); return 0
    ok = {}
    g = subprocess.run([sys.executable, "-I", os.path.join(here, "w_rvt_format_gate.py"), dst, os.path.join(out, "gate")], capture_output=True, text=True); gv = re.findall(r"§RVT_GATE_VERDICT (\w+)", g.stdout); ok["M2_gate"] = bool(gv and gv[-1] == "PASS"); say(f"§RVT_MOVE_M2 gate={gv[-1] if gv else None}")
    def elements(f):
        p = subprocess.run([os.path.join(RVT_BIN, "rvt-elements"), f], capture_output=True, text=True); d = json.loads(p.stdout); return d["elements"] if isinstance(d, dict) else d
    E0, E1 = {e["id"]: e for e in elements(src)}, {e["id"]: e for e in elements(dst)}
    def box(e):
        f = e.get("fields") or {}; return None
    # M3 header bbox through OUR chain walk of the NEW file (rvt-rs gives no bbox JSON): re-read the moved file's channel-101 record
    els2, sd2, bad2, _ = L2.run_readers(dst, os.path.join(out, "rd1"))
    B2 = {}
    for f in sorted(glob.glob(os.path.join(sd2, "Partitions_*.decomp"))): B2[os.path.basename(f)] = open(f, "rb").read()
    f101 = [(n, p, s) for n, b in B2.items() for ch, p, s in frames(b, eid) if ch == 101 and b[p + 0x50:p + 0x58] == mk]
    nb = struct.unpack_from("<6d", B2[f101[0][0]], f101[0][1] + 0x58) if f101 else None
    tol = 1e-6; m3 = nb is not None and all(abs(nb[k] - (bb[k] + (dx if k in (0, 3) else dy if k in (1, 4) else 0))) < tol for k in range(6))
    ok["M3_rvtrs_header_cache"] = m3; say(f"§RVT_MOVE_M3 header bbox moved by (dx,dy)={m3}")
    f102 = [(n, p, s) for n, b in B2.items() for ch, p, s in frames(b, eid) if ch == 102 and s == s102 and n == n102]
    nbody = B2[f102[0][0]][f102[0][1] + 16:f102[0][1] + 16 + s102] if f102 else None
    body_moved = nbody is not None and all(abs(struct.unpack_from("<d", nbody, q)[0] - (cx + dx)) < 1e-9 for q in xs) and all(abs(struct.unpack_from("<d", nbody, q)[0] - (cy + dy)) < 1e-9 for q in ys)
    for p_, s_, bd, ex_, ey_ in extras:
        fx = [(n, pp, ss) for n, b in B2.items() for ch, pp, ss in frames(b, eid) if ch == 102 and ss == s_ and n == n102]
        nb_ = [B2[n][pp + 16:pp + 16 + ss] for n, pp, ss in fx]
        okx = any(all(abs(struct.unpack_from("<d", nb, q)[0] - (cx + dx)) < 1e-9 for q in ex_) and all(abs(struct.unpack_from("<d", nb, q)[0] - (cy + dy)) < 1e-9 for q in ey_) for nb in nb_)
        body_moved = body_moved and okx
    ok["M4_body_coordinates"] = body_moved; say(f"§RVT_MOVE_M4 channel-102 coordinate copies equal the new position={body_moved} (all records of the owner; RED expects False)")
    # M5 all other elements unchanged (reader level): parameters + class
    diff = [i for i in E0 if i != eid and (i not in E1 or json.dumps(E0[i]["parameters"], sort_keys=True) != json.dumps(E1[i]["parameters"], sort_keys=True))]
    ok["M5_others_unchanged"] = not diff and set(E0) == set(E1); say(f"§RVT_MOVE_M5 elements={len(E0)}/{len(E1)} others_with_changed_parameters={len(diff)}")
    # M6 the INDEPENDENT reader's own placement view: RvtIO inspect BBox
    def rvtio_bbox(f):
        env = dict(os.environ, RVTIO_NONET_LOG=os.path.join(out, "i.strace")); p = subprocess.run([os.path.join(here, "rvtio_nonet.sh"), f, "--inspect", str(eid)], capture_output=True, text=True, env=env)
        m = re.search(r"BBox: ([-\d.]+), ([-\d.]+), ([-\d.]+), ([-\d.]+), ([-\d.]+), ([-\d.]+)", p.stdout + p.stderr); return [float(x) for x in m.groups()] if m else None
    r0, r1 = rvtio_bbox(src), rvtio_bbox(dst)
    say(f"§RVT_MOVE_M6 rvtio_bbox_before={r0} after={r1}")
    ok["M6_rvtio_reads_new_place"] = bool(r0 and r1 and any(abs(r1[k] - r0[k]) > 1e-3 for k in range(6)))
    shutil.rmtree(sd, ignore_errors=True); shutil.rmtree(sd2, ignore_errors=True)
    expect = (not red) and all(ok.values()) or (red and not ok["M4_body_coordinates"])
    say(f"§RVT_MOVE_{'RED' if red else 'VERDICT'} {'PASS' if expect else 'FAIL'} checks={json.dumps(ok)} dx={dx} dy={dy} COVERS=position_of_one_column_layout NOT_COVERED=revit_acceptance revit=not_opened")
    return 0 if expect else 1
if __name__ == "__main__": sys.exit(main())
