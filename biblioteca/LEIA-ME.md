# Paper UI 0.2.0

Tema de interface com textura de papel. São 376 elementos e animações em CSS e JavaScript puros, sem dependências nem etapa de build. Destes, 323 cobrem os 403 itens da pesquisa; o destino de cada um está em `COBERTURA.md`.

| Arquivo | Para que serve |
|---|---|
| `paper-ui.css` | O tema e os 51 elementos mais comuns. **Obrigatório** |
| `paper-ui.js` | Menus, abas, arraste, avisos e calendário. Necessário só para os elementos sem o selo "Só CSS" |
| `paper-ui-acoes.css`, `.js` | Mais 72: botões especiais, reações, chaves, caixas, seletores, notas |
| `paper-ui-entrada.css`, `.js` | Mais 49: sliders, dials, campos com máscara, datas, cores, arquivos, assinatura |
| `paper-ui-estrutura.css`, `.js` | Mais 39: navegação, menus, painéis, quadros, janelas, paleta de comandos |
| `paper-ui-dados.css`, `.js` | Mais 58: gráficos, medidores, carregamento, avisos, calendários |
| `paper-ui-papel.css`, `.js` | Mais 54: dobras, livros, pop-ups, fitas, rasgos, marcas |
| `paper-ui-pecas.css`, `.js` | Mais 11, fora da pesquisa: carimbo datador, cesto, fichário rotativo, senha, urna, balança, lente, caixinha de música, letreiro de partidas, varal de comandas e barbante que liga elementos |
| `paper-ui-animacoes.css`, `.js` | 42 transições e animações: trocas de tela, entradas, saídas, listas, rolagem, gestos |
| `paper-ui-paginas.css`, `.js` | Passagem animada entre páginas do mesmo site; exemplo em `passagem-a.html` |
| `paper-ui-variacoes.css`, `.js` e `paper-ui-variacoes-acoes.css`, `.js` | Variações dos elementos do núcleo e do módulo de ações, em classes `pp-v-*`. Carregue depois dos módulos. O `.js` só é preciso nas que o "Ver código" indicar |
| `paper-ui-layouts.css`, `.js` | 83 layouts para dashboards, painéis, sistemas e sites. Para o tom sóbrio, some `pp-l-sobrio` ao `pp-l`. Carregue por último, com os módulos que cada um usa |
| `layouts.html` | Ver os layouts em celular, tablet e computador e copiar o código |
| `index.html` | A biblioteca: ver, testar, buscar, filtrar e copiar o código |
| `CONTEXTO-IA.md`, `contexto-ia/` | Para dar a uma IA: regras, HTML do núcleo e índice. Os modelos de cada módulo ficam na pasta |
| `exemplo.html` | Uma página pronta feita com o tema |
| `elementos*.js`, `variacoes*.js`, `catalogo.js`, `catalogo.css`, `miniaturas/` | Só da página da biblioteca. Não copie para o seu projeto |

## Instalar

```html
<link rel="stylesheet" href="paper-ui.css">
<script src="paper-ui.js" defer></script>
<body class="pp-pagina">
```

`pp-pagina` pinta o fundo e define a fonte. Sem ela, os elementos funcionam dentro de uma página que já existe. As fontes Atkinson Hyperlegible, Gabarito e Kalam são opcionais e vêm do Google Fonts (veja o `<link>` no `exemplo.html`).

Com Vite, Webpack e similares: `import './paper-ui.css'` e `import './paper-ui.js'`. O script cria `window.PaperUI`.

Uma variação é uma classe a mais no elemento, como `<button class="pp-botao pp-v-costura">`.

Os sete módulos são opcionais e independentes entre si. Carregue cada um depois do `paper-ui`, na mesma ordem para CSS e JS. No "Ver código" de cada elemento aparece o nome dos arquivos que ele usa.

```html
<link rel="stylesheet" href="paper-ui-dados.css">
<script src="paper-ui-dados.js" defer></script>
```

## Ajustar o tema

```html
<html data-pp-papel="algodao">  <!-- algodao (padrão), azul, kraft, noite, auto -->
```

O atributo também funciona em um trecho da página. `auto` segue o modo claro ou escuro do sistema.

| Variável | Padrão | O que muda |
|---|---|---|
| `--pp-cor`, `--pp-sobre` | azul carbono, branco | Destaque e o texto sobre ele |
| `--pp-cama`, `--pp-cama2`, `--pp-peca` | tons do papel | Fundo, fundo alternativo e peças |
| `--pp-tinta`, `--pp-tinta2`, `--pp-borda` | grafite | Texto, texto secundário e contornos |
| `--pp-ok`, `--pp-atencao`, `--pp-erro` | verde, âmbar, carmim | Estados |
| `--pp-ritmo` | `1` | Multiplica todas as durações (1.4 é calmo, 0.7 é ágil) |
| `--pp-raio` | `14px` | Arredondamento base |
| `--pp-fonte`, `--pp-fonte-titulo`, `--pp-fonte-mao` | | Fontes |

Declare em `:root`, depois do `paper-ui.css`. Ao trocar as cores, mantenha contraste de 4,5:1 para texto e 3:1 para bordas.

## Funções

| Função | O que faz |
|---|---|
| `PaperUI.tema({ papel, ritmo, grao, calmo })` | Muda o tema. `grao` vai de 0 a 100; `calmo: null` segue o sistema |
| `PaperUI.aviso(texto, { tipo, acao, aoAgir, tempo })` | Aviso temporário. `tempo: 0` deixa fixo |
| `PaperUI.abrir('#id')`, `PaperUI.fechar('#id')` | Janela modal ou folha inferior |
| `PaperUI.progresso(alvo, 0 a 100, ativo)` | Barra ou anel de progresso |
| `PaperUI.carimbar(alvo)` | Repete a batida do carimbo |
| `PaperUI.organizar(mural)` | Organiza os post-its em grade |
| `PaperUI.remover(elemento)` | Remove com animação |
| `PaperUI.atualizar(elemento)` | Redesenha depois de mudar um valor por código |
| `PaperUI.confete(elemento)` | Papel picado que sai do elemento |
| `PaperUI.registrar('.seletor', fn)` | Roda `fn` uma vez em cada elemento, inclusive nos inseridos depois. Serve para criar os seus |

Funções dos módulos:

| Módulo | Funções |
|---|---|
| entrada | `envio` |
| estrutura | `comandos`, `guia` |
| dados | `grafico(alvo, dados)`, `partes`, `resma`, `sucesso`, `salvo`, `contar` |
| papel | `virar`, `ficha`, `dobradura`, `rasga`, `amassar`, `desamassar`, `traco`, `levantar`, `imprimir`, `vegetal` |

## Gráficos

`<figure class="pp-grafico" data-tipo="linha" data-titulo="Vendas" data-dados='{"rotulos":["Jan","Fev"],"series":[{"nome":"Cadernos","valores":[42,48]}]}'></figure>`

Tipos: `barras`, `linha`, `area`, `rosca`, `pizza`, `faisca`, `dispersao`, `calor`, `arvore`, `fluxo`, `funil`, `radar`, `alvo`, `quadrados`, `caixas`, `mapa`, `cascata`, `velas` e `rede`. O formato dos dados de cada um está no "Ver código". Todos têm dica ao passar o ponteiro e, menos o minigráfico, uma tabela com os valores. As cores das séries são `--pp-g1` a `--pp-g5`.

## Atributos

`data-pp-abre="#id"`, `data-pp-fecha`, `data-pp-alterna`, `data-pp-remove`, `data-pp-passo="1"`, `data-pp-mostrar`, `data-pp-limpa` e `data-pp-recolhe` ligam as ações sem escrever JavaScript. `data-pp-manual` desliga os cliques automáticos dentro de um elemento, para quando o React ou o Vue controlam o estado por `aria-expanded`, `aria-pressed` e afins.

## Eventos

Campos usam `input` e `change` nativos, inclusive slider, dial e calendário. Além deles:

| Evento | Quando | `event.detail` |
|---|---|---|
| `pp-alterna` | Botão, aba ou cartão mudou de estado | `{ ativo }` |
| `pp-move` | Post-it foi solto | `{ x, y }`, de 0 a 1 |
| `pp-completo` | Código de verificação preenchido | `{ codigo }` |
| `pp-remove` | Antes de remover. `preventDefault()` cancela | |

## Conforto e acesso

O movimento reduzido do sistema é respeitado. Para forçar, use `data-pp-calmo="sim"` no `<html>`; para ignorar o sistema, `"nao"`.

## Limites

- Aparência revisada só no Chromium. No Firefox e no WebKit, motor do Safari, houve só testes automáticos. Falta celular real.
- As variações da pesquisa que mudam só cor, tamanho ou texto não têm classe própria: use as variáveis.
- Envio de arquivo, gravação de voz e pagamento são só interface. A parte que envia, grava ou cobra é sua.
- O mapa do Brasil usa um bloco por estado, em posição aproximada.

## Licença

[MIT](LICENSE). Pode usar, mudar e distribuir, inclusive em projetos comerciais, mantendo o aviso de direitos autorais.
