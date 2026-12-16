import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
const src = readFileSync(new URL('../js/memoria.js', import.meta.url), 'utf8');
test('tela da memória: pede consentimento, escapa o texto e tem apagar tudo', () => {
  assert.match(src, /Deixar o Lembra lembrar/);
  assert.match(src, /esc\(i\.texto\)/);
  assert.match(src, /apagarTudo/); assert.match(src, /revogar/);
  assert.doesNotMatch(src, /[A-Za-z]+ (error|failed|undefined)/);
});
test('Editar perfil abre a memória', () => {
  assert.match(readFileSync(new URL('../js/views/editar-perfil.js', import.meta.url), 'utf8'), /data-memoria[\s\S]*abreMemoria/);
});
