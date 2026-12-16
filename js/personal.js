/* Espaço Pessoal: privado de cada pessoa. Fica em pessoal/{uid}/itens na nuvem
   (só o dono lê e escreve) e não se mistura com o calendário de trabalho.
   Tipos de documento: compromisso/lembrete (padrão), lista ("list") e preferências ("prefs"). */
import { habitosDe, fraseHabito } from './habitos.js';
import { semAviso, podeCriar, textoLimite } from './limite.js';
import { tiraValor, tiraRepeticao, contaMensal, limpaTitulo, reaisTxt } from './frase-conta.js';
import { occursOn } from './inicio-pessoal.js';
import { marca, desmarca, novoLote, apagado, conteudo, vencido } from './lixeira-core.js';
import { ehRemedio, tituloSeguro, avisoRemedio } from '../functions/remedio.js';
import { iaOk } from './ia-consent.js';
import { store } from './store.js';
import { todayKey, addDays, fromKey, pad, uid, diffDays } from './utils.js';
import { server, api } from './avisos.js';
import { streak } from './reward.js';
import { itemLook } from './itemicons.js';
import { avisoDaFicha } from './fichas.js';
import { avisoSair } from './levar.js';
import { humorDe, pesado, avisoNoite } from './humor-dia.js';
import { VERSOS } from './versiculos.js';
import * as cofre from './cofre.js';

export const CATS = {
  lembrete: { label: 'Lembrete', emoji: '📝', ic: 'note', g: ['#8E9AAF', '#5B6478'], color: '#6B7489', words: [] },
  aniversario: { label: 'Aniversário', emoji: '🎂', ic: 'cake', g: ['#FF7A9C', '#E8326A'], color: '#F0457A', words: ['aniversário', 'aniversario', 'niver', 'aniver'] },
  compromisso: { label: 'Compromisso', emoji: '📍', ic: 'mappin', g: ['#5AA8FF', '#2F6BFF'], color: '#2F7BFF', words: ['ir ao', 'ir na', 'ir no', 'ir para', 'ir pra', 'reunião', 'encontro', 'evento', 'festa', 'casamento', 'igreja', 'culto', 'missa'] },
  buscar: { label: 'Buscar / levar', emoji: '🚗', ic: 'car', g: ['#FFB547', '#FF7A1A'], color: '#FF8A1F', words: ['buscar', 'levar', 'pegar ', 'carona'] },
  beleza: { label: 'Cabelo / beleza', emoji: '💇', ic: 'hairdryer', g: ['#FF8FB8', '#D9367A'], color: '#E0457F', words: ['cabelo', 'escova', 'progressiva', 'hidratação', 'hidratacao', 'luzes', 'mechas', 'tintura', 'trança', 'penteado', 'barba', 'barbeiro', 'unha', 'manicure', 'pedicure', 'esmalte', 'sobrancelha', 'cílios', 'cilios', 'maquiagem', 'make', 'depilação', 'depilacao', 'limpeza de pele', 'estética', 'estetica', 'massagem', 'salão', 'salao'] },
  saude: { label: 'Saúde', emoji: '🩺', ic: 'stethoscope', g: ['#4BD88B', '#16A35A'], color: '#1FB566', words: ['médico', 'medico', 'médica', 'dentista', 'exame', 'consulta', 'remédio', 'remedio', 'academia', 'treino', 'vacina', 'terapia', 'psiqui', 'neuro', 'psicólogo', 'psicologo', 'fisioterapia', 'pilates', 'yoga', 'hospital', 'farmácia', 'farmacia', 'nutricionista'] },
  pagar: { label: 'Pagar conta', emoji: '🧾', ic: 'receipt', g: ['#3FD0E0', '#0E8FB0'], color: '#14A3C2', words: ['pagar', 'despesa', 'gastei', 'gasto com', 'conta de', 'boleto', 'fatura', 'aluguel', 'pix', 'condomínio', 'condominio', 'iptu', 'ipva', 'internet', 'mensalidade', 'parcela', 'imposto', 'vence', 'vencimento', 'cartão de crédito', 'fatura do cartão', 'financiamento', 'prestação', 'prestacao'] },
  receber: { label: 'A receber', emoji: '💰', ic: 'cash', g: ['#5BD68A', '#169A55'], color: '#17A35C', words: ['receber', 'vou receber', 'recebo', 'salário', 'salario', 'freela', 'pagamento do cliente', 'me pagar', 'me paga'] },
  compras: { label: 'Compras', emoji: '🛒', ic: 'cart', g: ['#8B8CFF', '#5146E5'], color: '#5E5CF0', words: ['comprar', 'mercado', 'supermercado', 'feira', 'shopping', 'padaria'] },
};
export const REPEATS = { none: 'Não repete', daily: 'Todo dia', weekly: 'Toda semana', biweekly: 'A cada 2 semanas', monthly: 'Todo mês', yearly: 'Todo ano' };
export const LIST_ICONS = {
  cart: { g: ['#8B8CFF', '#5146E5'] },
  listcheck: { g: ['#4BD88B', '#16A35A'] },
  bulb: { g: ['#FFD25A', '#F59E0B'] },
  gift: { g: ['#FF7A9C', '#E8326A'] },
  note: { g: ['#8E9AAF', '#5B6478'] },
  pulse: { g: ['#3FD0E0', '#0E8FB0'] },
  sparkles: { g: ['#FFB35C', '#FF8E4D'] },
  mappin: { g: ['#5AA8FF', '#2F6BFF'] },
};
export const LIST_PRESETS = [
  { ic: 'cart', name: 'Mercado' },
  { ic: 'listcheck', name: 'Coisas para fazer' },
  { ic: 'bulb', name: 'Ideias' },
  { ic: 'gift', name: 'Presentes' },
];
const OLD_EMOJI = { '🛒': 'cart', '✅': 'listcheck', '💡': 'bulb', '🎁': 'gift', '📝': 'note' };
export const listIcon = (l) => (l && LIST_ICONS[l.ic] ? l.ic : OLD_EMOJI[l?.emoji] || 'note');
const DEFAULT_PREFS = { reminders: true, morning: true, night: true, nudges: true, water: true, meals: true, faith: true, freq: 'normal' };

const LS = 'cal.pessoal.v1';
export const CHAVE_LOCAL = LS;
let items = [], lixo = [], started = false;
const listeners = new Set();
const isEvent = (x) => !x.kind || x.kind === 'event';

export const personal = {
  get items() { return items; },
  get events() { return items.filter(isEvent); },
  // anotações do dia a dia ("deixei o tênis em cima da mesa"): mais novas primeiro
  get memos() { return items.filter((x) => x.kind === 'memo').sort((a, b) => (b.at || 0) - (a.at || 0)); },
  get trash() { return lixo; },
  get entradasNaLixeira() { const o = []; for (const l of items) if (l.kind === 'list') for (const e of l.entries || []) if (apagado(e)) o.push({ lista: l, entry: e }); return o; },
  get lists() { return items.filter((x) => x.kind === 'list').map(semLixo).sort((a, b) => (a.createdAt || 0) - (b.createdAt || 0)); },
  get prefs() { return { ...DEFAULT_PREFS, ...(items.find((x) => x.kind === 'prefs') || {}) }; },
  ready: false,
  gate: null, // portão do plano (definido pelo app)
  on(fn) { listeners.add(fn); return () => listeners.delete(fn); },
  item: (id) => semLixo(items.find((x) => x.id === id)),
};
/* a lista como a pessoa vê (sem os itens que estão na lixeira) */
function semLixo(l) { return l && l.kind === 'list' && (l.entries || []).some(apagado) ? { ...l, entries: l.entries.filter((e) => !apagado(e)) } : l; }
const emit = () => { listeners.forEach((f) => f()); syncPersonalSchedule(); };
const cloud = () => (store.mode === 'cloud' && store.backendApi && store.backendApi.writePersonal ? store.backendApi : null);

export function startPersonal() {
  if (started) return;
  started = true;
  const c = cloud();
  if (c) {
    c.subscribePersonal((list) => { items = list.filter((x) => !apagado(x)); lixo = list.filter(apagado); personal.ready = true; personal.error = null; emit(); }, (err) => {
      console.error('pessoal', err);
      personal.error = /permission/i.test(String(err?.code || err?.message)) ? 'rules' : 'net';
      personal.ready = true;
      emit();
    });
  } else {
    try { const t = JSON.parse(cofre.leSync(LS) || '[]'); items = t.filter((x) => !apagado(x)); lixo = t.filter((x) => apagado(x) && !vencido(x)); } catch { items = []; }
    personal.ready = true;
    emit();
  }
}
function writeFailed(e) {
  console.error('pessoal: falha ao salvar', e);
  if (/permission/i.test(String(e?.code || e?.message))) { personal.error = 'rules'; emit(); }
  else if (store.onError) store.onError(e);
}
const saveLocal = () => { cofre.guarda(LS, JSON.stringify([...items, ...lixo])).catch((e) => { console.error('cofre: Pessoal não salvou', e); if (store.onError) store.onError(e); }); };

export function savePersonal(it) {
  // sem plano ativo: nada é gravado (só as preferências da ficha)
  if (personal.gate && it.kind !== 'prefs' && !personal.gate(it)) return null;
  if (personal.limitado?.() && !items.some((x) => x.id === it.id && !x.done) && !podeCriar(personal.events, it, todayKey(), true)) { personal.aoLimite?.(textoLimite()); return null; }
  it = { ...it, updatedAt: Date.now() };
  if (!it.id) it.id = uid('p_');
  if (!it.createdAt) it.createdAt = Date.now();
  const i = items.findIndex((x) => x.id === it.id);
  // lista: os itens que estão na lixeira continuam guardados dentro dela (saem de vez depois de 24 h)
  if (it.kind === 'list' && i >= 0) { const tem = new Set((it.entries || []).map((e) => e.id)); it.entries = [...(it.entries || []), ...(items[i].entries || []).filter((e) => apagado(e) && !tem.has(e.id) && !vencido(e))]; }
  if (personal.onSaved) try { personal.onSaved(i >= 0 ? items[i] : null, it); } catch { /* ok */ }
  items = i >= 0 ? items.map((x) => (x.id === it.id ? it : x)) : [...items, it];
  const c = cloud();
  if (c) c.writePersonal(it).catch(writeFailed); else saveLocal();
  emit();
  return it;
}
/* Apagar = lixeira de 24 h, com o conteúdo inteiro. Devolve o lote (para o Desfazer). */
export function removePersonal(id, { via = 'manual', lote = novoLote(), agora = Date.now() } = {}) {
  if (personal.gate && !personal.gate({ id })) return null;
  const it = items.find((x) => x.id === id); if (!it) return null;
  const m = marca({ por: store.user?.uid || store.me || '', via, lote, agora });
  items = items.filter((x) => x.id !== id); lixo = [...lixo.filter((x) => x.id !== id), { ...it, ...m }];
  const c = cloud();
  if (c) c.markPersonal([id], m).catch(writeFailed); else saveLocal();
  emit();
  return lote;
}
export function restorePersonal(ids) {
  const L = lixo.filter((x) => ids.includes(x.id) && !vencido(x)); if (!L.length) return 0;
  const S = new Set(L.map((x) => x.id)); lixo = lixo.filter((x) => !S.has(x.id)); items = [...items.filter((x) => !S.has(x.id)), ...L.map(conteudo)];
  const c = cloud();
  if (c) c.markPersonal([...S], desmarca()).catch(writeFailed); else saveLocal();
  emit();
  return L.length;
}
export const savePrefs = (p) => savePersonal({ ...personal.prefs, ...p, id: 'prefs', kind: 'prefs' });

/* ---------- anotações: o que fiz / onde deixei (com dia e hora) ---------- */
export function addMemo(text, at = Date.now()) {
  const t = String(text || '').replace(/\s+/g, ' ').trim().slice(0, 500);
  if (!t) return null;
  const d = new Date(at);
  const date = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
  return savePersonal({ kind: 'memo', text: t, at, date, time: `${String(d.getHours()).padStart(2, '0')}:${String(d.getMinutes()).padStart(2, '0')}` });
}

/* ---------- listas (mercado, coisas para fazer...) ---------- */
export const newList = (name, ic = 'note') => savePersonal({ kind: 'list', name, ic: LIST_ICONS[ic] ? ic : 'note', entries: [] });
export function addEntry(list, text) {
  const t = text.trim();
  if (!t) return list;
  return savePersonal({ ...list, entries: [...(list.entries || []), { id: uid('i'), text: t.slice(0, 200), done: false }] });
}
export const toggleEntry = (list, eid) => savePersonal({ ...list, entries: list.entries.map((e) => (e.id === eid ? { ...e, done: !e.done } : e)) });
function apagaEntradas(listId, quais, via) {
  const l = items.find((x) => x.id === listId); if (!l) return null;
  const lote = novoLote(), m = marca({ por: store.user?.uid || store.me || '', via, lote }); let n = 0;
  const entries = (l.entries || []).map((e) => (!apagado(e) && quais(e) ? (n++, { ...e, ...m }) : e));
  if (!n) return null; savePersonal({ ...l, entries }); return lote;
}
export const removeEntry = (list, eid) => apagaEntradas(list.id, (e) => e.id === eid, 'manual');
export const clearDone = (list) => apagaEntradas(list.id, (e) => e.done, 'lote');
export function restoreEntries(pares) { let n = 0; const por = {}; pares.forEach(([l, e]) => (por[l] = por[l] || new Set()).add(e)); for (const [lid, S] of Object.entries(por)) { const l = items.find((x) => x.id === lid); if (!l) continue; savePersonal({ ...l, entries: l.entries.map((e) => (S.has(e.id) && apagado(e) && !vencido(e) ? (n++, conteudo(e)) : e)) }); } return n; }

/* ---------- compromissos e repetições ---------- */
export { occursOn };
export const doneOn = (it, day) => (it.repeat && it.repeat !== 'none' ? (it.doneDates || []).includes(day) : !!it.done);

/* Lista de { item, date, done } entre duas datas, em ordem */
export function occurrences(from, to) {
  const out = [];
  const evs = personal.events;
  for (let d = from; d <= to; d = addDays(d, 1)) {
    for (const it of evs) if (occursOn(it, d)) out.push({ item: it, date: d, done: doneOn(it, d) });
  }
  return out.sort((a, b) => (a.date < b.date ? -1 : a.date > b.date ? 1 : (a.item.time || '99') < (b.item.time || '99') ? -1 : 1));
}
/* só o que aparece como atrasado (até 60 dias); nada mais antigo é apagado */
export function overdue() {
  const t = todayKey();
  return personal.events.filter((it) => (it.repeat || 'none') === 'none' && !it.done && it.date < t && it.date >= addDays(t, -60))
    .sort((a, b) => (a.date < b.date ? -1 : 1));
}
export function toggleDone(it, day) {
  if (it.repeat && it.repeat !== 'none') {
    const s = new Set(it.doneDates || []);
    s.has(day) ? s.delete(day) : s.add(day);
    const r = savePersonal({ ...it, doneDates: [...s] }); // o histórico fica inteiro (a Retrospectiva usa)
    if (r && Number(it.valor) > 0 && personal.aoValor) try { personal.aoValor(r, day, s.has(day)); } catch { /* ok */ }
    return r;
  }
  const r = savePersonal({ ...it, done: !it.done, doneAt: it.done ? null : Date.now() });
  if (r && Number(it.valor) > 0 && personal.aoValor) try { personal.aoValor(r, day, !!r.done); } catch { /* ok */ }
  return r;
}
/* Todos os aniversários, do mais próximo ao mais distante */
export function birthdays() {
  const t = todayKey();
  return personal.events.filter((it) => it.cat === 'aniversario').map((it) => {
    let next = `${t.slice(0, 4)}-${it.date.slice(5)}`;
    if (next < t) next = `${+t.slice(0, 4) + 1}-${it.date.slice(5)}`;
    const age = it.birthYear ? +next.slice(0, 4) - it.birthYear : null;
    return { item: it, next, age };
  }).sort((a, b) => (a.next < b.next ? -1 : 1));
}

/* ---------- escrever do jeito que fala: "cortar cabelo amanhã 15h" ---------- */
const WD = ['domingo', 'segunda', 'terça', 'quarta', 'quinta', 'sexta', 'sábado'];
export function guessCat(text) {
  const t = ' ' + text.toLowerCase() + ' ';
  // do mais específico para o mais geral ("ir no mercado" é compras, não compromisso)
  for (const k of ['aniversario', 'beleza', 'saude', 'pagar', 'compras', 'buscar', 'compromisso']) if (CATS[k].words.some((w) => t.includes(w))) return k;
  return 'lembrete';
}
const MES3 = ['jan', 'fev', 'mar', 'abr', 'mai', 'jun', 'jul', 'ago', 'set', 'out', 'nov', 'dez'];
const existe = (k) => { const d = fromKey(k); return d.getDate() === +k.slice(8) && d.getMonth() + 1 === +k.slice(5, 7); };
export function parseQuick(raw) {
  let text = ' ' + raw.trim().replace(/[,;!]+(\s|$)/g, ' ').replace(/\.(\s|$)/g, ' ') + ' ';
  const low = () => text.toLowerCase();
  let date = null, time = null, diaSolto = 0;
  const take = (re, fn) => { const m = re.exec(low()); if (m) { fn(m); text = text.slice(0, m.index) + ' ' + text.slice(m.index + m[0].length); } };
  const t = todayKey();
  // valor ("R$ 480", "1.200 reais") e repetição ("todo dia 10", "toda segunda", "todo mês") saem antes das datas
  const v = tiraValor(text); text = v.texto;
  // "segunda, quarta e sexta", "toda terça e quinta": repete toda semana nesses dias
  let dias = null;
  { const D = '(domingo|segunda|terça|terca|quarta|quinta|sexta|sábado|sabado|dom|seg|ter|qua|qui|sex|sáb|sab)(?:-feiras?|s)?';
    // "seg", "qua", "sáb"… valem igual ao nome inteiro (aqui só entra com dois dias ou mais)
    const num = (n) => ['dom', 'seg', 'ter', 'qua', 'qui', 'sex', 'sab'].indexOf(n.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').slice(0, 3));
    const faixa = new RegExp(String.raw`\s(?:(?:tod[oa]s?|cada)\s(?:as\s|os\s)?)?(?:de\s|da\s)?${D}\s(?:a|até|ate)\s${D}(?=\s)`, 'i').exec(low());
    const fds = /\s(?:tod[oa]s?\s(?:os\s)?|nos\s|no\s)?fi(?:m|ns) de semana(?=\s)/i.exec(low());
    const m = faixa || fds || new RegExp(String.raw`\s(?:(?:tod[oa]s?|cada)\s(?:as\s|os\s)?)?${D}((?:\s(?:e\s)?${D})+)(?=\s)`, 'i').exec(low());
    if (m) {
      let L;
      if (faixa) { const a = num(faixa[1]), b = num(faixa[2]); L = []; for (let i = a; L.length < 7; i = (i + 1) % 7) { L.push(i); if (i === b) break; } L.sort((x, y) => x - y); }
      else if (fds) L = [0, 6];
      else L = [...new Set((m[0].toLowerCase().match(/domingo|segunda|terça|terca|quarta|quinta|sexta|sábado|sabado|dom|seg|ter|qua|qui|sex|sáb|sab/g) || []).map(num))].filter((n) => n >= 0).sort((a, b) => a - b);
      if (L.length >= 2) {
        dias = L; text = text.slice(0, m.index) + ' ' + text.slice(m.index + m[0].length);
        let d = t; while (!L.includes(fromKey(d).getDay())) d = addDays(d, 1);
        date = d;
      }
    } }
  const R = dias ? { repeat: 'weekly', diaMes: 0, date: null, texto: text } : tiraRepeticao(text, t); text = R.texto; if (R.date) date = R.date;
  // "daqui a 2 horas", "daqui 30 minutos", "daqui a meia hora", "em 20 minutos"
  let horaFixa = null;
  take(/\s(?:daqui(?: a)?\s(\d{1,3}|uma?|duas|meia)\s?(horas?|h|minutos?|min)|(?:em|dentro de)\s(\d{1,3}|uma?|duas|meia)\s(horas?|minutos?|min))(?:\se\smeia)?\s/, (m0) => {
    const m = [m0[0], m0[1] ?? m0[3], m0[2] ?? m0[4]];
    const n = /^\d/.test(m[1]) ? +m[1] : m[1] === 'duas' ? 2 : m[1] === 'meia' ? 0.5 : 1;
    const min = /^h/.test(m[2]) ? Math.round(n * 60 + (/e meia/.test(m[0]) ? 30 : 0)) : Math.round(n);
    if (!(min > 0) || min > 60 * 72) return;
    const a = new Date(Date.now() + min * 60e3); a.setMinutes(Math.ceil(a.getMinutes() / 5) * 5, 0, 0);
    date = `${a.getFullYear()}-${pad(a.getMonth() + 1)}-${pad(a.getDate())}`; horaFixa = `${pad(a.getHours())}:${pad(a.getMinutes())}`;
  });
  take(/\s(depois de amanhã|depois de amanha)\s/, () => (date = addDays(t, 2)));
  take(/\s(amanhã|amanha)\s/, () => (date = addDays(t, 1)));
  take(/\shoje\s/, () => (date = t));
  take(/\s(?:ontem)\s/, () => (date = addDays(t, -1)));
  take(/\s(?:dia\s)?(\d{1,2})\/(\d{1,2})(?:\/(\d{2,4}))?\s/, (m) => {
    const y = m[3] ? (m[3].length === 2 ? '20' + m[3] : m[3]) : t.slice(0, 4);
    let k = `${y}-${pad(+m[2])}-${pad(+m[1])}`;
    if (!m[3] && k < t) k = `${+y + 1}-${pad(+m[2])}-${pad(+m[1])}`;
    date = k;
  });
  // "dia 20", "dia 20 de dezembro", "20 de dezembro de 2027"
  if (!date) take(/\s(?:no |pro |para o )?(?:dia )?(\d{1,2})(?:º|°)? de (jan|fev|mar|abr|mai|jun|jul|ago|set|out|nov|dez)[a-zç]*(?: de (\d{4}))?\s/, (m) => {
    const md = `${pad(MES3.indexOf(m[2]) + 1)}-${pad(+m[1])}`, y = m[3] || t.slice(0, 4); let k = `${y}-${md}`;
    if (!m[3] && k < t) k = `${+y + 1}-${md}`;
    if (existe(k)) date = k;
  });
  if (!date) take(/\s(?:no |pro |para o )?dia (\d{1,2})(?:º|°)?(?: (?:deste mês|desse mês|(do mês que vem|do próximo mês)))?\s/, (m) => {
    let y = +t.slice(0, 4), mo = +t.slice(5, 7); if (m[2]) mo++;
    for (let i = 0; i < 14; i++, mo++) { if (mo > 12) { mo = 1; y++; } const k = `${y}-${pad(mo)}-${pad(+m[1])}`; if (existe(k) && k >= t) { date = k; break; } }
    if (!m[2]) diaSolto = +m[1];
  });
  if (!date) take(/\sdaqui (?:a )?(\d{1,2}|uma?|duas) (dias?|semanas?)\s/, (m) => { const n = /^\d/.test(m[1]) ? +m[1] : m[1] === 'duas' ? 2 : 1; date = addDays(t, n * (m[2][0] === 's' ? 7 : 1)); });
  if (!date) take(/\s(?:na |n[ao] )?(?:semana que vem|pr[óo]xima semana)\s/, () => (date = addDays(t, 7)));
  if (!date) take(/\s(?:no )?(?:m[êe]s que vem|pr[óo]ximo m[êe]s)\s/, () => { const d = fromKey(t), dia = d.getDate(); d.setDate(1); d.setMonth(d.getMonth() + 1); d.setDate(Math.min(dia, new Date(d.getFullYear(), d.getMonth() + 1, 0).getDate())); date = `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`; });
  // "em março", "no mês de abril", "para janeiro de 2028": o 1º dia daquele mês
  if (!date) take(/\s(?:em|no m[êe]s de|para|pra|até|ate)\s(janeiro|fevereiro|março|marco|abril|maio|junho|julho|agosto|setembro|outubro|novembro|dezembro)(?: de (\d{4}))?\s/, (m) => {
    const mo = MES3.indexOf(m[1].slice(0, 3)) + 1; let y = m[2] ? +m[2] : +t.slice(0, 4);
    let k = `${y}-${pad(mo)}-01`; if (!m[2] && `${y}-${pad(mo)}` < t.slice(0, 7)) { y++; k = `${y}-${pad(mo)}-01`; }
    date = `${y}-${pad(mo)}` === t.slice(0, 7) ? t : k;
  });
  take(/\s(?:no |na |nesta |nessa |próxima |proxima |até |ate )?(domingo|segunda|terça|terca|quarta|quinta|sexta|sábado|sabado)(?:-feira)?(?: que vem| da semana que vem)?\s/, (m) => {
    const want = WD.indexOf(m[1].replace('terca', 'terça').replace('sabado', 'sábado'));
    let d = addDays(t, 1);
    while (fromKey(d).getDay() !== want) d = addDays(d, 1);
    date = d;
  });
  take(/\s(?:às|as)\s(\d{1,2})(?:[:h](\d{2}))?h?\s|\s(\d{1,2})(?:h(\d{2})?|:(\d{2}))\s/, (m) => {
    const h = +(m[1] ?? m[3]), mi = +(m[2] ?? m[4] ?? m[5] ?? 0);
    if (h <= 23 && mi <= 59) time = `${pad(h)}:${pad(mi)}`;
  });
  // "15hrs", "15 h", "9 horas", "3pm", "às 15hs"
  if (!time) take(/\s(?:às\s|as\s)?(\d{1,2})(?::(\d{2}))?\s?(hrs?|hs|horas?|h|pm|am)\s/, (m) => {
    let h = +m[1]; const mi = +(m[2] || 0);
    if (m[3] === 'pm' && h < 12) h += 12; if (m[3] === 'am' && h === 12) h = 0;
    if (h <= 23 && mi <= 59) time = `${pad(h)}:${pad(mi)}`;
  });
  take(/\s(?:ao )?meio[- ]dia\s/, () => (time = '12:00'));
  // "amanhã cedo", "bem cedo": 7h
  if (!time) take(/\s(?:bem\s)?cedo(?:\sde\smanhã|\sde\smanha)?\s/, () => (time = '07:00'));
  // "3 da tarde", "8 da manhã" (sem o "às")
  if (!time) take(/\s(\d{1,2})\s(?=da (?:tarde|noite|manhã|manha)\s)/, (m) => { if (+m[1] >= 1 && +m[1] <= 12) time = `${pad(+m[1])}:00`; });
  if (time) take(/(?<!caf[eé])\sda (tarde|noite|manhã|manha)\s/, (m) => { if (m[1][0] !== 'm' && +time.slice(0, 2) < 12) time = `${pad(+time.slice(0, 2) + 12)}${time.slice(2)}`; });
  // "de manhã", "à tarde", "hoje à noite": sem hora dita, vale a hora comum daquele período
  take(/\s(?:de|pela|à|a|na|no fim da)\s(manhã|manha|tarde|noite)\s/, (m) => {
    const p = m[1][0];
    if (!time) time = p === 'm' ? '09:00' : p === 't' ? '15:00' : '20:00';
    else if (p !== 'm' && +time.slice(0, 2) < 12) time = `${pad(+time.slice(0, 2) + 12)}${time.slice(2)}`;
  });
  if (horaFixa && !time) time = horaFixa;
  const cat = guessCat(raw);
  if (!v.valor && (cat === 'pagar' || contaMensal(raw))) {
    const m = /\s(\d{1,3}(?:\.\d{3})*,\d{2})(?=\s)/.exec(text);
    if (m) { const n = Number(m[1].replace(/\./g, '').replace(',', '.')); if (n > 0 && n < 1e7) { v.valor = n; text = text.slice(0, m.index) + ' ' + text.slice(m.index + m[0].length); } }
  }
  const title = limpaTitulo(text.replace(/\s+/g, ' ').trim().replace(/^(de|do|da|para|pra)\s/i, ''));
  // "dia 10" sozinho numa conta de todo mês (aluguel, condomínio, fatura, internet…) = todo dia 10
  let repeat = R.repeat, diaMes = R.diaMes;
  if (repeat === 'none' && diaSolto && contaMensal(raw)) { repeat = 'monthly'; diaMes = diaSolto; }
  if (repeat === 'none' && cat === 'aniversario') repeat = 'yearly';
  if (repeat === 'monthly' && !diaMes) diaMes = +(date || t).slice(8);
  return { title, date: date || t, time, cat: v.valor && cat === 'lembrete' ? 'pagar' : cat, repeat, ...(repeat === 'monthly' ? { diaMes } : {}), ...(repeat === 'weekly' && dias ? { dias } : {}), ...(v.valor ? { valor: v.valor } : {}) };
}

/* ---------- frase do dia ---------- */
const QUOTES = [
  ['Não é porque as coisas são difíceis que não ousamos; é porque não ousamos que elas são difíceis.', 'Sêneca'],
  ['Enquanto adiamos, a vida passa.', 'Sêneca'],
  ['A sorte é o que acontece quando a preparação encontra a oportunidade.', 'Atribuída a Sêneca'],
  ['Não é que tenhamos pouco tempo; é que desperdiçamos muito.', 'Sêneca'],
  ['Você tem poder sobre sua mente, não sobre os acontecimentos. Perceba isso e encontrará força.', 'Marco Aurélio'],
  ['A felicidade da sua vida depende da qualidade dos seus pensamentos.', 'Marco Aurélio'],
  ['Não perca mais tempo discutindo o que um bom homem deve ser. Seja um.', 'Marco Aurélio'],
  ['Primeiro diga a si mesmo o que você quer ser; depois faça o que precisa fazer.', 'Epicteto'],
  ['Não são as coisas que nos perturbam, mas a opinião que temos sobre elas.', 'Epicteto'],
  ['Somos o que fazemos repetidamente. A excelência, portanto, não é um ato, mas um hábito.', 'Will Durant, sobre Aristóteles'],
  ['Conhece-te a ti mesmo.', 'Inscrição do Templo de Delfos'],
  ['Ninguém se banha duas vezes no mesmo rio.', 'Heráclito'],
  ['A jornada de mil léguas começa com um único passo.', 'Lao-Tsé'],
  ['Não importa o quão devagar você vá, desde que não pare.', 'Atribuída a Confúcio'],
  ['Tudo tem beleza, mas nem todos a veem.', 'Atribuída a Confúcio'],
  ['A melhor maneira de prever o futuro é criá-lo.', 'Atribuída a Peter Drucker'],
  ['O que pode ser medido pode ser melhorado.', 'Atribuída a Peter Drucker'],
  ['Tudo vale a pena se a alma não é pequena.', 'Fernando Pessoa'],
  ['Pedras no caminho? Guardo todas. Um dia vou construir um castelo.', 'Nemo Nox'],
  ['O correr da vida embrulha tudo. A vida é assim: esquenta e esfria, aperta e daí afrouxa. O que ela quer da gente é coragem.', 'Guimarães Rosa'],
  ['Liberdade é pouco. O que eu desejo ainda não tem nome.', 'Clarice Lispector'],
  ['A gente não faz amigos, reconhece-os.', 'Vinicius de Moraes'],
  ['No meio do caminho tinha uma pedra.', 'Carlos Drummond de Andrade'],
  ['A vida só é possível reinventada.', 'Cecília Meireles'],
  ['Eles passarão… Eu passarinho!', 'Mario Quintana'],
  ['A sorte ajuda os ousados.', 'Virgílio, na Eneida'],
  ['A coragem não é a ausência do medo, mas o triunfo sobre ele.', 'Nelson Mandela'],
  ['Sempre parece impossível até que seja feito.', 'Nelson Mandela'],
  ['Seja a mudança que você quer ver no mundo.', 'Inspirado em Gandhi'],
  ['O sucesso é ir de fracasso em fracasso sem perder o entusiasmo.', 'Atribuída a Winston Churchill'],
  ['Se você está atravessando o inferno, continue andando.', 'Atribuída a Winston Churchill'],
  ['A imaginação é mais importante que o conhecimento.', 'Albert Einstein'],
  ['A vida é como andar de bicicleta: para manter o equilíbrio, é preciso continuar em movimento.', 'Albert Einstein'],
  ['Nada na vida deve ser temido, apenas compreendido.', 'Marie Curie'],
  ['Se vi mais longe, foi por estar sobre ombros de gigantes.', 'Isaac Newton'],
  ['Eu não falhei. Apenas descobri dez mil maneiras que não funcionam.', 'Atribuída a Thomas Edison'],
  ['Simplicidade é o último grau de sofisticação.', 'Atribuída a Leonardo da Vinci'],
  ['Quem tem um porquê enfrenta qualquer como.', 'Friedrich Nietzsche'],
  ['É preciso ter o caos dentro de si para dar à luz uma estrela dançante.', 'Friedrich Nietzsche'],
  ['Tudo pode ser tirado de uma pessoa, menos a liberdade de escolher sua atitude.', 'Viktor Frankl'],
  ['No meio do inverno, descobri em mim um verão invencível.', 'Albert Camus'],
  ['Só se vê bem com o coração. O essencial é invisível aos olhos.', 'Antoine de Saint-Exupéry'],
  ['Tu te tornas eternamente responsável por aquilo que cativas.', 'Antoine de Saint-Exupéry'],
  ['Um objetivo sem um plano é apenas um desejo.', 'Atribuída a Antoine de Saint-Exupéry'],
  ['Tudo o que temos de decidir é o que fazer com o tempo que nos é dado.', 'J. R. R. Tolkien'],
  ['Nem todos os que vagueiam estão perdidos.', 'J. R. R. Tolkien'],
  ['São as nossas escolhas que revelam quem realmente somos, muito mais que as nossas habilidades.', 'J. K. Rowling'],
  ['A felicidade pode ser encontrada mesmo nas horas mais sombrias, se lembrarmos de acender a luz.', 'J. K. Rowling'],
  ['Nossas dúvidas são traidoras e nos fazem perder o bem que poderíamos conquistar, por medo de tentar.', 'William Shakespeare'],
  ['Sonhe como se fosse viver para sempre; viva como se fosse morrer hoje.', 'Atribuída a James Dean'],
  ['Quem olha para fora sonha; quem olha para dentro desperta.', 'Carl Jung'],
  ['Você não é o que lhe aconteceu. Você é o que escolhe se tornar.', 'Atribuída a Carl Jung'],
  ['A disciplina é a ponte entre metas e conquistas.', 'Jim Rohn'],
  ['Motivação é o que te faz começar. Hábito é o que te faz continuar.', 'Jim Rohn'],
  ['Você não se eleva ao nível das suas metas; você cai ao nível dos seus sistemas.', 'James Clear'],
  ['Cada ação que você toma é um voto no tipo de pessoa que deseja se tornar.', 'James Clear'],
  ['Feito é melhor que perfeito.', 'Lema citado por Sheryl Sandberg'],
  ['A parte mais difícil é decidir agir; o resto é só persistência.', 'Amelia Earhart'],
  ['Faça o que puder, com o que tiver, onde estiver.', 'Theodore Roosevelt'],
  ['Acredite que você pode e você já está no meio do caminho.', 'Theodore Roosevelt'],
  ['Ninguém pode fazer você se sentir inferior sem o seu consentimento.', 'Eleanor Roosevelt'],
  ['O futuro pertence àqueles que acreditam na beleza de seus sonhos.', 'Eleanor Roosevelt'],
  ['A única maneira de fazer um excelente trabalho é amar o que você faz.', 'Steve Jobs'],
  ['Seu tempo é limitado; não o desperdice vivendo a vida de outra pessoa.', 'Steve Jobs'],
  ['Não conte os dias; faça os dias contarem.', 'Muhammad Ali'],
  ['Eu odiei cada minuto de treino, mas dizia: não desista. Sofra agora e viva o resto da vida como campeão.', 'Muhammad Ali'],
  ['Você erra 100% dos arremessos que não faz.', 'Wayne Gretzky'],
  ['Eu falhei de novo e de novo na minha vida. E é por isso que eu tenho sucesso.', 'Michael Jordan'],
  ['No que diz respeito ao empenho, ao compromisso, ao esforço, à dedicação, não existe meio-termo.', 'Ayrton Senna'],
  ['O homem que move montanhas começa carregando pequenas pedras.', 'Provérbio chinês'],
  ['O melhor momento para plantar uma árvore foi há vinte anos. O segundo melhor é agora.', 'Provérbio chinês'],
  ['Devagar se vai ao longe.', 'Provérbio popular'],
  ['De grão em grão, a galinha enche o papo.', 'Provérbio popular'],
  ['Se quiser ir rápido, vá sozinho. Se quiser ir longe, vá acompanhado.', 'Provérbio africano'],
  ['Mar calmo nunca fez bom marinheiro.', 'Provérbio inglês'],
  ['Cair sete vezes, levantar oito.', 'Provérbio japonês'],
  ['A vida é aquilo que acontece enquanto você está ocupado fazendo outros planos.', 'John Lennon'],
  ['Tudo o que você sempre quis está do outro lado do medo.', 'George Addair'],
  ['Comece onde você está. Use o que você tem. Faça o que você pode.', 'Arthur Ashe'],
  ['Aquele que tem saúde tem esperança; e aquele que tem esperança tem tudo.', 'Provérbio árabe'],
  ['Tenho em mim todos os sonhos do mundo.', 'Fernando Pessoa'],
  ['Sei que nada sei.', 'Sócrates, por Platão'],
  ['A vida não examinada não vale a pena ser vivida.', 'Sócrates, por Platão'],
  ['Pensar é o trabalho mais difícil que existe; talvez seja por isso que tão poucos o façam.', 'Atribuída a Henry Ford'],
  ['Quer você pense que pode ou que não pode, você está certo.', 'Atribuída a Henry Ford'],
  ['Daqui a vinte anos você estará mais decepcionado pelas coisas que não fez do que pelas que fez.', 'Atribuída a Mark Twain'],
  ['O segredo de progredir é começar.', 'Atribuída a Mark Twain'],
  ['Amar a si mesmo é o começo de um romance para a vida inteira.', 'Oscar Wilde'],
  ['Seja você mesmo; todos os outros já existem.', 'Atribuída a Oscar Wilde'],
  ['Não é o mais forte que sobrevive, nem o mais inteligente, mas o que melhor se adapta às mudanças.', 'Leon C. Megginson, sobre Darwin'],
  ['Se não puder voar, corra. Se não puder correr, ande. Se não puder andar, rasteje. Mas continue em frente.', 'Martin Luther King Jr.'],
  ['Dê o primeiro passo com fé. Você não precisa ver a escada inteira, apenas o primeiro degrau.', 'Atribuída a Martin Luther King Jr.'],
  ['Eu sou o mestre do meu destino, o capitão da minha alma.', 'William Ernest Henley'],
  ['O tempo é o que mais queremos, mas o que pior usamos.', 'William Penn'],
  ['Que seja infinito enquanto dure.', 'Vinicius de Moraes'],
  ['O que vale na vida não é o ponto de partida e sim a caminhada. Caminhando e semeando, no fim terás o que colher.', 'Cora Coralina'],
  ['Feliz aquele que transfere o que sabe e aprende o que ensina.', 'Cora Coralina'],
  ['Educação não transforma o mundo. Educação muda as pessoas. Pessoas transformam o mundo.', 'Paulo Freire'],
  ['O otimista é um tolo. O pessimista, um chato. Bom mesmo é ser um realista esperançoso.', 'Ariano Suassuna'],
  ['Tenho apenas duas mãos e o sentimento do mundo.', 'Carlos Drummond de Andrade'],
  ['Sonho que se sonha só é só um sonho que se sonha só, mas sonho que se sonha junto é realidade.', 'Raul Seixas'],
  ['A vida é a arte do encontro, embora haja tanto desencontro pela vida.', 'Vinicius de Moraes'],
  ['Viver e não ter a vergonha de ser feliz.', 'Gonzaguinha'],
  ['É preciso amar as pessoas como se não houvesse amanhã.', 'Renato Russo'],
  ['Ostra feliz não faz pérola.', 'Rubem Alves'],
  ['Isso de querer ser exatamente aquilo que a gente é ainda vai nos levar além.', 'Paulo Leminski'],
  ['O mais importante e bonito do mundo é isto: que as pessoas não estão sempre iguais, ainda não foram terminadas, mas que elas vão sempre mudando.', 'Guimarães Rosa'],
  ['Se as coisas são inatingíveis… ora! Não é motivo para não querê-las.', 'Mario Quintana'],
  ['Você pode encontrar muitas derrotas, mas não deve ser derrotado.', 'Maya Angelou'],
  ['Uma criança, um professor, um livro e uma caneta podem mudar o mundo.', 'Malala Yousafzai'],
  ['Sozinhos podemos fazer tão pouco; juntos podemos fazer muito.', 'Helen Keller'],
  ['Pés, para que os quero, se tenho asas para voar?', 'Frida Kahlo'],
  ['A educação é a arma mais poderosa que você pode usar para mudar o mundo.', 'Nelson Mandela'],
  ['O sucesso não é por acaso. É trabalho duro, perseverança, aprendizado, estudo, sacrifício e, acima de tudo, amor pelo que você está fazendo.', 'Pelé'],
  ['Tenha sempre como meta muita força, muita determinação e sempre faça tudo com muito amor e com muita fé em Deus, que um dia você chega lá.', 'Ayrton Senna'],
  ['Cuide do seu corpo. É o único lugar que você tem para morar.', 'Jim Rohn'],
  ['O que não me mata me fortalece.', 'Friedrich Nietzsche'],
  ['Comece fazendo o que é necessário, depois o que é possível, e de repente você estará fazendo o impossível.', 'Atribuída a São Francisco de Assis'],
  ['Quem não arrisca não petisca.', 'Ditado popular'],
  ['Depois da tempestade vem a bonança.', 'Ditado popular'],
  ['Água mole em pedra dura tanto bate até que fura.', 'Ditado popular'],
  ['Uma andorinha só não faz verão.', 'Ditado popular'],
  ['Quem planta, colhe.', 'Ditado popular'],
  ['Não diga que a vitória está perdida, se é de batalhas que se vive a vida. Tente outra vez!', 'Raul Seixas'],
  ['Quem sabe faz a hora, não espera acontecer.', 'Geraldo Vandré'],
];
/* o total de frases NÃO pode ser múltiplo de 2 nem de 3 (hoje: 125): são 3 por dia (ou 2, com o versículo da manhã)
   e é isso que faz quem só abre o app de manhã também ver TODAS antes de alguma voltar */
/* frase do dia: { t: texto, a: autor } — a mesma o dia inteiro, nunca repete em dias seguidos */
/* frase do dia de CADA pessoa: muda todo dia e é diferente para cada conta (sorteio pela conta + data),
   puxando um pouco para o que a pessoa marcou na ficha (fé → versículos; quem não quer fé, não recebe) */
const hashS = (str) => { let h = 2166136261; for (let i = 0; i < str.length; i++) { h ^= str.charCodeAt(i); h = Math.imul(h, 16777619); } return h >>> 0; };
/* baralho embaralhado determinístico (Fisher-Yates com semente): a ordem é sempre a mesma para a mesma semente */
function baralho(n, seed) {
  const ordem = Array.from({ length: n }, (_, i) => i);
  let x = (seed >>> 0) || 1;
  const rnd = () => { x ^= x << 13; x ^= x >>> 17; x ^= x << 5; return (x >>> 0) / 4294967296; };
  for (let i = n - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); const t = ordem[i]; ordem[i] = ordem[j]; ordem[j] = t; }
  return ordem;
}
const diaNum = (k) => { const [y, m, d] = String(k).split('-').map(Number); return Math.floor(Date.UTC(y, (m || 1) - 1, d || 1) / 864e5); };
/* frase/versículo do dia SEM repetir: cada pessoa recebe um baralho próprio e percorre TODAS as frases
   antes de qualquer uma voltar; a cada volta o baralho é reembaralhado (ordem nova), e a última de um ciclo
   nunca é a primeira do seguinte. */
/* versículo só para quem marcou fé e é cristão (ou não disse a religião): as outras crenças ficam com as frases */
const CRISTAS = new Set(['catolica', 'evangelica', 'protestante', 'crista', 'adventista', 'testemunha', 'ortodoxa', 'sud']);
const comVersiculo = () => { const p = store.profile || {}; return !!p.faith && (!p.religion || CRISTAS.has(p.religion)) && personal.prefs?.faith !== false; };
const turnoIdx = (d = new Date()) => (d.getHours() < 12 ? 0 : d.getHours() < 18 ? 1 : 2);
export const quoteOfDay = (k = todayKey(), t = turnoIdx()) => {
  // frase escrita pela IA para esta pessoa neste turno (manhã, tarde ou noite), quando já chegou
  try { const f = JSON.parse(localStorage.getItem(`lembra.fala.${k}.${['manha', 'tarde', 'noite'][t]}`) || 'null'); if (f && f.t) return { t: f.t, a: 'Lembra' }; } catch { /* ok */ }
  const who = store.user?.uid || store.me || 'x';
  // fé cristã marcada na ficha: a manhã é um versículo (um por dia, todos passam antes de algum voltar)
  if (t === 0 && comVersiculo()) {
    const nv = VERSOS.length, ov = baralho(nv, hashS(`${who}|v`)), v = VERSOS[ov[((diaNum(k) % nv) + nv) % nv]];
    return { t: v[0], a: v[1] };
  }
  const pool = QUOTES, n = pool.length;
  // UM baralho por pessoa, percorrido em roda: cada frase aparece uma única vez antes de QUALQUER
  // uma voltar — e isso vale sempre, inclusive na virada da volta (nunca repete dentro de n dias).
  const ordem = baralho(n, hashS(who));
  // três por dia (manhã, tarde e noite) — ou duas, quando a manhã é do versículo — e todas passam antes de alguma voltar
  const porDia = comVersiculo() ? 2 : 3, i = porDia === 3 ? t : t - 1;
  const q = pool[ordem[(((diaNum(k) * porDia + i) % n) + n) % n]];
  return { t: q[0], a: q[1] };
};
export const phraseOfDay = (k) => quoteOfDay(k).t;

/* ---------- mensagens de amigo (humanizadas) ---------- */
// {t} = o que foi anotado, {h} = horário. Cada aviso sorteia uma frase (sempre a mesma para o mesmo aviso).
const V = {
  beleza: {
    m60: ['Daqui 1h tem {t}, hein! Já vai se organizando 💈', 'Lembrete carinhoso: {t} às {h}. Hoje é dia de se cuidar ✨'],
    m30: ['Não esquece de {tl}, tá? Vai melhorar sua autoestima demais 💈', 'Meia hora pra {tl}! Se cuidar também é prioridade 😉'],
    m20: ['Vai lá, hein! Se cuidar é um presente pra {vcmesmo}. Não esquece: você é {lindo} 💜', 'Bora? Daqui a pouco é {tl}. Vai sair de lá se sentindo outra pessoa ✨'],
    m0: ['É agora! {t} — aproveita esse momento seu 💈', 'Chegou a hora de {tl}. Você merece esse cuidado 💜'],
    after: ['E aí, ficou top? 😍 Marca como feito pra eu saber!', 'Já foi? Aposto que ficou lindo. Marca como feito 💜'],
  },
  compras: {
    m60: ['Daqui 1h é hora de {tl}. Já pensa no que precisa 🛒', 'Lembrete: {t} às {h}. Faz a lista no app pra não esquecer nada 📝'],
    m30: ['Vai no mercado, cara! Não enrola não, você precisa fazer compras 🛒', 'Meia hora pra {tl}. Já confere a lista de Mercado aqui no app 😉'],
    m20: ['Para de procrastinar, hein! Não deixa de ir fazer compra não, você precisa 😅', 'Bora, bora! {t} daqui a pouco. Você consegue 💪'],
    m0: ['É agora! {t}. Vai lá que depois você relaxa 🛒', 'Hora de {tl}! Missão rápida, você dá conta 😉'],
    after: ['Conseguiu ir? Marca como feito que eu paro de te perturbar 😂', 'E aí, fez as compras? Orgulho! Marca como feito ✅'],
  },
  saude: {
    m60: ['Daqui 1h: {t}. Cuidar da saúde é cuidar de você 🩺', 'Não esquece: {t} às {h}. Seu corpo agradece 💚'],
    m30: ['Meia hora pra {tl}. Vai lá, você está fazendo a coisa certa 💚', 'Já se arruma pra {tl}! Saúde em primeiro lugar 🩺'],
    m20: ['Bora, sem desculpa hoje! {t} é por você 💪', 'Vai lá! Quem se cuida vive melhor. Você consegue 💚'],
    m0: ['É agora: {t}. Tô torcendo por você 💚', 'Hora de {tl}! Orgulho de você por se cuidar 🙌'],
    after: ['Como foi? Espero que tudo certo 💚 Marca como feito!', 'Mandou bem demais em se cuidar hoje. Marca como feito ✅'],
  },
  buscar: {
    m60: ['Daqui 1h você precisa {tl}. Já se programa 🚗', 'Lembrete: {t} às {h}. Não vai deixar ninguém esperando, né? 😉'],
    m30: ['Meia hora pra {tl}! Confere se tá tudo certo pra sair 🚗', 'Já vai se organizando: {t} daqui a 30 min 😉'],
    m20: ['Hora de ir saindo! {t} — quem chega cedo é gente boa 😄', 'Bora? Daqui a pouco é {tl}. Pega a chave 🔑'],
    m0: ['É agora! {t} 🚗 Vai com calma e atenção no caminho.', 'Hora de {tl}! Dirige com cuidado, tá? 💜'],
    after: ['Deu tudo certo? Marca como feito 🚗', 'Missão cumprida? Marca como feito ✅'],
  },
  pagar: {
    m60: ['Daqui 1h: {t}. Bora deixar isso resolvido? 💸', 'Não esquece: {t} às {h}. Conta paga = cabeça leve 😌'],
    m30: ['Meia hora pra {tl}. Resolve logo e esquece o assunto 💸', 'Já separa o que precisa pra {tl} 😉'],
    m20: ['Paga logo, vai! Depois é só alívio 😌', 'Não deixa pra depois não, hein! {t} 💸'],
    m0: ['É agora: {t}. Dois minutinhos e pronto 💸', 'Hora de {tl}! Organização nível máximo, olha só 😎'],
    after: ['Pagou? Marca como feito e dorme {tranquilo} 😌', 'Resolvido? Marca como feito ✅'],
  },
  compromisso: {
    m60: ['Daqui 1h: {t}. Já vai se arrumando 📍', 'Lembrete: {t} às {h}. Vai ser bom, confia 😉'],
    m30: ['Meia hora pra {tl}! Confere o caminho e vai tranquilo 📍', 'Já se prepara: {t} daqui a pouco ✨'],
    m20: ['Bora sair! Melhor chegar com folga 😉', 'Vai lá! {t} — você vai arrasar 💜'],
    m0: ['É agora! {t} 📍 Aproveita!', 'Hora de {tl}! Vai com tudo ✨'],
    after: ['Como foi? Marca como feito 📍', 'Foi bom? Marca como feito ✅'],
  },
  lembrete: {
    m60: ['Daqui 1h: {t}. Só pra você não esquecer 😉', 'Ei, lembra: {t} às {h} 📝'],
    m30: ['Meia hora pra {tl}. Tô aqui te lembrando 💜', 'Não esquece de {tl}, tá? 😉'],
    m20: ['Bora resolver? {t} daqui a pouco. Você consegue 💪', 'Não deixa pra depois não, hein! {t} 😄'],
    m0: ['É agora: {t}! Faz e marca como feito 😉', 'Hora de {tl}! Vai lá ✨'],
    after: ['Fez? Marca como feito pra eu parar de te lembrar 😂', 'E aí, resolvido? Marca como feito ✅'],
  },
};
const hash = (str) => { let h = 0; for (const c of str) h = (h * 31 + c.charCodeAt(0)) >>> 0; return h; };
/* com quem vai (evento com amigos que aceitaram): "Ana" / "Ana e Bia" */
export const comQuemVai = (it) => { const n = (it?.junto?.pessoas || []).filter((p) => !p.eu && (p.st === 'ok' || p.st === 'dono')).map((p) => String(p.name || '').split(' ')[0]).filter(Boolean); return n.length > 1 ? `${n.slice(0, -1).join(', ')} e ${n[n.length - 1]}` : n[0] || ''; };
/* aviso com a cara do tipo (cinema, unha, barbearia…) e no gênero da pessoa; null = vale o aviso geral */
export const fichaAviso = (it, stage, date) => { try { return avisoDaFicha(it, stage, date, { pronome: store.profile?.pronoun || personal.prefs.pronoun || '', hora: it.time ? hm(it.time) : '', com: comQuemVai(it) }); } catch { return null; } };
function voice(it, stage, date) {
  { const f = fichaAviso(it, stage, date); if (f) return f.texto + comValor(it); }
  const t = (it.title || '').trim();
  const pool = (V[it.cat] || V.lembrete)[stage] || V.lembrete[stage];
  const s = pool[hash(it.id + date + stage) % pool.length];
  const tl = t.charAt(0).toLowerCase() + t.slice(1);
  // palavras no gênero que a pessoa escolheu na ficha (feminino, masculino ou neutro)
  const pr = store.profile?.pronoun || personal.prefs.pronoun;
  const G = { lindo: ['lindo', 'linda', 'incrível'], vcmesmo: ['você mesmo', 'você mesma', 'você'], tranquilo: ['tranquilo', 'tranquila', 'em paz'] };
  const gw = (k) => G[k][pr === 'm' ? 0 : pr === 'f' ? 1 : 2];
  const com = comQuemVai(it);
  return s.replace(/\{tl\}/g, tl).replace(/\{t\}/g, t).replace(/\{h\}/g, it.time ? hm(it.time) : '').replace(/\{(lindo|vcmesmo|tranquilo)\}/g, (_, k) => gw(k)) + (com && stage !== 'after' ? ` Com ${com} 💛` : '') + comValor(it);
}
/* conta com valor: o aviso já diz quanto (" · R$ 1.500") */
export const comValor = (it) => (Number(it.valor) > 0 ? ` · ${reaisTxt(it.valor)}` : '');
const TITLES = { m60: 'Daqui a 1 hora', m30: 'Daqui a 30 min', m20: 'Daqui a 20 min', m0: 'É agora!', after: 'E aí? 👀' };

/* ---------- avisos no celular (só para o dono) ---------- */
const at = (date, time) => new Date(`${date}T${time}:00`).getTime();
const hm = (t) => t.replace(/^0/, '').replace(':00', 'h').replace(':', 'h');
/* emoji do aviso: o do assunto (💇 cabelo, 💡 conta de luz…) e, se não reconhecer, o da categoria */
export const emojiOf = (it) => itemLook(it.title || '', it.note || '')?.emoji || (CATS[it.cat] || CATS.lembrete).emoji;
const short = (o) => `${ehRemedio(o.item) ? '💊' : emojiOf(o.item)} ${o.item.time ? hm(o.item.time) + ' ' : ''}${tituloSeguro(o.item)}${ehRemedio(o.item) ? '' : comValor(o.item)}`;
/** "💗 Seu cuidado diário" → "💗 Ana, seu cuidado diário" (o conteúdo continua discreto; só ganha o nome da pessoa) */
export function comNome(title, nome) {
  if (!nome || !title || title.includes(nome)) return title;
  const m = /^(\p{Extended_Pictographic}\uFE0F?\s*)?(.*)$/u.exec(title);
  const resto = m[2] || '';
  return `${m[1] || ''}${nome}, ${resto.charAt(0).toLowerCase()}${resto.slice(1)}`;
}
/** primeiro nome (ou apelido) para personalizar os avisos */
// o apelido do perfil vem primeiro: é o que a pessoa troca em Editar perfil (e pelo chat)
export const primeiroNome = () => String(store.profile?.nickname || personal.prefs?.nickname || (store.profile?.name || '').split(' ')[0] || '').trim().slice(0, 30);
export function buildPersonalSchedule(now = Date.now()) {
  const t = todayKey();
  const prefs = personal.prefs;
  const out = [];
  const add = (when, title, body, id, tag, url, icon) => { if (when > now - 60e3) out.push({ id, at: when, title, body, tag, url, ...(icon ? { icon } : {}) }); };
  const mudos = semAviso(personal.events, t, !!personal.limitado?.()), occ = occurrences(addDays(t, -1), addDays(t, 35)).filter((o) => !mudos.has(o.item.id));
  if (prefs.reminders) {
    for (const { item: it, date, done } of occ) {
      if (done || it.remind === 'none') continue;
      const c = { emoji: emojiOf(it) };
      const name = `${c.emoji} ${it.title}`;
      const url = `./#/p/${it.id}/${date}`, tag = `p-${it.id}`;
      const k = (s) => `p-${it.id}-${date}-${s}`;
      const foto = (it.junto?.pessoas || []).find((p) => !p.eu && p.foto && (p.st === 'ok' || p.st === 'dono'))?.foto; // evento com amigo: a foto dele no aviso
      // conta a pagar: aviso na véspera, às 19h, com o valor (dá tempo de separar o dinheiro)
      if (it.cat === 'pagar' && !ehRemedio(it) && !(Number(it.valor) > 0 && personal.extraAvisos)) add(at(addDays(date, -1), '19:00'), `${c.emoji} Amanhã vence`, `${it.title}${comValor(it)}`, k('v1'), tag, url);
      // "antes de sair": o que levar (cinema: carregador e o dinheiro da pipoca; consulta: documento e carteirinha;
      // a lista que a pessoa montou, se tiver). 1h30 antes, ou na véspera quando é cedo ou precisa preparar.
      if (prefs.levarAviso !== false && it.cat !== 'aniversario' && !ehRemedio(it)) { const sa = avisoSair(it, date, { acorda: prefs.wake, dorme: prefs.sleep }); if (sa) add(at(sa.date, sa.time), comNome(sa.titulo, primeiroNome()), sa.texto, k('sair'), tag, url); }
      if (it.cat === 'aniversario') {
        add(at(addDays(date, -1), '20:00'), 'Amanhã tem aniversário 🎂', `${it.title} — ${fichaAviso(it, 'd1', date)?.texto || 'já pensou no presente?'}`, k('d1'), tag, url);
        add(at(date, '08:00'), 'Hoje é aniversário 🎂', `${it.title} — ${fichaAviso(it, 'd0', date)?.texto || 'não esquece de dar os parabéns!'}`, k('d0'), tag, url);
      } else if (it.time) {
        const base = at(date, it.time);
        // hábito diário: só na hora; repetição semanal/mensal: 1h antes e na hora; compromisso único: a escada completa
        // compromisso único: 30 min antes, na hora e "já fez?" depois (quem esquece muito também recebe 1h antes)
        const many = (Number(store.profile?.index) || 0) >= 70;
        const stages = it.repeat === 'daily' ? [['m0', 0]] : it.repeat && it.repeat !== 'none' ? [['m60', 60], ['m0', 0]] : [...(many ? [['m60', 60]] : []), ['m30', 30], ['m0', 0], ['after', -45]];
        for (const [stage, min] of stages) {
          if (ehRemedio(it)) { const g = avisoRemedio(stage); add(base - min * 60e3, g.title, g.body, k(stage), tag, url); continue; } // o nome só aparece dentro do app
          const fa = fichaAviso(it, stage, date);
          add(base - min * 60e3, comNome(fa?.titulo || `${c.emoji} ${TITLES[stage]}`, primeiroNome()), voice(it, stage, date), k(stage), tag, url, foto);
        }
      } else if (!prefs.morning) {
        if (ehRemedio(it)) { const g = avisoRemedio(); add(at(date, '08:00'), g.title, g.body, k('d0'), tag, url); continue; }
        add(at(date, '08:00'), `${c.emoji} Não esquece hoje`, voice(it, 'm30', date), k('d0'), tag, url);
      }
    }
  }
  // dinheiro: contas (3 dias antes, véspera, no dia, atrasada) e entradas (véspera e no dia), inclusive salário e empresas
  // Hábitos (módulo próprio): lembrete só se ainda não marcou, sem dizer qual
  if (personal.extraAvisosHabitos && prefs.reminders !== false) try { for (const a of personal.extraAvisosHabitos(now)) add(a.at, a.title, a.body, a.id, a.tag, a.url); } catch (e) { console.warn('avisos hábitos', e); }
  // Remédios (módulo próprio): dose na hora e 30 min depois se não marcou, e aviso de reposição — sempre sem o nome
  if (personal.extraAvisosRemedios && prefs.reminders !== false) try { for (const a of personal.extraAvisosRemedios(now)) add(a.at, a.title, a.body, a.id, a.tag, a.url); } catch (e) { console.warn('avisos remédios', e); }
  if (personal.extraAvisosCiclo) try { const nm = primeiroNome(); for (const a of personal.extraAvisosCiclo(now)) add(a.at, comNome(a.title, nm), a.body, a.id, a.tag, a.url); } catch (e) { console.warn('avisos ciclo', e); }
  // Minha saúde: check-in discreto (a tela bloqueada só mostra "Como você está hoje?"). Frequência adaptativa:
  // com sintoma ativo, todo dia; sem, a cada 3 dias; se ela não responde há 2 semanas, uma vez por semana.
  try { const nm = primeiroNome(); for (const a of avisosSaude(t)) add(a.at, comNome(a.title, nm), a.body, a.id, 'p-saude', './#/saude'); } catch (e) { console.warn('saúde', e); }
  if (personal.extraAvisos) try { for (const a of personal.extraAvisos(now)) add(a.at, a.title, a.body, a.id, a.tag, a.url); } catch (e) { console.warn('avisos fin', e); }
  // ritmo dos cuidados (cabelo, unha, dentista…): o Lembra aprende de quanto em quanto tempo a pessoa faz e,
  // no dia de costume, pergunta "Esqueceu de cortar o cabelo? Mês passado você cortou no dia 10". Se ela já
  // marcou o próximo, não manda nada; se passar 5 dias sem marcar, mais um toque (e só). Assunto íntimo
  // (ginecologista, terapia) fica discreto na tela bloqueada. Tocar abre "Seus ritmos" naquele cuidado.
  if (prefs.reminders !== false && prefs.ritmo !== false) try {
    const nomeH = primeiroNome();
    for (const h of meusRitmos(t)) {
      if (h.situacao === 'em-dia') continue;
      const url = `./#/ritmo/${encodeURIComponent(h.chave)}`, id = (s) => `hab-${h.chave}-${h.previsto}-${s}`;
      const aviso = (dia) => { const f = fraseHabito({ ...h, atraso: diffDays(h.previsto, dia), situacao: 'atrasado' }, nomeH, dia); return f && (h.sensivel ? { titulo: '🔔 Um cuidado seu', texto: 'Já faz um tempinho. Toque pra ver 💛' } : f); };
      // aprendido e mensal (ou mais): 2 dias antes, para dar tempo de agendar
      if (h.aprendido && h.intervalo >= 20) { const d = addDays(h.previsto, -2); if (d >= t) { const f = fraseHabito({ ...h, atraso: -2, situacao: 'chegando' }, nomeH, d); if (f) add(at(d, '10:30'), h.sensivel ? '🔔 Um cuidado seu' : f.titulo, h.sensivel ? 'Tá chegando a data. Toque pra ver 💛' : f.texto, id('d-2'), 'p-habito', url); } }
      if (h.previsto >= t) { const f = aviso(h.previsto); if (f) add(at(h.previsto, '10:30'), f.titulo, f.texto, id('d0'), 'p-habito', url); }
      const d5 = addDays(h.previsto, 5); if (d5 >= t) { const f = aviso(d5); if (f) add(at(d5, '18:30'), f.titulo, f.texto, id('d5'), 'p-habito', url); }
    }
  } catch (e) { console.warn('hábitos', e); }
  // resumo da manhã (o dia de hoje) e da noite (o dia de amanhã)
  for (let i = 0; i <= 14; i++) {
    const d = addDays(t, i);
    const list = occ.filter((o) => o.date === d && !o.done);
    if (!list.length) continue;
    const body = list.slice(0, 4).map(short).join(' · ') + (list.length > 4 ? ` · +${list.length - 4}` : '');
    if (prefs.morning) add(at(d, '08:00'), `Seu dia hoje: ${list.length} ${list.length > 1 ? 'coisas' : 'coisa'} 📋`, body, `pm-${d}-${list.length}`, 'p-manha', './#/p/hoje');
    if (prefs.night) add(at(addDays(d, -1), '21:00'), `Amanhã: ${list.length} ${list.length > 1 ? 'coisas' : 'coisa'} na agenda 🌙`, body, `pn-${d}-${list.length}`, 'p-noite', './#/p/hoje');
  }
  // sequência de dias em jogo: um toque no começo da noite (só se ainda não concluiu nada hoje)
  // como a pessoa disse que está hoje: num dia pesado (cansada, preocupada, triste) não tem cobrança de sequência;
  // nos dias tristes ou de preocupação, à noite o Lembra passa pra saber se melhorou (discreto na tela bloqueada)
  const humorHoje = humorDe(prefs, t);
  if (prefs.reminders !== false && prefs.humorAviso !== false) { const hn = avisoNoite(humorHoje, { dorme: prefs.sleep }); if (hn) add(at(t, hn.time), comNome(hn.titulo, primeiroNome()), hn.texto, `humor-${t}`, 'p-humor', './#/humor'); }
  const st = streak();
  if (prefs.nudges !== false && st.days >= 2 && !st.today && !pesado(humorHoje)) {
    const sleep = /^\d{2}:\d{2}$/.test(prefs.sleep || '') ? prefs.sleep : '22:30';
    const [sh, sm] = sleep.split(':').map(Number);
    const when = Math.min(20 * 60, sh * 60 + sm - 90);
    if (when > 12 * 60) add(at(t, `${String(Math.floor(when / 60)).padStart(2, '0')}:${String(when % 60).padStart(2, '0')}`), `🔥 ${st.days} dias seguidos`, 'Sua sequência está em jogo. Conclua uma coisa hoje e ela continua crescendo 💪', `streak-${t}`, 'streak', './');
  }
  const ritmo = out.filter((x) => x.tag === 'p-habito').sort((a, b) => a.at - b.at).slice(0, 20);
  return [...out.filter((x) => x.tag !== 'p-habito').sort((a, b) => a.at - b.at).slice(0, 300 - ritmo.length), ...ritmo].sort((a, b) => a.at - b.at);
}
/** os ritmos da pessoa (cuidados que ela repete), respeitando "não lembrar mais" e "me lembra depois" */
export const meusRitmos = (t = todayKey()) => habitosDe(personal.events, t, { cala: personal.prefs.ritmoCala || {}, adia: personal.prefs.ritmoAdia || {} });
export function avisosSaude(t, itens = personal.items, prefs = personal.prefs) {
  if (prefs.saudeCheckin === false || !itens.some((x) => x.id === 'saude-consentimento' && x.aceito)) return [];
  const S = itens.filter((x) => x.kind === 'saude');
  const dias = new Set(S.filter((x) => x.tipo === 'registro' || x.tipo === 'checkin').map((x) => x.date));
  const ultimaResp = Object.values(S.find((x) => x.id === 'saude-memoria')?.perguntas || {}).concat([...dias]).sort().pop() || t;
  const ativo = S.some((x) => x.tipo === 'registro' && x.status !== 'sumiu' && x.date >= addDays(t, -3));
  const passo = ativo ? 1 : (ultimaResp < addDays(t, -14) ? 7 : 3), hora = /^\d{2}:\d{2}$/.test(prefs.saudeHora || '') ? prefs.saudeHora : '20:00';
  const out = [];
  for (let i = 0; i < 7; i += passo) { const d = addDays(t, i); if (dias.has(d)) continue; out.push({ at: at(d, hora), title: 'Como você está hoje?', body: 'Toque para me contar rapidinho 💛', id: `saude-${d}` }); }
  return out;
}
/* Resumo da agenda pessoal para as mensagens de ânimo do servidor */
const GOAL_TEXT = { lembrar: 'nunca mais esquecer compromissos', produtivo: 'render mais no dia', tempo: 'ter mais tempo livre', saude: 'cuidar melhor de si', carreira: 'crescer na carreira', organizar: 'organizar o trabalho e a equipe' };
export function personalProfile() {
  const t = todayKey();
  const ev = (o) => ({ title: o.item.title, cat: o.item.cat, time: o.item.time || null, done: o.done });
  const lastByCat = {}, nextByCat = {};
  for (const it of personal.events) {
    if ((it.repeat || 'none') !== 'none' || !it.date) continue;
    if (it.date <= t && (it.done || it.date < t)) { if (!lastByCat[it.cat] || it.date > lastByCat[it.cat]) lastByCat[it.cat] = it.date; }
    if (it.date >= t && !it.done) { if (!nextByCat[it.cat] || it.date < nextByCat[it.cat]) nextByCat[it.cat] = it.date; }
  }
  const p = personal.prefs;
  return { tz: fusoDoAparelho(),
    date: t,
    ia: iaOk(),
    // a vida que a pessoa contou e o time: só quando ela autorizou a IA (as notificações são escritas para ela)
    ...(iaOk() ? { vida: (() => { try { return store.profile?.vida || JSON.parse(localStorage.getItem('lembra.vida') || 'null'); } catch { return null; } })(), time: store.profile?.teamId || '' } : {}),
    prefs: { nudges: p.nudges, water: p.water, meals: p.meals, faith: p.faith, freq: p.freq, wake: p.wake, sleep: p.sleep, lunch: p.lunch, tone: p.tone, pronoun: p.pronoun || store.profile?.pronoun,
      nickname: p.nickname, age: p.age, religion: p.religion, motivation: p.motivation, perDay: p.perDay, waterEvery: p.waterEvery, mind: p.mind },
    likes: store.profile?.likes || [], goals: store.profile?.goal ? [store.profile.goal] : [],
    work: store.profile?.profession ? { profession: store.profile.profession, goal: GOAL_TEXT[store.profile.goal] || '' } : null,
    today: occurrences(t, t).map(ev),
    tomorrow: occurrences(addDays(t, 1), addDays(t, 1)).map(ev),
    overdue: overdue().slice(0, 10).map((it) => ({ title: it.title, cat: it.cat, time: it.time || null, done: false })),
    lastByCat, nextByCat,
    habitos: meusRitmos(t).filter((h) => h.situacao !== 'longe').slice(0, 5).map(({ nome, titulo, intervalo, dia, ultimo, previsto, situacao }) => ({ nome, titulo, intervalo, dia, ultimo, previsto, situacao })),
    birthdays: birthdays().slice(0, 10).map((b) => ({ name: b.item.title.replace(/^anivers[aá]rio (d[aoe] )?/i, ''), inDays: Math.round((Date.parse(b.next) - Date.parse(t)) / 864e5) })),
    lists: personal.lists.map((l) => ({ name: l.name, open: (l.entries || []).filter((e) => !e.done).length })),
  };
}

export const fusoDoAparelho = () => { try { return Intl.DateTimeFormat().resolvedOptions().timeZone || ''; } catch { return ''; } };
let timer = null, lastSig = '';
export function syncPersonalSchedule() {
  if (store.mode !== 'cloud' || !server() || !personal.ready) return;
  clearTimeout(timer);
  timer = setTimeout(() => {
    const list = buildPersonalSchedule();
    const profile = personalProfile();
    const sig = JSON.stringify([list, profile]);
    if (sig === lastSig) return;
    api('/personal', { items: list, profile }).then(() => (lastSig = sig)).catch(() => {});
  }, 2500);
}
// concluiu algo (trabalho ou pessoal): refaz a lista (tira o aviso da sequência do dia)
if (typeof window !== 'undefined') window.addEventListener('lembra:done', () => { lastSig = ''; syncPersonalSchedule(); });
// renova a lista e o resumo do dia de tempos em tempos (e quando a pessoa volta ao app)
setInterval(() => { lastSig = ''; syncPersonalSchedule(); }, 3 * 3600e3);
if (typeof document !== 'undefined') document.addEventListener('visibilitychange', () => { if (!document.hidden) syncPersonalSchedule(); });
if (typeof window !== 'undefined') window.__lembraAvisos = () => buildPersonalSchedule();
// robô de teste (só no emulador local): cria compromissos com datas passadas para testar o que o Lembra aprende
try { if (typeof window !== 'undefined' && localStorage.getItem('cal.emulator') === '1' && /^(localhost|127\.0\.0\.1)$/.test(location.hostname)) window.__lembraPessoal = { savePersonal, savePrefs, personal, meusRitmos, buildPersonalSchedule }; } catch { /* ok */ }
