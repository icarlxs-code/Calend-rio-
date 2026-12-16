/* "Mas eu já paguei", "já paguei a parcela da moto", "recebi": marca como paga (ou recebida) a conta certa.
   Sem nome na frase, usa a conta que o assistente acabou de mostrar. Sempre com "desfaz". */
const sem = (s) => String(s || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[?!.,;:]+/g, ' ').replace(/\s+/g, ' ').trim();
const MES3 = ['jan', 'fev', 'mar', 'abr', 'mai', 'jun', 'jul', 'ago', 'set', 'out', 'nov', 'dez'];
const dm = (k) => `${Number(k.slice(8, 10))} ${MES3[Number(k.slice(5, 7)) - 1]}`;
const brl = (v) => `R$ ${Number(v || 0).toLocaleString('pt-BR', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;

/** → { tipo: 'out'|'in', alvo: 'parcela da moto' | '', tudo } | null */
export function entende(q) {
  if (/\?\s*$/.test(String(q || '')) || /^\s*(sera|será|sera que|será que|eu ja paguei\?)/i.test(q)) return null; // pergunta: quem responde é o dados-ia
  const t = sem(q);
  const m = t.match(/^(?:mas |mais |so que |e |ah |ue |oxe )?(?:eu )?(?:ja |tambem )?(paguei|pagei|quitei|paguei ja|ja paguei|recebi|ja recebi|caiu|ja caiu|(?:ta|esta|ja ta|ja esta|ja foi|foi) (?:paga|pago|quitada|quitado|recebida|recebido))\b(.*)$/);
  if (!m) return null;
  let resto = m[2].trim().replace(/^(sim|ja|isso|viu|ta|tá|cara|mano|amiga?o?)\b\s*/, '');
  if (/\d/.test(resto) && !/^(a|o|as|os) /.test(resto) && /\b(reais|r\$|no|na|de|em)\b/.test(resto)) return null; // "paguei 50 no mercado" é lançamento, não marcação
  const tudo = /\b(tudo|todas?|todos?)\b/.test(resto);
  resto = resto.replace(/^(a |o |as |os |essa |esse |essas |esses |ela|ele|elas|eles|isso|tudo|todas?|todos?)\s*/, '').replace(/^(conta|boleto|parcela)s? (de |da |do )?/, (x) => x).replace(/\b(ontem|hoje|anteontem|ja|sim)\b/g, '').trim();
  const tipo = /recebi|caiu|recebid/.test(m[1]) ? 'in' : 'out';
  return { tipo, alvo: resto.length >= 3 ? resto : '', tudo };
}

/** escolhe as ocorrências em aberto (dos últimos 3 meses até o mês que vem) que a pessoa quis dizer */
export function escolhe(jp, abertas, textoAnterior = '') {
  const A = abertas.filter((x) => x.tipo === jp.tipo);
  if (jp.alvo) {
    const w = sem(jp.alvo).split(' ').filter((x) => x.length >= 3);
    const ok = A.filter((x) => w.every((p) => sem(x.title).includes(p.replace(/s$/, ''))));
    return ok.length ? ok.slice(0, jp.tudo ? 20 : 1) : A.filter((x) => w.some((p) => sem(x.title).includes(p))).slice(0, 1);
  }
  const ant = sem(textoAnterior);
  const vistos = new Set();
  const citadas = A.filter((x) => ant.includes(sem(x.title))).sort((a, b) => (a.date < b.date ? -1 : 1)).filter((x) => (vistos.has(x.title) ? false : vistos.add(x.title)));
  if (jp.tudo) return citadas;
  // a mais antiga em aberto entre as citadas (é a que o assistente disse para começar)
  if (citadas.length > 1) return { qual: citadas };
  return citadas;
}

export async function executa(jp, textoAnterior) {
  const F = await import('./financas.js');
  const { todayKey, addDays } = await import('./utils.js');
  const { toggleDone } = await import('./personal.js');
  const t = todayKey(), meses = [];
  for (let i = -3; i <= 1; i++) { const d = new Date(`${t.slice(0, 7)}-15T12:00`); d.setMonth(d.getMonth() + i); meses.push(`${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}`); }
  const abertas = meses.flatMap((mk) => F.resumo(mk).L).filter((x) => !x.done && x.item && !x.empresa && !x.renda && x.date <= addDays(t, 40));
  const E0 = escolhe(jp, abertas, textoAnterior);
  if (E0.qual) return { texto: `Qual delas você ${jp.tipo === 'in' ? 'recebeu' : 'pagou'}?\n${E0.qual.map((x) => `• ${x.title}: ${brl(x.valor)} · ${dm(x.date)}`).join('\n')}\n\nDiga, por exemplo: "já paguei ${E0.qual[0].title.toLowerCase()}" (ou "paguei todas").` };
  const E = E0;
  const nome = jp.tipo === 'in' ? 'recebida' : 'paga';
  if (!E.length) {
    const A = abertas.filter((x) => x.tipo === jp.tipo).sort((a, b) => (a.date < b.date ? -1 : 1)).slice(0, 5);
    if (!A.length) return { texto: `Não achei nenhuma ${jp.tipo === 'in' ? 'entrada esperando' : 'conta em aberto'}${jp.alvo ? ` com "${jp.alvo}"` : ''}. Está tudo em dia ✓` };
    return { texto: `Qual ${jp.tipo === 'in' ? 'entrada você recebeu' : 'conta você pagou'}? Em aberto:\n${A.map((x) => `• ${x.title}: ${brl(x.valor)} · ${dm(x.date)}`).join('\n')}\n\nÉ só dizer, por exemplo: "já paguei ${A[0].title.toLowerCase()}".` };
  }
  const undo = [];
  for (const x of E) { toggleDone(x.item, x.date); undo.push({ id: x.item.id, date: x.date }); }
  return { texto: `Pronto: marquei como ${nome} ✓\n${E.map((x) => `• ${x.title}: ${brl(x.valor)} · ${dm(x.date)}`).join('\n')}\n\nErrei? É só dizer "desfaz".`, undo };
}
