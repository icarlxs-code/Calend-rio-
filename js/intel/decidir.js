/* Lembra Intelligence · decisões reutilizáveis
   Um estado, várias perguntas tipadas, respostas por ID. A preparação do texto (normalização, trechos, vetores)
   é feita UMA vez e reaproveitada. Registro fechado de tarefas: texto do usuário nunca vira função, caminho, URL ou expressão.
   Regra determinística → probabilidade null. Só o modelo calibrado dá probabilidade (e nunca decide permissão). */
import { prepara } from './texto.js';
import { analisaFrase, ATO_PUBLICO } from './regras.js';
import { interpreta } from './plano.js';
import { achaHoras, achaDatas } from './tempo.js';

export const VERSAO = 'decidir-1.0.0';
const TIPOS = new Set(['enum', 'conjunto', 'booleano', 'campos', 'numero']);
const LIMITE_PERGUNTAS = 16;

const ctxDe = (estado, cache) => {
  if (!cache.prep) cache.prep = prepara(estado.texto);
  if (!cache.rel) cache.rel = { hoje: estado.hoje, agoraMin: estado.agoraMin ?? 0 };
  if (!cache.trechos) cache.trechos = cache.prep.longo ? [] : analisaFrase(cache.prep, cache.rel, estado.prefs || {});
  return cache;
};
const plano = (estado, cache) => (cache.plano ||= interpreta(estado.texto, { ...cache.rel, prep: cache.prep }, estado.dados || {}));

/* registro: { tipo, entradas, opcoesValidas?, chavesValidas?, depende, avalia(estado, pergunta, cache, ctx) → { valor, origem, probabilidade, motivos, ... } } */
export const TAREFAS = {
  ato: { versao: '1', tipo: 'enum', entradas: ['texto'], opcoesValidas: ['consulta', 'pedido', 'relato', 'correcao', 'outro'],
    avalia(e, q, c, ctx) {
      const T = ctxDe(e, c).trechos;
      const porTrecho = T.map((t) => {
        let ato = ATO_PUBLICO[t.ato], origem = 'regra', prob = null;
        // o modelo só entra onde a regra não soube (e nunca contra negação ou citação)
        if (t.ato === 'desconhecido' && ctx.modelo) { const m = ctx.modelo.preve('ato', t.n); if (m && m.aceito) { ato = ATO_PUBLICO[m.rotulo] || 'outro'; origem = 'modelo'; prob = m.p; } }
        return { posicao: [c.prep.toks[t.i].s, c.prep.toks[t.j - 1].e], valor: ato, origem, probabilidade: prob, motivos: t.motivos };
      });
      if (!porTrecho.length) return { valor: null, status: 'incerto', origem: 'regra', motivos: ['texto vazio ou longo demais'] };
      const v = porTrecho[0];
      return { valor: v.valor, origem: v.origem, probabilidade: v.probabilidade, motivos: v.motivos.slice(0, 3), trechos: porTrecho.length > 1 ? porTrecho.map(({ posicao, valor }) => ({ posicao, valor })) : undefined };
    } },
  dominios: { versao: '1', tipo: 'conjunto', entradas: ['texto'], opcoesValidas: ['agenda', 'financas', 'saude', 'ajustes', 'navegacao'],
    avalia(e, q, c) { const s = [...new Set(ctxDe(e, c).trechos.map((t) => t.dominio).filter(Boolean))]; return { valor: s, origem: 'regra', motivos: s.length ? [] : ['nenhum domínio reconhecido'] }; } },
  temNegacao: { versao: '1', tipo: 'booleano', entradas: ['texto'],
    avalia(e, q, c) { const T = ctxDe(e, c).trechos; return { valor: T.some((t) => t.negacao), origem: 'regra', motivos: [], trechos: T.length > 1 ? T.map((t) => ({ posicao: [c.prep.toks[t.i].s, c.prep.toks[t.j - 1].e], valor: t.negacao })) : undefined }; } },
  campos: { versao: '1', tipo: 'campos', entradas: ['texto', 'hoje'], chavesValidas: ['valorCentavos', 'data', 'hora', 'descricao', 'recorrencia'],
    avalia(e, q, c) {
      ctxDe(e, c); const p = plano(e, c); const it = p.itens[0];
      const out = {}, fontes = {}, posicoes = {};
      const T = c.trechos[0];
      for (const k of q.chaves) {
        if (k === 'valorCentavos') { const v = T?.valores?.at(-1); out[k] = v ? v.c : it?.valorCentavos ?? null; if (v) { fontes[k] = 'explicito'; posicoes[k] = [c.prep.toks[T.i + v.i].s, c.prep.toks[T.i + v.j - 1].e]; } }
        else if (k === 'data') { const d = T?.datas?.find((x) => x.tipo === 'data' || x.tipo === 'momento'); out[k] = it?.data ?? d?.data ?? null; fontes[k] = it?.fontes?.data || (d ? 'explicito' : null); if (d) posicoes[k] = [c.prep.toks[T.i + d.i].s, c.prep.toks[T.i + d.j - 1].e]; }
        else if (k === 'hora') { out[k] = it?.hora ?? null; fontes[k] = it?.fontes?.hora || null; }
        else if (k === 'descricao') { out[k] = it ? it.titulo.toLowerCase() : null; fontes[k] = it ? 'explicito' : null; }
        else if (k === 'recorrencia') { out[k] = it?.recorrencia || null; fontes[k] = it?.recorrencia ? 'explicito' : null; }
      }
      return { valor: out, origem: 'regra', fontes, posicoes, motivos: [] };
    } },
  proximoPasso: { versao: '1', tipo: 'enum', entradas: ['texto', 'hoje'], opcoesValidas: ['responder', 'abrir', 'propor', 'perguntar', 'descartar', 'abster'],
    avalia(e, q, c) { ctxDe(e, c); const p = plano(e, c); if (!q.opcoes.includes(p.saida)) return { valor: null, status: 'incerto', origem: 'regra', motivos: [`a resposta certa (${p.saida}) não está entre as opções`] }; return { valor: p.saida, origem: 'regra', motivos: p.motivos.slice(0, 3) }; } },
  quantidadeItens: { versao: '1', tipo: 'numero', entradas: ['texto', 'hoje'],
    avalia(e, q, c) { ctxDe(e, c); return { valor: plano(e, c).itens.length, origem: 'regra', motivos: [] }; } },
  minutosAte: { versao: '1', tipo: 'numero', entradas: ['texto', 'hoje', 'agoraMin'],
    avalia(e, q, c) {
      ctxDe(e, c); const H = achaHoras(c.prep.toks, e.prefs || {}).find((x) => x.min != null);
      const D = achaDatas(c.prep.toks, c.rel).find((x) => x.tipo === 'data' || x.tipo === 'momento');
      if (!H && D?.tipo !== 'momento') return { valor: null, status: 'incerto', origem: 'regra', motivos: ['sem horário na frase'] };
      const data = D?.data || e.hoje, min = D?.tipo === 'momento' ? D.min : H.min;
      const dias = Math.round((Date.UTC(...data.split('-').map((x, i) => Number(x) - (i === 1 ? 1 : 0))) - Date.UTC(...e.hoje.split('-').map((x, i) => Number(x) - (i === 1 ? 1 : 0)))) / 864e5);
      return { valor: dias * 1440 + min - (e.agoraMin ?? 0), origem: 'regra', motivos: [] };
    } },
};

function valida(q, vistos) {
  if (!q || typeof q !== 'object') return 'pergunta inválida';
  if (typeof q.id !== 'string' || !/^[\w-]{1,40}$/.test(q.id)) return 'id inválido';
  if (vistos.get(q.id) > 1) return 'id repetido';
  const t = TAREFAS[Object.prototype.hasOwnProperty.call(TAREFAS, q.tarefa) ? q.tarefa : ''];
  if (!t) return 'tarefa desconhecida';
  if (!TIPOS.has(q.tipo) || q.tipo !== t.tipo) return `tipo esperado: ${t.tipo}`;
  if (t.opcoesValidas) { if (!Array.isArray(q.opcoes) || !q.opcoes.length || q.opcoes.length > 12) return 'opções ausentes'; if (q.opcoes.some((o) => typeof o !== 'string' || !t.opcoesValidas.includes(o))) return 'opção fora do registro'; }
  if (t.tipo === 'campos') { if (!Array.isArray(q.chaves) || !q.chaves.length) return 'chaves ausentes'; if (q.chaves.some((k) => !t.chavesValidas.includes(k))) return 'chave fora do registro'; }
  return null;
}

export async function decidir(estado, perguntas, ctx = {}) {
  if (!estado || typeof estado.texto !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(estado.hoje || '')) throw Object.assign(new Error('estado inválido'), { codigo: 'ESTADO_INVALIDO' });
  if (!Array.isArray(perguntas) || perguntas.length > LIMITE_PERGUNTAS) throw Object.assign(new Error('perguntas inválidas'), { codigo: 'PERGUNTAS_INVALIDAS' });
  const vistos = new Map(); perguntas.forEach((q) => vistos.set(q?.id, (vistos.get(q?.id) || 0) + 1));
  const cache = {}; // preparação compartilhada entre as perguntas
  ctx.preparacoes = 0;
  const resp = [];
  for (const q of perguntas) {
    const erro = valida(q, vistos);
    if (erro) { resp.push({ id: q?.id ?? null, status: 'invalido', valor: null, origem: 'validacao', probabilidade: null, motivos: [erro], versao: VERSAO }); continue; }
    const t = TAREFAS[q.tarefa];
    if (prepara(estado.texto).longo && q.tarefa !== 'temNegacao') { resp.push({ id: q.id, status: 'indisponivel', valor: null, origem: 'regra', probabilidade: null, motivos: ['texto acima do limite'], versao: VERSAO }); continue; }
    try {
      if (!cache.prep) ctx.preparacoes++;
      const r = t.avalia(estado, q, cache, ctx);
      let valor = r.valor;
      if (t.tipo === 'conjunto' && Array.isArray(valor)) valor = valor.filter((v) => q.opcoes.includes(v));
      if (t.tipo === 'enum' && valor != null && !q.opcoes.includes(valor)) { resp.push({ id: q.id, status: 'incerto', valor: null, origem: r.origem, probabilidade: null, motivos: ['a resposta não está entre as opções'], versao: VERSAO }); continue; }
      resp.push({ id: q.id, status: r.status || 'ok', valor, origem: r.origem, probabilidade: r.probabilidade ?? null, motivos: (r.motivos || []).slice(0, 3), versao: `${VERSAO}/${q.tarefa}@${t.versao}`, ...(r.fontes ? { fontes: r.fontes } : {}), ...(r.posicoes ? { posicoes: r.posicoes } : {}), ...(r.trechos ? { trechos: r.trechos } : {}) });
    } catch (e) { resp.push({ id: q.id, status: 'indisponivel', valor: null, origem: 'erro', probabilidade: null, motivos: ['falha interna'], versao: VERSAO }); }
  }
  return resp;
}
