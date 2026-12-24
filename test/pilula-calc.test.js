import { test } from 'node:test';
import assert from 'node:assert/strict';
import { resumoPilulas, linhaPilula, entendePilula, respondePilula, cortaEfeito, EFEITOS } from '../js/pilula-calc.js';

const per = (ini, n = 5) => ({ ini, fim: ini, n });
const base = { hoje: '2026-12-24', media: 28, periodos: [per('2026-08-01'), per('2026-08-29'), per('2026-09-26'), per('2026-10-28'), per('2026-12-12')] };

test('conta no ano, em 12 meses e no ciclo, sem contar duas vezes o mesmo dia', () => {
  const R = resumoPilulas({ ...base, pilulas: [{ date: '2025-12-20' }, { date: '2026-01-05' }, { date: '2026-10-05', tipo: 'upa' }, { date: '2026-12-20' }, { date: '2026-12-20' }, { date: '2026-12-30' }] });
  assert.equal(R.ano, 3); assert.equal(R.doze, 3); assert.equal(R.ciclo, 1); assert.equal(R.desde, 4);
  assert.equal(R.porMes[0].length, 1); assert.equal(R.porMes[11].length, 1); assert.equal(R.nivel, 'trocar');
  assert.equal(resumoPilulas({ ...base }).nivel, 'zero');
  assert.equal(resumoPilulas({ ...base, pilulas: [{ date: '2026-10-05' }] }).nivel, 'ok');
  assert.equal(resumoPilulas({ ...base, pilulas: [{ date: '2026-10-05' }, { date: '2026-04-05' }] }).nivel, 'atencao');
});
test('mede quanto a menstruação mudou depois de cada uma e junta os sintomas da semana', () => {
  const R = resumoPilulas({ ...base, pilulas: [{ date: '2026-10-05' }], sintomas: [{ date: '2026-10-06', s: ['nausea', 'acne'] }, { date: '2026-10-20', s: ['cabeca'] }], sexo: [{ date: '2026-10-04', dentro: true }] });
  assert.equal(R.hist[0].mudou, 4); assert.deepEqual(R.hist[0].sint, ['nausea']); assert.equal(R.hist[0].esperou, 1); assert.equal(R.aberta, false);
});
test('cruza: relação depois da pílula, dois tipos, remédio que enfraquece, hormônio depois do ulipristal, faixa vencida', () => {
  const T = (o) => resumoPilulas({ ...base, ...o }).alertas.map((a) => a[2]).join(' | ');
  assert.match(T({ pilulas: [{ date: '2026-12-20' }], sexo: [{ date: '2026-12-22', protegido: false }] }), /relação depois da pílula/);
  assert.doesNotMatch(T({ pilulas: [{ date: '2026-12-20' }], sexo: [{ date: '2026-12-22', protegido: true }] }), /relação depois/);
  assert.match(T({ pilulas: [{ date: '2026-12-20' }, { date: '2026-12-22', tipo: 'upa' }] }), /Dois tipos/);
  assert.match(T({ pilulas: [{ date: '2026-12-22' }], remedios: ['Trileptal|oxcarbazepina', 'Dipirona|'] }), /Trileptal pode enfraquecer/);
  assert.match(T({ pilulas: [{ date: '2026-12-22', tipo: 'upa' }], metodo: { id: 'combinada', hormonal: true } }), /Espere 5 dias/);
  assert.match(T({ pilulas: [{ date: '2026-12-13' }], prox: { de: '2026-12-15', ate: '2026-12-20' } }), /Passou da faixa/);
  assert.ok(!cortaEfeito('Amoxicilina') && cortaEfeito('Erva-de-São-João'.replace(/-/g, ' ')) && cortaEfeito('Rifampicina'));
});
test('linha do tempo: marca o que passou, o agora e o que vem', () => {
  const L = linhaPilula({ date: '2026-12-20' }, { hoje: '2026-12-24', prox: { de: '2027-01-02', ate: '2027-01-16' } });
  assert.deepEqual(L.map((x) => x.s), ['foi', 'foi', 'agora', 'vem', 'vem']); assert.equal(L[4].de, '2027-01-17');
});
test('assistente: entende anotar, limite, contagem, efeitos e continuação', () => {
  const e = (q, o) => entendePilula(q, '2026-12-24', o), k = (q, o) => e(q, o)?.k;
  assert.deepEqual(e('tomei a pílula do dia seguinte ontem'), { k: 'anotar', date: '2026-12-23', tipo: 'lng' });
  assert.equal(e('tomei a diad dia 28').date, '2026-11-28'); assert.equal(e('tomei ulipristal hoje').tipo, 'upa'); assert.equal(e('tomei a pílula do dia seguinte há 3 dias').date, '2026-12-21');
  assert.equal(e('tomei a diad dia 5 de março').date, '2026-03-05');
  assert.equal(k('quantas pílulas do dia seguinte ainda posso tomar no ano?'), 'limite'); assert.equal(k('qual o máximo de pílula do dia seguinte por ano'), 'limite');
  assert.equal(k('quantas pílulas do dia seguinte já tomei esse ano?'), 'conta'); assert.equal(k('já tomei a pílula do dia seguinte 3 vezes, faz mal?'), 'mal');
  assert.equal(k('quais os colaterais da pílula do dia seguinte?'), 'efeitos'); assert.equal(k('vomitei a pílula do dia seguinte'), 'vomito'); assert.equal(k('antibiótico corta a pílula do dia seguinte?'), 'corta');
  assert.equal(k('a pílula do dia seguinte atrasa a menstruação?'), 'menstruacao'); assert.equal(k('a pílula do dia seguinte funciona mesmo?'), 'chance');
  assert.equal(k('faz mal?'), undefined); assert.equal(k('faz mal?', { recente: true }), 'mal');
  for (const q of ['tomei a pílula', 'tomei meu remédio', 'me lembra no dia seguinte de pagar', 'me lembra de comprar a pílula do dia seguinte', 'não tomei a pílula hoje']) assert.equal(e(q), null, q);
  assert.notEqual(k('não tomei a pílula do dia seguinte'), 'anotar');
});
test('as respostas nunca inventam um limite e trazem os números dela', () => {
  const R = resumoPilulas({ ...base, pilulas: [{ date: '2026-03-05' }, { date: '2026-10-05' }, { date: '2026-12-20' }] });
  const l = respondePilula({ k: 'limite' }, R);
  assert.match(l, /Não existe um número máximo/); assert.match(l, /3 vezes/); assert.doesNotMatch(l, /pode tomar mais \d/);
  assert.match(respondePilula({ k: 'conta' }, R), /Falando sério/); assert.doesNotMatch(respondePilula({ k: 'conta' }, R, { curto: true }), /Falando sério/);
  assert.match(respondePilula({ k: 'conta' }, resumoPilulas(base)), /ainda não anotou/);
  for (const k of ['anotado', 'limite', 'conta', 'efeitos', 'mal', 'vomito', 'aborto', 'corta', 'menstruacao', 'chance', 'geral']) { const t = respondePilula({ k, date: '2026-12-20' }, R); assert.ok(t.length > 60 && !/undefined|null|NaN|\[object/.test(t), k); }
  assert.ok(EFEITOS.lng.every((x) => x[1] > 0));
});
