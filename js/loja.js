/* Compra dentro do app das lojas (Apple App Store / Google Play), exigida pelas regras 3.1.1 (Apple) e
   "Pagamentos" (Google) para assinaturas digitais. Só é usado dentro do app nativo (Capacitor);
   no site continua a Stripe. O plugin usado é o @capgo/native-purchases (gratuito, código aberto).
   Depois da compra, o servidor confere o recibo direto com a Apple/Google (/billing/store-verify)
   e só então libera o plano: o app nunca libera nada sozinho. */
import { api } from './avisos.js';

export const nativo = () => !!(window.Capacitor && window.Capacitor.isNativePlatform && window.Capacitor.isNativePlatform());
/* app da Google Play empacotado como TWA (o site aberto pelo Chrome dentro do app): a primeira abertura
   chega com referrer android-app://br.com.meulembra.app; guardamos para as próximas navegações */
export const twa = () => {
  try {
    if (/^android-app:\/\/br\.com\.meulembra\.app/.test(document.referrer || '')) sessionStorage.setItem('lembra-twa', '1');
    return sessionStorage.getItem('lembra-twa') === '1';
  } catch { return false; }
};
export const plataforma = () => (nativo() ? window.Capacitor.getPlatform() : 'web'); // 'ios' | 'android' | 'web'
const mod = () => import('@capgo/native-purchases');
/* plano base das assinaturas no Play Console (o mesmo id em todos os produtos) */
export const PLANO_BASE = 'padrao';

/* códigos dos produtos (os mesmos cadastrados no Play Console) */
export const PRODUTOS = {
  'essencial-mensal': 'lembra.essencial.mensal', 'essencial-anual': 'lembra.essencial.anual',
  'profissional-mensal': 'lembra.profissional.mensal', 'profissional-anual': 'lembra.profissional.anual',
  pioneiros: 'lembra.pioneiros', dupla: 'lembra.dupla.mensal', equipe: 'lembra.equipe.mensal',
};
/* as chaves da tela de planos (billing.js) → códigos acima */
const CHAVE = { essencial_mes: 'essencial-mensal', essencial_ano: 'essencial-anual', essencial_ano_pix: 'essencial-anual', profissional_mes: 'profissional-mensal', profissional_ano: 'profissional-anual', profissional_ano_pix: 'profissional-anual', pro_mes: 'profissional-mensal', pro_ano: 'profissional-anual', pro_ano_pix: 'profissional-anual', fundador: 'pioneiros', lifetime: 'pioneiros' };
const cancelou = (e) => /cancel/i.test(String(e?.message || e?.code || e));

export async function comprarNaLoja(plano) {
  plano = CHAVE[plano] || plano;
  const id = PRODUTOS[plano];
  if (!nativo() || !id) throw new Error('Compra pela loja indisponível nesta versão.');
  const { NativePurchases: P, PURCHASE_TYPE } = await mod();
  if (!(await P.isBillingSupported().catch(() => ({ isBillingSupported: false }))).isBillingSupported) throw new Error('A Google Play não está disponível neste celular.');
  const assinatura = plano !== 'pioneiros';
  const { conta } = await api('/billing/store-conta', {});
  let r;
  try {
    r = await P.purchaseProduct({ productIdentifier: id, ...(assinatura ? { planIdentifier: PLANO_BASE } : {}), productType: assinatura ? PURCHASE_TYPE.SUBS : PURCHASE_TYPE.INAPP, quantity: 1, appAccountToken: conta, autoAcknowledgePurchases: false });
  } catch (e) { if (cancelou(e)) throw Object.assign(new Error('Compra cancelada.'), { cancelada: true }); throw new Error('A Google Play não concluiu a compra. Tente de novo.'); }
  // o servidor confere com a Google e só então libera (e confirma a compra, senão a Google devolve o dinheiro)
  const v = await api('/billing/store-verify', { plataforma: 'android', produto: id, recibo: r.purchaseToken || r.transactionId || '' });
  if (v.error) throw new Error(v.error);
  return v;
}

/* "Restaurar compras": reenvia as compras ativas desta conta Google para o servidor conferir */
export async function restaurarCompras() {
  if (!nativo()) throw new Error('Disponível só no app.');
  const { NativePurchases: P, PURCHASE_TYPE } = await mod();
  const [a, b] = await Promise.all([P.getPurchases({ productType: PURCHASE_TYPE.SUBS }).catch(() => ({ purchases: [] })), P.getPurchases({ productType: PURCHASE_TYPE.INAPP }).catch(() => ({ purchases: [] }))]);
  const compras = [...(a.purchases || []), ...(b.purchases || [])].map((c) => ({ produto: c.productIdentifier, token: c.purchaseToken || c.transactionId })).filter((c) => c.token && Object.values(PRODUTOS).includes(c.produto));
  if (!compras.length) throw new Error('Não achei compras do Lembra nesta conta Google.');
  const v = await api('/billing/store-verify', { plataforma: 'android', restaurar: true, compras });
  if (v.error) throw new Error(v.error);
  return v;
}
/* cancelar ou trocar a assinatura: tela da própria Google Play */
export async function gerenciarNaLoja() {
  try { const { NativePurchases: P } = await mod(); await P.manageSubscriptions(); }
  catch { location.href = 'https://play.google.com/store/account/subscriptions?package=br.com.meulembra.app'; }
}
