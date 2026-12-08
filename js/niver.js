/* Aniversário da pessoa: no dia (das 00h às 23h59, no fuso do celular) o Lembra faz festa.
   1ª abertura do dia: tela cheia com fogos, confete e o Lembra dando os parabéns. Depois, um selo de festa no canto
   que repete a comemoração. No dia seguinte tudo volta ao normal sozinho. */
import { store } from './store.js';

const hoje = () => { const d = new Date(); return `${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`; };
const chaveDia = () => { const d = new Date(); return `lembra.niver.${d.getFullYear()}-${hoje()}`; };
export function ehNiver(birth = store.profile?.birth) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(birth || '')) return false;
  const md = birth.slice(5), h = hoje();
  if (md === h) return true;
  // nasceu em 29/02: comemora em 28/02 nos anos que não são bissextos
  const y = new Date().getFullYear(), bis = (y % 4 === 0 && y % 100 !== 0) || y % 400 === 0;
  return md === '02-29' && !bis && h === '02-28';
}
const idade = (birth) => { const b = new Date(`${birth}T12:00:00`), n = new Date(); return n.getFullYear() - b.getFullYear(); };
const nome = () => String(store.profile?.nickname || (store.profile?.name || '').split(' ')[0] || '').trim().slice(0, 24);
const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
const FRASES = ['Hoje o dia é todo seu! Aproveita cada minuto, você é especial demais 💛', 'Mais um ano de você no mundo, e o mundo agradece! 🎉', 'Hoje não tem compromisso mais importante do que comemorar VOCÊ 🎂', 'Que esse novo ano venha cheio de coisas boas, e eu te lembro de todas! 🔔'];

/* fogos + confete num canvas (leve, para sozinho) */
function festa(cv, ms = 5200) {
  const c = cv.getContext('2d'), dpr = Math.min(2, devicePixelRatio || 1), CORES = ['#FF7A1A', '#FFD23F', '#FF4F8B', '#3DB8FF', '#7BE04B', '#B07CFF', '#fff'];
  const W = () => cv.clientWidth, H = () => cv.clientHeight;
  const ajusta = () => { cv.width = W() * dpr; cv.height = H() * dpr; c.setTransform(dpr, 0, 0, dpr, 0, 0); }; ajusta();
  const p = [], t0 = performance.now(); let ult = 0, raf = 0;
  const explode = (x, y) => { const cor = CORES[(Math.random() * CORES.length) | 0], n = 46; for (let i = 0; i < n; i++) { const a = (i / n) * Math.PI * 2, v = 2.2 + Math.random() * 3.2; p.push({ x, y, vx: Math.cos(a) * v, vy: Math.sin(a) * v, g: 0.05, life: 1, dec: 0.012 + Math.random() * 0.01, cor: Math.random() < 0.25 ? '#fff' : cor, r: 2 + Math.random() * 1.6, tipo: 'f' }); } };
  const confete = (n) => { for (let i = 0; i < n; i++) p.push({ x: Math.random() * W(), y: -20 - Math.random() * H() * 0.4, vx: (Math.random() - 0.5) * 1.6, vy: 1.6 + Math.random() * 2.4, g: 0.02, life: 1, dec: 0.0025, cor: CORES[(Math.random() * 6) | 0], r: 4 + Math.random() * 4, rot: Math.random() * 6, vr: (Math.random() - 0.5) * 0.3, tipo: 'c' }); };
  confete(140); explode(W() * 0.5, H() * 0.3);
  const frame = (t) => {
    const dt = t - t0;
    if (dt < ms - 1500 && t - ult > 520) { ult = t; explode(W() * (0.15 + Math.random() * 0.7), H() * (0.12 + Math.random() * 0.3)); if (Math.random() < 0.5) confete(25); }
    c.clearRect(0, 0, W(), H());
    for (let i = p.length - 1; i >= 0; i--) {
      const q = p[i]; q.vy += q.g; q.x += q.vx; q.y += q.vy; q.life -= q.dec; if (q.tipo === 'f') { q.vx *= 0.985; q.vy *= 0.985; }
      if (q.life <= 0 || q.y > H() + 30) { p.splice(i, 1); continue; }
      c.globalAlpha = Math.max(0, Math.min(1, q.life * 1.4)); c.fillStyle = q.cor;
      if (q.tipo === 'c') { q.rot += q.vr; c.save(); c.translate(q.x, q.y); c.rotate(q.rot); c.fillRect(-q.r / 2, -q.r / 4, q.r, q.r / 2); c.restore(); } else { c.beginPath(); c.arc(q.x, q.y, q.r, 0, 7); c.fill(); }
    }
    c.globalAlpha = 1;
    if (dt < ms || p.length) raf = requestAnimationFrame(frame);
  };
  raf = requestAnimationFrame(frame);
  return () => cancelAnimationFrame(raf);
}

export function celebra() {
  document.querySelector('.niver')?.remove();
  const b = store.profile?.birth, n = nome(), anos = b ? idade(b) : 0, frase = FRASES[new Date().getFullYear() % FRASES.length];
  const el = document.createElement('div');
  el.className = 'niver'; el.setAttribute('role', 'dialog'); el.setAttribute('aria-label', 'Feliz aniversário');
  el.innerHTML = `<canvas class="niver__fx" aria-hidden="true"></canvas>
    <div class="niver__raios" aria-hidden="true"></div>
    <div class="niver__bal" aria-hidden="true"><i></i><i></i><i></i><i></i></div>
    <div class="niver__box">
      <img class="niver__lembra" src="media/niver/lembra-bolo.webp" alt="" width="260" height="260">
      <p class="niver__fala">Parabéns pra você! 🎶</p>
      <h2 class="niver__t">Feliz aniversário${n ? `,<br><b>${esc(n)}</b>` : '!'}</h2>
      ${anos > 0 && anos < 120 ? `<p class="niver__anos">${anos} anos de pura luz ✨</p>` : ''}
      <p class="niver__s">${frase}</p>
      <button class="niver__ok" type="button">Obrigado, Lembra! 🎉</button>
    </div>`;
  document.body.appendChild(el);
  const para = festa(el.querySelector('canvas'));
  try { navigator.vibrate?.([60, 40, 60, 40, 120]); } catch { /* ok */ }
  requestAnimationFrame(() => el.classList.add('is-in'));
  const fecha = () => { para(); el.classList.remove('is-in'); el.classList.add('is-out'); setTimeout(() => el.remove(), 500); selo(); };
  el.querySelector('.niver__ok').onclick = fecha;
}

/* selo de festa (fica o dia todo): toca e repete a comemoração */
function selo() {
  if (document.querySelector('.niver-selo') || !ehNiver()) return;
  const s = document.createElement('button');
  s.type = 'button'; s.className = 'niver-selo'; s.setAttribute('aria-label', 'É seu aniversário! Tocar para comemorar de novo');
  s.innerHTML = '<img src="media/niver/lembra-bolo.webp" alt="" width="58" height="58"><span>🎂</span>';
  s.onclick = celebra;
  document.body.appendChild(s);
  // virou o dia: volta ao normal
  const t = setInterval(() => { if (!ehNiver()) { s.remove(); clearInterval(t); } }, 60e3);
}

/* chamado ao abrir o app (depois da abertura): só no dia do aniversário */
export function confereNiver() {
  if (!ehNiver()) return;
  let ja = false; try { ja = !!localStorage.getItem(chaveDia()); localStorage.setItem(chaveDia(), '1'); } catch { /* ok */ }
  if (ja || /[?&]niver=selo/.test(location.search)) selo(); else celebra();
}
