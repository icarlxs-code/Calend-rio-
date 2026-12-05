import { test } from 'node:test';
import assert from 'node:assert/strict';
import { periodo, lancamentoDe, respondeFin, respondeCiclo } from '../js/dados-ia.js';
const H = '2026-12-05';

test('período: este mês, mês passado, este ano, outubro, semana passada', () => {
  assert.deepEqual([periodo('quanto gastei esse mês', H).de, periodo('quanto gastei esse mês', H).ate], ['2026-12-01', '2026-12-31']);
  assert.equal(periodo('e no mês passado?', H).de, '2026-11-01');
  assert.equal(periodo('quantas vezes este ano', H).de, '2026-01-01');
  assert.equal(periodo('em outubro', H).ate, '2026-10-31');
  assert.equal(periodo('em outubro do ano passado', H).de, '2025-10-01');
  assert.equal(periodo('nos últimos 30 dias', H).de, '2026-11-06');
});

test('lançar: gasto, pix enviado e recebido, salário, estorno, reembolso, ontem e dia N', () => {
  const g = lancamentoDe('gastei 50 no mercado', H);
  assert.deepEqual([g.tipo, g.valor, g.titulo, g.data], ['out', 50, 'Mercado', H]);
  const l = lancamentoDe('paguei R$ 120,50 de luz ontem', H);
  assert.deepEqual([l.tipo, l.valor, l.titulo, l.data], ['out', 120.5, 'Luz', '2026-12-04']);
  const p = lancamentoDe('recebi um pix de 150 da Maria', H);
  assert.deepEqual([p.tipo, p.valor, p.titulo, p.finCat], ['in', 150, 'Pix de Maria', 'pix']);
  const e = lancamentoDe('fiz um pix de 40 pro João', H);
  assert.deepEqual([e.tipo, e.valor, e.titulo], ['out', 40, 'Pix para João']);
  const s = lancamentoDe('caiu o salário de 2.300', H);
  assert.deepEqual([s.tipo, s.valor, s.titulo, s.finCat], ['in', 2300, 'Salário', 'salario']);
  const es = lancamentoDe('estorno de 30 reais da Amazon', H);
  assert.deepEqual([es.tipo, es.valor, es.especie, es.finCat], ['in', 30, 'estorno', 'reembolso']);
  assert.match(es.titulo, /Estorno .*Amazon/);
  const r = lancamentoDe('recebi reembolso de 80 da empresa dia 3', H);
  assert.deepEqual([r.tipo, r.valor, r.data, r.finCat], ['in', 80, '2026-12-03', 'reembolso']);
  const d = lancamentoDe('comprei um tênis de 199,90 dia 28', H);
  assert.deepEqual([d.valor, d.data], [199.9, '2026-11-28']);
  assert.equal(lancamentoDe('quanto eu gastei esse mês?', H), null, 'pergunta não é lançamento');
  assert.equal(lancamentoDe('marcar dentista dia 10 às 15h', H), null);
});

const L = [
  { tipo: 'out', title: 'Mercado', fonte: 'Mercado', date: '2026-12-02', valor: 200, done: true },
  { tipo: 'out', title: 'iFood', fonte: 'Delivery', date: '2026-12-03', valor: 60, done: true },
  { tipo: 'out', title: 'Aluguel', fonte: 'Aluguel', date: '2026-12-05', valor: 900, done: true },
  { tipo: 'out', title: 'Luz', fonte: 'Luz', date: '2026-12-08', valor: 180, done: false },
  { tipo: 'out', title: 'Mercado', fonte: 'Mercado', date: '2026-11-10', valor: 300, done: true },
  { tipo: 'in', title: 'Salário', fonte: 'Salário', date: '2026-12-05', valor: 2500, done: true },
  { tipo: 'in', title: 'Freela', fonte: 'Serviço', date: '2026-12-20', valor: 400, done: false },
];
const F = { hoje: H, L, saldo: 1340 };

test('dinheiro: quanto gastei, mês passado, com mercado, onde mais, recebi, contas, saldo', () => {
  assert.match(respondeFin('Quanto eu gastei esse mês?', F), /gastou R\$ 1\.160,00 .*3 lançamentos.*Aluguel.*falta pagar R\$ 180,00/s);
  assert.match(respondeFin('quanto gastei no mês passado', F), /R\$ 300,00/);
  assert.match(respondeFin('quanto gastei com mercado este mês?', F), /R\$ 200,00 com mercado/);
  assert.match(respondeFin('onde eu mais gastei esse mês?', F), /Aluguel: R\$ 900,00 \(78%\)/);
  assert.match(respondeFin('quanto eu recebi esse mês?', F), /entrou R\$ 2\.500,00.*deve entrar R\$ 400,00/);
  assert.match(respondeFin('o que eu tenho pra pagar?', F), /Luz: R\$ 180,00/);
  assert.match(respondeFin('qual meu saldo?', F), /R\$ 1\.340,00/);
  assert.match(respondeFin('qual meu saldo?', { ...F, saldo: null }), /ainda não me disse/);
  assert.equal(respondeFin('gastei 50 no mercado', F), null, 'não é pergunta');
  assert.equal(respondeFin('qual a capital da França?', F), null);
});

const nomes = { colica: 'Cólica', cabeca: 'Dor de cabeça', humor: 'Irritada / sensível', acne: 'Acne' };
const I = ['2026-01-03', '2026-01-31', '2026-02-28', '2026-03-28', '2026-04-26', '2026-05-25', '2026-06-23', '2026-07-22', '2026-08-20', '2026-09-18', '2026-10-17', '2026-11-15'];
const dias = [...I.flatMap((k) => [0, 1, 2, 3].map((n) => ({ date: new Date(new Date(`${k}T12:00`).getTime() + n * 864e5).toISOString().slice(0, 10), menstru: true }))),
  { date: '2026-11-15', sintomas: ['colica'] }, { date: '2026-11-16', sintomas: ['colica', 'cabeca'] }, { date: '2026-12-01', sintomas: ['cabeca'] }, { date: '2026-12-02', bem: true, sintomas: [] }];
const prev = { media: 29, dur: 4, prox: '2026-12-14', fertilDe: '2026-11-25', fertilAte: '2026-12-01', ovul: '2026-11-30', atraso: 0, ciclosMedidos: 6 };
const C = { hoje: H, ligado: true, inicios: I, dias, prev, nomes };

test('ciclo: quantas vezes menstruei, mês passado, última, próxima, fértil, mais vezes, sintomas', () => {
  assert.match(respondeCiclo('quantas vezes eu menstruei esse ano?', C), /menstruou 12 vezes/);
  assert.match(respondeCiclo('quantas vezes menstruei mês passado?', C), /No mês passado você menstruou 1 vez: 15 nov/);
  assert.match(respondeCiclo('quando foi minha última menstruação?', C), /15 nov e durou 4 dias/);
  assert.match(respondeCiclo('quando vem minha próxima menstruação?', C), /14 dez.*daqui a 9 dias/);
  assert.match(respondeCiclo('quando é meu período fértil?', C), /25 nov a 1 dez/);
  assert.match(respondeCiclo('em que mês meu período fértil veio mais vezes?', C), /caiu mais vezes em|uma vez em cada mês/);
  assert.match(respondeCiclo('quantas vezes tive cólica mês passado?', C), /cólica em 2 dias/);
  assert.match(respondeCiclo('quais sintomas eu mais tive?', C), /Dor de cabeça: 1 dia/);
  assert.match(respondeCiclo('estou atrasada?', C), /Não\. A próxima está prevista para 14 dez/);
  assert.match(respondeCiclo('quantos dias dura meu ciclo?', C), /29 dias/);
  assert.match(respondeCiclo('quando vem minha menstruação?', { ...C, prev: { semMenstruar: true } }), /não menstruar é esperado/);
  assert.match(respondeCiclo('quando minha menstruação vai parar?', { ...C, prev: { ...C.prev, dur: 5, aberto: { ini: '2026-12-03' }, fimPrev: '2026-12-07', estat: { durMin: 4, durMax: 6 } } }), /dura 5 dias \(entre 4 e 6.*parar por volta de 7 dez/);
  assert.match(respondeCiclo('quantas vezes menstruei?', { ...C, ligado: false }), /desligado/);
  assert.equal(respondeCiclo('marcar ginecologista dia 10', C), null);
});

test('não sequestra perguntas gerais', () => {
  assert.equal(respondeFin('qual a conta de 2 mais 2?', F), null);
  assert.equal(respondeCiclo('qual o ciclo de vida de uma borboleta?', C), null);
  assert.equal(lancamentoDe('me lembra de pagar a luz dia 10', H), null);
});

test('"quero sair hoje e gastar 350": resposta sincera com as contas, o dia a dia e até quanto dá', async () => {
  const { simula } = await import('../js/fin-cerebro.js');
  const E = { base: 900, hoje: '2026-12-05', viverDia: 30, contas: [{ id: 'l', title: 'Conta de luz', date: '2026-12-08', valor: 180, finCat: 'luz' }, { id: 'c', title: 'Cabelo', date: '2026-12-10', valor: 60, finCat: 'beleza' }], entradas: [{ title: 'Salário', date: '2026-12-15', valor: 2600 }] };
  const ctx = { hoje: '2026-12-05', L: [], saldo: 900, base: 900, simula: (v) => simula(E, v) };
  assert.match(respondeFin('quero sair hoje e gastar 350', ctx), /^Pode sim.*R\$ 31,00 por dia/);
  const r = respondeFin('quero sair hoje e gastar 750', ctx);
  assert.match(r, /^Sinceramente: melhor não gastar R\$ 750,00 hoje/);
  assert.match(r, /Conta de luz \(R\$ 180,00, dia 8 dez\) ficaria sem dinheiro/);
  assert.match(r, /por dia até 15 dez para comer e pegar condução/);
  assert.match(r, /Se gastar até R\$ \d+,00, nada fica sem pagar/);
  assert.match(respondeFin('posso gastar 50?', ctx), /^Pode sim/);
  const ap = respondeFin('e se eu gastar 600 hoje?', ctx);
  assert.match(ap, /Cabelo \(R\$ 60,00, dia 10 dez\) teria que esperar/);
  assert.match(ap, /Sobrariam R\$ 12,00 por dia/);
  assert.match(respondeFin('dá pra comprar um tênis de 2000?', ctx), /não dá\. R\$ 2\.000,00 é mais do que você tem/);
  assert.equal(lancamentoDe('quero sair hoje e gastar 350', '2026-12-05'), null, 'não lança como gasto');
  assert.match(respondeFin('posso gastar 100?', { ...ctx, saldo: null, base: 0 }), /preciso saber quanto você tem/);
});
