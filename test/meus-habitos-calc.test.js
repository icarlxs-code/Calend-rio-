import { test } from 'node:test';
import assert from 'node:assert/strict';
import { marca, alterna, feitoEm, ofensiva, recorde, taxa, previstoEm, pendenteHoje, avisosHabitos, semanaDe } from '../js/meus-habitos-calc.js';

const soma = (k, n) => { const d = new Date(`${k}T12:00`); d.setDate(d.getDate() + n); return d.toISOString().slice(0, 10); };
const H = { id: 'h1', kind: 'meuHabito', nome: 'Ler 10 páginas', freq: 'diaria', meta: 1, desde: '2026-03-01', feitos: {} };

test('diário: ofensiva conta dias seguidos e hoje em aberto não quebra', () => {
  let h = H; for (const d of ['2026-03-02', '2026-03-03', '2026-03-04']) h = alterna(h, d);
  assert.equal(ofensiva(h, '2026-03-05').n, 3);
  h = alterna(h, '2026-03-05');
  assert.equal(ofensiva(h, '2026-03-05').n, 4);
  assert.equal(ofensiva(h, '2026-03-07').n, 0); // pulou o dia 6
  assert.equal(recorde(h, '2026-03-07'), 4);
});
test('meta diária: só conta quando bate a meta', () => {
  let h = { ...H, meta: 3 };
  h = marca(h, '2026-03-02'); h = marca(h, '2026-03-02');
  assert.equal(feitoEm(h, '2026-03-02'), false);
  h = marca(h, '2026-03-02');
  assert.equal(feitoEm(h, '2026-03-02'), true);
  h = marca(h, '2026-03-02'); // não passa da meta
  assert.equal(h.feitos['2026-03-02'], 3);
});
test('dias escolhidos: dias fora da escolha não quebram a ofensiva', () => {
  // 2026-03-02 é segunda; escolhidos: seg, qua, sex
  let h = { ...H, freq: 'dias', dias: [1, 3, 5] };
  assert.equal(previstoEm(h, '2026-03-03'), false);
  for (const d of ['2026-03-02', '2026-03-04', '2026-03-06']) h = alterna(h, d);
  assert.equal(ofensiva(h, '2026-03-08').n, 3);
  assert.equal(taxa(h, '2026-03-08', 7).pct, 100);
});
test('semanal: ofensiva em semanas com a meta de vezes', () => {
  let h = { ...H, freq: 'semanal', vezes: 2, desde: '2026-03-02' };
  for (const d of ['2026-03-02', '2026-03-04', '2026-03-10', '2026-03-12']) h = alterna(h, d);
  assert.equal(semanaDe('2026-03-08'), '2026-03-02');
  assert.equal(ofensiva(h, '2026-03-16').n, 2);
  assert.equal(pendenteHoje(h, '2026-03-13'), false); // meta da semana já batida
  assert.equal(pendenteHoje(h, '2026-03-16'), true);
});
test('avisos: sem o nome, só se ainda não marcou, e nada sem horário', () => {
  const agora = new Date('2026-03-02T00:00:00').getTime();
  const h = alterna({ ...H, hora: '20:00' }, '2026-03-02');
  const av = avisosHabitos([h], '2026-03-02', { nDias: 2, agora });
  assert.deepEqual(av.map((a) => a.id), ['hab-h1-2026-03-03']);
  for (const a of av) assert.match(a.title, /Ler 10 páginas/); // padrão: personalizado
  const disc = avisosHabitos([{ ...h, discreto: true }], '2026-03-02', { nDias: 2, agora, nome: 'Ana' });
  for (const a of disc) { assert.doesNotMatch(`${a.title} ${a.body}`, /ler|páginas/i); assert.match(a.title, /^✨ Ana, /); }
  assert.equal(avisosHabitos([H], '2026-03-02', { agora }).length, 0);
  assert.equal(avisosHabitos([{ ...H, hora: '20:00', pausado: true }], '2026-03-02', { agora }).length, 0);
});
test('histórico guarda no máximo ~1 ano', () => {
  let h = { ...H, feitos: { '2024-01-01': 1 } };
  h = alterna(h, '2026-03-02');
  assert.deepEqual(Object.keys(h.feitos), ['2026-03-02']);
  void soma;
});
