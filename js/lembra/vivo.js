import { POSES_MAO } from './maos.js';
/* O LEMBRA VIVO — reinterpretado a partir do Sininho aprovado, em tempo real (WebGL)
   Nada de recortes colados: o personagem é UMA forma só, calculada pixel a pixel na placa de vídeo.
   - corpo: a silhueta simétrica da arte aprovada, em um campo de distância (assets/mascot/vivo/gera-premium.py);
   - braços: tubos macios que NASCEM de dentro do corpo (união suave: o ombro vira parte do sino, sem emenda);
   - mãos: poses do atlas articuladas pelo punho; em acessórios, palma e gomos com volume fecham sobre a haste.
     Os dedos e o objeto compartilham o mesmo ponto do punho, sem escorregar durante a pose;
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
uniform vec2 uKL, uNL, uAL, uKR, uNR, uAR; uniform vec2 uFL, uFR;                  // pernas: quadril, tornozelo; pés: giro, ergue
uniform vec2 uFace, uPup; uniform vec4 uLid; uniform vec4 uSob; uniform vec4 uBoca; uniform float uLingua;
uniform float uBadalo, uChaoY, uChaoA, uVirada, uBrilhoOlho;
uniform vec4 uExpressao; // pupila (escala), tipo de olho, boca especial, relógio
uniform vec4 uPupLR;     // deslocamentos independentes L/R (ex.: zonzo)
uniform vec4 uContato;   // corado, lágrima, pressão da bochecha esquerda/direita
uniform vec4 uFisica;    // curva do tronco, pega firme L/R, roupa cobrindo braços
uniform vec2 uGripAngle; // ângulo real da haste, calculado junto com o acessório
uniform vec4 uML, uMR;  // pose A, pose B, mistura, escala
uniform vec4 uCurlL, uCurlR;
uniform vec2 uThumb, uGripWidth;


const vec3 PELE = vec3(255., 112., 19.) / 255.;
const vec3 PE = vec3(248., 86., 5.) / 255.;
const vec3 TINTA = vec3(50., 36., 26.) / 255.;
const vec3 SOB = vec3(56., 35., 22.) / 255.;
const vec3 BOCA_IN = vec3(169., 29., 24.) / 255.;
const vec3 BOCA_TOPO = vec3(140., 19., 19.) / 255.;
const vec3 LINGUA = vec3(238., 63., 57.) / 255.;
const vec3 OCO = vec3(193., 49., 4.) / 255.;

float smin(float a, float b, float k) { float h = max(k - abs(a - b), 0.) / k; return min(a, b) - h * h * k * 0.25; }
float tubo(vec2 p, vec2 a, vec2 b, float ra, float rb) { vec2 pa = p - a, ba = b - a; float t = clamp(dot(pa, ba) / max(dot(ba, ba), 1e-4), 0., 1.); return length(pa - ba * t) - mix(ra, rb, t); }
float elipse(vec2 p, vec2 r) { float k0 = length(p / r), k1 = length(p / (r * r)); return k0 < 0.0001 ? -min(r.x, r.y) : k0 * (k0 - 1.) / max(k1, 1e-4); }
vec2 gira(vec2 p, float a) { float c = cos(a), s = sin(a); return vec2(c * p.x + s * p.y, -s * p.x + c * p.y); }
float curva(vec2 p, vec2 a, vec2 c, vec2 b, float r) {              // traço numa curva (Bézier quadrática)
  float d = 4096.; vec2 q0 = a;
  for (int i = 1; i <= 8; i++) { float t = float(i) / 8.; vec2 q1 = mix(mix(a, c, t), mix(c, b, t), t); vec2 pa = p - q0, ba = q1 - q0; float h = clamp(dot(pa, ba) / max(dot(ba, ba), 1e-4), 0., 1.); d = min(d, length(pa - ba * h)); q0 = q1; }
  return d - r;
}
float cob(float d) { return clamp(0.5 - d / uPx, 0., 1.); }                 // cobertura com borda lisa (1 px)
vec4 sobre(vec4 baixo, vec3 c, float a) { return vec4(c * a + baixo.rgb * (1. - a), a + baixo.a * (1. - a)); }

// A vertical profile derives the radius of each horizontal section from the original silhouette.
float raioCorpo(float y) {
  if (y < 200.) return mix(128., 216., smoothstep(142., 200., y));
  if (y < 320.) return mix(216., 287., (y - 200.) / 120.);
  if (y < 510.) return mix(287., 330., (y - 320.) / 190.);
  if (y < 650.) return mix(330., 386., smoothstep(510., 650., y));
  if (y < 710.) return mix(386., 356., smoothstep(650., 710., y));
  return mix(356., 275., smoothstep(710., 755., y));
}
float larguraProjetada() {
  float c = cos(uVirada), s = sin(uVirada);
  return sqrt(c*c + 1.045*1.045*s*s);
}
float corpoD(vec2 p) {
  // The bell is round; the flat loop alone foreshortens in profile.
  float width = mix(mix(.35, 1., abs(cos(uVirada))), larguraProjetada(), smoothstep(127., 185., p.y));
  p.x = 384. + (p.x - 384.) / width;
  vec2 uv = ((p + 96.) * 0.5 + 0.5) / 512.;
  if (uv.x < 0. || uv.y < 0. || uv.x > 1. || uv.y > 1.) return 200.;
  vec4 t = texture2D(uSdf, uv);
  // Zero nos dois canais é reservado para uma textura ausente.
  if (t.r == 0. && t.a == 0.) return 200.;
  return 512. * (t.r * (256. / 257.) + t.a * (1. / 257.)) - 256.;
}
/* Luz de estúdio fosca da referência: dourado no topo, laranja no centro e
   sombra quente nas laterais. Sem contraste preto ou emenda nas raízes. */
vec3 luzCorpo(vec2 p) {
  vec2 uv = p / vec2(768., 757.);
  float v = smoothstep(.08, .83, uv.y);
  vec3 c = mix(vec3(1., .523, .149), PELE, v);
  float eixo = clamp(abs(uv.x - .46) * 2., 0., 1.);
  c *= vec3(1., 1. - eixo * .042, 1. - eixo * .080);
  vec2 f = (p - vec2(250., 215.)) / vec2(345., 490.);
  c = mix(c, vec3(1., .582, .196), exp(-2.4 * dot(f,f)) * .28);
  c = mix(c, vec3(.956, .350, .057), smoothstep(480., 780., p.y) * .25);
  c = mix(c, vec3(1., .513, .110), exp(-4.2 * dot(uv - vec2(.53,.70), uv - vec2(.53,.70))) * .11);
  return c * uLuz.rgb;
}
vec3 luzMembro(vec2 p) {
  return mix(luzCorpo(p), vec3(.979, .359, .032) * uLuz.rgb, .25);
}
/* volume nas bordas de um membro: claro do lado da luz, sombra (meia-lua) do outro, como nas peças oficiais */
vec3 luzVolumeSino(vec2 p) {
  float r = raioCorpo(p.y) * larguraProjetada();
  float nx = clamp((p.x - 386.) / r, -1., 1.);
  float nz = sqrt(max(0., 1. - nx * nx));
  float inclinacao = (raioCorpo(p.y + 9.) - raioCorpo(p.y - 9.)) / 18.;
  vec3 n = normalize(vec3(nx, -inclinacao, nz));
  vec3 light = normalize(vec3(-0.76, -0.53, 0.59));
  float diffuse = dot(n, light);
  float spec = max(0., dot(n, normalize(light + vec3(0., 0., 1.))));
  vec3 mid = vec3(1., 0.465, 0.135);
  vec3 deep = vec3(0.805, 0.251, 0.071);
  vec3 lightOrange = vec3(1., 0.60, 0.235);
  vec3 enamel = mix(deep, mid, smoothstep(-0.23, 0.20, diffuse));
  enamel = mix(enamel, lightOrange, 0.83 * smoothstep(0.53, 0.65, diffuse));
  float specArea = smoothstep(0.935, 0.978, spec);
  enamel = mix(enamel, vec3(1.,0.73,0.36), specArea * 0.36);
  // Broad amber light on the top of the dome. Keep the glossy marks graphic and local.
  float highlight = elipse(gira(p - vec2(267., 219.), -0.4), vec2(32., 61.));
  float lightArea = 1. - smoothstep(-3., 5., highlight);
  enamel = mix(enamel, vec3(1., 0.77, 0.40), 0.37 * lightArea);
  float underside = smoothstep(645., 748., p.y);
  enamel = mix(enamel, vec3(0.77, 0.20, 0.065), underside * 0.34);
  float lipY = (p.y - 645.) / 33.;
  float lip = exp(-lipY*lipY);
  enamel = mix(enamel, vec3(1., 0.63, 0.27), 0.14 * lip * max(0.,diffuse));
  vec3 c = mix(luzCorpo(p), enamel, smoothstep(128., 185., p.y)*0.91);
  return c;
}
vec3 volume(vec3 c, float d, vec2 n, float R) {
  float e = 1. - smoothstep(0., R, -d); float l = dot(n, normalize(vec2(-0.55, -0.83)));
  if (l > 0.) c = mix(c, vec3(1., 0.64, 0.29) * uLuz.rgb, e * e * l * 0.18); else c = mix(c, vec3(0.65, 0.16, 0.01) * uLuz.rgb, e * e * (-l) * 0.26);
  return c;
}

float bracoD(vec2 p, vec2 S, vec2 E, vec2 Wr) {
  // braço de borracha: uma curva só (sem cotovelo quebrado), afinando do ombro ao punho
  float d = 4096.; vec2 a = S;
  for (int i = 1; i <= 8; i++) {
    float t = float(i) / 8.; vec2 b = mix(mix(S, E, t), mix(E, Wr, t), t);
    d = min(d, tubo(p, a, b, mix(42., 31., t - 0.125), mix(42., 31., t))); a = b;
  }
  return d; // a mão é desenhada a seguir no mesmo espaço do punho
}


// Each finger has a metacarpal attachment and three tapered phalanges.
// Overlap only at the joints; narrowing the distal radii leaves the fingertips distinct.
vec4 dedoArticulado(vec4 col, vec2 p, vec2 raiz, float abertura, float dobra, float comprimento, float largura, vec3 pele) {
  float a = abertura;
  float b = a + dobra * 1.42;
  float c = b + dobra * 1.02;
  vec2 p1 = raiz + vec2(cos(a),sin(a)) * comprimento * .45;
  vec2 p2 = p1 + vec2(cos(b),sin(b)) * comprimento * .32;
  vec2 p3 = p2 + vec2(cos(c),sin(c)) * comprimento * .23;
  float d = min(tubo(p,raiz,p1,largura,largura*.90),
                min(tubo(p,p1,p2,largura*.91,largura*.78),tubo(p,p2,p3,largura*.79,largura*.64)));
  vec2 n = p - mix(p1,p2,.43);
  float baixo = smoothstep(-largura,largura,n.y);
  float brilho = 1. - smoothstep(1.,largura*1.33,length(p-(p3+vec2(-3.,-3.))));
  vec3 shade = mix(pele*1.03,vec3(.77,.21,.025)*uLuz.rgb,.46*baixo);
  shade = mix(shade,vec3(1.,.61,.25)*uLuz.rgb,.23*brilho);
  return sobre(col,shade,cob(d));
}
float dobraPose(float pose, int dedo) {
  if (pose < .5) return .30 + .058 * float(dedo);
  if (pose < 1.5) return .035;
  if (pose < 3.5) return .94 - .038 * float(dedo);
  if (pose < 4.5) return dedo == 3 ? .035 : .91;
  return dedo >= 2 ? .035 : .91;
}

void main() {
  vec2 sc = vec2(gl_FragCoord.x, uRes.y - gl_FragCoord.y);
  vec2 p = (uInv * vec3(sc, 1.)).xy;
  // Só a campânula e o rosto curvam. Punho e acessório mantêm a mesma
  // âncora, para a haste não escorregar entre os dedos durante a rajada.
  vec2 pb = p - vec2(uFisica.x * (1. - smoothstep(15., 545., p.y)), 0.);
  vec4 col = vec4(0.);

  // sombra no chão (fica no chão quando ele pula)
  { vec2 g = (p - vec2(384., uChaoY)) / vec2(300., 46.); float s = clamp(1. - length(g), 0., 1.); col = sobre(col, vec3(70., 25., 0.) / 255., s * s * 0.32 * uChaoA); }

  float dB = corpoD(pb);
  vec2 bc = vec2(384., 703.); float dOco = elipse(p - bc, vec2(345. * larguraProjetada(), 55.));   // a boca escura do sino
  float aCorpo = cob(dB), aOco = cob(dOco) * aCorpo;

  // por dentro do sino (escuro) — as pernas e o badalo aparecem por aqui
  { float fundo = smoothstep(bc.y - 46., bc.y + 30., p.y); col = sobre(col, mix(OCO * 0.82, OCO, fundo), aOco); }
  // pernas e pés (saem de DENTRO do sino)
  for (int s = 0; s < 2; s++) {
    vec2 K = s == 0 ? uKL : uKR, A = s == 0 ? uAL : uAR, F = s == 0 ? uFL : uFR; float lado = s == 0 ? -1. : 1.;
    vec2 N = s == 0 ? uNL : uNR;
    float dl = smin(tubo(p, K, N, 66., 58.), tubo(p, N, A, 58., 60.), 9.);
    vec2 pc = A + vec2(lado * 32., 55.); vec2 qf = gira(p - pc, F.x);
    // Base larga e levemente achatada: sapato arredondado em vez de oval de perfil.
    float dp = elipse(qf + vec2(F.y * 10., 8.), vec2(113., 63.));
    float ponta = elipse(qf - vec2(48. * F.y, 0.), vec2(76., 54.));
    dp = smin(dp, ponta, 11. * abs(F.y) + .5);
    dp = -smin(-dp, 59. - qf.y, 14.);
    float d = smin(dl, dp, 11.);
    vec3 c = dp < dl ? PE : PELE; c = mix(c, PE, smoothstep(-8., 8., dl - dp));
    vec2 n = normalize(vec2(p.x - K.x, 0.) + vec2(0.001));
    c = volume(c, dl < dp ? dl : dp, dl < dp ? n : normalize(qf + 0.001), 42.);
    float almond = 1. - smoothstep(10., 76., length((qf-vec2(-20.,-24.))*vec2(.7,1.)));
    c += vec3(.022, .044, .016) * almond;
    c *= 1. - .10 * smoothstep(25., 65., qf.y);
    float escuro = 1. - smoothstep(bc.y - 50., bc.y + 46., p.y);                  // lá dentro do sino é escuro
    c = mix(c, vec3(85., 18., 0.) / 255., escuro * 0.9);
    // A borda da campânula fica na frente da perna: só o tornozelo sai por baixo.
    float vis = 1. - aCorpo; col = sobre(col, c * uLuz.rgb, cob(d) * vis);
  }

  // badalo
  { vec2 q = gira(p - vec2(384., 651.), -uBadalo) - vec2(0., 50.);
    float taper = mix(112., 70., smoothstep(-10., 95., q.y));
    float dd = elipse(q, vec2(taper, 91.));
    vec3 c = mix(vec3(.873, .296, .014), vec3(1., .508, .025), smoothstep(-48., 56., q.y));
    c += vec3(.006,.071,.022) * exp(-dot(q/vec2(95.,98.),q/vec2(95.,98.))) * smoothstep(9., 63., q.y);
    c *= 1. - .1 * smoothstep(48., 110., abs(q.x));
    float vis = max(1. - aCorpo, aOco); col = sobre(col, c * uLuz.rgb, cob(dd) * vis); }

  // BRAÇOS (calculados antes: o ombro funde com o corpo)
  float dL = (uFisica.w < .5 && length(p - uSL) < 420.) ? bracoD(p, uSL, uEL, uWL) : 400.;
  float dR = (uFisica.w < .5 && length(p - uSR) < 420.) ? bracoD(p, uSR, uER, uWR) : 400.;
  // perto do ombro a união é macia (o braço cresce de dentro do corpo); longe, o braço passa POR CIMA do corpo
  float kL = mix(60., 0.5, smoothstep(60., 150., length(p - uSL))), kR = mix(60., 0.5, smoothstep(60., 150., length(p - uSR)));
  float dU = smin(smin(dB, dL, kL), dR, kR);

  // corpo (frente) + a parte fundida do ombro
  {
    float aU = cob(dU) * (1. - cob(dOco) * cob(dB));
    vec3 c = mix(luzCorpo(p), luzVolumeSino(pb), aCorpo);
    if (abs(dB) < 84.) {
      // Leve volume de curvatura, sem linhas: a normal é medida na própria
      // silhueta, de modo que o aro, o ombro e a borda reagem à mesma luz.
      vec2 e = vec2(4.,0.);
      vec2 n = normalize(vec2(corpoD(pb+e)-corpoD(pb-e), corpoD(pb+e.yx)-corpoD(pb-e.yx)) + 1e-5);
      float k = max(0., dot(n, normalize(vec2(-.59, -.81))));
      float m = max(0., dot(n, normalize(vec2(.66, .74))));
      float borda = 1. - smoothstep(0., 84., abs(dB));
      c = mix(c, vec3(1., .66, .28) * uLuz.rgb, k * borda * .105);
      c = mix(c, vec3(.79, .235, .008) * uLuz.rgb, m * borda * .17);
    }
    // Pequena oclusão, um pouco acima da abertura do sino, só na frente.
    float rim = 1. - smoothstep(2., 66., abs(dOco));
    c = mix(c, vec3(.89, .285, .01)*uLuz.rgb, rim * smoothstep(572.,674.,p.y) * .18);
    // sombra dos braços no corpo (só longe do ombro, onde o braço passa na frente)
    vec2 o = vec2(-4., -8.); float sL = 1. - smoothstep(-4., 26., (uFisica.w < .5 && length(p + o - uSL) < 420.) ? bracoD(p + o, uSL, uEL, uWL) : 400.);
    float sR = 1. - smoothstep(-4., 26., (uFisica.w < .5 && length(p + o - uSR) < 420.) ? bracoD(p + o, uSR, uER, uWR) : 400.);
    c = mix(c, vec3(0.55, 0.13, 0.), 0.24 * max(sL * smoothstep(120., 200., length(p - uSL)), sR * smoothstep(120., 200., length(p - uSR))) * cob(dB));
    col = sobre(col, c, aU);
  }

  // ROSTO: proporções da arte, com pálpebras e sobrancelhas independentes.
  if (dB < 0.) {
    vec2 p = pb;
    float raio = raioCorpo(p.y);
    float cenaX = clamp((p.x - 384.) / (raio * larguraProjetada()), -.999, .999);
    float longitude = asin(cenaX) - uVirada;
    p.x = cos(longitude) >= 0. ? 384. + raio * sin(longitude) : -4000.;
    vec2 f = uFace; float fx = uExpressao.y;
    for (int s = 0; s < 2; s++) {
      float lado = s == 0 ? -1. : 1.;
      float press = s == 0 ? uContato.z : uContato.w;
      vec2 ec = vec2(384. + lado * 121., 359. - 9. * press) + f;
      vec2 er = vec2(115. - 5. * press, 108. - 13. * press);
      vec2 eq = p - ec;
      float de = elipse(eq, er), eyeA = cob(de);
      float lid = clamp(s == 0 ? uLid.x : uLid.y, 0., 1.);
      float happy = clamp(uLid.z, 0., 1.);
      float shut = smoothstep(.66, .995, lid), grin = smoothstep(.58, .99, happy);
      if (uContato.x > .001 || press > .001) {
        vec2 bl = (p - (ec + vec2(lado * 65., 105.))) / vec2(79., 36.);
        col = sobre(col, vec3(.96, .30, .16), exp(-2.0 * dot(bl, bl)) * (.48 * uContato.x + .11 * press));
      }
      float ly = ec.y - er.y - 27. + (2. * er.y + 54.) * lid;
      float lc = ly + 11. * (1. - lid) * (1. - clamp(eq.x * eq.x / (er.x * er.x), 0., 1.));
      float vis = cob(lc - p.y) * (1. - max(shut, grin));
      if (eyeA * vis > .001 || (fx >= 8. && fx < 9. && abs(eq.x) < 140. && abs(eq.y) < 115.)) {
        vec4 olho = sobre(vec4(0.), mix(vec3(1., .998, .993), vec3(.981, .963, .953), smoothstep(32., 102., eq.y)), eyeA);
        vec2 pp = vec2(384. + lado * 86., 360.) + f + uPup + (s == 0 ? uPupLR.xy : uPupLR.zw);
        vec2 q = p - pp;
        float z = max(.52, uExpressao.x);
        float dp = elipse(q, vec2(65., 66.) * z);
        if (fx < 1. || (fx >= 3. && fx < 4.) || (fx >= 5. && fx < 7.)) {
          vec3 ir = mix(TINTA + vec3(.027, .008, 0.), TINTA - vec3(.025, .013, .006), smoothstep(-65., 58., q.y));
          if (fx >= 3. && fx < 4.) ir = vec3(.044, .52, .25);
          olho = sobre(olho, ir, cob(dp) * eyeA);
          if (fx < 1. || (fx >= 5. && fx < 7.)) {
            float brill = cob(length(q - vec2(28., -35.) * z) - 16.5 * z) * cob(dp) * eyeA;
            float pequeno = cob(length(q - vec2(-17., 17.) * z) - (6. + 6. * uBrilhoOlho) * z) * cob(dp) * eyeA;
            olho = sobre(olho, vec3(1., .995, .96), max(brill, .85 * pequeno));
            if (fx >= 5.) {
              float tide = cob(elipse(q - vec2(-3., 32.), vec2(53., 19.) * z));
              vec2 sq = q - vec2(-24., -19.); float sparkle = abs(sq.x) + abs(sq.y) + .55 * min(abs(sq.x), abs(sq.y));
              olho = sobre(olho, vec3(.51, .68, .98), tide * cob(dp) * .50);
              olho = sobre(olho, vec3(1.), max(cob(length(q - vec2(14., 24.)) - 8.), cob(sparkle - 14. - 2. * sin(uExpressao.w * 3.)))
                                         * eyeA * cob(dp));
            }
          }
        }
        if (fx >= 1. && fx < 2.) { // coração, com brilho preso ao formato
          vec2 hq = q / 58.; hq.y *= -.95; hq.y -= .19;
          float k = dot(hq, hq) - .62;
          float h = k*k*k - hq.x*hq.x*hq.y*hq.y*hq.y;
          olho = sobre(olho, mix(vec3(.79, .045, .10), vec3(.99, .24, .33), smoothstep(-44., 32., -q.y)),
                       (1. - smoothstep(-.018, .03, h)) * eyeA);
          olho = sobre(olho, vec3(1., .72, .76), cob(elipse(q + vec2(23., 30.), vec2(9., 5.))) * eyeA * .7);
        } else if (fx >= 2. && fx < 3.) { // estrela dourada
          vec2 qq = gira(q, .14 * sin(uExpressao.w * 2.9));
          float a = atan(qq.y, qq.x) + 1.570796, sec = 1.256637;
          float ang = abs(mod(a + sec * .5, sec) - sec * .5);
          float star = length(qq) * cos(ang - 1.0472) - 29.;
          olho = sobre(olho, vec3(.41, .19, .03), cob(star - 3.) * eyeA);
          olho = sobre(olho, mix(vec3(.94, .48, .05), vec3(1., .84, .21), (1. - smoothstep(-30., 34., qq.y))), cob(star) * eyeA);
        } else if (fx >= 3. && fx < 4.) { // cifrão
          float c1 = curva(q, vec2(24., -25.), vec2(-27., -50.), vec2(-24., -17.), 6.);
          float c2 = curva(q, vec2(-24., -17.), vec2(-23., 2.), vec2(9., 3.), 6.);
          float c3 = curva(q, vec2(9., 3.), vec2(43., 13.), vec2(20., 32.), 6.);
          float c4 = curva(q, vec2(20., 32.), vec2(-2., 47.), vec2(-28., 26.), 6.);
          float dd = min(min(min(c1,c2),min(c3,c4)),tubo(q,vec2(0.,-48.),vec2(0.,48.),4.,4.));
          olho = sobre(olho, vec3(.91, .99, .91), cob(dd) * eyeA);
        } else if (fx >= 4. && fx < 5.) { // espiral seguindo a orientação da pupila
          float r = length(q), ph = atan(q.y, q.x) - uExpressao.w * 4.6 * lado + r * .121;
          float dd = abs(atan(sin(ph), cos(ph))) * max(3., r) - 4.7;
          olho = sobre(olho, TINTA, cob(dd) * cob(r - 61.) * eyeA);
        } else if (fx >= 7. && fx < 8.) { // X
          float ds = min(tubo(q, vec2(-38., -33.), vec2(38., 33.), 9., 9.), tubo(q, vec2(38., -33.), vec2(-38., 33.), 9., 9.));
          olho = sobre(olho, TINTA, cob(ds) * eyeA);
        } else if (fx >= 8. && fx < 9.) { // óculos escuros
          vec2 rg = gira(eq + vec2(0., 5.), lado * .07);
          float dg = elipse(rg, vec2(120., 79.));
          olho = vec4(0.);
          olho = sobre(olho, vec3(.21, .10, .06), cob(dg - 5.));
          olho = sobre(olho, mix(vec3(.085, .075, .13), vec3(.23, .24, .31), (1. - smoothstep(-51., 45., rg.y)) * .77), cob(dg));
          olho = sobre(olho, vec3(.69, .72, .83), cob(abs(rg.y + rg.x * .52 + 14.) - 6.) * cob(dg) * .31);
        } else if (fx >= 9.) { // olhos apertados no esforço
          vec2 qq = vec2(q.x * -lado, q.y);
          float dd = min(tubo(qq, vec2(-46.,-29.), vec2(27.,0.), 8.,9.),
                         tubo(qq, vec2(27.,0.), vec2(-47.,29.), 9.,8.));
          olho = sobre(olho, TINTA, cob(dd) * eyeA);
        }
        if (fx >= 8. && fx < 9.) vis = 1.;
        olho *= vis;
        col = vec4(olho.rgb + col.rgb * (1. - olho.a), olho.a + col.a * (1. - olho.a));
      }
      if (fx < 8. || fx >= 9.) {
        // Cílio sutil acompanhando o fechamento. Mistura entre piscada e sorriso.
        float fold = cob(abs(p.y - lc) - 2.7) * cob(de + 1.) * smoothstep(.04, .22, lid) * (1. - shut);
        col = sobre(col, vec3(.65, .26, .055), fold * .66 * (1. - grin));
        if (shut > .001 || grin > .001) {
          float d = curva(eq, vec2(-81., 11.), vec2(0., mix(28., -58., grin)), vec2(81., 11.), mix(5.6, 8.3, grin));
          col = sobre(col, mix(vec3(.64, .28, .07), SOB, grin), cob(d) * max(shut, grin));
        }
      }
      if (uContato.y > .001) {   // lágrima no canto, com movimento próprio
        float fage = fract(uExpressao.w * (fx >= 5. && fx < 7. ? 1.05 : .7) + (s == 0 ? .08 : .54));
        vec2 tp = eq - vec2(lado * (74. + 16. * fage), 86. + 79. * fage);
        float d = min(elipse(tp, vec2(15. - 4. * fage, 18. + 5. * fage)),
                      tubo(tp, vec2(0., -1.), vec2(-lado * 7., -26.), 12., 1.5));
        float a = uContato.y * (1. - smoothstep(.19, 1., fage));
        col = sobre(col, vec3(.37, .71, .94), cob(d) * a * .88);
        col = sobre(col, vec3(.91, .97, 1.), cob(elipse(tp + vec2(5., 6.), vec2(3.6, 6.))) * a);
      }
      // Sobrancelha: arco simétrico com a rotação sobre seu próprio centro.
      vec4 sb = uSob; float dy = s == 0 ? sb.x : sb.z, rot = s == 0 ? sb.y : sb.w;
      vec2 m0 = vec2(384. + lado * 130., 209.);
      vec2 q = gira(p - m0 - f - vec2(0., dy), rot);
      q.x *= -lado;
      float db = curva(q, vec2(-47., 23.), vec2(-7., -27.), vec2(50., -11.), 17.);
      col = sobre(col, mix(SOB * .92, SOB * 1.08, 1. - smoothstep(-16., 43., q.y)), cob(db));
    }
    if (fx >= 8. && fx < 9.) col = sobre(col, vec3(.18, .09, .065), cob(curva(p - f, vec2(366., 356.), vec2(384., 336.), vec2(402., 356.), 8.)));
    // Boca: visemas animados continuamente; nunca troca a boca por uma imagem plana.
    {
      vec4 b = uBoca;
      float mf = uExpressao.z;
      vec2 q = p - vec2(384. + (mf >= 3.5 ? 17. : 0.), 440.) - f;
      float w = max(12., 92. * b.y), h = 100. * max(.025, b.x);
      float ux = clamp(q.x / w, -1., 1.), arco = 10. * b.z * (1. - ux * ux);
      float dt = elipse(q - vec2(0., h * .26), vec2(w, h * 1.10));
      float dc = -smin(-dt, -(arco - q.y), 24. * min(1., b.x + .12));
      float rd = elipse(q - vec2(0., h * .48), vec2(h * .44 + 8., h * .62));
      float ds = mix(dc, rd, b.w);
      float cav = smoothstep(.035, .22, b.x), tinc = smoothstep(.015, .095, b.x);
      col = sobre(col, mix(BOCA_TOPO, BOCA_IN, smoothstep(0., h * .60, q.y)), cob(ds) * cav);
      float lingua = elipse(q - vec2(0., h * 1.07), vec2(w * .82, h * .57));
      col = sobre(col, LINGUA, cob(max(lingua, ds)) * cav * uLingua);
      if (mf >= 1.5 && mf < 2.5) { // dentes cerrados acompanham a abertura
        float dteeth = max(ds, abs(q.y - h * .36) - max(8., h * .30));
        col = sobre(col, vec3(.995, .974, .91), cob(dteeth) * tinc);
        col = sobre(col, BOCA_IN * .65, cob(max(dteeth + 4., abs(q.y - h * .36) - 2.3)) * tinc * .55);
      }
      float asym = mf >= 3.5 ? -14. : 0.;
      float closed = curva(q, vec2(-w * .73, 11. - 12. * b.z - asym), vec2(0., 11. + 42. * b.z), vec2(w * .73, 11. - 12. * b.z + asym), 7.);
      if (mf >= .5 && mf < 1.5) {
        closed = abs(q.y - 12. - sin(ux * 7.4) * 7.) - 6.;
        closed = max(closed, abs(q.x) - w * .75);
      } else if (mf >= 2.5 && mf < 3.5) {
        closed = min(elipse(q + vec2(5., -13.), vec2(23., 9.)), elipse(q + vec2(-5., -25.), vec2(22., 8.)));
      }
      col = sobre(col, BOCA_IN, cob(closed) * (1. - cav));
    }
  }

  // braços por cima (fora da zona do ombro eles têm contorno próprio de volume)
  if (uFisica.w < .5) for (int s = 0; s < 2; s++) {
    float d = s == 0 ? dL : dR; vec2 S = s == 0 ? uSL : uSR, E = s == 0 ? uEL : uER, Wr = s == 0 ? uWL : uWR; vec4 H = s == 0 ? uHL : uHR;
    if (d > 2. * uPx + 2. && length(p - Wr) > 140.) continue;
    if (abs(uVirada) > .38 && (s == 0 ? -1. : 1.) * sin(uVirada) > .23 && dB < 0.) continue;
    float e = 1.5;
    vec2 n = normalize(vec2(bracoD(p + vec2(e, 0.), S, E, Wr) - bracoD(p - vec2(e, 0.), S, E, Wr), bracoD(p + vec2(0., e), S, E, Wr) - bracoD(p - vec2(0., e), S, E, Wr)) + 1e-5);
    vec3 c = luzMembro(p); c = volume(c, d, n, 44.);
    // no ombro (dentro do corpo) o braço se dissolve na pele: nasce do corpo, sem ombreira nem recorte
    float a = cob(d) * mix(1., smoothstep(56., 160., length(p - S)), cob(dB + 4.));
    if (s == 0) { float dO = (length(p - uSR) < 420.) ? bracoD(p + vec2(-5., -9.), uSR, uER, uWR) : 400.; c = mix(c, vec3(0.55, 0.13, 0.), 0.32 * (1. - smoothstep(-2., 20., dO))); }   // o braço da frente faz sombra no de trás
    if (d <= 2. * uPx + 2.) col = sobre(col, c, a);
    // Palma do punho e gomos abraçam a haste. Seu centro é o mesmo da haste no
    // canvas de acessórios; os volumes passam na frente, não flutuam ao lado.
    float grip = s == 0 ? uFisica.y : uFisica.z;
    if (grip > .001 && length(p-Wr) < 151.) {
      float dir = s == 0 ? -1. : 1.;
      vec2 anchor = Wr + vec2(cos(H.x), sin(H.x)) * 50.;
      vec2 gp = gira(p - anchor, s == 0 ? uGripAngle.x : uGripAngle.y); gp.x *= dir;
      float raio = (s == 0 ? uGripWidth.x : uGripWidth.y) * .5;
      vec4 dedos = s == 0 ? uCurlL : uCurlR;
      float polegar = s == 0 ? uThumb.x : uThumb.y;
      vec2 centroPalma = vec2(-raio*.46-16., -2.);
      float palm = elipse(gp-centroPalma,vec2(30.+raio*.20,43.));
      float peleD = smin(palm,tubo(p,Wr,anchor,27.,23.),12.);
      vec3 pele = luzMembro(p);
      col = sobre(col,mix(pele,vec3(.85,.26,.028)*uLuz.rgb,.3*smoothstep(-30.,30.,gp.y)),cob(peleD));
      // The four pads curl to the near surface; the thumb meets them from above.
      for (int i = 0; i < 4; i++) {
        float f = float(i), fechamento = dedos[i];
        vec2 raiz = vec2(-raio*.63-18., (f-1.5)*17.);
        const float ang = -.12;
        col = dedoArticulado(col,gp,raiz,ang+(f-1.5)*.065,fechamento*.53,
                             42.+raio*.48-4.*abs(f-1.6),9.4-.55*abs(f-1.6),pele);
      }
      col = dedoArticulado(col,gp,vec2(-raio*.64-11.,-31.),-.36+polegar*.55,
                           polegar*.45,36.+raio*.27,11.2,pele);
    } else {
      vec4 M = s == 0 ? uML : uMR;
      vec2 q = gira(p - Wr, H.x); q.y *= sign(H.w); q /= M.w;
      if(length(q) < 142.) {
        vec3 pele = luzMembro(p);
        float base = smin(elipse(q-vec2(21.,-1.),vec2(30.,32.)),tubo(q,vec2(-8.,0.),vec2(16.,0.),24.,28.),8.);
        col = sobre(col,pele,cob(base));
        for (int i = 0; i < 4; i++) {
          float f=float(i);
          float phase=smoothstep(.025*(3.-f), .83+.04*(3.-f), M.z);
          float dobra=mix(dobraPose(M.x,i),dobraPose(M.y,i),phase);
          float spread=mix(.09,.24,1.-dobra);
          float swing=(f-1.5)*spread;
          vec2 raiz=vec2(33.-3.*abs(f-1.65),(f-1.5)*15.5);
          col=dedoArticulado(col,q,raiz,swing,dobra,50.-8.*abs(f-1.66),8.5-.48*abs(f-1.66),pele);
        }
        float joinha=mix(1.-step(.48,abs(M.x-3.)),1.-step(.48,abs(M.y-3.)),M.z);
        col=dedoArticulado(col,q,vec2(10.,19.),.63+joinha*.45,.50-joinha*.32,35.+joinha*13.,11.,pele);
      }
    }
  }
  gl_FragColor = col;
}`;

const OLHOS_FX = Object.freeze({ coracao: 1, estrela: 2, cifrao: 3, espiral: 4, umido: 5, brilho: 6, lagrima: 6,
  xis: 7, oculos: 8, aperta: 9 });
const BOCA_FX = Object.freeze({ onda: 1, dentes: 2, cerrado: 2, beijo: 3, canto: 4 });
const finite = (n, fallback = 0) => Number.isFinite(n) ? n : fallback;
const unit = (n) => Math.max(0, Math.min(1, finite(n)));
const own = (obj, key) => Object.hasOwn(obj, key) ? obj[key] : 0;

export class Vivo {
  constructor(canvas, sdf) {
    const gl = canvas.getContext('webgl', { alpha: true, premultipliedAlpha: true, antialias: false });
    if (!gl) throw new Error('sem WebGL'); this.gl = gl; this.cv = canvas;
    const sh = (t, s) => { const o = gl.createShader(t); gl.shaderSource(o, s); gl.compileShader(o); if (!gl.getShaderParameter(o, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(o)); return o; };
    const pr = gl.createProgram(); gl.attachShader(pr, sh(gl.VERTEX_SHADER, VS)); gl.attachShader(pr, sh(gl.FRAGMENT_SHADER, FS)); gl.linkProgram(pr);
    if (!gl.getProgramParameter(pr, gl.LINK_STATUS)) throw new Error(gl.getProgramInfoLog(pr));
    gl.useProgram(pr); this.pr = pr;
    const b = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, b); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    const la = gl.getAttribLocation(pr, 'a'); gl.enableVertexAttribArray(la); gl.vertexAttribPointer(la, 2, gl.FLOAT, false, 0, 0);
    const tx = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, tx);
    // Os dois canais guardam medidas, não cores. Enviar os bytes evita
    // conversão de cor e falhas de transferência de imagens do Safari.
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.LUMINANCE_ALPHA, 512, 512, 0, gl.LUMINANCE_ALPHA, gl.UNSIGNED_BYTE, sdf);
    if (gl.getError() !== gl.NO_ERROR) throw new Error('textura do Sininho indisponível');
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.NEAREST); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.NEAREST);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
    this.U = {}; const n = gl.getProgramParameter(pr, gl.ACTIVE_UNIFORMS);
    for (let i = 0; i < n; i++) { const u = gl.getActiveUniform(pr, i).name; this.U[u] = gl.getUniformLocation(pr, u); }
    gl.uniform1i(this.U.uSdf, 0);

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
    for (const [k, S] of [['L', P.perna.l], ['R', P.perna.r]]) { v2('uK' + k, S.K); v2('uN' + k, S.N || S.K.map((v, i) => (v + S.A[i]) * .5)); v2('uA' + k, S.A); gl.uniform2f(U['uF' + k], S.pe, finite(S.ponta)); }
    gl.uniform1f(U.uVirada, finite(P.virada)); gl.uniform1f(U.uBrilhoOlho, unit(P.brilhoOlho));
    v2('uFace', P.rosto); v2('uPup', P.pupila); gl.uniform4f(U.uLid, P.palpebra[0], P.palpebra[1], P.alegre, 0);
    gl.uniform4f(U.uSob, P.sob[0], P.sob[1], P.sob[2], P.sob[3]); gl.uniform4f(U.uBoca, P.boca[0], P.boca[1], P.boca[2], P.boca[3]); gl.uniform1f(U.uLingua, P.lingua);
    gl.uniform4f(U.uExpressao, Math.max(.52, Math.min(1.25, finite(P.pupScale, 1))), own(OLHOS_FX, P.faceFx), own(BOCA_FX, P.mouthFx), finite(P.tempo) % 1200);
    const pl = P.pupOffset?.l || [], pr = P.pupOffset?.r || [];
    gl.uniform4f(U.uPupLR, finite(pl[0]), finite(pl[1]), finite(pr[0]), finite(pr[1]));
    gl.uniform4f(U.uContato, unit(P.blush), P.lagrima === true ? 1 : unit(P.lagrima), unit(P.cheek?.[0]), unit(P.cheek?.[1]));
    const al = P.gripAngle || {};
    const grip = (lado) => P.grip?.[lado] ?? (P.braco[lado].pega === 'chuva');
    gl.uniform4f(U.uFisica, Math.max(-45, Math.min(45, finite(P.bend))), +!!grip('l'), +!!grip('r'), +!!P.semBracos);
    gl.uniform2f(U.uGripAngle, finite(al.l, .43), finite(al.r, -.43));
    gl.uniform2f(U.uGripWidth, finite(P.gripWidth?.l, 17), finite(P.gripWidth?.r, 17));
    gl.uniform4f(U.uCurlL, ...(P.dedos?.l?.falanges || [1, 1, 1, 1]));
    gl.uniform4f(U.uCurlR, ...(P.dedos?.r?.falanges || [1, 1, 1, 1]));
    gl.uniform2f(U.uThumb, P.dedos?.l?.polegar ?? 1, P.dedos?.r?.polegar ?? 1);
    gl.uniform1f(U.uBadalo, P.badalo); gl.uniform1f(U.uChaoY, CHAO[1] + up / ay); gl.uniform1f(U.uChaoA, P.semSombra ? 0 : Math.max(0.3, 1 - up / 260));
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
  segCima: [0.32, -1.49, -0.04], segBaixo: [0.62, -1.2, 0.35],
  // Cotovelo ligeiramente aberto, antebraço subindo e punho sem dobra brusca.
  segChuva: [0.22, -1.58, -0.04],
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

// The object and the shader share this palm center, independently of the arm pose.
export function pivoDaMao(braco) {
  return { x: braco.W[0] + Math.cos(braco.ang) * 50, y: braco.W[1] + Math.sin(braco.ang) * 50 };
}

// Index and thumb find the object before the little finger completes the grip.
export function fechamentoDaMao(tempo, reduzido = false) {
  const curva = (atraso, duracao) => reduzido ? 1 : sm((tempo - atraso) / duracao);
  return { falanges: [.15, .12, .09, .06].map(atraso => curva(atraso, .25)), polegar: curva(.04, .24) };
}


export function pegaGuardaChuva(braco, lado, tipo, alvo, pulso, calma = false) {
  const sentido = lado === 'l' ? 1 : -1;
  const inercia = !calma && Number.isFinite(pulso) ? Math.max(-0.10, Math.min(0.10, (pulso - alvo) * 0.42)) : 0;
  const inclinacao = tipo === 'aberto' ? 0.21 + (alvo - 0.3) * 0.42 : 0.18 + (alvo + 0.22) * 0.42;
  return { ...pivoDaMao(braco), angulo: sentido * (inclinacao + inercia) };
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
      // A ação de fora já se inclinou pelo circuito da mola de Rig. Aqui só se
      // resolve a pose específica DESSA mão, sem acenar na outra por engano.
      const explicita = X?.mao === 'soco' ? 'punho' : X?.mao;
      if (explicita && Object.hasOwn(MAO_DESENHO, explicita)) {
        if (explicita === 'aponta' || explicita === 'joinha' || explicita === 'paz' || explicita === 'tchau') {
          const extra = X.d || 0, extra2 = X.d2 || 0;
          junta(1, explicita, explicita);
          pose[0] += extra; pose[1] += extra2;
        }
        mao = explicita;
      }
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
      const MF = MAOS[mao] || (mao === 'paz' ? MAOS.aberta : MAOS.solta), MA = s.maoA[lado]; MA[0] = mola(MA[0], MF[0], 14, dt); MA[1] = mola(MA[1], MF[1], 14, dt);
      // troca do desenho da mão: cruza rápido (0,14 s) com um apertãozinho, como num rig 2D
      const alvoI = Math.max(0, POSES_MAO.indexOf(MAO_DESENHO[mao] || 'solta')), T = s.troca[lado] || (s.troca[lado] = { a: alvoI, b: alvoI, t: 1 });
      if (alvoI !== T.b) { T.a = T.t < 0.5 ? T.a : T.b; T.b = alvoI; T.t = 0; }
      T.t = Math.min(1, T.t + dt / 0.14); const tm = sm(T.t), repouso = (T.a === 0 ? 1 - tm : 0) + (T.b === 0 ? tm : 0);
      const maoUni = [T.a, T.b, tm, (1.12 + 0.14 * repouso) * (1 - 0.13 * Math.sin(Math.PI * T.t))];
      // polegar SEMPRE do lado de dentro (virado para o corpo/cabeça): palma para dentro, como gente
      const perp = [-Math.sin(t3), Math.cos(t3)], dentro = [384 - W[0], 300 - W[1]], pol = perp[0] * dentro[0] + perp[1] * dentro[1] >= 0 ? 1 : -1;
      braco[lado] = { S: S.slice(), E: C, W, ang: t3, mao: maoUni, abre: MA[0], fecha: MA[1], polegar: pol, pega: s.segura[lado] };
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
  const resposta = await fetch(base + 'corpo-refinado-sdf.bin');
  if (!resposta.ok) throw new Error('contorno do Sininho indisponível');
  const dados = new Uint8Array(await resposta.arrayBuffer());
  if (dados.length !== 512 * 512 * 2) throw new Error('contorno do Sininho inválido');
  return new Vivo(canvas, dados);
}
