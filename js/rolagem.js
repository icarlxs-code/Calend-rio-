/* Rolagem guardada por aba, sem "pular" na volta.
   Antes a volta usava só o número de pixels: se a tela crescia enquanto carregava (stories no topo,
   cartões, fotos, listas longas que ainda não foram desenhadas), a pessoa voltava ~100 px fora do lugar.
   Agora guardamos também QUAL item estava no topo da tela (âncora) e quantos pixels ele estava abaixo
   do topo. Na volta, enquanto a tela ainda se acomoda, o item é recolocado no mesmo lugar.
   Para na hora em que a pessoa toca ou rola: nunca briga com o dedo. */

// itens que identificam um ponto da tela (em ordem de preferência)
const CANDIDATOS = '[data-id], [data-abre], [data-k], [data-m], [data-ev], [data-date], .block__title, h2, h3, section';
const ATRIBUTOS = ['data-id', 'data-abre', 'data-k', 'data-m', 'data-ev', 'data-date', 'data-action'];

/** "assinatura" estável de um elemento: tag + atributos de dados + começo do texto */
export function assinatura(el) {
  if (!el || !el.tagName) return '';
  const a = ATRIBUTOS.map((k) => (el.getAttribute?.(k) ? `${k}=${el.getAttribute(k)}` : '')).filter(Boolean).join('&');
  const t = String(el.textContent || '').replace(/\s+/g, ' ').trim().slice(0, 40);
  return `${el.tagName.toLowerCase()}|${a}|${a ? '' : t}`;
}

/** escolhe a âncora: o primeiro candidato visível cujo topo está abaixo da faixa fixa do topo */
export function escolheAncora(lista, topoLivre = 0) {
  let melhor = null;
  for (const el of lista) {
    const r = el.getBoundingClientRect();
    if (!r.height || r.top < topoLivre - 1) continue;
    if (!melhor || r.top < melhor.r.top) melhor = { el, r };
  }
  if (!melhor) return null;
  const sig = assinatura(melhor.el);
  // repetição da mesma assinatura (ex.: dois títulos iguais): guarda qual delas era
  const iguais = lista.filter((x) => assinatura(x) === sig);
  return { sig, n: Math.max(0, iguais.indexOf(melhor.el)), dy: melhor.r.top };
}

export function achaAncora(lista, ancora) {
  if (!ancora) return null;
  const iguais = lista.filter((x) => assinatura(x) === ancora.sig);
  return iguais[ancora.n] || iguais[0] || null;
}

/** quanto rolar (positivo = descer) para a âncora voltar ao mesmo lugar; null se não achou */
export function correcao(lista, ancora) {
  const el = achaAncora(lista, ancora);
  if (!el) return null;
  const top = el.getBoundingClientRect().top;
  return Math.round(top - ancora.dy);
}

const raiz = () => document.getElementById('view');
const lista = () => { const v = raiz(); return v ? [...v.querySelectorAll(CANDIDATOS)] : []; };
// a barra de cima fica presa no topo em algumas telas: a âncora é o que aparece logo abaixo dela
const topoLivre = () => { const h = raiz()?.querySelector(':scope > header'); const r = h?.getBoundingClientRect(); return r && getComputedStyle(h).position === 'sticky' ? Math.max(0, r.bottom) : 0; };

/** foto do ponto atual da aba: { y, ancora } */
export function guarda() {
  const y = window.scrollY || 0;
  let ancora = null;
  try { if (y > 0) ancora = escolheAncora(lista(), topoLivre()); } catch { /* ok */ }
  return { y, ancora };
}

let _vez = 0;
/** volta para o ponto guardado e segura lá enquanto a tela se acomoda (stories, fotos e cartões chegando),
    por até ~2,5 s ou até o primeiro toque/rolagem da pessoa */
export function restaura(ponto, { ms = 2500 } = {}) {
  const vez = ++_vez;
  const y = Math.max(0, ponto?.y || 0);
  window.scrollTo(0, y);
  if (!y) return;
  const ancora = ponto.ancora;
  let parou = false, el = null;
  const para = () => { parou = true; };
  const EVS = ['touchstart', 'wheel', 'keydown', 'pointerdown'];
  EVS.forEach((e) => addEventListener(e, para, { passive: true, once: true, capture: true }));
  const solta = () => EVS.forEach((e) => removeEventListener(e, para, { capture: true }));
  const fim = Date.now() + ms;
  const passo = () => {
    if (parou || vez !== _vez || Date.now() > fim) { solta(); return; }
    let d = null;
    try {
      // a âncora é procurada uma vez; só de novo se a tela foi redesenhada (o elemento saiu da página)
      if (ancora && (!el || !el.isConnected)) el = achaAncora(lista(), ancora);
      if (el) d = Math.round(el.getBoundingClientRect().top - ancora.dy);
    } catch { d = null; }
    if (d == null) d = y - Math.round(window.scrollY); // sem âncora: pelo menos o número de pixels
    if (Math.abs(d) > 1) window.scrollBy(0, d);
    requestAnimationFrame(passo);
  };
  requestAnimationFrame(passo);
}
/** cancela qualquer volta em andamento (ex.: tocou na aba em que já está e foi para o topo) */
export function cancela() { _vez++; }
