/* Eventos com amigos: quem cria o compromisso chama amigos; cada um aceita ou recusa.
   Quem aceita recebe o evento na própria agenda (o app copia) e os avisos chegam para todos, cada um no seu celular.

   Banco (KV):
   jev:{dono}:{id}  o evento: { owner, id, ev: {title,date,time,cat,ficha,ingresso}, conv: { uid: { st, at } }, at, up, cancelado }
                    st: 'pend' (convidado), 'ok' (vai), 'nao' (não vai)
   jidx:{uid}       eventos de cada pessoa (dono ou convidado): [{ o, i, d }] (até 300)
   jhist:{a|b}      o que a dupla já marcou junto: [{ o, i, t, d, e }] (até 200) — vira "o que fizemos juntos"
   rosto:{tok}      foto de quem convidou, para aparecer na notificação (o link é secreto e some em 30 dias) */
import { parDe } from './social.js';

const ID = /^[A-Za-z0-9_-]{1,60}$/, UID = /^[A-Za-z0-9]{6,64}$/, DATA = /^\d{4}-\d{2}-\d{2}$/, HORA = /^([01]\d|2[0-3]):[0-5]\d$/;
const texto = (s, n) => String(s || '').replace(/[\u0000-\u001F\u007F‪-‮⁦-⁩]/g, ' ').replace(/\s{2,}/g, ' ').trim().slice(0, n);
const novoTok = () => Array.from(crypto.getRandomValues(new Uint8Array(18)), (x) => 'abcdefghijkmnpqrstuvwxyz23456789'[x % 32]).join('');
const sorteia = (L, semente) => { let h = 0; for (const c of String(semente)) h = (h * 31 + c.charCodeAt(0)) >>> 0; return L[h % L.length]; };
const DIAS = ['domingo', 'segunda', 'terça', 'quarta', 'quinta', 'sexta', 'sábado'];

/* o que fica guardado do evento (sem observação, valor ou o que levar: isso é de cada um) */
export function limpaEvento(ev = {}) {
  const id = String(ev.id || ''), title = texto(ev.title, 120), date = String(ev.date || '');
  if (!ID.test(id) || !title || !DATA.test(date)) return null;
  const out = { id, title, date, time: HORA.test(ev.time || '') ? ev.time : '', cat: /^[a-z]{2,20}$/.test(ev.cat || '') ? ev.cat : 'compromisso' };
  if (ev.ficha && /^[a-z]{2,20}$/.test(ev.ficha.tipo || '')) {
    const v = {};
    for (const [k, x] of Object.entries(ev.ficha.v || {}).slice(0, 12)) {
      if (!/^[a-z]{1,20}$/.test(k)) continue;
      if (Array.isArray(x)) v[k] = x.slice(0, 12).map((y) => texto(y, 40)).filter(Boolean);
      else if (typeof x === 'number' && Number.isFinite(x)) v[k] = x;
      else if (typeof x === 'string' && texto(x, 80)) v[k] = texto(x, 80);
    }
    out.ficha = { tipo: ev.ficha.tipo, v };
  }
  if (ev.ingresso && typeof ev.ingresso === 'object') {
    const g = ev.ingresso, poster = /^https:\/\/(ingresso-a\.akamaihd\.net|image\.tmdb\.org)\/[\w./%-]{1,300}$/.test(g.poster || '') ? g.poster : '';
    out.ingresso = { filme: texto(g.filme, 80), poster, local: texto(g.local, 80), sala: texto(g.sala, 10), qtd: Math.max(1, Math.min(20, Math.round(Number(g.qtd) || 1))) };
  }
  return out;
}

/* "sáb, 14/12 às 20h" */
export function quando(ev) {
  const d = new Date(`${ev.date}T12:00:00Z`);
  const dia = `${DIAS[d.getUTCDay()].slice(0, 3)}, ${ev.date.slice(8)}/${ev.date.slice(5, 7)}`;
  return ev.time ? `${dia} às ${ev.time.replace(':00', 'h').replace(':', 'h')}` : dia;
}
const emojiDe = (ev) => (ev.ingresso?.filme || /cinema|filme/i.test(ev.title) ? '🎬' : { aniversario: '🎂', beleza: '💇', saude: '🩺', compras: '🛒', buscar: '🚗' }[ev.cat] || '📅');
const pra = (ev) => (ev.ingresso?.filme ? `pro cinema: ${ev.ingresso.filme}` : `pra ${ev.title.charAt(0).toLowerCase()}${ev.title.slice(1)}`);

/* frases variadas (a mesma pessoa não recebe sempre igual) */
export const FRASES = {
  convite: [(n, ev) => `${emojiDe(ev)} ${n} te chamou ${pra(ev)}`, (n, ev) => `${emojiDe(ev)} ${n} quer você junto!`, (n, ev) => `${emojiDe(ev)} Bora? ${n} te convidou`, (n, ev) => `${emojiDe(ev)} ${n} lembrou de você`],
  topou: [(n) => `🎉 ${n} topou!`, (n) => `🙌 ${n} vai com você!`, (n) => `💛 ${n} confirmou presença`],
  recusou: [(n) => `${n} não vai poder dessa vez`, (n) => `${n} recusou o convite`],
  mudou: [(n) => `⏰ ${n} mudou o horário`, (n) => `📅 ${n} mudou o combinado`],
  cancelou: [(n) => `❌ ${n} cancelou`, (n) => `${n} desmarcou`],
};

export async function juntosRoute(c) {
  const { env, meU, path, body, now, getL, cardOf, isFriend, memberOf, send } = c;
  if (!/^\/friends\/junto-/.test(path)) return null;
  const CAL = env.CAL, erro = (t, s = 400) => [{ error: t }, s];
  const bloqueio = async (a, b) => (await getL(`blocks:${a}`)).includes(b) || (await getL(`blocks:${b}`)).includes(a);
  const pega = async (o, i) => (UID.test(o) && ID.test(i) ? CAL.get(`jev:${o}:${i}`, 'json') : null);
  const grava = (j) => CAL.put(`jev:${j.owner}:${j.id}`, JSON.stringify(j), { expirationTtl: 400 * 86400 });
  const idx = async (u, fn) => { const L = (await getL(`jidx:${u}`)).filter((x) => x && x.o); const n = fn(L) || L; await CAL.put(`jidx:${u}`, JSON.stringify(n.slice(0, 300))); };
  const poeIdx = (u, j) => idx(u, (L) => [{ o: j.owner, i: j.id, d: j.ev.date }, ...L.filter((x) => !(x.o === j.owner && x.i === j.id))].sort((a, b) => (a.d < b.d ? 1 : -1)));
  const tiraIdx = (u, j) => idx(u, (L) => L.filter((x) => !(x.o === j.owner && x.i === j.id)));
  const hist = async (a, b, j, on) => {
    const k = `jhist:${parDe(a, b)}`, L = (await getL(k)).filter((x) => !(x.o === j.owner && x.i === j.id));
    if (on) L.unshift({ o: j.owner, i: j.id, t: j.ev.title, d: j.ev.date, e: emojiDe(j.ev), f: j.ev.ingresso?.filme || '' });
    await CAL.put(k, JSON.stringify(L.sort((x, y) => (x.d < y.d ? 1 : -1)).slice(0, 200)));
  };
  const nome1 = async (u) => (await cardOf(u)).name.split(' ')[0];
  const rosto = async (u) => {
    const card = await cardOf(u); if (!card.photo) return null;
    let tok = await CAL.get(`rostok:${u}`);
    if (!tok) { tok = novoTok(); await CAL.put(`rostok:${u}`, tok, { expirationTtl: 25 * 86400 }); await CAL.put(`rosto:${tok}`, u, { expirationTtl: 30 * 86400 }); }
    return `${new URL(c.url || 'https://x.invalid').origin}/public/rosto/${tok}`;
  };
  const avisa = async (u, m) => { try { await send(memberOf(u), m); } catch { /* sem aparelho: tudo bem, o app mostra na próxima vez */ } };
  const pessoas = async (j) => {
    const L = [{ uid: j.owner, st: 'dono' }, ...Object.entries(j.conv || {}).map(([uid, x]) => ({ uid, st: x.st }))];
    return Promise.all(L.map(async (p) => { const k = await cardOf(p.uid); return { uid: p.uid, st: p.st, name: k.name, photo: k.photo, color: k.color, eu: p.uid === meU, ...(p.uid !== meU && k.photo && p.st !== 'nao' ? { foto: await rosto(p.uid) } : {}) }; }));
  };
  const visao = async (j) => ({ owner: j.owner, id: j.id, ev: j.ev, eu: j.owner === meU ? 'dono' : j.conv?.[meU]?.st || 'fora', pessoas: await pessoas(j), cancelado: !!j.cancelado, up: j.up || j.at });

  if (path === '/friends/junto-convidar') {
    const ev = limpaEvento(body.ev); if (!ev) return erro('Evento inválido.');
    const pedidos = [...new Set((Array.isArray(body.para) ? body.para : []).filter((u) => typeof u === 'string' && UID.test(u) && u !== meU))].slice(0, 12);
    const ok = [];
    for (const u of pedidos) if ((await isFriend(meU, u)) && !(await bloqueio(meU, u))) ok.push(u);
    let j = await pega(meU, ev.id);
    const antes = j ? { ...j.ev } : null;
    if (!j) j = { owner: meU, id: ev.id, ev, conv: {}, at: now };
    if (j.cancelado) { j.cancelado = false; j.conv = {}; }
    j.ev = ev; j.up = now;
    const novos = ok.filter((u) => !j.conv[u]), saiu = Object.keys(j.conv).filter((u) => !ok.includes(u));
    for (const u of novos) j.conv[u] = { st: 'pend', at: now };
    for (const u of saiu) { if (j.conv[u].st === 'ok') await hist(meU, u, j, false); delete j.conv[u]; await tiraIdx(u, j); }
    if (!Object.keys(j.conv).length && !novos.length) { await CAL.delete(`jev:${meU}:${ev.id}`); await tiraIdx(meU, j); return [{ ok: true, pessoas: [] }]; }
    await grava(j);
    await poeIdx(meU, j);
    for (const u of Object.keys(j.conv)) await poeIdx(u, j);
    for (const u of Object.keys(j.conv)) if (j.conv[u].st === 'ok') await hist(meU, u, j, true); // mudou o título/data: o histórico acompanha
    const n = await nome1(meU), icon = await rosto(meU);
    for (const u of novos) await avisa(u, { title: sorteia(FRASES.convite, u + ev.id)(n, ev), body: `${ev.title} · ${quando(ev)}. Toque pra responder.`, tag: `junto-${ev.id}`, url: `./#/junto/${meU}/${ev.id}`, ...(icon ? { icon } : {}) });
    const mexeu = antes && (antes.date !== ev.date || antes.time !== ev.time);
    if (mexeu) for (const u of Object.keys(j.conv)) if (j.conv[u].st === 'ok' && !novos.includes(u)) await avisa(u, { title: sorteia(FRASES.mudou, u + now)(n), body: `${ev.title}: agora ${quando(ev)}.`, tag: `junto-${ev.id}`, url: `./#/junto/${meU}/${ev.id}`, ...(icon ? { icon } : {}) });
    return [{ ok: true, ...(await visao(j)) }];
  }

  if (path === '/friends/junto-responder') {
    const owner = texto(body.owner, 64), id = texto(body.id, 60), j = await pega(owner, id);
    if (!j || j.cancelado || !j.conv?.[meU]) return erro('Esse convite não existe mais.', 404);
    const st = body.ok === true ? 'ok' : 'nao', antes = j.conv[meU].st;
    j.conv[meU] = { st, at: now }; j.up = now; await grava(j);
    if (st === 'ok') await hist(owner, meU, j, true); else if (antes === 'ok') await hist(owner, meU, j, false);
    if (antes !== st) {
      const n = await nome1(meU), icon = await rosto(meU);
      await avisa(owner, { title: sorteia(st === 'ok' ? FRASES.topou : FRASES.recusou, meU + id)(n), body: st === 'ok' ? `Vocês vão juntos: ${j.ev.title} · ${quando(j.ev)}` : j.ev.title, tag: `junto-${id}-r`, url: `./#/junto/${owner}/${id}`, ...(icon ? { icon } : {}) });
    }
    return [{ ok: true, ...(await visao(j)) }];
  }

  if (path === '/friends/junto-cancelar') {
    const id = texto(body.id, 60), j = await pega(meU, id);
    if (!j) return [{ ok: true }];
    j.cancelado = true; j.up = now; await grava(j);
    const n = await nome1(meU);
    for (const [u, x] of Object.entries(j.conv || {})) {
      await hist(meU, u, j, false);
      if (x.st !== 'nao') await avisa(u, { title: sorteia(FRASES.cancelou, u + id)(n), body: `${j.ev.title} · ${quando(j.ev)} não vai mais acontecer.`, tag: `junto-${id}`, url: './#/p/hoje' });
    }
    return [{ ok: true }];
  }

  if (path === '/friends/junto-ver') {
    const owner = texto(body.owner, 64), id = texto(body.id, 60), j = await pega(owner, id);
    if (!j || (owner !== meU && !j.conv?.[meU])) return erro('Esse convite não existe mais.', 404);
    return [{ ok: true, ...(await visao(j)) }];
  }

  if (path === '/friends/junto-lista') {
    const desde = new Date(now - 2 * 86400e3).toISOString().slice(0, 10);
    const L = (await getL(`jidx:${meU}`)).filter((x) => x.d >= desde).slice(0, 40);
    const eventos = [];
    for (const x of L) { const j = await pega(x.o, x.i); if (j && (j.owner === meU || j.conv?.[meU])) eventos.push(await visao(j)); }
    return [{ ok: true, eventos }];
  }

  if (path === '/friends/junto-com') {
    const u = texto(body.uid, 64);
    if (!UID.test(u) || !(await isFriend(meU, u))) return erro('Só entre amigos.', 403);
    const L = await getL(`jhist:${parDe(meU, u)}`), hoje = new Date(now).toISOString().slice(0, 10);
    const feitos = L.filter((x) => x.d < hoje), proximos = L.filter((x) => x.d >= hoje).reverse();
    return [{ ok: true, total: L.length, feitos: feitos.length, proximos, lista: feitos.slice(0, 30) }];
  }
  return erro('Pedido desconhecido.', 404);
}
