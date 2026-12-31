# ⚠ DO NOT REMOVE — browser memory and speed: read before adding geometry or a heavy pass
**These rules bind exactly as if they stood in `CLAUDE.md`.** Moved here word for word on 2026-12-31, so that a session loads them only for the work they are about. Where a dated fact is out of date, the line above it says so.

## ⚡ PERF BUDGET — consider while coding (proposed 2026-10-06; data: `docs/BrowserScaleBenchmark.md`)
Measured, not guessed: in one tab the binding limit is **memory, not draw speed**. Heap ≈ **0.17 GB per million vertices** (fit over
HHS / Hospital / JELAPANG bake logs); JELAPANG (22 M verts) peaks 3.4–3.8 GB while a render pass costs ~6 ms on an RTX 4060 laptop.
- **Count vertices, not elements.** Before adding geometry (welds, clones, silhouettes, prewarm meshes) state its vertex/heap cost;
  `§DUCT_SILHOUETTE`/`§MEP_SMOOTH_NORMALS` style passes must log verts added.
- **Release what is off screen.** DLOD saves draws but disposes nothing — new geometry paths should support evict-behind; streaming
  (httpvfs range reads, chainage tiles §J) is the growth path, not more RAM.
- **Never duplicate big buffers** (a second copy of vertices/normals in JS = +heap); prefer typed-array views and on-demand reads.
- **Save deltas, not the DB** — whole-DB rewrites (KRN_PERSIST) scale with model size.
- **Occlusion helps draws only** (dlod_nav OCCL, > 20k elements) — it does not move the memory threshold.
- **Log the cost:** heap (performance.memory) and verts in a `§` line at the end of any heavy pass, so the bake log keeps the benchmark current.
Phones (~0.6 GB per tab, unverified) fit only ~4 M verts as a whole model — design new features so they degrade, not crash.
