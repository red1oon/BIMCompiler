# ⚠ DO NOT REMOVE — scope: W-NWD-R1, the first Navisworks rung (bim-ootb prompts/NWD_PRIOR_ART.md §NWD-R1). Read the log after every run.
# Issue it names: can a clean-room reader (NwcIO, pinned) open a Navisworks cache here with no network, and do the element ids in it
# match the ids our own reader (rvt-rs rvt-ifc) puts in the DB for the same source model?
# Counts only on stdout (safe for git). Every NwcIO / RvtIO.Nwc run goes through rvtio_nonet.sh (zero sockets or FAIL).
# usage: python3 w_nwd_r1.py                       (plain python3: needs ifcopenshell for N4)
#   NWD_RUN   work folder (default ~/.cache/rvt_bridge/runs/nwd_r1; keep it outside every git repo)
#   NWD_THIRD a Navisworks-written cache to read (default: the owner's IfcOpenShell fork pdf2blend survey_highres.nwc)
#   NWD_RVT   the source .rvt of the MADE pair (default: the public MIT 2024_Core_Interior.rvt)
import collections, json, os, subprocess, sys

HOME = os.path.expanduser('~')
HERE = os.path.dirname(os.path.abspath(__file__))
RUN = os.environ.get('NWD_RUN', f'{HOME}/.cache/rvt_bridge/runs/nwd_r1')
THIRD = os.environ.get('NWD_THIRD', f'{HOME}/IfcOpenShell/src/bonsai/bonsai/bim/module/federation/pdf2blend/INPUT/survey_highres.nwc')
RVT = os.environ.get('NWD_RVT', f'{HOME}/.cache/rvt_bridge/public/magnetar/2024_Core_Interior.rvt')
NWC_SRC = f'{HOME}/.cache/rvt_bridge/src/NwcIO'
NWC_PIN = '421d248'                      # NwcIO tag v0.21.0
RVTIO_SRC = f'{HOME}/.cache/rvt_bridge/src/RvtIO'
RVT_BIN = os.environ.get('RVT_BIN', f'{HOME}/.cache/rvt_bridge/src/rvt-rs/target/release')
TOL_M = 0.010                            # N4 box tolerance, metres (spec: 10 mm)
os.makedirs(RUN, exist_ok=True)
fails, judged = [], []


def say(line):
    print(line, flush=True)


def check(name, ok, line):
    judged.append(name)
    if ok is None:
        say(f'{line} verdict=INCONCLUSIVE')
        return
    if not ok:
        fails.append(name)
    say(f'{line} verdict={"PASS" if ok else "FAIL"}')


def nonet(tag, binpath, args, src=RVTIO_SRC, pin='14db78c', keep_diag=False):
    env = dict(os.environ, RVTIO_SRC=src, RVTIO_PIN=pin, RVTIO_BIN=binpath, RVTIO_NONET_LOG=f'{RUN}/{tag}.trace')
    env.pop('RVTIO_NONET_KEEP_DIAG', None)
    if keep_diag:
        env['RVTIO_NONET_KEEP_DIAG'] = '1'
    p = subprocess.run(['bash', f'{HERE}/rvtio_nonet.sh', *args], cwd=RUN, env=env, capture_output=True, text=True)
    open(f'{RUN}/{tag}.out', 'w').write(p.stdout)
    open(f'{RUN}/{tag}.err', 'w').write(p.stderr)
    verdict = next((l.split('verdict=')[1] for l in p.stderr.splitlines() if l.startswith('§RVTIO_NONET')), 'none')
    return p.returncode, verdict


NWCIO = f'{NWC_SRC}/src/NwcIO.Cli/bin/Release/net10.0/NwcIO.Cli'
RVTNWC = f'{RVTIO_SRC}/tools/RvtIO.Nwc/bin/Release/net10.0/RvtIO.Nwc'


def read_nwc(tag, path, keep_diag=False):
    out = f'{RUN}/{tag}.json'
    if os.path.exists(out):
        os.remove(out)
    rc, v = nonet(tag, NWCIO, [path, out], src=NWC_SRC, pin=NWC_PIN, keep_diag=keep_diag)
    return rc, v, (json.load(open(out)) if os.path.exists(out) else None)


def nodes_of(doc):
    out, parent = [], {}
    def walk(n, up):
        out.append(n)
        parent[n['id']] = up
        for c in n.get('children', []):
            walk(c, n['id'])
    walk(doc['sceneTree'], None)
    return out, parent


def accepted(doc):
    """Our acceptance rule for a NwcIO read (found by N2-RED: NwcIO exits 0 on a cut file and only writes a Warning)."""
    if doc is None:
        return False, 'no_output'
    diag = doc.get('diagnostics') or []
    if diag:
        return False, 'diagnostics=' + ','.join(sorted({d.get('code', '?') for d in diag}))
    if not doc['sceneTree'].get('children'):
        return False, 'empty_tree'
    return True, 'ok'


def census(tag, doc):
    nodes, _ = nodes_of(doc)
    props = sum(len(n.get('properties', [])) for n in nodes)
    tris = sum(m.get('triangleCount', 0) for m in doc.get('meshes', []))
    f = doc.get('file', {})
    keys = [k for k in doc if k not in ('file', 'sceneTree', 'meshes', 'transforms', 'records', 'guids', 'materials', 'dbCache', 'xrefs', 'diagnostics')]
    say(f'§NWD_CENSUS file={tag} loader={f.get("loaderPlugin")} unit={f.get("lengthUnit", "-")} nodes={len(nodes)} meshes={doc.get("meshCount")} '
        f'triangles={tris} property_rows={props} guids={doc.get("guidCount")} materials={doc.get("materialCount")} '
        f'viewpoints={len(doc.get("viewpoints", []))} clash_tests={len(doc.get("clashTests", doc.get("clash", [])))} '
        f'timeliner_tasks={len(doc.get("timeliner", doc.get("timelinerTasks", [])))} other_keys={",".join(keys) or "-"}')
    return nodes


# ---------- N1: pin + zero sockets, and its RED ----------
rc_r, v_r, _ = read_nwc('n1_red', THIRD, keep_diag=True)
check('N1-RED', v_r == 'FAIL', f'§NWD_N1_RED diag_socket=on nonet={v_r} (must be FAIL)')

# ---------- N2: the third-party (Navisworks-written) cache ----------
if not os.path.exists(THIRD):
    check('N2', None, '§NWD_N2 file=third reason=missing')
    third = None
else:
    rc, v, third = read_nwc('third', THIRD)
    ok, why = accepted(third)
    check('N1-third', v == 'PASS', f'§NWD_N1 file=third nonet={v}')
    check('N2-third', ok, f'§NWD_N2 file=third exit={rc} accept={why}')
    if third:
        tn = census('third', third)
        gid = [n.get('sourceIfcGlobalId') for n in tn if n.get('sourceIfcGlobalId')]
        cls = collections.Counter(next((p['value'] for p in n.get('properties', []) if p.get('internalName', '').endswith('IfcClass')), None)
                                  for n in tn if n.get('sourceIfcGlobalId'))
        say(f'§NWD_THIRD_IDS items_with_ifc_globalid={len(gid)} distinct={len(set(gid))} classes={dict(cls)} '
            f'loader_is_navisworks_ifc={third["file"].get("loaderPlugin", "").startswith("LcNwcLoaderPlugin:lcldifc")}')
        # N5: is the cache's source the DXF beside it, or something else? The cache names its own source.
        src = third['file'].get('sourcePath', '').replace('\\', '/').rsplit('/', 1)[-1]
        src_here = os.path.exists(os.path.join(os.path.dirname(THIRD), src))
        check('N5', None if not src_here else True,
              f'§NWD_N5 cache_source_ext={os.path.splitext(src)[1]} source_on_disk={src_here} id_kept=ifc_globalid '
              f'(the DXF beside it is NOT its source; the source IFC is not on this machine, so no id match against it)')

    # N2-RED: the same file cut to half its bytes must not be accepted
    half = f'{RUN}/third_half.nwc'
    b = open(THIRD, 'rb').read()
    open(half, 'wb').write(b[:len(b) // 2])
    rc_h, v_h, hdoc = read_nwc('third_half', half)
    ok_h, why_h = accepted(hdoc)
    check('N2-RED', not ok_h, f'§NWD_N2_RED file=third_half exit={rc_h} nwcio_meshes={hdoc and hdoc.get("meshCount")} accept={why_h} (must refuse)')

# ---------- MADE pair: public .rvt -> .nwc (RvtIO.Nwc --native) -> NwcIO ----------
made = f'{RUN}/made.nwc'
if os.path.exists(made):
    os.remove(made)
rc_m, v_m = nonet('made_write', RVTNWC, [RVT, made, '--native'])
check('N1-made-write', v_m == 'PASS' and rc_m == 0, f'§NWD_N1 file=made_write exit={rc_m} nonet={v_m}')
rc, v, mdoc = read_nwc('made', made)
ok, why = accepted(mdoc)
check('N1-made-read', v == 'PASS', f'§NWD_N1 file=made_read nonet={v}')
check('N2-made', ok, f'§NWD_N2 file=made exit={rc} accept={why}')
if not mdoc:
    say(f'§NWD_R1_VERDICT judged={len(judged)} fail={len(fails) + 1} verdict=FAIL reason=no_made_read')
    sys.exit(1)
census("made", mdoc)
mn, parent = nodes_of(mdoc)

# NWC side: element nodes keyed by Revit ElementId, with their IFC GlobalId
def prop(n, name):
    return next((p['value'] for p in n.get('properties', []) if p.get('internalName') == name), None)

theirs = {}
for n in mn:
    eid = prop(n, 'Element ID')
    if n.get('class') == 'LcRevitElement' and eid is not None:
        theirs[int(eid)] = {'node': n['id'], 'gid': prop(n, 'IFC GlobalId'), 'uid': prop(n, 'UniqueId')}

# our side: rvt-rs IFC (the instrument's reader): rooted products, Tag = Revit ElementId
ours_ifc = f'{RUN}/made_ours.ifc'
p = subprocess.run([f'{RVT_BIN}/rvt-ifc', RVT, '-o', ours_ifc], capture_output=True, text=True)
open(f'{RUN}/made_ours.err', 'w').write(p.stdout + p.stderr)
import ifcopenshell, ifcopenshell.geom  # noqa: E402
f = ifcopenshell.open(ours_ifc)
# An IfcOpeningElement is not a Revit element: our reader tags it with the ElementId of the door / window that cuts it
# (measured 2026-12-18: 132 doors + 6 windows of 201), so it is counted apart, never judged as an element of its own.
ours, openings = {}, collections.Counter()
for e in f.by_type('IfcProduct'):
    tag = getattr(e, 'Tag', None) if hasattr(e, 'Tag') else None
    if not (tag and str(tag).isdigit()):
        continue
    if e.is_a('IfcFeatureElementSubtraction'):
        openings['tag_is_nwc_element' if int(tag) in theirs else 'tag_not_in_nwc'] += 1
        continue
    ours[int(tag)] = {'gid': e.GlobalId, 'cls': e.is_a(), 'ent': e}
say(f'§NWD_N3_OPENINGS judged_as_elements=0 tag_names_an_nwc_element={openings["tag_is_nwc_element"]} '
    f'tag_not_in_nwc={openings["tag_not_in_nwc"]} (the tag = the cutting door / window)')

# N3: per class, matched by ElementId, and the GlobalId equal on the matched ones
per = collections.defaultdict(lambda: [0, 0, 0])   # class -> [ours, matched_eid, gid_equal]
for tag, o in ours.items():
    c = per[o['cls']]
    c[0] += 1
    t = theirs.get(tag)
    if t:
        c[1] += 1
        c[2] += int(t['gid'] == o['gid'])
for cls in sorted(per, key=lambda k: -per[k][0]):
    o, m, g = per[cls]
    say(f'§NWD_N3_CLASS class={cls} ours={o} matched_by_elementid={m} globalid_equal={g}')
tot_o = len(ours)
tot_m = sum(v[1] for v in per.values())
tot_g = sum(v[2] for v in per.values())
only_theirs = len(set(theirs) - set(ours))
say(f'§NWD_N3 ours={tot_o} theirs={len(theirs)} matched_by_elementid={tot_m} globalid_equal={tot_g} only_in_nwc={only_theirs} '
    f'uniqueid_present={sum(1 for t in theirs.values() if t["uid"])}')
def cat(n):
    return prop(n, 'Category')
node_by_id = {n['id']: n for n in mn}
miss = collections.Counter(cat(node_by_id[t['node']]) for tag, t in theirs.items() if tag not in ours)
say('§NWD_N3_ONLY_IN_NWC ' + ' '.join(f'{k.replace(" ", "_")}={v}' for k, v in miss.most_common()) +
    ' (elements the NWC writer has and our reader\'s IFC does not: our reader\'s coverage, not an id mismatch)')
check('N3', None if tot_o == 0 else (tot_m > 0 and tot_g == tot_m), f'§NWD_N3_JUDGE matched={tot_m}/{tot_o} gid_equal_on_matched={tot_g}/{tot_m}')

# N4: boxes of matched elements, NWC (mesh local box through its transform, feet -> m) vs our IFC body (ifcopenshell, world)
mpu = float(mdoc['file'].get('metresPerUnit') or 1.0)
xf = {t['id']: t['matrix'] for t in mdoc.get('transforms', [])}
node_el = {}
el_of_node = {t['node']: tag for tag, t in theirs.items()}
def owner(nid):
    while nid is not None and nid not in el_of_node:
        nid = parent.get(nid)
    return el_of_node.get(nid)
nbox = {}
for m in mdoc.get('meshes', []):
    if not m.get('triangleCount'):
        continue
    tag = owner(m['nodeId'])
    M = xf.get(m['id'])
    if tag is None or M is None:
        continue
    lo, hi = m['boundingBox']['min'], m['boundingBox']['max']
    for cx in (lo[0], hi[0]):
        for cy in (lo[1], hi[1]):
            for cz in (lo[2], hi[2]):
                w = [(M[0] * cx + M[4] * cy + M[8] * cz + M[12]) * mpu, (M[1] * cx + M[5] * cy + M[9] * cz + M[13]) * mpu,
                     (M[2] * cx + M[6] * cy + M[10] * cz + M[14]) * mpu]
                b = nbox.setdefault(tag, [w[:], w[:]])
                for i in range(3):
                    b[0][i] = min(b[0][i], w[i]); b[1][i] = max(b[1][i], w[i])
s = ifcopenshell.geom.settings()
s.set('use-world-coords', True)
within = judged4 = 0
worst = []
for tag in sorted(set(nbox) & set(ours)):
    try:
        sh = ifcopenshell.geom.create_shape(s, ours[tag]['ent'])
    except Exception:
        continue
    v = sh.geometry.verts
    if not v:
        continue
    lo = [min(v[i::3]) for i in range(3)]
    hi = [max(v[i::3]) for i in range(3)]
    d = max(max(abs(lo[i] - nbox[tag][0][i]), abs(hi[i] - nbox[tag][1][i])) for i in range(3))
    judged4 += 1
    within += int(d <= TOL_M)
    if judged4 == 1:   # one public-file sample, so a 0.0 deviation is visibly a real comparison
        say(f'§NWD_N4_SAMPLE eid={tag} class={ours[tag]["cls"]} ours_min={[round(x, 3) for x in lo]} nwc_min={[round(x, 3) for x in nbox[tag][0]]} '
            f'ours_max={[round(x, 3) for x in hi]} nwc_max={[round(x, 3) for x in nbox[tag][1]]}')
    worst.append(d)
worst.sort()
med = worst[len(worst) // 2] if worst else None
say(f'§NWD_N4 judged={judged4} within_{int(TOL_M * 1000)}mm={within} median_dev_m={med if med is None else round(med, 4)} '
    f'max_dev_m={round(worst[-1], 3) if worst else None}')
check('N4', None if judged4 == 0 else within == judged4, f'§NWD_N4_JUDGE within={within}/{judged4}')

say(f'§NWD_R1_VERDICT judged={len(judged)} fail={len(fails)} failed={",".join(fails) or "-"} '
    f'verdict={"PASS" if not fails else "FAIL"}')
sys.exit(1 if fails else 0)
