/* Lembra Health Intelligence — MOTOR DE SEGURANÇA CLÍNICA (determinístico, independente da IA).
   Cada regra tem fonte oficial, versão e status de validação. NENHUMA regra é escore de risco nem diagnóstico:
   ela só reconhece combinações que as fontes mandam avaliar já (ou logo) e devolve a orientação.
   Status: todas as regras abaixo estão "aguardando-validacao-clinica": foram transcritas de páginas oficiais,
   mas ainda precisam da assinatura de um(a) profissional responsável antes de serem consideradas aprovadas.
   Enquanto isso, valem do jeito mais cauteloso (sempre orientam a procurar atendimento, nunca tranquilizam). */

export const VERSAO_REGRAS = '2026.12.05-4';
const ACESSO = '2026-12-05';
export const FONTES = {
  'nhs-pelvic-pain': { nome: 'NHS — Pelvic pain', url: 'https://www.nhs.uk/conditions/pelvic-pain/', editora: 'National Health Service (Reino Unido)', acesso: ACESSO },
  'nhs-missed-pill': { nome: 'NHS — What should I do if I miss a pill?', url: 'https://www.nhs.uk/contraception/methods/combined-pill/', editora: 'National Health Service (Reino Unido)', acesso: ACESSO },
  'nhs-emergency-contraception': { nome: 'NHS — Emergency contraception (levonorgestrel até 72 h; ulipristal até 120 h)', url: 'https://www.nhs.uk/contraception/emergency-contraception/', editora: 'National Health Service (Reino Unido)', acesso: ACESSO },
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
  // 2026.12.05-4: fontes citadas no Compêndio ginecológico avançado e no Guia amplo de doenças ginecológicas
  'acog-aub': { nome: 'ACOG — Abnormal Uterine Bleeding', url: 'https://www.acog.org/womens-health/faqs/abnormal-uterine-bleeding', editora: 'American College of Obstetricians and Gynecologists (EUA)', acesso: ACESSO },
  'acog-dismenorreia': { nome: 'ACOG — Dysmenorrhea: Painful Periods', url: 'https://www.acog.org/womens-health/faqs/dysmenorrhea-painful-periods', editora: 'American College of Obstetricians and Gynecologists (EUA)', acesso: ACESSO },
  'acog-endometriose': { nome: 'ACOG — Endometriosis', url: 'https://www.acog.org/womens-health/faqs/endometriosis', editora: 'American College of Obstetricians and Gynecologists (EUA)', acesso: ACESSO },
  'acog-cistos': { nome: 'ACOG — Ovarian Cysts', url: 'https://www.acog.org/womens-health/faqs/ovarian-cysts', editora: 'American College of Obstetricians and Gynecologists (EUA)', acesso: ACESSO },
  'acog-torcao': { nome: 'ACOG — Adnexal Torsion in Adolescents', url: 'https://www.acog.org/clinical/clinical-guidance/committee-opinion/articles/2019/08/adnexal-torsion-in-adolescents', editora: 'American College of Obstetricians and Gynecologists (EUA)', acesso: ACESSO },
  'acog-prolapso': { nome: 'ACOG — Pelvic Support Problems', url: 'https://www.acog.org/womens-health/faqs/pelvic-support-problems', editora: 'American College of Obstetricians and Gynecologists (EUA)', acesso: ACESSO },
  'acog-incontinencia': { nome: 'ACOG — Urinary Incontinence', url: 'https://www.acog.org/womens-health/faqs/urinary-incontinence', editora: 'American College of Obstetricians and Gynecologists (EUA)', acesso: ACESSO },
  'acog-vulva': { nome: 'ACOG — Disorders of the Vulva: Common Causes of Vulvar Pain, Burning, and Itching', url: 'https://www.acog.org/womens-health/faqs/disorders-of-the-vulva-common-causes-of-vulvar-pain-burning-and-itching', editora: 'American College of Obstetricians and Gynecologists (EUA)', acesso: ACESSO },
  'acog-coagulacao': { nome: 'ACOG — Screening and Management of Bleeding Disorders in Adolescents With Heavy Menstrual Bleeding', url: 'https://www.acog.org/clinical/guidance/committee-opinion/2019/09/screening-and-management-of-bleeding-disorders-in-adolescents-with-heavy-menstrual-bleeding/', editora: 'American College of Obstetricians and Gynecologists (EUA)', acesso: ACESSO },
  'acog-pos-parto': { nome: 'ACOG — Conditions to Watch for After Childbirth', url: 'https://www.acog.org/womens-health/experts-and-stories/the-latest/3-conditions-to-watch-for-after-childbirth', editora: 'American College of Obstetricians and Gynecologists (EUA)', acesso: ACESSO },
  'cdc-pid': { nome: 'CDC — Pelvic Inflammatory Disease (STI Treatment Guidelines)', url: 'https://www.cdc.gov/std/treatment-guidelines/pid.htm', editora: 'Centers for Disease Control and Prevention (EUA)', acesso: ACESSO },
  'cdc-candidiase': { nome: 'CDC — Vulvovaginal Candidiasis', url: 'https://www.cdc.gov/std/treatment-guidelines/candidiasis.htm', editora: 'Centers for Disease Control and Prevention (EUA)', acesso: ACESSO },
  'cdc-vaginose': { nome: 'CDC — Bacterial Vaginosis', url: 'https://www.cdc.gov/std/treatment-guidelines/bv.htm', editora: 'Centers for Disease Control and Prevention (EUA)', acesso: ACESSO },
  'cdc-tricomonas': { nome: 'CDC — Trichomoniasis', url: 'https://www.cdc.gov/std/treatment-guidelines/trichomoniasis.htm', editora: 'Centers for Disease Control and Prevention (EUA)', acesso: ACESSO },
  'cdc-materno': { nome: 'CDC — Urgent Maternal Warning Signs', url: 'https://www.cdc.gov/hearher/maternal-warning-signs/', editora: 'Centers for Disease Control and Prevention (EUA)', acesso: ACESSO },
  'nice-ng88': { nome: 'NICE — Heavy menstrual bleeding: assessment and management (NG88)', url: 'https://www.nice.org.uk/guidance/ng88/chapter/recommendations', editora: 'National Institute for Health and Care Excellence (Reino Unido)', acesso: ACESSO },
  'nice-ng73': { nome: 'NICE — Endometriosis: diagnosis and management (NG73)', url: 'https://www.nice.org.uk/guidance/ng73/chapter/recommendations', editora: 'National Institute for Health and Care Excellence (Reino Unido)', acesso: ACESSO },
  'ms-endometriose': { nome: 'Ministério da Saúde — PCDT Endometriose', url: 'https://www.gov.br/saude/pt-br/assuntos/pcdt/e/pcdt-endometriose/view', editora: 'Ministério da Saúde do Brasil', acesso: ACESSO },
  'ms-colo-utero': { nome: 'Ministério da Saúde — Diretrizes para o Rastreamento do Câncer do Colo do Útero', url: 'https://www.gov.br/saude/pt-br/assuntos/pcdt/c/cancer-de-colo-do-utero-parte-I/view', editora: 'Ministério da Saúde do Brasil', acesso: ACESSO },
  'ms-ginecologia': { nome: 'Ministério da Saúde — Protocolos de encaminhamento em ginecologia', url: 'https://bvsms.saude.gov.br/bvs/publicacoes/protocolos_atencao_basica_especializada_ginecologia_v_IV.pdf', editora: 'Ministério da Saúde do Brasil', acesso: ACESSO },
  'niddk-retencao': { nome: 'NIDDK — Urinary Retention', url: 'https://www.niddk.nih.gov/health-information/urologic-diseases/urinary-retention', editora: 'National Institutes of Health (EUA)', acesso: ACESSO },
  'niddk-cistite': { nome: 'NIDDK — Interstitial Cystitis / Bladder Pain Syndrome', url: 'https://www.niddk.nih.gov/health-information/urologic-diseases/interstitial-cystitis-bladder-pain-syndrome', editora: 'National Institutes of Health (EUA)', acesso: ACESSO },
  'nhs-cauda-equina': { nome: 'NHS — Cauda equina syndrome', url: 'https://www.nhs.uk/conditions/cauda-equina-syndrome/', editora: 'National Health Service (Reino Unido)', acesso: ACESSO },
  'nhs-tpm': { nome: 'NHS — Premenstrual syndrome (PMS)', url: 'https://www.nhs.uk/conditions/pre-menstrual-syndrome/', editora: 'National Health Service (Reino Unido)', acesso: ACESSO },
  'nci-ovario': { nome: 'NCI — Ovarian, Fallopian Tube, and Primary Peritoneal Cancer', url: 'https://www.cancer.gov/types/ovarian', editora: 'National Cancer Institute (EUA)', acesso: ACESSO },
  'asrm-ohss': { nome: 'ASRM — Prevention of moderate and severe ovarian hyperstimulation syndrome', url: 'https://www.asrm.org/practice-guidance/practice-committee-documents/prevention-of-moderate-and-severe-ovarian-hyperstimulation-syndrome-a-guideline-2023/', editora: 'American Society for Reproductive Medicine (EUA)', acesso: ACESSO },
  'asrm-infertilidade': { nome: 'ASRM — Fertility evaluation of infertile women (2026)', url: 'https://www.asrm.org/practice-guidance/practice-committee-documents/fertility-evaluation-of-infertile-women-a-committee-opinion-2026/', editora: 'American Society for Reproductive Medicine (EUA)', acesso: ACESSO },
  'asrm-amenorreia': { nome: 'ASRM — Current evaluation of amenorrhea', url: 'https://www.asrm.org/practice-guidance/practice-committee-documents/current-evaluation-of-amenorrhea/', editora: 'American Society for Reproductive Medicine (EUA)', acesso: ACESSO },
  'medline-amenorreia': { nome: 'MedlinePlus — Amenorrhea', url: 'https://medlineplus.gov/amenorrhea.html', editora: 'U.S. National Library of Medicine', acesso: ACESSO },
  'medline-sop': { nome: 'MedlinePlus — Polycystic Ovary Syndrome', url: 'https://medlineplus.gov/polycysticovarysyndrome.html', editora: 'U.S. National Library of Medicine', acesso: ACESSO },
  'medline-iop': { nome: 'MedlinePlus — Primary Ovarian Insufficiency', url: 'https://medlineplus.gov/primaryovarianinsufficiency.html', editora: 'U.S. National Library of Medicine', acesso: ACESSO },
  'medline-mamilo': { nome: 'MedlinePlus — Nipple discharge', url: 'https://medlineplus.gov/ency/article/001515.htm', editora: 'U.S. National Library of Medicine', acesso: ACESSO },
  'nhs-cancer-vulva': { nome: 'NHS — Vulval cancer', url: 'https://www.nhs.uk/conditions/vulval-cancer/', editora: 'National Health Service (Reino Unido)', acesso: ACESSO },
};
const PENDENTE = { status: 'aguardando-validacao-clinica', responsavel: null, aprovadaEm: null };

/* níveis: emergencia (SAMU 192 / pronto-socorro agora) · hoje (atendimento no mesmo dia) · breve (consulta nos próximos dias)
   PRINCÍPIO (calibração 2026-12-05-2): sintoma comum não é emergência. "Agora/192" só aparece com SINAL DE ALARME
   confirmado pela própria pessoa (desmaio, tontura com dor forte, dor no ombro, falta de ar, sangramento forte,
   dor súbita E forte). Dor ou corrimento sem esses sinais seguem como acompanhamento e, se for o caso, consulta.
   condição: lista de "grupos"; a regra dispara se TODOS os itens de PELO MENOS UM grupo estiverem presentes.
   item: 's:<sintoma>' (sintoma ativo) · 'r:<pergunta>=<resposta>' (resposta de hoje) · 'p:<situação>' (perfil)
         'i:<sintoma>>=N' (intensidade de hoje ≥ N) · 'd:<sintoma>>=N' (dias seguidos com o sintoma ≥ N)
         'g:<grupo>' (qualquer sintoma do grupo, ver GRUPOS)
   possib: o que o profissional costuma investigar, ORDENADO POR RISCO (o mais grave primeiro) e depois por
   plausibilidade — nunca é diagnóstico (Compêndio ginecológico: "hipóteses ordenadas por risco e plausibilidade,
   explicitar incerteza, identificar sinais de alarme e encaminhar"). Pode ser lista ou função do que ela marcou. */
export const GRUPOS = {
  'corrimento-alterado': ['corrimento-amarelo-verde', 'corrimento-odor', 'corrimento-branco-grumoso', 'corrimento-cinza', 'corrimento-aumentado', 'corrimento-sangue'],
  'dor-pelve': ['dor-pelvica', 'dor-pelvica-subita', 'colica-forte'],
  'sangue-fora': ['escape', 'sangramento-pos-relacao', 'corrimento-sangue', 'sangramento-prolongado'],
  'alarme-materno': ['desmaio', 'visao-alterada', 'falta-ar', 'dor-peito', 'convulsao', 'pensamentos-morte'],
};
/* hipóteses do corrimento pelo padrão que ela descreveu (CDC 2021): o padrão que bate vem primeiro, mas as
   infecções que pedem tratamento da parceria (IST) nunca somem da lista */
function possibCorrimento({ ativos, respostas: R }) {
  const tem = (s) => ativos.has(s), r = (k, v) => String(R[k] ?? '').toLowerCase() === v.toLowerCase();
  const fungo = tem('corrimento-branco-grumoso') || r('consistencia', 'Em grumos (tipo nata)');
  const vb = tem('corrimento-cinza') || r('cor', 'Acinzentado') || (tem('corrimento-odor') && !tem('corrimento-amarelo-verde'));
  const trico = tem('corrimento-amarelo-verde') && (r('consistencia', 'Com bolhas') || tem('corrimento-odor') || tem('dor-urinar'));
  const L = [];
  if (tem('dor-pelvica') || tem('dor-relacao') || tem('febre')) L.push('Infecção que sobe para útero e trompas (DIP) — por isso a dor muda a prioridade');
  if (trico) L.push('Tricomoníase (IST: a parceria também precisa ser tratada)');
  if (vb) L.push('Vaginose bacteriana (desequilíbrio das bactérias, comum e tratável)');
  if (fungo) L.push('Candidíase (fungo)');
  L.push('Clamídia ou gonorreia (IST, muitas vezes com poucos sintomas)');
  if (!trico) L.push('Tricomoníase (IST)');
  if (!vb) L.push('Vaginose bacteriana');
  if (!fungo) L.push('Candidíase');
  L.push('Irritação ou alergia (sabonete, absorvente, ducha)');
  return [...new Set(L)];
}
export const REGRAS = [
  { id: 'torcao-sinais', nivel: 'emergencia', fontes: ['acog-torcao', 'acog-cistos', 'nhs-pelvic-pain'],
    se: [['s:dor-pelvica-subita', 's:vomito'], ['s:dor-pelvica-subita', 'r:vomito_junto=sim'], ['s:dor-pelvica', 'r:subita=sim', 'r:vomito_junto=sim'], ['s:dor-pelvica', 'r:subita=sim', 's:vomito']],
    titulo: 'Dor repentina e forte com enjoo ou vômito', acao: 'Vá a um pronto-socorro agora ou ligue 192. Não espere passar.',
    msg: 'Dor no pé da barriga que começa de repente e forte, principalmente de um lado, junto com enjoo ou vômito, precisa ser avaliada na hora: em algumas causas, cada hora conta para preservar o ovário.',
    possib: ['Torção do ovário (o ovário gira e perde a circulação)', 'Gravidez fora do útero, se houver qualquer chance de gravidez', 'Cisto no ovário que rompeu', 'Apendicite ou pedra nos rins'] },
  { id: 'pelve-emergencia', nivel: 'emergencia', fontes: ['nhs-pelvic-pain', 'nhs-ectopic'],
    se: [['s:dor-pelvica-subita', 'i:dor-pelvica-subita>=7'], ['s:dor-pelvica', 'r:subita=sim', 'i:dor-pelvica>=8'], ['s:dor-pelvica', 's:desmaio'], ['s:dor-pelvica', 'r:tontura_sangue=sim', 'i:dor-pelvica>=7'], ['s:dor-pelvica', 'r:dor_ombro=sim'], ['s:dor-pelvica', 's:dor-ombro'], ['s:dor-pelvica', 'r:sangra_forte=sim'], ['s:dor-pelvica', 's:sangramento-intenso'], ['s:dor-pelvica', 'r:falta_ar=sim'], ['s:dor-pelvica', 's:falta-ar']],
    titulo: 'Dor no pé da barriga com sinal de alarme', acao: 'Ligue 192 (SAMU) ou vá a um pronto-socorro. Não vá dirigindo.',
    msg: 'Dor no pé da barriga junto com o sinal que você marcou (desmaio, tontura com dor forte, dor na ponta do ombro, falta de ar, sangramento forte ou dor que começou de repente e muito forte) precisa ser avaliada agora.',
    possib: ['Gravidez fora do útero (ectópica), se houver qualquer chance de gravidez', 'Sangramento interno por cisto que rompeu', 'Torção do ovário', 'Infecção grave na pelve', 'Apendicite'] },
  { id: 'gravidez-urgente', nivel: 'emergencia', fontes: ['nhs-ectopic'],
    se: [['r:pode_gravida=Sim', 's:dor-pelvica', 'i:dor-pelvica>=7'], ['r:pode_gravida=Sim', 's:dor-pelvica', 'r:tontura_sangue=sim'], ['p:gravidez', 's:sangramento-intenso'], ['p:gravidez', 's:dor-pelvica', 'i:dor-pelvica>=7']],
    titulo: 'Dor forte com chance de gravidez', acao: 'Ligue 192 (SAMU) ou vá ao pronto-socorro / maternidade agora.',
    msg: 'Com chance de gravidez, dor forte no pé da barriga, tontura ou sangramento forte precisam ser avaliados na hora.',
    possib: ['Gravidez fora do útero (ectópica)', 'Ameaça de aborto ou aborto em curso', 'Cisto no ovário que rompeu'] },
  { id: 'gravidez-dor-sangue', nivel: 'hoje', fontes: ['nhs-ectopic'],
    se: [['r:pode_gravida=Sim', 's:dor-pelvica'], ['r:pode_gravida=Sim', 's:escape'], ['p:gravidez', 's:sangramento-gravidez'], ['p:gravidez', 's:dor-pelvica'], ['s:atraso-menstrual', 's:dor-pelvica']],
    titulo: 'Dor ou sangramento com chance de gravidez', acao: 'Procure atendimento ainda hoje. Se a dor ficar forte, com tontura ou desmaio, ligue 192.',
    msg: 'Com chance de gravidez (ou menstruação atrasada), dor no pé da barriga ou sangramento devem ser avaliados no mesmo dia.',
    possib: ['Gravidez fora do útero (ectópica) — o motivo de não esperar', 'Ameaça de aborto', 'Sangramento comum do início da gravidez'] },
  { id: 'pelve-subita', nivel: 'hoje', fontes: ['nhs-pelvic-pain'],
    se: [['s:dor-pelvica', 'r:subita=sim'], ['s:dor-pelvica', 'i:dor-pelvica>=8', 'd:dor-pelvica>=2']],
    titulo: 'Dor forte no pé da barriga', acao: 'Procure atendimento hoje. Se surgir desmaio, tontura, dor no ombro ou sangramento forte, ligue 192.',
    msg: 'Dor no pé da barriga que começou de repente, ou que está muito forte há mais de um dia, merece avaliação no mesmo dia.',
    possib: ['Gravidez fora do útero, se houver chance de gravidez', 'Torção ou cisto do ovário', 'Infecção pélvica (DIP)', 'Apendicite, infecção urinária ou pedra nos rins', 'Endometriose'] },
  { id: 'sangramento-intenso', nivel: 'emergencia', fontes: ['acog-aub', 'nhs-pelvic-pain', 'nhs-pid'],
    se: [['s:sangramento-intenso', 'r:tontura_sangue=sim'], ['s:sangramento-intenso', 's:desmaio'], ['s:sangramento-intenso', 's:tontura'], ['s:sangramento-intenso', 's:falta-ar'], ['s:sangramento-intenso', 's:dor-peito'], ['r:absorventes=sim', 'r:tontura_sangue=sim'], ['r:absorventes=sim', 's:falta-ar'], ['r:absorventes=sim', 's:dor-peito'], ['s:sangramento-pos-parto-forte']],
    titulo: 'Sangramento forte com tontura ou falta de ar', acao: 'Ligue 192 (SAMU) ou vá ao pronto-socorro agora.',
    msg: 'Encharcar o absorvente a cada hora por mais de duas horas seguidas, junto com tontura, desmaio, dor no peito ou falta de ar, é emergência (referência do ACOG).',
    possib: ['Hemorragia que pode baixar a pressão — por isso não dá para esperar', 'Aborto em curso, se houver chance de gravidez', 'Miomas ou pólipos que sangram muito', 'Distúrbio de coagulação'] },
  { id: 'sangramento-forte', nivel: 'hoje', fontes: ['acog-aub', 'nice-ng88', 'nhs-pelvic-pain'],
    se: [['s:sangramento-intenso', 'r:absorventes=sim'], ['s:sangramento-intenso', 'd:sangramento-intenso>=2']],
    titulo: 'Sangramento muito forte', acao: 'Procure atendimento hoje. Se vier tontura, falta de ar ou fraqueza, ligue 192.',
    msg: 'Trocar o absorvente a cada hora (ou sangrar muito por mais de um dia) merece avaliação no mesmo dia.',
    possib: ['Gravidez ou aborto em curso (faça um teste se houver chance)', 'Miomas ou pólipos', 'Alteração hormonal (ciclo sem ovulação)', 'Distúrbio de coagulação', 'Anemia por perda de sangue'] },
  { id: 'cabeca-emergencia', nivel: 'emergencia', fontes: ['nhs-headaches', 'nhs-stroke'],
    se: [['s:dor-cabeca-subita'], ['s:dor-cabeca', 'r:pior_vida=sim'], ['s:dor-cabeca', 'r:fraqueza_lado=sim'], ['s:dor-cabeca', 'r:fala_confusa=sim'], ['s:dormencia'], ['s:dificuldade-falar'], ['s:convulsao']],
    titulo: 'Dor de cabeça ou fraqueza com sinal de alarme', acao: 'Ligue 192 (SAMU) agora e anote a hora em que começou.',
    msg: 'Dor de cabeça súbita e muito forte, fraqueza ou dormência num lado do corpo, fala enrolada ou convulsão precisam de atendimento imediato.' },
  { id: 'crise-emocional', nivel: 'emergencia', fontes: ['cvv', 'nhs-suicidal'],
    se: [['s:pensamentos-morte'], ['r:seguranca=sim']],
    titulo: 'Você não está sozinha', acao: 'Ligue agora para o CVV no 188 (gratuito, 24 horas) ou para o 192.',
    msg: 'Se estiver pensando em se machucar, fale com alguém agora: CVV 188, SAMU 192 ou pronto-socorro. Se puder, chame alguém de confiança para ficar com você.' },
  { id: 'febre-pelve-vomito', nivel: 'emergencia', fontes: ['cdc-pid', 'nhs-pid', 'nhs-sepsis'],
    se: [['s:febre', 'g:dor-pelve', 's:vomito'], ['r:febre_junto=sim', 'g:dor-pelve', 's:vomito'], ['r:febre_junto=sim', 'g:dor-pelve', 'r:vomito_junto=sim'], ['s:febre', 'g:dor-pelve', 'r:vomito_junto=sim'], ['r:temperatura=39 °C ou mais', 'g:dor-pelve']],
    titulo: 'Febre alta com dor no pé da barriga', acao: 'Vá a um pronto-socorro agora (ou ligue 192 se estiver muito mal).',
    msg: 'Febre alta junto com dor no pé da barriga, ou com dor e vômito, pode ser uma infecção que precisa de tratamento no hospital.',
    possib: ['Infecção que sobe para útero e trompas (DIP) com abscesso', 'Infecção do rim', 'Apendicite', 'Infecção generalizada (sepse)'] },
  { id: 'febre-pelve', nivel: 'hoje', fontes: ['nhs-pelvic-pain', 'nhs-pid', 'cdc-pid'],
    se: [['s:febre', 's:dor-pelvica'], ['r:febre_junto=sim', 's:dor-pelvica'], ['s:febre', 's:corrimento-amarelo-verde'], ['s:febre', 's:dor-relacao'], ['r:febre_junto=sim', 's:corrimento-cinza'], ['r:febre_junto=sim', 's:corrimento-amarelo-verde'], ['g:corrimento-alterado', 'p:gravidez'], ['g:corrimento-alterado', 'p:posparto', 's:febre']],
    titulo: 'Febre junto com dor ou corrimento', acao: 'Procure atendimento hoje (unidade de saúde ou pronto atendimento).',
    msg: 'Febre junto com dor no pé da barriga ou com corrimento diferente — ou corrimento diferente durante a gravidez — precisa de avaliação no mesmo dia.',
    possib: possibCorrimento },
  { id: 'dip-sinais', nivel: 'hoje', fontes: ['cdc-pid', 'nhs-pid'],
    se: [['g:dor-pelve', 'g:corrimento-alterado', 's:dor-relacao'], ['g:dor-pelve', 'g:corrimento-alterado', 'g:sangue-fora']],
    titulo: 'Dor, corrimento e mais um sinal juntos', acao: 'Procure atendimento hoje ou amanhã cedo. Se vier febre, vômito ou a dor ficar muito forte, vá ao pronto-socorro.',
    msg: 'Dor no pé da barriga com corrimento diferente E dor na relação ou sangramento fora de hora é a combinação que os protocolos mandam avaliar logo: tratar cedo protege as trompas e a fertilidade.',
    possib: ['Infecção que sobe para útero e trompas (DIP)', 'Gravidez fora do útero, se houver chance de gravidez', 'Clamídia ou gonorreia no colo do útero', 'Endometriose'] },
  { id: 'retencao-urinaria', nivel: 'emergencia', fontes: ['niddk-retencao'],
    se: [['s:nao-consegue-urinar']],
    titulo: 'Não conseguir fazer xixi', acao: 'Vá a um pronto-socorro agora.',
    msg: 'Não conseguir urinar com a bexiga cheia precisa ser resolvido no pronto atendimento: segurar a urina por muito tempo machuca a bexiga e os rins.',
    possib: ['Obstrução ou inchaço depois de parto ou cirurgia', 'Efeito de remédio ou anestesia', 'Infecção', 'Alteração nos nervos da bexiga'] },
  { id: 'cauda-equina', nivel: 'emergencia', fontes: ['nhs-cauda-equina'],
    se: [['s:perda-controle-pernas']],
    titulo: 'Perda de xixi ou cocô com fraqueza ou dormência', acao: 'Ligue 192 ou vá a um pronto-socorro agora.',
    msg: 'Perder o controle do xixi ou do cocô de repente, junto com fraqueza nas pernas ou dormência entre as pernas, é emergência: a rapidez evita dano permanente nos nervos.',
    possib: ['Compressão dos nervos no fim da coluna (síndrome da cauda equina)', 'Outra alteração neurológica'] },
  { id: 'hiperestimulo-grave', nivel: 'emergencia', fontes: ['asrm-ohss'],
    se: [['s:barriga-inchando-estimulacao', 's:falta-ar'], ['s:barriga-inchando-estimulacao', 's:dor-peito'], ['s:barriga-inchando-estimulacao', 's:desmaio']],
    titulo: 'Falta de ar depois da estimulação ovariana', acao: 'Vá a um pronto-socorro agora e avise a sua clínica de fertilidade.',
    msg: 'Falta de ar ou dor no peito depois de remédios para estimular os ovários precisa de avaliação imediata.',
    possib: ['Síndrome de hiperestimulação ovariana', 'Trombose ou embolia'] },
  { id: 'hiperestimulo', nivel: 'hoje', fontes: ['asrm-ohss'],
    se: [['s:barriga-inchando-estimulacao']],
    titulo: 'Barriga inchando depois da estimulação ovariana', acao: 'Ligue hoje para a sua clínica de fertilidade.',
    msg: 'Barriga inchando rápido, ganho de peso de um dia para o outro ou pouco xixi depois de estimulação ovariana precisam ser contados à equipe no mesmo dia.',
    possib: ['Síndrome de hiperestimulação ovariana'] },
  { id: 'urina-rim', nivel: 'hoje', fontes: ['nhs-uti'],
    se: [['s:dor-urinar', 's:febre'], ['s:dor-urinar', 'r:febre_junto=sim'], ['s:dor-urinar', 's:dor-lombar'], ['s:dor-urinar', 'r:dor_costas_lado=sim']],
    titulo: 'Ardência ao urinar com febre ou dor nas costas', acao: 'Procure atendimento hoje.',
    msg: 'Ardência ao urinar com febre, calafrio ou dor nas costas de um lado merece avaliação no mesmo dia.',
    possib: ['Infecção urinária que subiu para o rim (pielonefrite)', 'Pedra nos rins com infecção', 'Infecção pélvica (DIP)'] },
  { id: 'urina-confusao', nivel: 'emergencia', fontes: ['nhs-uti', 'nhs-sepsis'],
    se: [['s:dor-urinar', 'r:confusa_sonolenta=sim'], ['s:febre', 'r:confusa_sonolenta=sim']],
    titulo: 'Confusão junto com febre', acao: 'Ligue 192 ou vá ao pronto-socorro agora.',
    msg: 'Confusão, muita sonolência ou dificuldade para falar junto com febre ou infecção é emergência.' },
  { id: 'gravidez-sinais', nivel: 'emergencia', fontes: ['nhs-baby-movements', 'nhs-labour', 'nhs-pre-eclampsia'],
    se: [['s:perda-liquido'], ['s:bebe-mexendo-menos'], ['s:inchaco-subito-gravidez'], ['s:vomito-excessivo-gravidez', 'r:consegue_beber=nao']],
    titulo: 'Sinal de alerta na gravidez', acao: 'Vá à maternidade ou ligue 192.',
    msg: 'Na gravidez, perda de líquido, bebê mexendo menos, inchaço de repente no rosto e nas mãos ou vômito sem conseguir beber água precisam de avaliação agora.' },
  { id: 'materno-alerta', nivel: 'emergencia', fontes: ['cdc-materno', 'acog-pos-parto', 'nhs-pre-eclampsia'],
    se: [['p:gravidez', 'g:alarme-materno'], ['p:posparto', 'g:alarme-materno'], ['p:gravidez', 's:dor-cabeca', 'd:dor-cabeca>=2'], ['p:posparto', 's:dor-cabeca', 'd:dor-cabeca>=2'], ['p:gravidez', 's:dor-cabeca', 'r:visao_junto=sim'], ['p:posparto', 's:dor-cabeca', 'r:visao_junto=sim'], ['p:posparto', 's:dor-perna-inchada']],
    titulo: 'Sinal de alerta na gravidez ou no pós-parto', acao: 'Vá à maternidade ou ligue 192 agora. Diga que está grávida ou que teve bebê recentemente.',
    msg: 'Na gravidez e nas semanas depois do parto, dor de cabeça que não passa, visão alterada, falta de ar, dor no peito, desmaio ou convulsão são sinais de alerta materno: precisam de atendimento na hora.',
    possib: ['Pré-eclâmpsia (pressão alta da gravidez), inclusive depois do parto', 'Trombose ou embolia', 'Problema no coração ligado à gravidez', 'Infecção'] },
  { id: 'materno-febre', nivel: 'hoje', fontes: ['cdc-materno', 'acog-pos-parto'],
    se: [['p:gravidez', 's:febre'], ['p:posparto', 's:febre'], ['p:gravidez', 'r:temperatura=37,8 a 38,9 °C'], ['p:posparto', 'r:temperatura=37,8 a 38,9 °C']],
    titulo: 'Febre na gravidez ou no pós-parto', acao: 'Procure a maternidade ou o pronto atendimento hoje.',
    msg: 'Febre de 38 °C ou mais durante a gravidez ou nas semanas depois do parto precisa de avaliação no mesmo dia.',
    possib: ['Infecção do útero depois do parto (endometrite)', 'Infecção urinária', 'Mastite', 'Infecção da cicatriz'] },
  { id: 'trombose', nivel: 'emergencia', fontes: ['nhs-dvt'],
    se: [['s:dor-perna-inchada'], ['s:dor-perna-pilula'], ['s:dor-peito', 's:falta-ar']],
    titulo: 'Perna inchada ou dor no peito com falta de ar', acao: 'Ligue 192 ou vá ao pronto-socorro.',
    msg: 'Perna inchada, quente e doendo, ou dor no peito com falta de ar, precisa de avaliação já — principalmente para quem usa hormônio.',
    possib: ['Trombose venosa profunda', 'Embolia pulmonar (coágulo no pulmão)', 'Problema no coração'] },
  { id: 'pos-menopausa', nivel: 'breve', fontes: ['nhs-pmb', 'acog-aub'],
    se: [['s:sangramento-pos-menopausa'], ['p:menopausa', 'g:sangue-fora'], ['p:menopausa', 's:sangramento-intenso']],
    titulo: 'Sangramento depois da menopausa', acao: 'Marque com ginecologista o quanto antes (nas próximas semanas, não meses).',
    msg: 'Qualquer sangramento depois da menopausa precisa ser avaliado, mesmo que seja pouco e tenha acontecido uma vez só. Na maioria das vezes a causa é simples, mas não deve ser considerado normal.',
    possib: ['Alteração do revestimento do útero (espessamento ou, mais raramente, câncer) — por isso é investigado', 'Pólipo no útero ou no colo', 'Ressecamento da vagina pela menopausa (atrofia)', 'Efeito de reposição hormonal'] },
  { id: 'ferida-genital', nivel: 'hoje', fontes: ['ms-pcdt-ist-2022', 'cdc-std-2021'],
    se: [['s:ferida-intima']],
    titulo: 'Ferida ou bolha na região íntima', acao: 'Procure atendimento hoje ou amanhã. Até ser examinada, prefira não ter relação.',
    msg: 'Ferida, bolha ou úlcera na região íntima deve ser vista logo no começo: o exame na fase inicial ajuda a descobrir a causa, e algumas precisam de tratamento também da parceria.',
    possib: ['Herpes genital', 'Sífilis (a ferida pode não doer)', 'Outras infecções sexualmente transmissíveis', 'Irritação, alergia ou machucado'] },
  { id: 'caroco-vulvar', nivel: 'hoje', fontes: ['acog-vulva'],
    se: [['s:caroco-vulvar-doloroso']],
    titulo: 'Caroço dolorido na entrada da vagina', acao: 'Procure atendimento hoje, principalmente se estiver crescendo ou com febre.',
    msg: 'Caroço que dói na entrada da vagina costuma ser uma glândula inflamada; quando enche de pus, drenar alivia rápido.',
    possib: ['Glândula de Bartholin inflamada ou com abscesso', 'Pelo encravado ou foliculite', 'Hidradenite'] },
  { id: 'sangramento-fora-hora', nivel: 'breve', fontes: ['acog-aub', 'ms-colo-utero', 'ms-ginecologia'],
    se: [['s:sangramento-pos-relacao'], ['s:escape', 'r:sangra_relacao=sim'], ['s:escape', 's:corrimento-sangue']],
    titulo: 'Sangramento depois da relação ou fora da menstruação', acao: 'Marque com ginecologista e confira se o preventivo está em dia.',
    msg: 'Sangrar depois da relação ou fora da menstruação deve ser examinado — principalmente se repetir. Não deve ser atribuído automaticamente a hormônio ou mioma sem exame.',
    possib: ['Inflamação ou infecção no colo do útero (clamídia, gonorreia)', 'Alterações do colo que o preventivo investiga', 'Pólipo ou ectopia (“ferida”) no colo', 'Escape do método hormonal'] },
  { id: 'colica-limitante', nivel: 'breve', fontes: ['acog-dismenorreia', 'ms-endometriose', 'nice-ng73'],
    se: [['s:colica-forte'], ['s:colica', 'r:atrapalha=sim'], ['s:colica', 'r:remedio_alivia=Não'], ['g:dor-pelve', 'r:dor_progressiva=sim'], ['s:colica', 'r:dor_progressiva=sim']],
    titulo: 'Cólica que atrapalha a vida', acao: 'Marque com ginecologista. Leve o histórico do Lembra: ele mostra a dor ciclo a ciclo.',
    msg: 'Cólica que impede trabalhar, estudar ou dormir, que piora a cada mês ou que não melhora com o remédio comum não é “frescura” nem “normal de mulher”: merece investigação.',
    possib: ['Endometriose', 'Adenomiose', 'Miomas', 'Infecção pélvica antiga (DIP)', 'Cólica primária intensa (sem doença por trás)'] },
  { id: 'dor-relacao', nivel: 'breve', fontes: ['acog-vulva', 'nice-ng73'],
    se: [['s:dor-relacao']],
    titulo: 'Dor na relação', acao: 'Marque com ginecologista. Conte se a dor é na entrada ou lá no fundo.',
    msg: 'Dor na relação não é algo para aguentar: tem causa e tem tratamento.',
    possib: ['Infecção ou inflamação (vaginite, cervicite)', 'Endometriose (quando a dor é profunda)', 'Secura por hormônio, amamentação ou menopausa', 'Tensão dos músculos do assoalho pélvico (vaginismo)', 'Vulvodínia'] },
  { id: 'prolapso', nivel: 'breve', fontes: ['acog-prolapso'],
    se: [['s:peso-pelvico']],
    titulo: 'Sensação de peso ou bola na vagina', acao: 'Marque com ginecologista. Fisioterapia pélvica também ajuda.',
    msg: 'Sensação de peso, de “bola” saindo pela vagina ou de que algo desceu merece exame. Tem tratamento, do exercício à cirurgia.',
    possib: ['Prolapso (bexiga, útero ou reto descendo)', 'Fraqueza do assoalho pélvico depois de parto ou menopausa'] },
  { id: 'pele-vulvar', nivel: 'breve', fontes: ['acog-vulva', 'nhs-cancer-vulva'],
    se: [['s:pele-vulvar-branca']],
    titulo: 'Pele da vulva diferente', acao: 'Marque com ginecologista e peça para examinar a vulva.',
    msg: 'Pele da vulva esbranquiçada, fina, rachando ou que mudou de cor precisa de exame. Coceira que não passa com isso também. Tem tratamento e o acompanhamento evita complicações.',
    possib: ['Líquen escleroso (inflamação crônica da pele, não é infecção)', 'Outras dermatoses da vulva', 'Alteração das células da vulva (rara, por isso é examinada)'] },
  { id: 'mama-nodulo', nivel: 'breve', fontes: ['nhs-breast-lump', 'medline-mamilo'],
    se: [['s:mama-nodulo'], ['s:mama-pele-alterada'], ['s:mamilo-secrecao']],
    titulo: 'Alteração no seio', acao: 'Marque uma consulta para examinar.',
    msg: 'Caroço no seio, pele do seio diferente ou líquido saindo do mamilo sem amamentar precisam ser examinados. Na maioria das vezes não é grave, mas precisa ser visto.',
    possib: ['Alteração que precisa de exame de imagem para afastar câncer de mama (pele em casca de laranja e mamilo que afundou pedem mais pressa)', 'Fibroadenoma ou cisto (comuns e benignos)', 'Prolactina alta ou remédio, quando sai leite sem amamentar', 'Alteração da tireoide'] },
  { id: 'mastite', nivel: 'hoje', fontes: ['nhs-mastitis'],
    se: [['s:mama-vermelha-quente', 's:febre'], ['s:mama-vermelha-quente', 'r:febre_junto=sim']],
    titulo: 'Seio vermelho e quente com febre', acao: 'Procure atendimento hoje.',
    msg: 'Seio vermelho, quente e dolorido com febre merece avaliação no mesmo dia.',
    possib: ['Mastite (inflamação ou infecção do seio)', 'Abscesso no seio', 'Câncer de mama inflamatório (raro; é por isso que vermelhidão que não melhora precisa ser revista)'] },
  { id: 'corrimento-alterado', nivel: 'breve', fontes: ['nhs-vaginal-discharge', 'cdc-std-2021', 'cdc-candidiase', 'cdc-vaginose', 'cdc-tricomonas', 'ms-pcdt-ist-2022'],
    se: [['s:corrimento-amarelo-verde'], ['s:corrimento-odor'], ['s:corrimento-branco-grumoso', 's:coceira-intima'], ['s:corrimento-cinza']],
    titulo: 'Corrimento diferente do seu normal', acao: 'Marque com ginecologista nos próximos dias e leve o resumo do Lembra.',
    msg: 'Corrimento que mudou de cor, cheiro ou textura deve ser examinado. É comum e tem tratamento — mas cada causa tem um tratamento diferente, e só o exame diz qual é. Evite tratar por conta própria.',
    possib: possibCorrimento },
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
    if (tipo === 'g') return (GRUPOS[v] || []).some((x) => ativos.has(x));
    if (tipo === 'p') return situacao === v;
    if (tipo === 'r') { const [k, val] = v.split('='); return String(respostas[k] ?? '').toLowerCase() === val.toLowerCase(); }
    if (tipo === 'i' || tipo === 'd') { const [k, n] = v.split('>='); const x = (tipo === 'i' ? intensidade : dias)[k]; return typeof x === 'number' && x >= Number(n); }
    return false;
  };
  const out = [];
  for (const r of REGRAS) {
    const g = r.se.find((grupo) => grupo.every(ok));
    if (g) out.push({ regra: r.id, versao: r.versao, nivel: r.nivel, titulo: r.titulo, acao: r.acao, msg: r.msg, motivo: g, fontes: r.fontes.map((f) => FONTES[f]), validacao: r.validacao.status,
      possibilidades: typeof r.possib === 'function' ? r.possib({ ativos, respostas }) : r.possib || [] });
  }
  // a mesma situação não aparece duas vezes: fica o nível mais grave de cada família (pelve, gravidez, sangramento…)
  return out.sort((a, b) => ORDEM_NIVEL[b.nivel] - ORDEM_NIVEL[a.nivel]);
}
