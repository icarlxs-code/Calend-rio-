/* Lembra Intelligence · adaptador do app (espaço pessoal). Mesmo contrato do armazenamento simulado:
   versaoDe(id) · jaFeito(chave) · executa(item, chave) · desfaz(registro) · contaAtual()
   - Só é chamado depois do toque em Confirmar no cartão atual (rascunho.js confere token, conta e versões antes).
   - Cada item criado leva a chave do lote (ik): repetir o mesmo Confirmar acha o que já foi gravado e não duplica.
   - Lê o retrato (retratoApp) sem gravar nada. Dose, convite e "só esta ocorrência" ficam indisponíveis aqui (falha por item, nada escondido). */
import { personal, savePersonal, removePersonal, restorePersonal, guessCat } from '../personal.js';
import { store } from '../store.js';

const hm = (m) => (m == null ? null : `${String(Math.floor(m / 60)).padStart(2, '0')}:${String(m % 60).padStart(2, '0')}`);
const paraMin = (t) => (typeof t === 'string' && /^\d{1,2}:\d{2}/.test(t) ? Number(t.slice(0, t.indexOf(':'))) * 60 + Number(t.slice(t.indexOf(':') + 1, t.indexOf(':') + 3)) : null);
const ehFin = (x) => x.cat === 'pagar' || x.cat === 'receber' || !!x.fin;
const REP = { mensal: 'monthly', monthly: 'monthly', semanal: 'weekly', weekly: 'weekly', diario: 'daily', daily: 'daily', anual: 'yearly', yearly: 'yearly' };
export const contaDoApp = () => (store.user && store.user.uid) || (store.mode === 'cloud' ? '' : 'local');

/* retrato SÓ DE LEITURA para o motor */
export function retratoApp() {
  const L = personal.events || [];
  return {
    eventos: L.filter((x) => !ehFin(x) && x.date).map((x) => { const ini = paraMin(x.time); return { id: x.id, titulo: String(x.title || x.text || '').slice(0, 120), data: x.date, inicio: ini, fim: ini != null && Number(x.duration) > 0 ? ini + Number(x.duration) : null, serie: !!(x.repeat && x.repeat !== 'none'), versao: x.updatedAt || 0 }; }),
    financas: L.filter((x) => ehFin(x) && x.date).map((x) => ({ id: x.id, titulo: String(x.title || '').slice(0, 120), data: x.date, valorCentavos: Math.round((Number(x.valor) || 0) * 100), tipo: x.cat === 'receber' || x.fin === 'in' ? 'in' : 'out', pago: !!x.done, versao: x.updatedAt || 0 })),
    doses: [], contatos: [],
    capacidades: ['agenda', 'financas', 'ajustes', 'navegacao'],
  };
}
const FRASE_AJ = { animacoes: (v) => `${v ? 'liga' : 'desliga'} as animações`, temaEscuro: () => 'tema escuro', temaClaro: () => 'tema claro', avisos: (v) => `${v ? 'liga' : 'desliga'} os avisos`, sons: (v) => `${v ? 'liga' : 'desliga'} os sons`, agua: (v) => `${v ? 'liga' : 'desliga'} a água` };

export function adaptadorApp() {
  const salva = (x) => { const it = savePersonal(x); if (!it) throw new Error('não foi possível salvar (limite do plano ou sem acesso)'); return it; };
  return {
    async contaAtual() { return contaDoApp(); },
    async versaoDe(id) { const x = personal.item(id); return x ? x.updatedAt || 0 : undefined; },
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
        case 'excluir': {
          if (it.escopo === 'ocorrencia' || it.escopo === 'futuras') throw new Error('apagar só parte de uma série ainda não está disponível aqui');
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
      if (reg.op === 'ajuste') { const S = await import('../chat-sinc.js'); return S.desfazAjuste(reg.aj, reg.antes); }
      return false;
    },
  };
}
