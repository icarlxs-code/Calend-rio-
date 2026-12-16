/* Lembra Intelligence · adaptador do app (espaço pessoal). Mesmo contrato do armazenamento simulado:
   versaoDe(id) · jaFeito(chave) · executa(item, chave) · desfaz(registro) · contaAtual()
   - Só é chamado depois do toque em Confirmar no cartão atual (rascunho.js confere token, conta e versões antes).
   - Cada item criado leva a chave do lote (ik): repetir o mesmo Confirmar acha o que já foi gravado e não duplica.
   - Lê o retrato (retratoApp) sem gravar nada.
   - Dose: marca "tomei" no histórico do remédio (desfazer volta o remédio como estava).
   - Convite: usa o Juntos (amigos do Lembra); desfazer manda a lista de convidados de antes.
   - Repetição: "só esta" pula a data; "as próximas" encerra a série na véspera (ou apaga se for a primeira). */
import { personal, savePersonal, removePersonal, restorePersonal, guessCat, occursOn } from '../personal.js';
import { store } from '../store.js';
import { dosesDoDia, marca, ehAnticoncepcional } from '../remedios-calc.js';
import { amigosGuardados, meusAmigos, convida } from '../juntos.js';
import { todayKey, addDays } from '../utils.js';

const hm = (m) => (m == null ? null : `${String(Math.floor(m / 60)).padStart(2, '0')}:${String(m % 60).padStart(2, '0')}`);
const paraMin = (t) => (typeof t === 'string' && /^\d{1,2}:\d{2}/.test(t) ? Number(t.slice(0, t.indexOf(':'))) * 60 + Number(t.slice(t.indexOf(':') + 1, t.indexOf(':') + 3)) : null);
const ehFin = (x) => x.cat === 'pagar' || x.cat === 'receber' || !!x.fin;
const REP = { mensal: 'monthly', monthly: 'monthly', semanal: 'weekly', weekly: 'weekly', diario: 'daily', daily: 'daily', anual: 'yearly', yearly: 'yearly' };
export const contaDoApp = () => (store.user && store.user.uid) || (store.mode === 'cloud' ? '' : 'local');

/* repetição vira as próximas datas (60 dias); item comum fica na sua data */
function expande(L) {
  const hoje = todayKey(), fim = addDays(hoje, 60), out = [];
  for (const x of L) {
    if (!x.repeat || x.repeat === 'none') { out.push([x, x.date]); continue; }
    let n = 0;
    for (let d = x.date > hoje ? x.date : hoje; d <= fim && n < 12; d = addDays(d, 1)) if (occursOn(x, d)) { out.push([x, d]); n++; }
  }
  return out;
}
/* doses de ontem, hoje e amanhã (id = remédio|dia|hora) */
function dosesRetrato() {
  const hoje = todayKey(), out = [];
  for (const r of personal.items.filter((x) => x.kind === 'remedio')) {
    for (const d of [addDays(hoje, -1), hoje, addDays(hoje, 1)]) for (const x of dosesDoDia(r, d)) out.push({ id: `${r.id}|${d}|${x.h}`, remedio: String(r.nome || 'Remédio').slice(0, 60), data: d, hora: paraMin(x.h), tomada: x.s === 'tomei', versao: r.updatedAt || 0 });
  }
  return out;
}
/* retrato SÓ DE LEITURA para o motor */
export function retratoApp() {
  const L = personal.events || [];
  return {
    eventos: expande(L.filter((x) => !ehFin(x) && x.date)).map(([x, data]) => { const ini = paraMin(x.time); return { id: x.id, titulo: String(x.title || x.text || '').slice(0, 120), data, inicio: ini, fim: ini != null && Number(x.duration) > 0 ? ini + Number(x.duration) : null, serie: !!(x.repeat && x.repeat !== 'none'), versao: x.updatedAt || 0 }; }),
    financas: L.filter((x) => ehFin(x) && x.date).map((x) => ({ id: x.id, titulo: String(x.title || '').slice(0, 120), data: x.date, valorCentavos: Math.round((Number(x.valor) || 0) * 100), tipo: x.cat === 'receber' || x.fin === 'in' ? 'in' : 'out', pago: !!x.done, versao: x.updatedAt || 0 })),
    doses: dosesRetrato(), contatos: amigosGuardados().map((f) => ({ id: f.uid, nome: String(f.name || '').slice(0, 60) })),
    capacidades: ['agenda', 'financas', 'ajustes', 'navegacao', 'doses', 'convites'],
  };
}
const FRASE_AJ = { animacoes: (v) => `${v ? 'liga' : 'desliga'} as animações`, temaEscuro: () => 'tema escuro', temaClaro: () => 'tema claro', avisos: (v) => `${v ? 'liga' : 'desliga'} os avisos`, sons: (v) => `${v ? 'liga' : 'desliga'} os sons`, agua: (v) => `${v ? 'liga' : 'desliga'} a água` };

export function adaptadorApp() {
  const salva = (x) => { const it = savePersonal(x); if (!it) throw new Error('não foi possível salvar (limite do plano ou sem acesso)'); return it; };
  return {
    async contaAtual() { return contaDoApp(); },
    async versaoDe(id) { const x = personal.item(String(id).split('|')[0]); return x ? x.updatedAt || 0 : undefined; },
    async jaFeito(chave) { const x = personal.items.find((i) => i.ik === chave); return x ? { op: 'criou', ids: [x.id] } : null; },
    async executa(it, chave) {
      const base = { ik: chave, origem: 'assistente-local', remind: it.hora != null ? undefined : 'none' };
      switch (it.tipo) {
        case 'lembrete': case 'evento': {
          const x = salva({ ...base, title: it.titulo, date: it.data, time: hm(it.hora), repeat: it.recorrencia ? REP[it.recorrencia.freq] || 'none' : 'none', cat: guessCat(it.titulo), done: false });
          return { op: 'criou', ids: [x.id] };
        }
        case 'conta': case 'previsao': case 'saida': case 'entrada': {
          const entra = it.tipo === 'entrada', pago = it.tipo === 'saida' || entra;
          const x = salva({ ...base, title: it.titulo, date: it.data, time: hm(it.hora), repeat: it.recorrencia ? REP[it.recorrencia.freq] || 'none' : 'none', cat: entra ? 'receber' : 'pagar', fin: entra ? 'in' : 'out', valor: it.valorCentavos != null ? it.valorCentavos / 100 : undefined, done: pago, previsao: it.tipo === 'previsao' || undefined });
          return { op: 'criou', ids: [x.id] };
        }
        case 'parcelas': {
          const n = it.parcelas || 1, unit = Math.round((it.valorCentavos || 0) / n), ids = [];
          const [y, m, d] = String(it.data).split('-').map(Number);
          for (let k = 0; k < n; k++) {
            const dt = new Date(Date.UTC(y, m - 1 + k, 1)); const dim = new Date(Date.UTC(dt.getUTCFullYear(), dt.getUTCMonth() + 1, 0)).getUTCDate();
            const data = `${dt.getUTCFullYear()}-${String(dt.getUTCMonth() + 1).padStart(2, '0')}-${String(Math.min(d, dim)).padStart(2, '0')}`;
            ids.push(salva({ ...base, ik: `${chave}:${k}`, title: `${it.titulo} (${k + 1}/${n})`, date: data, time: null, repeat: 'none', cat: 'pagar', fin: 'out', valor: unit / 100, done: false }).id);
          }
          return { op: 'criou', ids };
        }
        case 'baixa': case 'remarcar': {
          const id = it.alvoId || it.alvos?.[0]?.id; const antes = personal.item(id);
          if (!antes) throw new Error('o item não existe mais');
          const novo = it.tipo === 'baixa' ? { ...antes, done: true } : { ...antes, date: it.data, time: hm(it.hora) ?? antes.time };
          salva(novo);
          return { op: 'alterou', antes };
        }
        case 'dose': {
          const [rid, d, h] = String(it.alvoId || it.alvos?.[0]?.id || '').split('|'); const antes = personal.item(rid);
          if (!antes || !d || !h) throw new Error('o remédio não existe mais');
          salva(marca(antes, d, h, 'tomei'));
          if (ehAnticoncepcional(antes)) { try { const C = await import('../ciclo.js'); if (C.pilulaComLembrete()) C.marcaPilulaTomada(d, true); } catch { /* ok */ } }
          return { op: 'alterou', antes };
        }
        case 'convite': {
          const ev = personal.item(it.alvos?.[0]?.id); const quem = it.pessoas?.[0]?.contatoId;
          if (!ev) throw new Error('diga para qual compromisso é o convite');
          if (!quem) throw new Error('não encontrei essa pessoa nos seus amigos do Lembra');
          const antes = (ev.junto?.pessoas || []).filter((p) => !p.eu && p.uid && p.st !== 'dono').map((p) => p.uid);
          if (antes.includes(quem)) return { op: 'nada' };
          const r = await convida(ev, [...antes, quem]); if (!r) throw new Error('não consegui mandar o convite agora');
          return { op: 'convite', id: ev.id, antes };
        }
        case 'excluir': {
          if (it.escopo === 'ocorrencia' || it.escopo === 'futuras') {
            const a = it.alvos?.[0]; const x = a && personal.item(a.id); const d = a?.data || it.data;
            if (!x || !d) throw new Error('o item não existe mais');
            if (it.escopo === 'futuras' && d <= x.date) return { op: 'apagou', ids: [x.id].filter((id) => removePersonal(id, { via: 'assistente' })) };
            salva(it.escopo === 'ocorrencia' ? { ...x, pula: [...new Set([...(x.pula || []), d])].slice(-200) } : { ...x, until: addDays(d, -1) });
            return { op: 'alterou', antes: x };
          }
          const ids = (it.alvos || []).map((a) => a.id).filter((id) => removePersonal(id, { via: 'assistente' }));
          return { op: 'apagou', ids };
        }
        case 'ajuste': {
          const f = FRASE_AJ[it.chave]; if (!f) throw new Error('ajuste indisponível');
          const [{ entendeAjuste }, S] = await Promise.all([import('../chat-entende.js'), import('../chat-sinc.js')]);
          const aj = entendeAjuste(f(it.valor)); if (!aj) throw new Error('ajuste indisponível');
          const r = await S.aplica(aj);
          return { op: 'ajuste', aj, antes: r.antes };
        }
        default: throw new Error('isso ainda não está disponível no modo local');
      }
    },
    async desfaz(reg) {
      if (!reg) return false;
      if (reg.op === 'criou') { reg.ids.forEach((id) => removePersonal(id, { via: 'desfazer' })); return true; }
      if (reg.op === 'alterou') { savePersonal(reg.antes); return true; }
      if (reg.op === 'apagou') { restorePersonal(reg.ids); return true; }
      if (reg.op === 'nada') return true;
      if (reg.op === 'convite') { const ev = personal.item(reg.id); return ev ? !!(await convida(ev, reg.antes)) : false; }
      if (reg.op === 'ajuste') { const S = await import('../chat-sinc.js'); return S.desfazAjuste(reg.aj, reg.antes); }
      return false;
    },
  };
}
