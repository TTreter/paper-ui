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
const comanda = (t, min, est, itens) => `  <li class="pp-p-comanda" data-minutos="${min}" data-praca="${est}"><div><header><strong>${t}</strong><time></time></header>
    <ul>${itens.map(([n, x, o]) => `<li><button aria-pressed="false"><b>${n}</b><span>${x}</span></button>${o ? `<em>${o}</em>` : ''}</li>`).join('')}</ul><button data-pronta>Pronta</button></div></li>`;
const segm = (nome, rot, l, sel = l[0][0]) => `<div class="pp-segmentado" role="radiogroup" aria-label="${rot}">${l.map(([v, t]) => `<label><input type="radio" name="${nome}" value="${v}"${v === sel ? ' checked' : ''}>${t}</label>`).join('')}</div>`;
const SAIDAS = [['06:40', 'Olinda', 'A', 'No horário'], ['06:55', 'Santos', 'C', 'Carregando'], ['07:10', 'Ouro Preto', 'B', 'Atrasado'], ['07:25', 'Belém', 'A', 'No horário'], ['07:50', 'Paraty', 'C', 'No horário'], ['08:05', 'Ilhéus', 'B', 'No horário']];
// andar, salas: [nome, largura, ocupação, temperatura, chamados]
const ANDARES = [['4º', [['401', 1, 'Ocupado', 23, 0], ['402', 1, 'Livre', 26, 0], ['403', 1, 'Limpeza', 24, 1], ['Suíte', 1.6, 'Ocupado', 22, 0]]], ['3º', [['301', 1, 'Livre', 25, 0], ['302', 1, 'Ocupado', 23, 2], ['303', 1, 'Ocupado', 24, 0], ['304', 1, 'Ocupado', 28, 1]]], ['2º', [['201', 1, 'Ocupado', 23, 0], ['202', 1, 'Limpeza', 24, 0], ['203', 1, 'Livre', 25, 0], ['204', 1, 'Ocupado', 22, 0]]], ['Térreo', [['Recepção', 1.5, 'Aberto', 23, 0], ['Café', 1.3, 'Aberto', 25, 1], ['Lavanderia', 1.3, 'Aberto', 29, 0]]]];
const HORAS = [3, 2, 1, 1, 2, 5, 11, 24, 38, 46, 51, 44, 32, 35, 43, 47, 41, 36, 29, 22, 17, 12, 8, 5];
const fatia = (h, v) => { const a = (h * 15 - 90 + 1.6) * Math.PI / 180, b = (h * 15 - 90 + 13.4) * Math.PI / 180, r0 = 92, r = r0 + v / 51 * 78, p = (r, a) => (200 + r * Math.cos(a)).toFixed(1) + ' ' + (200 + r * Math.sin(a)).toFixed(1); return `<path data-h="${h}" d="M${p(r0, a)}L${p(r, a)}A${r.toFixed(1)} ${r.toFixed(1)} 0 0 1 ${p(r, b)}L${p(r0, b)}A${r0} ${r0} 0 0 0 ${p(r0, a)}Z"/>`; };
const no = (id, liga, col, nome, dentro = '', forte = '') => `  <article class="pp-l-causa${forte}" id="l-ca-${id}"${liga ? ` data-liga="#l-ca-${liga}"` : ''} style="--col:${col}"><h3>${nome}</h3><p><strong data-v="${id}"></strong><span data-dif="${id}"></span></p>${dentro}</article>`;
const causa = (id, min, max, passo, v) => `<span class="pp-slider"><input type="range" name="${id}" min="${min}" max="${max}" step="${passo}" value="${v}" aria-label="Mudar"><i></i></span>`;
const CANAIS = [['Busca', 3200, 5200], ['Vídeo', 2400, 9000], ['E-mail', 800, 900], ['Rádio', 2600, 14000], ['Feiras', 1800, 6000], ['Cartazes', 1200, 11000]];
const PASSOS = [['a', 'b', 6, 34, 'Quando', 'Pedido chega', '#2f7a4f'], ['b', 'c,#l-au-d', 30, 34, 'Se', 'Valor passa de R$ 500?', '#a87a00'], ['c', 'e', 55, 8, 'Então', 'Pedir aprovação da Ana', '#a82437'], ['d', 'e', 55, 60, 'Senão', 'Aprovar na hora', '#2a4fa3'], ['e', '', 79, 34, 'Depois', 'Enviar o recibo', '#7a4a9a']];
const BANCO = [['12/03', 'Pix recebido, Lia Prado', 180], ['12/03', 'Boleto papelaria', -96.4], ['13/03', 'Depósito em dinheiro', 250], ['14/03', 'Tarifa mensal', -39.9]];
const LIVRO = [['12/03', 'Venda 311, cadernos', 180], ['12/03', 'Compra de papel', -96.4], ['13/03', 'Venda 312, no balcão', 160], ['13/03', 'Venda 313, no balcão', 90], ['14/03', 'Taxa do banco', -36.9]];
const reais = v => v.toLocaleString('pt-BR', { minimumFractionDigits: 2 });
const conta = (l, lado) => l.map(([d, t, v], i) => `<li><button type="button" aria-pressed="false" data-lado="${lado}" data-valor="${v}" id="l-co-${lado}${i}"><time>${d}</time><span>${t}</span><b>${reais(v)}</b></button></li>`).join('');
const CARGOS = [['Dona', 1, '#7a4a9a'], ['Gerente', 2, '#2a4fa3'], ['Vendas', 5, '#2f7a4f'], ['Convidado', 3, '#a8492b']];
const REGRAS = [['Pedidos', [['Ver pedidos', '2212'], ['Editar pedidos', '2210'], ['Devolver dinheiro', '2100']]], ['Clientes', [['Ver clientes', '2210'], ['Exportar contatos', '2100']]], ['Equipe', [['Convidar pessoas', '2200'], ['Mudar cargos', '2000']]], ['Dinheiro', [['Ver relatórios', '2201'], ['Trocar conta bancária', '2000']]]];
const LOJA = ['Loja', [['Papelaria', [['Cadernos', [['Caderno de linho', 48, 120, '#4673c4'], ['Caderno vergê', 36, 85, '#d98a5a'], ['Bloco sem pauta', 22, 240, '#6b9560']]], ['Lápis', [['Lápis 2B', 4, 900, '#a87a00'], ['Lápis de cor', 39, 64, '#a82437']]], ['Envelopes', [['Envelope kraft', 2, 1500, '#b98a4e'], ['Envelope aéreo', 3, 410, '#2a4fa3']]]]], ['Oficinas', [['Encadernação', [['Costura japonesa', 180, 12, '#7a4a9a'], ['Caixa forrada', 210, 8, '#1b8f7a']]], ['Marmorização', [['Primeiras tintas', 150, 10, '#c4552d']]]]], ['Presentes', [['Cartões', [['Cartão pop-up', 18, 77, '#f0a5b4'], ['Cartão de festa', 12, 130, '#e0a526']]]]]]];
const PESSOAS = [['Ana Prado', 'Plano anual', 'Em dia', '14 pedidos'], ['Bento Reis', 'Plano mensal', 'Em dia', '3 pedidos'], ['Clara Nunes', 'Plano anual', 'Atrasada', '22 pedidos'], ['Davi Moura', 'Sem plano', 'Em dia', '1 pedido'], ['Elisa Faria', 'Plano mensal', 'Em dia', '9 pedidos'], ['Fábio Lins', 'Plano anual', 'Em dia', '31 pedidos'], ['Gilda Sá', 'Plano mensal', 'Atrasada', '5 pedidos'], ['Hugo Teles', 'Sem plano', 'Em dia', '2 pedidos'], ['Iara Melo', 'Plano anual', 'Em dia', '18 pedidos'], ['João Pires', 'Plano mensal', 'Em dia', '7 pedidos']];
// hora, quem, o que fez, antes, depois, grave
const FITA = [['Hoje', [['11:42', 'Rui', 'mudou o preço do Caderno de linho', 'R$ 52,00', 'R$ 48,00', 0], ['10:15', 'Clara', 'deu acesso de gerente a Davi', 'Vendas', 'Gerente', 1], ['09:03', 'Sistema', 'fez a cópia de segurança', '', '', 0]]], ['Ontem', [['18:20', 'Rui', 'apagou três clientes', '412 clientes', '409 clientes', 1], ['16:47', 'Clara', 'trocou o texto da página inicial', 'Bem-vindo', 'Papel que dura', 0], ['14:02', 'Davi', 'entrou de um aparelho novo', '', 'Celular, Recife', 1], ['09:30', 'Davi', 'publicou a oficina Caixa forrada', 'Rascunho', 'No ar', 0]]]];
const brasao = '<svg class="pp-l-brasao" viewBox="0 0 80 92" aria-hidden="true"><path d="M6 6h68v44c0 20-14 31-34 38C20 81 6 70 6 50z"/><path class="fio" d="M11 11h58v39c0 17-12 26-29 33C23 76 11 67 11 50z"/><path class="sol" d="M40 74V42M40 56l-12-9M40 52l12-9"/><circle class="sol" cx="40" cy="31" r="9"/><circle class="sol" cx="27" cy="40" r="6.5"/><circle class="sol" cx="53" cy="36" r="6.5"/></svg>';
const EDICOES = [['46', '1ª semana de novembro', 'A fila do balcão caiu pela metade', 'O agendamento pelo site começou na segunda-feira e já responde por quatro em cada dez atendimentos. A espera média foi de 22 para 11 minutos.', [['Atendimentos', '312', '298'], ['Espera, em minutos', '11', '22'], ['Processos concluídos', '64', '58'], ['Fora do prazo', '9', '12']], ['Aprovada a compra de 40 cadeiras', 'Criado o plantão de sexta-feira'], ['Contrato de limpeza vence em 12 dias']], ['47', '2ª semana de novembro', 'Treze processos aguardam o jurídico', 'O setor perdeu dois servidores no mês. Sem reforço, a pilha dobra até o fim do ano, e três casos passam do prazo já na próxima semana.', [['Atendimentos', '305', '312'], ['Espera, em minutos', '12', '11'], ['Processos concluídos', '51', '64'], ['Fora do prazo', '13', '9']], ['Autorizado o concurso para duas vagas'], ['Indicar quem responde pelo jurídico', 'Contrato de limpeza vence em 5 dias']], ['48', '3ª semana de novembro', 'O reforço chegou, e o atraso começou a ceder', 'Duas pessoas cedidas pelo arquivo assumiram os casos mais antigos. Dos treze processos parados, seis já saíram, e nenhum novo venceu.', [['Atendimentos', '321', '305'], ['Espera, em minutos', '10', '12'], ['Processos concluídos', '72', '51'], ['Fora do prazo', '7', '13']], ['Contrato de limpeza renovado por 12 meses', 'Mantido o plantão de sexta-feira'], ['Aprovar o calendário de 2027']]];
// objetivo, metas: [nome, medida, meta do ano, realizado por trimestre, responsável, justificativa]
const PLANO_M = [['I', 'Atender melhor', [['Responder em até 10 dias', '% dos pedidos', 90, [71, 80, 86, 91], 'Ouvidoria', 'O ganho veio da triagem no mesmo dia.'], ['Levar serviços para o site', 'serviços', 24, [4, 9, 13, 16], 'Tecnologia', 'Seis serviços dependem da assinatura digital, contratada só em agosto.']]], ['II', 'Cuidar do dinheiro', [['Reduzir o gasto com energia', '% a menos', 15, [3, 8, 12, 16], 'Administração', 'A troca das lâmpadas terminou em maio.'], ['Comprar por pregão', '% das compras', 80, [62, 64, 66, 69], 'Compras', 'Compras pequenas ainda são feitas uma a uma. O calendário anual deve juntar os pedidos.']]], ['III', 'Formar as pessoas', [['Horas de curso por servidor', 'horas', 40, [8, 21, 33, 42], 'Pessoal', 'Os cursos a distância dobraram a procura.']]]];
const CASOS = [['214', 'Poste apagado na rua do Rio', 27], ['209', 'Falta de vaga em curso', 33], ['221', 'Demora no balcão', 18], ['225', 'Calçada quebrada', 12], ['226', 'Elogio à equipe da portaria', 11], ['219', 'Cópia de contrato', 24], ['230', 'Site fora do ar no domingo', 5], ['232', 'Barulho de obra à noite', 3], ['216', 'Rampa sem corrimão', 26]];
const SETORES = [['Protocolo', [['Licença de obra', 1], ['Cópia de planta', 1], ['Mudança de endereço', 0]]], ['Cadastro', [['Matrícula 88', 3], ['Isenção de taxa', 4], ['Matrícula 91', 2], ['Revisão de área', 6], ['Segunda via', 1]]], ['Jurídico', [['Recurso 12', 31], ['Contrato 7', 24], ['Parecer da ponte', 22], ['Recurso 15', 19], ['Convênio 3', 16], ['Contrato 9', 12], ['Consulta 40', 9], ['Recurso 18', 7], ['Consulta 44', 3]]], ['Financeiro', [['Restituição 5', 8], ['Empenho 210', 4], ['Diária de curso', 2], ['Empenho 214', 1]]], ['Direção', [['Portaria 31', 2], ['Ofício 88', 1]]]];
const LIVRO_P = [['1.207', '27/11', 'Lia Prado', 'Requerimento', 'Segunda via de certidão'], ['1.206', '27/11', 'Escola Aurora', 'Ofício', 'Visita guiada em março'], ['1.205', '26/11', 'Otto Braga', 'Recurso', 'Multa por atraso'], ['1.204', '26/11', 'Papelaria Central', 'Proposta', 'Fornecimento de papel'], ['1.203', '25/11', 'Iara Melo', 'Requerimento', 'Licença para evento']];
const PAUTA_R = [['Aprovar a ata da reunião de outubro', 'A ata foi enviada a todos em 3 de novembro. Ninguém pediu correção.'], ['Calendário de reuniões de 2027', 'Proposta: segunda terça-feira de cada mês, às 14h, com recesso em janeiro.'], ['Compra do arquivo deslizante', 'Custo de R$ 84 mil. Libera uma sala de 30 metros quadrados para atendimento.']];
const CONSELHO = ['Ana Lima', 'Rui Costa', 'Marta Sá', 'João Pires', 'Clara Nunes'];
// número da casa, por impacto (5 a 1) e probabilidade (1 a 5)
const NIVEL = [[15, 19, 22, 24, 25], [10, 14, 18, 21, 23], [6, 9, 13, 17, 20], [3, 5, 8, 12, 16], [1, 2, 4, 7, 11]];
const PROB = ['Raro', 'Pouco provável', 'Provável', 'Muito provável', 'Quase certo'], IMP = ['Muito alto', 'Alto', 'Médio', 'Baixo', 'Muito baixo'];
// risco, [linha, coluna] hoje, [linha, coluna] depois, medida, responsável
const RISCOS = [['Perder dados por falha no servidor', [0, 2], [2, 1], 'Cópia diária fora do prédio', 'Tecnologia'], ['Contrato vencer sem substituto', [1, 3], [1, 0], 'Aviso 120 dias antes do fim', 'Compras'], ['Golpe por e-mail', [1, 4], [2, 2], 'Treino a cada seis meses', 'Tecnologia'], ['Falta de pessoal no balcão', [2, 3], [3, 2], 'Escala de reserva entre setores', 'Pessoal'], ['Infiltração no arquivo', [2, 1], [3, 0], 'Reparo do telhado em janeiro', 'Administração'], ['Atraso na publicação de atos', [3, 2], [4, 1], 'Conferência às sextas-feiras', 'Secretaria']];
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
{ id: 'l-varal', k: 'L110', g: 'Painéis ao vivo', n: 'Varal de comandas', b: 'layout cozinha kds pedidos restaurante oficina produção fila kitchen display', d: 'Pedidos pendurados na ordem de chegada. O papel muda de cor com a espera, e o total por item fica ao lado.', a: ['dados', 'pecas'], js: 1, l: 1, h: `
<div class="pp-l" id="l-va"><div class="pp-l-cozinha">
<div class="pp-l-linha"><div><h2>Cozinha</h2><p class="pp-suave" role="status" data-resumo></p></div>${segm('l-va-p', 'Praça', [['', 'Tudo'], ['quente', 'Chapa'], ['bebida', 'Bebidas']])}</div>
<ol class="pp-p-varal" style="--vao:24px">
${comanda('Mesa 4', 13, 'quente', [[2, 'Pão na chapa'], [1, 'Ovos mexidos', 'sem sal']])}
${comanda('Balcão', 9, 'bebida', [[3, 'Café coado']])}
${comanda('Mesa 11', 8, 'quente', [[1, 'Tapioca', 'alergia a leite'], [1, 'Pão na chapa']])}
${comanda('Entrega 52', 5, 'quente', [[4, 'Pão de queijo'], [2, 'Tapioca']])}
${comanda('Mesa 2', 3, 'bebida', [[1, 'Café coado'], [2, 'Suco de caju']])}
${comanda('Mesa 7', 1, 'quente', [[1, 'Ovos mexidos']])}
</ol>
<aside class="pp-l-totais"><h3>Falta preparar</h3><ul></ul><button type="button" class="pp-botao" data-novo>Chegou um pedido</button><button type="button" class="pp-botao pp-texto" data-desfaz hidden>Devolver</button></aside>
</div></div>
<script>{
  const raiz = document.querySelector('#l-va'), varal = raiz.querySelector('.pp-p-varal'), totais = raiz.querySelector('.pp-l-totais ul'), volta = raiz.querySelector('[data-desfaz]'); let ultima, mesa = 14;
  const conta = () => {
    const praca = raiz.querySelector('[name=l-va-p]:checked').value, soma = {}, vis = [...varal.children].filter(c => !(c.hidden = praca && c.dataset.praca !== praca)), tarde = vis.filter(c => c.dataset.espera === 'atraso').length;
    vis.forEach(c => c.querySelectorAll('li>button[aria-pressed=false]').forEach(b => { const n = b.querySelector('span').textContent; soma[n] = (soma[n] || 0) + +b.querySelector('b').textContent; }));
    totais.innerHTML = Object.entries(soma).sort((a, b) => b[1] - a[1]).map(x => '<li><b>' + x[1] + '</b>' + x[0] + '</li>').join('') || '<li>Nada na fila</li>';
    raiz.querySelector('[data-resumo]').textContent = vis.length + (vis.length === 1 ? ' pedido' : ' pedidos') + (tarde ? ', ' + tarde + (tarde === 1 ? ' atrasado' : ' atrasados') : ', nenhum atrasado');
  };
  raiz.addEventListener('change', conta); varal.addEventListener('pp-risca', conta);
  varal.addEventListener('pp-pronta', e => { ultima = e.detail; volta.textContent = 'Devolver ' + ultima.comanda.querySelector('strong').textContent; volta.hidden = false; conta(); });
  volta.addEventListener('click', () => { ultima.desfaz(); volta.hidden = true; conta(); });
  raiz.querySelector('[data-novo]').addEventListener('click', () => { const c = varal.querySelector('li')?.cloneNode(true) || ultima.comanda.cloneNode(true); c.dataset.minutos = 0; c.dataset.praca = 'quente'; c.querySelector('strong').textContent = 'Mesa ' + mesa++; c.querySelector('ul').innerHTML = '<li><button aria-pressed="false"><b>1</b><span>Tapioca</span></button></li><li><button aria-pressed="false"><b>2</b><span>Pão de queijo</span></button></li>'; varal.append(c); setTimeout(conta, 30); });
  setTimeout(conta, 60);
}</script>` },
{ id: 'l-saidas', k: 'L111', g: 'Painéis ao vivo', n: 'Letreiro de saídas', b: 'layout departure board split flap transporte entregas doca plataforma telão', d: 'Quadro de palhetas em tela cheia, para ler de longe. Só a letra que muda se move.', a: ['pecas'], js: 1, l: 1, h: `
<div class="pp-l" id="l-sa"><div class="pp-l-saidas" data-pp-papel="noite">
<header><h2>Saídas</h2><time></time><label class="pp-opcao"><input class="pp-chave" type="checkbox" role="switch" checked> Ao vivo</label></header>
<ol>
${SAIDAS.map(([h, d, c, s]) => `  <li data-doca="${c}"><time>${h}</time><span class="pp-p-letreiro" data-casas="10" data-texto="${d}"></span><b>${c}</b><span class="pp-p-letreiro" data-casas="10" data-texto="${s}"></span></li>`).join('\n')}
</ol>
<footer>${segm('l-sa-d', 'Doca', [['', 'Todas'], ['A', 'Doca A'], ['B', 'Doca B'], ['C', 'Doca C']])}<button type="button" class="pp-botao" data-parte>Dar partida ao primeiro</button></footer>
</div></div>
<script>{
  const raiz = document.querySelector('#l-sa'), li = [...raiz.querySelectorAll('li')], vivo = raiz.querySelector('[role=switch]'), PROX = { 'No horário': 'Carregando', Atrasado: 'Carregando', Carregando: 'Partiu', Partiu: null }, NOVOS = ['Recife', 'Curitiba', 'Lençóis', 'Goiânia', 'Natal', 'Tiradentes']; let n = 0, min = 485;
  const poe = l => { const [d, s] = l.querySelectorAll('.pp-p-letreiro'); return { d, s }; }, pinta = l => { l.dataset.estado = poe(l).s.dataset.texto; };
  const passa = l => { const { d, s } = poe(l), v = PROX[s.dataset.texto]; if (v) s.dataset.texto = v; else { min += 15; l.querySelector('time').textContent = String(Math.floor(min / 60) % 24).padStart(2, '0') + ':' + String(min % 60).padStart(2, '0'); d.dataset.texto = NOVOS[n++ % 6]; s.dataset.texto = 'No horário'; l.parentElement.append(l); } pinta(l); };
  const primeiro = () => [...raiz.querySelectorAll('li:not([hidden])')][0];
  li.forEach(pinta); raiz.querySelector('[data-parte]').addEventListener('click', () => { const l = primeiro(), s = poe(l).s; if (s.dataset.texto === 'Partiu') passa(l); else { s.dataset.texto = 'Partiu'; pinta(l); } });
  raiz.addEventListener('change', e => { if (e.target.name === 'l-sa-d') li.forEach(l => l.hidden = e.target.value && l.dataset.doca !== e.target.value); });
  const hora = raiz.querySelector('header time'), bate = () => { if (!raiz.isConnected) return; hora.textContent = new Date().toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' }); if (vivo.checked) { const v = [...raiz.querySelectorAll('li:not([hidden])')]; passa(v[Math.floor(Math.random() * Math.min(3, v.length))]); } setTimeout(bate, 5000); };
  hora.textContent = new Date().toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' }); setTimeout(bate, 3500);
}</script>` },
{ id: 'l-predio', k: 'L112', g: 'Painéis ao vivo', n: 'Corte do prédio', b: 'layout building section hotel clínica escola salas quartos ocupação temperatura facility', d: 'O prédio desenhado em corte, com cada sala no seu lugar. Troque a camada e toque em uma sala.', a: ['dados'], js: 1, l: 1, h: `
<div class="pp-l" id="l-pr"><div class="pp-l-rua" data-pp-papel="azul">
<header class="pp-l-linha"><div><h2>Hotel Miramar</h2><p role="status" data-resumo></p></div>${segm('l-pr-c', 'Camada', [['ocupacao', 'Ocupação'], ['temperatura', 'Temperatura'], ['chamados', 'Chamados']])}</header>
<div class="pp-l-predio">
  <div class="pp-l-telhado" aria-hidden="true"></div>
${ANDARES.map(([a, s], n) => `  <section aria-label="${a}"><h3>${a}</h3><div>${s.map(q => `<button type="button" style="flex-grow:${q[1]}" data-andar="${n}" data-ocupacao="${q[2]}" data-temperatura="${q[3]}" data-chamados="${q[4]}"><strong>${q[0]}</strong><span></span></button>`).join('')}</div>${n ? '' : '<div class="pp-l-elevador" aria-hidden="true"><i></i></div>'}</section>`).join('\n')}
</div>
<aside class="pp-l-porta"><h3 data-nome></h3><dl class="pp-detalhes"><dt>Situação</dt><dd data-d="ocupacao"></dd><dt>Temperatura</dt><dd data-d="temperatura"></dd><dt>Chamados</dt><dd data-d="chamados"></dd></dl><button type="button" class="pp-botao pp-cor" data-age></button></aside>
</div></div>
<script>{
  const raiz = document.querySelector('#l-pr'), salas = [...raiz.querySelectorAll('.pp-l-predio button')]; let atual = salas[5];
  const texto = { ocupacao: v => v, temperatura: v => v + ' °C', chamados: v => +v ? v + (v === '1' ? ' chamado' : ' chamados') : 'Nenhum' };
  const tom = { ocupacao: v => ({ Livre: 'livre', Ocupado: 'cheio', Limpeza: 'meio', Aberto: 'cheio' })[v], temperatura: v => v >= 28 ? 'alto' : v >= 25 ? 'meio' : 'livre', chamados: v => +v > 1 ? 'alto' : +v ? 'meio' : 'nada' };
  const mostra = () => {
    const c = raiz.querySelector('[name=l-pr-c]:checked').value, n = f => salas.filter(f).length;
    salas.forEach(s => { s.lastElementChild.textContent = texto[c](s.dataset[c]); s.dataset.tom = tom[c](s.dataset[c]); s.setAttribute('aria-pressed', s === atual); });
    raiz.querySelector('[data-resumo]').textContent = { ocupacao: n(s => s.dataset.ocupacao === 'Livre') + ' quartos livres, ' + n(s => s.dataset.ocupacao === 'Limpeza') + ' em limpeza', temperatura: n(s => s.dataset.temperatura >= 28) + ' salas quentes demais', chamados: salas.reduce((t, s) => t + +s.dataset.chamados, 0) + ' chamados abertos' }[c];
    raiz.querySelector('[data-nome]').textContent = atual.firstElementChild.textContent; raiz.querySelectorAll('[data-d]').forEach(d => d.textContent = texto[d.dataset.d](atual.dataset[d.dataset.d]));
    raiz.querySelector('.pp-l-elevador i').style.transform = 'translateY(' + atual.dataset.andar * 100 + '%)';
    const b = raiz.querySelector('[data-age]'); b.textContent = +atual.dataset.chamados ? 'Resolver um chamado' : atual.dataset.temperatura >= 28 ? 'Ligar a ventilação' : atual.dataset.ocupacao === 'Limpeza' ? 'Liberar o quarto' : 'Abrir um chamado';
  };
  salas.forEach(s => s.addEventListener('click', () => { atual = s; mostra(); })); raiz.addEventListener('change', mostra);
  raiz.querySelector('[data-age]').addEventListener('click', () => { const d = atual.dataset; if (+d.chamados) d.chamados--; else if (d.temperatura >= 28) d.temperatura = 24; else if (d.ocupacao === 'Limpeza') d.ocupacao = 'Livre'; else d.chamados = 1; mostra(); }); mostra();
}</script>` },
{ id: 'l-relogio', k: 'L113', g: 'Painéis ao vivo', n: 'Relógio do dia', b: 'layout radial 24 horas disco movimento pico escala turno circular', d: 'O dia inteiro em um disco. Arraste o ponteiro e o centro mostra aquela hora.', a: ['dados'], js: 1, l: 1, h: `
<div class="pp-l" id="l-re"><div class="pp-l-relogio">
<header><h2>Atendimentos de ontem</h2><p>Arraste o ponteiro ou use as setas do teclado.</p></header>
<div class="pp-l-disco" role="slider" tabindex="0" aria-label="Hora" aria-valuemin="0" aria-valuemax="23" aria-valuenow="10">
<svg viewBox="0 0 400 400" aria-hidden="true"><circle class="base" cx="200" cy="200" r="196"/><path class="noite" d="M200 200V4A196 196 0 0 1 396 200A196 196 0 0 1 200 4" /><g class="dia">${HORAS.map((v, h) => fatia(h, v)).join('')}</g><g class="nums">${[0, 3, 6, 9, 12, 15, 18, 21].map(h => { const a = (h * 15 - 90 + 7.5) * Math.PI / 180; return `<text x="${(200 + 183 * Math.cos(a)).toFixed(1)}" y="${(205 + 183 * Math.sin(a)).toFixed(1)}">${h}h</text>`; }).join('')}</g><g class="ponteiro"><path d="M200 112V22"/><circle cx="200" cy="22" r="13"/></g></svg>
<div><span data-hora></span><strong data-valor></strong><span>atendimentos</span></div></div>
<section class="pp-l-hora"><h3 data-titulo></h3><dl class="pp-detalhes"><dt>Espera média</dt><dd data-espera></dd><dt>Atendentes</dt><dd data-gente></dd><dt>Por atendente</dt><dd data-carga></dd></dl><p data-diz></p></section>
<section class="pp-l-turnos"><h3>Turnos</h3><div class="pp-fila"><button type="button" class="pp-botao" data-vai="2">Madrugada</button><button type="button" class="pp-botao" data-vai="10">Manhã</button><button type="button" class="pp-botao" data-vai="15">Tarde</button><button type="button" class="pp-botao" data-vai="20">Noite</button></div></section>
</div></div>
<script>{
  const raiz = document.querySelector('#l-re'), disco = raiz.querySelector('.pp-l-disco'), pontas = [...raiz.querySelectorAll('[data-h]')], V = ${JSON.stringify(HORAS)}, G = [2, 2, 2, 2, 2, 2, 3, 4, 6, 6, 6, 6, 4, 4, 6, 6, 6, 5, 4, 3, 3, 2, 2, 2]; let hora = 10, giro = 157.5;
  const vai = h => {
    h = (h + 24) % 24; const alvo = h * 15 + 7.5; giro += ((alvo - giro + 540) % 360) - 180; hora = h; const v = V[h], g = G[h], c = v / g, T = (a, b) => { raiz.querySelector(a).textContent = b; };
    raiz.querySelector('.ponteiro').style.transform = 'rotate(' + giro + 'deg)'; pontas.forEach((p, i) => p.toggleAttribute('data-atual', i === h));
    const nome = h + 'h às ' + (h + 1) % 24 + 'h'; disco.setAttribute('aria-valuenow', h); disco.setAttribute('aria-valuetext', nome + ', ' + v + ' atendimentos');
    T('[data-hora]', nome); T('[data-valor]', v); T('[data-titulo]', 'Das ' + nome); T('[data-gente]', g); T('[data-carga]', c.toLocaleString('pt-BR', { maximumFractionDigits: 1 })); T('[data-espera]', Math.round(2 + c * c / 4) + ' min');
    T('[data-diz]', c > 8 ? 'Falta gente nesta hora: cada atendente cuidou de mais de oito pessoas.' : c < 2 ? 'Sobra gente nesta hora.' : 'A equipe deu conta desta hora.');
  };
  const de = e => { const q = disco.getBoundingClientRect(), a = Math.atan2(e.clientY - q.top - q.height / 2, e.clientX - q.left - q.width / 2) * 180 / Math.PI + 90; vai(Math.floor((a + 360) % 360 / 15)); };
  disco.addEventListener('pointerdown', e => { if (e.button) return; disco.setPointerCapture(e.pointerId); disco.dataset.pega = ''; disco.focus({ preventScroll: true }); de(e); }); disco.addEventListener('pointermove', e => { if ('pega' in disco.dataset) de(e); });
  ['pointerup', 'pointercancel'].forEach(t => disco.addEventListener(t, () => delete disco.dataset.pega));
  disco.addEventListener('keydown', e => { const m = { ArrowRight: 1, ArrowUp: 1, ArrowLeft: -1, ArrowDown: -1 }[e.key]; if (m) { e.preventDefault(); vai(hora + m); } });
  raiz.querySelectorAll('[data-vai]').forEach(b => b.addEventListener('click', () => vai(+b.dataset.vai))); vai(10);
}</script>` },
{ id: 'l-causas', k: 'L114', g: 'Entender e decidir', n: 'Árvore de resultado', b: 'layout metric tree kpi simulação cenário e se causas lucro driver', d: 'O resultado de um lado e o que o causa do outro, ligados por barbante. Mude uma causa e veja o efeito chegar.', a: ['pecas'], js: 1, l: 1, h: `
<div class="pp-l" id="l-ca"><div class="pp-l-causas">
<header class="pp-l-linha"><div><h2>O que move o lucro</h2><p class="pp-suave">Mexa nos controles para testar um cenário.</p></div><button type="button" class="pp-botao" data-volta disabled>Voltar ao real</button></header>
<div class="pp-p-ligados pp-l-arvore">
${no('lucro', '', 1, 'Lucro do mês', '', ' pp-l-raiz')}
${no('receita', 'lucro', 2, 'Receita')}
${no('pedidos', 'receita', 3, 'Pedidos')}
${no('visitas', 'pedidos', 4, 'Visitas', causa('visitas', 5000, 20000, 500, 12000))}
${no('conversao', 'pedidos', 4, 'Viram pedido', causa('conversao', 1, 6, .1, 3))}
${no('ticket', 'receita', 3, 'Valor médio', causa('ticket', 40, 140, 5, 85))}
${no('custo', 'lucro', 2, 'Custos')}
${no('material', 'custo', 3, 'Material por pedido', causa('material', 10, 60, 1, 32))}
${no('fixo', 'custo', 3, 'Custo fixo', causa('fixo', 5000, 20000, 500, 11000))}
</div></div></div>
<script>{
  const raiz = document.querySelector('#l-ca'), campos = [...raiz.querySelectorAll('input')], inicio = Object.fromEntries(campos.map(c => [c.name, +c.value])), R = v => 'R$ ' + Math.round(v).toLocaleString('pt-BR'), PAI = { visitas: 'pedidos', conversao: 'pedidos', pedidos: 'receita', ticket: 'receita', material: 'custo', fixo: 'custo', receita: 'lucro', custo: 'lucro' };
  const forma = { visitas: v => v.toLocaleString('pt-BR'), conversao: v => v.toLocaleString('pt-BR') + '%', pedidos: v => Math.round(v).toLocaleString('pt-BR'), ticket: R, material: R, fixo: R, receita: R, custo: R, lucro: R };
  const calcula = x => { const p = x.visitas * x.conversao / 100, r = p * x.ticket, c = p * x.material + x.fixo; return { ...x, pedidos: p, receita: r, custo: c, lucro: r - c }; }, real = calcula(inicio);
  const mostra = () => {
    const a = calcula(Object.fromEntries(campos.map(c => [c.name, +c.value])));
    for (const k in a) { raiz.querySelector('[data-v=' + k + ']').textContent = forma[k](a[k]); const d = (a[k] - real[k]) / Math.abs(real[k]) * 100, s = raiz.querySelector('[data-dif=' + k + ']'), bom = /custo|material|fixo/.test(k) ? d < 0 : d > 0; s.textContent = Math.abs(d) < .5 ? '' : Math.abs(Math.round(d)) + '% ' + (d > 0 ? 'a mais' : 'a menos'); s.dataset.tipo = bom ? 'ok' : 'erro'; }
    raiz.querySelector('.pp-l-raiz').toggleAttribute('data-ruim', a.lucro < 0); raiz.querySelector('[data-volta]').disabled = campos.every(c => +c.value === inicio[c.name]);
  };
  raiz.addEventListener('input', mostra);
  raiz.addEventListener('change', async e => { let k = e.target.name; while (PAI[k]) { await PaperUI.correr('#l-ca-' + k, '#l-ca-' + PAI[k]); k = PAI[k]; } });
  raiz.querySelector('[data-volta]').addEventListener('click', () => { campos.forEach(c => { c.value = inicio[c.name]; PaperUI.atualizar(c.parentElement); }); mostra(); }); mostra();
}</script>` },
{ id: 'l-verba', k: 'L115', g: 'Entender e decidir', n: 'Mesa de controles', b: 'layout console mixer verba orçamento canais fader alocação simulador', d: 'Uma verba fixa repartida em colunas. Subir uma desce as outras, e o visor mostra o resultado.', a: ['entrada'], js: 1, l: 1, h: `
<div class="pp-l" id="l-ve"><div class="pp-l-console" data-pp-papel="kraft">
<header><div><h2>Verba de abril</h2><p>R$ 12.000 em seis canais</p></div><div class="pp-l-visor" role="status"><div><span>Pedidos previstos</span><strong data-pedidos></strong></div><div><span>Custo de cada um</span><strong data-custo></strong></div></div></header>
<div class="pp-l-faders">
${CANAIS.map(([n, v]) => `  <div class="pp-l-fader"><output></output><span class="pp-coluna"><input type="range" min="0" max="8000" step="100" value="${v}" aria-label="${n}, em reais"></span><strong>${n}</strong><small></small><button type="button" class="pp-botao pp-pequeno" data-trava aria-pressed="false" aria-label="Travar ${n}">Travar</button></div>`).join('\n')}
</div>
<footer><button type="button" class="pp-botao pp-cor" data-melhor>Buscar mais pedidos</button><button type="button" class="pp-botao" data-igual>Partes iguais</button><button type="button" class="pp-botao pp-texto" data-volta>Voltar ao começo</button></footer>
</div></div>
<script>{
  const raiz = document.querySelector('#l-ve'), F = [...raiz.querySelectorAll('.pp-l-fader')], C = F.map(f => f.querySelector('input')), INI = ${JSON.stringify(CANAIS.map(c => c[1]))}, MEIO = ${JSON.stringify(CANAIS.map(c => c[2]))}, TETO = [190, 160, 70, 90, 80, 60], TOTAL = 12000; let v = [...INI];
  const pedidos = (i, x) => TETO[i] * x / (x + MEIO[i] / 2), solto = i => F[i].querySelector('button').getAttribute('aria-pressed') !== 'true';
  const mostra = () => { let t = 0; F.forEach((f, i) => { const p = pedidos(i, v[i]); t += p; C[i].value = v[i]; f.querySelector('output').textContent = 'R$ ' + v[i].toLocaleString('pt-BR'); f.querySelector('small').textContent = Math.round(p) + ' pedidos'; f.querySelector('.pp-coluna').style.setProperty('--pp-v', v[i] / 8000); }); raiz.querySelector('[data-pedidos]').textContent = Math.round(t); raiz.querySelector('[data-custo]').textContent = 'R$ ' + (TOTAL / t).toLocaleString('pt-BR', { minimumFractionDigits: 2, maximumFractionDigits: 2 }); };
  // o que um canal ganha sai dos outros soltos, na proporção do que cada um tem
  const poe = (i, novo) => {
    const outros = v.map((_, k) => k).filter(k => k !== i && solto(k)), tem = outros.reduce((s, k) => s + v[k], 0); if (!outros.length) return mostra();
    novo = Math.max(v[i] + tem - outros.length * 8000, Math.min(novo, v[i] + tem)); const sobra = v[i] + tem - novo; let resta = sobra;
    outros.forEach((k, n) => { const x = n === outros.length - 1 ? resta : Math.min(8000, Math.round((tem ? v[k] / tem : 1 / outros.length) * sobra / 100) * 100); v[k] = Math.min(x, resta); resta -= v[k]; }); v[i] = novo;
    const f = v.map((x, k) => k).find(k => v[k] > 8000); if (f !== undefined) { let e = v[f] - 8000; v[f] = 8000; for (const k of outros) { const c = Math.min(e, 8000 - v[k]); if (k !== f) { v[k] += c; e -= c; } } } mostra();
  };
  C.forEach((c, i) => c.addEventListener('input', () => poe(i, +c.value)));
  const anda = para => { const de = [...v], t0 = performance.now(), dur = PaperUI.util.calmo() ? 1 : 420; const q = t => { const k = Math.min(1, (t - t0) / dur), s = 1 - (1 - k) ** 3; v = de.map((d, i) => Math.round((d + (para[i] - d) * s) / 100) * 100); if (k === 1) v = [...para]; mostra(); if (k < 1) requestAnimationFrame(q); }; requestAnimationFrame(q); };
  const livres = () => v.map((_, k) => k).filter(solto), verba = () => TOTAL - v.reduce((s, x, k) => s + (solto(k) ? 0 : x), 0);
  raiz.querySelector('[data-melhor]').addEventListener('click', () => { const n = v.map((x, k) => solto(k) ? 0 : x), l = livres(); let r = verba(); while (r > 0 && l.length) { const k = l.filter(k => n[k] < 8000).reduce((a, b) => pedidos(b, n[b] + 100) - pedidos(b, n[b]) > pedidos(a, n[a] + 100) - pedidos(a, n[a]) ? b : a); n[k] += 100; r -= 100; } anda(n); });
  raiz.querySelector('[data-igual]').addEventListener('click', () => { const l = livres(), n = [...v]; let r = verba(); l.forEach((k, i) => { n[k] = Math.round(r / (l.length - i) / 100) * 100; r -= n[k]; }); anda(n); });
  const destrava = b => { b.setAttribute('aria-pressed', 'false'); b.textContent = 'Travar'; b.parentElement.removeAttribute('data-preso'); };
  raiz.querySelector('[data-volta]').addEventListener('click', () => { raiz.querySelectorAll('[data-trava]').forEach(destrava); C.forEach(c => c.disabled = false); anda(INI); });
  raiz.querySelectorAll('[data-trava]').forEach((b, i) => b.addEventListener('click', () => { const s = b.getAttribute('aria-pressed') !== 'true'; if (s) { b.setAttribute('aria-pressed', 'true'); b.textContent = 'Travado'; b.parentElement.dataset.preso = ''; } else destrava(b); C[i].disabled = s; })); mostra();
}</script>` },
{ id: 'l-automacao', k: 'L116', g: 'Entender e decidir', n: 'Bancada de automação', b: 'layout workflow builder nós fluxo regra gatilho automação execução node canvas', d: 'Passos ligados por barbante sobre papel quadriculado. Teste um pedido e veja por onde ele passa.', a: ['dados', 'pecas'], js: 1, l: 1, h: `
<div class="pp-l" id="l-au"><div class="pp-l-bancada">
<header class="pp-l-linha"><div><h2>Aprovar pedidos</h2><p class="pp-suave" data-uso>Usada 48 vezes neste mês</p></div><label class="pp-opcao"><input class="pp-chave" type="checkbox" role="switch" checked> <span>Ligada</span></label></header>
<div class="pp-p-ligados pp-l-quadriculado">
${PASSOS.map(([i, l, x, y, r, t, c]) => `  <button type="button" class="pp-l-passo" id="l-au-${i}"${l ? ` data-liga="#l-au-${l}"` : ''} style="--x:${x}%;--y:${y}%;--c:${c}" aria-pressed="${i === 'a'}"><small>${r}</small><strong>${t}</strong><i></i></button>`).join('\n')}
</div>
<section class="pp-l-teste"><div><h3>Testar com um pedido de</h3>${segm('l-au-v', 'Valor do pedido', [['120', 'R$ 120'], ['800', 'R$ 800']])}<button type="button" class="pp-botao pp-cor" data-testa>Testar</button></div>
<div><h3 data-nome></h3><dl class="pp-detalhes"><dt>Recebe</dt><dd data-entra></dd><dt>Entrega</dt><dd data-sai></dd></dl></div>
<div><h3>Últimos testes</h3><ol class="pp-l-rodadas"><li>Nenhum ainda</li></ol></div></section>
</div></div>
<script>{
  const raiz = document.querySelector('#l-au'), P = [...raiz.querySelectorAll('.pp-l-passo')], S = i => raiz.querySelector('#l-au-' + i), b = raiz.querySelector('[data-testa]'), lista = raiz.querySelector('ol'); let sel = S('a'), n = 0;
  const INFO = { a: ['Um pedido novo da loja', v => 'Pedido 311, R$ ' + v], b: ['O valor do pedido', v => v > 500 ? 'Sim, passa de R$ 500' : 'Não passa de R$ 500'], c: ['Pedidos acima de R$ 500', v => 'A resposta da Ana'], d: ['Pedidos até R$ 500', v => 'Pedido aprovado'], e: ['O pedido aprovado', v => 'E-mail para o cliente'] };
  const valor = () => +raiz.querySelector('[name=l-au-v]:checked').value;
  const mostra = () => { const [e, s] = INFO[sel.id.slice(-1)]; P.forEach(p => p.setAttribute('aria-pressed', p === sel)); raiz.querySelector('[data-nome]').textContent = sel.querySelector('strong').textContent; raiz.querySelector('[data-entra]').textContent = e; raiz.querySelector('[data-sai]').textContent = s(valor()); };
  P.forEach(p => p.addEventListener('click', () => { sel = p; mostra(); })); const limpa = () => P.forEach(p => { delete p.dataset.feito; p.removeAttribute('data-solto'); p.querySelector('i').textContent = ''; });
  raiz.addEventListener('change', e => { if (e.target.type === 'radio') { limpa(); mostra(); } else { e.target.nextElementSibling.textContent = e.target.checked ? 'Ligada' : 'Desligada'; raiz.querySelector('.pp-l-quadriculado').toggleAttribute('data-parada', !e.target.checked); } });
  b.addEventListener('click', async () => {
    if (b.ariaBusy === 'true') return; b.ariaBusy = 'true'; limpa(); const v = valor(), rota = ['a', 'b', v > 500 ? 'c' : 'd', 'e']; S(v > 500 ? 'd' : 'c').setAttribute('data-solto', '');
    for (let i = 0; i < 4; i++) { if (!raiz.isConnected) return; sel = S(rota[i]); sel.dataset.feito = ''; sel.querySelector('i').textContent = 'Feito'; mostra(); if (i < 3) { await new Promise(f => setTimeout(f, 260)); await PaperUI.correr('#l-au-' + rota[i], '#l-au-' + rota[i + 1]); } }
    if (!n++) lista.innerHTML = ''; const li = document.createElement('li'); li.textContent = 'Teste ' + n + ', R$ ' + v + ': ' + (v > 500 ? 'foi para a Ana' : 'aprovado na hora'); lista.prepend(li); if (lista.children.length > 3) lista.lastElementChild.remove(); b.ariaBusy = 'false';
  }); mostra();
}</script>` },
{ id: 'l-conferencia', k: 'L117', g: 'Entender e decidir', n: 'Conferência de contas', b: 'layout conciliação bancária extrato livro-caixa reconciliation match diferença', d: 'Dois livros abertos frente a frente. Escolha dos dois lados, e o que fecha é preso com clipe.', a: ['dados'], js: 1, l: 1, h: `
<div class="pp-l" id="l-co"><div class="pp-l-confere">
<header class="pp-l-linha"><div><h2>Conferir março</h2><p class="pp-suave" role="status" data-resta></p></div><button type="button" class="pp-botao" data-sugere>Achar um par</button></header>
<div class="pp-l-so-estreita">${segm('l-co-l', 'Livro à mostra', [['b', 'Banco'], ['l', 'Livro']])}</div>
<div class="pp-l-livros" data-ver="b">
  <section><h3>Extrato do banco</h3><ul>${conta(BANCO, 'b')}</ul></section>
  <section><h3>Livro da loja</h3><ul>${conta(LIVRO, 'l')}</ul></section>
</div>
<div class="pp-l-fecho" role="status"><span>Banco <b data-soma="b"></b></span><span>Livro <b data-soma="l"></b></span><strong data-dif></strong><button type="button" class="pp-botao pp-cor" data-prende disabled>Prender</button></div>
<section class="pp-l-presos" hidden><h3>Conferidos</h3><ul></ul></section>
</div></div>
<script>{
  const raiz = document.querySelector('#l-co'), B = [...raiz.querySelectorAll('.pp-l-livros button')], N = v => (Math.round(v * 100) / 100 || 0).toLocaleString('pt-BR', { minimumFractionDigits: 2 }), pres = raiz.querySelector('[data-prende]'), presos = raiz.querySelector('.pp-l-presos'), livros = raiz.querySelector('.pp-l-livros');
  const livres = l => B.filter(b => b.dataset.lado === l && !b.parentElement.hidden), sel = l => livres(l).filter(b => b.getAttribute('aria-pressed') === 'true'), soma = a => a.reduce((s, b) => s + +b.dataset.valor, 0);
  const mostra = () => {
    const b = sel('b'), l = sel('l'), d = Math.round((soma(b) - soma(l)) * 100) / 100, dois = b.length && l.length; raiz.querySelector('[data-soma=b]').textContent = N(soma(b)); raiz.querySelector('[data-soma=l]').textContent = N(soma(l));
    const x = raiz.querySelector('[data-dif]'); x.textContent = !dois ? 'Escolha dos dois lados' : d ? 'Diferença de ' + N(Math.abs(d)) : 'Fecha certo'; x.dataset.tipo = !dois ? '' : d ? 'erro' : 'ok'; pres.disabled = !dois; pres.textContent = dois && d ? 'Prender com ajuste' : 'Prender'; pres.ajuste = d;
    const n = livres('b').length; raiz.querySelector('[data-resta]').textContent = n ? n + (n === 1 ? ' linha do banco sem par' : ' linhas do banco sem par') : 'Tudo conferido';
  };
  B.forEach(b => b.addEventListener('click', () => { b.setAttribute('aria-pressed', b.getAttribute('aria-pressed') !== 'true'); mostra(); }));
  raiz.addEventListener('change', e => livros.dataset.ver = e.target.value);
  raiz.querySelector('[data-sugere]').addEventListener('click', () => {
    B.forEach(b => b.setAttribute('aria-pressed', 'false')); const L = livres('l');
    for (const b of livres('b')) { const v = +b.dataset.valor, um = L.find(x => +x.dataset.valor === v), par = um ? [um] : L.flatMap((x, i) => L.slice(i + 1).map(y => [x, y])).find(p => Math.abs(soma(p) - v) < .005); if (par) { [b, ...par].forEach(x => x.setAttribute('aria-pressed', 'true')); return mostra(); } }
    const b = livres('b')[0]; if (b) { const v = +b.dataset.valor, perto = L.sort((x, y) => Math.abs(x.dataset.valor - v) - Math.abs(y.dataset.valor - v))[0]; [b, perto].forEach(x => x?.setAttribute('aria-pressed', 'true')); mostra(); PaperUI.aviso('Nenhum par fecha certo. Este é o mais próximo.', { tipo: 'atencao' }); } else PaperUI.aviso('Não falta nada para conferir.', { tipo: 'ok' });
  });
  pres.addEventListener('click', () => {
    const g = [...sel('b'), ...sel('l')], li = document.createElement('li'); li.innerHTML = '<div>' + g.map(b => '<span>' + b.querySelector('span').textContent + '</span>').join('') + (pres.ajuste ? '<span>Ajuste de ' + N(pres.ajuste) + '</span>' : '') + '</div><b>' + N(soma(sel('b'))) + '</b><button type="button" class="pp-botao pp-pequeno">Soltar</button>';
    g.forEach(b => { b.setAttribute('aria-pressed', 'false'); b.parentElement.hidden = true; }); presos.hidden = false; presos.querySelector('ul').prepend(li); mostra(); li.querySelector('button').focus({ preventScroll: true });
    li.querySelector('button').addEventListener('click', () => { g.forEach(b => b.parentElement.hidden = false); li.remove(); presos.hidden = !presos.querySelector('li'); mostra(); });
  }); mostra();
}</script>` },
{ id: 'l-permissoes', k: 'L118', g: 'Administração', n: 'Papéis e permissões', b: 'layout matriz roles permissions acesso cargos rbac usuários admin', d: 'Cargos em colunas, ações em linhas e três estados em cada furo. Ao lado, o que aquele cargo enxerga.', a: [], js: 1, l: 1, h: `
<div class="pp-l" id="l-pe"><div class="pp-l-acessos">
<header class="pp-l-linha"><div><h2>Quem pode o quê</h2><div class="pp-l-legenda-furos"><span><i data-n="2"></i>Tudo</span><span><i data-n="1"></i>Só o que é seu</span><span><i data-n="0"></i>Nada</span></div></div></header>
<div class="pp-l-so-estreita">${segm('l-pe-c', 'Cargo', CARGOS.map((c, i) => [String(i), c[0]]), '1')}</div>
<div class="pp-l-matriz" data-ver="1"><table><thead><tr><td></td>${CARGOS.map((c, i) => `<th scope="col" data-col="${i}" style="--c:${c[2]}"><button type="button" aria-pressed="${i === 1}">${c[0]}<small>${c[1]} ${c[1] > 1 ? 'pessoas' : 'pessoa'}</small></button></th>`).join('')}</tr></thead>
${REGRAS.map(([g, l]) => `<tbody><tr><th colspan="5" scope="rowgroup">${g}</th></tr>${l.map(([t, v]) => `<tr><th scope="row">${t}</th>${CARGOS.map((c, i) => `<td data-col="${i}"><button type="button" class="pp-l-furo" data-n="${v[i]}" data-acao="${t}" data-cargo="${c[0]}"${i ? '' : ' disabled'}></button></td>`).join('')}</tr>`).join('')}</tbody>`).join('\n')}
</table></div>
<aside class="pp-l-visao"><h3>O que <span data-cargo-visto></span> vê</h3><div class="pp-l-janelinha"><nav aria-label="Menu na visão do cargo"><ul></ul></nav><div><strong>Pedidos</strong><p data-frase></p><div class="pp-fila" data-botoes></div></div></div></aside>
<div class="pp-l-salvar" hidden><strong role="status"></strong><div class="pp-fila"><button type="button" class="pp-botao" data-descarta>Desfazer</button><button type="button" class="pp-botao pp-cor" data-salva>Salvar</button></div></div>
</div></div>
<script>{
  const raiz = document.querySelector('#l-pe'), F = [...raiz.querySelectorAll('.pp-l-furo')], cab = [...raiz.querySelectorAll('thead button')], barra = raiz.querySelector('.pp-l-salvar'), NOME = ['nada', 'só o que é seu', 'tudo'], CARGO = ['a dona', 'a gerência', 'a equipe de vendas', 'um convidado']; let ver = 1, salvo = F.map(f => f.dataset.n);
  const mostra = () => {
    F.forEach(f => f.setAttribute('aria-label', f.dataset.acao + ', ' + f.dataset.cargo + ': ' + NOME[f.dataset.n])); cab.forEach((b, i) => b.setAttribute('aria-pressed', i === ver)); raiz.querySelector('.pp-l-matriz').dataset.ver = ver; raiz.querySelectorAll('[data-col]').forEach(c => c.toggleAttribute('data-visto', +c.dataset.col === ver));
    raiz.querySelectorAll('[name=l-pe-c]').forEach(r => r.checked = +r.value === ver); PaperUI.atualizar(raiz.querySelector('.pp-segmentado'));
    const pode = Object.fromEntries(F.filter((f, i) => i % 4 === ver).map(f => [f.dataset.acao, +f.dataset.n])), menu = [['Pedidos', 'Ver pedidos'], ['Clientes', 'Ver clientes'], ['Relatórios', 'Ver relatórios'], ['Equipe', 'Convidar pessoas'], ['Conta bancária', 'Trocar conta bancária']];
    raiz.querySelector('[data-cargo-visto]').textContent = CARGO[ver]; raiz.querySelector('.pp-l-janelinha ul').innerHTML = menu.map(m => '<li' + (pode[m[1]] ? '' : ' data-sem') + '>' + m[0] + (pode[m[1]] ? '' : '<span class="pp-oculto">, sem acesso</span>') + '</li>').join('');
    raiz.querySelector('[data-frase]').textContent = ['Não abre esta página.', 'Vê 6 pedidos, os que são seus.', 'Vê todos os 128 pedidos.'][pode['Ver pedidos']];
    raiz.querySelector('[data-botoes]').innerHTML = pode['Ver pedidos'] ? [['Editar', 'Editar pedidos'], ['Devolver', 'Devolver dinheiro']].filter(b => pode[b[1]]).map(b => '<span class="pp-selo">' + b[0] + '</span>').join('') : '';
    const n = F.filter((f, i) => f.dataset.n !== salvo[i]).length; barra.hidden = !n; barra.querySelector('strong').textContent = n + (n === 1 ? ' mudança' : ' mudanças') + ' por salvar';
  };
  F.forEach((f, i) => f.addEventListener('click', () => { f.dataset.n = (+f.dataset.n + 2) % 3; ver = i % 4; mostra(); })); cab.forEach((b, i) => b.addEventListener('click', () => { ver = i; mostra(); }));
  raiz.addEventListener('change', e => { ver = +e.target.value; mostra(); });
  raiz.querySelector('[data-descarta]').addEventListener('click', () => { F.forEach((f, i) => f.dataset.n = salvo[i]); mostra(); }); raiz.querySelector('[data-salva]').addEventListener('click', () => { salvo = F.map(f => f.dataset.n); mostra(); PaperUI.aviso('Permissões salvas', { tipo: 'ok' }); }); mostra();
}</script>` },
{ id: 'l-cascata', k: 'L119', g: 'Administração', n: 'Colunas em cascata', b: 'layout miller columns catálogo categorias hierarquia navegador arquivos produtos', d: 'Cada escolha abre a folha seguinte, e o caminho inteiro continua à vista. Setas do teclado também andam.', a: ['dados'], js: 1, l: 1, h: `
<div class="pp-l" id="l-cs"><div class="pp-l-cascata">
<header class="pp-l-linha"><h2>Catálogo</h2><button type="button" class="pp-botao" data-volta-nivel>Voltar um nível</button></header>
<div class="pp-l-colunas"></div>
</div></div>
<script>{
  const raiz = document.querySelector('#l-cs'), area = raiz.querySelector('.pp-l-colunas'), LOJA = ${JSON.stringify(LOJA)}, ehPasta = n => Array.isArray(n[1]), quantos = n => ehPasta(n) ? n[1].reduce((s, x) => s + quantos(x), 0) : 1; let via = [0, 0, 0];
  const no = p => p.reduce((n, i) => n[1][i], LOJA);
  const folha = (n, k) => ehPasta(n) ? '<h3>' + n[0] + '</h3><ul>' + n[1].map((x, i) => '<li><button type="button" data-k="' + k + '" data-i="' + i + '"' + (via[k] === i ? ' aria-current="true"' : '') + '><span>' + x[0] + '</span><small>' + (ehPasta(x) ? quantos(x) : 'R$ ' + x[1]) + '</small></button></li>').join('') + '</ul>'
    : '<div class="pp-l-capa" style="--c:' + n[3] + '"></div><h3>' + n[0] + '</h3><dl class="pp-detalhes"><dt>Preço</dt><dd>R$ ' + n[1] + ',00</dd><dt>Estoque</dt><dd>' + n[2] + '</dd></dl><div class="pp-numero"><button type="button" class="pp-botao" data-pp-passo="-1" aria-label="Tirar dez">−</button><input type="number" value="' + n[2] + '" min="' + n[2] % 10 + '" max="9999" step="10" aria-label="Estoque"><button type="button" class="pp-botao" data-pp-passo="1" aria-label="Somar dez">+</button></div>';
  const mostra = (de = 0, foco) => {
    while (area.children.length > Math.max(de, 0)) area.lastElementChild.remove();
    for (let k = area.children.length; k <= via.length; k++) { const s = document.createElement('section'); s.style.setProperty('--k', k); s.innerHTML = folha(no(via.slice(0, k)), k); if (!ehPasta(no(via.slice(0, k)))) s.className = 'pp-l-item'; if (de) s.dataset.entra = ''; area.append(s); }
    raiz.querySelector('[data-volta-nivel]').disabled = !via.length; area.scrollTo({ left: 1e4, behavior: de && !PaperUI.util.calmo() ? 'smooth' : 'auto' }); if (foco) area.querySelector('[data-k="' + foco[0] + '"][data-i="' + foco[1] + '"]')?.focus({ preventScroll: true });
  };
  const escolhe = (k, i) => { via = [...via.slice(0, k), i]; area.children[k].querySelectorAll('button').forEach((b, n) => n === i ? b.setAttribute('aria-current', 'true') : b.removeAttribute('aria-current')); mostra(k + 1, [k, i]); };
  area.addEventListener('click', e => { const b = e.target.closest('[data-k]'); if (b) escolhe(+b.dataset.k, +b.dataset.i); });
  area.addEventListener('input', e => { const n = no(via); n[2] = +e.target.value; e.target.closest('section').querySelector('dd:last-of-type').textContent = n[2]; });
  area.addEventListener('keydown', e => { const b = e.target.closest('[data-k]'); if (!b) return; const k = +b.dataset.k, i = +b.dataset.i, n = area.children[k].querySelectorAll('button').length; if (e.key === 'ArrowDown' || e.key === 'ArrowUp') { e.preventDefault(); escolhe(k, Math.max(0, Math.min(n - 1, i + (e.key === 'ArrowDown' ? 1 : -1)))); } if (e.key === 'ArrowRight' && ehPasta(no([...via.slice(0, k), i]))) { e.preventDefault(); if (via[k] !== i) escolhe(k, i); escolhe(k + 1, via[k + 1] ?? 0); } if (e.key === 'ArrowLeft' && k) { e.preventDefault(); via = via.slice(0, k); mostra(k, [k - 1, via[k - 1]]); } });
  raiz.querySelector('[data-volta-nivel]').addEventListener('click', () => { const k = via.length - 1; via.pop(); area.children[k].querySelector('[aria-current]')?.removeAttribute('aria-current'); mostra(k + 1); }); mostra();
}</script>` },
{ id: 'l-gaveta', k: 'L120', g: 'Administração', n: 'Gaveta de fichas', b: 'layout arquivo gaveta clientes cadastro crm card catalog drawer usuários', d: 'Um registro por ficha, em uma gaveta de arquivo. Folheie, busque pelo nome ou puxe pela orelha.', a: [], js: 1, l: 1, h: `
<div class="pp-l" id="l-ga"><div class="pp-l-arquivo">
<header class="pp-l-linha"><h2>Clientes</h2><label class="pp-busca"><span class="pp-oculto">Buscar cliente</span><input class="pp-entrada" type="search" placeholder="Buscar pelo nome"><button type="button" data-pp-limpa aria-label="Limpar busca"></button></label></header>
<div class="pp-l-gaveta" tabindex="0" role="group" aria-label="Fichas. Use as setas para folhear">
${PESSOAS.map(([n, p, s, t], i) => `  <article style="--aba:${i % 5}"><button type="button" class="pp-l-orelha" aria-label="Puxar ${n}">${n.split(' ')[0]}</button><div><h3>${n}</h3><dl><dt>Plano</dt><dd>${p}</dd><dt>Pagamento</dt><dd><span class="pp-selo" data-tipo="${s === 'Em dia' ? 'ok' : 'erro'}">${s}</span></dd><dt>Histórico</dt><dd>${t}</dd></dl></div></article>`).join('\n')}
  <p hidden>Nenhuma ficha com esse nome.</p>
  <div class="pp-l-frente"><button type="button" class="pp-botao pp-redondo" data-vai="-1" aria-label="Ficha anterior">${ic('m15 6-6 6 6 6')}</button><strong role="status"></strong><button type="button" class="pp-botao pp-redondo" data-vai="1" aria-label="Próxima ficha">${ic('m9 6 6 6-6 6')}</button></div>
</div>
<div class="pp-fila pp-l-acoes-ficha"><button type="button" class="pp-botao pp-cor" data-cobra></button><button type="button" class="pp-botao" data-marca aria-pressed="false">Marcar ficha</button></div>
</div></div>
<script>{
  const raiz = document.querySelector('#l-ga'), G = raiz.querySelector('.pp-l-gaveta'), T = [...G.querySelectorAll('article')], cobra = raiz.querySelector('[data-cobra]'), marca = raiz.querySelector('[data-marca]'); let vis = [...T], i = 2;
  const mostra = () => {
    T.forEach(f => { const k = vis.indexOf(f), d = k - i; f.hidden = k < 0; f.style.setProperty('--d', Math.max(0, d)); f.toggleAttribute('data-antes', d < 0); f.toggleAttribute('data-frente', d === 0); f.style.zIndex = 40 - d; f.firstElementChild.tabIndex = d < 0 ? -1 : 0; f.lastElementChild.inert = d !== 0; f.toggleAttribute('data-longe', d > 6); });
    const f = vis[i]; G.querySelector('p').hidden = !!f; raiz.querySelector('.pp-l-frente strong').textContent = f ? 'Ficha ' + (i + 1) + ' de ' + vis.length : 'Vazio'; raiz.querySelector('[data-vai="-1"]').disabled = i < 1; raiz.querySelector('[data-vai="1"]').disabled = i > vis.length - 2;
    cobra.hidden = marca.hidden = !f; if (!f) return; const deve = f.querySelector('.pp-selo').dataset.tipo === 'erro'; cobra.textContent = deve ? 'Registrar pagamento' : 'Escrever para ' + f.querySelector('h3').textContent.split(' ')[0]; const m = 'marcada' in f.dataset; marca.setAttribute('aria-pressed', m); marca.textContent = m ? 'Tirar a marca' : 'Marcar ficha';
  };
  const vai = n => { i = Math.max(0, Math.min(vis.length - 1, n)); mostra(); };
  T.forEach(f => f.firstElementChild.addEventListener('click', () => vai(vis.indexOf(f)))); raiz.querySelectorAll('[data-vai]').forEach(b => b.addEventListener('click', () => vai(i + +b.dataset.vai)));
  G.addEventListener('keydown', e => { const m = { ArrowUp: 1, ArrowRight: 1, ArrowDown: -1, ArrowLeft: -1 }[e.key]; if (m) { e.preventDefault(); vai(i + m); } });
  const S = s => s.normalize('NFD').replace(/[\\u0300-\\u036f]/g, '').toLowerCase(); raiz.querySelector('input').addEventListener('input', e => { vis = T.filter(f => S(f.querySelector('h3').textContent).includes(S(e.target.value.trim()))); i = 0; mostra(); });
  cobra.addEventListener('click', () => { const s = vis[i].querySelector('.pp-selo'), n = vis[i].querySelector('h3').textContent; if (s.dataset.tipo === 'erro') { s.dataset.tipo = 'ok'; s.textContent = 'Em dia'; mostra(); PaperUI.aviso('Pagamento de ' + n + ' registrado', { tipo: 'ok' }); } else PaperUI.aviso('Abriria uma mensagem para ' + n + '.'); });
  marca.addEventListener('click', () => { vis[i].toggleAttribute('data-marcada'); mostra(); }); mostra();
}</script>` },
{ id: 'l-auditoria', k: 'L121', g: 'Administração', n: 'Fita de auditoria', b: 'layout audit log histórico registro atividades bobina segurança quem fez', d: 'Tudo o que mudou, em uma fita contínua. Abra uma linha para ver o antes e o depois, ou desfazer.', a: [], js: 1, l: 1, h: `
<div class="pp-l" id="l-fi"><div class="pp-l-auditoria">
<header><h2>O que mudou</h2><p class="pp-suave" role="status" data-conta></p>
<div class="pp-l-quem" role="radiogroup" aria-label="Quem fez">${[['', 'Todos'], ['Rui', 'Rui'], ['Clara', 'Clara'], ['Davi', 'Davi'], ['Sistema', 'Sistema']].map(([v, t]) => `<label class="pp-chip"><input type="radio" name="l-fi-q" value="${v}"${v ? '' : ' checked'}>${t}</label>`).join('')}</div>
<label class="pp-opcao"><input class="pp-chave" type="checkbox" role="switch"> Só o que pede atenção</label></header>
<div class="pp-l-bobina"><div class="pp-l-rolo" aria-hidden="true"></div><div class="pp-l-fita">
${FITA.map(([d, l]) => `<section><h3>${d}</h3><ul>${l.map(([h, q, t, a, b, g]) => `<li data-quem="${q}"${g ? ' data-grave' : ''}><time>${h}</time><div>${a || b ? `<button type="button" aria-expanded="false"><strong>${q}</strong> ${t}</button><div class="pp-l-mudou" hidden><dl>${a ? `<dt>Antes</dt><dd>${a}</dd>` : ''}<dt>${a ? 'Depois' : 'Onde'}</dt><dd>${b}</dd></dl>${a ? '<button type="button" class="pp-botao pp-pequeno" data-desfaz>Desfazer</button>' : '<button type="button" class="pp-botao pp-pequeno" data-fecha-sessao>Encerrar o acesso</button>'}</div>` : `<p><strong>${q}</strong> ${t}</p>`}</div></li>`).join('')}</ul></section>`).join('\n')}
<p data-vazio hidden>Nada aqui com esse filtro.</p></div></div>
</div></div>
<script>{
  const raiz = document.querySelector('#l-fi'), fita = raiz.querySelector('.pp-l-fita');
  const filtra = () => { const q = raiz.querySelector('[name=l-fi-q]:checked').value, g = raiz.querySelector('[role=switch]').checked, li = [...fita.querySelectorAll('li')]; li.forEach(l => l.hidden = q && l.dataset.quem !== q || g && !('grave' in l.dataset)); fita.querySelectorAll('section').forEach(s => s.hidden = !s.querySelector('li:not([hidden])')); const n = li.filter(l => !l.hidden).length; raiz.querySelector('[data-conta]').textContent = n + (n === 1 ? ' registro' : ' registros') + ' em dois dias'; fita.querySelector('[data-vazio]').hidden = !!n; };
  raiz.addEventListener('change', filtra);
  const imprime = (quem, texto) => { const li = document.createElement('li'), a = new Date().toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' }); li.dataset.quem = quem; li.innerHTML = '<time>' + a + '</time><div><p><strong>' + quem + '</strong> ' + texto + '</p></div>'; fita.querySelector('ul').prepend(li); filtra(); if (li.hidden || PaperUI.util.calmo()) return; const h = li.offsetHeight; li.parentElement.parentElement.animate([{ transform: 'translateY(-' + h + 'px)' }, { transform: 'none' }], { duration: 420, easing: 'steps(6)' }); };
  fita.addEventListener('click', e => {
    const b = e.target.closest('button'); if (!b) return; if (b.hasAttribute('aria-expanded')) { const v = b.getAttribute('aria-expanded') !== 'true'; b.setAttribute('aria-expanded', v); b.nextElementSibling.hidden = !v; return; }
    const li = b.closest('li'), t = li.querySelector('[aria-expanded]').textContent; b.disabled = true; li.dataset.desfeito = ''; if ('desfaz' in b.dataset) { b.textContent = 'Desfeito'; imprime('Você', 'desfez: ' + t); } else { b.textContent = 'Encerrado'; imprime('Você', 'encerrou o acesso de Davi no celular'); }
  }); filtra();
}</script>` },
{ id: 'l-boletim', k: 'L122', g: 'Institucional', n: 'Boletim da direção', b: 'layout sóbrio institucional jornal oficial resumo executivo semanal diretoria relatório gazette', d: 'A semana em uma página de jornal: a notícia, os números, o que foi decidido e o que falta decidir.', a: [], js: 1, l: 1, h: `
<div class="pp-l pp-l-sobrio" id="l-bo"><article class="pp-l-boletim">
<header>${brasao}<p>Instituto de Vila Serena</p><h2>Boletim da direção</h2><div><button type="button" class="pp-botao pp-texto" data-vai="-1">Edição anterior</button><span role="status" data-edicao></span><button type="button" class="pp-botao pp-texto" data-vai="1">Próxima edição</button></div></header>
<section data-manchete><h3></h3><p></p><footer><button type="button" class="pp-botao pp-cor" data-ciente>Dar ciência</button><p hidden></p></footer></section>
<section><h4>Números da semana</h4><table><thead><tr><th></th><th scope="col">Agora</th><th scope="col">Antes</th></tr></thead><tbody></tbody></table></section>
<section><h4>Decidido</h4><ul data-decidido></ul><h4>Falta decidir</h4><ul data-falta></ul></section>
</article></div>
<script>{
  const raiz = document.querySelector('#l-bo'), E = ${JSON.stringify(EDICOES)}, S = s => raiz.querySelector(s), ciente = {}; let i = E.length - 1;
  const mostra = () => {
    const [n, quando, t, p, num, dec, falta] = E[i]; S('[data-edicao]').textContent = 'Nº ' + n + ', ' + quando; S('h3').textContent = t; S('[data-manchete]>p').textContent = p;
    S('tbody').innerHTML = num.map(l => '<tr><th scope="row">' + l[0] + '</th><td>' + l[1] + '</td><td>' + l[2] + '</td></tr>').join(''); S('[data-decidido]').innerHTML = dec.map(x => '<li>' + x + '</li>').join(''); S('[data-falta]').innerHTML = falta.map(x => '<li>' + x + '</li>').join('');
    S('[data-vai="-1"]').disabled = !i; S('[data-vai="1"]').disabled = i === E.length - 1; S('[data-ciente]').hidden = !!ciente[n]; const c = S('footer p'); c.hidden = !ciente[n]; c.textContent = ciente[n] || '';
  };
  raiz.querySelectorAll('[data-vai]').forEach(b => b.addEventListener('click', () => { i += +b.dataset.vai; mostra(); }));
  S('[data-ciente]').addEventListener('click', () => { ciente[E[i][0]] = 'Ciente em ' + new Date().toLocaleString('pt-BR', { day: 'numeric', month: 'long', hour: '2-digit', minute: '2-digit' }); mostra(); }); mostra();
}</script>` },
{ id: 'l-metas', k: 'L123', g: 'Institucional', n: 'Plano e metas', b: 'layout sóbrio planejamento estratégico objetivos indicadores scorecard okr trimestre', d: 'O plano do ano em uma folha pautada. O traço mostra onde a meta deveria estar em cada trimestre.', a: [], js: 1, l: 1, h: `
<div class="pp-l pp-l-sobrio" id="l-me"><div class="pp-l-plano">
<header class="pp-l-linha"><div><h2>Plano de 2026</h2><p role="status" data-resumo></p></div>${segm('l-me-t', 'Trimestre', [['0', '1º tri'], ['1', '2º tri'], ['2', '3º tri'], ['3', '4º tri']], '2')}</header>
<label class="pp-opcao"><input class="pp-caixa" type="checkbox" data-so> Mostrar só o que está atrasado</label>
${PLANO_M.map(([r, o, l]) => `<section><b aria-hidden="true">${r}</b><div><h3>${o}</h3><ul>${l.map(([n, u, m, v, q, j]) => `<li data-meta="${m}" data-v="${v}" data-u="${u}"><button type="button" aria-expanded="false"><strong>${n}</strong><span data-diz></span><i aria-hidden="true"></i><em></em></button><p hidden>${j} <span>Responde: ${q}.</span></p></li>`).join('')}</ul></div></section>`).join('\n')}
<p data-vazio hidden>Nenhuma meta atrasada neste trimestre.</p>
</div></div>
<script>{
  const raiz = document.querySelector('#l-me'), li = [...raiz.querySelectorAll('li')];
  const mostra = () => {
    const t = +raiz.querySelector('[name=l-me-t]:checked').value, so = raiz.querySelector('[data-so]').checked, conta = [0, 0, 0];
    li.forEach(l => { const m = +l.dataset.meta, v = +l.dataset.v.split(',')[t], esp = (t + 1) / 4, k = v / m, n = l.dataset.u.startsWith('%') && m > 50 ? (k >= .97 ? 0 : k >= .85 ? 1 : 2) : k >= esp ? 0 : k >= esp * .8 ? 1 : 2; conta[n]++; l.dataset.nivel = n; l.style.setProperty('--v', Math.min(1, k)); l.style.setProperty('--e', l.dataset.u.startsWith('%') && m > 50 ? 1 : esp); l.querySelector('[data-diz]').textContent = v + ' de ' + m + ' ' + l.dataset.u; l.querySelector('em').textContent = ['No prazo', 'Atenção', 'Atrasada'][n]; l.hidden = so && !n; });
    raiz.querySelectorAll('section').forEach(s => s.hidden = !s.querySelector('li:not([hidden])')); raiz.querySelector('[data-vazio]').hidden = li.some(l => !l.hidden); raiz.querySelector('[data-resumo]').textContent = conta[0] + ' no prazo, ' + conta[1] + ' em atenção, ' + conta[2] + (conta[2] === 1 ? ' atrasada' : ' atrasadas');
  };
  raiz.addEventListener('change', mostra); li.forEach(l => l.firstElementChild.addEventListener('click', e => { const b = l.firstElementChild, v = b.getAttribute('aria-expanded') !== 'true'; b.setAttribute('aria-expanded', v); l.lastElementChild.hidden = !v; })); mostra();
}</script>` },
{ id: 'l-prazos', k: 'L124', g: 'Institucional', n: 'Régua de prazos', b: 'layout sóbrio ouvidoria prazo legal sla vencimento 30 dias régua casos', d: 'Cada caso pendurado no dia em que está. Quem passa da linha venceu; dá para responder ou prorrogar uma vez.', a: ['dados'], js: 1, l: 1, h: `
<div class="pp-l pp-l-sobrio" id="l-pz"><div class="pp-l-prazos">
<header><h2>Prazos da ouvidoria</h2><p role="status" data-resumo></p></header>
<div class="pp-l-regua"><ol aria-label="Casos, do mais urgente ao mais novo">${[...CASOS].sort((a, b) => b[2] - a[2]).map(([n, t, d]) => `<li data-dias="${d}" data-limite="30"><button type="button"><strong>${n}</strong><span>${t}</span><small></small></button></li>`).join('')}</ol><div class="pp-l-escala" aria-hidden="true">${[0, 5, 10, 15, 20, 25, 30, 35].map(n => `<span style="--n:${n}">${n}</span>`).join('')}</div></div>
<section class="pp-l-caso"><div><h3></h3><p></p></div><dl class="pp-detalhes"><dt>Dias corridos</dt><dd data-corridos></dd><dt>Prazo</dt><dd data-prazo></dd></dl><div class="pp-fila"><button type="button" class="pp-botao pp-cor" data-responde>Responder</button><button type="button" class="pp-botao pp-contorno" data-prorroga></button></div></section>
</div></div>
<script>{
  const raiz = document.querySelector('#l-pz'), S = s => raiz.querySelector(s), li = [...raiz.querySelectorAll('li')]; let atual = li[1];
  const falta = l => l.dataset.limite - l.dataset.dias, dias = n => n + (n === 1 ? ' dia' : ' dias');
  const mostra = () => {
    const vis = li.filter(l => l.isConnected).sort((a, b) => falta(a) - falta(b)), fim = []; if (!vis.includes(atual)) atual = vis[0];
    // cada caso desce até a primeira fileira em que cabe
    [...vis].sort((a, b) => falta(b) - falta(a)).forEach(l => { const x = (35 - Math.min(35, falta(l) + 5)) / 35 * 100, f = falta(l), larg = 180 / (l.parentElement.offsetWidth || 1150) * 100, pos = Math.min(x, 100 - larg); let k = 0; while (fim[k] !== undefined && pos - fim[k] < larg) k++; fim[k] = pos; l.style.cssText = '--x:' + x + ';--k:' + k; l.dataset.nivel = f < 0 ? 'vencido' : f <= 5 ? 'perto' : 'folga'; l.querySelector('small').textContent = f < 0 ? 'venceu há ' + dias(-f) : f === 0 ? 'vence hoje' : 'faltam ' + dias(f); l.firstElementChild.setAttribute('aria-pressed', l === atual); });
    S('.pp-l-regua').style.setProperty('--linhas', fim.length); const n = vis.filter(l => falta(l) < 0).length, p = vis.filter(l => falta(l) >= 0 && falta(l) <= 5).length; S('[data-resumo]').textContent = vis.length + ' em aberto, ' + n + (n === 1 ? ' vencido, ' : ' vencidos, ') + p + ' a vencer em cinco dias'; S('.pp-l-caso').hidden = !atual; if (!atual) return;
    const pr = atual.dataset.limite === '60'; S('.pp-l-caso h3').textContent = 'Caso ' + atual.querySelector('strong').textContent; S('.pp-l-caso p').textContent = atual.querySelector('span').textContent; S('[data-corridos]').textContent = atual.dataset.dias; S('[data-prazo]').textContent = atual.dataset.limite + ' dias' + (pr ? ', já prorrogado' : ''); const b = S('[data-prorroga]'); b.disabled = pr; b.textContent = pr ? 'Já foi prorrogado' : 'Prorrogar por 30 dias';
  };
  li.forEach(l => l.firstElementChild.addEventListener('click', () => { atual = l; mostra(); }));
  S('[data-responde]').addEventListener('click', () => { const l = atual, pai = l.parentElement, prox = l.nextSibling; l.remove(); mostra(); PaperUI.aviso('Caso ' + l.querySelector('strong').textContent + ' respondido', { tipo: 'ok', acao: 'Desfazer', aoAgir: () => { pai.insertBefore(l, prox?.isConnected ? prox : null); atual = l; mostra(); } }); });
  S('[data-prorroga]').addEventListener('click', () => { atual.dataset.limite = 60; mostra(); }); let larga = 0; new ResizeObserver(e => { const w = e[0].contentRect.width; if (w !== larga) { larga = w; requestAnimationFrame(mostra); } }).observe(raiz); mostra();
}</script>` },
{ id: 'l-pilhas', k: 'L125', g: 'Institucional', n: 'Onde está parado', b: 'layout sóbrio gargalo setores tramitação processos pilha carga de trabalho bottleneck', d: 'Uma pilha de papel por setor. A mais alta é o gargalo, e a folha encaminhada muda de pilha.', a: [], js: 1, l: 1, h: `
<div class="pp-l pp-l-sobrio" id="l-pi"><div class="pp-l-parados">
<header><h2>Onde está parado</h2><p role="status" data-resumo></p></header>
<div class="pp-l-mesa-setores">${SETORES.map(([n], i) => `<button type="button" data-setor="${i}"><span class="pp-l-pilha-papel" aria-hidden="true"></span><strong>${n}</strong><small></small></button>`).join('')}</div>
<section><h3></h3><p data-rumo></p><ul></ul></section>
</div></div>
<script>{
  const raiz = document.querySelector('#l-pi'), S = ${JSON.stringify(SETORES)}, B = [...raiz.querySelectorAll('[data-setor]')], dias = n => n ? n + (n === 1 ? ' dia' : ' dias') : 'hoje'; let atual = 2;
  const mostra = novo => {
    B.forEach((b, i) => { const l = [...S[i][1]].sort((a, z) => a[1] - z[1]), velho = l.at(-1)?.[1] || 0; b.setAttribute('aria-pressed', i === atual); b.firstElementChild.innerHTML = l.map((d, k) => '<i style="--r:' + ((k * 37 + i * 13) % 7 - 3) + '"' + (d[1] > 15 ? ' data-velho' : '') + (i === novo && d.novo ? ' data-novo' : '') + '></i>').join(''); b.querySelector('small').textContent = l.length ? l.length + (l.length === 1 ? ' processo' : ' processos') : 'Mesa vazia'; });
    const [nome, l] = S[atual], total = S.reduce((s, x) => s + x[1].length, 0), maior = S.reduce((a, b) => b[1].length > a[1].length ? b : a); raiz.querySelector('[data-resumo]').textContent = total + ' processos em andamento. ' + maior[0] + ' tem ' + maior[1].length + '.';
    raiz.querySelector('h3').textContent = nome; raiz.querySelector('[data-rumo]').textContent = atual < S.length - 1 ? 'Daqui segue para: ' + S[atual + 1][0] : 'Último passo antes de concluir'; const ord = [...l].sort((a, b) => b[1] - a[1]); raiz.querySelector('ul').innerHTML = ord.map(d => '<li' + (d[1] > 15 ? ' data-velho' : '') + '><strong>' + d[0] + '</strong><span>' + (d[1] ? 'há ' + dias(d[1]) : 'chegou hoje') + '</span><button type="button" class="pp-botao pp-pequeno" data-i="' + l.indexOf(d) + '" aria-label="' + (atual < S.length - 1 ? 'Encaminhar ' : 'Concluir ') + d[0] + '">' + (atual < S.length - 1 ? 'Encaminhar' : 'Concluir') + '</button></li>').join('') || '<li>Nada parado aqui.</li>'; S.forEach(x => x[1].forEach(d => delete d.novo));
  };
  B.forEach((b, i) => b.addEventListener('click', () => { atual = i; mostra(); }));
  raiz.querySelector('ul').addEventListener('click', e => { const b = e.target.closest('[data-i]'); if (!b) return; const [d] = S[atual][1].splice(+b.dataset.i, 1); d[1] = 0; if (atual < S.length - 1) { d.novo = true; S[atual + 1][1].push(d); } else PaperUI.aviso(d[0] + ' concluído', { tipo: 'ok' }); mostra(atual + 1); (raiz.querySelector('ul button') || B[atual]).focus({ preventScroll: true }); }); mostra();
}</script>` },
{ id: 'l-protocolo', k: 'L126', g: 'Institucional', n: 'Livro de protocolo', b: 'layout sóbrio registro entrada documento número sequencial recibo secretaria cartório ledger', d: 'O que chega ganha número, data e carimbo, e entra na primeira linha do livro.', a: [], js: 1, l: 1, h: `
<div class="pp-l pp-l-sobrio" id="l-pt"><div class="pp-l-protocolo">
<form data-pp-l-confere novalidate><h2>Dar entrada</h2>
<div class="pp-campo"><label for="l-pt-q">Quem entrega</label><input class="pp-entrada" id="l-pt-q" required autocomplete="off"><p class="pp-ajuda pp-ruim" hidden>Escreva o nome da pessoa ou da instituição</p></div>
<div class="pp-campo"><label for="l-pt-t">Tipo</label><div class="pp-selecao"><select class="pp-entrada" id="l-pt-t"><option>Requerimento</option><option>Ofício</option><option>Recurso</option><option>Proposta</option></select></div></div>
<div class="pp-campo"><label for="l-pt-a">Assunto</label><input class="pp-entrada" id="l-pt-a" required autocomplete="off"><p class="pp-ajuda pp-ruim" hidden>Escreva o assunto em poucas palavras</p></div>
<button class="pp-botao pp-cor">Registrar</button></form>
<section class="pp-l-livro-p"><header><div><h2>Livro de protocolo</h2><p>Novembro de 2026</p></div><label class="pp-busca"><span class="pp-oculto">Buscar no livro</span><input class="pp-entrada" type="search" placeholder="Nome, número ou assunto"><button type="button" data-pp-limpa aria-label="Limpar busca"></button></label></header>
<ol>${LIVRO_P.map(([n, d, q, t, a]) => `<li><b>${n}</b><time>${d}</time><div><strong>${q}</strong><span>${t}: ${a}</span></div></li>`).join('')}</ol><p data-vazio hidden>Nenhum registro encontrado.</p></section>
</div></div>
<script>{
  const raiz = document.querySelector('#l-pt'), ol = raiz.querySelector('ol'), busca = raiz.querySelector('[type=search]'), S = s => s.normalize('NFD').replace(/[\\u0300-\\u036f]/g, '').toLowerCase(); let n = 1207;
  const filtra = () => { let k = 0; [...ol.children].forEach(l => { l.hidden = !S(l.textContent).includes(S(busca.value.trim())); k += !l.hidden; }); raiz.querySelector('[data-vazio]').hidden = !!k; };
  busca.addEventListener('input', filtra);
  raiz.querySelector('form').addEventListener('pp-l-ok', e => {
    const f = e.target, li = document.createElement('li'), T = (tag, t) => { const x = document.createElement(tag); x.textContent = t; return x; }, num = (++n).toLocaleString('pt-BR'), d = document.createElement('div'), hoje = new Date();
    d.append(T('strong', f.querySelector('#l-pt-q').value.trim()), T('span', f.querySelector('#l-pt-t').value + ': ' + f.querySelector('#l-pt-a').value.trim())); const c = T('span', 'Recebido'); c.className = 'pp-carimbo'; li.append(T('b', num), T('time', hoje.toLocaleDateString('pt-BR', { day: '2-digit', month: '2-digit' })), d, c); busca.value = ''; ol.prepend(li); filtra(); PaperUI.carimbar(c); f.reset(); f.querySelector('input').focus({ preventScroll: true }); PaperUI.aviso('Protocolo ' + num + ' registrado', { tipo: 'ok' });
  });
}</script>` },
{ id: 'l-reuniao', k: 'L127', g: 'Institucional', n: 'Condução de reunião', b: 'layout sóbrio conselho pauta votação ata secretário deliberação comitê minutes', d: 'A pauta de um lado, o item em votação no centro e a ata que se escreve conforme a reunião anda.', a: [], js: 1, l: 1, h: `
<div class="pp-l pp-l-sobrio" id="l-ru"><div class="pp-l-reuniao">
<nav aria-label="Pauta"><h3>Pauta</h3><ol>${PAUTA_R.map(p => `<li><button type="button">${p[0]}</button></li>`).join('')}</ol></nav>
<section><p data-ordem></p><h2 tabindex="-1"></h2><p data-texto></p>
<ul class="pp-l-votacao">${CONSELHO.map((n, i) => `<li role="radiogroup" aria-label="Voto de ${n}"><strong>${n}</strong><div>${[['s', 'Sim'], ['n', 'Não'], ['a', 'Abstém']].map(([v, t]) => `<label><input type="radio" name="l-ru-${i}" value="${v}">${t}</label>`).join('')}</div></li>`).join('')}</ul>
<div class="pp-l-linha"><strong role="status" data-placar></strong><div class="pp-fila"><button type="button" class="pp-botao pp-texto" data-todos>Todos votam sim</button><button type="button" class="pp-botao pp-cor" data-encerra>Encerrar o item</button></div></div></section>
<aside><h3>Ata</h3><div data-ata><p>Aos dezoito dias de novembro de 2026, às 14h, reuniu-se o conselho, com cinco membros presentes.</p></div></aside>
</div></div>
<script>{
  const raiz = document.querySelector('#l-ru'), P = ${JSON.stringify(PAUTA_R)}, S = s => raiz.querySelector(s), itens = [...raiz.querySelectorAll('nav button')], R = [...raiz.querySelectorAll('.pp-l-votacao input')], votos = P.map(() => ({})), feito = P.map(() => ''); let i = 0;
  const soma = () => { const v = Object.values(votos[i]); return ['s', 'n', 'a'].map(x => v.filter(y => y === x).length); };
  const mostra = foco => {
    S('[data-ordem]').textContent = 'Item ' + (i + 1) + ' de ' + P.length; S('h2').textContent = P[i][0]; S('[data-texto]').textContent = P[i][1]; R.forEach(r => { r.checked = votos[i][r.name] === r.value; r.disabled = !!feito[i]; }); itens.forEach((b, k) => { k === i ? b.setAttribute('aria-current', 'step') : b.removeAttribute('aria-current'); b.dataset.fim = feito[k]; });
    const [s, n, a] = soma(), t = s + n + a; S('[data-placar]').textContent = feito[i] || (t ? s + ' sim, ' + n + ' não, ' + a + (a === 1 ? ' abstenção' : ' abstenções') : 'Ninguém votou ainda'); S('[data-todos]').hidden = !!feito[i]; const b = S('[data-encerra]'); b.disabled = !feito[i] && t < 5; b.textContent = feito[i] ? (feito.includes('') ? 'Ir para o próximo' : 'Reunião concluída') : 'Encerrar o item'; if (feito[i] && !feito.includes('')) b.disabled = true; if (foco) S('h2').focus({ preventScroll: true });
  };
  itens.forEach((b, k) => b.addEventListener('click', () => { i = k; mostra(); })); raiz.addEventListener('change', e => { votos[i][e.target.name] = e.target.value; mostra(); });
  S('[data-todos]').addEventListener('click', () => { R.forEach(r => { if (r.value === 's') votos[i][r.name] = 's'; }); mostra(); });
  S('[data-encerra]').addEventListener('click', () => {
    if (!feito[i]) { const [s, n, a] = soma(); feito[i] = s > n ? 'Aprovado' : s === n ? 'Empate' : 'Rejeitado'; const p = document.createElement('p'), conta = n || a ? s + ' votos a favor, ' + n + ' contra e ' + a + (a === 1 ? ' abstenção' : ' abstenções') : 'unanimidade'; p.textContent = 'Item ' + (i + 1) + '. ' + P[i][0] + ': ' + feito[i].toLowerCase() + (n || a ? ', com ' : ' por ') + conta + '.'; S('[data-ata]').append(p); if (!feito.includes('')) { const f = document.createElement('p'); f.textContent = 'Nada mais havendo a tratar, encerrou-se a reunião.'; S('[data-ata]').append(f); } }
    const prox = feito.findIndex(f => !f); if (prox > -1) { i = prox; mostra(true); } else mostra();
  }); mostra();
}</script>` },
{ id: 'l-riscos', k: 'L128', g: 'Institucional', n: 'Matriz de riscos', b: 'layout sóbrio gestão de riscos probabilidade impacto heatmap controle interno governança', d: 'Riscos sobre um quadro de cinco por cinco. Compare hoje com o que sobra depois das medidas.', a: ['dados'], js: 1, l: 1, h: `
<div class="pp-l pp-l-sobrio" id="l-ri"><div class="pp-l-riscos">
<header class="pp-l-linha"><div><h2>Matriz de riscos</h2><p role="status" data-resumo></p></div>${segm('l-ri-q', 'Momento', [['1', 'Hoje'], ['2', 'Depois das medidas']])}</header>
<div class="pp-l-quadro-riscos"><b class="pp-l-eixo-y">Impacto</b><div class="pp-l-casas">${NIVEL.map((l, y) => `<span>${IMP[y]}</span>${l.map(n => `<i data-n="${n}">${n}</i>`).join('')}`).join('')}<span></span>${PROB.map(p => `<span>${p}</span>`).join('')}<div class="pp-l-fichas-risco">${RISCOS.map((r, i) => `<button type="button" aria-label="Risco ${i + 1}: ${r[0]}">${i + 1}</button>`).join('')}</div></div><b>Probabilidade</b></div>
<aside><h3></h3><dl class="pp-detalhes"><dt>Nível</dt><dd data-nivel></dd><dt>Medida</dt><dd data-medida></dd><dt>Responde</dt><dd data-quem></dd></dl><p data-diz></p>
<div class="pp-campo"><label for="l-ri-l">Limite aceito, de 1 a 25</label><div class="pp-numero"><button type="button" class="pp-botao" data-pp-passo="-1" aria-label="Diminuir">−</button><input type="number" id="l-ri-l" value="15" min="1" max="25"><button type="button" class="pp-botao" data-pp-passo="1" aria-label="Aumentar">+</button></div></div></aside>
</div></div>
<script>{
  const raiz = document.querySelector('#l-ri'), S = s => raiz.querySelector(s), R = ${JSON.stringify(RISCOS)}, N = ${JSON.stringify(NIVEL)}, B = [...raiz.querySelectorAll('.pp-l-fichas-risco button')]; let atual = 2;
  const mostra = () => {
    const q = +S('[name=l-ri-q]:checked').value, lim = +S('#l-ri-l').value, casa = {}, nivel = i => N[R[i][q][0]][R[i][q][1]]; let fora = 0;
    raiz.querySelectorAll('.pp-l-casas>i').forEach(c => { const n = +c.dataset.n; c.dataset.zona = n > lim ? 'alta' : n > lim * .55 ? 'media' : 'baixa'; });
    B.forEach((b, i) => { const [y, x] = R[i][q], k = casa[y + ',' + x] = (casa[y + ',' + x] ?? -1) + 1; b.style.setProperty('--x', x); b.style.setProperty('--y', y); b.style.setProperty('--k', k); b.setAttribute('aria-pressed', i === atual); fora += nivel(i) > lim; });
    S('[data-resumo]').textContent = fora ? fora + (fora === 1 ? ' risco acima' : ' riscos acima') + ' do limite aceito' : 'Todos dentro do limite aceito'; const r = R[atual], a = N[r[1][0]][r[1][1]], d = N[r[2][0]][r[2][1]];
    S('aside h3').textContent = atual + 1 + '. ' + r[0]; S('[data-nivel]').textContent = a + ' hoje, ' + d + ' depois'; S('[data-medida]').textContent = r[3]; S('[data-quem]').textContent = r[4]; S('[data-diz]').textContent = d > lim ? 'Mesmo com a medida, passa do limite. Precisa de outra ação.' : a > lim ? 'A medida traz o risco para dentro do limite.' : 'Já está dentro do limite.';
  };
  B.forEach((b, i) => b.addEventListener('click', () => { atual = i; mostra(); })); raiz.addEventListener('change', mostra); raiz.addEventListener('input', mostra); mostra();
}</script>` },
{ id: 'l-emissao', k: 'L129', g: 'Institucional', n: 'Emissão de documentos', b: 'layout sóbrio certidão declaração certificado assinatura selo código validação gerador', d: 'O documento no centro, com moldura e selo. Preencha ao lado, assine e ele ganha número e código.', a: [], js: 1, l: 1, h: `
<div class="pp-l pp-l-sobrio" id="l-em"><div class="pp-l-emissao">
<form><h2>Emitir documento</h2>
<div class="pp-campo"><label for="l-em-m">Modelo</label><div class="pp-selecao"><select class="pp-entrada" id="l-em-m"><option value="0">Declaração de presença</option><option value="1">Certidão de vínculo</option><option value="2">Certificado de curso</option></select></div></div>
<div class="pp-campo"><label for="l-em-n">Nome completo</label><input class="pp-entrada" id="l-em-n" value="Iara Melo" autocomplete="off"></div>
<div class="pp-campo"><label for="l-em-d">Detalhe</label><input class="pp-entrada" id="l-em-d" autocomplete="off"></div>
<button type="submit" class="pp-botao pp-cor">Assinar e emitir</button><button type="button" class="pp-botao pp-texto" data-outro hidden>Emitir outro</button></form>
<article class="pp-l-diploma" aria-live="polite">${brasao}<p>Instituto de Vila Serena</p><h3></h3><p data-corpo></p><footer><div><b data-assina></b><span>Clara Nunes<br>Secretária-geral</span></div><div class="pp-l-selo-oficial" hidden><svg viewBox="0 0 120 120" aria-hidden="true"><path d="${Array.from({ length: 48 }, (_, i) => { const a = i * 7.5 * Math.PI / 180, r = i % 2 ? 52 : 58; return (i ? 'L' : 'M') + (60 + r * Math.cos(a)).toFixed(1) + ' ' + (60 + r * Math.sin(a)).toFixed(1); }).join('')}Z"/><circle cx="60" cy="60" r="42"/><circle cx="60" cy="60" r="36"/><path class="visto" d="m44 61 11 11 22-24"/></svg></div></footer><small data-codigo></small></article>
</div></div>
<script>{
  const raiz = document.querySelector('#l-em'), S = s => raiz.querySelector(s), M = [['Declaração', 'na reunião de 18 de novembro', (n, d) => 'Declaramos que ' + n + ' esteve presente ' + d + ', das 14h às 16h.'], ['Certidão', 'no setor de cadastro', (n, d) => 'Certificamos que ' + n + ' trabalha neste Instituto desde 2 de março de 2021, ' + d + '.'], ['Certificado', 'Atendimento ao público', (n, d) => 'Certificamos que ' + n + ' concluiu o curso ' + d + ', com 20 horas de aula.']]; let num = 341;
  const mostra = () => { const m = M[S('#l-em-m').value]; S('h3').textContent = m[0]; S('[data-corpo]').textContent = m[2](S('#l-em-n').value.trim() || '(nome)', S('#l-em-d').value.trim() || '(detalhe)'); };
  const trava = v => { raiz.querySelectorAll('form :is(input,select)').forEach(c => c.disabled = v); S('[type=submit]').hidden = v; S('[data-outro]').hidden = !v; S('.pp-l-selo-oficial').hidden = !v; S('[data-assina]').textContent = v ? 'Clara Nunes' : ''; if (!v) S('[data-codigo]').textContent = 'Sem valor até ser assinado'; };
  S('#l-em-m').addEventListener('change', e => { S('#l-em-d').value = M[e.target.value][1]; mostra(); }); S('form').addEventListener('input', mostra);
  S('form').addEventListener('submit', e => { e.preventDefault(); const c = S('#l-em-n'); if (!c.value.trim()) { c.setAttribute('aria-invalid', 'true'); c.focus(); return PaperUI.aviso('Escreva o nome de quem recebe.', { tipo: 'erro' }); } c.removeAttribute('aria-invalid'); trava(true); S('[data-codigo]').textContent = 'Documento ' + ++num + '/2026. Código para conferir: ' + Array.from({ length: 3 }, () => Math.random().toString(36).slice(2, 6).toUpperCase().padEnd(4, 'X')).join('-'); S('[data-outro]').focus({ preventScroll: true }); });
  S('[data-outro]').addEventListener('click', () => { trava(false); S('#l-em-n').value = ''; mostra(); S('#l-em-n').focus({ preventScroll: true }); }); S('#l-em-d').value = M[0][1]; trava(false); mostra();
}</script>` },
]);
}
