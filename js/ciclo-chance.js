/* A chance de gravidez, em conta (pura, sem tela, para dar para testar).

   De onde vêm os números:
   - Chance de UMA relação sem proteção pelo dia em relação à ovulação: 10% cinco dias antes até 33% no dia (Wilcox,
     Weinberg e Baird, NEJM 1995). Depois da ovulação cai para perto de zero. Relação todo dia: ~37% no ciclo.
   - Camisinha, coito interrompido e métodos: falha no uso comum em 1 ano (Trussell; Sundaram e colegas, 2017),
     trazida para "por ciclo" e comparada com não usar nada (85% em 1 ano).
   - Pílula do dia seguinte: levonorgestrel evitou 95%, 85% e 58% das gravidezes esperadas com 24, 48 e 72 h (OMS,
     Lancet 1998), mas quase não funciona quando a ovulação já está começando (Brache e colegas, 2013). O ulipristal
     age até 120 h e ainda adia a ovulação bem perto dela.
   - Teste de farmácia: no 1º dia de atraso acha ~90% das gravidezes; uma semana depois, ~97% (Wilcox, JAMA 2001).

   O dia da ovulação nunca é certeza: aqui ele é uma lista de dias possíveis, cada um com o seu peso (quanto mais o
   ciclo dela varia, mais espalhado). A chance é a média sobre esses dias. É estimativa: não é método para evitar
   gravidez nem diagnóstico. */

const soma = (k, n) => { const d = new Date(`${k}T12:00`); d.setDate(d.getDate() + n); return d.toISOString().slice(0, 10); };
const dias = (a, b) => Math.round((new Date(`${b}T12:00`) - new Date(`${a}T12:00`)) / 86400000);

/* dia da relação menos dia da ovulação → chance (os extremos têm 1% de margem) */
const CURVA = { '-6': 0.01, '-5': 0.10, '-4': 0.16, '-3': 0.14, '-2': 0.27, '-1': 0.31, 0: 0.33, 1: 0.01 };
export const curva = (n) => CURVA[n] || 0;
/** o máximo num ciclo, mesmo com relação todo dia */
export const TETO = 0.37;

/* falha no uso comum (1 ano) → quanto da chance sobra em cada ciclo */
const porCiclo = (ano) => 1 - (1 - ano) ** (1 / 13);
const sobra = (ano) => porCiclo(ano) / porCiclo(0.85);
export const FATOR = { camisinha: sobra(0.13), fora: sobra(0.20) };
const FALHA = { cobre: 0.008, siu: 0.007, implante: 0.001, 'inj-tri': 0.04, 'inj-mensal': 0.04, combinada: 0.07, continua: 0.07, minipilula: 0.07, 'hormonal-sem': 0.07, anel: 0.07, adesivo: 0.07, laqueadura: 0.005 };
/** quanto da chance sobra com o método dela (1 = não usa nada). null = não dá para calcular (chip, amamentando…) */
export function fatorMetodo(id) {
  if (!id || id === 'nenhum') return 1;
  return FALHA[id] != null ? sobra(FALHA[id]) : null;
}
/** como foi a relação: { protegido, dentro } → quanto da chance vale. Não sabe se foi dentro: conta como se fosse */
export const fatorAto = (a) => (a.protegido ? FATOR.camisinha : a.dentro === false ? FATOR.fora : 1);

const normal = (x, s) => Math.exp(-(x * x) / (2 * s * s));
const arruma = (L) => { const t = L.reduce((a, x) => a + x.p, 0); return t > 0 ? L.map((x) => ({ ...x, p: x.p / t })) : L; };

/**
 * dias possíveis da ovulação, com o peso de cada um: [{ k, p }]
 *  ini: 1º dia da menstruação deste ciclo · prox: a próxima prevista · fimCiclo: a próxima que já veio (ciclo passado)
 *  dp: quanto o ciclo dela varia (dias) · claras: dias com corrimento "clara de ovo" (sinal de ovulação perto)
 */
export function diasOvulacao({ ini = null, prox = null, fimCiclo = null, dp = null, claras = [] }) {
  const alvo = fimCiclo || prox; if (!alvo) return [];
  const s = fimCiclo ? 2 : Math.sqrt((dp == null ? 3 : Math.max(1, dp)) ** 2 + 1.5 ** 2);
  const min = ini ? soma(ini, 6) : soma(alvo, -26);
  let centro = soma(alvo, -14); if (centro < min) centro = min;
  const out = [];
  for (let n = -16; n <= (fimCiclo ? 7 : 16); n++) {
    const k = soma(centro, n); if (k < min) continue;
    // 6% ficam espalhados: todo mundo tem um mês fora do comum
    let p = normal(n, s) + 0.06 * normal(n, 9);
    for (const c of claras) { const f = dias(c, k); if (Math.abs(dias(c, centro)) <= 10) p *= f >= 0 && f <= 3 ? 2.2 : f === -1 || f === 4 ? 1.2 : 0.6; }
    out.push({ k, p });
  }
  return arruma(out);
}

/* a pílula do dia seguinte num cenário de ovulação: quanto evita da relação "ato" e se adia a ovulação */
const LNG = [0.95, 0.9, 0.8, 0.58, 0.3, 0.15], UPA = [0.88, 0.88, 0.86, 0.85, 0.85, 0.8];
const seguraOvulacao = (pil, ov) => dias(pil.date, ov) >= (pil.tipo === 'upa' ? 1 : 2);
function evita(pil, ato, ov) {
  const n = dias(ato, pil.date); if (n < 0 || n > 5) return 0;
  return seguraOvulacao(pil, ov) ? (pil.tipo === 'upa' ? UPA : LNG)[n] : 0.1; // ovulação já começando: quase não muda
}
/* chance de UMA relação se a ovulação (sem pílula) fosse no dia ov */
function chanceNoCenario(ato, ov, pilulas) {
  const antes = pilulas.filter((p) => p.date < ato.date && seguraOvulacao(p, ov));
  let c;
  // relação depois da pílula: a ovulação pode ter sido só adiada (até uma semana), e a pílula não protege dali para a frente
  if (antes.length) { c = 0; for (let j = 0; j <= 7; j++) c += curva(dias(soma(ov, j), ato.date)) / 8; } else c = curva(dias(ov, ato.date));
  c *= ato.f ?? fatorAto(ato);
  const e = Math.max(0, ...pilulas.map((p) => evita(p, ato.date, ov)));
  return c * (1 - e);
}

/** quanto o teste de farmácia já consegue ver, n dias depois da ovulação */
export function alcanceTeste(n) {
  const T = { 9: 0.05, 10: 0.15, 11: 0.3, 12: 0.5, 13: 0.68, 14: 0.84, 15: 0.9, 16: 0.92, 17: 0.93, 18: 0.94, 19: 0.95, 20: 0.96, 21: 0.97 };
  return n < 9 ? 0 : n >= 28 ? 0.99 : n > 21 ? 0.98 : T[n];
}

/* ---------- a próxima menstruação, dia por dia ---------- */
/* depois da pílula do dia seguinte: a maioria vem até 3 dias da data; parte adianta ou atrasa até 1 semana */
const VAI = (tipo) => { const o = []; for (let n = -7; n <= 10; n++) { const a = Math.abs(n); let p = a <= 3 ? 0.62 / 7 : a <= 7 ? 0.155 / 4 : 0.07 / 3; if (tipo === 'upa') p *= n < -3 ? 0.4 : n > 3 ? 1.5 : 1; o.push([n, p]); } return o; };
/** chance de descer em cada dia, se não estiver grávida. Com `hoje`, só o que ainda falta (já que até ontem não desceu) */
export function diasMenstruacao({ prox, dp = null, pilula = null, tipo = null, hoje = null }) {
  if (!prox) return [];
  const s = Math.max(1.2, dp == null ? 3 : dp), base = [];
  for (let n = -12; n <= 24; n++) base.push([n, normal(n, s) + 0.05 * normal(n - 5, 9)]);
  const M = new Map();
  for (const [n, p] of base) for (const [j, q] of pilula ? VAI(tipo) : [[0, 1]]) M.set(n + j, (M.get(n + j) || 0) + p * q);
  let L = arruma([...M].sort((a, b) => a[0] - b[0]).map(([n, p]) => ({ k: soma(prox, n), p })));
  if (hoje) { const f = L.filter((x) => x.k >= hoje); L = f.length ? arruma(f) : []; }
  return L;
}
/** a menor faixa seguida de dias que junta `quanto` da chance: { de, ate, pico } */
export function faixa(L, quanto = 0.8) {
  if (!L.length) return null;
  let m = null;
  for (let i = 0; i < L.length; i++) { let t = 0; for (let j = i; j < L.length; j++) { t += L[j].p; if (t >= quanto) { if (!m || j - i < m[1] - m[0]) m = [i, j]; break; } } }
  const [a, b] = m || [0, L.length - 1];
  return { de: L[a].k, ate: L[b].k, pico: L.reduce((x, y) => (y.p > x.p ? y : x)).k };
}
/* chance de ainda não ter descido até a véspera do dia n (n = dias depois do esperado para aquela ovulação) */
const aindaNao = (n) => 1 / (1 + Math.exp((n - 0.5) * 1.1));
const quantil = (L, q) => { const o = [...L].sort((a, b) => a.v - b.v); let t = 0; for (const x of o) { t += x.p; if (t >= q - 1e-9) return x.v; } return o.length ? o[o.length - 1].v : 0; };

/**
 * a conta inteira de um ciclo
 *  ctx: { ini, prox, fimCiclo, dp, claras, pilulas: [{date, tipo}], fMetodo }
 *  atos: [{ date, protegido, dentro }] · testes: [{ date, teste }] · hoje
 * → { p, de, ate, base, atos: [{...ato, p}], ovs }
 *   base = pelas relações e pílulas · p = agora, já contando atraso e teste negativo
 */
export function chance(ctx, atos, { hoje, testes = [] } = {}) {
  const ovs = diasOvulacao(ctx), pil = ctx.pilulas || [], fm = ctx.fMetodo ?? 1;
  if (!ovs.length) return null;
  const A = atos.map((a) => ({ ...a, f: fatorAto(a) * fm }));
  const cen = ovs.map((o) => ({ ...o, cada: A.map((a) => chanceNoCenario(a, o.k, pil)) })).map((o) => ({ ...o, v: Math.min(TETO, 1 - o.cada.reduce((t, c) => t * (1 - c), 1)) }));
  const base = cen.reduce((t, o) => t + o.p * o.v, 0);
  const cada = A.map((a, i) => ({ ...atos[i], p: cen.reduce((t, o) => t + o.p * o.cada[i], 0) }));
  // o que já se sabe depois: não desceu até ontem, e os testes negativos
  let gr = base, nao = 1 - base;
  if (hoje && !ctx.fimCiclo) {
    const neg = testes.filter((t) => t.teste === 'neg' && t.date <= hoje).sort((a, b) => (a.date < b.date ? 1 : -1))[0]; // o mais novo é o que vê mais
    gr = cen.reduce((t, o) => t + o.p * o.v * (neg ? 1 - alcanceTeste(dias(o.k, neg.date)) : 1), 0);
    // (6% dos ciclos atrasam muito por outro motivo: estresse, doença, mês sem ovular)
    // sem gravidez, ela desce ~14 dias depois da ovulação: quem ovulou tarde também menstrua tarde
    const v = pil.length ? VAI(pil[pil.length - 1].tipo) : [[0, 1]];
    nao = cen.reduce((t, o) => t + o.p * (1 - o.v) * Math.max(0.06, v.reduce((q, [n, w]) => q + w * aindaNao(dias(o.k, hoje) - 14 - n), 0)), 0);
  }
  const p = gr + nao > 0 ? gr / (gr + nao) : 0;
  return { p, base, de: quantil(cen, 0.1), ate: quantil(cen, 0.9), atos: cada, ovs };
}

/** a chance de cada dia do ciclo, se tivesse relação sem proteção com ejaculação dentro: [{ k, p }] */
export function chancePorDia(ctx, de, ate) {
  const ovs = diasOvulacao(ctx), out = [];
  for (let k = de; k <= ate; k = soma(k, 1)) out.push({ k, p: ovs.reduce((t, o) => t + o.p * chanceNoCenario({ date: k, f: ctx.fMetodo ?? 1 }, o.k, (ctx.pilulas || []).filter((x) => x.date < k)), 0) });
  return out;
}

/** quem usa hormônio não ovula pelo calendário: a chance média de um dia qualquer × o que o método deixa passar */
export function chanceComHormonio({ atos, fMetodo, esqueceu = false }) {
  const medio = Object.values(CURVA).reduce((a, b) => a + b, 0) / 28, f = esqueceu ? 1 : fMetodo;
  const L = atos.map((a) => ({ ...a, p: medio * fatorAto(a) * f }));
  return { p: Math.min(TETO, 1 - L.reduce((t, a) => t * (1 - a.p), 1)), atos: L, de: 0, ate: Math.min(TETO, 0.33 * f), esqueceu };
}

/* ---------- em palavras ---------- */
export const pct = (p) => (p < 0.01 ? 'menos de 1%' : p > 0.95 ? 'mais de 95%' : `${Math.round(p * 100)}%`);
export function nivel(p) {
  if (p < 0.01) return { k: 'minima', t: 'Quase nenhuma' };
  if (p < 0.04) return { k: 'baixa', t: 'Baixa' };
  if (p < 0.1) return { k: 'media', t: 'Média' };
  return p < 0.5 ? { k: 'alta', t: 'Alta' } : { k: 'muito', t: 'Muito alta' };
}
/** prazos da pílula do dia seguinte contados da última relação de risco */
export function prazoPilula(ato, hoje) {
  const n = dias(ato, hoje);
  return { dias: n, lngAte: soma(ato, 3), upaAte: soma(ato, 5), lng: n <= 3, upa: n <= 5 };
}
/** quando fazer o teste: no 1º dia de atraso (nunca antes de 14 dias da relação) e, para ter certeza, 21 dias depois dela */
export function quandoTestar(ato, prox) {
  const atraso = prox ? soma(prox, 1) : null, m14 = soma(ato, 14), certeza = soma(ato, 21);
  const cedo = atraso && atraso > m14 ? atraso : m14;
  return { cedo, certeza: certeza > cedo ? certeza : soma(cedo, 7) };
}
