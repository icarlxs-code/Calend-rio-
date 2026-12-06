/* Filmes em cartaz (vem do servidor, que consulta o TMDB). Guarda 6 h no aparelho.
   Sem lista (servidor sem chave ou sem internet), o campo continua livre para digitar. */
import { CONFIG } from '../config.js';
import { esc } from './utils.js';

const K = 'lembra.filmes.v1', TTL = 6 * 3600e3;
let mem = null;
const norm = (s) => String(s || '').normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();

export async function carregaFilmes() {
  if (mem) return mem;
  try { const c = JSON.parse(localStorage.getItem(K) || 'null'); if (c && Date.now() - c.at < TTL && c.filmes?.length) return (mem = c.filmes); } catch { /* refaz */ }
  const base = (localStorage.getItem('cal.pushServer') || CONFIG.pushServer || '').replace(/\/+$/, '');
  if (!base) return [];
  try {
    const r = await fetch(`${base}/public/filmes`);
    const j = await r.json();
    if (!j.ok || !j.filmes?.length) return [];
    try { localStorage.setItem(K, JSON.stringify({ at: Date.now(), filmes: j.filmes })); } catch { /* ok */ }
    return (mem = j.filmes);
  } catch { return []; }
}

const cartao = (f) => `<button type="button" class="pfilme" data-filme="${esc(f.t)}">${f.poster ? `<img src="${esc(f.poster)}" alt="" loading="lazy" width="92" height="138">` : '<span class="pfilme__sem"></span>'}<b>${esc(f.t)}</b>${f.tipo === 'estreia' ? '<small>Estreia</small>' : ''}</button>`;

/* liga a fileira de cartazes ao campo "Filme": filtra enquanto digita, toque preenche */
export function ligaFilmes(box, input, aoEscolher) {
  if (!box || !input) return;
  let lista = [];
  const desenha = () => {
    const q = norm(input.value).trim();
    if (q && lista.some((f) => norm(f.t) === q)) { box.innerHTML = ''; box.hidden = true; return; }
    const L = (q ? lista.filter((f) => norm(f.t).includes(q) || norm(f.o).includes(q)) : lista).slice(0, 20);
    box.innerHTML = L.length ? `<p class="pfilmes__h">${q ? 'Achei em cartaz' : 'Em cartaz agora'} · toque para escolher</p><div class="pfilmes__row">${L.map(cartao).join('')}</div>`
      : q ? '<p class="pfilmes__h">Não está na lista? Pode deixar escrito do seu jeito.</p>' : '';
    box.hidden = !box.innerHTML;
  };
  box.addEventListener('click', (e) => { const b = e.target.closest('[data-filme]'); if (!b) return; input.value = b.dataset.filme; aoEscolher && aoEscolher(b.dataset.filme); desenha(); });
  input.addEventListener('input', desenha);
  carregaFilmes().then((L) => { lista = L; desenha(); });
}
