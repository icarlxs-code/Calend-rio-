import test from 'node:test';
import assert from 'node:assert/strict';
import { novaDe, reservaDe, DIAS_CALMOS } from '../js/pedidos.js';

test('conta com menos de 3 dias é nova; sem data conta como nova', () => {
  const agora = Date.parse('2026-12-14T12:00:00Z');
  assert.equal(novaDe(agora - 864e5, agora), true);
  assert.equal(novaDe(agora - DIAS_CALMOS * 864e5 - 1, agora), false);
  assert.equal(novaDe(0, agora), true);
});

test('só um pedido por abertura (o mesmo pode repetir)', () => {
  const e = { vez: '' };
  assert.equal(reservaDe(e, 'foto'), true);
  assert.equal(reservaDe(e, 'foto'), true);
  assert.equal(reservaDe(e, 'time'), false);
});
