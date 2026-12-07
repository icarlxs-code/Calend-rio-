/* Cinemas do Brasil (lista pública da Ingresso.com) com busca inteligente e horários das sessões.
   - A lista do país é montada aos poucos pelo relógio (algumas cidades por rodada) e fica no KV ("cine:todos").
   - Enquanto não está completa, a busca pega na hora as cidades que aparecem no que a pessoa digitou (ou a dela).
   - Busca por pedaços: "parque campo grande" acha "Parque Shopping Campo Grande"; "kino" acha Kinoplex;
     tolera um erro de digitação em palavras maiores ("shoping", "cinemak").
   Sem internet ou sem resposta da Ingresso, devolve vazio e o app deixa escrever o cinema à mão. */
const ING = 'https://api-content.ingresso.com/v0';
const K_EST = 'cine:estados', K_TODOS = 'cine:todos', K_CUR = 'cine:cursor';
const TTL_EST = 7 * 86400e3, TTL_CID = 3 * 86400e3, TTL_SES = 30 * 60e3;

export const norm = (s) => String(s || '').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[^a-z0-9 ]+/g, ' ').replace(/\s+/g, ' ').trim();
const SIN = { shop: 'shopping', shoping: 'shopping', shopp: 'shopping', sh: 'shopping', pq: 'parque', av: 'avenida', cine: 'cinema', cinemak: 'cinemark', kinoplex: 'kinoplex', uci: 'uci', sp: 'sao paulo', rj: 'rio de janeiro', bh: 'belo horizonte', poa: 'porto alegre', cg: 'campo grande', bsb: 'brasilia' };
const UFS = new Set('ac al ap am ba ce df es go ma mt ms mg pa pb pr pe pi rj rn rs ro rr sc sp se to'.split(' '));
const GENERICAS = new Set(['shopping', 'plaza', 'center', 'mall', 'cinema', 'cine', 'cinemas', 'sala', 'salas', 'avenida', 'rua']);
const REDES = ['Cinemark', 'Kinoplex', 'UCI', 'Cinépolis', 'Cinesystem', 'Moviecom', 'Cineflix', 'Cine Araújo', 'Centerplex', 'Moviemax', 'Cinemais', 'Playarte', 'Espaço Itaú', 'Reserva Cultural', 'Arcoplex', 'Cine Show', 'GNC', 'Lumière', 'Cineart', 'Topázio'];

/* rede pelo campo "corporation" ou pelo começo do nome */
export function redeDe(nome, corp = '') {
  const c = String(corp || '').trim(); if (c && c.length < 40) return c;
  const n = norm(nome); return REDES.find((r) => n.startsWith(norm(r))) || '';
}

/* um cinema da Ingresso → registro compacto */
export function compacta(t, cid, cidade = {}) {
  if (!t || t.id === undefined || !t.name) return null;
  const end = [t.address, t.number].filter(Boolean).join(', ');
  return {
    id: String(t.id), c: String(t.cityId || cid), n: String(t.name).trim().slice(0, 90), r: redeDe(t.name, t.corporation),
    e: String(end).slice(0, 90), b: String(t.neighborhood || '').slice(0, 50), cn: String(t.cityName || cidade.name || '').slice(0, 50), uf: String(t.uf || cidade.uf || '').slice(0, 2).toUpperCase(),
    ...(t.geolocation && Number.isFinite(+t.geolocation.lat) ? { la: +(+t.geolocation.lat).toFixed(4), lo: +(+t.geolocation.lng).toFixed(4) } : {}),
  };
}

const lev1 = (a, b) => { // distância de edição ≤ 1? (barato)
  if (a === b) return true; if (Math.abs(a.length - b.length) > 1) return false;
  let i = 0, j = 0, e = 0;
  while (i < a.length && j < b.length) { if (a[i] === b[j]) { i++; j++; continue; } if (++e > 1) return false; if (a.length > b.length) i++; else if (b.length > a.length) j++; else { i++; j++; } }
  return e + (a.length - i) + (b.length - j) <= 1;
};
export function tokensDaBusca(q) {
  const t = norm(q).split(' ').filter(Boolean).flatMap((x) => (SIN[x] ? SIN[x].split(' ') : [x]));
  return t.filter((x) => !['de', 'do', 'da', 'dos', 'das', 'o', 'a', 'no', 'na', 'em', 'cinema', 'cine'].includes(x) || t.length === 1);
}
/* nota de um cinema para a busca (0 = não serve) */
export function nota(x, toks, { cidade = '', uf = '' } = {}) {
  if (!toks.length) return 0;
  const hay = norm(`${x.n} ${x.r} ${x.b} ${x.cn} ${x.uf} ${x.e}`).split(' ');
  let s = 0, falta = 0;
  for (const q of toks) {
    if (hay.includes(q)) s += 4;
    else if (hay.some((h) => h.startsWith(q))) s += q.length >= 3 ? 3 : 1;
    else if (q.length >= 5 && hay.some((h) => h.length >= 4 && (lev1(q, h) || lev1(q, h.slice(0, q.length)) || lev1(q, h.slice(0, q.length + 1)) || lev1(q, h.slice(0, q.length - 1))))) s += 2;
    else if (UFS.has(q) && norm(x.uf) === q) s += 2;
    else if (GENERICAS.has(q)) falta += 0.5; // "shopping", "plaza"… podem não estar no nome
    else return 0; // palavra que diferencia (parque, bosque, uci…) tem que bater
  }
  if (falta > 1) return 0;
  s -= falta * 2;
  if (cidade && norm(x.cn) === norm(cidade)) s += 3;
  else if (uf && norm(x.uf) === norm(uf)) s += 1;
  if (norm(x.n).startsWith(toks[0])) s += 1;
  return Math.max(0.1, s);
}

async function pegaJson(fetchImpl, u) {
  const r = await fetchImpl(u, { headers: { accept: 'application/json' }, cf: { cacheTtl: 3600 } });
  if (!r.ok) throw new Error(`ingresso ${r.status}`);
  return r.json();
}
/* cidades com cinema (id, nome, uf) */
export async function cidades(env, fetchImpl = fetch, agora = Date.now()) {
  const c = await env.CAL.get(K_EST, 'json').catch(() => null);
  if (c && agora - c.at < TTL_EST && c.l?.length) return c.l;
  try {
    const est = await pegaJson(fetchImpl, `${ING}/states`);
    const l = (Array.isArray(est) ? est : est.items || []).flatMap((s) => (s.cities || []).map((x) => ({ id: String(x.id), n: String(x.name || ''), uf: String(x.uf || s.uf || '').toUpperCase() }))).filter((x) => x.id && x.n);
    if (l.length) await env.CAL.put(K_EST, JSON.stringify({ at: agora, l }));
    return l.length ? l : c?.l || [];
  } catch { return c?.l || []; }
}
/* cinemas de uma cidade (guarda 3 dias) */
export async function cinemasDaCidade(env, cid, fetchImpl = fetch, agora = Date.now(), cidade = {}) {
  const k = `cine:c:${cid}`, c = await env.CAL.get(k, 'json').catch(() => null);
  if (c && agora - c.at < TTL_CID) return c.l;
  try {
    const j = await pegaJson(fetchImpl, `${ING}/theaters/city/${encodeURIComponent(cid)}/partnership/home`);
    const l = (Array.isArray(j) ? j : j.items || []).map((t) => compacta(t, cid, cidade)).filter(Boolean);
    await env.CAL.put(k, JSON.stringify({ at: agora, l }), { expirationTtl: 30 * 86400 });
    return l;
  } catch { return c?.l || []; }
}
async function juntaNoTodos(env, novos) {
  if (!novos.length) return;
  const t = (await env.CAL.get(K_TODOS, 'json').catch(() => null)) || { at: 0, l: [] };
  const m = new Map(t.l.map((x) => [x.id, x])); for (const x of novos) m.set(x.id, x);
  await env.CAL.put(K_TODOS, JSON.stringify({ at: Date.now(), l: [...m.values()] }));
}

/* relógio: monta a lista do Brasil aos poucos (poucas cidades por rodada) */
export async function aqueceCinemas(env, fetchImpl = fetch, agora = Date.now(), porRodada = 4) {
  const cur = (await env.CAL.get(K_CUR, 'json').catch(() => null)) || { i: 0, prox: 0 };
  if (agora < cur.prox) return 0;
  const L = await cidades(env, fetchImpl, agora); if (!L.length) { await env.CAL.put(K_CUR, JSON.stringify({ ...cur, prox: agora + 3600e3 })); return 0; }
  const lote = L.slice(cur.i, cur.i + porRodada), novos = [];
  for (const c of lote) novos.push(...(await cinemasDaCidade(env, c.id, fetchImpl, agora, { name: c.n, uf: c.uf })));
  await juntaNoTodos(env, novos);
  const i = cur.i + lote.length, fim = i >= L.length;
  await env.CAL.put(K_CUR, JSON.stringify({ i: fim ? 0 : i, prox: fim ? agora + 7 * 86400e3 : agora + 50e3, completo: fim || cur.completo }));
  return novos.length;
}

/* a busca: { ok, cinemas: [{ id, cid, nome, rede, end, bairro, cidade, uf }] } */
export async function buscaCinemas(env, { q = '', cidade = '', uf = '' } = {}, fetchImpl = fetch, agora = Date.now()) {
  const toks = tokensDaBusca(String(q).slice(0, 80)); if (!toks.length && !cidade) return { ok: true, cinemas: [] };
  const todos = (await env.CAL.get(K_TODOS, 'json').catch(() => null))?.l || [];
  let base = todos;
  const cur = (await env.CAL.get(K_CUR, 'json').catch(() => null)) || {};
  if (!cur.completo) { // lista do país ainda montando: busca na hora as cidades do texto e a da pessoa
    const L = await cidades(env, fetchImpl, agora), qn = ` ${norm(q)} `, cn = norm(cidade);
    const alvo = L.filter((c) => (cn && norm(c.n) === cn && (!uf || c.uf === uf.toUpperCase())) || qn.includes(` ${norm(c.n)} `) || (norm(c.n).length >= 5 && toks.some((t) => t.length >= 4 && norm(c.n).startsWith(t)))).slice(0, 6);
    const extra = [];
    for (const c of alvo) extra.push(...(await cinemasDaCidade(env, c.id, fetchImpl, agora, { name: c.n, uf: c.uf })));
    if (extra.length) { await juntaNoTodos(env, extra); const m = new Map(base.map((x) => [x.id, x])); for (const x of extra) m.set(x.id, x); base = [...m.values()]; }
  }
  const lista = toks.length ? base : base.filter((x) => norm(x.cn) === norm(cidade));
  const res = lista.map((x) => ({ x, s: toks.length ? nota(x, toks, { cidade, uf }) : 1 })).filter((y) => y.s > 0).sort((a, b) => b.s - a.s || a.x.n.localeCompare(b.x.n)).slice(0, 15);
  return { ok: true, completo: !!cur.completo, cinemas: res.map(({ x }) => ({ id: x.id, cid: x.c, nome: x.n, rede: x.r, end: x.e, bairro: x.b, cidade: x.cn, uf: x.uf })) };
}

/* sessões de um filme num cinema (próximos dias): [{ data, dia, horas: [{ h, sala, tipo }] }] */
export function lerSessoes(raw, filme) {
  const dias = Array.isArray(raw) ? raw : raw?.items || [];
  const fn = norm(filme), out = [];
  for (const d of dias.slice(0, 8)) {
    const data = String(d.date || d.localDate || '').slice(0, 10); if (!/^\d{4}-\d{2}-\d{2}$/.test(data)) continue;
    const horas = [];
    for (const m of d.movies || []) {
      const t = norm(m.title), o = norm(m.originalTitle);
      if (fn && !(t === fn || t.includes(fn) || fn.includes(t) || (o && (o === fn || o.includes(fn))))) continue;
      for (const sala of m.rooms || []) for (const s of sala.sessions || []) {
        const h = String(s.time || s.date?.hour || '').slice(0, 5); if (!/^\d{2}:\d{2}$/.test(h)) continue;
        const tipo = (s.types || []).map((x) => x.alias || x.name).filter(Boolean).join(' ') || (Array.isArray(s.type) ? s.type.join(' ') : '');
        horas.push({ h, sala: String(sala.name || s.room || '').replace(/^sala\s*/i, '').slice(0, 20), tipo: String(tipo).slice(0, 40) });
      }
    }
    if (horas.length) out.push({ data, dia: String(d.dayOfWeek || '').slice(0, 20), horas: horas.sort((a, b) => (a.h < b.h ? -1 : 1)).slice(0, 30) });
  }
  return out;
}
export async function sessoesDoCinema(env, { cid = '', tid = '', filme = '' } = {}, fetchImpl = fetch, agora = Date.now()) {
  if (!/^[\w-]{1,20}$/.test(cid) || !/^[\w-]{1,20}$/.test(tid)) return { ok: false, sessoes: [] };
  const k = `cine:s:${tid}`, c = await env.CAL.get(k, 'json').catch(() => null);
  let raw = c && agora - c.at < TTL_SES ? c.raw : null;
  if (!raw) {
    try {
      raw = await pegaJson(fetchImpl, `${ING}/sessions/city/${encodeURIComponent(cid)}/theater/${encodeURIComponent(tid)}/partnership/home/groupBy/sessionType`);
      // guarda só o necessário (o JSON original é grande)
      const enxuto = (Array.isArray(raw) ? raw : raw?.items || []).slice(0, 8).map((d) => ({ date: d.date, dayOfWeek: d.dayOfWeek, movies: (d.movies || []).map((m) => ({ title: m.title, originalTitle: m.originalTitle, rooms: (m.rooms || []).map((r) => ({ name: r.name, sessions: (r.sessions || []).map((s) => ({ time: s.time || s.date?.hour, types: (s.types || []).map((t) => ({ alias: t.alias, name: t.name })) })) })) })) }));
      await env.CAL.put(k, JSON.stringify({ at: agora, raw: enxuto }), { expirationTtl: 86400 });
      raw = enxuto;
    } catch { raw = c?.raw || []; }
  }
  return { ok: true, sessoes: lerSessoes(raw, filme) };
}
