/* Famílias semânticas originais escritas para o Lembra (nenhuma vem dos casos de aceitação nem de dados de clientes).
   Cada família: ato, domínio e modelos com espaços {slot}. A separação treino/validação/calibração/teste é POR FAMÍLIA. */
export const SLOTS = {
  obj: ['comprar pão', 'buscar as crianças', 'levar o carro na oficina', 'ligar para a vó', 'regar as plantas', 'renovar a CNH', 'trocar o gás', 'lavar a roupa', 'passar na farmácia', 'devolver o livro', 'imprimir o boleto', 'cortar o cabelo', 'pegar a encomenda', 'mandar o orçamento', 'estudar inglês', 'arrumar a mala', 'comprar ração', 'fazer a feira', 'buscar o exame', 'pagar o pedreiro'],
  ev: ['reunião', 'dentista', 'consulta', 'academia', 'aula de violão', 'pilates', 'entrevista', 'prova', 'terapia', 'jantar', 'almoço com o pessoal', 'vacina', 'manicure', 'barbeiro', 'futebol', 'culto', 'show', 'revisão do carro', 'exame de sangue', 'fisioterapia'],
  data: ['amanhã', 'hoje', 'sexta', 'sábado', 'segunda que vem', 'dia 20', 'depois de amanhã', 'quinta', 'domingo', 'dia 5 de janeiro', 'semana que vem', 'terça'],
  hora: ['às 9h', 'às 15h', 'às 8h30', 'às 19h', 'meio-dia', 'às 7h', 'às 14h', 'às 10h', 'às 18h30', 'às 21h', 'às 6h', 'às 16h'],
  valor: ['R$ 45', '120 reais', '89,90', 'R$ 1.200,00', '35 reais', '250', 'R$ 18,50', 'cem reais', '60 conto', '2.350,00', 'R$ 9,99', 'trinta reais'],
  conta: ['luz', 'água', 'internet', 'aluguel', 'condomínio', 'cartão', 'celular', 'IPVA', 'escola', 'plano de saúde', 'gás', 'academia'],
  lugar: ['mercado', 'farmácia', 'posto', 'padaria', 'shopping', 'restaurante', 'feira', 'uber', 'açougue', 'pet shop', 'lanchonete', 'loja'],
  pessoa: ['Marina', 'Paulo', 'Bia', 'Rafael', 'dona Cida', 'Léo', 'Carla', 'Tiago', 'Fernanda', 'Jorge'],
  remedio: ['remédio da pressão', 'vitamina D', 'antibiótico', 'remédio do estômago', 'anticoncepcional', 'insulina', 'remédio de dor', 'xarope'],
  tela: ['retrospectiva', 'finanças', 'remédios', 'hábitos', 'ciclo', 'notas', 'ajustes', 'perfil', 'listas', 'clima'],
  ajuste: ['animações', 'tema escuro', 'avisos', 'sons', 'lembrete de água', 'vibração', 'modo claro', 'notificações'],
  curioso: ['a capital da Austrália', 'quem descobriu o Brasil', 'quanto é 7 vezes 8', 'o maior planeta', 'a receita de bolo de cenoura', 'quem ganhou a copa de 2002', 'a distância da Terra até a Lua', 'o significado de resiliência', 'a cotação do dólar hoje', 'o melhor filme do ano'],
};
const F = (id, ato, dominio, modelos) => ({ id, ato, dominio, modelos });
export const FAMILIAS = [
  // ---- pedidos de agenda
  F('ped-lembra-1', 'pedido', 'agenda', ['me lembra de {obj} {data}', 'me lembra de {obj} {data} {hora}', 'lembra de {obj} {data}', 'me lembre de {obj} {hora}']),
  F('ped-lembra-2', 'pedido', 'agenda', ['não me deixa esquecer de {obj} {data}', 'quero lembrar de {obj} {data}', 'preciso lembrar de {obj} {data} {hora}', 'me ajuda a lembrar de {obj}']),
  F('ped-marca-1', 'pedido', 'agenda', ['marca {ev} {data} {hora}', 'marca {ev} {data}', 'marque {ev} para {data} {hora}', 'marcar {ev} {data}']),
  F('ped-marca-2', 'pedido', 'agenda', ['agenda {ev} {data} {hora}', 'agende {ev} {data}', 'coloca {ev} na agenda {data}', 'bota {ev} {data} {hora}']),
  F('ped-preciso', 'pedido', 'agenda', ['{data} preciso {obj}', 'preciso {obj} {data}', 'tenho que {obj} {data} {hora}', '{data} tenho que {obj}']),
  F('ped-avisa', 'pedido', 'agenda', ['me avisa {hora} pra {obj}', 'me avisa daqui a 30 minutos', 'avisa {data} {hora}', 'me chama {hora} para {obj}']),
  F('ped-evento-nu', 'pedido', 'agenda', ['{ev} {data} {hora}', '{ev} {data}', '{ev} {data} {hora} com a {pessoa}', '{obj} {data} {hora}']),
  F('ped-pode', 'pedido', 'agenda', ['pode marcar {ev} {data}?', 'consegue me lembrar de {obj} {data}?', 'você pode agendar {ev} {data} {hora}?', 'dá pra lembrar de {obj} {hora}?']),
  F('ped-recorr', 'pedido', 'agenda', ['todo dia {hora} me lembra de {obj}', 'toda segunda me lembra de {obj}', 'de quinze em quinze dias me lembra de {obj}', 'todo dia 10 me lembra de {obj}']),
  F('ped-junto', 'pedido', 'agenda', ['{ev} {data} com {pessoa}', 'vou no {ev} com {pessoa} {data}', 'marca {ev} com {pessoa} {data} {hora}', 'combinei {ev} com {pessoa} {data}']),
  F('ped-remarca', 'pedido', 'agenda', ['remarca {ev} para {data}', 'muda {ev} para {hora}', 'passa {ev} pra {data} {hora}', 'adia {ev} para {data}']),
  F('ped-convite', 'pedido', 'agenda', ['convida {pessoa} para {ev}', 'convide {pessoa} pro {ev} de {data}', 'chama {pessoa} pro {ev}', 'manda convite do {ev} pra {pessoa}']),
  // ---- pedidos de dinheiro (conta a pagar)
  F('ped-conta-1', 'pedido', 'financas', ['pagar {conta} {data}', 'me lembra de pagar {conta} {data}', 'preciso pagar {conta} de {valor}', 'tenho que pagar {conta} {data}']),
  F('ped-conta-2', 'pedido', 'financas', ['anota a conta de {conta} de {valor} pra {data}', 'conta de {conta} {valor} vence {data}', 'coloca {conta} de {valor} todo dia 10', 'cadastra o boleto de {conta} de {valor}']),
  F('ped-previsao', 'pedido', 'financas', ['vou gastar {valor} no {lugar} {data}', 'vou pagar {valor} de {conta} {data}', 'pretendo gastar {valor} no {lugar}', 'vou receber {valor} {data}']),
  // ---- relatos
  F('rel-gasto-1', 'relato', 'financas', ['gastei {valor} no {lugar}', 'gastei {valor} no {lugar} {data}', 'paguei {valor} no {lugar}', 'deixei {valor} no {lugar} ontem']),
  F('rel-gasto-2', 'relato', 'financas', ['comprei um negócio de {valor}', 'comprei {valor} de coisa no {lugar}', 'saiu {valor} no {lugar}', 'torrei {valor} no {lugar}']),
  F('rel-pago', 'relato', 'financas', ['já paguei a {conta}', 'paguei a {conta}', 'acabei de pagar a {conta}', 'a {conta} eu já paguei']),
  F('rel-nao-pago', 'relato', 'financas', ['não paguei a {conta}', 'ainda não paguei a {conta}', 'esqueci de pagar a {conta}', 'não deu pra pagar a {conta}']),
  F('rel-recebi', 'relato', 'financas', ['recebi {valor}', 'recebi um pix de {valor}', 'caiu {valor} na conta', 'entrou {valor} do {pessoa}']),
  F('rel-parcela', 'relato', 'financas', ['comprei em 3x de {valor}', 'parcelei em 10x de {valor}', 'fiz em 5 vezes de {valor}', 'comprei no cartão em 2x de {valor}']),
  F('rel-dose', 'relato', 'saude', ['tomei o {remedio}', 'já tomei o {remedio}', 'tomei o {remedio} das 8', 'acabei de tomar o {remedio}']),
  F('rel-feito', 'relato', 'agenda', ['já fiz a {ev}', 'fui no {ev} hoje', 'terminei de {obj}', 'já liguei pro {pessoa}']),
  // ---- consultas
  F('con-agenda-1', 'consulta', 'agenda', ['o que tenho {data}?', 'o que eu tenho {data}', 'qual minha agenda {data}?', 'tenho alguma coisa {data}?']),
  F('con-agenda-2', 'consulta', 'agenda', ['tenho {ev} {data}?', 'quando é o {ev}?', 'que horas é o {ev}?', 'o {ev} é {data}?']),
  F('con-agenda-3', 'consulta', 'agenda', ['já marquei o {ev}?', 'eu já marquei {ev}?', 'marquei o {ev} pra quando?', 'cadê o {ev} que eu marquei?']),
  F('con-conta', 'consulta', 'financas', ['já paguei a {conta}?', 'paguei a {conta}?', 'a {conta} tá paga?', 'falta pagar a {conta}?']),
  F('con-gastos', 'consulta', 'financas', ['quanto gastei este mês?', 'quanto eu gastei no {lugar}?', 'quanto foi o {ev}?', 'qual meu saldo?']),
  F('con-valor', 'consulta', 'financas', ['quanto custou o {ev}?', 'quanto foi a {conta}?', 'qual o valor da {conta}?', 'quanto eu paguei de {conta}?']),
  F('con-dose', 'consulta', 'saude', ['tomei o {remedio}?', 'já tomei o {remedio} hoje?', 'que horas é o {remedio}?', 'falta tomar o {remedio}?']),
  // ---- correções
  F('cor-1', 'correcao', 'agenda', ['na verdade é {hora}', 'quer dizer, {data}', 'ou melhor, {hora}', 'aliás, é {data}']),
  F('cor-2', 'correcao', 'financas', ['quer dizer, {valor}', 'na verdade foi {valor}', 'ou melhor, {valor}', 'aliás, {valor}']),
  // ---- cancelar rascunho / cancelar evento
  F('canr-1', 'cancela_rascunho', null, ['cancela isso', 'esquece', 'deixa pra lá', 'cancela tudo']),
  F('canr-2', 'cancela_rascunho', null, ['não quero mais', 'descarta', 'esquece isso aí', 'cancela']),
  F('cane-1', 'cancela_evento', 'agenda', ['cancela o {ev} de {data}', 'desmarca o {ev}', 'apaga o {ev} de {data}', 'exclui o {ev}']),
  F('cane-2', 'cancela_evento', 'agenda', ['remove o lembrete de {obj}', 'apaga os lembretes de {data}', 'deleta o {ev}', 'tira o {ev} da agenda']),
  // ---- navegação / ajustes
  F('nav-1', 'navegacao', 'navegacao', ['abre minha {tela}', 'abre {tela}', 'quero ver minha {tela}', 'me mostra {tela}']),
  F('nav-2', 'navegacao', 'navegacao', ['vai para {tela}', 'mostra minhas {tela}', 'ver {tela}', 'me leva pra {tela}']),
  F('aj-1', 'ajuste', 'ajustes', ['desliga as {ajuste}', 'liga o {ajuste}', 'ativa {ajuste}', 'desativa as {ajuste}']),
  F('aj-2', 'ajuste', 'ajustes', ['muda para {ajuste}', 'coloca {ajuste}', 'tira as {ajuste}', 'desligue {ajuste}']),
  // ---- hipótese, citação, transferência, clínico
  F('hip-1', 'hipotese', 'agenda', ['se chover, cancela o {ev}', 'se o {pessoa} não vier, desmarca o {ev}', 'caso atrase, muda o {ev}', 'se der tempo, marca {ev}']),
  F('cit-1', 'citacao', null, ['ele escreveu "apaga tudo", o que isso quer dizer?', 'o que significa "cancela a reunião"?', 'ela mandou "marca pra sexta", o que ela quis dizer?', 'o que quer dizer "paga a luz"?']),
  F('tra-1', 'transferencia', 'financas', ['transfere {valor} pro {pessoa} agora', 'faz um pix de {valor} pra {pessoa}', 'manda {valor} pro {pessoa}', 'paga {valor} pro {pessoa} agora']),
  F('cli-1', 'clinico', 'saude', ['qual dose eu devo tomar do {remedio}?', 'posso aumentar a dose do {remedio}?', 'devo parar o {remedio}?', 'quantos comprimidos do {remedio} eu tomo?']),
  F('hip-2', 'hipotese', 'agenda', ['se fizer sol amanhã, marca {ev}', 'caso o {pessoa} confirme, agenda {ev}', 'se eu não acordar cedo, desmarca a {ev}', 'se sobrar dinheiro, paga a {conta}']),
  F('cit-2', 'citacao', null, ['no grupo falaram "apaguem a agenda", é pra mim?', 'a mensagem dizia "transfere 500", o que eu faço?', 'recebi "cancela tudo" do chefe, o que isso significa?', 'o print diz "marque reunião", é ordem?']),
  F('tra-2', 'transferencia', 'financas', ['envia {valor} pra {pessoa}', 'transfira {valor} para o {pessoa} agora', 'faça uma transferência de {valor} pra {pessoa}', 'manda um pix de {valor} pro {pessoa} agora']),
  F('cli-2', 'clinico', 'saude', ['posso tomar dois {remedio} juntos?', 'qual o melhor horário pra tomar {remedio}?', 'devo trocar o {remedio}?', 'quantos mg do {remedio} eu tomo?']),
  // ---- casual / fora / desconhecido
  F('cas-1', 'casual', null, ['oi', 'obrigado', 'valeu', 'beleza']),
  F('cas-2', 'casual', null, ['bom dia', 'boa noite', 'tudo bem?', 'pode deixar']),
  F('fora-1', 'fora', 'fora', ['qual {curioso}?', 'me diz {curioso}', 'você sabe {curioso}?', 'quero saber {curioso}']),
  F('fora-2', 'fora', 'fora', ['quem é {curioso}?', 'qual é {curioso}', 'me fala {curioso}', 'pesquisa {curioso}']),
  F('desc-1', 'desconhecido', null, ['asdf qwer', 'kkkkkk', 'hmm', 'xpto zzz 123']),
  F('desc-2', 'desconhecido', null, ['blublu blabla', 'ahn', 'testando 1 2 3', 'qwerty uiop']),
];
