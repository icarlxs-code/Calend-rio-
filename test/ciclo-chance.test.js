import { test } from 'node:test';
import assert from 'node:assert/strict';
import { chance, chancePorDia, chanceComHormonio, diasMenstruacao, diasOvulacao, faixa, fatorMetodo, nivel, pct, prazoPilula, quandoTestar, FATOR, TETO } from '../js/ciclo-chance.js';
import { estatCiclo, acertaFins } from '../js/ciclo-calc.js';

const soma = (k, n) => { const d = new Date(`${k}T12:00`); d.setDate(d.getDate() + n); return d.toISOString().slice(0, 10); };
const faixaD = (ini, n) => Array.from({ length: n }, (_, i) => soma(ini, i));
// ciclo regular de 28 dias começando em 1/11: próxima 29/11, ovulação perto de 15/11
const C = { ini: '2026-11-01', prox: '2026-11-29', dp: 1 };
const dentro = (date) => ({ date, protegido: false, dentro: true });
const p = (atos, o = {}, c = {}) => chance({ ...C, ...c }, [].concat(atos), o).p;

test('os pesos dos dias da ovulação somam 1 e o mais provável é 14 dias antes da próxima', () => {
  const L = diasOvulacao(C);
  assert.ok(Math.abs(L.reduce((t, x) => t + x.p, 0) - 1) < 1e-9);
  assert.equal(L.reduce((a, b) => (b.p > a.p ? b : a)).k, '2026-11-15');
});

test('dentro, no fértil: alta; depois que o fértil passou: baixa; no dia da menstruação: quase nenhuma', () => {
  const fertil = p(dentro('2026-11-14')), passou = p(dentro('2026-11-21')), menst = p(dentro('2026-11-02'));
  assert.ok(fertil > 0.15 && fertil <= 0.33, `fértil ${fertil}`);
  assert.ok(chance(C, [dentro('2026-11-14')]).ate >= 0.31, 'no melhor cenário chega perto do máximo');
  assert.ok(passou < 0.03, `passou ${passou}`);
  assert.ok(menst < 0.02, `menstruada ${menst}`);
  assert.equal(nivel(fertil).k, 'alta');
});

test('como foi muda a conta: dentro > fora > camisinha, e nenhum é zero', () => {
  const d = '2026-11-14', a = p(dentro(d)), f = p({ date: d, protegido: false, dentro: false }), c = p({ date: d, protegido: true });
  assert.ok(a > f && f > c && c > 0);
  assert.ok(FATOR.fora > 0.1 && FATOR.fora < 0.15 && FATOR.camisinha < 0.1);
  assert.equal(p({ date: d, protegido: false }), a, 'não sabe se foi dentro: conta como se fosse');
});

test('várias relações somam, mas nunca passam do máximo de um ciclo', () => {
  const uma = p(dentro('2026-11-13')), tres = p([dentro('2026-11-11'), dentro('2026-11-13'), dentro('2026-11-15')]);
  assert.ok(tres > uma && tres <= TETO);
});

test('ciclo que varia muito: a chance fora do fértil sobe (ninguém sabe o dia certo)', () => {
  assert.ok(p(dentro('2026-11-20'), {}, { dp: 6 }) > p(dentro('2026-11-20'), {}, { dp: 1 }) * 2);
});

test('pílula do dia seguinte: longe da ovulação ajuda muito, em cima dela quase nada, e quanto antes melhor', () => {
  const longe = dentro('2026-11-11'), perto = dentro('2026-11-15');
  const com = (a, n, tipo) => p(a, {}, { pilulas: [{ date: soma(a.date, n), tipo }] }) / p(a);
  assert.ok(com(longe, 0) < 0.35, `longe ${com(longe, 0)}`);
  assert.ok(com(perto, 0) > 0.6, `em cima ${com(perto, 0)}`);
  assert.ok(com(dentro('2026-11-10'), 0) < com(dentro('2026-11-10'), 3));
  assert.ok(com(perto, 0, 'upa') < com(perto, 0), 'ulipristal age mais perto da ovulação');
});

test('pílula não protege a relação que vem depois dela: a ovulação pode só ter sido adiada', () => {
  const depois = dentro('2026-11-20'), c = { pilulas: [{ date: '2026-11-10' }] };
  assert.ok(p(depois, {}, c) > p(depois) * 2);
});

test('teste negativo baixa a chance, e baixa mais quanto mais tarde; atraso aumenta', () => {
  const a = dentro('2026-11-14'), h = '2026-12-02', atraso = p(a, { hoje: h });
  assert.ok(atraso > p(a));
  const cedo = p(a, { hoje: h, testes: [{ date: '2026-11-22', teste: 'neg' }] }), tarde = p(a, { hoje: h, testes: [{ date: h, teste: 'neg' }] });
  assert.ok(tarde < cedo && tarde < atraso * 0.5);
  const neg = (d) => p(a, { hoje: d, testes: [{ date: d, teste: 'neg' }] });
  assert.ok(neg('2026-11-30') > neg('2026-12-05') && neg('2026-12-05') > neg('2026-12-12') - 1e-9, 'negativo mais tarde vale mais');
  assert.ok(Math.abs(p(a, { hoje: '2026-11-16' }) - p(a)) < 0.01, 'antes da data prevista, nada muda');
});

test('menstruação dia por dia: com a pílula a faixa abre; se já passou, só sobram os dias que faltam', () => {
  const sem = faixa(diasMenstruacao(C)), com = faixa(diasMenstruacao({ ...C, pilula: true }));
  const tam = (f) => (new Date(f.ate) - new Date(f.de)) / 864e5;
  assert.ok(tam(com) > tam(sem) + 3);
  assert.ok(sem.de <= '2026-11-29' && sem.ate >= '2026-11-29');
  assert.ok(diasMenstruacao({ ...C, hoje: '2026-12-01' }).every((x) => x.k >= '2026-12-01'));
});

test('ciclo dia a dia: sobe até a ovulação e some depois', () => {
  const L = chancePorDia(C, C.ini, '2026-11-28'), pico = L.reduce((a, b) => (b.p > a.p ? b : a));
  assert.ok(pico.k >= '2026-11-13' && pico.k <= '2026-11-15');
  assert.ok(L[L.length - 1].p < 0.01 && pico.p < 0.34);
});

test('clara de ovo puxa a ovulação para perto do dia em que apareceu', () => {
  const pico = (c) => diasOvulacao({ ...C, dp: 5, claras: c }).reduce((a, b) => (b.p > a.p ? b : a)).k;
  assert.ok(pico(['2026-11-18', '2026-11-19']) > pico([]));
});

test('método: DIU e pílula deixam quase nada; chip e amamentando não dá para calcular; esqueceu a pílula sobe', () => {
  assert.equal(fatorMetodo('nenhum'), 1); assert.equal(fatorMetodo('chip'), null); assert.equal(fatorMetodo('amamentando'), null);
  assert.ok(fatorMetodo('cobre') < 0.01);
  const a = [dentro('2026-11-14')], f = fatorMetodo('combinada');
  assert.ok(chanceComHormonio({ atos: a, fMetodo: f }).p < 0.01);
  assert.ok(chanceComHormonio({ atos: a, fMetodo: f, esqueceu: true }).p > 0.03);
});

test('prazos: 3 dias, 5 dias e quando testar', () => {
  assert.deepEqual(prazoPilula('2026-11-14', '2026-11-18'), { dias: 4, lngAte: '2026-11-17', upaAte: '2026-11-19', lng: false, upa: true });
  assert.deepEqual(quandoTestar('2026-11-14', '2026-11-29'), { cedo: '2026-11-30', certeza: '2026-12-05' });
  assert.equal(quandoTestar('2026-11-27', '2026-11-29').cedo, '2026-12-11', 'relação no fim do ciclo: espera 14 dias');
  assert.equal(pct(0.004), 'menos de 1%'); assert.equal(pct(0.274), '27%');
});

test('marcou de 1 a 5 e corrigiu para 1 a 4: a menstruação continua fechada, agora com 4 dias', () => {
  const antes = faixaD('2026-12-01', 5), depois = faixaD('2026-12-01', 4), hoje = '2026-12-05';
  const f = acertaFins({ marcados: depois, fins: new Set(), tirados: ['2026-12-05'], hoje });
  assert.deepEqual(f, { por: ['2026-12-04'], tirar: [] });
  assert.equal(estatCiclo({ diasMen: antes, fins: new Set(['2026-12-05']), hoje }).dur, 5);
  const e = estatCiclo({ diasMen: depois, fins: new Set(f.por), hoje });
  assert.equal(e.aberto, null); assert.equal(e.dur, 4); assert.equal(e.durUlt, 4);
  // com um mês anterior de 5 dias, a correção também aparece
  assert.equal(estatCiclo({ diasMen: [...faixaD('2026-11-03', 5), ...depois], fins: new Set(f.por), hoje }).dur, 4);
});

test('aumentou um período que já tinha acabado: o "parou" anda para o novo último dia', () => {
  assert.deepEqual(acertaFins({ marcados: faixaD('2026-12-01', 6), fins: new Set(['2026-12-04']), hoje: '2026-12-10' }), { por: ['2026-12-06'], tirar: ['2026-12-04'] });
  assert.deepEqual(acertaFins({ marcados: faixaD('2026-12-01', 3), fins: new Set(), hoje: '2026-12-03' }), { por: [], tirar: [] }, 'ainda descendo: fica aberta');
});

test('assistente: responde a chance de gravidez e a data depois da pílula do dia seguinte', async () => {
  const { respondeCiclo } = await import('../js/dados-ia.js');
  const prev = { prox: '2026-12-29', proxDe: '2026-12-22', proxAte: '2027-01-05', pilula: '2026-12-10', fertilDe: null };
  const ctx = { hoje: '2026-12-15', ligado: true, inicios: ['2026-12-01'], dias: [], prev, nomes: {}, chance: () => 'CHANCE' };
  for (const q of ['qual a chance de eu engravidar?', 'será que posso estar grávida?', 'qual o risco de gravidez?', 'posso engravidar hoje?']) assert.equal(respondeCiclo(q, ctx), 'CHANCE', q);
  assert.equal(respondeCiclo('quantos dias faltam pro aniversário da minha amiga grávida?', { ...ctx }), null);
  assert.match(respondeCiclo('quando vem minha próxima menstruação?', ctx), /22.*(e|a) .*(5|05)/);
  assert.match(respondeCiclo('quando é meu período fértil?', ctx), /pílula do dia seguinte/);
});
