<p align="center">
  <a href="https://ttreter.github.io/paper-ui/"><img src="imagens/capa.jpg" alt="Página inicial da Paper UI, com camadas de papel azul recortado e um painel para trocar o papel, o ritmo das animações e a força do grão"></a>
</p>

# Paper UI

Tema de interface com textura de papel e animações suaves, em CSS e JavaScript puros. Sem dependências e sem etapa de build.

**[Ver a biblioteca](https://ttreter.github.io/paper-ui/)** · **[Ver os layouts](https://ttreter.github.io/paper-ui/layouts.html)** · **[Ver uma página pronta](https://ttreter.github.io/paper-ui/exemplo.html)** · **[Documentação](biblioteca/LEIA-ME.md)**

*Paper-textured UI theme in plain CSS and JavaScript, with no dependencies. Documentation is in Brazilian Portuguese.*

## O que tem

- **376 elementos e animações**: botões, campos, navegação, janelas, gráficos, calendários, dobras, carimbos e transições de tela.
- **382 variações** desses elementos, cada uma em uma classe a mais.
- **83 layouts** para dashboards, painéis, sistemas e sites, que se adaptam a celular, tablet e computador.
- **Quatro papéis**, com ritmo das animações e força do grão ajustáveis.
- **Movimento reduzido** respeitado conforme a preferência do sistema.

No site, cada elemento pode ser testado e tem o código pronto para copiar.

![Seis elementos: envelope com lacre, recibo com carimbo de pago, carimbo datador, bilhete destacável, balança de decisão e caixinha de música](imagens/pecas.jpg)

## Começar

1. [Baixe o repositório](https://github.com/TTreter/paper-ui/archive/refs/heads/main.zip) e copie `paper-ui.css` e `paper-ui.js`, da pasta `biblioteca/`, para o seu projeto.
2. Crie a página:

```html
<!DOCTYPE html>
<html lang="pt-BR" data-pp-papel="algodao">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <link rel="stylesheet" href="paper-ui.css">
  <script src="paper-ui.js" defer></script>
</head>
<body class="pp-pagina">
  <div class="pp-cartao">
    <h2>Olá, papel</h2>
    <button class="pp-botao pp-cor" onclick="PaperUI.aviso('Salvo', { tipo: 'ok' })">Salvar</button>
  </div>
</body>
</html>
```

Esses dois arquivos trazem os 51 elementos mais comuns. Os demais ficam em módulos opcionais, carregados depois deles:

| Módulo | O que acrescenta |
|---|---|
| `paper-ui-acoes` | Botões especiais, reações, chaves, caixas, seletores e notas |
| `paper-ui-entrada` | Sliders, dials, campos com máscara, datas, cores, arquivos e assinatura |
| `paper-ui-estrutura` | Navegação, menus, painéis, quadros, janelas e paleta de comandos |
| `paper-ui-dados` | Gráficos, medidores, carregamento, avisos e calendários |
| `paper-ui-papel` | Dobras, livros, pop-ups, fitas, rasgos e marcas |
| `paper-ui-pecas` | Carimbo datador, urna, balança, caixinha de música e outras peças |
| `paper-ui-animacoes` | Trocas de tela, entradas, saídas, listas, rolagem e gestos |

Cada módulo tem um `.css` e um `.js`. O "Ver código" de cada elemento, no site, diz quais arquivos ele usa. Variações, layouts, funções e eventos estão na [documentação](biblioteca/LEIA-ME.md).

## Trocar o papel

![O mesmo cartão nos papéis algodão, azul, kraft e noite](imagens/papeis.jpg)

Mude o atributo `data-pp-papel` para `algodao`, `azul`, `kraft`, `noite` ou `auto`, que segue o modo claro ou escuro do sistema. Cores, cantos, fontes e ritmo são variáveis CSS:

```css
:root {
  --pp-cor: #7a3b2e;  /* cor de destaque */
  --pp-raio: 10px;    /* arredondamento */
  --pp-ritmo: 1.4;    /* animações mais calmas */
}
```

## Layouts

| | | |
|---|---|---|
| [![Layout de analítico](biblioteca/miniaturas/l-analitico.jpg)](https://ttreter.github.io/paper-ui/layouts.html#l-analitico) | [![Layout de quadro](biblioteca/miniaturas/l-quadro.jpg)](https://ttreter.github.io/paper-ui/layouts.html#l-quadro) | [![Layout de calendário](biblioteca/miniaturas/l-calendario.jpg)](https://ttreter.github.io/paper-ui/layouts.html#l-calendario) |
| [![Layout de portal](biblioteca/miniaturas/l-portal.jpg)](https://ttreter.github.io/paper-ui/layouts.html#l-portal) | [![Layout de revista](biblioteca/miniaturas/l-revista.jpg)](https://ttreter.github.io/paper-ui/layouts.html#l-revista) | [![Layout de editor de documento](biblioteca/miniaturas/l-editor.jpg)](https://ttreter.github.io/paper-ui/layouts.html#l-editor) |
| [![Layout de painel em forma de prédio](biblioteca/miniaturas/l-predio.jpg)](https://ttreter.github.io/paper-ui/layouts.html#l-predio) | [![Layout de gaveta de fichas](biblioteca/miniaturas/l-gaveta.jpg)](https://ttreter.github.io/paper-ui/layouts.html#l-gaveta) | [![Layout de boletim da direção](biblioteca/miniaturas/l-boletim.jpg)](https://ttreter.github.io/paper-ui/layouts.html#l-boletim) |

[Ver os 83 layouts](https://ttreter.github.io/paper-ui/layouts.html)

## Usar com uma IA

O arquivo [`CONTEXTO-IA.md`](biblioteca/CONTEXTO-IA.md) resume as regras e o HTML dos elementos para um assistente de IA montar páginas com o tema sem ler todo o CSS. Os modelos de cada módulo estão em [`contexto-ia/`](biblioteca/contexto-ia).

## Navegadores

A aparência foi revisada no Chromium. No Firefox e no WebKit, motor do Safari, houve só testes automáticos de erros e de conteúdo que estoura a tela. Falta testar em celular real. Se algo falhar no seu, [abra uma issue](https://github.com/TTreter/paper-ui/issues).

## Desenvolvimento

| Pasta | O que tem |
|---|---|
| `biblioteca/` | A biblioteca e o site |
| `biblioteca-fonte/` | A fonte do CSS principal, os scripts que geram arquivos e parte dos testes |
| `testes-navegadores/` | Testes no Chromium, no Firefox e no WebKit |

Para ver o site no seu computador, abra `biblioteca/index.html`. Cada mudança em `biblioteca/` que entra na `main` é publicada pelo fluxo `.github/workflows/pages.yml`.

Alguns arquivos são gerados, então edite a origem:

| Arquivo | Origem | Script |
|---|---|---|
| `biblioteca/paper-ui.css` | `biblioteca-fonte/paper-ui.src.css` | `monta.py` |
| `biblioteca/CONTEXTO-IA.md` e `contexto-ia/` | O catálogo e `contexto-base.md` | `contexto.js` |

Vários scripts e testes ainda usam caminhos fixos do ambiente em que foram feitos, como `/tmp/lib` e `/mnt/project-files`. Ajuste-os antes de rodar.

## Licença

[MIT](LICENSE). Pode usar, mudar e distribuir, inclusive em projetos comerciais, mantendo o aviso de direitos autorais.
