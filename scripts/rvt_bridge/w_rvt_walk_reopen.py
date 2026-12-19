#!/usr/bin/env python3
# ⚠ DO NOT REMOVE — W-RVT-WALK-REOPEN (bim-ootb prompts/RVT_LANE.md §RVT-CREATE-INSERT). Read the log after EVERY run; exit 0 is not evidence.
# ISSUE IT EXPOSES: "the walked items are still there when the written .rvt is reopened" — judged in the MODEL the Modeller would show, not in the
#   writer's own readers: the written copy goes through the open path (rvt-rs rvt-ifc → modeller/tools/extract_ifc2db.js), and each walked point
#   (the source model's frame, from the change file) is compared with the new element's box centre in the REOPENED model; the class count must grow by N.
# usage: w_rvt_walk_reopen.py SOURCE_MODEL.db REOPENED_MODEL.db DELTA.json RESULT.json     (counts only)
import json,sqlite3,sys
src,new,delta,result=sys.argv[1:5]
A=sqlite3.connect(src);B=sqlite3.connect(new);D=json.load(open(delta));R=json.load(open(result))
def cen(db,tag):
    r=db.execute("select (b.minX+b.maxX)/2,(b.minY+b.maxY)/2,(b.minZ+b.maxZ)/2,m.ifc_class from element_source_id s join element_world_bbox b on b.guid=s.guid join elements_meta m on m.guid=s.guid where s.tag=?",(str(tag),)).fetchone()
    return r
cnt=lambda db:db.execute("select count(*) from elements_meta where ifc_class='IfcSanitaryTerminal'").fetchone()[0]
off=lambda db:[float((db.execute("select value from project_metadata where key=?",(k,)).fetchone() or [0])[0] or 0) for k in ('georef_offset_x','georef_offset_y','georef_offset_z')]
oa,ob=off(A),off(B)
ops=[o for o in D['ops'] if o['kind']=='insert'];n=found=ok=cls=0;worst=0.0;zt=0
for o,r in zip(ops,R['ops']):
    if r['status']!='applied': continue
    n+=1;c=[c for c in o['candidates'] if c['element_id']==r['detail']['template']][0]
    t=cen(A,c['element_id']);q=cen(B,r['detail']['new_element_id'])
    if not q: continue
    found+=1;cls+=q[3]=='IfcSanitaryTerminal'
    pt=[t[0]+oa[0]+c['dx'],t[1]+oa[1]+c['dy']]   # the walked point in plan, the reader's own frame (DB + its recorded offset)
    d=((q[0]+ob[0]-pt[0])**2+(q[1]+ob[1]-pt[1])**2)**0.5;worst=max(worst,d);ok+=d<=0.01
    zt+=abs((q[2]+ob[2])-(t[2]+oa[2]))<=0.01
v='INCONCLUSIVE' if n==0 else ('PASS' if found==ok==cls==zt==n and cnt(B)==cnt(A)+n else 'FAIL')
print(f'§W_RVT_WALK_REOPEN {v} walked_written={n} found_in_reopened_model={found} class_ok={cls} at_walked_point(plan<=0.01 m)={ok} worst_m={worst:.4f} height=template\'s={zt} IfcSanitaryTerminal {cnt(A)}->{cnt(B)} elements {A.execute("select count(*) from elements_meta").fetchone()[0]}->{B.execute("select count(*) from elements_meta").fetchone()[0]}')
