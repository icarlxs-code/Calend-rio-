/* Meu ciclo: menstruação, relação (com/sem proteção), sintomas e previsões (próxima menstruação, ovulação e
   período fértil), como os apps de ciclo. Só aparece para quem se cadastrou como mulher (ou liga nos Ajustes).
   É uma estimativa pelo calendário: NÃO serve como método para evitar gravidez. Só a pessoa vê. */
import { personal, savePersonal, removePersonal } from './personal.js';
import { store } from './store.js';
import { CONFIG } from '../config.js';
import { todayKey, addDays, esc, diffDays } from './utils.js';
import { openSheet, sheetHead, toast, confirmDialog, chooseDialog } from './components.js';
import { icon } from './icons.js';
import { sininho, vivo, alive } from './sininho.js';
import { METODOS, metodoDe, semMenstruarOk, pausaDoMetodo, avisosDoMetodo, funil, nomeSinal } from './ciclo-saude.js';

const LS = 'lembra.ciclo.on';
export function cicloLigado() {
  try { const v = localStorage.getItem(`${LS}.${store.user?.uid || 'x'}`); if (v !== null) return v === '1'; } catch { /* ok */ }
  // o dono da plataforma vê o ciclo na própria conta, para acompanhar como está funcionando
  if (CONFIG.adminEmail && (store.user?.email || '').toLowerCase() === CONFIG.adminEmail.toLowerCase()) return true;
  return /mulher/.test(store.profile?.gender || '');
}
export const ligaCiclo = (on) => { try { localStorage.setItem(`${LS}.${store.user?.uid || 'x'}`, on ? '1' : '0'); } catch { /* ok */ } };

export const GRUPOS_S = [
  ['Dor', '#D6336C', { colica: ['Cólica', 'bolt'], colicaforte: ['Cólica muito forte', 'alert'], cabeca: ['Dor de cabeça', 'pulse'], dorrelacao: ['Dor na relação', 'heart'], pelvica: ['Dor pélvica fora da menstruação', 'target'], lombar: ['Dor nas costas', 'user'] }],
  ['Fluxo', '#C2185B', { fluxoleve: ['Leve', 'droplet'], fluxomedio: ['Médio', 'droplet'], fluxoforte: ['Intenso', 'droplet'], coagulos: ['Coágulos', 'dot'], escape: ['Escape fora do período', 'droplet'] }],
  ['Humor', '#E8590C', { humor: ['Irritada / sensível', 'brain'], triste: ['Triste', 'moon'], ansiosa: ['Ansiosa', 'flame'], feliz: ['Bem / feliz', 'sun'] }],
  ['Corpo', '#E8890C', { seios: ['Seios sensíveis', 'heart'], inchaco: ['Inchaço', 'droplet'], acne: ['Acne', 'sparkle'], pelos: ['Pelos em excesso', 'scissors'], queda: ['Queda de cabelo', 'brush'], cansaco: ['Cansaço', 'bed'], nausea: ['Enjoo', 'pill'] }],
  ['Corrimento e região íntima', '#0E8C8A', { corrimento: ['Clara de ovo', 'droplet'], cremoso: ['Branco cremoso', 'droplet'], grumoso: ['Branco tipo nata', 'droplet'], amarelado: ['Amarelo / esverdeado', 'droplet'], odor: ['Cheiro forte', 'alert'], coceira: ['Coceira', 'alert'], ardencia: ['Ardência', 'flame'] }],
  ['Desejo', '#F06292', { libido: ['Libido alta', 'heart2'], libidobaixa: ['Libido baixa', 'heart'] }],
  ['Outros sinais', '#B3261E', { sangrarel: ['Sangrou após a relação', 'droplet'], urina: ['Dor ou ardência ao urinar', 'alert'], febre: ['Febre', 'flame'], nodulo: ['Caroço na mama', 'target'], calor: ['Ondas de calor', 'sun'], aura: ['Enxaqueca com pontos de luz', 'eye'], tontura: ['Tontura / fraqueza', 'refresh'], insonia: ['Insônia', 'moon'], peso: ['Mudança de peso sem motivo', 'scale'] }],
];
export const SINTOMAS = Object.fromEntries(GRUPOS_S.flatMap(([, , o]) => Object.entries(o).map(([k, v]) => [k, v[0]])));
export const metodoCfg = () => { const it = personal.items.find((x) => x.id === 'ciclo-metodo'); return it ? { ...it, id: it.metodo || 'nenhum' } : { id: 'nenhum' }; };
const salvaMetodo = (cfg) => savePersonal({ ...cfg, id: 'ciclo-metodo', kind: 'cicloMetodo' });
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
  const mc = metodoCfg(), pz = pausaDoMetodo(mc, hoje), base0 = { metodo: mc, media, dur };
  const semMen = semMenstruarOk(mc) && !(ultimo && dMen.includes(hoje));
  // com método que pode parar a menstruação (DIU hormonal, implante, trimestral, contínua…): sem "atraso" e sem período fértil
  if (semMen) return { ...base0, semMenstruar: true, ultimo, fase: metodoDe(mc.id).sangra === 'nao' ? metodoDe(mc.id).nome.toLowerCase() : 'sem menstruar (esperado)', menstruando: false, atraso: 0, ciclosMedidos: ciclos.length, irregular: false, prox: null, fertilDe: null, fertilAte: null, ovul: null };
  // pílula com pausa, anel, adesivo: a menstruação vem na pausa; não há ovulação para prever
  if (pz) {
    const menst = dMen.includes(hoje);
    return { ...base0, pausa: pz, ultimo, prox: pz.emPausa ? pz.pausaDe : pz.proxima, diaCiclo: pz.dia, fase: pz.emPausa ? 'semana de pausa' : `dia ${pz.dia} de ${pz.ativo}`, menstruando: menst, atraso: 0, ciclosMedidos: ciclos.length, irregular: false, fertilDe: null, fertilAte: null, ovul: null, pilula: null };
  }
  if (!ultimo) return { ...base0, semDados: true };
  const prox = addDays(ultimo, media);
  const atraso = diffDays(prox, hoje);
  const ovul = addDays(prox, -14);
  const fertilDe = addDays(ovul, -5), fertilAte = addDays(ovul, 1);
  const diaCiclo = diffDays(ultimo, hoje) + 1;
  const menstruando = dMen.includes(hoje) || (diaCiclo <= dur && diaCiclo >= 1 && dMen.includes(addDays(hoje, -1)));
  let fase = 'lútea';
  if (menstruando) fase = 'menstruação'; else if (hoje >= fertilDe && hoje <= fertilAte) fase = hoje === ovul ? 'ovulação (pico fértil)' : 'período fértil'; else if (hoje < fertilDe) fase = 'folicular';
  const pil = regs().find((x) => x.pilula && x.date >= ultimo);
  return { ...base0, pilula: pil ? pil.date : null, ultimo, prox, ovul, fertilDe, fertilAte, diaCiclo, fase, menstruando, atraso: atraso > 0 ? atraso : 0, ciclosMedidos: ciclos.length, irregular: ciclos.length >= 3 && Math.max(...ciclos) - Math.min(...ciclos) > 7 };
}
/** a fase no idioma do funil de sintomas */
const faseFunil = (p, t = todayKey()) => (p.menstruando ? 'menstru' : p.fertilDe && t >= p.fertilDe && t <= p.fertilAte ? 'fertil' : p.prox && diffDays(t, p.prox) >= 0 && diffDays(t, p.prox) <= 7 ? 'pre' : null);
/** o funil com os dias anotados (sintomas e "não tive") */
export function funilDoCiclo(hoje = todayKey()) {
  const p = previsao(hoje);
  const dias = regs().filter((x) => (x.sintomas && x.sintomas.length) || (x.nega && x.nega.length)).map((x) => ({ date: x.date, sintomas: x.sintomas || [], nega: x.nega || [] }));
  return funil(dias, { hoje, fase: faseFunil(p, hoje), metodo: p.metodo?.id || 'nenhum', atraso: p.atraso || 0 });
}
const fmt = (k) => `${Number(k.slice(8))}/${k.slice(5, 7)}`;
const emDias = (k) => { const n = diffDays(todayKey(), k); return n === 0 ? 'hoje' : n === 1 ? 'amanhã' : n > 0 ? `em ${n} dias` : `há ${-n} dias`; };

export function falaDoCiclo() {
  if (!cicloLigado()) return null;
  const p = previsao(), t = todayKey();
  if (p.semDados) return null;
  try { const P = padroes().filter((x) => x.n >= 3); if (P.length && Math.random() < 0.4) return `${P[0].t}: ${P[0].d.split('. ')[0]}. Abre o Meu ciclo que te explico 💗`; } catch { /* ok */ }
  if (p.menstruando && Math.random() < 0.5) return 'Tá menstruada hoje, né? Como tá a cólica? Me conta no Meu ciclo 💗';
  if (p.atraso >= 1 && p.atraso < 3) return `Sua menstruação era pra ter descido ${p.atraso === 1 ? 'ontem' : `há ${p.atraso} dias`}. Já desceu? Se sim, anota pra mim 🌸`;
  if (p.atraso >= 3) return `Sua menstruação está ${p.atraso} dias atrasada pelo que você anotou. Se teve relação sem proteção, um teste de farmácia ajuda a tirar a dúvida 💗`;
  if (p.semMenstruar) return Math.random() < 0.3 ? `Com ${metodoDe(p.metodo.id).nome.toLowerCase()}, ficar sem menstruar é esperado. Se sentir algo diferente, anota no Meu ciclo 💗` : null;
  if (!p.fertilDe) return p.pausa && p.pausa.emPausa ? 'Semana de pausa: a menstruação costuma vir nestes dias 🌸' : null;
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
    <span class="pfin__b"><small>Meu ciclo</small><b>${p.semMenstruar ? esc(metodoDe(p.metodo.id).nome) : p.pausa ? (p.pausa.emPausa ? 'Semana de pausa' : `Dia ${p.pausa.dia} de ${p.pausa.ativo}`) : p.semDados ? 'Comece a acompanhar' : p.atraso ? `Atrasada ${p.atraso} ${p.atraso === 1 ? 'dia' : 'dias'}` : `Dia ${p.diaCiclo} · ${esc(p.fase)}`}</b>
    <span>${p.semMenstruar ? 'Sem menstruar é esperado · anote sintomas' : p.pausa ? `Próxima pausa ${emDias(p.prox)}` : p.semDados ? 'Marque quando a menstruação descer' : `Próxima ${emDias(p.prox)} · fértil ${fmt(p.fertilDe)}–${fmt(p.fertilAte)}`}</span></span>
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
  if (p.semMenstruar || p.pausa) {
    const m = metodoDe(p.metodo.id);
    if (p.semMenstruar && diasMenstru().some((k) => k >= addDays(t, -60))) out.push({ n: 1, ic: 'info', t: 'Sangramento com o seu método', d: `${m.txt} Se o sangramento for forte, vier com dor ou durar mais de 7 dias, consulte.` });
    try { out.push(...padroes()); } catch { /* ok */ }
    return out.sort((a2, b2) => b2.n - a2.n);
  }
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
  try { out.push(...padroes()); } catch { /* ok */ }
  return out.sort((a2, b2) => b2.n - a2.n);
}
const SINT_IC = { colica: 'bolt', humor: 'brain', cabeca: 'pulse', seios: 'heart', inchaco: 'droplet', acne: 'sparkle', cansaco: 'bed', libido: 'heart2', corrimento: 'droplet' };
const FASES = { 'menstruação': ['#E91E63', 'droplet'], folicular: ['#F18D53', 'sprout'], 'período fértil': ['#1E88E5', 'sparkle'], 'ovulação (pico fértil)': ['#1565C0', 'star'], 'lútea': ['#F57C00', 'moon'] };

export function openCiclo() {
  let mes = todayKey().slice(0, 7);
  const html = () => {
    const p = previsao(), t = todayKey(), hojeReg = regs().filter((x) => x.date === t), H = historico(), AL = alertasCiclo();
    const [y, m] = mes.split('-').map(Number), first = new Date(y, m - 1, 1), start = addDays(`${mes}-01`, -first.getDay());
    const cells = Array.from({ length: 42 }, (_, i) => addDays(start, i));
    const men = new Set(diasMenstru()), sexo = new Map(regs().filter((x) => x.sexo).map((x) => [x.date, x.protegido]));
    const prevMen = !p.prox ? new Set() : new Set(Array.from({ length: p.dur }, (_, i) => addDays(p.prox, i)));
    const cls = (k) => [men.has(k) ? 'is-men' : prevMen.has(k) ? 'is-prev' : '', !p.semDados && k >= p.fertilDe && k <= p.fertilAte ? 'is-fert' : '', !p.semDados && k === p.ovul ? 'is-ovu' : '', k === t ? 'is-hoje' : '', k.slice(0, 7) !== mes ? 'is-out' : ''].join(' ');
    const [cor] = FASES[p.fase] || ['#E91E63'];
    const modo = p.semMenstruar ? 'metodo' : p.pausa ? 'pausa' : p.semDados ? 'novo' : 'natural', M = metodoDe(p.metodo?.id);
    const pct = modo === 'pausa' ? p.pausa.dia / (p.pausa.ativo + p.pausa.pausa) : modo === 'natural' ? Math.min(1, p.diaCiclo / p.media) : 0;
    const tileC = (ic, c) => `<span class="fz__tile" style="--c:${c}">${icon(ic, 18)}</span>`;
    const dica = modo === 'metodo' ? `${M.txt} Continue anotando como você está: eu acompanho os sinais com você.` : modo === 'pausa' ? (p.pausa.emPausa ? 'Semana de pausa: a menstruação costuma vir agora. Se não vier, não é motivo de pânico; se esqueceu comprimidos, faça um teste.' : `Dia ${p.pausa.dia} de ${p.pausa.ativo}. A pausa começa ${emDias(p.pausa.pausaDe)}.`) : p.semDados ? 'Marque o 1º dia da sua última menstruação no calendário e eu já começo a prever.'
      : p.atraso ? 'Sua menstruação está atrasada. Se descer, me avisa tocando em “Menstruei hoje”.'
      : p.menstruando ? 'Dias de menstruação: hidrate-se, bolsa de água quente ajuda na cólica 💗'
      : t >= p.fertilDe && t <= p.fertilAte ? 'Você está no período fértil. Se não quer engravidar, use proteção.'
      : diffDays(t, p.prox) <= 0 ? 'Sua menstruação deve descer hoje. Quando descer, toque em “Menstruação”.' : diffDays(t, p.prox) <= 2 ? `Sua menstruação deve descer ${emDias(p.prox)}. Já deixa o absorvente na bolsa.` : `Faltam ${diffDays(t, p.prox)} dias pra próxima menstruação (${fmt(p.prox)}).`;
    const maxC = Math.max(35, ...H.map((h) => h.ciclo || 0));
    const Fase = (f) => esc(f[0].toUpperCase() + f.slice(1));
    const hs = [...new Set(hojeReg.flatMap((x) => x.sintomas || []))].map((k2) => SINTOMAS[k2]).filter(Boolean);
    const rot = modo === 'metodo' ? esc(M.nome) : modo === 'pausa' ? Fase(p.fase) : p.semDados ? 'Sem dados ainda' : p.atraso ? `Atrasada ${p.atraso} ${p.atraso === 1 ? 'dia' : 'dias'}` : Fase(p.fase);
    const kt = (ic, c, lbl, big, foot) => `<div class="l-tile l-tile--2 cz2-k" style="--c:${c}"><span class="l-tile__lab">${icon(ic, 14)} ${lbl}</span><b class="l-tile__big">${big}</b><span class="l-tile__foot">${foot}</span></div>`;
    const data = new Date().toLocaleDateString('pt-BR', { weekday: 'long', day: 'numeric', month: 'long' });
    /* anel grande no centro (2.55.0): quanto falta, a previsão e as 3 informações que importam */
    const faltam = modo === 'natural' && !p.atraso && !p.menstruando ? Math.max(0, diffDays(t, p.prox)) : null;
    const centro = modo === 'metodo' ? `${icon('shield', 30)}<small>${esc(M.sangra === 'nao' ? 'Sem menstruação' : 'Sem menstruar')}<br>é esperado</small>`
      : modo === 'pausa' ? `<small>${p.pausa.emPausa ? 'Semana de pausa' : 'Cartela'}</small><b>${p.pausa.dia}<em>º dia</em></b><small>de ${p.pausa.ativo + p.pausa.pausa}</small>`
        : modo === 'novo' ? `<small>Vamos começar?</small><b>?</b><small>Anote a última<br>menstruação</small>`
          : p.atraso ? `<small>Atrasada</small><b>${p.atraso}<em>${p.atraso === 1 ? 'dia' : 'dias'}</em></b><small>pela previsão</small>`
            : p.menstruando ? `<small>Menstruação</small><b>${p.diaCiclo}<em>º dia</em></b><small>de ~${p.dur} dias</small>`
              : faltam === 0 ? '<small>Sua menstruação</small><b>hoje</b><small>deve descer</small>'
                : `<small>Faltam</small><b>${faltam}<em>${faltam === 1 ? 'dia' : 'dias'}</em></b><small>para sua próxima<br>menstruação</small>`;
    const MES3 = ['jan', 'fev', 'mar', 'abr', 'mai', 'jun', 'jul', 'ago', 'set', 'out', 'nov', 'dez'];
    const dm = (k) => `${String(Number(k.slice(8))).padStart(2, '0')} ${MES3[Number(k.slice(5, 7)) - 1]}`;
    const pill = modo === 'metodo' ? esc(M.nome) : modo === 'pausa' ? `Pausa: ${dm(p.pausa.pausaDe)} a ${dm(p.pausa.pausaAte)}` : modo === 'novo' ? 'Sem previsão ainda' : `Previsão: ${dm(p.prox)}`;
    const FASE_TXT = { 'menstruação': 'Menstruação', folicular: 'Pré-ovulação', 'período fértil': 'Período fértil', 'ovulação (pico fértil)': 'Ovulação', 'lútea': 'Pós-ovulação' };
    const chipsH = modo === 'natural' ? [['Ciclo', `${p.media} dias`], ['Duração', `${p.dur} dias`], ['Fase atual', FASE_TXT[p.fase] || Fase(p.fase)]]
      : modo === 'pausa' ? [['Cartela', `${p.pausa.ativo} + ${p.pausa.pausa}`], ['Pausa', emDias(p.pausa.pausaDe)], ['Fase atual', Fase(p.fase)]]
        : modo === 'metodo' ? [['Método', M.nome.split(' (')[0]], ['Sangramento', M.sangra === 'nao' ? 'não esperado' : 'pode parar'], ['Previsões', 'pelo método']]
          : [['Ciclo', '—'], ['Duração', '—'], ['Fase atual', '—']];
    const P100 = Math.round(Math.max(0.02, Math.min(1, pct)) * 100), ang = (P100 / 100) * 2 * Math.PI - Math.PI / 2;
    const ultMen = inicios().slice(-1)[0] || null;
    return `${sheetHead('')}
    <div class="page page--sheet fz cz v2">
      <div class="sd3-top"><small>${esc(data)} · ${icon('lock', 12)} só você vê</small><h1 class="sd3-top__t">Meu ciclo</h1></div>
      <section class="cz3-hero" style="--g:${cor}">
        <span class="sd3-hero__top cz3-hero__rot"><i></i>${rot}</span>
        <div class="cz3-ring${modo === 'natural' || modo === 'pausa' ? '' : ' is-sem'}">
          <svg viewBox="0 0 220 220" aria-hidden="true"><defs><linearGradient id="cz3g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#FF7AB6"/><stop offset="1" stop-color="${cor}"/></linearGradient></defs>
            <circle class="cz3-ring__bg" cx="110" cy="110" r="96"/>${modo === 'natural' || modo === 'pausa' ? `<circle class="cz3-ring__fg" cx="110" cy="110" r="96" pathLength="100" stroke-dasharray="${P100} 100"/><circle class="cz3-ring__dot" cx="${(110 + 96 * Math.cos(ang)).toFixed(1)}" cy="${(110 + 96 * Math.sin(ang)).toFixed(1)}" r="9"/>` : ''}</svg>
          <div class="cz3-ring__c">${centro}</div>
          <span class="cz3-ring__m">${sininho(p.atraso >= 3 ? 'desconfiado' : 'amor', { size: 64 })}</span>
        </div>
        <span class="cz3-pill">${icon('calendar', 14)} ${pill}</span>
        <div class="cz3-chips">${chipsH.map(([l, v]) => `<div><small>${esc(l)}</small><b>${esc(v)}</b></div>`).join('')}</div>
        ${hs.length ? `<p class="cz3-hoje"><b>Hoje:</b> ${esc(hs.join(' · '))}</p>` : ''}
      </section>
      <h3 class="sd3__h">O que você quer fazer agora?</h3>
      <div class="cz3-grid">
        <button data-reg="men" style="--c:#E91E63"><i>${icon('droplet', 22)}</i><span>Registrar menstruação</span></button>
        <button data-sint="${t}" style="--c:#7A5AF8"><i>${icon('pulse', 22)}</i><span>${hs.length ? 'Ver meus sintomas' : 'Registrar sintomas'}</span></button>
        <button data-reg="pilula" style="--c:#F08C00"><i>${icon('pill', 22)}</i><span>Pílula do dia seguinte</span></button>
        <button data-reg="sexo" style="--c:#D6336C"><i>${icon('heart', 22)}</i><span>Vida sexual</span></button>
        <button data-exames style="--c:#0E8C8A"><i>${icon('flask', 22)}</i><span>Testes e exames</span></button>
        <button data-mais style="--c:#4C8DFF"><i>${icon('dots', 22)}</i><span>Mais opções</span></button>
      </div>
      <button class="cz3-saude" data-saude><span class="cz3-saude__m">${sininho('amor', { size: 58 })}</span><span class="cz3-saude__t"><small>${icon('heart', 12)} Minha saúde</small><b>O que você sente, cruzado com o seu ciclo</b><em>Avisa quando algo não é normal e monta o resumo para a consulta.</em></span>${icon('right', 18)}</button>
      <section class="cz3-ult"><span class="cz3-ult__ic">${icon('calendar', 20)}</span><div><b>Quando foi sua última menstruação?</b><small>${ultMen ? `Última anotada: começou em ${dm(ultMen)}` : 'Anote o dia que começou e eu já começo a prever'}</small></div><button class="btn btn--primary btn--sm" data-reg="men">${ultMen ? 'Atualizar' : 'Anotar'}</button></section>
      <div class="l-bento cz2-bento">
        <button class="l-tile l-tile--2 cz2-met${modo === 'natural' ? '' : ' is-larga'}" data-metodo style="--c:#7A5AF8"><span class="l-tile__lab">${icon('shield', 14)} Método</span><b class="sd3-tile__v">${esc(M.nome)}</b><span class="l-tile__foot">${esc(metodoInfo(p.metodo))}</span></button>
        ${modo !== 'natural' ? '' : `${kt('sparkle', '#1E88E5', 'Fértil', `${Number(p.fertilDe.slice(8))}–${fmt(p.fertilAte)}`, t > p.fertilAte ? 'já passou' : t >= p.fertilDe ? 'agora' : emDias(p.fertilDe))}
        ${kt('star', '#4C8DFF', 'Ovulação', fmt(p.ovul), t > p.ovul ? 'já passou' : emDias(p.ovul))}
        ${kt('droplet', '#E91E63', 'Próxima', fmt(p.prox), `${emDias(p.prox)}${p.ciclosMedidos ? '' : ' (estimado)'}`)}`}
      </div>
${p.semDados && modo === 'novo' ? '' : `      <section class="fz__card fz__dica cz__dica"><div class="fz__dh"><span class="fz__masc">${sininho(p.atraso >= 3 ? 'desconfiado' : 'amor', { size: 64 })}</span><div class="fz__bal"><strong>Dica do Lembra</strong><small>${esc(dica)}</small></div></div></section>`}
      ${secFunil()}
      ${AL.length ? `<section class="fz__card fz__alertas">${AL.map((c) => `<div class="fz__al is-n${c.n}">${icon(c.ic, 18)}<div><b>${esc(c.t)}</b><small>${esc(c.d)}</small></div></div>`).join('')}</section>` : ''}
      <h3 class="sd3__h" data-cal>${icon('calendar', 14)} Calendário</h3>
      <section class="fz__card cz2-cal">
        <div class="cic__nav"><button class="iconbtn" data-m="-1" aria-label="Mês anterior">${icon('left', 18)}</button><strong>${['Janeiro', 'Fevereiro', 'Março', 'Abril', 'Maio', 'Junho', 'Julho', 'Agosto', 'Setembro', 'Outubro', 'Novembro', 'Dezembro'][m - 1]} ${y}</strong><button class="iconbtn" data-m="1" aria-label="Próximo mês">${icon('right', 18)}</button></div>
        <div class="cic__cal"><span>D</span><span>S</span><span>T</span><span>Q</span><span>Q</span><span>S</span><span>S</span>${cells.map((k2) => `<button class="cic__d ${cls(k2)}" data-dia="${k2}">${Number(k2.slice(8))}${sexo.has(k2) ? `<i class="${sexo.get(k2) ? 'p' : 's'}"></i>` : ''}</button>`).join('')}</div>
        <div class="cic__leg"><span><i class="is-men"></i>Menstruação</span><span><i class="is-prev"></i>Prevista</span><span><i class="is-fert"></i>Fértil</span><span><i class="is-ovu"></i>Ovulação</span></div>
        <p class="fhelp">Toque em qualquer dia para ver ou anotar o que aconteceu nele.</p>
      </section>
      <section class="fz__sec" data-cuidados><h3><span>${icon('shield', 16)} Cuidados em dia</span></h3>${cuidados().map((c) => `<button class="fz__row cz__cui" data-cui="${c.k}">${tileC(c.ic, c.atrasado ? '#E8890C' : '#12A150')}<div class="fz__rt"><strong>${esc(c.t)}</strong><small>${c.feito ? `Feito em ${fmt(c.feito)}${c.vence ? ` · próximo ${fmt(c.vence)}` : ''}` : esc(c.d)}</small></div><em class="cz__st ${c.atrasado ? 'is-p' : 'is-ok'}">${c.atrasado ? (c.feito ? 'atrasado' : 'marcar') : 'em dia'}</em></button>`).join('')}</section>
      ${(() => { const R = regs().filter((x) => x.sexo || x.pilula || x.teste).slice(-8).reverse(); return R.length ? `<section class="fz__sec"><h3><span>${icon('list', 16)} Seus registros</span></h3>${R.map((x) => `<div class="fz__row">${tileC(x.pilula ? 'pill' : x.teste ? 'flask' : x.protegido ? 'shield' : 'heart', x.pilula ? '#E8590C' : x.teste ? '#0E8C8A' : x.protegido ? '#12A150' : '#D6336C')}<div class="fz__rt"><strong>${x.pilula ? 'Pílula do dia seguinte' : x.teste ? `Teste de gravidez: ${x.teste === 'pos' ? 'positivo' : 'negativo'}` : `Relação ${x.protegido ? 'com proteção' : 'sem proteção'}`}</strong><small>${fmt(x.date)}${x.sexo && !x.protegido ? (x.dentro ? ' · ejaculação dentro' : x.dentro === false ? ' · não foi dentro' : '') : ''}</small></div><button class="fz__ok" data-apaga="${esc(x.id)}" aria-label="Apagar">${icon('trash', 15)}</button></div>`).join('')}</section>` : ''; })()}
      ${H.length ? `<section class="fz__sec" data-ciclos><h3><span>${icon('chart', 16)} Seus ciclos</span></h3>${H.slice(0, 6).map((h) => `<div class="cz__hi"><span>${fmt(h.ini)}</span><div class="cz__bar"><i class="m" style="width:${(h.dur / maxC) * 100}%"></i><i class="c" style="width:${((h.ciclo || p.media) - h.dur) / maxC * 100}%${h.ciclo ? '' : ';opacity:.35'}"></i></div><b>${h.ciclo ? `${h.ciclo} d` : 'atual'}</b></div>`).join('')}<p class="fhelp">Rosa: dias de menstruação · cinza: resto do ciclo.</p></section>` : ''}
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
        s.el.querySelectorAll('[data-dia]').forEach((b) => (b.onclick = () => { if (b.dataset.dia > todayKey()) return toast('Esse dia ainda não chegou.'); abreDia(b.dataset.dia, re); }));
        s.el.querySelectorAll('[data-cui]').forEach((b) => (b.onclick = () => { const c = CUIDADOS.find((x) => x.k === b.dataset.cui); openSheet({ className: 'sheet--dialog', html: `<div class="dialog"><h3>${esc(c.t)}</h3><p class="fhelp">${esc(c.d)}</p><label class="flabel">Quando você fez?</label><input class="input" type="date" data-dt max="${todayKey()}" value="${todayKey()}"><button class="btn btn--primary btn--block" data-ok>Salvar</button><button class="btn btn--ghost btn--block" data-close>Cancelar</button></div>`, onMount: (d) => { d.el.querySelector('[data-ok]').onclick = () => { marcaCuidado(c.k, d.el.querySelector('[data-dt]').value || todayKey()); d.close(); toast('Anotado ✓ Eu te lembro do próximo.'); re(); }; } }); }));
        const sb = s.el.querySelector('[data-saude]'); if (sb) sb.onclick = () => import('./saude/tela.js').then((m) => m.openSaude()).catch((e) => { console.error(e); toast('Não consegui abrir agora. Tente de novo.'); });
        s.el.querySelectorAll('.cz3-ring__m [data-snh], .cz3-saude__m [data-snh]').forEach((m2) => { alive(); vivo(m2, { gestos: ['pisca', 'sim'], cada: [4, 8] }); });
        const mb = s.el.querySelector('[data-metodo]'); if (mb) mb.onclick = () => abreMetodo(re);
        const vai = (sel) => { const el = s.el.querySelector(sel); if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' }); };
        const ex = s.el.querySelector('[data-exames]'); if (ex) ex.onclick = async () => {
          const v = await chooseDialog({ title: 'Testes e exames', options: [{ label: 'Anotar teste de gravidez', value: 'teste' }, { label: 'Preventivo, mamografia e outros cuidados', value: 'cui' }] });
          if (v === 'teste') registrar('teste', re); else if (v === 'cui') setTimeout(() => vai('[data-cuidados]'), 200);
        };
        const mais = s.el.querySelector('[data-mais]'); if (mais) mais.onclick = async () => {
          const v = await chooseDialog({ title: 'Meu ciclo', options: [{ label: 'Meu método', value: 'metodo' }, { label: 'Minha saúde (sintomas e consulta)', value: 'saude' }, { label: 'Quando procurar o médico', value: 'guia' }, { label: 'Calendário', value: 'cal' }, { label: 'Histórico dos ciclos', value: 'ciclos' }] });
          if (v === 'metodo') abreMetodo(re);
          else if (v === 'saude' || v === 'guia') import('./saude/tela.js').then((m) => (v === 'guia' ? m.openGuia() : m.openSaude())).catch((e) => { console.error(e); toast('Não consegui abrir agora. Tente de novo.'); });
          else if (v === 'cal') setTimeout(() => vai('[data-cal]'), 200);
          else if (v === 'ciclos') setTimeout(() => (s.el.querySelector('[data-ciclos]') ? vai('[data-ciclos]') : toast('Os ciclos aparecem depois da primeira menstruação anotada.')), 200);
        };
        s.el.querySelectorAll('[data-fq]').forEach((b) => (b.onclick = () => {
          const t = todayKey(), k = b.dataset.fq, sim = b.dataset.v === '1', r = regs().find((x) => x.date === t && !x.menstru && !x.sexo && !x.pilula && !x.teste);
          const S = new Set(r?.sintomas || []), N = new Set(r?.nega || []);
          if (sim) { S.add(k); N.delete(k); } else { N.add(k); S.delete(k); }
          savePersonal({ ...(r || { kind: 'ciclo', date: t }), sintomas: [...S], nega: [...N] }); toast('Anotado ✓ Afunilando…'); re();
        }));
        s.el.querySelectorAll('[data-sint]').forEach((b) => (b.onclick = () => abreDia(b.dataset.sint, re)));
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
          if (!prot && p.fertilDe && t >= addDays(p.fertilDe, -2) && t <= addDays(p.fertilAte, 1)) await confirmDialog({ title: 'Anotado — atenção', text: `Hoje está ${t >= p.fertilDe && t <= p.fertilAte ? 'dentro' : 'perto'} do seu período fértil previsto. Se não quer engravidar, procure um serviço de saúde: a pílula do dia seguinte funciona melhor quanto antes (até 72 h). Se a menstruação atrasar, faça um teste.`, ok: 'Entendi' });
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


/* ---------- o método (o app se adapta a quem não menstrua por causa dele) ---------- */
function metodoInfo(cfg) {
  const m = metodoDe(cfg?.id);
  if (m.id === 'nenhum') return 'Toque se usa pílula, DIU, implante, injeção…';
  if (m.diario && cfg.hora) return `Lembrete todo dia às ${cfg.hora.replace(':', 'h')}`;
  if (m.dias && cfg.dose) return `Próxima dose ${emDias(addDays(cfg.dose, m.dias))}`;
  if (m.anos && cfg.colocado) return `Colocado em ${fmt(cfg.colocado)}/${cfg.colocado.slice(2, 4)} · vale ~${m.anos} anos`;
  return m.sangra === 'pode-parar' ? 'Sem menstruar é esperado' : 'Toque para ajustar';
}
function abreMetodo(depois) {
  const cfg = metodoCfg(), grupos = [...new Set(METODOS.map((m) => m.grupo))];
  let sel = cfg.id;
  const campos = () => {
    const m = metodoDe(sel), c = cfg.id === sel ? cfg : {};
    return `<p class="fhelp cz__mtxt">${esc(m.txt)}</p>
      ${m.cartela ? `<label class="flabel">Tipo de cartela</label><select class="input" data-f="cartela">${[['21', '21 comprimidos + 7 dias de pausa'], ['24', '24 + 4 de pausa'], ['28', '28 sem pausa']].map(([v, l]) => `<option value="${v}"${(c.cartela || '21') === v ? ' selected' : ''}>${l}</option>`).join('')}</select>` : ''}
      ${m.cartela || m.ciclo ? `<label class="flabel">${m.id === 'anel' ? 'Dia que colocou o anel atual' : m.id === 'adesivo' ? 'Dia que colocou o 1º adesivo deste ciclo' : 'Dia que começou a cartela atual'}</label><input class="input" type="date" data-f="inicio" max="${todayKey()}" value="${esc(c.inicio || '')}">` : ''}
      ${m.diario ? `<label class="flabel">Horário do lembrete diário</label><input class="input" type="time" data-f="hora" value="${esc(c.hora || '21:00')}"><p class="fhelp">O aviso chega discreto ("seu cuidado diário"), sem dizer o que é.</p>` : ''}
      ${m.dias ? `<label class="flabel">Dia da última dose</label><input class="input" type="date" data-f="dose" max="${todayKey()}" value="${esc(c.dose || '')}">` : ''}
      ${m.anos ? `<label class="flabel">Quando colocou</label><input class="input" type="date" data-f="colocado" max="${todayKey()}" value="${esc(c.colocado || '')}">` : ''}`;
  };
  openSheet({
    className: 'sheet--tall',
    html: `${sheetHead('Seu método', { left: '<button class="btn-text" data-close>Cancelar</button>', right: '<button class="btn btn--primary btn--sm" data-ok>Salvar</button>' })}
      <div class="page page--sheet fz cz">
        <p class="fhelp">Quem usa DIU, implante, injeção ou pílula contínua pode não menstruar — e está tudo bem. Me conta o seu que eu ajusto as previsões e os avisos.</p>
        ${grupos.map((g) => `<h4 class="cz__gh">${esc(g)}</h4><div class="cz__chips">${METODOS.filter((m) => m.grupo === g).map((m) => `<button type="button" class="cz__chip${m.id === sel ? ' is-on' : ''}" style="--c:#7A5AF8" data-mid="${m.id}">${esc(m.nome)}</button>`).join('')}</div>`).join('')}
        <div data-campos>${campos()}</div>
        <p class="fhelp">${icon('lock', 12)} Só você vê. Dúvidas sobre o método? Converse com seu ginecologista.</p>
      </div>`,
    onMount: (a) => {
      a.el.querySelectorAll('[data-mid]').forEach((b) => (b.onclick = () => { sel = b.dataset.mid; a.el.querySelectorAll('[data-mid]').forEach((x) => x.classList.toggle('is-on', x === b)); a.el.querySelector('[data-campos]').innerHTML = campos(); }));
      a.el.querySelector('[data-ok]').onclick = () => {
        const v = { metodo: sel };
        a.el.querySelectorAll('[data-f]').forEach((i) => { if (i.value) v[i.dataset.f] = i.value; });
        salvaMetodo(v); a.close(); toast(semMenstruarOk(sel) ? 'Pronto: sem menstruar não conta mais como atraso.' : 'Pronto ✓'); depois && depois();
      };
    },
  });
}
/* ---------- o funil: o que pode ser, o que já foi descartado e a próxima pergunta ---------- */
function secFunil() {
  const F = funilDoCiclo();
  if (!F.possiveis.length && !F.descartadas.length && !F.alerta) return '';
  const chips = (L) => L.map((k) => `<span class="cz__sg">${esc(nomeSinal(k))}</span>`).join('');
  return `<section class="fz__card cz__fun">
    <div class="cz__funh"><span class="fz__tile" style="--c:#0E8C8A">${icon('stethoscope', 18)}</span><div><b>O que pode ser</b><small>Pelos sinais dos últimos 10 dias (${F.diasAnotados} ${F.diasAnotados === 1 ? 'dia anotado' : 'dias anotados'})</small></div></div>
    ${F.alerta ? `<div class="cz__urg">${icon('alert', 18)}<span>${esc(F.alerta)}</span></div>` : ''}
    ${F.pergunta ? `<div class="cz__q"><span>${esc(F.pergunta.txt)} <small>(hoje)</small></span><div><button data-fq="${F.pergunta.k}" data-v="1">Sim</button><button data-fq="${F.pergunta.k}" data-v="0">Não</button></div></div>` : ''}
    ${F.possiveis.slice(0, 3).map((h, i) => `<details class="cz__hip"${i === 0 ? ' open' : ''}><summary><b>${esc(h.nome)}</b><em>${i === 0 ? 'combina mais' : 'também combina'}</em></summary>
      <p>${esc(h.oq)}</p><div class="cz__sgs">${chips(h.combina)}</div>
      ${h.contraSinais.length ? `<p class="fhelp">Fala contra: ${h.contraSinais.map(nomeSinal).join(', ')}.</p>` : ''}
      <p class="cz__faz">${icon('right', 13)} ${esc(h.faz)}</p></details>`).join('')}
    ${F.descartadas.length ? `<details class="cz__desc"><summary>${F.descartadas.length} ${F.descartadas.length === 1 ? 'possibilidade descartada' : 'possibilidades descartadas'}</summary>${F.descartadas.map((d) => `<p><s>${esc(d.nome)}</s> · ${esc(d.motivo)}</p>`).join('')}</details>` : ''}
    <p class="fhelp">Não é diagnóstico: é para você chegar na consulta sabendo o que contar. Na dúvida, procure um ginecologista ou a unidade de saúde.</p>
  </section>`;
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
          const q = previsao(), fert = !!q.fertilDe && d >= addDays(q.fertilDe, -2) && d <= addDays(q.fertilAte, 1);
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

/* ---------- um dia: tudo em um lugar só (menstruação, fluxo, sintomas) ---------- */
export function abreDia(dia, depois) {
  const t = todayKey();
  const html = () => {
    const R = regs().filter((x) => x.date === dia), men = R.some((x) => x.menstru), sel = new Set(R.flatMap((x) => x.sintomas || []));
    const outros = R.filter((x) => x.sexo || x.pilula || x.teste);
    return `${sheetHead(dia === t ? 'Hoje' : fmtLongo(dia), { right: '<button class="btn btn--primary btn--sm" data-close>Pronto</button>' })}
    <div class="page page--sheet fz cz">
      <button class="cz__men${men ? ' is-on' : ''}" data-men>${icon('droplet', 22)}<span><b>${men ? 'Menstruada neste dia' : 'Menstruou neste dia?'}</b><small>${men ? 'Toque para desmarcar' : 'Toque para marcar'}</small></span><i>${men ? icon('check', 18) : ''}</i></button>
      ${GRUPOS_S.map(([g, cor, o]) => `<h4 class="cz__gh">${esc(g)}</h4><div class="cz__chips">${Object.entries(o).map(([k, [l, ic]]) => `<button type="button" class="cz__chip${sel.has(k) ? ' is-on' : ''}" style="--c:${cor}" data-k="${k}">${icon(ic, 15)}${esc(l)}</button>`).join('')}</div>`).join('')}
      ${outros.length ? `<h4 class="cz__gh">Também neste dia</h4>${outros.map((x) => `<p class="fhelp">• ${x.pilula ? 'Pílula do dia seguinte' : x.teste ? `Teste ${x.teste === 'pos' ? 'positivo' : 'negativo'}` : `Relação ${x.protegido ? 'com' : 'sem'} proteção`}</p>`).join('')}` : ''}
      <p class="fhelp">Pode marcar quantos quiser. Tudo fica salvo na hora e só você vê.</p>
    </div>`;
  };
  openSheet({
    className: 'sheet--tall', html: html(),
    onClose: () => depois && depois(),
    onMount: (s) => {
      const bind = () => {
        s.el.querySelector('[data-men]').onclick = () => { const r = regs().find((x) => x.date === dia && x.menstru); if (r) removePersonal(r.id); else savePersonal({ kind: 'ciclo', date: dia, menstru: true }); s.set(html()); bind(); };
        s.el.querySelectorAll('[data-k]').forEach((b) => (b.onclick = () => {
          const r = regs().find((x) => x.date === dia && !x.menstru && !x.sexo && !x.pilula && !x.teste), k = b.dataset.k;
          const set = new Set(r?.sintomas || []); set.has(k) ? set.delete(k) : set.add(k);
          if (k.startsWith('fluxo')) ['fluxoleve', 'fluxomedio', 'fluxoforte'].filter((f) => f !== k).forEach((f) => set.delete(f));
          const nega = (r?.nega || []).filter((x) => x !== k);
          if (r && !set.size && !nega.length) removePersonal(r.id); else savePersonal({ ...(r || { kind: 'ciclo', date: dia }), sintomas: [...set], nega });
          b.classList.toggle('is-on', set.has(k)); if (k.startsWith('fluxo')) { s.set(html()); bind(); }
        }));
      };
      bind();
    },
  });
}
const fmtLongo = (k) => { const d = new Date(`${k}T12:00`); return `${['Dom', 'Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb'][d.getDay()]}, ${d.getDate()}/${String(d.getMonth() + 1).padStart(2, '0')}`; };

/* ---------- padrões ao longo dos ciclos: sinais para conversar com o médico (nunca diagnóstico) ---------- */
export function padroes() {
  const R = regs(), H = historico(), out = [], conta = (k, desde = addDays(todayKey(), -120)) => new Set(R.filter((x) => x.date >= desde && (x.sintomas || []).includes(k)).map((x) => x.date.slice(0, 7))).size;
  const ciclos = H.map((h) => h.ciclo).filter(Boolean), longos = ciclos.filter((c) => c > 35).length, irreg = ciclos.length >= 3 && Math.max(...ciclos) - Math.min(...ciclos) > 7;
  // endometriose: cólica muito forte em vários ciclos + dor na relação ou dor pélvica fora da menstruação
  if (conta('colicaforte') >= 2 && (conta('dorrelacao') || conta('pelvica'))) out.push({ n: 3, ic: 'stethoscope', t: 'Vale falar com um ginecologista', d: 'Cólica muito forte em vários meses junto com dor na relação ou dor pélvica fora da menstruação pode ter várias causas, entre elas endometriose. Não é normal sentir tanta dor: anote e leve esse histórico na consulta.' });
  else if (conta('colicaforte') >= 3) out.push({ n: 2, ic: 'stethoscope', t: 'Cólica forte todo mês', d: 'Cólica que atrapalha sua rotina todo mês merece avaliação. Um ginecologista pode investigar e indicar tratamento.' });
  // SOP: ciclos longos/irregulares + sinais de hormônio (acne, pelos, queda de cabelo)
  const horm = ['acne', 'pelos', 'queda'].filter((k) => conta(k)).length;
  if ((longos >= 2 || irreg) && horm >= 1) out.push({ n: 3, ic: 'stethoscope', t: 'Ciclos irregulares com sinais hormonais', d: `Ciclos ${longos >= 2 ? 'longos' : 'irregulares'} junto com ${['acne', 'pelos', 'queda'].filter((k) => conta(k)).map((k) => SINTOMAS[k].toLowerCase()).join(', ')} podem ter relação com alterações hormonais, como ovários policísticos (SOP). Só exames confirmam: procure um ginecologista ou endocrinologista.` });
  // fluxo intenso / longo / coágulos
  if (conta('fluxoforte') >= 2 && (conta('coagulos') || H.some((h) => h.dur > 7))) out.push({ n: 3, ic: 'droplet', t: 'Fluxo muito intenso', d: 'Fluxo intenso com coágulos ou mais de 7 dias, em vários ciclos, pode causar anemia e ter causas como miomas. Se sente cansaço, tontura ou troca o absorvente toda hora, procure um médico.' });
  if (conta('escape') >= 2) out.push({ n: 2, ic: 'droplet', t: 'Escapes fora do período', d: 'Sangramento fora da menstruação em mais de um mês deve ser avaliado (pode ser hormonal, do anticoncepcional ou outras causas).' });
  if (conta('odor')) out.push({ n: 2, ic: 'alert', t: 'Corrimento com cheiro forte', d: 'Costuma ser uma infecção comum e fácil de tratar (como vaginose). Veja o “O que pode ser” acima. Procure um ginecologista ou a unidade de saúde.' });
  // TPM forte: humor ruim nos dias antes da menstruação em vários ciclos
  const ini = inicios(), tpm = ini.filter((k) => R.some((x) => x.date >= addDays(k, -7) && x.date < k && (x.sintomas || []).some((s2) => ['humor', 'triste', 'ansiosa'].includes(s2)))).length;
  if (tpm >= 2) out.push({ n: 1, ic: 'brain', t: 'Padrão de TPM', d: `Em ${tpm} ciclos seu humor mudou na semana antes da menstruação. É comum! Atividade física, sono e menos sal e açúcar ajudam. Se atrapalha muito sua vida, existe tratamento.` });
  // sinais que pedem atenção logo (uma vez já basta)
  const rec = (k, d = 30) => R.some((x) => x.date >= addDays(todayKey(), -d) && (x.sintomas || []).includes(k));
  if (rec('nodulo', 60)) out.push({ n: 3, ic: 'stethoscope', t: 'Caroço na mama', d: 'A maioria dos caroços não é câncer, mas todo caroço novo precisa ser examinado. Marque uma consulta (ginecologista ou mastologista) o quanto antes.' });
  if (rec('sangrarel', 60)) out.push({ n: 3, ic: 'stethoscope', t: 'Sangramento depois da relação', d: 'Pode ser algo simples (ressecamento, inflamação no colo do útero), mas precisa ser avaliado, principalmente se repetir. Faça também o preventivo (Papanicolau) se estiver atrasado.' });
  if (rec('urina', 7) && rec('febre', 7)) out.push({ n: 3, ic: 'alert', t: 'Ardência ao urinar com febre', d: 'Pode ser infecção urinária subindo para os rins. Procure atendimento hoje.' });
  else if (rec('urina', 7)) out.push({ n: 2, ic: 'alert', t: 'Ardência ao urinar', d: 'Costuma ser infecção urinária, que tem tratamento simples. Beba bastante água e procure a unidade de saúde se não passar em 1–2 dias ou se tiver febre.' });
  if (rec('aura', 60)) out.push({ n: 2, ic: 'eye', t: 'Enxaqueca com aura', d: 'Quem tem enxaqueca com pontos de luz ou visão embaçada antes da dor NÃO deve usar pílula com estrogênio sem avaliação médica (aumenta o risco de AVC). Conte isso ao seu médico.' });
  if ((conta('fluxoforte') >= 2 || H.some((h) => h.dur > 7)) && (conta('cansaco') || conta('tontura'))) out.push({ n: 3, ic: 'droplet', t: 'Sinais de possível anemia', d: 'Fluxo intenso junto com cansaço ou tontura pode indicar anemia (falta de ferro). Um exame de sangue simples (hemograma) confirma.' });
  if (conta('queda') && conta('cansaco') && conta('peso')) out.push({ n: 2, ic: 'stethoscope', t: 'Queda de cabelo, cansaço e mudança de peso', d: 'Juntos, esses sinais podem ter a ver com a tireoide. Vale pedir exames (TSH e T4) ao médico.' });
  const idade = (() => { const b = store.profile?.birth; if (!b) return null; const d = new Date(b); return Math.floor((Date.now() - d) / 31557600000); })();
  if (idade && idade >= 40 && (conta('calor') || conta('insonia')) && (irreg || longos)) out.push({ n: 1, ic: 'sun', t: 'Pode ser a transição para a menopausa', d: 'Ciclos irregulares com ondas de calor ou insônia depois dos 40 são comuns no climatério. Existe tratamento para aliviar: converse com seu ginecologista.' });
  if (conta('triste') >= 3 && conta('libidobaixa')) out.push({ n: 2, ic: 'brain', t: 'Tristeza frequente', d: 'Você marcou tristeza em vários meses. Se está pesando no dia a dia, conversar com um psicólogo ou médico ajuda muito. Se precisar falar agora, ligue 188 (CVV, grátis, 24 h).' });
  if (conta('cremoso') >= 2 && conta('odor')) out.push({ n: 2, ic: 'alert', t: 'Corrimento que volta', d: 'Corrimento com coceira ou cheiro que se repete pode ser candidíase ou vaginose de repetição. Tem tratamento: procure o ginecologista.' });
  const ult = diasMenstru().slice(-1)[0];
  if (ult && diffDays(ult, todayKey()) > 90 && !R.some((x) => x.teste === 'pos') && !semMenstruarOk(metodoCfg())) out.push({ n: 3, ic: 'stethoscope', t: 'Mais de 3 meses sem menstruar', d: 'Faça um teste de gravidez e procure um médico: ficar 3 meses sem menstruar (sem estar grávida ou usando hormônio) precisa ser investigado.' });
  return out;
}
/* notificações do ciclo (vão junto com os outros lembretes do Pessoal) */
personal.extraAvisosCiclo = (now = Date.now()) => {
  if (!cicloLigado()) return [];
  const p = previsao(), t = todayKey(), out = [], at = (k, h) => new Date(`${k}T${h}:00`).getTime(), url = './#/p/hoje';
  { const c = cuidados().filter((x) => x.atrasado && x.feito); const d = `${t.slice(0, 8)}10`; if (c.length && d >= t) out.push({ at: at(d, '10:00'), title: '🩺 Cuidado atrasado', body: `${c[0].t}: já passou do prazo. Que tal marcar esse mês?`, id: `cic-cui-${d}`, tag: 'ciclo', url }); }
  try { const F = funilDoCiclo(t); if (F.possiveis.length) out.push({ at: at(t, '19:30'), title: '💗 E hoje, como você está?', body: 'Me conta os sinais de hoje: eu vou afunilando o que pode ser.', id: `cic-funil-${t}`, tag: 'ciclo', url }); } catch { /* ok */ }
  for (const a of avisosDoMetodo(p.metodo, t)) out.push({ at: at(a.dia, a.hora), title: a.titulo, body: a.texto, id: `cic-${a.id}`, tag: 'ciclo', url });
  if (p.semMenstruar && !p.menstruando) return out.filter((a) => a.at > now - 60e3);
  if (p.semDados || p.pausa) return out.filter((a) => a.at > now - 60e3);
  const add = (k, h, title, body, id) => out.push({ at: at(k, h), title, body, id: `cic-${id}-${k}`, tag: 'ciclo', url });
  add(addDays(p.prox, -2), '19:00', '🌸 Sua menstruação deve descer em 2 dias', 'Já deixa o absorvente na bolsa 😉', 'pre2');
  add(p.prox, '20:00', '🌸 Hoje era o dia previsto', 'Desceu? Toque e anote pra eu acertar as próximas previsões 💗', 'd0');
  for (const n of [2, 5]) add(addDays(p.prox, n), '20:00', `🌸 Atraso de ${n} dias`, n >= 5 ? 'Ainda não desceu? Se teve relação sem proteção, um teste de farmácia tira a dúvida.' : 'A menstruação ainda não desceu? Anote quando vier 💗', `atr${n}`);
  add(addDays(p.fertilDe, -1), '19:00', '🌸 Período fértil começa amanhã', 'Vai até ' + fmt(p.fertilAte) + '. Se não quer engravidar, use proteção.', 'fert');
  if (p.menstruando) add(t, '18:00', '💗 Como você está hoje?', 'Cólica, fluxo, humor… anota rapidinho que eu acompanho com você.', 'checkin');
  return out.filter((a) => a.at > now - 60e3);
};

/* ---------- cuidados preventivos (Ministério da Saúde / Febrasgo, simplificado) ---------- */
const CUIDADOS = [
  { k: 'gineco', t: 'Consulta ginecológica', cada: 12, ic: 'stethoscope', d: 'Uma vez por ano, mesmo sem sintomas.' },
  { k: 'preventivo', t: 'Preventivo (Papanicolau)', cada: 36, de: 25, ate: 64, ic: 'microscope', d: 'Dos 25 aos 64 anos: os 2 primeiros com 1 ano de intervalo, depois a cada 3 anos se vierem normais.' },
  { k: 'mamografia', t: 'Mamografia', cada: 24, de: 50, ate: 69, ic: 'target', d: 'Dos 50 aos 69 anos, a cada 2 anos. Antes disso, se tiver histórico na família, converse com o médico.' },
  { k: 'sangue', t: 'Exame de sangue (hemograma)', cada: 12, ic: 'blooddrop', d: 'Ajuda a ver anemia, principalmente se o fluxo é intenso.' },
  { k: 'hpv', t: 'Vacina contra HPV', cada: 0, ate: 45, ic: 'syringe', d: 'Protege contra o vírus que causa a maioria dos cânceres de colo do útero. Pergunte na unidade de saúde se você pode tomar.' },
];
export function cuidados() {
  const reg = personal.items.find((x) => x.id === 'ciclo-cuidados')?.feitos || {};
  const idade = (() => { const b = store.profile?.birth; return b ? Math.floor((Date.now() - new Date(b)) / 31557600000) : null; })();
  return CUIDADOS.filter((c) => idade == null || ((!c.de || idade >= c.de - 2) && (!c.ate || idade <= c.ate))).map((c) => {
    const f = reg[c.k]; const vence = f && c.cada ? addDays(f, Math.round(c.cada * 30.4)) : null;
    return { ...c, feito: f || null, vence, atrasado: !f || (vence && vence < todayKey()) };
  });
}
export function marcaCuidado(k, data) { const it = personal.items.find((x) => x.id === 'ciclo-cuidados'); savePersonal({ id: 'ciclo-cuidados', kind: 'cuidados', feitos: { ...(it?.feitos || {}), [k]: data } }); }
