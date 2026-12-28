const { chromium } = require('/opt/node22/lib/node_modules/playwright');
(async () => {
  const b = await chromium.launch(), p = await b.newPage({ viewport: { width: 640, height: 480 } }), er = []; p.on('pageerror', e => er.push(e.message)); await p.route(/googleapis|gstatic/, r => r.abort());
  // câmera lenta só no teste
  await p.addInitScript(() => document.documentElement?.style.setProperty('--pp-ritmo', 5)); let n = 0;
  await p.route(/passagem-.*html/, async r => { const s = await r.fetch(); r.fulfill({ response: s, body: (await s.text()).replace('<head>', '<head><style>:root{--pp-ritmo:5!important}</style>') }); });
  await p.goto('http://127.0.0.1:8790/passagem-a.html');
  for (const t of ['folha', 'virar', 'baralho', 'recorte', 'tinta']) for (const v of ['ida', 'volta']) {
    await p.locator(`[value=${t}]`).check({ force: true }); await p.click('main .pp-cor', { noWaitAfter: true }); await p.waitForTimeout(t === 'tinta' ? 500 : 950); await p.screenshot({ path: `/tmp/an/p${n++}.png` }); await p.waitForTimeout(2600); console.log(t, v, p.url().slice(-7));
  }
  await p.goBack(); console.log(er); await b.close();
})();
