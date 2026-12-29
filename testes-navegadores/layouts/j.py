import sys
from PIL import Image
L=[[Image.open(f'f-{i}-{w}.png').convert('RGB') for w in(1240,390)] for i in sys.argv[1].split(',')]
E=.62;L=[[x.resize((int(x.width*E),int(x.height*E))) for x in l] for l in L]
c=2;R=[L[i:i+c] for i in range(0,len(L),c)];cw=max(sum(x.width+8 for x in l) for l in L);o=Image.new('RGB',(cw*c,sum(max(x.height for l in r for x in l)+10 for r in R)),'#777');y=0
for r in R:
  for k,l in enumerate(r):
    x=k*cw
    for m in l:o.paste(m,(x,y));x+=m.width+8
  y+=max(x.height for l in r for x in l)+10
o.save('v.jpg',quality=88);print(o.size)
