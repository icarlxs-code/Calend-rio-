/* Saúde do ciclo, sem tela (para dar para testar):
   1) MÉTODOS: quem usa DIU, implante, injeção, pílula contínua… pode não menstruar, e isso é esperado.
      O app se adapta: não cobra "atraso", troca os avisos de menstruação pelos do método (pílula, injeção,
      troca do anel, validade do implante/DIU) e continua acompanhando os sintomas.
   2) FUNIL DE SINTOMAS: cada dia anotado entra num funil de possibilidades. O que combina sobe; quando um
      sinal central some (ou a pessoa responde "não tive"), a possibilidade é descartada. NUNCA é diagnóstico:
      serve para ela chegar na consulta sabendo o que contar, e para avisar quando é caso de ir já.
   Fontes de referência (resumidas em linguagem simples): FEBRASGO (contracepção de longa ação, 2023),
   Protocolo de IST do Ministério da Saúde (corrimento vaginal, 2020/2022), Manual MSD (dor pélvica, DIP). */

const dd = (a, b) => Math.round((Date.parse(b) - Date.parse(a)) / 864e5);
const mais = (d, n) => new Date(Date.parse(d) + n * 864e5).toISOString().slice(0, 10);

/* ---------- métodos ----------
   sangra: 'normal' (ciclo natural) · 'pausa' (sangra na pausa da cartela/anel/adesivo) · 'pode-parar' (é comum
   parar de menstruar ou ter escapes) · 'nao' (não menstrua: gestante, menopausa…) */
export const METODOS = [
  { id: 'nenhum', nome: 'Nenhum / camisinha', grupo: 'Sem hormônio', sangra: 'normal', txt: 'Seu ciclo é natural: as previsões valem como estimativa.' },
  { id: 'cobre', nome: 'DIU de cobre', grupo: 'Sem hormônio', sangra: 'normal', anos: 10, txt: 'Não tem hormônio: você continua menstruando. Nos primeiros meses o fluxo e a cólica podem aumentar.' },
  { id: 'hormonal-sem', nome: 'Uso anticoncepcional e não menstruo', grupo: 'Anticoncepcional', sangra: 'pode-parar', txt: 'Com anticoncepcional, é comum não menstruar ou ter só escapes pequenos: o Lembra não conta isso como atraso. Se souber qual é o seu, escolha abaixo para ter os lembretes certos.' },
  { id: 'combinada', nome: 'Pílula com pausa', grupo: 'Pílula', sangra: 'pausa', diario: true, cartela: true, txt: 'A menstruação vem na pausa entre as cartelas (é o "sangramento de pausa").' },
  { id: 'continua', nome: 'Pílula contínua (sem pausa)', grupo: 'Pílula', sangra: 'pode-parar', diario: true, txt: 'Sem pausa, é comum não menstruar. Escapes pequenos podem aparecer, principalmente no começo.' },
  { id: 'minipilula', nome: 'Minipílula / só progesterona', grupo: 'Pílula', sangra: 'pode-parar', diario: true, txt: 'O sangramento fica imprevisível: pode parar, vir pouco ou em escapes. Tomar no mesmo horário é importante.' },
  { id: 'inj-mensal', nome: 'Injeção mensal', grupo: 'Injeção', sangra: 'normal', dias: 30, txt: 'Costuma vir um sangramento por mês. A próxima dose é a cada 30 dias (confirme a janela com seu médico).' },
  { id: 'inj-tri', nome: 'Injeção trimestral', grupo: 'Injeção', sangra: 'pode-parar', dias: 90, txt: 'Muitas mulheres param de menstruar depois de algumas doses: é esperado. A dose é a cada 3 meses.' },
  { id: 'implante', nome: 'Implante no braço', grupo: 'Longa duração', sangra: 'pode-parar', anos: 3, txt: 'O mais comum é sangrar pouco ou de vez em quando; algumas param. Vale por 3 anos (confirme com seu médico).' },
  { id: 'chip', nome: 'Chip hormonal (ex.: "chip da beleza")', grupo: 'Longa duração', sangra: 'pode-parar', validade: true, txt: 'Esses implantes hormonais costumam parar a menstruação. Atenção: nem todo "chip" é anticoncepcional — confirme com seu médico se ele protege contra gravidez.' },
  { id: 'siu', nome: 'DIU hormonal', grupo: 'Longa duração', sangra: 'pode-parar', anos: 5, txt: 'O fluxo diminui bastante e muitas param de menstruar: é esperado. A validade varia de 3 a 8 anos conforme o modelo.' },
  { id: 'anel', nome: 'Anel vaginal', grupo: 'Outros', sangra: 'pausa', ciclo: [21, 7], txt: '3 semanas com o anel, 1 semana sem: a menstruação vem na semana sem.' },
  { id: 'adesivo', nome: 'Adesivo', grupo: 'Outros', sangra: 'pausa', ciclo: [21, 7], semanal: true, txt: 'Troca 1 vez por semana por 3 semanas e faz 1 semana de pausa, quando vem a menstruação.' },
  { id: 'laqueadura', nome: 'Laqueadura (ou vasectomia do parceiro)', grupo: 'Definitivo', sangra: 'normal', txt: 'Não muda o ciclo: as previsões continuam valendo.' },
  { id: 'amamentando', nome: 'Amamentando', grupo: 'Fases da vida', sangra: 'pode-parar', txt: 'Amamentando, é comum a menstruação demorar a voltar. Mesmo sem menstruar, dá para engravidar.' },
  { id: 'gestante', nome: 'Grávida', grupo: 'Fases da vida', sangra: 'nao', txt: 'Na gravidez não há menstruação. Sangramento na gestação deve ser avaliado logo.' },
  { id: 'menopausa', nome: 'Menopausa', grupo: 'Fases da vida', sangra: 'nao', txt: 'Depois de 12 meses sem menstruar é menopausa. Qualquer sangramento depois disso precisa ser avaliado.' },
];
export const metodoDe = (id) => METODOS.find((m) => m.id === id) || METODOS[0];
/** com este método, ficar sem menstruar é esperado? */
export const semMenstruarOk = (m) => ['pode-parar', 'nao'].includes(metodoDe(m?.id || m).sangra);

/** pausa da cartela/anel/adesivo: em que dia do ciclo do método está e quando vem a próxima pausa */
export function pausaDoMetodo(cfg, hoje) {
  const m = metodoDe(cfg?.id);
  if (m.sangra !== 'pausa' || !cfg?.inicio) return null;
  const [ativo, pausa] = m.ciclo || (cfg.cartela === '24' ? [24, 4] : cfg.cartela === '28' ? [28, 0] : [21, 7]);
  if (!pausa) return null;
  const L = ativo + pausa, n = ((dd(cfg.inicio, hoje) % L) + L) % L, inicioCiclo = mais(hoje, -n);
  return { dia: n + 1, ativo, pausa, emPausa: n >= ativo, pausaDe: mais(inicioCiclo, ativo), pausaAte: mais(inicioCiclo, L - 1), proxima: n >= ativo ? mais(inicioCiclo, L) : mais(inicioCiclo, ativo) };
}

/** avisos do método: todos discretos (a tela de bloqueio não conta o que é: nada de pílula, anel, adesivo, menstruação) */
/** validade em anos: a que ela informou (chip hormonal) ou a do método (DIU, implante) */
export function anosDoMetodo(cfg) {
  const m = metodoDe(cfg?.id), n = Number(cfg?.anos);
  return n > 0 && n <= 15 ? n : m.anos || null;
}

/* ---------- esqueceu a pílula? (NHS: "What should I do if I miss a pill?"; confira sempre a bula) ---------- */
export function orientaEsquecimento(metodoId, { atrasoH = 24, seguidas = 1, restamNaCartela = null } = {}) {
  const m = metodoDe(metodoId);
  if (!m.diario) return null;
  if (m.id === 'minipilula') {
    if (atrasoH < 3) return { grave: false, passos: ['Tome agora e siga no horário de sempre. Menos de 3 h de atraso (12 h no caso do desogestrel) ainda conta como em dia.'] };
    return { grave: true, passos: ['Tome a pílula esquecida assim que lembrar (só uma, mesmo que tenha esquecido mais) e a próxima no horário de sempre, mesmo que sejam 2 no mesmo dia.', 'Use camisinha nos próximos 2 dias.', 'Se teve relação sem proteção desde o esquecimento, procure a pílula do dia seguinte.'] };
  }
  if (seguidas <= 1 && atrasoH < 48) return { grave: false, passos: ['Tome a esquecida agora, mesmo que sejam 2 no mesmo dia, e siga a cartela normalmente.', 'Esquecer 1 pílula (menos de 48 h desde a última) não tira a proteção.'] };
  const passos = ['Tome a última esquecida agora (deixe as outras esquecidas de lado) e siga a cartela no horário de sempre, mesmo que sejam 2 no mesmo dia.', 'Use camisinha nos próximos 7 dias.'];
  if (m.cartela) passos.push(restamNaCartela != null && restamNaCartela <= 7 ? 'Restam 7 pílulas ou menos na cartela: emende a próxima cartela sem fazer a pausa.' : 'Se restarem 7 pílulas ou menos na cartela, emende a próxima sem fazer a pausa.');
  passos.push('Se esqueceu na 1ª semana da cartela e teve relação sem proteção, procure a pílula do dia seguinte.');
  return { grave: true, passos };
}

export function avisosDoMetodo(cfg, hoje, dias = 8) {
  const m = metodoDe(cfg?.id), out = [];
  if (!cfg || m.id === 'nenhum') return out;
  const p = pausaDoMetodo(cfg, hoje);
  const tomadas = new Set(cfg.tomadas || []);
  if (m.diario && cfg.hora) for (let i = 0; i < dias; i++) {
    const d = mais(hoje, i);
    if (tomadas.has(d)) continue; // já marcou "tomei hoje": não precisa lembrar
    if (p) { const q = pausaDoMetodo(cfg, d); if (q && q.emPausa) continue; }
    out.push({ dia: d, hora: cfg.hora, titulo: '💗 Seu cuidado diário', texto: 'Está na hora. Toque para marcar que já fez.', id: `met-dia-${d}` });
  }
  if (p) {
    out.push({ dia: p.pausaDe, hora: '19:00', titulo: '💗 Começa sua pausa', texto: 'Hoje começa a semana de pausa do seu cuidado. Toque para ver.', id: `met-pausa-${p.pausaDe}` });
    out.push({ dia: mais(p.pausaAte, 0), hora: '19:00', titulo: '💗 Amanhã recomeça', texto: 'Amanhã recomeça o seu cuidado. Toque para ver o que fazer.', id: `met-volta-${p.pausaAte}` });
  }
  if (m.semanal && cfg.inicio && p && !p.emPausa) {
    const prox = mais(cfg.inicio, Math.ceil(dd(cfg.inicio, hoje) / 7) * 7);
    if (prox < p.pausaDe) out.push({ dia: prox, hora: '09:00', titulo: '💗 Dia de trocar', texto: 'Hoje é dia de trocar. Toque para marcar.', id: `met-troca-${prox}` });
  }
  if (m.dias && cfg.dose) {
    const prox = mais(cfg.dose, m.dias), antes = m.dias >= 90 ? 7 : 3;
    out.push({ dia: mais(prox, -antes), hora: '10:00', titulo: '💉 Próxima dose chegando', texto: `Sua próxima dose é em ${antes} dias (${+prox.slice(8)}/${prox.slice(5, 7)}). Já deixa marcado.`, id: `met-dose-a-${prox}` });
    out.push({ dia: prox, hora: '09:00', titulo: '💉 Dia da dose', texto: 'Hoje é o dia da sua próxima dose. Atrasar pode diminuir a proteção.', id: `met-dose-${prox}` });
  }
  const anos = anosDoMetodo(cfg);
  if (anos && cfg.colocado) {
    const vence = mais(cfg.colocado, Math.round(anos * 365.25));
    out.push({ dia: mais(vence, -60), hora: '10:00', titulo: '🗓️ Validade chegando', texto: 'Um cuidado seu vence em 2 meses. Toque para ver e marcar a consulta.', id: `met-val-${vence}` });
  }
  return out.filter((a) => a.dia >= hoje);
}

/* ---------- funil de sintomas ----------
   centro: sinais sem os quais a possibilidade não se sustenta (precisa de pelo menos 1)
   apoio: sinais que reforçam · contra: sinais que falam contra
   some: se um sinal central sumir num dia anotado depois, descarta (infecção não some sozinha de um dia pro outro)
   urgente(s): combinação que pede atendimento HOJE */
export const HIPOTESES = [
  { id: 'candida', nome: 'Candidíase', centro: ['grumoso', 'coceira'], apoio: ['ardencia', 'urina', 'dorrelacao', 'cremoso'], contra: ['odor', 'amarelado'], some: true,
    oq: 'Fungo comum (não é IST). Corrimento branco tipo nata com coceira, sem cheiro forte.', faz: 'Ginecologista ou unidade de saúde: o tratamento é simples.' },
  { id: 'vaginose', nome: 'Vaginose bacteriana', centro: ['odor'], apoio: ['cremoso', 'corrimento'], contra: ['coceira', 'grumoso'], some: true,
    oq: 'Desequilíbrio das bactérias da vagina. Cheiro forte (piora depois da relação ou da menstruação), corrimento acinzentado, pouca coceira.', faz: 'Consulta: tem tratamento. Não faça ducha vaginal.' },
  { id: 'trico', nome: 'Tricomoníase (IST)', centro: ['amarelado'], apoio: ['odor', 'coceira', 'ardencia', 'urina', 'dorrelacao'], contra: [], some: true,
    oq: 'Infecção sexualmente transmissível. Corrimento amarelo-esverdeado, às vezes com bolhas, cheiro e ardência.', faz: 'Consulta e tratamento também do parceiro. Use camisinha até terminar.' },
  { id: 'itu', nome: 'Infecção urinária', centro: ['urina'], apoio: ['pelvica', 'febre', 'lombar'], contra: [], some: false,
    oq: 'Ardência ou vontade de urinar toda hora. Com febre e dor nas costas pode ter subido para os rins.', faz: 'Beba bastante água e procure a unidade de saúde.', urgente: ['febre', 'lombar'] },
  { id: 'dip', nome: 'Inflamação pélvica (DIP)', centro: ['pelvica'], apoio: ['febre', 'amarelado', 'odor', 'dorrelacao', 'sangrarel', 'escape'], contra: [], some: false, minApoio: 1,
    oq: 'Infecção que sobe para útero e trompas, geralmente depois de uma IST. Dor no pé da barriga com corrimento, febre ou dor na relação.', faz: 'Precisa de avaliação médica logo: sem tratamento pode afetar a fertilidade.', urgente: ['febre'] },
  { id: 'ovulacao', nome: 'Dor da ovulação', centro: ['pelvica'], apoio: ['corrimento', 'libido'], contra: ['febre', 'amarelado', 'odor'], some: true, fase: 'fertil',
    oq: 'Uma pontada de um lado do pé da barriga no meio do ciclo, com corrimento tipo clara de ovo. É normal e passa em 1–2 dias.', faz: 'Nada a fazer se passar logo. Se a dor for forte ou durar, consulte.' },
  { id: 'tpm', nome: 'TPM', centro: ['humor', 'triste', 'ansiosa', 'seios', 'inchaco'], apoio: ['cabeca', 'acne', 'cansaco'], contra: ['febre'], some: false, fase: 'pre',
    oq: 'Mudanças de humor e no corpo na semana antes da menstruação, que melhoram quando ela desce.', faz: 'Sono, atividade física e menos sal/açúcar ajudam. Se atrapalha muito, existe tratamento.' },
  { id: 'enxaqueca', nome: 'Enxaqueca do ciclo', centro: ['cabeca'], apoio: ['aura', 'nausea'], contra: ['febre'], some: false, fase: 'menstru',
    oq: 'Dor de cabeça que aparece perto ou durante a menstruação, pela queda dos hormônios.', faz: 'Se tiver pontos de luz antes da dor (aura), conte ao médico antes de usar pílula com estrogênio.' },
  { id: 'metodo', nome: 'Efeito do anticoncepcional', centro: ['escape'], apoio: ['seios', 'cabeca', 'nausea', 'humor'], contra: ['febre', 'pelvica'], some: false, precisaMetodo: true,
    oq: 'Escapes e pequenos sintomas são comuns nos primeiros meses de pílula, implante, DIU hormonal ou injeção.', faz: 'Se o escape for forte, durar muito ou vier com dor, consulte.' },
  { id: 'gravidez', nome: 'Possível gravidez', centro: ['nausea', 'seios'], apoio: ['cansaco', 'tontura'], contra: [], some: false, precisaAtraso: true,
    oq: 'Atraso com enjoo ou seios sensíveis, depois de relação sem proteção.', faz: 'Faça um teste de farmácia (a partir do 1º dia de atraso). Dor forte com sangramento: emergência.', urgente: ['pelvica', 'escape'] },
  // 2.58.4: o quadro junta dias diferentes, então sinais gerais (cansaço, tontura, febre) também afunilam
  { id: 'anemia', nome: 'Possível anemia (falta de ferro)', centro: ['cansaco', 'tontura'], apoio: ['fluxoforte', 'coagulos', 'palidez'], contra: [], some: false, minApoio: 1,
    oq: 'Menstruação intensa ou longa, mês após mês, pode baixar o ferro do sangue: aparece cansaço, tontura e palidez.', faz: 'Um exame de sangue simples (hemograma) confirma. Procure a unidade de saúde ou o ginecologista.' },
  { id: 'virose', nome: 'Virose ou gripe', centro: ['febre'], apoio: ['corpo', 'cabeca', 'nausea', 'diarreia', 'cansaco'], contra: ['pelvica', 'urina', 'amarelado', 'odor'], some: true, minApoio: 1,
    oq: 'Febre com dor no corpo, cansaço, enjoo ou diarreia costuma ser virose e melhora em poucos dias.', faz: 'Descanse e beba bastante água. Procure atendimento se a febre durar mais de 3 dias, ficar muito alta ou vier com falta de ar.' },
];
// sinais que, sozinhos ou juntos, mandam procurar atendimento já
export const ALERTA = [
  [['febre', 'pelvica'], 'Febre com dor no pé da barriga: procure atendimento hoje (pode ser infecção pélvica).'],
  [['febre', 'urina', 'lombar'], 'Ardência ao urinar com febre e dor nas costas: procure atendimento hoje (pode ter chegado aos rins).'],
  [['colicaforte', 'tontura'], 'Dor muito forte com tontura ou fraqueza: procure uma emergência.'],
  [['fluxoforte', 'tontura'], 'Sangramento intenso com tontura: procure uma emergência.'],
];
export const PERGUNTA = {
  coceira: 'Teve coceira na região íntima?', odor: 'O corrimento teve cheiro forte?', grumoso: 'O corrimento parece nata (branco, em grumos)?', amarelado: 'O corrimento está amarelo ou esverdeado?',
  ardencia: 'Sentiu ardência na vagina?', urina: 'Ardeu ao fazer xixi?', febre: 'Teve febre?', pelvica: 'Sentiu dor no pé da barriga?', lombar: 'Sentiu dor nas costas?',
  dorrelacao: 'Doeu na relação?', cabeca: 'Teve dor de cabeça?', nausea: 'Sentiu enjoo?', seios: 'Os seios estão sensíveis?', escape: 'Teve escape de sangue fora da menstruação?',
  corrimento: 'Teve corrimento tipo clara de ovo?', cremoso: 'Teve corrimento branco cremoso?', humor: 'Ficou mais irritada ou sensível?', aura: 'Viu pontos de luz antes da dor de cabeça?', tontura: 'Sentiu tontura ou fraqueza?', corpo: 'Sentiu dor no corpo?', diarreia: 'Teve diarreia?', cansaco: 'Está se sentindo mais cansada que o normal?',
};

/**
 * Roda o funil com os dias anotados.
 * @param dias [{ date, sintomas:[], nega:[] }] — dias em que a pessoa anotou como estava (nega = "não tive", respondido)
 * @param ctx { hoje, fase: 'fertil'|'pre'|'menstru'|null, metodo, atraso }
 * @returns { possiveis:[{...h, combina, falta, nota}], descartadas:[{nome, motivo}], alerta, pergunta:{k, txt} | null }
 */
export function funil(dias, { hoje, fase = null, metodo = 'nenhum', atraso = 0, janela = 10 } = {}) {
  const D = (dias || []).filter((x) => x && x.date <= hoje && x.date > mais(hoje, -janela)).sort((a, b) => (a.date < b.date ? -1 : 1));
  const tem = new Map(), nega = new Map();
  for (const x of D) { for (const s of x.sintomas || []) tem.set(s, x.date); for (const s of x.nega || []) nega.set(s, x.date); }
  // vale o mais recente: se negou depois de ter tido, não tem mais
  const ativo = (s) => tem.has(s) && (!nega.has(s) || tem.get(s) > nega.get(s));
  const ultimoDia = D[D.length - 1];
  const possiveis = [], descartadas = [];
  for (const h of HIPOTESES) {
    const centro = h.centro.filter(ativo);
    if (!centro.length) {
      const sumiu = h.some && h.centro.find((s) => tem.has(s) && !ativo(s));
      if (sumiu) descartadas.push({ id: h.id, nome: h.nome, motivo: `${PERGUNTA[sumiu] ? nomeSinal(sumiu) : sumiu} não apareceu mais` });
      continue;
    }
    if (h.precisaMetodo && metodo === 'nenhum') continue;
    if (h.precisaAtraso && !(atraso > 0)) continue;
    if (h.fase && fase !== h.fase && !(h.fase === 'menstru' && fase === 'pre')) { if (h.id === 'ovulacao' || h.id === 'tpm') continue; }
    // sinal central que estava no começo e sumiu no último dia anotado (infecção não some sozinha)
    if (h.some && ultimoDia && centro.every((s) => tem.get(s) < ultimoDia.date) && (ultimoDia.sintomas || []).length) {
      descartadas.push({ id: h.id, nome: h.nome, motivo: `no dia ${+ultimoDia.date.slice(8)} você anotou outros sinais, sem ${centro.map(nomeSinal).join(' nem ')}` });
      continue;
    }
    const apoio = h.apoio.filter(ativo), contra = h.contra.filter(ativo);
    if (h.minApoio && apoio.length < h.minApoio) continue;
    if (contra.length >= 2 || (contra.length && apoio.length === 0 && centro.length === 1)) { descartadas.push({ id: h.id, nome: h.nome, motivo: `${contra.map(nomeSinal).join(' e ')} fala${contra.length > 1 ? 'm' : ''} contra` }); continue; }
    const pontos = centro.length * 3 + apoio.length * 1.5 - contra.length * 2 + (h.fase && h.fase === fase ? 1.5 : 0);
    const falta = [...h.centro, ...h.apoio].filter((s) => !tem.has(s) && !nega.has(s) && PERGUNTA[s]);
    const urg = h.urgente && h.urgente.some(ativo);
    possiveis.push({ ...h, pontos, combina: [...centro, ...apoio], contraSinais: contra, falta, urgenteAgora: urg });
  }
  possiveis.sort((a, b) => b.pontos - a.pontos);
  const alerta = ALERTA.find(([L]) => L.filter(ativo).length >= Math.min(2, L.length))?.[1] || (possiveis.find((p) => p.urgenteAgora) ? `${possiveis.find((p) => p.urgenteAgora).nome}: ${possiveis.find((p) => p.urgenteAgora).faz}` : null);
  // a próxima pergunta: o sinal que mais separa as possibilidades do topo (aparece em uma e não nas outras)
  let pergunta = null;
  const topo = possiveis.slice(0, 3);
  if (topo.length) {
    const conta = new Map();
    for (const p of topo) for (const s of p.falta) conta.set(s, (conta.get(s) || 0) + (p.centro.includes(s) ? 2 : 1));
    for (const p of topo) for (const s of p.contra) if (!tem.has(s) && !nega.has(s) && PERGUNTA[s]) conta.set(s, (conta.get(s) || 0) + 1.5);
    const melhor = [...conta.entries()].filter(([s]) => s !== 'febre' || topo.some((p) => p.urgente)).sort((a, b) => b[1] - a[1])[0];
    if (melhor) pergunta = { k: melhor[0], txt: PERGUNTA[melhor[0]] };
  }
  return { possiveis, descartadas, alerta, pergunta, diasAnotados: D.length };
}
const NOMES = { grumoso: 'corrimento tipo nata', coceira: 'coceira', odor: 'cheiro forte', amarelado: 'corrimento amarelado', ardencia: 'ardência', urina: 'ardência ao urinar', pelvica: 'dor no pé da barriga', febre: 'febre', lombar: 'dor nas costas', cabeca: 'dor de cabeça', escape: 'escape', nausea: 'enjoo', seios: 'seios sensíveis', corrimento: 'corrimento tipo clara de ovo', cremoso: 'corrimento cremoso', humor: 'irritação', triste: 'tristeza', ansiosa: 'ansiedade', inchaco: 'inchaço', dorrelacao: 'dor na relação', sangrarel: 'sangramento após a relação', aura: 'pontos de luz', tontura: 'tontura', acne: 'acne', cansaco: 'cansaço', libido: 'libido alta', corpo: 'dor no corpo', diarreia: 'diarreia', palidez: 'palidez', coagulos: 'coágulos', fluxoforte: 'fluxo intenso', colicaforte: 'cólica muito forte', colica: 'cólica', libidobaixa: 'libido baixa', nodulo: 'caroço na mama', calor: 'ondas de calor', insonia: 'insônia', queda: 'queda de cabelo', pelos: 'pelos em excesso' };
export const nomeSinal = (s) => NOMES[s] || s;
