/* Validação de dados vindos de fora (backup importado, nuvem, link do cliente).
   Impede que um arquivo ou link malicioso injete código na página. */
import { TYPES, STATUS } from './constants.js';

const HEX = /^#[0-9a-fA-F]{6}$/;
const DATE = /^\d{4}-\d{2}-\d{2}$/;
const TIME = /^([01]\d|2[0-3]):[0-5]\d$/;
const IMG = /^data:image\/(png|jpe?g|webp|gif);base64,[A-Za-z0-9+/=]+$/;

const str = (v, max = 2000) => (typeof v === 'string' ? v.slice(0, max) : '');
const num = (v, min, max, def) => (Number.isFinite(Number(v)) && v !== null && v !== '' ? Math.min(max, Math.max(min, Number(v))) : def);
export const safeColor = (c, def = '#64748B') => (HEX.test(c || '') ? c : def);
export const safeLogo = (l) => (typeof l === 'string' && l.length < 400000 && IMG.test(l) ? l : null);
export const safeDate = (d) => (DATE.test(d || '') ? d : null);
export const safeTime = (t) => (TIME.test(t || '') ? t : '');
const safeType = (t) => (TYPES[t] ? t : 'outro');
const safeStatus = (s) => (STATUS[s] ? s : 'pendente');
const ID = /^[\w-]{1,100}$/;
const ids = (a) => (Array.isArray(a) ? a.filter((x) => typeof x === 'string' && ID.test(x)).slice(0, 10) : []);
const safeId = (v) => (typeof v === 'string' && ID.test(v) ? v : null);

/* Só letras, números, _ e - nos identificadores: ninguém (nem um convidado da agenda compartilhada)
   consegue esconder código num identificador que vai para a tela. */
export function sanitizeItem(col, x) {
  if (!x || typeof x !== 'object' || typeof x.id !== 'string' || !ID.test(x.id)) return null;
  if (col === 'events') {
    const date = safeDate(x.date);
    if (!date) return null;
    return {
      ...x,
      date,
      time: safeTime(x.time),
      type: safeType(x.type),
      status: safeStatus(x.status),
      title: str(x.title, 200),
      description: str(x.description),
      internalNote: str(x.internalNote),
      levar: Array.isArray(x.levar) ? x.levar.slice(0, 30).map((l) => ({ t: str(l && l.t, 60), ok: !!(l && l.ok) })).filter((l) => l.t) : [],
      location: str(x.location, 300),
      assignees: ids(x.assignees),
      companyId: safeId(x.companyId),
      createdBy: safeId(x.createdBy),
      updatedBy: safeId(x.updatedBy),
      seriesId: safeId(x.seriesId),
      doneAt: Number.isFinite(x.doneAt) && x.doneAt > 0 ? x.doneAt : null,
      doneBy: safeId(x.doneBy),
      duration: x.duration ? num(x.duration, 5, 1440, null) : null,
      reminder: num(x.reminder, -1, 10080, 30),
      visibleToClient: x.visibleToClient !== false,
      notifyPartner: x.notifyPartner !== false,
      platform: typeof x.platform === 'string' && /^[a-z]{1,12}$/.test(x.platform) ? x.platform : null,
      ...('foto' in x ? { foto: safeLogo(x.foto) } : {}), // foto anexada (veio do Compartilhar): só imagem de verdade
    };
  }
  if (col === 'companies') {
    return {
      ...x,
      name: str(x.name, 80) || 'Sem nome',
      color: safeColor(x.color),
      logo: safeLogo(x.logo),
      instagram: str(x.instagram, 60).replace(/[^\w.]/g, ''),
      niche: str(x.niche, 160),
      notifyOnly: typeof x.notifyOnly === 'string' && /^[\w-]{1,40}$/.test(x.notifyOnly) ? x.notifyOnly : null,
      address: str(x.address, 300),
      contact: str(x.contact, 300),
      notes: str(x.notes),
      shareToken: typeof x.shareToken === 'string' && /^[A-Za-z0-9]{10,64}$/.test(x.shareToken) ? x.shareToken : null,
    };
  }
  if (col === 'notes') {
    const date = safeDate(x.date);
    if (!date) return null;
    return { ...x, date, text: str(x.text, 500), author: str(x.author, 40), mentions: Array.isArray(x.mentions) ? x.mentions.filter((m) => typeof m === 'string' && m.length <= 40).slice(0, 10) : [] };
  }
  if (col === 'settings') {
    if (/^seed-[\w-]{1,40}$/.test(x.id)) return { id: x.id, done: ids(x.done), updatedAt: x.updatedAt };
    // perfil de trabalho do espaço (profissão → tipos de compromisso e nomes)
    // meta conjunta da equipe (Dupla/Equipe): porcentagem de cumprimento da semana
    if (x.id === 'meta-equipe') return { id: 'meta-equipe', pct: [60, 70, 80, 90, 100].includes(Number(x.pct)) ? Number(x.pct) : null, updatedAt: x.updatedAt, updatedBy: safeId(x.updatedBy) };
    if (x.id === 'workprofile') return { id: 'workprofile', arch: str(x.arch, 30), profession: str(x.profession, 80), updatedAt: x.updatedAt };
    // personalização de cada pessoa (lembretes calculados pela ficha)
    if (/^persona-[\w-]{1,40}$/.test(x.id)) {
      const offs = Array.isArray(x.offsets) ? x.offsets.filter((n) => Number.isInteger(n) && n >= 0 && n <= 20160).slice(0, 8) : [];
      return { id: x.id, offsets: offs, lateEvery: num(x.lateEvery, 5, 120, 10), lateMax: num(x.lateMax, 0, 600, 180), tone: ['carinhoso', 'firme', 'direto'].includes(x.tone) ? x.tone : 'firme', index: num(x.index, 0, 100, 50), updatedAt: x.updatedAt };
    }
    if (x.id !== 'routine') return null;
    return {
      id: 'routine',
      workStart: safeTime(x.workStart) || '08:00',
      workEnd: safeTime(x.workEnd) || '19:00',
      lunchStart: safeTime(x.lunchStart) || '12:00',
      lunchEnd: safeTime(x.lunchEnd) || '13:00',
      daysOff: Array.isArray(x.daysOff) ? x.daysOff.filter((d) => Number.isInteger(d) && d >= 0 && d <= 6) : [0],
      travelMin: num(x.travelMin, 0, 240, 45),
      maxTasks: num(x.maxTasks, 1, 50, 8),
      updatedAt: x.updatedAt,
    };
  }
  return x;
}

/* Pacote do link do cliente */
export function sanitizePayload(p) {
  if (!p || typeof p !== 'object' || !p.company) throw new Error('payload inválido');
  return {
    v: 1,
    company: {
      name: str(p.company.name, 80) || 'Empresa',
      color: safeColor(p.company.color),
      logo: safeLogo(p.company.logo),
      instagram: str(p.company.instagram, 60).replace(/[^\w.]/g, ''),
    },
    events: (Array.isArray(p.events) ? p.events : []).slice(0, 2000).map((e) => ({
      date: safeDate(e?.date),
      time: safeTime(e?.time),
      type: safeType(e?.type),
      title: str(e?.title, 200),
      description: str(e?.description),
      status: safeStatus(e?.status),
      duration: e?.duration ? num(e.duration, 5, 1440, 0) : 0,
      location: str(e?.location, 300),
    })).filter((e) => e.date),
    updatedAt: num(p.updatedAt, 0, 9e15, Date.now()),
  };
}
