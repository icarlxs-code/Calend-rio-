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

/** classe de tema do cartão (cores do céu e do texto) para o cenário */
export function tema(cen) {
  if (!cen) return 'nublado';
  if (cen.alerta && cen.alerta.nivel === 'vermelho') return 'tempestade';
  const k = cen.k;
  if (cen.noite) return ['chuva', 'pancadas', 'tempestade'].includes(k) ? `${k} noite` : k === 'neblina' ? 'neblina noite' : 'noite';
  return k;
}

/** a cena inteira para o cenário */
export function cenaClima(cen) {
  const k = cen?.k || 'nublado', noite = !!cen?.noite;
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
