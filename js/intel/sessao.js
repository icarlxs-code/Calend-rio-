/* Lembra Intelligence · a conversa local (um roteador só, sem segundo assistente)
   enviar(texto) → { tipo: responder | abrir | propor | perguntar | descartar | abster | obsoleto, texto, cartao?, tela?, origem }
   - Nada grava durante a interpretação: só confirmar({ token }) no cartão atual chama o adaptador.
   - Resultado de um turno antigo (chegou depois do mais novo) é descartado.
   - Trocar de conta limpa rascunhos, lotes, memória de sessão e sugestões dispensadas.
   - Mensagens locais são marcadas local:true e nunca entram no histórico de um assistente remoto. */
import { prepara } from './texto.js';
import { interpreta } from './plano.js';
import { analisaFrase, ORCAMENTO } from './regras.js';
import { novoRascunho, editaRascunho, confirma, desfazLote, precisaSegunda } from './rascunho.js';
import { conflitos } from './conflitos.js';
import { hhmm, dataLegivel } from './tempo.js';

const reais = (c) => `R$ ${(c / 100).toFixed(2).replace('.', ',').replace(/\B(?=(\d{3})+(?!\d))/g, '.')}`;
const ATIVO = new Set(['pronto', 'aguardando', 'confirmacao_adicional', 'parcial', 'falha']);
// o modelo só responde com texto seguro: nunca vira ação
const PELO_MODELO = {
  casual: 'De nada! Quando quiser, é só escrever o que precisa lembrar.',
  fora: 'Isso é conhecimento geral, fora do que eu guardo aqui. Eu cuido da sua agenda, lembretes, contas e remédios.',
  transferencia: 'Eu não movimento dinheiro nem faço pix. Posso anotar um lembrete para você fazer a transferência.',
  clinico: 'Sobre dose e tratamento, quem orienta é um profissional de saúde. Posso lembrar você de falar com ele.',
  hipotese: 'Ainda não sei guardar pedidos com condição ("se..."). Posso criar um lembrete para você decidir na hora.',
  cancela_rascunho: 'Tudo bem, não há nada pendente.',
  navegacao: 'Qual tela você quer abrir? Diga o nome, por exemplo: "abre finanças".',
};

/* linha de um item para o cartão */
export function linhaCartao(it) {
  const ROT = { excluir: `apagar${it.escopo === 'serie' ? ' a série inteira' : it.escopo === 'futuras' ? ' as próximas' : ''}`, baixa: 'marcar como paga', dose: 'registrar dose', remarcar: 'remarcar', saida: 'gasto pago', entrada: 'entrada', previsao: 'previsão de gasto', conta: 'a pagar', parcelas: `${it.parcelas || ''}x` };
  const semHora = ['ajuste', 'baixa', 'conta', 'saida', 'entrada', 'previsao', 'parcelas', 'excluir'].includes(it.tipo);
  return {
    id: it.id, tipo: it.tipo, titulo: it.titulo,
    rotulo: ROT[it.tipo] || '',
    hora: it.pendente === 'hora' ? 'horário?' : it.hora != null ? hhmm(it.hora) : semHora ? '' : 'sem horário',
    valor: it.valorCentavos != null ? reais(it.valorCentavos) : '',
    data: it.data || null,
    repete: it.recorrencia ? (['mensal', 'monthly'].includes(it.recorrencia.freq) ? `todo dia ${it.recorrencia.diaMes}` : it.recorrencia.freq) : '',
    herdouData: !!it.herdouData,
  };
}
export const historicoRemoto = (chat) => (chat || []).filter((m) => !m.local);

export function criaSessao(op) {
  const conta = () => (typeof op.conta === 'function' ? op.conta() : op.conta);
  const espaco = op.espaco || 'personal';
  let r = null, lote = null, turno = 0, prefPendente = null, contaDaSessao = conta();
  const dispensados = new Set();

  const cartao = () => r && {
    lote: r.id, token: r.versao, estado: r.estado, segunda: r.estado === 'confirmacao_adicional' || precisaSegunda(r),
    grupos: Object.entries(r.itens.reduce((g, it) => { (g[it.data || ''] ||= []).push(linhaCartao(it)); return g; }, {}))
      .map(([data, itens]) => ({ data: data || null, titulo: data ? dataLegivel(data) : 'Sem data', itens })),
    total: r.itens.length, pergunta: r.pergunta,
  };
  const resp = (tipo, texto, extra = {}) => ({ tipo, texto, local: true, origem: 'regra', ...extra });
  const confere = () => { if (conta() !== contaDaSessao) trocarConta(conta()); };

  async function enviar(texto) {
    confere();
    const meu = ++turno;
    const rel = op.relogio();
    const prefs = op.prefs ? op.prefs() : {};
    const modelo = op.modelo ? await op.modelo().catch(() => null) : null;
    if (meu !== turno) return { tipo: 'obsoleto', local: true };
    texto = String(texto ?? '');
    // 1) a conversa é sobre o cartão aberto?
    // 1) a conversa é sobre o cartão aberto? (edição vem primeiro; um pedido ou pergunta claramente novos trocam de assunto)
    const pr = prepara(texto);
    const tinha = r && ATIVO.has(r.estado);
    if (tinha && rel.agora <= r.expiraEm) {
      const e = editaRascunho(r, texto, { hoje: rel.hoje, agoraMin: rel.agoraMin, prefs });
      const T = !pr.longo && pr.toks.length ? analisaFrase(pr, { hoje: rel.hoje, agoraMin: rel.agoraMin }, prefs) : [];
      const novoAssunto = ['consulta', 'navegacao', 'ajuste', 'fora'].includes(T[0]?.ato) || (T[0]?.ato === 'pedido' && /^(me )?(marca|marque|marcar|agenda|agende|agendar|anota|anote|lembra|lembre|avisa|avise|cria|crie|coloca|coloque|adiciona|adicione|bota)\b/.test(pr.n));
      if (e.acao === 'descartar') { r = null; return resp('descartar', e.texto && /tire/i.test(e.texto) ? e.texto : 'Pronto, descartei a prévia. Nada foi salvo.'); }
      if (e.acao === 'editou' || e.acao === 'removeu' || e.acao === 'respondeu') { r = e.r; return resp(r.estado === 'aguardando' ? 'perguntar' : 'propor', e.texto, { cartao: cartao() }); }
      if (e.acao === 'esclarecer' && !novoAssunto) return resp('perguntar', e.texto, { cartao: cartao() });
    }
    // 2) interpretação nova (lê os dados, não grava)
    const dados = { ...(op.dados ? op.dados() : {}), prefs };
    const plano = interpreta(texto, { hoje: rel.hoje, agoraMin: rel.agoraMin }, dados);
    const leit = plano.leituras.map((l) => l.texto).filter(Boolean);
    // memória: só sugere (nunca troca sozinha)
    const sug = op.memoria && op.memoria.sugestao(conta(), espaco, texto);
    const dica = sug ? [`Você costuma chamar isso de "${sug}". Quer usar esse nome? É só dizer.`] : [];
    // preferência pedida na conversa: precisa de um sim explícito para guardar
    const pref = plano.itens.find((it) => it.tipo === 'preferencia');
    if (pref) {
      prefPendente = { de: pref.de, para: pref.para };
      return resp('perguntar', `Posso guardar neste aparelho: quando você falar "${pref.de}", eu sugiro "${pref.para}"? Dá para apagar quando quiser.`, { memoria: { opcoes: ['Guardar', 'Agora não'] } });
    }
    if (plano.saida === 'propor' || (plano.saida === 'perguntar' && (plano.itens.length || plano.pendenteItem))) {
      r = novoRascunho(plano, { conta: conta(), espaco, agora: rel.agora });
      return resp(plano.saida, [...(tinha ? ['Troquei a prévia anterior por esta (a outra não foi salva).'] : []), ...leit, ...(plano.pergunta ? [plano.pergunta.texto] : []), ...dica].join('\n') || null, { cartao: cartao(), leituras: plano.leituras });
    }
    if (plano.saida === 'perguntar') return resp('perguntar', plano.pergunta?.texto);
    if (plano.saida === 'abrir') return resp('abrir', leit.join('\n') || null, { tela: plano.abrir.tela });
    if (plano.saida === 'responder') return resp('responder', leit.join('\n'), { leituras: plano.leituras, ...(plano.leituras.length && plano.leituras.every((l) => l.tipo === 'fora') ? { fora: true } : {}) });
    // 3) a regra não soube: o modelo pode dar um texto seguro (nunca uma ação)
    if (modelo && !prepara(texto).longo && !(plano.trechos || []).some((t) => (t.motivos || []).includes(ORCAMENTO))) {
      let m = null; try { m = modelo.preve('ato', prepara(texto).n); } catch { m = null; } // falha do classificador: segue sem ele
      if (m?.aceito && PELO_MODELO[m.rotulo]) return resp(m.rotulo === 'fora' ? 'abster' : 'responder', PELO_MODELO[m.rotulo], { origem: 'modelo', probabilidade: m.p, rotulo: m.rotulo });
    }
    return resp('abster', leit.join('\n') || 'Não entendi. Pode escrever de outro jeito?');
  }

  async function confirmar({ token, segunda = false } = {}) {
    confere();
    if (!r) return { ok: false, motivo: 'inexistente', texto: 'Não há prévia aberta.' };
    const rel = op.relogio();
    const res = await confirma(r, { token, conta: conta(), espaco, adaptador: op.adaptador, segunda, agora: rel.agora });
    if (res.ok || res.estado === 'parcial') lote = r;
    if (res.ok) { r = null; if (op.aoGravar) op.aoGravar(lote); }
    return { ...res, cartao: cartao() };
  }
  async function desfazer() {
    confere();
    if (!lote) return { ok: false, motivo: 'nada', texto: 'Não há nada para desfazer.' };
    const res = await desfazLote(lote, { conta: conta(), adaptador: op.adaptador });
    if (res.ok) lote = null;
    return { ...res, texto: res.ok ? 'Desfeito. Tudo voltou como estava.' : `Voltei ${res.desfeitos} item(ns); o resto não deu.` };
  }
  /* tocar no × de uma linha: tira só ela (o token muda; o cartão antigo deixa de valer) */
  function removerItem(id, token) {
    if (!r || token !== r.versao || !ATIVO.has(r.estado)) return resp('perguntar', 'Essa prévia mudou. Confira a mais nova.');
    r = { ...r, itens: r.itens.filter((it) => it.id !== id), versao: r.versao + 1, estado: r.estado === 'confirmacao_adicional' ? 'pronto' : r.estado };
    if (!r.itens.length) { r = null; return resp('descartar', 'Tirei tudo. Nada foi salvo.'); }
    return resp('propor', null, { cartao: cartao() });
  }
  function cancelar() { const tinha = !!r; r = null; return resp('descartar', tinha ? 'Prévia descartada. Nada foi salvo.' : 'Não há prévia aberta.'); }
  function preferencia(guardar) {
    if (!prefPendente || !op.memoria) return { ok: false };
    const p = prefPendente; prefPendente = null;
    if (!guardar) return { ok: true, guardou: false, texto: 'Tudo bem, não guardei nada.' };
    op.memoria.consentir(conta(), espaco, true);
    return { ok: true, guardou: true, pref: op.memoria.salva(conta(), espaco, p), texto: 'Guardado neste aparelho. Você pode apagar em Ajustes do assistente.' };
  }
  function sugestoes() {
    const rel = op.relogio();
    if (!op.sugestoesAtivas || !op.sugestoesAtivas()) return [];
    return conflitos((op.dados ? op.dados() : {}).eventos || [], { hoje: rel.hoje }, { dispensados });
  }
  const dispensar = (id) => { dispensados.add(id); };
  function trocarConta(nova) { r = null; lote = null; prefPendente = null; dispensados.clear(); turno++; op.memoria?.sair?.(); contaDaSessao = nova; }
  return { enviar, confirmar, desfazer, cancelar, removerItem, preferencia, sugestoes, dispensar, trocarConta, get rascunho() { return r; }, get cartao() { return cartao(); } };
}
