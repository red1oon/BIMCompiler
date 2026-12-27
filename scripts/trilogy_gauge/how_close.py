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
 ("4D to 7D", "vs Synchro / estimating class", None,
  [("4D schedule", 60, 70), ("5D cost", 55, 65), ("6D carbon", 25, 40), ("7D asset life", 15, 25)]),
 ("UTILS & TOOLS", "vs Acrobat / Excel / Photoshop", None,
  [("PDF editor", 30, 40), ("Spreadsheet (.xlsx)", 20, 30), ("OplogPic photo editor", 15, 25), ("CAPEX dashboard", 35, 45), ("e-Invoice checker", 40, 50)]),
 ("JASAD IDE OVERLAY", "vs an IDE's code tools", None,
  [("Ask the code (where-used)", 75, 80), ("What did my change break", 70, 80), ("Ratchets & pre-merge checks", 70, 75), ("VS Code add-on", 55, 65), ("Course & guides", 70, 80), ("Carry on without AI", 50, 65)]),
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
 "PDF editor": "more page and form editing", "Spreadsheet (.xlsx)": "more formulas and formats", "OplogPic photo editor": "selection and text tools",
 "CAPEX dashboard": "three definitions to agree", "e-Invoice checker": "live portal submission",
 "Ask the code (where-used)": "names built at run time", "What did my change break": "tests with no readable verdict", "Ratchets & pre-merge checks": "missing sample data",
 "VS Code add-on": "one-click set-up", "Course & guides": "app workshop courses", "Carry on without AI": "the owner's blackout drill",
 "4D schedule": "a planner's check", "5D cost": "an estimator's check of quantities", "6D carbon": "count every layer of a wall", "7D asset life": "asset register in the Viewer",
}
fig = plt.figure(figsize=(16, 9), dpi=120, facecolor=BG)   # 1920 x 1080
ax = fig.add_axes([0, 0, 1, 1]); ax.set_xlim(0, 160); ax.set_ylim(0, 90); ax.axis("off")
def bar(x, y, w, h, c): ax.add_patch(Box((x, y), w, h, boxstyle=f"round,pad=0,rounding_size={h/2}", fc=c, ec="none"))
ax.text(2.5, 85, "Kernel BIM ERP OOTB", fontsize=27, fontweight="bold", color=INK)
ax.text(157.5, 86.3, "How close?  Each part against the best-known tool of its kind (= 100%)", fontsize=12.5, color=INK, ha="right")
ax.text(157.5, 83.7, "A browser tab · open source · no server", fontsize=11, color=DIM, ha="right")
ORDER = [0, 1, 2, 3, 4, 5]
for i in ORDER:
    title, vs, head, rows = DATA[i]
    x, y, cw, ch = 2 + (i % 3) * 52.5, 43 if i < 3 else 5.2, 51, 37
    ax.add_patch(Box((x, y), cw, ch, boxstyle="round,pad=0,rounding_size=1.3", fc=CARD, ec="none"))
    now, nxt = head or (sum(r[1] for r in rows)/len(rows), sum(r[2] for r in rows)/len(rows))
    ax.text(x+2, y+ch-3.4, title, fontsize=13.5, fontweight="bold", color=INK); ax.text(x+2, y+ch-5.9, vs, fontsize=9, color=DIM)
    ax.text(x+40.5, y+ch-5.4, f"~{now:.0f}%", fontsize=27, fontweight="bold", color=BLUE, ha="right")
    ax.text(x+41.5, y+ch-4.9, f"\u2192 {nxt:.0f}%", fontsize=12, fontweight="bold", color=ORANGE)
    for k, (label, n, t) in enumerate(rows):
        yy = y + ch - 10.2 - k * 5.0
        ax.text(x+2, yy+0.6, label, fontsize=9.6, color=INK, va="center")
        bx, bw = x+22, 22.5
        bar(bx, yy, bw, 1.2, TRACK)
        if t > n: bar(bx, yy, bw*t/100, 1.2, ORANGE)
        bar(bx, yy, bw*n/100, 1.2, BLUE)
        ax.text(x+45.7, yy+0.6, f"{n}%", fontsize=9.6, color=INK, va="center")
        ax.text(bx, yy-1.15, PENDING[label], fontsize=8, color=ORANGE if t > n else DIM, va="center")
    print(f"§CLOSE {title} now={now:.0f} next={nxt:.0f} rows={len(rows)}")
for lx, c, t in ((2.5, BLUE, "Today"), (15, ORANGE, "Pending (named under each bar)"), (50, TRACK, "The gap")):
    bar(lx, 2.0, 2.6, 1.2, c); ax.text(lx+3.4, 2.6, t, fontsize=10, color=INK, va="center")
ax.text(157.5, 2.6, "December 2026 · the team's own estimates, not measurements · all Alpha", fontsize=9.5, color=DIM, ha="right", va="center")
fig.savefig(sys.argv[1], facecolor=BG)
