/* Design System: o arquivo de tokens (que vai para o Penpot) e o CSS do app nunca podem divergir. */
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { gerar } from '../scripts/tokens.mjs';

test('design/tokens.json é igual ao que o CSS do app usa', () => {
  const salvo = JSON.parse(readFileSync('design/tokens.json', 'utf8'));
  assert.deepEqual(salvo, gerar(), 'Rode: node scripts/tokens.mjs');
});

test('tokens essenciais existem nos dois temas e nos dois espaços', () => {
  const t = gerar();
  for (const tema of ['claro', 'escuro']) {
    for (const k of ['bg', 'surface', 'text', 'text-2']) assert.ok(t.trabalho[tema][k], `trabalho/${tema}/${k}`);
  }
  assert.equal(t.pessoal.claro.ink.$value, '#FF6B1A', 'laranja do Pessoal');
  assert.equal(t.trabalho.claro.radius.$value, '16px');
});
