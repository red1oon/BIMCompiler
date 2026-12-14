#!/usr/bin/env python3
# ⚠ DO NOT REMOVE — "how close to Revit?" chart (coordinator's chart, 2026-12-14; owner: "It be good to use that coloured graph in the film."). ONE data block (ROWS)
# feeds both renders: the standalone chart (white, matplotlib, the coordinator's look) and the film card "WHERE THE FRONT STANDS" (Part V v3, beat 14c, 1920x1080,
# the film's card style, drawn with PIL by cards.py). Every number is an ESTIMATE: weights and scores are judgment from what is built and witnessed, not a measurement.
# Source: prompts/MODELLER_MASTER.md §SWITCH-READINESS (2026-12-14) as updated by the coordinator the same day (the table's first cut had modelling ~70, families ~35).
# Palette (validated, keep): blue #257de0 = built and witnessed · orange #f47230 = in build / next · grey = the gap to Revit. Read the §CHART line after every run.
# usage: python3 revit_gap_chart.py [out.png]   (the standalone chart; the film card: cards.py imports film_card())
import sys

# layer, weight (design firm), now % (built + witnessed), target % when the work in build lands (None = nothing in build), what the now-score rests on, the witness(es)
# that must be GREEN before the orange part may turn blue (None = nothing in build)
ROWS = [
 ("Modelling", 20, 72, None, "Parts I–V takes; §VS-REVIT #3968–#3998 (walls, slabs, roofs, types, levels, joins, edit tools)", None),
 ("Drawings & sheets", 20, 60, 85, "W-E2E-DXF-EXPORT, W-L5-ROUNDTRIP, W-SHEET-FRAME (the 2D set, fixed 1:100)", "W-SHEET-GRADE, W-E2E-SHEET, W-E2E-SHEET-REGEN"),
 ("Families & parametric parts", 15, 40, None, "W-FAMILY-BOM, W-FAMILY-BOM-REPLAY, W-FAMILY-YELLOW, W-BOM-ONE-ENGINE", None),
 ("Content libraries", 10, 15, None, "palette harvested from the user's IFCs (§VS-REVIT #3976 #3977)", None),
 ("Exchange with Revit", 10, 45, 50, "IFC in/out with source shape; DXF2BIM witness_dxf_shed_wall_edit.js, witness_dxf_arrange.js", "W-ROUNDTRIP-CLOSED (Duplex)"),
 ("Collaboration", 8, 50, 65, "W-BONSAI-SIGNED, history (signed, branches, relay, BCF)", "W-BCF-ROUNDTRIP, W-CLASH-DIFF, W-IDS-APP, W-BIMDOC-ISO, W-PQ-BADGE"),
 ("MEP, structure, analysis", 7, 50, None, "W-E2E-WALK-ALL (MEP walkers)", None),
 ("Large models", 5, 40, None, "~63K elements, the largest measured (no witness named in the source)", None),
 ("Ecosystem", 5, 10, None, "— (none in the source)", None),
]
SOURCE = "MODELLER_MASTER §SWITCH-READINESS, 2026-12-14"
BLUE, ORANGE = "#257de0", "#f47230"

def landed(green):
    """Part VI 'after the landing': a row's orange part turns blue ONLY when EVERY witness it names is green on the recording machine (green = facts.py's
    prewit-log reading); returns the rows with now = target for those, and the list of rows that moved."""
    out, moved = [], []
    for name, w, n, t, base, nxt in ROWS:
        ws = [x.strip() for x in (nxt or '').split(',') if x.strip()]
        if t and ws and all(green.get(x) is True for x in ws): out.append((name, w, t, None, base, nxt)); moved.append(name)
        else: out.append((name, w, n, t, base, nxt))
    return out, moved

def totals(rows=None):
    rows = rows or ROWS
    now = sum(w * n for _, w, n, _, _, _ in rows) / sum(w for _, w, *_ in rows)
    tgt = sum(w * (t if t else n) for _, w, n, t, _, _ in rows) / sum(w for _, w, *_ in rows)
    return now, tgt

def rgb(h): return tuple(int(h[i:i + 2], 16) for i in (1, 3, 5))

def film_card(d, SANS, SANSB, spaced, line, BG, CORAL, OFFW, GREY, stage='v', green=None):
    """Draw 'WHERE THE FRONT STANDS' on a 1920x1080 card (d = ImageDraw on the film's BG; fonts/helpers are cards.py's). Nothing below y=850 (subtitle band).
    Orange = 'next: Normandy' (a teaser, not a claim). Returns the § line."""
    rows, moved = (landed(green or {}) if stage == 'after' else (ROWS, []))
    now, tgt = totals(rows); TRACK = (40, 46, 58)
    spaced(d, (960, 70), {'before': 'BEFORE THE LANDING', 'after': 'AFTER THE LANDING'}.get(stage, 'WHERE THE FRONT STANDS'), SANSB(34), CORAL, 7)
    h1, h2 = f"~{now:.0f}% of Revit's ground", "  (design firm, estimate)"; f1, f2 = SANSB(54), SANS(32)
    w1, w2 = d.textlength(h1, font=f1), d.textlength(h2, font=f2); x = 960 - (w1 + w2) / 2
    d.text((x, 150), h1, font=f1, fill=OFFW, anchor='lm'); d.text((x + w1, 156), h2, font=f2, fill=GREY, anchor='lm')
    leg = [(rgb(BLUE), 'built and witnessed'), (rgb(ORANGE), {'before': 'the landing\'s objectives', 'after': 'not yet witnessed'}.get(stage, 'next: Normandy')), (TRACK, 'the gap to Revit')]; fl = SANS(26)
    ws = [34 + 12 + d.textlength(t, font=fl) for _, t in leg]; x = 960 - (sum(ws) + 60 * (len(ws) - 1)) / 2
    for (c, t), w in zip(leg, ws):
        d.rounded_rectangle((x, 212, x + 34, 236), radius=5, fill=c); d.text((x + 46, 224), t, font=fl, fill=OFFW, anchor='lm'); x += w + 60
    X0, X1, Y0, P, H = 640, 1480, 300, 57, 30; px = lambda v: X0 + (X1 - X0) * v / 100.0
    for k in range(int(Y0 - 30), int(Y0 + P * (len(ROWS) - 1) + 30), 14): d.line([(X1, k), (X1, k + 7)], fill=GREY, width=2)
    d.text((X1, Y0 - 38), 'Revit', font=SANS(22), fill=GREY, anchor='mm')
    for i, (name, w, n, t, _, _) in enumerate(rows):
        y = Y0 + P * i
        d.rounded_rectangle((X0, y - H / 2, X1, y + H / 2), radius=7, fill=TRACK)
        if t: d.rounded_rectangle((px(n) - 8, y - H / 2, px(t), y + H / 2), radius=7, fill=rgb(ORANGE))
        d.rounded_rectangle((X0, y - H / 2, px(n), y + H / 2), radius=7, fill=rgb(BLUE))
        line(d, (X0 - 26, y - 8), name, SANS(28), OFFW, anchor='rm', maxw=560, name='front')
        d.text((X0 - 26, y + 17), f'weight {w}', font=SANS(18), fill=GREY, anchor='rm')
        d.text((X1 + 40, y), f'{n}%', font=SANSB(30), fill=OFFW, anchor='lm')
        if t: d.text((X1 + 40 + d.textlength(f'{n}%', font=SANSB(30)) + 14, y), f'→ {t}%', font=SANSB(26), fill=rgb(ORANGE), anchor='lm')
    fn = SANS(20)
    line(d, (960, 808), 'Estimates: weights and scores are judgment from what is built and witnessed, not a measurement.' + {'before': ' Orange: the objectives, not yet proven.', 'after': ' Blue moved only where its named witness is green on this machine.'}.get(stage, ' Orange: Part VI\'s objectives, not yet proven.'),
         fn, GREY, maxw=1800, name='front')
    line(d, (960, 834), f'An orange bar turns blue only when its named witness is green. Source: {SOURCE}.', fn, GREY, maxw=1800, name='front')
    return f'§CARD_FRONT stage={stage} now={now:.1f} target={tgt:.1f} rows={len(rows)} orange_rows={sum(1 for r in rows if r[3])} moved={moved}'

def chart_png(out):   # the coordinator's standalone chart, unchanged look
    import matplotlib; matplotlib.use("Agg")
    import matplotlib.pyplot as plt
    from matplotlib.patches import FancyBboxPatch, Patch
    now_tot, tgt_tot = totals()
    TRACK, INK, INK2 = "#ececec", "#191919", "#666666"
    fig, ax = plt.subplots(figsize=(11, 7.6), dpi=130); fig.patch.set_facecolor("white"); H = 0.56
    for i, (name, w, n, t, _, _) in enumerate(ROWS):
        y = len(ROWS) - 1 - i
        ax.add_patch(FancyBboxPatch((0, y - H / 2), 100, H, boxstyle="round,pad=0,rounding_size=0.12", fc=TRACK, ec="none", mutation_aspect=0.02))
        if t: ax.add_patch(FancyBboxPatch((n + 0.5, y - H / 2), t - n - 0.5, H, boxstyle="round,pad=0,rounding_size=0.12", fc=ORANGE, ec="none", mutation_aspect=0.02))
        ax.add_patch(FancyBboxPatch((0, y - H / 2), n, H, boxstyle="round,pad=0,rounding_size=0.12", fc=BLUE, ec="none", mutation_aspect=0.02))
        ax.text(-2, y + 0.07, name, ha="right", va="center", fontsize=12.5, color=INK)
        ax.text(-2, y - 0.27, f"weight {w}", ha="right", va="center", fontsize=9.5, color=INK2)
        ax.text((t or n) + 1.5, y, f"{n}%" + (f"  →  {t}%" if t else ""), ha="left", va="center", fontsize=12, color=INK, fontweight="bold")
    ax.axvline(100, color=INK2, lw=1, ls=(0, (3, 3))); ax.text(100, len(ROWS) - 0.42, "Revit", ha="center", va="bottom", fontsize=10.5, color=INK2)
    ax.set_xlim(0, 112); ax.set_ylim(-0.7, len(ROWS) - 0.3); ax.axis("off")
    fig.text(0.02, 0.955, f"How close to Revit?  ~{now_tot:.0f}% now  →  ~{tgt_tot:.0f}% when the work in build lands", fontsize=17, fontweight="bold", color=INK, ha="left")
    fig.text(0.02, 0.915, "Design firm view (Revit = 100% per layer). Contractor / owner view: ~52–55% now.", fontsize=11.5, color=INK2, ha="left")
    ax.legend(handles=[Patch(color=BLUE, label="Built and witnessed"), Patch(color=ORANGE, label="In build now (target, not yet proven)"), Patch(color=TRACK, label="Gap to Revit")],
              loc="upper left", frameon=False, fontsize=10.5, ncol=3, bbox_to_anchor=(-0.36, 1.10), handlelength=1.4, columnspacing=1.6)
    fig.text(0.02, 0.015, f"Estimates: weights and scores are judgment from what is built and witnessed, not a measurement. Source: {SOURCE}.", fontsize=8.5, color=INK2, ha="left")
    plt.subplots_adjust(left=0.27, right=0.97, top=0.83, bottom=0.07); fig.savefig(out, facecolor="white")
    print(f"§CHART now={now_tot:.1f} target={tgt_tot:.1f} out={out}")
    for name, w, n, t, base, nxt in ROWS: print(f"§CHART_ROW {name} w={w} now={n} target={t} rests_on=[{base}] turns_blue_when=[{nxt}]")

if __name__ == '__main__': chart_png(sys.argv[1] if len(sys.argv) > 1 else 'Revit_gap.png')
