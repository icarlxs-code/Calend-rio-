/* Modo Pessoal: um "outro app" dentro do Calendário. Visual, telas e menu próprios,
   mesmo login. Só o dono vê o que está aqui (nem o parceiro, nem o trabalho). */
import { levarHtml, ligaLevar, levarLista } from '../levar.js';
import { fotoOk, fotoHtml, ligaFoto } from '../anexo-foto.js';
import { fichaHtml, ligaFicha } from '../fichas-ui.js';
import { comQuem, juntosHtml, ligaJuntos, convida, cancela, saiDa, faixaConvites, abreConvites, sincroniza } from '../juntos.js';
import { avisaApagado, listaHtml } from '../lixeira.js';
import { numeroBR, reaisTxt } from '../frase-conta.js';
import { cartaoFinancas, openFinancas, proximos as contasProximas, atrasadas as contasAtrasadas, brl } from '../financas.js';
import { introModo } from '../intro-modo.js';
import { ligado as noInicio, alguemLigado, ajustesHtml as ajustesInicio } from '../inicio-limpo.js';
import { cartaoCiclo, openCiclo } from '../ciclo.js';
import { themeCard } from './settings.js';
import { cartaoRemedios, openRemedios, remedios as listaRemedios } from '../remedios.js';
import { cartaoHabitos, openHabitos } from '../meus-habitos.js';
import { disposicao, acessorios, fraseDaHora } from '../hora.js';
import { fraseHabito } from '../habitos.js';
import { humorDe, humorInfo, balaoComHumor, pesado } from '../humor-dia.js';
import { devePerguntar, perguntaHtml, respostaHtml, registraHumor, pulaHoje, respondeTrabalho, ondeHoje, falaFolga } from '../humor-ui.js';
import { botaoMensagens } from '../social.js';
import { ajudante, ajudanteHtml, TEM_QUANDO } from '../ajudante.js';
import { boneco3d, momento } from '../cena.js';
import { postStory } from '../stories.js';
import { itemLook, roupaDe } from '../itemicons.js';
import { roupa } from '../roupas.js';
import { okFx } from '../okfx.js';
import {
  personal, CATS, REPEATS, LIST_PRESETS, occurrences, overdue, savePersonal, removePersonal, toggleDone, parseQuick,
  doneOn, birthdays, phraseOfDay, addMemo, guessCat, newList, addEntry, toggleEntry, removeEntry, clearDone, savePrefs, LIST_ICONS, listIcon,
  meusRitmos,
} from '../personal.js';
import { modoSwitch, openSheet, sheetHead, toast, confirmDialog, avatar, meRing } from '../components.js';
import { isMarketing } from '../constants.js';
import { icon } from '../icons.js';
import { fxProximo, fxDia, fxSemana, fxLinha, vibrar, vozHtml, ligaVoz } from '../futuro.js';
import { store } from '../store.js';
import { ui, saveUi } from '../ui.js';
import * as push from '../avisos.js';
import { usagePlaceholder, fillUsage } from '../usage.js';
import { onDone, streak } from '../reward.js';
import { suggestions, addSuggestion, hideSuggestion, forYouLead } from '../foryou.js';
import { agruparInicio } from '../inicio-pessoal.js';
import { cartao as cartaoClima, estado as estadoClima, resumoClima } from '../clima/cartao.js';
import { sininho, greetLine, interactive, say, alive, vivo, veste } from '../sininho.js';
import { offensive, levelInfo } from '../game.js';
import { perfilHero } from './aj2.js';
import { verLabel } from '../version.js';
import { esc, todayKey, addDays, dayLabel, fmtTime, fromKey, toKey, diffDays, greeting, fmtDayLong, monthKey, addMonths, fmtMonth, fmtDayShort, WD_SHORT, WD_LETTER, MONTHS } from '../utils.js';

const firstName = () => (store.visita ? '' : store.member(store.me)?.name || '');
/* Ícone profissional num bloco em degradê (estilo iOS) */
export const tile = (ic, g, size = 40, cls = '') => `<span class="ptile ${cls}" style="--s:${size}px;--g1:${g[0]};--g2:${g[1]}">${icon(ic, Math.round(size * 0.52))}</span>`;
const catTile = (cat, size = 40) => { const c = CATS[cat] || CATS.lembrete; return tile(c.ic, c.g, size); };
/* ícone de cada coisa pelo que está escrito (cabelo → secador, conta de luz → lâmpada…); senão, o da categoria */
/* Ingresso (cinema, teatro, show, jogo): sala, cadeira e código ficam guardados, caso o papel se perca */
export const ehIngresso = (t) => /\b(cinema|filme|teatro|show|espet[aá]culo|pe[çc]a|musical|stand.?up|jogo|est[aá]dio|ingresso|sess[aã]o|concerto)\b/i.test(t || '');
const cadsDe = (g) => (g = g || {}, Array.isArray(g.cadeiras) && g.cadeiras.length ? g.cadeiras : String(g.cadeira || '').split(/[,;]\s*/).filter(Boolean));
const assentos = (n, cads = []) => Array.from({ length: n }, (_, i) => `<input class="ping__seat" name="ing_seat" placeholder="${i === 0 ? 'H5' : `${i + 1}ª`}" value="${esc(cads[i] || '')}" maxlength="8" autocomplete="off" aria-label="Cadeira ${i + 1}">`).join('');
const ingressoHtml = (g, on = false) => { g = g || {}; const cads = cadsDe(g), n = Math.max(1, Math.min(10, Number(g.qtd) || cads.length || 1)); return `<div class="fgroup ping" data-ingresso${on ? '' : ' hidden'}>
  <div class="pfsel" data-fsel hidden></div>
  <input class="input ping__busca" name="ing_filme" placeholder="Qual filme? Toque num cartaz ou digite" value="${esc(g.filme || '')}" maxlength="80"><input type="hidden" name="ing_poster" value="${esc(g.poster || '')}">
  <div class="pfilmes" data-filmes hidden></div>
  <h4 class="ping__h">Informações do ingresso</h4>
  <div class="ping__list">
    <label class="ping__r">${icon('mappin', 18)}<span><small>Cinema</small><input name="ing_local" placeholder="Digite o shopping ou o cinema" value="${esc(g.local || '')}" maxlength="80" autocomplete="off"></span></label>
    <input type="hidden" name="ing_cid" value="${esc(g.cid || '')}"><input type="hidden" name="ing_tid" value="${esc(g.tid || '')}">
    <div class="pcine" data-cines hidden></div>
    <div class="pses-box" data-sessoes hidden></div>
    <div class="ping__2"><label class="ping__r">${icon('porta', 18)}<span><small>Sala</small><input name="ing_sala" placeholder="2" value="${esc(g.sala || '')}" maxlength="10" inputmode="numeric"></span></label>
      <div class="ping__r">${icon('ticket', 18)}<span><small>Ingressos</small><span class="ping__qtd"><button type="button" data-qtd="-1" aria-label="Menos">${icon('minus', 14)}</button><b data-qtdn>${n}</b><button type="button" data-qtd="1" aria-label="Mais">${icon('plus', 14)}</button></span></span></div></div>
    <div class="ping__r ping__r--seats">${icon('poltrona', 18)}<span><small data-seatl>${n > 1 ? 'Cadeiras' : 'Cadeira'}</small><span class="ping__seats" data-seats>${assentos(n, cads)}</span></span></div>
    <label class="ping__r">${icon('codbarras', 18)}<span><small>Código do ingresso</small><input name="ing_cod" placeholder="Opcional" value="${esc(g.codigo || '')}" maxlength="60" autocomplete="off"></span></label>
  </div></div>`; };
export const itemTile = (it, size = 40) => { if (it.ingresso || /^cinema\b/i.test(it.title || '')) return tile('ticket', ['#FF9A3D', '#E8590C'], size); const l = it.cat !== 'aniversario' && itemLook(it.title || '', it.note || ''); return l ? tile(l.ic, l.g, size) : catTile(it.cat, size); };
const listTile = (l, size = 40) => { const k = listIcon(l); return tile(k, LIST_ICONS[k].g, size); };

/* ---------- peças ---------- */
const row = (it, date, done, { showDate = false, selo = '' } = {}) => {
  const c = CATS[it.cat] || CATS.lembrete;
  const age = it.cat === 'aniversario' && it.birthYear ? ` · faz ${+date.slice(0, 4) - it.birthYear} anos` : '';
  const when = showDate ? `${dayLabel(date)}${it.time ? ' · ' + fmtTime(it.time) : ''}` : it.time ? fmtTime(it.time) : 'Qualquer hora';
  return `<div class="prow${done ? ' is-done' : ''}" style="--pc:${c.color}" data-action="p-open" data-id="${it.id}" data-date="${date}">
    ${itemTile(it, 40)}
    <div class="prow__body"><strong>${esc(it.title)}</strong><small>${esc(when)}${esc(age)}${Number(it.valor) > 0 ? ` · <span class="nowrap">${esc(reaisTxt(it.valor))}</span>` : ''}${it.repeat && it.repeat !== 'none' && !selo ? ` · ${icon('repeat', 11)}` : ''}${it.levar?.length ? ` · ${icon('shoppingbag', 11)} ${it.levar.filter((x) => x.ok).length}/${it.levar.length} pra levar` : ''}${it.note ? ' · ' + esc(it.note.slice(0, 40)) : ''}</small>${selo ? seloHtml(selo) : ''}</div>
    <button class="prow__check${done ? ' is-on' : ''}" data-action="p-done" data-id="${it.id}" data-date="${date}" aria-label="${done ? 'Desmarcar' : 'Marcar como feito'}">${icon('check', 15)}</button>
  </div>`;
};
const section = (title, html, extra = '') => `<section class="block"><h2 class="block__title">${title}${extra}</h2>${html}</section>`;
const HUMOR = { sun: 'feliz', cake: 'comemora', sparkles: 'acena', listcheck: 'acena', note: 'feliz' };
const emptyCard = (ic, title, text) => `<div class="pempty"><span class="vazio__fig">${sininho(HUMOR[ic] || 'acena', { size: 96 })}</span><h3>${esc(title)}</h3><p>${esc(text)}</p></div>`;

const header = (eyebrow, title, right = '', modo = false) => `
  <header class="phdr">
    ${modo ? workBtn : ''}
    <div class="phdr__row">
      <div><p class="phdr__eyebrow">${eyebrow}</p><h1>${title}</h1></div>
      <div class="phdr__actions">${right}</div>
    </div>
  </header>`;
const workBtn = modoSwitch('personal');

/* ---------- grupos do Início: cada coisa uma vez só ---------- */
const diaCurto = (k) => fmtDayShort(k).toLowerCase();
const grupo = (t, lado, html) => `<section class="block pgrupo"><h2 class="pgrupo__t">${t}<small>${esc(lado)}</small></h2>${html}</section>`;
const anelPct = (hhmm) => { if (!hhmm) return 0; const d = new Date(), [h, m] = hhmm.split(':').map(Number), r = h * 60 + m - (d.getHours() * 60 + d.getMinutes()); return r <= 0 ? 0 : Math.max(6, Math.min(100, Math.round((1 - r / 240) * 100))); };
/* Agenda: linha do tempo com pontos, cartões e a linha do "agora" */
const linhaDoTempo = (L, hoje) => fxLinha(L.map((o) => ({ time: o.item.time || '', titulo: o.item.title || 'Lembrete', sub: o.item.note || '', cor: (CATS[o.item.cat] || CATS.lembrete).color, feito: o.done, attrs: `data-action="p-open" data-id="${esc(o.item.id)}" data-date="${esc(o.date)}"` })), hoje);
/* Meta do dia: os 7 dias da sequência (cada dia com ao menos um lembrete feito) */
const semanaFogo = () => { const t = todayKey(), dias = Array.from({ length: 7 }, (_, i) => addDays(t, i - 6)), occ = occurrences(dias[0], t);
  return dias.map((k) => ({ letra: ['D', 'S', 'T', 'Q', 'Q', 'S', 'S'][new Date(k + 'T12:00:00').getDay()], feito: occ.some((o) => o.date === k && o.done), hoje: k === t, aria: `${dayLabel(k)}: ${occ.some((o) => o.date === k && o.done) ? 'feito' : 'sem lembretes feitos'}` })); };
/* Ritmo: lembretes feitos nos últimos 7 dias (barras que sobem) */
const ritmoDaSemana = () => {
  const t = todayKey(), dias = Array.from({ length: 7 }, (_, i) => addDays(t, i - 6)), occ = occurrences(dias[0], t);
  const val = dias.map((k) => occ.filter((o) => o.date === k && o.done).length), tot = val.reduce((a, b) => a + b, 0);
  return fxSemana({ titulo: 'Lembretes feitos', variacao: `${tot} na semana`, valores: val, rotulos: dias.map((k) => ['DOM', 'SEG', 'TER', 'QUA', 'QUI', 'SEX', 'SÁB'][new Date(k + 'T12:00:00').getDay()]) });
};
const progressoHoje = (L) => { const n = L.length, f = L.filter((o) => o.done).length; return n ? `<div class="pprog" role="progressbar" aria-valuemin="0" aria-valuemax="${n}" aria-valuenow="${f}" aria-label="${f} de ${n} feitos"><i style="width:${Math.round((f / n) * 100)}%"></i><span>${f} de ${n} feitos</span></div>` : ''; };
const calma = (t, rot = []) => `<p class="pcalma">${rot.slice(0, 3).map((r) => itemTile(r.item, 28)).join('')}<span>${esc(t)}</span></p>`;
const seloHtml = (s) => `<span class="pselo">${icon('repeat', 13)} ${esc(s)}</span>`;
const bola = (it, date, on) => `<button class="prow__check${on ? ' is-on' : ''}" data-action="p-done" data-id="${it.id}" data-date="${date}" aria-label="${on ? 'Desmarcar' : 'Marcar como feito'}">${icon('check', 15)}</button>`;
function rotina(R) {
  if (!R.length) return ''; const n = R.filter((r) => r.feitoHoje).length, mais = R.length > 4 && !ui.rotinaTudo, L = mais ? R.slice(0, 4) : R;
  return `<div class="protina"><div class="protina__h"><span>Rotina diária</span><b>${n} de ${R.length} feita${R.length > 1 ? 's' : ''}</b></div>${L.map((r) => `<div class="protina__l${r.feitoHoje ? ' is-done' : ''}" style="--pc:${(CATS[r.item.cat] || CATS.lembrete).color}" data-action="p-open" data-date="${r.date}" data-id="${r.item.id}">${itemTile(r.item, 34)}<span><strong>${esc(r.item.title)}</strong>${seloHtml(r.selo)}</span>${bola(r.item, r.date, r.feitoHoje)}</div>`).join('')}${mais ? `<button class="protina__m" data-action="p-rotina">+${R.length - 4} na rotina ›</button>` : ''}</div>`;
}
function destaque(o) {
  const it = o.item, n = diffDays(todayKey(), o.date), d = fromKey(o.date);
  return `<div class="pdest" data-action="p-open" data-id="${it.id}" data-date="${o.date}"><span class="pdest__d"><small>${WD_SHORT[d.getDay()]}</small><b>${d.getDate()}</b></span><span class="pdest__c"><em>${n === 1 ? 'Amanhã' : `Em ${n} dias`}</em><strong>${esc(it.title)}</strong><small>${itemTile(it, 24)} ${esc([it.time ? fmtTime(it.time) : 'Qualquer hora', it.note ? it.note.slice(0, 40) : ''].filter(Boolean).join(' · '))}</small></span>${bola(it, o.date, o.done)}</div>`;
}
const lista = (L, dest) => `${dest && L.includes(dest) ? destaque(dest) : ''}${L.filter((o) => o !== dest).length ? `<div class="plist">${L.filter((o) => o !== dest).map((o) => row(o.item, o.date, o.done, { ...o, showDate: true })).join('')}</div>` : ''}`;


/* bento do Início (referência V2): anéis do dia (tarefas, rotina, listas) que enchem ao abrir + nível */
function anel(r, p, cor, i) { const C = 2 * Math.PI * r; return `<circle cx="50" cy="50" r="${r}" class="pb-anel__f"/><circle cx="50" cy="50" r="${r}" class="pb-anel__v" stroke="${cor}" stroke-dasharray="${C.toFixed(1)}" style="--c:${C.toFixed(1)};--o:${(C * (1 - p)).toFixed(1)};animation-delay:${i * 110}ms"/>`; }
function bentoPessoal(G, today) {
  const tf = G.hoje.length, tfd = G.hoje.filter((o) => o.done).length;
  const rt = G.rotina.length, rtd = G.rotina.filter((r) => r.feitoHoje).length;
  let li = 0, lid = 0; for (const l of personal.lists) for (const e of l.entries || []) { if (e.deleted || e.apagado) continue; li++; if (e.done) lid++; }
  const q = (a, b) => (b ? a / b : 0), L = (() => { try { return levelInfo(); } catch { return null; } })();
  const lin = (n, d, t, c) => `<span class="pb-hoje__l"><b style="color:${c}">${n}/${d}</b> ${t}</span>`;
  return `<div class="l-bento pb">
    <div class="l-tile l-tile--2" data-action="ptab" data-tab="p-agenda"><span class="l-tile__lab">${icon('target', 14)} Hoje</span>
      <div class="pb-hoje"><svg class="pb-anel" viewBox="0 0 100 100" aria-hidden="true">${anel(44, q(tfd, tf), '#FF6B1A', 0)}${anel(32, q(rtd, rt), '#C6F432', 1)}${anel(20, q(lid, li), '#3DD6F5', 2)}</svg>
      <span class="pb-hoje__ls">${lin(tfd, tf, 'tarefas', '#FF8A3D')}${lin(rtd, rt, 'rotina', '#9BD11E')}${lin(lid, li, 'listas', '#22B8DB')}</span></div></div>
    ${L ? `<div class="l-tile l-tile--2 l-tile--glow" data-action="profile" data-lvtile><span class="l-tile__lab">${icon('bolt', 14)} Nível</span><b class="l-tile__big">${L.level}</b><span class="l-xp"><i style="width:${Math.round(L.pct * 100)}%"></i></span><small class="l-tile__foot">${L.need.toLocaleString('pt-BR')} XP pro nível ${L.level + 1}</small></div>` : ''}
  </div>`;
}
/* o mascote do Hoje: atrasado = desconfiado, tudo feito = comemora; e, se a pessoa contou como está, no tom dela */
function baseDoMascote(t, late, pending, today) {
  const hk = humorDe(personal.prefs, t), r = humorResp(t);
  if (r) return humorInfo(r.k)?.snh || 'feliz';
  if (pesado(hk)) return humorInfo(hk).snh;
  return late.length ? 'desconfiado' : !pending && today.length ? 'comemora' : hk === 'feliz' ? 'comemora' : 'feliz';
}
const humorResp = (t) => (ui.humorResp && ui.humorResp.d === t && Date.now() - ui.humorResp.at < 10 * 60e3 ? ui.humorResp : null);
/* o balão do Hoje, na ordem: a resposta ao "como você tá?" (logo depois de responder) · a pergunta (uma vez
   por dia) · atrasados e pendentes (sem pressão num dia pesado) · o ritmo dos cuidados · a frase da hora */
function balaoHoje(t, late, pending, today) {
  const r = humorResp(t);
  if (r) return respostaHtml(r, t);
  if (devePerguntar(t)) return perguntaHtml(t);
  const so = (bal) => ({ bal, extra: '' });
  const leve = balaoComHumor(humorDe(personal.prefs, t), { atrasados: late.length, pendentes: pending });
  if (leve) return so(esc(leve));
  if (late.length) return so(`${late.length === 1 ? 'Ficou 1 coisa pra trás. Bora juntos?' : `Ficaram ${late.length} pra trás. Bora juntos?`}`);
  if (!pending && today.length) return so(`Tudo feito hoje. Que orgulho!`);
  if (pending) return so(`${pending === 1 ? 'Uma coisa' : `${pending} coisas`} pra hoje. Eu te lembro na hora.`);
  // o Lembra aprende o ritmo: se esqueceu de marcar algo que sempre marca, ele pergunta
  try { const h = meusRitmos(t).find((x) => x.situacao === 'atrasado' || x.situacao === 'chegando'); const f = h && fraseHabito(h, '', t); if (f) return so(`${esc(f.texto)} <button type="button" class="pcena__ir" data-action="ritmo" data-k="${esc(h.chave)}">Responder ›</button>`); } catch { /* ok */ }
  return so(esc(fraseDaHora()));
}
/* 4.0: atalhos em círculos, como os stories do Instagram (cor sólida, sem degradê) */
const atalhos = () => `<nav class="v4at" aria-label="Atalhos">${[['remedios', 'lbRemedio', '#E8590C', 'Remédios'], ['financas', 'lbFinancas', '#17A35C', 'Contas'], ['habitos', 'lbHabito', '#EA7A12', 'Hábitos'], ['ptab', 'grid', '#1E88E5', 'Listas', 'p-listas'], ['ritmo', 'repeat', '#7A5AF8', 'Ritmos'], ...(window.__LEMBRA_NATIVO?.semCiclo ? [] : [['ciclo', 'lbCiclo', '#D6336C', 'Ciclo']])].map(([a, ic, c, t, tab]) => `<button class="v4at__b" data-action="${a}"${tab ? ` data-tab="${tab}"` : ''}><span class="v4at__o" style="--c:${c}"><span class="v4at__i">${icon(ic, 26)}</span></span><small>${t}</small></button>`).join('')}</nav>`;
/* ---------- Hoje ---------- */
function renderHome() {
  const t = todayKey();
  const late = overdue();
  const G = agruparInicio(personal.events, new Date());
  const today = [...G.rotina.map((r) => ({ item: r.item, date: t, done: r.feitoHoje })), ...G.hoje];
  const bdays = birthdays().filter((b) => diffDays(t, b.next) <= 45).slice(0, 8);
  const pending = today.filter((o) => !o.done).length;
  const agora = new Date().toTimeString().slice(0, 5);
  const abertas = today.filter(o => !o.done);
  const proximo = abertas.filter(o => o.item.time && o.item.time >= agora)
    .sort((a, b) => a.item.time.localeCompare(b.item.time))[0] || abertas.find(o => !o.item.time) || abertas[0];
  const b = balaoHoje(t, late, pending, today);
  const base = baseDoMascote(t, late, pending, today), d = disposicao(base);
  const essencial = essencialDaCasa(G, t);
    return `
  ${header(`${icon('lock', 11)} Só você vê`, `${esc(greeting())}${firstName() ? ', ' + esc(firstName()) : ''}`, `${botaoMensagens()}<button class="iconbtn iconbtn--ai" data-action="assistant" aria-label="Assistente">${icon('sparkle', 19)}</button><button class="iconbtn iconbtn--me" data-action="profile" aria-label="Seu perfil e conquistas">${store.me ? meRing(store.me, 32) : icon('user', 20)}</button>`, true)}
  <div class="page ppage ppage--inicio">
    ${personal.error === 'rules' ? `<div class="palert">${tile('alert', ['#FF8A7A', '#E5341F'], 36)}<div><strong>O Pessoal ainda não está liberado na nuvem</strong><small>Não foi possível sincronizar suas anotações. Tente abrir o app novamente.</small></div></div>` : personal.error === 'net' ? `<div class="palert">${tile('alert', ['#FFB547', '#FF7A1A'], 36)}<div><strong>Sem conexão com a nuvem</strong><small>Confira a internet. O que você anotar aparece quando a conexão voltar.</small></div></div>` : ''}
    ${faixaConvites()}
    ${atalhos()}
    <section class="hero-add" aria-labelledby="hero-add-t">
      <h1 id="hero-add-t">O que eu te lembro?</h1>
      <form class="pquick pquick--hero" data-form="pquick" onsubmit="return false">
        <input name="q" placeholder="Ex.: dentista amanhã às 15h" aria-label="O que eu te lembro?" autocomplete="off" enterkeyhint="send" maxlength="400">
        <button class="pquick__go" aria-label="Anotar">${icon('plus', 22)}</button>
      </form>
      ${proximo ? fxProximo({ rotulo: `${proximo.item.time && proximo.item.time >= agora ? 'PRÓXIMO' : 'PENDENTE HOJE'}${proximo.item.time ? ' · ' + fmtTime(proximo.item.time) : ''}`, titulo: proximo.item.title || 'Lembrete', sub: proximo.item.note || proximo.item.place || '', alvo: proximo.item.time && proximo.item.time >= agora ? new Date(`${t}T${proximo.item.time}:00`).getTime() : 0, attrs: `data-action="p-open" data-id="${esc(proximo.item.id)}" data-date="${t}"` }) : !personal.ready ? '<p class="hero-add__vazio">Carregando sua agenda…</p>' : today.length ? '<p class="hero-add__vazio">Tudo feito por hoje.</p>' : ''}
    </section>
    ${today.length ? fxDia({ feitos: today.filter((o) => o.done).length, total: today.length, semana: semanaFogo() }) : ''}
    ${essencial}
    ${late.length ? section('<span style="color:var(--danger)">Ficou pra trás</span>', `<div class="plist">${late.slice(0, 3).map((it) => row(it, it.date, false, { showDate: true })).join('')}</div>`, `<button class="btn-text btn-text--sm" data-action="atrasados">${late.length > 3 ? `Ver os ${late.length}` : 'Resolver'} ›</button>`) : ''}
    ${grupo('Hoje', diaCurto(t), `${rotina(G.rotina)}${G.hoje.length ? `<div class="plist">${G.hoje.map((o) => row(o.item, o.date, o.done, o)).join('')}</div>` : G.rotina.length ? '' : calma('Nada por aqui. Escreva no campo acima ou toque num atalho.')}`)}
    ${grupo('Amanhã', G.amanha.length ? diaCurto(addDays(t, 1)) : G.rotina.length ? 'só a rotina, dia livre' : 'dia livre', G.amanha.length ? lista(G.amanha, G.destaque) : '')}
    ${grupo('Esta semana', `até ${diaCurto(addDays(t, 7))}`, G.semana.length ? lista(G.semana, G.destaque) : calma('Nada marcado ainda.'))}
    ${G.depois.length ? grupo('Depois', `a partir de ${diaCurto(addDays(t, 8))}`, `${lista(G.depois)}${G.maisDepois ? `<button class="btn-text" data-action="ptab" data-tab="p-agenda">Ver na Agenda ›</button>` : ''}`) : ''}

    <details class="inicio-mais" ${alguemLigado() ? 'open' : 'hidden'}><summary>Mais do dia<small>O que você escolheu ver aqui</small></summary>
      ${noInicio('stories') ? '<div data-stories-inicio></div>' : ''}
      ${noInicio('bento') ? bentoPessoal(G, today) : ''}
    ${bdays.length && noInicio('aniv') ? section(`<span class="ptitle">${tile('cake', CATS.aniversario.g, 26)}Aniversários chegando</span>`, `<div class="pbdays">${bdays.map((b) => {
      const d = diffDays(t, b.next);
      return `<button class="pbday" data-action="p-open" data-id="${b.item.id}" data-date="${b.next}">
        ${tile('gift', CATS.aniversario.g, 34)}
        <span class="pbday__when">${d === 0 ? 'Hoje!' : d === 1 ? 'Amanhã' : `em ${d} dias`}</span>
        <strong>${esc(b.item.title.replace(/^anivers[aá]rio (d[aoe] )?/i, ''))}</strong>
        <small>${Number(b.next.slice(8))} de ${MONTHS[+b.next.slice(5, 7) - 1]}${b.age ? ` · ${b.age} anos` : ''}</small>
      </button>`;
    }).join('')}</div>`) : ''}

    ${(() => {
      if (!noInicio('clima')) return '';
      try {
        const E = estadoClima(), c = cartaoClima({ E });
        return c ? `<details class="inicio-clima"><summary data-clima-resumo>${resumoClima(E)}</summary>${c}</details>` : '';
      } catch (e) { console.warn('clima', e); return ''; }
    })()}
    <section class="inicio-recado" aria-label="Recado do Sininho" ${noInicio('recado') ? '' : 'hidden'}>
      <span data-hr-fig data-base="${base}">${sininho(d.mood, { size: 64 })}${acessorios(d)}</span>
      <div><p>${b.bal}</p>${b.extra || ''}</div>
    </section>
    <section class="pmaisw" ${noInicio('pramim') ? '' : 'hidden'}><h2 class="psecao">Pra você</h2><div class="pmais"></div></section>
    </details>
    <div style="height:28px"></div>
  </div>`;
}

/* "Feito para você": sugestões calculadas pela ficha (idade, identidade, dificuldades, rotina) */
function forYou() {
  const list = suggestions(2);
  if (!list.length) return '';
  return `<section class="block foryou">
    <h2 class="block__title"><span class="ptitle">${tile('sparkles', ['#FFB35C', '#FF6B1A'], 26)}Feito para você</span></h2>
    <p class="foryou__lead">${esc(forYouLead())}</p>
    ${!(store.profile?.likes || []).length ? `<button class="foryou__likes" data-action="p-likes">${icon('heart', 16)}<span><b>Conte o que você curte</b><small>Leitura, academia, música, cozinhar… e as sugestões ficam do seu gosto</small></span>${icon('right', 16)}</button>` : ''}
    <div class="foryou__list">${list.map((x) => `<div class="foryou__item">
      <div class="foryou__add">${itemLook(x.title || '') ? itemTile({ title: x.title, cat: x.cat }, 36) : x.ic ? tile(x.ic, x.g, 36) : catTile(x.cat, 36)}<span><b>${esc(x.title)}</b><small>${esc(x.why)}</small></span><button class="foryou__plus" data-action="p-sug" data-id="${x.id}" aria-label="Adicionar ${esc(x.title)}">${icon('plus', 16)}</button></div>
      <button class="foryou__x" data-action="p-sug-x" data-id="${x.id}" aria-label="Não quero esta sugestão">${icon('x', 14)}</button>
    </div>`).join('')}</div>
  </section>`;
}

/* ---------- Agenda (mês + aniversários) ---------- */
function renderAgenda() {
  const t = todayKey();
  const mk = ui.pMonth || monthKey(t);
  const sel = ui.pSel || t;
  const view = ui.pView || 'mes';
  const seg = `<div class="pseg"><button class="${view === 'mes' ? 'is-on' : ''}" data-action="pview" data-v="mes">Mês</button><button class="${view === 'niver' ? 'is-on' : ''}" data-action="pview" data-v="niver">Aniversários</button></div>`;
  if (view === 'niver') {
    const all = birthdays();
    const byMonth = {};
    all.forEach((b) => (byMonth[b.item.date.slice(5, 7)] = byMonth[b.item.date.slice(5, 7)] || []).push(b));
    const order = Array.from({ length: 12 }, (_, i) => String(((+t.slice(5, 7) - 1 + i) % 12) + 1).padStart(2, '0'));
    return `${header('Pessoal', 'Agenda', '', true)}
    <div class="page ppage">${seg}
      ${all.length ? order.filter((m) => byMonth[m]).map((m) => section(MONTHS[+m - 1].replace(/^./, (c) => c.toUpperCase()), `<div class="plist">${byMonth[m].sort((a, b) => (a.item.date.slice(8) < b.item.date.slice(8) ? -1 : 1)).map((b) => {
        const d = diffDays(t, b.next);
        return `<div class="prow" style="--pc:${CATS.aniversario.color}" data-action="p-open" data-id="${b.item.id}" data-date="${b.next}">${catTile('aniversario', 40)}<div class="prow__body"><strong>${esc(b.item.title)}</strong><small>Dia ${Number(b.item.date.slice(8))}${b.age ? ` · vai fazer ${b.age}` : ''} · ${d === 0 ? 'hoje!' : `em ${d} dia${d > 1 ? 's' : ''}`}</small></div></div>`;
      }).join('')}</div>`)).join('') : emptyCard('cake', 'Nenhum aniversário', 'Escreva “aniversário da Maria 25/12” e ele repete todo ano, com aviso na véspera e no dia.')}
      <div style="height:28px"></div></div>`;
  }
  const [y, m] = mk.split('-').map(Number);
  const first = new Date(y, m - 1, 1);
  const start = toKey(new Date(y, m - 1, 1 - first.getDay()));
  const occ = occurrences(start, addDays(start, 41));
  const cells = Array.from({ length: 42 }, (_, i) => addDays(start, i));
  const dayList = occurrences(sel, sel);
  return `${header('Pessoal', 'Agenda', '', true)}
  <div class="page ppage">${seg}
    <div class="pweek" role="group" aria-label="Semana">${Array.from({ length: 7 }, (_, i) => addDays(sel, i - new Date(sel + 'T12:00:00').getDay())).map((k) => `<button class="pweek__d${k === sel ? ' is-sel' : ''}${k === t ? ' is-today' : ''}" data-action="psel" data-k="${k}"><small>${WD_LETTER[new Date(k + 'T12:00:00').getDay()]}</small><b>${Number(k.slice(8))}</b></button>`).join('')}</div>
    <div class="pmonth" data-swipe="pmonth">
      <div class="pmonth__head"><button class="iconbtn" data-action="pmonth" data-d="-1" aria-label="Mês anterior">${icon('left', 18)}</button><strong>${esc(fmtMonth(mk))}</strong><button class="iconbtn" data-action="pmonth" data-d="1" aria-label="Próximo mês">${icon('right', 18)}</button></div>
      <div class="month__wd">${WD_LETTER.map((l) => `<span>${l}</span>`).join('')}</div>
      <div class="pmonth__grid">${cells.map((k) => {
        const de = occ.filter((o) => o.date === k);
        return `<button class="pday${k.slice(0, 7) === mk ? '' : ' is-out'}${k === t ? ' is-today' : ''}${k === sel ? ' is-sel' : ''}" data-action="psel" data-k="${k}">
          <span class="pday__n">${Number(k.slice(8))}</span>
          <span class="pday__dots">${de.slice(0, 4).map((o) => `<i style="background:${(CATS[o.item.cat] || CATS.lembrete).color}"></i>`).join('')}</span>
        </button>`;
      }).join('')}</div>
    </div>
    ${section(esc(dayLabel(sel)), dayList.length ? linhaDoTempo(dayList, sel === t) : emptyCard('sparkles', 'Dia livre', 'Nada marcado. Toque no botão do meio para anotar.'), `<button class="btn-text btn-text--sm" data-action="p-new" data-date="${sel}">${icon('plus', 14)} Anotar</button>`)}
    <div style="height:28px"></div>
  </div>`;
}

/* ---------- Listas ---------- */
function listCard(l) {
  const total = (l.entries || []).length, open = (l.entries || []).filter((e) => !e.done).length;
  return `<button class="plistcard" data-action="p-list" data-id="${l.id}">
    ${listTile(l, 44)}
    <strong>${esc(l.name)}</strong>
    <small>${total ? `${open} pendente${open === 1 ? '' : 's'} de ${total}` : 'vazia'}</small>
  </button>`;
}
function renderLists() {
  const lists = personal.lists;
  const presets = LIST_PRESETS.filter((p) => !lists.some((l) => l.name.toLowerCase() === p.name.toLowerCase()));
  const memos = personal.memos;
  return `${header('Pessoal', 'Organizar', '', true)}
  <div class="page ppage">
    <h2 class="psecao psecao--1">Cuidados e dinheiro</h2>
    <div class="pfins">${cartaoFinancas()}${cartaoCiclo()}${cartaoRemedios()}${cartaoHabitos()}</div>
    <h2 class="psecao">Listas e notas</h2>
    <button class="pmemocard" data-action="ptab" data-tab="p-notas"><span class="org3d org3d--notas" aria-hidden="true"></span>
      <span><strong>Notas</strong><small>${memos.length ? `Última: ${esc(memos[0].text.slice(0, 48))}` : 'O que você fez ou onde deixou as coisas, com dia e hora'}</small></span>${icon('right', 16)}</button>
    ${lists.length ? `<div class="pgrid">${lists.map(listCard).join('')}<button class="plistcard plistcard--new" data-action="p-newlist">${icon('plus', 22)}<strong>Nova lista</strong></button></div>`
      : `<button class="plistvazio" data-action="p-newlist"><span class="org3d org3d--listas" aria-hidden="true"></span><span><b>Crie sua primeira lista</b><small>Mercado, coisas pra fazer, ideias, presentes… sem data.</small></span>${icon('plus', 20)}</button>`}
    ${presets.length ? section('Começar rápido', `<div class="pchips">${presets.map((p) => `<button class="pchip" data-action="p-newlist" data-name="${esc(p.name)}" data-ic="${p.ic}">${tile(p.ic, LIST_ICONS[p.ic].g, 24)}${esc(p.name)}</button>`).join('')}<button class="pchip" data-action="p-newlist">${tile('plus', ['#B9B2C6', '#8A8296'], 24)}Outra</button></div>`) : ''}
    ${forYou()}
    <div style="height:28px"></div>
  </div>`;
}

/* ---------- Notas: o que eu fiz / onde deixei (com dia e hora) ---------- */
function renderMemos() {
  const q = (ui.memoQ || '').trim().toLowerCase();
  const all = personal.memos;
  const list = q ? all.filter((m) => m.text.toLowerCase().includes(q)) : all;
  const days = [];
  for (const m of list) { const d = days[days.length - 1]; if (d && d.date === m.date) d.items.push(m); else days.push({ date: m.date, items: [m] }); }
  return `${header(`<button class="pback" data-action="ptab" data-tab="p-listas">${icon('left', 14)} Organizar</button>`, 'Notas')}
  <div class="page ppage">
    <form class="memoadd" data-form="memo" autocomplete="off">
      <textarea name="t" rows="2" maxlength="500" placeholder="O que você fez ou onde deixou? Ex.: deixei o tênis em cima da mesa"></textarea>
      <button class="btn btn--primary" type="submit">${icon('plus', 18)} Anotar agora</button>
    </form>
    <p class="fhelp">Nota só guarda o texto: não aparece na agenda e não avisa. Para virar compromisso, toque no <span class="fhelp__ic">${icon('cal2', 14)}</span> ao lado da nota.</p>
    ${all.length > 3 ? `<input class="input memosearch" type="search" placeholder="Procurar nas notas" data-memoq value="${esc(ui.memoQ || '')}">` : ''}
    ${days.length ? days.map((d) => section(esc(dayLabel(d.date)), `<div class="memos">${d.items.map((m) => `<div class="memo"><span class="memo__t">${esc(m.time ? fmtTime(m.time) : '')}</span><p>${esc(m.text)}</p><button class="iconbtn memo__x" data-action="memo-agenda" data-id="${esc(m.id)}" aria-label="Colocar na agenda">${icon('cal2', 17)}</button><button class="iconbtn memo__x" data-action="memo-del" data-id="${esc(m.id)}" aria-label="Apagar">${icon('trash', 16)}</button></div>`).join('')}</div>`)).join('')
      : q ? '<p class="fhelp">Nada encontrado.</p>' : emptyCard('note', 'Suas notas do dia a dia', 'Anote o que fez ou onde deixou as coisas. Ex.: “deixei a chave na gaveta da cozinha”, “paguei a conta de luz”.')}
    <div style="height:28px"></div>
  </div>`;
}

/* ---------- Ajustes do Pessoal ---------- */
function renderPSettings() {
  const prefs = personal.prefs;
  const perm = push.permission();
  const install = push.needsInstall();
  const ok = perm === 'granted' && push.deviceRegistered();
  const totals = { events: personal.events.length, lists: personal.lists.length, bdays: birthdays().length };
  return `${header('Pessoal', 'Ajustes')}
  <div class="page ppage">
    ${perfilHero({ pessoal: true, n: totals.events + totals.lists, nTxt: 'Anotações' })}
    <div class="glist"><button class="glist__row" data-action="space" data-space="work"><span class="glist__ic" style="--c:#1C1C1E">${icon('briefcase', 18)}</span><span class="glist__txt"><b>Ir para o Trabalho</b><small>${store.team.length > 1 ? (isMarketing() ? 'Agenda da dupla, empresas e clientes' : 'Agenda compartilhada da equipe') : isMarketing() ? 'Suas empresas e clientes' : 'Seus compromissos de trabalho'}</small></span>${icon('right', 16)}</button></div>

    <div class="glist">${[['financas', 'lbFinancas', '#17A35C', 'Finanças', 'Saldo, contas e quanto dá pra gastar'], ['remedios', 'lbRemedio', '#E8590C', 'Meus remédios', 'Horários, doses e estoque'], ['habitos', 'lbHabito', '#EA7A12', 'Meus hábitos', 'Metas do dia e ofensiva'], ...(window.__LEMBRA_NATIVO?.semCiclo ? [] : [['ciclo', 'lbCiclo', '#D6336C', 'Meu ciclo', 'Menstruação, previsões e saúde']]), ['ritmo', 'repeat', '#7A5AF8', 'Seus ritmos', 'Cabelo, unha, dentista: eu aprendo e te lembro']].map(([a, ic, c, t, s]) => `<button class="glist__row" data-action="${a}"><span class="glist__ic" style="--c:${c}">${icon(ic, 18)}</span><span class="glist__txt"><b>${t}</b><small>${s}</small></span>${icon('right', 16)}</button>`).join('')}</div>
    ${ritmoDaSemana()}
    ${ajustesInicio(esc)}
    ${themeCard()}

    ${section(`${icon('bell', 16)} Avisos no celular`, `
      <div class="pnotice ${ok ? 'is-ok' : 'is-warn'}">${ok ? '✅ Ligados neste celular.' : install ? '⚠️ No iPhone, abra o app pelo ícone da Tela de Início para receber avisos.' : perm === 'denied' ? '⚠️ Bloqueados. Ajustes do iPhone → Notificações → Lembra.' : '⚠️ Ainda não ligados neste celular.'}
        ${!ok && !install && perm !== 'denied' ? '<button class="btn btn--primary btn--sm" data-action="notify-enable">Ativar</button>' : ''}${install ? '<button class="btn btn--primary btn--sm" data-action="install-guide">Como instalar</button>' : ''}</div>
      <form class="list" data-form="pprefs" onsubmit="return false">
        <label class="list__row"><span><b>Lembretes</b><small>30 min antes, na hora e um “já fez?” depois</small></span><input type="checkbox" class="switch" name="reminders" ${prefs.reminders ? 'checked' : ''}></label>
        <label class="list__row"><span><b>Resumo às 8h</b><small>o que você tem hoje</small></span><input type="checkbox" class="switch" name="morning" ${prefs.morning ? 'checked' : ''}></label>
        <label class="list__row"><span><b>Boa noite, às 21h</b><small>o que vem amanhã, pra nada te pegar de surpresa</small></span><input type="checkbox" class="switch" name="night" ${prefs.night ? 'checked' : ''}></label>
        <label class="list__row"><span><b>Mensagens de ânimo</b><small>ao longo do dia: motivação, versículos e lembretes do que você anotou</small></span><input type="checkbox" class="switch" name="nudges" ${prefs.nudges ? 'checked' : ''}></label>
        <label class="list__row"><span><b>Frequência</b><small>das mensagens de ânimo</small></span><select class="input input--inline" name="freq"><option value="alta"${prefs.freq === 'alta' ? ' selected' : ''}>A cada 1h30</option><option value="normal"${prefs.freq === 'normal' ? ' selected' : ''}>A cada 1h30–2h30</option><option value="calma"${prefs.freq === 'calma' ? ' selected' : ''}>A cada 3–4h</option></select></label>
        <label class="list__row"><span><b>Beber água</b><small>ao longo do dia, entre a hora que você acorda e a hora que dorme</small></span><input type="checkbox" class="switch" name="water" ${prefs.water ? 'checked' : ''}></label>
        ${prefs.water ? `<label class="list__row"><span><b>De quanto em quanto tempo</b><small>a água, com frases diferentes a cada vez</small></span><select class="input input--inline" name="waterEvery">${[[60, 'A cada 1h'], [90, 'A cada 1h30'], [120, 'A cada 2h'], [150, 'A cada 2h30'], [180, 'A cada 3h'], [240, 'A cada 4h']].map(([v, l]) => `<option value="${v}"${(Number(prefs.waterEvery) || 180) === v ? ' selected' : ''}>${l}</option>`).join('')}</select></label>` : ''}
        <label class="list__row"><span><b>Hora de comer</b><small>almoço e jantar</small></span><input type="checkbox" class="switch" name="meals" ${prefs.meals ? 'checked' : ''}></label>
        <label class="list__row"><span><b>Antes de sair</b><small>o que levar: no cinema, carregador e o da pipoca; na consulta, documento e carteirinha</small></span><input type="checkbox" class="switch" name="levarAviso" ${prefs.levarAviso !== false ? 'checked' : ''}></label>
        <label class="list__row"><span><b>Seus ritmos</b><small>cabelo, unha, dentista: aviso no dia de costume</small></span><input type="checkbox" class="switch" name="ritmo" ${prefs.ritmo !== false ? 'checked' : ''}></label>
        <label class="list__row"><span><b>Como você tá?</b><small>pergunto uma vez por dia e falo no seu tom</small></span><input type="checkbox" class="switch" name="humorAviso" ${prefs.humorAviso !== false ? 'checked' : ''}></label>
        <label class="list__row"><span><b>Versículos e fé</b><small>uma palavra da Bíblia de manhã e à noite</small></span><input type="checkbox" class="switch" name="faith" ${prefs.faith ? 'checked' : ''}></label>
      </form>
      ${ok ? `<button class="btn btn--soft btn--block" data-action="notify-test">${icon('bell', 16)} Enviar aviso de teste</button><button class="btn btn--soft btn--block" data-action="p-nudge-test">${icon('sparkles', 16)} Receber uma mensagem agora</button>` : ''}<button class="btn btn--ghost btn--block" data-action="notif-diario">${icon('list', 16)} Ver o que o servidor enviou</button>`)}

    ${usagePlaceholder() ? section(`${icon('bell', 16)} Uso de hoje`, `${usagePlaceholder()}<p class="fhelp">Os avisos, a água, os versículos e os lembretes não gastam crédito: o servidor e as notificações são grátis. Só as mensagens escritas pela IA usam uma cota grátis diária; se ela acabar, as mensagens continuam chegando com textos prontos e a cota volta no dia seguinte.</p>`) : ''}

    ${section(`${icon('heart', 16)} Ícone próprio na Tela de Início`, `<div class="pcard"><p>Quer o Pessoal como se fosse outro app, com ícone próprio?</p>
      <ol><li>Abra este endereço no <b>Safari</b> com o modo Pessoal aberto.</li><li>Toque em <b>Compartilhar</b> → <b>Adicionar à Tela de Início</b>.</li><li>Vai aparecer o ícone <b>“Pessoal”</b>, que abre direto aqui. Entre com o mesmo e-mail e senha.</li></ol></div>`)}

    ${section(`${icon('lock', 16)} Privacidade`, `<div class="pcard"><p>Tudo aqui fica guardado só na sua conta: ${totals.events} anotaç${totals.events === 1 ? 'ão' : 'ões'}, ${totals.lists} lista${totals.lists === 1 ? '' : 's'} e ${totals.bdays} aniversário${totals.bdays === 1 ? '' : 's'}. ${store.team.length > 1 ? 'Nem o parceiro nem os clientes conseguem ver.' : 'Ninguém mais consegue ver: nem clientes, nem quem divide a agenda de trabalho com você.'}</p></div>`)}
    <button class="btn btn--soft btn--block" data-action="lixeira">${icon('trash', 16)} Lixeira (24 horas)</button>
    ${store.visita ? '<button class="btn btn--primary btn--block" data-action="visita-conta">Criar minha conta grátis</button>' : '<button class="btn btn--soft btn--block" data-action="logout">Sair da conta</button>'}
    <p class="fhelp center" data-versao>Lembra ${esc(verLabel())}</p>
    <div style="height:28px"></div>
  </div>`;
}

/* Sininho cumprimentando (a frase fica a mesma enquanto a situação do dia não muda) */
let greet = { key: '', g: null, typed: false };
function heroMascotHtml(pending, late) {
  let off = 0, offToday = true;
  try { const o = offensive(); off = o.days; offToday = o.today; } catch { /* ok */ }
  const h = new Date().getHours();
  const key = `${todayKey()}|${pending}|${late}|${off}|${offToday}|${h >= 23 || h < 5}`;
  if (greet.key !== key) greet = { key, g: greetLine({ first: (firstName() || '').split(' ')[0], pending, late, off, offToday }), typed: false };
  const fig = sininho(greet.g.mood, { size: 124 });
  return `<div class="snhwrap snhwrap--hero" data-snh-hero>${fig}<div class="snhb"><span class="snhb__txt">${greet.typed ? esc(greet.g.text) : ''}</span></div></div>`;
}
export function renderPersonalSpace() {
  const tab = ui.ptab || 'p-hoje';
  if (tab === 'p-agenda') return renderAgenda();
  if (tab === 'p-listas') return renderLists();
  if (tab === 'p-notas') return renderMemos();
  if (tab === 'p-ajustes') return renderPSettings();
  return renderHome();
}

const ptabBtn = (id, ic, label) => `<button class="tabbar__btn" data-action="ptab" data-tab="${id}">${icon(ic, 24)}<span>${label}</span></button>`;
export const personalTabbar = () => `
  ${ptabBtn('p-hoje', 'heart', 'Início')}
  ${ptabBtn('p-agenda', 'calendar', 'Agenda')}
  <button class="tabbar__fab" data-action="p-new" aria-label="Anotar">${icon('plus', 28)}</button>
  ${ptabBtn('p-listas', 'grid', 'Organizar')}
  ${ptabBtn('p-ajustes', 'settings', 'Ajustes')}`;

export function bindPersonal(view) {
  const hero = view.querySelector('[data-snh-hero]');
  if (hero && greet.g) {
    const el = hero.querySelector('[data-snh]'), bubble = hero.querySelector('.snhb__txt');
    interactive(el, { bubble }); alive();
    setTimeout(() => vivo(el, { gestos: ['pisca', 'olhaLados', 'sobrancelha', 'pensa'], cada: [6, 11] }), 4000);
    if (!window.__stkWarm) { window.__stkWarm = 1; const w = () => import('../streak.js').then((m) => m.preloadStreak()).catch(() => {}); ('requestIdleCallback' in window) ? requestIdleCallback(w, { timeout: 4000 }) : setTimeout(w, 2500); }
    if (!greet.typed) { greet.typed = true; setTimeout(() => say(el, greet.g.text, { bubble }), 350); }
  }
  const f = view.querySelector('[data-form="pquick"]');
  if (f) f.onsubmit = (ev) => {
    if (ev) ev.preventDefault(); // nunca deixa o navegador "enviar" o formulário (isso recarregava o app)
    const q = f.q.value.trim();
    f.q.value = ''; f.q.blur();
    import('./assistant.js').then((m) => m.openAssistant(q)); // o mesmo assistente do brilho lá de cima
    return false;
  };
  const mf = view.querySelector('[data-form="memo"]');
  if (mf) mf.onsubmit = (ev) => {
    ev.preventDefault();
    const it = addMemo(mf.t.value);
    if (!it) { mf.t.focus(); return false; }
    mf.t.value = '';
    okFx({ title: 'Anotado!', sub: `Hoje às ${fmtTime(it.time)}`, item: { title: it.text, date: it.date } });
    return false;
  };
  const mq = view.querySelector('[data-memoq]');
  if (mq) mq.oninput = () => { ui.memoQ = mq.value; const pos = mq.selectionStart; window.__calRender && window.__calRender(); const n = document.querySelector('[data-memoq]'); if (n) { n.focus(); n.setSelectionRange(pos, pos); } };
  if (view.querySelector('[data-usage]')) fillUsage(view);
  const pf = view.querySelector('[data-form="pprefs"]');
  if (pf) pf.onchange = () => {
    const v = { freq: pf.freq.value }, antesAgua = personal.prefs.water;
    pf.querySelectorAll('input[type="checkbox"]').forEach((i) => (v[i.name] = i.checked));
    if (pf.waterEvery) v.waterEvery = Number(pf.waterEvery.value) || 180;
    else if (v.water && !(Number(personal.prefs.waterEvery) > 0)) v.waterEvery = 180; // ligou a água: volta com o intervalo padrão
    savePrefs(v);
    toast('Preferências salvas');
    if (v.water !== antesAgua) window.__calRender && window.__calRender(); // mostra/esconde o "de quanto em quanto tempo"
  };
  // arrastar para o lado troca o mês
  const sw = view.querySelector('[data-swipe="pmonth"]');
  if (sw) {
    let x0 = null;
    sw.addEventListener('touchstart', (e) => (x0 = e.touches[0].clientX), { passive: true });
    sw.addEventListener('touchend', (e) => {
      if (x0 == null) return;
      const dx = e.changedTouches[0].clientX - x0;
      x0 = null;
      if (Math.abs(dx) > 60) { ui.pMonth = addMonths(ui.pMonth || monthKey(todayKey()), dx < 0 ? 1 : -1); window.__calRender && window.__calRender(); }
    });
  }
}

export const personalActions = {
  'p-rotina': () => { ui.rotinaTudo = true; window.__calRender && window.__calRender(); },
  ptab: (b) => {
    const tab = b.dataset.tab, go = () => { const m = () => { ui.ptab = tab; saveUi(); window.__calRender && window.__calRender(); }; if (window.__trocaAba) window.__trocaAba(m); else { m(); window.scrollTo(0, 0); } };
    if (window.__motion) window.__motion.trocar(tab, go, b, (ui.ptab || 'p-hoje') === tab); else go();
  },
  pview: (b) => { ui.pView = b.dataset.v; window.__calRender && window.__calRender(); },
  pmonth: (b) => { ui.pMonth = addMonths(ui.pMonth || monthKey(todayKey()), +b.dataset.d); window.__calRender && window.__calRender(); },
  psel: (b) => {
    ui.pSel = b.dataset.k;
    if (b.dataset.k.slice(0, 7) !== (ui.pMonth || monthKey(todayKey()))) ui.pMonth = b.dataset.k.slice(0, 7);
    window.__calRender && window.__calRender();
  },
  'p-open': (b) => import('./lembrete-ver.js').then((m) => m.openLembrete(b.dataset.id, b.dataset.date) || openPersonalEditor(b.dataset.id)),
  financas: () => openFinancas(),
  ciclo: () => openCiclo(),
  'junto-convites': () => abreConvites(),
  remedios: () => openRemedios(),
  habitos: () => openHabitos(),
  ritmo: (b) => import('../ritmo.js').then((m) => m.openRitmo(b?.dataset?.k || '')),
  // "Como você tá hoje?": guarda, responde no balão e o mascote muda de cara
  humor: (b) => { const k = b?.dataset?.h; if (!k) return; ui.humorResp = registraHumor(k); window.__calRender && window.__calRender(); },
  'humor-pula': () => { pulaHoje(); window.__calRender && window.__calRender(); },
  desabafo: () => import('./vida.js').then((m) => m.escuta()),
  trab: (b) => { const folga = b?.dataset?.v === 'folga', onde = ondeHoje(); respondeTrabalho(folga); toast(folga ? falaFolga(onde) : 'Bom trabalho! Tô contigo 💪'); window.__calRender && window.__calRender(); },
  'memo-agenda': (b) => { const m = personal.item(b.dataset.id); if (m) import('./assistant.js').then((x) => x.openAssistant(m.text, { agenda: true, nota: m.id })); },
  'memo-del': async (b) => {
    const m = personal.item(b.dataset.id);
    if (!m || !(await confirmDialog({ title: 'Apagar esta nota?', text: `${m.text}\n\nFica na lixeira por 24 horas.`, ok: 'Apagar', danger: true }))) return;
    avisaApagado(removePersonal(m.id), 'Nota apagada');
  },
  'p-done': (b) => {
    const it = personal.item(b.dataset.id);
    if (!it) return;
    const was = doneOn(it, b.dataset.date);
    const at = b.getBoundingClientRect();
    const M = window.__motion, foto = M && !was && b.closest('#view') ? M.antes(b.closest('.prow')) : null;
    const saved = toggleDone(it, b.dataset.date);
    if (foto && saved && saved.updatedAt) M.concluir(foto);
    if (!was && saved && saved.updatedAt) {
      const t = todayKey();
      const left = b.dataset.date === t ? occurrences(t, t).filter((o) => !o.done).length : null;
      toast(onDone({ el: at, left }), { action: 'Desfazer', onAction: () => toggleDone(personal.item(it.id), b.dataset.date) });
    }
  },
  'p-new': (b) => {
    if (b.classList.contains('tabbar__fab') && ui.ptab === 'p-listas') return openListForm();
    if (b.classList.contains('tabbar__fab') && ui.ptab === 'p-notas') { const t = document.querySelector('[data-form="memo"] textarea'); if (t) { t.focus(); t.scrollIntoView({ block: 'center' }); } return; }
    openPersonalEditor(null, { cat: b.dataset.cat, date: b.dataset.date || (ui.ptab === 'p-agenda' ? ui.pSel : null), voz: b.classList.contains('tabbar__fab') });
  },
  'p-list': (b) => openList(b.dataset.id),
  'p-sug': (b) => {
    const it = addSuggestion(b.dataset.id);
    if (!it) return;
    // só entra quando a pessoa toca no + (e dá para desfazer na hora)
    toast(`Adicionado: ${it.title} · ${REPEATS[it.repeat] ? REPEATS[it.repeat].toLowerCase() : ''}`, { action: 'Desfazer', onAction: () => removePersonal(it.id), ms: 5000 });
  },
  'p-likes': async () => {
    const [{ openPicker }, { LIKES }, { saveUserProfile }] = await Promise.all([import('../picker.js'), import('./ficha.js'), import('../store.js')]);
    openPicker({ title: 'O que você curte fazer no tempo livre?', hint: 'Marque o que quiser: o “Feito pra você” passa a sugerir coisas do seu gosto.', multi: true, value: store.profile?.likes || [],
      options: LIKES.map(([v, l]) => ({ v, l })),
      onDone: async (v) => { try { await saveUserProfile({ likes: v }); toast('Pronto! Sugestões do seu gosto 💜'); } catch { toast('Não consegui salvar agora.'); } } });
  },
  'p-sug-x': (b) => { hideSuggestion(b.dataset.id); toast('Ok, não sugiro mais essa'); },
  'p-nudge-test': async () => {
    try { await push.api('/pnudge-test', {}); toast('Pronto! A mensagem chega em até 1 minuto.', { ms: 4500 }); }
    catch { toast('Não deu para pedir agora. Verifique a conexão.'); }
  },
  'p-newlist': (b) => {
    if (b.dataset.name) { const l = newList(b.dataset.name, b.dataset.ic); return l && openList(l.id); }
    openListForm();
  },
};

/* ---------- uma lista (checklist) ---------- */
function listHtml(l) {
  const entries = l.entries || [];
  const open = entries.filter((e) => !e.done), done = entries.filter((e) => e.done);
  const item = (e) => `<div class="pentry${e.done ? ' is-done' : ''}">
    <button class="prow__check${e.done ? ' is-on' : ''}" style="--pc:var(--p-accent)" data-entry="${e.id}" aria-label="Marcar">${icon('check', 14)}</button>
    <span>${esc(e.text)}</span>
    <button class="pentry__del" data-del-entry="${e.id}" aria-label="Apagar">${icon('x', 14)}</button>
  </div>`;
  return `${sheetHead(l.name, { left: '<button class="btn-text" data-close>Fechar</button>', right: '<button class="btn-text" data-list-more>Editar</button>' })}
  <div class="plisthead">${listTile(l, 56)}<small>${open.length ? `${open.length} pendente${open.length > 1 ? 's' : ''}` : 'Tudo feito'}${done.length ? ` · ${done.length} feito${done.length > 1 ? 's' : ''}` : ''}</small></div>
  <div class="page page--sheet ppage">
    <form class="pquick" data-form="entry" onsubmit="return false">
      <input name="t" placeholder="Adicionar item…" autocomplete="off" enterkeyhint="done" maxlength="200">
      <button class="pquick__go" aria-label="Adicionar">${icon('plus', 18)}</button>
    </form>
    <div class="plist">${open.length ? open.map(item).join('') : '<p class="pentry pentry--empty">Nada pendente. Adicione itens acima.</p>'}</div>
    ${done.length ? `<div class="block"><h2 class="block__title">Feitos (${done.length})<button class="btn-text btn-text--sm" data-clear>Limpar</button></h2><div class="plist">${done.map(item).join('')}</div></div>` : ''}
  </div>`;
}
function openList(id) {
  const mount = (a) => {
    const l = personal.item(id);
    if (!l) return a.close();
    const el = a.el;
    const f = el.querySelector('[data-form="entry"]');
    f.onsubmit = () => { const v = f.t.value; if (v.trim()) { addEntry(personal.item(id), v); refresh(true); } return false; };
    el.querySelectorAll('[data-entry]').forEach((b) => (b.onclick = () => { toggleEntry(personal.item(id), b.dataset.entry); refresh(); }));
    el.querySelectorAll('[data-del-entry]').forEach((b) => (b.onclick = () => { const lt = removeEntry(personal.item(id), b.dataset.delEntry); refresh(); avisaApagado(lt, 'Item apagado'); }));
    const clr = el.querySelector('[data-clear]');
    if (clr) clr.onclick = async () => { const F = personal.item(id).entries.filter((e) => e.done); if (!(await confirmDialog({ title: `Limpar ${F.length} ${F.length === 1 ? 'item feito' : 'itens feitos'}?`, text: 'Vão para a lixeira por 24 horas.', html: listaHtml(F), ok: 'Limpar', danger: true }))) return; const lt = clearDone(personal.item(id)); refresh(); avisaApagado(lt, 'Itens feitos apagados'); };
    el.querySelector('[data-list-more]').onclick = () => openListForm(id);
  };
  const api = openSheet({ className: 'sheet--tall psheet', html: listHtml(personal.item(id)), onMount: mount });
  const refresh = (focus) => {
    const l = personal.item(id);
    if (!l) return api.close();
    api.set(listHtml(l));
    if (focus) api.el.querySelector('[data-form="entry"] input').focus();
  };
  api.refresh = () => {
    if (api.el.contains(document.activeElement) && document.activeElement.tagName === 'INPUT') return; // não atrapalha quem está digitando
    refresh();
  };
  return api;
}

/* ---------- criar / renomear lista ---------- */
function openListForm(id = null) {
  const cur = id ? personal.item(id) : null;
  let ic = cur ? listIcon(cur) : 'listcheck';
  const html = () => `${sheetHead(cur ? 'Editar lista' : 'Nova lista', { left: '<button class="btn-text" data-close>Cancelar</button>', right: '<button class="btn btn--primary btn--sm" data-save>Salvar</button>' })}
    <form class="form" onsubmit="return false">
      <div class="fgroup"><label class="flabel" for="l-name">Nome</label><input id="l-name" class="input" name="name" value="${esc(cur?.name || '')}" placeholder="Ex.: Mercado, Viagem, Casa…" maxlength="60" autocomplete="off"></div>
      <div class="fgroup"><label class="flabel">Ícone</label><div class="picons">${Object.keys(LIST_ICONS).map((k) => `<button type="button" class="picon${k === ic ? ' is-on' : ''}" data-ic="${k}">${tile(k, LIST_ICONS[k].g, 44)}</button>`).join('')}</div></div>
      ${cur ? `<button type="button" class="btn btn--block btn--danger-soft" data-del>${icon('trash', 16)} Apagar a lista</button>` : ''}
    </form>`;
  const api = openSheet({
    className: 'psheet',
    html: html(),
    onMount: (a) => {
      const el = a.el, form = el.querySelector('form');
      el.querySelectorAll('[data-ic]').forEach((b) => (b.onclick = () => { ic = b.dataset.ic; el.querySelectorAll('[data-ic]').forEach((x) => x.classList.toggle('is-on', x === b)); }));
      const save = () => {
        const name = form.name.value.trim();
        if (!name) { form.name.focus(); return toast('Dê um nome para a lista'); }
        a.close();
        if (cur) { savePersonal({ ...personal.item(id), name: name.slice(0, 60), ic }); toast('Lista atualizada'); }
        else { const l = newList(name.slice(0, 60), ic); setTimeout(() => openList(l.id), 320); }
      };
      el.querySelector('[data-save]').onclick = save;
      form.onsubmit = () => { save(); return false; };
      const del = el.querySelector('[data-del]');
      if (del) del.onclick = async () => {
        if (!(await confirmDialog({ title: 'Apagar a lista?', text: cur.name, ok: 'Apagar', danger: true }))) return;
        const lt = removePersonal(id);
        a.close();
        document.querySelectorAll('.psheet').length && [...document.querySelectorAll('.sheet-wrap.is-open [data-close]')].forEach((x) => x.click());
        avisaApagado(lt, 'Lista apagada');
      };
      if (!cur) setTimeout(() => form.name.focus(), 300);
    },
  });
  return api;
}

/* apagar um item (do editor ou da tela do lembrete). Evento em conjunto: quem organizou cancela pra todos;
   o convidado só sai (conta como "não vou"). Devolve true se apagou. */
export async function apagaItem(it) {
  if (!it) return false;
  const copia = !!(it.junto && it.junto.owner && it.junto.owner !== store.user?.uid);
  const dono = !copia && (it.junto?.pessoas || []).some((p) => !p.eu && p.st !== 'nao');
  const text = copia ? `${it.title}\nVocê sai do evento e quem organizou fica sabendo.` : dono ? `${it.title}\nO evento é cancelado pra todo mundo que ia.` : it.title;
  if (!(await confirmDialog({ title: copia ? 'Sair e apagar?' : 'Apagar?', text, ok: 'Apagar', danger: true }))) return false;
  if (it.junto) (copia ? saiDa : cancela)(it);
  avisaApagado(removePersonal(it.id), 'Apagado');
  return true;
}

/* ---------- criar / editar anotação ---------- */
const FALA_QUANDO = /daqui|semana que vem|pr[óo]xima semana|(?:de|à|a|pela) (?:manh[ãa]|tarde|noite)|\bcedo\b|meio dia|meia[- ]noite|\d{1,2} de (?:jan|fev|mar|abr|mai|jun|jul|ago|set|out|nov|dez)|(?:às|as) (?:uma|duas|tr[eê]s|quatro|cinco|seis|sete|oito|nove|dez|onze|doze)\b/i;
export function openPersonalEditor(id = null, preset = {}) {
  const old = id ? personal.item(id) : null;
  if (old && old.kind === 'list') return openList(id);
  const d = old ? { ...old } : { title: preset.title || '', date: preset.date || todayKey(), time: preset.time || '', cat: preset.cat || 'lembrete', repeat: preset.cat === 'aniversario' ? 'yearly' : 'none', note: '', remind: 'auto', ...(fotoOk(preset.foto) ? { foto: preset.foto } : {}) };
  const api = openSheet({
    className: 'sheet--tall psheet',
    html: `${sheetHead(old ? 'Editar' : 'Anotar', { left: '<button class="btn-text" data-close>Cancelar</button>', right: '<button class="btn btn--primary btn--sm" data-save>Salvar</button>' })}
    <form class="form" onsubmit="return false">
      ${old ? '' : vozHtml()}
      ${old?.levar?.length ? `<div data-llista>${levarLista(old.levar)}</div>` : ''}
      ${old ? `<div class="abre" aria-hidden="true"><span class="abre__s">${sininho('feliz', { size: 122 })}</span></div>` : ajudanteHtml()}
      <div class="fgroup"><label class="flabel">Tipo</label><div class="pcats">
        ${Object.entries(CATS).map(([k, c]) => `<button type="button" class="pcat${d.cat === k ? ' is-on' : ''}" style="--pc:${c.color}" data-cat="${k}">${tile(c.ic, c.g, 30)}<span>${esc(c.label)}</span></button>`).join('')}
      </div></div>
      <div class="fgroup"><label class="flabel" for="p-title" data-title-label>${d.cat === 'aniversario' ? 'De quem?' : 'O quê?'}</label><div class="ptitlerow"><span data-tprev>${itemTile(d, 38)}</span><input id="p-title" class="input" name="title" value="${esc(d.title)}" placeholder="${d.cat === 'aniversario' ? 'Ex.: Aniversário da Maria' : 'Ex.: Fazer cabelo, pagar conta de luz…'}" maxlength="120" autocomplete="off"></div></div>
      <div class="pchips-live" data-chips aria-live="polite"></div>
      <div class="fgroup row2">
        <div><label class="flabel" for="p-date">Dia</label><input id="p-date" class="input" type="date" name="date" value="${d.date}"></div>
        <div><label class="flabel" for="p-time">Horário (opcional)</label><div class="pquando${d.time ? '' : ' is-vazio'}"><input id="p-time" class="input" type="time" name="time" value="${d.time || ''}" step="300"><span class="pquando__ph" aria-hidden="true">Sem horário</span></div></div>
      </div>
      <div class="fgroup row2">
        <div><label class="flabel" for="p-rep">Repetir</label><select id="p-rep" class="input" name="repeat">${Object.entries(REPEATS).map(([k, l]) => `<option value="${k}"${(d.repeat || 'none') === k ? ' selected' : ''}>${l}</option>`).join('')}</select></div>
        <div><label class="flabel" for="p-valor">Valor (opcional)</label><input id="p-valor" class="input" name="valor" inputmode="numeric" autocomplete="off" placeholder="R$ 0,00" value="${d.valor ? `R$ ${Number(d.valor).toLocaleString('pt-BR', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}` : ''}"></div>
        <div data-by ${d.cat === 'aniversario' ? '' : 'hidden'}><label class="flabel" for="p-year">Ano que nasceu</label><input id="p-year" class="input" type="number" inputmode="numeric" name="birthYear" value="${d.birthYear || ''}" placeholder="opcional" min="1900" max="2100"></div>
      </div>
      ${fichaHtml()}
      ${ingressoHtml(d.ingresso, !!d.ingresso || ehIngresso(d.title))}
      ${juntosHtml(d)}
      ${levarHtml()}
      ${fotoHtml(d.foto)}
      <div class="fgroup"><label class="flabel" for="p-note">Observação</label><textarea id="p-note" class="input" name="note" rows="3" placeholder="Endereço, telefone, o que levar, ideia de presente…" maxlength="500">${esc(d.note || '')}</textarea></div>
      <label class="list__row premind"><span><b>Me lembrar no celular</b><small>Aviso antes e na hora. Sem horário, entra no resumo das 8h.</small></span><input type="checkbox" class="switch" name="remind" ${d.remind !== 'none' ? 'checked' : ''}></label>
      ${old ? `<button type="button" class="btn btn--block btn--danger-soft" data-del>${icon('trash', 16)} Apagar</button>` : ''}
      <div class="form__spacer"></div>
    </form>`,
    onMount: (a) => {
      const ator = a.el.querySelector('.abre__s [data-snh]');
      let figurino = roupaDe(d);
      if (ator) {
        alive();
        if (figurino) veste(ator, roupa(figurino));
        vivo(ator, { gestos: ['pisca', 'olhaLados', 'sim'], cada: [3, 6] });
      }
      const el = a.el, form = el.querySelector('form');
      // o ícone muda enquanto a pessoa escreve (cabelo → secador, conta de luz → lâmpada…)
      let catPicked = !!old;
      const lb = old ? { reage() {} } : ajudante(el, form);
      const reage = (fn) => import('../reacoes.js').then((R) => lb.reage(fn(R))).catch(() => {});
      const pron = store.profile?.pronoun || personal.prefs.pronoun || '';
      const vIn = form.valor;
      if (vIn) vIn.addEventListener('input', () => { const dg = vIn.value.replace(/\D/g, '').replace(/^0+/, '').slice(0, 9); vIn.value = dg ? `R$ ${(Number(dg) / 100).toLocaleString('pt-BR', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}` : ''; });
      const levarDe = ligaLevar(el, form.title, d.levar || []);
      // perguntas próprias do tipo (cabelo, unha, massagem…), amigos que vão junto e, no cinema, busca do cinema + sessões
      const fx = ligaFicha(el, form.title, { inicial: d.ficha, cat: () => d.cat, pronome: pron, aoEscolher: ({ tipo, valor }) => reage((R) => R.reacaoEscolha({ tipo, valor, pronome: pron })) });
      const jt = ligaJuntos(el, d);
      const copiaJ = !!(d.junto && d.junto.owner && d.junto.owner !== store.user?.uid);
      if (copiaJ) ['title', 'date', 'time'].forEach((n) => { if (form[n]) { form[n].readOnly = true; form[n].classList.add('is-trava'); } });
      // horário vazio mostra "Sem horário" (o iPhone deixa o campo em branco)
      const marcaHora = () => form.time.closest('.pquando')?.classList.toggle('is-vazio', !form.time.value);
      ['input', 'change', 'blur'].forEach((ev) => form.time.addEventListener(ev, marcaHora));
      let cineP = null;
      const ligaC = () => { if (cineP || el.querySelector('[data-ingresso]')?.hidden) return; cineP = import('../cinemas.js').then((m) => { const c = m.ligaCinema(form.ing_local, el.querySelector('[data-cines]'), { cidInput: form.ing_cid, tidInput: form.ing_tid, sessoesBox: el.querySelector('[data-sessoes]'), filme: () => form.ing_filme.value.trim(), aoEscolher: (c) => reage((R) => R.reacaoCinema(c.rede, pron)), aoSessao: ({ data, h, sala }) => { if (copiaJ) return; form.date.value = data; form.time.value = h; marcaHora(); if (sala) form.ing_sala.value = sala; form.time.closest('.fgroup')?.classList.remove('is-pede'); toast(`Sessão marcada: ${fmtTime(h)}${sala ? ` · sala ${sala}` : ''}`); } }); c.atualizaSessoes(); return c; }).catch(() => null); };
      const ll = el.querySelector('[data-llista]');
      if (ll) ll.onclick = (e) => { const b = e.target.closest('[data-li]'); if (!b) return; const L = (d.levar || []).map((x, i) => (i === +b.dataset.li ? { ...x, ok: !x.ok } : x)); d.levar = L; savePersonal({ ...personal.item(old.id), levar: L }); ll.innerHTML = levarLista(L); if (L.every((x) => x.ok)) toast('Tudo na bolsa! 🎒'); };
      /* 4.0.2: o que foi dito ou escrito vira o lembrete certo sozinho ("amanhã recebo meu salário" → Receber meu salário, amanhã).
         A data só muda se a pessoa não escolheu o dia na mão. */
      let quandoNaMao = !!old;
      ['input', 'change'].forEach((ev) => { form.date.addEventListener(ev, (e) => { if (e.isTrusted) quandoNaMao = true; }); form.time.addEventListener(ev, (e) => { if (e.isTrusted) quandoNaMao = true; }); });
      const aplicaFrase = () => {
        const v = form.title.value.trim(); if (old || quandoNaMao || v.length < 3 || !(TEM_QUANDO.test(v) || FALA_QUANDO.test(v))) return null;
        const q = parseQuick(v); if (!q || !q.title) return null;
        form.title.value = q.title; form.date.value = q.date; if (q.time) form.time.value = q.time;
        if (form.repeat && q.repeat && q.repeat !== 'none') form.repeat.value = q.repeat;
        if (q.diaMes) form.dataset.diaMes = String(q.diaMes);
        if (form.valor && q.valor && !form.valor.value) form.valor.value = `R$ ${Number(q.valor).toLocaleString('pt-BR', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
        if (!catPicked && q.cat && q.cat !== d.cat) { d.cat = q.cat; el.querySelectorAll('[data-cat]').forEach((x) => x.classList.toggle('is-on', x.dataset.cat === q.cat)); }
        [form.title, form.date, form.time].forEach((i) => { i.dispatchEvent(new Event('input', { bubbles: true })); i.dispatchEvent(new Event('change', { bubbles: true })); });
        return q;
      };
      el.__aplicaFrase = aplicaFrase;
      // falou no microfone: entende, mostra o que entendeu e anota sozinho (um toque em qualquer lugar da janela segura)
      let espera = 0;
      const aoFalar = (txt, falado) => {
        const q = aplicaFrase();
        if (!falado) return;
        const rot = el.querySelector('[data-voz-rot]'), titulo = (q && q.title) || form.title.value.trim(); if (!titulo) return;
        const quando = `${dayLabel(form.date.value || todayKey()).split(' · ')[0].toLowerCase()}${form.time.value ? ' às ' + fmtTime(form.time.value) : ''}`;
        if (rot) rot.textContent = `Anotando: ${titulo}, ${quando}`;
        clearTimeout(espera);
        const segura = () => { clearTimeout(espera); if (rot) rot.textContent = 'Tudo bem, confira e toque em Salvar'; };
        el.addEventListener('pointerdown', segura, { once: true });
        espera = setTimeout(() => { el.removeEventListener('pointerdown', segura); el.querySelector('[data-save]')?.click(); }, 1600);
      };
      ligaVoz(el, form.title, () => { form.title.dispatchEvent(new Event('input', { bubbles: true })); }, { auto: !old && !!preset.voz, aoFim: old ? null : aoFalar });
      const chips = () => {
        const box = el.querySelector('[data-chips]'); if (!box) return;
        const c = CATS[d.cat] || CATS.lembrete, L = [];
        if (form.date.value) L.push(['calendar', dayLabel(form.date.value)]);
        if (form.time.value) L.push(['clock', fmtTime(form.time.value)]);
        if (form.remind && form.remind.checked) L.push(['bell', form.time.value ? 'Aviso antes e na hora' : 'Resumo das 8h']);
        L.push([c.ic, c.label]);
        const chave = L.map((x) => x.join('|')).join(';'); if (box.dataset.k === chave) return; box.dataset.k = chave;
        box.innerHTML = L.map(([ic, t], i) => `<span class="pchip-live" style="--i:${i}">${icon(ic, 13)}${esc(t)}</span>`).join('');
      };
      ['input', 'change'].forEach((ev) => form.addEventListener(ev, chips)); el.addEventListener('click', () => setTimeout(chips, 0)); chips();
      const prev = () => { const p = el.querySelector('[data-tprev]'); if (p) p.innerHTML = itemTile({ ...d, title: form.title.value }, 38); };
      let filmesOn = false;
      const ligaF = () => { if (filmesOn || el.querySelector('[data-ingresso]')?.hidden) return; filmesOn = true; import('../filmes.js').then((m) => m.ligaFilmes(el.querySelector('[data-filmes]'), form.ing_filme, (t) => { if (/^(cinema|filme)(:.*)?$/i.test(form.title.value.trim())) { form.title.value = `Cinema: ${t}`; form.title.dispatchEvent(new Event('input')); } if (!catPicked) el.querySelector('.pcat[data-cat="compromisso"]')?.click(); reage((R) => R.reacaoFilme(t, pron)); if (!form.time.value) form.time.closest('.fgroup')?.classList.add('is-pede'); cineP?.then((c) => c && c.atualizaSessoes()); }, { sel: el.querySelector('[data-fsel]'), posterInput: form.ing_poster, aoTom: (t) => {
        /* filho direto da folha: o topo e a alça ficam com a mesma cor (antes ficava uma faixa opaca no topo) */ const sh = el.closest('.sheet') || el; let v = sh.querySelector(':scope > .ing-tom'); if (!v) { v = document.createElement('div'); v.className = 'ing-tom'; v.setAttribute('aria-hidden', 'true'); sh.prepend(v); }
        if (t) { v.style.setProperty('--ta', t.acc.join(',')); v.style.setProperty('--tm', t.med.join(',')); requestAnimationFrame(() => v.classList.add('is-on')); } else v.classList.remove('is-on');
      } })); };
      ligaF(); ligaC();
      const modoIng = () => { const on = !el.querySelector('[data-ingresso]')?.hidden; el.closest('.sheet')?.classList.toggle('is-ing', on); el.classList.toggle('is-ing', on); };
      modoIng();
      el.querySelectorAll('[data-qtd]').forEach((b) => (b.onclick = () => {
        const box = el.querySelector('[data-seats]'), atuais = [...box.querySelectorAll('input')].map((x) => x.value);
        const n = Math.max(1, Math.min(10, atuais.length + Number(b.dataset.qtd)));
        box.innerHTML = assentos(n, atuais); el.querySelector('[data-qtdn]').textContent = n; el.querySelector('[data-seatl]').textContent = n > 1 ? 'Cadeiras' : 'Cadeira';
        if (Number(b.dataset.qtd) > 0) box.querySelectorAll('input')[n - 1]?.focus();
      }));
      form.title.addEventListener('input', () => { const ig = el.querySelector('[data-ingresso]'); if (ig && ehIngresso(form.title.value)) { ig.hidden = false; ligaF(); ligaC(); modoIng(); } });
      const atualizaFigurino = () => {
        if (!ator) return;
        const proximo = roupaDe({ title: form.title.value, ingresso: { filme: form.ing_filme?.value } });
        if (proximo === figurino) return;
        figurino = proximo;
        veste(ator, roupa(proximo));
      };
      form.ing_filme?.addEventListener('input', atualizaFigurino);
      form.title.addEventListener('input', () => {
        atualizaFigurino();
        if (!catPicked && d.cat !== 'aniversario' && !/^cinema\b/i.test(form.title.value.trim())) { const g = guessCat(form.title.value); if (g !== d.cat && g !== 'lembrete') { d.cat = g; el.querySelectorAll('[data-cat]').forEach((x) => x.classList.toggle('is-on', x.dataset.cat === g)); mostraTipo(); } }
        prev();
      });
      // o tipo escolhido sempre à vista na linha que rola de lado
      const mostraTipo = (suave = true) => { const b = el.querySelector('.pcat.is-on'), w = b?.parentElement; if (!b || !w) return; const x = b.offsetLeft - (w.clientWidth - b.offsetWidth) / 2; w.scrollTo({ left: Math.max(0, x), behavior: suave ? 'smooth' : 'auto' }); };
      requestAnimationFrame(() => mostraTipo(false));
      el.querySelectorAll('[data-cat]').forEach((b) => (b.onclick = () => {
        catPicked = true;
        d.cat = b.dataset.cat;
        el.querySelectorAll('[data-cat]').forEach((x) => x.classList.toggle('is-on', x === b));
        el.querySelector('[data-by]').hidden = d.cat !== 'aniversario';
        el.querySelector('[data-title-label]').textContent = d.cat === 'aniversario' ? 'De quem?' : 'O quê?';
        if (d.cat === 'aniversario' && form.repeat.value === 'none') form.repeat.value = 'yearly';
        fx.redetecta(); mostraTipo(); reage((R) => R.reacaoTipo(d.cat, pron));
        prev();
      }));
      el.querySelector('[data-save]').onclick = () => {
        aplicaFrase();
        const title = form.title.value.trim();
        if (!title) { form.title.focus(); return toast('Escreva o que é'); }
        const date = form.date.value || todayKey(), repeat = form.repeat.value, valor = numeroBR(form.valor.value);
        // mensal: guarda o dia pedido (29–31 caem no último dia dos meses menores); se mudou o dia na data, vale o novo
        const pedido = Number(form.dataset.diaMes) || Number(d.diaMes) || 0, ult = new Date(+date.slice(0, 4), +date.slice(5, 7), 0).getDate();
        const diaMes = repeat === 'monthly' ? (pedido && Math.min(pedido, ult) === +date.slice(8) ? pedido : +date.slice(8)) : 0;
        const { diaMes: _dm, valor: _v, ...resto } = d;
        const ok = savePersonal({ ...resto, title, date, time: form.time.value || null, repeat, ...(diaMes ? { diaMes } : {}), ...(valor > 0 ? { valor } : {}), note: form.note.value.trim(), ficha: fx.valor(), ...((() => { const g = { filme: form.ing_filme.value.trim(), poster: form.ing_filme.value.trim() ? form.ing_poster.value : '', local: form.ing_local.value.trim(), sala: form.ing_sala.value.trim(), cadeira: [...form.querySelectorAll('[name=ing_seat]')].map((x) => x.value.trim().toUpperCase()).filter(Boolean).join(', '), cadeiras: [...form.querySelectorAll('[name=ing_seat]')].map((x) => x.value.trim().toUpperCase()).filter(Boolean), qtd: form.querySelectorAll('[name=ing_seat]').length, codigo: form.ing_cod.value.trim(), cid: form.ing_local.value.trim() ? form.ing_cid.value : '', tid: form.ing_local.value.trim() ? form.ing_tid.value : '' }; return [g.filme, g.local, g.sala, g.cadeira, g.codigo].some(Boolean) || g.qtd > 1 ? { ingresso: g } : { ingresso: null }; })()), levar: levarDe().map((x) => ({ ...x, ok: !!(d.levar || []).find((y) => y.t === x.t)?.ok })), birthYear: +form.birthYear.value || null, remind: form.remind.checked ? 'auto' : 'none' });
        a.close();
        // tem valor: pergunta se desconta (ou soma) no Financeiro agora; uma vez por lembrete/dia
        if (ok && valor > 0 && !(old && Number(old.valor) === valor) && ok.cat !== 'pagar' && ok.cat !== 'receber') setTimeout(() => import('../financas.js').then((f) => f.perguntaSaldo({ k: `${ok.id}|${ok.date}`, tipo: 'out', valor, titulo: ok.title, feito: true })).catch(() => {}), 900);
        // amigos: manda o convite (ou atualiza dia/horário pra quem já aceitou)
        if (ok && !copiaJ && (jt.mudou() || (ok.junto && (!old || old.date !== ok.date || old.time !== ok.time || old.title !== ok.title)))) convida(ok, jt.escolhidos());
        if (ok) { if (!id) okFx({ title: 'Anotado!', sub: `${dayLabel(ok.date || todayKey())}${ok.time ? ' às ' + fmtTime(ok.time) : ''}`, item: ok }); else toast('Salvo ✓'); }
      };
      const del = el.querySelector('[data-del]');
      if (del) del.onclick = async () => { if (await apagaItem(old)) a.close(); };
      ligaFoto(el, d.foto, () => { delete d.foto; el.querySelector('[data-anexo]')?.remove(); toast('A foto sai quando você salvar'); });
      if (!old) setTimeout(() => form.title.focus(), 300);
    },
  });
  return api;
}

/* O essencial da casa na primeira tela: contas que vencem, remédios de hoje e o que foi combinado com outras pessoas.
   Tudo vem de dados que já existem; nada aqui grava nem muda nada. */
function essencialDaCasa(G, t) {
  let contas = '', rem = '', com = '';
  try {
    const atr = contasAtrasadas(), prox = contasProximas(3).filter((x) => x.tipo === 'out');
    const L = [...atr, ...prox].slice(0, 4);
    if (L.length) contas = `<section class="inicio-bloco"><h2>Contas</h2><button class="inicio-bloco__lista" data-action="financas">${L.map((x) => `<span class="inicio-linha${x.date < t ? ' is-atraso' : ''}"><b>${esc(x.title || 'Conta')}</b><small>${x.date < t ? 'atrasada' : x.date === t ? 'hoje' : esc(diaCurto(x.date))}</small><i>${esc(brl(x.valor))}</i></span>`).join('')}</button></section>`;
  } catch (e) { console.warn('contas', e); }
  try { rem = listaRemedios().length ? cartaoRemedios() : ''; } catch (e) { console.warn('remedios', e); }
  try {
    const todos = [...G.hoje, ...G.amanha, ...G.semana].filter((o) => comQuem(o.item));
    if (todos.length) com = `<section class="inicio-bloco"><h2>Combinado com outras pessoas</h2><div class="inicio-bloco__lista">${todos.slice(0, 4).map((o) => `<button class="inicio-linha" data-action="p-open" data-id="${esc(o.item.id)}" data-date="${esc(o.date)}"><b>${esc(o.item.title || 'Compromisso')}</b><small>com ${esc(comQuem(o.item))} · ${o.date === t ? 'hoje' : esc(diaCurto(o.date))}</small></button>`).join('')}</div></section>`;
  } catch (e) { console.warn('juntos', e); }
  return `${contas}${rem}${com}`;
}
