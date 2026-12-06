import { test } from 'node:test';
import assert from 'node:assert/strict';
import { SYSTEM } from '../src/claude.js';
import { splitActions } from '../src/index.js';

test('Claude usa o mesmo formato de ações da IA grátis (cria lembretes)', () => {
  assert.match(SYSTEM, /<acoes>/);
  assert.match(SYSTEM, /"acao":"pessoal"/);
  assert.match(SYSTEM, /"acao":"criar"/);
  assert.doesNotMatch(SYSTEM, /Você não altera a agenda/);
  const r = splitActions('Posso marcar: dentista sexta 14h. Confirma 👇\n<acoes>[{"acao":"pessoal","titulo":"Dentista","data":"2026-12-11","inicio":"14:00","categoria":"saude"}]</acoes>');
  assert.equal(r.actions.length, 1);
  assert.equal(r.actions[0].acao, 'pessoal');
});
