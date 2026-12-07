/* Tela da ficha (perguntas opcionais do tipo de compromisso) dentro do editor do Pessoal. */
import { detectaTipo, tipoDe, limpaFicha, valorTxt } from './fichas.js';
import { esc } from './utils.js';
import { icon } from './icons.js';

export const fichaHtml = () => '<div class="fgroup pfx" data-ficha hidden></div>';

function campoHtml(c, v) {
  if (c.tipo === 'um' || c.tipo === 'multi') {
    const sel = c.tipo === 'multi' ? new Set(Array.isArray(v) ? v : []) : new Set(v ? [v] : []);
    return `<div class="pfx__f"><span class="pfx__l">${esc(c.l)}${c.tipo === 'multi' ? ' <em>pode marcar vários</em>' : ''}</span><div class="pfx__ops" data-campo="${c.k}" data-tipo="${c.tipo}">${c.ops.map((o) => `<button type="button" class="pfx__o${sel.has(o) ? ' is-on' : ''}" data-op="${esc(o)}" aria-pressed="${sel.has(o)}">${sel.has(o) ? icon('check', 13) : ''}${esc(o)}</button>`).join('')}</div></div>`;
  }
  if (c.tipo === 'num') {
    return `<div class="pfx__f pfx__f--num"><span class="pfx__l">${esc(c.l)}</span><span class="pfx__num" data-campo="${c.k}" data-tipo="num" data-min="${c.min ?? 0}" data-max="${c.max ?? 99}" data-passo="${c.passo || 1}"><button type="button" data-n="-1" aria-label="Menos">${icon('minus', 14)}</button><b data-nv>${v === undefined || v === '' ? '—' : esc(String(v))}</b><button type="button" data-n="1" aria-label="Mais">${icon('plus', 14)}</button></span></div>`;
  }
  return `<label class="pfx__f"><span class="pfx__l">${esc(c.l)}</span><input class="input pfx__in" data-campo="${c.k}" data-tipo="texto" value="${esc(v || '')}" placeholder="${esc(c.ph || '')}" maxlength="80" autocomplete="off"></label>`;
}

/* liga a ficha ao campo de título. Devolve () => ficha para salvar ({ tipo, v } ou null) */
export function ligaFicha(el, inputTitulo, { inicial = null, cat = () => '', pronome = '', aoEscolher = null } = {}) {
  const box = el.querySelector('[data-ficha]'); if (!box) return { valor: () => null, tipo: () => null, redetecta() {} };
  const guardados = new Map(); // valores por tipo (se a pessoa troca o título e volta, não perde)
  if (inicial?.tipo) guardados.set(inicial.tipo, { ...(inicial.v || {}) });
  let tipo = inicial?.tipo ? tipoDe(inicial.tipo) : null, fechado = false, manual = !!inicial?.tipo;
  const vals = () => { if (!tipo) return {}; if (!guardados.has(tipo.k)) guardados.set(tipo.k, {}); return guardados.get(tipo.k); };
  const desenha = () => {
    const mostra = tipo && tipo.campos.length && !fechado;
    box.hidden = !mostra;
    if (!mostra) { box.innerHTML = ''; return; }
    const v = vals(), feitos = tipo.campos.filter((c) => valorTxt(c, v[c.k])).length;
    box.style.setProperty('--fx1', tipo.g[0]); box.style.setProperty('--fx2', tipo.g[1]);
    box.innerHTML = `<div class="pfx__h"><span class="pfx__ic">${icon(tipo.ic, 18)}</span><span class="pfx__t"><b>${esc(tipo.nome)}: detalhes</b><small>${feitos ? `${feitos} de ${tipo.campos.length} preenchidos` : 'Opcional · ajuda o Lembra a te lembrar do jeito certo'}</small></span><button type="button" class="pfx__x" data-fx-x aria-label="Esconder os detalhes">${icon('x', 16)}</button></div>
      <div class="pfx__c">${tipo.campos.map((c) => campoHtml(c, v[c.k])).join('')}</div>`;
  };
  const conta = () => { const v = vals(), n = tipo ? tipo.campos.filter((c) => valorTxt(c, v[c.k])).length : 0; const s = box.querySelector('.pfx__t small'); if (s) s.textContent = n ? `${n} de ${tipo.campos.length} preenchidos` : 'Opcional · ajuda o Lembra a te lembrar do jeito certo'; };
  box.addEventListener('click', (e) => {
    if (e.target.closest('[data-fx-x]')) { fechado = true; desenha(); return; }
    const o = e.target.closest('[data-op]');
    if (o) {
      const g = o.closest('[data-campo]'), k = g.dataset.campo, v = vals();
      if (g.dataset.tipo === 'multi') { const S = new Set(v[k] || []); S.has(o.dataset.op) ? S.delete(o.dataset.op) : S.add(o.dataset.op); v[k] = [...S]; }
      else v[k] = v[k] === o.dataset.op ? '' : o.dataset.op;
      const on = g.dataset.tipo === 'multi' ? (v[k] || []) : [v[k]];
      g.querySelectorAll('[data-op]').forEach((b) => { const ok = on.includes(b.dataset.op); b.classList.toggle('is-on', ok); b.setAttribute('aria-pressed', ok); b.innerHTML = `${ok ? icon('check', 13) : ''}${esc(b.dataset.op)}`; });
      if (aoEscolher && on.includes(o.dataset.op)) aoEscolher({ tipo: tipo.k, campo: k, valor: o.dataset.op });
      conta(); return;
    }
    const n = e.target.closest('[data-n]');
    if (n) {
      const g = n.closest('[data-campo]'), k = g.dataset.campo, v = vals(), mn = Number(g.dataset.min), mx = Number(g.dataset.max), p = Number(g.dataset.passo) || 1;
      const atual = v[k] === undefined || v[k] === '' ? null : Number(v[k]);
      let nv = atual === null ? (Number(n.dataset.n) > 0 ? Math.max(mn, p > 1 ? 60 : 1) : null) : atual + Number(n.dataset.n) * p;
      if (nv !== null && nv < mn) nv = null; if (nv !== null) nv = Math.min(mx, nv);
      v[k] = nv === null ? '' : nv; g.querySelector('[data-nv]').textContent = nv === null ? '—' : String(nv); conta();
    }
  });
  box.addEventListener('input', (e) => { const i = e.target.closest('[data-tipo="texto"]'); if (!i) return; vals()[i.dataset.campo] = i.value; conta(); });
  const detecta = () => {
    if (manual && tipo) return; // a ficha de um lembrete já salvo continua a mesma
    const novo = detectaTipo(inputTitulo.value, { cat: cat(), pronome });
    if ((novo?.k || null) !== (tipo?.k || null)) { tipo = novo; fechado = false; desenha(); }
  };
  let tm; inputTitulo.addEventListener('input', () => { manual = false; clearTimeout(tm); tm = setTimeout(detecta, 220); });
  desenha(); if (!tipo) detecta();
  return {
    valor: () => (tipo ? limpaFicha(tipo.k, vals()) : null),
    tipo: () => tipo,
    redetecta: detecta,
  };
}
