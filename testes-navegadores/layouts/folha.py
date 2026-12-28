import sys
from PIL import Image
nome,ids=sys.argv[1],sys.argv[2].split(',')
L=[];
for i in ids:
  a=Image.open(f'/tmp/l/{nome}-{i}-1240.png').convert('RGB');b=Image.open(f'/tmp/l/{nome}-{i}-390.png').convert('RGB')
  h=360;L.append([x.resize((int(x.width*h/x.height),h)) for x in(a,b)])
c=3;W=max(sum(x.width for x in l)+8 for l in L);r=-(-len(L)//c);o=Image.new('RGB',(W*c,(h+6)*r),'#888')
for k,l in enumerate(L):
  x=k%c*W;y=k//c*(h+6)
  for m in l:o.paste(m,(x,y));x+=m.width+4
o.save(f'/tmp/l/folha-{nome}.jpg',quality=85);print(o.size)
