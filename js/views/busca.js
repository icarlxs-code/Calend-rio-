/* Campo "Buscar" no topo de Organizar e Ajustes: filtra a própria tela enquanto você digita.
   Cada bloco da página aparece só se tiver o que foi digitado (sem acento, sem maiúscula). */
import { icon } from '../icons.js';

const norm = (t) => String(t || '').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '');

export const buscaHtml = (ph) => `<label class="busca">${icon('search', 18)}<input type="search" data-busca placeholder="${ph}" autocomplete="off" enterkeyhint="search"></label><p class="busca__nada" hidden>Nada com esse nome. Tente outra palavra.</p>`;

function filtra(input) {
  const page = input.closest('.page'); if (!page) return;
  const q = norm(input.value.trim());
  const texto = (el) => norm(`${el.textContent} ${el.dataset.k || ''}`);
  let achou = 0;
  const filhos = [...page.children].filter((el) => !el.classList.contains('busca') && !el.classList.contains('busca__nada'));
  for (const el of filhos) {
    if (el.hasAttribute('data-busca-sec')) continue;
    const SEL = '[data-busca-item], .glist__row, .acc, .pfin';
    const itens = el.matches(SEL) && !el.querySelector('[data-busca-item], .glist__row, .pfin') ? [el] : [...el.querySelectorAll(SEL)].filter((it) => !it.parentElement.closest(SEL) || it.parentElement.closest(SEL) === el);
    if (itens.length) {
      let n = 0;
      for (const it of itens) { const ok = !q || texto(it).includes(q); if (it !== el) it.hidden = !ok; n += ok; }
      el.hidden = !!q && !n; achou += n;
    } else {
      const ok = !q || texto(el).includes(q);
      el.hidden = !!q && !ok; if (q && ok && el.offsetHeight > 4) achou++;
    }
  }
  // título da seção só aparece se algo depois dele (até o próximo título) apareceu
  for (const h of page.querySelectorAll(':scope > [data-busca-sec]')) {
    let vis = false;
    for (let n = h.nextElementSibling; n && !n.hasAttribute('data-busca-sec'); n = n.nextElementSibling) if (!n.hidden && !n.classList.contains('busca__nada')) { vis = true; break; }
    h.hidden = !!q && !vis;
  }
  const nada = page.querySelector('.busca__nada'); if (nada) nada.hidden = !q || achou > 0;
}

if (typeof document !== 'undefined') document.addEventListener('input', (e) => { if (e.target?.matches?.('[data-busca]')) filtra(e.target); });
