/* Disparo do dono para todos (gerado a partir do teste do vitalício)
   Presente "Vitalício": o dono libera para sempre → a pessoa recebe um aviso (sem revelar o que é),
   ganha um número de membro único e o app sabe mostrar a surpresa. Só o dono pode dar. */
import { test, before } from 'node:test';
import assert from 'node:assert/strict';
import crypto from 'node:crypto';
import { createRequire } from 'node:module';
const require = createRequire(new URL('../../functions/package.json', import.meta.url));
const ece = require('http_ece');
const { handle } = await import('../src/index.js');

const kv = new Map();
const env = {
  CAL: {
    get: async (k, t) => (kv.has(k) ? (t === 'json' ? JSON.parse(kv.get(k)) : kv.get(k)) : null),
    put: async (k, v) => kv.set(k, v),
    delete: async (k) => kv.delete(k),
    scan: async (p) => [...kv.entries()].filter(([k]) => k.startsWith(p)),
  },
  TEAM: JSON.stringify([{ id: 'henrique', name: 'Henrique', email: 'dono@teste.local' }, { id: 'matheus', name: 'Matheus', email: 'socio@teste.local' }]),
  ADMIN_EMAIL: 'dono@teste.local',
  PROJECT_ID: 'demo',
  ALLOW_EMULATOR_TOKENS: '1',
  ALLOWED_ORIGINS: 'https://icarlxs-code.github.io',
};
const b64 = (o) => Buffer.from(JSON.stringify(o)).toString('base64url');
const token = (email, uid, name) => `${b64({ alg: 'none' })}.${b64({ email, exp: Math.floor(Date.now() / 1000) + 3600, ...{ user_id: uid || ('x' + Buffer.from(email).toString('hex')).slice(0, 24), sub: uid || ('x' + Buffer.from(email).toString('hex')).slice(0, 24) }, ...(name ? { name } : {}) })}.`;

const phones = {};
function phone(name) {
  const ecdh = crypto.createECDH('prime256v1'); ecdh.generateKeys();
  const auth = crypto.randomBytes(16);
  phones[name] = { ecdh, auth, inbox: [], endpoint: `https://web.push.apple.com/${name}` };
  return { endpoint: phones[name].endpoint, keys: { p256dh: ecdh.getPublicKey().toString('base64url'), auth: auth.toString('base64url') } };
}
globalThis.fetch = async (url, init) => {
  const p = Object.values(phones).find((x) => x.endpoint === url);
  if (!p) throw new Error('rede bloqueada no teste: ' + url);
  p.inbox.push(JSON.parse(ece.decrypt(Buffer.from(init.body), { version: 'aes128gcm', privateKey: p.ecdh, authSecret: p.auth }).toString()));
  return new Response(null, { status: 201 });
};
const call = async (path, { email, uid, name, body = {} } = {}) => {
  const res = await handle(new Request(`https://w.dev${path}`, { method: 'POST', headers: { 'Content-Type': 'application/json', Origin: 'https://icarlxs-code.github.io', Authorization: `Bearer ${token(email, uid, name)}` }, body: JSON.stringify(body) }), env);
  return { status: res.status, data: await res.json().catch(() => null) };
};
const DONO = { email: 'dono@teste.local' };
const CARLA = { email: 'carla@teste.local', uid: 'carlaUid00000001', name: 'Carla Souza' };
const JOAO = { email: 'joao@teste.local', uid: 'joaoUid000000001', name: 'João Lima' };

before(async () => {
  await call('/billing/status', CARLA); await call('/billing/status', JOAO);
  await call('/subscribe', { ...CARLA, body: { id: 'c1', subscription: phone('carla') } });
  await call('/subscribe', { ...JOAO, body: { id: 'j1', subscription: phone('joao') } });
});
const dono = (who) => phones[who].inbox.filter((m) => /^dono-/.test(m.tag || ''));

test('só o dono pode disparar para todos', async () => {
  const r = await call('/admin/broadcast', { ...JOAO, body: { acao: 'criar', title: 'x', body: 'y' } });
  assert.equal(r.status, 403);
});

test('disparo chega em todo mundo uma vez só, e não dá para disparar vazio', async () => {
  assert.equal((await call('/admin/broadcast', { ...DONO, body: { acao: 'criar', title: '', body: 'y' } })).status, 400);
  const c = await call('/admin/broadcast', { ...DONO, body: { acao: 'criar', title: 'O Natal tá chegando! 🎄', body: 'Já comprou o presente?' } });
  assert.equal(c.status, 200); assert.equal(c.data.job.total, 2);
  let j; do { j = (await call('/admin/broadcast', { ...DONO, body: { acao: 'lote' } })).data.job; } while (!j.fim);
  assert.equal(j.pessoas, 2);
  await call('/admin/broadcast', { ...DONO, body: { acao: 'lote' } }); // pedir de novo não reenvia
  for (const p of ['carla', 'joao']) { assert.equal(dono(p).length, 1); assert.equal(dono(p)[0].title, 'O Natal tá chegando! 🎄'); assert.equal(dono(p)[0].body, 'Já comprou o presente?'); }
});
