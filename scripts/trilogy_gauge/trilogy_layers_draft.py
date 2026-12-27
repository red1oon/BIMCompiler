#!/usr/bin/env python3
# DRAFT 2026-12-27. The Trilogy, layer by layer, on ONE ladder (not a percentage of a rival). A layer stands on the highest step its record supports.
# Steps: 1 proof of concept / on trial · 2 built and witnessed on sample buildings · 3 built and witnessed on every shipped building (or the whole dictionary)
#        4 completed by a person who did not build it, with the guide alone · 5 Beta: every row of the Beta check sheet ticked.
# Each row: layer, step now, what the step rests on, what the next step needs. "thin" = placed from summaries only, to be checked in that layer's own record.
import matplotlib; matplotlib.use("Agg")
import matplotlib.pyplot as plt
from matplotlib.patches import FancyBboxPatch, Patch
STEPS = ["on trial", "witnessed\non samples", "witnessed\non every\nbuilding", "done by\nan outsider", "Beta"]
ROWS = [
 ("Viewer: open, find, clash, ask", 3, "the residents open and are searched; guides and first steps live", "its Beta rows V1-V7 done by an outsider", True),
 ("BIM 4D: schedule", 3, "generated on every building; order by method and location judged on nine buildings; Gantt editor merged", "a planner outside the team edits a schedule with the guide", False),
 ("BIM 5D: cost", 3, "cost from the model on one basis, rates editable; the CAPEX chain carries it to the ERP", "an outside estimator checks a bill of quantities", False),
 ("BIM 6D: carbon", 2, "embodied carbon tab, on trial since 2026-12-10; one material per element; no operational energy", "every layer of a wall counted; run on every building", False),
 ("BIM 7D: asset life", 1, "asset register from a template in the offline engine; not found as a Viewer feature", "shown in the Viewer and witnessed", True),
 ("Modeller: authoring", 3, "draw, types, families, levels, Move Grid on every resident; about 59 % of Revit's ground (scorecard 2026-12-26)", "stairs, curtain walls; its Beta rows M1-M7", False),
 ("ERP: trade cycle and books", 4, "twin of legacy iDempiere checked window by window (295 of 295); CAPEX UAT 86 of 86, signed by a client", "its Beta rows E1-E7; the paused look-and-feel slices", False),
 ("Team integration", 2, "sealed relay, signed history, key grants, BCF round trip: merged and witnessed; no outside team has used it", "a real team session, witnessed", True),
 ("UAT kit", 4, "guide, reference pack, checker page, dry run, film: complete for the CAPEX chain and signed", "an instance per Trilogy app (0 of 49 Beta rows ticked)", False),
 ("Friendliness: guides, ask, films", 2, "guides live, 18 languages in the Viewer and 11 in the ERP, ask in plain words; no course, films not confirmed on today's screens", "Beta C1 course and C2 films confirmed", True),
]
BLUE, ORANGE, TRACK, INK, INK2 = "#257de0", "#f47230", "#ececec", "#191919", "#666666"
fig, ax = plt.subplots(figsize=(16.5, 8.4), dpi=130); fig.patch.set_facecolor("white"); H = 0.5
for i, (name, n, base, nxt, thin) in enumerate(ROWS):
    y = len(ROWS) - 1 - i
    for k in range(5):
        col = BLUE if k < n else ORANGE if k == n else TRACK
        ax.add_patch(FancyBboxPatch((k * 1.0 + 0.04, y - H / 2), 0.92, H, boxstyle="round,pad=0,rounding_size=0.08", fc=col, ec="none", alpha=1 if k != n else 0.55))
    ax.text(-0.12, y + 0.02, name + ("  *" if thin else ""), ha="right", va="center", fontsize=11.5, color=INK)
    ax.text(5.15, y + 0.13, base, ha="left", va="center", fontsize=8.6, color=INK)
    ax.text(5.15, y - 0.17, "next: " + nxt, ha="left", va="center", fontsize=8.6, color=ORANGE)
for k, s in enumerate(STEPS): ax.text(k + 0.5, len(ROWS) - 0.42, s, ha="center", va="bottom", fontsize=8.5, color=INK2)
ax.set_xlim(-4.6, 17.5); ax.set_ylim(-0.7, len(ROWS) + 0.35); ax.axis("off")
avg = sum(r[1] for r in ROWS) / len(ROWS)
fig.text(0.02, 0.955, f"The Trilogy, layer by layer: how far each has been proven   (DRAFT)", fontsize=16, fontweight="bold", color=INK, ha="left")
fig.text(0.02, 0.92, f"One ladder for every layer. Blue = the steps reached; pale orange = the next step. Average step {avg:.1f} of 5. No layer is Beta.", fontsize=10.5, color=INK2, ha="left")
fig.text(0.02, 0.012, "DRAFT 2026-12-27: each layer placed by one reading of its record, not by a measurement.  * = placed from summaries only, to be checked in that layer's own record.", fontsize=8.5, color=INK2, ha="left")
plt.subplots_adjust(left=0.01, right=0.99, top=0.86, bottom=0.05); fig.savefig("Trilogy_layers_DRAFT_2026-12-27.png", facecolor="white")
print(f"§CHART rows={len(ROWS)} average_step={avg:.1f} thin={sum(1 for r in ROWS if r[4])}")
