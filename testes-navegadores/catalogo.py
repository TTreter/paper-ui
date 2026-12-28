# uso: catalogo.py firefox|webkit [papel] : abre o catálogo com todas as variações, confere erros e transbordo em 1300 e fotografa em páginas
# antes: cd /mnt/project-files/biblioteca; python3 -m http.server 8765 --bind 127.0.0.1
# webkit: NO_PROXY=127.0.0.1 xvfb-run -a -s "-screen 0 1700x1100x24" python3 catalogo.py webkit
import sys, time, os
from selenium import webdriver
nome = sys.argv[1]; papel = sys.argv[2] if len(sys.argv) > 2 else 'algodao'
if nome == 'firefox':
    from selenium.webdriver.firefox.options import Options
    from selenium.webdriver.firefox.service import Service
    o = Options(); o.add_argument('-headless'); o.binary_location = '/tmp/nav/firefox-153.9.0esr-hee9eb32_0/x/bin/FirefoxApp/firefox'
    d = webdriver.Firefox(options=o, service=Service('/tmp/nav/geckodriver-0.37.1-hbf1d777_0/x/bin/geckodriver'))
else:
    from selenium.webdriver.webkitgtk.options import Options
    from selenium.webdriver.webkitgtk.service import Service
    o = Options(); o.binary_location = '/usr/lib/x86_64-linux-gnu/webkit2gtk-4.1/MiniBrowser'; o.add_argument('--automation')
    d = webdriver.WebKitGTK(options=o, service=Service('/usr/bin/WebKitWebDriver'))
os.makedirs('/tmp/c', exist_ok=True)
try:
    d.set_window_size(1060, 1050)
    d.get('http://127.0.0.1:8765/index.html'); time.sleep(2)
    d.execute_script("window.ER=[];addEventListener('error',e=>ER.push(e.message));PaperUI.tema({papel:arguments[0]});document.querySelector('#abre-ajustes').style.display='none';document.querySelectorAll('.abre-var').forEach(b=>b.click())", papel); time.sleep(1.5)
    print(nome, d.capabilities.get('browserVersion'), d.execute_script("return document.querySelector('#conta').textContent"), 'largura', d.execute_script('return document.documentElement.scrollWidth-innerWidth'))
    print(d.execute_script("""return [...document.querySelectorAll('.ex')].flatMap(s=>{const q=s.getBoundingClientRect();return [...s.querySelectorAll(':scope>.demo *,.var .demo *')].filter(e=>{const r=e.getBoundingClientRect();return r.width&&r.right>q.right+12&&!e.closest('svg,.pp-oculto,.pp-v-varal,.pp-tabela,dialog,.pp-menu-lista,[role=tooltip],.pp-migalhas,.pp-fole')}).slice(0,1).map(e=>s.id+' '+(e.className||e.tagName)+' +'+Math.round(e.getBoundingClientRect().right-q.right))})"""))
    # só as galerias de variações e depois os exemplos principais, um bloco por foto
    ids = sys.argv[3].split(',') if len(sys.argv) > 3 else d.execute_script("return [...document.querySelectorAll('.vars')].map(e=>e.id)")
    for i in ids:
        # mostra só esta galeria, no topo: a foto de um elemento rolado sai deslocada no WebKit
        d.execute_script("const e=(window.G??=Object.fromEntries([...document.querySelectorAll('.vars')].map(x=>[x.id,x])))[arguments[0]];document.body.replaceChildren(e);e.style.cssText='width:1000px;margin:6px';scrollTo(0,0)", i); time.sleep(.5); d.save_screenshot(f'/tmp/c/{nome}-{i}.png')
    print('erros', d.execute_script('return ER'))
finally: d.quit()
