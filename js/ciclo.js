/* Meu ciclo: menstruação, relação (com/sem proteção), sintomas e previsões (próxima menstruação, ovulação e
   período fértil), como os apps de ciclo. Só aparece para quem se cadastrou como mulher (ou liga nos Ajustes).
   É uma estimativa pelo calendário: NÃO serve como método para evitar gravidez. Só a pessoa vê. */
import { personal, savePersonal, removePersonal } from './personal.js';
import { store } from './store.js';
import { todayKey, addDays, esc, diffDays } from './utils.js';
import { openSheet, sheetHead, toast, confirmDialog } from './components.js';
import { icon } from './icons.js';

const LS = 'lembra.ciclo.on';
export function cicloLigado() {
  try { const v = localStorage.getItem(`${LS}.${store.user?.uid || 'x'}`); if (v !== null) return v === '1'; } catch { /* ok */ }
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
  return { ultimo, prox, base, ovul, fertilDe, fertilAte, media, dur, diaCiclo, fase, menstruando, atraso: atraso > 0 ? atraso : 0, ciclosMedidos: ciclos.length, irregular: ciclos.length >= 3 && Math.max(...ciclos) - Math.min(...ciclos) > 7 };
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

export function openCiclo() {
  let mes = todayKey().slice(0, 7);
  const html = () => {
    const p = previsao(), t = todayKey(), hojeReg = regs().filter((x) => x.date === t);
    const [y, m] = mes.split('-').map(Number), first = new Date(y, m - 1, 1), start = addDays(`${mes}-01`, -first.getDay());
    const cells = Array.from({ length: 42 }, (_, i) => addDays(start, i));
    const men = new Set(diasMenstru()), sexo = new Map(regs().filter((x) => x.sexo).map((x) => [x.date, x.protegido]));
    const prevMen = p.semDados ? new Set() : new Set(Array.from({ length: p.dur }, (_, i) => addDays(p.prox, i)));
    const cls = (k) => [men.has(k) ? 'is-men' : prevMen.has(k) ? 'is-prev' : '', !p.semDados && k >= p.fertilDe && k <= p.fertilAte ? 'is-fert' : '', !p.semDados && k === p.ovul ? 'is-ovu' : '', k === t ? 'is-hoje' : '', k.slice(0, 7) !== mes ? 'is-out' : ''].join(' ');
    return `${sheetHead('Meu ciclo')}
    <div class="page page--sheet cic">
      <div class="cic__topo">${p.semDados ? `<b>Vamos começar?</b><span>Marque o primeiro dia da sua última menstruação.</span>`
        : `<small>Dia ${p.diaCiclo} do ciclo</small><b>${p.atraso ? `Atrasada ${p.atraso} ${p.atraso === 1 ? 'dia' : 'dias'}` : esc(p.fase[0].toUpperCase() + p.fase.slice(1))}</b>
           <span>Próxima menstruação: <b>${fmt(p.prox)}</b> (${emDias(p.prox)}) · Ovulação: <b>${fmt(p.ovul)}</b> · Fértil: <b>${fmt(p.fertilDe)} a ${fmt(p.fertilAte)}</b></span>
           <span class="cic__media">Ciclo médio ${p.media} dias${p.ciclosMedidos ? ` (${p.ciclosMedidos} medido${p.ciclosMedidos > 1 ? 's' : ''})` : ' (padrão até você registrar 2 ciclos)'} · menstruação ~${p.dur} dias${p.irregular ? ' · ciclos irregulares: a previsão fica menos precisa' : ''}</span>`}</div>
      <h3 class="fx__h">Hoje</h3>
      <div class="cic__btns">
        <button class="cic__b${hojeReg.some((x) => x.menstru) ? ' is-on' : ''}" data-r="menstru">${icon('droplet', 18)} Menstruei hoje</button>
        <button class="cic__b" data-r="nao">${icon('x', 18)} Não menstruei</button>
        <button class="cic__b${hojeReg.some((x) => x.sexo && x.protegido) ? ' is-on' : ''}" data-r="sexo-p">${icon('shield', 18)} Relação com proteção</button>
        <button class="cic__b${hojeReg.some((x) => x.sexo && !x.protegido) ? ' is-on' : ''}" data-r="sexo-s">${icon('heart', 18)} Relação sem proteção</button>
      </div>
      <h3 class="fx__h">Sintomas de hoje</h3>
      <div class="cic__sint">${Object.entries(SINTOMAS).map(([k, l]) => `<button class="chip${hojeReg.some((x) => (x.sintomas || []).includes(k)) ? ' is-on' : ''}" data-s="${k}">${l}</button>`).join('')}</div>
      <div class="cic__nav"><button class="iconbtn" data-m="-1">${icon('left', 20)}</button><strong>${['Janeiro', 'Fevereiro', 'Março', 'Abril', 'Maio', 'Junho', 'Julho', 'Agosto', 'Setembro', 'Outubro', 'Novembro', 'Dezembro'][m - 1]} ${y}</strong><button class="iconbtn" data-m="1">${icon('right', 20)}</button></div>
      <div class="cic__cal"><span>D</span><span>S</span><span>T</span><span>Q</span><span>Q</span><span>S</span><span>S</span>${cells.map((k) => `<button class="cic__d ${cls(k)}" data-dia="${k}">${Number(k.slice(8))}${sexo.has(k) ? `<i class="${sexo.get(k) ? 'p' : 's'}"></i>` : ''}</button>`).join('')}</div>
      <div class="cic__leg"><span><i class="is-men"></i>Menstruação</span><span><i class="is-prev"></i>Prevista</span><span><i class="is-fert"></i>Fértil</span><span><i class="is-ovu"></i>Ovulação</span></div>
      <p class="fhelp">Toque num dia do calendário para marcar ou desmarcar a menstruação daquele dia. Previsão pelo calendário (ovulação ~14 dias antes da próxima menstruação; fértil = 5 dias antes até 1 dia depois). <b>Não é método anticoncepcional</b> e não substitui o acompanhamento médico. Só você vê.</p>
    </div>`;
  };
  openSheet({
    html: html(),
    onMount: (s) => {
      const re = () => setTimeout(() => { s.set(html()); bind(); }, 150);
      const regHoje = (t) => regs().find((x) => x.date === t && !x.menstru && !x.sexo) || null;
      const toggleMen = (k) => { const r = regs().find((x) => x.date === k && x.menstru); if (r) removePersonal(r.id); else savePersonal({ kind: 'ciclo', date: k, menstru: true }); re(); };
      const bind = () => {
        s.el.querySelectorAll('[data-m]').forEach((b) => (b.onclick = () => { const [y, m] = mes.split('-').map(Number); const d = new Date(y, m - 1 + Number(b.dataset.m), 1); mes = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}`; s.set(html()); bind(); }));
        s.el.querySelectorAll('[data-dia]').forEach((b) => (b.onclick = () => { if (b.dataset.dia > todayKey()) return toast('Só dá para marcar dias que já chegaram.'); toggleMen(b.dataset.dia); }));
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
