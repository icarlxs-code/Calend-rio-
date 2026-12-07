/* A conversa do "Como você tá?": os botões do balão do Hoje e a telinha que o aviso da noite abre.
   O humor fica na conta da pessoa (últimos 21 dias); a folga de hoje faz o Lembra não lembrar de levar
   o remédio pro trabalho; e a frase da IA do dia é buscada de novo, já no tom certo. */
import { personal, savePrefs, primeiroNome } from './personal.js';
import { store } from './store.js';
import { routine } from './planner.js';
import { openSheet, sheetHead } from './components.js';
import { esc, todayKey, addDays } from './utils.js';
import { sininho, vivo } from './sininho.js';
import { HUMORES, humorDe, comHumor, respostaHumor, diasDificeis, perguntaHumor, rotuloHumor, humorInfo } from './humor-dia.js';

const pron = () => store.profile?.pronoun || personal.prefs.pronoun || '';
const LS_PULA = 'lembra.humorPulou';
export const pulouHoje = (t = todayKey()) => { try { return localStorage.getItem(LS_PULA) === t; } catch { return false; } };
export const pulaHoje = (t = todayKey()) => { try { localStorage.setItem(LS_PULA, t); } catch { /* ok */ } };
/** o balão pergunta? (uma vez por dia, se a pessoa não desligou e não pulou hoje) */
export const devePerguntar = (t = todayKey()) => personal.prefs.humorAviso !== false && !humorDe(personal.prefs, t) && !pulouHoje(t);

/** pra onde a pessoa vai hoje pela rotina dela ('trabalho' ou 'aula'); '' se é folga ou ela não contou */
export function ondeHoje(t = todayKey()) {
  const p = store.profile || {}, onde = p.journey === 'estudo' ? 'aula' : p.journey || p.profession ? 'trabalho' : '';
  if (!onde) return '';
  try { const r = routine(), wd = new Date(`${t}T12:00:00`).getDay(); if ((r.daysOff || []).includes(wd)) return ''; } catch { return ''; }
  return onde;
}
/** guarda o humor de hoje e devolve a resposta (com o "desabafar" e o CVV quando faz sentido) */
export function registraHumor(k, t = todayKey()) {
  savePrefs({ humor: comHumor(personal.prefs, k, t) });
  // a frase da IA de hoje foi escrita antes de saber como ela está: a próxima vem no tom certo
  try { for (const tu of ['manha', 'tarde', 'noite']) localStorage.removeItem(`lembra.fala.${t}.${tu}`); } catch { /* ok */ }
  return { d: t, at: Date.now(), k, ...respostaHumor(k, { nome: primeiroNome(), semente: t, dificeis: diasDificeis(personal.prefs, t) }) };
}
/** "Hoje não vou trabalhar": guarda a folga (a semana passada some) e marca que ela já respondeu hoje */
export function respondeTrabalho(folga, t = todayKey()) {
  const f = {}; for (const [d, v] of Object.entries(personal.prefs.folga || {})) if (d >= addDays(t, -7) && d !== t && v) f[d] = true;
  if (folga) f[t] = true;
  savePrefs({ folga: f, trabalhoResp: t });
}

export const botoesHumor = (atual = '', attr = 'data-action="humor"') => `<span class="phum" role="group" aria-label="Como você está">${HUMORES.map((h) => `<button type="button" class="phum__b${atual === h.k ? ' is-on' : ''}" ${attr} data-h="${h.k}" aria-pressed="${atual === h.k}"><i aria-hidden="true">${h.e}</i><small>${esc(rotuloHumor(h.k, pron()))}</small></button>`).join('')}</span>`;
const cvvHtml = '<a class="phum__cvv" href="tel:188">Quer conversar com uma pessoa agora? <b>CVV 188</b> · 24h, de graça</a>';
/** o "Como você tá?" do Hoje: a pergunta no balão do mascote (bal) e os 5 botões logo abaixo da cena (extra) */
export const perguntaHtml = (t = todayKey()) => ({
  bal: `${esc(perguntaHumor(primeiroNome(), new Date().getHours(), t))} <button type="button" class="phum__x" data-action="humor-pula">Agora não</button>`,
  extra: botoesHumor(),
});
/** logo depois da resposta: a fala no balão e, abaixo, o CVV (vários dias difíceis) e "vai trabalhar hoje?" */
export function respostaHtml(r, t = todayKey()) {
  const onde = ondeHoje(t), jaResp = personal.prefs.trabalhoResp === t;
  const trab = onde && !jaResp ? `<div class="phum__trab"><span>E hoje, vai ${onde === 'aula' ? 'pra aula' : 'trabalhar'}?</span><span><button type="button" data-action="trab" data-v="sim">Vou</button><button type="button" data-action="trab" data-v="folga">Hoje não</button></span></div>` : '';
  return { bal: `${esc(r.texto)}${r.desabafar ? ` <button type="button" class="pcena__ir" data-action="desabafo">Desabafar ›</button>` : ''}`, extra: `${r.cvv ? cvvHtml : ''}${trab}` };
}

/** a telinha que o aviso "Passando pra saber de você" abre (dá pra contar de novo como está agora) */
export function abreHumor() {
  const t = todayKey(); let r = null;
  const corpo = () => {
    const k = humorDe(personal.prefs, t);
    const fala = r ? r.texto : k ? `Mais cedo você disse que tava ${rotuloHumor(k, pron()).toLowerCase()}. E agora, como tá?` : perguntaHumor(primeiroNome(), new Date().getHours(), t);
    return `<div class="hum"><span class="hum__fig">${sininho(r ? humorInfo(r.k)?.snh || 'feliz' : 'acena', { size: 96 })}</span><p class="hum__q">${esc(fala)}</p>${botoesHumor(r?.k || '', 'data-hh')}
      ${r && r.desabafar ? '<button type="button" class="btn btn--soft btn--block" data-desabafo>Quero desabafar</button>' : ''}${r && r.cvv ? cvvHtml : ''}
      ${r ? '<button type="button" class="btn btn--primary btn--block" data-close>Valeu 💛</button>' : '<p class="fhelp hum__p">Só você vê. Eu uso isso pra falar com você no tom certo.</p>'}</div>`;
  };
  const s = openSheet({
    className: 'sheet--dialog hum-sheet',
    html: `${sheetHead('Como você tá?')}<div class="page page--sheet" data-hcorpo>${corpo()}</div>`,
    onMount: (a) => liga(a.el),
  });
  function liga(el) {
    const f = el.querySelector('.hum__fig [data-snh]'); if (f) try { vivo(f, { gestos: ['pisca', 'olhaLados'] }); } catch { /* ok */ }
    el.querySelectorAll('[data-hh]').forEach((b) => b.addEventListener('click', () => { r = registraHumor(b.dataset.h, t); redesenha(); }));
    el.querySelector('[data-desabafo]')?.addEventListener('click', () => { s.close(); import('./views/vida.js').then((m) => setTimeout(() => m.escuta(), 260)); });
  }
  function redesenha() { const c = s.el.querySelector('[data-hcorpo]'); if (c) { c.innerHTML = corpo(); liga(c); } }
  return s;
}

/** quem respondeu "Hoje não": a resposta do mascote */
export const falaFolga = (onde) => (onde === 'aula' ? 'Sem aula hoje! Descansa, que amanhã tem mais 😌' : 'Folga merecida! Hoje não te lembro de levar nada pro trabalho 😌');
