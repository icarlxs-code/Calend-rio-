/* Lembra Intelligence · ponte com o chat do app (js/views/assistant.js)
   Liga/desliga: Opções do assistente → "Assistente local (teste)" ou ?intel=1 na URL. Desligado, o chat segue como antes.
   No modo local a mensagem passa SÓ por aqui: nada de Claude, servidor, área de transferência ou outro roteador. */
import { criaSessao } from './sessao.js';
import { adaptadorApp, retratoApp, contaDoApp } from './adaptador-app.js';
import { modeloDoApp } from './modelo.js';
import { criaMemoria, armazemLocal } from './preferencias.js';
import { todayKey, nowMin } from '../utils.js';

const CHAVE = 'lembra.intel.local';
try { if (typeof location !== 'undefined' && /[?&]intel=1\b/.test(location.search)) localStorage.setItem(CHAVE, '1'); } catch { /* ok */ }
export const localAtivo = () => { try { return localStorage.getItem(CHAVE) === '1'; } catch { return false; } };
export const ligaLocal = (sim) => { try { if (sim) localStorage.setItem(CHAVE, '1'); else localStorage.removeItem(CHAVE); } catch { /* ok */ } };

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
      sugestoesAtivas: () => false,
    });
  }
  return sessao;
}
export const memoriaLocal = () => memoria;
