/* Motor de contexto: cruza a AGENDA com o TEMPO e decide qual recado vale a pena — e quando.
   Puro (sem tela, sem rede): recebe compromissos já lidos do app e a previsão do servidor.
   - Entende o compromisso pela ficha (cinema, praia, academia…) ou pelo título; sem pista, não inventa.
   - Olha o tempo na janela da SAÍDA (1h30 antes) até o fim provável (1h30 depois).
   - Dá uma nota de relevância (fenômeno × tipo de compromisso × proximidade); abaixo do corte, fica quieto.
   - Fala com cautela quando está longe ("a previsão indica"), nunca como certeza.
   - Memória: não repete o mesmo recado, alterna o jeito de falar e respeita o que a pessoa dispensou. */
import { tipoDoSimbolo, CHUVOSO, quente, frioDe, janela, uvNivel } from './condicao.js';

const low = (s) => String(s || '').normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();
/* ---------- 1. o que é o compromisso ---------- */
const FICHA = { cinema: 'cinema', show: 'show', jogo: 'show', barbeiro: 'beleza', cabelo: 'beleza', unha: 'beleza', sobrancelha: 'beleza', depilacao: 'beleza', massagem: 'beleza', estetica: 'beleza', tatuagem: 'beleza',
  dentista: 'saude', medico: 'saude', exame: 'saude', vacina: 'saude', terapia: 'saude', academia: 'treino', futebol: 'treinoFora', corrida: 'treinoFora', restaurante: 'saida', encontro: 'saida', aniversario: 'festa', festa: 'festa',
  viagem: 'viagem', entrevista: 'entrevista', prova: 'escola', reuniao: 'trabalho', igreja: 'saida', pet: 'compras', carro: 'compras', documento: 'compras', praia: 'praia' };
const PALAVRAS = [
  ['praia', /\b(praia|piscina|cachoeira|beira[- ]mar|orla|banho de mar)\b/],
  ['viagem', /\b(viagem|viajar|voo|aeroporto|rodoviaria|embarque|estrada|ferias)\b/],
  ['treinoFora', /\b(corrida|correr|caminhada|trilha|pedal|bike|ciclismo|futebol|pelada|beach tennis|futevolei|surf)\b/],
  ['arLivre', /\b(parque|passeio|piquenique|churrasco|feira|zoologico|praca|jardim botanico|acampamento|camping)\b/],
  ['cinema', /\b(cinema|filme|sessao)\b/],
  ['show', /\b(show|teatro|estadio|jogo do|espetaculo|musical|festival)\b/],
  ['festa', /\b(festa|aniversario|niver|balada|casamento|formatura|confraternizacao|happy hour)\b/],
  ['entrevista', /\b(entrevista|processo seletivo|dinamica de grupo)\b/],
  ['saude', /\b(medic[oa]|consulta|dentista|exame|fisioterapia|fisio|psicolog[oa]|terapia|vacina|clinica|hospital|nutricionista)\b/],
  ['treino', /\b(academia|treino|pilates|yoga|crossfit|musculacao|natacao|danca|luta|funcional)\b/],
  ['beleza', /\b(manicure|pedicure|unhas?|cabelo|cabeleireir[oa]|salao|barbearia|barbeiro|sobrancelha|depilacao|maquiagem|estetica|massagem|escova)\b/],
  ['escola', /\b(aula|prova|faculdade|escola|curso|vestibular|enem)\b/],
  ['trabalho', /\b(trabalho|trabalhar|reuniao|expediente|plantao|cliente|escritorio|visita tecnica|apresentacao)\b/],
  ['saida', /\b(restaurante|jantar|almoco com|bar\b|encontro|date|igreja|culto|missa|visita)\b/],
  ['compras', /\b(mercado|supermercado|shopping|compras|banco|farmacia|cartorio|correios|detran|loja)\b/],
];
/** { k, fora } — fora: acontece ao ar livre (o tempo pesa mais) */
export function categoriaDe(ev) {
  let k = FICHA[ev?.ficha?.tipo || ev?.tipo || ''] || '';
  if (!k && ev?.ingresso?.filme) k = 'cinema';
  if (!k) { const s = low(`${ev?.title || ''} ${ev?.cat || ''}`); for (const [c, re] of PALAVRAS) if (re.test(s)) { k = c; break; } }
  if (!k && ev?.onde === 'trabalho') k = 'trabalho';
  return { k: k || 'outro', fora: ['praia', 'treinoFora', 'arLivre', 'viagem'].includes(k) };
}

/* ---------- 2. o que o tempo faz naquele horário ---------- */
export function fenomenosNa(c, ms) {
  const J = janela(c, ms); if (!J.length) return null;
  const ks = J.map((h) => tipoDoSimbolo(h.simbolo).k), mm = J.reduce((a, h) => a + (h.mm || 0), 0);
  const ev = J.reduce((b, h) => (Math.abs(h.ms - ms) < Math.abs(b.ms - ms) ? h : b), J[0]);
  const chuvaH = J.find((h, i) => CHUVOSO.has(ks[i]) && ((h.mm || 0) >= 0.2 || h.fonte === 'dia'));
  const F = {};
  if (ks.includes('tempestade') || J.some((h) => (h.trovao || 0) >= 40)) F.tempestade = 1;
  else if (chuvaH) F.chuva = mm >= 8 || J.some((h) => /heavy/.test(h.simbolo)) ? 2 : 1;
  const q = quente(ev.t, ev.sens); if (q) F.calor = q === 'forte' ? 2 : 1;
  const fr = frioDe(ev.t, ev.sens); if (fr) F.frio = fr === 'forte' ? 2 : 1;
  const uvn = uvNivel(Math.max(...J.map((h) => h.uv || 0))); if (['muito alto', 'extremo'].includes(uvn)) F.uv = uvn === 'extremo' ? 2 : 1;
  if (J.some((h) => (h.rajada || 0) >= 55 || (h.vento || 0) >= 40)) F.vento = 1;
  if (!Object.keys(F).length && ['sol', 'parcial'].includes(tipoDoSimbolo(ev.simbolo).k)) F.bom = 1;
  return { F, t: ev.t, chuvaMs: chuvaH?.ms || null, fonte: ev.fonte };
}

/* ---------- 3. relevância ---------- */
const PESO = {
  tempestade: { praia: 98, viagem: 95, treinoFora: 95, arLivre: 95, show: 85, festa: 80, entrevista: 85, cinema: 80, saude: 80, beleza: 78, trabalho: 80, treino: 75, escola: 78, saida: 78, compras: 70, outro: 70 },
  chuva: { praia: 92, arLivre: 88, treinoFora: 85, viagem: 80, entrevista: 78, cinema: 72, beleza: 72, show: 72, festa: 66, saude: 62, trabalho: 62, treino: 58, escola: 60, saida: 62, compras: 50, outro: 45 },
  calor: { praia: 80, treinoFora: 88, treino: 80, arLivre: 80, trabalho: 62, viagem: 55, show: 66, festa: 50, entrevista: 58, saude: 30, beleza: 22, cinema: 15, escola: 50, saida: 42, compras: 30, outro: 30 },
  uv: { praia: 95, treinoFora: 82, arLivre: 82, viagem: 45, show: 50, outro: 0 },
  frio: { saude: 62, trabalho: 60, arLivre: 66, treinoFora: 66, viagem: 58, festa: 55, show: 58, escola: 58, entrevista: 55, saida: 55, cinema: 50, beleza: 45, treino: 50, compras: 40, praia: 70, outro: 40 },
  vento: { praia: 85, treinoFora: 75, arLivre: 80, viagem: 70, outro: 30 },
  bom: { praia: 66, arLivre: 64, treinoFora: 58, festa: 52, viagem: 50, outro: 0 },
};
export const CORTE = 55;
const peso = (fen, cat) => PESO[fen]?.[cat] ?? PESO[fen]?.outro ?? 0;
/** nota de 0 a ~120: fenômeno, intensidade, ao ar livre, proximidade e alerta oficial */
export function nota(fen, intens, cat, horas, { alerta = false, fora = false } = {}) {
  let n = peso(fen, cat) + (intens >= 2 ? 10 : 0) + (fora && fen !== 'uv' ? 4 : 0);
  if (horas <= 3) n += 14; else if (horas <= 8) n += 10; else if (horas <= 18) n += 4; else if (horas > 30) n -= 18;
  if (alerta && ['tempestade', 'chuva', 'vento'].includes(fen)) n += 25;
  return n;
}

/* ---------- 4. o jeito de falar ---------- */
const OQUE = { cinema: 'seu cinema', show: 'o show', festa: 'a festa', entrevista: 'sua entrevista', saude: 'sua consulta', treino: 'seu treino', treinoFora: 'seu treino ao ar livre', beleza: 'seu horário', praia: 'sua praia', arLivre: 'seu passeio', viagem: 'sua viagem', trabalho: 'o trabalho', escola: 'a aula', saida: 'seu compromisso', compras: 'suas compras', outro: 'seu compromisso' };
const T = (id, t) => ({ id, t });
const TPL = {
  chuva: {
    cinema: [T('cc1', '{Hoje} tem cinema {aHora}! E pode chover {chuvaH}. Não esquece o guarda-chuva ☂️'), T('cc2', '{Hoje} tem filme {aHora}, e a chuva também quer participar. Leva uma capa de chuva!'), T('cc3', 'Seu cinema está chegando. {Previsao} chuva perto do horário da sessão — guarda-chuva na bolsa!')],
    beleza: [T('cb1', '{Titulo} {aHora}: {previsao} chuva no caminho. Melhor sair com o guarda-chuva!'), T('cb2', 'Seu horário de {titulo} está chegando e {previsao} chuva. Guarda-chuva pra proteger o resultado 💅'), T('cb3', '{Hoje} tem {titulo} {aHora}. Pode chover {chuvaH}: vale sair preparado.')],
    trabalho: [T('ct1', 'Daqui a pouco tem trabalho e {previsao} chuva {chuvaH}. Sai uns minutinhos mais cedo!'), T('ct2', '{Hoje} {aHora} tem {titulo} — com chuva no caminho. Guarda-chuva e paciência no trânsito.')],
    entrevista: [T('ce1', 'Sua entrevista está chegando! {Previsao} chuva no horário. Considere sair mais cedo pra chegar tranquilo.'), T('ce2', '{Titulo} {aHora}: chuva prevista {chuvaH}. Guarda-chuva e uns minutos de folga no trajeto.')],
    praia: [T('cp1', '{Hoje} tinha praia {aHora}, mas {previsao} chuva. Talvez valha um plano B 🏖️'), T('cp2', 'Sua praia {aHora} pode ser molhada: {previsao} chuva no período. Confere antes de sair!')],
    arLivre: [T('ca1', 'Seu passeio está chegando e {previsao} chuva. Que tal já separar a capa de chuva?'), T('ca2', '{Titulo} {aHora}, ao ar livre — e pode chover {chuvaH}. Vale acompanhar a previsão.')],
    treinoFora: [T('cr1', '{Titulo} {aHora} com chuva prevista {chuvaH}. Cuidado com piso escorregadio!'), T('cr2', 'Treino ao ar livre {aHora}? {Previsao} chuva — talvez dê pra trocar por um treino coberto.')],
    festa: [T('cf1', '{Hoje} tem festa! Mas {previsao} chuva {chuvaH}. Vale combinar a volta com calma.'), T('cf2', '{Titulo} {aHora}, e a chuva vem junto. Guarda-chuva e um plano pra voltar sequinho 🎉')],
    viagem: [T('cv1', 'Sua viagem está chegando! {Previsao} chuva no horário. Confira as condições antes de pegar a estrada.'), T('cv2', '{Titulo} {aHora}: chuva prevista {chuvaH}. Na estrada, mais distância e menos pressa.')],
    saude: [T('cs1', 'Você tem {titulo} {aHora}. {Previsao} chuva perto do horário — sai um pouquinho antes.'), T('cs2', '{Titulo} {aHora} e pode chover. Guarda-chuva e documentos na bolsa!')],
    treino: [T('ck1', '{Hoje} tem treino {aHora}! Pode chover no caminho: guarda-chuva e uma muda de meia na mochila.')],
    _: [T('cg1', '{Titulo} {aHora} — e pode chover {chuvaH}. Guarda-chuva na bolsa!'), T('cg2', '{Previsao} chuva perto de “{titulo}” {aHora}. Sai preparado!'), T('cg3', 'Antes de “{titulo}” {aHora}: chuva prevista no caminho. Leva o guarda-chuva ☂️')],
  },
  tempestade: {
    viagem: [T('tv1', 'Você tem uma viagem programada e há previsão de tempestade. Confira as condições do trajeto antes de sair.')],
    _: [T('tg1', '{Titulo} {aHora}: há previsão de tempestade nesse horário. Se der, ajuste o plano e evite áreas abertas.'), T('tg2', 'Atenção a “{titulo}” {aHora}: {previsao} trovoadas. Fique de olho no céu e nos avisos oficiais.'), T('tg3', 'Tempestade prevista perto de “{titulo}”. Se precisar sair, procure lugares cobertos e longe de árvores.')],
  },
  calor: {
    trabalho: [T('qt1', 'Daqui a pouco é hora de trabalhar! Vai fazer {temp}°. Roupa leve e garrafinha de água 💧'), T('qt2', '{Titulo} {aHora} com calorão. Se puder, escolha uma roupa mais fresca e leve água.')],
    treino: [T('qk1', '{Hoje} tem treino! A temperatura estará elevada. Hidrate-se bem e respeite os limites do seu corpo.'), T('qk2', 'Treino {aHora} com {temp}°: garrafinha cheia e pausa pra água.')],
    treinoFora: [T('qr1', '{Titulo} {aHora} com {temp}° — vai com calma, muita água e, se der, prefira a sombra.'), T('qr2', 'Treinar no calor pede cuidado: água antes, durante e depois de “{titulo}”.')],
    praia: [T('qp1', '{Hoje} tem praia com {temp}°! Protetor, chapéu e muita água 🏖️'), T('qp2', 'Praia {aHora} no calorão: guarda-sol, água gelada e protetor a cada 2 horas.')],
    arLivre: [T('qa1', 'Seu passeio {aHora} vai ser quente ({temp}°). Água, boné e sombra sempre que der.')],
    show: [T('qs1', '{Titulo} {aHora} com calor: roupa leve e água. Em pé no sol cansa mais que parece!')],
    _: [T('qg1', '“{Titulo}” {aHora} com {temp}°. Leva água e vai de roupa leve.'), T('qg2', 'Dia quente pra “{titulo}”. Uma garrafinha de água faz diferença.')],
  },
  uv: {
    praia: [T('up1', 'Seu {dia} tem praia! O índice UV estará {uvn}. Capriche na proteção solar e não esqueça a água.'), T('up2', 'Praia {aHora} com UV {uvn}: protetor, óculos escuros, chapéu e sombra entre 10h e 16h ☀️')],
    _: [T('ug1', '“{Titulo}” {aHora} ao ar livre com UV {uvn}. Protetor solar antes de sair!'), T('ug2', 'Sol forte em “{titulo}” (UV {uvn}). Protetor e óculos escuros na bolsa.')],
  },
  frio: {
    saude: [T('fs1', 'Você tem {titulo} {aHora}. Vai estar frio ({temp}°) — separe um agasalho antes de sair!')],
    _: [T('fg1', '“{Titulo}” {aHora} com {temp}°. Já deixa o agasalho separado!'), T('fg2', 'Você tem compromisso {aHora} e a temperatura deve cair bastante. Casaco na mão!'), T('fg3', 'Friozinho de {temp}° pra “{titulo}”. Vai de camadas 🧣')],
  },
  vento: { _: [T('vg1', 'Vento forte previsto perto de “{titulo}” {aHora}. Cuidado ao ar livre e com objetos soltos.')] },
  bom: {
    praia: [T('bp1', '{Hoje} tem praia e o tempo promete colaborar! Protetor e água garantidos? 🏖️')],
    festa: [T('bf1', '{Hoje} é dia de comemorar! E o tempo promete colaborar 🎉')],
    _: [T('bg1', 'Seu {oque} está chegando e o dia promete sol! Aproveita, com protetor solar.'), T('bg2', '“{Titulo}” {aHora} com tempo firme. Que delícia!')],
  },
};
const capt = (s) => s.charAt(0).toUpperCase() + s.slice(1);
const hhmm = (ms) => { const d = new Date(ms); return d.getMinutes() ? `${d.getHours()}h${String(d.getMinutes()).padStart(2, '0')}` : `${d.getHours()}h`; };
const DIAS = ['domingo', 'segunda', 'terça', 'quarta', 'quinta', 'sexta', 'sábado'];
function quandoTxt(ms, agora) {
  const a = new Date(agora), d = new Date(ms), dd = Math.round((new Date(d.getFullYear(), d.getMonth(), d.getDate()) - new Date(a.getFullYear(), a.getMonth(), a.getDate())) / 864e5);
  const dia = dd === 0 ? 'hoje' : dd === 1 ? 'amanhã' : DIAS[d.getDay()];
  return { dia, aHora: `${dd === 0 ? 'às' : `${dia} às`} ${hhmm(ms)}`, hoje: dd === 0 ? 'hoje' : dd === 1 ? 'amanhã' : `${DIAS[d.getDay()]}` };
}
export function texto(tpl, { ev, cat, info, agora, uvn }) {
  const ms = ev.ms, q = quandoTxt(ms, agora), longe = ms - agora > 18 * 3600e3 || info.fonte === 'dia';
  const titulo = String(ev.title || OQUE[cat] || 'seu compromisso').trim().slice(0, 40);
  const v = { titulo: titulo.charAt(0).toLowerCase() + titulo.slice(1), Titulo: capt(titulo), aHora: q.aHora, Hoje: capt(q.hoje), hoje: q.hoje, dia: q.dia, oque: OQUE[cat] || 'compromisso',
    chuvaH: info.chuvaMs ? (Math.abs(info.chuvaMs - ms) <= 45 * 60e3 ? 'perto do horário' : `por volta das ${hhmm(info.chuvaMs)}`) : 'no período',
    previsao: longe ? 'a previsão indica' : 'deve ter', Previsao: longe ? 'A previsão indica' : 'Deve ter', temp: Number.isFinite(info.t) ? Math.round(info.t) : '', uvn: uvn || 'alto' };
  return tpl.t.replace(/\{(\w+)\}/g, (_, k) => v[k] ?? '').replace(/\s+([.,!?])/g, '$1').replace(/\s+/g, ' ').trim();
}

/* ---------- 5. o recado certo ---------- */
/**
 * eventos: [{ id, date, time, title, done, cancelado, onde, ficha, tipo, ingresso }]
 * memoria: { vistos: { [chave]: ms }, tpls: [ids recentes], fora: { 'fen:cat': n } } (o que a pessoa dispensou)
 * devolve as sugestões em ordem: [{ chave, ev, cat, fen, nota, texto, tpl }]
 */
export function avalia(eventos, c, { agora = Date.now(), memoria = {}, alertas = [] } = {}) {
  if (!c?.tempo) return [];
  const out = [], vistos = memoria.vistos || {}, tpls = [...(memoria.tpls || [])], fora = memoria.fora || {};
  for (const e of eventos || []) {
    if (!e || e.done || e.cancelado || !e.time || !e.date) continue;
    const ms = new Date(`${e.date}T${e.time}:00`).getTime(); if (!Number.isFinite(ms)) continue;
    const horas = (ms - agora) / 3600e3; if (horas < -0.5 || horas > 72) continue;
    const { k: cat, fora: arLivre } = categoriaDe(e);
    const info = fenomenosNa(c, ms); if (!info) continue;
    if (info.fonte === 'dia' && !arLivre && cat !== 'praia') continue; // longe e sem hora a hora: só para quem fica exposto
    for (const [fen, intens] of Object.entries(info.F)) {
      const n = nota(fen, intens, cat, horas, { alerta: alertas.length > 0, fora: arLivre }) - (fora[`${fen}:${cat}`] || 0) * 25;
      if (n < CORTE) continue;
      const chave = `${e.id}:${e.date}:${fen}`;
      const banco = TPL[fen]?.[cat] || TPL[fen]?._ || []; if (!banco.length) continue;
      const livres = banco.filter((t) => !tpls.includes(t.id)), pool = livres.length ? livres : banco;
      const tpl = pool[(Math.floor(agora / 3600e3) + e.id.length) % pool.length]; tpls.push(tpl.id); // o próximo compromisso fala de outro jeito
      const uvn = fen === 'uv' ? (intens >= 2 ? 'extremo' : 'muito alto') : '';
      out.push({ chave, ev: { ...e, ms }, cat, fen, nota: n - (vistos[chave] ? 12 : 0), texto: texto(tpl, { ev: { ...e, ms }, cat, info, agora, uvn }), tpl: tpl.id, horas });
    }
  }
  // um recado por compromisso (o mais forte) e os mais relevantes primeiro
  const porEv = new Map(); for (const s of out.sort((a, b) => b.nota - a.nota)) if (!porEv.has(s.ev.id + s.ev.date)) porEv.set(s.ev.id + s.ev.date, s);
  return [...porEv.values()].sort((a, b) => b.nota - a.nota || a.ev.ms - b.ev.ms);
}

/** a roupa do mascote no cartão: o tempo de agora + o compromisso do recado (cinema → ingresso na mão) */
export function vestimenta(cen, sug) {
  const k = cen?.k || 'nublado', cat = sug?.cat || '', chuvoso = ['chuva', 'pancadas', 'tempestade'].includes(k);
  const v = { mood: 'feliz', l: 'baixo', r: 'baixo', cab: '', ros: [], mao: { l: '', r: '' }, gestos: ['pisca', 'olhaLados', 'sim'] };
  if (k === 'sol' || k === 'parcial') Object.assign(v, cen.noite ? { mood: 'calmo' } : { ros: ['escuros'], r: 'cima', mao: { l: '', r: 'garrafa' }, gestos: ['pisca', 'riso', 'sim'] });
  if (k === 'calor') Object.assign(v, { mood: 'cansado', ros: ['escuros', 'suor'], l: 'cima', r: 'cima', mao: { l: 'leque', r: 'garrafa' }, gestos: ['pisca', 'boceja'] });
  if (k === 'chuva') Object.assign(v, { mood: cen.intens === 'forte' ? 'surpreso' : 'feliz', l: 'cima', mao: { l: 'guardachuva', r: '' }, gestos: ['olhaLados', 'pisca'] });
  if (k === 'pancadas') Object.assign(v, { mood: 'desconfiado', r: 'cima', mao: { l: '', r: 'guardachuvaF' }, gestos: ['olhaLados', 'pensa', 'pisca'] });
  if (k === 'tempestade') Object.assign(v, { mood: 'surpreso', l: 'cima', mao: { l: 'guardachuvaVento', r: '' }, gestos: ['susto', 'olhaLados'] });
  if (k === 'frio') Object.assign(v, { mood: 'calmo', cab: 'gorro', ros: ['cachecol', 'vapor'], gestos: ['pisca', 'balanca'] });
  if (k === 'neve') Object.assign(v, { mood: 'surpreso', cab: 'gorro', ros: ['cachecol'], r: 'cima', mao: { l: '', r: 'floco' }, gestos: ['pisca', 'riso'] });
  if (k === 'neblina') Object.assign(v, { mood: 'desconfiado', gestos: ['olhaLados', 'pensa'] });
  if (k === 'nublado') Object.assign(v, { mood: 'calmo', gestos: ['pisca', 'olhaLados', 'pensa'] });
  // Chuva prevista na saída não é chuva agora: leva o guarda-chuva fechado junto com o ingresso.
  if (cat === 'cinema' && sug.fen === 'chuva' && !chuvoso && !v.mao.l) Object.assign(v, { l: 'cima', r: 'cima', mao: { l: 'guardachuvaF', r: 'ingresso' } });
  // o compromisso entra na outra mão (sem tirar o que protege do tempo)
  if (cat === 'cinema' && !v.mao.r) Object.assign(v, { r: 'cima', mao: { ...v.mao, r: 'ingresso' } });
  if (cat === 'praia' && !chuvoso) Object.assign(v, { cab: 'palha', ros: ['escuros'], r: 'cima', mao: { l: v.mao.l, r: 'protetor' }, mood: 'feliz' });
  if (cat === 'trabalho' && !v.mao.r && k !== 'calor') Object.assign(v, { r: 'baixo', mao: { ...v.mao, r: 'maleta' } });
  if ((cat === 'treino' || cat === 'treinoFora') && !v.cab) v.cab = 'faixa';
  return v;
}
