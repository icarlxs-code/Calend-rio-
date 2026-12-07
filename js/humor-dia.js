/* "Como você tá hoje?": a pessoa conta como está (feliz, de boa, cansada, preocupada, triste) e o Lembra
   adapta o dia com isso: o mascote e o balão mudam de tom, a cobrança da sequência some nos dias pesados,
   à noite ele passa pra saber se melhorou e as falas escritas pela IA (quando a pessoa autorizou) ficam
   no tom certo. Fica só na conta da pessoa, e só os últimos 21 dias (para perceber vários dias difíceis
   seguidos e oferecer ajuda de verdade, como o CVV). Puro: recebe as preferências, não grava nada sozinho. */

export const HUMORES = [
  { k: 'feliz', e: '😄', l: ['Feliz', 'Feliz', 'Feliz'], snh: 'comemora' },
  { k: 'bem', e: '🙂', l: ['De boa', 'De boa', 'De boa'], snh: 'feliz' },
  { k: 'cansado', e: '😴', l: ['Cansado', 'Cansada', 'Com cansaço'], snh: 'sonolento' },
  { k: 'preocupado', e: '😟', l: ['Preocupado', 'Preocupada', 'Com preocupação'], snh: 'calmo' },
  { k: 'triste', e: '😢', l: ['Triste', 'Triste', 'Triste'], snh: 'amor' },
];
const DIAS = 21;
const ok = (k) => HUMORES.some((h) => h.k === k);
const g = (pronome) => (pronome === 'm' ? 0 : pronome === 'f' ? 1 : 2);
const hashS = (s) => { let h = 0; for (const c of String(s)) h = (h * 31 + c.charCodeAt(0)) >>> 0; return h; };
const menos = (d, n) => { const x = new Date(`${d}T12:00:00`); x.setDate(x.getDate() - n); return `${x.getFullYear()}-${String(x.getMonth() + 1).padStart(2, '0')}-${String(x.getDate()).padStart(2, '0')}`; };

export const humorInfo = (k) => HUMORES.find((h) => h.k === k) || null;
export const rotuloHumor = (k, pronome = '') => humorInfo(k)?.l[g(pronome)] || '';
/** o humor que a pessoa contou nesse dia (ou null) */
export const humorDe = (prefs, d) => { const k = prefs?.humor?.[d]; return ok(k) ? k : null; };
/** dia pesado: sem cobrança de sequência, avisos mais gentis */
export const pesado = (k) => k === 'cansado' || k === 'preocupado' || k === 'triste';
/** o mapa novo de humores com o de hoje (só os últimos 21 dias ficam) */
export function comHumor(prefs, k, d) {
  if (!ok(k)) return { ...(prefs?.humor || {}) };
  const out = {}, corte = menos(d, DIAS - 1);
  for (const [x, v] of Object.entries(prefs?.humor || {})) if (/^\d{4}-\d{2}-\d{2}$/.test(x) && x >= corte && x !== d && ok(v)) out[x] = v;
  out[d] = k;
  return out;
}
/** quantos dos últimos n dias (contando hoje) foram tristes ou de preocupação */
export function diasDificeis(prefs, d, n = 5) {
  let c = 0; for (let i = 0; i < n; i++) { const k = humorDe(prefs, menos(d, i)); if (k === 'triste' || k === 'preocupado') c++; }
  return c;
}

/** a pergunta do balão, conforme a hora */
export function perguntaHumor(nome = '', hora = 9, semente = '') {
  const oi = hora < 12 ? 'Bom dia' : hora < 18 ? 'Boa tarde' : 'Boa noite', n = nome ? `, ${nome}` : '';
  const L = [`${oi}${n}! Como você tá hoje?`, `${oi}${n}! Me conta: como você tá?`, `Oi${n}! Como tá o coração hoje?`];
  return L[hashS(semente) % L.length];
}

const RESP = {
  feliz: ['Que delícia! Esse sorriso combina com você 😄', 'Amo ver você assim! Aproveita essa energia boa ✨', 'Dia feliz é dia de fazer o que importa. Bora? 😄', 'Guarda essa sensação: num dia difícil, eu te lembro dela 💛'],
  bem: ['De boa é ótimo! Dia tranquilo rende mais 🙂', 'Boa! Vamos manter esse ritmo leve hoje 🌿', 'Que bom! Tô por aqui se precisar 🙂'],
  cansado: ['Então hoje vai no seu ritmo. Faz o essencial e descansa sem culpa 💛', 'Cansaço é sinal pra pegar leve. Hoje não te cobro sequência, combinado? 😴', 'Bebe uma água, respira e faz uma coisa de cada vez. O resto eu lembro 💛'],
  preocupado: ['Respira comigo: 4 segundos pra dentro, 4 pra fora 🌿 Quer me contar o que tá te preocupando?', 'Às vezes tirar da cabeça já alivia. Quer me contar? Fica só entre a gente 💛', 'Uma coisa de cada vez. O que dá pra resolver hoje, a gente resolve; o resto pode esperar 🌿'],
  triste: ['Sinto muito que hoje tá pesado. Tô aqui com você, sem cobrança 💛', 'Dias assim passam. Hoje vai devagar, tá? Se quiser desabafar, eu escuto 💛', 'Que tal fazer só uma coisinha boa pra você hoje? Tô do seu lado 💛'],
};
/** a resposta ao humor: texto, se oferece "desabafar" e se mostra o CVV (vários dias difíceis seguidos) */
export function respostaHumor(k, { nome = '', semente = '', dificeis = 0 } = {}) {
  const L = RESP[k]; if (!L) return null;
  let texto = L[hashS(`${semente}${k}`) % L.length];
  if (nome && (k === 'feliz' || k === 'triste') && !texto.includes(nome)) texto = texto.replace(/^([^.!?]+)([.!?])/, (m, a, p) => `${a}, ${nome}${p}`);
  const cvv = (k === 'triste' || k === 'preocupado') && dificeis >= 3;
  return { texto, desabafar: k === 'triste' || k === 'preocupado', cvv };
}
/** o balão do Hoje no tom do humor (coisas atrasadas e pendentes sem pressão nos dias pesados) */
export function balaoComHumor(k, { atrasados = 0, pendentes = 0 } = {}) {
  if (!pesado(k)) return null;
  if (atrasados) return atrasados === 1 ? 'Ficou 1 coisa pra trás, mas sem pressão hoje. Quando der, a gente resolve 💛' : `Ficaram ${atrasados} pra trás, mas sem pressão hoje. Uma de cada vez 💛`;
  if (pendentes) return `${pendentes === 1 ? 'Só uma coisa' : `${pendentes} coisas`} pra hoje. Vai no seu ritmo, eu te lembro na hora 💛`;
  return k === 'cansado' ? 'Dia livre na agenda. Aproveita pra descansar 😴' : 'Agenda livre hoje. Cuida de você primeiro 💛';
}
/** o aviso da noite nos dias difíceis (discreto na tela bloqueada) */
export function avisoNoite(k, { dorme = '22:30' } = {}) {
  if (k !== 'triste' && k !== 'preocupado') return null;
  const m = /^(\d{1,2}):(\d{2})$/.exec(dorme || ''), dm = m ? +m[1] * 60 + +m[2] : 1350;
  const min = Math.max(17 * 60, Math.min(19 * 60 + 30, dm - 120));
  return { time: `${String(Math.floor(min / 60)).padStart(2, '0')}:${String(min % 60).padStart(2, '0')}`, titulo: '💛 Passando pra saber de você', texto: 'Como você tá agora? Toque pra me contar.' };
}
/** para a IA (só com a autorização da pessoa): uma linha sobre como ela disse que está hoje */
export const humorParaIA = (k) => ({ feliz: 'feliz', bem: 'bem, tranquilo(a)', cansado: 'cansado(a)', preocupado: 'preocupado(a)', triste: 'triste' }[k] || '');
