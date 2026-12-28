// uso: node vv.js papel largura ids... : abre as variações, confere transbordo e fotografa
const { chromium } = require('/opt/node22/lib/node_modules/playwright');
(async () => {
  const [papel, w, ...ids] = process.argv.slice(2), b = await chromium.launch({ proxy: { server: process.env.HTTPS_PROXY, bypass: '127.0.0.1' } }), p = await b.newPage({ viewport: { width: +w, height: 900 } }), er = [];
  p.on('pageerror', e => er.push(e.message)); p.on('console', m => m.type() === 'error' && er.push(m.text()));
  await p.goto('http://127.0.0.1:8765/index.html'); await p.evaluate(x => PaperUI.tema({ papel: x }), papel); console.log(await p.textContent('#conta'));
  const todos = await p.$$eval('.abre-var', l => l.map(b => b.getAttribute('aria-controls').slice(4)));
  for (const id of ids[0] === 'todos' ? todos : ids) {
    await p.click(`#${id} .abre-var`); await p.waitForTimeout(500);
    const f = await p.evaluate(id => [...document.querySelectorAll(`#var-${id} .var`)].flatMap(s => { const q = s.getBoundingClientRect(); return [...s.querySelectorAll('.demo *')].filter(e => { const r = e.getBoundingClientRect(); return r.width && r.right > q.right + 9 && !e.closest('svg,.pp-oculto,.pp-v-varal,.pp-tabela,dialog,.pp-menu-lista,[role=tooltip],.pp-migalhas'); }).slice(0, 1).map(e => s.querySelector('h4').textContent + ': ' + (e.className || e.tagName) + ' +' + Math.round(e.getBoundingClientRect().right - q.right)); }), id);
    if (f.length) console.log(id, f.join(' | '));
    if (process.env.F !== '0') await (await p.$('#var-' + id)).screenshot({ path: `/tmp/v/${id}-${papel}-${w}.png` });
  }
  console.log('ids dup', await p.evaluate(() => { const s = {}; document.querySelectorAll('[id]').forEach(e => s[e.id] = (s[e.id] || 0) + 1); return Object.keys(s).filter(k => s[k] > 1); }), 'largura', await p.evaluate(() => document.documentElement.scrollWidth - innerWidth), 'erros', er);
  await b.close();
})();
