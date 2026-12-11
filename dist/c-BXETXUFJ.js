import{d as Y}from"./c-AZVMQN4N.js";Y();Y();var lo=["solta","aberta","punho","joinha","aponta","paz"];var Z=[384,902],Ro={l:[60,548],r:[708,548]},vo=[88,82],So={l:[240,700],r:[528,700]},uo=92,Co="attribute vec2 a;void main(){gl_Position=vec4(a,0.,1.);}",zo=`
#ifdef GL_FRAGMENT_PRECISION_HIGH
precision highp float;
#else
precision mediump float;
#endif
uniform sampler2D uSdf; uniform vec2 uRes; uniform mat3 uInv; uniform float uPx; uniform vec4 uLuz;
uniform vec2 uSL, uEL, uWL, uSR, uER, uWR; uniform vec4 uHL, uHR;      // m\xE3os: \xE2ngulo, abre, fecha, lado do polegar
uniform vec2 uKL, uNL, uAL, uKR, uNR, uAR; uniform vec2 uFL, uFR;                  // pernas: quadril, tornozelo; p\xE9s: giro, ergue
uniform vec2 uFace, uPup; uniform vec4 uLid; uniform vec4 uSob; uniform vec4 uBoca; uniform float uLingua;
uniform float uBadalo, uChaoY, uChaoA, uVirada, uBrilhoOlho;
uniform vec4 uExpressao; // pupila (escala), tipo de olho, boca especial, rel\xF3gio
uniform vec4 uPupLR;     // deslocamentos independentes L/R (ex.: zonzo)
uniform vec4 uContato;   // corado, l\xE1grima, press\xE3o da bochecha esquerda/direita
uniform vec4 uFisica;    // curva do tronco, pega firme L/R, roupa cobrindo bra\xE7os
uniform vec2 uGripAngle; // \xE2ngulo real da haste, calculado junto com o acess\xF3rio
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
float curva(vec2 p, vec2 a, vec2 c, vec2 b, float r) {              // tra\xE7o numa curva (B\xE9zier quadr\xE1tica)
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
  // Zero nos dois canais \xE9 reservado para uma textura ausente.
  if (t.r == 0. && t.a == 0.) return 200.;
  return 512. * (t.r * (256. / 257.) + t.a * (1. / 257.)) - 256.;
}
/* Luz de est\xFAdio fosca da refer\xEAncia: dourado no topo, laranja no centro e
   sombra quente nas laterais. Sem contraste preto ou emenda nas ra\xEDzes. */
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
/* volume nas bordas de um membro: claro do lado da luz, sombra (meia-lua) do outro, como nas pe\xE7as oficiais */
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
  // bra\xE7o de borracha: uma curva s\xF3 (sem cotovelo quebrado), afinando do ombro ao punho
  float d = 4096.; vec2 a = S;
  for (int i = 1; i <= 8; i++) {
    float t = float(i) / 8.; vec2 b = mix(mix(S, E, t), mix(E, Wr, t), t);
    d = min(d, tubo(p, a, b, mix(42., 31., t - 0.125), mix(42., 31., t))); a = b;
  }
  return d; // a m\xE3o \xE9 desenhada a seguir no mesmo espa\xE7o do punho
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
  // S\xF3 a camp\xE2nula e o rosto curvam. Punho e acess\xF3rio mant\xEAm a mesma
  // \xE2ncora, para a haste n\xE3o escorregar entre os dedos durante a rajada.
  vec2 pb = p - vec2(uFisica.x * (1. - smoothstep(15., 545., p.y)), 0.);
  vec4 col = vec4(0.);

  // sombra no ch\xE3o (fica no ch\xE3o quando ele pula)
  { vec2 g = (p - vec2(384., uChaoY)) / vec2(300., 46.); float s = clamp(1. - length(g), 0., 1.); col = sobre(col, vec3(70., 25., 0.) / 255., s * s * 0.32 * uChaoA); }

  float dB = corpoD(pb);
  vec2 bc = vec2(384., 703.); float dOco = elipse(p - bc, vec2(345. * larguraProjetada(), 55.));   // a boca escura do sino
  float aCorpo = cob(dB), aOco = cob(dOco) * aCorpo;

  // por dentro do sino (escuro) \u2014 as pernas e o badalo aparecem por aqui
  { float fundo = smoothstep(bc.y - 46., bc.y + 30., p.y); col = sobre(col, mix(OCO * 0.82, OCO, fundo), aOco); }
  // pernas e p\xE9s (saem de DENTRO do sino)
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
    float escuro = 1. - smoothstep(bc.y - 50., bc.y + 46., p.y);                  // l\xE1 dentro do sino \xE9 escuro
    c = mix(c, vec3(85., 18., 0.) / 255., escuro * 0.9);
    // A borda da camp\xE2nula fica na frente da perna: s\xF3 o tornozelo sai por baixo.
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

  // BRA\xC7OS (calculados antes: o ombro funde com o corpo)
  float dL = (uFisica.w < .5 && length(p - uSL) < 420.) ? bracoD(p, uSL, uEL, uWL) : 400.;
  float dR = (uFisica.w < .5 && length(p - uSR) < 420.) ? bracoD(p, uSR, uER, uWR) : 400.;
  // perto do ombro a uni\xE3o \xE9 macia (o bra\xE7o cresce de dentro do corpo); longe, o bra\xE7o passa POR CIMA do corpo
  float kL = mix(60., 0.5, smoothstep(60., 150., length(p - uSL))), kR = mix(60., 0.5, smoothstep(60., 150., length(p - uSR)));
  float dU = smin(smin(dB, dL, kL), dR, kR);

  // corpo (frente) + a parte fundida do ombro
  {
    float aU = cob(dU) * (1. - cob(dOco) * cob(dB));
    vec3 c = mix(luzCorpo(p), luzVolumeSino(pb), aCorpo);
    if (abs(dB) < 84.) {
      // Leve volume de curvatura, sem linhas: a normal \xE9 medida na pr\xF3pria
      // silhueta, de modo que o aro, o ombro e a borda reagem \xE0 mesma luz.
      vec2 e = vec2(4.,0.);
      vec2 n = normalize(vec2(corpoD(pb+e)-corpoD(pb-e), corpoD(pb+e.yx)-corpoD(pb-e.yx)) + 1e-5);
      float k = max(0., dot(n, normalize(vec2(-.59, -.81))));
      float m = max(0., dot(n, normalize(vec2(.66, .74))));
      float borda = 1. - smoothstep(0., 84., abs(dB));
      c = mix(c, vec3(1., .66, .28) * uLuz.rgb, k * borda * .105);
      c = mix(c, vec3(.79, .235, .008) * uLuz.rgb, m * borda * .17);
    }
    // Pequena oclus\xE3o, um pouco acima da abertura do sino, s\xF3 na frente.
    float rim = 1. - smoothstep(2., 66., abs(dOco));
    c = mix(c, vec3(.89, .285, .01)*uLuz.rgb, rim * smoothstep(572.,674.,p.y) * .18);
    // sombra dos bra\xE7os no corpo (s\xF3 longe do ombro, onde o bra\xE7o passa na frente)
    vec2 o = vec2(-4., -8.); float sL = 1. - smoothstep(-4., 26., (uFisica.w < .5 && length(p + o - uSL) < 420.) ? bracoD(p + o, uSL, uEL, uWL) : 400.);
    float sR = 1. - smoothstep(-4., 26., (uFisica.w < .5 && length(p + o - uSR) < 420.) ? bracoD(p + o, uSR, uER, uWR) : 400.);
    c = mix(c, vec3(0.55, 0.13, 0.), 0.24 * max(sL * smoothstep(120., 200., length(p - uSL)), sR * smoothstep(120., 200., length(p - uSR))) * cob(dB));
    col = sobre(col, c, aU);
  }

  // ROSTO: propor\xE7\xF5es da arte, com p\xE1lpebras e sobrancelhas independentes.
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
        if (fx >= 1. && fx < 2.) { // cora\xE7\xE3o, com brilho preso ao formato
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
        } else if (fx >= 3. && fx < 4.) { // cifr\xE3o
          float c1 = curva(q, vec2(24., -25.), vec2(-27., -50.), vec2(-24., -17.), 6.);
          float c2 = curva(q, vec2(-24., -17.), vec2(-23., 2.), vec2(9., 3.), 6.);
          float c3 = curva(q, vec2(9., 3.), vec2(43., 13.), vec2(20., 32.), 6.);
          float c4 = curva(q, vec2(20., 32.), vec2(-2., 47.), vec2(-28., 26.), 6.);
          float dd = min(min(min(c1,c2),min(c3,c4)),tubo(q,vec2(0.,-48.),vec2(0.,48.),4.,4.));
          olho = sobre(olho, vec3(.91, .99, .91), cob(dd) * eyeA);
        } else if (fx >= 4. && fx < 5.) { // espiral seguindo a orienta\xE7\xE3o da pupila
          float r = length(q), ph = atan(q.y, q.x) - uExpressao.w * 4.6 * lado + r * .121;
          float dd = abs(atan(sin(ph), cos(ph))) * max(3., r) - 4.7;
          olho = sobre(olho, TINTA, cob(dd) * cob(r - 61.) * eyeA);
        } else if (fx >= 7. && fx < 8.) { // X
          float ds = min(tubo(q, vec2(-38., -33.), vec2(38., 33.), 9., 9.), tubo(q, vec2(38., -33.), vec2(-38., 33.), 9., 9.));
          olho = sobre(olho, TINTA, cob(ds) * eyeA);
        } else if (fx >= 8. && fx < 9.) { // \xF3culos escuros
          vec2 rg = gira(eq + vec2(0., 5.), lado * .07);
          float dg = elipse(rg, vec2(120., 79.));
          olho = vec4(0.);
          olho = sobre(olho, vec3(.21, .10, .06), cob(dg - 5.));
          olho = sobre(olho, mix(vec3(.085, .075, .13), vec3(.23, .24, .31), (1. - smoothstep(-51., 45., rg.y)) * .77), cob(dg));
          olho = sobre(olho, vec3(.69, .72, .83), cob(abs(rg.y + rg.x * .52 + 14.) - 6.) * cob(dg) * .31);
        } else if (fx >= 9.) { // olhos apertados no esfor\xE7o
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
        // C\xEDlio sutil acompanhando o fechamento. Mistura entre piscada e sorriso.
        float fold = cob(abs(p.y - lc) - 2.7) * cob(de + 1.) * smoothstep(.04, .22, lid) * (1. - shut);
        col = sobre(col, vec3(.65, .26, .055), fold * .66 * (1. - grin));
        if (shut > .001 || grin > .001) {
          float d = curva(eq, vec2(-81., 11.), vec2(0., mix(28., -58., grin)), vec2(81., 11.), mix(5.6, 8.3, grin));
          col = sobre(col, mix(vec3(.64, .28, .07), SOB, grin), cob(d) * max(shut, grin));
        }
      }
      if (uContato.y > .001) {   // l\xE1grima no canto, com movimento pr\xF3prio
        float fage = fract(uExpressao.w * (fx >= 5. && fx < 7. ? 1.05 : .7) + (s == 0 ? .08 : .54));
        vec2 tp = eq - vec2(lado * (74. + 16. * fage), 86. + 79. * fage);
        float d = min(elipse(tp, vec2(15. - 4. * fage, 18. + 5. * fage)),
                      tubo(tp, vec2(0., -1.), vec2(-lado * 7., -26.), 12., 1.5));
        float a = uContato.y * (1. - smoothstep(.19, 1., fage));
        col = sobre(col, vec3(.37, .71, .94), cob(d) * a * .88);
        col = sobre(col, vec3(.91, .97, 1.), cob(elipse(tp + vec2(5., 6.), vec2(3.6, 6.))) * a);
      }
      // Sobrancelha: arco sim\xE9trico com a rota\xE7\xE3o sobre seu pr\xF3prio centro.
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

  // bra\xE7os por cima (fora da zona do ombro eles t\xEAm contorno pr\xF3prio de volume)
  if (uFisica.w < .5) for (int s = 0; s < 2; s++) {
    float d = s == 0 ? dL : dR; vec2 S = s == 0 ? uSL : uSR, E = s == 0 ? uEL : uER, Wr = s == 0 ? uWL : uWR; vec4 H = s == 0 ? uHL : uHR;
    if (d > 2. * uPx + 2. && length(p - Wr) > 140.) continue;
    if (abs(uVirada) > .38 && (s == 0 ? -1. : 1.) * sin(uVirada) > .23 && dB < 0.) continue;
    float e = 1.5;
    vec2 n = normalize(vec2(bracoD(p + vec2(e, 0.), S, E, Wr) - bracoD(p - vec2(e, 0.), S, E, Wr), bracoD(p + vec2(0., e), S, E, Wr) - bracoD(p - vec2(0., e), S, E, Wr)) + 1e-5);
    vec3 c = luzMembro(p); c = volume(c, d, n, 44.);
    // no ombro (dentro do corpo) o bra\xE7o se dissolve na pele: nasce do corpo, sem ombreira nem recorte
    float a = cob(d) * mix(1., smoothstep(56., 160., length(p - S)), cob(dB + 4.));
    if (s == 0) { float dO = (length(p - uSR) < 420.) ? bracoD(p + vec2(-5., -9.), uSR, uER, uWR) : 400.; c = mix(c, vec3(0.55, 0.13, 0.), 0.32 * (1. - smoothstep(-2., 20., dO))); }   // o bra\xE7o da frente faz sombra no de tr\xE1s
    if (d <= 2. * uPx + 2.) col = sobre(col, c, a);
    // Palma do punho e gomos abra\xE7am a haste. Seu centro \xE9 o mesmo da haste no
    // canvas de acess\xF3rios; os volumes passam na frente, n\xE3o flutuam ao lado.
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
}`,Lo=Object.freeze({coracao:1,estrela:2,cifrao:3,espiral:4,umido:5,brilho:6,lagrima:6,xis:7,oculos:8,aperta:9}),To=Object.freeze({onda:1,dentes:2,cerrado:2,beijo:3,canto:4}),M=(c,e=0)=>Number.isFinite(c)?c:e,W=c=>Math.max(0,Math.min(1,M(c))),po=(c,e)=>Object.hasOwn(c,e)?c[e]:0,oo=class{constructor(e,o){let a=e.getContext("webgl",{alpha:!0,premultipliedAlpha:!0,antialias:!1});if(!a)throw new Error("sem WebGL");this.gl=a,this.cv=e;let t=(y,q)=>{let A=a.createShader(y);if(a.shaderSource(A,q),a.compileShader(A),!a.getShaderParameter(A,a.COMPILE_STATUS))throw new Error(a.getShaderInfoLog(A));return A},s=a.createProgram();if(a.attachShader(s,t(a.VERTEX_SHADER,Co)),a.attachShader(s,t(a.FRAGMENT_SHADER,zo)),a.linkProgram(s),!a.getProgramParameter(s,a.LINK_STATUS))throw new Error(a.getProgramInfoLog(s));a.useProgram(s),this.pr=s;let u=a.createBuffer();a.bindBuffer(a.ARRAY_BUFFER,u),a.bufferData(a.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),a.STATIC_DRAW);let m=a.getAttribLocation(s,"a");a.enableVertexAttribArray(m),a.vertexAttribPointer(m,2,a.FLOAT,!1,0,0);let h=a.createTexture();if(a.bindTexture(a.TEXTURE_2D,h),a.texImage2D(a.TEXTURE_2D,0,a.LUMINANCE_ALPHA,512,512,0,a.LUMINANCE_ALPHA,a.UNSIGNED_BYTE,o),a.getError()!==a.NO_ERROR)throw new Error("textura do Sininho indispon\xEDvel");a.texParameteri(a.TEXTURE_2D,a.TEXTURE_MIN_FILTER,a.NEAREST),a.texParameteri(a.TEXTURE_2D,a.TEXTURE_MAG_FILTER,a.NEAREST),a.texParameteri(a.TEXTURE_2D,a.TEXTURE_WRAP_S,a.CLAMP_TO_EDGE),a.texParameteri(a.TEXTURE_2D,a.TEXTURE_WRAP_T,a.CLAMP_TO_EDGE),this.U={};let g=a.getProgramParameter(s,a.ACTIVE_UNIFORMS);for(let y=0;y<g;y++){let q=a.getActiveUniform(s,y).name;this.U[q]=a.getUniformLocation(s,q)}a.uniform1i(this.U.uSdf,0)}desenha(e,o){let a=this.gl,t=this.U,s=this.cv,u=e.esc,m=e.vira||1,h=e.gira||0,[g,y]=e.amassa||[1,1],q=e.sobe||0,A=Math.cos(h),O=Math.sin(h),v=[u*m*A*g,u*O*g,-u*m*O*y,u*A*y],C=-Z[0],D=-Z[1],w=e.x+(v[0]*C+v[2]*D)+-u*m*O*-q,G=e.y+(v[1]*C+v[3]*D)+u*A*-q,I=v[0]*v[3]-v[1]*v[2],H=v[3]/I,E=-v[1]/I,F=-v[2]/I,k=v[0]/I,r=[H,E,0,F,k,0,-(H*w+F*G),-(E*w+k*G),1];a.viewport(0,0,s.width,s.height),a.clearColor(0,0,0,0),a.clear(a.COLOR_BUFFER_BIT),a.uniformMatrix3fv(t.uInv,!1,r),a.uniform2f(t.uRes,s.width,s.height),a.uniform1f(t.uPx,1/(u*Math.min(g,y)));let p=o.luz||[1,1,1];a.uniform4f(t.uLuz,p[0],p[1],p[2],1);let f=(n,i)=>a.uniform2f(t[n],i[0],i[1]);for(let[n,i]of[["L",o.braco.l],["R",o.braco.r]]){f("uS"+n,i.S),f("uE"+n,i.E),f("uW"+n,i.W),a.uniform4f(t["uH"+n],i.ang,i.abre,i.fecha,i.polegar);let S=i.mao||[0,0,0,1];a.uniform4f(t["uM"+n],S[0],S[1],S[2],S[3])}for(let[n,i]of[["L",o.perna.l],["R",o.perna.r]])f("uK"+n,i.K),f("uN"+n,i.N||i.K.map((S,L)=>(S+i.A[L])*.5)),f("uA"+n,i.A),a.uniform2f(t["uF"+n],i.pe,M(i.ponta));a.uniform1f(t.uVirada,M(o.virada)),a.uniform1f(t.uBrilhoOlho,W(o.brilhoOlho)),f("uFace",o.rosto),f("uPup",o.pupila),a.uniform4f(t.uLid,o.palpebra[0],o.palpebra[1],o.alegre,0),a.uniform4f(t.uSob,o.sob[0],o.sob[1],o.sob[2],o.sob[3]),a.uniform4f(t.uBoca,o.boca[0],o.boca[1],o.boca[2],o.boca[3]),a.uniform1f(t.uLingua,o.lingua),a.uniform4f(t.uExpressao,Math.max(.52,Math.min(1.25,M(o.pupScale,1))),po(Lo,o.faceFx),po(To,o.mouthFx),M(o.tempo)%1200);let l=o.pupOffset?.l||[],R=o.pupOffset?.r||[];a.uniform4f(t.uPupLR,M(l[0]),M(l[1]),M(R[0]),M(R[1])),a.uniform4f(t.uContato,W(o.blush),o.lagrima===!0?1:W(o.lagrima),W(o.cheek?.[0]),W(o.cheek?.[1]));let z=o.gripAngle||{},b=n=>o.grip?.[n]??o.braco[n].pega==="chuva";a.uniform4f(t.uFisica,Math.max(-45,Math.min(45,M(o.bend))),+!!b("l"),+!!b("r"),+!!o.semBracos),a.uniform2f(t.uGripAngle,M(z.l,.43),M(z.r,-.43)),a.uniform2f(t.uGripWidth,M(o.gripWidth?.l,17),M(o.gripWidth?.r,17)),a.uniform4f(t.uCurlL,...o.dedos?.l?.falanges||[1,1,1,1]),a.uniform4f(t.uCurlR,...o.dedos?.r?.falanges||[1,1,1,1]),a.uniform2f(t.uThumb,o.dedos?.l?.polegar??1,o.dedos?.r?.polegar??1),a.uniform1f(t.uBadalo,o.badalo),a.uniform1f(t.uChaoY,Z[1]+q/y),a.uniform1f(t.uChaoA,o.semSombra?0:Math.max(.3,1-q/260)),a.drawArrays(a.TRIANGLES,0,3)}},T=(c,e,o,a)=>c+(e-c)*(1-Math.exp(-o*a)),j=c=>(c=Math.max(0,Math.min(1,c)),c*c*(3-2*c));function _o(c,e,o,[a,t]=vo){let s=e[0]-c[0],u=e[1]-c[1],m=Math.hypot(s,u)||1e-6,h=a+t,g=Math.sqrt(Math.max(0,h*h-m*m))*.62;return[[(c[0]+e[0])/2-u/m*g*o,(c[1]+e[1])/2+s/m*g*o],e.slice()]}var fo={segCima:[.32,-1.49,-.04],segBaixo:[.62,-1.2,.35],segChuva:[.22,-1.58,-.04],solto:[.7,.45,.22],paz:[-.2,-1.25,.35],tchau:[-.55,-.95,.05],comemora:[-.95,-.5,-.1],aponta:[-.12,.03,0],joinha:[.42,-1.4,.95],pulo:[-.45,-.35,-.2]},U=class{constructor(e,o,a,t){this.k1=o/(Math.PI*e),this.k2=1/(2*Math.PI*e)**2,this.k3=a*o/(2*Math.PI*e),this.y=t,this.v=0,this.xp=t}passo(e,o){if(e<=0)return this.y;let a=(o-this.xp)/e;this.xp=o;let t=Math.max(this.k2,e*e/2+e*this.k1/2,e*this.k1);return this.y+=e*this.v,this.v+=e*(o+this.k3*a-this.y-this.k1*this.v)/t,this.y}},mo={solta:"solta",aberta:"aberta",tchau:"aberta",punho:"punho",joinha:"joinha",aponta:"aponta",paz:"paz"},$={solta:[.15,.35],aberta:[1,0],tchau:[1,0],punho:[0,1],aponta:[0,.9],joinha:[0,1]};function Oo(c){return{x:c.W[0]+Math.cos(c.ang)*50,y:c.W[1]+Math.sin(c.ang)*50}}function Do(c,e=!1){let o=(a,t)=>e?1:j((c-a)/t);return{falanges:[.15,.12,.09,.06].map(a=>o(a,.25)),polegar:o(.04,.24)}}function Fo(c,e,o,a,t,s=!1){let u=e==="l"?1:-1,m=!s&&Number.isFinite(t)?Math.max(-.1,Math.min(.1,(t-a)*.42)):0,h=o==="aberto"?.21+(a-.3)*.42:.18+(a+.22)*.42;return{...Oo(c),angulo:u*(h+m)}}var ho=class{constructor(){this.t=0,this.s={olhar:[0,0],olharA:[0,0],vira:0,viraA:0,humor:"feliz",pisca:1.6,piscando:0,alegre:0,fala:0,andar:0,fase:0,x:0,vx:0,badalo:[0,0],acoes:[],pulso:{},ombroA:{},segura:{},ext:{},juntas:{},troca:{},maoA:{l:[.15,.35],r:[.15,.35]},angA:{},sob:[0,0],boca:[1,1,1,0],lingua:1}}olha(e,o){this.s.olhar=[e,o]}virar(e){this.s.vira=e}humor(e){this.s.humor=e}falar(e){this.s.fala=e}andar(e){this.s.andar=e}acao(e,o){this.s.acoes=this.s.acoes.filter(a=>a.nome!==e),this.s.acoes.push({nome:e,t0:this.t,dur:o})}tchau(e=2.4){this.acao("tchau",e)}pulo(){this.acao("pulo",.95)}comemora(e=1.6){this.acao("comemora",e)}aponta(e=1.8){this.acao("aponta",e)}cruza(e=2.2){this.acao("cruza",e)}paz(e=1.6){this.acao("paz",e)}joinha(e=1.6){this.acao("joinha",e)}peso(e,o=.2,a=.25){let t=this.s.acoes.find(u=>u.nome===e);if(!t)return 0;let s=this.t-t.t0;return s>=t.dur?0:Math.min(j(s/o),j((t.dur-s)/a))}fase(e){let o=this.s.acoes.find(a=>a.nome===e);return o?(this.t-o.t0)/o.dur:-1}passo(e){let o=this.s;this.t+=e;let a=this.t;o.acoes=o.acoes.filter(r=>a-r.t0<r.dur);let t=Math.abs(o.andar),s=Math.min(1,t/120);o.fase+=e*(t>1?4.4+t/90:0),o.x+=o.andar*e;let u=o.fase,m=Math.sin(u)*s,h=0,g=0,y=this.fase("pulo");if(y>=0){let r=y*.95;if(r<.16)g=j(r/.16)*.12;else if(r<.72){let p=(r-.16)/.56;h=4*p*(1-p)*150,g=-.09*Math.sin(Math.PI*Math.min(1,p*1.4))}else{let p=(r-.72)/.23;g=.13*Math.sin(Math.PI*p)*(1-p*.3)}}let q=Math.sin(a*2.1)*.012,A={amassa:[1-q*.6+g*.8,1+q-g-Math.abs(Math.cos(u))*.02*s],sobe:h+Math.abs(Math.sin(u))*9*s,gira:m*.035};o.olharA=o.olharA.map((r,p)=>T(r,o.olhar[p],10,e)),o.viraA=T(o.viraA,o.vira,6,e);let O={feliz:[0,.06,[1,1,1,0]],neutro:[0,0,[0,1,.6,0]],surpreso:[-22,0,[.55,.6,0,1]],triste:[-4,-.22,[0,.9,-.7,0]],bravo:[8,.26,[0,.9,-.3,0]],rindo:[-10,.08,[1.1,1.08,1,0]]}[o.humor]||[0,.06,[1,1,1,0]];o.sob=[T(o.sob[0],O[0],8,e),T(o.sob[1],O[1],8,e)],o.alegre=T(o.alegre,o.humor==="rindo"?1:0,14,e);let v=O[2];if(o.fala>0){o.fala-=e;let r=Math.floor(a*9)%6;v=[[.7,1,.8,0],[.35,.9,.6,0],[.55,.62,0,.9],[.04,1,.6,0],[.75,1,1,0],[.3,.7,.2,.7]][r]}o.boca=o.boca.map((r,p)=>T(r,v[p],o.fala>0?30:14,e)),o.pisca-=e,o.pisca<=0&&(o.piscando=.16,o.pisca=2+Math.random()*3.5);let C=0;o.piscando>0&&(o.piscando-=e,C=Math.sin(Math.PI*(1-o.piscando/.16)));let[D,w]=o.olharA,G=o.viraA,I=o.andar,H=(I-o.vx)/Math.max(e,.001);o.vx=I;let E=o.badalo;E[1]+=(-E[0]*38-E[1]*3.2+H*.002-m*1.2)*e,E[0]=Math.max(-.5,Math.min(.5,E[0]+E[1]*e));let F={};for(let[r,p]of[["l",-1],["r",1]]){let f=Ro[r],l=fo.solto.slice(),R="solta",z=0,b=(d,_,qo)=>{if(d<=0)return;let Ao=fo[_];for(let P=0;P<3;P++)l[P]+=(Ao[P]-l[P])*d;d>z&&d>.45&&(z=d,R=qo)},n=o.ext[r];if(n&&(n.pose==="aberto"?b(1,"pulo","aberta"):n.pose==="cima"&&b(1,"segCima","aberta"),l[0]+=n.d||0,l[1]+=n.d2||0),l[0]+=-p*Math.sin(u)*.32*s,l[1]+=Math.max(0,p*Math.sin(u))*.25*s,r==="r"){let d=this.peso("tchau",.3,.35);if(b(d,"tchau","tchau"),d>0){let _=a*Math.PI*2*1.7;l[1]+=Math.sin(_)*.32*d,l[2]+=Math.sin(_-.9)*.42*d}}{let d=this.peso("comemora",.25,.35);b(d,"comemora","aberta"),d>0&&(l[1]+=Math.sin(a*11+(p>0?0:1.4))*.16*d)}r==="r"&&b(this.peso("aponta",.3,.35),"aponta","aponta"),r==="r"&&b(this.peso("joinha",.3,.35),"joinha","joinha"),r==="r"&&b(this.peso("paz",.3,.35),"paz","paz");let i=n?.mao==="soco"?"punho":n?.mao;if(i&&Object.hasOwn(mo,i)){if(i==="aponta"||i==="joinha"||i==="paz"||i==="tchau"){let d=n.d||0,_=n.d2||0;b(1,i,i),l[0]+=d,l[1]+=_}R=i}let S=o.segura[r]==="chuva";o.segura[r]&&(b(1,S?"segChuva":o.segura[r]==="cima"?"segCima":"segBaixo","punho"),S&&n&&(l[0]+=(n.d||0)*.23,l[1]+=(n.d2||0)*.28)),h>20&&!S&&b(Math.min(1,h/80),"pulo","aberta");let L=o.juntas[r]||(o.juntas[r]=[new U(2.1,.62,-.35,l[0]),new U(2.3,.5,0,l[1]),new U(2.9,.42,0,l[2])]),ao=L[0].passo(e,l[0]),eo=L[1].passo(e,l[1]-L[0].v*.09),bo=L[2].passo(e,l[2]-(L[0].v+L[1].v)*.06),[to,ro]=vo,X=p>0?ao:Math.PI-ao,co=X+p*eo,J=X+p*(eo+bo),V=[f[0]+Math.cos(X)*to,f[1]+Math.sin(X)*to],N=[V[0]+Math.cos(co)*ro,V[1]+Math.sin(co)*ro],xo=[2*V[0]-(f[0]+N[0])/2,2*V[1]-(f[1]+N[1])/2],so=$[R]||(R==="paz"?$.aberta:$.solta),B=o.maoA[r];B[0]=T(B[0],so[0],14,e),B[1]=T(B[1],so[1],14,e);let K=Math.max(0,lo.indexOf(mo[R]||"solta")),x=o.troca[r]||(o.troca[r]={a:K,b:K,t:1});K!==x.b&&(x.a=x.t<.5?x.a:x.b,x.b=K,x.t=0),x.t=Math.min(1,x.t+e/.14);let Q=j(x.t),go=(x.a===0?1-Q:0)+(x.b===0?Q:0),yo=[x.a,x.b,Q,(1.12+.14*go)*(1-.13*Math.sin(Math.PI*x.t))],io=[-Math.sin(J),Math.cos(J)],no=[384-N[0],300-N[1]],Mo=io[0]*no[0]+io[1]*no[1]>=0?1:-1;F[r]={S:f.slice(),E:xo,W:N,ang:J,mao:yo,abre:B[0],fecha:B[1],polegar:Mo,pega:o.segura[r]}}let k={};for(let[r,p]of[["l",1],["r",-1]]){let f=So[r],l=p*Math.sin(u)*s,R=Math.max(0,p*Math.cos(u))*s,z=l*.3,b=[f[0]+Math.sin(z)*uo,f[1]+Math.cos(z)*uo-R*16-(h>20?8:0)];k[r]={K:f,A:b,pe:-l*.2+(h>20?r==="l"?-.15:.15:0)}}return{vista:A,braco:F,perna:k,rosto:[G*26+D*5,w*4],pupila:[D*17,w*11],palpebra:[C,C],alegre:o.alegre,sob:[o.sob[0]-C*3+w*3,o.sob[1],o.sob[0]-C*3+w*3,-o.sob[1]],boca:o.boca,lingua:o.boca[3]>.5?0:1,badalo:E[0]}}};async function ko(c,e){let o=await fetch(e+"corpo-refinado-sdf.bin");if(!o.ok)throw new Error("contorno do Sininho indispon\xEDvel");let a=new Uint8Array(await o.arrayBuffer());if(a.length!==512*512*2)throw new Error("contorno do Sininho inv\xE1lido");return new oo(c,a)}export{_o as a,Oo as b,Do as c,Fo as d,ho as e,ko as f};
