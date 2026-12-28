/* Variações dos elementos. O mesmo HTML aparece funcionando e no "Ver código".
   VARIACOES[id do elemento] = [[nome, 'itens.variação da pesquisa', html, js], ...]; js: 1 pede paper-ui-variacoes.js, 2 pede só o JavaScript do elemento */
const VARIACOES = {}, varia = o => { for (const k in o) (VARIACOES[k] ??= []).push(...o[k]); };
{
const I = (n, r = '') => `<svg class="pp-icone" viewBox="0 0 24 24" aria-hidden="true">${{
  sino: '<path d="M6 16V11a6 6 0 0 1 12 0v5l2 2H4zM10 21h4"/>', alfinete: '<path d="M9 4h6l-1 6 3 3H7l3-3zM12 13v7"/>', fita: '<path d="M7 4h10v16l-5-4-5 4z"/>', olho: '<path d="M3 12s3-6 9-6 9 6 9 6-3 6-9 6-9-6-9-6z"/><circle cx="12" cy="12" r="2.5"/>', som: '<path d="M5 10v4h3l5 4V6l-5 4zM16 9q3 3 0 6"/>',
  sol: '<circle cx="12" cy="12" r="4"/><path d="M12 3v2M12 19v2M3 12h2M19 12h2M6 6l1 1M17 17l1 1M6 18l1-1M17 7l1-1"/>', lista: '<path d="M4 7h16M4 12h16M4 17h16"/>', grade: '<path d="M5 5h6v6H5zM13 5h6v6h-6zM5 13h6v6H5zM13 13h6v6h-6z"/>', lapis: '<path d="m5 19 1-4L16 5l3 3L9 18z"/>', copia: '<path d="M9 9h10v11H9zM6 15H5V4h10v2"/>',
  casa: '<path d="m4 11 8-7 8 7v9h-5v-6H9v6H4z"/>', lupa: '<circle cx="11" cy="11" r="6"/><path d="m16 16 4 4"/>', mais: '<path d="M12 5v14M5 12h14"/>', caderno: '<path d="M6 4h12v16H6zM10 4v16"/>', pessoa: '<circle cx="12" cy="8" r="4"/><path d="M4 20c1-4 4-6 8-6s7 2 8 6"/>', visto: '<path d="m5 13 4 4L19 7"/>',
}[n]}${r}</svg>`, risco = '<path class="pp-v-r" pathLength="1" d="M4 4l16 16"/>';
const b = (c, t, e = '') => `<button class="pp-botao ${c}"${e}>${t}</button>`, fila = (...x) => `<div class="pp-fila">\n  ${x.join('\n  ')}\n</div>`;
const alterna = (c, t, i, on) => `<button class="pp-botao pp-redondo ${c}" aria-label="${t}" aria-pressed="${!!on}" data-pp-alterna>${i}</button>`;
const radios = (c, n, ...o) => `<div role="radiogroup" aria-label="Capa">\n${o.map((t, i) => `  <label class="pp-opcao"><input class="pp-radio ${c}" type="radio" name="${n}"${i ? '' : ' checked'}> ${t}</label>`).join('\n')}\n</div>`;
const chave = (c, t, on, l = '') => `<label class="pp-opcao${l}"><input class="pp-chave${c}" type="checkbox" role="switch"${on ? ' checked' : ''}> ${t}</label>`;
const caixas = (c, s = '') => `<label class="pp-opcao"><input class="pp-caixa ${c}"${s} type="checkbox" checked> Escolher o papel</label>\n<label class="pp-opcao"><input class="pp-caixa ${c}"${s} type="checkbox"> Testar os tempos</label>`;
const seg = (c, n, o, m = 1) => `<div class="pp-segmentado ${c}" role="radiogroup" aria-label="Opções">\n${o.map((t, i) => `  <label><input type="radio" name="${n}"${i === m ? ' checked' : ''}${t[1] ? ` aria-label="${t[1]}"` : ''}> ${t[0]}</label>`).join('\n')}\n</div>`;
const chips = (c, ...o) => fila(...o.map((t, i) => `<label class="pp-chip${c}"><input type="checkbox"${i ? '' : ' checked'}>${t}</label>`));
const PAL = [['Azul', '#2a4fa3'], ['Carmim', '#b3273e'], ['Mostarda', '#e0a526'], ['Musgo', '#4c7443']];
const cores = (c, n, x = PAL.map(() => '')) => `<fieldset class="pp-cores ${c}"><legend class="pp-oculto">Cor</legend>\n${PAL.map(([t, h], i) => `  <input type="radio" name="${n}" aria-label="${t}" style="--c:${h}${x[i]}"${i ? '' : ' checked'}>`).join('\n')}\n</fieldset>`;
const campo = (id, r, x) => `<div class="pp-campo">\n  <label for="${id}">${r}</label>\n  ${x}\n</div>`, ent = (id, c, x = '') => `<input class="pp-entrada${c}" id="${id}"${x}>`;
const codigo = (c, x = '', n = 6) => `<fieldset class="pp-codigo ${c}"><legend class="pp-oculto">Código</legend>\n${Array.from({ length: n }, (_, i) => `  <input inputmode="numeric" aria-label="Dígito ${i + 1}"${x}>`).join('\n')}\n</fieldset>`;
const numero = (c, v, x = 'min="0" max="20"') => `<div class="pp-numero ${c}">\n  <button type="button" class="pp-botao" data-pp-passo="-1" aria-label="Diminuir">−</button>\n  <input type="number" value="${v}" ${x} aria-label="Quantidade">\n  <button type="button" class="pp-botao" data-pp-passo="1" aria-label="Aumentar">+</button>\n</div>`;
const selecao = (id, c, o) => campo(id, 'Papel', `<div class="pp-selecao ${c}">\n    <select class="pp-entrada" id="${id}">${o}</select>\n  </div>`);
const slider = (c, v = 60) => `<span class="pp-slider ${c}"><input type="range" value="${v}" aria-label="Intensidade"><i></i></span>`;
const dial = (c, v = 64) => `<label class="pp-dial ${c}"><input type="range" value="${v}" aria-label="Temperatura"><output></output></label>`;

varia({
botao: [
  ['Travesseiro', '1A01.1', fila(b('pp-cor pp-v-travesseiro', 'Publicar'), b('pp-v-travesseiro', 'Salvar'))],
  ['Papelão grosso', '1A01.3', fila(b('pp-cor pp-v-papelao', 'Publicar'), b('pp-v-papelao', 'Salvar'))],
  ['Costurado', '1A01.4', fila(b('pp-cor pp-v-costura', 'Publicar'), b('pp-v-costura', 'Salvar'))],
  ['Fofo, afunda onde você toca', '1A01.5', fila(b('pp-cor pp-grande pp-v-fofo', 'Aperte em qualquer ponto')), 1],
  ['Kraft', '1A03.2', b('pp-v-kraft', 'Embrulhar')],
  ['Reciclado', '1A03.3', b('pp-v-reciclado', 'Reaproveitar')],
  ['Tinta aguada', '1A03.4', fila(b('pp-v-aguada', 'Aquarela'), b('pp-v-aguada', 'Outra tinta', ' style="--c:#b3273e"'))],
  ['Perigo leve', '1A03.5', fila(b('pp-perigo pp-contorno pp-v-perigo', 'Excluir'), b('pp-perigo pp-texto pp-v-perigo', 'Descartar'))],
  ['Papel vegetal', '1A04.1', `<div style="padding:22px;border-radius:10px;background:repeating-linear-gradient(45deg,#e0a526 0 12px,#f3d58d 12px 24px)">\n  ${b('pp-v-vegetal', 'Por cima do desenho')}\n</div>`],
  ['Pastel', '1A04.2', fila(b('pp-v-pastel', 'Azul'), b('pp-v-pastel', 'Rosa', ' style="--c:#b3273e"'), b('pp-v-pastel', 'Verde', ' style="--c:#4c7443"'))],
  ['Tom sobre tom', '1A04.3', fila(b('pp-v-tom', 'Detalhes'), b('pp-v-tom', 'Musgo', ' style="--c:#4c7443"'))],
  ['Com faixa de cor', '1A04.4', fila(b('pp-v-faixa', 'Contratos'), b('pp-v-faixa', 'Urgentes', ' style="--c:#b3273e"'))],
],
'botao-icone': [
  ['Quadrado macio', '1A10.2', fila(...['lupa', 'lapis', 'copia'].map((i, k) => b('pp-redondo pp-v-quadrado', I(i), ` aria-label="${['Buscar', 'Editar', 'Copiar'][k]}"`)))],
  ['Sem fundo até passar o ponteiro', '1A10.4', fila(...['lupa', 'lapis', 'copia'].map((i, k) => b('pp-redondo pp-v-fantasma', I(i), ` aria-label="${['Buscar', 'Editar', 'Copiar'][k]}"`)))],
  ['Carimbo', '1A10.5', b('pp-redondo pp-v-tinta-c', I('visto'), ' aria-label="Aprovar"')],
  ['Fixar com alfinete', '1A11.2', alterna('pp-v-fixa', 'Fixar', I('alfinete')), 2],
  ['Silenciar com risco', '1A11.3', alterna('pp-v-risca', 'Silenciar', I('som', risco)), 2],
  ['Salvar com fita', '1A11.4', alterna('pp-v-fitinha', 'Salvar', I('fita')), 2],
  ['Seguir com sino', '1A11.5', alterna('pp-v-sino', 'Seguir', I('sino')), 2],
],
'botao-carregando': [
  ['A tinta sobe com o progresso', '1A15.2', b('pp-cor pp-v-enche', 'Enviar pedido', ` onclick="let v = 0; this.ariaBusy = 'true'; const t = setInterval(() => { v += .1; this.style.setProperty('--pp-v', v); if (v >= 1.1) { clearInterval(t); this.ariaBusy = 'false'; } }, 220)"`)],
  ['Três furos', '1A15.3', b('pp-cor pp-v-furos', 'Enviar pedido<i style="--i:0"></i><i style="--i:1"></i><i style="--i:2"></i>', ` onclick="this.ariaBusy = 'true'; setTimeout(() => this.ariaBusy = 'false', 3200)"`)],
  ['Quadradinho que dobra', '1A15.4', b('pp-cor pp-v-quadradinho', 'Enviar pedido<i></i>', ` onclick="this.ariaBusy = 'true'; setTimeout(() => this.ariaBusy = 'false', 3600)"`)],
  ['Progresso no contorno', '1A15.5', b('pp-v-contorna', 'Enviar pedido<svg aria-hidden="true"><rect pathLength="1"/></svg>', ` onclick="let v = 0; this.ariaBusy = 'true'; const t = setInterval(() => { v += .1; this.style.setProperty('--pp-v', Math.min(v, 1)); if (v >= 1.2) { clearInterval(t); this.ariaBusy = 'false'; } }, 220)"`)],
],
'botao-flutuante': [
  ['Flor de papel', '1A23.4', b('pp-cor pp-flutuante pp-redondo pp-v-flor', I('mais'), ' aria-label="Adicionar"')],
  ['Nota adesiva', '1A23.5', b('pp-flutuante pp-v-nota', I('lapis'), ' aria-label="Nova nota"')],
],
'botao-dividido': [
  ['Aba rasgada', '1B05.5', `<div class="pp-dividido pp-v-rasgado">\n  ${b('pp-cor', 'Salvar')}\n  <div class="pp-menu">${b('pp-cor', '<span class="pp-seta-so"></span>', ' aria-label="Mais opções" aria-haspopup="menu" aria-expanded="false"')}\n    <div class="pp-menu-lista pp-direita"><button>Salvar uma cópia</button><button>Salvar como modelo</button></div>\n  </div>\n</div>`, 2],
  ['Lembra a última opção', '1B05.4 1B05.2', `<div class="pp-dividido pp-v-liso" data-pp-v-lembra>\n  ${b('pp-tonal', 'Exportar PDF')}\n  <div class="pp-menu">${b('pp-tonal', '<span class="pp-seta-so"></span>', ' aria-label="Trocar formato" aria-haspopup="menu" aria-expanded="false"')}\n    <div class="pp-menu-lista pp-direita"><button>Exportar imagem</button><button>Exportar planilha</button></div>\n  </div>\n</div>`, 1],
],
radio: [
  ['Bolinha de papel', '1C01.1', radios('pp-v-amassada', 'v-r1', 'Linho', 'Vergê', 'Papelão')], ['Gota de tinta', '1C01.2', radios('pp-v-gota', 'v-r2', 'Linho', 'Vergê', 'Papelão')],
  ['Furo', '1C01.3', radios('pp-v-furo', 'v-r3', 'Linho', 'Vergê', 'Papelão')], ['Alfinete', '1C01.4', radios('pp-v-alfinete', 'v-r4', 'Linho', 'Vergê', 'Papelão')], ['Botão de costura', '1C01.5', radios('pp-v-costurado', 'v-r5', 'Linho', 'Vergê', 'Papelão')],
],
chave: [
  ['Trilho fino e pino grande', '1C06.1', chave(' pp-v-fino', 'Avisar por e-mail', 1)], ['Quadrada', '1C06.3', chave(' pp-v-quadrada', 'Avisar por e-mail', 1)], ['Ícone no pino', '1C06.4', chave(' pp-v-icone', 'Avisar por e-mail', 1)],
  ['Texto no trilho', '1C06.5', chave(' pp-v-texto', 'Avisar por e-mail', 1)], ['Luz do lado de fora', '1C06.6', chave('', 'Avisar por e-mail', 1, ' pp-v-luz')],
],
caixa: [
  ['Redonda', '1C16.3', caixas('pp-v-redonda')], ['Fundo colorido', '1C16.4', caixas('pp-v-colorida', ' style="--c:#4c7443"')], ['Visto em relevo alto', '1C16.5', caixas('pp-v-alto')],
],
segmentado: [
  ['Larguras iguais', '1D01.1', seg('pp-v-iguais', 'v-s1', [['Dia'], ['Semana'], ['Mês']]), 2], ['Só ícones', '1D01.3', seg('pp-v-icones', 'v-s2', [[I('lista'), 'Lista'], [I('grade'), 'Grade'], [I('caderno'), 'Caderno']]), 2],
  ['Vertical', '1D01.4', seg('pp-v-vertical', 'v-s3', [['Entrada'], ['Em revisão'], ['Arquivados']]), 2], ['Arrastável', '1D01.5', seg('pp-v-arrasta', 'v-s4', [['Dia'], ['Semana'], ['Mês']]), 1],
],
chips: [
  ['Com ícone', '1D05.2', fila(`<label class="pp-chip pp-v-sem-visto"><input type="checkbox" checked>${I('caderno')}Cadernos</label>`, `<label class="pp-chip pp-v-sem-visto"><input type="checkbox">${I('lapis')}Lápis</label>`)],
  ['Com contagem', '1D05.3', chips(' pp-v-conta pp-v-sem-visto', 'Abertos<b>12</b>', 'Pagos<b>48</b>', 'Vencidos<b>3</b>')], ['Elevado', '1D05.5', chips(' pp-v-alto', 'Linho', 'Vergê', 'Kraft')], ['Etiqueta com barbante', '1D05.6', chips(' pp-v-etiqueta', 'Presente', 'Frágil')],
  ['Horários', '1D08.1', fila(...['9h', '10h30', '14h', '16h'].map((t, i) => `<label class="pp-chip pp-v-sem-visto"><input type="radio" name="v-hora"${i === 1 ? ' checked' : ''}${i === 2 ? ' disabled' : ''}>${t}</label>`))],
],
cores: [
  ['Pingos de aquarela', '1D14.1 2E13.4', cores('pp-v-aquarela', 'v-c1')], ['Lápis de cor que sobe', '1D14.2', cores('pp-v-lapis', 'v-c2')], ['Recortes de papel', '1D14.4', cores('pp-v-recortes', 'v-c3')], ['Pincelada', '1D14.5', cores('pp-v-pincel', 'v-c4')],
  ['Cor dupla', '1D14.6', cores('pp-v-dupla', 'v-c5', [';--c2:#a9c6f0', ';--c2:#f9b9c3', ';--c2:#fbe58a', ';--c2:#cfe0b8'])], ['Quadrados', '2E13.1', cores('pp-v-quadradas', 'v-c6')],
  ['Texturas', '2E13.5', cores('pp-v-trama', 'v-c7', [';--t:repeating-linear-gradient(45deg,#fff5 0 2px,transparent 2px 7px)', ';--t:radial-gradient(#fff8 2px,transparent 2.5px) 0 0/9px 9px', ';--t:repeating-linear-gradient(#0003 0 2px,transparent 2px 6px)', ';--t:repeating-linear-gradient(#fff4 0 1px,transparent 1px 6px),repeating-linear-gradient(90deg,#fff4 0 1px,transparent 1px 6px)'])],
],
campo: [
  ['Raso', '2C01.1', campo('v-e1', 'Ramal', ent('v-e1', ' pp-v-raso', ' placeholder="204"'))], ['Fundo', '2C01.2', campo('v-e2', 'Título do documento', ent('v-e2', ' pp-v-fundo', ' placeholder="Escreva um título"'))], ['Pílula', '2C01.3', campo('v-e3', 'Apelido', ent('v-e3', ' pp-v-pilula', ' placeholder="Ana"'))],
  ['Canto dobrado', '2C01.4', campo('v-e4', 'Assunto', `<span class="pp-v-orelha">${ent('v-e4', '', ' placeholder="Clique para ver o canto"')}</span>`)], ['Borda rasgada', '2C01.5', campo('v-e5', 'Recado', `<span class="pp-v-rasgado-c">${ent('v-e5', '', ' placeholder="Escreva na tira"')}</span>`)],
  ['Tinta que corre do clique', '2C01.6', campo('v-e6', 'Cidade', `<span class="pp-v-corre">${ent('v-e6', '', ' placeholder="Clique em qualquer ponto"')}</span>`), 1],
  ['Resposta certa e erro preso', '4V08', `<div class="pp-pilha" style="justify-items:stretch">\n${campo('v-e7', 'CEP', `${ent('v-e7', '', ' value="70160-900"')}\n  <p class="pp-ajuda pp-v-certo">Endereço encontrado</p>`)}\n${campo('v-e8', 'Data', `${ent('v-e8', '', ' value="31/02" aria-invalid="true" aria-describedby="v-e8-a"')}\n  <p class="pp-v-presa" id="v-e8-a">Fevereiro não tem dia 31</p>`)}\n</div>`],
],
area: [
  ['Pautada', '2C16.2', campo('v-a1', 'Ata', '<textarea class="pp-entrada pp-v-pautada" id="v-a1">Aberta a sessão às 14h.</textarea>')], ['Quadriculada', '2C16.3', campo('v-a2', 'Contas', '<textarea class="pp-entrada pp-v-quadriculada" id="v-a2">12 x 48 = 576</textarea>')],
  ['Bloco com espiral', '2C16.4', campo('v-a3', 'Anotações', '<span class="pp-v-espiral"><textarea class="pp-entrada" id="v-a3">Ligar para a gráfica</textarea></span>')], ['Post-it', '2C16.5', '<textarea class="pp-entrada pp-v-notinha" aria-label="Lembrete" placeholder="Escreva um lembrete"></textarea>'],
  ['Rolo de papel', '2C16.6', campo('v-a5', 'Pergaminho', '<span class="pp-v-rolo"><textarea class="pp-entrada" id="v-a5">A folha se enrola embaixo.</textarea></span>')],
],
'busca-campo': [
  ['Expansível', '2C06.1', '<label class="pp-busca pp-v-abre">\n  <span class="pp-oculto">Buscar</span>\n  <input class="pp-entrada" type="search" placeholder="Buscar">\n  <button type="button" data-pp-limpa aria-label="Limpar busca"></button>\n</label>', 2],
  ['Com escopo', '2C06.2', '<label class="pp-busca pp-v-escopo">\n  <b>em Projetos</b>\n  <input class="pp-entrada" type="search" placeholder="Buscar">\n  <button type="button" data-pp-limpa aria-label="Limpar busca"></button>\n</label>', 2],
  ['Com atalho de teclado', '2C06.3', '<label class="pp-busca" data-pp-v-atalho>\n  <span class="pp-oculto">Buscar</span>\n  <input class="pp-entrada" type="search" placeholder="Buscar">\n  <kbd class="pp-v-tecla">Ctrl K</kbd>\n  <button type="button" data-pp-limpa aria-label="Limpar busca"></button>\n</label>', 1],
  ['Buscas recentes', '2C06.4', '<div style="min-height:190px"><div class="pp-v-recentes">\n  <label class="pp-busca"><span class="pp-oculto">Buscar</span><input class="pp-entrada" type="search" placeholder="Clique para ver as recentes"><button type="button" data-pp-limpa aria-label="Limpar busca"></button></label>\n  <ul><li><button type="button">caderno de linho</button></li><li><button type="button">papel vergê</button></li><li><button type="button">lápis 2B</button></li></ul>\n</div></div>', 1],
],
senha: [
  ['Olho com risco', '2C08.1', campo('v-p1', 'Senha', `<div class="pp-senha pp-v-olho">${ent('v-p1', '', ' type="password" value="papelao" autocomplete="off"')}<button type="button" data-pp-v-olho aria-label="Mostrar a senha" aria-pressed="false">${I('olho', risco)}</button></div>`), 1],
  ['Tampa de papel', '2C08.3', campo('v-p2', 'Senha', `<div class="pp-senha pp-v-tampa">${ent('v-p2', '', ' type="password" value="papelao" autocomplete="off"')}<button type="button" data-pp-mostrar>Mostrar</button></div>`), 2],
  ['Mostra só enquanto aperta', '2C08.4', campo('v-p3', 'Senha', `<div class="pp-senha">${ent('v-p3', '', ' type="password" value="papelao" autocomplete="off"')}<button type="button" data-pp-v-segura aria-pressed="false">Segurar</button></div>`), 1],
  ['Aviso de Caps Lock', '2C08.5', campo('v-p4', 'Senha', `<div class="pp-senha">${ent('v-p4', '', ' type="password" autocomplete="off" data-pp-v-caps="#v-p4-c"')}<button type="button" data-pp-mostrar>Mostrar</button></div>\n  <p class="pp-v-caps" id="v-p4-c" role="status" hidden>Caps Lock ligado</p>`), 1],
],
codigo: [
  ['Trilho único', '2C10.2', codigo('pp-v-trilho'), 2], ['Grupos de três', '2C10.3', codigo('pp-v-grupos'), 2], ['Fichas que caem', '2C10.4', codigo('pp-v-fichas', ' placeholder=" "'), 2], ['Mascarado', '2C10.5', codigo('pp-v-oculto', '', 4), 2],
],
numero: [
  ['Vertical', '2C19.2', numero('pp-v-vertical', 3), 2], ['Calendário de folhas', '2C19.3', numero('pp-v-folhas', 12, 'min="1" max="31"'), 1], ['Compacto, abre ao adicionar', '2C19.6', numero('pp-v-compacto', 0), 1], ['No limite', '2C19.7', numero('pp-v-limites', 5, 'min="0" max="5"'), 1],
],
selecao: [
  ['Folha dobrada', '2E01.1', selecao('v-q1', 'pp-v-dobrada', '<option>Algodão</option><option>Kraft</option><option>Linho</option><option>Vergê</option>')], ['Gaveta', '2E01.2', selecao('v-q2', 'pp-v-gaveta', '<option>Algodão</option><option>Kraft</option><option>Linho</option>')],
  ['Com descrição', '2E01.5', selecao('v-q3', 'pp-v-rica', '\n      <button><selectedcontent></selectedcontent></button>\n      <option value="a" label="Algodão"><span>Algodão<small>Macio, para arte</small></span></option>\n      <option value="k" label="Kraft"><span>Kraft<small>Forte, para pacotes</small></span></option>\n      <option value="v" label="Vergê"><span>Vergê<small>Com linhas finas</small></span></option>')],
],
slider: [
  ['Fino', '2S01.1', slider('pp-v-fino'), 2], ['Grosso, com o pino dentro', '2S01.2', slider('pp-v-grosso'), 2], ['Sem pino', '2S01.3', slider('pp-v-sem-pino'), 2], ['Pino em barra', '2S01.4', slider('pp-v-barra'), 2], ['Botão costurado', '2S01.5', slider('pp-v-botao'), 2],
  ['Lápis de cor', '2S01.6', slider('pp-v-lapis'), 2], ['Vertical', '2S01.7', fila(...[30, 65, 48].map((v, i) => `<span class="pp-v-em-pe"><span class="pp-slider"><input type="range" value="${v}" aria-label="Faixa ${i + 1}" aria-orientation="vertical"><i></i></span></span>`)), 2],
],
dial: [
  ['Marca em ponto', '2S13.3', dial('pp-v-ponto'), 2], ['Ponteiro', '2S13.4', dial('pp-v-ponteiro'), 2], ['Borda de papelão ondulado', '2S13.5', dial('pp-v-serrilha'), 2], ['Mini', '2S13.7', fila(dial('pp-v-mini', 30), dial('pp-v-mini', 70)), 2],
],
});

/* ---------- Navegação e estrutura ---------- */
const barra = (c, sp = 1, at = 1) => `<nav class="pp-barra ${c}" aria-label="Principal">\n${[['casa', 'Início'], ['lupa', 'Buscar'], ['caderno', 'Cadernos'], ['pessoa', 'Perfil']].map(([i, t], k) => `  <button${k === at ? ' aria-current="page"' : ''}><span>${I(i)}</span>${sp ? t : `<b>${t}</b>`}</button>`).join('\n')}\n</nav>`;
const abas = (c, id, l, p = l.map(t => 'Conteúdo de ' + t[0].toLowerCase() + '.')) => `<div class="pp-abas ${c}">\n  <div role="tablist" aria-label="Seções">\n${l.map((t, i) => `    <button role="tab" aria-selected="${!i}" aria-controls="${id}-${i}" id="${id}-t${i}"${t[2] ? ` style="--c:${t[2]}"` : ''}>${t[1] || t[0]}</button>`).join('\n')}\n  </div>\n${p.map((x, i) => `  <div role="tabpanel" id="${id}-${i}" aria-labelledby="${id}-t${i}"${l[i][2] ? ` style="--c:${l[i][2]}"` : ''}${i ? ' hidden' : ''}><div>${x}</div></div>`).join('\n')}\n</div>`;
const etapas = (c, l) => `<ol class="pp-etapas ${c}">\n${l.map(x => `  <li${x[1] ? ' ' + x[1] : ''}>${x[0]}</li>`).join('\n')}\n</ol>`, PASSOS = [['Papel', 'data-feito'], ['Capa', 'data-feito'], ['Entrega', 'aria-current="step"'], ['Pagamento']];
const menu = (c, r, l, ch = '') => `<div class="pp-menu">\n  <button class="pp-botao" aria-haspopup="menu" aria-expanded="false">${r} <span class="pp-seta-so"></span></button>\n  <div class="pp-menu-lista${c}"${ch}>\n${l.map(x => '    ' + x).join('\n')}\n  </div>\n</div>`;
const cartao = (c, t = 'Caderno de linho', p = 'Capa em trama de tecido, 120 folhas sem pauta.', x = '', at = '') => `<div class="pp-cartao ${c}"${at}>${x}\n  <h3>${t}</h3>\n  <p>${p}</p>\n</div>`;
const ficha = (t, p, a, s = '') => `  <div class="pp-ficha"${s}>\n    <button aria-expanded="${!!a}">${t}</button>\n    <div class="pp-fole"><div>${p.split('|').map((x, i) => `<p${p.includes('|') ? ` style="--i:${i}"` : ''}>${x}</p>`).join('')}</div></div>\n  </div>`;
const PERG = ['De onde vem a luz?', 'Sempre de cima e da esquerda, em todas as peças.', 'O que é cavado?', 'O que recebe algo: um texto, um pino ou uma marca.', 'Posso trocar o papel?', 'Sim, com um atributo na página.'];
const sanf = (c, at = '', a = 0) => `<div class="pp-sanfona ${c}"${at}>\n${[0, 1, 2].map(i => ficha(PERG[i * 2], PERG[i * 2 + 1], i === a)).join('\n')}\n</div>`;
const janela = (tag, c, id, r, h, p, x = '', ac = '<button class="pp-botao" data-pp-fecha>Cancelar</button><button class="pp-botao pp-cor" data-pp-fecha>Confirmar</button>') => `<button class="pp-botao" data-pp-abre="#${id}">${r}</button>\n<dialog class="pp-${tag} ${c}" id="${id}" aria-labelledby="${id}-t">${x}\n  <h2 id="${id}-t">${h}</h2>\n  <p>${p}</p>\n  <div class="pp-acoes">${ac}</div>\n</dialog>`;
const lin = (a, c, n, p, s) => `<li><span class="pp-avatar" style="--c:${c}">${a}</span><div>${n}<small>${p}</small></div>${s}</li>`;
const PES = [lin('AL', '#2a4fa3', 'Ana Lima', 'Encadernação', '<span class="pp-selo" data-tipo="ok">Ativa</span>'), lin('RC', '#b3273e', 'Rui Costa', 'Impressão', '<span class="pp-selo">Ausente</span>'), lin('MS', '#4c7443', 'Mara Sá', 'Acabamento', '<span class="pp-selo" data-tipo="ok">Ativa</span>')];
const lista = (c, l = PES, t = 'ul') => `<${t} class="pp-lista ${c}">\n${l.map(x => '  ' + x).join('\n')}\n</${t}>`;
const tab = (c, h, l, x = '', s = '', pe = '') => `<div class="pp-tabela ${c}"${s}>\n  <table>\n    <thead><tr>${h.map((t, i) => `<th${i ? ' class="pp-num"' : ''}>${t}</th>`).join('')}</tr></thead>\n    <tbody>\n${l.map(r => `      <tr>${r.map((v, i) => `<td${i ? ` class="pp-num"${x}` : ''}>${v}</td>`).join('')}</tr>`).join('\n')}\n    </tbody>${pe}\n  </table>\n</div>`;
const EST = [['Algodão', '1.240', '18,00'], ['Kraft', '85', '6,50'], ['Vergê', '310', '22,00'], ['Linho', '42', '31,00']], CAB = ['Papel', 'Folhas', 'Preço'];

varia({
barra: [
  ['Cápsula deslizante', '3N01.1', barra('pp-v-capsula'), 1],
  ['Recorte no centro', '3N01.2 1A23.6', `<nav class="pp-barra pp-v-recorte" aria-label="Principal" style="margin-top:36px">\n  <button aria-current="page"><span>${I('casa')}</span>Início</button>\n  <button><span>${I('caderno')}</span>Cadernos</button>\n  <button class="pp-v-centro" data-pp-manual aria-label="Nova nota">${I('mais')}</button>\n  <button><span>${I('sino')}</span>Avisos</button>\n  <button><span>${I('pessoa')}</span>Perfil</button>\n</nav>`, 2],
  ['Itens deitados', '3N01.3', barra('pp-v-deitada'), 2], ['Só o ativo com rótulo', '3N01.4', barra('pp-v-so-ativo', 0), 2],
  ['Recolhe ao rolar', '3N01.5', `<div style="position:relative;overflow:hidden;border-radius:14px">\n  <div id="v-rola" tabindex="0" role="region" aria-label="Página de teste" style="height:230px;overflow:auto;padding:14px 14px 90px;box-shadow:var(--pp-poco)">\n${Array.from({ length: 7 }, (_, i) => `    <p>Parágrafo ${i + 1}. Role para baixo e a barra sai; role para cima e ela volta.</p>`).join('\n')}\n  </div>\n  <div data-pp-v-rola data-de="#v-rola" style="position:absolute;left:8px;right:8px;bottom:8px">${barra('')}</div>\n</div>`, 1],
  ['Etiqueta presa', '3N01.6', `<div style="padding-top:12px">${barra('pp-v-abas-b')}</div>`, 2],
],
lateral: [
  ['Orelhas de fichário', '3N04.2', `<nav class="pp-lateral pp-v-orelhas" aria-label="Seções">\n${[['Contratos', '#2a4fa3'], ['Atas', '#b3273e'], ['Ofícios', '#e0a526'], ['Leis', '#4c7443']].map(([t, c], i) => `  <a href="#lateral" style="--c:${c}"${i ? '' : ' aria-current="page"'}><span>${t}</span></a>`).join('\n')}\n</nav>`],
  ['Grupos dobráveis', '3N04.3', `<nav class="pp-lateral" aria-label="Seções">\n${[['Documentos', ['Ofícios', 'Requerimentos', 'Moções']], ['Sessões', ['Pautas', 'Atas']]].map(([t, l], i) => `  <div class="pp-v-grupo pp-ficha-solta">\n    <button data-pp-expande aria-expanded="${!i}"><span>${t}</span><span class="pp-seta-so"></span></button>\n    <div class="pp-fole"><div>${l.map((x, k) => `<a href="#lateral"${!i && !k ? ' aria-current="page"' : ''}><span>${x}</span></a>`).join('')}</div></div>\n  </div>`).join('\n')}\n</nav>`, 2],
  ['Lombada costurada', '3N04.5', `<nav class="pp-lateral pp-v-lombada" aria-label="Seções">\n  <a href="#lateral" aria-current="page">${I('casa')}<span>Início</span></a>\n  <a href="#lateral">${I('caderno')}<span>Cadernos</span></a>\n  <a href="#lateral">${I('pessoa')}<span>Perfil</span></a>\n</nav>`],
],
abas: [
  ['Linha de tinta', '3N10.1', abas('pp-v-linha', 'v-t1', [['Resumo'], ['Itens'], ['Histórico completo']]), 1], ['Verticais', '3N10.3', abas('pp-v-em-pe-a', 'v-t2', [['Resumo'], ['Itens'], ['Histórico']]), 2], ['Pasta suspensa', '3N10.4 1D02.4', abas('pp-v-pasta', 'v-t3', [['2024'], ['2025'], ['2026']]), 2],
  ['Divisórias coloridas', '3N10.5 1D02.1', abas('pp-v-cores-a', 'v-t4', [['Atas', 0, '#2a4fa3'], ['Leis', 0, '#b3273e'], ['Ofícios', 0, '#4c7443']]), 2], ['Que se fecham', '3N10.7', abas('pp-v-fechaveis', 'v-t5', [['Ofício', 'Ofício<span class="pp-v-fechar" title="Fechar"></span>'], ['Ata', 'Ata<span class="pp-v-fechar" title="Fechar"></span>'], ['Moção', 'Moção<span class="pp-v-fechar" title="Fechar"></span>']]), 1],
  ['Com contador', '1D02.3', abas('', 'v-t6', [['Abertos', 'Abertos<span class="pp-v-n">4</span>'], ['Pagos', 'Pagos<span class="pp-v-n">12</span>']]), 2], ['Marcadores na lateral', '3N10.8', abas('pp-v-lado', 'v-t7', [['Um', 0, '#fbe58a'], ['Dois', 0, '#b5d8f7'], ['Três', 0, '#f9b9c3']]), 2],
],
migalhas: [
  ['Truncada', '3N13.2', '<nav class="pp-migalhas" aria-label="Você está em">\n  <ol>\n    <li><a href="#migalhas">Início</a></li>\n    <li class="pp-v-reticencias"><button class="pp-v-meio" aria-label="Mostrar o caminho inteiro">…</button></li>\n    <li class="pp-v-some"><a href="#migalhas">Loja</a></li>\n    <li class="pp-v-some"><a href="#migalhas">Cadernos</a></li>\n    <li><a href="#migalhas">Linho</a></li>\n    <li aria-current="page">Azul</li>\n  </ol>\n</nav>', 1],
  ['Fitas em seta', '3N13.5 3N13.4', '<nav class="pp-migalhas pp-v-setas" aria-label="Você está em">\n  <ol>\n    <li><a href="#migalhas">Início</a></li>\n    <li><a href="#migalhas">Cadernos</a></li>\n    <li><span aria-current="page">Linho azul</span></li>\n  </ol>\n</nav>'],
  ['Caminho de mapa', '3N13.6', '<nav class="pp-migalhas pp-v-trilha" aria-label="Você está em">\n  <ol>\n    <li><a href="#migalhas">Início</a></li>\n    <li><a href="#migalhas">Cadernos</a></li>\n    <li aria-current="page"><span>Linho azul</span></li>\n  </ol>\n</nav>'],
],
etapas: [
  ['Vertical', '3N16.1', etapas('pp-v-em-pe-e', PASSOS)], ['Compacta', '3N16.1', '<div class="pp-v-compacta">\n  <div class="pp-anel" style="--pp-v:.5" role="img" aria-label="Etapa 2 de 4">2/4</div>\n  <div><strong>Capa</strong><small>Depois: Entrega</small></div>\n</div>'], ['Com erro', '3N16.2', etapas('', [['Papel', 'data-feito'], ['Capa', 'data-erro'], ['Entrega', 'aria-current="step"'], ['Pagamento']])], ['Carimbo', '3N16.3', etapas('pp-v-carimbos', PASSOS)], ['Cartela perfurada', '3N16.4', etapas('pp-v-cartela', PASSOS)],
],
menu: [
  ['Ícones e atalhos', '3N21.1', menu('', 'Editar', [`<button>${I('lapis')} Renomear <kbd>F2</kbd></button>`, `<button>${I('copia')} Duplicar <kbd>Ctrl D</kbd></button>`]), 2], ['Grupos', '3N21.1', menu('', 'Papel', ['<small>Claros</small>', '<button>Algodão</button>', '<button>Vergê</button>', '<div class="pp-v-vinco"></div>', '<small>Escuros</small>', '<button>Kraft</button>', '<button>Noite</button>']), 2],
  ['Dobra em partes', '3N21.2 1B06.2', menu(' pp-v-partes', 'Abrir', ['<div style="--i:0"><button>Nova folha</button><button>Novo caderno</button></div>', '<div style="--i:1"><button>Importar</button><button>Exportar</button></div>', '<div style="--i:2"><button>Sair</button></div>']), 2],
  ['Com escolha', '3N21.3', menu('', 'Ordenar', ['<button role="menuitemradio" aria-checked="true">Mais recentes</button>', '<button role="menuitemradio" aria-checked="false">Por nome</button>', '<button role="menuitemradio" aria-checked="false">Por tamanho</button>']), 1],
  ['Com busca', '3N21.5', menu('', 'Pessoa', ['<label class="pp-busca"><span class="pp-oculto">Buscar pessoa</span><input class="pp-entrada" type="search" placeholder="Buscar"></label>', '<button>Ana Lima</button>', '<button>Mara Sá</button>', '<button>Rui Costa</button>']), 1],
  ['Abre para cima', '1B06.5', `<div style="padding-top:110px">${menu(' pp-v-cima', 'Mais', ['<button>Mover</button>', '<button>Arquivar</button>'])}</div>`, 2], ['Bilhete colado', '1B06.3', menu(' pp-v-bilhete', 'Lembretes', ['<button>Hoje à tarde</button>', '<button>Amanhã cedo</button>']), 2],
],
cartao: [
  ['Nivelado', '3C01.1', cartao('pp-v-nivelado')], ['Afundado', '3C01.1', cartao('pp-v-cavado')], ['Com fita adesiva', '3C01.2', cartao('pp-v-fita', undefined, undefined, '\n  <span class="pp-fita" style="--c:#e0a526"></span>')], ['Borda rasgada', '3C01.3', cartao('pp-v-rasgado')], ['Cortado à tesoura', '3C01.3', cartao('pp-v-tesoura')],
  ['Costurado', '3C01.5', cartao('pp-v-costura')], ['Levemente torto', '3C01.7', cartao('pp-v-torto', undefined, 'Passe o ponteiro e ele se endireita.', '', ' tabindex="0"')], ['Papelão', '5-03', cartao('pp-v-papelao')], ['Prancheta', '5-', cartao('pp-v-prancheta', 'Vistoria', 'Presa por um clipe de metal.')], ['Pautado', '5-', cartao('pp-v-pautado', 'Lista de compras', 'Papel vergê, cola branca e linha encerada.')], ['Quadriculado', '5-', cartao('pp-v-quadriculado')], ['Pontilhado', '5-', cartao('pp-v-pontilhado')],
],
sanfona: [
  ['Um por vez', '3C10.1', sanf('', ' data-pp-v-uma'), 1], ['Horizontal, como livros', '3C10.2 3C02.5', `<div class="pp-sanfona pp-v-deitada-s" data-pp-v-uma>\n${[['Atas', '#a9c6f0'], ['Leis', '#f9b9c3'], ['Ofícios', '#fbe58a']].map(([t, c], i) => ficha(`<span>${t}</span>`, `Tudo o que está guardado em ${t.toLowerCase()} aparece aqui.`, !i, ` style="--c:${c}"`)).join('\n')}\n</div>`, 1],
  ['Desdobra em tiras', '3C10.3 3C02.3', `<div class="pp-sanfona pp-v-tiras-s">\n${ficha('Programa da oficina', '14h, abertura|15h, dobras|16h, costura|17h, exposição')}\n</div>`, 2], ['Espia o começo', '3C10.4 3C02.4', `<div class="pp-sanfona pp-v-espia">\n${ficha('Sobre o papel', 'O papel de algodão dura séculos porque não tem lignina, a parte da madeira que amarela com a luz. Por isso é usado em documentos, gravuras e livros raros.')}\n</div>`, 2],
  ['Numerada', '3C10.5', sanf('pp-v-numerada'), 2], ['Gavetas de arquivo', '3C10.6', `<div class="pp-sanfona pp-v-gavetas">\n${ficha('A até H', 'Algodão, Bíblia, Cuchê.', 1)}\n${ficha('I até P', 'Jornal, Kraft, Linho.')}\n</div>`, 2],
],
modal: [
  ['Bilhete com alfinete', '3C13.2', janela('modal', 'pp-v-bilhete-m', 'v-m1', 'Abrir bilhete', 'Reunião adiada', 'Passou para quinta, às 10h, na sala 2.'), 2], ['Carta que sai do envelope', '3C13.3', janela('modal', 'pp-v-carta', 'v-m2', 'Abrir carta', 'Obrigado pela visita', 'Guardamos um caderno de linho para você.', '', '<button class="pp-botao pp-cor" data-pp-fecha>Que bom</button>'), 2],
  ['Tela cheia no celular', '3C13.1', janela('modal', 'pp-v-cheia', 'v-m3', 'Abrir formulário', 'Nova pessoa', 'Em telas estreitas, esta janela ocupa tudo.'), 2],
],
gaveta: [
  ['Cartão flutuante', '3C16.5', janela('gaveta', 'pp-v-solta-g', 'v-g1', 'Abrir cartão', 'Compartilhar', 'Solto das bordas da tela.'), 2], ['Bloco serrilhado', '3C16.4', janela('gaveta', 'pp-v-serrada', 'v-g2', 'Abrir bloco', 'Destacar recibo', 'A borda de cima parece arrancada de um bloco.'), 2],
  ['Expansível, arraste a alça', '3C16.1 3C16.2', janela('gaveta', 'pp-v-expande', 'v-g3', 'Abrir e puxar', 'Detalhes do pedido', 'Puxe a alça para cima para ocupar a tela, ou para baixo para fechar.', '\n  <button class="pp-v-puxa" aria-label="Expandir ou recolher" aria-expanded="false"></button>'), 1],
],
'lista-itens': [
  ['Papel pautado', '3L01.4', lista('pp-v-pautada-l', ['Papel vergê', 'Cola branca', 'Linha encerada'].map(t => `<li><div>${t}</div></li>`))], ['Tiras separadas', '3L01.5', lista('pp-v-tiras-l')], ['Numerada com carimbo', '3L01.7', lista('pp-v-numerada-l', ['Dobrar os cadernos', 'Furar a lombada', 'Costurar'].map(t => `<li><div>${t}</div></li>`), 'ol')],
  ['Termo e descrição', '3L01.6', '<dl class="pp-lista pp-v-termos">\n  <dt>Gramatura</dt><dd>Peso do papel por metro quadrado.</dd>\n  <dt>Vergê</dt><dd>Papel com linhas finas paralelas.</dd>\n</dl>'],
],
divisor: [
  ['Com rótulo', '3L20.3', '<div class="pp-v-rotulado" role="separator"><hr class="pp-divisor">ou<hr class="pp-divisor"></div>'], ['Recuado', '3L20.2', '<hr class="pp-divisor pp-v-recuado">'],
  ...[['Costura', 'costura-d'], ['Ondulado', 'ondas'], ['Zigue-zague de tesoura', 'ziguezague'], ['Fita decorada', 'fita-d'], ['Traço de lápis', 'lapis-d'], ['Barbante', 'barbante'], ['Rasgo entre duas cores', 'duas']].map(([n, c]) => [n, '3L20.4', `<hr class="pp-divisor pp-v-${c}">`]),
],
tabela: [
  ['Zebrada', '3L08.3 4T11.3', tab('pp-v-zebra', CAB, EST)], ['Quadriculada', '3L08.3', tab('pp-v-grade-t', CAB, EST)], ['Compacta', '3L08.4', tab('pp-v-compacta-t', CAB, EST)], ['Folgada', '3L08.4', tab('pp-v-folgada-t', CAB, EST.slice(0, 3))],
  ['Título fixo ao rolar', '3L08.2', tab('pp-v-titulo-fixo', CAB, [...EST, ...EST.map(r => [r[0] + ' A3', ...r.slice(1)])], '', ' tabindex="0" role="region" aria-label="Estoque" style="--alt:220px"')], ['Primeira coluna fixa', '3L08.2', tab('pp-v-coluna', ['Papel', 'Jan', 'Fev', 'Mar', 'Abr', 'Mai', 'Jun'], EST.map((r, i) => [r[0], ...[12, 18, 9, 22, 31, 16].map(n => n * (i + 1))]), '', ' tabindex="0" role="region" aria-label="Vendas por mês"')],
  ['Edita na própria célula', '3L08.5', tab('', CAB, EST.slice(0, 3), ' contenteditable="plaintext-only"')], ['Livro-caixa', '4T11.2', tab('pp-v-caixa-t', ['Lançamento', 'Valor'], [['Venda de cadernos', '480,00'], ['Compra de cola', '−36,00'], ['Oficina', '250,00']], '', '', '\n    <tfoot><tr><td>Saldo</td><td class="pp-num">694,00</td></tr></tfoot>')],
],
});

/* ---------- Feedback e dados ---------- */
const prog = (c, v, x = '', id = '') => `<div class="pp-progresso ${c}"${id && ` id="${id}"`} role="progressbar" aria-label="Envio" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${v}" style="--pp-v:${v / 100}${x}"><i></i></div>`;
const anel = (c, v, x = '', t = v + '%') => `<div class="pp-anel ${c}" role="progressbar" aria-label="Meta" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${v}" style="--pp-v:${v / 100}${x}">${t}</div>`;
const alerta = (c, tp, x) => `<div class="pp-alerta ${c}" data-tipo="${tp}">${x}</div>`, aviso = (r, c, op, t = 'Caderno salvo') => `<button class="pp-botao" onclick="PaperUI.aviso('${t}', ${op}).classList.add('${c}')">${r}</button>`;
const dica = (c, id, r, t) => `<div style="padding-top:44px;text-align:center"><span class="pp-dica ${c}">\n  <button class="pp-botao" aria-describedby="${id}">${r}</button>\n  <span role="tooltip" id="${id}">${t}</span>\n</span></div>`;
const selos = (c, x = '') => fila(...[['ok', 'Aprovado'], ['atencao', 'Pendente'], ['erro', 'Recusado']].map(([t, n]) => `<span class="pp-selo ${c}" data-tipo="${t}">${x}${n}</span>`));
const av = (c, t, s = '', x = '') => `<span class="pp-avatar ${c}" style="${s}"${x}>${t}</span>`, GENTE = [['AL', '#2a4fa3'], ['RC', '#b3273e'], ['MS', '#e0a526'], ['JP', '#4c7443']];
const col = (c, d) => `<ul class="pp-colunas ${c}" aria-label="Pedidos por mês">\n${d.map(([t, ...v]) => `  <li><div>${v.map(n => `<i style="--pp-v:${n}"></i>`).join('')}</div><span>${t}</span></li>`).join('\n')}\n</ul>`, col1 = (c, d) => `<ul class="pp-colunas ${c}" aria-label="Pedidos por dia">\n${d.map(([t, n]) => `  <li${n < 0 ? ' data-neg' : ''} style="--pp-v:${(Math.abs(n) / 28).toFixed(3)}">${c === 'pp-v-saldo' ? `<i><b>${n < 0 ? '−' + -n : n}</b></i>` : `<b>${n}</b><i></i>`}<span>${t}</span></li>`).join('\n')}\n</ul>`;
const leg = (...x) => `<p class="pp-v-legenda">${x.map((t, i) => `<span style="--c:var(--${i ? 'pp-g' + (i + 1) : 'pp-cor'})">${t}</span>`).join('')}</p>\n`, SEM = [['Seg', 14], ['Ter', 20], ['Qua', 18], ['Qui', 28], ['Sex', 24]];
varia({
progresso: [
  ['Tira colada', '4P01.1', prog('pp-v-tira', 62)], ['Fita washi', '4P01.2', prog('pp-v-washi', 55, ';--c:#b3273e')], ['Lápis de cor', '4P01.3', prog('pp-v-lapis-p', 58)], ['Com bandeirinha', '4P01.4', `<div class="pp-v-com-bandeira" style="--pp-v:.64"><b>64%</b>\n  <div class="pp-progresso" role="progressbar" aria-label="Envio" aria-valuenow="64"><i></i></div>\n</div>`], ['Com reserva', '4P01.5', prog('pp-v-reserva', 35, ';--reserva:.7')], ['Linha fina de topo', '4P01.6', prog('pp-v-linha-p', 70)],
],
anel: [
  ['Fino', '4P04.1', anel('pp-v-fino-a', 68)], ['Grosso, de cartolina', '4P04.2', anel('pp-v-grosso-a', 68)], ['Meia-lua', '4P04.3', anel('pp-v-meia', 72)], ['Costurado', '4P04.5', anel('pp-v-costura-a', 68)], ['Mini', '4P04.6', `<p>${anel('pp-v-mini-a', 40, '', '')} 4 de 10 folhas prontas</p>`],
  ['Várias metas', '4P04.4', `<div class="pp-v-aneis" role="img" aria-label="Leitura 80%, escrita 60%, revisão 35%">\n${[[.8, 'pp-g1'], [.6, 'pp-g2'], [.35, 'pp-g3']].map(([v, c], i) => `  <div class="pp-anel" style="--pp-v:${v};--i:${i};--c:var(--${c})"></div>`).join('\n')}\n</div>\n${leg('Leitura 80%', 'Escrita 60%', 'Revisão 35%').replace('<p ', '<p style="margin:12px 0 0" ')}`],
],
alerta: [
  ['Alto contraste', '4V04.2', `<div class="pp-pilha" style="justify-items:stretch">\n  ${alerta('pp-v-forte', 'ok', '<div><strong>Ata aprovada</strong>Já está no arquivo.</div>')}\n  ${alerta('pp-v-forte', 'erro', '<div><strong>Prazo vencido</strong>O recurso terminou ontem.</div>')}\n</div>`], ['Com lista de problemas', '4V04.3', alerta('', 'erro', '<div><strong>Faltam dois campos</strong><ul><li>Número do processo</li><li>Data da sessão</li></ul></div>')],
  ['Com ação', '4V04.4', alerta('', 'info', '<div><strong>Nova versão do texto</strong>Alguém alterou enquanto você lia.</div><button class="pp-botao pp-pequeno">Atualizar</button>')], ['Com detalhes', '4V04.5', alerta('', 'atencao', '<div><strong>Envio incompleto</strong><details><summary>Ver detalhes</summary><p>3 de 5 arquivos chegaram.</p></details></div>')],
  ['Uma linha', '4V04.6', alerta('pp-v-linha-al', 'info', '<div><strong>Rascunho.</strong>Salvo há pouco.</div>')], ['Colado com fita', '4V04', alerta('pp-v-colado', 'atencao', '<span class="pp-fita" style="--c:#e0a526"></span><div><strong>Lembrete</strong>A gráfica fecha às 17h.</div>')],
],
esqueleto: [
  ['Luz varrendo', '4P09.1', '<div style="display:grid;gap:10px" aria-busy="true" aria-label="Carregando"><span class="pp-esqueleto pp-v-varre" style="width:55%"></span><span class="pp-esqueleto pp-v-varre"></span><span class="pp-esqueleto pp-v-varre" style="width:80%"></span></div>'], ['Parado', '4P09.3', '<div style="display:grid;gap:10px" aria-busy="true" aria-label="Carregando"><span class="pp-esqueleto pp-v-parado" style="width:55%"></span><span class="pp-esqueleto pp-v-parado"></span></div>'],
  ['Linhas de caderno', '4P09.4', '<span class="pp-v-linhas-e" aria-busy="true" role="img" aria-label="Carregando texto"><i style="top:15px;width:62%"></i><i style="top:46px;width:78%"></i><i style="top:78px;width:40%"></i></span>'], ['Cantoneiras de álbum', '4P09.5', '<span class="pp-v-cantoneiras-e" role="img" aria-label="Carregando foto"></span>'],
],
aviso: [
  ['Bilhete adesivo', '4V01.1', aviso('Mostrar bilhete', 'pp-v-bilhete-a', '{}'), 2], ['Tíquete com ação', '4V01.2 4V03.1', aviso('Mostrar tíquete', 'pp-v-tiquete', "{ acao: 'Desfazer' }", 'Nota excluída'), 2], ['Etiqueta com cordão', '4V01.3', aviso('Mostrar etiqueta', 'pp-v-cordao-a', "{ tipo: 'ok' }"), 2], ['Tira de recibo', '4V01.4', aviso('Imprimir recibo', 'pp-v-recibo-a', "{ tipo: 'ok' }", 'Pagamento recebido, R$ 48,00'), 2],
  ['Fio de tempo', '4V01.5', aviso('Mostrar com tempo', 'pp-v-fio', "{ tempo: 5000 }"), 2],
],
dica: [
  ['Kraft', '4V09.1', dica('pp-v-kraft-d', 'v-d1', 'Papel', 'Feito de fibra longa.')], ['Papel vegetal', '4V09.2', dica('pp-v-vegetal-d', 'v-d2', 'Papel', 'Deixa ver o que está atrás.')], ['Com atalho', '4V09.3', dica('', 'v-d3', 'Salvar', 'Salvar agora <kbd class="pp-v-tecla">Ctrl S</kbd>')],
  ['Definição de termo', '4V09.6', '<p style="margin-top:44px">O caderno usa papel <span class="pp-dica"><button class="pp-v-termo" aria-describedby="v-d4">vergê</button><span role="tooltip" id="v-d4">Papel com linhas finas paralelas.</span></span> creme.</p>'], ['Abaixo do botão', '4V09', `<div style="padding-bottom:44px;text-align:center"><span class="pp-dica pp-v-baixo-d">\n  <button class="pp-botao" aria-describedby="v-d5">Ajuda</button>\n  <span role="tooltip" id="v-d5">Abre para baixo.</span>\n</span></div>`],
],
selo: [
  ['Só texto', '4S01.1', selos('pp-v-so-texto')], ['Com ícone', '4S01.2', fila(`<span class="pp-selo pp-v-com-icone" data-tipo="ok">${I('visto')}Aprovado</span>`, `<span class="pp-selo pp-v-com-icone" data-tipo="info">${I('lapis')}Em revisão</span>`)], ['Carimbo', '4S01.4', selos('pp-v-carimbo-s')], ['Etiqueta com furo', '4S01.5', selos('pp-v-etiqueta-s')], ['Fita washi', '4S01.6', selos('pp-v-washi-s')], ['Contorno riscado', '4S01.7', selos('pp-v-riscado')],
],
avatar: [
  ['Iniciais em relevo', '4S05.2', fila(av('pp-v-relevo', 'AL'), av('pp-v-relevo', 'RC'))], ['Silhueta recortada', '4S05.3', fila(av('pp-v-silhueta', '', '--c:#2a4fa3', ' role="img" aria-label="Sem foto"'), av('pp-v-silhueta', '', '--c:#4c7443', ' role="img" aria-label="Sem foto"'))], ['Quadrado, para equipes', '4S05.5', fila(av('pp-v-quadrado-v', 'DL', '--c:#2a4fa3'), av('pp-v-quadrado-v', 'TI', '--c:#4c7443'))], ['Selo postal', '4S05.6', fila(...GENTE.slice(0, 3).map(([t, c]) => av('pp-v-selo-v', t, '--c:' + c)))], ['Polaroid', '4S05.7', fila(...GENTE.slice(0, 2).map(([t, c]) => av('pp-v-polaroide', t, '--c:' + c)))],
  ['Lado a lado', '4S07.2', `<div class="pp-avatares pp-v-soltos">${GENTE.map(([t, c]) => av('', t, '--c:' + c)).join('')}</div>`], ['Pilha vertical', '4S07.4', `<div class="pp-avatares pp-v-em-pe-v">${GENTE.slice(0, 3).map(([t, c]) => av('', t, '--c:' + c)).join('')}</div>`], ['Leque de cartas', '4S07.5', `<div class="pp-avatares pp-v-leque" tabindex="0" role="group" aria-label="Equipe">${GENTE.map(([t, c], i) => av('', t, `--c:${c};--i:${i}`)).join('')}</div>`],
],
indicador: [
  ['Ficha com aba', '4S18.6', '<div class="pp-indicador pp-v-aba"><span>Protocolo</span><strong>342</strong><small>documentos no mês</small></div>'], ['Com ícone', '4S18.5', `<div class="pp-indicador pp-v-lado-i"><span>Cadernos</span><strong>86</strong><small>em estoque</small><span class="pp-v-ficha-i">${I('caderno')}</span></div>`], ['Com meta e anel', '4S18.4', `<div class="pp-indicador pp-v-lado-i"><span>Leituras</span><strong>34</strong><small>de 50 na meta</small>${anel('', 68)}</div>`],
  ['Com comparação', '4S18.2', '<div class="pp-indicador"><span>Atendimentos</span><div class="pp-v-duplo"><div><b>214</b>Neste mês</div><div><b>187</b>Mês passado</div></div></div>'], ['Com minigráfico', '4S18.3', '<div class="pp-indicador pp-v-lado-i"><span>Visitas</span><strong>1.204</strong><small>últimos 6 dias</small><svg width="110" height="50" viewBox="0 0 110 50" role="img" aria-label="Subindo" fill="none" stroke="var(--pp-cor)" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M4 42 24 34l20 6 20-18 20 4 22-20"/></svg></div>'],
],
colunas: [
  ['Agrupadas', '4G01.2', leg('2025', '2026') + col('pp-v-agrupadas', [['Jan', .4, .6], ['Fev', .55, .7], ['Mar', .5, .95], ['Abr', .7, .8]])], ['Empilhadas', '4G01.3', leg('Balcão', 'Site', 'Feira') + col('pp-v-camadas-c', [['Jan', .3, .2, .1], ['Fev', .35, .25, .15], ['Mar', .4, .3, .25], ['Abr', .3, .35, .2]])], ['Empilhadas em 100%', '4G01.4', leg('Balcão', 'Site') + col('pp-v-camadas-c', [['Jan', .7, .3], ['Fev', .6, .4], ['Mar', .45, .55], ['Abr', .35, .65]])],
  ['Positivo e negativo', '4G01.5', col1('pp-v-saldo', [['Jan', 18], ['Fev', -9], ['Mar', 24], ['Abr', -14], ['Mai', 11]])], ['Sanfona', '4G01.6', col1('pp-v-sanfona-c', SEM)], ['Hachura a lápis', '4G01.7', col1('pp-v-lapis-c', SEM)],
],
});

/* ---------- Peças de papel ---------- */
const nota = (c, t, s = '') => `<div class="pp-nota ${c}" style="${s}">${t}</div>`, canto = (c, s = '') => `<article class="pp-canto ${c}" style="${s}">\n  <h3>Guia de tipos de papel</h3>\n  <p>Vergê tem linhas finas, linho lembra tecido.</p>\n  <button class="pp-dobra" data-pp-alterna aria-pressed="false" aria-label="Salvar guia"></button>\n</article>`;
const bilhete = (c, a, k) => `<div class="pp-bilhete ${c}">\n  <div>${a}</div>${k ? `\n  <button class="pp-canhoto" data-pp-alterna aria-pressed="false">${k}</button>` : ''}\n</div>`, foto = (c, t, x = '', bg = '#a9c6f0 55%,#4c7443 55%', s = '') => `<figure class="pp-foto ${c}"${s && ` style="${s}"`}>\n  <div style="background:linear-gradient(${bg})"></div>\n  <figcaption>${t}</figcaption>${x}\n</figure>`;
const env = (c, x = '<strong>Para Ana Lima</strong><br>Rua das Folhas, 120', l = '\n  <span class="pp-lacre"></span>') => `<button class="pp-envelope ${c}" aria-expanded="false" aria-label="Carta">\n  <span class="pp-carta">${x}</span>${l}\n</button>`;
varia({
postit: [
  ['Mini marcador', '3C08.2 5-32.2', fila(nota('pp-v-mini', 'Revisar', '--r:-1deg'), nota('pp-v-mini', 'Assinar', '--c:#f9b9c3;--r:1deg'), nota('pp-v-mini', 'Feito', '--c:#cfe8b9;--r:-.6deg'))], ['Bloco, puxe a de cima', '3C08.3 5-32.3', `<div class="pp-v-bloco-n" id="v-bloco">\n  ${nota('', 'Terceira nota')}\n  ${nota('', 'Segunda nota')}\n  ${nota('', 'Primeira nota')}\n</div>\n<button class="pp-botao pp-pequeno" style="margin-top:22px" data-pp-v-solta="#v-bloco">Soltar a de cima</button>`, 1],
  ['Desgastado', '5-32.4', '<div class="pp-nota pp-v-velho">Lembrete vencido<span class="pp-v-queda"></span></div>'], ['Cores por tipo', '3C08.1', fila(nota('', 'Ideia'), nota('', 'Dúvida', '--c:#b5d8f7;--r:1deg'), nota('', 'Urgente', '--c:#f9b9c3;--r:-1deg'))],
],
canto: [
  ['Espiada', '5-01.2', canto('pp-v-olha'), 2], ['Verso colorido', '5-01.3', canto('pp-v-verso', '--c:#e0a526'), 2], ['Canto de baixo', '5-01.4', canto('pp-v-baixo'), 2],
],
carimbo: [
  ['Redondo', '5-57.3', '<span class="pp-carimbo pp-v-redondo">Recebido<svg viewBox="0 0 132 132" aria-hidden="true"><path id="v-arco" d="M17 66a49 49 0 0 1 98 0" fill="none"/><text text-anchor="middle"><textPath href="#v-arco" startOffset="50%">Câmara Municipal</textPath></text></svg></span>'], ['Com data', '5-57.2', '<span class="pp-carimbo pp-v-data"><span>Recebido</span><b>27 dez 2026</b><span>Protocolo</span></span>'], ['Tinta fraca', '5-57.4', '<span class="pp-carimbo pp-v-fraco">Segunda via</span>'],
  ['Numerador', '5-57.5', `<span class="pp-carimbo pp-v-numero">${[...'000342'].map(n => `<i>${n}</i>`).join('')}</span>`],
],
bilhete: [
  ['Cupom de desconto', '3C07.2 5-43.2', bilhete('pp-v-cupom', '<strong>20%</strong><br>em cadernos de linho', 'Usar'), 2], ['Cartão de embarque', '3C07.3 5-43.3', bilhete('pp-v-embarque', '<div class="pp-v-rota">BSB<i></i>GRU</div>\n    <dl class="pp-v-dados"><div><dt>Data</dt><dd>12 jan</dd></div><div><dt>Portão</dt><dd>7</dd></div><div><dt>Assento</dt><dd>14C</dd></div></dl>', 'Embarcar'), 2], ['Rifa', '5-43.4', bilhete('pp-v-rifa', 'Rifa da oficina<b>0428</b>', '<span>Nº 0428</span>'), 2],
  ['Já usado', '5-43.5', bilhete('pp-v-usado', '<strong>Oficina de encadernação</strong><br>Usado em 20 dez')], ['Em pé', '5-43.1', bilhete('pp-v-em-pe-b', '<strong>Concerto de câmara</strong><br>Domingo, 19h<br>Fila C, lugar 8', 'Usar'), 2],
],
foto: [
  ['Cantoneiras de álbum', '5-40.2', foto('pp-v-album', 'Passeio no campo')], ['Varal com pregadores', '5-40.3', `<div class="pp-v-varal" tabindex="0" role="group" aria-label="Fotos">\n${[['Campo', '#a9c6f0 55%,#4c7443 55%', -3], ['Praia', '#b5d8f7 50%,#e9cfa4 50%', 2], ['Serra', '#f9d9a8 45%,#6f7f9b 45%', -1.5]].map(([t, g, r]) => foto('', t, '', g, `--r:${r}deg`)).join('\n')}\n</div>`],
  ['Fita nas duas pontas', '5-33.3', foto('', 'Dois cantos presos', '\n  <span class="pp-fita pp-v-canto-1" style="--c:#b3273e"></span><span class="pp-fita pp-v-canto-2" style="--c:#b3273e"></span>', undefined, 'margin:8px 0 8px 26px')], ['Fita estampada', '5-33.2', foto('', 'Bolinhas', '\n  <span class="pp-fita pp-v-bolinhas" style="--c:#b3273e"></span>') + '\n' + foto('', 'Xadrez', '\n  <span class="pp-fita pp-v-xadrez" style="--c:#4c7443"></span>')], ['Fita transparente', '5-33.4', foto('', 'Fita comum', '\n  <span class="pp-fita pp-v-clara"></span>')], ['Borda frisada', '5-40', foto('pp-v-frisada', 'Revelada em 1962')],
],
envelope: [
  ['Aéreo', '5-53.2', env('pp-v-aereo'), 2], ['Com janela', '5-53.3 3C09.2', env('pp-v-janela', undefined, ''), 2], ['Espia ao passar o ponteiro', '5-53.4', env('pp-v-espiada', '<strong>Só uma espiada</strong><br>Clique para abrir.', ''), 2], ['Já lido', '3C09.5', env('pp-v-lido', '<strong>Convite de abril</strong><br>Já respondido.', ''), 2],
],
});
}
/* Variações da pesquisa que os exemplos principais já mostram, sem classe própria */
const VARIACOES_JA = '1A05.1 1A05.3 1A06.1 1A07.1 1A13.1 1A13.2 1A13.3 1A14.2 1A16.1 1A16.2 1A17.1 1A18.1 1A20.1 1A21.1 1A22.1 1A25.2 1A26.3 1A27.2 1A29.1 1A31.1 1A31.2 1A32.2 1A33.1 1A36.2 1B02.1 1B02.3 1B03.1 1B03.5 1B04.1 1B04.2 1B04.3 1B08.1 1B09.1 1B10.1 1B11.1 1B12.3 1B13.1 1B13.2 1C02.2 1C03.1 1C05.1 1C08.1 1C09.1 1C09.3 1C10.1 1C10.2 1C11.1 1C11.2 1C11.3 1C12.2 1C13.2 1C14.1 1C15.1 1C17.1 1C17.2 1C18.1 1C18.4 1C19.1 1C20.1 1C21.1 1C22.1 1D03.1 1D04.1 1D07.1 1D09.1 1D10.1 1D11.1 1D13.1 1D13.3 1D15.1 1D16.1 1D17.2 1D17.4 1D17.5 1D17.6 1D19.1 1D19.2 1D20.1 1D22.1 1D23.1 1D24.1 1D24.2 1D24.4 1D25.2 1D26.1 1A01.2 1A03.1 1A08.1 1A08.2 1A08.3 1A10.1 1A11.1 1A23.1 1A23.2 1A23.3 1B05.1 1B05.3 1C06.2 1C16.1 1C16.2 1D01.2 1D01.6 1D05.1 2C08.2 2C10.1 2C16.1 2C16.7 2C19.1 2C19.5 2E13.2 2S13.2 2S13.6 3N04.1 3N10.2 3N13.4 3N21.4 1B06.1 3C01.4 3C02.1 3L01.1 3L20.1 4T11.5 4V01.6 4V03.1 4V04.1 4P09.2 4V09.4 4S01.3 4S05.1 4S07.1 4S07.3 4S18.1 4G01.1 5-01.1 5-32.1 5-32.5 5-57.1 5-53.1 3C09.1 5-33.1 5-40.1 3C07.1';
