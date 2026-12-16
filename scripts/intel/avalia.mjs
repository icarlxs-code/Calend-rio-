/* Avalia o Lembra Intelligence na partição de TESTE (famílias que o treino nunca viu).
   A = caminho atual do chat (ehConsulta + cerebro.planeja), B = só regras, C = regras + modelo (híbrido), M = só modelo.
   Uso: node scripts/intel/avalia.mjs --dados dist-intel/dados.json [--saida docs/dev/intel-avaliacao.json] */
import fs from 'fs';
import { performance } from 'perf_hooks';
import { prepara } from '../../js/intel/texto.js';
import { analisaFrase, ATO_PUBLICO } from '../../js/intel/regras.js';
import { interpreta } from '../../js/intel/plano.js';
import { carregaModelo } from '../../js/intel/modelo.js';
import { ehConsulta } from '../../js/intencao.js';
import { planeja } from '../../js/cerebro.js';

const arg = (k, d) => { const i = process.argv.indexOf(`--${k}`); return i > 0 ? process.argv[i + 1] : d; };
const DADOS = arg('dados', 'dist-intel/dados.json'), SAIDA = arg('saida', 'docs/dev/intel-avaliacao.json'), MOD = arg('modelo', 'assets/intel/modelo.json');
const teste = JSON.parse(fs.readFileSync(DADOS, 'utf8')).exemplos.filter((e) => e.particao === 'teste');
const rel = { hoje: '2026-12-16', agoraMin: 16 * 60 };
const bruto = fs.readFileSync(MOD, 'utf8');
let t0 = performance.now(); const modelo = await carregaModelo(JSON.parse(bruto)); const frioCarga = performance.now() - t0;

const ABST = '∅';
const predA = (t) => { if (ehConsulta(t)) return 'consulta'; const p = planeja(t, { hoje: rel.hoje, agora: rel.agoraMin }); return p && (p.acoes.length || p.ajustes.length) ? 'pedido' : ABST; };
const regraFina = (t) => { const pr = prepara(t); const T = analisaFrase(pr, rel); return { pr, ato: T[0]?.ato || 'desconhecido' }; };
const predB = (t) => { const a = regraFina(t).ato; return a === 'desconhecido' ? ABST : a; };
const predM = (t) => { const m = modelo.preve('ato', prepara(t).n); return m.aceito ? m.rotulo : ABST; };
const predC = (t) => { const { pr, ato } = regraFina(t); if (ato !== 'desconhecido') return ato; const m = modelo.preve('ato', pr.n); return m.aceito ? m.rotulo : ABST; };
const pub = (a) => (a === ABST || a === 'desconhecido' ? 'desconhecido' : ATO_PUBLICO[a] || a);

function metricas(pares, classes) {
  const conf = {}; classes.forEach((c) => { conf[c] = {}; [...classes, ABST].forEach((d) => { conf[c][d] = 0; }); });
  // abster numa frase sem sentido (rótulo desconhecido) é o acerto esperado
  pares = pares.map(([y, p]) => [y, p === ABST && y === 'desconhecido' ? 'desconhecido' : p]);
  for (const [y, p] of pares) if (conf[y]) conf[y][p in conf[y] ? p : ABST]++;
  const porClasse = {};
  let somaF = 0, nF = 0;
  for (const c of classes) {
    const tp = conf[c][c], fn = Object.entries(conf[c]).reduce((s, [d, v]) => s + (d === c ? 0 : v), 0), fp = classes.reduce((s, y) => s + (y === c ? 0 : conf[y][c]), 0);
    const P = tp + fp ? tp / (tp + fp) : 0, R = tp + fn ? tp / (tp + fn) : 0, F = P + R ? (2 * P * R) / (P + R) : 0;
    if (tp + fn) { somaF += F; nF++; }
    porClasse[c] = { suporte: tp + fn, precisao: +P.toFixed(3), revocacao: +R.toFixed(3), f1: +F.toFixed(3) };
  }
  const cobertos = pares.filter(([, p]) => p !== ABST && p !== 'desconhecido'), acertos = pares.filter(([y, p]) => y === p).length;
  const erradosAceitos = cobertos.filter(([y, p]) => y !== p).length;
  return { n: pares.length, macroF1: +(somaF / (nF || 1)).toFixed(3), acuracia: +(acertos / pares.length).toFixed(3), cobertura: +(cobertos.length / pares.length).toFixed(3), precisaoNoCoberto: +(cobertos.length ? (cobertos.length - erradosAceitos) / cobertos.length : 0).toFixed(3), erradosAceitos, porClasse, confusao: conf };
}
const FINAS = [...new Set(teste.map((e) => e.ato))].sort();
const PUBS = [...new Set(FINAS.map(pub))].sort();
const sist = { A: predA, B: predB, C: predC, M: predM };
const resultado = { dados: DADOS, nTeste: teste.length, familiasTeste: [...new Set(teste.map((e) => e.familia))].length, modelo: { versao: modelo.versao, bytes: Buffer.byteLength(bruto) }, fino: {}, publico: {} };
for (const [k, f] of Object.entries(sist)) {
  const pr = teste.map((e) => [e.ato, f(e.texto)]);
  if (k !== 'A') resultado.fino[k] = metricas(pr, FINAS);
  resultado.publico[k] = metricas(pr.map(([y, p]) => [pub(y), pub(p)]), PUBS);
}
// calibração do modelo (todas as previsões, aceitas ou não): Brier multiclasse e ECE com 10 faixas
const mt = modelo; const rot = JSON.parse(bruto).tarefas.ato.rotulos;
let brier = 0; const faixas = Array.from({ length: 10 }, () => ({ n: 0, conf: 0, acc: 0 }));
for (const e of teste) { const m = mt.preve('ato', prepara(e.texto).n); const y = rot.indexOf(e.ato); m.probs.forEach((p, k) => { brier += (p - (k === y ? 1 : 0)) ** 2; }); const b = Math.min(9, Math.floor(m.p * 10)); faixas[b].n++; faixas[b].conf += m.p; faixas[b].acc += m.rotulo === e.ato ? 1 : 0; }
const ece = faixas.reduce((s, f) => s + (f.n ? (f.n / teste.length) * Math.abs(f.acc / f.n - f.conf / f.n) : 0), 0);
resultado.calibracao = { brier: +(brier / teste.length).toFixed(4), ece10: +ece.toFixed(4), faixas: faixas.map((f, i) => ({ faixa: `${i / 10}-${(i + 1) / 10}`, n: f.n, confMedia: f.n ? +(f.conf / f.n).toFixed(3) : null, acerto: f.n ? +(f.acc / f.n).toFixed(3) : null })) };
// latência: mensagem de ~300 caracteres pelo caminho completo (preparo + regras + plano + modelo)
const base = 'amanhã preciso abastecer a moto de manhã, pagar a internet de 120 reais e levar a Helena ao médico às 9, depois passar no mercado comprar pão e leite e lembrar de ligar pro contador sobre o imposto, e sexta tem reunião às 10 com o pessoal do projeto novo e dentista às 14 ';
const txt = base.slice(0, 300);
t0 = performance.now(); { const pr = prepara(txt); interpreta(txt, rel, {}); modelo.preve('ato', pr.n); } const frioPrimeira = performance.now() - t0;
const tempos = [];
for (let i = 0; i < 300; i++) { const s = performance.now(); const pr = prepara(txt + i); interpreta(txt + i, rel, {}); modelo.preve('ato', pr.n); tempos.push(performance.now() - s); }
tempos.sort((a, b) => a - b);
resultado.latenciaMs = { caracteres: txt.length, frioCargaModelo: +frioCarga.toFixed(1), frioPrimeiraMensagem: +frioPrimeira.toFixed(1), p50: +tempos[150].toFixed(2), p95: +tempos[285].toFixed(2), maquina: `${process.platform} node ${process.version}` };
fs.writeFileSync(SAIDA, JSON.stringify(resultado, null, 1));
const linha = (k, r) => `${k}  macroF1 ${r.macroF1}  acurácia ${r.acuracia}  cobertura ${r.cobertura}  precisão no coberto ${r.precisaoNoCoberto}  erros aceitos ${r.erradosAceitos}`;
console.log(`teste: ${teste.length} exemplos de ${resultado.familiasTeste} famílias nunca vistas`);
console.log('--- atos públicos (consulta/pedido/relato/correcao/outro)'); for (const k of 'ABCM') console.log(linha(k, resultado.publico[k]));
console.log('--- atos finos'); for (const k of 'BCM') console.log(linha(k, resultado.fino[k]));
console.log('calibração', resultado.calibracao.brier, resultado.calibracao.ece10, 'latência', JSON.stringify(resultado.latenciaMs));
