/* Telas de quem atende clientes (modo Trabalho): início enxuto, "veio ou faltou?", véspera, relatório e clientes.
   As regras ficam em ../profissional.js (testadas sem navegador). */
import { store } from '../store.js';
import { ui } from '../ui.js';
import { WORK, isMarketing, ent } from '../constants.js';
import { icon } from '../icons.js';
import { esc, todayKey, addDays, fmtTime, dayLabel, fmtMonth, monthKey } from '../utils.js';
import { brl } from '../financas.js';
import { hasPro, openPlans } from '../billing.js';
import { openSheet, sheetHead, toast, emptyState } from '../components.js';
import { inicioCompleto, defineInicioCompleto, inicioEnxuto, pendentesPresenca, aConfirmarAmanha, resumoDoMes, listaClientes, mensagemVespera, linkWhatsApp, temAtendimento, compareceu, faltou, valorDe } from '../profissional.js';

const ROTULO = { aguardando: 'Aguardando', confirmado: 'Confirmado', remarcacao: 'Pediu outro horário', faltou: 'Faltou', compareceu: 'Veio' };
const estadoDe = (e) => (e.status === 'feito' && e.atendimento !== 'faltou' ? 'compareceu' : e.atendimento || '');

export const valorPadrao = () => Number(store.state.settings.find((s) => s.id === 'profissional')?.valorPadrao) || 0;
const eventos = () => store.state.events.filter((e) => !e.deletedAt);
const trava = (t, s) => `<section class="block pro-trava"><div class="pro-trava__ic">${icon('lock', 18)}</div><div><b>${esc(t)}</b><p>${esc(s)}</p></div><button class="btn btn--soft btn--sm" data-action="prof-plano">Ver o Profissional</button></section>`;

/* ---------- "veio ou faltou?" ---------- */
export function cartaoPresenca(agora = Date.now()) {
  const L = pendentesPresenca(eventos(), agora).slice(0, 5);
  if (!L.length) return '';
  return `<section class="block pro-presenca"><h2 class="block__title">${icon('check', 16)} Veio ou faltou?</h2>
    ${L.map((e) => `<div class="pro-linha"><div class="pro-linha__t"><b>${esc(e.cliente?.nome || e.title || 'Atendimento')}</b><small>${esc(dayLabel(e.date))} às ${esc(fmtTime(e.time))}</small></div>
      <div class="pro-linha__b"><button class="btn btn--soft btn--sm" data-action="prof-presenca" data-id="${esc(e.id)}" data-v="faltou">Faltou</button><button class="btn btn--primary btn--sm" data-action="prof-presenca" data-id="${esc(e.id)}" data-v="veio">Veio</button></div></div>`).join('')}
  </section>`;
}

/* ---------- véspera: mensagem pronta no WhatsApp do profissional ---------- */
export function cartaoVespera(hoje = todayKey()) {
  const L = aConfirmarAmanha(eventos(), hoje);
  if (!L.length) return '';
  if (!hasPro()) return trava(`Amanhã você tem ${L.length} ${L.length === 1 ? 'atendimento' : 'atendimentos'} sem confirmação`, 'O plano Profissional deixa a mensagem de confirmação pronta no seu WhatsApp.');
  return `<section class="block pro-vespera"><h2 class="block__title">${icon('bell', 16)} Confirme os de amanhã</h2>
    ${L.map((e) => `<div class="pro-linha"><div class="pro-linha__t"><b>${esc(e.cliente?.nome || e.title || 'Atendimento')}</b><small>${esc(fmtTime(e.time))}${e.cliente?.fone ? '' : ' · sem WhatsApp salvo'}</small></div>
      <button class="btn btn--primary btn--sm" data-action="prof-vespera" data-id="${esc(e.id)}">${icon('phone', 14)} Mandar</button></div>`).join('')}
  </section>`;
}
export async function mandaVespera(id) {
  const e = store.event(id); if (!e) return;
  const nome = e.cliente?.nome || '';
  let link = null;
  try { const m = await import('../atendimento-resposta.js'); link = await Promise.race([m.linkDoAtendimento(e), new Promise((r) => setTimeout(r, 6000, null))]); } catch { /* sem link: a mensagem pergunta direto */ }
  const url = linkWhatsApp(e.cliente?.fone || '', mensagemVespera(e, nome, link));
  window.open(url, '_blank', 'noopener');
}
export async function marcaPresenca(id, veio) {
  const e = store.event(id); if (!e || !store.canEdit('events', e)) return;
  await store.upsert('events', veio ? { ...e, atendimento: 'compareceu', status: 'feito' } : { ...e, atendimento: 'faltou' });
  toast(veio ? 'Marcado: veio ✓' : 'Marcado: faltou');
}

/* ---------- início do Trabalho: só os atendimentos de hoje ---------- */
export function inicioDeAtendimentos(date) {
  const hoje = todayKey(), lista = store.eventsOn(date, { person: ui.person }).sort((a, b) => (a.time || '99').localeCompare(b.time || '99'));
  const linhas = lista.map((e) => { const st = estadoDe(e);
    return `<button class="pro-atend" data-action="open-event" data-id="${esc(e.id)}"><b class="pro-atend__h">${e.time ? esc(fmtTime(e.time)) : '—'}</b>
      <span class="pro-atend__t"><b>${esc(e.cliente?.nome || e.title || 'Atendimento')}</b><small>${esc(e.cliente?.nome && e.title ? e.title : '')}</small></span>
      ${st ? `<span class="pro-estado pro-estado--${esc(st)}">${esc(ROTULO[st] || st)}</span>` : e.status === 'feito' ? '<span class="pro-estado pro-estado--compareceu">Feito</span>' : ''}</button>`; }).join('');
  return `${date === hoje ? cartaoPresenca() + cartaoVespera(hoje) : ''}
    <section class="block pro-hoje"><div class="pro-hoje__top"><h2 class="block__title">${date === hoje ? 'Hoje' : esc(dayLabel(date))}</h2>
      <button class="btn btn--primary btn--sm" data-action="new-whatsapp" data-date="${esc(date)}">${icon('plus', 16)} Agendar</button></div>
      ${linhas || `<div class="pro-vazio"><span class="pro-vazio__ic">${icon(date === hoje ? 'sparkles' : 'calendar', 22)}</span><span><b>${date === hoje ? 'Nada para hoje' : 'Nenhum atendimento neste dia'}</b><small>${date === hoje ? 'Dia livre. Toque no + para agendar.' : 'Toque no + para agendar aqui.'}</small></span></div>`}
    </section>${date === hoje ? proximosDias(hoje) : ''}`;
}

/* ---------- o que vem por aí: amanhã e os próximos dias, agrupados por dia ---------- */
export function proximosDias(hoje = todayKey(), dias = 7, max = 6) {
  const fim = addDays(hoje, dias);
  const L = eventos().filter((e) => e.date > hoje && e.date <= fim && (ui.person === 'all' || !ui.person || (e.assignees || []).includes(ui.person)))
    .sort((a, b) => (a.date + (a.time || '99')).localeCompare(b.date + (b.time || '99'))).slice(0, max);
  if (!L.length) return '';
  const nomeDia = (d) => (d === addDays(hoje, 1) ? 'Amanhã' : dayLabel(d));
  const grupos = [];
  for (const e of L) { const g = grupos[grupos.length - 1]; if (g && g.d === e.date) g.L.push(e); else grupos.push({ d: e.date, L: [e] }); }
  return `<section class="block pro-prox"><div class="pro-hoje__top"><h2 class="block__title">${icon('calendar', 16)} Próximos dias</h2>
      <button class="btn-text btn-text--sm" data-action="tab" data-tab="mes">Ver agenda</button></div>
    ${grupos.map((g) => { const [, mm, dd] = g.d.split('-');
      return `<div class="pro-prox__dia"><div class="pro-prox__data"><b>${dd}</b><small>${esc(nomeDia(g.d) === 'Amanhã' ? 'amanhã' : new Date(`${g.d}T12:00`).toLocaleDateString('pt-BR', { weekday: 'short' }).replace('.', ''))}</small></div>
        <div class="pro-prox__itens">${g.L.map((e) => `<button class="pro-prox__i" data-action="open-event" data-id="${esc(e.id)}"><i class="pro-prox__cor" style="--c:var(--t-${esc(e.type || 'outro')}, var(--accent))"></i><span><b>${esc(e.cliente?.nome || e.title || 'Compromisso')}</b><small>${e.time ? esc(fmtTime(e.time)) : 'Dia todo'}${e.cliente?.nome && e.title ? ` · ${esc(e.title)}` : ''}</small></span>${icon('right', 16)}</button>`).join('')}</div></div>`; }).join('')}
  </section>`;
}

/* ---------- aba Clientes ---------- */
const mesDe = () => { const m = ui.profMes || monthKey(todayKey()); return m; };
const moveMes = (m, n) => { const [y, mm] = m.split('-').map(Number), d = new Date(y, mm - 1 + n, 1); return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}`; };

function relatorio() {
  if (!hasPro()) return trava('Relatório de faltas', 'Veja por mês quantas pessoas faltaram, quantas confirmaram e quanto isso vale em reais.');
  const mes = mesDe(), r = resumoDoMes(eventos(), mes, valorPadrao());
  return `<section class="block pro-rel"><div class="pro-rel__top"><button class="iconbtn" data-action="prof-mes" data-n="-1" aria-label="Mês anterior">${icon('left', 18)}</button><h2 class="block__title">${esc(fmtMonth(mes))}</h2><button class="iconbtn" data-action="prof-mes" data-n="1" aria-label="Próximo mês">${icon('right', 18)}</button></div>
    <div class="pro-rel__grid">
      <div><b>${r.confirmacoes}</b><small>confirmações</small></div>
      <div><b>${r.compareceram}</b><small>vieram</small></div>
      <div class="is-falta"><b>${r.faltas}</b><small>faltas${r.total ? ` · ${r.taxaFalta}%` : ''}</small></div>
      <div class="is-falta"><b>${brl(r.perdido)}</b><small>deixou de ganhar</small></div>
    </div>
    ${r.semResposta ? `<p class="pro-rel__av">${r.semResposta} atendimento${r.semResposta > 1 ? 's' : ''} sem resposta de “veio ou faltou”.</p>` : ''}
    <button class="btn-text btn-text--sm" data-action="prof-valor">${valorPadrao() ? `Valor de cada atendimento: ${brl(valorPadrao())} · mudar` : 'Definir quanto vale cada atendimento'}</button>
  </section>`;
}

export function renderClientes(renderEmpresas) {
  const aba = ui.profAba || (isMarketing() ? 'grupos' : 'clientes');
  const seg = `<div class="seg" role="tablist"><button class="seg__b${aba === 'clientes' ? ' is-on' : ''}" data-action="prof-aba" data-v="clientes">Clientes</button><button class="seg__b${aba === 'grupos' ? ' is-on' : ''}" data-action="prof-aba" data-v="grupos">${esc(ent(true))}</button></div>`;
  if (aba === 'grupos') return renderEmpresas().replace('<div class="page">', `<div class="page">${seg}`);
  const L = hasPro() ? listaClientes(eventos()) : [];
  return `<header class="hdr"><div class="hdr__row"><div class="hdr__titles"><p class="hdr__eyebrow">${hasPro() ? `${L.length} ${L.length === 1 ? 'cliente' : 'clientes'}` : 'Plano Profissional'}</p><h1>Clientes</h1></div>
      <div class="hdr__actions"><button class="btn btn--primary btn--sm" data-action="new-whatsapp">${icon('plus', 16)} Agendar</button></div></div></header>
  <div class="page">${seg}${relatorio()}
    ${!hasPro() ? trava('Lista de clientes', 'Nome, WhatsApp e o histórico de atendimentos e faltas de cada pessoa, sem digitar de novo.')
      : !L.length ? emptyState('Nenhum cliente ainda', 'Quando você agendar pelo WhatsApp com o nome e o número da pessoa, ela aparece aqui com o histórico.', `<button class="btn btn--primary" data-action="new-whatsapp">${icon('plus', 18)} Agendar</button>`)
      : `<div class="pro-clientes">${L.map((c) => `<button class="pro-cli" data-action="prof-cliente" data-k="${esc(c.chave)}"><span class="pro-cli__av">${esc(c.nome.trim().charAt(0).toUpperCase())}</span>
          <span class="pro-cli__t"><b>${esc(c.nome)}</b><small>${esc(c.fone || 'sem WhatsApp')}</small></span>
          <span class="pro-cli__n"><b>${c.atendimentos}</b><small>veio</small></span><span class="pro-cli__n${c.faltas ? ' is-falta' : ''}"><b>${c.faltas}</b><small>faltou</small></span></button>`).join('')}</div>`}
  </div>`;
}

export function abreCliente(chave) {
  const c = listaClientes(eventos()).find((x) => x.chave === chave); if (!c) return;
  openSheet({ className: 'sheet--wa', html: sheetHead(c.nome) + `<div class="wa">
    <p class="fhelp">${c.atendimentos} ${c.atendimentos === 1 ? 'atendimento' : 'atendimentos'} · ${c.faltas} ${c.faltas === 1 ? 'falta' : 'faltas'}</p>
    ${c.fone ? `<a class="btn btn--block" target="_blank" rel="noopener noreferrer" href="${esc(linkWhatsApp(c.fone, ''))}">${icon('phone', 16)} Chamar no WhatsApp</a>` : ''}
    <div class="pro-hist">${c.historico.map((e) => { const st = estadoDe(e); return `<button class="pro-atend" data-action="open-event" data-id="${esc(e.id)}"><b class="pro-atend__h">${esc(e.date.split('-').reverse().slice(0, 2).join('/'))}</b><span class="pro-atend__t"><b>${esc(e.title || 'Atendimento')}</b><small>${esc(fmtTime(e.time))}</small></span>${st ? `<span class="pro-estado pro-estado--${esc(st)}">${esc(ROTULO[st] || st)}</span>` : ''}</button>`; }).join('')}</div></div>` });
}

export function definirValor() {
  openSheet({ className: 'sheet--wa', html: sheetHead('Quanto vale cada atendimento?') + `<form class="wa" novalidate><p class="fhelp">Usado para somar quanto as faltas custaram. Se um atendimento tiver valor próprio, vale o dele.</p>
    <label class="wa__campo"><span class="flabel">Valor médio (R$)</span><input class="input" name="v" type="text" inputmode="decimal" value="${valorPadrao() || ''}" placeholder="Ex.: 80"></label>
    <div class="wa__rodape"><button class="btn btn--primary btn--block" type="submit">Salvar</button></div></form>`, onMount: ({ el, close }) => {
    el.querySelector('form').onsubmit = async (ev) => {
      ev.preventDefault();
      const v = Number(String(el.querySelector('[name="v"]').value).replace(/\./g, '').replace(',', '.')) || 0;
      await store.upsert('settings', { id: 'profissional', valorPadrao: Math.max(0, Math.min(100000, v)) });
      close(); toast('Valor salvo ✓'); window.__calRender?.();
    };
  } });
}
export { inicioCompleto, defineInicioCompleto, inicioEnxuto, moveMes, openPlans, ROTULO, valorDe, temAtendimento, compareceu, faltou };
