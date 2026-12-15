/* Remédios: contas puras (sem DOM, sem Firebase), testadas em test/remedios-calc.test.js.
   Um remédio: { nome, dose, inicio:'08:00', intervaloH: 8 (ou 24), dias: 'todos' | número de dias, desde:'AAAA-MM-DD',
   (opcionais, 2.97.0) horas: ['08:00','20:00'] = horários livres (no lugar de inicio+intervaloH);
   freq: { tipo:'diaria'|'alternado'|'cadaX'|'semana', cada: 3, dias:[1,4] (0=dom…6=sáb), ref:'AAAA-MM-DD' } = em quais dias toma. Sem eles, vale o de sempre.
   estoque: unidades, porDose: unidades por dose, avisarDias: dias de antecedência para repor, hist: [{ d, h, s:'tomei'|'pulei', at }] }
   O nome nunca vai para avisos: título e corpo são sempre genéricos (functions/remedio.js). */
import { GENERICO, avisoRemedio } from '../functions/remedio.js';

const soma = (k, n) => { const d = new Date(`${k}T12:00`); d.setDate(d.getDate() + n); return d.toISOString().slice(0, 10); };
const dias = (a, b) => Math.round((new Date(`${b}T12:00`) - new Date(`${a}T12:00`)) / 864e5);
const hm = (min) => `${String(Math.floor(min / 60) % 24).padStart(2, '0')}:${String(min % 60).padStart(2, '0')}`;
const min = (h) => { const [a, b] = String(h || '08:00').split(':').map(Number); return (a || 0) * 60 + (b || 0); };

export const INTERVALOS = [[24, '1 vez ao dia'], [12, 'De 12 em 12 h'], [8, 'De 8 em 8 h'], [6, 'De 6 em 6 h'], [4, 'De 4 em 4 h']];

/** horários do dia, a partir do primeiro horário e do intervalo */
export function horarios(r) {
  const livres = Array.isArray(r?.horas) ? [...new Set(r.horas.filter((h) => /^\d{1,2}:\d{2}$/.test(String(h))).map((h) => hm(min(h))))].sort() : [];
  if (livres.length) return livres;
  const iv = Math.max(1, Math.min(24, Number(r?.intervaloH) || 24)), ini = min(r?.inicio);
  const n = Math.max(1, Math.floor(24 / iv)), out = [];
  for (let i = 0; i < n; i++) out.push(hm(ini + i * iv * 60));
  return [...new Set(out)].sort();
}

/** de quanto em quanto tempo (h) entre uma dose e outra no dia: o intervalo, ou o menor espaço entre os horários livres */
export function espacoH(r) {
  const hs = horarios(r);
  if (!Array.isArray(r?.horas) || hs.length < 2) return Number(r?.intervaloH) || 24;
  let m = 24; for (let i = 0; i < hs.length; i++) m = Math.min(m, ((min(hs[(i + 1) % hs.length]) - min(hs[i]) + 1440) % 1440) / 60);
  return m || 24;
}
const FREQS = ['diaria', 'alternado', 'cadaX', 'semana'];
/** o dia cai na frequência escolhida? (sem frequência = todo dia) */
function naFrequencia(r, d) {
  const f = r?.freq; if (!f || !FREQS.includes(f.tipo) || f.tipo === 'diaria') return true;
  if (f.tipo === 'semana') { const ds = (f.dias || []).map(Number); return !ds.length || ds.includes(dow(d)); }
  const cada = f.tipo === 'alternado' ? 2 : Math.max(2, Math.min(60, Number(f.cada) || 2)), ref = f.ref || r.desde;
  return !ref || ((dias(ref, d) % cada) + cada) % cada === 0;
}
/** fração dos dias em que toma (1 = todo dia): usada na conta do estoque */
export function fatorFreq(r) {
  const f = r?.freq; if (!f || f.tipo === 'diaria' || !FREQS.includes(f.tipo)) return 1;
  if (f.tipo === 'semana') return Math.max(1, Math.min(7, (f.dias || []).length || 7)) / 7;
  return 1 / (f.tipo === 'alternado' ? 2 : Math.max(2, Math.min(60, Number(f.cada) || 2)));
}
const SEM = ['dom', 'seg', 'ter', 'qua', 'qui', 'sex', 'sáb'];
/** a frequência em palavras: 'Todo dia', 'Dia sim, dia não', 'A cada 3 dias', 'Seg, qua e sex' */
export function rotuloFreq(r) {
  const f = r?.freq; if (!f || !FREQS.includes(f.tipo) || f.tipo === 'diaria') return 'Todo dia';
  if (f.tipo === 'alternado') return 'Dia sim, dia não';
  if (f.tipo === 'cadaX') return `A cada ${Math.max(2, Number(f.cada) || 2)} dias`;
  const L = [...new Set((f.dias || []).map(Number))].filter((x) => x >= 0 && x <= 6).sort().map((x) => SEM[x]);
  if (!L.length || L.length === 7) return 'Todo dia';
  const t = L.length > 1 ? `${L.slice(0, -1).join(', ')} e ${L[L.length - 1]}` : L[0];
  return t.charAt(0).toUpperCase() + t.slice(1);
}
/** o remédio vale neste dia? (começou e não terminou o tratamento) */
export function ativoEm(r, d) {
  if (!r || r.pausado) return false;
  if (r.desde && d < r.desde) return false;
  const n = Number(r.dias);
  if (n > 0 && r.desde && dias(r.desde, d) >= n) return false;
  return naFrequencia(r, d);
}
export const fimTratamento = (r) => (Number(r?.dias) > 0 && r.desde ? soma(r.desde, Number(r.dias) - 1) : null);

/** doses de um dia, com o que foi marcado */
export function dosesDoDia(r, d) {
  if (!ativoEm(r, d)) return [];
  const H = r.hist || [];
  return horarios(r).map((h) => { const m = H.find((x) => x.d === d && x.h === h); return { d, h, s: m ? m.s : null, ...(m && m.m ? { mo: m.m } : {}) }; });
}

/** marca tomei/pulei (ou desmarca com s = null); tomei desconta do estoque, desmarcar devolve */
export function marca(r, d, h, s, agora = Date.now(), motivo = '') {
  const H = (r.hist || []).filter((x) => !(x.d === d && x.h === h)), antes = (r.hist || []).find((x) => x.d === d && x.h === h);
  if (s) H.push({ d, h, s, at: agora, ...(motivo && MOTIVOS.some(([k]) => k === motivo) ? { m: motivo } : {}) });
  H.sort((a, b) => (a.d + a.h).localeCompare(b.d + b.h));
  const out = { ...r, hist: H.slice(-600) };
  const pd = Number(r.porDose) || 1;
  if (r.estoque != null && r.estoque !== '') {
    let e = Number(r.estoque) || 0;
    if (antes?.s === 'tomei') e += pd;
    if (s === 'tomei') e -= pd;
    out.estoque = Math.max(0, Math.round(e * 100) / 100);
  }
  return out;
}

/** aderência nos últimos N dias (até ontem + o que já passou de hoje): tomadas / doses previstas */
export function aderencia(r, hoje, n = 30, agoraHM = '23:59') {
  let prev = 0, tom = 0, pul = 0, esq = 0;
  for (let i = n - 1; i >= 0; i--) {
    const d = soma(hoje, -i);
    for (const x of dosesDoDia(r, d)) {
      if (d === hoje && x.h > agoraHM && !x.s) continue; // dose de hoje que ainda não chegou
      prev++;
      if (x.s === 'tomei') tom++; else if (x.s === 'pulei') pul++; else esq++;
    }
  }
  return { previstas: prev, tomadas: tom, puladas: pul, semMarcar: esq, pct: prev ? Math.round((tom / prev) * 100) : null };
}

/** reposição: quantos dias o estoque ainda dura */
export function reposicao(r, hoje) {
  if (r?.estoque == null || r.estoque === '') return null;
  const porDia = horarios(r).length * (Number(r.porDose) || 1) * fatorFreq(r);
  const diasRestam = porDia ? Math.floor(Number(r.estoque) / porDia) : null;
  const fim = fimTratamento(r);
  const precisa = fim ? dias(hoje, fim) + 1 > diasRestam : true;
  const avisar = Number(r.avisarDias) >= 0 && r.avisarDias !== '' && r.avisarDias != null ? Number(r.avisarDias) : 5;
  return { diasRestam, acaba: diasRestam != null ? soma(hoje, diasRestam) : null, repor: precisa && diasRestam <= avisar, avisar };
}

/* pílula anticoncepcional diária (para não lembrar duas vezes quando o Meu ciclo já lembra da pílula) */
const ANTICONC = /anticoncep|contracep|p[ií]lula|yasmin|\byaz\b|selene|diane|tamisa|microvlar|ciclo ?21|\blevel\b|cerazette|nactali|elani|\biumi\b|qlaira|gestinol|minian|femina|adoless|siblima|drospirenona|desogestrel|gestodeno|etinilestradiol|noretisterona|ciproterona/i;
export const ehAnticoncepcional = (r) => !!r && ANTICONC.test(`${r.nome || ''} ${r.info?.classe || ''} ${r.info?.principio || ''} ${r.info?.indicacao || ''}`) && !/emerg|dia seguinte|levonorgestrel 1,5/i.test(`${r.nome || ''} ${r.info?.indicacao || ''}`);

/* "O que aconteceu?" quando a dose ficou sem marcar: [chave, texto, ícone]. A resposta ensina o Lembra:
   "não estava comigo" liga o aviso de pôr o remédio na bolsa antes de sair; "acabou" zera o estoque. */
export const MOTIVOS = [
  ['tomei', 'Tomei, só não marquei', 'check'],
  ['agora', 'Vou tomar agora', 'clock'],
  ['esqueci', 'Esqueci de tomar', 'bulb'],
  ['longe', 'Não estava comigo', 'shoppingbag'],
  ['acabou', 'O remédio acabou', 'box'],
  ['mal', 'Me fez mal / efeito ruim', 'alert'],
];
/** motivos das doses perdidas nos últimos N dias: { esqueci: 2, longe: 1, … } */
export function motivosRecentes(r, hoje, n = 30) {
  const de = soma(hoje, -(n - 1)), out = {};
  for (const x of r?.hist || []) if (x.s === 'pulei' && x.m && x.d >= de && x.d <= hoje) out[x.m] = (out[x.m] || 0) + 1;
  return out;
}
/* a dose cai fora de casa? (no expediente/aula daquele dia; folga não conta) */
const dow = (k) => new Date(`${k}T12:00`).getDay();
function janelaFora(rot, d) {
  if (!rot) return null;
  if ((rot.daysOff || []).includes(dow(d))) return null;
  const dh = rot.dayHours && rot.dayHours[dow(d)];
  const ini = (dh && dh.start) || rot.workStart, fim = (dh && dh.end) || rot.workEnd;
  return ini && fim ? [min(ini), min(fim)] : null;
}
const lista2 = (L) => (L.length > 1 ? `${L.slice(0, -1).join(', ')} e ${L[L.length - 1]}` : L[0]);
/**
 * "Leva o remédio na bolsa": nos dias de trabalho/aula em que alguma dose cai no expediente, um aviso antes de sair.
 * Quem já respondeu "não estava comigo" recebe o aviso com esse lembrete. A pessoa pode desligar por remédio (levar: false).
 * @param rot { workStart, workEnd, daysOff, dayHours } (a rotina da ficha); onde: 'trabalho' | 'aula'
 */
export function avisosLevar(lista, hoje, rot, { nDias = 3, agora = Date.now(), nome = '', onde = 'trabalho', folgas = [] } = {}) {
  if (!rot) return [];
  const at = (k, h) => new Date(`${k}T${h}:00`).getTime(), out = [], voc = nome ? `${nome}, ` : '';
  for (let i = 0; i < nDias; i++) {
    const d = soma(hoje, i), jan = folgas.includes(d) ? null : janelaFora(rot, d); if (!jan) continue; // folga que ela contou: não sai de casa
    const horas = new Set(); let ficouEmCasa = false;
    for (const r of lista) {
      if (!r || r.lembrar === false || r.levar === false) continue;
      for (const x of dosesDoDia(r, d)) { const m = min(x.h); if (!x.s && m >= jan[0] && m <= jan[1]) horas.add(x.h); }
      if (motivosRecentes(r, hoje, 30).longe) ficouEmCasa = true;
    }
    if (!horas.size) continue;
    const hs = lista2([...horas].sort()), sair = Math.max(min('05:30'), jan[0] - 40);
    const k = [...d].reduce((a, c) => a + c.charCodeAt(0), 0) % 4;
    const corpo = ficouEmCasa
      ? `Da última vez ele ficou em casa 😅 Hoje tem dose às ${hs}, no horário ${onde === 'aula' ? 'da aula' : 'do trabalho'}. Já põe na bolsa?`
      : [`Hoje tem dose às ${hs}, no horário ${onde === 'aula' ? 'da aula' : 'do trabalho'}. Põe na bolsa ou na mochila antes de sair 😉`,
        `Dose às ${hs} e você vai estar ${onde === 'aula' ? 'na aula' : 'no trabalho'}: o remédio vai junto? 🎒`,
        `Antes de sair: remédio na bolsa! A dose das ${hs} pega você fora de casa 💊`,
        `Checklist de saída: chave, celular… e o remédio da dose das ${hs} 🎒`][k];
    out.push({ at: at(d, hm(sair)), title: `🎒 ${voc}leva o remédio`, body: corpo, id: `rem-levar-${d}`, tag: 'rem-levar', url: './#/remedios' });
  }
  return out.filter((a) => a.at > agora - 60e3);
}

/** avisos discretos (o nome do remédio nunca vai para a tela bloqueada) */
export function avisosRemedios(lista, hoje, { nDias = 3, agora = Date.now(), nome = '', dorme = '22:30', acorda = '06:30' } = {}) {
  const dormindo = (m) => { const a = min(dorme), b = min(acorda), x = ((m % 1440) + 1440) % 1440; return a > b ? x >= a || x < b : x >= a && x < b; };
  const voc = nome ? `${nome}, ` : '';
  const at = (k, h) => new Date(`${k}T${h}:00`).getTime(), out = [], url = './#/remedios';
  for (const r of lista) {
    if (!r || r.lembrar === false) continue;
    for (let i = 0; i < nDias; i++) {
      const d = soma(hoje, i);
      for (const x of dosesDoDia(r, d)) {
        if (x.s) continue; // já marcou: não lembra de novo
        // discreto (padrão, dado de saúde): sem o nome do remédio; a pessoa pode escolher mostrar
        const disc = r.discreto !== false, g = avisoRemedio('m0'), a = avisoRemedio('after');
        if (!disc) { g.title = `💊 ${voc}hora de tomar ${r.nome}`; g.body = `${r.dose || 'Sua dose'} das ${x.h}. Toque para marcar.`; a.title = `💊 ${voc}já tomou ${r.nome}?`; }
        else if (voc) { g.title = `💊 ${voc}hora do seu remédio`; a.title = `💊 ${voc}já tomou seu remédio?`; }
        out.push({ at: at(d, x.h), title: g.title, body: g.body, id: `rem-${r.id}-${d}-${x.h}`, tag: `rem-${r.id}`, url });
        out.push({ at: at(d, x.h) + 30 * 60e3, title: a.title, body: 'Toque para marcar que tomou ou pulou.', id: `rem-${r.id}-${d}-${x.h}-dep`, tag: `rem-${r.id}`, url });
        // 2 h depois e ainda sem marcar (só em remédio de 6 em 6 h ou mais espaçado): pergunta o que houve
        if (espacoH(r) >= 6 && !dormindo(min(x.h) + 120)) out.push({ at: at(d, x.h) + 120 * 60e3, title: `💊 ${voc}aconteceu alguma coisa?`, body: `A dose das ${x.h} ficou sem marcar. Esqueceu, ou não estava com você? Toque pra me contar.`, id: `rem-${r.id}-${d}-${x.h}-oq`, tag: `rem-${r.id}`, url: `./#/remedios/dose/${r.id}/${d}/${x.h.replace(':', '')}` });
      }
    }
    const rp = reposicao(r, hoje);
    if (rp && rp.repor && ativoEm(r, hoje)) out.push({ at: at(hoje, '10:00') < agora ? at(soma(hoje, 1), '10:00') : at(hoje, '10:00'), title: r.discreto !== false ? `💊 ${voc}hora de repor` : `💊 ${voc}${r.nome} está acabando`, body: r.discreto !== false ? 'Um item seu está acabando. Toque para ver qual.' : `Dá para mais ${rp.diasRestam} ${rp.diasRestam === 1 ? 'dia' : 'dias'}. Que tal comprar hoje?`, id: `rem-repor-${r.id}-${hoje}`, tag: `rem-${r.id}`, url });
  }
  return out.filter((a) => a.at > agora - 60e3);
}
export { GENERICO };
