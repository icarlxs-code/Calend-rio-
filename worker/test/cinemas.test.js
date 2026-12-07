/* Busca de cinemas (lista da Ingresso simulada): busca por pedaços, erro de digitação, rede, cidade da pessoa e sessões. */
import { test } from 'node:test';
import assert from 'node:assert/strict';
const C = await import('../src/cinemas.js');

const kv = new Map();
const env = { CAL: { get: async (k, t) => (kv.has(k) ? (t === 'json' ? JSON.parse(kv.get(k)) : kv.get(k)) : null), put: async (k, v) => kv.set(k, String(v)), delete: async (k) => kv.delete(k) } };
const ESTADOS = [{ name: 'Mato Grosso do Sul', uf: 'MS', cities: [{ id: '78', name: 'Campo Grande', uf: 'MS' }, { id: '79', name: 'Dourados', uf: 'MS' }] }, { name: 'Rio de Janeiro', uf: 'RJ', cities: [{ id: '2', name: 'Rio de Janeiro', uf: 'RJ' }] }, { name: 'São Paulo', uf: 'SP', cities: [{ id: '1', name: 'São Paulo', uf: 'SP' }] }];
const CINE = {
  78: [{ id: 1001, name: 'Cinemark Bosque dos Ipês', corporation: 'Cinemark', address: 'Av. Cons. Rodrigues Alves', number: '4800', neighborhood: 'Carandá', cityName: 'Campo Grande', uf: 'MS', cityId: '78' },
    { id: 1002, name: 'Cinépolis Shopping Norte Sul Plaza', corporation: '', address: 'Av. Pres. Ernesto Geisel', number: '2300', neighborhood: 'Jardim Jacy', cityName: 'Campo Grande', uf: 'MS', cityId: '78' },
    { id: 1003, name: 'Kinoplex Parque Shopping Campo Grande', corporation: 'Kinoplex', address: 'Av. Gury Marques', neighborhood: 'Universitário', cityName: 'Campo Grande', uf: 'MS', cityId: '78' }],
  2: [{ id: 2001, name: 'Kinoplex Parque Shopping Campo Grande', corporation: 'Kinoplex', address: 'Estrada do Monteiro', neighborhood: 'Campo Grande', cityName: 'Rio de Janeiro', uf: 'RJ', cityId: '2' },
    { id: 2002, name: 'UCI New York City Center', corporation: 'UCI', address: 'Av. das Américas', neighborhood: 'Barra da Tijuca', cityName: 'Rio de Janeiro', uf: 'RJ', cityId: '2' }],
  1: [{ id: 3001, name: 'Cinemark Shopping Eldorado', corporation: 'Cinemark', neighborhood: 'Pinheiros', cityName: 'São Paulo', uf: 'SP', cityId: '1' }],
  79: [],
};
let pedidos = [];
const fake = async (u) => {
  pedidos.push(u);
  if (u.endsWith('/states')) return Response.json(ESTADOS);
  const m = /theaters\/city\/(\w+)\//.exec(u); if (m) return Response.json({ items: CINE[m[1]] || [], count: 1 });
  if (/sessions\/city\/2\/theater\/2001/.test(u)) return Response.json([{ date: '2026-12-12', dayOfWeek: 'sábado', movies: [{ title: 'Duna: Parte Três', originalTitle: 'Dune: Part Three', rooms: [{ name: 'Sala 4', sessions: [{ time: '21:30', types: [{ alias: 'LEG' }, { alias: '3D' }] }, { time: '18:10', types: [{ alias: 'DUB' }] }] }] }, { title: 'Outro Filme', rooms: [{ name: 'Sala 1', sessions: [{ time: '15:00', types: [] }] }] }] }]);
  return new Response('não', { status: 404 });
};

test('tokens: sinônimos e palavras vazias', () => {
  assert.deepEqual(C.tokensDaBusca('Parque shop CG'), ['parque', 'shopping', 'campo', 'grande']);
  assert.deepEqual(C.tokensDaBusca('cinema'), ['cinema']);
});

test('busca na hora (lista do país ainda montando): "parque" na cidade da pessoa', async () => {
  const r = await C.buscaCinemas(env, { q: 'parque', cidade: 'Campo Grande', uf: 'MS' }, fake);
  assert.equal(r.cinemas[0].nome, 'Kinoplex Parque Shopping Campo Grande');
  assert.equal(r.cinemas[0].uf, 'MS', 'a da cidade da pessoa vem primeiro');
  assert.equal(r.cinemas[0].rede, 'Kinoplex');
});

test('relógio monta o Brasil; depois "parque campo grande" acha os dois e "cinemak bosque" tolera erro', async () => {
  pedidos = [];
  for (let i = 0; i < 4; i++) await C.aqueceCinemas(env, fake, Date.now() + i * 60e3, 2);
  assert.ok(JSON.parse(kv.get('cine:cursor')).completo, 'passou por todas as cidades');
  const r = await C.buscaCinemas(env, { q: 'parque campo grande' }, fake);
  assert.deepEqual(r.cinemas.map((x) => x.id).sort(), ['1003', '2001']);
  assert.equal((await C.buscaCinemas(env, { q: 'cinemak bosque' }, fake)).cinemas[0].id, '1001');
  assert.equal((await C.buscaCinemas(env, { q: 'uci barra' }, fake)).cinemas[0].nome, 'UCI New York City Center');
  assert.equal((await C.buscaCinemas(env, { q: 'eldorado' }, fake)).cinemas[0].cidade, 'São Paulo');
  assert.equal((await C.buscaCinemas(env, { q: 'cinepolis' }, fake)).cinemas[0].rede, 'Cinépolis', 'rede pelo nome quando a Ingresso não diz');
  assert.equal((await C.buscaCinemas(env, { q: 'xyzabc' }, fake)).cinemas.length, 0);
});

test('sessões: só do filme escolhido, em ordem, com sala e tipo', async () => {
  const r = await C.sessoesDoCinema(env, { cid: '2', tid: '2001', filme: 'Duna: Parte Três' }, fake);
  assert.equal(r.sessoes.length, 1);
  assert.deepEqual(r.sessoes[0].horas.map((h) => h.h), ['18:10', '21:30']);
  assert.equal(r.sessoes[0].horas[1].sala, '4'); assert.equal(r.sessoes[0].horas[1].tipo, 'LEG 3D');
  assert.equal((await C.sessoesDoCinema(env, { cid: '../x', tid: '1' }, fake)).ok, false);
});

test('sem internet: busca devolve vazio sem quebrar', async () => {
  kv.clear();
  const r = await C.buscaCinemas(env, { q: 'parque' }, async () => { throw new Error('fora'); });
  assert.deepEqual(r.cinemas, []);
});
