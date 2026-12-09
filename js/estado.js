/* Estados de tela em português simples: carregando, vazio e erro.
   Nunca mostra texto técnico ou em inglês para a pessoa (o detalhe vai só para o registro de erros). */
import { esc } from './utils.js';
import { sininho } from './sininho.js';

/** pontinhos de carregando + uma frase (opcional) */
export const carregando = (texto = '') => `<div class="estado estado--carga" role="status" aria-live="polite"><div class="fx__load"><i></i><i></i><i></i></div>${texto ? `<p>${esc(texto)}</p>` : ''}</div>`;

/** tela vazia com o mascote (sem fundo atrás da cabeça) */
export const vazioTela = (titulo, texto = '', acao = '', humor = 'acena') => `<div class="estado estado--vazio"><span class="estado__fig">${sininho(humor, { size: 92, label: '' })}</span><b>${esc(titulo)}</b>${texto ? `<p>${esc(texto)}</p>` : ''}${acao}</div>`;

/** caixa de erro com botão de tentar de novo */
export const erroTela = (texto, acao = '') => `<div class="estado estado--erro" role="alert"><span class="estado__fig">${sininho('triste', { size: 92, label: '' })}</span><b>Algo não saiu como esperado</b><p>${esc(texto)}</p>${acao}</div>`;

export { mensagemAmigavel } from './erro-amigavel.js';

/** tela inteira quando uma aba não conseguiu ser desenhada (em vez de tela branca) */
export function telaComErro(err) {
  try { console.error('tela', err); } catch { /* ok */ }
  return `<div class="page estado-pagina">${erroTela('Essa tela não abriu direito. Seus dados estão guardados.', '<div class="estado__acoes"><button class="btn btn--primary" data-action="tela-de-novo">Tentar de novo</button><button class="btn btn--ghost" data-action="tela-hoje">Ir para o início</button></div>')}</div>`;
}
