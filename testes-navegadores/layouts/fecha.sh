#!/bin/bash
# fecha.sh ids,separados: miniaturas, página do Artifact e travessões
cd /tmp/l; export NODE_PATH=$(npm root -g)
cat > m3.cjs <<'J'
const {chromium}=require('playwright');(async()=>{const b=await chromium.launch();await Promise.all(process.argv[2].split(',').map(async id=>{const p=await b.newPage({viewport:{width:1640,height:1300}});await p.goto('file:///mnt/project-files/biblioteca/layouts.html#'+id);await p.waitForTimeout(1300);const r=await p.locator('#palco').boundingBox();const w=Math.min(r.width,1240);await p.screenshot({path:`/tmp/l/mi-${id}.png`,clip:{x:r.x,y:r.y,width:w,height:w*440/640}})}));await b.close()})()
J
node m3.cjs $1
python3 -c "
import sys
from PIL import Image
for x in sys.argv[1].split(','):Image.open(f'/tmp/l/mi-{x}.png').convert('RGB').resize((640,440),Image.LANCZOS).save(f'/mnt/project-files/biblioteca/miniaturas/{x}.jpg',quality=82)" $1
cd /mnt/project-files/biblioteca; sed 's#id="volta" href="index.html"#id="volta" href="https://claude.ai/artifact/LrdiYUmf174tPFbzGPvzUK"#' layouts.html > ../biblioteca-fonte/artifact-layouts/index.html
echo travessoes $(cd /mnt/project-files/biblioteca; LC_ALL=C.UTF-8 grep -c "[—–]" elementos-layouts.js paper-ui-layouts.css layouts.html)
sha256sum paper-ui*.css paper-ui*.js | cut -c1-12,65- | sort > /tmp/l/sha.novo; diff /tmp/l/sha.velho /tmp/l/sha.novo | grep '>' ; cp /tmp/l/sha.novo /tmp/l/sha.velho
