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
const plugin = () => window.Capacitor?.Plugins?.NativePurchases;

/* códigos dos produtos (os mesmos cadastrados no App Store Connect e no Play Console) */
export const PRODUTOS = {
  'essencial-mensal': 'lembra.essencial.mensal', 'essencial-anual': 'lembra.essencial.anual',
  'profissional-mensal': 'lembra.profissional.mensal', 'profissional-anual': 'lembra.profissional.anual',
  pioneiros: 'lembra.pioneiros', dupla: 'lembra.dupla.mensal', equipe: 'lembra.equipe.mensal',
};
/* as chaves da tela de planos (billing.js) → códigos acima */
const CHAVE = { essencial_mes: 'essencial-mensal', essencial_ano: 'essencial-anual', essencial_ano_pix: 'essencial-anual', profissional_mes: 'profissional-mensal', profissional_ano: 'profissional-anual', profissional_ano_pix: 'profissional-anual', pro_mes: 'profissional-mensal', pro_ano: 'profissional-anual', pro_ano_pix: 'profissional-anual', fundador: 'pioneiros', lifetime: 'pioneiros' };

export async function comprarNaLoja(plano) {
  plano = CHAVE[plano] || plano;
  const P = plugin(), id = PRODUTOS[plano];
  if (!P || !id) throw new Error('Compra pela loja indisponível nesta versão.');
  const assinatura = plano !== 'pioneiros';
  const r = await P.purchaseProduct({ productIdentifier: id, productType: assinatura ? 'subs' : 'inapp', quantity: 1 });
  // o servidor valida o recibo com a loja e só então libera
  return api('/billing/store-verify', { plataforma: plataforma(), produto: id, recibo: r.receipt || r.purchaseToken || r.transactionId || '' });
}

/* "Restaurar compras" (obrigatório na Apple): reenvia as compras já feitas para o servidor conferir */
export async function restaurarCompras() {
  const P = plugin();
  if (!P) throw new Error('Disponível só no app das lojas.');
  const r = await P.restorePurchases();
  return api('/billing/store-verify', { plataforma: plataforma(), restaurar: true, compras: r.purchases || r.transactions || [] });
}
