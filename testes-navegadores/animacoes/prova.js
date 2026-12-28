/* roda dentro da página; devolve a lista de falhas */
const done = arguments[arguments.length - 1];
(async () => {
  const f = [], ok = (c, m) => { if (!c) f.push(m); }, w = t => new Promise(r => setTimeout(r, t)), ate = async (c, m) => { const t0 = performance.now(); while (performance.now() - t0 < 5000) { if (c()) return; await w(40); } f.push(m()); }, $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
  addEventListener('error', e => f.push('ERRO ' + e.message)); addEventListener('unhandledrejection', e => f.push('REJ ' + (e.reason?.message || e.reason)));
  PaperUI.tema({ ritmo: .3, calmo: false }); const limpo = p => !$$('.pp-an-camada').some(c => p.contains(c));
  const vis = p => [...p.children].filter(e => e.matches('.pp-an-tela') && !e.hidden).map(e => [...p.children].indexOf(e)).join();
  for (const t of PaperUI.animacoes.trocas) {
    const p = $('#tela-' + t); p.scrollIntoView({ block: 'center' }); await w(60);
    const [an, px] = $$(`[data-pp-palco="#tela-${t}"]`);
    px.click(); await w(30); ok(vis(p) === '0,1', t + ' durante ' + vis(p));
    await ate(() => vis(p) === '1' && limpo(p), () => t + ' ida ' + vis(p) + limpo(p)); ok(!p.getAttribute('style'), t + ' sobra no palco ' + p.getAttribute('style'));
    ok([...p.children].every(e => /^padding: ?16px;?$/.test(e.getAttribute('style').trim())), t + ' sobra ' + [...p.children].map(e => e.getAttribute('style')));
    an.click(); await ate(() => vis(p) === '0', () => t + ' volta ' + vis(p));
    px.click(); await w(60); an.click(); await ate(() => vis(p) === '0' && limpo(p), () => t + ' invertida ' + vis(p));
    px.click(); await w(20); px.click(); px.click(); await ate(() => vis(p).length === 1 && limpo(p), () => t + ' fila ' + vis(p));
  }
  for (const t of PaperUI.animacoes.entradas) {
    const e = $('#peca-' + t), sai = $(`[data-pp-sair="#peca-${t}"]`), entra = $(`[data-pp-entrar="#peca-${t}"]`);
    e.scrollIntoView({ block: 'center' }); await ate(() => getComputedStyle(e).opacity === '1', () => t + ' não apareceu');
    sai.click(); await ate(() => e.hidden && !e.offsetHeight, () => t + ' não saiu');
    entra.click(); await ate(() => !e.hidden && e.offsetHeight && !e.getAnimations({ subtree: true }).length, () => t + ' não voltou ' + e.getAnimations().length);
    sai.click(); await w(60); entra.click(); await ate(() => !e.hidden && !e.ppCena, () => t + ' inversão');
    ok(!/visibility|transform-origin/.test(e.getAttribute('style') || ''), t + ' estilo ' + e.getAttribute('style'));
  }
  ok(!$$('.pp-an-camada').length, 'camadas soltas');
  const L = $('#ac-lista'), nomes = () => [...L.children].filter(e => !e.hidden).map(e => e.textContent).join();
  $('#ac-ordem').click(); await ate(() => nomes().startsWith('Agulha,Algodão'), () => 'ordem ' + nomes());
  $('#ac-filtro').click(); await ate(() => nomes().split(',').length === 3, () => 'filtro ' + nomes());
  $('#ac-filtro').click(); $('#ac-novo').click(); $('#ac-mistura').click(); await ate(() => nomes().split(',').length === 7 && !$$('#ac-lista .pp-an-camada').length, () => 'lista ' + nomes());
  const c = $('#crescer [data-pp-cresce]'), d = $('#jan-cresce'), x = d.querySelector('[data-pp-fecha]');
  c.click(); await ate(() => d.open && c.style.visibility === 'hidden', () => 'janela abre'); x.click(); await ate(() => !d.open && c.style.visibility === '', () => 'janela fecha');
  c.click(); await w(50); x.click(); await ate(() => !d.open && c.style.visibility === '', () => 'janela no meio ' + d.open + c.style.visibility);
  c.click(); await ate(() => d.open, () => 'reabre'); x.click(); await w(250);
  const rb = $('#rot-b'); rb.click(); await ate(() => rb.textContent.trim() === 'Salvando', () => 'rotulo ' + rb.textContent); await ate(() => rb.textContent.trim() === 'Salvar' && !$('#rot-b .pp-an-rotulo'), () => 'rotulo fim ' + rb.textContent);
  const h = $('#alt-c').offsetHeight; $('#alt-b').click(); await ate(() => $('#alt-c').offsetHeight > h + 20, () => 'altura'); $('#alt-b').click(); await ate(() => $('#alt-c').offsetHeight === h, () => 'altura volta');
  $('#voa-b').click(); await ate(() => $('#voa-d').textContent.includes('1') && !$$('body>.pp-an-camada').length, () => 'voo'); $$('[data-pp-gesto]').forEach(b => b.click()); await w(300);
  const r = $('#rola-entra .demo>div'); r.scrollIntoView({ block: 'center' }); await w(200); for (let y = 0; y <= 500; y += 60) { r.scrollTop = y; await w(50); }
  await ate(() => $$('#rola-entra [data-pp-entra]').every(e => 'ppVisto' in e.dataset && !e.getAnimations().length), () => 'entra ao rolar');
  const est = (id, sel, prop, y) => { const a = $('#' + id + ' .demo>div'); a.scrollTop = y; return new Promise(z => setTimeout(() => z(getComputedStyle($('#' + id + ' ' + sel), sel === '.pp-an-leitura' ? '::before' : null)[prop]), 150)); };
  for (const [id, s, p] of [['rola-abre', '.pp-an-abre-r', 'transform'], ['rola-camadas', '.pp-an-camada-r', 'transform'], ['rola-linha', 'path', 'strokeDashoffset'], ['rola-leitura', '.pp-an-leitura', 'transform'], ['rola-topo', '.pp-an-topo h3', 'transform']]) { const a = await est(id, s, p, 0), b = await est(id, s, p, 160); ok(a !== b, id + ' parado ' + a); }
  PaperUI.tema({ calmo: true }); const p = $('#tela-virar'), v0 = vis(p); $('[data-pp-tela=proxima][data-pp-palco="#tela-virar"]').click(); await ate(() => vis(p) !== v0 && vis(p).length === 1, () => 'calmo troca ' + vis(p));
  PaperUI.sair('#peca-soprar'); await ate(() => $('#peca-soprar').hidden, () => 'calmo sai'); PaperUI.entrar('#peca-soprar'); await w(100); PaperUI.tema({ calmo: null, ritmo: 1 });
  done([...f, 'js=' + document.documentElement.classList.contains('pp-an-rola-js')]);
})().catch(e => done(['QUEBROU ' + e.message + ' ' + (e.stack || '').slice(0, 300)]));
