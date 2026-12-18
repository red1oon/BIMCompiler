# ⚠ DO NOT REMOVE — Civil Works film beat table (EN). Spec: prompts/FILM_CIVILWORKS_ERP_LIBERO.md §9. Read build_cw.py's §FILM_CW lines after every stage.
# Shape (owner 2026-12-18): short dramatic snips of the model (GPU arc bakes, close to the bridge and the piles), then cards for its motions:
#   BIM model -> ERP, project issues, its BOQ, the dashboard. No digit typed in a voiced line: numbers are {fact:id} (build_cw.py facts).
# Never write the project's old name or an agency name here (only "Civil Works"). No place name on screen (the sun compass is OFF in the bakes).
import os
HOME = os.path.expanduser('~')
DRY_LOG = os.environ.get('CW_DRY_LOG', '/tmp/claude-1000/s/417788773133/scratchpad/cw_dry11.out')
import glob
MODEL_DB = os.environ.get('CW_MODEL_DB') or next(iter(sorted(glob.glob(HOME + '/Downloads/*/CivilWorksPath.db'))), '')   # the owner's private model, outside the repos (folder not named here)
FILM_DB = os.environ.get('CW_FILM_DB', HOME + '/Projects/SYSNOVA/CivilWorksERP.db')
PROJECT_ID = 9000013
STILLS = HOME + '/bim-compiler/build/film_cw/stills'
SNIPS = HOME + '/bim-compiler/build/film_cw/snips'
OUT_NAME = 'CivilWorks_Model_to_ERP_EN.mp4'
CLIP_CROP = 'crop=1460:821:400:205'   # the bakes keep a chainage box top-right (x 1500-1890, y 30-182) and a Site Envelope box bottom-left (x 29-396, y 864-1049): crop both out, 1.31x closer
ITEMS = [
 ("card", "title", dict(dur=3.6, kicker="Civil Works", l1="From the model", l2="to the ERP", line="A road, a bridge, and the bill behind them")),
 ("clip", "road_wide", dict(clip="s4_road_wide.mp4", ss=2.5, src="§FLYAROUND_ARC s4 + b4 model elements",
   short="F: A road and a bridge, in one model? | M: One model. {fact:model_elements} pieces.",
   detail="F: A road and a bridge, in one model? | M: One model, {fact:model_elements} pieces.")),
 ("clip", "bridge_pass", dict(clip="s1_bridge_pass.mp4", src="§FLYAROUND_ARC s1",
   short="F: And each piece? | M: Knows what it is.",
   detail="F: And each piece? | M: Knows what it is. Beams, drains, lamps and signs, each with its own properties.")),
 ("clip", "piles", dict(clip="s3_piles.mp4", src="§FIND_KIND piles + model element_psets 20/21/22",
   short="F: And under the embankment? | M: {fact:piles} driven piles.",
   detail="F: And under the embankment? | M: Piles. {fact:piles} of them, each {fact:pile_len} long, rated {fact:pile_load}.")),
 ("clip", "bridge_low", dict(clip="s2_bridge_low.mp4", min_clip=6.0, src="(no number)",
   short="M: The model is the first record.",
   detail="M: The model is the first record. Everything after this reads from it.")),
 ("card", "ch1", dict(dur=3.6, kicker="1", l1="Model", l2="to ERP", line="")),
 ("two", "find_piles", dict(parts=[("b6_find_piles_bar.png", "1000x560+420+240", "the piles, outlined in the model"), ("b6_find_piles_bar.png", "390x470+1525+285", "Find › Geotechnical › the kinds the file names")], label="Viewer · Find", src="§FIND_KIND + b6 bar",
   strip="piles: {piles} of {geotech_n} geotechnical pieces",
   short="F: How do they get to the ERP? | M: Find names them. One tap sends them.",
   detail="F: And how do they get to the ERP? | M: Find, Geotechnical. The file itself names {fact:kinds} kinds. The piles are {fact:piles}. One tap, and they go to the ERP.")),
 ("two", "pushed", dict(parts=[("b6_pushed.png", "1000x560+150+240", "the piles, sent to the ERP"), ("b6_pushed.png", "390x560+1525+285", "the order is linked: open it from here")], label="› ERP · a Project Order line from the selection", src="§PROJ_PUSH KIND_SELECT lines",
   strip="one order line · quantity {piles} · rate not set",
   short="F: Priced? | M: Not yet, and it says so.",
   detail="F: Priced already? | M: Not yet. The viewer has no civil rate for piles, so the line says rate not set. The quantity is exact.")),
 ("card", "ch2", dict(dur=3.6, kicker="2", l1="Project", l2="issues", line="")),
 ("still", "request", dict(still="b7_request_saved.png", crop="1040x620+450+320", label="ERP · a Request on the Civil Works project", src="b7 request saved=true",
   short="F: Who tracks the work? | M: A Request on the project.",
   detail="F: And who tracks the work on site? | M: A Request on the project. Type, site task. It has an owner, a status and its own history.")),
 ("card", "ch3", dict(dur=3.6, kicker="3", l1="The bill of", l2="quantities", line="")),
 ("boq", "boq", dict(label="ERP · Civil Works BOQ, in the tender's own layout", src="film DB C_ProjectPhase / C_ProjectLine + b3",
   short="F: And the bill? | M: {fact:boq_phases} phases, {fact:boq_lines} lines. The piles line says {fact:gt01_qty}.",
   detail="F: And the bill itself? | M: The tender's layout. {fact:boq_phases} phases, {fact:boq_lines} lines, about {fact:boq_total} at standard rates. | F: And the piles? | M: {fact:gt01_qty}. The same number the model counted.")),
 ("card", "ch4", dict(dur=3.6, kicker="4", l1="The", l2="dashboard", line="")),
 ("still", "dashboard", dict(still="b9_dashboard.png", crop="1180x390+325+0", label="Capital projects dashboard · the same rows", src="b9 §DASH_SOURCE + approved_budget",
   strip="{n_projects} projects · approved budget {budget_myr}",
   short="F: And the owner's view? | M: The dashboard, from the same rows.",
   detail="F: And the owner's view? | M: The projects dashboard. Civil Works sits with the other projects, {fact:n_projects} in all, about {fact:budget_myr} approved. Same rows, nothing typed twice.")),
 ("card", "closing", dict(dur=4.4, kicker="Civil Works", l1="One model. One bill.", l2="One dashboard.", line="Quantities from the model · standard rates (example) · nothing typed twice")),
]
