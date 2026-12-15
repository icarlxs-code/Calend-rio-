/* Versão de computador: o mesmo app, com menu lateral, busca em cima e calendário à direita.
   Aparece sozinha quando a tela é larga (computador/notebook, ≥ 1100 px); no celular nada muda,
   porque essas partes ficam escondidas pelo CSS. Os botões usam as mesmas ações do app. */
import { store } from './store.js';
import { personal } from './personal.js';
import { icon } from './icons.js';
import { esc, todayKey, fmtTime } from './utils.js';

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

/* chamado a cada render: atualiza o calendário e marca o item do menu da tela aberta */
export function pcAtualiza(p, aba) {
  const rail = document.querySelector('[data-pcrail]');
  if (rail) rail.innerHTML = calendario(p) + proximos(p);
  document.querySelectorAll('.pcnav__i').forEach((b) => b.classList.toggle('is-on', !!aba && b.dataset.tab === aba));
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
  document.addEventListener('click', (e) => {
    const t = e.target.closest?.('[data-pcmes], [data-pcdia], [data-pcir]');
    if (!t) { if (!e.target.closest?.('.pctop')) { const r = document.querySelector('[data-pcres]'); if (r) r.hidden = true; } return; }
    if (t.dataset.pcmes) {
      const [y, m] = (pc.mes || todayKey().slice(0, 7)).split('-').map(Number);
      const d = new Date(y, m - 1 + Number(t.dataset.pcmes), 1);
      pc.mes = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}`;
      const p = document.documentElement.dataset.space === 'personal';
      const rail = document.querySelector('[data-pcrail]'); if (rail) rail.innerHTML = calendario(p) + proximos(p);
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
