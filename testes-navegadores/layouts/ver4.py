import sys
from PIL import Image
# veja.py saida.jpg ids...: 1240, 820 e 390 empilhados, cortados em 1500 px de altura
L=[]
for i in sys.argv[2:]:
  a=[Image.open(f'/tmp/l/f-{i}-{w}.png').convert('RGB') for w in(1240,820,390)]
  h=min(1500,max(x.height for x in a));o=Image.new('RGB',(2480,h+20),'#888');X=0
  for x in a:o.paste(x.crop((0,0,x.width,min(h,x.height))),(X,0));X+=x.width+15
  L.append(o)
o=Image.new('RGB',(2480,sum(x.height for x in L)));y=0
for x in L:o.paste(x,(0,y));y+=x.height
o=o.resize((1500,o.height*1500//2480));o.save(sys.argv[1],quality=85);print(o.size)
