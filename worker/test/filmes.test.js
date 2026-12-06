import test from 'node:test';
import assert from 'node:assert/strict';
import { filmesEmCartaz } from '../src/filmes.js';

const kv = () => { const m = new Map(); return { get: async (k) => m.get(k) ?? null, put: async (k, v) => { m.set(k, v); } }; };

test('Ingresso.com: só o que está passando ou em pré-venda, com cartaz, reprise marcada e sem repetir', async () => {
  const item = (id, title, o = {}) => ({ id, title, type: 'Filme', isPlaying: true, images: [{ type: 'PosterPortrait', url: `https://ingresso-a.akamaihd.net/${id}.webp` }], ...o });
  const f = async (u) => ({ ok: true, json: async () => ({ items: u.includes('coming-soon') ? [item(3, 'Estreia X', { isPlaying: false, inPreSale: true }), item(4, 'Longe', { isPlaying: false })] : u.includes('city/1') ? [item(1, 'Duna - Parte 3'), item(2, 'Duna (Relançamento)')] : [item(1, 'Duna - Parte 3')] }) });
  const r = await filmesEmCartaz({ CAL: kv() }, f, 0);
  assert.equal(r.ok, true);
  assert.deepEqual(r.filmes.map((x) => [x.t, x.tipo]), [['Duna - Parte 3', 'cartaz'], ['Duna (Relançamento)', 'reprise'], ['Estreia X', 'estreia']]);
  assert.match(r.filmes[0].poster, /^https:\/\/ingresso-a\.akamaihd\.net\//);
});

test('sem Ingresso e sem chave do TMDB: responde vazio', async () => {
  const r = await filmesEmCartaz({ CAL: kv() }, async () => ({ ok: false, status: 503 }));
  assert.equal(r.ok, false);
});

test('com chave: junta cartaz e estreias, sem repetir, e guarda em cache', async () => {
  const env = { CAL: kv(), TMDB_TOKEN: 'x' }; let n = 0; const urls = [];
  const f = async (u, o) => { if (u.includes('ingresso')) return { ok: false, status: 503 }; n++; urls.push(u); assert.match(o.headers.Authorization, /^Bearer /);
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
  await filmesEmCartaz(env, async (u) => (u.includes('ingresso') ? { ok: false, status: 503 } : { ok: true, json: async () => ({ results: [{ id: 9, title: 'Z' }] }) }), 0);
  const r = await filmesEmCartaz(env, async () => ({ ok: false, status: 500 }), 4 * 3600e3);
  assert.equal(r.ok, true); assert.equal(r.velho, true); assert.equal(r.filmes[0].t, 'Z');
});
