/* Cenário do cartão do tempo: céu, astro, nuvens e o que cai do céu, em camadas leves (SVG + CSS).
   Só transform/opacity animam; chuva e neve são poucas gotas reaproveitadas em loop (sem canvas, sem JS por quadro).
   Quem pede "menos movimento" no aparelho vê a cena parada (o CSS desliga as animações). Decoração: aria-hidden. */

const N = (n, fn) => Array.from({ length: n }, (_, i) => fn(i)).join('');
// posições fixas (pseudoaleatórias) para a cena não "pular" a cada redesenho
const rnd = (i, s = 1) => { const x = Math.sin(i * 12.9898 * s + 78.233) * 43758.5453; return x - Math.floor(x); };

const nuvem = (cls, cor = 'var(--cl-nuvem)') => `<svg class="clc__nv ${cls}" viewBox="0 0 120 56" aria-hidden="true"><path d="M24 52h70c12 0 22-8 22-19 0-10-8-18-18-19C95 6 86 0 75 0 64 0 55 7 52 16c-3-2-7-3-11-3-11 0-19 8-20 18C10 32 2 39 2 46c0 3 1 6 4 6Z" fill="${cor}"/></svg>`;
const gotas = (n, forte) => `<div class="clc__chuva${forte ? ' is-forte' : ''}">${N(n, (i) => `<i style="--x:${(rnd(i) * 100).toFixed(1)}%;--d:${(0.55 + rnd(i, 2) * 0.5).toFixed(2)}s;--a:${(-rnd(i, 3) * 1.2).toFixed(2)}s;--h:${(10 + rnd(i, 4) * 10).toFixed(0)}px"></i>`)}</div>`;
const flocos = (n) => `<div class="clc__neve">${N(n, (i) => `<i style="--x:${(rnd(i) * 100).toFixed(1)}%;--d:${(4 + rnd(i, 2) * 4).toFixed(1)}s;--a:${(-rnd(i, 3) * 8).toFixed(1)}s;--z:${(3 + rnd(i, 4) * 4).toFixed(1)}px"></i>`)}</div>`;
const estrelas = () => `<div class="clc__estrelas">${N(14, (i) => `<i style="--x:${(rnd(i) * 96).toFixed(1)}%;--y:${(rnd(i, 2) * 52).toFixed(1)}%;--a:${(-rnd(i, 3) * 4).toFixed(1)}s"></i>`)}</div>`;


/* ---------- fundo ilustrado (vídeo em loop) ----------
   Cada tipo de tempo tem uma cena desenhada; quem está no Rio vê o Rio, o resto do Brasil vê uma cidade brasileira.
   O vídeo começa e termina no mesmo quadro: o loop emenda sem pulo. Sem vídeo ainda, fica a imagem + partículas. */
const RIO = new Set(['noite', 'sol', 'chuva', 'tempestade', 'vento', 'nublado', 'amanhecer', 'por-do-sol', 'nuvens-noite', 'chuva-noite', 'tempestade-noite', 'neblina', 'calorao', 'arco-iris', 'lua-cheia', 'nublado-noite', 'vento-noite', 'noite-quente', 'frio']);
// cenas que servem para qualquer cidade (sem ponto turístico)
const GERAL = new Set(['alagamento', 'neve', 'neve-dia', 'garoa', 'garoa-noite', 'granizo', 'neblina-noite', 'geada', 'seco']);
// versões "cidade brasileira" já desenhadas; as outras caem na mais parecida
export const GEN = new Set(['noite', 'sol', 'nublado', 'chuva', 'chuva-noite', 'tempestade']);
// cenas que já têm vídeo em loop (as outras mostram a imagem com partículas animadas por cima)
export const VIDEO = new Set(['alagamento', 'amanhecer', 'arco-iris', 'calorao', 'chuva', 'chuva-noite', 'frio', 'garoa', 'garoa-noite', 'geada', 'granizo', 'lua-cheia', 'neblina', 'neblina-noite', 'neve', 'neve-dia', 'noite', 'noite-quente', 'nublado', 'nublado-noite', 'nuvens-noite', 'por-do-sol', 'seco', 'sol', 'tempestade', 'tempestade-noite', 'vento', 'vento-noite']);
const PARECE = { amanhecer: 'sol', 'por-do-sol': 'sol', calorao: 'sol', 'arco-iris': 'nublado', vento: 'nublado', frio: 'nublado', neblina: 'nublado', 'nuvens-noite': 'noite', 'lua-cheia': 'noite', 'nublado-noite': 'noite', 'vento-noite': 'noite', 'noite-quente': 'noite', 'tempestade-noite': 'tempestade' };
const faseLua = (ms) => { const p = ((ms - Date.UTC(2000, 0, 6, 18, 14)) / 864e5 / 29.530588) % 1; return p < 0 ? p + 1 : p; };

/** qual cena desenhar: decide pelo tempo, pela hora (amanhecer/pôr do sol), vento, alerta e lua */
/* TABELA DOS CENÁRIOS — igual para qualquer cidade do Brasil: só o tempo MEDIDO decide (nunca a região).
   Ordem de prioridade:
   1. alerta oficial: granizo; alagamento (alerta laranja/vermelho de chuva enquanto chove)
   2. o que cai do céu: trovoada → tempestade · chuva < 1 mm/h → garoa · chuva ≥ 1 mm/h → chuva · neve · neblina
   3. vento: rajada ≥ 50 km/h ou vento ≥ 35 km/h → ventania
   4. FAIXA DE TEMPERATURA (sensação térmica), com folga de 1 °C para não ficar trocando na beirada:
        até 5 °C  → geada (de manhã) / frio        5–12 °C → frio
        12–18 °C  → nublado (fresco)                18–30 °C → céu do momento (sol, nublado, amanhecer, pôr do sol, arco-íris, seco)
        30–34 °C  → sol forte                       acima de 34 °C → calorão
      à noite: ≥ 27 °C noite quente · nublado/frio → noite nublada · poucas nuvens → noite com nuvens · lua cheia · noite limpa */
export const FAIXAS = [5, 12, 18, 30, 34];
/** a faixa da temperatura (0 = até 5 °C … 5 = acima de 34 °C), só mudando quando passa 1 °C da borda */
export function faixaDe(t, antes) {
  if (!Number.isFinite(t)) return Number.isFinite(antes) ? antes : 3;
  let f = FAIXAS.findIndex((b) => t < b); if (f < 0) f = FAIXAS.length;
  if (Number.isFinite(antes) && Math.abs(f - antes) === 1) { const borda = FAIXAS[Math.min(f, antes)]; if (Math.abs(t - borda) < 1) return antes; }
  return f;
}
export function qualFundo(cen, x = {}) {
  if (!cen) return 'nublado';
  const k = cen.k, n = !!cen.noite, ev = String(cen.alerta?.evento || '').toLowerCase(), agora = x.agora || Date.now();
  const chove = ['chuva', 'pancadas', 'tempestade'].includes(k), mm = Number.isFinite(x.mm) ? x.mm : null;
  if (/granizo/.test(ev)) return 'granizo';
  if (/alag|inunda|acumulad/.test(ev) && ['laranja', 'vermelho'].includes(cen.alerta?.nivel) && chove) return 'alagamento';
  if (k === 'tempestade') return n ? 'tempestade-noite' : 'tempestade';
  if (chove) return (mm != null ? mm < 1 : cen.intens === 'fraca') ? (n ? 'garoa-noite' : 'garoa') : n ? 'chuva-noite' : 'chuva';
  if (k === 'neve') return n ? 'neve' : 'neve-dia';
  if (k === 'neblina') return n ? 'neblina-noite' : 'neblina';
  if ((x.rajada || 0) >= 50 || (x.vento || 0) >= 35) return n ? 'vento-noite' : 'vento';
  const f = Number.isFinite(x.faixa) ? x.faixa : faixaDe(x.t);
  const nublado = (x.nuvem ?? (k === 'nublado' ? 90 : k === 'parcial' ? 50 : 10)) >= 70;
  if (n) {
    if (f >= 4 || (f === 3 && Number.isFinite(x.t) && x.t >= 27)) return 'noite-quente';
    if (nublado || f <= 1) return 'nublado-noite';
    if ((x.nuvem ?? 0) >= 30 || k === 'parcial') return 'nuvens-noite';
    const fl = faseLua(agora); return fl > 0.43 && fl < 0.57 ? 'lua-cheia' : 'noite';
  }
  if (f === 0) return new Date(agora).getHours() < 10 ? 'geada' : 'frio';
  if (f === 1) return 'frio';
  if (f === 2) return 'nublado';
  if (f === 5) return 'calorao';
  if (f === 4) return 'sol';
  if (x.choveuAgora) return 'arco-iris';
  if (Number.isFinite(x.umid) && x.umid < 30) return 'seco';
  if (x.sol) { if (agora - x.sol.nasce < 70 * 60e3 && agora > x.sol.nasce - 30 * 60e3) return 'amanhecer'; if (x.sol.poe - agora < 70 * 60e3 && agora < x.sol.poe + 30 * 60e3) return 'por-do-sol'; }
  return nublado ? 'nublado' : 'sol';
}
/** arquivo da cena para a cidade da pessoa */
export function arquivoFundo(key) {
  // a mesma arte para todo mundo: mesmo tempo = mesmo cenário, em qualquer cidade
  if (key) return key;
  if (GEN.has(key)) return `g-${key}`;
  const p = PARECE[key]; return p && GEN.has(p) ? `g-${p}` : key;
}
export function fundoHtml(arq) {
  const vid = VIDEO.has(arq);
  return `<div class="clc__fundo" data-fundo="${arq}"><img src="media/clima/${arq}.webp" alt="" decoding="async">${vid ? `<video muted loop playsinline autoplay preload="auto" poster="media/clima/${arq}.webp" src="media/clima/${arq}.mp4" disablepictureinpicture></video>` : ''}</div>`;
}

/** classe de tema do cartão (cores do céu e do texto) para o cenário */
export function tema(cen) {
  if (!cen) return 'nublado';
  if (cen.alerta && cen.alerta.nivel === 'vermelho') return 'tempestade';
  const k = cen.k;
  if (cen.noite) return ['chuva', 'pancadas', 'tempestade'].includes(k) ? `${k} noite` : k === 'neblina' ? 'neblina noite' : 'noite';
  return k;
}

/** a cena inteira para o cenário */
export function cenaClima(cen, fundo = '') {
  const k = cen?.k || 'nublado', noite = !!cen?.noite;
  if (fundo) { const vid = VIDEO.has(fundo); const extra = vid ? '' : k === 'neve' ? flocos(22) : ['chuva', 'pancadas'].includes(k) ? gotas(cen.intens === 'forte' ? 34 : 20, cen.intens === 'forte') : k === 'tempestade' ? gotas(30, true) + '<i class="clc__flash"></i>' : noite ? estrelas() : ''; return `<div class="clc clc--img clc--${tema(cen).replace(' ', ' clc--')}" aria-hidden="true">${fundoHtml(fundo)}${extra}<i class="clc__veu"></i></div>`; }
  const sol = !noite && ['sol', 'parcial', 'calor'].includes(k), lua = noite && ['sol', 'parcial', 'nublado', 'frio', 'calor'].includes(k);
  const camadas = [];
  if (noite) camadas.push(estrelas());
  if (sol) camadas.push(`<div class="clc__sol${k === 'calor' ? ' is-forte' : ''}"><i></i></div>`);
  if (lua) camadas.push('<div class="clc__lua"></div>');
  if (k === 'parcial' || k === 'frio') camadas.push(nuvem('clc__nv--a'), nuvem('clc__nv--b'));
  if (k === 'nublado') camadas.push(nuvem('clc__nv--a'), nuvem('clc__nv--b'), nuvem('clc__nv--c'));
  if (k === 'neblina') camadas.push('<div class="clc__nevoa"><i></i><i></i><i></i></div>');
  if (k === 'chuva') camadas.push(nuvem('clc__nv--a', 'var(--cl-nuvem-ch)'), nuvem('clc__nv--c', 'var(--cl-nuvem-ch)'), gotas(cen.intens === 'forte' ? 34 : cen.intens === 'fraca' ? 14 : 24, cen.intens === 'forte'));
  if (k === 'pancadas') camadas.push(noite ? '' : '<div class="clc__sol is-timido"><i></i></div>', nuvem('clc__nv--a', 'var(--cl-nuvem-ch)'), gotas(10, false));
  if (k === 'tempestade') camadas.push(nuvem('clc__nv--a', 'var(--cl-nuvem-tp)'), nuvem('clc__nv--b', 'var(--cl-nuvem-tp)'), nuvem('clc__nv--c', 'var(--cl-nuvem-tp)'), gotas(30, true), '<div class="clc__raio"><svg viewBox="0 0 40 80"><path d="M24 0 6 44h14L12 80l24-48H22L32 0Z"/></svg></div><i class="clc__flash"></i>');
  if (k === 'neve') camadas.push(nuvem('clc__nv--a'), flocos(22));
  if (k === 'calor' && !noite) camadas.push('<div class="clc__ondas"><i></i><i></i></div>');
  if (k === 'frio') camadas.push('<div class="clc__geada"></div>');
  return `<div class="clc clc--${tema(cen).replace(' ', ' clc--')}" aria-hidden="true">${camadas.join('')}<i class="clc__chao"></i></div>`;
}

/** ícone pequeno para as horas e os dias (SVG em linha, sem emoji) */
export function iconeTempo(k, noite = false, tam = 22) {
  const s = `width="${tam}" height="${tam}" viewBox="0 0 24 24" aria-hidden="true"`;
  const nv = '<path d="M7 18h10a4 4 0 0 0 .6-7.95A5.5 5.5 0 0 0 7.1 10.2 4 4 0 0 0 7 18Z" fill="var(--ic-nv,#C9D3DE)"/>';
  const solp = '<circle cx="9" cy="9" r="4" fill="#FFB020"/>';
  const luap = '<path d="M13 4a6 6 0 1 0 6 8 5 5 0 0 1-6-8Z" fill="#FFD98A"/>';
  const ch = (n) => N(n, (i) => `<path d="M${8 + i * 4} 19.5l-1 2.5" stroke="#3B8FE0" stroke-width="1.8" stroke-linecap="round"/>`);
  switch (k) {
    case 'sol': case 'calor': return noite ? `<svg ${s}>${luap}</svg>` : `<svg ${s}><circle cx="12" cy="12" r="5" fill="#FFB020"/>${N(8, (i) => `<path d="M12 2.5v2.5" stroke="#FFB020" stroke-width="2" stroke-linecap="round" transform="rotate(${i * 45} 12 12)"/>`)}</svg>`;
    case 'parcial': return `<svg ${s}>${noite ? luap : solp}${nv}</svg>`;
    case 'chuva': case 'pancadas': return `<svg ${s}><g transform="translate(0 -2)">${k === 'pancadas' && !noite ? solp : ''}${nv}</g>${ch(3)}</svg>`;
    case 'tempestade': return `<svg ${s}><g transform="translate(0 -2)">${nv.replace('#C9D3DE', '#8D99A8')}</g><path d="M12.5 15 10 19.5h2.6L11.5 23l3.5-5h-2.6l1.2-3Z" fill="#FFC21A"/></svg>`;
    case 'neve': return `<svg ${s}><g transform="translate(0 -2)">${nv}</g>${N(3, (i) => `<circle cx="${8 + i * 4}" cy="20.5" r="1.3" fill="#8CC4F2"/>`)}</svg>`;
    case 'neblina': return `<svg ${s}>${N(3, (i) => `<path d="M${4 + (i % 2) * 2} ${9 + i * 4}h${14 - (i % 2) * 2}" stroke="#AAB4BF" stroke-width="2" stroke-linecap="round"/>`)}</svg>`;
    case 'frio': return `<svg ${s}><path d="M12 3v18M4.2 7.5l15.6 9M4.2 16.5l15.6-9" stroke="#5AA9E6" stroke-width="2" stroke-linecap="round"/></svg>`;
    default: return `<svg ${s}><g transform="translate(-1 -1) scale(1.08)">${nv}</g></svg>`;
  }
}
