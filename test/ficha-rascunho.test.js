import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const src = readFileSync(new URL('../js/views/ficha.js', import.meta.url), 'utf8');

test('rascunho da ficha fica no aparelho (localStorage) e salva ao digitar', () => {
  assert.match(src, /localStorage\.setItem\(DRAFT/);
  assert.doesNotMatch(src, /sessionStorage\.setItem\(DRAFT/);
  assert.match(src, /else f\[k\] = el\.value;\s*saveDraft\(\);/);
  assert.match(src, /pagehide/);
});
