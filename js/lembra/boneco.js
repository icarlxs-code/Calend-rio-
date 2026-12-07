/* O LEMBRA COMO UM PERSONAGEM SÓ (rig 2D, no estilo Spine/Live2D)
   Uma pele única (atlas) colada numa malha de triângulos; um esqueleto por dentro move a malha.
   Cada ponto da pele obedece a até 4 ossos (pesos macios nas juntas): o braço nasce DE DENTRO do corpo,
   as pernas saem de dentro da boca do sino, e o rosto é parte do corpo (ossos próprios para olhos, pupilas,
   sobrancelhas e boca). As mãos são trocas no osso da mão (12 formas de dedos) com transição suave.

   Pose de cada osso (tudo relativo à pose neutra, eixos do DESENHO, não do osso):
     x, y   deslocamento em px do desenho      r      giro (rad)
     sx, sy escala horizontal / vertical do desenho
   O desenho do modelo é o "quadro" (1532×1060), com o chão do boneco em `chao`. */

const VS = `attribute vec2 p;attribute vec2 u;uniform vec2 res;uniform vec4 m;uniform vec2 mo;varying vec2 v;
void main(){vec2 q=vec2(m.x*p.x+m.z*p.y+mo.x,m.y*p.x+m.w*p.y+mo.y);gl_Position=vec4(q.x/res.x*2.-1.,1.-q.y/res.y*2.,0.,1.);v=u;}`;
const FS = `precision mediump float;uniform sampler2D t;uniform float a;uniform float corte;uniform vec3 luz;varying vec2 v;
void main(){vec4 c=texture2D(t,v);if(c.a<corte)discard;gl_FragColor=vec4(c.rgb*luz,c.a)*a;}`;

/* matrizes afins 2×3: [a, b, c, d, e, f] → x' = a·x + c·y + e, y' = b·x + d·y + f */
const mul = (A, B) => [A[0] * B[0] + A[2] * B[1], A[1] * B[0] + A[3] * B[1], A[0] * B[2] + A[2] * B[3], A[1] * B[2] + A[3] * B[3], A[0] * B[4] + A[2] * B[5] + A[4], A[1] * B[4] + A[3] * B[5] + A[5]];
const inv = (A) => { const d = A[0] * A[3] - A[1] * A[2] || 1e-9; return [A[3] / d, -A[1] / d, -A[2] / d, A[0] / d, (A[2] * A[5] - A[3] * A[4]) / d, (A[1] * A[4] - A[0] * A[5]) / d]; };
const rot = (r) => { const c = Math.cos(r), s = Math.sin(r); return [c, s, -s, c, 0, 0]; };
const tr = (x, y) => [1, 0, 0, 1, x, y];
const ap = (M, x, y) => [M[0] * x + M[2] * y + M[4], M[1] * x + M[3] * y + M[5]];
export const angDe = (M) => Math.atan2(M[1], M[0]);
const norm = (a) => Math.atan2(Math.sin(a), Math.cos(a));

export const POSE0 = () => ({ x: 0, y: 0, r: 0, sx: 1, sy: 1 });

export class Boneco {
  /** modelo: o modelo.json; imagem: a pele (Image/ImageBitmap/canvas) */
  constructor(canvas, modelo, imagem) {
    this.cv = canvas; this.M = modelo;
    const gl = canvas.getContext('webgl', { alpha: true, premultipliedAlpha: true, stencil: true, antialias: true, preserveDrawingBuffer: false });
    if (!gl) throw new Error('sem WebGL');
    this.gl = gl;
    // ESQUELETO: pose neutra no mundo, pose neutra relativa ao pai
    const O = modelo.ossos; this.ossos = O; this.id = Object.fromEntries(O.map((b, i) => [b.nome, i]));
    this.rest = O.map((b) => mul(tr(b.x, b.y), rot(b.ang)));
    this.restInv = this.rest.map(inv);
    this.pai = O.map((b) => (b.pai == null ? -1 : this.id[b.pai]));
    this.local = O.map((b, i) => (this.pai[i] < 0 ? this.rest[i] : mul(this.restInv[this.pai[i]], this.rest[i])));
    this.pose = O.map(POSE0); this.mundo = O.map(() => [1, 0, 0, 1, 0, 0]); this.pele = O.map(() => [1, 0, 0, 1, 0, 0]);
    // MALHAS: tudo num buffer só (uma subida por quadro)
    let nv = 0, ni = 0; for (const m of modelo.malhas) { nv += m.v.length / 2; ni += m.t.length; }
    this.rp = new Float32Array(nv * 2); this.pos = new Float32Array(nv * 2); const uv = new Float32Array(nv * 2), ix = new Uint16Array(ni);
    this.wi = new Int16Array(nv * 4).fill(-1); this.wv = new Float32Array(nv * 4);
    this.malha = {}; this.ordem = [];
    let ov = 0, oi = 0;
    for (const m of modelo.malhas) {
      const n = m.v.length / 2; this.rp.set(m.v, ov * 2); uv.set(m.uv, ov * 2);
      m.w.forEach((ws, k) => ws.forEach(([b, w], j) => { this.wi[(ov + k) * 4 + j] = b; this.wv[(ov + k) * 4 + j] = w; }));
      for (let k = 0; k < m.t.length; k++) ix[oi + k] = m.t[k] + ov;
      this.malha[m.nome] = { nome: m.nome, v0: ov, nv: n, i0: oi, ni: m.t.length, a: 1 };
      ov += n; oi += m.t.length;
    }
    this.pos.set(this.rp);
    // GL
    const sh = (tipo, src) => { const s = gl.createShader(tipo); gl.shaderSource(s, src); gl.compileShader(s); if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(s)); return s; };
    const pr = gl.createProgram(); gl.attachShader(pr, sh(gl.VERTEX_SHADER, VS)); gl.attachShader(pr, sh(gl.FRAGMENT_SHADER, FS)); gl.linkProgram(pr); gl.useProgram(pr);
    this.U = Object.fromEntries(['res', 'm', 'mo', 't', 'a', 'corte', 'luz'].map((n) => [n, gl.getUniformLocation(pr, n)]));
    this.bp = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, this.bp); gl.bufferData(gl.ARRAY_BUFFER, this.pos, gl.DYNAMIC_DRAW);
    const lp = gl.getAttribLocation(pr, 'p'); gl.enableVertexAttribArray(lp); gl.vertexAttribPointer(lp, 2, gl.FLOAT, false, 0, 0);
    const bu = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, bu); gl.bufferData(gl.ARRAY_BUFFER, uv, gl.STATIC_DRAW);
    const lu = gl.getAttribLocation(pr, 'u'); gl.enableVertexAttribArray(lu); gl.vertexAttribPointer(lu, 2, gl.FLOAT, false, 0, 0);
    const bi = gl.createBuffer(); gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, bi); gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, ix, gl.STATIC_DRAW);
    const tx = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, tx);
    gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, true);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, imagem);
    gl.generateMipmap(gl.TEXTURE_2D);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
    gl.uniform1i(this.U.t, 0); gl.uniform3f(this.U.luz, 1, 1, 1);
    gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
    this.luz = [1, 1, 1];
    this.chao = [modelo.ossos[0].x, modelo.ossos[0].y];   // a raiz fica no chão, no meio do boneco
  }

  /* ---------- esqueleto ---------- */
  P(nome) { return this.pose[this.id[nome]]; }
  reset() { this.pose.forEach((p) => Object.assign(p, POSE0())); }
  /** calcula o mundo de cada osso (pais antes dos filhos, como vem do construtor) */
  calcula() {
    const O = this.ossos;
    for (let i = 0; i < O.length; i++) {
      const p = this.pose[i], a = O[i].ang, cA = Math.cos(-a), sA = Math.sin(-a);
      // deslocamento e escala nos eixos do DESENHO (convertidos para o eixo do osso na pose neutra)
      const dl = [cA * p.x - sA * p.y, sA * p.x + cA * p.y];
      let L = mul(this.local[i], tr(dl[0], dl[1])); L = mul(L, rot(p.r));
      if (p.sx !== 1 || p.sy !== 1) L = mul(L, mul(rot(-a), mul([p.sx, 0, 0, p.sy, 0, 0], rot(a))));
      this.mundo[i] = this.pai[i] < 0 ? L : mul(this.mundo[this.pai[i]], L);
      this.pele[i] = mul(this.mundo[i], this.restInv[i]);
    }
  }
  /** onde está um ponto do osso (na pose atual), no quadro */
  ponto(nome, u = 0) { const M = this.mundo[this.id[nome]], L = this.ossos[this.id[nome]].len; return ap(M, u * L, 0); }
  /** IK de dois ossos: leva o fim do `b` (ex. punho) até o alvo `T`, dobrando a junta para o lado `dobra` (±1) */
  ik(a, b, T, dobra = 1) {
    this.calcula();
    const ia = this.id[a], ib = this.id[b];
    const S = ap(this.mundo[ia], 0, 0), E = ap(this.mundo[ib], 0, 0), Wn = this.ponto(b, 1);
    const L1 = Math.hypot(E[0] - S[0], E[1] - S[1]), L2 = Math.hypot(Wn[0] - E[0], Wn[1] - E[1]);
    let dx = T[0] - S[0], dy = T[1] - S[1], d = Math.hypot(dx, dy) || 1e-6; const dd = Math.max(Math.abs(L1 - L2) + 1, Math.min(L1 + L2 - 0.5, d));
    const base = Math.atan2(dy, dx), cosA = (L1 * L1 + dd * dd - L2 * L2) / (2 * L1 * dd), A = Math.acos(Math.max(-1, Math.min(1, cosA)));
    const th1 = base + dobra * A, cur1 = Math.atan2(E[1] - S[1], E[0] - S[0]);
    this.pose[ia].r = norm(this.pose[ia].r + norm(th1 - cur1));
    this.calcula();
    const E2 = ap(this.mundo[ib], 0, 0), W2 = this.ponto(b, 1), cur2 = Math.atan2(W2[1] - E2[1], W2[0] - E2[0]), th2 = Math.atan2(T[1] - E2[1], T[0] - E2[0]);
    this.pose[ib].r = norm(this.pose[ib].r + norm(th2 - cur2));
  }
  /** gira o osso para que sua direção no mundo seja `ang` (rad) */
  aponta(nome, ang) { this.calcula(); const i = this.id[nome], c = angDe(this.mundo[i]); this.pose[i].r = norm(this.pose[i].r + norm(ang - c)); }

  /* ---------- pele ---------- */
  deforma() {
    this.calcula();
    const n = this.rp.length / 2, rp = this.rp, pos = this.pos, wi = this.wi, wv = this.wv, K = this.pele;
    const ch = this.malha.chao;
    for (let k = 0; k < n; k++) {
      const x = rp[2 * k], y = rp[2 * k + 1]; let X = 0, Y = 0;
      if (ch && k >= ch.v0 && k < ch.v0 + ch.nv) { pos[2 * k] = x; pos[2 * k + 1] = y; continue; } // a sombra do chão fica no chão
      for (let j = 0; j < 4; j++) {
        const b = wi[4 * k + j]; if (b < 0) break; const w = wv[4 * k + j], M = K[b];
        X += w * (M[0] * x + M[2] * y + M[4]); Y += w * (M[1] * x + M[3] * y + M[5]);
      }
      pos[2 * k] = X; pos[2 * k + 1] = Y;
    }
  }

  /* ---------- desenho ----------
     vista: { x, y } = onde fica o chão do boneco no canvas (px do canvas), esc = px do canvas por px do desenho,
     vira = -1 espelha (olhando para o outro lado), gira = giro do boneco todo em volta do chão */
  desenha(vista, camadas) {
    const gl = this.gl, U = this.U, cv = this.cv;
    this.deforma();
    gl.bindBuffer(gl.ARRAY_BUFFER, this.bp); gl.bufferSubData(gl.ARRAY_BUFFER, 0, this.pos);
    gl.viewport(0, 0, cv.width, cv.height); gl.clearColor(0, 0, 0, 0); gl.clearStencil(0);
    gl.stencilMask(0xff); gl.clear(gl.COLOR_BUFFER_BIT | gl.STENCIL_BUFFER_BIT);
    const e = vista.esc, s = vista.vira || 1, g = vista.gira || 0, c = Math.cos(g), sn = Math.sin(g);
    const V = mul(mul(mul(tr(vista.x, vista.y), [e * s, 0, 0, e, 0, 0]), rot(g)), tr(-this.chao[0], -this.chao[1]));
    void c; void sn;
    gl.uniform2f(U.res, cv.width, cv.height); gl.uniform4f(U.m, V[0], V[1], V[2], V[3]); gl.uniform2f(U.mo, V[4], V[5]);
    gl.uniform3f(U.luz, this.luz[0], this.luz[1], this.luz[2]);
    for (const c of camadas) this.passo(c);
    gl.disable(gl.STENCIL_TEST); gl.colorMask(true, true, true, true);
  }
  /** um passo da lista: { m: nome, a: alfa, marca: bit do estêncil, so: só onde o bit está marcado } */
  passo({ m, a = 1, marca = 0, so = 0, corte = 0, corteMarca = 0.02 }) {
    const gl = this.gl, U = this.U, me = this.malha[m]; if (!me || a <= 0.003) return;
    const draw = () => gl.drawElements(gl.TRIANGLES, me.ni, gl.UNSIGNED_SHORT, me.i0 * 2);
    if (so) { gl.enable(gl.STENCIL_TEST); gl.stencilMask(0); gl.stencilFunc(gl.EQUAL, so, so); } else gl.disable(gl.STENCIL_TEST);
    gl.colorMask(true, true, true, true); gl.uniform1f(U.a, a); gl.uniform1f(U.corte, corte); draw();
    if (marca) { // segunda passada, invisível: marca no estêncil onde a peça é opaca
      gl.enable(gl.STENCIL_TEST); gl.stencilMask(marca); gl.stencilFunc(gl.ALWAYS, marca, marca); gl.stencilOp(gl.KEEP, gl.KEEP, gl.REPLACE);
      gl.colorMask(false, false, false, false); gl.uniform1f(U.corte, corteMarca); draw();
      gl.colorMask(true, true, true, true); gl.stencilMask(0); gl.disable(gl.STENCIL_TEST);
    }
  }
}

/** carrega modelo + pele */
export async function carregaBoneco(canvas, base) {
  const [modelo, img] = await Promise.all([
    fetch(base + 'modelo.json').then((r) => r.json()),
    new Promise((ok, erro) => { const i = new Image(); i.onload = () => ok(i); i.onerror = () => erro(new Error('pele')); i.src = base + 'pele.webp'; }),
  ]);
  return new Boneco(canvas, modelo, img);
}
