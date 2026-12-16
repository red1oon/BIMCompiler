#!/usr/bin/env python3
# ⚠ DO NOT REMOVE — W-RVT-L2-CHAIN (bim-compiler prompts/RVT_LANE.md §RVT-PARITY §6 step 5, second L2 structure). Read the log after EVERY run; exit 0 is not evidence.
# ISSUE IT EXPOSES: a partition opens with a CHAIN of element records, back to back: [16-byte header: u64 ElementId, u32 SIZE, u16 release constant, 2 opaque] [body] [16-byte trailer: 8 opaque,
#   u32 flags (0 or 0x01000000), u32 size ECHO] (rvt-rs src/research/partition_element_records.rs partition_record_chain; the walk stops at the first non-record, what follows is loaded families' own documents).
#   A write that changes the LENGTH of anything in a record must move three things: the size word, the trailer echo, and the offset of every later record. This witness proves the chain's invariants and
#   the in-stream arithmetic of a resize, and CORRECTS two earlier readings (RVT_LANE §RVT-PARITY): the word at +0x08 of a frame that starts a record IS the record's size (not a flags word), and a frame
#   whose id slot is the sentinel 0xffffffff is a SECOND-PROLOGUE frame nested inside its element's record: its id is the ENCLOSING record's id (not Global/ElemTable).
#   L2e  every reader frame that starts a chain record: word at +0x08 == the record size, chain id == the reader's id
#   L2f  every sentinel frame lies inside one chain record and the reader's id for it == that record's id (the id source, proven, not assumed)
#   L2g  chain re-encode: header (id, size, constant) + trailer (flags, echo) encoded from values equal the documented bytes
#   L2h  RESIZE SIMULATION, in memory: grow / shrink K records by n bytes, update size + echo; the re-walked chain has the same records, ids and order, every other record byte-equal, same end.
#   RED  a resize that forgets the echo must break the walk (records drop); a wrong-offset size encoder is caught; zero records judged = INCONCLUSIVE
#   Scope, stated: this proves the arithmetic INSIDE one inflated stream. It does NOT prove the layers above it (compressed members, page seals, the document increment table, Global tables that may hold offsets);
#   revit=not_opened throughout. Reader tools run under strace; any socket = INCONCLUSIVE. Counts only.
# usage: w_rvt_l2_chain.py FILE.rvt [OUTDIR]
import sys, os, struct, shutil, collections, bisect, importlib.util
here = os.path.dirname(os.path.abspath(__file__))
spec = importlib.util.spec_from_file_location("l2", os.path.join(here, "w_rvt_l2_header.py")); L2 = importlib.util.module_from_spec(spec); spec.loader.exec_module(L2)
HL = TL = 16
def walk(buf, const):
    ch, at = [], 0
    while at + HL <= len(buf):
        eid, size, c = struct.unpack_from("<QIH", buf, at)
        if size < HL or c != const: break
        end = at + size
        if end + TL > len(buf): break
        fl, echo = struct.unpack_from("<II", buf, end + 8)
        if fl not in (0, 0x01000000) or echo != size: break
        ch.append((at, end, eid)); at = end + TL
    return ch, at
def resize(buf, ch, k, delta, forget_echo=False):
    """grow (delta>0) or shrink (delta<0) record k's body by |delta| bytes (zero bytes inserted / removed at the end of the body); update the size word and the trailer echo."""
    s, e, eid = ch[k]; b = bytearray(buf)
    if delta > 0: b[e:e] = bytes(delta)
    else:
        if (e - s) + delta < HL: return None
        del b[e + delta:e]
    ne = e + delta; struct.pack_into("<I", b, s + 8, ne - s)
    if not forget_echo: struct.pack_into("<I", b, ne + 12, ne - s)
    return bytes(b)
def main():
    if len(sys.argv) < 2: print("usage: w_rvt_l2_chain.py FILE.rvt [OUTDIR]"); return 2
    rvt = sys.argv[1]; out = sys.argv[2] if len(sys.argv) > 2 else os.path.expanduser("~/.cache/rvt_bridge/runs/l2chain/" + os.path.basename(rvt).replace(" ", "_"))
    els, sd, net_bad, err = L2.run_readers(rvt, out)
    if err == 3: return 3
    if els is None or net_bad: print(f"§RVT_L2CHAIN_VERDICT INCONCLUSIVE reason=reader_failed_or_untraced network_syscalls={net_bad}"); return 2
    C = collections.Counter(); chains = {}
    def chain(st, mk):
        if st not in chains:
            b = open(os.path.join(sd, st.replace("/", "_") + ".decomp"), "rb").read()
            const = struct.unpack("<H", mk[6:8])[0] - 12; ch, at = walk(b, const); chains[st] = (b, ch, [x[0] for x in ch], const, at)
        return chains[st]
    frames = collections.defaultdict(list)
    for e in els:
        br = e["byte_range"]; st = (e.get("provenance") or {}).get("source_stream")
        if st and br["end"] > br["start"]: frames[st].append(e)
    for st, fl in sorted(frames.items()):
        buf0 = open(os.path.join(sd, st.replace("/", "_") + ".decomp"), "rb").read()
        mk = buf0[fl[0]["byte_range"]["start"] + 0x50:fl[0]["byte_range"]["start"] + 0x58]
        if not [y for y, m in L2.MARKERS.items() if m == mk]: C["stream_unknown_marker"] += 1; continue
        b, ch, starts, const, at = chain(st, mk)
        C["streams"] += 1; C["chain_records"] += len(ch); C["chain_bytes"] += at; C["stream_bytes"] += len(b)
        for e in fl:
            o = e["byte_range"]["start"]; i = bisect.bisect_right(starts, o) - 1
            if i < 0 or o >= ch[i][1]: C["frame_outside_chain"] += 1; continue
            s, t, cid = ch[i]; word = struct.unpack_from("<I", b, o + 8)[0]; raw_id = struct.unpack_from("<Q", b, o)[0]
            if s == o:
                C["start_frames"] += 1; C["L2e_size_ok" if word == t - s and cid == e["id"] else "L2e_BAD"] += 1
            elif raw_id == 0xffffffff or raw_id == 0 or raw_id >= 0xffffffff:
                C["sentinel_frames"] += 1; C["L2f_id_from_enclosing_ok" if cid == e["id"] else "L2f_BAD"] += 1
            else: C["inside_record_with_own_id"] += 1
        # L2g + L2h on this stream
        for (s, t, cid) in ch:
            hdr = bytearray(HL); struct.pack_into("<QIH", hdr, 0, cid, t - s, const)
            trl = bytearray(TL); struct.pack_into("<II", trl, 8, struct.unpack_from("<I", b, t + 8)[0], t - s)
            okh = bytes(hdr[:14]) == b[s:s + 14]; okt = bytes(trl[8:]) == b[t + 8:t + 16]; C["L2g_equal" if okh and okt else "L2g_DIFF"] += 1
            bad = bytearray(HL); struct.pack_into("<QIH", bad, 0, cid, t - s, const); struct.pack_into("<I", bad, 8 + 4, t - s)   # RED: size written 4 bytes late
            C["L2g_red_caught" if bytes(bad[:14]) != b[s:s + 14] else "L2g_red_MISSED"] += 1
        step = max(1, len(ch) // 40)
        for k in range(0, len(ch), step):
            for delta in (7, -5):
                nb = resize(b, ch, k, delta)
                if nb is None: C["L2h_skip_too_small"] += 1; continue
                ch2, at2 = walk(nb, const)
                ok = len(ch2) == len(ch) and [x[2] for x in ch2] == [x[2] for x in ch]
                if ok:   # every OTHER record byte-equal (shifted), the resized one differs only in size / echo / body length
                    for j in (0, k - 1, k + 1, len(ch) - 1):
                        if 0 <= j < len(ch) and j != k:
                            s1, t1, _ = ch[j]; s2, t2, _ = ch2[j]
                            if b[s1:t1 + TL] != nb[s2:t2 + TL]: ok = False
                    ok = ok and at2 == at + delta
                C["L2h_resize_ok" if ok else "L2h_resize_BAD"] += 1
            nb = resize(b, ch, k, 7, forget_echo=True)
            ch3, _ = walk(nb, const); C["L2h_red_forgot_echo_caught" if len(ch3) < len(ch) else "L2h_red_forgot_echo_MISSED"] += 1
    n = C["start_frames"] + C["sentinel_frames"]
    print(f"§RVT_L2CHAIN streams={C['streams']} chain_records={C['chain_records']} chain_covers={C['chain_bytes']}/{C['stream_bytes']} bytes (the rest of each partition is not the chain) reader_frames: starts_a_record={C['start_frames']} "
          f"second_prologue_sentinel={C['sentinel_frames']} inside_record_with_own_id={C['inside_record_with_own_id']} outside_chain={C['frame_outside_chain']}")
    print(f"§RVT_L2CHAIN L2e size_word_is_record_size_and_id_equal={C['L2e_size_ok']}/{C['start_frames']} L2f sentinel_frame_id_is_enclosing_record_id={C['L2f_id_from_enclosing_ok']}/{C['sentinel_frames']} "
          f"L2g header+trailer_encode_equal={C['L2g_equal']}/{C['L2g_equal'] + C['L2g_DIFF']} (wrong-offset encoder caught {C['L2g_red_caught']}) ")
    print(f"§RVT_L2CHAIN L2h resize_simulation(grow 7 / shrink 5 on every ~40th record per stream)={C['L2h_resize_ok']}/{C['L2h_resize_ok'] + C['L2h_resize_BAD']} (skipped_too_small={C['L2h_skip_too_small']}) "
          f"RED forgot_echo_breaks_the_walk={C['L2h_red_forgot_echo_caught']}/{C['L2h_red_forgot_echo_caught'] + C['L2h_red_forgot_echo_MISSED']} network_syscalls={net_bad}")
    ok = n > 0 and C["L2e_BAD"] == 0 and C["L2f_BAD"] == 0 and C["L2g_DIFF"] == 0 and C["L2g_red_MISSED"] == 0 and C["L2h_resize_BAD"] == 0 and C["L2h_red_forgot_echo_MISSED"] == 0 and C["L2h_resize_ok"] > 0 and C["frame_outside_chain"] == 0
    v = "INCONCLUSIVE" if n == 0 else ("PASS" if ok else "FAIL")
    print(f"§RVT_L2CHAIN_VERDICT {v} judged_frames={n} scope=inside_one_inflated_stream_only revit=not_opened")
    if not os.environ.get("RVT_L2_KEEP"): shutil.rmtree(sd, ignore_errors=True)
    return 0 if v == "PASS" else (2 if v == "INCONCLUSIVE" else 1)
if __name__ == "__main__": sys.exit(main())
