/* Meu ciclo: menstruação, relação (com/sem proteção), sintomas e previsões (próxima menstruação, ovulação e
   período fértil), como os apps de ciclo. Só aparece para quem se cadastrou como mulher (ou liga nos Ajustes).
   É uma estimativa pelo calendário: NÃO serve como método para evitar gravidez. Só a pessoa vê. */
import { trancado, protege } from './cadeado.js';
import { personal, savePersonal, removePersonal } from './personal.js';
import { store } from './store.js';
import { CONFIG } from '../config.js';
import { todayKey, addDays, esc, diffDays } from './utils.js';
import { openSheet, sheetHead, toast, confirmDialog, chooseDialog } from './components.js';
import { capa } from './secoes.js';
import { icon } from './icons.js';
import { sininho, vivo, alive } from './sininho.js';
import { METODOS, metodoDe, semMenstruarOk, pausaDoMetodo, avisosDoMetodo, anosDoMetodo, orientaEsquecimento, nomeSinal } from './ciclo-saude.js';
import { estatCiclo, textoConfianca, acertaFins } from './ciclo-calc.js';
import { chance, chancePorDia, diasOvulacao, chanceComHormonio, diasMenstruacao, faixa, fatorMetodo, nivel, pct, prazoPilula, quandoTestar, FATOR } from './ciclo-chance.js';
import { cartaoChance, grafDias, lerDia, grafDescer, encontro, cem, regua, tabMudou, entre, dm as dmV, diaSem } from './ciclo-visual.js';
import { resumoPilulas, linhaPilula, textoPadrao, nomeEfeito } from './pilula-calc.js';
import { cartaoPilulas, escalaPilulas, anoPilulas, numeroPilulas, frasePilulas, linhaHtml, efeitosHtml, metodosHtml, cenaPilula, ligaCena } from './pilula-visual.js';
import { dosesDoDia, marca as marcaDose, ehAnticoncepcional } from './remedios-calc.js';
import { perguntas, conselhoEvolucao, lerTexto, INCOMODA } from './ciclo-conversa.js';
import { estado as estadoSaude } from './saude/dados.js';
import { quadro } from './saude/quadro.js';
import { momento } from './momento.js';
import { semCiclo } from './nativo.js';

const LS = 'lembra.ciclo.on';
export function cicloLigado() {
  if (semCiclo()) return false;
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
/* pílula diária: "tomei hoje" e esquecimentos (2.58.7) — fica separado do método para não se perder ao trocar o horário */
export const pilulaLog = () => { const it = personal.items.find((x) => x.id === 'ciclo-pilula'); return { tomadas: it?.tomadas || [], esquecimentos: it?.esquecimentos || [] }; };
const salvaPilula = (l) => savePersonal({ id: 'ciclo-pilula', kind: 'cicloPilula', tomadas: [...new Set(l.tomadas)].sort().slice(-120), esquecimentos: l.esquecimentos.slice(-60) });
function marcaTomada(d) { const l = pilulaLog(); l.tomadas.push(d); l.esquecimentos = l.esquecimentos.filter((e) => e.date !== d); salvaPilula(l); }
/** a pílula diária já é lembrada pelo Meu ciclo? (método de pílula com horário) — Meus remédios usa para não avisar 2 vezes */
export const pilulaComLembrete = () => { const m = metodoCfg(); return metodoDe(m.id)?.diario && m.hora ? m : null; };
/** marcou "tomei" na pílula em Meus remédios: o Meu ciclo fica sabendo (e vice-versa pela lista de tomadas) */
export const marcaPilulaTomada = (d, sim = true) => { const l = pilulaLog(); if (sim) { if (!l.tomadas.includes(d)) marcaTomada(d); } else if (l.tomadas.includes(d)) { l.tomadas = l.tomadas.filter((x) => x !== d); salvaPilula(l); } };
async function marcaEsqueci(d, p) {
  const M = metodoDe(p.metodo?.id), mini = M.id === 'minipilula';
  const v = await chooseDialog({ title: mini ? 'Quanto atrasou?' : 'Quantas esqueceu?', options: mini
    ? [{ label: 'Menos de 3 h do horário', value: 'leve' }, { label: 'Mais de 3 h (ou não tomei)', value: 'grave' }]
    : [{ label: 'Só 1 (menos de 48 h desde a última)', value: 'leve' }, { label: '2 ou mais seguidas', value: 'grave' }] });
  if (!v) return false;
  const seguidas = v === 'grave' && !mini ? 2 : 1, atrasoH = mini ? (v === 'grave' ? 24 : 2) : (v === 'grave' ? 48 : 24);
  const restam = p.pausa && !p.pausa.emPausa ? p.pausa.ativo - p.pausa.dia : null;
  const o = orientaEsquecimento(M.id, { atrasoH, seguidas, restamNaCartela: restam });
  const l = pilulaLog(); l.esquecimentos = l.esquecimentos.filter((e) => e.date !== d); l.esquecimentos.push({ date: d, seguidas, atrasoH, grave: !!o?.grave }); l.tomadas = l.tomadas.filter((x) => x !== d); salvaPilula(l);
  if (o) await confirmDialog({ title: o.grave ? 'Esqueceu: o que fazer' : 'Tudo bem, dá para resolver', html: `<ol>${o.passos.map((x) => `<li>${esc(x)}</li>`).join('')}</ol><p class="fhelp">Confira também a bula da sua pílula: algumas marcas têm regras próprias. Na dúvida, fale com a farmácia ou o posto de saúde. Fonte: NHS (serviço de saúde do Reino Unido). Não é diagnóstico.</p>`, ok: 'Entendi', cancel: 'Fechar' });
  return true;
}
/* abre a Minha saúde; se o pedaço do app não carregar (versão nova publicada), recarrega o app uma vez */
function abreSaude(v) {
  import('./saude/tela.js').then((m) => (v === 'guia' ? m.openGuia() : m.openSaude())).catch((e) => {
    console.error('abrir saúde', e);
    const carga = /dynamically imported|Importing a module|Failed to fetch|Load failed/i.test(String(e && e.message));
    if (carga && !sessionStorage.getItem('saude-reload')) { try { sessionStorage.setItem('saude-reload', '1'); } catch { /* sem storage */ } location.reload(); return; }
    toast('Não consegui abrir agora. Tente de novo.');
  });
}
const regs = () => personal.items.filter((x) => x.kind === 'ciclo').sort((a, b) => (a.date < b.date ? -1 : 1));
export const registrosCiclo = () => regs();
const diasMenstru = () => [...new Set(regs().filter((x) => x.menstru).map((x) => x.date))].sort();

/* inícios: dia de menstruação sem menstruação no dia anterior */
function inicios() { const d = diasMenstru(), s = new Set(d); return d.filter((k) => !s.has(addDays(k, -1))); }
export const iniciosCiclo = () => inicios();
/* dias em que ela disse "parou hoje" (o último dia da menstruação) */
const diasFim = () => new Set(regs().filter((x) => x.menstru && x.fim).map((x) => x.date));
export function estatisticaCiclo(hoje = todayKey()) { return estatCiclo({ diasMen: diasMenstru(), fins: diasFim(), hoje }); }
export function previsao(hoje = todayKey()) {
  // as contas ficam em ciclo-calc.js: média ponderada dos ciclos (sem os fora da curva), duração só de menstruação
  // que terminou de verdade, faixa de confiança e período fértil pelo ciclo mais curto e o mais longo
  const E = estatCiclo({ diasMen: diasMenstru(), fins: diasFim(), hoje, pilulas: regs().filter((x) => x.pilula).map((x) => x.date) });
  const ini = E.periodos.map((x) => x.ini), ciclos = E.ciclos, media = E.media, dur = E.dur;
  const dMen = diasMenstru();
  const ultimo = ini[ini.length - 1] || null;
  const mc = metodoCfg(), pz = pausaDoMetodo(mc, hoje), base0 = { metodo: mc, media, dur, estat: E, aberto: E.aberto, fimPrev: E.fimPrev || null, confianca: E.confianca };
  // teste positivo depois da última menstruação: não há atraso nem próxima data para prever
  const ut = regs().filter((x) => x.teste && x.date <= hoje && (!ultimo || x.date >= ultimo)).slice(-1)[0];
  if (ut?.teste === 'pos') return { ...base0, metodo: { id: 'gestante' }, gravida: ut.date, semMenstruar: true, ultimo, fase: 'grávida', menstruando: false, atraso: 0, ciclosMedidos: ciclos.length, irregular: false, prox: null, fertilDe: null, fertilAte: null, ovul: null };
  const semMen = semMenstruarOk(mc) && !(ultimo && dMen.includes(hoje));
  // com método que pode parar a menstruação (DIU hormonal, implante, trimestral, contínua…): sem "atraso" e sem período fértil
  if (semMen) return { ...base0, semMenstruar: true, ultimo, fase: metodoDe(mc.id).sangra === 'nao' ? metodoDe(mc.id).nome.toLowerCase() : 'sem menstruar (esperado)', menstruando: !!E.aberto, atraso: 0, ciclosMedidos: ciclos.length, irregular: false, prox: null, fertilDe: null, fertilAte: null, ovul: null };
  // pílula com pausa, anel, adesivo: a menstruação vem na pausa; não há ovulação para prever
  if (pz) {
    const menst = dMen.includes(hoje) || !!E.aberto;
    return { ...base0, pausa: pz, ultimo, prox: pz.emPausa ? pz.pausaDe : pz.proxima, diaCiclo: pz.dia, fase: pz.emPausa ? 'semana de pausa' : `dia ${pz.dia} de ${pz.ativo}`, menstruando: menst, atraso: 0, ciclosMedidos: ciclos.length, irregular: false, fertilDe: null, fertilAte: null, ovul: null, pilula: null };
  }
  if (!ultimo) return { ...base0, semDados: true };
  const prox = E.prox;
  const atraso = diffDays(E.proxAte && (E.pilula || E.confianca !== 'estimativa') ? E.proxAte : prox, hoje) > 0 ? diffDays(prox, hoje) : 0;
  // ciclo menor que 21 dias: não dá para prever ovulação pelo calendário com segurança (melhor não mostrar do que mostrar errado)
  const curto = media < 21, semFert = curto || !!E.pilula;
  const ovul = semFert ? null : E.ovul, fertilDe = semFert ? null : E.fertilDe, fertilAte = semFert ? null : E.fertilAte;
  const diaCiclo = diffDays(ultimo, hoje) + 1;
  // menstruando: marcou hoje, ou começou e ainda não disse que parou (até o fim previsto + 2 dias de folga)
  const menstruando = dMen.includes(hoje) || (!!E.aberto && diffDays(E.aberto.ini, hoje) <= dur + 1);
  let fase = semFert ? 'entre menstruações' : 'lútea';
  if (menstruando) fase = 'menstruação'; else if (semFert) { /* sem fértil previsto */ } else if (hoje >= fertilDe && hoje <= fertilAte) fase = hoje === ovul ? 'ovulação (pico fértil)' : 'período fértil'; else if (hoje < fertilDe) fase = 'folicular';
  return { ...base0, proxDe: E.proxDe, proxAte: E.proxAte, pilula: E.pilula || null, ultimo, prox, ovul, fertilDe, fertilAte, diaCiclo, fase, menstruando, atraso: atraso > 0 ? atraso : 0, ciclosMedidos: ciclos.length, curto, irregular: ciclos.length >= 3 && Math.max(...ciclos) - Math.min(...ciclos) > 7 };
}
/* ---------- a chance de gravidez, ligada ao que ela anotou (a conta fica em ciclo-chance.js) ---------- */
const objetivo = () => personal.items.find((x) => x.id === 'ciclo-objetivo')?.v || 'evitar';
const salvaObjetivo = (v) => savePersonal({ id: 'ciclo-objetivo', kind: 'cicloObjetivo', v });
/** o ciclo que contém o dia: começo, próxima (prevista ou a que já veio), pílulas e sinais dele */
export function contextoCiclo(dia, hoje = todayKey()) {
  const E = estatCiclo({ diasMen: diasMenstru(), fins: diasFim(), hoje, pilulas: regs().filter((x) => x.pilula).map((x) => x.date) }), I = inicios();
  const i = I.filter((k) => k <= dia).length - 1, ini = I[i] || null, fimCiclo = I[i + 1] || null, no = (x) => (!ini || x.date >= ini) && (!fimCiclo || x.date < fimCiclo);
  return { ini, fimCiclo, prox: fimCiclo || (ini ? addDays(ini, E.media) : null), dp: E.dp, fMetodo: fatorMetodo(metodoCfg().id),
    pilulas: regs().filter((x) => x.pilula && no(x)).map((x) => ({ date: x.date, tipo: x.tipo || 'lng' })), claras: regs().filter((x) => (x.sintomas || []).includes('corrimento') && no(x)).map((x) => x.date) };
}
const nomeM = (m) => { const n = m.nome.split(' (')[0]; return /^DIU/.test(n) ? n : n[0].toLowerCase() + n.slice(1); };
const comoFoi = (x) => (x.protegido ? 'com camisinha' : x.dentro === false ? 'sem proteção, ejaculou fora' : x.dentro ? 'sem proteção, ejaculou dentro' : 'sem proteção');
/** tudo o que a tela, o assistente e os avisos precisam saber sobre a chance de gravidez agora */
export function gravidez(hoje = todayKey()) {
  const p = previsao(hoje), m = metodoDe(p.metodo?.id), f = fatorMetodo(m.id), C = contextoCiclo(hoje, hoje), desde = C.ini || addDays(hoje, -60);
  const R = regs().filter((x) => x.date >= desde && x.date <= hoje), testes = R.filter((x) => x.teste), pos = testes.filter((x) => x.teste === 'pos').slice(-1)[0];
  if (pos && testes[testes.length - 1].teste === 'pos') return { modo: 'positivo', date: pos.date, atos: [] };
  if (m.sangra === 'nao') return { modo: 'nao', atos: [] };
  if (f === null) return { modo: 'semconta', atos: [], txt: m.id === 'amamentando' ? 'Amamentando, o corpo pode ovular antes da primeira menstruação, então não dá para calcular pelo calendário. Dá para engravidar mesmo sem menstruar: converse com o seu médico sobre um método.' : `Com ${nomeM(m)}, não dá para calcular: nem todos protegem contra gravidez. Confirme com o seu médico.` };
  const atos = R.filter((x) => x.sexo), hormonio = !!(p.semMenstruar || p.pausa || m.diario || ['anel', 'adesivo', 'inj-mensal'].includes(m.id)), eficaz = f < 1;
  const neg = testes.filter((x) => x.teste === 'neg').slice(-1)[0] || null;
  let G;
  if (hormonio) {
    const L = R.filter((x) => x.sexo && x.date >= addDays(hoje, -30)), esq = m.diario ? pilulaLog().esquecimentos.filter((e) => e.grave) : [];
    const esqueceu = L.some((a) => esq.some((e) => e.date >= addDays(a.date, -7) && e.date <= addDays(a.date, 5)));
    G = { ...chanceComHormonio({ atos: L, fMetodo: f, esqueceu }), modo: 'hormonio', hojeP: null };
    G.base = G.p;
  } else if (!C.ini) return { modo: 'semdados', atos, txt: 'Para calcular, eu preciso saber quando foi a sua última menstruação. Anote o primeiro dia dela e a conta aparece aqui.' };
  else if (diffDays(C.prox, hoje) > 30) return { modo: 'velho', atos, txt: `A última menstruação anotada foi em ${dmV(C.ini)}, faz tempo demais para calcular. Se desceu depois disso, anote. Se não desceu, faça um teste de gravidez e procure um médico.` };
  else G = { ...chance(C, atos, { hoje, testes }), modo: 'conta', hojeP: chancePorDia(C, hoje, hoje)[0].p };
  G = { ...G, C, prev: p, neg, eficaz, metodo: m, objetivo: objetivo(), pilula: C.pilulas[C.pilulas.length - 1] || null };
  if (Math.abs(G.p - G.base) > 0.01) { G.de = null; G.ate = null; }
  if (!G.atos.length) return G;
  // a relação que mais pesa, e onde ela caiu em relação à ovulação
  const A = G.atos.reduce((a, b) => (b.p >= a.p ? b : a)), risco = G.atos.filter((a) => !a.protegido), ult = risco[risco.length - 1] || G.atos[G.atos.length - 1];
  G.maior = A;
  const partes = [];
  if (hormonio) partes.push(G.esqueceu ? 'Você anotou pílula esquecida perto da relação, então a conta é como se estivesse sem o método.' : `Com ${nomeM(m)} em dia, a chance é muito pequena.`);
  else {
    const ov = G.ovs.reduce((a, b) => (b.p > a.p ? b : a)).k, d = diffDays(A.date, ov); G.ov = ov; G.rel = d;
    const q = G.atos.length > 1 ? `A relação que mais pesa foi em ${dmV(A.date)}` : `A relação foi em ${dmV(A.date)}`;
    partes.push(d > 6 ? `${q}, antes do período fértil.` : d > 0 ? `${q}, ${d} ${d === 1 ? 'dia' : 'dias'} antes da ovulação prevista: dentro do período fértil.` : d === 0 ? `${q}, no dia da ovulação prevista: o pico do período fértil.` : `${q}, ${-d} ${d === -1 ? 'dia' : 'dias'} depois da ovulação prevista: ${d < -2 ? 'o período fértil já tinha passado.' : 'o período fértil estava acabando.'}`);
  }
  if (eficaz && !hormonio) partes.push(`O método (${nomeM(m)}) já entrou na conta.`);
  if (A.protegido) partes.push('A camisinha reduz a chance em cerca de 13 vezes.'); else if (A.dentro === false) partes.push('Ejacular fora reduz cerca de 8 vezes, mas não zera.');
  if (G.pilula && G.atos.some((a) => a.date <= G.pilula.date)) partes.push('A pílula do dia seguinte já entrou na conta.');
  if (G.pilula && risco.some((a) => a.date > G.pilula.date)) partes.push('Atenção: a pílula do dia seguinte não protege as relações que vieram depois dela.');
  if (neg && !hormonio) partes.push(`O teste negativo de ${dmV(neg.date)} também conta.`);
  if (!hormonio && p.atraso > 0) partes.push(`A menstruação está ${p.atraso} ${p.atraso === 1 ? 'dia' : 'dias'} atrasada, e isso aumenta a chance.`);
  G.frase = partes.join(' ');
  // o que fazer agora
  const pz = prazoPilula(ult.date, hoje), coberta = C.pilulas.some((x) => x.date >= ult.date);
  G.prazo = pz; G.teste = quandoTestar(ult.date, hormonio ? null : C.prox); G.ultRisco = ult;
  G.daTempo = !!risco.length && !coberta && pz.upa && (!eficaz || G.esqueceu) && G.objetivo !== 'quero' && !p.menstruando;
  if (G.daTempo) G.agora = { ic: 'clock', t: G.p < 0.02 && !hormonio ? `A chance já é bem baixa pelo calendário. Se quiser reduzir ainda mais, a pílula do dia seguinte age até ${dmV(pz.lng ? pz.lngAte : pz.upaAte)}${pz.lng ? ` (levonorgestrel) ou ${dmV(pz.upaAte)} (ulipristal)` : ' (só a de ulipristal)'}.` : pz.lng ? `Se não quer engravidar, ainda dá tempo da pílula do dia seguinte: até ${dmV(pz.lngAte)} a de levonorgestrel, até ${dmV(pz.upaAte)} a de ulipristal. Quanto antes, melhor.` : `Se não quer engravidar, a de levonorgestrel já perdeu força. A de ulipristal ainda age até ${dmV(pz.upaAte)}: procure uma farmácia ou unidade de saúde hoje.` };
  else if (G.p >= 0.01 && hoje >= G.teste.cedo && !(neg && neg.date >= G.teste.cedo)) G.agora = { ic: 'flask', t: 'Já dá para fazer o teste de farmácia. De manhã ele acerta mais.' };
  else if (G.p >= 0.01) G.agora = { ic: 'flask', t: neg && neg.date >= G.teste.cedo && hoje < G.teste.certeza ? `Se não descer, repita o teste em ${dmV(G.teste.certeza)}.` : hoje < G.teste.cedo ? `Teste de farmácia: a partir de ${dmV(G.teste.cedo)}. Antes disso ele pode dar negativo errado.` : 'Se continuar sem descer, procure uma unidade de saúde.' };
  return G;
}
const HORMONAL = new Set(['combinada', 'continua', 'minipilula', 'hormonal-sem', 'anel', 'adesivo', 'inj-mensal', 'inj-tri', 'implante', 'siu']);
/** a pílula do dia seguinte cruzada com tudo: ciclo, relações, sintomas, remédios e método (a conta fica em pilula-calc.js) */
export function pilulasDela(hoje = todayKey()) {
  const E = estatisticaCiclo(hoje), p = previsao(hoje), M = metodoDe(p.metodo?.id), R = regs();
  return resumoPilulas({ hoje, pilulas: R.filter((x) => x.pilula), periodos: E.periodos, media: E.media || 28, sexo: R.filter((x) => x.sexo),
    sintomas: R.filter((x) => (x.sintomas || []).length).map((x) => ({ date: x.date, s: x.sintomas })),
    remedios: [...personal.items.filter((x) => x.kind === 'remedio' && !x.pausado && x.nome).map((x) => `${x.nome}|${x.info?.principio || ''}`), ...R.filter((x) => x.date >= addDays(hoje, -28)).flatMap((x) => x.tomou || [])],
    metodo: { id: M.id, hormonal: HORMONAL.has(M.id) }, prox: p.pilula ? { de: p.proxDe, ate: p.proxAte } : null });
}
/** o assistente anota: devolve o id do registro (ou null se aquele dia já tinha) */
export function anotaPilula(date, tipo = 'lng') { return regs().some((x) => x.pilula && x.date === date) ? null : savePersonal({ kind: 'ciclo', date, pilula: true, tipo })?.id; }
/** a próxima menstruação como faixa: { L: [{k,p}], de, ate, pico } */
export function quandoDesce(hoje = todayKey(), p = previsao(hoje)) {
  if (!p.prox || p.pausa || p.semMenstruar) return null;
  const C = contextoCiclo(hoje, hoje), L = diasMenstruacao({ prox: p.prox, dp: p.estat?.dp, pilula: !!p.pilula, tipo: C.pilulas[C.pilulas.length - 1]?.tipo, hoje: p.menstruando ? null : hoje }), F = faixa(L);
  // com a pílula do dia seguinte, a faixa é a mesma em todo lugar: 1 semana para cada lado
  return F ? { L, ...F, ...(p.pilula && p.proxAte >= hoje ? { de: p.proxDe < hoje && !p.menstruando ? hoje : p.proxDe, ate: p.proxAte } : {}) } : null;
}
/** a resposta do assistente para "qual a chance de eu engravidar?" */
export function textoChance(hoje = todayKey()) {
  const G = gravidez(hoje);
  if (G.modo === 'positivo') return `Você anotou um teste positivo em ${dmV(G.date)}. Procure a unidade de saúde para começar o pré-natal.`;
  if (G.txt) return G.txt;
  if (G.modo === 'nao') return 'Com o que está no seu método, não há chance para calcular.';
  const fim = ' É uma estimativa, não serve para evitar gravidez. A conta completa está em Meu ciclo.';
  if (!G.atos.length) return `Você não anotou relação neste ciclo.${G.hojeP == null ? '' : ` Hoje, uma relação sem proteção teria cerca de ${pct(G.hojeP)} de chance.`}${fim}`;
  return `Pelo que você anotou, a chance de gravidez agora é de ${G.p < 0.01 ? '' : 'cerca de '}${pct(G.p)}. ${G.frase}${G.agora ? ` ${G.agora.t}` : ''}${fim}`;
}
/** a fase no idioma do funil de sintomas */
const faseFunil = (p, t = todayKey()) => (p.menstruando ? 'menstru' : p.fertilDe && t >= p.fertilDe && t <= p.fertilAte ? 'fertil' : p.prox && diffDays(t, p.prox) >= 0 && diffDays(t, p.prox) <= 7 ? 'pre' : null);
/** o quadro evolutivo: Meu ciclo + Minha saúde numa linha do tempo só, com o funil sobre todos os dias juntos */
export function quadroDeHoje(hoje = todayKey()) {
  const p = previsao(hoje);
  return quadro(estadoSaude().registros, { hoje, fase: faseFunil(p, hoje), metodo: p.metodo?.id || 'nenhum', atraso: p.atraso || 0 });
}
/** o funil (mesmo formato de antes), agora sobre o quadro inteiro */
export function funilDoCiclo(hoje = todayKey()) {
  const Q = quadroDeHoje(hoje);
  return { ...Q.funil, quadro: Q };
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
  if (p.pilula) return `Depois da pílula do dia seguinte, a menstruação pode vir entre ${fmt(p.proxDe)} e ${fmt(p.proxAte)}. É normal 💗`;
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
    <span class="pfin__ic">${icon('lbCiclo', 20)}</span>
    <span class="pfin__b"><small>Meu ciclo</small><b>${p.semMenstruar ? esc(metodoDe(p.metodo.id).nome) : p.pausa ? (p.pausa.emPausa ? 'Semana de pausa' : `Dia ${p.pausa.dia} de ${p.pausa.ativo}`) : p.semDados ? 'Comece a acompanhar' : p.aberto && p.menstruando ? `Menstruação · ${p.diaCiclo}º dia` : p.atraso ? `Atrasada ${p.atraso} ${p.atraso === 1 ? 'dia' : 'dias'}` : `Dia ${p.diaCiclo} · ${esc({ folicular: 'antes do fértil', 'lútea': 'depois do fértil' }[p.fase] || p.fase)}`}</b>
    <span>${p.semMenstruar ? 'Sem menstruar é esperado · anote sintomas' : p.pausa ? `Próxima pausa ${emDias(p.prox)}` : p.semDados ? 'Marque quando a menstruação descer' : p.aberto && p.menstruando ? (p.fimPrev && p.fimPrev < todayKey() ? 'Já parou? Toque e me conta' : `Deve parar ${p.fimPrev ? emDias(p.fimPrev) : 'em breve'} · toque quando parar`) : `${p.pilula ? `Pode vir de ${fmt(p.proxDe)} a ${fmt(p.proxAte)}` : `Próxima ${emDias(p.prox)}`}${p.fertilDe ? ` · fértil ${fmt(p.fertilDe)}–${fmt(p.fertilAte)}` : ''}`}</span></span>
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
  { // sangrou 2 vezes em menos de 20 dias: pergunta se foi menstruação ou escape (muda a previsão)
    const I = inicios(), ok = new Set(personal.items.find((x) => x.id === 'ciclo-confirma')?.ks || []);
    for (let i = 1; i < I.length; i++) {
      const g = diffDays(I[i - 1], I[i]);
      if (g < 20 && I[i] >= addDays(t, -90) && !ok.has(I[i])) out.push({ n: 3, ic: 'droplet', t: `Sangrou 2 vezes em ${g} dias`, d: `Desceu em ${fmt(I[i - 1])} e de novo em ${fmt(I[i])}. Foi menstruação mesmo ou só um escape (pouquinho, borra)? Isso muda as suas previsões.`, acoes: [['men', I[i], 'Foi menstruação'], ['esc', I[i], 'Foi escape']] });
    }
  }
  if (p.curto) out.push({ n: 2, ic: 'info', t: 'Seus ciclos estão curtos', d: `Em média ${p.media} dias entre uma menstruação e outra. Com ciclo assim, não dá para prever o período fértil pelo calendário. Se continuar, vale conversar com o ginecologista.` });
  if (p.pilula) out.push({ n: 2, cartao: true, ic: 'pill', t: 'Tomou pílula do dia seguinte', d: `Em ${fmt(p.pilula)}. A próxima menstruação pode vir até 1 semana antes ou depois de ${fmt(p.prox)}, e esse ciclo fica fora da média. Se passar de ${fmt(p.proxAte)}, faça um teste.` });
  { const tp = regs().filter((x) => x.teste).slice(-1)[0]; if (tp && tp.teste === 'pos') out.push({ n: 3, ic: 'heart', t: 'Teste positivo', d: `Em ${fmt(tp.date)}. As previsões de menstruação não valem durante a gravidez. Procure o pré-natal na unidade de saúde.` }); }
  if (p.atraso >= 5 && !p.pilula) out.push({ n: 3, ic: 'alert', t: `Atrasada ${p.atraso} dias`, d: 'Se teve relação sem proteção, faça um teste de farmácia (mais confiável a partir do 1º dia de atraso). Estresse, viagem e mudança de rotina também atrasam.' });
  else if (p.atraso >= 1) out.push({ n: 2, ic: 'clock', t: `Atraso de ${p.atraso} ${p.atraso === 1 ? 'dia' : 'dias'}`, d: 'Pequenos atrasos são comuns. Se descer, toque em “Menstruei hoje”.' });
  const curtos = H.filter((h) => h.ciclo && h.ciclo < 21).length, longos = H.filter((h) => h.ciclo && h.ciclo > 35).length;
  if (curtos && !p.curto) out.push({ n: 2, ic: 'info', t: 'Ciclo curto', d: `${curtos} ${curtos === 1 ? 'ciclo teve' : 'ciclos tiveram'} menos de 21 dias. Se for frequente, vale comentar com o ginecologista.` });
  if (longos) out.push({ n: 2, ic: 'info', t: 'Ciclo longo', d: `${longos} ${longos === 1 ? 'ciclo passou' : 'ciclos passaram'} de 35 dias. Se for frequente, vale comentar com o ginecologista.` });
  if (H.some((h) => h.dur > 7)) out.push({ n: 2, ic: 'droplet', t: 'Menstruação longa', d: 'Teve menstruação com mais de 7 dias. Se acontecer de novo ou vier muito forte, procure orientação médica.' });
  if (p.irregular) out.push({ n: 1, ic: 'chart', t: 'Ciclos irregulares', d: 'A duração varia mais de 7 dias entre um ciclo e outro, então as previsões ficam menos precisas.' });
  const sexoFert = regs().filter((x) => x.sexo && !x.protegido && x.dentro !== false && x.date >= addDays(t, -10) && x.date >= p.fertilDe && x.date <= p.fertilAte);
  if (sexoFert.length) out.push({ n: 3, cartao: true, ic: 'heart', t: 'Relação sem proteção no período fértil', d: 'Se não quer engravidar: tome a pílula do dia seguinte o quanto antes. A de levonorgestrel age melhor em até 72 h (3 dias); a de ulipristal funciona até 120 h (5 dias). Nos dois casos, quanto antes melhor. Se a menstruação atrasar mais de 1 semana, faça um teste.' });
  if (regs().filter((x) => x.menstru).length && diffDays(diasMenstru().slice(-1)[0], t) > 60) out.push({ n: 1, ic: 'edit', t: 'Faz tempo que não anota', d: 'A última menstruação anotada foi há mais de 2 meses. Anote as recentes para as previsões voltarem a ficar certas.' });
  try { out.push(...padroes()); } catch { /* ok */ }
  return out.sort((a2, b2) => b2.n - a2.n);
}
const SINT_IC = { colica: 'bolt', humor: 'brain', cabeca: 'pulse', seios: 'heart', inchaco: 'droplet', acne: 'sparkle', cansaco: 'bed', libido: 'heart2', corrimento: 'droplet' };
const FASES = { 'menstruação': ['#E91E63', 'droplet'], folicular: ['#F18D53', 'sprout'], 'período fértil': ['#1E88E5', 'sparkle'], 'ovulação (pico fértil)': ['#1565C0', 'star'], 'lútea': ['#F57C00', 'moon'] };

export function openCiclo() {
  if (semCiclo()) return;
  if (trancado()) return void protege(openCiclo); // cadeado (opcional)
  try { const pa = previsao(); if (pa.atraso >= 3) setTimeout(() => momento('ciclo-atrasada', { umaVezPorDia: true, titulo: `Sua menstruação está ${pa.atraso} dias atrasada` }), 700); } catch { /* sem dados */ }
  let mes = todayKey().slice(0, 7), diaG = todayKey(), dadosG = [];
  const html = () => {
    const p = previsao(), t = todayKey(), hojeReg = regs().filter((x) => x.date === t), H = historico(), AL = alertasCiclo().filter((a) => !a.cartao); // pílula e relação de risco: já estão no cartão da chance
    let G = { modo: 'nao', atos: [] }, QD = null; try { G = gravidez(t); QD = quandoDesce(t, p); } catch (e) { console.error('chance', e); }
    const [y, m] = mes.split('-').map(Number), first = new Date(y, m - 1, 1), start = addDays(`${mes}-01`, -first.getDay());
    const cells = Array.from({ length: 42 }, (_, i) => addDays(start, i));
    const PL = pilulasDela(), pils7 = new Set(PL.P.map((x) => x.date)); const men = new Set(diasMenstru()), sexo = new Map(regs().filter((x) => x.sexo).map((x) => [x.date, x.protegido]));
    const prevMen = !p.prox ? new Set() : new Set(Array.from({ length: p.dur }, (_, i) => addDays(p.prox, i)));
    const cls = (k) => [men.has(k) ? 'is-men' : prevMen.has(k) ? 'is-prev' : '', !p.semDados && k >= p.fertilDe && k <= p.fertilAte ? 'is-fert' : '', !p.semDados && k === p.ovul ? 'is-ovu' : '', k === t ? 'is-hoje' : '', k.slice(0, 7) !== mes ? 'is-out' : ''].join(' ');
    const [cor] = FASES[p.fase] || ['#E91E63'];
    const modo = p.semMenstruar ? 'metodo' : p.pausa ? 'pausa' : p.semDados ? 'novo' : 'natural', M = metodoDe(p.metodo?.id);
    const andou = modo === 'pausa' ? p.pausa.dia / (p.pausa.ativo + p.pausa.pausa) : modo === 'natural' ? Math.min(1, p.diaCiclo / p.media) : 0;
    const tileC = (ic, c) => `<span class="fz__tile" style="--c:${c}">${icon(ic, 18)}</span>`;
    const dica = modo === 'metodo' ? `${M.txt} Continue anotando como você está: eu acompanho os sinais com você.` : modo === 'pausa' ? (p.pausa.emPausa ? 'Semana de pausa: a menstruação costuma vir agora. Se não vier, não é motivo de pânico; se esqueceu comprimidos, faça um teste.' : `Dia ${p.pausa.dia} de ${p.pausa.ativo}. A pausa começa ${emDias(p.pausa.pausaDe)}.`) : p.semDados ? 'Marque o 1º dia da sua última menstruação no calendário e eu já começo a prever.'
      : p.atraso ? 'Sua menstruação está atrasada. Se descer, me avisa tocando em “Menstruei hoje”.'
      : p.menstruando ? 'Dias de menstruação: hidrate-se, bolsa de água quente ajuda na cólica 💗'
      : p.pilula ? `Você tomou a pílula do dia seguinte em ${dmV(p.pilula)}. Por causa dela, a menstruação pode vir até 1 semana antes ou depois. Se não descer até ${dmV(p.proxAte)}, faça um teste.`
      : t >= p.fertilDe && t <= p.fertilAte ? 'Você está no período fértil. Se não quer engravidar, use proteção.'
      : diffDays(t, p.prox) <= 0 ? 'Sua menstruação deve descer hoje. Quando descer, toque em “Menstruação”.' : diffDays(t, p.prox) <= 2 ? `Sua menstruação deve descer ${emDias(p.prox)}. Já deixa o absorvente na bolsa.` : `Faltam ${diffDays(t, p.prox)} dias pra próxima menstruação (${fmt(p.prox)}).`;
    const maxC = Math.max(35, ...H.map((h) => h.ciclo || 0));
    const FASE_ROT = { folicular: 'Antes do período fértil', 'lútea': 'Depois do período fértil', 'ovulação (pico fértil)': 'Dia da ovulação' };
    const Fase = (f) => esc(FASE_ROT[f] || f[0].toUpperCase() + f.slice(1));
    const hs = [...new Set(hojeReg.flatMap((x) => x.sintomas || []))].map((k2) => SINTOMAS[k2]).filter(Boolean);
    const rot = modo === 'metodo' ? esc(M.nome) : modo === 'pausa' ? (p.pausa.emPausa ? 'Semana de pausa' : 'Comprimidos ativos') : p.semDados ? 'Sem dados ainda' : p.atraso ? `Atrasada ${p.atraso} ${p.atraso === 1 ? 'dia' : 'dias'}` : p.pilula && !p.menstruando ? 'A data pode mudar' : Fase(p.fase);
    const kt = (ic, c, lbl, big, foot) => `<div class="l-tile l-tile--2 cz2-k" style="--c:${c}"><span class="l-tile__lab">${icon(ic, 14)} ${lbl}</span><b class="l-tile__big">${big}</b><span class="l-tile__foot">${foot}</span></div>`;
    /* anel grande no centro (2.55.0): quanto falta, a previsão e as 3 informações que importam */
    const faltam = modo === 'natural' && !p.atraso && !p.menstruando ? Math.max(0, diffDays(t, p.prox)) : null;
    const centro = modo === 'metodo' ? `${icon('shield', 30)}<small>${esc(M.sangra === 'nao' ? 'Sem menstruação' : 'Sem menstruar')}<br>é esperado</small>`
      : modo === 'pausa' ? `<small>${p.pausa.emPausa ? 'Semana de pausa' : 'Cartela'}</small><b>${p.pausa.dia}<em>º dia</em></b><small>de ${p.pausa.ativo + p.pausa.pausa}</small>`
        : modo === 'novo' ? `<small>Vamos começar?</small><b>?</b><small>Anote a última<br>menstruação</small>`
          : p.atraso ? `<small>Atrasada</small><b>${p.atraso}<em>${p.atraso === 1 ? 'dia' : 'dias'}</em></b><small>pela previsão</small>`
            : p.menstruando ? `<small>Menstruação</small><b>${p.diaCiclo}<em>º dia</em></b><small>de ~${p.dur} dias</small>`
              : p.pilula ? `<small>Pode descer de</small><b class="cz4-c__t cz4-c__f">${entre(p.proxDe, p.proxAte).replace(/^(\d+ \w+) a /, '$1<br>a ')}</b><small>por causa da pílula</small>`
              : faltam === 0 ? '<small>Sua menstruação</small><b>hoje</b><small>deve descer</small>'
                : `<small>Faltam</small><b>${faltam}<em>${faltam === 1 ? 'dia' : 'dias'}</em></b><small>para sua próxima<br>menstruação</small>`;
    const MES3 = ['jan', 'fev', 'mar', 'abr', 'mai', 'jun', 'jul', 'ago', 'set', 'out', 'nov', 'dez'];
    const dm = (k) => `${String(Number(k.slice(8))).padStart(2, '0')} ${MES3[Number(k.slice(5, 7)) - 1]}`;
    const pill = modo === 'metodo' ? esc(M.nome) : modo === 'pausa' ? `Pausa: ${dm(p.pausa.pausaDe)} a ${dm(p.pausa.pausaAte)}` : modo === 'novo' ? 'Sem previsão ainda' : p.aberto && p.fimPrev ? `Deve parar: ${dm(p.fimPrev)}` : p.pilula ? `Previsão: ${entre(p.proxDe, p.proxAte)}` : QD && p.confianca !== 'alta' && !p.atraso ? `Previsão: ${entre(QD.de, QD.ate)}` : `Previsão: ${dm(p.prox)}`;
    const FASE_TXT = { 'menstruação': 'Menstruação', folicular: 'Pré-fértil', 'período fértil': 'Fértil', 'ovulação (pico fértil)': 'Ovulação', 'lútea': 'Pós-fértil' };
    const chipsH = modo === 'natural' ? [['Ciclo', `${p.media} dias`], p.estat?.durUlt ? ['A última durou', `${p.estat.durUlt} ${p.estat.durUlt === 1 ? 'dia' : 'dias'}`] : ['Duração', `${p.dur} dias`], ['Fase atual', FASE_TXT[p.fase] || (p.pilula ? 'Incerta' : Fase(p.fase))]]
      : modo === 'pausa' ? [['Cartela', `${p.pausa.ativo} + ${p.pausa.pausa}`], ['Pausa', p.pausa.emPausa ? 'agora' : emDias(p.pausa.pausaDe)], ['Nova cartela', dm(addDays(p.pausa.pausaAte, 1))]]
        : modo === 'metodo' ? [['Método', M.nome.split(' (')[0]], ['Sangramento', M.sangra === 'nao' ? 'não esperado' : 'pode parar'], ['Previsões', 'pelo método']]
          : [['Ciclo', '—'], ['Duração', '—'], ['Fase atual', '—']];
    const P100 = Math.round(Math.max(0.02, Math.min(1, andou)) * 100), ang = (P100 / 100) * 2 * Math.PI - Math.PI / 2;
    const ultMen = inicios().slice(-1)[0] || null;
    /* anel por fases (2.56.0): cada fase do ciclo é um arco; o ponto branco é hoje */
    const R = 96, arco = (L, a, b, cls) => { const g = Math.min(0.9, L / 40); const len = b - a + 1 - g; return len <= 0 ? '' : `<circle class="cz4-arc ${cls}" cx="110" cy="110" r="${R}" pathLength="${L}" stroke-dasharray="${len.toFixed(2)} ${L}" stroke-dashoffset="${(-(a - 1) - g / 2).toFixed(2)}"/>`; };
    const marca = (L, d, extra = '') => { const an = ((Math.min(d, L) - 0.5) / L) * 2 * Math.PI - Math.PI / 2; return `<circle class="cz4-dot ${extra}" cx="${(110 + R * Math.cos(an)).toFixed(1)}" cy="${(110 + R * Math.sin(an)).toFixed(1)}" r="${extra ? 5 : 10}"/>`; };
    let arcos = '';
    if (modo === 'natural' && p.diaCiclo && p.media && !p.fertilDe) {
      const L = Math.max(p.media, p.diaCiclo), dur = Math.max(1, Math.min(p.dur || 5, L));
      arcos = arco(L, 1, dur, 'is-men') + (dur < L ? arco(L, dur + 1, L, 'is-fol') : '') + marca(L, p.diaCiclo);
    } else if (modo === 'natural' && p.diaCiclo && p.media) {
      const L = Math.max(p.media, p.diaCiclo), cs = addDays(t, -(p.diaCiclo - 1)), dia = (k) => diffDays(cs, k) + 1;
      const dur = Math.max(1, Math.min(p.dur || 5, L)), f0 = Math.max(dur + 1, Math.min(L, dia(p.fertilDe))), f1 = Math.max(f0, Math.min(L, dia(p.fertilAte))), ov = dia(p.ovul);
      arcos = arco(L, 1, dur, 'is-men') + (f0 > dur + 1 ? arco(L, dur + 1, f0 - 1, 'is-fol') : '') + arco(L, f0, f1, 'is-fert') + (f1 < L ? arco(L, f1 + 1, L, 'is-lut') : '') + (ov >= 1 && ov <= L ? marca(L, ov, 'is-ovu') : '') + marca(L, p.diaCiclo);
    } else if (modo === 'pausa') {
      const L = p.pausa.ativo + p.pausa.pausa;
      arcos = arco(L, 1, p.pausa.ativo, 'is-ativo') + arco(L, p.pausa.ativo + 1, L, 'is-men') + marca(L, p.pausa.dia);
    }
    const semana = modo === 'natural' ? Array.from({ length: 7 }, (_, i) => addDays(t, i - 3)) : [];
    const SEM3 = ['dom', 'seg', 'ter', 'qua', 'qui', 'sex', 'sáb'];
    const proxRows = modo === 'natural' && !p.fertilDe ? [['droplet', '#E91E63', 'Próxima menstruação', p.pilula ? 'por causa da pílula' : `${emDias(p.prox)} · seus ciclos são curtos`, p.pilula ? entre(p.proxDe, p.proxAte) : dm(p.prox)]] : modo === 'natural' ? [
      ['droplet', '#E91E63', 'Próxima menstruação', `${emDias(p.prox)}${p.ciclosMedidos ? '' : ' · estimado'}`, dm(p.prox)],
      ['sparkle', '#1E88E5', 'Período fértil', t > p.fertilAte ? 'já passou' : t >= p.fertilDe ? 'agora' : emDias(p.fertilDe), `${Number(p.fertilDe.slice(8))} a ${dm(p.fertilAte)}`],
      ['star', '#1565C0', 'Ovulação', t > p.ovul ? 'já passou' : emDias(p.ovul), dm(p.ovul)],
    ] : [];
    if (modo === 'natural' && p.estat) if (!QD) proxRows.push(['target', p.confianca === 'alta' ? '#12A150' : p.confianca === 'baixa' ? '#E8890C' : '#7A5AF8', 'Precisão da previsão', textoConfianca(p.estat), { alta: 'Alta', media: 'Média', baixa: 'Baixa', estimativa: 'Aprendendo' }[p.confianca]]);
    if (modo === 'natural' && p.estat?.durUlt) proxRows.push(['droplet', '#C2185B', 'Quanto dura', p.estat.durUlt === p.dur ? 'igual às outras' : `a última durou ${p.estat.durUlt}`, `${p.dur} ${p.dur === 1 ? 'dia' : 'dias'}`]);
    // o ciclo dia a dia (uma barra por dia) e a faixa da próxima menstruação
    let grafico = '';
    if (G.modo === 'conta') {
      const C = G.C, fim = [addDays(C.ini, Math.max(p.media, 21) - 1), t].sort()[1], atos = new Set(G.atos.map((a) => a.date)), pils = new Set(C.pilulas.map((x) => x.date));
      const D = chancePorDia(C, addDays(fim, -59) > C.ini ? addDays(fim, -59) : C.ini, fim).map((d) => ({ ...d, n: diffDays(C.ini, d.k) + 1, men: men.has(d.k), prev: prevMen.has(d.k), hoje: d.k === t, ato: atos.has(d.k), pil: pils.has(d.k), ovul: d.k === p.ovul }));
      dadosG = D;
      grafico = `<section class="cg"><h3 class="cg__h">${icon('chart', 16)} Seu ciclo dia a dia</h3><p class="cg__s">Quanto mais alta a barra, maior a chance de engravidar naquele dia. Toque num dia.</p>${grafDias(D, { sel: D.some((d) => d.k === diaG) ? diaG : t })}</section>`;
    }
    const descer = QD && !p.menstruando ? `<section class="cg cg--d"><h3 class="cg__h">${icon('droplet', 16)} Quando ela deve descer</h3><div class="cg__n is-d"><b>${entre(QD.de, QD.ate)}</b></div><p class="cg__s">${p.atraso ? `Já passou do dia previsto (${dmV(p.prox)}). Dos dias que faltam, o mais provável é ${dmV(QD.pico)}.` : `Dia mais provável: <b>${diaSem(QD.pico)}, ${dmV(QD.pico)}</b>.`}${p.pilula ? ' A faixa está larga por causa da pílula do dia seguinte.' : ''}</p>${grafDescer(QD.L, QD, t)}<p class="cg__s is-f">${esc(textoConfianca(p.estat))}</p></section>` : '';
    let perg = false; try { const q0 = conversaHoje()[0]; perg = !!q0 && q0.tipo !== 'prev'; /* exame de rotina pode esperar: fica mais embaixo */ } catch { /* ok */ }
    const CU = cuidados(), cuOk = CU.filter((c) => !c.atrasado).length;
    return `${sheetHead('')}
    <div class="page page--sheet fz cz v2">
      ${capa('ciclo', '')}
      <div class="sd3-top"><small>${icon('lock', 12)} só você vê</small><h1 class="sd3-top__t">Meu <span>ciclo</span></h1></div>
      ${perg ? cardConversa() : ''}
      <section class="cz3-hero cz4-hero" style="--g:${cor}">
        <div class="cz4-hero__top"><span class="sd3-hero__top cz3-hero__rot"><i></i>${rot}</span>${modo === 'natural' && p.diaCiclo ? `<span class="cz4-dia">Dia ${p.diaCiclo} do ciclo</span>` : ''}</div>
        <div class="cz3-ring cz4-ring${arcos ? '' : ' is-sem'}">
          <svg viewBox="0 0 220 220" aria-hidden="true"><circle class="cz4-track" cx="110" cy="110" r="96"/>${arcos}</svg>
          <div class="cz3-ring__c">${modo === 'novo' ? `${icon('droplet', 30)}<small>Ainda sem</small><b class="cz4-c__t">previsão</b>` : centro}</div>
          <span class="cz3-ring__m">${sininho(p.atraso >= 3 ? 'desconfiado' : 'amor', { size: 56 })}</span>
        </div>
        ${modo === 'novo' ? `<button class="cz4-cta" data-reg="men">${icon('plus', 18)} Anotar menstruação</button>` : `<div class="cz4-pills"><span class="cz3-pill">${icon('calendar', 14)} ${pill}</span>${ultMen && modo === 'natural' ? `<button class="cz3-pill cz4-pill--b" data-reg="men">Última: ${dm(ultMen)} ${icon('edit', 13)}</button>` : ''}</div>`}
        ${arcos && modo === 'natural' ? `<div class="cz4-leg"><span><i class="is-men"></i>Menstruação</span>${p.fertilDe ? '<span><i class="is-fert"></i>Fértil</span><span><i class="is-ovu"></i>Ovulação</span>' : ''}<span><i class="is-hoje"></i>Hoje</span></div>` : ''}
        ${modo === 'novo' ? '' : `<div class="cz3-chips">${chipsH.map(([l, v]) => `<div><small>${esc(l)}</small><b>${esc(v)}</b></div>`).join('')}</div>`}
        <p class="cz3-hoje">${hs.length ? `<b>Hoje:</b> ${esc(hs.join(' · '))}` : esc(dica)}</p>
      </section>
      ${semana.length ? `<div class="cz4-sem">${semana.map((k) => `<button class="cz4-sem__d ${cls(k)}" data-dia="${k}"${k > t ? ' disabled' : ''}><small>${k === t ? 'hoje' : SEM3[new Date(`${k}T12:00`).getDay()]}</small><b>${Number(k.slice(8))}</b><i></i></button>`).join('')}</div>` : ''}
      ${(() => { if (!M.diario || (p.pausa && p.pausa.emPausa)) return ''; const L = pilulaLog(), ont = addDays(t, -1), tom = L.tomadas.includes(t), esq = L.esquecimentos.some((e) => e.date === t); const ontSem = !L.tomadas.includes(ont) && !L.esquecimentos.some((e) => e.date === ont) && !(p.pausa && pausaDoMetodo(p.metodo, ont)?.emPausa) && (L.tomadas.length || L.esquecimentos.length);
        return `<section class="cz4-list cz-pil">${tom ? `<div class="cz4-row"><span class="cz4-ic" style="--c:#12A150">${icon('check', 17)}</span><span class="cz4-row__t"><b>Pílula de hoje</b><small>Tomada ✓</small></span><button class="btn-text" data-pil-des="${t}">Desfazer</button></div>`
          : `<div class="cz4-row"><span class="cz4-ic" style="--c:#F08C00">${icon('pill', 17)}</span><span class="cz4-row__t"><b>Pílula de hoje</b><small>${esq ? 'Marcada como esquecida' : 'Já tomou?'}</small></span><button class="btn btn--primary btn--sm" data-pil-tom="${t}">Tomei hoje</button>${esq ? '' : `<button class="btn-text" data-pil-esq="${t}">Esqueci</button>`}</div>`}
          ${ontSem ? `<div class="cz4-row"><span class="cz4-ic" style="--c:#7A5AF8">${icon('clock', 17)}</span><span class="cz4-row__t"><b>E ontem?</b><small>Não ficou anotado</small></span><button class="btn-text" data-pil-tom="${ont}">Tomei</button><button class="btn-text" data-pil-esq="${ont}">Esqueci</button></div>` : ''}
          <button class="cz4-row" data-pil-guia><span class="cz4-ic" style="--c:#0E8C8A">${icon('info', 17)}</span><span class="cz4-row__t"><b>Esqueci a pílula: o que fazer?</b><small>${L.esquecimentos.length ? `${L.esquecimentos.length} ${L.esquecimentos.length === 1 ? 'esquecimento anotado' : 'esquecimentos anotados'}` : 'Passo a passo'}</small></span>${icon('right', 16)}</button></section>`; })()}
      <h3 class="sd3__h">O que aconteceu?</h3>
      <div class="cz3-grid cz4-grid">
        <button data-reg="men" style="--c:#E91E63"><i>${icon('droplet', 21)}</i><span>Menstruação</span></button>
        <button data-sint="${t}" style="--c:#7A5AF8"><i>${icon('pulse', 21)}</i><span>Sintomas</span></button>
        <button data-reg="sexo" style="--c:#D6336C"><i>${icon('heart', 21)}</i><span>Relação sexual</span></button>
        <button data-reg="pilula" style="--c:#F08C00"><i>${icon('pill', 21)}</i><span>Pílula do dia seguinte</span></button>
        <button data-exames style="--c:#0E8C8A"><i>${icon('flask', 21)}</i><span>Testes</span></button>
        <button data-mais style="--c:#4C8DFF"><i>${icon('dots', 21)}</i><span>Mais</span></button>
      </div>
      ${cartaoChance(G)}
      ${PL.doze ? cartaoPilulas(PL) : ''}
      ${grafico}
      ${descer}
      ${perg ? '' : cardConversa()}
      <h3 class="sd3__h">Suas datas</h3>
      <section class="cz4-list">
        ${proxRows.map(([ic, c, l, sub, v]) => `<div class="cz4-row"><span class="cz4-ic" style="--c:${c}">${icon(ic, 17)}</span><span class="cz4-row__t"><b>${esc(l)}</b><small>${esc(sub)}</small></span><em>${esc(v)}</em></div>`).join('')}
        ${PL.doze ? '' : `<button class="cz4-row" data-pilulas><span class="cz4-ic" style="--c:#F08C00">${icon('pill', 17)}</span><span class="cz4-row__t"><b>Pílula do dia seguinte</b><small>${PL.P.length ? `Nenhuma nos últimos 12 meses` : 'Como age, efeitos e quantas já tomou'}</small></span><em>${PL.ano}</em>${icon('right', 16)}</button>`}
        <button class="cz4-row" data-metodo><span class="cz4-ic" style="--c:#7A5AF8">${icon('shield', 17)}</span><span class="cz4-row__t"><b>Método</b><small>${esc(M.nome)}</small></span>${icon('right', 16)}</button>
      </section>
      <button class="cz3-saude cz4-saude" data-saude><span class="cz4-ic" style="--c:#D6336C">${icon('pulse', 18)}</span><span class="cz3-saude__t"><b>Minha saúde</b><em>Sintomas, exames e consultas</em></span>${icon('right', 18)}</button>
      ${secFunil()}
      ${AL.length ? `<section class="fz__card fz__alertas">${AL.map((c) => `<div class="fz__al is-n${c.n}">${icon(c.ic, 18)}<div><b>${esc(c.t)}</b><small>${esc(c.d)}</small>${c.acoes ? `<span class="cd__alb">${c.acoes.map(([a, k, l]) => `<button type="button" data-alc="${a}|${k}">${esc(l)}</button>`).join('')}</span>` : ''}</div></div>`).join('')}</section>` : ''}
      <h3 class="sd3__h" data-cal>${icon('calendar', 14)} Calendário</h3>
      <section class="fz__card cz2-cal">
        <div class="cic__nav"><button class="iconbtn" data-m="-1" aria-label="Mês anterior">${icon('left', 18)}</button><strong>${['Janeiro', 'Fevereiro', 'Março', 'Abril', 'Maio', 'Junho', 'Julho', 'Agosto', 'Setembro', 'Outubro', 'Novembro', 'Dezembro'][m - 1]} ${y}</strong><button class="iconbtn" data-m="1" aria-label="Próximo mês">${icon('right', 18)}</button></div>
        <div class="cic__cal"><span>D</span><span>S</span><span>T</span><span>Q</span><span>Q</span><span>S</span><span>S</span>${cells.map((k2) => `<button class="cic__d ${cls(k2)}" data-dia="${k2}">${Number(k2.slice(8))}${sexo.has(k2) ? `<i class="${sexo.get(k2) ? 'p' : 's'}"></i>` : ''}${pils7.has(k2) ? '<i class="pd-i"></i>' : ''}</button>`).join('')}</div>
        <div class="cic__leg"><span><i class="is-men"></i>Menstruação</span><span><i class="is-prev"></i>Prevista</span><span><i class="is-fert"></i>Fértil</span><span><i class="is-ovu"></i>Ovulação</span>${pils7.size ? '<span><i class="pd-l"></i>Pílula do dia seguinte</span>' : ''}</div>
        <p class="fhelp">Toque em qualquer dia para anotar: menstruação, relação, pílula, remédio, teste ou sintoma.</p>
      </section>
      <button class="cz4-row cz4-cui" data-cuidados><span class="cz4-ic" style="--c:${cuOk === CU.length ? '#12A150' : '#E8890C'}">${icon('shield', 17)}</span><span class="cz4-row__t"><b>Meus cuidados</b><small>${cuOk} de ${CU.length} em dia</small></span><span class="cz4-cui__p">${CU.map((c) => `<i class="${c.atrasado ? '' : 'ok'}"></i>`).join('')}</span>${icon('right', 16)}</button>
      ${(() => { const R = regs().filter((x) => x.sexo || x.pilula || x.teste).slice(-8).reverse(), pc = new Map(G.atos.filter((x) => x.p != null).map((x) => [x.id, x.p])); return R.length ? `<section class="fz__sec"><h3><span>${icon('list', 16)} Seus registros</span></h3>${R.map((x) => `<div class="fz__row">${tileC(x.pilula ? 'pill' : x.teste ? 'flask' : x.protegido ? 'shield' : 'heart', x.pilula ? '#E8590C' : x.teste ? '#0E8C8A' : x.protegido ? '#12A150' : '#D6336C')}<button type="button" class="fz__rt cg__reg"${x.sexo || x.pilula ? ` data-corrige="${esc(x.id)}"` : ' disabled'}><strong>${x.pilula ? 'Pílula do dia seguinte' : x.teste ? `Teste de gravidez: ${x.teste === 'pos' ? 'positivo' : 'negativo'}` : `Relação ${comoFoi(x)}`}</strong><small>${dmV(x.date)}${x.sexo ? (pc.has(x.id) ? ` · chance ${pct(pc.get(x.id))}` : ultMen && x.date < ultMen ? ' · a menstruação desceu depois' : '') : x.pilula ? ` · ${x.tipo === 'upa' ? 'ulipristal' : 'levonorgestrel'}` : ''}${x.sexo || x.pilula ? ' · toque para corrigir' : ''}</small></button><button class="fz__ok cg__lx" data-apaga="${esc(x.id)}" aria-label="Apagar">${icon('trash', 15)}</button></div>`).join('')}</section>` : ''; })()}
      ${H.length ? `<section class="fz__sec" data-ciclos><h3><span>${icon('chart', 16)} Seus ciclos</span></h3>${H.slice(0, 6).map((h) => `<div class="cz__hi"><span>${fmt(h.ini)}</span><div class="cz__bar"><i class="m" style="width:${(h.dur / maxC) * 100}%"></i><i class="c" style="width:${((h.ciclo || p.media) - h.dur) / maxC * 100}%${h.ciclo ? '' : ';opacity:.35'}"></i></div><b>${h.ciclo ? `${h.ciclo} d` : 'atual'}</b></div>`).join('')}<p class="fhelp">Rosa: dias de menstruação · cinza: resto do ciclo.</p></section>` : ''}
      <p class="fhelp">${icon('lock', 12)} Só você vê. Previsão pelo calendário: <b>não é método anticoncepcional</b> e não substitui o médico.</p>
    </div>`;
  };
  openSheet({
    className: 'sheet--tall sheet--pagina', pagina: 'ciclo',
    html: html(),
    onMount: (s) => {
      const re = () => setTimeout(() => { s.set(html()); bind(); }, 150);
      const regHoje = (t) => regs().find((x) => x.date === t && !x.menstru && !x.sexo) || null;
      const toggleMen = (k) => { const r = regs().find((x) => x.date === k && x.menstru); if (r) removePersonal(r.id); else { const p0 = previsao(), novo = !diasMenstru().includes(addDays(k, -1)); savePersonal({ kind: 'ciclo', date: k, menstru: true }); if (novo && p0.prox && !p0.semMenstruar && Math.abs(diffDays(p0.prox, k)) <= 3) momento('ciclo'); } re(); };
      const bind = () => {
        const m = s.el.querySelector('.fz__masc [data-snh]'); if (m) { alive(); vivo(m, { gestos: ['pisca', 'sim'], cada: [3, 7] }); }
        s.el.querySelectorAll('[data-m]').forEach((b) => (b.onclick = () => { const [y, mm] = mes.split('-').map(Number); const d = new Date(y, mm - 1 + Number(b.dataset.m), 1); mes = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}`; s.set(html()); bind(); }));
        s.el.querySelectorAll('[data-gd]').forEach((b) => (b.onclick = () => { diaG = b.dataset.gd; s.el.querySelectorAll('[data-gd]').forEach((x) => x.classList.toggle('sel', x === b)); const L = s.el.querySelector('[data-ler]'), d = dadosG.find((x) => x.k === diaG); if (L && d) L.innerHTML = lerDia(d); }));
        s.el.querySelectorAll('[data-chance]').forEach((b) => (b.onclick = () => abreChance(re)));
        s.el.querySelectorAll('[data-pilulas]').forEach((b) => (b.onclick = () => abrePilulas(re)));
        s.el.querySelectorAll('[data-corrige]').forEach((b) => (b.onclick = () => corrige(b.dataset.corrige, re)));
        s.el.querySelectorAll('[data-dia]').forEach((b) => (b.onclick = () => { if (b.dataset.dia > todayKey()) return toast('Esse dia ainda não chegou.'); abreDia(b.dataset.dia, re); }));
        const cb = s.el.querySelector('[data-cuidados]'); if (cb) cb.onclick = () => abreCuidados(re);
        const sb = s.el.querySelector('[data-saude]'); if (sb) sb.onclick = () => abreSaude('saude');
        s.el.querySelectorAll('.cz3-ring__m [data-snh]').forEach((m2) => { alive(); vivo(m2, { gestos: ['pisca', 'sim'], cada: [4, 8] }); });
        const mb = s.el.querySelector('[data-metodo]'); if (mb) mb.onclick = () => abreMetodo(re);
        s.el.querySelectorAll('[data-pil-tom]').forEach((b) => (b.onclick = () => { marcaTomada(b.dataset.pilTom); toast('Anotado ✓'); re(); }));
        s.el.querySelectorAll('[data-pil-des]').forEach((b) => (b.onclick = () => { const l = pilulaLog(); l.tomadas = l.tomadas.filter((x) => x !== b.dataset.pilDes); salvaPilula(l); re(); }));
        s.el.querySelectorAll('[data-pil-esq]').forEach((b) => (b.onclick = async () => { if (await marcaEsqueci(b.dataset.pilEsq, previsao())) re(); }));
        const pg = s.el.querySelector('[data-pil-guia]'); if (pg) pg.onclick = () => { const M2 = metodoDe(previsao().metodo?.id), a = orientaEsquecimento(M2.id, { atrasoH: M2.id === 'minipilula' ? 2 : 24 }), b2 = orientaEsquecimento(M2.id, { atrasoH: 48, seguidas: 2 }); confirmDialog({ title: 'Esqueci a pílula', html: `<p><b>${M2.id === 'minipilula' ? 'Atrasou menos de 3 h (desogestrel: 12 h)' : 'Esqueceu 1 (menos de 48 h)'}</b></p><ol>${a.passos.map((x) => `<li>${esc(x)}</li>`).join('')}</ol><p><b>${M2.id === 'minipilula' ? 'Atrasou mais que isso' : 'Esqueceu 2 ou mais'}</b></p><ol>${b2.passos.map((x) => `<li>${esc(x)}</li>`).join('')}</ol><p class="fhelp">Confira também a bula. Fonte: NHS. Não é diagnóstico.</p>`, ok: 'Entendi', cancel: 'Fechar' }); };
        const vai = (sel) => { const el = s.el.querySelector(sel); if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' }); };
        const ex = s.el.querySelector('[data-exames]'); if (ex) ex.onclick = async () => {
          const v = await chooseDialog({ title: 'Testes e exames', options: [{ label: 'Anotar teste de gravidez', value: 'teste' }, { label: 'Preventivo, mamografia e outros cuidados', value: 'cui' }] });
          if (v === 'teste') registrar('teste', re); else if (v === 'cui') abreCuidados(re);
        };
        const mais = s.el.querySelector('[data-mais]'); if (mais) mais.onclick = async () => {
          const v = await chooseDialog({ title: 'Meu ciclo', options: [{ label: 'Pílula do dia seguinte', value: 'pils' }, { label: 'Meu método', value: 'metodo' }, { label: 'Minha saúde (sintomas e consulta)', value: 'saude' }, { label: 'Quando procurar o médico', value: 'guia' }, { label: 'Calendário', value: 'cal' }, { label: 'Histórico dos ciclos', value: 'ciclos' }] });
          if (v === 'pils') abrePilulas(re);
          else if (v === 'metodo') abreMetodo(re);
          else if (v === 'saude' || v === 'guia') abreSaude(v);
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
        ligaConversa(s.el, re);
        s.el.querySelectorAll('[data-alc]').forEach((b) => (b.onclick = () => { const [a, k] = b.dataset.alc.split('|'); confirmaSangue(a, k); toast(a === 'esc' ? 'Virou escape: a previsão foi refeita ✓' : 'Anotado como menstruação ✓'); re(); }));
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
          if (!prot && p.fertilDe && t >= addDays(p.fertilDe, -2) && t <= addDays(p.fertilAte, 1)) await confirmDialog({ title: 'Anotado — atenção', text: `Hoje está ${t >= p.fertilDe && t <= p.fertilAte ? 'dentro' : 'perto'} do seu período fértil previsto. Se não quer engravidar, procure um serviço de saúde: a pílula do dia seguinte funciona melhor quanto antes (levonorgestrel: até 72 h; ulipristal: até 120 h). Se a menstruação atrasar, faça um teste.`, ok: 'Entendi' });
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
  if (anosDoMetodo(cfg) && cfg.colocado) return `Colocado em ${fmt(cfg.colocado)}/${cfg.colocado.slice(2, 4)} · vale ~${anosDoMetodo(cfg)} anos`;
  return m.sangra === 'pode-parar' ? 'Sem menstruar é esperado' : 'Toque para ajustar';
}
/* rótulo curto e frase de uma linha para a lista de métodos (2.56.0) */
const MT_ROT = {
  nenhum: ['Nenhum ou camisinha', 'Ciclo natural'], cobre: ['DIU de cobre', 'Sem hormônio, você menstrua'],
  'hormonal-sem': ['Uso anticoncepcional e não menstruo', 'Sem menstruar é esperado'],
  combinada: ['Pílula com pausa', 'Menstrua na semana de pausa'], continua: ['Pílula contínua', 'Sem pausa, pode não menstruar'], minipilula: ['Minipílula', 'Só progesterona'],
  'inj-mensal': ['Injeção mensal', 'Uma dose a cada 30 dias'], 'inj-tri': ['Injeção trimestral', 'Uma dose a cada 3 meses'],
  implante: ['Implante no braço', 'Dura cerca de 3 anos'], chip: ['Chip hormonal', 'Costuma parar a menstruação'], siu: ['DIU hormonal', 'Dura de 3 a 8 anos'],
  anel: ['Anel vaginal', '3 semanas com, 1 sem'], adesivo: ['Adesivo', 'Troca uma vez por semana'],
  laqueadura: ['Laqueadura', 'Ou vasectomia do parceiro'],
  amamentando: ['Amamentando', 'A menstruação pode demorar'], gestante: ['Grávida', 'Sem menstruação'], menopausa: ['Menopausa', '12 meses sem menstruar'],
};
const MT_GRUPO = { 'Sem hormônio': ['leaf', '#12A150'], 'Anticoncepcional': ['shield', '#7A5AF8'], 'Pílula': ['pill', '#F08C00'], 'Injeção': ['syringe', '#0E8C8A'], 'Longa duração': ['clock', '#7A5AF8'], 'Outros': ['repeat', '#1E88E5'], 'Definitivo': ['lock', '#636366'], 'Fases da vida': ['heart', '#D6336C'] };
export function abreMetodo(depois) {
  if (semCiclo()) return;
  const cfg = metodoCfg(), grupos = [...new Set(METODOS.map((m) => m.grupo))];
  let sel = cfg.id;
  const campos = () => {
    const m = metodoDe(sel), c = cfg.id === sel ? cfg : {};
    return `<p class="mt__txt">${esc(m.txt)}</p>
      ${m.cartela ? `<label class="flabel">Tipo de cartela</label><select class="input" data-f="cartela">${[['21', '21 + 7 dias de pausa'], ['24', '24 + 4 dias de pausa'], ['28', '28, sem pausa']].map(([v, l]) => `<option value="${v}"${(c.cartela || '21') === v ? ' selected' : ''}>${l}</option>`).join('')}</select>` : ''}
      ${m.cartela || m.ciclo ? `<label class="flabel">${m.id === 'anel' ? 'Dia que colocou o anel atual' : m.id === 'adesivo' ? 'Dia que colocou o 1º adesivo deste ciclo' : 'Dia que começou a cartela atual'}</label><input class="input" type="date" data-f="inicio" max="${todayKey()}" value="${esc(c.inicio || '')}">` : ''}
      ${m.diario ? `<label class="flabel">Horário do lembrete diário</label><input class="input" type="time" data-f="hora" value="${esc(c.hora || '21:00')}"><p class="fhelp">O aviso chega discreto ("seu cuidado diário"), sem dizer o que é.</p>` : ''}
      ${m.dias ? `<label class="flabel">Dia da última dose</label><input class="input" type="date" data-f="dose" max="${todayKey()}" value="${esc(c.dose || '')}">` : ''}
      ${m.anos || m.validade ? `<label class="flabel">Quando colocou</label><input class="input" type="date" data-f="colocado" max="${todayKey()}" value="${esc(c.colocado || '')}">` : ''}
      ${m.validade ? `<label class="flabel">Validade (anos)</label><input class="input" type="number" inputmode="numeric" min="1" max="15" step="1" data-f="anos" placeholder="ex.: 1" value="${esc(c.anos || '')}"><p class="fhelp">Veja no papel da aplicação ou pergunte ao médico. Aviso 2 meses antes de vencer.</p>` : ''}`;
  };
  const lista = () => grupos.map((g) => { const [ic, c] = MT_GRUPO[g] || ['shield', '#7A5AF8']; return `<h4 class="mt__g">${esc(g)}</h4><div class="cz4-list mt__l">${METODOS.filter((m) => m.grupo === g).map((m) => { const [rot, sub] = MT_ROT[m.id] || [m.nome, '']; const on = m.id === sel; return `<button type="button" class="cz4-row mt__r${on ? ' is-on' : ''}" data-mid="${m.id}" aria-pressed="${on}"><span class="cz4-ic" style="--c:${c}">${icon(ic, 17)}</span><span class="cz4-row__t"><b>${esc(rot)}</b>${sub ? `<small>${esc(sub)}</small>` : ''}</span><span class="mt__radio">${on ? icon('check', 14) : ''}</span></button>${on ? `<div class="mt__det" data-campos>${campos()}</div>` : ''}`; }).join('')}</div>`; }).join('');
  openSheet({
    className: 'sheet--tall',
    html: `${sheetHead('Seu método', { left: '<button class="btn-text" data-close>Cancelar</button>', right: '<button class="btn btn--primary btn--sm" data-ok>Salvar</button>' })}
      <div class="page page--sheet fz cz mt">
        <p class="mt__intro">Escolha o que você usa. Eu ajusto as previsões e os avisos.</p>
        <div data-lista>${lista()}</div>
        <p class="fhelp">${icon('lock', 12)} Só você vê. Dúvidas sobre o método? Converse com seu ginecologista.</p>
      </div>`,
    onMount: (a) => {
      const liga = () => a.el.querySelectorAll('[data-mid]').forEach((b) => (b.onclick = () => {
        if (b.dataset.mid === sel) return;
        sel = b.dataset.mid; a.el.querySelector('[data-lista]').innerHTML = lista(); liga();
        const r = a.el.querySelector('.mt__r.is-on'); r && r.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
        const d = a.el.querySelector('.mt__det'); d && setTimeout(() => d.scrollIntoView({ block: 'nearest', behavior: 'smooth' }), 150);
      }));
      liga();
      if (sel !== 'nenhum') setTimeout(() => { const r = a.el.querySelector('.mt__r.is-on'); r && r.scrollIntoView({ block: 'center' }); }, 60);
      a.el.querySelector('[data-ok]').onclick = () => {
        const v = { metodo: sel };
        a.el.querySelectorAll('[data-f]').forEach((i) => { if (i.value) v[i.dataset.f] = i.value; });
        salvaMetodo(v); a.close(); toast(semMenstruarOk(sel) ? 'Pronto: sem menstruar não conta mais como atraso.' : 'Pronto ✓'); depois && depois();
      };
    },
  });
}
/* ---------- o quadro: dia após dia, o que apareceu, o que continua e o que mudou nas possibilidades ---------- */
export function quadroHtml(Q, { max = 5 } = {}) {
  if (!Q || !Q.ativo) return Q && Q.longos.length ? `<ul class="qd__mud">${Q.mudancas.filter((m) => m.tipo === 'longo').map((m) => `<li class="is-longo">${esc(m.txt)}</li>`).join('')}</ul>` : '';
  const quando = (d) => (d === todayKey() ? 'Hoje' : d === addDays(todayKey(), -1) ? 'Ontem' : fmt(d));
  return `<p class="qd__res">${esc(Q.resumo)}</p>
    ${Q.dias.length > 1 ? `<ol class="qd__linha">${Q.dias.slice(-max).map((d) => `<li><b>${quando(d.date)}</b><span>${d.itens.map((x) => `<em class="qd__it${x.novo ? ' is-novo' : ''}">${esc(x.nome)}${x.novo ? '<i>novo</i>' : ''}</em>`).join('')}${d.sumiram.map((n) => `<em class="qd__it is-foi">${esc(n)} <i>passou</i></em>`).join('')}</span></li>`).join('')}</ol>` : ''}
    ${Q.mudancas.filter((m) => m.tipo !== 'alerta').length ? `<ul class="qd__mud">${Q.mudancas.filter((m) => m.tipo !== 'alerta').map((m) => `<li class="is-${m.tipo}">${esc(m.txt)}</li>`).join('')}</ul>` : ''}`;
}
/* ---------- o funil: o que pode ser, o que já foi descartado e a próxima pergunta ---------- */
function secFunil() {
  const F = funilDoCiclo(), Q = F.quadro;
  if (!Q.ativo && !F.possiveis.length && !F.descartadas.length && !F.alerta && !Q.longos.length) return '';
  const chips = (L) => L.map((k) => `<span class="cz__sg">${esc(nomeSinal(k))}</span>`).join('');
  return `<section class="fz__card cz__fun">
    <div class="cz__funh"><span class="fz__tile" style="--c:#0E8C8A">${icon('stethoscope', 18)}</span><div><b>Seu quadro</b><small>${Q.ativo ? `Juntando ${Q.dias.length === 1 ? 'o que você anotou' : `os dias desde ${fmt(Q.inicio)}`} · Meu ciclo e Minha saúde` : 'Pelo que você anotou'}</small></div></div>
    ${F.alerta ? `<div class="cz__urg">${icon('alert', 18)}<span>${esc(F.alerta)}</span></div>` : ''}
    ${quadroHtml(Q)}
    ${F.pergunta ? `<div class="cz__q"><span>${esc(F.pergunta.txt)} <small>(hoje)</small></span><div><button data-fq="${F.pergunta.k}" data-v="1">Sim</button><button data-fq="${F.pergunta.k}" data-v="0">Não</button></div></div>` : ''}
    ${F.possiveis.slice(0, 3).map((h, i) => `<details class="cz__hip"${i === 0 ? ' open' : ''}><summary><b>${esc(h.nome)}</b><em>${i === 0 ? 'combina mais' : 'também combina'}</em></summary>
      <p>${esc(h.oq)}</p><div class="cz__sgs">${chips(h.combina)}</div>
      ${h.contraSinais.length ? `<p class="fhelp">Fala contra: ${h.contraSinais.map(nomeSinal).join(', ')}.</p>` : ''}
      <p class="cz__faz">${icon('right', 13)} ${esc(h.faz)}</p></details>`).join('')}
    ${F.descartadas.length ? `<details class="cz__desc"><summary>${F.descartadas.length} ${F.descartadas.length === 1 ? 'possibilidade descartada' : 'possibilidades descartadas'}</summary>${F.descartadas.map((d) => `<p><s>${esc(d.nome)}</s> · ${esc(d.motivo)}</p>`).join('')}</details>` : ''}
    <p class="fhelp">Não é diagnóstico: é para você chegar na consulta sabendo o que contar. Na dúvida, procure um ginecologista ou a unidade de saúde.</p>
  </section>`;
}

/* ---------- registrar: calendário para marcar vários dias de uma vez (e desmarcar para apagar) ---------- */
const MESES_C = ['Janeiro', 'Fevereiro', 'Março', 'Abril', 'Maio', 'Junho', 'Julho', 'Agosto', 'Setembro', 'Outubro', 'Novembro', 'Dezembro'];
const diaMes = (k) => `${Number(k.slice(8))} ${['jan', 'fev', 'mar', 'abr', 'mai', 'jun', 'jul', 'ago', 'set', 'out', 'nov', 'dez'][Number(k.slice(5, 7)) - 1]}`;
function registrar(tipo, depois) {
  const t = todayKey(), p = previsao();
  const TIT = { men: 'Menstruação', sexo: 'Relação', pilula: 'Pílula do dia seguinte', teste: 'Teste de gravidez' };
  const COR = { men: '#E91E63', sexo: '#D6336C', pilula: '#F08C00', teste: '#0E8C8A' };
  const doTipo = (x) => (tipo === 'men' ? x.menstru : tipo === 'sexo' ? x.sexo : tipo === 'pilula' ? x.pilula : !!x.teste);
  const antes = new Set(regs().filter(doTipo).map((x) => x.date));
  const sel = new Set(antes), val = {};
  let mes = t.slice(0, 7), modo = tipo === 'men' ? 'periodo' : 'soltos', ancora = null;
  const fimSel = new Set(); // dias em que ela tocou como "parou aqui"
  let foco = null; // a menstruação já marcada que ela está corrigindo (1º dia)
  const foto = tipo === 'men' ? fotoCiclo() : null;
  const minMes = addDays(`${t.slice(0, 7)}-01`, -365).slice(0, 7);
  const prevMen = tipo === 'men' && p.prox ? new Set(Array.from({ length: p.dur || 5 }, (_, i) => addDays(p.prox, i))) : new Set();
  const fert = (k) => tipo === 'sexo' && !p.semDados && p.fertilDe && k >= p.fertilDe && k <= p.fertilAte;
  const sim = (n, a, b2, va = '1', vb = '0') => `<div class="fz__seg cz__seg" data-g="${n}"><button type="button" data-v="${va}"${val[n] === va ? ' class="is-on"' : ''}>${a}</button><button type="button" data-v="${vb}"${val[n] === vb ? ' class="is-on"' : ''}>${b2}</button></div>`;
  const novos = () => [...sel].filter((k) => !antes.has(k)).sort(), apaga = () => [...antes].filter((k) => !sel.has(k)).sort();
  const corrida = (k) => { const out = [k]; let a = addDays(k, -1); while (sel.has(a)) { out.push(a); a = addDays(a, -1); } a = addDays(k, 1); while (sel.has(a)) { out.push(a); a = addDays(a, 1); } return out; };
  const dica = () => tipo !== 'men' ? 'Toque em todos os dias que quiser. Toque de novo para desmarcar.'
    : modo === 'soltos' ? 'Toque em cada dia que desceu. Toque de novo para desmarcar.'
      : ancora ? `Começou ${diaMes(ancora)}. Agora toque no dia em que parou. Se ainda está descendo, é só salvar.`
        : foco ? 'Toque no dia em que ela parou de verdade, ou use os botões − e +.'
          : 'Toque no dia em que começou e depois no dia em que parou. Para corrigir uma já marcada, toque nela.';
  /* corrigir a menstruação marcada: muda o começo e o fim sem ter que apagar e marcar de novo */
  const trecho = () => { const L = corrida(foco).sort(); return [L[0], L[L.length - 1]]; };
  const mudaTrecho = (a2, b2) => {
    if (b2 > t) b2 = t; if (a2 > b2) return;
    if (diffDays(a2, b2) > 14) { toast('Um período tem no máximo 15 dias.'); return; }
    corrida(foco).forEach((x) => { sel.delete(x); fimSel.delete(x); });
    for (let x = a2; x <= b2; x = addDays(x, 1)) sel.add(x);
    foco = a2; [a2, b2] = trecho(); foco = a2; if (b2 < t) fimSel.add(b2);
  };
  const painel = () => {
    if (!foco || !sel.has(foco)) return '';
    const [a, b] = trecho(), n = diffDays(a, b) + 1, parou = b < t || fimSel.has(b) || diasFim().has(b);
    const passo = (n2, l, k, m1, m2) => `<div class="rp__ps"><span>${l}</span><button type="button" data-pz="${n2}-" aria-label="${l}: um dia antes"${m1 ? '' : ' disabled'}>−</button><b>${diaMes(k)}</b><button type="button" data-pz="${n2}+" aria-label="${l}: um dia depois"${m2 ? '' : ' disabled'}>+</button></div>`;
    return `<section class="rp__foco"><p><b>${n} ${n === 1 ? 'dia' : 'dias'}</b> · de ${entre(a, b)}</p>${passo('a', 'Começou', a, true, a < b)}${passo('b', parou ? 'Parou' : 'Marcada até', b, a < b, b < t)}
      ${b === t ? `<button type="button" class="rp__par${parou ? ' is-on' : ''}" data-parou>${icon(parou ? 'check' : 'flag', 15)} ${parou ? 'Parou hoje' : 'Ainda está descendo. Tocar se parou hoje'}</button>` : ''}
      <div class="rp__fb"><button type="button" data-novo>Marcar outra</button><button type="button" data-tira>Apagar esta</button></div></section>`;
  };
  const corpo = () => {
    const [y, m] = mes.split('-').map(Number), first = new Date(y, m - 1, 1).getDay(), nd = new Date(y, m, 0).getDate();
    const cel = [];
    for (let i = 0; i < first; i++) cel.push('<span class="rp__d is-vazio"></span>');
    for (let d = 1; d <= nd; d++) {
      const k = `${mes}-${String(d).padStart(2, '0')}`, wd = (first + d - 1) % 7, on = sel.has(k);
      const c = [on ? 'is-on' : '', on && wd > 0 && sel.has(addDays(k, -1)) ? 'l' : '', on && wd < 6 && sel.has(addDays(k, 1)) ? 'r' : '', !on && antes.has(k) ? 'is-del' : '', k === ancora ? 'is-anc' : '', k === t ? 'is-hoje' : '', k > t ? 'is-fut' : '', !on && prevMen.has(k) ? 'is-prev' : '', fert(k) ? 'is-fert' : ''].filter(Boolean).join(' ');
      cel.push(`<button type="button" class="rp__d ${c}" data-d="${k}"${k > t ? ' disabled' : ''} aria-pressed="${on}" aria-label="${diaMes(k)}${on ? ', marcado' : ''}"><b>${d}</b></button>`);
    }
    const N = novos(), A = apaga();
    const lista = (arr) => arr.length > 6 ? `${arr.slice(0, 5).map(diaMes).join(', ')} e mais ${arr.length - 5}` : arr.map(diaMes).join(', ');
    return `${tipo === 'men' ? `<div class="rp__seg" role="tablist"><button type="button" data-modo="periodo" class="${modo === 'periodo' ? 'is-on' : ''}">Um período</button><button type="button" data-modo="soltos" class="${modo === 'soltos' ? 'is-on' : ''}">Dias soltos</button></div>` : ''}
      <div class="rp__q"><button type="button" data-q="${t}" class="${sel.has(t) ? 'is-on' : ''}">${icon('check', 14)} Hoje</button><button type="button" data-q="${addDays(t, -1)}" class="${sel.has(addDays(t, -1)) ? 'is-on' : ''}">${icon('check', 14)} Ontem</button>${[...sel].some((k) => k.startsWith(mes)) ? '<button type="button" data-limpa>Desmarcar tudo deste mês</button>' : ''}</div>
      <section class="rp__cal" style="--rc:${COR[tipo]}">
        <div class="rp__nav"><button type="button" data-mes="-1" aria-label="Mês anterior"${mes <= minMes ? ' disabled' : ''}>${icon('left', 18)}</button><b>${MESES_C[m - 1]} ${y}</b><button type="button" data-mes="1" aria-label="Próximo mês"${mes >= t.slice(0, 7) ? ' disabled' : ''}>${icon('right', 18)}</button></div>
        <div class="rp__wk"><span>D</span><span>S</span><span>T</span><span>Q</span><span>Q</span><span>S</span><span>S</span></div>
        <div class="rp__grid">${cel.join('')}</div>
        <div class="rp__leg"><span><i class="on"></i>Marcado</span><span><i class="del"></i>Vai apagar</span>${tipo === 'men' && prevMen.size ? '<span><i class="prev"></i>Previsto</span>' : ''}${tipo === 'sexo' && p.fertilDe ? '<span><i class="fert"></i>Fértil</span>' : ''}</div>
      </section>
      ${tipo === 'men' && modo === 'periodo' ? painel() : ''}
      <p class="rp__dica">${esc(dica())}</p>
      <div class="rp__sum${N.length || A.length ? '' : ' is-vazio'}">${N.length ? `<p><b>${N.length} ${N.length === 1 ? 'dia novo' : 'dias novos'}:</b> ${esc(lista(N))}</p>` : ''}${A.length ? `<p class="is-del"><b>${A.length} para apagar:</b> ${esc(lista(A))}</p>` : ''}${N.length || A.length ? '' : '<p>Nenhuma mudança ainda.</p>'}</div>
      ${tipo === 'sexo' && N.length ? `<h4 class="cz__gh">Como foi?</h4>${escolhas(COMO, val.como, 'como')}${N.length > 1 ? '<p class="fhelp">A resposta vale para os dias novos marcados.</p>' : ''}` : ''}
      ${tipo === 'teste' && N.length ? `<label class="flabel">Resultado</label>${sim('res', 'Negativo', 'Positivo', 'neg', 'pos')}` : ''}
      ${tipo === 'pilula' && N.length ? `<h4 class="cz__gh">Qual pílula?</h4>${escolhas(PILS, val.pil || 'lng', 'pil')}` : ''}
      ${tipo === 'pilula' ? '<p class="fhelp">Quando salvar, eu refaço a previsão da menstruação e a chance de gravidez. Vomitou em até 3 horas depois de tomar? Fale com a farmácia ou o posto: pode precisar de outra dose.</p>' : ''}`;
  };
  openSheet({
    className: 'sheet--tall',
    html: `${sheetHead(TIT[tipo], { left: '<button class="btn-text" data-close>Cancelar</button>', right: '<button class="btn btn--primary btn--sm" data-ok>Salvar</button>' })}<div class="page page--sheet fz cz rp" data-rp>${corpo()}</div>`,
    onMount: (a) => {
      const box = a.el.querySelector('[data-rp]');
      const desenha = () => { box.innerHTML = corpo(); liga(); };
      const marca = (k) => {
        if (k > t) return;
        if (tipo !== 'men' || modo === 'soltos') { sel.has(k) ? sel.delete(k) : sel.add(k); return; }
        if (!ancora) {
          if (foco && sel.has(foco)) { const [a1, b1] = trecho(); if (k >= addDays(a1, -4) && k <= addDays(a1, 14)) { mudaTrecho(k < a1 ? k : a1, k < a1 ? b1 : k); return; } foco = null; }
          if (sel.has(k)) { foco = corrida(k).sort()[0]; return; }
          ancora = k; sel.add(k); return;
        }
        const [de, ate] = k < ancora ? [k, ancora] : [ancora, k];
        if (diffDays(de, ate) > 14) { toast('Um período tem no máximo 15 dias. Toque num dia mais perto.'); return; }
        for (let x = de; x <= ate; x = addDays(x, 1)) sel.add(x);
        fimSel.add(ate);
        ancora = null; foco = de;
      };
      const liga = () => {
        box.querySelectorAll('[data-d]').forEach((b) => (b.onclick = () => { marca(b.dataset.d); desenha(); }));
        box.querySelectorAll('[data-q]').forEach((b) => (b.onclick = () => { const k = b.dataset.q; ancora = null; foco = null; sel.has(k) ? sel.delete(k) : sel.add(k); desenha(); }));
        box.querySelectorAll('[data-modo]').forEach((b) => (b.onclick = () => { modo = b.dataset.modo; ancora = null; foco = null; desenha(); }));
        box.querySelectorAll('[data-mes]').forEach((b) => (b.onclick = () => { const [y, m] = mes.split('-').map(Number), d = new Date(y, m - 1 + Number(b.dataset.mes), 1); mes = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}`; desenha(); }));
        const lp = box.querySelector('[data-limpa]'); if (lp) lp.onclick = () => { [...sel].filter((k) => k.startsWith(mes)).forEach((k) => sel.delete(k)); ancora = null; foco = null; desenha(); };
        box.querySelectorAll('[data-pz]').forEach((b) => (b.onclick = () => { const [q, sg] = b.dataset.pz, n = sg === '+' ? 1 : -1, [a1, b1] = trecho(); q === 'a' ? mudaTrecho(addDays(a1, n), b1) : mudaTrecho(a1, addDays(b1, n)); desenha(); }));
        const pr = box.querySelector('[data-parou]'); if (pr) pr.onclick = () => { fimSel.has(t) ? fimSel.delete(t) : fimSel.add(t); desenha(); };
        const nv = box.querySelector('[data-novo]'); if (nv) nv.onclick = () => { foco = null; desenha(); };
        const tr = box.querySelector('[data-tira]'); if (tr) tr.onclick = () => { corrida(foco).forEach((x) => { sel.delete(x); fimSel.delete(x); }); foco = null; desenha(); };
        box.querySelectorAll('[data-esc]').forEach((b) => (b.onclick = () => { val[b.dataset.esc] = b.dataset.v; desenha(); }));
        box.querySelectorAll('[data-g]').forEach((g) => g.querySelectorAll('[data-v]').forEach((b) => (b.onclick = () => {
          val[g.dataset.g] = b.dataset.v; desenha();
        })));
      };
      // a última menstruação é recente: já abre pronta para corrigir
      if (tipo === 'men' && antes.size) { const u = [...antes].sort().slice(-1)[0]; if (diffDays(u, t) <= 10) { foco = corrida(u).sort()[0]; mes = u.slice(0, 7); desenha(); } }
      liga();
      a.el.querySelector('[data-ok]').onclick = async () => {
        // ainda descendo: começou num dia e não marcou o fim → vai até hoje (no máximo 10 dias)
        if (tipo === 'men' && modo === 'periodo' && ancora && diffDays(ancora, t) <= 9) for (let x = ancora; x <= t; x = addDays(x, 1)) sel.add(x);
        const N = novos(), A = apaga();
        if (!N.length && !A.length && ![...fimSel].some((k) => !diasFim().has(k))) { a.close(); return; }
        if (tipo === 'sexo' && N.length && !val.como) return toast('Me conta como foi: toque numa das opções.');
        if (tipo === 'teste' && N.length && !val.res) return toast('Escolha o resultado do teste.');
        for (const k of A) regs().filter((x) => x.date === k && doTipo(x)).forEach((x) => removePersonal(x.id));
        for (const k of N) {
          if (tipo === 'men') savePersonal({ kind: 'ciclo', date: k, menstru: true });
          else if (tipo === 'sexo') savePersonal({ kind: 'ciclo', date: k, sexo: true, ...COMO.find((c) => c[0] === val.como)[4] });
          else if (tipo === 'pilula') savePersonal({ kind: 'ciclo', date: k, pilula: true, tipo: val.pil || 'lng' });
          else savePersonal({ kind: 'ciclo', date: k, teste: val.res });
        }
        // período com início e fim escolhidos: o último dia fica marcado como fim (é isso que ensina a duração)
        if (tipo === 'men') aplicaFins(A, fimSel);
        const partes = [N.length ? `${N.length} ${N.length === 1 ? 'dia anotado' : 'dias anotados'}` : '', A.length ? `${A.length} ${A.length === 1 ? 'apagado' : 'apagados'}` : ''].filter(Boolean).join(' · ');
        a.close();
        // relação, pílula ou teste: a resposta vem na hora, com a chance recalculada
        const G = tipo === 'men' ? null : gravidez(t);
        if (tipo === 'men') { if (!mostraMudanca(foto)) toast(`${partes || 'Anotado'} ✓`); }
        else if (tipo === 'pilula' && N.length) abrePilulas(depois, { novo: N[N.length - 1] });
        else if (N.length && !(tipo === 'teste' && val.res === 'pos') && G.atos.some((x) => N.includes(x.date) || tipo === 'teste')) abreChance(depois, { novo: true });
        else if (tipo === 'sexo' && N.length && !G.C?.ini && G.txt) { toast('Anotado ✓'); aviso('Falta um dado', `<p>${esc(G.txt)}</p>${prazoPilula(N[N.length - 1], t).upa && COMO.find((c) => c[0] === val.como)[4].protegido === false ? '<p>Se não quer engravidar, não espere a conta: a pílula do dia seguinte age melhor quanto antes (até 72 h a de levonorgestrel, até 120 h a de ulipristal).</p>' : ''}`);
        } else if (tipo === 'teste' && N.length && val.res === 'pos') toast('Anotado. Procure uma unidade de saúde para o pré-natal 💗');
        else toast(`${partes} ✓`);
        depois && depois();
      };
    },
  });
}

/* como foi a relação: [chave, ícone, título, explicação, o que grava] */
const COMO = [
  ['cam', 'shield', 'Com camisinha', 'Do começo ao fim, sem estourar', { protegido: true }],
  ['dentro', 'droplet', 'Sem proteção, ejaculou dentro', 'Ou a camisinha estourou ou saiu', { protegido: false, dentro: true }],
  ['fora', 'droplet', 'Sem proteção, ejaculou fora', 'Tirou antes', { protegido: false, dentro: false }],
  ['ns', 'info', 'Sem proteção, não sei', 'Conto como se fosse dentro, para não errar para menos', { protegido: false }],
];
const AVULSOS = ['Dipirona', 'Ibuprofeno', 'Paracetamol', 'Buscopan'];
const PILS = [['lng', 'pill', 'Levonorgestrel ou não sei', 'Diad, Postinor, Pozato e parecidas. Até 3 dias'], ['upa', 'pill', 'Ulipristal', 'Age em até 5 dias']];
const escolhas = (L, sel, g) => `<div class="cg__op" role="radiogroup">${L.map(([v, ic, l, d]) => `<button type="button" role="radio" aria-checked="${sel === v}" class="${sel === v ? 'is-on' : ''}" data-esc="${g}" data-v="${v}">${icon(ic, 18)}<span><b>${esc(l)}</b><small>${esc(d)}</small></span></button>`).join('')}</div>`;
const aviso = (titulo, html, ok = 'Entendi') => openSheet({ className: 'sheet--dialog', html: `<div class="dialog cg__dlg"><h3>${esc(titulo)}</h3>${html}<button class="btn btn--primary btn--block" data-close>${esc(ok)}</button></div>` });

/* ---------- corrigiu a menstruação: o "parou" vai para o último dia certo e ela vê o que mudou ---------- */
function aplicaFins(tirados = [], escolhidos = new Set()) {
  const f = acertaFins({ marcados: diasMenstru(), fins: diasFim(), tirados, escolhidos, hoje: todayKey() });
  for (const x of regs().filter((r2) => r2.menstru)) {
    if (f.por.includes(x.date)) savePersonal({ ...x, fim: true });
    else if (f.tirar.includes(x.date)) { const y = { ...x }; delete y.fim; savePersonal(y); }
  }
}
const fotoCiclo = () => { const p = previsao(), u = p.estat?.periodos.slice(-1)[0] || null; return { p, u }; };
export function mostraMudanca(antes) {
  const { p, u } = fotoCiclo(), a = antes?.p, L = [], d = (n) => `${n} ${n === 1 ? 'dia' : 'dias'}`, fx = (q) => (q.fertilDe ? entre(q.fertilDe, q.fertilAte) : '—');
  if (p.semDados || p.semMenstruar || p.pausa || !u) return false;
  const tinha = antes?.u && Math.abs(diffDays(antes.u.ini, u.ini)) <= 14 ? antes.u : null, mesmoIni = tinha && tinha.ini === u.ini;
  L.push({ t: 'Esta menstruação', a: tinha ? `${entre(tinha.ini, tinha.fim)} (${d(tinha.n)})` : 'nova', d: `${entre(u.ini, u.fim)} (${d(u.n)})`, x: p.aberto ? `Ainda contando como em andamento. Deve parar por volta de ${dmV(p.fimPrev)}.` : '' });
  L.push({ t: 'Quanto costuma durar', a: a?.semDados ? '—' : d(a.dur), d: d(p.dur), x: !p.aberto && u.n !== p.dur ? 'É o meio-termo das últimas, então uma só não muda tudo.' : '' });
  L.push({ t: 'Próxima menstruação', a: a?.prox ? dmV(a.prox) : '—', d: p.pilula ? entre(p.proxDe, p.proxAte) : dmV(p.prox), x: mesmoIni && a?.prox === p.prox ? 'Não mudou porque a conta começa no 1º dia, e ele continua o mesmo.' : '' });
  if (p.fertilDe) L.push({ t: 'Período fértil', a: a ? fx(a) : '—', d: fx(p) }, { t: 'Ovulação provável', a: a?.ovul ? dmV(a.ovul) : '—', d: dmV(p.ovul) });
  aviso('Pronto, refiz as contas', tabMudou(L));
  return true;
}

/* corrigir uma relação ou pílula já anotada, sem apagar */
async function corrige(id, depois) {
  const r = regs().find((x) => x.id === id); if (!r) return;
  const L = r.pilula ? PILS : COMO, v = await chooseDialog({ title: `${r.pilula ? 'Pílula do dia seguinte' : 'Relação'} de ${dmV(r.date)}`, text: r.pilula ? 'Qual foi?' : `Está anotada ${comoFoi(r)}. Como foi?`, options: L.map((c) => ({ label: c[2], value: c[0] })) });
  if (!v) return;
  const y = { ...r }; if (r.pilula) y.tipo = v; else { delete y.dentro; Object.assign(y, COMO.find((c) => c[0] === v)[4]); }
  savePersonal(y); toast('Corrigido ✓ Refiz a conta.'); depois && depois();
}

/* ---------- a pílula do dia seguinte: o que muda daqui para a frente ---------- */
export function abrePilulas(depois, { novo = null } = {}) {
  if (semCiclo()) return;
  const t = todayKey(); let desliga = null;
  const parado = () => { try { return matchMedia('(prefers-reduced-motion: reduce)').matches || document.documentElement.dataset.anim === 'off'; } catch { return false; } };
  const caso = () => { // no dia da pílula, a ovulação já tinha passado? (pela conta do ciclo dela)
    const R = pilulasDela(t), d = novo || R.ultima?.date; if (!d) return { c: 'antes', p: null };
    const C = contextoCiclo(d, t), O = C.prox || C.fimCiclo ? diasOvulacao(C) : []; if (!O.length) return { c: 'antes', p: null };
    const foi = O.filter((o) => diffDays(d, o.k) < 2).reduce((a, o) => a + o.p, 0);
    return { c: foi > 0.5 ? 'depois' : 'antes', p: foi };
  };
  const html = () => {
    const R = pilulasDela(t), p = previsao(t), G = gravidez(t), Q = quandoDesce(t, p), u = R.hist[R.hist.length - 1], K = caso(), tipo = u?.tipo || 'lng';
    const atual = R.aberta && p.pilula && Q ? u : null;
    const semP = atual && G.modo === 'conta' && G.atos.length ? chance({ ...G.C, pilulas: [] }, G.atos, { hoje: t, testes: G.neg ? [G.neg] : [] }).p : null;
    const mudou = atual ? `<section class="cg pd"><h3 class="cg__h">${icon('sparkle', 16)} O que muda agora</h3>
      ${semP != null ? `<p class="pd__k">Chance de gravidez</p><p class="cg__ad"><s>${pct(semP)}</s>${icon('right', 16)}<b>${pct(G.p)}</b></p>${G.p > semP * 0.6 ? '<p class="cg__s">Caiu pouco porque a relação foi muito perto da ovulação, e nessa hora a pílula quase não age. Pergunte numa unidade de saúde sobre o DIU de cobre (até 5 dias depois da relação).</p>' : ''}` : ''}
      <p class="pd__k">Próxima menstruação</p><p class="cg__f">Era para <b>${dmV(p.prox)}</b>. Agora pode vir de <b>${entre(p.proxDe, p.proxAte)}</b>.</p>${grafDescer(Q.L, Q, t)}
      <p class="cg__ag">${icon('shield', 16)}<span><b>Ela não protege as próximas relações.</b> O óvulo pode só ter sido adiado. Use camisinha até descer.</span></p></section>` : '';
    const LP = R.aberta && u ? linhaPilula(u, { hoje: t, prox: R.prox }) : null;
    const al = R.alertas.filter((a) => !/^Você está sem um método/.test(a[2]));
    const conta = `<section class="cg pd n-${R.nivel}"><h3 class="cg__h">${icon('pill', 16)} Quantas você já tomou</h3>${numeroPilulas(R)}${anoPilulas(R)}<p class="cg__s">${frasePilulas(R)}</p></section>`;
    const pad = textoPadrao(R);
    return `${sheetHead(novo ? 'Anotado ✓' : 'Pílula do dia seguinte', { right: '<button class="btn btn--primary btn--sm" data-close>Pronto</button>' })}
    <div class="page page--sheet fz cz cg__pg">
      ${conta}
      ${al.length ? `<section class="cg cg--ag"><h3 class="cg__h">${icon('alert', 16)} ${al.some((a) => a[0] >= 3) ? 'Olhe isto primeiro' : 'Fique de olho'}</h3>${al.map((a) => `<div class="pd__al"><b>${esc(a[2])}</b><p>${esc(a[3])}</p></div>`).join('')}</section>` : ''}
      ${novo ? '' : escalaPilulas(R)}
      ${mudou}
      ${LP ? `<section class="cg pd"><h3 class="cg__h">${icon('clock', 16)} O que vai acontecer com o seu corpo</h3>${linhaHtml(LP)}</section>` : ''}
      <section class="cg pd" data-cenabox><h3 class="cg__h">${icon('eye', 16)} O que ela faz lá dentro</h3>
        <div class="cg__sc">${[['antes', 'Antes de ovular'], ['depois', 'Já tinha ovulado']].map(([v, l]) => `<button type="button" data-caso-b="${v}" class="${v === K.c ? 'is-on' : ''}">${l}</button>`).join('')}</div>
        <div data-cena>${cenaPilula(K.c)}</div><div data-ptx></div>
        <div class="pc__ct"><div data-pts></div><button type="button" class="cg__bt is-g" data-play></button></div>
        ${K.p != null ? `<p class="cg__s">${K.p > 0.85 ? 'Pelo seu calendário, o óvulo provavelmente já tinha saído quando você tomou.' : K.p < 0.15 ? 'Pelo seu calendário, você tomou antes de ovular: é quando ela funciona melhor.' : `Pelo seu calendário não dá para cravar: a chance de o óvulo já ter saído, ou estar saindo, era de cerca de ${Math.round(K.p * 100)}%.`}</p>` : ''}</section>
      ${novo ? escalaPilulas(R) : ''}
      <section class="cg pd"><h3 class="cg__h">${icon('pulse', 16)} Efeitos mais comuns</h3><p class="cg__s">De cada 100 mulheres que tomaram ${tipo === 'upa' ? 'ulipristal' : 'levonorgestrel'}, quantas sentiram:</p>${efeitosHtml(tipo, u?.sint || [])}
        <p class="cg__s">Costumam passar em poucos dias. Ela não deixa infértil e não protege de infecções.</p>${u && R.desde <= 7 ? `<button type="button" class="cg__bt is-g" data-senti>${icon('edit', 16)} Anotar o que estou sentindo</button>` : ''}</section>
      ${R.hist.length ? `<section class="cg pd"><h3 class="cg__h">${icon('list', 16)} Como foi com você</h3>${pad ? `<p class="cg__f">${esc(pad)}</p>` : ''}<ul class="cg__fa">${R.hist.slice(-8).reverse().map((h) => `<li><span>${icon('pill', 16)}</span><div><b>${dmV(h.date)}${h.date.startsWith(R.y) ? '' : ` de ${h.date.slice(0, 4)}`}</b><small>${esc([h.tipo === 'upa' ? 'Ulipristal' : 'Levonorgestrel', h.esperou != null ? (h.esperou === 0 ? 'no mesmo dia da relação' : `${h.esperou} ${h.esperou === 1 ? 'dia' : 'dias'} depois da relação`) : '', h.sint.length ? h.sint.slice(0, 3).map(nomeEfeito).join(', ') : ''].filter(Boolean).join(' · '))}</small></div><em class="${h.mudou != null && Math.abs(h.mudou) > 1 ? 'sobe' : ''}">${h.mudou == null ? (h.veio ? 'desceu' : 'esperando') : Math.abs(h.mudou) <= 1 ? 'veio no dia' : `${h.mudou > 0 ? 'atrasou' : 'adiantou'} ${Math.abs(h.mudou)} dias`}</em></li>`).join('')}</ul></section>` : ''}
      <section class="cg pd"><h3 class="cg__h">${icon('shield', 16)} O que protege de verdade</h3><p class="cg__s">De cada 100 mulheres, quantas engravidam em 1 ano usando:</p>${metodosHtml()}<p class="cg__s">DIU, injeção, pílula e camisinha são de graça no posto de saúde.</p><button type="button" class="cg__bt" data-cons>${icon('bell', 16)} Me lembrar de marcar consulta</button></section>
      <section class="cg pd"><h3 class="cg__h">${icon('stethoscope', 16)} Procure atendimento hoje se tiver</h3><ul class="pd__sos"><li>Dor forte na parte de baixo da barriga, ainda mais semanas depois de tomar. Pode ser gravidez fora do útero.</li><li>Sangramento que encharca um absorvente por hora.</li><li>Desmaio, falta de ar ou inchaço no rosto.</li></ul></section>
      ${novo ? '' : `<button type="button" class="cg__bt pd__add" data-reg="pilula">${icon('plus', 16)} Anotar pílula do dia seguinte</button>`}
      <details class="cg__fo"><summary>De onde vêm essas informações</summary><p>Repetir a pílula: critérios médicos da Organização Mundial da Saúde (2025) e consórcio europeu de contracepção de emergência (2026). Uso de rotina: protocolo do Ministério da Saúde e revisão Cochrane (2014). Efeitos: bulas do levonorgestrel 1,5 mg e do ulipristal na agência dos Estados Unidos (FDA). Quanto evita: Organização Mundial da Saúde (Lancet, 1998). Métodos: falha no uso comum em 1 ano.</p></details>
      <p class="fhelp">${icon('lock', 12)} Só você vê. Não é diagnóstico e não substitui o médico. Se a relação não foi por vontade sua, procure um hospital ou ligue 180: o atendimento é gratuito e sigiloso.</p>
    </div>`;
  };
  openSheet({ className: 'sheet--tall', html: html(), onClose: () => { desliga && desliga(); depois && depois(); }, onMount: (s) => {
    const liga = () => {
      desliga && desliga(); desliga = ligaCena(s.el.querySelector('[data-cenabox]'), caso().c, { parado: parado() });
      s.el.querySelectorAll('[data-reg]').forEach((b) => (b.onclick = () => { s.close(); registrar('pilula', depois); }));
      const se = s.el.querySelector('[data-senti]'); if (se) se.onclick = () => abreDia(t, () => { s.set(html()); liga(); });
      s.el.querySelector('[data-cons]').onclick = () => { lembrete('Marcar consulta para escolher um método', 1); toast('Combinado: te lembro amanhã às 9h ✓'); };
    };
    liga();
  } });
}

/* ---------- a conta explicada: porcentagem, desenho, motivos, o que fazer, e se… ---------- */
export function abreChance(depois, { novo = false } = {}) {
  if (semCiclo()) return;
  const t = todayKey(); let sd = t, sc = 'dentro';
  const html = () => {
    const G = gravidez(t), conta = G.modo === 'conta', tem = G.atos?.length > 0, C = G.C;
    if (!conta && G.modo !== 'hormonio') return `${sheetHead('Chance de gravidez')}<div class="page page--sheet fz cz">${cartaoChance(G)}</div>`;
    const N = tem ? nivel(G.p) : null, fatores = [];
    if (tem) {
      const A = G.maior;
      if (conta) fatores.push(['calendar', 'O dia', G.rel > 6 ? 'Bem antes da ovulação prevista' : G.rel > 0 ? `${G.rel} ${G.rel === 1 ? 'dia' : 'dias'} antes da ovulação prevista (${dmV(G.ov)})` : G.rel === 0 ? `No dia da ovulação prevista (${dmV(G.ov)})` : `${-G.rel} ${G.rel === -1 ? 'dia' : 'dias'} depois da ovulação prevista (${dmV(G.ov)})`, G.rel >= 0 && G.rel <= 5 ? 'sobe' : 'desce']);
      fatores.push(['heart', 'Como foi', { true: 'Camisinha: corta cerca de 13 vezes' }[!!A.protegido] || (A.dentro === false ? 'Ejaculou fora: corta cerca de 8 vezes' : A.dentro ? 'Ejaculou dentro, sem proteção: a chance cheia do dia' : 'Sem proteção, sem certeza: conto como dentro'), A.protegido || A.dentro === false ? 'desce' : 'sobe']);
      if (G.atos.length > 1) fatores.push(['list', 'Quantas vezes', `${G.atos.length} relações ${conta ? 'neste ciclo' : 'nos últimos 30 dias'}, somadas`, 'sobe']);
      if (G.eficaz) fatores.push(['shield', 'Seu método', G.esqueceu ? 'Pílula esquecida: conto como sem o método' : `${G.metodo.nome.split(' (')[0]}: corta cerca de ${Math.round(1 / C.fMetodo)} vezes`, G.esqueceu ? 'sobe' : 'desce']);
      if (G.pilula && conta) { const s0 = chance({ ...C, pilulas: [] }, G.atos, { hoje: t, testes: G.neg ? [G.neg] : [] }).p; fatores.push(['pill', 'Pílula do dia seguinte', `Sem ela seria ${pct(s0)}`, G.p < s0 ? 'desce' : 'sobe']); }
      if (conta && G.neg) fatores.push(['flask', 'Teste negativo', `Feito em ${dmV(G.neg.date)}${G.neg.date < G.teste.cedo ? ': ainda era cedo, vale pouco' : ''}`, 'desce']);
      if (conta && G.prev.atraso) fatores.push(['clock', 'Atraso', `${G.prev.atraso} ${G.prev.atraso === 1 ? 'dia' : 'dias'} depois do previsto`, 'sobe']);
    }
    const futuro = conta && tem ? [
      ['droplet', 'Se a menstruação descer', 'quase zero'],
      ...[G.teste.cedo, G.teste.certeza].filter((k) => k >= t).map((k) => ['flask', `Teste negativo em ${dmV(k)}`, pct(chance(C, G.atos, { hoje: k, testes: [{ date: k, teste: 'neg' }] }).p)]),
      ...(addDays(C.prox, 5) > t && !G.pilula ? [['clock', `Sem descer até ${dmV(addDays(C.prox, 5))}, sem teste`, pct(chance(C, G.atos, { hoje: addDays(C.prox, 5) }).p)]] : []),
    ] : [];
    const dias14 = Array.from({ length: 14 }, (_, i) => addDays(t, i)), simP = conta ? chancePorDia(C, sd, sd)[0].p * (sc === 'cam' ? FATOR.camisinha : sc === 'fora' ? FATOR.fora : 1) : 0;
    const melhores = conta && G.objetivo === 'quero' ? chancePorDia(C, t, addDays(t, 40)).filter((x) => x.p >= 0.08).map((x) => x.k) : [];
    const ob = G.objetivo;
    return `${sheetHead(novo ? 'Anotado ✓' : 'Chance de gravidez', { right: '<button class="btn btn--primary btn--sm" data-close>Pronto</button>' })}
    <div class="page page--sheet fz cz cg__pg">
      ${tem ? `<section class="cg n-${N.k}"><h3 class="cg__h">${icon('heart', 16)} Chance de gravidez agora</h3><div class="cg__n"><b>${pct(G.p)}</b><em>${N.t}</em><span class="cg__masc">${sininho(G.p >= 0.1 && ob !== 'quero' ? 'desconfiado' : 'amor', { size: 58 })}</span></div>${regua(G.p, G)}<p class="cg__f">${esc(G.frase)}</p>${G.de != null && G.ate - G.de > 0.02 ? `<p class="cg__s">Como ninguém sabe o dia exato da ovulação, ela pode estar entre <b>${pct(G.de)}</b> e <b>${pct(G.ate)}</b>.</p>` : ''}${cem(G.p)}</section>
      ${G.agora ? `<section class="cg cg--ag"><h3 class="cg__h">${icon('flag', 16)} O que fazer agora</h3><p class="cg__f">${esc(G.agora.t)}</p>${G.daTempo && conta && G.rel >= -1 && G.rel <= 2 ? '<p class="cg__s">Como foi muito perto da ovulação, pergunte sobre o ulipristal ou o DIU de cobre: nessa hora funcionam melhor que o levonorgestrel. No posto de saúde a pílula é de graça.</p>' : G.daTempo ? '<p class="cg__s">No posto de saúde ela é de graça e não precisa de receita.</p>' : ''}${G.daTempo ? `<button type="button" class="cg__bt" data-tomei>${icon('pill', 16)} Já tomei a pílula</button>` : ''}</section>` : ''}
      ${conta ? `<section class="cg"><h3 class="cg__h">${icon('eye', 16)} Eles se encontram?</h3>${encontro({ ato: G.maior.date, ovs: G.ovs, pil: G.pilula?.date, hoje: t })}</section>` : ''}
      <section class="cg"><h3 class="cg__h">${icon('list', 16)} Por que esse número</h3><ul class="cg__fa">${fatores.map(([ic, a, b, d]) => `<li><span>${icon(ic, 16)}</span><div><b>${esc(a)}</b><small>${esc(b)}</small></div><em class="${d}">${d === 'sobe' ? 'aumenta' : 'diminui'}</em></li>`).join('')}</ul></section>
      ${futuro.length ? `<section class="cg"><h3 class="cg__h">${icon('chart', 16)} Como isso pode mudar</h3><ul class="cg__fu">${futuro.map(([ic, a, b]) => `<li>${icon(ic, 16)}<span>${esc(a)}</span><b>${esc(b)}</b></li>`).join('')}</ul></section>` : ''}` : ''}
      ${conta ? `<section class="cg"><h3 class="cg__h">${icon('sparkle', 16)} E se…?</h3><p class="cg__s">Veja a chance de uma relação antes de ela acontecer.</p>
        <div class="cg__sd">${dias14.map((k) => `<button type="button" data-sd="${k}" class="${k === sd ? 'is-on' : ''}"><small>${k === t ? 'hoje' : diaSem(k)}</small><b>${Number(k.slice(8))}</b></button>`).join('')}</div>
        <div class="cg__sc">${[['dentro', 'Dentro'], ['fora', 'Fora'], ['cam', 'Camisinha']].map(([v, l]) => `<button type="button" data-sc="${v}" class="${v === sc ? 'is-on' : ''}">${l}</button>`).join('')}</div>
        <p class="cg__sr"><b>${pct(simP)}</b> <span>${nivel(simP).t.toLowerCase()} · ${diaSem(sd)}, ${dmV(sd)}</span></p></section>` : ''}
      <section class="cg"><h3 class="cg__h">${icon('target', 16)} O que você quer agora?</h3><div class="cg__sc">${[['evitar', 'Não engravidar'], ['quero', 'Engravidar']].map(([v, l]) => `<button type="button" data-ob="${v}" class="${v === ob ? 'is-on' : ''}">${l}</button>`).join('')}</div>${melhores.length ? `<p class="cg__f">Seus melhores dias: <b>${entre(melhores[0], melhores[melhores.length - 1])}</b>. Relação dia sim, dia não nessa faixa já é o bastante.</p>` : ob === 'quero' && conta ? '<p class="cg__f">Os melhores dias deste ciclo já passaram. Quando descer, eu mostro os próximos.</p>' : ''}</section>
      <details class="cg__fo"><summary>De onde vêm essas contas</summary><p>A chance de cada dia vem de um estudo que acompanhou 221 mulheres tentando engravidar (Wilcox, New England Journal of Medicine, 1995): de 10% cinco dias antes da ovulação até 33% no dia. O dia da sua ovulação é estimado pelo seu calendário e pela variação dos seus ciclos. Camisinha, ejacular fora e métodos usam as falhas do uso comum em um ano. A pílula do dia seguinte segue o estudo da Organização Mundial da Saúde (Lancet, 1998) e o de Brache (2013), que mostrou que ela quase não age quando a ovulação já começou. O teste segue Wilcox (JAMA, 2001).</p></details>
      <p class="fhelp">${icon('lock', 12)} Só você vê. É uma estimativa: <b>não serve para evitar gravidez</b>, não é diagnóstico e não substitui o médico. Só o teste confirma. Se a relação não foi por vontade sua, procure um hospital ou ligue 180: o atendimento é gratuito e sigiloso.</p>
    </div>`;
  };
  openSheet({ className: 'sheet--tall', html: html(), onClose: () => depois && depois(), onMount: (s) => {
    const re = () => { const y = s.el.querySelector('.page')?.scrollTop || 0, y2 = s.el.scrollTop; s.set(html()); const g = s.el.querySelector('.page'); if (g) g.scrollTop = y; s.el.scrollTop = y2; };
    s.el.querySelectorAll('[data-sd]').forEach((b) => (b.onclick = () => { const x = s.el.querySelector('.cg__sd').scrollLeft; sd = b.dataset.sd; re(); s.el.querySelector('.cg__sd').scrollLeft = x; }));
    s.el.querySelectorAll('[data-sc]').forEach((b) => (b.onclick = () => { sc = b.dataset.sc; re(); }));
    s.el.querySelectorAll('[data-ob]').forEach((b) => (b.onclick = () => { salvaObjetivo(b.dataset.ob); re(); }));
    s.el.querySelectorAll('[data-reg]').forEach((b) => (b.onclick = () => { s.close(); registrar(b.dataset.reg, depois); }));
    const tm = s.el.querySelector('[data-tomei]'); if (tm) tm.onclick = () => { s.close(); registrar('pilula', depois); };
    const m = s.el.querySelector('.cg__masc [data-snh]'); if (m) { alive(); vivo(m, { gestos: ['pisca', 'sim'], cada: [4, 8] }); }
  } });
}

/* "foi menstruação" (guarda a confirmação) ou "foi escape" (os dias seguidos daquele início viram escape) */
export function confirmaSangue(acao, ini) {
  const it = personal.items.find((x) => x.id === 'ciclo-confirma');
  if (acao === 'men') return savePersonal({ id: 'ciclo-confirma', kind: 'cicloConfirma', ks: [...new Set([...(it?.ks || []), ini])].slice(-60) });
  const dias = new Set(diasMenstru());
  for (let k = ini; dias.has(k); k = addDays(k, 1)) {
    regs().filter((x) => x.date === k && x.menstru).forEach((x) => removePersonal(x.id));
    const r = regs().find((x) => x.date === k && !x.menstru && !x.sexo && !x.pilula && !x.teste);
    const set = new Set(r?.sintomas || []); ['fluxoleve', 'fluxomedio', 'fluxoforte', 'coagulos'].forEach((f) => set.delete(f)); set.add('escape');
    savePersonal({ ...(r || { kind: 'ciclo', date: k }), sintomas: [...set], nega: r?.nega || [] });
  }
  return null;
}

/* ---------- fim da menstruação: "parou hoje" ----------
   O último dia ganha fim:true. Com isso a duração média conta só menstruação que terminou de verdade
   e a previsão de quando para (e de quando vem a próxima) fica cada vez mais certa. */
export function parouEm(k, ini = previsao().aberto?.ini) {
  if (!ini || k < ini) return false;
  const men = regs().filter((x) => x.menstru);
  for (let d = ini; d <= k; d = addDays(d, 1)) if (!men.some((x) => x.date === d)) savePersonal({ kind: 'ciclo', date: d, menstru: true });
  // marcou dias depois do fim que ela disse: saem (no máximo 15 dias depois do início)
  men.filter((x) => x.date > k && x.date <= addDays(ini, 15)).forEach((x) => { let ok = true; for (let d = addDays(k, 1); d < x.date; d = addDays(d, 1)) if (!men.some((y) => y.date === d)) ok = false; if (ok) removePersonal(x.id); });
  regs().filter((x) => x.menstru && x.date >= ini && x.date <= k).forEach((x) => { if (x.date === k ? !x.fim : x.fim) { const y = { ...x }; if (x.date === k) y.fim = true; else delete y.fim; savePersonal(y); } });
  return true;
}
/* o período (início) que contém o dia k */
function periodosDe(k) { return estatisticaCiclo().periodos.find((x) => x.ini <= k && x.fim >= k) || null; }
export function aindaDesce(hoje = todayKey()) {
  const ab = previsao(hoje).aberto; if (!ab) return false;
  for (let d = addDays(ab.fim, 1); d <= hoje; d = addDays(d, 1)) savePersonal({ kind: 'ciclo', date: d, menstru: true });
  return true;
}

/* ---------- a conversa do dia (uma boa ginecologista pergunta e liga ontem com hoje) ---------- */
const conversaIt = () => personal.items.find((x) => x.id === 'ciclo-conversa') || { r: {}, adia: {} };
const salvaConversa = (fn) => { const c = conversaIt(); const n = { r: { ...(c.r || {}) }, adia: { ...(c.adia || {}) } }; fn(n); const ks = Object.keys(n.r); if (ks.length > 300) ks.slice(0, ks.length - 300).forEach((k) => delete n.r[k]); savePersonal({ id: 'ciclo-conversa', kind: 'cicloConversa', ...n }); };
const CONSULTA = /gineco|preventivo|papanicolau|ultrass|transvaginal|mamograf|obstetr|consulta|exame|m[eé]dic/i;
export function conversaHoje(hoje = todayKey()) {
  const c = conversaIt();
  const consultas = personal.items.filter((x) => x.date && !x.kind && (!x.repeat || x.repeat === 'none') && x.date < hoje && x.date >= addDays(hoje, -3) && (x.cat === 'saude' || CONSULTA.test(x.title || '')) && CONSULTA.test(x.title || '') && !/rem[eé]dio|comprimido/i.test(x.title || '')).map((x) => ({ id: x.id, title: x.title, date: x.date }));
  let cu = []; try { cu = cuidados(); } catch { /* ok */ }
  return perguntas({ hoje, regs: regs(), previsao: previsao(hoje), respostas: c.r || {}, adiados: c.adia || {}, cuidados: cu, consultas });
}
/* o registro de sintomas do dia (sem mexer na menstruação, relação etc.) */
function gravaSint(dia, fn) {
  const r = regs().find((x) => x.date === dia && !x.menstru && !x.sexo && !x.pilula && !x.teste);
  const set = new Set(r?.sintomas || []), nega = new Set(r?.nega || []), notas = (r?.notas || []).slice();
  fn(set, nega, notas);
  for (const k of set) nega.delete(k);
  const it = { ...(r || { kind: 'ciclo', date: dia }), sintomas: [...set], nega: [...nega] };
  if (notas.length) it.notas = notas.slice(-5); else delete it.notas;
  if (set.size) delete it.bem;
  if (r && !set.size && !nega.size && !notas.length && !it.bem) removePersonal(r.id); else savePersonal(it);
}
const lembrete = (title, dias, hora = '09:00') => savePersonal({ title, date: addDays(todayKey(), dias), time: hora, repeat: 'none', cat: 'saude', remind: 'auto' });
export async function respondeConversa(q, v, depois) {
  const t = todayKey(), marca = (fn) => salvaConversa((n) => fn(n));
  if (q.tipo === 'fim') {
    const ini = q.ini || previsao().aberto?.ini || t, ontem = addDays(t, -1);
    const fecha = (k) => { parouEm(k, ini); marca((n) => { n.r[q.id] = 'parou'; }); const p = previsao(); toast(`Anotado: parou ${k === t ? 'hoje' : k === ontem ? 'ontem' : `dia ${fmt(k)}`} ✓ Duração média: ${p.dur} dias`); };
    if (v === 'fim-hoje') fecha(t);
    else if (v === 'fim-ontem') fecha(ontem < ini ? ini : ontem);
    else if (v === 'desce') { aindaDesce(t); marca((n) => { n.r[q.id] = v; }); toast('Anotado: ainda descendo ✓ Quando parar, me avisa aqui.'); }
    else if (v === 'fim-outro') {
      const html = `<div class="dialog"><h3>Em que dia parou?</h3><p class="fhelp">Escolha o último dia em que desceu (começou em ${fmt(ini)}).</p><input class="input" type="date" data-dt min="${ini}" max="${t}" value="${t}"><button class="btn btn--primary btn--block" data-ok>Salvar</button><button class="btn btn--ghost btn--block" data-close>Cancelar</button></div>`;
      openSheet({ className: 'sheet--dialog', html, onMount: (s) => { s.el.querySelector('[data-ok]').onclick = () => { const k = s.el.querySelector('[data-dt]').value; if (!k || k < ini || k > t) return toast(`Escolha um dia entre ${fmt(ini)} e hoje.`); s.close(); fecha(k); depois && depois(); }; } });
      return null;
    }
    return depois && depois();
  }
  marca((n) => { n.r[q.id] = v; if (v === 'depois') n.adia[q.id] = addDays(t, 30); });
  if (q.tipo === 'evo') {
    gravaSint(t, (set, nega) => { if (v === 'igual' || v === 'pior') set.add(q.s); else if (v === 'sumiu') nega.add(q.s); });
    const c = conselhoEvolucao(q, v);
    if (c.alerta || c.consulta) {
      const ok = await confirmDialog({ title: c.t, text: c.d, ok: c.consulta ? 'Lembrar de marcar consulta' : 'Ver quando procurar ajuda', cancel: 'Agora não' });
      if (ok && c.consulta) { lembrete('Marcar consulta', 1, '10:00'); toast('Lembrete criado para amanhã às 10h ✓'); }
      else if (ok) import('./saude/tela.js').then((m) => m.openGuia()).catch(() => {});
    } else toast(c.t);
  } else if (q.tipo === 'cons') {
    if (v === 'exames') { lembrete('Fazer os exames pedidos', 2); toast('Deixei um lembrete para daqui a 2 dias ✓ Quando sair o resultado, anote em Minha saúde.'); }
    else if (v === 'retorno') {
      const m = await chooseDialog({ title: 'Quando é o retorno?', options: [{ label: 'Em 1 mês', value: 30 }, { label: 'Em 3 meses', value: 90 }, { label: 'Em 6 meses', value: 182 }, { label: 'Em 1 ano', value: 365 }] });
      if (m) { lembrete('Retorno da consulta', Number(m) - 7, '10:00'); toast('Te lembro uma semana antes para marcar ✓'); }
    } else if (v === 'naofui') { const ok = await confirmDialog({ title: 'Quer remarcar?', text: 'Eu abro o lembrete para você mudar a data.', ok: 'Remarcar', cancel: 'Agora não' }); if (ok) import('./views/personal.js').then((m) => m.openPersonalEditor(q.item)).catch(() => {}); }
    else toast('Que bom 💗 Anotado.');
  } else if (q.tipo === 'prev') {
    if (v === 'fiz') {
      const html = `<div class="dialog"><h3>Quando você fez?</h3><p class="fhelp">Pode ser aproximado. Eu calculo quando é o próximo.</p><input class="input" type="date" data-dt max="${t}" value="${t}"><button class="btn btn--primary btn--block" data-ok>Salvar</button><button class="btn btn--ghost btn--block" data-close>Cancelar</button></div>`;
      openSheet({ className: 'sheet--dialog', html, onMount: (s) => { s.el.querySelector('[data-ok]').onclick = () => { const d = s.el.querySelector('[data-dt]').value; if (d) { marcaCuidado('preventivo', d); toast('Anotado ✓ Eu te lembro do próximo.'); } s.close(); depois && depois(); }; } });
      return null;
    }
    if (v === 'lembrar') { lembrete('Marcar meu exame de rotina', 3, '10:00'); toast('Lembrete criado ✓ (na tela bloqueada aparece só "exame de rotina")'); }
  }
  return depois && depois();
}
/** "com suas palavras": o texto vira sintomas marcados no dia (e fica guardado, só para ela) */
export function escreveuHoje(txt, dia = todayKey()) {
  const L = lerTexto(txt);
  gravaSint(dia, (set, nega, notas) => { L.sim.forEach((k) => set.add(k)); L.nao.forEach((k) => { if (!set.has(k)) nega.add(k); }); if (txt.trim()) notas.push(txt.trim().slice(0, 400)); });
  return L;
}
function cardConversa() {
  let Q = []; try { Q = conversaHoje(); } catch (e) { console.warn('conversa', e); }
  const q = Q[0];
  const ic = !q ? 'heart' : q.tipo === 'fim' ? 'droplet' : q.tipo === 'evo' ? 'pulse' : q.tipo === 'cons' ? 'stethoscope' : 'shield';
  return `<section class="cv" data-cv-card>
    ${q ? `<div class="cv__q"><span class="cv__ic">${icon(ic, 18)}</span><div><b>${esc(q.t)}</b><small>${esc(q.d)}</small></div></div>
    <div class="cv__ops">${q.ops.map(([v, l]) => `<button type="button" data-cv="${esc(v)}">${esc(l)}</button>`).join('')}</div>${Q.length > 1 ? `<p class="cv__mais">Depois disso, mais ${Q.length - 1} ${Q.length - 1 === 1 ? 'pergunta' : 'perguntas'} rapidinha${Q.length - 1 === 1 ? '' : 's'}.</p>` : ''}`
    : `<div class="cv__q"><span class="cv__ic">${icon(ic, 18)}</span><div><b>Como você está hoje?</b><small>Me conta do seu jeito. Eu entendo e anoto pra você, e amanhã pergunto se melhorou.</small></div></div>`}
    <form class="cv__txt" data-cv-form><input class="input" name="t" maxlength="400" autocomplete="off" placeholder="${q ? 'Ou escreva como você está…' : 'Ex.: acordei com cólica e sem enjoo'}" aria-label="Escreva como você está"><button class="btn btn--primary btn--sm" aria-label="Enviar">${icon('right', 16)}</button></form>
  </section>`;
}
function ligaConversa(el, re) {
  el.querySelectorAll('[data-cv]').forEach((b) => (b.onclick = () => { const q = conversaHoje()[0]; if (q) respondeConversa(q, b.dataset.cv, re); }));
  const f = el.querySelector('[data-cv-form]');
  if (f) f.onsubmit = async (ev) => {
    ev.preventDefault(); const txt = f.t.value.trim(); if (!txt) return;
    const L = escreveuHoje(txt);
    const nome = (ks) => ks.map((k) => (SINTOMAS[k] || k).toLowerCase()).join(', ');
    await confirmDialog({ title: L.sim.length ? 'Entendi 💗' : 'Guardei o que você escreveu 💗', html: `${L.sim.length ? `<p>Anotei hoje: <b>${esc(nome(L.sim))}</b>.</p>` : '<p>Não reconheci um sintoma da lista nesse texto, mas ficou guardado no seu dia (só você vê). Se quiser, marque em <b>Sintomas</b>.</p>'}${L.nao.length ? `<p>E que você <b>não</b> teve: ${esc(nome(L.nao))}.</p>` : ''}${L.sim.some((k) => INCOMODA[k]) ? '<p>Amanhã eu pergunto se melhorou.</p>' : ''}`, ok: 'Ok', cancel: L.sim.length ? 'Corrigir' : 'Marcar sintomas' }).then((ok) => { if (!ok) abreDia(todayKey(), re); });
    re();
  };
}

/* ---------- um dia: tudo em um lugar só ----------
   Sintoma não depende de menstruação: muita mulher não menstrua (DIU hormonal, implante, pílula contínua,
   menopausa, gravidez, amamentação) e sente cólica, dor de cabeça, ansiedade, corrimento… Por isso o dia
   começa por "sangramento hoje: não / escape / menstruação" (já em "não") e o fluxo só aparece se menstruou.
   "Estou bem hoje" também é um registro: é ele que mostra quantos dias passam sem sintoma. */
const SANGUE = ['fluxoleve', 'fluxomedio', 'fluxoforte', 'coagulos'];
export function abreDia(dia, depois) {
  const t = todayKey(), p = previsao(), foto = fotoCiclo(), menAntes = diasMenstru().join();
  const semMen = !!p.semMenstruar, metNome = semMen ? metodoDe(p.metodo.id).nome : '';
  const doDia = () => regs().filter((x) => x.date === dia);
  const regS = () => doDia().find((x) => !x.menstru && !x.sexo && !x.pilula && !x.teste);
  const MD = metodoDe(p.metodo?.id);
  /* relação, teste, pílula e remédios do dia: tudo salva na hora e entra nas contas */
  const op = (at, v, on, l, ic, cor) => `<button type="button" class="cz__chip${on ? ' is-on' : ''}" style="--c:${cor}" aria-pressed="${on}" ${at}="${esc(v)}">${icon(on ? 'check' : ic, 15)}${esc(l)}</button>`;
  const secTomou = () => {
    const R = doDia(), pi = R.find((x) => x.pilula), sx = R.find((x) => x.sexo), te = R.find((x) => x.teste), L = pilulaLog(), T = regS()?.tomou || [];
    const rem = personal.items.filter((x) => x.kind === 'remedio' && x.nome && !(MD.diario && ehAnticoncepcional(x))).flatMap((r) => dosesDoDia(r, dia).map((d) => ({ r, ...d })));
    const emPausa = p.pausa && pausaDoMetodo(p.metodo, dia)?.emPausa, naoBase = T.filter((n) => !AVULSOS.includes(n)), sc = sx ? (sx.protegido ? 'cam' : sx.dentro ? 'dentro' : sx.dentro === false ? 'fora' : 'ns') : '';
    return `<h4 class="cz__gh">Pílula e remédios</h4>
      <div class="cd__rem">
        <button type="button" class="cd__rl${pi ? ' is-on' : ''}" aria-pressed="${!!pi}" data-pds>${icon('pill', 18)}<span><b>Pílula do dia seguinte</b><small>${pi ? 'Anotada. Toque para desfazer.' : 'Toque se tomou neste dia'}</small></span><i>${icon(pi ? 'check' : 'plus', 16)}</i></button>
        ${pi ? `<div class="cz__chips">${PILS.map(([v, ic, l]) => op('data-pdt', v, (pi.tipo || 'lng') === v, l.replace(' ou não sei', ''), ic, '#A65300')).join('')}</div><p class="fhelp">Diad, Postinor e Pozato são levonorgestrel.</p><button type="button" class="cg__bt is-g" data-pdv>${icon('eye', 16)} Ver o que muda no meu corpo</button>` : ''}
        ${MD.diario && !emPausa ? `<div class="cd__rl"><span class="cd__ri">${icon('calendar', 18)}</span><span><b>Anticoncepcional</b><small>${L.tomadas.includes(dia) ? 'Tomado' : L.esquecimentos.some((e) => e.date === dia) ? 'Esquecido' : 'Não ficou anotado'}</small></span><span class="cd__r2"><button type="button" class="${L.tomadas.includes(dia) ? 'is-on' : ''}" data-act="1">Tomei</button><button type="button" class="${L.esquecimentos.some((e) => e.date === dia) ? 'is-on' : ''}" data-act="0">Esqueci</button></span></div>` : ''}
        ${rem.map((x) => `<button type="button" class="cd__rl${x.s === 'tomei' ? ' is-on' : ''}" aria-pressed="${x.s === 'tomei'}" data-dose="${esc(`${x.r.id}|${x.h}`)}">${icon('bell', 18)}<span><b>${esc(x.r.nome)}</b><small>${x.h}${x.s === 'tomei' ? ' · tomou' : x.s === 'pulei' ? ' · pulou' : ''}</small></span><i>${icon(x.s === 'tomei' ? 'check' : 'plus', 16)}</i></button>`).join('')}
      </div>
      <p class="fhelp">Tomou outro remédio?</p>
      <div class="cz__chips">${[...AVULSOS, ...naoBase].map((n) => op('data-av', n, T.includes(n), n, 'pill', '#0E8C8A')).join('')}</div>
      <form class="cv__txt cd__txt" data-rem><input class="input" name="t" maxlength="40" autocomplete="off" placeholder="Escreva o nome do remédio" aria-label="Nome do remédio"><button class="btn btn--primary btn--sm" aria-label="Anotar remédio">${icon('plus', 16)}</button></form>
      <h4 class="cz__gh">Relação</h4>
      <div class="cz__chips">${COMO.map(([v, ic, l]) => op('data-sx', v, sc === v, l.replace('Sem proteção, ', '').replace(/^e/, 'E').replace(/^não sei/, 'Sem proteção, não sei'), ic, '#D6336C')).join('')}</div>
      <h4 class="cz__gh">Teste de gravidez</h4>
      <div class="cz__chips">${op('data-te', 'neg', te?.teste === 'neg', 'Negativo', 'flask', '#0E8C8A')}${op('data-te', 'pos', te?.teste === 'pos', 'Positivo', 'flask', '#D6336C')}</div>`;
  };
  const html = () => {
    const R = doDia(), men = R.some((x) => x.menstru), sel = new Set(R.flatMap((x) => x.sintomas || [])), bem = !!regS()?.bem;
    const sang = men ? 'men' : sel.has('escape') ? 'esc' : 'nao';
    const chip = (k, l, ic, cor) => `<button type="button" class="cz__chip${sel.has(k) ? ' is-on' : ''}" style="--c:${cor}" data-k="${k}">${icon(ic, 15)}${esc(l)}</button>`;
    const grupos = GRUPOS_S.filter(([g]) => g !== 'Fluxo');
    const [, corF, F] = GRUPOS_S.find(([g]) => g === 'Fluxo');
    const nSint = [...sel].filter((k) => !SANGUE.includes(k) && k !== 'escape').length;
    return `${sheetHead(dia === t ? 'Hoje' : fmtLongo(dia), { right: '<button class="btn btn--primary btn--sm" data-close>Pronto</button>' })}
    <div class="page page--sheet fz cz cd">
      <p class="cd__intro">${icon('info', 14)} <span>Não precisa estar menstruada para anotar. Marque só o que aconteceu${semMen ? ` (com ${esc(metNome.split(' (')[0])}, é comum não menstruar)` : ''}.</span></p>
      <h4 class="cz__gh">Sangramento ${dia === t ? 'hoje' : 'neste dia'}</h4>
      <div class="cd__sg" role="radiogroup">
        <button type="button" data-sg="nao" class="${sang === 'nao' ? 'is-on' : ''}" role="radio" aria-checked="${sang === 'nao'}">${icon('check', 15)}Não</button>
        <button type="button" data-sg="esc" class="${sang === 'esc' ? 'is-on' : ''}" role="radio" aria-checked="${sang === 'esc'}">${icon('droplet', 15)}Escape</button>
        <button type="button" data-sg="men" class="${sang === 'men' ? 'is-on' : ''}" role="radio" aria-checked="${sang === 'men'}">${icon('droplet', 15)}Menstruação</button>
      </div>
      ${sang === 'men' ? `<div class="cz__chips cd__fluxo">${Object.entries(F).filter(([k]) => k !== 'escape').map(([k, [l, ic]]) => chip(k, k === 'coagulos' ? l : `Fluxo ${l.toLowerCase()}`, ic, corF)).join('')}</div>
        <button type="button" class="cd__ult${R.some((x) => x.menstru && x.fim) ? ' is-on' : ''}" data-ult>${icon(R.some((x) => x.menstru && x.fim) ? 'check' : 'flag', 16)}<span><b>${dia === t ? 'Hoje foi o último dia' : 'Foi o último dia'}</b><small>${R.some((x) => x.menstru && x.fim) ? 'Anotado: a menstruação parou aqui.' : 'Toque quando parar de descer: assim eu aprendo quanto dura a sua.'}</small></span></button>`
        : sang === 'esc' ? '<p class="fhelp">Escape é um sangramento pequeno fora da menstruação (borra, mancha na calcinha). Não conta como menstruação na previsão.</p>' : ''}
      ${secTomou()}
      <h4 class="cz__gh">O que sentiu</h4>
      <button type="button" class="cd__bem${bem ? ' is-on' : ''}" data-bem>${icon(bem ? 'check' : 'sun', 18)}<span><b>Estou bem, sem sintomas</b><small>${bem ? 'Anotado. Toque de novo para desfazer.' : 'Dia tranquilo também conta: ajuda a ver o que é normal para você.'}</small></span></button>
      <div class="cd__sint${bem ? ' is-off' : ''}">
      ${grupos.map(([g, cor, o]) => `<h4 class="cz__gh">${esc(g === 'Humor' ? 'Como você está' : g)}</h4><div class="cz__chips">${Object.entries(o).map(([k, [l, ic]]) => chip(k, l, ic, cor)).join('')}</div>`).join('')}
      </div>
      <h4 class="cz__gh">Com suas palavras</h4>
      <form class="cv__txt cd__txt" data-txt><input class="input" name="t" maxlength="400" autocomplete="off" placeholder="Ex.: acordei com cólica e enjoada" aria-label="Escreva como você está"><button class="btn btn--primary btn--sm" aria-label="Anotar">${icon('right', 16)}</button></form>
      ${(regS()?.notas || []).length ? `<div class="cd__notas">${regS().notas.map((n) => `<p>“${esc(n)}”</p>`).join('')}</div>` : ''}
      <p class="fhelp cd__fim">${nSint ? `${nSint} ${nSint === 1 ? 'sintoma anotado' : 'sintomas anotados'}. ` : ''}Tudo fica salvo na hora e só você vê.</p>
    </div>`;
  };
  // grava o registro de sintomas do dia (sem mexer na menstruação, relação etc.)
  const grava = (fn) => {
    const r = regS(), set = new Set(r?.sintomas || []), nega = (r?.nega || []).slice(); let bem = !!r?.bem;
    bem = fn(set, nega, bem) ?? bem;
    const resto = (r?.notas || []).length || (r?.tomou || []).length; // o que ela escreveu e os remédios não somem junto com o sintoma
    if (r && !set.size && !nega.length && !bem && !resto) removePersonal(r.id);
    else if (set.size || nega.length || bem || resto) { const it = { ...(r || { kind: 'ciclo', date: dia }), sintomas: [...set], nega }; if (bem) it.bem = true; else delete it.bem; savePersonal(it); }
  };
  openSheet({
    className: 'sheet--tall', html: html(),
    onClose: () => { depois && depois(); if (dia !== t && diasMenstru().join() !== menAntes) mostraMudanca(foto); },
    onMount: (s) => {
      const re = () => { const y = s.el.querySelector('.page')?.scrollTop || 0; s.set(html()); bind(); const pg = s.el.querySelector('.page'); if (pg) pg.scrollTop = y; };
      const bind = () => {
        s.el.querySelectorAll('[data-sg]').forEach((b) => (b.onclick = () => {
          const v = b.dataset.sg, menR = doDia().filter((x) => x.menstru);
          if (v === 'men') { if (!menR.length) savePersonal({ kind: 'ciclo', date: dia, menstru: true }); aplicaFins(); grava((set, n, bem) => { set.delete('escape'); return bem; }); }
          else {
            menR.forEach((x) => removePersonal(x.id)); if (menR.length) aplicaFins([dia]);
            grava((set, n, bem) => { SANGUE.forEach((k) => set.delete(k)); if (v === 'esc') set.add('escape'); else set.delete('escape'); return bem; });
          }
          re();
        }));
        const tira = (f) => doDia().filter(f).forEach((x) => removePersonal(x.id)), cada = (sel, fn) => s.el.querySelectorAll(sel).forEach((b) => (b.onclick = () => fn(b)));
        cada('[data-pds]', () => { if (doDia().some((x) => x.pilula)) tira((x) => x.pilula); else { savePersonal({ kind: 'ciclo', date: dia, pilula: true, tipo: 'lng' }); toast('Pílula do dia seguinte anotada ✓ Refiz as contas.'); } re(); });
        cada('[data-pdt]', (b) => { const r = doDia().find((x) => x.pilula); if (r) savePersonal({ ...r, tipo: b.dataset.pdt }); re(); });
        cada('[data-pdv]', () => abrePilulas(re, { novo: dia }));
        s.el.querySelectorAll('[data-act]').forEach((b) => (b.onclick = async () => { if (b.dataset.act === '1') marcaPilulaTomada(dia, !pilulaLog().tomadas.includes(dia)); else if (!(await marcaEsqueci(dia, previsao()))) return; re(); }));
        cada('[data-dose]', (b) => { const [id, h] = b.dataset.dose.split('|'), r = personal.items.find((x) => x.id === id); if (!r) return; const ja = dosesDoDia(r, dia).find((x) => x.h === h)?.s === 'tomei'; savePersonal(marcaDose(r, dia, h, ja ? null : 'tomei')); re(); });
        const avulso = (n) => { const r = regS(), T = r?.tomou || [], N = T.includes(n) ? T.filter((x) => x !== n) : [...T, n].slice(-12); if (r) { const y = { ...r }; if (N.length) y.tomou = N; else delete y.tomou; if (!N.length && !(y.sintomas || []).length && !(y.nega || []).length && !y.bem && !(y.notas || []).length) removePersonal(r.id); else savePersonal(y); } else savePersonal({ kind: 'ciclo', date: dia, sintomas: [], nega: [], tomou: N }); re(); };
        cada('[data-av]', (b) => avulso(b.dataset.av));
        const rf = s.el.querySelector('[data-rem]'); if (rf) rf.onsubmit = (ev) => { ev.preventDefault(); const v = rf.t.value.replace(/\s+/g, ' ').trim(); if (!v) return; const n = v[0].toUpperCase() + v.slice(1); if ((regS()?.tomou || []).includes(n)) return toast('Esse já está anotado.'); avulso(n); toast(`${n} anotado ✓`); };
        cada('[data-sx]', (b) => { const r = doDia().find((x) => x.sexo), c = COMO.find((x) => x[0] === b.dataset.sx), era = b.classList.contains('is-on'); tira((x) => x.sexo); if (!era) savePersonal({ kind: 'ciclo', date: dia, sexo: true, ...(r ? { id: r.id } : {}), ...c[4] }); re(); });
        cada('[data-te]', (b) => { const era = b.classList.contains('is-on'); tira((x) => x.teste); if (!era) savePersonal({ kind: 'ciclo', date: dia, teste: b.dataset.te }); re(); });
        const ul = s.el.querySelector('[data-ult]'); if (ul) ul.onclick = () => {
          const r = doDia().find((x) => x.menstru); if (!r) return;
          if (r.fim) { const y = { ...r }; delete y.fim; savePersonal(y); }
          else { const P = periodosDe(dia); parouEm(dia, P ? P.ini : dia); toast(`Anotado: parou ${dia === t ? 'hoje' : `dia ${fmt(dia)}`} ✓`); }
          re();
        };
        const tx = s.el.querySelector('[data-txt]'); if (tx) tx.onsubmit = (ev) => { ev.preventDefault(); const v = tx.t.value.trim(); if (!v) return; const L = escreveuHoje(v, dia); toast(L.sim.length ? `Entendi e marquei: ${L.sim.map((k) => (SINTOMAS[k] || k).toLowerCase()).join(', ')}` : 'Guardei o que você escreveu ✓'); re(); };
        s.el.querySelector('[data-bem]').onclick = () => { grava((set, n, bem) => { if (!bem) [...set].filter((k) => !SANGUE.includes(k) && k !== 'escape').forEach((k) => set.delete(k)); return !bem; }); re(); };
        s.el.querySelectorAll('[data-k]').forEach((b) => (b.onclick = () => {
          const k = b.dataset.k;
          grava((set, nega) => {
            set.has(k) ? set.delete(k) : set.add(k);
            if (k.startsWith('fluxo')) ['fluxoleve', 'fluxomedio', 'fluxoforte'].filter((f) => f !== k).forEach((f) => set.delete(f));
            const i = nega.indexOf(k); if (i >= 0) nega.splice(i, 1);
            return false; // marcou sintoma: deixa de ser "estou bem"
          });
          re();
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
  { const c = cuidados().filter((x) => x.atrasado && x.feito); const d = `${t.slice(0, 8)}10`; if (c.length && d >= t) out.push({ at: at(d, '10:00'), title: '🩺 Um cuidado seu está atrasado', body: 'Toque para ver qual e marcar quando fizer.', id: `cic-cui-${d}`, tag: 'ciclo', url }); }
  try { const F = funilDoCiclo(t); if (F.possiveis.length) out.push({ at: at(t, '19:30'), title: '💗 E hoje, como você está?', body: 'Me conta os sinais de hoje: eu vou afunilando o que pode ser.', id: `cic-funil-${t}`, tag: 'ciclo', url }); } catch { /* ok */ }
  for (const a of avisosDoMetodo({ ...p.metodo, tomadas: pilulaLog().tomadas }, t)) out.push({ at: at(a.dia, a.hora), title: a.titulo, body: a.texto, id: `cic-${a.id}`, tag: 'ciclo', url });
  // a conversa do dia vira aviso discreto (a tela bloqueada não diz o quê): parou? melhorou? como foi a consulta?
  try {
    const cv = './#/ciclo', Q = conversaHoje(t);
    if (p.aberto && p.fimPrev) for (const k of [p.fimPrev, addDays(p.fimPrev, 2)]) if (k >= t) out.push({ at: at(k, '20:00'), title: '💗 Como está hoje?', body: 'Toque e me conta se já parou: assim suas contas ficam certinhas.', id: `cic-fimq-${p.aberto.ini}-${k}`, tag: 'ciclo', url: cv });
    if (Q.some((q) => q.tipo === 'evo')) out.push({ at: at(t, '19:00'), title: '💗 Melhorou desde ontem?', body: 'Toque e me conta como você está hoje.', id: `cic-evo-${t}`, tag: 'ciclo', url: cv });
    // o que ela anotou hoje e incomoda: amanhã às 19h eu pergunto se melhorou
    const amanha = addDays(t, 1), hojeS = regs().filter((x) => x.date === t).flatMap((x) => x.sintomas || []);
    if (hojeS.some((k) => INCOMODA[k])) out.push({ at: at(amanha, '19:00'), title: '💗 Melhorou desde ontem?', body: 'Toque e me conta como você está hoje.', id: `cic-evo-${amanha}`, tag: 'ciclo', url: cv });
    if (Q.some((q) => q.tipo === 'cons')) out.push({ at: at(t, '12:30'), title: '💗 Como foi?', body: 'Toque e me conta como foi a sua consulta. Se pediram exames, eu já deixo o lembrete.', id: `cic-cons-${t}`, tag: 'ciclo', url: cv });
  } catch (e) { console.warn('conversa avisos', e); }
  if (p.semMenstruar && !p.menstruando) return out.filter((a) => a.at > now - 60e3);
  if (p.semDados || p.pausa) return out.filter((a) => a.at > now - 60e3);
  // padrão discreto; só com "mostrar detalhes" ligado (escolha dela) o aviso diz do que se trata
  const det = personal.prefs?.detalhesIntimos === true;
  const add = (k, h, title, body, id, dt, db) => out.push({ at: at(k, h), title: det && dt ? dt : title, body: det && db ? db : body, id: `cic-${id}-${k}`, tag: 'ciclo', url });
  // tudo discreto: a tela bloqueada não fala de menstruação, fertilidade nem relação (o detalhe aparece só dentro do app)
  // pílula do dia seguinte: a data virou faixa, então o aviso é da faixa (e do teste, se passar dela)
  if (p.pilula) {
    add(addDays(p.pilula, 1), '10:30', '💗 Como você está hoje?', 'Toque e me conta se sentiu algo diferente.', 'pil1', '💗 Um dia depois da pílula', 'Enjoo, dor de cabeça e cansaço são comuns. Toque e anote o que sentiu.');
    add(p.proxDe, '19:00', '💗 Seu calendário mudou um pouco', 'Uma data sua pode chegar a partir de agora. Toque para ver.', 'pilde', '💗 A menstruação pode vir a partir de hoje', 'Depois da pílula do dia seguinte ela pode adiantar ou atrasar até 1 semana.');
    add(addDays(p.proxAte, 1), '10:00', '💗 Confere seu calendário', 'Passou a faixa prevista. Toque para ver o que fazer.', 'pilate', '💗 Passou da faixa prevista', 'Se ainda não desceu, vale fazer um teste de farmácia.');
    return out.filter((a) => a.at > now - 60e3);
  }
  // teve relação com chance de gravidez: avisa no dia em que o teste já funciona
  try { const G = gravidez(t); if (G.modo === 'conta' && G.atos.length && G.base >= 0.02 && G.teste.cedo > t && !(G.neg && G.neg.date >= G.teste.cedo)) add(G.teste.cedo, '09:00', '💗 Uma data sua chegou', 'Toque para ver o que anotei para hoje.', 'teste', '💗 Hoje o teste já funciona', 'Se ainda não desceu, o teste de farmácia já dá um resultado confiável.'); } catch { /* ok */ }
  add(addDays(p.prox, -2), '19:00', '💗 Daqui a 2 dias', 'Uma data do seu calendário está chegando. Toque para ver 😉', 'pre2', '💗 Menstruação em 2 dias', 'Pela sua média, ela deve vir daqui a 2 dias.');
  add(p.prox, '20:00', '💗 Hoje é o dia previsto', 'Toque e anote como está, que eu acerto as próximas previsões.', 'd0', '💗 Menstruação prevista para hoje', 'Veio? Toque e anote, que eu acerto as próximas previsões.');
  for (const n of [2, 5]) add(addDays(p.prox, n), '20:00', '💗 Confere seu calendário', `A data prevista passou há ${n} dias. Toque para anotar.`, `atr${n}`, `💗 Menstruação atrasada ${n} dias`, 'Toque para anotar se veio.');
  if (p.fertilDe) add(addDays(p.fertilDe, -1), '19:00', '💗 Começa amanhã', 'Uma fase do seu calendário começa amanhã. Toque para ver.', 'fert', '💗 Período fértil começa amanhã', 'Toque para ver os dias previstos.');
  if (p.menstruando) add(t, '18:00', '💗 Como você está hoje?', 'Anota rapidinho como foi o dia, que eu acompanho com você.', 'checkin');
  return out.filter((a) => a.at > now - 60e3);
};

/* ---------- cuidados preventivos (Ministério da Saúde / Febrasgo, simplificado) ---------- */
const CUIDADOS = [
  { k: 'gineco', t: 'Consulta ginecológica', curto: 'Uma vez por ano', cada: 12, ic: 'stethoscope', d: 'Uma vez por ano, mesmo sem sintomas.' },
  { k: 'preventivo', t: 'Preventivo (Papanicolau)', curto: 'A cada 3 anos', cada: 36, de: 25, ate: 64, ic: 'microscope', d: 'Dos 25 aos 64 anos: os 2 primeiros com 1 ano de intervalo, depois a cada 3 anos se vierem normais.' },
  { k: 'mamografia', t: 'Mamografia', curto: 'A cada 2 anos', cada: 24, de: 50, ate: 69, ic: 'target', d: 'Dos 50 aos 69 anos, a cada 2 anos. Antes disso, se tiver histórico na família, converse com o médico.' },
  { k: 'sangue', t: 'Hemograma', curto: 'Uma vez por ano', cada: 12, ic: 'blooddrop', d: 'Ajuda a ver anemia, principalmente se o fluxo é intenso.' },
  { k: 'hpv', t: 'Vacina contra HPV', curto: 'Se ainda não tomou', cada: 0, ate: 45, ic: 'syringe', d: 'Protege contra o vírus que causa a maioria dos cânceres de colo do útero. Pergunte na unidade de saúde se você pode tomar.' },
];
/* lista curta dos cuidados; o detalhe aparece só ao tocar */
function abreCuidados(depois) {
  const lista = () => cuidados().map((c) => `<button class="cz4-row" data-cui="${c.k}"><span class="cz4-ic" style="--c:${c.atrasado ? '#E8890C' : '#12A150'}">${icon(c.ic, 17)}</span><span class="cz4-row__t"><b>${esc(c.t)}</b><small>${c.feito ? `Feito em ${fmt(c.feito)}${c.vence ? ` · próximo ${fmt(c.vence)}` : ''}` : esc(c.curto || '')}</small></span><em class="cz__st ${c.atrasado ? 'is-p' : 'is-ok'}">${c.atrasado ? (c.feito ? 'atrasado' : 'marcar') : 'em dia'}</em></button>`).join('');
  openSheet({
    className: 'sheet--tall',
    html: `${sheetHead('Cuidados em dia', { right: '<button class="btn btn--primary btn--sm" data-close>Pronto</button>' })}<div class="page page--sheet fz cz"><p class="rp__dica">Toque num cuidado para ver para que serve e anotar quando fez. Eu te lembro do próximo.</p><section class="cz4-list" data-l>${lista()}</section></div>`,
    onClose: () => depois && depois(),
    onMount: (s) => {
      const liga = () => s.el.querySelectorAll('[data-cui]').forEach((b) => (b.onclick = () => {
        const c = CUIDADOS.find((x) => x.k === b.dataset.cui);
        openSheet({ className: 'sheet--dialog', html: `<div class="dialog"><h3>${esc(c.t)}</h3><p class="fhelp">${esc(c.d)}</p><label class="flabel">Quando você fez?</label><input class="input" type="date" data-dt max="${todayKey()}" value="${todayKey()}"><button class="btn btn--primary btn--block" data-ok>Salvar</button><button class="btn btn--ghost btn--block" data-close>Cancelar</button></div>`, onMount: (d) => { d.el.querySelector('[data-ok]').onclick = () => { marcaCuidado(c.k, d.el.querySelector('[data-dt]').value || todayKey()); d.close(); toast('Anotado ✓ Eu te lembro do próximo.'); s.el.querySelector('[data-l]').innerHTML = lista(); liga(); }; } });
      }));
      liga();
    },
  });
}
export function cuidados() {
  const reg = personal.items.find((x) => x.id === 'ciclo-cuidados')?.feitos || {};
  const idade = (() => { const b = store.profile?.birth; return b ? Math.floor((Date.now() - new Date(b)) / 31557600000) : null; })();
  return CUIDADOS.filter((c) => idade == null || ((!c.de || idade >= c.de - 2) && (!c.ate || idade <= c.ate))).map((c) => {
    const f = reg[c.k]; const vence = f && c.cada ? addDays(f, Math.round(c.cada * 30.4)) : null;
    return { ...c, feito: f || null, vence, atrasado: !f || (vence && vence < todayKey()) };
  });
}
export function marcaCuidado(k, data) { const it = personal.items.find((x) => x.id === 'ciclo-cuidados'); savePersonal({ id: 'ciclo-cuidados', kind: 'cuidados', feitos: { ...(it?.feitos || {}), [k]: data } }); if (data) momento(k === 'preventivo' ? 'papanicolau' : 'sucesso', k === 'preventivo' ? {} : { titulo: 'Parabéns, você se cuidou!', texto: 'Cuidado em dia.' }); }
