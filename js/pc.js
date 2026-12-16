/* Versão de computador: o mesmo app, com menu lateral, busca em cima e calendário à direita.
   Aparece sozinha quando a tela é larga (computador/notebook, ≥ 1100 px); no celular nada muda,
   porque essas partes ficam escondidas pelo CSS. Os botões usam as mesmas ações do app. */
import { store } from './store.js';
import { personal, occurrences } from './personal.js';
import { logo } from './components.js';
import { levelInfo, offensive } from './game.js';
import { proximos as finProximos, atrasadas as finAtrasadas, saldoAtual, brl, resumo as finResumo } from './financas.js';
import { boneco3d } from './cena.js';
import { icon } from './icons.js';
import { esc, todayKey, fmtTime, addDays } from './utils.js';
import { entraPagina, moveIndicador } from './pc-movimento.js';
import { arrumaPagina } from './pc-paginas.js';

const MESES = ['Janeiro', 'Fevereiro', 'Março', 'Abril', 'Maio', 'Junho', 'Julho', 'Agosto', 'Setembro', 'Outubro', 'Novembro', 'Dezembro'];
const norm = (t) => String(t || '').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '');
const pc = { mes: null }; // mês aberto no calendário da direita ('AAAA-MM')

/* destinos do menu e da busca: [rótulo, ícone, ação, dados extras, palavras] */
const MENU = (p) => (p ? [
  ['Início', 'heart', 'ptab', { tab: 'p-hoje' }, 'inicio hoje'],
  ['Agenda', 'calendar', 'ptab', { tab: 'p-agenda' }, 'calendario compromissos'],
  ['Organizar', 'grid', 'ptab', { tab: 'p-listas' }, 'listas ferramentas'],
  ['Notas', 'note', 'ptab', { tab: 'p-notas' }, 'anotacoes onde deixei'],
] : [
  ['Início', 'today', 'tab', { tab: 'hoje' }, 'inicio hoje atendimentos'],
  ['Calendário', 'calendar', 'tab', { tab: 'mes' }, 'mes agenda'],
  ['Clientes', 'users', 'tab', { tab: 'empresas' }, 'empresas clientes'],
]);
const MODULOS = (p) => [
  ['Finanças', 'lbFinancas', 'financas', {}, 'dinheiro contas saldo financeiro gastos'],
  ['Remédios', 'lbRemedio', 'remedios', {}, 'remedio dose comprimido'],
  ['Hábitos', 'lbHabito', 'habitos', {}, 'habito meta agua'],
  ...(p && !window.__LEMBRA_NATIVO?.semCiclo ? [['Meu ciclo', 'lbCiclo', 'ciclo', {}, 'ciclo menstruacao periodo saude']] : []),
];
const FIM = (p) => [
  ['Ajustes', 'settings', p ? 'ptab' : 'tab', { tab: p ? 'p-ajustes' : 'ajustes' }, 'configuracoes avisos tema backup conta'],
  ['Como funciona', 'sparkles', 'guide', {}, 'ajuda tutorial guia'],
];

const attrs = (acao, d) => `data-action="${acao}"${Object.entries(d).map(([k, v]) => ` data-${k}="${esc(v)}"`).join('')}`;
const item = ([t, ic, acao, d]) => `<button class="pcnav__i" ${attrs(acao, d)}>${icon(ic, 20)}<span>${t}</span></button>`;

export function pcHtml(p) {
  const me = store.member?.(store.me);
  const nome = esc(String(store.profile?.nickname || me?.name || '').split(' ')[0] || 'Você');
  return `
  <aside class="pcside" aria-label="Menu">
    <div class="pcside__logo"><img src="icons/icon-192.png" alt="" width="34" height="34"><b>Lembra</b></div>
    <div class="pcside__esp seg"><button class="seg__btn${p ? '' : ' is-on'}" data-action="space" data-space="work">${icon('briefcase', 15)} Trabalho</button><button class="seg__btn${p ? ' is-on' : ''}" data-action="space" data-space="personal">${icon('heart', 15)} Pessoal</button></div>
    <nav class="pcnav">${MENU(p).map(item).join('')}</nav>
    <p class="pcside__t">Módulos</p>
    <nav class="pcnav">${MODULOS(p).map(item).join('')}</nav>
    <div class="pcside__fim"><nav class="pcnav">${FIM(p).map(item).join('')}</nav>
      <button class="pcside__eu" data-action="profile"><span class="pcside__av">${icon('user', 18)}</span><span><b>${nome}</b><small>Perfil e conquistas</small></span>${icon('right', 16)}</button></div>
  </aside>
  <div class="pctop">
    <label class="pcbusca">${icon('search', 18)}<input type="search" data-pcbusca placeholder="Buscar no Lembra: remédio, cliente, compromisso…" autocomplete="off"><kbd>Ctrl K</kbd></label>
    <div class="pcbusca__res" data-pcres hidden></div>
    <button class="btn btn--primary pctop__novo" data-action="${p ? 'p-new' : 'new-event'}">${icon('plus', 18)} ${p ? 'Anotar' : 'Novo compromisso'}</button>
  </div>
  <aside class="pcrail" data-pcrail aria-label="Calendário e próximos"></aside>`;
}

/* compromissos (Trabalho ou Pessoal) a partir de uma data */
function eventos(p) {
  const lista = p ? personal.events : (store.state?.events || []);
  return lista.filter((e) => e && !e.deleted && !e.done && e.date).map((e) => ({ id: e.id, date: e.date, time: e.time || '', title: e.title || e.text || 'Compromisso' }));
}

function calendario(p) {
  const hoje = todayKey();
  const [y, m] = (pc.mes || hoje.slice(0, 7)).split('-').map(Number);
  const primeiro = new Date(y, m - 1, 1), dias = new Date(y, m, 0).getDate();
  const comEvento = new Set(eventos(p).map((e) => e.date));
  const cel = [];
  for (let i = 0; i < primeiro.getDay(); i++) cel.push('<span></span>');
  for (let d = 1; d <= dias; d++) {
    const k = `${y}-${String(m).padStart(2, '0')}-${String(d).padStart(2, '0')}`;
    cel.push(`<button class="pccal__d${k === hoje ? ' is-hoje' : ''}${comEvento.has(k) ? ' tem' : ''}" data-pcdia="${k}">${d}</button>`);
  }
  return `<section class="pccard pccal">
    <header><b>${MESES[m - 1]} ${y}</b><span><button class="iconbtn" data-pcmes="-1" aria-label="Mês anterior">${icon('left', 18)}</button><button class="iconbtn" data-pcmes="1" aria-label="Próximo mês">${icon('right', 18)}</button></span></header>
    <div class="pccal__g">${['D', 'S', 'T', 'Q', 'Q', 'S', 'S'].map((x) => `<i>${x}</i>`).join('')}${cel.join('')}</div>
  </section>`;
}

function proximos(p) {
  const hoje = todayKey();
  const fmtD = (k) => { const [y, mm, d] = k.split('-').map(Number); const dt = new Date(y, mm - 1, d); return k === hoje ? 'Hoje' : dt.toLocaleDateString('pt-BR', { weekday: 'short', day: 'numeric', month: 'short' }).replace('.', ''); };
  const prox = eventos(p).filter((e) => e.date >= hoje).sort((a, b) => (a.date + a.time).localeCompare(b.date + b.time)).slice(0, 6);
  return `<section class="pccard pcprox"><header><b>Próximos compromissos</b></header>
    ${prox.length ? prox.map((e) => `<button class="pcprox__i" data-pcdia="${e.date}"><span class="pcprox__ic">${icon('calendar', 16)}</span><span><b>${esc(e.title)}</b><small>${fmtD(e.date)}${e.time ? ` · ${fmtTime(e.time)}` : ''}</small></span></button>`).join('')
      : '<p class="pcprox__vazio">Nada marcado pelos próximos dias.</p>'}
    <button class="btn btn--soft pcprox__add" data-action="${p ? 'p-new' : 'new-event'}">${icon('plus', 16)} Adicionar compromisso</button>
  </section>`;
}


/* ---------- Painel do Início no computador ---------- */
const tenta = (f, d) => { try { return f(); } catch { return d; } };
const TILE = (t, ic, cor, acao, d = {}) => `<button class="pcrap__i" ${attrs(acao, d)}><span class="pcrap__ic" style="--c:${cor}">${icon(ic, 24)}</span><b>${t}</b></button>`;
const stat = (t, valor, sub, ic, cor, acao, d = {}, barra = null) => `<button class="pcstat" style="--c:${cor}" ${attrs(acao, d)}>
  <span class="pcstat__ic">${icon(ic, 20)}</span><span class="pcstat__tx"><small>${t}</small><b>${valor}${sub ? ` <em>${sub}</em>` : ''}</b>${barra != null ? `<i class="pcstat__bar"><i style="width:${Math.max(4, Math.round(barra * 100))}%"></i></i>` : ''}</span>${icon('right', 16)}</button>`;

function contasHtml() {
  const t = todayKey();
  const L = tenta(() => [...finAtrasadas(), ...finProximos(10).filter((x) => x.tipo === 'out')], []).slice(0, 5);
  const linha = (x) => `<button class="pclinha" data-action="financas"><span class="pclinha__ic" style="--c:${x.date < t ? '#E03131' : '#E8590C'}">${icon('lbFinancas', 18)}</span><span class="pclinha__tx"><b>${esc(x.title)}</b><small>${x.date === t ? 'Vence hoje' : x.date < t ? 'Atrasada' : `Vence ${x.date.split('-').reverse().slice(0, 2).join('/')}`}</small></span>${x.date < t ? '<i class="pctag pctag--late">Atrasada</i>' : ''}<strong>${brl(x.valor)}</strong></button>`;
  return `<section class="pccard pcbloco"><header><b>${icon('lbFinancas', 18)} Contas a pagar</b><button class="pclink" data-action="financas">Ver todas ${icon('right', 14)}</button></header>
    ${L.length ? L.map(linha).join('') : '<p class="pcvazio">Nenhuma conta vencendo nos próximos dias.</p>'}
    <button class="btn btn--soft pcbloco__add" data-action="financas">${icon('plus', 16)} Nova conta</button></section>`;
}
function clientesHtml() {
  const t = todayKey();
  const cs = (store.state?.companies || []).filter((c) => !c.deleted).slice(0, 5);
  const prox = (c) => (store.state.events || []).filter((e) => !e.deleted && e.companyId === c.id && e.date >= t).sort((a, b) => (a.date + (a.time || '')).localeCompare(b.date + (b.time || '')))[0];
  return `<section class="pccard pcbloco"><header><b>${icon('users', 18)} Clientes</b><button class="pclink" data-action="tab" data-tab="empresas">Ver todos ${icon('right', 14)}</button></header>
    ${cs.length ? cs.map((c) => { const e = prox(c); return `<button class="pclinha" data-action="open-company" data-id="${esc(c.id)}"><span class="pclinha__logo">${tenta(() => logo(c, 36, 10), '')}</span><span class="pclinha__tx"><b>${esc(c.name)}</b><small>${e ? `${e.date === t ? 'Hoje' : e.date.split('-').reverse().slice(0, 2).join('/')}${e.time ? ` · ${fmtTime(e.time)}` : ''} · ${esc(e.title || '')}` : 'Nada agendado'}</small></span>${icon('right', 16)}</button>`; }).join('')
      : '<p class="pcvazio">Cadastre seu primeiro cliente para organizar os atendimentos.</p>'}
    <button class="btn btn--soft pcbloco__add" data-action="new-company">${icon('plus', 16)} Novo cliente</button></section>`;
}
function notasHtml() {
  const m = (personal.memos || []).slice(0, 4);
  return `<section class="pccard pcbloco"><header><b>${icon('note', 18)} Notas</b><button class="pclink" data-action="ptab" data-tab="p-notas">Ver todas ${icon('right', 14)}</button></header>
    ${m.length ? m.map((x) => `<button class="pclinha" data-action="ptab" data-tab="p-notas"><span class="pclinha__ic" style="--c:#F59F00">${icon('note', 18)}</span><span class="pclinha__tx"><b>${esc(x.text.slice(0, 70))}</b><small>${esc((x.date || '').split('-').reverse().join('/'))}</small></span></button>`).join('')
      : '<p class="pcvazio">O que você fez ou onde deixou as coisas, com dia e hora.</p>'}
    <button class="btn btn--soft pcbloco__add" data-action="ptab" data-tab="p-notas">${icon('plus', 16)} Nova nota</button></section>`;
}

/* semana em barras: quantos compromissos em cada um dos próximos 7 dias (o de hoje em destaque, a parte feita mais escura) */
const WDS = ['Dom', 'Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb'];
function semanaHtml(p) {
  const t = todayKey(), dias = Array.from({ length: 7 }, (_, i) => addDays(t, i));
  const conta = {}; const feito = {};
  if (p) tenta(() => occurrences(t, addDays(t, 6)), []).forEach((o) => { conta[o.date] = (conta[o.date] || 0) + 1; if (o.done) feito[o.date] = (feito[o.date] || 0) + 1; });
  else (store.state?.events || []).filter((e) => !e.deleted && e.date >= t && e.date <= addDays(t, 6)).forEach((e) => { conta[e.date] = (conta[e.date] || 0) + 1; if (e.done || e.status === 'done') feito[e.date] = (feito[e.date] || 0) + 1; });
  const max = Math.max(1, ...dias.map((d) => conta[d] || 0)), total = dias.reduce((a, d) => a + (conta[d] || 0), 0);
  const cheio = dias.reduce((a, d) => ((conta[d] || 0) > (conta[a] || 0) ? d : a), dias[0]);
  return `<section class="pccard pcsem"><header><b>${icon('chart', 18)} Próximos 7 dias</b><small>${total} ${total === 1 ? 'compromisso' : 'compromissos'}${max > 1 ? ` · mais cheio: ${WDS[new Date(`${cheio}T12:00`).getDay()].toLowerCase()}` : ''}</small></header>
    <div class="pcsem__g">${dias.map((d) => { const n = conta[d] || 0, f = feito[d] || 0, dt = new Date(`${d}T12:00`);
      return `<button class="pcsem__d${d === t ? ' is-hoje' : ''}" data-pcdia="${d}" aria-label="${WDS[dt.getDay()]} ${dt.getDate()}: ${n} ${n === 1 ? 'compromisso' : 'compromissos'}">
        <span class="pcsem__n">${n || ''}</span><span class="pcsem__bar"><i style="--h:${n ? Math.max(10, Math.round((n / max) * 100)) : 4}%"><em style="--f:${n ? Math.round((f / n) * 100) : 0}%"></em></i></span>
        <small>${d === t ? 'Hoje' : WDS[dt.getDay()]}</small><b>${dt.getDate()}</b></button>`; }).join('')}</div></section>`;
}
/* dinheiro do mês: o mesmo cálculo do Financeiro (a receber, a pagar e quanto já foi pago) */
function dinheiroHtml() {
  const r = tenta(() => finResumo(), null), saldo = tenta(saldoAtual, null);
  if (!r || (!r.L.length && saldo == null)) return `<section class="pccard pcdin"><header><b>${icon('lbFinancas', 18)} Dinheiro do mês</b></header><p class="pcvazio">Informe seu saldo e suas contas para ver quanto sobra.</p><button class="btn btn--soft pcbloco__add" data-action="financas">${icon('plus', 16)} Abrir Financeiro</button></section>`;
  const pago = r.sai ? Math.round((r.pago / r.sai) * 100) : 0;
  return `<button class="pccard pcdin" data-action="financas"><header><b>${icon('lbFinancas', 18)} Dinheiro do mês</b>${icon('right', 16)}</header>
    ${saldo != null ? `<div class="pcdin__saldo"><small>Saldo nas contas</small><strong>${brl(saldo)}</strong></div>` : ''}
    <div class="pcdin__io"><span><small>A receber</small><b class="is-in">${brl(r.aReceber)}</b></span><span><small>A pagar</small><b class="is-out">${brl(r.aPagar)}</b></span></div>
    <div class="pcdin__bar" aria-label="${pago}% das contas do mês pagas"><i style="width:${pago}%"></i></div><small class="pcdin__leg">${pago}% das contas do mês já pagas</small></button>`;
}
export function pcPainel(p) {
  const t = todayKey(), agora = new Date();
  const me = store.member?.(store.me);
  const nome = esc(String(store.profile?.nickname || me?.name || '').split(' ')[0] || '');
  const h = agora.getHours(), oi = h < 5 ? 'Boa noite' : h < 12 ? 'Bom dia' : h < 18 ? 'Boa tarde' : 'Boa noite';
  const data = agora.toLocaleDateString('pt-BR', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' });
  const L = tenta(levelInfo, null), o = tenta(offensive, { days: 0 });
  let hoje = 0, feitos = 0, semana = 0;
  if (p) {
    const occ = tenta(() => occurrences(t, addDays(t, 6)), []);
    hoje = occ.filter((x) => x.date === t).length; feitos = occ.filter((x) => x.date === t && x.done).length; semana = occ.length;
  } else {
    const ev = (store.state?.events || []).filter((e) => !e.deleted && e.date >= t && e.date <= addDays(t, 6));
    hoje = ev.filter((e) => e.date === t).length; feitos = ev.filter((e) => e.date === t && (e.done || e.status === 'done')).length; semana = ev.length;
  }
  const saldo = tenta(saldoAtual, null);
  const stats = [
    saldo != null ? stat('Saldo nas contas', brl(saldo), '', 'lbFinancas', '#17A35C', 'financas')
      : stat('Hoje', `${hoje}`, hoje === 1 ? 'item' : 'itens', 'today', '#E8590C', p ? 'ptab' : 'tab', { tab: p ? 'p-agenda' : 'hoje' }),
    saldo != null ? stat('Hoje', `${feitos} de ${hoje}`, 'feitos', 'today', '#E8590C', p ? 'ptab' : 'tab', { tab: p ? 'p-agenda' : 'hoje' }, hoje ? feitos / hoje : 0)
      : stat('Esta semana', `${semana}`, semana === 1 ? 'item' : 'itens', 'calendar', '#1C7ED6', p ? 'ptab' : 'tab', { tab: p ? 'p-agenda' : 'mes' }),
    stat('Sequência', `${o.days || 0}`, (o.days || 0) === 1 ? 'dia' : 'dias', 'flame', '#F76707', 'profile'),
    stat('Nível', `${L?.level ?? 1}`, '', 'crown', '#7048E8', 'profile', {}, L ? L.pct : 0),
  ];
  const rapido = p ? [
    ...(window.__LEMBRA_NATIVO?.semCiclo ? [] : [['Meu ciclo', 'lbCiclo', '#D6336C', 'ciclo']]),
    ['Remédios', 'lbRemedio', '#1C7ED6', 'remedios'], ['Hábitos', 'lbHabito', '#F76707', 'habitos'], ['Finanças', 'lbFinancas', '#2B8A3E', 'financas'],
    ['Notas', 'note', '#F59F00', 'ptab', { tab: 'p-notas' }], ['Listas', 'grid', '#7048E8', 'ptab', { tab: 'p-listas' }], ['Agenda', 'calendar', '#0B7285', 'ptab', { tab: 'p-agenda' }],
  ] : [
    ['Calendário', 'calendar', '#1C7ED6', 'tab', { tab: 'mes' }], ['Clientes', 'users', '#7048E8', 'tab', { tab: 'empresas' }], ['Financeiro', 'lbFinancas', '#2B8A3E', 'financas'],
    ['Remédios', 'lbRemedio', '#0B7285', 'remedios'], ['Hábitos', 'lbHabito', '#F76707', 'habitos'], ['Perfil', 'crown', '#D6336C', 'profile'], ['Ajustes', 'settings', '#495057', 'tab', { tab: 'ajustes' }],
  ];
  return `<section class="pcpainel" aria-label="Resumo do dia">
    <div class="pcola"><div class="pcola__tx"><p>${data.charAt(0).toUpperCase() + data.slice(1)}</p><h1>${oi}${nome ? `, <span>${nome}</span>` : ''}</h1><small>${p ? 'Aqui está o resumo do seu dia pessoal.' : 'Aqui está o resumo do seu dia de trabalho.'}</small></div>
      <div class="pcola__snh">${boneco3d('acena', 150)}</div></div>
    <div class="pcstats">${stats.join('')}</div>
    <section class="pccard pcrap"><header><b>Acesso rápido</b></header><div class="pcrap__g">${rapido.map(([t2, ic, c, a, d]) => TILE(t2, ic, c, a, d)).join('')}</div></section>
    <div class="pcgraf">${semanaHtml(p)}${dinheiroHtml()}</div>
    <div class="pcduas">${p ? notasHtml() : clientesHtml()}${contasHtml()}</div>
    <h2 class="pcsub">${p ? 'Sua agenda' : 'Agenda de hoje'}</h2>
  </section>`;
}

/* clima atual no topo da coluna da direita (só no computador); se o clima falhar, a coluna segue sem ele */
let climaOuve = false;
function climaNoCanto(rail) {
  import('./clima/cartao.js').then((C) => {
    if (!rail.isConnected) return;
    const html = C.mini(); if (!html) return;
    const box = document.createElement('div'); box.className = 'pcrail__clima'; box.innerHTML = html;
    rail.querySelector('.pcrail__clima')?.remove(); rail.prepend(box); C.ligaMini(box);
    if (!climaOuve) { climaOuve = true; window.addEventListener('lembra:clima', () => { const r = document.querySelector('[data-pcrail]'); if (r) climaNoCanto(r); }); }
  }).catch(() => {});
}

/* chamado a cada render: atualiza o calendário e marca o item do menu da tela aberta */
/* menu lateral: com uma página de módulo aberta (Finanças, Remédios, Hábitos, Meu ciclo) ela fica marcada; senão, a aba */
function marcaMenu() {
  const pag = [...document.querySelectorAll('#sheets .sheet-wrap--pagina')].filter((w) => !w.dataset.fechando).pop()?.dataset.pagina;
  document.documentElement.classList.toggle('pc-pagina', !!pag);
  document.querySelectorAll('.pcnav__i').forEach((b) => b.classList.toggle('is-on', pag ? b.dataset.action === pag : !!pc.aba && b.dataset.tab === pc.aba));
  tenta(moveIndicador);
}
export function pcAtualiza(p, aba) {
  const rail = document.querySelector('[data-pcrail]');
  if (rail) rail.innerHTML = (aba === 'mes' || aba === 'p-agenda' ? '' : calendario(p)) + proximos(p); // na tela de calendário não repete o mesmo mês do lado
  if (rail) climaNoCanto(rail);
  pc.aba = aba;
  marcaMenu();
  // painel do Início: só no computador e só na aba Início
  const view = document.getElementById('view'); if (!view) return;
  queueMicrotask(() => tenta(() => entraPagina(view, `${p ? 'p' : 'w'}:${aba}`)));
  const inicio = aba === 'hoje' || aba === 'p-hoje';
  const larga = typeof matchMedia === 'function' && matchMedia('(min-width: 1100px)').matches;
  view.classList.toggle('is-pcinicio', inicio && larga);
  const velho = view.querySelector(':scope > .pcpainel');
  if (!inicio || !larga) { velho?.remove(); return; }
  const novo = document.createElement('div'); novo.innerHTML = tenta(() => pcPainel(p), '');
  const el = novo.firstElementChild; if (!el) return;
  if (velho) velho.replaceWith(el); else view.prepend(el);
}
if (typeof window !== 'undefined' && typeof matchMedia === 'function') {
  // trocou o tamanho da janela (celular ↔ computador): redesenha o painel
  matchMedia('(min-width: 1100px)').addEventListener?.('change', () => { const p = document.documentElement.dataset.space === 'personal'; const on = document.querySelector('.pcnav__i.is-on'); pcAtualiza(p, on?.dataset.tab || (p ? 'p-hoje' : 'hoje')); });
}

/* dispara uma ação do app como se o botão dela tivesse sido tocado */
function aciona(acao, d = {}) {
  const b = document.createElement('button'); b.hidden = true; b.dataset.action = acao;
  Object.entries(d).forEach(([k, v]) => { b.dataset[k] = v; });
  document.getElementById('app').append(b); b.click(); b.remove();
}

function resultados(q) {
  const p = document.documentElement.dataset.space === 'personal';
  const n = norm(q.trim()); if (!n) return [];
  const destinos = [...MENU(p), ...MODULOS(p), ...FIM(p)].filter(([t, , , , k]) => norm(`${t} ${k}`).includes(n)).map(([t, ic, acao, d]) => ({ t, ic, acao, d, s: 'Abrir' }));
  const evs = eventos(p).filter((e) => norm(e.title).includes(n)).sort((a, b) => b.date.localeCompare(a.date)).slice(0, 6)
    .map((e) => ({ t: e.title, ic: 'calendar', dia: e.date, s: e.date.split('-').reverse().join('/') }));
  return [...destinos, ...evs].slice(0, 9);
}

function abreDia(k) {
  const p = document.documentElement.dataset.space === 'personal';
  if (p) { aciona('ptab', { tab: 'p-agenda' }); return; }
  aciona('tab', { tab: 'hoje' }); aciona('set-date', { k });
}

if (typeof document !== 'undefined') {
  /* páginas de módulo: trocar pelo menu fecha a página aberta (como trocar de aba) e o menu acompanha */
  document.addEventListener('click', (e) => {
    const nav = e.target.closest?.('.pcnav__i, .pcside__eu, .pcside__esp button, .pcbusca__i');
    if (!nav) return;
    document.querySelectorAll('#sheets .sheet-wrap--pagina').forEach((w) => { if (w.dataset.pagina !== nav.dataset.action) { w.dataset.fechando = '1'; w.querySelector('.sheet-backdrop')?.click(); } });
  }, true);
  const liga = () => { const sh = document.getElementById('sheets'); if (!sh) return setTimeout(liga, 300); new MutationObserver(() => { document.querySelectorAll('#sheets .sheet-wrap--pagina:not(.is-open)').forEach((w) => { if (w.dataset.aberta) w.dataset.fechando = '1'; }); document.querySelectorAll('#sheets .sheet-wrap--pagina').forEach((w) => { if (w.classList.contains('is-open')) w.dataset.aberta = '1'; if (!w.dataset.fechando) arrumaPagina(w); }); marcaMenu(); }).observe(sh, { childList: true, subtree: true, attributes: true, attributeFilter: ['class'] }); };
  liga();
  document.addEventListener('click', (e) => {
    const t = e.target.closest?.('[data-pcmes], [data-pcdia], [data-pcir]');
    if (!t) { if (!e.target.closest?.('.pctop')) { const r = document.querySelector('[data-pcres]'); if (r) r.hidden = true; } return; }
    if (t.dataset.pcmes) {
      const [y, m] = (pc.mes || todayKey().slice(0, 7)).split('-').map(Number);
      const d = new Date(y, m - 1 + Number(t.dataset.pcmes), 1);
      pc.mes = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}`;
      const p = document.documentElement.dataset.space === 'personal';
      const rail = document.querySelector('[data-pcrail]'); if (rail) { rail.innerHTML = calendario(p) + proximos(p); climaNoCanto(rail); }
    } else if (t.dataset.pcdia) abreDia(t.dataset.pcdia);
    else if (t.dataset.pcir) {
      const r = JSON.parse(t.dataset.pcir);
      document.querySelector('[data-pcres]').hidden = true; document.querySelector('[data-pcbusca]').value = '';
      if (r.dia) abreDia(r.dia); else aciona(r.acao, r.d);
    }
  });
  document.addEventListener('input', (e) => {
    if (!e.target.matches?.('[data-pcbusca]')) return;
    const box = document.querySelector('[data-pcres]'), res = resultados(e.target.value);
    box.hidden = !e.target.value.trim();
    box.innerHTML = res.length ? res.map((r) => `<button class="pcbusca__i" data-pcir='${esc(JSON.stringify({ acao: r.acao, d: r.d, dia: r.dia }))}'>${icon(r.ic, 18)}<span><b>${esc(r.t)}</b><small>${esc(r.s)}</small></span></button>`).join('')
      : '<p class="pcbusca__nada">Nada encontrado com esse nome.</p>';
  });
  document.addEventListener('keydown', (e) => {
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') { const i = document.querySelector('[data-pcbusca]'); if (i && i.offsetParent) { e.preventDefault(); i.focus(); } }
    if (e.key === 'Enter' && e.target.matches?.('[data-pcbusca]')) { const f = document.querySelector('.pcbusca__i'); if (f) { e.preventDefault(); f.click(); } }
  });
}
