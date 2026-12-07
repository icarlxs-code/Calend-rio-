/* O que a torcida canta e o que todo torcedor gosta de saber do próprio time.
   g = gritos: o que as arquibancadas cantam de verdade (trechos curtos e conhecidos; o primeiro é o mais curto,
       que cabe no cartão). Para os clubes de que não temos um canto confirmado, só o "Vamos, …!" de sempre.
   c = curiosidades: só fatos conferidos (datas, títulos, histórias conhecidas). Na dúvida, fica de fora:
       é melhor não ter curiosidade do que contar uma coisa errada para o torcedor.
   Usado pelo app (mascote torcedor, cartões) e pelo servidor (avisos do jogo e o papo de torcida). */
export const TORCIDAS = {
  flamengo: {
    g: ['Mengo! Mengo!', 'Uma vez Flamengo, sempre Flamengo!', 'Ô, meu Mengão, eu gosto de você!'],
    c: [
      'O Flamengo nasceu em 1895 como clube de remo. O futebol só chegou em 1911.',
      'O urubu virou símbolo em 1969: antes de um Flamengo x Botafogo no Maracanã, a torcida soltou um urubu no estádio. A provocação dos rivais virou orgulho.',
      'Em dezembro de 1981, o Flamengo de Zico venceu o Liverpool por 3 a 0, em Tóquio, e foi campeão do mundo.',
      'A primeira Libertadores do Flamengo veio em 1981, no mesmo ano do título mundial.',
    ],
  },
  fluminense: {
    g: ['Nense! Nense!', 'Sou tricolor de coração!', 'Time de guerreiros!'],
    c: [
      'O Fluminense foi fundado em 21 de julho de 1902, por Oscar Cox.',
      'O primeiro Fla-Flu da história foi em 1912, nas Laranjeiras, e terminou Fluminense 3 a 2.',
      'O "pó de arroz" começou como provocação dos rivais e virou tradição: a torcida recebe o time com nuvem de talco.',
      'Em 2023, o Fluminense ganhou a sua primeira Libertadores, no Maracanã, contra o Boca Juniors.',
    ],
  },
  vasco: {
    g: ['Vasco! Vasco! Vasco!', 'Casaca, casaca, casaca-saca-saca! A turma é boa, é mesmo da fuzarca!', 'A Cruz de Malta é o meu pendão!'],
    c: [
      'O Vasco nasceu em 1898 como clube de remo, fundado por imigrantes portugueses no Rio.',
      'Em 1924, o Vasco se recusou a tirar do time os jogadores negros e operários: o episódio ficou conhecido como a Resposta Histórica.',
      'São Januário foi inaugurado em 1927, erguido com a ajuda da torcida, e na época era o maior estádio do Brasil.',
      'O Vasco foi campeão da Libertadores em 1998, no ano do centenário do clube.',
    ],
  },
  botafogo: {
    g: ['Vamos, Fogão!', 'Botafogo, Botafogo, campeão desde 1910!', 'Glorioso!'],
    c: [
      'A Estrela Solitária veio do Club de Regatas Botafogo, que se uniu ao time de futebol em 1942.',
      'Garrincha e Nilton Santos, bicampeões do mundo pela Seleção, fizeram história com a camisa do Botafogo.',
      'O Estádio Nilton Santos homenageia a "Enciclopédia do Futebol", lateral que jogou a carreira inteira no Botafogo.',
      'Em 2024, o Botafogo ganhou a Libertadores e o Brasileirão no mesmo ano.',
    ],
  },
  corinthians: {
    g: ['Vai, Corinthians!', 'Timão, ê-ô! Timão, ê-ô!', 'Aqui tem um bando de loucos, loucos por ti, Corinthians!'],
    c: [
      'O Corinthians foi fundado em 1910 por operários do Bom Retiro, em São Paulo.',
      'O nome veio do Corinthian, time inglês que excursionava pelo Brasil naquele ano de 1910.',
      'Em 1976, dezenas de milhares de corintianos foram ao Maracanã na semifinal contra o Fluminense: a famosa "invasão corintiana".',
      'Em 1977, o gol de Basílio acabou com quase 23 anos sem título paulista.',
      'Em 2012, o Corinthians ganhou a Libertadores e depois o Mundial, contra o Chelsea, no Japão.',
    ],
  },
  palmeiras: {
    g: ['Dá-lhe, Porco!', 'Avanti, Palestra!', 'Porco! Porco! Porco!'],
    c: [
      'O Palmeiras nasceu em 1914 como Palestra Itália, fundado por imigrantes italianos. O nome mudou em 1942.',
      'O "Dá-lhe, Porco!" nasceu em 1986: a torcida pegou a provocação dos rivais e transformou em grito de guerra.',
      'O Allianz Parque foi inaugurado em 2014, no mesmo lugar do antigo estádio Palestra Itália.',
      'O Palmeiras foi campeão da Libertadores em 1999, 2020 e 2021.',
    ],
  },
  saopaulo: {
    g: ['Vamos, São Paulo!', 'Tricolor! Tricolor!', 'Soberano!'],
    c: [
      'O São Paulo foi fundado em 1930.',
      'O São Paulo é tricampeão da Libertadores (1992, 1993 e 2005) e tricampeão do mundo.',
      'Rogério Ceni, ídolo tricolor, é o goleiro que mais fez gols na história do futebol: 131.',
      'O Morumbi foi inaugurado em 1960 e, desde 2024, se chama MorumBIS.',
    ],
  },
  santos: {
    g: ['Santos! Santos!', 'Agora quem dá bola é o Santos!', 'Vamos, Peixe!'],
    c: [
      'O Santos foi fundado em 14 de abril de 1912.',
      'Pelé jogou no Santos de 1956 a 1974 e passou dos mil gols com a camisa do Peixe, contando os amistosos.',
      'O Santos foi bicampeão da Libertadores e do mundo em 1962 e 1963.',
      'A Vila Belmiro é a casa do Santos desde 1916.',
      'Em 2011, com Neymar, o Santos conquistou a sua terceira Libertadores.',
    ],
  },
  bragantino: {
    g: ['Vamos, Massa Bruta!'],
    c: ['Em 1990, o Bragantino foi campeão paulista.', 'Em 1991, o Bragantino chegou à final do Brasileirão e foi vice-campeão.'],
  },
  mirassol: { g: ['Vamos, Leão!'], c: ['Em 2025, o Mirassol jogou a Série A do Brasileirão pela primeira vez.'] },
  guarani: {
    g: ['Bugre! Bugre!', 'Vamos, Bugre!'],
    c: ['O Guarani foi fundado em 1911, em Campinas.', 'Em 1978, o Guarani foi campeão brasileiro: o primeiro clube do interior a conseguir isso.'],
  },
  pontepreta: { g: ['Vamos, Macaca!', 'Ponte! Ponte!'], c: ['A Ponte Preta foi fundada em 1900 e é um dos clubes de futebol mais antigos do Brasil em atividade.'] },
  novorizontino: { g: ['Vamos, Tigre!'], c: [] },
  botafogosp: { g: ['Vamos, Pantera!'], c: ['Sócrates, o Doutor, começou a carreira no Botafogo de Ribeirão Preto.'] },
  portuguesa: { g: ['Vamos, Lusa!'], c: ['A Portuguesa foi fundada em 1920 por imigrantes portugueses, em São Paulo.'] },
  atleticomg: {
    g: ['Galo! Galo!', 'Eu acredito!', 'Aqui é Galo!'],
    c: [
      'O Atlético-MG foi fundado em 1908, em Belo Horizonte.',
      'O Galo venceu o primeiro Campeonato Nacional, em 1971, que deu origem ao Brasileirão de hoje.',
      'Em 2013, o Atlético ganhou a Libertadores e o "Eu acredito!" virou a marca da torcida.',
      'Em 2021, o Galo ganhou o Brasileirão e a Copa do Brasil no mesmo ano.',
      'A Arena MRV, casa do Galo, foi inaugurada em 2023.',
    ],
  },
  cruzeiro: {
    g: ['Cruzeiro querido!', 'Cruzeiro, Cruzeiro querido, tão combatido, jamais vencido!', 'Vamos, Raposa!'],
    c: [
      'O Cruzeiro nasceu em 1921 como Palestra Itália, fundado por imigrantes italianos em Belo Horizonte. Virou Cruzeiro em 1942.',
      'O nome Cruzeiro vem da constelação do Cruzeiro do Sul, que está no escudo.',
      'Em 2003, o Cruzeiro ganhou a Tríplice Coroa: Mineiro, Copa do Brasil e Brasileirão.',
      'O Cruzeiro foi campeão da Libertadores em 1976 e 1997.',
    ],
  },
  americamg: { g: ['Vamos, Coelho!'], c: ['O América-MG foi campeão mineiro dez vezes seguidas, de 1916 a 1925.'] },
  athletic: { g: ['Vamos, Athletic!'], c: [] },
  gremio: {
    g: ['Imortal Tricolor!', 'Até a pé nós iremos!', 'Grêmio! Grêmio!'],
    c: [
      'O Grêmio foi fundado em 1903, em Porto Alegre.',
      'O hino do Grêmio, o do "até a pé nós iremos", é de Lupicínio Rodrigues, gremista de coração.',
      'Em 1983, o Grêmio foi campeão da Libertadores e do mundo, vencendo o Hamburgo no Japão.',
      'O Grêmio ganhou a Libertadores três vezes: 1983, 1995 e 2017.',
    ],
  },
  internacional: {
    g: ['Vamo, vamo, Inter!', 'Colorado!', 'Celeiro de ases!'],
    c: [
      'O Inter foi fundado em 1909 para ser um clube aberto a todos: por isso é chamado de Clube do Povo.',
      'O Beira-Rio foi inaugurado em 1969, e a torcida ajudou a erguer o estádio doando tijolos e materiais.',
      'Em 1979, o Inter foi campeão brasileiro sem perder nenhum jogo.',
      'Em 2006, o Inter venceu o Barcelona por 1 a 0 e foi campeão do mundo.',
    ],
  },
  juventude: { g: ['Vamos, Ju!'], c: ['Em 1999, o Juventude foi campeão da Copa do Brasil.'] },
  caxias: { g: ['Vamos, Grená!'], c: ['Em 2000, o Caxias foi campeão gaúcho em cima do Grêmio, com Tite como técnico.'] },
  athletico: {
    g: ['Furacão!', 'Vamos, Furacão!'],
    c: [
      'O Athletico foi fundado em 1924, em Curitiba.',
      'Em 2001, o Furacão foi campeão brasileiro.',
      'O Athletico ganhou a Sul-Americana em 2018 e 2021 e a Copa do Brasil em 2019.',
      'A Arena da Baixada tem teto retrátil, uma raridade nos estádios do Brasil.',
    ],
  },
  coritiba: {
    g: ['Coxa! Coxa!', 'Vamos, Coxa!'],
    c: ['O Coritiba foi fundado em 1909.', 'Em 1985, o Coritiba foi campeão brasileiro.', 'Em 2011, o Coxa venceu 24 jogos seguidos: a maior sequência de vitórias do futebol brasileiro.'],
  },
  operario: { g: ['Vamos, Fantasma!'], c: ['O Operário foi fundado em 1912, em Ponta Grossa.'] },
  londrina: { g: ['Vamos, Tubarão!'], c: [] },
  parana: { g: ['Vamos, Paraná!'], c: ['O Paraná Clube nasceu em 1989, da união do Colorado com o Pinheiros.'] },
  chapecoense: { g: ['Vamos, vamos, Chape!', 'Força, Chape!'], c: ['A Chapecoense foi fundada em 1973.', 'Em cinco anos, a Chape saiu da Série D (2009) e chegou à Série A (2014).'] },
  criciuma: { g: ['Vamos, Tigre!'], c: ['Em 1991, o Criciúma foi campeão da Copa do Brasil, com Luiz Felipe Scolari no comando.'] },
  avai: { g: ['Vamos, Leão!'], c: [] },
  figueirense: { g: ['Vamos, Figueira!'], c: [] },
  joinville: { g: ['Vamos, JEC!'], c: [] },
  brusque: { g: ['Vamos, Bruscão!'], c: [] },
  bahia: {
    g: ['Bora, Bahêa!', 'Bahêa minha vida!', 'Esquadrão!'],
    c: [
      'O Bahia foi fundado em 1931.',
      'Em 1959, o Bahia ganhou a primeira Taça Brasil, batendo o Santos de Pelé na final.',
      'O Bahia é bicampeão brasileiro: 1959 e 1988.',
    ],
  },
  vitoria: {
    g: ['Vitória! Vitória!', 'Vamos, Leão!'],
    c: ['O Vitória foi fundado em 1899 e é um dos clubes mais antigos do Brasil.', 'O nome oficial do Barradão é Estádio Manoel Barradas.', 'Em 1993, o Vitória chegou à final do Brasileirão e foi vice-campeão.'],
  },
  jacuipense: { g: ['Vamos, Jacuipense!'], c: [] },
  fortaleza: {
    g: ['Laion!', 'É o Laion!', 'Vamos, Leão!'],
    c: ['O Fortaleza foi fundado em 1918.', 'O apelido Leão vem da Praça dos Leões, perto da primeira sede do clube.', 'Em 2022, o Fortaleza jogou a Libertadores pela primeira vez.', 'Em 2023, o Fortaleza chegou à final da Copa Sul-Americana.'],
  },
  ceara: {
    g: ['Vozão!', 'Vamos, Vozão!'],
    c: ['O Ceará foi fundado em 1914.', 'Vozão vem de Vovô: pela versão do próprio clube, o apelido nasceu porque ele é o mais antigo do estado.', 'Ceará x Fortaleza é o Clássico-Rei.'],
  },
  ferroviario: { g: ['Vamos, Ferrão!'], c: [] },
  sport: {
    g: ['Cazá, cazá!', 'Cazá, cazá, cazá! A turma é mesmo boa, é mesmo da fuzarca: Sport! Sport! Sport!', 'Vamos, Leão!'],
    c: ['O Sport foi fundado em 1905, no Recife.', 'Em 2008, o Sport ganhou a Copa do Brasil em cima do Corinthians.'],
  },
  nautico: { g: ['Vamos, Timbu!'], c: ['O Náutico foi hexacampeão pernambucano, de 1963 a 1968.'] },
  santacruz: { g: ['Vamos, Cobra Coral!', 'Vamos, Santinha!'], c: ['O Santa Cruz foi fundado em 1914, no Recife, por um grupo de garotos.'] },
  remo: { g: ['Vamos, Leão Azul!'], c: ['Remo x Paysandu, o Re-Pa, é um dos clássicos mais disputados do Brasil.'] },
  paysandu: {
    g: ['Vamos, Papão!'],
    c: ['O Paysandu foi fundado em 1914, em Belém.', 'Em 2003, o Paysandu venceu o Boca Juniors por 1 a 0, na Bombonera, pela Libertadores.'],
  },
  tuna: { g: ['Vamos, Águia!'], c: [] },
  amazonas: { g: ['Vamos, Onça!'], c: [] },
  manaus: { g: ['Vamos, Gavião!'], c: [] },
  goias: { g: ['Vamos, Goiás!'], c: [] },
  vilanova: { g: ['Vamos, Tigrão!'], c: [] },
  atleticogo: { g: ['Vamos, Dragão!'], c: [] },
  cuiaba: { g: ['Vamos, Dourado!'], c: ['O Cuiabá foi fundado em 2001 e jogou a Série A pela primeira vez em 2021.'] },
  brasiliense: { g: ['Vamos, Jacaré!'], c: ['Em 2002, o Brasiliense chegou à final da Copa do Brasil.'] },
  gama: { g: ['Vamos, Gama!'], c: [] },
  crb: { g: ['Vamos, Galo!'], c: ['CRB x CSA é o Clássico das Multidões, em Alagoas.'] },
  csa: { g: ['Vamos, Azulão!'], c: ['CSA x CRB é o Clássico das Multidões, em Alagoas.'] },
  abc: { g: ['Vamos, ABC!'], c: ['O ABC é o maior campeão estadual do Brasil.', 'O ABC foi campeão potiguar dez vezes seguidas, de 1932 a 1941.'] },
  americarn: { g: ['Vamos, Mecão!'], c: ['América x ABC é o Clássico-Rei do Rio Grande do Norte.'] },
  botafogopb: { g: ['Vamos, Belo!'], c: [] },
  campinense: { g: ['Vamos, Raposa!'], c: [] },
  treze: { g: ['Vamos, Galo!'], c: [] },
  sampaio: { g: ['Vamos, Bolívia Querida!'], c: ['O apelido Bolívia Querida vem das cores do Sampaio (verde, amarelo e vermelho), as mesmas da bandeira da Bolívia.'] },
  motoclub: { g: ['Vamos, Papão do Norte!'], c: [] },
  confianca: { g: ['Vamos, Dragão!'], c: [] },
  sergipe: { g: ['Vamos, Sergipe!'], c: [] },
  riverpi: { g: ['Vamos, River!'], c: [] },
  altos: { g: ['Vamos, Jacaré!'], c: [] },
  portovelho: { g: ['Vamos, Porto Velho!'], c: [] },
  riobranco: { g: ['Vamos, Estrelão!'], c: [] },
  trem: { g: ['Vamos, Trem!'], c: [] },
  saoraimundo: { g: ['Vamos, Mundão!'], c: [] },
  tocantinopolis: { g: ['Vamos, TEC!'], c: [] },
  operarioms: { g: ['Vamos, Galo!'], c: [] },
  riobrancoes: { g: ['Vamos, Capa-Preta!'], c: [] },
  desportiva: { g: ['Vamos, Locomotiva!'], c: [] },
};

const h32 = (s) => { let h = 2166136261; for (const c of String(s)) { h ^= c.charCodeAt(0); h = Math.imul(h, 16777619); } return h >>> 0; };
export const gritosDe = (id) => TORCIDAS[id]?.g || [];
/** um grito do time (a semente varia entre pessoas e jogos); curto = só os que cabem num cartão */
export function gritoDe(id, semente = '', { curto = false } = {}) {
  const L = gritosDe(id).filter((g) => !curto || g.length <= 24);
  return L.length ? L[h32(`${id}|${semente}`) % L.length] : '';
}
export const curiosidadesDe = (id) => TORCIDAS[id]?.c || [];
/** a próxima curiosidade que a pessoa ainda não ouviu → { i, texto } (null se o time não tem ou se já ouviu todas) */
export function proximaCuriosidade(id, ouvidas = [], semente = '') {
  const L = curiosidadesDe(id), visto = new Set(ouvidas);
  const livres = L.map((texto, i) => ({ i, texto })).filter((x) => !visto.has(x.i));
  return livres.length ? livres[h32(`${id}|${semente}`) % livres.length] : null;
}
