/* Remédios (2.59.0): lista, dose, intervalo, tomei/pulei com histórico, aderência e reposição.
   Os dados ficam no Pessoal da dona (personal.items, kind 'remedio'), como o Meu ciclo e a Minha saúde.
   Os avisos saem pelo agendador do Pessoal e nunca dizem o nome do remédio na tela bloqueada. */
import { personal, savePersonal, removePersonal } from './personal.js';
import { todayKey, addDays, esc } from './utils.js';
import { openSheet, sheetHead, toast, confirmDialog } from './components.js';
import { icon } from './icons.js';
import { INTERVALOS, horarios, dosesDoDia, marca, aderencia, reposicao, avisosRemedios, fimTratamento, ativoEm } from './remedios-calc.js';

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
    <span class="pfin__ic">${icon('pill', 20)}</span>
    <span class="pfin__b"><small>Remédios</small><b>${L.length ? (doses.length ? `${feitas} de ${doses.length} doses hoje` : 'Nenhuma dose hoje') : 'Organize seus remédios'}</b>
    <span>${L.length ? (repor ? `${repor} para repor` : 'Toque para marcar tomei ou pulei') : 'Dose, horário, histórico e reposição'}</span></span>
    ${icon('right', 18)}
  </button>`;
}

export function openRemedios() {
  const html = () => {
    const L = remedios(), t = todayKey(), ag = agoraHM();
    const hoje = L.flatMap((r) => dosesDoDia(r, t).map((x) => ({ ...x, r }))).sort((a, b) => a.h.localeCompare(b.h));
    const linhaDose = (x) => `<div class="cz4-row rm-dose${x.s ? ` is-${x.s}` : ''}"><span class="cz4-ic" style="--c:${x.s === 'tomei' ? '#12A150' : x.s === 'pulei' ? '#8E8E93' : x.h <= ag ? '#D6336C' : '#7A5AF8'}">${icon(x.s === 'tomei' ? 'check' : x.s === 'pulei' ? 'x' : 'clock', 17)}</span>
      <span class="cz4-row__t"><b>${esc(x.h)} · ${esc(x.r.nome)}</b><small>${esc(x.r.dose || '')}${x.s ? ` · ${x.s === 'tomei' ? 'tomou' : 'pulou'}` : x.h <= ag ? ' · na hora' : ''}</small></span>
      ${x.s ? `<button class="btn-text" data-des="${x.r.id}|${x.d}|${x.h}">Desfazer</button>` : `<button class="btn btn--primary btn--sm" data-tom="${x.r.id}|${x.d}|${x.h}">Tomei</button><button class="btn-text" data-pul="${x.r.id}|${x.d}|${x.h}">Pulei</button>`}</div>`;
    const card = (r) => {
      const a = aderencia(r, t, 30, ag), rp = reposicao(r, t), fim = fimTratamento(r);
      return `<button class="cz4-row" data-rem="${r.id}"><span class="cz4-ic" style="--c:${corPct(a.pct)}">${icon('pill', 17)}</span>
        <span class="cz4-row__t"><b>${esc(r.nome)}</b><small>${esc([r.dose, INTERVALOS.find(([h]) => h === Number(r.intervaloH))?.[1] || `de ${r.intervaloH} em ${r.intervaloH} h`, horarios(r).join(', ')].filter(Boolean).join(' · '))}${r.pausado ? ' · pausado' : ''}${fim ? ` · até ${fmt(fim)}` : ''}</small>
        <small>${a.pct == null ? 'Sem doses ainda' : `Aderência 30 dias: ${a.pct}%`}${rp ? ` · ${rp.repor ? '⚠️ ' : ''}estoque para ${rp.diasRestam} ${rp.diasRestam === 1 ? 'dia' : 'dias'}` : ''}</small></span>${icon('right', 16)}</button>`;
    };
    return `${sheetHead('')}
    <div class="page page--sheet fz cz v2 rm">
      <div class="sd3-top"><small>${icon('lock', 12)} só você vê</small><h1 class="sd3-top__t">Remédios</h1></div>
      ${L.length ? `<h3 class="sd3__h">Hoje</h3><section class="cz4-list">${hoje.length ? hoje.map(linhaDose).join('') : '<p class="fhelp">Nenhuma dose para hoje.</p>'}</section>` : `<p class="mt__intro">Cadastre os remédios que você toma: eu lembro na hora, você marca “tomei” ou “pulei”, e eu acompanho a aderência e aviso quando estiver acabando.</p>`}
      <h3 class="sd3__h">Seus remédios</h3>
      <section class="cz4-list">${L.map(card).join('')}
        <button class="cz4-row" data-novo><span class="cz4-ic" style="--c:#0E8C8A">${icon('plus', 17)}</span><span class="cz4-row__t"><b>Adicionar remédio</b><small>Nome, dose, horário e estoque</small></span>${icon('right', 16)}</button></section>
      <p class="fhelp">${icon('lock', 12)} O nome do remédio nunca aparece na tela bloqueada: o aviso diz só “Hora do seu remédio”. O Lembra não sugere remédios nem doses; siga a receita e fale com seu médico ou farmacêutico.</p>
    </div>`;
  };
  openSheet({
    className: 'sheet--tall',
    html: html(),
    onMount: (s) => {
      const re = () => setTimeout(() => { s.set(html()); bind(); }, 120);
      const acha = (id) => personal.items.find((x) => x.id === id);
      const faz = (v, st) => { const [id, d, h] = v.split('|'), r = acha(id); if (!r) return; savePersonal(marca(r, d, h, st)); if (st) toast(st === 'tomei' ? 'Anotado: tomou ✓' : 'Anotado: pulou'); re(); };
      const bind = () => {
        s.el.querySelectorAll('[data-tom]').forEach((b) => (b.onclick = () => faz(b.dataset.tom, 'tomei')));
        s.el.querySelectorAll('[data-pul]').forEach((b) => (b.onclick = () => faz(b.dataset.pul, 'pulei')));
        s.el.querySelectorAll('[data-des]').forEach((b) => (b.onclick = () => faz(b.dataset.des, null)));
        s.el.querySelectorAll('[data-rem]').forEach((b) => (b.onclick = () => abreRemedio(acha(b.dataset.rem), re)));
        const n = s.el.querySelector('[data-novo]'); if (n) n.onclick = () => editaRemedio(null, re);
      };
      bind();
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
        ${rp ? `<section class="cz4-list"><div class="cz4-row"><span class="cz4-ic" style="--c:${rp.repor ? '#D6336C' : '#12A150'}">${icon('repeat', 17)}</span><span class="cz4-row__t"><b>${rp.repor ? 'Hora de repor' : 'Estoque em dia'}</b><small>${esc(String(x.estoque))} ${Number(x.estoque) === 1 ? 'unidade' : 'unidades'} · acaba por volta de ${fmt(rp.acaba)}</small></span><button class="btn btn--primary btn--sm" data-repus>Repus</button></div></section>` : ''}
        <h3 class="sd3__h">Histórico (14 dias)</h3>
        <section class="fz__card rm-hist">${hist || '<p class="fhelp">Ainda sem doses.</p>'}<p class="fhelp"><i class="rm-h__d is-tomei">tomou</i> <i class="rm-h__d is-pulei">pulou</i> <i class="rm-h__d is-falta">sem marcar</i></p></section>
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

/** cadastrar / editar (repor = abre focado no estoque) */
function editaRemedio(r, depois, repor = false) {
  const c = r || { intervaloH: 24, inicio: '08:00', porDose: 1, avisarDias: 5 };
  openSheet({
    className: 'sheet--tall',
    html: `${sheetHead(r ? 'Editar remédio' : 'Novo remédio', { left: '<button class="btn-text" data-close>Cancelar</button>', right: '<button class="btn btn--primary btn--sm" data-ok>Salvar</button>' })}
      <div class="page page--sheet fz cz rm">
        <label class="flabel">Nome</label><input class="input" data-f="nome" maxlength="60" placeholder="ex.: Losartana" value="${esc(c.nome || '')}">
        <label class="flabel">Dose</label><input class="input" data-f="dose" maxlength="40" placeholder="ex.: 1 comprimido de 50 mg" value="${esc(c.dose || '')}">
        <label class="flabel">Intervalo</label><select class="input" data-f="intervaloH">${INTERVALOS.map(([h, l]) => `<option value="${h}"${Number(c.intervaloH) === h ? ' selected' : ''}>${l}</option>`).join('')}</select>
        <label class="flabel">Primeiro horário do dia</label><input class="input" type="time" data-f="inicio" value="${esc(c.inicio || '08:00')}">
        <label class="flabel">Por quantos dias? (vazio = uso contínuo)</label><input class="input" type="number" inputmode="numeric" min="1" max="3650" data-f="dias" placeholder="ex.: 7" value="${esc(c.dias || '')}">
        <label class="flabel">Estoque (unidades em casa)</label><input class="input" type="number" inputmode="decimal" min="0" step="any" data-f="estoque" placeholder="ex.: 30" value="${esc(c.estoque ?? '')}">
        <label class="flabel">Unidades por dose</label><input class="input" type="number" inputmode="decimal" min="0.25" step="any" data-f="porDose" value="${esc(c.porDose ?? 1)}">
        <label class="flabel">Avisar para repor com quantos dias de antecedência</label><input class="input" type="number" inputmode="numeric" min="0" max="60" data-f="avisarDias" value="${esc(c.avisarDias ?? 5)}">
        <p class="fhelp">${icon('lock', 12)} O aviso chega como “Hora do seu remédio”, sem o nome.</p>
      </div>`,
    onMount: (s) => {
      if (repor) { const e = s.el.querySelector('[data-f="estoque"]'); e.focus(); e.select && e.select(); }
      s.el.querySelector('[data-ok]').onclick = () => {
        const v = {}; s.el.querySelectorAll('[data-f]').forEach((i) => (v[i.dataset.f] = i.value.trim()));
        if (!v.nome) return toast('Escreva o nome do remédio.');
        const num = (k) => (v[k] === '' ? '' : Number(v[k]));
        const novo = { ...(r || {}), kind: 'remedio', nome: v.nome, dose: v.dose, intervaloH: Number(v.intervaloH) || 24, inicio: v.inicio || '08:00', dias: num('dias'), estoque: num('estoque'), porDose: Number(v.porDose) || 1, avisarDias: num('avisarDias'), desde: r?.desde || todayKey(), hist: r?.hist || [] };
        if (r && String(r.dias) !== String(novo.dias)) novo.desde = todayKey(); // mudou a duração: conta a partir de hoje
        savePersonal(novo); s.close(); toast('Salvo ✓'); depois && depois();
      };
    },
  });
}

/* avisos: vão junto com os outros lembretes do Pessoal (agendador em personal.js) */
personal.extraAvisosRemedios = (now = Date.now()) => avisosRemedios(remedios(), todayKey(), { agora: now });
