/* Paper UI 0.2.0: elementos próprios do papel. Carregue depois do paper-ui.js.
   API: PaperUI.virar(el, passo), .ficha(el, texto), .dobradura(el, figura), .rasga(el),
   .amassar(el), .desamassar(el), .traco(el, ligado), .levantar(el), .imprimir(el), .vegetal(el, aberto) */
(() => {
if (!window.PaperUI) return;
const P = PaperUI, { $$, calmo, emite, limita, ritmo, acha } = P.util, r = P.registrar, arrasto = P.arrasto;
const el = (t, c, h) => { const e = document.createElement(t); if (c) e.className = c; if (h != null) e.innerHTML = h; return e; };
const clique = (s, fn) => document.addEventListener('click', e => { const b = e.target.closest?.(s); if (b && !b.closest('[data-pp-manual]')) fn(b, e); });
const reinicia = (e, c) => { e.classList.remove(c); e.offsetWidth; e.classList.add(c); };
const sorte = s => () => (s = (s * 16807) % 2147483647) / 2147483647; // sorteio com semente: o rasgo não muda a cada visita
const poe = (e, n, v) => e.style.setProperty(n, v);

/* ---------- Livro, caderno, cascata, janela e carrossel: PaperUI.virar(el, 1 ou -1) ---------- */
const TODOS = '.pp-livro,.pp-espiral,.pp-cascata-a,.pp-janela-corte,.pp-carrossel-livro';
function mostra(c) {
  const f = c.folhas, n = c.pos; f.forEach((x, k) => x.toggleAttribute('data-virada', k < n));
  if (c.matches('.pp-livro')) { f.forEach((x, k) => { x.style.zIndex = k < n ? k + 1 : 2 * f.length - k; [...x.children].forEach((p, l) => p.inert = l ? k !== n - 1 : k !== n); }); c.dataset.ponta = n === 0 ? 'inicio' : n === f.length ? 'fim' : 'meio'; }
  else if (c.matches('.pp-espiral')) f.forEach((x, k) => { x.style.zIndex = f.length - k; x.inert = k !== n; });
  else if (c.matches('.pp-janela-corte')) { poe(c, '--i', n); f.forEach((x, k) => x.inert = k !== n); }
  else if (c.matches('.pp-carrossel-livro')) { poe(c, '--pp-g', -n * 360 / f.length + 'deg'); f.forEach((x, k) => x.toggleAttribute('data-atual', k === ((n % f.length) + f.length) % f.length)); }
  const fim = c.maximo, gira = c.matches('.pp-carrossel-livro');
  $$('[data-pp-vira]', c).forEach(b => b.disabled = !gira && (+b.dataset.ppVira < 0 ? n <= 0 : n >= fim));
  const o = c.querySelector('output'); if (o) { const t = gira ? ((n % f.length) + f.length) % f.length : n; o.textContent = c.matches('.pp-livro') ? (n === 0 ? 'Capa' : n === fim ? 'Contracapa' : `Páginas ${n * 2} e ${n * 2 + 1}`) : `${t + 1} de ${f.length}`; }
}
function virar(alvo, passo = 1) { const c = acha(alvo), n = c.matches('.pp-carrossel-livro') ? c.pos + passo : limita(c.pos + passo, 0, c.maximo); if (n === c.pos) return; c.pos = n; mostra(c); emite(c, 'pp-vira', { posicao: n }); }
r(TODOS, c => {
  c.pos = 0;
  if (c.matches('.pp-livro')) { const m = c.querySelector('.pp-folhas-p'), p = [...m.children]; if (p.length % 2) p.push(el('div')); c.folhas = []; for (let k = 0; k < p.length; k += 2) { const f = el('div', 'pp-folha-l'); f.append(p[k], p[k + 1]); m.append(f); c.folhas.push(f); } c.maximo = c.folhas.length; c.dataset.pronto = ''; }
  else if (c.matches('.pp-janela-corte')) { c.folhas = [...c.querySelector('.pp-moldura>div>div').children]; c.maximo = c.folhas.length - 1; }
  else if (c.matches('.pp-carrossel-livro')) { const g = c.querySelector('.pp-giro-l>div'); c.folhas = [...g.querySelectorAll(':scope>span')]; const n = c.folhas.length; c.folhas.forEach((s, k) => { s.style.transform = `rotateY(${k * 360 / n}deg) translateZ(72px)`; const w = el('i'); w.style.transform = `rotateY(${(k + .5) * 360 / n - 90}deg)`; poe(w, '--c', s.style.getPropertyValue('--c') || '#d8b88f'); g.prepend(w); }); }
  else { c.folhas = [...c.querySelector('.pp-folhas-p').children]; c.maximo = c.folhas.length - 1; if (c.matches('.pp-cascata-a')) c.folhas.forEach((f, k) => poe(f, '--i', k)); }
  mostra(c);
});
clique('[data-pp-vira]', b => { const c = b.closest(TODOS); if (c) virar(c, +b.dataset.ppVira); });
document.addEventListener('keydown', e => { const c = e.target.closest?.(TODOS); if (!c || e.target.matches('input,textarea,select')) return; const d = { ArrowRight: 1, PageDown: 1, ArrowLeft: -1, PageUp: -1 }[e.key]; if (d) { e.preventDefault(); virar(c, d); } });
/* Arrastar a folha do livro: segue o dedo e completa depois de um terço do caminho */
arrasto('.pp-livro>.pp-folhas-p', {
  inicio: (m, p) => { if (p.alvo.closest('button,a,input')) return false; const c = m.parentElement, dir = p.x > (c.dataset.ponta === 'inicio' || c.matches('.pp-uma') ? .2 : .5); p.d.f = dir ? c.folhas[c.pos] : c.folhas[c.pos - 1]; if (!p.d.f) return false; p.d.dir = dir; },
  move: (m, p) => { const w = m.offsetWidth / (m.parentElement.matches('.pp-uma') ? 1 : 2), v = limita(p.d.dir ? -p.dx / (w * 1.6) : p.dx / (w * 1.6), 0, 1); p.d.v = v; p.d.f.classList.add('pp-puxando'); p.d.f.style.zIndex = 90; poe(p.d.f, '--pp-g', (p.d.dir ? -180 * v : -180 + 180 * v) + 'deg'); },
  fim: (m, p) => { const c = m.parentElement, f = p.d.f; f.classList.remove('pp-puxando'); f.offsetWidth; f.style.removeProperty('--pp-g'); if (p.d.v == null || p.d.v < .04) { mostra(c); if (Math.abs(p.dx) < 5) virar(c, p.d.dir ? 1 : -1); } else p.d.v > .33 ? virar(c, p.d.dir ? 1 : -1) : mostra(c); },
});

/* Bloco destacável: clique arranca a folha de cima; o evento pp-arranca traz a folha */
r('.pp-bloco-notas', b => { [...b.children].forEach((f, k, t) => f.inert = k !== t.length - 1); });
clique('[data-pp-arranca]', b => { const c = (b.dataset.ppArranca && acha(b.dataset.ppArranca)) || b.parentElement.querySelector('.pp-bloco-notas'), f = [...c.children].filter(x => !x.classList.contains('pp-destacada')).pop(); if (!f || !emite(c, 'pp-arranca', { folha: f, resta: c.children.length - 1 }, true)) return; f.classList.add('pp-destacada'); f.inert = true; const s = f.previousElementSibling; if (s) s.inert = false; else b.disabled = true; setTimeout(() => f.remove(), 540 * ritmo()); });

/* Ficha ao meio: PaperUI.ficha(el, 'novo texto'); com data-valores, o clique passa ao próximo */
function ficha(alvo, novo) { const f = acha(alvo), velho = f.dataset.agora ?? f.textContent; if (String(novo) === velho) return; f.dataset.agora = novo; $$('i', f).forEach(i => i.remove()); f.textContent = novo; if (calmo()) return; const p = (c, t) => { const i = el('i', c); i.textContent = t; i.setAttribute('aria-hidden', 'true'); f.append(i); return i; }; const a = p('pp-de2', velho), b = p('pp-de', velho), c = p('pp-para', novo); setTimeout(() => [a, b, c].forEach(i => i.remove()), 330 * ritmo()); }
clique('.pp-meia-volta[data-valores]', f => { const v = f.dataset.valores.split('|'), k = (v.indexOf(f.dataset.agora ?? f.textContent.trim()) + 1) % v.length; ficha(f, v[k]); emite(f, 'pp-muda', { valor: v[k] }); });

/* Canto que convida: levanta uma vez, quando aparece na tela */
const visto = new IntersectionObserver(l => l.forEach(({ target: t, isIntersecting: s }) => { if (s) { visto.unobserve(t); t.aoVer?.(); } }), { threshold: .4 });
const aoVer = (e, fn) => { e.aoVer = fn; visto.observe(e); };
r('.pp-espia', e => aoVer(e, () => { e.dataset.convida = ''; }));

/* ---------- Dobras ---------- */
/* Texto que se levanta: PaperUI.levantar(el) */
function levantar(alvo) { const e = acha(alvo), t = e.dataset.texto ??= e.textContent.trim(); if (calmo()) return; e.innerHTML = ''; e.setAttribute('aria-label', t); t.split(/\s+/).forEach((w, k) => { const s = el('span', 'pp-pal'); s.textContent = s.dataset.t = w; s.setAttribute('aria-hidden', 'true'); poe(s, '--i', k); e.append(s, ' '); }); clearTimeout(e.fimT); e.fimT = setTimeout(() => { e.textContent = t; e.removeAttribute('aria-label'); }, (380 + 40 * t.split(/\s+/).length) * ritmo()); }
r('.pp-texto-dobra', e => aoVer(e, () => levantar(e)));

/* Persiana: arraste o cordão ou clique nele */
const recolhe = (p, v) => { poe(p, '--pp-k', v); p.v = v; const b = p.querySelector('button'); b.setAttribute('aria-expanded', v > .5); emite(p, 'pp-alterna', { valor: v }); };
r('.pp-persiana', p => { p.v = 0; p.querySelector('button').setAttribute('aria-expanded', 'false'); });
arrasto('.pp-persiana>button', { inicio: (b, p) => { p.d.v = b.parentElement.v; }, move: (b, p) => { const c = b.parentElement; c.classList.add('pp-puxando'); p.d.a = limita(p.d.v - p.dy / (c.offsetHeight * .82), 0, 1); poe(c, '--pp-k', p.d.a); }, fim: (b, p) => { const c = b.parentElement; c.classList.remove('pp-puxando'); if (Math.abs(p.dy) > 5) { b.arrastou = true; recolhe(c, Math.round(p.d.a * 2) / 2); } } });
clique('.pp-persiana>button', b => { if (b.arrastou) return b.arrastou = false; const c = b.parentElement; recolhe(c, c.v > .5 ? 0 : 1); });

/* Dobradura: quatro faces de quatro pontos que vão de uma figura a outra */
const FIG = {
  quadrado: [[[8, 8], [92, 8], [50, 50], [50, 50]], [[92, 8], [92, 92], [50, 50], [50, 50]], [[92, 92], [8, 92], [50, 50], [50, 50]], [[8, 92], [8, 8], [50, 50], [50, 50]]],
  barco: [[[48, 10], [48, 58], [18, 58], [18, 58]], [[52, 22], [80, 58], [52, 58], [52, 58]], [[50, 62], [94, 62], [76, 90], [50, 90]], [[50, 62], [50, 90], [24, 90], [6, 62]]],
  coracao: [[[50, 30], [31, 12], [9, 28], [12, 52]], [[50, 30], [69, 12], [91, 28], [88, 52]], [[50, 30], [88, 52], [50, 92], [50, 92]], [[50, 30], [50, 92], [12, 52], [12, 52]]],
  casa: [[[50, 10], [50, 48], [6, 48], [6, 48]], [[50, 10], [94, 48], [50, 48], [50, 48]], [[50, 49], [84, 49], [84, 90], [50, 90]], [[50, 49], [50, 90], [16, 90], [16, 49]]],
  estrela: [[[50, 4], [62, 38], [50, 50], [38, 38]], [[96, 50], [62, 62], [50, 50], [62, 38]], [[50, 96], [38, 62], [50, 50], [62, 62]], [[4, 50], [38, 38], [50, 50], [38, 62]]],
  tsuru: [[[44, 56], [18, 10], [56, 38], [62, 58]], [[50, 58], [84, 8], [72, 44], [62, 60]], [[40, 56], [97, 40], [66, 66], [52, 84]], [[52, 84], [40, 56], [4, 34], [26, 62]]],
};
function dobradura(alvo, nome) { const d = acha(alvo), f = FIG[nome] || FIG.quadrado; d.dataset.agora = nome; [...d.children].forEach((i, k) => i.style.clipPath = `polygon(${f[k].map(p => p[0] + '% ' + p[1] + '%').join()})`); }
r('.pp-dobradura', d => { ['88%', '70%', '100%', '80%'].forEach((t, k) => { const i = el('i'); poe(i, '--i', k); poe(i, '--tom', t); d.append(i); }); dobradura(d, d.getAttribute('aria-pressed') === 'true' ? d.dataset.figura : 'quadrado'); });
clique('.pp-dobradura', d => { const v = d.getAttribute('aria-pressed') !== 'true'; d.setAttribute('aria-pressed', v); dobradura(d, v ? d.dataset.figura : 'quadrado'); emite(d, 'pp-alterna', { ativo: v }); });

/* Quantos-queres: cada bico tem data-resposta com opções separadas por | */
clique('.pp-queres button', b => { const q = b.closest('.pp-queres'), o = q.querySelector('output'), l = b.dataset.resposta.split('|'), t = l[Math.floor(Math.random() * l.length)]; q.removeAttribute('data-mexe'); q.offsetWidth; q.dataset.mexe = ''; o.textContent = ''; clearTimeout(q.t); q.t = setTimeout(() => { delete q.dataset.mexe; o.textContent = t; reinicia(o, 'pp-novo'); emite(q, 'pp-muda', { valor: t }); }, calmo() ? 0 : 480 * ritmo()); });

/* ---------- Mecanismos ---------- */
/* Controles com <input type=range>: o valor de 0 a 1 vai para --pp-v; data-paradas encaixa ao soltar */
const COM_V = '.pp-puxador,.pp-dobra-dentro,.pp-tiras-v';
const passaV = i => { const c = i.closest(COM_V); if (!c) return; const v = (i.value - (i.min || 0)) / ((i.max || 100) - (i.min || 0)); poe(c, '--pp-v', v); const t = c.querySelector('.pp-tiras'); if (t) [...t.children].forEach((s, k, l) => s.toggleAttribute('data-v', v > (k + .5) / l.length)); };
r(COM_V, c => { const i = c.querySelector('input[type=range]'); if (i) passaV(i); });
document.addEventListener('input', e => e.target.matches?.('input[type=range]') && passaV(e.target));
document.addEventListener('change', e => { const i = e.target, n = i.closest?.(COM_V) && +i.dataset.paradas; if (n) { const a = +(i.min || 0), b = +(i.max || 100); i.value = a + Math.round((i.value - a) / (b - a) * (n - 1)) * (b - a) / (n - 1); passaV(i); } });
/* Lingueta: um clique sem arrastar puxa até a próxima parada, e da última volta ao começo */
let vLing = null;
document.addEventListener('pointerdown', e => { vLing = e.target.matches?.('.pp-puxador>input') ? e.target.value : null; });
document.addEventListener('click', e => { const i = e.target; if (vLing === null || !i.matches?.('.pp-puxador>input') || i.disabled || i.value !== vLing) return; vLing = null; const a = +(i.min || 0), b = +(i.max || 100), s = (b - a) / ((+i.dataset.paradas || 2) - 1); i.value = i.value >= b ? a : Math.min(b, a + (Math.floor((i.value - a) / s + .01) + 1) * s); for (const t of ['input', 'change']) i.dispatchEvent(new Event(t, { bubbles: true })); });

/* Disco giratório: data-opcoes="A|B|C" */
const giraD = (d, k, quieto) => { const n = d.op.length; d.k = k; poe(d.roda, '--pp-g', -k * 360 / n + 'deg'); const j = ((k % n) + n) % n; d.setAttribute('aria-valuenow', j + 1); d.setAttribute('aria-valuetext', d.op[j]); const b = d.querySelector('.pp-frente-d>b'); if (d.dataset.textos) b.textContent = d.dataset.textos.split('|')[j]; if (!quieto) emite(d, 'pp-muda', { valor: d.op[j], indice: j }); };
r('.pp-volvelle', d => { d.op = d.dataset.opcoes.split('|'); const n = d.op.length; d.roda = el('div', 'pp-roda-d'); d.op.forEach((o, k) => { const s = el('span'); s.textContent = o; poe(s, '--r', k * 360 / n + 'deg'); d.roda.append(s); }); d.prepend(d.roda); d.tabIndex = 0; d.setAttribute('role', 'slider'); d.setAttribute('aria-valuemin', 1); d.setAttribute('aria-valuemax', n); giraD(d, 0); d.addEventListener('keydown', e => { const p = { ArrowRight: 1, ArrowUp: 1, ArrowLeft: -1, ArrowDown: -1 }[e.key]; if (p) { e.preventDefault(); giraD(d, d.k + p); } }); });
const angulo = (c, p) => { const q = c.parentElement.getBoundingClientRect(); return Math.atan2(p.e.clientY - q.top - q.height / 2, p.e.clientX - q.left - q.width / 2) * 180 / Math.PI; };
arrasto('.pp-volvelle>.pp-roda-d', { inicio: (o, p) => { p.d.a = angulo(o, p); p.d.g = -o.parentElement.k * 360 / o.parentElement.op.length; }, move: (o, p) => { const a = angulo(o, p); p.d.g += ((a - p.d.a + 540) % 360) - 180; p.d.a = a; const d = o.parentElement, k = Math.round(-p.d.g * d.op.length / 360); if (k !== d.k) giraD(d, k); poe(o, '--pp-g', p.d.g + 'deg'); }, fim: o => giraD(o.parentElement, o.parentElement.k, 1) });

/* Imagem em tiras: data-n define quantas; sozinha, troca no clique */
r('.pp-tiras', t => { const n = +t.dataset.n || 10; poe(t, '--n', n); for (let k = 0; k < n; k++) { const i = el('i'); poe(i, '--i', k); t.append(i); } });
clique('button.pp-tiras', t => { const v = t.getAttribute('aria-pressed') !== 'true'; t.setAttribute('aria-pressed', v); [...t.children].forEach(i => i.toggleAttribute('data-v', v)); });

/* Cenas em camadas: o ponteiro desloca as camadas em poucos pixels */
r('.pp-tunel', t => { const c = (t.dataset.cores || '#c9572b|#a8492b|#7a3422|#4c2118').split('|'); c.forEach((cor, k) => { const g = sorte(k * 97 + 11), rx = 24 + k * 6, ry = 25 + k * 7, p = Array.from({ length: 40 }, (_, j) => { const a = j / 40 * Math.PI * 2, d = 1 + (g() - .5) * .16; return `${(50 + Math.cos(a) * rx * d).toFixed(1)}% ${(54 + Math.sin(a) * ry * d).toFixed(1)}%`; }), i = el('i', '', '<b></b>'); poe(i, '--i', k + 1); poe(i.firstChild, '--t', cor); poe(i.firstChild, '--furo', `polygon(evenodd,0 0,100% 0,100% 100%,0 100%,0 0,${p.join()},${p[0]},0 0)`); t.append(i); }); });
document.addEventListener('pointermove', e => { const c = e.target.closest?.('.pp-tunel,.pp-recortes,.pp-figurinha.pp-holo'); if (!c || calmo()) return; const q = c.getBoundingClientRect(); poe(c, '--mx', ((e.clientX - q.left) / q.width * 2 - 1).toFixed(2)); poe(c, '--my', ((e.clientY - q.top) / q.height * 2 - 1).toFixed(2)); }, { passive: true });

/* ---------- Fixação ---------- */
/* Figurinha: arraste, ou use as setas; Escape devolve ao lugar */
const moveF = (f, x, y) => { const a = f.closest('.pp-album-f'), q = a.getBoundingClientRect(), o = f.parentElement.getBoundingClientRect(); f.p = [limita(x, q.left - o.left, q.right - o.right), limita(y, q.top - o.top, q.bottom - o.bottom)]; poe(f, '--dx', f.p[0] + 'px'); poe(f, '--dy', f.p[1] + 'px'); };
r('.pp-figurinha', f => { f.p = [0, 0]; f.addEventListener('keydown', e => { const d = { ArrowLeft: [-12, 0], ArrowRight: [12, 0], ArrowUp: [0, -12], ArrowDown: [0, 12] }[e.key]; if (d) { e.preventDefault(); moveF(f, f.p[0] + d[0], f.p[1] + d[1]); } if (e.key === 'Escape') moveF(f, 0, 0); }); });
arrasto('.pp-figurinha', { inicio: (f, p) => { p.d.p = [...f.p]; }, move: (f, p) => moveF(f, p.d.p[0] + p.dx, p.d.p[1] + p.dy), fim: f => emite(f, 'pp-move', { x: f.p[0], y: f.p[1] }) });

/* ---------- Cortes ---------- */
/* Borda rasgada: data-rasga="baixo cima esquerda direita" */
function rasga(alvo) { const e = acha(alvo), l = (e.dataset.rasga || 'baixo').split(' '), faz = extra => { const s = sorte(+e.dataset.semente * 31 + 77 || 77), p = [], n = 46, lado = (nome, fn) => { const tem = l.includes(nome); if (!tem) return p.push(fn(0, 0), fn(100, 0)); let onda = 0; for (let k = 0; k <= n; k++) { onda = onda * .7 + (s() - .5) * 6; p.push(fn(k / n * 100, Math.max(0, (extra ? 6 + s() * 3 : 1 + s() * 1.5) + 4 + onda))); } }; lado('cima', (t, d) => `${t}% ${d.toFixed(1)}px`); lado('direita', (t, d) => `calc(100% - ${d.toFixed(1)}px) ${t}%`); lado('baixo', (t, d) => `${100 - t}% calc(100% - ${d.toFixed(1)}px)`); lado('esquerda', (t, d) => `${d.toFixed(1)}px ${100 - t}%`); return `polygon(${p.join()})`; }; poe(e, '--fora', faz(false)); poe(e, '--dentro', faz(true)); }
r('.pp-rasgada', rasga);

/* Rasgar para confirmar: depois de 60% do caminho completa sozinho; evento pp-rasgou */
const rasgou = c => { c.dataset.rasgado = ''; poe(c, '--pp-v', 1); c.querySelector('.pp-tirinha').disabled = true; emite(c, 'pp-rasgou', { desfaz: () => { delete c.dataset.rasgado; poe(c, '--pp-v', 0); c.querySelector('.pp-tirinha').disabled = false; } }); };
arrasto('.pp-rasgue>.pp-tirinha', { move: (t, p) => { p.d.v = limita(p.dx / (t.offsetWidth * .7), 0, 1); poe(t.parentElement, '--pp-v', p.d.v); }, fim: (t, p) => p.d.v > .6 ? rasgou(t.parentElement) : poe(t.parentElement, '--pp-v', 0) });
document.addEventListener('keydown', e => { if (e.target.matches?.('.pp-rasgue>.pp-tirinha') && !e.repeat) { const c = e.target.parentElement; if (e.key === 'Enter') { e.preventDefault(); c.v = Math.min(1, (c.v || 0) + .34); poe(c, '--pp-v', c.v); if (c.v > .6) { c.v = 0; rasgou(c); } } } });

/* Recibo: PaperUI.imprimir(el) */
function imprimir(alvo) { const c = acha(alvo); poe(c, '--n', c.querySelectorAll('li').length + 2); c.classList.remove('pp-caiu'); delete c.dataset.sai; c.offsetWidth; c.dataset.sai = ''; }
r('.pp-recibo', c => poe(c, '--n', c.querySelectorAll('li').length + 2));

/* Tirinhas: destaca e copia data-copia */
r('.pp-tirinhas', c => $$('button', c).forEach((b, k) => poe(b, '--r', [0, 1.2, -.8, 0, .7, -1.3][k % 6] + 'deg')));
clique('.pp-tirinhas button', async b => { const t = b.dataset.copia || b.textContent.trim(); let copiou = false; try { await navigator.clipboard.writeText(t); copiou = true; } catch {} b.disabled = true; emite(b, 'pp-destaca', { texto: t, copiou }); P.aviso(copiou ? 'Contato copiado' : t, { tipo: 'ok' }); });

/* Amassar: PaperUI.amassar(el) e PaperUI.desamassar(el); o elemento continua na página */
function amassar(alvo) { const e = acha(alvo); if (!emite(e, 'pp-amassa', null, true)) return; e.dataset.amassado = ''; e.inert = true; if (calmo()) e.style.opacity = 0; }
function desamassar(alvo) { const e = acha(alvo); delete e.dataset.amassado; e.style.opacity = ''; e.inert = false; e.dataset.usado = ''; }
clique('[data-pp-amassa]', b => amassar(b.dataset.ppAmassa || b.closest('.pp-amassavel'))); clique('[data-pp-desamassa]', b => desamassar(b.dataset.ppDesamassa));

/* Cartão perfurado */
clique('.pp-fidelidade button', b => { const v = b.getAttribute('aria-pressed') !== 'true'; b.setAttribute('aria-pressed', v); const c = b.closest('.pp-fidelidade'), l = $$('div button', c), n = l.filter(x => x.getAttribute('aria-pressed') === 'true').length; if (v && n === l.length) P.confete(c); emite(c, 'pp-muda', { valor: n, total: l.length }); });

/* Raspadinha: some depois de metade raspada; o botão data-pp-revela serve para teclado */
r('.pp-raspadinha', c => {
  const t = el('canvas'), g = t.getContext('2d'), w = t.width = c.clientWidth || 300, h = t.height = c.clientHeight || 130, s = sorte(5); t.setAttribute('aria-hidden', 'true'); c.append(t);
  const d = g.createLinearGradient(0, 0, w, h); d.addColorStop(0, '#c9c3ba'); d.addColorStop(.5, '#aaa39a'); d.addColorStop(1, '#bdb6ac'); g.fillStyle = d; g.fillRect(0, 0, w, h); for (let k = 0; k < 900; k++) { g.fillStyle = `rgb(${s() > .5 ? '255 255 255' : '0 0 0'}/.07)`; g.fillRect(s() * w, s() * h, 2, 2); } g.fillStyle = '#33302b'; g.font = '700 17px "Atkinson Hyperlegible",Verdana,sans-serif'; g.textAlign = 'center'; g.fillText(c.dataset.texto || 'Raspe aqui', w / 2, h / 2 + 6);
  g.globalCompositeOperation = 'destination-out'; g.lineWidth = 34; g.lineCap = 'round'; let a = null; const pt = e => { const q = t.getBoundingClientRect(); return [(e.clientX - q.left) * w / q.width, (e.clientY - q.top) * h / q.height]; };
  t.addEventListener('pointerdown', e => { t.setPointerCapture(e.pointerId); a = pt(e); }); t.addEventListener('pointermove', e => { if (!a) return; const b = pt(e); g.beginPath(); g.moveTo(...a); g.lineTo(...b); g.stroke(); a = b; });
  t.addEventListener('pointerup', () => { a = null; const p = g.getImageData(0, 0, w, h).data; let v = 0, n = 0; for (let k = 3; k < p.length; k += 64) { n++; if (p[k] < 40) v++; } if (v / n > .5) abreR(c); }); t.addEventListener('pointercancel', () => a = null);
});
const abreR = c => { if ('aberta' in c.dataset) return; c.dataset.aberta = ''; emite(c, 'pp-revela'); }; clique('[data-pp-revela]', b => abreR(acha(b.dataset.ppRevela)));

/* ---------- Marcas ---------- */
/* Marca-texto: com data-anima, a faixa corre quando aparece na tela */
r('.pp-marcado[data-anima]', m => { m.style.backgroundSize = '0 100%'; m.style.color = 'inherit'; aoVer(m, () => { m.style.backgroundSize = m.style.color = ''; reinicia(m, 'pp-corre'); }); });
/* Traço à mão: data-traco = sublinha, circulo, risca, seta ou chave */
const TR = { sublinha: ['100 10', 'M1 6Q30 2 52 5T99 4'], risca: ['100 10', 'M1 6Q28 3 50 5.500T99 4'], circulo: ['100 40', 'M60 3C20-1 2 9 2 21S24 39 52 38 99 30 98 18 74 1 38 4'], seta: ['50 36', 'M2 6Q20 34 44 22M33 15l12 6-7 12'], chave: ['16 100', 'M14 2Q6 3 7 18T8 40 1 50Q8 52 7 66T14 98'] };
function traco(alvo, v) { const e = acha(alvo); e.toggleAttribute('data-ligado', v ?? !e.hasAttribute('data-ligado')); }
r('.pp-traco', e => { const [b, d] = TR[e.dataset.traco] || TR.sublinha, a = d.split(/(?=M)/); e.insertAdjacentHTML('beforeend', `<svg viewBox="0 0 ${b}" preserveAspectRatio="none" aria-hidden="true">${a.map(x => `<path d="${x}"/>`).join('')}</svg>`); if (e.dataset.quando !== 'manual' && !e.querySelector('input')) aoVer(e, () => traco(e, true)); });

/* Papel vegetal: botão com data-pp-vegetal="#id" */
function vegetal(alvo, v) { const e = acha(alvo), a = v ?? !e.hasAttribute('data-aberto'); e.toggleAttribute('data-aberto', a); $$(`[data-pp-vegetal="#${e.id}"]`).forEach(b => b.setAttribute('aria-pressed', a)); }
clique('[data-pp-vegetal]', b => vegetal(b.dataset.ppVegetal));

Object.assign(P, { virar, ficha, dobradura, rasga, amassar, desamassar, traco, levantar, imprimir, vegetal });
})();
