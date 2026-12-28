/* Catálogo de elementos. O mesmo HTML aparece funcionando e no botão "Ver código".
   m: módulo (vazio é o núcleo), p: itens da pesquisa que ele cobre, n: nome, c: categoria, d: descrição, b: palavras de busca, t: tempos, js: usa paper-ui.js, u: usos, l: ocupa a linha toda */
const icone = n => `<svg class="pp-icone" viewBox="0 0 24 24" aria-hidden="true">${{
  coracao: '<path d="M12 20S4 15 4 9a4 4 0 0 1 8-1 4 4 0 0 1 8 1c0 6-8 11-8 11z"/>', mais: '<path d="M12 5v14M5 12h14"/>', casa: '<path d="m4 11 8-7 8 7v9h-5v-6H9v6H4z"/>',
  lupa: '<circle cx="11" cy="11" r="6"/><path d="m16 16 4 4"/>', caderno: '<path d="M6 4h12v16H6zM10 4v16"/>', pessoa: '<circle cx="12" cy="8" r="4"/><path d="M4 20c1-4 4-6 8-6s7 2 8 6"/>', menu: '<path d="M4 7h16M4 12h16M4 17h16"/>',
}[n]}</svg>`;
const CATEGORIAS = { acoes: 'Ações e seleção', entrada: 'Entrada e controles', estrutura: 'Navegação e estrutura', dados: 'Feedback e dados', papel: 'Próprios do papel', pecas: 'Peças diferentes', animacoes: 'Transições e animações' };
const USOS = { css: 'Só CSS, sem JavaScript', form: 'Para formulários', arrasta: 'De arrastar', abre: 'Que abrem ou expandem', var: 'Com variações' };
const ELEMENTOS = [], modulo = (m, c, l) => ELEMENTOS.push(...l.map(e => ({ m, c, ...e })));
modulo('', '', [
/* ---------- Ações e seleção ---------- */
{ id: 'botao', p: '1A01 1A03 1A04 1A08', c: 'acoes', n: 'Botão almofadado', b: 'button extruded primário', d: 'Flutua sobre a folha e afunda ao clicar.', t: 'Afundar 120|Voltar 180', u: ['form'], l: 1, h: `
<div class="pp-fila">
  <button class="pp-botao pp-cor">Publicar</button>
  <button class="pp-botao">Salvar rascunho</button>
  <button class="pp-botao pp-tonal">Duplicar</button>
  <button class="pp-botao pp-contorno">Visualizar</button>
  <button class="pp-botao pp-texto">Cancelar</button>
  <button class="pp-botao pp-perigo">Excluir</button>
  <button class="pp-botao pp-pequeno">Pequeno</button>
  <button class="pp-botao pp-grande">Grande</button>
  <button class="pp-botao" disabled>Desativado</button>
</div>` },
{ id: 'botao-icone', p: '1A10 1A11', c: 'acoes', n: 'Botão de ícone', b: 'icon button favorito alternar toggle', d: 'Com data-pp-alterna, fica pressionado até o próximo clique.', t: 'Afundar 120|Voltar 180', js: 1, h: `
<div class="pp-fila">
  <button class="pp-botao pp-redondo" aria-label="Favoritar" aria-pressed="true" data-pp-alterna>${icone('coracao')}</button>
  <button class="pp-botao pp-redondo" aria-label="Buscar">${icone('lupa')}</button>
</div>` },
{ id: 'botao-carregando', p: '1A15', c: 'acoes', n: 'Botão com carregamento', b: 'loading button espera enviar', d: 'Com aria-busy, afunda e gira o indicador sem mudar de largura.', t: 'Afundar 120|Giro 900', u: ['form'], h: `
<button class="pp-botao pp-cor" onclick="this.ariaBusy = 'true'; setTimeout(() => this.ariaBusy = 'false', 2500)">Enviar pedido</button>` },
{ id: 'botao-flutuante', p: '1A23', c: 'acoes', n: 'Botão flutuante', b: 'fab floating action', d: 'Fica no nível mais alto. Posicione com position: fixed na sua página.', t: 'Afundar 120|Voltar 180', h: `
<div class="pp-fila">
  <button class="pp-botao pp-cor pp-flutuante">${icone('mais')} Nova nota</button>
  <button class="pp-botao pp-flutuante pp-redondo" aria-label="Adicionar">${icone('mais')}</button>
</div>` },
{ id: 'botao-adesivo', p: '1A30 5-34', c: 'acoes', n: 'Botão adesivo', b: 'sticker button etiqueta', d: 'O canto descola ao passar o ponteiro e alisa no clique.', t: 'Descolar 240|Alisar 120', h: `
<button class="pp-adesivo">Quero participar</button>` },
{ id: 'botao-dividido', p: '1B05', c: 'acoes', n: 'Botão dividido', b: 'split button menu', d: 'Ação principal de um lado, outras opções do outro.', t: 'Afundar 120|Abrir 240', js: 1, u: ['abre'], h: `
<div class="pp-dividido">
  <button class="pp-botao pp-cor">Salvar</button>
  <div class="pp-menu">
    <button class="pp-botao pp-cor" aria-label="Mais opções de salvar" aria-haspopup="menu" aria-expanded="false"><span class="pp-seta-so"></span></button>
    <div class="pp-menu-lista pp-direita">
      <button>Salvar como modelo</button>
      <button>Salvar uma cópia</button>
    </div>
  </div>
</div>` },
{ id: 'radio', p: '1C01', c: 'acoes', n: 'Bullet seletor', b: 'radio button côncavo opção escolha única', d: 'Um poço raso que recebe uma esfera.', t: 'Surgir 240|Sumir 135', u: ['form'], h: `
<div role="radiogroup" aria-label="Acabamento da capa">
  <label class="pp-opcao"><input class="pp-radio" type="radio" name="capa" value="linho" checked> Capa de linho</label>
  <label class="pp-opcao"><input class="pp-radio" type="radio" name="capa" value="verge"> Capa vergê</label>
  <label class="pp-opcao"><input class="pp-radio" type="radio" name="capa" value="papelao"> Capa de papelão</label>
</div>` },
{ id: 'chave', p: '1C06', c: 'acoes', n: 'Chave em trilho', b: 'switch toggle liga desliga interruptor', d: 'O pino desliza, a sombra chega depois e a luz acende ao travar.', t: 'Deslizar 180|Acender 120', u: ['form'], h: `
<label class="pp-opcao"><input class="pp-chave" type="checkbox" role="switch" checked> Avisar por e-mail</label>
<label class="pp-opcao"><input class="pp-chave" type="checkbox" role="switch"> Som de papel</label>` },
{ id: 'caixa', p: '1C16', c: 'acoes', n: 'Caixa em baixo-relevo', b: 'checkbox seleção marcar tarefa', d: 'O fundo aprofunda enquanto o visto é desenhado. O risco no texto é opcional.', t: 'Traço 240|Brilho 480', u: ['form'], h: `
<label class="pp-opcao"><input class="pp-caixa" type="checkbox" checked> <span class="pp-riscavel">Escolher o papel</span></label>
<label class="pp-opcao"><input class="pp-caixa" type="checkbox"> <span class="pp-riscavel">Testar os tempos</span></label>
<label class="pp-opcao"><input class="pp-caixa" type="checkbox"> Aceito receber novidades</label>` },
{ id: 'segmentado', p: '1D01', c: 'acoes', n: 'Controle segmentado', b: 'segmented pill switcher abas opções', d: 'A cápsula desliza por baixo do texto e ajusta a largura.', t: 'Deslizar 240', js: 1, u: ['form'], h: `
<div class="pp-segmentado" role="radiogroup" aria-label="Período">
  <label><input type="radio" name="periodo" value="dia"> Dia</label>
  <label><input type="radio" name="periodo" value="semana" checked> Semana</label>
  <label><input type="radio" name="periodo" value="mes"> Mês inteiro</label>
</div>` },
{ id: 'chips', p: '1D05 1D08', c: 'acoes', n: 'Chip de filtro', b: 'chips etiqueta tag filter', d: 'Afunda e abre espaço para o visto.', t: 'Afundar 180', u: ['form'], h: `
<div class="pp-fila">
  <label class="pp-chip"><input type="checkbox" checked>Linho</label>
  <label class="pp-chip"><input type="checkbox">Vergê</label>
  <label class="pp-chip"><input type="checkbox">Kraft</label>
</div>` },
{ id: 'cores', p: '1D14 2E13', c: 'acoes', n: 'Amostras de cor', b: 'color swatch paleta tinta', d: 'Discos de tinta em poços. O escolhido sobe e ganha um anel.', t: 'Subir 180', u: ['form'], h: `
<fieldset class="pp-cores"><legend class="pp-oculto">Cor da capa</legend>
  <input type="radio" name="cor" aria-label="Azul" style="--c:#2a4fa3" checked>
  <input type="radio" name="cor" aria-label="Carmim" style="--c:#b3273e">
  <input type="radio" name="cor" aria-label="Mostarda" style="--c:#e0a526">
  <input type="radio" name="cor" aria-label="Musgo" style="--c:#4c7443">
</fieldset>` },
/* ---------- Entrada e controles ---------- */
{ id: 'campo', p: '2C01 4V08', c: 'entrada', n: 'Campo cavado', b: 'input text field texto e-mail erro', d: 'No foco, a sombra fica nítida e uma linha contorna a borda. O erro usa aria-invalid.', t: 'Foco 180', u: ['form'], h: `
<div class="pp-pilha" style="justify-items:stretch">
  <div class="pp-campo">
    <label for="ex-nome">Nome</label>
    <input class="pp-entrada" id="ex-nome" placeholder="Como quer ser chamado">
  </div>
  <div class="pp-campo">
    <label for="ex-email">E-mail</label>
    <input class="pp-entrada" id="ex-email" type="email" value="ana@exemplo" aria-invalid="true" aria-describedby="ex-email-erro">
    <p class="pp-ajuda pp-ruim" id="ex-email-erro">Falta o final do endereço, como .com</p>
  </div>
</div>` },
{ id: 'area', p: '2C16', c: 'entrada', n: 'Área de texto', b: 'textarea mensagem comentário', d: 'Cresce com o texto nos navegadores que permitem.', t: 'Foco 180', u: ['form'], h: `
<div class="pp-campo">
  <label for="ex-msg">Mensagem</label>
  <textarea class="pp-entrada" id="ex-msg" placeholder="Escreva aqui"></textarea>
  <p class="pp-ajuda">Até 500 caracteres.</p>
</div>` },
{ id: 'busca-campo', p: '2C06', c: 'entrada', n: 'Campo de busca', b: 'search pesquisar lupa', d: 'O botão de limpar aparece quando há texto.', t: 'Foco 180', js: 1, u: ['form'], h: `
<label class="pp-busca">
  <span class="pp-oculto">Buscar</span>
  <input class="pp-entrada" type="search" placeholder="Buscar cadernos">
  <button type="button" data-pp-limpa aria-label="Limpar busca"></button>
</label>` },
{ id: 'senha', p: '2C08', c: 'entrada', n: 'Campo de senha', b: 'password mostrar ocultar', d: 'Um botão mostra ou oculta o que foi digitado.', t: 'Foco 180', js: 1, u: ['form'], h: `
<div class="pp-campo">
  <label for="ex-senha">Senha</label>
  <div class="pp-senha">
    <input class="pp-entrada" id="ex-senha" type="password" autocomplete="new-password">
    <button type="button" data-pp-mostrar>Mostrar</button>
  </div>
</div>` },
{ id: 'codigo', p: '2C10', c: 'entrada', n: 'Código de verificação', b: 'otp pin token dígitos', d: 'Avança sozinho, aceita colar e avisa com o evento pp-completo.', t: 'Foco 180', js: 1, u: ['form'], h: `
<fieldset class="pp-codigo"><legend class="pp-oculto">Código de 6 dígitos</legend>
  <input inputmode="numeric" autocomplete="one-time-code" aria-label="Dígito 1">
  <input inputmode="numeric" aria-label="Dígito 2">
  <input inputmode="numeric" aria-label="Dígito 3">
  <input inputmode="numeric" aria-label="Dígito 4">
  <input inputmode="numeric" aria-label="Dígito 5">
  <input inputmode="numeric" aria-label="Dígito 6">
</fieldset>` },
{ id: 'numero', p: '2C19', c: 'entrada', n: 'Contador numérico', b: 'stepper quantidade number', d: 'Fichas de menos e mais nas pontas, com limites do próprio campo.', t: 'Afundar 120', js: 1, u: ['form'], h: `
<div class="pp-numero">
  <button type="button" class="pp-botao" data-pp-passo="-1" aria-label="Diminuir">−</button>
  <input type="number" value="3" min="0" max="20" aria-label="Quantidade">
  <button type="button" class="pp-botao" data-pp-passo="1" aria-label="Aumentar">+</button>
</div>` },
{ id: 'selecao', p: '2E01', c: 'entrada', n: 'Lista de escolha', b: 'select dropdown combo', d: 'Usa a lista nativa do aparelho, com a aparência do campo cavado.', t: 'Foco 180', u: ['form', 'abre'], h: `
<div class="pp-campo">
  <label for="ex-gramatura">Gramatura</label>
  <div class="pp-selecao">
    <select class="pp-entrada" id="ex-gramatura">
      <option>90 g/m²</option><option selected>180 g/m²</option><option>300 g/m²</option>
    </select>
  </div>
</div>` },
{ id: 'calendario', p: '2E08', c: 'entrada', n: 'Calendário de folha', b: 'date picker data dia mês agenda', d: 'O mês vira como folha. O valor fica no campo oculto, no formato 2026-12-27.', t: 'Virar 240|Marcar 180', js: 1, u: ['form'], h: `
<div class="pp-calendario">
  <input type="hidden" name="data" value="">
</div>` },
{ id: 'slider', p: '2S01', c: 'entrada', n: 'Slider de canaleta', b: 'range deslizante volume', d: 'O pino cresce 5% ao ser pego. Um clique no sulco leva o pino até lá.', t: 'Pegar 120|Ir até o clique 180', js: 1, u: ['form', 'arrasta'], h: `
<div class="pp-rotulo"><label for="ex-esp">Espessura do papel</label><output for="ex-esp"></output></div>
<span class="pp-slider">
  <input type="range" id="ex-esp" min="60" max="300" step="5" value="180" data-unidade=" g/m²"><i></i>
</span>` },
{ id: 'dial', p: '2S13', c: 'entrada', n: 'Dial tátil', b: 'knob rotativo girar botão', d: 'Gire com o dedo ou o cursor, ou use as setas. Só a marca roda, a luz fica parada.', t: 'Ajuste 180', js: 1, u: ['form', 'arrasta'], h: `
<div class="pp-fila">
  <label class="pp-dial"><input type="range" min="0" max="100" value="64" aria-label="Temperatura"><output></output></label>
  <label class="pp-dial pp-pequeno"><input type="range" min="0" max="10" value="4" aria-label="Contraste"><output></output></label>
</div>` },
/* ---------- Navegação e estrutura ---------- */
{ id: 'barra', p: '3N01', c: 'estrutura', n: 'Barra inferior flutuante', b: 'tab bar navegação celular rodapé', d: 'O ícone escolhido sobe e um sulco se forma ao redor.', t: 'Subir 240', js: 1, h: `
<nav class="pp-barra" aria-label="Principal">
  <button><span>${icone('casa')}</span>Início</button>
  <button><span>${icone('lupa')}</span>Buscar</button>
  <button aria-current="page"><span>${icone('caderno')}</span>Cadernos</button>
  <button><span>${icone('pessoa')}</span>Perfil</button>
</nav>` },
{ id: 'lateral', p: '3N04', c: 'estrutura', n: 'Barra lateral', b: 'sidebar menu trilho navegação', d: 'Recolhe para um trilho só com ícones.', t: 'Recolher 320', js: 1, u: ['abre'], h: `
<nav class="pp-lateral" aria-label="Seções">
  <button data-pp-recolhe aria-expanded="true" aria-label="Recolher menu">${icone('menu')}<span>Recolher</span></button>
  <a href="#lateral" aria-current="page">${icone('casa')}<span>Início</span></a>
  <a href="#lateral">${icone('caderno')}<span>Cadernos</span></a>
  <a href="#lateral">${icone('pessoa')}<span>Perfil</span></a>
</nav>` },
{ id: 'abas', p: '3N10 1D02', c: 'estrutura', n: 'Abas de fichário', b: 'tabs folder pasta', d: 'A aba escolhida sobe e se junta à folha. Setas trocam de aba.', t: 'Subir 240', js: 1, u: ['abre'], h: `
<div class="pp-abas">
  <div role="tablist" aria-label="Pedido">
    <button role="tab" aria-selected="true" aria-controls="ab-1" id="tab-1">Resumo</button>
    <button role="tab" aria-selected="false" aria-controls="ab-2" id="tab-2">Itens</button>
    <button role="tab" aria-selected="false" aria-controls="ab-3" id="tab-3">Histórico</button>
  </div>
  <div role="tabpanel" id="ab-1" aria-labelledby="tab-1"><div>Dois cadernos e uma caixa de lápis.</div></div>
  <div role="tabpanel" id="ab-2" aria-labelledby="tab-2" hidden><div>Caderno de linho, caderno vergê e lápis 2B.</div></div>
  <div role="tabpanel" id="ab-3" aria-labelledby="tab-3" hidden><div>Criado ontem, pago hoje.</div></div>
</div>` },
{ id: 'migalhas', p: '3N13', c: 'estrutura', n: 'Trilha de navegação', b: 'breadcrumb caminho migalhas', d: 'Mostra onde a pessoa está e o caminho de volta.', h: `
<nav class="pp-migalhas" aria-label="Você está em">
  <ol>
    <li><a href="#migalhas">Início</a></li>
    <li><a href="#migalhas">Cadernos</a></li>
    <li aria-current="page">Linho azul</li>
  </ol>
</nav>` },
{ id: 'etapas', p: '3N16', c: 'estrutura', n: 'Etapas', b: 'stepper wizard progresso passos', d: 'Marque data-feito nas etapas concluídas e aria-current na atual.', t: 'Preencher 320', h: `
<ol class="pp-etapas">
  <li data-feito>Papel</li>
  <li data-feito>Capa</li>
  <li aria-current="step">Entrega</li>
  <li>Pagamento</li>
</ol>` },
{ id: 'menu', p: '3N21 1B06', c: 'estrutura', n: 'Menu suspenso', b: 'dropdown menu ações contexto', d: 'Desdobra a partir do botão. Funciona com setas e Esc.', t: 'Abrir 240|Fechar 135', js: 1, u: ['abre'], h: `
<div class="pp-menu">
  <button class="pp-botao" aria-haspopup="menu" aria-expanded="false">Ações <span class="pp-seta-so"></span></button>
  <div class="pp-menu-lista">
    <button>Renomear</button>
    <button>Duplicar</button>
    <hr>
    <button class="pp-perigo">Excluir</button>
  </div>
</div>` },
{ id: 'cartao', p: '3C01', c: 'estrutura', n: 'Cartão', b: 'card folha caixa', d: 'Em div fica pousado. Em link ou botão, sobe ao passar o ponteiro.', t: 'Subir 240', h: `
<a class="pp-cartao" href="#cartao">
  <h3>Caderno de linho</h3>
  <p>Capa em trama de tecido, 120 folhas sem pauta.</p>
  <span class="pp-selo" data-tipo="ok">Disponível</span>
</a>` },
{ id: 'sanfona', p: '3C10 3C02', c: 'estrutura', n: 'Cartão expansível', b: 'accordion sanfona acordeão expandir', d: 'Sai do baixo-relevo, sobe da folha e o texto entra por baixo.', t: 'Abrir 320|Fechar 240', js: 1, u: ['abre'], h: `
<div class="pp-sanfona">
  <div class="pp-ficha">
    <button aria-expanded="true">Como a luz funciona?</button>
    <div class="pp-fole"><div><p>Vem sempre de cima e da esquerda, em todas as peças.</p></div></div>
  </div>
  <div class="pp-ficha">
    <button aria-expanded="false">O que é cavado?</button>
    <div class="pp-fole"><div><p>O que recebe algo: um texto, um pino ou uma marca.</p></div></div>
  </div>
</div>` },
{ id: 'modal', p: '3C13', c: 'estrutura', n: 'Janela modal', b: 'dialog popup confirmação', d: 'Usa o dialog nativo: prende o foco e fecha com Esc ou clique fora.', t: 'Abrir 320|Fechar 240', js: 1, u: ['abre'], h: `
<button class="pp-botao" data-pp-abre="#ex-modal">Abrir janela</button>
<dialog class="pp-modal" id="ex-modal" aria-labelledby="ex-modal-t">
  <h2 id="ex-modal-t">Arquivar este caderno?</h2>
  <p>Ele sai da lista, e você pode trazer de volta quando quiser.</p>
  <div class="pp-acoes">
    <button class="pp-botao" data-pp-fecha>Cancelar</button>
    <button class="pp-botao pp-cor" data-pp-fecha>Arquivar</button>
  </div>
</dialog>` },
{ id: 'gaveta', p: '3C16', c: 'estrutura', n: 'Folha inferior', b: 'bottom sheet gaveta drawer', d: 'Sobe da base da tela. Boa para o celular.', t: 'Abrir 320', js: 1, u: ['abre'], h: `
<button class="pp-botao" data-pp-abre="#ex-gaveta">Abrir folha</button>
<dialog class="pp-gaveta" id="ex-gaveta" aria-labelledby="ex-gaveta-t">
  <h2 id="ex-gaveta-t">Compartilhar</h2>
  <p>Escolha quem pode ver este caderno.</p>
  <label class="pp-opcao"><input class="pp-chave" type="checkbox" role="switch" checked> Minha equipe</label>
  <label class="pp-opcao"><input class="pp-chave" type="checkbox" role="switch"> Qualquer pessoa com o link</label>
  <div class="pp-acoes"><button class="pp-botao pp-cor" data-pp-fecha>Pronto</button></div>
</dialog>` },
{ id: 'lista-itens', p: '3L01', c: 'estrutura', n: 'Lista', b: 'list itens linhas', d: 'Linhas numa folha só. O último item de cada linha vai para a direita.', h: `
<ul class="pp-lista">
  <li><span class="pp-avatar">AL</span><div>Ana Lima<small>Encadernação</small></div><span class="pp-selo" data-tipo="ok">Ativa</span></li>
  <li><span class="pp-avatar" style="--c:#b3273e">RC</span><div>Rui Costa<small>Impressão</small></div><span class="pp-selo">Ausente</span></li>
</ul>` },
{ id: 'divisor', p: '3L20 5-41', c: 'estrutura', n: 'Divisor', b: 'hr separador linha rasgado picotado', d: 'Vinco, picote ou borda rasgada.', h: `
<hr class="pp-divisor">
<hr class="pp-divisor pp-picotado">
<hr class="pp-divisor pp-rasgado">` },
{ id: 'tabela', p: '3L08 4T11', c: 'estrutura', n: 'Tabela', b: 'table dados colunas ordenar', d: 'Os títulos com botão ordenam. Use data-valor quando o texto não servir para ordenar.', t: 'Seta 180', js: 1, l: 1, h: `
<div class="pp-tabela">
  <table>
    <thead><tr>
      <th aria-sort="ascending"><button>Papel</button></th>
      <th aria-sort="none"><button>Situação</button></th>
      <th aria-sort="none" class="pp-num"><button>Folhas</button></th>
    </tr></thead>
    <tbody>
      <tr><td>Algodão</td><td><span class="pp-selo" data-tipo="ok">Em estoque</span></td><td class="pp-num">1240</td></tr>
      <tr><td>Kraft</td><td><span class="pp-selo" data-tipo="atencao">Acabando</span></td><td class="pp-num">85</td></tr>
      <tr><td>Vergê</td><td><span class="pp-selo" data-tipo="erro">Esgotado</span></td><td class="pp-num">0</td></tr>
    </tbody>
  </table>
</div>` },
/* ---------- Feedback e dados ---------- */
{ id: 'progresso', p: '4P01', c: 'dados', n: 'Progresso embutido', b: 'progress bar barra carregamento', d: 'O reflexo só cruza a barra enquanto houver data-ativo.', t: 'Avançar 320|Reflexo 2400', js: 1, h: `
<div class="pp-progresso" id="ex-prog" role="progressbar" aria-label="Envio" aria-valuemin="0" aria-valuemax="100" aria-valuenow="42" style="--pp-v:.42"><i></i></div>
<div class="pp-fila" style="margin-top:16px">
  <button class="pp-botao pp-pequeno" onclick="PaperUI.progresso('#ex-prog', 20, true)">20%</button>
  <button class="pp-botao pp-pequeno" onclick="PaperUI.progresso('#ex-prog', 75, true)">75%</button>
  <button class="pp-botao pp-pequeno" onclick="PaperUI.progresso('#ex-prog', 100, false)">Concluir</button>
</div>` },
{ id: 'anel', p: '4P04', c: 'dados', n: 'Anel de progresso', b: 'circular ring meta porcentagem', d: 'Um sulco redondo que se enche de tinta. Mude com PaperUI.progresso.', t: 'Avançar 320', h: `
<div class="pp-anel" role="progressbar" aria-label="Meta do mês" aria-valuemin="0" aria-valuemax="100" aria-valuenow="68" style="--pp-v:.68">68%</div>` },
{ id: 'alerta', p: '4V04', c: 'dados', n: 'Alerta em linha', b: 'alert banner mensagem erro sucesso atenção', d: 'Quatro tipos: info, ok, atencao e erro, sempre com ícone e texto.', t: 'Sair 180', js: 1, l: 1, h: `
<div class="pp-pilha" style="justify-items:stretch">
  <div class="pp-alerta" data-tipo="ok"><div><strong>Pedido enviado</strong>Você recebe a confirmação por e-mail.</div><button class="pp-x" data-pp-remove aria-label="Dispensar"></button></div>
  <div class="pp-alerta" data-tipo="atencao"><div><strong>Papel acabando</strong>Restam 85 folhas de kraft.</div></div>
  <div class="pp-alerta" data-tipo="erro"><div><strong>Não foi possível salvar</strong>Verifique a conexão e tente de novo.</div></div>
</div>` },
{ id: 'esqueleto', p: '4P09', c: 'dados', n: 'Esqueleto', b: 'skeleton carregando placeholder', d: 'Marca o lugar do conteúdo que ainda está chegando.', t: 'Respirar 1900', h: `
<div class="pp-fila" style="flex-wrap:nowrap" aria-busy="true" aria-label="Carregando">
  <span class="pp-esqueleto pp-disco"></span>
  <div style="flex:1;display:grid;gap:10px">
    <span class="pp-esqueleto" style="width:55%"></span>
    <span class="pp-esqueleto"></span>
  </div>
</div>` },
{ id: 'aviso', p: '4V01 4V02 4V03', c: 'dados', n: 'Aviso temporário', b: 'toast snackbar notificação', d: 'Surge no canto e some sozinho. O tempo para enquanto o ponteiro está em cima.', t: 'Surgir 320|Sair 180', js: 1, h: `
<button class="pp-botao" onclick="PaperUI.aviso('Caderno salvo', { tipo: 'ok' })">Salvar</button>
<button class="pp-botao" onclick="PaperUI.aviso('Nota excluída', { acao: 'Desfazer', aoAgir: () => PaperUI.aviso('Nota de volta') })">Excluir nota</button>` },
{ id: 'dica', p: '4V09', c: 'dados', n: 'Dica', b: 'tooltip ajuda balão', d: 'Aparece com o ponteiro ou o foco do teclado. Com o JavaScript, Esc fecha.', t: 'Surgir 180', h: `
<span class="pp-dica">
  <button class="pp-botao" aria-describedby="ex-dica">Gramatura</button>
  <span role="tooltip" id="ex-dica">Peso do papel por metro quadrado.</span>
</span>` },
{ id: 'selo', p: '4S01', c: 'dados', n: 'Selo de status', b: 'badge tag situação estado', d: 'O texto diz o estado; a cor e a forma do ponto só reforçam.', h: `
<div class="pp-fila">
  <span class="pp-selo">Rascunho</span>
  <span class="pp-selo" data-tipo="info">Em análise</span>
  <span class="pp-selo" data-tipo="ok">Aprovado</span>
  <span class="pp-selo" data-tipo="atencao">Pendente</span>
  <span class="pp-selo" data-tipo="erro">Recusado</span>
</div>` },
{ id: 'avatar', p: '4S05 4S07', c: 'dados', n: 'Avatar', b: 'foto perfil pessoa iniciais grupo', d: 'Iniciais ou foto, sozinho ou em pilha.', h: `
<div class="pp-fila">
  <span class="pp-avatar" data-online role="img" aria-label="Ana Lima, online">AL</span>
  <div class="pp-avatares">
    <span class="pp-avatar" style="--c:#b3273e">RC</span>
    <span class="pp-avatar" style="--c:#e0a526">MS</span>
    <span class="pp-avatar" style="--c:#4c7443">JP</span>
    <span class="pp-avatar" style="--c:#7d7264">+4</span>
  </div>
</div>` },
{ id: 'indicador', p: '4S18', c: 'dados', n: 'Cartão de indicador', b: 'kpi métrica número painel dashboard', d: 'Um número grande com o contexto da mudança.', h: `
<div class="pp-indicador">
  <span>Pedidos na semana</span>
  <strong>128</strong>
  <small>16 a mais que na semana passada</small>
</div>` },
{ id: 'colunas', p: '4G01', c: 'dados', n: 'Gráfico de colunas', b: 'bar chart barras gráfico', d: 'Cada coluna recebe --pp-v de 0 a 1 e traz o valor escrito.', t: 'Crescer 480', h: `
<ul class="pp-colunas" aria-label="Pedidos por dia">
  <li style="--pp-v:.5"><b>14</b><i></i><span>Seg</span></li>
  <li style="--pp-v:.7143"><b>20</b><i></i><span>Ter</span></li>
  <li style="--pp-v:.6429"><b>18</b><i></i><span>Qua</span></li>
  <li style="--pp-v:1"><b>28</b><i></i><span>Qui</span></li>
  <li style="--pp-v:.8571"><b>24</b><i></i><span>Sex</span></li>
</ul>` },
/* ---------- Próprios do papel ---------- */
{ id: 'postit', p: '5-32 3C08', c: 'papel', n: 'Post-it', b: 'sticky note nota lembrete mural arrastar', d: 'Arraste para descolar e colar em outro lugar, ou use as setas. Fora do mural, a nota fica fixa.', t: 'Descolar 200|Colar 220|Organizar 480', js: 1, u: ['arrasta'], l: 1, h: `
<div class="pp-mural" id="ex-mural">
  <div class="pp-nota" data-x=".04" data-y=".1">Testar no celular com o dedo<button class="pp-x" data-pp-remove aria-label="Descolar nota"></button></div>
  <div class="pp-nota" data-x=".36" data-y=".55" style="--c:#f9b9c3;--r:1.4deg">Kraft só nas embalagens?<button class="pp-x" data-pp-remove aria-label="Descolar nota"></button></div>
  <div class="pp-nota" data-x=".62" data-y=".12" style="--c:#b5d8f7;--r:-.8deg">Fechar é mais rápido que abrir<button class="pp-x" data-pp-remove aria-label="Descolar nota"></button></div>
  <div class="pp-nota" data-x=".97" data-y=".75" style="--c:#ffc98f;--r:2deg">Mostrar para a equipe<button class="pp-x" data-pp-remove aria-label="Descolar nota"></button></div>
</div>
<button class="pp-botao pp-pequeno" style="margin-top:16px" onclick="PaperUI.organizar(document.querySelector('#ex-mural'))">Organizar em grade</button>` },
{ id: 'canto', p: '5-01 5-16', c: 'papel', n: 'Canto dobrado', b: 'dog ear orelha marcador salvar favorito', d: 'Clicar no canto dobra a folha e marca como salva.', t: 'Espiar 180|Dobrar 240', js: 1, h: `
<article class="pp-canto">
  <h3>Guia de tipos de papel</h3>
  <p>Vergê tem linhas finas, linho lembra tecido e kraft mostra a fibra.</p>
  <button class="pp-dobra" data-pp-alterna aria-pressed="false" aria-label="Salvar guia"></button>
</article>` },
{ id: 'carimbo', p: '5-57', c: 'papel', n: 'Carimbo', b: 'stamp aprovado pago recebido', d: 'A marca cai, a folha afunda um pouco e a tinta assenta com falhas.', t: 'Cair 180|Assentar 120', js: 1, h: `
<div class="pp-cartao">
  <h3>Recibo 128</h3>
  <p>Caderno de linho, R$ 48,00</p>
  <span class="pp-carimbo" id="ex-carimbo">Pago</span>
</div>
<button class="pp-botao pp-pequeno" style="margin-top:16px" onclick="PaperUI.carimbar('#ex-carimbo')">Carimbar de novo</button>` },
{ id: 'bilhete', p: '3C07 5-43', c: 'papel', n: 'Bilhete destacável', b: 'ticket ingresso cupom canhoto', d: 'O canhoto se solta pelo picote quando é usado.', t: 'Destacar 480', js: 1, h: `
<div class="pp-bilhete">
  <div><strong>Oficina de encadernação</strong><br>Sábado, 14h, sala 2</div>
  <button class="pp-canhoto" data-pp-alterna aria-pressed="false">Usar</button>
</div>` },
{ id: 'foto', p: '5-40 5-33', c: 'papel', n: 'Foto com fita', b: 'washi tape polaroid imagem', d: 'Uma foto colada com fita translúcida. Troque o bloco por uma imagem.', h: `
<figure class="pp-foto">
  <div style="background:linear-gradient(#a9c6f0 55%,#4c7443 55%)"></div>
  <figcaption>Passeio no campo</figcaption>
  <span class="pp-fita" style="--c:#e0a526"></span>
</figure>` },
{ id: 'envelope', p: '3C09 5-53', c: 'papel', n: 'Envelope que abre', b: 'envelope carta mensagem convite lacre', d: 'O lacre some, a aba gira e a carta sobe. Guarde para momentos raros.', t: 'Aba 320|Carta 360', js: 1, u: ['abre'], h: `
<button class="pp-envelope" aria-expanded="false" aria-label="Convite">
  <span class="pp-carta"><strong>Você foi convidado</strong><br>Abertura da oficina, sábado às 14h.</span>
  <span class="pp-lacre"></span>
</button>` },
]);
