import json,subprocess,io,base64,sys
from PIL import Image
js=open('/tmp/lib/g.js','w');js.write('''
const {chromium}=require('/opt/node22/lib/node_modules/playwright');(async()=>{const b=await chromium.launch(),p=await b.newPage();await p.setContent('<html><body></body></html>');await p.addScriptTag({path:'/mnt/project-files/biblioteca/paper-ui.js'});
console.log(JSON.stringify(await p.evaluate(()=>{PaperUI.tema({grao:50.0001});const s=document.documentElement.style;return[s.getPropertyValue('--pp-grao-claro'),s.getPropertyValue('--pp-grao-escuro')]})));await b.close()})()''');js.close()
urls=json.loads(subprocess.check_output(['node','/tmp/lib/g.js']))
css=open('/tmp/lib/paper-ui.src.css').read()
def png(im,trns):
    f=io.BytesIO();im.save(f,'PNG',bits=4,transparency=bytes(trns));return 'data:image/png;base64,'+base64.b64encode(f.getvalue()).decode()
LV=4
for u,k in zip(urls,('@@GRAO@@','@@GRAON@@')):
    im=Image.open(io.BytesIO(base64.b64decode(u.split(',')[1].rstrip(')"\'')))).convert('RGBA');px=im.load();mx=max(im.getchannel('A').tobytes());o=Image.new('RGBA',im.size);q=o.load()
    for y in range(256):
        for x in range(256):
            r,_,_,al=px[x,y];m=mx if r>127 else 28;n=round(min(al,m)/m*LV);q[x,y]=((255,)*3 if r>127 else (40,)*3)+(round(n*m/LV),) if n else (0,0,0,0)
    f=io.BytesIO();o.save(f,'WEBP',lossless=True,quality=100,method=6);css=css.replace(k,'data:image/webp;base64,'+base64.b64encode(f.getvalue()).decode())
# falhas do carimbo: mesma ideia do protótipo, em 4 níveis
import random
random.seed(9);S=128;a=[random.random() for _ in range(32*32)];b=[random.random() for _ in range(64*64)]
def v(m,p,x,y):
    q=S/p;i,j=int(x/q),int(y/q);u,w=x/q-i,y/q-j;g=lambda c,d:m[(d%p)*p+c%p]
    return (g(i,j)*(1-u)+g(i+1,j)*u)*(1-w)+(g(i,j+1)*(1-u)+g(i+1,j+1)*u)*w
o=Image.new('P',(S,S));o.putdata([ (lambda h:1 if h>.76 else 2 if h>.70 else 3)(.6*v(a,32,x,y)+.4*v(b,64,x,y)) for y in range(S) for x in range(S)]);o.putpalette([0]*48)
css=css.replace('@@FALHA@@',png(o,[0,70,170,255]))
assert '@@' not in css
open('/mnt/project-files/biblioteca/paper-ui.css','w').write(css);print(len(css))
