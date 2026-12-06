/* Filmes em cartaz no Brasil (TMDB, região BR, em português).
   Precisa de uma chave gratuita do TMDB no servidor: TMDB_TOKEN (leitura v4) ou TMDB_API_KEY (v3).
   Sem chave, responde vazio e o app deixa digitar o nome à mão. Guarda 6 h no KV para não gastar cota. */
const TTL = 3 * 3600e3, K = 'filmes-br-v2', IMG = 'https://image.tmdb.org/t/p/w185';

const limpa = (f, tipo) => ({
  id: f.id, t: String(f.title || '').slice(0, 120), o: String(f.original_title || '').slice(0, 120),
  ano: String(f.release_date || '').slice(0, 4), estreia: String(f.release_date || '').slice(0, 10),
  poster: f.poster_path ? IMG + f.poster_path : '', tipo,
});

/* Fonte principal: o que está passando de verdade nos cinemas (lista pública da Ingresso.com,
   São Paulo e Rio), com cartaz, reprises e pré-venda. Sem chave. */
const ING = 'https://api-content.ingresso.com/v0';
const posterIng = (f) => (f.images || []).find((i) => i.type === 'PosterPortrait')?.url || '';
export async function filmesIngresso(fetchImpl = fetch) {
  const pega = async (u) => { const r = await fetchImpl(u, { headers: { accept: 'application/json' } }); if (!r.ok) throw new Error(`ingresso ${r.status}`); return (await r.json()).items || []; };
  const listas = await Promise.allSettled([pega(`${ING}/events/city/1/partnership/home`), pega(`${ING}/events/city/2/partnership/home`), pega(`${ING}/events/coming-soon/partnership/home`)]);
  const vistos = new Map();
  for (const l of listas) if (l.status === 'fulfilled') for (const f of l.value) {
    if (!f?.id || !f.title || (f.type && f.type !== 'Filme')) continue;
    if (vistos.has(f.id)) { vistos.get(f.id).pri += Number(f.countIsPlaying) || 0; continue; }
    const passando = !!f.isPlaying, pre = !!f.inPreSale;
    if (!passando && !pre) continue;
    const reprise = !!f.isReexhibition || /relan[çc]amento|reexibi/i.test(f.title);
    vistos.set(f.id, { id: `i${f.id}`, t: String(f.title).trim().slice(0, 120), o: String(f.originalTitle || '').slice(0, 120), poster: posterIng(f),
      tipo: reprise ? 'reprise' : passando ? 'cartaz' : 'estreia', estreia: String(f.premiereDate?.localDate || '').slice(0, 10), pri: Number(f.countIsPlaying) || 0 });
  }
  if (!vistos.size) throw new Error('ingresso vazio');
  const porNome = new Map();
  for (const f of vistos.values()) { const k = f.t.toLowerCase(); const j = porNome.get(k); if (!j) porNome.set(k, f); else { j.pri += f.pri; if (!j.poster) j.poster = f.poster; } }
  vistos.clear(); for (const f of porNome.values()) vistos.set(f.id, f);
  const ordem = { cartaz: 0, reprise: 1, estreia: 2 };
  return [...vistos.values()].sort((a, b) => ordem[a.tipo] - ordem[b.tipo] || b.pri - a.pri).map(({ pri, ...f }) => f);
}

export async function filmesEmCartaz(env, fetchImpl = fetch, agora = Date.now()) {
  const token = env.TMDB_TOKEN || '', key = env.TMDB_API_KEY || '';
  try { const c = JSON.parse((await env.CAL.get(K)) || 'null'); if (c && agora - c.at < TTL) return { ok: true, filmes: c.filmes, at: c.at }; } catch { /* refaz */ }
  try {
    const filmes = await filmesIngresso(fetchImpl);
    await env.CAL.put(K, JSON.stringify({ at: agora, filmes }), { expirationTtl: 86400 }).catch(() => 0);
    return { ok: true, filmes, at: agora };
  } catch { /* tenta o TMDB, se houver chave */ }
  if (!token && !key) {
    try { const c = JSON.parse((await env.CAL.get(K)) || 'null'); if (c) return { ok: true, filmes: c.filmes, at: c.at, velho: true }; } catch { /* nada */ }
    return { ok: false, motivo: 'fora', filmes: [] };
  }
  try { const c = JSON.parse((await env.CAL.get(K)) || 'null'); if (c && agora - c.at < TTL) return { ok: true, filmes: c.filmes, at: c.at }; } catch { /* refaz */ }
  const pega = async (lista, page) => {
    const u = new URL(`https://api.themoviedb.org/3/movie/${lista}`);
    u.searchParams.set('language', 'pt-BR'); u.searchParams.set('region', 'BR'); u.searchParams.set('page', String(page));
    if (!token) u.searchParams.set('api_key', key);
    const r = await fetchImpl(u.toString(), { headers: token ? { Authorization: `Bearer ${token}`, accept: 'application/json' } : { accept: 'application/json' } });
    if (!r.ok) throw new Error(`tmdb ${r.status}`);
    return (await r.json()).results || [];
  };
  try {
    const [a, b, c, e] = await Promise.all([pega('now_playing', 1), pega('now_playing', 2), pega('now_playing', 3), pega('upcoming', 1)]);
    const vistos = new Set(), filmes = [];
    for (const [arr, tipo] of [[[...a, ...b, ...c], 'cartaz'], [e, 'estreia']]) for (const f of arr) { if (!f?.id || vistos.has(f.id) || !f.title) continue; vistos.add(f.id); filmes.push(limpa(f, tipo)); }
    await env.CAL.put(K, JSON.stringify({ at: agora, filmes }), { expirationTtl: 86400 }).catch(() => 0);
    return { ok: true, filmes, at: agora };
  } catch (err) {
    try { const c = JSON.parse((await env.CAL.get(K)) || 'null'); if (c) return { ok: true, filmes: c.filmes, at: c.at, velho: true }; } catch { /* nada */ }
    return { ok: false, motivo: 'fora', filmes: [] };
  }
}
