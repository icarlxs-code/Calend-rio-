/* O tempo de agora vira um CENÁRIO (o que o cartão desenha e o que o mascote veste).
   Puro: recebe a previsão do servidor (/clima) e devolve só decisões — dá para testar sem tela.
   Regras com o pé no chão:
   - chuva, pancadas, tempestade, neblina e neve vêm do código oficial da previsão (nunca da temperatura);
   - calor e frio são faixas de temperatura/sensação pensadas para o Brasil;
   - praia NUNCA é deduzida pela cidade: só quando a pessoa tem praia marcada (o motor de contexto decide). */

const base = (s) => String(s || '').replace(/_(day|night|polartwilight)$/, '');
/** código da MET Norway → tipo de tempo */
export function tipoDoSimbolo(s) {
  const b = base(s);
  if (!b) return { k: 'nublado', intens: '' };
  if (/thunder/.test(b)) return { k: 'tempestade', intens: /heavy/.test(b) ? 'forte' : /light/.test(b) ? 'fraca' : 'moderada' };
  if (/snow/.test(b) && !/sleet/.test(b)) return { k: 'neve', intens: /heavy/.test(b) ? 'forte' : /light/.test(b) ? 'fraca' : 'moderada' };
  if (/showers/.test(b)) return { k: 'pancadas', intens: /heavy/.test(b) ? 'forte' : /light/.test(b) ? 'fraca' : 'moderada' };
  if (/rain|sleet/.test(b)) return { k: 'chuva', intens: /heavy/.test(b) ? 'forte' : /light/.test(b) ? 'fraca' : 'moderada' };
  if (b === 'fog') return { k: 'neblina', intens: '' };
  if (b === 'cloudy') return { k: 'nublado', intens: '' };
  if (b === 'partlycloudy') return { k: 'parcial', intens: '' };
  return { k: 'sol', intens: b === 'fair' ? 'poucas' : '' }; // clearsky, fair
}
export const CHUVOSO = new Set(['chuva', 'pancadas', 'tempestade']);
const NOME = {
  sol: ['Céu limpo', 'Céu limpo'], parcial: ['Sol entre nuvens', 'Algumas nuvens'], nublado: ['Nublado', 'Nublado'], neblina: ['Neblina', 'Neblina'],
  chuva: ['Chuva', 'Chuva'], pancadas: ['Pancadas de chuva', 'Pancadas de chuva'], tempestade: ['Tempestade', 'Tempestade'], neve: ['Neve', 'Neve'],
};
export function rotulo({ k, intens }, noite = false) {
  if (k === 'chuva') return intens === 'fraca' ? 'Chuva fraca' : intens === 'forte' ? 'Chuva forte' : 'Chuva';
  if (k === 'pancadas') return intens === 'fraca' ? 'Pancadas fracas' : intens === 'forte' ? 'Pancadas fortes' : 'Pancadas de chuva';
  if (k === 'tempestade') return intens === 'fraca' ? 'Trovoadas' : 'Tempestade';
  if (k === 'sol' && intens === 'poucas') return noite ? 'Poucas nuvens' : 'Sol com poucas nuvens';
  return (NOME[k] || NOME.nublado)[noite ? 1 : 0];
}

/* nascer e pôr do sol aproximados (fórmula da NOAA simplificada, erro de poucos minutos) — para saber se é noite */
export function solDo(dia, lat, lon) {
  const d = new Date(`${dia}T12:00:00Z`), n = Math.floor((d - Date.UTC(d.getUTCFullYear(), 0, 0)) / 864e5);
  const g = (2 * Math.PI / 365) * (n - 1), decl = 0.006918 - 0.399912 * Math.cos(g) + 0.070257 * Math.sin(g) - 0.006758 * Math.cos(2 * g) + 0.000907 * Math.sin(2 * g);
  const eq = 229.18 * (0.000075 + 0.001868 * Math.cos(g) - 0.032077 * Math.sin(g) - 0.014615 * Math.cos(2 * g) - 0.040849 * Math.sin(2 * g));
  const r = (lat * Math.PI) / 180, c = (Math.cos((90.833 * Math.PI) / 180) / (Math.cos(r) * Math.cos(decl))) - Math.tan(r) * Math.tan(decl);
  if (c > 1 || c < -1) return null;
  const ha = (Math.acos(c) * 180) / Math.PI, meio = 720 - 4 * lon - eq; // minutos UTC
  const base0 = Date.parse(`${dia}T00:00:00Z`);
  return { nasce: base0 + (meio - 4 * ha) * 60e3, poe: base0 + (meio + 4 * ha) * 60e3 };
}
export function ehNoite(ms, lat, lon) {
  if (!Number.isFinite(lat) || !Number.isFinite(lon)) { const h = new Date(ms).getHours(); return h < 6 || h >= 18; }
  const dia = new Date(ms - 3 * 3600e3).toISOString().slice(0, 10), s = solDo(dia, lat, lon);
  if (!s) return false;
  return ms < s.nasce - 20 * 60e3 || ms > s.poe + 20 * 60e3;
}

/** faixas de temperatura (Brasil) */
export const quente = (t, sens) => (Number(sens) >= 36 || Number(t) >= 35 ? 'forte' : Number(sens) >= 33 || Number(t) >= 32 ? 'sim' : '');
export const frioDe = (t, sens) => (Number(t) <= 8 || Number(sens) <= 6 ? 'forte' : Number(t) <= 14 || Number(sens) <= 12 ? 'sim' : '');
export const uvNivel = (uv) => (!Number.isFinite(uv) ? '' : uv >= 11 ? 'extremo' : uv >= 8 ? 'muito alto' : uv >= 6 ? 'alto' : uv >= 3 ? 'moderado' : 'baixo');

/** o que acontece no resto do dia: primeira hora com chuva, máxima, UV, trovoada */
export function restoDoDia(c, agora = Date.now()) {
  const fim = new Date(agora); fim.setHours(23, 59, 59, 999);
  const hs = (c?.tempo?.horas || []).filter((h) => h.ms >= agora - 30 * 60e3 && h.ms <= fim.getTime());
  const chuvosa = hs.find((h) => CHUVOSO.has(tipoDoSimbolo(h.simbolo).k) && (h.mm >= 0.3 || /thunder|heavy/.test(h.simbolo)));
  const mm = hs.reduce((a, h) => a + (h.mm || 0), 0);
  return {
    chuva: chuvosa ? { ms: chuvosa.ms, k: tipoDoSimbolo(chuvosa.simbolo).k, mm: Math.round(mm * 10) / 10, agora: chuvosa.ms <= agora + 30 * 60e3 } : null,
    trovoada: hs.some((h) => /thunder/.test(h.simbolo) || (h.trovao || 0) >= 30),
    uvMax: hs.reduce((a, h) => Math.max(a, h.uv || 0), 0) || null,
    max: hs.reduce((a, h) => Math.max(a, h.t ?? -99), -99),
  };
}

/** a idade dos dados: depois de 3 h mostramos "desatualizado"; depois de 12 h, nem usamos para avisar */
export const idade = (c, agora = Date.now()) => (c?.em ? agora - c.em : Infinity);
export const desatualizado = (c, agora = Date.now()) => idade(c, agora) > 3 * 3600e3;
export const velhoDemais = (c, agora = Date.now()) => idade(c, agora) > 12 * 3600e3;

/**
 * o cenário do cartão: { k, intens, noite, rotulo, calor, frio, uv, chuvaHoje, alerta }
 * k ∈ sol · parcial · nublado · neblina · chuva · pancadas · tempestade · neve · calor · frio
 */
export function cenario(c, { agora = Date.now(), lat, lon } = {}) {
  const a = c?.tempo?.atual; if (!a) return null;
  const tp = tipoDoSimbolo(a.simbolo), noite = ehNoite(agora, lat, lon);
  const q = quente(a.t, a.sens), fr = frioDe(a.t, a.sens), resto = restoDoDia(c, agora);
  let k = tp.k, intens = tp.intens;
  // nevoeiro forte medido conta como neblina, mesmo se o código falar de nuvens
  if ((a.nevoa || 0) >= 40 && !CHUVOSO.has(k)) k = 'neblina';
  if (!CHUVOSO.has(k) && k !== 'neve' && k !== 'neblina') {
    if (q && !noite) { k = 'calor'; intens = q; } else if (fr) { k = 'frio'; intens = fr; }
  }
  const al = (c.alertas || [])[0] || null;
  return { k, intens, noite, rotulo: k === 'calor' ? (q === 'forte' ? 'Calor forte' : 'Calor') : k === 'frio' ? (fr === 'forte' ? 'Frio intenso' : 'Frio') : rotulo(tp, noite), base: tp.k, calor: q, frio: fr, uv: a.uv, uvNivel: uvNivel(resto.uvMax ?? a.uv), chuvaHoje: resto.chuva, trovoada: resto.trovoada, alerta: al };
}

/** a previsão numa hora qualquer (até ~36 h com hora a hora; depois, o resumo do dia) */
export function naHora(c, ms) {
  const hs = c?.tempo?.horas || [];
  if (hs.length && ms >= hs[0].ms - 3600e3 && ms <= hs[hs.length - 1].ms + 3600e3) {
    let best = hs[0]; for (const h of hs) if (Math.abs(h.ms - ms) < Math.abs(best.ms - ms)) best = h;
    return { ...best, fonte: 'hora' };
  }
  const d = new Date(ms), dia = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
  const x = (c?.tempo?.dias || []).find((y) => y.dia === dia);
  return x ? { ms, t: x.max, sens: x.max, simbolo: x.simbolo, mm: x.mm, uv: x.uv, fonte: 'dia' } : null;
}
/** janela "saída + compromisso": de 1h30 antes até o fim provável (1h30 depois) */
export function janela(c, ms) {
  const hs = (c?.tempo?.horas || []).filter((h) => h.ms >= ms - 90 * 60e3 && h.ms <= ms + 90 * 60e3);
  if (!hs.length) { const n = naHora(c, ms); return n ? [n] : []; }
  return hs;
}
