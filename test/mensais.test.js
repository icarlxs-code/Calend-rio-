import test from 'node:test';
import assert from 'node:assert/strict';
import { mesesDoAno, META_MES } from '../js/mensais.js';

test('emblema do mês: 10 dias no mês ganha, menos não', () => {
  const dias = Array.from({ length: META_MES }, (_, i) => `2026-03-${String(i + 1).padStart(2, '0')}`).concat(['2026-04-01', '2025-03-02']);
  const m = mesesDoAno(dias, 2026, new Date(2026, 4, 10));
  assert.equal(m[2].ok, true); assert.equal(m[2].dias, 10);
  assert.equal(m[3].ok, false); assert.equal(m[3].dias, 1);
  assert.equal(m[4].atual, true); assert.equal(m[5].futuro, true);
});
