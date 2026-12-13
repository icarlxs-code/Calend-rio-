import { test } from 'node:test';
import assert from 'node:assert/strict';
import { criarReserva, respostaReserva } from '../src/atendimentos.js';

const kv = () => { const m = new Map(); return { get: async (k) => (m.has(k) ? JSON.parse(m.get(k)) : null), put: async (k, v) => m.set(k, v) }; };
const T = 'a'.repeat(32);

test('quando o cliente confirma, o profissional recebe o push (uma vez só)', async () => {
  const env = { CAL: kv() }, enviados = [];
  await criarReserva(env, { id: 'prof1', ws: 'ws1' }, { token: T, date: '2027-01-10', time: '14:30' });
  const avisa = async (m, msg) => enviados.push([m, msg]);
  assert.ok(await respostaReserva(env, T, 'confirmado', avisa));
  assert.equal(enviados.length, 1);
  assert.equal(enviados[0][0], 'prof1');
  assert.match(enviados[0][1].body, /10\/01 às 14:30/);
  await respostaReserva(env, T, 'confirmado', avisa); // repetido: não avisa de novo
  assert.equal(enviados.length, 1);
});

test('pedido de outro horário avisa o profissional; consulta sem status não avisa', async () => {
  const env = { CAL: kv() }, enviados = [];
  await criarReserva(env, { id: 'prof2', ws: 'ws2' }, { token: 'b'.repeat(32), date: '2027-01-11', time: '09:00' });
  const avisa = async (m, msg) => enviados.push(msg);
  await respostaReserva(env, 'b'.repeat(32), undefined, avisa);
  assert.equal(enviados.length, 0);
  await respostaReserva(env, 'b'.repeat(32), 'remarcacao', avisa);
  assert.equal(enviados.length, 1);
  assert.match(enviados[0].title, /outro horário/);
});

test('falha no push não derruba a resposta do cliente', async () => {
  const env = { CAL: kv() };
  await criarReserva(env, { id: 'p3', ws: 'w3' }, { token: 'c'.repeat(32), date: '2027-01-12', time: '10:00' });
  const r = await respostaReserva(env, 'c'.repeat(32), 'confirmado', async () => { throw new Error('x'); });
  assert.equal(r.status, 'confirmado');
});
