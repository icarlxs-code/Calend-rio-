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

/* "Entender meu quadro": a IA liga os pontos que o motor do app já encontrou (método × ciclo × sintomas) e explica
   em linguagem simples. Recebe SÓ categorias do catálogo: situação, método, sangramento esperado, sintomas com
   marcas/dias/intensidade e os TÍTULOS das observações (sem datas, sem nome, sem uid, sem texto livre).
   Não guarda nada. Se a resposta parecer diagnóstico, receita ou ordem sobre o método, é descartada. */
const SITUACOES_OK = /^(natural|metodo|perimenopausa|menopausa|gravidez|posparto|amamentacao|sem-menstruar|outro)$/;
const METODOS_OK = /^(nenhum|cobre|combinada|continua|minipilula|inj-mensal|inj-tri|implante|chip|siu|anel|adesivo|laqueadura|amamentando|gestante|menopausa)$/;
const ESPERADO = { normal: 'menstruação todo mês', pausa: 'sangramento só na pausa', 'pode-parar': 'pode não menstruar; escapes acontecem', nao: 'sem sangramento esperado' };
const REGRAS_QUADRO = `Você ajuda uma mulher a entender os próprios registros de saúde no app Lembra.
Escreva em português do Brasil, no feminino, de 2 a 3 frases curtas e claras, sem listas e sem perguntas.
Explique como as informações se ligam (o método e o sangramento esperado, os sintomas e como estão evoluindo de um registro para o outro, os pontos de atenção que o app encontrou) e o que ela pode observar ou levar para a consulta.
Proibido: dar diagnóstico, dizer o que ela tem, citar nomes de doenças ou infecções, sugerir remédios, doses ou chás, mandar parar, trocar ou começar método, dizer que é normal ou que não é nada, assustar.`;
export function casoSeguro(b) {
  const c = b && typeof b === 'object' ? b : {};
  const sit = SITUACOES_OK.test(String(c.situacao)) ? c.situacao : 'outro';
  const met = METODOS_OK.test(String(c.metodo)) ? c.metodo : null;
  const esp = ESPERADO[c.sangra] || null;
  const S = (Array.isArray(c.sintomas) ? c.sintomas : []).slice(0, 8).map((x) => ({ nome: limpa(x.nome, 60), marcas: (Array.isArray(x.marcas) ? x.marcas : []).filter((m) => /^(novo|voltou|persistente|piorou|melhorou|sumiu|recorrente)$/.test(m)), dias: Math.max(0, Math.min(365, Number(x.dias) || 0)), i: Number.isFinite(Number(x.intensidade)) ? Math.max(0, Math.min(10, Number(x.intensidade))) : null }));
  const O = (Array.isArray(c.observacoes) ? c.observacoes : []).slice(0, 6).map((o) => ({ t: limpa(o.titulo, 80), n: /^(info|atencao|consulta|breve|hoje)$/.test(o.nivel) ? o.nivel : 'info' }));
  // evolução: o que ela anotou em cada registro, do mais antigo ao mais recente (sem datas)
  const L = (Array.isArray(c.linha) ? c.linha : []).slice(-5).map((d) => (Array.isArray(d) ? d : []).slice(0, 6).map((n) => limpa(n, 60)).filter(Boolean)).filter((d) => d.length);
  if (!S.length && !O.length) return '';
  return [`Situação: ${sit}${met ? `, método: ${met}` : ''}${esp ? ` (${esp})` : ''}.`,
    S.length ? `Sintomas: ${S.map((x) => `${x.nome}${x.i != null ? ` ${x.i}/10` : ''}${x.marcas.length ? ` (${x.marcas.join(', ')})` : ''}, há ${x.dias} dia(s)`).join('; ')}.` : '',
    L.length > 1 ? `Evolução, do registro mais antigo ao mais recente: ${L.map((d, i) => `${i + 1}º: ${d.join(', ')}`).join('; ')}.` : '',
    O.length ? `O app encontrou: ${O.map((o) => `${o.t} [${o.n}]`).join('; ')}.` : ''].filter(Boolean).join(' ');
}
const PROIBIDO_QUADRO = /diagn|voc[eê] tem |doen[çc]a|infec[çc]|vaginose|candid|clam[ií]dia|gonorr|tricomon|s[ií]filis|hpv|c[aâ]ncer|tumor|endometri|ov[aá]rio polic|remédio|medicament|comprimido|dose|mg\b|antibi|antif[uú]ng|pomada|ch[aá] de|pare de|suspend|troque|tire o|é normal|não é nada|\?/i;
export async function entenderQuadro(env, body) {
  const caso = casoSeguro(body);
  if (!caso || !env.AI) return { texto: '' };
  for (const m of MODELS) {
    try {
      const o = await env.AI.run(m, { messages: [{ role: 'system', content: REGRAS_QUADRO }, { role: 'user', content: caso }], max_tokens: 200 });
      const txt = String(o && (o.response || o.result?.response) || '').replace(/<[^>]*>/g, '').replace(/\s+/g, ' ').trim().split(/(?<=[.!…])\s+/).slice(0, 3).join(' ').slice(0, 480);
      if (txt) return { texto: PROIBIDO_QUADRO.test(txt) ? '' : txt };
    } catch { /* tenta o menor */ }
  }
  return { texto: '' };
}
