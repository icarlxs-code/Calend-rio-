import { test } from 'node:test';
import assert from 'node:assert/strict';
import { idNum, ehNativo, semCompras, semCiclo } from '../js/nativo.js';

test('ids de texto viram inteiros positivos de 32 bits, sempre iguais', () => {
  const a = idNum('r_ev1_15_202612091400_u1');
  assert.equal(a, idNum('r_ev1_15_202612091400_u1'));
  assert.ok(Number.isInteger(a) && a > 0 && a < 2 ** 31);
  assert.notEqual(a, idNum('r_ev1_15_202612091400_u2'));
  const ids = new Set(Array.from({ length: 2000 }, (_, i) => idNum(`d_morning_2026-12-${i}_u`)));
  assert.equal(ids.size, 2000);
});

test('no site nada muda: não é nativo, compras e ciclo continuam', () => {
  globalThis.window = {};
  assert.equal(ehNativo(), false);
  assert.equal(semCompras(), false);
  assert.equal(semCiclo(), false);
  globalThis.window = { __LEMBRA_NATIVO: { semCompras: true, semCiclo: false } };
  assert.equal(ehNativo(), true);
  assert.equal(semCompras(), true);
  assert.equal(semCiclo(), false);
  delete globalThis.window;
});
