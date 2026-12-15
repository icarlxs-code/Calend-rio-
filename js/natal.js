/* Natal: neve caindo, guirlanda com luzinhas e o Lembra de gorro. Liga sozinho de 01/12 a 25/12
   (o index.html põe a classe .natal no <html> antes de pintar a tela); ?natal=1 liga para ver antes. */
export function natalAtivo() {
  return false; /* tema de Natal desligado (3.2.0): o código fica, mas nunca liga */
}

/* piadinhas e perguntas de Natal (curtas, pra caber no balão) */
export const PIADAS_NATAL = [
  'Por que o Papai Noel não usa celular? Porque ele prefere o sinal… do sino! 🔔',
  'Qual a fruta favorita do Natal? A uva-passa… que ninguém quer 😅',
  'Sabe por que eu sou o mascote mais natalino? Porque eu já nasci sino! 🔔',
  'O que a rena falou pro Papai Noel? "Tô de rena-ção!" 🦌',
  'Pavê ou pacomê? Eu respondo: os dois, e com lembrete! 🍰',
  'Amigo secreto: já comprou o presente ou vai dar um "vale-abraço"? 🎁',
  'Ceia: você é time peru, chester ou só farofa? 🍗',
  'Já escolheu a roupa da ceia ou vai de pijama mesmo? 😄',
  'Panetone com frutas ou chocotone? Essa é séria! 🍫',
  'Quantos dias faltam pro Natal? Eu sei, mas deixo você adivinhar 😉',
];
/* "Feliz Natal" só nos dias 24 e 25; antes disso, clima de preparativo (?natalDia=1 simula o dia) */
export function diaDeNatal() {
  try { if (/[?&]natalDia=1/.test(location.search)) return true; } catch { /* ok */ }
  const d = new Date(); return d.getMonth() === 11 && (d.getDate() === 24 || d.getDate() === 25);
}
const faltam = () => { const d = new Date(), n = new Date(d.getFullYear(), 11, 25); return Math.max(1, Math.ceil((n - new Date(d.getFullYear(), d.getMonth(), d.getDate())) / 864e5)); };
const PREPARO = () => [
  `O Natal tá chegando! Faltam ${faltam()} ${faltam() === 1 ? 'dia' : 'dias'} 🎄`,
  'E aí, já comprou o presente de quem você ama? 🎁',
  'Já fez a lista de presentes? Eu te lembro de cada um 📝',
  'Amigo secreto: já sabe quem tirou? Bora anotar a ideia de presente! 🤫',
  'Quem vai fazer a ceia esse ano? Já combinou com a família? 🍗',
  'Já montou a árvore? Eu já coloquei meu gorro 🎅',
  'Dica: compra os presentes antes da correria da última semana 😉',
  'Já pensou na roupa da ceia? Ainda dá tempo! 👗',
  'Quer que eu te lembre de mandar mensagem pra família no dia 24? ✨',
];
const NO_DIA = [
  'Feliz Natal! Já pendurei meu gorro 🎅',
  'Ho ho ho! Hoje eu lembro de tudo… até do panetone 🍞',
  'Meu sino tá tocando jingle bells o dia todo 🔔',
  'Já mandou mensagem pra família? Eu te lembro! 🎄',
  'Natal é tempo de estar junto. Aproveita cada abraço ✨',
];
export const falasNatal = () => (diaDeNatal() ? NO_DIA : PREPARO());

let neveOn = false;
function neve() {
  if (neveOn || matchMedia('(prefers-reduced-motion: reduce)').matches) return; neveOn = true;
  const cv = document.createElement('canvas'); cv.className = 'natal-neve'; cv.setAttribute('aria-hidden', 'true'); document.body.appendChild(cv);
  const c = cv.getContext('2d'); let W, H, dpr; const F = [];
  const tam = () => { dpr = Math.min(2, devicePixelRatio || 1); W = innerWidth; H = innerHeight; cv.width = W * dpr; cv.height = H * dpr; c.setTransform(dpr, 0, 0, dpr, 0, 0); };
  tam(); addEventListener('resize', tam);
  for (let i = 0; i < 46; i++) F.push({ x: Math.random() * W, y: Math.random() * H, r: 1 + Math.random() * 2.6, v: 0.3 + Math.random() * 0.9, f: Math.random() * 6.28 });
  const escuro = () => document.documentElement.dataset.theme === 'dark' || (document.documentElement.dataset.theme !== 'light' && matchMedia('(prefers-color-scheme: dark)').matches);
  let ult = 0;
  const passo = (t) => {
    if (!document.hidden && t - ult > 30) {
      ult = t; c.clearRect(0, 0, W, H); c.fillStyle = escuro() ? 'rgba(255,255,255,.75)' : 'rgba(170,190,210,.55)';
      for (const p of F) { p.y += p.v; p.f += 0.02; p.x += Math.sin(p.f) * 0.4; if (p.y > H + 5) { p.y = -5; p.x = Math.random() * W; } c.beginPath(); c.arc(p.x, p.y, p.r, 0, 6.28); c.fill(); }
    }
    requestAnimationFrame(passo);
  };
  requestAnimationFrame(passo);
}

function guirlanda() {
  if (document.querySelector('.natal-guirlanda')) return;
  const g = document.createElement('div'); g.className = 'natal-guirlanda'; g.setAttribute('aria-hidden', 'true');
  document.body.appendChild(g);
}

/* palco próprio fora do <body>: toques e redesenhos do app nunca apagam a animação no meio */
const palco = () => { let p = document.getElementById('natal-palco'); if (!p) { p = document.createElement('div'); p.id = 'natal-palco'; p.setAttribute('aria-hidden', 'true'); document.documentElement.appendChild(p); } return p; };
/* trenó com renas cruzando o céu de vez em quando (rapidinho, sem atrapalhar) */
function treno() {
  if (document.hidden || matchMedia('(prefers-reduced-motion: reduce)').matches || document.querySelector('.natal-treno, .natal-estrela, .natal-sticker, .sheet-wrap.is-open, .natal-oi, .stv')) return;
  // de vez em quando passa uma estrela cadente no lugar do trenó (variedade, sem exagero)
  if (Math.random() < 0.3) {
    const e = document.createElement('i'); e.className = 'natal-estrela'; e.setAttribute('aria-hidden', 'true');
    e.style.top = `${6 + Math.random() * 18}%`; e.style.left = `${20 + Math.random() * 60}%`;
    palco().appendChild(e); setTimeout(() => e.remove(), 1800); return;
  }
  // às vezes um sticker animado do Lembra (abraço na rena ou saindo do presente) no canto
  if (Math.random() < 0.3) {
    const k = Math.random() < 0.5 ? ['abraco', 1.37] : ['presente', 1.78];
    const e = document.createElement('i'); e.className = 'natal-sticker' + (Math.random() < 0.5 ? ' is-esq' : ''); e.setAttribute('aria-hidden', 'true');
    e.style.backgroundImage = `url(media/natal/${k[0]}.webp)`; e.style.setProperty('--ar', k[1]);
    palco().appendChild(e); setTimeout(() => e.remove(), 7600); return;
  }
  const t = document.createElement('div'); t.className = 'natal-treno'; t.setAttribute('aria-hidden', 'true');
  t.innerHTML = '<i class="natal-treno__rastro"></i><i class="natal-treno__img"></i>';
  t.style.top = `${5 + Math.random() * 14}%`; if (Math.random() < 0.5) t.classList.add('is-volta');
  palco().appendChild(t); setTimeout(() => t.remove(), 11000);
}
function pisca() {
  import('./sininho.js').then((S) => { const L = Math.random() < 0.5 ? PIADAS_NATAL : falasNatal(); S.peek('feliz', L[Math.floor(Math.random() * L.length)], { gesture: 'pulo' }); }).catch(() => {});
}
export function ligaNatal() {
  if (!natalAtivo()) return;
  guirlanda(); /* a neve caindo foi desligada (2.99.0); a função neve() fica aqui caso queiram religar */
  const forte = /[?&]natal=1/.test(location.search);
  setTimeout(treno, forte ? 6000 : 12000); setInterval(treno, (forte ? 25 : 70) * 1000);
  setTimeout(pisca, forte ? 14000 : 120000); setInterval(pisca, 15 * 60e3);
}

/* saudação: antes do dia 24 um "O Natal tá chegando" (uma vez por temporada); no dia 24/25 o "Feliz Natal" (uma vez) */
const OCUPADO = '.gx, .vip, .ficha, .vficha, .nv, .termsgate, .photogate, .avgate, .iguide, .pkr, .sheet--dialog, .sheet-wrap.is-open, .paywall.is-open';
export function saudaNatal(tries = 0) {
  if (!natalAtivo()) return;
  const dia = diaDeNatal(), k = `lembra.natal.${dia ? 'dia' : 'prep'}.${new Date().getFullYear()}`;
  try { if (localStorage.getItem(k) && !/[?&]natal=1/.test(location.search)) return; } catch { /* ok */ }
  // um aviso grande por vez: com outra tela por cima (novidade, instalar, avisos…) espera a sua vez
  if (document.querySelector(OCUPADO)) { if (tries < 60) setTimeout(() => saudaNatal(tries + 1), 5000); return; }
  try { localStorage.setItem(k, '1'); } catch { /* ok */ }
  const t = dia
    ? ['Feliz Natal', 'Feliz Natal! 🎄', 'Que a sua agenda fique leve e o coração cheio. Eu sigo aqui lembrando de tudo pra você aproveitar quem ama.', 'Obrigado, Lembra!']
    : ['O Natal tá chegando', 'O Natal tá chegando! 🎁', `Faltam ${faltam()} ${faltam() === 1 ? 'dia' : 'dias'}. Já comprou o presente de quem você ama? Anota aqui que eu te lembro de cada um.`, 'Bora preparar!'];
  const el = document.createElement('div'); el.className = 'natal-oi'; el.setAttribute('role', 'dialog'); el.setAttribute('aria-label', t[0]);
  el.innerHTML = `<div class="natal-oi__c"><img src="media/natal/lembra-natal.webp" alt="" width="180" height="180"><h2>${t[1]}</h2><p>${t[2]}</p><button type="button" class="btn btn--primary" data-close>${t[3]}</button></div>`;
  const fecha = () => { el.classList.remove('is-in'); setTimeout(() => el.remove(), 350); };
  el.querySelector('button').onclick = fecha; el.onclick = (e) => { if (e.target === el) fecha(); };
  document.body.appendChild(el); requestAnimationFrame(() => el.classList.add('is-in'));
}
