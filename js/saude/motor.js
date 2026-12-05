/* Lembra Health Intelligence — HealthIntelligenceEngine.
   Funções puras (sem tela, sem rede): recebem o histórico DE UMA conta e devolvem a análise. Rodam no aparelho
   da própria usuária (os dados não saem dela para analisar) e são testáveis em node.
   Agentes, cada um com uma função delimitada e só com o contexto de que precisa:
     1 perfilReprodutivo   — método, situação, datas (aplicação, inserção, validade), o que é esperado sangrar
     2 analiseSintomas     — episódios de cada sintoma (início, fim, intensidades)
     3 investigacao        — próximas perguntas (poucas por vez, sem repetir, respeitando regras)
     4 analiseTemporal     — hoje×ontem, 3/7/30/90 dias e tudo: novo, recorrente, persistente, melhorou, piorou, sumiu, voltou
     5 seguranca           — regras clínicas determinísticas (regras-clinicas.js), independentes da IA
     6 relatorio           — resumo cronológico para a consulta (separa o que ela contou do que é análise)
     7 comunicacao         — mensagens humanas e o humor do mascote
   NUNCA: diagnóstico, prescrição, mandar parar método, inventar exame, descartar doença por ausência de sintoma.
   Correlação é só "apareceram juntos"; relação com método é só "começou depois de", nunca causa. */
import CAT from './catalogo.js';
import { avaliaRegras, VERSAO_REGRAS, GRUPOS } from './regras-clinicas.js';
import { coerencia } from './coerencia.js';
import { METODOS, metodoDe } from '../ciclo-saude.js';

export const VERSAO_MOTOR = '1.2.0';
const DIA = 864e5;
const dd = (a, b) => Math.round((Date.parse(b) - Date.parse(a)) / DIA);
const mais = (d, n) => new Date(Date.parse(d) + n * DIA).toISOString().slice(0, 10);
const fmt = (k) => `${Number(k.slice(8))}/${k.slice(5, 7)}`;
const semAcento = (s) => String(s || '').normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().trim();

export const catalogo = CAT;
const SINT = new Map(CAT.sintomas.map((s) => [s.id, s]));
export const sintomaInfo = (id) => SINT.get(id) || (String(id).startsWith('outro:') ? { id, nome: String(id).slice(6), cat: 'outro', q: 'geral', sinonimos: [], hpo: null } : null);
export const nomeSintoma = (id) => sintomaInfo(id)?.nome || String(id);
export const pergunta = (k) => CAT.perguntas[k] ? { k, ...CAT.perguntas[k] } : null;

/* ---------- busca no catálogo (nome, sinônimos em português e termos do HPO) ---------- */
export function buscaSintomas(texto, max = 8) {
  const q = semAcento(texto); if (q.length < 2) return [];
  const palavras = q.split(/\s+/).filter(Boolean);
  const out = [];
  for (const s of CAT.sintomas) {
    const h = s.hpo && CAT.hpo[s.hpo];
    const campos = [s.nome, ...s.sinonimos, ...(h ? [h.rotulo, ...h.sinonimos] : [])].map(semAcento);
    let p = 0;
    for (const c of campos) {
      if (c === q) p = Math.max(p, 100);
      else if (c.startsWith(q)) p = Math.max(p, 60);
      else if (c.includes(q)) p = Math.max(p, 40);
      else if (palavras.every((w) => c.includes(w))) p = Math.max(p, 30);
    }
    if (p) out.push({ ...s, pontos: p + (campos[0].includes(q) ? 5 : 0) });
  }
  return out.sort((a, b) => b.pontos - a.pontos).slice(0, max);
}

/* ---------- agente 1: perfil reprodutivo ---------- */
export const SITUACOES = {
  natural: 'Menstruação natural (sem método hormonal)', metodo: 'Uso um método anticoncepcional', perimenopausa: 'Perimenopausa (ciclos mudando)',
  menopausa: 'Menopausa', tentando: 'Tentando engravidar', gravidez: 'Grávida', posparto: 'Pós-parto', amamentacao: 'Amamentando', 'sem-menstruar': 'Sem menstruar por outra causa', outro: 'Outra situação',
};
export function perfilReprodutivo({ perfil = null, metodos = [] } = {}, hoje) {
  const atual = metodos.filter((m) => m.ativo !== false && !m.fim).sort((a, b) => ((a.inicio || a.insercao || '') < (b.inicio || b.insercao || '') ? 1 : -1))[0] || null;
  const situacao = perfil?.situacao || (atual ? 'metodo' : 'natural');
  const base = atual ? metodoDe(atual.metodo) : null;
  const datas = [], pendencias = [];
  if (atual && base) {
    if (base.dias) { // injeção: o intervalo vale o que a usuária informou (prescrito); o usual só como referência
      const intervalo = Number(atual.intervaloDias) || null;
      if (!atual.ultimaAplicacao) pendencias.push({ campo: 'ultimaAplicacao', txt: 'Quando foi a última aplicação?' });
      if (!intervalo) pendencias.push({ campo: 'intervaloDias', txt: `De quanto em quanto tempo é a sua aplicação? (o usual é ${base.dias} dias, mas vale o que foi prescrito)` });
      if (atual.ultimaAplicacao && intervalo) { const prox = mais(atual.ultimaAplicacao, intervalo); datas.push({ k: 'proximaAplicacao', data: prox, txt: 'Próxima aplicação', atraso: Math.max(0, dd(prox, hoje)) }); }
    }
    if (base.anos || atual.retiradaPrevista) {
      const ins = atual.insercao || atual.inicio;
      if (!ins) pendencias.push({ campo: 'insercao', txt: 'Quando foi colocado?' });
      const ret = atual.retiradaPrevista || (ins && base.anos ? mais(ins, Math.round(base.anos * 365.25)) : null);
      if (ret) datas.push({ k: 'retirada', data: ret, txt: atual.retiradaPrevista ? 'Retirada/troca prevista (informada por você)' : `Validade usual (${base.anos} anos) — confirme o prazo do seu modelo`, faltam: dd(hoje, ret) });
    }
    if (base.diario) {
      const esq30 = (atual.esquecimentos || []).filter((d) => dd(d, hoje) <= 30 && dd(d, hoje) >= 0).length;
      if (esq30) datas.push({ k: 'esquecimentos', txt: `${esq30} esquecimento${esq30 > 1 ? 's' : ''} nos últimos 30 dias`, n: esq30 });
    }
  }
  // tentando engravidar: a data de início decide quando a avaliação de fertilidade é indicada (ASRM)
  const tentandoDesde = situacao === 'tentando' ? perfil?.tentandoDesde || null : null;
  if (situacao === 'tentando' && !tentandoDesde) pendencias.push({ campo: 'tentandoDesde', txt: 'Desde quando você está tentando engravidar? (pode ser aproximado)' });
  const sangraEsperado = situacao === 'gravidez' || situacao === 'menopausa' ? 'nao' : base ? base.sangra : situacao === 'amamentacao' || situacao === 'sem-menstruar' ? 'pode-parar' : 'normal';
  return { situacao, situacaoTxt: SITUACOES[situacao] || situacao, metodo: atual, metodoBase: base, datas, pendencias, sangraEsperado, tentandoDesde };
}

/* ---------- agente 2: episódios de cada sintoma ---------- */
const PRESENTE = (r) => r.status !== 'sumiu';
export function episodios(registros) {
  const por = new Map();
  for (const r of [...registros].filter((x) => x && x.sintoma && x.date).sort((a, b) => (a.date < b.date ? -1 : a.date > b.date ? 1 : (a.at || 0) - (b.at || 0)))) {
    const L = por.get(r.sintoma) || por.set(r.sintoma, []).get(r.sintoma);
    const ep = L[L.length - 1];
    const continua = ep && !ep.fechado && dd(ep.ate, r.date) <= 3; // até 3 dias sem notícia ainda é o mesmo episódio
    if (!PRESENTE(r)) { if (ep && !ep.fechado) { ep.fechado = true; ep.sumiuEm = r.date; } continue; }
    if (continua) { ep.ate = r.date; ep.regs.push(r); } else { if (ep && !ep.fechado) ep.fechado = true; L.push({ sintoma: r.sintoma, de: r.date, ate: r.date, regs: [r], fechado: false }); }
  }
  for (const L of por.values()) for (const ep of L) {
    ep.intensidades = ep.regs.filter((r) => typeof r.intensidade === 'number').map((r) => ({ date: r.date, v: r.intensidade }));
    ep.respostas = Object.assign({}, ...ep.regs.map((r) => r.respostas || {}));
    ep.dias = dd(ep.de, ep.ate) + 1;
  }
  return por;
}
export function ativosEm(registros, hoje, janela = 3) {
  const s = new Set();
  for (const [k, L] of episodios(registros)) { const ep = L[L.length - 1]; if (ep && !ep.fechado && dd(ep.ate, hoje) <= janela && dd(ep.ate, hoje) >= 0) s.add(k); }
  return s;
}

/* ---------- agente 4: análise temporal ---------- */
export function analiseTemporal({ registros = [], metodos = [], menstruacoes = [] } = {}, hoje) {
  const E = episodios(registros), out = [];
  const inicioMetodo = metodos.flatMap((m) => [m.inicio, m.insercao, m.ultimaAplicacao].filter(Boolean).map((d) => ({ d, m })));
  for (const [sintoma, L] of E) {
    const atual = L[L.length - 1], ant = L.length > 1 ? L[L.length - 2] : null;
    const diasCom = (n) => new Set(L.flatMap((ep) => ep.regs.map((r) => r.date)).filter((d) => dd(d, hoje) >= 0 && dd(d, hoje) < n)).size;
    const jan = { hoje: diasCom(1), ontem: L.some((ep) => ep.regs.some((r) => r.date === mais(hoje, -1))) ? 1 : 0, d3: diasCom(3), d7: diasCom(7), d30: diasCom(30), d90: diasCom(90), total: new Set(L.flatMap((ep) => ep.regs.map((r) => r.date))).size };
    const marcas = [];
    const aberto = !atual.fechado && dd(atual.ate, hoje) <= 3;
    const semNoticia = !atual.fechado && dd(atual.ate, hoje) > 3;
    if (L.length === 1 && aberto && dd(atual.de, hoje) <= 3) marcas.push('novo');
    if (ant && aberto && dd(atual.de, hoje) <= 7) marcas.push('voltou');
    if (aberto && atual.dias >= 7) marcas.push('persistente');
    const I = atual.intensidades;
    if (I.length >= 2) { const d = I[I.length - 1].v - I[I.length - 2].v; if (d >= 2) marcas.push('piorou'); if (d <= -2) marcas.push('melhorou'); }
    if (atual.regs.some((r) => r.status === 'melhorou' && r.date === atual.ate)) marcas.push('melhorou');
    if (atual.fechado && atual.sumiuEm && dd(atual.sumiuEm, hoje) <= 7) marcas.push('sumiu');
    const eps90 = L.filter((ep) => dd(ep.de, hoje) <= 90).length;
    if (eps90 >= 3 || L.filter((ep) => dd(ep.de, hoje) <= 30).length >= 2) marcas.push('recorrente');
    // relação temporal com método (não é causa): primeiro episódio até 90 dias depois de começar/aplicar
    const prim = L[0];
    const apos = inicioMetodo.filter(({ d }) => dd(d, prim.de) >= 0 && dd(d, prim.de) <= 90).sort((a, b) => (a.d < b.d ? 1 : -1))[0];
    // padrão do ciclo: episódios que começam até 7 dias antes de uma menstruação, em 2 ciclos ou mais
    const preMenstruais = menstruacoes.filter((m) => L.some((ep) => dd(ep.de, m) >= 0 && dd(ep.de, m) <= 7)).length;
    // há quanto tempo persiste, mesmo anotando de vez em quando: volta enquanto o intervalo entre registros for ≤ 10 dias
    // (sem atravessar um "sumiu" que ela marcou)
    const sumiu = L.map((ep) => ep.sumiuEm).filter(Boolean).sort().pop() || '';
    const datas = [...new Set(L.flatMap((ep) => ep.regs.map((r) => r.date)))].filter((d) => d > sumiu && dd(d, hoje) >= 0).sort();
    let ini = datas[datas.length - 1] || null;
    for (let i = datas.length - 2; i >= 0 && ini; i--) { if (dd(datas[i], ini) <= 10) ini = datas[i]; else break; }
    const eps = (n) => L.filter((ep) => dd(ep.de, hoje) >= 0 && dd(ep.de, hoje) <= n).length;
    out.push({ sintoma, nome: nomeSintoma(sintoma), marcas: [...new Set(marcas)], aberto, semNoticia, episodios: L.length, ep180: eps(180), ep365: eps(365), persisteDesde: aberto ? ini : null, persisteDias: aberto && ini ? dd(ini, hoje) + 1 : 0, janelas: jan, atual: { de: atual.de, ate: atual.ate, dias: atual.dias, fechado: atual.fechado, intensidade: I.length ? I[I.length - 1].v : null },
      aposMetodo: apos ? { desde: apos.d, metodo: apos.m.metodo, txt: `começou ${dd(apos.d, prim.de)} dias depois de ${metodoDe(apos.m.metodo).nome.toLowerCase()} (só relação de tempo, não quer dizer que um causou o outro)` } : null,
      perto_menstruacao: preMenstruais >= 2 ? preMenstruais : 0 });
  }
  return out.sort((a, b) => (b.aberto - a.aberto) || (b.atual.ate < a.atual.ate ? -1 : 1));
}

/* ---------- correlação: sintomas que aparecem no mesmo dia (não é causa) ---------- */
export function correlacoes(registros, min = 2) {
  const porDia = new Map();
  for (const r of registros) if (r && r.sintoma && PRESENTE(r)) (porDia.get(r.date) || porDia.set(r.date, new Set()).get(r.date)).add(r.sintoma);
  const conta = new Map(), cada = new Map();
  for (const S of porDia.values()) { const A = [...S].sort(); A.forEach((x) => cada.set(x, (cada.get(x) || 0) + 1)); for (let i = 0; i < A.length; i++) for (let j = i + 1; j < A.length; j++) { const k = `${A[i]}|${A[j]}`; conta.set(k, (conta.get(k) || 0) + 1); } }
  return [...conta].filter(([, n]) => n >= min).map(([k, n]) => { const [a, b] = k.split('|'); return { a, b, juntos: n, indice: +(n / (cada.get(a) + cada.get(b) - n)).toFixed(2), txt: `${nomeSintoma(a)} e ${nomeSintoma(b)} apareceram juntos em ${n} dias` }; }).sort((x, y) => y.juntos - x.juntos);
}

/* ---------- agente 5: segurança ---------- */
export function respostasDoDia({ registros = [], checkins = [] }, hoje) {
  const R = {};
  for (const r of registros) if (r.date === hoje && r.respostas) Object.assign(R, r.respostas);
  for (const c of checkins) if (c.date === hoje && c.respostas) Object.assign(R, c.respostas);
  return R;
}
/* a mesma situação não aparece duas vezes: fica a primeira (a mais grave, e na ordem de REGRAS) de cada família */
const FAMILIA_REGRA = { 'torcao-sinais': 'pelve', 'pelve-emergencia': 'pelve', 'pelve-subita': 'pelve', 'gravidez-urgente': 'gravidez', 'gravidez-dor-sangue': 'gravidez', 'sangramento-intenso': 'sangue', 'sangramento-forte': 'sangue',
  'febre-pelve-vomito': 'infeccao', 'febre-pelve': 'infeccao', 'dip-sinais': 'infeccao', 'corrimento-alterado': 'infeccao', 'hiperestimulo-grave': 'ohss', 'hiperestimulo': 'ohss',
  'gravidez-sinais': 'materno', 'materno-alerta': 'materno', 'materno-febre': 'materno', 'pos-menopausa': 'sangue-fora', 'sangramento-fora-hora': 'sangue-fora' };
export function seguranca(estado, hoje) {
  const regs = estado.registros || [];
  // vale o quadro, não só o dia: sintoma anotado até 3 dias atrás que ela não disse que passou continua contando
  // (dor no pé da barriga anteontem + febre hoje = a combinação que pede atendimento)
  const ativos = ativosEm(regs, hoje, 3);
  const p = perfilReprodutivo(estado, hoje);
  // intensidade de hoje (a maior) e dias seguidos do episódio atual de cada sintoma ativo
  const intensidade = {}, dias = {};
  for (const r of regs) if (r.date === hoje && typeof r.intensidade === 'number' && r.status !== 'sumiu') intensidade[r.sintoma] = Math.max(intensidade[r.sintoma] ?? 0, r.intensidade);
  for (const [k, L] of episodios(regs)) { const ep = L[L.length - 1]; if (ep && !ep.fechado && ativos.has(k)) dias[k] = ep.dias; }
  const A = avaliaRegras({ ativos, respostas: respostasDoDia(estado, hoje), situacao: p.situacao, intensidade, dias });
  const vistas = new Set();
  return A.filter((a) => { const f = FAMILIA_REGRA[a.regra]; if (!f) return true; if (vistas.has(f)) return false; vistas.add(f); return true; })
    .map((a) => ({ ...a, porque: a.motivo.map((it) => rotuloItem(it, ativos)) }));
}
/* "por que estou vendo isso": cada condição da regra nas palavras dela */
const CURTO = { vomito_junto: 'enjoo forte ou vômito junto', sangra_relacao: 'o sangramento aparece depois da relação', dor_progressiva: 'a dor está mais forte a cada mês', atrapalha: 'atrapalha as suas atividades', remedio_alivia: 'o remédio que você usa não alivia', subita: 'começou de repente', tontura_sangue: 'tontura ou sensação de desmaio', dor_ombro: 'dor na ponta do ombro', sangra_forte: 'sangramento forte', falta_ar: 'falta de ar', febre_junto: 'febre ou calafrio', pode_gravida: 'chance de gravidez', absorventes: 'troca do absorvente a cada hora', pior_vida: 'a pior dor de cabeça da vida', fraqueza_lado: 'fraqueza de um lado', fala_confusa: 'fala enrolada', confusa_sonolenta: 'confusão ou sonolência', seguranca: 'pensamentos de se machucar', dor_costas_lado: 'dor nas costas de um lado', local_vermelho: 'local vermelho ou com pus', dias_assim: 'há mais de 2 semanas', consegue_beber: 'não consegue beber água' };
export function rotuloItem(item, ativos = null) {
  const t = item[0], v = item.slice(2);
  if (t === 's') return `Você registrou: ${nomeSintoma(v).toLowerCase()}`;
  if (t === 'g') { const L = (GRUPOS[v] || []).filter((x) => !ativos || ativos.has(x)); return `Você registrou: ${L.slice(0, 2).map((x) => nomeSintoma(x).toLowerCase()).join(' e ')}`; }
  if (t === 'p') return `Seu perfil: ${(SITUACOES[v] || v).toLowerCase()}`;
  if (t === 'i') { const [k, n] = v.split('>='); return `${nomeSintoma(k)} com intensidade ${n} ou mais`; }
  if (t === 'd') { const [k, n] = v.split('>='); return `${nomeSintoma(k)} há ${n} dias ou mais`; }
  if (t === 'r') { const [k, val] = v.split('='); return CURTO[k] ? `Você respondeu: ${CURTO[k]}` : `Você respondeu “${pergunta(k)?.t || k}”: ${val}`; }
  return v;
}

/* ---------- agente 3: investigação adaptativa ---------- */
const VARIAVEIS = new Set(['intensidade', 'evolucao', 'tontura_sangue', 'febre_junto', 'absorventes', 'seguranca', 'confusa_sonolenta', 'consegue_beber', 'temperatura', 'horas_sono']); // mudam de um dia pro outro
const atende = (q, resp) => !q.se || String(resp[q.se[0]] ?? '').toLowerCase() === String(q.se[1]).toLowerCase();
export function investigacao(estado, hoje, { max = 3, alertas = null } = {}) {
  const A = alertas || seguranca(estado, hoje);
  if (A.some((a) => a.nivel === 'emergencia')) return []; // emergência: para as perguntas não essenciais
  const mem = estado.memoria || {}, feitas = mem.perguntas || {};
  const jaHoje = (chave) => feitas[chave] === hoje;
  const out = [], E = episodios(estado.registros || []);
  const respHoje = respostasDoDia(estado, hoje);
  // 1) seguimento: sintoma sem notícia há mais de 1 dia → "passou?"
  for (const [s, L] of E) {
    const ep = L[L.length - 1];
    if (!ep.fechado && dd(ep.ate, hoje) >= 1 && dd(ep.ate, hoje) <= 14 && !jaHoje(`seg:${s}`)) out.push({ chave: `seg:${s}`, sintoma: s, tipo: 'seguimento', k: 'seguimento', t: dd(ep.ate, hoje) === 1 ? `Ontem você contou: ${nomeSintoma(s).toLowerCase()}. E hoje?` : `No dia ${fmt(ep.ate)} você contou: ${nomeSintoma(s).toLowerCase()}. Como está agora?`, op: ['Sumiu', 'Melhorou', 'Igual', 'Piorou'], prioridade: 5 });
  }
  // 2) perguntas do conjunto de cada sintoma ativo hoje (urgentes primeiro; atributos fixos uma vez por episódio)
  for (const s of ativosEm(estado.registros || [], hoje, 0)) {
    const info = sintomaInfo(s); if (!info) continue;
    const ep = E.get(s)?.slice(-1)[0], resp = { ...(ep?.respostas || {}), ...respHoje };
    for (const k of CAT.conjuntos[info.q] || CAT.conjuntos.geral) {
      const q = CAT.perguntas[k]; if (!q || !atende(q, resp)) continue;
      const chave = VARIAVEIS.has(k) ? `${s}:${k}:${hoje}` : `${s}:${k}:${ep?.de}`;
      if (feitas[chave] || (VARIAVEIS.has(k) ? k in respHoje : k in resp)) continue;
      out.push({ chave, sintoma: s, k, ...q, prioridade: q.urg ? 4 : 2 });
    }
  }
  // 3) padrão aprendido: sintoma que costuma vir antes da menstruação, na janela
  for (const t of estado._temporal || []) if (t.perto_menstruacao && !t.aberto && estado._proxMenstruacao && dd(hoje, estado._proxMenstruacao) >= 0 && dd(hoje, estado._proxMenstruacao) <= 7 && !jaHoje(`padrao:${t.sintoma}`))
    out.push({ chave: `padrao:${t.sintoma}`, sintoma: t.sintoma, tipo: 'padrao', k: 'padrao', t: `Você costuma ter ${t.nome.toLowerCase()} nos dias antes da menstruação. Está sentindo de novo?`, tipo2: 'sn', op: ['Sim', 'Não'], prioridade: 3 });
  // 4) completar o perfil (datas do método)
  const pr = perfilReprodutivo(estado, hoje);
  for (const pd of pr.pendencias) if (!feitas[`perfil:${pd.campo}`]) out.push({ chave: `perfil:${pd.campo}`, tipo: 'perfil', k: pd.campo, t: pd.txt, prioridade: 1 });
  // poucas por vez: no máximo 2 de um mesmo sintoma, as mais importantes primeiro
  const porSint = new Map(), sel = [];
  for (const q of out.sort((a, b) => b.prioridade - a.prioridade)) { const n = porSint.get(q.sintoma || q.chave) || 0; if (n >= 2) continue; porSint.set(q.sintoma || q.chave, n + 1); sel.push(q); if (sel.length >= max) break; }
  return sel;
}

/* ---------- perfil de acompanhamento (o que a IA e as telas consultam antes de perguntar) ---------- */
export function perfilAcompanhamento(estado, hoje, an) {
  const t = an.temporal;
  return {
    atualizadoEm: hoje, versaoMotor: VERSAO_MOTOR, versaoRegras: VERSAO_REGRAS,
    perfil: an.perfil.situacaoTxt + (an.perfil.metodo ? ` · ${metodoDe(an.perfil.metodo.metodo).nome}` : ''),
    recorrentes: t.filter((x) => x.marcas.includes('recorrente')).map((x) => x.sintoma),
    recentes: t.filter((x) => x.aberto).map((x) => ({ sintoma: x.sintoma, marcas: x.marcas })),
    eventos: (estado.eventos || []).slice(-10).map((e) => ({ categoria: e.categoria, titulo: e.titulo, data: e.data })),
    pendentes: an.perfil.pendencias.map((p) => p.campo),
    perguntas: an.perguntas.map((q) => q.chave),
    alertasAbertos: an.alertas.map((a) => a.regra),
  };
}

/* ---------- agente 7: comunicação (humana, sem alarme falso e sem tranquilizar indevidamente) ---------- */
export function comunicacao(an, { nome = '' } = {}) {
  const oi = nome ? `${nome}, ` : '';
  const A = an.alertas[0];
  if (A && A.nivel === 'emergencia') return { humor: 'preocupado', titulo: A.titulo, texto: A.acao, apoio: 'Primeiro, cuide disso. Depois a gente anota tudo com calma.' };
  if (A && A.nivel === 'hoje') return { humor: 'preocupado', titulo: A.titulo, texto: A.acao, apoio: `${oi}eu deixo tudo anotado para você mostrar.` };
  const O = (an.observacoes || [])[0];
  const t = an.temporal, piorou = t.find((x) => x.aberto && x.marcas.includes('piorou')), melhorou = t.find((x) => x.marcas.includes('melhorou') || x.marcas.includes('sumiu')), voltou = t.find((x) => x.marcas.includes('voltou'));
  if (A) return { humor: 'atento', titulo: A.titulo, texto: A.acao, apoio: 'Não é para se assustar: é para alguém examinar com cuidado. O resumo da consulta já está pronto.' };
  if (O && O.nivel !== 'info') return { humor: 'atento', titulo: O.titulo, texto: O.texto.split(/(?<=\.)\s/)[0], apoio: 'Juntei o que você contou para entender melhor.' };
  if (piorou) return { humor: 'carinho', titulo: `${piorou.nome} piorou`, texto: `Desde ${fmt(piorou.atual.de)}. Se continuar piorando, procure atendimento.`, apoio: `${oi}me conta como vai amanhã?` };
  if (voltou) return { humor: 'carinho', titulo: `${voltou.nome} voltou`, texto: 'Já aconteceu antes. Guardei as datas para comparar.', apoio: 'Acompanhar é o jeito certo.' };
  if (melhorou) return { humor: 'feliz', titulo: `${melhorou.nome}: melhorou`, texto: 'Que bom! Sigo de olho com você.', apoio: `${oi}fico feliz em saber 💛` };
  if (t.some((x) => x.aberto)) return { humor: 'carinho', titulo: 'Acompanhando com você', texto: 'Amanhã eu pergunto como está.', apoio: 'Qualquer mudança, me conta.' };
  return { humor: 'feliz', titulo: 'Tudo tranquilo', texto: 'Nenhum sintoma ativo. Se algo aparecer, é só me contar.', apoio: `${oi}que bom te ver bem!` };
}

/* ---------- análise completa (os agentes em sequência, cada um com o que precisa) ---------- */
export function analisa(estado, hoje, { nome = '', menstruacoes = [], proxMenstruacao = null, periodos = [], emergencia = [], metodoCiclo = null, idade = null } = {}) {
  const perfil = perfilReprodutivo(estado, hoje);
  const temporal = analiseTemporal({ registros: estado.registros || [], metodos: estado.metodos || [], menstruacoes }, hoje);
  const alertas = seguranca(estado, hoje);
  const perguntas = investigacao({ ...estado, _temporal: temporal, _proxMenstruacao: proxMenstruacao }, hoje, { alertas });
  // "dor forte hoje" some quando um aviso de dor no pé da barriga já fala dela (sem repetir a mesma coisa duas vezes)
  const dorCoberta = alertas.some((a) => /^(pelve|gravidez|febre-pelve|torcao|dip)/.test(a.regra));
  const infeccaoCoberta = alertas.some((a) => /^(febre-pelve|dip-sinais)/.test(a.regra));
  const observacoes = coerencia({ perfil, registros: estado.registros || [], metodos: estado.metodos || [], temporal, periodos, emergencia, metodoCiclo, idade }, hoje)
    .filter((o) => !(dorCoberta && o.id === 'dor-forte') && !(infeccaoCoberta && o.id === 'dor-e-corrimento'));
  const an = { hoje, perfil, temporal, alertas, perguntas, observacoes, correlacoes: correlacoes(estado.registros || []) };
  an.acompanhamento = perfilAcompanhamento(estado, hoje, an);
  an.comunicacao = comunicacao(an, { nome });
  // trilha de auditoria: só contagens e níveis (nenhum conteúdo íntimo)
  an.auditoria = { em: new Date().toISOString(), versaoMotor: VERSAO_MOTOR, versaoRegras: VERSAO_REGRAS, versaoCatalogo: CAT.versaoCatalogo, entradas: { registros: (estado.registros || []).length, checkins: (estado.checkins || []).length }, saidas: { alertas: alertas.map((a) => a.nivel), observacoes: observacoes.map((o) => o.nivel), perguntas: perguntas.length } };
  return an;
}

/* ---------- agente 6: relatório para a consulta ----------
   Organizado como um resumo clínico: 1) quem é / método / ciclo, 2) o que pede atenção (com a base),
   3) evolução de cada sintoma (linha do tempo), 4) ciclo, 5) remédios e procedimentos, 6) perguntas para levar.
   Separa sempre o que ELA informou do que o app calculou. */
const valorLegivel = (v) => (Array.isArray(v) ? (v.length ? v.join(', ') : 'nenhum') : v === 'sim' ? 'sim' : v === 'nao' || v === 'não' ? 'não' : String(v));
const ROTULO_CURTO = { cor: 'Cor', consistencia: 'Aspecto', quantidade: 'Quantidade', odor: 'Cheiro diferente', coceira: 'Coceira', ardencia: 'Ardência', dor_urinar: 'Dor ao urinar', local_dor: 'Local', tipo_dor: 'Tipo de dor', comecou: 'Começou', evolucao: 'Evolução', ja_teve: 'Já teve antes', remedio_alivia: 'Remédio alivia', atrapalha: 'Atrapalha atividades', pode_gravida: 'Chance de gravidez', piora_mexer: 'Piora ao se mexer', sinais_dor: 'Sinais junto', dias_sangrando: 'Dias sangrando', absorventes: 'Absorvente a cada hora', coagulo_grande: 'Coágulos grandes', febre_junto: 'Febre', tontura_sangue: 'Tontura', subita: 'Começo súbito', dor_ombro: 'Dor no ombro', dor_ciclica: 'Vem na época da menstruação', dor_progressiva: 'Mais forte a cada mês', sangra_relacao: 'Sangra depois da relação', vomito_junto: 'Enjoo ou vômito junto', parceiro_sintoma: 'Parceria com sintoma', odor_pos: 'Cheiro piora após relação/menstruação', seguimento: 'Como estava' };
export const rotuloResposta = (k) => ROTULO_CURTO[k] || CAT.perguntas[k]?.t || k;
/* respostas que só repetem uma de várias escolhas ("Sinais junto: nenhum" já diz "tontura: não") não aparecem de novo */
export function respostasVisiveis(respostas) {
  const R = respostas || {}, oculta = new Set(['intensidade']);
  for (const k of Object.keys(R)) { const q = CAT.perguntas[k]; if (q && q.tipo === 'varias' && q.exp) for (const alvo of Object.values(q.exp)) oculta.add(alvo); }
  return Object.entries(R).filter(([k]) => !oculta.has(k));
}
const detalhesDe = (respostas) => respostasVisiveis(respostas).map(([k, v]) => `${rotuloResposta(k)}: ${valorLegivel(v)}`);
export function relatorio(estado, hoje, { nome = '', dias = 90, menstruacoes = [], periodos = [], emergencia = [], metodoCiclo = null, idade = null } = {}) {
  const an = analisa(estado, hoje, { nome, menstruacoes, periodos, emergencia, metodoCiclo, idade });
  const desde = mais(hoje, -dias);
  const regs = (estado.registros || []).filter((r) => r.date >= desde).sort((a, b) => (a.date < b.date ? -1 : 1));
  const linhas = regs.map((r) => ({ data: r.date, sintoma: nomeSintoma(r.sintoma), id: r.sintoma, intensidade: r.intensidade ?? null, status: r.status || 'presente', respostas: Object.entries(r.respostas || {}).map(([k, v]) => [CAT.perguntas[k]?.t || k, v]), detalhes: detalhesDe(r.respostas), nota: r.nota || '' }));
  const porSintoma = an.temporal.filter((t) => t.janelas.d90 > 0 || t.aberto).map((t) => {
    const L = linhas.filter((l) => l.id === t.sintoma), I = L.map((l) => l.intensidade).filter((v) => typeof v === 'number');
    return { nome: t.nome, situacao: t.aberto ? 'Em acompanhamento' : 'Passou', marcas: t.marcas, desde: t.atual.de, ultimo: t.atual.ate, diasNoPeriodo: t.janelas.d90, episodios: t.episodios, intensidadeMax: I.length ? Math.max(...I) : null, intensidadeAtual: t.atual.intensidade, linhas: L };
  });
  const perg = [...new Set([...an.observacoes.map((o) => o.pergunta).filter(Boolean), ...an.alertas.filter((a) => a.nivel === 'breve').map(() => 'O que o exame precisa avaliar nesses sintomas?')])].slice(0, 6);
  const per = periodos.filter((p) => p.ate >= desde);
  return {
    geradoEm: new Date().toISOString(), periodo: { de: desde, ate: hoje }, nome,
    resumo: {
      perfil: an.perfil.situacaoTxt, metodo: an.perfil.metodo ? metodoDe(an.perfil.metodo.metodo).nome + (an.perfil.metodo.nomeComercial ? ` (${an.perfil.metodo.nomeComercial})` : '') : null,
      metodoDesde: an.perfil.metodo ? an.perfil.metodo.inicio || an.perfil.metodo.insercao || an.perfil.metodo.ultimaAplicacao || null : null,
      sangramentoEsperado: { normal: 'Menstruação mensal', pausa: 'Sangramento na pausa', 'pode-parar': 'Pode não menstruar / escapes', nao: 'Sem sangramento esperado' }[an.perfil.sangraEsperado] || null,
      ultimaMenstruacao: per.length ? per[per.length - 1] : null,
      ativos: porSintoma.filter((x) => x.situacao === 'Em acompanhamento').map((x) => ({ nome: x.nome, desde: x.desde, intensidadeAtual: x.intensidadeAtual, intensidadeMax: x.intensidadeMax, marcas: x.marcas })),
    },
    pontos: [
      ...an.alertas.map((a) => ({ nivel: a.nivel, titulo: a.titulo, texto: a.msg, base: a.porque, investigar: a.possibilidades || [] })),
      ...an.observacoes.filter((o) => o.nivel !== 'info').map((o) => ({ nivel: o.nivel, titulo: o.titulo, texto: o.texto, base: o.base, investigar: o.possibilidades || [] })),
    ],
    relacoes: [...an.observacoes.filter((o) => o.nivel === 'info').map((o) => `${o.titulo}: ${o.texto}`), ...an.correlacoes.slice(0, 4).map((c) => c.txt)],
    porSintoma, ciclo: { periodos: per.map((p) => ({ ...p, dias: dd(p.de, p.ate) + 1 })), emergencia: emergencia.filter((d) => d >= desde) },
    perguntas: perg,
    informado: { // o que ELA contou
      perfil: an.perfil.situacaoTxt, metodo: an.perfil.metodo ? { nome: metodoDe(an.perfil.metodo.metodo).nome, ...an.perfil.metodo } : null,
      datasMetodo: an.perfil.datas, medicamentos: estado.meds || [], eventos: (estado.eventos || []).slice().sort((a, b) => (a.data < b.data ? -1 : 1)),
      registros: linhas, menstruacoes: menstruacoes.filter((d) => d >= desde),
    },
    analise: { // o que o Lembra calculou (não é diagnóstico)
      evolucao: an.temporal.map((t) => ({ sintoma: t.nome, marcas: t.marcas, diasNoPeriodo: t.janelas.d90, episodios: t.episodios, aposMetodo: t.aposMetodo?.txt || null, pertoDaMenstruacao: t.perto_menstruacao })),
      juntos: an.correlacoes.slice(0, 6).map((c) => c.txt),
      alertas: [...an.alertas.map((a) => ({ data: hoje, nivel: a.nivel, msg: a.msg })), ...(estado.alertas || []).filter((a) => a.date >= desde && a.date !== hoje).map((a) => ({ data: a.date, nivel: a.nivel, msg: a.msg }))],
      perguntasPendentes: an.perguntas.map((q) => q.t),
    },
    aviso: 'Resumo organizado pelo app Lembra a partir do que a própria pessoa registrou. Os “pontos de atenção” e a evolução são cálculos automáticos de tempo e coerência entre os registros: não é diagnóstico e não substitui a avaliação profissional.',
    versoes: an.auditoria,
  };
}
export { METODOS, fmt, mais, dd };
