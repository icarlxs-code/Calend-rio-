/* Exportação e revisão da retrospectiva (fora do app). Usa o MESMO motor do app (js/retro/*).
   node tools/retro/render.mjs --pessoa camila --sheet            → folhas de contato nos beats
   node tools/retro/render.mjs --pessoa camila --stills 1.2,3.4   → quadros soltos
   node tools/retro/render.mjs --pessoa camila --video saida.mp4 [--draft]  → MP4 1080×1920 60 fps com som masterizado
   Dados: pessoas fictícias de tools/retro/exemplos.mjs ou --json arquivo com a entrada de montaDados(). */
import { createCanvas, GlobalFonts, loadImage } from '@napi-rs/canvas';
import { spawn, execFileSync } from 'node:child_process';
import { writeFileSync, readFileSync, mkdirSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { montaDados } from '../../js/retro/dados.js';
import { planeja, linhaDoTempo, W, H } from '../../js/retro/plano.js';
import { desenha } from '../../js/retro/motor.js';
import { renderizaSom, wav } from '../../js/retro/som.js';
import { PESSOAS } from './exemplos.mjs';

const AQUI = dirname(fileURLToPath(import.meta.url)), RAIZ = join(AQUI, '..', '..');
const arg = (k, def = null) => { const i = process.argv.indexOf(`--${k}`); return i < 0 ? def : process.argv[i + 1] && !process.argv[i + 1].startsWith('--') ? process.argv[i + 1] : true; };
const OUT = arg('out', join(RAIZ, 'out', 'retro'));
mkdirSync(OUT, { recursive: true });

for (const w of [400, 600, 700, 800, 900]) GlobalFonts.registerFromPath(join(AQUI, 'fonts', `nunito-${w === 700 ? 800 : w}.ttf`), `Nunito${w}`);
const F = (peso, px) => `${px}px Nunito${[400, 600, 700, 800, 900].reduce((a, b) => (Math.abs(b - peso) < Math.abs(a - peso) ? b : a))}`;

export async function prepara(entrada, opts = {}) {
  const img = {};
  for (const n of ['acena', 'joia', 'festa', 'voa', 'feliz']) img[n] = await loadImage(readFileSync(join(RAIZ, 'assets', 'mascot', '3d', `${n}.webp`)));
  const d = montaDados(entrada), p = planeja(d, opts);
  return { d, p, A: { F, img } };
}

function quadro(ctx, t, s, escala = 1) { ctx.setTransform(escala, 0, 0, escala, 0, 0); desenha(ctx, t, s.p, s.d, s.A); }

async function folhas(s, nome) {
  const tempos = [];
  for (const c of s.p.cenas) { for (const [k, v] of Object.entries(c.b)) tempos.push({ t: c.ini + v + 0.3, r: `${c.id}.${k}` }); tempos.push({ t: c.ini + c.dur - 0.75, r: `${c.id}.leitura` }); }
  tempos.sort((a, b) => a.t - b.t);
  const tw = 270, th = 480, cols = 6, rows = 2, porFolha = cols * rows, arqs = [];
  const peq = createCanvas(W, H), pc = peq.getContext('2d');
  for (let f = 0; f * porFolha < tempos.length; f++) {
    const fol = createCanvas(cols * tw, rows * (th + 34)), fc = fol.getContext('2d'); fc.fillStyle = '#000'; fc.fillRect(0, 0, fol.width, fol.height);
    tempos.slice(f * porFolha, (f + 1) * porFolha).forEach((q, i) => {
      quadro(pc, q.t, s); const x = (i % cols) * tw, y = Math.floor(i / cols) * (th + 34);
      fc.drawImage(peq, x, y, tw, th); fc.fillStyle = '#fff'; fc.font = '18px Nunito800'; fc.fillText(`${q.t.toFixed(2)}s ${q.r}`, x + 6, y + th + 24);
    });
    const a = join(OUT, `${nome}-folha-${f + 1}.png`); writeFileSync(a, fol.toBuffer('image/png')); arqs.push(a);
  }
  return arqs;
}

/** sequência densa de uma janela (transições): tempos de a até b a cada passo */
async function janela(s, nome, a, b, passo) {
  const tempos = []; for (let t = a; t <= b + 1e-6; t += passo) tempos.push(t);
  const tw = 216, th = 384, cols = Math.min(8, tempos.length), rows = Math.ceil(tempos.length / cols);
  const fol = createCanvas(cols * tw, rows * (th + 30)), fc = fol.getContext('2d'), peq = createCanvas(W, H), pc = peq.getContext('2d');
  fc.fillStyle = '#000'; fc.fillRect(0, 0, fol.width, fol.height);
  tempos.forEach((t, i) => { quadro(pc, t, s); const x = (i % cols) * tw, y = Math.floor(i / cols) * (th + 30); fc.drawImage(peq, x, y, tw, th); fc.fillStyle = '#fff'; fc.font = '16px Nunito800'; fc.fillText(`${t.toFixed(3)}s`, x + 6, y + th + 21); });
  const arq = join(OUT, `${nome}-janela-${a.toFixed(2)}-${b.toFixed(2)}.png`); writeFileSync(arq, fol.toBuffer('image/png')); return arq;
}

function ffmpeg(args, opts = {}) { return execFileSync('ffmpeg', ['-hide_banner', '-loglevel', 'error', ...args], { stdio: ['ignore', 'pipe', 'pipe'], ...opts }); }

async function video(s, arquivo, { draft = false } = {}) {
  const fps = draft ? 30 : 60, esc = draft ? 0.5 : 1, w = Math.round(W * esc), h = Math.round(H * esc), n = Math.round(s.p.dur * fps);
  // 1) som: mesmo plano → WAV → masterização em duas passadas (−14 LUFS integrados, pico verdadeiro ≤ −1 dBTP)
  // trilha a 70% (os golpes respiram); ganho linear + limitador de pico (não comprime a dinâmica como o loudnorm dinâmico)
  const sr = 48000, { L, R } = renderizaSom(s.p, sr, { trilha: 0.7 }), cru = join(OUT, 'som-cru.wav'), mast = join(OUT, 'som-master.wav');
  writeFileSync(cru, wav(L, R, sr));
  const mede = (f) => Number(/I:\s+(-?[\d.]+) LUFS/.exec(execFileSync('bash', ['-c', `ffmpeg -hide_banner -nostats -i "${f}" -filter_complex ebur128=peak=true -f null - 2>&1 | tail -12`], { encoding: 'utf8' }))[1]);
  const aplica = (g) => ffmpeg(['-y', '-i', cru, '-af', `volume=${g.toFixed(2)}dB,alimiter=limit=0.70:attack=2:release=80:level=false,aresample=48000`, '-c:a', 'pcm_f32le', '-ar', '48000', mast]);
  let g = -14 - mede(cru); aplica(g);
  for (let k = 0; k < 2; k++) { const e = -14 - mede(mast); if (Math.abs(e) < 0.15) break; g += e; aplica(g); }
  // 2) imagem: quadro a quadro, direto para o codificador
  const can = createCanvas(w, h), ctx = can.getContext('2d');
  const enc = spawn('ffmpeg', ['-hide_banner', '-loglevel', 'error', '-y', '-f', 'rawvideo', '-pix_fmt', 'rgba', '-s', `${w}x${h}`, '-r', String(fps), '-i', '-', '-i', mast,
    '-c:v', 'libx264', '-preset', draft ? 'veryfast' : 'slow', '-crf', draft ? '23' : '16', '-profile:v', 'high', '-pix_fmt', 'yuv420p', '-colorspace', 'bt709', '-color_primaries', 'bt709', '-color_trc', 'bt709',
    '-c:a', 'aac', '-b:a', '192k', '-ar', '48000', '-movflags', '+faststart', '-shortest', arquivo], { stdio: ['pipe', 'inherit', 'inherit'] });
  const t0 = Date.now();
  for (let f = 0; f < n; f++) {
    quadro(ctx, f / fps, s, esc);
    const buf = Buffer.from(ctx.getImageData(0, 0, w, h).data.buffer);
    if (!enc.stdin.write(buf)) await new Promise((r) => enc.stdin.once('drain', r));
    if (f % (fps * 10) === 0) process.stderr.write(`quadro ${f}/${n} (${((Date.now() - t0) / 1000).toFixed(0)} s)\n`);
  }
  enc.stdin.end(); await new Promise((r, j) => enc.on('close', (c) => (c ? j(new Error(`ffmpeg ${c}`)) : r())));
  return { arquivo, quadros: n, fps, w, h };
}

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
  const nome = arg('pessoa', 'camila'), entrada = arg('json') ? JSON.parse(readFileSync(arg('json'), 'utf8')) : PESSOAS[nome];
  const so = arg('so') ? String(arg('so')).split(',') : null;
  const s = await prepara(entrada, { so });
  writeFileSync(join(OUT, `${nome}-linha-do-tempo.json`), JSON.stringify({ dur: s.p.dur, cenas: s.p.cenas.map((c) => ({ id: c.id, ini: c.ini, fim: c.fim, beats: c.b })), eventos: linhaDoTempo(s.p) }, null, 1));
  console.log(`cenas: ${s.p.cenas.map((c) => c.id).join(', ')} · ${s.p.dur.toFixed(2)} s · ${s.p.cues.length} sons`);
  if (arg('stills')) for (const t of String(arg('stills')).split(',').map(Number)) { const c = createCanvas(W, H); quadro(c.getContext('2d'), t, s); const a = join(OUT, `${nome}-${t.toFixed(2)}.png`); writeFileSync(a, c.toBuffer('image/png')); console.log(a); }
  if (arg('sheet')) for (const a of await folhas(s, nome)) console.log(a);
  if (arg('janela')) { const [a, b, p] = String(arg('janela')).split(',').map(Number); console.log(await janela(s, nome, a, b, p || 1 / 30)); }
  if (arg('video')) console.log(await video(s, String(arg('video')), { draft: !!arg('draft') }));
}
