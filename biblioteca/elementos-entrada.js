/* Exemplos do módulo paper-ui-entrada. p: itens da pesquisa que o elemento cobre. */
modulo('entrada', 'entrada', [
{ id: 'encaixes', p: '2S02', n: 'Slider com encaixes', b: 'steps range passos', d: 'O pino para em cada marca. Informe a quantidade em --n.', t: 'Ir até a marca 180', u: ['form', 'arrasta'], js: 1, h: `
<span class="pp-slider pp-encaixes" style="--n:5"><input type="range" min="1" max="5" value="3" aria-label="Firmeza"><i></i></span><div class="pp-pontos" aria-hidden="true"><span>Mole</span><span></span><span>Média</span><span></span><span>Dura</span></div>` },
{ id: 'slider-centro', p: '2S03', n: 'Slider a partir do centro', b: 'bipolar balanço', d: 'A cor sai do meio para o lado escolhido.', u: ['form', 'arrasta'], js: 1, h: `
<div class="pp-rotulo"><label for="bal">Equilíbrio</label><output for="bal"></output></div><span class="pp-slider pp-centrado"><input type="range" id="bal" min="-50" max="50" value="20"><i></i></span>` },
{ id: 'slider-balao', p: '2S04', n: 'Slider com balão', b: 'tooltip valor', d: 'O valor acompanha o pino em uma etiqueta.', t: 'Etiqueta 180', u: ['form', 'arrasta'], js: 1, h: `
<span class="pp-slider pp-balao"><input type="range" value="60" data-unidade="%" aria-label="Opacidade"><i></i><output></output></span>` },
{ id: 'slider-campo', p: '2S05', n: 'Slider com campo', b: 'input number preciso', d: 'Arraste para aproximar e digite para acertar.', u: ['form', 'arrasta'], js: 1, h: `
<div class="pp-com-campo"><span class="pp-slider"><input type="range" id="larg" min="50" max="400" value="210" aria-label="Largura em milímetros"><i></i></span><input class="pp-entrada" type="number" min="50" max="400" value="210" data-pp-liga="#larg" aria-label="Largura em milímetros, digitada"></div>` },
{ id: 'coluna-nivel', p: '2S06 2S27', n: 'Colunas de nível', b: 'vertical fader volume mixer equalizador', d: 'Um controle vertical sozinho ou vários, como em uma mesa de som.', u: ['form', 'arrasta'], js: 1, h: `
<div class="pp-mesa">${[['Grave', 70], ['Médio', 45], ['Agudo', 60], ['Geral', 80]].map(([n, v]) => `<label><span class="pp-coluna"><input type="range" value="${v}"></span>${n}</label>`).join('')}</div>` },
{ id: 'slider-elastico', p: '2S07', n: 'Slider elástico', b: 'elastic rubber band', d: 'Passe do limite e o sulco estica; ao soltar, volta com mola.', t: 'Voltar 320', u: ['form', 'arrasta'], js: 1, h: `
<span class="pp-slider pp-elastico"><input type="range" value="80" aria-label="Volume"><i></i></span>` },
{ id: 'slider-zoom', p: '2S08', n: 'Slider com ajuste fino', b: 'zoom precisão régua', d: 'O sulco se abre em uma régua enquanto você segura.', t: 'Abrir 180', u: ['form', 'arrasta'], js: 1, h: `
<div class="pp-rotulo"><label for="fin">Corte</label><output for="fin"></output></div><span class="pp-slider pp-ampliado"><input type="range" id="fin" value="42" step="0.5" data-unidade=" mm"><i></i></span>` },
{ id: 'slider-log', p: '2S09', n: 'Slider não linear', b: 'logarítmico escala preço', d: 'Passos curtos nos valores pequenos e longos nos grandes. O valor real fica em data-valor.', u: ['form', 'arrasta'], js: 1, h: `
<div class="pp-rotulo"><label for="tir">Tiragem</label><output for="tir"></output></div><span class="pp-slider"><input type="range" id="tir" min="0" max="1000" value="450" data-de="10" data-ate="100000" data-sufixo=" cópias"><i></i></span>` },
{ id: 'faixa', p: '2S11 2S12', n: 'Faixa com dois pinos', b: 'range slider intervalo histograma preço', d: 'Escolhe um intervalo. Com data-barras, mostra a distribuição por cima.', u: ['form', 'arrasta'], js: 1, h: `
<div class="pp-rotulo"><span>Preço</span><output id="faixa-s"></output></div>
<span class="pp-faixa" data-pp-saida="#faixa-s" data-prefixo="R$ " data-barras="2,5,9,14,18,22,19,15,11,8,6,4,3,2"><input type="range" min="0" max="300" step="5" value="60" aria-label="Preço mínimo"><input type="range" min="0" max="300" step="5" value="190" aria-label="Preço máximo"></span>` },
{ id: 'dial-posicoes', p: '2S14', n: 'Dial de posições', b: 'rotary switch seletor', d: 'Para em cada nome ao redor.', t: 'Ajuste 180', u: ['form', 'arrasta'], js: 1, h: `
<label class="pp-dial pp-pequeno pp-posicoes" data-rotulos="Desligado|Baixo|Médio|Alto"><input type="range" value="1" aria-label="Potência"><output></output></label>` },
{ id: 'dial-centro', p: '2S15', n: 'Dial a partir do centro', b: 'pan bipolar', d: 'O arco cresce para os dois lados a partir do alto.', u: ['form', 'arrasta'], js: 1, h: `
<label class="pp-dial pp-pequeno pp-centrado"><input type="range" min="-50" max="50" value="-18" aria-label="Direção"><output></output></label>` },
{ id: 'giro', p: '2S16', n: 'Botão giratório sem fim', b: 'infinite knob encoder', d: 'Gira quantas voltas for preciso. data-graus define quanto vale cada passo.', u: ['form', 'arrasta'], js: 1, h: `
<label class="pp-giro"><input type="number" value="0" aria-label="Passos"><output></output></label>` },
{ id: 'concentrico', p: '2S17', n: 'Dials concêntricos', b: 'concentric knob duplo', d: 'O anel de fora e o do centro ajustam valores diferentes.', u: ['form', 'arrasta'], js: 1, h: `
<div class="pp-concentrico"><label class="pp-dial"><input type="range" value="70" aria-label="Volume"><output></output></label><label class="pp-dial"><input type="range" value="35" aria-label="Tom"><output></output></label></div>` },
{ id: 'termostato', p: '2S18', n: 'Termostato', b: 'temperatura thermostat', d: 'A cor passa do frio ao quente conforme o valor.', u: ['form', 'arrasta'], js: 1, h: `
<label class="pp-dial pp-termostato"><input type="range" min="14" max="30" value="22" data-unidade="°" aria-label="Temperatura desejada"><output></output><small>agora 19°</small></label>` },
{ id: 'arco', p: '2S19', n: 'Slider em arco', b: 'arc semicircle', d: 'Meio círculo com o valor no centro.', t: 'Ajuste 180', u: ['form', 'arrasta'], js: 1, h: `
<label class="pp-arco"><input type="range" value="65" data-unidade="%" aria-label="Brilho"><i></i><output></output></label>` },
{ id: 'aro', p: '2S20', n: 'Faixa circular de horário', b: 'sleep range clock sono turno', d: 'Duas pontas em volta de 24 horas, de 15 em 15 minutos.', u: ['form', 'arrasta'], js: 1, h: `
<div class="pp-aro" role="group" aria-label="Horário de descanso"><button type="button" data-ponta="a" aria-label="Início">☾</button><button type="button" data-ponta="b" aria-label="Fim">☀</button><span></span></div>` },
{ id: 'regua', p: '2S21', n: 'Régua que rola', b: 'ruler picker peso altura', d: 'Puxe a régua por baixo da agulha.', u: ['form', 'arrasta'], js: 1, h: `
<div class="pp-rotulo"><span>Altura</span><output id="regua-s"></output></div><div class="pp-regua" data-de="100" data-ate="220" data-valor="168" data-unidade=" cm" data-nome="Altura" data-pp-saida="#regua-s"></div>` },
{ id: 'rodinha', p: '2S22 2S23', n: 'Rodinha de ajuste', b: 'jog wheel thumbwheel scrub', d: 'Role as ranhuras para mudar o campo ligado a ela, passo a passo.', u: ['form', 'arrasta'], js: 1, h: `
<div class="pp-pilha"><input class="pp-entrada" type="number" id="rod-q" value="24" aria-label="Quadro" style="width:110px"><div class="pp-rodinha" data-pp-gira="#rod-q" aria-label="Ajustar quadro"></div></div>` },
{ id: 'joystick', p: '2S24', n: 'Alavanca', b: 'joystick direção', d: 'Volta ao centro quando solta. Avisa a posição com pp-move.', t: 'Voltar 320', u: ['arrasta'], js: 1, h: `
<div class="pp-fila"><div class="pp-joystick" aria-label="Direção" role="application" data-pp-saida="#joy-s"><i></i></div><output id="joy-s"></output></div>` },
{ id: 'xy', p: '2S25', n: 'Painel de dois eixos', b: 'xy pad', d: 'Um ponto define dois valores ao mesmo tempo.', u: ['arrasta'], js: 1, h: `
<div class="pp-xy" data-x=".6" data-y=".35" role="application" aria-label="Posição da luz" data-pp-saida="#xy-s"><i></i></div><output id="xy-s"></output>` },
{ id: 'curva', p: '2S26', n: 'Editor de curva', b: 'bezier easing cubic', d: 'Arraste os dois pontos. A bolinha mostra o movimento resultante.', u: ['arrasta'], js: 1, h: `
<div class="pp-curva" data-valor="0.3,0.9,0.3,1"></div>` },
{ id: 'antes', p: '2S28', n: 'Antes e depois', b: 'before after image compare comparar imagens', d: 'Puxe a divisória para comparar duas imagens.', u: ['arrasta'], js: 1, h: `
<div class="pp-antes"><svg viewBox="0 0 300 180" aria-label="Esboço"><path fill="#efe6d4" d="M0 0h300v180H0z"/><path d="M0 150 70 80l50 45 60-75 120 100" fill="none" stroke="#6d675d" stroke-width="2.500" stroke-dasharray="6 4"/><circle cx="235" cy="45" r="20" fill="none" stroke="#6d675d" stroke-width="2.500" stroke-dasharray="6 4"/></svg><svg viewBox="0 0 300 180" aria-label="Final"><path fill="#a9c6f0" d="M0 0h300v180H0z"/><circle cx="235" cy="45" r="20" fill="#f2c62f"/><path fill="#4673c4" d="M0 150 70 80l50 45 60-75 120 100v30H0z"/><path fill="#2a4fa3" d="M0 165q80-40 160-10t140-15v40H0z"/></svg><input type="range" value="50" aria-label="Comparar esboço e final"></div>` },
/* ---- campos ---- */
{ id: 'flutua', p: '2C02', n: 'Campo com rótulo flutuante', b: 'floating label', d: 'O rótulo sobe e diminui quando há texto ou foco.', t: 'Subir 180', u: ['form'], h: `
<label class="pp-flutua"><input class="pp-entrada" placeholder=" "><span>Título do projeto</span></label>` },
{ id: 'linha', p: '2C03', n: 'Linha pautada', b: 'underline caderno textarea', d: 'Só a linha de base. Na área de texto, a pauta de caderno inteira.', t: 'Linha 240', u: ['form'], h: `
<div class="pp-pilha" style="justify-items:stretch"><input class="pp-entrada pp-linha" aria-label="Nome" placeholder="Nome completo"><textarea class="pp-entrada pp-linha" aria-label="Anotação">Lembrar de levar as folhas de prova na quinta.</textarea></div>` },
{ id: 'afixo', p: '2C04 2C13 2C14 2C21', n: 'Campo com partes fixas e máscara', b: 'prefix suffix addon telefone país moeda dinheiro cpf mask', d: 'Prefixo, sufixo, código de país, máscara com data-mascara e dinheiro com data-dinheiro.', js: 1, u: ['form'], h: `
<div class="pp-pilha" style="justify-items:stretch">
  <div class="pp-afixo"><span>https://</span><input aria-label="Endereço" placeholder="seusite"><span>.com.br</span></div>
  <div class="pp-afixo"><select aria-label="País"><option>+55</option><option>+351</option><option>+1</option></select><input type="tel" aria-label="Telefone" data-mascara="(99) 99999-9999" placeholder="(00) 00000-0000"></div>
  <div class="pp-afixo"><span>R$</span><input inputmode="numeric" aria-label="Valor" data-dinheiro placeholder="0,00"></div>
  <div class="pp-afixo"><span>CPF</span><input inputmode="numeric" aria-label="CPF" data-mascara="999.999.999-99" placeholder="000.000.000-00"></div>
</div>` },
{ id: 'no-lugar', p: '2C05', n: 'Edição no lugar', b: 'inline edit título', d: 'Parece texto até ser clicado. Enter guarda, Esc desfaz.', js: 1, u: ['form'], h: `
<label class="pp-no-lugar"><input value="Caderno de campo" aria-label="Nome do projeto"></label>` },
{ id: 'combo', p: '2C07 2E02', n: 'Lista com busca', b: 'combobox autocomplete autocompletar select', d: 'Digite para filtrar um select comum, que continua valendo no formulário. Com data-livre, aceita outro texto.', t: 'Abrir 180', js: 1, u: ['form', 'abre'], h: `
<div class="pp-combo" data-dica="Procure uma cidade"><select aria-label="Cidade"><option value=""></option>${['Belém', 'Belo Horizonte', 'Brasília', 'Curitiba', 'Fortaleza', 'Porto Alegre', 'Recife', 'Salvador', 'São Paulo'].map(x => `<option value="${x}">${x}</option>`).join('')}</select></div>` },
{ id: 'multi', p: '2E03', n: 'Seleção múltipla', b: 'multi select tags', d: 'As escolhas viram fichas dentro do campo.', t: 'Abrir 180', js: 1, u: ['form', 'abre'], h: `
<div class="pp-combo" data-dica="Adicionar"><select multiple aria-label="Técnicas"><option value="1" selected>Dobradura</option><option value="2" selected>Recorte</option><option value="3">Colagem</option><option value="4">Aquarela</option><option value="5">Gravura</option></select></div>` },
{ id: 'etiquetas', p: '2E04 1D06', n: 'Etiquetas livres', b: 'tags input chips palavras-chave', d: 'Enter ou vírgula cria uma ficha. Apagar com o campo vazio tira a última.', t: 'Entrar 240', js: 1, u: ['form'], h: `
<div class="pp-etiquetas" data-livres><input type="hidden" name="etiquetas" value="papel,oficina"><input aria-label="Nova etiqueta" placeholder="Nova etiqueta"></div>` },
{ id: 'forca', p: '2C09 4S12', n: 'Força da senha', b: 'password strength meter', d: 'Quatro tiras e uma frase dizem o que melhorar.', t: 'Encher 240', js: 1, u: ['form'], h: `
<label class="pp-campo"><span>Nova senha</span><input class="pp-entrada" id="fs" type="password" autocomplete="new-password"></label><div class="pp-forca" data-pp-forca="#fs"></div>` },
{ id: 'teclado', p: '2C11', n: 'Teclado de código', b: 'pin pad numérico', d: 'Avisa com pp-completo. Chame preventDefault para recusar e tremer. Aqui o código certo é 1234.', js: 1, u: ['form'], h: `
<div class="pp-teclado" id="tec1"></div>
<script>document.querySelector('#tec1').addEventListener('pp-completo', e => { if (e.detail.valor === '1234') PaperUI.aviso('Aberto', { tipo: 'ok' }); else e.preventDefault(); });<\/script>` },
{ id: 'padrao', p: '2C12', n: 'Padrão de desbloqueio', b: 'pattern lock linha', d: 'Uma linha une os furos. No teclado, espaço marca e Enter termina.', js: 1, u: ['arrasta'], h: `
<div class="pp-padrao" id="pad1" role="group" aria-label="Padrão"></div>
<script>document.querySelector('#pad1').addEventListener('pp-completo', e => PaperUI.aviso('Padrão ' + e.detail.valor));<\/script>` },
{ id: 'pagamento', p: '2C15', n: 'Cartão de pagamento', b: 'credit card checkout', d: 'O cartão repete o que é digitado e vira no código de segurança.', t: 'Virar 480', js: 1, l: 1, u: ['form'], h: `
<div class="pp-fila" style="align-items:flex-start;gap:28px"><div class="pp-pagamento" id="cc" aria-hidden="true"><div><div><i></i><b data-pp-espelha="#cc-n">•••• •••• •••• ••••</b><p><span data-pp-espelha="#cc-t">SEU NOME</span><span data-pp-espelha="#cc-v">MM/AA</span></p></div><div><b data-pp-espelha="#cc-c">•••</b></div></div></div>
<div class="pp-pilha" style="flex:1 1 240px;justify-items:stretch"><input class="pp-entrada" id="cc-n" data-mascara="9999 9999 9999 9999" inputmode="numeric" placeholder="Número do cartão" aria-label="Número do cartão" autocomplete="off"><input class="pp-entrada" id="cc-t" placeholder="Nome impresso" aria-label="Nome impresso" autocomplete="off"><div style="display:grid;grid-template-columns:1fr 1fr;gap:12px"><input class="pp-entrada" id="cc-v" data-mascara="99/99" inputmode="numeric" placeholder="Validade" aria-label="Validade" autocomplete="off"><input class="pp-entrada" id="cc-c" data-mascara="999" data-pp-verso="#cc" inputmode="numeric" placeholder="Código" aria-label="Código de segurança" autocomplete="off"></div></div></div>` },
{ id: 'sobra', p: '2C17', n: 'Contador de caracteres', b: 'character count limite', d: 'Um anel enche e a cor muda perto do limite.', js: 1, u: ['form'], h: `
<textarea class="pp-entrada" id="res" aria-label="Resumo">Oficina de encadernação para iniciantes.</textarea><output class="pp-sobra" data-pp-conta="#res" data-max="60"></output>` },
{ id: 'mencoes', p: '2C18', n: 'Menções', b: 'mentions @ arroba marcar pessoa', d: 'Digite @ e escolha um nome com as setas.', t: 'Abrir 180', js: 1, u: ['form', 'abre'], h: `
<div class="pp-mencoes" data-nomes="Ana,André,Bruno,Clara,Davi"><textarea class="pp-entrada" aria-label="Comentário" placeholder="Digite @ para chamar alguém"></textarea></div>` },
{ id: 'puxa', p: '2C20', n: 'Número arrastável', b: 'scrub drag number', d: 'Segure o rótulo e arraste para os lados, ou digite.', js: 1, u: ['form', 'arrasta'], h: `
<div class="pp-afixo" style="max-width:200px"><span data-pp-puxa="#esc" style="cursor:ew-resize;touch-action:none;user-select:none">⇆ Escala</span><input type="number" id="esc" value="100" min="10" max="400" aria-label="Escala"></div>` },
{ id: 'medida', p: '2C22 2E12', n: 'Medidas e duração', b: 'dimensões largura altura tempo horas minutos', d: 'Vários números em um só campo.', u: ['form'], h: `
<div class="pp-pilha"><div class="pp-medida" role="group" aria-label="Tamanho"><input type="number" value="21" aria-label="Largura"><span>×</span><input type="number" value="30" aria-label="Altura"><select aria-label="Unidade"><option>cm</option><option>mm</option><option>pol</option></select></div><div class="pp-medida" role="group" aria-label="Duração"><input type="number" value="1" min="0" max="99" aria-label="Horas"><span>h</span><input type="number" value="30" min="0" max="59" step="5" aria-label="Minutos"><span>min</span></div></div>` },
{ id: 'cascata', p: '2E05', n: 'Escolha em cascata', b: 'cascader níveis categorias', d: 'Cada escolha abre a coluna seguinte.', t: 'Entrar 240', js: 1, l: 1, u: ['form', 'abre'], h: `
<div class="pp-cascata" data-valor="Papel|Artesanal" data-pp-saida="#cas-s" data-dados='{"Papel":{"Artesanal":["Algodão","Banana","Washi"],"Industrial":["Offset","Couché"]},"Tecido":{"Natural":["Linho","Juta"]}}'></div><p class="pp-resumo" id="cas-s">Papel › Artesanal</p>` },
{ id: 'data-partes', p: '2E07', n: 'Data em partes', b: 'segmented date nascimento', d: 'Dia, mês e ano avançam sozinhos. Setas somam e datas impossíveis ficam vermelhas.', js: 1, u: ['form'], h: `
<div class="pp-medida pp-data-partes" role="group" aria-label="Data de nascimento"><input type="hidden" name="nascimento"><input maxlength="2" placeholder="dd" aria-label="Dia"><span>/</span><input maxlength="2" placeholder="mm" aria-label="Mês"><span>/</span><input maxlength="4" placeholder="aaaa" aria-label="Ano" style="width:3.6em"></div>` },
{ id: 'intervalo', p: '2E09', n: 'Intervalo de datas', b: 'date range período férias', d: 'O primeiro clique marca o início e o segundo, o fim.', js: 1, u: ['form'], h: `
<div class="pp-calendario" data-intervalo data-inicio="2026-12-08" data-fim="2026-12-12" data-pp-saida="#int-s"></div><p class="pp-resumo" id="int-s"></p>` },
{ id: 'relogio', p: '2E11', n: 'Relógio de ponteiro', b: 'time picker clock hora', d: 'Escolha a hora e o relógio passa aos minutos.', t: 'Ponteiro 240', js: 1, u: ['form', 'arrasta'], h: `
<div class="pp-relogio-escolhe" data-valor="14:30"></div>` },
{ id: 'cor-area', p: '2E14', n: 'Seletor de cor', b: 'color picker hex saturação', d: 'Área de cor, matiz e código. Avisa com pp-cor.', js: 1, u: ['form', 'arrasta'], h: `
<div class="pp-cor-area" data-valor="#c4552d"></div>` },
{ id: 'matiz', p: '2E15', n: 'Roda de matiz', b: 'hue wheel cor', d: 'Só o matiz, em círculo. O valor de 0 a 359 fica em data-valor.', js: 1, u: ['form', 'arrasta'], h: `
<div class="pp-matiz" data-valor="150" aria-label="Matiz"></div>` },
{ id: 'solte', p: '2E16 2E17 4P12 3L22', n: 'Soltar arquivos', b: 'upload drop zone envio anexar', d: 'Aceita arraste ou clique. O envio real é seu: atualize cada linha com PaperUI.envio. Aqui o progresso é simulado e nada sai do seu computador.', t: 'Encaixe 180', js: 1, l: 1, u: ['form', 'arrasta'], h: `
<label class="pp-solte" id="zona" data-pp-lista="#envios"><strong>Solte os arquivos aqui</strong><span class="pp-suave">ou clique para escolher</span><input type="file" multiple></label>
<ul class="pp-envios" id="envios"><li class="pp-envio" data-peso="2,4 MB" style="--pp-v:.62"><span>capa-final.pdf</span><small>62% de 2,4 MB</small><i></i><button type="button" class="pp-x" aria-label="Retirar capa-final.pdf"></button></li><li class="pp-envio" data-estado="erro" data-peso="8 MB" style="--pp-v:.3"><span>fotos.zip</span><small>Não foi enviado</small><i></i><button type="button" class="pp-x" aria-label="Retirar fotos.zip"></button></li></ul>
<script>document.querySelector('#zona').addEventListener('pp-arquivo', e => { let v = 0; const t = setInterval(() => { v += .2; PaperUI.envio(e.detail.linha, v < 1 ? v : 'ok'); if (v >= 1) clearInterval(t); }, 300); });<\/script>` },
{ id: 'retrato', p: '2E18', n: 'Foto de perfil', b: 'avatar upload crop zoom', d: 'Mostra a foto escolhida na moldura e permite aproximar.', js: 1, u: ['form'], h: `
<div class="pp-retrato"><label>Escolher foto<input type="file" accept="image/*" aria-label="Escolher foto"></label><div><span class="pp-suave">Aproximar</span><span class="pp-slider"><input type="range" value="0" aria-label="Aproximar"><i></i></span></div></div>` },
{ id: 'captura', p: '2E19', n: 'Captura de documento', b: 'scan câmera foto documento', d: 'No celular abre a câmera. Os cantos se fecham sobre a imagem.', t: 'Cantos 320', js: 1, u: ['form'], h: `
<label class="pp-captura">Encaixe o documento e toque para fotografar<input type="file" accept="image/*" capture="environment" aria-label="Fotografar documento"></label>` },
{ id: 'assina', p: '2E20', n: 'Assinatura desenhada', b: 'signature canvas', d: 'A tinta engrossa quando o traço é lento. O desenho vai em PNG no campo oculto.', js: 1, u: ['form', 'arrasta'], h: `
<div class="pp-assina"><canvas aria-label="Área para assinar"></canvas><input type="hidden" name="assinatura"><button type="button" class="pp-botao pp-pequeno pp-texto">Limpar</button></div>` },
{ id: 'assina-opcoes', p: '2E21', n: 'Assinatura digitada', b: 'signature type alternativa acessível', d: 'Alternativa ao desenho: o nome digitado aparece manuscrito.', js: 1, u: ['form'], h: `
<label class="pp-campo"><span>Digite seu nome para assinar</span><input class="pp-entrada" id="ass-n" value="Marina Duarte"></label><span class="pp-escrita" data-pp-espelha="#ass-n" aria-hidden="true">Assinatura</span>` },
{ id: 'emocoes', p: '2E27', n: 'Roda de emoções', b: 'feelings wheel sentimento', d: 'Oito pétalas. A escolhida cresce e aparece no centro.', t: 'Crescer 240', js: 1, u: ['form'], h: `
<fieldset class="pp-emocoes" aria-label="Como você se sente">${[['Alegria', '#f2d45c'], ['Confiança', '#a9cf7f'], ['Medo', '#6fb58c'], ['Surpresa', '#7fc4d6'], ['Tristeza', '#7fa7e8'], ['Nojo', '#b79be0'], ['Raiva', '#ee8f86'], ['Interesse', '#f3b27a']].map(([n, c], i) => `<label style="--i:${i};--c:${c}"><input type="radio" name="emo" value="${n}" aria-label="${n}"><span>${n}</span></label>`).join('')}<output>Escolha</output></fieldset>` },
]);
