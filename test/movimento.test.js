import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
const css = readFileSync(new URL('../css/app.css', import.meta.url), 'utf8');
const js = readFileSync(new URL('../js/components.js', import.meta.url), 'utf8');
test('folha fecha mais rápido do que abre e antes de ser removida', () => {
  const fechar = +css.match(/--mv-fechar:\s*(\d+)ms/)[1], abrir = +css.match(/--mv-abrir:\s*(\d+)ms/)[1];
  const remove = +js.match(/setTimeout\(\(\) => wrap\.remove\(\), (\d+)\)/)[1];
  assert.ok(fechar < abrir); assert.ok(fechar < remove);
});
test('menos movimento vale para o app inteiro', () => {
  assert.match(css, /prefers-reduced-motion: reduce\)\s*\{\s*\*, \*::before, \*::after \{ animation-duration: \.01ms !important/);
});
test('botão fechar tem área de toque de 44px', () => {
  const lado = +css.match(/\.prim__x \{[^}]*width: (\d+)px/)[1], extra = +css.match(/\.prim__x::before \{[^}]*inset: -(\d+)px/)[1];
  assert.ok(lado + 2 * extra >= 44);
});
