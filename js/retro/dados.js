/* Retrospectiva — camada de dados. Transforma os registros reais do ano (o livro-razão de js/retro.js,
   que fica só no aparelho, mais contagens da agenda e do nível) nos números que o motor anima.
   Regras de elegibilidade (o que conta e o que não conta) estão em docs/dev/RETROSPECTIVA.md.
   Nada aqui é estimado por IA: tudo é conta. Sem amostra suficiente, o campo fica null e a cena some. */
import { fmt } from './tempo.js';

export const MESES = ['Janeiro', 'Fevereiro', 'Março', 'Abril', 'Maio', 'Junho', 'Julho', 'Agosto', 'Setembro', 'Outubro', 'Novembro', 'Dezembro'];
const NOMES_CAT = { reuniao: 'Reuniões', aniversario: 'Aniversários', lembrete: 'Lembretes', remedio: 'Remédios', saude: 'Saúde', consulta: 'Consultas', treino: 'Treinos', estudo: 'Estudos', trabalho: 'Trabalho', conta: 'Contas', pagar: 'Contas', feed: 'Posts', post: 'Posts', story: 'Stories', reels: 'Reels', captacao: 'Gravações', producao: 'Produção', cuidado: 'Cuidados', cabelo: 'Cabelo', unha: 'Unhas', cinema: 'Cinema', evento: 'Eventos', tarefa: 'Tarefas', outro: 'Outros' };
export const nomeCategoria = (k) => NOMES_CAT[k] || (String(k || 'Outros').charAt(0).toUpperCase() + String(k || 'outros').slice(1)).slice(0, 18);
/* categorias que podem ser íntimas: no vídeo público só aparecem se a pessoa escolher */
export const CAT_SENSIVEIS = new Set(['remedio', 'saude', 'consulta', 'conta', 'pagar']);

export const PERFIS = {
  estrategista: 'Estrategista', disciplinado: 'Disciplinado', visionario: 'Visionário', executor: 'Executor', equilibrado: 'Equilibrado',
  pontual: 'Pontual', explorador: 'Explorador', resiliente: 'Resiliente', organizador: 'Organizador',
};

const mais = (k, n) => new Date(Date.parse(`${k}T12:00:00Z`) + n * 864e5).toISOString().slice(0, 10);
const int = (x) => (Number.isFinite(Number(x)) && Number(x) >= 0 ? Math.floor(Number(x)) : null);

/** maior sequência de dias seguidos com uso (dias do próprio ano) */
export function maiorSequencia(dias, ano) {
  const D = [...new Set(dias || [])].filter((d) => typeof d === 'string' && d.startsWith(`${ano}-`)).sort();
  let m = 0, n = 0, ant = '';
  for (const d of D) { n = ant && mais(ant, 1) === d ? n + 1 : 1; m = Math.max(m, n); ant = d; }
  return m;
}

/** maior pausa (em dias) seguida de pelo menos 10 dias de uso: base do perfil Resiliente */
function voltaPorCima(dias) {
  const D = [...new Set(dias || [])].sort(); let melhor = 0;
  for (let i = 1; i < D.length; i++) { const g = Math.round((Date.parse(D[i]) - Date.parse(D[i - 1])) / 864e5); if (g >= 30 && D.length - i >= 10) melhor = Math.max(melhor, g); }
  return melhor;
}

/** perfil lúdico com base em comportamento verificável; null quando nenhum critério é cumprido */
export function classificaPerfil(m) {
  const regras = [
    ['disciplinado', () => m.ofensiva >= 30, () => `Você usou o Lembra ${m.ofensiva} dias seguidos.`],
    ['pontual', () => m.medidos >= 20 && m.taxa >= 90, () => `${m.taxa}% das tarefas com horário foram concluídas na hora.`],
    ['executor', () => m.concluidas >= 200, () => `Você concluiu ${fmt(m.concluidas)} tarefas no ano.`],
    ['estrategista', () => m.antecedencia && m.antecedencia.n >= 20 && m.antecedencia.pct >= 60, () => `${m.antecedencia.pct}% dos compromissos foram marcados com dias de antecedência.`],
    ['equilibrado', () => m.trabalho >= 20 && m.pessoal >= 20 && Math.min(m.trabalho, m.pessoal) / Math.max(m.trabalho, m.pessoal) >= 0.6, () => `Trabalho e vida pessoal quase empatados: ${fmt(m.trabalho)} e ${fmt(m.pessoal)} conclusões.`],
    ['explorador', () => m.nCategorias >= 6, () => `Você usou ${m.nCategorias} tipos diferentes de compromisso.`],
    ['visionario', () => m.metas >= 3, () => `Você concluiu ${m.metas} metas que você mesmo definiu.`],
    ['resiliente', () => m.pausa >= 30, () => `Depois de uma pausa de ${m.pausa} dias, você voltou e seguiu firme.`],
    ['organizador', () => m.compromissos >= 50, () => `Você colocou ${fmt(m.compromissos)} compromissos na agenda.`],
  ];
  for (const [id, ok, motivo] of regras) if (ok()) return { id, nome: PERFIS[id], motivo: motivo() };
  return null;
}

/**
 * Monta os dados da retrospectiva a partir de registros reais.
 * entrada = { ano, nome, ledger: {x, d, a, b}, compromissos, nivel: {ini, fim, xp}, habitos: {dias, semanas[]}, especiais, metas, antecedencia: {n, pct}, comunidade: {percentil, metrica, amostra} }
 */
export function montaDados(entrada = {}) {
  const ano = int(entrada.ano) || 2026;
  const o = entrada.ledger || { x: {}, d: [], a: {}, b: 0 };
  const L = Object.values(o.x || {}).filter((l) => Array.isArray(l) && typeof l[0] === 'string' && l[0].startsWith(`${ano}-`));
  const meses = Array(12).fill(0), cat = {};
  for (const l of L) { meses[Number(l[0].slice(5, 7)) - 1]++; const c = String(l[4] || 'outro'); cat[c] = (cat[c] || 0) + 1; }
  const medidosL = L.filter((l) => l[3] === 0 || l[3] === 1);
  const medidos = medidosL.length, taxa = medidos >= 10 ? Math.round((100 * medidosL.filter((l) => l[3] === 1).length) / medidos) : null;
  const concluidas = L.length, trabalho = L.filter((l) => l[1] === 't').length, pessoal = L.filter((l) => l[1] === 'p').length;
  const dias = (o.d || []).filter((d) => typeof d === 'string' && d.startsWith(`${ano}-`));
  const seq = maiorSequencia(dias, ano);
  const categorias = Object.entries(cat).sort((a, b) => b[1] - a[1] || (a[0] < b[0] ? -1 : 1)).map(([k, n]) => ({ id: k, nome: nomeCategoria(k), n, sensivel: CAT_SENSIVEIS.has(k) }));
  const nomeLimpo = String(entrada.nome || '').replace(/[\u0000-\u001f<>]/g, '').trim().split(/\s+/).slice(0, 3).join(' ').slice(0, 40);
  const nv = entrada.nivel || {};
  const hab = entrada.habitos && int(entrada.habitos.dias) ? { dias: int(entrada.habitos.dias), semanas: (entrada.habitos.semanas || []).map((v) => Math.max(0, Number(v) || 0)).slice(0, 53) } : null;
  const com = entrada.comunidade;
  const m = {
    ano, nome: nomeLimpo || null,
    compromissos: int(entrada.compromissos) || null,
    concluidas: concluidas || null, trabalho, pessoal, medidos, taxa,
    ofensiva: seq >= 2 ? seq : null,
    meses, mesTop: concluidas >= 10 && meses.filter(Boolean).length >= 2 ? meses.indexOf(Math.max(...meses)) : null,
    categorias, nCategorias: categorias.length,
    nivel: int(nv.fim) ? { ini: int(nv.ini), fim: int(nv.fim), xp: int(nv.xp) } : null,
    emblemas: int(o.b) || null,
    habitos: hab && hab.dias >= 7 ? hab : null,
    momentos: { aniversarios: L.filter((l) => l[5] === 1).length || null, especiais: int(entrada.especiais) || null },
    diasAtivos: dias.length,
    metas: int(entrada.metas) || 0,
    antecedencia: entrada.antecedencia && int(entrada.antecedencia.n) ? { n: int(entrada.antecedencia.n), pct: Math.min(100, int(entrada.antecedencia.pct) || 0) } : null,
    pausa: voltaPorCima(dias),
    comunidade: com && int(com.amostra) >= 100 && Number(com.percentil) > 0 && Number(com.percentil) <= 50 ? { percentil: Math.ceil(Number(com.percentil)), metrica: String(com.metrica || 'concluíram tarefas').slice(0, 40), amostra: int(com.amostra) } : null,
  };
  m.perfil = concluidas >= 5 || m.compromissos >= 5 ? classificaPerfil(m) : null;
  return m;
}

/** versão para compartilhar: só o que a pessoa marcou para aparecer */
export function filtraPublico(d, escolha = {}) {
  const ok = (k) => escolha[k] !== false;
  const out = { ...d, categorias: d.categorias.filter((c) => !c.sensivel || escolha.sensiveis === true) };
  if (!ok('nome')) out.nome = null;
  for (const k of ['compromissos', 'concluidas', 'ofensiva', 'nivel', 'habitos', 'perfil', 'comunidade']) if (!ok(k)) out[k] = null;
  if (!ok('meses')) out.mesTop = null;
  if (!ok('momentos')) out.momentos = { aniversarios: null, especiais: null };
  if (!ok('categorias')) out.categorias = [];
  return out;
}
