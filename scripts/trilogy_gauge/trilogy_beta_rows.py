#!/usr/bin/env python3
# Trilogy to Beta: counts read from BIMCompiler docs/BetaCheckSheet.md at origin/master 017122552 (2026-12-27). No score is judged here: a row is ticked, or it is not.
import matplotlib; matplotlib.use("Agg")
import matplotlib.pyplot as plt
from matplotlib.patches import FancyBboxPatch, Patch
# app, [(group, rows, ticked, nightly check exists but not passing)]
ROWS = [
 ("Viewer",   [("Main tasks V1-V7", 7, 0, 0), ("Course and films C1-C2", 2, 0, 0), ("Independent check C3a, C3c", 2, 0, 0), ("Code fitness C4a-c", 3, 0, 0), ("Supported list, outside sign-off", 2, 0, 0)]),
 ("Modeller", [("Main tasks M1-M7", 7, 0, 1), ("Course and films C1-C2", 2, 0, 0), ("Independent check C3b", 1, 0, 0), ("Code fitness C4a-c", 3, 0, 0), ("Supported list, outside sign-off", 2, 0, 0)]),
 ("ERP",      [("Main tasks E1-E7", 7, 0, 0), ("Course and films C1-C2", 2, 0, 0), ("Independent check C3c, C3d", 2, 0, 0), ("Code fitness C4a-c", 3, 0, 0), ("Supported list, outside sign-off", 2, 0, 0)]),
 ("Across all three", [("T1 CAPEX UAT chain, T2 next release", 2, 0, 1)]),
]
BLUE, ORANGE, TRACK, INK, INK2 = "#257de0", "#f47230", "#ececec", "#191919", "#666666"
flat = [(a, g, n, t, c) for a, gs in ROWS for g, n, t, c in gs]
tot = sum(n for *_, n, _, _ in flat); done = sum(t for *_, t, _ in flat); chk = sum(c for *_, c in flat)
fig, ax = plt.subplots(figsize=(11, 8.6), dpi=130); fig.patch.set_facecolor("white"); H = 0.56; M = 7
y = len(flat) + len(ROWS) - 1
for a, gs in ROWS:
    an = sum(n for _, n, _, _ in gs); at = sum(t for _, _, t, _ in gs)
    ax.text(-0.15, y + 0.02, f"{a}   {at} of {an} ticked", ha="left", va="center", fontsize=12.5, color=INK, fontweight="bold"); y -= 1
    for g, n, t, c in gs:
        for k in range(n):
            col = BLUE if k < t else ORANGE if k < t + c else TRACK
            ax.add_patch(FancyBboxPatch((3.2 + k * 0.52, y - H / 2), 0.44, H, boxstyle="round,pad=0,rounding_size=0.06", fc=col, ec="none"))
        ax.text(3.0, y, g, ha="right", va="center", fontsize=10.5, color=INK)
        ax.text(3.2 + M * 0.52 + 0.15, y, f"{t} of {n}" + (f"   ({c} has a nightly check, not passing)" if c else ""), ha="left", va="center", fontsize=10.5, color=INK2)
        y -= 1
ax.set_xlim(-0.2, 11.5); ax.set_ylim(-0.8, len(flat) + len(ROWS) - 0.2); ax.axis("off")
fig.text(0.02, 0.955, f"The Trilogy to Beta:  {done} of {tot} rows ticked", fontsize=17, fontweight="bold", color=INK, ha="left")
fig.text(0.02, 0.92, "One box per row of the Beta check sheet. A row counts only when a person ticked it on the live version. Sheet opened 2026-12-27.", fontsize=10.5, color=INK2, ha="left")
ax.legend(handles=[Patch(color=BLUE, label="Ticked"), Patch(color=ORANGE, label="A nightly check exists, not passing (M7 FAIL, T1 INCONCLUSIVE)"), Patch(color=TRACK, label="Not yet")], loc="upper left", frameon=False, fontsize=10, ncol=3, bbox_to_anchor=(-0.02, 1.06), handlelength=1.4, columnspacing=1.6)
fig.text(0.02, 0.015, "Counts, not judgment. Source: BIMCompiler docs/BetaCheckSheet.md (origin/master 017122552). Nightly cells as the sheet states them.", fontsize=8.5, color=INK2, ha="left")
plt.subplots_adjust(left=0.03, right=0.98, top=0.86, bottom=0.05); fig.savefig("Trilogy_to_Beta_2026-12-27.png", facecolor="white")
print(f"§CHART rows={tot} ticked={done} nightly_not_passing={chk}")
