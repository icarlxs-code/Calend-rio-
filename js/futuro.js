/* Visual futurista (3.4.0): aurora, partículas, relógio da IA, anéis, contagem regressiva e animações.
   Só aparência: nenhuma função do app depende deste arquivo. "Reduzir movimento" desliga tudo que se mexe. */
const reduz = () => { try { return matchMedia('(prefers-reduced-motion: reduce)').matches; } catch (e) { return false; } };
const dois = (n) => (n < 10 ? '0' : '') + n;
const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
export const vibrar = (ms = 10) => { try { if (navigator.vibrate) navigator.vibrate(ms); } catch (e) { /* sem vibração neste aparelho */ } };

/* ---------- peças de tela (HTML) ---------- */
/* cartão PRÓXIMO: borda em gradiente, brilho que segue o dedo e contagem regressiva em segundos */
export function fxProximo({ rotulo, titulo, sub = '', alvo = 0, attrs = '', tag = 'button' }) {
  const cd = alvo ? `<span class="fx-prox__cd" data-fx-cd="${alvo}">--:--:--</span><small>faltam</small>` : '';
  return `<${tag} class="fx-prox" ${attrs} aria-label="${esc(`Próximo: ${titulo}`)}"><span class="fx-prox__in"><i class="fx-prox__brilho" aria-hidden="true"></i>
    <span class="fx-prox__ic" aria-hidden="true"><svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9"/><path d="M10 21h4"/></svg></span>
    <span class="fx-prox__tx"><small class="fx-prox__rot">${esc(rotulo)}</small><b>${esc(titulo)}</b>${sub ? `<em>${esc(sub)}</em>` : ''}</span>
    <span class="fx-prox__tm">${cd}</span></span></${tag}>`;
}
/* anel do dia + gráfico que se desenha (a curva é só o ritmo do dia; o ponto marca o "agora") */
export function fxDia({ feitos, total, rotulo = 'DO DIA' }) {
  const pct = total ? Math.round((feitos / total) * 100) : 0, d = new Date(), x = Math.round(Math.min(1, Math.max(0, (d.getHours() * 60 + d.getMinutes() - 360) / 1080)) * 180);
  return `<section class="fx-dia" aria-label="Seu dia"><i class="fx-varre" aria-hidden="true"></i>
    <div class="fx-anel"><svg width="104" height="104" viewBox="0 0 104 104" aria-hidden="true"><defs><linearGradient id="fxgAnel" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#FF6B1A"/><stop offset="1" stop-color="#FFC27A"/></linearGradient></defs>
      <circle cx="52" cy="52" r="44" fill="none" stroke="rgba(255,255,255,.08)" stroke-width="9"/>
      <circle class="fx-anel__v" cx="52" cy="52" r="44" fill="none" stroke="url(#fxgAnel)" stroke-width="9" stroke-linecap="round" stroke-dasharray="276.5" transform="rotate(-90 52 52)" style="--off:${(276.5 * (1 - (total ? feitos / total : 0))).toFixed(1)}"/></svg>
      <span class="fx-anel__n"><b data-fx-num="${pct}" data-fmt="pct">${pct}%</b><small>${esc(rotulo)}</small></span></div>
    <div class="fx-dia__g"><p>${feitos} de ${total} feitos hoje</p>
      <svg width="100%" height="54" viewBox="0 0 180 54" preserveAspectRatio="none" aria-hidden="true"><defs><linearGradient id="fxgArea" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="rgba(255,138,61,.45)"/><stop offset="1" stop-color="rgba(255,138,61,0)"/></linearGradient></defs>
      <path d="M0 46 C 20 44, 28 30, 45 32 S 70 12, 90 18 S 120 40, 135 30 S 165 8, 180 14 L180 54 L0 54 Z" fill="url(#fxgArea)"/>
      <path class="fx-linha" d="M0 46 C 20 44, 28 30, 45 32 S 70 12, 90 18 S 120 40, 135 30 S 165 8, 180 14" fill="none" stroke="#FF8A3D" stroke-width="2.5" stroke-linecap="round"/>
      <line x1="${x}" y1="0" x2="${x}" y2="54" stroke="#B79CFF" stroke-width="1.5" stroke-dasharray="3 3"/><circle cx="${x}" cy="24" r="4" fill="#B79CFF" style="filter:drop-shadow(0 0 6px #8B5CF6)"/></svg>
      <small>ritmo de hoje · agora</small></div></section>`;
}
/* Trabalho: previsto do dia (R$ que anima) e barras de ocupação por hora */
export function fxPrevisto({ valor, feitos, total, porHora }) {
  const max = Math.max(1, ...porHora), agora = Math.min(10, Math.max(0, new Date().getHours() - 8));
  const barras = porHora.map((v, i) => `<span class="fx-bar${i === agora ? ' is-agora' : i < agora ? ' is-passou' : ''}" style="height:${Math.max(6, Math.round((v / max) * 60))}px;animation-delay:${(0.1 + i * 0.04).toFixed(2)}s"></span>`).join('');
  return `<section class="fx-dia fx-dia--t" aria-label="Seu dia de trabalho"><i class="fx-varre" aria-hidden="true"></i>
    <div class="fx-prev"><div><small>PREVISTO HOJE</small><b data-fx-num="${Math.round(valor)}" data-fmt="brl">R$ ${Math.round(valor).toLocaleString('pt-BR')}</b></div><div class="fx-prev__d"><b>${feitos}/${total}</b><small>atendimentos</small></div></div>
    <div class="fx-barras" aria-label="Ocupação por hora">${barras}</div><div class="fx-horas"><span>08h</span><span>13h</span><span>18h</span></div></section>`;
}
/* gráfico de 7 dias (Ritmo / Caixa) */
export function fxSemana({ titulo, variacao = '', valores, rotulos, fmt = (v) => String(v) }) {
  const max = Math.max(1, ...valores);
  return `<section class="fx-sem"><div class="fx-sem__t"><b>${esc(titulo)}</b><small>${esc(variacao)}</small></div>
    <div class="fx-sem__g">${valores.map((v, i) => `<div><small class="${i === valores.length - 1 ? 'is-hoje' : ''}">${esc(fmt(v))}</small><span class="fx-bar${i === valores.length - 1 ? ' is-hoje' : ''}" style="height:${Math.max(8, Math.round((v / max) * 112))}px;animation-delay:${(0.1 + i * 0.06).toFixed(2)}s"></span></div>`).join('')}</div>
    <div class="fx-sem__l">${rotulos.map((r) => `<span>${esc(r)}</span>`).join('')}</div></section>`;
}


/* Trabalho: linha do tempo do dia com a linha "agora" */
export function fxLinha(itens, hoje) {
  const ord = [...itens].sort((a, b) => (a.time || '99').localeCompare(b.time || '99')), d = new Date(), agoraM = d.getHours() * 60 + d.getMinutes();
  const min = (x) => { const [h, m] = String(x || '').split(':').map(Number); return Number.isFinite(h) ? h * 60 + (m || 0) : -1; };
  const marca = `<div class="fx-agora" aria-label="Agora"><span>${dois(d.getHours())}:${dois(d.getMinutes())}</span><i></i><u></u></div>`;
  let ok = !hoje, html = '';
  ord.forEach((o) => {
    if (!ok && min(o.time) > agoraM) { ok = true; html += marca; }
    html += `<button class="fx-ev${o.feito ? ' fx-ev--d' : ''}" ${o.attrs}><span class="fx-ev__h">${o.time ? esc(o.time.slice(0, 5)) : '—'}</span><i class="fx-ev__p" style="background:${o.cor};box-shadow:0 0 12px ${o.cor}"></i><span class="fx-ev__c"><b>${esc(o.titulo)}</b>${o.sub ? `<small>${esc(o.sub)}</small>` : ''}</span></button>`;
  });
  if (!ok) html += marca;
  return `<div class="fx-tl">${html}</div>`;
}
/* Trabalho: Caixa com contadores em R$ e barras da semana */
export function fxCaixa({ hoje, semana, mes, dias, rotulos, dica }) {
  const brl0 = (v) => 'R$ ' + Math.round(v).toLocaleString('pt-BR');
  const c = (t, v) => `<div><small>${t}</small><b data-fx-num="${Math.round(v)}" data-fmt="brl">${brl0(v)}</b></div>`;
  return `<section class="fx-caixa" aria-label="Caixa"><div class="fx-caixa__c">${c('HOJE', hoje)}${c('SEMANA', semana)}${c('MÊS', mes)}</div>
    ${fxSemana({ titulo: 'Caixa da semana', variacao: brl0(semana), valores: dias, rotulos, fmt: (v) => (v >= 1000 ? (v / 1000).toFixed(1).replace('.', ',') + 'k' : String(Math.round(v))) })}
    ${dica ? `<p class="fx-dica"><i></i>${esc(dica)}</p>` : ''}</section>`;
}

/* ---------- vida do app ---------- */
let pronto = false;
const fmt = { brl: (n) => 'R$ ' + Math.round(n).toLocaleString('pt-BR'), pct: (n) => Math.round(n) + '%', int: (n) => String(Math.round(n)) };
function conta(el) {
  if (el.dataset.fxOk) return; el.dataset.fxOk = '1';
  const alvo = Number(el.dataset.fxNum) || 0, f = fmt[el.dataset.fmt] || fmt.int;
  if (reduz() || !alvo) { el.textContent = f(alvo); return; }
  const t0 = performance.now();
  const passo = (t) => { const p = Math.min(1, (t - t0) / 1100); el.textContent = f(alvo * (1 - Math.pow(1 - p, 3))); if (p < 1) requestAnimationFrame(passo); };
  requestAnimationFrame(passo);
}
function relogio() {
  const d = new Date(), h = `${dois(d.getHours())}:${dois(d.getMinutes())}`;
  const el = document.querySelector('.fx-ia span'); if (el && el.textContent !== `IA · ${h}`) el.textContent = `IA · ${h}`;
  const agora = Date.now();
  document.querySelectorAll('[data-fx-cd]').forEach((c) => {
    const s = Math.max(0, Math.floor((Number(c.dataset.fxCd) - agora) / 1000));
    c.textContent = `${dois(Math.floor(s / 3600))}:${dois(Math.floor((s % 3600) / 60))}:${dois(s % 60)}`;
  });
}
function tabbar() {
  const tb = document.querySelector('.tabbar'); if (!tb) return;
  let ind = tb.querySelector('.fx-ind');
  if (!ind) { ind = document.createElement('span'); ind.className = 'fx-ind'; ind.setAttribute('aria-hidden', 'true'); tb.prepend(ind); }
  const on = tb.querySelector('.tabbar__btn.is-on');
  if (!on) { ind.style.opacity = '0'; return; }
  const r = on.getBoundingClientRect(), t = tb.getBoundingClientRect();
  ind.style.opacity = '1'; ind.style.transform = `translateX(${Math.round(r.left - t.left + r.width / 2 - 27)}px)`;
}
function topo() {
  if (!document.querySelector('.fx-ia')) {
    const p = document.createElement('div'); p.className = 'fx-ia'; p.setAttribute('aria-hidden', 'true'); p.innerHTML = '<i></i><span>IA</span>'; document.body.appendChild(p);
  }
}
function fundo() {
  if (document.getElementById('fx-fundo')) return;
  const f = document.createElement('div'); f.id = 'fx-fundo'; f.setAttribute('aria-hidden', 'true');
  let ps = '';
  for (let i = 0; i < 16; i++) { const a = Math.abs(Math.sin(i * 12.9898) * 43758.5453 % 1), b = Math.abs(Math.sin(i * 78.233) * 12345.678 % 1); ps += `<span style="left:${Math.round(a * 100)}%;top:${Math.round(55 + b * 45)}%;width:${2 + Math.round(b * 3)}px;height:${2 + Math.round(b * 3)}px;background:${i % 3 === 0 ? '#B79CFF' : '#FFB070'};box-shadow:0 0 8px ${i % 3 === 0 ? '#B79CFF' : '#FFB070'};animation-duration:${(6 + a * 6).toFixed(1)}s;animation-delay:${(-b * 8).toFixed(1)}s"></span>`; }
  f.innerHTML = `<div class="fx-a1"></div><div class="fx-a2"></div><div class="fx-chao"></div>${ps}`;
  document.body.prepend(f);
  if (!reduz()) addEventListener('pointermove', (e) => { f.style.setProperty('--px', ((e.clientX / innerWidth - 0.5) * -14).toFixed(1) + 'px'); f.style.setProperty('--py', ((e.clientY / innerHeight - 0.5) * -14).toFixed(1) + 'px'); }, { passive: true });
}
/* check: estouro de partículas e vibração (o app já marca como feito; aqui só entra o brilho) */
function estouro(btn) {
  if (reduz() || !btn.classList.contains('is-on')) return;
  const cores = ['#FFC27A', '#FF8A3D', '#B79CFF'], pts = [[0, -26], [22, -14], [22, 14], [0, 26], [-22, 14], [-22, -14]];
  const a = document.createElement('i'); a.className = 'fx-anelcheck'; btn.appendChild(a);
  pts.forEach((p, i) => { const s = document.createElement('i'); s.className = 'fx-estouro'; s.style.cssText = `--bx:${p[0]}px;--by:${p[1]}px;background:${cores[i % 3]}`; btn.appendChild(s); });
  setTimeout(() => btn.querySelectorAll('.fx-anelcheck,.fx-estouro').forEach((n) => n.remove()), 800);
}
function entrada(dir) {
  const app = document.getElementById('app'); if (!app || reduz()) return;
  app.classList.remove('fx-ent-d', 'fx-ent-e', 'fx-ent'); void app.offsetWidth;
  app.classList.add('fx-ent', dir > 0 ? 'fx-ent-d' : 'fx-ent-e'); clearTimeout(entrada.t); entrada.t = setTimeout(() => app.classList.remove('fx-ent', 'fx-ent-d', 'fx-ent-e'), 1100);
}
function varre() {
  document.querySelectorAll('[data-fx-num]').forEach(conta);
  tabbar(); topo(); relogio();
}
export function iniciaFuturo() {
  if (pronto) return; pronto = true;
  try { document.documentElement.dataset.theme = 'dark'; } catch (e) { /* ignora */ }
  document.documentElement.classList.add('fx');
  const go = () => { fundo(); topo(); const app = document.getElementById('app') || document.body; let q = 0; new MutationObserver(() => { if (!q) q = requestAnimationFrame(() => { q = 0; varre(); }); }).observe(app, { childList: true, subtree: true, attributes: true, attributeFilter: ['class'] }); varre(); setInterval(relogio, 1000); };
  if (document.body) go(); else addEventListener('DOMContentLoaded', go);
  addEventListener('resize', tabbar);
  document.addEventListener('click', (ev) => {
    const chk = ev.target.closest?.('.prow__check, .fx-check'); if (chk) { vibrar(chk.classList.contains('is-on') ? 8 : [12, 40, 18]); setTimeout(() => { const id = chk.dataset.id, novo = id ? document.querySelector(`.prow__check[data-id="${CSS.escape(id)}"]`) : chk; if (novo) estouro(novo); }, 80); return; }
    const t = ev.target.closest?.('.tabbar__btn, [data-action="space"]'); if (!t) return;
    const bs = [...document.querySelectorAll('.tabbar__btn')], i0 = bs.findIndex((b) => b.classList.contains('is-on')), i1 = bs.indexOf(t);
    vibrar(8); entrada(t.dataset.action === 'space' ? (t.dataset.space === 'work' ? -1 : 1) : (i1 >= i0 ? 1 : -1));
  }, true);
  /* o cartão PRÓXIMO se inclina e o brilho segue o dedo */
  document.addEventListener('pointermove', (e) => { const c = e.target.closest?.('.fx-prox'); if (!c || reduz()) return; const r = c.getBoundingClientRect(); if (!r.width) return; const x = (e.clientX - r.left) / r.width - 0.5, y = (e.clientY - r.top) / r.height - 0.5; c.style.transform = `perspective(800px) rotateX(${(y * -10).toFixed(2)}deg) rotateY(${(x * 12).toFixed(2)}deg)`; c.style.setProperty('--bx', Math.round((x + 0.5) * 100) + '%'); c.style.setProperty('--by', Math.round((y + 0.5) * 100) + '%'); }, { passive: true });
  document.addEventListener('pointerout', (e) => { const c = e.target.closest?.('.fx-prox'); if (c && !c.contains(e.relatedTarget)) { c.style.transform = ''; } }, { passive: true });
}

/* ---------- Anotar: orbe de voz ---------- */
export function vozHtml() {
  const ondas = Array.from({ length: 17 }, (_, w) => `<span style="height:${8 + Math.round(Math.abs(Math.sin(w * 1.7)) * 24)}px;background:${w % 2 ? '#FFB547' : '#FF8A3D'};animation-duration:${(0.6 + (w % 4) * 0.15).toFixed(2)}s;animation-delay:${(w * 0.05).toFixed(2)}s"></span>`).join('');
  return `<div class="fx-voz" data-voz><p class="fx-voz__rot" data-voz-rot>TOQUE E FALE</p>
    <button type="button" class="fx-orb" data-voz-orb aria-label="Falar o que lembrar"><i class="o-halo"></i><i class="o-anel"></i><i class="o-fundo"></i><i class="o-nucleo"></i><i class="o-eco"></i><i class="o-eco"></i><i class="o-eco"></i>
      <i class="o-mic" aria-hidden="true"><svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="9" y="3" width="6" height="12" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3"/></svg></i></button>
    <div class="fx-ondas" aria-hidden="true">${ondas}</div></div>`;
}
/* usa o reconhecimento de voz do aparelho (quando existe) e escreve no campo do título; sem ele, o toque só leva ao campo */
export function ligaVoz(el, campo, aoMudar) {
  const caixa = el.querySelector('[data-voz]'), orb = el.querySelector('[data-voz-orb]'), rot = el.querySelector('[data-voz-rot]'); if (!caixa || !orb || !campo) return;
  const Rec = window.SpeechRecognition || window.webkitSpeechRecognition; let rec = null, ouvindo = false;
  const estado = (on, txt) => { ouvindo = on; caixa.classList.toggle('is-on', on); orb.classList.toggle('is-on', on); if (rot) rot.textContent = txt; };
  orb.addEventListener('click', () => {
    vibrar(15);
    if (!Rec) { campo.focus(); if (rot) rot.textContent = 'ESCREVA ABAIXO'; return; }
    if (ouvindo && rec) { try { rec.stop(); } catch (e) { /* já parou */ } return; }
    try {
      rec = new Rec(); rec.lang = 'pt-BR'; rec.interimResults = true; rec.continuous = false;
      rec.onresult = (ev) => { let t = ''; for (let i = 0; i < ev.results.length; i++) t += ev.results[i][0].transcript; campo.value = t.charAt(0).toUpperCase() + t.slice(1); aoMudar && aoMudar(); };
      rec.onend = () => { estado(false, campo.value ? 'ENTENDI' : 'TOQUE E FALE'); vibrar(6); aoMudar && aoMudar(); };
      rec.onerror = () => estado(false, 'NÃO CONSEGUI OUVIR');
      estado(true, 'OUVINDO…'); rec.start();
    } catch (e) { estado(false, 'ESCREVA ABAIXO'); campo.focus(); }
  });
}
export function toastFx(texto) {
  const old = document.querySelector('.fx-toast'); if (old) old.remove();
  const t = document.createElement('div'); t.className = 'fx-toast'; t.setAttribute('role', 'status'); t.innerHTML = `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#34D399" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>${esc(texto)}`;
  document.body.appendChild(t); setTimeout(() => t.remove(), 2700);
}
