/* Os desenhos e gráficos do Meu ciclo (só HTML e SVG: recebe os números prontos, não calcula nem grava). */
import { esc, addDays, diffDays } from './utils.js';
import { icon } from './icons.js';
import { pct, nivel, TETO } from './ciclo-chance.js';

const MES3 = ['jan', 'fev', 'mar', 'abr', 'mai', 'jun', 'jul', 'ago', 'set', 'out', 'nov', 'dez'];
export const dm = (k) => `${Number(k.slice(8))} ${MES3[Number(k.slice(5, 7)) - 1]}`;
/** "6 a 20 jan" ou "28 dez a 9 jan" */
export const entre = (a, b) => (a === b ? dm(a) : a.slice(0, 7) === b.slice(0, 7) ? `${Number(a.slice(8))} a ${dm(b)}` : `${dm(a)} a ${dm(b)}`);
const SEM3 = ['dom', 'seg', 'ter', 'qua', 'qui', 'sex', 'sáb'];
export const diaSem = (k) => SEM3[new Date(`${k}T12:00`).getDay()];

/* ---------- a régua: 0% até o máximo de um ciclo (37%); com atraso a régua vai até 100% ---------- */
export function regua(p, { de = null, ate = null } = {}) {
  const max = p > TETO + 0.02 ? 1 : 0.4, w = (v) => `${Math.min(100, (v / max) * 100).toFixed(1)}%`;
  const fx = de != null && ate != null && ate - de > 0.015 && max < 1;
  return `<div class="cg__rg n-${nivel(p).k}" role="img" aria-label="Chance de ${pct(p)}, numa régua de 0 a ${max === 1 ? 100 : 40}%">
    <div class="cg__rgt">${fx ? `<u style="left:${w(de)};width:calc(${w(ate)} - ${w(de)})"></u>` : ''}<i style="width:${w(Math.max(p, max * 0.012))}"></i>${max < 1 ? `<s style="left:${w(TETO)}"></s>` : ''}</div>
    <div class="cg__rgl"><span>0%</span>${max < 1 ? `<span style="left:${w(TETO)}">37% é o máximo de um ciclo</span>` : '<span class="fim">100%</span>'}</div></div>`;
}

/* ---------- 100 bolinhas: a porcentagem que dá para enxergar ---------- */
export function cem(p) {
  const n = p < 0.005 ? 0 : Math.max(1, Math.min(100, Math.round(p * 100)));
  return `<figure class="cg__cem"><svg viewBox="0 0 200 50" role="img" aria-label="${n} de 100 bolinhas pintadas">${Array.from({ length: 100 }, (_, i) => `<circle cx="${(i % 20) * 10 + 5}" cy="${Math.floor(i / 20) * 10 + 5}" r="3.8"${i < n ? ' class="on"' : ''}/>`).join('')}</svg>
    <figcaption>${n ? `De cada <b>100 mulheres</b> na mesma situação, cerca de <b>${n}</b> ${n === 1 ? 'engravidaria' : 'engravidariam'}.` : 'De cada <b>100 mulheres</b> na mesma situação, <b>nenhuma ou uma</b> engravidaria.'}</figcaption></figure>`;
}

/* ---------- o ciclo dia a dia: uma barra por dia, na altura da chance de engravidar ---------- */
/** dias: [{ k, p, men, prev, hoje, ato, pil, ovul, fert }] */
export function grafDias(dias, { sel }) {
  const max = Math.max(0.1, ...dias.map((d) => d.p)), s = dias.find((d) => d.k === sel) || dias[0];
  return `<div class="cg__gd" style="--n:${dias.length}">${dias.map((d, i) => `<button type="button" class="${[d.men ? 'men' : d.prev ? 'prev' : '', d.hoje ? 'hoje' : '', d.k === s.k ? 'sel' : ''].filter(Boolean).join(' ')}" data-gd="${d.k}" aria-label="${dm(d.k)}: ${pct(d.p)}"><span class="cg__mk">${d.pil ? '<i class="pil"></i>' : ''}${d.ato ? '<i class="ato"></i>' : ''}</span><span class="cg__bar"><i style="height:${Math.max(3, (d.p / max) * 100).toFixed(0)}%"></i></span><small>${i === 0 || d.hoje || (i % 5 === 4 && !dias.some((x, j) => x.hoje && Math.abs(j - i) < 2)) ? (d.hoje ? 'hoje' : i + 1) : ''}</small></button>`).join('')}</div>
    <p class="cg__ler" data-ler>${lerDia(s)}</p>
    <div class="cg__leg"><span><i class="ch"></i>Chance se for sem proteção</span><span><i class="men"></i>Menstruação</span>${dias.some((d) => d.ato) ? '<span><i class="ato"></i>Relação</span>' : ''}${dias.some((d) => d.pil) ? '<span><i class="pil"></i>Pílula do dia seguinte</span>' : ''}</div>`;
}
export const lerDia = (d) => `<b>${diaSem(d.k)}, ${dm(d.k)}${d.hoje ? ' (hoje)' : ''}</b> · dia ${d.n} do ciclo${d.ovul ? ' · ovulação provável' : ''}<br>Relação sem proteção neste dia: <b>${pct(d.p)}</b> de chance${d.men ? ' · menstruação' : d.prev ? ' · menstruação prevista' : ''}`;

/* ---------- quando ela deve descer: a chance de cada dia ---------- */
export function grafDescer(L, { de, ate, pico }, hoje) {
  const V = L.filter((x) => x.p >= 0.012 || (x.k >= de && x.k <= ate)).slice(0, 24), max = Math.max(...V.map((x) => x.p));
  return `<div class="cg__ds" role="img" aria-label="Mais provável entre ${entre(de, ate)}">${V.map((x, i) => `<span class="${x.k >= de && x.k <= ate ? 'in' : ''}${x.k === pico ? ' pico' : ''}${x.k === hoje ? ' hoje' : ''}"><i style="height:${Math.max(4, (x.p / max) * 100).toFixed(0)}%"></i><small>${x.k === pico || i === 0 || i === V.length - 1 ? dm(x.k) : ''}</small></span>`).join('')}</div>`;
}

/* ---------- eles se encontram? (espermatozoide vive até 5 dias; o óvulo, cerca de 1) ---------- */
/** ato: dia da relação · ovs: [{ k, p }] · pil: dia da pílula · hoje */
export function encontro({ ato, ovs, pil, hoje }) {
  const bons = ovs.filter((o) => o.p >= 0.015); if (!bons.length) return '';
  const o0 = bons[0].k, o1 = bons[bons.length - 1].k;
  let a = [addDays(ato, -1), o0].sort()[0], b = [addDays(ato, 6), addDays(o1, 1)].sort()[1];
  if (diffDays(a, b) > 24) { if (ato > o1) a = addDays(ato, -20); else b = addDays(ato, 22); }
  const n = diffDays(a, b) + 1, W = 340, u = W / n, x = (k) => diffDays(a, k) * u, max = Math.max(...bons.map((o) => o.p));
  const junta = bons.filter((o) => o.k >= ato && o.k <= addDays(ato, 5)).reduce((t, o) => t + o.p, 0);
  const passo = n > 16 ? 4 : n > 10 ? 3 : 2, lb = (px, t, y, c = '') => `<text x="${Math.min(W - 4, Math.max(4, px)).toFixed(1)}" y="${y}" class="${c}" text-anchor="${px > W * 0.62 ? 'end' : 'start'}">${t}</text>`;
  const eixo = Array.from({ length: n }, (_, i) => addDays(a, i)).filter((k, i) => i % passo === 0 && x(k) + u / 2 > 14 && x(k) + u / 2 < W - 14);
  return `<figure class="cg__enc"><svg viewBox="0 0 ${W} 150" role="img" aria-label="Linha do tempo: a relação foi em ${dm(ato)} e a ovulação provável vai de ${dm(o0)} a ${dm(o1)}">
    ${junta > 0.02 ? `<rect class="cruza" x="${x(ato).toFixed(1)}" y="18" width="${Math.min(W - x(ato), u * 6).toFixed(1)}" height="108" rx="10"/>` : ''}
    ${lb(x(ato) + (x(ato) > W * 0.62 ? Math.min(W - x(ato), u * 6) : 0), 'Espermatozoides: até 5 dias', 14)}
    <rect class="esp" x="${x(ato).toFixed(1)}" y="26" width="${Math.min(W - x(ato), u * 6).toFixed(1)}" height="14" rx="7"/>
    <circle class="esp0" cx="${(x(ato) + 7).toFixed(1)}" cy="33" r="10"/><path class="cor" transform="translate(${(x(ato) + 7 - 5).toFixed(1)} 28.4) scale(.42)" d="M12 21S2 14.5 2 8.2C2 4.9 4.6 3 7.2 3 9.3 3 11 4.1 12 5.9 13 4.1 14.700 3 16.800 3 19.400 3 22 4.900 22 8.200 22 14.500 12 21 12 21Z"/>
    ${bons.map((o) => `<rect class="ov${o.k >= ato && o.k <= addDays(ato, 5) ? ' on' : ''}" x="${(x(o.k) + 1).toFixed(1)}" y="${(122 - 46 * (o.p / max)).toFixed(1)}" width="${Math.max(2, u - 2).toFixed(1)}" height="${(46 * (o.p / max)).toFixed(1)}" rx="3"/>`).join('')}
    ${lb(x(bons.reduce((m, o) => (o.p > m.p ? o : m)).k) + u / 2, 'Óvulo: dia provável', 64)}
    ${pil && pil >= a && pil <= b ? `<line class="pil" x1="${(x(pil) + u / 2).toFixed(1)}" x2="${(x(pil) + u / 2).toFixed(1)}" y1="44" y2="122"/><circle class="pilc" cx="${(x(pil) + u / 2).toFixed(1)}" cy="48" r="5"/>` : ''}
    <line class="eixo" x1="0" x2="${W}" y1="122.500" y2="122.500"/>
    ${eixo.map((k) => `<text x="${(x(k) + u / 2).toFixed(1)}" y="138" text-anchor="middle" class="ax${k === hoje ? ' h' : ''}">${dm(k)}</text>`).join('')}
  </svg><figcaption>${junta > 0.5 ? 'As duas faixas se cruzam: dá tempo de um encontrar o outro.' : junta > 0.05 ? 'As faixas se cruzam só um pouco: o encontro é possível, mas menos provável.' : 'As faixas quase não se cruzam: pelo calendário, o óvulo não estaria lá.'}${pil ? ' A bolinha laranja é a pílula do dia seguinte.' : ''}</figcaption></figure>`;
}

/* ---------- cartão da chance (na tela do ciclo) ---------- */
/** G vem de gravidez() em ciclo.js */
export function cartaoChance(G) {
  const cab = (t = 'Chance de gravidez') => `<h3 class="cg__h">${icon('heart', 16)} ${t}</h3>`;
  if (G.modo === 'positivo') return `<section class="cg cg--pos">${cab('Teste positivo')}<p class="cg__f">Você anotou um teste positivo em ${dm(G.date)}. Procure a unidade de saúde para começar o pré-natal. As previsões de menstruação não valem na gravidez.</p></section>`;
  if (G.modo === 'nao') return '';
  if (G.modo === 'semconta' || G.modo === 'semdados' || G.modo === 'velho') return `<section class="cg">${cab()}<p class="cg__f">${esc(G.txt)}</p>${G.modo === 'semconta' ? '' : `<button type="button" class="cg__bt" data-reg="men">${icon('droplet', 16)} Anotar menstruação</button>`}</section>`;
  if (!G.atos.length) return `<section class="cg">${cab()}<p class="cg__f"><b>Nenhuma relação anotada neste ciclo.</b> ${G.hojeP == null ? 'Quando tiver, anote aqui e eu calculo.' : `Hoje, uma relação sem proteção teria <b>${pct(G.hojeP)}</b> de chance.`}</p><div class="cg__acts"><button type="button" class="cg__bt" data-reg="sexo">${icon('heart', 16)} Anotar relação</button>${G.hojeP == null ? '' : `<button type="button" class="cg__bt is-g" data-chance>E se…?</button>`}</div></section>`;
  const N = nivel(G.p);
  return `<section class="cg n-${N.k}">${cab()}<div class="cg__n"><b>${pct(G.p)}</b><em>${N.t}</em></div>${regua(G.p, G)}<p class="cg__f">${esc(G.frase)}</p>${G.agora ? `<p class="cg__ag">${icon(G.agora.ic, 16)}<span>${esc(G.agora.t)}</span></p>` : ''}<div class="cg__acts"><button type="button" class="cg__bt" data-chance>Entender essa conta</button><button type="button" class="cg__bt is-g" data-reg="sexo">Anotar outra</button></div></section>`;
}

/* ---------- "o que mudou" depois de corrigir ---------- */
/** linhas: [{ t, a, d, x }] (antes, depois, explicação) */
export const tabMudou = (L) => `<ul class="cg__mu">${L.map((l) => `<li class="${l.a === l.d ? 'ig' : 'mu'}"><span>${esc(l.t)}</span><b>${l.a === l.d ? esc(l.d) : `<s>${esc(l.a)}</s> ${icon('right', 13)} ${esc(l.d)}`}</b>${l.x ? `<small>${esc(l.x)}</small>` : ''}</li>`).join('')}</ul>`;
