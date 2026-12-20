# ⚠ DO NOT REMOVE — MATERIAL PACK for the Civil Works PLAN film (English v3). Scope: the content a narration writer needs; nothing else.
Read the log after every run: `§SEQ_BEAT` = when a screen appears in the clip, `§SEQ_FACT` = the numbers that screen shows (from the plan database). Every spoken number must appear here or in the recorder log. Narration never adds a fact that is not listed. The writer does not watch the video; cue times and on-screen content are these.

## 0. Film facts
- File: `~/Videos/CivilWorks_Plan_13rig_ERP_2026-12-19.mp4` (silent screencast, 235.08 s, 24 fps, 1920x1080). Source log: `scratchpad/plan_rec/rec_seq.log`.
- The film has NO opening card and NO closing card. Add both (see §3); shift every narration cue by the opening card length.
- Speakers: F asks, M explains (house style). Questions: yes/no ones end with "?" and use a wh-word where possible.

## 1. Screen timeline (clip time, seconds) and the facts shown
| beat | starts | screen (window) | facts shown (exact) |
|---|---|---|---|
| b1_project | 4.25 | Project, 5 lines | total 719,081,675.86 BDT; CW-GT-01 (driven piles) 7,575 piles, quote 41,796.01 per pile (line total 316,604,775.75) |
| b2_rates | 21.84 | Rates (29 rows) | labour LAB-ORDINARY 550/day, rod-binder LAB-RODBINDER 700/day, mixer PLT-MIXER 1,200/day, pile rig PLT-PILERIG-PC 6,000/day |
| b3_recipe | 43.16 | Recipe CW-GT-01 | one pile: 1 precast pile (PILE-PC-350), 0.5 rig-day (PLT-PILERIG-PC), 2 labour-days (LAB-ORDINARY) |
| b4_cost | 60.91 | Rolled-up cost | CW-GT-01 rolled-up cost 36,824.67 per pile; PILE-PC-350 32,724.67; CON-124 11,517.35; REB-60 94 |
| b5_quote | 83.33 | Quote list | quote per pile CW-GT-01 41,796.01 (= own cost x 1.135); CON-124 13,072.19; PILE-PC-350 37,142.51; REB-60 106.69 |
| b6_order | 98.45 | Project order 60000 | Standard Order, grand total 783,799,026.69 incl. tax; 5 lines, 719,081,675.86 net |
| b7_crews | 114.44 | Manufacturing Resources | 4 crews: piling (12 rigs, 98,400 per day rate), batching (5 mixers, 46,125), rod-binding (33 rod-binders, 23,100), casting yard (24 piles a day, 0 rate) |
| b7_routing | 131.83 | Workflows | piling routing: mobilisation 1 day, driving 1 day per cycle; plan copies: CW-GT-01-M (mobilisation + 26 piles a cycle, week 1), CW-GT-01-W (26 piles a cycle, weeks 2-49); plant nodes: batching 54.17 m3 a day, cut-and-bend 3,575 kg a day, casting 26 a day |
| b7_planning | 149.37 | Product Planning | planning rows for CON-124, CW-GT-01, PILE-PC-350, REB-60 (each with its BOM); MAT-CEMENT, MAT-CHIPS, MAT-ROD, MAT-SAND (purchased, no BOM) |
| b8_orders | 174.12 | Manufacturing Orders | the one-order MO 1000000 is VOIDED; weekly orders 80000 onward are COMPLETED, "Driving week N of 49" |
| b8a | 174.12 (same window, activities tab) | MO activities | the voided order's activities show VO, no hours |
| p1_notices | 201.80 | MRP Notices | MRP-030 x 49 (each weekly order is due before the single promise), MRP-120 x 2 (earthworks CW-EW-01, structural concrete CW-ST-CONC: no planning data) |
| p2_requisitions | 213.04 | Requisitions | cement 49 requisitions, total 83,118.15 bags, first 2026-12-26; chips 49, 11,544.203, first 2026-12-30; rod 49, 1,083,990.75 kg, first 2026-12-11; sand 49, 5,772.101, first 2026-12-30 |
| p3_programme | 224.60 | Manufacturing Orders (weekly) | 49 driving orders, total 7,575 piles, 156 piles a week (13 rigs x 2 piles x 6 days); first order promised 2027-01-23, last 2027-12-25 |
| end | 233.51 | — | — |

## 2. Corrections the old script got wrong (do not repeat)
- Old: "The tender said 36,824.67 too." WRONG. The tender quote per pile is 41,796.01. 36,824.67 is the rolled-up own cost.
- Old: invented gap lines ("All priced from the public rate book", "Labour, rigs, mixers"). REMOVE. Every line must cite a row in §1.
- Old: routing said "26 piles a day with thirteen rigs" for the baseline; the baseline (the one-order run) is 24 a day with twelve rigs. The plan is 26 with thirteen.
- Requisition dates are when the material is needed (purchase date), not when it is bought. Say "needed by", not "bought on".
- The notices are not a warning of late purchase: MRP-030 means each weekly order is due before the single order's promise. Say that in those words.

## 3. Opening and closing cards (ADD to the film; 4 s each; no narration over the cards except the card line)
- OPENING CARD (4 s): line 1 "Civil Works — the 13-rig plan"; line 2 "Planned by the ERP from its own rows"; line 3 "19 December 2026".
- CLOSING CARD (5 s): line 1 "Every number on screen is a row from the database"; line 2 "Nothing typed"; line 3 "Civil Works, planned".

## 4. Narration rules
- One row per screen beat (§1), starting at the beat's start time; a row may run into the next beat's time only if the next beat has no row yet.
- Each row quotes at least one fact from its §1 row. Numbers spelled as the clip shows them (1,083,990.75 kg → "about one million and eighty-four thousand kilograms of rod"); no rounding that changes a number by more than 0.5 %.
- Gaps: a gap longer than 7 s needs a row, and that row also carries a fact from the same or the next beat, never filler.
- Yes/no questions end with "?" and their turn is checked by the tone witness (§NARR_TONE). Rewrite any WRONG line.
- Languages: English only in this pass.

## 5. Witness the agent must run before it reports done
- Every number in the script appears in §1 or in `rec_seq.log` (grep each number).
- Fit: `film_narration_fit_kokoro_v3.py` → 0 SHORT, 0 SKIP, 0 WRONG; mux: longest silence ≤ 7 s; loudness -16 +- 1 LUFS.
- The opening and closing cards are present: the output's first 4.0 s show card text (check the card image file exists and is the one muxed).
- Report: row count, the list of rows with their fact ids, and every check's output line.
