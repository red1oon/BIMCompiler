#!/usr/bin/env python3
# ⚠ DO NOT REMOVE — §RVT-PAGE-HANDLER (prompts/MODELLER_MASTER.md): the ONE owner of Revit's page check bytes. Witness: W-RVT-PAGE-CODEC
# (w_rvt_page_codec.py). Read the log after every run.
#
# Port of RvtIO src/RvtIO/Writing/PageCodec.cs — MIT License, Copyright (c) 2026 mahach666 (https://github.com/mahach666/RvtIO).
# Permission is hereby granted, free of charge, to any person obtaining a copy of this software and associated documentation files (the
# "Software"), to deal in the Software without restriction, including without limitation the rights to use, copy, modify, merge, publish,
# distribute, sublicense, and/or sell copies of the Software, and to permit persons to whom the Software is furnished to do so, subject to the
# following conditions: The above copyright notice and this permission notice shall be included in all copies or substantial portions of the
# Software. THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND.
#
# Layout (RvtIO): a page, read as a little-endian bit string, is split into D interleaved lanes (bit k -> lane k mod D). Each lane is a Hamming
# code with generator y^p + y^tap + 1: k data bits then p parity bits, parity = D(y) * y^(2^p - 1 - k) mod g(y), D(y) = sum d_i y^i. A full page:
# D = 255, p = 11, tap = 9, k = 2,036 (519,168 payload bits + 12 zero bits), 65,249 stored bytes. A last page uses the first short code that
# holds it, or an odd lane count of full-length lanes. This file computes; it never guesses: a layout it cannot match is reported, not sealed.
import numpy as np

PAYLOAD, STRIDE = 64_896, 65_249
LANE_DATA, PAR, FULL_LANES, SLACK, SHORT_LANES, SMALLEST_TAIL = 2_036, 11, 255, 2, 65, 82
SHORT_TAIL_CODES = [(4, 3, 77, 4), (5, 3, 79, 4), (6, 5, 77, 4), (7, 6, 85, 5), (9, 5, 81, 7), (11, 9, 65, 9)]
MIN_TAIL, MAX_TAIL = 44, PAYLOAD - 1
_CM = {}


def _contrib(p, tap, k):
    """k x p matrix: row i = coefficients (y^0..y^(p-1)) of y^(i + N - k) mod g, N = 2^p - 1."""
    key = (p, tap, k)
    if key in _CM: return _CM[key]
    N, g = (1 << p) - 1, (1 << p) | (1 << tap) | 1
    r = 1
    for _ in range(N - k):
        r <<= 1
        if r >> p & 1: r ^= g
    C = np.zeros((k, p), np.uint8)
    for i in range(k):
        C[i] = [(r >> b) & 1 for b in range(p)]
        r <<= 1
        if r >> p & 1: r ^= g
    _CM[key] = C
    return C


def _bits(b):
    return np.unpackbits(np.frombuffer(bytes(b), np.uint8), bitorder="little")


def _parity_bits(block_bits, lanes, code_bits, p, tap):
    k = code_bits - p
    d = block_bits[: lanes * k]
    if d.size < lanes * k: d = np.concatenate([d, np.zeros(lanes * k - d.size, np.uint8)])
    par = (d.reshape(k, lanes).T.astype(np.int32) @ _contrib(p, tap, k).astype(np.int32)) & 1   # lanes x p
    return par.T.reshape(-1).astype(np.uint8)                                                     # plane-major: bit k*lanes + plane*lanes + lane


def seal(block, lanes, code_bits=LANE_DATA + PAR, p=PAR, tap=9):
    """block: bytes of exactly ceil(lanes*code_bits/8); its data bits are kept, everything after them is cleared, then parity is written."""
    nbits = len(block) * 8
    assert nbits >= lanes * code_bits, "block too short for the layout"
    bits = _bits(block).copy()
    data_end = lanes * (code_bits - p)
    bits[data_end:] = 0
    bits[data_end: data_end + lanes * p] = _parity_bits(bits, lanes, code_bits, p, tap)
    return np.packbits(bits, bitorder="little").tobytes()


def is_sealed(block, lanes, code_bits=LANE_DATA + PAR, p=PAR, tap=9):
    return seal(block, lanes, code_bits, p, tap) == bytes(block)


def _tail_stored_len(lanes):
    return (lanes * (LANE_DATA + PAR) + 7) >> 3


def _lanes_of_stored_tail(n):
    for lanes in range(SHORT_LANES + 2, FULL_LANES, 2):
        if _tail_stored_len(lanes) == n: return lanes
    return 0


def _check_short_tail(tail):
    if len(tail) < SMALLEST_TAIL or len(tail) >= _tail_stored_len(SHORT_LANES + 2): return "unsupported-tail"
    sb = len(tail) * 8
    sc, fits = sb // SHORT_LANES, sb % SHORT_LANES <= 7
    status = "unsupported-tail"
    for p, tap, _, _ in SHORT_TAIL_CODES:
        fc = (1 << p) - 1
        fl = sb // fc
        if SHORT_LANES <= fl <= FULL_LANES and fl & 1 and sb % fc <= 7:
            if is_sealed(tail, fl, fc, p, tap): return "valid"
            status = "bad-tail"
        if not fits or sc <= p or sc >= fc: continue
        if is_sealed(tail, SHORT_LANES, sc, p, tap): return "valid"
        status = "bad-tail"
    return status


def verify(stored):
    """→ (status, page): 'valid' | 'bad-page' | 'bad-tail' | 'unsupported-tail' and the first bad page index (or the page count)."""
    page, at = 0, 0
    while len(stored) - at >= STRIDE:
        if not is_sealed(stored[at:at + STRIDE], FULL_LANES): return "bad-page", page
        at += STRIDE; page += 1
    rest = len(stored) - at
    if rest == 0: return "valid", page
    lanes = _lanes_of_stored_tail(rest)
    if lanes == 0: return _check_short_tail(stored[at:]), page
    return ("valid" if is_sealed(stored[at:], lanes) else "bad-tail"), page


def _tail_layout(length):
    for p, tap, max_lanes, reserved in SHORT_TAIL_CODES:
        fc = (1 << p) - 1; cap = fc - p; db = length * 8 + reserved
        if db > max_lanes * cap: continue
        if db <= SHORT_LANES * cap: return SHORT_LANES, (db + SHORT_LANES - 1) // SHORT_LANES + p, p, tap
        return ((db + cap - 1) // cap) | 1, fc, p, tap
    return ((8 * (length + SLACK) + LANE_DATA - 1) // LANE_DATA) | 1, LANE_DATA + PAR, PAR, 9


def encode(content):
    """content (the stream's payload, check bytes removed) → stored bytes, every page sealed. Refuses a last page RvtIO does not write."""
    n = len(content)
    tail = 0 if n == 0 else (n - 1) % PAYLOAD + 1
    if tail < MIN_TAIL or tail > MAX_TAIL: raise ValueError(f"last page would hold {tail} bytes; only {MIN_TAIL}..{MAX_TAIL} are written")
    pages = (n - tail) // PAYLOAD
    out = bytearray()
    for i in range(pages):
        out += seal(content[i * PAYLOAD:(i + 1) * PAYLOAD] + bytes(STRIDE - PAYLOAD), FULL_LANES)
    lanes, cb, p, tap = _tail_layout(tail)
    blk = content[pages * PAYLOAD:] + bytes((lanes * cb + 7) // 8 - tail)
    out += seal(blk, lanes, cb, p, tap)
    return bytes(out)


def strip(stored):
    """Stored → payload, the way the readers do it (full pages lose their check bytes; the last page is kept whole)."""
    full = len(stored) // STRIDE
    return b"".join(stored[i * STRIDE:i * STRIDE + PAYLOAD] for i in range(full)) + stored[full * STRIDE:]
