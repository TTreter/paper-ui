/* Paper UI, comportamento das variações de ações e seleção. Carregue depois do paper-ui-acoes.js. Só é preciso para as variações que pedem este arquivo. */
{
const P = window.PaperUI, { $$, emite, limita, calmo, ritmo, poeValor, avisaValor } = P.util, r = P.registrar;
const clique = (s, fn) => document.addEventListener('click', e => { const b = e.target.closest?.(s); if (b) fn(b, e); });

/* Palmas: cada toque soma, até data-limite (50) */
clique('.pp-v-palmas', b => { const c = b.querySelector('[data-conta]'), n = +(b.dataset.minhas || 0); if (n >= (+b.dataset.limite || 50)) return; b.dataset.minhas = n + 1; c.textContent = +c.textContent + 1; b.classList.remove('pp-v-bateu'); b.offsetWidth; b.classList.add('pp-v-bateu'); b.querySelector('em')?.remove(); const m = document.createElement('em'); m.textContent = '+' + (n + 1); m.ariaHidden = 'true'; b.append(m); setTimeout(() => m.remove(), 900 * ritmo()); emite(b, 'pp-alterna', { minhas: n + 1 }); });

/* Botão que só libera quando o tempo acaba: data-livre é o novo texto */
document.addEventListener('pp-fim', e => { const b = e.target.closest?.('.pp-v-libera'); if (b) { b.removeAttribute('aria-disabled'); b.querySelector('span').textContent = b.dataset.livre; } });
document.addEventListener('click', e => { if (e.target.closest?.('.pp-v-libera[aria-disabled=true]')) e.stopImmediatePropagation(); }, true);

/* Dois destinos: começa no meio, vale só perto das pontas. No teclado, Home recusa e End aceita */
const destino = c => c.style.setProperty('--pp-v', c.querySelector('input').value / 100);
document.addEventListener('input', e => { const c = e.target.closest?.('.pp-v-destinos'); if (c) { c.classList.add('pp-arrasta'); destino(c); } });
document.addEventListener('change', e => { const c = e.target.closest?.('.pp-v-destinos'), v = +e.target.value; if (!c) return; c.classList.remove('pp-arrasta'); const s = v >= 88 ? 'sim' : v <= 12 ? 'nao' : ''; e.target.value = s ? (s === 'sim' ? 100 : 0) : 50; destino(c); if (s) { c.dataset.escolha = s; emite(c, 'pp-escolhe', { valor: s }); } else c.dataset.escolha = ''; });

/* Segure para falar: para a esquerda cancela, para cima trava. Com o teclado, Enter começa e termina */
r('.pp-v-falar', g => {
  const b = g.querySelector('button'), d = g.querySelector('[data-dica]'), parado = d.textContent; let x, y, ativo, trava, cancela, clicou;
  const diz = t => { d.textContent = t; }, liga = v => { ativo = v; b.setAttribute('aria-pressed', v); };
  const fim = () => { const c = cancela; liga(false); trava = cancela = false; g.removeAttribute('data-cancela'); b.style.removeProperty('--dx'); b.style.removeProperty('--dy'); diz(c ? 'Cancelado' : 'Enviado'); setTimeout(() => ativo || diz(parado), 1600); emite(g, c ? 'pp-cancela' : 'pp-envia'); };
  b.addEventListener('pointerdown', e => { if (e.button) return; clicou = true; if (trava) return fim(); x = e.clientX; y = e.clientY; b.setPointerCapture(e.pointerId); liga(true); diz('Solte para enviar. Esquerda cancela, para cima trava.'); });
  b.addEventListener('pointermove', e => { if (!ativo || trava) return; const dx = limita(e.clientX - x, -80, 0), dy = limita(e.clientY - y, -60, 0), lado = dx < dy; b.style.setProperty('--dx', (lado ? dx : 0) + 'px'); b.style.setProperty('--dy', (lado ? 0 : dy) + 'px'); cancela = lado && dx < -Math.min(60, x * .6); g.toggleAttribute('data-cancela', cancela); if (!lado && dy < -45) { trava = true; b.style.removeProperty('--dy'); diz('Travado. Toque para enviar.'); } else diz(cancela ? 'Solte para cancelar' : 'Solte para enviar. Esquerda cancela, para cima trava.'); });
  for (const t of ['pointerup', 'pointercancel']) b.addEventListener(t, () => ativo && !trava && fim());
  b.addEventListener('click', e => { if (clicou && e.detail) { clicou = false; return; } if (ativo) fim(); else { liga(true); trava = true; diz('Gravando. Toque de novo para enviar.'); } });
  b.addEventListener('contextmenu', e => e.preventDefault());
});

/* Ímã, luz e cenário seguem o ponteiro. Só com mouse */
const imas = document.getElementsByClassName('pp-v-ima');
document.addEventListener('pointermove', e => {
  if (e.pointerType === 'touch' || calmo()) return;
  for (const b of imas) { const q = b.getBoundingClientRect(), x = e.clientX - q.left - q.width / 2, y = e.clientY - q.top - q.height / 2, a = +b.dataset.alcance || 40, perto = Math.abs(x) < q.width / 2 + a && Math.abs(y) < q.height / 2 + a; b.classList.toggle('pp-perto', perto); b.style.setProperty('--ix', perto ? x : 0); b.style.setProperty('--iy', perto ? y : 0); }
  const t = e.target.closest?.('.pp-v-lampada,.pp-v-diorama'); if (t) { const q = t.getBoundingClientRect(), x = (e.clientX - q.left) / q.width, y = (e.clientY - q.top) / q.height; t.style.setProperty('--lx', x * 100 + '%'); t.style.setProperty('--ly', y * 100 + '%'); t.style.setProperty('--mx', x * 2 - 1); t.style.setProperty('--my', y * 2 - 1); }
}, { passive: true });
document.addEventListener('pointerout', e => { const t = e.target.closest?.('.pp-v-diorama'); if (t && !t.contains(e.relatedTarget)) { t.style.setProperty('--mx', 0); t.style.setProperty('--my', 0); } });

/* Grupo que aceita nenhuma opção: clicar na escolhida a desmarca */
let jaEra; document.addEventListener('pointerdown', e => { const l = e.target.closest?.('.pp-v-nenhum label'); jaEra = l?.querySelector('input').checked ? l : null; }, true);
document.addEventListener('keydown', e => { const i = e.target; if (e.key === ' ' && i.checked && i.matches('.pp-v-nenhum input')) { e.preventDefault(); i.checked = false; avisaValor(i); } });
clique('.pp-v-nenhum input', (i, e) => { if (jaEra?.contains(i) && e.detail) { i.checked = false; avisaValor(i); } jaEra = null; });

/* Contador que mostra a lixeira quando resta um */
r('.pp-v-lixeira', a => { const i = a.querySelector('input'), f = () => a.toggleAttribute('data-um', +i.value === 1); i.addEventListener('input', f); i.addEventListener('change', f); f(); });

/* Linha com ações dos dois lados começa no meio. Linha que age ao passar da metade avisa com pp-remove e volta ao tocar */
r('.pp-v-dois-lados', d => { let ok; new ResizeObserver(() => { if (!ok && d.offsetWidth) { ok = true; d.scrollLeft = d.firstElementChild.offsetWidth; } }).observe(d); });
r('.pp-v-inteira', d => { let t, foi = false; const b = d.querySelector('button'), antes = b.textContent; d.addEventListener('scroll', () => { clearTimeout(t); t = setTimeout(() => { const v = d.scrollLeft > d.clientWidth * .6; if (v === foi) return; foi = v; if (v) emite(d, 'pp-remove'); b.textContent = v ? b.dataset.feito : antes; }, 140); }, { passive: true }); b.addEventListener('click', () => d.scrollTo({ left: 0, behavior: calmo() ? 'instant' : 'smooth' })); });

/* Reações com contagem: cada uma liga, desliga e soma */
clique('.pp-v-contadas>button', b => { const v = b.getAttribute('aria-pressed') !== 'true', n = b.querySelector('[data-conta]'); b.setAttribute('aria-pressed', v); n.textContent = +n.textContent + (v ? 1 : -1); emite(b, 'pp-alterna', { ativo: v }); });

/* Fotos numeradas pela ordem em que foram escolhidas */
document.addEventListener('change', e => { const g = e.target.closest?.('.pp-v-ordenadas'); if (!g) return; const o = g.ordem ||= $$('input:checked', g).filter(i => i !== e.target); if (e.target.checked) o.push(e.target); else o.splice(o.indexOf(e.target), 1); $$('input', g).forEach(i => { i.nextElementSibling.textContent = o.includes(i) ? o.indexOf(i) + 1 : ''; }); });

}
