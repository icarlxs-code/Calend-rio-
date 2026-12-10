/* Ver um lembrete (sem editar): o que a notificação abre.
   Cor da categoria, quando é, quanto falta (horas, minutos e segundos, ao vivo),
   detalhes e os próximos lembretes, cada um com a sua cor. Editar fica num botão. */
import { personal, CATS, REPEATS, occurrences, doneOn, toggleDone, savePersonal } from '../personal.js';
import { itensSair } from '../levar.js';
import { fotoHtml, ligaFoto, semFoto } from '../anexo-foto.js';
import { openSheet, sheetHead, toast } from '../components.js';
import { icon } from '../icons.js';
import { store } from '../store.js';
import { itemTile, openPersonalEditor, apagaItem } from './personal.js';
import { esc, todayKey, addDays, fmtTime, fmtDayLong, diffDays } from '../utils.js';
import { reaisTxt } from '../frase-conta.js';
import { capaFilme } from '../filmes.js';
import { resumoFicha, tipoDe } from '../fichas.js';
import { rostos, quemVai } from '../juntos.js';

const cor = (it) => (CATS[it.cat] || CATS.lembrete).color;
const quando = (it, date) => new Date(`${date}T${it.time || '23:59'}:00`).getTime();

/* próxima ocorrência a partir de hoje (ou a data pedida, se vier da notificação) */
function proxima(it, pedida) {
  if (pedida && /^\d{4}-\d{2}-\d{2}$/.test(pedida)) return pedida;
  const t = todayKey();
  const o = occurrences(t, addDays(t, 400)).find((x) => x.item.id === it.id && !x.done);
  return o ? o.date : it.date || t;
}

function falta(ms) {
  const neg = ms < 0, s = Math.floor(Math.abs(ms) / 1000);
  const d = Math.floor(s / 86400), h = Math.floor((s % 86400) / 3600), m = Math.floor((s % 3600) / 60), ss = s % 60;
  return { neg, d, h, m, s: ss };
}
const p2 = (n) => String(n).padStart(2, '0');

function relogio(it, date) {
  if (!it.time) {
    const n = diffDays(todayKey(), date);
    return `<div class="lv-cont lv-cont--dia"><b>${n === 0 ? 'Hoje' : n === 1 ? 'Amanhã' : n > 1 ? `Em ${n} dias` : n === -1 ? 'Ontem' : `Há ${-n} dias`}</b><small>sem horário marcado</small></div>`;
  }
  const f = falta(quando(it, date) - Date.now());
  const cel = (v, l) => `<span><b>${p2(v)}</b><small>${l}</small></span>`;
  return `<div class="lv-cont${f.neg ? ' is-passou' : ''}"><em>${f.neg ? 'Já passou há' : 'Falta'}</em><div class="lv-cont__g">${f.d ? cel(f.d, f.d === 1 ? 'dia' : 'dias') : ''}${cel(f.h, 'h')}${cel(f.m, 'min')}${cel(f.s, 's')}</div></div>`;
}

function linhaProx(o) {
  const it = o.item, n = diffDays(todayKey(), o.date);
  const dia = n === 0 ? 'Hoje' : n === 1 ? 'Amanhã' : fmtDayLong(o.date);
  return `<button class="lv-it" style="--pc:${cor(it)}" data-ver="${esc(it.id)}" data-d="${o.date}">${itemTile(it, 34)}<span><b>${esc(it.title)}</b><small>${esc(dia)}${it.time ? ` · ${fmtTime(it.time)}` : ''}</small></span>${icon('right', 16)}</button>`;
}

export function openLembrete(id, dataPedida = '') {
  let it = personal.item(id);
  if (!it) return false;
  let date = proxima(it, dataPedida), tick = 0;
  const html = () => {
    it = personal.item(it.id) || it;
    const c = CATS[it.cat] || CATS.lembrete, feito = doneOn(it, date), t = todayKey();
    const prox = occurrences(t, addDays(t, 30)).filter((o) => !o.done && !(o.item.id === it.id && o.date === date)).slice(0, 6);
    const det = [
      it.repeat && it.repeat !== 'none' ? ['repeat', REPEATS[it.repeat] || 'Repete'] : null,
      Number(it.valor) > 0 ? ['cash', reaisTxt(it.valor)] : null,
      it.note ? ['note', it.note] : null,
    ].filter(Boolean);
    // pra levar: a lista da pessoa ou a sugestão do tipo (cinema: carregador, pipoca…) — é o que o aviso "antes de sair" lembra
    const LV = feito ? [] : itensSair(it);
    return `${sheetHead('', { left: '<button class="btn-text" data-close>Fechar</button>', right: `<button class="btn btn--soft btn--sm" data-editar>${icon('edit', 15)} Editar</button>` })}
    <div class="page page--sheet lv" style="--pc:${c.color};--g1:${c.g[0]};--g2:${c.g[1]}">
      <section class="lv-hero">
        <div class="lv-hero__top">${itemTile(it, 52)}<span class="lv-tag">${esc(c.label)}</span></div>
        <h1 class="lv-t${feito ? ' is-feito' : ''}">${esc(it.title)}</h1>
        <p class="lv-q">${icon('calendar', 15)} ${esc(fmtDayLong(date))}${it.time ? ` · ${fmtTime(it.time)}` : ''}</p>
        ${it.junto?.pessoas?.length > 1 ? `<div class="lv-jt">${rostos(it.junto.pessoas, 40)}<span><b>${esc(quemVai(it.junto.pessoas) || 'Convite enviado')}</b><small>${it.junto.pessoas.some((p) => p.st === 'pend') ? `${it.junto.pessoas.filter((p) => p.st === 'pend').length} esperando resposta` : 'Os avisos chegam pra todo mundo'}</small></span></div>` : ''}
        <div data-relogio>${feito ? '<div class="lv-cont lv-cont--dia"><b>Feito ✓</b><small>marcado como feito</small></div>' : relogio(it, date)}</div>
      </section>
      ${it.ingresso ? `<section class="lv-ing"><div class="lv-ing__top">${it.ingresso.filme ? capaFilme(it.ingresso.filme, it.ingresso.poster, 'lv-ing__img') : ''}<div><div class="lv-ing__h">${icon('ticket', 16)} Seu ingresso</div>${it.ingresso.filme ? `<b class="lv-ing__f">${esc(it.ingresso.filme)}</b>` : ''}${it.ingresso.local ? `<small class="lv-ing__l">${esc(it.ingresso.local)}</small>` : ''}</div></div>
        <div class="lv-ing__g">${it.ingresso.sala ? `<span><small>Sala</small><b>${esc(it.ingresso.sala)}</b></span>` : ''}${it.ingresso.cadeira ? `<span><small>${(it.ingresso.cadeiras?.length || 1) > 1 ? `${it.ingresso.cadeiras.length} cadeiras` : 'Cadeira'}</small><b>${esc(it.ingresso.cadeira)}</b></span>` : it.ingresso.qtd > 1 ? `<span><small>Ingressos</small><b>${it.ingresso.qtd}</b></span>` : ''}</div>
        ${it.ingresso.codigo ? `<div class="lv-ing__c"><small>Código</small><b>${esc(it.ingresso.codigo)}</b></div>` : ''}</section>` : ''}
      ${(() => { const R = resumoFicha(it), tp = it.ficha?.tipo ? tipoDe(it.ficha.tipo) : null; return R.length ? `<section class="lv-fx" style="--fx1:${tp.g[0]};--fx2:${tp.g[1]}"><div class="lv-fx__h"><span class="lv-fx__ic">${icon(tp.ic, 16)}</span><b>${esc(tp.nome)}</b></div>${R.map(([l, v]) => `<div class="lv-fx__r"><small>${esc(l)}</small><b>${esc(v)}</b></div>`).join('')}</section>` : ''; })()}
      ${LV.length ? `<section class="lv-levar"><div class="lv-levar__h">${icon('shoppingbag', 16)}<b>Pra levar</b><small>${LV.filter((x) => x.ok).length} de ${LV.length}</small></div><div class="lv-levar__l">${LV.map((x, i) => `<button type="button" class="lv-levar__i${x.ok ? ' is-ok' : ''}" data-lv="${i}" aria-pressed="${x.ok}"><span>${x.ok ? icon('check', 13) : ''}</span>${esc(x.t)}</button>`).join('')}</div></section>` : ''}
      ${fotoHtml(it.foto)}
      ${det.length ? `<section class="lv-det">${det.map(([ic, tx]) => `<div>${icon(ic, 17)}<span>${esc(tx)}</span></div>`).join('')}</section>` : ''}
      <button class="btn ${feito ? 'btn--soft' : 'btn--primary'} btn--block lv-ok" data-feito>${icon('check', 18)} ${feito ? 'Desmarcar' : 'Marcar como feito'}</button>
      <button class="btn btn--block btn--danger-soft lv-del" data-apagar>${icon('trash', 16)} ${it.junto?.owner && it.junto.owner !== store.user?.uid ? 'Sair do evento e apagar' : 'Excluir'}</button>
      ${prox.length ? `<h3 class="sd3__h">Próximos lembretes</h3><section class="lv-lista">${prox.map(linhaProx).join('')}</section>` : ''}
    </div>`;
  };
  // set() já chama onMount: os botões são ligados UMA vez a cada desenho, sempre nesta folha (nunca numa
  // folha antiga que ainda está saindo da tela) — ligar duas vezes fazia "Marcar como feito" marcar e desmarcar
  const s = openSheet({
    className: 'sheet--tall lv-sheet',
    html: html(),
    onClose: () => clearInterval(tick),
    onMount: (a) => bind(a.panel),
  });
  function bind(el) {
    if (!el) return;
    el.querySelector('[data-editar]')?.addEventListener('click', () => { s.close(); setTimeout(() => openPersonalEditor(it.id), 260); });
    el.querySelector('[data-apagar]')?.addEventListener('click', async () => { if (await apagaItem(personal.item(it.id) || it)) s.close(); });
    el.querySelector('[data-feito]')?.addEventListener('click', () => { toggleDone(it, date); s.set(html()); });
    ligaFoto(el, it.foto, () => {
      const atual = personal.item(it.id) || it, foto = atual.foto;
      savePersonal(semFoto(atual)); s.set(html());
      toast('Foto removida', { action: 'Desfazer', onAction: () => { const agora = personal.item(it.id); if (agora) { savePersonal({ ...agora, foto }); if (!s.closed) s.set(html()); } } });
    });
    el.querySelectorAll('[data-lv]').forEach((b) => b.addEventListener('click', () => {
      const atual = personal.item(it.id) || it, i = +b.dataset.lv;
      const L = itensSair(atual).map((x, j) => (j === i ? { ...x, ok: !x.ok } : x));
      savePersonal({ ...atual, levar: L }); s.set(html());
      if (L.every((x) => x.ok)) toast('Tudo na bolsa! 🎒');
    }));
    el.querySelectorAll('[data-ver]').forEach((b) => b.addEventListener('click', () => { it = personal.item(b.dataset.ver) || it; date = b.dataset.d; s.set(html()); s.el.scrollTo({ top: 0, behavior: 'smooth' }); }));
  }
  tick = setInterval(() => {
    if (s.closed) return clearInterval(tick);
    const r = s.panel.querySelector('[data-relogio]');
    if (r && it.time && !doneOn(it, date)) r.innerHTML = relogio(it, date);
  }, 1000);
  return true;
}
