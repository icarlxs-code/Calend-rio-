/* Eventos com amigos (lado do app).
   - No editor: "Quem vai com você?" → escolhe amigos. Ao salvar, o servidor manda o convite pra eles.
   - Quem recebe: notificação "Ana te chamou pro cinema" → tela do convite (Vou / Não posso).
   - Quem aceita ganha uma cópia do evento na própria agenda (id jt_{dono}_{id}) e recebe os avisos dela.
     A cópia acompanha o original (dia, hora, filme) sempre que o app sincroniza.
   - A tela do lembrete mostra as fotos de quem vai; o perfil do amigo mostra o que vocês já fizeram juntos.
   - No privado dá pra mandar um evento ("a gente tem isso aqui, não esquece"). */
import { mensagemAmigavel } from './erro-amigavel.js';
import { call, podeSocial, rosto } from './social.js';
import { personal, savePersonal, removePersonal } from './personal.js';
import { store } from './store.js';
import { openSheet, sheetHead, toast } from './components.js';
import { icon } from './icons.js';
import { esc, todayKey, fmtDayLong, fmtTime } from './utils.js';

export const eu = () => store.user?.uid || '';
export const idCopia = (owner, id) => `jt_${String(owner).slice(0, 28)}_${id}`.slice(0, 100);
const ehCopia = (it) => !!(it && it.junto && it.junto.owner && it.junto.owner !== eu());
const ST = { dono: 'organizou', ok: 'vai', pend: 'convidado', nao: 'não vai' };

/* ---------- amigos (para escolher) ---------- */
let amigos = { at: 0, l: [] };
/** amigos já carregados (síncrono, para o assistente do aparelho) */
export const amigosGuardados = () => amigos.l;
export async function meusAmigos(forca = false) {
  if (!podeSocial()) return [];
  if (!forca && Date.now() - amigos.at < 5 * 60e3 && amigos.l.length) return amigos.l;
  try { const r = await call('/friends/list'); amigos = { at: Date.now(), l: (r.friends || []).map((f) => ({ uid: f.uid, name: f.name, photo: f.photo, color: f.color })) }; } catch { /* usa o que tinha */ }
  return amigos.l;
}

/* fotos lado a lado (a minha primeiro) */
export function rostos(pessoas = [], s = 34, max = 5) {
  const L = [...pessoas].sort((a, b) => (b.eu ? 1 : 0) - (a.eu ? 1 : 0));
  return `<span class="jrostos" style="--s:${s}px">${L.slice(0, max).map((p) => `<span class="jrostos__i${p.st === 'pend' ? ' is-pend' : p.st === 'nao' ? ' is-nao' : ''}" title="${esc(p.name || '')}">${rosto(p, s)}</span>`).join('')}${L.length > max ? `<span class="jrostos__mais">+${L.length - max}</span>` : ''}</span>`;
}
/* "Você e Ana" / "Você, Ana e Bia" (só quem vai) */
export function quemVai(pessoas = []) {
  const n = pessoas.filter((p) => !p.eu && (p.st === 'ok' || p.st === 'dono')).map((p) => (p.name || '').split(' ')[0]).filter(Boolean);
  if (!n.length) return '';
  return `Você${n.length === 1 ? ' e ' : ', '}${n.length > 1 ? `${n.slice(0, -1).join(', ')} e ${n[n.length - 1]}` : n[0]}`;
}
export const comQuem = (it) => { const n = (it?.junto?.pessoas || []).filter((p) => !p.eu && (p.st === 'ok' || p.st === 'dono')).map((p) => (p.name || '').split(' ')[0]).filter(Boolean); return n.length ? (n.length > 1 ? `${n.slice(0, -1).join(', ')} e ${n[n.length - 1]}` : n[0]) : ''; };

/* ---------- editor: "Quem vai com você?" ---------- */
export const juntosHtml = (d = {}) => {
  if (!podeSocial()) return '';
  if (ehCopia(d)) {
    const P = d.junto.pessoas || [], dono = P.find((p) => p.st === 'dono');
    return `<div class="fgroup pjt pjt--copia"><div class="pjt__h">${icon('users', 16)}<b>Evento de ${esc((dono?.name || 'um amigo').split(' ')[0])}</b></div><div class="pjt__lista">${P.map((p) => `<span class="pjt__p">${rosto(p, 30)}<span><b>${p.eu ? 'Você' : esc((p.name || '').split(' ')[0])}</b><small>${ST[p.st] || ''}</small></span></span>`).join('')}</div><p class="pjt__dica">Dia e horário vêm de quem organizou. Se mudar, o seu muda junto.</p></div>`;
  }
  return `<div class="fgroup pjt" data-juntos><div class="pjt__h">${icon('users', 16)}<b>Quem vai com você?</b><small>opcional</small></div><div class="pjt__lista" data-jlista></div><button type="button" class="pjt__add" data-jadd>${icon('plus', 16)} Chamar amigo do Lembra</button><p class="pjt__dica" data-jdica hidden>Quem aceitar recebe os avisos junto com você.</p></div>`;
};

export function ligaJuntos(el, d = {}) {
  const box = el.querySelector('[data-juntos]');
  const inicial = (d.junto?.pessoas || []).filter((p) => !p.eu && p.st !== 'dono');
  const sel = new Map(inicial.map((p) => [p.uid, p]));
  if (!box) return { escolhidos: () => [...sel.keys()], mudou: () => false };
  const desenha = () => {
    box.querySelector('[data-jlista]').innerHTML = [...sel.values()].map((p) => `<span class="pjt__p">${rosto(p, 30)}<span><b>${esc((p.name || '').split(' ')[0])}</b><small>${ST[p.st] || 'vai receber o convite'}</small></span><button type="button" class="pjt__x" data-jx="${esc(p.uid)}" aria-label="Tirar ${esc(p.name || '')}">${icon('x', 14)}</button></span>`).join('');
    box.querySelector('[data-jdica]').hidden = !sel.size;
    box.querySelector('[data-jadd]').innerHTML = `${icon('plus', 16)} ${sel.size ? 'Chamar mais alguém' : 'Chamar amigo do Lembra'}`;
  };
  box.addEventListener('click', async (e) => {
    const x = e.target.closest('[data-jx]'); if (x) { sel.delete(x.dataset.jx); desenha(); return; }
    if (!e.target.closest('[data-jadd]')) return;
    const L = await meusAmigos();
    if (!L.length) return toast('Você ainda não tem amigos no Lembra. Chame alguém em Amigos 😉');
    escolheAmigos(L, [...sel.keys()], (uids) => { for (const u of [...sel.keys()]) if (!uids.includes(u)) sel.delete(u); for (const u of uids) if (!sel.has(u)) sel.set(u, { ...L.find((f) => f.uid === u), st: '' }); desenha(); });
  });
  desenha();
  const antes = new Set(sel.keys());
  return { escolhidos: () => [...sel.keys()], mudou: () => sel.size !== antes.size || [...sel.keys()].some((u) => !antes.has(u)) };
}

function escolheAmigos(L, ja, pronto) {
  const S = new Set(ja);
  let filtro = '';
  const lista = () => L.filter((f) => !filtro || (f.name || '').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').includes(filtro)).map((f) => `<button type="button" class="jpick__it${S.has(f.uid) ? ' is-on' : ''}" data-u="${esc(f.uid)}">${rosto(f, 40)}<b>${esc(f.name || '')}</b><i>${S.has(f.uid) ? icon('check', 16) : ''}</i></button>`).join('') || '<p class="fhelp center">Ninguém com esse nome.</p>';
  openSheet({
    className: 'sheet--tall',
    html: `${sheetHead('Quem vai com você?', { left: '<button class="btn-text" data-close>Cancelar</button>', right: '<button class="btn btn--primary btn--sm" data-ok>Pronto</button>' })}<div class="page page--sheet jpick">${L.length > 6 ? `<input class="input" data-busca placeholder="Procurar amigo" autocomplete="off">` : ''}<div data-lista>${lista()}</div><p class="fhelp">Cada um recebe um convite. Quem aceitar ganha o evento na agenda e os avisos na hora certa.</p></div>`,
    onMount: (a) => {
      const pinta = () => { a.el.querySelector('[data-lista]').innerHTML = lista(); };
      a.el.querySelector('[data-lista]').addEventListener('click', (e) => { const b = e.target.closest('[data-u]'); if (!b) return; S.has(b.dataset.u) ? S.delete(b.dataset.u) : S.add(b.dataset.u); pinta(); });
      a.el.querySelector('[data-busca]')?.addEventListener('input', (e) => { filtro = e.target.value.trim().toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, ''); pinta(); });
      a.el.querySelector('[data-ok]').onclick = () => { a.close(); pronto([...S]); };
    },
  });
}

/* o que vai para o servidor */
export const pacote = (it) => ({ id: it.id, title: it.title, date: it.date, time: it.time || '', cat: it.cat, ...(it.ficha ? { ficha: it.ficha } : {}), ...(it.ingresso ? { ingresso: it.ingresso } : {}) });

/* depois de salvar: manda/atualiza o convite (só quem organizou) */
export async function convida(it, uids) {
  if (!podeSocial() || !it || ehCopia(it)) return null;
  if (!uids.length && !it.junto) return null;
  try {
    const r = await call('/friends/junto-convidar', { ev: pacote(it), para: uids });
    const atual = personal.item(it.id);
    if (atual) savePersonal({ ...atual, junto: r.pessoas?.length ? { owner: eu(), id: it.id, pessoas: r.pessoas } : null });
    const novos = uids.filter((u) => !(it.junto?.pessoas || []).some((p) => p.uid === u));
    if (novos.length) toast(`Convite enviado ${novos.length === 1 ? 'pra 1 amigo' : `pra ${novos.length} amigos`} 💌`);
    return r;
  } catch (e) { toast(mensagemAmigavel(e, 'Não consegui mandar o convite agora. Tento de novo depois.')); return null; }
}
/* o organizador apagou o evento: avisa quem ia */
export function cancela(it) { if (podeSocial() && it?.junto && !ehCopia(it)) call('/friends/junto-cancelar', { id: it.id }).catch(() => {}); }
/* o convidado apagou a cópia: conta como "não vou" */
export function saiDa(it) { if (podeSocial() && ehCopia(it)) call('/friends/junto-responder', { owner: it.junto.owner, id: it.junto.id, ok: false }).catch(() => {}); }

/* ---------- convite recebido ---------- */
const copia = (j) => ({
  id: idCopia(j.owner, j.id), title: j.ev.title, date: j.ev.date, time: j.ev.time || null, cat: j.ev.cat || 'compromisso', repeat: 'none', remind: 'auto',
  ...(j.ev.ficha ? { ficha: j.ev.ficha } : {}), ...(j.ev.ingresso ? { ingresso: { ...j.ev.ingresso, cadeiras: [], cadeira: '', codigo: '' } } : {}),
  junto: { owner: j.owner, id: j.id, pessoas: j.pessoas },
});
function guardaCopia(j) {
  const id = idCopia(j.owner, j.id), atual = personal.item(id), nova = copia(j);
  if (!atual) return savePersonal(nova);
  const mexe = ['title', 'date', 'time'].some((k) => (atual[k] || '') !== (nova[k] || '')) || JSON.stringify(atual.junto?.pessoas) !== JSON.stringify(nova.junto.pessoas) || JSON.stringify(atual.ingresso?.filme) !== JSON.stringify(nova.ingresso?.filme);
  // guarda o que é de cada um (cadeira, código, observação, o que levar)
  return mexe ? savePersonal({ ...atual, title: nova.title, date: nova.date, time: nova.time, junto: nova.junto, ...(nova.ingresso ? { ingresso: { ...nova.ingresso, cadeiras: atual.ingresso?.cadeiras || [], cadeira: atual.ingresso?.cadeira || '', codigo: atual.ingresso?.codigo || '', qtd: atual.ingresso?.qtd || 1 } } : {}) }) : atual;
}

let pendentes = [];
export const convitesPendentes = () => pendentes;
let sincAt = 0, sincP = null;
export async function sincroniza(forca = false) {
  if (!podeSocial() || !personal.ready) return pendentes;
  if (!forca && Date.now() - sincAt < 60e3) return pendentes;
  if (sincP) return sincP;
  sincP = (async () => {
    try {
      const r = await call('/friends/junto-lista');
      sincAt = Date.now();
      pendentes = [];
      for (const j of r.eventos || []) {
        if (j.eu === 'dono') { const it = personal.item(j.id); if (it && !j.cancelado && JSON.stringify(it.junto?.pessoas) !== JSON.stringify(j.pessoas)) savePersonal({ ...it, junto: { owner: j.owner, id: j.id, pessoas: j.pessoas } }); continue; }
        const local = personal.item(idCopia(j.owner, j.id));
        if (j.cancelado || j.eu === 'nao') { if (local) { removePersonal(local.id, { via: 'junto' }); if (j.cancelado) toast(`${(j.pessoas.find((p) => p.st === 'dono')?.name || 'O organizador').split(' ')[0]} cancelou: ${j.ev.title}`); } continue; }
        if (j.eu === 'ok') guardaCopia(j);
        else if (j.eu === 'pend' && j.ev.date >= todayKey()) pendentes.push(j);
      }
      window.dispatchEvent(new CustomEvent('lembra:juntos', { detail: { pendentes: pendentes.length } }));
    } catch { /* sem rede: tenta depois */ }
    sincP = null;
    return pendentes;
  })();
  return sincP;
}

const quando = (ev) => `${fmtDayLong(ev.date)}${ev.time ? ` às ${fmtTime(ev.time)}` : ''}`;
/* cartão do convite (usado na tela e no privado) */
export function cartaoEvento(ev, { pessoas = [], poster = true } = {}) {
  const capa = poster && ev.ingresso?.poster ? `<img class="jcard__capa" src="${esc(ev.ingresso.poster)}" alt="" loading="lazy">` : `<span class="jcard__ic">${icon(ev.ingresso?.filme || /cinema|filme/i.test(ev.title) ? 'ticket' : 'calendar', 22)}</span>`;
  return `<div class="jcard">${capa}<div class="jcard__t"><b>${esc(ev.title)}</b><small>${icon('calendar', 13)} ${esc(quando(ev))}</small>${ev.ingresso?.local ? `<small>${icon('mappin', 13)} ${esc(ev.ingresso.local)}${ev.ingresso.sala ? ` · sala ${esc(ev.ingresso.sala)}` : ''}</small>` : ''}${pessoas.length ? `<span class="jcard__p">${rostos(pessoas, 26)}</span>` : ''}</div></div>`;
}

export async function abreConvite(owner, id, pre = null) {
  let j = pre;
  if (!j) try { j = await call('/friends/junto-ver', { owner, id }); } catch (e) { toast(mensagemAmigavel(e, 'Esse convite não existe mais.')); return; }
  if (j.eu === 'dono' || j.eu === 'ok') { const it = j.eu === 'dono' ? personal.item(j.id) : guardaCopia(j); if (it) import('./views/lembrete-ver.js').then((v) => v.openLembrete(it.id)); return; }
  const dono = j.pessoas.find((p) => p.st === 'dono') || {}, n1 = (dono.name || 'Um amigo').split(' ')[0];
  openSheet({
    className: 'sheet--dialog jconv',
    html: `<div class="dialog jconv__box"><div class="jconv__dono">${rosto(dono, 64)}<p><b>${esc(n1)}</b> te chamou${j.ev.ingresso?.filme ? ' pro cinema' : ''}!</p></div>${cartaoEvento(j.ev, { pessoas: j.pessoas })}${j.cancelado ? '<p class="fhelp center">Esse evento foi cancelado.</p>' : `<button class="btn btn--primary btn--block" data-sim>${icon('check', 18)} Eu vou!</button><button class="btn btn--ghost btn--block" data-nao>Não posso dessa vez</button>`}</div>`,
    onMount: (a) => {
      const responde = async (ok) => {
        try {
          const r = await call('/friends/junto-responder', { owner, id, ok });
          a.close();
          pendentes = pendentes.filter((x) => !(x.owner === owner && x.id === id));
          window.dispatchEvent(new CustomEvent('lembra:juntos', { detail: { pendentes: pendentes.length } }));
          if (ok) { const it = guardaCopia(r); toast(`Combinado! Tá na sua agenda e os avisos chegam pra vocês dois 🎉`); if (it) setTimeout(() => import('./views/lembrete-ver.js').then((v) => v.openLembrete(it.id)), 400); }
          else toast(`Tudo bem, ${n1} vai saber 💛`);
        } catch (e) { toast(mensagemAmigavel(e, 'Não consegui responder agora.')); }
      };
      a.el.querySelector('[data-sim]')?.addEventListener('click', () => responde(true));
      a.el.querySelector('[data-nao]')?.addEventListener('click', () => responde(false));
    },
  });
}

/* evento que chegou pelo privado: se é um convite pra mim, abre o convite; se é meu, abre o lembrete;
   senão, mostra o cartão com "Pôr na minha agenda" (vira um lembrete meu, com os mesmos avisos personalizados) */
const idMandado = (owner, id) => `mn_${String(owner).slice(0, 24)}_${id}`.slice(0, 100);
/* o evento já está na minha agenda? (meu, convite aceito ou guardado do privado) */
export const jaTenhoEvento = (ev) => !!ev && (ev.owner === eu() ? !!personal.item(ev.id) : !!(personal.item(idCopia(ev.owner, ev.id)) || personal.item(idMandado(ev.owner, ev.id))));
export async function abreEventoMandado(ev, nome = '') {
  if (!ev || !ev.id) return;
  const abre = (it) => import('./views/lembrete-ver.js').then((v) => v.openLembrete(it.id));
  if (ev.owner === eu()) { const it = personal.item(ev.id); if (it) return abre(it); toast('Esse evento não está mais na sua agenda.'); return; }
  const copia1 = personal.item(idCopia(ev.owner, ev.id)); if (copia1) return abre(copia1);
  let j = null; try { j = await call('/friends/junto-ver', { owner: ev.owner, id: ev.id }); } catch { j = null; }
  if (j) return abreConvite(ev.owner, ev.id, j);
  const ja = personal.item(idMandado(ev.owner, ev.id)) || personal.events.find((x) => x.title === ev.title && x.date === ev.date && (x.time || '') === (ev.time || ''));
  const passou = ev.date < todayKey();
  openSheet({
    className: 'sheet--dialog jconv',
    html: `<div class="dialog jconv__box"><p class="jconv__de"><b>${esc((nome || 'Seu amigo').split(' ')[0])}</b> te mandou este evento</p>${cartaoEvento(ev)}${ja ? `<button class="btn btn--primary btn--block" data-abre>${icon('eye', 18)} Já está na sua agenda · abrir</button>` : passou ? '<p class="fhelp center">Esse dia já passou.</p>' : `<button class="btn btn--primary btn--block" data-poe>${icon('plus', 18)} Pôr na minha agenda</button>`}<button class="btn btn--ghost btn--block" data-close>Agora não</button></div>`,
    onMount: (a) => {
      a.el.querySelector('[data-abre]')?.addEventListener('click', () => { a.close(); abre(ja); });
      a.el.querySelector('[data-poe]')?.addEventListener('click', () => {
        const it = savePersonal({ id: idMandado(ev.owner, ev.id), title: ev.title, date: ev.date, time: ev.time || null, cat: ev.cat || 'compromisso', repeat: 'none', remind: 'auto', ...(ev.ficha ? { ficha: ev.ficha } : {}), ...(ev.ingresso ? { ingresso: { ...ev.ingresso, cadeiras: [], cadeira: '', codigo: '' } } : {}) });
        a.close();
        if (it) { toast('Pronto, tá na sua agenda. Os avisos chegam no horário 💛'); setTimeout(() => abre(it), 350); }
      });
    },
  });
}

/* faixa no Pessoal com os convites que esperam resposta */
export function faixaConvites() {
  if (!pendentes.length) return '';
  const j = pendentes[0], dono = j.pessoas.find((p) => p.st === 'dono') || {};
  return `<button class="jfaixa" data-action="junto-convites">${rosto(dono, 38)}<span><b>${pendentes.length === 1 ? `${esc((dono.name || 'Um amigo').split(' ')[0])} te chamou` : `${pendentes.length} convites pra você`}</b><small>${esc(j.ev.title)} · ${esc(quando(j.ev))}</small></span><em>Responder</em></button>`;
}
export function abreConvites() {
  if (pendentes.length === 1) return abreConvite(pendentes[0].owner, pendentes[0].id);
  openSheet({
    className: 'sheet--tall',
    html: `${sheetHead('Convites pra você')}<div class="page page--sheet">${pendentes.map((j) => `<button class="jlista__it" data-o="${esc(j.owner)}" data-i="${esc(j.id)}">${cartaoEvento(j.ev, { pessoas: j.pessoas })}</button>`).join('')}</div>`,
    onMount: (a) => a.el.querySelectorAll('[data-o]').forEach((b) => (b.onclick = () => { a.close(); setTimeout(() => abreConvite(b.dataset.o, b.dataset.i), 250); })),
  });
}

/* ---------- perfil do amigo: o que vocês já fizeram juntos ---------- */
export async function juntosCom(uid) { try { return await call('/friends/junto-com', { uid }); } catch { return null; } }
export function blocoJuntos(r, nome1) {
  if (!r || !r.total) return `<section class="jcom"><h3>${icon('users', 16)} Vocês juntos</h3><p class="fhelp">Ainda nada marcado com ${esc(nome1)}. Que tal um cineminha? 🍿</p></section>`;
  return `<section class="jcom"><h3>${icon('users', 16)} Vocês juntos</h3><div class="jcom__n"><span><b>${r.feitos}</b><small>${r.feitos === 1 ? 'coisa feita' : 'coisas feitas'}</small></span><span><b>${r.proximos.length}</b><small>${r.proximos.length === 1 ? 'marcada' : 'marcadas'}</small></span><span><b>${r.total}</b><small>no total</small></span></div>${[...r.proximos.slice(0, 3), ...r.lista.slice(0, 6)].map((x) => `<div class="jcom__it"><span>${esc(x.e || '📅')}</span><b>${esc(x.f || x.t)}</b><small>${x.d.slice(8)}/${x.d.slice(5, 7)}</small></div>`).join('')}</section>`;
}

/* ---------- privado: mandar um evento ---------- */
export function escolheEventoPraMandar(pronto) {
  const t = todayKey();
  const L = personal.events.filter((it) => it.date >= t && it.cat !== 'pagar' && it.cat !== 'receber' && !/remedio|remédio/i.test(it.title)).sort((a, b) => (a.date + (a.time || '')).localeCompare(b.date + (b.time || ''))).slice(0, 40);
  openSheet({
    className: 'sheet--tall',
    html: `${sheetHead('Mandar um evento', { left: '<button class="btn-text" data-close>Cancelar</button>' })}<div class="page page--sheet">${L.length ? L.map((it) => `<button class="jlista__it" data-id="${esc(it.id)}">${cartaoEvento(pacote(it), { pessoas: it.junto?.pessoas || [] })}</button>`).join('') : '<p class="fhelp center">Nenhum compromisso daqui pra frente.</p>'}</div>`,
    onMount: (a) => a.el.querySelectorAll('[data-id]').forEach((b) => (b.onclick = () => { const it = personal.item(b.dataset.id); a.close(); if (it) pronto(it); })),
  });
}
