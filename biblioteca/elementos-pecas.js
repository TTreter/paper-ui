/* Exemplos do módulo paper-ui-pecas: peças com interação própria, fora da pesquisa inicial. */
modulo('pecas', 'pecas', [
{ id: 'datador', n: 'Carimbo datador', b: 'data carimbo protocolo recebido date stamp cinta girar', d: 'Gire as três cintas com o ponteiro, a roda do mouse ou as setas e aperte o cabo. A data fica no campo oculto.', t: 'Bater 460', js: 1, u: ['form', 'arrasta'], h: `
<div class="pp-p-datador" data-texto="RECEBIDO"><input type="hidden" name="data" value="2026-12-27"></div>` },
{ id: 'cesto', n: 'Cesto de papel', b: 'lixeira excluir apagar desfazer amassar trash bin undo crumple', d: 'Jogue um papel pelo X ou arraste até o cesto: ele é amassado e cai. Clique no cesto para pegar o último de volta.', t: 'Amassar 340|Voo 480', js: 1, u: ['arrasta'], h: `
<div class="pp-p-cesto">
  <ul>
    <li><span>Rascunho do convite</span><button aria-label="Jogar fora Rascunho do convite"></button></li>
    <li><span>Lista antiga</span><button aria-label="Jogar fora Lista antiga"></button></li>
    <li><span>Ideia repetida</span><button aria-label="Jogar fora Ideia repetida"></button></li>
  </ul>
  <button class="pp-p-lixeira"></button>
</div>` },
{ id: 'rotativo', n: 'Fichário rotativo', b: 'rolodex contatos agenda telefone fichas girar cards', d: 'As fichas giram em torno do eixo. Arraste, use a roda do mouse, os botões, as setas ou digite a letra.', t: 'Girar 300', js: 1, u: ['arrasta'], h: `
<div class="pp-p-rotativo" aria-label="Contatos">
  <article data-letra="A"><h4>Ana Prado</h4><p>Encadernação<br>ramal 201</p></article>
  <article data-letra="B"><h4>Bento Reis</h4><p>Corte a laser<br>ramal 214</p></article>
  <article data-letra="C"><h4>Clara Nunes</h4><p>Caligrafia<br>ramal 220</p></article>
  <article data-letra="D"><h4>Davi Moura</h4><p>Restauro<br>ramal 233</p></article>
  <article data-letra="E"><h4>Elisa Faria</h4><p>Papel artesanal<br>ramal 240</p></article>
  <article data-letra="F"><h4>Fábio Lins</h4><p>Impressão<br>ramal 252</p></article>
  <article data-letra="G"><h4>Gilda Sá</h4><p>Atendimento<br>ramal 260</p></article>
</div>` },
{ id: 'senha-fila', n: 'Senha de atendimento', b: 'fila ticket dispenser retirar número espera balcão', d: 'Puxe o papelzinho até rasgar, ou clique nele. O evento pp-retira traz o número.', t: 'Rasgar 260|Pousar 560', js: 1, u: ['arrasta'], h: `
<div class="pp-p-senha" data-prefixo="A" data-proxima="47" data-chamando="43"></div>` },
{ id: 'urna', n: 'Urna de votação', b: 'voto enquete eleição cédula ballot poll', d: 'Marque com um X, dobre a cédula e solte na urna, ou clique nela. O evento pp-vota leva o voto; a tela mostra só o total.', t: 'Dobrar 360|Cair 620', js: 1, u: ['form', 'arrasta'], h: `
<div class="pp-p-urna" data-votos="4">
  <div class="pp-p-cedula"><div role="radiogroup" aria-label="Onde fazer a feira?">
    <strong>Onde fazer a feira?</strong>
    <label><input type="radio" name="voto" value="praca">Na praça</label>
    <label><input type="radio" name="voto" value="escola">Na escola</label>
    <label><input type="radio" name="voto" value="galpao">No galpão</label>
  </div></div>
  <button class="pp-botao pp-cor">Dobrar a cédula</button>
</div>` },
{ id: 'balanca', n: 'Balança de decisão', b: 'pros contras comparar pesar votar argumentos scale', d: 'Arraste os papéis para um prato, ou clique para passar de um lado a outro. O travessão balança até parar. --p é o peso.', t: 'Mola natural', js: 1, u: ['arrasta'], h: `
<div class="pp-p-balanca" data-esquerda="Ficar" data-direita="Mudar">
  <div class="pp-p-pesos">
    <button class="pp-p-peso" style="--p:3" data-lado="esquerda">É perto</button>
    <button class="pp-p-peso" style="--p:2;--c:#bcd6ee" data-lado="direita">Sala maior</button>
    <button class="pp-p-peso" style="--p:3;--c:#f2c0b0">Aluguel</button>
    <button class="pp-p-peso" style="--p:1;--c:#c5dcb4">Janela</button>
    <button class="pp-p-peso" style="--p:2;--c:#d9c7ea">Silêncio</button>
  </div>
</div>` },
{ id: 'lente', n: 'Lente que revela', b: 'spoiler resposta segredo filtro vermelho decodificar red reveal', d: 'O texto fica escondido sob riscos vermelhos. Só a lente vermelha os apaga, como nos livros de passatempo.', t: 'Segue a mão', js: 1, u: ['arrasta'], h: `
<div class="pp-p-lente"><p>A resposta é: o papel lembra de cada dobra que recebeu.</p></div>` },
{ id: 'musica', n: 'Caixinha de música', b: 'som áudio sequenciador manivela furos music box sequencer', d: 'Fure a tira de papel e gire a manivela. Cada furo é uma nota. data-furos guarda a melodia.', t: 'Segue a mão', js: 1, l: 1, u: ['arrasta'], h: `
<div class="pp-p-musica" data-nome="Gire a manivela" data-furos="05 2 3 25 04 3 2 36 14 3 4 47 03 2 1 0"></div>` },
{ id: 'letreiro', n: 'Letreiro de palhetas', b: 'split flap painel aeroporto rodoviária letras girar placar departure board', d: 'Cada letra gira até a nova. Mude o atributo data-texto; data-casas fixa a largura.', t: 'Palheta 140', js: 1, h: `
<div style="display:grid;gap:14px;justify-items:start">
  <span class="pp-p-letreiro" id="ex-letreiro" data-casas="9" data-texto="Santos"></span>
  <button class="pp-botao pp-pequeno" onclick="const l = document.querySelector('#ex-letreiro'), v = ['Santos', 'Belém', 'Olinda', 'Ouro Preto']; l.dataset.texto = v[(v.indexOf(l.dataset.texto) + 1) % 4]">Próximo destino</button>
</div>` },
{ id: 'comanda', n: 'Varal de comandas', b: 'cozinha pedido ticket kds kitchen order varal prendedor espera fila', d: 'O papel muda de cor com a espera. Clique no item para riscar e em Pronta para tirar do varal. O evento pp-pronta traz desfaz().', t: 'Riscar 240|Sair 420', js: 1, l: 1, h: `
<ul class="pp-p-varal">
  <li class="pp-p-comanda" data-minutos="13"><div><header><strong>Mesa 4</strong><time></time></header>
    <ul><li><button aria-pressed="true"><b>2</b><span>Café coado</span></button></li><li><button aria-pressed="false"><b>1</b><span>Pão na chapa</span></button><em>sem manteiga</em></li></ul>
    <button data-pronta>Pronta</button></div></li>
  <li class="pp-p-comanda" data-minutos="8"><div><header><strong>Balcão</strong><time></time></header>
    <ul><li><button aria-pressed="false"><b>3</b><span>Pão de queijo</span></button></li></ul>
    <button data-pronta>Pronta</button></div></li>
  <li class="pp-p-comanda" data-minutos="2"><div><header><strong>Mesa 9</strong><time></time></header>
    <ul><li><button aria-pressed="false"><b>1</b><span>Bolo de milho</span></button></li></ul>
    <button data-pronta>Pronta</button></div></li>
</ul>` },
{ id: 'barbante', n: 'Barbante que liga', b: 'fio conector ligação nós grafo fluxo linha connector string node', d: 'Um item com data-liga="#outro" ganha um fio até ele, que acompanha tamanho e posição. PaperUI.correr leva uma conta pelo fio.', t: 'Correr até 620', js: 1, h: `
<div class="pp-p-ligados" style="display:flex;flex-wrap:wrap;gap:34px 70px;align-items:center;width:100%">
  <div class="pp-cartao" id="ex-fio-a" data-liga="#ex-fio-b">Pedido</div>
  <div class="pp-cartao" id="ex-fio-b" data-liga="#ex-fio-c">Pagamento</div>
  <div class="pp-cartao" id="ex-fio-c">Entrega</div>
</div>
<button class="pp-botao pp-pequeno" style="margin-top:20px" onclick="PaperUI.correr('#ex-fio-a', '#ex-fio-b').then(() => PaperUI.correr('#ex-fio-b', '#ex-fio-c'))">Percorrer</button>` },
]);
