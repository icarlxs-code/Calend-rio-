/* Retrospectiva — plano (storyboard em números). Decide quais cenas entram (só as que têm dados reais),
   quanto dura cada uma, onde estão os "beats" e quais sons tocam em cada beat.
   Imagem (motor.js) e som (som.js) leem os MESMOS beats: mover um beat aqui move a animação e o som juntos. */
import { MESES } from './dados.js';

export const W = 1080, H = 1920, FPS = 60, TR = 0.6, BPM = 120;
export const COR = { tinta: '#16161C', creme: '#FFF8F3', laranja: '#FF6B1A', laranja2: '#E85A0C', brasa: '#C2410C', areia: '#FFE2CE', pessego: '#FFB37A' };

/* notas (Hz) em Ré maior: todo som com altura fica no tom */
export const N = { A2: 110, B2: 123.47, D3: 146.83, E3: 164.81, Fs3: 185, G2: 98, G3: 196, A3: 220, B3: 246.94, Cs4: 277.18, D4: 293.66, E4: 329.63, Fs4: 369.99, A4: 440, B4: 493.88, D5: 587.33, E5: 659.25, Fs5: 739.99, A5: 880, B5: 987.77, D6: 1174.66 };
const ACORDES = { D: [N.D3, N.A3, N.D4, N.Fs4], Bm: [N.B2, N.Fs3, N.B3, N.D4], G: [N.G2, N.D3, N.G3, N.B3], A: [N.A2, N.E3, N.A3, N.Cs4] };
const ESCALA = [N.D5, N.E5, N.Fs5, N.A5, N.B5, N.D6];

/* ---------- geometria compartilhada (motor desenha, plano usa para as máscaras de transição) ---------- */
export const GEO = {
  ano: (i) => ({ x: 540 + (i - 1.5) * 236, y: 880, w: 214, h: 284 }),
  barra: (i) => { const x0 = 120, w = 52, gap = (840 - 12 * w) / 11; return { x: x0 + i * (w + gap), w, base: 1330, alt: 690 }; },
  /** treemap (fatias alternadas) das categorias numa área */
  treemap(cats, area = { x: 100, y: 440, w: 880, h: 940 }) {
    const lista = cats.slice(0, 5), total = lista.reduce((a, c) => a + c.n, 0) || 1, out = [];
    let { x, y, w, h } = area, resto = total;
    lista.forEach((c, i) => {
      const ult = i === lista.length - 1, f = ult ? 1 : c.n / resto, hor = w >= h;
      const r = hor ? { x, y, w: w * f, h } : { x, y, w, h: h * f };
      out.push({ ...r, cat: c, pct: Math.round((100 * c.n) / total) });
      if (hor) { x += r.w; w -= r.w; } else { y += r.h; h -= r.h; }
      resto -= c.n;
    });
    const G = 14; return out.map((r) => ({ ...r, x: r.x + G / 2, y: r.y + G / 2, w: Math.max(0, r.w - G), h: Math.max(0, r.h - G) }));
  },
  serie(vals, area = { x: 130, y: 560, w: 820, h: 560 }) {
    const v = vals.length >= 2 ? vals : [0, ...(vals.length ? vals : [0])], mx = Math.max(1, ...v);
    return v.map((y, i) => ({ x: area.x + (area.w * i) / (v.length - 1), y: area.y + area.h - (area.h * y) / mx }));
  },
  xp: { x: 140, y: 1170, w: 800, h: 44 },
};

/* ---------- as cenas ---------- */
const C = COR;
/* cada cue: { b: beat, off: deslocamento, tipo, gain, pan, args, rep/passo (sequência), visual (o que acontece na tela), curva } */
export const CENAS = [
  {
    id: 'abertura', dur: 6, fundo: C.tinta, acorde: 'D', perc: false, cond: () => true,
    b: { aneis: 0, digitos: 0.3, forma: 1.6, nome: 2.4, frase: 2.75 },
    cues: [
      { b: 'aneis', tipo: 'sub', gain: 0.22, args: { dur: 2.2 }, visual: 'anéis do sino se abrem', curva: 'sai' },
      { b: 'aneis', off: 0.05, tipo: 'assinatura', gain: 0.12, args: { leve: true }, visual: 'primeiro toque do sino', curva: '-' },
      { b: 'digitos', tipo: 'pop', gain: 0.16, rep: 4, passo: 0.14, escala: true, panDe: -0.45, panAte: 0.45, visual: 'dígitos do ano caem em blocos', curva: 'mola pop' },
      { b: 'forma', tipo: 'whoosh', gain: 0.13, args: { dur: 0.6, f0: 700, f1: 2600 }, visual: 'blocos viram círculos (morph)', curva: 'meio' },
      { b: 'nome', tipo: 'whoosh', gain: 0.12, args: { dur: 0.45, f0: 1800, f1: 600 }, visual: 'nome sobe da máscara', curva: 'sai' },
      { b: 'frase', off: 0.18, tipo: 'hit', gain: 0.26, visual: '"esse foi o seu ano." pousa', curva: 'pousa' },
    ],
    saida: () => ({ tipo: 'circulo', ...pick(GEO.ano(1), 'x', 'y') }),
  },
  {
    id: 'organizacao', dur: 6.5, fundo: C.laranja, acorde: 'Bm', perc: true, cond: (d) => d.compromissos >= 1,
    b: { celulas: 0.15, junta: 1.7, numero: 2.1, fimNumero: 3.4, rotulo: 3.6 },
    cues: [
      { b: 'celulas', tipo: 'tick', gain: 0.07, rep: 8, passo: 0.09, escala: true, panDe: -0.6, panAte: 0.6, visual: 'dias do calendário chegam', curva: 'mola assenta' },
      { b: 'junta', tipo: 'whoosh', gain: 0.15, args: { dur: 0.5, f0: 2400, f1: 500 }, visual: 'dias convergem para o centro', curva: 'meio' },
      { b: 'numero', tipo: 'progressao', gain: 0.1, args: { dur: 1.3 }, visual: 'contador rola', curva: 'sai' },
      { b: 'fimNumero', tipo: 'hit', gain: 0.28, visual: 'número trava no total', curva: 'pousa' },
      { b: 'rotulo', tipo: 'click', gain: 0.08, visual: 'rótulo aparece', curva: 'sai' },
    ],
    saida: () => ({ tipo: 'circulo', x: 540, y: 900 }),
  },
  {
    id: 'conquistas', dur: 6.5, fundo: C.tinta, acorde: 'G', perc: true, cond: (d) => d.concluidas >= 1,
    b: { lista: 0.15, checks: 0.7, empilha: 1.95, numero: 2.3, fimNumero: 3.5, taxa: 3.9 },
    cues: [
      { b: 'checks', tipo: 'pop', gain: 0.13, rep: 6, passo: 0.18, escala: true, panDe: -0.3, panAte: 0.3, visual: 'tarefas recebem o check', curva: 'mola pop' },
      { b: 'empilha', tipo: 'whoosh', gain: 0.14, args: { dur: 0.45, f0: 900, f1: 3000 }, visual: 'linhas se empilham', curva: 'meio' },
      { b: 'numero', tipo: 'progressao', gain: 0.1, args: { dur: 1.2 }, visual: 'contador de concluídas', curva: 'sai' },
      { b: 'fimNumero', tipo: 'hit', gain: 0.28, visual: 'total de concluídas', curva: 'pousa' },
      { b: 'taxa', tipo: 'chime', gain: 0.1, args: { notas: [N.D5, N.Fs5, N.A5] }, se: (d) => d.taxa !== null, visual: 'anel de pontualidade fecha', curva: 'sai' },
    ],
    saida: (d) => ({ tipo: 'circulo', x: 540, y: d.taxa !== null ? 1330 : 900 }),
  },
  {
    id: 'consistencia', dur: 6.5, fundo: C.creme, acorde: 'A', perc: true, cond: (d) => d.ofensiva >= 3,
    b: { dias: 0.25, pico: 2.75, rotulo: 3.05 },
    cues: [
      { b: 'dias', tipo: 'tick', gain: 0.06, rep: 12, passo: 0.2, acelera: true, escala: true, visual: 'dias da ofensiva acendem em sequência', curva: 'entra (acelera)' },
      { b: 'pico', off: -0.9, tipo: 'riser', gain: 0.1, args: { dur: 0.9 }, visual: 'tensão antes do pico', curva: '-' },
      { b: 'pico', tipo: 'impact', gain: 0.3, visual: 'pico da ofensiva (onda em todos os dias)', curva: 'mola elástica' },
    ],
    saida: () => ({ tipo: 'circulo', x: 540, y: 1400 }),
  },
  {
    id: 'mes', dur: 7, fundo: C.tinta, acorde: 'D', perc: true, cond: (d) => d.mesTop !== null,
    b: { barras: 0.2, fimBarras: 3.0, vence: 3.2, nome: 3.45 },
    cues: [
      { b: 'barras', tipo: 'swell', gain: 0.08, args: { dur: 2.8 }, visual: 'meses competem', curva: 'sai por mês' },
      { b: 'barras', off: 0.8, tipo: 'click', gain: 0.06, rep: 5, passo: 0.42, panDe: -0.5, panAte: 0.5, visual: 'liderança muda', curva: '-' },
      { b: 'vence', tipo: 'impact', gain: 0.26, visual: 'mês vencedor se destaca', curva: 'pousa' },
      { b: 'nome', tipo: 'whoosh', gain: 0.12, args: { dur: 0.5, f0: 600, f1: 2400 }, visual: 'nome do mês', curva: 'sai' },
    ],
    saida: (d) => { const g = GEO.barra(d.mesTop); return { tipo: 'ret', x: g.x, y: g.base - g.alt, w: g.w, h: g.alt, r: 14 }; },
  },
  {
    id: 'prioridades', dur: 6.5, fundo: C.creme, acorde: 'Bm', perc: true, cond: (d) => d.categorias.length >= 2,
    b: { formas: 0.25, ocupa: 1.25, rotulos: 2.05 },
    cues: [
      { b: 'formas', tipo: 'pop', gain: 0.13, rep: 5, passo: 0.15, escala: true, panDe: -0.5, panAte: 0.5, visual: 'símbolos das categorias', curva: 'mola pop' },
      { b: 'ocupa', tipo: 'whoosh', gain: 0.15, args: { dur: 0.7, f0: 500, f1: 1800 }, visual: 'símbolos crescem até o espaço proporcional', curva: 'meio' },
      { b: 'rotulos', tipo: 'click', gain: 0.07, rep: 3, passo: 0.12, visual: 'nomes e porcentagens', curva: 'sai' },
    ],
    saida: (d) => { const t = GEO.treemap(d.categorias)[0]; return { tipo: 'ret', x: t.x, y: t.y, w: t.w, h: t.h, r: 28 }; },
  },
  {
    id: 'evolucao', dur: 6.5, fundo: C.laranja, acorde: 'G', perc: true, cond: (d) => !!d.nivel,
    b: { mascote: 0.2, barra: 0.85, fimBarra: 2.65, nivel: 2.85 },
    cues: [
      { b: 'mascote', tipo: 'pop', gain: 0.16, args: { f0: 420, f1: 900 }, visual: 'Lembra pula para a cena', curva: 'mola elástica' },
      { b: 'barra', tipo: 'progressao', gain: 0.1, args: { dur: 1.8 }, visual: 'barra de XP enche', curva: 'meio' },
      { b: 'nivel', tipo: 'chime', gain: 0.14, args: { notas: [N.D5, N.A5, N.D6] }, visual: 'novo nível + Lembra comemora', curva: 'mola pop' },
      { b: 'nivel', tipo: 'hit', gain: 0.18, visual: 'número do nível pousa', curva: 'pousa' },
    ],
    saida: () => ({ tipo: 'ret', ...GEO.xp, r: 22 }),
  },
  {
    id: 'habitos', dur: 6, fundo: C.tinta, acorde: 'A', perc: true, cond: (d) => !!d.habitos,
    b: { linha: 0.3, fimLinha: 2.3, ponto: 2.35, numero: 2.6 },
    cues: [
      { b: 'linha', tipo: 'swell', gain: 0.09, args: { dur: 2.0 }, visual: 'trajetória desenha', curva: 'meio' },
      { b: 'ponto', tipo: 'pop', gain: 0.15, args: { f0: 700, f1: 1400 }, visual: 'ponto de chegada', curva: 'mola pop' },
      { b: 'numero', tipo: 'hit', gain: 0.2, visual: 'dias de hábito', curva: 'pousa' },
    ],
    saida: (d) => { const p = GEO.serie(d.habitos.semanas).slice(-1)[0]; return { tipo: 'circulo', x: p.x, y: p.y }; },
  },
  {
    id: 'momentos', dur: 5.5, fundo: C.areia, acorde: 'D', perc: true, cond: (d) => !!(d.momentos.aniversarios || d.momentos.especiais),
    b: { marcas: 0.2, numero: 1.6 },
    cues: [
      { b: 'marcas', tipo: 'chime', gain: 0.05, rep: 6, passo: 0.2, escala: true, args: { curto: true }, visual: 'marcas de datas aparecem em arco', curva: 'mola pop' },
      { b: 'numero', tipo: 'hit', gain: 0.2, visual: 'número de aniversários', curva: 'pousa' },
    ],
    saida: () => ({ tipo: 'circulo', x: 540, y: 820 }),
  },
  {
    id: 'perfil', dur: 6.5, fundo: C.tinta, acorde: 'Bm', perc: false, cond: (d) => !!d.perfil,
    b: { tensao: 0, emblema: 1.6, nome: 1.95, motivo: 2.6 },
    cues: [
      { b: 'tensao', off: 0.1, tipo: 'riser', gain: 0.12, args: { dur: 1.5 }, visual: 'expectativa', curva: '-' },
      { b: 'emblema', tipo: 'impact', gain: 0.3, visual: 'emblema do perfil se forma', curva: 'mola elástica' },
      { b: 'emblema', off: 0.05, tipo: 'chime', gain: 0.12, args: { notas: [N.B4, N.D5, N.Fs5] }, visual: 'revelação', curva: '-' },
      { b: 'nome', tipo: 'whoosh', gain: 0.1, args: { dur: 0.6, f0: 2600, f1: 800 }, visual: 'nome com espaçamento colapsando', curva: 'sai' },
    ],
    saida: () => ({ tipo: 'circulo', x: 540, y: 760 }),
  },
  {
    id: 'comunidade', dur: 5.5, fundo: C.laranja, acorde: 'G', perc: true, cond: (d) => !!d.comunidade,
    b: { pontos: 0.2, numero: 1.7 },
    cues: [
      { b: 'pontos', tipo: 'swell', gain: 0.07, args: { dur: 1.4 }, visual: '100 pontos acendem', curva: 'onda' },
      { b: 'numero', tipo: 'hit', gain: 0.24, visual: 'posição percentual', curva: 'pousa' },
    ],
    saida: () => ({ tipo: 'circulo', x: 540, y: 700 }),
  },
  {
    id: 'resumo', dur: 7, fundo: C.creme, acorde: 'A', perc: true, cond: (d, lista) => lista.filter((c) => !['abertura', 'encerramento', 'resumo'].includes(c.id)).length >= 2,
    b: { titulo: 0.15, cartoes: 0.45 },
    cues: [
      { b: 'titulo', tipo: 'whoosh', gain: 0.1, args: { dur: 0.4, f0: 900, f1: 2200 }, visual: 'título do resumo', curva: 'sai' },
      { b: 'cartoes', tipo: 'pop', gain: 0.12, rep: 6, passo: 0.12, escala: true, panDe: -0.4, panAte: 0.4, visual: 'cartões do ano se montam', curva: 'mola pop' },
      { b: 'cartoes', off: 1.2, tipo: 'chime', gain: 0.1, args: { notas: [N.A4, N.Cs4 * 2, N.E5] }, visual: 'resumo completo', curva: '-' },
    ],
    saida: () => ({ tipo: 'circulo', x: 540, y: 900 }),
  },
  {
    id: 'encerramento', dur: 7, fundo: C.tinta, acorde: 'D', perc: false, cond: () => true,
    b: { traco: 0.2, sino: 1.25, frase1: 2.1, frase2: 2.55, marca: 3.3 },
    cues: [
      { b: 'traco', tipo: 'swell', gain: 0.07, args: { dur: 1.0 }, visual: 'contorno do sino desenha', curva: 'meio' },
      { b: 'sino', tipo: 'assinatura', gain: 0.24, visual: 'sino ganha cor e vira o Lembra (assinatura sonora)', curva: 'mola elástica' },
      { b: 'sino', tipo: 'sub', gain: 0.2, args: { dur: 2.6 }, visual: 'ondas do sino', curva: 'sai' },
      { b: 'frase1', tipo: 'whoosh', gain: 0.08, args: { dur: 0.45, f0: 1600, f1: 600 }, visual: 'frase 1', curva: 'sai' },
      { b: 'frase2', tipo: 'whoosh', gain: 0.08, args: { dur: 0.45, f0: 1600, f1: 600 }, visual: 'frase 2', curva: 'sai' },
      { b: 'marca', tipo: 'click', gain: 0.07, visual: 'marca Lembra fecha o espaçamento', curva: 'sai' },
    ],
    saida: () => null,
  },
];
const pick = (o, ...k) => Object.fromEntries(k.map((x) => [x, o[x]]));
export const IDS = CENAS.map((c) => c.id);

/** monta o plano para os dados de uma pessoa */
export function planeja(d, { so = null } = {}) {
  const escolhidas = [];
  for (const c of CENAS) { if (so && !so.includes(c.id)) continue; if (c.cond(d, escolhidas)) escolhidas.push(c); }
  // resumo depende das outras: confere de novo no fim
  const lista = escolhidas.filter((c) => c.id !== 'resumo' || c.cond(d, escolhidas));
  let t = 0; const cenas = [], cues = [];
  lista.forEach((c, i) => {
    const ini = i === 0 ? 0 : t - TR, b = {};
    for (const [k, v] of Object.entries(c.b)) b[k] = v;
    const prev = cenas[i - 1];
    const cena = { id: c.id, i, ini, dur: c.dur, fim: ini + c.dur, fundo: c.fundo, b, acorde: c.acorde, perc: c.perc, mascara: prev ? prev._saida : null };
    cena._saida = c.saida(d);
    cenas.push(cena); t = ini + c.dur;
    if (i > 0) cues.push({ t: ini, cena: c.id, tipo: 'transicao', gain: 0.1, pan: 0, args: { dur: TR + 0.15 }, visual: `máscara (${cena.mascara?.tipo || 'corte'}) revela ${c.id}`, curva: 'meio', dur: TR });
    for (const q of c.cues) {
      if (q.se && !q.se(d)) continue;
      const n = q.rep || 1;
      for (let k = 0; k < n; k++) {
        const frac = n > 1 ? k / (n - 1) : 0;
        const off = q.acelera ? q.passo * n * (1 - Math.sqrt(1 - frac)) * 0.9 : k * (q.passo || 0);
        const args = { ...(q.args || {}) };
        if (q.escala) args.freq = ESCALA[Math.min(ESCALA.length - 1, k % ESCALA.length)] * (k >= ESCALA.length ? 2 : 1);
        cues.push({ t: ini + c.b[q.b] + (q.off || 0) + off, cena: c.id, tipo: q.tipo, gain: q.gain, pan: q.panDe !== undefined ? q.panDe + (q.panAte - q.panDe) * frac : q.pan || 0, args, visual: q.visual + (n > 1 ? ` (${k + 1}/${n})` : ''), curva: q.curva, dur: q.args?.dur || null });
      }
    }
  });
  cues.sort((a, b) => a.t - b.t);
  const dur = Math.ceil(t * 4) / 4;
  const acordes = cenas.map((c) => ({ t: c.ini, notas: ACORDES[c.acorde] }));
  const perc = cenas.filter((c) => c.perc).map((c) => ({ ini: c.ini, fim: c.fim }));
  for (const c of cenas) delete c._saida;
  return { W, H, FPS, TR, BPM, dur, cenas, cues, musica: { bpm: BPM, acordes, perc }, mesNome: d.mesTop !== null ? MESES[d.mesTop] : null };
}

/** linha do tempo central (para documentação e QA): uma linha por evento sonoro, com o quadro exato */
export function linhaDoTempo(p) {
  return p.cues.map((q) => ({ t: Number(q.t.toFixed(3)), frame: Math.round(q.t * p.FPS), cena: q.cena, visual: q.visual, som: q.tipo, intensidade: q.gain, duracao: q.dur, curva: q.curva }));
}
