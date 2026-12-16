/* Lembra Intelligence · datas e horas em português do Brasil
   Relógio injetável ({ hoje: 'AAAA-MM-DD', agoraMin }) e datas civis locais: nada de Date.now() aqui dentro.
   Nunca "conserta" data impossível (31/02 não vira março): marca como inválida para a conversa perguntar. Puro. */
import { numeroExtenso } from './numeros.js';

const p2 = (n) => String(n).padStart(2, '0');
export const chave = (y, m, d) => `${y}-${p2(m)}-${p2(d)}`;
export const partes = (k) => k.split('-').map(Number);
export const diasNoMes = (y, m) => new Date(Date.UTC(y, m, 0)).getUTCDate();
export const valida = (y, m, d) => m >= 1 && m <= 12 && d >= 1 && d <= diasNoMes(y, m);
export function somaDias(k, n) { const [y, m, d] = partes(k); const x = new Date(Date.UTC(y, m - 1, d + n)); return chave(x.getUTCFullYear(), x.getUTCMonth() + 1, x.getUTCDate()); }
export const diaSemana = (k) => { const [y, m, d] = partes(k); return new Date(Date.UTC(y, m - 1, d)).getUTCDay(); };
export const hhmm = (min) => `${p2(Math.floor(min / 60))}h${min % 60 ? p2(min % 60) : ''}`;
const SEMANA = ['domingo', 'segunda', 'terca', 'quarta', 'quinta', 'sexta', 'sabado'];
const SEMANA_TX = ['Domingo', 'Segunda', 'Terça', 'Quarta', 'Quinta', 'Sexta', 'Sábado'];
const MESES = ['janeiro', 'fevereiro', 'marco', 'abril', 'maio', 'junho', 'julho', 'agosto', 'setembro', 'outubro', 'novembro', 'dezembro'];
const MESES_TX = ['janeiro', 'fevereiro', 'março', 'abril', 'maio', 'junho', 'julho', 'agosto', 'setembro', 'outubro', 'novembro', 'dezembro'];
export const dataLegivel = (k) => { const [, m, d] = partes(k); return `${SEMANA_TX[diaSemana(k)]}, ${d} de ${MESES_TX[m - 1]}`; };
export const dataCurta = (k) => { const [, m, d] = partes(k); return `${p2(d)}/${p2(m)}`; };

const diaDaSemana = (w) => { const i = SEMANA.findIndex((s) => w === s || w === `${s}-feira` || w === `${s}feira`); return i; };

/* datas e recorrências. Devolve [{ tipo: 'data'|'recorrencia'|'invalida'|'momento', ... , i, j }] */
export function achaDatas(toks, rel) {
  const out = [], hoje = rel.hoje;
  for (let i = 0; i < toks.length; i++) {
    const w = toks[i].n, w1 = toks[i + 1]?.n, w2 = toks[i + 2]?.n;
    if (toks[i].cit) continue;
    if (w === 'hoje') { out.push({ tipo: 'data', data: hoje, i, j: i + 1, rel: true }); continue; }
    if (w === 'ontem') { out.push({ tipo: 'data', data: somaDias(hoje, -1), i, j: i + 1, rel: true }); continue; }
    if (w === 'anteontem') { out.push({ tipo: 'data', data: somaDias(hoje, -2), i, j: i + 1, rel: true }); continue; }
    if (w === 'depois' && w1 === 'de' && w2 === 'amanha') { out.push({ tipo: 'data', data: somaDias(hoje, 2), i, j: i + 3, rel: true }); i += 2; continue; }
    if (w === 'amanha' && !(toks[i - 1]?.n === 'da' || toks[i - 1]?.n === 'de' && toks[i - 2]?.n === 'horas')) {
      if (toks[i - 1]?.n === 'de' && toks[i - 2]?.n === 'depois') continue;
      out.push({ tipo: 'data', data: somaDias(hoje, 1), i, j: i + 1, rel: true }); continue;
    }
    // "daqui a 40 minutos" / "em 2 horas" / "daqui 1h"
    if ((w === 'daqui' || w === 'em' && /^\d+$/.test(w1 || '')) ) {
      let k = i + 1; if (toks[k]?.n === 'a' || toks[k]?.n === 'uns' || toks[k]?.n === 'umas') k++;
      let n = null, j = k;
      if (/^\d+$/.test(toks[k]?.n || '')) { n = Number(toks[k].n); j = k + 1; }
      else if (/^\d+h$/.test(toks[k]?.n || '')) { n = Number(toks[k].n.slice(0, -1)); j = k + 1; out.push(momento(rel, n * 60, i, j)); i = j - 1; continue; }
      else { const e = numeroExtenso(toks, k); if (e) { n = e.v; j = e.j; } else if (toks[k]?.n === 'meia' && toks[k + 1]?.n === 'horas') { out.push(momento(rel, 30, i, k + 2)); i = k + 1; continue; } }
      const u = toks[j]?.n;
      if (n != null && /^(minutos|min)$/.test(u || '')) { out.push(momento(rel, n, i, j + 1)); i = j; continue; }
      if (n != null && /^(horas|hora)$/.test(u || '')) { const meia = toks[j + 1]?.n === 'e' && toks[j + 2]?.n === 'meia'; out.push(momento(rel, n * 60 + (meia ? 30 : 0), i, j + (meia ? 3 : 1))); i = j + (meia ? 2 : 0); continue; }
      if (n != null && /^(dias|dia)$/.test(u || '')) { out.push({ tipo: 'data', data: somaDias(hoje, n), i, j: j + 1, rel: true }); i = j; continue; }
      continue;
    }
    // recorrência: "todo dia 10", "todo dia", "toda segunda", "de quinze em quinze dias", "a cada 15 dias", "todo mes"
    if (w === 'todo' || w === 'toda' || w === 'todos' || w === 'todas') {
      if (w1 === 'dia' && /^\d{1,2}$/.test(w2 || '')) {
        const d = Number(w2); if (d < 1 || d > 31) { out.push({ tipo: 'invalida', motivo: 'dia', i, j: i + 3 }); i += 2; continue; }
        out.push({ tipo: 'recorrencia', freq: 'monthly', diaMes: d, primeiro: proximoDiaMes(hoje, d, rel.agoraMin), i, j: i + 3 }); i += 2; continue;
      }
      if ((w1 === 'dia' || w1 === 'dias') && !/^\d/.test(w2 || '')) { out.push({ tipo: 'recorrencia', freq: 'daily', primeiro: hoje, i, j: i + 2 }); i++; continue; }
      const ds = diaDaSemana(w1 || '');
      if (ds >= 0) { out.push({ tipo: 'recorrencia', freq: 'weekly', diaSemana: ds, primeiro: proximoDiaSemana(hoje, ds, true), i, j: i + 2 }); i++; continue; }
      if (w1 === 'mes' || w1 === 'meses') { out.push({ tipo: 'recorrencia', freq: 'monthly', primeiro: hoje, i, j: i + 2 }); i++; continue; }
      if (w1 === 'semana') { out.push({ tipo: 'recorrencia', freq: 'weekly', primeiro: hoje, i, j: i + 2 }); i++; continue; }
    }
    if ((w === 'de' && (toks[i + 2]?.n === 'em')) || (w === 'a' && w1 === 'cada')) {
      let k = w === 'a' ? i + 2 : i + 1, n = null, j;
      if (/^\d+$/.test(toks[k]?.n || '')) { n = Number(toks[k].n); j = k + 1; } else { const e = numeroExtenso(toks, k); if (e) { n = e.v; j = e.j; } }
      if (n && w === 'de' && toks[j]?.n === 'em') { const e2 = /^\d+$/.test(toks[j + 1]?.n || '') ? { v: Number(toks[j + 1].n), j: j + 2 } : numeroExtenso(toks, j + 1); if (e2 && e2.v === n) j = e2.j; else n = null; }
      if (n && /^(dias|dia)$/.test(toks[j]?.n || '')) { out.push({ tipo: 'recorrencia', freq: 'intervalo', intervaloDias: n, primeiro: hoje, i, j: j + 1 }); i = j; continue; }
      if (n && /^(semanas|semana)$/.test(toks[j]?.n || '')) { out.push({ tipo: 'recorrencia', freq: 'intervalo', intervaloDias: n * 7, primeiro: hoje, i, j: j + 1 }); i = j; continue; }
    }
    // dd/mm ou dd/mm/aaaa
    const dm = /^(\d{1,2})\/(\d{1,2})(?:\/(\d{2,4}))?$/.exec(w);
    if (dm) {
      const d = +dm[1], m = +dm[2]; let y = dm[3] ? +dm[3] : null; if (y && y < 100) y += 2000;
      const [hy] = partes(hoje);
      if (y == null) { y = hy; if (valida(y, m, d) && chave(y, m, d) < hoje) y++; }
      if (!valida(y, m, d)) { out.push({ tipo: 'invalida', motivo: 'data', texto: toks[i].o, i, j: i + 1 }); continue; }
      out.push({ tipo: 'data', data: chave(y, m, d), i, j: i + 1 }); continue;
    }
    // "dia 10", "10 de janeiro", "dia 10 de janeiro"
    if ((w === 'dia' && /^\d{1,2}$/.test(w1 || '') && toks[i - 1]?.n !== 'todo') || (/^\d{1,2}$/.test(w) && w1 === 'de' && MESES.includes(w2 || ''))) {
      const iNum = w === 'dia' ? i + 1 : i, d = Number(toks[iNum].n);
      let m = null, j = iNum + 1;
      if (toks[j]?.n === 'de' && MESES.includes(toks[j + 1]?.n)) { m = MESES.indexOf(toks[j + 1].n) + 1; j += 2; }
      const [hy, hm] = partes(hoje);
      let y = hy;
      if (m == null) { m = hm; if (d < partes(hoje)[2]) { m++; if (m > 12) { m = 1; y++; } } }
      else if (chave(y, m, Math.min(d, 28)) < hoje.slice(0, 8) + '01' && m < hm) y++;
      if (toks[j] && /^\d{4}$/.test(toks[j].n)) { y = Number(toks[j].n); j++; }
      if (!valida(y, m, d)) { out.push({ tipo: 'invalida', motivo: 'data', texto: `${d}/${m}`, i, j }); i = j - 1; continue; }
      out.push({ tipo: 'data', data: chave(y, m, d), i, j }); i = j - 1; continue;
    }
    // dia da semana: "sexta", "na sexta", "sexta que vem", "próxima sexta"
    const ds = diaDaSemana(w);
    if (ds >= 0 && toks[i - 1]?.n !== 'toda' && toks[i - 1]?.n !== 'todo') {
      let data = proximoDiaSemana(hoje, ds, false), j = i + 1;
      const queVem = (w1 === 'que' && w2 === 'vem') || toks[i - 1]?.n === 'proxima' || toks[i - 1]?.n === 'proximo';
      if (queVem) { if (mesmaSemana(hoje, data)) data = somaDias(data, 7); if (w1 === 'que') j = i + 3; }
      out.push({ tipo: 'data', data, i: toks[i - 1]?.n === 'proxima' ? i - 1 : i, j, rel: true }); i = j - 1; continue;
    }
  }
  return out;
}
function momento(rel, minutos, i, j) {
  const t = rel.agoraMin + minutos; const dias = Math.floor(t / 1440);
  return { tipo: 'momento', data: somaDias(rel.hoje, dias), min: ((t % 1440) + 1440) % 1440, i, j, rel: true };
}
export function proximoDiaSemana(hoje, ds, incluiHoje) { const a = diaSemana(hoje); let n = (ds - a + 7) % 7; if (n === 0 && !incluiHoje) n = 7; return somaDias(hoje, n); }
const mesmaSemana = (a, b) => { const da = diaSemana(a); const ini = somaDias(a, -da); return b >= ini && b <= somaDias(ini, 6); };
export function proximoDiaMes(hoje, d, agoraMin = 0) {
  let [y, m] = partes(hoje); const hd = partes(hoje)[2];
  if (d < hd || (d === hd && agoraMin >= 23 * 60)) { m++; if (m > 12) { m = 1; y++; } }
  for (let k = 0; k < 12; k++) { if (valida(y, m, d)) return chave(y, m, d); m++; if (m > 12) { m = 1; y++; } }
  return null;
}

/* horas. prefs.hora = { '9': 'manha' } (convenção escolhida pela pessoa). Devolve [{ min, i, j, fonte, ambigua?: [a,b] }] */
const PERIODO = (toks, j) => {
  const a = toks[j]?.n, b = toks[j + 1]?.n;
  if ((a === 'da' || a === 'de') && /^(manha|tarde|noite|madrugada)$/.test(b || '')) return { p: b, n: 2 };
  if (a === 'a' && /^(tarde|noite)$/.test(b || '')) return { p: b, n: 2 };
  return null;
};
const aplicaPeriodo = (h, p) => {
  if (p === 'tarde' && h >= 1 && h <= 7) return h + 12;
  if (p === 'noite' && h >= 6 && h <= 11) return h + 12;
  if (p === 'noite' && h === 12) return 0;
  if (p === 'madrugada' && h === 12) return 0;
  return h;
};
export function achaHoras(toks, prefs = {}) {
  const out = [];
  for (let i = 0; i < toks.length; i++) {
    const k = toks[i], w = k.n;
    if (k.cit) continue;
    if ((w === 'meio-dia' || (w === 'meio' && toks[i + 1]?.n === 'dia'))) { const j = w === 'meio' ? i + 2 : i + 1; out.push({ min: 720, i: toks[i - 1]?.n === 'ao' ? i - 1 : i, j, fonte: 'explicito' }); i = j - 1; continue; }
    if ((w === 'meia-noite' || (w === 'meia' && toks[i + 1]?.n === 'noite'))) { const j = w === 'meia' ? i + 2 : i + 1; out.push({ min: 0, i, j, fonte: 'explicito' }); i = j - 1; continue; }
    if (k.tipo === 'hora') {
      const m = /^(\d{1,2})(?:h|:)(\d{0,2})$/.exec(w); if (!m) continue;
      let h = +m[1]; const mi = m[2] ? +m[2] : 0;
      if (h > 23 || mi > 59) { out.push({ invalida: true, i, j: i + 1 }); continue; }
      let j = i + 1; const pe = PERIODO(toks, j); if (pe) { h = aplicaPeriodo(h, pe.p); j += pe.n; }
      out.push({ min: h * 60 + mi, i: /^(as|a|para|ate|das)$/.test(toks[i - 1]?.n || '') ? i - 1 : i, j, fonte: 'explicito' }); i = j - 1; continue;
    }
    // "às 9", "as sete e meia da noite", "pras quatro da tarde", "quatro da tarde"
    const prep = /^(as|a|para|ate|das)$/.test(w);
    const ini = prep ? i + 1 : i;
    const t0 = toks[ini]; if (!t0) continue;
    let h = null, j = ini + 1;
    if (/^\d{1,2}$/.test(t0.n)) h = Number(t0.n);
    else { const e = numeroExtenso(toks, ini, { parar: (x) => toks[x].n === 'e' && toks[x + 1]?.n === 'meia' }); if (e && e.v <= 24) { h = e.v; j = e.j; } }
    if (h == null || h > 24) continue;
    let mi = 0;
    if (toks[j]?.n === 'e' && toks[j + 1]?.n === 'meia') { mi = 30; j += 2; }
    else if (toks[j]?.n === 'e' && /^(quinze|\d{1,2})$/.test(toks[j + 1]?.n || '')) { const x = toks[j + 1].n === 'quinze' ? 15 : Number(toks[j + 1].n); if (x < 60) { mi = x; j += 2; } }
    else if (toks[j]?.n === 'e' && toks[j + 1] && /^(vinte|trinta|quarenta|cinquenta|dez|cinco)$/.test(toks[j + 1].n)) { const e = numeroExtenso(toks, j + 1); if (e && e.v < 60) { mi = e.v; j = e.j; } }
    if (toks[j]?.n === 'horas') j++;
    const pe = PERIODO(toks, j);
    // sem preposição e sem período, um número solto não é hora ("4 testes")
    if (!prep && !pe) continue;
    // "para as 10" / "para 4" depois de "passou"
    if (prep && w === 'a' && !pe && !/^(marca|marcar|agenda|agendar|lembra|lembrar|avisa|avisar)/.test(toks[i - 1]?.n || '') && toks[i - 1]?.n !== 'para') { /* "a 4" solto: ainda vale como hora se vier com "e meia" */ if (!mi) continue; }
    if (pe) { h = aplicaPeriodo(h, pe.p); j += pe.n; out.push({ min: (h % 24) * 60 + mi, i, j, fonte: 'explicito' }); i = j - 1; continue; }
    if (h === 0 || h >= 13 || h === 12) { out.push({ min: (h % 24) * 60 + mi, i, j, fonte: 'explicito' }); i = j - 1; continue; }
    const pref = prefs?.hora?.[String(h)];
    if (pref === 'manha') { out.push({ min: h * 60 + mi, i, j, fonte: 'preferencia' }); i = j - 1; continue; }
    if (pref === 'tarde' || pref === 'noite') { out.push({ min: (h + 12) * 60 + mi, i, j, fonte: 'preferencia' }); i = j - 1; continue; }
    out.push({ min: null, ambigua: [h * 60 + mi, (h + 12) * 60 + mi], i, j, fonte: 'ambigua' }); i = j - 1;
  }
  return out;
}
