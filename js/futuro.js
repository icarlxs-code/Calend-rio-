/* Visual divertido (3.6.0): fundo branco, cores sólidas, cartões com borda e base, botões 3D e o mascote.
   Só aparência: nenhuma função do app depende deste arquivo. "Reduzir movimento" desliga tudo que se mexe.
   (O nome do arquivo ficou de versões anteriores; os nomes fx* também.) */
import { offensive } from './game.js';
const reduz = () => { try { return matchMedia('(prefers-reduced-motion: reduce)').matches; } catch (e) { return false; } };
const dois = (n) => (n < 10 ? '0' : '') + n;
const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
export const vibrar = (ms = 10) => { try { if (navigator.vibrate) navigator.vibrate(ms); } catch (e) { /* sem vibração neste aparelho */ } };
const SNH = (n) => `media/lp/snh-${n}.webp`;
const ICO = { sino: 'M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9M10 21h4', mic: 'M12 3a3 3 0 0 0-3 3v6a3 3 0 0 0 6 0V6a3 3 0 0 0-3-3zM5 11a7 7 0 0 0 14 0M12 18v3', moeda: 'M12 20.5a8.5 8.5 0 1 0 0-17 8.5 8.5 0 0 0 0 17zM14.5 9.5c-.5-1-1.5-1.5-2.5-1.5-1.4 0-2.5.8-2.5 2s1.1 1.7 2.5 2 2.5.8 2.5 2-1.1 2-2.5 2c-1 0-2-.5-2.5-1.5M12 6.5V8M12 16v1.5' };
const svg = (d, s = 28, sw = 2.4, c = '#fff') => `<svg width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="${c}" stroke-width="${sw}" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${d}"/></svg>`;
const CHAMA = (c1 = '#FF6B1A', c2 = '#FFC531', s = 26) => `<svg width="${s}" height="${s}" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2.5c1.2 4.2 5.5 5.6 5.5 10.6a5.5 5.5 0 0 1-11 0c0-2.8 1.6-3.9 2.2-5.6 1.1 1.6 1.7 2.2 2.8 2.2C11.3 7.3 10.8 5.2 12 2.5z" fill="${c1}"/><path d="M12 12.5c.6 1.6 2.4 2.2 2.4 4.1a2.4 2.4 0 0 1-4.8 0c0-1.2.7-1.8 1-2.5.5.6.8.9 1.2.9-.2-1-.3-1.6.2-2.5z" fill="${c2}"/></svg>`;

/* ---------- peças de tela (HTML) ---------- */
/* PRÓXIMO: cartão com ícone azul, rótulo, título e a contagem em segundos */
export function fxProximo({ rotulo, titulo, sub = '', alvo = 0, attrs = '', tag = 'button' }) {
  const cd = alvo ? `<span class="fx-prox__cd" data-fx-cd="${alvo}">--:--:--</span>` : '';
  return `<${tag} class="fx-prox dv-b3d" ${attrs} aria-label="${esc(`Próximo: ${titulo}`)}"><span class="fx-prox__ic" aria-hidden="true">${svg(ICO.sino, 30)}</span>
    <span class="fx-prox__tx"><small class="fx-prox__rot">${esc(rotulo)}</small><b>${esc(titulo)}</b>${sub ? `<em>${esc(sub)}</em>` : ''}</span>${cd}</${tag}>`;
}
/* Meta do dia: barra que enche e os 7 dias da sequência */
export function fxDia({ feitos, total, rotulo = '', semana = [] }) {
  const pct = total ? Math.round((feitos / total) * 100) : 0;
  const dias = semana.map((d) => `<div class="fx-sq__d"><span style="color:${d.hoje ? 'var(--dv-ot)' : 'var(--dv-text2)'}">${esc(d.letra)}</span><i class="${d.feito ? 'is-on' : ''}${d.hoje ? ' is-hoje' : ''}" role="img" aria-label="${esc(d.aria || '')}">${d.feito ? CHAMA('#fff', '#fff', 18) : ''}</i></div>`).join('');
  return `<section class="fx-dia" aria-label="Meta do dia" data-dv-meta="${feitos}/${total}"><div class="fx-dia__t"><h2>Meta do dia</h2><b>${feitos} de ${total} feitos${rotulo ? ' · ' + esc(rotulo) : ''}</b></div>
    <div class="fx-barra" role="progressbar" aria-label="Meta do dia" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${pct}"><i style="width:${pct}%"><u></u></i></div>${dias ? `<div class="fx-sq">${dias}</div>` : ''}</section>`;
}
/* Trabalho: quanto entra hoje, barra do que já foi atendido e as próximas horas */
export function fxPrevisto({ valor, feitos, total, porHora, valorFeito = 0 }) {
  const pct = valor ? Math.round((valorFeito / valor) * 100) : (total ? Math.round((feitos / total) * 100) : 0), h0 = Math.min(14, Math.max(8, new Date().getHours()));
  const horas = [0, 1, 2, 3, 4].map((i) => { const h = h0 + i, n = porHora[h - 8] || 0; return `<div class="fx-hr${n ? ' is-oc' : ''}" role="img" aria-label="${h} horas, ${n ? 'ocupado' : 'livre'}"><b>${dois(h)}h</b><small>${n ? 'Ocupado' : 'Livre'}</small></div>`; }).join('');
  return `<section class="fx-dia fx-dia--t" aria-label="Ganhos de hoje" data-dv-meta="${feitos}/${total}"><div class="fx-prev"><span class="fx-prev__ic" aria-hidden="true">${svg(ICO.moeda, 30)}</span><div><small>Hoje você recebe</small><b data-fx-num="${Math.round(valor)}" data-fmt="brl">R$ ${Math.round(valor).toLocaleString('pt-BR')}</b></div></div>
    <div class="fx-barra fx-barra--v" role="progressbar" aria-label="Atendimentos feitos" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${pct}"><i style="width:${pct}%"><u></u></i></div>
    <p class="fx-prev__m">${feitos} de ${total} atendimentos feitos</p><div class="fx-hrs">${horas}</div></section>`;
}
/* gráfico de 7 dias (Ritmo / Caixa) */
export function fxSemana({ titulo, variacao = '', valores, rotulos, fmt = (v) => String(v) }) {
  const max = Math.max(1, ...valores);
  return `<section class="fx-sem"><div class="fx-sem__t"><b>${esc(titulo)}</b><small>${esc(variacao)}</small></div>
    <div class="fx-sem__g">${valores.map((v, i) => `<div><small class="${i === valores.length - 1 ? 'is-hoje' : ''}">${esc(fmt(v))}</small><span class="fx-bar${i === valores.length - 1 ? ' is-hoje' : ''}" style="height:${Math.max(8, Math.round((v / max) * 96))}px;animation-delay:${(0.1 + i * 0.06).toFixed(2)}s"></span></div>`).join('')}</div>
    <div class="fx-sem__l">${rotulos.map((r) => `<span>${esc(r)}</span>`).join('')}</div></section>`;
}
/* Agenda/Trabalho: trilha com nós redondos e a marca "agora" com o mascote */
export function fxLinha(itens, hoje) {
  const ord = [...itens].sort((a, b) => (a.time || '99').localeCompare(b.time || '99')), d = new Date(), agoraM = d.getHours() * 60 + d.getMinutes();
  const min = (x) => { const [h, m] = String(x || '').split(':').map(Number); return Number.isFinite(h) ? h * 60 + (m || 0) : -1; };
  const marca = `<div class="fx-agora" aria-label="Agora"><img src="${SNH('acena')}" alt="" aria-hidden="true"><span>Agora · ${dois(d.getHours())}:${dois(d.getMinutes())}</span></div>`;
  let ok = !hoje, html = '';
  ord.forEach((o, i) => {
    if (!ok && min(o.time) > agoraM) { ok = true; html += marca; }
    html += `<button class="fx-ev${o.feito ? ' fx-ev--d' : ''}" style="animation-delay:${(0.05 * i).toFixed(2)}s" ${o.attrs}><i class="fx-ev__p" style="background:${o.cor || '#FF6B1A'}">${svg(o.icone || ICO.sino, 28, 2.6)}</i><span class="fx-ev__c"><small>${o.time ? esc(o.time.slice(0, 5)) : 'Qualquer hora'}</small><b>${esc(o.titulo)}</b>${o.sub ? `<em>${esc(o.sub)}</em>` : ''}</span></button>`;
  });
  if (!ok) html += marca;
  return `<div class="fx-tl">${html}</div>`;
}
/* Trabalho: Caixa com contadores em R$ e barras da semana */
export function fxCaixa({ hoje, semana, mes, dias, rotulos, dica }) {
  const brl0 = (v) => 'R$ ' + Math.round(v).toLocaleString('pt-BR');
  const c = (t, v) => `<div><small>${t}</small><b data-fx-num="${Math.round(v)}" data-fmt="brl">${brl0(v)}</b></div>`;
  return `<section class="fx-caixa" aria-label="Caixa"><div class="fx-caixa__c">${c('Hoje', hoje)}${c('Semana', semana)}${c('Mês', mes)}</div>
    ${fxSemana({ titulo: 'Caixa da semana', variacao: brl0(semana), valores: dias, rotulos, fmt: (v) => (v >= 1000 ? (v / 1000).toFixed(1).replace('.', ',') + 'k' : String(Math.round(v))) })}
    ${dica ? `<p class="fx-dica">${svg('M9 18h6M10 21h4M12 3a6 6 0 0 0-3.5 10.9V16h7v-2.1A6 6 0 0 0 12 3z', 26, 2.6, 'currentColor')}<span>${esc(dica)}</span></p>` : ''}</section>`;
}

/* ---------- vida do app ---------- */
let pronto = false;
const fmt = { brl: (n) => 'R$ ' + Math.round(n).toLocaleString('pt-BR'), pct: (n) => Math.round(n) + '%', int: (n) => String(Math.round(n)) };
function conta(el) {
  if (el.dataset.fxOk) return; el.dataset.fxOk = '1';
  const alvo = Number(el.dataset.fxNum) || 0, f = fmt[el.dataset.fmt] || fmt.int;
  if (reduz() || !alvo) { el.textContent = f(alvo); return; }
  const t0 = performance.now();
  const passo = (t) => { const p = Math.min(1, (t - t0) / 1000); el.textContent = f(alvo * (1 - Math.pow(1 - p, 3))); if (p < 1) requestAnimationFrame(passo); };
  requestAnimationFrame(passo);
}
function relogio() {
  const agora = Date.now();
  document.querySelectorAll('[data-fx-cd]').forEach((c) => {
    const s = Math.max(0, Math.floor((Number(c.dataset.fxCd) - agora) / 1000));
    c.textContent = `${dois(Math.floor(s / 3600))}:${dois(Math.floor((s % 3600) / 60))}:${dois(s % 60)}`;
  });
}
/* barra de baixo: o botão do meio vira o microfone */
function tabbar() {
  const fab = document.querySelector('.tabbar__fab'); if (!fab || fab.dataset.dv) return;
  // 4.1.0: escrever é o principal (a voz fica dentro da conversa): o botão do meio volta a ser o "+"
  fab.dataset.dv = '1'; fab.innerHTML = svg('M12 5v14M5 12h14', 30, 2.8); fab.setAttribute('aria-label', 'Anotar');
}
/* topo: a chama da sequência e a meta do dia, ao lado da chave Pessoal/Trabalho */
function topo() {
  let p = document.querySelector('.fx-ia');
  if (!p) { p = document.createElement('div'); p.className = 'fx-ia'; p.setAttribute('role', 'group'); p.setAttribute('aria-label', 'Sequência e meta do dia'); document.body.appendChild(p); }
  let n = 0; try { n = offensive().days; } catch (e) { /* sem dados ainda */ }
  const m = document.querySelector('[data-dv-meta]')?.dataset.dvMeta || '';
  const h = `<span class="fx-ia__s" aria-label="Sequência de ${n} ${n === 1 ? 'dia' : 'dias'}">${CHAMA('#FF6B1A', '#FFC531', 24)}<b>${n}</b></span>${m ? `<span class="fx-ia__m" aria-label="Meta do dia: ${m}"><svg width="22" height="22" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9" fill="#1E88E5"/><circle cx="12" cy="12" r="5.2" fill="#fff"/><circle cx="12" cy="12" r="2.4" fill="#1E88E5"/></svg><b>${m}</b></span>` : ''}`;
  if (p.dataset.h !== h) { p.dataset.h = h; p.innerHTML = h; }
  const inicio = !!document.querySelector('.tabbar__btn.is-on[data-tab="hoje"], .tabbar__btn.is-on[data-tab="p-hoje"]');
  p.classList.toggle('is-off', !inicio || p.dataset.rolou === '1');
}
/* check: confete e "+10" (o app já marca como feito; aqui só entra a festa) */
function estouro(btn) {
  if (reduz() || !btn.classList.contains('is-on')) return;
  const cores = ['#FF6B1A', '#FFC531', '#1E88E5', '#2E9E5B', '#E2560A', '#FFC9A3'];
  const w = document.createElement('span'); w.className = 'dv-festa'; w.setAttribute('aria-hidden', 'true');
  for (let i = 0; i < 12; i++) { const a = (i / 12) * Math.PI * 2, r = 30 + (i % 3) * 8, s = document.createElement('i'); s.style.cssText = `--bx:${Math.round(Math.cos(a) * r)}px;--by:${Math.round(Math.sin(a) * r)}px;--br:${(i * 47) % 360}deg;background:${cores[i % cores.length]};width:${i % 2 ? 7 : 5}px;height:${i % 2 ? 5 : 9}px;border-radius:${i % 3 ? 2 : 5}px`; w.appendChild(s); }
  const m = document.createElement('b'); m.textContent = '+10'; w.appendChild(m); btn.appendChild(w);
  setTimeout(() => w.remove(), 1000);
}
function entrada(dir) {
  /* 4.0.2: a troca de aba não apaga mais a tela inteira (era o "some e aparece" ao tocar nas abas) */
  if (document.documentElement.classList.contains('v4')) return;
  const app = document.getElementById('app'); if (!app || reduz()) return;
  app.classList.remove('fx-ent-d', 'fx-ent-e', 'fx-ent'); void app.offsetWidth;
  app.classList.add('fx-ent', dir > 0 ? 'fx-ent-d' : 'fx-ent-e'); clearTimeout(entrada.t); entrada.t = setTimeout(() => app.classList.remove('fx-ent', 'fx-ent-d', 'fx-ent-e'), 700);
}
function varre() { document.querySelectorAll('[data-fx-num]').forEach(conta); tabbar(); topo(); relogio(); }
export function iniciaFuturo() {
  if (pronto) return; pronto = true;
  document.documentElement.classList.add('dv', 'v4');
  const go = () => { topo(); const app = document.getElementById('app') || document.body; let q = 0; new MutationObserver(() => { if (!q) q = requestAnimationFrame(() => { q = 0; varre(); }); }).observe(app, { childList: true, subtree: true }); varre(); setInterval(relogio, 1000); };
  if (document.body) go(); else addEventListener('DOMContentLoaded', go);
  document.addEventListener('scroll', (e) => { const t = e.target, y = t === document ? (scrollY || 0) : (t.scrollTop || 0), p = document.querySelector('.fx-ia'); if (!p) return; const off = y > 40; if ((p.dataset.rolou === '1') !== off) { p.dataset.rolou = off ? '1' : '0'; topo(); } }, true);
  document.addEventListener('click', (ev) => {
    const chk = ev.target.closest?.('.prow__check, .fx-check'); if (chk) { vibrar(chk.classList.contains('is-on') ? 8 : [12, 40, 18]); setTimeout(() => { const id = chk.dataset.id, novo = id ? document.querySelector(`.prow__check[data-id="${CSS.escape(id)}"]`) : chk; if (novo) estouro(novo); }, 60); }
    const t = ev.target.closest?.('.tabbar__btn, [data-action="space"]'); if (!t) return;
    const bs = [...document.querySelectorAll('.tabbar__btn')], i0 = bs.findIndex((b) => b.classList.contains('is-on')), i1 = bs.indexOf(t);
    vibrar(8); entrada(t.dataset.action === 'space' ? (t.dataset.space === 'work' ? -1 : 1) : (i1 >= i0 ? 1 : -1));
  }, true);
}

/* ---------- Anotar: mascote ouvindo e microfone grande ---------- */
export function vozHtml() {
  const ondas = Array.from({ length: 17 }, (_, w) => `<span style="height:${8 + Math.round(Math.abs(Math.sin(w * 1.7)) * 24)}px;animation-delay:${(w * 0.06).toFixed(2)}s"></span>`).join('');
  return `<div class="fx-voz" data-voz><div class="fx-voz__m"><img src="${SNH('surpreso')}" alt="Mascote do Lembra ouvindo"><p class="fx-voz__rot" data-voz-rot aria-live="polite">Toque no microfone e fale</p></div>
    <div class="fx-orbw"><i class="o-eco" aria-hidden="true"></i><i class="o-eco" aria-hidden="true"></i><button type="button" class="fx-orb" data-voz-orb aria-label="Falar o que lembrar">${svg(ICO.mic, 46)}</button></div>
    <div class="fx-ondas" aria-hidden="true">${ondas}</div></div>`;
}
/* usa o reconhecimento de voz do aparelho (quando existe) e escreve no campo do título.
   4.0.2: { auto } liga o microfone na hora (toque no botão do meio); { aoFim } recebe o que foi dito.
   Sem reconhecimento, ou quando o iPhone não deixa (app na Tela de Início), o toque abre o teclado,
   que tem o próprio microfone de ditado. */
const VOZ_FALHA = 'lembra.vozFalha';
const vozFalhou = () => { try { return Date.now() - Number(localStorage.getItem(VOZ_FALHA) || 0) < 3 * 864e5; } catch { return false; } };
export function ligaVoz(el, campo, aoMudar, { auto = false, aoFim = null } = {}) {
  const caixa = el.querySelector('[data-voz]'), orb = el.querySelector('[data-voz-orb]'), rot = el.querySelector('[data-voz-rot]'); if (!caixa || !orb || !campo) return;
  const Rec = window.SpeechRecognition || window.webkitSpeechRecognition; let rec = null, ouvindo = false, erro = false, teclado = false;
  const estado = (on, txt) => { ouvindo = on; caixa.classList.toggle('is-on', on); orb.classList.toggle('is-on', on); if (rot) rot.textContent = txt; };
  const pedeTeclado = (txt) => { teclado = true; estado(false, txt || 'Toque no microfone do teclado e fale'); caixa.classList.add('is-teclado'); try { campo.focus(); } catch { /* sem foco */ } };
  const ouvir = () => {
    if (!Rec || vozFalhou()) return pedeTeclado();
    if (ouvindo && rec) { try { rec.stop(); } catch { /* já parou */ } return; }
    try {
      erro = false;
      rec = new Rec(); rec.lang = 'pt-BR'; rec.interimResults = true; rec.continuous = false; rec.maxAlternatives = 1;
      rec.onresult = (ev) => { let t = ''; for (let i = 0; i < ev.results.length; i++) t += ev.results[i][0].transcript; campo.value = t.charAt(0).toUpperCase() + t.slice(1); aoMudar && aoMudar(); };
      rec.onend = () => {
        vibrar(6); aoMudar && aoMudar();
        if (erro) return;
        const txt = campo.value.trim();
        if (txt && aoFim) { estado(false, 'Entendi!'); aoFim(txt, true); } else estado(false, txt ? 'Entendi!' : 'Não ouvi nada. Toque e fale de novo');
      };
      rec.onerror = (e) => {
        erro = true; const k = e && e.error;
        if (k === 'service-not-allowed' || k === 'not-allowed' || k === 'audio-capture') {
          if (k === 'service-not-allowed') { try { localStorage.setItem(VOZ_FALHA, String(Date.now())); } catch { /* ok */ } }
          teclado = true; caixa.classList.add('is-teclado');
          estado(false, k === 'not-allowed' ? 'O microfone está bloqueado para o Lembra. Toque aqui e use o microfone do teclado' : 'Toque aqui e use o microfone do teclado');
        } else estado(false, k === 'no-speech' ? 'Não ouvi nada. Toque e fale de novo' : 'Não consegui ouvir. Toque e tente de novo');
      };
      estado(true, 'Ouvindo… pode falar'); rec.start();
    } catch (e) { pedeTeclado(); }
  };
  orb.addEventListener('click', () => { vibrar(15); if (teclado) { try { campo.focus(); } catch { /* ok */ } return; } ouvir(); });
  // a frase do mascote também abre o teclado quando o microfone não deu certo (o toque é da pessoa, então o iPhone abre)
  if (rot) rot.addEventListener('click', () => { if (teclado || !ouvindo) { try { campo.focus(); } catch { /* ok */ } } });
  // ditado pelo teclado: quando a pessoa termina e sai do campo, o texto também passa pelo entendimento
  if (aoFim) campo.addEventListener('blur', () => { if (teclado && campo.value.trim()) aoFim(campo.value.trim(), false); });
  if (auto) ouvir();
  return { ouvir };
}
export function toastFx(texto) {
  const old = document.querySelector('.fx-toast'); if (old) old.remove();
  const t = document.createElement('div'); t.className = 'fx-toast'; t.setAttribute('role', 'status'); t.innerHTML = `<img src="${SNH('comemora')}" alt="" aria-hidden="true"><span>${esc(texto)}</span>`;
  document.body.appendChild(t); setTimeout(() => t.remove(), 2700);
}
