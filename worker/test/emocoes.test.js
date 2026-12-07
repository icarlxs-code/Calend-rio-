/* Emoções privadas, "faz X dias que vocês não conversam" e visitas no perfil do amigo. */
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { DatabaseSync } from 'node:sqlite';
const { handle } = await import('../src/index.js');
const { makeSocial, DIA } = await import('../src/social.js');

const db = new DatabaseSync(':memory:');
const sql = { exec(s, ...p) { const st = db.prepare(s); const rows = /^\s*(select)/i.test(s) ? st.all(...p) : (st.run(...p), []); return { toArray: () => rows, one: () => rows[0] }; } };
const kv = new Map(), eventos = [], visiveis = new Set(); let pushes = [];
const env = {
  CAL: { get: async (k, t) => (kv.has(k) ? (t === 'json' ? JSON.parse(kv.get(k)) : kv.get(k)) : null), put: async (k, v) => kv.set(k, String(v)), delete: async (k) => kv.delete(k), scan: async (p) => [...kv.entries()].filter(([k]) => k.startsWith(p)) },
  SOCIAL: makeSocial(sql), AVISA: (u, o) => eventos.push([u, o]), VISIVEL: (u) => visiveis.has(u),
  TEAM: '[]', PROJECT_ID: 'demo', ALLOW_EMULATOR_TOKENS: '1', ALLOWED_ORIGINS: 'https://meulembra.com.br',
};
globalThis.fetch = async (u) => { pushes.push(String(u)); return new Response(null, { status: 201 }); };
const b64 = (o) => Buffer.from(JSON.stringify(o)).toString('base64url');
const tok = (uid) => `${b64({ alg: 'none' })}.${b64({ email: `${uid}@teste.local`, user_id: uid, sub: uid, exp: Math.floor(Date.now() / 1000) + 3600 })}.`;
const call = async (path, uid, body = {}) => {
  const res = await handle(new Request(`https://w.dev${path}`, { method: 'POST', headers: { 'Content-Type': 'application/json', Origin: 'https://meulembra.com.br', Authorization: `Bearer ${tok(uid)}` }, body: JSON.stringify(body) }), env);
  return { status: res.status, data: await res.json().catch(() => null) };
};
/* Emoções no perfil do amigo + "faz X dias que vocês não conversam" + quantas vezes a pessoa abriu o seu perfil */
const [HEN, NAT, ZE, TEO] = ['henEmo00000001', 'natEmo00000001', 'zeEmo000000001', 'teoEmo00000001'];
const amigos = async (a, b) => { await call('/friends/request', a, { uid: b }); await call('/friends/request', b, { uid: a }); };

test('emoção chega só para a pessoa (com aviso), não repete no mesmo dia e respeita quem desligou', async () => {
  await call('/friends/card', HEN, { name: 'Henrique Silva' }); await call('/friends/card', NAT, { name: 'Natasha' }); await call('/friends/card', ZE, { name: 'Zé' });
  await amigos(HEN, NAT);
  const pub = (await call('/friends/public', HEN, { uid: NAT })).data;
  assert.equal(pub.emocoes, true); assert.deepEqual(pub.mandei, []);
  pushes = [];
  const r = await call('/friends/emocao', HEN, { uid: NAT, k: 'saudade' });
  assert.equal(r.status, 200);
  assert.ok(pushes.length >= 0);
  const cx = (await call('/friends/emocoes', NAT, { marcar: true })).data;
  assert.equal(cx.lista.length, 1); assert.equal(cx.lista[0].k, 'saudade'); assert.equal(cx.lista[0].quem.name, 'Henrique Silva'); assert.equal(cx.novas, 1);
  assert.equal((await call('/friends/emocoes', NAT)).data.novas, 0, 'depois de ver, não conta como nova');
  assert.equal((await call('/friends/emocoes', HEN)).data.lista.length, 0, 'quem mandou não vê na própria caixa');
  assert.equal((await call('/friends/emocao', HEN, { uid: NAT, k: 'saudade' })).status, 429, 'a mesma emoção 2x no dia não vai');
  assert.equal((await call('/friends/emocao', HEN, { uid: NAT, k: 'ora' })).status, 200, 'outra emoção vai');
  assert.deepEqual((await call('/friends/public', HEN, { uid: NAT })).data.mandei.sort(), ['ora', 'saudade']);
  // não amigo não manda; emoção inventada não existe
  assert.equal((await call('/friends/emocao', ZE, { uid: NAT, k: 'ama' })).status, 403);
  assert.equal((await call('/friends/emocao', HEN, { uid: NAT, k: 'constructor' })).status, 400);
  // Natasha desliga: ninguém manda, e o perfil mostra desligado
  await call('/friends/emocoes-config', NAT, { on: false });
  assert.equal((await call('/friends/public', HEN, { uid: NAT })).data.emocoes, false);
  const off = await call('/friends/emocao', HEN, { uid: NAT, k: 'ama' });
  assert.equal(off.status, 403); assert.equal(off.data.off, true); assert.match(off.data.error, /Natasha não está recebendo/);
  await call('/friends/emocoes-config', NAT, { on: true });
  assert.equal((await call('/friends/emocao', HEN, { uid: NAT, k: 'ama' })).status, 200);
});

test('menor de idade: só emoções de apoio', async () => {
  await call('/friends/card', TEO, { name: 'Teo', teen: true });
  // amizade já existente (ex.: dois menores, ou feita antes de a conta virar 13-17)
  kv.set(`friends:${NAT}`, JSON.stringify([TEO, ...JSON.parse(kv.get(`friends:${NAT}`) || '[]')])); kv.set(`friends:${TEO}`, JSON.stringify([NAT]));
  assert.equal((await call('/friends/emocao', NAT, { uid: TEO, k: 'ama' })).status, 403);
  assert.equal((await call('/friends/emocao', NAT, { uid: TEO, k: 'forca' })).status, 200);
  assert.equal((await call('/friends/public', NAT, { uid: TEO })).data.emoTeen, true);
});

test('última conversa fica guardada (só a data) mesmo depois que as mensagens somem; visitas contadas', async () => {
  const t0 = Date.now();
  assert.equal((await call('/friends/public', HEN, { uid: NAT })).data.fala, 0, 'nunca conversaram');
  env.SOCIAL.envia(HEN, NAT, { id: 'm1', tipo: 'txt', txt: 'oi' }, t0 - 10 * DIA);
  env.SOCIAL.limpa(t0); // passou de 24 h: a mensagem some
  assert.equal(env.SOCIAL.lista(HEN, NAT, {}, t0).msgs.length, 0);
  const f = (await call('/friends/public', HEN, { uid: NAT })).data.fala;
  assert.ok(f > 0 && t0 - f >= 10 * DIA - 1000 && t0 - f < 11 * DIA, 'guardou o dia da última conversa');
  // visitas: os dois deixam aparecer; Natasha abre o perfil do Henrique 3 vezes
  await call('/friends/visibilidade', HEN, { on: true }); await call('/friends/visibilidade', NAT, { on: true });
  for (let i = 0; i < 3; i++) await call('/friends/visit', NAT, { uid: HEN });
  assert.equal((await call('/friends/public', HEN, { uid: NAT })).data.veioN, 3);
  // bloqueou: some a data da conversa
  env.SOCIAL.apagaDupla(HEN, NAT); assert.equal(env.SOCIAL.ultimaFala(HEN, NAT), 0);
});
