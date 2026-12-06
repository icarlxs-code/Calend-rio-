import { test } from 'node:test';
import assert from 'node:assert/strict';
import { createCheckout, handleStripeEvent, billingStatus, STRIPE_PRICES, PLANS, planoDoPrice, siteBase } from '../src/billing.js';

/* Nada sai para a rede: o fetch é falso. A chave abaixo é um texto de mentira só com o prefixo de live
   (os Price IDs são da conta live e só são usados quando a chave do servidor é live). */
const mkEnv = (key = 'sk_live_FALSO') => { const kv = {}; return { kv, STRIPE_SECRET_KEY: key, STRIPE_WEBHOOK_SECRET: 'whsec_x', SITE_URL: 'https://meulembra.com.br/', CAL: { get: async (k, t) => (kv[k] == null ? null : t === 'json' ? JSON.parse(kv[k]) : kv[k]), put: async (k, v) => (kv[k] = v) } }; };
const user = (id) => ({ id, ws: id, email: `${id}@x.com`, name: id });
const fake = (calls) => async (url, opt) => { calls.push(new URLSearchParams(opt.body)); return { ok: true, json: async () => ({ url: 'https://checkout.stripe.com/c/x', id: 'cs_x' }) }; };

const ESPERADO = {
  essencial_mes: ['price_1Ujh5iIG4HYDwg3U1FgskChO', 'subscription', 'essencial', 'month'],
  essencial_ano: ['price_1Ujh69IG4HYDwg3UJRMS4IgQ', 'subscription', 'essencial', 'year'],
  pro_mes: ['price_1Ujh6eIG4HYDwg3UdmLhp8PT', 'subscription', 'pro', 'month'],
  pro_ano: ['price_1Ujh72IG4HYDwg3U3fPKiycf', 'subscription', 'pro', 'year'],
  fundador: ['price_1Ujh7XIG4HYDwg3UHQhIea1f', 'payment', 'pro', undefined],
};

test('os 5 planos: checkout com o Price ID certo, modo certo e metadata do plano', async () => {
  for (const [plan, [id, mode]] of Object.entries(ESPERADO)) {
    const calls = []; await createCheckout(mkEnv(), user(`u_${plan}`), { plan, returnUrl: 'https://meulembra.com.br/' }, fake(calls));
    const b = calls[0];
    assert.equal(b.get('line_items[0][price]'), id, plan);
    assert.equal([...b.keys()].some((k) => k.includes('price_data')), false, `${plan} sem price_data`);
    assert.equal(b.get('mode'), mode, plan);
    assert.equal(b.get('metadata[plan]'), plan);
    assert.equal(b.get('success_url'), `https://meulembra.com.br/pago/?p=${plan}`);
  }
});
test('chave de teste nunca usa os Price IDs live (cai para price_data)', async () => {
  const calls = []; await createCheckout(mkEnv('sk_test_FALSO'), user('t1'), { plan: 'pro_mes' }, fake(calls));
  assert.equal(calls[0].get('line_items[0][price]'), null);
  assert.equal(calls[0].get('line_items[0][price_data][unit_amount]'), '1990');
});
test('Pix anual e agenda compartilhada continuam com price_data (sem Price criado / valor variável)', async () => {
  const calls = []; await createCheckout(mkEnv(), user('p1'), { plan: 'pro_ano_pix' }, fake(calls));
  assert.equal(calls[0].get('line_items[0][price_data][unit_amount]'), '17990');
  assert.equal(STRIPE_PRICES.dupla, undefined);
});
test('webhook libera o plano certo em cada um dos 5', async () => {
  const env = mkEnv();
  for (const [plan, [id, mode, tier, interval]] of Object.entries(ESPERADO)) {
    const uid = `w_${plan}`;
    const o = mode === 'payment' ? { client_reference_id: uid, mode, payment_status: 'paid', customer: `cus_${plan}`, metadata: { uid, plan } } : { client_reference_id: uid, mode, customer: `cus_${plan}`, subscription: `sub_${plan}`, metadata: { uid, plan } };
    await handleStripeEvent(env, { type: 'checkout.session.completed', data: { object: o } });
    const st = await billingStatus(env, user(uid));
    assert.equal(st.active, true, plan);
    if (mode === 'payment') assert.equal(st.plan, 'lifetime', plan);
    else { assert.equal(st.plan, 'monthly', plan); assert.equal(st.tier, tier, plan); assert.equal(PLANS[plan].interval, interval); }
  }
});
test('troca de plano no portal (Essencial → Profissional) segue o Price ID', async () => {
  const env = mkEnv(), uid = 'tr1';
  await handleStripeEvent(env, { type: 'checkout.session.completed', data: { object: { client_reference_id: uid, mode: 'subscription', customer: 'cus_tr', subscription: 'sub_tr', metadata: { uid, plan: 'essencial_mes' } } } });
  assert.equal((await billingStatus(env, user(uid))).tier, 'essencial');
  await handleStripeEvent(env, { type: 'customer.subscription.updated', data: { object: { id: 'sub_tr', customer: 'cus_tr', status: 'active', metadata: { uid, plan: 'essencial_mes' }, items: { data: [{ price: { id: STRIPE_PRICES.pro_mes }, current_period_end: Math.floor(Date.now() / 1000) + 30 * 86400 }] } } } });
  assert.equal((await billingStatus(env, user(uid))).tier, 'pro');
  assert.equal(planoDoPrice('price_desconhecido'), null);
});
test('endereço padrão é meulembra.com.br', () => {
  assert.equal(siteBase({}), 'https://meulembra.com.br/');
  assert.equal(siteBase({}, 'https://site-estranho.com/x'), 'https://meulembra.com.br/');
});
