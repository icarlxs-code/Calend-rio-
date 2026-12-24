/* As contas do ciclo (puras, sem tela): quanto dura o ciclo, quanto dura a menstruação, quando vem a próxima,
   quando para e qual é o período fértil — e o quanto dá para confiar na previsão.
   - Ciclo: média ponderada dos últimos ciclos (os mais recentes pesam mais), sem os fora da curva.
   - Duração: a do meio, com os meses recentes pesando mais (corrigiu a última, a conta acompanha). Só conta menstruação que terminou de verdade (ela tocou em "Parou" ou já passou e não voltou).
   - Fértil: com 3 ciclos ou mais, usa o ciclo mais curto e o mais longo (menor − 18 até maior − 11), que cobre a
     variação dela; com menos, a ovulação ~14 dias antes da próxima.
   É estimativa pelo calendário: não serve para evitar gravidez. */

const soma = (k, n) => { const d = new Date(`${k}T12:00`); d.setDate(d.getDate() + n); return d.toISOString().slice(0, 10); };
const dias = (a, b) => Math.round((new Date(`${b}T12:00`) - new Date(`${a}T12:00`)) / 86400000);
export const mediana = (xs) => { if (!xs.length) return null; const o = [...xs].sort((a, b) => a - b), m = o.length >> 1; return o.length % 2 ? o[m] : (o[m - 1] + o[m]) / 2; };

/** a do meio, mas os últimos pesam um pouco mais (5 e depois 4 → 4) */
export function medianaRecente(xs) {
  if (!xs.length) return null;
  const o = xs.map((v, i) => [v, 1 + i / 2]).sort((a, b) => a[0] - b[0]), meio = o.reduce((t, x) => t + x[1], 0) / 2;
  let t = 0; for (const [v, w] of o) { t += w; if (t >= meio) return v; }
  return o[o.length - 1][0];
}

/** dias de menstruação (ordenados) → períodos [{ ini, fim, n, fechado }] */
export function periodos(diasMen, fins = new Set(), hoje) {
  const d = [...new Set(diasMen)].sort(), s = new Set(d), out = [];
  for (const k of d) {
    if (s.has(soma(k, -1))) continue;
    let fim = k; while (s.has(soma(fim, 1))) fim = soma(fim, 1);
    // terminou: ela disse que parou, ou o último dia já ficou para trás (anteontem ou antes)
    const fechado = fins.has(fim) || (hoje ? dias(fim, hoje) >= 2 : true);
    out.push({ ini: k, fim, n: dias(k, fim) + 1, fechado, disse: fins.has(fim) });
  }
  return out;
}

/** o período que ainda está aberto (começou e ela não disse que parou), se houver */
export function aberto(per, hoje) {
  const u = per[per.length - 1];
  if (!u || u.disse || dias(u.ini, hoje) > 14) return null;
  // marcou até ontem ou hoje e não disse que parou; ou marcou há poucos dias e esqueceu de dizer quando parou
  return dias(u.fim, hoje) <= 1 || (dias(u.fim, hoje) <= 6 && u.n <= 2) ? u : null;
}

/** estatística completa */
export function estatCiclo({ diasMen = [], fins = new Set(), hoje, ignorar = new Set(), pilulas = [] } = {}) {
  const per = periodos(diasMen, fins, hoje);
  const inis = per.map((p) => p.ini);
  // pílula do dia seguinte: o ciclo em que ela foi tomada fica fora da média (ela adianta ou atrasa a menstruação)
  ignorar = new Set(ignorar);
  for (let i = 1; i < inis.length; i++) if (pilulas.some((d) => d >= inis[i - 1] && d < inis[i])) ignorar.add(inis[i]);
  const brutos = inis.slice(1).map((k, i) => ({ k, n: dias(inis[i], k) })).filter((c) => c.n >= 10 && c.n <= 90 && !ignorar.has(c.k)).slice(-8);
  const md = mediana(brutos.map((c) => c.n));
  // fora da curva: mais de 10 dias longe da mediana (um mês de estresse ou pílula do dia seguinte não estraga a conta)
  const bons = brutos.filter((c) => Math.abs(c.n - md) <= 10);
  const pesos = bons.map((_, i) => i + 1);
  const media = bons.length ? Math.round(bons.reduce((t, c, i) => t + c.n * pesos[i], 0) / pesos.reduce((a, b) => a + b, 0)) : 28;
  const dp = bons.length >= 2 ? Math.sqrt(bons.reduce((t, c) => t + (c.n - media) ** 2, 0) / (bons.length - 1)) : null;
  const curto = bons.length ? Math.min(...bons.map((c) => c.n)) : null, longo = bons.length ? Math.max(...bons.map((c) => c.n)) : null;
  // duração: só períodos terminados com pelo menos 2 dias (ou 1 dia se ela disse que parou)
  const ab = aberto(per, hoje);
  const durs = per.filter((p) => p !== ab && p.fechado && (p.n >= 2 || p.disse) && p.n <= 15).slice(-6).map((p) => p.n);
  const dur = durs.length ? medianaRecente(durs) : 5;
  const ult = per.filter((p) => p !== ab).slice(-1)[0] || null; // a última que terminou
  const confianca = bons.length < 2 ? 'estimativa' : dp <= 2 && bons.length >= 3 ? 'alta' : dp <= 4 ? 'media' : 'baixa';
  const folga = dp == null ? 2 : Math.max(1, Math.min(7, Math.round(dp)));
  const ultimo = inis[inis.length - 1] || null;
  const out = { periodos: per, aberto: ab, ciclos: bons.map((c) => c.n), media, dp: dp == null ? null : Math.round(dp * 10) / 10, dur, durUlt: ult && ult.n <= 15 ? ult.n : null, durMin: durs.length ? Math.min(...durs) : null, durMax: durs.length ? Math.max(...durs) : null, confianca, ultimo, curto, longo };
  if (!ultimo) return out;
  out.prox = soma(ultimo, media);
  out.proxDe = soma(out.prox, -folga); out.proxAte = soma(out.prox, folga);
  // quando a menstruação de agora deve parar
  if (ab) out.fimPrev = soma(ab.ini, dur - 1);
  if (media >= 21) {
    out.ovul = soma(out.prox, -14);
    if (bons.length >= 3) { out.fertilDe = soma(ultimo, Math.max(dur, curto - 18)); out.fertilAte = soma(ultimo, Math.max(curto - 18, longo - 11)); }
    else { out.fertilDe = soma(out.ovul, -5); out.fertilAte = soma(out.ovul, 1); }
    if (out.fertilAte < out.fertilDe) out.fertilAte = out.fertilDe;
  }
  // tomou pílula do dia seguinte neste ciclo: a próxima pode vir até 1 semana antes ou depois, e o período fértil
  // deste ciclo deixa de valer pelo calendário (NHS: emergency contraception)
  const pil = pilulas.filter((d) => d >= ultimo && d <= (hoje || d)).sort().slice(-1)[0];
  if (pil) {
    out.pilula = pil;
    out.proxDe = soma(out.prox, -7); out.proxAte = soma(out.prox, 7);
    out.ovul = null; out.fertilDe = null; out.fertilAte = null;
  }
  return out;
}

/**
 * Mudou os dias da menstruação: em quais dias o "parou aqui" (fim) tem que ficar?
 *  marcados: dias de menstruação já com a mudança · fins: os que tinham fim · tirados: dias que ela desmarcou
 *  escolhidos: dias que ela tocou como o último · → { por: [dias], tirar: [dias] }
 * Sem isto, tirar o dia 5 levava junto o "parou" e a menstruação voltava a contar como aberta.
 */
export function acertaFins({ marcados, fins = new Set(), tirados = [], escolhidos = new Set(), hoje }) {
  const T = new Set(tirados), por = [], tirar = [];
  for (const p of periodos(marcados, new Set(), hoje)) {
    let tinha = false;
    for (let k = p.ini; k <= p.fim; k = soma(k, 1)) if (fins.has(k)) { tinha = true; if (k !== p.fim) tirar.push(k); }
    if (fins.has(p.fim)) continue;
    if (escolhidos.has(p.fim) || T.has(soma(p.fim, 1)) || (tinha && p.fim < hoje)) por.push(p.fim);
  }
  return { por, tirar };
}

/** frase curta sobre o quanto dá para confiar */
export const textoConfianca = (e) => (e.pilula ? 'Você tomou pílula do dia seguinte neste ciclo: a menstruação pode vir até 1 semana antes ou depois, então a previsão é só uma faixa.' : {
  alta: `Seus ciclos são bem regulares (variam ~${Math.max(1, Math.round(e.dp || 1))} ${Math.round(e.dp || 1) === 1 ? 'dia' : 'dias'}): a previsão costuma acertar.`,
  media: `Seus ciclos variam uns ${Math.round(e.dp)} dias: pode vir alguns dias antes ou depois.`,
  baixa: `Seus ciclos variam bastante (~${Math.round(e.dp)} dias). A previsão é uma faixa larga; anotar todo mês ajuda a afinar.`,
  estimativa: 'Ainda estou aprendendo seu ciclo: com 2 ou 3 menstruações anotadas (início e fim) a previsão fica bem mais certa.',
}[e.confianca]);
