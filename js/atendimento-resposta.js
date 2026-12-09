import { store } from './store.js';
import { api, server } from './avisos.js';

export function reservaAtual(e) {
  const r=e?.respostaCliente;
  return r && r.date===e.date && r.time===e.time ? r : null;
}
export async function linkDoAtendimento(evento) {
  if(store.mode!=='cloud') return null;
  const r=reservaAtual(evento) || {date:evento.date,time:evento.time,token:crypto.randomUUID().replaceAll('-','')};
  await api('/atendimento/criar',r);
  const atual=store.event(evento.id);
  if (!atual || atual.date!==r.date || atual.time!==r.time) return null;
  if (!reservaAtual(atual)) await store.upsert('events',{...atual,respostaCliente:r});
  const salvo = reservaAtual(store.event(evento.id));
  if (!salvo || salvo.token !== r.token) return null;
  const url=new URL('atendimento/', document.baseURI);
  url.hash=new URLSearchParams({r:r.token});
  return url.href;
}
export async function sincronizaRespostas() {
  if(store.mode!=='cloud'||document.hidden||!navigator.onLine)return;
  const eventos=store.state.events.filter(e=>e.atendimento==='aguardando' && reservaAtual(e) && store.canEdit('events',e));
  for(const e of eventos) {
    try {
      const r=await fetch(server()+'/public/atendimento',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({token:e.respostaCliente.token})});
      if(!r.ok)continue;
      const {status}=await r.json(), atual=store.event(e.id);
      if(['confirmado','remarcacao'].includes(status) && atual?.atendimento==='aguardando' && reservaAtual(atual)?.token===e.respostaCliente.token)
        await store.upsert('events',{...atual,atendimento:status});
    } catch { return; }
  }
}
