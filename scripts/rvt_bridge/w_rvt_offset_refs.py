#!/usr/bin/env python3
# ⚠ DO NOT REMOVE — W-RVT-OFFSET-REFS (bim-compiler prompts/RVT_LANE.md §RVT-PARITY §6, after W-RVT-L2-CHAIN). Read the log after EVERY run; exit 0 is not evidence.
# ISSUE IT EXPOSES: a length-changing write moves every later record of a partition (W-RVT-L2-CHAIN L2h). If some other stream stores a record's OFFSET, that offset goes stale and Revit would read garbage;
#   if none does, the length change is contained in the chain + the layers that wrap it. This witness asks: does any NON-partition stream (Global/*, Formats/Latest, Contents) hold u32 values equal to the
#   inflated START offset of chain records MORE OFTEN THAN CHANCE? Chance is measured, not assumed: the same count for the record starts shifted by +3, +16, -5 (offsets that are not record starts).
#   VERDICT per stream: REFERENCES if distinct hits(starts) > 3 x max(control) + 10; CLEAN if hits <= 1.5 x max(control) + 10; otherwise UNCLEAR (reported, never rounded to clean).
#   RED: a synthetic stream that really contains 200 true starts is flagged REFERENCES (the detector can say yes); a synthetic stream of 200 non-starts is CLEAN. Zero streams judged = INCONCLUSIVE.
#   Limits, stated: u32-aligned values only (not u64, not unaligned, not relative or compressed-coordinate offsets, not stored-stream offsets inside the partition header chunk table: that is the NEXT probe);
#   starts below 300,000 are left out because small integers (ids, counts) collide with them. "CLEAN" therefore means "no u32 reference found", not "none exists". revit=not_opened throughout.
# usage: w_rvt_offset_refs.py FILE.rvt [OUTDIR]
import sys, os, struct, shutil, glob, collections, random, importlib.util
here = os.path.dirname(os.path.abspath(__file__))
def load(n):
    sp = importlib.util.spec_from_file_location(n, os.path.join(here, n + ".py")); m = importlib.util.module_from_spec(sp); sp.loader.exec_module(m); return m
L2 = load("w_rvt_l2_header"); CH = load("w_rvt_l2_chain")
MIN_START = 300000; SHIFTS = {"+3": 3, "+16": 16, "-5": -5}
def judge(vals_set_hits, controls):
    m = max(controls.values()) if controls else 0
    return "REFERENCES" if vals_set_hits > 3 * m + 10 else ("CLEAN" if vals_set_hits <= 1.5 * m + 10 else "UNCLEAR")
def count(buf, S, T):
    # DISTINCT values, not occurrences: a table of offsets holds MANY different ones; one constant that repeats in every entry (measured on the architecture file: the UTF-16 text "EX", 5767237,
    # 178 times, equal to one record start by coincidence) is not a reference. The first version counted occurrences and called that a table.
    n = len(buf) // 4; v = set(struct.unpack("<%dI" % n, buf[:n * 4])) if n else set()
    return len(v & S), {k: len(v & Tk) for k, Tk in T.items()}
def main():
    if len(sys.argv) < 2: print("usage: w_rvt_offset_refs.py FILE.rvt [OUTDIR]"); return 2
    rvt = sys.argv[1]; out = sys.argv[2] if len(sys.argv) > 2 else os.path.expanduser("~/.cache/rvt_bridge/runs/offrefs/" + os.path.basename(rvt).replace(" ", "_"))
    els, sd, net_bad, err = L2.run_readers(rvt, out)
    if err == 3: return 3
    if els is None or net_bad: print(f"§RVT_OFFREF_VERDICT INCONCLUSIVE reason=reader_failed_or_untraced network_syscalls={net_bad}"); return 2
    # the release constant from any reader record's marker
    mk = None
    for e in els:
        br = e["byte_range"]; st = (e.get("provenance") or {}).get("source_stream")
        if st and br["end"] > br["start"]:
            b = open(os.path.join(sd, st.replace("/", "_") + ".decomp"), "rb").read(); mk = b[br["start"] + 0x50:br["start"] + 0x58]; break
    if mk is None or not [y for y, m in L2.MARKERS.items() if m == mk]: print("§RVT_OFFREF_VERDICT INCONCLUSIVE reason=no_known_release_marker"); return 2
    const = struct.unpack("<H", mk[6:8])[0] - 12; starts = set(); psizes = set()
    for f in glob.glob(os.path.join(sd, "Partitions_*.decomp")):
        b = open(f, "rb").read(); psizes.add(len(b)); ch, _ = CH.walk(b, const); starts.update(s for s, e, i in ch if s >= MIN_START)
    T = {k: {x + d for x in starts} for k, d in SHIFTS.items()}
    res = {}; C = collections.Counter()
    for f in sorted(glob.glob(os.path.join(sd, "Global_*.decomp")) + glob.glob(os.path.join(sd, "Formats_*.decomp")) + glob.glob(os.path.join(sd, "Contents.decomp"))):
        name = os.path.basename(f).replace(".decomp", ""); b = open(f, "rb").read()
        if len(b) < 64: C["tiny_skipped"] += 1; continue
        h, ctl = count(b, starts, T); v = judge(h, ctl); res[name] = (h, ctl, v); C[v] += 1
        print(f"§RVT_OFFREF stream={name} u32s={len(b) // 4} distinct_values_equal_to_record_starts={h} controls={ctl} verdict={v}")
    # RED: planted references must be caught, non-references must not
    rnd = random.Random(7); sl = sorted(starts)
    if len(sl) < 400: print("§RVT_OFFREF_VERDICT INCONCLUSIVE reason=too_few_record_starts_for_the_RED"); return 2
    pick = rnd.sample(sl, 200); other = [x + 3 for x in rnd.sample(sl, 200)]
    noise = [rnd.randrange(1 << 28, 1 << 32) for _ in range(5000)]   # wide 32-bit noise: it must not collide with real record starts (a narrow range did, and made the RED UNCLEAR on a big file)
    planted = struct.pack("<%dI" % (len(noise) + 200), *(noise + pick)); notref = struct.pack("<%dI" % (len(noise) + 200), *(noise + other))
    hp, cp = count(planted, starts, T); hn, cn = count(notref, starts, T)
    red_yes = judge(hp, cp) == "REFERENCES"; red_no = judge(hn, cn) in ("CLEAN", "UNCLEAR")
    print(f"§RVT_OFFREF_RED planted_200_true_starts hits={hp} controls={cp} -> {judge(hp, cp)} (want REFERENCES) · 200_non_starts hits={hn} controls={cn} -> {judge(hn, cn)} (want not REFERENCES)")
    judged = len(res)
    v = "INCONCLUSIVE" if judged == 0 or not (red_yes and red_no) else ("REFERENCES_FOUND" if C["REFERENCES"] else ("PASS_WITH_UNCLEAR" if C["UNCLEAR"] else "PASS"))
    print(f"§RVT_OFFREF_VERDICT {v} streams_judged={judged} clean={C['CLEAN']} unclear={C['UNCLEAR']} references={C['REFERENCES']} record_starts_tested={len(starts)} partition_inflated_sizes_seen={len(psizes)} scope=u32_aligned_only revit=not_opened")
    if not os.environ.get("RVT_L2_KEEP"): shutil.rmtree(sd, ignore_errors=True)
    return 0 if v.startswith("PASS") else (2 if v == "INCONCLUSIVE" else 1)   # REFERENCES_FOUND exits 1: a finding the writer must act on, not a witness defect
if __name__ == "__main__": sys.exit(main())
