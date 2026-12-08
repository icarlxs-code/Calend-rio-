/* Natal: neve caindo, guirlanda com luzinhas e o Lembra de gorro. Liga sozinho entre 20/12 e 06/01
   (o index.html põe a classe .natal no <html> antes de pintar a tela); ?natal=1 liga para ver antes. */
export function natalAtivo() {
  return typeof document !== 'undefined' && document.documentElement.classList.contains('natal');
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
export const FALAS_NATAL = [
  'Feliz Natal! Já pendurei meu gorro 🎅',
  'Ho ho ho! Hoje eu lembro de tudo… até do panetone 🍞',
  'Meu sino tá tocando jingle bells o dia todo 🔔',
  'Quem se organiza ganha presente do Papai Noel 🎁',
  'Já mandou mensagem pra família? Eu te lembro! 🎄',
  'Natal é tempo de estar junto. Bora marcar? ✨',
];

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

/* trenó com renas cruzando o céu de vez em quando (rapidinho, sem atrapalhar) */
function treno() {
  if (document.hidden || matchMedia('(prefers-reduced-motion: reduce)').matches || document.querySelector('.natal-treno, .sheet-wrap.is-open, .natal-oi')) return;
  const t = document.createElement('div'); t.className = 'natal-treno'; t.setAttribute('aria-hidden', 'true');
  t.style.top = `${8 + Math.random() * 22}%`; if (Math.random() < 0.5) t.classList.add('is-volta');
  document.body.appendChild(t); setTimeout(() => t.remove(), 9000);
}
function pisca() {
  import('./sininho.js').then((S) => { const L = Math.random() < 0.5 ? PIADAS_NATAL : FALAS_NATAL; S.peek('feliz', L[Math.floor(Math.random() * L.length)], { gesture: 'pulo' }); }).catch(() => {});
}
export function ligaNatal() {
  if (!natalAtivo()) return;
  guirlanda(); neve();
  const forte = /[?&]natal=1/.test(location.search);
  setTimeout(treno, forte ? 6000 : 40000); setInterval(treno, (forte ? 25 : 240) * 1000);
  setTimeout(pisca, forte ? 14000 : 120000); setInterval(pisca, 15 * 60e3);
}

/* uma vez por temporada: o Lembra de gorro deseja Feliz Natal */
export function saudaNatal() {
  if (!natalAtivo()) return;
  const k = `lembra.natal.oi.${new Date().getMonth() === 0 ? new Date().getFullYear() - 1 : new Date().getFullYear()}`;
  try { if (localStorage.getItem(k) && !/[?&]natal=1/.test(location.search)) return; localStorage.setItem(k, '1'); } catch { /* ok */ }
  const el = document.createElement('div'); el.className = 'natal-oi'; el.setAttribute('role', 'dialog'); el.setAttribute('aria-label', 'Feliz Natal');
  el.innerHTML = `<div class="natal-oi__c"><img src="media/natal/lembra-natal.webp" alt="" width="180" height="180"><h2>Feliz Natal! 🎄</h2><p>Que a sua agenda fique leve e o coração cheio. Eu sigo aqui lembrando de tudo pra você aproveitar quem ama.</p><button type="button" class="btn btn--primary">Obrigado, Lembra!</button></div>`;
  const fecha = () => { el.classList.remove('is-in'); setTimeout(() => el.remove(), 350); };
  el.querySelector('button').onclick = fecha; el.onclick = (e) => { if (e.target === el) fecha(); };
  document.body.appendChild(el); requestAnimationFrame(() => el.classList.add('is-in'));
}
