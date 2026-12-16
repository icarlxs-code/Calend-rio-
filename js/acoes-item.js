/* Ações rápidas nas linhas da agenda pessoal (como no iPhone):
   - deslizar para a direita: marca como feito;
   - deslizar para a esquerda: mostra "Amanhã" (ou "Mais") e "Apagar";
   - segurar o dedo (ou botão direito no computador): menu com feito, adiar, outro dia, duplicar, editar e apagar. */
import { personal, savePersonal, toggleDone, doneOn } from './personal.js';
import { openSheet, toast } from './components.js';
import { icon } from './icons.js';
import { esc, todayKey, addDays, dayLabel, fmtTime } from './utils.js';

const ALVO = '#view .prow[data-id], #view .protina__l[data-id], #view .pdest[data-id]';
const ABRE = 150, FEITO = 90, SEGURA = 480;
let ligado = false, aberta = null, semClique = 0;

const repete = (it) => it.repeat && it.repeat !== 'none';
const vibra = () => { try { navigator.vibrate && navigator.vibrate(12); } catch { /* ok */ } };
const itemDe = (row) => ({ it: personal.item(row.dataset.id), date: row.dataset.date || todayKey() });

/* ---------- o que cada ação faz ---------- */
function feito(row) {
  const b = row.querySelector('[data-action="p-done"]');
  if (b) { semClique = 0; b.click(); return; }
  const { it, date } = itemDe(row); if (it) { toggleDone(it, date); window.__calRender && window.__calRender(); }
}
function desfazer(antes, txt) {
  toast(txt, { action: 'Desfazer', ms: 5000, onAction: () => { savePersonal(antes); window.__calRender && window.__calRender(); } });
}
function moveDia(it, date, dias) {
  const antes = { ...it }, novo = addDays(it.date || date, dias);
  savePersonal({ ...it, date: novo });
  desfazer(antes, `Passou para ${dayLabel(novo).toLowerCase()}`);
  window.__calRender && window.__calRender();
}
function maisUmaHora(it, date) {
  const [h, m] = String(it.time || '09:00').split(':').map(Number), tot = h * 60 + m + 60;
  const antes = { ...it }, dia = tot >= 1440 ? addDays(it.date || date, 1) : (it.date || date), t = tot % 1440;
  const time = `${String(Math.floor(t / 60)).padStart(2, '0')}:${String(t % 60).padStart(2, '0')}`;
  savePersonal({ ...it, date: dia, time });
  desfazer(antes, `Agora às ${fmtTime(time)}`);
  window.__calRender && window.__calRender();
}
function duplica(it) {
  const { id, createdAt, updatedAt, done, doneAt, doneDates, junto, ...resto } = it; // eslint-disable-line no-unused-vars
  savePersonal({ ...resto, title: it.title });
  toast('Duplicado ✓'); window.__calRender && window.__calRender();
}
async function apaga(it) {
  const m = await import('./views/personal.js');
  if (await m.apagaItem(it)) window.__calRender && window.__calRender();
}
const edita = (it) => import('./views/personal.js').then((m) => m.openPersonalEditor(it.id));

/* ---------- menu de segurar ---------- */
export function abreMenu(row) {
  const { it, date } = itemDe(row); if (!it) return;
  const on = doneOn(it, date), rep = repete(it);
  const op = (k, ic, t, cls = '') => `<button class="amenu__b${cls}" data-k="${k}">${icon(ic, 20)}<span>${t}</span></button>`;
  openSheet({
    className: 'sheet--dialog',
    html: `<div class="dialog amenu"><div class="amenu__h"><b>${esc(it.title || 'Lembrete')}</b><small>${esc(dayLabel(date))}${it.time ? ` · ${esc(fmtTime(it.time))}` : ''}${rep ? ' · se repete' : ''}</small></div>
      <div class="amenu__l">
        ${op('feito', on ? 'refresh' : 'check', on ? 'Desmarcar' : 'Marcar como feito')}
        ${!rep && it.time ? op('hora', 'clock', 'Adiar 1 hora') : ''}
        ${!rep ? op('amanha', 'right', 'Passar para amanhã') : ''}
        ${op('outro', 'calendar', rep ? 'Mudar dia ou horário' : 'Escolher outro dia')}
        ${op('dup', 'copy', 'Duplicar')}
        ${op('edita', 'edit', 'Editar')}
        ${op('apaga', 'trash', rep ? 'Apagar (todas as datas)' : 'Apagar', ' is-del')}
      </div>
      <button class="btn btn--soft btn--block" data-close>Cancelar</button></div>`,
    onMount: (s) => {
      s.el.querySelectorAll('[data-k]').forEach((b) => (b.onclick = () => {
        const k = b.dataset.k; s.close();
        setTimeout(() => {
          const atual = personal.item(it.id) || it;
          if (k === 'feito') feito(row.isConnected ? row : document.querySelector(`${ALVO.split(',')[0]}[data-id="${it.id}"]`) || row);
          else if (k === 'hora') maisUmaHora(atual, date);
          else if (k === 'amanha') moveDia(atual, date, 1);
          else if (k === 'outro' || k === 'edita') edita(atual);
          else if (k === 'dup') duplica(atual);
          else if (k === 'apaga') apaga(atual);
        }, 220);
      }));
    },
  });
}

/* ---------- deslizar ---------- */
function fecha(g = aberta) {
  if (!g) return;
  g.row.style.transition = 'transform .22s cubic-bezier(.22,.8,.26,1)'; g.row.style.transform = '';
  setTimeout(() => { g.fundo.remove(); g.row.classList.remove('is-sw'); g.row.style.transition = ''; }, 230);
  if (aberta === g) aberta = null;
}
function fundoPara(row, it) {
  const f = document.createElement('div'); f.className = 'swb'; f.setAttribute('aria-hidden', 'true');
  const rep = repete(it);
  f.innerHTML = `<span class="swb__ok">${icon('check', 20)}<b>Feito</b></span><span class="swb__dir">
    <button class="swb__b swb__b--adia" data-sw="${rep ? 'mais' : 'amanha'}">${icon(rep ? 'more' : 'right', 18)}<b>${rep ? 'Mais' : 'Amanhã'}</b></button>
    <button class="swb__b swb__b--del" data-sw="apaga">${icon('trash', 18)}<b>Apagar</b></button></span>`;
  const pai = row.offsetParent || row.parentElement;
  if (getComputedStyle(pai).position === 'static') pai.style.position = 'relative';
  Object.assign(f.style, { top: `${row.offsetTop}px`, left: `${row.offsetLeft}px`, width: `${row.offsetWidth}px`, height: `${row.offsetHeight}px` });
  pai.appendChild(f);
  f.querySelectorAll('[data-sw]').forEach((b) => (b.onclick = (e) => {
    e.stopPropagation(); const k = b.dataset.sw, g = aberta; fecha(g);
    const atual = personal.item(it.id); if (!atual) return;
    if (k === 'apaga') apaga(atual); else if (k === 'amanha') moveDia(atual, row.dataset.date || todayKey(), 1); else abreMenu(row);
  }));
  return f;
}

export function ligaAcoesItem() {
  if (ligado || typeof document === 'undefined') return; ligado = true;
  let g = null, tmr = null;
  const cancelaSegura = () => { clearTimeout(tmr); tmr = null; };
  document.addEventListener('touchstart', (e) => {
    if (e.touches.length !== 1) { g = null; cancelaSegura(); return; }
    const t = e.touches[0], row = e.target.closest?.(ALVO);
    if (aberta && (!row || row !== aberta.row) && !e.target.closest('.swb')) fecha();
    if (!row || e.target.closest('[data-action="p-done"], .swb')) { g = null; return; }
    g = { row, x: t.clientX, y: t.clientY, dx: 0, lock: null, base: aberta && aberta.row === row ? -ABRE : 0 };
    cancelaSegura();
    tmr = setTimeout(() => { if (g && !g.lock && !document.body.classList.contains('mascote-na-mao')) { const r = g.row; g = null; semClique = Date.now(); vibra(); abreMenu(r); } }, SEGURA);
  }, { passive: true });
  document.addEventListener('touchmove', (e) => {
    if (!g) return;
    const t = e.touches[0], dx = t.clientX - g.x, dy = t.clientY - g.y;
    if (g.lock === null && Math.hypot(dx, dy) > 9) {
      cancelaSegura();
      g.lock = Math.abs(dx) > Math.abs(dy) * 1.3;
      if (!g.lock) { g = null; return; }
      const { it } = itemDe(g.row); if (!it) { g = null; return; }
      if (!(aberta && aberta.row === g.row)) { g.fundo = fundoPara(g.row, it); g.row.classList.add('is-sw'); } else g.fundo = aberta.fundo;
      g.row.style.transition = '';
    }
    if (!g.lock) return;
    e.preventDefault();
    g.dx = Math.max(-ABRE - 40, Math.min(FEITO + 50, g.base + dx));
    g.row.style.transform = `translateX(${g.dx}px)`;
    g.fundo.classList.toggle('is-ok', g.dx > 0); g.fundo.classList.toggle('is-pronto', g.dx >= FEITO);
  }, { passive: false });
  const solta = () => {
    cancelaSegura(); if (!g) return; const c = g; g = null; if (!c.lock) return;
    semClique = Date.now();
    if (c.dx >= FEITO) { const novo = { row: c.row, fundo: c.fundo }; fecha(novo); vibra(); feito(c.row); return; }
    if (c.dx <= -60) {
      c.row.style.transition = 'transform .22s cubic-bezier(.22,.8,.26,1)'; c.row.style.transform = `translateX(${-ABRE}px)`;
      aberta = { row: c.row, fundo: c.fundo }; return;
    }
    fecha({ row: c.row, fundo: c.fundo });
  };
  document.addEventListener('touchend', solta, { passive: true });
  document.addEventListener('touchcancel', solta, { passive: true });
  // depois de deslizar ou segurar, o toque não abre o lembrete
  window.addEventListener('click', (e) => {
    if (Date.now() - semClique < 450 && e.target.closest?.(ALVO)) { e.preventDefault(); e.stopPropagation(); return; }
    if (aberta && !e.target.closest('.swb')) { if (e.target.closest(ALVO) === aberta.row) { e.preventDefault(); e.stopPropagation(); } fecha(); }
  }, true);
  // no computador: botão direito abre o mesmo menu
  document.addEventListener('contextmenu', (e) => { const row = e.target.closest?.(ALVO); if (!row) return; e.preventDefault(); abreMenu(row); });
}
