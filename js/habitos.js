/* O Lembra aprende com o que a pessoa marca: se ela costuma marcar a mesma coisa de tempos em tempos
   (cabelo todo dia 15, unha a cada 3 semanas, dentista a cada 6 meses…) e desta vez ainda não marcou,
   ele pergunta: "Mês passado você marcou cabelo no dia 15. Aconteceu alguma coisa?"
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

/**
 * hábitos da pessoa a partir dos compromissos dela (só os que não se repetem sozinhos)
 * @returns [{ chave, nome, titulo, vezes, intervalo, dia, ultimo, previsto, marcado, atraso, situacao }]
 *   situacao: 'em-dia' (já marcou o próximo), 'chegando' (perto da data de costume e ainda não marcou)
 *   ou 'atrasado' (passou da data de costume e não marcou)
 */
export function habitosDe(eventos, hoje) {
  const grupos = new Map();
  for (const e of eventos || []) {
    if (!e || !e.date || (e.repeat && e.repeat !== 'none') || e.fin) continue;
    const a = assuntoDe(e.title); if (!a) continue;
    const g = grupos.get(a.chave) || { ...a, datas: new Set(), futuro: null, titulo: e.title };
    if (e.date <= hoje) { g.datas.add(e.date); if (e.date >= ([...g.datas].sort().pop() || '')) g.titulo = e.title; }
    else if (!g.futuro || e.date < g.futuro) g.futuro = e.date;
    grupos.set(a.chave, g);
  }
  const out = [];
  for (const g of grupos.values()) {
    const ds = [...g.datas].sort();
    if (ds.length < 2) continue;
    const gaps = ds.slice(1).map((d, i) => dias(ds[i], d)).filter((x) => x >= 5);
    if (!gaps.length) continue;
    const intervalo = mediana(gaps.slice(-4));
    if (intervalo < 6 || intervalo > 200) continue;
    // o ritmo precisa ser parecido (senão foi coincidência): todos os intervalos recentes perto da mediana
    if (gaps.slice(-3).some((x) => Math.abs(x - intervalo) > Math.max(5, intervalo * 0.35))) continue;
    const ultimo = ds[ds.length - 1], mensal = intervalo >= 25 && intervalo <= 35;
    const dia = mensal ? mediana(ds.slice(-3).map((d) => +d.slice(8, 10))) : null;
    // data de costume: no mensal, o mesmo dia do mês seguinte; nos outros, último + intervalo
    let previsto = mais(ultimo, intervalo);
    if (mensal) { const [y, m] = ultimo.split('-').map(Number), ny = m === 12 ? y + 1 : y, nm = m === 12 ? 1 : m + 1, fim = new Date(Date.UTC(ny, nm, 0)).getUTCDate(); previsto = `${ny}-${String(nm).padStart(2, '0')}-${String(Math.min(dia, fim)).padStart(2, '0')}`; }
    const folga = Math.max(2, Math.round(intervalo * 0.12)), atraso = dias(previsto, hoje);
    const marcado = g.futuro && dias(hoje, g.futuro) <= intervalo * 1.5 ? g.futuro : null;
    const situacao = marcado ? 'em-dia' : atraso > folga ? 'atrasado' : atraso >= -3 ? 'chegando' : 'longe';
    if (atraso > intervalo * 2) continue; // abandonou faz tempo: não fica cobrando
    out.push({ chave: g.chave, nome: g.nome, titulo: g.titulo, vezes: ds.length, intervalo, dia, ultimo, previsto, marcado, atraso, situacao });
  }
  return out.sort((a, b) => b.atraso - a.atraso);
}

const dm = (d) => `${+d.slice(8, 10)} de ${MES[+d.slice(5, 7) - 1]}`;
/** a frase do mascote sobre um hábito (ou null quando está tudo em dia) */
export function fraseHabito(h, nome = '', hoje = new Date().toISOString().slice(0, 10)) {
  const n = nome ? `, ${nome}` : '';
  if (h.situacao === 'atrasado') {
    if (h.dia) {
      // "mês passado" só quando foi mesmo no mês passado; senão diz o nome do mês
      const mu = +h.ultimo.slice(5, 7), mp = +hoje.slice(5, 7);
      const quando = mu === mp - 1 || (mu === 12 && mp === 1) ? 'No mês passado' : `Em ${MES[mu - 1]}`;
      return { titulo: `Esqueceu ${h.nome === 'cabelo' ? 'do cabelo' : `de ${h.nome}`}?`, texto: `${quando} você marcou ${h.titulo.toLowerCase()} no dia ${+h.ultimo.slice(8, 10)}, e depois disso ainda não marcou${n}. Aconteceu alguma coisa? Quer marcar agora?` };
    }
    return { titulo: `E ${h.nome}?`, texto: `Você costuma marcar ${h.titulo.toLowerCase()} a cada ${h.intervalo} dias. A última foi em ${dm(h.ultimo)} e ainda não tem a próxima${n}. Tudo certo?` };
  }
  if (h.situacao === 'chegando') {
    if (h.dia) return { titulo: `Dia ${h.dia} chegando`, texto: `Você sempre marca ${h.titulo.toLowerCase()} perto do dia ${h.dia}. Já quer deixar marcado${n}?` };
    return { titulo: `Hora de marcar ${h.nome}?`, texto: `Pelo seu ritmo, ${h.titulo.toLowerCase()} vence por volta de ${dm(h.previsto)}. Quer que eu deixe anotado?` };
  }
  return null;
}
