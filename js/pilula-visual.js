/* Os desenhos da pílula do dia seguinte: o ano mês a mês, a cena animada (ovário, óvulo e espermatozoides),
   a linha do tempo do corpo, os efeitos em barras e os métodos lado a lado. Só montam HTML. */
import { esc } from './utils.js';
import { icon } from './icons.js';
import { EFEITOS, METODOS_ANO, NIVEL } from './pilula-calc.js';

const M1 = ['J', 'F', 'M', 'A', 'M', 'J', 'J', 'A', 'S', 'O', 'N', 'D'];
const MESES = ['janeiro', 'fevereiro', 'março', 'abril', 'maio', 'junho', 'julho', 'agosto', 'setembro', 'outubro', 'novembro', 'dezembro'];

/** 12 colunas, uma pílula por vez tomada */
export function anoPilulas(R) {
  const mes = Number(R.hoje.slice(5, 7)) - 1; let n = 0;
  return `<div class="pd__ano" role="img" aria-label="${R.ano ? R.porMes.map((L, i) => (L.length ? `${MESES[i]}: ${L.length}` : '')).filter(Boolean).join(', ') : `Nenhuma em ${R.y}`}">${R.porMes.map((L, i) => `<span class="${i === mes ? 'hj' : ''}${i > mes ? ' fut' : ''}"><i>${L.slice(0, 4).map(() => `<u style="--i:${n++}"></u>`).join('') || '<s></s>'}</i><small>${M1[i]}</small></span>`).join('')}</div>`;
}
export const numeroPilulas = (R) => `<div class="cg__n"><b>${R.ano}</b><em class="pd__em">${R.ano === 1 ? 'vez' : 'vezes'} em ${R.y}</em></div>`;
export const frasePilulas = (R) => (!R.P.length ? 'Nenhuma anotada. Se um dia precisar, anote aqui e eu refaço as suas contas.'
  : [R.doze !== R.ano ? `<b>${R.doze}</b> nos últimos 12 meses.` : '', R.desde === 0 ? 'A última foi hoje.' : R.desde === 1 ? 'A última foi ontem.' : `A última foi há <b>${R.desde} dias</b>.`, R.cada && R.doze > 1 ? `Em média, uma a cada ${R.cada >= 45 ? `${Math.round(R.cada / 30)} meses` : `${R.cada} dias`}.` : ''].filter(Boolean).join(' '));

/** o cartão na tela do Meu ciclo */
export function cartaoPilulas(R) {
  const a = R.alertas.find((x) => x[0] >= 2);
  return `<section class="cg pd n-${R.nivel}"><h3 class="cg__h">${icon('pill', 16)} Pílula do dia seguinte</h3>${numeroPilulas(R)}${anoPilulas(R)}<p class="cg__s">${frasePilulas(R)}</p>${a ? `<p class="cg__ag">${icon(a[1], 16)}<span><b>${esc(a[2])}.</b> ${esc(a[3])}</span></p>` : R.nivel === 'trocar' || R.nivel === 'atencao' ? `<p class="cg__ag">${icon('shield', 16)}<span>${esc(NIVEL[R.nivel][1])}</span></p>` : ''}<div class="cg__acts"><button type="button" class="cg__bt" data-pilulas>Entender o que acontece</button><button type="button" class="cg__bt is-g" data-reg="pilula">Anotar</button></div></section>`;
}

/** "quantas ainda posso tomar?": a resposta honesta e o sinal do app */
export function escalaPilulas(R) {
  const P = [['ok', '1', 'Emergência'], ['atencao', '2', 'Atenção'], ['trocar', '3 ou mais', 'Trocar o plano']];
  return `<section class="cg pd n-${R.nivel}"><h3 class="cg__h">${icon('info', 16)} Quantas ainda posso tomar?</h3>
    <p class="pd__gr">Não existe um número máximo.</p>
    <p class="cg__f">A Organização Mundial da Saúde diz que dá para tomar de novo sempre que precisar, até no mesmo ciclo. “Só 2 por ano” é boato. <b>Se precisar hoje, tome.</b></p>
    <p class="cg__f">Mas ela é para emergência. O que olhar é quantas vezes a emergência aconteceu em 12 meses:</p>
    <div class="pd__esc">${P.map(([k, n, t]) => `<div class="${k}${k === R.nivel ? ' on' : ''}"${k === R.nivel ? ' aria-current="true"' : ''}><b>${n}</b><small>${t}</small>${k === R.nivel ? '<em>você</em>' : ''}</div>`).join('')}</div>
    <p class="cg__s">${esc(NIVEL[R.nivel][1])}${R.nivel === 'trocar' ? ' Também mexe na menstruação mês após mês.' : ''}</p>
    <p class="cg__s is-f">Essa escala é um sinal do Lembra, não um limite médico.</p></section>`;
}

/** o corpo daqui para a frente */
export const linhaHtml = (L) => `<ol class="pd__li">${L.map((x, i) => `<li class="${x.s}" style="--i:${i}"><i></i><div><small>${esc(x.r)}${x.s === 'agora' ? ' <em>agora</em>' : ''}</small><b>${esc(x.t)}</b><p>${esc(x.d)}</p></div></li>`).join('')}</ol>`;

/** efeitos: de cada 100 mulheres · meus = sintomas que ela anotou */
export function efeitosHtml(tipo, meus = []) {
  const E = EFEITOS[tipo] || EFEITOS.lng, S = new Set(meus);
  return `<ul class="pd__ef">${E.map(([n, v, s], i) => `<li><span>${esc(n)}${s.some((k) => S.has(k)) ? ' <em>você anotou</em>' : ''}</span><b>${v}</b><i><u style="width:${(v / 35) * 100}%;--i:${i}"></u></i></li>`).join('')}</ul>`;
}
/** métodos: quantas engravidam em 1 ano, de cada 100 */
export const metodosHtml = () => `<ul class="pd__ef is-m">${METODOS_ANO.map(([n, v], i) => `<li><span>${n}</span><b>${v < 1 ? 'menos de 1' : v}</b><i><u style="width:${Math.max(1.2, v)}%;--i:${i}"></u></i></li>`).join('')}</ul>`;

/* ---------- a cena: o que a pílula faz (ou não faz) lá dentro ---------- */
export const PASSOS = {
  antes: [
    ['Depois da relação', 'Os espermatozoides sobem até a tuba e podem esperar o óvulo por até 5 dias.'],
    ['Você toma a pílula', 'O hormônio chega ao ovário pelo sangue.'],
    ['O ovário segura o óvulo', 'O sinal para soltar o óvulo é adiado. É só isso que ela faz.'],
    ['Eles não se encontram', 'Sem óvulo na tuba, os espermatozoides morrem em poucos dias.'],
    ['Dias depois, o óvulo sai', 'Por isso a menstruação muda de data, e uma nova relação sem proteção pode engravidar.'],
  ],
  depois: [
    ['O óvulo já saiu', 'Se a ovulação já aconteceu, ele está na tuba e vive cerca de 1 dia.'],
    ['Os espermatozoides chegam', 'Eles sobem do útero para a tuba em pouco tempo.'],
    ['Você toma a pílula', 'O hormônio chega ao ovário, mas não tem mais o que segurar.'],
    ['Eles podem se encontrar', 'Ela não tira o óvulo de lá nem interrompe uma gravidez. Aqui, o DIU de cobre funciona melhor.'],
  ],
};
const espz = (x, y, r, i) => `<g transform="translate(${x} ${y}) rotate(${r})"><g class="pc-z" style="--i:${i}"><g transform="scale(.82)"><path class="pc-rab" d="M-4 0q-5-4-9 0t-9 0"/><ellipse rx="5" ry="3.400"/></g></g></g>`;
export function cenaPilula(caso) {
  return `<div class="pc" data-caso="${caso}" data-p="0">
    <svg viewBox="0 0 340 214" aria-hidden="true">
      <path class="pc-ut" d="M96 78C120 60 172 60 196 78C200 112 180 138 172 160C168 174 168 190 168 204H124C124 190 124 174 120 160C112 138 92 112 96 78Z"/>
      <path class="pc-cav" d="M120 86C134 80 158 80 172 86C170 108 156 124 152 150V204H140V150C136 124 122 108 120 86Z"/>
      <path class="pc-tub" d="M98 84C72 62 46 58 30 72"/><path class="pc-tub2" d="M98 84C72 62 46 58 30 72"/>
      <path class="pc-tub" d="M190 84C216 44 268 34 300 62"/><path class="pc-tub2" d="M190 84C216 44 268 34 300 62"/>
      <path class="pc-fim" d="M296 56q12 0 18 8M300 62q9 5 10 14M298 66q3 8-1 15"/>
      <ellipse class="pc-ov" cx="272" cy="112" rx="38" ry="25"/><circle class="pc-fo" cx="258" cy="118" r="6"/><circle class="pc-fo" cx="271" cy="124" r="4.500"/><circle class="pc-fo" cx="252" cy="106" r="4"/>
      <ellipse class="pc-seg" cx="272" cy="112" rx="47" ry="34"/>
      <g class="pc-ova"><circle class="pc-ova0" r="11"/><circle class="pc-ova1" r="4.500"/></g>
      <g class="pc-zs">${espz(209, 65, -42, 0)}${espz(224, 55.5, -28, 1)}${espz(240, 50, -14, 2)}${espz(256, 48.5, -2, 3)}</g>
      <g class="pc-pil"><rect x="-15" y="-15" width="30" height="30" rx="15"/><path d="M-9 0H9"/></g>
      <path class="pc-hor" d="M44 148C110 196 200 190 244 134" pathLength="100"/>
      <g class="pc-ok" transform="translate(283 50)"><circle r="22"/></g>
      <text class="pc-t pc-t1" x="272" y="158" text-anchor="middle">Ovário</text><text class="pc-t" x="82" y="142" text-anchor="middle">Útero</text><text class="pc-t" x="232" y="26" text-anchor="middle">Tuba</text>
    </svg></div>`;
}
export const legendaCena = (caso, i) => { const L = PASSOS[caso], x = L[i]; return `<div class="pc__tx" aria-live="polite"><small>${i + 1} de ${L.length}</small><b>${esc(x[0])}</b><p>${esc(x[1])}</p></div>`; };

/** liga a cena: toca uma vez quando aparece; os pontos e o botão deixam ver de novo. Devolve quem desliga */
export function ligaCena(box, caso, { parado = false } = {}) {
  let i = 0, tm = null, tocando = false, atual = caso, io = null;
  const q = (s) => box.querySelector(s);
  const pinta = () => {
    const c = q('.pc'); c.dataset.p = String(i); q('[data-ptx]').innerHTML = legendaCena(atual, i);
    q('[data-pts]').innerHTML = PASSOS[atual].map((_, n) => `<button type="button" data-pp="${n}" aria-label="Passo ${n + 1}"${n === i ? ' aria-current="step"' : ''}><i></i></button>`).join('');
    q('[data-play]').innerHTML = tocando ? 'Pausar' : i >= PASSOS[atual].length - 1 ? `${icon('refresh', 16)} Ver de novo` : i ? 'Continuar' : 'Assistir';
    box.querySelectorAll('[data-pp]').forEach((b) => (b.onclick = () => { para(); i = Number(b.dataset.pp); pinta(); }));
  };
  const para = () => { clearTimeout(tm); tocando = false; };
  const anda = () => { tm = setTimeout(() => { if (!box.isConnected) return; if (i < PASSOS[atual].length - 1) i++; if (i >= PASSOS[atual].length - 1) tocando = false; pinta(); if (tocando) anda(); }, 3600); };
  const toca = () => { clearTimeout(tm); if (i >= PASSOS[atual].length - 1) i = 0; tocando = true; pinta(); anda(); };
  q('[data-play]').onclick = () => { if (tocando) { para(); pinta(); } else toca(); };
  box.querySelectorAll('[data-caso-b]').forEach((b) => (b.onclick = () => { para(); atual = b.dataset.casoB; i = 0; box.querySelectorAll('[data-caso-b]').forEach((x) => x.classList.toggle('is-on', x === b)); q('[data-cena]').innerHTML = cenaPilula(atual); if (parado) pinta(); else toca(); }));
  pinta();
  if (!parado && 'IntersectionObserver' in window) { io = new IntersectionObserver((E) => { if (E.some((e) => e.isIntersecting)) { io.disconnect(); toca(); } }, { threshold: 0.6 }); io.observe(q('.pc')); }
  return () => { para(); io && io.disconnect(); };
}
