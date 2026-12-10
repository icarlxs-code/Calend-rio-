/* Regras puras do app nativo (sem Capacitor): testadas em test/fase2-nativo.test.js.
   - em que canal de notificação cada aviso cai
   - quais avisos viram alarme em tela cheia
   - o que o widget "Hoje" mostra (alguns dias de uma vez, para a meia-noite funcionar com o app fechado)
   - para onde vai cada link do Lembra aberto de fora (App Links) */

export const CANAIS = [
  { id: 'lembra-lembretes', name: 'Lembretes', description: 'Antes e na hora dos seus compromissos', importance: 5, sound: 'sininho.ogg', vibration: true, visibility: 1, lights: true, lightColor: '#FF6A1A' },
  { id: 'lembra-agenda', name: 'Agenda', description: 'O resumo do dia de manhã e o de amanhã à noite', importance: 3, sound: 'sininho.ogg', vibration: false, visibility: 1 },
  { id: 'lembra-social', name: 'Social', description: 'Amigos, mensagens e avisos do parceiro', importance: 4, sound: 'sininho.ogg', vibration: true, visibility: 0 },
  { id: 'lembra-novidades', name: 'Novidades', description: 'O que chegou de novo no Lembra (raramente)', importance: 2, vibration: false, visibility: 1 },
];
export const CANAL_ANTIGO = 'lembra-sininho';

export function canalDe(i = {}) {
  const t = String(i.tag || ''), k = String(i.kind || '');
  if (k === 'daily' || /^(daily-|p-manha|p-noite)/.test(t)) return 'lembra-agenda';
  if (k === 'social' || /^(parc-|meta-|amigo|msg|social|junto)/.test(t)) return 'lembra-social';
  if (k === 'novidades' || /^novidade/.test(t)) return 'lembra-novidades';
  return 'lembra-lembretes';
}

/* aviso "na hora" de um compromisso (trabalho: r_<ev>_0_...; pessoal: p-<id>-<data>-m0) */
export function ehNaHora(i = {}) {
  const id = String(i.id || '');
  return /^r_.+_0_\d{12}_/.test(id) || /^p-.+-\d{4}-\d{2}-\d{2}-m0$/.test(id);
}

/* De onde veio o aviso: { ev } para o trabalho, { p, d } para o pessoal */
export function origem(i = {}) {
  const u = String(i.url || '');
  const e = u.match(/#\/e\/([^/?#]+)/);
  if (e) return { ev: e[1] };
  const p = u.match(/#\/p\/([^/?#]+)\/(\d{4}-\d{2}-\d{2})/);
  if (p && p[1] !== 'hoje') return { p: p[1], d: p[2] };
  return {};
}

/** Separa os avisos: os "na hora" viram alarme em tela cheia (se a pessoa ligou); o resto segue como notificação. */
export function separaAlarmes(itens = [], ligado = false) {
  if (!ligado) return { locais: itens, alarmes: [] };
  const locais = [], alarmes = [];
  for (const i of itens) {
    const o = origem(i);
    if (ehNaHora(i) && (o.ev || o.p)) {
      alarmes.push({ id: String(i.id), at: i.at, titulo: i.title || 'Hora do compromisso', texto: i.body || '', url: String(i.url || '').replace(/^\.?\/?/, ''), ev: o.ev || `p:${o.p}`, data: o.d || '' });
    } else locais.push(i);
  }
  return { locais, alarmes: alarmes.slice(0, 40) };
}

const COR_PADRAO = '#FF6B1A';
const corOk = (c) => (/^#[0-9a-f]{6}$/i.test(String(c || '')) ? c : COR_PADRAO);
const hm = (t) => (/^\d{2}:\d{2}$/.test(String(t || '')) ? t : '');

/**
 * Dados do widget: { v, em, dias: { 'AAAA-MM-DD': [{ id, h, titulo, sub, cor, feito, url }] } }
 * trabalho: [{ ev, cor, tipo }] · pessoal: [{ item, date, done, cor, discreto }]
 */
export function montaWidget({ trabalho = [], pessoal = [], dias = [], agora = Date.now() } = {}) {
  const out = {};
  for (const d of dias) out[d] = [];
  for (const { ev, cor, tipo } of trabalho) {
    if (!ev || !out[ev.date] || ev.deletedAt) continue;
    out[ev.date].push({ id: `e_${ev.id}`, h: hm(ev.time), titulo: String(ev.title || tipo || 'Compromisso').slice(0, 80), sub: String(ev.location || '').slice(0, 60), cor: corOk(cor), feito: ev.status === 'feito', url: `#/e/${ev.id}` });
  }
  for (const { item, date, done, cor, discreto, rotulo } of pessoal) {
    if (!item || !out[date]) continue;
    out[date].push({ id: `p_${item.id}_${date}`, h: hm(item.time), titulo: discreto ? (rotulo || 'Um cuidado seu') : String(item.title || 'Lembrete').slice(0, 80), sub: discreto ? '' : String(item.place || item.location || '').slice(0, 60), cor: corOk(cor), feito: !!done, url: `#/p/${item.id}/${date}` });
  }
  for (const d of dias) {
    out[d].sort((a, b) => (a.h || '00:00-').localeCompare(b.h || '00:00-') || a.titulo.localeCompare(b.titulo));
    out[d] = out[d].slice(0, 40);
  }
  return { v: 1, em: agora, dias: out };
}

/** Link do Lembra aberto de fora (App Link): devolve o hash que o app entende, ou null para deixar no navegador. */
export function rotaDeLink(url) {
  let u; try { u = new URL(url); } catch { return null; }
  if (!/^(www\.)?meulembra\.com\.br$/.test(u.hostname)) return null;
  const path = u.pathname.replace(/\/+$/, '/') || '/';
  if (/^\/convite\/?$/.test(path) && u.hash.length > 1) return `#/convite/${u.hash.slice(1).replace(/^\/?/, '')}`;
  if (path === '/' || path === '/index.html') {
    if (u.search && !/^\?(utm_[^&]*(&utm_[^&]*)*)?$/.test(u.search)) return null; // senha nova, pagamento etc.: o site cuida
    return u.hash && u.hash.length > 2 ? u.hash : '#/';
  }
  return null;
}

/** pt-BR: "2 pendentes" */
export const pendentesTxt = (n) => (n === 0 ? 'Tudo feito' : n === 1 ? '1 pendente' : `${n} pendentes`);
