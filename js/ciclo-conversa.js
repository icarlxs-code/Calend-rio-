/* A conversa do dia no Meu ciclo: o Lembra pergunta como uma boa ginecologista pergunta, um dia depois do outro,
   e liga o que ela respondeu ontem com o que ela sente hoje. Uma pergunta por vez, sempre com botões
   (e ela também pode escrever do jeito dela: o texto vira sintomas marcados).
   Puro (sem tela): recebe os registros e devolve as perguntas e o que fazer com cada resposta.
   Nunca diagnostica: aponta quando vale procurar atendimento e o que levar para a consulta. */

const soma = (k, n) => { const d = new Date(`${k}T12:00`); d.setDate(d.getDate() + n); return d.toISOString().slice(0, 10); };
const dias = (a, b) => Math.round((new Date(`${b}T12:00`) - new Date(`${a}T12:00`)) / 86400000);
const MES3 = ['jan', 'fev', 'mar', 'abr', 'mai', 'jun', 'jul', 'ago', 'set', 'out', 'nov', 'dez'];
const dm = (k) => `${Number(k.slice(8))} ${MES3[Number(k.slice(5, 7)) - 1]}`;
const quando = (k, hoje) => { const n = dias(k, hoje); return n === 1 ? 'ontem' : n === 2 ? 'anteontem' : `dia ${dm(k)}`; };

/* sintomas que incomodam (vale perguntar no dia seguinte se melhorou). Fluxo, humor bom e corrimento normal ficam de fora. */
export const INCOMODA = {
  colica: 'a cólica', colicaforte: 'a cólica forte', cabeca: 'a dor de cabeça', dorrelacao: 'a dor na relação', pelvica: 'a dor no pé da barriga', lombar: 'a dor nas costas',
  humor: 'a irritação', triste: 'a tristeza', ansiosa: 'a ansiedade', seios: 'a sensibilidade nos seios', inchaco: 'o inchaço', nausea: 'o enjoo', cansaco: 'o cansaço',
  cremoso: 'o corrimento', grumoso: 'o corrimento', amarelado: 'o corrimento', odor: 'o cheiro forte', coceira: 'a coceira', ardencia: 'a ardência',
  urina: 'a ardência ao urinar', febre: 'a febre', tontura: 'a tontura', insonia: 'a insônia', aura: 'a enxaqueca', escape: 'o escape', sangrarel: 'o sangramento depois da relação', calor: 'as ondas de calor',
};
/* o que pede atendimento logo se continuar ou piorar (nunca é diagnóstico: é quando procurar) */
const LOGO = new Set(['febre', 'colicaforte', 'pelvica', 'urina', 'amarelado', 'sangrarel', 'aura']);
const DIAS_CONSULTA = { cabeca: 7, colica: 3, cansaco: 14, insonia: 14, triste: 14, ansiosa: 14, nausea: 5, seios: 10, inchaco: 10, coceira: 4, ardencia: 4, odor: 4, cremoso: 5, grumoso: 4, lombar: 7, escape: 7, tontura: 3, humor: 14, calor: 30, dorrelacao: 7 };

/**
 * perguntas({ hoje, regs, previsao, respostas, cuidados, consultas, adiados })
 *  regs: registros do ciclo [{ date, menstru?, fim?, sintomas?, nega? }]
 *  previsao: { aberto, fimPrev, dur, menstruando, semMenstruar }
 *  respostas: { [id]: valor } já respondidas · adiados: { [id]: 'aaaa-mm-dd' até quando não perguntar }
 *  cuidados: [{ k, t, atrasado, feito }] · consultas: [{ id, title, date }] (agendadas antes de hoje)
 * → [{ id, tipo, t, d, ops: [[valor, rótulo]] , ... }] na ordem de importância
 */
export function perguntas({ hoje, regs = [], previsao: p = {}, respostas = {}, cuidados = [], consultas = [], adiados = {} } = {}) {
  const out = [], ja = (id) => respostas[id] != null || (adiados[id] && adiados[id] > hoje);
  const doDia = (k) => regs.filter((x) => x.date === k);
  const sintDe = (k) => new Set(doDia(k).flatMap((x) => x.sintomas || []));
  const negaDe = (k) => new Set(doDia(k).flatMap((x) => x.nega || []));
  const menHoje = doDia(hoje).some((x) => x.menstru);

  // 1) a menstruação de agora: parou ou ainda desce? (é isso que faz a conta da duração ficar certa)
  if (p.aberto) {
    const ab = p.aberto, dia = dias(ab.ini, hoje) + 1;
    const id = `fim-${ab.ini}-${hoje}`;
    if (menHoje) out.push({ id, ini: ab.ini, tipo: 'fim', t: `Menstruação · ${dia}º dia`, d: p.fimPrev ? `Pelo seu histórico, costuma durar ${p.dur} dias (deve parar por volta de ${dm(p.fimPrev)}). Quando parar, me avisa aqui: é isso que deixa a previsão certinha.` : 'Quando parar, me avisa aqui: é isso que deixa a previsão certinha.', ops: [['fim-hoje', 'Parou hoje'], ...(ab.ini < hoje ? [['fim-ontem', 'Parou ontem']] : []), ['fim-outro', 'Escolher o dia']] });
    else if (!ja(id)) out.push({ id, tipo: 'fim', t: 'Ainda está descendo hoje?', d: `Começou ${quando(ab.ini, hoje) === 'ontem' ? 'ontem' : `dia ${dm(ab.ini)}`}${ab.fim !== ab.ini ? ` e você marcou até ${dm(ab.fim)}` : ''}.`, ops: [['desce', 'Ainda desce'], ['fim-hoje', 'Parou hoje'], ['fim-ontem', 'Parou ontem'], ['fim-outro', 'Escolher o dia']], ultimo: ab.fim, ini: ab.ini });
  }

  // 2) o que ela sentiu nos últimos dias: melhorou? (liga ontem com hoje)
  for (let n = 1; n <= 3; n++) {
    const k = soma(hoje, -n), S = sintDe(k), hojeS = sintDe(hoje), hojeN = negaDe(hoje);
    for (const s of S) {
      if (!INCOMODA[s] || hojeS.has(s) || hojeN.has(s)) continue;
      // já perguntou sobre esse sintoma num dia mais recente: não volta para trás
      if ([...Array(n - 1)].some((_, i) => sintDe(soma(hoje, -(i + 1))).has(s))) continue;
      const id = `evo-${s}-${k}`;
      if (ja(id)) continue;
      // quantos dias seguidos já vem (com a resposta "igual"/"piorou" de antes contando)
      let seguidos = 1; for (let d = soma(k, -1); sintDe(d).has(s); d = soma(d, -1)) seguidos++;
      out.push({ id, tipo: 'evo', s, dia: k, seguidos, t: `${cap(INCOMODA[s])} de ${quando(k, hoje)} melhorou?`, d: seguidos >= 2 ? `Você anotou ${seguidos} dias seguidos. Me conta como está hoje.` : 'Me conta como está hoje: eu acompanho dia a dia com você.', ops: [['sumiu', 'Passou'], ['melhor', 'Melhorou'], ['igual', 'Está igual'], ['pior', 'Piorou']] });
    }
  }

  // 3) consulta que já passou: como foi?
  for (const c of consultas) {
    if (c.date >= hoje || dias(c.date, hoje) > 3) continue;
    const id = `cons-${c.id}-${c.date}`;
    if (ja(id)) continue;
    out.push({ id, tipo: 'cons', item: c.id, t: `Como foi ${/^consulta/i.test(c.title) ? 'a ' + c.title.toLowerCase() : `“${c.title}”`}?`, d: `Era ${quando(c.date, hoje)}. Se pediram exames ou retorno, eu já deixo o lembrete pronto.`, ops: [['ok', 'Foi tudo bem'], ['exames', 'Pediu exames'], ['retorno', 'Tem retorno'], ['naofui', 'Não fui']] });
  }

  // 4) preventivo (Papanicolau): o exame que acha alteração no colo do útero anos antes de virar doença
  const pv = cuidados.find((c) => c.k === 'preventivo');
  if (pv && pv.atrasado && !ja(`prev-${hoje.slice(0, 7)}`)) {
    out.push({ id: `prev-${hoje.slice(0, 7)}`, tipo: 'prev', t: pv.feito ? 'Seu preventivo está vencido' : 'Você já fez o preventivo (Papanicolau)?', d: 'É o exame que encontra alterações no colo do útero (como NIC 1, 2 ou 3) anos antes de virarem câncer, quando o tratamento é simples e quase sempre resolve. É rápido e é grátis no SUS.', ops: [['fiz', 'Já fiz, anotar a data'], ['lembrar', 'Me lembra de marcar'], ['depois', 'Agora não']] });
  }
  return out;
}

/* o que a resposta sobre um sintoma diz (sem diagnóstico) */
export function conselhoEvolucao(q, v) {
  const s = q.s, logo = LOGO.has(s), lim = DIAS_CONSULTA[s] || 7, seg = q.seguidos + (v === 'igual' || v === 'pior' ? 1 : 0);
  if (v === 'sumiu') return { t: 'Que bom que passou 💗', d: 'Anotei. Se voltar, eu vejo se tem a ver com a fase do seu ciclo.' };
  if (v === 'melhor') return { t: 'Melhorando 💗', d: 'Anotei que melhorou. Amanhã eu pergunto de novo.' };
  if (v === 'pior' && logo) return { t: 'Vale procurar atendimento', d: `${cap(INCOMODA[s])} piorando merece avaliação: procure a unidade de saúde ou o ginecologista. Se tiver febre alta, dor muito forte, desmaio ou sangramento intenso, vá ao pronto atendimento hoje.`, alerta: true };
  if (seg >= lim) return { t: `Já são ${seg} dias`, d: `${cap(INCOMODA[s])} há ${seg} dias seguidos é motivo para marcar uma consulta. Eu monto o resumo com tudo o que você anotou para levar.`, consulta: true };
  if (v === 'pior') return { t: 'Anotei que piorou', d: 'Se continuar piorando amanhã, vale procurar atendimento. Descanse e se hidrate.', alerta: false };
  return { t: 'Anotei: continua', d: `Continuo acompanhando. Se passar de ${lim} dias, eu te aviso para marcar consulta.` };
}

/* ---------- o que ela escreve vira sintomas ---------- */
const SIN = [
  ['colicaforte', /c[oó]lica (muito |mt |bem )?(forte|horr[ií]vel|insuport[aá]vel)|n[aã]o (consigo|conseguia) (levantar|trabalhar) de (tanta )?c[oó]lica/],
  ['colica', /c[oó]lica|dor (no|na) (p[eé] da )?barriga|barriga (doendo|d[oó]i)|dor no [uú]tero/],
  ['cabeca', /dor de cabe[cç]a|cabe[cç]a (doendo|d[oó]i|explodindo)|enxaqueca/],
  ['aura', /pontos? de luz|vista (embaçada|turva) antes da dor|aura/],
  ['lombar', /dor nas costas|costas (doendo|d[oó]i)|lombar/],
  ['pelvica', /dor p[eé]lvica|dor (embaixo|no p[eé]) do umbigo|dor no ov[aá]rio|pontada (do lado|no ov)/],
  ['dorrelacao', /d[oó]i (na|durante a|depois da) rela[cç][aã]o|dor (na|durante a) rela[cç][aã]o|dor no sexo|d[oó]i transar/],
  ['seios', /seios? (dolorid|sens[ií]ve|incha|doendo)|peito (dolorid|doendo|incha)|mama (dolorid|doendo)/],
  ['inchaco', /inchad|incha[cç]o|barriga estufada|reten[cç][aã]o/],
  ['nausea', /enjo|n[aá]usea|vontade de vomitar|vomit/],
  ['cansaco', /cansad|cansa[cç]o|exaust|sem energia|fraqueza|morta de sono/],
  ['tontura', /tontur|tonta|desmai|vista escur/],
  ['insonia', /ins[oô]nia|n[aã]o (consigo|consegui) dormir|sem dormir|dormi mal/],
  ['triste', /triste|chorando|chorei|deprimid|pra baixo|desanimad/],
  ['ansiosa', /ansios|ansiedade|nervos|aflit|preocupad/],
  ['humor', /irritad|sens[ií]vel|estressad|sem paci[eê]ncia|brava|mau humor|mal humorad/],
  ['feliz', /\b(feliz|animad|bem disposta|[oó]tima)\b/],
  ['acne', /espinha|acne/],
  ['coceira', /coceira|co[cç]ando|co[cç]a muito/],
  ['ardencia', /ard[eê]ncia na (vagina|regi[aã]o|vulva)|ardendo (l[aá] )?embaixo|vagina ardendo/],
  ['urina', /ard(e|[eê]ncia|endo) (ao|pra|quando vou|para) (urinar|fazer xixi)|d[oó]i (pra|ao) fazer xixi|xixi (ardendo|d[oó]i)|vontade de urinar toda hora/],
  ['odor', /cheiro (forte|ruim|de peixe)|mau cheiro/],
  ['grumoso', /corrimento (branco )?(tipo|igual|parecendo) (nata|coalhada|requeij)|grumos/],
  ['amarelado', /corrimento (amarel|verd)|amarelad|esverdead/],
  ['cremoso', /corrimento (branco|cremoso|leitoso)/],
  ['corrimento', /clara de ovo|corrimento (transparente|el[aá]stico)/],
  ['febre', /febre|febril|calafrio/],
  ['escape', /escape|borra|manchinha|mancha (marrom|na calcinha)|sangr(ou|ei|ando) um pouco/],
  ['sangrarel', /sangr(ou|ei) (depois|ap[oó]s) (a |da )?rela[cç][aã]o/],
  ['libidobaixa', /sem (vontade|libido|desejo)|libido baixa/],
  ['libido', /libido alta|com muito desejo|com muita vontade/],
  ['calor', /onda(s)? de calor|fogach|calor(es)? (do nada|repentin)/],
  ['queda', /queda de cabelo|cabelo caindo/],
  ['nodulo', /caro[cç]o|n[oó]dulo|bolinha (no|na) (seio|mama|peito)/],
  ['fluxoforte', /fluxo (muito )?(forte|intenso)|troc(o|ando) (o )?absorvente toda hora|vazou|muito sangue/],
  ['coagulos', /co[aá]gulo|peda[cç]o de sangue/],
];
const NEG = /\b(sem|n[aã]o (tive|tenho|estou|t[oô]|senti|sinto|to)|nenhuma?|nada de|zero)\s+(\S+\s+){0,2}$/;
/** "acordei com cólica e dor de cabeça, sem enjoo" → { sim: ['colica','cabeca'], nao: ['nausea'] } */
export function lerTexto(txt) {
  const s = ` ${String(txt || '').toLowerCase().normalize('NFC')} `, sim = new Set(), nao = new Set();
  for (const [k, re] of SIN) {
    const g = new RegExp(re.source, 'g'); let m;
    while ((m = g.exec(s))) {
      const antes = s.slice(Math.max(0, m.index - 30), m.index);
      (NEG.test(antes) ? nao : sim).add(k);
      if (!g.global) break;
    }
  }
  if (sim.has('colicaforte')) sim.delete('colica');
  for (const k of sim) nao.delete(k);
  return { sim: [...sim], nao: [...nao] };
}

const cap = (s) => s.charAt(0).toUpperCase() + s.slice(1);
export { soma, dias };
