/* Avisos no app Android pela nuvem (FCM HTTP v1): sem o segredo nada sai e nada quebra; com ele, o aviso
   vai assinado com a conta de serviço, token morto sai da lista e lembrete que o celular já toca não repete. */
import { test, beforeEach } from 'node:test';
import assert from 'node:assert/strict';
import crypto from 'node:crypto';
const { handle, cronTick } = await import('../src/index.js');
const F = await import('../src/fcm.js');

const kv = new Map();
const base = {
  CAL: { get: async (k, t) => (kv.has(k) ? (t === 'json' ? JSON.parse(kv.get(k)) : kv.get(k)) : null), put: async (k, v) => kv.set(k, v), delete: async (k) => kv.delete(k), scan: async (p) => [...kv.entries()].filter(([k]) => k.startsWith(p)) },
  TEAM: '[]', PROJECT_ID: 'demo', ALLOW_EMULATOR_TOKENS: '1', ALLOWED_ORIGINS: 'capacitor://app.meulembra.com.br,https://app.meulembra.com.br',
};
const b64 = (o) => Buffer.from(JSON.stringify(o)).toString('base64url');
const token = (uid) => `${b64({ alg: 'none' })}.${b64({ email: `${uid}@teste.local`, user_id: uid, sub: uid, exp: Math.floor(Date.now() / 1000) + 3600 })}.`;
const call = async (env, path, uid, body = {}) => {
  const res = await handle(new Request(`https://w.dev${path}`, { method: 'POST', headers: { 'Content-Type': 'application/json', Origin: 'https://app.meulembra.com.br', Authorization: `Bearer ${token(uid)}` }, body: JSON.stringify(body) }), env);
  return { status: res.status, data: await res.json().catch(() => null) };
};
const devsOf = (uid) => JSON.parse(kv.get('dev:u' + uid) || '{}');

// conta de serviço de mentira (chave gerada aqui, só para o teste)
const { privateKey, publicKey } = crypto.generateKeyPairSync('rsa', { modulusLength: 2048 });
const SA = JSON.stringify({ type: 'service_account', project_id: 'calendario-teste', client_email: 'fcm@calendario-teste.iam.gserviceaccount.com', private_key: privateKey.export({ type: 'pkcs8', format: 'pem' }) });
const T1 = 'fcmTokenAparelho1:APA91b' + 'x'.repeat(120), T2 = 'fcmTokenAparelho2:APA91b' + 'y'.repeat(120);

const enviados = []; let mortos = new Set(); let tokens = 0;
const realFetch = globalThis.fetch;
globalThis.fetch = async (url, init = {}) => {
  url = String(url);
  if (url === 'https://oauth2.googleapis.com/token') {
    const jwt = new URLSearchParams(init.body).get('assertion').split('.');
    assert.ok(crypto.verify('RSA-SHA256', Buffer.from(`${jwt[0]}.${jwt[1]}`), publicKey, Buffer.from(jwt[2], 'base64url')), 'assinatura RS256 confere');
    const c = JSON.parse(Buffer.from(jwt[1], 'base64url'));
    assert.equal(c.scope, 'https://www.googleapis.com/auth/firebase.messaging');
    assert.equal(c.iss, 'fcm@calendario-teste.iam.gserviceaccount.com');
    tokens++;
    return Response.json({ access_token: 'acesso-teste', expires_in: 3600 });
  }
  if (url.startsWith('https://fcm.googleapis.com/')) {
    assert.equal(url, 'https://fcm.googleapis.com/v1/projects/calendario-teste/messages:send');
    assert.equal(init.headers.authorization, 'Bearer acesso-teste');
    const m = JSON.parse(init.body).message;
    if (mortos.has(m.token)) return Response.json({ error: { code: 404, status: 'NOT_FOUND', details: [{ '@type': 'type.googleapis.com/google.firebase.fcm.v1.FcmError', errorCode: 'UNREGISTERED' }] } }, { status: 404 });
    enviados.push(m);
    return Response.json({ name: 'projects/calendario-teste/messages/1' });
  }
  return realFetch(url, init);
};
beforeEach(() => { kv.clear(); enviados.length = 0; mortos = new Set(); F._zeraAcesso(); });

test('mensagem do FCM: título, texto, link e o canal certo do Android', () => {
  const m = F.mensagem(T1, { title: 'Daqui a 30 min', body: 'Dentista', tag: 'rem-1', url: './#/p/x' }).message;
  assert.equal(m.token, T1); assert.equal(m.notification.title, 'Daqui a 30 min'); assert.equal(m.data.url, './#/p/x');
  assert.equal(m.android.notification.channel_id, 'lembra-lembretes'); assert.equal(m.android.priority, 'HIGH');
  assert.equal(F.canalDe('daily-manha'), 'lembra-agenda'); assert.equal(F.canalDe('amigo-oi'), 'lembra-social'); assert.equal(F.canalDe('novidade-2'), 'lembra-novidades');
  assert.ok(F.tokenOk(T1)); assert.ok(!F.tokenOk('curto')); assert.ok(!F.tokenOk('<script>alert(1)</script>' + 'x'.repeat(30)));
});

test('sem o segredo FCM_SERVICE_ACCOUNT: guarda o aparelho, não envia nada e nada quebra', async () => {
  const env = { ...base };
  const r = await call(env, '/fcm/registra', 'anaUid0000000001', { id: 'app-ana', token: T1 });
  assert.equal(r.status, 200); assert.equal(r.data.envia, false);
  assert.equal(devsOf('anaUid0000000001')['app-ana'].fcm, T1);
  const t = await call(env, '/test', 'anaUid0000000001', {});
  assert.equal(t.status, 200);
  assert.equal(enviados.length, 0); assert.equal(tokens, 0);
  assert.ok(devsOf('anaUid0000000001')['app-ana'], 'o aparelho continua guardado para quando o segredo chegar');
  assert.equal((await call(env, '/fcm/registra', 'anaUid0000000001', { token: 'ruim' })).status, 400);
});

test('com o segredo: o aviso chega pelo FCM, assinado com a conta de serviço', async () => {
  const env = { ...base, FCM_SERVICE_ACCOUNT: SA };
  await call(env, '/fcm/registra', 'anaUid0000000001', { id: 'app-ana', token: T1 });
  const t = await call(env, '/test', 'anaUid0000000001', {});
  assert.equal(t.data.sent, 1);
  assert.equal(enviados.length, 1); assert.equal(enviados[0].token, T1); assert.equal(enviados[0].notification.title, 'Notificações ativadas ✓');
});

test('token que o Google diz que morreu sai da lista; trocar de conta tira o aparelho da conta antiga', async () => {
  const env = { ...base, FCM_SERVICE_ACCOUNT: SA };
  await call(env, '/fcm/registra', 'anaUid0000000001', { id: 'app-ana', token: T1 });
  mortos.add(T1);
  await call(env, '/test', 'anaUid0000000001', {});
  assert.deepEqual(devsOf('anaUid0000000001'), {});
  await call(env, '/fcm/registra', 'anaUid0000000001', { id: 'app-cel', token: T2 });
  await call(env, '/fcm/registra', 'beaUid0000000001', { id: 'app-cel', token: T2 });
  assert.deepEqual(devsOf('anaUid0000000001'), {});
  assert.equal(Object.values(devsOf('beaUid0000000001'))[0].fcm, T2);
  // saiu da conta no celular: para de receber
  await call(env, '/unsubscribe', 'beaUid0000000001', { fcm: T2 });
  assert.deepEqual(devsOf('beaUid0000000001'), {});
});

test('lembrete agendado que o celular já toca sozinho não vai de novo pelo FCM (o navegador recebe igual)', async () => {
  const env = { ...base, FCM_SERVICE_ACCOUNT: SA };
  const uid = 'anaUid0000000001', now = Date.now();
  await call(env, '/fcm/registra', uid, { id: 'app-ana', token: T1 });
  await call(env, '/subscribe', uid, { id: 'web-ana', subscription: { endpoint: 'http://127.0.0.1:9/web-ana', keys: (() => { const e = crypto.createECDH('prime256v1'); e.generateKeys(); return { p256dh: e.getPublicKey().toString('base64url'), auth: crypto.randomBytes(16).toString('base64url') }; })() } });
  const web = [];
  const f0 = globalThis.fetch; globalThis.fetch = async (url, init) => (String(url).startsWith('http://127.0.0.1:9/') ? (web.push(url), new Response(null, { status: 201 })) : f0(url, init));
  try {
    const r = await call(env, '/schedule', uid, { items: [{ id: 'r_ev1_30_x', at: now - 1000, member: 'u' + uid, title: 'Daqui a 30 min', body: 'Reunião', tag: 'rem-ev1', url: './#/e/ev1' }] });
    assert.equal(r.status, 200);
    await cronTick(env, { now, kinds: ['rem'] });
  } finally { globalThis.fetch = f0; }
  assert.equal(web.length, 1, 'o navegador recebeu como sempre');
  assert.equal(enviados.length, 0, 'o celular não recebeu repetido');
});
