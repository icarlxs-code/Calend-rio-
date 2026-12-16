import { test } from 'node:test';
import assert from 'node:assert/strict';
import { entende } from '../js/comandos.js';
const L = [{ id: 'l1', name: 'Compras', entries: [] }];
test('abrir telas nunca vira lembrete', () => {
  for (const [q, alvo] of [['abre os ajustes', 'ajustes'], ['abrir a agenda', 'agenda'], ['abre minhas notas', 'notas'], ['abre o financeiro', 'financas'], ['quero falar com o suporte', 'suporte'], ['abre a lixeira', 'lixeira'], ['ir pro trabalho', 'trabalho'], ['abre o meu ano', 'retro']]) assert.equal(entende(q, { listas: L })?.alvo, alvo, q);
});
test('notas, listas, fechar, ajuda', () => {
  assert.equal(entende('fecha isso').tipo, 'fechar');
  assert.equal(entende('cria uma nota: senha do wifi na geladeira').tipo, 'nota');
  const i = entende('adiciona arroz e feijão na lista de compras', { listas: L }); assert.deepEqual([i.tipo, i.lista.id, i.itens.length], ['item', 'l1', 2]);
  assert.equal(entende('o que tem na minha lista de compras?', { listas: L }).tipo, 'ver_lista');
  assert.equal(entende('abre a lista de compras', { listas: L }).tipo, 'abrir_lista');
  assert.equal(entende('como ativo as notificações?').tipo, 'ajuda');
  assert.equal(entende('sair da conta').alvo, 'ajustes');
});
test('pedidos de lembrete passam direto', () => {
  for (const q of ['me lembra de pagar a conta de 350 amanhã', 'dentista amanhã às 15h', 'anota dentista sexta 10h', 'volta pro tema claro']) assert.equal(entende(q, { listas: L }), null, q);
});
