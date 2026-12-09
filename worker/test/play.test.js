/* Google Play Billing: o servidor só libera depois de conferir com a Google, confirma a compra,
   não deixa o mesmo recibo valer para duas contas e reconfere a assinatura perto de vencer. */
import { test } from 'node:test';
import assert from 'node:assert/strict';
import crypto from 'node:crypto';
import { verificaPlay, atualizaPlay, contaPlay } from '../src/play.js';
import { statusOf } from '../src/billing.js';

const kv = new Map();
const CAL = { get: async (k, t) => (kv.has(k) ? (t === 'json' ? JSON.parse(kv.get(k)) : kv.get(k)) : null), put: async (k, v) => kv.set(k, v), delete: async (k) => kv.delete(k) };
const { privateKey } = crypto.generateKeyPairSync('rsa', { modulusLength: 2048 });
const env = { CAL, GOOGLE_PLAY_SERVICE_ACCOUNT: JSON.stringify({ client_email: 'sa@teste.local', private_key: privateKey.export({ type: 'pkcs8', format: 'pem' }) }) };

function googleFalsa(estado) {
  const log = [];
  const f = async (url, o = {}) => {
    log.push(`${o.method || 'GET'} ${url}`);
    if (url.includes('oauth2')) { assert.match(String(o.body), /assertion=/); return Response.json({ access_token: 'tk', expires_in: 3600 }); }
    if (o.method === 'POST') return new Response('{}', { status: 200 });
    const r = estado(url); return r ? Response.json(r) : new Response('{}', { status: 404 });
  };
  f.log = log; return f;
}

test('assinatura ativa: confere, confirma e libera o Profissional', async () => {
  const conta = await contaPlay('ana');
  const ate = new Date(Date.now() + 30 * 864e5).toISOString();
  const f = googleFalsa(() => ({ subscriptionState: 'SUBSCRIPTION_STATE_ACTIVE', acknowledgementState: 'ACKNOWLEDGEMENT_STATE_PENDING', lineItems: [{ productId: 'lembra.profissional.mensal', expiryTime: ate }], externalAccountIdentifiers: { obfuscatedExternalAccountId: conta } }));
  assert.equal(await verificaPlay(env, 'ana', { produto: 'lembra.profissional.mensal', token: 'tok-ana' }, f), 'pro_mes');
  assert.ok(f.log.some((l) => /POST .*subscriptions\/lembra\.profissional\.mensal\/tokens\/tok-ana:acknowledge/.test(l)));
  const st = statusOf(JSON.parse(kv.get('bill:ana')), { ws: 'ana' });
  assert.equal(st.active, true); assert.equal(st.tier, 'pro'); assert.equal(st.loja, 'play');
});

test('o mesmo recibo não vale para outra conta', async () => {
  const f = googleFalsa(() => ({ subscriptionState: 'SUBSCRIPTION_STATE_ACTIVE', lineItems: [{ expiryTime: new Date(Date.now() + 864e5).toISOString() }] }));
  await assert.rejects(verificaPlay(env, 'bia', { produto: 'lembra.profissional.mensal', token: 'tok-ana' }, f), /outra conta/);
});

test('compra de outra conta Google (id diferente) é recusada', async () => {
  const f = googleFalsa(() => ({ subscriptionState: 'SUBSCRIPTION_STATE_ACTIVE', lineItems: [{ expiryTime: new Date(Date.now() + 864e5).toISOString() }], externalAccountIdentifiers: { obfuscatedExternalAccountId: 'x' } }));
  await assert.rejects(verificaPlay(env, 'caio', { produto: 'lembra.essencial.mensal', token: 'tok-caio' }, f), /outra conta/);
});

test('Pioneiros (compra única) vira vitalício; pendente não libera', async () => {
  let estado = 2;
  const f = googleFalsa(() => ({ purchaseState: estado, acknowledgementState: 0 }));
  await assert.rejects(verificaPlay(env, 'duda', { produto: 'lembra.pioneiros', token: 'tok-duda' }, f), /pendente/);
  estado = 0;
  assert.equal(await verificaPlay(env, 'duda', { produto: 'lembra.pioneiros', token: 'tok-duda' }, f), 'fundador');
  const st = statusOf(JSON.parse(kv.get('bill:duda')), { ws: 'duda' });
  assert.equal(st.plan, 'lifetime'); assert.equal(st.founder, true);
});

test('produto desconhecido e sem chave: nada é liberado', async () => {
  await assert.rejects(verificaPlay(env, 'eva', { produto: 'outro', token: 't' }, googleFalsa(() => ({}))), /inválida/);
  await assert.rejects(verificaPlay({ CAL }, 'eva', { produto: 'lembra.pioneiros', token: 't' }, googleFalsa(() => ({}))), /sendo ativada/);
  assert.equal(kv.has('bill:eva'), false);
});

test('perto de vencer: reconfere e desliga se a Google diz que expirou', async () => {
  const b = JSON.parse(kv.get('bill:ana')); b.paidUntil = Date.now() + 3600e3; b.playChecked = 0; kv.set('bill:ana', JSON.stringify(b));
  const f = googleFalsa(() => ({ subscriptionState: 'SUBSCRIPTION_STATE_EXPIRED', lineItems: [{ expiryTime: new Date(Date.now() - 864e5).toISOString() }] }));
  await atualizaPlay(env, 'ana', f);
  const st = statusOf(JSON.parse(kv.get('bill:ana')), { ws: 'ana', fimGratis: true });
  assert.equal(st.plan === 'monthly', false);
});
