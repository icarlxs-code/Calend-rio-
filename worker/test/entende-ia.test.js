import { test } from 'node:test';
import assert from 'node:assert/strict';
import { limpa, entendeIA, prompt } from '../src/entende-ia.js';

test('limpa: conversa e criar, com campos conferidos', () => {
  assert.deepEqual(limpa('ok {"tipo":"conversa","resposta":"Eu anoto pra você.","item":null} fim', '2026-12-14'), { tipo: 'conversa', resposta: 'Eu anoto pra você.' });
  const r = limpa('{"tipo":"criar","item":{"titulo":"Consulta no dentista","data":"2026-12-18","hora":"14:00","categoria":"saude","repetir":"xx","valor":"abc","perguntar":["local","hack"]}}', '2026-12-14');
  assert.equal(r.item.titulo, 'Consulta no dentista'); assert.equal(r.item.repetir, 'none'); assert.equal(r.item.valor, null); assert.deepEqual(r.item.perguntar, ['local']);
  assert.equal(limpa('{"tipo":"criar","item":{"titulo":"X","data":"2020-01-01","hora":"25:00"}}', '2026-12-14').item.data, null);
  assert.equal(limpa('sem json', '2026-12-14'), null);
  assert.equal(limpa('{"tipo":"hack"}', '2026-12-14'), null);
});
test('prompt traz o dia e a pergunta pendente', () => {
  const p = prompt({ hoje: '2026-12-14', agenda: '2026-12-15 09:00 Dentista', pendente: 'Que horas?' });
  assert.match(p, /2026-12-14/); assert.match(p, /Que horas\?/);
});
test('entendeIA: usa a IA e respeita o teto', async () => {
  const kv = new Map();
  const env = { CAL: { get: async (k) => kv.get(k) || null, put: async (k, v) => kv.set(k, v) }, AI: { run: async () => ({ response: '{"tipo":"conversa","resposta":"Oi!"}' }) } };
  const r = await entendeIA(env, { texto: 'oi', hoje: '2026-12-14', ip: '1' });
  assert.equal(r.ok, true); assert.equal(r.resposta, 'Oi!');
  assert.equal((await entendeIA({ ...env, AI: null }, { texto: 'oi' })).ok, false);
});
