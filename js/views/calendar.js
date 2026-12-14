/* Telas "Hoje" (agenda do dia) e "Calendário" (mês) */
import { vazio } from '../secoes.js';
import { disposicao, acessorios, fraseDaHora } from '../hora.js';
import { quoteOfDay, personal } from '../personal.js';
import { conversas } from '../social.js';
import { botaoMensagens } from '../social.js';
import { cena, momento } from '../cena.js';
import { streak } from '../reward.js';
import { store } from '../store.js';
import { ui } from '../ui.js';
import { TYPES, isPost, durationOf, typeStyle, WORK, ent, isMarketing, crew, todos } from '../constants.js';
import {
  esc, todayKey, addDays, diffDays, startOfWeek, fromKey, toKey, fmtDayLong, fmtDayShort, relDay, fmtMonth,
  WD_LETTER, WD_SHORT, dayLabel, fmtDuration, MONTHS_SHORT, MONTHS, toMin, nowMin, fmtTime, fmtCountdown, greeting, rgba, textOn,
} from '../utils.js';
import { icon } from '../icons.js';
import { modoSwitch, meRing, avatar, avatars, logo, eventCard, emptyState, typeBadge, whoText, timeRange, logoOrType } from '../components.js';
import { dayInsights, nextUp } from '../insights.js';
import { teamBoardCard } from './teamboard.js';
import { professionFor } from '../../functions/catalog.js';
import { dayBrief, dayBriefRows, freeTime } from '../planner.js';
import { itensAtrasados } from './atrasados.js';
import { sininho } from '../sininho.js';
import { levelInfo, offensive } from '../game.js';
import { cartao as cartaoClima } from '../clima/cartao.js';
import { inicioEnxuto } from '../profissional.js';
import { introModo } from '../intro-modo.js';
import { inicioDeAtendimentos } from './profissional.js';
import { fxLinha } from '../futuro.js';

/* ---------- elementos compartilhados ---------- */
export function personSwitch() {
  if (store.team.length < 2) return ''; // conta própria: sem seletor de pessoa
  const opts = [{ id: 'all', name: 'Todos' }, ...store.team];
  return `<div class="seg" role="tablist">
    ${opts.map((o) => `<button class="seg__btn${ui.person === o.id ? ' is-on' : ''}" data-action="set-person" data-p="${o.id}">
      ${o.id === 'all' ? icon('users', 15) : avatar(o.id, 18)}<span>${store.me === o.id ? 'Você' : esc(o.name)}</span></button>`).join('')}
  </div>`;
}

function companyDots(evs, max = 4) {
  const seen = [];
  evs.forEach((e) => {
    if (!seen.includes(e.companyId)) seen.push(e.companyId);
  });
  return seen.slice(0, max).map((id) => `<i style="background:${store.company(id)?.color || '#999'}"></i>`).join('');
}

/* ======================== HOJE ======================== */
export function renderToday() {
  const date = ui.date;
  const today = todayKey();
  const evs = store.eventsOn(date, { person: ui.person });
  const insights = dayInsights(date, ui.person);
  // contorno só para o que é problema de verdade (conflito, atraso); "sem responsável" fica no aviso, sem pintar todos os cartões
  const flagged = insights.filter((i) => i.level === 'warn' && i.icon !== 'flag' && i.icon !== 'user').flatMap((i) => i.ids || []);
  const me = store.visita ? null : store.member(store.me);
  const hojeEvs = store.eventsOn(today, { person: ui.person });
  const ofe = (() => { try { return offensive().days; } catch { return 0; } })();

  // Semana
  // faixa contínua de dias (rola sem parar e vira o mês sozinha); a janela anda junto com a rolagem
  const center = ui.stripCenter || date;
  const stripFrom = addDays(startOfWeek(center), -42);
  const week = Array.from({ length: 126 }, (_, i) => addDays(stripFrom, i));
  const weekLabel = (() => { const d = fromKey(center); const m = MONTHS[d.getMonth()]; return `${m.charAt(0).toUpperCase() + m.slice(1)} ${d.getFullYear()}`; })();

  // topo compacto: "Hoje" + a data; a saudação vai para o Foco
  const header = `
  <header class="hdr hdr--hoje">
    ${modoSwitch('work')}
    <div class="hdr__row">
      <div class="hdr__titles">
        ${date === today ? `<p class="hdr__sub hdr__sub--v2">${esc(fmtDayShort(date))}${hojeEvs.length ? ` · ${hojeEvs.filter((e) => e.status === 'feito').length} de ${hojeEvs.length} feitas` : ''}${ofe ? ` <span class="l-streak" title="Ofensiva: ${ofe} ${ofe === 1 ? 'dia' : 'dias'} seguidos">${icon('flame', 13)}${ofe}</span>` : ''}</p>
        <h1 class="hdr__ola">${esc(greeting())}${me ? `, <span class="l-grad">${esc(me.name.split(' ')[0])}</span>` : ''}</h1>` : `<h1>${esc(relDay(date))}</h1>
        <p class="hdr__sub">${esc(fmtDayLong(date))}</p>`}
        ${(!isMarketing() && WORK.profession) || store.shared || Object.keys(store.profile?.teams || {}).length ? `<div class="hdr__chips">
          ${!isMarketing() && WORK.profession ? `<button class="profchip" data-action="ficha">${icon(WORK.badge || 'briefcase', 13)} ${esc(professionFor(WORK.profession, store.profile?.pronoun))}</button>` : ''}
          ${store.shared || Object.keys(store.profile?.teams || {}).length ? `<button class="wschip" data-action="share">${icon('users', 13)} ${store.shared ? `Agenda de ${esc(store.shared.ownerName)}` : 'Minha agenda'} ${icon('down', 12)}</button>` : ''}
        </div>` : ''}
      </div>
      <div class="hdr__actions">
        ${date !== today ? `<button class="chip chip--accent" data-action="go-today">Hoje</button>` : ''}
        ${botaoMensagens()}
        <button class="iconbtn iconbtn--ai" data-action="assistant" aria-label="Assistente">${icon('sparkle', 20)}</button>
        <button class="iconbtn iconbtn--me" data-action="profile" aria-label="Seu perfil e conquistas">${me ? meRing(me.id, 32) : icon('user', 20)}</button>
      </div>
    </div>
  </header>`;
  const MESES_CURTO = ['jan', 'fev', 'mar', 'abr', 'mai', 'jun', 'jul', 'ago', 'set', 'out', 'nov', 'dez'];
  // semana compacta: só os dias (rola) e o mês embaixo (abre o Calendário)
  const weekHtml = `<div class="week week--c">
      <div class="week__days daystrip" data-strip data-sel="${date}">
        ${week.map((k, ix) => {
          const d = fromKey(k);
          const mo = ix === 0 || k.slice(8) === '01' ? `<span class="wday__mo">${MESES_CURTO[d.getMonth()]}</span>` : '';
          const de = store.eventsOn(k, { person: ui.person });
          const pending = de.filter((e) => e.status !== 'feito').length;
          return `<button class="wday${k === date ? ' is-sel' : ''}${k === today ? ' is-today' : ''}${k.slice(8) === '01' ? ' is-first' : ''}" data-action="set-date" data-k="${k}">
            ${mo}<span class="wday__l">${WD_SHORT[d.getDay()]}</span>
            <span class="wday__n">${d.getDate()}</span>
            <span class="wday__dots">${companyDots(de, 3)}${!de.length ? '<i class="none"></i>' : ''}</span>
            ${pending ? `<span class="sr">${pending} ${pending === 1 ? 'pendente' : 'pendentes'}</span>` : ''}
          </button>`;
        }).join('')}
      </div>
      <button class="week__mes" data-action="tab" data-tab="mes"><span data-striplabel>${esc(weekLabel)}</span></button>
    </div>`;

  // início enxuto (padrão no Trabalho): só os atendimentos do dia, com o estado de cada um e o botão de agendar.
  // Clima, recados, ranking e mascote animado seguem no código e voltam em Ajustes → "Início completo".
  if (inicioEnxuto()) return `${header}
  ${weekHtml}
  <div class="page">
    ${store.demo ? demoBanner() : ''}
    
    ${inicioDeAtendimentos(date)}
  </div>`;

  // contas do dia (usadas no Foco): feitos, total e os tipos (chips recolhidos)
  const counts = {};
  evs.forEach((e) => (counts[e.type] = (counts[e.type] || 0) + 1));
  const done = evs.filter((e) => e.status === 'feito').length;
  const pct = evs.length ? Math.round((done / evs.length) * 100) : 0;
  const typesHtml = `<div class="summary__types">
          ${Object.entries(counts).sort((a, b) => b[1] - a[1]).map(([t, n]) => `<span class="tcount tbadge--${t}"${typeStyle(t)}>${icon(TYPES[t].icon, 13)}${TYPES[t].label} <b>${n}</b></span>`).join('')}
        </div>`;

  // Equipe no dia (onde cada um estará)
  const team = ui.person === 'all' && store.team.length > 1 ? `<section class="block">
      <h2 class="block__title">${icon('route', 16)} Onde cada um vai estar</h2>
      <div class="team">${store.team.map((m) => teamCol(m, date)).join('')}</div>
    </section>` : '';

  // ---------- FOCO: uma coisa em destaque, uma ação principal ----------
  const atras = date === today ? itensAtrasados() : [];
  const nUp = date === today ? nextUp(ui.person) : null;
  const pend1 = date === today && !nUp ? evs.find((e) => e.status !== 'feito') : null;
  const alvo = nUp || pend1;
  const totalGeral = store.state.events.length;
  const dias = streak().days;
  const amanha = addDays(today, 1);
  const prim = (attrs, label) => `<button class="foco__go" ${attrs}>${label}</button>`;
  const sec = (attrs, label) => `<button class="foco__sec" ${attrs}>${label}</button>`;
  let F;
  if (atras.length) F = { mood: 'desconfiado', lbl: 'Ficou pra trás', tit: atras.length === 1 ? '1 ficou pra trás' : `${atras.length} ficaram pra trás`, sub: atras.slice(0, 2).map((x) => x.title).join(' · '), acts: prim('data-action="atrasados"', 'Resolver') };
  else if (!evs.length) F = { mood: 'acena', lbl: 'Comece por aqui', tit: `O que você não pode esquecer ${date === today ? 'hoje' : relDay(date).toLowerCase()}?`, sub: 'Eu te aviso na hora certa.', vazio: true, acts: prim(`data-action="new-event" data-date="${date}"`, `${icon('plus', 18)} Criar meu 1º lembrete`) };
  else if (date !== today) F = { mood: 'feliz', lbl: fmtDayLong(date), tit: `${evs.length} ${evs.length === 1 ? 'lembrete' : 'lembretes'}`, sub: done ? `${done} já ${done === 1 ? 'feito' : 'feitos'}` : '', acts: prim(`data-action="new-event" data-date="${date}"`, `${icon('plus', 18)} Adicionar`) };
  else if (alvo) {
    const mins = alvo.time ? toMin(alvo.time) - nowMin() : null, c = store.company(alvo.companyId);
    F = { id: alvo.id, mood: 'feliz', lbl: nUp ? (mins > 0 ? `Próximo · ${fmtCountdown(mins)}` : 'Acontecendo agora') : `${greeting()}${me ? ', ' + me.name : ''}`,
      tit: `${alvo.time ? fmtTime(alvo.time) + ' · ' : ''}${alvo.title || TYPES[alvo.type]?.label || ''}`, sub: [TYPES[alvo.type]?.label, c ? c.name : '', alvo.location || ''].filter(Boolean).join(' · '),
      acts: prim(`data-action="toggle-done" data-id="${alvo.id}"`, `${icon('check', 18)} Concluir`) + sec(`data-action="adiar-1h" data-id="${alvo.id}"`, 'Adiar 1 h') };
  } else F = { mood: 'comemora', lbl: `${greeting()}${me ? ', ' + me.name : ''}`, tit: 'Dia 100%! 🏆', sub: 'Tudo feito. Que tal deixar amanhã pronto?', acts: prim(`data-action="new-event" data-date="${amanha}"`, 'Planejar amanhã') };
  const atalhos = F.vazio ? `<div class="foco__atalhos">
      <button data-action="new-event-preset" data-title="Reunião" data-time="09:00" data-date="${date}">🤝 Reunião <b>09:00</b></button>
      <button data-action="new-event-preset" data-title="Ligar para cliente" data-time="14:00" data-date="${date}">📞 Ligar para cliente <b>14:00</b></button>
      <button data-action="new-event-preset" data-title="Prazo de entrega" data-date="${date === today ? amanha : date}">📦 Prazo de entrega <b>${date === today ? 'amanhã' : ''}</b></button>
    </div>` : '';
  const prog = evs.length ? `<button class="foco__prog" data-action="toggle-types" aria-expanded="${!!ui.showTypes}">
      <span>${done} de ${evs.length} ${date === today ? 'hoje' : ''}</span><i class="foco__bar"><b style="width:${pct}%"></b></i>${dias >= 1 ? `<span>🔥 ${dias} ${dias === 1 ? 'dia' : 'dias'}</span>` : ''}
    </button>${ui.showTypes ? typesHtml : ''}` : '';
  // tempo de verdade no topo do Hoje (substitui o "Comece por aqui"): o Foco fica só com o texto, um mascote por tela
  let clima = ''; if (date === today) { try { clima = cartaoClima(); } catch (e) { console.warn('clima', e); } }
  if (clima && F.vazio) Object.assign(F, { lbl: 'Sua agenda de hoje', tit: 'Nada marcado ainda', sub: 'O que você não pode esquecer? Eu te aviso na hora certa.' });
  const tempo = momento(), disp = disposicao(date === today ? F.mood : F.mood === 'comemora' ? 'feliz' : F.mood);
  // faixa de recados: a frase do dia, o ânimo da hora e os avisos que importam
  const qd = quoteOfDay(today), nMsg = conversas().total, nAm = store.eventsOn(amanha).filter((e) => ui.person === 'all' || (e.assignees || []).includes(ui.person)).length;
  const recados = date !== today ? [] : [
    { ic: 'sparkle', t: `“${esc(qd.t)}”`, s: esc(qd.a) },
    ...(personal.prefs?.nudges === false ? [] : [{ ic: 'bell', t: esc(fraseDaHora()), s: 'Lembra' }]),
    ...(nMsg ? [{ ic: 'mail', t: `${nMsg} ${nMsg === 1 ? 'mensagem nova' : 'mensagens novas'}`, s: 'Somem em 24 h', go: 'mensagens' }] : []),
    ...(nAm && new Date().getHours() >= 16 ? [{ ic: 'calendar', t: `Amanhã: ${nAm} ${nAm === 1 ? 'compromisso' : 'compromissos'}`, s: 'Já dá para se preparar' }] : []),
  ];
  const faixa = recados.length ? `<div class="hrf" data-falas-hora><div class="hrf__c">${recados.map((r, k) => `<div class="hrf__i${k ? '' : ' is-on'}" aria-hidden="${!!k}"${r.go ? ` data-action="${r.go}" role="button"` : ''}><span class="hrf__ic">${icon(r.ic, 18)}</span><p><span class="hrf__t">${r.t}</span><small>${r.s}</small></p></div>`).join('')}</div>${recados.length > 1 ? `<button class="hrf__p" aria-label="Próximo recado">${recados.map((_, k) => `<i${k ? '' : ' class="is-on"'}></i>`).join('')}</button>` : ''}</div>` : '';
  const foco = `${clima}<section class="foco foco--cena${clima ? ' foco--sotexto' : tempo === 'noite' ? ' hr--escuro' : ''}" aria-label="Em foco">
      <div class="foco__palco">${clima ? '' : cena(tempo)}<div class="foco__snh"${clima ? '' : ' data-hr-fig'} data-base="${F.mood}">${sininho(disp.mood, { size: 112 })}${acessorios(disp)}</div>
        <p class="foco__lbl">${esc(F.lbl)}</p>
        <h2 class="foco__tit"${F.id ? ` data-action="open-event" data-id="${F.id}"` : ''}>${esc(F.tit)}</h2>
        ${F.sub ? `<p class="foco__sub">${esc(F.sub)}</p>` : ''}</div>
      <div class="foco__base">
      ${faixa}
      ${atalhos}
      <div class="foco__acts">${F.acts}${WORK.clientLike ? sec(`data-action="new-whatsapp" data-date="${esc(date)}"`, "Agendar pelo WhatsApp") : ""}</div>
      ${prog}</div>
    </section>`;

  // Dicas e alertas
  const warnCount = insights.filter((i) => i.level === 'warn').length;
  // dicas e alertas ficam recolhidos: só aparecem se a pessoa quiser ver
  const tips = `<section class="block">
    <button class="tipsbar${ui.showAllTips ? ' is-open' : ''}" data-action="toggle-tips">
      <span>${icon('bulb', 17)} Dicas e alertas</span>
      ${warnCount ? `<em class="tipsbar__warn">${warnCount} ${warnCount === 1 ? 'alerta' : 'alertas'}</em>` : `<em>${insights.length}</em>`}
      ${icon(ui.showAllTips ? 'down' : 'right', 16, 'muted')}
    </button>
    ${ui.showAllTips ? `<div class="tips">${insights.map(tipCard).join('')}</div>` : ''}
  </section>`;

  // Linha do tempo
  let timeline;
  if (!evs.length && !totalGeral) timeline = '';
  else if (!evs.length) {
    timeline = vazio('agenda', 'Dia livre', ui.person === 'all' ? 'Nada agendado para este dia.' : `Nada agendado para ${store.member(ui.person)?.name}.`,
      `<button class="btn btn--soft" data-action="new-event" data-date="${date}">${icon('plus', 18)} Adicionar</button>`);
  } else {
    const groups = [
      { k: 'Manhã', icon: 'sun', items: evs.filter((e) => e.time && toMin(e.time) < 720) },
      { k: 'Tarde', icon: 'sun', items: evs.filter((e) => e.time && toMin(e.time) >= 720 && toMin(e.time) < 1080) },
      { k: 'Noite', icon: 'moon', items: evs.filter((e) => e.time && toMin(e.time) >= 1080) },
      { k: 'Sem horário', icon: 'clock', items: evs.filter((e) => !e.time) },
    ];
    const now = nowMin();
    const emFoco = !atras.length && date === today && alvo ? alvo.id : ''; // já está no cartão de cima: não repete
    let nowPlaced = date !== today;
    groups.forEach((g) => { g.items = g.items.filter((e) => e.status !== 'feito' && e.id !== emFoco); });
    const feitos = evs.filter((e) => e.status === 'feito');
    timeline = groups.filter((g) => g.items.length).map((g) => `
      <div class="tl-group">
        <h3 class="tl-group__h tl-group__h--txt">${g.k}</h3>
        ${g.items.map((e) => {
          let line = '';
          if (!nowPlaced && e.time && toMin(e.time) > now) {
            nowPlaced = true;
            line = `<div class="nowline"><span>Agora · ${fmtTime(`${String(new Date().getHours()).padStart(2, '0')}:${String(new Date().getMinutes()).padStart(2, '0')}`)}</span></div>`;
          }
          return line + (alvo && e.id === alvo.id ? `<div class="tl-next">${eventCard(e, { highlight: flagged })}</div>` : eventCard(e, { highlight: flagged }));
        }).join('')}
      </div>`).join('');
    if (!timeline && evs.length > feitos.length) timeline = '<p class="agfim">Depois disso, seu dia está livre.</p>';
    if (feitos.length) timeline += `<button class="dobra" data-action="ui-toggle" data-k="showFeitos" aria-expanded="${!!ui.showFeitos}"><span class="dobra__ok">${icon('check', 14)}</span><b>${feitos.length} ${feitos.length === 1 ? 'concluído' : 'concluídos'}</b>${icon('down', 16)}</button>${ui.showFeitos ? feitos.map((e) => eventCard(e)).join('') : ''}`;
    if (false) timeline += `<div class="nowline nowline--end"><span>Agora · ${fmtTime(`${String(new Date().getHours()).padStart(2, '0')}:${String(new Date().getMinutes()).padStart(2, '0')}`)} · fim da agenda</span></div>`;
  }

  // Bilhetes: hora em que foi escrito (e o dia, se não foi hoje)
  const noteWhen = (n) => {
    if (!n.createdAt) return '';
    const d = new Date(n.createdAt), hm = `${String(d.getHours()).padStart(2, '0')}:${String(d.getMinutes()).padStart(2, '0')}`;
    const k = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
    return `<time class="note__time">${k === today ? `às ${hm}` : `${k.slice(8, 10)}/${k.slice(5, 7)} às ${hm}`}</time>`;
  };
  const notes = store.notesOn(date);
  const notesHtml = `<section class="block">
    <h2 class="block__title">${icon('note', 16)} Bilhetes do dia</h2>
    <div class="notes">
      ${notes.map((n) => `<div class="note">
        ${(n.mentions || []).length ? `<div class="note__to">${(n.mentions || []).map((id) => `<span>@${esc(store.member(id)?.name || '')}</span>`).join('')}</div>` : ''}
        <p>${esc(n.text)}</p>
        <footer>${avatar(n.author, 18)}<span>${esc(store.member(n.author)?.name || '')}</span>${noteWhen(n)}
          ${store.canEdit('notes', n) ? `<button class="note__del" data-action="del-note" data-id="${n.id}" aria-label="Apagar bilhete">${icon('x', 14)}</button>` : ''}</footer>
      </div>`).join('')}
      <form class="note-add" data-form="note">
        <input name="text" placeholder="${store.team.length > 1 ? `Escreva um bilhete para a ${crew()}…` : 'Escreva um bilhete para você…'}" autocomplete="off" maxlength="280">
        <button class="iconbtn iconbtn--accent" aria-label="Adicionar bilhete">${icon('plus', 18)}</button>
        ${store.team.length > 1 ? `<div class="note-to"><small>Marcar:</small>${store.team.filter((m) => m.id !== store.me).map((m) => `<label class="note-to__chip"><input type="checkbox" name="mention" value="${esc(m.id)}">${avatar(m.id, 18)}<span>${esc(m.name)}</span></label>`).join('')}</div>` : ''}
      </form>
    </div>
  </section>`;

  // equipe: quem está como hoje, numa linha pequena no título da agenda
  const teamRow = store.team.length > 1 ? `<span class="agteam">${dayBriefRows(date, ui.person).map((r) => {
      const left = r.total - r.done, st = !r.total ? '' : r.late ? 'is-late' : !left ? 'is-ok' : 'is-on';
      return `<span class="agteam__p ${st}" title="${esc(r.name)}: ${!r.total ? 'nada marcado' : r.late ? `${r.late} atrasada(s)` : !left ? 'fez tudo' : `${left} para fazer`}">${avatar(r.id, 20)}</span>`;
    }).join('')}</span>` : '';
  const semNadaB = !totalGeral;
  const semNada = !totalGeral; // conta nova: só o Foco (sem "Dia livre", dicas e bilhetes)
  // ---------- V2: cartão "Agora" (ao vivo) e blocos do dia ----------
  const agora = (() => {
    if (date !== today || !nUp || !nUp.time) return '';
    const m = toMin(nUp.time) - nowMin(), dur = Math.max(15, Number(nUp.duration) || 60), c = store.company(nUp.companyId);
    const p = m > 0 ? Math.max(4, 100 - Math.min(100, (m / 120) * 100)) : Math.min(100, ((-m) / dur) * 100);
    const lbl = m > 0 ? (m <= 15 ? 'Começa já' : 'Próximo compromisso') : 'Acontecendo agora'; // a contagem grande já diz quanto falta
    const cd = m > 0 ? (m >= 60 ? `${Math.floor(m / 60)}<small>h</small>${m % 60 ? `${m % 60}<small>min</small>` : ''}` : `${m}<small>min</small>`) : '';
    return `<section class="l-live" style="--p:${p.toFixed(0)}%" aria-label="${esc(lbl)}${m > 0 ? ` em ${fmtCountdown(m)}` : ''}">
      <div class="l-live__row"><span class="l-live__top"><i class="l-live__dot"></i>${esc(lbl)}</span>${cd ? `<b class="l-live__cd">${cd}</b>` : ''}</div>
      <h2 class="l-live__t" data-action="open-event" data-id="${nUp.id}">${esc(nUp.title || TYPES[nUp.type]?.label || '')}</h2>
      <p class="l-live__m">${esc([fmtTime(nUp.time), c ? c.name : '', nUp.location || ''].filter(Boolean).join(' · '))}</p>
      <div class="l-live__acts">${nUp.location ? `<a class="l-live__b is-claro" href="https://maps.google.com/?q=${encodeURIComponent(nUp.location)}" target="_blank" rel="noopener">${icon('mappin', 16)} Rota</a>` : ''}<button class="l-live__b" data-action="adiar-1h" data-id="${nUp.id}">Adiar 1 h</button><button class="l-live__ok" data-action="toggle-done" data-id="${nUp.id}" aria-label="Concluir">${icon('check', 18)}</button></div>
    </section>`;
  })();
  const bento = (() => {
    if (date !== today || semNadaB) return '';
    const L = (() => { try { return levelInfo(); } catch { return null; } })();
    const tot = hojeEvs.length, feitos = hojeEvs.filter((e) => e.status === 'feito').length, pp = tot ? Math.round((feitos / tot) * 100) : 0;
    return `<div class="l-bento">
      <div class="l-tile l-tile--2" data-action="toggle-types"><span class="l-tile__lab">${icon('target', 14)} Hoje</span>
        <div class="l-hoje"><span class="l-ring" style="--p:${pp}"></span><span><b class="l-tile__big">${tot ? `${feitos}<small>/${tot}</small>` : 'Livre'}</b><small class="l-tile__foot">${tot ? (feitos === tot ? 'tudo feito! 🏆' : `${tot - feitos} para fazer`) : 'nada pra hoje'}</small></span></div></div>
      ${L ? `<div class="l-tile l-tile--2 l-tile--glow" data-action="profile" data-lvtile><span class="l-tile__lab">${icon('bolt', 14)} Nível</span><b class="l-tile__big">${L.level}</b><span class="l-xp"><i style="width:${Math.round(L.pct * 100)}%"></i></span><small class="l-tile__foot">${L.need.toLocaleString('pt-BR')} XP pro nível ${L.level + 1}</small></div>` : ''}
    </div>`;
  })();
  return `${header}
  ${weekHtml}
  <div class="page">
    ${agora || foco}
    ${bento}
    ${store.demo ? demoBanner() : ''}
    <section class="block">
      <h2 class="block__title agtitle">${store.team.length < 2 ? (date === today ? 'Agenda de hoje' : 'Agenda do dia') : ui.person === 'all' ? `Agenda da ${crew()}` : 'Agenda de ' + esc(store.member(ui.person)?.name || '')}</h2>
      ${personSwitch()}
      ${timeline}
    </section>
    ${semNada ? '' : `<section class="block mais"><button class="dobra dobra--mais" data-action="ui-toggle" data-k="showMais" aria-expanded="${!!ui.showMais}"><b>Mais do dia</b><small>${[store.team.length > 1 ? 'equipe' : '', 'dicas', notes.length ? `${notes.length} ${notes.length === 1 ? 'bilhete' : 'bilhetes'}` : 'bilhetes'].filter(Boolean).join(' · ')}</small>${warnCount ? `<em>${warnCount}</em>` : ''}${icon('down', 18)}</button></section>
    ${ui.showMais ? `${team}${teamBoardCard()}${tips}${notesHtml}` : ''}`}
  </div>`;
}

function teamCol(m, date) {
  const evs = store.eventsOn(date, { person: m.id });
  const now = date === todayKey() ? nowMin() : -1;
  const onsite = evs.filter((e) => TYPES[e.type]?.onSite || ['shoot', 'meeting'].includes(TYPES[e.type]?.kind));
  const posts = evs.filter((e) => isPost(e.type)).length;
  const next = evs.find((e) => e.time && e.status !== 'feito' && toMin(e.time) + durationOf(e) > now);
  const ft = freeTime(m.id, date);
  const freeTxt = ft.dayOff ? 'Folga' : `${fmtDuration(Math.round(ft.minutes / 15) * 15) || '0 min'} livres`;
  return `<button class="team__col" data-action="set-person" data-p="${m.id}">
    <span class="team__free ${ft.dayOff ? 'is-off' : ft.minutes >= 240 ? 'is-good' : ft.minutes >= 120 ? 'is-mid' : 'is-low'}">${icon('clock', 12)} ${freeTxt}</span>
    <div class="team__head">${avatar(m.id, 30)}<div><strong>${esc(m.name)}</strong><small>${evs.length} ${isMarketing() ? 'tarefa' : 'compromisso'}${evs.length === 1 ? '' : 's'}${isMarketing() ? ` · ${posts} post${posts === 1 ? '' : 's'}` : ''}</small></div></div>
    <ul class="team__where">
      ${onsite.length ? onsite.map((e) => `<li>${icon(TYPES[e.type].icon, 13)}<span><b>${fmtTime(e.time)}</b> ${esc(store.company(e.companyId)?.name || '')}</span></li>`).join('')
        : `<li class="muted">${icon('building', 13)}<span>Trabalho interno / remoto</span></li>`}
    </ul>
    ${next ? `<div class="team__next">Próximo: <b>${fmtTime(next.time)}</b> ${esc(TYPES[next.type].label)}${store.company(next.companyId) ? ' · ' + esc(store.company(next.companyId).name) : ''}</div>` : `<div class="team__next muted">${evs.length ? 'Tudo concluído ✓' : 'Livre'}</div>`}
  </button>`;
}

function tipCard(t) {
  const fixes = t.fixes?.length
    ? `<div class="fixes">${t.fixes.map((f) => `<button class="fixbtn" data-action="apply-fix" data-id="${f.eventId}" data-patch="${esc(JSON.stringify(f.patch))}">${icon('check', 13)} ${esc(f.label)}</button>`).join('')}</div>`
    : '';
  return `<div class="tip tip--${t.level}"${t.ids?.length === 1 && !fixes ? ` data-action="open-event" data-id="${t.ids[0]}"` : ''}>
    <span class="tip__ic">${icon(t.icon, 16)}</span>
    <div><strong>${esc(t.title)}</strong><p>${esc(t.text)}</p>${fixes}</div>
  </div>`;
}

function demoBanner() {
  return `<div class="banner">
    ${icon('sparkle', 18)}
    <p><strong>Você está vendo dados de exemplo.</strong> Explore à vontade e, quando quiser começar de verdade, apague os exemplos.</p>
    <button class="btn btn--soft btn--sm" data-action="clear-demo">Apagar exemplos</button>
  </div>`;
}

/* ======================== MÊS ======================== */
export function renderMonth() {
  const mk = ui.month;
  const [y, m] = mk.split('-').map(Number);
  const first = new Date(y, m - 1, 1);
  const startK = addDays(toKey(first), -first.getDay());
  const today = todayKey();
  const cells = Array.from({ length: 42 }, (_, i) => addDays(startK, i));
  const lastRowUsed = cells.slice(35).some((k) => k.slice(0, 7) === mk);
  const shown = lastRowUsed ? cells : cells.slice(0, 35);
  const filter = { person: ui.person, companyId: ui.monthCompany };

  const companies = store.companiesSorted();
  const sel = ui.monthSel;
  const selEvents = store.eventsOn(sel, filter);

  // Estatística do mês
  const monthEvs = store.eventsBetween(`${mk}-01`, `${mk}-31`, filter);
  const posts = monthEvs.filter((e) => isPost(e.type)).length;
  const shoots = monthEvs.filter((e) => e.type === 'captacao').length;
  const meetings = monthEvs.filter((e) => e.type === 'reuniao').length;

  return `
  <header class="hdr">
    <div class="hdr__row">
      <div class="hdr__titles">
        <p class="hdr__eyebrow">Calendário</p>
        <h1>${esc(fmtMonth(mk).split(' ')[0])}<span class="hdr__date">${mk.slice(0, 4)}</span></h1>
      </div>
      <div class="hdr__actions">
        <button class="iconbtn" data-action="month" data-n="-1" aria-label="Mês anterior">${icon('left', 20)}</button>
        <button class="chip" data-action="month-today">Hoje</button>
        <button class="iconbtn" data-action="month" data-n="1" aria-label="Próximo mês">${icon('right', 20)}</button>
      </div>
    </div>
  </header>
  <div class="page">
    <div class="chips-scroll">
      <button class="chip${!ui.monthCompany ? ' is-on' : ''}" data-action="month-company" data-id="">${todos()}</button>
      ${companies.map((c) => `<button class="chip chip--co${ui.monthCompany === c.id ? ' is-on' : ''}" style="--cc:${c.color}" data-action="month-company" data-id="${c.id}">${logo(c, 18, 5)}${esc(c.name)}</button>`).join('')}
    </div>

    <div class="fx-semana" role="tablist" aria-label="Semana">${Array.from({ length: 21 }, (_, i) => addDays(sel, i - 7)).map((k) => `<button class="fx-sd${k === sel ? ' is-sel' : ''}${k === today ? ' is-hoje' : ''}" data-action="month-select" data-k="${k}"><small>${['DOM', 'SEG', 'TER', 'QUA', 'QUI', 'SEX', 'SÁB'][new Date(k + 'T12:00:00').getDay()]}</small><b>${Number(k.slice(8))}</b></button>`).join('')}</div>
    <div class="month" data-swipe="month">
      <div class="month__wd">${WD_LETTER.map((l) => `<span>${l}</span>`).join('')}</div>
      <div class="month__grid">
        ${shown.map((k) => {
          const inMonth = k.slice(0, 7) === mk;
          const de = store.eventsOn(k, filter);
          const hasShoot = de.some((e) => e.type === 'captacao');
          return `<button class="mday${inMonth ? '' : ' is-out'}${k === today ? ' is-today' : ''}${k === sel ? ' is-sel' : ''}" data-action="month-select" data-k="${k}">
            <span class="mday__n">${Number(k.slice(8))}</span>
            ${de.length ? `<span class="mday__bars">${companyBars(de)}</span><span class="mday__count">${hasShoot ? icon('camera', 10) : ''}${de.length}</span>` : ''}
          </button>`;
        }).join('')}
      </div>
      <p class="month__leg"><i></i> cor = empresa · número = lembretes${isMarketing() ? ` · ${icon('camera', 11)} captação` : ''}</p>
    </div>

    ${personSwitch()}
    <section class="block">
      <div class="block__row">
        <h2 class="block__title">${esc(dayLabel(sel))}</h2>
        <button class="btn-text btn-text--sm" data-action="open-day" data-k="${sel}">Abrir dia ${icon('right', 14)}</button>
      </div>
      ${selEvents.length ? fxLinha(selEvents.map((e) => ({ time: e.time || '', titulo: e.cliente?.nome || e.title || 'Compromisso', sub: e.cliente?.nome && e.title ? e.title : (e.companyId ? '' : ''), cor: TYPES[e.type]?.color || '#FF8A3D', feito: e.status === 'feito', attrs: `data-action="open-event" data-id="${esc(e.id)}"` })), sel === today)
        : vazio('agenda', 'Nada neste dia', 'Toque no + para agendar.', `<button class="btn btn--soft" data-action="new-event" data-date="${sel}">${icon('plus', 16)} Novo evento</button>`)}
    </section>

    <section class="block"><h2 class="block__title">Resumo do mês</h2>
    <div class="mstats">
      ${isMarketing() ? `<div><b>${posts}</b><span>posts</span></div>
      <div><b>${shoots}</b><span>captações</span></div>` : `<div><b>${monthEvs.length}</b><span>compromissos</span></div>
      <div><b>${monthEvs.filter((e) => TYPES[e.type]?.onSite).length}</b><span>fora de casa</span></div>`}
      ${isMarketing() ? `<div><b>${meetings}</b><span>reuniões</span></div>` : `<div><b>${monthEvs.filter((e) => e.status === 'pendente' && e.date < todayKey()).length}</b><span>atrasados</span></div>`}
      <div><b>${monthEvs.filter((e) => e.status === 'feito').length}/${monthEvs.length}</b><span>concluídos</span></div>
    </div>
    </section>
  </div>`;
}

function companyBars(evs) {
  const byC = {};
  evs.forEach((e) => (byC[e.companyId] = (byC[e.companyId] || 0) + 1));
  return Object.entries(byC).slice(0, 4).map(([id]) => `<i style="background:${store.company(id)?.color || '#999'}"></i>`).join('');
}

/* o que ficou pra trás, com nome — um toque abre a lista com Feito / Pra hoje */
function atrasCard() {
  const L = itensAtrasados();
  if (!L.length) return '';
  const nomes = L.slice(0, 3).map((x) => `<li>${esc(x.title)}<small>${diffDays(x.date, todayKey()) <= 1 ? 'ontem' : `há ${diffDays(x.date, todayKey())} dias`}</small></li>`).join('');
  return `<button class="atrcard" data-action="atrasados">
    <span class="atrcard__ic">${icon('alert', 18)}</span>
    <span class="atrcard__body"><b>${L.length === 1 ? '1 coisa ficou pra trás' : `${L.length} coisas ficaram pra trás`}</b><ul>${nomes}</ul>${L.length > 3 ? `<small class="atrcard__mais">e mais ${L.length - 3}</small>` : ''}</span>
    <span class="atrcard__go">Resolver ${icon('right', 14)}</span>
  </button>`;
}
