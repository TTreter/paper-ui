/* Paper UI, comportamento dos layouts. Carregue depois do paper-ui.js.
   Calendário: data-pp-l-dias="#lista" em .pp-calendario marca os dias que têm item com data-dia na lista.
   Lista e detalhe: botões com data-pp-l-abre="#painel" e data-pp-l-volta dentro de .pp-l-par.
   Formulário: <form data-pp-l-confere novalidate> confere os campos required e os tipos, mostra o .pp-ruim do .pp-campo
   e leva o foco ao primeiro erro. Com tudo certo, avisa com o evento pp-l-ok.
   Filtro: um bloco com data-pp-l-filtra="#alvo" mostra só os itens que combinam com os campos dele.
   A busca olha o texto do item; radio e select com name="x" comparam com data-x no item. */
{
const P = window.PaperUI;
document.addEventListener('click', e => {
  const b = e.target.closest('[data-pp-l-abre]'), v = e.target.closest('[data-pp-l-volta]');
  if (b) {
    const par = b.closest('.pp-l-par'), alvo = document.querySelector(b.dataset.ppLAbre);
    par.querySelectorAll('[data-pp-l-abre]').forEach(x => x === b ? x.setAttribute('aria-current', 'true') : x.removeAttribute('aria-current'));
    [...alvo.parentElement.children].forEach(x => x.hidden = x !== alvo);
    par.dataset.aberto = '';
    const volta = alvo.querySelector('[data-pp-l-volta]');
    if (volta?.offsetParent) volta.focus(); // só aparece na tela estreita
  }
  if (v) { const par = v.closest('.pp-l-par'); delete par.dataset.aberto; par.querySelector('[data-pp-l-abre][aria-current]')?.focus(); }
});
const limpo = s => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
P.registrar('[data-pp-l-filtra]', f => {
  const filtra = () => {
    const alvo = document.querySelector(f.dataset.ppLFiltra), campos = [...f.querySelectorAll('input,select')]; let n = 0;
    const itens = [...alvo.querySelectorAll('[data-pp-l-item]')];
    for (const i of itens) {
      i.hidden = !campos.every(c => c.type === 'search' ? limpo(i.textContent).includes(limpo(c.value.trim())) : c.type === 'radio' && !c.checked || !c.value || i.dataset[c.name] === c.value);
      n += !i.hidden;
    }
    const conta = f.querySelector('[data-pp-l-conta]'), vazio = document.querySelector(f.dataset.vazio || null);
    if (conta) conta.textContent = n === itens.length ? `${n} itens` : `${n} de ${itens.length} itens`;
    if (vazio) { vazio.hidden = n > 0; alvo.hidden = !n; }
  };
  f.addEventListener('input', filtra); f.addEventListener('change', filtra); filtra();
});
P.registrar('.pp-calendario[data-pp-l-dias]', c => {
  const marca = () => {
    const tem = new Set([...document.querySelectorAll(c.dataset.ppLDias + ' [data-dia]')].map(i => i.dataset.dia));
    c.querySelectorAll('button[data-dia]:not([data-tem])').forEach(b => { if (tem.has(b.dataset.dia)) { b.dataset.tem = ''; b.ariaLabel += ', com evento'; } });
  };
  new MutationObserver(marca).observe(c, { childList: true, subtree: true }); marca(); // o calendário se redesenha ao trocar de mês
});
const confere = c => {
  const ruim = !c.checkValidity() || (c.required && !c.value.trim()), p = c.closest('.pp-campo')?.querySelector('.pp-ruim');
  c.setAttribute('aria-invalid', ruim); if (p) { p.hidden = !ruim; p.id ||= c.id + '-erro'; ruim ? c.setAttribute('aria-describedby', p.id) : c.removeAttribute('aria-describedby'); }
  return !ruim;
};
document.addEventListener('submit', e => {
  const f = e.target; if (!f.matches('[data-pp-l-confere]')) return;
  e.preventDefault(); const ruins = [...f.querySelectorAll('input:not([type=hidden],[type=file]),textarea,select')].filter(c => (c.required || c.value) && !confere(c));
  ruins.length ? ruins[0].focus() : f.dispatchEvent(new CustomEvent('pp-l-ok', { bubbles: true }));
});
document.addEventListener('input', e => { if (e.target.closest?.('[data-pp-l-confere]') && e.target.getAttribute('aria-invalid') === 'true') confere(e.target); });
}
