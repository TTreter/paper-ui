# Paper UI

Tema de interface com textura de papel, em CSS e JavaScript puros, sem dependências. A versão atual é a 0.2.0.

| Pasta | O que tem |
|---|---|
| `biblioteca/` | A biblioteca pronta para usar e o catálogo. Comece pelo [`LEIA-ME.md`](biblioteca/LEIA-ME.md) |
| `biblioteca-fonte/` | A fonte do CSS principal, os scripts que geram arquivos e parte dos testes |
| `testes-navegadores/` | Testes no Firefox e no WebKit, além do Chromium |

Para ver o catálogo, abra `biblioteca/index.html` no navegador. Os layouts estão em `biblioteca/layouts.html`.

## Usar em uma página

```html
<link rel="stylesheet" href="paper-ui.css">
<script src="paper-ui.js" defer></script>
<body class="pp-pagina">
```

## Arquivos gerados

Não edite estes arquivos à mão, porque os scripts escrevem por cima:

- `biblioteca/paper-ui.css` vem de `biblioteca-fonte/paper-ui.src.css`, por `monta.py`.
- `biblioteca/CONTEXTO-IA.md` e `biblioteca/contexto-ia/` vêm do catálogo, por `contexto.js`.
- `biblioteca/COBERTURA.md` vem de `cob.js`, que lê a pesquisa do projeto. A pesquisa não está neste repositório.
- O `.zip` de entrega vem de `zip.py` e fica fora do Git.

Vários scripts e testes ainda usam caminhos fixos do ambiente em que foram feitos (`/tmp/...`, `/mnt/project-files/...`). Ajuste-os antes de rodar em outro computador. A biblioteca em si não depende deles.
