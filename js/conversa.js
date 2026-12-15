/* 4.1.0: anotar conversando, por texto (a voz é um extra).
   A pessoa escreve do jeito dela ("amanhã recebo meu salário"), o Lembra entende, pergunta só o que falta
   (dia, hora, valor, se repete) e anota com aviso. Tudo aqui é local: nada sai do aparelho e não gasta IA.
   Este arquivo só pensa (sem tela): conversa-ui.js mostra as mensagens e grava o lembrete. */
import { parseQuick, guessCat } from './personal.js';
import { tiraValor, numeroBR, reaisTxt } from './frase-conta.js';
import { todayKey, addDays, dayLabel, fmtTime } from './utils.js';

const MESES = 'janeiro|fevereiro|mar[çc]o|abril|maio|junho|julho|agosto|setembro|outubro|novembro|dezembro';
/** a frase diz QUANDO (dia)? sem isso, o Lembra pergunta em vez de jogar para hoje */
export const DIZ_DIA = new RegExp(String.raw`(^|[^\p{L}])(hoje|amanh[ãa]|depois de amanh[ãa]|segunda|ter[çc]a|quarta|quinta|sexta|s[áa]bado|domingo|dia \d{1,2}|\d{1,2}\/\d{1,2}|semana que vem|pr[óo]xim[oa] semana|m[êe]s que vem|daqui a|tod[oa]s? (?:os |as )?(?:dia|m[êe]s|semana|ano)|${MESES})(?![\p{L}])`, 'iu');
const SEM_HORA = /(sem hor|qualquer hora|n[aã]o tem hora|tanto faz|o dia (?:todo|inteiro)|n[aã]o sei|sem hora|nenhum hor|n[aã]o precisa)/i;
const SIM = /^\s*(sim|s|isso|pode|claro|quero|ok|okay|beleza|blz|bora|com certeza|aham|uhum|certo|exato|positivo|sim,? todo m[eê]s|todo m[eê]s)(?![\p{L}])/iu;
const NAO = /^\s*(n[aã]o|nao|n|nem|deixa|dispenso|sem valor|nada|n[aã]o precisa|s[oó] desta vez|s[oó] essa vez)(?![\p{L}])/iu;
const CANCELA = /^\s*(cancela|cancelar|esquece|deixa pra l[aá]|desiste|desistir|sair|n[aã]o quero mais)(?![\p{L}])/iu;
const PERGUNTA = /^\s*(o que|que dia|quando|qual|quais|quantos?|quantas?|tenho|eu tenho|t[ôo] com|como)\b.*\?\s*$/i;
const VALEU = /^\s*(obrigad[oa]|valeu|vlw|brigad[oa]|show|top|ok|okay|beleza|blz|sim|perfeito|massa|[óo]timo|legal|isso|certo|t[áa] bom|tudo certo)[\s!.]*$/iu;
const MUDA = /^\s*(muda|mude|troca|troque|altera|corrige|na verdade|n[aã]o,? (?:[ée]|era)|era)(?![\p{L}])/iu;
/* contas e ganhos que costumam voltar todo mês */
const MENSAL = /sal[aá]rio|aluguel|mensalidade|fatura|condom[ií]nio|escola|faculdade|internet|plano de sa[uú]de|academia|parcela|pens[aã]o|cart[aã]o|financiamento|luz|[áa]gua|g[aá]s|telefone|celular/i;

const UNI = { zero: 0, um: 1, uma: 1, dois: 2, duas: 2, 'três': 3, tres: 3, quatro: 4, cinco: 5, seis: 6, sete: 7, oito: 8, nove: 9, dez: 10, onze: 11, doze: 12, treze: 13, quatorze: 14, catorze: 14, quinze: 15, dezesseis: 16, dezessete: 17, dezoito: 18, dezenove: 19, vinte: 20, trinta: 30, quarenta: 40, cinquenta: 50, sessenta: 60, setenta: 70, oitenta: 80, noventa: 90, cem: 100, cento: 100, duzentos: 200, trezentos: 300, quatrocentos: 400, quinhentos: 500, seiscentos: 600, setecentos: 700, oitocentos: 800, novecentos: 900 };
/** "três mil e quinhentos" → 3500 (0 quando não há número escrito por extenso) */
export function porExtenso(s) {
  let total = 0, parte = 0, achou = false;
  for (const w of String(s).toLowerCase().split(/[^\p{L}]+/u)) {
    if (w in UNI) { parte += UNI[w]; achou = true; }
    else if (w === 'mil') { total += (parte || 1) * 1000; parte = 0; achou = true; }
    else if (w === 'e' || w === 'reais' || w === 'real' || !w) continue;
    else if (achou) break;
  }
  return achou ? total + parte : 0;
}
/** o valor numa resposta curta: "3000", "R$ 3.000", "3 mil", "três mil reais" */
export function valorDe(txt) {
  const v = tiraValor(` ${txt} `).valor; if (v > 0) return v;
  const m = /(\d[\d.,]*)\s*(mil)?/i.exec(txt); if (m) { const n = numeroBR(`${m[1]}${m[2] ? ' mil' : ''}`); if (n > 0) return n; }
  return porExtenso(txt);
}
/** a hora numa resposta curta: "14h", "às 14", "duas da tarde", "meio dia" */
export function horaDe(txt) {
  const limpo = String(txt).replace(/^\s*(?:é\s|e\s)?(?:às|as|a|pras?|para as)\s+/i, '').trim();
  if (/^\d{1,2}$/.test(limpo)) { const h = +limpo; return h <= 23 ? `${String(h).padStart(2, '0')}:00` : null; }
  const a = parseQuick(txt).time; if (a) return a;
  return parseQuick(`às ${limpo}`).time || null;
}

const titulo = (s) => { const t = String(s || '').trim(); return t ? t.charAt(0).toUpperCase() + t.slice(1) : ''; };
const quandoTxt = (it, hoje) => {
  const rot = it.repeat === 'monthly' ? `todo dia ${it.diaMes || +it.date.slice(8)}` : it.repeat === 'weekly' ? `toda ${dayLabel(it.date).split(' · ').pop().split(',')[0].toLowerCase()}` : it.repeat === 'daily' ? 'todo dia' : it.date === hoje ? 'hoje' : it.date === addDays(hoje, 1) ? `amanhã (${dayLabel(it.date).split(' · ').pop().toLowerCase()})` : dayLabel(it.date).split(' · ').pop().toLowerCase();
  return `${rot}${it.time ? ` às ${fmtTime(it.time)}` : ''}`;
};
/** "Receber meu salário, amanhã (ter, 15 dez) às 14:00, R$ 3.000" */
export function resumo(it, hoje = todayKey()) { return `${it.title}, ${quandoTxt(it, hoje)}${it.valor ? `, ${reaisTxt(it.valor)}` : ''}`; }

/* ---------- a conversa ---------- */
export function nova() { return { passo: 'inicio', item: null, temDia: false, pediu: {}, tent: 0, salvo: null }; }
const pronta = (c) => ({ ...c, passo: 'pronto' });

/** o que perguntar agora (ou "pronto" quando nada falta) */
function proximo(c, hoje) {
  const it = c.item, ganho = it.cat === 'receber', conta = it.cat === 'pagar';
  if (!it.title) return { c: { ...c, passo: 'titulo' }, fala: 'Certo! E o que é pra eu lembrar?', opcoes: [] };
  if (!c.temDia) return { c: { ...c, passo: 'quando', tent: 0 }, fala: `Pra quando é “${it.title}”?`, opcoes: ['Hoje', 'Amanhã', 'Depois de amanhã'] };
  if (!it.time && !c.pediu.hora && it.cat !== 'aniversario') return { c: { ...c, passo: 'hora', tent: 0 }, fala: `Beleza, ${quandoTxt(it, hoje)}. Que horas?`, opcoes: ['Sem horário', '8h', '12h', '14h', '18h', '20h'] };
  if ((ganho || conta) && !it.valor && !c.pediu.valor) return { c: { ...c, passo: 'valor', tent: 0 }, fala: ganho ? 'Quer anotar quanto vai receber? Pode escrever o valor.' : 'Quer anotar o valor da conta? Pode escrever quanto é.', opcoes: ['Não precisa'] };
  if ((ganho || conta) && it.repeat === 'none' && !c.pediu.repete && MENSAL.test(it.title)) return { c: { ...c, passo: 'repete', tent: 0 }, fala: `Isso se repete todo mês, no dia ${+it.date.slice(8)}?`, opcoes: ['Sim, todo mês', 'Não, só desta vez'] };
  return { c: pronta(c), fala: '', opcoes: [] };
}
/* o que a frase corrige no lembrete (dia, hora, valor), em qualquer momento da conversa */
function corrige(it, txt, p, { valor = false } = {}) {
  const n = { ...it }; let mudou = false;
  if (DIZ_DIA.test(txt)) { n.date = p.date; if (p.repeat !== 'none') { n.repeat = p.repeat; if (p.diaMes) n.diaMes = p.diaMes; } mudou = true; }
  if (p.time) { n.time = p.time; mudou = true; }
  if (p.valor && (valor || /r\$|reais|real\b/i.test(txt))) { n.valor = p.valor; mudou = true; }
  return { n, mudou, dia: DIZ_DIA.test(txt) };
}

/**
 * Uma resposta da pessoa. Devolve { c, fala, opcoes, salvar?, atualizar?, cancelado?, perguntaAssistente? }
 * salvar: o lembrete pronto para gravar (a tela grava e depois chama confirmado()).
 */
export function responde(c0, texto, hoje = todayKey()) {
  const txt = String(texto || '').trim(); let c = { ...c0, pediu: { ...c0.pediu } };
  if (!txt) return { c, fala: '', opcoes: [] };
  if (c.passo !== 'inicio' && c.passo !== 'feito' && CANCELA.test(txt)) return { c: nova(), fala: 'Tudo bem, não anotei nada. Quando quiser, é só escrever.', opcoes: [], cancelado: true };

  // depois de anotado: "muda pra 15h" corrige o que acabou de entrar; outra frase começa um lembrete novo
  if (c.passo === 'feito' && c.salvo) {
    if (CANCELA.test(txt) || /^\s*(apaga|tira|remove|desfaz)/i.test(txt)) return { c: nova(), fala: '', opcoes: [], desfazer: c.salvo };
    if (VALEU.test(txt)) return { c, fala: 'Por nada! Se quiser anotar outra coisa, é só escrever.', opcoes: [] };
    const p = parseQuick(txt), { n, mudou } = corrige(c.salvo, txt, p, { valor: /valor|r\$|reais/i.test(txt) });
    const soAjuste = MUDA.test(txt) || (!p.title || p.title.length < 3 || /^(?:pra|para|as|às|é|e)\b/i.test(p.title));
    if (mudou && soAjuste) return { c: { ...c, salvo: n }, fala: `Mudei: ${resumo(n, hoje)}.`, opcoes: ['Desfazer', 'Abrir', 'Anotar outra'], atualizar: n };
    c = nova();
  }

  if (c.passo === 'inicio') {
    if (PERGUNTA.test(txt)) return { c, fala: 'Isso é uma pergunta. Quer que o assistente olhe na sua agenda?', opcoes: ['Perguntar ao assistente'], perguntaAssistente: txt };
    const p = parseQuick(txt);
    const it = { title: titulo(p.title), date: p.date || hoje, time: p.time || null, repeat: p.repeat || 'none', cat: p.cat || 'lembrete', ...(p.diaMes ? { diaMes: p.diaMes } : {}), ...(p.valor ? { valor: p.valor } : {}) };
    if (it.cat === 'aniversario' && it.repeat === 'none') it.repeat = 'yearly';
    c = { ...c, item: it, temDia: DIZ_DIA.test(txt) };
    return fecha(proximo(c, hoje));
  }

  const p = parseQuick(txt);
  if (c.passo === 'titulo') {
    const t = titulo(p.title || txt);
    const { n, dia } = corrige(c.item, txt, p);
    c = { ...c, item: { ...n, title: t, cat: c.item.cat === 'lembrete' ? guessCat(t) : c.item.cat }, temDia: c.temDia || dia };
    return fecha(proximo(c, hoje));
  }
  if (c.passo === 'quando') {
    let { n, dia } = corrige(c.item, txt, p);
    if (!dia && /^\s*(?:dia\s)?\d{1,2}\s*$/.test(txt)) { const q = parseQuick(`dia ${txt.replace(/\D/g, '')}`); if (q.date) { n = { ...n, date: q.date }; dia = true; } }
    if (!dia) return mais(c, 'Não entendi o dia. Pode escrever tipo “amanhã”, “sexta” ou “dia 20”.', ['Hoje', 'Amanhã', 'Depois de amanhã'], () => ({ ...c, temDia: true }), hoje);
    return fecha(proximo({ ...c, item: n, temDia: true }, hoje));
  }
  if (c.passo === 'hora') {
    if (SEM_HORA.test(txt) || NAO.test(txt)) { c.pediu.hora = true; return fecha(proximo(c, hoje)); }
    const h = horaDe(txt);
    const { n } = corrige(c.item, txt, p);
    if (!h) return mais(c, 'Não entendi a hora. Pode escrever tipo “14h” ou “sem horário”.', ['Sem horário', '9h', '14h', '20h'], () => ({ ...c, pediu: { ...c.pediu, hora: true } }), hoje);
    c.pediu.hora = true;
    return fecha(proximo({ ...c, item: { ...n, time: h } }, hoje));
  }
  if (c.passo === 'valor') {
    const v = valorDe(txt);
    if (v > 0) { c.pediu.valor = true; return fecha(proximo({ ...c, item: { ...c.item, valor: v } }, hoje)); }
    if (NAO.test(txt)) { c.pediu.valor = true; return fecha(proximo(c, hoje)); }
    if (SIM.test(txt)) return { c, fala: 'Quanto?', opcoes: [] };
    return mais(c, 'Não entendi o valor. Escreva só o número, tipo “3000”, ou “não precisa”.', ['Não precisa'], () => ({ ...c, pediu: { ...c.pediu, valor: true } }), hoje);
  }
  if (c.passo === 'repete') {
    if (SIM.test(txt)) { c.pediu.repete = true; return fecha(proximo({ ...c, item: { ...c.item, repeat: 'monthly', diaMes: +c.item.date.slice(8) } }, hoje)); }
    if (NAO.test(txt)) { c.pediu.repete = true; return fecha(proximo(c, hoje)); }
    return mais(c, 'É todo mês? Pode responder “sim” ou “não”.', ['Sim, todo mês', 'Não, só desta vez'], () => ({ ...c, pediu: { ...c.pediu, repete: true } }), hoje);
  }
  return fecha(proximo(c, hoje));
}
/* não entendeu: pergunta de novo uma vez; na segunda, segue sem essa informação */
function mais(c, fala, opcoes, desiste, hoje) {
  if (c.tent >= 1) return fecha(proximo({ ...desiste(), tent: 0 }, hoje));
  return { c: { ...c, tent: c.tent + 1 }, fala, opcoes };
}
function fecha(r) { return r.c.passo === 'pronto' ? { ...r, salvar: r.c.item } : r; }
/** a tela gravou: a conversa passa a "feito", e o próximo texto pode corrigir o que entrou */
export function confirmado(c, salvo) { return { ...c, passo: 'feito', salvo }; }
