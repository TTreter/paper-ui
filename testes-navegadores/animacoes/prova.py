import sys, time
from selenium import webdriver
n = sys.argv[1]
if n == 'firefox':
    from selenium.webdriver.firefox.options import Options
    from selenium.webdriver.firefox.service import Service
    o = Options(); o.add_argument('-headless'); o.binary_location = '/tmp/nav/firefox-153.9.0esr-hee9eb32_0/x/bin/FirefoxApp/firefox'
    d = webdriver.Firefox(options=o, service=Service('/tmp/nav/geckodriver-0.37.1-hbf1d777_0/x/bin/geckodriver'))
else:
    from selenium.webdriver.webkitgtk.options import Options
    from selenium.webdriver.webkitgtk.service import Service
    o = Options(); o.binary_location = '/usr/lib/x86_64-linux-gnu/webkit2gtk-4.1/MiniBrowser'; o.add_argument('--automation')
    d = webdriver.WebKitGTK(options=o, service=Service('/usr/bin/WebKitWebDriver'))
LAB = """const T=PaperUI.animacoes.trocas,g=document.createElement('div');g.id='lab';g.style.cssText='position:absolute;z-index:99;inset:0 auto auto 0;width:1180px;height:900px;background:var(--pp-cama);display:grid;grid-template-columns:repeat(5,215px);gap:12px;padding:8px;align-content:start';
for(const t of T){const m=document.querySelector('#tela-'+t).cloneNode(true);m.removeAttribute('id');g.append(m)}
document.body.append(g);scrollTo(0,0);PaperUI.tema({ritmo:12});g.querySelectorAll('.pp-an-palco').forEach(m=>PaperUI.trocar(m,1))"""
try:
    d.set_window_size(1200, 950); d.set_script_timeout(150)
    d.get('http://127.0.0.1:8790/index.html'); time.sleep(1)
    print(n, d.capabilities.get('browserVersion'), d.execute_async_script(open('/tmp/an/prova.js').read()))
    d.execute_script(LAB)
    for i in range(3):
        time.sleep(1.6); d.save_screenshot(f'/tmp/an/{n}{i}.png')
finally:
    d.quit()
