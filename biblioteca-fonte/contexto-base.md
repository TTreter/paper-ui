# Paper UI {{versao}}: contexto para IA

Tema de interface com textura de papel, em CSS e JavaScript puros. Use este arquivo no lugar de ler `paper-ui*.css`, `paper-ui*.js`, `elementos*.js` ou `catalogo.*`, que são grandes. Ele tem as regras, o HTML dos {{nucleo}} elementos do núcleo e o índice dos outros {{outros}}.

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

{{NUCLEO}}

## Índice dos módulos (HTML em `contexto-ia/<módulo>.md`)

{{INDICE}}

## Variações (`paper-ui-variacoes.css` e `paper-ui-variacoes-acoes.css`)

Uma variação é uma classe `pp-v-*` a mais no elemento, e algumas pedem um pedaço de HTML próprio. Ache a linha com `grep '^botao' contexto-ia/variacoes.md` e copie o modelo. Só use `pp-v-*` que esteja lá. Carregue o CSS depois dos módulos.

{{VARIACOES}}

## Layouts (`paper-ui-layouts.*`, HTML em `contexto-ia/layouts.md`)

Todo layout fica em `<div class="pp-l">`, que mede o próprio espaço: estreito até 640 px, médio até 1023, largo a partir de 1024. Peças de arranjo: `pp-l-folga` margem e largura máxima, `pp-l-pilha` coluna, `pp-l-linha` título e ações lado a lado, `pp-l-numeros` indicadores, `pp-l-cartoes` grade (`--pp-l-min`), `pp-l-dois` principal e apoio (`--pp-l-lado`, ou `pp-igual`), `pp-l-tres`, `pp-l-folha` folha de texto, `pp-l-texto` coluna de leitura, `pp-l-app` menu lateral que vira barra, `pp-l-par` lista e detalhe. Tom institucional: `<div class="pp-l pp-l-sobrio">` troca os títulos para serifa (Source Serif 4, ou Georgia sem ela), a cor para azul-tinta e os cantos para retos.

Peças com comportamento: `pp-l-recolhe` em `.pp-ficha` recolhe só na tela estreita. `data-pp-l-filtra="#alvo"` em um bloco de campos mostra só os `[data-pp-l-item]` que combinam: a busca olha o texto, e campo com `name="x"` compara com `data-x`. `data-pp-l-dias="#lista"` em `.pp-calendario` marca os dias que têm item com `data-dia`; com `name="dia"`, o calendário também filtra. `data-pp-l-abre="#painel"` e `data-pp-l-volta` trocam o detalhe em `pp-l-par`. `pp-l-fixa` prende a barra de ferramentas no alto. `pp-l-versoes` compara textos: `li` com dois `div` de `data-rotulo`, `data-mudou` no `li`, `data-ver="duas|antes|depois"` e `data-so` na lista. `pp-l-artigo` é artigo de lei com botão de copiar, e `pp-l-antiga` é a redação antiga, visível com `data-antigas` na raiz. `pp-l-caixa` (valores à direita e total) e `pp-l-arquivos` (ação na ponta) acompanham `.pp-tabela.pp-l-fichas`.

{{LAYOUTS}}
