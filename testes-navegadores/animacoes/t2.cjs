// uso: node t2.cjs tipo,tipo : toca de verdade em câmera lenta e fotografa 6 instantes, ida e volta
const { chromium } = require('/opt/node22/lib/node_modules/playwright');
(async () => {
  const b = await chromium.launch(), p = await b.newPage({ viewport: { width: 1000, height: 800 } }); await p.route(/googleapis|gstatic/, r => r.abort());
  await p.goto('http://127.0.0.1:8790/index.html'); const T = process.argv[2].split(',');
  await p.evaluate(T => { const g = document.createElement('div'); g.id = 'lab'; g.style.cssText = `position:absolute;z-index:99;inset:0 auto auto 0;width:${T.length * 256 + 10}px;background:var(--pp-cama);display:grid;grid-template-columns:repeat(${T.length},240px);gap:16px;padding:10px`; document.body.append(g); for (const t of T) { const m = document.querySelector('#tela-' + t).cloneNode(true); m.removeAttribute('id'); g.append(m); } PaperUI.tema({ ritmo: 10 }); scrollTo(0, 0); }, T);
  let n = 0; for (const d of [1, -1]) { await p.evaluate(d => document.querySelectorAll('#lab>*').forEach(m => PaperUI.trocar(m, d)), d); const t0 = Date.now(); for (const f of [700, 1800, 3000, 4200, 5400]) { await p.waitForTimeout(Math.max(0, f - (Date.now() - t0))); await p.locator('#lab').screenshot({ path: `/tmp/an/q${n++}.png` }); } await p.waitForTimeout(3500); }
  await b.close();
})();
