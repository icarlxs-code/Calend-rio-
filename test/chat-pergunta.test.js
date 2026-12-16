import { test } from 'node:test';
import assert from 'node:assert/strict';
import { telaPedida, respondeValor } from '../js/chat-pergunta.js';
import { ehConsulta } from '../js/intencao.js';

const itens = [
  { id: 'c1', title: 'Cinema: Vingadores: Doutor Destino', date: '2026-12-16', valor: 68, ingresso: { filme: 'Vingadores: Doutor Destino', qtd: 2 } },
  { id: 'c0', title: 'Cinema', date: '2026-11-02', valor: 30 },
  { id: 'd1', title: 'Dentista', date: '2026-12-16' },
];

test('frases reais do dono: pergunta de valor responde, não cria', () => {
  const q = 'Quanto foi o ingresso que comprei pro cinema';
  assert.equal(ehConsulta(q), true);
  const r = respondeValor(q, itens, { hoje: '2026-12-16' });
  assert.match(r.texto, /R\$\s?68,00/);
  assert.match(r.texto, /2 ingressos/);
  assert.match(r.texto, /30,00/); // o anterior aparece junto
});

test('frases reais do dono: "Quero ver minha retrospectiva" abre a retrospectiva', () => {
  assert.equal(telaPedida('Quero ver minha retrospectiva').ir, 'retro');
  assert.equal(telaPedida('quero ver a retrospectiva de 2026').ir, 'retro');
});

test('abrir telas', () => {
  assert.equal(telaPedida('abre o ranking').ir, 'ranking');
  assert.equal(telaPedida('me mostra meus amigos').ir, 'amigos');
  assert.equal(telaPedida('cadê meu perfil').ir, 'perfil');
  assert.equal(telaPedida('ver conquistas').ir, 'conquistas');
});

test('pedidos de marcar continuam sendo pedidos', () => {
  for (const q of ['marca cinema sexta 20h', 'quero ir no cinema com meus amigos sexta', 'quero tomar remedio as 8', 'me lembra de ver o ranking amanhã']) assert.equal(telaPedida(q), null, q);
  assert.equal(respondeValor('marca dentista quanto antes', itens), null);
});

test('valor: item sem valor e nada achado', () => {
  assert.match(respondeValor('quanto paguei no dentista', itens).texto, /não tem valor anotado/);
  assert.match(respondeValor('quanto custou a academia', itens).texto, /Não achei nada/);
  assert.equal(respondeValor('o que tenho hoje', itens), null);
});
