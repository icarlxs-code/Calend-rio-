/* Camada de dados: local (neste aparelho) ou nuvem (Firebase) */
import { CONFIG } from '../config.js';
import { todayKey, addDays, uid, randomToken, debounce, toMin, nowMin } from './utils.js';
import { buildClientPayload } from './share.js';
import { sanitizeItem } from './sanitize.js';
import { marca, desmarca, novoLote, separa, conteudo, vencido } from './lixeira-core.js';

import * as cofre from './cofre.js';

export const LS_DATA = 'pauta.data.v1';
const LS_ME = 'pauta.me';
const COLS = ['companies', 'events', 'notes', 'settings'];

const listeners = new Set();
let backend = null;

const readLocal = () => {
  try {
    return JSON.parse(cofre.leSync(LS_DATA) || 'null');
  } catch {
    return null;
  }
};

export const store = {
  state: { companies: [], events: [], notes: [], settings: [] },
  trash: [], // { col, item }: apagados pela pessoa nas últimas 24 h, com o conteúdo inteiro
  hooks: { eventChange: null, activity: null },
  mode: 'local',
  me: null,
  demo: false,
  user: null,

  on(fn) {
    listeners.add(fn);
    return () => listeners.delete(fn);
  },
  emit() {
    listeners.forEach((fn) => fn());
  },

  /* ---------- leitura ---------- */
  team: CONFIG.team,
  workspace: 'main', // 'main' = Henrique + Matheus; contas novas = espaço próprio
  member(id) { return store.team.find((m) => m.id === id); },
  get solo() { return this.workspace !== 'main'; },
  company(id) {
    return this.state.companies.find((c) => c.id === id);
  },
  event(id) {
    return this.state.events.find((e) => e.id === id);
  },
  companiesSorted() {
    return [...this.state.companies].sort((a, b) => a.name.localeCompare(b.name, 'pt-BR'));
  },
  eventsOn(date, { person = 'all', companyId = null } = {}) {
    return this.state.events
      .filter((e) => e.date === date)
      .filter((e) => person === 'all' || (e.assignees || []).includes(person))
      .filter((e) => !companyId || e.companyId === companyId)
      .sort((a, b) => (toMin(a.time) ?? -1) - (toMin(b.time) ?? -1));
  },
  eventsBetween(from, to, filter = {}) {
    return this.state.events
      .filter((e) => e.date >= from && e.date <= to)
      .filter((e) => !filter.person || filter.person === 'all' || (e.assignees || []).includes(filter.person))
      .filter((e) => !filter.companyId || e.companyId === filter.companyId)
      .sort((a, b) => (a.date + (a.time || '')).localeCompare(b.date + (b.time || '')));
  },
  notesOn(date) {
    return this.state.notes.filter((n) => n.date === date).sort((a, b) => a.createdAt - b.createdAt);
  },

  /* ---------- escrita ---------- */
  /* Quem cadastrou é o dono: só ele altera ou apaga. O outro só vê. */
  ownerOf(col, item) {
    if (!item) return null;
    if (col === 'notes') return item.author || item.createdBy || null;
    if (col === 'events') return item.createdBy || (item.assignees || [])[0] || null;
    if (col === 'companies') return item.createdBy || null;
    return null;
  },
  canEdit(col, item) {
    if (this.mode !== 'cloud' || !['events', 'notes', 'companies'].includes(col)) return true;
    // na SUA própria agenda tudo é seu (itens antigos podem ter o código de conta de antes da separação das contas)
    if (this.solo && !this.shared && this.user && this.workspace === this.user.uid) return true;
    const owner = this.ownerOf(col, item);
    return !owner || owner === this.me;
  },
  /* Quem é responsável por um compromisso pode marcar como feito (mesmo sem ter cadastrado).
     Só o status muda: título, dia, hora e o resto continuam sendo de quem cadastrou. */
  canComplete(item) {
    return this.canEdit('events', item) || (!!this.me && (item?.assignees || []).includes(this.me));
  },
  _denied(col, item) {
    const owner = this.member(this.ownerOf(col, item))?.name || 'o parceiro';
    if (this.onDenied) this.onDenied(`Só ${owner} pode alterar isso (foi ${owner === 'o parceiro' ? 'ele' : owner} quem cadastrou).`);
  },

  /* Portão do plano: conta própria sem plano ativo não grava nada (o app define store.gate) */
  gate: null,
  _locked(col) { return !!(this.gate && !this.gate(col)); },

  async upsert(col, item) {
    if (this._locked(col)) return item;
    const existing = this.state[col]?.find((x) => x.id === item.id);
    // plano grátis (2027): mesmo limite de lembretes ativos do Pessoal; só barra criar ou reabrir
    if (col === 'events' && this.hooks.limiteEv && !this.hooks.limiteEv(item, existing)) return existing || null;
    if (existing && !this.canEdit(col, existing)) {
      // responsável marcando como feito/pendente: só o status pode mudar
      const SKIP = new Set(['status', 'doneAt', 'doneBy', 'updatedAt', 'updatedBy']);
      const onlyStatus = col === 'events' && this.canComplete(existing)
        && [...new Set([...Object.keys(existing), ...Object.keys(item)])].every((k) => SKIP.has(k) || JSON.stringify(existing[k] ?? null) === JSON.stringify(item[k] ?? null));
      if (!onlyStatus) {
        this._denied(col, existing);
        return existing;
      }
    }
    const before = col === 'events' ? this.state.events.find((x) => x.id === item.id) : null;
    const prev = before ? { ...before } : null;
    item.updatedAt = Date.now();
    if (this.me) item.updatedBy = this.me;
    if (!item.createdAt) item.createdAt = item.updatedAt;
    if (!item.createdBy && this.me) item.createdBy = this.me;
    // quando foi concluído e por quem (placar da equipe e conquistas: "no horário" ou "atrasado")
    if (col === 'events') {
      if (item.status === 'feito' && prev?.status !== 'feito') { item.doneAt = item.updatedAt; if (this.me) item.doneBy = this.me; }
      else if (item.status !== 'feito') { item.doneAt = null; item.doneBy = null; }
    }
    applyLocal(col, item);
    persist(() => backend.write(col, item));
    touch(col, item);
    this.emit();
    if (col === 'events' && this.hooks.eventChange) this.hooks.eventChange(prev, { ...item });
    if (col === 'events' && this.hooks.game) try { this.hooks.game(prev, { ...item }); } catch (e) { console.warn('conquistas', e); }
    if (col === 'notes' && !existing && this.hooks.note) try { this.hooks.note({ ...item }); } catch (e) { console.warn('conquistas', e); }
    return item;
  },
  async upsertMany(col, items, { activity = null } = {}) {
    if (this._locked(col)) return;
    if (col === 'events' && this.hooks.limiteEv) { let lista = this.state.events.slice(); items = items.filter((it) => { const ok = this.hooks.limiteEv(it, lista.find((x) => x.id === it.id), lista); if (ok) lista = [...lista.filter((x) => x.id !== it.id), it]; return ok; }); if (!items.length) return; }
    items = items.filter((it) => {
      const existing = this.state[col]?.find((x) => x.id === it.id);
      return !existing || this.canEdit(col, existing);
    });
    if (!items.length) return;
    const now = Date.now();
    items.forEach((it) => {
      it.updatedAt = now;
      it.bulkAt = now; // gravação em lote: o servidor não manda uma notificação por item
      if (this.me) it.updatedBy = this.me;
      if (!it.createdAt) it.createdAt = now;
      if (!it.createdBy && this.me) it.createdBy = this.me;
      applyLocal(col, it);
    });
    persist(() => backend.writeMany(items.map((it) => ({ col, item: it }))));
    items.forEach((it) => touch(col, it));
    if (activity) logActivity(activity);
    this.emit();
  },
  /* Apagar = lixeira de 24 h (o conteúdo fica inteiro). Devolve o código do lote, usado no Desfazer. */
  async remove(col, id, opts = {}) {
    return this.removeMany(col, [id], opts);
  },
  async removeMany(col, ids, opts = {}) {
    if (this._locked(col)) return null;
    const blocked = this.state[col].filter((x) => ids.includes(x.id) && !this.canEdit(col, x));
    if (blocked.length) {
      this._denied(col, blocked[0]);
      ids = ids.filter((id) => !blocked.some((b) => b.id === id));
    }
    const olds = this.state[col].filter((x) => ids.includes(x.id));
    if (!olds.length) return null;
    return this._lixo(col, olds, opts);
  },
  _lixo(col, olds, { via = olds.length > 1 ? 'lote' : 'manual', lote = novoLote(), agora = Date.now(), quieto = false } = {}) {
    const m = marca({ por: this.user?.uid || this.me || '', via, lote, agora }), ids = new Set(olds.map((x) => x.id));
    if (col === 'events' && !quieto) logActivity({ kind: 'deleted', events: olds.slice(0, 20).map(compactEvent), count: olds.length });
    this.state[col] = this.state[col].filter((x) => !ids.has(x.id));
    this.trash = [...this.trash.filter((t) => !(t.col === col && ids.has(t.item.id))), ...olds.map((item) => ({ col, item: { ...item, ...m } }))];
    persist(() => backend.mark(col, [...ids], m));
    for (const old of olds) { if (col === 'companies' && old.shareToken && backend.unpublish) persist(() => backend.unpublish(old.shareToken)); touch(col, old); }
    this.emit();
    return lote;
  },
  /* volta da lixeira, idêntico. Só quem apagou ou quem é dono (ou qualquer um com acesso, se não há dono). */
  async restore(col, ids) {
    if (this._locked(col)) return 0;
    const L = this.trash.filter((t) => t.col === col && ids.includes(t.item.id) && !vencido(t.item) && (this.canEdit(col, t.item) || t.item.deletedBy === (this.user?.uid || this.me)));
    if (!L.length) return 0;
    const ok = new Set(L.map((t) => t.item.id));
    this.trash = this.trash.filter((t) => !(t.col === col && ok.has(t.item.id)));
    L.forEach((t) => { const o = conteudo(t.item), x = sanitizeItem(col, o); if (!x) return; for (const k of Object.keys(x)) if (!(k in o)) delete x[k]; applyLocal(col, x); }); // volta como era, sem campos a mais
    persist(() => backend.mark(col, [...ok], desmarca()));
    L.forEach((t) => touch(col, t.item));
    if (col === 'events') logActivity({ kind: 'restored', count: L.length, events: L.slice(0, 20).map((t) => compactEvent(t.item)) });
    this.emit();
    return L.length;
  },

  /* Assistente (Claude) — só com a nuvem ligada */
  async idToken() {
    return this.mode === 'cloud' && backend.idToken ? backend.idToken() : null;
  },
  async askAssistant(question, history = []) {
    if (this.hooks.ask) return this.hooks.ask(question, history);
    if (this.mode !== 'cloud' || !backend.ask) {
      const e = new Error('O assistente precisa da sincronização na nuvem.');
      e.code = 'local';
      throw e;
    }
    return backend.ask(question, history);
  },

  /* Acesso direto à nuvem (aparelhos para notificação, testes, chave pública) */
  writeRaw(col, item) {
    if (this.mode !== 'cloud') return false;
    persist(() => backend.write(col, item));
    return true;
  },
  async readDoc(path) {
    if (this.mode !== 'cloud' || !backend.getDoc) return null;
    try {
      return await backend.getDoc(path);
    } catch {
      return null;
    }
  },

  setMe(id) {
    this.me = id;
    localStorage.setItem(LS_ME, id);
    this.emit();
  },

  /* ---------- empresa / link do cliente ---------- */
  async ensureShareToken(company) {
    if (!company.shareToken) {
      company.shareToken = randomToken();
      await this.upsert('companies', company);
    }
    return company.shareToken;
  },
  async regenerateShareToken(company) {
    const old = company.shareToken;
    company.shareToken = randomToken();
    await this.upsert('companies', company);
    if (old && backend.unpublish) persist(() => backend.unpublish(old));
    await this.publishCompany(company.id);
  },
  async publishCompany(companyId) {
    if (this.mode !== 'cloud') return;
    const c = this.company(companyId);
    if (!c || !c.shareToken) return;
    persist(() => backend.publish(c.shareToken, { ...buildClientPayload(c, this.state.events), ownerUid: this.user?.uid || null }));
  },

  /* ---------- backup ---------- */
  exportData() {
    return JSON.stringify({ app: 'pauta', version: 1, exportedAt: new Date().toISOString(), ...this.state }, null, 2);
  },
  async importData(json, { replace = false } = {}) {
    const data = typeof json === 'string' ? JSON.parse(json) : json;
    if (!data || !Array.isArray(data.events) || !Array.isArray(data.companies)) throw new Error('Arquivo inválido');
    const lote = replace ? await this.clearAll() : null; // "Substituir tudo" = o atual vai para a lixeira e o backup entra
    for (const col of COLS) {
      const items = (data[col] || []).filter((x) => x && typeof x.id === 'string').map((x) => sanitizeItem(col, x)).filter(Boolean);
      const stamp = Date.now();
      items.forEach((it) => (it.updatedAt = it.bulkAt = stamp));
      if (items.length) {
        items.forEach((it) => applyLocal(col, it));
        persist(() => backend.writeMany(items.map((item) => ({ col, item }))));
      }
    }
    this.demo = false;
    saveLocalFlags();
    logActivity({ kind: 'import', count: (data.events || []).length });
    this.state.companies.forEach((c) => c.shareToken && pendingPublish.add(c.id));
    flushPublish();
    this.emit();
    return lote;
  },
  async clearAll({ lote = novoLote() } = {}) {
    let n = 0;
    for (const col of COLS) { const L = this.state[col].filter((x) => this.canEdit(col, x)); if (L.length) { this._lixo(col, L, { via: 'tudo', lote, quieto: true }); n += L.length; } }
    this.demo = false;
    saveLocalFlags();
    this.emit();
    return n ? lote : null;
  },
  async clearDemo() {
    await this.clearAll();
  },
};

/* Grava sem travar a tela: na nuvem, a gravação só "termina" quando o servidor
   confirma; sem internet isso pode demorar. O Firestore guarda localmente e envia depois. */
function persist(fn) {
  try {
    const p = fn();
    if (p && p.catch) p.catch((err) => {
      console.error('Falha ao salvar', err);
      store.onError && store.onError(err);
    });
  } catch (err) {
    console.error('Falha ao salvar', err);
    store.onError && store.onError(err);
  }
}

/* Registro de atividade: o servidor usa para avisar o parceiro (ex.: "Matheus removeu…") */
const compactEvent = (e) => ({ id: e.id, type: e.type, companyId: e.companyId || '', date: e.date, time: e.time || '', title: e.title || '', assignees: e.assignees || [] });
function logActivity(a) {
  if (store.mode !== 'cloud' || !backend.write) return;
  const item = { id: uid('a_'), by: store.me || '', at: Date.now(), ...a };
  // com o servidor gratuito ligado, o próprio app avisa o parceiro na hora
  if (store.hooks.activity) store.hooks.activity(item);
  else persist(() => backend.write('activity', item));
}

/* aplica no estado em memória */
function applyLocal(col, item) {
  const arr = store.state[col];
  const i = arr.findIndex((x) => x.id === item.id);
  if (i >= 0) arr[i] = { ...item };
  else arr.push({ ...item });
}

/* ---------- publicação automática do link do cliente (nuvem) ---------- */
const pendingPublish = new Set();
const flushPublish = debounce(async () => {
  const ids = [...pendingPublish];
  pendingPublish.clear();
  for (const id of ids) {
    try {
      await store.publishCompany(id);
    } catch (e) {
      console.warn('Falha ao publicar link do cliente', e);
    }
  }
}, 1200);

function touch(col, item) {
  if (store.mode !== 'cloud') return;
  const cid = col === 'events' ? item.companyId : col === 'companies' ? item.id : null;
  const c = cid && store.company(cid);
  if (c && c.shareToken) {
    pendingPublish.add(cid);
    flushPublish();
  }
}

/* ---------- backend local ---------- */
function saveLocal() {
  // o cofre grava em dois lugares e guarda versões anteriores; só estoura se os DOIS falharem
  cofre.guarda(LS_DATA, JSON.stringify({ ...store.state, trash: store.trash, demo: store.demo })).catch((err) => {
    store.onError && store.onError(err);
    console.error('cofre: nada foi salvo', err);
  });
}
function saveLocalFlags() {
  if (store.mode === 'local') saveLocal();
}
const localBackend = {
  async write() { saveLocal(); },
  async writeMany() { saveLocal(); },
  async mark() { saveLocal(); },
};

export async function initLocal() {
  store.mode = 'local';
  backend = localBackend;
  store.me = localStorage.getItem(LS_ME);
  const saved = readLocal();
  if (saved && !saved.demo) {
    COLS.forEach((c) => (store.state[c] = (Array.isArray(saved[c]) ? saved[c] : []).map((x) => sanitizeItem(c, x)).filter(Boolean)));
    store.trash = (Array.isArray(saved.trash) ? saved.trash : []).filter((t) => t && COLS.includes(t.col) && t.item && typeof t.item.id === 'string' && !vencido(t.item)); // passadas as 24 h, sai de vez
    store.demo = false;
  } else {
    // Começa zerado. Se o celular ainda tinha os exemplos antigos, eles são removidos.
    COLS.forEach((c) => (store.state[c] = []));
    store.demo = false;
    saveLocal();
  }
  store.ready = true;
}

/* ---------- backend nuvem ---------- */
/* o último perfil fica no aparelho: nome, foto e ficha aparecem mesmo sem internet (sai junto com a conta) */
function guardaPerfil() { const u = store.user; if (!u || !Object.keys(store.profile || {}).length) return; try { const { cpf, ...p } = store.profile; localStorage.setItem(`lembra.perfil.${u.uid}`, JSON.stringify(p)); } catch { /* cheio: tudo bem */ } }
export async function initCloud(cloud, user) {
  store.mode = 'cloud';
  store.user = user;
  // fundadores (a antiga dupla Henrique + Matheus): agora são contas próprias, como todo mundo
  const founder = CONFIG.team.find((t) => t.email && t.email.toLowerCase() === (user.email || '').toLowerCase());
  backend = cloud;
  store.backendApi = cloud;
  // ficha da pessoa (profissão, rotina, dificuldades…): todas as contas têm
  let prof = null, profOk = false;
  const KP = `lembra.perfil.${user.uid}`, guardado = (() => { try { return JSON.parse(localStorage.getItem(KP) || 'null'); } catch { return null; } })();
  const busca = cloud.getProfile(user.uid);
  // já tem perfil neste aparelho: abre na hora com ele e atualiza quando a nuvem responder
  try { prof = await Promise.race([busca, new Promise((r) => setTimeout(() => r(undefined), guardado ? 200 : 6000))]); profOk = prof !== undefined; } catch { prof = undefined; }
  if (!profOk) { busca.then((p) => { if (p && store.user?.uid === user.uid) { store.profile = { ...store.profile, ...p }; guardaPerfil(); refreshMe(); store.emit(); } }).catch(() => {}); }
  store.profile = (profOk ? prof : guardado) || {};
  guardaPerfil();
  if (profOk && store.profile.cpf && cloud.tiraCampo) { const c = store.profile.cpf; import('./avisos.js').then((a) => a.api('/billing/cpf', { ws: '', cpf: c })).then(() => cloud.tiraCampo(user.uid, 'cpf')).then(() => { delete store.profile.cpf; }).catch(() => {}); } // o CPF não fica mais aberto na conta
  // fundadores já usavam o app antes da ficha existir: nunca são tratados como conta nova
  if (founder && profOk && !store.profile.onboardedAt) {
    const at = Date.parse(user.metadata?.creationTime || '') || Date.now();
    store.profile = { ...store.profile, onboardedAt: at, consentAt: store.profile.consentAt || at, termsVersion: store.profile.termsVersion || CONFIG.termsVersion || '1.0' };
    try { await cloud.saveProfile(user.uid, { onboardedAt: store.profile.onboardedAt, consentAt: store.profile.consentAt, termsVersion: store.profile.termsVersion }); } catch (e) { console.warn('ficha do fundador', e); }
  }
  // fundador sem nome salvo (a dupla nunca preencheu): usa o nome dele, nunca o começo do e-mail
  if (founder && profOk && !store.profile.name && !store.profile.nickname && founder.name) {
    store.profile = { ...store.profile, name: founder.name };
    cloud.saveProfile(user.uid, { name: founder.name }).catch((e) => console.warn('nome do fundador', e));
  }
  {
    // conta própria: espaço só dela, começa vazio
    store.workspace = user.uid;
    cloud.setWorkspace(user.uid);
    store.team = [soloMember(user, store.profile)];
    store.me = store.team[0].id;
    store.shared = null;
    // escolheu abrir a agenda compartilhada de alguém (convite): confere se ainda faz parte e se está ativa
    let choice = null;
    try { choice = localStorage.getItem(`lembra.ws.${user.uid}`); } catch { choice = null; }
    if (choice && choice !== user.uid && cloud.getTeam) {
      let t = null;
      const tGuardada = (() => { try { return localStorage.getItem(`lembra.equipe.${choice}`); } catch { return null; } })();
      try { t = await Promise.race([cloud.getTeam(choice), new Promise((r) => setTimeout(() => r(undefined), tGuardada ? 400 : 6000))]); } catch { t = undefined; }
      if (t === undefined) { try { t = JSON.parse(localStorage.getItem(`lembra.equipe.${choice}`) || 'null') || undefined; } catch { t = undefined; } } // sem rede: a equipe guardada
      else if (t) try { localStorage.setItem(`lembra.equipe.${choice}`, JSON.stringify(t)); } catch { /* ok */ }
      if (t && t.active && (t.members || []).includes(user.uid)) {
        const { teamPeople } = await import('./equipe.js');
        store.workspace = choice;
        cloud.setWorkspace(choice);
        store.shared = { owner: choice, ownerName: t.ownerName || 'Equipe' };
        store.team = teamPeople(t, choice, store.team[0]);
        // nome e foto que a pessoa escolheu aparecem para o dono (atualiza se ela mudou)
        const mine = store.team.find((x) => x.uid === user.uid) || {}, cur = t.names?.[user.uid] || {};
        const nmNow = soloMember(user, store.profile).name;
        if (cloud.setMyTeamCard && (cur.name !== nmNow || (store.profile.photo && !cur.photo))) import('./equipe.js').then(async (q) => cloud.setMyTeamCard(choice, user.uid, { name: nmNow, color: mine.color, ...(cur.photo ? {} : await q.smallPhoto(store.profile.photo)) })).catch((e) => console.warn('cartão na equipe', e));
      } else {
        if (t !== undefined) try { localStorage.removeItem(`lembra.ws.${user.uid}`); } catch { /* ok */ } // sem rede não dá para saber: a escolha fica
        store.sharedLost = t === undefined ? null : t && !t.active ? (t.ownerName || 'Equipe') : choice ? 'removido' : null;
      }
    }
  }
  // 1ª vez depois da separação: a agenda que era da dupla vem para o espaço próprio (uma vez só)
  const splitLocal = (() => { try { return localStorage.getItem(`lembra.split.${user.uid}`); } catch { return null; } })();
  if (founder && profOk && store.workspace === user.uid && ((!store.profile.splitDone && !splitLocal) || store.profile.splitCounts?.events === 0)) {
    try { await splitDupla(cloud, user, founder); } catch (e) { console.warn('separação da dupla: tenta de novo na próxima abertura', e); }
  }
  store.ready = false;
  if (cloud.esvaziaFila) import('./rede.js').then((r) => { r.aoVoltarRede(() => cloud.esvaziaFila().catch(() => {})); setTimeout(() => cloud.esvaziaFila().catch(() => {}), 4000); }).catch(() => {});
  await cloud.subscribe(COLS, (col, items) => {
    const { ok, lixo } = separa(items);
    store.state[col] = ok.map((x) => sanitizeItem(col, x)).filter(Boolean);
    store.trash = [...store.trash.filter((t) => t.col !== col), ...lixo.map((item) => ({ col, item }))];
    store.emit();
  }, (err) => store.onError && store.onError(err));
  store.ready = true;
  if (cloud.purga) setTimeout(() => cloud.purga(store.workspace === user.uid ? COLS : []).catch((e) => console.warn('lixeira', e)), 20e3); // só o que é da própria pessoa e já passou de 24 h
  if (founder && store.workspace === user.uid) setTimeout(() => repairFounder(cloud, user, founder).catch((e) => console.warn("fotos do fundador", e)), 5000);
}

const toDataUrl = async (url) => {
  const blob = await (await fetch(url, { cache: 'no-cache' })).blob();
  return new Promise((ok, no) => { const r = new FileReader(); r.onload = () => ok(r.result); r.onerror = no; r.readAsDataURL(blob); });
};
/* A antiga dupla (os donos do Lembra): a foto de perfil vinha do config da dupla e as logos estavam na agenda antiga.
   Traz de volta o que estiver faltando (nunca troca o que a pessoa já colocou). */
async function repairFounder(cloud, user, founder) {
  if (!store.profile?.photo && founder.photo) {
    try {
      const photo = await toDataUrl(founder.photo);
      store.profile = { ...(store.profile || {}), photo };
      await cloud.saveProfile(user.uid, { photo });
      refreshMe(); store.emit();
    } catch (e) { console.warn('foto do fundador', e); }
  }
  const noLogo = store.state.companies.filter((c) => !c.logo);
  if (!noLogo.length) return;
  let root = [];
  try { root = await cloud.readRoot('companies'); } catch { root = []; }
  const norm = (x) => String(x || '').trim().toLowerCase();
  const { SEED_COMPANIES } = await import('./seed-companies.js');
  for (const c of noLogo) {
    let logo = (root.find((r) => r.id === c.id && r.logo) || root.find((r) => r.logo && norm(r.name) === norm(c.name)) || {}).logo || null;
    if (!logo) {
      const sd = SEED_COMPANIES.find((x) => x.id === c.id || norm(x.name) === norm(c.name));
      const file = sd ? sd.logoFile : /matheus/i.test(c.name) ? 'matheus.jpg' : /euvarej[aã]o/i.test((c.instagram || '') + c.name) ? 'henrique.jpg' : null;
      if (file) { try { logo = await toDataUrl(`media/logos/${file}`); } catch { logo = null; } }
    }
    if (logo) store.writeRaw('companies', { ...c, logo, updatedAt: Date.now() });
  }
}

/* Separação da antiga dupla: copia da raiz para ws/{uid} (nada é apagado da raiz).
   Quem é o dono do app leva a agenda inteira; o sócio leva o que era dele (responsável ou criado por ele).
   Os ids "henrique"/"matheus" viram o id da conta própria. */
async function splitDupla(cloud, user, founder) {
  const fid = founder.id, nid = 'u' + user.uid.replace(/[^A-Za-z0-9]/g, '').slice(0, 24);
  const owner = (user.email || '').toLowerCase() === (CONFIG.adminEmail || '').toLowerCase();
  const others = CONFIG.team.map((t) => t.id).filter((x) => x !== fid);
  const [events, companies, notes, settings] = await Promise.all(['events', 'companies', 'notes', 'settings'].map((c) => cloud.readRoot(c)));
  const mine = (e) => owner || (e.assignees || []).includes(fid) || e.createdBy === fid;
  const evs = events.filter(mine).map((e) => {
    const as = (e.assignees || []).map((a) => (a === fid ? nid : a)).filter((a) => !others.includes(a));
    return { ...e, assignees: as.length ? as : [nid], createdBy: nid, ...(e.updatedBy ? { updatedBy: e.updatedBy === fid ? nid : nid } : {}), ...(e.doneBy ? { doneBy: e.doneBy === fid ? nid : e.doneBy } : {}) };
  });
  const usedCo = new Set(evs.map((e) => e.companyId).filter(Boolean));
  const cos = companies.filter((c) => owner || usedCo.has(c.id));
  const nts = notes.filter((n) => owner || n.author === fid).map((n) => ({ ...n, author: n.author === fid ? nid : n.author }));
  const sts = settings.map((x) => (x.id === `persona-${fid}` ? { ...x, id: `persona-${nid}` } : x)).filter((x) => !String(x.id).startsWith('persona-') || x.id === `persona-${nid}`);
  if (!sts.some((x) => x.id === 'workprofile')) sts.push({ id: 'workprofile', arch: 'marketing', profession: '' });
  for (const [name, items] of [['companies', cos], ['events', evs], ['notes', nts], ['settings', sts]]) if (items.length) await cloud.copyToWs(user.uid, name, items);
  try { localStorage.setItem(`lembra.split.${user.uid}`, String(Date.now())); } catch { /* ok */ }
  store.profile = { ...(store.profile || {}), splitDone: Date.now(), splitCounts: { events: evs.length, companies: cos.length, notes: nts.length } };
  await cloud.saveProfile(user.uid, store.profile);
}

/* Pessoa de uma conta própria (nome e foto do perfil) */
export function soloMember(user, prof = {}) {
  const name = (prof.nickname || prof.name || user.displayName || (user.email || 'Você').split('@')[0]).trim().slice(0, 40);
  return { id: 'u' + user.uid.replace(/[^A-Za-z0-9]/g, '').slice(0, 24), name: name.charAt(0).toUpperCase() + name.slice(1), email: (user.email || '').toLowerCase(), color: prof.color || '#FF6B1A', photo: prof.photo || null };
}
/* Salva a ficha/perfil da conta (qualquer conta: users/{uid}) */
/* atualiza só a MINHA linha na equipe (na agenda compartilhada os colegas continuam na lista) */
function refreshMe() {
  if (!store.solo || !store.user) return;
  const me = soloMember(store.user, store.profile);
  const i = store.team.findIndex((m) => m.id === me.id);
  store.team = i < 0 ? (store.team.length > 1 ? [me, ...store.team] : [me]) : store.team.map((m) => (m.id === me.id ? { ...m, ...me, uid: m.uid, owner: m.owner, level: m.level } : m));
}
export async function saveUserProfile(data) {
  if (!store.user || !backend || !backend.saveProfile) throw new Error('sem nuvem');
  store.profile = { ...(store.profile || {}), ...data };
  refreshMe();
  store.emit();
  await backend.saveProfile(store.user.uid, data);
}
/* Grava na conta sem redesenhar a tela (conquistas, salvas a cada poucos segundos) */
export async function saveProfileQuiet(data) {
  if (!store.user || !backend || !backend.saveProfile) return;
  store.profile = { ...(store.profile || {}), ...data };
  await backend.saveProfile(store.user.uid, data);
}
/* Salva nome/foto/cor do perfil (contas próprias) */
export async function saveMyProfile(data) {
  if (!store.solo || !store.user || !backend.saveProfile) return;
  store.profile = { ...(store.profile || {}), ...data };
  refreshMe();
  store.emit();
  await backend.saveProfile(store.user.uid, store.profile);
}

/* ---------- dados de exemplo ---------- */
function seedDemo() {
  const t = todayKey();
  const d = (n) => addDays(t, n);
  const now = Date.now();
  const companies = [
    { id: 'c_puravida', name: 'Pura Vida', color: '#16A34A', instagram: 'puravida', address: 'Rua das Palmeiras, 120 – Centro', contact: '', notes: 'Não postar preços no feed.' },
    { id: 'c_aroma', name: 'Café Aroma', color: '#CA8A04', instagram: 'cafearoma', address: 'Av. Brasil, 845', contact: '', notes: '' },
    { id: 'c_studiofit', name: 'Studio Fit', color: '#E8590C', instagram: 'studiofit', address: 'Rua Goiás, 33 – sala 2', contact: '', notes: '' },
    { id: 'c_bella', name: 'Bella Estética', color: '#DB2777', instagram: 'bellaestetica', address: 'Rua XV de Novembro, 410', contact: '', notes: '' },
  ].map((c) => ({ ...c, logo: null, shareToken: null, createdAt: now, updatedAt: now }));

  // Captação de exemplo no dia 22 (ou daqui a 3 dias)
  const day22 = (() => {
    const base = t.slice(0, 8) + '22';
    return base > t ? base : d(3);
  })();

  const H = ['henrique'], M = ['matheus'], HM = ['henrique', 'matheus'];
  const rows = [
    // hoje
    [0, '09:00', 'producao', 'c_studiofit', 'Editar Reels da semana', M, { duration: 90 }],
    [0, '11:30', 'feed', 'c_aroma', 'Lançamento do cappuccino de avelã', H],
    [0, '12:00', 'story', 'c_puravida', 'Prato do dia + enquete', M],
    [0, '13:00', 'feed', 'c_puravida', 'Cardápio de verão', H],
    [0, '14:00', 'feed', 'c_studiofit', 'Antes e depois – aluna destaque', M],
    [0, '15:30', 'captacao', 'c_studiofit', 'Vídeos da aula de funcional', H, { duration: 120, location: 'Rua Goiás, 33 – sala 2' }],
    [0, '16:00', 'story', 'c_bella', 'Bastidores do atendimento', H],
    [0, '17:00', 'captacao', 'c_bella', 'Fotos dos novos tratamentos', M, { duration: 90, location: 'Rua XV de Novembro, 410' }],
    [0, '19:00', 'reels', 'c_puravida', 'Preparando o bowl tropical', M],
    [0, '21:00', 'story', 'c_aroma', 'Caixinha de perguntas', H],
    // amanhã
    [1, '08:30', 'story', 'c_aroma', 'Bom dia com café', H],
    [1, '10:00', 'reuniao', 'c_aroma', 'Planejamento de dezembro', HM, { duration: 60, location: 'Av. Brasil, 845' }],
    [1, '12:30', 'carrossel', 'c_bella', '5 cuidados com a pele no verão', M],
    [1, '15:00', 'story', 'c_puravida', 'Promoção do suco detox', M],
    [1, '18:00', 'reels', 'c_studiofit', 'Treino de 10 minutos', H],
    [1, '19:30', 'feed', 'c_puravida', 'Depoimento de cliente', H],
    // depois
    [2, '09:00', 'producao', 'c_puravida', 'Editar fotos da semana', H, { duration: 120 }],
    [2, '12:00', 'reels', 'c_aroma', 'Como fazemos o cold brew', M],
    [2, '18:30', 'feed', 'c_bella', 'Agenda de dezembro aberta', H],
    [2, '20:00', 'story', 'c_studiofit', 'Desafio da semana', M],
    [3, '11:30', 'feed', 'c_studiofit', 'Horários de fim de ano', M],
    [3, '16:30', 'captacao', 'c_aroma', 'Fotos do cardápio natalino', HM, { duration: 120, location: 'Av. Brasil, 845' }],
    [4, '12:00', 'story', 'c_bella', 'Antes e depois', H],
    [4, '19:00', 'reels', 'c_bella', 'Rotina de skincare', M],
    [5, '10:00', 'reuniao', 'c_studiofit', 'Aprovação da pauta', H, { duration: 45 }],
    [6, '12:30', 'feed', 'c_aroma', 'Combo de fim de semana', M],
    [8, '18:00', 'reels', 'c_puravida', 'Making of da captação', M],
    [9, '11:30', 'carrossel', 'c_puravida', 'Benefícios dos ingredientes', H],
    // passado (feito)
    [-1, '12:00', 'feed', 'c_bella', 'Promoção de novembro', H, { status: 'feito' }],
    [-1, '18:00', 'reels', 'c_aroma', 'Latte art', M, { status: 'feito' }],
    [-2, '09:00', 'captacao', 'c_puravida', 'Fotos dos pratos novos', HM, { duration: 120, status: 'feito', location: 'Rua das Palmeiras, 120 – Centro' }],
  ];
  const events = rows.map(([off, time, type, companyId, title, assignees, extra = {}]) => ({
    id: uid('e_'),
    date: d(off),
    time,
    type,
    companyId,
    title,
    assignees,
    description: '',
    internalNote: '',
    location: '',
    reminder: 30,
    visibleToClient: type !== 'producao',
    status: off < 0 || (off === 0 && toMin(time) + 30 < nowMin()) ? 'feito' : 'pendente',
    createdBy: assignees[0],
    createdAt: now,
    updatedAt: now,
    ...extra,
  }));
  events.push({
    id: uid('e_'), date: day22, time: '15:00', type: 'captacao', companyId: 'c_puravida',
    title: 'Captação de pratos e ambiente', assignees: HM, description: 'Fotos para o feed de dezembro e vídeos para Reels.',
    internalNote: 'Levar refletor e lente 50mm.', location: 'Rua das Palmeiras, 120 – Centro', duration: 120,
    reminder: 1440, visibleToClient: true, status: 'pronto', createdBy: 'henrique', createdAt: now, updatedAt: now,
  });
  const notes = [
    { id: uid('n_'), date: t, text: 'Levar o tripé grande e o refletor para a Studio Fit.', author: 'matheus', createdAt: now - 5000 },
    { id: uid('n_'), date: t, text: 'O cliente da Pura Vida pediu para não colocar preço no feed.', author: 'henrique', createdAt: now },
  ];
  return { companies, events, notes, settings: [] };
}
