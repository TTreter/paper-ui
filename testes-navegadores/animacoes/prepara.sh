mkdir -p /tmp/an/site; cd /mnt/project-files/biblioteca && cp *.css *.js index.html /tmp/an/site/ 2>/dev/null
cd /tmp/an && cp paper-ui-animacoes.* paper-ui-paginas.* elementos-animacoes.js passagem-*.html site/
cd site && python3 - <<'P'
import re
s=open('index.html').read()
if 'animacoes.css' not in s:
    s=s.replace('<link rel="stylesheet" href="paper-ui-variacoes.css">','<link rel="stylesheet" href="paper-ui-animacoes.css">\n<link rel="stylesheet" href="paper-ui-variacoes.css">').replace('<script src="paper-ui-variacoes.js"></script>','<script src="paper-ui-animacoes.js"></script>\n<script src="paper-ui-variacoes.js"></script>',1).replace('<script src="elementos-layouts.js"></script>','<script src="elementos-animacoes.js"></script>\n<script src="elementos-layouts.js"></script>')
    open('index.html','w').write(s)
e=open('elementos.js').read()
if "animacoes:" not in e:
    e=e.replace("papel: 'Próprios do papel'","papel: 'Próprios do papel', animacoes: 'Transições e animações'",1); open('elementos.js','w').write(e)
P
