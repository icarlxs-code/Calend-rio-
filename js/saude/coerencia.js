/* Lembra Health Intelligence — agente de COERÊNCIA (o "entrosamento" dos dados).
   Cruza o que ela informou em lugares diferentes — método, menstruações do Meu ciclo, pílula do dia seguinte,
   sintomas e respostas — e aponta o que NÃO bate com o esperado para o caso dela. Exemplos:
     · usa pílula contínua (o esperado é não menstruar) e registrou sangramento → escape fora do esperado;
     · a menstruação terminou dia 3 e houve sangramento dia 5 → sangramento entre menstruações;
     · marcou um método e escreveu outro no nome → pede para confirmar;
     · dor no pé da barriga e corrimento diferente juntos → merece consulta, com o sinal que mudaria isso (febre).
   Função pura, roda no aparelho dela e nos testes. NUNCA diagnostica: diz o que é esperado para o método/ciclo,
   o que foge disso e o que levar para a consulta. Cada observação traz a BASE (os dados usados) para ela ver
   de onde veio a conclusão. */
import { metodoDe } from '../ciclo-saude.js';
import { FONTES } from './regras-clinicas.js';

const DIA = 864e5;
const F = (...ids) => ids.map((k) => FONTES[k]).filter(Boolean);
const dd = (a, b) => Math.round((Date.parse(b) - Date.parse(a)) / DIA);
const fmt = (k) => `${Number(k.slice(8))}/${k.slice(5, 7)}`;

export const SANGRAMENTOS = new Set(['escape', 'sangramento-intenso', 'corrimento-sangue', 'sangramento-pos-relacao', 'sangramento-prolongado', 'escape-metodo', 'coagulos']);
const CORRIMENTOS = /^corrimento-(?!clara)/;
const DOR_PELVE = new Set(['dor-pelvica', 'dor-pelvica-subita', 'colica-forte']);
// palavras que denunciam outro método escrito no nome comercial
const PALAVRAS_METODO = [
  ['diu', /\bdiu\b|mirena|kyleena|jaydess/i], ['implante', /implante|implanon/i], ['injecao', /inje[cç][aã]o|depo|provera|mesigyna|cyclofemina/i],
  ['pilula', /p[ií]lula|cartela|comprimido/i], ['anel', /\banel\b|nuvaring/i], ['adesivo', /adesivo|evra/i], ['chip', /\bchip\b|gestrinona/i],
];
const FAMILIA = { cobre: 'diu', siu: 'diu', implante: 'implante', chip: 'chip', 'inj-mensal': 'injecao', 'inj-tri': 'injecao', combinada: 'pilula', continua: 'pilula', minipilula: 'pilula', anel: 'anel', adesivo: 'adesivo' };

/** períodos de menstruação a partir dos dias marcados no Meu ciclo: [{de, ate}] em ordem */
export function periodosDe(dias) {
  const D = [...new Set(dias)].sort(), out = [];
  for (const d of D) { const u = out[out.length - 1]; if (u && dd(u.ate, d) <= 2) u.ate = d; else out.push({ de: d, ate: d }); }
  return out;
}

/**
 * @param {object} x
 *   perfil: resultado de perfilReprodutivo · registros · metodos (todos, inclusive inativos) · temporal (analiseTemporal)
 *   periodos: [{de, ate}] · emergencia: datas da pílula do dia seguinte · metodoCiclo: método marcado no Meu ciclo (id)
 * @returns observações [{ id, nivel:'info'|'atencao'|'consulta', titulo, texto, base:[...], pergunta?, acao? }]
 */
export function coerencia({ perfil, registros = [], metodos = [], temporal = [], periodos = [], emergencia = [], metodoCiclo = null, idade = null }, hoje) {
  const out = [];
  const presentes = registros.filter((r) => r && r.status !== 'sumiu' && r.date && dd(r.date, hoje) >= 0);
  const recentes = (n) => presentes.filter((r) => dd(r.date, hoje) < n);
  const m = perfil?.metodo || null, base = perfil?.metodoBase || null, sangra = perfil?.sangraEsperado || 'normal';
  const nomeMet = base ? base.nome : null;

  /* 1) método marcado de dois jeitos (dois métodos ativos, nome comercial de outro tipo, Meu ciclo diferente) */
  const ativos = metodos.filter((x) => x.ativo !== false && !x.fim && x.metodo && x.metodo !== 'nenhum');
  const tipos = new Set(ativos.map((x) => FAMILIA[x.metodo] || x.metodo));
  const nomeCom = String(m?.nomeComercial || '').trim();
  const escrito = nomeCom ? PALAVRAS_METODO.find(([, re]) => re.test(nomeCom))?.[0] : null;
  const conflitoNome = m && escrito && FAMILIA[m.metodo] && escrito !== FAMILIA[m.metodo];
  const conflitoCiclo = m && metodoCiclo && metodoCiclo !== 'nenhum' && metodoCiclo !== m.metodo && !m.legado;
  if (tipos.size > 1 || conflitoNome || conflitoCiclo) {
    const nomes = [...new Set([...ativos.map((x) => metodoDe(x.metodo).nome), ...(conflitoCiclo ? [metodoDe(metodoCiclo).nome] : [])])];
    out.push({ id: 'metodo-conflito', nivel: 'atencao', titulo: 'Confirme o seu método',
      texto: conflitoNome ? `Você escolheu ${nomeMet} e escreveu “${nomeCom}” no nome. Como cada método tem um sangramento esperado diferente, preciso saber qual você usa hoje para entender o que está acontecendo.`
        : `Encontrei ${nomes.join(' e ')} marcados ao mesmo tempo. Cada um tem um sangramento esperado diferente: confirme qual você usa hoje (ou se usa os dois).`,
      base: [...nomes.map((n) => `Método: ${n}`), ...(conflitoNome ? [`Nome escrito: ${nomeCom}`] : [])], acao: 'metodo' });
  }

  /* 2) sangramento × o que o método/ciclo espera */
  const sangReg = recentes(21).filter((r) => SANGRAMENTOS.has(r.sintoma)).map((r) => ({ date: r.date, nome: r.sintoma }));
  const menstruRec = periodos.filter((p) => dd(p.ate, hoje) < 21 && dd(p.ate, hoje) >= 0);
  const pilulaEmerg = emergencia.filter((d) => dd(d, hoje) >= 0 && dd(d, hoje) <= 28).sort().pop() || null;
  const datasSangue = [...new Set([...sangReg.map((x) => x.date), ...menstruRec.map((p) => p.de)])].sort();
  if (datasSangue.length && (sangra === 'pode-parar' || sangra === 'nao') && base) {
    const prim = datasSangue[0], ult = datasSangue[datasSangue.length - 1];
    const esq = (m?.esquecimentos || []).filter((d) => dd(d, hoje) >= 0 && dd(d, hoje) <= 30).length;
    const vezes = periodos.filter((p) => dd(p.de, hoje) <= 90).length + new Set(presentes.filter((r) => SANGRAMENTOS.has(r.sintoma) && dd(r.date, hoje) <= 90).map((r) => r.date.slice(0, 7))).size;
    const recorrente = vezes >= 3;
    const esperadoTxt = sangra === 'nao' ? 'não há sangramento esperado' : m?.metodo === 'continua' ? 'o esperado é não menstruar' : 'o sangramento costuma diminuir ou parar, e escapes podem acontecer';
    out.push({ id: 'sangramento-x-metodo', nivel: sangra === 'nao' || recorrente || pilulaEmerg === null && esq === 0 && datasSangue.length > 2 ? 'consulta' : 'atencao',
      titulo: sangra === 'nao' ? 'Sangramento que não era esperado' : 'Sangramento fora do esperado para o seu método',
      texto: `Com ${nomeMet.toLowerCase()}, ${esperadoTxt}. Você registrou sangramento ${prim === ult ? `em ${fmt(prim)}` : `entre ${fmt(prim)} e ${fmt(ult)}`}.${esq ? ` Você também marcou ${esq} esquecimento${esq > 1 ? 's' : ''} nos últimos 30 dias — esquecer comprimidos é uma causa comum de escape.` : ''}${pilulaEmerg ? ` Houve pílula do dia seguinte em ${fmt(pilulaEmerg)}, que também pode mudar o sangramento.` : ''} ${recorrente ? 'Como já aconteceu outras vezes, vale mostrar ao ginecologista.' : 'Continue registrando: se repetir ou durar mais de uma semana, mostre ao ginecologista.'}`,
      base: [`Método: ${nomeMet}`, ...sangReg.slice(-3).map((x) => `Registro de ${fmt(x.date)}`), ...menstruRec.slice(-2).map((p) => `Menstruação marcada em ${fmt(p.de)}`), ...(esq ? [`${esq} esquecimento(s)`] : [])],
      pergunta: `O sangramento que tenho com ${nomeMet.toLowerCase()} é esperado no meu caso?` });
  } else if (sangra !== 'pode-parar' && sangra !== 'nao' && periodos.length) {
    // ciclo natural / pausa: sangramento poucos dias depois de a menstruação terminar
    for (const s of [...new Set(sangReg.map((x) => x.date))].sort().reverse()) {
      const ant = periodos.filter((p) => p.ate < s && !(p.de <= s && s <= p.ate)).pop();
      if (!ant) continue;
      const gap = dd(ant.ate, s);
      if (gap >= 2 && gap <= 14) {
        out.push({ id: 'sangramento-entre', nivel: 'consulta', titulo: 'Sangramento entre menstruações',
          texto: `Sua última menstruação terminou em ${fmt(ant.ate)} e houve sangramento em ${fmt(s)}, ${gap} dias depois — antes do esperado para o próximo ciclo.${pilulaEmerg ? ` Houve pílula do dia seguinte em ${fmt(pilulaEmerg)}, que costuma causar sangramento fora de hora.` : ''} Sangramento entre menstruações deve ser mostrado ao ginecologista, principalmente se repetir.`,
          base: [`Menstruação de ${fmt(ant.de)} a ${fmt(ant.ate)}`, `Sangramento em ${fmt(s)}`], pergunta: 'Tive sangramento poucos dias depois de a menstruação acabar. O que pode ser?' });
        break;
      }
    }
    // ciclo curto: nova menstruação com menos de 21 dias da anterior
    const ult = periodos[periodos.length - 1], pen = periodos[periodos.length - 2];
    if (ult && pen && dd(ult.de, hoje) <= 30) {
      const ciclo = dd(pen.de, ult.de);
      if (ciclo < 21) out.push({ id: 'ciclo-curto', nivel: 'atencao', titulo: 'Ciclo mais curto que o comum',
        texto: `A menstruação de ${fmt(ult.de)} veio ${ciclo} dias depois da anterior (${fmt(pen.de)}). Ciclos entre 21 e 35 dias são os mais comuns. Se acontecer de novo, mostre ao ginecologista.`,
        base: [`Menstruação em ${fmt(pen.de)}`, `Menstruação em ${fmt(ult.de)}`], pergunta: 'Meus ciclos estão ficando curtos. Preciso investigar?' });
    }
  }

  /* 3) atraso e ausência de menstruação: ciclo natural sem método que explique (ASRM/MedlinePlus: 3 meses sem
        menstruar depois de ciclos regulares, ou 6 meses depois de ciclos irregulares, merece avaliação) */
  const inicios = periodos.map((p) => p.de), gaps = inicios.slice(1).map((d, i) => dd(inicios[i], d)).slice(-6);
  const irregular = gaps.length >= 2 && Math.max(...gaps) - Math.min(...gaps) > 9;
  if (sangra === 'normal' && !m && periodos.length && perfil?.situacao !== 'gravidez') {
    const ult = periodos[periodos.length - 1], dias = dd(ult.de, hoje), limite = irregular ? 180 : 90;
    const esqueceu = 'Se você menstruou e não marcou, marque no Meu ciclo para a conta ficar certa.';
    if (dias >= limite && dias <= 400) out.push({ id: 'amenorreia', nivel: 'consulta', titulo: `Sem menstruar há ${Math.floor(dias / 30)} meses`,
      texto: `A última menstruação marcada começou em ${fmt(ult.de)}, há ${dias} dias. Ficar ${irregular ? '6 meses ou mais sem menstruar, mesmo com ciclos que já eram irregulares,' : '3 meses ou mais sem menstruar depois de ciclos regulares'} merece avaliação — e o primeiro passo é um teste de gravidez. ${esqueceu}`,
      base: [`Última menstruação: ${fmt(ult.de)}`, irregular ? 'Ciclos anteriores irregulares' : 'Ciclos anteriores regulares', 'Sem método hormonal'], pergunta: 'Estou sem menstruar há meses e o teste deu negativo. O que pode ser?',
      possibilidades: ['Gravidez (faça um teste de farmácia)', ...(idade && idade < 40 ? ['Insuficiência ovariana precoce (ciclos parando antes dos 40)'] : []), 'Síndrome dos ovários policísticos (SOP)', 'Alteração da tireoide ou da prolactina', 'Estresse, perda de peso ou exercício intenso', 'Aderências no útero, se houve curetagem ou cirurgia'], fontes: F('asrm-amenorreia', 'medline-amenorreia') });
    else if (dias >= 40 && dias < limite) out.push({ id: 'atraso', nivel: 'atencao', titulo: `Menstruação atrasada (${dias} dias)`,
      texto: `A última menstruação marcada começou em ${fmt(ult.de)}, há ${dias} dias, e você não usa método que explique a falta. Se existe chance de gravidez, um teste de farmácia tira a dúvida. Se for o caso, conte também com o ginecologista. ${esqueceu}`,
      base: [`Última menstruação: ${fmt(ult.de)}`, 'Sem método hormonal'] });
    // ciclos muito espaçados (acima de 35 dias) se repetindo
    const longos = gaps.slice(-3).filter((g) => g > 35 && g < 200);
    if (longos.length >= 2) out.push({ id: 'ciclos-espacados', nivel: 'consulta', titulo: 'Ciclos muito espaçados',
      texto: `Seus últimos ciclos tiveram ${gaps.slice(-3).join(', ')} dias. Ciclos acima de 35 dias se repetindo merecem avaliação, inclusive para entender se você está ovulando.`,
      base: gaps.slice(-3).map((g, i) => `Ciclo de ${g} dias (até ${fmt(inicios[inicios.length - 3 + i] || inicios[inicios.length - 1])})`), pergunta: 'Meus ciclos passam de 35 dias. Preciso investigar SOP ou tireoide?',
      possibilidades: ['Síndrome dos ovários policísticos (SOP)', 'Alteração da tireoide ou da prolactina', 'Estresse, perda de peso ou exercício intenso', ...(idade && idade >= 40 ? ['Começo da perimenopausa'] : [])], fontes: F('medline-sop', 'asrm-amenorreia') });
  }

  /* 4) dor no pé da barriga + corrimento diferente juntos (o sinal que mudaria o nível: febre) */
  const ativosHoje = new Set(recentes(4).map((r) => r.sintoma));
  const dor = [...ativosHoje].find((s) => DOR_PELVE.has(s)), corr = [...ativosHoje].find((s) => CORRIMENTOS.test(s) && s !== 'corrimento-clara');
  if (dor && corr) out.push({ id: 'dor-e-corrimento', nivel: 'consulta', titulo: 'Dor e corrimento ao mesmo tempo',
    texto: 'Dor no pé da barriga junto com corrimento diferente do seu normal merece consulta nos próximos dias — o exame é que diz a causa. Se aparecer febre, calafrio ou a dor ficar muito forte, procure atendimento no mesmo dia.',
    base: ['Dor no pé da barriga', 'Corrimento diferente'], pergunta: 'Estou com dor no pé da barriga e corrimento diferente ao mesmo tempo. Preciso de exame?' });

  /* 5) dor forte (≥ 8) — evolução: o que observar */
  const forte = recentes(1).filter((r) => typeof r.intensidade === 'number' && r.intensidade >= 8 && /dor|colica/.test(r.sintoma)).sort((a, b) => b.intensidade - a.intensidade)[0];
  if (forte) out.push({ id: 'dor-forte', nivel: 'atencao', titulo: `Dor forte hoje (${forte.intensidade}/10)`,
    texto: 'Vou acompanhar essa dor com você. Se ela não aliviar com o que você costuma usar, durar mais de um dia ou vier com febre, tontura ou sangramento forte, procure atendimento.',
    base: [`Intensidade ${forte.intensidade} de 10 hoje`] });

  /* 7) padrões que só aparecem com o tempo — o que ela foi anotando, cruzado com o ciclo e a idade
        (Compêndio ginecológico avançado e Guia amplo de doenças ginecológicas; fontes oficiais em cada item) */
  const cobertos = new Set();
  for (const o of padroes({ perfil, presentes, temporal, periodos, idade, irregular, gaps, sangra, m }, hoje)) { out.push(o); (o.sintomas || []).forEach((s) => cobertos.add(s)); }

  /* 6) relações de tempo (não é causa) já calculadas pela análise temporal */
  for (const t of temporal) {
    if (!t.aberto) continue;
    if (t.aposMetodo) out.push({ id: `apos-metodo:${t.sintoma}`, nivel: 'info', titulo: `${t.nome} começou depois do método`, texto: `Começou ${t.aposMetodo.txt}. Vale contar isso na consulta.`, base: [`Início do método: ${fmt(t.aposMetodo.desde)}`], pergunta: `${t.nome} pode ter relação com o meu método?` });
    if (t.perto_menstruacao && !cobertos.has(t.sintoma)) out.push({ id: `pre-menstrual:${t.sintoma}`, nivel: 'info', titulo: `${t.nome} vem antes da menstruação`, texto: `Apareceu na semana antes da menstruação em ${t.perto_menstruacao} ciclos. É um padrão útil para mostrar ao médico — e me ajuda a te avisar antes da próxima vez.`, base: [`${t.perto_menstruacao} ciclos com o mesmo padrão`] });
    if (t.marcas.includes('recorrente') && !cobertos.has(t.sintoma)) out.push({ id: `recorrente:${t.sintoma}`, nivel: 'atencao', titulo: `${t.nome} está voltando`, texto: `Foram ${t.episodios} episódios. Quando algo volta com frequência, vale investigar com calma em uma consulta.`, base: [`${t.episodios} episódios registrados`], pergunta: `${t.nome} voltou ${t.episodios} vezes. Precisa investigar?` });
  }

  const ORD = { consulta: 3, atencao: 2, info: 1 };
  return out.sort((a, b) => ORD[b.nivel] - ORD[a.nivel]);
}

/* ---------- padrões de evolução (cada um diz em que dados se baseou e o que o profissional costuma investigar,
   do mais grave ao mais comum; nunca é diagnóstico) ---------- */
const HUMOR = ['tristeza', 'irritabilidade', 'ansiedade', 'mudanca-humor', 'choro-facil', 'sem-prazer', 'tpm'];
const DOR_MENSTRUAL = ['colica', 'colica-forte', 'dor-pelvica'];
const nomeDe = (temporal, s) => temporal.find((t) => t.sintoma === s)?.nome || s;
function padroes({ perfil, presentes, temporal, periodos, idade, irregular, gaps, sangra, m }, hoje) {
  const out = [], T = new Map(temporal.map((t) => [t.sintoma, t]));
  const ult = (s, n) => (T.get(s)?.janelas?.[n] || 0);
  const lista = (L) => (L.length > 1 ? `${L.slice(0, -1).join(', ')} e ${L[L.length - 1]}` : L[0] || '');

  /* candidíase de repetição: 3 ou mais episódios em 12 meses (CDC 2021) */
  const cand = Math.max(T.get('corrimento-branco-grumoso')?.ep365 || 0, 0);
  if (cand >= 3) out.push({ id: 'corrimento-volta', nivel: 'consulta', sintomas: ['corrimento-branco-grumoso', 'coceira-intima'], titulo: 'Corrimento com coceira que sempre volta',
    texto: `O corrimento branco em grumos voltou ${cand} vezes nos últimos 12 meses. Quando isso se repete 3 ou mais vezes no ano, o ginecologista costuma confirmar a causa com exame e investigar o que faz voltar — em vez de só repetir a pomada.`,
    base: [`${cand} episódios em 12 meses`], pergunta: 'Esse corrimento com coceira volta toda hora. Dá para confirmar a causa e evitar que volte?',
    possibilidades: ['Candidíase de repetição (às vezes por um tipo de fungo menos comum)', 'Diabetes ou açúcar alto no sangue', 'Vaginose bacteriana confundida com fungo', 'Alergia ou irritação de contato'], fontes: F('cdc-candidiase') });

  /* infecção urinária de repetição: 2 em 6 meses ou 3 em 12 meses */
  const uri = T.get('dor-urinar');
  if (uri && (uri.ep180 >= 2 || uri.ep365 >= 3)) out.push({ id: 'urina-volta', nivel: 'consulta', sintomas: ['dor-urinar'], titulo: 'Ardência ao urinar que se repete',
    texto: `A ardência ao urinar apareceu ${uri.ep365} vez${uri.ep365 > 1 ? 'es' : ''} no último ano (${uri.ep180} nos últimos 6 meses). Duas vezes em 6 meses, ou três em um ano, pedem investigação e um plano de prevenção — não só tratar cada crise.`,
    base: [`${uri.ep180} episódio(s) em 6 meses`, `${uri.ep365} episódio(s) em 12 meses`], pergunta: 'Tenho infecção urinária de repetição. O que investigar e como prevenir?',
    possibilidades: ['Infecção urinária de repetição', 'Infecção sexualmente transmissível que arde ao urinar', 'Bexiga dolorosa (cistite intersticial)', 'Ressecamento da menopausa'], fontes: F('nhs-uti', 'niddk-cistite') });

  /* TPM intensa / TDPM: o diário de 2 ciclos é justamente o que se usa para avaliar */
  const hm = temporal.filter((t) => HUMOR.includes(t.sintoma) && t.perto_menstruacao >= 2);
  if (hm.length) {
    const ids = new Set(hm.map((t) => t.sintoma));
    const pesa = presentes.some((r) => ids.has(r.sintoma) && ((r.intensidade ?? 0) >= 7 || r.respostas?.atrapalha === 'sim'));
    out.push({ id: 'humor-ciclo', nivel: pesa ? 'consulta' : 'atencao', sintomas: [...ids], titulo: 'Seu humor muda antes da menstruação',
      texto: `${lista(hm.map((t) => t.nome.toLowerCase()))[0].toUpperCase()}${lista(hm.map((t) => t.nome.toLowerCase())).slice(1)} ${hm.length > 1 ? 'apareceram' : 'apareceu'} na semana antes da menstruação em ${Math.max(...hm.map((t) => t.perto_menstruacao))} ciclos. Esse registro de 2 ciclos é exatamente o que o profissional usa para avaliar TPM intensa.${pesa ? ' Como você marcou que está forte ou atrapalha, vale levar à consulta: existe tratamento.' : ' Se começar a atrapalhar trabalho, estudo ou relações, existe tratamento.'}`,
      base: hm.map((t) => `${t.nome}: ${t.perto_menstruacao} ciclos`), pergunta: 'Meu humor piora muito antes da menstruação. Pode ser TPM intensa (TDPM)?',
      possibilidades: ['TPM intensa / transtorno disfórico pré-menstrual (TDPM)', 'Depressão ou ansiedade que piora perto da menstruação', 'Alteração da tireoide'], fontes: F('nhs-tpm') });
  }

  /* cólica piorando a cada ciclo: a maior intensidade de cada menstruação, nas 3 últimas */
  const porCiclo = periodos.slice(-4).map((p) => {
    const v = presentes.filter((r) => DOR_MENSTRUAL.includes(r.sintoma) && typeof r.intensidade === 'number' && dd(p.de, r.date) >= -3 && dd(r.date, p.ate) >= -2).map((r) => r.intensidade);
    return { de: p.de, v: v.length ? Math.max(...v) : null };
  }).filter((x) => x.v != null).slice(-3);
  if (porCiclo.length === 3 && porCiclo[0].v < porCiclo[1].v && porCiclo[1].v < porCiclo[2].v && porCiclo[2].v >= 6)
    out.push({ id: 'colica-piorando', nivel: 'consulta', sintomas: ['colica', 'colica-forte'], titulo: 'A cólica está mais forte a cada ciclo',
      texto: `Nas últimas três menstruações a cólica foi ${porCiclo.map((x) => x.v).join(', ')} de 10. Cólica que piora mês a mês é um dos sinais que os protocolos pedem para investigar — o seu histórico mostra isso com datas.`,
      base: porCiclo.map((x) => `Menstruação de ${fmt(x.de)}: ${x.v}/10`), pergunta: 'Minha cólica piora a cada mês. Pode ser endometriose ou adenomiose?',
      possibilidades: ['Endometriose', 'Adenomiose', 'Miomas', 'Infecção pélvica antiga'], fontes: F('acog-dismenorreia', 'ms-endometriose', 'nice-ng73') });

  /* cólica forte junto com dor na relação, para evacuar ou para urinar (conjunto que se investiga para endometriose) */
  const colicaForte = ult('colica-forte', 'd90') > 0 || presentes.some((r) => DOR_MENSTRUAL.includes(r.sintoma) && (r.intensidade ?? 0) >= 7 && dd(r.date, hoje) <= 90);
  const outras = ['dor-relacao', 'dor-evacuar', 'dor-urinar'].filter((s) => ult(s, 'd90') > 0);
  if (colicaForte && outras.length) out.push({ id: 'dor-ciclica', nivel: 'consulta', sintomas: [], titulo: 'Cólica forte junto com outras dores',
    texto: `Nos últimos 3 meses você registrou cólica forte e também ${lista(outras.map((s) => nomeDe(temporal, s).toLowerCase()))}. Essa combinação, principalmente na época da menstruação, é o conjunto de sinais que os protocolos pedem para investigar. A endometriose costuma levar anos até ser diagnosticada — o seu histórico ajuda a encurtar esse caminho.`,
    base: ['Cólica forte nos últimos 3 meses', ...outras.map((s) => `${nomeDe(temporal, s)} nos últimos 3 meses`)], pergunta: 'Tenho cólica forte e dor na relação/para evacuar. Precisa investigar endometriose?',
    possibilidades: ['Endometriose', 'Adenomiose', 'Infecção pélvica crônica', 'Bexiga dolorosa ou intestino irritável'], fontes: F('ms-endometriose', 'nice-ng73', 'acog-endometriose') });

  /* barriga estufada ou saciedade rápida persistindo 3 semanas ou mais (NCI) */
  for (const s of ['estufamento', 'saciedade-precoce']) {
    const t = T.get(s);
    if (t && t.aberto && t.persisteDias >= 21 && t.janelas.d30 >= 4) {
      out.push({ id: 'distensao-persistente', nivel: 'consulta', sintomas: [s], titulo: `${t.nome} há ${Math.floor(t.persisteDias / 7)} semanas`,
        texto: `Você vem registrando ${t.nome.toLowerCase()} desde ${fmt(t.persisteDesde)}. Barriga estufada, saciedade rápida, dor na barriga ou vontade de urinar toda hora durando 3 semanas ou mais merecem avaliação. Na maioria das vezes a causa é digestiva, mas é o exame que confirma.`,
        base: [`${t.nome} desde ${fmt(t.persisteDesde)}`, `${t.janelas.d30} dias registrados no último mês`], pergunta: 'Estou com a barriga estufada há semanas. Preciso de exame dos ovários?',
        possibilidades: ['Alteração no ovário (cisto ou, mais raramente, tumor — é por isso que não se espera)', 'Causas digestivas (intestino irritável, intolerâncias, intestino preso)', 'Miomas grandes'], fontes: F('nci-ovario') });
      break;
    }
  }

  /* fluxo forte + manchas roxas ou sangramento pelo nariz (coagulação) */
  const fluxo = (T.get('sangramento-intenso')?.ep365 || 0) + (T.get('coagulos')?.ep365 || 0);
  const roxo = ['hematomas-faceis', 'sangramento-nariz'].filter((s) => (T.get(s)?.janelas.total || 0) > 0);
  if (fluxo && roxo.length) out.push({ id: 'fluxo-coagulacao', nivel: 'consulta', sintomas: ['hematomas-faceis', 'sangramento-nariz'], titulo: 'Fluxo forte e sangramentos fáceis',
    texto: `Você registrou fluxo forte e também ${lista(roxo.map((s) => nomeDe(temporal, s).toLowerCase()))}. Fluxo intenso junto com manchas roxas fáceis ou sangramento pelo nariz é um padrão que os protocolos pedem para investigar — principalmente se o fluxo é forte desde a primeira menstruação.`,
    base: ['Fluxo forte ou coágulos no último ano', ...roxo.map((s) => nomeDe(temporal, s))], pergunta: 'Tenho fluxo forte e fico roxa fácil. Preciso investigar a coagulação?',
    possibilidades: ['Distúrbio de coagulação (como a doença de von Willebrand)', 'Anemia por perda de sangue', 'Efeito de remédios que afinam o sangue'], fontes: F('acog-coagulacao', 'nice-ng88') });

  /* fluxo forte que se repete + cansaço, palidez, tontura ou falta de ar (anemia) */
  const longas = periodos.slice(-3).filter((p) => dd(p.de, p.ate) + 1 >= 8);
  const forteRep = (T.get('sangramento-intenso')?.ep180 || 0) >= 2 || longas.length >= 2;
  const cansa = ['cansaco', 'palidez', 'tontura', 'falta-ar', 'fraqueza'].filter((s) => ult(s, 'd30') > 0);
  if (forteRep && cansa.length) out.push({ id: 'fluxo-cansaco', nivel: 'consulta', sintomas: [], titulo: 'Fluxo forte e cansaço',
    texto: `O fluxo forte está se repetindo e você registrou ${lista(cansa.map((s) => nomeDe(temporal, s).toLowerCase()))} no último mês. Perder muito sangue todo mês pode baixar o ferro; o médico avalia a causa do fluxo e se há anemia.`,
    base: [...(longas.length >= 2 ? longas.map((p) => `Menstruação de ${fmt(p.de)}: ${dd(p.de, p.ate) + 1} dias`) : ['Sangramento forte em mais de um ciclo']), ...cansa.map((s) => nomeDe(temporal, s))], pergunta: 'Meu fluxo é forte e ando cansada. Pode ser anemia?',
    possibilidades: ['Anemia por falta de ferro', 'Miomas ou pólipos', 'Alteração hormonal (ciclos sem ovulação)', 'Distúrbio de coagulação'], fontes: F('nice-ng88', 'acog-aub') });
  else if (sangra === 'normal' && longas.length >= 2) out.push({ id: 'menstruacao-longa', nivel: 'consulta', sintomas: [], titulo: 'Menstruação durando mais de 7 dias',
    texto: `${longas.length} das suas últimas menstruações duraram mais de 7 dias. Quando isso se repete, vale avaliar.`,
    base: longas.map((p) => `Menstruação de ${fmt(p.de)}: ${dd(p.de, p.ate) + 1} dias`), pergunta: 'Minha menstruação está durando mais de 7 dias. O que pode ser?',
    possibilidades: ['Miomas ou pólipos', 'Alteração hormonal', 'Adenomiose', 'Distúrbio de coagulação', ...(m?.metodo === 'cobre' ? ['Efeito do DIU de cobre'] : [])], fontes: F('acog-aub', 'nice-ng88') });

  /* menopausa antes dos 45 / ciclos parando antes dos 40 */
  if (idade && idade < 45 && (perfil?.situacao === 'menopausa' || perfil?.situacao === 'perimenopausa'))
    out.push({ id: 'menopausa-cedo', nivel: 'consulta', sintomas: [], titulo: idade < 40 ? 'Ciclos parando antes dos 40' : 'Menopausa antes dos 45',
      texto: idade < 40 ? 'Os ciclos parando antes dos 40 anos merecem avaliação: existem causas que se tratam e cuidados para proteger ossos e coração.' : 'Menopausa antes dos 45 anos merece conversa com o ginecologista sobre a causa e sobre como proteger ossos e coração.',
      base: [`Idade: ${idade} anos`, `Fase: ${perfil.situacaoTxt}`], pergunta: 'Entrei na menopausa cedo. Preciso de algum cuidado a mais?',
      possibilidades: ['Insuficiência ovariana prematura', 'Alteração da tireoide ou da prolactina', 'Efeito de quimioterapia, radioterapia ou cirurgia'], fontes: F('medline-iop') });

  /* tentando engravidar: quando a avaliação é indicada (ASRM) */
  if (perfil?.situacao === 'tentando' && perfil.tentandoDesde) {
    const meses = Math.floor(dd(perfil.tentandoDesde, hoje) / 30.44), lim = idade >= 40 ? 0 : idade >= 35 ? 6 : 12;
    const irr = irregular || gaps.slice(-3).some((g) => g > 35);
    if (meses >= lim || (irr && meses >= 3)) out.push({ id: 'fertilidade', nivel: 'consulta', sintomas: [], titulo: 'Hora de avaliar a fertilidade',
      texto: `${meses ? `Vocês tentam há ${meses} ${meses === 1 ? 'mês' : 'meses'}. ` : ''}${idade >= 40 ? 'Acima dos 40, a avaliação pode começar logo, sem esperar.' : idade >= 35 ? 'A partir dos 35 anos, a avaliação é indicada depois de 6 meses de tentativas.' : idade ? 'Antes dos 35, a avaliação é indicada depois de 12 meses de tentativas.' : 'A avaliação é indicada depois de 12 meses de tentativas (ou 6 meses a partir dos 35 anos).'}${irr ? ' Ciclos irregulares ou muito espaçados podem antecipar essa conversa.' : ''} É um passo normal, não quer dizer que haja problema.`,
      base: [`Tentando desde ${fmt(perfil.tentandoDesde)}`, ...(idade ? [`Idade: ${idade} anos`] : []), ...(irr ? ['Ciclos irregulares'] : [])], pergunta: 'Estamos tentando engravidar. Que avaliação vocês recomendam para nós dois?',
      possibilidades: ['Ovulação (ciclos irregulares pedem atenção)', 'Trompas e útero', 'Reserva dos ovários', 'O sêmen da parceria — metade da investigação'], fontes: F('asrm-infertilidade') });
  }

  /* ferida que não cicatriza em 2 semanas, coceira íntima que não passa, secura e perda de xixi persistentes */
  for (const s of ['ferida-intima', 'verruga-intima']) {
    const t = T.get(s);
    if (t && t.aberto && t.persisteDias >= 14) { out.push({ id: 'ferida-nao-cicatriza', nivel: 'consulta', sintomas: [s], titulo: 'Ferida íntima que não cicatriza',
      texto: `${t.nome} registrada desde ${fmt(t.persisteDesde)}, há mais de 2 semanas. Ferida, caroço ou verruga na vulva que não melhora precisa ser examinada.`,
      base: [`${t.nome} desde ${fmt(t.persisteDesde)}`], pergunta: 'Tenho uma ferida íntima que não fecha há semanas. Precisa de biópsia?',
      possibilidades: ['Infecção que precisa de exame (herpes, sífilis, HPV)', 'Líquen ou outra doença da pele da vulva', 'Alteração das células da vulva (rara — é por isso que ferida que não fecha é examinada)'], fontes: F('acog-vulva', 'nhs-cancer-vulva') }); break; }
  }
  const coc = T.get('coceira-intima');
  if (coc && ((coc.aberto && coc.persisteDias >= 42) || coc.ep365 >= 4)) out.push({ id: 'coceira-persistente', nivel: 'consulta', sintomas: ['coceira-intima'], titulo: 'Coceira íntima que não passa',
    texto: coc.aberto && coc.persisteDias >= 42 ? `A coceira íntima vem sendo registrada desde ${fmt(coc.persisteDesde)}, há mais de 6 semanas.` : `A coceira íntima voltou ${coc.ep365} vezes no último ano.`,
    base: [coc.aberto && coc.persisteDias >= 42 ? `Desde ${fmt(coc.persisteDesde)}` : `${coc.ep365} episódios em 12 meses`], pergunta: 'Tenho coceira íntima que não passa com pomada. Pode ser outra coisa além de fungo?',
    possibilidades: ['Líquen escleroso ou outra dermatose da vulva', 'Candidíase de repetição', 'Alergia ou irritação de contato', 'Alteração das células da vulva (rara)'], fontes: F('acog-vulva', 'cdc-candidiase') });
  const sec = ['secura-vaginal', 'secura-menopausa'].map((s) => T.get(s)).find((t) => t && ((t.aberto && t.persisteDias >= 30) || t.ep365 >= 3));
  if (sec) out.push({ id: 'secura-persistente', nivel: 'consulta', sintomas: ['secura-vaginal', 'secura-menopausa'], titulo: 'Secura íntima que não passa',
    texto: 'Secura íntima que dura semanas ou volta sempre tem tratamento — não é algo para aguentar, inclusive na menopausa.',
    base: [sec.aberto ? `${sec.nome} desde ${fmt(sec.persisteDesde)}` : `${sec.ep365} episódios em 12 meses`], pergunta: 'A secura íntima não passa. Quais tratamentos existem para o meu caso?',
    possibilidades: ['Queda de estrogênio (menopausa, amamentação, alguns anticoncepcionais)', 'Efeito de remédios (antialérgicos, antidepressivos)', 'Dermatose da vulva'], fontes: F('acog-vulva') });
  const xixi = T.get('escape-urina');
  if (xixi && ((xixi.aberto && xixi.persisteDias >= 14) || xixi.ep365 >= 2)) out.push({ id: 'perda-urina', nivel: 'consulta', sintomas: ['escape-urina'], titulo: 'Perda de xixi que continua',
    texto: 'Perder xixi ao tossir, espirrar ou fazer esforço é comum, mas não é normal: fisioterapia pélvica resolve boa parte dos casos.',
    base: [xixi.aberto && xixi.persisteDias >= 14 ? `Desde ${fmt(xixi.persisteDesde)}` : `${xixi.ep365} episódios em 12 meses`], pergunta: 'Estou perdendo xixi. Fisioterapia pélvica serve para mim?',
    possibilidades: ['Incontinência de esforço (assoalho pélvico enfraquecido)', 'Bexiga hiperativa', 'Infecção urinária', 'Prolapso'], fontes: F('acog-incontinencia') });
  return out;
}
