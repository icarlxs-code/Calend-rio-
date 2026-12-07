/* Mãos do Lembra DESENHADAS (vetor), uma ilustração por pose — como num rig de animação 2D profissional:
   o código só escolhe e troca a pose; o desenho de cada mão é fixo, feito com curvas.

   Quadro da mão (unidades do modelo): punho em (0,0), a mão aponta para +x, o polegar fica do lado +y.
   Cada pose vira uma célula de um atlas com 3 canais:
     R = sombreado local (0.5 = cor base; mais claro/escuro em volta)  → o shader aplica a luz do corpo por cima
     G = tinta (linhas finas onde uma parte passa na frente da outra, vincos das juntas, sombrinhas de contato)
     A = silhueta
*/
export const POSES_MAO = ['solta', 'aberta', 'punho', 'joinha', 'aponta', 'paz'];
export const CEL = { px: 256, x0: -30, y0: -85, tam: 170 };   // célula: 170×170 unidades a partir de (x0,y0)

const R = (a) => [Math.cos(a), Math.sin(a)];
/* um dedo: base larga escondida na palma, afinando até a ponta redonda; dobra na junta (curva) */
function dedo(bx, by, ang, L, w, curva = 0) {
  const p = new Path2D(); const [ux, uy] = R(ang), vx = -uy, vy = ux;
  const h0 = w / 2, h1 = w * 0.44, L1 = L * 0.55;
  const [u2x, u2y] = R(ang + curva); const v2x = -u2y, v2y = u2x;
  const mx = bx + ux * L1, my = by + uy * L1, tx = mx + u2x * (L - L1 - h1), ty = my + u2y * (L - L1 - h1);
  const hm = (h0 + h1) / 2 + 0.6;
  p.moveTo(bx - ux * 8 + vx * h0, by - uy * 8 + vy * h0);
  p.quadraticCurveTo(mx + vx * (hm + 0.8), my + vy * (hm + 0.8), tx + v2x * h1, ty + v2y * h1);
  p.arc(tx, ty, h1, Math.atan2(v2y, v2x), Math.atan2(v2y, v2x) - Math.PI, true);
  p.quadraticCurveTo(mx - vx * (hm + 0.8), my - vy * (hm + 0.8), bx - ux * 8 - vx * h0, by - uy * 8 - vy * h0);
  p.arc(bx - ux * 8, by - uy * 8, h0, Math.atan2(-vy, -vx), Math.atan2(-vy, -vx) - Math.PI, true);
  p.closePath();
  return { p, eixo: [bx, by, ang, w, L, mx, my, ang + curva], fade: [bx + ux * 2, by + uy * 2, bx + ux * L * 0.42, by + uy * L * 0.42] };
}
/* um dedo dobrado (visto de cima no punho fechado): gomo arredondado */
function gomoPunho(y, larg, x0 = 30, x1 = 74, inc = 0) {
  const g = gomo((x0 + x1) / 2, y, x1 - x0, larg, inc); g.fade = [x0, y, x0 + 14, y]; return g;
}
function gomo(cx, cy, comp, larg, ang) {
  const p = new Path2D(); const [ux, uy] = R(ang), vx = -uy, vy = ux, r = larg / 2, a = comp / 2 - r;
  const c1 = [cx - ux * a, cy - uy * a], c2 = [cx + ux * a, cy + uy * a];
  const ang0 = Math.atan2(vy, vx);
  p.moveTo(c1[0] + vx * r, c1[1] + vy * r);
  p.lineTo(c2[0] + vx * r, c2[1] + vy * r);
  p.arc(c2[0], c2[1], r, ang0, ang0 - Math.PI, true);
  p.lineTo(c1[0] - vx * r, c1[1] - vy * r);
  p.arc(c1[0], c1[1], r, ang0 - Math.PI, ang0 - 2 * Math.PI, true);
  p.closePath();
  return { p, eixo: [cx, cy, ang, larg, comp, cx, cy, ang], gomo: true };
}
function palma(fechada = false) {
  const p = new Path2D();
  // costas da mão: sai do punho, alarga, cantos macios (não é bola)
  p.moveTo(-6, -27);
  p.bezierCurveTo(4, -38, 30, -40, 52, -35);
  p.bezierCurveTo(64, -32, fechada ? 70 : 67, -16, fechada ? 70 : 66, 2);
  p.bezierCurveTo(fechada ? 69 : 65, 24, 54, 36, 34, 38);
  p.bezierCurveTo(14, 40, -2, 34, -6, 24);
  p.closePath();
  return { p, eixo: [30, 0, 0, 74, 60, 30, 0, 0], palma: true };
}
function polegar(bx, by, ang, L, w, curva = 0) { const d = dedo(bx, by, ang, L, w, curva); d.polegar = true; return d; }

/* as poses: listas de camadas de trás pra frente */
function pose(nome) {
  switch (nome) {
    case 'solta': return [palma(),                                                  // relaxada: dedos juntos, levemente dobrados
      dedo(56, -26, -0.10, 30, 19, 0.22), dedo(61, -11, -0.03, 38, 21, 0.2), dedo(62, 5, 0.03, 41, 22, 0.18),
      dedo(58, 20, 0.10, 37, 21, 0.2), polegar(16, 28, 0.62, 33, 22, 0.25)];
    case 'aberta': return [palma(),
      dedo(55, -27, -0.48, 31, 19), dedo(60, -12, -0.18, 39, 21), dedo(62, 4, 0.09, 42, 22), dedo(58, 19, 0.36, 38, 21),
      polegar(18, 28, 1.05, 34, 22, -0.12)];
    case 'punho': return [palma(true), gomoPunho(-24, 18, 32, 72, -0.06), gomoPunho(-8, 19, 30, 76, -0.02), gomoPunho(8, 19, 30, 76, 0.02), gomoPunho(24, 18, 32, 72, 0.06),
      polegar(12, 30, -0.42, 46, 22, -0.1)];
    case 'joinha': return [palma(true), gomoPunho(-24, 18, 32, 72, -0.06), gomoPunho(-8, 19, 30, 76, -0.02), gomoPunho(8, 19, 30, 76, 0.02), gomoPunho(24, 18, 32, 72, 0.06),
      polegar(30, 26, Math.PI / 2 - 0.12, 50, 24, 0)];
    case 'aponta': return [palma(true), gomoPunho(-24, 18, 32, 72, -0.06), gomoPunho(-8, 19, 30, 76, -0.02), gomoPunho(8, 19, 30, 74, 0.02),
      dedo(60, 21, 0.02, 46, 21),
      polegar(12, 30, -0.5, 44, 22, -0.1)];
    case 'paz': return [palma(true), gomoPunho(-24, 18, 32, 72, -0.06), gomoPunho(-8, 19, 30, 74, -0.02),
      dedo(61, 5, -0.18, 44, 21), dedo(59, 21, 0.24, 42, 21),
      polegar(12, 30, -0.62, 42, 22, -0.1)];
  }
  return [];
}

/* desenha uma pose na célula: devolve {sombra, tinta, alfa} como canvases */
function desenhaPose(nome, s) {
  const mk = () => { const c = document.createElement('canvas'); c.width = c.height = s; const x = c.getContext('2d'); x.setTransform(s / CEL.tam, 0, 0, s / CEL.tam, -CEL.x0 * s / CEL.tam, -CEL.y0 * s / CEL.tam); return [c, x]; };
  const [cS, xS] = mk(), [cT, xT] = mk(), [cA, xA] = mk(), [cB, xB] = mk();   // sombra, tinta, alfa, "o que já está embaixo"
  const larg = 2.4;                                                            // espessura da linha
  const camadas = pose(nome);
  camadas.forEach((c, i) => {
    const [bx, by, ang, w, L, mx, my, ang2] = c.eixo;
    // 1) sombreado: cada parte é um cilindro (claro no meio-alto, escuro nas laterais), luz vindo de cima-esquerda
    const [ux, uy] = R(ang), vx = -uy, vy = ux;
    const cx = c.palma ? 26 : (c.gomo ? bx : mx), cy = c.palma ? -2 : (c.gomo ? by : my), hw = c.palma ? 40 : w / 2;
    const vv = c.palma ? [0, 1] : [vx, vy];
    const g = xS.createLinearGradient(cx - vv[0] * hw, cy - vv[1] * hw, cx + vv[0] * hw, cy + vv[1] * hw);
    g.addColorStop(0, 'rgb(110,0,0)'); g.addColorStop(0.18, 'rgb(150,0,0)'); g.addColorStop(0.45, 'rgb(140,0,0)'); g.addColorStop(0.85, 'rgb(112,0,0)'); g.addColorStop(1, 'rgb(84,0,0)');
    xS.fillStyle = g; xS.fill(c.p);
    // brilho suave na ponta/no topo
    if (!c.palma) { const tx = c.gomo ? bx : bx + Math.cos(ang2) * L * 0.9 + (mx - bx) * 0, ty = c.gomo ? by : by + Math.sin(ang2) * L * 0.9;
      xS.save(); xS.clip(c.p); const rg = xS.createRadialGradient(tx - 3, ty - 4, 0, tx - 3, ty - 4, w * 0.7); rg.addColorStop(0, 'rgba(175,0,0,0.55)'); rg.addColorStop(1, 'rgba(175,0,0,0)'); xS.fillStyle = rg; xS.fill(c.p); xS.restore(); }
    // 2) tinta: some o que esta camada cobre; contorno e sombrinha só sobre o que já existe embaixo
    xT.save(); xT.globalCompositeOperation = 'destination-out'; xT.fill(c.p); xT.restore();
    if (i > 0 && !c.palma) {
      const [cL, xL] = mk();
      xL.save(); xL.filter = `blur(${2.2 * s / CEL.tam}px)`; xL.translate(1.2, 2.2); xL.fillStyle = 'rgba(0,120,0,0.55)'; xL.fill(c.p); xL.restore();   // sombra de contato
      xL.save(); xL.globalCompositeOperation = 'destination-out'; xL.fill(c.p); xL.restore();
      xL.lineWidth = larg; xL.strokeStyle = 'rgb(0,255,0)'; xL.stroke(c.p);                                                                    // contorno
      if (c.fade) { const [a0, b0, a1, b1] = c.fade; const fg = xL.createLinearGradient(a0, b0, a1, b1); fg.addColorStop(0, 'rgba(0,0,0,0)'); fg.addColorStop(1, 'rgba(0,0,0,1)');
        xL.globalCompositeOperation = 'destination-in'; xL.fillStyle = fg; xL.fillRect(CEL.x0, CEL.y0, CEL.tam, CEL.tam); }                       // nasce da palma sem linha
      xL.globalCompositeOperation = 'destination-in'; xL.setTransform(1, 0, 0, 1, 0, 0); xL.drawImage(cB, 0, 0);                         // só onde há algo embaixo
      xT.save(); xT.setTransform(1, 0, 0, 1, 0, 0); xT.drawImage(cL, 0, 0); xT.restore();
    }
    // vinco da junta (curvinha afinada atravessando o dedo) e unha de nada: só nos dedos esticados
    if (!c.palma && !c.gomo) {
      xT.save(); xT.clip(c.p); xT.strokeStyle = 'rgba(0,255,0,0.75)'; xT.lineCap = 'round';
      const jx = mx - Math.cos(ang) * 1, jy = my - Math.sin(ang) * 1;
      xT.lineWidth = 1.9; xT.beginPath(); xT.moveTo(jx + vx * w * 0.32, jy + vy * w * 0.32); xT.quadraticCurveTo(jx + Math.cos(ang) * 3, jy + Math.sin(ang) * 3, jx - vx * w * 0.32, jy - vy * w * 0.32); xT.stroke();
      xT.restore();
    }
    xB.fillStyle = '#000'; xB.fill(c.p); xA.fillStyle = '#000'; xA.fill(c.p);
  });
  return { cS, cT, cA };
}

/** gera o atlas (uma linha de células) codificado R=sombra, G=tinta, A=silhueta */
export function atlasMaos(s = CEL.px) {
  const n = POSES_MAO.length, out = document.createElement('canvas'); out.width = s * n; out.height = s;
  const xo = out.getContext('2d'); const img = xo.createImageData(s * n, s);
  POSES_MAO.forEach((nome, k) => {
    const { cS, cT, cA } = desenhaPose(nome, s);
    const dS = cS.getContext('2d').getImageData(0, 0, s, s).data, dT = cT.getContext('2d').getImageData(0, 0, s, s).data, dA = cA.getContext('2d').getImageData(0, 0, s, s).data;
    for (let y = 0; y < s; y++) for (let x = 0; x < s; x++) {
      const i = (y * s + x) * 4, o = (y * s * n + k * s + x) * 4, a = dA[i + 3];
      img.data[o] = dS[i + 3] ? dS[i] : 128; img.data[o + 1] = dT[i + 3] ? Math.round(dT[i + 1] * dT[i + 3] / 255) : 0; img.data[o + 2] = 0; img.data[o + 3] = a;
    }
  });
  xo.putImageData(img, 0, 0); return out;
}
