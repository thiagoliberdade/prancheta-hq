// a = cor principal, b = cor de apoio, t = texto sobre a cor principal
const TEAMS = {
  karasuno: {n:"Karasuno", a:"#16161a", b:"#f26a1b", t:"#fff", s:"Corvo", d:"Equipe da província de Miyagi que busca recuperar o prestígio de outros tempos. Joga em velocidade e não tem medo de testar ideias novas.", k:"Ataque rápido e variado"},
  nekoma: {n:"Nekoma", a:"#b3162b", b:"#1d1a1b", t:"#fff", s:"Gato", d:"Escola de Tóquio e rival histórica da Karasuno. Vence pela paciência: recebe tudo e espera o adversário errar.", k:"Recepção e leitura de jogo"},
  seijoh: {n:"Aoba Johsai", a:"#0b7f83", b:"#8fd6d2", t:"#fff", s:"Sem animal", d:"Também chamada de Seijoh. Um conjunto equilibrado, em que o levantador tira o melhor de cada atacante.", k:"Entrosamento e saque"},
  shiratorizawa: {n:"Shiratorizawa", a:"#5b2a86", b:"#c9a9e6", t:"#fff", s:"Águia", d:"Potência de Miyagi. A estratégia é direta: reunir jogadores fortes e colocar a bola na mão do seu grande atacante.", k:"Força individual"},
  fukurodani: {n:"Fukurodani", a:"#c98a00", b:"#24211c", t:"#17140d", s:"Coruja", d:"Escola de Tóquio, parceira de treinos da Nekoma. Cresce junto com o ânimo do seu ás.", k:"Ataque de ponta"},
  inarizaki: {n:"Inarizaki", a:"#6e1423", b:"#a9a9ad", t:"#fff", s:"Raposa", d:"Representante de Hyogo, famosa pela torcida e pelos gêmeos Miya. Improvisa jogadas no meio da partida.", k:"Saque e criatividade"}
};
const POS = {C:"Central", L:"Levantador", P:"Ponteiro", O:"Oposto", LB:"Líbero"};
const PLAYERS = [
 ["Shoyo Hinata","karasuno","C",10,162.8],["Tobio Kageyama","karasuno","L",9,180.6],["Kei Tsukishima","karasuno","C",11,188.3],["Tadashi Yamaguchi","karasuno","C",12,179.5],["Yu Nishinoya","karasuno","LB",4,159.3],["Ryunosuke Tanaka","karasuno","P",5,177.2],["Daichi Sawamura","karasuno","P",1,176.8],["Koshi Sugawara","karasuno","L",2,174.3],["Asahi Azumane","karasuno","P",3,184.7],["Chikara Ennoshita","karasuno","P",6,175.4],
 ["Tetsuro Kuroo","nekoma","C",1,187.7],["Kenma Kozume","nekoma","L",5,169.2],["Morisuke Yaku","nekoma","LB",3,165.2],["Lev Haiba","nekoma","C",11,194.3],
 ["Tooru Oikawa","seijoh","L",1,184.3],["Hajime Iwaizumi","seijoh","P",4,179.3],["Yutaro Kindaichi","seijoh","C",12,189.2],["Kentaro Kyotani","seijoh","P",16,178.8],
 ["Wakatoshi Ushijima","shiratorizawa","O",1,189.5],["Eita Semi","shiratorizawa","L",3,179.5],["Reon Ohira","shiratorizawa","P",4,182.7],["Satori Tendo","shiratorizawa","C",5,187.7],["Tsutomu Goshiki","shiratorizawa","P",8,181.5],
 ["Kotaro Bokuto","fukurodani","P",4,185.3],["Keiji Akaashi","fukurodani","L",5,182.3],
 ["Atsumu Miya","inarizaki","L",7,183.6],["Osamu Miya","inarizaki","P",11,183.8],["Rintaro Suna","inarizaki","C",10,185.7]
].map(([n,e,p,c,h])=>({n,e,p,c,h}));
const TIPS = [
 ["Manchete","Junte os antebraços, estenda os cotovelos e flexione os joelhos. A força vem das pernas, não do balanço dos braços."],
 ["Toque","Receba a bola acima da testa, com os dedos abertos em forma de triângulo. Estenda braços e pernas ao mesmo tempo."],
 ["Saque por baixo","É o melhor começo. Segure a bola na altura da cintura, dê um passo à frente e acerte com a base da mão."],
 ["Ataque","Para destros, a passada mais comum termina em direita e esquerda. Salte com os dois pés e acerte a bola à frente do corpo."],
 ["Bloqueio","Mãos firmes, dedos abertos e braços passando a rede sem encostar nela. Observe o atacante, não só a bola."],
 ["Comunicação","Grite \"minha!\" cedo. Boa parte das bolas que caem entre dois jogadores cai por silêncio."],
 ["Antes de jogar","Aqueça ombros, tornozelos e joelhos. Aprenda a aterrissar com os dois pés e os joelhos flexionados. Pare se sentir dor."]
];
const FACTS = [
 ["O título já diz tudo","Haikyū (排球) é uma palavra japonesa para voleibol."],
 ["O autor jogou vôlei","Haruichi Furudate fez parte do clube de vôlei na escola, no ensino fundamental e no médio."],
 ["Uma cidade de verdade","Karumai, em Iwate, cidade natal de Furudate, é apontada como inspiração para os cenários da Karasuno."],
 ["Nomes com bichos","Karasu é corvo, neko é gato e fukurō é coruja. Já Inari é a divindade associada às raposas."],
 ["Oito anos de quadra","O mangá saiu na Weekly Shōnen Jump de 2012 a 2020. O anime estreou em 2014."],
 ["Por que o líbero usa outra cor?","A camisa contrastante ajuda a arbitragem a identificá-lo, já que ele tem regras próprias de substituição e de ataque."]
];
// A primeira opção é a correta; a página embaralha a ordem.
const QUIZ = {
 "Fácil": [["Qual esporte move a história?",["Vôlei","Basquete","Handebol"]],["Qual animal simboliza a Nekoma?",["Gato","Raposa","Águia"]],["Quem é o capitão da Karasuno no início da história?",["Daichi Sawamura","Koshi Sugawara","Asahi Azumane"]],["Qual animal simboliza a Karasuno?",["Corvo","Gato","Coruja"]],["Qual é a posição de Tobio Kageyama?",["Levantador","Líbero","Oposto"]],["Que número Shoyo Hinata usa na Karasuno?",["10","1","7"]],["Quem criou o mangá?",["Haruichi Furudate","Eiichiro Oda","Tite Kubo"]],["Em que cidade fica a escola Nekoma?",["Tóquio","Osaka","Sapporo"]]],
 "Médio": [["Qual escola representa Hyogo?",["Inarizaki","Fukurodani","Shiratorizawa"]],["Quem é o capitão da Fukurodani?",["Kotaro Bokuto","Keiji Akaashi","Tetsuro Kuroo"]],["Quem é o irmão gêmeo de Atsumu Miya?",["Osamu","Rintaro","Shinsuke"]],["Quem é o líbero da Nekoma?",["Morisuke Yaku","Yu Nishinoya","Kenma Kozume"]],["Em que ano o anime estreou?",["2014","2012","2016"]],["Que número Kenma Kozume usa?",["5","1","11"]],["Qual é a posição de Wakatoshi Ushijima?",["Oposto","Central","Levantador"]],["Qual é o apelido da Aoba Johsai?",["Seijoh","Shinzen","Karasu"]]],
 "Difícil": [["Quem é o mais alto entre estes?",["Lev Haiba","Wakatoshi Ushijima","Yutaro Kindaichi"]],["Quem é o capitão da Inarizaki?",["Shinsuke Kita","Atsumu Miya","Rintaro Suna"]],["Quem treina a Shiratorizawa?",["Tanji Washijo","Keishin Ukai","Yasufumi Nekomata"]],["Em que cidade nasceu o autor do mangá?",["Karumai","Sendai","Kobe"]],["Que número Kentaro Kyotani usa?",["16","12","4"]],["Qual estúdio produziu o anime?",["Production I.G","Bones","Madhouse"]],["Em que revista o mangá foi publicado?",["Weekly Shōnen Jump","Weekly Shōnen Magazine","Weekly Shōnen Sunday"]],["Quem usa a camisa 8 da Shiratorizawa?",["Tsutomu Goshiki","Satori Tendo","Eita Semi"]]],
 "Super difícil": [
  ["Quais jogadores têm exatamente a mesma altura, 187,7 cm?",["Kuroo e Tendo","Kageyama e Semi","Bokuto e Asahi"]],
  ["Quantos centímetros separam os gêmeos Miya?",["0,2 cm","1,2 cm","2,0 cm"]],
  ["Quem usa o mesmo número de Hinata, só que na Inarizaki?",["Rintaro Suna","Osamu Miya","Atsumu Miya"]],
  ["Qual destes capitães não usa a camisa 1?",["Kotaro Bokuto","Tetsuro Kuroo","Tooru Oikawa"]],
  ["Qual é a diferença de altura entre Lev Haiba e Yu Nishinoya?",["35,0 cm","28,5 cm","31,5 cm"]],
  ["Quem é o segundo mais alto da nossa lista?",["Wakatoshi Ushijima","Yutaro Kindaichi","Kei Tsukishima"]],
  ["Quem usa a camisa 12 da Aoba Johsai?",["Yutaro Kindaichi","Hajime Iwaizumi","Kentaro Kyotani"]],
  ["Que número Eita Semi usa na Shiratorizawa?",["3","4","8"]],
  ["Em que ano nasceu Haruichi Furudate?",["1983","1979","1988"]],
  ["Em que província fica Karumai, cidade natal do autor?",["Iwate","Miyagi","Hyogo"]]
 ],
 // Conferido em 30/12/2026 nas fichas e partidas da Haikyu!! Wiki e na Wikipédia em inglês
 "Extremo": [
  ["Qual foi o placar da quinta parcial entre Karasuno e Shiratorizawa?",["21 a 19","15 a 13","19 a 17"]],
  ["Como terminou a terceira parcial entre Karasuno e Inarizaki?",["32 a 30","29 a 27","27 a 25"]],
  ["Por qual placar a Kamomedai fechou a parcial que eliminou a Karasuno?",["25 a 23","25 a 20","27 a 25"]],
  ["Quem tem na ficha os mesmos 169,2 cm de Kenma?",["Korai Hoshiumi","Morisuke Yaku","Yu Nishinoya"]],
  ["Que personagem faz aniversário no dia em que saiu o último capítulo do mangá, 20 de julho?",["Tooru Oikawa","Tobio Kageyama","Kotaro Bokuto"]],
  ["Que profissão Satori Tendo segue depois da escola?",["Chocolatier","Fotógrafo","Técnico de vôlei"]],
  ["Que número Korai Hoshiumi usa nos Schweiden Adlers?",["16","5","1"]],
  ["Que número Kotaro Bokuto usava no primeiro ano da Fukurodani?",["12","4","10"]],
  ["Em que escola Yu Nishinoya estudou antes da Karasuno?",["Chidoriyama","Kitagawa Daiichi","Yako"]],
  ["Quem é o único aluno do segundo ano entre os três melhores atacantes do país?",["Kiyoomi Sakusa","Wakatoshi Ushijima","Kotaro Bokuto"]],
  ["Em que revista saiu a primeira história curta de Haikyu!!, em janeiro de 2011?",["Jump Next!","Weekly Shōnen Jump","Jump Square"]],
  ["Em que data o mangá começou a sair em série?",["20 de fevereiro de 2012","8 de janeiro de 2011","6 de abril de 2014"]],
  ["Que prêmio o mangá venceu em 2016?",["Shogakukan","Kodansha","Tezuka"]],
  ["Quem assumiu a direção do anime na 4ª temporada?",["Masako Sato","Susumu Mitsunaka","Taku Kishimoto"]],
  ["Que banda canta a segunda abertura da 4ª temporada?",["Super Beaver","Burnout Syndromes","Spyair"]]
 ]
};

// Província, capitão e treinador no início da história
const STAFF = {
  karasuno: ["Miyagi", "Daichi Sawamura", "Keishin Ukai"], nekoma: ["Tóquio", "Tetsuro Kuroo", "Yasufumi Nekomata"], seijoh: ["Miyagi", "Tooru Oikawa", "Nobuteru Irihata"],
  shiratorizawa: ["Miyagi", "Wakatoshi Ushijima", "Tanji Washijo"], fukurodani: ["Tóquio", "Kotaro Bokuto", ""], inarizaki: ["Hyogo", "Shinsuke Kita", "Norimune Kurosu"]
};
const NOTES = {
  "Shoyo Hinata": "Compensa a altura com salto e velocidade.", "Tobio Kageyama": "Levantamentos de precisão rara.", "Kei Tsukishima": "Bloqueia mais com a cabeça do que com a força.", "Tadashi Yamaguchi": "Aposta no saque flutuante.", "Yu Nishinoya": "Segura a defesa e levanta o moral do time.", "Ryunosuke Tanaka": "Ataca com força e não se abala.", "Daichi Sawamura": "Capitão e base da recepção.", "Koshi Sugawara": "Lê bem os colegas e acalma o jogo.", "Asahi Azumane": "Ás de ataque pesado e jeito gentil.", "Chikara Ennoshita": "Reserva confiável e bom líder.",
  "Tetsuro Kuroo": "Capitão estrategista, forte no bloqueio.", "Kenma Kozume": "Pensa o jogo como quem resolve um quebra-cabeça.", "Morisuke Yaku": "Um dos líberos mais seguros da série.", "Lev Haiba": "Novato de alcance enorme, ainda aprendendo.",
  "Tooru Oikawa": "Saque temido e leitura de cada atacante.", "Hajime Iwaizumi": "Ás da equipe e melhor amigo de Oikawa.", "Yutaro Kindaichi": "Central alto, bom em bolas rápidas.", "Kentaro Kyotani": "Agressivo e imprevisível no ataque.",
  "Wakatoshi Ushijima": "Canhoto, um dos atacantes mais fortes do país.", "Eita Semi": "Levantador reserva de saque potente.", "Reon Ohira": "Regular na defesa e no ataque.", "Satori Tendo": "Bloqueia por intuição.", "Tsutomu Goshiki": "Calouro que sonha em ser o próximo ás.",
  "Kotaro Bokuto": "Ás explosivo, movido pela torcida.", "Keiji Akaashi": "Sereno, sabe como manter Bokuto no jogo.",
  "Atsumu Miya": "Levantador ousado, varia entre saque potente e flutuante.", "Osamu Miya": "Gêmeo de Atsumu, versátil no ataque.", "Rintaro Suna": "Central inteligente, perigoso nas bolas rápidas."
};
const SEASONS = [
  ["2014", "1ª temporada", "A Karasuno se forma e enfrenta os primeiros grandes testes. É por aqui que se começa."],
  ["2015", "2ª temporada", "Treinos com escolas de Tóquio e um novo torneio pela frente."],
  ["2016", "3ª temporada", "Curta e intensa, com 10 episódios: o confronto entre Karasuno e Shiratorizawa."],
  ["2020", "4ª temporada: To the Top", "O torneio nacional começa. É a estreia da Inarizaki."],
  ["2024", "Filme: The Dumpster Battle", "Karasuno e Nekoma, enfim, frente a frente em um jogo oficial."],
  ["2027", "Filme: vs. The Little Giant", "Último filme, com estreia no Japão anunciada para 4 de junho de 2027."]
];

// Abertura: fundo (3), depois levantador, central e atacante. O segundo nome faz a recepção.
const LINEUP = {
  karasuno: ["Sawamura", "Nishinoya", "Azumane", "Kageyama", "Tsukishima", "Hinata"], nekoma: ["Kai", "Yaku", "Yamamoto", "Kozume", "Haiba", "Kuroo"],
  seijoh: ["Hanamaki", "Watari", "Matsukawa", "Oikawa", "Kindaichi", "Iwaizumi"], shiratorizawa: ["Ohira", "Yamagata", "Goshiki", "Shirabu", "Tendo", "Ushijima"],
  fukurodani: ["Konoha", "Komi", "Sarukui", "Akaashi", "Washio", "Bokuto"], inarizaki: ["Kita", "Akagi", "Ojiro", "Atsumu", "Suna", "Osamu"]
};
const RIVAL = { karasuno: "nekoma", nekoma: "karasuno", seijoh: "karasuno", shiratorizawa: "karasuno", fukurodani: "nekoma", inarizaki: "karasuno" };

// Fichas conferidas na Haikyu!! Wiki em 30/12/2026: peso em kg, aniversário (dia/mês) e altura adulta em cm (0 = sem registro)
const FICHA = {
  "Shoyo Hinata": [51.9, "21/6", 172.2],
  "Tobio Kageyama": [66.3, "22/12", 188.4],
  "Kei Tsukishima": [68.4, "27/9", 195.3],
  "Tadashi Yamaguchi": [63.0, "10/11", 0],
  "Yu Nishinoya": [51.1, "10/10", 0],
  "Ryunosuke Tanaka": [68.8, "3/3", 0],
  "Daichi Sawamura": [70.1, "31/12", 0],
  "Koshi Sugawara": [63.5, "13/6", 0],
  "Asahi Azumane": [75.2, "1/1", 0],
  "Chikara Ennoshita": [66.4, "26/12", 0],
  "Tetsuro Kuroo": [75.3, "17/11", 0],
  "Kenma Kozume": [58.3, "16/10", 0],
  "Morisuke Yaku": [60.2, "8/8", 167.3],
  "Lev Haiba": [79.7, "30/10", 0],
  "Tooru Oikawa": [72.2, "20/7", 185.5],
  "Hajime Iwaizumi": [70.2, "10/6", 0],
  "Yutaro Kindaichi": [74.3, "6/6", 192.7],
  "Kentaro Kyotani": [70.8, "7/12", 180.5],
  "Wakatoshi Ushijima": [84.8, "13/8", 192.7],
  "Eita Semi": [70.5, "11/11", 0],
  "Reon Ohira": [82.4, "30/10", 183.2],
  "Satori Tendo": [71.1, "20/5", 0],
  "Tsutomu Goshiki": [69.5, "22/8", 186.7],
  "Kotaro Bokuto": [78.3, "20/9", 190.3],
  "Keiji Akaashi": [70.7, "5/12", 0],
  "Atsumu Miya": [73.3, "5/10", 187.7],
  "Osamu Miya": [74.5, "5/10", 0],
  "Rintaro Suna": [73.2, "25/1", 189.5]
};
// Placares da Karasuno, parcial a parcial: adversário, fase, parciais [Karasuno, adversário]
const JOGOS = [
  ["Aoba Johsai", "seijoh", "Inter-High", [[15,25],[25,23],[31,33]]],
  ["Aoba Johsai", "seijoh", "Eliminatória da primavera", [[25,23],[26,28],[26,24]]],
  ["Shiratorizawa", "shiratorizawa", "Final de Miyagi", [[16,25],[31,29],[20,25],[29,27],[21,19]]],
  ["Inarizaki", "inarizaki", "Nacional, 2ª rodada", [[27,25],[16,25],[32,30]]],
  ["Nekoma", "nekoma", "Nacional, 3ª rodada", [[25,27],[26,24],[25,21]]],
  ["Kamomedai", "", "Nacional, quartas de final", [[20,25],[25,22],[23,25]]]
];
