# Paper UI 0.2.0: contexto para IA

Tema de interface com textura de papel, em CSS e JavaScript puros. Use este arquivo no lugar de ler `paper-ui*.css`, `paper-ui*.js`, `elementos*.js` ou `catalogo.*`, que são grandes. Ele tem as regras, o HTML dos 51 elementos do núcleo e o índice dos outros 408.

**Elemento fora do núcleo:** ache o id no índice e leia só a linha dele: `grep '^id ' contexto-ia/<módulo>.md`. Sem terminal, peça à pessoa o arquivo do módulo. Não invente classe, atributo nem função: se não está aqui nem no módulo, não existe.

## Instalar

```html
<html lang="pt-BR" data-pp-papel="algodao"> <!-- algodao, azul, kraft, noite, auto. Também vale em um trecho da página -->
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Atkinson+Hyperlegible:wght@400;700&family=Gabarito:wght@600;800&family=Kalam&display=swap">
<link rel="stylesheet" href="paper-ui.css">          <!-- sempre -->
<link rel="stylesheet" href="paper-ui-dados.css">    <!-- só os módulos usados -->
<script src="paper-ui.js" defer></script>            <!-- só se houver elemento sem a marca css -->
<script src="paper-ui-dados.js" defer></script>      <!-- mesma ordem do CSS, layouts por último -->
<body class="pp-pagina">                             <!-- pinta o fundo, define fonte, rolagem e seletor -->
```

Módulos: `acoes`, `entrada`, `estrutura`, `dados`, `papel`, `pecas`, `animacoes`, `layouts`. São independentes entre si, mas todos precisam do núcleo.

## Regras

- Comece pelo núcleo. Carregue um módulo só quando usar algo dele.
- Escreva CSS próprio só para distribuir na tela (grid, gap, largura). Cor, sombra, borda e textura vêm das classes. Para algo novo, use as variáveis.
- Texto direto na página usa `h1` a `h4` e `p` comuns. Bloco de conteúdo vai em `.pp-cartao` ou `.pp-painel`.
- Campos seguidos não trazem espaço entre si: envolva em um bloco com `display:grid;gap:16px`.
- Uma ação principal (`pp-botao pp-cor`) por área. Efeitos do módulo `papel` são tempero: um ou dois por tela.
- Mantenha os `aria-*`, `role`, `label` e `id` do modelo; o JavaScript depende deles. Troque os ids para não repetir.
- Botão só com ícone leva `aria-label`. Alvo de toque de 44 px.
- Não crie animação contínua com `box-shadow` nem `margin`: use `transform` e `opacity`. O movimento reduzido já é respeitado.
- HTML inserido depois é iniciado sozinho. Ao mudar valor por código, chame `PaperUI.atualizar(el)`.
- React ou Vue controlando o estado: ponha `data-pp-manual` no elemento e mude `aria-expanded`, `aria-pressed` e afins você mesmo.
- Envio, gravação e pagamento são só interface.

## Variáveis (em `:root`, depois do paper-ui.css)

`--pp-cor` destaque, `--pp-sobre` texto sobre ele, `--pp-cama` e `--pp-cama2` fundos, `--pp-peca` peças, `--pp-tinta` e `--pp-tinta2` textos, `--pp-borda`, `--pp-fio` linha fina, `--pp-ok`, `--pp-atencao`, `--pp-erro`, `--pp-g1` a `--pp-g5` séries, `--pp-raio` 14px, `--pp-ritmo` 1 (multiplica durações), `--pp-fonte`, `--pp-fonte-titulo`, `--pp-fonte-mao`.
Para peças próprias: `background:var(--pp-folha-fundo)`; sombras `--pp-n1` a `--pp-n4` (altura), `--pp-baixo` e `--pp-poco` (afundado); durações `--pp-toque` 120, `--pp-leve` 180, `--pp-folha` 240, `--pp-dobra` 320, `--pp-pagina` 480 ms; curva `--pp-papel-fino`.

## Atributos que agem sem JavaScript seu

`data-pp-abre="#id"` abre `<dialog>`, `data-pp-fecha`, `data-pp-alterna` liga e desliga, `data-pp-remove`, `data-pp-passo="1"` soma no número, `data-pp-mostrar` senha, `data-pp-limpa` busca, `data-pp-recolhe` menu lateral.

## Funções (`PaperUI.`)

`tema({papel, ritmo, grao:0-100, calmo})`, `aviso(texto, {tipo:'info|ok|atencao|erro', acao, aoAgir, tempo})` com `tempo:0` fixo, `abrir('#id')`, `fechar('#id')`, `progresso(alvo, 0-100, ativo)`, `carimbar(alvo)`, `organizar(mural)`, `remover(el)`, `atualizar(el)`, `confete(el)`, `registrar('.seletor', el => {})` roda uma vez por elemento, `arrasto('.seletor', {inicio, move, fim})` com `(el, {x, y, dx, dy, e, d})`.
entrada: `envio(linha, 0-100)`. estrutura: `comandos(lista)`, `guia(passos)`. dados: `grafico(alvo, dados)`, `partes(alvo, n)`, `resma(alvo, fração)`, `sucesso(alvo)`, `salvo(alvo, estado, texto)`, `contar(alvo, valor)`. papel: `virar`, `ficha`, `dobradura`, `rasga`, `amassar`, `desamassar`, `traco`, `levantar`, `imprimir`, `vegetal`. pecas: `barbante(alvo)` redesenha os fios, `correr(de, para)` manda uma conta pelo fio. animacoes: `trocar(palco, tela ou 1/-1, {tipo})`, `entrar(el, tipo)`, `sair(el, tipo, {remover})`, `acomodar(lista, mudanca)`, `altura(el, mudanca)`, `rotulo(el, texto)`, `crescer(origem, dialogo)`, `recolher(dialogo)`, `voar(el, destino)`, `gesto(el, tipo)`; todas devolvem Promise. Sem JS próprio: `data-pp-tela="proxima|anterior|#id"` com `data-pp-palco`, `data-pp-entra="tipo"` (anima ao aparecer), `data-pp-entrar`, `data-pp-sair`, `data-pp-cresce="#dialogo"`, `data-pp-gesto`, `data-pp-quadros="12"`. Entre páginas: `paper-ui-paginas.css/.js` no `<head>` e `data-pp-passagem="folha"` no `<html>`.

## Eventos (sobem na árvore; o valor vem em `event.detail`)

Campos, slider, dial e calendário usam `input` e `change` nativos. Núcleo: `pp-alterna {ativo}`, `pp-move {x,y}` de 0 a 1, `pp-completo {codigo}`, `pp-remove` cancelável.
animacoes: `pp-troca` e `pp-trocou {tela}`, `pp-entrou`, `pp-saiu`, `pp-chegou`. pecas: `pp-carimba {valor}`, `pp-retira {senha}`, `pp-vota {valor}`, `pp-volta`, `pp-muda` (rotativo `{indice}`, balança `{esquerda,direita}`, música `{furos}`), `pp-risca` (item da comanda), `pp-pronta {comanda, desfaz()}`. acoes: `pp-confirma`, `pp-conclui`, `pp-envia`, `pp-fim`, `pp-escolhe {valor}`, `pp-muda`. entrada: `pp-arquivo {arquivo,linha}`, `pp-retira`, `pp-tenta`, `pp-cor {valor}`, `pp-escolhe {valor}`, `pp-intervalo {inicio,fim}`, `pp-completo {valor}`, `pp-ligado`. estrutura: `pp-carrega {pronto(acabou)}`, `pp-reordena {lista,posicao}`, `pp-pagina {pagina}`, `pp-divide {valor}`, `pp-escolhe {lado,carta}`. dados: `pp-atualiza {pronto()}`, `pp-fim`. papel: `pp-muda {valor}`, `pp-vira {posicao}`, `pp-alterna`, `pp-arranca` e `pp-amassa` canceláveis, `pp-rasgou {desfaz()}`, `pp-revela`, `pp-destaca {texto}`, `pp-move`.

## Como ler os modelos

Cada linha é `id | nome e uso | HTML`. `css` depois do id: funciona sem JavaScript. `…` marca itens iguais que foram cortados: repita o padrão. `<svg.i/>` é um ícone seu: `<svg class="pp-icone" viewBox="0 0 24 24" aria-hidden="true"><path d="…"/></svg>` (traço, sem preenchimento). `<svg…/>` é um desenho seu.

## Núcleo (`paper-ui.css` e `paper-ui.js`)

botao css | Botão almofadado. Flutua sobre a folha e afunda ao clicar. | <div class="pp-fila"><button class="pp-botao pp-cor">Publicar</button><button class="pp-botao">Salvar rascunho</button><button class="pp-botao pp-tonal">Duplicar</button><button class="pp-botao pp-contorno">Visualizar</button><button class="pp-botao pp-texto">Cancelar</button><button class="pp-botao pp-perigo">Excluir</button><button class="pp-botao pp-pequeno">Pequeno</button><button class="pp-botao pp-grande">Grande</button><button class="pp-botao" disabled>Desativado</button></div>
botao-icone | Botão de ícone. Com data-pp-alterna, fica pressionado até o próximo clique. | <div class="pp-fila"><button class="pp-botao pp-redondo" aria-label="Favoritar" aria-pressed="true" data-pp-alterna><svg.i/></button><button class="pp-botao pp-redondo" aria-label="Buscar"><svg.i/></button></div>
botao-carregando css | Botão com carregamento. Com aria-busy, afunda e gira o indicador sem mudar de largura. | <button class="pp-botao pp-cor" onclick="this.ariaBusy = 'true'; setTimeout(() => this.ariaBusy = 'false', 2500)">Enviar pedido</button>
botao-flutuante css | Botão flutuante. Fica no nível mais alto. Posicione com position: fixed na sua página. | <div class="pp-fila"><button class="pp-botao pp-cor pp-flutuante"><svg.i/> Nova nota</button><button class="pp-botao pp-flutuante pp-redondo" aria-label="Adicionar"><svg.i/></button></div>
botao-adesivo css | Botão adesivo. O canto descola ao passar o ponteiro e alisa no clique. | <button class="pp-adesivo">Quero participar</button>
botao-dividido | Botão dividido. Ação principal de um lado, outras opções do outro. | <div class="pp-dividido"><button class="pp-botao pp-cor">Salvar</button><div class="pp-menu"><button class="pp-botao pp-cor" aria-label="Mais opções de salvar" aria-haspopup="menu" aria-expanded="false"><span class="pp-seta-so"></span></button><div class="pp-menu-lista pp-direita"><button>Salvar como modelo</button><button>Salvar uma cópia</button></div></div></div>
radio css | Bullet seletor. Um poço raso que recebe uma esfera. | <div role="radiogroup" aria-label="Acabamento da capa"><label class="pp-opcao"><input class="pp-radio" type="radio" name="capa" value="linho" checked> Capa de linho</label><label class="pp-opcao"><input class="pp-radio" type="radio" name="capa" value="verge"> Capa vergê</label>…</div>
chave css | Chave em trilho. O pino desliza, a sombra chega depois e a luz acende ao travar. | <label class="pp-opcao"><input class="pp-chave" type="checkbox" role="switch" checked> Avisar por e-mail</label><label class="pp-opcao"><input class="pp-chave" type="checkbox" role="switch"> Som de papel</label>
caixa css | Caixa em baixo-relevo. O fundo aprofunda enquanto o visto é desenhado. O risco no texto é opcional. | <label class="pp-opcao"><input class="pp-caixa" type="checkbox" checked> <span class="pp-riscavel">Escolher o papel</span></label><label class="pp-opcao"><input class="pp-caixa" type="checkbox"> <span class="pp-riscavel">Testar os tempos</span></label><label class="pp-opcao"><input class="pp-caixa" type="checkbox"> Aceito receber novidades</label>
segmentado | Controle segmentado. A cápsula desliza por baixo do texto e ajusta a largura. | <div class="pp-segmentado" role="radiogroup" aria-label="Período"><label><input type="radio" name="periodo" value="dia"> Dia</label><label><input type="radio" name="periodo" value="semana" checked> Semana</label>…</div>
chips css | Chip de filtro. Afunda e abre espaço para o visto. | <div class="pp-fila"><label class="pp-chip"><input type="checkbox" checked>Linho</label><label class="pp-chip"><input type="checkbox">Vergê</label>…</div>
cores css | Amostras de cor. Discos de tinta em poços. O escolhido sobe e ganha um anel. | <fieldset class="pp-cores"><legend class="pp-oculto">Cor da capa</legend><input type="radio" name="cor" aria-label="Azul" style="--c:#2a4fa3" checked><input type="radio" name="cor" aria-label="Carmim" style="--c:#b3273e">…</fieldset>
campo css | Campo cavado. No foco, a sombra fica nítida e uma linha contorna a borda. O erro usa aria-invalid. | <div class="pp-pilha" style="justify-items:stretch"><div class="pp-campo"><label for="ex-nome">Nome</label><input class="pp-entrada" id="ex-nome" placeholder="Como quer ser chamado"></div><div class="pp-campo"><label for="ex-email">E-mail</label><input class="pp-entrada" id="ex-email" type="email" value="ana@exemplo" aria-invalid="true" aria-describedby="ex-email-erro"><p class="pp-ajuda pp-ruim" id="ex-email-erro">Falta o final do endereço, como .com</p></div></div>
area css | Área de texto. Cresce com o texto nos navegadores que permitem. | <div class="pp-campo"><label for="ex-msg">Mensagem</label><textarea class="pp-entrada" id="ex-msg" placeholder="Escreva aqui"></textarea><p class="pp-ajuda">Até 500 caracteres.</p></div>
busca-campo | Campo de busca. O botão de limpar aparece quando há texto. | <label class="pp-busca"><span class="pp-oculto">Buscar</span><input class="pp-entrada" type="search" placeholder="Buscar cadernos"><button type="button" data-pp-limpa aria-label="Limpar busca"></button></label>
senha | Campo de senha. Um botão mostra ou oculta o que foi digitado. | <div class="pp-campo"><label for="ex-senha">Senha</label><div class="pp-senha"><input class="pp-entrada" id="ex-senha" type="password" autocomplete="new-password"><button type="button" data-pp-mostrar>Mostrar</button></div></div>
codigo | Código de verificação. Avança sozinho, aceita colar e avisa com o evento pp-completo. | <fieldset class="pp-codigo"><legend class="pp-oculto">Código de 6 dígitos</legend><input inputmode="numeric" autocomplete="one-time-code" aria-label="Dígito 1"><input inputmode="numeric" aria-label="Dígito 2"><input inputmode="numeric" aria-label="Dígito 3">…</fieldset>
numero | Contador numérico. Fichas de menos e mais nas pontas, com limites do próprio campo. | <div class="pp-numero"><button type="button" class="pp-botao" data-pp-passo="-1" aria-label="Diminuir">−</button><input type="number" value="3" min="0" max="20" aria-label="Quantidade"><button type="button" class="pp-botao" data-pp-passo="1" aria-label="Aumentar">+</button></div>
selecao css | Lista de escolha. Usa a lista nativa do aparelho, com a aparência do campo cavado. | <div class="pp-campo"><label for="ex-gramatura">Gramatura</label><div class="pp-selecao"><select class="pp-entrada" id="ex-gramatura"><option>90 g/m²</option><option selected>180 g/m²</option>…</select></div></div>
calendario | Calendário de folha. O mês vira como folha. O valor fica no campo oculto, no formato 2026-12-27. | <div class="pp-calendario"><input type="hidden" name="data" value></div>
slider | Slider de canaleta. O pino cresce 5% ao ser pego. Um clique no sulco leva o pino até lá. | <div class="pp-rotulo"><label for="ex-esp">Espessura do papel</label><output for="ex-esp"></output></div><span class="pp-slider"><input type="range" id="ex-esp" min="60" max="300" step="5" value="180" data-unidade=" g/m²"><i></i></span>
dial | Dial tátil. Gire com o dedo ou o cursor, ou use as setas. Só a marca roda, a luz fica parada. | <div class="pp-fila"><label class="pp-dial"><input type="range" min="0" max="100" value="64" aria-label="Temperatura"><output></output></label><label class="pp-dial pp-pequeno"><input type="range" min="0" max="10" value="4" aria-label="Contraste"><output></output></label></div>
barra | Barra inferior flutuante. O ícone escolhido sobe e um sulco se forma ao redor. | <nav class="pp-barra" aria-label="Principal"><button><span><svg.i/></span>Início</button><button><span><svg.i/></span>Buscar</button><button aria-current="page"><span><svg.i/></span>Cadernos</button><button><span><svg.i/></span>Perfil</button></nav>
lateral | Barra lateral. Recolhe para um trilho só com ícones. | <nav class="pp-lateral" aria-label="Seções"><button data-pp-recolhe aria-expanded="true" aria-label="Recolher menu"><svg.i/><span>Recolher</span></button><a href="#lateral" aria-current="page"><svg.i/><span>Início</span></a><a href="#lateral"><svg.i/><span>Cadernos</span></a><a href="#lateral"><svg.i/><span>Perfil</span></a></nav>
abas | Abas de fichário. A aba escolhida sobe e se junta à folha. Setas trocam de aba. | <div class="pp-abas"><div role="tablist" aria-label="Pedido"><button role="tab" aria-selected="true" aria-controls="ab-1" id="tab-1">Resumo</button><button role="tab" aria-selected="false" aria-controls="ab-2" id="tab-2">Itens</button>…</div><div role="tabpanel" id="ab-1" aria-labelledby="tab-1"><div>Dois cadernos e uma caixa de lápis.</div></div><div role="tabpanel" id="ab-2" aria-labelledby="tab-2" hidden><div>Caderno de linho, caderno vergê e lápis 2B.</div></div>…</div>
migalhas css | Trilha de navegação. Mostra onde a pessoa está e o caminho de volta. | <nav class="pp-migalhas" aria-label="Você está em"><ol><li><a href="#migalhas">Início</a></li><li><a href="#migalhas">Cadernos</a></li><li aria-current="page">Linho azul</li></ol></nav>
etapas css | Etapas. Marque data-feito nas etapas concluídas e aria-current na atual. | <ol class="pp-etapas"><li data-feito>Papel</li><li data-feito>Capa</li><li aria-current="step">Entrega</li><li>Pagamento</li></ol>
menu | Menu suspenso. Desdobra a partir do botão. Funciona com setas e Esc. | <div class="pp-menu"><button class="pp-botao" aria-haspopup="menu" aria-expanded="false">Ações <span class="pp-seta-so"></span></button><div class="pp-menu-lista"><button>Renomear</button><button>Duplicar</button><hr><button class="pp-perigo">Excluir</button></div></div>
cartao css | Cartão. Em div fica pousado. Em link ou botão, sobe ao passar o ponteiro. | <a class="pp-cartao" href="#cartao"><h3>Caderno de linho</h3><p>Capa em trama de tecido, 120 folhas sem pauta.</p><span class="pp-selo" data-tipo="ok">Disponível</span></a>
sanfona | Cartão expansível. Sai do baixo-relevo, sobe da folha e o texto entra por baixo. | <div class="pp-sanfona"><div class="pp-ficha"><button aria-expanded="true">Como a luz funciona?</button><div class="pp-fole"><div><p>Vem sempre de cima e da esquerda, em todas as peças.</p></div></div></div><div class="pp-ficha"><button aria-expanded="false">O que é cavado?</button><div class="pp-fole"><div><p>O que recebe algo: um texto, um pino ou uma marca.</p></div></div></div></div>
modal | Janela modal. Usa o dialog nativo: prende o foco e fecha com Esc ou clique fora. | <button class="pp-botao" data-pp-abre="#ex-modal">Abrir janela</button><dialog class="pp-modal" id="ex-modal" aria-labelledby="ex-modal-t"><h2 id="ex-modal-t">Arquivar este caderno?</h2><p>Ele sai da lista, e você pode trazer de volta quando quiser.</p><div class="pp-acoes"><button class="pp-botao" data-pp-fecha>Cancelar</button><button class="pp-botao pp-cor" data-pp-fecha>Arquivar</button></div></dialog>
gaveta | Folha inferior. Sobe da base da tela. Boa para o celular. | <button class="pp-botao" data-pp-abre="#ex-gaveta">Abrir folha</button><dialog class="pp-gaveta" id="ex-gaveta" aria-labelledby="ex-gaveta-t"><h2 id="ex-gaveta-t">Compartilhar</h2><p>Escolha quem pode ver este caderno.</p><label class="pp-opcao"><input class="pp-chave" type="checkbox" role="switch" checked> Minha equipe</label><label class="pp-opcao"><input class="pp-chave" type="checkbox" role="switch"> Qualquer pessoa com o link</label><div class="pp-acoes"><button class="pp-botao pp-cor" data-pp-fecha>Pronto</button></div></dialog>
lista-itens css | Lista. Linhas numa folha só. O último item de cada linha vai para a direita. | <ul class="pp-lista"><li><span class="pp-avatar">AL</span><div>Ana Lima<small>Encadernação</small></div><span class="pp-selo" data-tipo="ok">Ativa</span></li><li><span class="pp-avatar" style="--c:#b3273e">RC</span><div>Rui Costa<small>Impressão</small></div><span class="pp-selo">Ausente</span></li></ul>
divisor css | Divisor. Vinco, picote ou borda rasgada. | <hr class="pp-divisor"><hr class="pp-divisor pp-picotado"><hr class="pp-divisor pp-rasgado">
tabela | Tabela. Os títulos com botão ordenam. Use data-valor quando o texto não servir para ordenar. | <div class="pp-tabela"><table><thead><tr><th aria-sort="ascending"><button>Papel</button></th><th aria-sort="none"><button>Situação</button></th><th aria-sort="none" class="pp-num"><button>Folhas</button></th></tr></thead><tbody><tr><td>Algodão</td><td><span class="pp-selo" data-tipo="ok">Em estoque</span></td><td class="pp-num">1240</td></tr><tr><td>Kraft</td><td><span class="pp-selo" data-tipo="atencao">Acabando</span></td><td class="pp-num">85</td></tr><tr><td>Vergê</td><td><span class="pp-selo" data-tipo="erro">Esgotado</span></td><td class="pp-num">0</td></tr></tbody></table></div>
progresso | Progresso embutido. O reflexo só cruza a barra enquanto houver data-ativo. | <div class="pp-progresso" id="ex-prog" role="progressbar" aria-label="Envio" aria-valuemin="0" aria-valuemax="100" aria-valuenow="42" style="--pp-v:.42"><i></i></div><div class="pp-fila" style="margin-top:16px"><button class="pp-botao pp-pequeno" onclick="PaperUI.progresso('#ex-prog', 20, true)">20%</button><button class="pp-botao pp-pequeno" onclick="PaperUI.progresso('#ex-prog', 75, true)">75%</button>…</div>
anel css | Anel de progresso. Um sulco redondo que se enche de tinta. Mude com PaperUI.progresso. | <div class="pp-anel" role="progressbar" aria-label="Meta do mês" aria-valuemin="0" aria-valuemax="100" aria-valuenow="68" style="--pp-v:.68">68%</div>
alerta | Alerta em linha. Quatro tipos: info, ok, atencao e erro, sempre com ícone e texto. | <div class="pp-pilha" style="justify-items:stretch"><div class="pp-alerta" data-tipo="ok"><div><strong>Pedido enviado</strong>Você recebe a confirmação por e-mail.</div><button class="pp-x" data-pp-remove aria-label="Dispensar"></button></div><div class="pp-alerta" data-tipo="atencao"><div><strong>Papel acabando</strong>Restam 85 folhas de kraft.</div></div><div class="pp-alerta" data-tipo="erro"><div><strong>Não foi possível salvar</strong>Verifique a conexão e tente de novo.</div></div></div>
esqueleto css | Esqueleto. Marca o lugar do conteúdo que ainda está chegando. | <div class="pp-fila" style="flex-wrap:nowrap" aria-busy="true" aria-label="Carregando"><span class="pp-esqueleto pp-disco"></span><div style="flex:1;display:grid;gap:10px"><span class="pp-esqueleto" style="width:55%"></span><span class="pp-esqueleto"></span></div></div>
aviso | Aviso temporário. Surge no canto e some sozinho. O tempo para enquanto o ponteiro está em cima. | <button class="pp-botao" onclick="PaperUI.aviso('Caderno salvo', { tipo: 'ok' })">Salvar</button><button class="pp-botao" onclick="PaperUI.aviso('Nota excluída', { acao: 'Desfazer', aoAgir: () => PaperUI.aviso('Nota de volta') })">Excluir nota</button>
dica css | Dica. Aparece com o ponteiro ou o foco do teclado. Com o JavaScript, Esc fecha. | <span class="pp-dica"><button class="pp-botao" aria-describedby="ex-dica">Gramatura</button><span role="tooltip" id="ex-dica">Peso do papel por metro quadrado.</span></span>
selo css | Selo de status. O texto diz o estado; a cor e a forma do ponto só reforçam. | <div class="pp-fila"><span class="pp-selo">Rascunho</span><span class="pp-selo" data-tipo="info">Em análise</span><span class="pp-selo" data-tipo="ok">Aprovado</span><span class="pp-selo" data-tipo="atencao">Pendente</span><span class="pp-selo" data-tipo="erro">Recusado</span></div>
avatar css | Avatar. Iniciais ou foto, sozinho ou em pilha. | <div class="pp-fila"><span class="pp-avatar" data-online role="img" aria-label="Ana Lima, online">AL</span><div class="pp-avatares"><span class="pp-avatar" style="--c:#b3273e">RC</span><span class="pp-avatar" style="--c:#e0a526">MS</span>…</div></div>
indicador css | Cartão de indicador. Um número grande com o contexto da mudança. | <div class="pp-indicador"><span>Pedidos na semana</span><strong>128</strong><small>16 a mais que na semana passada</small></div>
colunas css | Gráfico de colunas. Cada coluna recebe --pp-v de 0 a 1 e traz o valor escrito. | <ul class="pp-colunas" aria-label="Pedidos por dia"><li style="--pp-v:.5"><b>14</b><i></i><span>Seg</span></li><li style="--pp-v:.7143"><b>20</b><i></i><span>Ter</span></li>…</ul>
postit | Post-it. Arraste para descolar e colar em outro lugar, ou use as setas. Fora do mural, a nota fica fixa. | <div class="pp-mural" id="ex-mural"><div class="pp-nota" data-x=".04" data-y=".1">Testar no celular com o dedo<button class="pp-x" data-pp-remove aria-label="Descolar nota"></button></div><div class="pp-nota" data-x=".36" data-y=".55" style="--c:#f9b9c3;--r:1.4deg">Kraft só nas embalagens?<button class="pp-x" data-pp-remove aria-label="Descolar nota"></button></div>…</div><button class="pp-botao pp-pequeno" style="margin-top:16px" onclick="PaperUI.organizar(document.querySelector('#ex-mural'))">Organizar em grade</button>
canto | Canto dobrado. Clicar no canto dobra a folha e marca como salva. | <article class="pp-canto"><h3>Guia de tipos de papel</h3><p>Vergê tem linhas finas, linho lembra tecido e kraft mostra a fibra.</p><button class="pp-dobra" data-pp-alterna aria-pressed="false" aria-label="Salvar guia"></button></article>
carimbo | Carimbo. A marca cai, a folha afunda um pouco e a tinta assenta com falhas. | <div class="pp-cartao"><h3>Recibo 128</h3><p>Caderno de linho, R$ 48,00</p><span class="pp-carimbo" id="ex-carimbo">Pago</span></div><button class="pp-botao pp-pequeno" style="margin-top:16px" onclick="PaperUI.carimbar('#ex-carimbo')">Carimbar de novo</button>
bilhete | Bilhete destacável. O canhoto se solta pelo picote quando é usado. | <div class="pp-bilhete"><div><strong>Oficina de encadernação</strong><br>Sábado, 14h, sala 2</div><button class="pp-canhoto" data-pp-alterna aria-pressed="false">Usar</button></div>
foto css | Foto com fita. Uma foto colada com fita translúcida. Troque o bloco por uma imagem. | <figure class="pp-foto"><div style="background:linear-gradient(#a9c6f0 55%,#4c7443 55%)"></div><figcaption>Passeio no campo</figcaption><span class="pp-fita" style="--c:#e0a526"></span></figure>
envelope | Envelope que abre. O lacre some, a aba gira e a carta sobe. Guarde para momentos raros. | <button class="pp-envelope" aria-expanded="false" aria-label="Convite"><span class="pp-carta"><strong>Você foi convidado</strong><br>Abertura da oficina, sábado às 14h.</span><span class="pp-lacre"></span></button>

## Índice dos módulos (HTML em `contexto-ia/<módulo>.md`)

**acoes**: camadas (botão em camadas), lapis (contorno a lápis), marcador (botão marca-texto), prensado (botão com texto prensado), indisponivel (botão indisponível com motivo), curtir (curtir com contador), icone-muda (ícone que se transforma), copiar, transforma (botão que se transforma), aviao (enviar em aviãozinho), segurar (segurar para confirmar), deslizar (deslizar para confirmar), temporizador (botão com tempo), adicionar (adicionar que vira contador), gravar (gravar voz), estendido (botão flutuante estendido), leque (menu do botão flutuante), tinta (onda de tinta), ima (botão magnético), inclina (cartão inclinável), vivo (papel vivo), orelha (botão com canto dobrado), cera (lacre de cera), bate (botão carimbo), carta-botao (botão envelope), fita-botao (botão de fita adesiva), grupo (grupo de botões), alternancia (grupo de alternância), ferramentas (barra de ferramentas), contexto (menu de contexto), radial (menu radial), deslize (ações ao deslizar), massa (barra de seleção em massa), reacoes, contagem (selo de contagem), assistente (avançar em etapas), radio-mao (seleção rabiscada), gabarito (gabarito de prova), pino (pino que muda de furo), escolhas (cartões selecionáveis), chaves-papel (chaves elástica, rolante e basculante), ceu (claro e escuro), tres (chave de três posições), tampa (chave com proteção), gato (chave ilustrada), chave-espera (chave com carregamento), cordao (cordão de abajur), caixa-mao (caixa marcada à caneta), todos (selecionar todos), tarefas (lista de tarefas pautada), furo (cartela de furos), cola (marcar com adesivo), aceite (aceite de termos), palavras (segmentado marca-texto), preco (período com preço), sugestoes, nuvem (nuvem de interesses), isto (isto ou aquilo), paleta (leque de cores), tamanhos (seletor de tamanho), tramas (tramas de papel), perfis (escolha de avatar), roda (roda de valores), pauta (lista pautada de opções), transferencia (lista de transferência), arvore (árvore de pastas com seleção), estrelas (avaliação em estrelas), nps (nota de 0 a 10), likert (escala de concordância), humor (humor em rostos), horarios (horários disponíveis), assentos (mapa de assentos).

**entrada**: encaixes (slider com encaixes), slider-centro (slider a partir do centro), slider-balao (slider com balão), slider-campo (slider com campo), coluna-nivel (colunas de nível), slider-elastico, slider-zoom (slider com ajuste fino), slider-log (slider não linear), faixa (faixa com dois pinos), dial-posicoes (dial de posições), dial-centro (dial a partir do centro), giro (botão giratório sem fim), concentrico (dials concêntricos), termostato, arco (slider em arco), aro (faixa circular de horário), regua (régua que rola), rodinha (rodinha de ajuste), joystick (alavanca), xy (painel de dois eixos), curva (editor de curva), antes (antes e depois), flutua (campo com rótulo flutuante), linha (linha pautada), afixo (campo com partes fixas e máscara), no-lugar (edição no lugar), combo (lista com busca), multi (seleção múltipla), etiquetas (etiquetas livres), forca (força da senha), teclado (teclado de código), padrao (padrão de desbloqueio), pagamento (cartão de pagamento), sobra (contador de caracteres), mencoes, puxa (número arrastável), medida (medidas e duração), cascata (escolha em cascata), data-partes (data em partes), intervalo (intervalo de datas), relogio (relógio de ponteiro), cor-area (seletor de cor), matiz (roda de matiz), solte (soltar arquivos), retrato (foto de perfil), captura (captura de documento), assina (assinatura desenhada), assina-opcoes (assinatura digitada), emocoes (roda de emoções).

**estrutura**: topo-app (barra superior que encolhe), trilho (trilho de navegação), doca, menubar (barra de menus com submenu), mega (megamenu), vistas (alternador de vista), niveis (navegação em níveis), paginas (paginação), carrega (carregar mais), indice (índice que acompanha), pular (pular para o conteúdo), rodape, comandos (paleta de comandos), verso (cartão que vira), baralho (pilha de cartões), midia (cartão com imagem), ler-mais, alerta-janela (diálogo de alerta), aba-lado (gaveta lateral), balao (balão de conteúdo), cartao-passar (prévia ao passar), guia (guia de primeiros passos), galeria (galeria com ampliação), painel (painel com cabeçalho), abertura (abertura de página), citacao, ordena (lista reordenável), quadro (quadro de colunas), feed (fluxo de publicações), organograma, tabela-abre (tabela com linha que abre), carrossel, cenas (cenas em tela cheia), mosaico, tijolos (mural em colunas), divide (divisor de painéis), secoes (lista com títulos presos), janelas (janelas soltas), tela (tela sem fim).

**dados**: sem-fim (barra sem fim), partes (progresso em partes), resma (pilha de folhas), girando (esperas curtas), revela (imagem que se revela), puxa-atualiza (puxar para atualizar), espera (espera longa), lido (progresso de leitura), tarja (faixa de sistema), destaque (nota destacada), central (central de notificações), vazio (estado vazio), perdida (página não encontrada), sucesso (sucesso com papel picado), falha (falha com recuperação), estado (ponto de estado), faixa-canto (fita de canto), avatares (avatar com anel e formas), digitando, salvo (indicador de salvamento), conexao (estado da conexão), medidor (medidor com marca), velocimetro (medidor de ponteiro), recipiente (nível em recipiente), nota-exibida (avaliação exibida), contador (número que rola), regressiva (contagem regressiva), tendencia, g-linha (gráfico de linhas), g-area (gráfico de área), g-barras (barras horizontais), g-rosca (rosca), g-faisca (minigráfico), g-dispersao (dispersão e bolhas), g-calor (mapa de calor), g-arvore (árvore de áreas), g-fluxo (fluxo), g-funil (funil), g-radar (radar), g-alvo (valor e meta), g-quadrados (quadriculado de cem), g-caixas (distribuição), g-mapa (mapa do Brasil em blocos), g-cascata (cascata), g-velas (velas), g-rede (rede de ligações), g-estados (gráfico sem dados ou carregando), tempo (linha do tempo), registro (registro de atividades), rastreio (rastreamento), mes (calendário com eventos), semana (semana por horário), agenda, folhinha (folhinha do dia), ano (atividade no ano), gantt (cronograma), detalhes (lista de detalhes), compara (comparação de planos).

**papel**: bifolha (cartão de uma dobra), carta-tres (carta em três partes), leporelo (sanfona), porta-dupla, mapa-dobra (mapa desdobrável), dobra-dentro (imagem que muda na dobra), texto-dobra (texto que se levanta), persiana (persiana plissada), dobradura (dobradura que vira ícone), queres (quantos-queres), livro, livro-rigido (livro de cartão), espia (canto que convida), bloco-notas (bloco destacável), espiral (caderno espiral), meia-volta (ficha que vira ao meio), rolo (rolo e pergaminho), popup (cartão pop-up), blocos (caixas que se erguem), andares (plataforma flutuante), tunel (livro-túnel), portinha (aba de levantar), puxador (lingueta de puxar), volvelle (disco com janela), tiras (imagem em tiras), cascata-a (cascata de abas), carrossel-livro (livro carrossel), washi (fita washi), figurinha (cartela de figurinhas), pendente (etiqueta com barbante), alfinete (alfinete de mural), clipe-m (clipe e prendedor), grampeado (folhas grampeadas), marcadora (fita marcadora), bandeiras (bandeirinhas de página), rasgada (borda rasgada), rasgue (rasgar para confirmar), recibo (recibo impresso), selo-postal, recortes (recorte em camadas), janela-corte (janela recortada), tirinhas (tirinhas de contato), amassavel (papel amassado), argolas (folha no fichário), fidelidade (cartão perfurado), raspadinha, postal (cartão-postal), embrulho, pasta (pasta com folhas), vegetal (papel vegetal), letra (texto em relevo), marcado (marca-texto), traco (traço à mão), marca-agua (marca d'água).

**pecas**: datador (carimbo datador), cesto (cesto de papel), rotativo (fichário rotativo), senha-fila (senha de atendimento), urna (urna de votação), balanca (balança de decisão), lente (lente que revela), musica (caixinha de música), letreiro (letreiro de palhetas), comanda (varal de comandas), barbante (barbante que liga).

**animacoes**: troca-folha (troca com folha deslizante), troca-virar (troca com página virada), troca-meio (troca com dobra ao meio), troca-sanfona (troca em sanfona), troca-porta (troca com porta dupla), troca-baralho (troca de baralho), troca-enrolar (troca com rolo), troca-bolso (troca com bolso), troca-tiras (troca em tiras), troca-recorte (troca com recorte), troca-rasgar (troca com rasgo), troca-amassar (troca com papel amassado), troca-soltar (troca com alfinete), entrada-pousar (pousar), entrada-desdobrar (desdobrar), entrada-desenrolar (desenrolar), entrada-erguer (erguer), entrada-fenda (sair da fenda), entrada-carimbar (carimbar), entrada-colar (colar com fita), entrada-soprar (soprar), entrada-montar (montar em partes), entrada-rasgo (revelar com rasgo), acomodar (lista que se acomoda), crescer (cartão que vira janela), rotulo-vira (rótulo que vira), altura-suave (folha que cresce com o texto), voar (folha que voa até o destino), gestos (gestos de aviso), tinta-toque (tinta no toque), inclina-ponteiro (folha que cede ao ponteiro), risco-link (link riscado à caneta), macinho (maço que se abre), quadros (quadro a quadro), rola-pilha (folhas que se empilham), rola-abre (desdobrar ao rolar), rola-entra (entrar ao rolar), rola-camadas (camadas de recorte), rola-linha (linha que costura a página), rola-leitura (fita de leitura), rola-topo (cabeçalho que encolhe), passagem (passagem entre páginas).

## Variações (`paper-ui-variacoes.css` e `paper-ui-variacoes-acoes.css`)

Uma variação é uma classe `pp-v-*` a mais no elemento, e algumas pedem um pedaço de HTML próprio. Ache a linha com `grep '^botao' contexto-ia/variacoes.md` e copie o modelo. Só use `pp-v-*` que esteja lá. Carregue o CSS depois dos módulos.

- botao: travesseiro; papelão grosso; costurado; fofo, afunda onde você toca; kraft; reciclado; tinta aguada; perigo leve; papel vegetal; pastel; tom sobre tom; com faixa de cor
- botao-icone: quadrado macio; sem fundo até passar o ponteiro; carimbo; fixar com alfinete; silenciar com risco; salvar com fita; seguir com sino; ícone vazado na folha
- botao-carregando: a tinta sobe com o progresso; três furos; quadradinho que dobra; progresso no contorno; círculo a lápis
- botao-flutuante: flor de papel; nota adesiva
- botao-dividido: aba rasgada; lembra a última opção
- radio: bolinha de papel; gota de tinta; furo; alfinete; botão de costura
- chave: trilho fino e pino grande; quadrada; ícone no pino; texto no trilho; luz do lado de fora
- caixa: redonda; fundo colorido; visto em relevo alto
- segmentado: larguras iguais; só ícones; vertical; arrastável
- chips: com ícone; com contagem; elevado; etiqueta com barbante; horários
- cores: pingos de aquarela; lápis de cor que sobe; recortes de papel; pincelada; cor dupla; quadrados; texturas
- campo: raso; fundo; pílula; canto dobrado; borda rasgada; tinta que corre do clique; resposta certa e erro preso
- area: pautada; quadriculada; bloco com espiral; post-it; rolo de papel
- busca-campo: expansível; com escopo; com atalho de teclado; buscas recentes
- senha: olho com risco; tampa de papel; mostra só enquanto aperta; aviso de caps lock
- codigo: trilho único; grupos de três; fichas que caem; mascarado
- numero: vertical; calendário de folhas; compacto, abre ao adicionar; no limite
- selecao: folha dobrada; gaveta; com descrição
- slider: fino; grosso, com o pino dentro; sem pino; pino em barra; botão costurado; lápis de cor; vertical
- dial: marca em ponto; ponteiro; borda de papelão ondulado; mini
- barra: cápsula deslizante; recorte no centro; itens deitados; só o ativo com rótulo; recolhe ao rolar; etiqueta presa
- lateral: orelhas de fichário; grupos dobráveis; lombada costurada
- abas: linha de tinta; verticais; pasta suspensa; divisórias coloridas; que se fecham; com contador; marcadores na lateral
- migalhas: truncada; fitas em seta; caminho de mapa
- etapas: vertical; compacta; com erro; carimbo; cartela perfurada
- menu: ícones e atalhos; grupos; dobra em partes; com escolha; com busca; abre para cima; bilhete colado
- cartao: nivelado; afundado; com fita adesiva; borda rasgada; cortado à tesoura; costurado; levemente torto; papelão; prancheta; pautado; quadriculado; pontilhado
- sanfona: um por vez; horizontal, como livros; desdobra em tiras; espia o começo; numerada; gavetas de arquivo
- modal: bilhete com alfinete; carta que sai do envelope; tela cheia no celular
- gaveta: cartão flutuante; bloco serrilhado; expansível, arraste a alça
- lista-itens: papel pautado; tiras separadas; numerada com carimbo; termo e descrição
- divisor: com rótulo; recuado; costura; ondulado; zigue-zague de tesoura; fita decorada; traço de lápis; barbante; rasgo entre duas cores
- tabela: zebrada; quadriculada; compacta; folgada; título fixo ao rolar; primeira coluna fixa; edita na própria célula; livro-caixa
- progresso: tira colada; fita washi; lápis de cor; com bandeirinha; com reserva; linha fina de topo
- anel: fino; grosso, de cartolina; meia-lua; costurado; mini; várias metas
- alerta: alto contraste; com lista de problemas; com ação; com detalhes; uma linha; colado com fita
- esqueleto: luz varrendo; parado; linhas de caderno; cantoneiras de álbum
- aviso: bilhete adesivo; tíquete com ação; etiqueta com cordão; tira de recibo; fio de tempo
- dica: kraft; papel vegetal; com atalho; definição de termo; abaixo do botão
- selo: só texto; com ícone; carimbo; etiqueta com furo; fita washi; contorno riscado
- avatar: iniciais em relevo; silhueta recortada; quadrado, para equipes; selo postal; polaroid; lado a lado; pilha vertical; leque de cartas
- indicador: ficha com aba; com ícone; com meta e anel; com comparação; com minigráfico
- colunas: agrupadas; empilhadas; empilhadas em 100%; positivo e negativo; sanfona; hachura a lápis
- postit: mini marcador; bloco, puxe a de cima; desgastado; cores por tipo
- canto: espiada; verso colorido; canto de baixo
- carimbo: redondo; com data; tinta fraca; numerador
- bilhete: cupom de desconto; cartão de embarque; rifa; já usado; em pé
- foto: cantoneiras de álbum; varal com pregadores; fita nas duas pontas; fita estampada; fita transparente; borda frisada
- envelope: aéreo; com janela; espia ao passar o ponteiro; já lido
- camadas: bloco de folhas; tecla de máquina de escrever; dois andares; fica abaixado enquanto está ativo
- lapis: nanquim; traço duplo; traço que treme
- marcador: sublinhado à mão; sublinhado ondulado; círculo a lápis; seta que avança
- prensado: com tinta; relevo alto; folha dourada
- indisponivel: desbotado; sob papel vegetal; hachurado; com bilhete preso
- curtir: coração de origami; estrela; joinha; palmas que somam; selo postal
- icone-muda: seta que se inverte; lupa que vira x; cadeado
- copiar: só o ícone; etiqueta que vira; cópia em carbono; no canto do código
- transforma: vira barra de progresso; texto em etapas; vira um formulário
- aviao: carta no envelope; carimbo de enviado; só o ícone
- segurar: rasgo que avança; anel em volta do ícone; lacre que amolece; curto, para ações leves
- deslizar: zíper; lingueta de envelope; tíquete destacável; dois destinos
- temporizador: reenviar código; próximo capítulo
- adicionar: desdobra para o lado; abre para cima; lixeira quando resta um
- gravar: segure para falar; onda a lápis; anel que pulsa
- estendido: sanfonado; abre só ao passar o ponteiro; com contador
- leque: quarto de círculo; cartas na mão
- tinta: aquarela; gota que cai; vaza para fora; vinco, sem cor
- ima: forte; só a sombra se move; texto se move mais
- inclina: diorama; vira de costas no clique; luz que segue o ponteiro
- vivo: brisa; amassado que se alisa; um tremor só
- orelha: verso com ícone; dobra dos dois lados; vira a página
- cera: com fita por baixo; cor por tipo de ato
- bate: recebido com data; rejeitado; redondo; tinta que acaba
- carta-botao: com contador; baixar anexo; com lacre
- fita-botao: lisa; xadrez; crepe escrita à mão; prendendo um cartão
- grupo: com picote; largura total; com rolagem; presos pelo mesmo clipe
- alternancia: lista ou grade; aceita nenhum; dias da semana; conta os ativos
- contexto: com prévia do item; barra só de ícones; bilhete com alfinete
- radial: meio círculo na borda; quatro direções; fatias coloridas
- deslize: ações dos dois lados; age ao passar da metade
- ferramentas: vertical; compacta; estojo de lápis
- massa: presa por clipe
- reacoes: contadores agrupados; carimbos
- contagem: limite em 9+; etiqueta novo; bandeirinha
- assistente: fichas com marcador da etapa
- escolhas: lista densa; com selo recomendado; abre o conteúdo embaixo; forma de pagamento; ficha pautada; polaroides; endereço em cartão-postal; presos com fita; carimbados; canto dobrado com visto; fotos na ordem da escolha

## Layouts (`paper-ui-layouts.*`, HTML em `contexto-ia/layouts.md`)

Todo layout fica em `<div class="pp-l">`, que mede o próprio espaço: estreito até 640 px, médio até 1023, largo a partir de 1024. Peças de arranjo: `pp-l-folga` margem e largura máxima, `pp-l-pilha` coluna, `pp-l-linha` título e ações lado a lado, `pp-l-numeros` indicadores, `pp-l-cartoes` grade (`--pp-l-min`), `pp-l-dois` principal e apoio (`--pp-l-lado`, ou `pp-igual`), `pp-l-tres`, `pp-l-folha` folha de texto, `pp-l-texto` coluna de leitura, `pp-l-app` menu lateral que vira barra, `pp-l-par` lista e detalhe. Tom institucional: `<div class="pp-l pp-l-sobrio">` troca os títulos para serifa (Source Serif 4, ou Georgia sem ela), a cor para azul-tinta e os cantos para retos.

Peças com comportamento: `pp-l-recolhe` em `.pp-ficha` recolhe só na tela estreita. `data-pp-l-filtra="#alvo"` em um bloco de campos mostra só os `[data-pp-l-item]` que combinam: a busca olha o texto, e campo com `name="x"` compara com `data-x`. `data-pp-l-dias="#lista"` em `.pp-calendario` marca os dias que têm item com `data-dia`; com `name="dia"`, o calendário também filtra. `data-pp-l-abre="#painel"` e `data-pp-l-volta` trocam o detalhe em `pp-l-par`. `pp-l-fixa` prende a barra de ferramentas no alto. `pp-l-versoes` compara textos: `li` com dois `div` de `data-rotulo`, `data-mudou` no `li`, `data-ver="duas|antes|depois"` e `data-so` na lista. `pp-l-artigo` é artigo de lei com botão de copiar, e `pp-l-antiga` é a redação antiga, visível com `data-antigas` na raiz. `pp-l-caixa` (valores à direita e total) e `pp-l-arquivos` (ação na ponta) acompanham `.pp-tabela.pp-l-fichas`.

- l-app: Barra lateral e corpo. Moldura de sistema. A lateral vira trilho de ícones na largura média e barra inferior no celular. (estrutura)
- l-apoio: Painel de apoio. Documento no centro e comentários ao lado. Em telas menores, o apoio desce. (acoes, estrutura, dados, papel)
- l-camadas: Em camadas de importância. Números no topo, explicação no meio e detalhe embaixo. (dados)
- l-analitico: Analítico com filtros. Os filtros mudam os números e os gráficos sem mover as folhas. (dados)
- l-dia: Meu dia. Mesa de trabalho: pendências, compromissos, avisos e atalhos. (acoes, dados)
- l-relatorio: Filtros e tabela. Procurar, filtrar e abrir. No celular, cada linha vira uma ficha. (dados, estrutura)
- l-lista-detalhe: Lista e detalhe. A lista continua à vista. No celular, aparece uma folha por vez, com botão de voltar. (dados)
- l-processo: Processo com andamento. O texto, os dados e o caminho percorrido, com a etapa atual em destaque. (dados, estrutura)
- l-assistente: Assistente em etapas. Uma etapa por folha, com revisão antes de enviar. (acoes, dados)
- l-versoes: Comparação de versões. Duas folhas com os artigos alinhados. O que entrou vem marcado, e o que saiu vem riscado. (acoes, estrutura, papel)
- l-heroi: Abertura com destaque. Diz o que é e o que fazer, e mostra que há mais abaixo. (estrutura)
- l-portal: Portal institucional. Serviços antes das notícias, com agenda e acesso à informação ao lado. (estrutura, dados)
- l-artigo: Artigo. Coluna de leitura com índice que acompanha e notas na margem. (estrutura, dados, papel)
- l-lei: Texto legal. Lei com índice, cópia de cada artigo e redação original para conferir. (acoes, estrutura, dados, papel)
- l-transparencia: Transparência. Resumo em linguagem simples, contas por área e arquivos para baixar. (dados)
- l-agenda: Agenda e eventos. O calendário marca os dias com evento e filtra a lista ao lado. (dados)
- l-servico: Página de serviço. Explica o pedido, mostra prazo e documentos e deixa começar logo no alto. (estrutura, dados)
- l-pessoas: Vereadores e equipe. Pessoas por comissão, com busca e contato que abre no próprio cartão.
- l-contato: Contato e localização. Canais no alto, formulário com protocolo e mapa com o caminho. (acoes, entrada, dados)
- l-fila: Fila de trabalho. Um documento por vez. Ao assinar, ele leva o carimbo e sai, e o próximo sobe. (dados)
- l-quadro: Quadro por etapas. Projetos por fase. No celular aparece uma coluna por vez, com botões para mover. (estrutura)
- l-abas: Registro com abas. O resumo fica à vista, e cada aba guarda uma parte do registro. (dados)
- l-config: Configurações com lateral. Grupos à esquerda com o valor atual. O que muda é salvo sozinho. (dados)
- l-entrada: Caixa de entrada. Mensagens por tempo de espera, conversa no centro e dados de quem escreveu. (acoes, dados)
- l-acesso: Entrada no sistema. Cartão no centro, com erro calmo e entrada por código quando a senha falha. (dados)
- l-erro: Erro e manutenção. Diz o que houve e oferece uma saída. Três casos na mesma moldura. (estrutura, dados)
- l-tarefas: Lista de tarefas. Processo longo, feito em várias visitas. O envio só abre quando tudo está pronto. (dados)
- l-cadastro: Formulário em uma coluna. Uma pergunta embaixo da outra, com erro ao lado do campo e anexo no fim. (acoes, entrada, dados)
- l-fichas: Cartões de registro. Poucos registros em fichas, com a opção de ver os mesmos dados em tabela. (estrutura, dados)
- l-dividida: Tabela com painel. Marque até três linhas e compare embaixo, sem sair da tabela. (dados)
- l-busca: Busca primeiro. Um campo no centro para quem já sabe o que procura. Embaixo, os recentes. (acoes, dados)
- l-registro: Página do registro. Um registro inteiro numa folha: resumo, dados, pagamentos e a ação principal. (acoes, dados, papel)
- l-central: Registro como central. Uma pessoa e tudo o que se liga a ela, com o começo de cada lista. (dados)
- l-edicao: Edição em duas colunas. O conteúdo na folha grande. Situação, data e categoria ficam ao lado. (acoes, dados)
- l-longo: Formulário longo com índice. Preencha fora de ordem. O índice marca as seções que já estão completas. (estrutura, dados)
- l-pergunta: Uma pergunta por página. Uma decisão de cada vez, e as respostas para revisar no fim. (dados)
- l-preferencias: Configurações em uma página. A explicação fica ao lado das opções. A barra de salvar só aparece quando algo muda. (dados)
- l-primeiro: Primeiro uso. Sistema novo: explica o que vai aparecer ali e leva ao primeiro item. (dados)
- l-calendario: Calendário de trabalho. O mês inteiro com filtro por tipo. No celular os compromissos viram uma lista. (acoes, dados)
- l-cronograma: Cronograma. Etapas em tiras sobre as semanas, com a linha de hoje e as datas logo abaixo. (dados)
- l-mapa: Lista e mapa. Escolher na lista ergue o alfinete no mapa, e o contrário também. (acoes, dados)
- l-vistas: Trocar de vista. As mesmas tarefas em lista, quadro ou agenda. O filtro continua valendo na troca. (acoes, estrutura, dados)
- l-editor: Editor de documento. A folha no centro, as ferramentas em cima e os comentários na margem. (acoes, dados)
- l-conversa: Conversa central. Conversas anteriores de um lado, a atual no centro e o campo sempre à mão. (acoes, dados)
- l-grupos: Painel por assunto. Cada assunto em uma folha maior, com os seus números e um gráfico. (dados)
- l-multiplos: Tabela com minigráficos. O mesmo dado repetido por setor, com número e tendência em cada célula. (dados)
- l-plenario: Planta do plenário. A presença no lugar de cada um. Tocar na cadeira mostra a pessoa e muda a situação. (dados)
- l-niveis: Do geral ao detalhe. Cada linha abre o nível de baixo, e a trilha mostra o caminho de volta. (dados)
- l-unidades: Mesmo painel por comissão. A mesma folha para cada unidade. Troque pela lista ou pelas setas. (dados)
- l-embutido: Painel dentro da página. Um número com tendência preso à página, com o caminho para o painel completo. (dados, papel)
- l-telao: Telão. Para ler de longe: a senha chamada ocupa quase tudo, e só o que muda se move. (dados)
- l-meta: Um número em destaque. Uma meta que todos acompanham, com a série embaixo e o que falta. (dados)
- l-antes: Antes e depois. Um ano em cada página do caderno, com a mesma escala e a diferença no alto. (dados)
- l-mosaico: Mosaico. Blocos de tamanhos diferentes numa grade só, com um deles dominante. (estrutura, dados)
- l-tela: Tela única. Tudo em uma folha com divisões impressas, sem rolar no computador. (dados)
- l-revista: Revista de dados. Texto e gráfico se alternam, e cada gráfico fica junto da frase que explica. (dados)
- l-infografico: Infográfico. Um cartaz de papel recortado para contar um período já fechado. (dados)
- l-acervo: Acervo de gráficos. Fichas com gráfico, fonte e dados para copiar, por tema ou pela busca. (acoes, dados)
- l-montavel: Painel montado pela pessoa. No modo de edição, os blocos mudam de lugar, saem e voltam. (dados)
- l-criacao: Editor com paletas. O cartaz no centro e as paletas ao lado: texto, cor, tamanho e camadas. (acoes, dados)
- l-mesa: Mesa livre. Notas soltas na mesa, com botão para criar, organizar e ver tudo em lista. (dados)
- l-resultado: Conversa e resultado. A conversa de um lado e o documento do outro, com as versões guardadas. (acoes, dados)
- l-ajuda: Assistente ao lado. O trabalho continua no centro. O assistente abre ao lado e age sobre o texto. (acoes, dados)
- l-varal: Varal de comandas. Pedidos pendurados na ordem de chegada. O papel muda de cor com a espera, e o total por item fica ao lado. (dados, pecas)
- l-saidas: Letreiro de saídas. Quadro de palhetas em tela cheia, para ler de longe. Só a letra que muda se move. (pecas)
- l-predio: Corte do prédio. O prédio desenhado em corte, com cada sala no seu lugar. Troque a camada e toque em uma sala. (dados)
- l-relogio: Relógio do dia. O dia inteiro em um disco. Arraste o ponteiro e o centro mostra aquela hora. (dados)
- l-causas: Árvore de resultado. O resultado de um lado e o que o causa do outro, ligados por barbante. Mude uma causa e veja o efeito chegar. (pecas)
- l-verba: Mesa de controles. Uma verba fixa repartida em colunas. Subir uma desce as outras, e o visor mostra o resultado. (entrada)
- l-automacao: Bancada de automação. Passos ligados por barbante sobre papel quadriculado. Teste um pedido e veja por onde ele passa. (dados, pecas)
- l-conferencia: Conferência de contas. Dois livros abertos frente a frente. Escolha dos dois lados, e o que fecha é preso com clipe. (dados)
- l-permissoes: Papéis e permissões. Cargos em colunas, ações em linhas e três estados em cada furo. Ao lado, o que aquele cargo enxerga.
- l-cascata: Colunas em cascata. Cada escolha abre a folha seguinte, e o caminho inteiro continua à vista. Setas do teclado também andam. (dados)
- l-gaveta: Gaveta de fichas. Um registro por ficha, em uma gaveta de arquivo. Folheie, busque pelo nome ou puxe pela orelha.
- l-auditoria: Fita de auditoria. Tudo o que mudou, em uma fita contínua. Abra uma linha para ver o antes e o depois, ou desfazer.
- l-boletim: Boletim da direção. A semana em uma página de jornal: a notícia, os números, o que foi decidido e o que falta decidir.
- l-metas: Plano e metas. O plano do ano em uma folha pautada. O traço mostra onde a meta deveria estar em cada trimestre.
- l-prazos: Régua de prazos. Cada caso pendurado no dia em que está. Quem passa da linha venceu; dá para responder ou prorrogar uma vez. (dados)
- l-pilhas: Onde está parado. Uma pilha de papel por setor. A mais alta é o gargalo, e a folha encaminhada muda de pilha.
- l-protocolo: Livro de protocolo. O que chega ganha número, data e carimbo, e entra na primeira linha do livro.
- l-reuniao: Condução de reunião. A pauta de um lado, o item em votação no centro e a ata que se escreve conforme a reunião anda.
- l-riscos: Matriz de riscos. Riscos sobre um quadro de cinco por cinco. Compare hoje com o que sobra depois das medidas. (dados)
- l-emissao: Emissão de documentos. O documento no centro, com moldura e selo. Preencha ao lado, assine e ele ganha número e código.
