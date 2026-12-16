/* Treina o classificador do Lembra Intelligence em CPU (Node, sem dependências) e exporta assets/intel/modelo.json.
   Uso: node scripts/intel/treina.mjs --dados dist-intel/dados.json [--D 8192] [--epocas 25] [--semente 7]
   Ajusta vocabulário/IDF e pesos SÓ no treino; temperatura na calibração; limiares na validação. */
import fs from 'fs';
import crypto from 'crypto';
import { vetoriza } from '../../js/intel/vetor.js';
import { prepara } from '../../js/intel/texto.js';
import { FORMATO } from '../../js/intel/modelo.js';

const arg = (k, d) => { const i = process.argv.indexOf(`--${k}`); return i > 0 ? process.argv[i + 1] : d; };
const DADOS = arg('dados', 'dist-intel/dados.json'), D = Number(arg('D', 8192)), EPOCAS = Number(arg('epocas', 25)), SEM = Number(arg('semente', 7)), SAIDA = arg('saida', 'assets/intel/modelo.json');
const { resumo, exemplos } = JSON.parse(fs.readFileSync(DADOS, 'utf8'));
let a = SEM >>> 0; const R = () => { a = (a + 0x6D2B79F5) >>> 0; let t = a; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
const N = (t) => prepara(t).n;
const part = (p) => exemplos.filter((e) => e.particao === p).map((e) => ({ ...e, n: N(e.texto) }));
const treino = part('treino'), val = part('validacao'), cal = part('calibracao');

// IDF só do treino
const df = new Float64Array(D);
for (const e of treino) for (const k of vetoriza(e.n, D).keys()) df[k]++;
const idf = new Float64Array(D).map((_, k) => Math.log((treino.length + 1) / (df[k] + 1)) + 1);
const idfMin = Math.min(...idf), idfMax = Math.max(...idf);
const idfQ = Uint8Array.from(idf, (v) => Math.round(((v - idfMin) / (idfMax - idfMin)) * 255));
const idfUsado = Float32Array.from(idfQ, (q) => idfMin + (q / 255) * (idfMax - idfMin)); // treina com o IDF quantizado (paridade com o aparelho)

function treinaTarefa(campo) {
  const rotulos = [...new Set(exemplos.map((e) => e[campo]))].sort();
  const K = rotulos.length, W = new Float64Array(K * D), b = new Float64Array(K);
  const mW = new Float64Array(K * D), vW = new Float64Array(K * D), mb = new Float64Array(K), vb = new Float64Array(K);
  const X = treino.map((e) => ({ x: vetoriza(e.n, D, idfUsado), y: rotulos.indexOf(e[campo]) }));
  // peso por classe (classes pequenas não somem)
  const cont = new Array(K).fill(0); X.forEach((e) => cont[e.y]++);
  const pc = cont.map((c) => (c ? X.length / (K * c) : 0));
  const lr = 0.03, l2 = 1e-5, b1 = 0.9, b2 = 0.999; let passo = 0;
  for (let ep = 0; ep < EPOCAS; ep++) {
    const ordem = X.map((_, i) => i).sort(() => R() - 0.5);
    for (const i of ordem) {
      const { x, y } = X[i]; passo++;
      const z = new Float64Array(K); for (let k = 0; k < K; k++) { let s = b[k]; for (const [j, v] of x) s += W[k * D + j] * v; z[k] = s; }
      const mx = Math.max(...z); let S = 0; const p = z.map((v) => { const e = Math.exp(v - mx); S += e; return e; }).map((v) => v / S);
      const c1 = 1 - b1 ** passo, c2 = 1 - b2 ** passo;
      for (let k = 0; k < K; k++) {
        const g = (p[k] - (k === y ? 1 : 0)) * pc[y];
        mb[k] = b1 * mb[k] + (1 - b1) * g; vb[k] = b2 * vb[k] + (1 - b2) * g * g; b[k] -= lr * (mb[k] / c1) / (Math.sqrt(vb[k] / c2) + 1e-8);
        for (const [j, v] of x) { const idx = k * D + j; const gg = g * v + l2 * W[idx]; mW[idx] = b1 * mW[idx] + (1 - b1) * gg; vW[idx] = b2 * vW[idx] + (1 - b2) * gg * gg; W[idx] -= lr * (mW[idx] / c1) / (Math.sqrt(vW[idx] / c2) + 1e-8); }
      }
    }
  }
  // quantiza int8 por classe
  const escalas = [], q = new Int8Array(K * D);
  for (let k = 0; k < K; k++) { let m = 0; for (let j = 0; j < D; j++) m = Math.max(m, Math.abs(W[k * D + j])); const e = m / 127 || 1; escalas.push(e); for (let j = 0; j < D; j++) q[k * D + j] = Math.round(W[k * D + j] / e); }
  const logits = (n) => { const x = vetoriza(n, D, idfUsado); return rotulos.map((_, k) => { let s = b[k]; for (const [j, v] of x) s += q[k * D + j] * escalas[k] * v; return s; }); };
  const probs = (z, T) => { const zz = z.map((v) => v / T); const mx = Math.max(...zz); let S = 0; const e = zz.map((v) => { const x = Math.exp(v - mx); S += x; return x; }); return e.map((v) => v / S); };
  // temperatura: menor NLL na calibração
  const Zc = cal.map((e) => ({ z: logits(e.n), y: rotulos.indexOf(e[campo]) })).filter((e) => e.y >= 0);
  let melhorT = 1, melhorNLL = Infinity;
  for (let T = 0.3; T <= 6; T += 0.05) { const nll = Zc.reduce((s, e) => s - Math.log(Math.max(1e-12, probs(e.z, T)[e.y])), 0) / (Zc.length || 1); if (nll < melhorNLL) { melhorNLL = nll; melhorT = Math.round(T * 100) / 100; } }
  // limiar: na validação, custo de erro aceito = 4× o de abster
  const Zv = val.map((e) => ({ p: probs(logits(e.n), melhorT), y: rotulos.indexOf(e[campo]) })).filter((e) => e.y >= 0);
  const margem = 0.1; let melhorL = 0.5, melhorScore = -Infinity;
  for (let L = 0.3; L <= 0.96; L += 0.02) {
    let ok = 0, ruim = 0;
    for (const e of Zv) { const o = e.p.map((v, k) => [v, k]).sort((x, y) => y[0] - x[0]); if (o[0][0] >= L && o[0][0] - o[1][0] >= margem) { if (o[0][1] === e.y) ok++; else ruim++; } }
    const sc = (ok - 4 * ruim) / (Zv.length || 1); if (sc > melhorScore) { melhorScore = sc; melhorL = Math.round(L * 100) / 100; }
  }
  return { rotulos, pesos: Buffer.from(q.buffer).toString('base64'), escalas: escalas.map((x) => +x.toPrecision(7)), vies: [...b].map((x) => +x.toPrecision(7)), temperatura: melhorT, limiar: melhorL, margem, nllCalibracao: +melhorNLL.toFixed(4) };
}
const t0 = Date.now();
const tarefas = { ato: treinaTarefa('ato'), dominio: treinaTarefa('dominio') };
const idfJ = { q: Buffer.from(idfQ).toString('base64'), min: +idfMin.toPrecision(7), max: +idfMax.toPrecision(7) };
const corpo = JSON.stringify({ D, tarefas, idf: idfJ });
const checksum = crypto.createHash('sha256').update(corpo).digest('hex');
const dadosId = crypto.createHash('sha256').update(fs.readFileSync(DADOS)).digest('hex').slice(0, 16);
const versao = `1.0.0+${checksum.slice(0, 8)}`;
const modelo = { formato: FORMATO, versao, D, tarefas, idf: idfJ, checksum };
fs.mkdirSync(SAIDA.replace(/\/[^/]+$/, ''), { recursive: true });
fs.writeFileSync(SAIDA, JSON.stringify(modelo));
const tam = fs.statSync(SAIDA).size;
const manifesto = { formato: FORMATO, versao, arquivo: SAIDA.split('/').pop(), bytes: tam, sha256Arquivo: crypto.createHash('sha256').update(fs.readFileSync(SAIDA)).digest('hex'), checksumPesos: checksum, D, hiper: { epocas: EPOCAS, lr: 0.03, l2: 1e-5, otimizador: 'adam', ngramas: 'palavras 1-2, letras 3-5', hashing: 'FNV-1a 32 bits com sinal' }, semente: SEM, dados: { sha256_16: dadosId, ...resumo }, comando: `node scripts/intel/gera-dados.mjs --semente ${resumo.semente} --por-familia ${resumo.porFamilia} && node scripts/intel/treina.mjs --D ${D} --epocas ${EPOCAS} --semente ${SEM}`, tarefas: Object.fromEntries(Object.entries(tarefas).map(([k, t]) => [k, { rotulos: t.rotulos, temperatura: t.temperatura, limiar: t.limiar, margem: t.margem, nllCalibracao: t.nllCalibracao }])), segundosTreino: Math.round((Date.now() - t0) / 1000) };
fs.writeFileSync(SAIDA.replace(/[^/]+$/, 'manifesto.json'), JSON.stringify(manifesto, null, 1));
console.log(JSON.stringify({ versao, bytes: tam, ...manifesto.tarefas, segundos: manifesto.segundosTreino }, null, 1));
