import { test } from 'node:test';
import assert from 'node:assert/strict';
import { horarios, dosesDoDia, marca, aderencia, reposicao, avisosRemedios, ativoEm } from '../js/remedios-calc.js';

const R = { id: 'r1', kind: 'remedio', nome: 'Losartana', dose: '50 mg', intervaloH: 8, inicio: '06:00', desde: '2026-03-01', estoque: 10, porDose: 1, avisarDias: 5, hist: [] };

test('horários pelo intervalo', () => {
  assert.deepEqual(horarios(R), ['06:00', '14:00', '22:00']);
  assert.deepEqual(horarios({ intervaloH: 24, inicio: '21:30' }), ['21:30']);
  assert.deepEqual(horarios({ intervaloH: 12, inicio: '20:00' }), ['08:00', '20:00']);
});
test('tomei/pulei com histórico e estoque', () => {
  let r = marca(R, '2026-03-01', '06:00', 'tomei');
  assert.equal(r.estoque, 9);
  r = marca(r, '2026-03-01', '14:00', 'pulei');
  assert.equal(r.estoque, 9);
  assert.deepEqual(dosesDoDia(r, '2026-03-01').map((x) => x.s), ['tomei', 'pulei', null]);
  r = marca(r, '2026-03-01', '06:00', null);
  assert.equal(r.estoque, 10);
  assert.equal(r.hist.length, 1);
});
test('aderência: tomadas sobre previstas, sem contar dose que ainda não chegou', () => {
  let r = { ...R, estoque: '' };
  for (const h of ['06:00', '14:00', '22:00']) r = marca(r, '2026-03-01', h, 'tomei');
  r = marca(r, '2026-03-02', '06:00', 'pulei');
  const a = aderencia(r, '2026-03-02', 2, '10:00');
  assert.equal(a.previstas, 4); assert.equal(a.tomadas, 3); assert.equal(a.puladas, 1); assert.equal(a.pct, 75);
});
test('reposição: 10 unidades a 3 por dia = 3 dias, pede para repor', () => {
  const rp = reposicao(R, '2026-03-02');
  assert.equal(rp.diasRestam, 3); assert.equal(rp.repor, true);
  assert.equal(reposicao({ ...R, estoque: 90 }, '2026-03-02').repor, false);
  assert.equal(reposicao({ ...R, estoque: '' }, '2026-03-02'), null);
  // tratamento de 3 dias que já está coberto pelo estoque: não precisa repor
  assert.equal(reposicao({ ...R, dias: 3, desde: '2026-03-02' }, '2026-03-02').repor, false);
});
test('tratamento com duração termina', () => {
  const r = { ...R, dias: 7 };
  assert.ok(ativoEm(r, '2026-03-07')); assert.ok(!ativoEm(r, '2026-03-08')); assert.ok(!ativoEm({ ...R, pausado: true }, '2026-03-02'));
});
test('avisos: nunca dizem o nome, e não lembram dose já marcada', () => {
  const agora = new Date('2026-03-02T00:00:00').getTime();
  const r = marca(R, '2026-03-02', '06:00', 'tomei');
  const av = avisosRemedios([r], '2026-03-02', { nDias: 1, agora });
  assert.ok(!av.some((a) => a.id === 'rem-r1-2026-03-02-06:00'));
  assert.ok(av.some((a) => a.id === 'rem-r1-2026-03-02-14:00'));
  assert.ok(av.some((a) => a.id.startsWith('rem-repor-')));
  for (const a of av) assert.doesNotMatch(`${a.title} ${a.body}`, /losartana|50 mg/i);
  const pes = avisosRemedios([{ ...R, discreto: false }], '2026-03-02', { nDias: 1, agora, nome: 'Bia' });
  assert.match(pes[0].title, /Bia, hora de tomar Losartana/); assert.match(pes[0].body, /50 mg/);
  assert.match(avisosRemedios([R], '2026-03-02', { nDias: 1, agora, nome: 'Bia' })[0].title, /^💊 Bia, hora do seu remédio$/);
  assert.equal(avisosRemedios([{ ...R, lembrar: false }], '2026-03-02', { agora }).length, 0);
});
