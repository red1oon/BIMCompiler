#!/usr/bin/env python3
# ⚠ DO NOT REMOVE — "how close to Revit?" chart (coordinator's chart, 2026-12-14; owner: "It be good to use that coloured graph in the film."). ONE data block (ROWS)
# feeds both renders: the standalone chart (white, matplotlib, the coordinator's look) and the film card "WHERE THE FRONT STANDS" (Part V v3, beat 14c, 1920x1080,
# the film's card style, drawn with PIL by cards.py). Every number is an ESTIMATE: weights and scores are judgment from what is built and witnessed, not a measurement.
# Source: prompts/MODELLER_MASTER.md §SWITCH-READINESS (2026-12-14) as updated by the coordinator the same day (the table's first cut had modelling ~70, families ~35).
# Palette (validated, keep): blue #257de0 = built and witnessed · orange #f47230 = next (the roadmap parts' gates) · grey = the gap to Revit. Read the §CHART line after every run.
# usage: python3 revit_gap_chart.py [out.png]   (the standalone chart; the film card: cards.py imports film_card())
import sys

# layer, weight (design firm), now % (built + witnessed), target % when the work in build lands (None = nothing in build), what the now-score rests on, the witness(es)
# that must be GREEN before the orange part may turn blue (None = nothing in build)
ROWS = [   # RE-SCORED 2026-12-26 from what main holds (bim-ootb pull requests named per row). Blue = built + witnessed; orange = named work, not built or not proven. The 2026-12-15 scores are in LAST and in git (a7dbf65cb).
 ("Modelling", 20, 79, 87, "joins of turned / arc walls, corners of three, T-trim, doors in curved walls #4271; roofs over L / U / T #4352; columns and beams by section #4355 #4356; Move Grid on the building's own lines #4358 #4364 #4366; storey levels move #4270", "stairs and curtain walls as tools; the rest of Move Grid"),
 ("Drawings & sheets", 20, 75, 84, "the 4-view sheet fits A1 #4270; plans from IFC with the stated grid, dimensions, marks #4321; a view is a row #4301. MARKED DOWN from 82: view templates, sheet sets and detail drafting do not exist here", "section views, view templates, sheet sets"),
 ("Families & parametric parts", 15, 44, 58, "furniture and fixture types #4353; slab and roof types #4273", "formulas, visibility switches, nesting; resize by the .rvt's own parameters"),
 ("Content libraries", 10, 18, 30, "types from the user's own models, furniture included #4353; fast on a big model #4349", "'Add types from a file'"),
 ("Exchange with Revit", 10, 77, 85, "read: 49,924 of 56,088 elements match Revit's own export, 19 models #4365; seven .rvt merged, rooms kept #4362; write into a copy: move / retype / delete / one inserted kind #4086 #4146, read back by Revit 2026.1 on a public sample", "the instrument released with this reader; the 28 lost elements; more kinds of edit; cloud files stay refused"),
 ("Collaboration", 8, 65, None, "BCF round trip, clash diff, IDS in app, ISO names (#4005-#4016): nothing new since", None),
 ("MEP, structure, analysis", 7, 53, None, "MEP walkers; the file's own structure held and editable #4357 (no structural analysis)", None),
 ("Large models", 5, 48, 62, "Hospital holds its structure in the Modeller #4359, a grid drag step 853 -> 27 ms #4364; seven Revit files, 13,702 elements, in one tab", "streaming with release of what is off screen, on a model over 100,000 elements"),
 ("Ecosystem", 5, 10, None, "none: no add-in market, no training, no office has run a whole project on it", None),
]
LAST = [74, 82, 42, 15, 62, 65, 50, 40, 10]   # the scores of 2026-12-15, drawn as a thin mark
SOURCE = "bim-ootb main, 2026-12-26; MODELLER_MASTER §VS-REVIT"
BLUE, ORANGE = "#257de0", "#f47230"

def totals():
    now = sum(w * n for _, w, n, _, _, _ in ROWS) / sum(w for _, w, *_ in ROWS)
    tgt = sum(w * (t if t else n) for _, w, n, t, _, _ in ROWS) / sum(w for _, w, *_ in ROWS)
    return now, tgt

def rgb(h): return tuple(int(h[i:i + 2], 16) for i in (1, 3, 5))

def film_card(d, SANS, SANSB, spaced, line, BG, CORAL, OFFW, GREY):
    """Draw 'WHERE THE FRONT STANDS' on a 1920x1080 card (d = ImageDraw on the film's BG; fonts/helpers are cards.py's). Nothing below y=850 (subtitle band).
    Orange = 'next: Normandy' (a teaser, not a claim). Returns the § line."""
    now, tgt = totals(); TRACK = (40, 46, 58)
    spaced(d, (960, 70), 'WHERE THE FRONT STANDS', SANSB(34), CORAL, 7)
    h1, h2 = f"~{now:.0f}% of Revit's ground", "  (design firm, estimate)"; f1, f2 = SANSB(54), SANS(32)
    w1, w2 = d.textlength(h1, font=f1), d.textlength(h2, font=f2); x = 960 - (w1 + w2) / 2
    d.text((x, 150), h1, font=f1, fill=OFFW, anchor='lm'); d.text((x + w1, 156), h2, font=f2, fill=GREY, anchor='lm')
    leg = [(rgb(BLUE), 'built and witnessed'), (rgb(ORANGE), 'next: Normandy'), (TRACK, 'the gap to Revit')]; fl = SANS(26)
    ws = [34 + 12 + d.textlength(t, font=fl) for _, t in leg]; x = 960 - (sum(ws) + 60 * (len(ws) - 1)) / 2
    for (c, t), w in zip(leg, ws):
        d.rounded_rectangle((x, 212, x + 34, 236), radius=5, fill=c); d.text((x + 46, 224), t, font=fl, fill=OFFW, anchor='lm'); x += w + 60
    X0, X1, Y0, P, H = 640, 1480, 300, 57, 30; px = lambda v: X0 + (X1 - X0) * v / 100.0
    for k in range(int(Y0 - 30), int(Y0 + P * (len(ROWS) - 1) + 30), 14): d.line([(X1, k), (X1, k + 7)], fill=GREY, width=2)
    d.text((X1, Y0 - 38), 'Revit', font=SANS(22), fill=GREY, anchor='mm')
    for i, (name, w, n, t, _, _) in enumerate(ROWS):
        y = Y0 + P * i
        d.rounded_rectangle((X0, y - H / 2, X1, y + H / 2), radius=7, fill=TRACK)
        if t: d.rounded_rectangle((px(n) - 8, y - H / 2, px(t), y + H / 2), radius=7, fill=rgb(ORANGE))
        d.rounded_rectangle((X0, y - H / 2, px(n), y + H / 2), radius=7, fill=rgb(BLUE))
        line(d, (X0 - 26, y - 8), name, SANS(28), OFFW, anchor='rm', maxw=560, name='front')
        d.text((X0 - 26, y + 17), f'weight {w}', font=SANS(18), fill=GREY, anchor='rm')
        d.text((X1 + 40, y), f'{n}%', font=SANSB(30), fill=OFFW, anchor='lm')
        if t: d.text((X1 + 40 + d.textlength(f'{n}%', font=SANSB(30)) + 14, y), f'→ {t}%', font=SANSB(26), fill=rgb(ORANGE), anchor='lm')
    fn = SANS(20)
    line(d, (960, 808), 'Estimates: weights and scores are judgment from what is built and witnessed, not a measurement. Orange: Part VI\'s objectives, not yet proven.',
         fn, GREY, maxw=1800, name='front')
    line(d, (960, 834), f'An orange bar turns blue only when its named witness is green. Source: {SOURCE}.', fn, GREY, maxw=1800, name='front')
    return f'§CARD_FRONT now={now:.1f} target={tgt:.1f} rows={len(ROWS)} next_rows={sum(1 for r in ROWS if r[3])}'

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
        ax.plot([LAST[i]] * 2, [y - H / 2 - .05, y + H / 2 + .05], color=INK, lw=2, solid_capstyle='butt')
        ax.text(-2, y + 0.07, name, ha="right", va="center", fontsize=12.5, color=INK)
        ax.text(-2, y - 0.27, f"weight {w}", ha="right", va="center", fontsize=9.5, color=INK2)
        ax.text(102, y, f"{n}%" + (f"  →  {t}%" if t else ""), ha="left", va="center", fontsize=12, color=INK, fontweight="bold")
    ax.axvline(100, color=INK2, lw=1, ls=(0, (3, 3))); ax.text(100, len(ROWS) - 0.42, "Revit", ha="center", va="bottom", fontsize=10.5, color=INK2)
    ax.set_xlim(0, 124); ax.set_ylim(-0.7, len(ROWS) - 0.3); ax.axis("off")
    fig.text(0.02, 0.955, f"How close to Revit?  ~{now_tot:.0f}% now  →  ~{tgt_tot:.0f}% when the orange is built", fontsize=17, fontweight="bold", color=INK, ha="left")
    fig.text(0.02, 0.915, "Design firm view (Revit = 100% per layer). Re-scored 2026-12-26. Black mark = the score of 2026-12-15.", fontsize=11.5, color=INK2, ha="left")
    ax.legend(handles=[Patch(color=BLUE, label="Built and witnessed"), Patch(color=ORANGE, label="On the roadmap (target, not yet proven)"), Patch(color=TRACK, label="Gap to Revit")],
              loc="upper left", frameon=False, fontsize=10.5, ncol=3, bbox_to_anchor=(-0.36, 1.10), handlelength=1.4, columnspacing=1.6)
    fig.text(0.02, 0.015, f"Estimates: weights and scores are judgment from what is built and witnessed, not a measurement. Source: {SOURCE}.", fontsize=8.5, color=INK2, ha="left")
    plt.subplots_adjust(left=0.27, right=0.97, top=0.83, bottom=0.07); fig.savefig(out, facecolor="white")
    print(f"§CHART now={now_tot:.1f} target={tgt_tot:.1f} out={out}")
    for name, w, n, t, base, nxt in ROWS: print(f"§CHART_ROW {name} w={w} now={n} target={t} rests_on=[{base}] turns_blue_when=[{nxt}]")

if __name__ == '__main__': chart_png(sys.argv[1] if len(sys.argv) > 1 else 'Revit_gap.png')
