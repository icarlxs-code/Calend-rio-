/* Minha saúde — telas (desenho em docs/design/minha-saude.md).
   Regras: uma ação principal por tela; prioridade de cima pra baixo (segurança → hoje → acompanhando → dados);
   nada grava sem a pessoa ver o resumo; tudo gravado pode ser desfeito, alterado ou apagado.
   Nada aqui diagnostica, prescreve ou manda parar método: só organiza e, diante de sinais de alerta (regras
   determinísticas com fonte), orienta procurar atendimento. Funciona sem internet e sem IA. */
import { personal, restorePersonal, savePersonal } from '../personal.js';
import { store } from '../store.js';
import { todayKey, addDays, esc } from '../utils.js';
import { openSheet, sheetHead, toast, confirmDialog } from '../components.js';
import { icon } from '../icons.js';
import { sininho, vivo, alive } from '../sininho.js';
import { catalogo, buscaSintomas, nomeSintoma, sintomaInfo, pergunta, SITUACOES, METODOS, fmt } from './motor.js';
import * as D from './dados.js';

const ROSA = '#D6336C';
const MARCA = { novo: ['Novo', '#7A5AF8'], voltou: ['Voltou', '#E8590C'], persistente: ['Persistente', '#C2255C'], piorou: ['Piorou', '#E03131'], melhorou: ['Melhorou', '#12A150'], sumiu: ['Passou', '#12A150'], recorrente: ['Recorrente', '#1971C2'] };
const ORDEM_MARCA = ['piorou', 'voltou', 'persistente', 'melhorou', 'novo', 'recorrente', 'sumiu'];
const NIVEL = { emergencia: ['Procure atendimento agora', '#E03131', 'alert'], hoje: ['Procure atendimento hoje', '#E8590C', 'clock'], breve: ['Vale marcar uma consulta', '#1971C2', 'calendar'] };
const CAT_IC = { gineco: 'heart', corrimento: 'droplet', sangramento: 'droplet', menstrual: 'droplet', hormonal: 'sparkle', mama: 'heart', urinario: 'droplet', digestivo: 'pulse', neuro: 'star', muscular: 'pulse', pele: 'sparkle', emocional: 'heart', sono: 'clock', sexual: 'heart', menopausa: 'star', gravidez: 'heart', posparto: 'heart', contraceptivo: 'shield', geral: 'pulse', outro: 'plus' };
const COMUNS = ['colica', 'dor-cabeca', 'corrimento-aumentado', 'inchaco', 'cansaco', 'ansiedade', 'dor-pelvica', 'escape'];
const nome = () => (store.user?.displayName || store.me?.name || '').split(' ')[0] || '';
const br = (d) => (d ? `${d.slice(8, 10)}/${d.slice(5, 7)}/${d.slice(0, 4)}` : '');
const quando = (d) => (d === todayKey() ? 'hoje' : d === addDays(todayKey(), -1) ? 'ontem' : fmt(d));
const tile = (ic, c, n = 18) => `<span class="sd2__ic" style="--c:${c}">${icon(ic, n)}</span>`;
const chip = (m) => (MARCA[m] ? `<em class="sd2__chip" style="--c:${MARCA[m][1]}">${MARCA[m][0]}</em>` : '');
const marcaPrincipal = (x) => ORDEM_MARCA.find((m) => x.marcas.includes(m));
const primeiraFrase = (t) => String(t || '').split(/(?<=[.!])\s/)[0];
const valorTxt = (q, v) => (v == null ? 'Pulada' : q && q.tipo === 'sn' ? (v === 'sim' ? 'Sim' : v === 'nao' ? 'Não' : v) : q && q.tipo === 'escala' ? `${v}/10` : q && q.tipo === 'dias' ? `${v} dia(s)` : q && q.tipo === 'perfil' && /^\d{4}-/.test(v) ? br(v) : String(v));
const desfazToast = (msg, desfaz, depois) => toast(msg, { action: 'Desfazer', ms: 6000, onAction: () => { desfaz(); toast('Desfeito'); depois && setTimeout(depois, 120); } });
const vivoTodos = (el) => el.querySelectorAll('[data-snh]').forEach((m) => { alive(); vivo(m, { gestos: ['pisca', 'sim'], cada: [4, 8] }); });

/* cabeçalho e moldura dos fluxos passo a passo */
function casca({ titulo, voltar = false, passo = 0, total = 0, corpo, rodape = '' }) {
  return `<header class="sheet__head"><div class="sheet__head-l">${voltar ? `<button class="btn-text sd2__volta" data-voltar>${icon('left', 16)} Voltar</button>` : '<button class="btn-text" data-close>Fechar</button>'}</div><h2>${esc(titulo)}</h2><div class="sheet__head-r">${voltar ? '<button class="btn-text" data-close>Fechar</button>' : ''}</div></header>
    ${total ? `<div class="sd2__prog" aria-label="Passo ${passo} de ${total}"><i style="width:${Math.round((passo / total) * 100)}%"></i></div>` : ''}
    <div class="page page--sheet sd2">${corpo}</div>${rodape ? `<div class="sd2__rod">${rodape}</div>` : ''}`;
}

/* ---------- consentimento (LGPD) ---------- */
function consentimento(depois) {
  openSheet({
    className: 'sheet--tall',
    html: `${sheetHead('Minha saúde')}
    <div class="page page--sheet sd2">
      <div class="sd2__intro"><span>${sininho('amor', { size: 104 })}</span>
        <h3>Eu acompanho como você se sente</h3>
        <p>Você me conta o que está sentindo. Eu lembro, pergunto como você está nos dias seguintes e monto um resumo para levar ao médico.</p></div>
      <ul class="sd2__lgpd">
        <li>${tile('lock', ROSA, 16)}<span><b>Só você vê.</b> Fica protegido na sua conta.</span></li>
        <li>${tile('shield', ROSA, 16)}<span><b>Não é diagnóstico.</b> Aviso quando um sinal pede atendimento, com a fonte.</span></li>
        <li>${tile('download', ROSA, 16)}<span><b>É seu.</b> Baixe ou apague tudo quando quiser.</span></li>
      </ul>
    </div>
    <div class="sd2__rod"><button class="btn btn--primary btn--block" data-ok>Concordo, vamos começar</button><button class="btn btn--ghost btn--block" data-close>Agora não</button><p class="sd2__mini">Uso dos dados só para cuidar de você (LGPD, art. 11). Você pode retirar o consentimento em Privacidade.</p></div>`,
    onMount: (s) => { vivoTodos(s.el); s.el.querySelector('[data-ok]').onclick = () => { D.daConsentimento(); s.close(); setTimeout(depois, 250); }; },
  });
}
export function openSaude() { if (!D.temConsentimento()) return consentimento(openSaude); hub(); }

/* ---------- TELA 1: início ---------- */
function hub() {
  const html = () => {
    const an = D.ve(todayKey(), nome()), A = an.alertas, t = todayKey();
    D.guardaAlertas(A);
    const ativos = an.temporal.filter((x) => x.aberto);
    const P = D.proximasPerguntas([], { max: 6 });
    const E = D.estado();
    const anotouHoje = E.registros.some((r) => r.date === t) || E.checkins.some((c) => c.date === t);
    const sobre = P[0] ? (P[0].sintoma ? nomeSintoma(P[0].sintoma) : P[0].tipo === 'perfil' ? 'seu método' : 'você') : '';
    const hoje = A.some((a) => a.nivel === 'emergencia') ? ''
      : P.length ? `<section class="sd2__hoje"><span class="sd2__m">${sininho('feliz', { size: 52 })}</span><div><small>Hoje</small><b>${P.length === 1 ? '1 pergunta' : `${Math.min(P.length, 6)} perguntas`} sobre ${esc(sobre.toLowerCase())}</b><p>Leva menos de 1 minuto.</p></div><button class="btn btn--primary btn--block" data-responder>Responder</button></section>`
      : anotouHoje ? `<section class="sd2__hoje is-ok"><span class="sd2__m">${sininho('feliz', { size: 52 })}</span><div><small>Hoje</small><b>Tudo anotado ✓</b><p data-ia>${esc(an.comunicacao.titulo)}</p></div><button class="btn btn--soft btn--block" data-novo>Registrar outro sintoma</button></section>`
      : `<section class="sd2__hoje"><span class="sd2__m">${sininho('amor', { size: 52 })}</span><div><small>Hoje</small><b>Como você está?</b><p>Um toque e eu anoto.</p></div><div class="sd2__dois"><button class="btn btn--soft" data-bem>Estou bem</button><button class="btn btn--primary" data-novo>Sentindo algo</button></div></section>`;
    return `${sheetHead('Minha saúde')}
    <div class="page page--sheet sd2">
      ${A.map((a, i) => { const [tt, cor, ic] = NIVEL[a.nivel]; return `<section class="sd2__al" style="--c:${cor}"><div class="sd2__alt">${tile(ic, cor)}<div><small>${tt}</small><b>${esc(primeiraFrase(a.msg))}</b></div></div>
        <div class="sd2__alb">${a.nivel === 'emergencia' ? `<a class="btn btn--sm sd2__cta" href="tel:192">${icon('phone', 14)} Ligar 192</a>` : ''}${a.regra === 'crise-emocional' ? `<a class="btn btn--sm sd2__cta" href="tel:188">${icon('phone', 14)} CVV 188</a>` : ''}<button class="btn-text" data-al="${i}">Saiba mais</button></div></section>`; }).join('')}
      ${hoje}
      <h3 class="sd2__h">Acompanhando</h3>
      ${ativos.length ? `<div class="sd2__lista">${ativos.map(linha).join('')}</div>` : '<p class="sd2__vazio">Nenhum sintoma sendo acompanhado agora.</p>'}
      <button class="sd2__add" data-novo>${icon('plus', 16)} Registrar sintoma</button>
      <h3 class="sd2__h">Seus dados</h3>
      <div class="sd2__grid">
        <button data-perfil>${tile('shield', '#7A5AF8')}<b>Meu perfil</b><small>${esc(an.perfil.metodo ? (METODOS.find((m) => m.id === an.perfil.metodo.metodo)?.nome || '') : an.perfil.situacaoTxt.split(' (')[0])}</small></button>
        <button data-hist>${tile('chart', '#1971C2')}<b>Histórico</b><small>${((n) => (n ? `${n} já ${n === 1 ? 'passou' : 'passaram'}` : 'O que já passou'))(an.temporal.filter((x) => !x.aberto).length)}</small></button>
        <button data-consulta>${tile('note', '#0E8C8A')}<b>Consulta</b><small>Resumo em PDF</small></button>
        <button data-priv>${tile('lock', '#5F6368')}<b>Privacidade</b><small>Baixar ou apagar</small></button>
      </div>
      <p class="sd2__mini">${icon('lock', 12)} Só você vê · o Lembra não faz diagnóstico</p>
    </div>`;
  };
  openSheet({
    className: 'sheet--tall',
    html: html(),
    onMount: (s) => {
      const re = () => { if (!s.closed) s.set(html()); };
      const q = (k) => s.el.querySelectorAll(k);
      vivoTodos(s.el);
      q('[data-novo]').forEach((b) => (b.onclick = () => registrar(re)));
      q('[data-responder]').forEach((b) => (b.onclick = () => perguntas(re)));
      q('[data-bem]').forEach((b) => (b.onclick = () => { const { desfaz } = D.comDesfazer(() => D.checkinGeral('bem')); re(); desfazToast('Que bom! Anotado 💛', desfaz, re); }));
      q('[data-sint]').forEach((b) => (b.onclick = () => detalhe(b.dataset.sint, re)));
      q('[data-al]').forEach((b) => (b.onclick = () => alertaDetalhe(D.ve().alertas[Number(b.dataset.al)])));
      q('[data-perfil]').forEach((b) => (b.onclick = () => perfil(re)));
      q('[data-hist]').forEach((b) => (b.onclick = () => historico(re)));
      q('[data-consulta]').forEach((b) => (b.onclick = () => consulta()));
      q('[data-priv]').forEach((b) => (b.onclick = () => privacidade(s)));
      fraseIa(s);
    },
  });
}
function linha(x) {
  const m = marcaPrincipal(x);
  return `<button class="sd2__row" data-sint="${esc(x.sintoma)}">${tile(CAT_IC[sintomaInfo(x.sintoma)?.cat] || 'pulse', ROSA)}<span class="sd2__rt"><b>${esc(x.nome)}</b><small>${m ? chip(m) : ''}${x.aberto ? `desde ${quando(x.atual.de)}` : `até ${fmt(x.atual.ate)}`}</small></span>${x.atual.intensidade != null ? `<span class="sd2__int" style="--i:${x.atual.intensidade}">${x.atual.intensidade}</span>` : ''}${icon('right', 16)}</button>`;
}
function alertaDetalhe(a) {
  if (!a) return;
  const [tt, cor] = NIVEL[a.nivel];
  openSheet({ className: 'sheet--dialog', html: `<div class="dialog"><h3 style="color:${cor}">${tt}</h3><p>${esc(a.msg)}</p><p class="sd2__mini">Fonte: ${a.fontes.filter(Boolean).map((f) => `<a href="${esc(f.url)}" target="_blank" rel="noopener">${esc(f.nome)}</a>`).join(', ')}. É uma orientação, não um diagnóstico.</p><button class="btn btn--primary btn--block" data-close>Entendi</button></div>` });
}

/* ---------- TELA 2: registrar sintoma (3 passos) ---------- */
function registrar(depois, inicial = null) {
  const st = { passo: inicial ? 2 : 1, area: null, sintoma: inicial, intensidade: undefined, data: todayKey() };
  const res = (L) => L.map((x) => `<button class="sd2__op" data-esc="${esc(x.id)}">${esc(x.nome)}${icon('right', 16)}</button>`).join('');
  const corpo = () => {
    if (st.passo === 1) {
      const area = st.area && catalogo.categorias.find((c) => c[0] === st.area);
      return `<h3 class="sd2__q">O que você está sentindo?</h3>
        <label class="sd2__busca">${icon('search', 16)}<input class="input" placeholder="Digite: cólica, corrimento…" data-busca autocomplete="off"></label>
        <div data-res></div>
        <div data-base>${area ? `<button class="btn-text sd2__volta" data-area="">${icon('left', 14)} Todas as áreas</button><h4 class="sd2__sub">${esc(area[1])}</h4><div class="sd2__ops">${res(catalogo.sintomas.filter((s) => s.cat === st.area))}</div>`
          : `<h4 class="sd2__sub">Mais comuns</h4><div class="sd2__chips">${COMUNS.map((id) => `<button data-esc="${id}">${esc(nomeSintoma(id))}</button>`).join('')}</div>
             <h4 class="sd2__sub">Por área do corpo</h4><div class="sd2__areas">${catalogo.categorias.filter(([id]) => id !== 'outro').map(([id, n]) => `<button data-area="${id}">${tile(CAT_IC[id] || 'pulse', ROSA, 16)}<span>${esc(n)}</span></button>`).join('')}</div>`}</div>`;
    }
    if (st.passo === 2) return `<p class="sd2__sobre">${esc(nomeSintoma(st.sintoma))}</p><h3 class="sd2__q">Quanto está incomodando?</h3>
      <div class="sd2__esc">${Array.from({ length: 11 }, (_, i) => `<button data-int="${i}" style="--i:${i}" class="${st.intensidade === i ? 'is-on' : ''}">${i}</button>`).join('')}</div><div class="sd2__escl"><span>Leve</span><span>Muito forte</span></div>
      <button class="btn btn--ghost btn--block" data-int="">Não sei dizer</button>`;
    return `<h3 class="sd2__q">Confira antes de salvar</h3>
      <div class="sd2__resumo">
        <div><small>Sintoma</small><b>${esc(nomeSintoma(st.sintoma))}</b><button class="btn-text" data-ir="1">Alterar</button></div>
        <div><small>Intensidade</small><b>${st.intensidade == null ? 'Não informada' : `${st.intensidade} de 10`}</b><button class="btn-text" data-ir="2">Alterar</button></div>
        <div><small>Quando</small><input class="input sd2__data" type="date" max="${todayKey()}" value="${st.data}" data-data></div>
      </div>`;
  };
  const html = () => casca({ titulo: 'Registrar sintoma', voltar: st.passo > 1, passo: st.passo, total: 3, corpo: corpo(), rodape: st.passo === 3 ? '<button class="btn btn--primary btn--block" data-salvar>Salvar</button>' : '' });
  openSheet({
    className: 'sheet--tall',
    html: html(),
    onMount: (s) => {
      const vai = (p) => { st.passo = p; s.set(html()); };
      const v = s.el.querySelector('[data-voltar]'); if (v) v.onclick = () => vai(st.passo - 1);
      const escolhe = (id) => { st.sintoma = id; vai(2); };
      const liga = () => s.el.querySelectorAll('[data-esc]').forEach((b) => (b.onclick = () => escolhe(b.dataset.esc)));
      liga();
      s.el.querySelectorAll('[data-area]').forEach((b) => (b.onclick = () => { st.area = b.dataset.area || null; s.set(html()); }));
      const bi = s.el.querySelector('[data-busca]');
      if (bi) bi.oninput = () => {
        const t = bi.value.trim(), out = s.el.querySelector('[data-res]'), base = s.el.querySelector('[data-base]');
        base.hidden = !!t;
        out.innerHTML = t ? `<div class="sd2__ops">${res(buscaSintomas(t, 8))}<button class="sd2__op is-livre" data-esc="outro:${esc(t.slice(0, 60))}">Anotar “${esc(t.slice(0, 60))}” do meu jeito${icon('right', 16)}</button></div>` : '';
        liga();
      };
      s.el.querySelectorAll('[data-int]').forEach((b) => (b.onclick = () => { st.intensidade = b.dataset.int === '' ? null : Number(b.dataset.int); b.classList.add('is-on'); setTimeout(() => vai(3), 180); }));
      s.el.querySelectorAll('[data-ir]').forEach((b) => (b.onclick = () => vai(Number(b.dataset.ir))));
      const di = s.el.querySelector('[data-data]'); if (di) di.onchange = () => { st.data = di.value || todayKey(); };
      const sv = s.el.querySelector('[data-salvar]');
      if (sv) sv.onclick = () => {
        const { desfaz } = D.comDesfazer(() => D.registra(st.sintoma, { intensidade: st.intensidade, hoje: st.data }));
        s.close(); depois && depois();
        desfazToast(`${nomeSintoma(st.sintoma)} anotado`, desfaz, depois);
      };
    },
  });
}

/* ---------- TELA 3: perguntas (uma por vez, grava só no fim) ---------- */
function controles(q, atual) {
  const on = (v) => (String(atual) === String(v) ? ' is-on' : '');
  if (q.tipo === 'perfil') return `<div class="sd2__in"><input class="input" ${q.k === 'intervaloDias' ? 'type="number" min="1" max="400" inputmode="numeric" placeholder="dias"' : `type="date" max="${todayKey()}"`} value="${esc(atual ?? '')}" data-val><button class="btn btn--primary" data-env>Ok</button></div>`;
  if (q.tipo === 'escala') return `<div class="sd2__esc">${Array.from({ length: 11 }, (_, i) => `<button data-r="${i}" style="--i:${i}" class="${on(i)}">${i}</button>`).join('')}</div><div class="sd2__escl"><span>Nada</span><span>Muito forte</span></div>`;
  if (q.tipo === 'dias' || q.tipo === 'texto') return `<div class="sd2__in"><input class="input" ${q.tipo === 'dias' ? 'type="number" min="0" max="365" inputmode="numeric" placeholder="dias"' : 'maxlength="200" placeholder="Escreva aqui"'} value="${esc(atual ?? '')}" data-val><button class="btn btn--primary" data-env>Ok</button></div>`;
  const op = q.op || ['Sim', 'Não'];
  const val = (o) => (q.tipo === 'sn' ? (o === 'Sim' ? 'sim' : o === 'Não' ? 'nao' : o) : o);
  return `<div class="sd2__ops ${op.length === 2 ? 'is-2' : ''}">${op.map((o) => `<button class="sd2__op${on(val(o))}" data-r="${esc(val(o))}">${esc(o)}</button>`).join('')}</div>`;
}
const sobreQ = (q) => (q.sintoma ? nomeSintoma(q.sintoma) : q.tipo === 'perfil' ? 'Seu método' : 'Você');
function perguntas(depois) {
  const pend = [], MAX = 6;
  let revisando = -1; // índice que a pessoa quis alterar no resumo
  const atualQ = () => (revisando >= 0 ? pend[revisando].q : pend.length < MAX ? D.proximasPerguntas(pend, { max: 1 })[0] : null);
  const html = () => {
    const q = atualQ();
    if (!q) {
      return casca({ titulo: 'Confira', voltar: pend.length > 0, corpo: `<h3 class="sd2__q">Suas respostas</h3><div class="sd2__resumo">${pend.map((p, i) => `<div><small>${esc(sobreQ(p.q))}</small><b>${esc(p.q.t)}</b><em>${esc(valorTxt(p.q, p.v))}</em><button class="btn-text" data-alt="${i}">Alterar</button></div>`).join('') || '<p class="sd2__vazio">Nada para responder agora.</p>'}</div>`, rodape: pend.length ? '<button class="btn btn--primary btn--block" data-salvar>Salvar respostas</button>' : '<button class="btn btn--primary btn--block" data-close>Fechar</button>' });
    }
    const resto = revisando >= 0 ? 0 : D.proximasPerguntas(pend, { max: MAX }).length;
    const total = Math.min(MAX, pend.length + resto), n = revisando >= 0 ? revisando + 1 : pend.length + 1;
    return casca({ titulo: 'Perguntas rápidas', voltar: n > 1 || revisando >= 0, passo: n, total: Math.max(total, n), corpo: `<p class="sd2__sobre">${esc(sobreQ(q))} · ${n} de ${Math.max(total, n)}</p><h3 class="sd2__q">${esc(q.t)}</h3>${controles(q, revisando >= 0 ? pend[revisando].v : undefined)}<button class="btn-text sd2__pula" data-pula>Pular esta</button>` });
  };
  openSheet({
    className: 'sheet--tall',
    html: html(),
    onMount: (s) => {
      const re = () => s.set(html());
      const responde = (v) => { const q = atualQ(); if (revisando >= 0) { pend[revisando] = { q, v }; pend.length = revisando + 1; revisando = -1; } else pend.push({ q, v }); setTimeout(re, 160); };
      s.el.querySelectorAll('[data-r]').forEach((b) => (b.onclick = () => { b.classList.add('is-on'); const q = atualQ(); responde(q.tipo === 'escala' ? Number(b.dataset.r) : b.dataset.r); }));
      const env = s.el.querySelector('[data-env]'); if (env) env.onclick = () => { const v = s.el.querySelector('[data-val]').value.trim(); if (!v) return toast('Preencha ou toque em “Pular esta”.'); responde(v); };
      const pu = s.el.querySelector('[data-pula]'); if (pu) pu.onclick = () => responde(null);
      const vo = s.el.querySelector('[data-voltar]'); if (vo) vo.onclick = () => { if (revisando >= 0) revisando = -1; else pend.pop(); re(); };
      s.el.querySelectorAll('[data-alt]').forEach((b) => (b.onclick = () => { revisando = Number(b.dataset.alt); re(); }));
      const sv = s.el.querySelector('[data-salvar]');
      if (sv) sv.onclick = () => { const { desfaz } = D.salvaRespostas(pend); s.close(); depois && depois(); desfazToast('Respostas salvas', desfaz, depois); };
    },
  });
}

/* ---------- TELA 4: detalhe do sintoma ---------- */
function detalhe(id, depois) {
  const html = () => {
    const an = D.ve(), x = an.temporal.find((t) => t.sintoma === id);
    if (!x) return casca({ titulo: nomeSintoma(id), corpo: '<p class="sd2__vazio">Este sintoma não tem mais registros.</p>' });
    const R = D.registrosDe(id), t = todayKey(), m = marcaPrincipal(x);
    const dias = Array.from({ length: 14 }, (_, i) => addDays(t, i - 13));
    const porDia = new Map(R.map((r) => [r.date, r]));
    const resp = new Map();
    for (const r of R.slice().reverse()) for (const [k, v] of Object.entries(r.respostas || {})) if (pergunta(k)) resp.set(k, v);
    return casca({ titulo: x.nome, corpo: `
      <div class="sd2__dtop">${m ? chip(m) : ''}<span>${x.aberto ? `desde ${quando(x.atual.de)}` : `passou em ${fmt(x.atual.ate)}`}</span></div>
      <p class="sd2__mini">${x.janelas.d7} ${x.janelas.d7 === 1 ? 'dia' : 'dias'} nos últimos 7 · ${x.janelas.d30} nos últimos 30</p>
      <section class="sd2__card"><h4 class="sd2__sub">Últimos 14 dias</h4><div class="sd2__graf">${dias.map((d) => { const r = porDia.get(d); const v = r ? (r.status === 'sumiu' ? 0 : r.intensidade ?? 3) : null; return `<span title="${fmt(d)}"><i class="${r ? (r.intensidade == null ? 'is-sem' : '') : 'is-nada'}" style="--h:${v == null ? 0 : Math.max(8, v * 10)}%"></i><em>${d === t ? 'hoje' : Number(d.slice(8))}</em></span>`; }).join('')}</div></section>
      ${resp.size ? `<h4 class="sd2__sub">Suas respostas</h4><div class="sd2__resumo">${[...resp].map(([k, v]) => `<div><b>${esc(pergunta(k).t)}</b><em>${esc(valorTxt(pergunta(k), v))}</em><button class="btn-text" data-altr="${esc(k)}">Alterar</button></div>`).join('')}</div>` : ''}
      <h4 class="sd2__sub">Registros</h4>
      <div class="sd2__resumo">${R.map((r) => `<div><b>${esc(quando(r.date))}</b><em>${r.status === 'sumiu' ? 'Passou' : r.intensidade != null ? `Intensidade ${r.intensidade}/10` : 'Sentindo'}</em><span class="sd2__acoes"><button class="btn-text" data-edreg="${esc(r.id)}">Editar</button><button class="btn-text is-perigo" data-apreg="${esc(r.id)}">Apagar</button></span></div>`).join('')}</div>
      <button class="btn-text is-perigo sd2__apagatudo" data-apagasint>Apagar este sintoma e todos os registros</button>`,
    rodape: `<div class="sd2__dois"><button class="btn btn--soft" data-passou>Já passou</button><button class="btn btn--primary" data-hoje>Atualizar hoje</button></div>` });
  };
  openSheet({
    className: 'sheet--tall',
    html: html(),
    onClose: depois,
    onMount: (s) => {
      const re = () => { if (!s.closed) s.set(html()); };
      const q = (k) => s.el.querySelectorAll(k);
      q('[data-hoje]').forEach((b) => (b.onclick = () => escala(`${nomeSintoma(id)} hoje`, (v) => { const { desfaz } = D.comDesfazer(() => D.registra(id, { intensidade: v })); re(); desfazToast('Atualizado', desfaz, re); })));
      q('[data-passou]').forEach((b) => (b.onclick = () => { const { desfaz } = D.comDesfazer(() => D.registra(id, { status: 'sumiu' })); re(); desfazToast('Que bom que passou 💛', desfaz, re); }));
      q('[data-altr]').forEach((b) => (b.onclick = () => alteraResp(id, b.dataset.altr, re)));
      q('[data-edreg]').forEach((b) => (b.onclick = () => { const r = D.registrosDe(id).find((x) => x.id === b.dataset.edreg); if (!r) return; if (r._cid) return toast('Esse registro veio do Meu ciclo: apague e anote de novo se precisar.'); escala(`${nomeSintoma(id)} · ${quando(r.date)}`, (v) => { const { desfaz } = D.comDesfazer(() => savePersonal({ ...r, intensidade: v, status: 'presente' })); re(); desfazToast('Registro alterado', desfaz, re); }); }));
      q('[data-apreg]').forEach((b) => (b.onclick = async () => { const r = D.registrosDe(id).find((x) => x.id === b.dataset.apreg); if (!r || !(await confirmDialog({ title: `Apagar o registro de ${quando(r.date)}?`, ok: 'Apagar', danger: true }))) return; const volta = D.apagaRegistro(r); re(); if (volta) desfazToast('Registro apagado', volta, re); }));
      q('[data-apagasint]').forEach((b) => (b.onclick = async () => { if (!(await confirmDialog({ title: `Apagar ${nomeSintoma(id).toLowerCase()}?`, text: 'Todos os registros e respostas deste sintoma saem do seu histórico.', ok: 'Apagar', danger: true }))) return; const volta = D.apagaSintoma(id); s.close(); desfazToast('Sintoma apagado', volta, depois); }));
    },
  });
}
function escala(titulo, aoEscolher) {
  openSheet({
    className: 'sheet--dialog',
    html: `<div class="dialog"><h3>${esc(titulo)}</h3><p class="fhelp">Quanto está incomodando?</p><div class="sd2__esc">${Array.from({ length: 11 }, (_, i) => `<button data-i="${i}" style="--i:${i}">${i}</button>`).join('')}</div><div class="sd2__escl"><span>Leve</span><span>Muito forte</span></div><button class="btn btn--ghost btn--block" data-close>Cancelar</button></div>`,
    onMount: (d) => d.el.querySelectorAll('[data-i]').forEach((b) => (b.onclick = () => { d.close(); aoEscolher(Number(b.dataset.i)); })),
  });
}
function alteraResp(id, k, depois) {
  const q = { ...pergunta(k), sintoma: id };
  openSheet({
    className: 'sheet--dialog',
    html: `<div class="dialog"><h3>${esc(q.t)}</h3>${controles(q)}<button class="btn btn--ghost btn--block" data-close>Cancelar</button></div>`,
    onMount: (d) => {
      const fim = (v) => { d.close(); const r = D.alteraResposta(id, k, v); depois(); if (r) desfazToast('Resposta alterada', r.desfaz, depois); };
      d.el.querySelectorAll('[data-r]').forEach((b) => (b.onclick = () => fim(q.tipo === 'escala' ? Number(b.dataset.r) : b.dataset.r)));
      const env = d.el.querySelector('[data-env]'); if (env) env.onclick = () => { const v = d.el.querySelector('[data-val]').value.trim(); if (v) fim(v); };
    },
  });
}

/* ---------- TELA 5: meu perfil ---------- */
const CATS_EV = { cirurgia: 'Cirurgia', procedimento: 'Procedimento (DIU, implante…)', exame: 'Exame', consulta: 'Consulta', internacao: 'Internação', diagnostico: 'Diagnóstico dado pelo médico' };
function perfil(depois) {
  const html = () => {
    const E = D.estado(), P = D.ve().perfil, met = P.metodo ? METODOS.find((m) => m.id === P.metodo.metodo) : null;
    const ev = E.eventos.slice().sort((a, b) => ((a.data || '') < (b.data || '') ? 1 : -1));
    return casca({ titulo: 'Meu perfil', corpo: `
      <h4 class="sd2__sub">Fase e método</h4>
      <div class="sd2__resumo"><div><b>${esc(P.situacaoTxt)}</b><em>${met ? esc(met.nome) + (P.metodo.nomeComercial ? ` · ${esc(P.metodo.nomeComercial)}` : '') : 'Sem método informado'}</em><button class="btn-text" data-editfase>Editar</button></div>
      ${P.datas.map((d) => `<div><b>${esc(d.txt)}</b><em>${d.data ? br(d.data) : ''}</em></div>`).join('')}
      ${P.pendencias.map((p) => `<div class="is-falta"><b>${esc(p.txt)}</b><button class="btn-text" data-editfase>Informar</button></div>`).join('')}</div>
      <h4 class="sd2__sub">Cirurgias, exames e consultas</h4>
      ${ev.length ? '' : '<p class="sd2__vazio">Nada anotado ainda.</p>'}<div class="sd2__resumo"${ev.length ? '' : ' hidden'}>${ev.map((e) => `<div><b>${esc(e.titulo)}</b><em>${esc(CATS_EV[e.categoria] || '')}${e.data ? ` · ${br(e.data)}` : ''}</em><button class="btn-text is-perigo" data-del="${esc(e.id)}">Apagar</button></div>`).join('')}</div>
      <button class="sd2__add" data-addev>${icon('plus', 16)} Adicionar</button>
      <h4 class="sd2__sub">Remédios em uso</h4>
      ${E.meds.length ? '' : '<p class="sd2__vazio">Nenhum anotado ainda.</p>'}<div class="sd2__resumo"${E.meds.length ? '' : ' hidden'}>${E.meds.map((m) => `<div><b>${esc(m.nome)}</b><em>${esc(m.para || '')}${m.inicio ? ` · desde ${br(m.inicio)}` : ''}</em><button class="btn-text is-perigo" data-del="${esc(m.id)}">Apagar</button></div>`).join('')}</div>
      <button class="sd2__add" data-addmed>${icon('plus', 16)} Adicionar</button>
      <p class="sd2__mini">O Lembra não sugere remédios nem doses: só guarda o que você informou, para o resumo da consulta.</p>` });
  };
  openSheet({
    className: 'sheet--tall',
    html: html(),
    onClose: depois,
    onMount: (s) => {
      const re = () => { if (!s.closed) s.set(html()); };
      s.el.querySelectorAll('[data-editfase]').forEach((b) => (b.onclick = () => editaFase(re)));
      s.el.querySelectorAll('[data-del]').forEach((b) => (b.onclick = async () => { if (!(await confirmDialog({ title: 'Apagar este item?', ok: 'Apagar', danger: true }))) return; const id = b.dataset.del; D.apaga(id); re(); desfazToast('Apagado', () => restorePersonal([id]), re); }));
      s.el.querySelector('[data-addev]').onclick = () => formulario('Novo evento', [['categoria', 'select', 'Tipo', CATS_EV], ['titulo', 'text', 'O que foi', 'Ex.: cesárea, ultrassom'], ['data', 'date', 'Quando']], (v) => { if (!v.titulo) return 'Escreva o que foi.'; const { desfaz } = D.comDesfazer(() => D.salva('evento', v)); re(); desfazToast('Adicionado', desfaz, re); });
      s.el.querySelector('[data-addmed]').onclick = () => formulario('Remédio em uso', [['nome', 'text', 'Nome', ''], ['para', 'text', 'Para quê (opcional)', ''], ['inicio', 'date', 'Desde quando']], (v) => { if (!v.nome) return 'Escreva o nome.'; const { desfaz } = D.comDesfazer(() => D.salva('med', v)); re(); desfazToast('Adicionado', desfaz, re); });
    },
  });
}
function formulario(titulo, campos, salvar) {
  openSheet({
    className: 'sheet--dialog',
    html: `<div class="dialog"><h3>${esc(titulo)}</h3>${campos.map(([k, tipo, l, x]) => `<label class="flabel">${esc(l)}</label>${tipo === 'select' ? `<select class="input" data-f="${k}">${Object.entries(x).map(([v, t]) => `<option value="${v}">${esc(t)}</option>`).join('')}</select>` : `<input class="input" type="${tipo}" data-f="${k}" maxlength="80" ${tipo === 'date' ? `max="${todayKey()}"` : `placeholder="${esc(x || '')}"`}>`}`).join('')}
      <button class="btn btn--primary btn--block" data-ok>Salvar</button><button class="btn btn--ghost btn--block" data-close>Cancelar</button></div>`,
    onMount: (d) => { d.el.querySelector('[data-ok]').onclick = () => { const v = {}; d.el.querySelectorAll('[data-f]').forEach((i) => { if (i.value.trim()) v[i.dataset.f] = i.value.trim(); }); const erro = salvar(v); if (erro) return toast(erro); d.close(); }; },
  });
}
/* editar fase e método: passo a passo com resumo */
function editaFase(depois) {
  const E = D.estado(), at = E.metodos.find((m) => m.ativo !== false && !m.fim) || {};
  const st = { passo: 1, sit: E.perfil?.situacao || (at.metodo ? 'metodo' : 'natural'), met: at.metodo || '', v: at.metodo ? { ...at } : {} };
  const total = () => (st.sit === 'metodo' ? 4 : 2);
  const M = () => METODOS.find((m) => m.id === st.met);
  const camposData = () => { const m = M(); if (!m) return []; const L = [['nomeComercial', 'text', 'Nome comercial (opcional)']]; if (m.anos) L.push(['insercao', 'date', 'Quando colocou'], ['retiradaPrevista', 'date', 'Troca/retirada prevista (se o médico informou)']); if (m.dias) L.push(['ultimaAplicacao', 'date', 'Última aplicação'], ['intervaloDias', 'number', `Intervalo receitado, em dias (o comum é ${m.dias})`]); if (m.diario || m.ciclo) L.push(['inicio', 'date', 'Quando começou a usar']); return L; };
  const corpo = () => {
    const passoReal = st.sit !== 'metodo' && st.passo === 2 ? 4 : st.passo;
    if (passoReal === 1) return `<h3 class="sd2__q">Qual é a sua fase agora?</h3><div class="sd2__ops">${Object.entries(SITUACOES).map(([k, l]) => `<button class="sd2__op${k === st.sit ? ' is-on' : ''}" data-sit="${k}">${esc(l)}${icon('right', 16)}</button>`).join('')}</div>`;
    if (passoReal === 2) return `<h3 class="sd2__q">Qual método você usa?</h3>${[...new Set(METODOS.map((m) => m.grupo))].filter((g) => g !== 'Fases da vida').map((g) => `<h4 class="sd2__sub">${esc(g)}</h4><div class="sd2__ops">${METODOS.filter((m) => m.grupo === g && m.id !== 'nenhum').map((m) => `<button class="sd2__op${m.id === st.met ? ' is-on' : ''}" data-met="${m.id}">${esc(m.nome)}${icon('right', 16)}</button>`).join('')}</div>`).join('')}`;
    if (passoReal === 3) return `<small class="sd2__sobre">${esc(M().nome)}</small><h3 class="sd2__q">Quando foram as datas?</h3><p class="sd2__mini">${esc(M().txt)}</p>${camposData().map(([k, tipo, l]) => `<label class="flabel">${esc(l)}</label><input class="input" type="${tipo}" data-f="${k}" ${tipo === 'date' ? `max="${addDays(todayKey(), 3650)}"` : ''} value="${esc(st.v[k] ?? '')}">`).join('')}`;
    return `<h3 class="sd2__q">Confira antes de salvar</h3><div class="sd2__resumo"><div><small>Fase</small><b>${esc(SITUACOES[st.sit])}</b><button class="btn-text" data-ir="1">Alterar</button></div>
      ${st.sit === 'metodo' ? `<div><small>Método</small><b>${esc(M()?.nome || '—')}</b><button class="btn-text" data-ir="2">Alterar</button></div>${camposData().filter(([k]) => st.v[k]).map(([k, tipo, l]) => `<div><small>${esc(l)}</small><b>${tipo === 'date' ? br(st.v[k]) : esc(st.v[k])}</b><button class="btn-text" data-ir="3">Alterar</button></div>`).join('')}` : ''}</div>`;
  };
  const html = () => casca({ titulo: 'Fase e método', voltar: st.passo > 1, passo: st.passo, total: total(), corpo: corpo(), rodape: st.passo === total() ? '<button class="btn btn--primary btn--block" data-salvar>Salvar</button>' : (st.sit === 'metodo' && st.passo === 3 ? '<button class="btn btn--primary btn--block" data-cont>Continuar</button>' : '') });
  openSheet({
    className: 'sheet--tall',
    html: html(),
    onClose: depois,
    onMount: (s) => {
      const vai = (p) => { st.passo = p; s.set(html()); };
      const lerCampos = () => s.el.querySelectorAll('[data-f]').forEach((i) => { st.v[i.dataset.f] = i.value ? (i.type === 'number' ? Number(i.value) : i.value) : undefined; });
      const vo = s.el.querySelector('[data-voltar]'); if (vo) vo.onclick = () => { lerCampos(); vai(st.passo - 1); };
      s.el.querySelectorAll('[data-sit]').forEach((b) => (b.onclick = () => { st.sit = b.dataset.sit; vai(2); }));
      s.el.querySelectorAll('[data-met]').forEach((b) => (b.onclick = () => { if (b.dataset.met !== st.met) st.v = {}; st.met = b.dataset.met; vai(3); }));
      const co = s.el.querySelector('[data-cont]'); if (co) co.onclick = () => { lerCampos(); vai(4); };
      s.el.querySelectorAll('[data-ir]').forEach((b) => (b.onclick = () => vai(Number(b.dataset.ir))));
      const sv = s.el.querySelector('[data-salvar]');
      if (sv) sv.onclick = () => {
        if (st.sit === 'metodo' && !st.met) return vai(2);
        const { desfaz } = D.comDesfazer(() => {
          D.salvaPerfil({ situacao: st.sit });
          const v = Object.fromEntries(Object.entries(st.v).filter(([k, x]) => x !== undefined && x !== '' && !['id', 'kind', 'tipo', 'legado', 'updatedAt', 'createdAt'].includes(k)));
          if (st.sit === 'metodo') {
            if (at.id && !at.legado && at.metodo !== st.met) D.salva('metodo', { ...at, ativo: false, fim: todayKey() }); // troca: o anterior vira histórico
            D.salva('metodo', { ...(at.id && !at.legado && at.metodo === st.met ? at : {}), ...v, metodo: st.met, ativo: true });
            const leg = personal.items.find((x) => x.id === 'ciclo-metodo') || {}; // previsões do Meu ciclo em sintonia
            savePersonal({ ...leg, id: 'ciclo-metodo', kind: 'cicloMetodo', metodo: st.met, ...(v.insercao ? { colocado: v.insercao } : {}), ...(v.ultimaAplicacao ? { dose: v.ultimaAplicacao } : {}), ...(v.inicio ? { inicio: v.inicio } : {}) });
          } else if (at.id && !at.legado) D.salva('metodo', { ...at, ativo: false, fim: todayKey() });
        });
        s.close(); desfazToast('Perfil salvo', desfaz, depois);
      };
    },
  });
}

/* ---------- TELA 6: histórico ---------- */
function historico(depois) {
  const html = () => {
    const an = D.ve(), pas = an.temporal.filter((x) => !x.aberto).sort((a, b) => (a.atual.ate < b.atual.ate ? 1 : -1));
    const MESES = ['janeiro', 'fevereiro', 'março', 'abril', 'maio', 'junho', 'julho', 'agosto', 'setembro', 'outubro', 'novembro', 'dezembro'];
    const grupos = new Map(); for (const x of pas) { const k = x.atual.ate.slice(0, 7); (grupos.get(k) || grupos.set(k, []).get(k)).push(x); }
    const AL = D.estado().alertas.slice().sort((a, b) => (a.date < b.date ? 1 : -1)).slice(0, 20);
    return casca({ titulo: 'Histórico', corpo: `${[...grupos].map(([k, L]) => `<h4 class="sd2__sub">${MESES[Number(k.slice(5)) - 1]} de ${k.slice(0, 4)}</h4><div class="sd2__lista">${L.map(linha).join('')}</div>`).join('') || '<p class="sd2__vazio">Ainda não há sintomas que já passaram.</p>'}
      ${AL.length ? `<h4 class="sd2__sub">Avisos que eu mostrei</h4><div class="sd2__resumo">${AL.map((a) => `<div><small>${br(a.date)} · ${esc(NIVEL[a.nivel]?.[0] || '')}</small><b>${esc(primeiraFrase(a.msg))}</b></div>`).join('')}</div>` : ''}` });
  };
  openSheet({ className: 'sheet--tall', html: html(), onClose: depois, onMount: (s) => s.el.querySelectorAll('[data-sint]').forEach((b) => (b.onclick = () => detalhe(b.dataset.sint, () => !s.closed && s.set(html())))) });
}

/* ---------- TELA 7: preparar minha consulta ---------- */
export function htmlRelatorio(R, nomeP = '') {
  const I = R.informado, A = R.analise;
  const li = (a) => a.map((x) => `<li>${x}</li>`).join('') || '<li>—</li>';
  return `<h1>Resumo para a consulta</h1><p class="m">${nomeP ? `${esc(nomeP)} · ` : ''}gerado em ${new Date().toLocaleDateString('pt-BR')} · últimos 90 dias</p>
    <h2>O que ela informou</h2>
    <h3>Perfil</h3><p>${esc(I.perfil)}${I.metodo ? ` · ${esc(I.metodo.nome)}${I.metodo.nomeComercial ? ` (${esc(I.metodo.nomeComercial)})` : ''}` : ''}</p>${I.datasMetodo.length ? `<ul>${li(I.datasMetodo.map((d) => esc(`${d.txt}${d.data ? `: ${br(d.data)}` : ''}`)))}</ul>` : ''}
    <h3>Sintomas registrados</h3><table><tr><th>Data</th><th>Sintoma</th><th>Intensidade</th><th>Detalhes</th></tr>${I.registros.map((r) => `<tr><td>${br(r.data)}</td><td>${esc(r.sintoma)}</td><td>${r.intensidade ?? '—'}</td><td>${esc([r.status === 'sumiu' ? 'passou' : r.status === 'melhorou' ? 'melhorou' : '', ...r.respostas.map(([k, v]) => `${k} ${v}`), r.nota].filter(Boolean).join(' · '))}</td></tr>`).join('') || '<tr><td colspan="4">Nenhum</td></tr>'}</table>
    <h3>Menstruações</h3><p>${I.menstruacoes.map(br).join(', ') || '—'}</p>
    <h3>Cirurgias, procedimentos e exames</h3><ul>${li(I.eventos.map((e) => esc(`${e.data ? br(e.data) : 's/ data'} — ${e.titulo}`)))}</ul>
    <h3>Remédios em uso</h3><ul>${li(I.medicamentos.map((m) => esc(`${m.nome}${m.para ? ` (${m.para})` : ''}`)))}</ul>
    <h2>Organização feita pelo Lembra</h2>
    <h3>Evolução</h3><ul>${li(A.evolucao.map((e) => esc(`${e.sintoma}: ${e.diasNoPeriodo} ${e.diasNoPeriodo === 1 ? 'dia' : 'dias'} nos últimos 90, ${e.episodios} ${e.episodios === 1 ? 'episódio' : 'episódios'}${e.marcas.length ? ` — ${e.marcas.map((m) => MARCA[m]?.[0] || m).join(', ').toLowerCase()}` : ''}${e.pertoDaMenstruacao ? ' — perto da menstruação' : ''}${e.aposMetodo ? ` — ${e.aposMetodo}` : ''}`)))}</ul>
    ${A.juntos.length ? `<h3>Apareceram juntos</h3><ul>${li(A.juntos.map(esc))}</ul>` : ''}
    ${A.alertas.length ? `<h3>Avisos mostrados</h3><ul>${li(A.alertas.map((a) => esc(`${br(a.data)} — ${a.msg}`)))}</ul>` : ''}
    ${A.perguntasPendentes.length ? `<h3>Dúvidas para levar</h3><ul>${li(A.perguntasPendentes.map(esc))}</ul>` : ''}
    <p class="aviso">${esc(R.aviso)}</p><p class="m">Motor ${esc(R.versoes.versaoMotor)} · regras ${esc(R.versoes.versaoRegras)} · catálogo ${esc(R.versoes.versaoCatalogo)}</p>`;
}
function consulta() {
  const R = D.relat(todayKey(), nome()), corpo = htmlRelatorio(R, nome());
  openSheet({
    className: 'sheet--tall',
    html: casca({ titulo: 'Preparar minha consulta', corpo: `<p class="sd2__mini">Este é o resumo que vai no PDF. Confira e salve.</p><div class="sd2__doc">${corpo}</div>`, rodape: navigator.share ? `<div class="sd2__dois"><button class="btn btn--soft" data-sh>${icon('share', 16)} Compartilhar</button><button class="btn btn--primary" data-pdf>${icon('download', 16)} Salvar PDF</button></div>` : `<button class="btn btn--primary btn--block" data-pdf>${icon('download', 16)} Salvar PDF</button>` }),
    onMount: (s) => {
      s.el.querySelector('[data-pdf]').onclick = () => {
        const w = window.open('', '_blank'); if (!w) return toast('Libere as janelas do navegador para salvar o PDF.');
        w.document.write(`<!doctype html><html lang="pt-BR"><head><meta charset="utf-8"><title>Resumo para a consulta</title><style>body{font:14px/1.5 system-ui,sans-serif;color:#222;margin:32px;max-width:760px}h1{font-size:22px;margin:0}h2{font-size:17px;margin:22px 0 6px;border-bottom:2px solid #D6336C;padding-bottom:4px}h3{font-size:14px;margin:14px 0 4px}table{width:100%;border-collapse:collapse;font-size:12px}td,th{border:1px solid #ddd;padding:4px 6px;text-align:left}.m{color:#777;font-size:12px}.aviso{background:#fff4e6;padding:10px;border-radius:8px}</style></head><body>${corpo}<script>setTimeout(()=>print(),300)<\/script></body></html>`);
        w.document.close();
      };
      const sh = s.el.querySelector('[data-sh]'); if (sh) sh.onclick = () => navigator.share({ title: 'Resumo para a consulta', text: s.el.querySelector('.sd2__doc').innerText }).catch(() => {});
    },
  });
}

/* ---------- TELA 8: privacidade ---------- */
function privacidade(hubSheet) {
  const html = () => casca({ titulo: 'Privacidade', corpo: `
    <p class="sd2__mini">Seus dados de saúde ficam só na sua conta. Ninguém mais acessa pelo app.</p>
    <div class="sd2__lista">
      <button class="sd2__row" data-av>${tile('bell', '#7A5AF8')}<span class="sd2__rt"><b>Aviso “Como você está hoje?”</b><small>${D.avisosLigados() ? 'Ligado · toque para desligar' : 'Desligado · toque para ligar'}</small></span></button>
      <button class="sd2__row" data-bx>${tile('download', '#0E8C8A')}<span class="sd2__rt"><b>Baixar meus dados</b><small>Arquivo com tudo que você anotou</small></span></button>
      <button class="sd2__row" data-ap>${tile('trash', '#E03131')}<span class="sd2__rt"><b>Apagar tudo</b><small>E retirar o consentimento</small></span></button>
    </div>` });
  openSheet({
    className: 'sheet--tall',
    html: html(),
    onMount: (s) => {
      s.el.querySelector('[data-av]').onclick = () => { D.ligaAvisos(!D.avisosLigados()); s.set(html()); toast(D.avisosLigados() ? 'Aviso ligado' : 'Aviso desligado'); };
      s.el.querySelector('[data-bx]').onclick = () => { const b = new Blob([D.exporta()], { type: 'application/json' }), a = document.createElement('a'); a.href = URL.createObjectURL(b); a.download = `lembra-saude-${todayKey()}.json`; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 4000); };
      s.el.querySelector('[data-ap]').onclick = async () => { if (await confirmDialog({ title: 'Apagar todos os dados de saúde?', text: 'Sintomas, respostas, perfil, eventos e remédios. Suas menstruações no Meu ciclo continuam.', ok: 'Apagar tudo', danger: true, digite: 'APAGAR' })) { D.apagaTudo(); s.close(); hubSheet.close(); toast('Apagado.'); } };
    },
  });
}

/* frase de apoio da IA (opcional, pseudonimizada): só no estado "tudo anotado", em uma linha. Sem IA, fica a do motor. */
let iaCache = null;
async function fraseIa(s) {
  try {
    const el = s.el.querySelector('[data-ia]'); if (!el || store.mode !== 'cloud') return;
    const an = D.ve(), at = an.temporal.filter((x) => x.aberto);
    if (an.alertas.length || !at.length) return;
    const chave = todayKey() + at.map((x) => x.sintoma + x.marcas.join()).join('|');
    if (!iaCache || iaCache.k !== chave) {
      const { api } = await import('../avisos.js');
      const sintomas = at.map((x) => ({ nome: x.nome, marcas: x.marcas, dias: Math.round((Date.parse(todayKey()) - Date.parse(x.atual.de)) / 864e5) }));
      iaCache = { k: chave, t: primeiraFrase((await api('/saude/ia', { sintomas }))?.texto || '').slice(0, 120) };
    }
    if (iaCache.t && !s.closed) el.textContent = iaCache.t;
  } catch { /* sem IA: segue a frase do motor */ }
}
