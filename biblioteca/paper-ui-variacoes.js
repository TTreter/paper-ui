/* Paper UI, comportamento das variações. Carregue depois do paper-ui.js. Só é preciso para as variações que não têm a marca "Só CSS". */
{
const P = window.PaperUI, { $$, emite, limita } = P.util, r = P.registrar;

/* Ponto do toque: a compressão e a linha de foco nascem onde a pessoa clicou */
document.addEventListener('pointerdown', e => { const b = e.target.closest?.('.pp-v-fofo,.pp-v-corre'); if (!b) return; const q = b.getBoundingClientRect(); b.style.setProperty('--pp-x', e.clientX - q.left + 'px'); b.style.setProperty('--pp-y', e.clientY - q.top + 'px'); }, true);

/* Botão dividido que assume a última opção escolhida */
document.addEventListener('click', e => {
  const o = e.target.closest('[data-pp-v-lembra] .pp-menu-lista button'); if (!o) return;
  const d = o.closest('[data-pp-v-lembra]'), b = d.querySelector(':scope>.pp-botao'), t = b.textContent; b.textContent = o.textContent; o.textContent = t; emite(d, 'pp-escolhe', { valor: b.textContent });
});

/* Arrastar pelas opções do controle segmentado */
let seg = null;
document.addEventListener('pointerdown', e => { const s = !e.button && e.target.closest?.('.pp-segmentado.pp-v-arrasta'); seg = s ? { s, x: e.clientX } : null; });
document.addEventListener('pointermove', e => {
  if (!seg || Math.abs(e.clientX - seg.x) < 6) return;
  const alvo = $$('label', seg.s).find(l => { const q = l.getBoundingClientRect(); return e.clientX >= q.left && e.clientX <= q.right; })?.querySelector('input');
  if (alvo && !alvo.checked) { alvo.checked = true; alvo.dispatchEvent(new Event('change', { bubbles: true })); }
});
for (const t of ['pointerup', 'pointercancel']) document.addEventListener(t, () => { if (seg) setTimeout(() => seg = null); });
/* Soltar em outra opção não pode voltar para a opção onde o gesto começou */
document.addEventListener('click', e => { if (seg && Math.abs(e.clientX - seg.x) >= 6 && e.detail && e.target.closest?.('.pp-v-arrasta')) { const q = e.target.closest('label')?.getBoundingClientRect(); if (!q || e.clientX < q.left || e.clientX > q.right) e.preventDefault(); } }, true);

/* Marcador que corre entre os itens: barra em cápsula e abas em linha */
const marca = c => { const l = c.matches('.pp-barra') ? c : c.firstElementChild, a = l.querySelector('[aria-current],[aria-selected=true]'); if (!a || !a.offsetWidth) return; l.style.setProperty('--pp-x', a.offsetLeft + 'px'); l.style.setProperty('--pp-w', a.offsetWidth + 'px'); };
r('.pp-barra.pp-v-capsula', c => { new ResizeObserver(() => marca(c)).observe(c); new MutationObserver(() => marca(c)).observe(c, { subtree: true, attributeFilter: ['aria-current'] }); });
r('.pp-abas.pp-v-linha', c => { new ResizeObserver(() => marca(c)).observe(c); new MutationObserver(() => marca(c)).observe(c, { subtree: true, attributeFilter: ['aria-selected'] }); });

/* Barra que se recolhe ao descer: data-pp-v-rola na barra, data-de="#area" se a rolagem não for a da página */
r('[data-pp-v-rola]', b => { const a = b.dataset.de && document.querySelector(b.dataset.de), y = () => a ? a.scrollTop : scrollY; let antes = y(); (a || window).addEventListener('scroll', () => { const n = y(); if (Math.abs(n - antes) < 8) return; b.toggleAttribute('data-fora', n > antes && n > 40); antes = n; }, { passive: true }); });

/* Campo de busca: atalho Ctrl+K e buscas recentes */
document.addEventListener('keydown', e => { if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') { const i = document.querySelector('[data-pp-v-atalho] input'); if (i?.offsetParent) { e.preventDefault(); i.focus(); i.select(); } } });
document.addEventListener('click', e => { const b = e.target.closest('.pp-v-recentes>ul button'); if (!b) return; const i = b.closest('.pp-v-recentes').querySelector('input'); P.util.poeValor(i, b.textContent.trim()); i.dispatchEvent(new Event('input', { bubbles: true })); b.blur(); });

/* Senha: aviso de Caps Lock e revelar só enquanto pressiona */
document.addEventListener('keyup', e => { const c = e.target.closest?.('[data-pp-v-caps]'); if (c && e.getModifierState) document.querySelector(c.dataset.ppVCaps).hidden = !e.getModifierState('CapsLock'); });
document.addEventListener('click', e => { const b = e.target.closest('[data-pp-v-olho]'); if (!b) return; const i = b.parentElement.querySelector('input'), v = i.type === 'password'; i.type = v ? 'text' : 'password'; b.setAttribute('aria-pressed', v); });
r('[data-pp-v-segura]', b => { const i = b.parentElement.querySelector('input'), ve = v => { i.type = v ? 'text' : 'password'; b.setAttribute('aria-pressed', v); }; b.addEventListener('pointerdown', e => { b.setPointerCapture(e.pointerId); ve(true); }); for (const t of ['pointerup', 'pointercancel', 'blur']) b.addEventListener(t, () => ve(false)); b.addEventListener('keydown', e => { if (e.key === ' ' || e.key === 'Enter') { e.preventDefault(); ve(true); } }); b.addEventListener('keyup', () => ve(false)); b.addEventListener('contextmenu', e => e.preventDefault()); });

/* Contador: folha que vira, valor zero recolhido e botão nivelado no limite */
r('.pp-numero:is(.pp-v-folhas,.pp-v-compacto,.pp-v-limites)', n => { const i = n.querySelector('input'), [menos, mais] = [n.querySelector('[data-pp-passo^="-"]'), n.querySelector('[data-pp-passo]:not([data-pp-passo^="-"])')], f = e => { i.setAttribute('value', i.value); menos?.classList.toggle('pp-v-limite', i.min !== '' && +i.value <= +i.min); mais?.classList.toggle('pp-v-limite', i.max !== '' && +i.value >= +i.max); if (e && n.matches('.pp-v-folhas')) { delete i.dataset.vira; i.offsetWidth; i.dataset.vira = ''; } }; i.addEventListener('input', f); i.addEventListener('change', f); f(); });

/* Abas que fecham: clique no x ou tecla Delete. pp-remove pode cancelar */
const fechaAba = t => { if (!emite(t, 'pp-remove', null, true)) return; const l = t.parentElement, o = $$('[role=tab]:not([data-rasga])', l), p = document.getElementById(t.getAttribute('aria-controls')); if (o.length < 2) return; const v = o[o.indexOf(t) + 1] || o[o.indexOf(t) - 1]; if (t.getAttribute('aria-selected') === 'true') v.click(); t.dataset.rasga = ''; setTimeout(() => { t.remove(); p?.remove(); }, P.util.calmo() ? 0 : 260 * P.util.ritmo()); };
document.addEventListener('click', e => { const x = e.target.closest('.pp-v-fechar'); if (x) { e.stopImmediatePropagation(); fechaAba(x.closest('[role=tab]')); } }, true);
document.addEventListener('keydown', e => { const t = e.key === 'Delete' && e.target.closest?.('.pp-v-fechaveis [role=tab]'); if (t) fechaAba(t); });

/* Trilha truncada e sanfona com um item aberto por vez */
document.addEventListener('click', e => { const m = e.target.closest('.pp-v-meio'); if (m) { const o = m.closest('ol'); o.dataset.aberta = ''; o.querySelector('.pp-v-some a')?.focus(); } });
document.addEventListener('pp-alterna', e => { const s = e.target.closest?.('[data-pp-v-uma]'); if (s && e.detail?.ativo) $$('.pp-ficha>button[aria-expanded=true]', s).forEach(b => b !== e.target && b.setAttribute('aria-expanded', 'false')); });

/* Menu com escolha: role="menuitemradio" troca o visto, "menuitemcheckbox" liga e desliga */
document.addEventListener('click', e => { const b = e.target.closest('.pp-menu-lista [aria-checked]'); if (!b) return; if (b.getAttribute('role') === 'menuitemradio') $$('[role=menuitemradio]', b.parentElement).forEach(o => o.setAttribute('aria-checked', o === b)); else b.setAttribute('aria-checked', b.getAttribute('aria-checked') !== 'true'); emite(b, 'pp-escolhe', { valor: b.textContent.trim() }); });
/* Menu com busca no topo */
document.addEventListener('input', e => { const i = e.target.closest?.('.pp-menu-lista input[type=search]'); if (!i) return; const q = i.value.trim().toLowerCase(); $$('button,a', i.closest('.pp-menu-lista')).forEach(b => { if (!b.matches('[data-pp-limpa]')) b.hidden = !b.textContent.toLowerCase().includes(q); }); });

/* Folha inferior que se expande: arraste a alça, clique nela ou use as setas */
P.arrasto('.pp-v-puxa', { inicio: (o, p) => { p.d.g = o.closest('.pp-gaveta'); p.d.h = p.d.g.offsetHeight; p.d.g.dataset.puxa = ''; }, move: (o, p) => { p.d.g.style.height = limita(p.d.h - p.dy, 90, innerHeight * .94) + 'px'; }, fim: (o, p) => { const g = p.d.g; delete g.dataset.puxa; g.offsetHeight; g.style.height = ''; if (Math.abs(p.dy) < 5) g.toggleAttribute('data-cheia'); else if (p.dy > 0 && !('cheia' in g.dataset) && p.dy > 90) g.close(); else g.toggleAttribute('data-cheia', p.dy < 0); o.setAttribute('aria-expanded', 'cheia' in g.dataset); } });
document.addEventListener('keydown', e => { const o = e.target.closest?.('.pp-v-puxa'), v = { ArrowUp: true, ArrowDown: false, Enter: null, ' ': null }[e.key]; if (!o || v === undefined) return; e.preventDefault(); const g = o.closest('.pp-gaveta'); g.toggleAttribute('data-cheia', v ?? !('cheia' in g.dataset)); o.setAttribute('aria-expanded', 'cheia' in g.dataset); });

/* Bloco de notas adesivas: a de cima se solta e revela a próxima */
document.addEventListener('click', e => { const b = e.target.closest('[data-pp-v-solta]'); if (!b) return; const c = document.querySelector(b.dataset.ppVSolta), l = [...c.children]; if (l.length < 2) return; const n = l.at(-1); n.classList.add('pp-v-solta-n'); emite(c, 'pp-muda', { resta: l.length - 1 }); setTimeout(() => { n.classList.remove('pp-v-solta-n'); c.prepend(n); }, P.util.calmo() ? 0 : 480 * P.util.ritmo()); });
}
