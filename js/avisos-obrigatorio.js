/* Avisos (notificações): o app PEDE, mas nunca trava sem elas.
   A tela "Deixa eu te avisar?" é um convite, não uma porta: dá para dispensar
   com "Agora não" (ou Esc) e usar a agenda e o Painel do dono normalmente.
   Quem dispensa só ouve falar do assunto de novo depois de um tempo
   (7 dias no "pedir"/"instalar", 30 dias no "bloqueado") — ou nunca, se ligar
   as notificações. Quem ACEITA continua igual a antes: o aparelho é
   cadastrado (push.register) e os avisos seguem chegando.
   Aparelho que não aceita notificação (não há o que ativar) nunca é incomodado.
   Instalação no iPhone ("Me coloque na tela"): o botão "Entendi, vou instalar"
   FECHA a tela — o app não consegue se instalar sozinho, e o botão antigo só
   conferia de novo e mostrava o mesmo erro (foi o que travou o iPhone do Henrique).
   (Antes: sem a permissão o app não abria — a tela não tinha como dispensar
   e o Esc era bloqueado. Não existe mais "avisosObrigatorios" no config.js.) */
import { store } from './store.js';
import * as push from './avisos.js';
import { icon } from './icons.js';
import { sininho, alive, setMood, act } from './sininho.js';

const local = () => ['localhost', '127.0.0.1'].includes(location.hostname);
const forca = () => { try { return localStorage.getItem('lembra.forcaAviso') === '1'; } catch { return false; } };
const iosAntigo = () => { const m = navigator.userAgent.match(/(?:iPhone )?OS (\d+)_(\d+)/); return !!m && (Number(m[1]) < 16 || (Number(m[1]) === 16 && Number(m[2]) < 4)); };

/* "Agora não": por quanto tempo não pergunta de novo (por estado).
   'bloqueado' espera mais: não dá para resolver por dentro do app. */
const JANELA_DISPENSA = { pedir: 7 * 864e5, instalar: 7 * 864e5, bloqueado: 30 * 864e5 };
const chaveDispensa = () => { try { return `lembra.avisoDispensa.${store.user?.uid || store.me || 'x'}`; } catch { return 'lembra.avisoDispensa.x'; } };
const dispensado = (k) => { try { const d = JSON.parse(localStorage.getItem(chaveDispensa()) || 'null'); return !!(d && d.k === k && Date.now() - d.at < (JANELA_DISPENSA[k] || 7 * 864e5)); } catch { return false; } };

/* o que falta: 'pedir', 'bloqueado', 'instalar' ou null (tudo certo, ou aparelho que não aceita) */
function estado() {
  if ((local() && !forca()) || (store.mode !== 'cloud' && !forca())) return null;
  if (push.needsInstall()) return iosAntigo() ? null : 'instalar';
  if (!push.pushSupported()) return null;
  return { granted: null, denied: 'bloqueado', default: 'pedir' }[push.permission()] ?? null;
}
export function falta() {
  const k = estado();
  if (!k || dispensado(k)) return null;
  return k;
}
/* "Agora não": grava a dispensa (deste estado) e tira a tela da frente. O app segue aberto. */
export function dispensar() {
  const k = estado();
  if (k) { try { localStorage.setItem(chaveDispensa(), JSON.stringify({ k, at: Date.now() })); } catch { /* ok */ } }
  libera();
}
const passos = () => {
  if (push.isIOS()) return ['Abra os <b>Ajustes</b> do iPhone', 'Toque em <b>Apps</b> e em <b>Lembra</b> (ou em <b>Notificações</b>)', 'Ligue <b>Permitir Notificações</b> e volte para cá'];
  if (/Android/i.test(navigator.userAgent)) return ['Segure o ícone do Lembra e toque em <b>Informações do app</b>', 'Toque em <b>Notificações</b> e ligue', 'Pelo navegador: toque no <b>cadeado</b> do endereço, em <b>Permissões</b>, e ligue'];
  return ['Clique no <b>cadeado</b> ao lado do endereço', 'Em <b>Notificações</b>, escolha <b>Permitir</b>', 'Volte para esta tela'];
};
const TELA = {
  pedir: () => ({ m: 'feliz', t: 'Deixa eu te avisar?', s: 'Para lembrar de você na hora certa, eu preciso das notificações. É só um toque.', b: 'Ativar notificações' }),
  bloqueado: () => ({ m: 'triste', t: 'Estou sem voz aqui', s: 'As notificações estão desligadas neste aparelho. Dá para usar o app sem elas — e para ligar quando quiser:', l: passos(), b: 'Já liguei' }),
  instalar: () => ({ m: 'feliz', t: 'Me coloque na tela', s: 'No iPhone, as notificações só funcionam pelo ícone do Lembra:', l: ['Toque em <b>Compartilhar</b> no Safari', 'Escolha <b>Adicionar à Tela de Início</b>', 'Abra o Lembra pelo ícone e ative'], b: 'Entendi, vou instalar' }),
};
let w = null;
const libera = () => {
  if (!w) return; const x = w; w = null; document.body.classList.remove('has-avgate'); x.classList.add('is-out'); setTimeout(() => x.remove(), 260);
  push.register().catch(() => {});
};
function pinta() {
  const k = falta(); if (!k) { libera(); return; }
  if (!w || w.dataset.k === k) return;
  w.dataset.k = k; const T = TELA[k]();
  w.innerHTML = `<div class="avgate__in"><span class="avgate__snh">${sininho(T.m, { size: 170 })}</span><h1 id="avgate-t" tabindex="-1">${T.t}</h1><p>${T.s}</p>
    ${T.l ? `<ol>${T.l.map((x) => `<li><span>${x}</span></li>`).join('')}</ol>` : ''}
    <p class="avgate__err" data-err role="status" hidden></p><button class="btn btn--primary btn--block btn--big" data-vai>${k === 'pedir' ? icon('bell', 20) : ''} ${T.b}</button>
    <button class="btn-text btn--block" data-agora-nao>Agora não</button>
    <div class="avgate__pe"><a href="suporte/">Ajuda</a><a href="excluir-conta/">Excluir conta</a><button data-action="logout" data-sair>Sair da conta</button></div></div>`;
  alive(); const e = w.querySelector('[data-snh]'); setMood(e, T.m); setTimeout(() => act(e, 'tchau'), 400);
  w.querySelector('h1').focus({ preventScroll: true });
  // sair: o app confirma e sai; se desistir, esta tela volta
  w.querySelector('[data-sair]').onclick = () => { const x = w; setTimeout(() => { x.remove(); if (w === x) w = null; document.body.classList.remove('has-avgate'); setTimeout(exige, 1500); }); };
  // dispensar: usa o app sem notificações; a tela só volta depois da janela de dispensa
  w.querySelector('[data-agora-nao]').onclick = () => dispensar();
  w.querySelector('[data-vai]').onclick = async (ev) => {
    const b = ev.currentTarget, err = w.querySelector('[data-err]'); err.hidden = true;
    // instalar: o app não consegue se instalar sozinho — é um passo manual no Safari.
    // "Entendi" fecha a tela (e grava a dispensa) em vez de só conferir de novo:
    // era isso que travava o iPhone, porque a conferência sempre falhava igual.
    // Quem instalar e abrir pelo ícone cai no 'pedir' (ou some, se já liberou).
    if (k === 'instalar') { dispensar(); return; }
    if (k === 'pedir') {
      b.disabled = true;
      // fecha assim que o navegador responder: não espera o cadastro do aparelho (que segue por trás)
      const respondeu = new Promise((r) => { const t0 = Date.now(); const i = setInterval(() => { if (push.permission() !== 'default' || Date.now() - t0 > 12e3) { clearInterval(i); r(); } }, 250); });
      try { await Promise.race([push.enable(), respondeu]); } catch { /* a permissão é o que vale */ }
      if (b.isConnected) b.disabled = false;
    }
    const era = k; pinta();
    if (w && w.dataset.k === era) {
      // o navegador não ligou (no computador o Chrome às vezes só mostra um sininho cortado na barra de endereço):
      // não prende ninguém aqui — fecha, e avisa onde ligar depois
      dispensar();
      import('./components.js').then((m) => m.toast(era === 'bloqueado'
        ? 'Ainda estão bloqueadas. Dá para ligar depois pelo cadeado ao lado do endereço.'
        : 'O navegador não ligou as notificações. Se aparecer um sininho na barra de endereço, clique nele e em Permitir.')).catch(() => {});
    }
  };
}
const ocupado = () => document.querySelector('.sheet-wrap.is-open, .ficha, .paywall, .ob, .guide, .termsgate, .photogate, .mustupd, .nv, .gx, .iguide');
/* chamada ao abrir e ao voltar para o app */
export function exige() {
  if (w) { pinta(); return; }
  if (!falta()) return;
  if (ocupado()) { setTimeout(exige, 1500); return; }
  try { window.__vez?.usei(); } catch { /* ok */ } // os avisos espontâneos ficam para a próxima abertura
  w = document.createElement('div'); w.className = 'avgate'; w.setAttribute('role', 'dialog'); w.setAttribute('aria-modal', 'true'); w.setAttribute('aria-labelledby', 'avgate-t');
  document.body.append(w); document.body.classList.add('has-avgate'); pinta(); requestAnimationFrame(() => w && w.classList.add('is-in'));
}
let ligado = false;
export function vigia() {
  exige(); if (ligado) return; ligado = true;
  document.addEventListener('visibilitychange', () => { if (!document.hidden) setTimeout(exige, 400); });
  addEventListener('focus', () => setTimeout(exige, 400));
  if (navigator.permissions) navigator.permissions.query({ name: 'notifications' }).then((p) => { p.onchange = () => exige(); }).catch(() => {});
  document.addEventListener('keydown', (e) => { if (!w) return; if (e.key === 'Escape') { e.preventDefault(); e.stopPropagation(); dispensar(); return; } if (e.key === 'Tab') { const f = [...w.querySelectorAll('a, button')], k = f.indexOf(document.activeElement); e.preventDefault(); f[(k + (e.shiftKey ? f.length - 1 : 1) + f.length) % f.length]?.focus(); } }, true);
}
