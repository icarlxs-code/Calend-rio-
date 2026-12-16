/* Antes de qualquer "Quer que eu crie?": o assistente vê se a pessoa só quer ABRIR uma tela
   ("quero ver minha retrospectiva") ou PERGUNTAR algo do que já anotou ("quanto foi o ingresso do cinema?").
   Nesses casos ele responde ou abre a tela; nunca cria nada. Tudo no aparelho, sem IA. */
const sem = (s) => String(s || '').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[?!.,;:]+/g, ' ').replace(/\s+/g, ' ').trim();

// verbos de criar/mudar: com eles é pedido, não pergunta nem "abrir tela"
const PEDE = /\b(marca|marque|marcar|agenda|agende|agendar|anota|anote|anotar|cria|crie|criar|adiciona|adicione|me lembra|me lembre|lembre-me|me avisa|me avise|coloca|coloque|salva|salve|cadastra|registra|muda|mude|move|mova|remarca|apaga|apague|exclui|exclua|cancela|cancele|desmarca|desmarque)\b/;
const ABRIR = /\b(ver|veja|vejo|rever|abre|abrir|abra|mostra|mostrar|mostre|me leva|leva pra|leva para|entra|entrar|acessa|acessar|cade|onde fica|onde ta|onde esta)\b/;
// dia, hora ou companhia: é plano para marcar ("quero ir ao cinema com os amigos sexta"), não tela
const PLANO = /\d|\b(hoje|amanha|depois de amanha|segunda|terca|quarta|quinta|sexta|sabado|domingo|semana que vem|mes que vem|de manha|a tarde|a noite|meio dia|com (o|a|os|as|meu|minha|meus|minhas)\b|ir (ao|no|na|pro|pra)\b|tomar)\b/;

const TELAS = [
  ['retro', /\b(retrospectiva|retro|meu ano|resumo do ano|meu 202\d)\b/, 'Abrindo sua retrospectiva.'],
  ['ranking', /\b(ranking|placar|classificacao)\b/, 'Abrindo o ranking.'],
  ['amigos', /\b(amigos?|amizades?)\b/, 'Abrindo seus amigos.'],
  ['conquistas', /\b(conquistas?|emblemas?|trofeus?|medalhas?|triunfos?)\b/, 'Abrindo suas conquistas.'],
  ['perfil', /\b(meu perfil|perfil|minha foto|meu nivel|nivel)\b/, 'Abrindo seu perfil.'],
  ['remedios', /\b(remedios?|medicamentos?)\b/, 'Abrindo seus remédios.'],
  ['ritmo', /\b(ritmos?)\b/, 'Abrindo seus ritmos.'],
  ['atrasados', /\b(atrasad[oa]s?)\b/, 'Abrindo o que ficou para trás.'],
];

/** "quero ver minha retrospectiva", "abre o ranking", "cadê meus amigos" → { ir, texto } */
export function telaPedida(q) {
  const t = sem(q);
  if (!t || t.length > 90 || PEDE.test(t) || PLANO.test(t.replace(/\b20\d\d\b/g, ""))) return null;
  for (const [ir, re, texto] of TELAS) {
    if (!re.test(t)) continue;
    // a palavra da tela sozinha ("retrospectiva") ou com verbo de abrir/ver
    if (ABRIR.test(t) || t.split(' ').length <= 3) return { ir, texto };
  }
  return null;
}

const PERG_VALOR = /\b(quanto|qto|qnto)\b.*\b(foi|custou|custa|paguei|pago|gastei|gasto|deu|saiu|era|e|ficou|vale|valor|preco)\b|\b(qual|quanto)\b.*\b(valor|preco)\b|\bvalor d[oa]s?\b|\bpreco d[oa]s?\b/;
const VAZIAS = new Set('quanto qto qnto foi custou custa paguei pago gastei gasto deu saiu era e ficou vale valor preco qual que o a os as do da dos das de no na nos nas pro pra para por um uma meu minha meus minhas eu comprei compramos comprou ultimo ultima esse essa aquele aquela isso ontem hoje semana mes passado passada com em ao'.split(' '));
const SINONIMOS = { ingresso: ['cinema', 'filme', 'ingresso', 'sessao'], cinema: ['cinema', 'filme', 'ingresso', 'sessao'], filme: ['cinema', 'filme', 'ingresso'] };
const brl = (n) => Number(n).toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
const dataBr = (k) => (k ? `${+k.slice(8, 10)}/${k.slice(5, 7)}` : '');

/** valor que a pessoa anotou num item (campo Valor, ou o do ingresso) */
export function valorDoItem(it) {
  const v = Number(it?.valor ?? it?.ingresso?.valor ?? it?.ingresso?.preco ?? it?.preco);
  return v > 0 ? v : 0;
}

/** "quanto foi o ingresso do cinema?" → resposta em texto, procurando nos itens anotados. null = não é essa pergunta */
export function respondeValor(q, itens = [], { hoje = '' } = {}) {
  const t = sem(q);
  if (!t || PEDE.test(t) || !PERG_VALOR.test(t)) return null;
  const chaves = t.split(' ').filter((w) => w.length > 2 && !VAZIAS.has(w));
  if (!chaves.length) return null;
  const busca = new Set(chaves.flatMap((w) => SINONIMOS[w] || [w]));
  const texto = (it) => sem([it.title, it.text, it.titulo, it.cat, it.local, it.ingresso?.filme, it.ingresso?.local, it.ingresso && 'cinema ingresso filme'].filter(Boolean).join(' '));
  const achados = itens
    .filter((it) => { const s = texto(it); return [...busca].some((w) => s.includes(w)); })
    .sort((a, b) => String(b.date || '').localeCompare(String(a.date || '')));
  if (!achados.length) return { texto: `Não achei nada anotado sobre “${chaves.join(' ')}”. Se quiser, anote com o valor que eu guardo para a próxima.` };
  const comValor = achados.filter((it) => valorDoItem(it) > 0);
  const nome = (it) => it.ingresso?.filme || it.title || it.text || 'Item';
  if (!comValor.length) {
    const it = achados[0];
    return { texto: `Achei **${nome(it)}**${it.date ? ` (${dataBr(it.date)})` : ''}, mas não tem valor anotado nele. Abra o item e preencha “Valor” para eu saber da próxima vez.`, ir: 'lembrete', id: it.id, date: it.date };
  }
  const [p, ...resto] = comValor;
  const qtd = Number(p.ingresso?.qtd) > 1 ? ` (${p.ingresso.qtd} ingressos)` : '';
  let txt = `**${nome(p)}**${p.date ? ` em ${dataBr(p.date)}${p.date === hoje ? ', hoje' : ''}` : ''}: **${brl(valorDoItem(p))}**${qtd}.`;
  if (resto.length) txt += `\n\nAntes disso: ${resto.slice(0, 3).map((it) => `${nome(it)}${it.date ? ` (${dataBr(it.date)})` : ''}: ${brl(valorDoItem(it))}`).join('; ')}.`;
  return { texto: txt, ir: 'lembrete', id: p.id, date: p.date };
}
