/* Filmes em cartaz (vem do servidor, que consulta o TMDB). Guarda 6 h no aparelho.
   Sem lista (servidor sem chave ou sem internet), o campo continua livre para digitar. */
import { CONFIG } from '../config.js';
import { esc } from './utils.js';
import { icon } from './icons.js';

const K = 'lembra.filmes.v2', TTL = 3 * 3600e3;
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

/* sem cartaz: só o nome do filme, num fundo de cor própria (nunca o mascote nem a marca) */
const tom = (t) => { let h = 0; for (const c of String(t)) h = (h * 31 + c.charCodeAt(0)) >>> 0; return h % 360; };
const capaNome = (f) => `<span class="pfilme__sem" style="--h:${tom(f.t)}"><i>${esc(f.t)}</i></span>`;
const cartao = (f) => `<button type="button" class="pfilme" data-filme="${esc(f.t)}">${/^https:\/\/(image\.tmdb\.org|ingresso-a\.akamaihd\.net)\//.test(f.poster || '') ? `<img src="${esc(f.poster)}" alt="Cartaz de ${esc(f.t)}" loading="lazy" width="92" height="138" data-sem="${esc(f.t)}">` : capaNome(f)}<b>${esc(f.t)}</b>${f.tipo === 'estreia' ? '<small>Pré-venda</small>' : f.tipo === 'reprise' ? '<small>Reprise</small>' : ''}</button>`;

/* liga a fileira de cartazes ao campo "Filme": filtra enquanto digita, toque preenche */
/* cor do cartaz: um fundo escuro com o tom mais marcante do cartaz (passa pelo servidor, que libera a leitura) */
const base = () => (localStorage.getItem('cal.pushServer') || CONFIG.pushServer || '').replace(/\/+$/, '');
const tons = new Map();
export function corDoCartaz(poster) {
  if (!ehPoster(poster) || !base()) return Promise.resolve(null);
  if (tons.has(poster)) return Promise.resolve(tons.get(poster));
  return new Promise((ok) => {
    const im = new Image(); im.crossOrigin = 'anonymous'; im.decoding = 'async';
    im.onload = () => {
      try {
        const c = document.createElement('canvas'); c.width = 24; c.height = 36; const x = c.getContext('2d', { willReadFrequently: true });
        x.drawImage(im, 0, 0, 24, 36); const d = x.getImageData(0, 0, 24, 36).data;
        let best = null, bs = -1, R = 0, G = 0, B = 0, n = 0;
        for (let i = 0; i < d.length; i += 4) {
          const r = d[i], g = d[i + 1], b = d[i + 2], mx = Math.max(r, g, b), mn = Math.min(r, g, b), sat = mx ? (mx - mn) / mx : 0, luz = mx / 255;
          R += r; G += g; B += b; n++;
          const nota = sat * (luz > 0.12 && luz < 0.9 ? 1 : 0.2);
          if (nota > bs) { bs = nota; best = [r, g, b]; }
        }
        const media = [R / n, G / n, B / n].map(Math.round);
        const tom = { acc: bs > 0.18 ? best : media, med: media };
        tons.set(poster, tom); ok(tom);
      } catch { ok(null); }
    };
    im.onerror = () => ok(null);
    im.src = `${base()}/public/capa?u=${encodeURIComponent(poster)}`;
  });
}

const ehPoster = (u) => /^https:\/\/(image\.tmdb\.org|ingresso-a\.akamaihd\.net)\//.test(u || '');
export const capaFilme = (t, poster, cls = '') => (ehPoster(poster) ? `<img class="${cls}" src="${esc(poster)}" alt="Cartaz de ${esc(t)}" decoding="async" data-sem="${esc(t)}">` : capaNome({ t }));
/** baixa os cartazes dos próximos ingressos para o celular (o service worker guarda): a capa aparece mesmo sem internet */
const jaPedi = new Set();
export function guardaCartazes(urls = []) {
  for (const u of urls) { if (!ehPoster(u) || jaPedi.has(u)) continue; jaPedi.add(u); try { fetch(u, { mode: 'no-cors' }).catch(() => jaPedi.delete(u)); } catch { /* ok */ } }
}

/* liga o campo "Filme": cartazes para escolher; depois de escolher, vira um cartão com o cartaz e "Trocar" */
export function ligaFilmes(box, input, aoEscolher, { sel, posterInput, aoTom } = {}) {
  if (!box || !input) return;
  let lista = [];
  const escolhido = (t) => lista.find((f) => norm(f.t) === norm(t));
  const mostraSel = () => {
    const t = input.value.trim();
    if (!sel || !t) { if (sel) sel.hidden = true; input.hidden = false; aoTom && aoTom(null); return false; }
    const f = escolhido(t), poster = posterInput?.value || f?.poster || '';
    if (posterInput && f?.poster) posterInput.value = f.poster;
    sel.innerHTML = `${capaFilme(t, poster, 'pfsel__img')}<span class="pfsel__t"><small>${f?.tipo === 'reprise' ? 'Filme · reprise' : f?.tipo === 'estreia' ? 'Filme · pré-venda' : 'Filme'}</small><b>${esc(t)}</b></span><button type="button" class="pfsel__x" data-trocar>${icon('repeat', 14)} Trocar</button>`;
    sel.hidden = false; input.hidden = true; box.hidden = true;
    if (aoTom) corDoCartaz(poster).then((t) => { if (!input.hidden) return; aoTom(t); });
    return true;
  };
  const desenha = () => {
    const q = norm(input.value).trim();
    if (q && escolhido(input.value)) { box.innerHTML = ''; box.hidden = true; return; }
    const L = (q ? lista.filter((f) => norm(f.t).includes(q) || norm(f.o).includes(q)) : lista).slice(0, q ? 30 : 40);
    box.innerHTML = L.length ? `<p class="pfilmes__h">${q ? 'Achei em cartaz' : 'Em cartaz agora'} · toque para escolher</p><div class="pfilmes__row">${L.map(cartao).join('')}</div>`
      : q ? '<p class="pfilmes__h">Não está na lista? Pode deixar escrito do seu jeito.</p>' : '';
    box.hidden = !box.innerHTML;
  };
  box.addEventListener('click', (e) => { const b = e.target.closest('[data-filme]'); if (!b) return; input.value = b.dataset.filme; if (posterInput) posterInput.value = escolhido(b.dataset.filme)?.poster || ''; aoEscolher && aoEscolher(b.dataset.filme); if (!mostraSel()) desenha(); });
  sel?.addEventListener('click', (e) => { if (!e.target.closest('[data-trocar]')) return; input.value = ''; if (posterInput) posterInput.value = ''; sel.hidden = true; input.hidden = false; aoTom && aoTom(null); desenha(); input.focus(); });
  input.addEventListener('input', () => { if (posterInput) posterInput.value = ''; aoTom && aoTom(null); desenha(); });
  // ao sair do campo: espera o toque no cartaz chegar primeiro (o teclado fecha antes do clique)
  let tocou = 0;
  box.addEventListener('pointerdown', () => { tocou = Date.now(); });
  input.addEventListener('change', () => setTimeout(() => { if (Date.now() - tocou < 1500 || !input.value.trim() || input.hidden) return; if (escolhido(input.value)) mostraSel(); }, 450));
  const erro = (e) => { const im = e.target; if (im.tagName === 'IMG' && im.dataset.sem) im.outerHTML = capaNome({ t: im.dataset.sem }); };
  box.addEventListener('error', erro, true); sel?.addEventListener('error', erro, true);
  if (input.value.trim()) mostraSel();
  carregaFilmes().then((L) => { lista = L; if (!(input.value.trim() && mostraSel())) desenha(); });
}
