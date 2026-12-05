/* Lembra Health Intelligence — MOTOR DE SEGURANÇA CLÍNICA (determinístico, independente da IA).
   Cada regra tem fonte oficial, versão e status de validação. NENHUMA regra é escore de risco nem diagnóstico:
   ela só reconhece combinações que as fontes mandam avaliar já (ou logo) e devolve a orientação.
   Status: todas as regras abaixo estão "aguardando-validacao-clinica": foram transcritas de páginas oficiais,
   mas ainda precisam da assinatura de um(a) profissional responsável antes de serem consideradas aprovadas.
   Enquanto isso, valem do jeito mais cauteloso (sempre orientam a procurar atendimento, nunca tranquilizam). */

export const VERSAO_REGRAS = '2026.12.05-1';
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
   condição: lista de "grupos"; a regra dispara se TODOS os itens de PELO MENOS UM grupo estiverem presentes.
   item: 's:<sintoma>' (sintoma ativo) · 'r:<pergunta>=<resposta>' (resposta de hoje) · 'p:<situação>' (perfil) */
export const REGRAS = [
  { id: 'pelve-emergencia', nivel: 'emergencia', fontes: ['nhs-pelvic-pain', 'nhs-pid'],
    se: [['s:dor-pelvica-subita'], ['s:dor-pelvica', 'r:subita=sim'], ['s:dor-pelvica', 'r:piora_mexer=sim'], ['s:dor-pelvica', 's:desmaio'], ['s:dor-pelvica', 's:tontura'], ['s:dor-pelvica', 'r:tontura_sangue=sim'], ['s:dor-pelvica', 'r:dor_ombro=sim'], ['s:dor-pelvica', 's:dor-ombro'], ['s:dor-pelvica', 's:sangramento-intenso'], ['s:dor-pelvica', 's:falta-ar']],
    msg: 'Dor no pé da barriga que começou de repente, piora ao se mexer, vem com tontura, desmaio, dor na ponta do ombro, falta de ar ou sangramento forte precisa de atendimento AGORA. Ligue 192 (SAMU) ou vá a um pronto-socorro. Não vá dirigindo.' },
  { id: 'gravidez-dor-sangue', nivel: 'emergencia', fontes: ['nhs-ectopic'],
    se: [['r:pode_gravida=Sim', 's:dor-pelvica'], ['r:pode_gravida=Sim', 's:escape'], ['r:pode_gravida=Sim', 's:sangramento-intenso'], ['p:gravidez', 's:sangramento-gravidez'], ['p:gravidez', 's:dor-pelvica'], ['s:atraso-menstrual', 's:dor-pelvica']],
    msg: 'Com chance de gravidez, dor no pé da barriga (principalmente de um lado) ou sangramento precisam ser avaliados hoje mesmo. Se a dor for forte, com tontura ou desmaio, ligue 192 ou vá ao pronto-socorro agora.' },
  { id: 'sangramento-intenso', nivel: 'emergencia', fontes: ['nhs-pelvic-pain', 'nhs-pid'],
    se: [['s:sangramento-intenso', 'r:tontura_sangue=sim'], ['s:sangramento-intenso', 's:desmaio'], ['s:sangramento-intenso', 's:tontura'], ['s:sangramento-pos-parto-forte']],
    msg: 'Sangramento forte com tontura, fraqueza ou desmaio é emergência. Ligue 192 (SAMU) ou vá ao pronto-socorro agora.' },
  { id: 'cabeca-emergencia', nivel: 'emergencia', fontes: ['nhs-headaches', 'nhs-stroke'],
    se: [['s:dor-cabeca-subita'], ['s:dor-cabeca', 'r:pior_vida=sim'], ['s:dor-cabeca', 'r:fraqueza_lado=sim'], ['s:dor-cabeca', 'r:fala_confusa=sim'], ['s:dormencia'], ['s:dificuldade-falar'], ['s:convulsao']],
    msg: 'Dor de cabeça súbita e muito forte, fraqueza ou dormência num lado do corpo, fala enrolada, dificuldade para andar ou convulsão: ligue 192 (SAMU) agora. Anote a hora em que começou.' },
  { id: 'crise-emocional', nivel: 'emergencia', fontes: ['cvv', 'nhs-suicidal'],
    se: [['s:pensamentos-morte'], ['r:seguranca=sim']],
    msg: 'Você não está sozinha. Se estiver pensando em se machucar, ligue agora para o CVV no 188 (gratuito, 24 horas) ou para o 192 (SAMU), ou vá ao pronto-socorro. Se puder, chame alguém de confiança para ficar com você.' },
  { id: 'febre-pelve', nivel: 'hoje', fontes: ['nhs-pelvic-pain', 'nhs-pid'],
    se: [['s:febre', 's:dor-pelvica'], ['r:febre_junto=sim', 's:dor-pelvica'], ['s:febre', 's:corrimento-amarelo-verde'], ['s:febre', 's:dor-relacao']],
    msg: 'Febre junto com dor no pé da barriga (ou com corrimento diferente) pode ser infecção pélvica: procure atendimento hoje.' },
  { id: 'urina-rim', nivel: 'hoje', fontes: ['nhs-uti'],
    se: [['s:dor-urinar', 's:febre'], ['s:dor-urinar', 'r:febre_junto=sim'], ['s:dor-urinar', 's:dor-lombar'], ['s:dor-urinar', 'r:dor_costas_lado=sim']],
    msg: 'Ardência ao urinar com febre, calafrio ou dor nas costas de um lado: procure atendimento hoje (a infecção pode ter chegado aos rins).' },
  { id: 'urina-confusao', nivel: 'emergencia', fontes: ['nhs-uti', 'nhs-sepsis'],
    se: [['s:dor-urinar', 'r:confusa_sonolenta=sim'], ['s:febre', 'r:confusa_sonolenta=sim']],
    msg: 'Confusão, muita sonolência ou dificuldade para falar junto com infecção ou febre é emergência: ligue 192 ou vá ao pronto-socorro agora.' },
  { id: 'gravidez-sinais', nivel: 'emergencia', fontes: ['nhs-baby-movements', 'nhs-labour', 'nhs-pre-eclampsia'],
    se: [['s:perda-liquido'], ['s:bebe-mexendo-menos'], ['s:inchaco-subito-gravidez'], ['s:vomito-excessivo-gravidez', 'r:consegue_beber=nao']],
    msg: 'Na gravidez, perda de líquido, bebê mexendo menos, inchaço de repente no rosto e nas mãos ou vômito sem conseguir beber água precisam de avaliação na maternidade agora.' },
  { id: 'trombose', nivel: 'emergencia', fontes: ['nhs-dvt'],
    se: [['s:dor-perna-inchada'], ['s:dor-perna-pilula'], ['s:dor-peito', 's:falta-ar']],
    msg: 'Uma perna inchada, quente e doendo, ou dor no peito com falta de ar, precisa de avaliação já — principalmente para quem usa hormônio. Ligue 192 ou vá ao pronto-socorro.' },
  { id: 'pos-menopausa', nivel: 'breve', fontes: ['nhs-pmb'],
    se: [['s:sangramento-pos-menopausa'], ['p:menopausa', 's:escape']],
    msg: 'Qualquer sangramento depois da menopausa precisa ser avaliado. Marque uma consulta com ginecologista o quanto antes.' },
  { id: 'mama-nodulo', nivel: 'breve', fontes: ['nhs-breast-lump'],
    se: [['s:mama-nodulo'], ['s:mama-pele-alterada'], ['s:mamilo-secrecao']],
    msg: 'Caroço no seio, pele do seio diferente ou líquido saindo do mamilo sem amamentar: marque uma consulta para examinar. Na maioria das vezes não é grave, mas precisa ser visto.' },
  { id: 'mastite', nivel: 'hoje', fontes: ['nhs-mastitis'],
    se: [['s:mama-vermelha-quente', 's:febre'], ['s:mama-vermelha-quente', 'r:febre_junto=sim']],
    msg: 'Seio vermelho, quente e dolorido com febre: procure atendimento hoje.' },
  { id: 'corrimento-alterado', nivel: 'breve', fontes: ['nhs-vaginal-discharge', 'cdc-std-2021', 'ms-pcdt-ist-2022'],
    se: [['s:corrimento-amarelo-verde'], ['s:corrimento-odor'], ['s:corrimento-branco-grumoso', 's:coceira-intima'], ['s:corrimento-cinza'], ['s:ferida-intima'], ['s:sangramento-pos-relacao'], ['s:escape', 's:corrimento-sangue']],
    msg: 'Corrimento que mudou de cor, cheiro ou textura, feridas, ou sangramento depois da relação ou entre as menstruações merecem consulta. Leve as datas que você anotou aqui.' },
  { id: 'cicatriz', nivel: 'hoje', fontes: ['nhs-sepsis'],
    se: [['s:dor-cicatriz', 's:febre'], ['s:dor-implante', 'r:local_vermelho=sim', 'r:febre_junto=sim']],
    msg: 'Cicatriz ou local do implante vermelho, quente, com pus e febre: procure atendimento hoje.' },
  { id: 'tristeza-persistente', nivel: 'breve', fontes: ['nhs-depression', 'cvv'],
    se: [['s:tristeza', 'r:dias_assim=Mais de 2 semanas'], ['s:sem-prazer', 'r:dias_assim=Mais de 2 semanas'], ['s:tristeza-pos-parto', 'r:dias_assim=Mais de 2 semanas']],
    msg: 'Tristeza ou falta de prazer há mais de duas semanas merece cuidado: procure a unidade de saúde ou um(a) psicólogo(a). Se precisar conversar agora, o CVV atende no 188.' },
].map((r) => ({ ...r, versao: VERSAO_REGRAS, validacao: PENDENTE }));

export const ORDEM_NIVEL = { emergencia: 3, hoje: 2, breve: 1 };

/** avalia as regras. ctx = { ativos:Set<sintoma>, respostas:{pergunta:resposta}, situacao } → alertas ordenados (mais grave primeiro) */
export function avaliaRegras({ ativos, respostas = {}, situacao = '' }) {
  const ok = (item) => {
    const [tipo, v] = [item[0], item.slice(2)];
    if (tipo === 's') return ativos.has(v);
    if (tipo === 'p') return situacao === v;
    if (tipo === 'r') { const [k, val] = v.split('='); return String(respostas[k] ?? '').toLowerCase() === val.toLowerCase(); }
    return false;
  };
  return REGRAS.filter((r) => r.se.some((g) => g.every(ok)))
    .map((r) => ({ regra: r.id, versao: r.versao, nivel: r.nivel, msg: r.msg, fontes: r.fontes.map((f) => FONTES[f]), validacao: r.validacao.status }))
    .sort((a, b) => ORDEM_NIVEL[b.nivel] - ORDEM_NIVEL[a.nivel]);
}
