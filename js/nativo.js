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

const CANAL = 'lembra-sininho';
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
const LN = async () => ({ L: (await mLN()).LocalNotifications });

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
async function criaCanal() {
  try {
    const { L } = await LN(); await L.createChannel({ id: CANAL, name: 'Lembretes', description: 'Lembretes e avisos do Lembra', importance: 4, sound: 'sininho.ogg', vibration: true, visibility: 1, lights: true, lightColor: '#FF6A1A' });
  } catch { /* iOS não tem canal */ }
}

/* ---------- agendamento ---------- */
const lerAgendados = () => { try { return JSON.parse(localStorage.getItem(LS_AGENDADOS) || '[]'); } catch { return []; } };
const gravaAgendados = (l) => { try { localStorage.setItem(LS_AGENDADOS, JSON.stringify(l)); } catch { /* ok */ } };
let _ultima = '';

const ACOES = 'lembra-lembrete';
const evDe = (i) => i.ev || (String(i.url || '').match(/#\/e\/([^/?#]+)/) || [])[1] || '';
async function registraAcoes() {
  try { const { L } = await LN(); await L.registerActionTypes({ types: [{ id: ACOES, actions: [{ id: 'feito', title: 'Feito ✓' }, { id: 'adiar', title: 'Adiar 10 min' }] }] }); } catch { /* ok */ }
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
  if (acao === 'feito' && ex.ev) {
    const { store, ev } = await achaEvento(ex.ev);
    if (ev && ev.status !== 'feito') { await store.upsert('events', { ...ev, status: 'feito' }); vibra('sucesso'); }
    import('./components.js').then((c) => c.toast?.(ev ? 'Marcado como feito ✓' : 'Não achei esse compromisso.')).catch(() => {});
    return;
  }
  if (ex.url) location.hash = ex.url.replace(/^\.?\/?/, '');
}

/** itens no formato do buildSchedule(): { id, at, title, body, url? } */
export async function agendaLocais(itens) {
  if (!ehNativo()) return;
  if ((await lePermissao()) !== 'granted') return;
  const agora = Date.now();
  const lista = (itens || []).filter((i) => i && i.at > agora + 5e3).sort((a, b) => a.at - b.at).slice(0, MAX);
  const sig = JSON.stringify(lista.map((i) => [i.id, i.at, i.title, i.body]));
  if (sig === _ultima) return;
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
        channelId: CANAL, sound: 'sininho.ogg', smallIcon: 'ic_stat_lembra', iconColor: '#FF6A1A',
        extra: { url: i.url || (i.ev ? `#/e/${i.ev}` : ''), ev: evDe(i) },
        ...(evDe(i) ? { actionTypeId: ACOES } : {}),
      })),
    });
  }
  gravaAgendados(novos);
  _ultima = sig;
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
  setTimeout(() => boasVindasPermissoes().catch(() => {}), 1800);
  try { const { SplashScreen } = await mSplash(); SplashScreen.hide({ fadeOutDuration: 250 }); } catch { /* ok */ }
  await lePermissao();
  if (_perm === 'granted') { criaCanal(); setTimeout(() => avisoAlarme().catch(() => {}), 6000); }
  try {
    const { L } = await LN();
    await registraAcoes();
    L.addListener('localNotificationActionPerformed', (a) => { acaoNotificacao(a).catch(() => {}); });
  } catch { /* ok */ }
  try {
    const { App: A } = await mApp();
    A.addListener('backButton', async () => {
      // fecha a folha aberta; na tela inicial, minimiza (não fecha) o app
      try { const top = (await import('./components.js')).topSheet(); if (top) { top.close(); return; } } catch { /* ok */ }
      const sobre = [...document.querySelectorAll('.paywall [data-close], .nv [data-close], [role="dialog"] [data-close]')].pop();
      if (sobre) { sobre.click(); return; }
      if (location.hash && !/^#\/?$/.test(location.hash)) { location.hash = ''; return; }
      A.minimizeApp();
    });
    // voltou para o app: refaz a lista de lembretes (o dia pode ter virado)
    A.addListener('resume', async () => {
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
  const abre = window.open;
  window.open = function (u, ...r) { if (u && externo(u)) { location.href = new URL(u, location.href).href; return null; } return abre.call(window, u, ...r); };
  // toque com vibração leve nos botões principais
  let ult = 0;
  document.addEventListener('click', (e) => { const b = e.target?.closest?.('.btn, .tabbar__btn, [role="tab"], .fab, [data-done], .chk'); if (b && Date.now() - ult > 80) { ult = Date.now(); vibra('leve'); } }, true);
}
/* barra de status do Android com a cor do tema (claro/escuro) */
async function barraStatus() {
  try {
    const { StatusBar, Style } = await mBar();
    const pinta = () => {
      const t = document.documentElement.dataset.theme;
      const escuro = t === 'dark' || (t !== 'light' && matchMedia('(prefers-color-scheme: dark)').matches);
      StatusBar.setStyle({ style: escuro ? Style.Dark : Style.Light }).catch(() => {});
    };
    pinta();
    new MutationObserver(pinta).observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });
    matchMedia('(prefers-color-scheme: dark)').addEventListener?.('change', pinta);
  } catch { /* ok */ }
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
