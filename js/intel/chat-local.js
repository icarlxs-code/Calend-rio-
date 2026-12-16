/* Lembra Intelligence · ponte com o chat do app (js/views/assistant.js)
   LIGADO POR PADRÃO para todo mundo (4.19.0). Desliga em Opções do assistente → "Assistente local" (guarda '0').
   O que o motor entende é resolvido só aqui, no aparelho. O que ele não entende (abster) segue para o chat de antes. */
import { criaSessao } from './sessao.js';
import { adaptadorApp, retratoApp, contaDoApp } from './adaptador-app.js';
import { modeloDoApp } from './modelo.js';
import { criaMemoria, armazemLocal } from './preferencias.js';
import { todayKey, nowMin } from '../utils.js';

const CHAVE = 'lembra.intel.local';
try { if (typeof location !== 'undefined' && /[?&]intel=1\b/.test(location.search)) localStorage.setItem(CHAVE, '1'); } catch { /* ok */ }
export const localAtivo = () => { try { return localStorage.getItem(CHAVE) !== '0'; } catch { return true; } };
export const ligaLocal = (sim) => { try { localStorage.setItem(CHAVE, sim ? '1' : '0'); } catch { /* ok */ } };

let sessao = null, dono = null;
const memoria = criaMemoria(armazemLocal());
export function sessaoLocal() {
  const c = contaDoApp();
  if (!sessao || dono !== c) {
    dono = c;
    sessao = criaSessao({
      conta: contaDoApp, espaco: 'personal',
      relogio: () => ({ hoje: todayKey(), agoraMin: nowMin(), agora: Date.now() }),
      dados: retratoApp, adaptador: adaptadorApp(), modelo: () => modeloDoApp(), memoria,
      sugestoesAtivas: () => true,
    });
    import('../juntos.js').then((J) => J.meusAmigos()).catch(() => {}); // amigos para "convide a Ana"
  }
  return sessao;
}
export const memoriaLocal = () => memoria;

/* conflito de horário nos próximos 7 dias: aparece uma vez por conflito (muda o horário, vira outro) */
const VISTOS = 'lembra.intel.cfx';
export function conflitoNovo() {
  let vistos = []; try { vistos = JSON.parse(localStorage.getItem(VISTOS) || '[]'); } catch { vistos = []; }
  const c = sessaoLocal().sugestoes().find((x) => !vistos.includes(x.id));
  if (c) try { localStorage.setItem(VISTOS, JSON.stringify([...vistos, c.id].slice(-60))); } catch { /* ok */ }
  return c || null;
}
