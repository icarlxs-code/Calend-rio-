/* Início limpo (3.1.0): o que aparece na primeira tela é escolhido pela própria pessoa, e tudo começa desligado.
   Nada é apagado: stories, clima, nível, recados e aniversários continuam existindo e voltam com um toque em
   Ajustes → "O que aparece no Início". O "Início completo" (Ajustes) liga tudo de uma vez. */
import { inicioCompleto } from './profissional.js';
import { openSheet } from './components.js';

export const ITENS = [
  ['stories', 'Stories dos amigos', 'A fileira de stories no topo'],
  ['bento', 'Nível, hábitos e ranking', 'Seus anéis do dia, nível e pontos'],
  ['clima', 'Clima', 'Previsão do tempo do lugar onde você está'],
  ['recado', 'Recados do mascote', 'A frase do dia e o Sininho'],
  ['aniv', 'Aniversários', 'Quem faz aniversário nos próximos dias'],
  ['pramim', 'Sugestões “Pra você”', 'Ideias de lembretes pelo seu jeito'],
];
const K = (id) => `lembra.inicio.${id}`;
export const ligado = (id) => { if (inicioCompleto()) return true; try { return localStorage.getItem(K(id)) === '1'; } catch { return false; } };
export const alguemLigado = () => ITENS.some(([id]) => ligado(id));
export function liga(id, v) { try { localStorage.setItem(K(id), v ? '1' : '0'); } catch { /* ok */ } }

/** cartão de ajustes: um interruptor por item */
export const ajustesHtml = (esc) => `<section class="inicio-aj"><h2>O que aparece no Início</h2><p class="fhelp">O Início mostra só o essencial: seus compromissos de hoje. Ligue aqui o que você quiser ver.</p>
  ${ITENS.map(([id, t, s]) => `<label class="inicio-aj__l"><span><b>${esc(t)}</b><small>${esc(s)}</small></span><input type="checkbox" class="switch" data-inicio-flag="${id}" ${ligado(id) && !inicioCompleto() ? 'checked' : ''} ${inicioCompleto() ? 'disabled' : ''} aria-label="${esc(t)}"></label>`).join('')}
  ${inicioCompleto() ? '<p class="fhelp">“Início completo” está ligado: tudo aparece. Para escolher item por item, desligue-o em Ajustes.</p>' : ''}</section>`;

/** "O Lembra mudou": uma vez por conta neste aparelho */
const KM = 'lembra.mudou.3.1';
export function avisaMudou(tentativa = 0) {
  let visto = false; try { visto = localStorage.getItem(KM) === '1'; } catch { /* ok */ }
  if (visto) return false;
  if (document.querySelector('.sheet-wrap.is-open, .ficha, .vficha, .termsgate, .paywall, .photogate, .intro:not(.is-gone)')) { if (tentativa < 12) setTimeout(() => avisaMudou(tentativa + 1), 4000); return false; }
  try { localStorage.setItem(KM, '1'); } catch { /* ok */ }
  openSheet({ className: 'sheet--dialog', html: `<div class="dialog mudou"><h3>O Lembra mudou</h3>
    <ul><li>O Início agora mostra só o que importa: seus compromissos de hoje e um campo grande para anotar.</li>
    <li>Stories, clima, nível e recados continuam aí. Para vê-los no Início, ligue em Ajustes → “O que aparece no Início”.</li>
    <li>Os avisos ficaram mais calmos: no máximo um por dia além dos seus compromissos, e o mascote fala menos.</li></ul>
    <button class="btn btn--primary btn--block" data-close>Entendi</button></div>`, onMount: () => {} });
}
