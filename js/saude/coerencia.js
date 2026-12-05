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

const DIA = 864e5;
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
export function coerencia({ perfil, registros = [], metodos = [], temporal = [], periodos = [], emergencia = [], metodoCiclo = null }, hoje) {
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

  /* 3) atraso: ciclo natural sem método que explique */
  if (sangra === 'normal' && !m && periodos.length) {
    const ult = periodos[periodos.length - 1], dias = dd(ult.de, hoje);
    if (dias >= 40 && dias <= 120) out.push({ id: 'atraso', nivel: 'atencao', titulo: `Menstruação atrasada (${dias} dias)`,
      texto: `A última menstruação marcada começou em ${fmt(ult.de)}, há ${dias} dias, e você não usa método que explique a falta. Se existe chance de gravidez, um teste de farmácia tira a dúvida. Se for o caso, conte também com o ginecologista.`,
      base: [`Última menstruação: ${fmt(ult.de)}`, 'Sem método hormonal'] });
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

  /* 6) relações de tempo (não é causa) já calculadas pela análise temporal */
  for (const t of temporal) {
    if (!t.aberto) continue;
    if (t.aposMetodo) out.push({ id: `apos-metodo:${t.sintoma}`, nivel: 'info', titulo: `${t.nome} começou depois do método`, texto: `Começou ${t.aposMetodo.txt}. Vale contar isso na consulta.`, base: [`Início do método: ${fmt(t.aposMetodo.desde)}`], pergunta: `${t.nome} pode ter relação com o meu método?` });
    if (t.perto_menstruacao) out.push({ id: `pre-menstrual:${t.sintoma}`, nivel: 'info', titulo: `${t.nome} vem antes da menstruação`, texto: `Apareceu na semana antes da menstruação em ${t.perto_menstruacao} ciclos. É um padrão útil para mostrar ao médico.`, base: [`${t.perto_menstruacao} ciclos com o mesmo padrão`] });
    if (t.marcas.includes('recorrente')) out.push({ id: `recorrente:${t.sintoma}`, nivel: 'atencao', titulo: `${t.nome} está voltando`, texto: `Foram ${t.episodios} episódios. Quando algo volta com frequência, vale investigar com calma em uma consulta.`, base: [`${t.episodios} episódios registrados`], pergunta: `${t.nome} voltou ${t.episodios} vezes. Precisa investigar?` });
  }

  const ORD = { consulta: 3, atencao: 2, info: 1 };
  return out.sort((a, b) => ORD[b.nivel] - ORD[a.nivel]);
}
