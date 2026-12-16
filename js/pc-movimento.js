/* Movimento da versão de computador (≥ 1100 px), como num programa instalado:
   - trocar de página: a tela nova entra com um deslize curto e os cartões aparecem em cascata;
   - menu lateral: uma pílula desliza até o item escolhido (em vez de piscar de um item para o outro);
   - janelas, toques e passar o mouse ficam no CSS (sobrio.css, bloco "computador: movimento").
   Tudo usa a animação nativa do navegador (roda na placa de vídeo) e respeita "reduzir movimento". */
const larga = () => typeof matchMedia === 'function' && matchMedia('(min-width: 1100px)').matches;
const calmo = () => typeof matchMedia === 'function' && matchMedia('(prefers-reduced-motion: reduce)').matches;
const EASE = 'cubic-bezier(.2,.8,.2,1)';
let ultimaAba = null;

/* cartões que entram em cascata (no máximo 14, para não demorar) */
const CARTOES = ':scope > .pcpainel > *, :scope > .pcpainel .pcstat, :scope > .pcpainel .pcrap__i, :scope > header, :scope > section, :scope > .block, :scope > .pfins > *, :scope > .glist, :scope > .plist';

export function entraPagina(view, aba) {
  if (!view || !larga() || calmo()) { ultimaAba = aba; return; }
  const trocou = ultimaAba !== null && ultimaAba !== aba; ultimaAba = aba;
  if (!trocou || !view.animate) return;
  view.animate([{ opacity: 0, transform: 'translate3d(0,10px,0)' }, { opacity: 1, transform: 'none' }], { duration: 300, easing: EASE });
  const L = [...view.querySelectorAll(CARTOES)].filter((e, i, a) => a.indexOf(e) === i && e.offsetParent !== null).slice(0, 14);
  L.forEach((el, i) => el.animate([{ opacity: 0, transform: 'translate3d(0,14px,0) scale(.985)' }, { opacity: 1, transform: 'none' }], { duration: 380, delay: 40 + i * 32, easing: EASE, fill: 'backwards' }));
}

/* pílula que desliza no menu lateral */
export function moveIndicador() {
  if (typeof document === 'undefined') return;
  const side = document.querySelector('.pcside'); if (!side) return;
  let ind = side.querySelector('.pcnav__ind');
  const on = side.querySelector('.pcnav__i.is-on');
  if (!ind) { ind = document.createElement('i'); ind.className = 'pcnav__ind'; ind.setAttribute('aria-hidden', 'true'); side.prepend(ind); }
  if (!on || !larga()) { ind.style.opacity = '0'; return; }
  const s = side.getBoundingClientRect(), r = on.getBoundingClientRect();
  const primeira = !ind.dataset.ok; ind.dataset.ok = '1';
  if (primeira || calmo()) ind.style.transition = 'none';
  ind.style.opacity = '1';
  ind.style.transform = `translate3d(${r.left - s.left + side.scrollLeft}px, ${r.top - s.top + side.scrollTop}px, 0)`;
  ind.style.width = `${r.width}px`; ind.style.height = `${r.height}px`;
  if (primeira || calmo()) requestAnimationFrame(() => { ind.style.transition = ''; });
}
