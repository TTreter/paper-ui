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
    from selenium.webdriver.common.action_chains import ActionChains as A
    d.execute_script("window.ev=[];for(const n of ['pp-carimba','pp-remove','pp-volta','pp-muda','pp-retira','pp-vota'])document.addEventListener(n,e=>ev.push(n+' '+JSON.stringify(e.detail)));const e=document.querySelector('section[aria-labelledby=cat-pecas]');document.body.replaceChildren(e);e.style.cssText='width:1000px;margin:6px'")
    q=lambda c:d.find_element('css selector',c)
    def v(c): d.execute_script("arguments[0].scrollIntoView({block:'center'})",q(c)); time.sleep(.3)
    def ar(c,x,y): A(d,duration=60).click_and_hold(q(c)).move_by_offset(x//2,y//2).move_by_offset(x-x//2,y-y//2).release().perform()
    v('.pp-p-datador'); ar('[data-parte=d]',0,-52); q('.pp-p-datador-cabo').click(); time.sleep(.6)
    v('.pp-p-cesto'); q('.pp-p-cesto li button').click(); time.sleep(1)
    v('.pp-p-rotativo'); ar('.pp-p-rotativo article',0,60); time.sleep(.5)
    v('.pp-p-senha'); ar('.pp-p-lingua',0,80); time.sleep(.6)
    v('.pp-p-urna'); q('.pp-p-urna label:nth-of-type(2)').click(); q('.pp-p-urna>.pp-botao').click(); time.sleep(.6); d.save_screenshot(f'/tmp/c/{nome}-p0.png'); d.execute_script("document.querySelector('.pp-p-cedula').dispatchEvent(new KeyboardEvent('keydown',{key:'Enter',bubbles:true}))"); time.sleep(1.6)
    v('.pp-p-balanca'); ar('.pp-p-pesos .pp-p-peso',200,-170); time.sleep(1.5)
    v('.pp-p-lente'); ar('.pp-p-lente>button',-90,0)
    v('.pp-p-musica'); ar('.pp-p-coluna:nth-child(6) input',64,0); q('.pp-p-musica .pp-botao').click(); time.sleep(.8); q('.pp-p-musica .pp-botao').click()
    print('\n'.join(d.execute_script('return ev')), d.execute_script("return document.querySelector('.pp-p-musica').pos"))
    for i in range(3): d.execute_script('scrollTo(0,arguments[0])',i*900); time.sleep(.4); d.save_screenshot(f'/tmp/c/{nome}-p{i+1}.png')
    print('erros', d.execute_script('return ER'))
finally: d.quit()
