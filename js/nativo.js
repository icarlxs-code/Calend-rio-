/* Lembra dentro do app nativo (Capacitor, Google Play).
   No site nada disso roda: ehNativo() é falso e os plugins nem são baixados (import dinâmico,
   o esbuild cria arquivos separados). No app, os lembretes ficam agendados NO CELULAR
   (AlarmManager): tocam com o app fechado, sem internet e com o som do sininho. */

const B = () => (typeof window !== 'undefined' && window.__LEMBRA_NATIVO) || null;
export const ehNativo = () => {
  if (B()) return true;
  try { return !!(window.Capacitor && window.Capacitor.isNativePlatform && window.Capacitor.isNativePlatform()); } catch { return false; }
};
export const semCompras = () => !!(ehNativo() && B()?.semCompras === true);
export const semCiclo = () => !!(ehNativo() && B()?.semCiclo === true);

import { CANAIS, CANAL_ANTIGO, canalDe, separaAlarmes, origem, montaWidget, rotaDeLink } from './nativo-regras.js';
const CANAL = 'lembra-lembretes';
const MAX = 60; // o Android aguenta ~500 alarmes por app; ficamos bem abaixo
const LS_AGENDADOS = 'lembra.nativo.agendados';

/* Atenção: um plugin do Capacitor é um Proxy que responde a QUALQUER propriedade, inclusive "then".
   Por isso nunca devolvemos o plugin de uma função async (o await chamaria plugin.then e travaria):
   as funções abaixo devolvem o MÓDULO, e o plugin é lido na hora do uso. */
const mLN = () => import('@capacitor/local-notifications');
const mH = () => import('@capacitor/haptics');
const mP = () => import('@capacitor/preferences');
const mApp = () => import('@capacitor/app');
const mSplash = () => import('@capacitor/splash-screen');
const mShare = () => import('@capacitor/share');
const mFS = () => import('@capacitor/filesystem');
const mBar = () => import('@capacitor/status-bar');
const mCam = () => import('@capacitor/camera');
const mCont = () => import('@capacitor-community/contacts');
const mBrowser = () => import('@capacitor/browser');
const mCore = () => import('@capacitor/core');
const LN = async () => ({ L: (await mLN()).LocalNotifications });
/* ponte nativa do próprio Lembra (widget, ações de fora, alarme, cadeado, Play): mesmo cuidado com o Proxy */
let _lembra = null;
const LB = async () => { if (!_lembra) { const { registerPlugin } = await mCore(); _lembra = registerPlugin('Lembra'); } return { L: _lembra }; };
export async function nativa(metodo, args = {}) {
  if (!ehNativo()) return null;
  try { const { L } = await LB(); return await L[metodo](args); } catch (e) { console.warn('nativo', metodo, e?.message); return null; }
}

/* ids de texto → inteiro de 32 bits positivo (o Android exige int) */
export function idNum(s) {
  let h = 2166136261;
  for (const c of String(s)) { h ^= c.charCodeAt(0); h = Math.imul(h, 16777619); }
  return (h >>> 1) || 1;
}

/* ---------- permissão ---------- */
let _perm = 'default';
export const permissao = () => _perm; // 'granted' | 'denied' | 'default'
const traduz = (d) => (d === 'granted' ? 'granted' : d === 'denied' ? 'denied' : 'default');

export async function lePermissao() {
  if (!ehNativo()) return _perm;
  try { const { L } = await LN(); _perm = traduz((await L.checkPermissions()).display); } catch { /* ok */ }
  return _perm;
}
export async function pedePermissao({ semAviso = false } = {}) {
  if (!ehNativo()) return 'default';
  try {
    const { L } = await LN();
    _perm = traduz((await L.requestPermissions()).display);
    if (_perm === 'granted') { await criaCanal(); if (!semAviso) setTimeout(() => avisoAlarme({ forcar: true }).catch(() => {}), 1500); }
  } catch { /* ok */ }
  return _perm;
}
/* canais separados (a pessoa pode silenciar só "Novidades" nos ajustes do Android, por exemplo) */
let _canaisOk = false;
async function criaCanal() {
  try {
    const { L } = await LN();
    for (const c of CANAIS) await L.createChannel(c);
    _canaisOk = true;
  } catch { /* iOS não tem canal */ }
}
/* o canal antigo (um só para tudo) sai depois que tudo foi reagendado nos novos */
async function tiraCanalAntigo() {
  try { if (localStorage.getItem('lembra.nativo.canais.v2')) return; const { L } = await LN(); await L.deleteChannel({ id: CANAL_ANTIGO }); localStorage.setItem('lembra.nativo.canais.v2', '1'); } catch { /* ok */ }
}

/* ---------- agendamento ---------- */
const lerAgendados = () => { try { return JSON.parse(localStorage.getItem(LS_AGENDADOS) || '[]'); } catch { return []; } };
const gravaAgendados = (l) => { try { localStorage.setItem(LS_AGENDADOS, JSON.stringify(l)); } catch { /* ok */ } };
let _ultima = '';

const ACOES = 'lembra-lembrete';
const evDe = (i) => i.ev || (String(i.url || '').match(/#\/e\/([^/?#]+)/) || [])[1] || '';
async function registraAcoes() {
  try { const { L } = await LN(); await L.registerActionTypes({ types: [{ id: ACOES, actions: [{ id: 'feito', title: 'Concluir' }, { id: 'adiar', title: 'Adiar 10 min' }, { id: 'abrir', title: 'Abrir', foreground: true }] }] }); } catch { /* ok */ }
}
/* espera a agenda carregar (o app pode ter sido aberto agora pelo botão da notificação) */
async function achaEvento(id) {
  const { store } = await import('./store.js');
  for (let k = 0; k < 40; k++) { const ev = store.event?.(id); if (ev) return { store, ev }; await new Promise((r) => setTimeout(r, 500)); }
  return { store, ev: null };
}
async function acaoNotificacao(a) {
  const n = a?.notification || {}, ex = n.extra || {}, acao = a?.actionId;
  if (acao === 'adiar') {
    const { L } = await LN();
    await L.schedule({ notifications: [{ id: idNum(`adiado_${n.id}_${Date.now()}`), title: n.title, body: n.body, schedule: { at: new Date(Date.now() + 10 * 60e3), allowWhileIdle: true }, channelId: CANAL, sound: 'sininho.ogg', smallIcon: 'ic_stat_lembra', iconColor: '#FF6A1A', extra: ex, ...(ex.ev ? { actionTypeId: ACOES } : {}) }] });
    import('./components.js').then((c) => c.toast?.('Combinado: te lembro de novo em 10 minutos.')).catch(() => {});
    return;
  }
  if (acao === 'feito' && (ex.ev || ex.p)) { await conclui({ ev: ex.ev, p: ex.p, d: ex.d }); return; }
  if (ex.url) location.hash = ex.url.replace(/^\.?\/?/, '');
}

/** Concluir de fora do app (botão da notificação ou do alarme): trabalho ({ ev }) ou pessoal ({ p, d }) */
export async function conclui({ ev: evId, p, d } = {}) {
  if (!p && /^p:/.test(String(evId || ''))) { p = String(evId).slice(2); evId = ''; }
  let ok = false;
  if (p) {
    const P = await import('./personal.js');
    for (let k = 0; k < 40 && !P.personal.item(p); k++) await new Promise((r) => setTimeout(r, 500));
    const it = P.personal.item(p);
    if (it) { const dia = d || it.date; if (!P.doneOn(it, dia)) P.toggleDone(it, dia); ok = true; }
  } else if (evId) {
    const { store, ev } = await achaEvento(evId);
    if (ev && ev.status !== 'feito') await store.upsert('events', { ...ev, status: 'feito' });
    ok = !!ev;
  }
  if (ok) { vibra('sucesso'); try { window.dispatchEvent(new Event('lembra:done')); } catch { /* ok */ } }
  import('./components.js').then((c) => c.toast?.(ok ? 'Marcado como feito ✓' : 'Não achei esse compromisso.')).catch(() => {});
}

/* alarme em tela cheia na hora do compromisso (opcional, desligado de fábrica) */
const LS_ALARME = 'lembra.nativo.alarme';
export const alarmeLigado = () => { try { return localStorage.getItem(LS_ALARME) === '1'; } catch { return false; } };

/** itens no formato do buildSchedule(): { id, at, title, body, url? } */
export async function agendaLocais(itens) {
  if (!ehNativo()) return;
  if ((await lePermissao()) !== 'granted') return;
  const agora = Date.now();
  const todos = (itens || []).filter((i) => i && i.at > agora + 5e3).sort((a, b) => a.at - b.at);
  const { locais, alarmes } = separaAlarmes(todos, alarmeLigado());
  const lista = locais.slice(0, MAX);
  const sig = JSON.stringify([lista.map((i) => [i.id, i.at, i.title, i.body]), alarmes.map((a) => [a.id, a.at])]);
  if (sig === _ultima) return;
  if (!_canaisOk) await criaCanal();
  nativa('agendaAlarmes', { itens: alarmes });
  const { L } = await LN();
  const novos = lista.map((i) => idNum(i.id));
  // cancela só o que saiu da lista (o que fica é reagendado por cima, com o mesmo id)
  const sairam = lerAgendados().filter((id) => !novos.includes(id));
  try { if (sairam.length) await L.cancel({ notifications: sairam.map((id) => ({ id })) }); } catch { /* ok */ }
  if (lista.length) {
    await L.schedule({
      notifications: lista.map((i) => ({
        id: idNum(i.id), title: i.title || 'Lembra', body: i.body || '',
        schedule: { at: new Date(i.at), allowWhileIdle: true },
        channelId: canalDe(i), sound: canalDe(i) === 'lembra-novidades' ? undefined : 'sininho.ogg', smallIcon: 'ic_stat_lembra', iconColor: '#FF6A1A',
        extra: { url: i.url || (i.ev ? `#/e/${i.ev}` : ''), ev: evDe(i), ...origem(i) },
        ...(evDe(i) || origem(i).p ? { actionTypeId: ACOES } : {}),
      })),
    });
  }
  gravaAgendados(novos);
  _ultima = sig;
  tiraCanalAntigo();
}
export async function cancelaTodos() {
  if (!ehNativo()) return;
  try {
    const { L } = await LN();
    const p = await L.getPending();
    if (p.notifications?.length) await L.cancel({ notifications: p.notifications.map((n) => ({ id: n.id })) });
  } catch { /* ok */ }
  gravaAgendados([]); _ultima = '';
}
export async function testeAgora() {
  if (!ehNativo()) return { kind: 'unsupported' };
  if ((await pedePermissao()) !== 'granted') return { kind: 'denied' };
  const { L } = await LN(); await L.schedule({ notifications: [{ id: 7, title: 'Notificações ativadas ✓', body: 'É assim que os lembretes vão chegar.', schedule: { at: new Date(Date.now() + 3000), allowWhileIdle: true }, channelId: CANAL, sound: 'sininho.ogg', smallIcon: 'ic_stat_lembra', iconColor: '#FF6A1A' }] });
  return { kind: 'local' };
}
/** Android 14+: alarme exato vem negado para apps novos. abrir=true leva à tela do Android para liberar. */
export async function alarmeExato(abrir = false) {
  if (!ehNativo()) return 'granted';
  try {
    const { L } = await LN();
    const s = await L.checkExactNotificationSetting?.();
    if (s?.exact_alarm === 'granted' || !s) return 'granted';
    if (abrir) await L.changeExactNotificationSetting?.();
    return s.exact_alarm;
  } catch { return 'granted'; }
}

/* Reserva: se o Android negou os alarmes exatos, os lembretes podem atrasar alguns minutos.
   Mostra um aviso (no máximo 1 vez a cada 3 dias) com um botão que abre a tela "Alarmes e lembretes". */
const LS_AVISO_ALARME = 'lembra.nativo.avisoAlarme';
let _avisoAberto = false;
export async function avisoAlarme({ forcar = false } = {}) {
  if (!ehNativo() || _avisoAberto) return;
  if ((await lePermissao()) !== 'granted') return;
  if ((await alarmeExato(false)) === 'granted') return;
  try { if (!forcar && Date.now() - Number(localStorage.getItem(LS_AVISO_ALARME) || 0) < 3 * 86400e3) return; localStorage.setItem(LS_AVISO_ALARME, String(Date.now())); } catch { /* ok */ }
  const { openSheet } = await import('./components.js');
  _avisoAberto = true;
  const sh = openSheet({
    className: 'sheet--alarme',
    onClose: () => { _avisoAberto = false; },
    html: `<div style="padding:8px 4px 4px;text-align:center">
      <div style="font-size:40px;line-height:1">⏰</div>
      <h2 style="margin:10px 0 6px;font-size:20px">Lembretes no minuto certo</h2>
      <p style="margin:0 0 16px;opacity:.8">O Android está segurando os alarmes do Lembra, e os avisos podem chegar alguns minutos atrasados. Libere em <b>Alarmes e lembretes</b> e volte para o app.</p>
      <button class="btn btn--primary btn--block" data-liberar>Liberar agora</button>
      <button class="btn btn--ghost btn--block" data-close>Agora não</button></div>`,
  });
  sh.el.querySelector('[data-liberar]')?.addEventListener('click', async () => { sh.close(); await alarmeExato(true); });
}

/* ---------- vibração ---------- */
export async function vibra(tipo = 'leve') {
  if (!ehNativo()) return;
  try {
    const { Haptics, ImpactStyle, NotificationType } = await mH();
    if (tipo === 'sucesso') return Haptics.notification({ type: NotificationType.Success });
    return Haptics.impact({ style: tipo === 'forte' ? ImpactStyle.Heavy : tipo === 'medio' ? ImpactStyle.Medium : ImpactStyle.Light });
  } catch { /* ok */ }
}

/* ---------- preferências fora do WebView ---------- */
export async function guarda(chave, valor) { if (ehNativo()) try { const { Preferences } = await mP(); await Preferences.set({ key: chave, value: JSON.stringify(valor) }); } catch { /* ok */ } }
export async function le(chave) { if (!ehNativo()) return null; try { const { Preferences } = await mP(); const r = await Preferences.get({ key: chave }); return r.value == null ? null : JSON.parse(r.value); } catch { return null; } }

/* ---------- início ---------- */
let _iniciado = false;
export async function iniciar() {
  if (!ehNativo() || _iniciado) return;
  _iniciado = true;
  document.documentElement.classList.add('is-nativo');
  ponte();
  barraStatus();
  try { const m = await mCont(); if (window.Capacitor?.Plugins) window.Capacitor.Plugins.Contacts = m.Contacts; } catch { /* ok */ }
  // permissões: só na hora em que a função é usada (veja pedeNaHora); nada de pedir tudo ao abrir
  tiraSplashQuandoPintar();
  ligaFase2().catch((e) => console.warn('nativo fase 2', e?.message));
  await lePermissao();
  if (_perm === 'granted') { criaCanal(); setTimeout(() => avisoAlarme().catch(() => {}), 6000); }
  try {
    const { L } = await LN();
    await registraAcoes();
    L.addListener('localNotificationActionPerformed', (a) => { acaoNotificacao(a).catch(() => {}); });
  } catch { /* ok */ }
  try {
    const { App: A } = await mApp();
    A.addListener('backButton', () => { voltar(A).catch(() => {}); });
    window.__voltarNativo = () => voltar(A); // usado pelos testes automáticos
    // voltou para o app: refaz a lista de lembretes (o dia pode ter virado)
    A.addListener('pause', () => { try { window.dispatchEvent(new Event('lembra-pausa')); } catch { /* ok */ } });
    A.addListener('resume', async () => {
      try { window.dispatchEvent(new Event('lembra-volta')); } catch { /* ok */ }
      pegaAcoes(); escreveWidget(true); confereAtualizacao(); setTimeout(() => reportaTravamento().catch(() => {}), 9000);
      import('./notifier.js').then((n) => n.syncSchedule?.()).catch(() => {});
      // voltou da tela de alarmes: se liberou, reagenda já como exato
      if ((await alarmeExato(false)) === 'granted') { _ultima = ''; import('./notifier.js').then((n) => n.syncSchedule?.()).catch(() => {}); }
    });
  } catch { /* ok */ }
}

/* ---------- o que o navegador faz e o WebView do Android não faz ---------- */
const base64 = (blob) => new Promise((ok, erro) => { const r = new FileReader(); r.onload = () => ok(String(r.result).split(',')[1] || ''); r.onerror = erro; r.readAsDataURL(blob); });
const nomeSeguro = (n, i) => String(n || `arquivo-${i + 1}`).replace(/[^\w.\-() ]+/g, '_').slice(0, 80);
async function paraCache(arquivos) {
  const { Filesystem, Directory } = await mFS();
  const uris = [];
  for (const [i, f] of arquivos.entries()) {
    const r = await Filesystem.writeFile({ path: `compartilhar/${Date.now()}-${nomeSeguro(f.name, i)}`, data: await base64(f), directory: Directory.Cache, recursive: true });
    uris.push(r.uri);
  }
  return uris;
}
/** compartilha pela tela nativa do Android; cancelar vira AbortError, como no navegador */
export async function compartilhar(d = {}) {
  const { Share } = await mShare();
  try {
    const files = d.files?.length ? await paraCache([...d.files]) : undefined;
    await Share.share({ title: d.title, text: d.text, url: d.url, files, dialogTitle: d.title || 'Compartilhar' });
  } catch (e) {
    if (/cancel/i.test(String(e?.message || e))) throw new DOMException('Cancelado', 'AbortError');
    throw e;
  }
}
async function baixar(href, nome) {
  try { const blob = await (await fetch(href)).blob(); await compartilhar({ files: [new File([blob], nome || 'arquivo', { type: blob.type })], title: nome }); }
  catch (e) { if (e?.name !== 'AbortError') import('./components.js').then((c) => c.toast?.('Não consegui salvar o arquivo.')).catch(() => {}); }
}
const externo = (u) => { try { const x = new URL(u, location.href); return !/^https?:$/.test(x.protocol) || x.host !== location.host; } catch { return false; } };
function ponte() {
  try {
    Object.defineProperty(navigator, 'share', { configurable: true, value: compartilhar });
    Object.defineProperty(navigator, 'canShare', { configurable: true, value: () => true });
  } catch { /* ok */ }
  // <a download> com blob/data: o WebView ignora; vira "salvar/compartilhar" pela tela do Android
  const clique = HTMLAnchorElement.prototype.click;
  const trata = (a) => { const h = a.getAttribute('href') || ''; if (a.hasAttribute('download') && /^(blob|data):/.test(h)) { baixar(h, a.getAttribute('download')); return true; } return false; };
  HTMLAnchorElement.prototype.click = function () { if (!trata(this)) clique.call(this); };
  document.addEventListener('click', (e) => { const a = e.target?.closest?.('a[download]'); if (a && trata(a)) e.preventDefault(); }, true);
  // links de fora (WhatsApp, Instagram, música...) abrem no app certo ou no navegador do celular
  const abre = window.open; _abreOriginal = abre;
  window.open = function (u, ...r) {
    if (!u) return abre.call(window, u, ...r);
    if (externo(u)) { abreFora(u); return null; }
    const x = new URL(u, location.href);
    if (x.pathname !== location.pathname) { abrePagina(x.href); return null; }
    return abre.call(window, u, ...r);
  };
  // <a href> para fora do app: nunca troca a tela do app por um site
  document.addEventListener('click', (e) => {
    if (e.defaultPrevented || e.button) return;
    const a = e.target?.closest?.('a[href]');
    if (!a || a.hasAttribute('download')) return;
    const h = a.getAttribute('href') || '';
    if (!h || h[0] === '#' || /^javascript:/i.test(h)) return;
    if (externo(h)) { e.preventDefault(); abreFora(h); return; }
    const x = new URL(h, location.href);
    if (x.pathname !== location.pathname) { e.preventDefault(); abrePagina(x.href); }
  });
  teclado();
  videosSoVisiveis();
  puxaAtualiza();
  // toque com vibração leve nos botões principais
  let ult = 0;
  document.addEventListener('click', (e) => { const b = e.target?.closest?.('.btn, .tabbar__btn, [role="tab"], .fab, [data-done], .chk'); if (b && Date.now() - ult > 80) { ult = Date.now(); vibra('leve'); } }, true);
}
/* ---------- tela de ponta a ponta: ícones das barras do sistema acompanham a cor de cada tela ---------- */
const luz = (el) => {
  for (; el && el.nodeType === 1; el = el.parentElement) {
    const m = /rgba?\(([^)]+)\)/.exec(getComputedStyle(el).backgroundColor || '');
    if (!m) continue;
    const [r, g, b, a = 1] = m[1].split(',').map(Number);
    if (a > 0.55) return 0.2126 * r + 0.7152 * g + 0.0722 * b;
  }
  return null;
};
function temaEscuro() {
  const t = document.documentElement.dataset.theme;
  return t === 'dark' || (t !== 'light' && matchMedia('(prefers-color-scheme: dark)').matches);
}
async function barraStatus() {
  let SB, Estilo, ult = '';
  try { const c = await mCore(); SB = c.SystemBars; Estilo = c.SystemBarsStyle; } catch { /* ok */ }
  let SBar = null, SStyle = null;
  try { const m = await mBar(); SBar = m.StatusBar; SStyle = m.Style; } catch { /* ok */ }
  const escuroEm = (y) => { const l = luz(document.elementFromPoint(innerWidth / 2, y)); return l == null ? temaEscuro() : l < 128; };
  const pinta = () => {
    if (document.hidden) return;
    const cima = escuroEm(6), baixo = escuroEm(innerHeight - 4), k = `${cima}${baixo}`;
    if (k === ult) return;
    ult = k;
    const est = (e) => (e ? Estilo?.Dark || 'DARK' : Estilo?.Light || 'LIGHT');
    try { SB?.setStyle({ style: est(cima), bar: 'StatusBar' }).catch(() => {}); SB?.setStyle({ style: est(baixo), bar: 'NavigationBar' }).catch(() => {}); } catch { /* ok */ }
    try { SBar?.setStyle({ style: cima ? SStyle.Dark : SStyle.Light }).catch(() => {}); } catch { /* ok */ }
  };
  let pedido = 0;
  // fonte grande do celular em tela estreita: se o nome da aba não cabe na pílula, a barra fica só com ícones
  const cabeAbas = () => {
    const bar = document.querySelector('.tabbar'), b = bar?.querySelector('.tabbar__btn.is-on'), t = b?.querySelector('span');
    if (!bar || !t) return;
    bar.classList.remove('tabbar--icones');
    const rb = b.getBoundingClientRect(), rt = t.getBoundingClientRect();
    if (rt.width && (rt.right > rb.right + 1 || rt.left < rb.left - 1)) bar.classList.add('tabbar--icones');
  };
  const logo = () => { if (!pedido) pedido = requestAnimationFrame(() => { pedido = 0; pinta(); cabeAbas(); }); };
  addEventListener('resize', logo);
  pinta();
  new MutationObserver(logo).observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme', 'class', 'data-space'] });
  new MutationObserver(logo).observe(document.body, { childList: true });
  const sh = document.getElementById('sheets'); if (sh) new MutationObserver(logo).observe(sh, { childList: true, subtree: true, attributes: true, attributeFilter: ['class'] });
  matchMedia('(prefers-color-scheme: dark)').addEventListener?.('change', logo);
  addEventListener('hashchange', logo);
  document.addEventListener('click', () => { setTimeout(logo, 60); setTimeout(logo, 450); }, true);
  addEventListener('scroll', () => { clearTimeout(barraStatus._t); barraStatus._t = setTimeout(logo, 120); }, { passive: true });
  document.addEventListener('visibilitychange', () => { ult = ''; logo(); });
}

/* ---------- botão/gesto voltar: teclado → janela aberta → tela anterior → "toque de novo para sair" ---------- */
// ordem de preferência: "voltar um passo" (questionários em etapas) antes de "fechar"
const FECHAR = ['[data-volta]', '[data-voltar]', '[aria-label="Voltar"]', '[data-close]', '[data-fechar]', '[data-x]', '.x', '[aria-label="Fechar"]', '[aria-label="Fechar story"]'];
const botaoFechar = (cima) => { for (const sel of FECHAR) { const b = [...cima.querySelectorAll(sel)].filter(visivel)[0]; if (b) return b; } return null; };
const aberta = (el) => { if (!el.isConnected) return false; const cs = getComputedStyle(el); return cs.display !== 'none' && cs.visibility !== 'hidden' && +cs.opacity >= 0.05 && !/(^|\s)is-(sai|saindo|out|gone|fora)(\s|$)/.test(el.className); };
const IGNORA = new Set(['app', 'sheets', 'toast', 'natal-palco']);
function sobreposicoes() {
  const out = [], area = innerWidth * innerHeight;
  for (const el of [...document.body.children, ...document.documentElement.children]) {
    if (el === document.body || el === document.head || IGNORA.has(el.id) || /^(SCRIPT|STYLE|LINK|NOSCRIPT)$/.test(el.tagName) || el.classList.contains('natal-guirlanda') || el.classList.contains('intro')) continue;
    const cs = getComputedStyle(el);
    if (cs.display === 'none' || cs.visibility === 'hidden' || cs.pointerEvents === 'none' || +cs.opacity < 0.05 || (cs.position !== 'fixed' && cs.position !== 'absolute')) continue;
    const r = el.getBoundingClientRect();
    if (r.width * r.height >= area * 0.5) out.push(el);
  }
  return out;
}
const visivel = (b) => { const r = b.getBoundingClientRect(); return r.width > 0 && r.height > 0; };
let _saidaEm = 0;
async function voltar(A) {
  const C = await import('./components.js');
  // 1) janela (folha) aberta por cima
  try { const top = C.topSheet(); if (top) { window.__voltou = 'folha'; top.close(); return; } } catch { /* ok */ }
  // 2) telas cheias (planos, stories, mensagens, celebrações...)
  const sobre = [...document.querySelectorAll('.paywall [data-close], .nv [data-close], [role="dialog"] [data-close]')].filter(visivel).pop();
  if (sobre) { window.__voltou = 'tela:' + (sobre.closest('.paywall, .nv, [role="dialog"]')?.className || ''); sobre.click(); return; }
  const cima = sobreposicoes().pop();
  if (cima) {
    window.__voltou = 'cobre:' + cima.className;
    const b = botaoFechar(cima);
    if (b) { b.click(); return; }
    const ev = { key: 'Escape', code: 'Escape', keyCode: 27, bubbles: true, cancelable: true }; (cima.querySelector('[tabindex], input, textarea, button') || cima).dispatchEvent(new KeyboardEvent('keydown', ev)); document.dispatchEvent(new KeyboardEvent('keydown', ev)); window.dispatchEvent(new KeyboardEvent('keydown', ev));
    // tela obrigatória, sem botão de fechar (ex.: perguntas do primeiro passo): o voltar não pode ficar "morto";
    // vale o mesmo do início: avisa e, no segundo toque, sai do app
    await new Promise((ok) => setTimeout(ok, 250));
    if (!aberta(cima)) return;
    window.__voltou = 'obrigatoria:' + cima.className;
    return avisoSair(A, C);
  }
  // 3) rota (#/algo) → volta para o início
  if (location.hash && !/^#\/?$/.test(location.hash)) { history.replaceState(null, '', location.pathname + location.search); dispatchEvent(new HashChangeEvent('hashchange')); return; }
  // 4) aba anterior (ou o Hoje)
  if (window.__voltaAba && window.__voltaAba()) { window.__voltou = 'aba'; return; }
  // 5) no Hoje: segundo toque em até 2 s sai
  window.__voltou = 'aviso-sair';
  return avisoSair(A, C);
}
function avisoSair(A, C) {
  if (Date.now() - _saidaEm < 2000) { window.__voltou = 'sair'; _saidaEm = 0; A.exitApp(); return; }
  _saidaEm = Date.now();
  vibra('leve');
  C.toast('Toque de novo para sair', { ms: 2000 });
}

/* ---------- links: site → aba do navegador por cima do app (Custom Tabs); WhatsApp/telefone/e-mail/mapas → o app certo ---------- */
const APPS = /(^|\.)(wa\.me|whatsapp\.com|waze\.com|instagram\.com|youtube\.com|youtu\.be|spotify\.com|t\.me|telegram\.me|play\.google\.com|facebook\.com|tiktok\.com|maps\.app\.goo\.gl)$/i;
let _abreOriginal = null;
const nativoDeVerdade = () => { try { return !!window.Capacitor?.isNativePlatform?.(); } catch { return false; } };
const NOSSO_SITE = /^(www\.)?meulembra\.com\.br$/i;
const LOCAIS = /^\/(privacidade|termos|suporte|excluir-conta)\/?(index\.html)?$/;
/** para onde vai um link de fora: 'pagina' (dentro do app), 'aba' (Custom Tabs) ou 'app' (WhatsApp, telefone, mapas...) */
export function destinoLink(u) {
  let x; try { x = new URL(u, location.href); } catch { return null; }
  if (NOSSO_SITE.test(x.hostname) && LOCAIS.test(x.pathname)) return { tipo: 'pagina', url: new URL(x.pathname.replace(/^\//, '').replace(/index\.html$/, ''), location.href).href + x.hash };
  const mapa = /(^|\.)google\.[a-z.]+$/i.test(x.hostname) && /^\/maps/.test(x.pathname);
  if (/^https?:$/.test(x.protocol) && !APPS.test(x.hostname) && !mapa) return { tipo: 'aba', url: x.href };
  return { tipo: 'app', url: x.href };
}
if (typeof window !== 'undefined') window.__destinoLink = destinoLink;
function abreFora(u) {
  const d = destinoLink(u);
  if (!d) return;
  if (d.tipo === 'pagina') { abrePagina(d.url); return; } // páginas do nosso site que já vêm dentro do app: sem internet
  if (d.tipo === 'aba') {
    if (!nativoDeVerdade()) { (_abreOriginal || window.open).call(window, d.url, '_blank', 'noopener'); return; } // teste no navegador comum
    const cor = temaEscuro() ? '#121212' : '#FFFFFF';
    mBrowser().then((m) => m.Browser.open({ url: d.url, toolbarColor: cor })).catch(() => { location.href = d.url; });
    return;
  }
  location.href = d.url; // tel:, mailto:, whatsapp:, geo:, wa.me, mapas → o Android escolhe o app
}
/* página do próprio app (termos, privacidade, suporte) numa tela por cima, com voltar */
function abrePagina(url) {
  document.querySelector('.pgv')?.remove();
  const w = document.createElement('div');
  w.className = 'pgv'; w.setAttribute('role', 'dialog'); w.setAttribute('aria-modal', 'true');
  w.innerHTML = `<div class="pgv__bar"><button type="button" class="pgv__x" data-close aria-label="Voltar"><svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true"><path d="M15 5l-7 7 7 7" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg></button><b class="pgv__t">Carregando…</b></div><iframe class="pgv__f" title="Página"></iframe>`;
  const f = w.querySelector('iframe');
  f.addEventListener('load', () => {
    try {
      const d = f.contentDocument; w.querySelector('.pgv__t').textContent = (d.title || '').split(/[|·—-]/)[0].trim() || 'Lembra';
      // links dentro da página: os de fora vão para o navegador, os do app ficam aqui
      d.addEventListener('click', (e) => { const a = e.target.closest?.('a[href]'); if (!a) return; const h = a.getAttribute('href'); if (!h || h[0] === '#') return; e.preventDefault(); if (externo(new URL(h, f.contentWindow.location.href).href)) abreFora(new URL(h, f.contentWindow.location.href).href); else f.src = new URL(h, f.contentWindow.location.href).href; });
    } catch { /* ok */ }
  });
  f.src = url;
  w.querySelector('[data-close]').addEventListener('click', () => { w.classList.add('is-saindo'); setTimeout(() => w.remove(), 220); });
  document.body.appendChild(w);
}

/* ---------- vídeos (clima, celebrações) só tocam quando aparecem na tela ---------- */
function videosSoVisiveis() {
  if (!('IntersectionObserver' in window)) return;
  const vistos = new WeakSet();
  const io = new IntersectionObserver((es) => { for (const e of es) { const v = e.target; if (e.isIntersecting && !document.hidden) v.play?.().catch(() => {}); else v.pause?.(); } }, { threshold: 0.15 });
  const pega = (raiz) => { (raiz.matches?.('video[autoplay], video[loop]') ? [raiz] : [...(raiz.querySelectorAll?.('video[autoplay], video[loop]') || [])]).forEach((v) => { if (!vistos.has(v)) { vistos.add(v); io.observe(v); } }); };
  pega(document.body);
  new MutationObserver((ms) => { for (const m of ms) for (const n of m.addedNodes) if (n.nodeType === 1) pega(n); }).observe(document.body, { childList: true, subtree: true });
  document.addEventListener('visibilitychange', () => { if (document.hidden) document.querySelectorAll('video').forEach((v) => v.pause?.()); });
}

/* ---------- puxar para atualizar (no topo das abas) ---------- */
function puxaAtualiza() {
  const ind = document.createElement('div');
  ind.className = 'ptr'; ind.setAttribute('aria-hidden', 'true');
  ind.innerHTML = '<svg viewBox="0 0 24 24" width="22" height="22"><path d="M20 12a8 8 0 1 1-2.34-5.66M20 4v4h-4" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  document.body.appendChild(ind);
  const LIM = 72;
  let y0 = 0, x0 = 0, d = 0, ativo = false, girando = false;
  const pode = (t) => !girando && window.scrollY <= 0 && t.closest?.('#view') && !document.querySelector('.sheet-wrap.is-open, .pgv, .paywall, .ficha, .ob') && !t.closest('[data-swipe], .daystrip, input, textarea, canvas, .snh');
  addEventListener('touchstart', (e) => { const t = e.touches[0]; ativo = e.touches.length === 1 && pode(e.target); if (ativo) { y0 = t.clientY; x0 = t.clientX; d = 0; } }, { passive: true });
  addEventListener('touchmove', (e) => {
    if (!ativo) return;
    const t = e.touches[0], dy = t.clientY - y0, dx = Math.abs(t.clientX - x0);
    if (dy <= 0 || dx > dy || window.scrollY > 0) { if (d) solta(false); ativo = dy > -4; return; }
    d = Math.min(LIM * 1.6, dy * 0.5); ind.classList.add('is-arrastando');
    ind.style.transform = `translate3d(-50%, ${d}px, 0) rotate(${d * 4}deg)`; ind.style.opacity = String(Math.min(1, d / LIM));
    if (d >= LIM && !ind.classList.contains('is-pronto')) { ind.classList.add('is-pronto'); vibra('leve'); }
    if (d < LIM) ind.classList.remove('is-pronto');
  }, { passive: true });
  const solta = (vai) => {
    ativo = false; ind.classList.remove('is-pronto', 'is-arrastando');
    if (!vai) { d = 0; ind.style.transform = ''; ind.style.opacity = '0'; return; }
    girando = true; ind.classList.add('is-girando'); ind.style.transform = `translate3d(-50%, ${LIM * 0.8}px, 0)`;
    Promise.allSettled([
      import('./notifier.js').then((n) => n.syncSchedule?.()),
      new Promise((ok) => setTimeout(ok, 650)),
    ]).then(() => {
      try { window.__calRender && window.__calRender(); } catch { /* ok */ }
      window.dispatchEvent(new CustomEvent('lembra:atualizar'));
      girando = false; d = 0; ind.classList.remove('is-girando'); ind.style.transform = ''; ind.style.opacity = '0';
    });
  };
  addEventListener('touchend', () => { if (ativo || d) solta(d >= LIM); }, { passive: true });
  addEventListener('touchcancel', () => solta(false), { passive: true });
}

/* ---------- teclado: campo sobe acima do teclado e Enter vira "Próximo" / "Concluir" ---------- */
const CAMPOS = 'input:not([type=hidden]):not([type=checkbox]):not([type=radio]):not([type=file]):not([type=range]):not([disabled]), textarea:not([disabled]), select:not([disabled])';
function proximoCampo(el) {
  const caixa = el.closest('form, .sheet, .sheet-wrap, [role="dialog"], .ficha, #view') || document.body;
  const lista = [...caixa.querySelectorAll(CAMPOS)].filter(visivel);
  return lista[lista.indexOf(el) + 1] || null;
}
function teclado() {
  document.addEventListener('focusin', (e) => {
    const el = e.target;
    if (!el?.matches?.('input, textarea, [contenteditable="true"]')) return;
    if (el.tagName === 'INPUT' && !el.hasAttribute('enterkeyhint')) {
      const t = el.type;
      el.setAttribute('enterkeyhint', t === 'search' ? 'search' : el.closest('[data-chat], .chat, .privado, .msgbar') ? 'send' : proximoCampo(el) ? 'next' : 'done');
    }
    // espera o teclado abrir (a tela encolhe) e traz o campo para o meio
    setTimeout(() => { if (document.activeElement === el) el.scrollIntoView({ block: 'center', behavior: 'smooth' }); }, 320);
  });
  document.addEventListener('keydown', (e) => {
    const el = e.target;
    if (e.key !== 'Enter' || el?.tagName !== 'INPUT' || el.getAttribute('enterkeyhint') !== 'next' || e.defaultPrevented) return;
    const nx = proximoCampo(el);
    if (nx) { e.preventDefault(); nx.focus(); }
  });
}

/* ---------- primeira abertura: pede todas as permissões de uma vez, explicando cada uma ---------- */
const LS_PERMS = 'lembra.nativo.permissoes.v1';
const ITENS_PERM = [
  ['🔔', 'Notificações', 'para os lembretes tocarem na hora, mesmo com o app fechado'],
  ['📍', 'Localização', 'para o clima do dia e o "Perto de você"'],
  ['🎙️', 'Microfone', 'para mandar áudios nas mensagens (o Android pergunta na hora de gravar)'],
  ['📷', 'Câmera e fotos', 'para sua foto de perfil, stories e anexos'],
  ['👥', 'Contatos', 'para achar amigos que já usam o Lembra (só quando você pedir; os números são embaralhados no celular antes de sair dele)'],
  ['⏰', 'Alarmes e lembretes', 'para avisar no minuto exato'],
];
export async function pedeTudo() {
  await pedePermissao({ semAviso: true });
  await new Promise((ok) => { try { navigator.geolocation.getCurrentPosition(() => ok(), () => ok(), { timeout: 15000, maximumAge: 600000 }); } catch { ok(); } });
  try { const { Camera } = await mCam(); await Camera.requestPermissions({ permissions: ['camera', 'photos'] }); } catch { /* ok */ }
  try { const { Contacts } = await mCont(); await Contacts.requestPermissions(); } catch { /* ok */ }
  if (_perm === 'granted' && (await alarmeExato(false)) !== 'granted') await alarmeExato(true);
}
export async function boasVindasPermissoes({ forcar = false } = {}) {
  if (!ehNativo()) return;
  try { if (!forcar && localStorage.getItem(LS_PERMS)) return; localStorage.setItem(LS_PERMS, String(Date.now())); } catch { /* ok */ }
  const { openSheet } = await import('./components.js');
  const sh = openSheet({
    className: 'sheet--perms',
    html: `<div style="padding:6px 4px 4px">
      <h2 style="margin:4px 0 6px;font-size:21px;text-align:center">Vamos deixar tudo pronto</h2>
      <p style="margin:0 0 14px;opacity:.8;text-align:center">Para o Lembra funcionar por completo, ele precisa destas permissões. O Android vai perguntar uma por uma.</p>
      <div style="display:grid;gap:10px;margin-bottom:16px">${ITENS_PERM.map(([e, t, d]) => `<div style="display:flex;gap:12px;align-items:flex-start"><span style="font-size:24px;line-height:1.2">${e}</span><div><b>${t}</b><div style="opacity:.75;font-size:14px">${d}</div></div></div>`).join('')}</div>
      <button class="btn btn--primary btn--block" data-tudo>Permitir tudo</button>
      <button class="btn btn--ghost btn--block" data-close>Agora não</button>
      <p style="margin:10px 0 0;opacity:.6;font-size:12.5px;text-align:center">Você pode mudar isso quando quiser nas configurações do celular.</p></div>`,
  });
  sh.el.querySelector('[data-tudo]')?.addEventListener('click', async () => { sh.close(); await pedeTudo(); import('./notifier.js').then((n) => n.syncSchedule?.()).catch(() => {}); });
}

/* a splash nativa só sai quando há uma tela de verdade desenhada (Hoje, entrar, ficha, planos ou erro):
   nunca aparece tela branca nem "Carregando…" no meio */
function tiraSplashQuandoPintar() {
  let feito = false;
  const tira = async () => { if (feito) return; feito = true; obs.disconnect(); try { const { SplashScreen } = await mSplash(); await SplashScreen.hide({ fadeOutDuration: 180 }); } catch { /* ok */ } };
  const pronto = () => {
    if (window.__foto) return true; // a foto da última Hoje já está na tela (index.html tirou a splash)
    const v = document.getElementById('view');
    if (v && v.firstElementChild && v.textContent.trim().length > 10) return true;
    return !!document.querySelector('#app [data-login], .ficha, .paywall, #fix-btn, [data-retry], .ob');
  };
  const confere = () => { if (pronto()) requestAnimationFrame(() => requestAnimationFrame(tira)); };
  const obs = new MutationObserver(confere);
  obs.observe(document.documentElement, { childList: true, subtree: true });
  confere();
  setTimeout(tira, 4000);
}


/* ======================= Fase 2: integração com o Android ======================= */

/* travamento do Android na vez anterior: vai para o painel do dono (sem dados da agenda) */
async function reportaTravamento() {
  const r = await nativa('pegaTravamento');
  if (r?.msg) (await import('./errlog.js')).reportaNativo(r.msg);
}

/* ---------- ações que chegam de fora (atalhos, widget, Compartilhar, botões do alarme) ---------- */
let _pegando = false;
export async function pegaAcoes() {
  if (!ehNativo() || _pegando) return;
  _pegando = true;
  try {
    const r = await nativa('pegaAcoes');
    for (const a of r?.acoes || []) await trataAcao(a);
  } finally { _pegando = false; }
}
async function trataAcao(a = {}) {
  if (a.tipo === 'feito') return conclui({ ev: a.id, d: a.data });
  if (a.tipo === 'compartilhar') {
    const conv = window.Capacitor?.convertFileSrc || ((u) => u);
    const imagens = (a.arquivos || []).filter((f) => /^image\//.test(f.tipo || '')).map((f) => conv(`file://${f.caminho}`));
    return window.__lembraAcao?.({ tipo: 'compartilhar', texto: a.texto || '', assunto: a.assunto || '', imagens });
  }
  return window.__lembraAcao?.(a);
}

/* ---------- App Links: links do site abertos no app ---------- */
function abreLink(url) {
  if (!url || /^lembra-interno:/.test(url)) return;
  const h = rotaDeLink(url);
  if (h === null) { abreFora(url); return; }
  if (h === '#/') return;
  if (location.hash === h) window.__lembraAcao?.({ tipo: 'abrir', url: h });
  else location.hash = h;
}

/* ---------- widget "Hoje": grava alguns dias no aparelho (o widget lê sem internet) ---------- */
let _sigWidget = '', _tWidget = 0;
export function escreveWidget(agora = false) {
  if (!ehNativo()) return;
  clearTimeout(_tWidget);
  _tWidget = setTimeout(async () => {
    try {
      const [{ store }, P, { TYPES }, U, R, C] = await Promise.all([import('./store.js'), import('./personal.js'), import('./constants.js'), import('./utils.js'), import('../functions/remedio.js'), import('./cadeado.js')]);
      if (!store.ready) return;
      const t = U.todayKey(), dias = Array.from({ length: 7 }, (_, i) => U.addDays(t, i));
      const me = store.me, equipe = (store.team || []).length > 1;
      const evs = store.eventsBetween(dias[0], dias[6]).filter((e) => !equipe || !me || !(e.assignees || []).length || e.assignees.includes(me));
      const trabalho = evs.map((ev) => ({ ev: R.semNome(ev), cor: TYPES[ev.type]?.color, tipo: TYPES[ev.type]?.label }));
      const pessoal = P.personal.ready ? P.occurrences(dias[0], dias[6]).map((o) => {
        const rem = R.ehRemedio(o.item), saude = C.ligado() && o.item.cat === 'saude';
        return { ...o, cor: P.CATS[o.item.cat]?.color, discreto: rem || saude, rotulo: rem ? '💊 Seu remédio' : 'Um cuidado seu' };
      }) : [];
      const dados = montaWidget({ trabalho, pessoal, dias });
      const sig = JSON.stringify(dados.dias);
      if (sig === _sigWidget) return;
      _sigWidget = sig;
      await nativa('gravaWidget', { dados: JSON.stringify(dados) });
    } catch (e) { console.warn('widget', e?.message); }
  }, agora ? 300 : 1500);
}

/* ---------- vibração nos toques que importam: concluir, apagar, ligar/desligar ---------- */
let _ultVibra = 0;
function vibraUmaVez(tipo) { const n = Date.now(); if (n - _ultVibra < 160) return; _ultVibra = n; vibra(tipo); }
function ligaVibracao() {
  const CONCLUIR = '[data-action="toggle-done"], [data-action="p-done"], [data-feito]';
  const APAGAR = '[data-del], [data-delete], [data-apaga], [data-apagar], [data-remove], [data-del-entry], [data-action="del-note"], [data-action="memo-del"]';
  const ALTERNAR = '[data-action="space"], [data-action="switch-space"]';
  document.addEventListener('click', (e) => {
    const el = e.target?.closest?.(`${CONCLUIR}, ${APAGAR}, ${ALTERNAR}`);
    if (!el) return;
    vibraUmaVez(el.matches(CONCLUIR) ? 'sucesso' : el.matches(APAGAR) ? 'medio' : 'leve');
  }, true);
  document.addEventListener('change', (e) => { if (e.target?.matches?.('input[type="checkbox"], input[type="radio"]')) vibraUmaVez('leve'); }, true);
}

/* ---------- permissões na hora certa: explica antes; se negou, nada quebra e mostra como ligar ---------- */
const LS_PEDIU_AVISOS = 'lembra.nativo.pediuAvisos';
let _explicando = false;
/** chamado quando há lembretes para tocar e a permissão ainda não foi dada (no máx. 1 vez a cada 3 dias, se não foi a pessoa que pediu) */
export async function pedeNaHora({ forcar = false } = {}) {
  if (!ehNativo() || _explicando) return permissao();
  const p = await lePermissao();
  if (p === 'granted') return p;
  if (!forcar) {
    try { if (Date.now() - Number(localStorage.getItem(LS_PEDIU_AVISOS) || 0) < 3 * 86400e3) return p; } catch { /* ok */ }
    if (document.body.classList.contains('has-sheet') || document.hidden || document.querySelector('.ob, .ficha, .paywall, [data-login]')) return p;
  }
  try { localStorage.setItem(LS_PEDIU_AVISOS, String(Date.now())); } catch { /* ok */ }
  if (p === 'denied') { comoLigar('notificacoes'); return p; }
  const { openSheet } = await import('./components.js');
  _explicando = true;
  return new Promise((ok) => {
    const sh = openSheet({
      className: 'sheet--dialog sheet--perms',
      onClose: () => { _explicando = false; ok(permissao()); },
      html: `<div class="dialog" style="text-align:center">
        <div style="font-size:40px;line-height:1">🔔</div>
        <h3>Quer que eu te avise na hora?</h3>
        <p>Para os lembretes tocarem mesmo com o app fechado, o Android precisa da sua permissão. Só uso para os avisos que você criar.</p>
        <button class="btn btn--primary btn--block" data-sim>Ativar avisos</button>
        <button class="btn btn--ghost btn--block" data-close>Agora não</button></div>`,
    });
    sh.el.querySelector('[data-sim]')?.addEventListener('click', async () => {
      const r = await pedePermissao();
      sh.close();
      if (r === 'granted') { _ultima = ''; import('./notifier.js').then((n) => n.syncSchedule?.()).catch(() => {}); import('./components.js').then((c) => c.toast?.('Pronto: eu te aviso na hora 🔔')).catch(() => {}); }
      else comoLigar('notificacoes');
    });
  });
}
const COMO = {
  notificacoes: ['🔔', 'Avisos desligados', 'Sem a permissão, o Lembra continua funcionando, mas não toca na hora. Para ligar: Ajustes do Android → Apps → Lembra → Notificações.'],
  telaCheia: ['⏰', 'Alarme em tela cheia', 'Para o alarme aparecer por cima da tela bloqueada, libere "Notificações em tela cheia" para o Lembra nos ajustes do Android.'],
  app: ['⚙️', 'Permissão desligada', 'Você pode ligar quando quiser nos ajustes do Android → Apps → Lembra → Permissões.'],
};
export async function comoLigar(tipo = 'app') {
  const [e, t, d] = COMO[tipo] || COMO.app;
  const { openSheet } = await import('./components.js');
  const sh = openSheet({
    className: 'sheet--dialog',
    html: `<div class="dialog" style="text-align:center"><div style="font-size:36px;line-height:1">${e}</div><h3>${t}</h3><p>${d}</p>
      <button class="btn btn--primary btn--block" data-abre>Abrir os ajustes</button>
      <button class="btn btn--ghost btn--block" data-close>Agora não</button></div>`,
  });
  sh.el.querySelector('[data-abre]')?.addEventListener('click', () => { sh.close(); nativa('abreAjustes', { tipo }); });
}

/* ---------- opções nativas em Ajustes (alarme em tela cheia, cadeado) ---------- */
export async function mudaOpcao(nome, ligado, el) {
  if (nome === 'alarme') {
    try { localStorage.setItem(LS_ALARME, ligado ? '1' : '0'); } catch { /* ok */ }
    _ultima = '';
    if (ligado) {
      if ((await lePermissao()) !== 'granted' && (await pedeNaHora({ forcar: true })) !== 'granted') { el && (el.checked = false); try { localStorage.setItem(LS_ALARME, '0'); } catch { /* ok */ } return; }
      const st = await nativa('estadoAlarme');
      if (st && st.telaCheia === false) comoLigar('telaCheia');
      else import('./components.js').then((c) => c.toast?.('Ligado: na hora do compromisso o alarme aparece na tela inteira.')).catch(() => {});
    }
    import('./notifier.js').then((n) => n.syncSchedule?.()).catch(() => {});
    return;
  }
  if (nome === 'cadeado') {
    const C = await import('./cadeado.js');
    const ok = await C.liga(ligado);
    if (el) el.checked = C.ligado();
    if (ok) escreveWidget(true);
  }
}
export async function biometriaDisponivel() { return (await nativa('biometriaDisponivel')) || { disponivel: false }; }
export async function desbloqueia(titulo, subtitulo) { return (await nativa('desbloqueia', { titulo, subtitulo })) || { ok: false, semCadastro: true }; }

/* ---------- avaliação na Play: depois de bons momentos, nunca no meio de uma tarefa ---------- */
const LS_AVAL = 'lembra.nativo.avaliacao';
function ligaAvaliacao() {
  window.addEventListener('lembra:done', () => {
    try {
      const st = JSON.parse(localStorage.getItem(LS_AVAL) || '{}');
      st.n = (st.n || 0) + 1; st.desde ||= Date.now();
      localStorage.setItem(LS_AVAL, JSON.stringify(st));
      // 12 conclusões, pelo menos 4 dias de uso e no máx. uma vez a cada 120 dias (a Play ainda decide se mostra)
      if (st.n >= 12 && Date.now() - st.desde > 4 * 86400e3 && Date.now() - (st.pediu || 0) > 120 * 86400e3) {
        st.pediu = Date.now(); st.n = 0; localStorage.setItem(LS_AVAL, JSON.stringify(st));
        setTimeout(() => nativa('pedeAvaliacao'), 2500);
      }
    } catch { /* ok */ }
  });
}

/* ---------- atualização pela Play (flexível: baixa enquanto a pessoa usa) ---------- */
const LS_ATU = 'lembra.nativo.atualizacao';
export async function confereAtualizacao() {
  try { if (Date.now() - Number(localStorage.getItem(LS_ATU) || 0) < 12 * 3600e3) return; localStorage.setItem(LS_ATU, String(Date.now())); } catch { /* ok */ }
  const r = await nativa('confereAtualizacao');
  if (!r) return;
  const { toast } = await import('./components.js');
  if (r.baixada) return toast('Atualização pronta.', { action: 'Reiniciar', onAction: () => nativa('completaAtualizacao'), ms: 9000 });
  if (r.disponivel && r.flexivel) toast('Tem versão nova do Lembra.', { action: 'Atualizar', onAction: () => nativa('iniciaAtualizacao'), ms: 9000 });
}

/* ---------- avisos pela nuvem (FCM): só liga se o google-services.json estiver no app ---------- */
/* Avisos pela nuvem (FCM): só liga se o app tiver o google-services.json e a pessoa deixou os avisos.
   O token do aparelho vai para o servidor (o mesmo dos avisos do navegador), na conta que está aberta. */
const LS_FCM = 'lembra.fcm.token', LS_FCM_ENV = 'lembra.fcm.enviado';
async function mandaToken(t) {
  if (!t) return;
  try {
    const [{ store }, A] = await Promise.all([import('./store.js'), import('./avisos.js')]);
    for (let k = 0; k < 120 && !(store.ready && store.user); k++) await new Promise((r) => setTimeout(r, 1000));
    if (store.mode !== 'cloud' || !store.user || !A.server()) return;
    const marca = `${store.user.uid}|${t}`;
    if (localStorage.getItem(LS_FCM_ENV) === marca) return;
    await A.api('/fcm/registra', { id: `app-${idNum(t).toString(36)}`, token: t, prefs: A.getPrefs() });
    localStorage.setItem(LS_FCM_ENV, marca);
  } catch (e) { console.warn('fcm registro', e?.message); }
}
/* saiu da conta: o celular para de receber os avisos dela pela nuvem */
export async function tiraPushNuvem() {
  let t = ''; try { t = localStorage.getItem(LS_FCM) || ''; } catch { /* ok */ }
  try { localStorage.removeItem(LS_FCM_ENV); } catch { /* ok */ }
  if (!t) return;
  try { const A = await import('./avisos.js'); if (A.server()) await A.api('/unsubscribe', { fcm: t }); } catch { /* sem conta ou sem internet: o servidor tira quando o Google avisar */ }
}
async function ligaPushNuvem() {
  const fb = await nativa('temFirebase');
  if (!fb?.ok || permissao() !== 'granted') return;
  try {
    const { PushNotifications: PN } = await import('@capacitor/push-notifications');
    PN.addListener('registration', (t) => { try { localStorage.setItem(LS_FCM, t.value); } catch { /* ok */ } mandaToken(t.value); });
    PN.addListener('registrationError', (e) => console.warn('fcm', e?.error));
    PN.addListener('pushNotificationActionPerformed', (a) => { const u = a?.notification?.data?.url; if (u) window.__lembraAcao?.({ tipo: 'abrir', url: u }); });
    // com o app aberto o Android não mostra sozinho: mostra como os outros avisos do Lembra
    PN.addListener('pushNotificationReceived', async (n) => {
      try {
        const d = n?.data || {}, { L } = await LN(), canal = canalDe({ tag: d.tag });
        await L.schedule({ notifications: [{ id: idNum(`fcm_${d.tag || ''}_${Date.now()}`), title: n.title || 'Lembra', body: n.body || '', channelId: canal, sound: canal === 'lembra-novidades' ? undefined : 'sininho.ogg', smallIcon: 'ic_stat_lembra', iconColor: '#FF6A1A', extra: { url: d.url || '' } }] });
      } catch { /* ok */ }
    });
    await PN.register();
    // a conta pode ter mudado desde o último registro: confere de novo quando a conta estiver pronta
    let t = ''; try { t = localStorage.getItem(LS_FCM) || ''; } catch { /* ok */ }
    if (t) mandaToken(t);
  } catch (e) { console.warn('fcm', e?.message); }
}

async function ligaFase2() {
  ligaVibracao();
  ligaAvaliacao();
  try { const L = (await LB()).L; await L.addListener('acao', () => pegaAcoes()); await L.addListener('atualizacaoBaixada', () => import('./components.js').then((c) => c.toast?.('Atualização pronta.', { action: 'Reiniciar', onAction: () => nativa('completaAtualizacao'), ms: 12000 }))); } catch { /* ok */ }
  try {
    const { App: A } = await mApp();
    A.addListener('appUrlOpen', (d) => abreLink(d?.url));
    const l = await A.getLaunchUrl();
    if (l?.url) abreLink(l.url);
  } catch { /* ok */ }
  pegaAcoes();
  // widget e alarmes acompanham a agenda (trabalho e pessoal)
  try {
    const [{ store }, P] = await Promise.all([import('./store.js'), import('./personal.js')]);
    store.on(() => escreveWidget());
    P.personal.on(() => { escreveWidget(); import('./notifier.js').then((n) => n.syncSchedule?.()).catch(() => {}); });
    for (let k = 0; k < 60 && !store.ready; k++) await new Promise((r) => setTimeout(r, 500));
    escreveWidget(true);
  } catch { /* ok */ }
  setTimeout(() => ligaPushNuvem().catch(() => {}), 4000);
  setTimeout(() => confereAtualizacao().catch(() => {}), 20000);
}
