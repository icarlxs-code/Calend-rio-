/* Meus hábitos (2.60.0): criar hábito, frequência (todo dia, X vezes por semana ou dias escolhidos), meta por dia,
   check-off diário e ofensiva própria de cada hábito. Os dados ficam no Pessoal da dona (kind 'meuHabito');
   os avisos saem pelo agendador do Pessoal e nunca dizem o nome do hábito na tela bloqueada. */
import { personal, savePersonal, removePersonal } from './personal.js';
import { todayKey, addDays, esc } from './utils.js';
import { openSheet, sheetHead, toast, confirmDialog } from './components.js';
import { icon } from './icons.js';
import { DIAS_SEM, meta, qtd, feitoEm, previstoEm, marca, alterna, ofensiva, recorde, taxa, pendenteHoje, avisosHabitos, textoFreq, feitosNaSemana, vezesSemana } from './meus-habitos-calc.js';

export const meusHabitos = () => personal.items.filter((x) => x.kind === 'meuHabito').sort((a, b) => String(a.nome).localeCompare(String(b.nome), 'pt-BR'));
const fmt = (k) => `${Number(k.slice(8))}/${k.slice(5, 7)}`;

export function cartaoHabitos() {
  const L = meusHabitos().filter((h) => !h.pausado), t = todayKey();
  const hoje = L.filter((h) => previstoEm(h, t) && (h.freq !== 'semanal' || pendenteHoje(h, t) || feitoEm(h, t)));
  const feitos = hoje.filter((h) => feitoEm(h, t)).length, melhor = Math.max(0, ...L.map((h) => ofensiva(h, t).n));
  return `<button class="pfin pfin--hab" data-action="habitos">
    <span class="pfin__ic">${icon('repeat', 20)}</span>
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
      <div class="sd3-top"><small>${icon('lock', 12)} só você vê</small><h1 class="sd3-top__t">Hábitos</h1></div>
      ${L.length ? '' : '<p class="mt__intro">Crie os hábitos que você quer manter (beber água, ler, caminhar…). Marque todo dia e veja a ofensiva de cada um crescer.</p>'}
      <section class="cz4-list">${L.map(linha).join('')}
        <button class="cz4-row" data-novo><span class="cz4-ic" style="--c:#0E8C8A">${icon('plus', 17)}</span><span class="cz4-row__t"><b>Novo hábito</b><small>Nome, frequência, meta e lembrete</small></span>${icon('right', 16)}</button></section>
      <p class="fhelp">${icon('lock', 12)} Só você vê seus hábitos. O lembrete chega como “Seu hábito de hoje”, sem dizer qual.</p>
    </div>`;
  };
  openSheet({
    className: 'sheet--tall',
    html: html(),
    onMount: (s) => {
      const re = () => setTimeout(() => { s.set(html()); bind(); }, 120);
      const acha = (id) => personal.items.find((x) => x.id === id);
      const bind = () => {
        s.el.querySelectorAll('[data-chk]').forEach((b) => (b.onclick = () => {
          const h = acha(b.dataset.chk), t = todayKey(); if (!h) return;
          const n = meta(h) > 1 ? marca(h, t, qtd(h, t) >= meta(h) ? 0 : qtd(h, t) + 1) : alterna(h, t);
          savePersonal(n);
          if (feitoEm(n, t) && !feitoEm(h, t)) { const o = ofensiva(n, t); toast(o.n > 1 ? `Feito ✓ · ofensiva de ${o.n} ${o.unidade} 🔥` : 'Feito ✓'); }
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
        <p class="fhelp">${esc(textoFreq(h))}${h.hora ? ` · lembrete às ${esc(h.hora)}` : ''}</p>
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
  const c = h || { freq: 'diaria', meta: 1, vezes: 3, dias: [1, 3, 5] };
  let freq = c.freq || 'diaria';
  const diasSel = new Set((c.dias || []).map(Number));
  const extra = () => (freq === 'semanal' ? `<label class="flabel">Quantas vezes por semana?</label><input class="input" type="number" inputmode="numeric" min="1" max="7" data-f="vezes" value="${esc(c.vezes || 3)}">`
    : freq === 'dias' ? `<label class="flabel">Em quais dias?</label><div class="hb-dias">${[1, 2, 3, 4, 5, 6, 0].map((i) => `<button type="button" class="hb-dia${diasSel.has(i) ? ' is-on' : ''}" data-d="${i}" aria-pressed="${diasSel.has(i)}">${DIAS_SEM[i]}</button>`).join('')}</div>` : '');
  openSheet({
    className: 'sheet--tall',
    html: `${sheetHead(h ? 'Editar hábito' : 'Novo hábito', { left: '<button class="btn-text" data-close>Cancelar</button>', right: '<button class="btn btn--primary btn--sm" data-ok>Salvar</button>' })}
      <div class="page page--sheet fz cz hb">
        <label class="flabel">Nome</label><input class="input" data-f="nome" maxlength="50" placeholder="ex.: Beber água" value="${esc(c.nome || '')}">
        <label class="flabel">Frequência</label><select class="input" data-freq>${[['diaria', 'Todo dia'], ['semanal', 'Algumas vezes por semana'], ['dias', 'Em dias escolhidos']].map(([v, l]) => `<option value="${v}"${freq === v ? ' selected' : ''}>${l}</option>`).join('')}</select>
        <div data-extra>${extra()}</div>
        <label class="flabel">Meta por dia (quantas vezes)</label><input class="input" type="number" inputmode="numeric" min="1" max="50" data-f="meta" value="${esc(c.meta || 1)}"><p class="fhelp">Ex.: 8 copos de água. Com meta 1, é só marcar feito.</p>
        <label class="flabel">Lembrete (opcional)</label><input class="input" type="time" data-f="hora" value="${esc(c.hora || '')}">
        <p class="fhelp">${icon('lock', 12)} O aviso chega como “Seu hábito de hoje”, sem dizer qual. Só vem se ainda não marcou.</p>
      </div>`,
    onMount: (s) => {
      const bindDias = () => s.el.querySelectorAll('[data-d]').forEach((b) => (b.onclick = () => { const i = Number(b.dataset.d); if (diasSel.has(i)) diasSel.delete(i); else diasSel.add(i); b.classList.toggle('is-on'); b.setAttribute('aria-pressed', diasSel.has(i)); }));
      s.el.querySelector('[data-freq]').onchange = (e) => { freq = e.target.value; s.el.querySelector('[data-extra]').innerHTML = extra(); bindDias(); };
      bindDias();
      s.el.querySelector('[data-ok]').onclick = () => {
        const v = {}; s.el.querySelectorAll('[data-f]').forEach((i) => (v[i.dataset.f] = i.value.trim()));
        if (!v.nome) return toast('Dê um nome ao hábito.');
        if (freq === 'dias' && !diasSel.size) return toast('Escolha pelo menos um dia.');
        const novo = { ...(h || {}), kind: 'meuHabito', nome: v.nome, freq, meta: Math.max(1, Math.min(50, Number(v.meta) || 1)), hora: v.hora || '', desde: h?.desde || todayKey(), feitos: h?.feitos || {} };
        if (freq === 'semanal') novo.vezes = Math.max(1, Math.min(7, Number(v.vezes) || 3)); else delete novo.vezes;
        if (freq === 'dias') novo.dias = [...diasSel].sort(); else delete novo.dias;
        savePersonal(novo); s.close(); toast('Salvo ✓'); depois && depois();
      };
    },
  });
}

personal.extraAvisosHabitos = (now = Date.now()) => avisosHabitos(meusHabitos(), todayKey(), { agora: now });
