/* Perguntas que não são essenciais (foto, ficha de vida, time, novidades, preferências de aviso, enquete):
   nunca nos 3 primeiros dias da conta e, depois disso, no máximo UMA por abertura do app.
   O que é essencial (1º lembrete, permissão de aviso, instalar no iPhone) não passa por aqui. */
import { store } from './store.js';

export const DIAS_CALMOS = 3;
/** puro: a conta tem menos de 3 dias? (sem data conhecida conta como nova: na dúvida, não pergunta) */
export const novaDe = (criadaMs, now = Date.now()) => !criadaMs || now - criadaMs < DIAS_CALMOS * 864e5;
export const contaNova = (now = Date.now()) => novaDe(Date.parse(store.user?.metadata?.creationTime || '') || 0, now);

let vez = '';
/** puro (com estado da abertura): libera só o primeiro pedido desta abertura; o mesmo pedido pode repetir */
export function reservaDe(estado, nome) { if (estado.vez && estado.vez !== nome) return false; estado.vez = nome; return true; }
const estado = { get vez() { return vez; }, set vez(v) { vez = v; } };
/** pode abrir esta pergunta agora? */
export function podePerguntar(nome) { if (contaNova()) return false; return reservaDe(estado, nome); }
