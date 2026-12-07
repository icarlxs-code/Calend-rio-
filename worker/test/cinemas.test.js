/* Busca de cinemas (resposta da Ingresso simulada, cinemas reais): busca por pedaços, park = parque, erro de digitação, rede, cidade da pessoa e sessões. */
import { test } from 'node:test';
import assert from 'node:assert/strict';
const C = await import('../src/cinemas.js');

const kv = new Map();
const env = { CAL: { get: async (k, t) => (kv.has(k) ? (t === 'json' ? JSON.parse(kv.get(k)) : kv.get(k)) : null), put: async (k, v) => kv.set(k, String(v)), delete: async (k) => kv.delete(k) } };
// Cinemas REAIS (rede, shopping e endereço conferidos em dez/2026 no AdoroCinema, na lista da ANCINE e em jornais
// locais). Só os ids e a resposta da Ingresso são simulados (a API não é acessível daqui).
const ESTADOS = [
  { name: 'Mato Grosso do Sul', uf: 'MS', cities: [{ id: '78', name: 'Campo Grande', uf: 'MS' }, { id: '79', name: 'Dourados', uf: 'MS' }] },
  { name: 'Rio de Janeiro', uf: 'RJ', cities: [{ id: '2', name: 'Rio de Janeiro', uf: 'RJ' }] },
  { name: 'São Paulo', uf: 'SP', cities: [{ id: '1', name: 'São Paulo', uf: 'SP' }, { id: '9', name: 'Campinas', uf: 'SP' }] },
  { name: 'Alagoas', uf: 'AL', cities: [{ id: '40', name: 'Maceió', uf: 'AL' }] },
  { name: 'Bahia', uf: 'BA', cities: [{ id: '41', name: 'Lauro de Freitas', uf: 'BA' }] },
  { name: 'Pará', uf: 'PA', cities: [{ id: '50', name: 'Belém', uf: 'PA' }] },
  { name: 'Distrito Federal', uf: 'DF', cities: [{ id: '60', name: 'Brasília', uf: 'DF' }] },
];
const CINE = {
  78: [{ id: 1001, name: 'Cinemark Shopping Campo Grande', corporation: 'Cinemark', address: 'Av. Afonso Pena', number: '4909', neighborhood: 'Santa Fé', cityName: 'Campo Grande', uf: 'MS', cityId: '78' },
    { id: 1002, name: 'Cinépolis Norte Sul Plaza', corporation: '', address: 'Av. Presidente Ernesto Geisel', number: '2300', cityName: 'Campo Grande', uf: 'MS', cityId: '78' },
    { id: 1003, name: 'UCI Bosque dos Ipês', corporation: 'UCI', address: 'Av. Cônsul Assaf Trad', number: '4796', neighborhood: 'Parque dos Novos Estados', cityName: 'Campo Grande', uf: 'MS', cityId: '78' }],
  2: [{ id: 2001, name: 'UCI ParkShopping Campo Grande', corporation: 'UCI', address: 'Estrada do Monteiro', number: '1200', neighborhood: 'Campo Grande', cityName: 'Rio de Janeiro', uf: 'RJ', cityId: '2' },
    { id: 2003, name: 'Kinoplex West Shopping', corporation: 'Severiano Ribeiro', address: 'Estrada do Mendanha', number: '550', neighborhood: 'Campo Grande', cityName: 'Rio de Janeiro', uf: 'RJ', cityId: '2' },
    { id: 2002, name: 'UCI New York City Center', corporation: 'UCI', address: 'Av. das Américas', number: '5000', neighborhood: 'Barra da Tijuca', cityName: 'Rio de Janeiro', uf: 'RJ', cityId: '2' }],
  1: [{ id: 3001, name: 'Cinemark Eldorado', corporation: 'Cinemark', neighborhood: 'Pinheiros', cityName: 'São Paulo', uf: 'SP', cityId: '1' }],
  9: [{ id: 9001, name: 'Kinoplex Dom Pedro', corporation: 'Kinoplex', address: 'Av. Guilherme Campos', number: '500', cityName: 'Campinas', uf: 'SP', cityId: '9' }],
  40: [{ id: 4001, name: 'Cinesystem Parque Shopping Maceió', corporation: 'Cinesystem', address: 'Av. Comendador Gustavo Paiva', number: '5945', cityName: 'Maceió', uf: 'AL', cityId: '40' },
    { id: 4002, name: 'Kinoplex Maceió', corporation: 'Kinoplex', cityName: 'Maceió', uf: 'AL', cityId: '40' }],
  41: [{ id: 4101, name: 'Cinépolis Parque Shopping Bahia', corporation: 'Cinépolis', address: 'Av. Santos Dumont', number: '4360', cityName: 'Lauro de Freitas', uf: 'BA', cityId: '41' }],
  50: [{ id: 5001, name: 'Cinépolis Parque Shopping Belém', corporation: 'Cinépolis', address: 'Rod. Augusto Montenegro', number: '4300', cityName: 'Belém', uf: 'PA', cityId: '50' },
    { id: 5002, name: 'Cinépolis Boulevard Shopping Belém', corporation: 'Cinépolis', address: 'Av. Visconde de Souza Franco', number: '776', cityName: 'Belém', uf: 'PA', cityId: '50' }],
  60: [{ id: 6001, name: 'Kinoplex Park Shopping', corporation: 'Kinoplex', address: 'SAI/SO Área 6580', neighborhood: 'Guará', cityName: 'Brasília', uf: 'DF', cityId: '60' }],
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

test('rede: começo do nome primeiro; campo da Ingresso só se for rede conhecida', () => {
  assert.equal(C.redeDe('UCI Kinoplex NorteShopping'), 'UCI Kinoplex');
  assert.equal(C.redeDe('Kinoplex West Shopping', 'Severiano Ribeiro'), 'Kinoplex', 'o nome manda (a empresa dona não é a rede)');
  assert.equal(C.redeDe('Sala Y', 'Cinemark Brasil S.A.'), 'Cinemark');
  assert.equal(C.redeDe('Cine X', 'Severiano Ribeiro Ltda'), '', 'razão social não vira rede');
  assert.equal(C.redeDe('CINEPOLIS Parque Shopping Belém'), 'Cinépolis');
  assert.equal(C.norm('UCI ParkShopping Campo Grande'), 'uci park shopping campo grande', 'nome colado é separado');
});

test('busca na hora (lista do país ainda montando): cidade da pessoa', async () => {
  let r = await C.buscaCinemas(env, { q: 'parque', cidade: 'Rio de Janeiro', uf: 'RJ' }, fake);
  assert.equal(r.cinemas[0].nome, 'UCI ParkShopping Campo Grande', '"parque" acha o ParkShopping');
  assert.equal(r.cinemas[0].rede, 'UCI');
  assert.ok(!r.cinemas.some((x) => x.nome === 'Kinoplex West Shopping'), 'West Shopping não é ParkShopping');
  r = await C.buscaCinemas(env, { q: 'bosque', cidade: 'Campo Grande', uf: 'MS' }, fake);
  assert.equal(r.cinemas[0].nome, 'UCI Bosque dos Ipês'); assert.equal(r.cinemas[0].rede, 'UCI');
});

test('relógio monta o Brasil; depois a busca acha o cinema certo de cada shopping', async () => {
  pedidos = [];
  for (let i = 0; i < 6; i++) await C.aqueceCinemas(env, fake, Date.now() + i * 60e3, 2);
  assert.ok(JSON.parse(kv.get('cine:cursor')).completo, 'passou por todas as cidades');
  const B = async (q, extra = {}) => (await C.buscaCinemas(env, { q, ...extra }, fake)).cinemas;
  for (const q of ['parque campo grande', 'park campo grande', 'parkshopping campo grande', 'parq campo grande', 'park shopping campo grande']) {
    const r = await B(q);
    assert.equal(r[0].nome, 'UCI ParkShopping Campo Grande', q); assert.equal(r[0].rede, 'UCI', q); assert.equal(r[0].uf, 'RJ', q);
    assert.ok(!r.some((x) => /West/.test(x.nome)), `${q}: Kinoplex West não aparece`);
  }
  // mesmo com a pessoa em Campo Grande (MS), o ParkShopping do Rio vem primeiro: é o que foi escrito
  assert.equal((await B('parque campo grande', { cidade: 'Campo Grande', uf: 'MS' }))[0].nome, 'UCI ParkShopping Campo Grande');
  const kc = await B('kinoplex campo grande');
  assert.equal(kc[0].nome, 'Kinoplex West Shopping', 'o Kinoplex de Campo Grande (RJ) é o do West Shopping'); assert.equal(kc[0].rede, 'Kinoplex'); assert.equal(kc.length, 1);
  const pq = await B('parque');
  const rede = Object.fromEntries(pq.map((x) => [x.nome, x.rede]));
  assert.deepEqual([rede['UCI ParkShopping Campo Grande'], rede['Cinesystem Parque Shopping Maceió'], rede['Cinépolis Parque Shopping Belém'], rede['Cinépolis Parque Shopping Bahia'], rede['Kinoplex Park Shopping']], ['UCI', 'Cinesystem', 'Cinépolis', 'Cinépolis', 'Kinoplex']);
  assert.ok(!('Kinoplex Maceió' in rede) && !('Cinemark Shopping Campo Grande' in rede), '"parque" sozinho só traz o que tem parque/park');
  assert.equal((await B('parque dom pedro'))[0].nome, 'Kinoplex Dom Pedro', 'parque pode faltar no nome da Ingresso');
  assert.equal((await B('parque d pedro'))[0].nome, 'Kinoplex Dom Pedro', 'D. = Dom');
  assert.equal((await B('parque shopping maceio'))[0].rede, 'Cinesystem');
  assert.equal((await B('cinemak campo grande'))[0].nome, 'Cinemark Shopping Campo Grande', 'tolera erro na rede');
  assert.equal((await B('bosqe ipes'))[0].nome, 'UCI Bosque dos Ipês', 'tolera erro no shopping');
  assert.equal((await B('uci barra'))[0].nome, 'UCI New York City Center');
  assert.equal((await B('eldorado'))[0].cidade, 'São Paulo');
  assert.equal((await B('norte sul'))[0].rede, 'Cinépolis', 'rede pelo nome quando a Ingresso não diz');
  assert.equal((await B('west'))[0].rede, 'Kinoplex', 'rede pelo nome mesmo com outra empresa no campo');
  assert.equal((await B('xyzabc')).length, 0);
});

test('sessões: só do filme escolhido, em ordem, com sala e tipo', async () => {
  const r = await C.sessoesDoCinema(env, { cid: '2', tid: '2001', filme: 'Duna: Parte Três' }, fake);
  assert.equal(r.sessoes.length, 1);
  assert.deepEqual(r.sessoes[0].horas.map((h) => h.h), ['18:10', '21:30']);
  assert.equal(r.sessoes[0].horas[1].sala, '4'); assert.equal(r.sessoes[0].horas[1].tipo, 'LEG 3D');
  assert.equal((await C.sessoesDoCinema(env, { cid: '../x', tid: '1' }, fake)).ok, false);
});

test('lista guardada com a regra antiga: a rede é corrigida na hora da busca', async () => {
  const velho = { id: '7001', c: '2', n: 'Kinoplex West Shopping', r: 'Severiano Ribeiro', e: 'Estrada do Mendanha, 550', b: 'Campo Grande', cn: 'Rio de Janeiro', uf: 'RJ' };
  kv.set('cine:todos', JSON.stringify({ at: Date.now(), l: [velho] })); kv.set('cine:cursor', JSON.stringify({ i: 0, prox: Date.now() + 864e5, completo: true }));
  const r = await C.buscaCinemas(env, { q: 'west' }, fake);
  assert.equal(r.cinemas[0].rede, 'Kinoplex');
});

test('sem internet: busca devolve vazio sem quebrar', async () => {
  kv.clear();
  const r = await C.buscaCinemas(env, { q: 'parque' }, async () => { throw new Error('fora'); });
  assert.deepEqual(r.cinemas, []);
});
