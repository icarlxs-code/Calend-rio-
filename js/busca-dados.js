/* Busca em TUDO que a pessoa anotou (agenda, Financeiro, remédios, notas, listas, trabalho) para responder
   qualquer pergunta: "de onde você tirou renda toda semana 3900?", "quando é o dentista?", "tenho algo com a Ana?".
   procura(q, itens) é pura (testada); responde(q) junta os dados do app. Nada sai do aparelho. */
const sem = (s) => String(s || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[?!.,;:()"']+/g, ' ').replace(/\s+/g, ' ').trim();
const VAZIAS = new Set(('de da do das dos onde voce tirou tirar isso esse essa este esta aquele aquela por que porque pq qual quais quando quanto quantos quantas como o a os as um uma uns umas e eu meu minha meus minhas me mim no na nos nas em pra para pro com sem que tem tenho ter vai vou foi era ser sao esta estao ta to ai aqui la ja ainda so tambem mais menos muito pouco sobre ate depois antes hoje amanha ontem dia dias toda todo todos todas vez vezes semana mes ano anos explica explicar mostra mostrar fala falar diz dizer sabe saber quero queria pode poderia achou achei veio vem sobre isso valor valores ' +
  'existe aparece apareceu entao certo mesmo coisa coisas negocio agenda app lembra').split(' '));
const MES3 = ['jan', 'fev', 'mar', 'abr', 'mai', 'jun', 'jul', 'ago', 'set', 'out', 'nov', 'dez'];
const dm = (k) => (k ? `${Number(k.slice(8, 10))} ${MES3[Number(k.slice(5, 7)) - 1]}` : '');
const brl = (v) => `R$ ${Number(v || 0).toLocaleString('pt-BR', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
const REP = { daily: 'todo dia', weekly: 'toda semana', biweekly: 'a cada 2 semanas', monthly: 'todo mês', yearly: 'todo ano' };

/** palavras e números que importam na pergunta */
export function chaves(q) {
  const s = sem(q);
  const nums = (s.match(/\d+(?:[.,]\d+)?/g) || []).map((n) => Number(n.replace(/\.(?=\d{3}\b)/g, '').replace(',', '.'))).filter((n) => n > 0);
  const pal = s.split(' ').filter((w) => w.length >= 3 && !VAZIAS.has(w) && !/^\d/.test(w)).map((w) => w.replace(/(oes|aes|ais|eis|s)$/, (m) => (m === 's' ? '' : m)));
  return { pal: [...new Set(pal)], nums };
}

/** itens: [{ tipo, titulo, texto, valor, repete, data, origem, criado, onde }] → os que batem, do mais forte ao mais fraco */
export function procura(q, itens) {
  const { pal, nums } = chaves(q);
  if (!pal.length && !nums.length) return [];
  const out = [];
  for (const it of itens) {
    const txt = sem(`${it.titulo || ''} ${it.texto || ''} ${it.cat || ''}`);
    let p = 0;
    for (const w of pal) if (txt.includes(w)) p += w.length >= 5 ? 3 : 2;
    for (const n of nums) if (it.valor && Math.abs(Number(it.valor) - n) < 0.01) p += 4;
    if (p > 0) out.push({ it, p });
  }
  const max = Math.max(0, ...out.map((x) => x.p));
  return out.filter((x) => x.p >= Math.max(2, max - 2)).sort((a, b) => b.p - a.p).map((x) => x.it);
}

const descreve = (it) => {
  const partes = [];
  if (it.valor) partes.push(brl(it.valor));
  if (it.repete && REP[it.repete]) partes.push(REP[it.repete]);
  if (it.data) partes.push(it.repete && REP[it.repete] ? `desde ${dm(it.data)}` : dm(it.data));
  if (it.hora) partes.push(`às ${it.hora}`);
  const quem = it.origem === 'assistente' ? ' · lançado pelo chat' : it.origem === 'print' ? ' · veio de um print' : '';
  return `• ${it.onde}: **${it.titulo}**${partes.length ? ` · ${partes.join(' · ')}` : ''}${quem}`;
};

/** texto da resposta (ou null quando nada bate) */
export function textoResposta(q, achados) {
  if (!achados.length) return null;
  const s = sem(q), porque = /^(de onde|da onde|por que|porque|pq|como assim|voce tirou|onde voce)/.test(s);
  const L = achados.slice(0, 6).map(descreve);
  if (/\b(quanto|valor|custou|preco)\b/.test(s) && !achados.some((x) => x.valor)) L.push('Nenhum desses tem valor anotado. Para guardar, abra o item e preencha o campo Valor.');
  const fim = achados.some((x) => x.onde === 'Financeiro') ? '\n\nSe algum valor estiver errado, abra o Financeiro, toque no item e corrija (ou apague).' : '';
  return `${porque ? 'Tirei do que está anotado no seu app:' : 'Achei isto anotado:'}\n${L.join('\n')}${achados.length > 6 ? `\n…e mais ${achados.length - 6}.` : ''}${fim}`;
}

/** todos os dados do app num formato só */
export async function itensDoApp() {
  const { personal } = await import('./personal.js');
  const { store } = await import('./store.js');
  const it = [];
  for (const x of personal.items || []) {
    if (x.kind === 'memo') it.push({ onde: 'Nota', titulo: x.text, data: x.date });
    else if (x.kind === 'list') it.push({ onde: 'Lista', titulo: x.name, texto: (x.entries || []).map((e) => e.text).join(' ') });
    else if (x.kind === 'remedio') it.push({ onde: 'Remédio', titulo: x.nome, texto: `${x.dose || ''} remedio`, data: x.desde });
    else if (x.kind === 'ciclo' || x.kind === 'saldo' || !x.title) continue;
    else if (x.fin) it.push({ onde: 'Financeiro', titulo: x.title, texto: `${x.fin === 'in' ? 'entrada renda receber ganho' : 'conta pagar gasto despesa'} ${x.finCat || ''}`, valor: x.valor, repete: x.repeat, data: x.date, origem: x.origem });
    else it.push({ onde: 'Agenda', titulo: x.title, texto: `${x.local || ''} ${x.notes || ''} ${x.ingresso?.filme || ''}`, valor: x.valor, repete: x.repeat, data: x.date, hora: x.time, origem: x.origem });
  }
  for (const e of store.state?.events || []) if (e.title) it.push({ onde: 'Trabalho', titulo: e.title, texto: e.notes || '', data: e.date, hora: e.time });
  return it;
}

export async function responde(q) {
  return textoResposta(q, procura(q, await itensDoApp()));
}
