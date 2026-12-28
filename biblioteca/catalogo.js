/* Página de demonstração: monta os exemplos, a busca, os filtros e o painel de tema. */
{
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)], raiz = document.documentElement;
const escapa = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;');
const limpa = s => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();

/* ---- Exemplos ---- */
const arquivos = e => ['', ...(e.m ? ['-' + e.m] : [])].flatMap(m => [`paper-ui${m}.css`, ...(e.js ? [`paper-ui${m}.js`] : [])]);
const vars = e => VARIACOES[e.id] || [], rotuloVar = e => `${vars(e).length} ${vars(e).length > 1 ? 'variações' : 'variação'}`;
const usos = e => [...(e.u || []), ...(e.js ? [] : ['css']), ...(vars(e).length ? ['var'] : [])];
// layouts são páginas inteiras: aqui só a miniatura, com link para o visualizador
const folheto = e => `
  <article class="ex" id="${e.id}"><h3>${e.n}</h3><p>${escapa(e.d)}</p><a class="mini" href="layouts.html#${e.id}"><img src="miniaturas/${e.id}.jpg" width="640" height="440" loading="lazy" alt=""><span>Abrir ${e.n}</span></a></article>`;
$('#lista').innerHTML = Object.entries(CATEGORIAS).map(([c, nome]) => `<section aria-labelledby="cat-${c}"><h2 id="cat-${c}">${nome}</h2><div class="grade">${ELEMENTOS.filter(e => e.c === c).map(e => c === 'layouts' ? folheto(e) : `
  <article class="ex${e.l ? ' largo' : ''}" id="${e.id}"><div class="cab"><h3>${e.n}</h3>${e.js ? '' : '<span class="pp-selo">Só CSS</span>'}</div><p>${escapa(e.d)}</p><div class="demo">${e.h}</div>
  <div class="pe"><span class="tempo" data-t="${e.t || ''}"></span><span class="acoes">${vars(e).length ? `<button class="pp-botao pp-texto pp-pequeno abre-var" aria-expanded="false" aria-controls="var-${e.id}">${rotuloVar(e)}</button>` : ''}<button class="pp-botao pp-texto pp-pequeno ver" aria-expanded="false" aria-controls="cod-${e.id}">Ver código</button></span></div>
  <div class="codigo" id="cod-${e.id}" hidden><p>Usa ${arquivos(e).map(a => `<b>${a}</b>`).join(e.js && e.m ? ', ' : ' e ')}</p><pre tabindex="0"><code>${escapa(e.h.trim())}</code></pre><button class="pp-botao pp-pequeno copiar">Copiar</button></div>${vars(e).length ? `<div class="vars" id="var-${e.id}" hidden></div>` : ''}</article>`).join('')}</div></section>`).join('');
$$('#lista script').forEach(s => { const n = document.createElement('script'); n.textContent = `{${s.textContent}}`; s.replaceWith(n); });
$('#lista').addEventListener('click', e => { if (e.target.closest('a[href^="#"]')) e.preventDefault(); }); // links de mentira dos exemplos
document.addEventListener('click', async e => {
  const v = e.target.closest('.ver'), c = e.target.closest('.copiar');
  if (v) { const x = document.getElementById(v.getAttribute('aria-controls')); x.hidden = !x.hidden; v.setAttribute('aria-expanded', !x.hidden); v.textContent = x.hidden ? 'Ver código' : 'Ocultar código'; }
  if (c) { const code = $('code', c.parentElement); try { await navigator.clipboard.writeText(code.textContent); PaperUI.aviso('Código copiado', { tipo: 'ok', tempo: 2500 }); } catch { getSelection().selectAllChildren(code); PaperUI.aviso('Não consegui copiar. O código ficou selecionado, use Ctrl+C.', { tipo: 'atencao' }); } }
});

/* ---- Variações: só são montadas quando a pessoa abre ---- */
const arqVar = (e, js) => [...new Set([...['', ...(e.m ? ['-' + e.m] : [])].map(m => `paper-ui${m}.css`), ...(js || e.js ? ['paper-ui.js'] : []), ...(e.js && e.m ? [`paper-ui-${e.m}.js`] : []), `paper-ui-variacoes${e.m ? '-' + e.m : ''}.css`, ...(js === 1 ? [`paper-ui-variacoes${e.m ? '-' + e.m : ''}.js`] : [])])];
function variacoes(e, abrir) {
  const x = document.getElementById('var-' + e.id), art = x.parentElement, b = $('.abre-var', art);
  if (abrir && !x.childElementCount) x.innerHTML = vars(e).map(([n, , h, js], i) => `<section class="var"><h4>${n}</h4><div class="demo">${h}</div><div class="pe"><button class="pp-botao pp-texto pp-pequeno ver" aria-expanded="false" aria-controls="vcod-${e.id}-${i}">Ver código</button></div><div class="codigo" id="vcod-${e.id}-${i}" hidden><p>Usa ${arqVar(e, js).map(a => `<b>${a}</b>`).join(', ')}</p><pre tabindex="0"><code>${escapa(h)}</code></pre><button class="pp-botao pp-pequeno copiar">Copiar</button></div></section>`).join('');
  x.hidden = !abrir; b.setAttribute('aria-expanded', abrir); b.textContent = abrir ? 'Fechar variações' : rotuloVar(e); art.classList.toggle('aberto', abrir);
}
$('#lista').addEventListener('click', ev => { const b = ev.target.closest('.abre-var'); if (!b) return; const e = ELEMENTOS.find(e => 'var-' + e.id === b.getAttribute('aria-controls')), y = b.getBoundingClientRect().top; variacoes(e, b.getAttribute('aria-expanded') !== 'true'); scrollBy({ top: b.getBoundingClientRect().top - y, behavior: 'instant' }); });

/* ---- Busca e filtros ---- */
const opcoes = (id, mapa, conta) => $(id).innerHTML = Object.entries(mapa).map(([k, t]) => `<label class="pp-opcao"><input class="pp-caixa" type="checkbox" id="f-${k}" value="${k}"><span>${t}</span><span>${conta(k)}</span></label>`).join('');
$('#lista-cat').innerHTML = [['', 'Todas'], ...Object.entries(CATEGORIAS)].map(([k, t]) => `<label class="cat"><input class="pp-oculto" type="radio" name="cat" id="f-${k || 'todas'}" value="${k}"${k ? '' : ' checked'}><span>${t}</span><span>${ELEMENTOS.filter(e => !k || e.c === k).length}</span></label>`).join('');
opcoes('#lista-uso', USOS, k => ELEMENTOS.filter(e => usos(e).includes(k)).length);
const indice = ELEMENTOS.map(e => ({ e, el: document.getElementById(e.id), texto: limpa([e.n, CATEGORIAS[e.c], e.b].join(' ')), vs: vars(e).map(v => limpa(v[0])) }));
const marcadas = id => $$(id + ' :checked').map(i => i.value), busca = $('#busca');
const nLayouts = ELEMENTOS.filter(e => e.c === 'layouts').length;
function filtra() {
  const ps = limpa(busca.value).split(/\s+/).filter(Boolean), cs = marcadas('#lista-cat').filter(Boolean), us = marcadas('#lista-uso'); let n = 0;
  const porVar = [];
  for (const { e, el, texto, vs } of indice) { const peloNome = ps.every(p => texto.includes(p)), achou = !peloNome && ps.join('').length > 2 ? vs.map(v => ps.every(p => (texto + ' ' + v).includes(p))) : [], ok = (peloNome || achou.includes(true)) && (!cs.length || cs.includes(e.c)) && us.every(u => usos(e).includes(u)); el.hidden = !ok; n += ok; if (ok && achou.includes(true)) porVar.push([e, achou]); }
  $$('.var.achou').forEach(v => v.classList.remove('achou')); // quando só o nome da variação bate, ela já aparece aberta
  if (porVar.length < 9) for (const [e, a] of porVar) { variacoes(e, true); a.forEach((v, i) => v && document.getElementById('var-' + e.id).children[i].classList.add('achou')); }
  $$('#lista>section').forEach(s => s.hidden = !$('.ex:not([hidden])', s));
  const ativo = ps.length || cs.length || us.length;
  $('#conta').textContent = ativo ? `${n} de ${ELEMENTOS.length} resultados` : `${ELEMENTOS.length - nLayouts} elementos, ${ELEMENTOS.reduce((n, e) => n + vars(e).length, 0)} variações e ${nLayouts} layouts`;
  const nu = us.length; $('#abre-uso').textContent = nu ? `Filtros (${nu})` : 'Filtros';
  $('#limpar').hidden = !ativo; $('#nada').hidden = n > 0;
}
const zera = () => { busca.value = ''; $$('#filtros .pp-caixa').forEach(i => i.checked = false); $('#f-todas').checked = true; filtra(); };
// ao trocar de categoria ou filtro no meio da página, volta ao começo da lista
const aoInicio = () => { const c = $('.corpo'), y = c.getBoundingClientRect().top + parseFloat(getComputedStyle(c).paddingTop) - (innerWidth > 1180 ? 20 : 0); if (y < 0) scrollBy({ top: y, behavior: 'instant' }); };
busca.addEventListener('input', () => { filtra(); aoInicio(); });
$('#filtros').addEventListener('change', e => { if (e.target === busca) return; filtra(); aoInicio(); const l = $('#lista-cat'), i = e.target.closest('.cat'); if (i) l.scrollTo({ left: i.offsetLeft - l.offsetLeft - 40, behavior: 'smooth' }); });
$('#limpar').onclick = $('#limpar2').onclick = () => { zera(); aoInicio(); busca.focus({ preventScroll: true }); }; filtra();
$('#abre-uso').onclick = e => e.currentTarget.setAttribute('aria-expanded', $('#filtros').classList.toggle('com-usos'));
document.addEventListener('keydown', e => { if (e.key === '/' && !e.target.closest('input,textarea,select')) { e.preventDefault(); busca.focus(); } });
const vaiAoHash = () => { const el = location.hash && document.getElementById(location.hash.slice(1)); if (el) { if (el.hidden) zera(); el.scrollIntoView(); } };
addEventListener('hashchange', vaiAoHash);

/* ---- Painel de tema (lembrado neste navegador) ---- */
let guardado = {}; try { guardado = JSON.parse(localStorage.getItem('paper-ui-biblioteca')) || {}; } catch {}
const tempos = k => $$('.tempo').forEach(t => t.textContent = t.dataset.t && t.dataset.t.split('|').map(p => p.replace(/\d+$/, n => Math.round(n * k) + '\u00a0ms')).join(', '));
const muda = o => { PaperUI.tema(o); if (o.ritmo) tempos(o.ritmo); Object.assign(guardado, o); try { localStorage.setItem('paper-ui-biblioteca', JSON.stringify(guardado)); } catch {} };
const marca = (nome, v) => { const i = $$(`[name=${nome}]`).find(i => i.value === String(v)); if (i) i.checked = true; };
if (guardado.papel) marca('papel', guardado.papel); if (guardado.ritmo) marca('ritmo', guardado.ritmo); if (guardado.grao != null) $('#grao').value = guardado.grao;
$('#calmo').checked = guardado.calmo ?? matchMedia('(prefers-reduced-motion:reduce)').matches;
PaperUI.tema(guardado); tempos(guardado.ritmo || 1); PaperUI.atualizar($('#ajustes'));
$('#s-papel').addEventListener('change', e => muda({ papel: e.target.value })); $('#s-ritmo').addEventListener('change', e => muda({ ritmo: +e.target.value }));
$('#calmo').addEventListener('change', e => muda({ calmo: e.target.checked }));
let quadro; $('#grao').addEventListener('input', e => { const v = +e.target.value; cancelAnimationFrame(quadro); quadro = requestAnimationFrame(() => muda({ grao: v })); });
const abre = $('#abre-ajustes'), vaga = $('#vaga'), painel = v => { raiz.classList.toggle('painel', v); abre.setAttribute('aria-expanded', v); };
const celular = matchMedia('(max-width:640px)');
const vagaMudou = (visivel, topo) => { const l = celular.matches || (!visivel && topo < 0); if (l && !celular.matches && !raiz.classList.contains('longe')) vaga.style.height = vaga.offsetHeight + 'px'; if (!l) { vaga.style.height = ''; painel(false); raiz.classList.remove('usou'); } raiz.classList.toggle('longe', l); };
const obsVaga = new IntersectionObserver(([e]) => vagaMudou(e.isIntersecting, e.boundingClientRect.top)); obsVaga.observe(vaga);
celular.addEventListener('change', () => { raiz.classList.remove('longe'); vaga.style.height = ''; const r = vaga.getBoundingClientRect(); vagaMudou(r.bottom > 0, r.top); });
abre.onclick = () => { raiz.classList.add('usou'); painel(!raiz.classList.contains('painel')); };
document.addEventListener('keydown', e => { if (e.key === 'Escape' && raiz.classList.contains('painel')) { painel(false); abre.focus(); } });

/* ---- Papel recortado do topo ---- */
$('#recorte').innerHTML = '<rect y="-100" width="1900" height="900" fill="#f7cf58"/>' + ['#a9c6f0', '#6f9be0', '#4673c4', '#2a4fa3'].map((c, i) => { const R = 100 + i * 66, p = Array.from({ length: 91 }, (_, k) => { const a = k / 90 * Math.PI * 2, e = R * (1 + .13 * Math.sin(3 * a + i * .7) + .07 * Math.sin(5 * a - i * 1.1)); return `${(930 + e * 1.18 * Math.cos(a)).toFixed(1)} ${(235 + e * Math.sin(a)).toFixed(1)}`; }); return `<path fill="${c}" fill-rule="evenodd" style="filter:drop-shadow(4px 8px 7px rgb(8 20 60/.42))" d="M-9000-900H2300V1500H-9000zM${p.join('L')}z"/>`; }).join('');
const quadros = () => { const w = innerWidth, [v, a] = w > 1180 ? ['0 0 1200 600', 'xMaxYMid meet'] : w > 640 ? ['-800 -30 2000 1100', 'xMaxYMin meet'] : ['-470 195 1560 1300', 'xMaxYMin meet'], r = $('#recorte'); r.setAttribute('viewBox', v); r.setAttribute('preserveAspectRatio', a); }; quadros(); addEventListener('resize', quadros);
{ let s = 13, y = 14; const r = () => (s = s * 16807 % 2147483647) / 2147483647, a = [], b = []; for (let i = 0; i <= 140; i++) { y = Math.max(5, Math.min(23, y + (r() - .5) * 6)); const x = (i / 1.4).toFixed(2); a.push(`${x}% ${y.toFixed(1)}px`); b.push(`${x}% ${(y + 2 + r() * 3.5).toFixed(1)}px`); } const bordas = [b, a].map(p => `<i style="clip-path:polygon(0 0,100% 0,${p.reverse().join()})"></i>`).join(''); $$('.rasgo').forEach(r => r.innerHTML = bordas); }

/* ---- Textos de "Como usar" ---- */
$('#c-inst').textContent = `<!-- opcional: as fontes do tema -->
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Atkinson+Hyperlegible:wght@400;700&family=Gabarito:wght@600;800&family=Kalam&display=swap">
<link rel="stylesheet" href="paper-ui.css">
<script src="paper-ui.js" defer></script>

<!-- só as categorias que você usar, sempre depois do núcleo -->
<link rel="stylesheet" href="paper-ui-dados.css">
<script src="paper-ui-dados.js" defer></script>

<body class="pp-pagina">
  <button class="pp-botao pp-cor">Publicar</button>
</body>`;
$('#c-tema').textContent = `<html data-pp-papel="algodao">      <!-- algodao, azul, kraft, noite ou auto -->
<aside data-pp-papel="kraft">...</aside>  <!-- só este trecho -->

<style>
  /* depois do paper-ui.css */
  :root {
    --pp-cor: #7a2e5d;     /* cor de destaque */
    --pp-ritmo: 1.4;       /* animações mais calmas */
    --pp-raio: 8px;        /* cantos mais retos */
    --pp-fonte: Inter, sans-serif;
  }
</style>`;
$('#c-app').textContent = `import './paper-ui.css';
import './paper-ui.js';   // cria window.PaperUI

PaperUI.tema({ papel: 'noite', ritmo: 1, grao: 50 });
PaperUI.aviso('Salvo', { tipo: 'ok' });
PaperUI.abrir('#minha-janela');`;
if (location.hash) requestAnimationFrame(vaiAoHash);
}
