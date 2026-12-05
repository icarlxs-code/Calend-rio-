/* O QUADRO EVOLUTIVO: o que ela sentiu ontem, o que sente hoje e o que isso muda — tudo junto, não dia a dia solto.
   - Um registro só: os sinais do Meu ciclo e os sintomas da Minha saúde entram na mesma linha do tempo
     (os do Meu ciclo viram sintomas do catálogo em dados.js, com CICLO_PARA_CATALOGO).
   - Um sintoma continua valendo até 3 dias depois do último registro, a não ser que ela diga que sumiu
     (o mesmo critério dos episódios do motor): "ontem cólica" + "hoje tontura" = cólica E tontura hoje.
   - O quadro começa no primeiro registro de uma sequência sem buracos de mais de 7 dias (até 90 dias): o que
     ela sentiu semana passada ainda conta se ela continuou anotando; o que ficou para trás de vez, não.
   - O funil de possibilidades roda sobre o quadro inteiro e é comparado com o do dia anterior anotado:
     o que entrou (e por qual sinal novo), o que saiu (e por quê), e se surgiu um alerta que antes não havia.
   - Sintoma que se arrasta por semanas é apontado, mesmo fraco: doenças que evoluem devagar aparecem assim.
   NUNCA é diagnóstico: é a organização do que ela contou, para levar à consulta e saber quando procurar ajuda. */
import { funil, nomeSinal } from '../ciclo-saude.js';
import { nomeSintoma } from './motor.js';

const DIA = 864e5;
const dd = (a, b) => Math.round((Date.parse(b) - Date.parse(a)) / DIA);
const mais = (d, n) => new Date(Date.parse(d) + n * DIA).toISOString().slice(0, 10);
const fmt = (k) => `${Number(k.slice(8))}/${k.slice(5, 7)}`;
const CONTINUA = 3; // dias que um sintoma segue valendo sem novo registro
const BURACO = 7; // buraco máximo entre registros dentro do mesmo quadro
const MAX_QUADRO = 90;

/* sinal do Meu ciclo → sintoma do catálogo da Minha saúde */
export const CICLO_PARA_CATALOGO = {
  colica: 'colica', colicaforte: 'colica-forte', cabeca: 'dor-cabeca', dorrelacao: 'dor-relacao', pelvica: 'dor-pelvica', lombar: 'dor-costas-baixa',
  fluxoforte: 'sangramento-intenso', coagulos: 'coagulos', escape: 'escape',
  humor: 'irritabilidade', triste: 'tristeza', ansiosa: 'ansiedade',
  seios: 'mama-dolorida', inchaco: 'inchaco', acne: 'acne', pelos: 'pelos-excesso', queda: 'queda-cabelo', cansaco: 'cansaco', nausea: 'nausea',
  corrimento: 'corrimento-clara', cremoso: 'corrimento-aumentado', grumoso: 'corrimento-branco-grumoso', amarelado: 'corrimento-amarelo-verde', odor: 'corrimento-odor', coceira: 'coceira-intima', ardencia: 'ardencia-intima',
  libido: 'libido-alta', libidobaixa: 'libido-baixa',
  sangrarel: 'sangramento-pos-relacao', urina: 'dor-urinar', febre: 'febre', nodulo: 'mama-nodulo', calor: 'fogachos', aura: 'enxaqueca-aura', tontura: 'tontura', insonia: 'insonia',
  corpo: 'dor-muscular', diarreia: 'diarreia', palidez: 'palidez', // respostas do funil ("Sentiu dor no corpo?")
};
/* sintoma do catálogo → sinal que o funil entende (o inverso, mais os parecidos) */
export const CATALOGO_PARA_SINAL = {
  ...Object.fromEntries(Object.entries(CICLO_PARA_CATALOGO).map(([k, v]) => [v, k])),
  'dor-pelvica-subita': 'pelvica', 'urgencia-urinaria': 'urina', 'dor-lombar': 'lombar', 'escape-metodo': 'escape', 'enjoo-gravidez': 'nausea', vomito: 'nausea',
  desmaio: 'tontura', fraqueza: 'tontura', 'mudanca-humor': 'humor', 'choro-facil': 'triste', 'dor-muscular': 'corpo', diarreia: 'diarreia', palidez: 'palidez',
};

const chave = (id) => CATALOGO_PARA_SINAL[id] || `c:${id}`;
const nomeDe = (k) => (k.startsWith('c:') ? nomeSintoma(k.slice(2)) : nomeSinal(k));
const lista = (L) => (L.length <= 1 ? L.join('') : `${L.slice(0, -1).join(', ')} e ${L[L.length - 1]}`);
const min1 = (s) => (s ? s.charAt(0).toLowerCase() + s.slice(1) : s);

/** os dias anotados, com o que estava ATIVO em cada um (o anotado + o que continua de antes) */
export function linhaDoTempo(registros, hoje) {
  const por = new Map();
  for (const r of registros || []) {
    if (!r || !r.date || !r.sintoma || r.date > hoje) continue;
    const d = por.get(r.date) || por.set(r.date, { date: r.date, anotou: new Set(), nega: new Set() }).get(r.date);
    (r.status === 'sumiu' ? d.nega : d.anotou).add(chave(r.sintoma));
  }
  const dias = [...por.values()].sort((a, b) => (a.date < b.date ? -1 : 1));
  const ultimo = new Map(), negou = new Map();
  for (const d of dias) {
    for (const k of d.anotou) d.nega.delete(k); // anotou e negou no mesmo dia: vale o que tem
    for (const k of d.anotou) ultimo.set(k, d.date);
    for (const k of d.nega) negou.set(k, d.date);
    d.ativos = new Set([...ultimo].filter(([k, em]) => dd(em, d.date) <= CONTINUA && !(negou.get(k) >= em)).map(([k]) => k));
  }
  return dias;
}

/** quando começou o quadro de agora (null se não há nada recente) */
function inicioDo(dias, hoje) {
  const com = dias.filter((d) => d.anotou.size);
  if (!com.length || dd(com[com.length - 1].date, hoje) > BURACO) return null;
  let ini = com[com.length - 1].date;
  for (let i = com.length - 2; i >= 0; i--) {
    if (dd(com[i].date, ini) > BURACO || dd(com[i].date, hoje) >= MAX_QUADRO) break;
    ini = com[i].date;
  }
  return ini;
}

/* sintoma que vem aparecendo há semanas (registros com intervalos de até 10 dias, até ontem/anteontem) */
function longos(dias, hoje) {
  const datas = new Map();
  for (const d of dias) for (const k of d.anotou) (datas.get(k) || datas.set(k, []).get(k)).push(d.date);
  const out = [];
  for (const [k, D] of datas) {
    if (dd(D[D.length - 1], hoje) > CONTINUA) continue;
    let ini = D[D.length - 1];
    for (let i = D.length - 2; i >= 0 && dd(D[i], ini) <= 10; i--) ini = D[i];
    const n = dd(ini, hoje) + 1;
    if (n >= 14 && D.filter((x) => x >= ini).length >= 3) out.push({ k, nome: nomeDe(k), desde: ini, dias: n });
  }
  return out.sort((a, b) => b.dias - a.dias);
}

const paraFunil = (dias) => dias.map((d) => ({ date: d.date, sintomas: [...d.ativos].filter((k) => !k.startsWith('c:')), nega: [...d.nega].filter((k) => !k.startsWith('c:')) }));

/**
 * O quadro de agora.
 * @param registros registros de sintoma ({ sintoma, date, status }) — Minha saúde + Meu ciclo já juntos
 * @param ctx { hoje, fase, metodo, atraso } — o mesmo contexto do funil
 */
export function quadro(registros, { hoje, fase = null, metodo = 'nenhum', atraso = 0 } = {}) {
  const todos = linhaDoTempo(registros, hoje);
  const ini = inicioDo(todos, hoje);
  const vazio = { ativo: false, inicio: null, dias: [], hoje: null, funil: funil([], { hoje }), mudancas: [], longos: longos(todos, hoje), resumo: '' };
  if (!ini) return vazio;
  const dias = todos.filter((d) => d.date >= ini);
  const janela = dd(ini, hoje) + 1;
  const ctx = { fase, metodo, atraso };
  const F = funil(paraFunil(dias), { ...ctx, hoje, janela: Math.max(10, janela) });
  const ult = dias[dias.length - 1], ant = dias.length > 1 ? dias[dias.length - 2] : null;
  // ainda vale hoje o que foi anotado até 3 dias atrás
  const ativosHoje = new Set([...ult.ativos].filter(() => dd(ult.date, hoje) <= CONTINUA));
  const novos = ant ? [...ult.ativos].filter((k) => !ant.ativos.has(k)) : [...ult.ativos];
  const sumiram = ant ? [...ant.ativos].filter((k) => !ult.ativos.has(k)) : [];
  const continuam = ant ? [...ult.ativos].filter((k) => ant.ativos.has(k)) : [];
  const mudancas = [];
  if (ant) {
    const A = funil(paraFunil(dias.slice(0, -1)), { ...ctx, hoje: ant.date, janela: Math.max(10, dd(ini, ant.date) + 1) });
    const idsA = new Set(A.possiveis.map((p) => p.id)), idsF = new Set(F.possiveis.map((p) => p.id));
    for (const p of F.possiveis) if (!idsA.has(p.id)) {
      const porque = p.combina.filter((k) => novos.includes(k)).map(nomeSinal);
      mudancas.push({ tipo: 'entrou', id: p.id, nome: p.nome, txt: `${p.nome} passou a combinar${porque.length ? `, por causa de ${lista(porque)}` : ''}.` });
    }
    for (const p of A.possiveis) if (!idsF.has(p.id)) {
      const d = F.descartadas.find((x) => x.id === p.id);
      mudancas.push({ tipo: 'saiu', id: p.id, nome: p.nome, txt: `${p.nome} saiu da lista: ${d ? d.motivo : 'não combina mais com o que você contou'}.` });
    }
    if (F.possiveis[0] && A.possiveis[0] && F.possiveis[0].id !== A.possiveis[0].id) mudancas.push({ tipo: 'topo', id: F.possiveis[0].id, txt: `O que mais combina agora é ${min1(F.possiveis[0].nome)} (antes era ${min1(A.possiveis[0].nome)}).` });
    if (F.alerta && F.alerta !== A.alerta) mudancas.unshift({ tipo: 'alerta', txt: F.alerta });
  }
  const L = longos(todos, hoje);
  for (const x of L.slice(0, 2)) mudancas.push({ tipo: 'longo', txt: `${x.nome} vem aparecendo há ${Math.round(x.dias / 7) >= 2 ? `${Math.round(x.dias / 7)} semanas` : `${x.dias} dias`}. Sintoma que se arrasta merece consulta, mesmo sem ser forte.` });
  // a frase que junta os dias
  const n = (L2) => lista(L2.map((k) => min1(nomeDe(k))));
  const quandoUlt = ult.date === hoje ? 'Hoje' : ult.date === mais(hoje, -1) ? 'Ontem' : `No dia ${fmt(ult.date)}`;
  const quandoAnt = ant ? (ant.date === mais(hoje, -1) ? 'ontem' : `no dia ${fmt(ant.date)}`) : '';
  let resumo;
  if (!ant) resumo = `${quandoUlt} você contou ${n([...ult.anotou])}.`;
  else if (novos.length && continuam.length) resumo = `${quandoAnt.charAt(0).toUpperCase() + quandoAnt.slice(1)} você estava com ${n([...ant.ativos])}. ${quandoUlt} apareceu ${n(novos)}, e ${n(continuam)} continua${continuam.length > 1 ? 'm' : ''}.`;
  else if (novos.length) resumo = `${quandoAnt.charAt(0).toUpperCase() + quandoAnt.slice(1)} foi ${n([...ant.ativos])}; ${quandoUlt.toLowerCase()}, ${n(novos)}.`;
  else resumo = `Desde ${fmt(ini)} você vem contando ${n([...new Set(dias.flatMap((d) => [...d.anotou]))].slice(0, 4))}.`;
  if (sumiram.length) resumo += ` ${n(sumiram).charAt(0).toUpperCase() + n(sumiram).slice(1)} ${sumiram.length > 1 ? 'passaram' : 'passou'}.`;
  if (F.possiveis[0]) resumo += ` Juntando ${dias.length > 1 ? `os ${dias.length} dias` : 'tudo'}, o que mais combina é ${min1(F.possiveis[0].nome)}.`;
  return {
    ativo: true, inicio: ini, diasNoQuadro: janela,
    dias: dias.map((d, j) => ({ date: d.date, itens: [...d.anotou].map((k) => ({ k, nome: nomeDe(k), novo: j > 0 && !dias[j - 1].ativos.has(k) })), sumiram: [...d.nega].map(nomeDe) })).slice(-7),
    hoje: { date: ult.date, ativos: [...ativosHoje].map(nomeDe), novos: novos.map(nomeDe), continuam: continuam.map(nomeDe), sumiram: sumiram.map(nomeDe) },
    funil: F, mudancas, longos: L, resumo,
  };
}
