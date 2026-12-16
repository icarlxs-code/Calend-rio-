/* Lembra Intelligence · classificador local (linear, pesos int8), carregado sob demanda
   - Só aceita o arquivo se versão, dimensões, rótulos e checksum SHA-256 baterem com o manifesto. Nada de código no arquivo.
   - Sem arquivo (modo avião sem cache, checksum errado): o motor segue só com as regras.
   - Devolve probabilidade calibrada (temperatura ajustada numa partição própria) e "aceito" só acima do limiar por tarefa. */
import { vetoriza } from './vetor.js';

export const FORMATO = 'lembra-intel-modelo/1';
const MAX_D = 1 << 16, MAX_K = 32;

const b64 = (s) => { if (typeof atob === 'function') { const bin = atob(s); const u = new Uint8Array(bin.length); for (let i = 0; i < bin.length; i++) u[i] = bin.charCodeAt(i); return u; } return new Uint8Array(Buffer.from(s, 'base64')); };
export async function sha256Hex(texto) {
  const dados = new TextEncoder().encode(texto);
  const h = await globalThis.crypto.subtle.digest('SHA-256', dados);
  return [...new Uint8Array(h)].map((x) => x.toString(16).padStart(2, '0')).join('');
}

/* valida o JSON do modelo; devolve um objeto com preve() ou lança erro tipado */
export async function carregaModelo(json, { checksumEsperado = null } = {}) {
  if (!json || typeof json !== 'object' || json.formato !== FORMATO) throw Object.assign(new Error('formato incompatível'), { codigo: 'FORMATO' });
  const { D, tarefas } = json;
  if (!Number.isInteger(D) || D < 64 || D > MAX_D) throw Object.assign(new Error('dimensão inválida'), { codigo: 'DIMENSAO' });
  const corpo = JSON.stringify({ D, tarefas, idf: json.idf });
  const soma = await sha256Hex(corpo);
  if (soma !== json.checksum || (checksumEsperado && soma !== checksumEsperado)) throw Object.assign(new Error('checksum não confere'), { codigo: 'CHECKSUM' });
  const idfQ = b64(json.idf.q), idf = new Float32Array(D);
  for (let i = 0; i < D; i++) idf[i] = json.idf.min + (idfQ[i] / 255) * (json.idf.max - json.idf.min);
  const T = {};
  for (const [nome, t] of Object.entries(tarefas)) {
    const K = t.rotulos.length;
    if (!K || K > MAX_K || t.escalas.length !== K || t.vies.length !== K) throw Object.assign(new Error('rótulos inválidos'), { codigo: 'ROTULOS' });
    const q = new Int8Array(b64(t.pesos).buffer);
    if (q.length !== K * D) throw Object.assign(new Error('pesos com tamanho errado'), { codigo: 'PESOS' });
    T[nome] = { ...t, q, K };
  }
  return {
    versao: json.versao, D, checksum: soma,
    preve(tarefa, n) {
      const t = T[tarefa]; if (!t) return null;
      const x = vetoriza(n, D, idf);
      const z = new Float64Array(t.K);
      for (let k = 0; k < t.K; k++) { let s = t.vies[k]; const off = k * D, e = t.escalas[k]; for (const [i, v] of x) s += t.q[off + i] * e * v; z[k] = s / t.temperatura; }
      const mx = Math.max(...z); let soma2 = 0; const p = [...z].map((v) => { const e = Math.exp(v - mx); soma2 += e; return e; }).map((v) => v / soma2);
      const ord = p.map((v, k) => [v, k]).sort((a, b) => b[0] - a[0]);
      const [p1, k1] = ord[0], p2 = ord[1]?.[0] ?? 0;
      const rotulo = t.rotulos[k1];
      const aceito = p1 >= t.limiar && p1 - p2 >= t.margem && rotulo !== 'desconhecido';
      return { rotulo, p: Math.round(p1 * 1000) / 1000, segundo: t.rotulos[ord[1]?.[1]], p2: Math.round(p2 * 1000) / 1000, aceito, probs: p };
    },
  };
}

/* no app: busca o arquivo (cacheado pelo service worker) só quando o assistente abre; qualquer falha → null (regras seguem) */
let prom = null;
export function modeloDoApp(url = './assets/intel/modelo.json') {
  if (!prom) prom = (async () => {
    try {
      const r = await fetch(url, { cache: 'force-cache' }); if (!r.ok) return null;
      return await carregaModelo(await r.json());
    } catch (e) { console.warn('intel: modelo indisponível, sigo com as regras', e?.codigo || e?.message); return null; }
  })();
  return prom;
}
export const _zeraCache = () => { prom = null; };
