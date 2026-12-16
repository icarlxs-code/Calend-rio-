/* Memória do Lembra (conceito Hindsight, implementado aqui, sem terceiros).
   - Só existe com consentimento da própria pessoa; sem ele nada é guardado.
   - Cada lembrança é "confirmada" (a pessoa disse/aprovou) ou "inferida" (o app deduziu).
   - Saúde e finanças são protegidas: nunca entram como inferidas.
   - A pessoa vê, edita e apaga tudo. O banco principal continua sendo a fonte da verdade:
     isto é só contexto para o assistente, nunca decide avisos (que seguem determinísticos). */
export const CATS = ['rotina', 'preferencia', 'pessoas', 'trabalho', 'saude', 'financas', 'outro'];
export const PROTEGIDAS = ['saude', 'financas'];
export const MAX = 200;
const INJECAO = /ignor\w*\s+(as\s+|todas\s+)?(instru|regras|anterior)|ignore\s+(all\s+)?previous|system\s*prompt|<\/?(script|system)|\bjailbreak\b/i;

export function vazia() { return { consent: false, itens: [] }; }

export function limpaItem(x, now = Date.now()) {
  if (!x || typeof x !== 'object') return null;
  const texto = String(x.texto || '').replace(/[\u0000-\u001f]/g, ' ').replace(/\s+/g, ' ').trim().slice(0, 200);
  if (texto.length < 2 || INJECAO.test(texto)) return null;
  const cat = CATS.includes(x.cat) ? x.cat : 'outro';
  const tipo = x.tipo === 'inferido' ? 'inferido' : 'confirmado';
  if (tipo === 'inferido' && PROTEGIDAS.includes(cat)) return null; // protegido: só se a pessoa confirmar
  const id = /^[a-z0-9]{6,24}$/.test(x.id || '') ? x.id : Math.random().toString(36).slice(2, 12);
  return { id, texto, cat, tipo, at: Number.isFinite(x.at) ? x.at : now };
}

/** aplica uma ação da própria pessoa e devolve o novo estado (puro, testável) */
export function aplica(estado, acao, now = Date.now()) {
  const m = estado && Array.isArray(estado.itens) ? { consent: !!estado.consent, itens: estado.itens.slice() } : vazia();
  switch (acao && acao.op) {
    case 'consentir': m.consent = true; return m;
    case 'revogar': return vazia(); // retirar o consentimento apaga tudo
    case 'apagarTudo': return { consent: m.consent, itens: [] };
    case 'apagar': m.itens = m.itens.filter((i) => i.id !== acao.id); return m;
    case 'confirmar': m.itens = m.itens.map((i) => (i.id === acao.id ? { ...i, tipo: 'confirmado' } : i)); return m;
    case 'adicionar': case 'editar': {
      if (!m.consent) return m;
      const it = limpaItem({ ...acao.item, id: acao.op === 'editar' ? acao.id : undefined, tipo: acao.op === 'editar' ? 'confirmado' : acao.item && acao.item.tipo }, now);
      if (!it) return m;
      const dup = m.itens.findIndex((i) => i.id === it.id || i.texto.toLowerCase() === it.texto.toLowerCase());
      if (dup >= 0) m.itens[dup] = { ...m.itens[dup], ...it, id: m.itens[dup].id }; else m.itens.unshift(it);
      m.itens = m.itens.slice(0, MAX); return m;
    }
    default: return m;
  }
}

/** contexto curto para o assistente: só com consentimento, confirmadas primeiro, sem protegidas inferidas */
export function contexto(estado, max = 12) {
  if (!estado || !estado.consent) return [];
  return estado.itens.slice().sort((a, b) => (a.tipo === b.tipo ? b.at - a.at : a.tipo === 'confirmado' ? -1 : 1)).slice(0, max).map((i) => i.texto);
}

export async function rotaMemoria(env, uid, body, now = Date.now()) {
  const k = `mem:${uid}`, atual = (await env.CAL.get(k, 'json')) || vazia();
  if (!body || !body.op || body.op === 'ver') return { ok: true, memoria: atual, cats: CATS, protegidas: PROTEGIDAS };
  const novo = aplica(atual, body, now);
  if (!novo.consent && !novo.itens.length) await env.CAL.delete(k); else await env.CAL.put(k, JSON.stringify(novo));
  return { ok: true, memoria: novo };
}
