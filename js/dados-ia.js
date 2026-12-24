/* O assistente responde com os DADOS da própria pessoa, aqui no aparelho (nada vai para a IA do servidor):
   - dinheiro: "quanto gastei este mês?", "quanto recebi em outubro?", "onde mais gastei?", "qual meu saldo?",
     "o que tenho pra pagar?", "o que pago primeiro?", "posso gastar 200?";
   - ciclo: "quantas vezes menstruei este ano / mês passado?", "quando vem a próxima?", "quando é meu período fértil?",
     "em que mês o período fértil veio mais vezes?", "quantas vezes tive cólica?", "quais sintomas mais tive?";
   - lançar pelo chat: "gastei 50 no mercado", "paguei 120 de luz ontem", "recebi um pix de 150 da Maria",
     "caiu o salário de 2000", "estorno de 30 da loja", "reembolso de 80", "fiz um pix de 40 pro João".
   Funções puras: recebem o texto e os dados já prontos, devolvem a resposta (ou null quando não é com elas). */

const sem = (s) => String(s || '').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '');
const MESES = ['janeiro', 'fevereiro', 'marco', 'abril', 'maio', 'junho', 'julho', 'agosto', 'setembro', 'outubro', 'novembro', 'dezembro'];
const MES3 = ['jan', 'fev', 'mar', 'abr', 'mai', 'jun', 'jul', 'ago', 'set', 'out', 'nov', 'dez'];
const dk = (d) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
const D = (k) => new Date(`${k}T12:00`);
export const somaDias = (k, n) => { const d = D(k); d.setDate(d.getDate() + n); return dk(d); };
const fimMes = (y, m) => dk(new Date(y, m, 0, 12)); // m = 1..12
export const brl = (v) => `R$ ${Number(v || 0).toLocaleString('pt-BR', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
const dm = (k) => `${Number(k.slice(8))} ${MES3[Number(k.slice(5, 7)) - 1]}`;
const lista = (a) => (a.length > 1 ? `${a.slice(0, -1).join(', ')} e ${a[a.length - 1]}` : a[0] || '');

/** "este mês", "mês passado", "este ano", "em outubro", "semana passada", "hoje", "últimos 30 dias" → { de, ate, nome } */
export function periodo(q, hoje, padrao = 'mes') {
  const s = sem(q), y = Number(hoje.slice(0, 4)), m = Number(hoje.slice(5, 7));
  const mesInteiro = (yy, mm, nome) => ({ de: `${yy}-${String(mm).padStart(2, '0')}-01`, ate: fimMes(yy, mm), nome });
  if (/\bhoje\b/.test(s)) return { de: hoje, ate: hoje, nome: 'hoje' };
  if (/\bontem\b/.test(s)) { const o = somaDias(hoje, -1); return { de: o, ate: o, nome: 'ontem' }; }
  let r = s.match(/ultim[oa]s?\s+(\d+)\s+(dias?|semanas?|mes(?:es)?)/);
  if (r) { const n = Number(r[1]), d = /dia/.test(r[2]) ? n : /semana/.test(r[2]) ? n * 7 : n * 30; return { de: somaDias(hoje, -(d - 1)), ate: hoje, nome: `nos últimos ${n} ${r[2]}` }; }
  if (/semana passada/.test(s)) { const w = D(hoje).getDay(), ini = somaDias(hoje, -w - 7); return { de: ini, ate: somaDias(ini, 6), nome: 'na semana passada' }; }
  if (/(essa|esta|nessa|nesta) semana/.test(s)) { const w = D(hoje).getDay(); return { de: somaDias(hoje, -w), ate: somaDias(hoje, 6 - w), nome: 'nesta semana' }; }
  if (/mes passado|ultimo mes|mes anterior/.test(s)) { const mm = m === 1 ? 12 : m - 1, yy = m === 1 ? y - 1 : y; return mesInteiro(yy, mm, 'no mês passado'); }
  for (let i = 0; i < 12; i++) if (new RegExp(`\\b${MESES[i]}\\b`).test(s)) { const yy = /ano passado/.test(s) || i + 1 > m ? y - 1 : y; return mesInteiro(yy, i + 1, `em ${MESES[i].replace('marco', 'março')}`); }
  if (/ano que vem|proximo ano|ano seguinte|no ano novo/.test(s)) return { de: `${y + 1}-01-01`, ate: `${y + 1}-12-31`, nome: `em ${y + 1}` };
  if (/mes que vem|proximo mes|mes seguinte/.test(s)) { const mm = m === 12 ? 1 : m + 1, yy = m === 12 ? y + 1 : y; return mesInteiro(yy, mm, 'no mês que vem'); }
  { const a = s.match(/\b(20\d\d)\b/); if (a && Number(a[1]) !== y) return { de: `${a[1]}-01-01`, ate: `${a[1]}-12-31`, nome: `em ${a[1]}` }; }
  if (/ano passado/.test(s)) return { de: `${y - 1}-01-01`, ate: `${y - 1}-12-31`, nome: `em ${y - 1}` };
  if (/(esse|este|neste|nesse|no) ano|\bano\b/.test(s)) return { de: `${y}-01-01`, ate: `${y}-12-31`, nome: 'este ano' };
  if (/(esse|este|neste|nesse|no) mes|\bmes\b/.test(s)) return mesInteiro(y, m, 'este mês');
  if (padrao === 'ano') return { de: `${y}-01-01`, ate: `${y}-12-31`, nome: 'este ano', padrao: true };
  return { ...mesInteiro(y, m, 'este mês'), padrao: true };
}

/* ---------- lançar pelo chat ---------- */
const VERBO_OUT = /\b(gastei|paguei|comprei|torrei|investi em|saiu|fiz (um |uma )?(pix|transferencia|ted)|mandei (um )?pix|transferi|enviei (um )?pix|pix (pra|para)|debitaram|cobraram)\b/;
const VERBO_IN = /\b(recebi|ganhei|caiu|entrou|me pagaram|me pagou|vendi|recebimento|estorn\w*|reembols\w*|devolveram|devolveu|devolucao|cashback)\b/;
const PERGUNTA = /^\s*(quanto|quantos|quantas|qual|quais|onde|quando|como|o que|oque|sera|posso|eu posso|tem como|por que|porque)\b|\?\s*$/;
/** "gastei 50 no mercado" → { tipo, valor, titulo, finCat?, pix, data, especie } | null */
export function lancamentoDe(q, hoje) {
  const s = sem(q).replace(/\s+/g, ' ').trim();
  if (PERGUNTA.test(s)) return null;
  const sai = VERBO_OUT.test(s), entra = VERBO_IN.test(s);
  if (!sai && !entra) return null;
  // valor: "R$ 50", "50 reais", "1.250,90", "50,5" (não confunde com "dia 5")
  const limpo = s.replace(/\bdia \d{1,2}\b/g, ' ').replace(/\d{1,2}\/\d{1,2}(\/\d{2,4})?/g, ' ');
  const mv = limpo.match(/r\$\s*(\d{1,3}(?:\.\d{3})*(?:,\d{1,2})?|\d+(?:[.,]\d{1,2})?)/) || limpo.match(/(\d{1,3}(?:\.\d{3})+(?:,\d{1,2})?|\d+(?:,\d{1,2})?|\d+\.\d{1,2})\s*(reais|real|conto|pila|r\$)?/);
  if (!mv) return null;
  let t = mv[1];
  t = /,\d{1,2}$/.test(t) ? t.replace(/\./g, '').replace(',', '.') : /\.\d{3}$/.test(t) ? t.replace(/\./g, '') : t;
  const valor = Math.round(Number(t) * 100) / 100;
  if (!(valor > 0) || valor > 1e7) return null;
  const pix = /\bpix\b/.test(s);
  const especie = /estorn/.test(s) ? 'estorno' : /reembols|devolv|devolucao/.test(s) ? 'reembolso' : /cashback/.test(s) ? 'cashback' : pix ? 'pix' : entra && !sai ? 'entrada' : 'gasto';
  const tipo = ['estorno', 'reembolso', 'cashback'].includes(especie) || (entra && !sai) ? 'in' : 'out';
  // quando
  let data = hoje;
  if (/\banteontem\b/.test(s)) data = somaDias(hoje, -2);
  else if (/\bontem\b/.test(s)) data = somaDias(hoje, -1);
  else { const d = s.match(/\bdia (\d{1,2})\b/); if (d) { let k = `${hoje.slice(0, 8)}${d[1].padStart(2, '0')}`; if (k > hoje) { const x = D(`${hoje.slice(0, 8)}01`); x.setMonth(x.getMonth() - 1); k = `${dk(x).slice(0, 8)}${d[1].padStart(2, '0')}`; } data = k; } }
  // o quê / de quem: o resto da frase depois de "no/na/com/de/pra…", sem o valor e as palavras de tempo
  const orig = String(q).replace(/\s+/g, ' ').trim();
  // (sem \b: no JavaScript ele não entende acento e cortaria "João")
  const B = '(?<![\\p{L}\\d])', E = '(?![\\p{L}\\d])';
  const resto = orig.replace(/r\$\s*[\d.,]+|[\d.,]+\s*(reais|real|conto|pila)(?![\p{L}])|(?<![\p{L}\d])\d+([.,]\d+)*(?![\p{L}\d])/giu, ' ')
    .replace(new RegExp(`${B}(hoje|ontem|anteontem|agora|dia|de manh[ãa]|à tarde|a tarde|à noite|a noite)${E}`, 'giu'), ' ')
    .replace(/\s+/g, ' ')
    // "pix de [40] pro João" → "pix pro João": o "de" que sobrou do valor sai
    .replace(new RegExp(`${B}(de|por)\\s+(?=(no|na|nos|nas|pro|pra|para|com|do|da|em|pelo|pela)\\s)`, 'giu'), '')
    .replace(new RegExp(`\\s(eu|um|uma|o|a|os|as|meu|minha|de|do|da|no|na|em|com|pra|para|pro|reais|real|via|pelo|pela|por)\\s*$`, 'iu'), '')
    .trim();
  let prep = '';
  const alvo = (() => {
    const m = resto.match(new RegExp(`${B}(no|na|nos|nas|em|com|de|do|da|pro|pra|para|pela|pelo)\\s+(.+)$`, 'iu'));
    let x = m ? m[2] : ''; prep = m ? m[1].toLowerCase() : '';
    x = x.replace(/^(?:um|uma|o|a)\s+/iu, '').replace(/^(?:pix|transfer[eê]ncia)\s+(?:de|do|da|pra|para|pro)\s+/iu, '').replace(/\s+(?:hoje|ontem|anteontem)$/iu, '').trim();
    if (!x) { const c = resto.match(/(?:comprei|paguei|gastei)\s+(?:um|uma|o|a)?\s*(.+)$/iu); x = c ? c[1].replace(/^(?:de|com|no|na)\s+/iu, '') : ''; prep = ''; }
    const pp = x.match(/^(de|do|da)\s+/iu); if (pp) { prep = pp[1].toLowerCase(); x = x.slice(pp[0].length); }
    return x.slice(0, 40).trim();
  })();
  const de = ['do', 'da'].includes(prep) ? prep : 'de';
  const cap = (x) => x.charAt(0).toUpperCase() + x.slice(1);
  const sa = sem(alvo);
  let titulo, finCat = null;
  if (/salario|holerite|pagamento do trabalho/.test(s)) { titulo = 'Salário'; finCat = 'salario'; }
  else if (especie === 'estorno') titulo = alvo ? `Estorno ${de} ${alvo}` : 'Estorno', finCat = 'reembolso';
  else if (especie === 'reembolso') titulo = alvo ? `Reembolso ${de} ${alvo}` : 'Reembolso', finCat = 'reembolso';
  else if (especie === 'cashback') titulo = 'Cashback', finCat = 'reembolso';
  else if (pix) { titulo = alvo ? `Pix ${tipo === 'in' ? 'de' : 'para'} ${cap(alvo)}` : tipo === 'in' ? 'Pix recebido' : 'Pix enviado'; if (tipo === 'in') finCat = 'pix'; }
  else titulo = alvo ? cap(alvo) : tipo === 'in' ? 'Entrada' : 'Gasto';
  if (!finCat && tipo === 'in') finCat = /venda|vendi/.test(s) ? 'venda' : /freela|servico|bico/.test(s) ? 'servico' : /presente/.test(s) ? 'presente' : /rendimento|juros/.test(s) ? 'rendimento' : 'outro';
  return { tipo, valor, titulo: titulo.slice(0, 60), finCat, pix, data, especie, alvo: sa };
}

/* ---------- perguntas de dinheiro ---------- */
const QFIN = /\b(gast\w*|despesa\w*|recebi|receb\w*|ganhei|ganho|entrou|entrad\w*|saldo|dinheiro|conta|contas|boleto\w*|pagar|paguei|pago|sobra\w*|economi\w*|lucro|renda|posso gastar|devo pagar|pagar primeiro|prioridade)\b/;
/**
 * respondeFin(q, { hoje, L, saldo, plano, simula, proximas })
 *  L: [{ tipo: 'in'|'out', title, date, valor, done, fonte }] de todos os meses que importam
 */
export function respondeFin(q, ctx) {
  const s = sem(q);
  const g = respondeGastar(s, ctx); if (g) return g;
  const pede = PERGUNTA.test(s) || /^(se |e se |me (diz|fala|mostra)|mostra|soma|junta)/.test(s) || /no total|ao todo/.test(s);
  if (!pede || !(QFIN.test(s) || /\bganhos?\b|\bfix[oa]s?\b|salario/.test(s))) return null;
  const { hoje } = ctx;
  // gastos fixos: "quais meus gastos fixos?", "quanto pago de fixo por mês?"
  if (/\bfix[oa]s?\b|todo mes|por mes|mensa(l|is)/.test(s) && !/ganh|receb|salario|entrad/.test(s)) {
    const mk = hoje.slice(0, 7), Fx = ctx.L.filter((x) => x.tipo === 'out' && x.fixo && x.date.startsWith(mk));
    if (!Fx.length) return 'Você não tem conta que se repete todo mês anotada. Para anotar, crie a conta no Financeiro e escolha "Repetir: todo mês".';
    const tot = Fx.reduce((t, x) => t + x.valor, 0);
    return `Seus gastos fixos deste mês somam ${brl(tot)}:\n${Fx.slice(0, 12).map((x) => `• ${x.title}: ${brl(x.valor)} · dia ${Number(x.date.slice(8))}${x.done ? ' (pago)' : ''}`).join('\n')}\n\nNo ano isso dá uns ${brl(tot * 12)}.`;
  }
  // projeção: "quanto vou ter ano que vem?", "se juntar todos os meus ganhos ano que vem", "quanto vai sobrar no mês que vem?"
  const Pj = periodo(q, hoje);
  if (Pj.ate > hoje && !Pj.padrao && /vou ter|vai ter|vou ganhar|vai entrar|vou receber|juntar|somar|soma|total|ao todo|sobra\w*|ganhos?|dinheiro|economiz|guardar/.test(s)) {
    const no2 = (x) => x.date >= (Pj.de < hoje ? hoje : Pj.de) && x.date <= Pj.ate;
    const E = ctx.L.filter((x) => x.tipo === 'in' && no2(x)), S = ctx.L.filter((x) => x.tipo === 'out' && no2(x));
    const te = E.reduce((t, x) => t + x.valor, 0), ts = S.reduce((t, x) => t + x.valor, 0);
    if (!E.length && !S.length) return `Não tem nada anotado ${Pj.nome} ainda. Anote seu salário e suas contas com "Repetir: todo mês" no Financeiro que eu faço a conta do ano inteiro.`;
    const por = {}; E.forEach((x) => { const k = x.fonte || x.title; por[k] = (por[k] || 0) + x.valor; });
    const fontes = Object.entries(por).sort((a, b) => b[1] - a[1]).slice(0, 4).map(([k, v]) => `• ${k}: ${brl(v)}`);
    const so = /ganh|receb|entrar|salario/.test(s) && !/sobra|ter\b|dinheiro/.test(s);
    const saldo = te - ts, base = ctx.saldo != null && Pj.de <= somaDias(hoje, 1) ? ctx.saldo : null;
    return `${cap1(Pj.nome)}, pelo que está anotado:\n• Vai entrar: ${brl(te)}\n• Vai sair em contas: ${brl(ts)}\n• ${saldo >= 0 ? 'Sobra' : 'Falta'}: ${brl(Math.abs(saldo))}${base != null ? ` (com o saldo de hoje, ${brl(base + saldo)})` : ''}${fontes.length ? `\n\n${so ? 'Seus ganhos' : 'De onde vem o dinheiro'}:\n${fontes.join('\n')}` : ''}\n\nSó conto o que está anotado: gasto do dia a dia que você ainda não lançou fica de fora.`;
  }
  // "o que pago primeiro?"
  if (/primeiro|prioridade|ordem|devo pagar|qual (conta )?pago/.test(s) && ctx.plano) {
    const p = ctx.plano; if (!p.passos.length) return 'Não tem conta para pagar até o próximo dinheiro cair. 🎉';
    const linhas = p.passos.slice(0, 5).map((x) => `• ${x.acao === 'segurar' ? `Segure ${x.c.title} (${brl(x.c.valor)}) até ${x.quando ? dm(x.quando) : 'o dinheiro cair'}${x.custo >= 0.5 ? `: atrasar custa ~${brl(x.custo)}` : ''}` : x.acao === 'depois' ? `${x.c.title}: depois que o dinheiro cair` : `${x.c.title} (${brl(x.c.valor)}): pague ${x.quando === hoje ? 'hoje' : `dia ${Number(x.quando.slice(8))}`}`}`);
    return `${p.resumo}\n\n${linhas.join('\n')}`;
  }
  // "qual meu saldo?" / "quanto tenho?"
  if (/saldo|quanto (eu )?tenho|quanto (tem|sobrou) na conta/.test(s)) {
    if (ctx.saldo == null) return 'Você ainda não me disse quanto tem na conta. No Financeiro, toque em "Saldo" e informe o valor de hoje: daí em diante eu acompanho cada gasto e entrada.';
    return `Seu saldo agora é ${brl(ctx.saldo)} (o que você informou mais o que entrou e saiu depois).`;
  }
  const P = periodo(q, hoje);
  const no = (x) => x.date >= P.de && x.date <= P.ate;
  // filtro por assunto: "com mercado", "no ifood", "de uber"
  const assunto = (() => {
    const m = s.match(/\b(?:com|no|na|nos|nas|em|de|do|da)\s+([a-z0-9 ]{3,30}?)(?:\s+(?:esse|este|nesse|neste|no|na|em|mes|ano|semana|hoje|ontem|ultim|passad)|\?|$)/);
    const a = m ? m[1].trim() : '';
    return /^(mes|ano|semana|dinheiro|gasto|gastos|conta|contas|hoje|ontem|outubro|novembro|dezembro|janeiro|fevereiro|marco|abril|maio|junho|julho|agosto|setembro|esse|este|quanto|pix|verdade)$/.test(a) ? '' : a;
  })();
  const bate = (x) => !assunto || sem(`${x.title} ${x.fonte || ''}`).includes(assunto) || sem(`${x.title} ${x.fonte || ''}`).includes(assunto.replace(/s$/, ''));
  // "o que tenho pra pagar?" / "quais contas vencem?"
  if (/(tenho|falta|faltam|vence\w*|vou ter).*(pagar|conta|boleto)|contas? (que )?(vence|pra pagar|a pagar)|quais contas/.test(s) && !/paguei|gastei/.test(s)) {
    const ate = P.padrao ? somaDias(hoje, 7) : P.ate, de = P.padrao ? somaDias(hoje, -30) : P.de;
    const A = ctx.L.filter((x) => x.tipo === 'out' && !x.done && x.date >= de && x.date <= ate).sort((a, b) => (a.date < b.date ? -1 : 1));
    if (!A.length) return `Nenhuma conta para pagar ${P.padrao ? 'nos próximos 7 dias' : P.nome}. 🎉`;
    const atr = A.filter((x) => x.date < hoje);
    return `${P.padrao ? 'Nos próximos 7 dias' : cap1(P.nome)} você tem ${A.length === 1 ? '1 conta' : `${A.length} contas`} (${brl(A.reduce((t, x) => t + x.valor, 0))}):\n${A.slice(0, 8).map((x) => `• ${x.title}: ${brl(x.valor)} · ${x.date < hoje ? `atrasada desde ${dm(x.date)}` : x.date === hoje ? 'hoje' : dm(x.date)}`).join('\n')}${atr.length ? `\n\n${atr.length === 1 ? 'Uma está atrasada' : `${atr.length} estão atrasadas`}: comece por ${atr.length === 1 ? 'ela' : 'elas'}.` : ''}`;
  }
  // "onde mais gastei?" / "com o que eu mais gasto?"
  if (/onde|com o que|em que|no que|mais gast|maior gasto|categoria/.test(s) && /gast|despesa/.test(s)) {
    const G = ctx.L.filter((x) => x.tipo === 'out' && x.done && no(x));
    if (!G.length) return `Não tem gasto pago anotado ${P.nome}.`;
    const por = {}; G.forEach((x) => { const k = x.fonte || x.title; por[k] = (por[k] || 0) + x.valor; });
    const top = Object.entries(por).sort((a, b) => b[1] - a[1]).slice(0, 5), tot = G.reduce((t, x) => t + x.valor, 0);
    return `${cap1(P.nome)} o que mais pesou foi:\n${top.map(([k, v]) => `• ${k}: ${brl(v)} (${Math.round((v / tot) * 100)}%)`).join('\n')}\n\nTotal gasto: ${brl(tot)}.`;
  }
  const alvoP = assunto || ((s.match(/\b(?:paguei|paga|pago|recebi|caiu)\s+(?:a |o |as |os )?(?:conta (?:de |da |do )?)?([a-z0-9 ]{3,30}?)\s*(?:\?|$|esse|este|desse|deste)/) || [])[1] || '').trim();
  if (alvoP && /\b(ja paguei|paguei|ta paga|esta paga|foi paga|ja recebi|recebi|caiu)\b/.test(s) && !/quanto/.test(s)) {
    const bateP = (x) => sem(`${x.title} ${x.fonte || ''}`).includes(alvoP.replace(/s$/, ''));
    const A = ctx.L.filter((x) => bateP(x) && x.date <= somaDias(hoje, 31)).sort((a, b) => (a.date < b.date ? -1 : 1));
    if (A.length) {
      const ab = A.filter((x) => !x.done && x.date <= somaDias(hoje, 31))[0], pg = [...A].reverse().find((x) => x.done);
      if (ab && (!pg || ab.date <= hoje || !pg)) return `${ab.title} (${brl(ab.valor)}) ainda não está ${ab.tipo === 'in' ? 'recebida' : 'paga'}: ${ab.date < hoje ? `venceu dia ${dm(ab.date)}` : ab.date === hoje ? 'vence hoje' : `vence dia ${dm(ab.date)}`}.${pg ? ` A anterior foi ${ab.tipo === 'in' ? 'recebida' : 'paga'} (${dm(pg.date)}).` : ''}`;
      if (pg) return `Sim: ${pg.title} (${brl(pg.valor)}) de ${dm(pg.date)} está marcada como ${pg.tipo === 'in' ? 'recebida' : 'paga'} ✓`;
    }
  }
  if (assunto && /quanto (eu )?(pago|e|custa|vem|da|fica|sai)\b|qual (o )?valor/.test(s) && !/gastei|paguei/.test(s)) {
    const A = ctx.L.filter((x) => bate(x)).sort((a, b) => (a.date < b.date ? -1 : 1));
    if (A.length) {
      const prox = A.find((x) => !x.done && x.date >= hoje), ult = [...A].reverse().find((x) => x.done) || A[A.length - 1];
      return `${ult.title}: ${brl((prox || ult).valor)}${(prox || ult).fixo ? ` ${{ daily: 'por dia', weekly: 'por semana', biweekly: 'a cada 2 semanas', monthly: 'por mês', yearly: 'por ano' }[(prox || ult).rep] || 'por mês'}` : ''}.${prox ? ` ${prox.tipo === 'in' ? 'A próxima entra' : 'A próxima vence'} dia ${dm(prox.date)}.` : ''}${ult.done && prox && ult.valor !== prox.valor ? ` A última foi ${brl(ult.valor)}.` : ''}`;
    }
  }
  const quer = /receb|ganh|entrou|entrad|renda|lucro/.test(s) && !/gast|despesa|paguei/.test(s) ? 'in' : /gast|despesa|paguei|pago|saiu|torrei/.test(s) ? 'out' : null;
  if (!quer) return null;
  const F = ctx.L.filter((x) => x.tipo === quer && no(x) && bate(x));
  const feito = F.filter((x) => x.done), falta = F.filter((x) => !x.done && x.date >= hoje);
  const tot = feito.reduce((t, x) => t + x.valor, 0), tf = falta.reduce((t, x) => t + x.valor, 0);
  const sobre = assunto ? ` com ${assunto}` : '';
  if (quer === 'out') {
    if (!feito.length) return `Não achei gasto${sobre} anotado ${P.nome}.${tf ? ` Ainda vai sair ${brl(tf)} em contas.` : ''}${assunto ? '' : ' Se você gastou e não anotou, me fala: "gastei 50 no mercado" que eu lanço.'}`;
    const por = {}; feito.forEach((x) => { const k = x.fonte || x.title; por[k] = (por[k] || 0) + x.valor; });
    const top = assunto ? [] : Object.entries(por).sort((a, b) => b[1] - a[1]).slice(0, 3);
    return `${cap1(P.nome)} você gastou ${brl(tot)}${sobre} (${feito.length} ${feito.length === 1 ? 'lançamento' : 'lançamentos'}).${top.length > 1 ? ` O que mais pesou: ${lista(top.map(([k, v]) => `${k} ${brl(v)}`))}.` : ''}${tf ? ` Ainda falta pagar ${brl(tf)}.` : ''}`;
  }
  if (!feito.length) return `Não entrou dinheiro${sobre} anotado ${P.nome}.${tf ? ` Ainda deve entrar ${brl(tf)}.` : ''}`;
  return `${cap1(P.nome)} entrou ${brl(tot)}${sobre} (${feito.length} ${feito.length === 1 ? 'entrada' : 'entradas'}).${tf ? ` Ainda deve entrar ${brl(tf)}.` : ''}`;
}
const cap1 = (x) => x.charAt(0).toUpperCase() + x.slice(1);

/* ---------- "posso gastar 350?" / "quero sair hoje e gastar 350" ----------
   Responde com sinceridade: quais contas ficariam sem dinheiro, quanto sobra por dia para comer e pegar
   condução até o próximo dinheiro cair, e até quanto dá para gastar sem atrasar nada. */
const QUER_GASTAR = /\b(posso|pode|da pra|daria pra|consigo|quero|queria|vou|to pensando em|tô pensando em|pensando em|se eu|e se eu|tenho como|rola)\b[^?\d]{0,40}?\b(gastar|comprar|torrar|sair|usar|pedir|ir)\b[^\d]{0,40}?(\d[\d.,]*)/;
function respondeGastar(s, ctx) {
  const m = s.match(QUER_GASTAR); if (!m || !ctx.simula) return null;
  if (/\b(paguei|gastei|comprei|pagar (a|o) (conta|boleto|luz|agua|aluguel|fatura))\b/.test(s)) return null;
  const v = Number(m[3].replace(/\.(?=\d{3}\b)/g, '').replace(',', '.')); if (!(v > 0)) return null;
  if (ctx.saldo == null && !(ctx.base > 0)) return `Para te dizer se dá para gastar ${brl(v)}, preciso saber quanto você tem hoje. No Financeiro, toque em "Saldo" e informe o valor: daí eu confiro todas as contas que vêm antes do próximo dinheiro cair.`;
  const r = ctx.simula(v); if (!r) return null;
  const a = r.antes, d = r.depois, ate = d.ate ? dm(d.ate) : 'o fim do mês', quem = d.proxIn ? ` (quando cai ${d.proxIn.title})` : '';
  const vd = a.janela ? a.viver / a.janela : 40;
  const conta = (p) => `${p.c.title} (${brl(p.c.valor)}, dia ${dm(p.c.date)})`;
  // até quanto dá sem apertar nada
  let lo = 0, hi = Math.max(0, Math.floor(ctx.base || 0));
  while (lo < hi) { const mid = Math.ceil((lo + hi) / 2); if (ctx.simula(mid)?.veredito === 'pode') lo = mid; else hi = mid - 1; }
  const seguro = lo >= 10 ? Math.floor(lo / 10) * 10 : 0;
  const dica = seguro && seguro < v ? `\n\nSe gastar até ${brl(seguro)}, nada fica sem pagar.` : '';
  if (r.veredito === 'pode') return `Pode sim 💚 Gastando ${brl(v)} hoje, todas as contas até ${ate} continuam pagas e ainda sobram ${brl(d.porDia)} por dia para comida, passagem e o resto até o dinheiro cair${quem}.`;
  const apertar = r.novas.filter((p) => p.acao === 'apertar'), segurar = r.novas.filter((p) => p.acao === 'segurar');
  const linhas = [];
  if (r.graves?.length) linhas.push(...r.graves.map((p) => `• ${conta(p)} ficaria sem dinheiro${p.custo >= 1 ? ` (atrasar custa ~${brl(p.custo)})` : ''}`));
  segurar.filter((p) => !r.graves?.includes(p)).forEach((p) => linhas.push(`• ${conta(p)} teria que esperar até ${ate}`));
  apertar.forEach((p) => linhas.push(`• Para pagar ${p.c.title} em dia, o dinheiro do dia a dia encolhe`));
  linhas.push(`• Sobrariam ${brl(d.porDia)} por dia até ${ate} para comer e pegar condução${vd ? ` (o seu normal é uns ${brl(vd)})` : ''}`);
  if (v > (ctx.base || 0)) return `Sinceramente: não dá. ${brl(v)} é mais do que você tem hoje (${brl(ctx.base || 0)}).${dica}`;
  if (r.veredito === 'aperta') return `Dá, mas vai apertar:\n${linhas.join('\n')}${dica}`;
  return `Sinceramente: melhor não gastar ${brl(v)} hoje. Se gastar:\n${linhas.join('\n')}${dica}`;
}

/* ---------- perguntas do ciclo ---------- */
const QCIC = /\b(engravid\w*|gravid\w*|menstru\w*|regra|desceu|desce|ciclo|fertil|ovul\w*|(?:estou|to|tô|ta|esta) atrasad\w*|sintoma\w*|colica\w*|tpm|escape\w*|sangr\w*|fluxo)\b/;
/**
 * respondeCiclo(q, { hoje, ligado, inicios: ['YYYY-MM-DD'], dias: [{date, menstru, sintomas, bem}], prev, nomes: { colica: 'Cólica', … } })
 */
export function respondeCiclo(q, ctx) {
  const s = sem(q);
  if (!QCIC.test(s) || !(PERGUNTA.test(s) || /^(me (diz|fala|mostra)|mostra)/.test(s))) return null;
  if (!ctx.ligado) return 'O Meu ciclo está desligado na sua conta. Se quiser acompanhar, ligue em Ajustes → Meu ciclo.';
  const { hoje, inicios: I, prev: p } = ctx;
  const nada = 'Ainda não tem menstruação anotada. Em Meu ciclo, toque em "Menstruação" e marque os dias: daí eu já consigo responder.';
  // "qual a chance de eu engravidar?", "posso estar grávida?"
  if (/engravid|gravid/.test(s)) return ctx.chance && /chance|risco|probabilidade|porcent|posso|sera|estou|to |engravid/.test(s) ? ctx.chance() : null;
  // sintomas: "quantas vezes tive cólica?", "quais sintomas mais tive?"
  if (/sintoma|colica|dor|tpm|enjoo|corrimento|humor|ansios|trist|incha|acne|cansac|coceira|escape/.test(s) && !/fertil|ovul|proxima|quando (vem|desce)/.test(s)) {
    const P = periodo(q, hoje, 'mes'), D2 = ctx.dias.filter((x) => x.date >= P.de && x.date <= P.ate);
    const nomes = ctx.nomes || {};
    const alvo = Object.entries(nomes).find(([k, l]) => s.includes(sem(l).split(' /')[0]) || (k === 'cabeca' && /dor de cabeca/.test(s)) || (k === 'colica' && /colica/.test(s)));
    if (alvo && /quant|vezes|dias/.test(s)) {
      const dias = [...new Set(D2.filter((x) => (x.sintomas || []).includes(alvo[0])).map((x) => x.date))].sort();
      return dias.length ? `${cap1(P.nome)} você anotou ${alvo[1].toLowerCase()} em ${dias.length} ${dias.length === 1 ? 'dia' : 'dias'}: ${lista(dias.slice(-8).map(dm))}.` : `Você não anotou ${alvo[1].toLowerCase()} ${P.nome}.`;
    }
    if (/sem sintoma|bem|tranquil/.test(s)) { const n = new Set(D2.filter((x) => x.bem).map((x) => x.date)).size; return `${cap1(P.nome)} você marcou "estou bem, sem sintomas" em ${n} ${n === 1 ? 'dia' : 'dias'}.`; }
    const cont = {}; D2.forEach((x) => (x.sintomas || []).filter((k) => !/^fluxo/.test(k)).forEach((k) => { cont[k] = cont[k] || new Set(); cont[k].add(x.date); }));
    const top = Object.entries(cont).map(([k, v]) => [nomes[k] || k, v.size]).sort((a, b) => b[1] - a[1]).slice(0, 5);
    if (!top.length) return `Não tem sintoma anotado ${P.nome}. Para anotar, abra Meu ciclo → Sintomas (não precisa estar menstruada).`;
    return `${cap1(P.nome)} os sintomas que mais apareceram:\n${top.map(([n, c]) => `• ${n}: ${c} ${c === 1 ? 'dia' : 'dias'}`).join('\n')}`;
  }
  // período fértil: "quando veio mais vezes?" / "em que mês" / "quando é?"
  if (/fertil|ovul/.test(s)) {
    if (p.semMenstruar) return 'Com o seu método, não existe período fértil para prever pelo calendário.';
    if (/mais vezes|mais frequente|mais caiu|mais veio|qual mes|que mes|em que mes|historico|costuma/.test(s)) {
      if (I.length < 3) return 'Preciso de pelo menos 3 menstruações anotadas para te dizer como o período fértil costuma cair.';
      const meses = {}, diasOv = [];
      for (let i = 1; i < I.length; i++) {
        const c = Math.round((D(I[i]) - D(I[i - 1])) / 864e5); if (c < 21 || c > 45) continue;
        const ov = somaDias(I[i], -14); diasOv.push(Number(ov.slice(8)));
        const k = ov.slice(0, 7); meses[k] = (meses[k] || 0) + 1;
      }
      if (!diasOv.length) return 'Seus ciclos anotados estão muito curtos ou longos para estimar o período fértil pelo calendário.';
      const top = Object.entries(meses).sort((a, b) => b[1] - a[1] || (a[0] < b[0] ? 1 : -1)), max = top[0][1];
      const melhores = top.filter((x) => x[1] === max).map(([k]) => `${MESES[Number(k.slice(5)) - 1].replace('marco', 'março')}${k.slice(0, 4) !== hoje.slice(0, 4) ? ` de ${k.slice(0, 4)}` : ''}`);
      const o = diasOv.sort((a, b) => a - b), med = o[o.length >> 1];
      return `${max > 1 ? `O período fértil (estimado) caiu mais vezes em ${lista(melhores)}: ${max} vezes.` : `Em ${diasOv.length} ciclos medidos, o período fértil (estimado) caiu uma vez em cada mês.`} A ovulação costuma ficar perto do dia ${med} do mês, então o fértil vai mais ou menos do dia ${Math.max(1, med - 5)} ao ${Math.min(31, med + 1)}. É estimativa pelo calendário, não serve para evitar gravidez.`;
    }
    if (p.semDados) return nada;
    if (p.pilula) return `Você tomou a pílula do dia seguinte em ${dm(p.pilula)}, e ela pode ter adiado a ovulação. Neste ciclo não dá para prever o período fértil: use proteção até a menstruação descer.`;
    if (!p.fertilDe) return 'Seus ciclos estão curtos (menos de 21 dias), então não dá para prever o período fértil pelo calendário com segurança.';
    if (hoje >= p.fertilDe && hoje <= p.fertilAte) return `Você está no período fértil agora (até ${dm(p.fertilAte)}). Ovulação provável: ${dm(p.ovul)}.`;
    return `${hoje > p.fertilAte ? 'O último período fértil foi' : 'Seu próximo período fértil deve ser'} de ${dm(p.fertilDe)} a ${dm(p.fertilAte)}, com ovulação provável em ${dm(p.ovul)}. É estimativa pelo calendário.`;
  }
  // "quantas vezes menstruei este ano / mês passado?"
  if (/quant|vezes/.test(s) && /menstru|regra|desceu|sangr/.test(s) && !/dias? (durou|dura)/.test(s)) {
    if (!I.length) return nada;
    const P = periodo(q, hoje, 'ano'), X = I.filter((k) => k >= P.de && k <= P.ate);
    if (!X.length) return `Não tem menstruação anotada ${P.nome}.`;
    return `${cap1(P.nome)} você menstruou ${X.length} ${X.length === 1 ? 'vez' : 'vezes'}: ${lista(X.map(dm))}.${X.length >= 2 && X.some((k, i) => i && Math.round((D(k) - D(X[i - 1])) / 864e5) < 21) ? ' Teve vez com menos de 21 dias de intervalo: se repetir, vale comentar com o ginecologista.' : ''}`;
  }
  if (p.semMenstruar && /proxima|quando (vem|vou|desce)|atrasad/.test(s)) return 'Com o seu método, não menstruar é esperado, então não tem "próxima" nem atraso para prever. Se sangrar, anote em Meu ciclo.';
  if (/ultima|quando foi|passada/.test(s) && /menstru|regra|desceu/.test(s)) {
    if (!I.length) return nada;
    const u = I[I.length - 1], dur = ctx.dias.filter((x) => x.menstru && x.date >= u && x.date <= somaDias(u, 14)).length;
    return `Sua última menstruação começou em ${dm(u)}${dur ? ` e durou ${dur} ${dur === 1 ? 'dia' : 'dias'}` : ''}.`;
  }
  // "quando vai parar?" / "quantos dias dura minha menstruação?"
  if (/(vai |quando )(parar|acabar|terminar)|para de descer|quanto(s dias)? (dura|ainda)|dura (a |minha )?menstru/.test(s) && /menstru|regra|descer|sangr|parar|acabar|terminar/.test(s)) {
    if (p.semDados) return nada;
    const fx = p.estat && p.estat.durMin && p.estat.durMax && p.estat.durMin !== p.estat.durMax ? ` (entre ${p.estat.durMin} e ${p.estat.durMax} dias nos últimos meses)` : '';
    if (p.aberto && p.fimPrev) return `Pelo seu histórico, sua menstruação dura ${p.dur} dias${fx}. Essa começou em ${dm(p.aberto.ini)}, então deve parar por volta de ${dm(p.fimPrev)}. Quando parar, toque em "Hoje foi o último dia" no Meu ciclo: assim a conta fica cada vez mais certa.`;
    return `Sua menstruação costuma durar ${p.dur} dias${fx}. A próxima deve vir em ${dm(p.prox)} e parar por volta de ${dm(somaDias(p.prox, p.dur - 1))}.`;
  }
  if (/atrasad/.test(s)) { if (p.semDados) return nada; return p.atraso ? `Pela previsão, sim: ${p.atraso} ${p.atraso === 1 ? 'dia' : 'dias'} de atraso (era para ${dm(p.prox)}).${p.atraso >= 5 ? ' Se teve relação sem proteção, um teste de farmácia tira a dúvida.' : ''}` : `Não. A próxima está prevista para ${dm(p.prox)}.`; }
  if (/proxima|quando (vem|vou|desce|ela vem)|vai descer|vai vir/.test(s)) {
    if (p.semDados) return nada;
    if (p.pausa) return `Com a sua cartela, a menstruação vem na pausa: ${dm(p.prox)}.`;
    if (p.pilula) return `Por causa da pílula do dia seguinte de ${dm(p.pilula)}, a próxima menstruação pode vir entre ${dm(p.proxDe)} e ${dm(p.proxAte)}. Se não descer até lá, faça um teste.`;
    const n = Math.round((D(p.prox) - D(hoje)) / 864e5);
    return `A próxima menstruação está prevista para ${dm(p.prox)} (${n > 1 ? `daqui a ${n} dias` : n === 1 ? 'amanhã' : n === 0 ? 'hoje' : `${-n} dias atrás`}).${p.proxDe && p.confianca && p.confianca !== 'alta' && p.confianca !== 'estimativa' ? ` Como seus ciclos variam, pode vir entre ${dm(p.proxDe)} e ${dm(p.proxAte)}.` : p.confianca === 'alta' ? ' Seus ciclos são regulares: a previsão costuma acertar.' : ''}`;
  }
  if (/ciclo|dura|durou|tamanho/.test(s) && /\b(meu|minha|meus|minhas|eu)\b/.test(s)) { if (p.semDados) return nada; return `Seu ciclo tem em média ${p.media} dias${p.ciclosMedidos ? ` (medi ${p.ciclosMedidos})` : ' (estimado: anote mais meses para ficar exato)'} e a menstruação dura cerca de ${p.dur} dias.${p.irregular ? ' Ele varia bastante, então as previsões ficam menos precisas.' : ''}`; }
  return null;
}
