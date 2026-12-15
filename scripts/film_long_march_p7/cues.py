#!/usr/bin/env python3
# ⚠ DO NOT REMOVE — film "Revit — The Long March" PART VII "Inside Man" v1 (prompts/FILM_REVIT_LONG_MARCH.md "PART VII STORYBOARD v1": beats 0-14). The cue sheet. Every spoken number is GENERATED from
# figures.json (facts.py: this builder's own logs) — none is typed here. A beat whose claim verdict is not True is CUT (never narrated): 'need' names the verdict(s). Wording follows the storyboard's
# drafts, tightened for timing; deviations are listed in the build result. kind: still = one trailer still held under the line · split = the real terminal run beside a still (beat 8) · card_green /
# card_ledger / card_credit = our cards · 'then' = a card our diagram dissolves to after the still. usage: python3 cues.py <work dir>
import sys, json, os
W = sys.argv[1]; FG = json.load(open(os.path.join(W, 'figures.json'))); F, VER = FG['figures'], FG['verdicts']
U = 'zero one two three four five six seven eight nine ten eleven twelve thirteen fourteen fifteen sixteen seventeen eighteen nineteen'.split(); T_ = 'twenty thirty forty fifty sixty seventy eighty ninety'.split()
def words(n):
    n = int(round(n))
    if n < 20: return U[n]
    if n < 100: return T_[n // 10 - 2] + ('' if n % 10 == 0 else '-' + U[n % 10])
    if n < 1000: return U[n // 100] + ' hundred' + ('' if n % 100 == 0 else ' and ' + words(n % 100))
    return words(n // 1000) + ' thousand' + ('' if n % 1000 == 0 else (' ' if n % 1000 >= 100 else ' and ') + words(n % 1000))
gb = lambda mb: f'{mb / 1000:.1f}'.replace('.', ' point ').replace('1', 'one').replace('4', 'four').replace('0', 'zero')   # 1099 -> "one point one", 1423 -> "one point four"
PRON = {'IFC': 'I F C', 'RvtIO': 'R V T I O', 'reviter': 'rev iter'}
BEATS = [
 {'id': '0', 'kind': 'card_green', 'say': [], 'proof': "the owner's line (storyboard row 0); our own green card, the trailer's rating layout NOT copied", 'min': 6.0},
 {'id': '1', 'kind': 'still', 'still': '1', 'title': True, 'say': ['M: Every Revit model is a vault. Your own work goes in, and only one key opens it.'], 'proof': 'framing', 'min': 5.0, 'lead': 2.0},
 {'id': '2', 'kind': 'still', 'still': '2', 'say': ['F: An outside review said the vault holds the family rules. We checked: a clean-room reader already walks them.'], 'proof': '§RVT-PARAM-CENSUS (MODELLER_MASTER)', 'min': 5.0},
 {'id': '3', 'kind': 'still', 'still': '3', 'chip_show': f'{F["open_equal"]} of {F["open_equal"]} files: IFC equal', 'need': ['OPEN'],
  'say': [f'M: A Revit file up to {words(F["open_max_mb"])} megabytes opens right in the browser tab. Nothing uploaded. Its IFC equals the native reader\'s, {words(F["open_equal"])} files of {words(F["open_equal"])}.'], 'proof': 'logs/evidence/wasm_parity.log (§RVT_WASM_PARITY EQUAL x8, max file_mb)', 'min': 5.0},
 {'id': '4', 'kind': 'still', 'still': '4', 'dialog': 'Definitely cannot hide in vault.\nInstall local instrument.', 'need': ['WALL'],
  'say': [f"F: A {gb(F['wall_mb'])} gigabyte model hits the browser's four gigabyte wall."], 'proof': 'logs/evidence/wasm_parity.log (file_mb=1099 no output) + vault.log (dialog=true continue=false)', 'min': 5.5, 'lead': 0.6},
 {'id': '5', 'kind': 'still', 'still': '5', 'chip_show': f'{F["helper_secs"]:.0f} s  ·  tab {F["tab_peak_mb"] / 1000:.1f} GB', 'need': ['HELPER'],
  'say': [f'M: So the insider waits inside: a small local instrument. The page carries on by itself. {words(F["helper_secs"]).capitalize()} seconds, and the tab stays at {gb(F["tab_peak_mb"])} gigabytes.'], 'proof': 'logs/evidence/vault.log (secs=107.7 tab_peak_mb=1423)', 'min': 6.0},
 {'id': '6', 'kind': 'still', 'still': '6', 'say': ["F: Inside: every door's frame, rail and panel widths. The IFC export leaves them behind. The reader sees them."], 'proof': '§RVT-PARAM-CENSUS (reading only; resizing NOT built)', 'min': 5.0},
 {'id': '7', 'kind': 'still', 'still': '7', 'then': 'seal', 'need': ['CONST'], 'say': [f'M: But every page carries {words(F["check_bytes"])} check bytes. Change one byte, and the seal breaks.'], 'proof': 'facts.py CONST (page codec constants)', 'min': 7.0, 'still_s': 2.2},
 {'id': '8', 'kind': 'split', 'still': '8', 'need': ['VERIFY', 'CODEC'],
  'say': [f'F: The crew had cracked the seal before us: RvtIO, then reviter. We wrote the seal again ourselves, and matched Revit on {words(F["codec_ordinary"])} ordinary pages of {words(F["codec_ordinary"])}.'], 'proof': 'logs/term_run.log (real run) + logs/page_codec.log (full=9663 equal=9662, the one miss a last page)'},
 {'id': '9', 'kind': 'still', 'still': '9', 'then': 'tamper', 'need': ['RED'], 'say': [f'M: The tamper test: flip one bit, and the check catches it. Every time: {words(F["red"][0] + F["red"][2])} of {words(F["red"][1] + F["red"][3])}.'], 'proof': 'logs/term_run.log §RVT_PAGES_RED', 'min': 6.0, 'still_s': 2.0},
 {'id': '10', 'kind': 'still', 'still': '10', 'chip_show': 'our checks: yes   ·   the crew\'s check: no', 'say': ["F: Our first exit: our own checks said yes. The crew's check said no: the records had a check we had not seen."], 'proof': 'MODELLER_MASTER §RVT-PAGE-HANDLER (RvtIO save-as --check on A0 v1: REFUSED, Adler-32 channel 102) — recorded, not re-run', 'min': 6.0},
 {'id': '11', 'kind': 'still', 'still': '11', 'chip_show': f'ours {F["a0_pass"]} of {F["a0_pass"]}   ·   the crew\'s: accepted', 'need': ['A0'], 'say': ['M: Fixed, and checked twice, by our code and by theirs. Both say yes.'], 'proof': 'logs/evidence/a0_verify_v2.log (5 PASS) + MODELLER_MASTER (RvtIO accepted v2, recorded)', 'min': 5.0},
 {'id': '12', 'kind': 'still', 'still': '12', 'chip_show': f'1 value changed  ·  {F["a0_elements"]:,} elements read back', 'need': ['A0'], 'say': ['F: One value, written back into the vault. Out the front door, and nothing broken.'], 'proof': 'logs/evidence/a0_verify_v2.log (V5: one element differs of 1,948; V2: one stream changed of 83)', 'min': 5.5},
 {'id': '13', 'kind': 'card_ledger', 'still': '13', 'say': ['M: And what we have not claimed: one text value only, and Revit itself has not yet opened it.'], 'proof': 'MODELLER_MASTER §RVT-PAGE-HANDLER "Not claimed"', 'min': 7.5},
 {'id': '14', 'kind': 'card_credit', 'still': '14', 'say': [], 'proof': 'storyboard row 14 + the five conditions', 'min': 15.0},
]
cut = []
for b in BEATS:
    b['pron'] = PRON; bad = [k for k in b.get('need', []) if VER.get(k) is not True]
    if bad: b['cut'] = 'the claim was not True: ' + ','.join(bad); cut.append(b['id'])
json.dump({'beats': BEATS}, open(os.path.join(W, 'cues.json'), 'w'), indent=1, ensure_ascii=False)
print(f'§CUES beats={len(BEATS)} voiced={sum(1 for b in BEATS if b["say"])} cut={cut} verdicts={VER}')
for b in BEATS: print(f'§CUE {b["id"]} {b["kind"]} | ' + ' / '.join(b['say']) + f' | proof: {b["proof"]}' + (f' | CUT: {b["cut"]}' if b.get('cut') else ''))
