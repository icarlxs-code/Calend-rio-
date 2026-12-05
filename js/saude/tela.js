/* Minha saúde — dentro do Meu ciclo. O mascote faz poucas perguntas por dia (sim/não, opções, escala), cada
   resposta vai para os dados dela (dados.js) e o motor (motor.js) decide a próxima. Nada aqui diagnostica,
   prescreve ou manda parar método: só organiza, acompanha e, diante de sinais de alerta, orienta procurar
   atendimento (regras clínicas determinísticas, com fonte). Funciona sem internet e sem IA. */
import { personal, savePersonal } from '../personal.js';
import { store } from '../store.js';
import { todayKey, esc } from '../utils.js';
import { openSheet, sheetHead, toast, confirmDialog } from '../components.js';
import { icon } from '../icons.js';
import { sininho, vivo, alive } from '../sininho.js';
import { catalogo, buscaSintomas, nomeSintoma, sintomaInfo, SITUACOES, METODOS, fmt } from './motor.js';
import * as D from './dados.js';

const HUMOR = { preocupado: 'surpreso', carinho: 'amor', atento: 'feliz', feliz: 'feliz' };
const MARCA = { novo: ['Novo', '#7A5AF8'], voltou: ['Voltou', '#E8590C'], persistente: ['Persistente', '#C2255C'], piorou: ['Piorou', '#E03131'], melhorou: ['Melhorou', '#12A150'], sumiu: ['Passou', '#12A150'], recorrente: ['Recorrente', '#1971C2'] };
const NIVEL = { emergencia: ['Procure atendimento agora', '#E03131', 'alert'], hoje: ['Procure atendimento hoje', '#E8590C', 'clock'], breve: ['Marque uma consulta', '#1971C2', 'calendar'] };
const CAT_IC = { gineco: 'heart', corrimento: 'droplet', sangramento: 'droplet', menstrual: 'droplet', hormonal: 'sparkle', mama: 'heart', urinario: 'droplet', digestivo: 'pulse', neuro: 'star', muscular: 'pulse', pele: 'sparkle', emocional: 'heart', sono: 'clock', sexual: 'heart', menopausa: 'star', gravidez: 'heart', posparto: 'heart', contraceptivo: 'shield', geral: 'pulse', outro: 'plus' };
const nome = () => (store.user?.displayName || store.me?.name || '').split(' ')[0] || '';
const tile = (ic, c) => `<span class="fz__tile" style="--c:${c}">${icon(ic, 18)}</span>`;

/* ---------- consentimento (LGPD): antes de guardar qualquer dado de saúde ---------- */
function consentimento(depois) {
  openSheet({
    className: 'sheet--tall',
    html: `${sheetHead('Minha saúde')}
    <div class="page page--sheet fz sd">
      <div class="sd__intro"><span class="sd__masc">${sininho('amor', { size: 120 })}</span>
        <h3>Eu acompanho como você se sente</h3>
        <p>Você me conta sintomas, seu método e consultas. Eu lembro de tudo, pergunto como está nos dias seguintes e preparo um resumo para levar ao médico.</p></div>
      <ul class="sd__lgpd">
        <li>${icon('lock', 16)}<span><b>Só você vê.</b> Fica protegido na sua conta; ninguém mais acessa pelo app.</span></li>
        <li>${icon('shield', 16)}<span><b>Não é diagnóstico.</b> Eu organizo e aviso quando um sinal pede atendimento, com a fonte oficial.</span></li>
        <li>${icon('download', 16)}<span><b>É seu.</b> Você pode baixar ou apagar tudo quando quiser.</span></li>
        <li>${icon('bell', 16)}<span><b>Avisos discretos.</b> A notificação só diz “Como você está hoje?”.</span></li>
      </ul>
      <button class="btn btn--primary btn--block" data-ok>Concordo, vamos começar</button>
      <button class="btn btn--ghost btn--block" data-close>Agora não</button>
      <p class="fhelp">Usamos esses dados só para cuidar de você (LGPD, art. 11, com seu consentimento). Você pode retirar o consentimento em Privacidade.</p>
    </div>`,
    onMount: (s) => { const m = s.el.querySelector('[data-snh]'); if (m) { alive(); vivo(m, { gestos: ['pisca', 'sim'] }); } s.el.querySelector('[data-ok]').onclick = () => { D.daConsentimento(); s.close(); setTimeout(depois, 250); }; },
  });
}
export function openSaude() { if (!D.temConsentimento()) return consentimento(openSaude); hub(); }

/* ---------- uma pergunta por vez, no balão do mascote ---------- */
function campoPergunta(q) {
  if (q.tipo === 'perfil') return q.k === 'intervaloDias'
    ? `<div class="sd__in"><input class="input" type="number" min="1" max="400" inputmode="numeric" placeholder="dias" data-val><button class="btn btn--primary" data-env>Ok</button></div>`
    : `<div class="sd__in"><input class="input" type="date" max="${todayKey()}" data-val><button class="btn btn--primary" data-env>Ok</button></div>`;
  if (q.tipo === 'escala') return `<div class="sd__esc">${Array.from({ length: 11 }, (_, i) => `<button data-r="${i}" style="--i:${i}">${i}</button>`).join('')}</div><div class="sd__escl"><span>nada</span><span>muito forte</span></div>`;
  if (q.tipo === 'dias') return `<div class="sd__in"><input class="input" type="number" min="0" max="365" inputmode="numeric" placeholder="dias" data-val><button class="btn btn--primary" data-env>Ok</button></div>`;
  if (q.tipo === 'texto') return `<div class="sd__in"><input class="input" maxlength="200" placeholder="Escreva aqui" data-val><button class="btn btn--primary" data-env>Ok</button></div>`;
  const op = q.op || (q.tipo === 'sn' || q.tipo2 === 'sn' ? ['Sim', 'Não'] : []);
  const v = (o) => (q.tipo === 'sn' ? (o === 'Sim' ? 'sim' : o === 'Não' ? 'nao' : o) : o);
  return `<div class="sd__ops${op.length === 2 ? ' is-2' : op.length === 4 ? ' is-4' : ''}">${op.map((o) => `<button data-r="${esc(v(o))}">${esc(o)}</button>`).join('')}</div>`;
}
function cartaoPergunta(P) {
  if (!P.length) return '';
  const q = P[0];
  return `<section class="sd__q" data-q>
    <div class="sd__qh"><span class="sd__qm">${sininho('feliz', { size: 58 })}</span><div><small>${P.length > 1 ? `Pergunta rápida · mais ${P.length - 1}` : 'Pergunta rápida'}</small><b>${esc(q.t)}</b></div></div>
    ${campoPergunta(q)}
    <button class="sd__pula" data-pula>Prefiro não responder</button>
  </section>`;
}

/* ---------- a tela principal ---------- */
function hub() {
  let busca = '', cat = '';
  const html = () => {
    const an = D.ve(todayKey(), nome()), c = an.comunicacao, A = an.alertas, T = an.temporal;
    D.guardaAlertas(A);
    const ativos = T.filter((x) => x.aberto), passados = T.filter((x) => !x.aberto).slice(0, 6);
    const P = an.perfil, met = P.metodo ? METODOS.find((m) => m.id === P.metodo.metodo) : null;
    const E = D.estado(), crise = A.some((a) => a.regra === 'crise-emocional');
    const res = busca ? buscaSintomas(busca, 8) : cat ? catalogo.sintomas.filter((s) => s.cat === cat) : [];
    return `${sheetHead('Minha saúde')}
    <div class="page page--sheet fz sd">
      <section class="sd__hero is-${esc(c.humor)}"><span class="sd__masc">${sininho(HUMOR[c.humor] || 'feliz', { size: 96 })}</span>
        <div><b>${esc(c.titulo)}</b>${A.length ? '' : `<p>${esc(c.texto)}</p>`}<small>${esc(c.apoio)}</small></div></section>
      ${A.map((a) => { const [t, cor, ic] = NIVEL[a.nivel]; return `<section class="sd__al" style="--c:${cor}">${tile(ic, cor)}<div><small>${t}</small><b>${esc(a.msg)}</b>
        <div class="sd__alb">${a.nivel === 'emergencia' ? `<a class="btn btn--sm" href="tel:192">${icon('phone', 14)} SAMU 192</a>` : ''}${a.regra === 'crise-emocional' ? `<a class="btn btn--sm" href="tel:188">${icon('phone', 14)} CVV 188</a>` : ''}</div>
        <em>Fonte: ${a.fontes.filter(Boolean).map((f) => `<a href="${esc(f.url)}" target="_blank" rel="noopener">${esc(f.nome)}</a>`).join(', ')} · orientação, não diagnóstico</em></div></section>`; }).join('')}
      ${crise ? '' : cartaoPergunta(an.perguntas)}
      <section class="fz__card sd__reg">
        <h3>${icon('plus', 16)} O que você está sentindo?</h3>
        <div class="sd__busca">${icon('search', 16)}<input class="input" placeholder="Ex.: cólica, corrimento, dor de cabeça…" data-busca value="${esc(busca)}"></div>
        ${busca || cat ? `<div class="sd__res">${res.map((s) => `<button data-sint="${esc(s.id)}"><b>${esc(s.nome)}</b>${s.hpo ? '<small>termo clínico ✓</small>' : ''}</button>`).join('') || `<button data-sint="outro:${esc(busca)}"><b>Anotar “${esc(busca)}”</b><small>do seu jeito</small></button>`}</div>` : ''}
        <div class="sd__cats">${catalogo.categorias.map(([id, n]) => `<button class="${cat === id ? 'is-on' : ''}" data-cat="${id}">${icon(CAT_IC[id] || 'pulse', 14)}${esc(n)}</button>`).join('')}</div>
      </section>
      ${ativos.length ? `<section class="fz__sec"><h3><span>${icon('pulse', 16)} Acompanhando agora</span></h3>${ativos.map(linhaSintoma).join('')}</section>` : ''}
      ${an.correlacoes.length ? `<section class="fz__card sd__cor"><h3>${icon('sparkle', 16)} Aparecem juntos</h3>${an.correlacoes.slice(0, 3).map((x) => `<p>${esc(x.txt)}</p>`).join('')}<small>Isso mostra que aconteceram nos mesmos dias, não que um causa o outro.</small></section>` : ''}
      <section class="fz__sec"><h3><span>${icon('shield', 16)} Meu perfil</span></h3>
        <button class="fz__row" data-perfil>${tile('shield', '#7A5AF8')}<div class="fz__rt"><strong>${esc(P.situacaoTxt)}</strong><small>${met ? esc(met.nome) + (P.datas[0] ? ` · ${esc(P.datas[0].txt)}${P.datas[0].data ? ` ${fmt(P.datas[0].data)}` : ''}` : '') : 'Toque para contar seu método ou fase'}</small></div>${P.pendencias.length ? '<em class="cz__st is-p">completar</em>' : icon('right', 18)}</button>
        <button class="fz__row" data-eventos>${tile('note', '#0E8C8A')}<div class="fz__rt"><strong>Cirurgias, exames e remédios</strong><small>${(E.eventos.length + E.meds.length) ? `${E.eventos.length} eventos · ${E.meds.length} remédios` : 'Laqueadura, cesárea, implante, exames…'}</small></div>${icon('right', 18)}</button>
      </section>
      ${passados.length ? `<section class="fz__sec"><h3><span>${icon('chart', 16)} Histórico</span></h3>${passados.map(linhaSintoma).join('')}</section>` : ''}
      <button class="sd__cons" data-consulta>${icon('note', 22)}<span><b>Preparar minha consulta</b><small>Um resumo organizado para mostrar ao médico (PDF)</small></span>${icon('right', 18)}</button>
      <button class="fz__row" data-priv>${tile('lock', '#495057')}<div class="fz__rt"><strong>Privacidade</strong><small>Baixar ou apagar meus dados de saúde</small></div>${icon('right', 18)}</button>
      <p class="fhelp">${icon('lock', 12)} Só você vê. O Lembra não diagnostica nem substitui o médico. Regras de alerta baseadas em fontes oficiais (NHS, CDC, Ministério da Saúde), aguardando validação clínica.</p>
    </div>`;
  };
  openSheet({
    className: 'sheet--tall',
    html: html(),
    onMount: (s) => {
      const re = (foco) => { s.set(html()); bind(); if (foco) { const i = s.el.querySelector('[data-busca]'); if (i) { i.focus(); i.setSelectionRange(i.value.length, i.value.length); } } };
      const bind = () => {
        s.el.querySelectorAll('.sd__masc [data-snh], .sd__qm [data-snh]').forEach((m) => { alive(); vivo(m, { gestos: ['pisca', 'sim', 'olhaLados'] }); });
        const q = s.el.querySelector('[data-q]');
        if (q) {
          const P = D.ve(todayKey(), nome()).perguntas, cur = P[0];
          const vai = (v) => { if (v === '' || v == null) return toast('Preenche aqui ou toque em “Prefiro não responder”.'); D.responde(cur, v); q.classList.add('is-ok'); if (navigator.vibrate) navigator.vibrate(8); setTimeout(() => re(), 320); };
          q.querySelectorAll('[data-r]').forEach((b) => (b.onclick = () => vai(cur.tipo === 'escala' ? Number(b.dataset.r) : b.dataset.r)));
          const env = q.querySelector('[data-env]'); if (env) env.onclick = () => vai(q.querySelector('[data-val]').value);
          q.querySelector('[data-pula]').onclick = () => { D.responde({ ...cur, tipo: 'pulada', sintoma: null }, 'pulou'); q.classList.add('is-ok'); setTimeout(() => re(), 320); };
        }
        const bi = s.el.querySelector('[data-busca]'); let t; if (bi) bi.oninput = () => { clearTimeout(t); t = setTimeout(() => { busca = bi.value.trim(); cat = ''; re(true); }, 220); };
        s.el.querySelectorAll('[data-cat]').forEach((b) => (b.onclick = () => { cat = cat === b.dataset.cat ? '' : b.dataset.cat; busca = ''; re(); }));
        s.el.querySelectorAll('[data-sint]').forEach((b) => (b.onclick = () => intensidade(b.dataset.sint, () => { busca = ''; cat = ''; re(); s.el.querySelector('.page')?.scrollTo({ top: 0, behavior: 'smooth' }); })));
        s.el.querySelectorAll('[data-hist]').forEach((b) => (b.onclick = () => detalhe(b.dataset.hist, re)));
        s.el.querySelector('[data-perfil]').onclick = () => editaPerfil(re);
        s.el.querySelector('[data-eventos]').onclick = () => eventos(re);
        s.el.querySelector('[data-consulta]').onclick = () => consulta();
        s.el.querySelector('[data-priv]').onclick = () => privacidade(s);
      };
      bind();
      fraseIa(s);
    },
  });
}
/* frase de apoio da IA (opcional): só com sintomas ativos, sem alerta, uma vez por dia; resumo pseudonimizado.
   Se a IA falhar, fica a frase do motor — nada depende dela. */
let iaCache = null;
async function fraseIa(s) {
  try {
    if (store.mode !== 'cloud') return;
    const an = D.ve(), at = an.temporal.filter((x) => x.aberto);
    if (an.alertas.length || !at.length) return;
    const chave = todayKey() + at.map((x) => x.sintoma + x.marcas.join()).join('|');
    if (!iaCache || iaCache.k !== chave) {
      const { api } = await import('../avisos.js');
      const sintomas = at.map((x) => ({ nome: x.nome, marcas: x.marcas, dias: Math.round((Date.parse(todayKey()) - Date.parse(x.atual.de)) / 864e5) }));
      iaCache = { k: chave, t: (await api('/saude/ia', { sintomas }))?.texto || '' };
    }
    const el = s.el.querySelector('.sd__hero small');
    if (iaCache.t && el) { el.style.transition = 'opacity .3s'; el.style.opacity = 0; setTimeout(() => { el.textContent = iaCache.t; el.style.opacity = 1; }, 300); }
  } catch { /* sem IA: segue a frase do motor */ }
}
function linhaSintoma(x) {
  const j = x.janelas, pts = [j.d7, j.d30, j.d90].map((n, i) => `<i style="--h:${Math.min(100, n * [14, 4, 1.4][i])}%"></i>`).join('');
  return `<button class="fz__row sd__s" data-hist="${esc(x.sintoma)}">${tile(CAT_IC[sintomaInfo(x.sintoma)?.cat] || 'pulse', '#D6336C')}<div class="fz__rt"><strong>${esc(x.nome)}</strong><small>${x.marcas.map((m) => MARCA[m] ? `<em class="sd__m" style="--c:${MARCA[m][1]}">${MARCA[m][0]}</em>` : '').join('')} ${x.aberto ? `desde ${fmt(x.atual.de)}` : `até ${fmt(x.atual.ate)}`}${x.atual.intensidade != null ? ` · ${x.atual.intensidade}/10` : ''}</small></div><span class="sd__sp" title="7, 30 e 90 dias">${pts}</span></button>`;
}

/* ---------- registrar: intensidade rápida (as perguntas específicas vêm depois, no balão) ---------- */
function intensidade(id, depois) {
  openSheet({
    className: 'sheet--dialog',
    html: `<div class="dialog sd__int"><h3>${esc(nomeSintoma(id))}</h3><p class="fhelp">Quanto está incomodando agora?</p>
      <div class="sd__esc">${Array.from({ length: 11 }, (_, i) => `<button data-i="${i}" style="--i:${i}">${i}</button>`).join('')}</div><div class="sd__escl"><span>quase nada</span><span>muito forte</span></div>
      <button class="btn btn--ghost btn--block" data-i="">Não sei dizer</button></div>`,
    onMount: (d) => d.el.querySelectorAll('[data-i]').forEach((b) => (b.onclick = () => { D.registra(id, { intensidade: b.dataset.i === '' ? null : Number(b.dataset.i) }); d.close(); toast('Anotado ✓ Vou te perguntar mais um pouquinho.'); setTimeout(depois, 200); })),
  });
}
function detalhe(id, depois) {
  const an = D.ve(), x = an.temporal.find((t) => t.sintoma === id); if (!x) return;
  const R = D.estado().registros.filter((r) => r.sintoma === id).sort((a, b) => (a.date < b.date ? 1 : -1)).slice(0, 12);
  const j = x.janelas;
  openSheet({
    className: 'sheet--tall',
    html: `${sheetHead(x.nome)}<div class="page page--sheet fz sd">
      <div class="fz__grid">${[['Hoje', j.hoje], ['7 dias', j.d7], ['30 dias', j.d30], ['90 dias', j.d90]].map(([l, n]) => `<div class="fz__k"><small>${l}</small><b>${n}</b><em>${n === 1 ? 'dia' : 'dias'}</em></div>`).join('')}</div>
      <section class="fz__card"><p>${x.marcas.map((m) => MARCA[m] ? `<em class="sd__m" style="--c:${MARCA[m][1]}">${MARCA[m][0]}</em>` : '').join(' ')}</p>
        <p class="fhelp">${x.episodios} ${x.episodios === 1 ? 'vez' : 'vezes'} no total.${x.perto_menstruacao ? ` ${x.perto_menstruacao}× perto da menstruação.` : ''}</p>
        ${x.aposMetodo ? `<p class="fhelp">${esc(x.aposMetodo.txt)}</p>` : ''}</section>
      <section class="fz__sec"><h3><span>Seus registros</span></h3>${R.map((r) => `<div class="fz__row"><div class="fz__rt"><strong>${fmt(r.date)}${r.intensidade != null ? ` · ${r.intensidade}/10` : ''}</strong><small>${r.status === 'sumiu' ? 'passou' : r.status === 'melhorou' ? 'melhorou' : 'sentindo'}${Object.keys(r.respostas || {}).length ? ` · ${Object.keys(r.respostas).length} respostas` : ''}</small></div></div>`).join('')}</section>
      <button class="btn btn--primary btn--block" data-passou>Já passou</button>
    </div>`,
    onMount: (s) => { s.el.querySelector('[data-passou]').onclick = () => { D.registra(id, { status: 'sumiu' }); s.close(); toast('Que bom! 💛'); depois(); }; },
  });
}

/* ---------- perfil reprodutivo e método, com as datas ---------- */
function editaPerfil(depois) {
  const E = D.estado(), at = E.metodos.find((m) => m.ativo !== false && !m.fim) || {};
  let sit = E.perfil?.situacao || (at.metodo ? 'metodo' : 'natural'), met = at.metodo || '';
  const campos = () => {
    const m = METODOS.find((x) => x.id === met);
    if (sit !== 'metodo' || !m) return '';
    const v = (k) => esc(at.metodo === met ? at[k] || '' : '');
    const d = (k, l) => `<label class="flabel">${l}</label><input class="input" type="date" data-f="${k}" value="${v(k)}">`;
    return `<p class="fhelp">${esc(m.txt)}</p>
      <label class="flabel">Nome comercial (opcional)</label><input class="input" data-f="nomeComercial" maxlength="60" value="${v('nomeComercial')}">
      ${m.anos ? `${d('insercao', 'Quando colocou')}${d('retiradaPrevista', 'Retirada/troca prevista (se o médico informou)')}` : ''}
      ${m.dias ? `${d('ultimaAplicacao', 'Última aplicação')}<label class="flabel">Intervalo prescrito (dias)</label><input class="input" type="number" min="1" max="400" data-f="intervaloDias" placeholder="o usual é ${m.dias}" value="${v('intervaloDias')}">` : ''}
      ${m.diario || m.ciclo ? d('inicio', 'Quando começou a usar') : ''}
      ${m.diario ? `<label class="flabel">Esqueceu algum comprimido? Marque o dia</label><div class="sd__in"><input class="input" type="date" max="${todayKey()}" data-esq><button class="btn" data-addesq>Anotar</button></div><p class="fhelp" data-esql>${(at.esquecimentos || []).slice(-5).map(fmt).join(', ')}</p>` : ''}`;
  };
  const corpo = () => `<label class="flabel">Sua fase agora</label><div class="cz__chips">${Object.entries(SITUACOES).map(([k, l]) => `<button class="cz__chip${k === sit ? ' is-on' : ''}" style="--c:#7A5AF8" data-sit="${k}">${esc(l)}</button>`).join('')}</div>
    ${sit === 'metodo' ? `<label class="flabel">Método</label><div class="cz__chips">${METODOS.filter((m) => !['nenhum', 'gestante', 'menopausa', 'amamentando'].includes(m.id)).map((m) => `<button class="cz__chip${m.id === met ? ' is-on' : ''}" style="--c:#D6336C" data-met="${m.id}">${esc(m.nome)}</button>`).join('')}</div>` : ''}
    <div data-campos>${campos()}</div>`;
  let esq = [...(at.esquecimentos || [])];
  openSheet({
    className: 'sheet--tall',
    html: `${sheetHead('Meu perfil', { left: '<button class="btn-text" data-close>Cancelar</button>', right: '<button class="btn btn--primary btn--sm" data-ok>Salvar</button>' })}<div class="page page--sheet fz cz" data-corpo>${corpo()}</div>`,
    onMount: (s) => {
      const bind = () => {
        s.el.querySelectorAll('[data-sit]').forEach((b) => (b.onclick = () => { sit = b.dataset.sit; s.el.querySelector('[data-corpo]').innerHTML = corpo(); bind(); }));
        s.el.querySelectorAll('[data-met]').forEach((b) => (b.onclick = () => { met = b.dataset.met; s.el.querySelector('[data-corpo]').innerHTML = corpo(); bind(); }));
        const ae = s.el.querySelector('[data-addesq]'); if (ae) ae.onclick = () => { const v = s.el.querySelector('[data-esq]').value; if (v && !esq.includes(v)) esq.push(v); s.el.querySelector('[data-esql]').textContent = esq.slice(-5).map(fmt).join(', '); };
      };
      bind();
      s.el.querySelector('[data-ok]').onclick = () => {
        D.salvaPerfil({ situacao: sit });
        if (sit === 'metodo' && met) {
          const v = { metodo: met, ativo: true, esquecimentos: esq };
          s.el.querySelectorAll('[data-f]').forEach((i) => { if (i.value) v[i.dataset.f] = i.dataset.f === 'intervaloDias' ? Number(i.value) : i.value; });
          if (at.id && !at.legado && at.metodo !== met) D.salva('metodo', { ...at, ativo: false, fim: todayKey() }); // troca de método: o anterior vira histórico
          D.salva('metodo', { ...(at.id && !at.legado && at.metodo === met ? at : {}), ...v });
          // mantém as previsões do Meu ciclo em sintonia
          const leg = personal.items.find((x) => x.id === 'ciclo-metodo') || {};
          savePersonal({ ...leg, id: 'ciclo-metodo', kind: 'cicloMetodo', metodo: met, ...(v.insercao ? { colocado: v.insercao } : {}), ...(v.ultimaAplicacao ? { dose: v.ultimaAplicacao } : {}), ...(v.inicio ? { inicio: v.inicio } : {}) });
        } else if (at.id && !at.legado) D.salva('metodo', { ...at, ativo: false, fim: todayKey() });
        s.close(); toast('Perfil salvo ✓'); depois();
      };
    },
  });
}

/* ---------- cirurgias, procedimentos, exames, consultas e remédios ---------- */
const CATS_EV = { cirurgia: 'Cirurgia', procedimento: 'Procedimento (DIU, implante…)', exame: 'Exame', consulta: 'Consulta', internacao: 'Internação', diagnostico: 'Diagnóstico informado pelo médico' };
function eventos(depois) {
  const html = () => { const E = D.estado(); return `${sheetHead('Cirurgias, exames e remédios')}<div class="page page--sheet fz sd">
    <section class="fz__card"><h3>${icon('plus', 16)} Novo evento</h3>
      <select class="input" data-ec>${Object.entries(CATS_EV).map(([k, l]) => `<option value="${k}">${esc(l)}</option>`).join('')}</select>
      <input class="input" data-et maxlength="80" placeholder="Ex.: Laqueadura, cesárea, ultrassom…"><input class="input" type="date" data-ed max="${todayKey()}">
      <button class="btn btn--primary btn--block" data-eadd>Adicionar</button></section>
    <section class="fz__card"><h3>${icon('pill', 16)} Remédio em uso</h3>
      <input class="input" data-mn maxlength="60" placeholder="Nome"><input class="input" data-mp maxlength="60" placeholder="Para quê (opcional)"><input class="input" type="date" data-mi max="${todayKey()}">
      <button class="btn btn--primary btn--block" data-madd>Adicionar</button></section>
    ${E.eventos.length ? `<section class="fz__sec"><h3><span>Eventos</span></h3>${E.eventos.sort((a, b) => ((a.data || '') < (b.data || '') ? 1 : -1)).map((e) => `<div class="fz__row">${tile('note', '#0E8C8A')}<div class="fz__rt"><strong>${esc(e.titulo)}</strong><small>${esc(CATS_EV[e.categoria] || '')}${e.data ? ` · ${fmt(e.data)}/${e.data.slice(0, 4)}` : ''}</small></div><button class="fz__ok" data-del="${esc(e.id)}" aria-label="Apagar">${icon('trash', 15)}</button></div>`).join('')}</section>` : ''}
    ${E.meds.length ? `<section class="fz__sec"><h3><span>Remédios</span></h3>${E.meds.map((m) => `<div class="fz__row">${tile('pill', '#E8590C')}<div class="fz__rt"><strong>${esc(m.nome)}</strong><small>${esc(m.para || '')}${m.inicio ? ` · desde ${fmt(m.inicio)}` : ''}</small></div><button class="fz__ok" data-del="${esc(m.id)}" aria-label="Apagar">${icon('trash', 15)}</button></div>`).join('')}</section>` : ''}
    <p class="fhelp">Eu não sugiro remédios nem doses: só guardo o que você informou, para o relatório.</p></div>`; };
  openSheet({
    className: 'sheet--tall', html: html(),
    onMount: (s) => {
      const bind = () => {
        const q = (k) => s.el.querySelector(k);
        q('[data-eadd]').onclick = () => { const t = q('[data-et]').value.trim(); if (!t) return toast('Escreva o que foi.'); D.salva('evento', { categoria: q('[data-ec]').value, titulo: t, data: q('[data-ed]').value || null }); toast('Anotado ✓'); s.set(html()); bind(); };
        q('[data-madd]').onclick = () => { const n = q('[data-mn]').value.trim(); if (!n) return toast('Escreva o nome.'); D.salva('med', { nome: n, para: q('[data-mp]').value.trim(), inicio: q('[data-mi]').value || null }); toast('Anotado ✓'); s.set(html()); bind(); };
        s.el.querySelectorAll('[data-del]').forEach((b) => (b.onclick = async () => { if (await confirmDialog({ title: 'Apagar?', ok: 'Apagar', danger: true })) { D.apaga(b.dataset.del); s.set(html()); bind(); } }));
      };
      bind();
    },
    onClose: depois,
  });
}

/* ---------- Preparar minha consulta: relatório em PDF (impressão do navegador) ---------- */
const br = (d) => (d ? `${d.slice(8, 10)}/${d.slice(5, 7)}/${d.slice(0, 4)}` : '');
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
    html: `${sheetHead('Preparar minha consulta')}<div class="page page--sheet fz sd">
      <div class="sd__doc">${corpo}</div>
      <button class="btn btn--primary btn--block" data-pdf>${icon('download', 16)} Salvar em PDF</button>
      ${navigator.share ? `<button class="btn btn--ghost btn--block" data-sh>${icon('share', 16)} Compartilhar</button>` : ''}</div>`,
    onMount: (s) => {
      s.el.querySelector('[data-pdf]').onclick = () => {
        const w = window.open('', '_blank'); if (!w) return toast('Libere as janelas do navegador para salvar o PDF.');
        w.document.write(`<!doctype html><html lang="pt-BR"><head><meta charset="utf-8"><title>Resumo para a consulta</title><style>body{font:14px/1.5 system-ui,sans-serif;color:#222;margin:32px;max-width:760px}h1{font-size:22px;margin:0}h2{font-size:17px;margin:22px 0 6px;border-bottom:2px solid #D6336C;padding-bottom:4px}h3{font-size:14px;margin:14px 0 4px}table{width:100%;border-collapse:collapse;font-size:12px}td,th{border:1px solid #ddd;padding:4px 6px;text-align:left}.m{color:#777;font-size:12px}.aviso{background:#fff4e6;padding:10px;border-radius:8px}</style></head><body>${corpo}<script>setTimeout(()=>print(),300)<\/script></body></html>`);
        w.document.close();
      };
      const sh = s.el.querySelector('[data-sh]'); if (sh) sh.onclick = () => navigator.share({ title: 'Resumo para a consulta', text: s.el.querySelector('.sd__doc').innerText }).catch(() => {});
    },
  });
}

/* ---------- privacidade (LGPD): portabilidade e exclusão ---------- */
function privacidade(hubSheet) {
  openSheet({
    className: 'sheet--dialog',
    html: `<div class="dialog"><h3>Seus dados de saúde</h3><p class="fhelp">Ficam só na sua conta. Você pode baixar uma cópia ou apagar tudo (vão para a lixeira e somem de vez em 24 h).</p>
      <button class="btn btn--block" data-bx>${icon('download', 16)} Baixar meus dados</button>
      <button class="btn btn--danger btn--block" data-ap>${icon('trash', 16)} Apagar tudo e retirar consentimento</button>
      <button class="btn btn--ghost btn--block" data-close>Fechar</button></div>`,
    onMount: (d) => {
      d.el.querySelector('[data-bx]').onclick = () => { const b = new Blob([D.exporta()], { type: 'application/json' }), a = document.createElement('a'); a.href = URL.createObjectURL(b); a.download = `lembra-saude-${todayKey()}.json`; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 4000); };
      d.el.querySelector('[data-ap]').onclick = async () => { if (await confirmDialog({ title: 'Apagar todos os dados de saúde?', text: 'Sintomas, perfil, eventos, remédios e respostas. O Meu ciclo (menstruações) continua.', ok: 'Apagar tudo', danger: true })) { D.apagaTudo(); d.close(); hubSheet.close(); toast('Apagado.'); } };
    },
  });
}
