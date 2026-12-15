// Link de resposta: um token aleatório identifica apenas a reserva para este horário.
const tokenValido = id => typeof id === 'string' && /^[a-f0-9]{32}$/.test(id);
const chave = id => 'atend:' + id;
const ttl = 45 * 86400;
export async function criarReserva(env, me, body) {
  if (!tokenValido(body.token) || !/^\d{4}-\d\d-\d\d$/.test(body.date) || !/^([01]\d|2[0-3]):[0-5]\d$/.test(body.time)) return null;
  const anterior = await env.CAL.get(chave(body.token), 'json');
  if (anterior && (anterior.uid !== me.ws || anterior.date !== body.date || anterior.time !== body.time)) return null;
  if (!anterior) await env.CAL.put(chave(body.token), JSON.stringify({uid:me.ws,membro:me.id||me.ws,date:body.date,time:body.time,status:'aguardando'}), {expirationTtl:ttl});
  return {ok:true, numero:env.WA_APP_SECRET && env.WA_VERIFY_TOKEN && env.WA_PHONE_ID ? env.WA_DISPLAY_NUMBER || '' : ''};
}

export const textoAviso = (r, status) => {
  const quando = `${r.date.split('-').reverse().slice(0, 2).join('/')} às ${r.time}`;
  return status === 'confirmado'
    ? { title: 'Cliente confirmou ✓', body: `O atendimento de ${quando} foi confirmado pelo cliente.` }
    : { title: 'Cliente pediu outro horário', body: `O cliente do atendimento de ${quando} pediu para remarcar. Abra o Lembra para combinar.` };
};
/* avisa: função opcional (membro, mensagem) que manda o push ao profissional; só roda quando a resposta é nova */
export async function respostaReserva(env, token, status, avisa) {
  if (!tokenValido(token)) return null;
  const key = chave(token), r = await env.CAL.get(key,'json');
  if (!r) return null;
  if (status && status !== r.status) {
    if (!['confirmado','remarcacao'].includes(status) || r.status !== 'aguardando') return null;
    r.status = status;
    await env.CAL.put(key, JSON.stringify(r), {expirationTtl:ttl});
    if (avisa && r.membro) { try { await avisa(r.membro, { ...textoAviso(r, status), tag: 'atendimento', url: './' }); } catch { /* o aviso nunca atrapalha a resposta do cliente */ } }
  }
  return {date:r.date,time:r.time,status:r.status,numero:env.WA_APP_SECRET && env.WA_VERIFY_TOKEN && env.WA_PHONE_ID ? env.WA_DISPLAY_NUMBER : undefined};
}

// Meta entrega mensagens somente depois que o titular vincula o número e assina messages.
export async function webhookWhatsApp(req, env) {
  if (!env.WA_VERIFY_TOKEN || !env.WA_APP_SECRET || !env.WA_PHONE_ID) return new Response('Integração pendente', {status:503});
  if (req.method === 'GET') {
    const q = new URL(req.url).searchParams;
    return q.get('hub.mode') === 'subscribe' && q.get('hub.verify_token') === env.WA_VERIFY_TOKEN
      ? new Response(q.get('hub.challenge')) : new Response(null,{status:403});
  }
  if (req.method !== 'POST') return new Response(null,{status:405});
  const signature = req.headers.get('x-hub-signature-256') || '';
  if (!/^sha256=[a-f0-9]{64}$/.test(signature)) return new Response(null,{status:403});
  const raw = await req.arrayBuffer();
  if(raw.byteLength>262144)return new Response(null,{status:413});
  const key = await crypto.subtle.importKey('raw',new TextEncoder().encode(env.WA_APP_SECRET),{name:'HMAC',hash:'SHA-256'},false,['verify']);
  const bytes = Uint8Array.from(signature.slice(7).match(/../g), hex=>parseInt(hex,16));
  if (!await crypto.subtle.verify('HMAC',key,bytes,raw)) return new Response(null,{status:403});
  const event = JSON.parse(new TextDecoder().decode(raw));
  for (const entry of event.entry || []) for (const change of entry.changes || []) {
    if (change.value?.metadata?.phone_number_id !== env.WA_PHONE_ID) continue;
    for (const m of change.value.messages || []) {
      const match = /^(Confirmar|Remarcar) ([a-f0-9]{32})$/i.exec(m.text?.body?.trim() || '');
      if (match) await respostaReserva(env,match[2],match[1].toLowerCase()==='confirmar'?'confirmado':'remarcacao');
    }
  }
  return new Response('OK');
}
