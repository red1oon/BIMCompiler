#!/usr/bin/env python3
# ⚠ DO NOT REMOVE — Part IV (count rule) evidence probe, MODELLER_MASTER §PART-IV HANDOFF. Read-only over an extracted DB. Read the output.
# usage: python3 -I scripts/family_repeat_census.py <building>_extracted.db
# Issue probed (Part IV count rule): do harvested meshes contain REPEATED identical pieces at a regular pitch (balusters, treads, bars)?
# Per design: connected components (shared vertex positions), shape key = sorted extents (1e-4), groups of >=3 same-shape pieces, their pitch.
import sqlite3, struct, sys, collections
db = sqlite3.connect(sys.argv[1])
rows = db.execute("""select m.ifc_class, m.element_name, g.vertices, g.faces from elements_meta m join element_instances i using(guid)
 join component_geometries g on g.geometry_hash=i.geometry_hash where m.ifc_class in ('IfcRailing','IfcWindow','IfcStairFlight','IfcMember','IfcDoor','IfcFurnishingElement')""").fetchall()
seen=set()
for cls,name,vb,fb in rows:
    key=(cls,(name or '').rsplit(':',1)[0])
    if key in seen: continue
    seen.add(key)
    v=struct.unpack('<%df'%(len(vb)//4),vb); P=[tuple(round(x,4) for x in v[i:i+3]) for i in range(0,len(v),3)]
    f=struct.unpack('<%di'%(len(fb)//4),fb)
    par=list(range(len(P))); 
    def fd(a):
        while par[a]!=a: par[a]=par[par[a]]; a=par[a]
        return a
    pos={}
    for i,p in enumerate(P):
        if p in pos: par[fd(i)]=fd(pos[p])
        else: pos[p]=i
    for t in range(0,len(f),3):
        a,b,c=fd(f[t]),fd(f[t+1]),fd(f[t+2]); par[b]=a; par[fd(c)]=a
    comp=collections.defaultdict(list)
    for i in range(len(P)): comp[fd(i)].append(P[i])
    shapes=collections.defaultdict(list)
    for pts in comp.values():
        mn=[min(p[k] for p in pts) for k in range(3)]; mx=[max(p[k] for p in pts) for k in range(3)]
        shapes[tuple(round(mx[k]-mn[k],3) for k in range(3))].append(mn)
    reps=[(s,len(m)) for s,m in shapes.items() if len(m)>=3]
    desc=[]
    for s,n in sorted(reps,key=lambda x:-x[1])[:3]:
        mins=sorted(shapes[s]); ax=max(range(3),key=lambda k:max(m[k] for m in mins)-min(m[k] for m in mins))
        xs=sorted(m[ax] for m in mins); gaps=sorted(set(round(xs[i+1]-xs[i],3) for i in range(len(xs)-1)))
        desc.append('%dx size=%s along=%s pitch=%s'%(n,s,'xyz'[ax],gaps[:4]))
    print('%-22s %-40s comps=%-4d repeated: %s'%(cls,key[1][:40],len(comp),'; '.join(desc) if desc else 'none'))
