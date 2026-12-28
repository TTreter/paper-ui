/* Exemplos de layouts, montados com os elementos da biblioteca. Textos, nomes e números fictícios.
   g: grupo, k: layout da pesquisa (pesquisa/06-*), a: módulos que o exemplo usa além do núcleo. */
CATEGORIAS.layouts = 'Layouts';
{
const ic = p => `<svg class="pp-icone" viewBox="0 0 24 24" aria-hidden="true"><path d="${p}"/></svg>`;
const casa = ic('m4 11 8-7 8 7v9h-5v-6H9v6H4z'), folha = ic('M6 3h9l4 4v14H6zM9 12h7M9 16h7'), dia = ic('M4 6h16v14H4zM4 10h16M8 3v4M16 3v4'), gente = ic('M8 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM2 21c0-4 2-7 6-7s6 3 6 7M16 11a3 3 0 1 0 0-6M17 14c3 0 5 3 5 6'), menu = ic('M4 7h16M4 12h16M4 17h16');
const G = (tipo, titulo, dados, id = '') => `<figure class="pp-grafico"${id && ` id="${id}"`} data-tipo="${tipo}" data-titulo="${titulo}" data-dados='${JSON.stringify(dados)}'></figure>`;
const num = (t, v, x, s, tipo) => `<div class="pp-indicador"><span>${t}</span><strong>${v}</strong><span class="pp-tendencia" data-sentido="${s}" data-tipo="${tipo}">${x}</span></div>`;
const painel = (t, c, r = '') => `<section class="pp-painel"><header><h3>${t}</h3>${r}</header><div>${c}</div></section>`;
const meses = ['Jan', 'Fev', 'Mar', 'Abr', 'Mai', 'Jun'];
const PROJ = [['PL 14/2026', 'Horta em escolas municipais', 'Ana Lima', 'analise', 'info', 'Em análise'], ['PL 13/2026', 'Bicicletários em praças', 'Rui Costa', 'aprovado', 'ok', 'Aprovado'], ['REQ 52/2026', 'Informações sobre a ponte do Sul', 'Marta Sá', 'espera', 'atencao', 'Aguarda resposta'], ['PL 12/2026', 'Semana do livro', 'João Pires', 'aprovado', 'ok', 'Aprovado'], ['REQ 51/2026', 'Poda na rua das Tílias', 'Ana Lima', 'espera', 'atencao', 'Aguarda resposta'], ['PL 11/2026', 'Horário da biblioteca', 'Marta Sá', 'analise', 'info', 'Em análise']];
const tabela = (id, l) => `<div class="pp-tabela pp-l-fichas" id="${id}"><table><thead><tr><th aria-sort="none"><button>Número</button></th><th aria-sort="none"><button>Assunto</button></th><th aria-sort="none"><button>Autoria</button></th><th>Situação</th></tr></thead><tbody>
${l.map(p => `<tr data-pp-l-item data-situacao="${p[3]}"><td data-rotulo="Número">${p[0]}</td><td data-rotulo="Assunto">${p[1]}</td><td data-rotulo="Autoria">${p[2]}</td><td data-rotulo="Situação"><span class="pp-selo" data-tipo="${p[4]}">${p[5]}</span></td></tr>`).join('\n')}
</tbody></table></div>`;
const cena = (a, b, c) => `<svg viewBox="0 0 200 130" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><path fill="${a}" d="M0 0h200v130H0z"/><circle cx="150" cy="38" r="17" fill="#f2c62f"/><path fill="${b}" d="M0 105 55 45l45 45 35-30 65 50v20H0z"/><path fill="${c}" d="M0 112q60-26 110-8t90-12v38H0z"/></svg>`;
const noticia = (t, p, c) => `<a class="pp-midia" href="#noticia">${cena(...c)}<h3>${t}</h3><p>${p}</p></a>`;
const AZ = ['#a9c6f0', '#4673c4', '#2a4fa3'], VE = ['#dcebd6', '#6b9560', '#4c7443'], LA = ['#f7d9a8', '#d98a5a', '#a8492b'];
const recolhe = (t, c) => `<div class="pp-ficha pp-l-recolhe"><button type="button" aria-expanded="false">${t}</button><div class="pp-fole"><div>${c}</div></div></div>`;
const m = t => `<ins class="pp-marcado" style="--c:#b9e8b4">${t}</ins>`, x = t => `<del>${t}</del>`;
// [antes, depois]; um texto só quer dizer que o artigo não mudou
const ARTS = [['Art. 1º Fica criado o programa Horta na Escola, nas escolas da rede municipal.'], [`Art. 2º Cada horta terá área mínima de ${x('vinte')} metros quadrados.`, `Art. 2º Cada horta terá área mínima de ${m('dez')} metros quadrados${m(', ou canteiros suspensos onde não houver terreno')}.`], ['Art. 3º O cuidado da horta fará parte das atividades de ciências.'], [`Art. 4º A escola ${x('poderá')} destinar a colheita à merenda.`, `Art. 4º A escola ${m('deverá')} destinar a colheita à merenda${m(' e doar o que sobrar')}.`], ['Art. 5º As despesas correrão por conta do orçamento da educação.'], [`Art. 6º Esta lei entra em vigor ${x('na data de sua publicação')}.`, `Art. 6º Esta lei entra em vigor ${m('noventa dias após a publicação')}.`]];
const versoes = ARTS.map(([a, d], i) => `  <li${d ? ' data-mudou' : ''} tabindex="-1"><div data-rotulo="Original">${a}</div><div data-rotulo="Substitutivo">${d || a}</div></li>`).join('\n');
const artigo = (n, t, antiga = '') => `  <div class="pp-l-artigo" id="l-lei-${n}">${antiga && `<p class="pp-l-antiga"><small>Redação original</small><del>${antiga}</del></p>`}<p id="l-lei-t${n}">${t}</p><button type="button" class="pp-botao pp-copiar" data-pp-copia="#l-lei-t${n}" aria-label="Copiar artigo ${n}"><i></i></button></div>`;
const EVENTOS = [['2027-03-04', '4', 'qui', '10:00', 'Reunião da comissão de educação', 'Sala 2', 'reuniao', 1], ['2027-03-09', '9', 'ter', '19:00', 'Sessão ordinária', 'Plenário', 'sessao', 2], ['2027-03-11', '11', 'qui', '14:00', 'Audiência pública sobre a ponte do Sul', 'Plenário', 'audiencia', 3], ['2027-03-11', '11', 'qui', '17:00', 'Reunião da comissão de obras', 'Sala 1', 'reuniao', 1], ['2027-03-16', '16', 'ter', '19:00', 'Sessão ordinária', 'Plenário', 'sessao', 2], ['2027-03-18', '18', 'qui', '9:00', 'Audiência pública do orçamento', 'Plenário', 'audiencia', 3]];
const agenda = [...new Set(EVENTOS.map(e => e[0]))].map(k => { const l = EVENTOS.filter(e => e[0] === k); return `  <section><header><b>${l[0][1]}</b>${l[0][2]}</header><ul>${l.map(e => `<li data-pp-l-item data-dia="${k}" data-tipo="${e[6]}" style="--c:var(--pp-g${e[7]})"><time datetime="${k}T${e[3].padStart(5, '0')}">${e[3]}</time><strong>${e[4]}</strong><span>${e[5]}</span></li>`).join('')}</ul></section>`; }).join('\n');
const ARQ = [['Despesas pagas, novembro', 'despesas', 'CSV, 48 KB'], ['Despesas pagas, outubro', 'despesas', 'CSV, 51 KB'], ['Contratos em vigor', 'contratos', 'PDF, 320 KB'], ['Aditivos de contratos', 'contratos', 'PDF, 210 KB'], ['Folha de pagamento, novembro', 'pessoal', 'CSV, 36 KB'], ['Diárias e viagens', 'pessoal', 'CSV, 12 KB'], ['Ata da sessão de 1º de dezembro', 'atas', 'PDF, 95 KB']];
const etapa = (t, d) => `<li><strong>${t}</strong><small>${d}</small></li>`;
const GENTE = [['Ana Lima', 'AL', 'educacao', 'Educação', '#7fa7e8', 'Presidente'], ['Rui Costa', 'RC', 'obras', 'Obras', '#e0a526', 'Vice-presidente'], ['Marta Sá', 'MS', 'orcamento', 'Orçamento', '#9fd0a8', ''], ['João Pires', 'JP', 'educacao', 'Educação', '#f0a5b4', ''], ['Clara Nunes', 'CN', 'obras', 'Obras', '#c9b2ea', '1ª secretária'], ['Davi Rocha', 'DR', 'orcamento', 'Orçamento', '#f2b98a', ''], ['Iara Melo', 'IM', 'educacao', 'Educação', '#8fd3cf', ''], ['Otto Braga', 'OB', 'obras', 'Obras', '#d8c98a', '2º secretário']];
const FILA = [['Ofício 121', 'Resposta à escola Aurora', 'Informa que a visita guiada foi marcada para 10 de março, às 14h, com 32 alunos.', '2 dias'], ['Portaria 9', 'Escala do plantão de janeiro', 'Define quem atende ao público durante o recesso, das 8h às 12h.', '1 dia'], ['Autógrafo 31', 'Bicicletários em praças', 'Encaminha ao Executivo o projeto aprovado em segunda votação, sem emendas.', '5 horas'], ['Certidão 77', 'Votos na sessão de 8 de dezembro', 'Atesta o resultado da votação nominal, a pedido de Lia Prado.', '1 hora']];
const QUADRO = [['Protocolo', [['PL 15/2026', 'Calçadas acessíveis', 'ana', 'AL'], ['PL 16/2026', 'Feira noturna', 'rui', 'RC']]], ['Comissão', [['PL 14/2026', 'Horta em escolas', 'ana', 'AL'], ['PL 11/2026', 'Horário da biblioteca', 'marta', 'MS']]], ['Votação', [['PL 13/2026', 'Bicicletários em praças', 'rui', 'RC']]], ['Sanção', [['PL 12/2026', 'Semana do livro', 'marta', 'MS']]]];
const CORG = ['#3b66c4', '#a87a00', '#c4552d', '#1b8f7a'];
const campo = (id, t, attr = '', erro = '', extra = '') => `<div class="pp-campo"><label for="${id}">${t}</label><input class="pp-entrada" id="${id}" ${attr}${erro ? ' required' : ''}>${extra}${erro ? `<p class="pp-ajuda pp-ruim" hidden>${erro}</p>` : ''}</div>`;
const seletor = (id, t, ops, attr = '') => `<div class="pp-campo"><label for="${id}">${t}</label><div class="pp-selecao"><select class="pp-entrada" id="${id}" ${attr}>${ops.map(o => `<option>${o}</option>`).join('')}</select></div></div>`;
const chave = (t, liga, attr = '') => `<label class="pp-opcao"><input class="pp-chave" type="checkbox" role="switch"${liga ? ' checked' : ''} ${attr}> ${t}</label>`;
const guia = (id, l) => `<div class="pp-abas"><div role="tablist" aria-label="Partes do registro">${l.map((a, i) => `<button role="tab" aria-selected="${!i}" aria-controls="${id}-${i}" id="${id}-t${i}">${a[0]}</button>`).join('')}</div>${l.map((a, i) => `\n  <div role="tabpanel" id="${id}-${i}" aria-labelledby="${id}-t${i}"${i ? ' hidden' : ''}><div>${a[1]}</div></div>`).join('')}</div>`;
const CARTAS = [['Lia Prado', 'LP', '#f0a5b4', 'Poste apagado na rua das Tílias', 'novas', '3 dias', 'O poste em frente ao número 40 está apagado há uma semana, e a rua fica muito escura.', 'Reclamação', '4 pedidos'], ['Carlos Nunes', 'CN', '#7fa7e8', 'Horário da biblioteca', 'novas', '1 dia', 'A biblioteca vai abrir aos sábados em janeiro?', 'Dúvida', '1 pedido'], ['Escola Aurora', 'EA', '#9fd0a8', 'Visita guiada em março', 'minhas', '5 horas', 'Somos 32 alunos e queremos conhecer o plenário em uma manhã de março.', 'Visita', '2 pedidos'], ['Davi Rocha', 'DR', '#e0a526', 'Cópia da lei da feira', 'minhas', '1 hora', 'Preciso da versão atual da lei que organiza a feira de domingo.', 'Certidão', '1 pedido']];
const CONTAS = [['Separar', [['Extratos bancários', '10 jan'], ['Notas de empenho', '12 jan']]], ['Conferir', [['Diárias e viagens', '15 jan'], ['Contratos e aditivos', '18 jan']]]];
const CONTR = [['Limpeza do prédio', '8/2026', 'Brilho Serviços', 'R$ 84.000', 62, 'ok', 'Em dia', '30 jun'], ['Transmissão das sessões', '5/2026', 'Estúdio Sul', 'R$ 36.000', 88, 'atencao', 'Vence logo', '31 jan'], ['Manutenção do elevador', '3/2026', 'Eleva Técnica', 'R$ 18.500', 40, 'ok', 'Em dia', '15 set'], ['Material de escritório', '11/2025', 'Papelaria Tília', 'R$ 12.200', 100, '', 'Encerrado', '20 dez']];
const andou = (v, n) => `<div class="pp-progresso" role="progressbar" aria-label="${n}" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${v}" style="--pp-v:${v / 100}"><i></i></div>`;
const LIGADOS = [['Projetos', ['PL 14/2026, horta em escolas', 'PL 9/2026, calçadas acessíveis', 'PL 4/2026, feira noturna', 'PL 2/2026, coleta de óleo'], 11], ['Requerimentos', ['REQ 51/2026, poda na rua das Tílias', 'REQ 47/2026, vagas em creches', 'REQ 40/2026, ônibus da linha 3', 'REQ 33/2026, obras na praça'], 26], ['Comissões', ['Educação, presidente', 'Finanças, membro'], 2], ['Reuniões', ['Escola Aurora, 14 jan', 'Associação de bairro, 16 jan'], 2]];
const PERG = [['Para que você quer usar o plenário?', 'Eventos com venda de ingresso não são aceitos.', 'uso', ['Palestra ou debate', 'Formatura', 'Reunião de associação']], ['Quantas pessoas vão participar?', 'Conte também quem vai trabalhar no evento. Cabem até 120.', 'pessoas', 'type="number" min="1" max="120" inputmode="numeric"', 'Escreva um número de 1 a 120.'], ['Vai precisar de som e projetor?', 'Um técnico da casa acompanha o evento.', 'som', ['Sim', 'Não', 'Ainda não sei']], ['Quem responde pelo pedido?', 'Essa pessoa recebe a resposta em até três dias úteis.', 'nome', 'autocomplete="off"', 'Escreva o nome completo.']];
const secao = (i, t, c) => `<section class="pp-l-folha pp-l-pilha" id="l-lo-${i}" data-secao><div class="pp-l-linha"><h3>${i}. ${t}</h3><span class="pp-selo"></span></div>${c}</section>`;
const grupo = (t, d, c) => `<section class="pp-l-dois pp-esquerda" style="--pp-l-lado:34%"><div><h3>${t}</h3><p class="pp-suave">${d}</p></div><div class="pp-l-folha pp-l-pilha">${c}</div></section>`;
const OBRAS = [['Ponte do Sul', 'Reforço da estrutura', 'obra', 'atencao', 'Em obra', 70, 82], ['Praça da Figueira', 'Novos bancos e luzes', 'pronta', 'ok', 'Pronta', 50, 49], ['Escola Aurora', 'Troca do telhado', 'obra', 'atencao', 'Em obra', 84, 31], ['Posto do Rio', 'Sala de vacinas', 'espera', 'info', 'Espera licitação', 14, 62]];
const PLANO = [['Edital', 1, 2, 1, '4 a 17 jan', 'Pronto'], ['Inscrições', 3, 3, .5, '18 jan a 7 fev', 'Metade'], ['Provas', 6, 1, 0, '8 a 14 fev', 'A fazer'], ['Recursos', 7, 1, 0, '15 a 21 fev', 'A fazer']];
const TAREFAS = [['Revisar a ata de terça', 'ana', 'Ana', 0, '2027-01-11', '11 jan'], ['Responder à ouvidoria', 'rui', 'Rui', 0, '2027-01-12', '12 jan'], ['Pauta da sessão', 'ana', 'Ana', 1, '2027-01-12', '12 jan'], ['Contrato da limpeza', 'marta', 'Marta', 1, '2027-01-14', '14 jan'], ['Convite da audiência', 'rui', 'Rui', 2, '2027-01-08', '8 jan']];
const FASES = [['A fazer', ''], ['Fazendo', 'info'], ['Pronto', 'ok']];
const tarefa = (t, fim) => `<li data-pp-l-item data-de="${t[1]}">${fim(t)}</li>`;
const n1 = (t, v, x = '') => `<div class="pp-indicador"><span>${t}</span><strong>${v}</strong>${x && `<small class="pp-suave">${x}</small>`}</div>`;
const faisca = (t, v) => G('faisca', t, { rotulos: [], series: [{ nome: '', valores: v }] });
const SETOR = [['Protocolo', ['148', [96, 110, 121, 118, 137, 148]], ['1 dia', [3, 3, 2, 2, 1, 1]], ['94%', [88, 90, 89, 92, 93, 94]]], ['Ouvidoria', ['62', [71, 66, 69, 58, 60, 62]], ['4 dias', [6, 6, 5, 5, 4, 4]], ['81%', [74, 72, 77, 79, 80, 81]]], ['Biblioteca', ['210', [150, 162, 158, 190, 204, 210]], ['na hora', [1, 1, 1, 1, 1, 1]], ['97%', [95, 96, 96, 95, 97, 97]]]];
const CADEIRAS = [['Ana Lima', 'AL', 50, 10, 1], ['Rui Costa', 'RC', 8, 78, 1], ['Marta Sá', 'MS', 14, 52, 1], ['João Pires', 'JP', 28, 33, 0], ['Clara Nunes', 'CN', 72, 33, 1], ['Davi Rocha', 'DR', 86, 52, 1], ['Iara Melo', 'IM', 92, 78, 0], ['Otto Braga', 'OB', 50, 88, 1]];
const ACERVO = [['Gasto por setor', 'dinheiro', 'barras', { rotulos: ['Pessoal', 'Contratos', 'Material'], series: [{ nome: 'R$ mil', valores: [1250, 139, 69] }] }, 'Contabilidade, junho'], ['Pedidos por mês', 'atendimento', 'linha', { rotulos: meses, series: [{ nome: 'Pedidos', valores: [317, 338, 348, 366, 401, 420] }] }, 'Protocolo, junho'], ['Projetos por situação', 'projetos', 'rosca', { rotulos: ['Aprovados', 'Em análise', 'Arquivados'], series: [{ nome: 'Projetos', valores: [22, 5, 3] }], total: 'projetos' }, 'Secretaria, junho'], ['Receita do ano', 'dinheiro', 'area', { rotulos: meses, series: [{ nome: 'R$ mil', valores: [240, 251, 247, 260, 258, 266] }] }, 'Contabilidade, junho']];
const csv = d => 'item;valor\n' + d.rotulos.map((r, i) => r + ';' + d.series[0].valores[i]).join('\n');
const MONTA = [['Pedidos', '<strong class="pp-l-forte">420</strong><p class="pp-suave">19 a mais que em maio</p>'], ['Tendência', faisca('Pedidos por mês', [317, 338, 348, 366, 401, 420])], ['Agenda', '<p><strong>Terça, 19h</strong><br>Sessão ordinária</p>'], ['Para assinar', '<strong class="pp-l-forte">3</strong><p class="pp-suave">um vence hoje</p>']];
const bolha = (de, t) => `<p data-de="${de}">${t}</p>`;
modulo('layouts', 'layouts', [
{ id: 'l-app', k: 'L01', g: 'Base', n: 'Barra lateral e corpo', b: 'layout sidebar shell sistema moldura', d: 'Moldura de sistema. A lateral vira trilho de ícones na largura média e barra inferior no celular.', a: ['estrutura'], js: 1, l: 1, h: `
<div class="pp-l"><div class="pp-l-app">
<nav class="pp-lateral" aria-label="Seções">
  <button data-pp-recolhe aria-expanded="true" aria-label="Recolher menu">${menu}<span>Recolher</span></button>
  <a href="#inicio" aria-current="page">${casa}<span>Início</span></a>
  <a href="#projetos">${folha}<span>Projetos</span></a>
  <a href="#agenda">${dia}<span>Agenda</span></a>
  <a href="#pessoas">${gente}<span>Pessoas</span></a>
</nav>
<main class="pp-l-pilha">
  <div class="pp-l-linha"><h2>Início</h2><button class="pp-botao pp-cor">Novo projeto</button></div>
  <div class="pp-l-cartoes">
    <a class="pp-cartao" href="#p"><h3>Projetos</h3><p>12 em andamento, 3 para assinar.</p></a>
    <a class="pp-cartao" href="#a"><h3>Agenda</h3><p>Reunião de pauta hoje, às 10h.</p></a>
    <a class="pp-cartao" href="#e"><h3>Pessoas</h3><p>9 vereadores e 24 servidores.</p></a>
  </div>
  <div class="pp-l-linha"><h3 style="font-size:22px">Últimos documentos</h3><button class="pp-botao pp-pequeno">Ver todos</button></div>
  <ul class="pp-lista"><li><div>Ofício 118<small>Resposta à escola Aurora</small></div><span class="pp-selo" data-tipo="ok">Enviado</span></li><li><div>Parecer 23<small>Hortas em escolas</small></div><span class="pp-selo" data-tipo="atencao">Para assinar</span></li><li><div>Ata de 15 de dezembro<small>Sessão ordinária</small></div><span class="pp-selo">Rascunho</span></li></ul>
</main>
<nav class="pp-barra" aria-label="Seções no celular">
  <a href="#inicio" aria-current="page"><span>${casa}</span>Início</a>
  <a href="#projetos"><span>${folha}</span>Projetos</a>
  <a href="#agenda"><span>${dia}</span>Agenda</a>
  <a href="#pessoas"><span>${gente}</span>Pessoas</a>
</nav>
</div></div>` },
{ id: 'l-apoio', k: 'L05', g: 'Base', n: 'Painel de apoio', b: 'layout supporting pane documento comentários lateral', d: 'Documento no centro e comentários ao lado. Em telas menores, o apoio desce.', a: ['acoes', 'estrutura', 'dados', 'papel'], js: 1, l: 1, h: `
<div class="pp-l"><div class="pp-l-folga pp-l-pilha">
<div class="pp-l-linha"><h2>Parecer 23</h2><p class="pp-salvo" role="status" data-estado="salvo">Salvo</p></div>
<div class="pp-l-dois" style="--pp-l-lado:320px">
  <article class="pp-l-folha"><div class="pp-l-texto">
    <h3 style="margin-top:0">Relatório</h3>
    <p>O projeto cria hortas em escolas municipais, com <mark class="pp-marcado">manutenção feita pela própria comunidade escolar</mark>.</p>
    <p>A despesa prevista cabe no orçamento da educação e não cria cargos.</p>
    <h3>Conclusão</h3>
    <p>A comissão recomenda a aprovação, com uma emenda no artigo 3º.</p>
  </div></article>
  <aside class="pp-l-pilha pp-l-preso" aria-label="Comentários">
    <ul class="pp-feed"><li><span class="pp-avatar">AL</span><div><strong>Ana Lima</strong> <small>há 10 minutos</small></div><p>Vale citar as escolas rurais neste trecho.</p></li><li><span class="pp-avatar" style="--c:#b3273e">RC</span><div><strong>Rui Costa</strong> <small>ontem</small></div><p>Conferi o valor com a contabilidade.</p></li></ul>
    <label class="pp-campo"><span>Novo comentário</span><textarea class="pp-entrada" placeholder="Escreva aqui"></textarea></label>
    <button class="pp-botao pp-cor">Comentar</button>
  </aside>
</div></div></div>` },
{ id: 'l-camadas', k: 'L21', g: 'Dashboards', n: 'Em camadas de importância', b: 'layout dashboard kpi estratificado gestão indicadores', d: 'Números no topo, explicação no meio e detalhe embaixo.', a: ['dados'], js: 1, l: 1, h: `
<div class="pp-l"><div class="pp-l-folga pp-l-pilha">
<div class="pp-l-linha"><h2>Produção do semestre</h2><p class="pp-suave">Janeiro a junho de 2026</p></div>
<div class="pp-l-numeros">
  ${num('Projetos', 86, '12 a mais', 'sobe', 'ok')}
  ${num('Aprovados', 51, '8 a mais', 'sobe', 'ok')}
  ${num('Prazo médio', '34 dias', '5 a mais', 'sobe', 'erro')}
  ${num('Sessões', 22, 'Igual ao anterior', 'igual', 'info')}
</div>
<div class="pp-l-dois">
  <div class="pp-cartao">${G('linha', 'Projetos por mês', { rotulos: meses, series: [{ nome: 'Apresentados', valores: [9, 14, 17, 12, 18, 16] }, { nome: 'Aprovados', valores: [5, 8, 9, 7, 12, 10] }] })}</div>
  <div class="pp-cartao">${G('rosca', 'Projetos por tema', { rotulos: ['Educação', 'Obras', 'Saúde', 'Outros'], series: [{ nome: 'Projetos', valores: [28, 24, 19, 15] }], total: 'projetos' })}</div>
</div>
${tabela('l-camadas-t', PROJ.slice(0, 4))}
</div></div>` },
{ id: 'l-analitico', k: 'L27', g: 'Dashboards', n: 'Analítico com filtros', b: 'layout dashboard filtros investigação análise', d: 'Os filtros mudam os números e os gráficos sem mover as folhas.', a: ['dados'], js: 1, l: 1, h: `
<div class="pp-l" id="l-an"><div class="pp-l-folga pp-l-pilha">
<h2>Atendimentos</h2>
<div class="pp-l-linha">
  <div class="pp-segmentado" role="radiogroup" aria-label="Período"><label><input type="radio" name="l-an-p" value="3"> 3 meses</label><label><input type="radio" name="l-an-p" value="6" checked> 6 meses</label></div>
  <label class="pp-campo" style="width:220px"><span class="pp-oculto">Canal</span><span class="pp-selecao"><select class="pp-entrada"><option value="todos">Todos os canais</option><option>Balcão</option><option>Telefone</option><option>Site</option></select></span></label>
</div>
<div class="pp-l-numeros"><div class="pp-indicador"><span>Total</span><strong data-n="total"></strong></div><div class="pp-indicador"><span>Média por mês</span><strong data-n="media"></strong></div><div class="pp-indicador"><span>Maior mês</span><strong data-n="maior"></strong></div></div>
<div class="pp-l-dois pp-igual">
  <div class="pp-cartao">${G('linha', 'Atendimentos por mês', { rotulos: meses, series: [{ nome: 'Balcão', valores: [120, 98, 134, 110, 126, 141] }, { nome: 'Telefone', valores: [80, 92, 75, 88, 70, 64] }, { nome: 'Site', valores: [40, 58, 71, 90, 112, 138] }] })}</div>
  <div class="pp-cartao">${G('barras', 'Atendimentos por canal', { rotulos: ['Balcão', 'Telefone', 'Site'], series: [{ nome: 'Atendimentos', valores: [729, 469, 509] }] })}</div>
</div></div></div>
<script>{
  const raiz = document.querySelector('#l-an'), meses = ['Jan', 'Fev', 'Mar', 'Abr', 'Mai', 'Jun'];
  const dados = { 'Balcão': [120, 98, 134, 110, 126, 141], 'Telefone': [80, 92, 75, 88, 70, 64], 'Site': [40, 58, 71, 90, 112, 138] };
  const soma = v => v.reduce((a, b) => a + b, 0), [linha, barras] = raiz.querySelectorAll('.pp-grafico');
  const mostra = () => {
    const n = +raiz.querySelector('[type=radio]:checked').value, canal = raiz.querySelector('select').value;
    const usados = Object.entries(dados).filter(([c]) => canal === 'todos' || c === canal).map(([nome, v]) => ({ nome, valores: v.slice(-n) }));
    const rotulos = meses.slice(-n), porMes = rotulos.map((_, i) => soma(usados.map(u => u.valores[i]))), total = soma(porMes);
    const poe = (k, v) => raiz.querySelector('[data-n=' + k + ']').textContent = v;
    poe('total', total.toLocaleString('pt-BR')); poe('media', Math.round(total / n).toLocaleString('pt-BR')); poe('maior', rotulos[porMes.indexOf(Math.max(...porMes))]);
    PaperUI.grafico(linha, { rotulos, series: usados });
    PaperUI.grafico(barras, { rotulos: usados.map(u => u.nome), series: [{ nome: 'Atendimentos', valores: usados.map(u => soma(u.valores)) }] });
  };
  raiz.addEventListener('change', mostra); requestAnimationFrame(mostra);
}</script>` },
{ id: 'l-dia', k: 'L36', g: 'Dashboards', n: 'Meu dia', b: 'layout página inicial tarefas agenda home pessoal', d: 'Mesa de trabalho: pendências, compromissos, avisos e atalhos.', a: ['acoes', 'dados'], js: 1, l: 1, h: `
<div class="pp-l"><div class="pp-l-folga pp-l-pilha">
<div class="pp-l-linha"><div><h2>Bom dia, Clara</h2><p class="pp-suave">Três documentos esperam a sua assinatura.</p></div><button class="pp-botao pp-cor">Assinar agora</button></div>
<div class="pp-l-dois" style="--pp-l-lado:38%">
  <div class="pp-l-pilha">
    ${painel('Para fazer', `<ul class="pp-tarefas">${['Revisar a pauta de terça', 'Responder ao ofício 118', 'Publicar a ata', 'Conferir o parecer 23'].map((t, i) => `<li><label class="pp-opcao"><input class="pp-caixa pp-tarefa" type="checkbox"${i === 2 ? ' checked' : ''}><span>${t}</span></label></li>`).join('')}</ul>`)}
    <div class="pp-l-cartoes" style="--pp-l-min:150px"><a class="pp-cartao" href="#o"><h3>Ofício</h3><p>Novo a partir do modelo</p></a><a class="pp-cartao" href="#r"><h3>Ata</h3><p>Continuar o rascunho</p></a><a class="pp-cartao" href="#b"><h3>Leis</h3><p>Buscar no acervo</p></a></div>
  </div>
  <div class="pp-l-pilha">
    ${painel('Agenda', '<div class="pp-agenda"><section><header><b>8</b>ter</header><ul><li><time>10:00</time><strong>Reunião de pauta</strong></li><li style="--c:var(--pp-g2)"><time>19:00</time><strong>Sessão ordinária</strong></li></ul></section><section><header><b>10</b>qui</header><ul><li style="--c:var(--pp-g3)"><time>14:00</time><strong>Audiência pública</strong></li></ul></section></div>')}
    <aside class="pp-destaque"><h4>Prazo amanhã</h4><p>A prestação de contas do mês precisa ser enviada até as 18h.</p></aside>
  </div>
</div></div></div>` },
{ id: 'l-relatorio', k: 'L40', g: 'Sistemas', n: 'Filtros e tabela', b: 'layout lista relatório registros busca crud', d: 'Procurar, filtrar e abrir. No celular, cada linha vira uma ficha.', a: ['dados', 'estrutura'], js: 1, l: 1, h: `
<div class="pp-l"><div class="pp-l-folga pp-l-pilha">
<div class="pp-l-linha"><h2>Projetos e requerimentos</h2><button class="pp-botao pp-cor">Novo registro</button></div>
<div class="pp-l-pilha" data-pp-l-filtra="#l-rel-t" data-vazio="#l-rel-v">
  <div class="pp-l-linha">
    <label class="pp-busca"><span class="pp-oculto">Buscar</span><input class="pp-entrada" type="search" placeholder="Número, assunto ou autoria"><button type="button" data-pp-limpa aria-label="Limpar busca"></button></label>
    <label class="pp-campo" style="width:220px"><span class="pp-oculto">Situação</span><span class="pp-selecao"><select class="pp-entrada" name="situacao"><option value="">Todas as situações</option><option value="analise">Em análise</option><option value="espera">Aguarda resposta</option><option value="aprovado">Aprovado</option></select></span></label>
  </div>
  <p class="pp-suave" role="status" data-pp-l-conta></p>
</div>
${tabela('l-rel-t', PROJ)}
<div class="pp-vazio" id="l-rel-v" hidden><h4>Nada encontrado</h4><p>Tente outra palavra ou outra situação.</p></div>
</div></div>` },
{ id: 'l-lista-detalhe', k: 'L39', g: 'Sistemas', n: 'Lista e detalhe', b: 'layout master detail mensagens protocolo caixa de entrada', d: 'A lista continua à vista. No celular, aparece uma folha por vez, com botão de voltar.', a: ['dados'], js: 1, l: 1, h: `
<div class="pp-l"><div class="pp-l-folga pp-l-pilha"><h2>Protocolo</h2>
<div class="pp-l-par">
  <nav class="pp-l-lista" aria-label="Mensagens"><ul class="pp-l-itens">
${[['Carlos Nunes', '9:40', 'Uso da tribuna livre'], ['Escola Aurora', 'ontem', 'Visita guiada em março'], ['Lia Prado', '12 dez', 'Cópia da lei da feira']].map((m, i) => `    <li><button data-pp-l-abre="#l-ld-${i}"${i ? '' : ' aria-current="true"'}><strong>${m[0]}</strong><small>${m[1]}</small><span>${m[2]}</span></button></li>`).join('\n')}
  </ul></nav>
  <div class="pp-l-detalhe">
${[['Carlos Nunes', 'Uso da tribuna livre', 'Gostaria de falar por cinco minutos na próxima sessão sobre a coleta de recicláveis no bairro.', 'Tribuna', 'Aguarda resposta', 'atencao'], ['Escola Aurora', 'Visita guiada em março', 'Somos 32 alunos do quinto ano e queremos conhecer o plenário em uma manhã de março.', 'Visita', 'Marcada', 'ok'], ['Lia Prado', 'Cópia da lei da feira', 'Preciso da versão atual da lei que organiza a feira de domingo.', 'Certidão', 'Em análise', 'info']].map((m, i) => `    <article class="pp-painel" id="l-ld-${i}"${i ? ' hidden' : ''}><header><h3>${m[1]}</h3><span class="pp-selo" data-tipo="${m[5]}">${m[4]}</span></header><div class="pp-l-pilha"><button class="pp-botao pp-pequeno" style="justify-self:start" data-pp-l-volta>Voltar à lista</button><p>${m[2]}</p><dl class="pp-detalhes"><dt>De</dt><dd>${m[0]}</dd><dt>Assunto</dt><dd>${m[3]}</dd></dl></div><footer><button class="pp-botao pp-pequeno">Encaminhar</button><button class="pp-botao pp-pequeno pp-cor">Responder</button></footer></article>`).join('\n')}
  </div>
</div></div></div>` },
{ id: 'l-processo', k: 'L49', g: 'Sistemas', n: 'Processo com andamento', b: 'layout projeto de lei tramitação protocolo chamado linha do tempo', d: 'O texto, os dados e o caminho percorrido, com a etapa atual em destaque.', a: ['dados', 'estrutura'], js: 1, l: 1, h: `
<div class="pp-l"><div class="pp-l-folga pp-l-pilha">
<nav class="pp-migalhas" aria-label="Você está em"><ol><li><a href="#projetos">Projetos</a></li><li aria-current="page">PL 14/2026</li></ol></nav>
<div class="pp-l-linha"><div><h2>Horta em escolas municipais</h2><p class="pp-suave">PL 14/2026, de Ana Lima</p></div><span class="pp-carimbo" style="--c:var(--pp-cor)">Em comissão</span></div>
<div class="pp-l-dois" style="--pp-l-lado:330px">
  <div class="pp-l-pilha">
    <article class="pp-l-folha"><div class="pp-l-texto"><p><strong>Art. 1º</strong> Fica criado o programa de hortas nas escolas da rede municipal.</p><p><strong>Art. 2º</strong> Cada escola define o espaço e as espécies cultivadas.</p><p><strong>Art. 3º</strong> A colheita é destinada à merenda escolar.</p></div></article>
    ${painel('Anexos', '<ul style="margin:0;padding-left:20px;line-height:2"><li><a href="#j" style="color:var(--pp-cor)">Justificativa.pdf</a></li><li><a href="#p" style="color:var(--pp-cor)">Parecer jurídico.pdf</a></li></ul>')}
  </div>
  <aside class="pp-l-pilha">
    ${painel('Andamento', '<ol class="pp-tempo"><li><strong>Protocolado</strong><small>2 de dezembro, 9h</small></li><li><strong>Lido em sessão</strong><small>8 de dezembro</small></li><li data-agora aria-current="step"><strong>Na comissão de educação</strong><small>prazo até 22 de dezembro</small></li><li data-falta><strong>Votação</strong></li><li data-falta><strong>Sanção</strong></li></ol>')}
    ${painel('Dados', '<dl class="pp-detalhes"><dt>Regime</dt><dd>Ordinário</dd><dt>Relatoria</dt><dd>Marta Sá</dd><dt>Votos</dt><dd>Maioria simples</dd></dl>')}
  </aside>
</div></div></div>` },
{ id: 'l-assistente', k: 'L53', g: 'Sistemas', n: 'Assistente em etapas', b: 'layout wizard passo a passo formulário cadastro', d: 'Uma etapa por folha, com revisão antes de enviar.', a: ['acoes', 'dados'], js: 1, l: 1, h: `
<div class="pp-l"><div class="pp-l-folga pp-l-pilha" style="max-width:720px"><h2>Pedir uma visita guiada</h2>
<div class="pp-assistente pp-l-pilha" id="l-as">
  <ol class="pp-etapas"><li>Escola</li><li>Data</li><li>Revisão</li></ol>
  <div class="pp-l-folha pp-l-pilha" data-passo><h3>Quem vem visitar</h3><label class="pp-campo"><span>Nome da escola</span><input class="pp-entrada" name="escola" value="Escola Aurora"></label><div class="pp-campo"><label for="l-as-n">Número de alunos</label><div class="pp-numero"><button type="button" class="pp-botao" data-pp-passo="-1" aria-label="Diminuir">−</button><input id="l-as-n" name="alunos" type="number" inputmode="numeric" min="1" max="200" value="32"><button type="button" class="pp-botao" data-pp-passo="1" aria-label="Aumentar">+</button></div></div></div>
  <div class="pp-l-folha pp-l-pilha" data-passo hidden><h3>Quando</h3><div class="pp-campo" role="group" aria-label="Dia"><span>Dia</span><div class="pp-calendario"><input type="hidden" name="dia" value="2027-03-10"></div></div><div class="pp-segmentado" role="radiogroup" aria-label="Período"><label><input type="radio" name="periodo" value="Manhã" checked>Manhã</label><label><input type="radio" name="periodo" value="Tarde">Tarde</label></div></div>
  <div class="pp-l-folha pp-l-pilha" data-passo hidden><h3>Confira antes de enviar</h3><dl class="pp-detalhes"><dt>Escola</dt><dd data-r="escola"></dd><dt>Alunos</dt><dd data-r="alunos"></dd><dt>Dia</dt><dd data-r="dia"></dd><dt>Período</dt><dd data-r="periodo"></dd></dl></div>
  <div class="pp-l-linha"><button class="pp-botao" data-pp-vai="-1">Voltar</button><button class="pp-botao pp-cor" data-pp-vai="1">Continuar</button></div>
</div>
<div class="pp-sucesso" id="l-as-fim" role="status" hidden><i></i><h4>Pedido enviado</h4><p>A resposta chega em até três dias úteis.</p></div>
</div></div>
<script>{
  const a = document.querySelector('#l-as'), fim = document.querySelector('#l-as-fim');
  const resume = () => a.querySelectorAll('[data-r]').forEach(d => { const c = a.querySelector('[name=' + d.dataset.r + ']:checked') || a.querySelector('[name=' + d.dataset.r + ']'); d.textContent = c.name === 'dia' ? c.value.split('-').reverse().join('/') : c.value || 'Não informado'; });
  a.addEventListener('input', resume); a.addEventListener('change', resume); resume();
  a.addEventListener('pp-conclui', () => { a.hidden = true; fim.hidden = false; PaperUI.sucesso(fim); });
}</script>` },
{ id: 'l-versoes', k: 'L50', g: 'Sistemas', n: 'Comparação de versões', b: 'layout comparar diff substitutivo emenda original contrato', d: 'Duas folhas com os artigos alinhados. O que entrou vem marcado, e o que saiu vem riscado.', a: ['acoes', 'estrutura', 'papel'], js: 1, l: 1, h: `
<div class="pp-l" id="l-ve"><div class="pp-l-folga pp-l-pilha">
<div><p class="pp-suave">PL 14/2026, Horta em escolas municipais</p><h2>Original e substitutivo</h2></div>
<div class="pp-l-linha pp-l-fixa">
  <div class="pp-segmentado" role="radiogroup" aria-label="Versão à mostra"><label><input type="radio" name="l-ve-v" value="duas" checked>As duas</label><label><input type="radio" name="l-ve-v" value="antes">Original</label><label><input type="radio" name="l-ve-v" value="depois">Substitutivo</label></div>
  <div style="display:flex;align-items:center;gap:10px"><button type="button" class="pp-botao" data-vai="-1">Anterior</button><span role="status" style="min-width:66px;text-align:center">3 mudanças</span><button type="button" class="pp-botao" data-vai="1">Próxima</button></div>
</div>
<label class="pp-opcao"><input class="pp-chave" type="checkbox" role="switch"> Mostrar só o que mudou</label>
<ol class="pp-l-versoes" data-ver="duas">
${versoes}
</ol>
</div></div>
<script>{
  const raiz = document.querySelector('#l-ve'), lista = raiz.querySelector('.pp-l-versoes'), mudou = [...lista.querySelectorAll('[data-mudou]')]; let k = -1;
  raiz.addEventListener('change', () => { lista.dataset.ver = raiz.querySelector('[type=radio]:checked').value; lista.toggleAttribute('data-so', raiz.querySelector('.pp-chave').checked); });
  raiz.addEventListener('click', e => {
    const b = e.target.closest('[data-vai]'); if (!b) return;
    k = k < 0 && b.dataset.vai < 0 ? mudou.length - 1 : (k + +b.dataset.vai + mudou.length) % mudou.length;
    mudou.forEach((li, i) => li.toggleAttribute('data-atual', i === k));
    raiz.querySelector('[role=status]').textContent = (k + 1) + ' de ' + mudou.length;
    mudou[k].scrollIntoView({ block: 'center', behavior: matchMedia('(prefers-reduced-motion:reduce)').matches ? 'auto' : 'smooth' });
  });
}</script>` },
{ id: 'l-heroi', k: 'L73', g: 'Sites', n: 'Abertura com destaque', b: 'layout hero landing página inicial site apresentação', d: 'Diz o que é e o que fazer, e mostra que há mais abaixo.', a: ['estrutura'], js: 1, l: 1, h: `
<div class="pp-l">
<header class="pp-topo pp-l-topo"><strong>Oficina Vinco</strong><nav aria-label="Principal"><a href="#c">Cursos</a><a href="#a">Agenda</a><a href="#o">Contato</a></nav></header>
<main class="pp-l-folga pp-l-pilha" style="--pp-l-vao:28px">
  <section class="pp-abertura"><h2>Papel que vira página</h2><p>Oficinas de encadernação aos sábados, para quem nunca costurou um caderno.</p><button class="pp-botao pp-cor">Reservar lugar</button><svg viewBox="0 0 800 200" preserveAspectRatio="none" aria-hidden="true"><path fill="#6f9be0" style="--f:14" d="M-40 110Q120 40 270 95t290-20 280 30v120H-40z"/><path fill="#4673c4" style="--f:26" d="M-40 145q140-50 300-5t260-30 320 30v90H-40z"/><path fill="#2a4fa3" style="--f:40" d="M-40 178q180-46 340-8t280-22 260 14v60H-40z"/></svg></section>
  <h2>Próximos cursos</h2>
  <div class="pp-l-cartoes">${noticia('Costura japonesa', 'Sábado, das 9h às 13h.', AZ)}${noticia('Caixas forradas', 'Dois encontros em março.', VE)}${noticia('Papel marmorizado', 'Para fazer em dupla.', LA)}</div>
  <blockquote class="pp-citacao"><p>Aprendi a costurar um caderno em uma tarde e já fiz seis para a família.</p><footer><span class="pp-avatar">CN</span><span>Carlos Nunes, personagem do exemplo</span></footer></blockquote>
</main>
<footer class="pp-rodape"><div><div><h4>Oficina</h4><a href="#s">Sobre</a><a href="#e">Endereço</a></div><div><h4>Ajuda</h4><a href="#p">Perguntas</a><a href="#o">Contato</a></div></div><p>Site fictício, só para o exemplo.</p></footer>
</div>` },
{ id: 'l-portal', k: 'L97', g: 'Sites', n: 'Portal institucional', b: 'layout câmara prefeitura governo transparência serviços notícias', d: 'Serviços antes das notícias, com agenda e acesso à informação ao lado.', a: ['estrutura', 'dados'], js: 1, l: 1, h: `
<div class="pp-l">
<header class="pp-topo pp-l-topo"><strong>Câmara de Vila Serena</strong><nav aria-label="Principal"><a href="#c">A Câmara</a><a href="#l">Leis</a><a href="#s">Sessões</a><a href="#t">Transparência</a></nav></header>
<main class="pp-l-folga pp-l-pilha">
  <div class="pp-l-linha"><h2>Como podemos ajudar?</h2><label class="pp-busca"><span class="pp-oculto">Buscar no portal</span><input class="pp-entrada" type="search" placeholder="Lei, serviço ou vereador"><button type="button" data-pp-limpa aria-label="Limpar busca"></button></label></div>
  <nav class="pp-l-cartoes" style="--pp-l-min:200px" aria-label="Serviços"><a class="pp-cartao" href="#1"><h3>Tribuna livre</h3><p>Inscreva-se para falar na sessão.</p></a><a class="pp-cartao" href="#2"><h3>Leis municipais</h3><p>Busque por número ou assunto.</p></a><a class="pp-cartao" href="#3"><h3>Transparência</h3><p>Despesas, contratos e salários.</p></a><a class="pp-cartao" href="#4"><h3>Ouvidoria</h3><p>Peça, sugira ou reclame.</p></a></nav>
  <div class="pp-l-dois" style="--pp-l-lado:340px">
    <section class="pp-l-pilha" aria-labelledby="l-po-n"><h3 id="l-po-n" style="font-size:24px">Notícias</h3><div class="pp-l-cartoes" style="--pp-l-min:230px">${noticia('Hortas chegam às escolas', 'Projeto segue para a comissão de educação.', VE)}${noticia('Audiência sobre a ponte', 'Encontro aberto na quinta, às 14h.', AZ)}</div></section>
    <aside class="pp-l-pilha">
      ${painel('Agenda', '<div class="pp-agenda"><section><header><b>8</b>ter</header><ul><li><time>19:00</time><strong>Sessão ordinária</strong></li></ul></section><section><header><b>10</b>qui</header><ul><li style="--c:var(--pp-g3)"><time>14:00</time><strong>Audiência pública</strong></li></ul></section></div>')}
      ${painel('Acesso à informação', '<p>Faça um pedido e acompanhe pelo número de protocolo.</p>')}
    </aside>
  </div>
</main>
<footer class="pp-rodape"><div><div><h4>Atendimento</h4><p>Segunda a sexta, das 8h às 17h</p></div><div><h4>Institucional</h4><a href="#v">Vereadores</a><a href="#co">Comissões</a></div><div><h4>Participe</h4><a href="#ou">Ouvidoria</a><a href="#tr">Tribuna livre</a></div></div><p>Portal fictício, só para o exemplo.</p></footer>
</div>` },
{ id: 'l-artigo', k: 'L93', g: 'Sites', n: 'Artigo', b: 'layout texto leitura blog notícia índice', d: 'Coluna de leitura com índice que acompanha e notas na margem.', a: ['estrutura', 'dados', 'papel'], js: 1, l: 1, h: `
<div class="pp-l"><div class="pp-l-folga"><div class="pp-l-tres">
<nav class="pp-l-preso" aria-label="Neste artigo"><ul class="pp-indice"><li><a href="#l-ar-1">A fibra</a></li><li><a href="#l-ar-2">O vinco</a></li><li><a href="#l-ar-3">A costura</a></li></ul></nav>
<article class="pp-l-folha"><div class="pp-l-texto">
  <h2>Por que o papel tem direção</h2>
  <p class="pp-suave">Leitura de quatro minutos</p>
  <h3 id="l-ar-1">A fibra</h3>
  <p>Na fabricação, as fibras se alinham no sentido em que a máquina corre. Por isso uma folha dobra fácil para um lado e resiste para o outro.</p>
  <p>Para descobrir a direção, <mark class="pp-marcado">curve a folha sem vincar</mark>: o lado que cede mais acompanha a fibra.</p>
  <h3 id="l-ar-2">O vinco</h3>
  <p>Dobrar no sentido da fibra dá um vinco limpo. Contra ela, a superfície racha e a cor se solta na linha da dobra.</p>
  <p>Em papéis grossos, marque o vinco com a dobradeira antes de dobrar. Uma passada firme basta.</p>
  <h3 id="l-ar-3">A costura</h3>
  <p>Num caderno, a fibra deve correr paralela à lombada. As páginas caem abertas, e a cola não ondula o miolo.</p>
  <p>Se o livro insiste em fechar sozinho, é provável que o papel esteja na direção errada.</p>
</div></article>
<aside class="pp-l-pilha"><aside class="pp-destaque"><h4>Teste rápido</h4><p>Rasgue uma tira de jornal. O rasgo reto segue a fibra.</p></aside><p class="pp-suave" style="font-family:var(--pp-fonte-mao)">Papel feito à mão quase não tem direção, porque as fibras caem embaralhadas.</p></aside>
</div></div></div>` },
{ id: 'l-lei', k: 'L96', g: 'Sites', n: 'Texto legal', b: 'layout lei resolução regimento edital norma artigos', d: 'Lei com índice, cópia de cada artigo e redação original para conferir.', a: ['acoes', 'estrutura', 'dados', 'papel'], js: 1, l: 1, h: `
<div class="pp-l" id="l-lei"><div class="pp-l-folga pp-l-pilha">
<header class="pp-l-pilha" style="--pp-l-vao:12px"><nav class="pp-migalhas" aria-label="Você está em"><ol><li><a href="#leis">Leis</a></li><li aria-current="page">Lei 214/2019</li></ol></nav>
  <h2>Lei 214, de 5 de março de 2019</h2><p style="max-width:62ch">Cria o cadastro de árvores da cidade e define regras para poda e plantio.</p>
  <div class="pp-l-linha"><span class="pp-selo" data-tipo="ok">Em vigor, com alterações</span><label class="pp-opcao"><input class="pp-chave" type="checkbox" role="switch"> Mostrar a redação original</label></div></header>
<div class="pp-l-tres">
<div class="pp-l-preso">${recolhe('Índice', '<ul class="pp-indice" aria-label="Índice"><li><a href="#l-lei-c1">Cadastro</a></li><li><a href="#l-lei-c2">Poda e plantio</a></li><li><a href="#l-lei-c3">Disposições finais</a></li></ul>')}</div>
<article class="pp-l-folha"><div class="pp-l-texto">
  <h3 id="l-lei-c1" style="margin-top:0">Capítulo I. Cadastro</h3>
${artigo(1, 'Art. 1º Fica criado o cadastro municipal de árvores, com espécie, idade estimada e local de cada uma.')}
${artigo(2, 'Art. 2º O cadastro será público e atualizado <mark class="pp-marcado">a cada seis meses</mark>.', 'Art. 2º O cadastro será público e atualizado uma vez por ano.')}
  <h3 id="l-lei-c2">Capítulo II. Poda e plantio</h3>
${artigo(3, 'Art. 3º A poda depende de laudo assinado por profissional habilitado.')}
${artigo(4, 'Art. 4º Para cada árvore retirada serão plantadas <mark class="pp-marcado">três mudas</mark> no mesmo bairro.', 'Art. 4º Para cada árvore retirada será plantada uma muda.')}
${artigo(5, 'Art. 5º (Revogado pela Lei 240/2023.)', 'Art. 5º O morador poderá podar árvores da calçada por conta própria.')}
  <h3 id="l-lei-c3">Capítulo III. Disposições finais</h3>
${artigo(6, 'Art. 6º O Executivo regulamentará esta lei em noventa dias.')}
${artigo(7, 'Art. 7º Esta lei entra em vigor na data de sua publicação.')}
</div></article>
<aside class="pp-l-pilha">
  ${painel('Alterações', '<ol class="pp-tempo"><li><strong>Lei 240/2023</strong><small>revoga o art. 5º</small></li><li><strong>Lei 231/2022</strong><small>muda os arts. 2º e 4º</small></li><li><strong>Publicação</strong><small>5 de março de 2019</small></li></ol>')}
  ${painel('Ficha', '<dl class="pp-detalhes"><dt>Autoria</dt><dd>Ana Lima</dd><dt>Projeto</dt><dd>PL 3/2019</dd><dt>Assunto</dt><dd>Meio ambiente</dd></dl>')}
</aside>
</div></div></div>
<script>{ const raiz = document.querySelector('#l-lei'); raiz.querySelector('.pp-chave').addEventListener('change', e => raiz.toggleAttribute('data-antigas', e.target.checked)); }</script>` },
{ id: 'l-transparencia', k: 'L100', g: 'Sites', n: 'Transparência', b: 'layout prestação de contas dados abertos despesas contratos câmara', d: 'Resumo em linguagem simples, contas por área e arquivos para baixar.', a: ['dados'], js: 1, l: 1, h: `
<div class="pp-l" id="l-tr"><div class="pp-l-folga pp-l-pilha">
<div class="pp-l-linha"><h2>Para onde vai o dinheiro</h2><div class="pp-segmentado" role="radiogroup" aria-label="Ano"><label><input type="radio" name="l-tr-a" value="2025">2025</label><label><input type="radio" name="l-tr-a" value="2026" checked>2026</label></div></div>
<p style="max-width:62ch;font-size:19px" data-n="frase" role="status"></p>
<div class="pp-l-numeros"><div class="pp-indicador"><span>Previsto, em reais</span><strong data-n="previsto"></strong></div><div class="pp-indicador"><span>Pago, em reais</span><strong data-n="pago"></strong></div><div class="pp-indicador"><span>Contratos em vigor</span><strong data-n="contratos"></strong></div></div>
<div class="pp-l-dois pp-igual">
  <div class="pp-cartao">${G('barras', 'Pago por área, em mil reais', { rotulos: ['Pessoal', 'Serviços', 'Obras', 'Materiais'], series: [{ nome: 'Pago', valores: [2480, 610, 240, 130] }] })}</div>
  <div class="pp-tabela pp-l-fichas pp-l-caixa"><table><thead><tr><th>Área</th><th>Previsto</th><th>Pago</th></tr></thead><tbody></tbody><tfoot></tfoot></table></div>
</div>
<section class="pp-l-pilha" id="l-tr-arq" aria-labelledby="l-tr-t"><h3 id="l-tr-t" style="font-size:24px">Arquivos</h3>
<div class="pp-l-linha" data-pp-l-filtra="#l-tr-l" data-vazio="#l-tr-v">
  <label class="pp-busca"><span class="pp-oculto">Buscar arquivo</span><input class="pp-entrada" type="search" placeholder="Nome do arquivo"><button type="button" data-pp-limpa aria-label="Limpar busca"></button></label>
  <span data-pp-l-conta role="status"></span>
  <div class="pp-fila" role="radiogroup" aria-label="Tema" style="flex-basis:100%">${[['', 'Todos'], ['despesas', 'Despesas'], ['contratos', 'Contratos'], ['pessoal', 'Pessoal'], ['atas', 'Atas']].map(([v, t]) => `<label class="pp-chip"><input type="radio" name="tema" value="${v}"${v ? '' : ' checked'}>${t}</label>`).join('')}</div>
</div>
<div class="pp-tabela pp-l-fichas pp-l-arquivos" id="l-tr-l"><table><thead><tr><th>Arquivo</th><th>Formato</th><th><span class="pp-oculto">Ação</span></th></tr></thead><tbody>
${ARQ.map(a => `<tr data-pp-l-item data-tema="${a[1]}"><td>${a[0]}</td><td>${a[2]}</td><td><button type="button" class="pp-botao" aria-label="Baixar ${a[0]}">Baixar</button></td></tr>`).join('\n')}
</tbody></table></div>
<div class="pp-vazio" id="l-tr-v" hidden><h4>Nenhum arquivo com esse nome</h4><p>Tente outra palavra ou escolha outro tema.</p></div></section>
</div></div>
<script>{
  const raiz = document.querySelector('#l-tr'), areas = ['Pessoal', 'Serviços', 'Obras', 'Materiais'];
  // em mil reais: previsto e pago de cada área
  const anos = { 2025: { previsto: [2500, 640, 300, 160], pago: [2460, 580, 295, 142], contratos: 17 }, 2026: { previsto: [2700, 720, 420, 180], pago: [2480, 610, 240, 130], contratos: 21 } };
  const soma = v => v.reduce((a, b) => a + b, 0), mil = v => 'R$ ' + v.toLocaleString('pt-BR') + ' mil', mi = v => (v / 1000).toLocaleString('pt-BR', { maximumFractionDigits: 2 }) + ' mi';
  const linha = (n, a, b) => '<tr><td>' + n + '</td><td data-rotulo="Previsto">' + mil(a) + '</td><td data-rotulo="Pago">' + mil(b) + '</td></tr>';
  const mostra = () => {
    const ano = raiz.querySelector('[name=l-tr-a]:checked').value, d = anos[ano], p = soma(d.previsto), g = soma(d.pago), poe = (k, v) => raiz.querySelector('[data-n=' + k + ']').textContent = v;
    poe('previsto', mi(p)); poe('pago', mi(g)); poe('contratos', d.contratos);
    poe('frase', 'Em ' + ano + ', de cada R$ 100 previstos, R$ ' + Math.round(g / p * 100) + ' foram pagos. A maior parte foi para pessoal.');
    raiz.querySelector('.pp-l-caixa tbody').innerHTML = areas.map((n, i) => linha(n, d.previsto[i], d.pago[i])).join(''); raiz.querySelector('.pp-l-caixa tfoot').innerHTML = linha('Total', p, g);
    PaperUI.grafico(raiz.querySelector('.pp-grafico'), { rotulos: areas, series: [{ nome: 'Pago', valores: d.pago }] });
  };
  raiz.querySelector('[aria-label=Ano]').addEventListener('change', mostra); requestAnimationFrame(mostra);
  raiz.querySelector('#l-tr-l').addEventListener('click', e => { const b = e.target.closest('button'); if (b) PaperUI.aviso('Exemplo: aqui começaria o download.'); });
}</script>` },
{ id: 'l-agenda', k: 'L102', g: 'Sites', n: 'Agenda e eventos', b: 'layout calendário sessões audiências cursos inscrição', d: 'O calendário marca os dias com evento e filtra a lista ao lado.', a: ['dados'], js: 1, l: 1, h: `
<div class="pp-l" id="l-ag"><div class="pp-l-folga pp-l-pilha">
<h2>Agenda da Câmara</h2>
<div class="pp-bilhete" style="max-width:640px"><div><span class="pp-suave">Aberta ao público</span><br><strong style="font-size:20px">Audiência sobre a ponte do Sul</strong><br>Quinta, 11 de março, 14h, no plenário</div><button type="button" class="pp-canhoto" data-pp-alterna aria-pressed="false">Quero ir</button></div>
<div class="pp-l-dois pp-esquerda" style="--pp-l-lado:336px" data-pp-l-filtra="#l-ag-l" data-vazio="#l-ag-v">
  <div class="pp-l-preso">${recolhe('Escolher um dia', '<div><div class="pp-calendario" data-pp-l-dias="#l-ag-l"><input type="hidden" name="dia" value="2027-03-11"></div></div>')}</div>
  <section class="pp-l-pilha" aria-label="Eventos">
    <div class="pp-fila" role="radiogroup" aria-label="Tipo">${[['', 'Tudo'], ['sessao', 'Sessões'], ['audiencia', 'Audiências'], ['reuniao', 'Reuniões']].map(([v, t]) => `<label class="pp-chip"><input type="radio" name="tipo" value="${v}"${v ? '' : ' checked'}>${t}</label>`).join('')}</div>
    <div class="pp-l-linha" style="min-height:44px"><strong data-pp-l-conta role="status"></strong><button type="button" class="pp-botao" data-todos hidden>Ver todos os dias</button></div>
    <div class="pp-agenda" id="l-ag-l">
${agenda}
    </div>
    <div class="pp-vazio" id="l-ag-v" hidden><h4>Nada marcado aqui</h4><p>Escolha outro dia ou outro tipo de evento.</p></div>
  </section>
</div></div></div>
<script>{
  const raiz = document.querySelector('#l-ag'), cal = raiz.querySelector('.pp-calendario'), todos = raiz.querySelector('[data-todos]'), ir = raiz.querySelector('.pp-canhoto');
  // o valor inicial só escolhe o mês à mostra; sem dia marcado, a lista vem inteira
  const limpa = () => { const c = cal.querySelector('input'); c.value = ''; cal.ppAtualiza?.(); c.dispatchEvent(new Event('change', { bubbles: true })); };
  requestAnimationFrame(limpa); todos.addEventListener('click', () => { limpa(); raiz.querySelector('[name=tipo]:checked').focus(); });
  raiz.addEventListener('change', () => todos.hidden = !cal.querySelector('input').value);
  ir.addEventListener('pp-alterna', e => { const v = e.detail.ativo; ir.textContent = v ? 'Inscrito' : 'Quero ir'; PaperUI.aviso(v ? 'Lugar guardado para o dia 11.' : 'Inscrição cancelada.', { tipo: v ? 'ok' : 'info' }); });
}</script>` },
{ id: 'l-servico', k: 'L98', g: 'Sites', n: 'Página de serviço', b: 'layout pedido certidão tribuna livre passos prazo documentos', d: 'Explica o pedido, mostra prazo e documentos e deixa começar logo no alto.', a: ['estrutura', 'dados'], js: 1, l: 1, h: `
<div class="pp-l" id="l-se"><div class="pp-l-folga pp-l-pilha">
<nav class="pp-migalhas" aria-label="Você está em"><ol><li><a href="#servicos">Serviços</a></li><li aria-current="page">Tribuna livre</li></ol></nav>
<div class="pp-l-pilha" style="--pp-l-vao:14px;justify-items:start"><h2>Falar na tribuna livre</h2><p style="max-width:58ch;font-size:19px">Qualquer morador pode falar por cinco minutos no começo da sessão. O pedido é gratuito e leva dois minutos.</p><button type="button" class="pp-botao pp-cor pp-grande" data-pp-abre="#l-se-d">Fazer o pedido</button></div>
<div class="pp-l-dois" style="--pp-l-lado:330px">
  <div class="pp-l-pilha">
    ${painel('Como funciona', `<ol class="pp-tempo">${etapa('Você faz o pedido', 'até segunda, às 17h')}${etapa('A Câmara confirma', 'por e-mail, em um dia útil')}${etapa('Você fala na sessão', 'terça, às 19h, no plenário')}</ol>`)}
    ${painel('Separe antes de começar', '<div class="pp-l-pilha" style="--pp-l-vao:4px" data-lista><label class="pp-opcao"><input class="pp-caixa" type="checkbox"> Documento com foto</label><label class="pp-opcao"><input class="pp-caixa" type="checkbox"> Comprovante de endereço</label><label class="pp-opcao"><input class="pp-caixa" type="checkbox"> Assunto em uma frase</label></div>', '<span data-conta role="status">0 de 3</span>')}
    <div class="pp-sanfona"><div class="pp-ficha"><button type="button" aria-expanded="false">Posso levar imagens?</button><div class="pp-fole"><div><p>Sim. Envie até a véspera, para o telão.</p></div></div></div><div class="pp-ficha"><button type="button" aria-expanded="false">E se eu não puder ir?</button><div class="pp-fole"><div><p>Avise até o meio-dia, e o pedido passa para a sessão seguinte.</p></div></div></div></div>
  </div>
  <aside class="pp-l-pilha">
    ${painel('Em resumo', '<dl class="pp-detalhes"><dt>Prazo</dt><dd>1 dia útil</dd><dt>Custo</dt><dd>Gratuito</dd><dt>Quem pode</dt><dd>Moradores</dd></dl>')}
    <aside class="pp-destaque"><h4>Prefere vir aqui?</h4><p>O balcão atende de segunda a sexta, das 8h às 17h.</p></aside>
  </aside>
</div>
<dialog class="pp-modal" id="l-se-d" aria-labelledby="l-se-t"><form class="pp-l-pilha" novalidate>
  <h2 id="l-se-t">Pedido de fala</h2>
  <div class="pp-campo"><label for="l-se-n">Seu nome</label><input class="pp-entrada" id="l-se-n" autocomplete="off"><p class="pp-ajuda pp-ruim" hidden>Escreva o seu nome.</p></div>
  <div class="pp-campo"><label for="l-se-a">Assunto em uma frase</label><input class="pp-entrada" id="l-se-a" autocomplete="off"><p class="pp-ajuda pp-ruim" hidden>Conte o assunto da fala.</p></div>
  <div class="pp-acoes"><button type="button" class="pp-botao" data-pp-fecha>Cancelar</button><button class="pp-botao pp-cor">Enviar pedido</button></div></form></dialog>
</div></div>
<script>{
  const raiz = document.querySelector('#l-se'), janela = raiz.querySelector('dialog'), caixas = [...raiz.querySelectorAll('[data-lista] input')];
  raiz.querySelector('[data-lista]').addEventListener('change', () => raiz.querySelector('[data-conta]').textContent = caixas.filter(c => c.checked).length + ' de ' + caixas.length);
  const confere = c => { const ruim = !c.value.trim(); c.setAttribute('aria-invalid', ruim); c.nextElementSibling.hidden = !ruim; return !ruim; };
  janela.addEventListener('input', e => e.target.ariaInvalid === 'true' && confere(e.target));
  janela.querySelector('form').addEventListener('submit', e => {
    e.preventDefault(); const campos = [...janela.querySelectorAll('input')], ruins = campos.filter(c => !confere(c));
    if (ruins.length) return ruins[0].focus();
    janela.close(); campos.forEach(c => c.value = ''); PaperUI.aviso('Pedido enviado. Protocolo 2026-118.', { tipo: 'ok' });
  });
}</script>` },
{ id: 'l-pessoas', k: 'L101', g: 'Sites', n: 'Vereadores e equipe', b: 'layout pessoas diretório parlamentares contato comissão time', d: 'Pessoas por comissão, com busca e contato que abre no próprio cartão.', a: [], js: 1, l: 1, h: `
<div class="pp-l" id="l-pe"><div class="pp-l-folga pp-l-pilha">
<div class="pp-l-linha"><h2>Vereadores</h2><span class="pp-suave">Legislatura de 2025 a 2028</span></div>
<div class="pp-l-linha" data-pp-l-filtra="#l-pe-l" data-vazio="#l-pe-v">
  <label class="pp-busca"><span class="pp-oculto">Buscar por nome</span><input class="pp-entrada" type="search" placeholder="Nome"><button type="button" data-pp-limpa aria-label="Limpar busca"></button></label>
  <span data-pp-l-conta role="status"></span>
  <div class="pp-fila" role="radiogroup" aria-label="Comissão" style="flex-basis:100%">${[['', 'Todas'], ['educacao', 'Educação'], ['obras', 'Obras'], ['orcamento', 'Orçamento']].map(([v, t]) => `<label class="pp-chip"><input type="radio" name="comissao" value="${v}"${v ? '' : ' checked'}>${t}</label>`).join('')}</div>
</div>
<ul class="pp-l-pessoas" id="l-pe-l">
${GENTE.map((p, i) => `  <li class="pp-l-pessoa" data-pp-l-item data-comissao="${p[2]}"><span class="pp-avatar pp-maior" style="--c:${p[4]}" aria-hidden="true">${p[1]}</span><div><h3>${p[0]}</h3><p>Comissão de ${p[3].toLowerCase()}</p>${p[5] ? `<span class="pp-selo" data-tipo="info">${p[5]}</span>` : ''}</div><button type="button" class="pp-botao pp-texto" aria-expanded="false" data-pp-expande aria-label="Contato de ${p[0]}">Contato</button><div class="pp-fole"><div><dl class="pp-detalhes"><dt>Gabinete</dt><dd>Sala ${11 + i}</dd><dt>Ramal</dt><dd>${201 + i}</dd></dl></div></div></li>`).join('\n')}
</ul>
<div class="pp-vazio" id="l-pe-v" hidden><h4>Ninguém com esse nome</h4><p>Tente só o primeiro nome ou veja todas as comissões.</p></div>
</div></div>` },
{ id: 'l-contato', k: 'L103', g: 'Sites', n: 'Contato e localização', b: 'layout fale conosco ouvidoria mapa horário telefone formulário protocolo', d: 'Canais no alto, formulário com protocolo e mapa com o caminho.', a: ['acoes', 'entrada', 'dados'], js: 1, l: 1, h: `
<div class="pp-l" id="l-co"><div class="pp-l-folga pp-l-pilha">
<div class="pp-l-linha"><h2>Fale com a Câmara</h2><span class="pp-estado" data-aberto></span></div>
<div class="pp-l-cartoes pp-l-canais">
  <div class="pp-cartao"><h3>Telefone</h3><p>(00) 3333-0101</p><button type="button" class="pp-botao pp-copiar" data-pp-copia="(00) 3333-0101" aria-label="Copiar telefone"><i></i><span data-rotulo>Copiar</span></button></div>
  <div class="pp-cartao"><h3>E-mail</h3><p>contato@exemplo.leg.br</p><button type="button" class="pp-botao pp-copiar" data-pp-copia="contato@exemplo.leg.br" aria-label="Copiar e-mail"><i></i><span data-rotulo>Copiar</span></button></div>
  <div class="pp-cartao"><h3>Endereço</h3><p>Praça da Figueira, 40</p><button type="button" class="pp-botao pp-copiar" data-pp-copia="Praça da Figueira, 40, Centro, Vila Serena" aria-label="Copiar endereço"><i></i><span data-rotulo>Copiar</span></button></div>
</div>
<div class="pp-l-dois" style="--pp-l-lado:42%">
  <section class="pp-l-folha"><form class="pp-l-pilha" novalidate><h3 style="font-size:24px">Mande uma mensagem</h3>
    <div class="pp-campo"><label for="l-co-n">Nome</label><input class="pp-entrada" id="l-co-n" required autocomplete="off"><p class="pp-ajuda pp-ruim" hidden>Escreva o seu nome.</p></div>
    <div class="pp-campo"><label for="l-co-a">Assunto</label><div class="pp-selecao"><select class="pp-entrada" id="l-co-a"><option>Dúvida</option><option>Sugestão</option><option>Reclamação</option><option>Acesso à informação</option></select></div></div>
    <div class="pp-campo"><label for="l-co-m">Mensagem</label><textarea class="pp-entrada" id="l-co-m" required></textarea><p class="pp-ajuda pp-ruim" hidden>Conte como podemos ajudar.</p><output class="pp-sobra" data-pp-conta="#l-co-m" data-max="300"></output></div>
    <div><button class="pp-botao pp-cor">Enviar mensagem</button></div></form>
    <div class="pp-sucesso" id="l-co-ok" role="status" tabindex="-1" hidden><i></i><h4>Mensagem enviada</h4><p>Protocolo 2026-204. A resposta chega em até cinco dias úteis.</p><button type="button" class="pp-botao" data-nova>Mandar outra</button></div>
  </section>
  <aside class="pp-l-pilha">
    <figure class="pp-l-mapa"><svg viewBox="0 0 400 260" role="img" aria-label="Mapa: a Câmara fica na Praça da Figueira, entre a rua do Rio e a avenida Central"><path fill="#e7efd8" d="M0 0h400v260H0z"/><path fill="#b9d3a2" d="M150 86h104v84H150z"/><path fill="none" stroke="#6f9be0" stroke-width="20" d="M-10 226q110-40 210-10t210-26"/><path fill="none" stroke="#fffdf8" stroke-width="15" d="M-10 72h420M126-10v280M276-10v280"/><path fill="none" stroke="#fffdf8" stroke-width="9" d="M-10 184h420M340-10v200"/><path fill="none" stroke="#c4552d" stroke-width="4" stroke-dasharray="9 7" d="M30 72h96v112h106"/><g fill="#33302b" font-size="13" font-weight="700"><text x="14" y="54">rua do Rio</text><text x="292" y="54">av. Central</text><text x="160" y="108">Praça da</text><text x="160" y="124">Figueira</text></g><path fill="#a82437" d="M234 176c-16-20-20-26-20-34a20 20 0 0 1 40 0c0 8-4 14-20 34z"/><circle cx="234" cy="142" r="7" fill="#fffdf8"/></svg><figcaption>A pé da rodoviária: seis minutos pela rua do Rio.</figcaption></figure>
    ${painel('Horários', '<dl class="pp-detalhes"><dt>Balcão</dt><dd>Segunda a sexta, 8h às 17h</dd><dt>Sessões</dt><dd>Terças, 19h</dd></dl>')}
  </aside>
</div></div></div>
<script>{
  const raiz = document.querySelector('#l-co'), form = raiz.querySelector('form'), ok = raiz.querySelector('#l-co-ok'), estado = raiz.querySelector('[data-aberto]');
  const h = new Date(), aberto = h.getDay() % 6 > 0 && h.getHours() >= 8 && h.getHours() < 17;
  estado.dataset.tipo = aberto ? 'ok' : 'fora'; estado.toggleAttribute('data-vivo', aberto); estado.textContent = aberto ? 'Aberto agora' : 'Fechado agora';
  const confere = c => { const ruim = !c.value.trim(); c.setAttribute('aria-invalid', ruim); c.nextElementSibling.hidden = !ruim; return !ruim; };
  form.addEventListener('input', e => e.target.ariaInvalid === 'true' && confere(e.target));
  form.addEventListener('submit', e => {
    e.preventDefault(); const ruins = [...form.querySelectorAll('[required]')].filter(c => !confere(c));
    if (ruins.length) return ruins[0].focus();
    form.hidden = true; ok.hidden = false; ok.focus(); PaperUI.sucesso(ok);
  });
  raiz.querySelector('[data-nova]').addEventListener('click', () => { form.querySelector('textarea').value = ''; form.querySelector('textarea').dispatchEvent(new Event('input', { bubbles: true })); ok.hidden = true; form.hidden = false; form.querySelector('textarea').focus(); });
}</script>` },
{ id: 'l-fila', k: 'L41', g: 'Sistemas', n: 'Fila de trabalho', b: 'layout worklist assinar aprovar pendências pilha despacho', d: 'Um documento por vez. Ao assinar, ele leva o carimbo e sai, e o próximo sobe.', a: ['dados'], js: 1, l: 1, h: `
<div class="pp-l" id="l-fi"><div class="pp-l-folga pp-l-pilha">
<div class="pp-l-linha"><h2>Para assinar</h2><strong role="status" data-conta></strong></div>
<div class="pp-l-dois" style="--pp-l-lado:320px">
  <div class="pp-l-monte">
${FILA.map((f, i) => `    <article class="pp-l-folha" data-doc="${i}" tabindex="-1" hidden><p class="pp-suave">${f[0]}, espera há ${f[3]}</p><h3>${f[1]}</h3><p>${f[2]}</p><span class="pp-carimbo" hidden></span></article>`).join('\n')}
    <div class="pp-sucesso" tabindex="-1" hidden><i></i><h4>Tudo assinado</h4><p>Nada mais espera por você hoje.</p><button type="button" class="pp-botao" data-recomeca>Recomeçar o exemplo</button></div>
    <div class="pp-l-linha" data-acoes><button type="button" class="pp-botao" data-faz="Devolvido">Devolver</button><button type="button" class="pp-botao pp-texto" data-faz="">Ver depois</button><button type="button" class="pp-botao pp-cor" data-faz="Assinado">Assinar</button></div>
  </div>
  <ol class="pp-l-itens" aria-label="Na fila">
${FILA.map((f, i) => `    <li><button type="button" data-doc="${i}"><strong>${f[0]}</strong><small>${f[3]}</small><span>${f[1]}</span></button></li>`).join('\n')}
  </ol>
</div></div></div>
<script>{
  const raiz = document.querySelector('#l-fi'), folhas = [...raiz.querySelectorAll('article')], itens = [...raiz.querySelectorAll('ol button')], fim = raiz.querySelector('.pp-sucesso');
  let fila = folhas.map((_, i) => i), ocupado = false;
  const mostra = foco => {
    folhas.forEach((f, i) => f.hidden = i !== fila[0]);
    itens.forEach((b, i) => { b.parentElement.hidden = !fila.includes(i); i === fila[0] ? b.setAttribute('aria-current', 'true') : b.removeAttribute('aria-current'); });
    fila.forEach(i => itens[i].closest('ol').append(itens[i].parentElement));
    raiz.querySelector('.pp-l-monte').dataset.resta = Math.min(fila.length, 3);
    raiz.querySelector('ol').hidden = raiz.querySelector('[data-acoes]').hidden = !fila.length; fim.hidden = !!fila.length;
    raiz.querySelector('[data-conta]').textContent = fila.length === 1 ? '1 documento' : fila.length + ' documentos';
    if (foco) (fila.length ? folhas[fila[0]] : fim).focus({ preventScroll: true });
    if (!fila.length) PaperUI.sucesso(fim);
  };
  const calmo = () => matchMedia('(prefers-reduced-motion:reduce)').matches, ritmo = () => +getComputedStyle(raiz).getPropertyValue('--pp-ritmo') || 1;
  const espera = ms => new Promise(r => setTimeout(r, calmo() ? 0 : ms * ritmo()));
  raiz.addEventListener('click', async e => {
    const b = e.target.closest('button'); if (!b || ocupado) return;
    if (b.dataset.doc) { fila = [+b.dataset.doc, ...fila.filter(i => i !== +b.dataset.doc)]; return mostra(true); }
    if ('recomeca' in b.dataset) { fila = folhas.map((_, i) => i); return mostra(true); }
    if (!('faz' in b.dataset)) return;
    const n = fila[0], folha = folhas[n], marca = folha.querySelector('.pp-carimbo'), faz = b.dataset.faz, antes = [...fila];
    ocupado = true;
    if (faz) { marca.textContent = faz; marca.style.setProperty('--c', faz === 'Assinado' ? 'var(--pp-ok)' : 'var(--pp-erro)'); marca.hidden = false; PaperUI.carimbar(marca); await espera(650); }
    folha.classList.add('pp-l-sai'); await espera(240); folha.classList.remove('pp-l-sai'); marca.hidden = true;
    fila = faz ? fila.slice(1) : [...fila.slice(1), n]; ocupado = false; mostra(true);
    if (faz) PaperUI.aviso(folha.querySelector('p').textContent.split(',')[0] + ': ' + faz.toLowerCase(), { tipo: 'ok', acao: 'Desfazer', aoAgir: () => { fila = [n, ...fila.filter(i => i !== n)]; mostra(true); } });
  });
  mostra();
}</script>` },
{ id: 'l-quadro', k: 'L61', g: 'Sistemas', n: 'Quadro por etapas', b: 'layout kanban tramitação colunas arrastar projetos', d: 'Projetos por fase. No celular aparece uma coluna por vez, com botões para mover.', a: ['estrutura'], js: 1, l: 1, h: `
<div class="pp-l" id="l-qu"><div class="pp-l-folga pp-l-pilha">
<div class="pp-l-linha"><h2>Tramitação</h2><div class="pp-fila" role="radiogroup" aria-label="Relatoria">${[['', 'Todos'], ['ana', 'Ana'], ['rui', 'Rui'], ['marta', 'Marta']].map(([v, t]) => `<label class="pp-chip"><input type="radio" name="l-qu-r" value="${v}"${v ? '' : ' checked'}>${t}</label>`).join('')}</div></div>
<div class="pp-l-estreita"><div class="pp-selecao"><select class="pp-entrada" aria-label="Fase à mostra">${QUADRO.map((c, i) => `<option value="${i}">${c[0]}</option>`).join('')}</select></div></div>
<div class="pp-quadro pp-l-quadro">
${QUADRO.map((c, i) => `  <section${i ? '' : ' data-vista'}><h4>${c[0]}<span data-conta>${c[1].length}</span></h4><ul aria-label="${c[0]}">${c[1].map(p => `<li class="pp-l-nota" data-de="${p[2]}" style="--c:${CORG[i]}"><div><strong>${p[0]}</strong><br>${p[1]}</div><span class="pp-avatar" aria-label="Relatoria: ${p[3]}" role="img">${p[3]}</span><div><button type="button" class="pp-botao pp-pequeno" data-move="-1" aria-label="Voltar ${p[0]} uma fase">←</button><button type="button" class="pp-botao pp-pequeno" data-move="1" aria-label="Avançar ${p[0]} uma fase">→</button></div></li>`).join('')}</ul></section>`).join('\n')}
</div>
</div></div>
<script>{
  const raiz = document.querySelector('#l-qu'), fases = [...raiz.querySelectorAll('section')], escolhe = raiz.querySelector('select'), cores = ${JSON.stringify(CORG)};
  const arruma = () => fases.forEach((f, i) => { const l = [...f.querySelectorAll('li')]; f.querySelector('[data-conta]').textContent = l.filter(x => !x.hidden).length; l.forEach(x => { x.style.setProperty('--c', cores[i]); x.querySelector('[data-move="-1"]').disabled = !i; x.querySelector('[data-move="1"]').disabled = i === fases.length - 1; }); });
  const vista = n => { escolhe.value = n; fases.forEach((f, i) => f.toggleAttribute('data-vista', i === n)); };
  escolhe.addEventListener('change', () => vista(+escolhe.value));
  raiz.addEventListener('change', e => { if (e.target.name !== 'l-qu-r') return; raiz.querySelectorAll('li').forEach(l => l.hidden = !!e.target.value && l.dataset.de !== e.target.value); arruma(); });
  raiz.addEventListener('click', e => {
    const b = e.target.closest('[data-move]'); if (!b) return;
    const li = b.closest('li'), n = fases.indexOf(b.closest('section')) + +b.dataset.move, estreita = escolhe.offsetParent;
    fases[n].querySelector('ul').append(li); arruma(); if (!estreita) (b.disabled ? li : b).focus();
    PaperUI.aviso(li.querySelector('strong').textContent + ' foi para ' + fases[n].querySelector('ul').ariaLabel + '.', estreita ? { tipo: 'ok', acao: 'Ver', aoAgir: () => { vista(n); escolhe.dispatchEvent(new Event('input', { bubbles: true })); } } : { tipo: 'ok' });
  });
  raiz.addEventListener('pp-reordena', arruma); arruma();
}</script>` },
{ id: 'l-abas', k: 'L46', g: 'Sistemas', n: 'Registro com abas', b: 'layout detalhe ficha tabs projeto dados documentos votos histórico', d: 'O resumo fica à vista, e cada aba guarda uma parte do registro.', a: ['dados'], js: 1, l: 1, h: `
<div class="pp-l"><div class="pp-l-folga pp-l-pilha">
<nav class="pp-migalhas" aria-label="Você está em"><ol><li><a href="#projetos">Projetos</a></li><li aria-current="page">PL 13/2026</li></ol></nav>
<div class="pp-l-linha"><div><h2>Bicicletários em praças</h2><p class="pp-suave">PL 13/2026, de Rui Costa</p></div><span class="pp-selo" data-tipo="ok">Aprovado</span></div>
<div class="pp-l-numeros"><div class="pp-indicador"><span>Votos a favor</span><strong>7</strong></div><div class="pp-indicador"><span>Votos contra</span><strong>1</strong></div><div class="pp-indicador"><span>Dias na casa</span><strong>34</strong></div></div>
${guia('l-ab', [['Dados', '<dl class="pp-detalhes"><dt>Assunto</dt><dd>Mobilidade</dd><dt>Regime</dt><dd>Ordinário</dd><dt>Comissão</dt><dd>Obras</dd><dt>Relatoria</dt><dd>Clara Nunes</dd></dl>'], ['Documentos', '<ul class="pp-lista"><li><div>Texto original<small>PDF, 84 KB</small></div><button type="button" class="pp-botao pp-pequeno">Abrir</button></li><li><div>Parecer da comissão<small>PDF, 120 KB</small></div><button type="button" class="pp-botao pp-pequeno">Abrir</button></li><li><div>Redação final<small>PDF, 91 KB</small></div><button type="button" class="pp-botao pp-pequeno">Abrir</button></li></ul>'], ['Votos', `<div class="pp-l-votos">${GENTE.map((p, i) => `<span class="pp-selo" data-tipo="${i === 5 ? 'erro' : 'ok'}">${p[0]}, ${i === 5 ? 'não' : 'sim'}</span>`).join('')}</div>`], ['Histórico', '<ul class="pp-registro"><li><span class="pp-avatar">RC</span><span><strong>Rui</strong> protocolou o projeto</span><time>4 nov</time></li><li><span class="pp-avatar" style="--c:#c9b2ea">CN</span><span><strong>Clara</strong> deu parecer favorável</span><time>20 nov</time></li><li><span class="pp-avatar" style="--c:#7fa7e8">AL</span><span><strong>Ana</strong> anunciou o resultado</span><time>8 dez</time></li></ul>']])}
</div></div>` },
{ id: 'l-config', k: 'L56', g: 'Sistemas', n: 'Configurações com lateral', b: 'layout settings preferências perfil avisos aparência', d: 'Grupos à esquerda com o valor atual. O que muda é salvo sozinho.', a: ['dados'], js: 1, l: 1, h: `
<div class="pp-l" id="l-cf"><div class="pp-l-folga pp-l-pilha">
<div class="pp-l-linha"><h2>Configurações</h2><p class="pp-salvo" role="status" data-estado="salvo">Salvo</p></div>
<div class="pp-l-par">
  <nav class="pp-l-lista" aria-label="Grupos"><ul class="pp-l-itens">
${[['perfil', 'Perfil', 'Clara Nunes'], ['avisos', 'Avisos', '2 ligados'], ['aparencia', 'Aparência', 'Ritmo normal'], ['acesso', 'Acesso', 'Senha de 40 dias']].map((g, i) => `    <li><button type="button" data-pp-l-abre="#l-cf-${g[0]}"${i ? '' : ' aria-current="true"'}><strong>${g[1]}</strong><small></small><span>${g[2]}</span></button></li>`).join('\n')}
  </ul></nav>
  <div class="pp-l-detalhe">
    <section class="pp-l-folha pp-l-pilha" id="l-cf-perfil"><button type="button" class="pp-botao pp-pequeno" style="justify-self:start" data-pp-l-volta>Voltar</button><h3>Perfil</h3>${campo('l-cf-n', 'Nome', 'value="Clara Nunes" autocomplete="off"')}${seletor('l-cf-g', 'Setor', ['Secretaria', 'Protocolo', 'Contabilidade'])}</section>
    <section class="pp-l-folha pp-l-pilha" id="l-cf-avisos" hidden><button type="button" class="pp-botao pp-pequeno" style="justify-self:start" data-pp-l-volta>Voltar</button><h3>Avisos</h3><div>${chave('Documento para assinar', 1)}${chave('Prazo perto do fim', 1)}${chave('Resumo da semana', 0)}</div></section>
    <section class="pp-l-folha pp-l-pilha" id="l-cf-aparencia" hidden><button type="button" class="pp-botao pp-pequeno" style="justify-self:start" data-pp-l-volta>Voltar</button><h3>Aparência</h3><p>O ritmo muda a velocidade das animações nesta página.</p><div class="pp-segmentado" role="radiogroup" aria-label="Ritmo"><label><input type="radio" name="l-cf-r" value="0.7">Rápido</label><label><input type="radio" name="l-cf-r" value="1" checked>Normal</label><label><input type="radio" name="l-cf-r" value="1.4">Calmo</label></div></section>
    <section class="pp-l-folha pp-l-pilha" id="l-cf-acesso" hidden><button type="button" class="pp-botao pp-pequeno" style="justify-self:start" data-pp-l-volta>Voltar</button><h3>Acesso</h3><ul class="pp-lista"><li><div>Computador da secretaria<small>agora</small></div></li><li data-outro><div>Celular<small>ontem, às 18h</small></div><button type="button" class="pp-botao pp-pequeno" data-encerra>Encerrar</button></li></ul><div><button type="button" class="pp-botao pp-perigo" data-pp-abre="#l-cf-d">Desativar minha conta</button></div></section>
  </div>
</div>
<dialog class="pp-modal" id="l-cf-d" aria-labelledby="l-cf-dt"><h2 id="l-cf-dt">Desativar a sua conta?</h2><p>Você perde o acesso, e os seus documentos ficam com o setor.</p><div class="pp-acoes"><button type="button" class="pp-botao" data-pp-fecha>Manter</button><button type="button" class="pp-botao pp-perigo" data-pp-fecha data-desativa>Desativar</button></div></dialog>
</div></div>
<script>{
  const raiz = document.querySelector('#l-cf'), salvo = raiz.querySelector('.pp-salvo'), linha = g => raiz.querySelector('[data-pp-l-abre="#l-cf-' + g + '"] span'); let t;
  const salva = () => { PaperUI.salvo(salvo, 'salvando'); clearTimeout(t); t = setTimeout(() => PaperUI.salvo(salvo, 'salvo'), 700); };
  raiz.addEventListener('input', e => {
    salva(); if (e.target.id === 'l-cf-n') linha('perfil').textContent = e.target.value;
    if (e.target.name === 'l-cf-r') { PaperUI.tema({ ritmo: +e.target.value }); linha('aparencia').textContent = 'Ritmo ' + e.target.parentElement.textContent.trim().toLowerCase(); }
    if (e.target.matches('.pp-chave')) linha('avisos').textContent = raiz.querySelectorAll('.pp-chave:checked').length + ' ligados';
  });
  raiz.querySelector('[data-encerra]').addEventListener('click', e => { e.target.closest('li').remove(); salva(); PaperUI.aviso('Sessão do celular encerrada.', { tipo: 'ok' }); });
  raiz.querySelector('[data-desativa]').addEventListener('click', () => PaperUI.aviso('Exemplo: a conta seria desativada aqui.'));
}</script>` },
{ id: 'l-entrada', k: 'L72', g: 'Sistemas', n: 'Caixa de entrada', b: 'layout inbox ouvidoria atendimento mensagens resposta fila', d: 'Mensagens por tempo de espera, conversa no centro e dados de quem escreveu.', a: ['acoes', 'dados'], js: 1, l: 1, h: `
<div class="pp-l" id="l-en"><div class="pp-l-folga pp-l-pilha"><h2>Ouvidoria</h2>
<div class="pp-l-par">
  <div class="pp-l-lista pp-l-pilha" style="--pp-l-vao:14px" data-pp-l-filtra="#l-en-l" data-vazio="#l-en-v">
    <div class="pp-fila" role="radiogroup" aria-label="Fila">${[['', 'Todas'], ['novas', 'Novas'], ['minhas', 'Minhas']].map(([v, t]) => `<label class="pp-chip"><input type="radio" name="fila" value="${v}"${v ? '' : ' checked'}>${t}</label>`).join('')}</div>
    <ul class="pp-l-itens" id="l-en-l">
${CARTAS.map((c, i) => `      <li data-pp-l-item data-fila="${c[4]}"><button type="button" data-pp-l-abre="#l-en-${i}"${i ? '' : ' aria-current="true"'}><strong>${c[0]}</strong><small>${c[5]}</small><span>${c[3]}</span></button></li>`).join('\n')}
    </ul>
    <div class="pp-vazio" id="l-en-v" hidden><h4>Fila vazia</h4><p>Nenhuma mensagem espera por aqui.</p></div>
  </div>
  <div class="pp-l-detalhe">
${CARTAS.map((c, i) => `    <article id="l-en-${i}"${i ? ' hidden' : ''} aria-label="${c[3]}"><div class="pp-l-dois" style="--pp-l-lado:250px"><div class="pp-l-folha pp-l-pilha"><button type="button" class="pp-botao pp-pequeno" style="justify-self:start" data-pp-l-volta>Voltar à lista</button><h3>${c[3]}</h3><ul class="pp-feed"><li><span class="pp-avatar" style="--c:${c[2]}">${c[1]}</span><div><strong>${c[0]}</strong> <small>há ${c[5]}</small></div><p>${c[6]}</p></li></ul><form class="pp-l-pilha" style="--pp-l-vao:12px" data-pp-l-confere novalidate><div class="pp-campo"><label for="l-en-r${i}">Resposta</label><textarea class="pp-entrada" id="l-en-r${i}" required></textarea><p class="pp-ajuda pp-ruim" hidden>Escreva a resposta antes de enviar.</p></div><div><button class="pp-botao pp-cor">Responder</button></div></form></div><aside>${painel('Quem escreveu', `<dl class="pp-detalhes"><dt>Tipo</dt><dd>${c[7]}</dd><dt>Já fez</dt><dd>${c[8]}</dd></dl>`)}</aside></div></article>`).join('\n')}
  </div>
</div></div></div>
<script>{
  const raiz = document.querySelector('#l-en');
  raiz.addEventListener('pp-l-ok', e => {
    const f = e.target, texto = f.querySelector('textarea'), li = document.createElement('li'), quem = f.closest('article').querySelector('.pp-feed strong').textContent;
    li.innerHTML = '<span class="pp-avatar">Eu</span><div><strong>Você</strong> <small>agora</small></div><p></p>'; li.querySelector('p').textContent = texto.value;
    f.previousElementSibling.append(li); f.reset(); texto.focus();
    raiz.querySelector('[data-pp-l-abre="#' + f.closest('article').id + '"] small').textContent = 'respondida';
    PaperUI.aviso('Resposta enviada para ' + quem + '.', { tipo: 'ok' });
  });
}</script>` },
{ id: 'l-acesso', k: 'L58', g: 'Sistemas', n: 'Entrada no sistema', b: 'layout login senha acesso código recuperar', d: 'Cartão no centro, com erro calmo e entrada por código quando a senha falha.', a: ['dados'], js: 1, l: 1, h: `
<div class="pp-l" id="l-ac"><div class="pp-l-meio">
<div class="pp-l-folha pp-l-pilha" style="width:min(100%,420px)">
  <form class="pp-l-pilha" data-pp-l-confere novalidate><div><h2>Entrar</h2><p class="pp-suave">Sistema da Câmara de Vila Serena</p></div>
    <div class="pp-alerta" data-tipo="erro" role="alert" hidden><div><strong>A senha não confere</strong>Tente de novo ou entre com um código.</div></div>
    ${campo('l-ac-u', 'Usuário', 'autocomplete="off"', 'Escreva o seu usuário.')}
    <div class="pp-campo"><label for="l-ac-s">Senha</label><div class="pp-senha"><input class="pp-entrada" id="l-ac-s" type="password" autocomplete="off" required><button type="button" data-pp-mostrar>Mostrar</button></div><p class="pp-ajuda pp-ruim" hidden>Escreva a senha.</p></div>
    <button class="pp-botao pp-cor">Entrar</button><button type="button" class="pp-botao pp-texto" data-vai="codigo">Entrar com um código</button>
    <p class="pp-suave" style="text-align:center">Neste exemplo, a senha é papel.</p></form>
  <section class="pp-l-pilha" data-parte="codigo" hidden><div><h2 tabindex="-1">Digite o código</h2><p>Ele teria chegado no seu e-mail. Neste exemplo, seis números quaisquer servem.</p></div>
    <fieldset class="pp-codigo"><legend class="pp-oculto">Código de 6 dígitos</legend>${[1, 2, 3, 4, 5, 6].map(n => `<input inputmode="numeric" autocomplete="off" aria-label="Dígito ${n}">`).join('')}</fieldset>
    <button type="button" class="pp-botao pp-texto" data-vai="senha">Usar a senha</button></section>
  <div class="pp-sucesso" data-parte="dentro" tabindex="-1" hidden><i></i><h4>Bem-vinda, Clara</h4><p>Três documentos esperam a sua assinatura.</p><button type="button" class="pp-botao" data-vai="senha">Sair</button></div>
</div></div></div>
<script>{
  const raiz = document.querySelector('#l-ac'), form = raiz.querySelector('form'), senha = raiz.querySelector('#l-ac-s'), erro = raiz.querySelector('.pp-alerta'), digitos = [...raiz.querySelectorAll('.pp-codigo input')];
  const vai = p => {
    form.hidden = p !== 'senha'; raiz.querySelectorAll('[data-parte]').forEach(s => s.hidden = s.dataset.parte !== p); erro.hidden = true;
    if (p === 'senha') { senha.value = ''; raiz.querySelector('#l-ac-u').focus(); }
    if (p === 'codigo') { digitos.forEach(d => d.value = ''); digitos[0].focus(); }
    if (p === 'dentro') { const s = raiz.querySelector('.pp-sucesso'); s.focus(); PaperUI.sucesso(s); }
  };
  raiz.addEventListener('click', e => { const b = e.target.closest('[data-vai]'); if (b) vai(b.dataset.vai); });
  form.addEventListener('pp-l-ok', () => { if (senha.value === 'papel') return vai('dentro'); erro.hidden = false; senha.select(); senha.focus(); });
  raiz.querySelector('.pp-codigo').addEventListener('input', () => setTimeout(() => digitos.every(d => d.value.trim()) && vai('dentro'), 250));
}</script>` },
{ id: 'l-erro', k: 'L60', g: 'Sistemas', n: 'Erro e manutenção', b: 'layout 404 403 503 não encontrada sem acesso fora do ar', d: 'Diz o que houve e oferece uma saída. Três casos na mesma moldura.', a: ['estrutura', 'dados'], js: 1, l: 1, h: `
<div class="pp-l" id="l-er"><div class="pp-l-folga pp-l-pilha">
<div class="pp-segmentado" role="radiogroup" aria-label="Caso do exemplo" style="justify-self:center"><label><input type="radio" name="l-er-c" value="0" checked>Não existe</label><label><input type="radio" name="l-er-c" value="1">Sem acesso</label><label><input type="radio" name="l-er-c" value="2">Fora do ar</label></div>
<section class="pp-l-aviso-grande" data-caso><div class="pp-perdida"><div aria-hidden="true"><span>4</span><span>0</span><span>4</span></div><h2>Esta página não existe</h2><p>O endereço pode ter mudado. Procure pelo assunto ou volte ao início.</p></div>
  <label class="pp-busca"><span class="pp-oculto">Buscar</span><input class="pp-entrada" type="search" placeholder="Lei, serviço ou vereador"><button type="button" data-pp-limpa aria-label="Limpar busca"></button></label>
  <div class="pp-fila" style="justify-content:center"><button type="button" class="pp-botao pp-cor">Ir para o início</button><button type="button" class="pp-botao">Ver as leis</button></div></section>
<section class="pp-l-aviso-grande" data-caso hidden><div class="pp-perdida"><div aria-hidden="true"><span>4</span><span>0</span><span>3</span></div><h2>Você não tem acesso a esta pasta</h2><p>Quem libera é o setor de protocolo, em geral no mesmo dia.</p></div>
  <div class="pp-fila" style="justify-content:center"><button type="button" class="pp-botao pp-cor" data-pede>Pedir acesso</button><button type="button" class="pp-botao">Voltar</button></div></section>
<section class="pp-l-aviso-grande" data-caso hidden><div class="pp-perdida"><div aria-hidden="true"><span>5</span><span>0</span><span>3</span></div><h2>Estamos em manutenção</h2><p>O sistema volta hoje, às 14h. O que você já enviou está guardado.</p></div>
  <span class="pp-estado" data-tipo="atencao">Previsão mantida</span><div class="pp-fila" style="justify-content:center"><button type="button" class="pp-botao pp-cor" data-tenta>Tentar agora</button></div></section>
</div></div>
<script>{
  const raiz = document.querySelector('#l-er'), casos = [...raiz.querySelectorAll('[data-caso]')];
  raiz.addEventListener('change', e => { if (e.target.name === 'l-er-c') casos.forEach((c, i) => c.hidden = i !== +e.target.value); });
  raiz.querySelector('[data-pede]').addEventListener('click', e => { e.target.textContent = 'Pedido enviado'; e.target.disabled = true; PaperUI.aviso('O protocolo recebeu o seu pedido.', { tipo: 'ok' }); });
  raiz.querySelector('[data-tenta]').addEventListener('click', () => PaperUI.aviso('Ainda fora do ar. Tente de novo às 14h.', { tipo: 'atencao' }));
}</script>` },
{ id: 'l-tarefas', k: 'L55', g: 'Sistemas', n: 'Lista de tarefas', b: 'layout task list prestação de contas checklist etapas prazo', d: 'Processo longo, feito em várias visitas. O envio só abre quando tudo está pronto.', a: ['dados'], js: 1, l: 1, h: `
<div class="pp-l" id="l-ta"><div class="pp-l-folga pp-l-pilha" style="max-width:760px">
<div><h2>Prestação de contas</h2><p class="pp-suave">Entrega até 20 de janeiro. Faça na ordem que quiser.</p></div>
<div><div class="pp-rotulo"><span>Progresso</span><output></output></div><div class="pp-progresso" role="progressbar" aria-label="Progresso" aria-valuemin="0" aria-valuemax="100" aria-valuenow="0" style="--pp-v:0"><i></i></div></div>
${CONTAS.map((g, i) => painel(`${i + 1}. ${g[0]}`, `<ul class="pp-l-tarefas">${g[1].map((t, k) => `<li><label class="pp-opcao"><input class="pp-caixa" type="checkbox"${i + k ? '' : ' checked'}><span>${t[0]}<small>até ${t[1]}</small></span></label><span class="pp-selo"></span></li>`).join('')}</ul>`)).join('\n')}
${painel('3. Enviar', '<p data-falta style="margin-bottom:14px"></p><p><button type="button" class="pp-botao pp-cor" data-envia>Enviar ao Tribunal</button></p>')}
</div></div>
<script>{
  const raiz = document.querySelector('#l-ta'), caixas = [...raiz.querySelectorAll('.pp-caixa')], envia = raiz.querySelector('[data-envia]');
  const mostra = () => {
    const n = caixas.filter(c => c.checked).length, falta = caixas.length - n;
    caixas.forEach(c => { const s = c.closest('li').querySelector('.pp-selo'); s.textContent = c.checked ? 'Pronta' : 'A fazer'; s.dataset.tipo = c.checked ? 'ok' : ''; });
    raiz.querySelector('output').textContent = n + ' de ' + caixas.length; PaperUI.progresso(raiz.querySelector('.pp-progresso'), n / caixas.length * 100, false);
    envia.disabled = falta > 0; raiz.querySelector('[data-falta]').textContent = falta ? 'Falta' + (falta > 1 ? 'm ' : ' ') + falta + (falta > 1 ? ' tarefas' : ' tarefa') + ' para liberar o envio.' : 'Tudo pronto. Depois de enviar, não dá para mudar.';
  };
  raiz.addEventListener('change', mostra); mostra();
  envia.addEventListener('click', () => { envia.textContent = 'Enviado'; envia.disabled = true; caixas.forEach(c => c.disabled = true); raiz.querySelector('[data-falta]').textContent = 'Recebido hoje. Protocolo 2027-15.'; PaperUI.aviso('Prestação de contas enviada.', { tipo: 'ok' }); });
}</script>` },
{ id: 'l-cadastro', k: 'L51', g: 'Sistemas', n: 'Formulário em uma coluna', b: 'layout cadastro proposição requerimento campos validação anexo', d: 'Uma pergunta embaixo da outra, com erro ao lado do campo e anexo no fim.', a: ['acoes', 'entrada', 'dados'], js: 1, l: 1, h: `
<div class="pp-l" id="l-ca"><div class="pp-l-folga pp-l-pilha" style="max-width:680px">
<div class="pp-l-linha"><h2>Nova proposição</h2><p class="pp-salvo" role="status" data-estado="salvo">Salvo</p></div>
<form class="pp-l-folha pp-l-pilha" data-pp-l-confere novalidate>
  <div class="pp-segmentado" role="radiogroup" aria-label="Tipo" style="justify-self:start"><label><input type="radio" name="tipo" checked>Projeto</label><label><input type="radio" name="tipo">Requerimento</label><label><input type="radio" name="tipo">Moção</label></div>
  ${seletor('l-ca-a', 'Autoria', GENTE.slice(0, 5).map(p => p[0]))}
  <div class="pp-campo"><label for="l-ca-e">Ementa</label><textarea class="pp-entrada" id="l-ca-e" required placeholder="O que muda, em uma frase"></textarea><p class="pp-ajuda pp-ruim" hidden>Escreva a ementa.</p><output class="pp-sobra" data-pp-conta="#l-ca-e" data-max="180"></output></div>
  <div class="pp-l-curtos">${campo('l-ca-l', 'Lei que altera', 'placeholder="Número" inputmode="numeric" autocomplete="off"')}${campo('l-ca-n', 'Ano', 'placeholder="2019" inputmode="numeric" maxlength="4" autocomplete="off"')}</div>
  ${campo('l-ca-m', 'E-mail para avisos', 'type="email" autocomplete="off" placeholder="nome@exemplo.com"', 'Confira o e-mail, como nome@exemplo.com.')}
  <div class="pp-campo"><span>Anexos, se houver</span><label class="pp-solte" data-pp-lista="#l-ca-x"><strong>Solte os arquivos aqui</strong><span class="pp-suave">ou clique para escolher</span><input type="file" multiple></label><ul class="pp-envios" id="l-ca-x"></ul></div>
  <div class="pp-l-linha"><button type="button" class="pp-botao" data-limpa>Limpar</button><button class="pp-botao pp-cor">Protocolar</button></div>
</form>
<div class="pp-sucesso" role="status" tabindex="-1" hidden><i></i><h4>Proposição protocolada</h4><p>Número 17/2026. A próxima leitura é na terça.</p><button type="button" class="pp-botao" data-outra>Protocolar outra</button></div>
</div></div>
<script>{
  const raiz = document.querySelector('#l-ca'), form = raiz.querySelector('form'), ok = raiz.querySelector('.pp-sucesso'), salvo = raiz.querySelector('.pp-salvo'); let t;
  form.addEventListener('input', () => { PaperUI.salvo(salvo, 'salvando'); clearTimeout(t); t = setTimeout(() => PaperUI.salvo(salvo, 'salvo', 'Rascunho salvo'), 700); });
  form.addEventListener('pp-arquivo', e => { let v = 0; const i = setInterval(() => { v += .25; PaperUI.envio(e.detail.linha, v < 1 ? v : 'ok'); if (v >= 1) clearInterval(i); }, 200); });
  const limpa = () => { form.reset(); raiz.querySelector('#l-ca-x').replaceChildren(); form.querySelectorAll('.pp-ruim').forEach(p => p.hidden = true); form.querySelectorAll('[aria-invalid]').forEach(c => c.removeAttribute('aria-invalid')); form.querySelector('textarea').dispatchEvent(new Event('input', { bubbles: true })); form.querySelector('.pp-segmentado').dispatchEvent(new Event('change', { bubbles: true })); };
  raiz.querySelector('[data-limpa]').addEventListener('click', () => { limpa(); PaperUI.aviso('Formulário limpo.'); });
  form.addEventListener('pp-l-ok', () => { form.hidden = true; ok.hidden = false; ok.focus(); PaperUI.sucesso(ok); });
  raiz.querySelector('[data-outra]').addEventListener('click', () => { limpa(); ok.hidden = true; form.hidden = false; form.querySelector('textarea').focus(); });
}</script>` },
{ id: 'l-fichas', k: 'L42', g: 'Sistemas', n: 'Cartões de registro', b: 'layout card view contratos grade tabela alternar vista', d: 'Poucos registros em fichas, com a opção de ver os mesmos dados em tabela.', a: ['estrutura', 'dados'], js: 1, l: 1, h: `
<div class="pp-l" id="l-fc"><div class="pp-l-folga pp-l-pilha">
<div class="pp-l-linha"><div><h2>Contratos</h2><p class="pp-suave">Quatro cadastrados</p></div><div class="pp-vistas" role="radiogroup" aria-label="Exibição"><label><input type="radio" name="l-fc-v" value="fichas" aria-label="Fichas" checked>${ic('M5 5h5v5H5zM14 5h5v5h-5zM5 14h5v5H5zM14 14h5v5h-5z')}</label><label><input type="radio" name="l-fc-v" value="tabela" aria-label="Tabela">${ic('M4 7h16M4 12h16M4 17h16')}</label></div></div>
<div class="pp-l-cartoes" style="--pp-l-min:270px" data-mostra="fichas">
${CONTR.map(c => `  <article class="pp-cartao pp-l-pilha" style="--pp-l-vao:12px"><div class="pp-l-linha"><span class="pp-suave">${c[1]}</span><span class="pp-selo" data-tipo="${c[5]}">${c[6]}</span></div><div><h3>${c[0]}</h3><p>${c[2]}</p></div><div><div class="pp-rotulo"><span>Pago</span><output>${c[4]}%</output></div>${andou(c[4], 'Pago em ' + c[0])}</div><p class="pp-suave">${c[3]}, até ${c[7]}</p></article>`).join('\n')}
</div>
<div class="pp-tabela pp-l-fichas" data-mostra="tabela" hidden><table><thead><tr><th>Contrato</th><th>Empresa</th><th>Valor</th><th>Pago</th><th>Situação</th></tr></thead><tbody>
${CONTR.map(c => `  <tr><td data-rotulo="Contrato">${c[0]}</td><td data-rotulo="Empresa">${c[2]}</td><td data-rotulo="Valor">${c[3]}</td><td data-rotulo="Pago">${c[4]}%</td><td data-rotulo="Situação"><span class="pp-selo" data-tipo="${c[5]}">${c[6]}</span></td></tr>`).join('\n')}
</tbody></table></div>
</div></div>
<script>document.querySelector('#l-fc').addEventListener('change', e => e.currentTarget.querySelectorAll('[data-mostra]').forEach(v => v.hidden = v.dataset.mostra !== e.target.value));</script>` },
{ id: 'l-dividida', k: 'L43', g: 'Sistemas', n: 'Tabela com painel', b: 'layout split view comparar seleção detalhe embaixo', d: 'Marque até três linhas e compare embaixo, sem sair da tabela.', a: ['dados'], js: 1, l: 1, h: `
<div class="pp-l" id="l-di"><div class="pp-l-folga pp-l-pilha">
<div><h2>Comparar contratos</h2><p class="pp-suave">Escolha até três na tabela.</p></div>
<div class="pp-tabela pp-l-fichas"><table><thead><tr><th>Contrato</th><th>Empresa</th><th>Valor</th></tr></thead><tbody>
${CONTR.map((c, i) => `  <tr><td data-rotulo="Contrato"><label class="pp-opcao"><input class="pp-caixa" type="checkbox" value="${i}"${i < 2 ? ' checked' : ''}> ${c[0]}</label></td><td data-rotulo="Empresa">${c[2]}</td><td data-rotulo="Valor">${c[3]}</td></tr>`).join('\n')}
</tbody></table></div>
<section class="pp-l-compara" aria-label="Comparação" aria-live="polite">
${CONTR.map((c, i) => `  <article data-i="${i}"><h3>${c[0]}</h3><dl class="pp-detalhes"><dt>Número</dt><dd>${c[1]}</dd><dt>Valor</dt><dd>${c[3]}</dd><dt>Pago</dt><dd>${c[4]}%</dd><dt>Até</dt><dd>${c[7]}</dd><dt>Situação</dt><dd><span class="pp-selo" data-tipo="${c[5]}">${c[6]}</span></dd></dl></article>`).join('\n')}
</section>
<div class="pp-vazio" hidden><h4>Nada para comparar</h4><p>Marque um contrato na tabela.</p></div>
</div></div>
<script>{
  const raiz = document.querySelector('#l-di'), caixas = [...raiz.querySelectorAll('.pp-caixa')];
  const mostra = () => { const n = caixas.filter(c => c.checked).length;
    raiz.querySelectorAll('[data-i]').forEach((a, i) => a.hidden = !caixas[i].checked); raiz.querySelector('.pp-l-compara').hidden = !n; raiz.querySelector('.pp-vazio').hidden = n > 0; };
  raiz.addEventListener('change', e => { if (caixas.filter(c => c.checked).length > 3) { e.target.checked = false; PaperUI.aviso('São três por vez. Desmarque um para trocar.'); } mostra(); }); mostra();
}</script>` },
{ id: 'l-busca', k: 'L44', g: 'Sistemas', n: 'Busca primeiro', b: 'layout initial page procurar número recentes protocolo', d: 'Um campo no centro para quem já sabe o que procura. Embaixo, os recentes.', a: ['acoes', 'dados'], js: 1, l: 1, h: `
<div class="pp-l" id="l-bu"><div class="pp-l-folga pp-l-pilha pp-l-procura">
<h2>O que você procura?</h2>
<label class="pp-busca"><span class="pp-oculto">Número, assunto ou autoria</span><input class="pp-entrada" id="l-bu-c" type="search" placeholder="Número, assunto ou autoria" autocomplete="off"><button type="button" data-pp-limpa aria-label="Limpar busca"></button></label>
<div class="pp-sugestoes" data-pp-para="#l-bu-c"><button type="button">Biblioteca</button><button type="button">Ana Lima</button><button type="button">Praças</button></div>
<section class="pp-l-pilha" style="--pp-l-vao:10px;text-align:left"><h3 role="status">Abertos há pouco</h3>
  <ul class="pp-l-itens">
${PROJ.map((p, i) => `    <li${i > 2 ? ' hidden' : ''}><button type="button"><strong>${p[1]}</strong><small>${p[0]}</small><span>${p[2]}, ${p[5].toLowerCase()}</span></button></li>`).join('\n')}
  </ul>
  <div class="pp-vazio" hidden><h4>Nada com esse nome</h4><p>Confira o número ou procure por uma palavra do assunto.</p></div></section>
</div></div>
<script>{
  const raiz = document.querySelector('#l-bu'), campo = raiz.querySelector('input'), itens = [...raiz.querySelectorAll('li')], limpo = s => s.normalize('NFD').replace(/[\\u0300-\\u036f]/g, '').toLowerCase();
  campo.addEventListener('input', () => {
    const q = limpo(campo.value.trim()); let n = 0; itens.forEach((li, i) => { li.hidden = q ? !limpo(li.textContent).includes(q) : i > 2; n += !li.hidden; });
    raiz.querySelector('h3').textContent = !q ? 'Abertos há pouco' : n === 1 ? '1 resultado' : n + ' resultados'; raiz.querySelector('ul').hidden = !n; raiz.querySelector('.pp-vazio').hidden = n > 0;
  });
  raiz.querySelector('ul').addEventListener('click', e => { const b = e.target.closest('button'); if (b) PaperUI.aviso('Abriria ' + b.querySelector('small').textContent + '.'); });
}</script>` },
{ id: 'l-registro', k: 'L45', g: 'Sistemas', n: 'Página do registro', b: 'layout object page detalhes contrato carimbo ações', d: 'Um registro inteiro numa folha: resumo, dados, pagamentos e a ação principal.', a: ['acoes', 'dados', 'papel'], js: 1, l: 1, h: `
<div class="pp-l" id="l-re"><div class="pp-l-folga pp-l-pilha" style="max-width:920px">
<nav class="pp-migalhas" aria-label="Você está em"><ol><li><a href="#contratos">Contratos</a></li><li aria-current="page">11/2025</li></ol></nav>
<div class="pp-l-linha"><div><h2>Material de escritório</h2><p class="pp-suave">Papelaria Tília, contrato 11/2025</p></div>
  <div class="pp-dividido"><button type="button" class="pp-botao pp-cor" data-encerra>Encerrar</button><div class="pp-menu"><button type="button" class="pp-botao pp-cor" aria-label="Mais ações do contrato" aria-haspopup="menu" aria-expanded="false"><span class="pp-seta-so"></span></button><div class="pp-menu-lista pp-direita"><button type="button">Fazer aditivo</button><button type="button">Baixar em PDF</button></div></div></div></div>
<article class="pp-l-folha pp-l-pilha pp-l-oficial">
  <dl class="pp-detalhes"><dt>Valor</dt><dd>R$ 12.200</dd><dt>Vigência</dt><dd>20 de janeiro a 20 de dezembro</dd><dt>Gestão</dt><dd>Clara Nunes</dd><dt>Modalidade</dt><dd>Dispensa</dd></dl>
  <header><h3>Pagamentos</h3><span class="pp-carimbo" hidden>Encerrado</span></header><table class="pp-l-contas"><tbody><tr><th scope="row">Março</th><td>R$ 4.100</td></tr><tr><th scope="row">Julho</th><td>R$ 4.100</td></tr><tr><th scope="row">Novembro</th><td>R$ 4.000</td></tr></tbody><tfoot><tr><th scope="row">Total pago</th><td>R$ 12.200</td></tr></tfoot></table>
</article>
${painel('Documentos', '<ul class="pp-lista"><li><div>Contrato assinado<small>PDF, 210 KB</small></div><button type="button" class="pp-botao pp-pequeno">Abrir</button></li><li><div>Termo de recebimento<small>PDF, 64 KB</small></div><button type="button" class="pp-botao pp-pequeno">Abrir</button></li></ul>')}
</div></div>
<script>{
  const raiz = document.querySelector('#l-re'), b = raiz.querySelector('[data-encerra]'), c = raiz.querySelector('.pp-carimbo');
  b.addEventListener('click', () => { const abre = !c.hidden; c.hidden = abre; b.textContent = abre ? 'Encerrar' : 'Reabrir'; if (!abre) PaperUI.carimbar(c); });
}</script>` },
{ id: 'l-central', k: 'L47', g: 'Sistemas', n: 'Registro como central', b: 'layout hub vereador cliente relacionados ver todos', d: 'Uma pessoa e tudo o que se liga a ela, com o começo de cada lista.', a: ['dados'], js: 1, l: 1, h: `
<div class="pp-l" id="l-ce"><div class="pp-l-folga pp-l-pilha">
<header class="pp-l-linha"><div class="pp-fila"><span class="pp-avatar" style="--c:#7fa7e8">AL</span><div><h2>Ana Lima</h2><p class="pp-suave">Presidente da Câmara, segundo mandato</p></div></div><button type="button" class="pp-botao">Editar cadastro</button></header>
<div class="pp-l-dois pp-igual">
${LIGADOS.map(([t, l, n]) => painel(`${t} <small class="pp-suave">${n}</small>`, `<ul class="pp-lista">${l.map((i, k) => `<li${k > 2 ? ' hidden' : ''}><div>${i.split(', ')[0]}<small>${i.split(', ')[1]}</small></div></li>`).join('')}</ul>`, l.length > 3 ? '<button type="button" class="pp-botao pp-texto pp-pequeno" data-mais aria-expanded="false">Ver mais</button>' : '')).join('\n')}
</div></div></div>
<script>document.querySelector('#l-ce').addEventListener('click', e => { const b = e.target.closest('[data-mais]'); if (!b) return; const abre = b.ariaExpanded !== 'true'; b.ariaExpanded = abre; b.textContent = abre ? 'Ver menos' : 'Ver mais'; b.closest('section').querySelectorAll('li:nth-child(n+4)').forEach(l => l.hidden = !abre); });</script>` },
{ id: 'l-edicao', k: 'L48', g: 'Sistemas', n: 'Edição em duas colunas', b: 'layout editar notícia situação categoria publicar lateral', d: 'O conteúdo na folha grande. Situação, data e categoria ficam ao lado.', a: ['acoes', 'dados'], js: 1, l: 1, h: `
<div class="pp-l" id="l-ed"><div class="pp-l-folga pp-l-pilha">
<div class="pp-l-linha"><h2>Editar notícia</h2><p class="pp-salvo" role="status" data-estado="salvo">Salvo</p></div>
<form class="pp-l-dois" style="--pp-l-lado:300px" data-pp-l-confere novalidate>
  <div class="pp-l-folha pp-l-pilha">${campo('l-ed-t', 'Título', 'value="Biblioteca abre aos sábados em janeiro" autocomplete="off"', 'A notícia precisa de um título.')}
    <div class="pp-campo"><label for="l-ed-x">Texto</label><textarea class="pp-entrada" id="l-ed-x" rows="9" required>A biblioteca municipal passa a funcionar aos sábados, das 9h às 13h, a partir do dia 9 de janeiro.

O empréstimo segue igual: três livros por pessoa, por quinze dias.</textarea><p class="pp-ajuda pp-ruim" hidden>Escreva o texto.</p></div></div>
  <aside class="pp-l-pilha pp-l-preso">${painel('Publicação', `<div class="pp-l-pilha">${seletor('l-ed-s', 'Situação', ['Rascunho', 'Em revisão', 'No ar'])}${seletor('l-ed-c', 'Categoria', ['Cidade', 'Plenário', 'Cultura'])}${chave('Destacar na capa', 0)}<button class="pp-botao pp-cor">Publicar</button></div>`, '<span class="pp-selo" data-tipo="atencao">Rascunho</span>')}
  <p class="pp-suave">Última edição de Clara Nunes, ontem às 17h.</p></aside>
</form></div></div>
<script>{
  const raiz = document.querySelector('#l-ed'), salvo = raiz.querySelector('.pp-salvo'), sel = raiz.querySelector('#l-ed-s'), selo = raiz.querySelector('.pp-selo'); let t;
  const mostra = () => { selo.textContent = sel.value; selo.dataset.tipo = ['atencao', 'info', 'ok'][sel.selectedIndex]; raiz.querySelector('form .pp-cor').textContent = sel.selectedIndex === 2 ? 'Atualizar' : 'Publicar'; };
  raiz.addEventListener('input', () => { mostra(); PaperUI.salvo(salvo, 'salvando'); clearTimeout(t); t = setTimeout(() => PaperUI.salvo(salvo, 'salvo'), 700); });
  raiz.addEventListener('pp-l-ok', () => { const ja = sel.selectedIndex === 2; sel.selectedIndex = 2; mostra(); PaperUI.aviso(ja ? 'Notícia atualizada.' : 'Notícia no ar.', { tipo: 'ok' }); });
}</script>` },
{ id: 'l-longo', k: 'L52', g: 'Sistemas', n: 'Formulário longo com índice', b: 'layout cadastro extenso seções âncoras fornecedor', d: 'Preencha fora de ordem. O índice marca as seções que já estão completas.', a: ['estrutura', 'dados'], js: 1, l: 1, h: `
<div class="pp-l" id="l-lo"><div class="pp-l-folga pp-l-pilha"><h2>Cadastro de fornecedor</h2>
<form class="pp-l-dois pp-esquerda" style="--pp-l-lado:220px" data-pp-l-confere novalidate>
  <div class="pp-l-preso pp-l-pilha" style="--pp-l-vao:12px"><div><div class="pp-rotulo"><span>Seções completas</span><output></output></div><div class="pp-progresso" role="progressbar" aria-label="Seções completas" aria-valuemin="0" aria-valuemax="100" aria-valuenow="0" style="--pp-v:0"><i></i></div></div>
    ${recolhe('Ir para uma seção', `<ul class="pp-indice pp-l-vistos" aria-label="Seções">${['Empresa', 'Endereço', 'Banco', 'Contato'].map((s, i) => `<li><a href="#l-lo-${i + 1}">${s}</a></li>`).join('')}</ul>`)}</div>
  <div class="pp-l-pilha">
  ${secao(1, 'Empresa', campo('l-lo-a', 'Nome da empresa', 'value="Papelaria Tília" autocomplete="off"', 'Escreva o nome da empresa.') + campo('l-lo-b', 'Ramo', 'value="Papelaria" autocomplete="off"', 'Diga o que a empresa vende.'))}
  ${secao(2, 'Endereço', campo('l-lo-c', 'Rua e número', 'autocomplete="off"', 'Escreva a rua e o número.') + campo('l-lo-d', 'Cidade', 'autocomplete="off"', 'Escreva a cidade.'))}
  ${secao(3, 'Banco', campo('l-lo-e', 'Nome do banco', 'autocomplete="off"', 'Escreva o nome do banco.') + campo('l-lo-f', 'Agência e conta', 'autocomplete="off"', 'Escreva a agência e a conta.'))}
  ${secao(4, 'Contato', campo('l-lo-g', 'Pessoa de contato', 'autocomplete="off"', 'Diga com quem falar.') + campo('l-lo-h', 'E-mail', 'type="email" autocomplete="off"', 'Confira o e-mail, como nome@exemplo.com.'))}
  <div><button class="pp-botao pp-cor">Salvar cadastro</button></div></div>
</form></div></div>
<script>{
  const raiz = document.querySelector('#l-lo'), secoes = [...raiz.querySelectorAll('[data-secao]')], links = raiz.querySelectorAll('.pp-l-vistos a');
  const mostra = () => {
    let n = 0; secoes.forEach((s, i) => {
      const falta = [...s.querySelectorAll('input')].filter(c => !c.value.trim() || !c.validity.valid).length, selo = s.querySelector('.pp-selo'); n += !falta;
      selo.textContent = falta ? falta === 1 ? 'Falta 1 campo' : 'Faltam ' + falta + ' campos' : 'Completa'; selo.dataset.tipo = falta ? '' : 'ok'; links[i].toggleAttribute('data-feito', !falta); links[i].ariaLabel = secoes[i].querySelector('h3').textContent.slice(3) + (falta ? '' : ', completa');
    });
    raiz.querySelector('output').textContent = n + ' de ' + secoes.length; PaperUI.progresso(raiz.querySelector('.pp-progresso'), n / secoes.length * 100, false);
  };
  raiz.addEventListener('input', mostra); mostra(); raiz.addEventListener('pp-l-ok', () => PaperUI.aviso('Fornecedor cadastrado.', { tipo: 'ok' }));
}</script>` },
{ id: 'l-pergunta', k: 'L54', g: 'Sistemas', n: 'Uma pergunta por página', b: 'layout one thing per page serviço cidadão formulário revisar', d: 'Uma decisão de cada vez, e as respostas para revisar no fim.', a: ['dados'], js: 1, l: 1, h: `
<div class="pp-l" id="l-pe"><div class="pp-l-folga pp-l-pilha" style="max-width:640px">
<div><button type="button" class="pp-botao pp-texto" style="margin-left:-16px" data-volta>Voltar</button></div>
${PERG.map(([q, a, n, c, erro], i) => `<form class="pp-l-folha pp-l-pilha" data-pp-l-confere data-passo novalidate hidden><p class="pp-suave">Uso do plenário, pergunta ${i + 1} de ${PERG.length}</p>${Array.isArray(c) ? `<fieldset class="pp-l-pergunta"><legend><h2 tabindex="-1">${q}</h2></legend><p>${a}</p>${c.map(o => `<label class="pp-opcao"><input class="pp-radio" type="radio" name="${n}" value="${o}"> ${o}</label>`).join('')}<p class="pp-ajuda pp-ruim" hidden>Escolha uma resposta.</p></fieldset>` : `<div class="pp-l-pergunta"><h2 tabindex="-1" id="l-pe-t${i}">${q}</h2><p>${a}</p><div class="pp-campo"><input class="pp-entrada" id="l-pe-${n}" name="${n}" aria-labelledby="l-pe-t${i}" ${c} required><p class="pp-ajuda pp-ruim" hidden>${erro}</p></div></div>`}<div><button class="pp-botao pp-cor">Continuar</button></div></form>`).join('\n')}
<section class="pp-l-folha pp-l-pilha" data-passo hidden><h2 tabindex="-1">Confira as suas respostas</h2><ul class="pp-lista">${PERG.map((p, i) => `<li><div><small>${p[0]}</small><span data-resposta="${p[2]}"></span></div><button type="button" class="pp-botao pp-pequeno" data-muda="${i}" aria-label="Mudar: ${p[0]}">Mudar</button></li>`).join('')}</ul><div><button type="button" class="pp-botao pp-cor" data-envia>Enviar pedido</button></div></section>
<div class="pp-sucesso" role="status" data-passo hidden><i></i><h2 tabindex="-1">Pedido enviado</h2><p>A resposta chega em até três dias úteis. Protocolo 2027-31.</p><button type="button" class="pp-botao" data-muda="0">Começar de novo</button></div>
</div></div>
<script>{
  const raiz = document.querySelector('#l-pe'), passos = [...raiz.querySelectorAll('[data-passo]')], fim = passos.length - 2, volta = raiz.querySelector('[data-volta]'), resp = {}; let k = 0, revendo = false;
  const vai = (n, foco = true) => { k = n; passos.forEach((p, i) => p.hidden = i !== n); volta.style.visibility = n && n <= fim ? '' : 'hidden'; raiz.querySelectorAll('[data-resposta]').forEach(r => r.textContent = resp[r.dataset.resposta] || ''); if (foco) passos[n].querySelector('h2').focus(); if (n === fim + 1) PaperUI.sucesso(passos[n]); };
  // Escolha única: o erro aparece no grupo, e não em cada opção.
  raiz.addEventListener('pp-l-ok', e => {
    const f = e.target, c = f.querySelector('input'), v = new FormData(f).get(c.name), ruim = f.querySelector('.pp-ruim'); if (!v) { ruim.hidden = false; return c.focus(); }
    ruim.hidden = true; resp[c.name] = v; vai(revendo ? fim : k + 1); revendo = k === fim;
  });
  raiz.addEventListener('change', e => { if (e.target.type === 'radio') e.target.closest('fieldset').querySelector('.pp-ruim').hidden = true; });
  volta.addEventListener('click', () => vai(revendo && k < fim ? fim : k - 1));
  raiz.addEventListener('click', e => {
    const b = e.target.closest('[data-muda]'); if (b) { if (k > fim) { revendo = false; passos.forEach(p => p.reset?.()); Object.keys(resp).forEach(r => delete resp[r]); } vai(+b.dataset.muda); }
    if (e.target.closest('[data-envia]')) vai(fim + 1);
  });
  vai(0, false);
}</script>` },
{ id: 'l-preferencias', k: 'L57', g: 'Sistemas', n: 'Configurações em uma página', b: 'layout settings seções explicação salvar mudanças', d: 'A explicação fica ao lado das opções. A barra de salvar só aparece quando algo muda.', a: ['dados'], js: 1, l: 1, h: `
<div class="pp-l" id="l-pr"><form class="pp-l-folga pp-l-pilha" style="--pp-l-vao:28px;max-width:1000px">
<h2>Preferências da sessão</h2>
${grupo('Transmissão', 'Vale para as sessões abertas ao público.', `<div>${chave('Transmitir ao vivo', 1, 'name="vivo"')}${chave('Guardar a gravação', 1, 'name="grava"')}</div>`)}
${grupo('Tempo de fala', 'O relógio do plenário avisa quando falta um minuto.', `${seletor('l-pr-f', 'Na tribuna', ['5 minutos', '10 minutos', '15 minutos'], 'name="fala"')}${seletor('l-pr-a', 'Apartes', ['1 minuto', '2 minutos'], 'name="aparte"')}`)}
${grupo('Votação', 'O voto secreto continua disponível nos casos da lei.', `<div role="radiogroup" aria-label="Forma de votar"><label class="pp-opcao"><input class="pp-radio" type="radio" name="voto" value="painel" checked> Painel eletrônico</label><label class="pp-opcao"><input class="pp-radio" type="radio" name="voto" value="nome"> Chamada por nome</label></div>`)}
<div class="pp-l-salvar" role="region" aria-label="Mudanças não salvas" hidden><strong>Há mudanças não salvas</strong><div class="pp-fila"><button type="reset" class="pp-botao">Desfazer</button><button class="pp-botao pp-cor">Salvar</button></div></div>
</form></div>
<script>{
  const form = document.querySelector('#l-pr form'), barra = form.querySelector('.pp-l-salvar'), le = () => JSON.stringify([...new FormData(form)]); let guardado = le();
  const mostra = () => barra.hidden = le() === guardado; form.addEventListener('change', mostra);
  form.addEventListener('submit', e => { e.preventDefault(); guardado = le(); form.querySelectorAll('input').forEach(c => c.defaultChecked = c.checked); form.querySelectorAll('option').forEach(o => o.defaultSelected = o.selected); mostra(); PaperUI.aviso('Preferências salvas.', { tipo: 'ok' }); });
  form.addEventListener('reset', () => setTimeout(() => { mostra(); PaperUI.aviso('Mudanças desfeitas.'); }));
}</script>` },
{ id: 'l-primeiro', k: 'L59', g: 'Sistemas', n: 'Primeiro uso', b: 'layout vazio onboarding setup começar primeiros passos', d: 'Sistema novo: explica o que vai aparecer ali e leva ao primeiro item.', a: ['dados'], js: 1, l: 1, h: `
<div class="pp-l" id="l-pu"><div class="pp-l-folga pp-l-pilha" style="max-width:900px">
<h2>Ofícios</h2>
<div class="pp-l-dois" style="--pp-l-lado:300px">
  <div class="pp-l-pilha"><section class="pp-vazio pp-l-tracejado" data-vazio><svg viewBox="0 0 120 90" aria-hidden="true"><g fill="var(--pp-peca)" stroke="var(--pp-borda)" stroke-width="2"><path d="M26 18h52v66H26z" transform="rotate(-7 52 51)"/><path d="M42 12h52v66H42z"/></g><path stroke="var(--pp-cor)" stroke-width="4" stroke-linecap="round" d="M54 30h28M54 42h28M54 54h16"/></svg><h3>Nenhum ofício ainda</h3><p>Aqui ficam os ofícios enviados e recebidos, com número e prazo.</p><button type="button" class="pp-botao pp-cor" data-cria>Criar o primeiro</button></section>
    <ul class="pp-l-itens" hidden></ul><div data-outro hidden><button type="button" class="pp-botao pp-cor" data-cria>Criar outro</button></div></div>
  ${painel('Para começar', `<div>${[['Conferir o nome da Câmara', 1], ['Criar o primeiro ofício', 0], ['Convidar alguém do setor', 0]].map(([t, ok]) => `<label class="pp-opcao"><input class="pp-caixa pp-tarefa" type="checkbox"${ok ? ' checked' : ''}> <span>${t}</span></label>`).join('')}</div>`, '<output role="status"></output>')}
</div></div></div>
<script>{
  const raiz = document.querySelector('#l-pu'), caixas = [...raiz.querySelectorAll('.pp-caixa')], lista = raiz.querySelector('.pp-l-itens'); let n = 0;
  const conta = () => raiz.querySelector('output').textContent = caixas.filter(c => c.checked).length + ' de ' + caixas.length;
  raiz.addEventListener('change', conta); conta();
  raiz.addEventListener('click', e => {
    if (!e.target.closest('[data-cria]')) return; n++; raiz.querySelector('[data-vazio]').hidden = true; lista.hidden = raiz.querySelector('[data-outro]').hidden = false;
    lista.insertAdjacentHTML('afterbegin', '<li><button type="button"><strong>Ofício ' + n + '/2027</strong><small>agora</small><span>Rascunho, sem destinatário</span></button></li>'); lista.querySelector('button').focus(); caixas[1].checked = true; conta();
  });
}</script>` },
{ id: 'l-calendario', k: 'L62', g: 'Sistemas', n: 'Calendário de trabalho', b: 'layout calendar mês sessões reuniões reservas', d: 'O mês inteiro com filtro por tipo. No celular os compromissos viram uma lista.', a: ['acoes', 'dados'], js: 1, l: 1, h: `
<div class="pp-l" id="l-cl"><div class="pp-l-folga pp-l-pilha">
<div class="pp-l-linha"><h2 aria-live="polite"></h2><div class="pp-fila"><button type="button" class="pp-botao" data-mes="-1" aria-label="Mês anterior">${ic('m15 5-7 7 7 7')}</button><button type="button" class="pp-botao" data-mes="0">Este mês</button><button type="button" class="pp-botao" data-mes="1" aria-label="Próximo mês">${ic('m9 5 7 7-7 7')}</button></div></div>
<div class="pp-fila" role="group" aria-label="Mostrar">${[['sessao', 'Sessões'], ['reuniao', 'Reuniões'], ['reserva', 'Reservas']].map(([v, t]) => `<label class="pp-chip"><input type="checkbox" value="${v}" checked>${t}</label>`).join('')}</div>
<div data-folha></div><div class="pp-agenda pp-l-so-estreita"></div><div class="pp-vazio" hidden><h4>Mês livre</h4><p>Nada marcado com esses filtros.</p></div>
<dialog class="pp-modal" aria-labelledby="l-cl-t"><h2 id="l-cl-t"></h2><p></p><div class="pp-acoes"><button type="button" class="pp-botao pp-cor" data-pp-fecha>Fechar</button></div></dialog>
</div></div>
<script>{
  const raiz = document.querySelector('#l-cl'), folha = raiz.querySelector('[data-folha]'), lista = raiz.querySelector('.pp-agenda'), cor = { sessao: 'var(--pp-g1)', reuniao: 'var(--pp-g2)', reserva: 'var(--pp-g3)' };
  const TODOS = [[0, 12, '19:00', 'Sessão ordinária', 'sessao'], [0, 14, '10:00', 'Reunião de pauta', 'reuniao'], [0, 19, '19:00', 'Sessão ordinária', 'sessao'], [0, 21, '14:00', 'Escola Aurora no plenário', 'reserva'], [0, 26, '19:00', 'Sessão ordinária', 'sessao'], [0, 28, '9:00', 'Comissão de Obras', 'reuniao'], [1, 2, '19:00', 'Sessão ordinária', 'sessao'], [1, 11, '9:00', 'Comissão de Educação', 'reuniao'], [1, 16, '19:00', 'Sessão ordinária', 'sessao'], [1, 25, '18:00', 'Formatura do curso de libras', 'reserva']]; let m = 0, vistos = [];
  const mostra = () => {
    const d = new Date(2027, m, 1), sim = [...raiz.querySelectorAll('.pp-chip input:checked')].map(c => c.value), pega = i => TODOS.filter(t => t[0] === m && sim.includes(t[4]));
    vistos = pega(); const nome = d.toLocaleDateString('pt-BR', { month: 'long' }); raiz.querySelector('h2').textContent = nome[0].toUpperCase() + nome.slice(1) + ' de ' + d.getFullYear();
    const mes = document.createElement('div'); mes.className = 'pp-mes pp-l-largo'; mes.dataset.mes = d.getFullYear() + '-' + (d.getMonth() + 1); mes.dataset.eventos = JSON.stringify(vistos.map(t => ({ dia: t[1], nome: t[3], cor: cor[t[4]] }))); folha.replaceChildren(mes);
    lista.innerHTML = vistos.map(t => '<section><header><b>' + t[1] + '</b>' + new Date(2027, m, t[1]).toLocaleDateString('pt-BR', { weekday: 'short' }).slice(0, 3) + '</header><ul><li style="--c:' + cor[t[4]] + '"><time>' + t[2] + '</time><strong>' + t[3] + '</strong></li></ul></section>').join(''); raiz.querySelector('.pp-vazio').hidden = vistos.length > 0;
  };
  raiz.addEventListener('change', mostra); mostra();
  raiz.addEventListener('click', e => {
    const b = e.target.closest('[data-mes]'), ev = e.target.closest('.pp-evento'); if (b?.matches('button')) { m = +b.dataset.mes ? m + +b.dataset.mes : 0; mostra(); }
    if (ev) { const t = vistos[[...folha.querySelectorAll('.pp-evento')].indexOf(ev)], j = raiz.querySelector('dialog'); j.querySelector('h2').textContent = t[3]; j.querySelector('p').textContent = new Date(2027, m, t[1]).toLocaleDateString('pt-BR', { weekday: 'long', day: 'numeric', month: 'long' }) + ', às ' + t[2] + '.'; PaperUI.abrir(j); }
  });
}</script>` },
{ id: 'l-cronograma', k: 'L63', g: 'Sistemas', n: 'Cronograma', b: 'layout gantt planejamento etapas prazos semanas', d: 'Etapas em tiras sobre as semanas, com a linha de hoje e as datas logo abaixo.', a: ['dados'], js: 1, l: 1, h: `
<div class="pp-l" id="l-cr"><div class="pp-l-folga pp-l-pilha">
<div class="pp-l-linha"><div><h2>Concurso público</h2><p class="pp-suave">Janeiro e fevereiro, oito semanas</p></div><div class="pp-l-largo"><div class="pp-segmentado" role="radiogroup" aria-label="Escala"><label><input type="radio" name="l-cr-z" value="1" checked>Inteiro</label><label><input type="radio" name="l-cr-z" value="2">De perto</label></div></div></div>
<div class="pp-gantt pp-l-largo" tabindex="0" role="region" aria-label="Cronograma"><div style="--n:8"><span></span>${['4/1', '11/1', '18/1', '25/1', '1/2', '8/2', '15/2', '22/2'].map(s => `<span class="pp-col">${s}</span>`).join('')}${PLANO.map((p, i) => `<span style="grid-column:1">${p[0]}</span><i style="--de:${p[1]};--dura:${p[2]};--feito:${p[3]};--c:var(--pp-g${i + 1})" title="${p[0]}, ${p[4]}"></i>`).join('')}<span style="grid-column:1">Resultado</span><i class="pp-marco" style="--de:8;--dura:1" title="Resultado, 26 fev"></i><em style="--hoje:4.35" title="Hoje"></em></div></div>
${painel('Datas', `<ul class="pp-lista">${[...PLANO, ['Resultado', 8, 1, 0, '26 fev', 'A fazer']].map(p => `<li><div>${p[0]}<small>${p[4]}</small></div><span class="pp-selo" data-tipo="${p[5] === 'Pronto' ? 'ok' : p[5] === 'Metade' ? 'info' : ''}">${p[5]}</span></li>`).join('')}</ul>`)}
</div></div>
<script>document.querySelector('#l-cr').addEventListener('change', e => { const g = document.querySelector('#l-cr .pp-gantt'); g.firstElementChild.style.minWidth = e.target.value * 100 + '%'; g.scrollTo({ left: e.target.value > 1 ? g.scrollWidth * .25 : 0, behavior: 'smooth' }); });</script>` },
{ id: 'l-mapa', k: 'L64', g: 'Sistemas', n: 'Lista e mapa', b: 'layout obras localização alfinete endereço split view', d: 'Escolher na lista ergue o alfinete no mapa, e o contrário também.', a: ['acoes', 'dados'], js: 1, l: 1, h: `
<div class="pp-l" id="l-ma"><div class="pp-l-folga pp-l-pilha">
<div class="pp-l-linha" data-pp-l-filtra="#l-ma-l"><h2>Obras na cidade</h2><div class="pp-fila" role="radiogroup" aria-label="Situação">${[['', 'Todas'], ['obra', 'Em obra'], ['pronta', 'Prontas']].map(([v, t]) => `<label class="pp-chip"><input type="radio" name="sit" value="${v}"${v ? '' : ' checked'}>${t}</label>`).join('')}</div></div>
<div class="pp-l-dois pp-esquerda" style="--pp-l-lado:340px" id="l-ma-l">
  <ul class="pp-l-itens">
${OBRAS.map((o, i) => `    <li data-pp-l-item data-sit="${o[2]}"><button type="button" data-obra="${i}"${i ? '' : ' aria-current="true"'}><strong>${o[0]}</strong><small><span class="pp-selo" data-tipo="${o[3]}">${o[4]}</span></small><span>${o[1]}</span></button></li>`).join('\n')}
  </ul>
  <figure class="pp-l-mapa pp-l-preso"><div class="pp-l-pinos"><svg viewBox="0 0 400 260" aria-hidden="true"><path fill="#e7efd8" d="M0 0h400v260H0z"/><path fill="#b9d3a2" d="M150 86h104v84H150z"/><path fill="none" stroke="#6f9be0" stroke-width="20" d="M-10 226q110-40 210-10t210-26"/><path fill="none" stroke="#fffdf8" stroke-width="15" d="M-10 72h420M126-10v280M276-10v280"/><path fill="none" stroke="#fffdf8" stroke-width="9" d="M-10 184h420M340-10v200"/><g fill="#33302b" font-size="12" font-weight="700"><text x="14" y="58">rua do Rio</text><text x="146" y="28">rua das Tílias</text></g></svg>
${OBRAS.map((o, i) => `    <button type="button" data-pp-l-item data-sit="${o[2]}" data-obra="${i}" aria-label="${o[0]}, ${o[4].toLowerCase()}" style="left:${o[5]}%;top:${o[6]}%"${i ? '' : ' aria-current="true"'}><svg viewBox="0 0 40 52" aria-hidden="true"><path d="M20 50C6 32 2 26 2 19a18 18 0 0 1 36 0c0 7-4 13-18 31z"/><circle cx="20" cy="19" r="7"/></svg></button>`).join('\n')}
  </div><figcaption role="status"></figcaption></figure>
</div></div></div>
<script>{
  const raiz = document.querySelector('#l-ma'), nomes = ${JSON.stringify(OBRAS.map(o => o[0] + ': ' + o[1].toLowerCase() + '.'))};
  const escolhe = n => { raiz.querySelectorAll('[data-obra]').forEach(b => b.dataset.obra === n ? b.setAttribute('aria-current', 'true') : b.removeAttribute('aria-current')); raiz.querySelector('figcaption').textContent = nomes[n]; };
  raiz.addEventListener('click', e => { const b = e.target.closest('[data-obra]'); if (b) escolhe(b.dataset.obra); }); escolhe('0');
  raiz.addEventListener('change', () => { const b = raiz.querySelector('li:not([hidden]) [data-obra]'); if (b && raiz.querySelector('[data-obra][aria-current]').closest('li').hidden) escolhe(b.dataset.obra); });
}</script>` },
{ id: 'l-vistas', k: 'L65', g: 'Sistemas', n: 'Trocar de vista', b: 'layout lista quadro agenda mesmos dados filtros views', d: 'As mesmas tarefas em lista, quadro ou agenda. O filtro continua valendo na troca.', a: ['acoes', 'estrutura', 'dados'], js: 1, l: 1, h: `
<div class="pp-l" id="l-vi"><div class="pp-l-folga pp-l-pilha">
<div class="pp-l-linha"><h2>Tarefas do setor</h2><div class="pp-segmentado" role="radiogroup" aria-label="Vista">${['Lista', 'Quadro', 'Agenda'].map((v, i) => `<label><input type="radio" name="l-vi-m" value="${i}"${i ? '' : ' checked'}>${v}</label>`).join('')}</div></div>
<div data-pp-l-filtra="#l-vi-v"><div class="pp-fila" role="radiogroup" aria-label="Responsável">${[['', 'Todos'], ['ana', 'Ana'], ['rui', 'Rui'], ['marta', 'Marta']].map(([v, t]) => `<label class="pp-chip"><input type="radio" name="de" value="${v}"${v ? '' : ' checked'}>${t}</label>`).join('')}</div></div>
<div id="l-vi-v">
  <ul class="pp-lista" data-vista-de="0">${TAREFAS.map(t => tarefa(t, t => `<div>${t[0]}<small>${t[2]}, até ${t[5]}</small></div><span class="pp-selo" data-tipo="${FASES[t[3]][1]}">${FASES[t[3]][0]}</span>`)).join('')}</ul>
  <div class="pp-l-tres-iguais" data-vista-de="1" hidden>${FASES.map((f, i) => painel(f[0], `<ul class="pp-lista">${TAREFAS.filter(t => t[3] === i).map(t => tarefa(t, t => `<div>${t[0]}<small>${t[2]}, até ${t[5]}</small></div>`)).join('')}</ul>`)).join('')}</div>
  <div class="pp-agenda" data-vista-de="2" hidden>${[...new Set(TAREFAS.map(t => t[4]))].sort().map(d => `<section><header><b>${+d.slice(8)}</b>jan</header><ul>${TAREFAS.filter(t => t[4] === d).map(t => tarefa(t, t => `<strong>${t[0]}</strong><span>${t[2]}</span>`)).join('')}</ul></section>`).join('')}</div>
</div></div></div>
<script>document.querySelector('#l-vi').addEventListener('change', e => { if (e.target.name === 'l-vi-m') e.currentTarget.querySelectorAll('[data-vista-de]').forEach((v, i) => v.hidden = i !== +e.target.value); });</script>` },
{ id: 'l-editor', k: 'L66', g: 'Sistemas', n: 'Editor de documento', b: 'layout ofício parecer texto comentários revisão folha', d: 'A folha no centro, as ferramentas em cima e os comentários na margem.', a: ['acoes', 'dados'], js: 1, l: 1, h: `
<div class="pp-l" id="l-do"><div class="pp-l-folga pp-l-pilha">
<div class="pp-l-linha"><h2>Ofício 18/2027</h2><p class="pp-salvo" role="status" data-estado="salvo">Salvo</p></div>
<div class="pp-l-fixa"><div class="pp-ferramentas" role="toolbar" aria-label="Texto"><button type="button" data-c="undo" aria-label="Desfazer">↶</button><button type="button" data-c="redo" aria-label="Refazer">↷</button><i></i><button type="button" data-c="bold" aria-pressed="false" aria-label="Negrito"><b>N</b></button><button type="button" data-c="italic" aria-pressed="false" aria-label="Itálico"><em>I</em></button><button type="button" data-c="insertUnorderedList" aria-pressed="false">Lista</button></div></div>
<div class="pp-l-dois" style="--pp-l-lado:270px">
  <article class="pp-l-folha pp-l-a4"><div class="pp-l-texto" contenteditable="true" role="textbox" aria-multiline="true" aria-label="Texto do ofício" spellcheck="false"><p>Vila Serena, 8 de janeiro de 2027.</p><p>Senhora Secretária,</p><p>Peço informações sobre a <mark class="pp-marcado" id="l-do-m1">reforma da ponte do Sul</mark>: o prazo atual, o valor já pago e os desvios previstos para o transporte escolar.</p><p>Se possível, envie a resposta <mark class="pp-marcado" id="l-do-m2">antes da sessão do dia 26</mark>.</p><p>Atenciosamente,</p><p><strong>Ana Lima</strong><br>Presidente da Câmara</p></div></article>
  <aside class="pp-l-pilha" aria-label="Comentários">${[['Rui', 'Cite o número do contrato aqui.', 1], ['Clara', 'O prazo legal é de quinze dias. Vale conferir a data.', 2]].map(c => `<section class="pp-l-comenta"><strong>${c[0]}</strong><p>${c[1]}</p><div class="pp-fila"><button type="button" class="pp-botao pp-pequeno" data-mostra="${c[2]}">Ver trecho</button><button type="button" class="pp-botao pp-pequeno" data-resolve="${c[2]}">Resolver</button></div></section>`).join('')}<p class="pp-suave" data-sem hidden>Nenhum comentário aberto.</p></aside>
</div></div></div>
<script>{
  const raiz = document.querySelector('#l-do'), texto = raiz.querySelector('[contenteditable]'), salvo = raiz.querySelector('.pp-salvo'); let t;
  const estado = () => raiz.isConnected && texto.contains(getSelection().anchorNode) && raiz.querySelectorAll('[data-c][aria-pressed]').forEach(b => b.setAttribute('aria-pressed', document.queryCommandState(b.dataset.c)));
  raiz.querySelector('.pp-ferramentas').addEventListener('mousedown', e => e.preventDefault()); // não tira a seleção do texto
  raiz.addEventListener('click', e => {
    const c = e.target.closest('[data-c]'), v = e.target.closest('[data-mostra]'), r = e.target.closest('[data-resolve]');
    if (c) { if (!texto.contains(getSelection().anchorNode)) texto.focus(); document.execCommand(c.dataset.c); estado(); }
    if (v) { const m = raiz.querySelector('#l-do-m' + v.dataset.mostra); if (!m) return PaperUI.aviso('Esse trecho foi apagado.'); m.scrollIntoView({ block: 'center', behavior: 'smooth' }); m.classList.remove('pp-l-pisca'); void m.offsetWidth; m.classList.add('pp-l-pisca'); }
    if (r) { raiz.querySelector('#l-do-m' + r.dataset.resolve)?.replaceWith(...raiz.querySelector('#l-do-m' + r.dataset.resolve).childNodes); r.closest('section').remove(); raiz.querySelector('[data-sem]').hidden = !!raiz.querySelector('.pp-l-comenta'); PaperUI.aviso('Comentário resolvido.', { tipo: 'ok' }); }
  });
  texto.addEventListener('input', () => { PaperUI.salvo(salvo, 'salvando'); clearTimeout(t); t = setTimeout(() => PaperUI.salvo(salvo, 'salvo'), 700); }); texto.addEventListener('keyup', estado); texto.addEventListener('pointerup', () => setTimeout(estado));
}</script>` },
{ id: 'l-conversa', k: 'L69', g: 'Sistemas', n: 'Conversa central', b: 'layout chat assistente perguntas histórico mensagens', d: 'Conversas anteriores de um lado, a atual no centro e o campo sempre à mão.', a: ['acoes', 'dados'], js: 1, l: 1, h: `
<div class="pp-l" id="l-cv"><div class="pp-l-folga pp-l-dois pp-esquerda" style="--pp-l-lado:270px">
<div class="pp-l-preso">${recolhe('Conversas anteriores', '<div><ul class="pp-l-itens"><li><button type="button" aria-current="true"><strong>Regimento</strong><small>hoje</small><span>Prazos e votações</span></button></li><li><button type="button"><strong>Ata de dezembro</strong><small>ontem</small><span>Resumo em tópicos</span></button></li></ul></div>')}</div>
<section class="pp-l-conversa"><h2>Assistente do regimento</h2>
  <div class="pp-l-falas" role="log" aria-label="Conversa"><p data-de="ele">Pergunte sobre prazos, votações ou uso da palavra. Este exemplo tem três respostas prontas.</p></div>
  <form class="pp-l-escreve"><div class="pp-sugestoes"><button type="button">Qual é o prazo para emendas?</button><button type="button">Quantos votos aprova uma lei?</button><button type="button">Quem pode pedir vista?</button></div>
    <div class="pp-l-envia"><textarea class="pp-entrada" id="l-cv-c" rows="1" aria-label="Sua pergunta" placeholder="Escreva a sua pergunta"></textarea><button class="pp-botao pp-cor" aria-label="Enviar">${ic('M12 20V5M5 12l7-7 7 7')}</button></div></form>
</section></div></div>
<script>{
  const raiz = document.querySelector('#l-cv'), form = raiz.querySelector('form'), campo = raiz.querySelector('textarea'), falas = raiz.querySelector('.pp-l-falas');
  const RESP = [[/emenda/i, 'No regimento deste exemplo, as emendas entram até dois dias antes da votação.'], [/voto|aprova|quórum/i, 'Maioria simples: mais votos a favor do que contra, com cinco dos oito vereadores presentes.'], [/vista/i, 'Qualquer vereador, uma vez por projeto. O prazo é de uma sessão.']];
  const fala = (de, t) => { const p = document.createElement('p'); p.dataset.de = de; p.textContent = t; falas.append(p); p.scrollIntoView({ block: 'nearest', behavior: 'smooth' }); return p; };
  form.addEventListener('submit', e => {
    e.preventDefault(); const q = campo.value.trim(); if (!q) return campo.focus(); fala('eu', q); campo.value = ''; campo.focus();
    const d = document.createElement('div'); d.className = 'pp-digita'; d.innerHTML = '<span class="pp-oculto">Escrevendo</span><span class="pp-pontos-espera" aria-hidden="true"><i></i><i></i><i></i></span>'; falas.append(d);
    setTimeout(() => { d.remove(); fala('ele', RESP.find(r => r[0].test(q))?.[1] || 'Não tenho essa resposta no exemplo. Tente uma das três sugestões.'); }, 900);
  });
  campo.addEventListener('keydown', e => { if (e.key === 'Enter' && !e.shiftKey && !e.isComposing) { e.preventDefault(); form.requestSubmit(); } });
  form.querySelector('.pp-sugestoes').addEventListener('pp-escolhe', e => { campo.value = e.detail.valor; form.requestSubmit(); });
  raiz.querySelector('.pp-l-itens').addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; raiz.querySelectorAll('.pp-l-itens button').forEach(x => x === b ? x.setAttribute('aria-current', 'true') : x.removeAttribute('aria-current')); falas.replaceChildren(); fala('ele', 'Conversa "' + b.querySelector('strong').textContent + '" aberta. Pode continuar de onde parou.'); });
}</script>` },
{ id: 'l-grupos', k: 'L22', g: 'Dashboards', n: 'Painel por assunto', b: 'layout grouped dashboard finanças pessoas prazos seções', d: 'Cada assunto em uma folha maior, com os seus números e um gráfico.', a: ['dados'], js: 1, l: 1, h: `
<div class="pp-l"><div class="pp-l-folga pp-l-pilha"><div><h2>Câmara em junho</h2><p class="pp-suave">Três assuntos, na mesma ordem todo mês</p></div>
<div class="pp-l-tres-iguais" style="--pp-l-min:290px">
${painel('Dinheiro', `<div class="pp-l-dupla"><div><span>Gasto no mês</span><strong>R$ 312 mil</strong></div><div><span>Do orçamento</span><strong>48%</strong></div></div>${G('barras', 'Gasto por tipo, em mil reais', { rotulos: ['Pessoal', 'Contratos', 'Material'], series: [{ nome: 'R$ mil', valores: [214, 76, 22] }] })}`)}
${painel('Atendimento', `<div class="pp-l-dupla"><div><span>Pedidos</span><strong>420</strong></div><div><span>No prazo</span><strong>91%</strong></div></div>${G('area', 'Pedidos por mês', { rotulos: meses, series: [{ nome: 'Pedidos', valores: [317, 338, 348, 366, 401, 420] }] })}`)}
${painel('Projetos', `<div class="pp-l-dupla"><div><span>Em análise</span><strong>17</strong></div><div><span>Aprovados</span><strong>9</strong></div></div>${G('rosca', 'Projetos por situação', { rotulos: ['Em análise', 'Aprovados', 'Arquivados'], series: [{ nome: 'Projetos', valores: [17, 9, 4] }], total: 'projetos' })}`)}
</div></div></div>` },
{ id: 'l-multiplos', k: 'L23', g: 'Dashboards', n: 'Tabela com minigráficos', b: 'layout small multiples sparkline setores comparar meses', d: 'O mesmo dado repetido por setor, com número e tendência em cada célula.', a: ['dados'], js: 1, l: 1, h: `
<div class="pp-l"><div class="pp-l-folga pp-l-pilha"><div><h2>Setores lado a lado</h2><p class="pp-suave">Janeiro a junho. O número é o de junho.</p></div>
<div class="pp-tabela pp-l-fichas pp-l-celulas"><table><thead><tr><th>Setor</th><th>Pedidos</th><th>Tempo de resposta</th><th>Satisfação</th></tr></thead><tbody>
${SETOR.map(s => `  <tr><td>${s[0]}</td>${['Pedidos', 'Tempo de resposta', 'Satisfação'].map((c, i) => `<td data-rotulo="${c}"><div><strong>${s[i + 1][0]}</strong>${faisca(c + ', ' + s[0], s[i + 1][1])}</div></td>`).join('')}</tr>`).join('\n')}
</tbody></table></div></div></div>` },
{ id: 'l-plenario', k: 'L25', g: 'Dashboards', n: 'Planta do plenário', b: 'layout schematic assentos presença quórum lugar', d: 'A presença no lugar de cada um. Tocar na cadeira mostra a pessoa e muda a situação.', a: ['dados'], js: 1, l: 1, h: `
<div class="pp-l" id="l-pl"><div class="pp-l-folga pp-l-pilha">
<div class="pp-l-linha"><h2>Presença na sessão</h2><span class="pp-selo" role="status" data-quorum></span></div>
<div class="pp-l-dois" style="--pp-l-lado:300px">
  <div class="pp-l-planta" role="group" aria-label="Cadeiras do plenário"><i aria-hidden="true">Mesa</i>${CADEIRAS.map(c => `<button type="button" style="left:${c[2]}%;top:${c[3]}%" data-nome="${c[0]}" aria-pressed="${!!c[4]}">${c[1]}</button>`).join('')}</div>
  <div class="pp-l-pilha">${painel('<span data-nome></span>', '<p data-diz></p><p style="margin-top:14px"><button type="button" class="pp-botao pp-cor" data-troca></button></p>')}
    <div class="pp-l-legenda"><span><i data-on></i>Presente</span><span><i></i>Ausente</span></div></div>
</div></div></div>
<script>{
  const raiz = document.querySelector('#l-pl'), cad = [...raiz.querySelectorAll('.pp-l-planta button')], selo = raiz.querySelector('[data-quorum]'); let atual = cad[0];
  const mostra = () => {
    const on = atual.getAttribute('aria-pressed') === 'true', n = cad.filter(c => c.getAttribute('aria-pressed') === 'true').length;
    cad.forEach(c => { c.toggleAttribute('data-atual', c === atual); c.ariaLabel = c.dataset.nome + (c.getAttribute('aria-pressed') === 'true' ? ', presente' : ', ausente'); });
    raiz.querySelector('h3 [data-nome]').textContent = atual.dataset.nome; raiz.querySelector('[data-diz]').textContent = on ? 'Presente na sessão.' : 'Ainda não chegou.'; raiz.querySelector('[data-troca]').textContent = on ? 'Marcar ausência' : 'Marcar presença';
    selo.textContent = n + ' de ' + cad.length + (n >= 5 ? ', há quórum' : ', sem quórum'); selo.dataset.tipo = n >= 5 ? 'ok' : 'erro';
  };
  cad.forEach(c => c.addEventListener('click', () => { atual = c; mostra(); }));
  raiz.querySelector('[data-troca]').addEventListener('click', () => { atual.setAttribute('aria-pressed', atual.getAttribute('aria-pressed') !== 'true'); mostra(); }); mostra();
}</script>` },
{ id: 'l-niveis', k: 'L28', g: 'Dashboards', n: 'Do geral ao detalhe', b: 'layout drill down níveis orçamento setor despesa trilha', d: 'Cada linha abre o nível de baixo, e a trilha mostra o caminho de volta.', a: ['dados'], js: 1, l: 1, h: `
<div class="pp-l" id="l-ni"><div class="pp-l-folga pp-l-pilha" style="max-width:820px">
<nav class="pp-migalhas" aria-label="Níveis"><ol></ol></nav>
<div><h2 tabindex="-1"></h2><p class="pp-suave" data-total></p></div>
<ul class="pp-l-itens pp-l-barras"></ul>
</div></div>
<script>{
  const raiz = document.querySelector('#l-ni'), R = v => 'R$ ' + v + ' mil', DADOS = ['Despesas do ano', [['Pessoal', [['Salários', 940], ['Encargos', 262], ['Diárias', 48]]], ['Contratos', [['Limpeza', 84], ['Transmissão', 36], ['Elevador', [['Peças', 11], ['Mão de obra', 8]]]]], ['Material', [['Papel e escritório', 12], ['Informática', 57]]]]];
  const soma = v => Array.isArray(v) ? v.reduce((a, x) => a + soma(x[1]), 0) : v; let caminho = [DADOS];
  const mostra = foco => {
    const [nome, filhos] = caminho.at(-1), total = soma(filhos), ordem = [...filhos].sort((a, b) => soma(b[1]) - soma(a[1])), maior = soma(ordem[0][1]);
    raiz.querySelector('nav').hidden = caminho.length < 2; raiz.querySelector('ol').innerHTML = caminho.map((c, i) => i === caminho.length - 1 ? '<li aria-current="page">' + c[0] + '</li>' : '<li><a href="#nivel" data-nivel="' + i + '">' + c[0] + '</a></li>').join('');
    raiz.querySelector('h2').textContent = nome; raiz.querySelector('[data-total]').textContent = R(total.toLocaleString('pt-BR')) + ' em ' + filhos.length + ' partes';
    raiz.querySelector('ul').innerHTML = ordem.map(f => { const v = soma(f[1]), tag = Array.isArray(f[1]) ? 'button type="button"' : 'div'; return '<li><' + tag + ' data-i="' + filhos.indexOf(f) + '"><strong>' + f[0] + '</strong><small>' + R(v.toLocaleString('pt-BR')) + '</small><i style="--v:' + v / maior + '"></i></' + tag.split(' ')[0] + '></li>'; }).join(''); if (foco) raiz.querySelector('h2').focus();
  };
  raiz.addEventListener('click', e => { const b = e.target.closest('button[data-i]'), a = e.target.closest('[data-nivel]'); if (b) { caminho.push(caminho.at(-1)[1][+b.dataset.i]); mostra(true); } if (a) { e.preventDefault(); caminho.length = +a.dataset.nivel + 1; mostra(true); } }); mostra();
}</script>` },
{ id: 'l-unidades', k: 'L29', g: 'Dashboards', n: 'Mesmo painel por comissão', b: 'layout parallel dashboard unidade gabinete seletor anterior próximo', d: 'A mesma folha para cada unidade. Troque pela lista ou pelas setas.', a: ['dados'], js: 1, l: 1, h: `
<div class="pp-l" id="l-un"><div class="pp-l-folga pp-l-pilha">
<div class="pp-l-linha"><h2>Comissões</h2><div class="pp-fila" style="flex-wrap:nowrap"><button type="button" class="pp-botao" data-passo-de="-1" aria-label="Comissão anterior">${ic('m15 5-7 7 7 7')}</button><div class="pp-selecao" style="width:170px"><select class="pp-entrada" aria-label="Comissão"><option>Educação</option><option>Obras</option><option>Orçamento</option></select></div><button type="button" class="pp-botao" data-passo-de="1" aria-label="Próxima comissão">${ic('m9 5 7 7-7 7')}</button></div></div>
<div class="pp-l-numeros"><div class="pp-indicador"><span>Projetos</span><strong data-n></strong></div><div class="pp-indicador"><span>Pareceres</span><strong data-n></strong></div><div class="pp-indicador"><span>Dias por parecer</span><strong data-n></strong></div></div>
<div class="pp-l-dois" style="--pp-l-lado:36%"><div class="pp-cartao">${G('linha', 'Projetos recebidos', { rotulos: meses, series: [{ nome: 'Projetos', valores: [3, 5, 4, 6, 5, 8] }] })}</div><div class="pp-cartao">${G('rosca', 'Pareceres', { rotulos: ['A favor', 'Contra'], series: [{ nome: 'Pareceres', valores: [21, 3] }], total: 'pareceres' })}</div></div>
</div></div>
<script>{
  const raiz = document.querySelector('#l-un'), sel = raiz.querySelector('select'), [linha, rosca] = raiz.querySelectorAll('.pp-grafico'), meses = ['Jan', 'Fev', 'Mar', 'Abr', 'Mai', 'Jun'];
  const D = [[[3, 5, 4, 6, 5, 8], [21, 3], 12], [[7, 6, 9, 8, 11, 10], [34, 9], 19], [[2, 2, 3, 1, 4, 3], [11, 2], 8]];
  const mostra = () => { const [v, p, d] = D[sel.selectedIndex], n = raiz.querySelectorAll('[data-n]'); [v.reduce((a, b) => a + b), p[0] + p[1], d].forEach((x, i) => n[i].textContent = x); PaperUI.grafico(linha, { rotulos: meses, series: [{ nome: 'Projetos', valores: v }] }); PaperUI.grafico(rosca, { rotulos: ['A favor', 'Contra'], series: [{ nome: 'Pareceres', valores: p }], total: 'pareceres' }); };
  sel.addEventListener('change', mostra); raiz.addEventListener('click', e => { const b = e.target.closest('[data-passo-de]'); if (b) { sel.selectedIndex = (sel.selectedIndex + +b.dataset.passoDe + 3) % 3; sel.dispatchEvent(new Event('input', { bubbles: true })); mostra(); } }); mostra();
}</script>` },
{ id: 'l-embutido', k: 'L33', g: 'Dashboards', n: 'Painel dentro da página', b: 'layout embedded mini dashboard resumo cartão notícia link', d: 'Um número com tendência preso à página, com o caminho para o painel completo.', a: ['dados', 'papel'], js: 1, l: 1, h: `
<div class="pp-l"><div class="pp-l-folga pp-l-dois" style="--pp-l-lado:300px">
<article class="pp-l-folha"><div class="pp-l-texto"><h2>Biblioteca bate recorde de visitas</h2><p class="pp-suave">Notícias, 2 de julho</p><p>Junho foi o mês com mais visitas desde a reabertura. O horário novo, com portas abertas até as 20h, trouxe quem trabalha durante o dia.</p><p>A partir de agosto, o prédio também abre aos sábados pela manhã.</p></div></article>
<aside class="pp-l-pilha"><section class="pp-indicador pp-l-pilha" style="--pp-l-vao:10px" aria-label="Resumo"><span>Visitas em junho</span><strong>210</strong><span class="pp-tendencia" data-sentido="sobe" data-tipo="ok">40% desde janeiro</span>${faisca('Visitas por mês', [150, 162, 158, 190, 204, 210])}<a class="pp-link" href="#painel">Ver o painel da biblioteca</a></section></aside>
</div></div>` },
{ id: 'l-telao', k: 'L34', g: 'Dashboards', n: 'Telão', b: 'layout wallboard recepção senha guichê fila tv', d: 'Para ler de longe: a senha chamada ocupa quase tudo, e só o que muda se move.', a: ['dados'], js: 1, l: 1, h: `
<div class="pp-l" id="l-te"><div class="pp-l-telao" data-pp-papel="noite">
<header><strong>Câmara de Vila Serena</strong><time></time></header>
<section role="status" aria-label="Senha chamada"><p>Senha</p><b data-senha>A 042</b><p data-guiche>Guichê 2</p></section>
<aside><h3>Chamadas antes</h3><ul><li><span>P 017</span><span>Guichê 1</span></li><li><span>A 041</span><span>Guichê 3</span></li><li><span>A 040</span><span>Guichê 2</span></li></ul><p>Espera média: 6 minutos</p></aside>
</div><div class="pp-l-folga pp-l-linha" style="justify-content:center"><button type="button" class="pp-botao" data-chama>Chamar a próxima</button></div></div>
<script>{
  const raiz = document.querySelector('#l-te'), s = raiz.querySelector('[data-senha]'), g = raiz.querySelector('[data-guiche]'), ul = raiz.querySelector('ul'), hora = raiz.querySelector('time'); let n = 42;
  const relogio = () => { hora.textContent = new Date().toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' }); if (raiz.isConnected) setTimeout(relogio, 20000); }; relogio();
  raiz.querySelector('[data-chama]').addEventListener('click', () => {
    const li = document.createElement('li'); li.innerHTML = '<span>' + s.textContent + '</span><span>' + g.textContent + '</span>'; ul.prepend(li); ul.lastElementChild.remove();
    n++; s.textContent = 'A ' + String(n).padStart(3, '0'); g.textContent = 'Guichê ' + (n % 3 + 1); s.classList.remove('pp-l-chega'); void s.offsetWidth; s.classList.add('pp-l-chega');
  });
}</script>` },
{ id: 'l-meta', k: 'L37', g: 'Dashboards', n: 'Um número em destaque', b: 'layout hero metric meta anel progresso', d: 'Uma meta que todos acompanham, com a série embaixo e o que falta.', a: ['dados'], js: 1, l: 1, h: `
<div class="pp-l"><div class="pp-l-folga pp-l-pilha" style="max-width:860px">
<section class="pp-l-folha pp-l-heroi"><div class="pp-anel" role="progressbar" aria-label="Leis digitalizadas" aria-valuemin="0" aria-valuemax="100" aria-valuenow="82" style="--pp-v:.82">82%</div><div><p class="pp-suave">Leis digitalizadas</p><strong>1.968</strong><p>de 2.400. No ritmo atual, o acervo termina em setembro.</p></div></section>
<div class="pp-cartao">${G('area', 'Total no fim de cada mês', { rotulos: meses, series: [{ nome: 'Leis', valores: [610, 890, 1150, 1420, 1700, 1968] }] })}</div>
<div class="pp-l-numeros">${n1('Neste mês', '268')}${n1('Faltam', '432')}</div>
</div></div>` },
{ id: 'l-antes', k: 'L38', g: 'Dashboards', n: 'Antes e depois', b: 'layout comparison dashboard ano anterior diferença', d: 'Um ano em cada página do caderno, com a mesma escala e a diferença no alto.', a: ['dados'], js: 1, l: 1, h: `
<div class="pp-l" id="l-am"><div class="pp-l-folga pp-l-pilha">
<h2>2025 e 2026</h2>
<div class="pp-l-numeros">${num('Projetos', '30', '6 a mais', 'sobe', 'ok')}${num('Dias até votar', '34', '9 a menos', 'desce', 'ok')}${num('Faltas', '11', '3 a mais', 'sobe', 'erro')}</div>
<div class="pp-l-estreita"><div class="pp-segmentado" role="radiogroup" aria-label="Ano à mostra"><label><input type="radio" name="l-am-a" value="0">2025</label><label><input type="radio" name="l-am-a" value="1" checked>2026</label></div></div>
<div class="pp-l-caderno" data-lado="1">
${[['2025', [24, 43, 8], [18, 4, 2]], ['2026', [30, 34, 11], [22, 5, 3]]].map(([a, v, p]) => `  <section><h3>${a}</h3><dl class="pp-detalhes"><dt>Projetos</dt><dd>${v[0]}</dd><dt>Dias até votar</dt><dd>${v[1]}</dd><dt>Faltas</dt><dd>${v[2]}</dd></dl><ul class="pp-l-itens pp-l-barras" aria-label="Resultado dos projetos">${['Aprovados', 'Em análise', 'Arquivados'].map((r, i) => `<li><div><strong>${r}</strong><small>${p[i]}</small><i style="--v:${p[i] / 24}"></i></div></li>`).join('')}</ul></section>`).join('\n')}
</div></div></div>
<script>document.querySelector('#l-am').addEventListener('change', e => document.querySelector('#l-am .pp-l-caderno').dataset.lado = e.target.value);</script>` },
{ id: 'l-mosaico', k: 'L24', g: 'Dashboards', n: 'Mosaico', b: 'layout bento open dashboard blocos tamanhos início', d: 'Blocos de tamanhos diferentes numa grade só, com um deles dominante.', a: ['estrutura', 'dados'], js: 1, l: 1, h: `
<div class="pp-l"><div class="pp-l-folga pp-l-pilha"><h2>Bom dia, Vila Serena</h2>
<div class="pp-l-mosaico">
  <a class="pp-midia" href="#noticia">${cena(...VE)}<h3>Praça da Figueira reabre</h3><p>Novos bancos, luzes e um jardim de sombra.</p></a>
  ${n1('Projetos no ano', '30', '22 aprovados')}
  ${n1('Próxima sessão', 'terça', '19h, no plenário')}
  <div class="pp-cartao">${faisca('Pedidos atendidos', [317, 338, 348, 366, 401, 420])}</div>
  <aside class="pp-destaque"><h4>Audiência da ponte</h4><p>Dia 11, às 14h. Inscrição para falar até a véspera.</p></aside>
  <div class="pp-cartao">${G('barras', 'Assuntos mais pedidos', { rotulos: ['Iluminação', 'Poda', 'Calçadas'], series: [{ nome: 'Pedidos', valores: [96, 71, 58] }] })}</div>
</div></div></div>` },
{ id: 'l-tela', k: 'L26', g: 'Dashboards', n: 'Tela única', b: 'layout screenfit dashboard sem rolagem resumo impressão', d: 'Tudo em uma folha com divisões impressas, sem rolar no computador.', a: ['dados'], js: 1, l: 1, h: `
<div class="pp-l"><div class="pp-l-folga"><section class="pp-l-unica" aria-label="Resumo de junho">
<header><h2>Junho em uma folha</h2><p class="pp-suave">Fechado em 30 de junho</p></header>
${[['Pedidos', '420'], ['No prazo', '91%'], ['Gasto', 'R$ 312 mil']].map(([t, v]) => `<div><span class="pp-suave">${t}</span><strong class="pp-l-forte">${v}</strong></div>`).join('')}
<div data-largo>${G('area', 'Pedidos por mês', { rotulos: meses, series: [{ nome: 'Pedidos', valores: [317, 338, 348, 366, 401, 420] }] })}</div>
<div>${G('barras', 'Gasto por tipo, em mil reais', { rotulos: ['Pessoal', 'Contratos', 'Material'], series: [{ nome: 'R$ mil', valores: [214, 76, 22] }] })}</div>
</section></div></div>` },
{ id: 'l-revista', k: 'L30', g: 'Dashboards', n: 'Revista de dados', b: 'layout magazine relatório balanço texto gráfico prestação de contas', d: 'Texto e gráfico se alternam, e cada gráfico fica junto da frase que explica.', a: ['dados'], js: 1, l: 1, h: `
<div class="pp-l"><div class="pp-l-folga"><article class="pp-l-folha pp-l-revista">
<header><p class="pp-suave">Balanço de 2026</p><h2>Um ano com mais respostas e menos espera</h2></header>
<section><div class="pp-l-texto"><h3>O balcão encheu</h3><p>Os pedidos subiram um terço em seis meses. A maior parte veio do site, que passou a aceitar foto e endereço.</p></div>${G('area', 'Pedidos por mês', { rotulos: meses, series: [{ nome: 'Pedidos', valores: [317, 338, 348, 366, 401, 420] }] })}</section>
<section><div class="pp-l-texto"><h3>E a resposta ficou mais rápida</h3><p>O prazo médio caiu de nove para quatro dias. A ouvidoria ganhou duas pessoas em março, e o efeito aparece logo depois.</p></div>${G('linha', 'Dias até responder', { rotulos: meses, series: [{ nome: 'Dias', valores: [9, 9, 8, 6, 5, 4] }] })}</section>
<blockquote class="pp-l-frase">Antes eu ligava três vezes. Agora a resposta chega no mesmo dia.<footer>Lia Prado, moradora da rua das Tílias</footer></blockquote>
<p class="pp-suave">Fonte: protocolo da Câmara, janeiro a junho. Dados fictícios.</p>
</article></div></div>` },
{ id: 'l-infografico', k: 'L31', g: 'Dashboards', n: 'Infográfico', b: 'layout cartaz campanha cem quadrados resumo do ano', d: 'Um cartaz de papel recortado para contar um período já fechado.', a: ['dados'], js: 1, l: 1, h: `
<div class="pp-l"><div class="pp-l-folga"><section class="pp-l-cartaz">
<header>${cena('#f7d9a8', '#d98a5a', '#a8492b')}<div><h2>O ano em cem projetos</h2><p>O que virou lei, o que espera e o que ficou pelo caminho</p></div></header>
<div>${G('quadrados', 'De cada cem projetos', { rotulos: ['Viraram lei', 'Em análise', 'Arquivados'], series: [{ nome: '%', valores: [64, 24, 12] }] })}</div>
<ul><li><strong>31</strong>sessões abertas ao público</li><li><strong>6</strong>audiências, com 812 pessoas</li><li><strong>34</strong>dias, em média, até a votação</li></ul>
</section></div></div>` },
{ id: 'l-acervo', k: 'L32', g: 'Dashboards', n: 'Acervo de gráficos', b: 'layout repository dados abertos busca tema fonte copiar', d: 'Fichas com gráfico, fonte e dados para copiar, por tema ou pela busca.', a: ['acoes', 'dados'], js: 1, l: 1, h: `
<div class="pp-l"><div class="pp-l-folga pp-l-pilha"><h2>Dados abertos</h2>
<div class="pp-l-pilha" style="--pp-l-vao:14px" data-pp-l-filtra="#l-ac-g" data-vazio="#l-ac-z">
  <label class="pp-busca" style="max-width:420px"><span class="pp-oculto">Buscar gráfico</span><input class="pp-entrada" type="search" placeholder="Buscar por nome ou fonte"><button type="button" data-pp-limpa aria-label="Limpar busca"></button></label>
  <div class="pp-l-linha"><div class="pp-fila" role="radiogroup" aria-label="Tema">${[['', 'Todos'], ['dinheiro', 'Dinheiro'], ['atendimento', 'Atendimento'], ['projetos', 'Projetos']].map(([v, t]) => `<label class="pp-chip"><input type="radio" name="tema" value="${v}"${v ? '' : ' checked'}>${t}</label>`).join('')}</div><span class="pp-suave" data-pp-l-conta role="status"></span></div>
</div>
<div class="pp-l-cartoes" style="--pp-l-min:330px" id="l-ac-g">
${ACERVO.map(a => `  <article class="pp-cartao" data-pp-l-item data-tema="${a[1]}">${G(a[2], a[0], a[3])}<div class="pp-l-linha pp-l-ficha-pe"><small class="pp-suave">${a[4]}</small><button type="button" class="pp-botao pp-pequeno pp-copiar" data-pp-copia="${csv(a[3])}" aria-label="Copiar dados: ${a[0]}"><i></i><span data-rotulo>Copiar dados</span></button></div></article>`).join('\n')}
</div><div class="pp-vazio" id="l-ac-z" hidden><h4>Nenhum gráfico com esse nome</h4><p>Tente outra palavra ou outro tema.</p></div>
</div></div>` },
{ id: 'l-montavel', k: 'L35', g: 'Dashboards', n: 'Painel montado pela pessoa', b: 'layout configurable dashboard editar mover esconder blocos', d: 'No modo de edição, os blocos mudam de lugar, saem e voltam.', a: ['dados'], js: 1, l: 1, h: `
<div class="pp-l" id="l-mo"><div class="pp-l-folga pp-l-pilha">
<div class="pp-l-linha"><h2>Meu painel</h2><button type="button" class="pp-botao" data-edita aria-pressed="false">Editar painel</button></div>
<div class="pp-l-fora" hidden><span>Guardados</span><div class="pp-fila"></div><button type="button" class="pp-botao pp-texto" data-padrao>Voltar ao padrão</button></div>
<div class="pp-l-cartoes pp-l-monta" style="--pp-l-min:240px">
${MONTA.map((m, i) => `  <section class="pp-cartao" data-i="${i}"><div class="pp-l-linha"><h3>${m[0]}</h3><div class="pp-l-mexe"><button type="button" class="pp-botao" data-vai="-1" aria-label="Mover ${m[0]} para antes">${ic('m15 5-7 7 7 7')}</button><button type="button" class="pp-botao" data-vai="1" aria-label="Mover ${m[0]} para depois">${ic('m9 5 7 7-7 7')}</button><button type="button" class="pp-botao" data-tira aria-label="Guardar ${m[0]}">${ic('M6 6l12 12M18 6 6 18')}</button></div></div>${m[1]}</section>`).join('\n')}
</div></div></div>
<script>{
  const raiz = document.querySelector('#l-mo'), grade = raiz.querySelector('.pp-l-monta'), blocos = [...grade.children], fora = raiz.querySelector('.pp-l-fora'), edita = raiz.querySelector('[data-edita]'); let on = false;
  const arruma = () => {
    const v = blocos.filter(b => !b.hidden).sort((a, b) => [...grade.children].indexOf(a) - [...grade.children].indexOf(b)); v.forEach((b, i) => { b.querySelector('[data-vai="-1"]').disabled = !i; b.querySelector('[data-vai="1"]').disabled = i === v.length - 1; });
    grade.toggleAttribute('data-edita', on); fora.hidden = !on; edita.textContent = on ? 'Pronto' : 'Editar painel'; edita.setAttribute('aria-pressed', on);
    fora.querySelector('.pp-fila').innerHTML = blocos.filter(b => b.hidden).map(b => '<button type="button" class="pp-botao pp-pequeno" data-poe="' + b.dataset.i + '">+ ' + b.querySelector('h3').textContent + '</button>').join('') || '<span class="pp-suave">nenhum</span>';
  };
  // Cada bloco sai de onde estava e assenta no lugar novo.
  const troca = f => { const antes = new Map(blocos.map(b => [b, b.getBoundingClientRect()])); f(); arruma(); if (PaperUI.util.calmo()) return; blocos.forEach(b => { const a = antes.get(b), d = b.getBoundingClientRect(); if (!b.hidden && a.width && (a.left !== d.left || a.top !== d.top)) b.animate([{ transform: 'translate(' + (a.left - d.left) + 'px,' + (a.top - d.top) + 'px)' }, { transform: 'none' }], { duration: 240 * PaperUI.util.ritmo(), easing: 'cubic-bezier(.2,.8,.3,1)' }); }); };
  raiz.addEventListener('click', e => {
    const b = e.target.closest('button'), c = b?.closest('[data-i]'); if (!b) return;
    if (b === edita) { on = !on; arruma(); }
    if (b.dataset.vai) { const v = [...grade.children].filter(x => !x.hidden), o = v[v.indexOf(c) + +b.dataset.vai]; troca(() => +b.dataset.vai > 0 ? o.after(c) : o.before(c)); (b.disabled ? c.querySelector('[data-vai]:not(:disabled)') : b).focus(); }
    if ('tira' in b.dataset) { troca(() => c.hidden = true); fora.querySelector('[data-poe="' + c.dataset.i + '"]').focus(); }
    if (b.dataset.poe) setTimeout(() => { const n = blocos[+b.dataset.poe]; troca(() => { n.hidden = false; grade.append(n); }); n.querySelector('[data-tira]').focus(); });
    if ('padrao' in b.dataset) troca(() => blocos.forEach(x => { x.hidden = false; grade.append(x); }));
  }); arruma();
}</script>` },
{ id: 'l-criacao', k: 'L67', g: 'Sistemas', n: 'Editor com paletas', b: 'layout creative editor cartaz camadas propriedades cor tamanho', d: 'O cartaz no centro e as paletas ao lado: texto, cor, tamanho e camadas.', a: ['acoes', 'dados'], js: 1, l: 1, h: `
<div class="pp-l" id="l-cc"><div class="pp-l-folga pp-l-pilha"><h2>Cartaz da audiência</h2>
<div class="pp-l-dois" style="--pp-l-lado:320px">
  <div class="pp-l-mesa-corte"><article class="pp-l-folheto" style="--t:42px;--f:#2a4fa3"><div data-camada="desenho">${cena('#ffffff22', '#ffffff44', '#ffffff66')}</div><h3 data-camada="titulo">A ponte do Sul é de todos</h3><p data-camada="texto">Audiência pública, 11 de março, 14h, no plenário. Venha falar.</p></article></div>
  <aside class="pp-l-pilha">${painel('Texto', `<div class="pp-l-pilha">${campo('l-cc-t', 'Título', 'value="A ponte do Sul é de todos" maxlength="60" autocomplete="off"')}<div><div class="pp-rotulo"><label for="l-cc-s">Tamanho do título</label><output for="l-cc-s"></output></div><span class="pp-slider"><input type="range" id="l-cc-s" min="24" max="64" step="2" value="42" data-unidade=" px"><i></i></span></div></div>`)}
  ${painel('Papel', `<fieldset class="pp-cores"><legend class="pp-oculto">Cor do papel</legend>${[['Azul', '#2a4fa3'], ['Carmim', '#a82437'], ['Musgo', '#40663a'], ['Café', '#6b4a35']].map(([n, c], i) => `<input type="radio" name="l-cc-c" aria-label="${n}" value="${c}" style="--c:${c}"${i ? '' : ' checked'}>`).join('')}</fieldset>`)}
  ${painel('Camadas', `<div>${[['titulo', 'Título'], ['texto', 'Texto'], ['desenho', 'Desenho']].map(([v, t]) => `<label class="pp-opcao"><input class="pp-chave" type="checkbox" role="switch" value="${v}" checked> ${t}</label>`).join('')}</div>`)}</aside>
</div></div></div>
<script>{
  const raiz = document.querySelector('#l-cc'), folha = raiz.querySelector('.pp-l-folheto');
  raiz.addEventListener('input', e => { const c = e.target; if (c.id === 'l-cc-t') folha.querySelector('h3').textContent = c.value; if (c.id === 'l-cc-s') folha.style.setProperty('--t', c.value + 'px'); if (c.name === 'l-cc-c') folha.style.setProperty('--f', c.value); if (c.matches('.pp-chave')) folha.querySelector('[data-camada=' + c.value + ']').style.visibility = c.checked ? '' : 'hidden'; });
}</script>` },
{ id: 'l-mesa', k: 'L68', g: 'Sistemas', n: 'Mesa livre', b: 'layout canvas notas ideias mural arrastar lista', d: 'Notas soltas na mesa, com botão para criar, organizar e ver tudo em lista.', a: ['dados'], js: 1, l: 1, h: `
<div class="pp-l" id="l-ms"><div class="pp-l-folga pp-l-pilha">
<div class="pp-l-linha"><h2>Ideias para a semana da leitura</h2><div class="pp-segmentado" role="radiogroup" aria-label="Exibição"><label><input type="radio" name="l-ms-v" value="mesa" checked>Mesa</label><label><input type="radio" name="l-ms-v" value="lista">Lista</label></div></div>
<form class="pp-l-envia" style="max-width:560px"><input class="pp-entrada" aria-label="Nova ideia" placeholder="Escreva uma ideia" maxlength="60" autocomplete="off"><button class="pp-botao pp-cor" aria-label="Colocar na mesa">${ic('M12 5v14M5 12h14')}</button></form>
<div class="pp-mural pp-l-superficie">${[['Troca de livros na praça', .04, .05, '#fbe58a'], ['Leitura em voz alta no plenário', .72, .12, '#b5d8f7'], ['Convidar a Escola Aurora', .95, .7, '#f9b9c3'], ['Varal de poemas', .14, .78, '#c6e6bd']].map(n => `<div class="pp-nota" data-x="${n[1]}" data-y="${n[2]}" style="--c:${n[3]}"><span>${n[0]}</span><button type="button" class="pp-x" data-pp-remove aria-label="Tirar nota"></button></div>`).join('')}</div>
<ul class="pp-lista" data-lista hidden></ul>
<div><button type="button" class="pp-botao" data-organiza>Organizar em grade</button></div>
</div></div>
<script>{
  const raiz = document.querySelector('#l-ms'), mesa = raiz.querySelector('.pp-mural'), lista = raiz.querySelector('[data-lista]'), form = raiz.querySelector('form'), CORES = ['#fbe58a', '#b5d8f7', '#f9b9c3', '#c6e6bd']; let n = 0;
  const refaz = () => lista.replaceChildren(...[...mesa.querySelectorAll('.pp-nota:not(.pp-sai) span')].map(s => { const li = document.createElement('li'); li.textContent = s.textContent; return li; }));
  form.addEventListener('submit', e => { e.preventDefault(); const c = form.querySelector('input'), t = c.value.trim(); if (!t) return c.focus();
    const d = document.createElement('div'); d.className = 'pp-nota'; d.dataset.x = (.35 + n * .13 % .4).toFixed(2); d.dataset.y = (.3 + n * .11 % .3).toFixed(2); d.style.setProperty('--c', CORES[n++ % 4]); d.innerHTML = '<span></span><button type="button" class="pp-x" data-pp-remove aria-label="Tirar nota"></button>'; d.firstChild.textContent = t; mesa.append(d); c.value = ''; c.focus(); refaz(); });
  raiz.addEventListener('change', e => { if (e.target.name !== 'l-ms-v') return; const l = e.target.value === 'lista'; refaz(); lista.hidden = !l; mesa.hidden = l; raiz.querySelector('[data-organiza]').hidden = l; });
  raiz.querySelector('[data-organiza]').addEventListener('click', () => PaperUI.organizar(mesa));
}</script>` },
{ id: 'l-resultado', k: 'L70', g: 'Sistemas', n: 'Conversa e resultado', b: 'layout chat documento painel versões copiar assistente', d: 'A conversa de um lado e o documento do outro, com as versões guardadas.', a: ['acoes', 'dados'], js: 1, l: 1, h: `
<div class="pp-l" id="l-rs"><div class="pp-l-folga pp-l-pilha">
<div class="pp-l-linha"><h2>Convite da audiência</h2><div class="pp-l-estreita"><div class="pp-segmentado" role="radiogroup" aria-label="À mostra"><label><input type="radio" name="l-rs-v" value="conversa">Conversa</label><label><input type="radio" name="l-rs-v" value="texto" checked>Resultado</label></div></div></div>
<div class="pp-l-parelha" data-ver="texto">
  <section class="pp-l-pilha" aria-label="Conversa"><div class="pp-l-falas" role="log">${bolha('eu', 'Escreva um convite para a audiência da ponte.')}${bolha('ele', 'Pronto. O texto está ao lado. Quer mudar o tom?')}</div>
    <div class="pp-sugestoes"><button type="button" data-pede="1">Deixe mais curto</button><button type="button" data-pede="2">Deixe mais formal</button></div></section>
  <section class="pp-l-folha pp-l-pilha" aria-label="Resultado"><div class="pp-l-linha"><div class="pp-selecao" style="width:150px"><select class="pp-entrada" aria-label="Versão"></select></div><button type="button" class="pp-botao pp-copiar" data-pp-copia=""><i></i><span data-rotulo>Copiar</span></button></div><div class="pp-l-texto" data-texto style="white-space:pre-line"></div></section>
</div></div></div>
<script>{
  const raiz = document.querySelector('#l-rs'), sel = raiz.querySelector('select'), falas = raiz.querySelector('.pp-l-falas'), par = raiz.querySelector('.pp-l-parelha');
  const T = ['A Câmara convida você para conversar sobre a ponte do Sul.\\n\\nDia 11 de março, às 14h, no plenário. Quem quiser falar pode se inscrever até a véspera, no balcão ou pelo site.\\n\\nSua opinião entra na ata e segue com o projeto.', 'Audiência sobre a ponte do Sul: 11 de março, 14h, no plenário. Venha e fale.', 'A Presidência da Câmara Municipal de Vila Serena convida a população para a audiência pública sobre a reforma da ponte do Sul, em 11 de março, às 14h, no plenário.\\n\\nAs inscrições para uso da palavra seguem até 10 de março.'], versoes = [0];
  const mostra = () => { const t = T[versoes[sel.selectedIndex]]; raiz.querySelector('[data-texto]').textContent = t; raiz.querySelector('.pp-copiar').dataset.ppCopia = t; };
  const lista = () => { sel.innerHTML = versoes.map((_, i) => '<option>Versão ' + (i + 1) + '</option>').join(''); sel.selectedIndex = versoes.length - 1; sel.dispatchEvent(new Event('input', { bubbles: true })); mostra(); };
  const fala = (de, t) => { const p = document.createElement('p'); p.dataset.de = de; p.textContent = t; falas.append(p); };
  sel.addEventListener('change', mostra); lista();
  raiz.addEventListener('click', e => { const b = e.target.closest('[data-pede]'); if (!b) return; fala('eu', b.textContent); b.disabled = true; setTimeout(() => { versoes.push(+b.dataset.pede); lista(); fala('ele', 'Feito. Guardei como versão ' + versoes.length + '.'); PaperUI.aviso('Versão ' + versoes.length + ' pronta.', { tipo: 'ok' }); }, 600); });
  raiz.addEventListener('change', e => { if (e.target.name === 'l-rs-v') par.dataset.ver = e.target.value; });
}</script>` },
{ id: 'l-ajuda', k: 'L71', g: 'Sistemas', n: 'Assistente ao lado', b: 'layout copilot painel direita ajuda ações prontas recolher', d: 'O trabalho continua no centro. O assistente abre ao lado e age sobre o texto.', a: ['acoes', 'dados'], js: 1, l: 1, h: `
<div class="pp-l" id="l-aj"><div class="pp-l-folga pp-l-pilha">
<div class="pp-l-linha"><h2>Resposta à ouvidoria</h2><button type="button" class="pp-botao" data-abre aria-expanded="true" aria-controls="l-aj-p">Assistente</button></div>
<div class="pp-l-dois pp-l-ajuda" style="--pp-l-lado:310px">
  <aside class="pp-painel" id="l-aj-p"><header><h3>Assistente</h3><button type="button" class="pp-x" data-fecha aria-label="Fechar assistente"></button></header><div class="pp-l-pilha" style="--pp-l-vao:14px"><p>Posso mexer no rascunho. Escolha uma ação:</p><div class="pp-sugestoes" style="margin:0"><button type="button" data-a="curto">Encurtar</button><button type="button" data-a="gentil">Deixar mais gentil</button><button type="button" data-a="prazo">Incluir o prazo</button></div><p class="pp-suave" role="status"></p><button type="button" class="pp-botao pp-pequeno" style="justify-self:start" data-volta hidden>Desfazer</button></div></aside>
  <section class="pp-l-folha pp-l-pilha"><div class="pp-campo"><label for="l-aj-t">Rascunho</label><textarea class="pp-entrada" id="l-aj-t" rows="8">Recebemos o seu pedido sobre o poste da rua das Tílias. A equipe de iluminação foi avisada e vai verificar o local para fazer a troca da lâmpada.</textarea></div><div><button type="button" class="pp-botao pp-cor" data-envia>Enviar resposta</button></div></section>
</div></div></div>
<script>{
  const raiz = document.querySelector('#l-aj'), p = raiz.querySelector('aside'), b = raiz.querySelector('[data-abre]'), t = raiz.querySelector('textarea'), diz = raiz.querySelector('[role=status]'), volta = raiz.querySelector('[data-volta]'); let antes = '';
  const abre = v => { p.hidden = !v; p.parentElement.toggleAttribute('data-so', !v); b.setAttribute('aria-expanded', v); };
  const FAZ = { curto: s => s.split('. ')[0].replace(/\\.?$/, '.') + ' A equipe já foi avisada.', gentil: s => 'Obrigado por escrever. ' + s, prazo: s => s.trim() + ' O prazo é de três dias úteis.' };
  b.addEventListener('click', () => abre(p.hidden)); raiz.querySelector('[data-fecha]').addEventListener('click', () => { abre(false); b.focus(); });
  raiz.querySelector('.pp-sugestoes').addEventListener('click', e => { const a = e.target.closest('[data-a]'); if (!a) return; antes = t.value; if (!antes.trim()) { diz.textContent = 'Escreva algo no rascunho primeiro.'; return; } t.value = FAZ[a.dataset.a](antes); diz.textContent = 'Mudei o rascunho: ' + a.textContent.toLowerCase() + '.'; volta.hidden = false; });
  volta.addEventListener('click', () => { t.value = antes; diz.textContent = 'Rascunho como estava.'; volta.hidden = true; t.focus(); });
  raiz.querySelector('[data-envia]').addEventListener('click', () => PaperUI.aviso('Resposta enviada.', { tipo: 'ok' }));
}</script>` },
]);
}
