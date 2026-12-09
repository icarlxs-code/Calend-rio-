/* Perfil do amigo: o que é só de vocês dois.
   - "Nat entrou no seu perfil 5 vezes nesta semana" (só quando os dois deixam as visitas aparecerem);
   - "Faz 12 dias que vocês não conversam…" + um toque para mandar "Oi", "Bom dia"…;
   - Emoções: um carinho que só a pessoa recebe (nunca é público). Quem desligou aparece como desligado.
   O servidor confere tudo (amizade, bloqueio, desligado, repetição); aqui só mostramos e mandamos. */
import { mensagemAmigavel } from './erro-amigavel.js';
import { esc } from './utils.js';
import { icon } from './icons.js';
import { store } from './store.js';
import { api } from './avisos.js';
import { EMOCOES, ORDEM_EMOCOES } from './emocoes.js';

const call = (path, body = {}) => api(path, { ws: '', ...body });
const DIA = 864e5;
export const meuNome1 = () => String(store.profile?.nickname || (store.member(store.me)?.name || store.profile?.name || 'Você')).split(' ')[0];
const saudacao = (h = new Date().getHours()) => (h < 5 ? ['🌙', 'Boa noite'] : h < 12 ? ['☀️', 'Bom dia'] : h < 18 ? ['🌤️', 'Boa tarde'] : ['🌙', 'Boa noite']);
/** dias desde a última conversa (null = nunca conversaram por aqui) */
export const diasSemFalar = (fala, agora = Date.now()) => (fala ? Math.floor((agora - fala) / DIA) : null);
export function fraseConversa(nome, dias) {
  if (dias === null) return { t: `Vocês ainda não conversaram por aqui.`, s: `Manda um oi pra ${nome}!` };
  if (dias < 3) return null;
  const V = [
    { t: `Faz ${dias} dias que vocês não conversam.`, s: 'Aconteceu alguma coisa? Mande uma mensagem agora.' },
    { t: `${dias} dias sem conversa com ${nome}.`, s: 'Que tal puxar assunto? Um oi já muda o dia.' },
    { t: `Já são ${dias} dias sem falar com ${nome}.`, s: 'Bateu saudade? Mande uma mensagem.' },
  ];
  return V[dias % V.length];
}
export function fraseVisitas(nome, n) {
  if (!n) return '';
  return n === 1 ? `${nome} entrou no seu perfil 1 vez nesta semana 👀` : `${nome} entrou no seu perfil ${n} vezes nesta semana 👀`;
}

/** cartão "vocês dois": visitas + incentivo a conversar com mensagens prontas */
export function blocoVoces(c, d) {
  const nome = esc((c.name || '').split(' ')[0]);
  const vis = d?.veioN ? fraseVisitas(nome, d.veioN) : '';
  const f = d?.enviouAgora ? null : fraseConversa(nome, diasSemFalar(d?.fala));
  if (!vis && !f && !d?.enviouAgora) return '';
  const [ic, sd] = saudacao();
  const prontas = [['👋', 'Oi!'], [ic, `${sd}!`], ['🤗', 'Tudo bem?']];
  return `<section class="pf__card pf__voces" aria-label="Vocês dois">
    ${vis ? `<p class="pf__vis">${icon('eye', 17)}<span>${vis}</span></p>` : ''}
    ${d?.enviouAgora ? `<p class="pf__ok">${icon('check', 17)} Mensagem enviada. ${nome} vai ver na conversa.</p>` : ''}
    ${f ? `<div class="pf__falar"><p><b>${f.t}</b><small>${f.s}</small></p>
      <div class="pf__prontas">${prontas.map(([e, t]) => `<button class="pf__pronta" data-pronta="${esc(`${t} ${e}`)}"><span aria-hidden="true">${e}</span> ${esc(t)}</button>`).join('')}</div></div>` : ''}
  </section>`;
}

/** seletor de Emoções (só a pessoa recebe) */
export function blocoEmocoes(c, d) {
  const nome = esc((c.name || '').split(' ')[0]);
  if (d?.emocoes === false) return `<section class="pf__card pf__emo is-off" id="pf-emo" aria-label="Emoções">
      <div class="pf__sech"><h3>Emoções</h3><span class="pf__priv">${icon('lock', 13)} Desativadas</span></div>
      <p class="pf__offt">${icon('lock', 18)}<span><b>${nome} preferiu não receber emoções agora.</b><small>Você ainda pode mandar uma mensagem.</small></span></p>
    </section>`;
  const lista = ORDEM_EMOCOES.filter((k) => !d?.emoTeen || EMOCOES[k].teen), feitas = new Set(d?.mandei || []);
  return `<section class="pf__card pf__emo" id="pf-emo" aria-label="Emoções">
    <div class="pf__sech"><h3>Emoções</h3><span class="pf__priv">${icon('lock', 13)} Só ${nome} vê</span></div>
    <p class="pf__emot">Um carinho sem precisar escrever. ${nome} recebe: <i>“${esc(meuNome1())} ${EMOCOES.saudade.t}”</i>.</p>
    <div class="pf__emog">${lista.map((k) => { const E = EMOCOES[k], ok = feitas.has(k); return `<button class="pf__e${ok ? ' is-ok' : ''}" data-emo="${k}" ${ok ? 'aria-disabled="true"' : ''} aria-label="${esc(`${meuNome1()} ${E.t}`)}${ok ? ' (enviada hoje)' : ''}"><i aria-hidden="true">${E.ic}</i><span>${esc(E.curto)}</span>${ok ? `<em>${icon('check', 12)}</em>` : ''}</button>`; }).join('')}</div>
  </section>`;
}

/** liga os botões (depois de cada x.set(html())) */
export function ligaPerfil(raiz, uid, c, d, repinta) {
  const nome = (c.name || '').split(' ')[0];
  raiz.querySelectorAll('[data-pronta]').forEach((b) => (b.onclick = async () => {
    if (b.disabled) return; b.disabled = true;
    try {
      await call('/friends/msg-send', { com: uid, tipo: 'txt', txt: b.dataset.pronta });
      d.fala = Date.now(); d.enviouAgora = true; repinta();
      const C = await import('./components.js');
      C.toast(`Enviado para ${nome} ✓`, { action: 'Abrir conversa', onAction: () => import('./privado.js').then((m) => m.openConversa(uid, c)), ms: 4200 });
    } catch (e) { b.disabled = false; (await import('./components.js')).toast(mensagemAmigavel(e, 'Não consegui enviar agora.')); }
  }));
  raiz.querySelectorAll('[data-emo]').forEach((b) => (b.onclick = async () => {
    const k = b.dataset.emo, E = EMOCOES[k], C = await import('./components.js');
    if (b.classList.contains('is-ok')) return C.toast(`Você já mandou “${E.curto}” hoje. Que tal outra? 💛`);
    if (b.classList.contains('is-indo')) return;
    b.classList.add('is-indo');
    try {
      await call('/friends/emocao', { uid, k });
      d.mandei = [...new Set([...(d.mandei || []), k])];
      try { navigator.vibrate && navigator.vibrate(12); } catch { /* ok */ }
      b.classList.remove('is-indo'); b.classList.add('is-ok', 'is-voou');
      C.toast(`${E.ic} ${nome} vai receber: “${meuNome1()} ${E.t}”`, { ms: 3600 });
      setTimeout(repinta, 650);
    } catch (e) {
      b.classList.remove('is-indo');
      if (e.off || /não está recebendo/.test(mensagemAmigavel(e, ''))) { d.emocoes = false; repinta(); }
      C.toast(mensagemAmigavel(e, 'Não consegui mandar agora.'));
    }
  }));
  const ir = raiz.querySelector('[data-ir-emo]');
  if (ir) ir.onclick = () => { const s = raiz.querySelector('#pf-emo'); if (!s) return; s.scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth', block: 'center' }); s.classList.remove('is-pisca'); void s.offsetWidth; s.classList.add('is-pisca'); };
}

/* ---------- caixa de emoções recebidas (o aviso abre aqui) ---------- */
const ha = (t) => { const m = Math.round((Date.now() - t) / 60e3); return m < 2 ? 'agora' : m < 60 ? `há ${m} min` : m < 1440 ? `há ${Math.round(m / 60)} h` : m < 2880 ? 'ontem' : `há ${Math.round(m / 1440)} dias`; };
export async function abreEmocoes() {
  const C = await import('./components.js');
  let r = null, erro = '';
  const html = () => `${C.sheetHead('Emoções')}
    <div class="page page--sheet pfin">
      <p class="pfin__t">${icon('lock', 14)} Só você vê. Ninguém mais sabe o que seus amigos mandaram.</p>
      ${!r && !erro ? '<div class="fx__load"><i></i><i></i><i></i></div>' : erro ? `<p class="fhelp">${esc(erro)}</p>` : r.lista.length ? `<ul class="pfin__l">${r.lista.map((x) => { const E = EMOCOES[x.k]; const q = x.quem; return `<li class="pfin__i${x.novo ? ' is-novo' : ''}"><span class="pfin__ava">${q.photo ? `<img src="${esc(q.photo)}" alt="">` : `<i style="background:${esc(q.color || '#FF6B1A')}">${esc((q.name || '?').charAt(0))}</i>`}<em aria-hidden="true">${E.ic}</em></span><span class="pfin__x"><b>${esc(q.name.split(' ')[0])} ${esc(E.t)}</b><small>${ha(x.at)}</small></span><button class="pfin__resp" data-resp="${esc(q.uid)}" aria-label="Responder ${esc(q.name.split(' ')[0])}">${icon('mail', 17)}</button></li>`; }).join('')}</ul>`
        : '<div class="pfin__vazio"><b>Nenhuma emoção por enquanto</b><small>Quando um amigo mandar “saudade” ou “oro por você”, aparece aqui.</small></div>'}
      ${r ? `<div class="list pfin__cfg"><label class="list__row"><span><b>Receber emoções</b><small>${r.on ? 'Seus amigos podem te mandar emoções.' : 'Desligado: ninguém consegue mandar, e seu perfil mostra isso.'}</small></span><input type="checkbox" class="switch" data-emo-on ${r.on ? 'checked' : ''}></label></div>` : ''}
    </div>`;
  const s = C.openSheet({ className: 'sheet--tall', html: html(), onMount: (x) => {
    x.el.querySelectorAll('[data-resp]').forEach((b) => (b.onclick = () => { const q = r.lista.find((y) => y.quem.uid === b.dataset.resp)?.quem; import('./privado.js').then((m) => m.openConversa(b.dataset.resp, q)); }));
    const sw = x.el.querySelector('[data-emo-on]'); if (sw) sw.onchange = () => configEmocoes(sw.checked).then((on) => { r.on = on; x.set(html()); }).catch(() => { sw.checked = !sw.checked; C.toast('Sem internet agora.'); });
  } });
  try { r = await call('/friends/emocoes', { marcar: true }); } catch (e) { erro = mensagemAmigavel(e, 'Não consegui abrir agora.'); }
  if (!s.closed) s.set(html());
  return s;
}
/** liga/desliga receber emoções (privacidade) */
export async function configEmocoes(on) { const r = await call('/friends/emocoes-config', typeof on === 'boolean' ? { on } : {}); return r.on; }
