/* Tela do CLIENTE: somente leitura, somente a empresa dele */
import { TYPES, isPost, clientStatus, durationOf, typeStyle } from '../constants.js';
import {
  esc, dayLabel, todayKey, addDays, fromKey, toKey, relDay, fmtDayShort, fmtDayLong, fmtMonth, monthKey, addMonths,
  WD_LETTER, fmtTime, toMin, fromMin, rgba, textOn, initials,
} from '../utils.js';
import { icon } from '../icons.js';
import { CONFIG } from '../../config.js';

const st = { data: null, tab: 'proximos', month: monthKey(todayKey()), sel: todayKey() };

export function showClient(root, data, { canGoBack = false, preview = false } = {}) {
  st.data = data;
  st.tab = 'proximos';
  if (!preview) {
    document.title = `${data.company.name} · Cronograma`;
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute('content', data.company.color);
    document.body.classList.add('is-client');
  }
  const draw = () => {
    root.innerHTML = clientHtml(canGoBack);
    root.querySelectorAll('[data-c]').forEach((b) => (b.onclick = () => {
      const a = b.dataset.c;
      if (a === 'tab') st.tab = b.dataset.v;
      if (a === 'month') st.month = addMonths(st.month, Number(b.dataset.v));
      if (a === 'sel') st.sel = b.dataset.v;
      if (a === 'back') {
        location.hash = '';
        location.reload();
        return;
      }
      draw();
    }));
  };
  draw();
}

export function showClientError(root, msg) {
  document.body.classList.add('is-client');
  root.innerHTML = `<div class="client-error">${icon('link', 36)}<h2>Link indisponível</h2><p>${esc(msg)}</p></div>`;
}

function coLogo(c, size) {
  if (c.logo) return `<span class="logo logo--img" style="--s:${size}px;--r:${Math.round(size * 0.28)}px"><img src="${esc(c.logo)}" alt=""></span>`;
  return `<span class="logo" style="--s:${size}px;--r:${Math.round(size * 0.28)}px;background:#fff;color:${c.color}">${esc(initials(c.name))}</span>`;
}

function card(e) {
  const t = TYPES[e.type] || TYPES.outro;
  const status = clientStatus(e);
  const showRange = !isPost(e.type) && e.time;
  return `<article class="ccard ccard--${e.status}">
    <div class="ccard__time"><strong>${e.time ? fmtTime(e.time) : '—'}</strong>${showRange ? `<small>${fmtTime(fromMin(toMin(e.time) + durationOf(e)))}</small>` : ''}</div>
    <div class="ccard__body">
      <div class="ccard__top"><span class="tbadge tbadge--${e.type}"${typeStyle(e.type)}>${icon(t.icon, 13)}${t.label}</span><span class="cstatus cstatus--${e.status}">${e.status === 'feito' ? icon('check', 12) : ''}${status}</span></div>
      <h4>${esc(e.title || t.label)}</h4>
      ${e.description ? `<p>${esc(e.description)}</p>` : ''}
      ${e.location ? `<p class="ccard__loc">${icon('pin', 13)} ${esc(e.location)}</p>` : ''}
    </div>
  </article>`;
}

function grouped(evs) {
  let last = '';
  return evs.map((e) => {
    const h = e.date !== last ? `<h3 class="dayhead${e.date === todayKey() ? ' is-today' : ''}">${esc(dayLabel(e.date))}</h3>` : '';
    last = e.date;
    return h + card(e);
  }).join('');
}

function clientHtml(canGoBack) {
  // Página do cliente: só o cronograma, por dia, do hoje em diante. Sem números internos e sem "o que já foi feito".
  const { company: c, events, updatedAt } = st.data;
  const t = todayKey();
  const color = c.color || '#333';
  const prox = events.filter((e) => e.date >= t).sort((a, b) => (a.date + (a.time || '99')).localeCompare(b.date + (b.time || '99')));
  const semana = (k) => { const d = fromKey(k); return addDays(k, -((d.getDay() + 6) % 7)); };
  let ultSem = '', ultDia = '';
  const lista = prox.map((e) => {
    let h = '';
    const s = semana(e.date);
    if (s !== ultSem) { ultSem = s; h += `<h2 class="crx__sem">${s === semana(t) ? 'Esta semana' : s === addDays(semana(t), 7) ? 'Próxima semana' : `Semana de ${esc(fmtDayShort(s))}`}</h2>`; }
    if (e.date !== ultDia) { ultDia = e.date; const d = fromKey(e.date); h += `<div class="crx__dia${e.date === t ? ' is-hoje' : ''}"><b>${d.getDate()}</b><span>${esc(dayLabel(e.date))}</span></div>`; }
    const ty = TYPES[e.type] || TYPES.outro;
    return h + `<article class="crx__item">
      <time>${e.time ? fmtTime(e.time) : 'Dia todo'}</time>
      <div><small>${esc(ty.label)}</small><h3>${esc(e.title || ty.label)}</h3>${e.description ? `<p>${esc(e.description)}</p>` : ''}${e.location ? `<p class="crx__loc">${icon('pin', 13)} ${esc(e.location)}</p>` : ''}</div>
    </article>`;
  }).join('');
  return `
  <div class="crx" style="--cc:${color};--cc-on:${textOn(color)}">
    <header class="crx__top">
      ${canGoBack ? `<button class="crx__back" data-c="back">${icon('left', 16)} Voltar ao app</button>` : ''}
      ${coLogo(c, 52)}
      <div><h1>${esc(c.name)}</h1><p>Cronograma${c.instagram ? ` · @${esc(c.instagram)}` : ''}</p></div>
    </header>
    <main class="crx__body">
      ${lista || `<div class="crx__vazio">${icon('calendar', 28)}<h3>Nada programado ainda</h3><p>Assim que o cronograma for montado, ele aparece aqui.</p></div>`}
    </main>
    <footer class="crx__pe">Atualizado em ${new Date(updatedAt || Date.now()).toLocaleString('pt-BR', { day: '2-digit', month: '2-digit', hour: '2-digit', minute: '2-digit' })} · ${esc(CONFIG.appName)}</footer>
  </div>`;
}
