# uso: nav.py firefox|webkit [ids,...]: transbordo, erros e foto de cada layout em 1240 e 390
# antes: cd /mnt/project-files/biblioteca; python3 -m http.server 8765 --bind 127.0.0.1
# webkit: NO_PROXY=127.0.0.1 xvfb-run -a -s "-screen 0 1700x1100x24" python3 layouts.py webkit
import sys,json,time,os
from selenium import webdriver
nome=sys.argv[1]; quer=sys.argv[2].split(',') if len(sys.argv)>2 else None
if nome=='firefox':
    from selenium.webdriver.firefox.options import Options
    from selenium.webdriver.firefox.service import Service
    o=Options();o.add_argument('-headless');o.binary_location='/tmp/nav/firefox-153.9.0esr-hee9eb32_0/x/bin/FirefoxApp/firefox'
    d=webdriver.Firefox(options=o,service=Service('/tmp/nav/geckodriver-0.37.1-hbf1d777_0/x/bin/geckodriver'))
else:
    from selenium.webdriver.webkitgtk.options import Options
    from selenium.webdriver.webkitgtk.service import Service
    o=Options();o.binary_location='/usr/lib/x86_64-linux-gnu/webkit2gtk-4.1/MiniBrowser';o.add_argument('--automation')
    d=webdriver.WebKitGTK(options=o,service=Service('/usr/bin/WebKitWebDriver'))
try:
    d.set_window_size(1560,950)
    d.get('http://127.0.0.1:8765/layouts.html');time.sleep(1.5)
    d.execute_script("window.ER=[];addEventListener('error',e=>ER.push(e.message))")
    ids=[x for x in d.execute_script("return [...document.querySelectorAll('#lista a')].map(a=>a.hash.slice(1))") if not quer or x in quer]
    print(nome,d.capabilities.get('browserVersion'),len(ids),'papel',d.execute_script("return [CSS.supports('appearance:base-select'),CSS.supports('selector(:has(a))'),CSS.supports('width:1cqi'),CSS.supports('zoom:1')]"))
    for i in ids:
        d.execute_script("location.hash=arguments[0]",i);time.sleep(.6)
        for w in(1240,390):
            d.execute_script("const i=document.querySelector('[name=larg][value=\"'+arguments[0]+'\"]');i.checked=true;i.dispatchEvent(new Event('change',{bubbles:true}))",str(w));time.sleep(.35)
            r=d.execute_script("""const s=document.querySelector('#palco'),R=s.getBoundingClientRect();return{o:s.scrollWidth-s.clientWidth,f:[...s.querySelectorAll('*')].filter(e=>{const q=e.getBoundingClientRect();return q.width&&!e.closest('svg,.pp-oculto,nav,.pp-tabela,.pp-carta,.pp-quadro,.pp-l-tira')&&q.right>R.right+2}).slice(0,3).map(e=>e.className||e.tagName)}""")
            if r['o']>1 or r['f']:print('TRANSBORDO',i,w,r)
            d.find_element('css selector','#palco').screenshot(f'/tmp/l/{nome}-{i}-{w}.png')
    print('erros',d.execute_script('return ER'))
finally: d.quit()
