# ⚠ DO NOT REMOVE — Civil Works film v3 closing cards (spec prompts/FILM_CIVILWORKS_ERP_LIBERO.md §11). Owner 2026-12-18: "closing card prior art/credentials".
# NO NEW CLAIM IS WRITTEN HERE. Every line is copied from an approved source:
#   prior art, cut/fill + licence fees: prompts/film_earthworks_clip_cards.py T['en'] close_head / prior / close (web search 2026-10-09, used in the Earthworks clip)
#   prior art, road standards: the civil-highway lane spec (prompts/CIVIL_HIGHWAY_*.md) §PRIOR_ART_ROAD_STANDARDS ("Claim wording allowed: a combination our search did not find elsewhere
#     (8 Oct 2026, passing search)"; what was found / not found together). Agency names are not written (owner rule); the standard is named as the viewer's panel names it (ATJ).
#   credentials: the CAPEX UAT Guide film's own end card (~/Videos/CAPEX_UAT_Guide_film_EN_2026-11-14_rc3.mp4, last frame), reused as it is; its top credit line is
#     blanked because the narration track adds the same credit line itself.
# usage: python3 cards_v3.py <outdir>   -> prior_art.png credentials.png (1920x1080)
import sys, os, subprocess
from PIL import Image, ImageDraw, ImageFont
OUT = sys.argv[1]; os.makedirs(OUT, exist_ok=True); W, H = 1920, 1080
def font(sz, bold=False):
    return ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans' + ('-Bold' if bold else '') + '.ttf', sz)
def wrap(d, text, f, width):
    out, cur = [], ''
    for w in text.split(' '):
        t = (cur + ' ' + w).strip()
        if d.textlength(t, font=f) > width and cur: out.append(cur); cur = w
        else: cur = t
    if cur: out.append(cur)
    return out
HEAD = 'Computed entirely from a standard IFC2X3 file, even a low-grade one. No AI. No API call.'
P1 = 'PRIOR ART CHECK  (web search 2026-10-09 · list prices vary by region and vendor)'
L1 = ['Autodesk Civil 3D: cut/fill volumes from its own design surfaces · US$2,870 per year (Autodesk FAQ)',
      'Bentley OpenRoads Designer: US$6,057 per year, US$15,142 perpetual (G2 listing, updated March 2026)',
      'Trimble Business Center: cut/fill volume tools · US$2,865 to US$4,405 per licence (reseller listings, billing basis unclear)',
      '12d Model: open price, quote only · Novapoint: no public price found',
      'Here: inferred from the exported IFC alone, in the browser, no install.']
P2 = 'PRIOR ART CHECK, road standards  (passing web search, 8 Oct 2026)'
L2 = ['Found separately, each covering a part: sign design with national libraries (Autosign), desktop design-consistency checks (FHWA IHSDM), '
      'IFC property checks once someone writes the spec (IfcTester / IDS), paid IFC rule checking (Solibri).',
      'Standard rules with page references, checked on an existing IFC road, in the browser, editable, no install: a combination our search did not find elsewhere.']
im = Image.new('RGB', (W, H), (0, 0, 0)); d = ImageDraw.Draw(im); y = 110
for t in wrap(d, HEAD, font(50, True), W - 300): d.text((150, y), t, font=font(50, True), fill=(255, 255, 255)); y += 66
for head, lines in ((P1, L1), (P2, L2)):
    y += 34; d.text((150, y), head, font=font(32, True), fill=(255, 193, 7)); y += 54
    for ln in lines:
        for t in wrap(d, ln, font(30), W - 300): d.text((150, y), t, font=font(30), fill=(210, 210, 210)); y += 41
        y += 10
assert y < H - 40, 'prior-art card overflows: y=%d' % y
im.save(os.path.join(OUT, 'prior_art.png')); print('§CW_CARDS prior_art y_end=%d' % y)
src = os.path.expanduser('~/Videos/CAPEX_UAT_Guide_film_EN_2026-11-14_rc3.mp4'); fr = os.path.join(OUT, '_uat_end.png')
subprocess.run(['ffmpeg', '-v', 'error', '-y', '-sseof', '-3', '-i', src, '-frames:v', '1', fr], check=True)
c = Image.open(fr).convert('RGB'); bg = c.getpixel((20, 20)); ImageDraw.Draw(c).rectangle([0, 0, W, 80], fill=bg)
c.save(os.path.join(OUT, 'credentials.png')); print('§CW_CARDS credentials from', src, 'top line blanked, bg=', bg)
