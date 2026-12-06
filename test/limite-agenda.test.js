import { test } from 'node:test';
import assert from 'node:assert/strict';
import { MAX, ativoEv, ativosEv, semAvisoEv, podeCriarEv } from '../js/limite.js';

const hoje = '2027-02-10';
const ev = (i, extra = {}) => ({ id: `e${i}`, date: '2027-02-12', status: 'a_fazer', createdAt: i, ...extra });

test('agenda de trabalho: mesmo limite do Pessoal no plano grátis', () => {
  const L = Array.from({ length: MAX }, (_, i) => ev(i));
  assert.equal(podeCriarEv(L, ev(99), hoje, true), false);
  assert.equal(podeCriarEv(L, ev(99), hoje, false), true);
  assert.equal(podeCriarEv(L, ev(99, { status: 'feito' }), hoje, true), true);
  assert.equal(podeCriarEv(L, { ...L[0], title: 'editado' }, hoje, true), true); // editar um que já ocupa vaga
});
test('série repetida conta 1; concluído e passado não contam', () => {
  const L = [ev(1, { seriesId: 's' }), ev(2, { seriesId: 's', date: '2027-02-19' }), ev(3, { status: 'feito' }), ev(4, { date: '2027-01-01' })];
  assert.equal(ativosEv(L, hoje).length, 1);
  assert.equal(ativoEv(ev(5, { date: '2027-01-01', status: 'pendente' }), hoje), true);
});
test('o que passa do limite fica sem aviso (os mais novos), nada é apagado', () => {
  const L = Array.from({ length: MAX + 2 }, (_, i) => ev(i));
  const m = semAvisoEv(L, hoje, true);
  assert.deepEqual([...m].sort(), [`e${MAX}`, `e${MAX + 1}`].sort());
  assert.equal(semAvisoEv(L, hoje, false).size, 0);
});
