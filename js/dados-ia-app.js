/* Liga o "dados-ia" (respostas com os dados da pessoa) ao app: junta o Financeiro e o Meu ciclo e lança pelo chat.
   Tudo acontece no aparelho: nenhum dado de saúde ou de dinheiro vai para a IA do servidor por aqui. */
import { personal, savePersonal } from './personal.js';
import { todayKey, addDays } from './utils.js';
import { lancamentoDe, respondeFin, respondeCiclo, periodo, brl } from './dados-ia.js';

const ehEmprestimo = (q) => /empr[eé]stim|parcela|financiament|consignad/i.test(q);
const meses = (de, ate) => { const out = []; let k = de.slice(0, 7); while (k <= ate.slice(0, 7) && out.length < 30) { out.push(k); const [y, m] = k.split('-').map(Number); k = m === 12 ? `${y + 1}-01` : `${y}-${String(m + 1).padStart(2, '0')}`; } return out; };

let falouPilula = 0, avisouPilula = 0; // acabou de falar da pílula do dia seguinte: "e faz mal?" continua o assunto
/** pílula do dia seguinte: anota ("tomei a diad ontem") ou responde cruzando com o que ela já anotou. Vem antes de tudo,
    para "tomei a pílula do dia seguinte" nunca virar a dose da pílula diária */
export async function respondeEmergencia(q) {
  const { entendePilula, respondePilula, falaDaPilula } = await import('./pilula-calc.js');
  if (!falaDaPilula(q) && !/pilula|pílula/i.test(q) && Date.now() - falouPilula > 5 * 60e3) return null;
  const t = todayKey(), C = await import('./ciclo.js');
  const a = entendePilula(q, t, { recente: Date.now() - falouPilula <= 5 * 60e3, diaria: !!C.pilulaComLembrete() });
  if (!a) return null;
  falouPilula = Date.now();
  const curto = Date.now() - avisouPilula < 10 * 60e3 && a.k !== 'anotar'; if (!curto) avisouPilula = Date.now();
  const lig = C.cicloLigado();
  if (a.k === 'anotar') {
    if (!lig) return { texto: `Para eu anotar e refazer as contas, ligue o Meu ciclo em Ajustes.\n\n${respondePilula({ k: 'geral' }, C.pilulasDela(t))}` };
    const id = C.anotaPilula(a.date, a.tipo), R = C.pilulasDela(t);
    if (!id) return { texto: `Essa já estava anotada ✓\n\n${respondePilula({ k: 'conta' }, R, { curto })}` };
    return { texto: `${respondePilula({ k: 'anotado', date: a.date }, R)}\n\nErrei? É só dizer "desfaz".`, desfaz: { pessoal: id }, anotou: true };
  }
  return { texto: respondePilula(a, C.pilulasDela(t), { chance: lig ? () => C.textoChance(t) : null, curto }) };
}

/** devolve { texto, desfaz? } quando é com os dados da pessoa; null quando não é */
export async function respondeComDados(q, { lancar = true } = {}) {
  const t = todayKey();
  // 1) lançar: "gastei 50 no mercado", "recebi pix de 150", "estorno de 30"
  const l = lancar && !ehEmprestimo(q) && lancamentoDe(q, t);
  if (l) return lanca(l, t);
  // 2) dinheiro
  const F = await import('./financas.js');
  const P = periodo(q, t);
  const de = [P.de, addDays(t, -31)].sort()[0], ate = [P.ate, addDays(t, 8)].sort()[1];
  const L = meses(de, ate).flatMap((mk) => F.resumo(mk).L).map((x) => ({ tipo: x.tipo, title: x.title, date: x.date, valor: x.valor, done: !!x.done, fixo: !!(x.item && x.item.repeat && x.item.repeat !== 'none'), rep: x.item?.repeat || '', fonte: x.fonte && !/^(conta|outro|outros)$/i.test(x.fonte) ? x.fonte : x.title }));
  const fin = await (async () => {
    let E = null; const cer = () => E || (E = F.entradaCerebro());
    const { plano, simula } = await import('./fin-cerebro.js');
    return respondeFin(q, { hoje: t, L, saldo: F.saldoInfo() ? F.saldoAtual() : null, get plano() { return plano(cer()); }, simula: (v) => simula(cer(), v), get base() { return cer().base; } });
  })();
  if (fin) return { texto: fin };
  // 3) ciclo
  const C = await import('./ciclo.js');
  const R = C.registrosCiclo();
  const cic = respondeCiclo(q, { hoje: t, ligado: C.cicloLigado(), inicios: C.iniciosCiclo(), dias: R.map((x) => ({ date: x.date, menstru: !!x.menstru, sintomas: x.sintomas || [], bem: !!x.bem })), prev: C.previsao(t), nomes: C.SINTOMAS, chance: () => C.textoChance(t) });
  if (cic) return { texto: cic };
  // 4) remédios
  const rem = await respondeRemedios(q, t);
  if (rem) return { texto: rem };
  return null;
}

/* ---------- remédios: "quais remédios eu tomo?", "já tomei hoje?", "que horas é a próxima dose?", "quando acaba?" ---------- */
const semAc = (x) => String(x || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
async function respondeRemedios(q, t) {
  const s = semAc(q);
  if (!/remedio|dose|comprimido|pilula|capsula|medicamento|\btomei\b|\btomo\b|tomar/.test(s)) return null;
  if (!/^\s*(quanto|quantos|quantas|qual|quais|quando|que hora|o que|oque|ja|eu ja|tenho|falta|me (diz|fala|mostra)|mostra)\b|\?\s*$/.test(s)) return null;
  const { remedios } = await import('./remedios.js');
  const C = await import('./remedios-calc.js');
  const L = remedios().filter((r) => !r.pausado);
  if (!L.length) return 'Você ainda não tem remédio anotado. Abra Meus remédios e toque em "Adicionar" que eu passo a acompanhar as doses.';
  const alvo = L.filter((r) => semAc(r.nome).split(/\s+/).some((w) => w.length > 3 && s.includes(w)));
  const R = alvo.length ? alvo : L;
  const agora = new Date(), hm = `${String(agora.getHours()).padStart(2, '0')}:${String(agora.getMinutes()).padStart(2, '0')}`;
  const ddm = (k) => `${Number(k.slice(8))}/${k.slice(5, 7)}`;
  if (/acaba|estoque|repor|comprar|sobr|quantos (comprimidos|tem)/.test(s)) {
    return R.map((r) => { const p = C.reposicao(r, t); return p ? `• ${r.nome}: dá para ${p.diasRestam} ${p.diasRestam === 1 ? 'dia' : 'dias'} (acaba por volta de ${ddm(p.acaba)})${p.repor ? '. Hora de comprar.' : ''}` : `• ${r.nome}: estoque não anotado`; }).join('\n');
  }
  if (/proxima|que hora|quando (tomo|devo|tenho)|falta tomar|ainda (tenho|falta)/.test(s)) {
    const prox = [];
    for (const r of R) { const d = [...C.dosesDoDia(r, t).filter((x) => !x.s && x.h >= hm).map((x) => ({ r, d: t, h: x.h })), ...C.dosesDoDia(r, addDays(t, 1)).map((x) => ({ r, d: addDays(t, 1), h: x.h }))][0]; if (d) prox.push(d); }
    if (!prox.length) return 'Não tem dose prevista para hoje nem amanhã.';
    prox.sort((a, b) => (a.d + a.h).localeCompare(b.d + b.h));
    return prox.map((x) => `• ${x.r.nome}: ${x.d === t ? 'hoje' : 'amanhã'} às ${x.h}`).join('\n');
  }
  if (/tomei|tomou|esqueci|pulei|como (to|estou|anda)|aderencia/.test(s) && !/quais|que remedios/.test(s)) {
    const linhas = R.map((r) => { const D = C.dosesDoDia(r, t); if (!D.length) return `• ${r.nome}: não tem dose hoje`; return `• ${r.nome}: ${D.map((x) => `${x.h} ${x.s === 'tomei' ? '✓ tomou' : x.s === 'pulei' ? 'pulou' : x.h <= hm ? 'não marcou' : 'ainda vai tomar'}`).join(', ')}`; });
    const a = R.length === 1 ? C.aderencia(R[0], t, 30, hm) : null;
    return `Hoje:\n${linhas.join('\n')}${a && a.pct != null ? `\n\nNos últimos 30 dias você tomou ${a.pct}% das doses.` : ''}`;
  }
  return `Seus remédios:\n${R.map((r) => `• ${r.nome}${r.dose ? ` (${r.dose})` : ''}: ${C.rotuloFreq(r)}, às ${C.horarios(r).join(', ')}`).join('\n')}`;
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
