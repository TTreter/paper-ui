# junta uma leva: poe.py leva.js leva.css  (leva.js: ajudantes, linha //---, entradas)
import sys,re
B='/mnt/project-files/biblioteca/'
h,e=open(sys.argv[1]).read().split('//---\n')
f=B+'elementos-layouts.js';s=open(f).read()
ids=re.findall(r"^\{ id: '([\w-]+)'",e,re.M)
assert not [i for i in ids if f"id: '{i}'" in s],'ja existe'
s=s.replace("modulo('layouts', 'layouts', [",h+"modulo('layouts', 'layouts', [",1)
i=s.rindex("]);\n");s=s[:i]+e+s[i:];open(f,'w').write(s)
c=open(sys.argv[2]).read()
f=B+'paper-ui-layouts.css';s=open(f).read();m="/* Tabela que vira fichas na tela estreita"
largo='';
if '/*LARGO*/' in c:c,largo=c.split('/*LARGO*/\n')
s=s.replace(m,c+"\n"+m,1)
if largo:s=s.rstrip()+"\n\n"+largo
open(f,'w').write(s);print(ids)
