/* Busca de cinema no ingresso: a pessoa digita um pedaço ("parque", "kino", "parque campo grande") e escolhe
   numa lista com a rede (Kinoplex, UCI, Cinemark…), o shopping e a cidade — ex.: "UCI · ParkShopping Campo Grande ·
   Campo Grande · Rio de Janeiro, RJ". A rede vem da Ingresso (pelo nome do cinema), não é adivinhada aqui. Escolhido o cinema e o filme,
   aparecem os horários das sessões (com a sala): um toque preenche dia, hora e sala do lembrete.
   Sem servidor ou sem internet, o campo continua livre para escrever. */
import { CONFIG } from '../config.js';
import { store } from './store.js';
import { esc } from './utils.js';
import { icon } from './icons.js';

const base = () => (localStorage.getItem('cal.pushServer') || CONFIG.pushServer || '').replace(/\/+$/, '');
const cache = new Map();
async function pega(path) {
  if (!base()) return null;
  if (cache.has(path)) return cache.get(path);
  const p = fetch(`${base()}${path}`).then((r) => (r.ok ? r.json() : null)).catch(() => null);
  cache.set(path, p); setTimeout(() => cache.delete(path), 10 * 60e3);
  return p;
}
const minhaCidade = () => ({ cidade: store.profile?.cidade || '', uf: store.profile?.uf || '' });
export async function buscaCinemas(q) {
  const { cidade, uf } = minhaCidade();
  const r = await pega(`/public/cinemas?q=${encodeURIComponent(q)}&cidade=${encodeURIComponent(cidade)}&uf=${encodeURIComponent(uf)}`);
  return r?.cinemas || [];
}
export async function sessoes(cid, tid, filme) {
  if (!cid || !tid) return [];
  const r = await pega(`/public/sessoes?cid=${encodeURIComponent(cid)}&tid=${encodeURIComponent(tid)}&filme=${encodeURIComponent(filme || '')}`);
  return r?.sessoes || [];
}
/* "UCI · ParkShopping Campo Grande" (sem repetir a rede no nome; ignora acento e maiúscula: "CINEPOLIS …") */
const semAc = (s) => String(s || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
export function rotulo(c) {
  const nome = c.rede && semAc(c.nome).startsWith(`${semAc(c.rede)} `) ? c.nome.slice(c.rede.length).trim() : c.nome;
  return { rede: c.rede || '', nome: nome || c.nome, lugar: [c.bairro, c.cidade && `${c.cidade}${c.uf ? `, ${c.uf}` : ''}`].filter(Boolean).join(' · ') };
}
const DIA = ['dom', 'seg', 'ter', 'qua', 'qui', 'sex', 'sáb'];
const diaCurto = (k) => { const d = new Date(`${k}T12:00`); const hoje = new Date(); const amanha = new Date(Date.now() + 864e5); const kk = (x) => `${x.getFullYear()}-${String(x.getMonth() + 1).padStart(2, '0')}-${String(x.getDate()).padStart(2, '0')}`; return k === kk(hoje) ? 'Hoje' : k === kk(amanha) ? 'Amanhã' : `${DIA[d.getDay()]} ${d.getDate()}/${String(d.getMonth() + 1).padStart(2, '0')}`; };

/* liga o campo "Cinema" do ingresso. ops: { cidInput, tidInput, filme: () => string, aoSessao: ({ data, h, sala }) => void } */
export function ligaCinema(input, lista, ops = {}) {
  if (!input || !lista) return { atualizaSessoes() {} };
  let tm = null, ultimo = '', escolhido = !!(ops.tidInput?.value);
  const fecha = () => { lista.hidden = true; lista.innerHTML = ''; };
  const desenha = (L, q) => {
    if (!L.length) { lista.innerHTML = q.length >= 3 ? `<p class="pcine__vazio">${icon('search', 14)} Não achei “${esc(q)}”. Pode deixar escrito assim mesmo.</p>` : ''; lista.hidden = !lista.innerHTML; return; }
    lista.innerHTML = `<p class="pcine__h">Cinemas · toque para escolher</p>${L.slice(0, 8).map((c, i) => { const r = rotulo(c); return `<button type="button" class="pcine__it" data-i="${i}">${r.rede ? `<span class="pcine__rede">${esc(r.rede)}</span>` : `<span class="pcine__rede pcine__rede--sem">${icon('ticket', 13)}</span>`}<span class="pcine__t"><b>${esc(r.nome)}</b><small>${esc(r.lugar)}</small></span></button>`; }).join('')}`;
    lista.hidden = false;
    lista.querySelectorAll('[data-i]').forEach((b) => (b.onclick = () => {
      const c = L[+b.dataset.i], r = rotulo(c);
      input.value = r.rede ? `${r.rede} ${r.nome}` : r.nome;
      if (ops.cidInput) ops.cidInput.value = c.cid; if (ops.tidInput) ops.tidInput.value = c.id;
      escolhido = true; fecha(); api.atualizaSessoes(); if (ops.aoEscolher) ops.aoEscolher({ ...c, rede: r.rede });
    }));
  };
  const busca = async () => {
    const q = input.value.trim();
    if (q.length < 2 || q === ultimo) { if (q.length < 2) fecha(); return; }
    ultimo = q;
    const L = await buscaCinemas(q);
    if (input.value.trim() === q && document.activeElement === input) desenha(L, q);
  };
  input.addEventListener('input', () => { escolhido = false; if (ops.cidInput) ops.cidInput.value = ''; if (ops.tidInput) ops.tidInput.value = ''; clearTimeout(tm); tm = setTimeout(busca, 260); api.atualizaSessoes(); });
  input.addEventListener('focus', () => { ultimo = ''; if (input.value.trim().length >= 2 && !escolhido) busca(); });
  input.addEventListener('blur', () => setTimeout(fecha, 250));
  const caixaS = ops.sessoesBox;
  const api = {
    async atualizaSessoes() {
      if (!caixaS) return;
      const cid = ops.cidInput?.value, tid = ops.tidInput?.value, filme = ops.filme ? ops.filme() : '';
      if (!cid || !tid || !filme) { caixaS.hidden = true; caixaS.innerHTML = ''; return; }
      caixaS.hidden = false; caixaS.innerHTML = `<p class="pcine__h">${icon('clock', 13)} Procurando sessões…</p>`;
      const S = await sessoes(cid, tid, filme);
      if (!S.length) { caixaS.innerHTML = '<p class="pcine__h">Sem sessões desse filme nesse cinema nos próximos dias. Pode marcar o horário à mão.</p>'; return; }
      caixaS.innerHTML = `<p class="pcine__h">${icon('clock', 13)} Sessões · toque pra marcar dia, hora e sala</p>${S.slice(0, 5).map((d) => `<div class="pses"><b>${esc(diaCurto(d.data))}</b><div class="pses__hs">${d.horas.slice(0, 12).map((h) => `<button type="button" class="pses__h" data-d="${d.data}" data-h="${esc(h.h)}" data-s="${esc(h.sala)}"><b>${esc(h.h)}</b>${h.sala || h.tipo ? `<small>${esc([h.sala && `sala ${h.sala}`, h.tipo].filter(Boolean).join(' · '))}</small>` : ''}</button>`).join('')}</div></div>`).join('')}`;
      caixaS.querySelectorAll('[data-h]').forEach((b) => (b.onclick = () => { caixaS.querySelectorAll('[data-h]').forEach((x) => x.classList.toggle('is-on', x === b)); ops.aoSessao && ops.aoSessao({ data: b.dataset.d, h: b.dataset.h, sala: b.dataset.s }); }));
    },
  };
  return api;
}
