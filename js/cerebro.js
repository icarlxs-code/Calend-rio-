/* Cérebro local do assistente: entende o pedido do jeito que a pessoa escreve — com erro de digitação,
   abreviação ("vc", "hj", "amnh"), sinônimo ("modo black", "deixa escuro") e VÁRIOS pedidos numa frase só
   ("marca dentista terça às 4 e futebol sexta às 2 da tarde, coloca nas observações que tenho que levar a
   chuteira e marca o Caio") — sem IA e sem mandar nada pra fora do aparelho. Roda no celular: custo zero no
   servidor, funciona igual com 10 ou 10 milhões de pessoas.
   Puro (sem tela, sem banco): recebe o texto e o contexto ({ hoje, agora, amigos }) e devolve o plano
     { acoes: [...] no formato do agent.js (acao 'pessoal'), ajustes: [...] no formato do chat-entende, avisos: [...] }.
   Quem mostra o cartão, confirma e desfaz é o chat (views/assistant.js). Testado em test/cerebro.test.js. */
import { entendeAjuste } from './chat-entende.js';

/* ---------- texto ---------- */
const tira = (c) => c.normalize('NFD').replace(/[̀-ͯ]/g, '');
/** minúsculas e sem acento, SEM mudar o tamanho (a posição do que foi achado vale no texto original) */
export const low = (s) => [...String(s || '')].map((c) => { const b = tira(c).toLowerCase(); return b.length === c.length ? b : c.toLowerCase(); }).join('');
const sa = (s) => tira(String(s || '').toLowerCase());
const cap = (s) => (s ? s.charAt(0).toUpperCase() + s.slice(1) : s);
const pad = (n) => String(n).padStart(2, '0');

/* ---------- corretor ---------- */
/* palavras que o assistente precisa reconhecer (com acento: é assim que voltam corrigidas) */
const VOCAB = `marcar marca marque marquei agendar agenda agende criar cria crie colocar coloca coloque adicionar adiciona adicione
anotar anota anote lembrar lembra lembre lembrete lembretes mudar muda mude trocar troca troque alterar altera altere ativar ativa ative
desativar desativa desative ligar liga ligue desligar desliga desligue apagar apaga apague excluir exclui exclua cancelar cancela cancele
desmarcar desmarca desmarque remarcar remarca mover move mova convidar convida convide chamar chama chame silenciar silencia silencie
esconder esconde esconda mostrar mostra mostre voltar volta volte tirar tira tire deixar deixa deixe quero queria preciso gostaria
você vocês também depois porque quando observação observações anotação anotações descrição detalhe detalhes
tema modo cor cores escuro escura claro clara noturno noturna preto preta branco branca automático automática aparência visual black dark light
animação animações animações animado animada efeitos transições som sons barulho barulhos vibração
notificação notificações aviso avisos alerta alertas mensagem mensagens mascote piada piadas trocadilhos brincadeiras
água futebol jogo jogos time placar versículos versículo bíblia motivacionais motivação frases inteligência artificial
compromisso compromissos evento eventos horário amigo amiga amigos amigas
hoje amanhã ontem segunda terça quarta quinta sexta sábado domingo semana feira fim
janeiro fevereiro março abril maio junho julho agosto setembro outubro novembro dezembro
manhã tarde noite madrugada horas hora minutos meia
uma duas três quatro cinco seis sete oito nove onze doze
dentista médico médica consulta exame exames cinema filme academia treino reunião aniversário shopping parque
cabelo manicure unha unhas barbeiro barbearia salão faculdade escola trabalho almoço jantar igreja culto missa mercado supermercado
farmácia remédio remédios chuteira consultório hospital clínica psicólogo psicóloga terapia fisioterapia nutricionista
churrasco festa casamento viagem aeroporto pagar boleto aluguel
moto carro boletim ocorrência documento documentos comprovante residência seguro identidade certidão passaporte`.split(/\s+/).filter(Boolean);
const VK = new Map(); for (const w of VOCAB) if (!VK.has(sa(w))) VK.set(sa(w), w);
/* abreviações e jeitos de escrever no celular */
const ABREV = {
  vc: 'você', vcs: 'vocês', voce: 'você', q: 'que', pq: 'porque', tb: 'também', tbm: 'também', tmb: 'também', hj: 'hoje', hje: 'hoje',
  amn: 'amanhã', amnh: 'amanhã', amanha: 'amanhã', amanhan: 'amanhã', amanham: 'amanhã', manha: 'manhã', dps: 'depois', hrs: 'horas', hr: 'hora', hs: 'horas',
  msg: 'mensagem', msgs: 'mensagens', mgs: 'mensagens', notif: 'notificações', notifs: 'notificações', notificaçao: 'notificação', obs: 'observação',
  pfv: 'por favor', pf: 'por favor', plmds: 'por favor', n: 'não', nao: 'não', naum: 'não', ñ: 'não', cmg: 'comigo', mt: 'muito', mto: 'muito', td: 'tudo', tds: 'todos',
  qnd: 'quando', qdo: 'quando', fds: 'fim de semana', niver: 'aniversário', aniver: 'aniversário', cine: 'cinema', facul: 'faculdade', agr: 'agora',
  msm: 'mesmo', aki: 'aqui', eh: 'é', ta: 'tá', tah: 'tá', to: 'tô', tou: 'tô', blz: 'beleza', obg: 'obrigado', vlw: 'valeu', anim: 'animações', notifcação: 'notificação',
  tera: 'terça', terca: 'terça', sabado: 'sábado', 'seg-feira': 'segunda-feira', reuniao: 'reunião', medico: 'médico', remedio: 'remédio', agua: 'água', musica: 'música',
};
/* palavras comuns perto demais do vocabulário: nunca são "corrigidas" */
const KEEP = new Set(`mais casa cara caro cada mudo nada todo toda tudo dele dela vale vela bola fora horta nome fome como come tela teme tive tipo tome toma
mesa mesma mesmo isso esse essa este esta estou sera tera terá levar lavar leva lava lugar pagar pegar pago pega fazer fala falar sala mala bala fila filha filho
vila vida indo lindo ainda onde ande anda cedo dedo medo pode poder pede pedir note nota nossa nosso sobre sobra senha sena maria marco marcos mario julia lucas
conta conto contas ponto porta parte parto perto certo certa testa resta pasta basta gasta gosta gosto posto cama calma alma amor antiga antigo visto vista lida ligo
lixa lisa tiro sono sonho aviao moda escudo prata banco banca barca logo fogo jogue sexto quinto quarto segundo terco terço semente troco ativo solta mostro chapa
traça nodo temo rema dias mãe pais pai irmão irmã tia tio avó avô vovó vovô ruim boa bom bem mal ali alí lá cá aqui sim não oi olá ela ele elas eles nós
noivo noiva namorado namorada esposa marido filhos filhas primo prima amiga amigo turma galera pessoal cliente chefe colega
deve devo devia vamos vai vou foi fui ser ter estar tiver tenho temos tem tinha manda mande mandar recebo receber receba tomar tomei tomo
ver vendo assistir comprar compra levar trazer buscar busca pegar passar passa pass ficar fica fico sair saio voltar volto chegar chego
copa casa cena cine seis sete oito nove onze doze tres três dois duas uma um
moto motos minha minhas meu meus carro carros boletim seguro negocio negócio furtado furtada assaltado assaltada roubado roubada cnh crlv apolice laudo receita multa detran
`.split(/\s+/).filter(Boolean).map(sa));
/** distância de edição com troca de letras vizinhas (Damerau, versão OSA) */
export function dist(a, b, max = 3) {
  if (Math.abs(a.length - b.length) > max) return max + 1;
  const d = Array.from({ length: a.length + 1 }, (_, i) => [i, ...Array(b.length).fill(0)]);
  for (let j = 1; j <= b.length; j++) d[0][j] = j;
  for (let i = 1; i <= a.length; i++) {
    let lin = max + 1;
    for (let j = 1; j <= b.length; j++) {
      const c = a[i - 1] === b[j - 1] ? 0 : 1;
      d[i][j] = Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + c);
      if (i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1]) d[i][j] = Math.min(d[i][j], d[i - 2][j - 2] + 1);
      lin = Math.min(lin, d[i][j]);
    }
    if (lin > max) return max + 1;
  }
  return d[a.length][b.length];
}
/* letras repetidas sem querer ("escurroo", "temaaa"): no máximo duas iguais seguidas */
const repete = (k) => k.replace(/(.)\1{2,}/g, '$1$1');
function melhor(k, lista) {
  let best = null, bd = 9, empate = false;
  for (const [kk, w] of lista) {
    if (Math.abs(kk.length - k.length) > 2) continue;
    const d = dist(k, kk, 2);
    if (d < bd) { bd = d; best = w; empate = false; } else if (d === bd && w !== best) {
      // desempate: a que começa com a mesma letra
      if (kk[0] === k[0] && sa(best)[0] !== k[0]) best = w; else if (!(sa(best)[0] === k[0] && kk[0] !== k[0])) empate = true;
    }
  }
  if (!best || empate) return null;
  const ok = bd === 0 || (bd === 1 && (k.length >= 5 || sa(best)[0] === k[0])) || (bd === 2 && k.length >= 7 && sa(best)[0] === k[0]);
  return ok ? best : null;
}
/**
 * corrige o texto para o assistente entender: abreviações, erros de digitação e acentos esquecidos.
 * nomes: nomes dos amigos (nunca são "corrigidos" para outra palavra; "Caoi" vira "Caio").
 */
export function corrige(q, { nomes = [] } = {}) {
  const N = new Map(); for (const n of nomes) for (const p of String(n || '').split(/\s+/)) if (p.length >= 3) N.set(sa(p), p);
  const NL = [...N.entries()];
  return String(q || '')
    .replace(/\bp\/\s*/gi, 'para ').replace(/\bc\/\s*/gi, 'com ').replace(/\bs\/\s*/gi, 'sem ')
    .replace(/[A-Za-zÀ-ÿçÇñ]+(?:-feira)?/g, (w) => {
      const k0 = sa(w), k = repete(k0), maiusc = /^[A-ZÀ-Ý]/.test(w);
      if (ABREV[k] !== undefined) return ABREV[k];
      if (N.has(k)) return N.get(k);
      if (k.length < 4 || KEEP.has(k)) return k === k0 ? w : k;
      if (VK.has(k)) { const c = VK.get(k); return maiusc ? cap(c) : c; }
      if (/-feira$/.test(k)) return w;
      const nm = NL.length && k.length >= 4 ? melhor(k, NL) : null;
      if (nm) return nm;
      const c = melhor(k, VK);
      if (!c) return k === k0 ? w : k;
      return maiusc ? cap(c) : c;
    });
}

/* ---------- números e horas ---------- */
const NUM = { um: 1, uma: 1, dois: 2, duas: 2, tres: 3, quatro: 4, cinco: 5, seis: 6, sete: 7, oito: 8, nove: 9, dez: 10, onze: 11, doze: 12, treze: 13, quatorze: 14, catorze: 14, quinze: 15, dezesseis: 16, dezessete: 17, dezoito: 18, dezenove: 19, vinte: 20 };
const NUMRE = Object.keys(NUM).join('|');
/* "4 e meia" → "4:30", "duas da tarde" → "2 da tarde", "meio dia" → "12:00": antes de dividir os pedidos */
function prenormaliza(c) {
  return c
    .replace(/\bmeio[\s-]dia(?:\s+e\s+meia)?\b/gi, (m) => (/meia/i.test(m) ? '12:30' : '12:00'))
    .replace(/\bmeia[\s-]noite\b/gi, '00:00')
    .replace(new RegExp(`\\b(às|as|das|pelas|umas|lá pelas|la pelas|até as|até às)\\s+(${NUMRE})\\b`, 'gi'), (m, a, n) => `${a} ${NUM[sa(n)]}`)
    .replace(new RegExp(`\\b(${NUMRE})\\s+(horas?|da tarde|da manhã|da manha|da noite|da madrugada|e meia|e quinze|e quarenta e cinco)\\b`, 'gi'), (m, n, r) => `${NUM[sa(n)]} ${r}`)
    .replace(/\b(\d{1,2})\s*(?:h|hs|hrs?|horas?)?\s+e\s+meia\b/gi, (m, h) => `${h}:30`)
    .replace(/\b(\d{1,2})\s*(?:h|hs|hrs?|horas?)?\s+e\s+quinze\b/gi, (m, h) => `${h}:15`)
    .replace(/\b(\d{1,2})\s*(?:h|hs|hrs?|horas?)?\s+e\s+quarenta\s+e\s+cinco\b/gi, (m, h) => `${h}:45`)
    .replace(/\b(às|as|das|pelas)\s+(\d{1,2})\s+e\s+(\d{1,2})\b/gi, (m, a, h, mi) => `${a} ${h}:${pad(+mi)}`)
    .replace(/\b(\d{1,2})h\s*e\s*(\d{1,2})\b/gi, (m, h, mi) => `${h}:${pad(+mi)}`);
}

/* ---------- datas ---------- */
const D = (k) => new Date(`${k}T12:00:00`);
const K = (d) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
const soma = (k, n) => { const d = D(k); d.setDate(d.getDate() + n); return K(d); };
const existe = (y, m, d) => { const x = new Date(y, m - 1, d, 12); return x.getMonth() === m - 1 && x.getDate() === d; };
const SEM = { domingo: 0, segunda: 1, terca: 2, quarta: 3, quinta: 4, sexta: 5, sabado: 6, dom: 0, seg: 1, ter: 2, qua: 3, qui: 4, sex: 5, sab: 6 };
const MESES = ['janeiro', 'fevereiro', 'marco', 'abril', 'maio', 'junho', 'julho', 'agosto', 'setembro', 'outubro', 'novembro', 'dezembro'];
const proxDia = (hoje, wd, incluiHoje = false) => { let k = incluiHoje ? hoje : soma(hoje, 1); while (D(k).getDay() !== wd) k = soma(k, 1); return k; };
const nDe = (x) => (/^\d+$/.test(x) ? +x : NUM[x] || 1);
/* cada achado: [regex sobre o texto sem acento, (match, hoje) → data] — o primeiro que casar vale */
const DATAS = [
  [/\bdepois de amanha\b/, (m, h) => soma(h, 2)],
  [/\b(?:para |pra )?amanha\b/, (m, h) => soma(h, 1)],
  [/\b(?:para |pra )?hoje\b/, (m, h) => h],
  [new RegExp(`\\b(?:daqui a|daqui|em|dentro de) (\\d{1,2}|${NUMRE}) (dias?|semanas?|mes|meses)\\b`), (m, h) => { const n = nDe(m[1]); if (/^d/.test(m[2])) return soma(h, n); if (/^s/.test(m[2])) return soma(h, 7 * n); const d = D(h); d.setMonth(d.getMonth() + n); return K(d); }],
  [/\b(?:na |no |nesta |nessa |neste |nesse |esta |essa |este |esse |proxim[ao] |na proxima |no proximo |ate |de |dia de )?(segunda|terca|quarta|quinta|sexta|sabado|domingo)(?:[- ]feira)?( que vem| da semana que vem| da outra semana| proxim[ao])?\b/, (m, h) => { const k = proxDia(h, SEM[m[1]]); return / outra /.test(m[2] || '') ? soma(k, 7) : k; }],
  [/\b(?:na|no|nessa|nesse|proxima|proximo|ate|de) (seg|ter|qua|qui|sex|sab|dom)\b(?!\w)/, (m, h) => proxDia(h, SEM[m[1]])],
  [/\b(\d{1,2})\/(\d{1,2})(?:\/(\d{2,4}))?\b/, (m, h) => { let y = m[3] ? (m[3].length === 2 ? 2000 + +m[3] : +m[3]) : +h.slice(0, 4); const mo = +m[2], d = +m[1]; if (!existe(y, mo, d)) return null; let k = `${y}-${pad(mo)}-${pad(d)}`; if (!m[3] && k < h) k = `${y + 1}-${pad(mo)}-${pad(d)}`; return k; }],
  [new RegExp(`\\b(?:dia )?(\\d{1,2})(?:º|°)? de (${MESES.join('|')})(?: de (\\d{4}))?\\b`), (m, h) => { let y = m[3] ? +m[3] : +h.slice(0, 4); const mo = MESES.indexOf(m[2]) + 1, d = +m[1]; if (!existe(y, mo, d)) return null; let k = `${y}-${pad(mo)}-${pad(d)}`; if (!m[3] && k < h) k = `${y + 1}-${pad(mo)}-${pad(d)}`; return k; }],
  [/\b(?:no |pro |para o |ate o )?dia (\d{1,2})\b(?!\s*(?:\/|de (?:jan|fev|mar|abr|mai|jun|jul|ago|set|out|nov|dez)))/, (m, h) => { let y = +h.slice(0, 4), mo = +h.slice(5, 7); for (let i = 0; i < 13; i++, mo++) { if (mo > 12) { mo = 1; y++; } if (existe(y, mo, +m[1])) { const k = `${y}-${pad(mo)}-${pad(+m[1])}`; if (k >= h) return k; } } return null; }],
  [/\b(?:na |para a |pra )?(?:semana que vem|proxima semana)\b/, (m, h) => soma(h, 7)],
  [/\b(?:no |neste |nesse |este |esse |pro )?fim de semana\b/, (m, h) => proxDia(h, 6, true)],
  [/\b(?:no |para o |pro )?(?:mes que vem|proximo mes)\b/, (m, h) => { const d = D(h); d.setMonth(d.getMonth() + 1); return K(d); }],
];
const PERIODO = /\b(?:(?:da|de|pela|a|na|hoje a|amanha (?:de|a)) (manha|tarde|noite|madrugada)|(cedinho|cedo))\b/;
const HORAS = [
  /\b(?:as|a partir das|pelas|umas|por volta das|la pelas|das|ate as|para as|pras)\s*(\d{1,2})(?:[:h](\d{2}))?\s*(?:h|hs|hrs?|horas?)?\b/,
  /\b(\d{1,2})(?::(\d{2})|h(\d{2})?)(?!\/)(?:\s*(?:horas?|hrs?))?(?!\w)/,
  /\b(\d{1,2})\s*(?:horas|hrs?|hora)\b/,
  /\b(\d{1,2})(?= da (?:tarde|manha|noite|madrugada)\b)/,
];
const CEDO = /\b(academia|treino|treinar|corrida|correr|caminhada|caminhar|pilates|crossfit|natacao|yoga|cafe da manha|missa|aula|escola|faculdade|trabalho|onibus|voo|aeroporto)\b/;

/* ---------- lugar ---------- */
const LUGAR = /\b(?:no|na|em|pro|pra|ao|ate o|ate a|lá no|la no|la na)\s+((?:(?:o|a)\s+)?(?:park ?shopping|parque shopping|shopping|parque|cinema|clinica|hospital|academia|igreja|escola|faculdade|estadio|arena|quadra|campo|bar|restaurante|padaria|mercado|supermercado|salao|barbearia|consultorio|escritorio|praia|clube|centro|rua|avenida|av|praca|lanchonete|pizzaria|churrascaria|boliche|teatro|posto|farmacia|laboratorio|upa|ubs|aeroporto|rodoviaria|sitio|chacara|casa d[oa]|casa de)\b(?:\s+(?!(?:ver|assistir|as|a|dia|hoje|amanha|depois|na|no|com|e|pra|para|que|segunda|terca|quarta|quinta|sexta|sabado|domingo|de manha|da tarde|da noite)\b)[\wÀ-ÿ'.-]+){0,4})/;
function nomeLugar(t) {
  const s = sa(t).replace(/^(o|a)\s+/, '');
  if (/^(park ?shopping|parque shopping)\b/.test(s)) return 'ParkShopping' + t.replace(/^(?:o |a )?(?:park ?shopping|parque shopping)/i, '').replace(/\b\w/g, (c) => c.toUpperCase());
  return t.replace(/^(o|a)\s+/i, '').split(' ').map((w, i) => (i && /^(de|do|da|dos|das|e)$/i.test(w) ? w.toLowerCase() : cap(w))).join(' ');
}

/* ---------- pedidos ---------- */
const VERBO_EV = /^(?:(?:e|entao|ai|tambem|ah|oi|ola|por favor|pfv)\s+)*(?:(?:eu\s+)?(?:quero|queria|preciso|gostaria|vou querer)\s+(?:de\s+|que\s+)?(?:(?:voce|tu)\s+)?)?(?:me\s+)?(?:(?:pode|poderia|consegue|da pra|dá pra)\s+)?(?:me\s+)?(?:(?:marcar|marca|marque|agendar|agenda|agende|criar|cria|crie|colocar|coloca|coloque|anotar|anota|anote|adicionar|adiciona|adicione|botar|bota|bote|por|poe|ponha|registrar|registra|registre|salvar|salva|salve|lembrar|lembra|lembre|avisar|avisa|avise|marcou)\s+)/;
const LIMPA_INICIO = /^(?:(?:e|entao|ai|tambem|ah|oi|ola|por favor|pfv|ok|beleza)\s+)*(?:(?:eu\s+)?(?:quero|queria|preciso|gostaria|vou querer)\s+(?:de\s+|que\s+)?(?:(?:voce|tu)\s+)?)?(?:me\s+)?(?:(?:pode|poderia|consegue|da pra)\s+)?(?:me\s+)?(?:(?:marcar|marca|marque|agendar|agenda|agende|criar|cria|crie|colocar|coloca|coloque|anotar|anota|anote|adicionar|adiciona|adicione|botar|bota|bote|por|poe|ponha|registrar|registra|registre|salvar|salva|salve|lembrar|lembra|lembre|avisar|avisa|avise)\s+)?(?:(?:pra|para)\s+(?:mim|eu)\s+)?(?:(?:na|no)\s+(?:minha\s+|meu\s+)?(?:agenda|calendario)\s+)?(?:(?:um|uma|o|a)\s+)?(?:(?:lembrete|compromisso|evento|horario|agendamento)\s+)?(?:(?:de|do|da|pra|para|que|no|na)\s+)?(?:(?:eu\s+)?(?:tenho|vou ter|preciso|vou|devo)\s+(?:que\s+|de\s+)?)?(?:(?:ir|ir ao|ir no|ir na|ir pro|ir pra|ir para o|ir para a)\s+)?(?:(?:o|a|um|uma)\s+)?/;
const ATIVIDADE = /\b(dentista|medic[oa]|consulta|exame|cinema|filme|academia|treino|futebol|futsal|pelada|volei|basquete|reuniao|aniversario|niver|cabelo|corte|barba|barbeiro|manicure|unha|sobrancelha|depila\w*|massagem|faculdade|aula|prova|almoco|jantar|cafe|igreja|culto|missa|mercado|supermercado|farmacia|remedio|vacina|psicolog\w*|terapia|fisio\w*|nutri\w*|churrasco|festa|casamento|viagem|voo|show|teatro|jogo|pagar|boleto|aluguel|conta|entrega|entrevista|natacao|pilates|yoga|corrida|caminhada|banho|tosa|veterinario|pet|oficina|mecanico|banco|cartorio|encontro|date|praia|balada|bar|pizza|happy hour)\b/;
const NOTA = /\b(?:coloca|coloque|bota|poe|ponha|escreve|escreva|anota|anote|adiciona|adicione|e)?\s*(?:nas?|nos?|uma|como|em)?\s*(?:observac(?:ao|oes)|obs|notas?|anotac(?:ao|oes)|descric(?:ao)|detalhes?|lembretinho)\b\s*(?:de que|dizendo que|falando que|que|:|-)?\s*/;
const LEVAR = /^(?:(?:e|tambem)\s+)*(?:(?:me\s+)?(?:lembra|lembre|lembrar)\s+(?:de|que)\s+|(?:eu\s+)?(?:tenho|preciso|devo|vou precisar)\s+(?:que\s+|de\s+)?)(levar|trazer|pegar|comprar|separar|lavar|carregar)\b/;
const CONVIDA = /\b(?:marca|marque|marcar|chama|chame|chamar|convida|convide|convidar|leva|leve|levar|avisa|avise|inclui|inclua|incluir|adiciona|adicione|bota|coloca|coloque|com|e|junto com|junto da|junto do)\s+(?:(?:o|a|os|as|meu|minha|meus|minhas)\s+)*(?:(?:amig[oa]s?|parceir[oa]|brother|mano|mana)\s+)?$/;
const EM_TODOS = /\b(nos dois|nas duas|em todos|em todas|nos tres|nas tres|todos eles|em ambos|nos 2|nas 2)\b/;

/* acha os amigos citados num pedaço ("marca o Caio", "com a Ana e o Pedro", "meu amigo Zé") */
function amigosNo(c, s, amigos) {
  const achados = [], faltou = [], spans = [];
  const tok = [...s.matchAll(/[a-z0-9']+/g)];
  for (let i = 0; i < tok.length; i++) {
    const w = tok[i][0];
    const antes = s.slice(Math.max(0, tok[i].index - 40), tok[i].index);
    const ctx = CONVIDA.test(antes) || /\b(amig[oa]s?)\s+$/.test(antes);
    if (!ctx) continue;
    let f = amigos.find((a) => sa(a.name).split(/\s+/)[0] === w) || amigos.find((a) => sa(a.name) === w);
    if (f) {
      // nome completo ("Caio Braga"): leva o sobrenome junto
      const sob = sa(f.name).split(/\s+/).slice(1)[0], prox = tok[i + 1] && tok[i + 1][0] === sob ? tok[i + 1] : null;
      if (!achados.some((x) => x.uid === f.uid)) achados.push({ uid: f.uid, name: f.name });
      spans.push([tok[i].index, (prox || tok[i]).index + (prox || tok[i])[0].length]); if (prox) i++;
      continue;
    }
    // "meu amigo Zé" / "marca o Zeca" com um nome que não está entre os amigos
    const orig = c.slice(tok[i].index, tok[i].index + w.length);
    if (/\b(amig[oa]s?)\s+$/.test(antes) || (/^[A-ZÀ-Ý]/.test(orig) && !/^(O|A|Os|As|Na|No|De|Da|Do|E|Em|Às|As)$/.test(orig) && /\b(?:marca|marque|chama|chame|convida|convide|com|leva|leve|e)\s+(?:o|a)\s+$/.test(antes))) {
      if (!/^(mim|eu|voce|ele|ela|todos|todas|galera|turma|pessoal|familia|dentista|medico|medica)$/.test(w) && w.length >= 2) { faltou.push(cap(orig)); spans.push([tok[i].index, tok[i].index + w.length]); }
    }
  }
  return { achados, faltou, spans };
}

/* o que um pedaço do pedido é: evento, observação, amigo, ajuste ou resto (gruda no vizinho) */
function extrai(c, s, ctx) {
  const spans = [];
  const tira1 = (re) => { const m = re.exec(s); if (m) spans.push([m.index, m.index + m[0].length]); return m; };
  let data = null, hora = null, temData = false;
  for (const [re, fn] of DATAS) { const m = re.exec(s); if (m) { const d = fn(m, ctx.hoje); if (d) { data = d; temData = true; spans.push([m.index, m.index + m[0].length]); break; } } }
  const per = PERIODO.exec(s); if (per) spans.push([per.index, per.index + per[0].length]);
  for (const re of HORAS) {
    const m = re.exec(s);
    if (!m) continue;
    const h = +m[1], mi = +(m[2] || m[3] || 0);
    if (h > 23 || mi > 59) continue;
    // "dia 20" não é hora; número colado em data também não
    if (/\bdia\s*$/.test(s.slice(0, m.index)) || /^\s*\//.test(s.slice(m.index + m[0].length))) continue;
    hora = [h, mi, m]; spans.push([m.index, m.index + m[0].length]); break;
  }
  let horaTxt = null, ambigua = false;
  if (hora) {
    let [h, mi] = hora; const p = per ? (per[1] || 'manha') : '';
    if (p === 'tarde' || p === 'noite') { if (h < 12) h += 12; if (h === 24) h = 12; }
    else if (p === 'madrugada' || p === 'manha') { if (h === 12) h = 0; }
    else if (h >= 1 && h <= 6) { if (h === 6 && CEDO.test(s)) { /* academia às 6 = de manhã */ } else if (h <= 5 && CEDO.test(s) && h >= 5) { /* 5 da manhã */ } else { h += 12; ambigua = true; } }
    horaTxt = `${pad(h)}:${pad(mi)}`;
  } else if (per && per[1]) {
    horaTxt = null;
  }
  const lug = LUGAR.exec(s); let local = '';
  if (lug) { local = nomeLugar(c.slice(lug.index + lug[0].length - lug[1].length, lug.index + lug[0].length).trim()); spans.push([lug.index, lug.index + lug[0].length]); }
  const am = amigosNo(c, s, ctx.amigos || []);
  return { data, temData, hora: horaTxt, ambigua, periodo: per ? (per[1] || 'manha') : '', local, amigos: am.achados, faltou: am.faltou, spans: [...spans, ...am.spans] };
}
/* tira do texto os pedaços já entendidos (data, hora, lugar, amigos) e o "marca pra mim", fica o título */
function tituloDe(c, s, spans) {
  const keep = [...c].map(() => true);
  for (const [a, b] of spans) for (let i = a; i < b && i < keep.length; i++) keep[i] = false;
  let t = c.split('').filter((_, i) => keep[i]).join('').replace(/\s+/g, ' ').trim();
  let ts = low(t);
  // convites que sobraram ("e marca meu amigo", "com o")
  const corta = (re) => { let m; while ((m = re.exec(ts))) { t = (t.slice(0, m.index) + ' ' + t.slice(m.index + m[0].length)).replace(/\s+/g, ' ').trim(); ts = low(t); } };
  corta(/\b(?:e\s+)?(?:marca|marque|chama|chame|convida|convide|leva|leve|avisa|avise|inclui)\s+(?:(?:o|a|os|as|meu|minha|meus|minhas)\s+)*(?:amig[oa]s?\s*)?(?:tambem)?\s*$/);
  corta(/\b(?:com|junto com)\s+(?:(?:o|a|os|as|meu|minha|meus|minhas)\s+)*(?:amig[oa]s?)?\s*(?:e\s+(?:o|a)\s*)*$/);
  corta(/\b(?:pra|para) (?:mim|eu)\b/); corta(/\bpor favor\b/); corta(/\b(?:por favor|pfv)$/);
  const m = LIMPA_INICIO.exec(ts); if (m && m[0].length) { t = t.slice(m[0].length); ts = low(t); }
  for (let i = 0; i < 4; i++) {
    t = t.replace(/^(?:e|de|do|da|no|na|nos|nas|em|com|as|às|a|o|os|para|pra|pro|um|uma|que|tambem|também|ai|aí|dia|ate|até)\s+/i, '').replace(/\s+(?:e|de|do|da|no|na|em|com|as|às|para|pra|pro|o|a|que|tambem|também|por favor|ok|ai|aí|dia|ate|até|horas?|hrs?|h)$/i, '').replace(/^[\s,.;:!-]+|[\s,.;:!?-]+$/g, '').trim();
  }
  return cap(t.slice(0, 120));
}

/* separa o pedido em pedaços (", ", " e ", ";", ".", "também", "depois") guardando a posição no texto */
function divide(c) {
  const s = low(c), out = [];
  const re = /\s+(?=(?:observac(?:ao|oes)|obs)\s*[:-])|\s*[;\n]\s*|[.!?]+\s+|\s*,(?!(?<=\d,)\d)\s*(?:e\s+)?(?:tambem\s+|depois\s+)?|\s+e\s+(?:tambem\s+|depois\s+|ai\s+)?|\s+(?:tambem|depois|alem disso|e ai)\s+(?=(?:marca|marque|agenda|agende|coloca|coloque|cria|crie|anota|anote|lembra|me lembra|bota|poe|adiciona|desativa|desative|ativa|ative|liga|ligue|desliga|desligue|muda|mude|troca|troque|tira|tire|quero|preciso))/g;
  let i = 0, m;
  while ((m = re.exec(s))) { if (m.index > i) out.push({ c: c.slice(i, m.index), sep: m[0] }); i = m.index + m[0].length; if (!m[0].length) re.lastIndex++; }
  if (i < c.length) out.push({ c: c.slice(i), sep: '' });
  return out.map((p) => ({ ...p, c: p.c.trim() })).filter((p) => p.c);
}
const VERBO_AJ = /^(?:(?:e|tambem|ai)\s+)*(?:(?:eu\s+)?(?:quero|queria)\s+(?:que\s+)?(?:voce\s+)?)?(?:pode\s+)?(desliga|desligue|desligar|desativa|desative|desativar|tira|tire|tirar|silencia|silencie|liga|ligue|ligar|ativa|ative|ativar|esconde|esconda|mostra|mostre|volta|volte)\b/;

/**
 * o plano do pedido inteiro (ou null quando não há nada para o cérebro fazer)
 * ctx: { hoje: 'AAAA-MM-DD', agora: minutos do dia, amigos: [{ uid, name }], espaco }
 * → { acoes, ajustes, avisos, texto } — `texto` é o pedido já corrigido (os outros caminhos do chat usam ele)
 */
export function planeja(q, ctx = {}) {
  const hoje = ctx.hoje, agora = ctx.agora ?? 12 * 60, amigos = ctx.amigos || [];
  if (!hoje || !String(q || '').trim() || String(q).length > 1200) return null;
  const texto = prenormaliza(corrige(q, { nomes: amigos.map((a) => a.name) }));
  const rel = relato(texto, { hoje, agora, amigos });
  if (rel) return rel;
  const pedacos = divide(texto);
  const itens = []; // { tipo, ... }
  let verboAj = '';
  for (const p of pedacos) {
    const s = low(p.c);
    // ajuste do app ("desativa as animações"); sem verbo, herda o do pedaço anterior ("… e os sons")
    let aj = /\b(marca|marque|agenda|agende)\b/.test(s) && ATIVIDADE.test(s) ? null : entendeAjuste(p.c);
    if (!aj && verboAj && !VERBO_EV.test(s) && !ATIVIDADE.test(s)) aj = entendeAjuste(`${verboAj} ${p.c}`);
    if (aj) { const v = VERBO_AJ.exec(s); if (v) verboAj = v[1]; itens.push({ tipo: 'ajuste', aj, p }); continue; }
    verboAj = '';
    // observação ("coloca nas observações que…", "obs: levar exame", "lembra de levar a chuteira")
    const nota = NOTA.exec(s), levar = LEVAR.exec(s);
    const x = extrai(p.c, s, { hoje, amigos });
    if ((nota && (nota.index === 0 || /^(?:e\s+)?(?:coloca|coloque|bota|poe|ponha|escreve|escreva|anota|anote|adiciona|adicione)\b/.test(s))) || (levar && levar.index === 0 && !x.temData && !x.hora)) {
      let t = nota && !levar ? p.c.slice(nota.index + nota[0].length) : p.c.slice(levar.index + levar[0].length - levar[1].length);
      t = t.replace(/^(?:que\s+)?(?:eu\s+)?(?:tenho|preciso|devo|vou precisar)\s+(?:que\s+|de\s+)?/i, '').trim();
      const alvo = itens.filter((i) => i.tipo === 'evento').find((e) => sa(t).includes(sa(e.titulo).split(' ')[0]) && sa(e.titulo).length > 2);
      itens.push({ tipo: 'nota', texto: cap(t.replace(/[.\s]+$/, '')), alvo, todos: EM_TODOS.test(s) }); continue;
    }
    // amigo ("marca meu amigo Caio também", "chama a Ana nos dois")
    const tit = tituloDe(p.c, s, x.spans);
    if ((x.amigos.length || x.faltou.length) && !x.temData && !x.hora && (!tit || tit.split(' ').length <= 2 && !ATIVIDADE.test(sa(tit)))) {
      itens.push({ tipo: 'amigo', amigos: x.amigos, faltou: x.faltou, todos: EM_TODOS.test(s) }); continue;
    }
    // evento: tem dia/hora, ou um pedido de marcar algo, ou uma atividade conhecida
    if (x.temData || x.hora || x.periodo || VERBO_EV.test(s) || ATIVIDADE.test(s)) {
      if (!tit && !x.local) { itens.push({ tipo: 'solto', x, p }); continue; }
      itens.push({ tipo: 'evento', ...x, titulo: tit || x.local, local: tit ? x.local : '', p }); continue;
    }
    itens.push({ tipo: 'resto', p });
  }
  // pedaço solto gruda no vizinho: "comprar arroz" + "feijão amanhã" = um item só; "às 4" sem título vai pro evento de antes
  for (let i = 0; i < itens.length; i++) {
    const it = itens[i];
    if (it.tipo === 'solto') {
      const ant = [...itens.slice(0, i)].reverse().find((e) => e.tipo === 'evento');
      if (ant) { if (it.x.temData && !ant.temData) { ant.data = it.x.data; ant.temData = true; } if (it.x.hora && !ant.hora) { ant.hora = it.x.hora; ant.ambigua = it.x.ambigua; } }
      itens.splice(i--, 1); continue;
    }
    if (it.tipo !== 'resto') continue;
    const viz = i === 0 ? itens[1] : itens[i - 1];
    if (viz && viz.tipo === 'evento') {
      const junto = i === 0 ? `${it.p.c}${it.p.sep || ' e '}${viz.p.c}` : `${viz.p.c}${viz.p.sep || ' e '}${it.p.c}`;
      const s = low(junto), x = extrai(junto, s, { hoje, amigos });
      Object.assign(viz, { ...x, titulo: tituloDe(junto, s, x.spans) || viz.titulo, p: { c: junto, sep: (i === 0 ? viz : it).p.sep } });
      itens.splice(i--, 1);
    }
  }
  const eventos = itens.filter((i) => i.tipo === 'evento');
  const ajustes = itens.filter((i) => i.tipo === 'ajuste').map((i) => i.aj);
  if (!eventos.length && !ajustes.length) return null;
  const avisos = [];
  // observações e amigos vão para o evento certo (o citado, todos, ou o último antes deles)
  itens.forEach((it, i) => {
    if (it.tipo !== 'nota' && it.tipo !== 'amigo') return;
    const antes = itens.slice(0, i).filter((e) => e.tipo === 'evento');
    const alvos = it.todos ? eventos : it.alvo ? [it.alvo] : antes.length ? [antes[antes.length - 1]] : eventos.slice(0, 1);
    for (const e of alvos) {
      if (it.tipo === 'nota') e.notas = [...(e.notas || []), it.texto];
      else { e.amigos = [...(e.amigos || []), ...it.amigos.filter((a) => !(e.amigos || []).some((b) => b.uid === a.uid))]; e.faltou = [...(e.faltou || []), ...it.faltou]; }
    }
  });
  // dia: herda do evento anterior ("dentista terça às 4 e futebol às 6"); sem nada, hoje (ou amanhã se a hora já passou)
  let ultData = null;
  for (const e of eventos) {
    if (!e.temData && ultData) e.data = ultData;
    else if (!e.temData) {
      if (e.hora) e.data = +e.hora.slice(0, 2) * 60 + +e.hora.slice(3) > agora ? hoje : soma(hoje, 1);
      else { e.data = hoje; e.semDia = true; }
    }
    ultData = e.data;
  }
  const acoes = eventos.map((e) => {
    const cine = /\b(cinema|filme)\b/.test(sa(e.titulo));
    const filme = cine ? (/\b(?:ver|assistir)\s+(?:o\s+|a\s+)?(.{2,60})$/i.exec(e.titulo) || [])[1] || '' : '';
    const titulo = filme ? e.titulo.replace(/\s+(?:ver|assistir)\s+.*$/i, '') || 'Cinema' : e.titulo;
    for (const n of e.faltou || []) avisos.push(`Não achei “${n}” entre os seus amigos. Adicione em Amigos e depois convide pelo evento.`);
    if (e.semDia) avisos.push(`“${titulo}” ficou para hoje porque você não disse o dia. Se for outro, toque em Cancelar e me diga o dia.`);
    return {
      acao: 'pessoal', titulo, data: e.data, ...(e.hora ? { hora: e.hora } : {}), ...(e.notas?.length ? { descricao: e.notas.join('\n') } : {}),
      ...(e.local ? { local: e.local } : {}), ...(filme ? { filme: cap(filme) } : {}), ...(cine ? { cinema: true } : {}),
      ...(e.amigos?.length ? { convidar: e.amigos } : {}), ...(e.ambigua ? { horaAmbigua: true } : {}), ...(e.periodo && !e.hora ? { periodo: e.periodo } : {}),
    };
  });
  return { acoes, ajustes, avisos: [...new Set(avisos)], texto };
}

/** o cérebro deve responder sozinho? (vários pedidos, amigo, observação, lugar, ou ajuste junto com evento) */
export function vale(r) {
  if (!r) return false;
  const n = r.acoes.length + r.ajustes.length;
  return n >= 2 || r.acoes.some((a) => a.convidar || a.descricao || a.local || a.cinema) || (r.acoes.length === 1 && !!r.acoes[0].hora && r.avisos.length === 0);
}

/* ---------- relato: a pessoa conta a história inteira de UM compromisso (falando no microfone) ----------
   "Dia 22 eu vou ter que ir lá em Madureira pra resolver o seguro da minha moto … vou ter que levar CNH,
   documento da moto, boletim de ocorrência … tenho que estar lá às 14h" = UM lembrete com dia, hora, lugar e
   o que levar — nunca três lembretes cortados no meio. Vale quando o texto é longo e só fala de UM dia e UMA hora. */
const todos = (re, s) => { const g = new RegExp(re.source, 'g'); const out = []; let m; while ((m = g.exec(s))) { out.push(m); if (!m[0].length) g.lastIndex++; } return out; };
const DOCS = /\b(cnh|carteira de motorista|carteira de habilitacao|habilitacao|rg|identidade|cpf|crlv|crv|dut|documento d[oa] \w+|documentos? pessoais|boletim de ocorrencia|b\.?\s?o\.?(?=\s|$)|comprovante de \w+(?: e \w+)?|certidao de \w+|carteira de trabalho|titulo de eleitor|passaporte|exames?(?: de \w+)?|receitas?(?: medica| d[oa] \w+)?|laudos?|nota fiscal|contrato|apolice|chave reserva|cartao do sus|carteirinha(?: do plano)?|foto 3x4|fotos? 3 ?x ?4)\b/;
const SIGLA = { cnh: 'CNH', rg: 'RG', cpf: 'CPF', crlv: 'CRLV', crv: 'CRV', dut: 'DUT', bo: 'B.O.', 'b.o.': 'B.O.', 'b.o': 'B.O.', sus: 'SUS' };
/* "documento do carro do carro não dá moto" (ditado: "do carro, não, da moto") → "documento da moto" */
function corrigeFala(t) {
  return t
    .replace(/\b(\w+)(\s+\1\b)+/gi, '$1') // palavra repetida
    .replace(/\b(d[oa]s?|o|a)\s+([\wÀ-ÿ]+)(?:\s+\1\s+\2)*\s+(?:não|nao)\s*,?\s+(?:(d[oa]s?|dá|o|a)\s+)?([\wÀ-ÿ]+)/gi, (m, p1, x, p2, y) => `${p2 ? (/^dá$/i.test(p2) ? 'da' : p2) : p1} ${y}`);
}
function relato(texto, ctx) {
  const s = low(texto), palavras = s.split(/\s+/).filter(Boolean).length;
  if (palavras < 18) return null;
  // vários pedidos de marcar ("marca X … e marca Y") ou mais de um dia/hora: é lista, não relato
  if (todos(/\b(?:marca|marque|agenda|agende|cria|crie|coloca|coloque)\b/, s).length > 1) return null;
  const nDatas = DATAS.reduce((n, [re]) => n + todos(re, s).filter((m) => !/^\s*(?:de|do)\s/.test(m[0])).length, 0);
  const nHoras = todos(/\b(?:as|às|pelas|das)\s+\d{1,2}(?:[:h]\d{2})?\b|\b\d{1,2}(?::\d{2}|h\d{0,2})(?!\/)\b/, s).length;
  if (nDatas > 1 || nHoras > 1) return null;
  const x = extrai(texto, s, ctx);
  if (!x.temData && !x.hora) return null;
  // título: o objetivo ("pra poder resolver o negócio do seguro da minha moto")
  let titulo = '';
  const FIM = String.raw`(?=\s+(?:que|porque|pois|mas|onde|quando|e eu|e ai|ai|entao|e|no|na|em|la|o voo|as|às)\b|[,.;]|$)`;
  const obj = new RegExp(String.raw`\b(?:pra|para)\s+(?:poder\s+|eu\s+)?(resolver|fazer|tratar|pegar|buscar|entregar|assinar|renovar|tirar|pagar|consertar|cuidar d[oa])\s+(.{3,90}?)` + FIM).exec(s)
    || new RegExp(String.raw`\b(?:vou|tenho que|preciso|vou ter que|devo)\s+(?:ir\s+(?:la\s+)?)?(resolver|buscar|pegar|entregar|assinar|renovar|tirar|pagar|consertar|levar)\s+(?!(?:alguns|algumas|os documentos|documentos)\b)(.{3,90}?)` + FIM).exec(s);
  if (obj) {
    let alvo = texto.slice(obj.index + obj[0].length - obj[2].length, obj.index + obj[0].length);
    alvo = corrigeFala(alvo).replace(/^(?:o|a|os|as)\s+/i, '').replace(/^(?:neg[oó]cio|quest[aã]o|parada|coisa|assunto|problema|caso|lance)\s+d[oa]s?\s+/i, '').replace(/\b(?:minha|meu|minhas|meus)\s+/gi, '');
    titulo = cap(`${obj[1]} ${alvo}`.trim());
  }
  if (!titulo) { const a = ATIVIDADE.exec(sa(texto)); if (a) titulo = cap(VK.get(a[1]) || a[1]); }
  if (!titulo) titulo = tituloDe(texto, s, x.spans).split(' ').slice(0, 7).join(' ');
  if (!titulo) return null;
  // lugar: o que extrai() achou, ou um nome próprio depois de "em/no/na" ("lá em Madureira")
  let local = x.local;
  if (!local) {
    const MES = new Set(MESES); const ls = todos(/\b(?:em|no|na|pro|pra)\s+((?:[A-ZÀ-Ý][\wÀ-ÿ'-]+)(?:\s+(?:de|do|da|dos|das)?\s*[A-ZÀ-Ý][\wÀ-ÿ'-]+)*)/, texto);
    const l = ls.find((m) => m.index > 0 && !MES.has(sa(m[1])) && !SEM[sa(m[1])]); if (l) local = l[1];
  }
  // o lugar acaba na primeira palavra que não é nome ("Centro porque eu tô" → "Centro")
  if (local) { const PARA = /^(o|a|os|as|que|porque|pois|eu|to|tô|pra|para|e|com|onde|quando|dela|dele|ai|aí|la|lá|mas|ele|ela|chega|vai|vou|tem|as|às)$/i; const w = local.split(/\s+/); const k = w.findIndex((x, i) => i > 0 && PARA.test(sa(x))); local = (k > 0 ? w.slice(0, k) : w).join(' ').replace(/\s+(?:de|do|da|dos|das)$/i, ''); }
  // o que levar
  const notas = [];
  const lev = /\b(?:levar|trazer|leva|levo|separar|preciso de)\b(?:\s+(?:alguns|algumas|os|as|uns|umas|uns|meus|minhas))?(?:\s+(?:documentos?|coisas|papeis|papeis))?(?:\s+(?:tipo|como|que sao|:))?\s*(.+?)(?=\s+(?:e\s+)?(?:eu\s+)?(?:tenho|preciso|vou|devo)\s+(?:que|de)\b|[.;!?]|$)/.exec(s);
  if (lev) {
    const cru = corrigeFala(texto.slice(lev.index + lev[0].length - lev[1].length, lev.index + lev[0].length));
    const cs = low(cru); const achados = todos(DOCS, cs).map((m) => cru.slice(m.index, m.index + m[0].length));
    const lista = (achados.length ? achados : cru.split(/\s*,\s*|\s+e\s+/)).map((t) => t.trim()).filter((t) => t.length > 1)
      .map((t) => { const k = sa(t).replace(/\s/g, ''); return SIGLA[k] || t.replace(/\b(cnh|rg|cpf|crlv|sus)\b/gi, (w) => w.toUpperCase()); })
      .map((t, i) => (i ? t : cap(t)));
    if (lista.length) notas.push(`Levar: ${[...new Set(lista)].join(', ')}`);
  }
  if (/\breuniao\b/.test(s) && !/reuni/i.test(titulo)) notas.push('Tem reunião lá.');
  notas.push(`O que você disse: “${texto.trim()}”`);
  let data = x.data; const avisos = [];
  if (!x.temData) data = x.hora && +x.hora.slice(0, 2) * 60 + +x.hora.slice(3) <= ctx.agora ? soma(ctx.hoje, 1) : ctx.hoje;
  return { acoes: [{ acao: 'pessoal', titulo: titulo.slice(0, 80), data, ...(x.hora ? { hora: x.hora } : {}), ...(local ? { local } : {}), descricao: notas.join('\n'), ...(x.ambigua ? { horaAmbigua: true } : {}) }], ajustes: [], avisos, texto };
}
