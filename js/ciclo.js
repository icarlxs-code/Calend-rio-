/* Meu ciclo: menstruação, relação (com/sem proteção), sintomas e previsões (próxima menstruação, ovulação e
   período fértil), como os apps de ciclo. Só aparece para quem se cadastrou como mulher (ou liga nos Ajustes).
   É uma estimativa pelo calendário: NÃO serve como método para evitar gravidez. Só a pessoa vê. */
import { personal, savePersonal, removePersonal } from './personal.js';
import { store } from './store.js';
import { CONFIG } from '../config.js';
import { todayKey, addDays, esc, diffDays } from './utils.js';
import { openSheet, sheetHead, toast, confirmDialog } from './components.js';
import { icon } from './icons.js';
import { sininho, vivo, alive } from './sininho.js';

const LS = 'lembra.ciclo.on';
export function cicloLigado() {
  try { const v = localStorage.getItem(`${LS}.${store.user?.uid || 'x'}`); if (v !== null) return v === '1'; } catch { /* ok */ }
  // o dono da plataforma vê o ciclo na própria conta, para acompanhar como está funcionando
  if (CONFIG.adminEmail && (store.user?.email || '').toLowerCase() === CONFIG.adminEmail.toLowerCase()) return true;
  return /mulher/.test(store.profile?.gender || '');
}
export const ligaCiclo = (on) => { try { localStorage.setItem(`${LS}.${store.user?.uid || 'x'}`, on ? '1' : '0'); } catch { /* ok */ } };

export const SINTOMAS = { colica: 'Cólica', humor: 'Mudança de humor', cabeca: 'Dor de cabeça', seios: 'Seios sensíveis', inchaco: 'Inchaço', acne: 'Acne', cansaco: 'Cansaço', libido: 'Libido alta', corrimento: 'Corrimento (clara de ovo)' };
const regs = () => personal.items.filter((x) => x.kind === 'ciclo').sort((a, b) => (a.date < b.date ? -1 : 1));
const diasMenstru = () => [...new Set(regs().filter((x) => x.menstru).map((x) => x.date))].sort();

/* inícios: dia de menstruação sem menstruação no dia anterior */
function inicios() { const d = diasMenstru(), s = new Set(d); return d.filter((k) => !s.has(addDays(k, -1))); }
export function previsao(hoje = todayKey()) {
  const ini = inicios();
  const ciclos = ini.slice(1).map((k, i) => diffDays(ini[i], k)).filter((n) => n >= 20 && n <= 45).slice(-6);
  const media = ciclos.length ? Math.round(ciclos.reduce((a, b) => a + b, 0) / ciclos.length) : 28;
  const dMen = diasMenstru(), dur = (() => { if (!ini.length) return 5; const s = new Set(dMen); const ds = ini.slice(-3).map((k) => { let n = 0; while (s.has(addDays(k, n))) n++; return n; }); return Math.round(ds.reduce((a, b) => a + b, 0) / ds.length) || 5; })();
  const ultimo = ini[ini.length - 1] || null;
  if (!ultimo) return { semDados: true, media, dur };
  let prox = addDays(ultimo, media); while (prox < addDays(hoje, -10) && ciclos.length === 0 && false) prox = addDays(prox, media);
  const atraso = diffDays(prox, hoje);
  const base = atraso > 0 && !dMen.includes(hoje) ? addDays(hoje, 0) : prox;
  const ovul = addDays(prox, -14);
  const fertilDe = addDays(ovul, -5), fertilAte = addDays(ovul, 1);
  const diaCiclo = diffDays(ultimo, hoje) + 1;
  const menstruando = dMen.includes(hoje) || (diaCiclo <= dur && diaCiclo >= 1 && dMen.includes(addDays(hoje, -1)));
  let fase = 'lútea';
  if (menstruando) fase = 'menstruação'; else if (hoje >= fertilDe && hoje <= fertilAte) fase = hoje === ovul ? 'ovulação (pico fértil)' : 'período fértil'; else if (hoje < fertilDe) fase = 'folicular';
  const pil = regs().find((x) => x.pilula && x.date >= ultimo);
  return { pilula: pil ? pil.date : null, ultimo, prox, base, ovul, fertilDe, fertilAte, media, dur, diaCiclo, fase, menstruando, atraso: atraso > 0 ? atraso : 0, ciclosMedidos: ciclos.length, irregular: ciclos.length >= 3 && Math.max(...ciclos) - Math.min(...ciclos) > 7 };
}
const fmt = (k) => `${Number(k.slice(8))}/${k.slice(5, 7)}`;
const emDias = (k) => { const n = diffDays(todayKey(), k); return n === 0 ? 'hoje' : n === 1 ? 'amanhã' : n > 0 ? `em ${n} dias` : `há ${-n} dias`; };

export function falaDoCiclo() {
  if (!cicloLigado()) return null;
  const p = previsao(), t = todayKey();
  if (p.semDados) return null;
  if (p.atraso >= 3) return `Sua menstruação está ${p.atraso} dias atrasada pelo que você anotou. Se teve relação sem proteção, um teste de farmácia ajuda a tirar a dúvida 💗`;
  if (t >= p.fertilDe && t <= p.fertilAte) return t === p.ovul ? 'Hoje é o dia provável da ovulação: pico do período fértil 🌸' : `Você está no período fértil (até ${fmt(p.fertilAte)}) 🌸`;
  const d = diffDays(t, p.prox); if (d >= 1 && d <= 3) return `Sua menstruação deve descer ${emDias(p.prox)} (${fmt(p.prox)}). Já deixa o absorvente na bolsa 😉`;
  const f = diffDays(t, p.fertilDe); if (f >= 1 && f <= 2) return `Seu período fértil deve começar ${emDias(p.fertilDe)} 🌸`;
  return null;
}

export function cartaoCiclo() {
  if (!cicloLigado()) return '';
  const p = previsao();
  return `<button class="pfin pfin--ciclo" data-action="ciclo">
    <span class="pfin__ic">${icon('droplet', 20)}</span>
    <span class="pfin__b"><small>Meu ciclo</small><b>${p.semDados ? 'Comece a acompanhar' : p.atraso ? `Atrasada ${p.atraso} ${p.atraso === 1 ? 'dia' : 'dias'}` : `Dia ${p.diaCiclo} · ${esc(p.fase)}`}</b>
    <span>${p.semDados ? 'Marque quando a menstruação descer' : `Próxima ${emDias(p.prox)} · fértil ${fmt(p.fertilDe)}–${fmt(p.fertilAte)}`}</span></span>
    ${icon('right', 18)}
  </button>`;
}

/* histórico: cada ciclo com início, duração do ciclo e dias de menstruação */
export function historico() {
  const ini = inicios(), men = new Set(diasMenstru());
  return ini.map((k, i) => { let d = 0; while (men.has(addDays(k, d))) d++; return { ini: k, dur: d, ciclo: i < ini.length - 1 ? diffDays(k, ini[i + 1]) : null }; }).reverse();
}
/* o que merece atenção (não é diagnóstico: é para conversar com o médico) */
export function alertasCiclo() {
  const p = previsao(), H = historico(), out = [], t = todayKey();
  if (p.semDados) return out;
  if (p.pilula) out.push({ n: 2, ic: 'pill', t: 'Tomou pílula do dia seguinte', d: `Em ${fmt(p.pilula)}. A próxima menstruação pode vir até 1 semana antes ou depois de ${fmt(p.prox)}. Se passar disso, faça um teste.` });
  { const tp = regs().filter((x) => x.teste).slice(-1)[0]; if (tp && tp.teste === 'pos') out.push({ n: 3, ic: 'heart', t: 'Teste positivo', d: `Em ${fmt(tp.date)}. As previsões de menstruação não valem durante a gravidez. Procure o pré-natal na unidade de saúde.` }); }
  if (p.atraso >= 5 && !p.pilula) out.push({ n: 3, ic: 'alert', t: `Atrasada ${p.atraso} dias`, d: 'Se teve relação sem proteção, faça um teste de farmácia (mais confiável a partir do 1º dia de atraso). Estresse, viagem e mudança de rotina também atrasam.' });
  else if (p.atraso >= 1) out.push({ n: 2, ic: 'clock', t: `Atraso de ${p.atraso} ${p.atraso === 1 ? 'dia' : 'dias'}`, d: 'Pequenos atrasos são comuns. Se descer, toque em “Menstruei hoje”.' });
  const curtos = H.filter((h) => h.ciclo && h.ciclo < 21).length, longos = H.filter((h) => h.ciclo && h.ciclo > 35).length;
  if (curtos) out.push({ n: 2, ic: 'info', t: 'Ciclo curto', d: `${curtos} ${curtos === 1 ? 'ciclo teve' : 'ciclos tiveram'} menos de 21 dias. Se for frequente, vale comentar com o ginecologista.` });
  if (longos) out.push({ n: 2, ic: 'info', t: 'Ciclo longo', d: `${longos} ${longos === 1 ? 'ciclo passou' : 'ciclos passaram'} de 35 dias. Se for frequente, vale comentar com o ginecologista.` });
  if (H.some((h) => h.dur > 7)) out.push({ n: 2, ic: 'droplet', t: 'Menstruação longa', d: 'Teve menstruação com mais de 7 dias. Se acontecer de novo ou vier muito forte, procure orientação médica.' });
  if (p.irregular) out.push({ n: 1, ic: 'chart', t: 'Ciclos irregulares', d: 'A duração varia mais de 7 dias entre um ciclo e outro, então as previsões ficam menos precisas.' });
  const sexoFert = regs().filter((x) => x.sexo && !x.protegido && x.dentro !== false && x.date >= addDays(t, -10) && x.date >= p.fertilDe && x.date <= p.fertilAte);
  if (sexoFert.length) out.push({ n: 3, ic: 'heart', t: 'Relação sem proteção no período fértil', d: 'Se não quer engravidar: a pílula do dia seguinte age melhor em até 72 h. Se a menstruação atrasar, faça um teste.' });
  if (regs().filter((x) => x.menstru).length && diffDays(diasMenstru().slice(-1)[0], t) > 60) out.push({ n: 1, ic: 'edit', t: 'Faz tempo que não anota', d: 'A última menstruação anotada foi há mais de 2 meses. Anote as recentes para as previsões voltarem a ficar certas.' });
  return out.sort((a2, b2) => b2.n - a2.n);
}
const SINT_IC = { colica: 'bolt', humor: 'brain', cabeca: 'pulse', seios: 'heart', inchaco: 'droplet', acne: 'sparkle', cansaco: 'bed', libido: 'heart2', corrimento: 'droplet' };
const FASES = { 'menstruação': ['#E91E63', 'droplet'], folicular: ['#8E6CD8', 'sprout'], 'período fértil': ['#1E88E5', 'sparkle'], 'ovulação (pico fértil)': ['#1565C0', 'star'], 'lútea': ['#F57C00', 'moon'] };

export function openCiclo() {
  let mes = todayKey().slice(0, 7);
  const html = () => {
    const p = previsao(), t = todayKey(), hojeReg = regs().filter((x) => x.date === t), H = historico(), AL = alertasCiclo();
    const [y, m] = mes.split('-').map(Number), first = new Date(y, m - 1, 1), start = addDays(`${mes}-01`, -first.getDay());
    const cells = Array.from({ length: 42 }, (_, i) => addDays(start, i));
    const men = new Set(diasMenstru()), sexo = new Map(regs().filter((x) => x.sexo).map((x) => [x.date, x.protegido]));
    const prevMen = p.semDados ? new Set() : new Set(Array.from({ length: p.dur }, (_, i) => addDays(p.prox, i)));
    const cls = (k) => [men.has(k) ? 'is-men' : prevMen.has(k) ? 'is-prev' : '', !p.semDados && k >= p.fertilDe && k <= p.fertilAte ? 'is-fert' : '', !p.semDados && k === p.ovul ? 'is-ovu' : '', k === t ? 'is-hoje' : '', k.slice(0, 7) !== mes ? 'is-out' : ''].join(' ');
    const [cor, fic] = FASES[p.fase] || ['#E91E63', 'droplet'];
    const pct = p.semDados ? 0 : Math.min(1, p.diaCiclo / p.media);
    const tileC = (ic, c) => `<span class="fz__tile" style="--c:${c}">${icon(ic, 18)}</span>`;
    const k = (ic, c, lbl, val, sub) => `<div class="fz__k">${`<div class="fz__kt">${tileC(ic, c)}<small>${lbl}</small></div>`}<b style="color:${c}">${val}</b><em>${sub}</em></div>`;
    const dica = p.semDados ? 'Marque o 1º dia da sua última menstruação no calendário e eu já começo a prever.'
      : p.atraso ? 'Sua menstruação está atrasada. Se descer, me avisa tocando em “Menstruei hoje”.'
      : p.menstruando ? 'Dias de menstruação: hidrate-se, bolsa de água quente ajuda na cólica 💗'
      : t >= p.fertilDe && t <= p.fertilAte ? 'Você está no período fértil. Se não quer engravidar, use proteção.'
      : diffDays(t, p.prox) <= 0 ? 'Sua menstruação deve descer hoje. Quando descer, toque em “Menstruação”.' : diffDays(t, p.prox) <= 2 ? `Sua menstruação deve descer ${emDias(p.prox)}. Já deixa o absorvente na bolsa.` : `Faltam ${diffDays(t, p.prox)} dias pra próxima menstruação (${fmt(p.prox)}).`;
    const maxC = Math.max(35, ...H.map((h) => h.ciclo || 0));
    return `${sheetHead('Meu ciclo')}
    <div class="page page--sheet fz cz">
      <section class="cz__hero" style="--fc:${cor}">
        <div class="cz__ring" style="--p:${pct}"><div><small>${p.semDados ? 'Comece' : 'Dia'}</small><b>${p.semDados ? '—' : p.diaCiclo}</b><small>${p.semDados ? '' : `de ~${p.media}`}</small></div></div>
        <div class="cz__ht"><span class="cz__fase">${icon(fic, 14)} ${p.semDados ? 'Sem dados ainda' : p.atraso ? `Atrasada ${p.atraso} ${p.atraso === 1 ? 'dia' : 'dias'}` : esc(p.fase[0].toUpperCase() + p.fase.slice(1))}</span>
        <b>${p.semDados ? 'Vamos começar?' : p.atraso ? 'Menstruação atrasada' : `Próxima ${emDias(p.prox)}`}</b>
        <small>${p.semDados ? 'Anote sua última menstruação' : `${fmt(p.prox)} · ciclo médio ${p.media} dias`}</small></div>
      </section>
      <div class="fz__acts cz__acts">
        <button data-reg="men"><i>${icon('droplet', 22)}</i><span>Menstruação</span></button>
        <button data-reg="sexo"><i>${icon('heart', 22)}</i><span>Relação</span></button>
        <button data-reg="pilula"><i>${icon('pill', 22)}</i><span>Pílula do dia seguinte</span></button>
        <button data-reg="teste"><i>${icon('flask', 22)}</i><span>Teste</span></button>
      </div>
      ${p.semDados ? `<button class="cz__start" data-reg="men">${icon('calendar', 20)}<span><b>Quando desceu sua última menstruação?</b><small>Informe o dia que começou e o dia que parou. Só isso já liga as previsões.</small></span>${icon('right', 18)}</button>` : ''}
      ${p.semDados ? '' : `<div class="fz__grid">
        ${k('droplet', '#E91E63', 'Próxima menstruação', fmt(p.prox), emDias(p.prox))}
        ${k('sparkle', '#1E88E5', 'Período fértil', `${fmt(p.fertilDe)}–${fmt(p.fertilAte)}`, t > p.fertilAte ? 'já passou' : t >= p.fertilDe ? 'agora' : emDias(p.fertilDe))}
        ${k('star', '#1565C0', 'Ovulação', fmt(p.ovul), t > p.ovul ? 'já passou' : emDias(p.ovul))}
        ${k('calendar', '#8E6CD8', 'Duração', `${p.media} dias`, `menstruação ~${p.dur} dias${p.ciclosMedidos ? '' : ' (estimado)'}`)}
      </div>`}
      <section class="fz__card fz__dica cz__dica"><div class="fz__dh"><span class="fz__masc">${sininho(p.atraso >= 3 ? 'desconfiado' : 'amor', { size: 64 })}</span><div class="fz__bal"><strong>Dica do Lembra</strong><small>${esc(dica)}</small></div></div></section>
      ${AL.length ? `<section class="fz__card fz__alertas">${AL.map((c) => `<div class="fz__al is-n${c.n}">${icon(c.ic, 18)}<div><b>${esc(c.t)}</b><small>${esc(c.d)}</small></div></div>`).join('')}</section>` : ''}
      <section class="fz__sec"><h3><span>${icon('pulse', 16)} Como você está hoje?</span></h3>
        <div class="fz__gr">${Object.entries(SINTOMAS).map(([k2, l]) => `<button type="button" class="fz__gi${hojeReg.some((x) => (x.sintomas || []).includes(k2)) ? ' is-on' : ''}" data-s="${k2}">${tileC(SINT_IC[k2] || 'dot', '#D6336C')}<span>${esc(l.replace(/ \(.*\)/, ''))}</span></button>`).join('')}</div>
      </section>
      <section class="fz__card">
        <div class="cic__nav"><button class="iconbtn" data-m="-1" aria-label="Mês anterior">${icon('left', 18)}</button><strong>${['Janeiro', 'Fevereiro', 'Março', 'Abril', 'Maio', 'Junho', 'Julho', 'Agosto', 'Setembro', 'Outubro', 'Novembro', 'Dezembro'][m - 1]} ${y}</strong><button class="iconbtn" data-m="1" aria-label="Próximo mês">${icon('right', 18)}</button></div>
        <div class="cic__cal"><span>D</span><span>S</span><span>T</span><span>Q</span><span>Q</span><span>S</span><span>S</span>${cells.map((k2) => `<button class="cic__d ${cls(k2)}" data-dia="${k2}">${Number(k2.slice(8))}${sexo.has(k2) ? `<i class="${sexo.get(k2) ? 'p' : 's'}"></i>` : ''}</button>`).join('')}</div>
        <div class="cic__leg"><span><i class="is-men"></i>Menstruação</span><span><i class="is-prev"></i>Prevista</span><span><i class="is-fert"></i>Fértil</span><span><i class="is-ovu"></i>Ovulação</span></div>
        <p class="fhelp">Toque num dia para marcar ou desmarcar a menstruação.</p>
      </section>
      ${(() => { const R = regs().filter((x) => x.sexo || x.pilula || x.teste).slice(-8).reverse(); return R.length ? `<section class="fz__sec"><h3><span>${icon('list', 16)} Seus registros</span></h3>${R.map((x) => `<div class="fz__row">${tileC(x.pilula ? 'pill' : x.teste ? 'flask' : x.protegido ? 'shield' : 'heart', x.pilula ? '#7C4DDB' : x.teste ? '#0E8C8A' : x.protegido ? '#12A150' : '#D6336C')}<div class="fz__rt"><strong>${x.pilula ? 'Pílula do dia seguinte' : x.teste ? `Teste de gravidez: ${x.teste === 'pos' ? 'positivo' : 'negativo'}` : `Relação ${x.protegido ? 'com proteção' : 'sem proteção'}`}</strong><small>${fmt(x.date)}${x.sexo && !x.protegido ? (x.dentro ? ' · ejaculação dentro' : x.dentro === false ? ' · não foi dentro' : '') : ''}</small></div><button class="fz__ok" data-apaga="${esc(x.id)}" aria-label="Apagar">${icon('trash', 15)}</button></div>`).join('')}</section>` : ''; })()}
      ${H.length ? `<section class="fz__sec"><h3><span>${icon('chart', 16)} Seus ciclos</span></h3>${H.slice(0, 6).map((h) => `<div class="cz__hi"><span>${fmt(h.ini)}</span><div class="cz__bar"><i class="m" style="width:${(h.dur / maxC) * 100}%"></i><i class="c" style="width:${((h.ciclo || p.media) - h.dur) / maxC * 100}%${h.ciclo ? '' : ';opacity:.35'}"></i></div><b>${h.ciclo ? `${h.ciclo} d` : 'atual'}</b></div>`).join('')}<p class="fhelp">Rosa: dias de menstruação · cinza: resto do ciclo.</p></section>` : ''}
      <p class="fhelp">${icon('lock', 12)} Só você vê. Previsão pelo calendário: <b>não é método anticoncepcional</b> e não substitui o médico.</p>
    </div>`;
  };
  openSheet({
    className: 'sheet--tall',
    html: html(),
    onMount: (s) => {
      const re = () => setTimeout(() => { s.set(html()); bind(); }, 150);
      const regHoje = (t) => regs().find((x) => x.date === t && !x.menstru && !x.sexo) || null;
      const toggleMen = (k) => { const r = regs().find((x) => x.date === k && x.menstru); if (r) removePersonal(r.id); else savePersonal({ kind: 'ciclo', date: k, menstru: true }); re(); };
      const bind = () => {
        const m = s.el.querySelector('.fz__masc [data-snh]'); if (m) { alive(); vivo(m, { gestos: ['pisca', 'sim'], cada: [3, 7] }); }
        s.el.querySelectorAll('[data-m]').forEach((b) => (b.onclick = () => { const [y, mm] = mes.split('-').map(Number); const d = new Date(y, mm - 1 + Number(b.dataset.m), 1); mes = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}`; s.set(html()); bind(); }));
        s.el.querySelectorAll('[data-dia]').forEach((b) => (b.onclick = () => { if (b.dataset.dia > todayKey()) return toast('Só dá para marcar dias que já chegaram.'); toggleMen(b.dataset.dia); }));
        s.el.querySelectorAll('[data-reg]').forEach((b) => (b.onclick = () => registrar(b.dataset.reg, re)));
        s.el.querySelectorAll('[data-apaga]').forEach((b) => (b.onclick = async () => { if (await confirmDialog({ title: 'Apagar este registro?', ok: 'Apagar', danger: true })) { removePersonal(b.dataset.apaga); re(); } }));
        s.el.querySelectorAll('[data-r]').forEach((b) => (b.onclick = async () => {
          const t = todayKey(), r = b.dataset.r;
          if (r === 'menstru') return toggleMen(t);
          if (r === 'nao') { const x = regs().find((y) => y.date === t && y.menstru); if (x) removePersonal(x.id); const p = previsao(); toast(p.atraso ? `Anotado. Está ${p.atraso} dias atrasada pela previsão.` : 'Anotado ✓'); return re(); }
          const prot = r === 'sexo-p', ja = regs().find((y) => y.date === t && y.sexo && !!y.protegido === prot);
          if (ja) { removePersonal(ja.id); return re(); }
          savePersonal({ kind: 'ciclo', date: t, sexo: true, protegido: prot });
          const p = previsao();
          if (!prot && !p.semDados && t >= addDays(p.fertilDe, -2) && t <= addDays(p.fertilAte, 1)) await confirmDialog({ title: 'Anotado — atenção', text: `Hoje está ${t >= p.fertilDe && t <= p.fertilAte ? 'dentro' : 'perto'} do seu período fértil previsto. Se não quer engravidar, procure um serviço de saúde: a pílula do dia seguinte funciona melhor quanto antes (até 72 h). Se a menstruação atrasar, faça um teste.`, ok: 'Entendi' });
          else toast('Anotado ✓ (só você vê)');
          re();
        }));
        s.el.querySelectorAll('[data-s]').forEach((b) => (b.onclick = () => {
          const t = todayKey(), r = regHoje(t), k = b.dataset.s;
          const set = new Set(r?.sintomas || []); set.has(k) ? set.delete(k) : set.add(k);
          if (r && !set.size) removePersonal(r.id); else savePersonal({ ...(r || { kind: 'ciclo', date: t }), sintomas: [...set] });
          re();
        }));
      };
      bind();
    },
  });
}

/* ---------- registrar (qualquer data, inclusive do mês passado) ---------- */
function registrar(tipo, depois) {
  const t = todayKey(), p = previsao();
  const TIT = { men: 'Menstruação', sexo: 'Relação', pilula: 'Pílula do dia seguinte', teste: 'Teste de gravidez' };
  const sim = (n, a, b, va = '1', vb = '0') => `<div class="fz__seg cz__seg" data-g="${n}"><button type="button" data-v="${va}">${a}</button><button type="button" data-v="${vb}">${b}</button></div>`;
  const corpo = {
    men: `<label class="flabel">Começou em</label><input class="input" type="date" data-ini max="${t}" value="${t}">
      <label class="flabel">Parou em <small>(deixe em branco se ainda está descendo)</small></label><input class="input" type="date" data-fim max="${t}">
      <p class="fhelp">Se não lembra o dia exato, coloque o mais perto que lembrar. Dá pra corrigir depois tocando nos dias do calendário.</p>`,
    sexo: `<label class="flabel">Que dia?</label><input class="input" type="date" data-d max="${t}" value="${t}">
      <label class="flabel">Usou camisinha / proteção?</label>${sim('prot', 'Sim', 'Não')}
      <div data-semprot hidden><label class="flabel">Houve ejaculação dentro?</label>${sim('dentro', 'Sim', 'Não', '1', '0')}<button type="button" class="cz__nsei" data-nsei>Não sei</button></div>`,
    pilula: `<label class="flabel">Que dia tomou?</label><input class="input" type="date" data-d max="${t}" value="${t}">
      <p class="fhelp">A pílula do dia seguinte pode <b>adiantar ou atrasar a próxima menstruação em até 1 semana</b> e às vezes causa um pequeno sangramento. Vou levar isso em conta na previsão.</p>`,
    teste: `<label class="flabel">Que dia fez?</label><input class="input" type="date" data-d max="${t}" value="${t}">
      <label class="flabel">Resultado</label>${sim('res', 'Negativo', 'Positivo', 'neg', 'pos')}`,
  }[tipo];
  openSheet({
    className: 'sheet--tall',
    html: `${sheetHead(TIT[tipo], { left: '<button class="btn-text" data-close>Cancelar</button>', right: '<button class="btn btn--primary btn--sm" data-ok>Salvar</button>' })}<div class="page page--sheet fz cz">${corpo}</div>`,
    onMount: (a) => {
      const $ = (q) => a.el.querySelector(q), val = {};
      a.el.querySelectorAll('[data-g]').forEach((g) => g.querySelectorAll('[data-v]').forEach((b) => (b.onclick = () => {
        g.querySelectorAll('[data-v]').forEach((x) => x.classList.toggle('is-on', x === b)); val[g.dataset.g] = b.dataset.v;
        if (g.dataset.g === 'prot') $('[data-semprot]').hidden = b.dataset.v === '1';
        if (g.dataset.g === 'dentro') $('[data-nsei]').classList.remove('is-on');
      })));
      const ns = $('[data-nsei]'); if (ns) ns.onclick = () => { val.dentro = 'ns'; ns.classList.add('is-on'); a.el.querySelectorAll('[data-g="dentro"] [data-v]').forEach((x) => x.classList.remove('is-on')); };
      $('[data-ok]').onclick = async () => {
        if (tipo === 'men') {
          const ini = $('[data-ini]').value, fim = $('[data-fim]').value || (ini === t ? t : '');
          if (!ini) return toast('Escolha o dia que começou.');
          if (fim && fim < ini) return toast('O dia que parou é antes do começo.');
          const ate = fim || t, n = Math.min(15, diffDays(ini, ate) + 1);
          if (n > 10 && !fim) return toast('Mais de 10 dias? Informe o dia que parou.');
          const ja = new Set(diasMenstru());
          for (let i = 0; i < n; i++) { const k = addDays(ini, i); if (!ja.has(k)) savePersonal({ kind: 'ciclo', date: k, menstru: true }); }
          toast(`Anotado: ${n} ${n === 1 ? 'dia' : 'dias'} de menstruação`);
        } else if (tipo === 'sexo') {
          const d = $('[data-d]').value || t; if (!val.prot) return toast('Usou proteção? Toque em Sim ou Não.');
          const prot = val.prot === '1', dentro = prot ? null : val.dentro === '1' ? true : val.dentro === '0' ? false : null;
          savePersonal({ kind: 'ciclo', date: d, sexo: true, protegido: prot, ...(dentro !== null ? { dentro } : {}) });
          const q = previsao(), fert = !q.semDados && d >= addDays(q.fertilDe, -2) && d <= addDays(q.fertilAte, 1);
          const dias = diffDays(d, t);
          if (!prot && dentro !== false) await confirmDialog({ title: fert ? 'Atenção: dia fértil' : 'Anotado', html: `<p>${fert ? `Esse dia (${fmt(d)}) está ${d >= q.fertilDe && d <= q.fertilAte ? 'dentro' : 'perto'} do seu período fértil previsto.` : 'Fora do período fértil previsto, a chance é menor, mas não é zero.'}</p><p>${dias <= 3 ? `Se não quer engravidar, a pílula do dia seguinte ainda funciona (melhor quanto antes, até 72 h; faz ${dias === 0 ? 'menos de 1 dia' : `${dias} ${dias === 1 ? 'dia' : 'dias'}`}).` : 'Já passou o prazo da pílula do dia seguinte (72 h).'} Se a menstruação atrasar, faça um teste de farmácia.</p>`, ok: 'Entendi', cancel: 'Fechar' });
          else toast('Anotado ✓ (só você vê)');
        } else if (tipo === 'pilula') {
          savePersonal({ kind: 'ciclo', date: $('[data-d]').value || t, pilula: true }); toast('Anotado. A próxima menstruação pode variar até 1 semana.');
        } else {
          if (!val.res) return toast('Escolha o resultado.');
          savePersonal({ kind: 'ciclo', date: $('[data-d]').value || t, teste: val.res }); toast(val.res === 'pos' ? 'Anotado. Procure uma unidade de saúde para o pré-natal 💗' : 'Anotado ✓');
        }
        a.close(); depois && depois();
      };
    },
  });
}
