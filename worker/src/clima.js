/* Clima de verdade para o cartão do Hoje (uma chamada só: previsão + cidade + alertas oficiais).
   - Previsão: MET Norway (Instituto Meteorológico da Noruega) — grátis, uso comercial permitido (CC BY 4.0),
     exige identificar o app no User-Agent e guardar em cache (respeitamos o "Expires" deles).
   - Cidade: OpenStreetMap/Nominatim (só a cidade e o estado; ponto arredondado ~5 km, guardado 30 dias).
   - Alertas: INMET (avisos meteorológicos oficiais do Brasil). Se a fonte não responder, NÃO inventamos alerta.
   O servidor não guarda a localização de ninguém: as chaves de cache são pontos arredondados, sem a pessoa. */

export const UA = 'Lembra/2.69 (+https://meulembra.com.br)';
export const FONTE = { tempo: 'MET Norway', cidade: 'OpenStreetMap', alerta: 'INMET' };
const MET = 'https://api.met.no/weatherapi/locationforecast/2.0/complete';
const NOM = 'https://nominatim.openstreetmap.org';
const INMET = 'https://apiprevmet3.inmet.gov.br/avisos/ativos';

const UF = { acre: 'AC', alagoas: 'AL', amapa: 'AP', amazonas: 'AM', bahia: 'BA', ceara: 'CE', 'distrito federal': 'DF', 'espirito santo': 'ES', goias: 'GO', maranhao: 'MA', 'mato grosso': 'MT', 'mato grosso do sul': 'MS', 'minas gerais': 'MG', para: 'PA', paraiba: 'PB', parana: 'PR', pernambuco: 'PE', piaui: 'PI', 'rio de janeiro': 'RJ', 'rio grande do norte': 'RN', 'rio grande do sul': 'RS', rondonia: 'RO', roraima: 'RR', 'santa catarina': 'SC', 'sao paulo': 'SP', sergipe: 'SE', tocantins: 'TO' };
export const semAcento = (s) => String(s || '').normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().trim();
export const ufDe = (estado, iso = '') => (/^BR-[A-Z]{2}$/.test(iso) ? iso.slice(3) : UF[semAcento(estado)] || '');
const arred = (x, passo) => Math.round(x / passo) * passo;
const num = (x) => (Number.isFinite(x) ? Math.round(x * 10) / 10 : null);
export const coordOk = (lat, lon) => Number.isFinite(lat) && Number.isFinite(lon) && Math.abs(lat) <= 90 && Math.abs(lon) <= 180;

/* cache: o da Cloudflare (por ponto do mundo) e, sem ele (testes), um mapa na memória */
const MEM = new Map();
export const limpaCache = () => MEM.clear(); // testes
function cacheDe() {
  const c = typeof caches !== 'undefined' && caches.default;
  return {
    async get(k) {
      if (c) { const r = await c.match(`https://cache.lembra.local/${k}`).catch(() => null); return r ? r.json().catch(() => null) : null; }
      const m = MEM.get(k); return m && m.ate > Date.now() ? m.v : null;
    },
    async put(k, v, seg) {
      if (c) await c.put(`https://cache.lembra.local/${k}`, new Response(JSON.stringify(v), { headers: { 'content-type': 'application/json', 'cache-control': `max-age=${Math.max(60, Math.round(seg))}` } })).catch(() => {});
      else { MEM.set(k, { v, ate: Date.now() + seg * 1000 }); if (MEM.size > 500) MEM.clear(); }
    },
  };
}

async function pega(f, url, ms = 8000) {
  const ac = typeof AbortController !== 'undefined' ? new AbortController() : null;
  const t = ac && setTimeout(() => ac.abort(), ms);
  try { const r = await f(url, { headers: { 'User-Agent': UA, Accept: 'application/json', 'Accept-Language': 'pt-BR' }, ...(ac ? { signal: ac.signal } : {}) }); return r; } finally { if (t) clearTimeout(t); }
}

/* ---------- previsão ---------- */
/** horário local "AAAA-MM-DD" e hora (0–23) de um instante, com o fuso da pessoa em minutos (ex.: -180) */
export const local = (ms, tz) => { const d = new Date(ms + tz * 60e3); return { dia: d.toISOString().slice(0, 10), h: d.getUTCHours() }; };

/** a MET dá o UV de céu limpo: as nuvens tiram parte dele (fórmula de Kasten–Czeplak, usada pela própria OMM) */
export const uvReal = (uv, nuvem) => (Number.isFinite(uv) ? uv * (1 - 0.75 * Math.pow(Math.min(100, Math.max(0, Number(nuvem) || 0)) / 100, 3.4)) : null);
/** transforma a resposta da MET Norway no formato compacto do app */
export function normaliza(met, { agora = Date.now(), tz = -180 } = {}) {
  const ts = met?.properties?.timeseries;
  if (!Array.isArray(ts) || !ts.length) return null;
  const linhas = ts.map((x) => {
    const d = x.data || {}, i = d.instant?.details || {}, n1 = d.next_1_hours, n6 = d.next_6_hours;
    return { ms: Date.parse(x.time), t: i.air_temperature, sens: i.apparent_air_temperature, umid: i.relative_humidity, vento: i.wind_speed, rajada: i.wind_speed_of_gust, dir: i.wind_from_direction, uv: i.ultraviolet_index_clear_sky, nuvem: i.cloud_area_fraction, nevoa: i.fog_area_fraction,
      s1: n1?.summary?.symbol_code || '', mm1: n1?.details?.precipitation_amount, p1: n1?.details?.probability_of_precipitation, tr1: n1?.details?.probability_of_thunder,
      s6: n6?.summary?.symbol_code || '', mm6: n6?.details?.precipitation_amount, max6: n6?.details?.air_temperature_max, min6: n6?.details?.air_temperature_min, p6: n6?.details?.probability_of_precipitation };
  }).filter((x) => Number.isFinite(x.ms));
  // agora: a hora cheia mais próxima (a previsão de 1 h que já começou)
  const cur = linhas.filter((x) => x.ms <= agora + 30 * 60e3).pop() || linhas[0];
  const kmh = (ms) => (Number.isFinite(ms) ? Math.round(ms * 3.6) : null);
  const atual = { t: num(cur.t), sens: num(cur.sens ?? cur.t), umid: num(cur.umid), vento: kmh(cur.vento), rajada: kmh(cur.rajada), dir: num(cur.dir), uv: num(uvReal(cur.uv, cur.nuvem)), nuvem: num(cur.nuvem), nevoa: num(cur.nevoa), simbolo: cur.s1 || cur.s6, mm: num(cur.mm1 ?? 0), prob: num(cur.p1 ?? cur.p6), trovao: num(cur.tr1), ms: cur.ms };
  const horas = linhas.filter((x) => x.ms >= cur.ms && x.ms < cur.ms + 36 * 3600e3 && x.s1).map((x) => ({ ms: x.ms, t: num(x.t), sens: num(x.sens ?? x.t), simbolo: x.s1, mm: num(x.mm1 ?? 0), prob: num(x.p1), trovao: num(x.tr1), uv: num(uvReal(x.uv, x.nuvem)), vento: kmh(x.vento), rajada: kmh(x.rajada) }));
  // dias (no fuso da pessoa): máxima/mínima, chuva somada, UV máximo e o tempo do meio do dia
  const D = new Map();
  for (const x of linhas) {
    const { dia, h } = local(x.ms, tz); const d = D.get(dia) || { dia, max: -99, min: 99, mm: 0, uv: 0, simbolo: '', sh: 99, horas: 0, trovao: 0 };
    if (Number.isFinite(x.t)) { d.max = Math.max(d.max, x.t); d.min = Math.min(d.min, x.t); }
    if (Number.isFinite(x.max6)) d.max = Math.max(d.max, x.max6); if (Number.isFinite(x.min6)) d.min = Math.min(d.min, x.min6);
    if (x.s1) { d.mm += x.mm1 || 0; d.horas++; } else if (x.s6 && Number.isFinite(x.mm6)) d.mm += x.mm6; // depois de ~2,5 dias a MET manda blocos de 6 h
    if (Number.isFinite(x.uv) && x.uv > 0) d.uv = Math.max(d.uv, uvReal(x.uv, x.nuvem));
    if (Number.isFinite(x.tr1)) d.trovao = Math.max(d.trovao, x.tr1);
    const s = x.s1 || x.s6; if (s && Math.abs(h - 13) < Math.abs(d.sh - 13)) { d.simbolo = s; d.sh = h; }
    D.set(dia, d);
  }
  const dias = [...D.values()].filter((d) => d.max > -99).slice(0, 8).map((d) => ({ dia: d.dia, max: num(d.max), min: num(d.min), mm: num(d.mm), uv: d.uv > 0 ? num(d.uv) : null, simbolo: d.simbolo, trovao: num(d.trovao) }));
  return { atual, horas, dias, atualizado: Date.parse(met.properties.meta?.updated_at) || agora, fonte: FONTE.tempo };
}

async function previsao(env, lat, lon, f, agora, tz) {
  const la = arred(lat, 0.02).toFixed(2), lo = arred(lon, 0.02).toFixed(2), k = `met:${la},${lo}`, C = cacheDe();
  let met = await C.get(k);
  if (!met) {
    const r = await pega(f, `${MET}?lat=${la}&lon=${lo}`).catch(() => null);
    if (!r || !r.ok) return null;
    met = await r.json().catch(() => null); if (!met) return null;
    const exp = Date.parse(r.headers?.get?.('expires') || '') || agora + 30 * 60e3;
    await C.put(k, met, Math.min(3600, Math.max(600, (exp - agora) / 1000)));
  }
  return normaliza(met, { agora, tz });
}

/* ---------- cidade ---------- */
export function cidadeDoNominatim(j) {
  const a = j?.address; if (!a) return null;
  const nome = a.city || a.town || a.municipality || a.village || a.city_district || a.county || '';
  if (!nome) return null;
  return { cidade: String(nome).slice(0, 60), uf: a.country_code === 'br' ? ufDe(a.state, a['ISO3166-2-lvl4']) : '', estado: String(a.state || '').slice(0, 40), pais: String(a.country_code || '').toUpperCase() };
}
async function cidadeDe(lat, lon, f) {
  const la = arred(lat, 0.05).toFixed(2), lo = arred(lon, 0.05).toFixed(2), k = `geo:${la},${lo}`, C = cacheDe();
  const c = await C.get(k); if (c) return c;
  const r = await pega(f, `${NOM}/reverse?lat=${arred(lat, 0.02).toFixed(2)}&lon=${arred(lon, 0.02).toFixed(2)}&format=jsonv2&zoom=10&addressdetails=1&accept-language=pt-BR`, 6000).catch(() => null);
  const v = r && r.ok ? cidadeDoNominatim(await r.json().catch(() => null)) : null;
  if (v) await C.put(k, v, 30 * 86400);
  return v;
}
/** busca de cidade (quando a pessoa prefere escolher): só no Brasil, até 6 resultados */
export async function buscaCidade(q, f = fetch) {
  const s = String(q || '').replace(/[^\p{L}\p{N} ,.'-]/gu, ' ').replace(/\s+/g, ' ').trim().slice(0, 60);
  if (s.length < 3) return [];
  const k = `busca:${semAcento(s)}`, C = cacheDe(), c = await C.get(k); if (c) return c;
  const r = await pega(f, `${NOM}/search?q=${encodeURIComponent(s)}&countrycodes=br&format=jsonv2&addressdetails=1&limit=8&accept-language=pt-BR`, 6000).catch(() => null);
  const j = r && r.ok ? await r.json().catch(() => []) : [];
  const vistos = new Set(), out = [];
  for (const x of Array.isArray(j) ? j : []) {
    const c0 = cidadeDoNominatim(x); const lat = Number(x.lat), lon = Number(x.lon);
    if (!c0 || !coordOk(lat, lon)) continue;
    const id = `${c0.cidade}|${c0.uf}`; if (vistos.has(id)) continue; vistos.add(id);
    out.push({ ...c0, lat: Math.round(lat * 100) / 100, lon: Math.round(lon * 100) / 100 });
    if (out.length >= 6) break;
  }
  if (out.length) await C.put(k, out, 7 * 86400);
  return out;
}

/* ---------- alertas oficiais (INMET) ---------- */
const NIVEL = (sev) => { const s = semAcento(sev); return /grande perigo|vermelh/.test(s) ? 'vermelho' : /perigo potencial|amarel/.test(s) ? 'amarelo' : /perigo|laranj/.test(s) ? 'laranja' : ''; };
const lista = (v) => (Array.isArray(v) ? v : typeof v === 'string' ? v.split(/\r?\n|;|(?<=\.)\s+(?=[A-ZÁÉÍÓÚ])/) : []).map((x) => String(x).replace(/<[^>]+>/g, '').trim()).filter(Boolean).slice(0, 6);
const quando = (a, pre) => { const iso = a[pre]; if (iso && !Number.isNaN(Date.parse(iso))) return Date.parse(iso); const d = a[`data_${pre}`], h = a[`hora_${pre}`]; if (d) { const t = Date.parse(`${String(d).slice(0, 10)}T${String(h || '00:00:00').slice(0, 8)}-03:00`); return Number.isNaN(t) ? null : t; } return null; };
/** ponto dentro do polígono (o INMET manda a área do aviso) — aceita GeoJSON, [[lon,lat],…] ou "lat,lon lat,lon" */
export function dentro(lat, lon, pol) {
  let pts = pol;
  try {
    if (typeof pts === 'string') { const s = pts.trim(); if (/^[[{]/.test(s)) pts = JSON.parse(s); else pts = s.split(/\s+/).map((p) => p.split(',').map(Number)).filter((p) => p.length === 2).map(([a, b]) => [b, a]); }
    if (pts && pts.type === 'Feature') pts = pts.geometry;
    if (pts && pts.type === 'Polygon') pts = pts.coordinates[0];
    if (pts && pts.type === 'MultiPolygon') return pts.coordinates.some((p) => dentro(lat, lon, p[0]));
    if (!Array.isArray(pts) || pts.length < 3) return false;
    let ins = false;
    for (let i = 0, j = pts.length - 1; i < pts.length; j = i++) {
      const [xi, yi] = pts[i], [xj, yj] = pts[j];
      if ((yi > lat) !== (yj > lat) && lon < ((xj - xi) * (lat - yi)) / (yj - yi) + xi) ins = !ins;
    }
    return ins;
  } catch { return false; }
}
/** os avisos que valem AGORA (ou mais tarde hoje) para o lugar da pessoa */
export function alertasPara(json, { lat, lon, cidade = '', uf = '', agora = Date.now() } = {}) {
  const todos = Array.isArray(json) ? json : [...(json?.hoje || []), ...(json?.futuro || []), ...(Array.isArray(json?.avisos) ? json.avisos : [])];
  const nc = semAcento(cidade), out = [], vistos = new Set();
  for (const a of todos) {
    if (!a || typeof a !== 'object') continue;
    const nivel = NIVEL(a.severidade || a.severidade_nome || a.nivel || a.aviso_cor || ''), ini = quando(a, 'inicio'), fim = quando(a, 'fim');
    if (!nivel || !fim || fim < agora || (ini && ini > agora + 36 * 3600e3)) continue; // vencido ou longe demais: não mostra
    const mun = semAcento(a.municipios || a.municipio || '');
    const pelaCidade = nc && uf && new RegExp(`(^|[,;(\\s])${nc.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}\\s*[-/(]\\s*${uf.toLowerCase()}\\b`).test(mun);
    const pelaArea = Number.isFinite(lat) && (a.poligono || a.polygon || a.geometria) ? dentro(lat, lon, a.poligono || a.polygon || a.geometria) : false;
    if (!pelaCidade && !pelaArea) continue;
    const id = String(a.id_aviso || a.id || `${a.descricao}-${ini}`).slice(0, 40);
    if (vistos.has(id)) continue; vistos.add(id);
    out.push({ id, nivel, evento: String(a.descricao || a.evento || 'Aviso meteorológico').replace(/<[^>]+>/g, '').slice(0, 60), inicio: ini, fim, riscos: lista(a.riscos), instrucoes: lista(a.instrucoes), area: cidade && uf ? `${cidade} (${uf})` : String(a.estados || '').slice(0, 80), fonte: FONTE.alerta, link: 'https://alertas2.inmet.gov.br' });
  }
  const peso = { vermelho: 3, laranja: 2, amarelo: 1 };
  return out.sort((a, b) => peso[b.nivel] - peso[a.nivel] || a.inicio - b.inicio).slice(0, 3);
}
async function alertas(f, onde, agora) {
  const C = cacheDe(); let j = await C.get('inmet:ativos'), ok = !!j;
  if (!j) {
    const r = await pega(f, INMET, 7000).catch(() => null);
    j = r && r.ok ? await r.json().catch(() => null) : null; ok = !!j;
    await C.put('inmet:ativos', j || { falhou: true }, j ? 600 : 180);
  }
  if (!ok || j.falhou) return { lista: [], ok: false };
  return { lista: alertasPara(j, { ...onde, agora }), ok: true };
}

/** a rota /clima: { lat, lon, tz, cidade?, uf? } → { tempo, onde, alertas } */
export async function clima(env, { lat, lon, tz = -180, cidade = '', uf = '' } = {}, f = fetch, agora = Date.now()) {
  lat = Number(lat); lon = Number(lon); tz = Number.isFinite(Number(tz)) ? Math.max(-720, Math.min(840, Number(tz))) : -180;
  if (!coordOk(lat, lon)) return { ok: false, error: 'Localização inválida.' };
  const [tempo, onde0] = await Promise.all([previsao(env, lat, lon, f, agora, tz), cidade ? null : cidadeDe(lat, lon, f)]);
  if (!tempo) return { ok: false, error: 'A previsão do tempo não respondeu agora. Tenta de novo daqui a pouco.' };
  const onde = cidade ? { cidade: String(cidade).slice(0, 60), uf: String(uf || '').slice(0, 2).toUpperCase() } : onde0 || { cidade: '', uf: '' };
  const al = await alertas(f, { lat, lon, cidade: onde.cidade, uf: onde.uf }, agora);
  return { ok: true, tempo, onde, alertas: al.lista, alertasOk: al.ok, em: agora };
}
