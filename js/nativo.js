/* Lembra dentro do app nativo (Capacitor, Google Play).
   No site nada disso roda: ehNativo() é falso e os plugins nem são baixados (import dinâmico,
   o esbuild cria arquivos separados). No app, os lembretes ficam agendados NO CELULAR
   (AlarmManager): tocam com o app fechado, sem internet e com o som do sininho. */

const B = () => (typeof window !== 'undefined' && window.__LEMBRA_NATIVO) || null;
export const ehNativo = () => {
  if (B()) return true;
  try { return !!(window.Capacitor && window.Capacitor.isNativePlatform && window.Capacitor.isNativePlatform()); } catch { return false; }
};
export const semCompras = () => !!(ehNativo() && (B()?.semCompras ?? true));
export const semCiclo = () => !!(ehNativo() && (B()?.semCiclo ?? true));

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
export async function pedePermissao() {
  if (!ehNativo()) return 'default';
  try {
    const { L } = await LN();
    _perm = traduz((await L.requestPermissions()).display);
    if (_perm === 'granted') await criaCanal();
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
        extra: { url: i.url || (i.ev ? `#/e/${i.ev}` : '') },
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
  try { const { SplashScreen } = await mSplash(); SplashScreen.hide({ fadeOutDuration: 250 }); } catch { /* ok */ }
  await lePermissao();
  if (_perm === 'granted') criaCanal();
  try {
    const { L } = await LN();
    L.addListener('localNotificationActionPerformed', (a) => {
      const url = a?.notification?.extra?.url;
      if (url) location.hash = url.replace(/^\.?\/?/, '');
    });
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
    A.addListener('resume', () => { import('./notifier.js').then((n) => n.syncSchedule?.()).catch(() => {}); });
  } catch { /* ok */ }
}
