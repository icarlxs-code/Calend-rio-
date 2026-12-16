/* Lembra Intelligence · rascunho, confirmação e desfazer
   Estados: rascunho → aguardando (pergunta pendente) → pronto → confirmacao_adicional → executando → feito | parcial | falha | cancelado | desfeito
   Regras que nenhum modelo muda:
   - só um toque no cartão ATUAL (token = versão do rascunho) executa; editar invalida o token;
   - conta e espaço são conferidos no toque e de novo logo antes de gravar;
   - cada item tem chave estável (lote:item): repetir o mesmo Confirmar nunca grava duas vezes;
   - falha no meio: mostra o que foi feito, repete só o que faltou, e o desfazer volta só o lote. */
import { prepara, norm } from './texto.js';
import { achaValores } from './numeros.js';
import { achaDatas, achaHoras, hhmm } from './tempo.js';
import { segmenta } from './regras.js';
import { chaves } from './plano.js';

const VALIDADE_MS = 30 * 60 * 1000;
let n = 0;
const idLote = (agora) => `L${agora.toString(36)}${(++n).toString(36)}${Math.random().toString(36).slice(2, 6)}`;

export function novoRascunho(plano, { conta, espaco, agora = Date.now(), versaoEstado = 0 }) {
  return {
    id: idLote(agora), conta, espaco, versaoEstado, criadoEm: agora, expiraEm: agora + VALIDADE_MS,
    versao: 1, estado: plano.pergunta ? 'aguardando' : 'pronto',
    itens: plano.itens.map((it) => ({ ...it, status: 'pendente' })),
    pergunta: plano.pergunta || null, pendenteItem: plano.pendenteItem || null,
  };
}
const mexeu = (r) => { r.versao++; if (r.estado === 'confirmacao_adicional') r.estado = 'pronto'; };
export const precisaSegunda = (r) => r.itens.some((it) => (it.tipo === 'excluir' && ((it.alvos || []).length > 3 || it.escopo === 'serie' || it.escopo === 'futuras')));

const ORD = { primeiro: 0, primeira: 0, segundo: 1, segunda: 1, terceiro: 2, terceira: 2, quarto: 3, quarta: 3, quinto: 4, quinta: 4 };
function achaItem(r, ws, texto) {
  for (const w of ws) if (w in ORD && r.itens[ORD[w]]) return [r.itens[ORD[w]]];
  if (ws.includes('ultimo') || ws.includes('ultima')) return [r.itens[r.itens.length - 1]];
  const ks = chaves(texto).filter((w) => !/^(tira|tirar|remove|sem|passou|mudou|era|fica|agora|hora|horario|valor)$/.test(w));
  const ach = r.itens.filter((it) => { const t = new Set([...chaves(it.titulo), ...chaves(it.titulo).map((x) => x.replace(/r$/, '')).filter((x) => x.length > 3)]); return ks.some((w) => t.has(w) || t.has(w.replace(/mento$/, 'r')) || [...t].some((x) => x.length > 4 && (w.startsWith(x.slice(0, 5)) || x.startsWith(w.slice(0, 5))))); });
  return ach;
}

/* aplica um turno de conversa ao rascunho ativo.
   Devolve { acao: 'editou'|'removeu'|'descartar'|'esclarecer'|'respondeu'|'novo', texto, r } — nunca executa nada. */
export function editaRascunho(r0, texto, { hoje, agoraMin, prefs = {} } = {}) {
  const r = structuredClone(r0);
  const p = prepara(texto), w = p.n.replace(/[.!]+$/, '').trim();
  const rel = { hoje, agoraMin };
  if (/^(cancela|cancele|cancelar|esquece|esqueca|descarta|descarte|deixa (pra|para) la|nao quero mais|nao precisa)( isso| tudo| isso ai| esse| essa)?$/.test(w)) { r.estado = 'cancelado'; mexeu(r); return { acao: 'descartar', r, texto: 'Cancelado. Nada foi salvo.' }; }
  if (/^(pode deixar|deixa assim|ok|okay|beleza|blz|sim|isso|certo|show|ta bom|esta bom|pode ser|tanto faz|tudo bem|fechado)$/.test(w)) return { acao: 'esclarecer', r: r0, texto: `Quer que eu salve ${r.itens.length === 1 ? 'esse item' : `os ${r.itens.length} itens`}? Toque em Confirmar no cartão, ou em Cancelar.` };
  // resposta à pergunta pendente (hora 4h/16h, escopo, alvo, data)
  if (r.pergunta) {
    const H = achaHoras(p.toks, prefs), D = achaDatas(p.toks, rel);
    if (r.pergunta.campo === 'hora') {
      const alvo = r.itens.find((it) => it.pendente === 'hora');
      let min = H.find((x) => x.min != null)?.min;
      if (min == null) { const m = /^(\d{1,2})(h)?$/.exec(w.replace(/^as /, '')); if (m) min = Number(m[1]) * 60; }
      if (alvo && min != null && r.pergunta.opcoes?.some((o) => o.valor === min)) { alvo.hora = min; alvo.fontes = { ...alvo.fontes, hora: 'explicito' }; delete alvo.pendente; r.pergunta = null; r.estado = 'pronto'; mexeu(r); return { acao: 'editou', r, texto: `Certo, ${hhmm(min)}.` }; }
    }
    if (r.pergunta.campo === 'data') {
      const d = D.find((x) => x.tipo === 'data');
      const alvo = r.itens.find((it) => it.id === r.pergunta.itemId) || r.itens.find((it) => it.pendente === 'data');
      if (d && alvo) { alvo.data = d.data; alvo.fontes = { ...alvo.fontes, data: 'explicito' }; delete alvo.pendente; r.pergunta = null; r.estado = 'pronto'; mexeu(r); return { acao: 'editou', r, texto: 'Anotei a data.' }; }
    }
    if (r.pergunta.campo === 'escopo' && r.pendenteItem) {
      const esc = /\b(serie|todas|todos|inteira)\b/.test(w) ? 'serie' : /\b(proximas|futuras|seguintes)\b/.test(w) ? 'futuras' : /\b(so|esta|essa|uma|ocorrencia|hoje|sexta)\b/.test(w) ? 'ocorrencia' : null;
      if (esc) { r.itens.push({ id: 'i_esc', ...r.pendenteItem, escopo: esc, status: 'pendente', fontes: { escopo: 'explicito' } }); r.pendenteItem = null; r.pergunta = null; r.estado = 'pronto'; mexeu(r); return { acao: 'editou', r, texto: 'Entendido.' }; }
    }
  }
  // tirar um item: "tira o abastecimento", "sem o segundo"
  const mt = /^(tira|tire|tirar|remove|remova|sem|exclui|exclua|apaga|apague|retira)( o| a| os| as)? (.+)$/.exec(w);
  if (mt) {
    const ach = achaItem(r, mt[3].split(' '), mt[3]);
    if (ach.length === 1) { r.itens = r.itens.filter((it) => it !== ach[0] && it.id !== ach[0].id); mexeu(r); if (!r.itens.length) { r.estado = 'cancelado'; return { acao: 'descartar', r, texto: 'Tirei. Não sobrou nada para salvar.' }; } return { acao: 'removeu', r, texto: `Tirei "${ach[0].titulo}" da lista. Nada foi apagado da sua agenda.` }; }
    if (ach.length > 1) return { acao: 'esclarecer', r: r0, texto: `Qual deles? ${ach.map((x) => x.titulo).join(' ou ')}` };
  }
  // correção de campos: "A internet é 129,90 e o médico passou pras quatro da tarde", "O segundo é às 15h30"
  // aqui cada "e" ou vírgula separa uma correção (menos dentro de números: "vinte e cinco", "sete e meia")
  const partes = []; let ini = 0;
  p.toks.forEach((t, k) => {
    const corta = (t.o === ',' || (t.n === 'e' && t.o.toLowerCase() !== 'é') || /^[.;!?]$/.test(t.o)) && !(t.n === 'e' && (/^(meia|quinze|\d+|cinco|dez|vinte|trinta|quarenta|cinquenta)$/.test(p.toks[k + 1]?.n || '') && /^(\d+|um|uma|dois|duas|tres|quatro|cinco|seis|sete|oito|nove|dez|onze|doze|vinte|trinta|quarenta|cinquenta|cem|cento)$/.test(p.toks[k - 1]?.n || '')));
    if (corta) { if (k > ini) partes.push({ i: ini, j: k }); ini = k + 1; }
  });
  if (p.toks.length > ini) partes.push({ i: ini, j: p.toks.length });
  void segmenta;
  let mudou = 0; const ditos = [];
  for (const s of partes) {
    const T = p.toks.slice(s.i, s.j);
    const ws = T.map((t) => t.n), txt = ws.join(' ');
    const V = achaValores(T), H = achaHoras(T, prefs).filter((x) => x.min != null), D = achaDatas(T, rel).filter((x) => x.tipo === 'data');
    // número solto depois de "é" / "fica" também é valor ("a internet é 129,90")
    if (!V.length && !H.length && !D.length) continue;
    let alvo = achaItem(r, ws, txt);
    if (!alvo.length && r.itens.length === 1) alvo = r.itens;
    if (!alvo.length && /^(esse|essa|isso|ele|ela)\b/.test(txt)) alvo = [r.itens[r.itens.length - 1]];
    if (alvo.length !== 1) return { acao: 'esclarecer', r: r0, texto: alvo.length ? `Qual deles: ${alvo.map((x) => x.titulo).join(' ou ')}?` : 'Não entendi qual item mudar. Pode dizer o nome, como "a internet é 129,90"?' };
    const it = alvo[0];
    if (V.length && it.valorCentavos !== undefined && ['conta', 'saida', 'entrada', 'previsao', 'parcelas'].includes(it.tipo)) { it.valorCentavos = V[V.length - 1].c; it.fontes = { ...it.fontes, valor: 'explicito' }; mudou++; ditos.push(`${it.titulo}: valor`); }
    else if (V.length && !H.length && !D.length) return { acao: 'esclarecer', r: r0, texto: `"${it.titulo}" não tem valor. Qual item custa isso?` };
    if (H.length) { it.hora = H[H.length - 1].min; it.fontes = { ...it.fontes, hora: 'explicito' }; delete it.pendente; mudou++; ditos.push(`${it.titulo}: hora`); }
    if (D.length) { it.data = D[D.length - 1].data; it.fontes = { ...it.fontes, data: 'explicito' }; mudou++; ditos.push(`${it.titulo}: data`); }
  }
  if (mudou) { if (r.pergunta?.campo === 'hora' && !r.itens.some((x) => x.pendente === 'hora')) r.pergunta = null; if (!r.pergunta) r.estado = 'pronto'; mexeu(r); return { acao: 'editou', r, texto: 'Atualizei a prévia. Confira antes de confirmar.' }; }
  return { acao: 'novo', r: r0 };
}

/* ---------- executar ---------- */
const travas = new Set();
const RESULTADO = (r, extra = {}) => ({ estado: r.estado, feitos: r.itens.filter((x) => x.status === 'feito').map((x) => x.id), falhas: r.itens.filter((x) => x.status === 'falha').map((x) => x.id), ...extra });

export async function confirma(r, { token, conta, espaco, adaptador, segunda = false, agora = Date.now() }) {
  if (!r || r.estado === 'cancelado' || r.estado === 'desfeito') return { ok: false, motivo: 'inexistente' };
  if (r.estado === 'feito') return { ok: true, repetido: true, ...RESULTADO(r) };
  if (token !== r.versao) return { ok: false, motivo: 'versao', texto: 'A lista mudou. Confira de novo e toque em Confirmar.' };
  if (conta !== r.conta || espaco !== r.espaco) return { ok: false, motivo: 'conta', texto: 'Esta prévia é de outra conta ou espaço. Nada foi feito.' };
  if (agora > r.expiraEm) return { ok: false, motivo: 'expirado', texto: 'A prévia expirou. Escreva de novo.' };
  if (r.estado === 'aguardando' || r.itens.some((it) => it.pendente)) return { ok: false, motivo: 'incompleto', texto: r.pergunta?.texto || 'Falta uma informação.' };
  if (!r.itens.length) return { ok: false, motivo: 'vazio' };
  if (travas.has(r.id)) return { ok: false, motivo: 'em_andamento' };
  if (precisaSegunda(r) && !segunda) { r.estado = 'confirmacao_adicional'; return { ok: false, motivo: 'segunda', texto: 'Isso apaga muita coisa (ou uma série). Confirme mais uma vez.' }; }
  travas.add(r.id);
  try {
    // revalida alvos logo antes de gravar: mesmo id E mesma versão (título igual não basta)
    const mudaram = [];
    for (const it of r.itens) for (const a of [...(it.alvos || []), ...(it.alvoId ? [{ id: it.alvoId, versao: it.alvoVersao }] : [])]) {
      const v = await adaptador.versaoDe(a.id, { conta, espaco });
      if (v === undefined || v === null || (a.versao != null && v !== a.versao)) mudaram.push({ item: it.id, alvo: a.id });
    }
    if (mudaram.length) { r.estado = 'pronto'; r.versao++; return { ok: false, motivo: 'mudou', mudaram, texto: 'Algo mudou na agenda desde a prévia. Revise e confirme de novo.' }; }
    if (adaptador.contaAtual && (await adaptador.contaAtual()) !== conta) return { ok: false, motivo: 'conta', texto: 'A conta mudou. Nada foi feito.' };
    r.estado = 'executando';
    for (const it of r.itens) {
      if (it.status === 'feito') continue;
      const chave = `${r.id}:${it.id}`;
      try {
        const ja = await adaptador.jaFeito(chave, { conta, espaco });
        if (ja) { it.status = 'feito'; it.registro = ja; continue; }
        it.registro = await adaptador.executa(it, chave, { conta, espaco });
        it.status = 'feito'; delete it.erro;
      } catch (e) { it.status = 'falha'; it.erro = String(e?.message || e).slice(0, 120); }
    }
    const f = r.itens.filter((x) => x.status === 'feito').length;
    r.estado = f === r.itens.length ? 'feito' : f ? 'parcial' : 'falha';
    return { ok: r.estado === 'feito', ...RESULTADO(r) };
  } finally { travas.delete(r.id); }
}

export async function desfazLote(r, { conta, adaptador }) {
  if (!r || conta !== r.conta) return { ok: false, motivo: 'conta' };
  const feitos = r.itens.filter((x) => x.status === 'feito').reverse();
  let k = 0;
  for (const it of feitos) { try { if (await adaptador.desfaz(it.registro, { conta, espaco: r.espaco })) { it.status = 'desfeito'; k++; } } catch { /* segue: mostra quantos voltaram */ } }
  if (k === feitos.length) r.estado = 'desfeito';
  return { ok: k === feitos.length, desfeitos: k };
}
export const resumoRascunho = (r) => r.itens.map((it) => ({ id: it.id, titulo: it.titulo, tipo: it.tipo, data: it.data, hora: it.hora, valorCentavos: it.valorCentavos ?? null }));
export { norm };
