// Gera CONTEXTO-IA.md e contexto-ia/<módulo>.md a partir do catálogo. Rode de novo quando um elemento ou layout mudar.
// O texto fixo fica em contexto-base.md, ao lado deste arquivo.
const fs = require('fs'), path = require('path'), vm = require('vm');
const { chromium } = require('/opt/node22/lib/node_modules/playwright');
const B = path.join(__dirname, '../biblioteca/'), le = f => fs.readFileSync(f, 'utf8');
(async () => {
  const arq = [...le(B + 'index.html').matchAll(/src="(elementos[^"]*)"/g)].map(m => m[1]);
  const c = vm.createContext({}); vm.runInContext(arq.map(f => le(B + f)).join('\n;') + ';globalThis.R=ELEMENTOS', c); vm.runInContext(le(B + 'variacoes.js') + ';' + le(B + 'variacoes-acoes.js') + ';globalThis.V=VARIACOES', c); const mod = Object.fromEntries(c.R.map(e => [e.id, e.m]));
  const V = Object.entries(c.V).flatMap(([id, l]) => l.map(v => [id, ...v]));
  const E = c.R, b = await chromium.launch(), p = await b.newPage();
  const html = await p.evaluate(l => l.map(h => {
    const t = document.createElement('template'); t.innerHTML = h;
    // assinatura: tudo, menos texto e números, para achar irmãos que só repetem o padrão
    const at = (n, x) => /^(class|type|role|data-tipo)$/.test(x) ? x + n.getAttribute(x) : x;
    const as = n => n.nodeType !== 1 ? '' : n.tagName + [...n.attributes].filter(a => !/^(aria-current|aria-selected|checked|hidden|style|href|d|selected|open|data-agora|data-falta|tabindex)$/.test(a.name)).map(a => at(n, a.name)).join() + '[' + [...new Set([...n.children].map(as))].join() + ']';
    const corta = n => {
      if (n.tagName === 'svg') { const i = n.classList.contains('pp-icone') ? document.createElement('ICONE') : document.createElement('DESENHO'); n.replaceWith(i); return; }
      for (let f = [...n.children], i = 0; i < f.length;) { let k = i + 1; while (k < f.length && as(f[k]) === as(f[i])) k++; if (k - i > 2) { f.slice(i + 2, k).forEach(x => { while (x.previousSibling?.nodeType === 3 && !x.previousSibling.data.trim()) x.previousSibling.remove(); x.remove(); }); f[i + 1].after('…'); } i = k; }
      [...n.children].forEach(corta);
    };
    [...t.content.querySelectorAll('script')].forEach(s => s.textContent = s.textContent.replace(/\n\s*/g, ' '));
    corta(t.content);
    return t.innerHTML.replace(/<icone><\/icone>/g, '<svg.i/>').replace(/<desenho><\/desenho>/g, '<svg…/>').replace(/=""/g, '').replace(/=&gt;/g, '=>').replace(/&quot;/g, '"').replace(/data-dados="(.*?)"(?=[ >])/g, (m, d) => `data-dados='${d}'`).replace(/\s*\n\s*/g, '').replace(/>\s{2,}</g, '><').trim();
  }), [...E.map(e => e.h), ...V.map(v => v[3])]);
  await b.close();
  const linha = (e, i) => `${e.id}${e.js ? '' : ' css'} | ${e.n}. ${e.d}${e.a?.length ? ` Módulos: ${e.a.join(', ')}.` : ''} | ${html[i]}`;
  const mods = [...new Set(E.map(e => e.m))].filter(Boolean), de = m => E.map((e, i) => [e, i]).filter(([e]) => e.m === m);
  for (const m of mods) fs.writeFileSync(`${B}contexto-ia/${m}.md`, `# Paper UI, módulo ${m}\n\nUse com \`CONTEXTO-IA.md\`, que explica a notação. Arquivos: \`paper-ui-${m}.css\` e \`paper-ui-${m}.js\`.\n\n${de(m).map(x => linha(...x)).join('\n')}\n`);
  fs.writeFileSync(B + 'contexto-ia/variacoes.md', `# Paper UI, variações\n\nUse com \`CONTEXTO-IA.md\`. Cada linha é \`elemento | nome | HTML\`. Arquivo: \`paper-ui-variacoes.css\`, ou \`paper-ui-variacoes-acoes.css\` nas linhas com \`acoes\`, depois dos outros. As linhas com \`js\` pedem também o \`.js\` de mesmo nome. Sem a marca, vale a mesma necessidade de JavaScript do elemento original.\n\n${V.map((v, i) => `${v[0]}${mod[v[0]] ? ' ' + mod[v[0]] : ''}${v[4] === 1 ? ' js' : ''} | ${v[1]} | ${html[E.length + i]}`).join('\n')}\n`);
  const curto = e => { const s = e.n.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, ''); return s.replace(/[^a-z]+/g, '-') === e.id ? e.id : `${e.id} (${e.n[0].toLowerCase() + e.n.slice(1)})`; };
  const poe = { versao: le(B + 'paper-ui.js').match(/versao: '([^']+)'/)[1], nucleo: de('').length, outros: E.length - de('').length,
    NUCLEO: de('').map(x => linha(...x)).join('\n'),
    INDICE: mods.filter(m => m !== 'layouts').map(m => `**${m}**: ${de(m).map(([e]) => curto(e)).join(', ')}.`).join('\n\n'),
    VARIACOES: Object.entries(c.V).map(([id, l]) => `- ${id}: ${l.map(v => v[0].toLowerCase()).join('; ')}`).join('\n'),
    LAYOUTS: de('layouts').map(([e]) => `- ${e.id}: ${e.n}. ${e.d}${e.a?.length ? ` (${e.a.join(', ')})` : ''}`).join('\n') };
  fs.writeFileSync(B + 'CONTEXTO-IA.md', le(path.join(__dirname, 'contexto-base.md')).replace(/\{\{(\w+)\}\}/g, (_, k) => poe[k]));
  const tam = f => fs.statSync(B + f).size; for (const f of ['CONTEXTO-IA.md', 'contexto-ia/variacoes.md', ...mods.map(m => `contexto-ia/${m}.md`)]) console.log(f, tam(f));
})();
