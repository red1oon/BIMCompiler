#!/usr/bin/env python3
# ⚠ DO NOT REMOVE — film M2D user POV: the PRIVATE deny-list for the privacy check, built from the client's own files: every word of the title-block layer of all issued sheets, and of the IFC's header, project, site,
# building, person, organisation and address records. Written to ~/.cache (never in git). Prints counts only. usage: python3 -I mk_deny.py <folder of DXF sheets> <the ifc, or - when it is not on this machine> <out.txt>
import sys, re, glob
GEN = set('''the and for with not all this that from shall are any has was his its per use date drawing drawings scale sheet title number project client consultant engineer engineers contractor architect architects drawn checked approved
by rev revision description issued issue issues construction tender structural structure structures plan plans level levels floor ground basement roof wall walls slab beam beams column columns foundation framing layout axes grid
general notes note key north detail details section sections elevation elevations schedule first second building buildings side low concrete steel reinforcement reinforced excavation author designer checker owner status name phone fax
tel email www com box office mm cm unknown none null default undefined ifc revit autodesk file model view views east west south site main type system material stairs stair door window room area top bottom cover length width
height load use copyright reserved rights property document documents dimensions dimension only written permission prior work shop verify contract reference view design designs manager management job code comments comment
must without shown figured figures scaled notified discrepancies discrepancy immediately before commencing works part parts reproduced form whole purpose purposes information these those they been which their engineering schematic
additional axonometric block circular consultancy corner definitions drain executive grade graphics heights interior keyplan landscape lattic lead parapet partial penetration profile rebar record retaining road schedules seal suite sustainability tower towers trench penetration elite overall lwall lstair llevel lsection lsectional lground lfoundation lexcavation ltypical
preliminary final development stage building_name ifc4 ifcproject ifcsite mep architecture'''.split())
S = []
for f in glob.glob(sys.argv[1] + '/*.dxf'):
    L = [x.strip() for x in open(f, errors='replace')]; lay = ent = None
    for a, b in zip(L[0::2], L[1::2]):
        if a == '0': ent, lay = b, None
        elif a == '8': lay = b
        elif a in ('1', '3') and ent in ('MTEXT', 'TEXT', 'ATTRIB') and lay and 'TTLB' in lay: S.append(re.sub(r'\\[A-Za-z][^;\\]*;|\\P|[{}]', ' ', b))
n1 = len(S)
import os
for ln in (open(sys.argv[2], errors='replace') if os.path.exists(sys.argv[2]) else []):
    if re.match(r'FILE_NAME|FILE_DESCRIPTION', ln) or re.search(r'=\s*IFC(PROJECT|SITE|BUILDING|PERSON|ORGANIZATION|POSTALADDRESS|TELECOMADDRESS)\(', ln): S += [x for x in re.findall(r"'([^']*)'", ln) if not re.fullmatch(r'[0-9A-Za-z_$]{22}', x)]
W = {t.lower() for s in S for t in re.split(r'[^0-9A-Za-z]+', s) if len(t) >= 4 and not re.search(r'\d', t)} - GEN
open(sys.argv[3], 'w').write('\n'.join(sorted(W)) + '\n'); print('§DENY_LIST words=%d title_block_texts=%d ifc_strings=%d' % (len(W), n1, len(S) - n1))
