/* Paper UI 0.2.0: comportamentos. Sem dependências.
   Carregue uma vez. Os eventos ficam no documento e um observador cuida do que
   for inserido depois, então funciona também com React, Vue e páginas dinâmicas.
   data-pp-manual em um elemento desliga os cliques automáticos dentro dele. */
(() => {
if (typeof document === 'undefined' || window.PaperUI) return;
const raiz = document.documentElement;
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const ritmo = () => parseFloat(getComputedStyle(raiz).getPropertyValue('--pp-ritmo')) || 1;
const manual = e => e.closest('[data-pp-manual]');
const emite = (el, nome, detail, cancelable) => el.dispatchEvent(new CustomEvent(nome, { bubbles: true, cancelable, detail }));
const avisaValor = i => { for (const t of ['input', 'change']) i.dispatchEvent(new Event(t, { bubbles: true })); };
// usa o setter nativo para que campos controlados pelo React percebam a mudança
const poeValor = (i, v) => Object.getOwnPropertyDescriptor(Object.getPrototypeOf(i), 'value').set.call(i, v);
const limita = (v, a, b) => Math.max(a, Math.min(b, v));

/* ---------- Slider e dial: o valor mora no <input type="range"> ---------- */
function valor(i) {
  const c = i.closest('.pp-slider,.pp-dial'); if (!c) return;
  const a = +(i.min || 0), b = +(i.max || 100);
  c.style.setProperty('--pp-v', b > a ? (i.value - a) / (b - a) : 0);
  const saidas = [...c.querySelectorAll('output')]; if (i.id) saidas.push(...$$(`output[for="${CSS.escape(i.id)}"]`));
  const t = i.value + (i.dataset.unidade || ''); saidas.forEach(o => o.textContent = t);
  if (i.dataset.unidade) i.setAttribute('aria-valuetext', t);
}

/* ---------- Segmentado: mede a opção marcada e move a cápsula ---------- */
function capsula(s, parado) {
  const l = s.querySelector('label:has(:checked)'); if (!l) return s.style.setProperty('--pp-w', '0px');
  if (parado) s.classList.add('pp-parado');
  s.style.setProperty('--pp-w', l.offsetWidth + 'px'); s.style.setProperty('--pp-x', l.offsetLeft + 'px');
  if (parado) { s.offsetWidth; s.classList.remove('pp-parado'); }
}

/* ---------- Calendário ---------- */
const iso = d => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
const deIso = s => { const [a, m, d] = s.split('-').map(Number); return new Date(a, m - 1, d); };
function calendario(el) {
  let campo = el.querySelector('input');
  if (!campo) { campo = document.createElement('input'); campo.type = 'hidden'; el.append(campo); }
  const lingua = el.dataset.lingua || raiz.lang || 'pt-BR';
  let foco = campo.value ? deIso(campo.value) : new Date();
  const corpo = document.createElement('div'); el.append(corpo);
  function desenha(virou) {
    const a = foco.getFullYear(), m = foco.getMonth(), dias = new Date(a, m + 1, 0).getDate(), hoje = iso(new Date()), nome = foco.toLocaleDateString(lingua, { month: 'long', year: 'numeric' });
    const sem = Array.from({ length: 7 }, (_, i) => new Date(2023, 0, 1 + i).toLocaleDateString(lingua, { weekday: 'short' }).slice(0, 3));
    corpo.innerHTML = `<div class="pp-cal-topo"><button type="button" aria-label="Mês anterior" data-mes="-1"></button><span aria-live="polite">${nome}</span><button type="button" aria-label="Próximo mês" data-mes="1"></button></div>
      <div class="pp-cal-grade${virou ? ' pp-vira' : ''}">${sem.map(s => `<span aria-hidden="true">${s}</span>`).join('')}${Array.from({ length: dias }, (_, i) => {
        const d = new Date(a, m, i + 1), k = iso(d);
        return `<button type="button" data-dia="${k}" aria-label="${d.toLocaleDateString(lingua, { day: 'numeric', month: 'long', year: 'numeric' })}" aria-pressed="${k === campo.value}" tabindex="${i + 1 === foco.getDate() ? 0 : -1}"${k === hoje ? ' aria-current="date"' : ''}${i ? '' : ` style="grid-column:${d.getDay() + 1}"`}>${i + 1}</button>`;
      }).join('')}</div>`;
  }
  const vai = (d, focar) => { const mudou = d.getMonth() !== foco.getMonth() || d.getFullYear() !== foco.getFullYear(); foco = d; desenha(mudou); if (focar) corpo.querySelector('[tabindex="0"]').focus(); };
  const mes = n => { const u = new Date(foco.getFullYear(), foco.getMonth() + n + 1, 0).getDate(); return new Date(foco.getFullYear(), foco.getMonth() + n, Math.min(foco.getDate(), u)); };
  corpo.addEventListener('click', e => {
    const b = e.target.closest('button'); if (!b) return;
    if (b.dataset.mes) { vai(mes(+b.dataset.mes)); corpo.querySelector(`[data-mes="${b.dataset.mes}"]`).focus(); }
    else { poeValor(campo, b.dataset.dia); vai(deIso(b.dataset.dia), true); avisaValor(campo); }
  });
  corpo.addEventListener('keydown', e => {
    if (!e.target.dataset.dia) return;
    const n = { ArrowLeft: -1, ArrowRight: 1, ArrowUp: -7, ArrowDown: 7 }[e.key];
    const d = n ? new Date(foco.getFullYear(), foco.getMonth(), foco.getDate() + n) : e.key === 'PageUp' ? mes(-1) : e.key === 'PageDown' ? mes(1) : null;
    if (d) { e.preventDefault(); vai(d, true); }
  });
  el.ppAtualiza = () => { if (campo.value) foco = deIso(campo.value); desenha(); };
  desenha();
}

/* ---------- Mural de post-its ---------- */
const area = n => { const m = n.parentElement; return [Math.max(1, m.clientWidth - n.offsetWidth), Math.max(1, m.clientHeight - n.offsetHeight)]; };
const poeNota = n => { const [w, h] = area(n); n.style.translate = `${(+n.dataset.x || 0) * w}px ${(+n.dataset.y || 0) * h}px`; };
const moveNota = (n, px, py) => { const [w, h] = area(n); n.dataset.x = limita(px / w, 0, 1).toFixed(4); n.dataset.y = limita(py / h, 0, 1).toFixed(4); poeNota(n); };
let topo = 1;
function organizar(mural) {
  const ns = $$(':scope>.pp-nota:not(.pp-sai)', mural); if (!ns.length) return;
  const l = ns[0].offsetWidth + 14, col = limita(Math.floor((mural.clientWidth - 14) / l), 1, Math.max(4, Math.ceil(ns.length / 2))), lin = Math.ceil(ns.length / col);
  const alt = Math.max(...ns.map(n => n.offsetHeight)), passo = lin > 1 ? Math.min(alt + 14, (mural.clientHeight - alt - 24) / (lin - 1)) : 0;
  mural.classList.add('pp-organiza'); ns.forEach((n, i) => { moveNota(n, 14 + i % col * l, 12 + Math.floor(i / col) * passo); n.style.zIndex = topo++; });
  setTimeout(() => mural.classList.remove('pp-organiza'), 520 * ritmo());
}

/* ---------- Início automático ---------- */
const tamanho = new ResizeObserver(es => es.forEach(({ target: t }) => t.matches('.pp-segmentado') ? capsula(t, true) : $$(':scope>.pp-nota', t).forEach(poeNota)));
const feitos = new WeakMap();
const jaFez = (e, s) => { let c = feitos.get(e); if (!c) feitos.set(e, c = new Set()); return c.has(s) || !c.add(s); };
const partes = {
  '.pp-slider input,.pp-dial input': valor,
  '.pp-segmentado': s => { capsula(s, true); tamanho.observe(s); },
  '.pp-calendario': calendario,
  '.pp-mural': m => tamanho.observe(m),
  '.pp-mural>.pp-nota': n => { if (!n.hasAttribute('tabindex')) n.tabIndex = 0; n.style.zIndex ||= topo++; poeNota(n); },
  '.pp-abas': a => $$('[role=tab]', a).forEach(t => t.tabIndex = t.getAttribute('aria-selected') === 'true' ? 0 : -1),
  '.pp-menu-lista': m => { m.setAttribute('role', 'menu'); $$('button,a', m).forEach(b => { if (!b.hasAttribute('role')) b.setAttribute('role', 'menuitem'); b.tabIndex = -1; }); },
};
for (const s in partes) partes[s] = [partes[s]];
function iniciar(r = document) {
  for (const s in partes) { const l = $$(s, r); if (r.matches?.(s)) l.unshift(r); l.forEach(e => { if (!jaFez(e, s)) partes[s].forEach(f => f(e)); }); }
}
new MutationObserver(ms => { for (const m of ms) for (const n of m.addedNodes) if (n.nodeType === 1 && n.isConnected && !n.closest('[data-pp-retrato]')) iniciar(n); }).observe(raiz, { childList: true, subtree: true });
document.readyState === 'loading' ? document.addEventListener('DOMContentLoaded', () => iniciar()) : iniciar();
document.fonts?.ready.then(() => $$('.pp-segmentado').forEach(s => capsula(s, true)));
document.addEventListener('touchstart', () => {}, { passive: true }); // liga :active no iOS

/* Depois de mudar um valor por código, chame PaperUI.atualizar(elemento). */
function atualizar(el = document) {
  const todos = s => el.matches?.(s) ? [el] : $$(s, el);
  todos('.pp-slider input,.pp-dial input').forEach(valor); todos('.pp-segmentado').forEach(s => capsula(s)); todos('.pp-calendario').forEach(c => c.ppAtualiza?.());
}
document.addEventListener('reset', e => setTimeout(() => atualizar(e.target)));

/* ---------- Menu ---------- */
const menusAbertos = () => $$('.pp-menu>[aria-expanded=true]').filter(b => !manual(b));
const fechaMenu = (b, foca) => { b.setAttribute('aria-expanded', 'false'); if (foca) b.focus(); };
const itens = b => $$('[role^=menuitem]:not(:disabled,[hidden])', b.nextElementSibling);

/* ---------- Remover com despedida ---------- */
function remover(el) {
  if (!emite(el, 'pp-remove', null, true)) return; // preventDefault() deixa a remoção com você
  el.classList.add('pp-sai'); setTimeout(() => el.remove(), 190 * ritmo());
}

/* ---------- Cliques ---------- */
document.addEventListener('click', e => {
  const t = e.target; if (!(t instanceof Element)) return;
  for (const b of menusAbertos()) if (!b.parentElement.contains(t)) fechaMenu(b);
  if (t.matches('dialog.pp-modal,dialog.pp-gaveta')) { const r = t.getBoundingClientRect(); if (e.clientY < r.top || e.clientY > r.bottom || e.clientX < r.left || e.clientX > r.right) t.close(); return; }
  const b = t.closest('button,a,[data-pp-abre],[data-pp-fecha]'); if (!b || b.disabled || manual(b)) return;
  const d = b.dataset;
  if ('ppExpande' in d) { const v = b.getAttribute('aria-expanded') !== 'true'; b.setAttribute('aria-expanded', v); return void emite(b, 'pp-alterna', { ativo: v }); }
  if (d.ppAbre) { e.preventDefault(); return abrir(d.ppAbre); }
  if ('ppFecha' in d) return b.closest('dialog')?.close();
  if ('ppAlterna' in d) { const v = b.getAttribute('aria-pressed') !== 'true'; b.setAttribute('aria-pressed', v); return void emite(b, 'pp-alterna', { ativo: v }); }
  if ('ppRemove' in d) return remover(b.closest(d.ppRemove || '.pp-nota,.pp-alerta,.pp-aviso,.pp-lista>li,.pp-notificacao,.pp-tarja') || b.parentElement);
  if (d.ppPasso) { const i = b.parentElement.querySelector('input'); const antes = i.value; +d.ppPasso > 0 ? i.stepUp() : i.stepDown(); if (i.value !== antes) avisaValor(i); return; }
  if ('ppMostrar' in d) { const i = b.parentElement.querySelector('input'), v = i.type === 'password'; i.type = v ? 'text' : 'password'; b.textContent = v ? 'Ocultar' : 'Mostrar'; return; }
  if ('ppLimpa' in d) { const i = b.parentElement.querySelector('input'); poeValor(i, ''); avisaValor(i); return i.focus(); }
  if ('ppRecolhe' in d) { const l = b.closest('.pp-lateral'), v = l.toggleAttribute('data-recolhida'); return b.setAttribute('aria-expanded', !v); }
  if (b.matches('.pp-ficha>button,.pp-envelope')) { const v = b.getAttribute('aria-expanded') !== 'true'; b.setAttribute('aria-expanded', v); return void emite(b, 'pp-alterna', { ativo: v }); }
  if (b.matches('.pp-menu>button')) { const v = b.getAttribute('aria-expanded') !== 'true'; b.setAttribute('aria-expanded', v); if (v && e.detail === 0) itens(b)[0]?.focus(); return; }
  if (b.closest('.pp-menu-lista')) return fechaMenu(b.closest('.pp-menu').querySelector('[aria-expanded]'), true);
  if (b.matches('.pp-abas [role=tab]')) return aba(b);
  if (b.matches('button') && b.parentElement?.matches('.pp-barra')) { [...b.parentElement.children].forEach(x => x === b ? x.setAttribute('aria-current', 'page') : x.removeAttribute('aria-current')); return; }
  if (b.matches('.pp-tabela th>button')) return ordena(b.parentElement);
});
function aba(t) {
  $$('[role=tab]', t.parentElement).forEach(x => { const v = x === t; x.setAttribute('aria-selected', v); x.tabIndex = v ? 0 : -1; const p = document.getElementById(x.getAttribute('aria-controls')); if (p) p.hidden = !v; });
  t.focus(); emite(t, 'pp-alterna', { ativo: true });
}
function ordena(th) {
  const sobe = th.getAttribute('aria-sort') !== 'ascending', n = th.cellIndex, tb = th.closest('table').tBodies[0];
  $$('[aria-sort]', th.parentElement).forEach(x => x.setAttribute('aria-sort', 'none')); th.setAttribute('aria-sort', sobe ? 'ascending' : 'descending');
  const v = l => l.cells[n].dataset.valor ?? l.cells[n].textContent.trim();
  [...tb.rows].sort((a, b) => (sobe ? 1 : -1) * v(a).localeCompare(v(b), raiz.lang || 'pt-BR', { numeric: true })).forEach(l => tb.append(l));
}

/* ---------- Teclado ---------- */
document.addEventListener('keydown', e => {
  const t = e.target; if (!(t instanceof Element)) return;
  if (e.key === 'Escape') { menusAbertos().forEach(b => fechaMenu(b, b.parentElement.contains(t))); $$('.pp-dica').forEach(d => d.matches(':hover,:focus-within') && (d.dataset.fechada = '')); }
  if (manual(t)) return;
  const anda = (l, n) => { const i = l.indexOf(t); return l[(i + n + l.length) % l.length]; };
  if (t.matches('.pp-abas [role=tab]')) { const l = $$('[role=tab]', t.parentElement), x = { ArrowRight: anda(l, 1), ArrowLeft: anda(l, -1), Home: l[0], End: l.at(-1) }[e.key]; if (x) { e.preventDefault(); aba(x); } }
  const m = t.closest('.pp-menu');
  if (m && ['ArrowDown', 'ArrowUp', 'Home', 'End'].includes(e.key)) {
    const b = m.querySelector('[aria-expanded]'), l = itens(b); e.preventDefault();
    if (t === b) { b.setAttribute('aria-expanded', 'true'); (e.key === 'ArrowUp' ? l.at(-1) : l[0])?.focus(); }
    else ({ ArrowDown: anda(l, 1), ArrowUp: anda(l, -1), Home: l[0], End: l.at(-1) })[e.key].focus();
  } else if (m && e.key === 'Tab') menusAbertos().forEach(b => fechaMenu(b));
  if (t.matches('.pp-mural>.pp-nota')) { const d = { ArrowLeft: [-16, 0], ArrowRight: [16, 0], ArrowUp: [0, -16], ArrowDown: [0, 16] }[e.key]; if (d) { e.preventDefault(); const [w, h] = area(t); t.style.zIndex = topo++; moveNota(t, t.dataset.x * w + d[0], t.dataset.y * h + d[1]); emite(t, 'pp-move', { x: +t.dataset.x, y: +t.dataset.y }); } }
  if (e.key === 'Backspace' && t.matches('.pp-codigo input') && !t.value) { const a = t.previousElementSibling; if (a) { e.preventDefault(); poeValor(a, ''); a.focus(); a.dispatchEvent(new Event('input', { bubbles: true })); } }
});
document.addEventListener('pointerout', e => { const d = e.target.closest?.('.pp-dica'); if (d && !d.contains(e.relatedTarget)) delete d.dataset.fechada; });
document.addEventListener('focusout', e => { const d = e.target.closest?.('.pp-dica'); if (d) delete d.dataset.fechada; });

/* ---------- Valores ---------- */
function codigo(c) {
  const l = $$('input', c), v = l.map(i => i.value).join(''), cheio = l.every(i => i.value);
  c.toggleAttribute('data-completo', cheio); if (cheio) emite(c, 'pp-completo', { codigo: v });
}
document.addEventListener('input', e => {
  const t = e.target; if (t.matches?.('.pp-slider input,.pp-dial input')) valor(t);
  if (t.matches?.('.pp-codigo input')) { const l = $$('input', t.parentElement); let i = l.indexOf(t); const cs = [...t.value.replace(/\s/g, '')]; if (cs.length > 1) { cs.forEach((c, k) => { if (l[i + k]) { poeValor(l[i + k], c); if (k) l[i + k].dispatchEvent(new Event('change', { bubbles: true })); } }); i += cs.length - 1; } if (t.value) l[Math.min(i + 1, l.length - 1)].focus(); codigo(t.parentElement); }
});
document.addEventListener('focusin', e => { if (e.target.matches?.('.pp-codigo input')) e.target.select(); });
document.addEventListener('change', e => { const s = e.target.closest?.('.pp-segmentado'); if (s) capsula(s); });

/* ---------- Arrastar: slider, dial e notas ---------- */
let g = null;
const angulo = (e, el) => { const r = el.getBoundingClientRect(); return Math.atan2(e.clientY - r.top - r.height / 2, e.clientX - r.left - r.width / 2) * 180 / Math.PI; };
document.addEventListener('pointerdown', e => {
  if (e.button || !(e.target instanceof Element)) return;
  const s = e.target.closest('.pp-slider'), d = e.target.closest('.pp-dial'), n = e.target.closest('.pp-mural>.pp-nota');
  if (s) g = { tipo: 's', el: s, x: e.clientX };
  else if (d) { const i = d.querySelector('input'); if (i.disabled) return; e.preventDefault(); i.focus({ focusVisible: false }); d.setPointerCapture(e.pointerId); g = { tipo: 'd', el: d, i, a: angulo(e, d), v: +i.value, ini: i.value }; d.classList.add('pp-arrasta'); }
  else if (n && !e.target.closest('button,a,input,textarea')) { const [w, h] = area(n); n.setPointerCapture(e.pointerId); g = { tipo: 'n', el: n, x: e.clientX - (n.dataset.x || 0) * w, y: e.clientY - (n.dataset.y || 0) * h }; n.style.zIndex = topo++; n.classList.add('pp-solta'); }
});
document.addEventListener('pointermove', e => {
  if (!g) return;
  if (g.tipo === 's') { if (Math.abs(e.clientX - g.x) > 4) g.el.classList.add('pp-arrasta'); }
  else if (g.tipo === 'n') moveNota(g.el, e.clientX - g.x, e.clientY - g.y);
  else { const a = angulo(e, g.el), min = +(g.i.min || 0), max = +(g.i.max || 100); let d = a - g.a; if (d > 180) d -= 360; if (d < -180) d += 360; g.a = a; g.v += d / 270 * (max - min); const antes = g.i.value; poeValor(g.i, limita(g.v, min, max)); if (g.i.value !== antes) g.i.dispatchEvent(new Event('input', { bubbles: true })); }
});
const solta = () => {
  if (!g) return; const f = g; g = null; f.el.classList.remove('pp-arrasta', 'pp-solta');
  if (f.tipo === 'd' && f.i.value !== f.ini) f.i.dispatchEvent(new Event('change', { bubbles: true }));
  if (f.tipo === 'n') emite(f.el, 'pp-move', { x: +f.el.dataset.x, y: +f.el.dataset.y });
};
document.addEventListener('pointerup', solta); document.addEventListener('pointercancel', solta);

/* ---------- Ferramentas para os módulos (e para os seus elementos) ---------- */
/* registrar('.seletor', el => {...}): roda uma vez em cada elemento, inclusive nos inseridos depois */
const registrar = (s, fn) => { const novo = !partes[s]; (partes[s] ||= []).push(fn); if (document.readyState === 'loading') return; $$(s).forEach(e => { if (novo ? !jaFez(e, s) : feitos.get(e)?.has(s)) fn(e); }); };
/* arrasto('.seletor', { inicio, move, fim }): cada função recebe (elemento, { x, y de 0 a 1, dx, dy em px, e, d }) */
const arrastos = [], arrasto = (s, f) => arrastos.push([s, f]);
let ar = null;
const dadosAr = e => { const r = ar.area.getBoundingClientRect(); return { x: limita((e.clientX - r.left) / r.width, 0, 1), y: limita((e.clientY - r.top) / r.height, 0, 1), dx: e.clientX - ar.x0, dy: e.clientY - ar.y0, r, e, d: ar.d, alvo: ar.alvo }; };
document.addEventListener('pointerdown', e => {
  if (e.button || !(e.target instanceof Element)) return;
  for (const [s, f] of arrastos) { const el = e.target.closest(s); if (!el || manual(el)) continue; ar = { el, f, area: el, x0: e.clientX, y0: e.clientY, d: {}, alvo: e.target }; if (f.inicio?.(el, dadosAr(e)) === false) { ar = null; continue; } try { el.setPointerCapture(e.pointerId); } catch {} el.classList.add('pp-pegou'); return; }
});
document.addEventListener('pointermove', e => { if (ar) ar.f.move?.(ar.el, dadosAr(e)); });
/* Arrastar uma peça não seleciona o texto dela. Dentro de um campo, a seleção continua normal */
document.addEventListener('selectstart', e => { const a = e.target.nodeType === 1 ? e.target : e.target.parentElement; if ((ar || g) && !a?.closest('input,textarea,[contenteditable]')) e.preventDefault(); });
for (const t of ['pointerup', 'pointercancel']) document.addEventListener(t, e => { if (!ar) return; const a = ar; a.f.fim?.(a.el, dadosAr(e)); a.el.classList.remove('pp-pegou'); ar = null; });
const calmo = () => raiz.dataset.ppCalmo === 'sim' || (raiz.dataset.ppCalmo !== 'nao' && matchMedia('(prefers-reduced-motion:reduce)').matches);
/* PaperUI.confete(elemento): papel picado que sai do elemento e some sozinho */
function confete(alvo, n = 36) {
  if (calmo()) return; const r = acha(alvo).getBoundingClientRect(), c = document.createElement('div'); c.className = 'pp-confete'; c.setAttribute('aria-hidden', 'true'); document.body.append(c);
  const cores = ['#2a4fa3', '#e0a526', '#c4552d', '#1f8a6d', '#f9b9c3'], k = ritmo();
  for (let i = 0; i < n; i++) { const p = document.createElement('i'), a = Math.random() * 6.28, f = 50 + Math.random() * 130; p.style.cssText = `left:${r.left + r.width / 2}px;top:${r.top + r.height / 2}px;background:${cores[i % 5]};width:${5 + Math.random() * 6}px;height:${7 + Math.random() * 6}px`; c.append(p); p.animate([{ transform: 'none' }, { transform: `translate(${Math.cos(a) * f}px,${Math.sin(a) * f - 90}px) rotate(${a * 200}deg)`, offset: .35, easing: 'ease-in' }, { transform: `translate(${Math.cos(a) * f * 1.3}px,${260 + Math.random() * 160}px) rotate(${a * 500}deg)`, opacity: 0 }], { duration: (1200 + Math.random() * 400) * k, easing: 'cubic-bezier(.1,.7,.3,1)', fill: 'forwards' }); }
  setTimeout(() => c.remove(), 1700 * k);
}

/* ---------- Funções públicas ---------- */
const acha = a => typeof a === 'string' ? document.querySelector(a) : a;
const abrir = a => { const d = acha(a); if (d && !d.open) d.showModal(); };
const fechar = a => acha(a)?.close();

/* PaperUI.aviso('Salvo', { tipo:'ok', acao:'Desfazer', aoAgir(){}, tempo:5000 }) */
let pilha;
function aviso(texto, { tipo = 'info', acao, aoAgir, tempo = 5000 } = {}) {
  if (!pilha?.isConnected) { pilha = document.createElement('div'); pilha.className = 'pp-avisos'; pilha.setAttribute('role', 'status'); if (pilha.showPopover) pilha.popover = 'manual'; document.body.append(pilha); }
  if (pilha.showPopover) { if (pilha.matches(':popover-open')) pilha.hidePopover(); pilha.showPopover(); } // volta para cima de modais
  const a = document.createElement('div'), t = document.createElement('div'), x = document.createElement('button');
  a.className = 'pp-aviso'; a.dataset.tipo = tipo; t.textContent = texto; x.type = 'button'; x.className = 'pp-x'; x.setAttribute('aria-label', 'Fechar aviso'); x.dataset.ppRemove = '';
  a.append(t); if (acao) { const b = document.createElement('button'); b.type = 'button'; b.textContent = acao; b.onclick = () => { aoAgir?.(); remover(a); }; a.append(b); } a.append(x); pilha.append(a);
  if (tempo) { let r = setTimeout(() => remover(a), tempo); const para = () => clearTimeout(r), volta = () => { para(); r = setTimeout(() => remover(a), 2000); }; a.addEventListener('pointerenter', para); a.addEventListener('focusin', para); a.addEventListener('pointerleave', volta); a.addEventListener('focusout', volta); }
  return a;
}
/* PaperUI.progresso('#envio', 42, true): valor de 0 a 100 e se há atividade */
function progresso(alvo, v, ativo) { const el = acha(alvo); el.style.setProperty('--pp-v', v / 100); el.setAttribute('aria-valuenow', Math.round(v)); if (ativo !== undefined) el.toggleAttribute('data-ativo', ativo); }
function carimbar(alvo) { const c = acha(alvo), f = c.parentElement; c.style.setProperty('--r', -(3 + Math.random() * 3).toFixed(1) + 'deg'); c.hidden = false; for (const [e, k] of [[c, 'pp-cai'], [f, 'pp-afunda']]) { e.classList.remove(k); e.offsetWidth; e.classList.add(k); } }

/* ---------- Tema ---------- */
let relevo;
function grao(forca) { // forca 1 é o padrão, que já vem pronto no CSS
  if (forca === 1) return ['claro', 'escuro'].forEach(n => raiz.style.removeProperty('--pp-grao-' + n));
  const N = 256;
  if (!relevo) { // ruído sem emendas em três escalas, mais fibras curtas
    let s = 77; const r = () => (s = s * 16807 % 2147483647) / 2147483647; relevo = new Float32Array(N * N);
    for (const [p, f] of [[128, .62], [64, .26], [16, .2]]) { const m = Array.from({ length: p * p }, r), q = N / p, sv = t => t * t * (3 - 2 * t); for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) { const a = x / q | 0, b = y / q | 0, u = sv(x / q - a), v = sv(y / q - b), c = (a + 1) % p, d = (b + 1) % p; relevo[y * N + x] += f * ((m[b * p + a] * (1 - u) + m[b * p + c] * u) * (1 - v) + (m[d * p + a] * (1 - u) + m[d * p + c] * u) * v); } }
    for (let i = 0; i < 150; i++) { let x = r() * N, y = r() * N, a = r() * 7; const t = (r() - .5) * .09, f = .03 + r() * .1; for (let k = 12 + r() * 26; k > 0; k--) { relevo[(y & 255) * N + (x & 255)] += f; x = (x + Math.cos(a) + N) % N; y = (y + Math.sin(a) + N) % N; a += t; } }
  }
  for (const [n, luz] of [['claro', 80], ['escuro', 26]]) {
    if (!forca) { raiz.style.setProperty('--pp-grao-' + n, 'linear-gradient(transparent,transparent)'); continue; }
    const c = document.createElement('canvas'); c.width = c.height = N; const x = c.getContext('2d'), im = x.createImageData(N, N);
    for (let j = 0; j < N; j++) for (let i = 0; i < N; i++) { const d = relevo[j * N + i] - relevo[(j + 1) % N * N + (i + 1) % N], o = (j * N + i) * 4; im.data[o] = im.data[o + 1] = im.data[o + 2] = d < 0 ? 255 : 40; im.data[o + 3] = Math.min(51, Math.abs(d) * forca * (d < 0 ? luz : 48)); }
    x.putImageData(im, 0, 0); raiz.style.setProperty('--pp-grao-' + n, `url(${c.toDataURL()})`);
  }
}
/* PaperUI.tema({ papel:'kraft', ritmo:1.4, grao:50, calmo:true }): passe só o que mudar.
   papel: algodao, azul, kraft, noite, auto. grao: 0 a 100 (50 é o padrão). calmo: true, false ou null (segue o sistema). */
function tema({ papel, ritmo: k, grao: f, calmo } = {}) {
  if (papel) raiz.dataset.ppPapel = papel;
  if (k) raiz.style.setProperty('--pp-ritmo', k);
  if (f != null) grao(f / 50);
  if (calmo !== undefined) calmo === null ? delete raiz.dataset.ppCalmo : raiz.dataset.ppCalmo = calmo ? 'sim' : 'nao';
}
window.PaperUI = { versao: '0.2.0', tema, iniciar, atualizar, abrir, fechar, aviso, progresso, carimbar, organizar, remover, confete, registrar, arrasto, util: { $$, ritmo, calmo, emite, avisaValor, poeValor, limita, acha, iso, deIso } };
})();
