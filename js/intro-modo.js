/* Primeira abertura de cada modo: um cartão curto que diz o que o app faz ali. Some ao tocar em "Entendi"
   (e não volta). Só texto e um botão: nada que prenda a atenção sem ajudar. */
import { esc } from './utils.js';
const K = (m) => `lembra.intro.${m}`;
const vista = (m) => { try { return localStorage.getItem(K(m)) === '1'; } catch { return false; } };
export const fechaIntro = (m) => { try { localStorage.setItem(K(m), '1'); } catch { /* ok */ } };

const TEXTOS = {
  work: ['Sua agenda de clientes', 'Agende, confirme pelo WhatsApp, veja na véspera quem ainda não confirmou e marque quem veio ou faltou. Seus clientes e as faltas do mês ficam na aba Clientes.'],
  pessoal: ['A agenda da sua casa', 'Compromissos, contas e remédios do dia no mesmo lugar. O que você combina com outras pessoas aparece junto, e o resto (clima, hábitos, ranking) fica em “Mais do dia”.'],
};
export function introModo(modo) {
  const t = TEXTOS[modo]; if (!t || vista(modo)) return '';
  return `<section class="intro-modo" aria-label="Como funciona este modo"><div><b>${esc(t[0])}</b><p>${esc(t[1])}</p></div><button class="btn btn--primary btn--sm" data-action="intro-x" data-modo="${esc(modo)}">Entendi</button></section>`;
}
