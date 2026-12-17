#!/usr/bin/env python3
# ⚠ DO NOT REMOVE — W-RVT-FLIP (bim-compiler prompts/RVT_LANE.md §RVT-FINAL-TEST). EXPERIMENTAL. Read the log after EVERY run.
# ISSUE IT EXPOSES: GEOM_ROTATE (the part we can infer). Across the 92 single-record columns the ONLY bytes that separate the two orientations present in the file (81 x one, 11 x the other) are the sign bits of three doubles
#   at body offsets 600 / 608 / 616 of the 1115-byte FamilyInstance record (a facing vector (., +-1, +-0)); positions aside, nothing else differs. So a 180-degree turn of a (square) column about its centre = flip those three sign bits; the header bbox does not change.
#   F1 the target is a member of that layout group and its field @600 is +-1.0, and a TEMPLATE column of the group with the opposite sign exists; after the flip the target's record equals the template's at those three bytes
#   F2 format gate PASS   F3 every other byte of the record and every other element unchanged   RED: write unchanged = F1 must report "not flipped". Only a 180-degree turn is inferable (a 90-degree turn needs the other facing vectors, not present in this file).
# usage: w_rvt_flip.py SOURCE.rvt ELEMENT_ID OUTDIR [--build-only DST.rvt]
import sys, os, struct, glob, json, shutil, subprocess, importlib.util, re
here = os.path.dirname(os.path.abspath(__file__))
def load(n):
    sp = importlib.util.spec_from_file_location(n, os.path.join(here, n + ".py")); m = importlib.util.module_from_spec(sp); sp.loader.exec_module(m); return m
L2 = load("w_rvt_l2_header"); MV = load("w_rvt_move")
BIN = os.environ.get("RVTMOVE_BIN", MV.BIN)
def say(s): print(s, flush=True)
SIGN = (607, 615, 623)
def main():
    argv = sys.argv[1:]; build_dst = None
    for i_, x_ in enumerate(argv):
        if x_ == "--build-only": build_dst = argv[i_ + 1]
    a = [x for i_, x in enumerate(argv) if not x.startswith("--") and not (i_ > 0 and argv[i_ - 1] == "--build-only")]
    if len(a) < 3: print("usage: w_rvt_flip.py SOURCE.rvt ELEMENT_ID OUTDIR [--build-only DST]"); return 2
    src0, eid, out = a[0], int(a[1]), a[2]
    if subprocess.run(["git", "-C", out if os.path.isdir(out) else os.path.dirname(out) or ".", "rev-parse", "--show-toplevel"], capture_output=True).returncode == 0: say("§RVT_FLIP_REFUSE OUTDIR inside a git repo"); return 3
    os.makedirs(out, exist_ok=True); work = os.path.join(out, "work"); shutil.rmtree(work, ignore_errors=True); os.makedirs(work)
    src = os.path.join(work, "src.rvt"); shutil.copyfile(src0, src); dst = os.path.join(work, "flipped.rvt")
    els, sd, bad, err = L2.run_readers(src, os.path.join(out, "rd0"))
    if els is None or bad: say("§RVT_FLIP_VERDICT INCONCLUSIVE reason=reader_failed_or_untraced"); return 2
    cols = [e["id"] for e in els if e["class_name"] == "Column"]; bufs = {}; recs = {}
    for f in sorted(glob.glob(os.path.join(sd, "Partitions_*.decomp"))):
        n = os.path.basename(f); b = open(f, "rb").read(); bufs[n] = b
        for i in cols:
            for ch, p, s in MV.frames(b, i):
                if ch == 102 and s > 200: recs.setdefault(i, []).append((n, p, s))
    grp = {i: r for i, r in recs.items() if sorted(s for n, p, s in r) == [300, 1115]}
    if eid not in grp: say("§RVT_FLIP_VERDICT REFUSED reason=target_not_in_the_1115_300_column_group"); return 5
    body = lambda i: next(bufs[n][p + 16:p + 16 + s] for n, p, s in grp[i] if s == 1115)
    sgn = lambda b: struct.unpack_from("<d", b, 600)[0]
    tb = bytearray(body(eid)); cur = sgn(bytes(tb)); tmpl = [i for i in grp if i != eid and sgn(body(i)) * cur < 0]
    say(f"§RVT_FLIP_F1 group={len(grp)} target_facing_y={cur} template_columns_with_opposite_sign={len(tmpl)}")
    if abs(abs(cur) - 1.0) > 1e-9 or not tmpl: say("§RVT_FLIP_VERDICT REFUSED reason=no_opposite_template_or_field_not_a_unit_facing"); return 5
    for q in SIGN: tb[q] ^= 0x80
    tb_t = body(tmpl[0]); same_as_template = all(tb[q] == tb_t[q] for q in SIGN)
    say(f"§RVT_FLIP_F1b flipped sign bytes equal a template column's: {same_as_template}")
    if not same_as_template: say("§RVT_FLIP_VERDICT REFUSED reason=flip_does_not_reproduce_the_template"); return 5
    n_, p_, s_ = next(x for x in grp[eid] if x[2] == 1115); part = int(re.search(r"Partitions_(\d+)", n_).group(1)); fn = os.path.join(work, "b.bin"); open(fn, "wb").write(tb)
    json.dump({"edits": [{"partition": part, "channel": 102, "owner": eid, "block": 0, "bodyFile": fn}]}, open(os.path.join(work, "spec.json"), "w"))
    rc, txt, net = MV.nonet([os.path.join(os.path.expanduser("~/.dotnet"), "dotnet"), os.path.join(BIN, "rvtmove.dll"), src, dst, os.path.join(work, "spec.json")], "write", out)
    say(f"§RVT_FLIP_WRITE rc={rc} network_syscalls={net} {txt.strip().splitlines()[-1][:120] if txt.strip() else ''}")
    if rc != 0 or net != 0 or not os.path.exists(dst): say("§RVT_FLIP_VERDICT REFUSED reason=writer_refused_or_network"); return 5
    if build_dst: shutil.copyfile(dst, build_dst); say(f"§RVT_FLIP_BUILT output={os.path.basename(build_dst)} (EXPERIMENTAL; judged by the caller)"); return 0
    g = subprocess.run([sys.executable, "-I", os.path.join(here, "w_rvt_format_gate.py"), dst, os.path.join(out, "gate")], capture_output=True, text=True); gv = re.findall(r"§RVT_GATE_VERDICT (\w+)", g.stdout)
    els2, sd2, _, _ = L2.run_readers(dst, os.path.join(out, "rd1")); nb = None
    for f in sorted(glob.glob(os.path.join(sd2, "Partitions_*.decomp"))):
        b = open(f, "rb").read()
        for ch, p, s in MV.frames(b, eid):
            if ch == 102 and s == 1115: nb = b[p + 16:p + 16 + s]
    old = body(eid); diff = [q for q in range(1115) if nb is not None and nb[q] != old[q]]
    ok = bool(gv and gv[-1] == "PASS") and nb is not None and diff == list(SIGN)
    say(f"§RVT_FLIP_F3 gate={gv[-1] if gv else None} bytes_changed_in_the_record={diff} (expected {list(SIGN)})")
    say(f"§RVT_FLIP_VERDICT {'PASS' if ok else 'FAIL'} EXPERIMENTAL COVERS=180_degree_turn_of_a_square_column NOT_COVERED=90_degree_turn,revit_acceptance revit=not_opened"); return 0 if ok else 1
if __name__ == "__main__": sys.exit(main())
