import { test } from 'node:test';
import assert from 'node:assert/strict';
import { estatCiclo, periodos, aberto } from '../js/ciclo-calc.js';

const soma = (k, n) => { const d = new Date(`${k}T12:00`); d.setDate(d.getDate() + n); return d.toISOString().slice(0, 10); };
const faixa = (ini, n) => Array.from({ length: n }, (_, i) => soma(ini, i));

test('todo mês vem no dia 15 e para no dia 20: previsão certa, duração 6 dias, confiança alta', () => {
  const ds = ['2026-06-15', '2026-07-15', '2026-08-15', '2026-09-15', '2026-10-15', '2026-11-15'].flatMap((k) => faixa(k, 6));
  const e = estatCiclo({ diasMen: ds, hoje: '2026-12-01' });
  assert.equal(e.dur, 6);
  assert.ok(Math.abs(e.media - 30.5) <= 1);
  assert.ok(e.prox >= '2026-12-14' && e.prox <= '2026-12-16');
  assert.equal(e.confianca, 'alta');
  assert.ok(e.fertilDe < e.fertilAte && e.fertilDe > '2026-11-20' && e.fertilAte < '2026-12-10');
});

test('"parou hoje": menstruação de 1 dia que ela fechou conta; a que ainda está aberta não estraga a média', () => {
  const ds = [...faixa('2026-10-01', 4), ...faixa('2026-10-29', 4), '2026-11-26', '2026-11-27'];
  const ab = estatCiclo({ diasMen: ds, hoje: '2026-11-27' });
  assert.ok(ab.aberto, 'começou e ainda não disse que parou');
  assert.equal(ab.dur, 4, 'os 2 dias de agora não puxam a média para baixo');
  assert.equal(ab.fimPrev, '2026-11-29');
  const fech = estatCiclo({ diasMen: ds, fins: new Set(['2026-11-27']), hoje: '2026-11-27' });
  assert.equal(fech.aberto, null, 'disse que parou: fechou');
  assert.equal(fech.dur, 4, 'mediana de 4, 4, 2');
});

test('um mês fora da curva (estresse) não muda a previsão; o mais recente pesa mais', () => {
  const inis = ['2026-03-01', '2026-03-29', '2026-04-26', '2026-06-20', '2026-07-18', '2026-08-15'];
  const e = estatCiclo({ diasMen: inis.flatMap((k) => faixa(k, 5)), hoje: '2026-08-20' });
  assert.equal(e.media, 28, 'o ciclo de 55 dias ficou de fora');
});

test('dia marcado sozinho e esquecido há muito não conta como duração', () => {
  const p = periodos(['2026-10-01', '2026-10-02', '2026-10-03', '2026-10-30'], new Set(), '2026-11-20');
  assert.equal(p.length, 2);
  assert.equal(aberto(p, '2026-11-20'), null);
  const e = estatCiclo({ diasMen: ['2026-10-01', '2026-10-02', '2026-10-03', '2026-10-30'], hoje: '2026-11-20' });
  assert.equal(e.dur, 3);
});

test('sem dados suficientes: estimativa e faixa larga', () => {
  const e = estatCiclo({ diasMen: faixa('2026-11-20', 5), hoje: '2026-11-30' });
  assert.equal(e.confianca, 'estimativa');
  assert.equal(e.prox, '2026-12-18');
});

test('pílula do dia seguinte: ciclo fica fora da média, faixa de ±7 dias e sem período fértil', () => {
  const inis = ['2026-01-01', '2026-01-29', '2026-02-26', '2026-04-03', '2026-05-01'];
  const diasMen = inis.flatMap((k) => faixa(k, 5));
  const sem = estatCiclo({ diasMen, hoje: '2026-05-20' });
  const com = estatCiclo({ diasMen, hoje: '2026-05-20', pilulas: ['2026-03-05'] });
  assert.deepEqual(sem.ciclos, [28, 28, 36, 28]);
  assert.deepEqual(com.ciclos, [28, 28, 28]); assert.equal(com.media, 28);
  assert.equal(com.pilula, undefined);
  const agora = estatCiclo({ diasMen, hoje: '2026-05-20', pilulas: ['2026-05-15'] });
  assert.equal(agora.pilula, '2026-05-15');
  assert.equal(agora.proxDe, soma(agora.prox, -7));
  assert.equal(agora.proxAte, soma(agora.prox, 7));
  assert.equal(agora.fertilDe, null);
});
