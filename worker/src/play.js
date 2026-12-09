/* Compras feitas no app da Google Play (Google Play Billing).
   O app manda o purchaseToken; o servidor confere direto com a Google (Google Play Developer API),
   confirma (acknowledge) e só então libera o plano. Sem a chave GOOGLE_PLAY_SERVICE_ACCOUNT nada é liberado.
   Renovação e cancelamento: o status é conferido de novo com a Google quando o prazo está perto de vencer. */
import { PLANS, getBill, putBill } from './billing.js';

export const PACOTE = 'br.com.meulembra.app';
/* códigos cadastrados no Play Console → planos do Lembra */
export const PRODUTO_PLANO = {
  'lembra.essencial.mensal': 'essencial_mes', 'lembra.essencial.anual': 'essencial_ano',
  'lembra.profissional.mensal': 'pro_mes', 'lembra.profissional.anual': 'pro_ano',
  'lembra.pioneiros': 'fundador', 'lembra.dupla.mensal': 'dupla', 'lembra.equipe.mensal': 'equipe',
};
const API = 'https://androidpublisher.googleapis.com/androidpublisher/v3/applications';

const hex = (buf) => [...new Uint8Array(buf)].map((x) => x.toString(16).padStart(2, '0')).join('');
const sha = async (t) => hex(await crypto.subtle.digest('SHA-256', new TextEncoder().encode(t)));
/** identificador da conta que vai junto na compra (obfuscatedAccountId): liga a compra a quem pagou */
export const contaPlay = (uid) => sha(`lembra-play:${uid}`).then((h) => h.slice(0, 64));

const b64url = (data) => btoa(typeof data === 'string' ? data : String.fromCharCode(...new Uint8Array(data))).replace(/=+$/, '').replace(/\+/g, '-').replace(/\//g, '_');
let _tok = null;
async function acesso(env, fetchImpl) {
  if (_tok && _tok.exp > Date.now() + 60e3 && _tok.k === env.GOOGLE_PLAY_SERVICE_ACCOUNT) return _tok.v;
  const sa = JSON.parse(env.GOOGLE_PLAY_SERVICE_ACCOUNT);
  const agora = Math.floor(Date.now() / 1000);
  const corpo = `${b64url(JSON.stringify({ alg: 'RS256', typ: 'JWT' }))}.${b64url(JSON.stringify({ iss: sa.client_email, scope: 'https://www.googleapis.com/auth/androidpublisher', aud: 'https://oauth2.googleapis.com/token', iat: agora, exp: agora + 3600 }))}`;
  const der = Uint8Array.from(atob(sa.private_key.replace(/-----[^-]+-----/g, '').replace(/\s+/g, '')), (c) => c.charCodeAt(0));
  const chave = await crypto.subtle.importKey('pkcs8', der, { name: 'RSASSA-PKCS1-v1_5', hash: 'SHA-256' }, false, ['sign']);
  const ass = await crypto.subtle.sign('RSASSA-PKCS1-v1_5', chave, new TextEncoder().encode(corpo));
  const r = await fetchImpl('https://oauth2.googleapis.com/token', { method: 'POST', headers: { 'content-type': 'application/x-www-form-urlencoded' }, body: new URLSearchParams({ grant_type: 'urn:ietf:params:oauth:grant-type:jwt-bearer', assertion: `${corpo}.${b64url(ass)}` }) });
  const j = await r.json();
  if (!j.access_token) throw Object.assign(new Error('Não consegui falar com a Google Play agora.'), { status: 502 });
  _tok = { v: j.access_token, exp: Date.now() + (j.expires_in || 3600) * 1000, k: env.GOOGLE_PLAY_SERVICE_ACCOUNT };
  return _tok.v;
}
async function gp(env, fetchImpl, caminho, metodo = 'GET') {
  const r = await fetchImpl(`${API}/${PACOTE}/${caminho}`, { method: metodo, headers: { authorization: `Bearer ${await acesso(env, fetchImpl)}`, 'content-type': 'application/json' }, ...(metodo === 'POST' ? { body: '{}' } : {}) });
  if (metodo === 'POST') return r.ok;
  const j = await r.json().catch(() => ({}));
  if (!r.ok) throw Object.assign(new Error(r.status === 404 || r.status === 400 ? 'Compra não encontrada na Google Play.' : 'Não consegui conferir a compra com a Google Play agora.'), { status: r.status === 404 || r.status === 400 ? 400 : 502 });
  return j;
}

/** confere um purchaseToken com a Google, confirma e libera o plano na conta. Devolve o plano liberado. */
export async function verificaPlay(env, uid, { produto, token }, fetchImpl = fetch, now = Date.now()) {
  if (!env.GOOGLE_PLAY_SERVICE_ACCOUNT) throw Object.assign(new Error('A compra pela Google Play ainda está sendo ativada. Tente de novo mais tarde.'), { status: 503 });
  const plano = PRODUTO_PLANO[produto], P = PLANS[plano];
  if (!P || !token || token.length > 4096) throw Object.assign(new Error('Compra inválida.'), { status: 400 });
  // um recibo vale para uma conta só
  const chave = `play:${await sha(token)}`, dono = await env.CAL.get(chave);
  if (dono && dono !== uid) throw Object.assign(new Error('Esta compra já está ligada a outra conta do Lembra.'), { status: 409 });
  const conta = await contaPlay(uid);
  const t = encodeURIComponent(token), pid = encodeURIComponent(produto);
  const b = (await getBill(env, uid)) || { uid, createdAt: now };

  if (P.mode === 'payment') { // Pioneiros: compra única
    const c = await gp(env, fetchImpl, `purchases/products/${pid}/tokens/${t}`);
    if (c.purchaseState !== 0) throw Object.assign(new Error(c.purchaseState === 2 ? 'O pagamento ainda está pendente na Google Play.' : 'Esta compra foi cancelada.'), { status: 402 });
    if (c.obfuscatedExternalAccountId && c.obfuscatedExternalAccountId !== conta) throw Object.assign(new Error('Esta compra pertence a outra conta.'), { status: 409 });
    if (c.acknowledgementState === 0) await gp(env, fetchImpl, `purchases/products/${pid}/tokens/${t}:acknowledge`, 'POST');
    if (!b.lifetime && P.founder) await env.CAL.put('founders-count', String(Number(await env.CAL.get('founders-count') || 0) + 1));
    Object.assign(b, { lifetime: true, founder: !!P.founder || b.founder, lifetimeAt: b.lifetimeAt || now, lifetimePlay: token, tier: 'pro', pending: null });
  } else { // assinatura
    const s = await gp(env, fetchImpl, `purchases/subscriptionsv2/tokens/${t}`);
    const conta2 = s.externalAccountIdentifiers?.obfuscatedExternalAccountId;
    if (conta2 && conta2 !== conta) throw Object.assign(new Error('Esta assinatura pertence a outra conta.'), { status: 409 });
    const ate = Math.max(0, ...(s.lineItems || []).map((l) => Date.parse(l.expiryTime) || 0));
    const viva = ['SUBSCRIPTION_STATE_ACTIVE', 'SUBSCRIPTION_STATE_IN_GRACE_PERIOD'].includes(s.subscriptionState) || (s.subscriptionState === 'SUBSCRIPTION_STATE_CANCELED' && ate > now);
    if (s.acknowledgementState === 'ACKNOWLEDGEMENT_STATE_PENDING' && viva) await gp(env, fetchImpl, `purchases/subscriptions/${pid}/tokens/${t}:acknowledge`, 'POST');
    const cancela = s.subscriptionState === 'SUBSCRIPTION_STATE_CANCELED' ? ate : null;
    if (P.addon) b.addon = { plan: plano, subActive: viva, paidUntil: ate, play: token, playProduct: produto, cancelAt: cancela, since: b.addon?.since || now };
    else Object.assign(b, { subActive: viva, paidUntil: ate, tier: P.tier, interval: P.interval, subSource: 'play', playToken: token, playProduct: produto, cancelAt: cancela, playChecked: now });
  }
  b.updatedAt = now;
  await putBill(env, uid, b);
  await env.CAL.put(chave, uid);
  return plano;
}

/** assinatura da Play perto de vencer (ou vencida): pergunta à Google se renovou ou foi cancelada (no máximo a cada 6 h) */
export async function atualizaPlay(env, uid, fetchImpl = fetch, now = Date.now()) {
  if (!env.GOOGLE_PLAY_SERVICE_ACCOUNT) return;
  const b = await getBill(env, uid);
  const itens = [];
  if (b?.subSource === 'play' && b.playToken && (b.paidUntil || 0) < now + 864e5 && (b.playChecked || 0) < now - 6 * 36e5) itens.push([b.playProduct, b.playToken]);
  if (b?.addon?.play && (b.addon.paidUntil || 0) < now + 864e5 && (b.addon.playChecked || 0) < now - 6 * 36e5) itens.push([b.addon.playProduct, b.addon.play]);
  for (const [produto, token] of itens) {
    try { await verificaPlay(env, uid, { produto, token }, fetchImpl, now); }
    catch (e) {
      console.log('play: reconferir', e.message);
      const x = await getBill(env, uid); if (!x) continue;
      if (x.playToken === token) x.playChecked = now; else if (x.addon) x.addon.playChecked = now;
      await putBill(env, uid, x);
    }
  }
}
