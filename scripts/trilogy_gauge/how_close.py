#!/usr/bin/env python3
# ⚠ DO NOT REMOVE — "How close?" for followers: each part against its own kind (owner 2026-12-27). One DATA block; read the §CLOSE lines.
# Every percentage is an ESTIMATE (judgment), not a measurement. Modeller rows are the recorded scores of revit_gap_chart.py (2026-12-26).
import sys, matplotlib; matplotlib.use("Agg")
import matplotlib.pyplot as plt
from matplotlib.patches import FancyBboxPatch as Box
BG, CARD, TRACK, INK, DIM, BLUE, ORANGE = "#0f1420", "#182032", "#2a3449", "#f2f4f8", "#93a0b8", "#3d8ef0", "#ff8a3d"
W = [20, 20, 15, 10, 10, 8, 7, 5, 5]   # Modeller layer weights, as recorded
ALL = [79, 75, 44, 18, 77, 65, 53, 48, 10]; TGT = [87, 84, 58, 30, 85, 65, 53, 62, 10]
DATA = [  # title, against, (now, next) headline or None = plain average, rows (label, now, next)
 ("MODELLER", "vs Revit", (sum(a*b for a, b in zip(W, ALL))/sum(W), sum(a*b for a, b in zip(W, TGT))/sum(W)),
  [("Modelling", 79, 87), ("Drawings & sheets", 75, 84), ("Exchange with Revit", 77, 85), ("Collaboration", 65, 65), ("Families", 44, 58), ("Content libraries", 18, 30)]),
 ("ERP", "vs iDempiere", None,
  [("Trade cycle & books", 85, 90), ("Windows, look & feel", 80, 90), ("New company & backup", 65, 75), ("Reports & processes", 50, 60), ("Plugins & extensions", 45, 60), ("Many users at once", 35, 45)]),
 ("VIEWER", "vs Navisworks / Solibri class", None,
  [("View & navigate", 85, 88), ("Find & ask", 80, 85), ("Opens IFC and Revit", 70, 80), ("Clash detection", 65, 75), ("Very large models", 55, 65), ("Rule checking", 30, 40)]),
 ("4D to 7D", "vs Synchro / cost-estimating class", None,
  [("4D schedule", 60, 70), ("5D cost", 55, 65), ("6D carbon", 25, 40), ("7D asset life", 15, 25)]),
]
PENDING = {  # what each orange bar is waiting for
 "Modelling": "stairs, curtain walls, rest of Move Grid", "Drawings & sheets": "section views, view templates, sheet sets",
 "Exchange with Revit": "28 lost elements, more kinds of edit", "Collaboration": "nothing in build", "Families": "formulas, visibility switches, nesting",
 "Content libraries": "add types from a file",
 "Trade cycle & books": "tax default and cash book in a new company", "Windows, look & feel": "remaining look-and-feel items",
 "New company & backup": "POS order in a new company", "Reports & processes": "Trial Balance with names and totals",
 "Plugins & extensions": "any module drops in, no host code", "Many users at once": "a real team session",
 "View & navigate": "phone layout checks", "Find & ask": "more kinds of question", "Opens IFC and Revit": "the elements still lost from .rvt",
 "Clash detection": "tolerance rules, issue follow-up", "Very large models": "streaming for 100,000+ elements", "Rule checking": "more building rules",
 "4D schedule": "a planner's check", "5D cost": "an estimator's check of quantities", "6D carbon": "count every layer of a wall", "7D asset life": "asset register in the Viewer",
}
fig = plt.figure(figsize=(16, 12.5), dpi=130, facecolor=BG)
ax = fig.add_axes([0, 0, 1, 1]); ax.set_xlim(0, 160); ax.set_ylim(0, 125); ax.axis("off")
def bar(x, y, w, h, c): ax.add_patch(Box((x, y), w, h, boxstyle=f"round,pad=0,rounding_size={h/2}", fc=c, ec="none"))
ax.text(5, 119.5, "BIM OOTB: how close?", fontsize=28, fontweight="bold", color=INK)
ax.text(5, 115.8, "Each part against the best-known tool of its own kind (that tool = 100%).  A browser tab, open source, no server.", fontsize=13, color=DIM)
for i, (title, vs, head, rows) in enumerate(DATA):
    x, y = 4 + (i % 2) * 77, 61 if i < 2 else 7
    ax.add_patch(Box((x, y), 75, 52, boxstyle="round,pad=0,rounding_size=1.6", fc=CARD, ec="none"))
    now, nxt = head or (sum(r[1] for r in rows)/len(rows), sum(r[2] for r in rows)/len(rows))
    ax.text(x+3, y+46.8, title, fontsize=17, fontweight="bold", color=INK); ax.text(x+3, y+43.9, vs, fontsize=11, color=DIM)
    ax.text(x+63, y+45.1, f"~{now:.0f}%", fontsize=34, fontweight="bold", color=BLUE, ha="right")
    ax.text(x+64.5, y+45.7, f"→ {nxt:.0f}%", fontsize=15, fontweight="bold", color=ORANGE)
    for k, (label, n, t) in enumerate(rows):
        yy = y + 38.4 - k * 6.6
        ax.text(x+3, yy+0.75, label, fontsize=11.5, color=INK, va="center")
        bar(x+27, yy, 40, 1.6, TRACK)
        if t > n: bar(x+27, yy, 40*t/100, 1.6, ORANGE)
        bar(x+27, yy, 40*n/100, 1.6, BLUE)
        ax.text(x+69, yy+0.75, f"{n}%", fontsize=11.5, color=INK, va="center")
        ax.text(x+27, yy-1.45, PENDING[label], fontsize=9.6, color=ORANGE if t > n else DIM, va="center")
    print(f"§CLOSE {title} now={now:.0f} next={nxt:.0f} rows={len(rows)}")
for lx, c, t in ((5, BLUE, "Today"), (19, ORANGE, "Pending (named under each bar)"), (48, TRACK, "The gap")):
    bar(lx, 3.1, 3, 1.5, c); ax.text(lx+4, 3.85, t, fontsize=11, color=INK, va="center")
ax.text(155, 3.85, "December 2026 · the team's own estimates, not measurements · all Alpha", fontsize=10.5, color=DIM, ha="right", va="center")
fig.savefig(sys.argv[1], facecolor=BG)
