/* Financeiro do Lembra: soma automática de tudo que tem valor.
   - Despesas = lembretes do Pessoal com valor (categoria "Pagar conta"/despesa).
   - Receitas = lembretes "A receber" + o que as EMPRESAS pagam (cadastrado na empresa: valor, mensal/quinzenal/avulso, dia).
   Só a pessoa vê: nada disso vai para a página do cliente. */
import { personal, occurrences, toggleDone, savePersonal, removePersonal, restorePersonal } from './personal.js';
import { novoLote } from './lixeira-core.js';
import { store } from './store.js';
import { todayKey, addDays, esc } from './utils.js';
import { openSheet, sheetHead, toast } from './components.js';
import { capa, vazio as ilustraVazio } from './secoes.js';
import { icon } from './icons.js';
import { numeroBR, reaisTxt } from './frase-conta.js';
import { sininho, vivo, alive } from './sininho.js';
import { plano } from './fin-cerebro.js';
import { momento } from './momento.js';
/* comemora conta paga: antes do vencimento, em dia ou atrasada (mas paga) */
const momentoConta = (x) => { const t = todayKey(); if (x.tipo === 'in') return momento('dinheiro', { titulo: 'Dinheiro recebido!', texto: `${brl(x.valor)} anotados.` }); if (x.date > t) return momento('conta-antecipada'); if (x.date < t) return momento('conta-atrasada-paga'); return momento('sucesso', { titulo: 'Conta paga!', texto: 'No dia certinho.' }); };

export const brl = (v) => `R$ ${Number(v || 0).toLocaleString('pt-BR', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
const ultimoDia = (mk) => { const [y, m] = mk.split('-').map(Number); return new Date(y, m, 0).getDate(); };
const mesDe = (k) => k.slice(0, 7);
export const somaMes = (mk, d) => { const [y, m] = mk.split('-').map(Number); const x = new Date(y, m - 1 + d, 1); return `${x.getFullYear()}-${String(x.getMonth() + 1).padStart(2, '0')}`; };
const NOMES = ['janeiro', 'fevereiro', 'março', 'abril', 'maio', 'junho', 'julho', 'agosto', 'setembro', 'outubro', 'novembro', 'dezembro'];
const nomeMes = (mk) => { const n = NOMES[Number(mk.slice(5)) - 1]; return `${n[0].toUpperCase()}${n.slice(1)} de ${mk.slice(0, 4)}`; };

/* recebimento das empresas: { valor, freq: 'mensal'|'quinzenal'|'semanal'|'avulso', dia, dia2, data, desde } */
export const FREQS = { mensal: 'Todo mês', quinzenal: 'A cada 15 dias (2x no mês)', semanal: 'Toda semana', anual: 'Uma vez por ano', avulso: 'Uma vez (freela)' };
export const TIPOS_RENDA = {
  clt: 'Salário (carteira assinada)', decimo: '13º salário', ferias: 'Férias', plr: 'PLR / participação nos lucros', bonus: 'Bônus', comissao: 'Comissão',
  prolabore: 'Pró-labore / empresa', autonomo: 'Autônomo / MEI', freela: 'Freela fixo', vendas: 'Vendas', aposentadoria: 'Aposentadoria / INSS',
  pensao: 'Pensão', beneficio: 'Benefício do governo', aluguel: 'Aluguel que recebo', rendimento: 'Rendimentos / investimentos', bolsa: 'Bolsa de estudos / estágio',
  vale: 'Vale / auxílio da empresa (almoço, transporte)', mesada: 'Mesada / ajuda da família', outro: 'Outro (escrever)',
};
/* sugestão de frequência por tipo */
const FREQ_PADRAO = { decimo: { freq: 'anual', mes: 12, dia: 20 }, ferias: { freq: 'anual', mes: 1, dia: 5 }, plr: { freq: 'anual', mes: 3, dia: 30 }, bonus: { freq: 'anual', mes: 12, dia: 15 } };
/* categorias dos lançamentos na hora */
export const CAT_IN = { pix: ['Pix recebido', 'cash'], venda: ['Venda', 'store'], servico: ['Serviço / freela', 'briefcase'], salario: ['Salário', 'bank'], comissao: ['Comissão / gorjeta', 'percent'], presente: ['Presente', 'gift'], reembolso: ['Reembolso / devolução', 'repeat'], emprestado: ['Me pagaram o que devia', 'handshake'], rendimento: ['Rendimento', 'chart'], outro: ['Outro (escrever)', 'plus'] };
export const CAT_OUT = {
  mercado: ['Mercado', 'cart'], padaria: ['Padaria', 'bread'], comida: ['Comida / delivery', 'utensils'], restaurante: ['Restaurante / lanche', 'pizza'], cafe: ['Café', 'coffee'],
  luz: ['Conta de luz', 'bolt'], agua: ['Conta de água', 'droplet'], gas: ['Gás', 'flame'], internet: ['Internet', 'wifi'], celular: ['Celular', 'phone'],
  aluguel: ['Aluguel', 'home'], condominio: ['Condomínio', 'building'], iptu: ['IPTU / impostos', 'receipt'], cartao: ['Cartão de crédito', 'card'], emprestimo: ['Empréstimo / financiamento', 'bank'],
  transporte: ['Ônibus / metrô', 'bus'], uber: ['Uber / 99 / táxi', 'taxi'], combustivel: ['Combustível', 'fuel'], carro: ['Carro (manutenção, IPVA, seguro)', 'car'], estacionamento: ['Estacionamento / pedágio', 'placa'],
  barbeiro: ['Barbeiro', 'razor'], cabelo: ['Cabeleireira / salão', 'hairdryer'], unha: ['Unha / manicure', 'nailpolish'], estetica: ['Estética / sobrancelha', 'lipstick'],
  farmacia: ['Farmácia', 'pill'], saude: ['Plano de saúde / consulta', 'stethoscope'], academia: ['Academia', 'dumbbell'], escola: ['Escola / faculdade / curso', 'gradcap'],
  roupas: ['Roupas / calçados', 'shirt'], compras: ['Compras', 'shoppingbag'], casa: ['Casa / móveis / limpeza', 'broom'], lazer: ['Lazer / passeio', 'ticket'], bar: ['Bar / bebida', 'wine'], viagem: ['Viagem', 'plane'],
  streaming: ['Streaming / assinaturas', 'tv'], pets: ['Pets', 'paw'], filhos: ['Filhos', 'baby'], presente: ['Presente', 'gift'], igreja: ['Dízimo / oferta / doação', 'church'], mei: ['DAS / MEI / contador', 'clipboard'],
  guardar: ['Guardar / investir', 'chart'], outro: ['Outro (escrever)', 'plus'],
};
/* nomes antigos continuam valendo (sem aparecer na lista) */
for (const [v, n] of Object.entries({ contas: 'luz', beleza: 'estetica', educacao: 'escola', assinaturas: 'streaming' })) Object.defineProperty(CAT_OUT, v, { value: CAT_OUT[n], enumerable: false });
/* cor de cada grupo (o ícone colorido já diz o que é, sem precisar ler) */
const GRUPOS = {
  '#E8890C': ['mercado', 'padaria', 'comida', 'restaurante', 'cafe', 'bar'],
  '#2F6FE4': ['luz', 'agua', 'gas', 'internet', 'celular', 'aluguel', 'condominio', 'iptu', 'casa', 'streaming'],
  '#0E8C8A': ['cartao', 'emprestimo', 'mei', 'guardar'],
  '#E8590C': ['transporte', 'uber', 'combustivel', 'carro', 'estacionamento'],
  '#D6336C': ['barbeiro', 'cabelo', 'unha', 'estetica'],
  '#12A150': ['farmacia', 'saude', 'academia'],
  '#EA580C': ['escola', 'roupas', 'compras', 'lazer', 'viagem', 'pets', 'filhos', 'presente', 'igreja'],
};
export const corCat = (k) => { for (const [c, L] of Object.entries(GRUPOS)) if (L.includes(k)) return c; return '#64748B'; };
/* nomes curtos para a grade de ícones */
const CURTO = { comida: 'Delivery', restaurante: 'Lanche', luz: 'Luz', agua: 'Água', iptu: 'Impostos', cartao: 'Cartão', emprestimo: 'Parcela', transporte: 'Ônibus', uber: 'Uber/99', combustivel: 'Gasolina', carro: 'Carro', estacionamento: 'Estacionar', cabelo: 'Salão', unha: 'Unha', estetica: 'Estética', saude: 'Saúde', escola: 'Estudos', roupas: 'Roupas', casa: 'Casa', lazer: 'Lazer', bar: 'Bar', streaming: 'Assinatura', filhos: 'Filhos', igreja: 'Dízimo', mei: 'MEI/DAS', guardar: 'Guardar', outro: 'Outro',
  pix: 'Pix', servico: 'Serviço', comissao: 'Comissão', reembolso: 'Reembolso', emprestado: 'Me pagaram', rendimento: 'Rendimento' };
export const curto = (k, L) => CURTO[k] || (L[k]?.[0] || '').split(' / ')[0];
/* adivinha a categoria pelo nome (lembretes antigos: "Parcela da moto", "Pagar o aluguel"…) */
const PALAVRAS = [[/\bluz\b|energia|enel|cemig|copel|light\b/, 'luz'], [/\bagua\b|saneamento|sabesp|copasa|cedae/, 'agua'], [/\bgas\b|botijao/, 'gas'], [/internet|wi-?fi|fibra/, 'internet'], [/celular|\btim\b|\bvivo\b|\bclaro\b|recarga/, 'celular'],
  [/aluguel/, 'aluguel'], [/condominio/, 'condominio'], [/iptu|ipva|imposto|taxa/, 'iptu'], [/cartao|fatura|nubank|inter\b/, 'cartao'], [/parcela|financiamento|emprestimo|consorcio|presta(c|ç)ao/, 'emprestimo'],
  [/moto|carro|carenagem|oficina|pneu|mecanic|revisao/, 'carro'], [/mercado|supermerc|feira|atacad/, 'mercado'], [/padaria|pao\b/, 'padaria'], [/ifood|delivery|pizza|lanche|restaurante|almoco|janta/, 'restaurante'],
  [/uber|\b99\b|taxi/, 'uber'], [/gasolina|combust|etanol|posto/, 'combustivel'], [/farmacia|remedio/, 'farmacia'], [/barbeiro|barba/, 'barbeiro'], [/cabelo|salao|escova|progressiva/, 'cabelo'], [/unha|manicure/, 'unha'],
  [/academia|crossfit|pilates/, 'academia'], [/escola|faculdade|curso|mensalidade/, 'escola'], [/netflix|spotify|streaming|assinatura|prime|disney/, 'streaming'], [/dizimo|oferta/, 'igreja'], [/\bdas\b|\bmei\b|contador/, 'mei'],
  [/roupa|tenis|sapato/, 'roupas'], [/presente/, 'presente'], [/pet|racao|veterin/, 'pets'], [/medic|consulta|exame|plano de saude|dentista/, 'saude']];
export function inferCat(title) {
  const t = String(title || '').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '');
  for (const [re, k] of PALAVRAS) if (re.test(t)) return k;
  return 'outro';
}
const ESSENCIAL = new Set(['aluguel', 'condominio', 'luz', 'agua', 'gas', 'emprestimo', 'cartao', 'iptu', 'mei', 'escola', 'saude', 'farmacia']);
/* o que pagar primeiro: atrasadas, depois o essencial (casa, luz, água, parcelas que cobram juros), depois por data.
   Vai somando com o dinheiro de hoje para dizer o que já dá para pagar e o que espera o próximo dinheiro. */
/* O mês em períodos: de cada entrada de dinheiro até a próxima. Em cada período:
   dinheiro que chega (saldo no 1º) − contas que vencem nele = livre; livre ÷ dias = quanto dá por dia NAQUELE período.
   Se um período fica no vermelho, o anterior guarda o que falta (para não chegar lá sem dinheiro). */
/* RESERVA PARA IMPREVISTOS: o que sobra depois das contas NÃO é dinheiro livre.
   Sempre fica guardado um pedaço para passagem extra, remédio, consulta, conserto…: 25% do que sobra,
   e nunca menos que 3 dias do custo de viver (nem que R$ 50). Só o resto vira "pode gastar". */
export function reservaImprevisto(livre, dias, cvDia) {
  if (!(livre > 0)) return 0;
  const r = Math.max(livre * 0.25, (cvDia || 0) * Math.min(3, Math.max(1, dias)), 50);
  return Math.round(Math.min(livre, r) * 100) / 100;
}
export function periodos(A) {
  const t = todayKey(), mk = mesDe(t), fim = `${mk}-${String(ultimoDia(mk)).padStart(2, '0')}`;
  const prox = resumo(somaMes(mk, 1)).L;
  const prim = prox.filter((x) => x.tipo === 'in').map((x) => x.date).sort()[0];          // 1º dinheiro do mês que vem
  const fimP = prim ? addDays(prim, -1) : fim;                                              // o último período vai até ele
  const pend = [...A.r.L, ...prox.filter((x) => x.date <= fimP)].filter((x) => !x.done && x.date >= t);
  const atras = A.r.L.filter((x) => x.tipo === 'out' && !x.done && x.date < t).reduce((s2, x) => s2 + x.valor, 0);
  const marcos = [...new Set(pend.filter((x) => x.tipo === 'in' && x.date > t).map((x) => x.date))].sort();
  const ini = [t, ...marcos], P = ini.map((d, i) => {
    const ate = i < ini.length - 1 ? addDays(ini[i + 1], -1) : fimP;
    const entra = i === 0 ? A.base : pend.filter((x) => x.tipo === 'in' && x.date === d).reduce((s2, x) => s2 + x.valor, 0);
    const contas = pend.filter((x) => x.tipo === 'out' && x.date >= d && x.date <= ate);
    const sai = contas.reduce((s2, x) => s2 + x.valor, 0) + (i === 0 ? atras : 0);
    return { de: d, ate, dias: diffDias(d, ate) + 1, entra, sai, contas, fontes: i === 0 ? [] : pend.filter((x) => x.tipo === 'in' && x.date === d), livre: entra - sai, guarda: 0 };
  });
  /* FLUXO DE CAIXA: a sobra de um período passa para o seguinte; a reserva de imprevistos fica guardada à parte;
     o valor por dia de cada período é o maior que dá pra manter SEM faltar dinheiro em nenhum dia à frente. */
  const cv = custoVida(A), net = P.map((p) => p.entra - p.sai);
  const totLivre = net.reduce((t2, v) => t2 + v, 0), totDias = P.reduce((t2, p) => t2 + p.dias, 0);
  const reserva = reservaImprevisto(Math.min(Math.max(0, A.base), totLivre), totDias, cv.dia); // sobre o dinheiro de agora (não sobre o mês todo)
  let caixa = -reserva;
  P.forEach((p, i) => {
    p.chega = caixa + reserva;                                   // o que vem do período anterior (sem contar a reserva)
    let acc = caixa, d = 0, melhor = Infinity;
    for (let k = i; k < P.length; k++) { acc += net[k]; d += P[k].dias; melhor = Math.min(melhor, acc / d); }
    p.porDia = Math.max(0, melhor);
    caixa = caixa + net[i] - p.porDia * p.dias;
    p.livre = p.chega + net[i]; p.passa = Math.max(0, caixa + reserva); p.falta = caixa < -reserva - 0.005 ? -(caixa + reserva) : 0;
    p.reserva = i === 0 ? reserva : 0; p.guarda = 0; p.ok = p.porDia >= cv.dia; p.essencial = Math.min(p.porDia, cv.dia); p.livreDia = Math.max(0, p.porDia - cv.dia);
  });
  return { P, cv, reserva };
}
/* Custo de viver por dia: comida, passagem/combustível, casa e filhos.
   1) o que a pessoa definiu; 2) o que ela gasta de verdade (gastos do dia a dia lançados); 3) estimativa pelo perfil. */
const ROTINA = new Set(['mercado', 'padaria', 'comida', 'restaurante', 'cafe', 'transporte', 'uber', 'combustivel', 'estacionamento', 'farmacia', 'casa', 'filhos', 'pets']);
export function custoVida(A) {
  const def = personal.items.find((x) => x.id === 'fin-vida');
  if (def && Number(def.valor) > 0) return { dia: Number(def.valor), fonte: 'definido', itens: [['Definido por você', Number(def.valor)]] };
  const p = store.profile || {}, vida = p.vida || {};
  const filhos = /sim|caminho/.test(String(vida.filhos || '')) ? Math.max(1, Number(vida.qtdFilhos) || 1) : 0;
  const trabalha = !!p.profession;
  const itens = [['Comida', 25], ...(trabalha ? [['Passagem / combustível', 15]] : []), ['Casa (mercado, limpeza)', 8], ['Cuidados (remédio, água, higiene, cabelo)', 8], ...(filhos ? [[`Filho${filhos > 1 ? 's' : ''}`, 18 * filhos]] : []), ['Imprevistos', 5]];
  const est = itens.reduce((t2, [, v]) => t2 + v, 0);
  // gastos reais do dia a dia (sem contar contas grandes): se já tem uma semana de lançamentos, vale o real
  const real = A && A.diasPassados >= 7 && A.mediaDia > 0 ? A.mediaDia : 0;
  if (real) return { dia: Math.max(real, est * 0.6), fonte: 'seus gastos', itens: [['Média dos seus gastos do dia a dia', real]] };
  return { dia: est, fonte: 'estimativa', itens };
}
/* O que pagar primeiro, SEM ficar sem dinheiro pra viver até o próximo salário:
   1) separa o custo de vida até o próximo dinheiro cair; 2) paga o que vence ANTES dele (atrasadas e essenciais primeiro);
   3) o que vence DEPOIS espera o próximo dinheiro. */
export function ordemPagar(A) {
  const t = todayKey();
  const pend = A.r.L.filter((x) => x.tipo === 'out' && !x.done);
  const proxIn = A.r.L.find((x) => x.tipo === 'in' && !x.done && x.date > t) || null;
  const ate = proxIn ? proxIn.date : addDays(`${mesDe(t)}-${String(ultimoDia(mesDe(t))).padStart(2, '0')}`, 1);
  const dias = Math.max(1, diffDias(t, ate));
  const cv = custoVida(A);
  // a rotina que já é lançada como conta (ex.: gasolina toda semana) não entra duas vezes
  const rotinaLancada = pend.filter((x) => ROTINA.has(x.finCat) && x.date < ate).reduce((t2, x) => t2 + x.valor, 0);
  const reserva = Math.max(0, cv.dia * dias - rotinaLancada);
  const pr = (x) => (x.date < t ? 0 : x.date >= ate ? 3 : ESSENCIAL.has(x.finCat) ? 1 : 2);
  const L = pend.slice().sort((a, b) => pr(a) - pr(b) || (a.date < b.date ? -1 : a.date > b.date ? 1 : b.valor - a.valor));
  let livre = A.base - reserva, caixa = A.base;
  const ord = L.map((x) => {
    if (x.date >= ate) return { x, st: 'depois', da: false, motivo: 'depois' };
    if (livre >= x.valor) { livre -= x.valor; caixa -= x.valor; return { x, st: 'da', da: true, motivo: x.date < t ? 'atrasada' : ESSENCIAL.has(x.finCat) ? 'essencial' : 'normal' }; }
    if (caixa >= x.valor) { caixa -= x.valor; livre -= x.valor; return { x, st: 'aperta', da: false, motivo: x.date < t ? 'atrasada' : ESSENCIAL.has(x.finCat) ? 'essencial' : 'normal' }; }
    return { x, st: 'falta', da: false, motivo: 'falta' };
  });
  return { ord, sobra: Math.max(0, livre), reserva, dias, ate, proxIn, cv, falta: Math.max(0, -livre) };
}
/* o que o "segundo cérebro" precisa: dinheiro de agora, contas e entradas pendentes (este mês e o próximo) e o custo de viver */
export function entradaCerebro(A = analise()) {
  const t = todayKey(), mk = mesDe(t), L = [...resumo(mk).L, ...resumo(somaMes(mk, 1)).L].filter((x) => !x.done);
  return { base: A.base, hoje: t, viverDia: custoVida(A).dia,
    contas: L.filter((x) => x.tipo === 'out').map((x) => ({ id: `${x.id}|${x.date}`, title: x.title, date: x.date, valor: x.valor, finCat: x.finCat })),
    entradas: L.filter((x) => x.tipo === 'in').map((x) => ({ title: x.title, date: x.date, valor: x.valor })) };
}
/* tipos de despesa que normalmente viram conta fixa (vão para a agenda com aviso) */
const FIXAS = new Set(['luz', 'agua', 'gas', 'internet', 'celular', 'aluguel', 'condominio', 'iptu', 'cartao', 'emprestimo', 'academia', 'escola', 'saude', 'streaming', 'mei', 'igreja']);
const rendas = () => personal.items.filter((x) => x.kind === 'renda');
export const saldoInfo = () => personal.items.find((x) => x.kind === 'saldo') || null;
/* dias em que um valor fixo cai no mês (empresa ou renda fixa) */
function diasDe(p, mk) {
  const fim = ultimoDia(mk), dias = [];
  const dd = (n) => `${mk}-${String(Math.min(fim, Math.max(1, Number(n) || 1))).padStart(2, '0')}`;
  if (p.freq === 'avulso') { if (p.data && mesDe(p.data) === mk) dias.push(p.data); }
  else if (p.freq === 'anual') { if (Number(p.mes || 12) === Number(mk.slice(5))) dias.push(dd(p.dia || 20)); }
  else if (p.freq === 'quinzenal') { dias.push(dd(p.dia || 15)); dias.push(dd(p.dia2 || 30)); }
  else if (p.freq === 'semanal') { const wd = Number(p.semana ?? 5); for (let d = 1; d <= fim; d++) { const k = dd(d); if (new Date(`${k}T12:00`).getDay() === wd) dias.push(k); } }
  else dias.push(dd(p.dia || 5));
  return [...new Set(dias)].filter((k) => !p.desde || k >= p.desde);
}
/* clientes do Trabalho que a pessoa escolheu NÃO contar no dinheiro pessoal */
const finPrefs = () => personal.items.find((x) => x.id === 'fin-prefs') || null;
const semEmp = () => new Set(finPrefs()?.semEmp || []);
export function contaEmpresa(id, contar) {
  const S = semEmp(); contar ? S.delete(id) : S.add(id);
  return savePersonal({ ...(finPrefs() || {}), id: 'fin-prefs', kind: 'finprefs', semEmp: [...S] });
}
function recebimentosEmpresas(mk) {
  const out = [], fora = semEmp();
  for (const c of store.state?.companies || []) {
    const p = c.pagamento; if (!p || !(Number(p.valor) > 0) || fora.has(c.id)) continue;
    for (const k of diasDe(p, mk)) out.push({ tipo: 'in', id: `emp:${c.id}:${k}`, empresa: c, title: c.name, date: k, valor: Number(p.valor), done: (p.recebidos || []).includes(k), fonte: FREQS[p.freq] || 'Todo mês' });
  }
  for (const r of rendas()) {
    if (!(Number(r.valor) > 0)) continue;
    for (const k of diasDe(r, mk)) out.push({ tipo: 'in', id: `renda:${r.id}:${k}`, renda: r, title: r.title || (r.tipoRenda === 'outro' ? r.outro : TIPOS_RENDA[r.tipoRenda]) || 'Renda fixa', date: k, valor: Number(r.valor), done: (r.recebidos || []).includes(k), fonte: `${r.tipoRenda === 'outro' ? (r.outro || 'Renda') : TIPOS_RENDA[r.tipoRenda] || 'Renda fixa'} · ${FREQS[r.freq] || 'Todo mês'}` });
  }
  return out;
}
const ehReceita = (it) => it.fin === 'in' || (it.fin !== 'out' && it.cat === 'receber');
/* tudo com valor no mês, já somado */
export function resumo(mk = mesDe(todayKey())) {
  const occ = occurrences(`${mk}-01`, `${mk}-${String(ultimoDia(mk)).padStart(2, '0')}`).filter((o) => Number(o.item.valor) > 0);
  const L = [
    ...occ.map((o) => ({ tipo: ehReceita(o.item) ? 'in' : 'out', id: o.item.id, item: o.item, title: o.item.title, date: o.date, valor: Number(o.item.valor), done: o.done, fonte: (ehReceita(o.item) ? CAT_IN : CAT_OUT)[o.item.finCat || (ehReceita(o.item) ? '' : inferCat(o.item.title))]?.[0]?.replace(' (escrever)', '') || (ehReceita(o.item) ? 'Entrada' : 'Conta'), finCat: o.item.finCat || (ehReceita(o.item) ? 'outro' : inferCat(o.item.title)) })),
    ...recebimentosEmpresas(mk),
  ].sort((a, b) => (a.date < b.date ? -1 : a.date > b.date ? 1 : 0));
  const soma = (f) => L.filter(f).reduce((s, x) => s + x.valor, 0);
  const r = {
    mk, L,
    entra: soma((x) => x.tipo === 'in'), recebido: soma((x) => x.tipo === 'in' && x.done),
    sai: soma((x) => x.tipo === 'out'), pago: soma((x) => x.tipo === 'out' && x.done),
  };
  r.aReceber = r.entra - r.recebido; r.aPagar = r.sai - r.pago;
  r.saldo = r.entra - r.sai;                 // quanto sobra no mês se tudo acontecer
  r.emMaos = r.recebido - r.pago;            // o que já entrou menos o que já saiu
  r.podeGastar = Math.max(0, r.emMaos - r.aPagar); // livre de verdade, guardando o que ainda vai pagar
  const porEmp = {};
  L.filter((x) => x.empresa).forEach((x) => { const k = x.empresa.id; porEmp[k] = porEmp[k] || { nome: x.empresa.name, total: 0, falta: 0 }; porEmp[k].total += x.valor; if (!x.done) porEmp[k].falta += x.valor; });
  r.porEmpresa = Object.values(porEmp).sort((a, b) => b.total - a.total);
  return r;
}
/* o que vence ou entra nos próximos dias (para o Lembra e o Início) */
export function proximos(dias = 3) {
  const t = todayKey(), lim = addDays(t, dias), mk = mesDe(t);
  const L = [...resumo(mk).L, ...(mesDe(lim) !== mk ? resumo(mesDe(lim)).L : [])];
  return L.filter((x) => !x.done && x.date >= t && x.date <= lim);
}
export function atrasadas() { const t = todayKey(); return resumo(mesDe(t)).L.filter((x) => x.tipo === 'out' && !x.done && x.date < t); }

function marcar(x) {
  if (x.empresa) {
    const c = store.company(x.empresa.id); const p = { ...(c.pagamento || {}) }; const s = new Set(p.recebidos || []);
    const vai = !s.has(x.date); vai ? s.add(x.date) : s.delete(x.date); p.recebidos = [...s].slice(-60);
    const r = store.upsert('companies', { ...c, pagamento: p }); perguntaSaldo({ k: `${x.id}`, tipo: 'in', valor: x.valor, titulo: x.title, feito: vai }); return r;
  }
  if (x.renda) {
    const r = personal.items.find((y) => y.id === x.renda.id); if (!r) return null; const st = new Set(r.recebidos || []);
    const vai = !st.has(x.date); vai ? st.add(x.date) : st.delete(x.date);
    const o = savePersonal({ ...r, recebidos: [...st].sort().slice(-60) }); perguntaSaldo({ k: `${x.id}`, tipo: 'in', valor: x.valor, titulo: x.title, feito: vai }); return o;
  }
  return toggleDone(x.item, x.date);
}
/* Saldo = o que a pessoa informou + movimentos registrados DEPOIS disso.
   Cada "paguei"/"recebi"/"gastei agora" vira um movimento com a data em que aconteceu de verdade
   (pagar a luz hoje, mesmo vencendo dia 10, desconta hoje). Desmarcar devolve. */
const movsItem = () => personal.items.find((x) => x.id === 'fin-movs') || null;
export const movimentos = () => (movsItem()?.L || []);
export function registraMov(k, tipo, valor, titulo, semSaldo = false) {
  const L = movimentos().filter((m) => m.k !== k);
  L.push({ k, t: tipo, v: Number(valor) || 0, n: String(titulo || '').slice(0, 60), at: Date.now(), em: todayKey(), ...(semSaldo ? { ns: 1 } : {}) });
  return savePersonal({ id: 'fin-movs', kind: 'movs', L: L.slice(-400) });
}
export function tiraMov(k) { const L = movimentos(); if (!L.some((m) => m.k === k)) return null; return savePersonal({ id: 'fin-movs', kind: 'movs', L: L.filter((m) => m.k !== k) }); }
export function saldoAtual() {
  const s = saldoInfo(); if (!s) return null;
  return movimentos().filter((m) => m.at > (s.at || 0) && !m.ns).reduce((tot, m) => tot + (m.t === 'in' ? m.v : -m.v), Number(s.valor) || 0);
}
/* pergunta se desconta/soma no saldo quando marca pago/recebido (de qualquer lugar do app) */
export async function perguntaSaldo({ k, tipo, valor, titulo, feito }) {
  if (!saldoInfo()) return;
  if (!feito) { if (tiraMov(k)) toast(`${tipo === 'in' ? 'Tirei' : 'Devolvi'} ${brl(valor)} ${tipo === 'in' ? 'do' : 'ao'} saldo`); return; }
  if (movimentos().some((m) => m.k === k)) return;
  const sa = saldoAtual(), novo = tipo === 'in' ? sa + valor : sa - valor;
  const { confirmDialog } = await import('./components.js');
  const alerta = tipo === 'out' && valor > sa ? `<p class="fz__warn">${icon('alert', 14)} Seu saldo é ${brl(sa)} e essa conta é ${brl(valor)}. Pagou mesmo com esse dinheiro? Se usou cartão de crédito, não desconte agora (desconta quando pagar a fatura).</p>` : '';
  const ok = await confirmDialog({ title: tipo === 'in' ? `Somar ${brl(valor)} ao saldo?` : `Descontar ${brl(valor)} do saldo?`, html: `<p>${esc(titulo)}</p><div class="fz__conta"><span>${brl(sa)}</span>${icon('right', 16)}<b class="${tipo === 'in' ? 'is-in' : 'is-out'}">${brl(novo)}</b></div>${alerta}`, ok: tipo === 'in' ? 'Somar ao saldo' : 'Descontar do saldo', cancel: tipo === 'in' ? 'Não somar' : 'Não descontar' });
  if (ok) { registraMov(k, tipo, valor, titulo, false); toast(`Saldo: ${brl(novo)}`); }
  else { registraMov(k, tipo, valor, titulo, true); toast(tipo === 'in' ? 'Marcado como recebido, sem mexer no saldo' : 'Marcado como pago, sem mexer no saldo. Recalculei o mês.'); }
}

/* ---------- análise: saúde financeira, previsão e quanto pode gastar por dia ---------- */
const DIAS_SEM = ['domingo', 'segunda', 'terça', 'quarta', 'quinta', 'sexta', 'sábado'];
export function analise(mk = mesDe(todayKey())) {
  const r = resumo(mk), t = todayKey(), atual = mk === mesDe(t), fim = `${mk}-${String(ultimoDia(mk)).padStart(2, '0')}`;
  const si = saldoInfo(), sa = si ? saldoAtual() : null;
  const atras = r.L.filter((x) => x.tipo === 'out' && !x.done && x.date < t).length;
  const comp = r.entra > 0 ? r.sai / r.entra : r.sai > 0 ? 2 : 0;
  const base = si ? sa : r.emMaos;                                  // dinheiro que existe hoje
  const fimMes = atual ? base + r.aReceber - r.aPagar : r.saldo;   // como termina o mês se tudo acontecer
  const diasRest = atual ? ultimoDia(mk) - Number(t.slice(8)) + 1 : ultimoDia(mk);
  const diasPassados = atual ? Number(t.slice(8)) : ultimoDia(mk);
  // 1) o mês inteiro: o que tem + o que vai entrar − o que falta pagar, dividido pelos dias que faltam
  const livreMes = Math.max(0, fimMes);
  const cvDia = custoVida({ diasPassados, mediaDia: 0 }).dia;
  const reservaMes = reservaImprevisto(livreMes, diasRest, cvDia);
  const porDiaMes = atual ? Math.max(0, livreMes - reservaMes) / diasRest : 0;
  // 2) o caixa até o próximo dinheiro cair: não adianta ter salário dia 15 se hoje é dia 1 e a conta vence dia 10
  const pend = r.L.filter((x) => !x.done && x.date >= (atual ? t : `${mk}-01`));
  const proxIn = atual ? pend.find((x) => x.tipo === 'in' && x.date > t) : null;
  let porDiaCaixa = porDiaMes, livreCaixa = livreMes, diasCaixa = diasRest, pagarAntes = 0, reservaCaixa = reservaMes;
  if (proxIn) {
    pagarAntes = pend.filter((x) => x.tipo === 'out' && x.date < proxIn.date).reduce((s2, x) => s2 + x.valor, 0) + r.L.filter((x) => x.tipo === 'out' && !x.done && x.date < t).reduce((s2, x) => s2 + x.valor, 0);
    livreCaixa = Math.max(0, base - pagarAntes); diasCaixa = Math.max(1, diffDias(t, proxIn.date));
    reservaCaixa = reservaImprevisto(livreCaixa, diasCaixa, cvDia);
    porDiaCaixa = Math.max(0, livreCaixa - reservaCaixa) / diasCaixa;
  }
  const porDia = atual ? Math.min(porDiaMes, proxIn ? porDiaCaixa : porDiaMes) : 0;
  const apertado = !!proxIn && porDiaCaixa < porDiaMes * 0.6;
  // 3) seu ritmo: gastos do dia a dia (o que não é conta fixa) até hoje
  const varia = r.L.filter((x) => x.tipo === 'out' && x.done && x.date <= (atual ? t : fim) && !(x.item && x.item.repeat && x.item.repeat !== 'none'));
  const gastoVar = varia.reduce((s2, x) => s2 + x.valor, 0), mediaDia = diasPassados ? gastoVar / diasPassados : 0;
  // 4) média dos últimos 3 meses (quanto costuma sair e entrar por mês)
  const hist = [1, 2, 3].map((n) => resumo(somaMes(mk, -n))).filter((h) => h.L.length);
  const mediaSai = hist.length ? hist.reduce((s2, h) => s2 + h.sai, 0) / hist.length : null, mediaEntra = hist.length ? hist.reduce((s2, h) => s2 + h.entra, 0) / hist.length : null;
  let nota = 100;
  if (comp > 1) nota -= 55; else if (comp > 0.9) nota -= 35; else if (comp > 0.7) nota -= 18; else if (comp > 0.5) nota -= 6;
  nota -= Math.min(30, atras * 10);
  if (!si) nota -= 5;
  if (fimMes < 0) nota -= 15;
  if (atual && porDia > 0 && mediaDia > porDia * 1.2) nota -= 10;
  if (apertado) nota -= 5;
  if (!r.L.length) nota = null; else nota = Math.max(0, Math.min(100, Math.round(nota)));
  const nivel = nota == null ? null : nota >= 80 ? { k: 'ok', t: 'Organizada', d: 'Suas contas cabem na sua renda. Continue assim!' }
    : nota >= 55 ? { k: 'atencao', t: 'No controle, com atenção', d: apertado ? 'O mês fecha, mas o dinheiro aperta até a próxima entrada.' : 'Dá pra fechar o mês, mas fique de olho nos gastos.' }
    : nota >= 30 ? { k: 'alto', t: 'Gastando muito', d: 'Seus gastos estão perto (ou acima) do que você ganha.' }
    : { k: 'vermelho', t: 'No vermelho', d: 'O que sai está maior do que o que entra. Hora de cortar alguma coisa.' };
  const cats = {}; r.L.filter((x) => x.tipo === 'out').forEach((x) => { const k = x.finCat || (x.item?.cat === 'pagar' ? 'contas' : 'outro'); cats[k] = (cats[k] || 0) + x.valor; });
  const porCat = Object.entries(cats).map(([k, v]) => ({ k, v, nome: CAT_OUT[k]?.[0]?.replace(' (escrever)', '') || 'Outro', ic: CAT_OUT[k]?.[1] || 'plus' })).sort((a2, b2) => b2.v - a2.v);
  const A0 = { reservaMes, reservaCaixa, reserva: proxIn ? reservaCaixa : reservaMes, r, si, sa, atras, comp, fimMes, diasRest, diasPassados, livreMes, porDiaMes, porDiaCaixa, livreCaixa, diasCaixa, pagarAntes, proxIn, apertado, porDia, gastoVar, mediaDia, mediaSai, mediaEntra, nota, nivel, porCat, atual, base, livre: livreMes };
  if (atual && r.L.length) {
    const per = periodos(A0); A0.porDia = per.P[0].porDia; A0.reserva = per.reserva; A0.livreDia = per.P[0].livreDia; A0.essencialDia = per.P[0].essencial; A0.cvDia = per.cv.dia;
    // a nota não pode dizer "organizada" se em algum período falta dinheiro para as contas
    const falta = per.P.reduce((s2, p) => s2 + (p.falta || 0), 0);
    if (falta > 0 && A0.nota != null && A0.nota > 50) { A0.nota = 50; A0.nivel = { k: 'alto', t: 'Dinheiro curto', d: `Faltam ${brl(falta)} para pagar tudo antes do próximo dinheiro. Veja o que pagar primeiro.` }; }
  }
  return A0;
}
const diffDias = (a, b) => Math.round((new Date(`${b}T12:00`) - new Date(`${a}T12:00`)) / 864e5);

/* "por que eu posso gastar isso?" — a conta inteira, passo a passo */
export function openComoCalcula(mk = mesDe(todayKey())) {
  const A = analise(mk), { r } = A, t = todayKey();
  const ln = (l, v, cls = '', sub = '') => `<div class="fcc__l ${cls}"><span>${l}${sub ? `<small>${sub}</small>` : ''}</span><b>${v}</b></div>`;
  const vaiEntrar = r.L.filter((x) => x.tipo === 'in' && !x.done), faltaPagar = r.L.filter((x) => x.tipo === 'out' && !x.done);
  const lista = (L) => L.slice(0, 8).map((x) => `<div class="fcc__i"><span>${Number(x.date.slice(8))}/${x.date.slice(5, 7)} · ${esc(x.title)}</span><b>${brl(x.valor)}</b></div>`).join('') + (L.length > 8 ? `<div class="fcc__i"><span>+ ${L.length - 8} outros</span></div>` : '');
  const ritmo = A.porDia > 0 && A.mediaDia > 0 ? (A.mediaDia > A.porDia * 1.1 ? { k: 'out', t: `Você está gastando ${brl(A.mediaDia)} por dia no dia a dia — acima do que cabe (${brl(A.porDia)}). Se continuar assim, falta ${brl((A.mediaDia - A.porDia) * A.diasRest)} no fim do mês.` } : { k: 'in', t: `Você está gastando ${brl(A.mediaDia)} por dia no dia a dia — dentro do que cabe (${brl(A.porDia)}). Se continuar assim, sobra ${brl((A.porDia - A.mediaDia) * A.diasRest)}.` }) : null;
  openSheet({
    className: 'sheet--tall',
    html: `${sheetHead('Quanto posso gastar?')}
    <div class="page page--sheet fcc">
      <div class="fcc__res"><small>Livre de verdade (vontades, lazer)</small><b>${brl(A.livreDia || 0)}<em>/dia</em></b><span class="fcc__lin">${icon('utensils', 13)}<span>+ ${brl(A.essencialDia || 0)}/dia pro básico (comida, passagem)</span></span><span class="fcc__lin">${icon('shield', 13)}<span>${brl(A.reserva || 0)} guardados para imprevistos</span></span><span>${brl(A.porDia * 7)} por semana${A.proxIn && A.porDiaCaixa < A.porDiaMes ? ` · até o dia ${Number(A.proxIn.date.slice(8))}; depois sobe` : ` · ${brl(A.porDia * A.diasRest)} até ${ultimoDia(mk)}/${mk.slice(5)}`}</span></div>
      <h3 class="fin__h">${icon('calcl', 15)} A conta do mês</h3>
      <div class="fin__card fcc__conta">
        ${ln(A.si ? 'Saldo nas contas hoje' : 'Em mãos (recebido − pago)', brl(A.base), '', A.si ? 'o que você informou + o que entrou − o que saiu' : 'informe seu saldo para ficar mais preciso')}
        ${ln('+ Ainda vai entrar este mês', brl(r.aReceber), 'is-in')}${lista(vaiEntrar)}
        ${ln('− Ainda falta pagar este mês', brl(r.aPagar), 'is-out')}${lista(faltaPagar)}
        ${ln('= Sobra depois das contas', brl(A.livreMes), 'is-total')}
        ${ln('− Reserva para imprevistos', brl(A.reservaMes), 'is-out', 'passagem extra, remédio, consulta, conserto — não é para gastar')}
        ${ln(`÷ ${A.diasRest} ${A.diasRest === 1 ? 'dia' : 'dias'} que faltam`, `${brl(A.porDiaMes)}/dia`, 'is-total')}
      </div>
      ${A.proxIn ? `<h3 class="fin__h">${icon('clock', 15)} Até o próximo dinheiro cair</h3>
      <div class="fin__card fcc__conta${A.apertado ? ' is-aperto' : ''}">
        ${ln(`Próxima entrada: ${esc(A.proxIn.title)}`, `dia ${Number(A.proxIn.date.slice(8))}`, '', `daqui ${A.diasCaixa} ${A.diasCaixa === 1 ? 'dia' : 'dias'}`)}
        ${ln('Dinheiro de hoje', brl(A.base))}
        ${ln('− Contas que vencem antes disso', brl(A.pagarAntes), 'is-out')}
        ${ln(`= Sobra até dia ${Number(A.proxIn.date.slice(8))}`, brl(A.livreCaixa), 'is-total')}
        ${ln('− Reserva para imprevistos', brl(A.reservaCaixa), 'is-out', 'fica guardada até o dinheiro cair')}
        ${ln(`÷ ${A.diasCaixa} ${A.diasCaixa === 1 ? 'dia' : 'dias'}`, `${brl(A.porDiaCaixa)}/dia`, 'is-total')}
        <p class="fhelp">${A.porDiaCaixa < A.porDiaMes ? `Por isso o valor de hoje é <b>${brl(A.porDia)}</b>: o mês fecha bem, mas até o dia ${Number(A.proxIn.date.slice(8))} o dinheiro é curto. Depois que entrar, o valor por dia sobe.` : 'O dinheiro de hoje já cobre as contas até a próxima entrada.'}</p>
      </div>` : ''}
      <h3 class="fin__h">${icon('pulse', 15)} Seu ritmo de gastos</h3>
      <div class="fin__card">
        ${ln('Gastos do dia a dia neste mês', brl(A.gastoVar), '', `em ${A.diasPassados} ${A.diasPassados === 1 ? 'dia' : 'dias'} (sem contar contas fixas)`)}
        ${ln('Média por dia', brl(A.mediaDia))}${ln('Média por semana', brl(A.mediaDia * 7))}${ln('No ritmo de agora, no mês', brl(A.mediaDia * ultimoDia(mk)))}
        ${A.mediaSai != null ? ln('Média de saídas dos últimos meses', `${brl(A.mediaSai)}/mês`, '', `entradas: ${brl(A.mediaEntra)}/mês`) : ''}
        ${ritmo ? `<div class="fcc__ritmo is-${ritmo.k}">${icon(ritmo.k === 'in' ? 'check' : 'alert', 15)} ${ritmo.t}</div>` : `<p class="fhelp">Lance seus gastos em “Gastei” (mercado, barbeiro, Uber…) para eu calcular seu ritmo.</p>`}
      </div>
      <p class="fhelp">${icon('info', 12)} O cálculo usa só o que você lançou aqui. Quanto mais completo (saldo, salário, contas fixas e gastos do dia a dia), mais certo fica.</p>
    </div>`,
  });
}

/* números que sobem/descem animados (como app de banco) */
const ultimos = {};
let abertoEm = 0; // quando a tela abriu: o que muda logo em seguida é carregamento, não dinheiro entrando
let oculto = (() => { try { return localStorage.getItem('lembra.fin.oculto') === '1'; } catch { return false; } })();
const ease = (x) => 1 - Math.pow(1 - x, 3);
/* a etiqueta "+ R$" só aparece quando o valor mudou de verdade: abrir a tela não é dinheiro entrando */
function animaNumeros(root) {
  root.querySelectorAll('[data-num]').forEach((el) => {
    const k = el.dataset.k, alvo = Number(el.dataset.num) || 0, mudou = ultimos[k] !== undefined && Date.now() - abertoEm > 1500, de = ultimos[k] ?? (el.dataset.zero ? 0 : alvo);
    ultimos[k] = alvo;
    if (oculto) { el.textContent = 'R$ •••••'; return; }
    if (de === alvo || matchMedia('(prefers-reduced-motion: reduce)').matches) { el.textContent = brl(alvo); return; }
    const t0 = performance.now(), dur = Math.min(1400, 600 + Math.abs(alvo - de) / 20);
    if (el.dataset.delta !== undefined && mudou) { const d = alvo - de; const ch = document.createElement('span'); ch.className = `fin__delta ${d > 0 ? 'is-up' : 'is-down'}`; ch.textContent = `${d > 0 ? '+' : '−'} ${brl(Math.abs(d))}`; el.parentElement.appendChild(ch); setTimeout(() => ch.remove(), 2200); el.classList.add(d > 0 ? 'is-sobe' : 'is-desce'); setTimeout(() => el.classList.remove('is-sobe', 'is-desce'), 1200); }
    const passo = (now) => { const p = Math.min(1, (now - t0) / dur); el.textContent = brl(de + (alvo - de) * ease(p)); if (p < 1) requestAnimationFrame(passo); };
    requestAnimationFrame(passo);
  });
}
const num = (k, v, extra = '') => `<span data-num="${v}" data-k="${k}" ${extra}>${oculto ? 'R$ •••••' : brl(v)}</span>`;
const pct = (v) => `${Math.round(v * 100)}%`;
const barra = (v, cls = '') => `<div class="fin__bar ${cls}"><i style="width:${Math.max(0, Math.min(100, v * 100))}%"></i></div>`;
const dataLonga = (k) => { const t = todayKey(); if (k === t) return 'Hoje'; if (k === addDays(t, 1)) return 'Amanhã'; if (k === addDays(t, -1)) return 'Ontem'; const d = new Date(`${k}T12:00`); return `${DIAS_SEM[d.getDay()]}, ${d.getDate()} de ${NOMES[d.getMonth()]}`; };

/* ícone colorido de um lançamento */
const RENDA_IC = { clt: 'bank', decimo: 'gift', ferias: 'sun', plr: 'target', bonus: 'star', comissao: 'percent', prolabore: 'building', autonomo: 'briefcase', freela: 'laptop', vendas: 'store', aposentadoria: 'user', pensao: 'users', beneficio: 'shield', aluguel: 'key', rendimento: 'chart', bolsa: 'gradcap', vale: 'utensils', mesada: 'heart', outro: 'plus' };
const RENDA_CURTO = { clt: 'Salário', decimo: '13º', ferias: 'Férias', plr: 'PLR', bonus: 'Bônus', comissao: 'Comissão', prolabore: 'Pró-labore', autonomo: 'MEI', freela: 'Freela', vendas: 'Vendas', aposentadoria: 'INSS', pensao: 'Pensão', beneficio: 'Benefício', aluguel: 'Aluguel', rendimento: 'Rendimento', bolsa: 'Bolsa', vale: 'Auxílio/vale', mesada: 'Mesada', outro: 'Outro' };
function icDe(x) {
  if (x.tipo === 'in') {
    if (x.empresa) return { ic: 'building', c: '#12A150' };
    if (x.renda) return { ic: RENDA_IC[x.renda.tipoRenda] || 'bank', c: '#12A150' };
    return { ic: CAT_IN[x.item?.finCat]?.[1] || 'cash', c: '#12A150' };
  }
  return { ic: CAT_OUT[x.finCat]?.[1] || 'receipt', c: corCat(x.finCat) };
}
const tile = (ic, c, n = 20) => `<span class="fz__tile" style="--c:${c}">${icon(ic, n)}</span>`;
const quando = (k) => { const n = diffDias(todayKey(), k); return n === 0 ? 'hoje' : n === 1 ? 'amanhã' : n === -1 ? 'ontem' : n > 0 ? `em ${n} dias` : `há ${-n} dias`; };
const dm = (k) => `${Number(k.slice(8))}/${k.slice(5, 7)}`;
const V = (v) => (oculto ? 'R$\u00a0•••' : brl(v).replace('R$ ', 'R$\u00a0')); // espaço que não quebra: "R$" nunca fica sozinho no fim da linha

/* tela do Financeiro: só o essencial, de bate-pronto */
export function openFinancas() {
  let mk = mesDe(todayKey()), verPagas = false, verRecebidas = false, verPlano = false;
  const linha = (x, tag = '') => {
    const { ic, c } = icDe(x), t = todayKey(), late = !x.done && x.date < t;
    return `<div class="fz__row${x.done ? ' is-done' : ''}${late ? ' is-late' : ''}" data-abre="${esc(x.id)}" data-d="${x.date}">
      ${tile(ic, c)}
      <div class="fz__rt"><strong>${esc(x.title)}</strong><small>${tag}<span class="nowrap">${x.done ? (x.tipo === 'in' ? 'recebido' : 'pago') : late ? (x.tipo === 'in' ? 'ainda não marcou' : 'atrasada') : `${tag ? '' : `${x.tipo === 'in' ? 'cai' : 'vence'} `}${dm(x.date)} · ${quando(x.date)}`}</span></small></div>
      <b class="fz__rv is-${x.tipo}">${V(x.valor)}</b>
      <button class="fz__ok${x.done ? ' is-on' : ''}" data-mark="${esc(x.id)}" data-d="${x.date}" aria-label="${x.done ? 'Desmarcar' : x.tipo === 'in' ? 'Marcar como recebido' : 'Marcar como pago'}">${icon('check', 16)}</button>
    </div>`;
  };
  const html = () => {
    const A = analise(mk), { r } = A, t = todayKey();
    const contas = r.L.filter((x) => x.tipo === 'out'), entradas = r.L.filter((x) => x.tipo === 'in');
    const cPend = contas.filter((x) => !x.done), cPagas = contas.filter((x) => x.done);
    const ePend = entradas.filter((x) => !x.done), eRec = entradas.filter((x) => x.done);
    const proxIn = ePend.filter((x) => !A.atual || x.date >= t)[0] || null;
    const proxOut = cPend.slice().sort((a, b) => (a.date < b.date ? -1 : 1))[0] || null;
    const { ord, sobra } = ordemPagar(A);
    const nEspera = ord.filter((o) => !o.da).length;
    const destaque = (lbl, x, tipo, vazio) => {
      const c = tipo === 'in' ? '#12A150' : '#E5484D';
      if (!x) return `<div class="l-tile l-tile--2 fz2-k is-vazio" style="--c:${c}"><span class="l-tile__lab">${icon(tipo === 'in' ? 'cash' : 'receipt', 14)} ${lbl}</span><span class="l-tile__foot">${vazio}</span></div>`;
      return `<div class="l-tile l-tile--2 fz2-k is-${tipo}" style="--c:${c}"><span class="l-tile__lab">${icon(tipo === 'in' ? 'cash' : 'receipt', 14)} ${lbl}</span><b class="l-tile__big">${V(x.valor)}</b><span class="l-tile__foot"><b>${esc(x.title)}</b><br>${dm(x.date)} · ${quando(x.date)}</span></div>`;
    };
    const vazio = !r.L.length && !A.si;
    const [mesN, anoN] = nomeMes(mk).split(' de ');
    const temSaldo = A.si || r.L.length;
    return `${sheetHead('', { left: `<button class="btn-text" data-hist>${icon('clock', 18)} Histórico</button>`, right: `<button class="iconbtn" data-olho aria-label="${oculto ? 'Mostrar valores' : 'Esconder valores'}">${icon(oculto ? 'eyeoff' : 'eye', 20)}</button>` })}
    <div class="page page--sheet fz v2">
      <div class="sd3-top fz2-top"><small>Financeiro · ${icon('lock', 12)} só você vê</small>
        <div class="fz2-mes"><h1 class="sd3-top__t">${esc(mesN)} <span>${esc(anoN)}</span></h1><button class="iconbtn" data-m="-1" aria-label="Mês anterior">${icon('left', 18)}</button><button class="iconbtn" data-m="1" aria-label="Próximo mês">${icon('right', 18)}</button></div></div>

      <section class="sd3-hero fz2-hero${A.base < 0 ? ' is-neg' : ''}" style="--g:${A.base < 0 ? '#E5484D' : '#2BD17E'}">${capa('financas', '')}
        <button class="sd3-hero__top fz2-htop" data-saldo><i></i>${A.si ? 'Tenho nas contas' : 'Quanto tenho hoje?'} ${icon('edit', 12)}</button>
        <div class="fz__big fz2-big">${temSaldo ? num('saldo', A.atual ? A.base : r.saldo, 'data-delta data-zero="1"') : '<button class="fz2-vazio" data-saldo2>Toque para informar</button>'}</div>
        <p class="sd3-hero__p">${!temSaldo ? 'Some o que você tem no banco e na carteira. Com isso eu calculo quanto dá pra gastar por dia.' : A.atual && r.L.length ? `Livre hoje <b class="fz2-livre">${V(A.livreDia || 0)}</b>${A.essencialDia > 0 ? ` · mais ${V(A.essencialDia)}/dia separados pro dia a dia` : ''}.` : `Saldo previsto para o fim de ${esc(mesN.toLowerCase())}.`}</p>
        ${A.atual && r.L.length ? `<div class="sd3-hero__acts"><button class="l-live__b is-claro" data-como>${icon('cash', 16)} Como calculei</button></div>` : ''}
      </section>
      <div class="fz__acts">
        <button data-op2="in"><i>${icon('plus', 22)}</i><span>Entrou</span></button>
        <button data-op2="out"><i>${icon('cart', 22)}</i><span>Gastei</span></button>
        <button data-op2="fixa"><i>${icon('calendar', 22)}</i><span>Conta fixa</span></button>
        <button data-op2="renda"><i>${icon('briefcase', 22)}</i><span>Renda</span></button>
      </div>
      <button class="cz4-row fz__auto" data-auto><span class="cz4-ic" style="--c:#0E8C8A">${icon('download', 17)}</span><span class="cz4-row__t"><b>Trazer do banco, sem digitar</b><small>Extrato, fatura ou notificação do Nubank, Inter, Mercado Pago…</small></span>${icon('right', 16)}</button>

      ${vazio ? ilustraVazio('financas', 'Nenhum lançamento ainda', 'Anote saldo e contas: eu aviso antes de vencer.') : ''}
      ${vazio ? `<section class="fz__card fz__comeca"><h3>Comece em 3 toques</h3>
        <button data-saldo2>${tile('bank', '#0E8C8A')}<span><b>Quanto tenho hoje</b><small>some todas as contas</small></span>${icon('right', 16)}</button>
        <button data-renda>${tile('briefcase', '#12A150')}<span><b>Meu salário / renda</b><small>cai sozinho todo mês</small></span>${icon('right', 16)}</button>
        <button data-fixa>${tile('bolt', '#2F6FE4')}<span><b>Minhas contas fixas</b><small>luz, água, aluguel, cartão…</small></span>${icon('right', 16)}</button></section>` : `
      <div class="l-bento fz2-bento">
        ${destaque('Próxima entrada', proxIn, 'in', 'Nenhuma entrada prevista')}
        ${destaque('Próxima conta', proxOut, 'out', 'Nenhuma conta pendente')}
      </div>

      ${(() => { const C = checagens().filter((c) => c.nivel >= 2); return C.length ? `<section class="fz__card fz__alertas"><div class="fz__dh"><span class="fz__masc">${sininho('desconfiado', { size: 64 })}</span><div class="fz__bal"><strong>${C.length === 1 ? 'Uma coisa não bate' : `${C.length} coisas não batem`}</strong><small>Conferi suas contas e achei isso:</small></div></div>${C.slice(0, 3).map((c) => `<div class="fz__al is-n${c.nivel}">${icon(c.ic, 18)}<div><b>${esc(c.titulo)}</b><small>${esc(c.texto)}</small><button class="fz__okb" data-disp="${esc(c.titulo)}">${icon('check', 13)} Está certo assim</button></div></div>`).join('')}${C.length > 3 ? `<button class="fz__mais" data-analise>Ver todos (${C.length}) ${icon('right', 14)}</button>` : ''}</section>` : ''; })()}
      ${A.atual && r.L.length ? (() => { const { P, cv } = periodos(A); return `<section class="fz__card fz__tl"><h3 class="fin__h">${icon('route', 15)} Livre por dia, período a período</h3>
        ${P.map((p, i) => `<div class="fz__per${p.falta ? ' is-falta' : p.ok ? '' : ' is-baixo'}"><span class="fz__pd"><b>${dm(p.de)}${p.dias > 1 ? `–${dm(p.ate)}` : ''}</b><small>${i === 0 ? 'agora' : `cai ${esc(p.fontes.map((x) => x.title).join(', '))}`}</small></span>
          <span class="fz__pt"><b>${V(p.ok && !p.falta ? p.livreDia : p.porDia)}<em>/dia</em></b><small class="${p.falta || !p.ok ? 'is-out' : ''}">${p.falta ? `faltam ${V(p.falta)} para as contas` : p.ok ? `livre · mais ${V(p.essencial)}/dia pro básico` : `abaixo do básico (${V(cv.dia)}/dia)`}</small><small class="fz__flx">${[i ? `entra ${V(p.entra)}` : `tem ${V(p.entra)}`, p.sai ? `contas ${V(p.sai)}` : '', p.passa > 0.5 ? `<b>guarde ${V(p.passa)}</b> pro período seguinte` : ''].filter(Boolean).join(' · ')}</small></span></div>`).join('')}
        <button class="fz__mais" data-como>Como calculei ${icon('right', 14)}</button></section>`; })() : ''}
      ${!ord.length && A.atual && r.L.length ? `<section class="fz__card fz__dica"><div class="fz__dh"><span class="fz__masc">${sininho('comemora', { size: 64 })}</span><div class="fz__bal"><strong>Tudo pago por aqui!</strong><small>${proxIn ? `O próximo dinheiro cai ${dm(proxIn.date)}. Livre hoje: ${V(A.livreDia || 0)}.` : 'Nenhuma conta pendente este mês. Que tal guardar uma parte?'}</small></div></div></section>` : ''}
      ${A.atual && (ord.length || A.si) ? (() => { const Pl = plano(entradaCerebro(A)), ate = Pl.ate ? dm(Pl.ate) : 'o fim do mês';
        const ROT = { pagar: (p) => (p.atrasada || p.quando === t ? 'Pague hoje' : `Pague dia ${Number(p.quando.slice(8))}`), apertar: (p) => (p.quando === t ? 'Pague hoje' : `Pague dia ${Number(p.quando.slice(8))}`), segurar: () => `Segure até ${ate}`, depois: () => (Pl.proxIn ? `Com ${Pl.proxIn.title}` : 'Depois') };
        const sub = (p) => (p.acao === 'segurar' ? (p.custo >= 0.5 ? `${p.atraso} ${p.atraso === 1 ? 'dia' : 'dias'} de atraso custam ~${V(p.custo)}` : `esperar ${p.atraso} ${p.atraso === 1 ? 'dia' : 'dias'} quase não custa nada`) : p.acao === 'apertar' ? `aperta o dia a dia: ${p.porque}` : p.acao === 'depois' ? `vence ${dm(p.c.date)}` : p.porque);
        const vis = verPlano ? Pl.passos : Pl.passos.slice(0, 4);
        return `<section class="fz__card cb">
        <div class="cb__h"><span class="cz4-ic" style="--c:#7A5AF8">${icon('sparkles', 18)}</span><div><b>Seu plano até ${esc(ate)}</b><small>${esc(Pl.resumo)}</small></div></div>
        ${vis.length ? `<div class="cb__l">${vis.map((p) => `<div class="cb__r is-${p.acao}"><i>${esc(ROT[p.acao](p))}</i><span><b>${esc(p.c.title)}</b><small>${esc(sub(p))}</small></span><em>${V(p.c.valor)}</em></div>`).join('')}</div>` : ''}
        ${Pl.passos.length > 4 ? `<button class="fz__mais" data-vplano>${verPlano ? 'Ver menos' : `Ver o plano todo (${Pl.passos.length})`} ${icon(verPlano ? 'down' : 'right', 14)}</button>` : ''}
        ${Pl.dicas.slice(0, 2).map((d) => `<div class="cb__dica">${icon(d.ic, 16)}<span><b>${esc(d.t)}</b><small>${esc(d.d)}</small></span></div>`).join('')}
        <div class="cb__acts"><button data-sim>${icon('cart', 16)} E se eu gastar…?</button><button data-vida>${icon('utensils', 16)} Custo de viver</button></div>
      </section>`; })() : ''}

      <section class="fz__sec">
        <h3><span>${icon('receipt', 16)} Contas do mês</span><b class="is-out">${V(r.aPagar)} <small>a pagar</small></b></h3>
        ${contasFixas().length ? `<button class="ffx__abre" data-fixas>${icon('calendar', 16)}<span>Contas fixas <small>${contasFixas().length} · ver, editar e apagar</small></span>${icon('right', 16)}</button>` : ''}
        ${cPend.length ? (() => { // na ordem certa de pagar, com a etiqueta "pode pagar / aperta / não dá"
          const T = { da: ['is-da', 'pode pagar'], aperta: ['is-aperta', 'aperta'], falta: ['is-falta', 'não dá'], depois: ['is-espera', 'próximo dinheiro'] };
          const pos = new Map(A.atual ? ord.map((o, i) => [`${o.x.id}|${o.x.date}`, [i, o.st]]) : []);
          return cPend.slice().sort((a, b) => (pos.get(`${a.id}|${a.date}`)?.[0] ?? 99) - (pos.get(`${b.id}|${b.date}`)?.[0] ?? 99))
            .map((x) => { const st = pos.get(`${x.id}|${x.date}`)?.[1]; return linha(x, st && T[st] ? `<em class="fz__tag ${T[st][0]}">${T[st][1]}</em>` : ''); }).join('');
        })() : `<p class="fz__nada">${icon('check', 14)} Nenhuma conta pendente</p>`}
        ${cPagas.length ? `<button class="fz__mais" data-vp>${verPagas ? 'Esconder' : 'Ver'} pagas (${cPagas.length} · ${V(r.pago)}) ${icon(verPagas ? 'down' : 'right', 14)}</button>${verPagas ? cPagas.map((x) => linha(x)).join('') : ''}` : ''}
      </section>

      <section class="fz__sec">
        <h3><span>${icon('cash', 16)} Entradas do mês</span><b class="is-in">${V(r.aReceber)} <small>a receber</small></b></h3>
        ${ePend.length ? ePend.map((x) => linha(x)).join('') : `<p class="fz__nada">Nenhuma entrada pendente</p>`}
        ${eRec.length ? `<button class="fz__mais" data-vr>${verRecebidas ? 'Esconder' : 'Ver'} recebidas (${eRec.length} · ${V(r.recebido)}) ${icon(verRecebidas ? 'down' : 'right', 14)}</button>${verRecebidas ? eRec.map((x) => linha(x)).join('') : ''}` : ''}
      </section>

      <button class="fz__analise" data-analise>${tile('chart', '#E8590C', 18)}<span><b>Análise do mês</b><small>${A.nivel ? `${esc(A.nivel.t)} · nota ${A.nota}` : 'saúde financeira'} · para onde vai o dinheiro</small></span>${icon('right', 16)}</button>`}

    </div>
`;
  };
  let solta = null;
  openSheet({
    className: 'sheet--tall sheet--pagina', pagina: 'financas',
    html: html(),
    onClose: () => solta && solta(),
    onMount: (s) => {
      abertoEm = Date.now();
      let tm; solta = personal.on(() => { clearTimeout(tm); tm = setTimeout(() => { if (s.el.isConnected) desenha(); }, 120); });
      const desenha = () => { s.set(html()); bind(); };
      const re = () => setTimeout(desenha, 200);
      const on = (q, f) => s.el.querySelectorAll(q).forEach((b) => (b.onclick = (e) => { e.stopPropagation(); f(b); }));
      const bind = () => {
        animaNumeros(s.el);
        on('[data-m]', (b) => { mk = somaMes(mk, Number(b.dataset.m)); Object.keys(ultimos).forEach((k) => delete ultimos[k]); desenha(); });
        on('[data-olho]', () => { oculto = !oculto; try { localStorage.setItem('lembra.fin.oculto', oculto ? '1' : '0'); } catch { /* ok */ } desenha(); });
        on('[data-mark]', async (b) => {
          const x = resumo(mk).L.find((y) => y.id === b.dataset.mark && y.date === b.dataset.d); if (!x) return;
          await marcar(x); toast(x.done ? 'Desmarcado' : x.tipo === 'in' ? `Recebido: ${brl(x.valor)}` : `Pago: ${brl(x.valor)}`); if (!x.done) momentoConta(x);
          re();
        });
        on('[data-abre]', (b) => {
          const x = resumo(mk).L.find((y) => y.id === b.dataset.abre && y.date === b.dataset.d); if (!x) return;
          if (x.renda) return editarRenda(rendas().find((y) => y.id === x.renda.id), re);
          if (x.item) import('./views/personal.js').then((m) => m.openPersonalEditor(x.item.id)).catch(() => {});
        });
        on('[data-vida]', () => editarCustoVida(re));
        on('[data-vplano]', () => { verPlano = !verPlano; desenha(); });
        on('[data-sim]', () => import('./fin-auto.js').then((m) => m.abreSimula()));
        on('[data-auto]', () => import('./fin-auto.js').then((m) => m.abreAuto(re)));
        on('[data-hist]', () => openHistorico(re));
        on('[data-fixas]', () => openFixas(re));
        on('[data-disp]', (b) => { dispensa(b.dataset.disp); toast('Ok, não aviso mais disso'); desenha(); });
        on('[data-vp]', () => { verPagas = !verPagas; desenha(); });
        on('[data-vr]', () => { verRecebidas = !verRecebidas; desenha(); });
        on('[data-saldo], [data-saldo2]', () => editarSaldo(re));
        on('[data-como]', () => openComoCalcula(mk));
        on('[data-analise]', () => openAnalise(mk, re));
        on('[data-renda]', () => editarRenda(null, re));
        on('[data-fixa]', () => novoLancamento('out', 'fixa', re));
        on('[data-novo]', () => menuNovo(re));
        on('[data-op2]', (b) => { const o = b.dataset.op2; o === 'renda' ? editarRenda(null, re) : o === 'fixa' ? novoLancamento('out', 'fixa', re) : novoLancamento(o, 'agora', re); });
        const m = s.el.querySelector('.fz__masc [data-snh]'); if (m) { alive(); vivo(m, { gestos: ['pisca', 'olhaLados', 'sim'], cada: [3, 7] }); }
      };
      bind();
    },
  });
}
/* o "+": quatro opções grandes, só ícone e uma palavra */
function menuNovo(depois) {
  openSheet({
    className: 'sheet--dialog',
    html: `<div class="dialog fz__menu"><h3>Adicionar</h3>
      <div class="fz__mg">
        <button data-op="in">${tile('plus', '#12A150', 26)}<b>Entrou</b><small>Pix, venda</small></button>
        <button data-op="out">${tile('cart', '#E5484D', 26)}<b>Gastei</b><small>compra, Pix</small></button>
        <button data-op="fixa">${tile('calendar', '#2F6FE4', 26)}<b>Conta fixa</b><small>luz, aluguel</small></button>
        <button data-op="renda">${tile('briefcase', '#0E8C8A', 26)}<b>Renda fixa</b><small>salário</small></button>
      </div><button class="btn btn--ghost btn--block" data-close>Cancelar</button></div>`,
    onMount: (a) => a.el.querySelectorAll('[data-op]').forEach((b) => (b.onclick = () => {
      a.close(); const o = b.dataset.op;
      setTimeout(() => (o === 'renda' ? editarRenda(null, depois) : o === 'fixa' ? novoLancamento('out', 'fixa', depois) : novoLancamento(o, 'agora', depois)), 150);
    })),
  });
}
/* análise: saúde, para onde vai o dinheiro, ritmo e rendas fixas */
function openAnalise(mk, depois) {
  const html = () => {
    const A = analise(mk), { r } = A, rs = rendas();
    return `${sheetHead('Análise do mês')}
    <div class="page page--sheet fin fz">
      ${A.nivel ? `<section class="fin__card fin__saude is-${A.nivel.k}">
        <div class="fin__saude-top"><div class="fin__nota" style="--n:${A.nota}"><b>${A.nota}</b><small>/100</small></div>
        <div><small>Saúde financeira</small><strong>${A.nivel.t}</strong><p>${A.nivel.d}</p></div></div>
        <div class="fin__met">
          <div><small>Da renda comprometida</small><b>${r.entra ? pct(Math.min(A.comp, 9.99)) : '—'}</b>${barra(Math.min(1, A.comp), A.comp > 0.9 ? 'is-out' : A.comp > 0.7 ? 'is-warn' : 'is-in')}<em>ideal: até 70%</em></div>
          <button class="fin__met-b fdv__ir" data-fdv><small>Sobra do mês</small><b>${V(r.saldo)}</b><em>entra ${V(r.entra)} − sai ${V(r.sai)}</em><em class="fdv__ver">De onde vem ${icon('right', 12)}</em></button>
        </div></section>` : ''}
      ${(() => { const C = checagens(); return `<section class="fin__card"><h3 class="fin__h">${icon('search', 15)} Pontos de atenção</h3>${C.length ? C.map((c) => `<div class="fz__al is-n${c.nivel}">${icon(c.ic, 18)}<div><b>${esc(c.titulo)}</b><small>${esc(c.texto)}</small></div></div>`).join('') : `<p class="fhelp">${icon('check', 13)} Conferi tudo: nada fora do lugar.</p>`}</section>`; })()}
      ${(() => { // de onde vem cada real que entra: renda fixa, cliente do Trabalho ou lançamento/lembrete
        const G = new Map();
        r.L.filter((x) => x.tipo === 'in').forEach((x) => {
          const k = x.empresa ? `e:${x.empresa.id}` : x.renda ? `r:${x.renda.id}` : `i:${x.id}`;
          if (!G.has(k)) G.set(k, { k, x, nome: x.title || 'Entrada', orig: x.empresa ? 'Cliente do modo Trabalho' : x.renda ? 'Renda fixa' : 'Lançamento ou lembrete "A receber"', v: 0, n: 0 });
          const g = G.get(k); g.v += x.valor; g.n++;
        });
        const L = [...G.values()].sort((a, b) => b.v - a.v);
        const fora = (store.state?.companies || []).filter((c) => semEmp().has(c.id));
        if (!L.length && !fora.length) return '';
        return `<section class="fin__card fdv" id="fdv"><h3 class="fin__h">${icon('cash', 15)} De onde vem o dinheiro <b class="fdv__tot">${V(r.entra)}</b></h3>
          <p class="fhelp">Tudo que entra neste mês. Se algo não é seu dinheiro pessoal, toque para corrigir.</p>
          ${L.map((g) => `<div class="fdv__r"><span class="fdv__t"><b>${esc(g.nome)}</b><small>${esc(g.orig)}${g.n > 1 ? ` · ${g.n}× no mês` : ''}</small></span><b class="fdv__v">${V(g.v)}</b>
            <span class="fdv__a">${g.x.empresa ? `<button data-sememp="${esc(g.x.empresa.id)}">Não contar aqui</button>` : g.x.renda ? `<button data-er="${esc(g.x.renda.id)}">Editar</button>` : g.x.item ? `<button data-ei="${esc(g.x.item.id)}">Editar ou apagar</button>` : ''}</span></div>`).join('')}
          ${fora.length ? `<p class="fhelp">Não contados no dinheiro pessoal: ${fora.map((c) => `<button class="fdv__volta" data-comemp="${esc(c.id)}">${esc(c.name)} · voltar a contar</button>`).join(' ')}</p>` : ''}
        </section>`; })()}
      ${A.atual ? `<button class="fz__analise" data-como>${tile('calcl', '#0E8C8A', 18)}<span><b>Livre: ${V(A.livreDia || 0)}/dia</b><small>ver a conta, seu ritmo e médias</small></span>${icon('right', 16)}</button>` : ''}
      ${A.porCat.length ? `<section class="fin__card"><h3 class="fin__h">${icon('chart', 15)} Para onde vai seu dinheiro</h3>${A.porCat.slice(0, 8).map((c) => `<div class="fin__cat">${tile(c.ic, corCat(c.k), 15)}<div><div class="fin__cat-t"><strong>${esc(c.nome)}</strong><b>${V(c.v)}</b></div><div class="fin__bar"><i style="width:${r.sai ? (c.v / r.sai) * 100 : 0}%;background:${corCat(c.k)}"></i></div></div><small>${r.sai ? pct(c.v / r.sai) : ''}</small></div>`).join('')}</section>` : ''}
      <section class="fin__card"><h3 class="fin__h">${icon('briefcase', 15)} Rendas fixas</h3>
        ${rs.length ? rs.map((x) => `<button class="fin__rf" data-er="${esc(x.id)}">${tile(RENDA_IC[x.tipoRenda] || 'bank', '#12A150', 16)}<span><strong>${esc(x.title || (x.tipoRenda === 'outro' ? x.outro : TIPOS_RENDA[x.tipoRenda]) || 'Renda')}</strong><small>${esc(diasTxt(x))}</small></span><b>${V(x.valor)}</b>${icon('right', 16)}</button>`).join('') : '<p class="fhelp">Nenhuma ainda.</p>'}
        <button class="btn btn--soft btn--block" data-nr>${icon('plus', 16)} Nova renda fixa</button>
      </section>
    </div>`;
  };
  let solta = null;
  openSheet({
    className: 'sheet--tall', html: html(), onClose: () => solta && solta(),
    onMount: (s) => {
      const re = () => setTimeout(() => { s.set(html()); bind(); depois && depois(); }, 200);
      let tm; solta = personal.on(() => { clearTimeout(tm); tm = setTimeout(() => { if (s.el.isConnected) { s.set(html()); bind(); } }, 150); });
      const bind = () => {
        const c = s.el.querySelector('[data-como]'); if (c) c.onclick = () => openComoCalcula(mk);
        s.el.querySelectorAll('[data-er]').forEach((b) => (b.onclick = () => editarRenda(rendas().find((x) => x.id === b.dataset.er), re)));
        s.el.querySelector('[data-nr]').onclick = () => editarRenda(null, re);
        const ir = s.el.querySelector('[data-fdv]'); if (ir) ir.onclick = () => s.el.querySelector('#fdv')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
        s.el.querySelectorAll('[data-sememp]').forEach((b) => (b.onclick = () => { const c = (store.state?.companies || []).find((y) => y.id === b.dataset.sememp); contaEmpresa(b.dataset.sememp, false); toast(`${c?.name || 'Cliente'} não conta mais no seu dinheiro pessoal`); re(); }));
        s.el.querySelectorAll('[data-comemp]').forEach((b) => (b.onclick = () => { contaEmpresa(b.dataset.comemp, true); toast('Voltou a contar'); re(); }));
        s.el.querySelectorAll('[data-ei]').forEach((b) => (b.onclick = () => import('./views/personal.js').then((m) => m.openPersonalEditor(b.dataset.ei)).catch(() => {})));
      };
      bind();
    },
  });
}
const diasTxt = (r) => (r.freq === 'quinzenal' ? `dias ${r.dia || 15} e ${r.dia2 || 30}` : r.freq === 'semanal' ? `toda ${DIAS_SEM[Number(r.semana ?? 5)]}` : r.freq === 'anual' ? `todo ano em ${r.dia || 20}/${String(r.mes || 12).padStart(2, '0')}` : r.freq === 'avulso' ? `só em ${r.data ? dm(r.data) : '—'}` : `todo dia ${r.dia || 5}`);
function editarCustoVida(depois) {
  const A = analise(), cv = custoVida(A);
  openSheet({
    className: 'sheet--dialog',
    html: `<div class="dialog fin__novo"><h3>Quanto você gasta pra viver por dia?</h3>
      <p class="fhelp">Comida, passagem/combustível, coisas de casa${/sim|caminho/.test(String(store.profile?.vida?.filhos || '')) ? ', filhos' : ''}. O app guarda esse dinheiro antes de mandar pagar contas, pra você não ficar sem nada até o próximo salário.</p>
      <div class="fz__cvl">${cv.itens.map(([n, v]) => `<div><span>${esc(n)}</span><b>${brl(v)}</b></div>`).join('')}<div class="is-t"><span>Hoje uso</span><b>${brl(cv.dia)}/dia</b></div></div>
      <input class="input fin__valor" data-v inputmode="numeric" placeholder="${esc(String(cv.dia.toFixed(2)).replace('.', ','))}">
      <button class="btn btn--primary btn--block" data-ok>Usar este valor</button>
      <button class="btn btn--ghost btn--block" data-auto>Deixar o app calcular</button>
      <button class="btn btn--ghost btn--block" data-close>Cancelar</button></div>`,
    onMount: (a) => {
      a.el.querySelector('[data-ok]').onclick = () => { const v = numeroBR(a.el.querySelector('[data-v]').value); if (!(v > 0)) return toast('Escreva o valor por dia.'); savePersonal({ id: 'fin-vida', kind: 'vida', valor: v }); a.close(); depois && depois(); };
      a.el.querySelector('[data-auto]').onclick = () => { removePersonal('fin-vida'); a.close(); depois && depois(); };
    },
  });
}
function editarSaldo(depois) {
  const si = saldoInfo(), sa = saldoAtual();
  openSheet({
    className: 'sheet--dialog',
    html: `<div class="dialog fin__novo"><h3>Quanto você tem hoje?</h3>
      <p class="fhelp">Some todas as suas contas: banco, carteira digital e dinheiro em casa. Daqui pra frente o app soma o que entra e tira o que sai.</p>
      <input class="input fin__valor" data-v inputmode="numeric" placeholder="R$ 0,00" value="${si ? esc(String(sa.toFixed(2)).replace('.', ',')) : ''}">
      <button class="btn btn--primary btn--block" data-ok>Salvar saldo</button>
      ${si ? '<button class="btn btn--ghost btn--block" data-del>Não quero usar saldo</button>' : ''}
      <button class="btn btn--ghost btn--block" data-close>Cancelar</button></div>`,
    onMount: (a) => {
      a.el.querySelector('[data-v]').focus();
      a.el.querySelector('[data-ok]').onclick = () => {
        const raw = a.el.querySelector('[data-v]').value.trim(), v = numeroBR(raw);
        if (!raw || !(v >= 0)) return toast('Escreva o valor.');
        savePersonal({ id: 'fin-saldo', kind: 'saldo', valor: v, date: todayKey(), at: Date.now() });
        a.close(); depois && depois();
      };
      const d = a.el.querySelector('[data-del]'); if (d) d.onclick = () => { removePersonal('fin-saldo'); a.close(); depois && depois(); };
    },
  });
}
/* grade de ícones: os mais usados primeiro e "Mais" para o resto */
function grade(keys, todos, sel, attr, labels, cor, icones) {
  const cell = (k) => `<button type="button" class="fz__gi${k === sel ? ' is-on' : ''}" data-${attr}="${k}">${tile(icones(k), cor(k), 20)}<span>${esc(labels(k))}</span></button>`;
  const resto = todos.filter((k) => !keys.includes(k));
  return `<div class="fz__gr">${keys.map(cell).join('')}${resto.length ? `<button type="button" class="fz__gi fz__gmais" data-gmais>${tile('more', '#64748B', 20)}<span>Mais</span></button>` : ''}</div>
    ${resto.length ? `<div class="fz__gr" data-gresto hidden>${resto.map(cell).join('')}</div>` : ''}`;
}
const ligaGrade = (el, attr, f) => {
  el.querySelectorAll(`[data-${attr}]`).forEach((b) => (b.onclick = () => { el.querySelectorAll(`[data-${attr}]`).forEach((x) => x.classList.toggle('is-on', x === b)); f(b.dataset[attr]); }));
  const m = el.querySelector('[data-gmais]'); if (m) m.onclick = () => { const r = el.querySelector('[data-gresto]'); r.hidden = !r.hidden; m.querySelector('span').textContent = r.hidden ? 'Mais' : 'Menos'; };
};
function editarRenda(r, depois) {
  const v = r || { tipoRenda: 'clt', freq: 'mensal', dia: 5, dia2: 20, semana: 5, mes: 12 };
  let tipo = v.tipoRenda, freq = v.freq;
  const MESES = NOMES.map((n) => n[0].toUpperCase() + n.slice(1));
  const TOP = ['clt', 'vale', 'decimo', 'ferias', 'comissao', 'autonomo', 'freela'], TODOS = Object.keys(TIPOS_RENDA);
  if (!TOP.includes(tipo) && tipo !== 'outro') TOP.splice(6, 1, tipo);
  openSheet({
    className: 'sheet--tall',
    html: `${sheetHead(r ? 'Renda fixa' : 'Nova renda fixa', { left: '<button class="btn-text" data-close>Cancelar</button>', right: '<button class="btn btn--primary btn--sm" data-ok>Salvar</button>' })}
    <div class="page page--sheet fin__novo fz">
      <input class="input fin__valor fin__valor--in" data-v inputmode="numeric" placeholder="R$ 0,00" aria-label="Valor" value="${r ? esc(String(r.valor).replace('.', ',')) : ''}">
      <p class="fz__vp" data-vparte></p>
      ${grade(TOP, TODOS, tipo, 'tp', (k) => RENDA_CURTO[k], () => '#12A150', (k) => RENDA_IC[k])}
      <div data-outro ${tipo === 'outro' ? '' : 'hidden'}><input class="input" data-ot placeholder="Que renda é essa? Ex.: Uber, bolos, garagem" maxlength="60" value="${esc(r?.outro || '')}"></div>
      <input class="input" data-t placeholder="De onde? (opcional) Ex.: Padaria Central" maxlength="60" value="${esc(r?.title || '')}">
      <div class="fz__seg" data-freqs>${Object.entries({ mensal: 'Mensal', quinzenal: '2x mês', semanal: 'Semanal', anual: 'Anual', avulso: '1 vez' }).map(([k, l]) => `<button type="button" data-fq="${k}" class="${k === freq ? 'is-on' : ''}">${l}</button>`).join('')}</div>
      <div class="row2" data-dias><div><label class="flabel" data-l1>Dia</label><input class="input" data-d1 type="number" min="1" max="31" inputmode="numeric" value="${v.dia || 5}"></div><div data-w2><label class="flabel">2º dia</label><input class="input" data-d2 type="number" min="1" max="31" inputmode="numeric" value="${v.dia2 || 20}"></div><div data-wm><label class="flabel">Mês</label><select class="input" data-mes>${MESES.map((n, i) => `<option value="${i + 1}"${Number(v.mes || 12) === i + 1 ? ' selected' : ''}>${n}</option>`).join('')}</select></div></div>
      <div data-sem><label class="flabel">Dia da semana</label><select class="input" data-ws>${[1, 2, 3, 4, 5, 6, 0].map((d) => `<option value="${d}"${Number(v.semana ?? 5) === d ? ' selected' : ''}>${DIAS_SEM[d][0].toUpperCase() + DIAS_SEM[d].slice(1)}</option>`).join('')}</select></div>
      <div data-av><label class="flabel">Data</label><input class="input" type="date" data-dt value="${v.data || todayKey()}"></div>
      ${r ? `<button class="btn btn--ghost btn--block fin__del" data-del>${icon('trash', 16)} Apagar esta renda</button>` : ''}
    </div>`,
    onMount: (a) => {
      const $ = (q) => a.el.querySelector(q);
      const ajusta = () => {
        a.el.querySelectorAll('[data-fq]').forEach((b) => b.classList.toggle('is-on', b.dataset.fq === freq));
        $('[data-outro]').hidden = tipo !== 'outro';
        $('[data-dias]').hidden = freq === 'semanal' || freq === 'avulso'; $('[data-w2]').hidden = freq !== 'quinzenal'; $('[data-wm]').hidden = freq !== 'anual';
        $('[data-sem]').hidden = freq !== 'semanal'; $('[data-av]').hidden = freq !== 'avulso';
        $('[data-l1]').textContent = freq === 'quinzenal' ? '1º dia' : freq === 'anual' ? 'Dia' : 'Todo dia';
        $('[data-vparte]').textContent = freq === 'quinzenal' ? 'valor de cada parte' : '';
      };
      ligaGrade(a.el, 'tp', (k) => { tipo = k; const pd = FREQ_PADRAO[k]; if (pd && !r) { freq = pd.freq; $('[data-mes]').value = pd.mes; $('[data-d1]').value = pd.dia; } ajusta(); if (k === 'outro') $('[data-ot]').focus(); });
      a.el.querySelectorAll('[data-fq]').forEach((b) => (b.onclick = () => { freq = b.dataset.fq; ajusta(); }));
      ajusta(); if (!r) setTimeout(() => $('[data-v]').focus(), 300);
      $('[data-ok]').onclick = () => {
        const valor = numeroBR($('[data-v]').value);
        if (!(valor > 0)) { $('[data-v]').focus(); return toast('Escreva o valor.'); }
        const outro = $('[data-ot]').value.trim().slice(0, 60);
        if (tipo === 'outro' && !outro) { $('[data-ot]').focus(); return toast('Escreva que renda é essa.'); }
        const t = todayKey();
        savePersonal({ ...(r || { kind: 'renda', desde: `${mesDe(t)}-01`, recebidos: [] }), tipoRenda: tipo, outro: tipo === 'outro' ? outro : '', title: $('[data-t]').value.trim().slice(0, 60), valor, freq,
          dia: Math.min(31, Math.max(1, Number($('[data-d1]').value) || 5)), dia2: Math.min(31, Math.max(1, Number($('[data-d2]').value) || 20)), semana: Number($('[data-ws]').value), mes: Number($('[data-mes]').value) || 12, data: freq === 'avulso' ? $('[data-dt]').value || t : null });
        toast(`Renda salva: ${brl(valor)}`); a.close(); depois && depois();
      };
      const d = $('[data-del]'); if (d) d.onclick = () => { removePersonal(r.id); toast('Renda apagada'); a.close(); depois && depois(); };
    },
  });
}
function novoLancamento(tipo, modo, depois) {
  const t = todayKey(), agora = modo === 'agora', CATS_ = tipo === 'in' ? CAT_IN : CAT_OUT;
  const TOP = tipo === 'in' ? ['pix', 'venda', 'servico', 'salario', 'comissao', 'presente', 'reembolso'] : agora
    ? ['mercado', 'restaurante', 'comida', 'padaria', 'uber', 'combustivel', 'farmacia', 'barbeiro', 'cabelo', 'compras', 'lazer']
    : ['luz', 'agua', 'aluguel', 'internet', 'celular', 'cartao', 'emprestimo', 'condominio', 'gas', 'escola', 'academia'];
  const TODOS = Object.keys(CATS_);
  let cat = TOP[0];
  const titulo = agora ? (tipo === 'in' ? 'Entrou dinheiro' : 'Gastei') : (tipo === 'in' ? 'Valor a receber' : 'Conta fixa');
  openSheet({
    className: 'sheet--tall',
    html: `${sheetHead(titulo, { left: '<button class="btn-text" data-close>Cancelar</button>', right: '<button class="btn btn--primary btn--sm" data-ok>Salvar</button>' })}
    <div class="page page--sheet fin__novo fz">
      <input class="input fin__valor fin__valor--${tipo}" data-v inputmode="numeric" placeholder="R$ 0,00" aria-label="Valor">
      ${grade(TOP, TODOS, cat, 'ct', (k) => curto(k, CATS_), (k) => (tipo === 'in' ? '#12A150' : corCat(k)), (k) => CATS_[k][1])}
      <div data-cout hidden><input class="input" data-co placeholder="O que é? Ex.: conserto do celular" maxlength="60"></div>
      <input class="input" data-t placeholder="${tipo === 'in' ? 'Descrição (opcional) · ex.: Pix da Ana' : agora ? 'Descrição (opcional)' : 'Nome (opcional) · ex.: Luz da casa'}" maxlength="80">
      <label class="flabel">Repete</label>
      <div class="fz__seg fz__seg4" data-reps>${(agora ? [['none', 'Não'], ['weekly', 'Semanal'], ['biweekly', 'Quinzenal'], ['monthly', 'Mensal']] : [['monthly', 'Mensal'], ['weekly', 'Semanal'], ['biweekly', 'Quinzenal'], ['none', '1 vez']]).map(([k, l], i) => `<button type="button" data-rp="${k}" class="${i === 0 ? 'is-on' : ''}">${l}</button>`).join('')}</div>
      <div data-wdias hidden><label class="flabel">Em qual dia da semana?</label><div class="fz__wd">${[1, 2, 3, 4, 5, 6, 0].map((d) => `<button type="button" data-wd="${d}">${['Dom', 'Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb'][d]}</button>`).join('')}</div></div>
      <div data-dbox><label class="flabel" data-dl>${agora ? 'Quando' : 'Vence'}</label><input class="input" type="date" data-d value="${t}"></div>
      ${agora ? '' : `<p class="fz__aviso">${icon('bell', 14)} Entra na sua agenda e o Lembra avisa no dia.</p>`}
      <p class="fz__aviso" data-dica hidden>${icon('bell', 14)} Isso se repete? Use <b>Conta fixa</b> e o Lembra avisa todo mês.</p>
    </div>`,
    onMount: (a) => {
      const $ = (q) => a.el.querySelector(q);
      setTimeout(() => $('[data-v]').focus(), 300);
      const mostra = () => { $('[data-cout]').hidden = cat !== 'outro'; $('[data-dica]').hidden = !(agora && tipo === 'out' && FIXAS.has(cat)); };
      ligaGrade(a.el, 'ct', (k) => { cat = k; mostra(); if (k === 'outro') $('[data-co]').focus(); });
      mostra();
      let rep = agora ? 'none' : 'monthly', wd = null;
      const proxWd = (d) => { let k = t; for (let i = 0; i < 7; i++) { if (new Date(`${k}T12:00`).getDay() === d) return k; k = addDays(k, 1); } return t; };
      const ajR = () => {
        a.el.querySelectorAll('[data-rp]').forEach((b) => b.classList.toggle('is-on', b.dataset.rp === rep));
        const sem = rep === 'weekly' || rep === 'biweekly'; $('[data-wdias]').hidden = !sem;
        if (sem && wd == null) wd = new Date(`${$('[data-d]').value || t}T12:00`).getDay();
        a.el.querySelectorAll('[data-wd]').forEach((b) => b.classList.toggle('is-on', Number(b.dataset.wd) === wd));
        $('[data-dl]').textContent = rep === 'monthly' ? (agora ? 'Quando (o dia repete todo mês)' : 'Vence (o dia repete todo mês)') : sem ? 'Começa em' : (agora ? 'Quando' : 'Vence');
      };
      a.el.querySelectorAll('[data-rp]').forEach((b) => (b.onclick = () => { rep = b.dataset.rp; ajR(); }));
      a.el.querySelectorAll('[data-wd]').forEach((b) => (b.onclick = () => { wd = Number(b.dataset.wd); $('[data-d]').value = proxWd(wd); ajR(); }));
      ajR();
      $('[data-ok]').onclick = () => {
        const valor = numeroBR($('[data-v]').value), date = $('[data-d]').value || t, repeat = rep;
        const outroTxt = cat === 'outro' ? $('[data-co]').value.trim().slice(0, 60) : '';
        if (!(valor > 0)) { $('[data-v]').focus(); return toast('Escreva o valor.'); }
        if (cat === 'outro' && !outroTxt && !$('[data-t]').value.trim()) { $('[data-co]').focus(); return toast('Escreva o que é.'); }
        const title = $('[data-t]').value.trim() || outroTxt || CATS_[cat][0].replace(' (escrever)', '');
        const jaFoi = agora && date <= t && repeat === 'none';
        const novo = savePersonal({ title, date, time: agora || tipo === 'in' ? null : '09:00', repeat, cat: tipo === 'in' ? 'receber' : 'pagar', fin: tipo, finCat: cat, ...(outroTxt ? { finOutro: outroTxt } : {}), valor, remind: jaFoi ? 'none' : 'auto', ...(jaFoi ? { done: true } : {}), ...(repeat === 'monthly' ? { diaMes: Number(date.slice(8)) } : {}) });
        if (novo && jaFoi && saldoInfo()) { registraMov(`${novo.id}|${date}`, tipo, valor, title); a.close(); depois && depois(); return toast(`${tipo === 'in' ? 'Somado ao' : 'Descontado do'} saldo: ${brl(saldoAtual())}`); }
        toast(`${tipo === 'in' ? 'Entrada salva' : agora ? 'Gasto salvo' : 'Conta salva'}: ${reaisTxt(valor)}`); if (tipo === 'in' && agora) momento('dinheiro', { texto: `${reaisTxt(valor)} somados.` }); a.close(); depois && depois();
      };
    },
  });
}
/* cartão para o Início do Pessoal */
export function cartaoFinancas() {
  const A = analise(), r = A.r, prox = proximos(3);
  if (!r.L.length && !A.si) return `<button class="pfin" data-action="financas"><span class="pfin__ic">${icon('lbFinancas', 20)}</span><span class="pfin__b"><small>Financeiro</small><b>Organize seu dinheiro</b><span>Saldo, salário, contas e quanto pode gastar por dia</span></span>${icon('right', 18)}</button>`;
  return `<button class="pfin pfin--fin" data-action="financas">
    <span class="pfin__b"><small>${icon('bank', 12)} ${A.si ? 'Saldo nas contas' : 'Em mãos no mês'}</small><b>${oculto ? 'R$ •••••' : brl(A.base)}</b>
    <span class="pfin__io"><i class="is-in" title="Ainda vai entrar neste mês">↑ A receber ${oculto ? '•••' : brl(r.aReceber)}</i><i class="is-out" title="Ainda falta pagar neste mês">↓ A pagar ${oculto ? '•••' : brl(r.aPagar)}</i>${A.nivel ? `<i class="pfin__tag is-${A.nivel.k}">${esc(A.nivel.t)}</i>` : ''}</span>
    <span>${A.atual && A.porDia ? `Livre hoje: ${oculto ? '•••' : brl(A.livreDia || 0)}/dia` : `Saldo previsto: ${oculto ? '•••' : brl(r.saldo)}`}${prox.length ? ` · ${prox.length} ${prox.length === 1 ? 'conta/entrada' : 'contas/entradas'} em 3 dias` : ''}</span></span>
    ${icon('right', 18)}
  </button>`;
}

/* ---------- o Lembra responde perguntas de dinheiro com um cartão organizado (não com texto solto) ---------- */
const sem = (s) => String(s || '').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '');
export function intencaoDinheiro(q) {
  const t = sem(q);
  if (/posso gastar|pode gastar|quanto (eu )?gasto por dia|gastar hoje/.test(t)) return 'gastar';
  if (/(conta|boleto|fatura|parcela|divida|pagar|pagamento|devendo|devo\b|vence|vencimento)/.test(t)) return 'contas';
  if (/(receber|salario|quando (cai|entra)|vai entrar|pagamento da empresa|13)/.test(t)) return 'receber';
  if (/(quanto (eu )?tenho|saldo|dinheiro na conta|tenho na conta|sobra|sobrar)/.test(t)) return 'saldo';
  if (/(maior gasto|mais gast|onde (eu )?gast|para onde vai|gastei|gastos)/.test(t)) return 'gastos';
  return null;
}
export function respostaDinheiro(q) {
  const k = intencaoDinheiro(q); if (!k) return null;
  const A = analise(), { r } = A, t = todayKey();
  const contas = r.L.filter((x) => x.tipo === 'out' && !x.done), entradas = r.L.filter((x) => x.tipo === 'in' && !x.done);
  const row = (x) => { const { ic, c } = icDe(x), late = x.date < t; return `<div class="fz__row${late ? ' is-late' : ''}">${tile(ic, c)}<div class="fz__rt"><strong>${esc(x.title)}</strong><small>${late ? (x.tipo === 'in' ? 'ainda não marcou' : 'atrasada') : `${x.tipo === 'in' ? 'cai' : 'vence'} ${dm(x.date)} · ${quando(x.date)}`}</small></div><b class="fz__rv is-${x.tipo}">${brl(x.valor)}</b><button class="fz__ok" data-mk="${esc(x.id)}" data-d="${x.date}" aria-label="${x.tipo === 'in' ? 'Recebido' : 'Pago'}">${icon('check', 16)}</button></div>`; };
  let fala = '', corpo = '', humor = 'feliz';
  if (k === 'contas') {
    const tot = contas.reduce((s2, x) => s2 + x.valor, 0), atr = contas.filter((x) => x.date < t);
    fala = contas.length ? `Você tem ${contas.length} ${contas.length === 1 ? 'conta' : 'contas'} pra pagar este mês, somando ${brl(tot)}.${atr.length ? ` ${atr.length} já ${atr.length === 1 ? 'passou' : 'passaram'} do dia!` : ''}` : 'Nenhuma conta pendente este mês. Tá tudo pago! 🎉';
    humor = atr.length ? 'desconfiado' : contas.length ? 'calmo' : 'comemora';
    const { ord } = ordemPagar(A);
    corpo = contas.length ? `<div class="lbr__tot is-out"><small>Total a pagar</small><b>${brl(tot)}</b><span>com o que tem hoje (${brl(A.base)}) dá pra pagar ${ord.filter((o) => o.da).length} de ${ord.length}</span></div>${ord.map((o) => row(o.x)).join('')}` : '';
  } else if (k === 'receber') {
    const tot = entradas.reduce((s2, x) => s2 + x.valor, 0);
    fala = entradas.length ? `Ainda vão entrar ${brl(tot)} este mês. O próximo é ${entradas[0].title}, ${dm(entradas[0].date)}.` : 'Nenhuma entrada prevista para o resto do mês.';
    corpo = entradas.length ? `<div class="lbr__tot is-in"><small>Ainda vai entrar</small><b>${brl(tot)}</b></div>${entradas.map(row).join('')}` : '';
  } else if (k === 'saldo') {
    fala = A.si ? `Você tem ${brl(A.base)} nas contas agora. Se tudo cair e tudo for pago, termina o mês com ${brl(A.fimMes)}.` : `Pelo que você lançou, tem ${brl(A.base)} em mãos neste mês. Informe seu saldo no Financeiro para eu ser mais preciso.`;
    corpo = `<div class="lbr__tot"><small>${A.si ? 'Saldo nas contas' : 'Em mãos no mês'}</small><b>${brl(A.base)}</b><span>vai entrar ${brl(r.aReceber)} · falta pagar ${brl(r.aPagar)} · fim do mês ${brl(A.fimMes)}</span></div>${contas.slice(0, 3).map(row).join('')}`;
  } else if (k === 'gastar') {
    fala = `Pro dia a dia (comida, passagem, remédio, higiene) separei ${brl(A.essencialDia || 0)} por dia. Livre de verdade, pra vontades, sobram ${brl(A.livreDia || 0)} por dia. E ${brl(A.reserva || 0)} ficam guardados para imprevistos.`;
    corpo = `<div class="lbr__tot is-in"><small>Livre hoje</small><b>${brl(A.livreDia || 0)}</b><span>seu ritmo: ${brl(A.mediaDia)}/dia</span></div>`;
  } else {
    const top = A.porCat.slice(0, 5);
    fala = top.length ? `Seu maior gasto do mês é ${top[0].nome}: ${brl(top[0].v)}.` : 'Você ainda não lançou gastos este mês.';
    corpo = top.map((c) => `<div class="fz__row">${tile(c.ic, corCat(c.k))}<div class="fz__rt"><strong>${esc(c.nome)}</strong><small>${r.sai ? pct(c.v / r.sai) : ''} das saídas</small></div><b class="fz__rv">${brl(c.v)}</b></div>`).join('');
  }
  openSheet({
    className: 'sheet--tall',
    html: `${sheetHead('Lembra responde')}
    <div class="page page--sheet fz lbr">
      <div class="lbr__q">${esc(q)}</div>
      <div class="fz__dh"><span class="fz__masc">${sininho(humor, { size: 64 })}</span><div class="fz__bal"><small>${esc(fala)}</small></div></div>
      <div class="lbr__corpo">${corpo}</div>
      <div class="lbr__bts">
        <button class="btn btn--primary btn--block" data-fin>${icon('cash', 18)} Abrir Financeiro</button>
        ${k === 'gastar' || k === 'saldo' ? `<button class="btn btn--soft btn--block" data-como>${icon('calcl', 18)} Ver a conta</button>` : ''}
      </div>
    </div>`,
    onMount: (s) => {
      const m = s.el.querySelector('.fz__masc [data-snh]'); if (m) { alive(); vivo(m, { gestos: ['pisca', 'sim'], cada: [3, 6] }); }
      s.el.querySelector('[data-fin]').onclick = () => { s.close(); setTimeout(openFinancas, 200); };
      const c = s.el.querySelector('[data-como]'); if (c) c.onclick = () => openComoCalcula();
      s.el.querySelectorAll('[data-mk]').forEach((b) => (b.onclick = async () => {
        const x = resumo().L.find((y) => y.id === b.dataset.mk && y.date === b.dataset.d); if (!x) return;
        await marcar(x); b.classList.add('is-on'); b.closest('.fz__row').classList.add('is-done'); toast(x.tipo === 'in' ? `Recebido: ${brl(x.valor)}` : `Pago: ${brl(x.valor)}`); momentoConta(x);
      }));
    },
  });
  return fala;
}

/* ---------- ganchos: avisos no celular e "descontar do saldo?" em qualquer lugar ---------- */
personal.aoValor = (it, day, feito) => { if (!(Number(it.valor) > 0)) return; perguntaSaldo({ k: `${it.id}|${day}`, tipo: ehReceita(it) ? 'in' : 'out', valor: Number(it.valor), titulo: it.title, feito }); };
const at9 = (k, h) => new Date(`${k}T${h}:00`).getTime();
personal.extraAvisos = (now = Date.now()) => {
  const t = todayKey(), lim = addDays(t, 35), out = [];
  const L = [resumo(mesDe(t)), resumo(somaMes(mesDe(t), 1))].flatMap((r) => r.L).filter((x) => !x.done && x.date <= lim);
  for (const x of L) {
    const v = brl(x.valor), id = (s2) => `fin-${x.id}-${x.date}-${s2}`, url = './#/p/hoje', tag = `fin-${x.id}`;
    if (x.tipo === 'out') {
      if (x.date < t) { if (diffDias(x.date, t) <= 10) out.push({ at: at9(t, '10:00'), title: '⚠️ Conta atrasada', body: `${x.title} (${v}) venceu dia ${dm(x.date)}. Já pagou? Marca no app.`, id: id(`atr-${t}`), tag, url }); continue; }
      out.push({ at: at9(addDays(x.date, -3), '09:00'), title: `💸 Faltam 3 dias: ${x.title}`, body: `Vence ${dm(x.date)} · ${v}. Já separa o dinheiro.`, id: id('d3'), tag, url });
      out.push({ at: at9(addDays(x.date, -2), '09:00'), title: `💸 Faltam 2 dias: ${x.title}`, body: `Vence ${dm(x.date)} · ${v}.`, id: id('d2'), tag, url });
      out.push({ at: at9(addDays(x.date, -1), '19:00'), title: `⏰ Amanhã vence: ${x.title}`, body: `${v}. Pague hoje ou amanhã cedo pra não ter juros.`, id: id('d1'), tag, url });
      out.push({ at: at9(x.date, '09:00'), title: `🔔 Hoje vence: ${x.title}`, body: `${v}. Pagou? Toque e marque como pago que eu desconto do saldo.`, id: id('d0'), tag, url });
      // fim do dia e ainda não marcou: pergunta de novo (se marcar antes, este aviso some)
      out.push({ at: at9(x.date, '20:30'), title: `🤔 Pagou ${x.title}?`, body: `Vencia hoje (${v}). Se já pagou, toque e marque. Se não deu, eu te ajudo a ver a melhor saída.`, id: id('d0b'), tag, url });
    } else if (x.date < t) {
      // a entrada passou da data e não foi marcada: o dinheiro entrou?
      if (diffDias(x.date, t) <= 5) out.push({ at: at9(t, '10:30'), title: `🤔 O dinheiro entrou? ${x.title}`, body: `Era pra cair dia ${dm(x.date)} (${v}). Se já entrou, toque e marque como recebido: assim seu saldo fica certo.`, id: id(`rx-${t}`), tag, url });
    } else if (x.date >= t) {
      out.push({ at: at9(addDays(x.date, -1), '20:00'), title: `💰 Amanhã cai: ${x.title}`, body: `${v} pra entrar.`, id: id('r1'), tag, url });
      out.push({ at: at9(x.date, '09:00'), title: `💰 Hoje cai: ${x.title}`, body: `${v}. Quando entrar, marque como recebido.`, id: id('r0'), tag, url });
      out.push({ at: at9(x.date, '18:00'), title: `🤔 Entrou? ${x.title}`, body: `${v} era pra cair hoje. Se já entrou, toque e marque como recebido.`, id: id('r0b'), tag, url });
    }
  }
  return out.filter((a) => a.at > now - 60e3);
};

/* ---------- análise crítica: o que não bate ---------- */
export function checagens() {
  const A = analise(), { r } = A, t = todayKey(), out = [];
  const add = (nivel, ic, titulo, texto) => out.push({ nivel, ic, titulo, texto });
  if (A.si && A.sa < 0) add(3, 'alert', 'Saldo negativo', `Pelas contas, seu saldo está ${brl(A.sa)}. Ou você usou cheque especial/cartão, ou algum valor lançado está errado. Confira e ajuste o saldo.`);
  if (A.si) {
    const dias = diffDias(A.si.date, t), gastos = movimentos().filter((m) => m.at > (A.si.at || 0) && m.t === 'out').length;
    if (dias >= 7 && gastos === 0) add(2, 'search', 'Nenhum gasto há ' + dias + ' dias', `Desde ${dm(A.si.date)} você não lançou nenhum gasto. Ninguém passa ${dias} dias sem gastar nada: o saldo real provavelmente é menor que ${brl(A.sa)}. Atualize o saldo ou lance os gastos.`);
    if (dias >= 30) add(1, 'refresh', 'Saldo desatualizado', `Você informou o saldo há ${dias} dias. Confira no banco e ajuste para os cálculos ficarem certos.`);
  } else if (r.L.length) add(1, 'bank', 'Falta o saldo', 'Sem o saldo real das suas contas eu só consigo estimar. Informe quanto tem hoje.');
  for (const x of r.L.filter((y) => y.tipo === 'out' && !y.done && y.date < t)) { const d = diffDias(x.date, t); if (d >= 3) add(3, 'alert', `${x.title} atrasada há ${d} dias`, `Venceu ${dm(x.date)} (${brl(x.valor)}). Se já pagou, marque como pago. Se não, pague logo: atraso gera juros e multa.`); }
  for (const x of r.L.filter((y) => y.tipo === 'in' && !y.done && y.date < t)) add(2, 'info', `${x.title} não marcado`, `Era pra ter caído em ${dm(x.date)} (${brl(x.valor)}). Caiu? Marque como recebido. Se não caiu, cobre.`);
  const rs = personal.items.filter((x) => x.kind === 'renda');
  // duas partes do mesmo salário cadastradas separadas: só uma dica (não é erro)
  const clts = rs.filter((x) => x.tipoRenda === 'clt' && (x.freq || 'mensal') === 'mensal');
  if (clts.length === 2) add(1, 'info', 'Salário em 2 partes', `Você recebe ${brl(clts[0].valor)} dia ${clts[0].dia} e ${brl(clts[1].valor)} dia ${clts[1].dia}. Está certo assim. Se quiser, dê um nome a cada parte (ex.: “Adiantamento” e “Salário”).`);
  for (let i = 0; i < rs.length; i++) for (let j = i + 1; j < rs.length; j++) if (rs[i].valor === rs[j].valor && rs[i].freq === rs[j].freq && rs[i].dia === rs[j].dia) add(2, 'copy', 'Renda repetida', `Duas rendas iguais (${brl(rs[i].valor)}, mesmo dia). Se é a mesma, apague uma: senão o app acha que você ganha o dobro.`);
  const vistos = {}; for (const x of r.L.filter((y) => y.tipo === 'out' && y.item)) { const key = `${sem(x.title)}|${x.valor}`; if (vistos[key] && vistos[key] !== x.item.id) add(2, 'copy', `${x.title} lançado 2 vezes?`, `Tem dois lançamentos “${x.title}” de ${brl(x.valor)} neste mês. Se for o mesmo, apague um.`); vistos[key] = x.item.id; }
  if (r.entra > 0 && A.comp > 1) add(3, 'chart', 'Gastando mais do que ganha', `Suas despesas (${brl(r.sai)}) passam da renda (${brl(r.entra)}). Faltam ${brl(r.sai - r.entra)} no mês. Corte algo ou busque renda extra.`);
  else if (A.comp > 0.85) add(2, 'chart', 'Renda quase toda comprometida', `${Math.round(A.comp * 100)}% do que entra já tem destino. O ideal é até 70% para sobrar para imprevistos.`);
  if (A.atual && A.porDia > 0 && A.mediaDia > A.porDia * 1.2) add(2, 'flame', 'Gastando rápido demais', `Você gasta ${brl(A.mediaDia)}/dia, mas cabe ${brl(A.porDia)}/dia. Nesse ritmo faltam ${brl((A.mediaDia - A.porDia) * A.diasRest)} até o fim do mês.`);
  const ok = dispensadas();
  return out.filter((c) => !ok.has(c.titulo)).sort((a2, b2) => b2.nivel - a2.nivel);
}
const LSD = () => `lembra.fin.ok.${store.user?.uid || 'x'}`;
export const dispensadas = () => { try { return new Set(JSON.parse(localStorage.getItem(LSD()) || '[]')); } catch { return new Set(); } };
export const dispensa = (t) => { try { const d = dispensadas(); d.add(t); localStorage.setItem(LSD(), JSON.stringify([...d].slice(-80))); } catch { /* ok */ } };
if (typeof window !== 'undefined') window.__lembraFin = { saldoAtual, movimentos, checagens, saldoInfo };

/* ---------- MÁSCARA DE DINHEIRO: digita só números e já sai "R$ 1.234,56" (como app de banco) ---------- */
export const formataDigitado = (txt) => { const d = String(txt || '').replace(/\D/g, '').replace(/^0+(?=\d)/, '').slice(0, 11); if (!d) return ''; const c = Number(d); return brl(c / 100); };
const comoMascara = (v) => (Number(v) > 0 ? brl(v) : '');
if (typeof document !== 'undefined' && !window.__finMascara) {
  window.__finMascara = true;
  document.addEventListener('input', (e) => { const el = e.target; if (!(el && el.classList && el.classList.contains('fin__valor'))) return; el.value = formataDigitado(el.value); try { el.setSelectionRange(el.value.length, el.value.length); } catch { /* ok */ } });
  document.addEventListener('focusin', (e) => { const el = e.target; if (el && el.classList && el.classList.contains('fin__valor') && el.value && !/^R\$/.test(el.value)) el.value = comoMascara(numeroBR(el.value)); });
}

/* ---------- HISTÓRICO: tudo que foi lançado, com desfazer, editar, excluir e zerar ---------- */
const ehLancamento = (x) => x && Number(x.valor) > 0 && !x.kind && (x.fin || x.cat === 'pagar' || x.cat === 'receber');
export function lancamentos() { return personal.items.filter(ehLancamento).sort((a, b) => (b.updatedAt || b.createdAt || 0) - (a.updatedAt || a.createdAt || 0)); }
/* exclui um lançamento e o que ele mexeu no saldo; devolve uma função que desfaz */
export function excluiLancamento(id) {
  const it = personal.items.find((x) => x.id === id); if (!it) return null;
  const movs = movimentos().filter((m) => String(m.k).startsWith(`${id}|`) || m.k === id);
  if (movs.length) savePersonal({ id: 'fin-movs', kind: 'movs', L: movimentos().filter((m) => !movs.includes(m)) });
  removePersonal(id, { via: 'financeiro' });
  return () => { restorePersonal([id]); if (movs.length) savePersonal({ id: 'fin-movs', kind: 'movs', L: [...movimentos(), ...movs].slice(-400) }); };
}
/* zera o financeiro inteiro (vai para a lixeira, dá para desfazer) */
export function zeraFinanceiro() {
  const lote = novoLote(), movs = movimentos().slice();
  const ids = [...lancamentos().map((x) => x.id), ...rendas().map((x) => x.id), ...['fin-saldo', 'fin-vida', 'fin-movs'].filter((k) => personal.items.some((x) => x.id === k))];
  ids.forEach((id) => removePersonal(id, { via: 'financeiro', lote }));
  return { n: ids.length, desfaz: () => { restorePersonal(ids); if (movs.length && !movimentos().length) savePersonal({ id: 'fin-movs', kind: 'movs', L: movs }); } };
}
const quandoFoi = (ms) => { if (!ms) return ''; const d = new Date(ms); return `${String(d.getDate()).padStart(2, '0')}/${String(d.getMonth() + 1).padStart(2, '0')} ${String(d.getHours()).padStart(2, '0')}:${String(d.getMinutes()).padStart(2, '0')}`; };
export function openHistorico(depois) {
  const desfazer = [];
  const lembra = (txt, fn) => { desfazer.push({ txt, fn }); };
  const linha = (ic, c, tit, sub, v, tipo, acoes) => `<div class="fh__row">${tile(ic, c, 18)}<div class="fh__t"><b>${esc(tit)}</b><small>${sub}</small></div><b class="fh__v is-${tipo}">${tipo === 'out' ? '−' : tipo === 'in' ? '+' : ''}${brl(v)}</b><div class="fh__a">${acoes}</div></div>`;
  const html = () => {
    const L = lancamentos(), R = rendas(), M = movimentos().slice().reverse(), si = saldoInfo(), vida = personal.items.find((x) => x.id === 'fin-vida');
    const vazio = !L.length && !R.length && !M.length && !si && !vida;
    return `${sheetHead('Histórico', { left: '<button class="btn-text" data-close>Fechar</button>' })}
    <div class="page page--sheet fz fh">
      ${desfazer.length ? `<button class="fh__undo" data-undo>${icon('refresh', 18)}<span>Desfazer: <b>${esc(desfazer[desfazer.length - 1].txt)}</b></span></button>` : ''}
      <p class="fhelp">Lançou algo errado? Toque em <b>Editar</b> para corrigir o valor ou em <b>Excluir</b> para tirar. O saldo e o "pode gastar" se ajustam na hora.</p>
      ${vazio ? `<p class="fz__nada">Nada lançado ainda.</p>` : ''}
      ${si ? `<section class="fz__sec"><h3><span>${icon('bank', 16)} Saldo informado</span></h3>${linha('bank', '#0E8C8A', 'Quanto você tinha', `informado em ${quandoFoi(si.at)}`, Number(si.valor) || 0, 'neutro', `<button data-esaldo>Editar</button><button class="is-del" data-xsaldo>Excluir</button>`)}</section>` : ''}
      ${L.length ? `<section class="fz__sec"><h3><span>${icon('receipt', 16)} Lançamentos</span><b>${L.length}</b></h3>${L.map((x) => { const tp = ehReceita(x) ? 'in' : 'out', { ic, c } = icDe({ tipo: tp, finCat: x.finCat, item: x }); return linha(ic, c, x.title || 'Sem nome', `${tp === 'in' ? 'Entrada' : 'Saída'} · ${dm(x.date)}${x.repeat && x.repeat !== 'none' ? ' · repete' : ''}`, Number(x.valor), tp, `<button data-ed="${esc(x.id)}">Editar</button><button class="is-del" data-ex="${esc(x.id)}">Excluir</button>`); }).join('')}</section>` : ''}
      ${R.length ? `<section class="fz__sec"><h3><span>${icon('briefcase', 16)} Rendas fixas</span></h3>${R.map((r) => linha('briefcase', '#12A150', r.title || TIPOS_RENDA[r.tipoRenda] || 'Renda', FREQS[r.freq] || 'Todo mês', Number(r.valor) || 0, 'in', `<button data-er="${esc(r.id)}">Editar</button><button class="is-del" data-xr="${esc(r.id)}">Excluir</button>`)).join('')}</section>` : ''}
      ${M.length ? `<section class="fz__sec"><h3><span>${icon('cash', 16)} Movimentos do saldo</span></h3>${M.slice(0, 60).map((m) => linha(m.t === 'in' ? 'plus' : 'cart', m.t === 'in' ? '#12A150' : '#E5484D', m.n || (m.t === 'in' ? 'Entrada' : 'Saída'), `${quandoFoi(m.at)}${m.ns ? ' · não mexeu no saldo' : ''}`, m.v, m.t, `<button class="is-del" data-xm="${esc(m.k)}">Desfazer</button>`)).join('')}</section>` : ''}
      ${vazio ? '' : `<section class="fz__card fh__zera"><h3>${icon('alert', 16)} Começar do zero</h3><p class="fhelp">Apaga saldo, lançamentos, rendas e movimentos do Financeiro (a agenda continua). Fica na lixeira por 24 h e dá para desfazer.</p>
        <button class="btn btn--block fh__bz" data-zera>Zerar e recadastrar tudo</button></section>`}
    </div>`;
  };
  let solta = null;
  openSheet({
    className: 'sheet--tall', html: html(), onClose: () => { solta && solta(); depois && depois(); },
    onMount: (s) => {
      let tm; solta = personal.on(() => { clearTimeout(tm); tm = setTimeout(() => { if (s.el.isConnected) desenha(); }, 120); });
      const desenha = () => { s.set(html()); bind(); };
      const on = (q, f) => s.el.querySelectorAll(q).forEach((b) => (b.onclick = (e) => { e.stopPropagation(); f(b); }));
      const bind = () => {
        on('[data-undo]', () => { const u = desfazer.pop(); if (u) { u.fn(); toast('Desfeito ✓'); } desenha(); });
        on('[data-ex]', async (b) => {
          const it = personal.items.find((x) => x.id === b.dataset.ex); if (!it) return;
          const { confirmDialog } = await import('./components.js');
          if (!(await confirmDialog({ title: `Excluir ${brl(it.valor)}?`, text: `${it.title || 'Lançamento'}. O saldo volta a ficar como antes dele.`, ok: 'Excluir', danger: true }))) return;
          const d = excluiLancamento(it.id); if (d) lembra(`excluir ${it.title || 'lançamento'} (${brl(it.valor)})`, d); toast(`Excluído: ${brl(it.valor)}`); desenha();
        });
        on('[data-ed]', (b) => editaValor(personal.items.find((x) => x.id === b.dataset.ed), lembra, desenha));
        on('[data-er]', (b) => editarRenda(rendas().find((y) => y.id === b.dataset.er), desenha));
        on('[data-xr]', (b) => { const r = rendas().find((y) => y.id === b.dataset.xr); if (!r) return; removePersonal(r.id, { via: 'financeiro' }); lembra(`excluir renda ${r.title || ''}`, () => restorePersonal([r.id])); toast('Renda excluída'); desenha(); });
        on('[data-xm]', (b) => { const m = movimentos().find((y) => y.k === b.dataset.xm); if (!m) return; tiraMov(m.k); lembra(`desfazer ${m.n || 'movimento'} (${brl(m.v)})`, () => savePersonal({ id: 'fin-movs', kind: 'movs', L: [...movimentos(), m].slice(-400) })); toast(`${m.t === 'in' ? 'Tirei' : 'Devolvi'} ${brl(m.v)} ${m.t === 'in' ? 'do' : 'ao'} saldo`); desenha(); });
        on('[data-esaldo]', () => editarSaldo(desenha));
        on('[data-xsaldo]', () => { const si = saldoInfo(); if (!si) return; removePersonal('fin-saldo', { via: 'financeiro' }); lembra('excluir o saldo informado', () => restorePersonal(['fin-saldo'])); toast('Saldo excluído'); desenha(); });
        on('[data-zera]', async () => {
          const { confirmDialog } = await import('./components.js');
          if (!(await confirmDialog({ title: 'Zerar todo o Financeiro?', text: 'Saldo, lançamentos, rendas e movimentos saem. Você pode desfazer logo em seguida ou pela lixeira em até 24 h.', ok: 'Zerar tudo', danger: true }))) return;
          const z = zeraFinanceiro(); lembra('zerar tudo', z.desfaz); toast(`Financeiro zerado (${z.n} itens). Vamos recadastrar?`);
          s.close(); setTimeout(() => editarSaldo(depois), 350);
        });
      };
      bind();
    },
  });
}
/* ---------- CONTAS FIXAS: ver todas as que se repetem e apagar uma ou todas de um tipo (ex.: todos os aluguéis) ---------- */
const chaveFixa = (t) => String(t || 'Conta').normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().replace(/r\$\s*[\d.,]+/g, '').replace(/\s+/g, ' ').trim() || 'conta';
export function contasFixas() {
  return personal.items.filter((x) => x && !x.kind && x.repeat && x.repeat !== 'none' && !ehReceita(x) && (x.cat === 'pagar' || (x.fin === 'out' && Number(x.valor) > 0)));
}
export function gruposFixas() {
  const G = new Map();
  contasFixas().forEach((x) => { const k = chaveFixa(x.title); if (!G.has(k)) G.set(k, { k, nome: x.title || 'Conta', L: [] }); G.get(k).L.push(x); });
  return [...G.values()].map((g) => ({ ...g, total: g.L.reduce((a, x) => a + (Number(x.valor) || 0), 0), L: g.L.sort((a, b) => (a.date < b.date ? -1 : 1)) })).sort((a, b) => b.L.length - a.L.length || a.nome.localeCompare(b.nome));
}
/* apaga várias contas fixas de uma vez (vão para a lixeira juntas); devolve a função que desfaz */
export function apagaFixas(ids) {
  const lote = novoLote(); ids.forEach((id) => removePersonal(id, { via: 'financeiro', lote }));
  return () => restorePersonal(ids);
}
const REP_TXT = { daily: 'todo dia', weekly: 'toda semana', biweekly: 'a cada 2 semanas', monthly: 'todo mês', yearly: 'todo ano' };
export function openFixas(depois) {
  const desfazer = [];
  const html = () => {
    const G = gruposFixas();
    return `${sheetHead('Contas fixas', { left: '<button class="btn-text" data-close>Fechar</button>' })}
    <div class="page page--sheet fz fh ffx">
      ${desfazer.length ? `<button class="fh__undo" data-undo>${icon('refresh', 18)}<span>Desfazer: <b>${esc(desfazer[desfazer.length - 1].txt)}</b></span></button>` : ''}
      <p class="fhelp">As contas que se repetem. Apagar uma conta fixa tira ela de <b>todos os meses</b>. Fica na lixeira por 24 h e dá para desfazer.</p>
      ${G.length ? G.map((g) => { const { ic, c } = icDe({ tipo: 'out', finCat: g.L[0].finCat, item: g.L[0] }); return `<section class="fz__sec ffx__g">
        <h3><span>${tile(ic, c, 16)} ${esc(g.nome)}</span>${g.L.length > 1 ? `<button class="ffx__all" data-xg="${esc(g.k)}">${icon('trash', 14)} Apagar ${g.L.length === 2 ? 'as 2' : `todas (${g.L.length})`}</button>` : ''}</h3>
        ${g.L.map((x) => `<div class="fh__row"><div class="fh__t"><b>${esc(x.title || 'Conta')}</b><small>${esc(REP_TXT[x.repeat] || 'repete')}${x.repeat === 'monthly' ? `, dia ${Number(x.diaMes || String(x.date).slice(8))}` : ''}</small></div><b class="fh__v is-out">${Number(x.valor) > 0 ? `−${brl(x.valor)}` : ''}</b><div class="fh__a"><button data-ed="${esc(x.id)}">Editar</button><button class="is-del" data-x="${esc(x.id)}">Apagar</button></div></div>`).join('')}
      </section>`; }).join('') : `<p class="fz__nada">Nenhuma conta fixa. Para criar, use <b>Conta fixa</b> no Financeiro.</p>`}
    </div>`;
  };
  let solta = null;
  openSheet({
    className: 'sheet--tall', html: html(), onClose: () => { solta && solta(); depois && depois(); },
    onMount: (s) => {
      let tm; solta = personal.on(() => { clearTimeout(tm); tm = setTimeout(() => { if (s.el.isConnected) desenha(); }, 120); });
      const desenha = () => { s.set(html()); bind(); };
      const on = (q, f) => s.el.querySelectorAll(q).forEach((b) => (b.onclick = (e) => { e.stopPropagation(); f(b); }));
      const bind = () => {
        on('[data-undo]', () => { const u = desfazer.pop(); if (u) { u.fn(); toast('Desfeito ✓'); } desenha(); });
        on('[data-ed]', (b) => import('./views/personal.js').then((m) => m.openPersonalEditor(b.dataset.ed)).catch(() => {}));
        on('[data-x]', async (b) => {
          const it = personal.items.find((x) => x.id === b.dataset.x); if (!it) return;
          const { confirmDialog } = await import('./components.js');
          if (!(await confirmDialog({ title: `Apagar ${it.title || 'esta conta'}?`, text: 'Sai de todos os meses. Dá para desfazer.', ok: 'Apagar', danger: true }))) return;
          desfazer.push({ txt: `apagar ${it.title || 'conta'}`, fn: apagaFixas([it.id]) }); toast('Conta fixa apagada'); desenha();
        });
        on('[data-xg]', async (b) => {
          const g = gruposFixas().find((y) => y.k === b.dataset.xg); if (!g) return;
          const { confirmDialog } = await import('./components.js');
          if (!(await confirmDialog({ title: `Apagar ${g.L.length === 2 ? 'as 2 contas' : `as ${g.L.length} contas`} "${g.nome}"?`, text: 'Todas saem de todos os meses. Dá para desfazer.', ok: 'Apagar todas', danger: true }))) return;
          desfazer.push({ txt: `apagar ${g.L.length} × ${g.nome}`, fn: apagaFixas(g.L.map((x) => x.id)) }); toast(`${g.L.length} contas apagadas`); desenha();
        });
      };
      bind();
    },
  });
}
/* corrigir o valor de um lançamento (e o que ele já mexeu no saldo) */
function editaValor(it, lembra, depois) {
  if (!it) return;
  openSheet({
    className: 'sheet--dialog',
    html: `<div class="dialog fin__novo"><h3>Corrigir valor</h3><p class="fhelp">${esc(it.title || 'Lançamento')}</p>
      <input class="input fin__valor" data-v inputmode="numeric" value="${esc(brl(it.valor))}">
      <button class="btn btn--primary btn--block" data-ok>Salvar</button><button class="btn btn--ghost btn--block" data-close>Cancelar</button></div>`,
    onMount: (a) => {
      const inp = a.el.querySelector('[data-v]'); setTimeout(() => inp.focus(), 200);
      a.el.querySelector('[data-ok]').onclick = () => {
        const v = numeroBR(inp.value); if (!(v > 0)) return toast('Escreva o valor.');
        const antes = { ...it }, movAntes = movimentos().slice();
        savePersonal({ ...it, valor: v });
        const L = movimentos().map((m) => (String(m.k).startsWith(`${it.id}|`) ? { ...m, v } : m));
        if (L.some((m, i) => m !== movAntes[i])) savePersonal({ id: 'fin-movs', kind: 'movs', L });
        lembra(`corrigir ${it.title || 'valor'} (${brl(antes.valor)} → ${brl(v)})`, () => { savePersonal(antes); savePersonal({ id: 'fin-movs', kind: 'movs', L: movAntes }); });
        toast(`Corrigido: ${brl(antes.valor)} → ${brl(v)}`); a.close(); depois && depois();
      };
    },
  });
}
