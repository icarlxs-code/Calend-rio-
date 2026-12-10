/* Cadeado (opcional, desligado de fábrica): Meu ciclo, saúde e remédios só abrem com a digital, o rosto
   ou a senha do celular. Depois de desbloquear fica livre por 5 minutos; se o app ficar mais de 1 minuto
   em segundo plano, tranca de novo e cobre a tela protegida que estiver aberta. Só no app Android. */
const LS = 'lembra.cadeado.v1';
const LIVRE_MS = 5 * 60e3, FORA_MS = 60e3;
let livreAte = 0, saiuEm = 0;
const nativo = () => !!(typeof window !== 'undefined' && window.__LEMBRA_NATIVO);
export const ligado = () => { try { return nativo() && localStorage.getItem(LS) === '1'; } catch { return false; } };
let dentro = false;
/** o cadeado está ligado e esta chamada ainda não passou por ele */
export const trancado = () => ligado() && !dentro;
const preso = () => ligado() && Date.now() > livreAte;

/** puro (testado): continua livre depois de voltar do segundo plano? */
export const segueLivre = ({ livreAte: l, saiuEm: s, agora }) => !!s && agora - s <= FORA_MS && agora <= l;

async function pede(sub) {
  const N = await import('./nativo.js');
  const r = await N.desbloqueia('Desbloquear', sub || 'Use a digital, o rosto ou a senha do celular');
  if (r.ok) { livreAte = Date.now() + LIVRE_MS; return true; }
  if (r.semCadastro) import('./components.js').then((c) => c.toast?.('Cadastre uma digital ou uma senha de tela no celular para usar o cadeado.')).catch(() => {});
  return false;
}

/** Usado no começo de openCiclo/openRemedios/openSaude: se estiver trancado, pede o desbloqueio e só então abre. */
export function protege(abrir) {
  if (!preso()) { marca(abrir); return true; }
  pede('Meu ciclo, saúde e remédios ficam protegidos').then((ok) => { if (ok) marca(abrir); });
  return false;
}
/* marca as telas abertas agora como protegidas (para cobrir se o app voltar trancado) */
function marca(abrir) {
  const antes = new Set(document.querySelectorAll('.sheet-wrap'));
  dentro = true;
  try { abrir(); } finally { dentro = false; }
  setTimeout(() => document.querySelectorAll('.sheet-wrap').forEach((w) => { if (!antes.has(w)) w.dataset.protegido = '1'; }), 450);
}

/** liga/desliga (pede o desbloqueio nos dois casos, para ninguém desligar no celular de outra pessoa) */
export async function liga(on) {
  const N = await import('./nativo.js');
  const b = await N.biometriaDisponivel();
  if (!b.disponivel) { import('./components.js').then((c) => c.toast?.('Cadastre uma digital ou uma senha de tela no celular para usar o cadeado.')).catch(() => {}); return false; }
  if (!(await pede(on ? 'Confirme para ligar o cadeado' : 'Confirme para desligar o cadeado'))) return false;
  try { localStorage.setItem(LS, on ? '1' : '0'); } catch { /* ok */ }
  import('./components.js').then((c) => c.toast?.(on ? 'Cadeado ligado: Meu ciclo, saúde e remédios pedem desbloqueio.' : 'Cadeado desligado.')).catch(() => {});
  return true;
}

function cobre() {
  if (document.querySelector('.cadeado')) return;
  const c = document.createElement('div');
  c.className = 'cadeado'; c.setAttribute('role', 'dialog'); c.setAttribute('aria-modal', 'true');
  c.innerHTML = '<div class="cadeado__c"><div class="cadeado__ic" aria-hidden="true">🔒</div><h3>Protegido</h3><p>Desbloqueie para continuar.</p><button class="btn btn--primary btn--block" data-des>Desbloquear</button><button class="btn btn--ghost btn--block" data-fecha>Fechar</button></div>';
  document.body.appendChild(c);
  c.querySelector('[data-des]').onclick = async () => { if (await pede()) c.remove(); };
  c.querySelector('[data-fecha]').onclick = () => { document.querySelectorAll('.sheet-wrap[data-protegido] [data-close]').forEach((b) => b.click()); c.remove(); };
  c.querySelector('[data-des]').click();
}
if (typeof window !== 'undefined') {
  window.addEventListener('lembra-pausa', () => { saiuEm = Date.now(); });
  window.addEventListener('lembra-volta', () => {
    if (!ligado()) return;
    if (!segueLivre({ livreAte, saiuEm, agora: Date.now() })) { livreAte = 0; if (document.querySelector('.sheet-wrap[data-protegido]')) cobre(); }
    saiuEm = 0;
  });
}
