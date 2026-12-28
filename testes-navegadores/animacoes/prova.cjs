const { chromium } = require('/opt/node22/lib/node_modules/playwright'), fs = require('fs');
(async () => {
  const b = await chromium.launch(), p = await b.newPage({ viewport: { width: 1200, height: 950 } });
  await p.route(/googleapis|gstatic/, r => r.abort());
  await p.goto('http://127.0.0.1:8790/index.html'); await p.waitForTimeout(500);
  console.log('chromium', await p.evaluate(s => new Promise(r => new Function(s)(r)), fs.readFileSync('/tmp/an/prova.js', 'utf8')));
  await b.close();
})();
