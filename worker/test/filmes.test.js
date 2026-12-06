import test from 'node:test';
import assert from 'node:assert/strict';
import { filmesEmCartaz } from '../src/filmes.js';

const kv = () => { const m = new Map(); return { get: async (k) => m.get(k) ?? null, put: async (k, v) => { m.set(k, v); } }; };

test('sem chave do TMDB: responde vazio, sem chamar a internet', async () => {
  let n = 0;
  const r = await filmesEmCartaz({ CAL: kv() }, async () => { n++; });
  assert.equal(r.ok, false); assert.equal(r.motivo, 'sem_chave'); assert.equal(n, 0);
});

test('com chave: junta cartaz e estreias, sem repetir, e guarda em cache', async () => {
  const env = { CAL: kv(), TMDB_TOKEN: 'x' }; let n = 0; const urls = [];
  const f = async (u, o) => { n++; urls.push(u); assert.match(o.headers.Authorization, /^Bearer /);
    const lista = u.includes('upcoming') ? [{ id: 2, title: 'B', release_date: '2026-12-20' }, { id: 1, title: 'A' }] : u.includes('page=1') ? [{ id: 1, title: 'A', poster_path: '/a.jpg', release_date: '2026-11-01' }] : [];
    return { ok: true, json: async () => ({ results: lista }) }; };
  const r = await filmesEmCartaz(env, f, 1000);
  assert.equal(r.ok, true); assert.deepEqual(r.filmes.map((x) => [x.t, x.tipo]), [['A', 'cartaz'], ['B', 'estreia']]);
  assert.ok(urls.every((u) => u.includes('region=BR') && u.includes('language=pt-BR')));
  assert.equal(r.filmes[0].poster, 'https://image.tmdb.org/t/p/w185/a.jpg');
  const chamadas = n; await filmesEmCartaz(env, f, 2000); assert.equal(n, chamadas, 'usa o cache');
});

test('TMDB fora do ar: devolve o último cache', async () => {
  const env = { CAL: kv(), TMDB_API_KEY: 'k' };
  await filmesEmCartaz(env, async () => ({ ok: true, json: async () => ({ results: [{ id: 9, title: 'Z' }] }) }), 0);
  const r = await filmesEmCartaz(env, async () => ({ ok: false, status: 500 }), 7 * 3600e3);
  assert.equal(r.ok, true); assert.equal(r.velho, true); assert.equal(r.filmes[0].t, 'Z');
});
