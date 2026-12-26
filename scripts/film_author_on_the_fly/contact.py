#!/usr/bin/env python3
# ⚠ DO NOT REMOVE — film "Author On The Fly": a contact sheet of one take between its marks, to choose the cut. usage: python3 contact.py <take dir> <out.jpg> [n]
import json,glob,sys
from PIL import Image,ImageDraw
d=sys.argv[1]; j=json.load(open(glob.glob(d+'/take_*.json')[0])); F=j['frames']; n=int(sys.argv[3]) if len(sys.argv)>3 else 12; M=j['marks']; t0=F[0]['ts']; T=F[-1]['ts']-t0
S=Image.new('RGB',(4*640,((n+3)//4)*360))
for i in range(n):
    t=t0+T*i/(n-1); f=max((x for x in F if x['ts']<=t+1e-6),key=lambda x:x['ts']); m=[x['name'] for x in M if x['t']<=t]; im=Image.open(d+'/frames/'+f['file']).resize((640,360)); ImageDraw.Draw(im).text((8,340),'%.1fs %s'%(t-t0,m[-1] if m else ''),fill=(255,255,0)); S.paste(im,((i%4)*640,(i//4)*360))
S.save(sys.argv[2],quality=80); print('§CONTACT frames=%d span=%.1fs marks=%s'%(len(F),T,[(x['name'],round(x['t']-t0,1)) for x in M]))
