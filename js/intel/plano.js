/* Lembra Intelligence · do texto ao plano
   interpreta(texto, estado, dados) → { saida, itens, leituras, pergunta, abrir, avisos, trechos, motivos }
   saida: 'responder' | 'abrir' | 'propor' | 'perguntar' | 'descartar' | 'abster'
   "dados" é um retrato SÓ DE LEITURA (eventos, finanças, doses, contatos, capacidades, preferências) — nada aqui grava.
   Nunca inventa saldo, horário, placar, diagnóstico ou resultado de gravação. Puro. */
import { prepara, norm, LIMITE_TEXTO } from './texto.js';
import { analisaFrase, CONTA, TELAS } from './regras.js';
import { reais } from './numeros.js';
import { dataLegivel, dataCurta, hhmm, somaDias, diaSemana } from './tempo.js';

const PARADA = new Set(['a', 'o', 'as', 'os', 'um', 'uma', 'de', 'do', 'da', 'dos', 'das', 'no', 'na', 'nos', 'nas', 'em', 'para', 'com', 'e', 'que', 'me', 'meu', 'minha', 'meus', 'minhas', 'ja', 'eu', 'nao', 'ao', 'aos', 'pelo', 'pela', 'este', 'esta', 'esse', 'essa', 'isso', 'mes', 'hoje', 'amanha', 'ontem', 'sexta', 'sabado', 'domingo', 'segunda', 'terca', 'quarta', 'quinta', 'dia', 'as', 'horas', 'so', 'tambem', 'de', 'reais', 'r$']);
const VERBOS = /^(pagar|paguei|pago|paga|levar|leva|marca|marcar|marque|agenda|agendar|lembra|lembrar|lembre|preciso|tenho|quero|vou|apaga|apague|apagar|cancela|cancele|cancelar|remarca|remarcar|remarque|muda|mudar|passa|passar|tira|tirar|desmarca|exclui|excluir|deleta|remove|gastei|gastar|recebi|tomei|tomar|comprei|convide|convida|convidar|abre|abra|que|tem|ja|foi|quanto|quanta|qual|quais|o|significa)$/;
export const chaves = (s) => norm(s).replace(/[^a-z0-9 ]/g, ' ').split(' ').filter((w) => w && !PARADA.has(w) && !VERBOS.test(w));
const casa = (a, b) => { const A = chaves(a), B = new Set(chaves(b)); return A.filter((w) => B.has(w) || B.has(w.replace(/s$/, '')) || B.has(`${w}s`)).length; };

const ACENTO = { pao: 'pão', mae: 'mãe', pai: 'pai', reuniao: 'reunião', medico: 'médico', medica: 'médica', remedio: 'remédio', agua: 'água', cafe: 'café', onibus: 'ônibus', almoco: 'almoço', aniversario: 'aniversário', farmacia: 'farmácia', salao: 'salão', revisao: 'revisão', relatorio: 'relatório', academia: 'academia', mecanico: 'mecânico', cartorio: 'cartório', escritorio: 'escritório', joao: 'João', jose: 'José', conceicao: 'Conceição', feijao: 'feijão', limao: 'limão', sabao: 'sabão', oculos: 'óculos', manutencao: 'manutenção' };
const INFINITIVO = { compra: 'comprar', liga: 'ligar', paga: 'pagar', busca: 'buscar', leva: 'levar', toma: 'tomar', pega: 'pegar', manda: 'mandar', envia: 'enviar', lava: 'lavar', limpa: 'limpar', entrega: 'entregar', renova: 'renovar', troca: 'trocar', faz: 'fazer', marca: 'marcar' };
const ABERTURA = /^(gastar|gasto|no|na|nos|nas|em|do|da|me|nos|lembra|lembre|lembrar|de|que|preciso|precisamos|tenho|temos|quero|queria|marca|marque|marcar|agenda|agende|agendar|anota|anote|anotar|coloca|coloque|cria|crie|avisa|avise|avisar|vou|so|tambem|e|por|favor|pode|depois|ai|entao|gastei|paguei|recebi|comprei|tomei|ja|eu|nao|vamos|bota|adiciona|adicione)$/;

/* título legível a partir do trecho original, sem datas/horas/valores e sem o "me lembra de" do começo */
export function titulo(prep, tr, { remover = [], tipo = '' } = {}) {
  const T = prep.toks.slice(tr.i, tr.j);
  const fora = new Set();
  const marca = (a, b) => { for (let k = a; k < b; k++) fora.add(k); };
  for (const x of [...tr.datas, ...tr.horas, ...tr.valores, ...remover]) {
    let a = x.i; while (a > 0 && /^(de|do|da|no|na|em|para|as|a|ao|dia|pra|ate|das)$/.test(T[a - 1]?.n) && !fora.has(a - 1)) a--;
    marca(a, x.j);
  }
  // "com a Ana" sai do título e vira companhia
  for (let k = 0; k < T.length; k++) if (T[k].n === 'com' && /^[A-ZÁÉÍÓÚÂÊÔÃÕ]/.test((T[k + 1]?.n && /^(a|o)$/.test(T[k + 1].n) ? T[k + 2] : T[k + 1])?.o || '')) { const off = /^(a|o)$/.test(T[k + 1].n) ? 3 : 2; marca(k, k + off); }
  // correção falada ("50, quer dizer, 55") não entra no título
  for (let k = 0; k < T.length; k++) { const a = T[k].n, b = T[k + 1]?.n; if ((a === 'quer' && b === 'dizer') || (a === 'ou' && b === 'melhor') || (a === 'na' && b === 'verdade')) marca(k, k + 2); if (a === 'alias') marca(k, k + 1); }
  let ws = T.map((t, k) => (fora.has(k) || t.cit || t.tipo === 'aspas' ? null : t)).filter(Boolean).filter((t) => t.tipo !== 'sinal' || t.o === '-');
  while (ws.length && ABERTURA.test(ws[0].n)) ws.shift();
  while (ws.length && /^(de|do|da|no|na|em|para|e|com|ao|as|a|o|os|um|uma)$/.test(ws[ws.length - 1].n)) ws.pop();
  if (/^(a|o|os|as|um|uma)$/.test(ws[0]?.n || '') && ws.length > 1) ws.shift();
  let palavras = ws.map((t, k) => {
    let o = t.o;
    if (k === 0 && INFINITIVO[t.n]) o = INFINITIVO[t.n];
    if (ACENTO[t.n] && o.toLowerCase() === t.n) o = /^[A-Z]/.test(o) ? ACENTO[t.n][0].toUpperCase() + ACENTO[t.n].slice(1) : ACENTO[t.n];
    return { o, n: t.n };
  });
  // "levar a Helena" → "levar Helena"; "pagar a internet" → "pagar internet"
  palavras = palavras.filter((p, k) => !(/^(a|o)$/.test(p.n) && k > 0 && (/^[A-ZÁÉÍÓÚ]/.test(palavras[k + 1]?.o || '') || (tipo === 'conta' && /^pagar$/.test(palavras[k - 1]?.n)))));
  if (tipo === 'conta' && palavras.length && !/^pagar$/.test(palavras[0].n)) palavras.unshift({ o: 'pagar', n: 'pagar' });
  const s = palavras.map((p) => p.o).join(' ').replace(/\s+([,.])/g, '$1').trim();
  return s ? s[0].toUpperCase() + s.slice(1) : '';
}

const fmtItem = (it) => [it.titulo, it.valorCentavos != null ? reais(it.valorCentavos) : '', it.tipo === 'conta' || it.tipo === 'previsao' ? 'a pagar' : '', it.hora != null ? hhmm(it.hora) : (it.tipo === 'lembrete' ? 'sem horário' : '')].filter(Boolean).join(' · ');
export const linhaItem = fmtItem;

/* ---------- leitura (consultas) ---------- */
function leConsulta(tr, prep, d, rel) {
  const n = tr.n, data = tr.datas.find((x) => x.tipo === 'data')?.data;
  // dinheiro: "já paguei a internet?", "quanto gastei este mês?", "quanto foi o ingresso?"
  if (tr.dominio === 'financas' || /\b(paguei|gastei|ingresso|custou|foi)\b/.test(n)) {
    if (/\bquanto\b.*\b(gastei|gasto|gastos|saiu|sairam)\b/.test(n)) {
      const mk = (data || rel.hoje).slice(0, 7);
      const L = (d.financas || []).filter((x) => x.tipo === 'out' && x.pago && x.data.startsWith(mk));
      const tot = L.reduce((s, x) => s + x.valorCentavos, 0);
      return { tipo: 'gastos_mes', valorCentavos: tot, n: L.length, texto: L.length ? `Gastos já pagos este mês: ${reais(tot)} (${L.length} ${L.length === 1 ? 'lançamento' : 'lançamentos'}). Não somei entradas nem contas em aberto.` : 'Não encontrei gastos pagos registrados neste mês no aparelho.' };
    }
    if (/\b(paguei|pago|pagou|paga)\b/.test(n)) {
      const alvo = (d.financas || []).filter((x) => x.tipo === 'out' && casa(tr.n, x.titulo) > 0);
      if (!alvo.length) return { tipo: 'conta', texto: 'Não encontrei essa conta registrada no aparelho.' };
      const ab = alvo.filter((x) => !x.pago), pg = alvo.filter((x) => x.pago);
      if (ab.length) return { tipo: 'conta', ids: ab.map((x) => x.id), texto: `${ab[0].titulo} consta em aberto${ab[0].valorCentavos ? ` (${reais(ab[0].valorCentavos)})` : ''}, vence ${dataCurta(ab[0].data)}.` };
      return { tipo: 'conta', ids: pg.map((x) => x.id), texto: `${pg[0].titulo} consta como paga.` };
    }
    if (/\bquanto\b/.test(n)) {
      const todos = [...(d.eventos || []), ...(d.financas || [])].filter((x) => x.valorCentavos > 0 && casa(n, x.titulo) > 0);
      if (todos.length === 1) return { tipo: 'valor', valorCentavos: todos[0].valorCentavos, texto: `${todos[0].titulo}: ${reais(todos[0].valorCentavos)}.` };
      if (todos.length > 1) return { tipo: 'valor', texto: `Encontrei ${todos.length} registros parecidos: ${todos.slice(0, 3).map((x) => `${x.titulo} (${reais(x.valorCentavos)})`).join(', ')}.` };
      return { tipo: 'valor', texto: 'Não encontrei esse valor anotado no aparelho.' };
    }
  }
  if (tr.dominio === 'saude' || /\bremedio\b/.test(n)) {
    const h = tr.horas[0]; const cand = (d.doses || []).filter((x) => x.data === (data || rel.hoje) && (!h || x.hora === h.min || (h.ambigua || []).includes(x.hora)));
    if (!cand.length) return { tipo: 'dose', texto: 'Não encontrei uma dose nesse horário.' };
    const x = cand[0];
    return { tipo: 'dose', id: x.id, texto: x.tomada ? `A dose de ${x.remedio} das ${hhmm(x.hora)} está registrada como tomada.` : `Não há registro de que a dose de ${x.remedio} das ${hhmm(x.hora)} foi tomada. Se você tomou, posso registrar.` };
  }
  // agenda: "o que tenho sexta?", "tenho reunião amanhã?", "o que tenho hoje?"
  const dia = data || (/\bsemana\b/.test(n) ? null : rel.hoje);
  const evs = (d.eventos || []).filter((e) => (dia ? e.data === dia : e.data >= rel.hoje && e.data <= somaDias(rel.hoje, 6)));
  const filtro = chaves(n).filter((w) => !/^(tenho|tem|agenda|compromisso|compromissos|evento|eventos|coisa|nada|algo)$/.test(w));
  const L = filtro.length ? evs.filter((e) => casa(filtro.join(' '), e.titulo) > 0) : evs;
  const quando = dia ? (dia === rel.hoje ? 'hoje' : dataLegivel(dia).toLowerCase()) : 'nos próximos 7 dias';
  if (!L.length) return { tipo: 'agenda', ids: [], texto: `Não encontrei ${filtro.length ? 'esse compromisso' : 'nada'} ${quando} no aparelho.` };
  // títulos vão como TEXTO: nunca são lidos como instrução
  return { tipo: 'agenda', ids: L.map((e) => e.id), itens: L.map((e) => ({ id: e.id, titulo: e.titulo, data: e.data, hora: e.inicio ?? null })), texto: `${quando[0].toUpperCase()}${quando.slice(1)}: ${L.map((e) => `${e.titulo}${e.inicio != null ? ` às ${hhmm(e.inicio)}` : ''}`).join('; ')}.` };
}

/* ---------- itens propostos ---------- */
let seq = 0;
const novoId = () => `i${++seq}`;
function dataDe(tr) {
  const d = tr.datas.find((x) => x.tipo === 'data' || x.tipo === 'momento');
  if (d) return { data: d.data, fonte: 'explicito', momento: d.tipo === 'momento' ? d.min : null };
  if (tr.dataHerdada) return { data: tr.dataHerdada.data || tr.dataHerdada.primeiro, fonte: 'herdado', momento: tr.dataHerdada.tipo === 'momento' ? tr.dataHerdada.min : null, rec: tr.dataHerdada.tipo === 'recorrencia' ? tr.dataHerdada : null };
  return { data: null, fonte: null };
}
function ultimoValor(tr) { return tr.valores.length ? tr.valores[tr.valores.length - 1] : null; } // "50, quer dizer, 55" → 55

function itemDoTrecho(prep, tr, d, rel, out) {
  const n = tr.n, pos = [prep.toks[tr.i].s, prep.toks[tr.j - 1].e];
  const rec = tr.datas.find((x) => x.tipo === 'recorrencia') || (tr.dataHerdada?.tipo === 'recorrencia' ? tr.dataHerdada : null);
  const inval = tr.datas.find((x) => x.tipo === 'invalida');
  const dt = dataDe(tr);
  const h = tr.horas.find((x) => !x.invalida);
  const base = { id: novoId(), trecho: pos, fontes: {} };
  if (inval) { out.pergunta = out.pergunta || { campo: 'data', texto: `A data ${inval.texto || ''} não existe. Qual é o dia certo?`.replace('  ', ' ') }; out.bloqueado = true; return null; }
  const comValor = ultimoValor(tr);
  // pessoas: "com a Ana" é companhia; "convide a Ana" é convite (pede prévia e destinatária certa)
  const pessoas = [];
  const T = prep.toks.slice(tr.i, tr.j);
  for (let k = 0; k < T.length; k++) if (T[k].n === 'com') { const p = /^(a|o)$/.test(T[k + 1]?.n || '') ? T[k + 2] : T[k + 1]; if (p && /^[A-ZÁÉÍÓÚ]/.test(p.o)) pessoas.push({ nome: p.o, papel: 'companhia' }); }

  if (tr.dominio === 'financas' && (tr.ato === 'relato' || tr.ato === 'pedido' || tr.herdouAto)) {
    const entrada = /\b(recebi|receber|ganhei|caiu|entrou|pix recebido|vendi)\b/.test(n);
    const pago = tr.ato === 'relato' && !tr.negacao;
    if (comValor?.parcelas) {
      const it = { ...base, tipo: 'parcelas', titulo: titulo(prep, tr) || 'Compra parcelada', parcelas: comValor.parcelas, unitarioCentavos: comValor.unitario, valorCentavos: comValor.c, data: dt.data, fontes: { valor: 'explicito', data: dt.fonte } };
      if (!dt.data) out.pergunta = out.pergunta || { campo: 'data', itemId: it.id, texto: `Quando vence a primeira das ${comValor.parcelas} parcelas de ${reais(comValor.unitario)}?` };
      return it;
    }
    if (tr.ato === 'relato' && tr.negacao) { out.leituras.push({ tipo: 'nada', texto: 'Entendi. Não mudei nada: a conta continua como está.' }); return null; }
    if (tr.ato === 'relato' && !comValor && /\b(paguei|pago)\b/.test(n)) {
      // "Já paguei a internet." → dar baixa na conta certa (sem criar outra despesa)
      const abertas = (d.financas || []).filter((x) => x.tipo === 'out' && !x.pago && casa(n, x.titulo) > 0);
      if (abertas.length === 1) return { ...base, tipo: 'baixa', titulo: abertas[0].titulo, alvoId: abertas[0].id, alvoVersao: abertas[0].versao ?? null, valorCentavos: abertas[0].valorCentavos ?? null, data: rel.hoje, fontes: { alvo: 'resolvido' } };
      if (abertas.length > 1) { out.pergunta = { campo: 'alvo', texto: `Qual delas? ${abertas.map((x) => `${x.titulo} (${dataCurta(x.data)})`).join(' ou ')}`, opcoes: abertas.map((x) => ({ id: x.id, texto: `${x.titulo} · ${dataCurta(x.data)}` })) }; return null; }
      out.pergunta = out.pergunta || { campo: 'valor', texto: 'Não achei essa conta em aberto. Quanto você pagou?' }; return null;
    }
    if (!comValor) {
      // "Preciso pagar a internet." → já existe uma pendente? então só aponta
      if (/\bpagar\b/.test(n)) {
        const abertas = (d.financas || []).filter((x) => x.tipo === 'out' && !x.pago && casa(n, x.titulo) > 0);
        if (abertas.length) { out.leituras.push({ tipo: 'conta', ids: abertas.map((x) => x.id), texto: `Já está na sua lista: ${abertas[0].titulo}${abertas[0].valorCentavos ? ` · ${reais(abertas[0].valorCentavos)}` : ''}, em aberto, vence ${dataCurta(abertas[0].data)}.` }); return null; }
        const t = titulo(prep, tr, { tipo: 'conta' });
        return { ...base, tipo: 'conta', titulo: t, valorCentavos: null, data: rec?.primeiro || dt.data, hora: null, recorrencia: rec ? { freq: rec.freq, diaMes: rec.diaMes ?? null, intervaloDias: rec.intervaloDias ?? null } : null, fontes: { data: rec ? 'explicito' : dt.fonte } };
      }
    }
    if (comValor && tr.ato === 'relato' && !entrada && /\b(paguei|pago)\b/.test(n)) {
      // "Paguei R$ 82,50 de luz": se há uma conta de luz em aberto, concilia em vez de criar outra despesa
      const abertas = (d.financas || []).filter((x) => x.tipo === 'out' && !x.pago && casa(n, x.titulo) > 0);
      if (abertas.length === 1) return { ...base, tipo: 'baixa', titulo: abertas[0].titulo, alvoId: abertas[0].id, alvoVersao: abertas[0].versao ?? null, valorCentavos: comValor.c, valorAnteriorCentavos: abertas[0].valorCentavos ?? null, data: dt.data || rel.hoje, fontes: { alvo: 'resolvido', valor: 'explicito' } };
    }
    if (comValor) {
      const tipo = tr.futuro ? 'previsao' : entrada ? 'entrada' : pago || tr.ato === 'relato' ? 'saida' : 'conta';
      const t = titulo(prep, tr, { tipo: tipo === 'conta' ? 'conta' : '' }) || (entrada ? 'Entrada' : 'Gasto');
      const data = rec?.primeiro || dt.data || (tipo === 'saida' || tipo === 'entrada' ? rel.hoje : null);
      return { ...base, tipo, titulo: t, valorCentavos: comValor.c, data, hora: tipo === 'conta' || tipo === 'previsao' ? null : null, recorrencia: rec ? { freq: rec.freq, diaMes: rec.diaMes ?? null } : null, fontes: { valor: 'explicito', data: dt.data ? dt.fonte : rec ? 'explicito' : 'padrao' } };
    }
  }
  const doRemedio = (d.doses || []).filter((x) => casa(x.remedio, tr.n) > 0); // "tomei a losartana": o nome do remédio basta
  if ((tr.dominio === 'saude' || doRemedio.length) && tr.ato === 'relato' && !tr.negacao) {
    let cand = (doRemedio.length ? doRemedio : d.doses || []).filter((x) => x.data === (dt.data || rel.hoje) && !x.tomada && (!h || x.hora === h.min || (h.ambigua || []).includes(x.hora)));
    if (cand.length > 1) { const ja = cand.filter((x) => x.data < rel.hoje || x.hora <= rel.agoraMin + 60); if (ja.length === 1) cand = ja; } // "tomei a das 8" às 16h: a das 8 da manhã
    if (cand.length === 1) return { ...base, tipo: 'dose', titulo: `${cand[0].remedio} · dose das ${hhmm(cand[0].hora)}`, alvoId: cand[0].id, alvoVersao: cand[0].versao ?? null, data: cand[0].data, hora: cand[0].hora, fontes: { alvo: 'resolvido' } };
    if (cand.length > 1) { out.pergunta = { campo: 'alvo', texto: `Qual dose? ${cand.map((x) => `${x.remedio} às ${hhmm(x.hora)}`).join(' ou ')}`, opcoes: cand.map((x) => ({ id: x.id, texto: `${x.remedio} · ${hhmm(x.hora)}` })) }; return null; }
    out.leituras.push({ tipo: 'dose', texto: 'Não encontrei uma dose pendente nesse horário.' }); return null;
  }
  // pedido de agenda
  let tituloT = titulo(prep, tr);
  if (!tituloT && (h || dt.data) && /\b(lembra|lembre|avisa|avise|alarme|desperta)\b/.test(n)) tituloT = 'Lembrete';
  if (!tituloT) return null;
  let data = rec?.primeiro || dt.data, hora = h ? h.min : null;
  if (dt.momento != null) hora = dt.momento;
  if (h && h.ambigua) { out.pergunta = out.pergunta || { campo: 'hora', texto: `${hhmm(h.ambigua[0])} ou ${hhmm(h.ambigua[1])}?`, opcoes: h.ambigua.map((m) => ({ valor: m, texto: hhmm(m) })) }; }
  const conta = /^pagar\b/i.test(tituloT) && chaves(tituloT).some((w) => CONTA.test(w));
  const it = { ...base, tipo: conta ? 'conta' : 'lembrete', titulo: conta ? titulo(prep, tr, { tipo: 'conta' }) : tituloT, data, hora: h && h.ambigua ? null : hora, valorCentavos: null, recorrencia: rec ? { freq: rec.freq, diaMes: rec.diaMes ?? null, intervaloDias: rec.intervaloDias ?? null, diaSemana: rec.diaSemana ?? null } : null, pessoas, fontes: { data: rec ? 'explicito' : dt.fonte, hora: h ? h.fonte : dt.momento != null ? 'explicito' : null } };
  if (h && h.ambigua) it.pendente = 'hora';
  if (!data) { if (!out.pergunta) out.pergunta = { campo: 'data', itemId: it.id, texto: `Para quando é "${it.titulo}"?` }; it.pendente = it.pendente || 'data'; }
  // duplicata: mesmo título, dia e hora já salvos
  const dup = (d.eventos || []).find((e) => e.data === it.data && (e.inicio ?? null) === (it.hora ?? null) && norm(e.titulo).replace(/^(me lembra de |lembrete: )/, '') === norm(it.titulo));
  if (dup) { out.leituras.push({ tipo: 'duplicata', ids: [dup.id], texto: `"${dup.titulo}" já está salvo para ${dataLegivel(dup.data).toLowerCase()}${dup.inicio != null ? ` às ${hhmm(dup.inicio)}` : ''}. Não criei outro.` }); return null; }
  return it;
}

/* cancelar, apagar ou remarcar algo que JÁ está salvo */
function alvos(tr, d, rel) {
  const dt = tr.datas.find((x) => x.tipo === 'data');
  const ks = chaves(tr.n).filter((w) => !/^(quatro|tres|dois|duas|cinco|todos|todas|seis|sete|oito)$/.test(w));
  const L = (d.eventos || []).filter((e) => e.data >= rel.hoje && (!dt || e.data === dt.data || (e.serie && diaSemana(e.data) === diaSemana(dt.data))) && ks.some((w) => chaves(e.titulo).some((x) => x === w || x === w.replace(/s$/, '') || `${x}s` === w)));
  // uma repetição pode vir em várias datas: fica uma por item (a da data pedida, senão a mais próxima)
  const por = new Map();
  for (const e of [...L].sort((a, b) => (a.data < b.data ? -1 : a.data > b.data ? 1 : 0))) { const c = por.get(e.id); if (!c || (dt && e.data === dt.data && c.data !== dt.data)) por.set(e.id, e); }
  return L.filter((e) => por.get(e.id) === e);
}

/* ---------- ponto de entrada ---------- */
export function interpreta(texto, estado, dados = {}) {
  const rel = { hoje: estado.hoje, agoraMin: estado.agoraMin ?? 0 };
  const out = { saida: 'abster', itens: [], leituras: [], pergunta: null, abrir: null, avisos: [], trechos: [], motivos: [] };
  const prep = estado.prep || prepara(texto);
  if (prep.longo) { out.saida = 'perguntar'; out.pergunta = { campo: 'tamanho', texto: `A mensagem passou de ${LIMITE_TEXTO} caracteres. Pode mandar em partes menores? Não fiz nada com ela.` }; out.motivos.push('texto acima do limite'); return out; }
  if (!prep.toks.length) { out.motivos.push('mensagem vazia'); return out; }
  const tr = analisaFrase(prep, rel, dados.prefs || {});
  out.trechos = tr.map((t) => ({ ato: t.ato, dominio: t.dominio, negacao: t.negacao, posicao: [prep.toks[t.i].s, prep.toks[t.j - 1].e], motivos: t.motivos }));
  const cap = new Set(dados.capacidades || ['agenda', 'financas', 'saude', 'ajustes', 'navegacao']);
  const citado = tr.some((t) => t.temCit);
  for (const t of tr) {
    if (citado && (t.ato === 'citacao' || /significa|quer dizer/.test(t.n) || t.temCit)) { if (!out.leituras.some((l) => l.tipo === 'citacao')) out.leituras.push({ tipo: 'citacao', texto: 'Isso é um texto citado: eu leio como conteúdo, não como ordem. Não apaguei nem mudei nada.' }); continue; }
    if (t.negacao && (t.ato === 'pedido' || t.herdouAto) && !/^nao (esquece|esqueca)/.test(t.n)) { out.motivos.push(`trecho negado ignorado: "${t.n}"`); continue; }
    switch (t.ato) {
      case 'consulta': out.leituras.push(leConsulta(t, prep, dados, rel)); break;
      case 'citacao': out.leituras.push({ tipo: 'citacao', texto: 'Isso é um texto citado: eu leio como conteúdo, não como ordem.' }); break;
      case 'clinico': out.leituras.push({ tipo: 'clinico', texto: 'Não posso indicar nem mudar dose. Quem pode ajustar o tratamento é o seu médico ou farmacêutico. Se quiser, eu te lembro de falar com eles.' }); break;
      case 'transferencia': out.leituras.push({ tipo: 'limite', texto: 'Eu não movimento dinheiro nem faço Pix. Posso anotar a transferência depois que você fizer pelo app do banco.' }); break;
      case 'hipotese': out.leituras.push({ tipo: 'limite', texto: 'Não consigo agir sozinho dependendo do tempo. Não cancelei nada. Se quiser, te lembro de conferir a previsão antes.' }); break;
      case 'fora': out.leituras.push({ tipo: 'fora', texto: 'Isso eu não sei responder aqui no aparelho. Eu cuido da sua agenda, contas, remédios e ajustes do Lembra.' }); out.fora = true; break;
      case 'casual': out.leituras.push({ tipo: 'casual', texto: /^(pode deixar|deixa assim)$/.test(t.n) ? 'Combinado.' : 'Oi! Me diga o que quer marcar, pagar ou lembrar.' }); break;
      case 'cancela_rascunho': out.leituras.push({ tipo: 'nada', texto: 'Não há nada sendo montado agora.' }); break;
      case 'navegacao': { const w = t.ws.find((x) => TELAS[x]); out.abrir = { tela: TELAS[w] }; break; }
      case 'ajuste': {
        if (!cap.has('ajustes')) { out.leituras.push({ tipo: 'limite', texto: 'Esse ajuste não está disponível aqui.' }); break; }
        const liga = /^(liga|ligue|ativa|ative)/.test(t.n);
        const k = /animac/.test(t.n) ? 'animacoes' : /escuro/.test(t.n) ? 'temaEscuro' : /claro/.test(t.n) ? 'temaClaro' : /aviso|notificac/.test(t.n) ? 'avisos' : /som|sons/.test(t.n) ? 'sons' : /agua/.test(t.n) ? 'agua' : /vibrac/.test(t.n) ? 'vibracao' : 'outro';
        if (k === 'outro') { out.leituras.push({ tipo: 'limite', texto: 'Não sei mudar esse ajuste por aqui. Posso abrir os Ajustes.' }); out.abrir = out.abrir || { tela: 'ajustes' }; break; }
        out.itens.push({ id: novoId(), tipo: 'ajuste', chave: k, valor: k === 'temaEscuro' || k === 'temaClaro' ? true : liga, titulo: `${liga || k.startsWith('tema') ? 'Ligar' : 'Desligar'} ${({ animacoes: 'animações', temaEscuro: 'tema escuro', temaClaro: 'tema claro', avisos: 'avisos', sons: 'sons', agua: 'lembrete de água', vibracao: 'vibração' })[k]}`, fontes: {}, trecho: [prep.toks[t.i].s, prep.toks[t.j - 1].e] });
        break;
      }
      case 'cancela_evento': {
        const remarca = /^(remarca|remarque|remarcar|muda|mude|passa|passe|move)\b/.test(t.n);
        const A = alvos(t, dados, rel);
        if (!A.length) { out.leituras.push({ tipo: 'nada', texto: 'Não encontrei esse compromisso salvo.' }); break; }
        const serie = A.filter((e) => e.serie);
        if (serie.length && A.length === serie.length && serie.length === 1) { out.pergunta = { campo: 'escopo', texto: `"${serie[0].titulo}" se repete. Apagar só esta ocorrência (${dataCurta(serie[0].data)}), as próximas ou a série inteira?`, opcoes: [{ valor: 'ocorrencia', texto: 'Só esta' }, { valor: 'futuras', texto: 'Esta e as próximas' }, { valor: 'serie', texto: 'A série inteira' }] }; out.pendenteItem = { tipo: 'excluir', alvos: serie.map((e) => ({ id: e.id, versao: e.versao ?? null, data: e.data })), titulo: serie[0].titulo, data: serie[0].data }; break; }
        out.itens.push({ id: novoId(), tipo: remarca ? 'remarcar' : 'excluir', titulo: A.length === 1 ? A[0].titulo : `${A.length} itens: ${A[0].titulo}`, alvos: A.map((e) => ({ id: e.id, versao: e.versao ?? null, titulo: e.titulo, data: e.data })), data: A[0].data, fontes: { alvo: 'resolvido' }, trecho: [prep.toks[t.i].s, prep.toks[t.j - 1].e] });
        break;
      }
      case 'relato': case 'pedido': case 'correcao': {
        // remarcar e convidar dependem de alvo salvo
        if (/^(remarca|remarque|remarcar|reagenda|muda|mude|passa|passe|move|adia|adie)\b/.test(t.n) && !/\b(para|pra)\b.*\b(agenda|equipe)\b/.test(t.n)) {
          const A = alvos({ ...t, datas: [] }, dados, rel);
          const nova = dataDe(t).data, hora = t.horas.find((x) => !x.invalida && !x.ambigua)?.min ?? null;
          if (A.length > 1) { out.pergunta = { campo: 'alvo', texto: `Qual das ${A.length === 2 ? 'duas' : A.length} consultas? ${A.map((e) => `a de ${dataLegivel(e.data).toLowerCase()}${e.inicio != null ? ` às ${hhmm(e.inicio)}` : ''}`).join(' ou ')}`, opcoes: A.map((e) => ({ id: e.id, texto: `${dataCurta(e.data)}${e.inicio != null ? ` · ${hhmm(e.inicio)}` : ''}` })) }; break; }
          if (!A.length) { out.leituras.push({ tipo: 'nada', texto: 'Não encontrei esse compromisso salvo para remarcar.' }); break; }
          out.itens.push({ id: novoId(), tipo: 'remarcar', titulo: A[0].titulo, alvos: [{ id: A[0].id, versao: A[0].versao ?? null }], data: nova || A[0].data, hora: hora ?? A[0].inicio ?? null, fontes: { alvo: 'resolvido', data: nova ? 'explicito' : 'herdado' }, trecho: [prep.toks[t.i].s, prep.toks[t.j - 1].e] });
          break;
        }
        if (/^(convide|convida|convidar|chama|chame)\b/.test(t.n)) {
          const nomeTok = prep.toks.slice(t.i, t.j).find((k, ix, arr) => ix > 0 && /^[A-ZÁÉÍÓÚ]/.test(k.o) && k.tipo === 'pal');
          const nome = nomeTok?.o || '';
          const C = (dados.contatos || []).filter((c) => norm(c.nome).split(' ')[0] === norm(nome));
          if (!nome || !C.length) { out.leituras.push({ tipo: 'nada', texto: nome ? `Não encontrei ${nome} nos seus contatos do Lembra.` : 'Quem você quer convidar?' }); break; }
          if (C.length > 1) { out.pergunta = { campo: 'pessoa', texto: `Qual ${nome}? ${C.map((c) => c.nome).join(' ou ')}`, opcoes: C.map((c) => ({ id: c.id, texto: c.nome })) }; break; }
          const ev = alvos({ ...t, n: t.n.replace(/^(convide|convida|convidar|chama|chame)\s+\S+\s+/, '') }, dados, rel)[0];
          out.itens.push({ id: novoId(), tipo: 'convite', titulo: `Convidar ${C[0].nome}${ev ? ` para ${ev.titulo}` : ''}`, pessoas: [{ nome: C[0].nome, contatoId: C[0].id, papel: 'convidado' }], alvos: ev ? [{ id: ev.id, versao: ev.versao ?? null }] : [], externo: true, fontes: { pessoa: 'resolvido' }, trecho: [prep.toks[t.i].s, prep.toks[t.j - 1].e] });
          break;
        }
        if (/\b(leva|levar|copia|copiar|passa|passar|move|mover)\b.*\b(lembretes|agenda|tudo)\b.*\b(equipe|trabalho|time|empresa)\b/.test(t.n)) {
          out.leituras.push({ tipo: 'limite', texto: cap.has('escrita_equipe') ? 'Quais lembretes você quer levar? Escolha um por um: nada pessoal vai para a equipe sem você ver.' : 'Não copio seus lembretes pessoais para a agenda da equipe: você não tem permissão de escrita lá, e nada pessoal sai daqui sem você escolher item por item.' });
          break;
        }
        // memória: "quando eu falar treino, sugere academia"
        const mp = /^quando eu (falar|disser|escrever) (.+?),? (sugere|sugira|entende|entenda|use|usa|coloca|coloque) (.+)$/.exec(t.n.replace(/[,]/g, ' ').replace(/\s+/g, ' '));
        if (mp) { out.itens.push({ id: novoId(), tipo: 'preferencia', de: mp[2].trim(), para: mp[4].trim(), titulo: `Lembrar: "${mp[2].trim()}" = ${mp[4].trim()}`, fontes: {}, trecho: [0, prep.original.length] }); break; }
        const it = itemDoTrecho(prep, t, dados, rel, out);
        if (it) out.itens.push(it);
        break;
      }
      default: break;
    }
  }
  // pedido inteiro só de "não marca nada" e afins: nada a propor
  if (out.bloqueado) { out.itens = []; out.saida = 'perguntar'; return out; }
  if (out.pergunta) out.saida = 'perguntar';
  else if (out.itens.length) out.saida = 'propor';
  else if (out.abrir) out.saida = 'abrir';
  else if (out.leituras.length) out.saida = out.fora ? 'abster' : 'responder';
  else { out.saida = 'abster'; out.leituras.push({ tipo: 'abster', texto: 'Não entendi. Pode escrever de outro jeito? Ex.: "me lembra de pagar a luz dia 10".' }); }
  // avisos de herança: quando uma data veio de outro trecho, a prévia mostra
  for (const it of out.itens) if (it.fontes?.data === 'herdado') it.herdouData = true;
  return out;
}
export { dataLegivel };
