/* Uma janela por vez.
   Avisos que abrem sozinhos (conquistas de boas-vindas, instalar o app, "o Lembra mudou", novidades)
   esperam a tela ficar livre e, por abertura do app, só UM deles aparece. Os outros ficam para a
   próxima vez que a pessoa abrir: nada é marcado como visto sem ter aparecido. */
const JANELAS = [
  '.sheet-wrap.is-open', '.gx', '.iguide', '.ficha', '.vficha', '.termsgate', '.paywall', '.photogate', '.ob',
  '.avgate', '.spaceveil', '.mustupd', '.guide', '.nv', '.intro:not(.is-gone)', '[aria-modal="true"]',
].join(', ');
const POR_ABERTURA = 1;
let usados = 0; // eslint-disable-line prefer-const

/** alguma janela (folha, diálogo, tela cheia) está aberta agora */
export const ocupado = () => !!document.querySelector(JANELAS);
/** já apareceu um aviso espontâneo nesta abertura */
export const esgotou = () => usados >= POR_ABERTURA;
/** pode abrir um aviso espontâneo agora */
export const livre = () => !esgotou() && !ocupado();
/** registra que um aviso espontâneo apareceu (também os obrigatórios, para os outros esperarem) */
export const usei = () => { usados += 1; };

/**
 * Chama `abre` quando a tela estiver livre e ainda houver vez nesta abertura.
 * `abre` devolve false quando decidiu não mostrar nada (já visto, adiado): aí a vez não é gasta.
 */
export function naVez(abre, { espera = 2500, tentativas = 40 } = {}) {
  let n = 0;
  const tenta = () => {
    if (esgotou()) return;
    if (ocupado()) { if (++n < tentativas) setTimeout(tenta, espera); return; }
    usei(); // segura a vez enquanto decide (as outras esperam)
    let r = false;
    try { r = abre(); } catch (e) { console.warn('aviso', e); r = false; }
    const devolve = (x) => { if (x === false) usados = Math.max(0, usados - 1); };
    if (r && typeof r.then === 'function') r.then(devolve, () => devolve(false)); else devolve(r);
  };
  tenta();
}

if (typeof window !== 'undefined') window.__vez = { ocupado, esgotou, livre, usei };
