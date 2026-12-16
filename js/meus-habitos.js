/* Meus hábitos (2.60.0): criar hábito, frequência (todo dia, X vezes por semana ou dias escolhidos), meta por dia,
   check-off diário e ofensiva própria de cada hábito. Os dados ficam no Pessoal da dona (kind 'meuHabito');
   os avisos saem pelo agendador do Pessoal e nunca dizem o nome do hábito na tela bloqueada. */
import { personal, savePersonal, removePersonal, primeiroNome } from './personal.js';
import { todayKey, addDays, esc } from './utils.js';
import { openSheet, sheetHead, toast, confirmDialog } from './components.js';
import { capa, vazio, privacidade } from './secoes.js';
import { icon } from './icons.js';
import { horariosDoDia, DIAS_SEM, meta, qtd, feitoEm, previstoEm, marca, alterna, ofensiva, recorde, taxa, pendenteHoje, avisosHabitos, textoFreq, feitosNaSemana, vezesSemana } from './meus-habitos-calc.js';
import { momento } from './momento.js';

export const meusHabitos = () => personal.items.filter((x) => x.kind === 'meuHabito').sort((a, b) => String(a.nome).localeCompare(String(b.nome), 'pt-BR'));
const fmt = (k) => `${Number(k.slice(8))}/${k.slice(5, 7)}`;

export function cartaoHabitos() {
  const L = meusHabitos().filter((h) => !h.pausado), t = todayKey();
  const hoje = L.filter((h) => previstoEm(h, t) && (h.freq !== 'semanal' || pendenteHoje(h, t) || feitoEm(h, t)));
  const feitos = hoje.filter((h) => feitoEm(h, t)).length, melhor = Math.max(0, ...L.map((h) => ofensiva(h, t).n));
  return `<button class="pfin pfin--hab" data-action="habitos">
    <span class="pfin__ic">${icon('lbHabito', 20)}</span>
    <span class="pfin__b"><small>Hábitos</small><b>${L.length ? (hoje.length ? `${feitos} de ${hoje.length} hoje` : 'Nada para hoje') : 'Crie seus hábitos'}</b>
    <span>${L.length ? (melhor ? `Maior ofensiva: ${melhor} 🔥` : 'Toque para marcar o de hoje') : 'Meta diária, dias escolhidos e ofensiva'}</span></span>
    ${icon('right', 18)}
  </button>`;
}

export function openHabitos() {
  const html = () => {
    const L = meusHabitos(), t = todayKey();
    const semana = Array.from({ length: 7 }, (_, i) => addDays(t, i - 6));
    const linha = (h) => {
      const o = ofensiva(h, t), M = meta(h), q = qtd(h, t), prev = previstoEm(h, t), ok = feitoEm(h, t);
      const sub = h.pausado ? 'Pausado' : `${textoFreq(h)}${h.freq === 'semanal' ? ` · ${feitosNaSemana(h, t)}/${vezesSemana(h)} nesta semana` : ''}`;
      return `<div class="cz4-row hb-row${ok ? ' is-ok' : ''}">
        <button class="hb-check" data-chk="${h.id}" ${!prev || h.pausado ? 'disabled' : ''} aria-label="${ok ? 'Desmarcar' : 'Marcar'} hoje">${ok ? icon('check', 18) : M > 1 ? `<small>${q}/${M}</small>` : ''}</button>
        <button class="cz4-row__t hb-t" data-hab="${h.id}"><b>${esc(h.nome)}</b><small>${esc(sub)}</small>
          <span class="hb-sem">${semana.map((d) => `<i class="${feitoEm(h, d) ? 'is-ok' : previstoEm(h, d) ? (d < t ? 'is-falta' : '') : 'is-off'}" title="${fmt(d)}"></i>`).join('')}</span></button>
        <span class="hb-fogo" title="Ofensiva">${o.n ? `🔥<b>${o.n}</b>` : ''}</span></div>`;
    };
    return `${sheetHead('')}
    <div class="page page--sheet fz cz v2 hb">
      ${capa('habitos', '')}
      <div class="sd3-top"><small>${icon('lock', 12)} só você vê</small><h1 class="sd3-top__t">Meus <span>hábitos</span></h1><p class="sec-sub">Marque todo dia e veja a sua ofensiva crescer.</p></div>
      ${L.length ? '' : vazio('habitos', 'Nenhum hábito ainda', 'Água, leitura, caminhada: marque todo dia e veja a ofensiva crescer.')}
      <section class="cz4-list">${L.map(linha).join('')}
        <button class="cz4-row sec-cta" data-novo><span class="cz4-ic">${icon('plus', 20)}</span><span class="cz4-row__t"><b>Novo hábito</b><small>Nome, frequência, meta e lembrete</small></span>${icon('right', 16)}</button></section>
      ${privacidade('Só você vê seus hábitos. O lembrete chega com o nome do hábito; se preferir, deixe discreto na tela bloqueada ao criar o hábito.')}
    </div>`;
  };
  openSheet({
    className: 'sheet--tall sheet--pagina', pagina: 'habitos',
    html: html(),
    onMount: (s) => {
      const re = () => setTimeout(() => { s.set(html()); bind(); }, 120);
      const acha = (id) => personal.items.find((x) => x.id === id);
      const bind = () => {
        s.el.querySelectorAll('[data-chk]').forEach((b) => (b.onclick = () => {
          const h = acha(b.dataset.chk), t = todayKey(); if (!h) return;
          const n = meta(h) > 1 ? marca(h, t, qtd(h, t) >= meta(h) ? 0 : qtd(h, t) + 1) : alterna(h, t);
          savePersonal(n);
          if (feitoEm(n, t) && !feitoEm(h, t)) { const o = ofensiva(n, t); toast(o.n > 1 ? `Feito ✓ · ofensiva de ${o.n} ${o.unidade} 🔥` : 'Feito ✓'); momento('habito', { umaVezPorDia: true, texto: o.n > 1 ? `Ofensiva de ${o.n} ${o.unidade}. Continua assim!` : 'Primeiro dia da sua ofensiva.' }); }
          re();
        }));
        s.el.querySelectorAll('[data-hab]').forEach((b) => (b.onclick = () => abreHabito(acha(b.dataset.hab), re)));
        const n = s.el.querySelector('[data-novo]'); if (n) n.onclick = () => editaHabito(null, re);
      };
      bind();
    },
  });
}

/** detalhe: ofensiva, recorde, taxa, últimos 5 semanas (dá para marcar dias passados) */
function abreHabito(h0, depois) {
  if (!h0) return;
  const cur = () => personal.items.find((i) => i.id === h0.id) || h0;
  const html = () => {
    const h = cur(), t = todayKey(), o = ofensiva(h, t), tx = taxa(h, t, 30);
    const ini = addDays(t, -34 - ((new Date(`${t}T12:00`).getDay() + 6) % 7) + 6);
    const dias = Array.from({ length: 35 }, (_, i) => addDays(ini, i));
    return `${sheetHead(esc(h.nome), { left: '<button class="btn-text" data-close>Voltar</button>', right: '<button class="btn-text" data-edit>Editar</button>' })}
      <div class="page page--sheet fz cz v2 hb">
        <section class="cz3-chips"><div><small>Ofensiva</small><b>${o.n} ${esc(o.unidade)}</b></div><div><small>Recorde</small><b>${recorde(h, t)}</b></div><div><small>30 dias</small><b>${tx.pct == null ? '—' : `${tx.pct}%`}</b></div></section>
        <p class="fhelp">${esc(textoFreq(h))}${h.hora ? (meta(h) > 1 ? ` · ${meta(h)} lembretes, das ${esc(horariosDoDia(h)[0])} às ${esc(horariosDoDia(h).pop())}` : ` · lembrete às ${esc(h.hora)}`) : ''}</p>
        <h3 class="sd3__h">Últimas 5 semanas</h3>
        <section class="fz__card hb-cal"><div class="hb-cal__g">${['S', 'T', 'Q', 'Q', 'S', 'S', 'D'].map((d) => `<span>${d}</span>`).join('')}${dias.map((d) => `<button class="hb-cal__d ${feitoEm(h, d) ? 'is-ok' : previstoEm(h, d) && d < t ? 'is-falta' : ''}${d === t ? ' is-hoje' : ''}" data-dia="${d}" ${d > t || (h.desde && d < h.desde) ? 'disabled' : ''}>${Number(d.slice(8))}</button>`).join('')}</div>
          <p class="fhelp">Esqueceu de marcar? Toque no dia.</p></section>
        <button class="btn btn--ghost btn--block" data-pausa>${h.pausado ? 'Retomar' : 'Pausar hábito'}</button>
        <button class="btn-text" style="color:var(--danger)" data-apaga>Apagar hábito</button>
      </div>`;
  };
  openSheet({
    className: 'sheet--tall',
    html: html(),
    onMount: (s) => {
      const re = () => setTimeout(() => { s.set(html()); bind(); depois && depois(); }, 120);
      const bind = () => {
        s.el.querySelector('[data-edit]').onclick = () => editaHabito(cur(), re);
        s.el.querySelectorAll('[data-dia]').forEach((b) => (b.onclick = () => { savePersonal(alterna(cur(), b.dataset.dia)); re(); }));
        s.el.querySelector('[data-pausa]').onclick = () => { const c = cur(); savePersonal({ ...c, pausado: !c.pausado }); re(); };
        s.el.querySelector('[data-apaga]').onclick = async () => { if (await confirmDialog({ title: 'Apagar este hábito?', text: 'A ofensiva e o histórico dele também são apagados.', ok: 'Apagar', danger: true })) { removePersonal(h0.id); s.close(); depois && depois(); } };
      };
      bind();
    },
  });
}

function editaHabito(h, depois) {
  const st = { nome: h?.nome || '', freq: h?.freq || 'diaria', vezes: Number(h?.vezes) || 3, meta: Number(h?.meta) || 1, lembrar: !!h?.hora, hora: h?.hora || '08:00', ate: h?.ate || '21:00', discreto: h?.discreto === true };
  const diasSel = new Set((h?.dias || [1, 3, 5]).map(Number));
  const SUG = ['Beber água', 'Ler 10 páginas', 'Caminhar', 'Meditar', 'Alongar'];
  const row = (ic, c, lab, sub, ctl) => `<div class="fm-row"><span class="fm-ic" style="--c:${c}">${icon(ic, 17)}</span><span class="fm-lab"><b>${lab}</b>${sub ? `<small>${sub}</small>` : ''}</span>${ctl}</div>`;
  const step = (k, min, max) => `<span class="fm-step"><button type="button" data-st="${k}" data-d="-1" aria-label="Menos">${icon('minus', 16)}</button><output>${st[k]}</output><button type="button" data-st="${k}" data-d="1" data-min="${min}" data-max="${max}" aria-label="Mais">${icon('plus', 16)}</button></span>`;
  const txtFreq = () => (st.freq === 'semanal' ? `${st.vezes}x por semana` : st.freq === 'dias' ? [...diasSel].sort().map((i) => DIAS_SEM[i]).join(', ') || 'nenhum dia' : 'todo dia');
  const corpo = () => `
      <div class="fm-hero"><span class="fm-hero__ic" style="--c:#E8890C">${icon('lbHabito', 24)}</span><span class="fm-hero__t"><b>${h ? 'Editar hábito' : 'Novo hábito'}</b><small>Marque todo dia e veja a ofensiva crescer.</small></span></div>
      <div class="fm-sec__h">Hábito</div>
      <section class="fm-sec"><div class="fm-row fm-row--col"><input class="fm-big" data-f="nome" maxlength="50" placeholder="Qual hábito?" value="${esc(st.nome)}" autocomplete="off">
        ${h ? '' : `<div class="fm-chips">${SUG.map((x) => `<button type="button" class="fm-chip" data-sug="${esc(x)}">${esc(x)}</button>`).join('')}</div>`}</div></section>
      <div class="fm-sec__h">Frequência</div>
      <section class="fm-sec"><div class="fm-row fm-row--col">
        <div class="fm-chips">${[['diaria', 'Todo dia'], ['semanal', 'Vezes por semana'], ['dias', 'Dias escolhidos']].map(([v, l]) => `<button type="button" class="fm-chip${st.freq === v ? ' is-on' : ''}" data-fq="${v}" aria-pressed="${st.freq === v}">${l}</button>`).join('')}</div>
        ${st.freq === 'dias' ? `<div class="fm-dias">${[1, 2, 3, 4, 5, 6, 0].map((i) => `<button type="button" class="fm-chip${diasSel.has(i) ? ' is-on' : ''}" data-dia="${i}" aria-pressed="${diasSel.has(i)}">${DIAS_SEM[i]}</button>`).join('')}</div>` : ''}</div>
        ${st.freq === 'semanal' ? row('calendar', '#7A5AF8', 'Quantas vezes por semana', 'A ofensiva conta semanas seguidas', step('vezes', 1, 7)) : ''}
        ${row('target', '#E8890C', 'Meta por dia', 'Ex.: 8 copos de água. Com meta 1, é só marcar feito.', step('meta', 1, 50))}
      </section>
      <div class="fm-sec__h">Lembrete</div>
      <section class="fm-sec">
        ${row('bell', '#E85A0C', 'Me lembrar', st.lembrar ? (st.meta > 1 ? `Um aviso para cada vez: ${st.meta} por dia, espalhados` : `Vou te avisar às ${esc(st.hora)}, só se ainda não marcou`) : 'Sem aviso', `<input type="checkbox" class="switch" data-sw="lembrar" ${st.lembrar ? 'checked' : ''} aria-label="Me lembrar">`)}
        ${st.lembrar ? row('clock', '#E85A0C', st.meta > 1 ? 'Primeiro aviso' : 'Horário', '', `<input class="fm-in" type="time" data-f="hora" value="${esc(st.hora)}" aria-label="${st.meta > 1 ? 'Horário do primeiro aviso' : 'Horário do lembrete'}">`)
          + (st.meta > 1 ? row('clock', '#E85A0C', 'Último aviso', '', `<input class="fm-in" type="time" data-f="ate" value="${esc(st.ate)}" aria-label="Horário do último aviso">`)
            + `<div class="fm-row fm-row--col"><small class="hb-horas__t">Seus ${st.meta} avisos de hoje</small><div class="fm-chips hb-horas">${horariosDoDia({ hora: st.hora, ate: st.ate, meta: st.meta }).map((x) => `<span class="fm-chip is-static">${esc(x)}</span>`).join('')}</div></div>` : '') + row('lockscreen', '#636366', 'Discreto na tela bloqueada', st.discreto ? 'Aparece só “Seu hábito de hoje”' : 'Aparece o nome do hábito', `<input type="checkbox" class="switch" data-sw="discreto" ${st.discreto ? 'checked' : ''} aria-label="Discreto na tela bloqueada">`) : ''}
      </section>
      <div class="fm-sum"><div class="fm-sum__k">Resumo</div><div class="fm-sum__t">${esc(st.nome || 'Seu hábito')}</div>
        <div class="fm-sum__s">${esc(txtFreq())}${st.meta > 1 ? ` · meta ${st.meta} por dia` : ''} · ${st.lembrar ? (st.meta > 1 ? `${st.meta} avisos, das ${esc(horariosDoDia({ hora: st.hora, ate: st.ate, meta: st.meta })[0])} às ${esc(horariosDoDia({ hora: st.hora, ate: st.ate, meta: st.meta }).pop())}` : `aviso às ${esc(st.hora)}`) : 'sem aviso'}</div>
        ${st.lembrar ? `<div class="fm-sum__prox"><span>🔔 ${esc(st.discreto ? 'Seu hábito de hoje' : `Hora de: ${st.nome || 'seu hábito'}${st.meta > 1 ? ` (1 de ${st.meta})` : ''}`)}</span></div>` : ''}</div>`;
  openSheet({
    className: 'sheet--tall',
    html: `${sheetHead('', { left: '<button class="btn-text" data-close>Cancelar</button>' })}<div class="page page--sheet fm hb" data-corpo>${corpo()}</div><div class="fm-save"><button class="btn btn--primary" data-ok>${h ? 'Salvar alterações' : 'Criar hábito'}</button></div>`,
    onMount: (s) => {
      const box = s.el.querySelector('[data-corpo]');
      const ler = () => box.querySelectorAll('[data-f]').forEach((i) => (st[i.dataset.f] = i.value.trim()));
      const re = () => { ler(); box.innerHTML = corpo(); bind(); };
      const bind = () => {
        box.querySelectorAll('[data-sug]').forEach((b) => (b.onclick = () => { st.nome = b.dataset.sug; if (st.nome === 'Beber água') st.meta = 8; box.innerHTML = corpo(); bind(); }));
        box.querySelectorAll('[data-fq]').forEach((b) => (b.onclick = () => { st.freq = b.dataset.fq; re(); }));
        box.querySelectorAll('[data-dia]').forEach((b) => (b.onclick = () => { const i = Number(b.dataset.dia); if (diasSel.has(i)) diasSel.delete(i); else diasSel.add(i); re(); }));
        box.querySelectorAll('[data-sw]').forEach((b) => (b.onchange = () => { st[b.dataset.sw] = b.checked; re(); }));
        box.querySelectorAll('[data-st]').forEach((b) => (b.onclick = () => { const k = b.dataset.st, mm = box.querySelector(`[data-st="${k}"][data-max]`); st[k] = Math.max(Number(mm.dataset.min), Math.min(Number(mm.dataset.max), st[k] + Number(b.dataset.d))); re(); }));
        box.querySelectorAll('[data-f]').forEach((i) => (i.onchange = re));
      };
      bind();
      s.el.querySelector('[data-ok]').onclick = () => {
        ler();
        if (!st.nome) { toast('Dê um nome ao hábito.'); box.querySelector('[data-f="nome"]').focus(); return; }
        if (st.freq === 'dias' && !diasSel.size) return toast('Escolha pelo menos um dia.');
        const novo = { ...(h || {}), kind: 'meuHabito', nome: st.nome, freq: st.freq, meta: st.meta, hora: st.lembrar ? st.hora : '', ate: st.lembrar && st.meta > 1 ? st.ate : '', discreto: st.discreto, desde: h?.desde || todayKey(), feitos: h?.feitos || {} };
        if (st.freq === 'semanal') novo.vezes = st.vezes; else delete novo.vezes;
        if (st.freq === 'dias') novo.dias = [...diasSel].sort(); else delete novo.dias;
        savePersonal(novo); s.close(); toast(st.lembrar ? 'Criado ✓ O lembrete já está agendado.' : 'Salvo ✓'); depois && depois();
      };
    },
  });
}

personal.extraAvisosHabitos = (now = Date.now()) => avisosHabitos(meusHabitos(), todayKey(), { agora: now, nome: primeiroNome() });
