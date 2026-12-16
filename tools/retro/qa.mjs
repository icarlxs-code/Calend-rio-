/* QA automático do vídeo exportado. Mede o arquivo de verdade (não o plano):
   node tools/retro/qa.mjs --pessoa camila --video out/retro/camila-final.mp4
   1) formato (ffprobe): 1080×1920, 60 fps, H.264 yuv420p, AAC 48 kHz, faststart
   2) loudness (ebur128 no MP4): integrado −14 ±1 LUFS, pico verdadeiro ≤ −1 dBTP
   3) sincronia som × imagem: para cada som de ataque do plano, onde está o ataque no áudio decodificado do MP4
   4) quadros do MP4 × quadros do motor no mesmo instante (PSNR): a imagem não está deslocada no tempo
   5) forma de onda com as cenas e os sons marcados (PNG) para revisão humana
   Escreve out/retro/{pessoa}-qa.json e {pessoa}-onda.png. */
import { createCanvas } from '@napi-rs/canvas';
import { execFileSync } from 'node:child_process';
import { writeFileSync, readFileSync, statSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { prepara } from './render.mjs';
import { desenha } from '../../js/retro/motor.js';
import { W, H } from '../../js/retro/plano.js';
import { GER } from '../../js/retro/som.js';
import { PESSOAS } from './exemplos.mjs';

const AQUI = dirname(fileURLToPath(import.meta.url)), RAIZ = join(AQUI, '..', '..'), OUT = join(RAIZ, 'out', 'retro');
const arg = (k, def = null) => { const i = process.argv.indexOf(`--${k}`); return i < 0 ? def : process.argv[i + 1]; };
const nome = arg('pessoa', 'camila'), arq = arg('video', join(OUT, `${nome}-final.mp4`));
const run = (cmd, args, opts = {}) => execFileSync(cmd, args, { maxBuffer: 1 << 30, ...opts });
const res = { arquivo: arq, checagens: [] };
const ok = (nomeC, passou, detalhe) => { res.checagens.push({ nome: nomeC, passou, detalhe }); console.log(`${passou ? 'OK  ' : 'FALHA'} ${nomeC} — ${detalhe}`); };

// 1) formato
const pr = JSON.parse(run('ffprobe', ['-v', 'error', '-show_streams', '-show_format', '-of', 'json', arq], { encoding: 'utf8' }));
const v = pr.streams.find((s) => s.codec_type === 'video'), a = pr.streams.find((s) => s.codec_type === 'audio');
const [fn, fd] = v.r_frame_rate.split('/').map(Number), fps = fn / fd, dur = Number(pr.format.duration);
ok('resolução', v.width === 1080 && v.height === 1920, `${v.width}×${v.height}`);
ok('quadros por segundo', Math.abs(fps - 60) < 0.01, `${fps} fps`);
ok('vídeo H.264 yuv420p', v.codec_name === 'h264' && v.pix_fmt === 'yuv420p', `${v.codec_name} ${v.profile} ${v.pix_fmt}`);
ok('áudio AAC 48 kHz estéreo', a && a.codec_name === 'aac' && Number(a.sample_rate) === 48000 && a.channels === 2, a ? `${a.codec_name} ${a.sample_rate} Hz ${a.channels} canais` : 'sem áudio');
ok('duração 60–90 s', dur >= 60 && dur <= 90, `${dur.toFixed(2)} s`);
const cab = readFileSync(arq).subarray(0, 4096).toString('latin1');
ok('moov no início (faststart)', cab.indexOf('moov') >= 0 && (cab.indexOf('mdat') < 0 || cab.indexOf('moov') < cab.indexOf('mdat')), `${(statSync(arq).size / 1e6).toFixed(1)} MB`);

// 2) loudness no arquivo final
const eb = run('bash', ['-c', `ffmpeg -hide_banner -nostats -i "${arq}" -filter_complex ebur128=peak=true -f null - 2>&1 | tail -14`], { encoding: 'utf8' });
const I = Number(/I:\s+(-?[\d.]+) LUFS/.exec(eb)?.[1]), TP = Number(/Peak:\s+(-?[\d.]+) dBFS/.exec(eb)?.[1]), LRA = Number(/LRA:\s+(-?[\d.]+) LU/.exec(eb)?.[1]);
ok('loudness integrado −14 ±1 LUFS', Math.abs(I + 14) <= 1, `${I} LUFS (LRA ${LRA} LU)`);
ok('pico verdadeiro ≤ −1 dBTP', TP <= -1, `${TP} dBTP`);

// 3) sincronia som × imagem, em duas partes medidas separadamente:
//    a) projeto: cada som de ataque gerado sozinho — quanto tempo do início do som até o ataque (deve ser ≈ 0)
//    b) arquivo: atraso entre o áudio mestre (cada som começa no instante exato do plano) e o áudio decodificado do MP4,
//       por correlação cruzada numa janela em volta de cada som (pega atraso do codificador/contêiner)
const sr = 48000, dec = (f) => { const raw = run('ffmpeg', ['-hide_banner', '-loglevel', 'error', '-i', f, '-ac', '1', '-ar', String(sr), '-f', 'f32le', '-']); return new Float32Array(raw.buffer.slice(raw.byteOffset, raw.byteOffset + raw.length)); };
const pcm = dec(arq), mestre = dec(join(OUT, 'som-master.wav'));
// envelope (|x| suavizado em 1 ms): a correlação de sons tonais pelo envelope não se confunde com o período da nota
const envelope = (x) => { const o = new Float32Array(x.length); let acc = 0; for (let i = 0; i < x.length; i++) { acc += Math.abs(x[i]) - (i >= 48 ? Math.abs(x[i - 48]) : 0); o[i] = acc / 48; } return o; };
const eM = envelope(mestre), eP = envelope(pcm);
const entrada = PESSOAS[nome], s = await prepara(entrada);
const ATAQUE = new Set(['impact', 'hit', 'pop', 'click', 'chime', 'assinatura', 'tick']);
let semente = 7; const rnd = () => ((semente = (semente * 16807) % 2147483647) / 2147483647);
const ataque = {};
for (const tipo of ATAQUE) { const x = GER[tipo](sr, rnd, {}); let pk = 0; for (const v of x) pk = Math.max(pk, Math.abs(v)); let i = 0; while (i < x.length && Math.abs(x[i]) < pk * 0.1) i++; ataque[tipo] = Math.round((i / sr) * 1000); }
const N = 4096, LAG = 1440, desvios = [];
for (const c of s.p.cues) {
  if (!ATAQUE.has(c.tipo) || c.gain < 0.08) continue;
  const i0 = Math.round((c.t - 0.02) * sr); if (i0 - LAG < 0 || i0 + N + LAG > pcm.length) continue;
  // menor diferença quadrática entre os envelopes (não favorece janelas mais altas, como a correlação crua)
  const dif = (l, passo) => { let acc = 0; for (let k = 0; k < N; k += passo) { const d = eM[i0 + k] - eP[i0 + k + l]; acc += d * d; } return acc; };
  let melhor = Infinity, lag = 0;
  for (let l = -LAG; l <= LAG; l += 4) { const v = dif(l, 2); if (v < melhor) { melhor = v; lag = l; } }
  const l0 = lag; melhor = Infinity;
  for (let l = l0 - 4; l <= l0 + 4; l++) { const v = dif(l, 1); if (v < melhor) { melhor = v; lag = l; } }
  const arqMs = (lag / sr) * 1000;
  desvios.push({ t: c.t, tipo: c.tipo, cena: c.cena, ataqueMs: ataque[c.tipo], arquivoMs: Math.round(arqMs * 10) / 10, totalMs: Math.round((ataque[c.tipo] + arqMs) * 10) / 10 });
}
const pior = Math.max(...desvios.map((d) => Math.abs(d.totalMs))), arqs = desvios.map((d) => d.arquivoMs);
ok('ataque dos sons no instante do evento', Object.values(ataque).every((m) => m <= 8), Object.entries(ataque).map(([k, m]) => `${k} ${m} ms`).join(', '));
ok('som no quadro certo no MP4 (±1 quadro a 60 fps)', pior <= 1000 / 60, `${desvios.length} sons medidos; atraso do arquivo ${Math.min(...arqs)}…${Math.max(...arqs)} ms; pior total ${pior} ms`);
res.sincronia = desvios;

// 4) imagem: o quadro do MP4 no instante t tem de ser o quadro do motor em t (e não t ± 1 quadro)
const can = createCanvas(W, H), ctx = can.getContext('2d'), quadros = [];
const psnr = (a, b) => Number(run('bash', ['-c', `ffmpeg -hide_banner -i "${a}" -i "${b}" -lavfi psnr -f null - 2>&1 | grep -o 'average:[0-9.]*' | cut -d: -f2`], { encoding: 'utf8' }).trim() || 99);
for (const c of s.p.cenas.filter((_, i) => i % 3 === 0)) {
  const f = Math.round((c.ini + c.dur * 0.3) * 60), decArq = join(OUT, 'qa-dec.png');
  run('ffmpeg', ['-hide_banner', '-loglevel', 'error', '-y', '-i', arq, '-vf', `select=eq(n\\,${f})`, '-vsync', '0', '-frames:v', '1', decArq]);
  const notas = [-1, 0, 1].map((dq) => { const ref = join(OUT, `qa-ref${dq}.png`); ctx.setTransform(1, 0, 0, 1, 0, 0); desenha(ctx, (f + dq) / 60, s.p, s.d, s.A); writeFileSync(ref, can.toBuffer('image/png')); return psnr(decArq, ref); });
  const best = notas.indexOf(Math.max(...notas)) - 1;
  quadros.push({ quadro: f, cena: c.id, psnr: notas, melhor: best });
}
ok('quadro do vídeo = quadro do motor (sem deslocamento)', quadros.every((q) => q.melhor === 0 && q.psnr[1] >= 30), quadros.map((q) => `${q.cena} #${q.quadro}: ${q.psnr.map((x) => x.toFixed(1)).join('/')} dB → ${q.melhor === 0 ? 'mesmo quadro' : `desloca ${q.melhor}`}`).join('; '));
res.quadros = quadros;

// 5) forma de onda com cenas e sons
const ow = 3000, oh = 700, onda = createCanvas(ow, oh), oc = onda.getContext('2d');
oc.fillStyle = '#16161C'; oc.fillRect(0, 0, ow, oh);
const meio = 360, amp = 300, dur2 = 0, porPx = pcm.length / ow;
s.p.cenas.forEach((c, i) => { const x = (c.ini / dur) * ow; oc.fillStyle = i % 2 ? 'rgba(255,248,243,0.04)' : 'rgba(255,107,26,0.06)'; oc.fillRect(x, 0, (c.dur / dur) * ow, oh); oc.fillStyle = '#FFB37A'; oc.font = '20px sans-serif'; oc.fillText(c.id, x + 6, 28); oc.fillRect(x, 0, 2, oh); });
oc.fillStyle = '#FF6B1A';
for (let x = 0; x < ow; x++) { let mn = 1, mx = -1; const a0 = Math.floor(x * porPx), a1 = Math.floor((x + 1) * porPx); for (let k = a0; k < a1; k++) { const y = pcm[k]; if (y < mn) mn = y; if (y > mx) mx = y; } oc.fillRect(x, meio - mx * amp, 1, Math.max(1, (mx - mn) * amp)); }
oc.strokeStyle = 'rgba(255,248,243,0.35)'; oc.setLineDash([6, 6]); [-1, 1].forEach((sg) => { const y = meio - sg * amp * 10 ** (-1 / 20); oc.beginPath(); oc.moveTo(0, y); oc.lineTo(ow, y); oc.stroke(); }); oc.setLineDash([]);
for (const c of s.p.cues) { const x = (c.t / dur) * ow; oc.fillStyle = ATAQUE.has(c.tipo) ? '#FFF8F3' : 'rgba(255,248,243,0.4)'; oc.fillRect(x, oh - 40, 2, ATAQUE.has(c.tipo) ? 30 : 14); }
oc.fillStyle = '#FFF8F3'; oc.font = '18px sans-serif'; oc.fillText(`${nome} · ${dur.toFixed(1)} s · ${I} LUFS · pico ${TP} dBTP · tracejado = −1 dBFS · marcas = sons do plano`, 10, oh - 50);
const ondaArq = join(OUT, `${nome}-onda.png`); writeFileSync(ondaArq, onda.toBuffer('image/png'));
res.onda = ondaArq; res.loudness = { I, TP, LRA };
writeFileSync(join(OUT, `${nome}-qa.json`), JSON.stringify(res, null, 1));
console.log(`\n${res.checagens.filter((c) => c.passou).length}/${res.checagens.length} checagens passaram · ${ondaArq}`);
