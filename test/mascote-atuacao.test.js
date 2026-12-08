import test from 'node:test';
import assert from 'node:assert/strict';
import { BOCAS, bocaPosada, olhosDoRig, inerciaDoRosto } from '../js/lembra/atuacao.js';
test('a fala mantém os quatro fonemas da trilha, sem boca aleatória', () => {
  const formas = ['fechada', 'e', 'a', 'o'].map((m) => bocaPosada(m, null, 0, 1, true));
  assert.equal(new Set(formas.map(({ boca }) => boca.join(','))).size, 4);
  assert.equal(formas[0].boca[0], 0);
  assert.ok(formas[1].boca[1] > formas[2].boca[1]);
  assert.ok(formas[3].boca[3] > .85);
});
test('transição entre visemas assenta antes do próximo quadro de 50 ms', () => {
  const b = (t) => bocaPosada('a', 'fechada', t, 1, true).boca[0];
  assert.equal(b(0), 0);
  assert.ok(b(.015) > 0 && b(.015) < b(.033));
  assert.equal(b(.033), b(.05));
});
test('cada pálpebra e sobrancelha conserva o próprio sinal do ator', () => {
  const s = Object.fromEntries(Object.entries({ lid: .22, wL: .8, wR: 0, happy: .0, pz: .85, bY: -12, bYr: 6, bL: 19, bR: -4 }).map(([k, v]) => [k, { v }]));
  const p = olhosDoRig(s);
  assert.deepEqual(p.palpebra, [1, .22]);
  assert.deepEqual([p.sob[0], p.sob[2]], [-12, 6]);
  assert.ok(p.sob[1] > 0 && p.sob[3] < 0);
  assert.equal(p.pupScale, .85);
});
test('formas finitas e instantâneas quando a pessoa reduz movimento', () => {
  for (const nome of BOCAS) {
    const a = bocaPosada(nome, 'grito', 0, 1.25, false, true);
    assert.deepEqual(a, bocaPosada(nome, null, 1, 1, false, true));
    assert.ok(a.boca.every(Number.isFinite));
  }
  assert.deepEqual(inerciaDoRosto({ giroVel: 90, yVel: 930, reduzido: true }), [0, 0]);
});
