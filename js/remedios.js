/* Remédios (2.59.0): lista, dose, intervalo, tomei/pulei com histórico, aderência e reposição.
   Os dados ficam no Pessoal da dona (personal.items, kind 'remedio'), como o Meu ciclo e a Minha saúde.
   Os avisos saem pelo agendador do Pessoal e nunca dizem o nome do remédio na tela bloqueada. */
import { trancado, protege } from './cadeado.js';
import { personal, savePersonal, removePersonal, primeiroNome } from './personal.js';
import { todayKey, addDays, esc } from './utils.js';
import { openSheet, sheetHead, toast, confirmDialog } from './components.js';
import { icon } from './icons.js';
import { capa, vazio, comoFunciona, privacidade } from './secoes.js';
import { carrega, busca, paraQue } from './remedios-busca.js';
import { INTERVALOS, rotuloFreq, espacoH, horarios, dosesDoDia, marca, aderencia, reposicao, avisosRemedios, fimTratamento, ativoEm, MOTIVOS, motivosRecentes, avisosLevar, ehAnticoncepcional } from './remedios-calc.js';
import { pilulaComLembrete, pilulaLog, marcaPilulaTomada } from './ciclo.js';
import { momento } from './momento.js';
import { store } from './store.js';
import { routine } from './planner.js';

export const remedios = () => personal.items.filter((x) => x.kind === 'remedio').sort((a, b) => String(a.nome).localeCompare(String(b.nome), 'pt-BR'));
const agoraHM = () => { const d = new Date(); return `${String(d.getHours()).padStart(2, '0')}:${String(d.getMinutes()).padStart(2, '0')}`; };
const fmt = (k) => `${Number(k.slice(8))}/${k.slice(5, 7)}`;
const corPct = (p) => (p == null ? '#7A5AF8' : p >= 90 ? '#12A150' : p >= 70 ? '#E8890C' : '#D6336C');

/** cartão no Pessoal (ao lado de Finanças e Meu ciclo) */
export function cartaoRemedios() {
  const L = remedios(), t = todayKey();
  const doses = L.flatMap((r) => dosesDoDia(r, t)), feitas = doses.filter((x) => x.s).length;
  const repor = L.filter((r) => reposicao(r, t)?.repor && ativoEm(r, t)).length;
  return `<button class="pfin pfin--rem" data-action="remedios">
    <span class="pfin__ic">${icon('lbRemedio', 20)}</span>
    <span class="pfin__b"><small>Remédios</small><b>${L.length ? (doses.length ? `${feitas} de ${doses.length} doses hoje` : 'Nenhuma dose hoje') : 'Organize seus remédios'}</b>
    <span>${L.length ? (repor ? `${repor} para repor` : 'Toque para marcar tomei ou pulei') : 'Dose, horário, histórico e reposição'}</span></span>
    ${icon('right', 18)}
  </button>`;
}

/* "O que aconteceu?": a pessoa conta por que a dose ficou sem marcar e o Lembra aprende com isso */
const FALA_MOTIVO = {
  tomei: 'Anotado: tomou ✓',
  agora: 'Boa! Anotado ✓ Bebe com água 💧',
  esqueci: 'Acontece! Anotei. Amanhã eu fico de olho 👀',
  longe: 'Entendi! Nos dias de trabalho eu te lembro de pôr o remédio na bolsa antes de sair 🎒',
  acabou: 'Anotei que acabou. Repor é prioridade: compre assim que puder 💊',
  mal: 'Anotei. Se o remédio te fez mal, fale com seu médico ou farmacêutico antes de parar ou mudar a dose.',
};
function perguntaMotivo(r, d, h, depois) {
  const s = openSheet({
    className: 'sheet--dialog',
    html: `<div class="dialog rm-oq"><h3>O que aconteceu com a dose das ${esc(h)}?</h3><p class="fhelp">Sua resposta me ajuda a te lembrar do jeito certo.</p>
      <div class="rm-oq__l">${MOTIVOS.map(([k, t, ic]) => `<button type="button" class="rm-oq__b${k === 'tomei' || k === 'agora' ? ' is-ok' : ''}" data-m="${k}">${icon(ic, 17)}<span>${esc(t)}</span></button>`).join('')}</div>
      <button class="btn-text btn--block" data-close>Agora não</button></div>`,
    onMount: (a) => a.el.querySelectorAll('[data-m]').forEach((b) => (b.onclick = () => {
      const m = b.dataset.m, cur = personal.items.find((i) => i.id === r.id) || r;
      let novo = m === 'tomei' || m === 'agora' ? marca(cur, d, h, 'tomei') : marca(cur, d, h, 'pulei', Date.now(), m);
      if (m === 'acabou' && novo.estoque !== '' && novo.estoque != null) novo = { ...novo, estoque: 0 };
      if (m === 'longe') novo = { ...novo, levar: true };
      savePersonal(novo); if (m === 'tomei' || m === 'agora') momento('remedio', { umaVezPorDia: true });
      a.close(); toast(FALA_MOTIVO[m], { ms: m === 'mal' || m === 'longe' ? 5200 : 2600 }); depois && depois();
    })),
  });
  return s;
}
/** abre "Meus remédios"; com foco = { id, d, h } (veio da notificação) já pergunta o que houve com a dose */
export function openRemedios(foco = null) {
  if (trancado()) return void protege(() => openRemedios(foco)); // cadeado (opcional)
  const html = () => {
    const L = remedios(), t = todayKey(), ag = agoraHM();
    const pc = pilulaComLembrete(), tomouCiclo = pc && pilulaLog().tomadas.includes(t);
    const hoje = L.flatMap((r) => dosesDoDia(r, t).map((x) => ({ ...x, ...(tomouCiclo && !x.s && ehAnticoncepcional(r) ? { s: 'tomei' } : {}), r }))).sort((a, b) => a.h.localeCompare(b.h));
    const linhaDose = (x) => `<div class="cz4-row rm-dose${x.s ? ` is-${x.s}` : ''}"><span class="cz4-ic" style="--c:${x.s === 'tomei' ? '#12A150' : x.s === 'pulei' ? '#8E8E93' : x.h <= ag ? '#D6336C' : '#7A5AF8'}">${icon(x.s === 'tomei' ? 'check' : x.s === 'pulei' ? 'x' : 'clock', 17)}</span>
      <span class="cz4-row__t"><b>${esc(x.h)} · ${esc(x.r.nome)}</b><small>${esc(x.r.dose || '')}${x.s ? ` · ${x.s === 'tomei' ? 'tomou' : `pulou${x.mo ? ` (${esc((MOTIVOS.find(([k]) => k === x.mo) || [, ''])[1].toLowerCase())})` : ''}`}` : x.h <= ag ? ' · passou da hora' : ''}</small></span>
      ${x.s ? `<button class="btn-text" data-des="${x.r.id}|${x.d}|${x.h}">Desfazer</button>` : `<button class="btn btn--primary btn--sm" data-tom="${x.r.id}|${x.d}|${x.h}">Tomei</button><button class="btn-text" data-pul="${x.r.id}|${x.d}|${x.h}">${x.h <= ag ? 'O que houve?' : 'Pulei'}</button>`}</div>
`;
    const card = (r) => {
      const a = aderencia(r, t, 30, ag), rp = reposicao(r, t), fim = fimTratamento(r);
      return `<button class="cz4-row" data-rem="${r.id}"><span class="cz4-ic" style="--c:${corPct(a.pct)}">${icon('lbRemedio', 17)}</span>
        <span class="cz4-row__t"><b>${esc(r.nome)}</b><small>${esc([r.dose, r.horas?.length ? `${horarios(r).length} ${horarios(r).length === 1 ? 'vez' : 'vezes'} ao dia` : INTERVALOS.find(([h]) => h === Number(r.intervaloH))?.[1] || `de ${r.intervaloH} em ${r.intervaloH} h`, r.freq && r.freq.tipo !== 'diaria' ? rotuloFreq(r) : '', horarios(r).join(', ')].filter(Boolean).join(' · '))}${r.pausado ? ' · pausado' : ''}${fim ? ` · até ${fmt(fim)}` : ''}</small>
        ${r.info && paraQue(r.info) ? `<small class="rm-pq">${esc(paraQue(r.info))}</small>` : ''}${ehAnticoncepcional(r) && pilulaComLembrete() ? '<small class="rm-pq">Os lembretes desta pílula vêm do Meu ciclo (sem aviso dobrado)</small>' : ''}<small>${a.pct == null ? 'Sem doses ainda' : `Aderência 30 dias: ${a.pct}%`}${rp ? ` · ${rp.repor ? '⚠️ ' : ''}estoque para ${rp.diasRestam} ${rp.diasRestam === 1 ? 'dia' : 'dias'}` : ''}</small></span>${icon('right', 16)}</button>`;
    };
    return `${sheetHead('')}
    <div class="page page--sheet fz cz v2 rm">
      ${capa('remedios', '')}
      <div class="sd3-top"><small>${icon('lock', 12)} só você vê</small><h1 class="sd3-top__t">Meus <span>remédios</span></h1><p class="sec-sub">Cadastre seus remédios e receba o lembrete na hora certa.</p></div>
      ${L.length ? `<div class="rm-resumo"><div><b>${hoje.filter((x) => x.s === 'tomei').length}/${hoje.length}</b><small>doses hoje</small></div><div><b>${L.length}</b><small>${L.length === 1 ? 'remédio' : 'remédios'}</small></div><div><b>${L.filter((r) => reposicao(r, t)?.repor && ativoEm(r, t)).length}</b><small>para repor</small></div></div>
      <h3 class="sd3__h">Hoje</h3><section class="cz4-list">${hoje.length ? hoje.map(linhaDose).join('') : '<p class="fhelp">Nenhuma dose para hoje.</p>'}</section>` : vazio('remedios', 'Nenhum remédio ainda', 'Eu lembro na hora e aviso quando estiver acabando.')}
      ${L.length ? `<h3 class="sd3__h">Seus remédios</h3><section class="cz4-list">${L.map(card).join('')}</section>` : ''}
      <button class="cz4-row sec-cta" data-novo><span class="cz4-ic">${icon('plus', 20)}</span><span class="cz4-row__t"><b>Adicionar remédio</b><small>Nome, dose, horário e estoque</small></span>${icon('right', 16)}</button>
      ${L.length ? '' : comoFunciona([['bell', 'Lembrete na hora certa', 'Aviso nos horários que você definir.'], ['check', 'Controle de doses', 'Marque o que tomou e veja o que ainda falta.'], ['box', 'Estoque do remédio', 'Eu aviso quando estiver acabando, antes de ficar sem.']])}
      ${privacidade('Os avisos são discretos (“Hora do seu remédio”), e você escolhe se mostra o nome. O Lembra não sugere remédios nem doses: siga a receita e fale com seu médico ou farmacêutico.')}
    </div>`;
  };
  openSheet({
    className: 'sheet--tall sheet--pagina', pagina: 'remedios',
    html: html(),
    onMount: (s) => {
      const re = () => setTimeout(() => { s.set(html()); bind(); }, 120);
      const acha = (id) => personal.items.find((x) => x.id === id);
      const faz = (v, st) => { const [id, d, h] = v.split('|'), r = acha(id); if (!r) return; savePersonal(marca(r, d, h, st)); if (ehAnticoncepcional(r) && pilulaComLembrete()) marcaPilulaTomada(d, st === 'tomei'); if (st === 'tomei') momento('remedio', { umaVezPorDia: true }); if (st) toast(st === 'tomei' ? 'Anotado: tomou ✓' : 'Anotado: pulou'); re(); };
      const bind = () => {
        s.el.querySelectorAll('[data-tom]').forEach((b) => (b.onclick = () => faz(b.dataset.tom, 'tomei')));
        s.el.querySelectorAll('[data-pul]').forEach((b) => (b.onclick = () => { const [id, d, h] = b.dataset.pul.split('|'), r = acha(id); if (r) perguntaMotivo(r, d, h, re); }));
        s.el.querySelectorAll('[data-des]').forEach((b) => (b.onclick = () => faz(b.dataset.des, null)));
        s.el.querySelectorAll('[data-rem]').forEach((b) => (b.onclick = () => abreRemedio(acha(b.dataset.rem), re)));
        const n = s.el.querySelector('[data-novo]'); if (n) n.onclick = () => editaRemedio(null, re);
      };
      bind();
      if (foco) { const r = acha(foco.id), D = r ? dosesDoDia(r, foco.d) : [], x = D.find((q) => q.h === foco.h); if (r && x && !x.s) setTimeout(() => perguntaMotivo(r, foco.d, foco.h, re), 350); }
    },
  });
}

/** detalhe: histórico, aderência, reposição */
function abreRemedio(r, depois) {
  if (!r) return;
  const html = () => {
    const x = personal.items.find((i) => i.id === r.id) || r, t = todayKey(), ag = agoraHM();
    const a7 = aderencia(x, t, 7, ag), a30 = aderencia(x, t, 30, ag), rp = reposicao(x, t);
    const dias14 = Array.from({ length: 14 }, (_, i) => addDays(t, -i));
    const hist = dias14.map((d) => { const D = dosesDoDia(x, d); return D.length ? `<div class="rm-h"><span>${fmt(d)}</span>${D.map((q) => `<i class="rm-h__d is-${q.s || (d < t || q.h <= ag ? 'falta' : 'vem')}" title="${q.h}">${q.h}</i>`).join('')}</div>` : ''; }).join('');
    return `${sheetHead(esc(x.nome), { left: '<button class="btn-text" data-close>Voltar</button>', right: '<button class="btn-text" data-edit>Editar</button>' })}
      <div class="page page--sheet fz cz v2 rm">
        <section class="cz3-chips"><div><small>7 dias</small><b>${a7.pct == null ? '—' : `${a7.pct}%`}</b></div><div><small>30 dias</small><b>${a30.pct == null ? '—' : `${a30.pct}%`}</b></div><div><small>Estoque</small><b>${rp ? `${rp.diasRestam} ${rp.diasRestam === 1 ? 'dia' : 'dias'}` : '—'}</b></div></section>
        <p class="fhelp">Últimos 30 dias: ${a30.tomadas} tomadas, ${a30.puladas} puladas, ${a30.semMarcar} sem marcar.</p>
        ${(() => { const M = motivosRecentes(x, t, 30), L = Object.entries(M).sort((p, q) => q[1] - p[1]); if (!L.length) return ''; const nome = Object.fromEntries(MOTIVOS.map(([k, tx]) => [k, tx.toLowerCase()]));
          const dica = M.longe ? 'Dica: deixe uma cartela na bolsa ou na mochila. Nos dias de trabalho eu te lembro antes de sair 🎒' : M.esqueci >= 2 ? 'Dica: tomar sempre junto de algo da rotina (café, escovar os dentes) ajuda a não esquecer.' : M.acabou ? 'Dica: ligue o controle de estoque que eu aviso antes de acabar.' : M.mal ? 'Se o remédio te faz mal, converse com seu médico ou farmacêutico.' : '';
          return `<section class="fz__card rm-mot"><b>Por que as doses ficaram pra trás</b>${L.map(([k, n]) => `<span>${esc(nome[k] || k)} <i>${n}×</i></span>`).join('')}${dica ? `<small>${esc(dica)}</small>` : ''}</section>`; })()}
        ${rp ? `<section class="cz4-list"><div class="cz4-row"><span class="cz4-ic" style="--c:${rp.repor ? '#D6336C' : '#12A150'}">${icon('repeat', 17)}</span><span class="cz4-row__t"><b>${rp.repor ? 'Hora de repor' : 'Estoque em dia'}</b><small>${esc(String(x.estoque))} ${Number(x.estoque) === 1 ? 'unidade' : 'unidades'} · acaba por volta de ${fmt(rp.acaba)}</small></span><button class="btn btn--primary btn--sm" data-repus>Repus</button></div></section>` : ''}
        <h3 class="sd3__h">Histórico (14 dias)</h3>
        <section class="fz__card rm-hist">${hist || '<p class="fhelp">Ainda sem doses.</p>'}<p class="fhelp"><i class="rm-h__d is-tomei">tomou</i> <i class="rm-h__d is-pulei">pulou</i> <i class="rm-h__d is-falta">sem marcar</i> <i class="rm-h__d is-vem">ainda vai</i></p></section>
        <button class="btn btn--ghost btn--block" data-pausa>${x.pausado ? 'Retomar lembretes' : 'Pausar (parei de tomar)'}</button>
        <button class="btn-text" style="color:var(--danger)" data-apaga>Apagar remédio</button>
      </div>`;
  };
  openSheet({
    className: 'sheet--tall',
    html: html(),
    onMount: (s) => {
      const re = () => setTimeout(() => { s.set(html()); bind(); depois && depois(); }, 120);
      const cur = () => personal.items.find((i) => i.id === r.id) || r;
      const bind = () => {
        s.el.querySelector('[data-edit]').onclick = () => editaRemedio(cur(), re);
        const rp = s.el.querySelector('[data-repus]'); if (rp) rp.onclick = () => editaRemedio(cur(), re, true);
        s.el.querySelector('[data-pausa]').onclick = () => { const c = cur(); savePersonal({ ...c, pausado: !c.pausado }); re(); };
        s.el.querySelector('[data-apaga]').onclick = async () => { if (await confirmDialog({ title: 'Apagar este remédio?', text: 'O histórico dele também é apagado.', ok: 'Apagar', danger: true })) { removePersonal(r.id); s.close(); depois && depois(); } };
      };
      bind();
    },
  });
}

/** cadastrar / editar (repor = abre focado no estoque) — 2.62.0: seções com ícone, chips de intervalo,
    interruptor de uso contínuo, stepper de estoque e resumo com as próximas doses antes de salvar */
function editaRemedio(r, depois, repor = false) {
  const st = { nome: r?.nome || '', dose: r?.dose || '', intervaloH: Number(r?.intervaloH) || 24, inicio: r?.inicio || '08:00', livre: !!(r?.horas && r.horas.length), horas: r?.horas?.length ? [...r.horas] : [], ftipo: r?.freq?.tipo || 'diaria', fcada: Number(r?.freq?.cada) || 3, fdias: Array.isArray(r?.freq?.dias) ? [...r.freq.dias] : [], continuo: !(Number(r?.dias) > 0), dias: Number(r?.dias) || 7,
    temEstoque: r ? r.estoque !== '' && r.estoque != null : false, estoque: Number(r?.estoque) || 30, porDose: Number(r?.porDose) || 1, avisarDias: r?.avisarDias === '' || r?.avisarDias == null ? 5 : Number(r.avisarDias), discreto: r?.discreto !== false, levar: r?.levar !== false, info: r?.info || null };
  const CH = [[24, '1x ao dia'], [12, '12 em 12 h'], [8, '8 em 8 h'], [6, '6 em 6 h'], [4, '4 em 4 h']];
  const row = (ic, c, lab, sub, ctl) => `<div class="fm-row"><span class="fm-ic" style="--c:${c}">${icon(ic, 17)}</span><span class="fm-lab"><b>${lab}</b>${sub ? `<small>${sub}</small>` : ''}</span>${ctl}</div>`;
  const step = (k, min, max, passo = 1) => `<span class="fm-step"><button type="button" data-st="${k}" data-d="-${passo}" aria-label="Menos">${icon('minus', 16)}</button><output data-o="${k}">${st[k]}</output><button type="button" data-st="${k}" data-d="${passo}" data-min="${min}" data-max="${max}" aria-label="Mais">${icon('plus', 16)}</button></span>`;
  const freqDe = () => ({ tipo: st.ftipo, cada: st.fcada, dias: st.fdias, ref: (r?.freq && r.freq.tipo === st.ftipo && r.freq.cada === st.fcada && r.freq.ref) || todayKey() });
  const FT = [['diaria', 'Todo dia'], ['alternado', 'Dia sim, dia não'], ['cadaX', 'A cada X dias'], ['semana', 'Dias da semana']];
  const SD = ['D', 'S', 'T', 'Q', 'Q', 'S', 'S'], SDL = ['domingo', 'segunda', 'terça', 'quarta', 'quinta', 'sexta', 'sábado'];
  const resumo = () => {
    const tmp = { ...st, horas: st.livre ? st.horas : undefined, freq: freqDe(), estoque: st.temEstoque ? st.estoque : '', dias: st.continuo ? '' : st.dias, desde: r?.desde || todayKey() };
    const hs = horarios(tmp), t = todayKey(), ag = agoraHM();
    const prox = []; for (let i = 0; i < 60 && prox.length < 4; i++) { const d = addDays(t, i); if (ativoEm(tmp, d)) for (const h of hs) if ((i > 0 || h > ag) && prox.length < 4) prox.push(`${i === 0 ? 'Hoje' : i === 1 ? 'Amanhã' : fmt(d)} ${h}`); }
    const rp = st.temEstoque ? reposicao(tmp, t) : null;
    return `<div class="fm-sum"><div class="fm-sum__k">Resumo</div><div class="fm-sum__t">${esc(st.nome || 'Seu remédio')}${st.dose ? ` · ${esc(st.dose)}` : ''}</div>
      <div class="fm-sum__s">${esc(rotuloFreq({ freq: freqDe() }))} · ${esc(st.livre ? `${hs.length} ${hs.length === 1 ? 'vez' : 'vezes'} ao dia` : CH.find(([h]) => h === st.intervaloH)?.[1] || '')} · ${esc(hs.join(', '))} · ${st.continuo ? 'uso contínuo' : `por ${st.dias} ${st.dias === 1 ? 'dia' : 'dias'}`}${rp ? ` · ${st.estoque} em casa (dá para ${rp.diasRestam} ${rp.diasRestam === 1 ? 'dia' : 'dias'})` : ''}</div>
      ${prox.length ? `<div class="fm-sum__prox">${prox.map((p) => `<span>🔔 ${esc(p)}</span>`).join('')}</div>` : ''}</div>`;
  };
  const corpo = () => `
      <div class="fm-hero"><span class="fm-hero__ic" style="--c:#0E8C8A">${icon('lbRemedio', 24)}</span><span class="fm-hero__t"><b>${r ? 'Editar remédio' : 'Novo remédio'}</b><small>Eu lembro na hora e acompanho o estoque.</small></span></div>
      <div class="fm-sec__h">Remédio</div>
      <section class="fm-sec"><div class="fm-row fm-row--col"><input class="fm-big" data-f="nome" maxlength="80" placeholder="Nome do remédio" value="${esc(st.nome)}" autocomplete="off" autocapitalize="words" role="combobox" aria-autocomplete="list" aria-controls="rm-sug">
        <div class="rm-sug" id="rm-sug" role="listbox" data-sug hidden></div>
        ${st.info ? `<div class="rm-info">${icon('lbSaude', 16)}<span>${paraQue(st.info) ? `<b>${esc(paraQue(st.info))}</b>` : ''}${st.info.principio ? `<small>Princípio ativo: ${esc(st.info.principio)}</small>` : ''}<small class="rm-info__f">Fonte: Anvisa · não substitui a bula nem a receita</small></span></div>` : ''}
        <input class="fm-in fm-in--full" data-f="dose" maxlength="40" placeholder="Dose · Ex.: 1 comprimido de 50 mg" value="${esc(st.dose)}"></div></section>
      <div class="fm-sec__h">Horários</div>
      <section class="fm-sec">
        <div class="fm-row fm-row--col"><div class="fm-row__head"><span class="fm-ic" style="--c:#7A5AF8">${icon('repeat', 17)}</span><span class="fm-lab"><b>De quanto em quanto tempo?</b></span></div>
          <div class="fm-chips">${CH.map(([h, l]) => `<button type="button" class="fm-chip${!st.livre && st.intervaloH === h ? ' is-on' : ''}" data-iv="${h}" aria-pressed="${!st.livre && st.intervaloH === h}">${l}</button>`).join('')}<button type="button" class="fm-chip${st.livre ? ' is-on' : ''}" data-livre aria-pressed="${st.livre}">Horários livres</button></div></div>
        <div class="fm-row fm-row--col"><div class="fm-row__head"><span class="fm-ic" style="--c:#1E88E5">${icon('calendar', 17)}</span><span class="fm-lab"><b>Em quais dias?</b><small>${esc(rotuloFreq({ freq: freqDe() }))}</small></span></div>
          <div class="fm-chips">${FT.map(([k, l]) => `<button type="button" class="fm-chip${st.ftipo === k ? ' is-on' : ''}" data-ft="${k}" aria-pressed="${st.ftipo === k}">${l}</button>`).join('')}</div>
          ${st.ftipo === 'cadaX' ? `<div class="fm-row"><span class="fm-lab"><b>A cada quantos dias</b></span>${step('fcada', 2, 60)}</div>` : ''}
          ${st.ftipo === 'semana' ? `<div class="fm-chips fm-chips--dias" role="group" aria-label="Dias da semana">${SD.map((l, i) => `<button type="button" class="fm-chip${st.fdias.includes(i) ? ' is-on' : ''}" data-fd="${i}" aria-pressed="${st.fdias.includes(i)}" aria-label="${SDL[i]}">${l}</button>`).join('')}</div>` : ''}</div>
        ${row('lockscreen', '#636366', 'Discreto na tela bloqueada', st.discreto ? 'Aparece só “Hora do seu remédio”' : 'Aparece o nome e a dose', `<input type="checkbox" class="switch" data-sw="discreto" ${st.discreto ? 'checked' : ''} aria-label="Discreto na tela bloqueada">`)}
        ${st.livre ? `<div class="fm-row fm-row--col"><div class="fm-row__head"><span class="fm-ic" style="--c:#E85A0C">${icon('clock', 17)}</span><span class="fm-lab"><b>Horários das doses</b><small>Escolha a hora que quiser, quantas vezes precisar</small></span></div>
          ${st.horas.map((h, i) => `<div class="fm-row"><input class="fm-in" type="time" data-h="${i}" value="${esc(h)}" aria-label="Horário ${i + 1}">${st.horas.length > 1 ? `<button type="button" class="btn-text" data-hx="${i}" aria-label="Tirar este horário">Tirar</button>` : ''}</div>`).join('')}
          ${st.horas.length < 12 ? `<button type="button" class="btn-text" data-hmais>+ Adicionar horário</button>` : ''}</div>`
          : row('clock', '#E85A0C', 'Primeira dose do dia', `Doses: ${esc(horarios(st).join(', '))}`, `<input class="fm-in" type="time" data-f="inicio" value="${esc(st.inicio)}" aria-label="Horário da primeira dose">`)}
        ${row('shoppingbag', '#0E8C8A', 'Lembrar de levar', st.levar ? 'Se a dose cair no trabalho, aviso antes de sair' : 'Desligado', `<input type="checkbox" class="switch" data-sw="levar" ${st.levar ? 'checked' : ''} aria-label="Lembrar de levar o remédio">`)}
      </section>
      <div class="fm-sec__h">Tratamento</div>
      <section class="fm-sec">
        ${row('calendar', '#1E88E5', 'Uso contínuo', st.continuo ? 'Sem data para acabar' : 'Tem data para acabar', `<input type="checkbox" class="switch" data-sw="continuo" ${st.continuo ? 'checked' : ''} aria-label="Uso contínuo">`)}
        ${st.continuo ? '' : row('target', '#1E88E5', 'Por quantos dias', 'Ex.: antibiótico por 7 dias', step('dias', 1, 365))}
        ${row('box', '#12A150', 'Controlar estoque', st.temEstoque ? 'Eu aviso quando estiver acabando' : 'Desligado', `<input type="checkbox" class="switch" data-sw="temEstoque" ${st.temEstoque ? 'checked' : ''} aria-label="Controlar estoque">`)}
        ${st.temEstoque ? row('box', '#12A150', 'Unidades em casa', '', step('estoque', 0, 999)) + row('pill', '#12A150', 'Unidades por dose', '', step('porDose', 1, 10)) + row('bell', '#12A150', 'Avisar para repor', `${st.avisarDias} ${st.avisarDias === 1 ? 'dia' : 'dias'} antes de acabar`, step('avisarDias', 0, 30)) : ''}
      </section>
      ${resumo()}`;
  openSheet({
    className: 'sheet--tall',
    html: `${sheetHead('', { left: '<button class="btn-text" data-close>Cancelar</button>' })}<div class="page page--sheet fm rm" data-corpo>${corpo()}</div><div class="fm-save"><button class="btn btn--primary" data-ok>${r ? 'Salvar alterações' : 'Salvar remédio'}</button></div>`,
    onMount: (s) => {
      const box = s.el.querySelector('[data-corpo]');
      const ler = () => box.querySelectorAll('[data-f]').forEach((i) => (st[i.dataset.f] = i.value.trim()));
      const re = () => { ler(); box.innerHTML = corpo(); bind(); };
      const bind = () => {
        box.querySelectorAll('[data-iv]').forEach((b) => (b.onclick = () => { st.intervaloH = Number(b.dataset.iv); st.livre = false; re(); }));
        box.querySelector('[data-livre]').onclick = () => { ler(); if (!st.livre) { st.horas = horarios({ intervaloH: st.intervaloH, inicio: st.inicio }); st.livre = true; } re(); };
        box.querySelectorAll('[data-ft]').forEach((b) => (b.onclick = () => { st.ftipo = b.dataset.ft; if (st.ftipo === 'semana' && !st.fdias.length) st.fdias = [1, 3, 5]; re(); }));
        box.querySelectorAll('[data-fd]').forEach((b) => (b.onclick = () => { const i = Number(b.dataset.fd); st.fdias = st.fdias.includes(i) ? st.fdias.filter((x) => x !== i) : [...st.fdias, i].sort(); re(); }));
        box.querySelectorAll('[data-h]').forEach((i) => (i.onchange = () => { st.horas[Number(i.dataset.h)] = i.value || st.horas[Number(i.dataset.h)]; re(); }));
        box.querySelectorAll('[data-hx]').forEach((b) => (b.onclick = () => { st.horas.splice(Number(b.dataset.hx), 1); re(); }));
        const mais = box.querySelector('[data-hmais]'); if (mais) mais.onclick = () => { const u = st.horas[st.horas.length - 1] || '08:00', [a, m] = u.split(':').map(Number); st.horas.push(`${String((a + 4) % 24).padStart(2, '0')}:${String(m).padStart(2, '0')}`); re(); };
        box.querySelectorAll('[data-sw]').forEach((b) => (b.onchange = () => { st[b.dataset.sw] = b.dataset.sw === 'continuo' ? b.checked : b.checked; re(); }));
        box.querySelectorAll('[data-st]').forEach((b) => (b.onclick = () => { const k = b.dataset.st, mm = box.querySelector(`[data-st="${k}"][data-max]`); st[k] = Math.max(Number(mm.dataset.min), Math.min(Number(mm.dataset.max), (Number(st[k]) || 0) + Number(b.dataset.d))); re(); }));
        const ini = box.querySelector('[data-f="inicio"]'); if (ini) ini.onchange = re;
        // autocomplete da base da Anvisa (carrega só agora) + opção de remédio personalizado
        const nm = box.querySelector('[data-f="nome"]'), sug = box.querySelector('[data-sug]'); let tm = 0, achados = [];
        const fecha = () => { sug.hidden = true; sug.innerHTML = ''; };
        const mostra = async () => {
          const q = nm.value.trim(); if (q.length < 2) return fecha();
          let L = []; try { L = busca(await carrega(), q, 6); } catch { /* sem rede: segue como personalizado */ }
          if (nm.value.trim() !== q) return; achados = L;
          sug.innerHTML = L.map((x, i) => `<button type="button" class="rm-sug__i" role="option" data-pick="${i}"><b>${esc(x.nome)}</b>${paraQue(x) ? `<small>${esc(paraQue(x))}</small>` : ''}${x.principio ? `<small class="rm-sug__p">${esc(x.principio)}</small>` : ''}</button>`).join('')
            + `<button type="button" class="rm-sug__i rm-sug__pers" data-pers>${icon('plus', 15)}<span><b>Adicionar “${esc(q)}”</b><small>Remédio personalizado (fora da lista da Anvisa)</small></span></button>`;
          sug.hidden = false;
          sug.querySelectorAll('[data-pick]').forEach((b) => (b.onclick = () => { const x = achados[Number(b.dataset.pick)]; nm.value = x.nome; st.info = { classe: x.classe, principio: x.principio, indicacao: x.indicacao }; re(); box.querySelector('[data-f="dose"]')?.focus(); }));
          sug.querySelector('[data-pers]').onclick = () => { ler(); st.info = null; fecha(); re(); };
        };
        nm.oninput = () => { st.info = null; box.querySelector('.rm-info')?.remove(); clearTimeout(tm); tm = setTimeout(mostra, 140); };
        box.querySelectorAll('[data-f="nome"],[data-f="dose"]').forEach((i) => (i.onchange = () => { ler(); const sm = box.querySelector('.fm-sum'); if (sm) sm.outerHTML = resumo(); }));
      };
      bind();
      if (repor && st.temEstoque) box.querySelector('[data-o="estoque"]')?.scrollIntoView({ block: 'center' });
      s.el.querySelector('[data-ok]').onclick = () => {
        ler();
        if (!st.nome) { toast('Escreva o nome do remédio.'); box.querySelector('[data-f="nome"]').focus(); return; }
        const novo = { ...(r || {}), kind: 'remedio', nome: st.nome, dose: st.dose, intervaloH: st.livre ? (espacoH({ horas: st.horas }) >= 24 ? 24 : Math.max(1, Math.floor(espacoH({ horas: st.horas })))) : st.intervaloH, inicio: st.livre ? [...st.horas].sort()[0] || '08:00' : st.inicio || '08:00', horas: st.livre ? [...new Set(st.horas)].sort() : undefined, freq: st.ftipo === 'diaria' ? undefined : freqDe(), dias: st.continuo ? '' : st.dias, estoque: st.temEstoque ? st.estoque : '', porDose: st.porDose, avisarDias: st.avisarDias, discreto: st.discreto, levar: st.levar, info: st.info || null, desde: r?.desde || todayKey(), hist: r?.hist || [] };
        if (r && String(r.dias ?? '') !== String(novo.dias)) novo.desde = todayKey(); // mudou a duração: conta a partir de hoje
        savePersonal(novo); s.close(); toast('Salvo ✓ Os avisos já estão agendados.'); depois && depois();
      };
    },
  });
}

/* avisos: vão junto com os outros lembretes do Pessoal (agendador em personal.js) */
const ondeFica = () => { const j = store.profile?.journey; return j === 'estudo' ? 'aula' : j || store.profile?.profession ? 'trabalho' : ''; };
personal.extraAvisosRemedios = (now = Date.now()) => {
  const L = remedios(), t = todayKey(), nome = primeiroNome(), onde = ondeFica();
  let rot = null; try { rot = onde ? routine() : null; } catch { /* sem rotina */ }
  // a pílula que o Meu ciclo já lembra não ganha um segundo aviso aqui (o "leva na bolsa" continua)
  const pc = pilulaComLembrete(), semDobra = pc ? L.filter((r) => !ehAnticoncepcional(r)) : L;
  const P = personal.prefs, ok = (h) => (/^\d{2}:\d{2}$/.test(h || '') ? h : undefined);
  return [...avisosRemedios(semDobra, t, { agora: now, nome, dorme: ok(P.sleep), acorda: ok(P.wake) }), ...(rot ? avisosLevar(L, t, rot, { agora: now, nome, onde, folgas: Object.keys(P.folga || {}) }) : [])];
};
