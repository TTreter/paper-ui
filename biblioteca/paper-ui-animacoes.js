/* Paper UI: transições e animações. Carregue depois do paper-ui.js.
   API: PaperUI.trocar(palco, tela, {tipo, volta, origem}), .entrar(el, tipo), .sair(el, tipo, {remover}),
   .acomodar(lista, mudanca), .crescer(origem, dialogo), .recolher(dialogo), .rotulo(el, texto),
   .altura(el, mudanca), .voar(el, destino), .gesto(el, tipo).
   Todas respeitam o ritmo e o movimento reduzido, e devolvem uma Promise que resolve no fim. */
(() => {
if (!window.PaperUI) return;
const P = PaperUI, { $$, calmo, emite, limita, ritmo, acha } = P.util, raiz = document.documentElement;
const cria = (c, css) => { const e = document.createElement('div'); if (c) e.className = c; if (css) e.style.cssText = css; return e; };
const sorte = s => () => (s = (s * 16807) % 2147483647) / 2147483647;

/* ---------- Curvas ---------- */
const FINO = [.2, .7, .3, 1], CARTAO = [.3, 0, .2, 1], VINCO = [.5, 0, .2, 1], MOLA = [.3, 1.3, .5, 1], CAI = [.5, 0, .9, .5], RETA = [0, 0, 1, 1];
const bz = c => `cubic-bezier(${c})`, espelho = ([a, b, c, d]) => [1 - c, 1 - d, 1 - a, 1 - b];
const curvaEm = ([a, b, c, d], x) => { if (x <= 0 || x >= 1) return limita(x, 0, 1); let i = 0, f = 1, t = x; for (let k = 0; k < 22; k++) { t = (i + f) / 2; 3 * a * t * (1 - t) ** 2 + 3 * c * t * t * (1 - t) + t ** 3 < x ? i = t : f = t; } return 3 * b * t * (1 - t) ** 2 + 3 * d * t * t * (1 - t) + t ** 3; };
/* Movimentos que o CSS não interpola bem viram uma lista de quadros já com a curva dentro */
const amostra = (f, curva, n = 16) => Array.from({ length: n + 1 }, (_, i) => ({ ...f(curvaEm(curva, i / n), i / n), easing: 'linear' }));

/* ---------- Cena: várias animações que começam, invertem e terminam juntas ----------
   Todas recebem a mesma duração total, para que inverter no meio devolva cada peça na ordem certa. */
function cena(ref, volta) {
  const l = [], desfaz = [], k = ritmo(), quadros = +ref?.closest?.('[data-pp-quadros]')?.dataset.ppQuadros || 0;
  const c = {
    volta, anims: [],
    curva: v => volta ? espelho(v) : v,
    a(el, kf, { dur = 320, atraso = 0, curva = FINO } = {}) { l.push([el, kf.map(q => ({ easing: bz(c.curva(curva)), ...q })), dur * k, atraso * k]); return c; },
    am(el, f, { dur = 320, atraso = 0, curva = FINO } = {}, n) { l.push([el, amostra(f, c.curva(curva), n), dur * k, atraso * k]); return c; },
    poe(el, o) { for (const p in o) { const v = el.style.getPropertyValue(p); el.style.setProperty(p, o[p]); desfaz.push(() => v ? el.style.setProperty(p, v) : el.style.removeProperty(p)); } return c; },
    junto(pai, no) { pai.append(no); desfaz.push(() => no.remove()); return no; },
    toca() {
      const T = Math.max(...l.map(x => x[2] + x[3]), 1);
      c.anims = l.map(([el, kf, dur, at]) => el.animate(kf, { duration: dur, delay: volta ? T - dur - at : at, endDelay: volta ? at : T - dur - at, fill: 'both', direction: volta ? 'reverse' : 'normal', easing: quadros ? `steps(${Math.max(3, Math.round(dur / 1000 * quadros))})` : 'linear' }));
      return Promise.all(c.anims.map(a => a.finished)).then(() => true, () => false);
    },
    inverte() { c.anims.forEach(a => a.reverse()); },
    apressa() { c.anims.forEach(a => a.updatePlaybackRate(4 * Math.sign(a.playbackRate || 1))); },
    limpa() { desfaz.splice(0).reverse().forEach(f => f()); c.anims.forEach(a => a.cancel()); },
  };
  return c;
}

/* ---------- Cópias: um pedaço de papel é uma cópia recortada da tela ---------- */
function copia(el) {
  const c = el.cloneNode(true), de = [el, ...$$('*', el)], para = [c, ...$$('*', c)];
  de.forEach((o, i) => {
    const n = para[i];
    if (o.tagName === 'CANVAS' && o.width && o.height) try { n.getContext('2d').drawImage(o, 0, 0); } catch {}
    if (/^(INPUT|TEXTAREA|SELECT)$/.test(o.tagName) && o.type !== 'file') { n.removeAttribute('name'); n.value = o.value; if ('checked' in o) n.checked = o.checked; }
    if (o.scrollTop || o.scrollLeft) (c.rolagens ||= []).push([i, o.scrollLeft, o.scrollTop]);
    for (const a of ['id', 'for', 'autofocus', 'data-pp-entra']) n.removeAttribute(a);
  });
  c.hidden = false; c.inert = true;
  return c;
}
const rola = c => c.rolagens?.forEach(([i, x, y]) => { const n = i ? $$('*', c)[i - 1] : c; n.scrollLeft = x; n.scrollTop = y; });
const novaCamada = (css = '') => { const d = cria('pp-an-camada', css); d.dataset.ppRetrato = ''; d.setAttribute('aria-hidden', 'true'); return d; };
/* pedaço (x, y, w, h) da tela, sem o resto */
function pedaco(modelo, W, H, x, y, w, h, forma) {
  const d = cria('pp-an-pedaco', `left:${x}px;top:${y}px;width:${w}px;height:${h}px;${forma ? `clip-path:${forma};overflow:visible` : ''}`), c = modelo.cloneNode(true);
  // cloneNode não leva o que foi digitado nem o desenho do canvas: copia de novo a partir do modelo
  $$('input,textarea,select,canvas', modelo).forEach((o, i) => { const n = $$('input,textarea,select,canvas', c)[i]; if (o.tagName === 'CANVAS') { if (o.width && o.height) n.getContext('2d').drawImage(o, 0, 0); } else { if (o.type !== 'file') n.value = o.value; if ('checked' in o) n.checked = o.checked; } });
  c.rolagens = modelo.rolagens; c.inert = true;
  c.style.cssText += `;position:absolute;left:${-x}px;top:${-y}px;width:${W}px;height:${H}px;margin:0;translate:none;rotate:none;scale:none;transform:none;visibility:visible;max-width:none;max-height:none;min-height:0`;
  d.append(c); return d;
}
const veu = (pai, css = '') => { const s = cria('pp-an-veu', css); pai.append(s); return s; };

/* contorno irregular, de 0 a 1, sempre igual para a mesma semente */
const dentes = (n, amp, semente) => { const r = sorte(semente); let y = 0; return Array.from({ length: n + 1 }, () => (y = limita(y + (r() - .5) * amp, -amp, amp))); };

/* ---------- Trocas de tela ----------
   Cada efeito recebe { c, A, B, W, H, L, o }: a cena, quem sai, quem entra, o tamanho, a camada das peças e o ponto de origem. */
const TROCAS = {
  folha({ c, A, B, L }) {
    c.poe(B, { 'z-index': 2, 'box-shadow': 'var(--pp-n4)' }).a(B, [{ transform: 'translateX(102%)' }, { transform: 'none' }], { dur: 420 });
    c.a(A, [{ transform: 'none' }, { transform: 'translateX(-14%)' }], { dur: 420 });
    L.style.zIndex = 1; c.a(veu(L), [{ opacity: 0 }, { opacity: .16 }], { dur: 420 });
  },
  virar({ c, A, W, H, L }) { // seis tiras encadeadas: a ponta vai na frente e a folha curva, em vez de girar como uma placa
    const m = copia(A), n = 6, w = W / n, dur = 620, ang = (i, e) => (-98 * e - i * 9 * Math.sin(Math.PI * e)) / 57.2958; c.poe(A, { visibility: 'hidden' });
    const s = cria('pp-an-veu pp-an-sombra-esq'); L.append(s); c.a(s, [{ opacity: .5 }, { opacity: 0 }], { dur, curva: CARTAO });
    for (let i = 0; i < n; i++) {
      const f = pedaco(m, W, H, i * w, 0, w + (i < n - 1 ? .8 : 0), H), v = veu(f); f.style.left = 0; f.style.transformOrigin = '0 50%'; L.append(f);
      c.am(f, e => { let x = 0, z = 0; for (let k = 0; k < i; k++) { const a = ang(k, e); x += w * Math.cos(a); z -= w * Math.sin(a); } return { transform: `translate3d(${x.toFixed(2)}px,0,${z.toFixed(2)}px) rotateY(${ang(i, e).toFixed(4)}rad)` }; }, { dur, curva: CARTAO }, 24);
      c.am(v, e => ({ opacity: (.3 * Math.sin(Math.PI * Math.min(1, e * 1.1)) * (.4 + .6 * i / n)).toFixed(3) }), { dur, curva: CARTAO });
    }
  },
  meio({ c, A, B, W, H, L }) { // a metade de cima tomba sobre a de baixo
    const a = copia(A), b = copia(B), h = H / 2, dur = 560, op = { dur, curva: VINCO }; c.poe(A, { visibility: 'hidden' });
    const base = pedaco(a, W, H, 0, h, W, h), f = pedaco(a, W, H, 0, 0, W, h + .5), v = pedaco(b, W, H, 0, h, W, h), sb = veu(base), sf = veu(f), sv = veu(v);
    f.style.transformOrigin = `50% ${h}px`; v.style.transformOrigin = '50% 0'; L.append(base, f, v);
    c.am(f, e => ({ transform: `rotateX(${-180 * e}deg)`, opacity: e < .5 ? 1 : 0 }), op, 24).am(v, e => ({ transform: `rotateX(${180 - 180 * e}deg)`, opacity: e < .5 ? 0 : 1 }), op, 24);
    c.am(sf, e => ({ opacity: Math.min(.3, e * .6) }), op).am(sv, e => ({ opacity: Math.max(0, .3 - Math.max(0, e - .5) * .6) }), op).am(sb, e => ({ opacity: .3 * e }), op);
  },
  sanfona({ c, A, B, W, H, L }) { // uma folha se fecha em pregas enquanto a outra se estica
    const n = 6, w = W / n, dur = 620; c.poe(A, { visibility: 'hidden' }).poe(B, { visibility: 'hidden' });
    [[copia(A), 0], [copia(B), 1]].forEach(([m, q]) => {
      for (let i = 0; i < n; i++) {
        const d = pedaco(m, W, H, i * w, 0, w + .8, H), s = veu(d), par = i % 2 === 0; d.style.left = 0; d.style.transformOrigin = '0 50%'; L.append(d);
        c.am(d, e => { const cs = q ? e : 1 - e, sn = Math.sqrt(1 - cs * cs), g = Math.acos(limita(cs, 0, 1)) * 57.2958, x = (q ? W * (1 - e) : 0) + i * w * cs; return { transform: `translate3d(${x.toFixed(2)}px,0,${(par ? 0 : -w * sn).toFixed(2)}px) rotateY(${(par ? g : -g).toFixed(2)}deg)` }; }, { dur, curva: CARTAO }, 24);
        c.am(s, e => { const cs = q ? e : 1 - e; return { opacity: ((1 - cs) * (par ? .34 : .1)).toFixed(3) }; }, { dur, curva: CARTAO });
      }
    });
  },
  porta({ c, A, W, H, L }) {
    const m = copia(A), w = W / 2, dur = 560; c.poe(A, { visibility: 'hidden' });
    [0, 1].forEach(i => { const d = pedaco(m, W, H, i * w, 0, w, H), s = veu(d); d.style.transformOrigin = i ? '100% 50%' : '0 50%'; L.append(d);
      c.a(d, [{ transform: 'rotateY(0deg)' }, { transform: `rotateY(${i ? 100 : -100}deg)` }], { dur, curva: VINCO }); c.a(s, [{ opacity: 0 }, { opacity: .32 }], { dur, curva: VINCO }); });
  },
  baralho({ c, A, B }) {
    c.poe(A, { 'box-shadow': 'var(--pp-n3)' }).poe(B, { 'z-index': 1, 'box-shadow': 'var(--pp-n2)' });
    c.a(A, [{ transform: 'none', zIndex: 2, easing: bz(c.curva(CARTAO)) }, { transform: 'translate(64%,-2%) rotate(4deg)', zIndex: 2, offset: .5, easing: bz(c.curva(CARTAO)) }, { transform: 'translate(64%,-2%) rotate(4deg)', zIndex: 0, offset: .501, easing: bz(c.curva(CARTAO)) }, { transform: 'scale(.95)', zIndex: 0 }], { dur: 560 });
    c.a(B, [{ transform: 'scale(.95)' }, { transform: 'none' }], { dur: 380, atraso: 120 });
  },
  enrolar({ c, A, W, H, L }) { // o rolo sobe e engrossa conforme recolhe a folha
    const r = cria('pp-an-rolo', `width:${W}px`), dur = 560; L.append(r); L.style.zIndex = 3; c.poe(A, { 'z-index': 2 });
    c.a(A, [{ clipPath: 'inset(0 0 0 0)' }, { clipPath: 'inset(0 0 100% 0)' }], { dur, curva: CARTAO });
    c.a(r, [{ transform: `translateY(${H}px) scaleY(.35)` }, { transform: 'translateY(-46px) scaleY(1)' }], { dur, curva: CARTAO });
  },
  bolso({ c, A, B, W, H, L }) { // a folha desce para dentro do bolso e outra sobe dele
    const b = cria('pp-an-bolso', `width:${W}px`); L.append(b); L.style.zIndex = 3; c.poe(A, { 'z-index': 2 }).poe(B, { 'z-index': 2 });
    c.a(b, [{ transform: 'translateY(110%)', easing: bz(FINO) }, { transform: 'none', offset: .22, easing: 'linear' }, { transform: 'none', offset: .8, easing: bz(CAI) }, { transform: 'translateY(110%)' }], { dur: 760 });
    c.a(A, [{ transform: 'none' }, { transform: `translateY(${H}px)` }], { dur: 280, atraso: 120, curva: CARTAO });
    c.a(B, [{ transform: `translateY(${H}px)` }, { transform: 'none' }], { dur: 330, atraso: 300 });
  },
  tiras({ c, A, W, H, L }) {
    const m = copia(A), n = 7, w = W / n, r = sorte(31); c.poe(A, { visibility: 'hidden' });
    for (let i = 0; i < n; i++) { const d = pedaco(m, W, H, i * w, 0, w + .6, H); d.style.transformOrigin = '50% 0'; d.style.zIndex = n - i; L.append(d);
      const g = (r() - .5) * 16; c.a(d, [{ transform: 'none', easing: bz(CAI) }, { transform: `translateY(${H * 1.12}px) rotate(${g.toFixed(1)}deg)` }], { dur: 440, atraso: i * 40 }); }
  },
  recorte({ c, B, W, H, L, o }) { // um furo de borda irregular cresce a partir do toque
    const n = 36, d = dentes(n, .07, 17), [x, y] = o, R = Math.hypot(Math.max(x, W - x), Math.max(y, H - y)) * 1.16;
    const forma = (f, dx = 0, dy = 0) => `polygon(${Array.from({ length: n }, (_, i) => { const a = i / n * 6.2832, q = Math.max(0, f) * (1 + d[i]); return `${(x + dx + Math.cos(a) * q).toFixed(1)}px ${(y + dy + Math.sin(a) * q).toFixed(1)}px`; })})`;
    const s = cria('pp-an-furo pp-an-furo-sombra'), b = cria('pp-an-furo'); L.append(s, b); L.style.zIndex = 1; c.poe(B, { 'z-index': 2 });
    const op = { dur: 560, curva: [.35, 0, .3, 1] };
    c.a(s, [{ clipPath: forma(0) }, { clipPath: forma(R + 12, 3, 5) }], op).a(b, [{ clipPath: forma(0) }, { clipPath: forma(R + 9) }], op).a(B, [{ clipPath: forma(0) }, { clipPath: forma(R) }], op);
  },
  rasgar({ c, A, W, H, L }) {
    const m = copia(A), n = 26, d = dentes(n, 7, 91), meio = W * .52, px = (k, e) => Array.from({ length: n + 1 }, (_, i) => `${(meio + d[i] * 2 + e + (i % 2 ? k : 0)).toFixed(1)}px ${(i / n * H).toFixed(1)}px`);
    c.poe(A, { visibility: 'hidden' });
    [0, 1].forEach(i => {
      const g = cria('pp-an-metade', `width:${W}px;height:${H}px;transform-origin:${meio}px 100%`), borda = cria('pp-an-fibra'), lado = (k, e) => i ? `polygon(${px(k, e)},${W}px ${H}px,${W}px 0)` : `polygon(0 0,${px(k, e)},0 ${H}px)`;
      borda.style.clipPath = lado(i ? -3 : 3, i ? -4 : 4); g.append(borda, pedaco(m, W, H, 0, 0, W, H, lado(0, 0))); L.append(g);
      const s = i ? 1 : -1; c.a(g, [{ transform: 'none', easing: bz(VINCO) }, { transform: `translate(${s * 5}px,0) rotate(${s * 7}deg)`, offset: .5, easing: bz(CAI) }, { transform: `translate(${s * W * .75}px,${H * .5}px) rotate(${s * 26}deg)` }], { dur: 720 });
    });
  },
  amassar({ c, A, W, H, L }) {
    const n = 24, r = sorte(57), m = copia(A), g = cria('pp-an-metade', `width:${W}px;height:${H}px`), R = Math.min(W, H) * .46;
    const reto = [], bola = []; for (let i = 0; i < n; i++) { const a = i / n * 6.2832, x = Math.cos(a), y = Math.sin(a), q = 1 / Math.max(Math.abs(x) / (W / 2), Math.abs(y) / (H / 2)), b = R * (.84 + r() * .2); reto.push(`${(W / 2 + x * q).toFixed(1)}px ${(H / 2 + y * q).toFixed(1)}px`); bola.push(`${(W / 2 + x * b).toFixed(1)}px ${(H / 2 + y * b).toFixed(1)}px`); }
    // os cantos da folha caem entre dois pontos: aproxima o ponto mais perto de cada canto
    [[0, 0], [W, 0], [W, H], [0, H]].forEach(([x, y]) => { let k = 0, melhor = 1e9; reto.forEach((p, i) => { const [a, b] = p.split(' ').map(parseFloat), q = Math.hypot(a - x, b - y); if (q < melhor) { melhor = q; k = i; } }); reto[k] = `${x}px ${y}px`; });
    const f = pedaco(m, W, H, 0, 0, W, H, 'none'), v = cria('pp-an-veu pp-an-vincos'); f.append(v); g.append(f); L.append(g); c.poe(A, { visibility: 'hidden' });
    c.a(f, [{ clipPath: `polygon(${reto})` }, { clipPath: `polygon(${bola})` }], { dur: 380, curva: CARTAO }); c.a(v, [{ opacity: 0 }, { opacity: 1 }], { dur: 300 });
    c.a(g, [{ transform: 'none', easing: bz(CARTAO) }, { transform: 'scale(.42) rotate(-24deg)', offset: .56, easing: bz(CAI) }, { transform: `translate(${W * .1}px,${H * .85}px) scale(.38) rotate(70deg)` }], { dur: 720 });
  },
  soltar({ c, A, H }) { // o alfinete sai de um lado, a folha pende e cai
    c.poe(A, { 'z-index': 2, 'transform-origin': '14px 10px', 'box-shadow': 'var(--pp-n3)' });
    c.a(A, [{ transform: 'none', easing: bz(CARTAO) }, { transform: 'rotate(9deg)', offset: .38, easing: bz(CARTAO) }, { transform: 'rotate(6.500deg)', offset: .55, easing: bz(CAI) }, { transform: `translateY(${H * 1.25}px) rotate(17deg)` }], { dur: 760 });
  },
};
const SEM_VOLTA = ['tiras', 'recorte', 'rasgar', 'amassar', 'soltar']; // voltar repete o gesto, não desfaz
const telas = p => [...p.children].filter(t => t.matches('.pp-an-tela'));

function trocar(alvo, para, { tipo, volta, origem } = {}) {
  const p = acha(alvo), ts = telas(p), t = p.ppTroca, atual = t ? t.B : ts.find(x => !x.hidden) || ts[0], i = ts.indexOf(atual);
  const B = typeof para === 'number' ? ts[(i + para + ts.length) % ts.length] : acha(para);
  if (!B || B === atual) return t?.fim || Promise.resolve();
  volta ??= typeof para === 'number' ? para < 0 : ts.indexOf(B) < i;
  if (t) { // clique no meio do caminho: volta de onde está, ou termina depressa e segue
    if (B === t.A) { t.c.inverte(); [t.A, t.B] = [t.B, t.A]; avisa(p, t); return t.fim; }
    t.fila = [B, { tipo, volta, origem }]; t.c.apressa(); return t.fim;
  }
  tipo = tipo || p.dataset.tipo || 'folha'; const A = atual, W = p.clientWidth, H1 = A.offsetHeight; B.hidden = false; const H2 = B.offsetHeight, H = Math.max(H1, H2);
  const rev = volta && !SEM_VOLTA.includes(tipo), c = cena(p, rev), n = p.ppTroca = { A, B, c };
  c.poe(p, { overflow: 'clip' });
  if (calmo()) { c.volta = false; c.poe(A, { 'z-index': 2 }).a(A, [{ opacity: 1 }, { opacity: 0 }], { dur: 140, curva: RETA }); }
  else {
    for (const x of [A, B]) c.poe(x, { 'min-height': H + 'px' });
    if (H1 !== H2) c.a(p, [{ height: (rev ? H2 : H1) + 'px' }, { height: (rev ? H1 : H2) + 'px' }], { dur: 420, curva: CARTAO });
    const L = c.junto(p, novaCamada(`width:${W}px;height:${H}px`)), r = p.getBoundingClientRect(), o = origem ? [limita(origem[0] - r.left, 0, W), limita(origem[1] - r.top, 0, H)] : [W / 2, H / 2];
    if (tipo === 'recorte') c.poe(A, { 'z-index': 0 }); else if (!rev && !['folha', 'baralho', 'bolso'].includes(tipo)) c.poe(A, { 'z-index': 1 });
    (TROCAS[tipo] || TROCAS.folha)({ c, A: rev ? B : A, B: rev ? A : B, W, H, L, o }); $$('.pp-an-pedaco>*', L).forEach(rola);
  }
  avisa(p, n);
  return n.fim = c.toca().then(() => {
    n.A.hidden = true; c.limpa(); for (const x of [n.A, n.B]) x.inert = false; p.ppTroca = null;
    emite(p, 'pp-trocou', { tela: n.B }); if (n.fila) return trocar(p, ...n.fila);
  });
}
function avisa(p, { A, B }) {
  const foco = A.contains(document.activeElement); A.inert = true; B.inert = false;
  if (foco) { if (!B.hasAttribute('tabindex')) B.tabIndex = -1; B.focus({ preventScroll: true }); }
  const ts = telas(p); emite(p, 'pp-troca', { tela: B, anterior: A, posicao: ts.indexOf(B) });
  if (p.id) $$(`[data-pp-tela][data-pp-palco="#${CSS.escape(p.id)}"]`).forEach(b => { if (b.dataset.ppTela[0] === '#') b.setAttribute('aria-current', acha(b.dataset.ppTela) === B); });
}
document.addEventListener('click', e => {
  const b = e.target.closest?.('[data-pp-tela]'); if (!b || b.closest('[data-pp-manual]')) return;
  const d = b.dataset, p = d.ppPalco ? acha(d.ppPalco) : b.closest('.pp-an-palco') || acha(d.ppTela)?.closest('.pp-an-palco'); if (!p) return;
  if (b.tagName === 'A') e.preventDefault();
  trocar(p, d.ppTela === 'proxima' ? 1 : d.ppTela === 'anterior' ? -1 : d.ppTela, { tipo: d.tipo, origem: e.detail ? [e.clientX, e.clientY] : undefined });
});

/* ---------- Entradas e saídas ----------
   Descritas sempre como entrada; a saída toca ao contrário, em 75% do tempo. */
const irmaoCamada = (c, el) => { const L = novaCamada(`inset:auto;left:${el.offsetLeft}px;top:${el.offsetTop}px;width:${el.offsetWidth}px;height:${el.offsetHeight}px`); el.after(L); c.solta.push(() => L.remove()); return L; };
const quina = (n, amp, s) => dentes(n, amp, s);
const ENTRADAS = {
  pousar: (el, c) => { c.a(el, [{ transform: 'translate(-8px,-30px) rotate(-3deg) scale(1.05)' }, { transform: 'none' }], { dur: 420 }).a(el, [{ opacity: 0 }, { opacity: 1 }], { dur: 200, curva: RETA }); },
  desdobrar: (el, c) => { // três partes: cada uma abre sobre o vinco da anterior
    const W = el.offsetWidth, H = el.offsetHeight, n = 3, h = H / n, m = copia(el), L = irmaoCamada(c, el), op = { dur: 560, curva: RETA }; c.poe(el, { visibility: 'hidden' });
    const abre = (i, x) => Math.PI * (1 - curvaEm(VINCO, limita((x - (i - 1) * .36) / .64, 0, 1))), ang = (i, x) => i ? (i > 1 ? abre(1, x) - abre(2, x) : abre(1, x)) : 0;
    c.a(L, [{ transform: 'translateY(-10px)', opacity: 0 }, { transform: 'none', opacity: 1 }], { dur: 150 });
    for (let i = 0; i < n; i++) {
      const f = pedaco(m, W, H, 0, i * h, W, h + (i < n - 1 ? .6 : 0)), s = veu(f), v = cria('pp-an-verso'); f.append(v); f.style.top = 0; f.style.transformOrigin = '50% 0'; f.style.boxShadow = 'var(--pp-n1)'; L.append(f); if (!i) { v.remove(); continue; }
      c.am(f, (e, x) => { let y = h, z = 0; for (let k = 1; k < i; k++) { y += h * Math.cos(ang(k, x)); z += h * Math.sin(ang(k, x)); } return { transform: `translate3d(0,${y.toFixed(2)}px,${z.toFixed(2)}px) rotateX(${ang(i, x).toFixed(4)}rad)` }; }, op, 30);
      c.am(v, (e, x) => ({ opacity: Math.cos(ang(i, x)) < 0 ? 1 : 0 }), op, 30).am(s, (e, x) => ({ opacity: (.3 * Math.abs(Math.sin(ang(i, x)))).toFixed(3) }), op, 30);
    }
  },
  desenrolar: (el, c) => { const H = el.offsetHeight, L = irmaoCamada(c, el), r = cria('pp-an-rolo', 'width:100%'); L.append(r);
    c.a(el, [{ clipPath: 'inset(0 0 100% 0)' }, { clipPath: 'inset(0 0 0% 0)' }], { dur: 560, curva: CARTAO }).a(r, [{ transform: 'translateY(-12px) scaleY(1)', opacity: 1 }, { transform: `translateY(${H - 12}px) scaleY(.4)`, opacity: 1 }], { dur: 560, curva: CARTAO }).a(r, [{ opacity: 1 }, { opacity: 0 }], { dur: 120, atraso: 520 }); },
  erguer: (el, c) => { c.poe(el, { 'transform-origin': '50% 100%' }).a(el, [{ transform: 'perspective(900px) rotateX(-88deg)', easing: bz(c.curva(FINO)) }, { transform: 'perspective(900px) rotateX(7deg)', offset: .72, easing: bz(c.curva(CARTAO)) }, { transform: 'perspective(900px) rotateX(0deg)' }], { dur: 480 }).a(el, [{ opacity: 0 }, { opacity: 1 }], { dur: 90, curva: RETA }); },
  fenda: (el, c) => { c.a(el, [{ transform: 'translateY(-100%)', clipPath: 'inset(100% -40px -40px -40px)' }, { transform: 'none', clipPath: 'inset(0% -40px -40px -40px)' }], { dur: 480, curva: CARTAO }); const L = irmaoCamada(c, el), f = cria('pp-an-fenda'); L.append(f); c.a(f, [{ opacity: 1 }, { opacity: 1, offset: .8 }, { opacity: 0 }], { dur: 620, curva: RETA }); },
  carimbar: (el, c) => { c.a(el, [{ transform: 'scale(1.45) rotate(-7deg)', easing: bz(c.curva(CAI)) }, { transform: 'scale(.97) rotate(.6deg)', offset: .55, easing: bz(c.curva(FINO)) }, { transform: 'none' }], { dur: 360 }).a(el, [{ opacity: 0 }, { opacity: 1 }], { dur: 150, curva: RETA }); },
  colar: (el, c, sai) => { el.classList.add('pp-an-colado'); if (sai) c.solta.push(() => el.classList.remove('pp-an-colado'));
    c.a(el, [{ transform: 'translate(14px,-20px) rotate(5deg)' }, { transform: 'rotate(var(--giro,-1.2deg))' }], { dur: 380 }).a(el, [{ opacity: 0 }, { opacity: 1 }], { dur: 180, curva: RETA });
    ['::before', '::after'].forEach((pseudo, i) => c.ps(el, pseudo, [{ scale: '0 1', opacity: 0 }, { scale: '1 1', opacity: 1 }], { dur: 200, atraso: 300 + i * 110 })); },
  soprar: (el, c) => { c.am(el, (e, x) => { const q = 1 - e; return { transform: `translate(${(-170 * q).toFixed(1)}px,${(-70 * q + 26 * Math.sin(e * 6.28) * q).toFixed(1)}px) rotate(${(-16 * q + 9 * Math.sin(e * 9.4) * q).toFixed(2)}deg)` }; }, { dur: 760 }, 24).a(el, [{ opacity: 0 }, { opacity: 1 }], { dur: 260, curva: RETA }); },
  montar: (el, c) => { const r = sorte(23); [...el.children].forEach((f, i) => { const k = Math.min(i, 5) * 60, g = (r() - .5) * 22, x = (r() - .5) * 90, y = 26 + r() * 30; c.a(f, [{ transform: `translate(${x.toFixed(0)}px,${y.toFixed(0)}px) rotate(${g.toFixed(1)}deg)` }, { transform: 'none' }], { dur: 420, atraso: k }).a(f, [{ opacity: 0 }, { opacity: 1 }], { dur: 180, atraso: k, curva: RETA }); }); },
  rasgo: (el, c) => { const n = 22, d = quina(n, 9, 71), f = x => `polygon(-40px -40px,${d.map((v, i) => `calc(${x}% + ${(v * 1.6 + (i % 2 ? 4 : 0)).toFixed(1)}px) ${(i / n * 100).toFixed(1)}%`)},-40px calc(100% + 40px))`; c.a(el, [{ clipPath: f(-12) }, { clipPath: f(112) }], { dur: 560, curva: CARTAO }); },
};
function anima(el, tipo, sai, { tempo = 1 } = {}) {
  el.ppCena?.c.limpaTudo();
  const c = cena(el, sai), a0 = c.a, am0 = c.am, solta = c.solta = [], ps = [], t = tempo * (sai ? .75 : 1), em = o => ({ ...o, dur: (o?.dur ?? 320) * t, atraso: (o?.atraso ?? 0) * t });
  c.a = (e, k, o) => a0(e, k, em(o)); c.am = (e, f, o, n) => am0(e, f, em(o), n); c.ps = (e, p, k, o) => ps.push([e, p, k, em(o)]);
  if (calmo()) a0(el, [{ opacity: 0 }, { opacity: 1 }], { dur: 120, curva: RETA }), tipo === 'colar' && el.classList.toggle('pp-an-colado', !sai);
  else (ENTRADAS[tipo] || ENTRADAS.pousar)(el, c, sai);
  if (el.nextElementSibling?.matches('.pp-an-camada')) $$('.pp-an-pedaco>*', el.nextElementSibling).forEach(rola);
  const k = ritmo(), T = c.toca(), total = c.anims[0]?.effect.getComputedTiming().endTime || 0;
  ps.forEach(([e, p, kf, o]) => { const dur = o.dur * k, at = o.atraso * k; c.anims.push(e.animate(kf, { pseudoElement: p, duration: dur, delay: sai ? Math.max(0, total - dur - at) : at, endDelay: 0, fill: 'both', direction: sai ? 'reverse' : 'normal', easing: bz(FINO) })); });
  const st = el.ppCena = { c, sai, tipo };
  c.limpaTudo = () => { solta.splice(0).forEach(f => f()); c.limpa(); if (el.ppCena === st) el.ppCena = null; };
  st.fim = T.then(ok => { if (ok && el.ppCena === st) termina(el, st); });
  return st;
}
/* No fim, vale o sentido em que a animação terminou, porque ela pode ter sido invertida no meio. */
function termina(el, { c, sai, remover }) {
  if (!sai) { c.limpaTudo(); emite(el, 'pp-entrou'); return; }
  const some = () => { remover ? el.remove() : el.hidden = true; c.limpaTudo(); }; emite(el, 'pp-saiu', { elemento: el });
  el.parentElement?.matches('.pp-an-lista') ? acomodar(el.parentElement, some) : some();
}
const inverteu = (el, tipo, sai) => { const s = el.ppCena; if (s?.tipo !== tipo || s.sai === sai) return; s.sai = sai; s.c.inverte(); return s.fim; };
/* Entrar: mostra (tira hidden) e anima. Sair: anima e esconde; com remover, tira do documento. Em .pp-an-lista, os vizinhos se acomodam. */
function entrar(alvo, tipo, op) {
  const el = acha(alvo); tipo = tipo || el.dataset.ppEntra || 'pousar'; const meio = inverteu(el, tipo, false); if (meio) return meio;
  const faz = () => { el.hidden = false; el.dataset.ppVisto = ''; };
  el.hidden && el.parentElement?.matches('.pp-an-lista') ? acomodar(el.parentElement, faz, { semNovos: true }) : faz();
  return anima(el, tipo, false, op).fim;
}
function sair(alvo, tipo, { remover, ...op } = {}) {
  const el = acha(alvo); if (el.hidden) return Promise.resolve(); if (el.ppCena?.sai) return el.ppCena.fim; el.dataset.ppVisto = ''; tipo = tipo || el.dataset.ppEntra || 'pousar';
  const meio = inverteu(el, tipo, true); if (meio) { el.ppCena.remover = remover; return meio; }
  const st = anima(el, tipo, true, op); st.remover = remover; return st.fim;
}
/* data-pp-entra="pousar": anima uma vez, quando aparece na tela. data-pp-atraso soma milissegundos. */
raiz.classList.add('pp-an-pronto');
const vistas = new IntersectionObserver(es => {
  const ordem = new Map();
  es.forEach(({ target: el, isIntersecting: v, boundingClientRect: r, rootBounds: b }) => {
    if ('ppVisto' in el.dataset) return vistas.unobserve(el);
    if (!v) { if (b && r.bottom < b.top) { el.dataset.ppVisto = ''; vistas.unobserve(el); } return; } // já ficou para trás: aparece sem animar
    vistas.unobserve(el); const n = ordem.get(el.parentElement) || 0; ordem.set(el.parentElement, n + 1);
    const at = (Math.min(n, 5) * 45 + (+el.dataset.ppAtraso || 0)) * ritmo(); at && !calmo() ? setTimeout(() => el.isConnected && !('ppVisto' in el.dataset) && entrar(el), at) : entrar(el);
  });
}, { threshold: .12 });
P.registrar('[data-pp-entra]', el => { if (!el.closest('[data-pp-retrato]') && !('ppVisto' in el.dataset) && !el.hidden) vistas.observe(el); });
document.addEventListener('focusin', e => { const el = e.target.closest?.('[data-pp-entra]:not([data-pp-visto])'); if (el) el.dataset.ppVisto = ''; });
document.addEventListener('click', e => { const b = e.target.closest?.('[data-pp-entrar],[data-pp-sair]'); if (!b || b.closest('[data-pp-manual]')) return; const d = b.dataset; d.ppEntrar ? entrar(d.ppEntrar, d.tipo) : sair(d.ppSair, d.tipo); });

/* ---------- Acomodar: a lista muda e cada peça desliza até o novo lugar ---------- */
function acomodar(alvo, mudanca, { semNovos } = {}) {
  const p = acha(alvo), vis = () => [...p.children].filter(e => !e.matches('[data-pp-retrato]') && e.offsetParent !== null || getComputedStyle(e).position === 'fixed');
  const antes = new Map(vis().map(e => [e, e.getBoundingClientRect()])), H1 = p.offsetHeight, pr = p.getBoundingClientRect(), fotos = new Map();
  if (calmo()) { mudanca(); return Promise.resolve(); }
  for (const e of antes.keys()) { e.ppAcomoda?.cancel(); fotos.set(e, [e.offsetLeft, e.offsetTop, e.offsetWidth, e.offsetHeight]); }
  if (getComputedStyle(p).position === 'static') p.style.position = 'relative';
  p.ppAltura?.cancel(); const modelos = new Map([...antes.keys()].map(e => [e, e.ppCena ? null : e])); mudanca();
  const k = ritmo(), op = { duration: 340 * k, easing: bz(FINO) }, l = [], depois = vis(), H2 = p.offsetHeight, q = p.getBoundingClientRect();
  // quem saiu fica como cópia, some no lugar e não prende os outros
  for (const [e, r] of antes) if (!depois.includes(e) && modelos.get(e) && !e.ppCena) { const L = novaCamada(`inset:auto;left:${r.left - q.left - p.clientLeft}px;top:${r.top - q.top - p.clientTop}px;width:${r.width}px;height:${r.height}px;z-index:0`), d = pedaco(copia(e), r.width, r.height, 0, 0, r.width, r.height); d.style.overflow = 'visible'; L.append(d); p.append(L); l.push(L.animate([{ opacity: 1, transform: 'none' }, { opacity: 0, transform: 'scale(.94) rotate(-2deg)' }], { duration: 170 * k, easing: bz(FINO), fill: 'forwards' }).finished.then(() => L.remove(), () => L.remove())); }
  for (const e of depois) {
    const a = antes.get(e); if (!a) { if (!semNovos && !e.ppCena) l.push(entrar(e, 'pousar')); continue; }
    const b = e.getBoundingClientRect(), dx = a.left - b.left, dy = a.top - b.top; if (Math.abs(dx) + Math.abs(dy) < 1) continue;
    const an = e.animate([{ translate: `${dx}px ${dy}px` }, { translate: '0px 0px' }], op); e.ppAcomoda = an; l.push(an.finished.catch(() => {}));
  }
  if (H1 !== H2) { const an = p.ppAltura = p.animate([{ height: H1 + 'px' }, { height: H2 + 'px' }], op); l.push(an.finished.catch(() => {})); }
  return Promise.all(l);
}

/* ---------- Altura: o conteúdo muda e a folha cresce junto ---------- */
function altura(alvo, mudanca) {
  const e = acha(alvo), a = e.getBoundingClientRect().height; e.ppAltura?.cancel(); mudanca(e); const b = e.getBoundingClientRect().height; if (calmo() || Math.abs(a - b) < 1) return Promise.resolve();
  const an = e.ppAltura = e.animate([{ height: a + 'px', overflow: 'clip', boxSizing: 'border-box' }, { height: b + 'px', overflow: 'clip', boxSizing: 'border-box' }], { duration: (b > a ? 320 : 240) * ritmo(), easing: bz(FINO) }); return an.finished.catch(() => {});
}

/* ---------- Rótulo: o texto vira como ficha e a largura acompanha ---------- */
function rotulo(alvo, texto) {
  const e = acha(alvo), k = ritmo(), a = e.offsetWidth, velho = e.textContent; if (velho === texto) return Promise.resolve();
  e.ppRotulo?.(); e.textContent = texto; if (calmo()) return Promise.resolve();
  const b = e.offsetWidth, dentro = cria('pp-an-rotulo'), v = document.createElement('span'), n = document.createElement('span'); e.setAttribute('aria-label', texto); v.textContent = velho; n.textContent = texto; v.setAttribute('aria-hidden', 'true'); dentro.append(v, n); e.replaceChildren(dentro);
  const op = { duration: 260 * k, fill: 'both', easing: bz(FINO) }, l = [v.animate([{ transform: 'none', opacity: 1 }, { transform: 'rotateX(80deg)', opacity: 0 }], { ...op, duration: 150 * k, easing: bz(CARTAO) }), n.animate([{ transform: 'rotateX(-80deg)', opacity: 0 }, { transform: 'none', opacity: 1 }], { ...op, delay: 110 * k }), dentro.animate([{ width: a + 'px' }, { width: b + 'px' }], { ...op, duration: 300 * k })];
  let feito; const fim = e.ppRotulo = () => { if (feito) return; feito = 1; e.ppRotulo = null; e.textContent = texto; e.removeAttribute('aria-label'); }; return Promise.all(l.map(x => x.finished)).then(fim, () => {});
}

/* ---------- Crescer: o cartão vira a janela, e a janela volta para o cartão ---------- */
function quadrosCresce(o, d) {
  const a = o.getBoundingClientRect(), b = d.getBoundingClientRect(), s = 'round 14px';
  return [{ transform: `translate(${a.left - b.left}px,${a.top - b.top}px)`, clipPath: `inset(0px ${Math.max(0, b.width - a.width)}px ${Math.max(0, b.height - a.height)}px 0px ${s})` }, { transform: 'none', clipPath: `inset(0px 0px 0px 0px ${s})`, offset: .84 }, { transform: 'none', clipPath: `inset(-60px -60px -60px -60px ${s})` }]; // o fim abre espaço para a sombra
}
function crescer(origem, dialogo) {
  const o = acha(origem), d = acha(dialogo); if (d.open && !d.ppCresce?.fechando) return Promise.resolve();
  if (d.ppCresce?.fechando) { d.ppCresce.fechando = false; d.ppCresce.an.reverse(); d.classList.remove('pp-an-fecha'); return d.ppCresce.an.finished.catch(() => {}); }
  d.classList.add('pp-an-cresce'); d.showModal(); o.style.visibility = 'hidden';
  const an = d.animate(calmo() ? [{ opacity: 0 }, { opacity: 1 }] : quadrosCresce(o, d), { duration: (calmo() ? 120 : 420) * ritmo(), easing: bz(CARTAO) }); d.ppCresce = { o, an };
  if (!d.ppOuve) { d.ppOuve = 1;
    d.addEventListener('cancel', e => { if (d.ppCresce) { e.preventDefault(); recolher(d); } });
    d.addEventListener('close', () => { if (d.ppCresce) { d.ppCresce.o.style.visibility = ''; d.ppCresce = null; d.classList.remove('pp-an-cresce', 'pp-an-fecha'); } });
    d.addEventListener('click', e => { if (!d.ppCresce) return; const r = d.getBoundingClientRect(), fora = e.target === d && (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom); if (fora || e.target.closest('[data-pp-fecha]')) { e.preventDefault(); e.stopPropagation(); recolher(d); } }); }
  return an.finished.catch(() => {});
}
function recolher(dialogo) {
  const d = acha(dialogo), g = d.ppCresce; if (!g) { d.close(); return Promise.resolve(); } if (g.fechando) return Promise.resolve(); g.fechando = true; d.classList.add('pp-an-fecha');
  if (g.an.playState === 'running') g.an.reverse(); else g.an = d.animate((calmo() ? [{ opacity: 0 }, { opacity: 1 }] : quadrosCresce(g.o, d)).reverse().map(q => q.offset ? { ...q, offset: 1 - q.offset } : q), { duration: (calmo() ? 120 : 320) * ritmo(), easing: bz(CARTAO), fill: 'forwards' });
  const an = g.an; return an.finished.then(() => { if (!g.fechando) return; d.close(); an.cancel(); g.o.focus?.({ preventScroll: true }); }, () => {});
}
document.addEventListener('click', e => { const b = e.target.closest?.('[data-pp-cresce]'); if (b && !b.closest('[data-pp-manual]')) { e.preventDefault(); crescer(b, b.dataset.ppCresce); } });

/* ---------- Voar: a folha vira avião e vai até o destino ---------- */
function voar(alvo, destino) {
  const e = acha(alvo), d = acha(destino); if (calmo()) { gesto(d, 'salta'); return Promise.resolve(); }
  const a = e.getBoundingClientRect(), b = d.getBoundingClientRect(), k = ritmo(), W = a.width, H = a.height, L = novaCamada(`position:fixed;inset:auto;left:${a.left}px;top:${a.top}px;width:${W}px;height:${H}px;z-index:9999`), f = pedaco(copia(e), W, H, 0, 0, W, H, 'none'), v = cria('pp-an-aviao'); f.append(v); L.append(f); document.body.append(L);
  const T = 40, x0 = W / 2, y0 = H / 2, x1 = b.left + b.width / 2 - a.left, y1 = b.top + b.height / 2 - a.top, s = T / W, sy = T / H, alto = Math.min(y0, y1) - 70;
  // folha -> dardo: os quatro cantos correm até a silhueta do avião
  f.animate([{ clipPath: 'polygon(0 0,50% 0,100% 0,100% 100%,50% 100%,0 100%)', transform: 'none' }, { clipPath: 'polygon(0 0,50% 25%,100% 50%,100% 50%,50% 75%,0 100%)', transform: `scale(${(s * 1.5).toFixed(3)},${(sy * 1.1).toFixed(3)})` }], { duration: 340 * k, easing: bz(VINCO), fill: 'both' });
  v.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 260 * k, fill: 'both' });
  const cx = (x0 + x1) / 2, ponto = t => [(1 - t) ** 2 * x0 + 2 * t * (1 - t) * cx + t * t * x1, (1 - t) ** 2 * y0 + 2 * t * (1 - t) * alto + t * t * y1], dist = Math.hypot(x1 - x0, y1 - y0);
  const an = L.animate(amostra(t => { const [x, y] = ponto(t), [p, q] = ponto(Math.min(1, t + .02)), [m, n] = ponto(Math.max(0, t - .02)), g = Math.atan2(q - n, p - m) * 57.2958; return { transform: `translate(${(x - x0).toFixed(1)}px,${(y - y0).toFixed(1)}px) rotate(${g.toFixed(1)}deg) scale(${(1 - .45 * t).toFixed(3)})` }; }, [.45, .05, .55, .95], 24), { duration: limita(420 + dist * .35, 520, 800) * k, delay: 300 * k, fill: 'both' });
  return an.finished.then(() => { L.remove(); gesto(d, 'salta'); emite(d, 'pp-chegou', { elemento: e }); }, () => L.remove());
}

/* ---------- Gestos: chamar a atenção sem mudar nada ---------- */
const GESTOS = {
  nega: [[0, -7, 6, -4, 2, 0].map(x => ({ translate: x + 'px 0' })), 360], // campo ou botão recusado
  acena: [[0, -5, 4, -2.500, 1, 0].map(r => ({ rotate: r + 'deg' })), 620, '50% 0'], // pendurado, balança e para
  salta: [[{ translate: '0 0', scale: '1' }, { translate: '0 -9px', scale: '1.05', easing: bz(CAI) }, { translate: '0 0', scale: '.98' }, { translate: '0 0', scale: '1' }], 420],
  afunda: [[{ scale: '1' }, { scale: '.94' }, { scale: '1' }], 260],
  entorta: [[{ transform: 'none' }, { transform: 'perspective(700px) rotateY(16deg)' }, { transform: 'perspective(700px) rotateY(-9deg)' }, { transform: 'none' }], 620],
};
function gesto(alvo, tipo = 'salta') {
  const e = acha(alvo), [kf, t, o] = GESTOS[tipo] || GESTOS.salta; e.ppGesto?.cancel(); const v = e.style.transformOrigin;
  if (calmo()) return (e.ppGesto = e.animate([{ opacity: 1 }, { opacity: .55 }, { opacity: 1 }], { duration: 240 })).finished.catch(() => {});
  if (o) e.style.transformOrigin = o; const an = e.ppGesto = e.animate(kf.map(q => ({ easing: 'ease-in-out', ...q })), { duration: t * ritmo() }); return an.finished.then(() => { e.style.transformOrigin = v; }, () => { e.style.transformOrigin = v; });
}
document.addEventListener('click', e => { const b = e.target.closest?.('[data-pp-gesto]'); if (b && !b.closest('[data-pp-manual]')) gesto(b.dataset.alvo || b, b.dataset.ppGesto); });

/* ---------- Tinta: uma gota se espalha no ponto do toque ---------- */
document.addEventListener('pointerdown', e => {
  const b = e.target.closest?.('.pp-an-tinta'); if (!b || b.disabled || e.button || calmo()) return;
  const r = b.getBoundingClientRect(), x = e.clientX - r.left, y = e.clientY - r.top, R = Math.hypot(Math.max(x, r.width - x), Math.max(y, r.height - y)), g = document.createElement('span'), t = document.createElement('i'); g.className = 'pp-an-gota'; g.setAttribute('aria-hidden', 'true'); t.style.cssText = `left:${x - R}px;top:${y - R}px;width:${2 * R}px;height:${2 * R}px`; g.append(t); b.append(g);
  const k = ritmo(); t.animate([{ transform: 'scale(.08)' }, { transform: 'scale(1.08)' }], { duration: 420 * k, easing: bz(FINO), fill: 'both' }); g.animate([{ opacity: 1 }, { opacity: 1, offset: .4 }, { opacity: 0 }], { duration: 620 * k, fill: 'both' }).finished.then(() => g.remove(), () => g.remove());
});

/* ---------- Inclinar: a folha cede para o lado do ponteiro ---------- */
document.addEventListener('pointermove', e => {
  if (e.pointerType === 'touch' || calmo()) return; const c = e.target.closest?.('.pp-an-inclina'); if (!c) return; const r = (c.ppCaixa ||= c.getBoundingClientRect()), f = c.firstElementChild;
  f.style.setProperty('--ry', limita((e.clientX - r.left) / r.width - .5, -.5, .5) * 10 + 'deg'); f.style.setProperty('--rx', limita((e.clientY - r.top) / r.height - .5, -.5, .5) * -10 + 'deg');
});
document.addEventListener('pointerout', e => { const c = e.target.closest?.('.pp-an-inclina'); if (c && !c.contains(e.relatedTarget)) { c.ppCaixa = null; for (const p of ['--rx', '--ry']) c.firstElementChild.style.removeProperty(p); } });
addEventListener('scroll', () => $$('.pp-an-inclina').forEach(c => c.ppCaixa = null), { capture: true, passive: true });

/* ---------- Rolagem: onde o CSS ainda não liga animação à rolagem, o progresso vem daqui ---------- */
if (!CSS.supports('animation-timeline', 'view()')) {
  raiz.classList.add('pp-an-rola-js'); const S = '.pp-an-rola,.pp-an-leitura,.pp-an-topo', rolador = e => { for (let p = e.parentElement; p; p = p.parentElement) if (/auto|scroll/.test(getComputedStyle(p).overflowY)) return p; return document.scrollingElement; };
  const l = new Set(); let q = 0;
  const conta = () => { q = 0; for (const e of l) { if (!e.isConnected) { l.delete(e); continue; } const s = e.ppRolador ||= rolador(e), pag = s === document.scrollingElement, alto = s.clientHeight; let v;
    if (e.matches('.pp-an-leitura')) v = s.scrollTop / Math.max(1, s.scrollHeight - alto); else if (e.matches('.pp-an-topo')) v = s.scrollTop / 90;
    else { const y = pag ? 0 : s.getBoundingClientRect().top + s.clientTop, m = getComputedStyle(e).transform, plano = m === 'none' || m.startsWith('matrix('), r = e.getBoundingClientRect(), h = e.offsetHeight ?? r.height;
      let topo; if (plano) topo = r.top - y - (m === 'none' ? 0 : new DOMMatrix(m).m42); else { topo = -s.scrollTop; for (let p = e; p && p !== s; p = p.offsetParent) topo += p.offsetTop; } // em 3D a caixa medida muda com o giro
      v = e.matches('.pp-an-camada-r,.pp-an-linha') ? (alto - topo) / (alto + h) : (alto - topo) / (alto / 2 + h / 2); }
    const f = limita(v, 0, 1).toFixed(4); e.style.setProperty('--pp-p', f); e.style.setProperty('--pp-e', f); } };
  const pede = () => q ||= requestAnimationFrame(conta); addEventListener('scroll', pede, { capture: true, passive: true }); addEventListener('resize', pede); P.registrar(S, e => { l.add(e); pede(); });
}

Object.assign(P, { trocar, entrar, sair, acomodar, altura, rotulo, crescer, recolher, voar, gesto });
P.animacoes = { trocas: Object.keys(TROCAS), entradas: Object.keys(ENTRADAS), gestos: Object.keys(GESTOS) };
})();
