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

import { MOTIVOS, motivosRecentes, avisosLevar } from '../js/remedios-calc.js';
const ROT = { workStart: '08:00', workEnd: '18:00', daysOff: [0, 6], dayHours: {} };
test('dose esquecida: 2 h depois pergunta o que aconteceu (sem o nome do remédio)', () => {
  const r = { ...R, discreto: true, hist: [] };
  const L = avisosRemedios([r], '2026-03-02', { nDias: 1, agora: new Date('2026-03-02T00:00:00').getTime() });
  const oq = L.find((a) => a.id === 'rem-r1-2026-03-02-14:00-oq');
  assert.ok(oq); assert.match(oq.title, /aconteceu alguma coisa/); assert.match(oq.body, /14:00/);
  assert.doesNotMatch(oq.title + oq.body, /Losartana/);
  assert.equal(oq.url, './#/remedios/dose/r1/2026-03-02/1400');
  assert.equal(oq.at - new Date('2026-03-02T14:00:00').getTime(), 2 * 3600e3);
  // remédio de 4 em 4 h não ganha a terceira pergunta (a próxima dose já vem logo)
  assert.equal(avisosRemedios([{ ...r, intervaloH: 4 }], '2026-03-02', { nDias: 1, agora: 0 }).filter((a) => /-oq$/.test(a.id)).length, 0);
});
test('o motivo fica no histórico e é contado', () => {
  let r = marca(R, '2026-03-01', '14:00', 'pulei', 1, 'longe');
  r = marca(r, '2026-03-02', '14:00', 'pulei', 2, 'esqueci');
  r = marca(r, '2026-03-02', '22:00', 'pulei', 3, 'inventado');
  assert.equal(r.hist.find((x) => x.d === '2026-03-01').m, 'longe');
  assert.equal(r.hist.find((x) => x.h === '22:00').m, undefined);
  assert.deepEqual(motivosRecentes(r, '2026-03-02'), { longe: 1, esqueci: 1 });
  assert.ok(MOTIVOS.length >= 6);
});
test('leva na bolsa: dia de trabalho com dose no expediente avisa antes de sair; folga não', () => {
  // 02/03/2026 é segunda; 07/03 é sábado
  const seg = avisosLevar([R], '2026-03-02', ROT, { nDias: 1, agora: 0 });
  assert.equal(seg.length, 1); assert.match(seg[0].body, /14:00/); assert.match(seg[0].title, /leva o remédio/);
  assert.equal(new Date(seg[0].at).getHours() * 60 + new Date(seg[0].at).getMinutes(), 7 * 60 + 20); // 40 min antes das 8h
  assert.equal(avisosLevar([R], '2026-03-07', ROT, { nDias: 1, agora: 0 }).length, 0);
  // dose só às 06:00 e 22:00 (fora do expediente): não precisa levar
  assert.equal(avisosLevar([{ ...R, intervaloH: 16, inicio: '06:00' }], '2026-03-02', ROT, { nDias: 1, agora: 0 }).length, 0);
  // desligado no remédio
  assert.equal(avisosLevar([{ ...R, levar: false }], '2026-03-02', ROT, { nDias: 1, agora: 0 }).length, 0);
  // quem disse "não estava comigo" recebe o lembrete disso
  const r2 = marca(R, '2026-02-27', '14:00', 'pulei', 1, 'longe');
  assert.match(avisosLevar([r2], '2026-03-02', ROT, { nDias: 1, agora: 0 })[0].body, /ficou em casa/);
  // expediente próprio do dia (sábado até 13h) conta
  const sab = avisosLevar([{ ...R, intervaloH: 12, inicio: '00:00' }], '2026-03-07', { ...ROT, daysOff: [0], dayHours: { 6: { start: '08:00', end: '13:00' } } }, { nDias: 1, agora: 0 });
  assert.equal(sab.length, 1); assert.match(sab[0].body, /12:00/);
});
import { ehAnticoncepcional } from '../js/remedios-calc.js';
test('reconhece pílula anticoncepcional (para não avisar 2 vezes com o Meu ciclo)', () => {
  assert.equal(ehAnticoncepcional({ nome: 'Yasmin' }), true);
  assert.equal(ehAnticoncepcional({ nome: 'Selene' }), true);
  assert.equal(ehAnticoncepcional({ nome: 'Genérico', info: { principio: 'Drospirenona + etinilestradiol' } }), true);
  assert.equal(ehAnticoncepcional({ nome: 'Losartana' }), false);
  assert.equal(ehAnticoncepcional({ nome: 'Pílula do dia seguinte' }), false);
});
test('a pergunta "aconteceu alguma coisa?" não chega de madrugada', () => {
  const L = avisosRemedios([{ ...R, intervaloH: 8, inicio: '06:00' }], '2026-03-02', { nDias: 1, agora: 0, dorme: '22:30', acorda: '06:30' });
  assert.ok(L.some((a) => a.id.endsWith('06:00-oq')));
  assert.ok(L.some((a) => a.id.endsWith('14:00-oq')));
  assert.ok(!L.some((a) => a.id.endsWith('22:00-oq'))); // seria à meia-noite
});
