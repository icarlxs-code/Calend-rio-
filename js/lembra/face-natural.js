import { bocaPosada } from './atuacao.js';

const clamp = (n, min, max) => Math.min(max, Math.max(min, Number.isFinite(n) ? n : 0));
const ease = n => { const x = clamp(n, 0, 1); return x * x * (3 - 2 * x); };
const mix = (a, b, k) => a + (b - a) * k;

/**
 * Visual adapter only. The Rig remains the source of expression, blink, gaze,
 * gesture timing and speech. A rested smile is a small closed curve; laughs
 * and celebration continue to use the original open smile.
 */
export function faceNatural({
  mood = 'feliz', mouth = 'fechada', previous, elapsed = Infinity, scale = 1,
  voice = false, voiceTransition = false, reduced = false, joy = 0, gaze = 0, style = '',
} = {}) {
  const animating = !reduced && !!previous && Number.isFinite(elapsed);
  const dt = animating ? Math.max(0, elapsed) : Infinity;
  const phoneme = voice || voiceTransition;
  const pose = bocaPosada(mouth, previous, dt, scale, phoneme, reduced);
  if (voice) return { ...pose, bocaNatural: [0, 0] };

  // Keep the recorded lip sync and its short post-speech blend verbatim.
  const influence = voiceTransition ? ease((dt - .032) / .075) : 1;
  const gazeSide = clamp(gaze / 24, -1, 1);
  const controls = key => {
    if (key === 'canto') {
      const thinking = mood !== 'confiante';
      return { curve: thinking ? .095 : .32, width: thinking ? .77 : .78,
        slant: (thinking ? .58 : .38) * (Math.abs(gazeSide) > .025 ? gazeSide : .52) };
    }
    if (key === 'fechada') {
      const calm = ['calmo', 'sonolento', 'cansado', 'sono', 'tonto', 'desconfiado', 'zonzo', 'nervoso', 'nojo'].includes(mood);
      const smile = mood === 'amor' ? .42 : calm ? .025 : .115 + .33 * ease(joy);
      return { curve: smile, width: calm ? .76 : .85, slant: gazeSide * .055 };
    }
    return null;
  };
  const a = controls(previous);
  const b = controls(mouth);
  const w = animating ? ease(dt / (phoneme ? .032 : .09)) : 1;
  if (influence > 0 && (b || a && w < 1)) {
    const c = [a?.curve ?? bocaPosada(previous).boca[2], b?.curve ?? bocaPosada(mouth).boca[2]];
    const x = [a?.width ?? bocaPosada(previous).boca[1], b?.width ?? bocaPosada(mouth).boca[1]];
    pose.boca = [pose.boca[0],
      mix(pose.boca[1], mix(x[0], x[1], w), influence),
      mix(pose.boca[2], mix(c[0], c[1], w), influence), pose.boca[3]];
  }
  const ripple = style === 'onda' ? (mood === 'nojo' ? .45 : 1) : 0;
  return { ...pose, bocaNatural: [mix(a?.slant ?? 0, b?.slant ?? 0, w) * influence,
    ripple * influence * (1 - ease(pose.boca[0] / .15))] };
}

/** Shader snippet operating on painted mouth's existing local dx/dy/o. */
export const mouthNaturalGLSL = `
   float limit=max(29.,68.*width);
   float span=clamp(dx/limit,-1.,1.);
   float strokeCenter=uMouth.z*(5.-14.*span*span)+uMouthNatural.x*span*12.
       +uMouthNatural.y*sin(span*4.8+uT*13.)*3.15*(1.-abs(span)*.28);
   float strokeWeight=mix(2.0,3.05,1.-abs(span));
   float closed=(1.-smoothstep(strokeWeight,strokeWeight+1.55,abs(dy-strokeCenter)))*
       (1.-smoothstep(limit-6.,limit,abs(dx)));
   float aperture=smoothstep(.02,.132,o);
   if(aperture<1.){
      // Blend two coverage fields, not their unassociated RGB. This avoids
      // dark streaks at the skin and keeps the line stable between visemes.
      float aLine=closed*(1.-aperture), aPaint=paint*aperture;
      lips=(vec3(.59,.12,.039)*aLine+lips*aPaint)/max(.0001,aLine+aPaint);
      paint=aLine+aPaint;
   }
`;

/**
 * Canvas/decreased GPU fallback. Draw after the full character image using
 * the same source coordinates and pose. No baked smile under a closed mouth.
 * The supplied face plate differs only in the small mouth patch.
 */
export function drawMouthCanvas(c, skin, P) {
  if (!skin || !P.boca) return;
  const [open, width, curve, round] = P.boca;
  const [slant = 0, ripple = 0] = P.bocaNatural || [];
  if (![open, width, curve, round, slant, ripple].every(Number.isFinite)) return;
  const patch = [448, 667, 186, 139];
  c.save();
  c.drawImage(skin, ...patch, ...patch);
  c.translate(542 + (P.rosto?.[0] || 0) * .28, 723 + (P.rosto?.[1] || 0) * .28);
  const o = clamp(open, 0, 1.18), w = .69 + .31 * width - .17 * round;
  const y = -(1 - o) * 8, l = Math.max(29, 68 * w);
  const alpha = ease((o - .02) / .112);
  if (alpha < 1) {
    c.globalAlpha *= 1 - alpha;
    c.strokeStyle = '#962012'; c.lineWidth = 5.4; c.lineCap = 'round';
    c.beginPath();
    for (let i = 0; i <= 24; i++) {
      const u = (i / 12 - 1) * .955;
      const yc = y + curve * (5 - 14 * u * u) + slant * u * 12
        + ripple * Math.sin(u * 4.8 + (P.tempo || 0) * 13) * 3.15 * (1 - Math.abs(u) * .28);
      if (i === 0) c.moveTo(u * l, yc); else c.lineTo(u * l, yc);
    }
    c.stroke();
    if (alpha > 0) c.globalAlpha /= 1 - alpha;
  }
  if (alpha > 0) {
    const h = Math.max(3, 54 * o), ww = 72 * w;
    c.globalAlpha *= alpha;
    c.beginPath();
    if (round > .6) c.ellipse(0, y, ww * .67, h * .86, 0, 0, Math.PI * 2);
    else {
      const tip = y - h * .49 - curve * h * .33, center = y - h * .49 + curve * h * .19;
      c.moveTo(-ww, tip);
      c.bezierCurveTo(-ww * .70, tip - 7, -ww * .54, center, 0, center);
      c.bezierCurveTo(ww * .54, center, ww * .70, tip - 7, ww, tip);
      c.bezierCurveTo(ww * .87, y + h * .52, ww * .51, y + h * 1.12, 0, y + h * 1.1);
      c.bezierCurveTo(-ww * .51, y + h * 1.12, -ww * .87, y + h * .52, -ww, tip);
    }
    c.closePath();
    const g = c.createLinearGradient(0, y - h, 0, y + h);
    g.addColorStop(0, '#981d19'); g.addColorStop(1, '#b42720');
    c.fillStyle = g; c.fill(); c.clip();
    if (P.lingua > .10) {
      c.save(); c.globalAlpha *= clamp(P.lingua, 0, 1);
      c.beginPath(); c.ellipse(0, y + h * .86, ww * .71, h * .54, 0, 0, Math.PI * 2);
      c.fillStyle = '#e94a3e'; c.fill(); c.restore();
    }
    if (P.dentes > .25) {
      c.globalAlpha *= clamp(P.dentes, 0, 1);
      c.fillStyle = '#fff1e0'; c.fillRect(-ww, y - h, ww * 2, h * .83);
    }
  }
  c.restore();
}
