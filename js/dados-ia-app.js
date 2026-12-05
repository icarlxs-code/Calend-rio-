/* Liga o "dados-ia" (respostas com os dados da pessoa) ao app: junta o Financeiro e o Meu ciclo e lança pelo chat.
   Tudo acontece no aparelho: nenhum dado de saúde ou de dinheiro vai para a IA do servidor por aqui. */
import { personal, savePersonal } from './personal.js';
import { todayKey, addDays } from './utils.js';
import { lancamentoDe, respondeFin, respondeCiclo, periodo, brl } from './dados-ia.js';

const ehEmprestimo = (q) => /empr[eé]stim|parcela|financiament|consignad/i.test(q);
const meses = (de, ate) => { const out = []; let k = de.slice(0, 7); while (k <= ate.slice(0, 7) && out.length < 30) { out.push(k); const [y, m] = k.split('-').map(Number); k = m === 12 ? `${y + 1}-01` : `${y}-${String(m + 1).padStart(2, '0')}`; } return out; };

/** devolve { texto, desfaz? } quando é com os dados da pessoa; null quando não é */
export async function respondeComDados(q) {
  const t = todayKey();
  // 1) lançar: "gastei 50 no mercado", "recebi pix de 150", "estorno de 30"
  const l = !ehEmprestimo(q) && lancamentoDe(q, t);
  if (l) return lanca(l, t);
  // 2) dinheiro
  const F = await import('./financas.js');
  const P = periodo(q, t);
  const de = [P.de, addDays(t, -31)].sort()[0], ate = [P.ate, addDays(t, 8)].sort()[1];
  const L = meses(de, ate).flatMap((mk) => F.resumo(mk).L).map((x) => ({ tipo: x.tipo, title: x.title, date: x.date, valor: x.valor, done: !!x.done, fonte: x.fonte && !/^(conta|outro|outros)$/i.test(x.fonte) ? x.fonte : x.title }));
  const fin = await (async () => {
    let E = null; const cer = () => E || (E = F.entradaCerebro());
    const { plano, simula } = await import('./fin-cerebro.js');
    return respondeFin(q, { hoje: t, L, saldo: F.saldoInfo() ? F.saldoAtual() : null, get plano() { return plano(cer()); }, simula: (v) => simula(cer(), v), get base() { return cer().base; } });
  })();
  if (fin) return { texto: fin };
  // 3) ciclo
  const C = await import('./ciclo.js');
  const R = C.registrosCiclo();
  const cic = respondeCiclo(q, { hoje: t, ligado: C.cicloLigado(), inicios: C.iniciosCiclo(), dias: R.map((x) => ({ date: x.date, menstru: !!x.menstru, sintomas: x.sintomas || [], bem: !!x.bem })), prev: C.previsao(t), nomes: C.SINTOMAS });
  if (cic) return { texto: cic };
  return null;
}

async function lanca(l, t) {
  const F = await import('./financas.js');
  const finCat = l.finCat || F.inferCat(l.titulo);
  const it = savePersonal({ title: l.titulo, date: l.data, time: null, repeat: 'none', cat: l.tipo === 'in' ? 'receber' : 'pagar', fin: l.tipo, finCat, valor: l.valor, remind: 'none', done: true, origem: 'assistente' });
  if (!it) return { texto: 'Não consegui lançar agora. Tenta de novo?' };
  let mov = null;
  if (F.saldoInfo() && l.data <= t) { mov = `${it.id}|${l.data}`; F.registraMov(mov, l.tipo, l.valor, l.titulo); }
  const cat = (l.tipo === 'in' ? F.CAT_IN : F.CAT_OUT)[finCat]?.[0]?.replace(' (escrever)', '');
  const quando = l.data === t ? 'hoje' : l.data === addDays(t, -1) ? 'ontem' : `dia ${Number(l.data.slice(8))}/${l.data.slice(5, 7)}`;
  const tipoTxt = { estorno: 'Estorno lançado', reembolso: 'Reembolso lançado', cashback: 'Cashback lançado', pix: l.tipo === 'in' ? 'Pix recebido lançado' : 'Pix enviado lançado', entrada: 'Entrada lançada', gasto: 'Gasto lançado' }[l.especie] || 'Lançado';
  return {
    texto: `${tipoTxt} ✓\n**${l.titulo}**: ${l.tipo === 'in' ? '+' : '−'}${brl(l.valor)} · ${quando}${cat && cat !== l.titulo && !/^outro/i.test(cat) ? ` · ${cat}` : ''}${mov ? `\nSaldo agora: ${brl(F.saldoAtual())}` : ''}\n\nErrei? É só dizer "desfaz".`,
    desfaz: { pessoal: it.id, ...(mov ? { mov } : {}) },
  };
}
