/* Cinemas do Brasil (lista pública da Ingresso.com) com busca inteligente e horários das sessões.
   - A lista do país é montada aos poucos pelo relógio (algumas cidades por rodada) e fica no banco ("cine:todos").
   - Enquanto não está completa, a busca pega na hora as cidades que aparecem no que a pessoa digitou (ou a dela).
   - Busca por pedaços: "parque campo grande" acha "UCI ParkShopping Campo Grande" (park = parque, nomes colados
     como "NorteShopping" são separados); "kino" acha Kinoplex; "parque dom pedro" acha "Kinoplex Dom Pedro";
     tolera um erro de digitação em palavras maiores ("shoping", "cinemak").
   - O que bate no NOME do cinema vale mais do que bairro, cidade ou endereço.
   - A rede (Kinoplex, UCI, Cinemark…) vem do começo do nome; o campo da Ingresso só ajuda quando é uma rede conhecida.
   Sem internet ou sem resposta da Ingresso, devolve vazio e o app deixa escrever o cinema à mão. */
const ING = 'https://api-content.ingresso.com/v0';
const K_EST = 'cine:estados', K_TODOS = 'cine:todos', K_CUR = 'cine:cursor';
const TTL_EST = 7 * 86400e3, TTL_CID = 3 * 86400e3, TTL_SES = 30 * 60e3;

export const norm = (s) => String(s || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9 ]+/g, ' ')
  .replace(/\b([a-z]{3,})shopping\b/g, '$1 shopping') // "ParkShopping", "NorteShopping", "BarraShopping" → duas palavras
  .replace(/\s+/g, ' ').trim();
const SIN = { shop: 'shopping', shoping: 'shopping', shopp: 'shopping', sh: 'shopping', pq: 'parque', av: 'avenida', cine: 'cinema', cinemak: 'cinemark', kinoplex: 'kinoplex', uci: 'uci', sp: 'sao paulo', rj: 'rio de janeiro', bh: 'belo horizonte', poa: 'porto alegre', cg: 'campo grande', bsb: 'brasilia' };
const UFS = new Set('ac al ap am ba ce df es go ma mt ms mg pa pb pr pe pi rj rn rs ro rr sc sp se to'.split(' '));
const GENERICAS = new Set(['shopping', 'plaza', 'center', 'mall', 'cinema', 'cine', 'cinemas', 'sala', 'salas', 'avenida', 'rua']);
// redes do Brasil (as compostas antes: "UCI Kinoplex" antes de "UCI" e "Kinoplex")
const REDES = ['UCI Kinoplex', 'Cinemark', 'Kinoplex', 'UCI', 'Cinépolis', 'Cinesystem', 'Moviecom', 'Cineflix', 'Cine Araújo', 'Centerplex', 'Moviemax', 'Cinemais', 'Playarte', 'Itaú Cinemas', 'Espaço Itaú', 'Reserva Cultural', 'Arcoplex', 'GNC', 'Lumière', 'Cineart', 'Topázio', 'Petra Belas Artes', 'Estação Net', 'Cine Laser', 'Cinesercla', 'Cine Show'];
// palavras que se escrevem de mais de um jeito no nome do shopping
const EQ = { parque: ['park'], park: ['parque'], dom: ['d'], d: ['dom'], santa: ['sta'], sta: ['santa'], santo: ['sto'], sto: ['santo'] };
// "parque"/"park" às vezes fica fora do nome na Ingresso ("Kinoplex Dom Pedro"): pode faltar se o resto bater no nome
const SEMI = new Set(['parque', 'park']);
const RAZAO = /\b(ltda|sa|s a|eireli|me|epp|cinematografica|cinematograficos|exibidora|exibicao|empreendimentos|comercio|participacoes|holding)\b/;

/* rede: 1) começo do nome (é o que a Ingresso mostra), 2) campo "corporation" se for rede conhecida,
   3) o campo, se for curto e não for razão social */
const REDES_N = REDES.map((r) => [r, norm(r)]);
export function redeDe(nome, corp = '') {
  const n = norm(nome), c = norm(corp), acha = (t) => (REDES_N.find(([, k]) => t === k || t.startsWith(`${k} `)) || [])[0];
  const porNome = acha(n); if (porNome) return porNome;
  const porCampo = acha(c); if (porCampo) return porCampo;
  const t = String(corp || '').trim();
  return t && t.length <= 24 && !RAZAO.test(c) ? t : '';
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
/* jeitos de escrever a mesma palavra ("parque" = "park"; "parq" já procura "park" também) */
export function alternativas(q) {
  const a = new Set([q, ...(EQ[q] || [])]);
  if (q.length >= 4) for (const [k, v] of Object.entries(EQ)) if (k.length > q.length && k.startsWith(q)) v.forEach((y) => a.add(y));
  return [...a];
}
const quase = (q, hay) => q.length >= 5 && hay.some((h) => h.length >= 4 && (lev1(q, h) || lev1(q, h.slice(0, q.length)) || lev1(q, h.slice(0, q.length + 1)) || lev1(q, h.slice(0, q.length - 1))));
// como uma palavra bate numa lista: exata (e), começo (p), começo curto (c), quase (q)
const bate = (q, hay) => (hay.includes(q) ? 'e' : hay.some((h) => h.startsWith(q)) ? (q.length >= 3 ? 'p' : 'c') : quase(q, hay) ? 'q' : '');
const PESO_NOME = { e: 5, p: 4, q: 3, c: 2 }, PESO_FORA = { e: 3, p: 2, q: 1, c: 1 };
const melhor = (a, b, P) => ((P[a] || 0) >= (P[b] || 0) ? a : b);

/* nota de um cinema para a busca (0 = não serve). O que bate no nome vale mais do que bairro/cidade/endereço. */
export function nota(x, toks, { cidade = '', uf = '' } = {}) {
  if (!toks.length) return 0;
  const noNome = norm(`${x.n} ${x.r}`).split(' '), fora = norm(`${x.b} ${x.cn} ${x.e}`).split(' ');
  let s = 0, falta = 0, semi = 0, outros = 0, outrosNoNome = 0;
  for (const q0 of toks) {
    let n = '', f = '';
    for (const q of alternativas(q0)) { n = melhor(n, bate(q, noNome), PESO_NOME); f = melhor(f, bate(q, fora), PESO_FORA); }
    if (!f && UFS.has(q0) && norm(x.uf) === q0) f = 'e';
    const comum = GENERICAS.has(q0) || SEMI.has(q0);
    if (!comum) { outros++; if (n) outrosNoNome++; }
    if (n) s += PESO_NOME[n];
    else if (f) s += PESO_FORA[f];
    else if (GENERICAS.has(q0)) falta += 0.5; // "shopping", "plaza"… podem não estar no nome
    else if (SEMI.has(q0)) semi++;
    else return 0; // palavra que diferencia (campo, bosque, uci…) tem que bater
  }
  if (falta > 1) return 0;
  if (semi && !(outros >= 1 && outrosNoNome === outros)) return 0; // "parque" sozinho tem que estar no cinema
  s -= falta * 2 + semi;
  if (cidade && norm(x.cn) === norm(cidade)) s += 2;
  else if (uf && norm(x.uf) === norm(uf)) s += 1;
  // começa pelo que a pessoa digitou (com ou sem a rede na frente: "UCI ParkShopping…" ← "parque")
  const nn = norm(x.n), r = norm(x.r), semRede = r && nn.startsWith(`${r} `) ? nn.slice(r.length + 1) : nn;
  if (alternativas(toks[0]).some((a) => nn.startsWith(a) || semRede.startsWith(a))) s += 1;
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

/* a rede guardada antes desta regra é recalculada na hora (a lista do país só se renova a cada 7 dias) */
const revisa = (x) => { const r = redeDe(x.n, x.r); return r === x.r ? x : { ...x, r }; };

/* a busca: { ok, cinemas: [{ id, cid, nome, rede, end, bairro, cidade, uf }] } */
export async function buscaCinemas(env, { q = '', cidade = '', uf = '' } = {}, fetchImpl = fetch, agora = Date.now()) {
  const toks = tokensDaBusca(String(q).slice(0, 80)); if (!toks.length && !cidade) return { ok: true, cinemas: [] };
  const todos = (await env.CAL.get(K_TODOS, 'json').catch(() => null))?.l || [];
  let base = todos.map(revisa);
  const cur = (await env.CAL.get(K_CUR, 'json').catch(() => null)) || {};
  if (!cur.completo) { // lista do país ainda montando: busca na hora as cidades do texto e a da pessoa
    const L = await cidades(env, fetchImpl, agora), qn = ` ${norm(q)} `, cn = norm(cidade);
    const alvo = L.filter((c) => (cn && norm(c.n) === cn && (!uf || c.uf === uf.toUpperCase())) || qn.includes(` ${norm(c.n)} `) || (norm(c.n).length >= 5 && toks.some((t) => t.length >= 4 && norm(c.n).startsWith(t)))).slice(0, 6);
    const extra = [];
    for (const c of alvo) extra.push(...(await cinemasDaCidade(env, c.id, fetchImpl, agora, { name: c.n, uf: c.uf })));
    if (extra.length) { await juntaNoTodos(env, extra); const m = new Map(base.map((x) => [x.id, x])); for (const x of extra) m.set(x.id, revisa(x)); base = [...m.values()]; }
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
