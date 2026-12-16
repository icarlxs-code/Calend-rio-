import { test } from 'node:test';
import assert from 'node:assert/strict';
import { entende, escolhe } from '../js/ja-paguei.js';
import { valeGuardar } from '../js/intencao.js';
const A = [{ tipo: 'out', title: 'Parcela da moto', date: '2026-11-14', valor: 920 }, { tipo: 'out', title: 'Conta de luz', date: '2026-12-19', valor: 142.3 }];
test('mas eu já paguei usa a conta que o assistente acabou de mostrar', () => {
  const j = entende('Mas eu já paguei'); assert.deepEqual([j.tipo, j.alvo], ['out', '']);
  assert.equal(escolhe(j, A, 'Este ano você tem 1 conta: • Parcela da moto: R$ 920,00 · atrasada desde 14 nov')[0].title, 'Parcela da moto');
});
test('já paguei a luz com nome; pergunta e lançamento não marcam', () => {
  assert.equal(escolhe(entende('já paguei a conta de luz'), A, '')[0].title, 'Conta de luz');
  assert.equal(entende('já paguei a luz?'), null);
  assert.equal(entende('paguei 50 no mercado'), null);
});
test('conversa nunca vira "Onde eu guardo isso?"', () => {
  for (const q of ['Mas eu já paguei', 'ok', 'obrigado', 'não', 'isso mesmo', 'tá errado isso']) assert.equal(valeGuardar(q), false, q);
  for (const q of ['comprar pão', 'dentista amanhã', 'me lembra de ligar pra mãe']) assert.equal(valeGuardar(q), true, q);
});
test('duas contas citadas: pergunta qual', () => {
  assert.ok(escolhe(entende('mas eu já paguei'), A, 'Parcela da moto ... Conta de luz').qual);
});
