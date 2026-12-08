/* Aniversário da pessoa: no dia (das 00h às 23h59, no fuso do celular) o Lembra faz festa.
   1ª abertura do dia: vídeo do Lembra dando os parabéns (um de dois, sorteado por pessoa); acaba e entra no app. Depois, um selo de festa no canto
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
