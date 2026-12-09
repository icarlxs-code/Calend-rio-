/* O chat sincronizado com a conta da pessoa: lê os dados dela (agenda, remédios, cinema, ritmos, ajustes),
   responde na hora (sem IA, nada sai do aparelho) e aplica os ajustes que ela pedir no chat — tema, como o
   Lembra a chama, time, avisos, água, quantidade de mensagens, mascote e IA —, sempre com um toque de
   confirmação e com "desfazer". O entendimento das frases fica em chat-entende.js (puro, testado). */
import { consultaFeriado } from './ocasioes.js';
import { store, saveProfileQuiet } from './store.js';
import { personal, savePrefs, savePersonal, occurrences, overdue, meusRitmos, primeiroNome } from './personal.js';
import { todayKey, addDays } from './utils.js';
import { themePref } from './theme.js';
import { iaStatus } from './ia-consent.js';
import { assuntoDe } from './habitos.js';
import {
  entendeAjuste, entendeConsulta, entendeHumor, textoAjuste, respondeAgenda, respondeAtrasados, respondeProximo,
  respondeRemedios, respondeCinema, respondeRitmo, respondeAjusteAtual, AJUDA,
} from './chat-entende.js';

const agoraMin = () => { const d = new Date(); return d.getHours() * 60 + d.getMinutes(); };
const meu = (e) => !store.me || (e.assignees || []).includes(store.me) || e.createdBy === store.me || !(e.assignees || []).length;
const SOFT = ['agua', 'motivacao', 'dica', 'story', 'amigos', 'visita', 'ranking'];
const npAgora = () => { const np = store.profile?.notifPrefs; return np && np.v ? np : { v: 1, cats: {}, freq: 'normal' }; };
const catOn = (k) => npAgora().cats?.[k] !== false;
const mascoteOn = () => { try { return localStorage.getItem('lembra.companheiroOff') !== '1'; } catch { return true; } };

/** o estado atual dos ajustes (o cartão mostra "de → para" e sabe quando já está do jeito pedido) */
export function estado() {
  const p = personal.prefs || {};
  return {
    tema: themePref(), nickname: primeiroNome(), name: store.profile?.name || '', teamId: store.profile?.teamId || '',
    local: Object.fromEntries(['motion', 'sound', 'humor'].map((k) => { try { return [k, localStorage.getItem('lembra.' + k) !== '0']; } catch { return [k, true]; } })),
    freq: p.freq || 'normal', waterEvery: Number(p.waterEvery) || 180, mascote: mascoteOn(), ia: (() => { try { return iaStatus(); } catch { return null; } })(),
    avisos: {
      agua: !!p.water && catOn('agua'), fe: !!p.faith, motivacao: catOn('motivacao'), humor: p.humorAviso !== false, comida: !!p.meals,
      manha: !!p.morning, noite: !!p.night, ritmo: p.ritmo !== false, levar: p.levarAviso !== false, time: !!(store.profile?.teamId && store.profile?.teamAvisos),
      story: catOn('story'), amigos: catOn('amigos'), visita: catOn('visita'), ranking: catOn('ranking'), dica: catOn('dica'), lembretes: p.reminders !== false,
    },
  };
}

/* ---------- dados para as respostas ---------- */
function itensAgenda(de, ate) {
  const P = occurrences(de, ate).map((o) => ({ id: o.item.id, date: o.date, time: o.item.time || '', title: o.item.title || 'Lembrete', done: !!o.done, onde: 'pessoal' }));
  const T = (store.eventsBetween ? store.eventsBetween(de, ate) : []).filter(meu).map((e) => ({ id: e.id, date: e.date, time: e.time || '', title: e.title || 'Compromisso', done: e.status === 'feito', onde: 'trabalho' }));
  return [...P, ...T];
}
async function dadosRemedios(t) {
  const R = await import('./remedios.js'), C = await import('./remedios-calc.js');
  const L = R.remedios().map((r) => ({ id: r.id, nome: r.nome || 'Remédio', dose: r.dose || '', horarios: C.horarios(r), doses: C.dosesDoDia(r, t), ativo: C.ativoEm(r, t), repor: C.reposicao(r, t), estoque: r.estoque }));
  let pilula = null;
  try { const Ci = await import('./ciclo.js'); const m = Ci.pilulaComLembrete(); if (m) pilula = { ligada: true, hora: m.hora || '', tomou: Ci.pilulaLog().tomadas.includes(t) }; } catch { /* sem Meu ciclo */ }
  return { L, pilula };
}
async function dadosCinema(t) {
  const { itensSair } = await import('./levar.js');
  return personal.events.filter((it) => it.ingresso || it.ficha?.tipo === 'cinema' || /\b(cinema|cineminha)\b/i.test(it.title || ''))
    .flatMap((it) => {
      const occ = occurrences(addDays(t, -30), addDays(t, 120)).filter((o) => o.item.id === it.id);
      const datas = occ.length ? occ.map((o) => ({ date: o.date, done: !!o.done })) : [{ date: it.date, done: !!it.done }];
      const I = it.ingresso || {};
      let levar = []; try { levar = itensSair(it).filter((x) => !x.ok).map((x) => x.t); } catch { /* ok */ }
      return datas.filter((d) => d.date).map((d) => ({ id: it.id, date: d.date, done: d.done, time: it.time || '', title: it.title || 'Cinema', filme: I.filme || '', local: I.local || '', sala: I.sala || '', cadeira: I.cadeira || '', cadeiras: I.cadeiras || [], qtd: I.qtd || 0, codigo: I.codigo || '', levar }));
    });
}
function dadosRitmo(chave, t) {
  const doAssunto = personal.events.filter((e) => e.date && (!e.repeat || e.repeat === 'none') && !e.fin && assuntoDe(e.title)?.chave === chave);
  const hist = doAssunto.filter((e) => e.date <= t).map((e) => ({ date: e.date, title: e.title, done: !!e.done }));
  const futuro = doAssunto.filter((e) => e.date > t && !e.done).sort((a, b) => a.date.localeCompare(b.date))[0] || null;
  let h = null; try { h = meusRitmos(t).find((x) => x.chave === chave) || null; } catch { /* ok */ }
  return { hist, futuro: futuro && { date: futuro.date, title: futuro.title }, h };
}

/**
 * o que o chat responde sozinho (ou null: segue para os outros caminhos e para a IA)
 *  { tipo: 'ajuste', aj, card } → cartão "Posso mudar?" (confirmar aplica com aplica(aj))
 *  { tipo: 'texto', texto, ir?, id?, date? } → resposta pronta (ir: tela para abrir num botão)
 *  { tipo: 'feito', texto, desfaz } → já fez ("tomei o remédio"); desfaz(desfaz) volta
 *  { tipo: 'humor', k } → a pessoa contou como está (o chat registra o humor de hoje)
 */
export async function responde(q) {
  const t = todayKey(), agora = agoraMin();
  const feriado = consultaFeriado(q);
  if (feriado) return { tipo: 'texto', texto: feriado };
  const aj = entendeAjuste(q);
  if (aj) {
    const card = textoAjuste(aj, estado());
    if (!card) return null;
    return card.ja ? { tipo: 'texto', texto: card.ja } : { tipo: 'ajuste', aj, card };
  }
  const k = entendeHumor(q);
  if (k) return { tipo: 'humor', k };
  let nomes = []; try { nomes = personal.items.filter((x) => x.kind === 'remedio').map((r) => r.nome || ''); } catch { /* ok */ }
  const c = entendeConsulta(q, t, { remedios: nomes });
  if (!c) return null;
  if (c.k === 'ajuda') return { tipo: 'texto', texto: AJUDA };
  if (c.k === 'time' || c.k === 'nome' || c.k === 'tema') return { tipo: 'texto', texto: respondeAjusteAtual(c, estado()) };
  if (c.k === 'agenda') return { tipo: 'texto', texto: respondeAgenda(c, itensAgenda(c.de, c.ate), { hoje: t, agora }) };
  if (c.k === 'proximo') return { tipo: 'texto', texto: respondeProximo(itensAgenda(t, addDays(t, 60)), { hoje: t, agora }) };
  if (c.k === 'atrasados') {
    const P = overdue().map((it) => ({ date: it.date, time: it.time || '', title: it.title || 'Lembrete', onde: 'pessoal' }));
    const T = (store.state?.events || []).filter((e) => meu(e) && e.status !== 'feito' && e.date && e.date >= addDays(t, -14) && (e.date < t || (e.date === t && e.time && (+e.time.slice(0, 2) * 60 + +e.time.slice(3, 5)) + 15 < agora))).map((e) => ({ date: e.date, time: e.time || '', title: e.title || 'Compromisso', onde: 'trabalho' }));
    const L = [...P, ...T];
    return { tipo: 'texto', texto: respondeAtrasados(L, { hoje: t }), ...(L.length ? { ir: 'atrasados' } : {}) };
  }
  if (c.k === 'remedios') {
    const { L, pilula } = await dadosRemedios(t);
    const r = respondeRemedios(c, L, { hoje: t, agora, pilula });
    if (r.marcar) return marcaDose(r.marcar, t, r.texto);
    if (r.marcarPilula) return marcaPilula(t, r.texto);
    return { tipo: 'texto', texto: r.texto, ...(r.ir ? { ir: r.ir } : {}) };
  }
  if (c.k === 'cinema') { const r = respondeCinema(c, await dadosCinema(t), { hoje: t, agora }); return { tipo: 'texto', texto: r.texto, ...(r.id ? { ir: 'lembrete', id: r.id, date: r.date } : {}) }; }
  if (c.k === 'ritmo') return { tipo: 'texto', texto: respondeRitmo(c, dadosRitmo(c.chave, t), { hoje: t }), ir: 'ritmo' };
  return null;
}

/* "tomei o remédio": marca a dose mais perto de agora (e "desfaz" desmarca) */
async function marcaDose({ id, h }, t, texto) {
  const C = await import('./remedios-calc.js');
  const r = personal.items.find((x) => x.id === id); if (!r) return { tipo: 'texto', texto: 'Não achei esse remédio agora. Tenta pela tela Meus remédios?', ir: 'remedios' };
  const antes = (r.hist || []).find((x) => x.d === t && x.h === h) || null;
  savePersonal(C.marca(r, t, h, 'tomei'));
  try { if (C.ehAnticoncepcional(r)) (await import('./ciclo.js')).marcaPilulaTomada(t, true); } catch { /* ok */ }
  try { (await import('./momento.js')).momento('remedio', { umaVezPorDia: true }); } catch { /* ok */ }
  return { tipo: 'feito', texto: `${texto}\nErrei? É só dizer “desfaz”.`, desfaz: { remedio: { id, d: t, h, antes: antes ? antes.s : null } } };
}
async function marcaPilula(t, texto) {
  const Ci = await import('./ciclo.js');
  Ci.marcaPilulaTomada(t, true);
  return { tipo: 'feito', texto: `${texto}\nErrei? É só dizer “desfaz”.`, desfaz: { pilula: t } };
}
/** desfaz o que o chat fez sozinho ("tomei o remédio") */
export async function desfazFeito(d) {
  if (!d) return false;
  if (d.remedio) {
    const C = await import('./remedios-calc.js'), { id, d: dia, h, antes } = d.remedio;
    const r = personal.items.find((x) => x.id === id); if (!r) return false;
    savePersonal(C.marca(r, dia, h, antes || null));
    try { if (C.ehAnticoncepcional(r) && antes !== 'tomei') (await import('./ciclo.js')).marcaPilulaTomada(dia, false); } catch { /* ok */ }
    return true;
  }
  if (d.pilula) { (await import('./ciclo.js')).marcaPilulaTomada(d.pilula, false); return true; }
  return false;
}

/* ---------- aplicar e desfazer os ajustes ---------- */
const clica = (acao, dados = {}) => { const b = document.createElement('button'); b.dataset.action = acao; for (const [k, v] of Object.entries(dados)) b.dataset[k] = v; b.hidden = true; document.body.appendChild(b); try { b.click(); } finally { b.remove(); } };
const redesenha = () => { try { window.__calRender && window.__calRender(); } catch { /* ok */ } };
async function salvaNp(np) {
  store.profile = { ...(store.profile || {}), notifPrefs: np };
  try { await saveProfileQuiet({ notifPrefs: np }); } catch { /* sobe quando a internet voltar */ }
  try { if (store.mode === 'cloud' && store.user) { const { api } = await import('./avisos.js'); await api('/prefs/notif', { np }); } } catch { /* ok */ }
}
async function salvaPerfil(dados) {
  store.profile = { ...(store.profile || {}), ...dados };
  try { await saveProfileQuiet(dados); } catch { /* ok */ }
}
/* o nome do perfil (conta própria: atualiza também o "eu" da agenda) */
async function salvaNome(dados) {
  store.profile = { ...(store.profile || {}), ...dados };
  try { if (store.solo) { const { saveMyProfile } = await import('./store.js'); await saveMyProfile(dados); return; } } catch { /* cai no salvamento simples */ }
  try { await saveProfileQuiet(dados); } catch { /* sobe quando a internet voltar */ }
}
async function sincTime() { try { const E = await import('./views/editar-perfil.js'); await E.sincTime(store.profile); } catch { /* ok */ } }
async function mascote(liga) {
  try { liga ? localStorage.removeItem('lembra.companheiroOff') : localStorage.setItem('lembra.companheiroOff', '1'); } catch { /* ok */ }
  try { const M = await import('./mascote.js'); liga ? M.start() : M.stop(); } catch { /* ok */ }
  redesenha();
}
/* o que um aviso muda: preferências do Pessoal (p), tipos do servidor (np) e perfil (perfil) */
function mudancaAviso(cat, liga) {
  const p = {}, np = {}, perfil = {};
  if (cat === 'agua') { p.water = liga; if (liga) { np.agua = true; if (!(Number(personal.prefs.waterEvery) > 0)) p.waterEvery = 180; } }
  else if (cat === 'fe') p.faith = liga;
  else if (cat === 'motivacao') np.motivacao = liga;
  else if (cat === 'humor') p.humorAviso = liga;
  else if (cat === 'comida') p.meals = liga;
  else if (cat === 'manha') p.morning = liga;
  else if (cat === 'noite') p.night = liga;
  else if (cat === 'ritmo') p.ritmo = liga;
  else if (cat === 'levar') p.levarAviso = liga;
  else if (cat === 'lembretes') p.reminders = liga;
  else if (cat === 'time') perfil.teamAvisos = liga && !!store.profile?.teamId;
  else if (SOFT.includes(cat)) np[cat] = liga;
  else if (cat === 'tudo') {
    Object.assign(p, { nudges: liga, water: liga, meals: liga, morning: liga, night: liga, humorAviso: liga, ritmo: liga, levarAviso: liga });
    if (!liga) p.faith = false; else if (store.profile?.faith) p.faith = true;
    for (const k of SOFT) np[k] = liga;
    if (store.profile?.teamId) perfil.teamAvisos = liga;
  }
  return { p, np, perfil };
}

/**
 * aplica o ajuste confirmado; devolve { antes, texto, ir? } — `antes` é o que o "desfazer" usa para voltar
 */
export async function aplica(aj) {
  const prefs = personal.prefs, prof = store.profile || {};
  const guarda = (P = [], F = []) => ({ p: Object.fromEntries(P.map((k) => [k, prefs[k]])), perfil: Object.fromEntries(F.map((k) => [k, prof[k]])), np: JSON.parse(JSON.stringify(npAgora())) });
  switch (aj.k) {
    case 'tema': { const antes = { tema: themePref() }; clica('theme', { v: aj.para }); return { antes }; }
    case 'nome': {
      if (aj.campo === 'name') { const antes = guarda([], ['name']); await salvaNome({ name: aj.para }); try { (await import('./friends.js')).publishCard(); } catch { /* ok */ } redesenha(); return { antes }; }
      const antes = guarda(['nickname'], ['nickname']);
      await salvaPerfil({ nickname: aj.para }); savePrefs({ nickname: aj.para }); redesenha();
      return { antes };
    }
    case 'time': {
      const antes = guarda([], ['teamId', 'teamOther', 'teamAvisos', 'semTime', 'teamCamps']);
      const dados = aj.para ? { teamId: aj.para, teamOther: '', teamAvisos: true, semTime: false } : { teamId: '', teamOther: '', teamAvisos: false, semTime: true, teamCamps: [] };
      await salvaPerfil(dados);
      try { localStorage.setItem(`lembra.semTime.${store.user?.uid || 'local'}`, aj.para ? '0' : '1'); } catch { /* ok */ }
      await sincTime(); try { (await import('./friends.js')).publishCard(); } catch { /* ok */ } redesenha();
      let grito = ''; if (aj.para) try { grito = (await import('../functions/torcidas.js')).gritoDe(aj.para, todayKey()); } catch { /* ok */ }
      return { antes, ...(grito ? { extra: grito } : {}) };
    }
    case 'local': { const K = 'lembra.' + aj.chave; let v = null; try { v = localStorage.getItem(K); localStorage.setItem(K, aj.liga ? '1' : '0'); } catch { /* ok */ } redesenha(); return { antes: { local: v } }; }
    case 'mascote': { const antes = { mascote: mascoteOn() }; await mascote(aj.liga); return { antes }; }
    case 'ia': {
      const antes = { ia: (() => { try { return iaStatus(); } catch { return null; } })() };
      const m = await import('./ia-consent.js');
      if (aj.liga) { try { localStorage.removeItem('lembra.iaConsent'); } catch { /* ok */ } if (store.profile) store.profile.iaConsent = undefined; const ok = await m.pedeIa({ motivo: 'conversar com você no chat, arrumar títulos e escrever mensagens' }); redesenha(); return { antes, texto: ok ? 'IA ativada ✓' : 'Tudo bem: a IA continua desativada.' }; }
      await m.setIa(false); redesenha(); return { antes };
    }
    case 'freq': {
      const antes = guarda(['freq']);
      savePrefs({ freq: aj.para });
      await salvaNp({ ...npAgora(), v: 1, freq: aj.para === 'calma' ? 'pouco' : aj.para === 'alta' ? 'muito' : 'normal' });
      return { antes };
    }
    case 'agua': {
      const antes = guarda(['water', 'waterEvery']);
      savePrefs({ water: true, waterEvery: aj.cada });
      if (!catOn('agua')) await salvaNp({ ...npAgora(), v: 1, cats: { ...npAgora().cats, agua: true } });
      redesenha(); return { antes };
    }
    case 'aviso': {
      const { p, np, perfil } = mudancaAviso(aj.cat, aj.liga);
      const antes = guarda(Object.keys(p), Object.keys(perfil));
      if (Object.keys(p).length) savePrefs(p);
      if (Object.keys(np).length) await salvaNp({ ...npAgora(), v: 1, cats: { ...npAgora().cats, ...np } });
      if (Object.keys(perfil).length) { await salvaPerfil(perfil); if ('teamAvisos' in perfil) await sincTime(); }
      redesenha();
      // ligou e o celular ainda não deixa: o botão de ativar aparece na resposta
      let ir = ''; try { const push = await import('./avisos.js'); if (aj.liga && push.permission() !== 'granted' && push.permission() !== 'unsupported') ir = 'notificar'; } catch { /* ok */ }
      return { antes, ...(ir ? { ir } : {}) };
    }
    default: return { antes: null };
  }
}

/** volta o ajuste como estava antes */
export async function desfazAjuste(aj, antes) {
  if (!antes) return false;
  switch (aj.k) {
    case 'tema': clica('theme', { v: antes.tema || 'auto' }); return true;
    case 'local': try { const K = 'lembra.' + aj.chave; if (antes.local == null) localStorage.removeItem(K); else localStorage.setItem(K, antes.local); } catch { /* ok */ } redesenha(); return true;
    case 'mascote': await mascote(antes.mascote !== false); return true;
    case 'ia': { const m = await import('./ia-consent.js'); if (antes.ia === true) await m.setIa(true); else if (antes.ia === false) await m.setIa(false); else { try { localStorage.removeItem('lembra.iaConsent'); } catch { /* ok */ } } redesenha(); return true; }
    default: {
      if (antes.p && Object.keys(antes.p).length) savePrefs(antes.p);
      if (antes.np) await salvaNp(antes.np);
      if (antes.perfil && Object.keys(antes.perfil).length) {
        if (aj.k === 'nome' && aj.campo === 'name') await salvaNome(antes.perfil);
        else await salvaPerfil(antes.perfil);
        if (aj.k === 'time' || 'teamAvisos' in antes.perfil) { try { localStorage.setItem(`lembra.semTime.${store.user?.uid || 'local'}`, antes.perfil.teamId ? '0' : '1'); } catch { /* ok */ } await sincTime(); }
      }
      redesenha();
      return true;
    }
  }
}

/** humor contado no chat: guarda como o "Como você tá?" de hoje e devolve a resposta (com o CVV quando faz sentido) */
export async function registraHumorChat(k) {
  const H = await import('./humor-ui.js');
  const r = H.registraHumor(k);
  redesenha();
  return r;
}

/** um atalho a mais no chat, do que a pessoa tem (remédio, cinema chegando) */
export function sugestao() {
  const t = todayKey();
  try {
    if (personal.items.some((x) => x.kind === 'remedio')) return { label: 'Tomei o remédio?', q: 'Tomei o remédio hoje?' };
    if (personal.events.some((it) => (it.ingresso || it.ficha?.tipo === 'cinema') && it.date >= t)) return { label: 'Meu cinema', q: 'Quando é o meu cinema?' };
  } catch { /* ok */ }
  return { label: 'O que você faz?', q: 'O que você sabe fazer?' };
}

/** o cartão de um ajuste com o estado de agora (usado quando a pessoa escolhe uma das opções) */
export const cartao = (aj) => textoAjuste(aj, estado());
