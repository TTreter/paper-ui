/* Exemplos do módulo paper-ui-animacoes. p: itens da pesquisa 07 que o elemento cobre. */
{
const paisagem = (a, b, c, s) => `<svg viewBox="0 0 320 120" preserveAspectRatio="xMidYMid slice" style="display:block;width:100%;height:96px;border-radius:10px" aria-hidden="true"><path fill="${a}" d="M0 0h320v120H0z"/><circle cx="${s}" cy="38" r="19" fill="#f2c62f"/><path fill="${b}" d="m0 100 80-62 62 48 52-34 126 60v8H0z"/><path fill="${c}" d="M0 96q90-18 180-4t140-2v34H0z"/></svg>`;
const ceus = [['#a9c6f0', '#4673c4', '#2a4fa3', 236], ['#f7d9a8', '#d98a5a', '#a8492b', 86], ['#cfe3d2', '#5d9b78', '#1b6b5c', 160]];
const textos = [['Oficina de dobra', 'Vincos retos, espátula e uma folha de kraft.'], ['Oficina de costura', 'Cinco furos, linha encerada e agulha sem ponta.'], ['Oficina de capa', 'Tecido, papelão e cola de amido.']];
const palco = (id, tipo) => `
<div class="pp-an-palco" id="${id}" data-tipo="${tipo}">${textos.map(([t, d], i) => `
  <section class="pp-an-tela" style="padding:16px"${i ? ' hidden' : ''}>${paisagem(...ceus[i])}<h4 style="font-size:20px;margin:12px 0 4px">${t}</h4><p style="margin:0">${d}</p></section>`).join('')}
</div>
<div class="pp-fila" style="margin-top:18px"><button class="pp-botao pp-pequeno" data-pp-tela="anterior" data-pp-palco="#${id}">Anterior</button><button class="pp-botao pp-pequeno" data-pp-tela="proxima" data-pp-palco="#${id}">Próxima</button></div>`;
const troca = (tipo, n, b, d, t, p) => ({ id: 'troca-' + tipo, p, n: 'Troca ' + n, b: 'transição tela página transition ' + b, d, t, js: 1, h: palco('tela-' + tipo, tipo) });
const peca = { nota: '<div class="pp-cartao" ID style="max-width:270px"><h4 style="margin:0 0 6px">Pedido 214</h4><p style="margin:0">Dois cadernos de linho, prontos para retirada.</p></div>', selo: '<div class="pp-cartao" ID style="width:fit-content;border:3px solid var(--pp-ok);color:var(--pp-ok);font:800 24px var(--pp-fonte-titulo);padding:10px 20px">Conferido</div>' };
const entrada = (tipo, n, b, d, t, p, h = peca.nota) => ({ id: 'entrada-' + tipo, p, n, b: 'entrada saída aparecer sumir enter exit ' + b, d, t, js: 1, h: `
<div style="min-height:150px;display:grid;align-content:center;justify-items:start;padding-left:8px">${h.replace('ID', `id="peca-${tipo}" data-pp-entra="${tipo}"`)}</div>
<div class="pp-fila"><button class="pp-botao pp-pequeno" data-pp-entrar="#peca-${tipo}">Entrar</button><button class="pp-botao pp-pequeno" data-pp-sair="#peca-${tipo}">Sair</button></div>` });
const rolo = (h, alto = 330) => `<div class="pp-cavado" tabindex="0" role="region" aria-label="Área com rolagem" style="height:${alto}px;overflow:auto;position:relative">${h}</div>`;
const par = t => `<p style="margin:0 0 14px">${t}</p>`;
const prosa = ['O papel tem um sentido, como a madeira. As fibras se alinham durante a fabricação, e a folha dobra melhor ao longo delas.', 'Para descobrir o sentido, curve a folha de leve nos dois lados. O lado que cede mais é o da fibra.', 'Vincos contra a fibra racham com o tempo. Em capas grossas, isso aparece já na primeira semana.', 'Antes de cortar um lote inteiro, marque uma seta a lápis no canto de cada folha.', 'Prenda as folhas sob um peso por uma noite. A dobra assenta e o caderno fecha plano.', 'Guarde os retalhos: eles servem para testar cola, tinta e tensão da linha.'];

modulo('animacoes', 'animacoes', [
/* ---- trocas de tela ---- */
troca('folha', 'com folha deslizante', 'slide push over empilhar', 'A próxima folha entra por cima e a anterior recua. É a mais discreta, boa para uso diário.', 'Deslizar 420', '7-01'),
troca('virar', 'com página virada', 'page turn curl livro', 'A folha se curva enquanto vira, porque a ponta vai na frente. Voltar desvira.', 'Virar 620', '7-02'),
troca('meio', 'com dobra ao meio', 'flip board split fold calendário', 'A metade de cima tomba sobre a de baixo e traz a próxima tela no verso.', 'Tombar 560', '7-03'),
troca('sanfona', 'em sanfona', 'accordion fold pregas', 'Uma folha se fecha em pregas enquanto a outra se estica no lugar dela.', 'Dobrar 620', '7-04'),
troca('porta', 'com porta dupla', 'gate doors abrir', 'A folha se parte no meio e abre como duas portas. Voltar fecha as portas.', 'Abrir 560', '7-05'),
troca('baralho', 'de baralho', 'stack shuffle cartas pilha', 'A folha de cima sai de lado e vai para baixo da pilha.', 'Passar 560', '7-06'),
troca('enrolar', 'com rolo', 'roll scroll pergaminho', 'A folha se enrola de baixo para cima. Voltar desenrola.', 'Enrolar 560', '7-07'),
troca('bolso', 'com bolso', 'pocket envelope guardar', 'A folha desce para dentro de um bolso, e a próxima sobe dele.', 'Guardar e tirar 760', '7-08'),
troca('tiras', 'em tiras', 'strips blinds persiana cortina', 'A folha cai em tiras, da esquerda para a direita.', 'Tira 440', '7-09'),
troca('recorte', 'com recorte', 'cutout iris circle reveal buraco', 'Um furo de borda irregular cresce a partir do ponto do clique.', 'Abrir 560', '7-10'),
troca('rasgar', 'com rasgo', 'tear rip torn', 'A folha se rasga de cima a baixo e as duas metades caem para os lados.', 'Rasgar 720', '7-11'),
troca('amassar', 'com papel amassado', 'crumple ball descartar', 'A folha vira uma bola e cai. Use quando algo é descartado.', 'Amassar 720', '7-12'),
troca('soltar', 'com alfinete', 'drop pin fall cair pendurar', 'A folha se solta de um lado, pende e cai.', 'Cair 760', '7-13'),
/* ---- entradas e saídas ---- */
entrada('pousar', 'Pousar', 'drop land fade', 'Desce no lugar como folha largada na mesa. Com data-pp-entra, anima sozinho na primeira vez em que aparece na tela.', 'Entrar 420|Sair 315', '7-14'),
entrada('desdobrar', 'Desdobrar', 'unfold letter carta', 'Abre em três partes, um vinco depois do outro. Sair dobra de volta.', 'Entrar 560|Sair 420', '7-15'),
entrada('desenrolar', 'Desenrolar', 'unroll scroll', 'O rolo desce e deixa a folha aberta atrás dele.', 'Entrar 640|Sair 480', '7-16'),
entrada('erguer', 'Erguer', 'pop-up stand livro', 'Levanta da mesa presa pela borda de baixo, como peça de livro pop-up.', 'Entrar 480|Sair 360', '7-17'),
entrada('fenda', 'Sair da fenda', 'slot print slide out', 'Desliza para fora de um corte na mesa.', 'Entrar 620|Sair 465', '7-18'),
entrada('carimbar', 'Carimbar', 'stamp slam', 'Bate na folha e assenta. Para confirmações.', 'Entrar 360|Sair 270', '7-19', peca.selo),
entrada('colar', 'Colar com fita', 'tape stick scrapbook', 'A folha encosta e duas fitas a prendem. A inclinação vem de --giro.', 'Entrar 610|Sair 460', '7-20', '<div style="padding:12px 20px">' + peca.nota + '</div>'),
entrada('soprar', 'Soprar', 'wind blow leaf vento', 'Chega planando e balança até parar. Sair leva a folha embora.', 'Entrar 760|Sair 570', '7-21'),
{ ...entrada('montar', 'Montar em partes', 'stagger collage cascata', 'Cada filho vem de um canto e se encaixa, com 60 ms entre um e outro.', 'Cada parte 420|Intervalo 60', '7-22', `<div ID style="display:grid;grid-template-columns:repeat(4,64px);gap:12px">${['#2a4fa3', '#e0a526', '#c4552d', '#1f8a6d'].map((c, i) => `<div style="height:${[84, 64, 96, 72][i]}px;border-radius:${[8, 32, 8, 36][i]}px;background:var(--pp-grao),linear-gradient(${c},${c});box-shadow:var(--pp-n2)"></div>`).join('')}</div>`) },
entrada('rasgo', 'Revelar com rasgo', 'torn wipe reveal', 'Uma borda rasgada atravessa a peça e a deixa à mostra.', 'Entrar 560|Sair 420', '7-23'),
/* ---- mudanças de estado ---- */
{ id: 'acomodar', p: '7-24', n: 'Lista que se acomoda', b: 'flip reorder filter sort ordenar filtrar embaralhar layout', d: 'Ordene, filtre ou acrescente. Cada ficha desliza até o novo lugar e nada pula.', t: 'Deslizar 340|Sumir 170', js: 1, l: 1, h: `
<div class="pp-fila" style="margin-bottom:18px"><button class="pp-botao pp-pequeno" id="ac-ordem">Ordenar por nome</button><button class="pp-botao pp-pequeno" id="ac-mistura">Embaralhar</button><button class="pp-botao pp-pequeno" id="ac-filtro" aria-pressed="false">Só papéis</button><button class="pp-botao pp-pequeno" id="ac-novo">Acrescentar</button></div>
<div class="pp-an-lista" id="ac-lista" style="display:grid;grid-template-columns:repeat(auto-fill,minmax(130px,1fr));gap:14px">${[['Vergê', 1], ['Agulha', 0], ['Kraft', 1], ['Linha', 0], ['Algodão', 1], ['Espátula', 0]].map(([n, p]) => `<div class="pp-cartao" data-papel="${p}" style="padding:16px">${n}</div>`).join('')}</div>
<script>
  const lista = document.querySelector('#ac-lista'), poe = f => PaperUI.acomodar(lista, () => lista.append(...f([...lista.children].filter(e => !('ppRetrato' in e.dataset)))));
  let n = 0;
  document.querySelector('#ac-ordem').onclick = () => poe(l => l.sort((a, b) => a.textContent.localeCompare(b.textContent)));
  document.querySelector('#ac-mistura').onclick = () => poe(l => l.map(e => [Math.random(), e]).sort((a, b) => a[0] - b[0]).map(x => x[1]));
  document.querySelector('#ac-filtro').onclick = e => { const v = e.currentTarget.ariaPressed !== 'true'; e.currentTarget.ariaPressed = v; PaperUI.acomodar(lista, () => lista.querySelectorAll('[data-papel="0"]').forEach(x => x.hidden = v)); };
  document.querySelector('#ac-novo').onclick = () => PaperUI.acomodar(lista, () => { const d = document.createElement('div'); d.className = 'pp-cartao'; d.dataset.papel = 1; d.style.padding = '16px'; d.textContent = 'Retalho ' + ++n; lista.prepend(d); });
</script>` },
{ id: 'crescer', p: '7-25', n: 'Cartão que vira janela', b: 'container transform shared element modal detalhe expandir', d: 'A janela nasce do cartão tocado e, ao fechar, volta para ele.', t: 'Abrir 420|Fechar 320', js: 1, u: ['abre'], h: `
<button class="pp-cartao" data-pp-cresce="#jan-cresce" style="width:min(250px,100%);text-align:left"><h3>Caderno de linho</h3><p>Capa em trama de tecido.</p></button>
<dialog class="pp-modal" id="jan-cresce" aria-labelledby="jan-cresce-t"><h2 id="jan-cresce-t">Caderno de linho</h2><p>Capa em trama de tecido, 120 folhas sem pauta e costura aparente. Fecha com elástico.</p><p>Cabe na bolsa: 15 × 21 cm.</p><div class="pp-acoes"><button class="pp-botao pp-cor" data-pp-fecha>Fechar</button></div></dialog>` },
{ id: 'rotulo-vira', p: '7-26', n: 'Rótulo que vira', b: 'text swap label button estado salvar', d: 'O texto gira como uma ficha e a largura acompanha, sem empurrar o botão de repente.', t: 'Virar 260', js: 1, h: `
<button class="pp-botao pp-cor" id="rot-b"><span>Salvar</span></button>
<script>
  const botao = document.querySelector('#rot-b'), passos = ['Salvando', 'Salvo', 'Salvar'];
  botao.onclick = async () => { if (botao.ocupado) return; botao.ocupado = true; for (const [i, t] of passos.entries()) { await PaperUI.rotulo(botao.firstElementChild, t); await new Promise(r => setTimeout(r, i < 2 ? 1100 : 0)); } botao.ocupado = false; };
</script>` },
{ id: 'altura-suave', p: '7-27', n: 'Folha que cresce com o texto', b: 'auto height animate resize ver mais', d: 'O conteúdo muda e a altura acompanha. Serve para "ver mais" e mensagens de tamanho variável.', t: 'Crescer 320|Encolher 240', js: 1, u: ['abre'], h: `
<div class="pp-cartao" id="alt-c"><p style="margin:0">${prosa[0]}</p><p style="margin:12px 0 0" hidden>${prosa[1]} ${prosa[3]}</p></div>
<button class="pp-botao pp-pequeno" style="margin-top:16px" id="alt-b" aria-expanded="false">Ver mais</button>
<script>
  document.querySelector('#alt-b').onclick = e => { const b = e.currentTarget, p = document.querySelector('#alt-c').lastElementChild; PaperUI.altura('#alt-c', () => p.hidden = !p.hidden); b.ariaExpanded = !p.hidden; b.textContent = p.hidden ? 'Ver mais' : 'Ver menos'; };
</script>` },
{ id: 'voar', p: '7-28', n: 'Folha que voa até o destino', b: 'fly to cart avião enviar carrinho paper plane', d: 'A folha se dobra em avião, voa até o destino e ele dá um pulo. O número só muda na chegada.', t: 'Dobrar 340|Voar até 800', js: 1, l: 1, h: `
<div class="pp-fila" style="justify-content:space-between"><div style="display:grid;gap:14px;justify-items:start"><div class="pp-cartao" id="voa-p" style="max-width:220px"><h4 style="margin:0">Convite da oficina</h4><p style="margin:6px 0 0">Sábado, às 14h.</p></div><button class="pp-botao pp-cor pp-pequeno" id="voa-b">Enviar</button></div><div class="pp-cartao" id="voa-d">Enviados: <strong>0</strong></div></div>
<script>
  document.querySelector('#voa-b').onclick = async () => { await PaperUI.voar('#voa-p', '#voa-d'); const n = document.querySelector('#voa-d strong'); n.textContent = +n.textContent + 1; };
</script>` },
/* ---- gestos e microinterações ---- */
{ id: 'gestos', p: '7-29', n: 'Gestos de aviso', b: 'shake wiggle bounce attention nega acena salta erro', d: 'Movimentos curtos que chamam a atenção e param. Nega é para erro; os outros, para novidade.', t: 'Nega 360|Acena 620|Salta 420|Afunda 260', js: 1, l: 1, h: `
<div class="pp-fila"><button class="pp-botao" data-pp-gesto="nega">Nega</button><button class="pp-botao" data-pp-gesto="acena">Acena</button><button class="pp-botao" data-pp-gesto="salta">Salta</button><button class="pp-botao" data-pp-gesto="afunda">Afunda</button><button class="pp-botao" data-pp-gesto="entorta">Entorta</button></div>` },
{ id: 'tinta-toque', p: '7-30', n: 'Tinta no toque', b: 'ripple ink material gota', d: 'Uma gota de tinta se espalha a partir do ponto tocado. Vale em botão, cartão ou item de lista.', t: 'Espalhar 420|Secar 620', js: 1, h: `
<div class="pp-fila"><button class="pp-botao pp-an-tinta">Toque aqui</button><button class="pp-botao pp-cor pp-an-tinta">Ou aqui</button></div>` },
{ id: 'inclina-ponteiro', p: '7-31', n: 'Folha que cede ao ponteiro', b: 'tilt 3d hover parallax cartão', d: 'A folha inclina até 5 graus para o lado do ponteiro e volta. No toque, fica parada.', t: 'Voltar 240', js: 1, h: `
<div class="pp-an-inclina" style="width:min(270px,100%)"><div class="pp-cartao">${paisagem(...ceus[1])}<h4 style="margin:12px 0 4px">Coleção de outono</h4><p style="margin:0">Doze papéis tingidos à mão.</p></div></div>` },
{ id: 'risco-link', p: '7-32', n: 'Link riscado à caneta', b: 'underline hover link sublinhado', d: 'O traço corre da esquerda para a direita. Na página atual, fica desenhado.', t: 'Riscar 320', h: `
<nav class="pp-fila" style="gap:26px" aria-label="Exemplo"><a class="pp-an-risco" href="#risco" aria-current="page">Cadernos</a><a class="pp-an-risco" href="#risco">Oficinas</a><a class="pp-an-risco" href="#risco">Contato</a></nav>` },
{ id: 'macinho', p: '7-33', n: 'Maço que se abre', b: 'fan stack hover pilha leque fotos', d: 'As folhas se espalham em leque no ponteiro, no foco ou no toque.', t: 'Abrir 320|Intervalo 25', js: 1, u: ['abre'], h: `
<div style="padding:26px 90px 40px 6px"><button class="pp-an-macinho" data-pp-expande aria-expanded="false" style="max-width:100%"><span style="--i:0"><strong>Capa</strong><br>12 estudos</span><span style="--i:1;background-color:#a9c6f0"></span><span style="--i:2"></span><span style="--i:3"></span></button></div>` },
{ id: 'quadros', p: '7-34', n: 'Quadro a quadro', b: 'stop motion frame steps on twos recorte animação', d: 'data-pp-quadros="12" faz as animações de dentro andarem em 12 poses por segundo, como recorte filmado. Bom para ilustração e abertura, não para uso diário.', t: '', js: 1, h: `
<div data-pp-quadros="12">${palco('tela-quadros', 'virar')}</div>` },
/* ---- ligadas à rolagem ---- */
{ id: 'rola-pilha', p: '7-35', n: 'Folhas que se empilham', b: 'sticky stack scroll cards rolagem', d: 'Role: cada folha para no topo e a próxima cobre a anterior. --i é a ordem.', h: rolo(`<div class="pp-an-pilha-r" style="padding:14px 14px 90px">${textos.concat([['Oficina de cor', 'Aquarela, guache e papel prensado.']]).map(([t, d], i) => `<div style="--i:${i};background:var(--pp-grao),linear-gradient(${['#f3d57f', '#a9c6f0', '#f0b9a2', '#b5dcc0'][i]} 0 0);color:#33302b"><h4 style="margin:0 0 6px">${t}</h4>${d}</div>`).join('')}</div>`) },
{ id: 'rola-abre', p: '7-36', n: 'Desdobrar ao rolar', b: 'scroll driven unfold rolagem reveal', d: 'A folha se levanta conforme entra na tela e recua se a pessoa voltar. A velocidade é a da rolagem.', js: 1, h: rolo(`<div style="padding:18px">${par(prosa[0])}${par(prosa[1])}${[0, 1, 2].map(i => `<div class="pp-an-rola pp-an-abre-r pp-cartao" style="margin:0 0 26px">${paisagem(...ceus[i])}<h4 style="margin:10px 0 0">${textos[i][0]}</h4></div>`).join('')}</div>`) },
{ id: 'rola-entra', p: '7-37', n: 'Entrar ao rolar', b: 'scroll reveal aos animate on scroll', d: 'Cada peça entra uma única vez, com o efeito de data-pp-entra. Quem já passou não anima de novo.', t: 'Entrar 420|Intervalo 45', js: 1, h: rolo(`<div style="padding:18px 24px 40px;display:grid;gap:24px">${par(prosa[0])}${par(prosa[2])}${[['pousar', 0], ['rasgo', 1], ['erguer', 2], ['soprar', 0]].map(([t, i]) => `<div class="pp-cartao" data-pp-entra="${t}"><h4 style="margin:0 0 4px">${textos[i][0]}</h4>${textos[i][1]}</div>`).join('')}</div>`) },
{ id: 'rola-camadas', p: '7-38', n: 'Camadas de recorte', b: 'parallax scroll layers profundidade', d: 'Os recortes andam até 22 px a mais que a página. --d define quanto e para que lado.', js: 1, h: rolo(`<div style="padding:18px">${par(prosa[0])}${par(prosa[1])}<div style="position:relative;height:210px;border-radius:12px;overflow:clip;background:#a9c6f0;margin:0 0 18px"><div class="pp-an-rola pp-an-camada-r" style="--d:-1;position:absolute;right:46px;top:44px;width:58px;height:58px;border-radius:50%;background:#f2c62f;box-shadow:var(--pp-n1)"></div>${[['#6f9be0', 92, .3], ['#4673c4', 62, .8], ['#2a4fa3', 30, 1.5]].map(([c, h, d], i) => `<svg class="pp-an-rola pp-an-camada-r" viewBox="0 0 320 150" preserveAspectRatio="none" aria-hidden="true" style="--d:${d};position:absolute;left:0;bottom:-36px;width:100%;height:${h + 74}px;filter:drop-shadow(0 -3px 4px rgb(20 40 90/.3))"><path fill="${c}" d="${['M0 60 70 14l64 40L200 10l120 60v90H0z', 'M0 40l54 30 70-50 76 44 60-30 60 26v90H0z', 'M0 50q80-40 160-10t160-14v124H0z'][i]}"/></svg>`).join('')}</div>${par(prosa[2])}${par(prosa[3])}</div>`) },
{ id: 'rola-linha', p: '7-39', n: 'Linha que costura a página', b: 'svg path draw scroll traço caminho', d: 'O traço se desenha conforme a rolagem. O caminho é um SVG seu, com pathLength="1".', js: 1, h: rolo(`<div style="padding:18px">${par(prosa[0])}<svg class="pp-an-rola pp-an-linha" viewBox="0 0 300 420" role="img" aria-label="Linha ligando três etapas"><path pathLength="1" d="M30 20C290 30 290 130 150 150S10 260 150 280s150 70 120 120"/></svg>${par(prosa[4])}${par(prosa[5])}</div>`) },
{ id: 'rola-leitura', p: '7-40', n: 'Fita de leitura', b: 'reading progress bar scroll progresso', d: 'Uma tira de papel no topo mostra quanto do texto já passou.', js: 1, h: rolo(`<div class="pp-an-leitura"></div><div style="padding:24px 18px">${prosa.map(par).join('')}</div>`, 260) },
{ id: 'rola-topo', p: '7-41', n: 'Cabeçalho que encolhe', b: 'sticky header shrink collapse título', d: 'O título diminui e o cabeçalho sobe nos primeiros 90 px de rolagem. Sobra só a tira com o nome.', js: 1, h: rolo(`<header class="pp-an-topo"><div><p>Guia da oficina</p><h3>Sentido da fibra</h3></div></header><div style="padding:22px 18px">${prosa.map(par).join('')}</div>`, 300) },
/* ---- entre páginas ---- */
{ id: 'passagem', p: '7-42', n: 'Passagem entre páginas', b: 'view transitions multi page mpa navegação link site', d: 'Dois arquivos no <head> e um atributo no <html>: a troca de página do site vira folha, página virada, baralho, recorte ou tinta. Usa paper-ui-paginas.css e paper-ui-paginas.js.', t: 'Folha 420|Virar 520|Baralho 560', js: 1, l: 1, h: `
<p style="margin:0 0 14px">Abra a demonstração e clique nos links: são duas páginas de verdade.</p>
<a class="pp-botao pp-cor" href="passagem-a.html" onclick="location.href = this.href">Abrir demonstração</a>` },
]);
}
