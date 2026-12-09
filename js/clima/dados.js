/* Clima — dados de cada pessoa: onde ela está (aproximado), a última previsão e a memória dos recados.
   - Tudo fica NO APARELHO e separado por conta (a chave leva o id da pessoa): duas contas no mesmo celular não se misturam.
   - A localização é arredondada (~1 km) antes de guardar e de enviar; o servidor não guarda nada.
   - Sem permissão, nada trava: dá para escolher a cidade ou deixar o cartão de lado. */
import { mensagemAmigavel } from '../erro-amigavel.js';
import { store } from '../store.js';
import { api } from '../avisos.js';

const uid = () => store.user?.uid || 'local';
const K = (n) => `lembra.clima.${n}.${uid()}`;
const ler = (n, d = null) => { try { const v = JSON.parse(localStorage.getItem(K(n)) || 'null'); return v ?? d; } catch { return d; } };
const grava = (n, v) => { try { if (v == null) localStorage.removeItem(K(n)); else localStorage.setItem(K(n), JSON.stringify(v)); } catch { /* sem espaço: segue sem guardar */ } };
const r2 = (x) => Math.round(Number(x) * 100) / 100;
const CACHE = 30 * 60e3, MIN_REFRESH = 60e3;

/** { modo: 'gps' | 'manual', lat, lon, cidade, uf, em } | { modo: 'nao', ate } | null (ainda não decidiu) */
export const lugar = () => ler('lugar');
export const decidiu = () => { const l = lugar(); return !!l && (l.modo !== 'nao' || (l.ate || 0) > Date.now()); };
export const ativo = () => { const l = lugar(); return !!l && l.modo !== 'nao'; };
export const dados = () => ler('dados');
/** "agora não": o convite volta em 7 dias (não insiste) */
export const adia = () => { grava('lugar', { modo: 'nao', ate: Date.now() + 7 * 864e5 }); avisa(); };
export function desliga() { grava('lugar', { modo: 'nao', ate: Date.now() + 3650 * 864e5 }); grava('dados', null); avisa(); }

export async function permissao() {
  try { const s = await navigator.permissions?.query({ name: 'geolocation' }); return s?.state || '?'; } catch { return '?'; }
}
/** pede a posição ao aparelho (precisão baixa: basta a cidade; economiza bateria) */
export function posicao({ timeout = 12000 } = {}) {
  return new Promise((ok, erro) => {
    if (!navigator.geolocation) return erro(Object.assign(new Error('Seu aparelho não informa a localização.'), { code: 'sem-gps' }));
    navigator.geolocation.getCurrentPosition((p) => ok({ lat: r2(p.coords.latitude), lon: r2(p.coords.longitude) }), (e) => erro(Object.assign(new Error(e?.code === 1 ? 'Sem permissão de localização. Você pode escolher a cidade.' : 'Não consegui achar sua localização agora. Tenta de novo ou escolha a cidade.'), { code: e?.code === 1 ? 'negado' : 'gps' })), { enableHighAccuracy: false, timeout, maximumAge: 20 * 60e3 });
  });
}
export async function usaGps() {
  const p = await posicao();
  grava('lugar', { modo: 'gps', ...p, em: Date.now() });
  return atualiza({ forca: true });
}
export function usaCidade(c) {
  if (!c || !Number.isFinite(Number(c.lat))) return null;
  grava('lugar', { modo: 'manual', lat: r2(c.lat), lon: r2(c.lon), cidade: String(c.cidade || '').slice(0, 60), uf: String(c.uf || '').slice(0, 2), em: Date.now() });
  return atualiza({ forca: true });
}
export const buscaCidade = async (q) => (await api('/clima/busca', { q: String(q || '').slice(0, 60) })).cidades || [];

let voo = null, ultimoErro = null;
export const erro = () => ultimoErro;
function avisa() { try { window.dispatchEvent(new CustomEvent('lembra:clima')); } catch { /* fora do navegador */ } }
/**
 * busca a previsão se precisar: cache de 30 min por lugar; "atualizar" manual no máximo 1x por minuto;
 * quem usa o GPS e já deu permissão tem a posição renovada a cada 1 h (a pessoa pode ter viajado).
 */
export async function atualiza({ forca = false } = {}) {
  let l = lugar(); if (!l || l.modo === 'nao') return null;
  const c = dados(), mesmo = c && c.lugar && Math.abs(c.lugar.lat - l.lat) < 0.03 && Math.abs(c.lugar.lon - l.lon) < 0.03;
  if (c && mesmo && Date.now() - c.em < (forca ? MIN_REFRESH : CACHE)) return c;
  if (voo) return voo;
  voo = (async () => {
    try {
      if (l.modo === 'gps' && Date.now() - (l.em || 0) > 3600e3 && (await permissao()) === 'granted') {
        const p = await posicao({ timeout: 8000 }).catch(() => null);
        if (p) { l = { ...l, ...p, em: Date.now() }; grava('lugar', l); }
      }
      const r = await api('/clima', { ws: '', lat: l.lat, lon: l.lon, tz: -new Date().getTimezoneOffset(), cidade: l.modo === 'manual' ? l.cidade : '', uf: l.modo === 'manual' ? l.uf : '' });
      if (!r?.ok) throw new Error(r?.error || 'A previsão não respondeu agora.');
      const novo = { ...r, em: Date.now(), lugar: { lat: l.lat, lon: l.lon } };
      grava('dados', novo); ultimoErro = null; avisa();
      return novo;
    } catch (e) { ultimoErro = e.code === 'sem-rede' ? 'Sem internet: mostrando a última previsão.' : mensagemAmigavel(e, 'A previsão não respondeu agora.'); avisa(); return c || null; } finally { voo = null; }
  })();
  return voo;
}

/* ---------- memória dos recados (não repetir, respeitar o que a pessoa dispensou) ---------- */
export const memoria = () => ler('mem', { vistos: {}, tpls: [], frases: [], fora: {}, util: {} });
function guardaMem(m) {
  const agora = Date.now();
  for (const [k, t] of Object.entries(m.vistos || {})) if (t < agora - 4 * 864e5) delete m.vistos[k];
  m.tpls = (m.tpls || []).slice(-12); m.frases = (m.frases || []).slice(-10);
  grava('mem', m);
}
/** marca que um recado/frase foi mostrado (uma vez por dia por recado) */
export function mostrou({ chave, tpl, frase } = {}) {
  const m = memoria(), hoje = new Date().toDateString();
  if (m.ultimoDia === hoje && m.ultimo === (chave || frase)) return;
  if (chave) m.vistos[chave] = Date.now();
  if (tpl) m.tpls.push(tpl);
  if (frase) m.frases.push(frase);
  m.ultimo = chave || frase; m.ultimoDia = hoje; guardaMem(m);
}
/** "não ajudou": esse tipo de recado (fenômeno + compromisso) perde força; duas vezes e ele some */
export function dispensa({ fen, cat, chave } = {}) {
  const m = memoria(), k = `${fen}:${cat}`; m.fora[k] = Math.min(3, (m.fora[k] || 0) + 1); if (chave) m.vistos[chave] = Date.now() + 864e5 * 2; guardaMem(m);
}
/** tocou no recado e abriu o compromisso: conta como útil (desfaz uma dispensa antiga) */
export function util({ fen, cat } = {}) { const m = memoria(), k = `${fen}:${cat}`; m.util[k] = (m.util[k] || 0) + 1; if (m.fora[k]) m.fora[k] -= 1; guardaMem(m); }
/** a frase do cartão fica a mesma durante a janela (não troca a cada redesenho); a próxima janela evita as últimas */
export function fraseFixa(slot, gera) {
  const m = memoria();
  if (m.cur && m.cur.slot === slot) return m.cur;
  const f = gera(m.frases || []); if (!f) return null;
  m.cur = { slot, id: f.id, texto: f.texto }; m.frases = [...(m.frases || []), f.id]; guardaMem(m);
  return m.cur;
}
