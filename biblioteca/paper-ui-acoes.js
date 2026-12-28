/* Paper UI 0.2.0: ações e seleção (extras). Carregue depois do paper-ui.js. */
(() => {
if (!window.PaperUI) return;
const P = PaperUI, { $$, ritmo, calmo, emite, avisaValor, poeValor, limita } = P.util, r = P.registrar;
const clique = (s, fn) => document.addEventListener('click', e => { const b = e.target.closest?.(s); if (b && !b.closest('[data-pp-manual]')) fn(b, e); });

clique('.pp-curtir', b => { const v = b.getAttribute('aria-pressed') !== 'true', n = b.querySelector('[data-conta]'); b.setAttribute('aria-pressed', v); if (n) n.textContent = +n.textContent + (v ? 1 : -1); if (v) { b.classList.remove('pp-estala'); b.offsetWidth; b.classList.add('pp-estala'); P.confete(b, 14); } emite(b, 'pp-alterna', { ativo: v }); });
/* data-pp-copia="texto" ou data-pp-copia="#seletor" */
clique('[data-pp-copia]', async b => { const a = b.dataset.ppCopia, el = a.startsWith('#') && document.querySelector(a), t = el ? el.value ?? el.textContent : a, rot = b.querySelector('[data-rotulo]'); try { await navigator.clipboard.writeText(t); } catch { return P.aviso('Não consegui copiar', { tipo: 'atencao' }); } b.dataset.copiado = ''; const ant = rot?.textContent; if (rot) rot.textContent = 'Copiado'; setTimeout(() => { delete b.dataset.copiado; if (rot) rot.textContent = ant; }, 2000); });
clique('.pp-aviao', b => { if ('voa' in b.dataset) return; b.dataset.voa = ''; emite(b, 'pp-envia'); setTimeout(() => delete b.dataset.voa, 2600 * ritmo()); });

/* Segurar para confirmar: também aceita Enter ou espaço pressionados */
const seg = new WeakMap(), comeca = b => { if (seg.has(b)) return; b.dataset.segura = ''; seg.set(b, setTimeout(() => { larga(b); emite(b, 'pp-confirma'); }, +getComputedStyle(b).getPropertyValue('--tempo') || 1500)); }, larga = b => { clearTimeout(seg.get(b)); seg.delete(b); delete b.dataset.segura; };
document.addEventListener('pointerdown', e => { const b = e.target.closest?.('.pp-segurar'); if (b && !e.button) comeca(b); });
for (const t of ['pointerup', 'pointercancel']) document.addEventListener(t, () => $$('.pp-segurar[data-segura]').forEach(larga));
document.addEventListener('pointerout', e => { const b = e.target.closest?.('.pp-segurar'); if (b && !b.contains(e.relatedTarget)) larga(b); });
document.addEventListener('keydown', e => { if ((e.key === 'Enter' || e.key === ' ') && e.target.matches?.('.pp-segurar')) { e.preventDefault(); comeca(e.target); } });
document.addEventListener('keyup', e => { if (e.target.matches?.('.pp-segurar')) larga(e.target); });

/* Deslizar para confirmar: é um range que só vale perto do fim */
document.addEventListener('input', e => { const c = e.target.closest?.('.pp-deslizar'); if (c) { c.classList.add('pp-arrasta'); c.style.setProperty('--pp-v', e.target.value / 100); } });
document.addEventListener('change', e => { const c = e.target.closest?.('.pp-deslizar'); if (!c) return; c.classList.remove('pp-arrasta'); const v = +e.target.value >= 88; e.target.value = v ? 100 : 0; c.style.setProperty('--pp-v', v ? 1 : 0); if (v) { c.dataset.feito = ''; e.target.disabled = true; c.querySelector('span').textContent = c.dataset.feitoTexto || 'Confirmado'; emite(c, 'pp-confirma'); } });
r('.pp-deslizar', c => { const i = c.querySelector('input'); i.min = 0; i.max = 100; i.value = 0; });

r('.pp-temporizador', b => { let n = parseFloat(b.style.getPropertyValue('--tempo')) || 5; const c = b.querySelector('[data-conta]'); const t = setInterval(() => { if (!b.isConnected) return clearInterval(t); if (b.matches(':hover,:focus-visible')) return; n--; if (c) c.textContent = Math.max(0, n); if (n <= 0) { clearInterval(t); emite(b, 'pp-fim'); } }, 1000); });
clique('.pp-adicionar>.pp-botao', b => { const a = b.parentElement, i = a.querySelector('input'); a.dataset.aberto = ''; poeValor(i, 1); avisaValor(i); a.querySelector('[data-pp-passo="1"]').focus(); });
document.addEventListener('input', e => { const a = e.target.closest?.('.pp-adicionar'); if (a && +e.target.value <= 0) { delete a.dataset.aberto; a.querySelector('.pp-botao').focus({ preventScroll: true }); } });
r('.pp-onda', o => { if (!o.children.length) o.innerHTML = Array.from({ length: 18 }, (_, i) => `<i style="--i:${i * 7 % 11}"></i>`).join(''); });
/* data-pp-rola: recolhe o botão ao rolar para baixo e abre ao subir */
let yAnt = 0; addEventListener('scroll', () => { const y = scrollY; $$('.pp-estendido[data-pp-rola]').forEach(b => b.toggleAttribute('data-recolhido', y > yAnt && y > 80)); yAnt = y; }, { passive: true });
document.addEventListener('pointerdown', e => { const b = e.target.closest?.('.pp-tinta-onda'); if (!b || calmo()) return; const q = b.getBoundingClientRect(), i = document.createElement('i'); i.style.left = e.clientX - q.left + 'px'; i.style.top = e.clientY - q.top + 'px'; b.append(i); setTimeout(() => i.remove(), 600 * ritmo()); });
document.addEventListener('pointermove', e => { if (e.pointerType === 'touch' || calmo()) return;
  for (const b of document.getElementsByClassName('pp-ima')) { const q = b.getBoundingClientRect(), x = e.clientX - q.left - q.width / 2, y = e.clientY - q.top - q.height / 2, perto = Math.abs(x) < q.width / 2 + 34 && Math.abs(y) < q.height / 2 + 34; b.classList.toggle('pp-perto', perto); b.style.translate = perto ? `${x * .22}px ${y * .3}px` : ''; }
  const t = e.target.closest?.('.pp-inclina'); if (t) { const q = t.getBoundingClientRect(); t.style.setProperty('--ry', ((e.clientX - q.left) / q.width - .5) * 22 + 'deg'); t.style.setProperty('--rx', (.5 - (e.clientY - q.top) / q.height) * 18 + 'deg'); } }, { passive: true });
document.addEventListener('pointerout', e => { const t = e.target.closest?.('.pp-inclina'); if (t && !t.contains(e.relatedTarget)) { t.style.removeProperty('--rx'); t.style.removeProperty('--ry'); } });

/* Leque, reações e radial fecham ao escolher, clicar fora ou Esc */
const flut = '.pp-leque>button,.pp-reacoes>button,.pp-radial>button';
document.addEventListener('click', e => { $$(flut).forEach(b => { const p = b.parentElement, v = b.contains(e.target) && b.getAttribute('aria-expanded') !== 'true'; if (b.getAttribute('aria-expanded') !== String(v)) b.setAttribute('aria-expanded', v); }); const o = e.target.closest?.('.pp-reacoes>div button'); if (o) { const b = o.closest('.pp-reacoes').querySelector('button'); b.querySelector('.pp-rosto').className = o.querySelector('.pp-rosto').className; const n = b.querySelector('[data-rotulo]'); if (n) n.textContent = o.getAttribute('aria-label'); b.focus(); emite(b, 'pp-escolhe', { valor: o.getAttribute('aria-label') }); } });
document.addEventListener('keydown', e => { if (e.key === 'Escape') $$(flut).forEach(b => { if (b.getAttribute('aria-expanded') === 'true') { b.setAttribute('aria-expanded', 'false'); b.focus(); } }); });
r('.pp-radial', m => { const l = [...m.querySelector('div').children]; l.forEach((b, i) => { b.style.setProperty('--g', 360 / l.length * i + 'deg'); b.style.setProperty('--i', i); }); });

/* Menu de contexto: data-pp-contexto="#menu" na área */
const fechaCtx = () => $$('.pp-contexto[data-aberto]').forEach(m => delete m.dataset.aberto);
const abreCtx = (area, x, y) => { const m = document.querySelector(area.dataset.ppContexto); if (!m) return; fechaCtx(); document.body.append(m); m.style.left = Math.min(x, innerWidth - m.offsetWidth - 10) + 'px'; m.style.top = Math.min(y, innerHeight - m.offsetHeight - 10) + 'px'; m.dataset.aberto = ''; m.dataset.origem = ''; m.volta = area; m.querySelector('button,a')?.focus(); };
document.addEventListener('contextmenu', e => { const a = e.target.closest?.('[data-pp-contexto]'); if (a) { e.preventDefault(); const q = a.getBoundingClientRect(); abreCtx(a, e.clientX || q.left + 20, e.clientY || q.top + 20); } });
clique('[data-pp-contexto-abre]', (b, e) => { e.stopPropagation(); const q = b.getBoundingClientRect(); setTimeout(() => abreCtx(b.closest('[data-pp-contexto]'), q.left, q.bottom + 6)); });
document.addEventListener('click', fechaCtx); addEventListener('scroll', fechaCtx, { passive: true });
document.addEventListener('keydown', e => { const m = e.target.closest?.('.pp-contexto'); if (!m) return; if (e.key === 'Escape') { fechaCtx(); m.volta?.focus?.(); } const l = $$('button,a', m), i = l.indexOf(e.target), n = { ArrowDown: 1, ArrowUp: -1 }[e.key]; if (n) { e.preventDefault(); l[(i + n + l.length) % l.length].focus(); } });

/* Seleção em massa: a barra observa as caixas de data-pp-massa="#lista" */
const massa = b => { const n = $$(b.dataset.ppMassa + ' input[type=checkbox]:checked').length; b.toggleAttribute('data-aberto', n > 0); const c = b.querySelector('[data-conta]'); if (c && n) c.textContent = n; };
r('[data-pp-massa]', massa); document.addEventListener('change', () => $$('[data-pp-massa]').forEach(massa));
clique('[data-pp-desmarca]', b => { const m = b.closest('[data-pp-massa]'); $$(m.dataset.ppMassa + ' input:checked').forEach(i => { i.checked = false; }); massa(m); });

/* Assistente: páginas com data-passo e botões data-pp-vai="1" ou "-1" */
const passoAss = (a, n) => { const ps = [...a.querySelectorAll('[data-passo]')], i = limita(n, 0, ps.length - 1); ps.forEach((p, k) => p.hidden = k !== i); a.dataset.atual = i; const v = a.querySelector('[data-pp-vai="-1"]'), f = a.querySelector('[data-pp-vai="1"]'); v.disabled = !i; f.textContent = i === ps.length - 1 ? 'Concluir' : 'Continuar'; $$('.pp-etapas li', a).forEach((l, k) => { l.toggleAttribute('data-feito', k < i); k === i ? l.setAttribute('aria-current', 'step') : l.removeAttribute('aria-current'); }); };
r('.pp-assistente', a => passoAss(a, 0));
clique('.pp-assistente [data-pp-vai]', b => { const a = b.closest('.pp-assistente'), n = +b.dataset.ppVai, t = a.querySelectorAll('[data-passo]').length; if (n > 0 && +a.dataset.atual === t - 1) return emite(a, 'pp-conclui'); a.style.setProperty('--dir', n); passoAss(a, +a.dataset.atual + n); });

const pino = p => { const i = p.querySelector(':checked'); if (i) p.style.setProperty('--y', i.offsetTop + 4 + 'px'); };
r('.pp-pino', pino); document.addEventListener('change', e => { const p = e.target.closest?.('.pp-pino'); if (p) pino(p); });
clique('.pp-tampa>button', b => { const t = b.parentElement; t.dataset.aberta = ''; t.querySelector('input').focus(); clearTimeout(t.rel); t.rel = setTimeout(() => delete t.dataset.aberta, 4000); });
document.addEventListener('change', e => { const t = e.target.closest?.('.pp-tampa'); if (t) { clearTimeout(t.rel); t.rel = setTimeout(() => delete t.dataset.aberta, 1200); } });

/* Caixa mãe: data-pp-todos="#grupo" marca e acompanha as caixas do grupo (e serve à árvore) */
const soma = m => { const l = $$(m.dataset.ppTodos + ' input[type=checkbox]:not([data-pp-todos])'), n = l.filter(i => i.checked).length; m.checked = l.length > 0 && n === l.length; m.indeterminate = n > 0 && n < l.length; const c = document.querySelector(`[data-conta-de="${m.id}"]`); if (c) c.textContent = `${n} de ${l.length}`; };
r('[data-pp-todos]', soma);
document.addEventListener('change', e => { const m = e.target; if (m.matches?.('[data-pp-todos]')) $$(m.dataset.ppTodos + ' input[type=checkbox]').forEach((i, k) => { i.indeterminate = false; if (i.checked !== m.checked) { i.checked = m.checked; } }); $$('[data-pp-todos]').forEach(soma); });

clique('.pp-sugestoes button', b => { const i = document.querySelector(b.parentElement.dataset.ppPara); if (i) { poeValor(i, b.textContent); avisaValor(i); i.focus(); } emite(b, 'pp-escolhe', { valor: b.textContent }); });
document.addEventListener('change', e => { const p = e.target.closest?.('.pp-paleta'); if (p) { p.style.setProperty('--atual', e.target.value); const b = p.querySelector('button'); b.setAttribute('aria-expanded', 'false'); b.focus(); } });

/* Roda: data-de, data-ate, data-passo-valor ou filhos prontos. O valor fica em data-valor */
const escolheRoda = (o, i, rola) => { const l = [...o.children]; i = limita(i, 0, l.length - 1); if (+o.dataset.indice === i && !rola) return; l.forEach((x, k) => x.setAttribute('aria-selected', k === i)); o.dataset.indice = i; o.dataset.valor = l[i].textContent; o.setAttribute('aria-activedescendant', l[i].id); if (rola) o.scrollTo({ top: i * 40, behavior: rola === 1 && !calmo() ? 'smooth' : 'instant' }); else emite(o, 'change', { valor: o.dataset.valor }); };
let idRoda = 0;
r('.pp-roda', o => { if (!o.children.length) { const a = +o.dataset.de || 0, b = +o.dataset.ate || 59, p = +o.dataset.passoValor || 1; for (let v = a; v <= b; v += p) { const d = document.createElement('div'); d.textContent = String(v).padStart(o.dataset.casas || 2, '0'); o.append(d); } } [...o.children].forEach(d => { d.setAttribute('role', 'option'); d.id ||= 'pp-roda-' + idRoda++; }); o.setAttribute('role', 'listbox'); o.tabIndex = 0;
  const ini = Math.max(0, [...o.children].findIndex(d => d.textContent === o.dataset.valor)); let pronta; new ResizeObserver(() => { if (!pronta && o.offsetHeight) { escolheRoda(o, ini, 2); setTimeout(() => pronta = true, 80); } }).observe(o);
  o.addEventListener('scroll', () => pronta && escolheRoda(o, Math.round(o.scrollTop / 40)), { passive: true }); o.addEventListener('click', e => { const i = [...o.children].indexOf(e.target); if (i >= 0) escolheRoda(o, i, 1); });
  o.addEventListener('keydown', e => { const n = { ArrowDown: 1, ArrowUp: -1, PageDown: 5, PageUp: -5 }[e.key]; if (n) { e.preventDefault(); escolheRoda(o, +o.dataset.indice + n, 2); emite(o, 'change', { valor: o.dataset.valor }); } }); });
/* Com o mouse, a linha também desliza ao arrastar. No toque, a rolagem é a do próprio navegador */
P.arrasto('.pp-deslize', { inicio: (o, p) => { if (p.e.pointerType === 'touch' || p.e.target.closest('button,a,input')) return false; p.d.s = o.scrollLeft; o.style.scrollSnapType = 'none'; }, move: (o, p) => { o.scrollLeft = p.d.s - p.dx; },
  fim: o => { const max = o.scrollWidth - o.clientWidth, f = [...o.children].find(c => c.tagName !== 'BUTTON'), x = o.scrollLeft, alvo = [0, f.offsetLeft - o.firstElementChild.offsetLeft, max].sort((a, b) => Math.abs(a - x) - Math.abs(b - x))[0]; o.scrollTo({ left: alvo, behavior: calmo() ? 'instant' : 'smooth' }); setTimeout(() => { o.style.scrollSnapType = ''; }, 500); } });
/* Com o mouse, a roda gira ao arrastar. No toque, a rolagem é a do próprio navegador */
P.arrasto('.pp-roda', { inicio: (o, p) => { if (p.e.pointerType === 'touch') return false; p.d.s = o.scrollTop; }, move: (o, p) => { o.scrollTop = p.d.s - p.dy; },
  fim: (o, p) => { const i = [...o.children].indexOf(p.alvo); escolheRoda(o, Math.abs(p.dy) < 5 && i >= 0 ? i : Math.round(o.scrollTop / 40), 1); } });

clique('.pp-transferencia [data-pp-leva]', b => { const [a, c] = $$('.pp-pauta', b.closest('.pp-transferencia')), [de, para] = b.dataset.ppLeva === '1' ? [a, c] : [c, a]; $$('li:has(:checked)', de).forEach(l => { l.querySelector('input').checked = false; para.append(l); }); emite(b.closest('.pp-transferencia'), 'pp-muda'); });
})();
