import { test } from 'node:test';
import assert from 'node:assert/strict';
import { horarios, ativoEm, dosesDoDia, reposicao, rotuloFreq, espacoH, avisosRemedios } from '../js/remedios-calc.js';

const B = { id: 'r1', nome: 'X', intervaloH: 8, inicio: '06:00', desde: '2026-03-02', estoque: 12, porDose: 1, avisarDias: 5, hist: [] };

test('remédio antigo (sem freq nem horas) continua igual', () => {
  assert.deepEqual(horarios(B), ['06:00', '14:00', '22:00']);
  for (const d of ['2026-03-02', '2026-03-03', '2026-04-10']) assert.equal(ativoEm(B, d), true);
  assert.equal(rotuloFreq(B), 'Todo dia');
  assert.equal(espacoH(B), 8);
  assert.equal(reposicao(B, '2026-03-02').diasRestam, 4);
});
test('dia sim, dia não e a cada X dias contam a partir do início', () => {
  const alt = { ...B, freq: { tipo: 'alternado' } };
  assert.deepEqual(['2026-03-02', '2026-03-03', '2026-03-04', '2026-03-05'].map((d) => ativoEm(alt, d)), [true, false, true, false]);
  const c3 = { ...B, freq: { tipo: 'cadaX', cada: 3, ref: '2026-03-10' } };
  assert.deepEqual(['2026-03-10', '2026-03-11', '2026-03-12', '2026-03-13', '2026-03-07'].map((d) => ativoEm(c3, d)), [true, false, false, true, true]);
  assert.equal(rotuloFreq(c3), 'A cada 3 dias');
  assert.equal(dosesDoDia(c3, '2026-03-11').length, 0);
});
test('dias da semana escolhidos (2 vezes na semana)', () => {
  const s = { ...B, freq: { tipo: 'semana', dias: [1, 4] } }; // seg e qui
  assert.equal(ativoEm(s, '2026-03-02'), true); // segunda
  assert.equal(ativoEm(s, '2026-03-03'), false);
  assert.equal(ativoEm(s, '2026-03-05'), true); // quinta
  assert.equal(rotuloFreq(s), 'Seg e qui');
});
test('horários livres, mais de um por dia, ordenados e sem repetir', () => {
  const l = { ...B, horas: ['20:15', '07:40', '07:40', '13:00'] };
  assert.deepEqual(horarios(l), ['07:40', '13:00', '20:15']);
  assert.equal(dosesDoDia(l, '2026-03-02').length, 3);
  assert.equal(horarios({ ...B, horas: [] }).length, 3); // vazio volta ao intervalo
  assert.equal(espacoH({ horas: ['08:00', '20:00'] }), 12);
});
test('estoque dura mais quando não toma todo dia', () => {
  const s = { ...B, intervaloH: 24, freq: { tipo: 'semana', dias: [1, 4] } };
  assert.equal(reposicao(s, '2026-03-02').diasRestam, 42); // 12 doses, 2 por semana
  assert.equal(reposicao({ ...B, intervaloH: 24, freq: { tipo: 'alternado' } }, '2026-03-02').diasRestam, 24);
});
test('avisos só nos dias em que toma', () => {
  const s = { ...B, intervaloH: 24, freq: { tipo: 'semana', dias: [1] } };
  const agora = new Date('2026-03-02T00:30:00').getTime();
  const a = avisosRemedios([s], '2026-03-02', { agora, nDias: 3 });
  assert.ok(a.length > 0 && a.every((x) => x.id.includes('2026-03-02') || x.id.includes('repor')));
});
