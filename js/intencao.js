/* O que a pessoa quer com a mensagem: PERGUNTAR (consultar a agenda) ou PEDIR (marcar, anotar, mudar).
   Pergunta nunca vira cartão de "Quer que eu crie?": o assistente só responde. */
const sem = (s) => String(s || '').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/\s+/g, ' ').trim();

// verbos de pedido: com eles é pedido, mesmo que venha com "?" ("pode marcar dentista quinta?")
const PEDE = /\b(marca|marque|marcar|agenda|agende|agendar|anota|anote|anotar|cria|crie|criar|coloca|coloque|colocar|poe|ponha|por na|adiciona|adicione|adicionar|salva|salve|salvar|guarda|guarde|guardar|lembra(-me)? de|me lembra|me lembre|me avisa|me avise|lembrete|cadastra|registra|muda|mude|mudar|move|mova|mover|remarca|remarque|troca|troque|apaga|apague|apagar|exclui|exclua|cancela|cancele|desmarca|desmarque|tira|tire)\b/;
// jeitos de perguntar
const PERGUNTA = /^(de onde|da onde|por que|porque|pq|por qual|como assim|cade|explica|voce sabe|sabe me dizer|tenho|tem|eu tenho|quais|qual|que|o que|oque|quando|quanto|quantos|quantas|onde|como|sera que|existe|ha|to livre|estou livre|eu to|ja tenho|ja marquei|ja agendei|me fala|me diz|mostra|lista|ve se|veja se)\b/;

/** a mensagem é só uma consulta (sem pedido de criar, mudar ou apagar)? */
export function ehConsulta(q) {
  const t = sem(q);
  if (!t || PEDE.test(t)) return false;
  return /\?\s*$/.test(t) || PERGUNTA.test(t);
}

/** o item que a IA quer criar já está na agenda (mesmo título no mesmo dia)? */
export function jaTem(acao, existentes = []) {
  const tit = sem(acao?.titulo || acao?.texto || acao?.title);
  const dia = (Array.isArray(acao?.datas) && acao.datas[0]) || acao?.data || acao?.date || null;
  if (!tit) return false;
  const chave = (x) => sem(x).replace(/[^a-z0-9 ]/g, '').split(' ').filter((w) => w.length > 2);
  const A = chave(tit);
  if (!A.length) return false;
  return existentes.some((e) => {
    if (dia && e.date && e.date !== dia) return false;
    const B = chave(e.title || e.text);
    return B.length && A.some((w) => B.some((v) => v.startsWith(w) || w.startsWith(v)));
  });
}

/** tira da resposta os recados internos que a IA às vezes copia do histórico */
export const limpaResposta = (t) => String(t || '')
  .replace(/\s*\((?:a[cç][oõ]es|a pessoa)[^)]*\)\.?/gi, '')
  .replace(/\s*\[(?:sistema|a[cç][oõ]es)[^\]]*\]/gi, '')
  .trim();

/** vale perguntar "Onde eu guardo isso?"? Só quando a frase parece algo para anotar: pedido, data/hora
   ou uma tarefa no infinitivo ("comprar pão"). Conversa ("mas eu já paguei", "ok", "obrigado", "não") nunca. */
export function valeGuardar(q) {
  const t = sem(q).replace(/[?!.,;:]+/g, ' ').trim();
  if (!t) return false;
  if (/^(mas|mais|so que|e |ah|ahh|nao|n|sim|s|ok|okay|beleza|blz|ta|tá|certo|entendi|isso|obrigad|valeu|vlw|kk|haha|rs|eu ja|ja |eu nao|eu acho|acho que|pois|entao|tipo|nossa|serio|que isso|como assim|errado|ta errado)\b/.test(t)) return false;
  if (PEDE.test(t)) return true;
  if (/\b(hoje|amanha|segunda|terca|quarta|quinta|sexta|sabado|domingo|semana que vem|mes que vem|dia \d|\d{1,2}h|\d{1,2}:\d\d|as \d|de manha|a tarde|a noite)\b/.test(t)) return true;
  return /^[a-z]+(ar|er|ir)\b/.test(t) && t.split(' ').length >= 2;
}
