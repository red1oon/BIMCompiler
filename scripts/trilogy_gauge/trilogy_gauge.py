#!/usr/bin/env python3
# ⚠ DO NOT REMOVE — the one-page Trilogy gauge for followers (prompts/BETA_LANE.md, "a one-page gauge"). One ROWS block; read the §GAUGE lines.
# Form follows revit_gap_chart.py: blue = built and witnessed, orange = the next step, grey = the gap. Steps, not percentages (no yardstick is named).
# Every placing is a judgment from the lane records, not a measurement. usage: python3 trilogy_gauge.py [out.png]
import sys, matplotlib; matplotlib.use("Agg")
import matplotlib.pyplot as plt
from matplotlib.patches import FancyBboxPatch, Patch
STEPS = ["On trial", "Proven on\nsamples", "Proven\nacross the board", "Done by\nan outsider", "Beta"]
ROWS = [  # group, layer, step reached, next step in a follower's words
 ("The apps", "Viewer", 3, "an outsider completes its check sheet"),
 ("The apps", "Modeller", 3, "stairs and curtain walls; then an outsider"),
 ("The apps", "ERP", 3, "an outsider completes its check sheet"),
 ("Across the model", "4D + 5D: time and cost", 3, "a planner and an estimator check it"),
 ("Across the model", "6D + 7D: carbon and asset life", 1, "prove it on sample buildings"),
 ("Around it", "Team integration", 2, "a real team session"),
 ("Around it", "User acceptance test", 2, "one test each for Viewer, Modeller, ERP"),
 ("Around it", "Friendliness: guides and films", 2, "course workshop; films on today's screens"),
 ("Around it", "Carry on without AI (JASAD)", 3, "the owner's no-AI drill"),
]
BLUE, ORANGE, TRACK, INK, INK2 = "#257de0", "#f47230", "#ececec", "#191919", "#666666"
fig, ax = plt.subplots(figsize=(13, 8), dpi=140); fig.patch.set_facecolor("white"); H = 0.56; y = 0; last = None
for group, name, n, nxt in ROWS:
    if group != last: y -= 0.75 if last else 0; ax.text(-3.0, y + 0.55, group.upper(), fontsize=9.5, fontweight="bold", color=INK2); last = group
    for k in range(5):
        ax.add_patch(FancyBboxPatch((k + 0.04, y - H / 2), 0.92, H, boxstyle="round,pad=0,rounding_size=0.08", fc=BLUE if k < n else ORANGE if k == n else TRACK, ec="none"))
    ax.text(-0.12, y, name, ha="right", va="center", fontsize=12.5, color=INK)
    ax.text(5.15, y, nxt, ha="left", va="center", fontsize=10.5, color=INK)
    y -= 0.85
for k, s in enumerate(STEPS): ax.text(k + 0.5, 1.0, s, ha="center", va="bottom", fontsize=10, color=INK2)
ax.text(5.15, 1.0, "Next", ha="left", va="bottom", fontsize=10, color=ORANGE, fontweight="bold")
ax.set_xlim(-3.05, 8.6); ax.set_ylim(y + 0.3, 1.6); ax.axis("off")
fig.text(0.03, 0.95, "BIM OOTB: how far is the Trilogy?", fontsize=20, fontweight="bold", color=INK)
fig.text(0.03, 0.91, "Viewer, Modeller and ERP. Nothing is Beta yet: Beta needs every row of the public check sheet ticked.", fontsize=12, color=INK2)
fig.legend(handles=[Patch(color=BLUE, label="Built and proven"), Patch(color=ORANGE, label="Next step (not yet proven)"), Patch(color=TRACK, label="Still ahead")], loc="lower left", bbox_to_anchor=(0.02, 0.04), ncol=3, frameon=False, fontsize=10.5)
fig.text(0.03, 0.02, "27 December 2026. Each placing is the team's judgment from its own test records, not a measurement. Beta check sheet: red1oon.github.io/BIMCompiler/BetaCheckSheet", fontsize=8.8, color=INK2)
plt.subplots_adjust(left=0.02, right=0.98, top=0.87, bottom=0.11); fig.savefig(sys.argv[1] if len(sys.argv) > 1 else "Trilogy_gauge.png", facecolor="white")
for g, name, n, nxt in ROWS: print(f"§GAUGE_ROW {name} step={n} next=[{nxt}]")
print(f"§GAUGE rows={len(ROWS)} beta={sum(1 for r in ROWS if r[2] == 5)}")
