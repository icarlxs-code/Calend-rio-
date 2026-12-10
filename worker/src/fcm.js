/* Avisos no app Android pela nuvem (Firebase Cloud Messaging, API HTTP v1), só com WebCrypto.
   - A chave da conta de serviço fica SÓ no segredo do Worker FCM_SERVICE_ACCOUNT (nunca no código nem no app).
   - Sem o segredo: nada sai pelo FCM e nada quebra (os avisos do navegador seguem iguais).
   - O app guarda o "token" do aparelho junto dos outros aparelhos da pessoa (dev:{pessoa}), com fcm no lugar
     de subscription; token que o Google diz que não existe mais sai sozinho (como as inscrições vencidas). */
export const ligado = (env) => !!(env && env.FCM_SERVICE_ACCOUNT);
const ESCOPO = 'https://www.googleapis.com/auth/firebase.messaging';
const b64url = (data) => btoa(typeof data === 'string' ? data : String.fromCharCode(...new Uint8Array(data))).replace(/=+$/, '').replace(/\+/g, '-').replace(/\//g, '_');

/** puro: token de aparelho com cara de token (letras, números, : - _ .) */
export const tokenOk = (t) => typeof t === 'string' && t.length >= 20 && t.length <= 400 && /^[\w:.-]+$/.test(t);

/* canal do Android onde o aviso cai (o mesmo que o app usa para os avisos do próprio celular) */
export function canalDe(tag = '') {
  const t = String(tag);
  if (/^(daily-|p-manha|p-noite)/.test(t)) return 'lembra-agenda';
  if (/^(parc-|meta-|amigo|msg|social|junto|story|visita|frase|rank|torcida|reac)/.test(t)) return 'lembra-social';
  if (/^(novidade|versao|atualiza|vitalicio)/.test(t)) return 'lembra-novidades';
  return 'lembra-lembretes';
}

/** puro: a mensagem do FCM v1 a partir do mesmo aviso que vai para o navegador */
export function mensagem(token, msg = {}) {
  const data = { url: String(msg.url || './'), tag: String(msg.tag || '') };
  return {
    message: {
      token,
      notification: { title: String(msg.title || 'Lembra').slice(0, 120), body: String(msg.body || '').slice(0, 300) },
      data,
      android: {
        priority: 'HIGH',
        ttl: '3600s',
        ...(msg.tag ? { collapse_key: String(msg.tag).slice(0, 60) } : {}),
        notification: { channel_id: canalDe(msg.tag), icon: 'ic_stat_lembra', color: '#FF6A1A', ...(msg.tag ? { tag: String(msg.tag).slice(0, 60) } : {}) },
      },
    },
  };
}

let _tok = null;
async function acesso(env, fetchImpl) {
  if (_tok && _tok.exp > Date.now() + 60e3 && _tok.k === env.FCM_SERVICE_ACCOUNT) return { v: _tok.v, projeto: _tok.p };
  const sa = JSON.parse(env.FCM_SERVICE_ACCOUNT);
  const agora = Math.floor(Date.now() / 1000);
  const corpo = `${b64url(JSON.stringify({ alg: 'RS256', typ: 'JWT' }))}.${b64url(JSON.stringify({ iss: sa.client_email, scope: ESCOPO, aud: 'https://oauth2.googleapis.com/token', iat: agora, exp: agora + 3600 }))}`;
  const der = Uint8Array.from(atob(sa.private_key.replace(/-----[^-]+-----/g, '').replace(/\s+/g, '')), (c) => c.charCodeAt(0));
  const chave = await crypto.subtle.importKey('pkcs8', der, { name: 'RSASSA-PKCS1-v1_5', hash: 'SHA-256' }, false, ['sign']);
  const ass = await crypto.subtle.sign('RSASSA-PKCS1-v1_5', chave, new TextEncoder().encode(corpo));
  const r = await fetchImpl('https://oauth2.googleapis.com/token', { method: 'POST', headers: { 'content-type': 'application/x-www-form-urlencoded' }, body: new URLSearchParams({ grant_type: 'urn:ietf:params:oauth:grant-type:jwt-bearer', assertion: `${corpo}.${b64url(ass)}` }), signal: AbortSignal.timeout(10000) });
  const j = await r.json().catch(() => ({}));
  if (!j.access_token) throw new Error(`fcm: sem acesso (${r.status})`);
  _tok = { v: j.access_token, exp: Date.now() + (j.expires_in || 3600) * 1000, k: env.FCM_SERVICE_ACCOUNT, p: sa.project_id || env.PROJECT_ID };
  return { v: _tok.v, projeto: _tok.p };
}
export const _zeraAcesso = () => { _tok = null; };

/** Envia um aviso para um aparelho. Devolve um status como o do Web Push: 2xx ok, 410 = token morto (sai da lista). */
export async function envia(env, token, msg, fetchImpl = fetch) {
  if (!ligado(env)) return 0;
  const vai = async () => {
    const a = await acesso(env, fetchImpl);
    return fetchImpl(`https://fcm.googleapis.com/v1/projects/${a.projeto}/messages:send`, { method: 'POST', headers: { authorization: `Bearer ${a.v}`, 'content-type': 'application/json' }, body: JSON.stringify(mensagem(token, msg)), signal: AbortSignal.timeout(10000) });
  };
  let r = await vai();
  if (r.status === 401) { _tok = null; r = await vai(); } // acesso venceu antes da hora: pega outro uma vez
  if (r.status < 300) return r.status;
  const j = await r.json().catch(() => ({}));
  const cod = JSON.stringify(j?.error?.details || []) + String(j?.error?.status || '');
  // o Google diz que o aparelho não existe mais (desinstalou, limpou os dados) ou o token é inválido
  if (r.status === 404 || /UNREGISTERED/.test(cod) || (r.status === 400 && /registration token|INVALID_ARGUMENT/i.test(JSON.stringify(j)) && /token/i.test(JSON.stringify(j)))) return 410;
  return r.status;
}
