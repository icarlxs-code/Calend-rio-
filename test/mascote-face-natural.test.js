import test from 'node:test';
import assert from 'node:assert/strict';
import { bocaPosada } from '../js/lembra/atuacao.js';
import { faceNatural } from '../js/lembra/face-natural.js';

test('repouso varia de sereno a um sorriso discreto sem prender uma boca aberta', () => {
  const neutral = faceNatural({ mood: 'feliz' });
  const relaxed = faceNatural({ mood: 'calmo' });
  assert.equal(neutral.boca[0], 0);
  assert.ok(neutral.boca[2] > relaxed.boca[2] && neutral.boca[2] < .2);
  assert.equal(neutral.lingua, 0);
});

test('pensativo segue o olhar com assimetria discreta; entusiasmo conserva o sorriso', () => {
  const left = faceNatural({ mouth: 'canto', gaze: -16 });
  const right = faceNatural({ mouth: 'canto', gaze: 16 });
  assert.equal(left.boca[0], 0);
  assert.equal(left.boca[2], right.boca[2]);
  assert.ok(left.bocaNatural[0] < 0 && right.bocaNatural[0] > 0);
  const smile = faceNatural({ mood: 'comemora', mouth: 'riso' });
  assert.equal(smile.boca[0], 1);
  assert.equal(smile.lingua, 1);
  assert.equal(smile.boca[2], 1);
  assert.deepEqual(faceNatural({ mood: 'feliz', mouth: 'riso' }).boca, smile.boca);
});

test('visemes e coarticulação não são modificados durante a fala', () => {
  for (const mouth of ['fechada', 'a', 'e', 'o', 'oo']) {
    for (const elapsed of [0, .013, .032, .07]) {
      const opts = { mouth, previous: 'riso', gaze: 21, elapsed, voice: true, scale: .9 };
      const { bocaNatural, ...pose } = faceNatural(opts);
      assert.deepEqual(bocaNatural, [0, 0]);
      assert.deepEqual(pose, bocaPosada(mouth, 'riso', elapsed, .9, true));
    }
  }
});

test('retorno após a última sílaba transita para a expressão natural', () => {
  const options = { mouth: 'fechada', previous: 'a', voiceTransition: true, mood: 'calmo' };
  assert.equal(faceNatural({ ...options, elapsed: 0 }).boca[0], .78);
  assert.equal(faceNatural({ ...options, elapsed: .032 }).boca[2], .46);
  assert.ok(Math.abs(faceNatural({ ...options, elapsed: .13 }).boca[2] - .025) < 1e-12);
});

test('sorriso voluntário não é retirado com movimento reduzido', () => {
  assert.equal(faceNatural({ mouth: 'riso', previous: 'fechada', elapsed: 0, reduced: true }).boca[0], 1);
});


test('a ondulação de nervoso não invade o formato de fala', () => {
  const opts = { mouth: 'fechada', mood: 'nervoso', style: 'onda' };
  assert.equal(faceNatural(opts).bocaNatural[1], 1);
  assert.equal(faceNatural({ ...opts, voice: true }).bocaNatural[1], 0);
});
