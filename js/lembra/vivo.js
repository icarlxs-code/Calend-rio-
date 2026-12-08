import { atlasMaos, POSES_MAO } from './maos.js';
/* O LEMBRA VIVO — desenhado por matemática, em tempo real (WebGL)
   Nada de recortes colados: o personagem é UMA forma só, calculada pixel a pixel na placa de vídeo.
   - corpo: a silhueta oficial do sino, guardada como campo de distância (só a forma; tools/gera-sdf.py);
   - braços: tubos macios que NASCEM de dentro do corpo (união suave: o ombro vira parte do sino, sem emenda);
   - mãos: palma + 4 dedos + polegar (cada dedo é um osso: abre, fecha, aponta, joinha), polegar sempre
     virado para o corpo e a palma para dentro, como gente;
   - pernas e pés: saem de dentro da boca escura do sino;
   - rosto: olhos, pupilas com brilho, pálpebras, sobrancelhas e boca — tudo vetor, nas medidas da arte oficial;
   - luz: a mesma luz do mascote (realce em cima à esquerda, sombra embaixo/direita) + volume nas bordas.
   Coordenadas: px do desenho do corpo oficial (772×816), y para baixo. Chão do boneco em CHAO. */

export const CHAO = [384, 902];
export const OMBRO = { l: [60, 548], r: [708, 548] };        // simétricos em volta do centro (x = 384)
export const BRACO = [88, 82];                               // ombro→cotovelo, cotovelo→punho
export const QUADRIL = { l: [240, 700], r: [528, 700] };
export const PERNA = 92;                                     // quadril→tornozelo

const VS = 'attribute vec2 a;void main(){gl_Position=vec4(a,0.,1.);}';
const FS = `
#ifdef GL_FRAGMENT_PRECISION_HIGH
precision highp float;
#else
precision mediump float;
#endif
uniform sampler2D uSdf; uniform vec2 uRes; uniform mat3 uInv; uniform float uPx; uniform vec4 uLuz;
uniform vec2 uSL, uEL, uWL, uSR, uER, uWR; uniform vec4 uHL, uHR;      // mãos: ângulo, abre, fecha, lado do polegar
uniform vec2 uKL, uAL, uKR, uAR; uniform vec2 uFL, uFR;                  // pernas: quadril, tornozelo; pés: giro, ergue
uniform vec2 uFace, uPup; uniform vec4 uLid; uniform vec4 uSob; uniform vec4 uBoca; uniform float uLingua;
uniform float uBadalo, uChaoY, uChaoA;
uniform sampler2D uMaos; uniform vec4 uML, uMR;   // mãos desenhadas: pose A, pose B, mistura, escala

const vec3 PELE = vec3(252., 106., 18.) / 255.;
const vec3 PE = vec3(240., 76., 0.) / 255.;
const vec3 TINTA = vec3(46., 35., 31.) / 255.;
const vec3 SOB = vec3(55., 38., 30.) / 255.;
const vec3 BOCA_IN = vec3(149., 28., 24.) / 255.;
const vec3 BOCA_TOPO = vec3(128., 22., 18.) / 255.;
const vec3 LINGUA = vec3(234., 70., 62.) / 255.;
const vec3 OCO = vec3(205., 49., 0.) / 255.;
const vec3 BEIRA = vec3(232., 84., 10.) / 255.;

float smin(float a, float b, float k) { float h = max(k - abs(a - b), 0.) / k; return min(a, b) - h * h * k * 0.25; }
float tubo(vec2 p, vec2 a, vec2 b, float ra, float rb) { vec2 pa = p - a, ba = b - a; float t = clamp(dot(pa, ba) / dot(ba, ba), 0., 1.); return length(pa - ba * t) - mix(ra, rb, t); }
float elipse(vec2 p, vec2 r) { float k0 = length(p / r), k1 = length(p / (r * r)); return k0 * (k0 - 1.) / max(k1, 1e-4); }
vec2 gira(vec2 p, float a) { float c = cos(a), s = sin(a); return vec2(c * p.x + s * p.y, -s * p.x + c * p.y); }
float curva(vec2 p, vec2 a, vec2 c, vec2 b, float r) {              // traço numa curva (Bézier quadrática)
  float d = 1e5; vec2 q0 = a;
  for (int i = 1; i <= 8; i++) { float t = float(i) / 8.; vec2 q1 = mix(mix(a, c, t), mix(c, b, t), t); vec2 pa = p - q0, ba = q1 - q0; float h = clamp(dot(pa, ba) / dot(ba, ba), 0., 1.); d = min(d, length(pa - ba * h)); q0 = q1; }
  return d - r;
}
float cob(float d) { return clamp(0.5 - d / uPx, 0., 1.); }                 // cobertura com borda lisa (1 px)
vec4 sobre(vec4 baixo, vec3 c, float a) { return vec4(c * a + baixo.rgb * (1. - a), a + baixo.a * (1. - a)); }

float corpoD(vec2 p) {
  vec2 uv = ((p + 96.) * 0.5 + 0.5) / 512.;
  if (uv.x < 0. || uv.y < 0. || uv.x > 1. || uv.y > 1.) return 200.;
  vec4 t = texture2D(uSdf, uv); return (t.r * 255. * 256. + t.g * 255.) / 65535. * 512. - 256.;
}
/* a luz do mascote (a mesma de sininho.js › pintaLuz 'corpo'), em função da posição */
vec3 luzCorpo(vec2 p) {
  float W = 772., H = 816.; vec3 c = PELE; float a;
  a = clamp((p.x / W - 0.55) / 0.45, 0., 1.) * 0.26; c = mix(c, vec3(140., 36., 0.) / 255., a);
  float v = (p.y - 0.62 * H) / (0.38 * H); a = v < 0. ? 0. : (v < 0.75 ? v / 0.75 * 0.20 : 0.20 + (v - 0.75) / 0.25 * 0.10); c = mix(c, vec3(115., 26., 0.) / 255., clamp(a, 0., 0.3));
  a = 0.30 * clamp(1. - length(p - vec2(0.33 * W, 0.30 * H)) / (0.48 * W), 0., 1.); c = mix(c, vec3(255., 236., 200.) / 255., a);
  a = 0.22 * clamp(1. - length(p - vec2(0.30 * W, 0.20 * H)) / (0.13 * W), 0., 1.); c = mix(c, vec3(255., 250., 235.) / 255., a);
  a = 0.16 * clamp(1. - length(p - vec2(1.02 * W, 0.52 * H)) / (0.30 * W), 0., 1.); c = mix(c, vec3(255., 180., 110.) / 255., a);
  a = 0.14 * clamp(1. - length(p - vec2(0.5 * W, 0.17 * H)) / (0.16 * W), 0., 1.); c = mix(c, vec3(120., 30., 0.) / 255., a);
  return c * uLuz.rgb;
}
/* volume nas bordas de um membro: claro do lado da luz, sombra (meia-lua) do outro, como nas peças oficiais */
vec3 volume(vec3 c, float d, vec2 n, float R) {
  float e = 1. - smoothstep(0., R, -d); float l = dot(n, normalize(vec2(-0.55, -0.83)));
  if (l > 0.) c = mix(c, vec3(1., 0.86, 0.68), e * l * 0.26); else c = mix(c, vec3(0.74, 0.20, 0.), e * e * (-l) * 0.3);
  return c;
}

/* MÃO em CAMADAS (como desenho): palma, dedos (2 falanges) e polegar por cima.
   - cada dedo tem volume próprio (mais escuro nas laterais, como um cilindro), não um contorno em volta;
   - linha só onde uma parte passa NA FRENTE de outra (dedo sobre dedo, polegar, ponta dobrada no punho);
   - vinco curto atravessando o dedo na articulação. */
float tintaW;            // espessura da linha (depende do tamanho na tela)
float gBorda;            // 0 no meio do dedo de cima, 1 na lateral (volume)
void camada(float dl, float r, float on, inout float d, inout float baixo, inout float tinta, float k) {
  if (dl < -tintaW) { tinta = 0.; gBorda = clamp(1. + dl / r, 0., 1.); }        // esta camada cobre o ponto
  float cobre = smoothstep(-0.5, -2.5, baixo) * on;
  float linha = (1. - smoothstep(tintaW * 0.4, tintaW, abs(dl))) * cobre;
  float somb = (dl > 0. ? 1. - smoothstep(0., tintaW * 3.5, dl) : 0.) * cobre * 0.35;
  tinta = max(tinta, max(linha * 0.85, somb));
  d = smin(d, dl, k); baixo = min(baixo, dl);
}
vec2 rot2(vec2 v, float a) { float c = cos(a), s = sin(a); return vec2(c * v.x - s * v.y, s * v.x + c * v.y); }
float caixa(vec2 p, vec2 b, float r) { vec2 q = abs(p) - b + r; return length(max(q, 0.)) + min(max(q.x, q.y), 0.) - r; }
float maoD(vec2 q, vec4 H, float braco, out float tinta) {
  float abre = H.y, fecha = H.z, modo = floor(abs(H.w) + 0.5);          // 1 normal, 2 joinha, 3 aponta
  vec2 pc = vec2(40., 0.);
  float d = braco, baixo = 1e5, dedos = 1e5; tinta = 0.; gBorda = 0.;
  // palma: quadradinha de cantos redondos (não é bola); sai do punho sem contorno
  float dP = caixa(q - pc, vec2(40., 44.), 24.);
  camada(dP, 44., 0., d, baixo, tinta, 18.);
  for (int j = 0; j < 4; j++) {
    int i = 3 - j; float k = float(i) - 1.5;                               // do mindinho (atrás) ao indicador (na frente)
    float fe = (modo > 2.5 && i == 0) ? 0. : fecha;
    float r = i == 0 ? 12.5 : (i == 1 ? 13. : (i == 2 ? 12.5 : 11.));
    float L = i == 0 ? 40. : (i == 1 ? 44. : (i == 2 ? 41. : 33.)); if (modo > 2.5 && i == 0) L = 46.;
    vec2 base = pc + vec2(28. - abs(k) * 6., k * -24.);
    float ang = -k * (0.07 + 0.15 * abre) * (1. - fe);
    vec2 u = vec2(cos(ang), sin(ang)); vec2 m = base + u * L * 0.52;
    vec2 u2 = rot2(u, fe * 2.6); vec2 tip = m + u2 * L * 0.48;                     // a ponta dobra pra dentro quando fecha
    float d1 = tubo(q, base - u * 10., m, r, r * 0.97), d2 = tubo(q, m, tip, r * 0.97, r * 0.9);
    // falange de baixo: linha só onde passa por cima de OUTRO dedo (não sobre a palma)
    float bAnt = baixo; baixo = dedos;
    camada(d1, r, 1., d, baixo, tinta, 4.);
    // ponta: contorno só quando dobrada (punho); esticada, vira um vinco curto na articulação
    camada(d2, r, smoothstep(0.35, 0.8, fe), d, baixo, tinta, fe > 0.3 ? 0.5 : 6.);
    dedos = min(dedos, min(d1, d2)); baixo = min(bAnt, dedos);
    float jt = abs(dot(q - m, u)), lt = abs(dot(q - m, vec2(-u.y, u.x)));
    if (min(d1, d2) < -tintaW) tinta = max(tinta, (1. - smoothstep(tintaW * 0.35, tintaW * 0.9, jt)) * (1. - smoothstep(r * 0.35, r * 0.7, lt)) * 0.7 * (1. - fe));
  }
  // polegar por cima, do lado de dentro (virado pro corpo)
  vec2 tb = pc + vec2(-18., 36.); float ta = 0.95 - 0.75 * fecha + 0.15 * abre; float tl = 32.;
  if (modo > 1.5 && modo < 2.5) { ta = 1.62; tl = 38.; tb = pc + vec2(0., 30.); }                    // joinha: polegar pra cima
  vec2 tt = tb + vec2(cos(ta), sin(ta)) * tl;
  camada(tubo(q, tb, tt, 15., 13.), 15., 1., d, baixo, tinta, 8.);
  return d;
}
float bracoD(vec2 p, vec2 S, vec2 E, vec2 Wr, vec4 H, out float vinco) {
  // braço de borracha: uma curva só (sem cotovelo quebrado), afinando do ombro ao punho
  float d = 1e5; vec2 a = S;
  for (int i = 1; i <= 8; i++) {
    float t = float(i) / 8.; vec2 b = mix(mix(S, E, t), mix(E, Wr, t), t);
    d = min(d, tubo(p, a, b, mix(42., 31., t - 0.125), mix(42., 31., t))); a = b;
  }
  vec2 q = gira(p - Wr, H.x); q.y *= sign(H.w);                             // sinal de H.w: lado do polegar
  vinco = 0.; gBorda = 0.; return d;                                       // só o braço; a mão é desenhada (atlas)
}

void main() {
  tintaW = max(2.4, uPx * 1.1);
  vec2 sc = vec2(gl_FragCoord.x, uRes.y - gl_FragCoord.y);
  vec2 p = (uInv * vec3(sc, 1.)).xy;
  vec4 col = vec4(0.);

  // sombra no chão (fica no chão quando ele pula)
  { vec2 g = (p - vec2(384., uChaoY)) / vec2(300., 46.); float s = clamp(1. - length(g), 0., 1.); col = sobre(col, vec3(70., 25., 0.) / 255., s * s * 0.32 * uChaoA); }

  float dB = corpoD(p);
  vec2 bc = vec2(384., 727.5); float dOco = elipse(p - bc, vec2(320., 46.5));   // a boca escura do sino
  float aCorpo = cob(dB), aOco = cob(dOco) * aCorpo, aFrente = aCorpo * (1. - cob(dOco));

  // por dentro do sino (escuro) — as pernas e o badalo aparecem por aqui
  { float fundo = smoothstep(bc.y - 46., bc.y + 30., p.y); col = sobre(col, mix(OCO * 0.82, OCO, fundo), aOco); }
  // badalo
  { vec2 q = gira(p - vec2(384., 686.), -uBadalo) - vec2(5., 62.);
    float dd = elipse(q, vec2(106., 66.));
    vec3 c = vec3(255., 110., 0.) / 255.; c = mix(c, vec3(90., 18., 0.) / 255., 0.45 * clamp(1. - (q.y + 60.) / 50., 0., 1.)); c = mix(c, vec3(120., 30., 0.) / 255., 0.3 * clamp(q.x / 106., 0., 1.));
    float vis = max(1. - aCorpo, aOco); col = sobre(col, c * uLuz.rgb, cob(dd) * vis); }
  // pernas e pés (saem de DENTRO do sino)
  for (int s = 0; s < 2; s++) {
    vec2 K = s == 0 ? uKL : uKR, A = s == 0 ? uAL : uAR, F = s == 0 ? uFL : uFR; float lado = s == 0 ? -1. : 1.;
    float dl = tubo(p, K, A, 70., 66.);
    vec2 pc = A + vec2(lado * 34., 52.); vec2 qf = gira(p - pc, F.x); float dp = elipse(qf, vec2(102., 57.));
    float d = smin(dl, dp, 10.);
    vec3 c = dp < dl ? PE : PELE; c = mix(c, PE, smoothstep(-8., 8., dl - dp));
    vec2 n = normalize(vec2(p.x - K.x, 0.) + vec2(0.001)); c = volume(c, dl < dp ? dl : dp, dl < dp ? n : normalize(qf + 0.001), 40.);
    float escuro = 1. - smoothstep(bc.y - 50., bc.y + 46., p.y);                  // lá dentro do sino é escuro
    c = mix(c, vec3(85., 18., 0.) / 255., escuro * 0.9);
    float vis = max(1. - aCorpo, aOco); col = sobre(col, c * uLuz.rgb, cob(d) * vis);
  }

  // BRAÇOS (calculados antes: o ombro funde com o corpo)
  float vL, vR;
  float dL = (length(p - uSL) < 420.) ? bracoD(p, uSL, uEL, uWL, uHL, vL) : 400.;
  float dR = (length(p - uSR) < 420.) ? bracoD(p, uSR, uER, uWR, uHR, vR) : 400.;
  // perto do ombro a união é macia (o braço cresce de dentro do corpo); longe, o braço passa POR CIMA do corpo
  float kL = mix(60., 0.5, smoothstep(60., 150., length(p - uSL))), kR = mix(60., 0.5, smoothstep(60., 150., length(p - uSR)));
  float dU = smin(smin(dB, dL, kL), dR, kR);

  // corpo (frente) + a parte fundida do ombro
  {
    float aU = cob(dU) * (1. - cob(dOco) * cob(dB));
    vec3 c = luzCorpo(p);
    // sombra dos braços no corpo (só longe do ombro, onde o braço passa na frente)
    vec2 o = vec2(-4., -8.); float sL = 1. - smoothstep(-4., 26., (length(p + o - uSL) < 420.) ? bracoD(p + o, uSL, uEL, uWL, uHL, vL) : 400.);
    float sR = 1. - smoothstep(-4., 26., (length(p + o - uSR) < 420.) ? bracoD(p + o, uSR, uER, uWR, uHR, vR) : 400.);
    c = mix(c, vec3(0.55, 0.13, 0.), 0.24 * max(sL * smoothstep(120., 200., length(p - uSL)), sR * smoothstep(120., 200., length(p - uSR))) * cob(dB));
    col = sobre(col, c, aU);
  }

  // ROSTO
  if (dB < 0.) {
    vec2 f = uFace;
    for (int s = 0; s < 2; s++) {
      vec2 ec = (s == 0 ? vec2(251.9, 404.7) : vec2(506.9, 410.7)) + f; vec2 er = s == 0 ? vec2(120., 94.) : vec2(113., 92.);
      float lid = max(s == 0 ? uLid.x : uLid.y, uLid.z);  // rindo: o olho fecha (pálpebra desce), não some
      float de = elipse(p - ec, er);
      if (uLid.z < 0.99) {
        vec4 olho = vec4(0.); olho = sobre(olho, vec3(1.), cob(de));
        vec2 pc = (s == 0 ? vec2(286.9, 399.7) : vec2(471.9, 399.7)) + f + uPup;
        float dp = max(elipse(p - pc, vec2(64.5, 71.5)), de);
        olho = sobre(olho, TINTA, cob(dp));
        float db = max(length(p - pc - vec2(27., -37.)) - 16.5, de); olho = sobre(olho, vec3(1.), cob(db));
        // pálpebra: o olho só aparece ABAIXO dela (por cima fica a própria pele do corpo, já desenhada)
        float ly = ec.y - er.y - 24. + (2. * er.y + 52.) * lid; float u = (p.x - ec.x) / er.x;
        float lc = ly + 14. * (1. - lid) * (1. - u * u);
        olho *= cob(lc - p.y);
        float fio = abs(p.y - lc) - 3.5; olho = sobre(olho, BEIRA, cob(fio) * cob(de - 3.) * step(0.02, lid) * step(lid, 0.98));
        olho *= 1. - smoothstep(0.75, 1., uLid.z);
        col = vec4(olho.rgb + col.rgb * (1. - olho.a), olho.a + col.a * (1. - olho.a));
        if (lid > 0.85) { float w = 2. * er.x; float dc = curva(p, ec + vec2(-0.32 * w, 4.), ec + vec2(0., 26.), ec + vec2(0.32 * w, 4.), 6.5); col = sobre(col, SOB, cob(dc) * (lid - 0.85) / 0.15 * (1. - uLid.z)); }
      }
      if (uLid.z > 0.01) { float w = 2. * er.x; float dc = curva(p, ec + vec2(-0.3 * w, 14.), ec + vec2(0., -40.), ec + vec2(0.3 * w, 14.), 7.5); col = sobre(col, SOB, cob(dc) * smoothstep(0.6, 1., uLid.z)); }
      // sobrancelha (arco grosso de ponta redonda), sobe/desce e inclina
      vec4 sb = uSob; float dy = s == 0 ? sb.x : sb.z, rot = s == 0 ? sb.y : sb.w;
      vec2 a0 = s == 0 ? vec2(187., 252.) : vec2(470., 227.), c0 = s == 0 ? vec2(259., 159.) : vec2(513.5, 161.5), b0 = s == 0 ? vec2(300., 212.) : vec2(584., 259.);
      vec2 m0 = (a0 + b0) * 0.5; vec2 pp = gira(p - m0 - f - vec2(0., dy), rot) + m0;
      col = sobre(col, SOB, cob(curva(pp, a0, c0, b0, 13.)));
    }
    // BOCA: aberta (meia-lua com língua), redondinha (o), ou fechada (sorriso / tristinha)
    {
      vec4 b = uBoca; vec2 bc2 = vec2(383.9, 478.) + f; float w = 86. * b.y, h = 103. * b.x;
      if (b.x > 0.06) {
        vec2 q = p - bc2; float u = q.x / w;
        float dm = max(elipse(q, vec2(w, h)), (11. * b.z * (1. - u * u) - 6.) - q.y);
        float dO = elipse(q - vec2(0., h * 0.5), vec2(h * 0.42 + 8., h * 0.52));      // boca de "o"
        dm = mix(dm, dO, b.w);
        vec3 c = mix(BOCA_TOPO, BOCA_IN, smoothstep(0., 30., q.y));
        float dl = max(elipse(q - vec2(0., h * 1.02), vec2(w * 0.78, h * 0.62)), dm);
        col = sobre(col, c, cob(dm)); col = sobre(col, LINGUA, cob(dl) * uLingua);
      } else {
        float sm = b.z; float dc = curva(p, bc2 + vec2(-w * 0.62, 8. - 10. * sm), bc2 + vec2(0., 8. + 46. * sm), bc2 + vec2(w * 0.62, 8. - 10. * sm), 8.);
        col = sobre(col, BOCA_IN, cob(dc));
      }
    }
  }

  // braços por cima (fora da zona do ombro eles têm contorno próprio de volume)
  for (int s = 0; s < 2; s++) {
    float d = s == 0 ? dL : dR; vec2 S = s == 0 ? uSL : uSR, E = s == 0 ? uEL : uER, Wr = s == 0 ? uWL : uWR; vec4 H = s == 0 ? uHL : uHR;
    if (d > 2. * uPx + 2. && length(p - Wr) > 140.) continue;
    float v; float e = 1.5;
    vec2 n = normalize(vec2(bracoD(p + vec2(e, 0.), S, E, Wr, H, v) - bracoD(p - vec2(e, 0.), S, E, Wr, H, v), bracoD(p + vec2(0., e), S, E, Wr, H, v) - bracoD(p - vec2(0., e), S, E, Wr, H, v)) + 1e-5);
    vec3 c = luzCorpo(p); c = volume(c, d, n, 44.);
    // no ombro (dentro do corpo) o braço se dissolve na pele: nasce do corpo, sem ombreira nem recorte
    float a = cob(d) * mix(1., smoothstep(40., 170., length(p - S)), cob(dB + 4.));
    if (s == 0) { float vv; float dO = (length(p - uSR) < 420.) ? bracoD(p + vec2(-5., -9.), uSR, uER, uWR, uHR, vv) : 400.; c = mix(c, vec3(0.55, 0.13, 0.), 0.32 * (1. - smoothstep(-2., 20., dO))); }   // o braço da frente faz sombra no de trás
    if (d <= 2. * uPx + 2.) col = sobre(col, c, a);
    // MÃO desenhada (ilustração da pose), com a mesma luz do corpo por cima
    vec4 M = s == 0 ? uML : uMR;
    vec2 q = gira(p - Wr, H.x); q.y *= sign(H.w); q /= M.w;
    vec2 uv = (q - vec2(-30., -85.)) / 170.;
    if (uv.x > 0.002 && uv.x < 0.998 && uv.y > 0.002 && uv.y < 0.998) {
      vec4 ta = texture2D(uMaos, vec2((M.x + uv.x) / 6., uv.y)), tb = texture2D(uMaos, vec2((M.y + uv.x) / 6., uv.y));
      vec4 tm = mix(ta, tb, M.z);
      vec3 cm = luzCorpo(p) * (0.35 + 1.3 * tm.r);
      cm = mix(cm, vec3(0.42, 0.09, 0.), tm.g * 0.8);
      col = sobre(col, cm, tm.a);
    }
  }
  gl_FragColor = col;
}`;

export class Vivo {
  constructor(canvas, sdfImg, maosImg) {
    const gl = canvas.getContext('webgl', { alpha: true, premultipliedAlpha: true, antialias: false });
    if (!gl) throw new Error('sem WebGL'); this.gl = gl; this.cv = canvas;
    const sh = (t, s) => { const o = gl.createShader(t); gl.shaderSource(o, s); gl.compileShader(o); if (!gl.getShaderParameter(o, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(o)); return o; };
    const pr = gl.createProgram(); gl.attachShader(pr, sh(gl.VERTEX_SHADER, VS)); gl.attachShader(pr, sh(gl.FRAGMENT_SHADER, FS)); gl.linkProgram(pr);
    if (!gl.getProgramParameter(pr, gl.LINK_STATUS)) throw new Error(gl.getProgramInfoLog(pr));
    gl.useProgram(pr); this.pr = pr;
    const b = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, b); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    const la = gl.getAttribLocation(pr, 'a'); gl.enableVertexAttribArray(la); gl.vertexAttribPointer(la, 2, gl.FLOAT, false, 0, 0);
    const tx = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, tx);
    gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, false); gl.pixelStorei(gl.UNPACK_COLORSPACE_CONVERSION_WEBGL, gl.NONE);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, sdfImg);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.NEAREST); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.NEAREST);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
    this.U = {}; const n = gl.getProgramParameter(pr, gl.ACTIVE_UNIFORMS);
    for (let i = 0; i < n; i++) { const u = gl.getActiveUniform(pr, i).name; this.U[u] = gl.getUniformLocation(pr, u); }
    gl.uniform1i(this.U.uSdf, 0);
    if (maosImg) {
      gl.activeTexture(gl.TEXTURE1); const tm = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, tm);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, maosImg);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
      gl.activeTexture(gl.TEXTURE0); gl.uniform1i(this.U.uMaos, 1);
    }
  }
  /** vista: { x, y } = onde fica o chão do boneco no canvas, esc = px do canvas por px do desenho, vira (-1 espelha),
      gira (rad), amassa [sx, sy] (em volta do chão), sobe (px do desenho) */
  desenha(vista, P) {
    const gl = this.gl, U = this.U, cv = this.cv;
    const e = vista.esc, s = vista.vira || 1, g = vista.gira || 0, [ax, ay] = vista.amassa || [1, 1], up = vista.sobe || 0;
    // desenho → tela: T(x,y) · S(e·s, e) · R(g) · T(0,-up) · S(ax,ay) · T(-chão)
    const c = Math.cos(g), sn = Math.sin(g);
    const M = [e * s * c * ax, e * sn * ax, -e * s * sn * ay, e * c * ay];                // a b c d (x' = a x + c y)
    const tx0 = -CHAO[0], ty0 = -CHAO[1];
    const ox = vista.x + (M[0] * tx0 + M[2] * ty0) + (-e * s * sn) * -up, oy = vista.y + (M[1] * tx0 + M[3] * ty0) + (e * c) * -up;
    const det = M[0] * M[3] - M[1] * M[2], ia = M[3] / det, ib = -M[1] / det, ic = -M[2] / det, id = M[0] / det;
    const inv = [ia, ib, 0, ic, id, 0, -(ia * ox + ic * oy), -(ib * ox + id * oy), 1];   // coluna a coluna (mat3 do GLSL)
    gl.viewport(0, 0, cv.width, cv.height); gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT);
    gl.uniformMatrix3fv(U.uInv, false, inv); gl.uniform2f(U.uRes, cv.width, cv.height); gl.uniform1f(U.uPx, 1 / (e * Math.min(ax, ay)));
    const L = P.luz || [1, 1, 1]; gl.uniform4f(U.uLuz, L[0], L[1], L[2], 1);
    const v2 = (n, p) => gl.uniform2f(U[n], p[0], p[1]);
    for (const [k, S] of [['L', P.braco.l], ['R', P.braco.r]]) { v2('uS' + k, S.S); v2('uE' + k, S.E); v2('uW' + k, S.W); gl.uniform4f(U['uH' + k], S.ang, S.abre, S.fecha, S.polegar); const m = S.mao || [0, 0, 0, 1]; gl.uniform4f(U['uM' + k], m[0], m[1], m[2], m[3]); }
    for (const [k, S] of [['L', P.perna.l], ['R', P.perna.r]]) { v2('uK' + k, S.K); v2('uA' + k, S.A); gl.uniform2f(U['uF' + k], S.pe, 0); }
    v2('uFace', P.rosto); v2('uPup', P.pupila); gl.uniform4f(U.uLid, P.palpebra[0], P.palpebra[1], P.alegre, 0);
    gl.uniform4f(U.uSob, P.sob[0], P.sob[1], P.sob[2], P.sob[3]); gl.uniform4f(U.uBoca, P.boca[0], P.boca[1], P.boca[2], P.boca[3]); gl.uniform1f(U.uLingua, P.lingua);
    gl.uniform1f(U.uBadalo, P.badalo); gl.uniform1f(U.uChaoY, CHAO[1] + up * 0); gl.uniform1f(U.uChaoA, Math.max(0.3, 1 - up / 260));
    gl.drawArrays(gl.TRIANGLES, 0, 3);
  }
}

/* ---------------- poses (IK de dois ossos) e animação ---------------- */
const mola = (v, a, k, dt) => v + (a - v) * (1 - Math.exp(-k * dt));
const sm = (x) => { x = Math.max(0, Math.min(1, x)); return x * x * (3 - 2 * x); };
/** cotovelo pelo IK: ombro S, alvo do punho T, dobra ±1 */
export function curva(S, T, dobra, [L1, L2] = BRACO) {
  // braço de borracha: se o punho está perto, o braço faz um arco macio; se está longe, estica (elástico)
  const dx = T[0] - S[0], dy = T[1] - S[1], d = Math.hypot(dx, dy) || 1e-6, L = L1 + L2;
  const folga = Math.sqrt(Math.max(0, L * L - d * d)) * 0.62;
  const C = [(S[0] + T[0]) / 2 - (dy / d) * folga * dobra, (S[1] + T[1]) / 2 + (dx / d) * folga * dobra];
  return [C, T.slice()];
}
export function ik(S, T, dobra, [L1, L2] = BRACO) {
  let dx = T[0] - S[0], dy = T[1] - S[1]; const d0 = Math.hypot(dx, dy) || 1e-6, d = Math.max(Math.abs(L1 - L2) + 1, Math.min(L1 + L2 - 0.5, d0));
  const ux = dx / d0, uy = dy / d0, a = (L1 * L1 - L2 * L2 + d * d) / (2 * d), h = Math.sqrt(Math.max(0, L1 * L1 - a * a));
  const E = [S[0] + ux * a - uy * h * dobra, S[1] + uy * a + ux * h * dobra], W = [S[0] + ux * d, S[1] + uy * d];
  return [E, W];
}
/* formas de mão: abre (dedos afastados), fecha (dobrados) */
/* poses dos braços em ângulos [ombro, cotovelo (relativo), punho (relativo)] — espaço do braço direito */
export const POSES = {
  segCima: [-0.62, -1.05, 0.1], segBaixo: [0.62, -1.2, 0.35],
  // Cotovelo ligeiramente aberto, antebraço subindo e punho sem dobra brusca.
  segChuva: [-0.68, -1.1, 0.36],
  solto: [0.7, 0.45, 0.22], paz: [-0.2, -1.25, 0.35], tchau: [-0.55, -0.95, 0.05], comemora: [-0.95, -0.5, -0.1],
  aponta: [-0.12, 0.03, 0.0], joinha: [0.42, -1.4, 0.95], pulo: [-0.45, -0.35, -0.2],
};
/* dinâmica de 2ª ordem (f = rapidez, z = amortecimento, r = antecipação/resposta) */
export class Mola2 {
  constructor(f, z, r, x0) { this.k1 = z / (Math.PI * f); this.k2 = 1 / ((2 * Math.PI * f) ** 2); this.k3 = r * z / (2 * Math.PI * f); this.y = x0; this.v = 0; this.xp = x0; }
  passo(dt, x) {
    if (dt <= 0) return this.y; const xd = (x - this.xp) / dt; this.xp = x;
    const k2 = Math.max(this.k2, dt * dt / 2 + dt * this.k1 / 2, dt * this.k1);
    this.y += dt * this.v; this.v += dt * (x + this.k3 * xd - this.y - this.k1 * this.v) / k2; return this.y;
  }
}
export const MAO_DESENHO = { solta: 'solta', aberta: 'aberta', tchau: 'aberta', punho: 'punho', joinha: 'joinha', aponta: 'aponta', paz: 'paz' };
export const MAOS = { solta: [0.15, 0.35], aberta: [1, 0], tchau: [1, 0], punho: [0, 1], aponta: [0, 0.9], joinha: [0, 1] };

// O ponto da haste é o centro da palma do atlas, no mesmo referencial que o shader da mão.
export function pegaGuardaChuva(braco, lado, tipo, alvo, pulso, calma = false) {
  const [x, y] = braco.W, a = braco.ang, sentido = lado === 'l' ? 1 : -1;
  const inercia = !calma && Number.isFinite(pulso) ? Math.max(-0.10, Math.min(0.10, (pulso - alvo) * 0.42)) : 0;
  const inclinacao = tipo === 'aberto' ? 0.46 + (alvo - 0.3) * 0.42 : 0.18 + (alvo + 0.22) * 0.42;
  return { x: x + Math.cos(a) * 50, y: y + Math.sin(a) * 50, angulo: sentido * (inclinacao + inercia) };
}

export class Lembra {
  constructor() {
    this.t = 0;
    this.s = { olhar: [0, 0], olharA: [0, 0], vira: 0, viraA: 0, humor: 'feliz', pisca: 1.6, piscando: 0, alegre: 0, fala: 0,
      andar: 0, fase: 0, x: 0, vx: 0, badalo: [0, 0], acoes: [], pulso: {}, ombroA: {}, segura: {}, ext: {}, juntas: {}, troca: {}, maoA: { l: [0.15, 0.35], r: [0.15, 0.35] }, angA: {},
      sob: [0, 0], boca: [1, 1, 1, 0], lingua: 1 };
  }
  olha(x, y) { this.s.olhar = [x, y]; } virar(v) { this.s.vira = v; } humor(h) { this.s.humor = h; } falar(seg) { this.s.fala = seg; } andar(v) { this.s.andar = v; }
  acao(nome, dur) { this.s.acoes = this.s.acoes.filter((a) => a.nome !== nome); this.s.acoes.push({ nome, t0: this.t, dur }); }
  tchau(seg = 2.4) { this.acao('tchau', seg); } pulo() { this.acao('pulo', 0.95); } comemora(seg = 1.6) { this.acao('comemora', seg); }
  aponta(seg = 1.8) { this.acao('aponta', seg); } cruza(seg = 2.2) { this.acao('cruza', seg); } paz(seg = 1.6) { this.acao('paz', seg); } joinha(seg = 1.6) { this.acao('joinha', seg); }
  peso(n, ent = 0.2, sai = 0.25) { const a = this.s.acoes.find((q) => q.nome === n); if (!a) return 0; const d = this.t - a.t0; return d >= a.dur ? 0 : Math.min(sm(d / ent), sm((a.dur - d) / sai)); }
  fase(n) { const a = this.s.acoes.find((q) => q.nome === n); return a ? (this.t - a.t0) / a.dur : -1; }

  passo(dt) {
    const s = this.s; this.t += dt; const t = this.t; s.acoes = s.acoes.filter((a) => t - a.t0 < a.dur);
    const vel = Math.abs(s.andar), anda = Math.min(1, vel / 120); s.fase += dt * (vel > 1 ? 4.4 + vel / 90 : 0); s.x += s.andar * dt; const f = s.fase, sw = Math.sin(f) * anda;
    // pulo
    let sobe = 0, am = 0; const pu = this.fase('pulo');
    if (pu >= 0) { const tt = pu * 0.95; if (tt < 0.16) am = sm(tt / 0.16) * 0.12; else if (tt < 0.72) { const q = (tt - 0.16) / 0.56; sobe = 4 * q * (1 - q) * 150; am = -0.09 * Math.sin(Math.PI * Math.min(1, q * 1.4)); } else { const q = (tt - 0.72) / 0.23; am = 0.13 * Math.sin(Math.PI * q) * (1 - q * 0.3); } }
    const resp = Math.sin(t * 2.1) * 0.012;
    const vista = { amassa: [1 - resp * 0.6 + am * 0.8, 1 + resp - am - Math.abs(Math.cos(f)) * 0.02 * anda], sobe: sobe + Math.abs(Math.sin(f)) * 9 * anda, gira: sw * 0.035 };
    // rosto
    s.olharA = s.olharA.map((v, i) => mola(v, s.olhar[i], 10, dt)); s.viraA = mola(s.viraA, s.vira, 6, dt);
    const H = { feliz: [0, 0.06, [1, 1, 1, 0]], neutro: [0, 0, [0, 1, 0.6, 0]], surpreso: [-22, 0, [0.55, 0.6, 0, 1]], triste: [-4, -0.22, [0, 0.9, -0.7, 0]], bravo: [8, 0.26, [0, 0.9, -0.3, 0]], rindo: [-10, 0.08, [1.1, 1.08, 1, 0]] }[s.humor] || [0, 0.06, [1, 1, 1, 0]];
    s.sob = [mola(s.sob[0], H[0], 8, dt), mola(s.sob[1], H[1], 8, dt)]; s.alegre = mola(s.alegre, s.humor === 'rindo' ? 1 : 0, 14, dt);
    let alvoBoca = H[2];
    if (s.fala > 0) { s.fala -= dt; const k = Math.floor(t * 9) % 6; alvoBoca = [[0.7, 1, 0.8, 0], [0.35, 0.9, 0.6, 0], [0.55, 0.62, 0, 0.9], [0.04, 1, 0.6, 0], [0.75, 1, 1, 0], [0.3, 0.7, 0.2, 0.7]][k]; }
    s.boca = s.boca.map((v, i) => mola(v, alvoBoca[i], s.fala > 0 ? 30 : 14, dt));
    s.pisca -= dt; if (s.pisca <= 0) { s.piscando = 0.16; s.pisca = 2 + Math.random() * 3.5; }
    let fe = 0; if (s.piscando > 0) { s.piscando -= dt; fe = Math.sin(Math.PI * (1 - s.piscando / 0.16)); }
    const [lx, ly] = s.olharA, v = s.viraA;
    // badalo: pêndulo
    const vx = s.andar; const ax = (vx - s.vx) / Math.max(dt, 1e-3); s.vx = vx; const B = s.badalo; B[1] += (-B[0] * 38 - B[1] * 3.2 + ax * 0.002 - sw * 1.2) * dt; B[0] = Math.max(-0.5, Math.min(0.5, B[0] + B[1] * dt));
    // BRAÇOS — cinemática direta (ombro → cotovelo → punho), como um animador faz:
    // cada pose é um conjunto de ÂNGULOS; as juntas giram em arco (nunca "sanfona"),
    // com dinâmica de 2ª ordem (antecipação, passa um pouco e volta) e atraso em cadeia
    // (o ombro puxa, o cotovelo vem depois, o punho por último = follow-through).
    const braco = {};
    for (const [lado, k] of [['l', -1], ['r', 1]]) {
      const S = OMBRO[lado];
      // ângulos no "espaço do braço direito" (0 = pra fora na horizontal, +π/2 = pra baixo); o esquerdo é espelhado
      let pose = POSES.solto.slice(), mao = 'solta', wMax = 0;
      const junta = (w, nome, m) => { if (w <= 0) return; const P = POSES[nome]; for (let i = 0; i < 3; i++) pose[i] += (P[i] - pose[i]) * w; if (w > wMax && w > 0.45) { wMax = w; mao = m; } };
      // física de fora (sininho.js: arrastar, pulinho, balanço do corpo): pose base + giro extra no ombro
      const X = s.ext[lado];
      if (X) { if (X.pose === 'aberto') junta(1, 'pulo', 'aberta'); else if (X.pose === 'cima') junta(1, 'segCima', 'aberta'); pose[0] += X.d || 0; pose[1] += X.d2 || 0; }
      // andar: braço balança oposto à perna
      pose[0] += -k * Math.sin(f) * 0.32 * anda; pose[1] += Math.max(0, k * Math.sin(f)) * 0.25 * anda;
      if (lado === 'r') { const w = this.peso('tchau', 0.3, 0.35); junta(w, 'tchau', 'tchau'); if (w > 0) { const o = t * Math.PI * 2 * 1.7; pose[1] += Math.sin(o) * 0.32 * w; pose[2] += Math.sin(o - 0.9) * 0.42 * w; } }
      { const w = this.peso('comemora', 0.25, 0.35); junta(w, 'comemora', 'aberta'); if (w > 0) pose[1] += Math.sin(t * 11 + (k > 0 ? 0 : 1.4)) * 0.16 * w; }
      if (lado === 'r') junta(this.peso('aponta', 0.3, 0.35), 'aponta', 'aponta');
      if (lado === 'r') junta(this.peso('joinha', 0.3, 0.35), 'joinha', 'joinha');
      if (lado === 'r') junta(this.peso('paz', 0.3, 0.35), 'paz', 'paz');
      const pegaChuva = s.segura[lado] === 'chuva';
      if (s.segura[lado]) {
        junta(1, pegaChuva ? 'segChuva' : s.segura[lado] === 'cima' ? 'segCima' : 'segBaixo', 'punho');
        if (pegaChuva && X) { pose[0] += (X.d || 0) * 0.23; pose[1] += (X.d2 || 0) * 0.28; }
      }
      if (sobe > 20 && !pegaChuva) junta(Math.min(1, sobe / 80), 'pulo', 'aberta');
      // dinâmica por junta (o cotovelo e o punho também sentem a velocidade de quem vem antes)
      const J = s.juntas[lado] || (s.juntas[lado] = [new Mola2(2.1, 0.62, -0.35, pose[0]), new Mola2(2.3, 0.5, 0, pose[1]), new Mola2(2.9, 0.42, 0, pose[2])]);
      const a1 = J[0].passo(dt, pose[0]);
      const a2 = J[1].passo(dt, pose[1] - J[0].v * 0.09);
      const a3 = J[2].passo(dt, pose[2] - (J[0].v + J[1].v) * 0.06);
      const [L1, L2] = BRACO;
      const t1 = k > 0 ? a1 : Math.PI - a1, t2 = t1 + k * a2, t3 = t1 + k * (a2 + a3);
      const E = [S[0] + Math.cos(t1) * L1, S[1] + Math.sin(t1) * L1], W = [E[0] + Math.cos(t2) * L2, E[1] + Math.sin(t2) * L2];
      // o braço é UMA curva macia que passa pelo cotovelo (controle da quadrática = 2E − (S+W)/2)
      const C = [2 * E[0] - (S[0] + W[0]) / 2, 2 * E[1] - (S[1] + W[1]) / 2];
      const MF = MAOS[mao] || MAOS.solta, MA = s.maoA[lado]; MA[0] = mola(MA[0], MF[0], 14, dt); MA[1] = mola(MA[1], MF[1], 14, dt);
      // troca do desenho da mão: cruza rápido (0,14 s) com um apertãozinho, como num rig 2D
      const alvoI = Math.max(0, POSES_MAO.indexOf(MAO_DESENHO[mao] || 'solta')), T = s.troca[lado] || (s.troca[lado] = { a: alvoI, b: alvoI, t: 1 });
      if (alvoI !== T.b) { T.a = T.t < 0.5 ? T.a : T.b; T.b = alvoI; T.t = 0; }
      T.t = Math.min(1, T.t + dt / 0.14); const tm = sm(T.t), maoUni = [T.a, T.b, tm, 1.12 * (1 - 0.13 * Math.sin(Math.PI * T.t))];
      // polegar SEMPRE do lado de dentro (virado para o corpo/cabeça): palma para dentro, como gente
      const perp = [-Math.sin(t3), Math.cos(t3)], dentro = [384 - W[0], 300 - W[1]], pol = perp[0] * dentro[0] + perp[1] * dentro[1] >= 0 ? 1 : -1;
      braco[lado] = { S: S.slice(), E: C, W, ang: t3, mao: maoUni, abre: MA[0], fecha: MA[1], polegar: pol };
    }
    // PERNAS: giram no quadril (dentro do sino)
    const perna = {};
    for (const [lado, k] of [['l', 1], ['r', -1]]) {
      const K = QUADRIL[lado], ph = k * Math.sin(f) * anda, ergue = Math.max(0, k * Math.cos(f)) * anda;
      const a = ph * 0.3, A = [K[0] + Math.sin(a) * PERNA, K[1] + Math.cos(a) * PERNA - ergue * 16 - (sobe > 20 ? 8 : 0)];
      perna[lado] = { K, A, pe: -ph * 0.2 + (sobe > 20 ? (lado === 'l' ? -0.15 : 0.15) : 0) };
    }
    return { vista, braco, perna, rosto: [v * 26 + lx * 5, ly * 4], pupila: [lx * 17, ly * 11], palpebra: [fe, fe], alegre: s.alegre,
      sob: [s.sob[0] - fe * 3 + ly * 3, s.sob[1], s.sob[0] - fe * 3 + ly * 3, -s.sob[1]], boca: s.boca, lingua: s.boca[3] > 0.5 ? 0 : 1, badalo: B[0] };
  }
}

export async function carregaVivo(canvas, base) {
  const img = await new Promise((ok, erro) => { const i = new Image(); i.onload = () => ok(i); i.onerror = () => erro(new Error('sdf')); i.src = base + 'corpo-sdf.png'; });
  return new Vivo(canvas, img, atlasMaos());
}
