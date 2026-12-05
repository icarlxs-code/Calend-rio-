/* O "segundo cérebro" do Financeiro: decide a ordem de pagar pensando no que cada atraso CUSTA e no risco
   (corte de luz, despejo, juros do cartão), guarda o dinheiro de viver até o próximo dinheiro cair
   e diz em frases curtas o que fazer: pague hoje, pague no dia, segure até tal dia (custa ~R$ X), não pague só o mínimo.
   Puro (sem tela): recebe números, devolve o plano. Valores de multa/juros são estimativas comuns no Brasil;
   o app sempre diz "cerca de" e manda conferir no boleto ou no app do banco. */

const dias = (a, b) => Math.round((new Date(`${b}T12:00`) - new Date(`${a}T12:00`)) / 86400000);
const mais = (k, n) => { const d = new Date(`${k}T12:00`); d.setDate(d.getDate() + n); return d.toISOString().slice(0, 10); };

/* multa (fração, cobrada uma vez), juros ao mês (fração) e o risco de atrasar (0 a 3) */
export const ATRASO = {
  cartao: { multa: 0.02, mes: 0.15, risco: 3, porque: 'o rotativo do cartão é o juro mais caro do país' },
  emprestimo: { multa: 0.02, mes: 0.06, risco: 2, porque: 'parcela atrasada soma multa e juros e pode sujar o nome' },
  aluguel: { multa: 0.10, mes: 0.01, risco: 3, porque: 'contrato de aluguel costuma ter multa de 10% e o atraso pode virar despejo' },
  condominio: { multa: 0.02, mes: 0.01, risco: 2, porque: 'condomínio atrasado pode ir para cobrança' },
  luz: { multa: 0.02, mes: 0.01, risco: 3, porque: 'depois do aviso de corte, a luz pode ser cortada' },
  agua: { multa: 0.02, mes: 0.01, risco: 3, porque: 'depois do aviso de corte, a água pode ser cortada' },
  gas: { multa: 0.02, mes: 0.01, risco: 2, porque: 'gás encanado também pode ser cortado' },
  internet: { multa: 0.02, mes: 0.01, risco: 1, porque: 'internet atrasada pode ser bloqueada' },
  celular: { multa: 0.02, mes: 0.01, risco: 1, porque: 'a linha pode ser bloqueada' },
  escola: { multa: 0.02, mes: 0.01, risco: 1, porque: 'mensalidade atrasada soma multa' },
  saude: { multa: 0.02, mes: 0.01, risco: 3, porque: 'plano de saúde atrasado pode ser suspenso' },
  iptu: { multa: 0.02, mes: 0.01, risco: 1, porque: 'imposto atrasado soma multa e juros' },
  mei: { multa: 0.0033, dia: true, mes: 0.01, risco: 1, porque: 'o DAS cobra 0,33% por dia de atraso' },
  streaming: { multa: 0, mes: 0, risco: 0, porque: 'no máximo o serviço é pausado' },
  academia: { multa: 0.02, mes: 0.01, risco: 0, porque: 'atraso pequeno, sem risco grande' },
};
const padrao = { multa: 0.02, mes: 0.01, risco: 1, porque: 'atraso costuma ter multa de 2% e juros de 1% ao mês' };
export const regra = (cat) => ATRASO[cat] || padrao;

/** quanto custa (aprox.) pagar `atraso` dias depois do vencimento */
export function custoAtraso(cat, valor, atraso) {
  if (atraso <= 0) return 0;
  const r = regra(cat);
  const multa = r.dia ? Math.min(0.2, r.multa * atraso) : r.multa;
  return Math.round(valor * (multa + r.mes * (atraso / 30)) * 100) / 100;
}

/**
 * plano({ base, contas, entradas, hoje, viverDia })
 *  base: dinheiro que tem agora; contas: [{ id, title, date, valor, finCat }] ainda não pagas;
 *  entradas: [{ title, date, valor }] ainda não recebidas; viverDia: custo de viver por dia.
 * Devolve { passos, porDia, sobra, falta, ate, proxIn, dicas, resumo }.
 */
export function plano({ base = 0, contas = [], entradas = [], hoje, viverDia = 40 }) {
  const ins = entradas.filter((e) => e.date > hoje).sort((a, b) => (a.date < b.date ? -1 : 1));
  const proxIn = ins[0] || null;
  const ate = proxIn ? proxIn.date : null;
  const janela = ate ? Math.max(1, dias(hoje, ate)) : 30;
  const viver = Math.round(viverDia * janela * 100) / 100;
  const antes = contas.filter((c) => !ate || c.date < ate), depois = contas.filter((c) => ate && c.date >= ate);
  // prioridade: atrasadas primeiro; depois maior risco; depois o que mais custa por real atrasado; depois a data
  const peso = (c) => { const r = regra(c.finCat); const atr = c.date < hoje ? 1 : 0; const custo = custoAtraso(c.finCat, 100, Math.max(1, ate ? dias(c.date, ate) : 30)); return atr * 1e6 + r.risco * 1e4 + custo * 10 - (c.date < hoje ? 0 : dias(hoje, c.date)); };
  const fila = antes.slice().sort((a, b) => peso(b) - peso(a));
  let livre = base - viver, caixa = base;
  const passos = [];
  for (const c of fila) {
    const r = regra(c.finCat), quando = c.date < hoje ? hoje : c.date;
    if (livre >= c.valor) { livre -= c.valor; caixa -= c.valor; passos.push({ acao: 'pagar', c, quando, atrasada: c.date < hoje, porque: c.date < hoje ? 'está atrasada' : r.risco >= 3 ? r.porque : 'cabe no dinheiro de agora sem apertar o dia a dia' }); continue; }
    const atraso = ate ? Math.max(1, dias(c.date, ate)) : 30, custo = custoAtraso(c.finCat, c.valor, atraso);
    // risco alto e cabe apertando o dia a dia: paga mesmo assim (cortar a luz custa mais caro que comer mais simples por uns dias)
    if (r.risco >= 3 && caixa >= c.valor) { livre -= c.valor; caixa -= c.valor; passos.push({ acao: 'apertar', c, quando, custo, porque: r.porque }); continue; }
    passos.push({ acao: 'segurar', c, quando: ate || null, atraso, custo, porque: r.porque });
  }
  for (const c of depois.sort((a, b) => (a.date < b.date ? -1 : 1))) passos.push({ acao: 'depois', c, quando: c.date, porque: `vence depois que ${proxIn.title} cair` });
  const ordem = { pagar: 0, apertar: 1, segurar: 2, depois: 3 };
  passos.sort((a, b) => ordem[a.acao] - ordem[b.acao] || ((a.quando || '9') < (b.quando || '9') ? -1 : 1));

  // o que sobra de verdade para viver até o dinheiro cair (quando aperta, sai do dinheiro do dia a dia)
  const porDia = Math.max(0, Math.round((caixa / janela) * 100) / 100);
  const sobra = Math.max(0, livre), falta = Math.max(0, -livre);
  const seg = passos.filter((p) => p.acao === 'segurar'), ap = passos.filter((p) => p.acao === 'apertar');
  const dicas = [];
  if (seg.some((p) => p.c.finCat === 'cartao')) dicas.push({ ic: 'card', t: 'Não pague só o mínimo do cartão', d: 'O rotativo custa cerca de 15% ao mês. Se não der o total, compare no app do banco o parcelamento da fatura: costuma ter juro menor. Confira a taxa antes de aceitar.' });
  if (seg.length) dicas.push({ ic: 'phone', t: 'Ligue antes de atrasar', d: `Muitas empresas aceitam mudar o vencimento ou parcelar se você pedir antes. Segurar ${seg.length === 1 ? 'essa conta' : 'essas contas'} até ${proxIn ? proxIn.title : 'o próximo dinheiro'} custa cerca de ${brl(seg.reduce((t, p) => t + p.custo, 0))} a mais.` });
  if (ap.length) dicas.push({ ic: 'utensils', t: 'Dia a dia mais enxuto até o dinheiro cair', d: `Pagar ${ap.map((p) => p.c.title).join(', ')} agora evita corte ou multa alta, mas deixa ${brl(porDia)} por dia até ${ate ? dm(ate) : 'o fim do mês'}.` });
  if (!seg.length && !ap.length && sobra > viverDia * 3) dicas.push({ ic: 'chart', t: `Sobram ${brl(sobra)} até ${ate ? dm(ate) : 'o fim do mês'}`, d: `Guarde pelo menos ${brl(Math.round(sobra * 0.3))} numa conta que rende. Reserva para imprevistos é o que evita o cartão no sufoco.` });
  if (!proxIn) dicas.push({ ic: 'briefcase', t: 'Cadastre quando o dinheiro cai', d: 'Sem saber a data do próximo salário ou pagamento, eu calculo como se fosse o mês inteiro.' });

  const resumo = seg.length ? `Pague ${passos.filter((p) => p.acao !== 'segurar' && p.acao !== 'depois').length || 'nenhuma'} agora e segure ${seg.length === 1 ? seg[0].c.title : `${seg.length} contas`} até ${ate ? dm(ate) : 'o próximo dinheiro'}: é o jeito mais barato de atravessar até lá.`
    : ap.length ? `Dá para pagar tudo que vence antes de ${ate ? dm(ate) : 'o fim do mês'}, mas o dia a dia fica apertado.`
      : fila.length ? `Dá para pagar tudo que vence antes de ${ate ? dm(ate) : 'o fim do mês'} e ainda viver com ${brl(porDia)} por dia.`
        : `Nenhuma conta antes de ${ate ? dm(ate) : 'o fim do mês'}. Você pode usar ${brl(porDia)} por dia.`;
  return { passos, porDia, sobra, falta, ate, proxIn, dicas, resumo, janela, viver };
}

/** "E se eu gastar X hoje?": compara o plano com e sem o gasto */
export function simula(entrada, valor) {
  const a = plano(entrada), b = plano({ ...entrada, base: (entrada.base || 0) - valor });
  const piora = b.passos.filter((p) => p.acao === 'segurar' || p.acao === 'apertar').length - a.passos.filter((p) => p.acao === 'segurar' || p.acao === 'apertar').length;
  const novas = b.passos.filter((p) => (p.acao === 'segurar' || p.acao === 'apertar') && !a.passos.some((q) => q.c.id === p.c.id && q.acao === p.acao));
  const vd = entrada.viverDia || 40;
  // grave = uma conta que custa caro ou tem risco (corte, despejo, nome sujo) fica sem dinheiro; segurar streaming não é grave
  const graves = novas.filter((p) => p.acao === 'segurar' && (regra(p.c.finCat).risco >= 2 || p.custo >= 5));
  const veredito = valor > (entrada.base || 0) || graves.length || b.porDia < vd * 0.5 ? 'nao' : novas.length || b.porDia < vd ? 'aperta' : 'pode';
  return { antes: a, depois: b, piora, novas, graves, veredito };
}

const brl = (v) => `R$ ${Number(v || 0).toLocaleString('pt-BR', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
const MES3 = ['jan', 'fev', 'mar', 'abr', 'mai', 'jun', 'jul', 'ago', 'set', 'out', 'nov', 'dez'];
const dm = (k) => `${Number(k.slice(8))} ${MES3[Number(k.slice(5, 7)) - 1]}`;
export { mais };
