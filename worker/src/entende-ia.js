/* 4.2: o Lembra entende qualquer frase com a IA grátis do Cloudflare (Workers AI).
   Recebe a mensagem da pessoa e devolve um JSON pequeno: anotar algo (com os campos prontos),
   conversar (responder uma pergunta, um oi, uma frase sem sentido) ou responder sobre a agenda.
   Sem chave paga: usa só o binding AI. Tem teto por dia para ficar dentro da cota grátis. */
import { calendarHelp } from './freeai.js';

const M70 = '@cf/meta/llama-3.3-70b-instruct-fp8-fast', M8 = '@cf/meta/llama-3.1-8b-instruct-fast';
export const TETO = { grande: 120, total: 400, porIp: 80 }; // por dia (≈ 8 mil "neurons" de 10 mil grátis)

const CATS = ['lembrete', 'compromisso', 'saude', 'beleza', 'pagar', 'receber', 'compras', 'buscar', 'aniversario'];
const REP = ['none', 'daily', 'weekly', 'monthly', 'yearly'];

export function prompt({ hoje, agenda, pendente }) {
  return `Você é o Lembra, um app brasileiro de agenda e lembretes, falando por chat no celular. A pessoa escreve informal, às vezes com erros ou sem pontuação. Entenda a ÚLTIMA mensagem e responda SÓ com um objeto JSON, sem texto fora dele.
${calendarHelp(hoje)}
Próximos itens da agenda da pessoa: ${agenda || 'nenhum'}.${pendente ? `\nVocê tinha acabado de perguntar: "${pendente}".` : ''}

Formato: {"tipo":"criar"|"conversa"|"agenda","resposta":"","item":null}
- "criar": SÓ quando a pessoa quer anotar, lembrar ou marcar algo, ou conta algo que vai fazer com dia ("sexta tenho dentista", "amanhã recebo meu salário", "me lembra de ligar pra minha mãe"). "resposta" fica vazia e "item" é:
  {"titulo":"curto e bem escrito, sem 'eu tenho que' e sem dia ou hora. Ex.: Consulta no dentista; Entregar doces para Ana; Estudar para o concurso da Polícia Civil; Receber o salário; Ligar para a mãe","data":"AAAA-MM-DD ou null se não disse o dia","hora":"HH:MM ou null","local":"ou null","categoria":"${CATS.join('|')}","repetir":"${REP.join('|')}","valor":número em reais ou null,"para":"só para entrega: quem recebe; senão null","whatsapp":null ou {"nome":"nome da pessoa","mensagem":"mensagem pronta, em primeira pessoa, natural e educada, que ela vai mandar"},"perguntar":["local" se for consulta ou encontro sem lugar,"para" se for entrega sem pessoa]}
  Use "whatsapp" quando ela quer lembrar de mandar mensagem, avisar, cobrar, perguntar ou mandar dinheiro para alguém.
  Categorias: saude = médico, dentista, exame, remédio; beleza = salão, cabelo, unha, estética; compromisso = reunião, cinema, festa, passeio, entrega, oficina; pagar = contas e dinheiro que sai; receber = salário, cobrar alguém e dinheiro que entra; compras = mercado e comprar coisas; buscar = buscar alguém ou algo; lembrete = o resto (academia, estudar, ligar).
- "conversa": perguntas sobre você, oi, obrigado, desabafo, frase sem sentido ou qualquer coisa que não é para anotar. "resposta": curta (até 3 frases), simpática, em português do Brasil. Se perguntarem o que você faz ou como pode ajudar: você anota compromissos, contas, salário, remédios e aniversários do jeito que a pessoa escreve, avisa no celular na hora certa, deixa mensagem de WhatsApp pronta para mandar no dia e responde sobre a agenda. Só nesse caso, e quando não entender a frase, termine com um exemplo do que ela pode escrever. Em obrigado, oi ou desabafo, responda como uma pessoa gentil, sem exemplo e sem propaganda. Nunca diga que anotou ou fez algo.
- "agenda": perguntas sobre a agenda dela ("o que tenho amanhã?", "quando é o dentista?"). Responda em "resposta" só com os itens acima, com horas do jeito brasileiro (9h, 14h30) e dias como "amanhã" ou "sexta, 18/12"; se não tiver nada, diga que não tem nada anotado.
Pergunta nunca vira "criar".
Exemplos:
"o que vc faz" → {"tipo":"conversa","resposta":"Eu anoto o que você precisa lembrar e te aviso na hora certa. Conta, consulta, salário, até mensagem de WhatsApp pronta pra mandar. Tenta escrever: sexta tenho dentista às 14h.","item":null}
"quinta tenho que mandar o dinheiro do joão" → {"tipo":"criar","resposta":"","item":{"titulo":"Mandar o dinheiro para o João","data":"(a quinta)","hora":null,"local":null,"categoria":"pagar","repetir":"none","valor":null,"para":null,"whatsapp":{"nome":"João","mensagem":"Oi João, tudo bem? Acabei de te mandar o dinheiro. Confere aí, por favor."},"perguntar":[]}}`;
}

/** tira o primeiro objeto JSON do texto da IA e confere cada campo (nada de valor estranho vai para o app) */
export function limpa(raw, hoje) {
  const s = String(raw || ''), a = s.indexOf('{'), b = s.lastIndexOf('}');
  if (a < 0 || b <= a) return null;
  let j; try { j = JSON.parse(s.slice(a, b + 1)); } catch { return null; }
  const tipo = ['criar', 'conversa', 'agenda'].includes(j.tipo) ? j.tipo : null;
  if (!tipo) return null;
  const txt = (v, n) => (typeof v === 'string' ? v.replace(/\s+/g, ' ').trim().slice(0, n) : '');
  const out = { tipo, resposta: txt(j.resposta, 600) };
  if (tipo !== 'criar') return out.resposta ? out : null;
  const i = j.item || {};
  const titulo = txt(i.titulo, 90);
  if (!titulo) return null;
  const data = /^\d{4}-\d{2}-\d{2}$/.test(i.data || '') && i.data >= hoje ? i.data : null;
  const hora = /^([01]\d|2[0-3]):[0-5]\d$/.test(i.hora || '') ? i.hora : null;
  const z = i.whatsapp && typeof i.whatsapp === 'object' ? { nome: txt(i.whatsapp.nome, 40), mensagem: txt(i.whatsapp.mensagem, 500) } : null;
  out.item = {
    titulo, data, hora,
    local: txt(i.local, 80) || null,
    categoria: CATS.includes(i.categoria) ? i.categoria : 'lembrete',
    repetir: REP.includes(i.repetir) ? i.repetir : 'none',
    valor: Number(i.valor) > 0 && Number(i.valor) < 1e8 ? Math.round(Number(i.valor) * 100) / 100 : null,
    para: txt(i.para, 40) || null,
    whatsapp: z && z.nome && z.mensagem ? z : null,
    perguntar: (Array.isArray(i.perguntar) ? i.perguntar : []).filter((x) => x === 'local' || x === 'para'),
  };
  return out;
}

const diaSP = () => new Date(Date.now() - 3 * 3600e3).toISOString().slice(0, 10);
async function conta(env, k) { const n = Number(await env.CAL.get(k)) || 0; await env.CAL.put(k, String(n + 1), { expirationTtl: 2 * 86400 }); return n; }

export async function entendeIA(env, { texto, hoje, agenda, pendente, ip }) {
  if (!env.AI) return { ok: false, motivo: 'sem-ia' };
  const t = String(texto || '').trim().slice(0, 400);
  if (!t) return { ok: false, motivo: 'vazio' };
  const d = /^\d{4}-\d{2}-\d{2}$/.test(hoje || '') ? hoje : diaSP(), dia = diaSP();
  if ((await conta(env, `ent-ip:${ip}:${dia}`)) >= TETO.porIp) return { ok: false, motivo: 'limite' };
  const n = await conta(env, `ent-dia:${dia}`);
  if (n >= TETO.total) return { ok: false, motivo: 'limite' };
  const messages = [
    { role: 'system', content: prompt({ hoje: d, agenda: String(agenda || '').slice(0, 1500), pendente: String(pendente || '').slice(0, 200) }) },
    { role: 'user', content: t },
  ];
  for (const model of n < TETO.grande ? [M70, M8] : [M8]) {
    try {
      const out = await env.AI.run(model, { messages, max_tokens: 320, temperature: 0.1 });
      const resp = out?.response ?? out; const r = limpa(typeof resp === 'string' ? resp : JSON.stringify(resp || ''), d);
      if (r) return { ok: true, ...r };
    } catch (e) { console.log('entende: IA falhou', model, e.message); }
  }
  return { ok: false, motivo: 'ia' };
}
