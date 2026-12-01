/* Financeiro do Lembra: soma automática de tudo que tem valor.
   - Despesas = lembretes do Pessoal com valor (categoria "Pagar conta"/despesa).
   - Receitas = lembretes "A receber" + o que as EMPRESAS pagam (cadastrado na empresa: valor, mensal/quinzenal/avulso, dia).
   Só a pessoa vê: nada disso vai para a página do cliente. */
import { personal, occurrences, toggleDone, savePersonal, removePersonal } from './personal.js';
import { store } from './store.js';
import { todayKey, addDays, esc } from './utils.js';
import { openSheet, sheetHead, toast } from './components.js';
import { icon } from './icons.js';
import { numeroBR, reaisTxt } from './frase-conta.js';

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
  vale: 'Vale-alimentação / refeição', mesada: 'Mesada / ajuda da família', outro: 'Outro (escrever)',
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
function recebimentosEmpresas(mk) {
  const out = [];
  for (const c of store.state?.companies || []) {
    const p = c.pagamento; if (!p || !(Number(p.valor) > 0)) continue;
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
    ...occ.map((o) => ({ tipo: ehReceita(o.item) ? 'in' : 'out', id: o.item.id, item: o.item, title: o.item.title, date: o.date, valor: Number(o.item.valor), done: o.done, fonte: (ehReceita(o.item) ? CAT_IN : CAT_OUT)[o.item.finCat]?.[0] || (ehReceita(o.item) ? 'Entrada' : 'Conta / despesa'), finCat: o.item.finCat || (ehReceita(o.item) ? 'outro' : 'outro') })),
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
    s.has(x.date) ? s.delete(x.date) : s.add(x.date); p.recebidos = [...s].slice(-60);
    return store.upsert('companies', { ...c, pagamento: p });
  }
  if (x.renda) {
    const r = personal.items.find((y) => y.id === x.renda.id); if (!r) return null; const st = new Set(r.recebidos || []);
    st.has(x.date) ? st.delete(x.date) : st.add(x.date);
    return savePersonal({ ...r, recebidos: [...st].sort().slice(-60) });
  }
  return toggleDone(x.item, x.date);
}
/* saldo atual = saldo que a pessoa informou + tudo que entrou − tudo que saiu (marcado) desde aquele dia */
export function saldoAtual() {
  const s = saldoInfo(); if (!s) return null;
  const t = todayKey(); let total = Number(s.valor) || 0, mk = mesDe(s.date || t), n = 0;
  while (mk <= mesDe(t) && n++ < 36) {
    for (const x of resumo(mk).L) {
      if (!x.done || x.date > t) continue;
      // no dia em que informou o saldo, só conta o que foi lançado depois de informar
      const conta = x.date > s.date || (x.date === s.date && x.item && (x.item.createdAt || 0) > (s.at || 0));
      if (conta) total += x.tipo === 'in' ? x.valor : -x.valor;
    }
    mk = somaMes(mk, 1);
  }
  return total;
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
  const porDiaMes = atual ? livreMes / diasRest : 0;
  // 2) o caixa até o próximo dinheiro cair: não adianta ter salário dia 15 se hoje é dia 1 e a conta vence dia 10
  const pend = r.L.filter((x) => !x.done && x.date >= (atual ? t : `${mk}-01`));
  const proxIn = atual ? pend.find((x) => x.tipo === 'in' && x.date > t) : null;
  let porDiaCaixa = porDiaMes, livreCaixa = livreMes, diasCaixa = diasRest, pagarAntes = 0;
  if (proxIn) {
    pagarAntes = pend.filter((x) => x.tipo === 'out' && x.date < proxIn.date).reduce((s2, x) => s2 + x.valor, 0) + r.L.filter((x) => x.tipo === 'out' && !x.done && x.date < t).reduce((s2, x) => s2 + x.valor, 0);
    livreCaixa = Math.max(0, base - pagarAntes); diasCaixa = Math.max(1, diffDias(t, proxIn.date));
    porDiaCaixa = livreCaixa / diasCaixa;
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
  return { r, si, sa, atras, comp, fimMes, diasRest, diasPassados, livreMes, porDiaMes, porDiaCaixa, livreCaixa, diasCaixa, pagarAntes, proxIn, apertado, porDia, gastoVar, mediaDia, mediaSai, mediaEntra, nota, nivel, porCat, atual, base, livre: livreMes };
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
      <div class="fcc__res"><small>Você pode gastar</small><b>${brl(A.porDia)}<em>/dia</em></b><span>${brl(A.porDia * 7)} por semana${A.proxIn && A.porDiaCaixa < A.porDiaMes ? ` · até o dia ${Number(A.proxIn.date.slice(8))}; depois sobe` : ` · ${brl(A.porDia * A.diasRest)} até ${ultimoDia(mk)}/${mk.slice(5)}`}</span></div>
      <h3 class="fin__h">${icon('calcl', 15)} A conta do mês</h3>
      <div class="fin__card fcc__conta">
        ${ln(A.si ? 'Saldo nas contas hoje' : 'Em mãos (recebido − pago)', brl(A.base), '', A.si ? 'o que você informou + o que entrou − o que saiu' : 'informe seu saldo para ficar mais preciso')}
        ${ln('+ Ainda vai entrar este mês', brl(r.aReceber), 'is-in')}${lista(vaiEntrar)}
        ${ln('− Ainda falta pagar este mês', brl(r.aPagar), 'is-out')}${lista(faltaPagar)}
        ${ln('= Livre até o fim do mês', brl(A.livreMes), 'is-total')}
        ${ln(`÷ ${A.diasRest} ${A.diasRest === 1 ? 'dia' : 'dias'} que faltam`, `${brl(A.porDiaMes)}/dia`, 'is-total')}
      </div>
      ${A.proxIn ? `<h3 class="fin__h">${icon('clock', 15)} Até o próximo dinheiro cair</h3>
      <div class="fin__card fcc__conta${A.apertado ? ' is-aperto' : ''}">
        ${ln(`Próxima entrada: ${esc(A.proxIn.title)}`, `dia ${Number(A.proxIn.date.slice(8))}`, '', `daqui ${A.diasCaixa} ${A.diasCaixa === 1 ? 'dia' : 'dias'}`)}
        ${ln('Dinheiro de hoje', brl(A.base))}
        ${ln('− Contas que vencem antes disso', brl(A.pagarAntes), 'is-out')}
        ${ln(`= Livre até dia ${Number(A.proxIn.date.slice(8))}`, brl(A.livreCaixa), 'is-total')}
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
let oculto = (() => { try { return localStorage.getItem('lembra.fin.oculto') === '1'; } catch { return false; } })();
const ease = (x) => 1 - Math.pow(1 - x, 3);
function animaNumeros(root) {
  root.querySelectorAll('[data-num]').forEach((el) => {
    const k = el.dataset.k, alvo = Number(el.dataset.num) || 0, de = ultimos[k] ?? (el.dataset.zero ? 0 : alvo);
    ultimos[k] = alvo;
    if (oculto) { el.textContent = 'R$ •••••'; return; }
    if (de === alvo || matchMedia('(prefers-reduced-motion: reduce)').matches) { el.textContent = brl(alvo); return; }
    const t0 = performance.now(), dur = Math.min(1400, 600 + Math.abs(alvo - de) / 20);
    if (el.dataset.delta !== undefined) { const d = alvo - de; const ch = document.createElement('span'); ch.className = `fin__delta ${d > 0 ? 'is-up' : 'is-down'}`; ch.textContent = `${d > 0 ? '+' : '−'} ${brl(Math.abs(d))}`; el.parentElement.appendChild(ch); setTimeout(() => ch.remove(), 2200); el.classList.add(d > 0 ? 'is-sobe' : 'is-desce'); setTimeout(() => el.classList.remove('is-sobe', 'is-desce'), 1200); }
    const passo = (now) => { const p = Math.min(1, (now - t0) / dur); el.textContent = brl(de + (alvo - de) * ease(p)); if (p < 1) requestAnimationFrame(passo); };
    requestAnimationFrame(passo);
  });
}
const num = (k, v, extra = '') => `<span data-num="${v}" data-k="${k}" ${extra}>${oculto ? 'R$ •••••' : brl(v)}</span>`;
const pct = (v) => `${Math.round(v * 100)}%`;
const barra = (v, cls = '') => `<div class="fin__bar ${cls}"><i style="width:${Math.max(0, Math.min(100, v * 100))}%"></i></div>`;
const dataLonga = (k) => { const t = todayKey(); if (k === t) return 'Hoje'; if (k === addDays(t, 1)) return 'Amanhã'; if (k === addDays(t, -1)) return 'Ontem'; const d = new Date(`${k}T12:00`); return `${DIAS_SEM[d.getDay()]}, ${d.getDate()} de ${NOMES[d.getMonth()]}`; };

/* tela do Financeiro */
export function openFinancas() {
  let mk = mesDe(todayKey()), filtro = 'tudo', primeira = true;
  const linha = (x) => {
    const ic = x.empresa ? 'building' : x.renda ? 'briefcase' : ((x.tipo === 'in' ? CAT_IN : CAT_OUT)[x.finCat]?.[1] || (x.tipo === 'in' ? 'cash' : 'receipt'));
    const atrasado = !x.done && x.date < todayKey();
    return `<div class="fin__row${x.done ? ' is-done' : ''}">
      <span class="fin__ric fin__ric--${x.tipo}">${icon(ic, 18)}</span>
      <div class="fin__txt"><strong>${esc(x.title)}</strong><small>${esc(x.fonte)}${atrasado ? ` · <em class="${x.tipo === 'out' ? 'is-late' : 'is-wait'}">${x.tipo === 'out' ? 'atrasada' : 'confirmar'}</em>` : ''}</small></div>
      <div class="fin__vr"><b class="fin__v fin__v--${x.tipo}">${x.tipo === 'in' ? '+' : '−'} ${oculto ? '•••' : brl(x.valor)}</b>
      <button class="fin__chk${x.done ? ' is-on' : ''}" data-mark="${esc(x.id)}" data-d="${x.date}">${x.done ? `${icon('check', 12)} ${x.tipo === 'in' ? 'recebido' : 'pago'}` : x.tipo === 'in' ? 'marcar recebido' : 'marcar pago'}</button></div>
    </div>`;
  };
  const html = () => {
    const A = analise(mk), { r, si } = A, t = todayKey();
    const vis = r.L.filter((x) => filtro === 'tudo' || (filtro === 'in' ? x.tipo === 'in' : filtro === 'out' ? x.tipo === 'out' : !x.done));
    const grupos = []; vis.forEach((x) => { const g = grupos[grupos.length - 1]; if (g && g.d === x.date) g.L.push(x); else grupos.push({ d: x.date, L: [x] }); });
    const prox = A.atual ? r.L.filter((x) => !x.done && x.date >= t && x.date <= addDays(t, 7)) : [];
    const rs = rendas();
    const sobe = A.fimMes >= A.base;
    return `${sheetHead('Financeiro', { right: `<button class="iconbtn" data-olho aria-label="${oculto ? 'Mostrar valores' : 'Esconder valores'}">${icon(oculto ? 'eyeoff' : 'eye', 20)}</button>` })}
    <div class="page page--sheet fin">
      <div class="fin__mes"><button class="iconbtn" data-m="-1" aria-label="Mês anterior">${icon('left', 20)}</button><strong>${esc(nomeMes(mk))}</strong><button class="iconbtn" data-m="1" aria-label="Próximo mês">${icon('right', 20)}</button></div>

      <section class="fin__hero${A.base < 0 ? ' is-neg' : ''}">
        <button class="fin__hero-top" data-saldo><small>${icon('bank', 14)} ${si ? 'Saldo nas contas' : A.atual ? 'Em mãos no mês' : 'Sobra do mês'}</small><span class="fin__edit">${si ? 'ajustar' : 'informar saldo'} ${icon('edit', 12)}</span></button>
        <div class="fin__big">${num('saldo', A.atual ? A.base : r.saldo, 'data-delta data-zero="1"')}</div>
        ${A.atual ? `<div class="fin__prev ${sobe ? 'is-up' : 'is-down'}">${icon(sobe ? 'chevrons' : 'down', 14)} Previsão para ${ultimoDia(mk)}/${mk.slice(5)}: <b>${num('fim', A.fimMes)}</b></div>` : ''}
        <div class="fin__io">
          <div><span class="fin__io-ic is-in">${icon('plus', 14)}</span><small>Receitas</small><b>${num('entra', r.entra)}</b>${barra(r.entra ? r.recebido / r.entra : 0, 'is-in')}<em>recebido ${oculto ? '•••' : brl(r.recebido)}</em></div>
          <div><span class="fin__io-ic is-out">${icon('receipt', 14)}</span><small>Despesas</small><b>${num('sai', r.sai)}</b>${barra(r.sai ? r.pago / r.sai : 0, 'is-out')}<em>pago ${oculto ? '•••' : brl(r.pago)}</em></div>
        </div>
      </section>

      <div class="fin__acoes">
        <button data-agora="in"><i class="is-in">${icon('plus', 20)}</i><span>Entrou</span></button>
        <button data-agora="out"><i class="is-out">${icon('receipt', 20)}</i><span>Gastei</span></button>
        <button data-renda><i class="is-in">${icon('briefcase', 20)}</i><span>Renda fixa</span></button>
        <button data-fixa><i class="is-out">${icon('calendar', 20)}</i><span>Conta fixa</span></button>
      </div>

      ${A.nivel ? `<section class="fin__card fin__saude is-${A.nivel.k}">
        <div class="fin__saude-top"><div class="fin__nota" style="--n:${A.nota}"><b>${A.nota}</b><small>/100</small></div>
        <div><small>Saúde financeira</small><strong>${A.nivel.t}</strong><p>${A.nivel.d}</p></div></div>
        <div class="fin__met">
          <div><small>Da renda comprometida</small><b>${r.entra ? pct(Math.min(A.comp, 9.99)) : '—'}</b>${barra(Math.min(1, A.comp), A.comp > 0.9 ? 'is-out' : A.comp > 0.7 ? 'is-warn' : 'is-in')}<em>ideal: até 70%</em></div>
          ${A.atual ? `<button class="fin__met-b" data-como><small>Pode gastar por dia</small><b>${num('dia', A.porDia)}</b><em>${A.apertado ? `até dia ${Number(A.proxIn.date.slice(8))} · ` : ''}${brl(A.porDia * 7)}/semana</em><u>Ver a conta ${icon('right', 12)}</u></button>` : `<div><small>Sobra do mês</small><b>${num('sobra', r.saldo)}</b><em>entra − sai</em></div>`}
        </div>
        ${A.atras ? `<div class="fin__alerta">${icon('alert', 15)} ${A.atras} ${A.atras === 1 ? 'conta atrasada' : 'contas atrasadas'} — marque como paga ou pague hoje</div>` : ''}
      </section>` : `<section class="fin__card fin__vazio"><strong>Comece em 1 minuto</strong><p>1. Toque em “informar saldo” e diga quanto tem hoje.<br>2. Cadastre seu salário em <b>Renda fixa</b>.<br>3. Cadastre luz, aluguel, cartão em <b>Conta fixa</b>.<br>Pronto: o app calcula o resto e o Lembra te avisa.</p></section>`}

      ${prox.length ? `<section class="fin__card"><h3 class="fin__h">${icon('clock', 15)} Próximos 7 dias</h3>${prox.slice(0, 6).map((x) => `<div class="fin__px"><span>${esc(dataLonga(x.date))}</span><strong>${esc(x.title)}</strong><b class="fin__v--${x.tipo}">${x.tipo === 'in' ? '+' : '−'} ${oculto ? '•••' : brl(x.valor)}</b></div>`).join('')}</section>` : ''}

      ${A.porCat.length ? `<section class="fin__card"><h3 class="fin__h">${icon('chart', 15)} Para onde vai seu dinheiro</h3>${A.porCat.slice(0, 6).map((c) => `<div class="fin__cat"><span class="fin__ric fin__ric--out">${icon(c.ic, 15)}</span><div><div class="fin__cat-t"><strong>${esc(c.nome)}</strong><b>${oculto ? '•••' : brl(c.v)}</b></div>${barra(r.sai ? c.v / r.sai : 0, 'is-cat')}</div><small>${r.sai ? pct(c.v / r.sai) : ''}</small></div>`).join('')}</section>` : ''}

      ${rs.length || r.porEmpresa.length ? `<section class="fin__card"><h3 class="fin__h">${icon('briefcase', 15)} Rendas fixas</h3>
        ${rs.map((x) => `<button class="fin__rf" data-er="${esc(x.id)}"><span><strong>${esc(x.title || (x.tipoRenda === 'outro' ? x.outro : TIPOS_RENDA[x.tipoRenda]) || 'Renda fixa')}</strong><small>${esc(TIPOS_RENDA[x.tipoRenda] && x.tipoRenda !== 'outro' && x.title ? TIPOS_RENDA[x.tipoRenda] + ' · ' : '')}${esc(diasTxt(x))}</small></span><b>${oculto ? '•••' : brl(x.valor)}</b>${icon('right', 16)}</button>`).join('')}
        ${r.porEmpresa.map((e) => `<div class="fin__rf"><span><strong>${esc(e.nome)}</strong><small>${e.falta ? `falta receber ${oculto ? '•••' : brl(e.falta)}` : 'tudo recebido'} · empresa</small></span><b>${oculto ? '•••' : brl(e.total)}</b></div>`).join('')}
      </section>` : ''}

      <h3 class="fin__h fin__h--ext">Extrato do mês</h3>
      <div class="fxtabs">${[['tudo', 'Tudo'], ['in', 'Entradas'], ['out', 'Saídas'], ['falta', 'Pendentes']].map(([k, l]) => `<button class="${filtro === k ? 'is-on' : ''}" data-f="${k}">${l}</button>`).join('')}</div>
      ${grupos.length ? grupos.map((g) => `<div class="fin__dia"><h4>${esc(dataLonga(g.d))}</h4>${g.L.map(linha).join('')}</div>`).join('') : `<p class="fhelp center">Nada aqui neste mês.</p>`}
      <p class="fhelp">${icon('lock', 12)} Só você vê. O Lembra avisa antes de cada conta vencer e quando tiver dinheiro pra receber.</p>
    </div>`;
  };
  const diasTxt = (r) => (r.freq === 'quinzenal' ? `dias ${r.dia || 15} e ${r.dia2 || 30}` : r.freq === 'semanal' ? `toda ${DIAS_SEM[Number(r.semana ?? 5)]}` : r.freq === 'anual' ? `todo ano em ${r.dia || 20}/${String(r.mes || 12).padStart(2, '0')}` : r.freq === 'avulso' ? `só em ${r.data ? `${Number(r.data.slice(8))}/${r.data.slice(5, 7)}` : '—'}` : `todo dia ${r.dia || 5}`);
  openSheet({
    className: 'sheet--tall',
    html: html(),
    onMount: (s) => {
      const desenha = () => { s.set(html()); bind(); };
      const re = () => setTimeout(desenha, 200);
      const bind = () => {
        animaNumeros(s.el); primeira = false;
        s.el.querySelectorAll('[data-m]').forEach((b) => (b.onclick = () => { mk = somaMes(mk, Number(b.dataset.m)); Object.keys(ultimos).forEach((k) => delete ultimos[k]); desenha(); }));
        s.el.querySelectorAll('[data-f]').forEach((b) => (b.onclick = () => { filtro = b.dataset.f; desenha(); }));
        const olho = s.el.querySelector('[data-olho]'); if (olho) olho.onclick = () => { oculto = !oculto; try { localStorage.setItem('lembra.fin.oculto', oculto ? '1' : '0'); } catch { /* ok */ } desenha(); };
        s.el.querySelectorAll('[data-mark]').forEach((b) => (b.onclick = async () => {
          const x = resumo(mk).L.find((y) => y.id === b.dataset.mark && y.date === b.dataset.d); if (!x) return;
          await marcar(x); toast(x.done ? 'Desmarcado' : x.tipo === 'in' ? `Recebido: ${brl(x.valor)}` : `Pago: ${brl(x.valor)}`);
          re();
        }));
        s.el.querySelectorAll('[data-agora]').forEach((b) => (b.onclick = () => novoLancamento(b.dataset.agora, 'agora', re)));
        const fx = s.el.querySelector('[data-fixa]'); if (fx) fx.onclick = () => novoLancamento('out', 'fixa', re);
        const rd = s.el.querySelector('[data-renda]'); if (rd) rd.onclick = () => editarRenda(null, re);
        s.el.querySelectorAll('[data-er]').forEach((b) => (b.onclick = () => editarRenda(rendas().find((x) => x.id === b.dataset.er), re)));
        const sd = s.el.querySelector('[data-saldo]'); if (sd) sd.onclick = () => editarSaldo(re);
        const cc = s.el.querySelector('[data-como]'); if (cc) cc.onclick = () => openComoCalcula(mk);
      };
      bind();
    },
  });
}
function editarSaldo(depois) {
  const si = saldoInfo(), sa = saldoAtual();
  openSheet({
    className: 'sheet--dialog',
    html: `<div class="dialog fin__novo"><h3>Quanto você tem hoje?</h3>
      <p class="fhelp">Some todas as suas contas: banco, carteira digital, poupança que usa no dia a dia e dinheiro em casa. Daqui pra frente o app soma o que entra e tira o que sai.</p>
      <input class="input fin__valor" data-v inputmode="decimal" placeholder="R$ 0,00" value="${si ? esc(String(sa.toFixed(2)).replace('.', ',')) : ''}">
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
const chips = (o, sel, attr) => Object.entries(o).map(([k, v]) => `<button type="button" class="chip fin__ch${k === sel ? ' is-on' : ''}" data-${attr}="${k}">${Array.isArray(v) ? `${icon(v[1], 14)} ${esc(v[0])}` : esc(v)}</button>`).join('');
function editarRenda(r, depois) {
  const v = r || { tipoRenda: 'clt', freq: 'mensal', dia: 5, dia2: 20, semana: 5, mes: 12 };
  let tipo = v.tipoRenda, freq = v.freq;
  const MESES = NOMES.map((n) => n[0].toUpperCase() + n.slice(1));
  openSheet({
    className: 'sheet--tall',
    html: `${sheetHead(r ? 'Renda fixa' : 'Nova renda fixa', { left: '<button class="btn-text" data-close>Cancelar</button>', right: '<button class="btn btn--primary btn--sm" data-ok>Salvar</button>' })}
    <div class="page page--sheet fin__novo">
      <label class="flabel">Valor ${'<small data-vparte>' + (freq === 'quinzenal' ? '(de cada parte)' : '') + '</small>'}</label>
      <input class="input fin__valor" data-v inputmode="decimal" placeholder="R$ 0,00" value="${r ? esc(String(r.valor).replace('.', ',')) : ''}">
      <label class="flabel">O que é</label>
      <div class="fin__chips" data-tipos>${chips(TIPOS_RENDA, tipo, 'tp')}</div>
      <div data-outro ${tipo === 'outro' ? '' : 'hidden'}><input class="input" data-ot placeholder="Escreva: ex. Venda de bolos, Uber, aluguel da garagem…" maxlength="60" value="${esc(r?.outro || '')}"></div>
      <label class="flabel">De onde (opcional)</label>
      <input class="input" data-t placeholder="Ex.: Padaria Central, INSS, Banco X" maxlength="60" value="${esc(r?.title || '')}">
      <label class="flabel">Quando cai</label>
      <div class="fin__chips" data-freqs>${chips({ mensal: 'Todo mês', quinzenal: '2x no mês', semanal: 'Toda semana', anual: 'Uma vez por ano', avulso: 'Só uma vez' }, freq, 'fq')}</div>
      <div class="row2" data-dias><div><label class="flabel" data-l1>Todo dia</label><input class="input" data-d1 type="number" min="1" max="31" inputmode="numeric" value="${v.dia || 5}"></div><div data-w2><label class="flabel">2º dia</label><input class="input" data-d2 type="number" min="1" max="31" inputmode="numeric" value="${v.dia2 || 20}"></div><div data-wm><label class="flabel">Mês</label><select class="input" data-mes>${MESES.map((n, i) => `<option value="${i + 1}"${Number(v.mes || 12) === i + 1 ? ' selected' : ''}>${n}</option>`).join('')}</select></div></div>
      <div data-sem><label class="flabel">Dia da semana</label><select class="input" data-ws>${[1, 2, 3, 4, 5, 6, 0].map((d) => `<option value="${d}"${Number(v.semana ?? 5) === d ? ' selected' : ''}>${DIAS_SEM[d][0].toUpperCase() + DIAS_SEM[d].slice(1)}</option>`).join('')}</select></div>
      <div data-av><label class="flabel">Data</label><input class="input" type="date" data-dt value="${v.data || todayKey()}"></div>
      <p class="fhelp">O valor entra sozinho no seu mês na data certa. Quando cair na conta, é só marcar “recebido”.</p>
      ${r ? `<button class="btn btn--ghost btn--block fin__del" data-del>${icon('trash', 16)} Apagar esta renda</button>` : ''}
    </div>`,
    onMount: (a) => {
      const $ = (q) => a.el.querySelector(q);
      const ajusta = () => {
        a.el.querySelectorAll('[data-tp]').forEach((b) => b.classList.toggle('is-on', b.dataset.tp === tipo));
        a.el.querySelectorAll('[data-fq]').forEach((b) => b.classList.toggle('is-on', b.dataset.fq === freq));
        $('[data-outro]').hidden = tipo !== 'outro';
        $('[data-dias]').hidden = freq === 'semanal' || freq === 'avulso'; $('[data-w2]').hidden = freq !== 'quinzenal'; $('[data-wm]').hidden = freq !== 'anual';
        $('[data-sem]').hidden = freq !== 'semanal'; $('[data-av]').hidden = freq !== 'avulso';
        $('[data-l1]').textContent = freq === 'quinzenal' ? '1º dia' : freq === 'anual' ? 'Dia' : 'Todo dia';
        $('[data-vparte]').textContent = freq === 'quinzenal' ? '(de cada parte)' : '';
      };
      a.el.querySelectorAll('[data-tp]').forEach((b) => (b.onclick = () => { tipo = b.dataset.tp; const pd = FREQ_PADRAO[tipo]; if (pd && !r) { freq = pd.freq; $('[data-mes]').value = pd.mes; $('[data-d1]').value = pd.dia; } ajusta(); if (tipo === 'outro') $('[data-ot]').focus(); }));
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
  let cat = tipo === 'in' ? (agora ? 'pix' : 'servico') : agora ? 'mercado' : 'luz';
  const titulo = agora ? (tipo === 'in' ? 'Entrou dinheiro' : 'Gastei') : (tipo === 'in' ? 'Valor a receber' : 'Conta fixa');
  openSheet({
    className: 'sheet--tall',
    html: `${sheetHead(titulo, { left: '<button class="btn-text" data-close>Cancelar</button>', right: '<button class="btn btn--primary btn--sm" data-ok>Salvar</button>' })}
    <div class="page page--sheet fin__novo">
      <input class="input fin__valor fin__valor--${tipo}" data-v inputmode="decimal" placeholder="R$ 0,00" aria-label="Valor">
      <label class="flabel">${tipo === 'in' ? 'De onde veio' : 'Com o quê'}</label>
      <div class="fin__chips" data-cats>${chips(CATS_, cat, 'ct')}</div>
      <div data-cout hidden><input class="input" data-co placeholder="Escreva: ex. Conserto do celular, rifa, dentista…" maxlength="60"></div>
      <p class="fhelp fin__dica" data-dica hidden>${icon('bell', 12)} Isso costuma se repetir. Em <b>Conta fixa</b> o Lembra te avisa todo mês antes de vencer.</p>
      <label class="flabel">Descrição ${agora ? '(opcional)' : ''}</label>
      <input class="input" data-t placeholder="${tipo === 'in' ? 'Ex.: Pix da cliente Ana' : agora ? 'Ex.: Mercado do mês' : 'Ex.: Luz, aluguel, Netflix'}" maxlength="80">
      ${agora ? '' : `<p class="fhelp">${icon('bell', 12)} Vai para a sua agenda do Pessoal e o Lembra avisa no dia do vencimento (e na véspera no resumo da noite).</p>`}
      <div class="row2"><div><label class="flabel">${agora ? 'Quando' : 'Vence dia'}</label><input class="input" type="date" data-d value="${t}"></div>
      <div><label class="flabel">Repete</label><select class="input" data-r>${agora ? '<option value="none">Não</option>' : ''}<option value="monthly">Todo mês</option><option value="biweekly">A cada 2 semanas</option><option value="weekly">Toda semana</option>${agora ? '' : '<option value="none">Só desta vez</option>'}</select></div></div>
    </div>`,
    onMount: (a) => {
      const $ = (q) => a.el.querySelector(q);
      setTimeout(() => $('[data-v]').focus(), 300);
      const mostra = () => { $('[data-cout]').hidden = cat !== 'outro'; $('[data-dica]').hidden = !(agora && tipo === 'out' && FIXAS.has(cat)); };
      a.el.querySelectorAll('[data-ct]').forEach((b) => (b.onclick = () => { cat = b.dataset.ct; a.el.querySelectorAll('[data-ct]').forEach((x) => x.classList.toggle('is-on', x === b)); mostra(); if (cat === 'outro') $('[data-co]').focus(); }));
      mostra();
      $('[data-ok]').onclick = () => {
        const valor = numeroBR($('[data-v]').value), date = $('[data-d]').value || t, repeat = $('[data-r]').value;
        const outroTxt = cat === 'outro' ? $('[data-co]').value.trim().slice(0, 60) : '';
        if (cat === 'outro' && !outroTxt && !$('[data-t]').value.trim()) { $('[data-co]').focus(); return toast('Escreva o que é.'); }
        const title = $('[data-t]').value.trim() || outroTxt || CATS_[cat][0];
        if (!(valor > 0)) { $('[data-v]').focus(); return toast('Escreva o valor.'); }
        const jaFoi = agora && date <= t && repeat === 'none';
        savePersonal({ title, date, time: agora || tipo === 'in' ? null : '09:00', repeat, cat: tipo === 'in' ? 'receber' : 'pagar', fin: tipo, finCat: cat, ...(outroTxt ? { finOutro: outroTxt } : {}), valor, remind: jaFoi ? 'none' : 'auto', ...(jaFoi ? { done: true } : {}), ...(repeat === 'monthly' ? { diaMes: Number(date.slice(8)) } : {}) });
        toast(`${tipo === 'in' ? 'Entrada salva' : agora ? 'Gasto salvo' : 'Conta salva'}: ${reaisTxt(valor)}`); a.close(); depois && depois();
      };
    },
  });
}
/* cartão para o Início do Pessoal */
export function cartaoFinancas() {
  const A = analise(), r = A.r, prox = proximos(3);
  if (!r.L.length && !A.si) return `<button class="pfin" data-action="financas"><span class="pfin__ic">${icon('cash', 20)}</span><span class="pfin__b"><small>Financeiro</small><b>Organize seu dinheiro</b><span>Saldo, salário, contas e quanto pode gastar por dia</span></span>${icon('right', 18)}</button>`;
  return `<button class="pfin pfin--fin" data-action="financas">
    <span class="pfin__b"><small>${icon('bank', 12)} ${A.si ? 'Saldo nas contas' : 'Em mãos no mês'}</small><b>${oculto ? 'R$ •••••' : brl(A.base)}</b>
    <span class="pfin__io"><i class="is-in">↑ ${oculto ? '•••' : brl(r.entra)}</i><i class="is-out">↓ ${oculto ? '•••' : brl(r.sai)}</i>${A.nivel ? `<i class="pfin__tag is-${A.nivel.k}">${esc(A.nivel.t)}</i>` : ''}</span>
    <span>${A.atual && A.porDia ? `Pode gastar ${oculto ? '•••' : brl(A.porDia)}/dia` : `Falta pagar ${oculto ? '•••' : brl(r.aPagar)}`}${prox.length ? ` · ${prox.length} ${prox.length === 1 ? 'conta/entrada' : 'contas/entradas'} em 3 dias` : ''}</span></span>
    ${icon('right', 18)}
  </button>`;
}
