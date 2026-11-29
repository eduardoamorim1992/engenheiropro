// Cada questão traz uma resolução e uma variação para revisão.
const q = (prompt, answer, steps, again, next, options = {}) => ({
  prompt, answer, steps, ...options, variant: {prompt: again, answer: next, steps: options.variantSteps || ['Aplique o mesmo procedimento aos novos dados.', 'Resultado: ' + next], choices: options.choices, tolerance: options.tolerance}
});
const lesson = (id, title, idea, example, ...questions) => ({id,title,idea,example,questions});
export const courses = [
{id:'eco',name:'Engenharia Econômica',tag:'ECONOMIA APLICADA',desc:'Fluxos de caixa, juros e decisões de investimento na engenharia.', lessons:[
lesson('economia','Introdução à Economia','Escassez exige escolher como usar recursos limitados. Trabalho, terra e recursos naturais, capital produtivo e organização são fatores de produção. No fluxo real circulam bens e serviços. No monetário circulam pagamentos. Economias de mercado, planejadas e mistas diferem na forma de coordenar decisões.',[
'Uma oficina tem uma só bancada e recebe dois pedidos para o mesmo horário.',
'Ao escolher um serviço, abre mão do melhor pedido alternativo. Essa renúncia é o custo de oportunidade.',
'O conserto entregue integra o fluxo real. O pagamento recebido integra o fluxo monetário.'
],q('O pagamento do cliente à oficina pertence a qual fluxo?','Monetário',['Observe o que muda de mãos: dinheiro.','O pagamento pertence ao fluxo monetário.'],'A peça entregue pela oficina pertence a qual fluxo?','Real',{choices:['Real','Monetário'],variantSteps:['Identifique o que foi entregue: uma peça.','Bens e serviços integram o fluxo real.']})),
lesson('micro','Microeconomia','A demanda mede quanto os compradores querem adquirir a cada preço. A oferta mede quanto os vendedores querem vender. No equilíbrio, as duas quantidades coincidem. Demanda acima da oferta gera falta. Oferta acima da demanda gera excedente.',[
'Para um lote de peças, Qd = 120 − 2p e Qo = 20 + 3p.',
'120 − 2p = 20 + 3p, pois no equilíbrio as quantidades são iguais.',
'100 = 5p, agrupando constantes e termos com p.',
'p = 20, dividindo ambos os lados por 5.',
'Qd = 120 − 2 × 20 = 80 peças, substituindo o preço.'
],q('Se Qd = 100 − 2p e Qo = 10 + p, qual é o preço de equilíbrio?','30',['100 − 2p = 10 + p, igualando as quantidades.','90 = 3p, agrupando os termos.','p = 30, dividindo por 3.'],'Se Qd = 90 − 2p e Qo = 15 + p, ache o preço de equilíbrio.','25',{variantSteps:['90 − 2p = 15 + p.','75 = 3p.','p = 25.']})),
lesson('macro','Macroeconomia','PIB mede o valor dos bens e serviços finais produzidos no território em um período. Inflação é a alta generalizada de preços. Desemprego mede, na força de trabalho, quem está sem ocupação e procura trabalho. Se preços sobem e a renda fica igual, o poder de compra cai.',[
'Um orçamento de manutenção ficou em R$ 1.100 após inflação de 10%.',
'1.100 ÷ 1,10 = 1.000 reais a preços do período anterior.',
'Dividimos pelo fator de preços para medir o poder de compra na mesma base.'
],q('Uma cesta custava R$ 200 e passou a custar R$ 210. Qual foi a alta em porcentagem?','5',['210 − 200 = 10, a variação em reais.','10 ÷ 200 = 0,05, em relação ao preço inicial.','0,05 × 100 = 5%.'],'Uma cesta de R$ 400 passou a custar R$ 432. Qual foi a alta em porcentagem?','8')),
lesson('juros','Valor do dinheiro no tempo','Em juros simples, o juro de cada período incide sobre o capital inicial: VF = VP(1 + in). Em juros compostos, incide sobre o saldo: VF = VP(1 + i)ⁿ. Para voltar ao presente, divida pelo fator. Converta a taxa para decimal e use períodos na mesma unidade.',[
'Ano 0: VP? · Ano 1: — · Ano 2: +R$ 968.',
'10% ÷ 100 = 0,10, pois a taxa deve estar em decimal.',
'1 + 0,10 = 1,10, o fator de um ano.',
'1,10² = 1,21, o fator para dois anos.',
'968 ÷ 1,21 = 800, pois voltamos do ano 2 ao ano 0.'
],q('Uma frota receberá R$ 1.210 no ano 2. A taxa é 10% ao ano. Escreva a conta do valor presente.','1000',['Conte dois períodos até o ano 2.','1 + 0,10 = 1,10.','VP = 1210 ÷ (1,10)^2.','VP = R$ 1.000.'],'Um serviço renderá R$ 1.452 no ano 2, a 10% ao ano. Escreva a conta do VP.','1200',{reason:'discount',inputs:[1210,1.1,2],variantSteps:['VP = 1452 ÷ (1,10)^2.','VP = 1452 ÷ 1,21 = R$ 1.200.']}),q('A frota pode receber R$ 1.100 no ano 1 ou R$ 1.320 no ano 2. A 10% ao ano, qual opção tem maior VP?','Ano 2',['1.100 ÷ 1,10 = 1.000, trazendo a primeira opção ao ano 0.','1.320 ÷ 1,10² ≈ 1.090,91, trazendo a segunda opção ao ano 0.','1.090,91 > 1.000. Escolha ano 2.'],'A frota pode receber R$ 1.210 no ano 1 ou R$ 1.210 no ano 2. A 10%, qual opção tem maior VP?','Ano 1',{choices:['Ano 1','Ano 2'],variantSteps:['1210 ÷ 1,10 = 1100.','1210 ÷ 1,10² = 1000.','Ano 1 tem o maior VP.']})),
lesson('amortizacao','SAC e Price','Amortização reduz o principal. Juros remuneram o saldo anterior. Prestação = amortização + juros. No SAC, a amortização é constante. Na Price, a prestação é constante, os juros caem e a amortização sobe.',[
'Financiamento de R$ 2.200, dois períodos, taxa de 10% por período.',
'SAC: amortização = 2200 ÷ 2 = 1100. Juros 1 = 2200 × 0,10 = 220. Prestação 1 = 1320. Saldo = 1100.',
'SAC: juros 2 = 1100 × 0,10 = 110. Prestação 2 = 1210. Saldo = 0.',
'Price: prestação = 2200 × 0,10 ÷ (1 − 1,10^−2) ≈ 1267,62.',
'Price: juros 1 = 220. Amortização 1 ≈ 1267,62 − 220 = 1047,62. Saldo ≈ 1152,38.',
'Price: juros 2 ≈ 115,24. Amortização 2 ≈ 1152,38. Saldo ≈ 0.'
],q('No SAC, uma máquina de R$ 3.000 é financiada em 3 períodos a 10% por período. Qual é a primeira prestação?','1300',['3000 ÷ 3 = 1000, a amortização.','3000 × 0,10 = 300, os juros sobre o saldo inicial.','1000 + 300 = 1300, a prestação.'],'Repita para R$ 6.000 nas mesmas condições.','2600')),
lesson('fluxo','Séries de pagamentos e fluxo de caixa','Marque entradas positivas e saídas negativas. Traga cada pagamento para a mesma data, com seu próprio expoente. Em uma série uniforme, o mesmo valor se repete em intervalos iguais.',[
'Ano 0: −R$ 1.600 · Ano 1: +R$ 880 · Ano 2: +R$ 1.210.',
'880 ÷ 1,10¹ = 800, pois o primeiro pagamento está a um ano.',
'1210 ÷ 1,10² = 1000, pois o segundo está a dois anos.',
'−1600 + 800 + 1000 = 200, somando os valores no ano zero.'
],q('Qual é o VP de R$ 550 no ano 1 e R$ 605 no ano 2 a 10% ao ano?','1000',['550 ÷ 1,10 = 500.','605 ÷ 1,10² = 500.','500 + 500 = 1000.'],'Qual é o VP de R$ 330 no ano 1 e R$ 484 no ano 2 a 10% ao ano?','700')),
lesson('investimento','Análise de investimentos','A TMA é o retorno mínimo exigido. VPL soma os fluxos na data zero à TMA. A TIR é a taxa que zera o VPL. O payback mede quanto tempo leva para recuperar o investimento, com ou sem desconto conforme o método.',[
'Ano 0: −R$ 1.000 · Ano 1: +R$ 1.200 · TMA: 10%.',
'1200 ÷ 1,10 ≈ 1090,91, o valor presente da entrada.',
'1090,91 − 1000 ≈ 90,91, um VPL positivo.',
'1200 ÷ 1000 − 1 = 0,20. A TIR é 20% neste fluxo de um período.',
'O saldo acumulado simples fica positivo no ano 1. O payback observado é de um ano.'
],q('Uma usina investe R$ 800 e recebe R$ 990 no ano 1. Qual é o VPL à TMA de 10%?','100',['990 ÷ 1,10 = 900.','900 − 800 = 100.'],'Se investir R$ 1.000 e receber R$ 1.320 no ano 1 à mesma TMA, qual é o VPL?','200')),
lesson('externalidades','Externalidades','Externalidades são custos ou benefícios que atingem terceiros e que não estão refletidos integralmente no preço da atividade.',[
'Uma fábrica emite ruído que reduz o bem-estar dos vizinhos.',
'Identifique o terceiro: moradores que não participam da transação.',
'Identifique o efeito: perda de bem-estar. A externalidade é negativa.'
],q('Calor residual de uma usina aquece gratuitamente a água de uma escola vizinha. Qual é o tipo de externalidade para a escola?','Positiva',['O benefício chega a um terceiro: a escola.','O efeito é favorável. É uma externalidade positiva.'],'Uma fábrica despeja resíduos que prejudicam pescadores vizinhos. Qual é o tipo de externalidade?','Negativa',{choices:['Positiva','Negativa'],variantSteps:['Os pescadores são terceiros.','O dano gera uma externalidade negativa.']}))
]},
{id:'calc',name:'Cálculo Diferencial e Integral I',tag:'MATEMÁTICA APLICADA',desc:'Da álgebra às integrais, com gráficos e prática guiada.', lessons:[
lesson('base','Fundamentos de álgebra','Sinais indicam direção ou valor oposto. Para somar frações, use o mesmo denominador. Potências têm precedência sobre a multiplicação. Uma equação preserva a igualdade quando fazemos a mesma operação nos dois lados. Uma função atribui uma saída a cada entrada do domínio.',[
'f(x) = (x − 2)² + 1/2.',
'f(−1) = (−1 − 2)² + 1/2, substituindo x com parênteses.',
'f(−1) = (−3)² + 1/2, calculando dentro dos parênteses.',
'f(−1) = 9 + 1/2 = 19/2, escrevendo 9 como 18/2.'
],q('Resolva x/3 − 2 = 4. Qual é o valor de x?','18',['x/3 = 6, somando 2 nos dois lados.','x = 18, multiplicando os dois lados por 3.'],'Resolva x/4 − 3 = 2.','20')),
lesson('fatoracao','Fatoração e termo do meio','Fatorar transforma uma soma em produto. Extraia o fator comum em 3x² + 6x = 3x(x + 2). Para diferença de quadrados, x² − 9 = (x − 3)(x + 3). Quando as raízes são inteiras, procure dois números cuja soma e produto reproduzam os coeficientes do trinômio mônico.',[
'(x + 3)(x + 3) = x·x + x·3 + 3·x + 3·3, pela distributiva.',
'= x² + 3x + 3x + 9, efetuando cada produto.',
'= x² + 6x + 9, somando os dois termos semelhantes.'
],q('Fatore x² + 6x + 9. Escreva a forma de produto ou potência.','(x+3)^2',['9 = 3 × 3, identificando os termos constantes.','x × 3 = 3x e 3 × x = 3x.','3x + 3x = 6x.','Logo, x² + 6x + 9 = (x + 3)(x + 3).'],'Fatore x² + 8x + 16.','(x+4)^2',{reason:'factor',focus:'x × 3 = 3x e 3 × x = 3x. Esses são os dois produtos cruzados. Somamos 3x + 3x = 6x.',variantSteps:['16 = 4 × 4.','x × 4 + 4 × x = 8x.','x² + 8x + 16 = (x + 4)².']})),
lesson('limite','Limites e indeterminação 0/0','O limite descreve o valor de que a função se aproxima. Tente substituir primeiro. Quando obtiver 0/0, procure uma simplificação válida perto do ponto. Para existir limite bilateral, os dois limites laterais devem coincidir.',[
'Substituição em (x² − 4)/(x − 2) com x = 2: 0/0.',
'Fatoração: (x − 2)(x + 2)/(x − 2).',
'Simplificação para x ≠ 2: x + 2.',
'Substituição final na expressão simplificada: 2 + 2 = 4.'
],q('Calcule o limite de (x² − 9)/(x − 3) quando x tende a 3.','6',['Substituição inicial: (9 − 9)/(3 − 3) = 0/0.','Fatoração: (x − 3)(x + 3)/(x − 3).','Simplificação para x ≠ 3: x + 3.','Substituição final: 3 + 3 = 6.'],'Calcule o limite de (x² − 16)/(x − 4) quando x tende a 4.','8')),
lesson('continuidade','Continuidade','Uma função é contínua em a se f(a) existe, o limite bilateral existe e ambos têm o mesmo valor.',[
'Se f(x) = (x² − 4)/(x − 2) para x ≠ 2, simplifique para x + 2.',
'O limite em 2 é 2 + 2 = 4.',
'Defina f(2) = 4 para preencher a lacuna e obter continuidade.'
],q('Para x ≠ 3, f(x) = (x² − 9)/(x − 3). Qual valor de f(3) torna f contínua?','6',['Para x ≠ 3, f(x) = x + 3.','O limite é 3 + 3 = 6.','Defina f(3) = 6.'],'Para x ≠ 5, f(x) = (x² − 25)/(x − 5). Qual deve ser f(5)?','10')),
lesson('derivada','Derivadas e aplicações','A derivada é a taxa instantânea de variação e a inclinação da tangente. A regra da potência é (xⁿ)′ = nxⁿ⁻¹. Use soma, produto, quociente e cadeia conforme a estrutura. Em otimização, compare candidatos onde a derivada zera ou é indefinida e as extremidades do intervalo.',[
'Para a posição s(t) = t² − 4t + 6, derive cada parcela.',
'v(t) = 2t − 4, pois a constante desaparece.',
'2t − 4 = 0 implica t = 2. A velocidade passa de negativa a positiva.',
'Em t = 2 a posição é mínima. A reta tangente é horizontal.'
],q('Derive f(x) = 3x² + 2x − 1.','6x+2',['(3x²)′ = 6x pela regra da potência.','(2x)′ = 2 e (−1)′ = 0.','f′(x) = 6x + 2.'],'Derive f(x) = 4x² − 3x + 7.','8x-3'),q('A altura é h(t) = −t² + 8t. Em que instante ela é máxima?','4',['h′(t) = −2t + 8.','−2t + 8 = 0 implica t = 4.','A derivada muda de positiva para negativa.'],'A altura é h(t) = −t² + 10t. Em que instante ela é máxima?','5')),
lesson('integral','Integrais e área','Uma primitiva F satisfaz F′ = f. Pelo Teorema Fundamental do Cálculo, ∫ₐᵇ f(x) dx = F(b) − F(a). A integral acumula área com sinal. Na substituição, escolha uma expressão interna u cuja derivada apareça no integrando.',[
'Calcule ∫ de 0 a 2 de 2x(x² + 1) dx.',
'u = x² + 1, logo du = 2x dx.',
'Os limites passam a u(0) = 1 e u(2) = 5.',
'∫ de 1 a 5 de u du = [u²/2] de 1 a 5.',
'25/2 − 1/2 = 12, subtraindo a primitiva nos limites.'
],q('Calcule a área sob y = x² de 0 a 3.','9',['x² ≥ 0 no intervalo, então a área é a integral.','Uma primitiva é x³/3.','27/3 − 0 = 9.'],'Calcule a área sob y = x² de 0 a 6.','72'))
]}
];

const economics = courses[0].lessons;
const calculus = courses[1].lessons;
const alternateSolutions = {
  macro:['432 − 400 = 32 reais de aumento.','32 ÷ 400 = 0,08, comparando com o preço inicial.','0,08 × 100 = 8%.'],
  amortizacao:['6000 ÷ 3 = 2000 de amortização.','6000 × 0,10 = 600 de juros iniciais.','2000 + 600 = 2600 de prestação.'],
  fluxo:['330 ÷ 1,10 = 300 no ano zero.','484 ÷ 1,10² = 400 no ano zero.','300 + 400 = 700 de VP.'],
  investimento:['1320 ÷ 1,10 = 1200, trazendo a entrada ao ano zero.','1200 − 1000 = 200 de VPL.'],
  base:['x/4 = 5, somando 3 nos dois lados.','x = 20, multiplicando os dois lados por 4.'],
  limite:['Substituição inicial: (16 − 16)/(4 − 4) = 0/0.','Fatoração: (x − 4)(x + 4)/(x − 4).','Simplificação para x ≠ 4: x + 4.','Substituição final: 4 + 4 = 8.'],
  continuidade:['Para x ≠ 5, fatore e cancele x − 5 para obter x + 5.','O limite é 5 + 5 = 10.','Defina f(5) = 10 para igualar o limite.'],
  derivada:['(4x²)′ = 8x pela regra da potência.','(−3x)′ = −3 e 7′ = 0.','Logo, f′(x) = 8x − 3.'],
  integral:['A função x² é não negativa no intervalo.','Uma primitiva de x² é x³/3.','6³/3 − 0 = 216/3 = 72.']
};
for (const l of [...economics,...calculus]) {
  if (alternateSolutions[l.id]) l.questions[0].variant.steps=alternateSolutions[l.id];
}
calculus.find(l=>l.id==='derivada').questions[1].variant.steps=[
  'h′(t) = −2t + 10, derivando a altura.',
  '−2t + 10 = 0 implica t = 5.',
  'A derivada muda de positiva para negativa. A altura é máxima em t = 5.'
];
economics.find(l=>l.id==='juros').questions.push(
  q('A oficina reservou R$ 2.000 em uma aplicação a juros simples de 2% ao mês. Qual é o valor futuro em três meses?','2120',
    ['2% = 0,02, pois a taxa entra em decimal.','2000 × 0,02 = 40, o juro mensal sobre o capital inicial.','40 × 3 = 120, pois são três meses.','2000 + 120 = 2120.'],
    'R$ 3.000 rendem juros simples de 2% ao mês durante quatro meses. Qual é o valor futuro?','3240',
    {variantSteps:['3000 × 0,02 = 60 por mês.','60 × 4 = 240 de juros.','3000 + 240 = 3240.']})
);
economics.find(l=>l.id==='amortizacao').questions.push(
  q('Na Price, uma máquina de R$ 2.100 será paga em dois períodos à taxa de 10%. Qual é a primeira prestação, arredondada aos centavos?','1210',
    ['1,10^−2 = 1/1,21, porque os pagamentos são descontados.','Prestação = 2100 × 0,10 ÷ (1 − 1/1,21) = 1210.','Juros = 2100 × 0,10 = 210.','Amortização = 1210 − 210 = 1000.','Saldo = 2100 − 1000 = 1100.'],
    'Calcule a primeira prestação de um financiamento Price de R$ 3150 em dois períodos a 10%, arredondada aos centavos.','1815',
    {tolerance:0.005,variantSteps:['Prestação = 3150 × 0,10 ÷ (1 − 1/1,21) = 1815.','Juros = 3150 × 0,10 = 315.','Amortização = 1815 − 315 = 1500.','Saldo = 3150 − 1500 = 1650.']})
);
economics.find(l=>l.id==='investimento').questions.push(
  q('Uma reforma custa R$ 2.000 hoje e gera R$ 2.300 no ano 1. Qual é a TIR em porcentagem?','15',
    ['0 = −2000 + 2300/(1 + i), pois a TIR zera o VPL.','2000(1 + i) = 2300, isolando o fator de desconto.','i = 2300/2000 − 1 = 0,15.','0,15 × 100 = 15%.'],
    'Um equipamento custa R$ 5.000 e rende R$ 5.400 em um ano. Qual é a TIR em porcentagem?','8',
    {variantSteps:['0 = −5000 + 5400/(1 + i).','i = 5400/5000 − 1 = 0,08, ou 8%.']})
);
calculus.find(l=>l.id==='limite').questions.push(
  q('Se f(x) = −1 para x < 0 e f(x) = 1 para x ≥ 0, existe um limite bilateral em x = 0?','Não',
    ['À esquerda, os valores ficam em −1.','À direita, os valores ficam em 1.','Como −1 ≠ 1, o limite bilateral não existe.'],
    'Se f(x) = x + 2 para x < 1 e f(x) = 4 − x para x ≥ 1, o limite bilateral em x = 1 existe?','Sim',
    {choices:['Sim','Não'],variantSteps:['À esquerda, x + 2 tende a 3.','À direita, 4 − x tende a 3.','Os limites coincidem.']})
);
calculus.find(l=>l.id==='integral').questions.push(
  q('Calcule a integral de 0 a 1 de 2x(x² + 2) dx por substituição.','5/2',
    ['Escolha u = x² + 2, pois du = 2x dx.','Quando x = 0, u = 2. Quando x = 1, u = 3.','A primitiva de u é u²/2.','3²/2 − 2²/2 = 5/2.'],
    'Calcule a integral de 0 a 2 de 2x(x² + 3) dx.','20',
    {variantSteps:['u = x² + 3 e du = 2x dx.','Os novos limites são 3 e 7.','7²/2 − 3²/2 = 20.']})
);
