/* Identidade de cada seção: detalhe animado no topo e estado vazio compacto.
   No tema escuro a arte clara do vazio dá lugar a um ícone na cor da seção (casa com o fundo escuro). */
import { icon } from './icons.js';
const IC = { remedios: 'lbRemedio', habitos: 'lbHabito', ciclo: 'lbCiclo', saude: 'lbSaude', financas: 'lbFinancas', agenda: 'calendar' };
export const capa = (k, alt) => `<figure class="sec-capa sec-capa--${k}"><img src="./assets/secoes/detalhe-${k}.gif" alt="${alt}" width="240" height="240" loading="lazy" decoding="async"></figure>`;
export const vazio = (k, titulo, texto, acao = '') => `<div class="sec-vazio sec-vazio--${k}"><span class="sec-vazio__img"><img src="./assets/secoes/${k === 'agenda' ? 'detalhe-agenda.gif' : `vazio-${k}.webp`}" alt="" width="480" height="480" loading="lazy" decoding="async"></span><span class="sec-vazio__ic">${icon(IC[k] || 'sparkle', 30)}</span><b>${titulo}</b><small>${texto}</small>${acao}</div>`;
/* Cartões "Como funciona?" (ícone + título + texto), usados nas seções vazias */
export const comoFunciona = (itens) => `<h3 class="sd3__h">Como funciona?</h3><section class="sec-como">${itens.map(([ic, t, s]) => `<div class="sec-como__i"><span class="sec-como__ic">${icon(ic, 20)}</span><span><b>${t}</b><small>${s}</small></span></div>`).join('')}</section>`;
export const privacidade = (texto) => `<div class="sec-priv"><span class="sec-como__ic">${icon('lock', 20)}</span><span><b>Privacidade garantida</b><small>${texto}</small></span></div>`;
