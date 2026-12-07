/* O Lembra aprende com o que a pessoa marca: se ela costuma marcar a mesma coisa de tempos em tempos
   (cabelo todo dia 15, unha a cada 3 semanas, dentista a cada 6 meses…) e desta vez ainda não marcou,
   ele pergunta: "Mês passado você cortou o cabelo no dia 10. Esqueceu?"
   Cuidados com ritmo natural (cabelo, unha, sobrancelha, depilação, cílios, dentista, ginecologista) já
   contam a partir da PRIMEIRA vez — um palpite (todo mês, 3 semanas, 6 meses, 1 ano) que vira ritmo
   aprendido assim que a pessoa repete. Ela pode dizer "já fiz", adiar ou pedir pra não lembrar mais.
   Tudo calculado no aparelho, com a agenda da própria pessoa (que já fica salva na conta dela). */
const sem = (s) => String(s || '').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '');
const PARADA = new Set(['de', 'da', 'do', 'das', 'dos', 'a', 'o', 'as', 'os', 'e', 'no', 'na', 'em', 'com', 'pra', 'para', 'meu', 'minha', 'ir', 'fazer', 'marcar', 'levar', 'ao', 'um', 'uma', 'hora', 'horario']);
// palavras diferentes para a mesma coisa viram um assunto só
const ASSUNTO = [
  [/cabel|corte|barb|salao|escova|progressiva|luzes|tintura|mecha/, 'cabelo', 'cabelo'],
  [/unha|manicure|pedicure|esmalte|alongamento/, 'unha', 'unha'],
  [/sobrancelha|design de|henna/, 'sobrancelha', 'sobrancelha'],
  [/depila|cera\b|laser/, 'depilacao', 'depilação'],
  [/dentist|odonto|aparelho|limpeza dos dentes|manutencao do aparelho/, 'dentista', 'dentista'],
  [/psicolog|terapia|terapeuta/, 'terapia', 'terapia'],
  [/academia|personal|pilates|treino/, 'treino', 'treino'],
  [/mercado|compras do mes|feira|atacad/, 'mercado', 'mercado'],
  [/aluguel/, 'aluguel', 'aluguel'],
  [/cilios|lash/, 'cilios', 'cílios'],
  [/massag|drenagem/, 'massagem', 'massagem'],
  [/ginecolog|gineco/, 'gineco', 'ginecologista'],
  [/pet ?shop|banho e tosa|veterin/, 'pet', 'banho do pet'],
];
/** de que assunto é um título ("Cortar cabelo com o Zé" → cabelo); null se não dá para saber */
export function assuntoDe(titulo) {
  const t = sem(titulo);
  for (const [re, chave, nome] of ASSUNTO) if (re.test(t)) return { chave, nome };
  const w = t.replace(/[^a-z0-9 ]/g, ' ').split(/\s+/).filter((x) => x.length > 2 && !PARADA.has(x));
  return w.length ? { chave: w.slice(0, 2).join(' '), nome: w.slice(0, 2).join(' ') } : null;
}
const dias = (a, b) => Math.round((Date.parse(b) - Date.parse(a)) / 864e5);
const mais = (d, n) => new Date(Date.parse(d) + n * 864e5).toISOString().slice(0, 10);
const mediana = (L) => { const s = [...L].sort((a, b) => a - b), m = s.length >> 1; return s.length % 2 ? s[m] : Math.round((s[m - 1] + s[m]) / 2); };
const MES = ['janeiro', 'fevereiro', 'março', 'abril', 'maio', 'junho', 'julho', 'agosto', 'setembro', 'outubro', 'novembro', 'dezembro'];
/* palpite para quem fez UMA vez só (dias; 30 = mesmo dia do mês seguinte) */
export const PALPITE = { cabelo: 30, unha: 30, sobrancelha: 30, depilacao: 30, cilios: 21, dentista: 180, gineco: 365 };
/* assuntos de saúde íntima: na tela bloqueada o aviso fica discreto (o texto completo só dentro do app) */
const SENSIVEL = new Set(['gineco', 'terapia']);
/* mesmo dia (ou o último dia, em meses curtos) do mês seguinte */
const mesQueVem = (d, dia) => { const [y, m] = d.split('-').map(Number), ny = m === 12 ? y + 1 : y, nm = m === 12 ? 1 : m + 1, fim = new Date(Date.UTC(ny, nm, 0)).getUTCDate(); return `${ny}-${String(nm).padStart(2, '0')}-${String(Math.min(dia, fim)).padStart(2, '0')}`; };

/**
 * hábitos da pessoa a partir dos compromissos dela (só os que não se repetem sozinhos)
 * @param opts.cala  { chave: true }  assuntos que a pessoa pediu pra não lembrar
 * @param opts.adia  { chave: 'AAAA-MM-DD' }  "me lembra depois": a data de costume passa a ser essa
 * @returns [{ chave, nome, titulo, cat, vezes, aprendido, feito, intervalo, dia, ultimo, previsto, marcado, atraso, situacao, sensivel }]
 *   aprendido: repetiu 2+ vezes (o ritmo é dela); senão é o palpite do assunto
 *   feito: a última vez foi marcada como feita (o Lembra diz "você cortou"; senão "você marcou")
 *   situacao: 'em-dia' (já marcou o próximo), 'chegando' (perto da data de costume e ainda não marcou),
 *   'atrasado' (passou da data de costume e não marcou) ou 'longe'
 */
export function habitosDe(eventos, hoje, { cala = {}, adia = {} } = {}) {
  const grupos = new Map();
  for (const e of eventos || []) {
    if (!e || !e.date || (e.repeat && e.repeat !== 'none') || e.fin || e.kind === 'list') continue;
    const a = assuntoDe(e.title); if (!a) continue;
    const g = grupos.get(a.chave) || { ...a, datas: new Set(), feitos: new Set(), futuro: null, titulo: e.title, cat: e.cat || 'lembrete' };
    if (e.date <= hoje) {
      const ult = [...g.datas].sort().pop() || '';
      g.datas.add(e.date); if (e.done) g.feitos.add(e.date);
      if (e.date >= ult) { g.titulo = e.title; g.cat = e.cat || g.cat; }
    } else if (!g.futuro || e.date < g.futuro) g.futuro = e.date;
    grupos.set(a.chave, g);
  }
  const out = [];
  for (const g of grupos.values()) {
    if (cala && cala[g.chave]) continue;
    const ds = [...g.datas].sort();
    if (!ds.length) continue;
    const ultimo = ds[ds.length - 1];
    let intervalo, aprendido = false;
    if (ds.length >= 2) {
      const gaps = ds.slice(1).map((d, i) => dias(ds[i], d)).filter((x) => x >= 5);
      if (gaps.length) {
        const m = mediana(gaps.slice(-4));
        // o ritmo precisa ser parecido (senão foi coincidência): todos os intervalos recentes perto da mediana
        if (m >= 6 && m <= 200 && !gaps.slice(-3).some((x) => Math.abs(x - m) > Math.max(5, m * 0.35))) { intervalo = m; aprendido = true; }
      }
    }
    if (!aprendido) { intervalo = PALPITE[g.chave]; if (!intervalo) continue; } // sem ritmo e sem palpite: não vira hábito
    const mensal = intervalo >= 25 && intervalo <= 35;
    const dia = mensal ? (aprendido ? mediana(ds.slice(-3).map((d) => +d.slice(8, 10))) : +ultimo.slice(8, 10)) : null;
    // data de costume: no mensal, o mesmo dia do mês seguinte; nos outros, último + intervalo
    let previsto = mensal ? mesQueVem(ultimo, dia) : mais(ultimo, intervalo);
    const adiado = adia && adia[g.chave];
    if (adiado && /^\d{4}-\d{2}-\d{2}$/.test(adiado) && adiado > ultimo) previsto = adiado;
    const folga = Math.max(2, Math.round(intervalo * 0.12)), atraso = dias(previsto, hoje);
    const marcado = g.futuro && dias(hoje, g.futuro) <= intervalo * 1.5 ? g.futuro : null;
    const situacao = marcado ? 'em-dia' : atraso > folga ? 'atrasado' : atraso >= -3 ? 'chegando' : 'longe';
    if (atraso > intervalo * 2 || (!aprendido && atraso > Math.max(20, intervalo))) continue; // abandonou faz tempo: não fica cobrando
    out.push({ chave: g.chave, nome: g.nome, titulo: g.titulo, cat: g.cat, vezes: ds.length, aprendido, feito: g.feitos.has(ultimo), intervalo, dia, ultimo, previsto, marcado, atraso, situacao, sensivel: SENSIVEL.has(g.chave) });
  }
  return out.sort((a, b) => b.atraso - a.atraso);
}

const dm = (d) => `${+d.slice(8, 10)} de ${MES[+d.slice(5, 7) - 1]}`;
const cap = (s) => s.charAt(0).toUpperCase() + s.slice(1);
/* o verbo certo para cada cuidado: [fazer (infinitivo), fez (passado), emoji] */
export function verboDe(h) {
  const t = sem(h.titulo);
  if (h.chave === 'cabelo') {
    if (/barb/.test(t)) return ['ir à barbearia', 'foi à barbearia', '💈'];
    if (/cort/.test(t)) return ['cortar o cabelo', 'cortou o cabelo', '✂️'];
    if (/pint|tint|color|luzes|mecha|retoque|raiz/.test(t)) return ['retocar a cor do cabelo', 'retocou a cor do cabelo', '💇'];
    if (/progressiva|escova|alisa|selagem/.test(t)) return ['refazer o cabelo', 'fez o cabelo', '💇'];
    return ['cuidar do cabelo', 'cuidou do cabelo', '💇'];
  }
  const V = { unha: ['fazer as unhas', 'fez as unhas', '💅'], sobrancelha: ['fazer a sobrancelha', 'fez a sobrancelha', '✨'], depilacao: ['fazer a depilação', 'fez a depilação', '✨'],
    cilios: ['fazer a manutenção dos cílios', 'fez os cílios', '👁️'], dentista: ['ir ao dentista', 'foi ao dentista', '🦷'], gineco: ['ir ao ginecologista', 'foi ao ginecologista', '🩺'],
    terapia: ['ir à terapia', 'foi à terapia', '🧡'], treino: ['treinar', 'treinou', '💪'], massagem: ['fazer massagem', 'fez massagem', '💆'], mercado: ['fazer o mercado', 'fez o mercado', '🛒'],
    pet: ['levar o pet', 'levou o pet', '🐾'], aluguel: ['pagar o aluguel', 'pagou o aluguel', '🏠'] };
  return V[h.chave] || [`fazer “${h.titulo}”`, `fez “${h.titulo}”`, '🔔'];
}
const tempoTxt = (n) => (n < 45 ? `${n} dias` : n < 335 ? `${Math.round(n / 30)} meses` : n < 500 ? '1 ano' : `${Math.round(n / 365)} anos`);
const DICA = { dentista: 'O recomendado é voltar a cada 6 meses.', gineco: 'A consulta de rotina é uma vez por ano.', cilios: 'A manutenção costuma ser a cada 3 semanas.' };

/** a frase do mascote sobre um hábito (ou null quando está tudo em dia / longe) */
export function fraseHabito(h, nome = '', hoje = new Date().toISOString().slice(0, 10)) {
  if (!h || h.situacao === 'em-dia' || h.situacao === 'longe') return null;
  const n = nome ? `, ${nome}` : '';
  const [inf, pass, emo] = verboDe(h);
  const atraso = typeof h.atraso === 'number' ? h.atraso : dias(h.previsto, hoje);
  const fez = h.feito ? `você ${pass}` : `você marcou “${h.titulo}”`;
  if (atraso >= 0) { // chegou o dia de costume (ou passou)
    const titulo = !h.aprendido && h.intervalo >= 90 ? `Hora de ${inf}? ${emo}` : `Esqueceu de ${inf}? ${emo}`;
    if (h.dia) {
      // "mês passado" só quando foi mesmo no mês passado; senão diz o nome do mês
      const mu = +h.ultimo.slice(5, 7), mp = +hoje.slice(5, 7);
      const quando = mu === mp - 1 || (mu === 12 && mp === 1) ? 'No mês passado' : `Em ${MES[mu - 1]}`;
      const resto = atraso > 0 ? ` e depois disso ainda não marcou${n}. Aconteceu alguma coisa? Quer marcar agora?` : `${n}. ${h.aprendido ? 'Hoje é o seu dia de costume' : 'Hoje faz um mês'} — vai ${inf.replace(/^ir /, '')} de novo? Se já fez, me conta 💛`;
      return { titulo, texto: `${quando} ${fez} ${h.feito ? 'no' : 'para o'} dia ${+h.ultimo.slice(8, 10)}${resto}` };
    }
    if (h.aprendido) return { titulo, texto: `Você costuma ${inf} a cada ${h.intervalo} dias. A última foi em ${dm(h.ultimo)}${atraso > 0 ? ' e ainda não tem a próxima' : ''}${n}. Tudo certo?` };
    return { titulo, texto: `${cap(fez)} em ${dm(h.ultimo)} — já faz ${tempoTxt(dias(h.ultimo, hoje))}${n}. ${DICA[h.chave] || ''} Quer marcar a próxima?`.replace(/\s+/g, ' ') };
  }
  // ainda não chegou (faltam até 3 dias)
  if (h.dia && h.aprendido) return { titulo: `Dia ${h.dia} chegando ${emo}`, texto: `Você sempre marca ${h.titulo.toLowerCase()} perto do dia ${h.dia}. Já quer deixar marcado${n}?` };
  if (h.dia) return { titulo: `${cap(inf)} de novo? ${emo}`, texto: `No dia ${h.dia} faz um mês que ${fez}. Quer deixar marcado${n}?` };
  return { titulo: `Hora de marcar ${h.nome}? ${emo}`, texto: `Pelo seu ritmo, ${inf} vence por volta de ${dm(h.previsto)}. Quer que eu deixe anotado?` };
}
/** texto curto do ritmo para a tela "Seus ritmos" ("todo mês, perto do dia 10" / "a cada 21 dias") */
export function ritmoTxt(h) {
  if (h.dia) return `todo mês, perto do dia ${h.dia}`;
  if (h.intervalo >= 335) return 'uma vez por ano';
  if (h.intervalo >= 150) return `a cada ${Math.round(h.intervalo / 30)} meses`;
  if (h.intervalo % 7 === 0) return h.intervalo === 7 ? 'toda semana' : `a cada ${h.intervalo / 7} semanas`;
  return `a cada ${h.intervalo} dias`;
}
