#!/bin/bash
# leva.sh kN.cjs ids : tudo em paralelo
cd /tmp/l; export NODE_PATH=$(npm root -g)
(node $1) >o-k 2>&1 & node t.cjs >o-t 2>&1 & (timeout 110 python3 nav.py firefox $2 >o-ff 2>&1)& (NO_PROXY=127.0.0.1 timeout 110 xvfb-run -a -s "-screen 0 1700x1100x24" python3 nav.py webkit $2 >o-wk 2>&1)& wait
grep -v ^ok o-k; grep -c ^ok o-k; tail -n +2 o-t; tail -n 5 o-ff; tail -n 5 o-wk
python3 folha.py firefox $2; python3 folha.py webkit $2
python3 -c "
from PIL import Image
a=[Image.open(x).convert('RGB') for x in('folha-firefox.jpg','folha-webkit.jpg')];a=[x.resize((1500,x.height*1500//x.width)) for x in a]
o=Image.new('RGB',(1500,a[0].height+a[1].height+10));o.paste(a[0],(0,0));o.paste(a[1],(0,a[0].height+10));o.save('v.jpg',quality=85)"
