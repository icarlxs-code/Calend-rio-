/* Controles do ator, sem dependência do desenho. O WebGL e o Canvas não
   inventam outra fala: emoções, fonemas e gestos vêm do relógio do Rig. */
const formas = {
  fechada: [0, .84, .46, 0, 0, 0],
  aberta: [.95, .97, .78, 0, 1, 0],
  riso: [1, 1, 1, 0, 1, 0],
  a: [.78, .90, .40, .12, .53, 0],
  e: [.32, 1.06, .37, .04, 0, .76],
  o: [.56, .67, -.05, .92, 0, 0],
  oo: [.78, .64, 0, 1, .04, 0],
  beijo: [.27, .44, .03, .94, 0, 0],
  tristinha: [0, .70, -.75, 0, 0, 0],
  choro: [.79, .91, -.66, .42, .58, 0],
  grito: [1.10, .84, -.05, .65, .66, .18],
  lingua: [.65, .84, .40, .04, 1, 0],
  dentes: [.36, .92, -.22, .04, 0, 1],
  cerrado: [.26, .80, -.46, .06, 0, .9],
  canto: [0, .76, .59, 0, 0, 0],
};
export const BOCAS = Object.freeze(Object.keys(formas));
const minmax = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const smooth = (x) => x * x * (3 - 2 * x);
const mix = (a, b, k) => a + (b - a) * k;

export function bocaPosada(atual, anterior, decorrido, escala = 1, voz = false, semMovimento = false) {
  const a = formas[anterior], b = formas[atual] || formas.fechada;
  // A trilha tem amostras a cada 50 ms. A coarticulação é mais curta do
  // que uma amostra para não atrasar a consoante/vogal seguinte.
  const t = a && !semMovimento ? smooth(minmax(decorrido / (voz ? .032 : .09))) : 1;
  const p = a && t < 1 ? b.map((v, i) => mix(a[i], v, t)) : b;
  const z = voz || semMovimento ? 1 : minmax(escala, .84, 1.16);
  return { boca: [p[0] * z, p[1] * (1 + (z - 1) * .23), p[2], p[3]], lingua: p[4], dentes: p[5] };
}

export function olhosDoRig(s) {
  return {
    palpebra: [minmax(s.lid.v + s.wL.v), minmax(s.lid.v + s.wR.v)],
    alegre: smooth(minmax((s.happy.v - .35) / .60)),
    pupScale: minmax(s.pz.v, .52, 1.30),
    sob: [s.bY.v, minmax(s.bL.v, -46, 46) * Math.PI / 180, s.bYr.v, minmax(s.bR.v, -46, 46) * Math.PI / 180],
  };
}

export function inerciaDoRosto({ giroVel = 0, yVel = 0, curvatura = 0, olhaX = 0, reduzido = false } = {}) {
  const atraso = reduzido ? 0 : minmax(-giroVel * .45 + curvatura * .41, -28, 28);
  return [atraso + minmax(olhaX * .12, -4, 4), reduzido ? 0 : minmax(-yVel * .012, -22, 22)];
}
