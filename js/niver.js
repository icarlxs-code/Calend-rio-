/* Aniversário da pessoa: no dia (das 00h às 23h59, no fuso do celular) o Lembra faz festa.
   1ª abertura do dia: vídeo do Lembra dando os parabéns (um de dois, sorteado por pessoa); acaba e entra no app. Depois, um selo de festa no canto
   que repete a comemoração. No dia seguinte tudo volta ao normal sozinho. */
import { store } from './store.js';

const hoje = () => { const d = new Date(); return `${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`; };
/* o que o Lembra fala no cartão do Início no dia do aniversário (troca a cada hora) */
export const FALAS_NIVER = [
  'Hoje é seu dia! Já separei o chapéu de festa 🥳',
  'Parabéns! Hoje eu só lembro de coisa boa 🎂',
  'Toquei o sino mais alto hoje: é seu aniversário! 🔔',
  'Hoje a agenda tem um compromisso só: ser feliz 🎉',
  'Já comeu bolo? Isso conta como compromisso cumprido 😋',
  'Mais um ano de você! O mundo tá mais bonito hoje ✨',
  'Hoje pode tudo: até esquecer de mim um pouquinho 😄',
  'Faz um pedido! Eu guardo segredo 🤫🎂',
]
const chaveDia = () => { const d = new Date(); return `lembra.niver.${d.getFullYear()}-${hoje()}`; };
export function ehNiver(birth = store.profile?.birth) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(birth || '')) return false;
  const md = birth.slice(5), h = hoje();
  if (md === h) return true;
  // nasceu em 29/02: comemora em 28/02 nos anos que não são bissextos
  const y = new Date().getFullYear(), bis = (y % 4 === 0 && y % 100 !== 0) || y % 400 === 0;
  return md === '02-29' && !bis && h === '02-28';
}

/* qual vídeo esta pessoa recebe: sorteado uma vez e guardado (uns veem o 1, outros o 2) */
function qualVideo() {
  let v = ''; try { v = localStorage.getItem('lembra.niver.v') || ''; } catch { /* ok */ }
  if (v !== '1' && v !== '2') { v = Math.random() < 0.5 ? '1' : '2'; try { localStorage.setItem('lembra.niver.v', v); } catch { /* ok */ } }
  return v;
}

/* vídeo de parabéns em tela cheia; ao acabar fecha sozinho e entra no app */
export function celebra() {
  document.querySelector('.niver')?.remove();
  const v = qualVideo();
  const el = document.createElement('div');
  el.className = 'niver niver--video'; el.setAttribute('role', 'dialog'); el.setAttribute('aria-label', 'Feliz aniversário');
  el.innerHTML = `<video class="niver__v" playsinline webkit-playsinline preload="auto" poster="media/niver/v${v}.jpg"><source src="media/niver/v${v}.mp4" type="video/mp4"></video>
    <button class="niver__som" type="button" hidden>🔊 Tocar com som</button>
    <button class="niver__x" type="button" aria-label="Fechar">✕</button>`;
  document.body.appendChild(el);
  const vid = el.querySelector('video'), som = el.querySelector('.niver__som');
  let foi = false;
  const fecha = () => { if (foi) return; foi = true; el.classList.remove('is-in'); el.classList.add('is-out'); setTimeout(() => { try { vid.pause(); } catch { /* ok */ } el.remove(); }, 650); selo(); };
  vid.addEventListener('timeupdate', () => { if (vid.duration && vid.currentTime >= vid.duration - 0.5) fecha(); });
  vid.addEventListener('ended', fecha);
  vid.addEventListener('error', fecha, true);
  setTimeout(() => { if (!foi && vid.currentTime === 0) fecha(); }, 8000); // não carregou: não prende a pessoa
  el.querySelector('.niver__x').onclick = fecha;
  // tenta com som; o celular bloqueou? toca sem som e oferece o botão de som
  const pr = vid.play();
  if (pr && pr.catch) pr.catch(() => { vid.muted = true; som.hidden = false; vid.play().catch(fecha); });
  som.onclick = () => { vid.muted = false; som.hidden = true; vid.play().catch(() => {}); };
  try { navigator.vibrate?.([60, 40, 60]); } catch { /* ok */ }
  requestAnimationFrame(() => el.classList.add('is-in'));
}

/* selo de festa (fica o dia todo): o Lembra de chapéu fala uma coisa nova a cada toque, solta confete
   e oferece rever o vídeo */
let fala = 0;
function confete(x, y) {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const C = ['#FF7A1A', '#FFD23F', '#FF4F8B', '#3DB8FF', '#7BE04B', '#B07CFF'];
  for (let i = 0; i < 26; i++) {
    const c = document.createElement('i'); c.className = 'niver-conf';
    const a = Math.random() * Math.PI * 2, r = 60 + Math.random() * 90;
    c.style.cssText = `left:${x}px;top:${y}px;background:${C[i % C.length]};--dx:${Math.cos(a) * r}px;--dy:${Math.sin(a) * r - 40}px;--rz:${Math.random() * 720 - 360}deg`;
    document.body.appendChild(c); setTimeout(() => c.remove(), 1100);
  }
}
function balao(s, txt) {
  document.querySelector('.niver-bal')?.remove();
  const b = document.createElement('div'); b.className = 'niver-bal'; b.setAttribute('role', 'status');
  b.innerHTML = `<p></p><button type="button">▶ Ver o vídeo de novo</button>`;
  b.querySelector('p').textContent = txt;
  b.querySelector('button').onclick = (e) => { e.stopPropagation(); b.remove(); celebra(); };
  document.body.appendChild(b);
  requestAnimationFrame(() => b.classList.add('is-in'));
  clearTimeout(balao.t); balao.t = setTimeout(() => { b.classList.remove('is-in'); setTimeout(() => b.remove(), 300); }, 7000);
}
function selo() {
  if (document.querySelector('.niver-selo') || !ehNiver()) return;
  const s = document.createElement('button');
  s.type = 'button'; s.className = 'niver-selo'; s.setAttribute('aria-label', 'É seu aniversário! Tocar no Lembra');
  s.innerHTML = '<img src="media/niver/lembra-bolo.webp" alt="" width="58" height="58"><span>🎂</span>';
  s.onclick = () => {
    const r = s.getBoundingClientRect(); confete(r.left + r.width / 2, r.top + r.height / 2);
    s.classList.remove('is-pulo'); void s.offsetWidth; s.classList.add('is-pulo');
    try { navigator.vibrate?.(30); } catch { /* ok */ }
    balao(s, FALAS_NIVER[fala++ % FALAS_NIVER.length]);
  };
  document.body.appendChild(s);
  // aparece já falando
  setTimeout(() => balao(s, FALAS_NIVER[(new Date().getHours()) % FALAS_NIVER.length]), 700); fala = new Date().getHours() + 1;
  // virou o dia: volta ao normal
  const t = setInterval(() => { if (!ehNiver()) { s.remove(); document.querySelector('.niver-bal')?.remove(); clearInterval(t); } }, 60e3);
}

/* chamado ao abrir o app (depois da abertura): só no dia do aniversário */
export function confereNiver() {
  if (!ehNiver()) return;
  let ja = false; try { ja = !!localStorage.getItem(chaveDia()); localStorage.setItem(chaveDia(), '1'); } catch { /* ok */ }
  if (ja || /[?&]niver=selo/.test(location.search)) selo(); else celebra();
}
