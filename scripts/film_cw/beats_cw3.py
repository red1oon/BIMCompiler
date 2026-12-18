# ⚠ DO NOT REMOVE — Civil Works film v3 beat table (EN). Spec: prompts/FILM_CIVILWORKS_ERP_LIBERO.md §10. Build: CW_BEATS=beats_cw3 build_cw.py <stage> <dir>.
# Owner 2026-12-18: 0 to ~1:17 of v2 is right ("perfect correlation"); from the BOQ on, boost it: the real Kernel ERP panels, the BOQ the ERP's NinjaExcel report writes
#   (how it is called and set up, the workbook's sheets flipped and zoomed), each BOQ line associated with the model, the Time Machine (Gantt + resource drawers),
#   the 4D/5D page, the CAPEX-UAT dashboard graphics; about 3 minutes. Every range below is cut at a §CW3_BEAT / §CALC_BEAT time the recorder logged.
# No digit typed in a voiced line ({fact:id}). Names: "Civil Works" only; the partner's logo shows through the ERP's own AD_SysConfig keys (bim-ootb #4085).
import os
from beats_cw import HOME, DRY_LOG, MODEL_DB, FILM_DB, PROJECT_ID, STILLS, SNIPS, CLIP_CROP, ITEMS as V2
B = HOME + '/bim-compiler/build/film_cw'
ERP, CALC, VIEW, DASH = B + '/rec3/erp.mp4', B + '/rec3/calc/calc.mp4', B + '/rec3v/viewer.mp4', B + '/rec3d/dash.mp4'   # dash: the Civil Works login's client (#4091, #4092)
OUTPUT_CSV = B + '/rec3/lo/boq_report-Output.csv'   # the Output sheet of the ERP's workbook, as LibreOffice Calc computed it
OUT_NAME = 'CivilWorks_Model_to_ERP_EN_v3.mp4'
TM_CROP = 'crop=1100:619:560:330'                      # the Time Machine panel + the model behind it, 1.75x
EXTRA_FACTS = [('queries', B + '/rec3/rec_v3.log', r'§NINJA-PILL report done statements=(\d+)', 'int'),
               ('tm_days', B + '/rec3v/rec_v3.log', r'§TIME_MACHINE ON — \d+ ops, (\d+) days', 'int'),
               ('dash_projects', B + '/rec3d/rec_v3.log', r'§DASH_TILE source=sqlite tile=total_projects value=(\d+)', 'int'),
               ('dash_budget', B + '/rec3d/rec_v3.log', r'§DASH_TILE source=sqlite tile=approved_budget value=301:([\d.]+)', 'myr')]
CSV_FACTS = [('st02_qty', 'CW-ST-02', 5)]
KEEP = [it for it in V2 if it[1] in ('title', 'road_wide', 'bridge_pass', 'piles', 'bridge_low', 'ch1', 'find_piles', 'pushed', 'ch2', 'request')]
ITEMS = KEEP + [
 ("card", "ch3", dict(dur=3.6, kicker="3", l1="The bill of", l2="quantities", line="")),
 ("sub", "erp_tabs", dict(src=ERP, ranges=[(6.9, 9.4), (14.5, 21.0), (26.0, 31.5)], src_note="§CW3_BEAT project/phase/lines; §GRID-SELECT Geotechnical",
   short="F: Is this the real ERP? | M: The Kernel ERP itself. The piles line says {fact:gt01_qty}.",
   detail="F: Is this the real ERP? | M: The Kernel ERP itself. The project, its {fact:boq_phases} phases, and under Geotechnical, the lines. The piles, {fact:gt01_qty}.")),
 ("sub", "erp_pill", dict(src=ERP, ranges=[(35.5, 45.0)], src_note="§NINJA-PILL report done",
   short="F: And the printed bill? | M: NinjaExcel. Template in, Run.",
   detail="F: And the printed bill? | M: NinjaExcel. Drop in the template, press Run. {fact:queries} queries, no errors.")),
 ("sub", "calc", dict(src=CALC, ranges=[(0.9, 3.0), (7.2, 11.3), (13.4, 20.5), (22.8, 31.5)], src_note="§CALC_BEAT cover/process/output/summary/bill4/piles",
   short="M: The workbook it writes. The design, then the bill, one per trade.",
   detail="M: The workbook it writes, opened in a spreadsheet. A cover sheet. Then the design: each cell names the query that fills it. | F: Written once? | M: Once, by a person, in Excel. Then the bill. A grand summary, carried to the form of tender, then one bill per trade. Bill four, geotechnical: the piles again, {fact:gt01_qty}, and the bill total.")),
 ("assoc", "assoc_piles", dict(code="CW-GT-01", clip="s3_piles.mp4", t=4.0, label="Each line of the bill, and what it counts in the model",
   short="F: Where is each quantity from? | M: The model.",
   detail="F: Where is each quantity from? | M: The model. The piles, counted one by one.")),
 ("assoc", "assoc_beams", dict(code="CW-ST-02", clip="s1_bridge_pass.mp4", t=4.0, label="Each line of the bill, and what it counts in the model",
   short="M: Bridge beams, counted.",
   detail="M: The bridge beams, {fact:st02_qty} of them, and their volume as solids.")),
 ("assoc", "assoc_earth", dict(code="CW-EW-01", clip="s4_road_wide.mp4", t=5.5, label="Each line of the bill, and what it counts in the model",
   short="M: Earthworks, marked approximate.",
   detail="M: Earthworks from the surface solid, marked approximate where its edges are open.")),
 ("card", "ch4", dict(dur=3.6, kicker="4", l1="Time Machine", l2="4D · 5D", line="")),
 ("sub", "timemachine", dict(src=VIEW, ranges=[(6.5, 11.5, TM_CROP), (14.0, 28.5, TM_CROP)], src_note="§TIME_MACHINE ON; §CW3_BEAT gantt/resources/scrub",
   short="F: And the time? | M: The same model on its programme, {fact:tm_days} days.",
   detail="F: And the time? | M: The same model on its programme. The Gantt chart below. On the right, progress by phase, the crews on site, and the S-curve. | F: And the build-up? | M: Day by day. {fact:tm_days} days, every piece placed in its turn.")),
 ("sub", "charts", dict(src=VIEW, ranges=[(43.0, 50.5)], src_note="§CW3_BEAT charts: BIM OOTB 4D/5D Analytics",
   short="F: And cost over time? | M: The four D and five D page.",
   detail="F: And cost over time? | M: The four D and five D page, one key away. Durations, workload, the S-curve.")),
 ("card", "ch5", dict(dur=3.6, kicker="5", l1="The", l2="dashboard", line="")),
 ("sub", "dash", dict(src=DASH, ranges=[(1.4, 17.0)], src_note="§DASH_SCOPE client=17; §DASH_PA judged=35 errors=0; §DASH_TILE",
   short="F: And the owner's view? | M: The Civil Works dashboard, from the same rows.",
   detail="F: And the owner's view? | M: The Civil Works dashboard. Its {fact:dash_projects} projects, the tender beside the CAPEX test projects, about {fact:dash_budget} approved. Health, schedule and budget, from the same rows.")),
 ("card", "closing", dict(dur=4.4, kicker="Civil Works", l1="One model. One bill.", l2="One dashboard.", line="Quantities from the model · standard rates (example) · nothing typed twice")),
]
