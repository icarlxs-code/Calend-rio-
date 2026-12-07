/* Chat sincronizado: entende ajustes, perguntas e humor sem IA — e não confunde com pedidos de agenda. */
import test from 'node:test';
import assert from 'node:assert/strict';

const E = await import('../js/chat-entende.js');
const HOJE = '2026-12-07'; // segunda-feira

test('ajustes: tema, apelido, time, mascote, IA, quantidade e avisos', () => {
  const A = (q) => E.entendeAjuste(q);
  assert.deepEqual(A('muda o tema pra escuro'), { k: 'tema', para: 'dark' });
  assert.deepEqual(A('Tema claro'), { k: 'tema', para: 'light' });
  assert.deepEqual(A('quero o tema automático'), { k: 'tema', para: 'auto' });
  assert.deepEqual(A('tira o modo escuro'), { k: 'tema', para: 'light' });
  assert.deepEqual(A('muda o tema'), { k: 'tema', opcoes: true });
  assert.deepEqual(A('Me chama de Rafa, por favor!'), { k: 'nome', campo: 'nickname', para: 'Rafa' });
  assert.deepEqual(A('pode me chamar de juliana'), { k: 'nome', campo: 'nickname', para: 'Juliana' });
  assert.deepEqual(A('meu nome completo é Ana Paula Souza'), { k: 'nome', campo: 'name', para: 'Ana Paula Souza' });
  assert.equal(A('me chama de novo amanhã'), null);
  assert.equal(A('me chama de 8h'), null);
  assert.deepEqual(A('meu time é o Flamengo'), { k: 'time', para: 'flamengo' });
  assert.deepEqual(A('Torço pelo Grêmio'), { k: 'time', para: 'gremio' });
  assert.deepEqual(A('muda meu time pra São Paulo'), { k: 'time', para: 'saopaulo' });
  assert.equal(A('meu time é o Atlético').opcoes.length, 3);
  assert.deepEqual(A('não torço pra nenhum time'), { k: 'time', para: '' });
  assert.equal(A('torço pra ele melhorar'), null);
  assert.deepEqual(A('o mascote tá atrapalhando'), { k: 'mascote', liga: false });
  assert.deepEqual(A('traz o mascote de volta'), { k: 'mascote', liga: true });
  assert.deepEqual(A('desativa a inteligência artificial'), { k: 'ia', liga: false });
  assert.equal(A('eu ia desligar a luz'), null);
  assert.deepEqual(A('manda menos mensagens'), { k: 'freq', para: 'calma' });
  assert.deepEqual(A('desliga a água'), { k: 'aviso', cat: 'agua', liga: false });
  assert.deepEqual(A('não quero mais versículos'), { k: 'aviso', cat: 'fe', liga: false });
  assert.deepEqual(A('para de perguntar como eu tô'), { k: 'aviso', cat: 'humor', liga: false });
  assert.deepEqual(A('desliga as notificações'), { k: 'aviso', cat: 'tudo', liga: false });
  assert.deepEqual(A('desliga os lembretes'), { k: 'aviso', cat: 'lembretes', liga: false });
  assert.deepEqual(A('água de 2 em 2 horas'), { k: 'agua', cada: 120, pedido: 120 });
  assert.equal(A('me lembra de beber água a cada 1h30').cada, 90);
  assert.equal(A('lembrete de água a cada 30 minutos').cada, 60); // o menor intervalo é 1 h
});

test('ajustes: pedidos de agenda e frases comuns NÃO viram ajuste', () => {
  for (const q of ['me lembra de beber água às 15h', 'tira o lembrete do dentista', 'cancela o almoço com a Ana', 'cancela o lembrete do almoço com a Ana amanhã',
    'tira a garrafa de água da lista de compras', 'apaga todos os lembretes de amanhã', 'dentista amanhã às 15h', 'quero beber mais água', 'o quarto está escuro',
    'desliga o lembrete de amanhã', 'tira tudo da agenda de amanhã', 'me lembra de ligar pro João', 'o que tenho hoje?', 'tomei o remédio']) assert.equal(E.entendeAjuste(q), null, q);
});

test('cartão de confirmação: de → para, "já está assim" e concordância', () => {
  const e = { tema: 'auto', nickname: 'Rafa', teamId: 'vasco', avisos: { agua: true, fe: false, time: true }, mascote: true, ia: null, freq: 'normal', waterEvery: 180 };
  assert.match(E.textoAjuste({ k: 'tema', para: 'dark' }, e).titulo, /Escuro/);
  assert.match(E.textoAjuste({ k: 'tema', para: 'auto' }, e).ja, /já está automático/);
  assert.equal(E.textoAjuste({ k: 'nome', campo: 'nickname', para: 'Rafa' }, e).ja, 'Eu já te chamo de Rafa 💛');
  assert.match(E.textoAjuste({ k: 'time', para: 'flamengo' }, e).titulo, /^Seu time agora é o Flamengo\?$/);
  assert.match(E.textoAjuste({ k: 'time', para: 'portuguesa' }, e).titulo, /é a Portuguesa\?/);
  assert.match(E.textoAjuste({ k: 'time', para: 'vasco' }, e).ja, /já torce pro Vasco/);
  assert.equal(E.textoAjuste({ k: 'aviso', cat: 'agua', liga: false }, e).feito, 'O lembrete de água desligado ✓');
  assert.equal(E.textoAjuste({ k: 'aviso', cat: 'fe', liga: false }, e).ja, 'Os versículos já estão desligados ✓');
  assert.equal(E.textoAjuste({ k: 'aviso', cat: 'motivacao', liga: false }, { ...e, avisos: { motivacao: true } }).feito, 'As frases motivacionais desligadas ✓');
  assert.match(E.textoAjuste({ k: 'aviso', cat: 'time', liga: false }, { ...e, teamId: '' }).ja, /ainda não escolheu um time/);
  assert.match(E.textoAjuste({ k: 'aviso', cat: 'tudo', liga: false }, e).detalhe, /lembretes dos seus compromissos e remédios continuam/);
  assert.match(E.textoAjuste({ k: 'aviso', cat: 'lembretes', liga: false }, e).detalhe, /Atenção/);
  assert.match(E.textoAjuste({ k: 'agua', cada: 120, pedido: 120 }, e).titulo, /de 2h em 2h/);
  assert.match(E.textoAjuste({ k: 'agua', cada: 90, pedido: 90 }, e).titulo, /de 1h30 em 1h30/);
  assert.match(E.textoAjuste({ k: 'mascote', liga: false }, e).detalhe, /continua cuidando/);
  for (const a of [{ k: 'tema', para: 'dark' }, { k: 'aviso', cat: 'agua', liga: true }, { k: 'freq', para: 'alta' }]) assert.doesNotMatch(JSON.stringify(E.textoAjuste(a, e)), /undefined|null|NaN/);
});

test('perguntas: agenda, remédios, cinema, ritmos e ajustes — sem roubar pedidos', () => {
  const C = (q, o) => E.entendeConsulta(q, HOJE, o);
  assert.deepEqual(C('O que tenho hoje?'), { k: 'agenda', modo: 'tem', de: HOJE, ate: HOJE, rotulo: 'hoje' });
  assert.equal(C('Estou livre sexta?').de, '2026-12-11');
  assert.equal(C('Estou livre sexta?').modo, 'livre');
  assert.deepEqual([C('o que eu tenho essa semana?').de, C('o que eu tenho essa semana?').ate], [HOJE, '2026-12-13']);
  assert.deepEqual([C('o que tenho semana que vem?').de, C('o que tenho semana que vem?').ate], ['2026-12-14', '2026-12-20']);
  assert.equal(C('tenho algo dia 15?').de, '2026-12-15');
  assert.equal(C('tenho algo dia 3?').de, '2027-01-03'); // dia que já passou: o do mês que vem
  assert.equal(C('minha agenda de amanhã').de, '2026-12-08');
  assert.equal(C('o que ficou pra trás?').k, 'atrasados');
  assert.equal(C('qual o próximo compromisso?').k, 'proximo');
  assert.equal(C('o que falta hoje?').modo, 'falta');
  assert.equal(C('o que eu fiz hoje?').modo, 'fiz');
  assert.equal(C('tomei o remédio?').modo, 'tomei');
  assert.equal(C('tomei o remédio').modo, 'marcar');
  assert.equal(C('tomei a losartana', { remedios: ['Losartana 50mg'] }).modo, 'marcar');
  assert.equal(C('que horas é o remédio?').modo, 'hora');
  assert.equal(C('quantos comprimidos ainda tenho?').modo, 'estoque');
  assert.equal(C('quais remédios eu tomo?').modo, 'lista');
  assert.equal(C('qual minha cadeira no cinema?').modo, 'cadeira');
  assert.equal(C('quando é o cinema?').modo, 'quando');
  assert.deepEqual(C('quando cortei o cabelo?'), { k: 'ritmo', chave: 'cabelo', nome: 'cabelo', modo: 'quando' });
  assert.equal(C('de quanto em quanto tempo vou ao dentista?').modo, 'intervalo');
  assert.equal(C('qual meu time?').k, 'time');
  assert.equal(C('ajuda').k, 'ajuda');
  for (const q of ['tenho compromisso amanhã às 15h', 'me lembra de tomar o remédio às 8h', 'quanto gastei com remédio?', 'marca cinema sábado às 19h', 'cinema sábado às 19h',
    'cortar cabelo sexta 10h', 'minha menstruação está atrasada?', 'quanto gastei esse mês?', 'dentista amanhã às 15h', 'apaga a reunião de segunda', 'agenda dentista amanhã']) assert.equal(C(q), null, q);
});

test('humor contado no chat', () => {
  const H = (q) => E.entendeHumor(q);
  assert.equal(H('tô triste'), 'triste');
  assert.equal(H('hoje tô muito feliz'), 'feliz');
  assert.equal(H('estou bem cansada'), 'cansado');
  assert.equal(H('to bem'), 'bem');
  assert.equal(H('não estou bem'), 'triste');
  assert.equal(H('estou ansiosa'), 'preocupado');
  assert.equal(H('eu to na bad'), 'triste');
  for (const q of ['to livre amanhã', 'estou indo pro trabalho', 'tô com fome', 'to no trabalho', 'estou na escola']) assert.equal(H(q), null, q);
});

test('respostas: agenda do dia, livre, atrasados e próximo', () => {
  const itens = [
    { id: 'a', date: HOJE, time: '08:00', title: 'Remédio', done: true, onde: 'pessoal' },
    { id: 'b', date: HOJE, time: '10:00', title: 'Mercado', done: false, onde: 'pessoal' },
    { id: 'c', date: HOJE, time: '15:00', title: 'Dentista', done: false, onde: 'pessoal' },
    { id: 'd', date: HOJE, time: '', title: 'Comprar pão', done: false, onde: 'pessoal' },
    { id: 'e', date: '2026-12-11', time: '14:30', title: 'Reunião', done: false, onde: 'trabalho' },
  ];
  const r = E.respondeAgenda({ modo: 'tem', de: HOJE, ate: HOJE, rotulo: 'hoje' }, itens, { hoje: HOJE, agora: 12 * 60 + 50 });
  assert.match(r, /^Hoje você tem 4 coisas, 1 feita ✓:/);
  assert.match(r, /✓ 08:00 · Remédio/);
  assert.match(r, /10:00 · Mercado · atrasado/);
  assert.match(r, /15:00 · Dentista · daqui a 2h10/);
  assert.match(r, /- Comprar pão$/m);
  assert.match(E.respondeAgenda({ modo: 'livre', de: '2026-12-12', ate: '2026-12-12', rotulo: 'sábado (12/12)' }, itens, { hoje: HOJE }), /^Sábado \(12\/12\) você está livre/);
  assert.match(E.respondeAgenda({ modo: 'livre', de: '2026-12-11', ate: '2026-12-11', rotulo: 'sexta (11/12)' }, itens, { hoje: HOJE }), /não está totalmente livre: tem 1 coisa[\s\S]*Reunião \(trabalho\)[\s\S]*Fora desses horários/);
  assert.match(E.respondeAgenda({ modo: 'falta', de: HOJE, ate: HOJE, rotulo: 'hoje' }, itens, { hoje: HOJE, agora: 600 }), /^Faltam 3 coisas hoje:/);
  const sem = E.respondeAgenda({ modo: 'tem', de: HOJE, ate: '2026-12-13', rotulo: 'esta semana' }, itens, { hoje: HOJE, agora: 600 });
  assert.match(sem, /\*\*Hoje\*\*[\s\S]*\*\*Sexta \(11\/12\)\*\*/);
  assert.match(E.respondeAtrasados([{ date: '2026-12-06', title: 'Pagar luz', onde: 'pessoal' }], { hoje: HOJE }), /Ficou 1 coisa pra trás:\n- Pagar luz · ontem/);
  assert.match(E.respondeAtrasados([], { hoje: HOJE }), /em dia/);
  assert.match(E.respondeProximo(itens, { hoje: HOJE, agora: 12 * 60 }), /\*\*Dentista\*\*, hoje às 15:00 \(daqui a 3h\)/);
});

test('respostas: remédios (lista, tomei, hora, estoque, marcar e pílula)', () => {
  const R = [
    { id: 'r1', nome: 'Losartana', dose: '50 mg', horarios: ['08:00', '20:00'], doses: [{ h: '08:00', s: 'tomei' }, { h: '20:00', s: null }], ativo: true, repor: { diasRestam: 12, acaba: '2026-12-19', repor: false } },
    { id: 'r2', nome: 'Vitamina D', dose: '', horarios: ['12:00'], doses: [{ h: '12:00', s: null }], ativo: true, repor: null },
  ];
  const o = { hoje: HOJE, agora: 12 * 60 + 20 };
  assert.match(E.respondeRemedios({ modo: 'lista', s: '' }, R, o).texto, /Seus remédios \(2\):\n- Losartana \(50 mg\) · 08:00 e 20:00 · hoje 1 de 2/);
  const tm = E.respondeRemedios({ modo: 'tomei', s: 'tomei o remedio' }, R, o).texto;
  assert.match(tm, /Losartana · 08:00: tomou ✓/); assert.match(tm, /Losartana · 20:00: é daqui a 7h40/); assert.match(tm, /Vitamina D · 12:00: ainda não marcou/);
  assert.match(E.respondeRemedios({ modo: 'hora', s: 'que horas e o remedio' }, R, o).texto, /Próxima dose: \*\*Vitamina D\*\* às 12:00 \(agora\)/);
  assert.match(E.respondeRemedios({ modo: 'estoque', s: '' }, R, o).texto, /Losartana: dá pra mais 12 dias \(até 19\/12\)[\s\S]*Vitamina D: estoque não informado/);
  assert.deepEqual(E.respondeRemedios({ modo: 'marcar', s: 'tomei o remedio' }, R, o).marcar, { id: 'r2', h: '12:00', nome: 'Vitamina D' });
  assert.deepEqual(E.respondeRemedios({ modo: 'marcar', s: 'tomei a losartana' }, R, { hoje: HOJE, agora: 19 * 60 }).marcar, { id: 'r1', h: '20:00', nome: 'Losartana' });
  assert.equal(E.respondeRemedios({ modo: 'marcar', s: 'tomei a pilula' }, [], { ...o, pilula: { ligada: true, hora: '21:00', tomou: false } }).marcarPilula, true);
  assert.match(E.respondeRemedios({ modo: 'lista', s: '' }, [], o).texto, /ainda não cadastrou/);
});

test('respostas: cinema e ritmos', () => {
  const L = [{ id: 'k', date: '2026-12-12', time: '19:30', title: 'Cinema', done: false, filme: 'Filme X', local: 'Kinoplex Parque Shopping', sala: '3', cadeira: 'F12', cadeiras: ['F12', 'F13'], codigo: 'AB12', levar: ['carregador', 'dinheiro da pipoca'] }];
  const o = { hoje: HOJE, agora: 600 };
  assert.match(E.respondeCinema({ modo: 'cadeira' }, L, o).texto, /^Suas cadeiras: F12, F13 · sala 3 🎟️\nFilme X · sábado \(12\/12\) às 19:30$/);
  assert.match(E.respondeCinema({ modo: 'cadeira' }, [{ ...L[0], cadeiras: [], cadeira: 'H7' }], o).texto, /^Sua cadeira: H7 · sala 3 🎟️/);
  assert.match(E.respondeCinema({ modo: 'cadeira' }, [{ ...L[0], cadeiras: [], cadeira: '' }], o).texto, /não anotou a cadeira/);
  const tudo = E.respondeCinema({ modo: 'tudo' }, L, o);
  assert.equal(tudo.id, 'k');
  assert.match(tudo.texto, /\*\*Filme X\*\* 🍿\nSábado \(12\/12\) às 19:30 · Kinoplex Parque Shopping · sala 3\nCadeiras F12, F13\nCódigo: AB12\nPra levar: carregador, dinheiro da pipoca/);
  assert.match(E.respondeCinema({ modo: 'quando' }, L, o).texto, /^Seu cinema é sábado \(12\/12\) às 19:30: \*\*Filme X\*\*/);
  assert.match(E.respondeCinema({ modo: 'tudo' }, [], o).texto, /Não achei cinema/);
  const h = { chave: 'cabelo', dia: 10, aprendido: true, intervalo: 30, previsto: '2026-12-10' };
  const r = E.respondeRitmo({ chave: 'cabelo', nome: 'cabelo', modo: 'quando' }, { hist: [{ date: '2026-11-10', title: 'Cortar cabelo', done: true }], futuro: null, h }, { hoje: HOJE });
  assert.match(r, /^Você cortou o cabelo em 10 de novembro \(há 27 dias\) ✂️\.\nSeu costume: todo mês, perto do dia 10\.\nO próximo seria em 10 de dezembro\./);
  assert.match(E.respondeRitmo({ chave: 'unha', nome: 'unha', modo: 'quando' }, {}, { hoje: HOJE }), /Ainda não achei unha/);
  assert.match(E.respondeRitmo({ chave: 'cabelo', nome: 'cabelo', modo: 'proximo' }, { hist: [{ date: '2026-11-10', title: 'Cortar cabelo', done: true }], futuro: { date: '2026-12-09', title: 'Cabelo' }, h }, { hoje: HOJE }), /^Já está marcado: “Cabelo”, depois de amanhã ✓/);
  assert.match(E.respondeRitmo({ chave: 'cabelo', nome: 'cabelo', modo: 'proximo' }, { hist: [{ date: '2026-11-10', title: 'Cortar cabelo', done: true }], futuro: { date: '2026-12-10', title: 'Cabelo' }, h }, { hoje: HOJE }), /^Já está marcado: “Cabelo”, quinta \(10\/12\) ✓/);
});
