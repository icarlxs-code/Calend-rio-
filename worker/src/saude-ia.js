/* Minha saúde: uma frase de apoio escrita pela IA grátis do Cloudflare. Recebe SÓ um resumo pseudonimizado
   (sem nome, sem e-mail, sem uid, sem datas absolutas, sem texto livre): nomes de sintomas do catálogo, marcas
   de evolução e "há N dias". Nada é guardado. A resposta passa por um filtro: se parecer diagnóstico, receita
   ou ordem sobre o método, é descartada e o app usa a frase fixa do motor (que funciona sem IA). */
const MODELS = ['@cf/meta/llama-3.3-70b-instruct-fp8-fast', '@cf/meta/llama-3.1-8b-instruct-fast'];
const REGRAS = `Você é o mascote do app Lembra e acompanha a saúde de uma mulher que registrou sintomas.
Escreva em português do Brasil, no MÁXIMO 2 frases curtas, acolhedoras, no feminino.
Proibido: dar diagnóstico, dizer o que ela tem, citar doenças, sugerir remédios, doses ou chás, mandar parar, trocar ou começar método anticoncepcional, dizer que é normal ou que não é nada, fazer perguntas, usar listas.
Pode: reconhecer como ela está, elogiar o cuidado de anotar, lembrar que um profissional pode ajudar.`;
const PROIBIDO = /diagn|voc[eê] tem |doen[çc]a|infec[çc]|c[aâ]ncer|tumor|gravidez de risco|remédio|medicament|comprimido|dose|mg\b|antibi|ch[aá] de|pare de|suspend|troque|tire o|é normal|não é nada|\?/i;
const curto = (t) => String(t || '').replace(/<[^>]*>/g, '').replace(/\s+/g, ' ').trim().split(/(?<=[.!…])\s+/).slice(0, 2).join(' ').slice(0, 300);
const limpa = (s, n) => String(s || '').replace(/<[^>]*>/g, '').replace(/[^\p{L}\p{N} ,.\-/()]/gu, '').slice(0, n);
export function resumoSeguro(b) {
  const S = (Array.isArray(b?.sintomas) ? b.sintomas : []).slice(0, 8).map((x) => ({ nome: limpa(x.nome, 60), marcas: (Array.isArray(x.marcas) ? x.marcas : []).filter((m) => /^(novo|voltou|persistente|piorou|melhorou|sumiu|recorrente)$/.test(m)), dias: Math.max(0, Math.min(365, Number(x.dias) || 0)) }));
  return S.map((x) => `${x.nome}${x.marcas.length ? ` (${x.marcas.join(', ')})` : ''}, há ${x.dias} dia(s)`).join('; ');
}
export async function saudeIa(env, body) {
  const r = resumoSeguro(body);
  if (!r || !env.AI) return { texto: '' };
  for (const m of MODELS) {
    try {
      const o = await env.AI.run(m, { messages: [{ role: 'system', content: REGRAS }, { role: 'user', content: `Registros dela: ${r}.` }], max_tokens: 120 });
      const txt = curto(o && (o.response || o.result?.response));
      if (txt) return { texto: PROIBIDO.test(txt) ? '' : txt };
    } catch { /* tenta o menor */ }
  }
  return { texto: '' };
}
