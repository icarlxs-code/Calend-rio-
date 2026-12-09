/* O chat entende a pessoa sem precisar da IA (e sem mandar nada pra fora do aparelho):
   - pedidos de AJUSTE: "muda pro tema escuro", "me chama de Ju", "meu time é o Vasco", "desliga a água",
     "água de 2 em 2 horas", "manda menos mensagens", "esconde o mascote", "desativa a IA";
   - PERGUNTAS sobre os dados dela: "o que tenho amanhã?", "tô livre sexta?", "o que ficou pra trás?",
     "tomei o remédio?", "que horas é o remédio?", "qual minha cadeira no cinema?", "quando cortei o cabelo?",
     "qual meu time?" — e "tomei o remédio" (sem pergunta) já marca a dose;
   - o HUMOR: "tô triste", "hoje tô feliz" vira o "Como você tá?" do dia.
   Puro (sem tela, sem banco): recebe o texto e os dados já lidos, devolve o pedido ou a resposta.
   Quem aplica, confirma e desfaz é o chat (chat-sinc.js). Testado em test/chat-entende.test.js. */
import { TIMES, porTime, semAcento } from '../functions/times.js';
import { assuntoDe, verboDe } from './habitos.js';

/* minúsculas e sem acento, SEM mudar o tamanho do texto (a posição do que foi achado vale no original) */
const low = (s) => [...String(s || '')].map((c) => { const b = c.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase(); return b.length === c.length ? b : c; }).join('');
const prepara = (q) => { const o = String(q || '').replace(/\s+/g, ' ').trim(); return { o, s: low(o) }; };
const semFim = (s) => s.replace(/[\s?!.…,;:]+$/, '');
const cap = (s) => (s ? s.charAt(0).toUpperCase() + s.slice(1) : s);
const PERG = /\?\s*$/;
const QUEM_PERGUNTA = /^(e )?(o que|oque|oq|que|qual|quais|quando|quanto|quantos|quantas|onde|como|cade|sera que|a que horas|que horas|ja|me (diz|fala|mostra|lembra se)|mostra|lista|tem como)\b/;
const PEDE = /\b(marca|marque|marcar|agenda|agende|agendar|anota|anote|anotar|cria|crie|criar|coloca|coloque|colocar|adiciona|adicione|adicionar|me lembra de|me lembre de|lembrete de|cadastra|cadastre|salva|salve|guarda|guarde)\b/;
/* "agenda" como verbo ("agenda isso") é pedido; "minha agenda" não */
const pede = (s) => PEDE.test(s.replace(/\b(minha|na|da|sua|a|de) agenda\b/g, ' '));
const DINHEIRO = /\b(gastei|gasto|gastos|gastar|paguei|pagar|custou|custa|preco|valor|reais|r\$|dinheiro|saldo)\b/;
const CICLO = /\b(menstru\w*|regra|ciclo|fertil|ovul\w*|tpm|colica\w*)\b/;

/* ---------- datas ---------- */
const D = (k) => new Date(`${k}T12:00:00`);
const soma = (k, n) => { const d = D(k); d.setDate(d.getDate() + n); return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`; };
const entre = (a, b) => Math.round((D(b) - D(a)) / 864e5);
const SEM = ['domingo', 'segunda', 'terça', 'quarta', 'quinta', 'sexta', 'sábado'];
const SEMK = ['domingo', 'segunda', 'terca', 'quarta', 'quinta', 'sexta', 'sabado'];
const MES = ['janeiro', 'fevereiro', 'março', 'abril', 'maio', 'junho', 'julho', 'agosto', 'setembro', 'outubro', 'novembro', 'dezembro'];
const dm = (k) => `${+k.slice(8)}/${k.slice(5, 7)}`;
const dExt = (k) => `${+k.slice(8)} de ${MES[+k.slice(5, 7) - 1]}`;
/** "hoje", "amanhã", "sexta (11/12)" */
export const diaTxt = (k, hoje) => { const n = entre(hoje, k); return n === 0 ? 'hoje' : n === 1 ? 'amanhã' : n === -1 ? 'ontem' : n === 2 ? 'depois de amanhã' : `${SEM[D(k).getDay()]} (${dm(k)})`; };
const min = (h) => { const m = /^(\d{1,2}):(\d{2})/.exec(h || ''); return m ? +m[1] * 60 + +m[2] : null; };
const daquiA = (m) => (m < 60 ? `${m} min` : `${Math.floor(m / 60)}h${m % 60 ? String(m % 60).padStart(2, '0') : ''}`);

/** o período que a pergunta fala ("amanhã", "sexta", "essa semana", "dia 15"); null se não fala de dia nenhum */
export function periodoDe(s, hoje) {
  const um = (d, rotulo) => ({ de: d, ate: d, rotulo: rotulo || diaTxt(d, hoje) });
  if (/\bdepois de amanha\b/.test(s)) return um(soma(hoje, 2));
  if (/\bamanha\b/.test(s)) return um(soma(hoje, 1));
  if (/\bontem\b/.test(s)) return um(soma(hoje, -1));
  if (/\b(hoje|agora|hj)\b/.test(s)) return um(hoje);
  const wd = D(hoje).getDay();
  if (/\b(semana que vem|proxima semana|semana seguinte)\b/.test(s)) { const seg = soma(hoje, ((8 - wd) % 7) || 7); return { de: seg, ate: soma(seg, 6), rotulo: 'semana que vem' }; }
  if (/\b(essa|esta|nessa|nesta|da) semana\b|\bsemana toda\b|\bsemana inteira\b/.test(s)) return { de: hoje, ate: soma(hoje, (7 - wd) % 7), rotulo: 'esta semana' };
  if (/\b(fim de semana|final de semana|fds)\b/.test(s)) { const sab = wd === 0 ? soma(hoje, -1) : soma(hoje, (6 - wd + 7) % 7); return { de: wd === 0 ? hoje : sab, ate: soma(sab, 1), rotulo: 'no fim de semana' }; }
  const w = /\b(domingo|segunda|terca|quarta|quinta|sexta|sabado)\b/.exec(s);
  if (w) { const alvo = SEMK.indexOf(w[1]); return um(soma(hoje, (alvo - wd + 7) % 7)); }
  let m = /\bdia (\d{1,2})\b/.exec(s);
  if (m && +m[1] >= 1 && +m[1] <= 31) {
    const [y, mo] = hoje.split('-').map(Number); let ano = y, mes = mo;
    if (+m[1] < +hoje.slice(8)) { mes++; if (mes > 12) { mes = 1; ano++; } }
    const fim = new Date(ano, mes, 0).getDate(), k = `${ano}-${String(mes).padStart(2, '0')}-${String(Math.min(+m[1], fim)).padStart(2, '0')}`;
    return um(k);
  }
  m = /\b(\d{1,2})\/(\d{1,2})\b/.exec(s);
  if (m && +m[2] >= 1 && +m[2] <= 12 && +m[1] >= 1 && +m[1] <= 31) {
    let ano = +hoje.slice(0, 4); const k0 = (a) => `${a}-${String(+m[2]).padStart(2, '0')}-${String(+m[1]).padStart(2, '0')}`;
    if (k0(ano) < soma(hoje, -60)) ano++;
    return um(k0(ano));
  }
  return null;
}

/* =====================================================================
   AJUSTES
   ===================================================================== */
const OFF = /\b(desliga|desligue|desligar|desativa|desative|desativar|tira|tire|tirar|remove|remova|remover|silencia|silencie|silenciar|pausa|pause|pausar|bloqueia|bloqueie|bloquear|desabilita|desabilite|desabilitar|cancela|cancele|cancelar|para de|pare de|parar de|chega de|nao quero mais|nao quero receber|nao me (manda|mande|mandar|avisa|avise|lembra|lembre|pergunta|pergunte)|sem mais)\b/;
const ON = /\b(liga|ligue|ligar|ativa|ative|ativar|reativa|reative|reativar|habilita|habilite|habilitar|volta a|volte a|voltar a|volta com|volte com|pode (voltar a )?(me )?(mandar|avisar|lembrar|perguntar)|quero (voltar a )?receber|manda de novo|me manda de novo|traz de volta|traga de volta)\b/;
const NOTIF = /\b(avisos?|notificac(ao|oes)|lembretes?|mensage(m|ns)|frases?|alertas?|toques?|mandar|mandando|manda|mande|avisar|avisando|lembrar|lembrando|perguntar|perguntando)\b/;
/* dia, hora ou pessoa: é um compromisso específico ("o lembrete do almoço com a Ana"), não o tipo de aviso */
const ESPECIFICO = /\b(com (o|a|os|as|meu|minha)\b|amanha|hoje|segunda|terca|quarta|quinta|sexta|sabado|domingo|dia \d|\d{1,2}h|\d{1,2}:\d{2}|as \d)/;
const ENCHE = /\b(o|a|os|as|de|do|da|dos|das|me|mim|pra|para|por favor|pfv|pf|agora|mais|de novo|novamente|ai|isso|essa|esse|essas|esses|um|uma|tambem|ta|ok|lembrete|lembretes|aviso|avisos|frase|frases|mensagem|mensagens|beber|tomar|ler|receber|sobre)\b/g;
/* [tipo, como a pessoa fala, vale sem palavra de aviso ("desliga a água")] */
const AVISOS = [
  ['agua', /\b(agua|hidrata\w*)\b/, true],
  ['fe', /\b(versiculos?|biblia|biblicos?|biblicas?|palavra de deus|oracao|oracoes|fe)\b/, true],
  ['motivacao', /\b(motivaciona(l|is)|motivacao|animo)\b/, true],
  ['humor', /\b(como (eu )?(estou|to|tou)|como (voce|vc) (ta|esta)|como to|meu humor|humor)\b/, true],
  ['comida', /\b(hora de comer|comida|comer|almoco|jantar|refeic(ao|oes))\b/, false],
  ['manha', /\b(resumo (da manha|de manha|das 8|matinal|do dia)|bom dia)\b/, false],
  ['noite', /\b(resumo da noite|boa noite|o que vem amanha)\b/, false],
  ['ritmo', /\b(ritmos?|dia de costume|cabelo e unha)\b/, false],
  ['levar', /\b(o que levar|antes de sair|pra levar|para levar)\b/, false],
  ['time', /\b(jogos?|futebol|placar(es)?|gols?|time)\b/, false],
  ['story', /\b(stories|story|storys)\b/, false],
  ['amigos', /\b(amigos?|amizades?)\b/, false],
  ['visita', /\b(visitas?|quem (me )?visitou|quem viu (o )?meu perfil)\b/, false],
  ['ranking', /\b(ranking|conquistas?|emblemas?|trofeus?)\b/, false],
  ['dica', /\b(dicas?|coach)\b/, false],
  ['tudo', /\b(notificac(ao|oes)|avisos|mensage(m|ns))\b/, true],
];
export const NOME_AVISO = {
  agua: 'o lembrete de água', fe: 'os versículos', motivacao: 'as frases motivacionais', humor: 'a pergunta “como você tá?”',
  comida: 'o aviso da hora de comer', manha: 'o resumo da manhã', noite: 'o boa-noite com o que vem amanhã', ritmo: 'os avisos dos seus ritmos (cabelo, unha…)',
  levar: 'o aviso do que levar antes de sair', time: 'os avisos dos jogos do seu time', story: 'os avisos de stories', amigos: 'os avisos de amigos',
  visita: 'o aviso de visitas no perfil', ranking: 'os avisos de ranking e conquistas', dica: 'as dicas do dia', lembretes: 'os lembretes dos seus compromissos', tudo: 'as mensagens extras',
};

function avisoDe(s) {
  const off = OFF.test(s), on = !off && ON.test(s);
  if (!off && !on) return null;
  const f = semFim(s);
  if (/^(desliga|desligue|desativa|desative|silencia|silencie|pausa|pause|tira|tire)( todos)?( os)? lembretes( de compromissos?| dos compromissos| de horario| dos horarios)?$/.test(f)) return { k: 'aviso', cat: 'lembretes', liga: false };
  if (/^(liga|ligue|ativa|ative|reativa|reative|volta|volte)( todos)?( os)? lembretes( de compromissos?| dos compromissos| de horario| dos horarios)?( de volta| de novo)?$/.test(f)) return { k: 'aviso', cat: 'lembretes', liga: true };
  if (ESPECIFICO.test(s)) return null;
  const tem = NOTIF.test(s);
  for (const [cat, re, solto] of AVISOS) {
    const m = re.exec(s); if (!m) continue;
    if (tem) return { k: 'aviso', cat, liga: on };
    if (!solto) continue;
    // sem palavra de aviso, só quando a frase é curtinha ("desliga a água", "tira os versículos")
    const resto = s.replace(OFF, ' ').replace(ON, ' ').replace(re, ' ').replace(ENCHE, ' ').replace(/[^a-z0-9 ]/g, ' ').trim().split(/\s+/).filter(Boolean);
    if (resto.length <= 1) return { k: 'aviso', cat, liga: on };
  }
  return null;
}

/* água de quanto em quanto tempo ("de 2 em 2 horas", "a cada 1h30", "de hora em hora") */
export const AGUA_OPC = [60, 90, 120, 150, 180, 240];
function aguaIntervalo(s) {
  if (!/\bagua\b/.test(s)) return null;
  let m, v = null;
  if (/\bde hora em hora\b|\ba cada hora\b|\btoda hora\b/.test(s)) v = 60;
  else if (/\b(de meia em meia hora|a cada meia hora|a cada 30 ?min\w*)\b/.test(s)) v = 30;
  else if ((m = /\b(?:de|a cada) (\d{1,2}) ?h ?(\d{2})\b/.exec(s))) v = +m[1] * 60 + +m[2];
  else if ((m = /\b(?:de|a cada) (uma|1|duas|2|tres|3) hora(?:s)? e meia\b/.exec(s))) v = ({ uma: 1, duas: 2, tres: 3 }[m[1]] || +m[1]) * 60 + 30;
  else if ((m = /\b(?:de|a cada) (\d{1,2})(?:[,.](\d))? ?(?:em \d{1,2}(?:[,.]\d)? ?)?(h|hs|hrs?|horas?)\b/.exec(s))) v = Math.round((+m[1] + (m[2] ? +m[2] / 10 : 0)) * 60);
  else if ((m = /\bde (\d{1,2}) em \1\b/.exec(s))) v = +m[1] * 60;
  else if ((m = /\b(?:de|a cada) (uma|duas|tres|quatro)(?: em (?:uma|duas|tres|quatro))? horas?\b/.exec(s))) v = { uma: 60, duas: 120, tres: 180, quatro: 240 }[m[1]];
  else if ((m = /\b(?:de|a cada) (\d{2,3}) ?(?:em \d{2,3} ?)?(min|minutos)\b/.exec(s))) v = +m[1];
  if (!v || v > 600) return null;
  const cada = AGUA_OPC.reduce((a, b) => (Math.abs(b - v) < Math.abs(a - v) ? b : a));
  return { k: 'agua', cada, pedido: v };
}

/* como o Lembra te chama / o nome do perfil */
const NAO_NOME = /^(novo|nova|volta)\b|\b(amanha|hoje|depois|mais tarde|cedo|quando|lembr\w*|acordar|avisar|horas?|minutos?|dia|semana|agenda)\b/;
function nomeOk(v, maxPal = 3) {
  const w = v.split(' ').filter(Boolean);
  if (!w.length || w.length > maxPal || v.length > (maxPal > 3 ? 60 : 30)) return null;
  if (/\d|@|https?:|www\.|[<>{}[\]]/i.test(v) || !/\p{L}/u.test(v)) return null;
  const l = low(v);
  if (/^(nada|ninguem|nenhum|isso|aquilo|voce|vc|eu|mim|outro|outra)$/.test(l) || NAO_NOME.test(l)) return null;
  return v === v.toLowerCase() ? w.map((x) => (x.length > 2 || w.length === 1 ? cap(x) : x)).join(' ') : v;
}
const limpaValor = (v) => v
  .replace(/[\p{Extended_Pictographic}\u{FE0F}\u{200D}]+/gu, ' ')
  .replace(/[\s,;:]+(por favor|pfv|pf|obrigad[oa]|valeu|ta bom|ta|ok|blz|beleza|agora)[\s.!?]*$/i, '')
  .replace(/^["'“”‘’«»]+|["'“”‘’«»]+$/g, '')
  .replace(/[\s.!?,;:…"'“”‘’]+$/g, '')
  .replace(/\s+/g, ' ').trim();
function nomeDe(o, s) {
  const tenta = (re, campo, maxPal) => {
    const m = re.exec(s); if (!m) return null;
    const bruto = limpaValor(o.slice(m.index + m[0].length)), v = nomeOk(bruto, maxPal);
    if (v) return { k: 'nome', campo, para: v };
    // "me chama de novo amanhã", "me chama às 8h": não é nome; nome comprido demais: explica como pedir
    return /^[\p{L} '-]+$/u.test(bruto) && !NAO_NOME.test(low(bruto)) && bruto.split(' ').length > maxPal ? { k: 'nome', campo, invalido: true } : null;
  };
  return tenta(/\b(muda|mude|mudar|troca|troque|trocar|altera|altere|alterar) (o )?meu nome completo (para|pra) /, 'name', 6)
    || tenta(/\bmeu nome completo (e|eh|agora e) /, 'name', 6)
    || tenta(/\b(me cham(a|e|ar|em)|chama-me|chame-me) de /, 'nickname', 3)
    || tenta(/\bmeu apelido (e|eh|agora e|vai ser|sera) /, 'nickname', 3)
    || tenta(/\b(muda|mude|mudar|troca|troque|trocar|altera|altere|alterar) (o )?(meu )?(nome|apelido) (para|pra|pro) /, 'nickname', 3)
    || tenta(/^(oi,? |ola,? )?(o )?meu nome (e|eh|agora e) /, 'nickname', 3);
}

/* time */
const limpaTime = (t) => semAcento(t).replace(/\b(fc|ec|sc|futebol clube|clube)\b/g, ' ').replace(/\s+/g, ' ').trim();
/** acha o time pelo que a pessoa escreveu: { L: [times] } — um só = certeza; vários = pergunta qual */
export function timesDe(txt) {
  const w = limpaTime(txt).replace(/^(o|a|os|as) /, '').split(' ').filter(Boolean);
  for (let n = Math.min(4, w.length); n >= 1; n--) {
    const k = w.slice(0, n).join(' '); if (k.length < 3) continue;
    const nota = (t) => { const L = [limpaTime(t.nome), ...t.ap.map(limpaTime), limpaTime(t.sigla)]; return L.includes(k) ? 3 : k.length >= 4 && L.some((x) => x.startsWith(k)) ? 2 : 0; };
    const R = TIMES.map((t) => [nota(t), t]).filter(([x]) => x);
    if (R.length) { const top = Math.max(...R.map(([x]) => x)); return { L: R.filter(([x]) => x === top).map(([, t]) => t) }; }
  }
  return { L: [] };
}
function timeDe(o, s) {
  if (/\b(nao torco (pra|para|por) (nenhum|ninguem|time nenhum)|nao tenho time|nao torco pra time|(tira|remove|apaga|tire|remova) (o )?meu time|sem time)\b/.test(s)) return { k: 'time', para: '' };
  const re = /\b(meu time (do coracao )?(e|eh|agora e|vai ser|sera)|torco (pro|pra|para o|para a|pelo|pela|para)|(sou|virei) (torcedor|torcedora) (do|da|de)|(muda|mude|mudar|troca|troque|trocar|altera|altere) (o )?meu time (para|pra|pro)) /;
  const m = re.exec(s); if (!m) return null;
  const { L } = timesDe(limpaValor(o.slice(m.index + m[0].length)));
  if (!L.length) return null;
  return L.length === 1 ? { k: 'time', para: L[0].id } : { k: 'time', opcoes: L.slice(0, 4).map((t) => t.id) };
}

/* chaves locais do aparelho: animações, sons e piadas */
export const LOCAL = { motion: ['lembra.motion', 'as animações'], sound: ['lembra.sound', 'os sons'], humor: ['lembra.humor', 'as piadas do Lembra'] };
function localDe(s) {
  const k = /\b(animac(ao|oes)|animad[oa]s?|movimentos?|efeitos?)\b/.test(s) ? 'motion' : /\b(som|sons|barulhos?|audio|sonzinho)\b/.test(s) ? 'sound' : /\b(piadas?|trocadilhos?|brincadeiras?|gracinhas?)\b/.test(s) ? 'humor' : '';
  if (!k) return null;
  if (/\b(desliga|desligue|desligar|tira|tire|tirar|sem|para|pare|parar|chega de|nao quero|desativa|desative|desativar|corta|corte|cortar|silencia|muta)\b/.test(s)) return { k: 'local', chave: k, liga: false };
  if (/\b(liga|ligue|ligar|volta|volte|voltar|ativa|ative|ativar|quero|bota|coloca|traz)\b/.test(s)) return { k: 'local', chave: k, liga: true };
  return null;
}
/* mascote, IA, tema e quantidade de mensagens */
const MASC = /\b(mascote|mascotinho|sininho|bonequinho|bichinho|personagem|(o|do|esse|este) lembra(zinho)?(?! de))\b/;
function mascoteDe(s) {
  if (!MASC.test(s)) return null;
  if (/\b(esconde|esconda|esconder|desliga|desligue|desligar|tira|tire|tirar|some com|sumir com|remove|remova|oculta|oculte|desativa|desative|desativar|nao quero (mais )?(ver )?|chega de|para de aparecer)\b|\b(atrapalh\w*|incomod\w*|chato|irritante)\b/.test(s)) return { k: 'mascote', liga: false };
  if (/\b(mostra|mostre|mostrar|liga|ligue|ligar|volta|volte|voltar|traz|traga|trazer|ativa|ative|ativar|aparece|aparecer|cade|quero (o|ver o|de volta))\b/.test(s)) return { k: 'mascote', liga: true };
  return null;
}
function iaDe(s) {
  if (!/\b(a ia|a i\.a\.?|inteligencia artificial)\b/.test(s)) return null;
  if (OFF.test(s)) return { k: 'ia', liga: false };
  if (ON.test(s)) return { k: 'ia', liga: true };
  return null;
}
function temaDe(s) {
  const tema = /\b(tema|modo|aparencia|visual)\b/.test(s), app = /\b(app|aplicativo|tela|fundo)\b/.test(s);
  if (!tema && !app) return null;
  const achados = [[/\b(escuro|escura|noturno|dark|preto|preta|black)\b/, 'dark'], [/\b(claro|clara|light|branco|branca|diurno)\b/, 'light'], [/\b(automatico|automatica|auto|do sistema|do celular|do aparelho|igual ao celular|segue o celular)\b/, 'auto']]
    .map(([re, v]) => { const m = re.exec(s); return m ? [m.index, v] : null; }).filter(Boolean).sort((a, b) => b[0] - a[0]);
  const verbo = /\b(muda|mude|mudar|troca|troque|trocar|coloca|coloque|bota|poe|deixa|deixe|ativa|ative|liga|ligue|usa|use|quero|prefiro|volta|volte|fica|desliga|tira|tire|desativa)\b/.test(s);
  if (!achados.length) return tema && verbo && /\b(tema|aparencia|cor(es)?)\b/.test(s) ? { k: 'tema', opcoes: true } : null;
  if (!tema && !verbo) return null;
  let para = achados[0][1];
  if (/\b(desliga|tira|tire|desativa)\b/.test(s) && para !== 'auto') para = para === 'dark' ? 'light' : 'dark'; // "tira o modo escuro"
  return { k: 'tema', para };
}
function freqDe(s) {
  if (/\b(manda|mande|envia|envie|quero|pode mandar) menos\b|\bmenos (mensage\w*|notifica\w*|avisos?|frases?)\b|\b(mensage\w*|notifica\w*|avisos?) demais\b|\bmuit[oa]s? (mensage\w*|notifica\w*|avisos?)\b/.test(s)) return { k: 'freq', para: 'calma' };
  if (/\b(manda|mande|envia|envie|quero|pode mandar) mais (mensage\w*|notifica\w*|avisos?|frases?)\b|\bmais (mensage\w*|notifica\w*|frases?)\b/.test(s)) return { k: 'freq', para: 'alta' };
  return null;
}

/** o pedido de ajuste que está na frase (ou null) */
export function entendeAjuste(q) {
  const { o, s } = prepara(q);
  if (!s || s.length > 200 || /\n/.test(String(q || '').trim())) return null;
  return aguaIntervalo(s) || nomeDe(o, s) || timeDe(o, s) || localDe(s) || mascoteDe(s) || iaDe(s) || temaDe(s) || freqDe(s) || avisoDe(s);
}

const TEMA_NOME = { dark: 'escuro', light: 'claro', auto: 'automático (segue o celular)' };
const nomeTime = (id) => porTime(id)?.nome || id;
const FEM = new Set(['Ponte Preta', 'Portuguesa', 'Chapecoense', 'Tuna Luso', 'Desportiva']);
const deTime = (id) => { const n = nomeTime(id); return `${FEM.has(n) ? 'a' : 'o'} ${n}`; };
const pro = (id) => (FEM.has(nomeTime(id)) ? 'pra' : 'pro');

/**
 * o texto do cartão de confirmação: { titulo, detalhe, feito, ja } — `ja` quando já está do jeito pedido
 * @param estado { tema, nickname, name, teamId, avisos: { agua: bool… }, mascote: bool, ia: true|false|null, freq, waterEvery, temTime }
 */
export function textoAjuste(a, e = {}) {
  const av = e.avisos || {};
  switch (a.k) {
    case 'tema':
      if (a.opcoes) return { titulo: 'Qual tema você quer?', detalhe: `Agora: ${TEMA_NOME[e.tema || 'auto']}`, opcoes: [['light', 'Claro'], ['dark', 'Escuro'], ['auto', 'Automático']] };
      if ((e.tema || 'auto') === a.para) return { ja: `O tema já está ${TEMA_NOME[a.para]} ${a.para === 'dark' ? '🌙' : '☀️'}` };
      return { titulo: `Mudar o tema para ${cap(TEMA_NOME[a.para])}?`, detalhe: `Agora: ${TEMA_NOME[e.tema || 'auto']}`, feito: a.para === 'dark' ? 'Tema escuro ligado 🌙' : a.para === 'light' ? 'Tema claro ligado ☀️' : 'Tema automático: segue o celular' };
    case 'nome':
      if (a.invalido) return { ja: a.campo === 'name' ? 'Não entendi o nome. Escreve assim: “meu nome completo é Ana Souza”.' : 'Não entendi o apelido 🤔 Escreve assim: “me chama de Ju” (até 3 palavras, sem números).' };
      if (a.campo === 'name') return (e.name || '') === a.para ? { ja: `Seu nome no perfil já é “${a.para}” ✓` } : { titulo: `Mudar seu nome no perfil para “${a.para}”?`, detalhe: 'É o nome que seus amigos veem', feito: `Nome do perfil: ${a.para} ✓` };
      if ((e.nickname || '') === a.para) return { ja: `Eu já te chamo de ${a.para} 💛` };
      return { titulo: `Te chamar de “${a.para}”?`, detalhe: e.nickname ? `Hoje eu te chamo de “${e.nickname}”` : 'No app e nas mensagens', feito: `Combinado, ${a.para}! Agora é assim que eu te chamo 💛` };
    case 'time':
      if (a.opcoes) return { titulo: 'Qual deles é o seu?', detalhe: 'Toque no seu time', opcoes: a.opcoes.map((id) => [id, nomeTime(id)]) };
      if (!a.para) return e.teamId ? { titulo: 'Tirar o seu time?', detalhe: `Hoje: ${nomeTime(e.teamId)} · os avisos de jogos param`, feito: 'Pronto: sem time por aqui. Se quiser voltar, é só dizer “meu time é o …”' } : { ja: 'Você já está sem time escolhido.' };
      if (e.teamId === a.para) return { ja: `Você já torce ${pro(a.para)} ${nomeTime(a.para)} ⚽` };
      return { titulo: `Seu time agora é ${deTime(a.para)}?`, detalhe: e.teamId ? `Hoje: ${nomeTime(e.teamId)} · eu te aviso dos jogos` : 'Eu te aviso dos jogos e comemoro com você', feito: `${nomeTime(a.para)} no coração! ⚽ Te aviso dos jogos.` };
    case 'local': {
      const n = LOCAL[a.chave]?.[1] || 'isso', on = (e.local || {})[a.chave] !== false;
      if (on === a.liga) return { ja: `${n[0].toUpperCase() + n.slice(1)} já estão ${a.liga ? 'ligad' : 'desligad'}${/^as/.test(n) ? 'as' : 'os'} ✓` };
      return { titulo: `${a.liga ? 'Ligar' : 'Desligar'} ${n}?`, detalhe: 'Só neste aparelho · dá pra mudar em Ajustes', feito: `Pronto: ${n} ${a.liga ? 'ligad' : 'desligad'}${/^as/.test(n) ? 'as' : 'os'} ✓` };
    }
    case 'mascote':
      if (!!e.mascote === a.liga) return { ja: a.liga ? 'O mascote já está na tela 👋' : 'O mascote já está escondido 😉' };
      return a.liga ? { titulo: 'Trazer o mascote de volta?', detalhe: 'Ele aparece na tela e fala com você', feito: 'O Lembra voltou! 👋' } : { titulo: 'Esconder o mascote?', detalhe: 'Ele some da tela, mas continua cuidando da sua agenda', feito: 'Mascote escondido. Pra voltar, é só pedir 😉' };
    case 'ia':
      if (a.liga && e.ia === true) return { ja: 'A inteligência artificial já está ativada.' };
      if (!a.liga && e.ia !== true) return { ja: 'A inteligência artificial já está desativada: nada é enviado para ela.' };
      return a.liga ? { titulo: 'Ativar a inteligência artificial?', detalhe: 'Antes eu te mostro o que é enviado e como funciona', feito: 'Pronto' } : { titulo: 'Desativar a inteligência artificial?', detalhe: 'Nada mais é enviado para ela. O app continua funcionando', feito: 'IA desativada: nada mais é enviado para ela' };
    case 'freq': {
      const N = { calma: 'menos mensagens (a cada 3–4h)', alta: 'mais mensagens (a cada 1h30)', normal: 'o normal (a cada 1h30–2h30)' };
      if ((e.freq || 'normal') === a.para) return { ja: `Já está assim: ${N[a.para]} ✓` };
      return { titulo: a.para === 'calma' ? 'Mandar menos mensagens?' : 'Mandar mais mensagens?', detalhe: `Mensagens de ânimo: ${N[a.para]}. Os lembretes dos compromissos não mudam`, feito: a.para === 'calma' ? 'Combinado: vou mandar menos mensagens 💛' : 'Combinado: vou mandar mais mensagens ✨' };
    }
    case 'agua': {
      const t = (m) => (m % 60 ? `${Math.floor(m / 60)}h${m % 60}` : `${m / 60}h`);
      if (av.agua && (e.waterEvery || 180) === a.cada) return { ja: `O lembrete de água já está de ${t(a.cada)} em ${t(a.cada)} 💧` };
      const aviso = a.pedido < 60 ? ' (o menor intervalo é de 1 em 1 hora)' : '';
      return { titulo: `Lembrar da água de ${t(a.cada)} em ${t(a.cada)}?`, detalhe: `Entre a hora que você acorda e a que dorme${aviso}`, feito: `Água de ${t(a.cada)} em ${t(a.cada)}, com frases diferentes a cada vez 💧` };
    }
    case 'aviso': {
      const nome = NOME_AVISO[a.cat] || 'esse aviso';
      if (a.cat === 'time' && !e.teamId) return { ja: 'Você ainda não escolheu um time. É só dizer: “meu time é o …”' };
      const pl = /^(os|as) /.test(nome), suf = /^as /.test(nome) ? 'as' : /^os /.test(nome) ? 'os' : /^a /.test(nome) ? 'a' : 'o';
      if (a.cat !== 'tudo' && av[a.cat] === a.liga) return { ja: `${cap(nome)} já ${pl ? 'estão' : 'está'} ${a.liga ? 'ligad' : 'desligad'}${suf} ✓` };
      if (a.cat === 'tudo') return a.liga
        ? { titulo: 'Ligar as mensagens de novo?', detalhe: 'Água, ânimo, resumos, ritmos e avisos de amigos e do time', feito: 'Mensagens ligadas de novo ✨' }
        : { titulo: 'Silenciar as mensagens extras?', detalhe: 'Água, ânimo, versículos, resumos, dicas, amigos e jogos param. Os lembretes dos seus compromissos e remédios continuam', feito: 'Silenciei as mensagens extras. Os lembretes dos compromissos continuam 🔕' };
      if (a.cat === 'lembretes' && !a.liga) return { titulo: 'Desligar os lembretes dos compromissos?', detalhe: 'Atenção: sem isso eu não te aviso na hora dos seus compromissos', feito: 'Lembretes desligados. Pra voltar: “liga os lembretes”' };
      return { titulo: `${a.liga ? 'Ligar' : 'Desligar'} ${nome}?`, detalhe: a.liga ? 'Dá pra desligar quando quiser' : 'Dá pra ligar de novo quando quiser', feito: `${cap(nome)} ${a.liga ? 'ligad' : 'desligad'}${suf} ✓` };
    }
    default: return null;
  }
}

/* =====================================================================
   PERGUNTAS
   ===================================================================== */
const REM = /\b(remedios?|medicament\w*|pilulas?|comprimidos?|capsulas?|anticoncepcional)\b/;
const CINE = /\b(cinema|filme|ingresso|sessao|poltrona|cadeira|assento|pipoca)\b/;
const PERG_AG = /^(e )?(o que|oque|oq|q|que|qual|quais) (e que )?(eu )?(tenho|tem|vou ter|temos|ha|rola|vai rolar|esta marcado|ta marcado|eu marquei|marquei)\b/;
const PERG_AG2 = /^(e )?(eu )?(tenho|tem|ha) (algo|alguma coisa|algum compromisso|compromissos?|coisas?|agenda|lembretes?|eventos?|nada)\b/;
const MINHA = /\b(minha agenda|meus compromissos|meus lembretes|minha programacao|meu dia|minha semana)\b/;
const LIVRE = /^(e )?(eu )?(estou|to|tou|fico|vou estar|vou ficar|estarei|ficarei) (livre|desocupad\w*|ocupad\w*|de folga)\b|\btenho (tempo|horario) livre\b/;
const FIZ = /^(e )?(o que|oque|oq) (eu )?(ja )?(fiz|conclui|terminei|resolvi)\b/;
const FALTA = /^(e )?(o que|oque|oq) (ainda )?(falta|ta faltando|esta faltando|tem pendente|ta pendente|esta pendente|resta)\b/;
const ATRASO = /\b(atrasad[oa]s?|ficou pra tras|ficaram pra tras|deixei pra tras|esqueci de fazer|deixei de fazer)\b/;
const PROX = /\b(qual|o que) (e )?(o |a )?(meu |minha )?proxim[oa]\b|\bo que vem agora\b|\bqual o proximo\b/;
const HUMORES = [
  ['feliz', /\b(feliz|alegre|contente|animad[oa]|radiante|felizona|felizao)\b/],
  ['cansado', /\b(cansad[oa]|exaust[oa]|esgotad[oa]|morto de cansaco|morta de cansaco|sem energia|com sono)\b/],
  ['preocupado', /\b(preocupad[oa]|ansios[oa]|nervos[oa]|tens[oa]|aflit[oa]|estressad[oa])\b/],
  ['triste', /\b(triste|chatead[oa]|mal|pra baixo|deprimid[oa]|sozinh[oa]|desanimad[oa]|magoad[oa]|na bad)\b/],
  ['bem', /\b(bem|de boa|tranquil[oa]|ok|suave|na paz)\b/],
];

/** o humor que a pessoa contou ("tô triste hoje", "estou bem cansada") → 'feliz' | 'bem' | 'cansado' | 'preocupado' | 'triste' | null */
export function entendeHumor(q) {
  const s = semFim(prepara(q).s);
  if (!s || s.length > 80) return null;
  if (/^(eu )?nao (estou|to|tou|me sinto|ando) (muito |tao |nada )?bem\b/.test(s)) return 'triste';
  const m = /^(hoje |eu |hoje eu |aqui |por aqui )?(estou|to|tou|me sinto|me sentindo|ando|acordei|tô) (hoje |meio |muito |um pouco |bem |tao |super |mega |demais )*(.+)$/.exec(s);
  if (!m) return null;
  const resto = m[4];
  if (/\b(livre|ocupad\w*|de folga|indo|chegando|saindo|em casa|trabalhando|com fome|atrasad\w*|aqui|pront[oa])\b|\b(no|na) (trabalho|escola|faculdade|rua|casa|academia|onibus|carro|mercado|shopping|caminho|transito|fila|aula|igreja|hospital|medico)\b/.test(resto)) return null;
  for (const [k, re] of HUMORES) if (re.test(resto) && resto.split(' ').length <= 5) return k;
  return null;
}

/**
 * a pergunta sobre os dados da pessoa (ou null): { k: 'agenda'|'atrasados'|'proximo'|'remedios'|'cinema'|'ritmo'|'time'|'nome'|'tema'|'ajuda', … }
 * @param o.remedios nomes dos remédios dela ("tomei a losartana" também é remédio)
 */
export function entendeConsulta(q, hoje, { remedios = [] } = {}) {
  const { s: s0 } = prepara(q), s = semFim(s0), perg = PERG.test(s0) || QUEM_PERGUNTA.test(s);
  if (!s || s.length > 160) return null;
  if (/^(ajuda|help|socorro|comandos|o que (voce|vc) (sabe|pode|consegue) fazer|como (voce|vc) funciona|o que da pra (fazer|pedir)|o que eu posso (te )?pedir|o que (voce|vc) faz)$/.test(s)) return { k: 'ajuda' };
  if (/\b(qual|quem) (e )?(o )?meu time\b|\bpra (qual|que) time (eu )?torco\b|\bqual time (eu )?torco\b/.test(s)) return { k: 'time' };
  if (/\bcomo (voce|vc) me chama\b|\bqual (e )?(o )?meu (apelido|nome)\b/.test(s)) return { k: 'nome' };
  if (/^(qual|que) (e )?(o )?tema\b|\bque tema (ta|esta)\b/.test(s)) return { k: 'tema' };
  if (DINHEIRO.test(s)) return null; // dinheiro: o Financeiro responde
  // remédios: "tomei o remédio" (marca), "tomei o remédio?" (confere), "que horas…", "quantos comprimidos…", "quais remédios…"
  const pal = (n) => low(n).split(/[^a-z0-9]+/).filter((x) => x.length >= 4 && !/^(comprimido|capsula|gotas|mg|ml)$/.test(x));
  const pelo = remedios.some((n) => pal(n).some((w) => new RegExp(`\\b${w}\\b`).test(s)));
  if ((REM.test(s) || pelo) && !pede(s)) {
    if (/^(eu )?(ja )?tomei\b/.test(s) && !PERG.test(s0) && !/^ja tomei\b.*\b(hoje|de hoje)\b.*\?/.test(s0)) return { k: 'remedios', modo: 'marcar', s };
    if (/\b(tomei|tomou|tomada|tomadas|tomado)\b/.test(s)) return { k: 'remedios', modo: 'tomei', s };
    if (!perg && !/^(meus|minha lista de|lista de|os) remedios$/.test(s)) return null;
    if (/\b(quantos?|quantas?) (comprimidos?|capsulas?|pilulas?|doses?|unidades?|cartelas?|remedios? (ainda )?(tenho|restam|sobraram))\b|\bestoque\b|\b(acaba|vai acabar|termina|repor)\b/.test(s)) return { k: 'remedios', modo: 'estoque', s };
    if (/\b(que horas|qual (o )?horario|horario|a que horas|quando)\b/.test(s)) return { k: 'remedios', modo: 'hora', s };
    return { k: 'remedios', modo: 'lista', s };
  }
  // cinema: "qual minha cadeira?", "quando é o cinema?", "qual filme vou ver?"
  if (CINE.test(s) && perg && !pede(s)) {
    const modo = /\b(cadeira|poltrona|assento|lugar)\b/.test(s) ? 'cadeira' : /\bsala\b/.test(s) ? 'sala' : /\bcodigo\b/.test(s) ? 'codigo' : /\b(qual|que) filme\b/.test(s) ? 'filme' : /\b(levar|leva)\b/.test(s) ? 'levar' : /\b(que horas|quando|que dia|a que horas)\b/.test(s) ? 'quando' : /\b(onde|qual cinema|que cinema)\b/.test(s) ? 'onde' : 'tudo';
    return { k: 'cinema', modo };
  }
  // ritmos: "quando cortei o cabelo?", "quando devo fazer a unha?", "de quanto em quanto tempo vou ao dentista?"
  const a = assuntoDe(s), ASSUNTOS = new Set(['cabelo', 'unha', 'sobrancelha', 'depilacao', 'dentista', 'terapia', 'treino', 'cilios', 'massagem', 'gineco', 'pet']);
  if (a && ASSUNTOS.has(a.chave) && perg && !pede(s)) {
    if (/\b(de quanto em quanto tempo|com que frequencia|a cada quantos dias|qual (e )?meu ritmo|costumo)\b/.test(s)) return { k: 'ritmo', chave: a.chave, nome: a.nome, modo: 'intervalo' };
    if (/\b(devo|tenho que|preciso|vou|e pra|seria|sera|deveria|proxim[oa])\b/.test(s)) return { k: 'ritmo', chave: a.chave, nome: a.nome, modo: 'proximo' };
    if (/\b(quando|que dia|ultima vez|faz quanto tempo|ha quanto tempo)\b/.test(s)) return { k: 'ritmo', chave: a.chave, nome: a.nome, modo: 'quando' };
  }
  if (CICLO.test(s)) return null; // o Meu ciclo responde
  // agenda
  if (ATRASO.test(s) && (perg || /^(mostra|lista|ver)\b/.test(s))) return { k: 'atrasados' };
  if (PROX.test(s)) return { k: 'proximo' };
  const P = periodoDe(s, hoje);
  if (FIZ.test(s)) return { k: 'agenda', modo: 'fiz', ...(P || { de: hoje, ate: hoje, rotulo: 'hoje' }) };
  if (FALTA.test(s)) return { k: 'agenda', modo: 'falta', ...(P || { de: hoje, ate: hoje, rotulo: 'hoje' }) };
  if (LIVRE.test(s) && (perg || P)) return { k: 'agenda', modo: 'livre', ...(P || { de: hoje, ate: hoje, rotulo: 'hoje' }) };
  if (PERG_AG.test(s) && !pede(s)) return { k: 'agenda', modo: 'tem', ...(P || { de: hoje, ate: hoje, rotulo: 'hoje' }) };
  if (PERG_AG2.test(s) && (PERG.test(s0) || /\bnada\b/.test(s)) && !pede(s)) return { k: 'agenda', modo: 'tem', ...(P || { de: hoje, ate: hoje, rotulo: 'hoje' }) };
  if (MINHA.test(s) && (perg || /^(mostra|me mostra|ver|ve|lista|minha agenda|meus compromissos|meus lembretes|minha programacao|minha semana)\b/.test(s)) && !pede(s)) return { k: 'agenda', modo: 'tem', ...(P || (/\bsemana\b/.test(s) ? periodoDe('esta semana', hoje) : { de: hoje, ate: hoje, rotulo: 'hoje' })) };
  return null;
}

/* ---------- respostas ---------- */
const linhaItem = (x, { hoje, agora, comDia = false, proxId = '' }) => {
  const m = min(x.time), late = !x.done && x.date === hoje && m != null && agora != null && m < agora - 10;
  const extra = x.done ? '' : late ? ' · atrasado' : x.id && x.id === proxId && m != null && agora != null && m >= agora ? ` · daqui a ${daquiA(m - agora)}` : '';
  return `- ${x.done ? '✓ ' : ''}${comDia ? `${cap(diaTxt(x.date, hoje))} · ` : ''}${x.time ? `${x.time} · ` : ''}${x.title}${x.onde === 'trabalho' ? ' (trabalho)' : ''}${extra}`;
};
const ordena = (L) => [...L].sort((a, b) => `${a.date}${a.time || '99:99'}`.localeCompare(`${b.date}${b.time || '99:99'}`));
const nCoisas = (n) => (n === 1 ? '1 coisa' : `${n} coisas`);

/**
 * agenda do período: itens = [{ id, date, time, title, done, onde: 'pessoal'|'trabalho' }]
 * @param o { hoje, agora (minutos do dia) }
 */
export function respondeAgenda(c, itens, { hoje, agora = null } = {}) {
  const L = ordena(itens.filter((x) => x.date >= c.de && x.date <= c.ate));
  const um = c.de === c.ate, rot = c.rotulo;
  const lista = (X) => {
    if (um) { const prox = c.de === hoje ? X.find((x) => !x.done && min(x.time) != null && min(x.time) >= (agora ?? 0)) : null; return X.slice(0, 14).map((x) => linhaItem(x, { hoje, agora, proxId: prox?.id })).join('\n') + (X.length > 14 ? `\n… e mais ${X.length - 14}` : ''); }
    const dias = [...new Set(X.map((x) => x.date))], out = []; let n = 0;
    for (const d of dias) { if (n >= 16) break; out.push(`**${cap(diaTxt(d, hoje))}**`); for (const x of X.filter((y) => y.date === d)) { if (n >= 16) break; out.push(linhaItem(x, { hoje, agora })); n++; } }
    return out.join('\n') + (X.length > n ? `\n… e mais ${X.length - n}` : '');
  };
  if (c.modo === 'fiz') { const F = L.filter((x) => x.done); return F.length ? `${cap(rot)} você fez ${nCoisas(F.length)} ✓\n${lista(F)}` : `${cap(rot)} ainda não tem nada marcado como feito.${c.de === hoje && L.length ? ` Tem ${nCoisas(L.length)} na agenda: quando fizer, marca que eu conto 😉` : ''}`; }
  if (c.modo === 'falta') { const P = L.filter((x) => !x.done); return P.length ? `Falta${P.length === 1 ? '' : 'm'} ${nCoisas(P.length)} ${rot === 'hoje' ? 'hoje' : rot}:\n${lista(P)}` : L.length ? `Nada faltando ${rot === 'hoje' ? 'hoje' : rot}: você fez tudo ✓ 🎉` : `${cap(rot)} não tem nada marcado 🙌`; }
  if (!L.length) return c.modo === 'livre' ? `${cap(rot)} você está livre: nada marcado 🙌` : `${cap(rot)} não tem nada marcado 🙌${c.ate >= hoje ? ' Quer marcar alguma coisa? É só me dizer, tipo “dentista às 15h”.' : ''}`;
  const feitos = L.filter((x) => x.done).length;
  if (c.modo === 'livre') {
    const comHora = L.filter((x) => x.time && !x.done);
    return `${cap(rot)} não está ${um ? 'totalmente ' : ''}livre: tem ${nCoisas(L.length)}.\n${lista(L)}${um && comHora.length && comHora.length === L.filter((x) => !x.done).length ? '\nFora desses horários, tá livre.' : ''}`;
  }
  return `${cap(rot)}${um ? '' : ''} você tem ${nCoisas(L.length)}${feitos ? `, ${feitos === 1 ? '1 feita' : `${feitos} feitas`} ✓` : ''}:\n${lista(L)}`;
}

/** o que ficou pra trás: itens = [{ date, time, title, onde }] (já filtrados: não feitos e passados) */
export function respondeAtrasados(itens, { hoje }) {
  if (!itens.length) return 'Nada ficou pra trás. Tá tudo em dia ✓ 🎉';
  const L = ordena(itens);
  return `Ficou${L.length === 1 ? '' : 'ram'} ${nCoisas(L.length)} pra trás:\n${L.slice(0, 12).map((x) => `- ${x.title}${x.onde === 'trabalho' ? ' (trabalho)' : ''} · ${x.date === hoje ? `hoje${x.time ? ` às ${x.time}` : ''}` : diaTxt(x.date, hoje)}`).join('\n')}${L.length > 12 ? `\n… e mais ${L.length - 12}` : ''}\nQuer resolver agora? Dá pra concluir, trazer pra hoje ou remarcar.`;
}

/** o próximo compromisso (a partir de agora) */
export function respondeProximo(itens, { hoje, agora }) {
  const L = ordena(itens.filter((x) => !x.done && (x.date > hoje || (x.date === hoje && (min(x.time) == null || min(x.time) >= agora - 5)))));
  const x = L.find((y) => y.date > hoje || y.time) || L[0];
  if (!x) return 'Não tem nada marcado pela frente. Agenda livre 🙌';
  const m = min(x.time), quando = x.date === hoje && m != null ? `hoje às ${x.time}${m >= agora ? ` (daqui a ${daquiA(m - agora)})` : ''}` : `${diaTxt(x.date, hoje)}${x.time ? ` às ${x.time}` : ''}`;
  return `Seu próximo compromisso: **${x.title}**, ${quando}${x.onde === 'trabalho' ? ' · trabalho' : ''}.`;
}

/**
 * remédios: R = [{ id, nome, dose, horarios, doses: [{ h, s }] (de hoje), ativo, repor: { diasRestam, acaba, repor } | null, estoque }]
 * pilula = { ligada, hora, tomou } (a pílula do Meu ciclo)
 * devolve { texto } ou, no "tomei o remédio", { marcar: { id, h, nome } } / { marcarPilula: true }
 */
export function respondeRemedios(c, R, { hoje, agora, pilula = null } = {}) {
  const alvoDe = () => { const L = R.filter((r) => { const w = low(r.nome || '').split(/[^a-z0-9]+/).filter((x) => x.length >= 4); return w.some((x) => new RegExp(`\\b${x}`).test(c.s || '')); }); return L.length ? L : null; };
  const pede = /\b(pilula|anticoncepcional)\b/.test(c.s || ''), alvo = alvoDe();
  const ativos = R.filter((r) => r.ativo), L = alvo || ativos;
  const hm = (h) => min(h);
  if (c.modo === 'marcar') {
    if (pede && pilula?.ligada) return pilula.tomou ? { texto: 'A pílula de hoje já estava marcada ✓' } : { marcarPilula: true, texto: 'Anotado: pílula de hoje tomada ✓ 💊' };
    const cands = L.flatMap((r) => (r.doses || []).filter((x) => !x.s).map((x) => ({ r, h: x.h, d: Math.abs(hm(x.h) - agora), fut: hm(x.h) - agora })))
      .filter((x) => x.fut <= 120).sort((a, b) => a.d - b.d);
    if (!R.length) return { texto: 'Você ainda não cadastrou remédios. Em Pessoal → Meus remédios dá pra pôr horário, dose e estoque 💊', ir: 'remedios' };
    if (!cands.length) return { texto: L.some((r) => (r.doses || []).length) ? 'Hoje as doses até agora já estão marcadas ✓' : 'Não tem dose para marcar agora.', ir: 'remedios' };
    const x = cands[0];
    return { marcar: { id: x.r.id, h: x.h, nome: x.r.nome }, texto: `Anotado: ${x.r.nome} das ${x.h} ✓ 💊` };
  }
  const pil = pilula?.ligada ? `\n- Pílula${pilula.hora ? ` (${pilula.hora})` : ''}: ${pilula.tomou ? 'tomou ✓' : 'ainda não marcou'}` : '';
  if (!R.length) return pede && pilula?.ligada ? { texto: `Pílula de hoje: ${pilula.tomou ? 'tomou ✓' : `ainda não marcou${pilula.hora ? ` (horário: ${pilula.hora})` : ''}`}` } : { texto: 'Você ainda não cadastrou remédios. Em Pessoal → Meus remédios dá pra pôr horário, dose e estoque, e eu te lembro na hora (sem mostrar o nome na tela bloqueada) 💊', ir: 'remedios' };
  if (c.modo === 'tomei') {
    if (pede && pilula?.ligada && !alvo) return { texto: `Pílula de hoje: ${pilula.tomou ? 'tomou ✓' : `ainda não marcou${pilula.hora ? ` (horário: ${pilula.hora})` : ''}. Se já tomou, me diz “tomei a pílula”`}` };
    const linhas = L.flatMap((r) => (r.doses || []).map((x) => `- ${r.nome} · ${x.h}: ${x.s === 'tomei' ? 'tomou ✓' : x.s === 'pulei' ? 'pulou' : hm(x.h) > agora ? `é daqui a ${daquiA(hm(x.h) - agora)}` : 'ainda não marcou'}`));
    if (!linhas.length) return { texto: `Hoje não tem dose marcada${alvo ? ` de ${alvo[0].nome}` : ''}.${pil ? `\n${pil.trim()}` : ''}` };
    const falta = L.some((r) => (r.doses || []).some((x) => !x.s && hm(x.h) <= agora));
    return { texto: `Hoje:\n${linhas.join('\n')}${pil}${falta ? '\nSe já tomou, me diz “tomei o remédio” que eu marco.' : ''}`, ir: 'remedios' };
  }
  if (c.modo === 'hora') {
    const prox = L.flatMap((r) => (r.doses || []).filter((x) => !x.s && hm(x.h) >= agora - 30).map((x) => ({ r, h: x.h }))).sort((a, b) => hm(a.h) - hm(b.h))[0];
    const horas = L.map((r) => `- ${r.nome}${r.dose ? ` (${r.dose})` : ''}: ${(r.horarios || []).join(', ') || 'sem horário'}`).join('\n');
    return { texto: `${prox ? `Próxima dose: **${prox.r.nome}** às ${prox.h}${hm(prox.h) > agora ? ` (daqui a ${daquiA(hm(prox.h) - agora)})` : ' (agora)'}.\n` : 'Por hoje, as doses já passaram.\n'}Seus horários:\n${horas}${pil}` };
  }
  if (c.modo === 'estoque') {
    const linhas = L.map((r) => (r.repor && r.repor.diasRestam != null ? `- ${r.nome}: dá pra mais ${r.repor.diasRestam} ${r.repor.diasRestam === 1 ? 'dia' : 'dias'}${r.repor.acaba ? ` (até ${dm(r.repor.acaba)})` : ''}${r.repor.repor ? ' · hora de repor' : ''}` : `- ${r.nome}: estoque não informado`));
    return { texto: `Estoque:\n${linhas.join('\n')}${linhas.some((x) => /não informado/.test(x)) ? '\nPra eu calcular, coloque quantos você tem em Meus remédios.' : ''}`, ir: 'remedios' };
  }
  const lin = R.map((r) => { const ds = r.doses || [], t = ds.filter((x) => x.s === 'tomei').length; return `- ${r.nome}${r.dose ? ` (${r.dose})` : ''} · ${(r.horarios || []).join(' e ') || 'sem horário'}${!r.ativo ? ' · pausado' : ds.length ? ` · hoje ${t} de ${ds.length}${t === ds.length ? ' ✓' : ''}` : ''}`; });
  return { texto: `Seus remédios (${R.length}):\n${lin.join('\n')}${pil}`, ir: 'remedios' };
}

/**
 * cinema: L = [{ id, date, time, title, done, filme, local, sala, cadeira, cadeiras, qtd, codigo, levar: [texto] }]
 * devolve { texto, id, date } (o id abre o ingresso)
 */
export function respondeCinema(c, L, { hoje, agora = 0 } = {}) {
  const futuros = ordena(L.filter((x) => !x.done && (x.date > hoje || (x.date === hoje && (min(x.time) == null || min(x.time) >= agora - 150)))));
  const x = futuros[0] || ordena(L.filter((y) => y.date <= hoje && entre(y.date, hoje) <= 30)).pop();
  if (!x) return { texto: 'Não achei cinema marcado na sua agenda 🍿 Quer marcar? Diz por exemplo: “cinema sábado às 19h”.' };
  const passou = !futuros.includes(x), quando = `${diaTxt(x.date, hoje)}${x.time ? ` às ${x.time}` : ''}`;
  const cad = x.cadeiras?.length > 1 ? `cadeiras ${x.cadeiras.join(', ')}` : x.cadeira ? `cadeira ${x.cadeira}` : '';
  const onde = [x.local, x.sala ? `sala ${x.sala}` : ''].filter(Boolean).join(' · ');
  const pre = passou ? `O último cinema foi ${quando}${x.filme ? ` (${x.filme})` : ''}.` : '';
  const lug = x.cadeiras?.length > 1 ? `Suas cadeiras: ${x.cadeiras.join(', ')}` : x.cadeira ? `Sua cadeira: ${x.cadeira}` : '';
  let texto;
  if (c.modo === 'cadeira') texto = lug ? `${lug}${x.sala ? ` · sala ${x.sala}` : ''} 🎟️` : 'Você não anotou a cadeira desse ingresso. Toque em “Ver ingresso” pra completar.';
  else if (c.modo === 'sala') texto = x.sala ? `Sala ${x.sala}${x.local ? ` · ${x.local}` : ''} 🎬` : 'A sala não está anotada nesse ingresso.';
  else if (c.modo === 'codigo') texto = x.codigo ? `Código do ingresso: **${x.codigo}**` : 'O código não está anotado nesse ingresso.';
  else if (c.modo === 'filme') texto = x.filme ? `Você vai ver **${x.filme}** 🍿` : 'O filme não está anotado. Toque em “Ver ingresso” pra escolher.';
  else if (c.modo === 'onde') texto = onde ? `É no ${onde} 📍` : 'O cinema não está anotado nesse ingresso.';
  else if (c.modo === 'levar') texto = x.levar?.length ? `Pra levar: ${x.levar.join(', ')} 🎒` : 'Pra levar: o ingresso (ou o código), carregador e o da pipoca 🍿';
  else texto = [`**${x.filme || x.title}** 🍿`, `${cap(quando)}${onde ? ` · ${onde}` : ''}`, cad ? cap(cad) : '', x.codigo ? `Código: ${x.codigo}` : '', x.levar?.length ? `Pra levar: ${x.levar.join(', ')}` : ''].filter(Boolean).join('\n');
  if (!passou && c.modo !== 'tudo' && c.modo !== 'quando') texto += `\n${x.filme ? `${x.filme} · ` : ''}${quando}`;
  if (!passou && c.modo === 'quando') texto = `Seu cinema é ${quando}${x.filme ? `: **${x.filme}**` : ''}${onde ? ` · ${onde}` : ''} 🍿`;
  return { texto: pre ? `${pre}\n${texto}` : texto, id: x.id, date: x.date };
}

/**
 * ritmos: hist = eventos passados do assunto [{ date, title, done }], futuro = { date, title } | null, h = o hábito (habitos.js) | null
 */
export function respondeRitmo(c, { hist = [], futuro = null, h = null } = {}, { hoje } = {}) {
  const ult = ordena(hist.filter((x) => x.date <= hoje)).pop();
  const ver = verboDe({ chave: c.chave, titulo: ult?.title || h?.titulo || c.nome });
  if (!ult) return `Ainda não achei ${c.nome} na sua agenda. Quando você marcar, eu aprendo de quanto em quanto tempo você costuma ${ver[0]} e te lembro no dia 😉`;
  const ha = entre(ult.date, hoje), haTxt = ha === 0 ? 'hoje' : ha === 1 ? 'ontem' : `há ${ha} dias`;
  const fez = ult.done ? `Você ${ver[1]} em ${dExt(ult.date)} (${haTxt}) ${ver[2]}` : `A última vez marcada foi “${ult.title}”, em ${dExt(ult.date)} (${haTxt})`;
  const ritmo = h ? (h.dia ? `Seu costume: todo mês, perto do dia ${h.dia}${h.aprendido ? '' : ' (palpite: repete uma vez que eu confirmo)'}` : `Seu ritmo: a cada ${h.intervalo} dias${h.aprendido ? '' : ' (palpite)'}`) : '';
  const prox = futuro ? `Já está marcado: “${futuro.title}”, ${diaTxt(futuro.date, hoje)} ✓` : h ? `O próximo seria ${h.previsto === hoje ? 'hoje' : entre(hoje, h.previsto) > 0 ? `em ${dExt(h.previsto)}` : `em ${dExt(h.previsto)} (já passou: quer marcar?)`}` : '';
  if (c.modo === 'intervalo') return h ? `${ritmo}.\n${fez}.${prox ? `\n${prox}.` : ''}` : `${fez}. Ainda não tenho vezes suficientes pra saber seu ritmo: marcando mais uma vez, eu aprendo.`;
  if (c.modo === 'proximo') return prox ? `${prox}.\n${fez}.${ritmo ? `\n${ritmo}.` : ''}` : `${fez}. Ainda não sei seu ritmo: quando marcar de novo, eu aprendo.`;
  return `${fez}.${ritmo ? `\n${ritmo}.` : ''}${prox ? `\n${prox}.` : ''}`;
}

/** perguntas sobre os ajustes: time, nome e tema */
export function respondeAjusteAtual(c, e = {}) {
  if (c.k === 'time') return e.teamId ? `Você torce ${pro(e.teamId)} **${nomeTime(e.teamId)}** ⚽ ${e.avisos?.time ? 'Os avisos dos jogos estão ligados.' : 'Os avisos dos jogos estão desligados (“liga os avisos do time” pra voltar).'}` : 'Você ainda não escolheu um time. É só dizer: “meu time é o …”';
  if (c.k === 'nome') return e.nickname ? `Eu te chamo de **${e.nickname}** 💛 Se quiser outro jeito, é só dizer: “me chama de …”` : 'Ainda não sei como você prefere ser chamado(a). Me diz: “me chama de …”';
  if (c.k === 'tema') return `O tema está **${TEMA_NOME[e.tema || 'auto']}**. Dá pra pedir: “tema escuro”, “tema claro” ou “tema automático”.`;
  return null;
}

export const AJUDA = 'Dá pra pedir do seu jeito:\n**Agenda**\n- “dentista amanhã às 15h”\n- “o que tenho sexta?” · “tô livre sábado?”\n- “o que ficou pra trás?” · “apaga a reunião de segunda”\n**Seus dados**\n- “tomei o remédio?” · “que horas é o remédio?”\n- “qual minha cadeira no cinema?”\n- “quando cortei o cabelo?” · “quanto gastei esse mês?”\n**Ajustes**\n- “tema escuro” · “me chama de Ju”\n- “meu time é o Vasco” · “desliga a água”\n- “água de 2 em 2 horas” · “manda menos mensagens”\n- “esconde o mascote”\nE se mudar de ideia, é só dizer “desfaz”.';
