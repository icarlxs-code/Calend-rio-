/* Filmes em cartaz no Brasil (TMDB, região BR, em português).
   Precisa de uma chave gratuita do TMDB no servidor: TMDB_TOKEN (leitura v4) ou TMDB_API_KEY (v3).
   Sem chave, responde vazio e o app deixa digitar o nome à mão. Guarda 6 h no KV para não gastar cota. */
const TTL = 6 * 3600e3, K = 'filmes-br-v1', IMG = 'https://image.tmdb.org/t/p/w185';

const limpa = (f, tipo) => ({
  id: f.id, t: String(f.title || '').slice(0, 120), o: String(f.original_title || '').slice(0, 120),
  ano: String(f.release_date || '').slice(0, 4), estreia: String(f.release_date || '').slice(0, 10),
  poster: f.poster_path ? IMG + f.poster_path : '', tipo,
});

export async function filmesEmCartaz(env, fetchImpl = fetch, agora = Date.now()) {
  const token = env.TMDB_TOKEN || '', key = env.TMDB_API_KEY || '';
  if (!token && !key) return { ok: false, motivo: 'sem_chave', filmes: [] };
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
