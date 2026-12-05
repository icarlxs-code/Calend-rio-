/* Lembra Health Intelligence — MOTOR DE SEGURANÇA CLÍNICA (determinístico, independente da IA).
   Cada regra tem fonte oficial, versão e status de validação. NENHUMA regra é escore de risco nem diagnóstico:
   ela só reconhece combinações que as fontes mandam avaliar já (ou logo) e devolve a orientação.
   Status: todas as regras abaixo estão "aguardando-validacao-clinica": foram transcritas de páginas oficiais,
   mas ainda precisam da assinatura de um(a) profissional responsável antes de serem consideradas aprovadas.
   Enquanto isso, valem do jeito mais cauteloso (sempre orientam a procurar atendimento, nunca tranquilizam). */

export const VERSAO_REGRAS = '2026.12.05-3';
const ACESSO = '2026-12-05';
export const FONTES = {
  'nhs-pelvic-pain': { nome: 'NHS — Pelvic pain', url: 'https://www.nhs.uk/conditions/pelvic-pain/', editora: 'National Health Service (Reino Unido)', acesso: ACESSO },
  'nhs-headaches': { nome: 'NHS — Headaches', url: 'https://www.nhs.uk/conditions/headaches/', editora: 'National Health Service (Reino Unido)', acesso: ACESSO },
  'nhs-vaginal-discharge': { nome: 'NHS — Vaginal discharge', url: 'https://www.nhs.uk/conditions/vaginal-discharge/', editora: 'National Health Service (Reino Unido)', acesso: ACESSO },
  'nhs-ectopic': { nome: 'NHS — Ectopic pregnancy: symptoms', url: 'https://www.nhs.uk/conditions/ectopic-pregnancy/symptoms/', editora: 'National Health Service (Reino Unido)', revisada: '2022-08-23', acesso: ACESSO },
  'nhs-uti': { nome: 'NHS — Urinary tract infections', url: 'https://www.nhs.uk/conditions/urinary-tract-infections-utis/', editora: 'National Health Service (Reino Unido)', acesso: ACESSO },
  'nhs-pid': { nome: 'NHS — Pelvic inflammatory disease', url: 'https://www.nhs.uk/conditions/pelvic-inflammatory-disease-pid/', editora: 'National Health Service (Reino Unido)', acesso: ACESSO },
  'nhs-stroke': { nome: 'NHS — Stroke: symptoms', url: 'https://www.nhs.uk/conditions/stroke/symptoms/', editora: 'National Health Service (Reino Unido)', acesso: ACESSO },
  'nhs-sepsis': { nome: 'NHS — Sepsis', url: 'https://www.nhs.uk/conditions/sepsis/', editora: 'National Health Service (Reino Unido)', acesso: ACESSO },
  'cdc-std-2021': { nome: 'CDC — STI Treatment Guidelines 2021: Diseases characterized by vaginal discharge', url: 'https://www.cdc.gov/std/treatment-guidelines/vaginal-discharge.htm', editora: 'Centers for Disease Control and Prevention (EUA)', versao: '2021', acesso: ACESSO },
  'ms-pcdt-ist-2022': { nome: 'Ministério da Saúde — PCDT Atenção Integral às Pessoas com IST (2022)', url: 'https://www.gov.br/aids/pt-br/central-de-conteudo/pcdts/2022/ist/pcdt-ist-2022_isbn-1.pdf', editora: 'Ministério da Saúde do Brasil', versao: '2022', acesso: ACESSO },
  'nhs-dvt': { nome: 'NHS — Deep vein thrombosis (DVT)', url: 'https://www.nhs.uk/conditions/deep-vein-thrombosis-dvt/', editora: 'National Health Service (Reino Unido)', acesso: ACESSO },
  'nhs-breast-lump': { nome: 'NHS — Breast lump', url: 'https://www.nhs.uk/conditions/breast-lump/', editora: 'National Health Service (Reino Unido)', acesso: ACESSO },
  'nhs-pmb': { nome: 'NHS — Post-menopausal bleeding', url: 'https://www.nhs.uk/conditions/post-menopausal-bleeding/', editora: 'National Health Service (Reino Unido)', acesso: ACESSO },
  'nhs-mastitis': { nome: 'NHS — Mastitis', url: 'https://www.nhs.uk/conditions/mastitis/', editora: 'National Health Service (Reino Unido)', acesso: ACESSO },
  'nhs-pre-eclampsia': { nome: 'NHS — Pre-eclampsia', url: 'https://www.nhs.uk/conditions/pre-eclampsia/', editora: 'National Health Service (Reino Unido)', acesso: ACESSO },
  'nhs-labour': { nome: 'NHS — Signs that labour has begun', url: 'https://www.nhs.uk/pregnancy/labour-and-birth/signs-of-labour/', editora: 'National Health Service (Reino Unido)', acesso: ACESSO },
  'nhs-baby-movements': { nome: "NHS — Your baby's movements", url: 'https://www.nhs.uk/pregnancy/keeping-well/your-babys-movements/', editora: 'National Health Service (Reino Unido)', acesso: ACESSO },
  'nhs-depression': { nome: 'NHS — Clinical depression: symptoms', url: 'https://www.nhs.uk/conditions/clinical-depression/symptoms/', editora: 'National Health Service (Reino Unido)', acesso: ACESSO },
  'nhs-suicidal': { nome: 'NHS — Help for suicidal thoughts', url: 'https://www.nhs.uk/mental-health/feelings-symptoms-behaviours/behaviours/help-for-suicidal-thoughts/', editora: 'National Health Service (Reino Unido)', acesso: ACESSO },
  'cvv': { nome: 'CVV — Centro de Valorização da Vida (ligue 188)', url: 'https://cvv.org.br/', editora: 'CVV (serviço reconhecido pelo Ministério da Saúde)', acesso: ACESSO },
};
const PENDENTE = { status: 'aguardando-validacao-clinica', responsavel: null, aprovadaEm: null };

/* níveis: emergencia (SAMU 192 / pronto-socorro agora) · hoje (atendimento no mesmo dia) · breve (consulta nos próximos dias)
   PRINCÍPIO (calibração 2026-12-05-2): sintoma comum não é emergência. "Agora/192" só aparece com SINAL DE ALARME
   confirmado pela própria pessoa (desmaio, tontura com dor forte, dor no ombro, falta de ar, sangramento forte,
   dor súbita E forte). Dor ou corrimento sem esses sinais seguem como acompanhamento e, se for o caso, consulta.
   condição: lista de "grupos"; a regra dispara se TODOS os itens de PELO MENOS UM grupo estiverem presentes.
   item: 's:<sintoma>' (sintoma ativo) · 'r:<pergunta>=<resposta>' (resposta de hoje) · 'p:<situação>' (perfil)
         'i:<sintoma>>=N' (intensidade de hoje ≥ N) · 'd:<sintoma>>=N' (dias seguidos com o sintoma ≥ N) */
export const REGRAS = [
  { id: 'pelve-emergencia', nivel: 'emergencia', fontes: ['nhs-pelvic-pain', 'nhs-ectopic'],
    se: [['s:dor-pelvica-subita', 'i:dor-pelvica-subita>=7'], ['s:dor-pelvica', 'r:subita=sim', 'i:dor-pelvica>=8'], ['s:dor-pelvica', 's:desmaio'], ['s:dor-pelvica', 'r:tontura_sangue=sim', 'i:dor-pelvica>=7'], ['s:dor-pelvica', 'r:dor_ombro=sim'], ['s:dor-pelvica', 's:dor-ombro'], ['s:dor-pelvica', 'r:sangra_forte=sim'], ['s:dor-pelvica', 's:sangramento-intenso'], ['s:dor-pelvica', 'r:falta_ar=sim'], ['s:dor-pelvica', 's:falta-ar']],
    titulo: 'Dor no pé da barriga com sinal de alarme', acao: 'Ligue 192 (SAMU) ou vá a um pronto-socorro. Não vá dirigindo.',
    msg: 'Dor no pé da barriga junto com o sinal que você marcou (desmaio, tontura com dor forte, dor na ponta do ombro, falta de ar, sangramento forte ou dor que começou de repente e muito forte) precisa ser avaliada agora.' },
  { id: 'gravidez-urgente', nivel: 'emergencia', fontes: ['nhs-ectopic'],
    se: [['r:pode_gravida=Sim', 's:dor-pelvica', 'i:dor-pelvica>=7'], ['r:pode_gravida=Sim', 's:dor-pelvica', 'r:tontura_sangue=sim'], ['p:gravidez', 's:sangramento-intenso'], ['p:gravidez', 's:dor-pelvica', 'i:dor-pelvica>=7']],
    titulo: 'Dor forte com chance de gravidez', acao: 'Ligue 192 (SAMU) ou vá ao pronto-socorro / maternidade agora.',
    msg: 'Com chance de gravidez, dor forte no pé da barriga, tontura ou sangramento forte precisam ser avaliados na hora.' },
  { id: 'gravidez-dor-sangue', nivel: 'hoje', fontes: ['nhs-ectopic'],
    se: [['r:pode_gravida=Sim', 's:dor-pelvica'], ['r:pode_gravida=Sim', 's:escape'], ['p:gravidez', 's:sangramento-gravidez'], ['p:gravidez', 's:dor-pelvica'], ['s:atraso-menstrual', 's:dor-pelvica']],
    titulo: 'Dor ou sangramento com chance de gravidez', acao: 'Procure atendimento ainda hoje. Se a dor ficar forte, com tontura ou desmaio, ligue 192.',
    msg: 'Com chance de gravidez (ou menstruação atrasada), dor no pé da barriga ou sangramento devem ser avaliados no mesmo dia.' },
  { id: 'pelve-subita', nivel: 'hoje', fontes: ['nhs-pelvic-pain'],
    se: [['s:dor-pelvica', 'r:subita=sim'], ['s:dor-pelvica', 'i:dor-pelvica>=8', 'd:dor-pelvica>=2']],
    titulo: 'Dor forte no pé da barriga', acao: 'Procure atendimento hoje. Se surgir desmaio, tontura, dor no ombro ou sangramento forte, ligue 192.',
    msg: 'Dor no pé da barriga que começou de repente, ou que está muito forte há mais de um dia, merece avaliação no mesmo dia.' },
  { id: 'sangramento-intenso', nivel: 'emergencia', fontes: ['nhs-pelvic-pain', 'nhs-pid'],
    se: [['s:sangramento-intenso', 'r:tontura_sangue=sim'], ['s:sangramento-intenso', 's:desmaio'], ['s:sangramento-intenso', 's:tontura'], ['s:sangramento-pos-parto-forte']],
    titulo: 'Sangramento forte com tontura', acao: 'Ligue 192 (SAMU) ou vá ao pronto-socorro agora.',
    msg: 'Sangramento forte com tontura, fraqueza ou desmaio é emergência.' },
  { id: 'sangramento-forte', nivel: 'hoje', fontes: ['nhs-pelvic-pain'],
    se: [['s:sangramento-intenso', 'r:absorventes=sim'], ['s:sangramento-intenso', 'd:sangramento-intenso>=2']],
    titulo: 'Sangramento muito forte', acao: 'Procure atendimento hoje. Se vier tontura ou fraqueza, ligue 192.',
    msg: 'Trocar o absorvente a cada hora (ou sangrar muito por mais de um dia) merece avaliação no mesmo dia.' },
  { id: 'cabeca-emergencia', nivel: 'emergencia', fontes: ['nhs-headaches', 'nhs-stroke'],
    se: [['s:dor-cabeca-subita'], ['s:dor-cabeca', 'r:pior_vida=sim'], ['s:dor-cabeca', 'r:fraqueza_lado=sim'], ['s:dor-cabeca', 'r:fala_confusa=sim'], ['s:dormencia'], ['s:dificuldade-falar'], ['s:convulsao']],
    titulo: 'Dor de cabeça ou fraqueza com sinal de alarme', acao: 'Ligue 192 (SAMU) agora e anote a hora em que começou.',
    msg: 'Dor de cabeça súbita e muito forte, fraqueza ou dormência num lado do corpo, fala enrolada ou convulsão precisam de atendimento imediato.' },
  { id: 'crise-emocional', nivel: 'emergencia', fontes: ['cvv', 'nhs-suicidal'],
    se: [['s:pensamentos-morte'], ['r:seguranca=sim']],
    titulo: 'Você não está sozinha', acao: 'Ligue agora para o CVV no 188 (gratuito, 24 horas) ou para o 192.',
    msg: 'Se estiver pensando em se machucar, fale com alguém agora: CVV 188, SAMU 192 ou pronto-socorro. Se puder, chame alguém de confiança para ficar com você.' },
  { id: 'febre-pelve', nivel: 'hoje', fontes: ['nhs-pelvic-pain', 'nhs-pid'],
    se: [['s:febre', 's:dor-pelvica'], ['r:febre_junto=sim', 's:dor-pelvica'], ['s:febre', 's:corrimento-amarelo-verde'], ['s:febre', 's:dor-relacao'], ['r:febre_junto=sim', 's:corrimento-cinza'], ['r:febre_junto=sim', 's:corrimento-amarelo-verde']],
    titulo: 'Febre junto com dor ou corrimento', acao: 'Procure atendimento hoje (unidade de saúde ou pronto atendimento).',
    msg: 'Febre junto com dor no pé da barriga ou com corrimento diferente precisa de avaliação no mesmo dia.' },
  { id: 'urina-rim', nivel: 'hoje', fontes: ['nhs-uti'],
    se: [['s:dor-urinar', 's:febre'], ['s:dor-urinar', 'r:febre_junto=sim'], ['s:dor-urinar', 's:dor-lombar'], ['s:dor-urinar', 'r:dor_costas_lado=sim']],
    titulo: 'Ardência ao urinar com febre ou dor nas costas', acao: 'Procure atendimento hoje.',
    msg: 'Ardência ao urinar com febre, calafrio ou dor nas costas de um lado merece avaliação no mesmo dia.' },
  { id: 'urina-confusao', nivel: 'emergencia', fontes: ['nhs-uti', 'nhs-sepsis'],
    se: [['s:dor-urinar', 'r:confusa_sonolenta=sim'], ['s:febre', 'r:confusa_sonolenta=sim']],
    titulo: 'Confusão junto com febre', acao: 'Ligue 192 ou vá ao pronto-socorro agora.',
    msg: 'Confusão, muita sonolência ou dificuldade para falar junto com febre ou infecção é emergência.' },
  { id: 'gravidez-sinais', nivel: 'emergencia', fontes: ['nhs-baby-movements', 'nhs-labour', 'nhs-pre-eclampsia'],
    se: [['s:perda-liquido'], ['s:bebe-mexendo-menos'], ['s:inchaco-subito-gravidez'], ['s:vomito-excessivo-gravidez', 'r:consegue_beber=nao']],
    titulo: 'Sinal de alerta na gravidez', acao: 'Vá à maternidade ou ligue 192.',
    msg: 'Na gravidez, perda de líquido, bebê mexendo menos, inchaço de repente no rosto e nas mãos ou vômito sem conseguir beber água precisam de avaliação agora.' },
  { id: 'trombose', nivel: 'emergencia', fontes: ['nhs-dvt'],
    se: [['s:dor-perna-inchada'], ['s:dor-perna-pilula'], ['s:dor-peito', 's:falta-ar']],
    titulo: 'Perna inchada ou dor no peito com falta de ar', acao: 'Ligue 192 ou vá ao pronto-socorro.',
    msg: 'Perna inchada, quente e doendo, ou dor no peito com falta de ar, precisa de avaliação já — principalmente para quem usa hormônio.' },
  { id: 'pos-menopausa', nivel: 'breve', fontes: ['nhs-pmb'],
    se: [['s:sangramento-pos-menopausa'], ['p:menopausa', 's:escape']],
    titulo: 'Sangramento depois da menopausa', acao: 'Marque com ginecologista o quanto antes.',
    msg: 'Qualquer sangramento depois da menopausa precisa ser avaliado.' },
  { id: 'mama-nodulo', nivel: 'breve', fontes: ['nhs-breast-lump'],
    se: [['s:mama-nodulo'], ['s:mama-pele-alterada'], ['s:mamilo-secrecao']],
    titulo: 'Alteração no seio', acao: 'Marque uma consulta para examinar.',
    msg: 'Caroço no seio, pele do seio diferente ou líquido saindo do mamilo sem amamentar precisam ser examinados. Na maioria das vezes não é grave, mas precisa ser visto.' },
  { id: 'mastite', nivel: 'hoje', fontes: ['nhs-mastitis'],
    se: [['s:mama-vermelha-quente', 's:febre'], ['s:mama-vermelha-quente', 'r:febre_junto=sim']],
    titulo: 'Seio vermelho e quente com febre', acao: 'Procure atendimento hoje.',
    msg: 'Seio vermelho, quente e dolorido com febre merece avaliação no mesmo dia.' },
  { id: 'corrimento-alterado', nivel: 'breve', fontes: ['nhs-vaginal-discharge', 'cdc-std-2021', 'ms-pcdt-ist-2022'],
    se: [['s:corrimento-amarelo-verde'], ['s:corrimento-odor'], ['s:corrimento-branco-grumoso', 's:coceira-intima'], ['s:corrimento-cinza'], ['s:ferida-intima'], ['s:sangramento-pos-relacao'], ['s:escape', 's:corrimento-sangue']],
    titulo: 'Corrimento diferente do seu normal', acao: 'Marque com ginecologista nos próximos dias e leve o resumo do Lembra.',
    msg: 'Corrimento que mudou de cor, cheiro ou textura, feridas, ou sangramento depois da relação ou fora da menstruação devem ser examinados. É comum e tem tratamento — só o exame diz o que é.' },
  { id: 'cicatriz', nivel: 'hoje', fontes: ['nhs-sepsis'],
    se: [['s:dor-cicatriz', 's:febre'], ['s:dor-implante', 'r:local_vermelho=sim', 'r:febre_junto=sim']],
    titulo: 'Cicatriz ou implante inflamado com febre', acao: 'Procure atendimento hoje.',
    msg: 'Cicatriz ou local do implante vermelho, quente, com pus e febre merece avaliação no mesmo dia.' },
  { id: 'tristeza-persistente', nivel: 'breve', fontes: ['nhs-depression', 'cvv'],
    se: [['s:tristeza', 'r:dias_assim=Mais de 2 semanas'], ['s:sem-prazer', 'r:dias_assim=Mais de 2 semanas'], ['s:tristeza-pos-parto', 'r:dias_assim=Mais de 2 semanas']],
    titulo: 'Tristeza há mais de 2 semanas', acao: 'Procure a unidade de saúde ou um(a) psicólogo(a). Para conversar agora: CVV 188.',
    msg: 'Tristeza ou falta de prazer há mais de duas semanas merece acompanhamento profissional.' },
].map((r) => ({ ...r, versao: VERSAO_REGRAS, validacao: PENDENTE }));

export const ORDEM_NIVEL = { emergencia: 3, hoje: 2, breve: 1 };

/** avalia as regras. ctx = { ativos:Set<sintoma>, respostas:{pergunta:resposta}, situacao, intensidade:{sintoma:n}, dias:{sintoma:n} }
    → alertas ordenados (mais grave primeiro), cada um com `motivo`: os itens do grupo que disparou (para a tela
    explicar "por que estou vendo isso" com as palavras da própria pessoa). */
export function avaliaRegras({ ativos, respostas = {}, situacao = '', intensidade = {}, dias = {} }) {
  const ok = (item) => {
    const [tipo, v] = [item[0], item.slice(2)];
    if (tipo === 's') return ativos.has(v);
    if (tipo === 'p') return situacao === v;
    if (tipo === 'r') { const [k, val] = v.split('='); return String(respostas[k] ?? '').toLowerCase() === val.toLowerCase(); }
    if (tipo === 'i' || tipo === 'd') { const [k, n] = v.split('>='); const x = (tipo === 'i' ? intensidade : dias)[k]; return typeof x === 'number' && x >= Number(n); }
    return false;
  };
  const out = [];
  for (const r of REGRAS) {
    const g = r.se.find((grupo) => grupo.every(ok));
    if (g) out.push({ regra: r.id, versao: r.versao, nivel: r.nivel, titulo: r.titulo, acao: r.acao, msg: r.msg, motivo: g, fontes: r.fontes.map((f) => FONTES[f]), validacao: r.validacao.status });
  }
  // a mesma situação não aparece duas vezes: fica o nível mais grave de cada família (pelve, gravidez, sangramento…)
  return out.sort((a, b) => ORDEM_NIVEL[b.nivel] - ORDEM_NIVEL[a.nivel]);
}
