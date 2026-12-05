/* Lembra Health Intelligence — FONTE do catálogo de sintomas (escrita à mão, revisável).
   O script tools/saude/importa-hpo.mjs lê este arquivo + o HPO (Human Phenotype Ontology) e gera
   js/saude/catalogo.json com os identificadores HP:, rótulos, definições e sinônimos oficiais do HPO.
   Regras deste arquivo:
   - cada sintoma tem um id estável (nunca reaproveitar um id apagado: o histórico das usuárias aponta para ele);
   - "hpo" é o rótulo EM INGLÊS do termo no HPO (o importador confere se existe; se não existir, o sintoma fica sem HPO);
   - "q" é o conjunto de perguntas complementares (PERGUNTAS/CONJUNTOS abaixo);
   - nenhum sintoma aqui é diagnóstico. Urgência NÃO é decidida aqui: só as regras validadas de regras-clinicas.js decidem. */

export const CATEGORIAS = [
  ['gineco', 'Região íntima'], ['corrimento', 'Corrimento'], ['sangramento', 'Sangramento'], ['menstrual', 'Menstruação'],
  ['hormonal', 'Hormonais'], ['mama', 'Mamas'], ['urinario', 'Urinários'], ['digestivo', 'Digestivos'],
  ['neuro', 'Cabeça e nervos'], ['muscular', 'Músculos e articulações'], ['pele', 'Pele e cabelo'], ['emocional', 'Emoções'],
  ['sono', 'Sono'], ['sexual', 'Vida sexual'], ['menopausa', 'Menopausa'], ['gravidez', 'Gravidez'],
  ['posparto', 'Pós-parto'], ['contraceptivo', 'Anticoncepcional'], ['geral', 'Geral'], ['outro', 'Outros (escritos por você)'],
];

/* [id, nome, categoria, rótulo HPO (inglês) | null, conjunto de perguntas, sinônimos em português] */
export const SINTOMAS = [
  // região íntima
  ['coceira-intima', 'Coceira na região íntima', 'gineco', 'Pruritus vulvae', 'intimo', ['coceira na vagina', 'coceira vaginal', 'prurido vulvar']],
  ['ardencia-intima', 'Ardência na região íntima', 'gineco', null, 'intimo', ['queimação na vagina', 'arde lá embaixo']],
  ['dor-vulvar', 'Dor na vulva', 'gineco', 'Vulvar pain', 'dor', ['dor nos lábios vaginais', 'vulvodínia']],
  ['inchaco-vulvar', 'Inchaço na vulva', 'gineco', null, 'intimo', ['lábios inchados', 'vulva inchada']],
  ['ferida-intima', 'Ferida ou bolha na região íntima', 'gineco', null, 'intimo', ['ferida na vagina', 'bolhinha na vulva', 'úlcera genital']],
  ['verruga-intima', 'Verruga ou carocinho na região íntima', 'gineco', null, 'intimo', ['crista de galo', 'verruga genital']],
  ['dor-pelvica', 'Dor no pé da barriga (pélvica)', 'gineco', 'Pelvic pain', 'dor', ['dor pélvica', 'dor no baixo ventre', 'dor no pé da barriga']],
  ['dor-pelvica-subita', 'Dor forte e repentina no pé da barriga', 'gineco', null, 'dor', ['pontada forte de repente', 'dor súbita na pelve']],
  ['peso-pelvico', 'Sensação de peso na pelve', 'gineco', null, 'dor', ['sensação de bola na vagina', 'peso lá embaixo']],
  ['secura-vaginal', 'Secura vaginal', 'gineco', 'Vaginal dryness', 'intimo', ['vagina seca', 'ressecamento']],
  ['caroco-vulvar-doloroso', 'Caroço dolorido na entrada da vagina', 'gineco', null, 'intimo', ['bartolinite', 'íngua na vagina', 'caroço inflamado na vulva']],
  ['pele-vulvar-branca', 'Pele da vulva esbranquiçada, fina ou rachando', 'gineco', null, 'intimo', ['mancha branca na vulva', 'líquen', 'pele fina na vagina']],
  ['barriga-inchando-estimulacao', 'Barriga inchando rápido depois de estimulação ovariana (tratamento para engravidar)', 'gineco', null, 'geral', ['hiperestímulo', 'fertilização in vitro', 'indução de ovulação']],
  // corrimento
  ['corrimento-branco-grumoso', 'Corrimento branco em grumos (tipo nata)', 'corrimento', null, 'corrimento', ['corrimento tipo leite coalhado', 'corrimento tipo queijo']],
  ['corrimento-cinza', 'Corrimento acinzentado e fino', 'corrimento', null, 'corrimento', ['corrimento cinza']],
  ['corrimento-amarelo-verde', 'Corrimento amarelo ou esverdeado', 'corrimento', null, 'corrimento', ['corrimento verde', 'corrimento amarelado']],
  ['corrimento-odor', 'Corrimento com cheiro forte', 'corrimento', null, 'corrimento', ['cheiro de peixe', 'mau cheiro íntimo']],
  ['corrimento-aumentado', 'Mais corrimento que o normal', 'corrimento', 'Abnormal vaginal discharge', 'corrimento', ['corrimento excessivo', 'muito corrimento']],
  ['corrimento-sangue', 'Corrimento com sangue ou marrom', 'corrimento', null, 'corrimento', ['corrimento marrom', 'borra de café']],
  ['corrimento-clara', 'Corrimento tipo clara de ovo (elástico)', 'corrimento', null, 'corrimento', ['muco fértil', 'muco elástico']],
  // sangramento
  ['sangramento-intenso', 'Sangramento muito forte', 'sangramento', 'Menorrhagia', 'sangramento', ['hemorragia', 'troca o absorvente toda hora', 'fluxo intenso']],
  ['escape', 'Escape fora da menstruação', 'sangramento', 'Intermenstrual bleeding', 'sangramento', ['sangramento entre as menstruações', 'spotting']],
  ['sangramento-pos-relacao', 'Sangramento depois da relação', 'sangramento', 'Postcoital vaginal bleeding', 'sangramento', ['sangrou depois do sexo', 'sinusorragia']],
  ['sangramento-pos-menopausa', 'Sangramento depois da menopausa', 'sangramento', 'Postmenopausal bleeding', 'sangramento', ['sangrou na menopausa']],
  ['sangramento-gravidez', 'Sangramento na gravidez', 'sangramento', null, 'sangramento', ['sangramento gestante']],
  ['coagulos', 'Coágulos grandes', 'sangramento', null, 'sangramento', ['pedaços de sangue', 'coágulo']],
  ['sangramento-prolongado', 'Sangramento que não para (mais de 7 dias)', 'sangramento', null, 'sangramento', ['menstruação longa', 'menstruação que não acaba']],
  // menstruação
  ['colica', 'Cólica menstrual', 'menstrual', 'Dysmenorrhea', 'dor', ['cólica', 'dor da menstruação']],
  ['colica-forte', 'Cólica muito forte (atrapalha o dia)', 'menstrual', null, 'dor', ['cólica que não passa', 'cólica que derruba']],
  ['atraso-menstrual', 'Menstruação atrasada', 'menstrual', null, 'menstrual', ['atraso', 'não desceu']],
  ['ausencia-menstruacao', 'Sem menstruar há meses (sem método que explique)', 'menstrual', 'Amenorrhea', 'menstrual', ['amenorreia', 'parou de menstruar']],
  ['ciclo-irregular', 'Ciclo irregular', 'menstrual', 'Irregular menstruation', 'menstrual', ['menstruação desregulada', 'cada mês vem num dia']],
  ['fluxo-fraco', 'Menstruação muito fraca', 'menstrual', null, 'menstrual', ['pouca menstruação']],
  ['tpm', 'Sintomas antes da menstruação (TPM)', 'menstrual', null, 'humor', ['tpm', 'tensão pré-menstrual']],
  // hormonais
  ['pelos-excesso', 'Pelos em excesso (rosto, barriga)', 'hormonal', 'Hirsutism', 'pele', ['hirsutismo', 'pelo no queixo']],
  ['acne', 'Acne / espinhas', 'hormonal', 'Acne', 'pele', ['espinha', 'cravos']],
  ['ganho-peso', 'Ganho de peso sem explicação', 'hormonal', 'Increased body weight', 'geral', ['engordei sem motivo']],
  ['perda-peso', 'Perda de peso sem explicação', 'hormonal', 'Weight loss', 'geral', ['emagreci sem querer']],
  ['inchaco', 'Inchaço / retenção de líquido', 'hormonal', 'Edema', 'geral', ['retenção', 'inchada']],
  ['intolerancia-frio', 'Muito frio o tempo todo', 'hormonal', 'Cold intolerance', 'geral', ['sinto frio demais']],
  ['intolerancia-calor', 'Muito calor o tempo todo', 'hormonal', 'Heat intolerance', 'geral', ['sinto calor demais']],
  // mamas
  ['mama-dolorida', 'Seios doloridos ou sensíveis', 'mama', 'Breast pain', 'mama', ['mastalgia', 'peito dolorido']],
  ['mama-nodulo', 'Caroço no seio', 'mama', 'Breast mass', 'mama', ['nódulo na mama', 'bolinha no peito']],
  ['mamilo-secrecao', 'Saída de líquido pelo mamilo (sem amamentar)', 'mama', 'Abnormal nipple discharge', 'mama', ['leite sem estar grávida', 'secreção no bico']],
  ['mama-pele-alterada', 'Pele do seio diferente (casca de laranja, retração)', 'mama', null, 'mama', ['mamilo virou para dentro', 'pele de laranja']],
  ['mama-vermelha-quente', 'Seio vermelho, quente e dolorido', 'mama', null, 'mama', ['mastite', 'peito empedrado com febre']],
  // urinários
  ['dor-urinar', 'Dor ou ardência ao urinar', 'urinario', 'Dysuria', 'urinario', ['arde ao fazer xixi', 'disúria']],
  ['urgencia-urinaria', 'Vontade de urinar toda hora', 'urinario', 'Urinary urgency', 'urinario', ['xixi toda hora', 'urgência para urinar']],
  ['sangue-urina', 'Sangue na urina', 'urinario', 'Hematuria', 'urinario', ['xixi com sangue', 'urina vermelha']],
  ['escape-urina', 'Perda de xixi (tosse, espirro, esforço)', 'urinario', 'Urinary incontinence', 'urinario', ['incontinência', 'escapa xixi']],
  ['dor-lombar', 'Dor nas costas, do lado (região dos rins)', 'urinario', 'Flank pain', 'dor', ['dor no rim', 'dor lombar de um lado']],
  ['nao-consegue-urinar', 'Não consigo fazer xixi (bexiga cheia)', 'urinario', 'Urinary retention', 'urinario', ['retenção urinária', 'xixi não sai', 'bexiga travada']],
  // digestivos
  ['nausea', 'Enjoo', 'digestivo', 'Nausea', 'digestivo', ['náusea', 'estômago embrulhado']],
  ['vomito', 'Vômito', 'digestivo', 'Vomiting', 'digestivo', ['vomitei', 'colocar pra fora']],
  ['estufamento', 'Barriga estufada', 'digestivo', 'Abdominal distention', 'digestivo', ['gases', 'distensão']],
  ['saciedade-precoce', 'Fico cheia muito rápido, comendo pouco', 'digestivo', 'Early satiety', 'digestivo', ['saciedade precoce', 'estufada com pouca comida']],
  ['diarreia', 'Diarreia', 'digestivo', 'Diarrhea', 'digestivo', ['intestino solto']],
  ['constipacao', 'Intestino preso', 'digestivo', 'Constipation', 'digestivo', ['prisão de ventre']],
  ['dor-evacuar', 'Dor para evacuar', 'digestivo', null, 'dor', ['dor no cocô', 'disquezia']],
  ['sangue-fezes', 'Sangue nas fezes', 'digestivo', 'Hematochezia', 'digestivo', ['cocô com sangue']],
  ['azia', 'Azia / queimação', 'digestivo', null, 'digestivo', ['queimação no estômago']],
  ['apetite-alterado', 'Apetite muito diferente do normal', 'digestivo', null, 'geral', ['sem fome', 'fome demais']],
  // cabeça e nervos
  ['dor-cabeca', 'Dor de cabeça', 'neuro', 'Headache', 'cabeca', ['cefaleia', 'dor na cabeça']],
  ['enxaqueca-aura', 'Pontos de luz ou falha na visão antes da dor', 'neuro', 'Migraine with aura', 'cabeca', ['aura', 'enxaqueca com aura']],
  ['dor-cabeca-subita', 'Dor de cabeça súbita e muito forte (a pior da vida)', 'neuro', 'Thunderclap headache', 'cabeca', ['dor de cabeça explosiva']],
  ['tontura', 'Tontura', 'neuro', 'Vertigo', 'geral', ['cabeça rodando', 'vertigem']],
  ['desmaio', 'Desmaio', 'neuro', 'Syncope', 'geral', ['apaguei', 'perdi os sentidos']],
  ['dormencia', 'Dormência ou fraqueza num lado do corpo ou do rosto', 'neuro', 'Hemiparesis', 'geral', ['boca torta', 'braço fraco de repente']],
  ['dificuldade-falar', 'Dificuldade para falar de repente', 'neuro', 'Dysarthria', 'geral', ['fala enrolada']],
  ['visao-alterada', 'Visão turva ou dupla', 'neuro', 'Blurred vision', 'geral', ['vista embaçada', 'visão dupla']],
  ['convulsao', 'Convulsão', 'neuro', 'Seizure', 'geral', ['ataque', 'crise convulsiva']],
  ['formigamento', 'Formigamento', 'neuro', 'Paresthesia', 'geral', ['dormência', 'agulhadas']],
  ['perda-controle-pernas', 'Perda de xixi ou cocô nova com fraqueza nas pernas ou dormência entre as pernas', 'neuro', null, 'geral', ['dormência na região da sela', 'cauda equina', 'não seguro o xixi e as pernas fraquejam']],
  ['memoria-concentracao', 'Dificuldade de memória ou concentração', 'neuro', 'Memory impairment', 'humor', ['névoa mental', 'esquecida']],
  // músculos e articulações
  ['dor-muscular', 'Dor no corpo / músculos', 'muscular', 'Myalgia', 'dor', ['corpo doído']],
  ['dor-articular', 'Dor nas articulações', 'muscular', 'Arthralgia', 'dor', ['dor nas juntas']],
  ['dor-costas-baixa', 'Dor no meio das costas / lombar', 'muscular', 'Low back pain', 'dor', ['dor lombar']],
  ['dor-ombro', 'Dor na ponta do ombro', 'muscular', 'Shoulder pain', 'dor', ['dor no ombro']],
  ['caimbra', 'Câimbra', 'muscular', 'Muscle cramps', 'dor', ['cãibra']],
  ['dor-perna-inchada', 'Uma perna inchada, quente e doendo', 'muscular', null, 'dor', ['panturrilha inchada de um lado']],
  // pele e cabelo
  ['queda-cabelo', 'Queda de cabelo', 'pele', 'Alopecia', 'pele', ['cabelo caindo']],
  ['manchas-pele', 'Manchas escuras no rosto', 'pele', 'Melasma', 'pele', ['melasma', 'pano']],
  ['coceira-pele', 'Coceira no corpo', 'pele', 'Pruritus', 'pele', ['prurido']],
  ['pele-oleosa', 'Pele mais oleosa', 'pele', null, 'pele', ['oleosidade']],
  ['pele-amarelada', 'Pele ou olhos amarelados', 'pele', 'Jaundice', 'pele', ['icterícia']],
  // emoções
  ['tristeza', 'Tristeza', 'emocional', 'Depressivity', 'humor', ['pra baixo', 'deprê']],
  ['ansiedade', 'Ansiedade', 'emocional', 'Anxiety', 'humor', ['aflita', 'nervosa']],
  ['irritabilidade', 'Irritação / pavio curto', 'emocional', 'Irritability', 'humor', ['estressada', 'brava fácil']],
  ['choro-facil', 'Chorando com facilidade', 'emocional', null, 'humor', ['choro fácil', 'emotiva']],
  ['mudanca-humor', 'Humor mudando muito', 'emocional', 'Emotional lability', 'humor', ['oscilação de humor']],
  ['sem-prazer', 'Sem vontade de fazer o que gostava', 'emocional', 'Anhedonia', 'humor', ['desânimo', 'sem prazer']],
  ['pensamentos-morte', 'Pensamentos de se machucar ou de não querer viver', 'emocional', 'Suicidal ideation', 'crise', ['quero sumir', 'pensando em me machucar']],
  ['panico', 'Crise de pânico', 'emocional', 'Panic attack', 'humor', ['ataque de pânico']],
  // sono
  ['insonia', 'Insônia', 'sono', 'Insomnia', 'sono', ['não consigo dormir']],
  ['sono-excessivo', 'Sono demais durante o dia', 'sono', 'Excessive daytime somnolence', 'sono', ['sonolência']],
  ['suor-noturno', 'Suor à noite', 'sono', 'Night sweats', 'sono', ['acordo molhada de suor']],
  ['cansaco', 'Cansaço / falta de energia', 'sono', 'Fatigue', 'geral', ['fadiga', 'sem energia']],
  // vida sexual
  ['dor-relacao', 'Dor na relação', 'sexual', 'Dyspareunia', 'dor', ['dispareunia', 'dói no sexo']],
  ['libido-baixa', 'Pouca vontade de ter relação', 'sexual', 'Decreased libido', 'sexual', ['sem libido', 'sem tesão']],
  ['libido-alta', 'Muita vontade de ter relação', 'sexual', 'Increased libido', 'sexual', ['libido alta']],
  ['relacao-sem-protecao', 'Relação sem proteção', 'sexual', null, 'sexual', ['transei sem camisinha', 'camisinha estourou']],
  // menopausa
  ['fogachos', 'Ondas de calor (fogachos)', 'menopausa', 'Hot flashes', 'calor', ['calorão', 'fogacho']],
  ['secura-menopausa', 'Ressecamento íntimo na menopausa', 'menopausa', null, 'intimo', ['atrofia vaginal']],
  ['sono-menopausa', 'Sono ruim com calorões', 'menopausa', null, 'sono', []],
  // gravidez
  ['enjoo-gravidez', 'Enjoo na gravidez', 'gravidez', null, 'digestivo', ['enjoo matinal']],
  ['vomito-excessivo-gravidez', 'Vômito que não para na gravidez', 'gravidez', 'Hyperemesis gravidarum', 'digestivo', ['hiperêmese']],
  ['bebe-mexendo-menos', 'Bebê mexendo menos', 'gravidez', 'Decreased fetal movement', 'gravidez', ['bebê parado']],
  ['perda-liquido', 'Perda de líquido pela vagina na gravidez', 'gravidez', null, 'gravidez', ['bolsa rompeu', 'água escorrendo']],
  ['inchaco-subito-gravidez', 'Inchaço de repente no rosto e mãos na gravidez', 'gravidez', null, 'gravidez', ['pressão alta na gravidez']],
  ['contracoes', 'Contrações / barriga endurecendo', 'gravidez', null, 'gravidez', ['barriga dura', 'contração']],
  // pós-parto
  ['sangramento-pos-parto-forte', 'Sangramento forte depois do parto', 'posparto', null, 'sangramento', ['hemorragia pós-parto']],
  ['tristeza-pos-parto', 'Tristeza ou angústia depois do parto', 'posparto', null, 'humor', ['baby blues', 'depressão pós-parto']],
  ['dor-cicatriz', 'Dor, vermelhidão ou pus na cicatriz', 'posparto', null, 'dor', ['pontos inflamados', 'cesárea inflamada']],
  ['dor-amamentar', 'Dor para amamentar / mamilo rachado', 'posparto', null, 'mama', ['bico rachado']],
  // anticoncepcional
  ['esqueceu-pilula', 'Esqueci de tomar a pílula', 'contraceptivo', null, 'pilula', ['esqueci a pílula']],
  ['vomitou-pilula', 'Vomitei ou tive diarreia logo depois da pílula', 'contraceptivo', null, 'pilula', []],
  ['escape-metodo', 'Escape com o método', 'contraceptivo', null, 'sangramento', ['escape do implante', 'escape do DIU']],
  ['fio-diu', 'Não sinto o fio do DIU / sinto o DIU', 'contraceptivo', null, 'metodo', ['fio do diu', 'diu saiu do lugar']],
  ['dor-implante', 'Dor ou vermelhidão no local do implante', 'contraceptivo', null, 'metodo', ['braço do implante doendo']],
  ['dor-perna-pilula', 'Dor e inchaço numa perna usando hormônio', 'contraceptivo', null, 'dor', []],
  // geral
  ['febre', 'Febre', 'geral', 'Fever', 'febre', ['temperatura alta', 'calafrio']],
  ['falta-ar', 'Falta de ar', 'geral', 'Dyspnea', 'geral', ['sem fôlego']],
  ['dor-peito', 'Dor no peito', 'geral', 'Chest pain', 'dor', ['aperto no peito']],
  ['palpitacao', 'Coração disparado', 'geral', 'Palpitations', 'geral', ['taquicardia', 'palpitação']],
  ['fraqueza', 'Fraqueza', 'geral', 'Generalized weakness', 'geral', ['moleza', 'sem força']],
  ['palidez', 'Palidez', 'geral', 'Pallor', 'geral', ['branca demais']],
  ['sede-excessiva', 'Muita sede', 'geral', 'Polydipsia', 'geral', ['sede o tempo todo']],
  ['hematomas-faceis', 'Manchas roxas com facilidade', 'geral', 'Bruising susceptibility', 'geral', ['roxos sem bater', 'hematoma fácil']],
  ['sangramento-nariz', 'Sangramento pelo nariz frequente', 'geral', 'Epistaxis', 'geral', ['sangue no nariz', 'epistaxe']],
];

/* Perguntas complementares. tipo: sn (sim/não) · escala (0–10) · escolha · varias · dias · texto.
   "se": só pergunta se a resposta de outra pergunta bate (condicional). "urg": a resposta "sim" vira sinal
   para o motor de segurança (o motor decide, não a pergunta). */
export const PERGUNTAS = {
  intensidade: { t: 'De 0 a 10, quanto está incomodando?', tipo: 'escala' },
  comecou: { t: 'Quando começou?', tipo: 'escolha', op: ['Hoje', 'Ontem', '2 a 3 dias', 'Uma semana', 'Mais de uma semana', 'Mais de um mês'] },
  evolucao: { t: 'Está melhorando ou piorando?', tipo: 'escolha', op: ['Melhorando', 'Igual', 'Piorando'] },
  ja_teve: { t: 'Isso já aconteceu antes?', tipo: 'sn' },
  // corrimento
  cor: { t: 'Qual é a cor?', tipo: 'escolha', op: ['Transparente', 'Branco', 'Acinzentado', 'Amarelado', 'Esverdeado', 'Marrom / com sangue'] },
  consistencia: { t: 'Como ele é?', tipo: 'escolha', op: ['Elástico (clara de ovo)', 'Cremoso', 'Em grumos (tipo nata)', 'Líquido / ralo', 'Com bolhas'] },
  quantidade: { t: 'E a quantidade?', tipo: 'escolha', op: ['Pouca', 'Normal pra mim', 'Mais que o normal', 'Muita'] },
  odor: { t: 'Tem cheiro diferente do normal?', tipo: 'sn' },
  odor_pos: { t: 'O cheiro piora depois da relação ou da menstruação?', tipo: 'sn', se: ['odor', 'sim'] },
  coceira: { t: 'Tem coceira?', tipo: 'sn' },
  ardencia: { t: 'Tem ardência?', tipo: 'sn' },
  dor_pelvica: { t: 'Sente dor no pé da barriga?', tipo: 'sn', urg: true },
  dor_urinar: { t: 'Dói ou arde ao fazer xixi?', tipo: 'sn' },
  parceiro_sintoma: { t: 'Quem se relaciona com você tem algum sintoma?', tipo: 'escolha', op: ['Sim', 'Não', 'Não sei', 'Prefiro não dizer'] },
  // sangramento
  absorventes: { t: 'Precisa trocar o absorvente (ou esvaziar o coletor) a cada 1 hora ou menos?', tipo: 'sn', urg: true },
  coagulo_grande: { t: 'Saem coágulos maiores que uma moeda de 1 real?', tipo: 'sn' },
  tontura_sangue: { t: 'Está com tontura, fraqueza ou sensação de desmaio?', tipo: 'sn', urg: true },
  pode_gravida: { t: 'Existe chance de você estar grávida?', tipo: 'escolha', op: ['Sim', 'Não', 'Não sei'], urg: true },
  dias_sangrando: { t: 'Há quantos dias está sangrando?', tipo: 'dias' },
  sangra_relacao: { t: 'O sangramento aparece depois da relação?', tipo: 'sn' },
  // dor
  local_dor: { t: 'Onde dói?', tipo: 'escolha', op: ['Pé da barriga, no meio', 'Pé da barriga, do lado direito', 'Pé da barriga, do lado esquerdo', 'Costas', 'Na relação', 'Outro lugar'] },
  tipo_dor: { t: 'Como é a dor?', tipo: 'escolha', op: ['Cólica (vai e volta)', 'Pontada', 'Constante', 'Em peso', 'Queimação'] },
  subita: { t: 'Começou de repente e muito forte?', tipo: 'sn', urg: true },
  piora_mexer: { t: 'Piora ao se mexer ou ao apertar a barriga?', tipo: 'sn' },
  // triagem em UMA tela: cada opção marcada vira a resposta "sim" da pergunta de alerta correspondente (exp);
  // as não marcadas viram "não". Assim ela não recebe quatro perguntas assustadoras seguidas.
  sinais_dor: { t: 'Junto com a dor, está acontecendo algum destes agora?', tipo: 'varias', urg: true, nenhum: 'Nenhum destes',
    op: ['Começou de repente e está muito forte', 'Tontura ou sensação de desmaio', 'Dor na ponta do ombro', 'Febre ou calafrio', 'Enjoo forte ou vômito', 'Sangramento forte', 'Falta de ar'],
    exp: { 'Começou de repente e está muito forte': 'subita', 'Tontura ou sensação de desmaio': 'tontura_sangue', 'Dor na ponta do ombro': 'dor_ombro', 'Febre ou calafrio': 'febre_junto', 'Enjoo forte ou vômito': 'vomito_junto', 'Sangramento forte': 'sangra_forte', 'Falta de ar': 'falta_ar' } },
  vomito_junto: { t: 'Está com enjoo forte ou vômito junto?', tipo: 'sn', urg: true, se: ['subita', 'sim'] },
  dor_ombro: { t: 'Sente dor na ponta do ombro?', tipo: 'sn', urg: true, se: ['subita', 'sim'] },
  febre_junto: { t: 'Está com febre, calafrio ou se sentindo quente e gelada?', tipo: 'sn', urg: true },
  remedio_alivia: { t: 'O remédio que você costuma usar alivia?', tipo: 'escolha', op: ['Sim', 'Pouco', 'Não', 'Não tomei'] },
  atrapalha: { t: 'Atrapalha suas atividades (trabalho, estudo, dormir)?', tipo: 'sn' },
  dor_ciclica: { t: 'Essa dor costuma vir na época da menstruação?', tipo: 'escolha', op: ['Sim', 'Não', 'Não reparei'] },
  dor_progressiva: { t: 'Ela está ficando mais forte a cada mês?', tipo: 'escolha', op: ['Sim', 'Não', 'Não sei'] },
  // cabeça
  regiao_cabeca: { t: 'Em que parte da cabeça?', tipo: 'escolha', op: ['Um lado', 'Os dois lados', 'Testa', 'Nuca', 'Em volta dos olhos'] },
  tipo_cabeca: { t: 'Ela é…', tipo: 'escolha', op: ['Latejante (pulsa)', 'Em aperto / pressão', 'Pontada', 'Constante'] },
  duracao_cabeca: { t: 'Quanto tempo dura?', tipo: 'escolha', op: ['Menos de 1 hora', 'Algumas horas', 'O dia todo', 'Mais de 1 dia'] },
  nausea_junto: { t: 'Vem com enjoo?', tipo: 'sn' },
  luz_incomoda: { t: 'A luz ou o barulho incomodam?', tipo: 'sn' },
  visao_junto: { t: 'Tem alteração na visão (pontos de luz, borrado, visão dupla)?', tipo: 'sn' },
  fraqueza_lado: { t: 'Algum lado do corpo ou do rosto ficou fraco, dormente ou torto?', tipo: 'sn', urg: true },
  fala_confusa: { t: 'Está com dificuldade para falar, andar, se equilibrar ou lembrar das coisas?', tipo: 'sn', urg: true },
  pior_vida: { t: 'Começou de repente e é a pior dor de cabeça da sua vida?', tipo: 'sn', urg: true },
  piora_tosse: { t: 'Piora ao tossir, espirrar ou se abaixar?', tipo: 'sn' },
  // urinário
  frequencia_xixi: { t: 'Está fazendo xixi muito mais vezes?', tipo: 'sn' },
  sangue_xixi: { t: 'Viu sangue no xixi?', tipo: 'sn' },
  dor_costas_lado: { t: 'Dói nas costas, de um lado, na altura dos rins?', tipo: 'sn', urg: true },
  confusa_sonolenta: { t: 'Está confusa, muito sonolenta ou com dificuldade de falar?', tipo: 'sn', urg: true },
  // mama
  mama_lado: { t: 'Em qual seio?', tipo: 'escolha', op: ['Direito', 'Esquerdo', 'Os dois'] },
  mama_ciclo: { t: 'Piora antes da menstruação e melhora depois?', tipo: 'sn' },
  mama_caroco_tempo: { t: 'O caroço continua lá depois da menstruação?', tipo: 'escolha', op: ['Sim', 'Não', 'Ainda não sei'] },
  amamentando_agora: { t: 'Você está amamentando?', tipo: 'sn' },
  // digestivo
  consegue_beber: { t: 'Consegue beber água e manter no estômago?', tipo: 'sn', urg: true },
  vezes_dia: { t: 'Quantas vezes hoje?', tipo: 'escolha', op: ['1 a 2', '3 a 5', 'Mais de 5'] },
  // pele/geral
  onde_pele: { t: 'Onde aparece mais?', tipo: 'texto' },
  temperatura: { t: 'Mediu a temperatura? Quanto deu?', tipo: 'escolha', op: ['Não medi', 'Até 37,7 °C', '37,8 a 38,9 °C', '39 °C ou mais'] },
  // humor
  dias_assim: { t: 'Há quantos dias você se sente assim?', tipo: 'escolha', op: ['Só hoje', 'Alguns dias', 'Mais de 2 semanas'] },
  fase_ciclo_humor: { t: 'Costuma piorar perto da menstruação?', tipo: 'escolha', op: ['Sim', 'Não', 'Não reparei'] },
  apoio: { t: 'Tem alguém com quem você possa conversar hoje?', tipo: 'sn' },
  seguranca: { t: 'Você está pensando em se machucar agora?', tipo: 'sn', urg: true },
  // sono
  horas_sono: { t: 'Quantas horas dormiu na última noite?', tipo: 'escolha', op: ['Menos de 4', '4 a 6', '6 a 8', 'Mais de 8'] },
  // sexual
  quando_relacao: { t: 'Quando foi?', tipo: 'escolha', op: ['Hoje', 'Ontem', '2 a 3 dias', '4 a 5 dias', 'Mais de 5 dias'] },
  // calor
  calor_vezes: { t: 'Quantas ondas de calor por dia?', tipo: 'escolha', op: ['1 a 3', '4 a 10', 'Mais de 10'] },
  // gravidez
  semanas: { t: 'De quantas semanas você está?', tipo: 'dias' },
  liquido_cor: { t: 'O líquido é…', tipo: 'escolha', op: ['Transparente', 'Esverdeado / marrom', 'Com sangue', 'Não sei'], urg: true },
  // pílula / método
  horas_atraso_pilula: { t: 'Quanto tempo passou do horário?', tipo: 'escolha', op: ['Menos de 12 horas', 'De 12 a 24 horas', 'Mais de 24 horas / pulei um dia'] },
  qual_semana_cartela: { t: 'Em que semana da cartela você está?', tipo: 'escolha', op: ['1ª semana', '2ª semana', '3ª semana', 'Pausa', 'Uso contínuo'] },
  relacao_ultimos_dias: { t: 'Teve relação sem camisinha nos últimos 5 dias?', tipo: 'sn' },
  local_vermelho: { t: 'O local está vermelho, quente ou com pus?', tipo: 'sn' },
};

/* conjuntos: a ordem é a ordem de preferência; o motor ainda pula o que já foi respondido e escolhe
   no máximo poucas perguntas por vez (não mostra o questionário inteiro). */
export const CONJUNTOS = {
  intimo: ['intensidade', 'comecou', 'coceira', 'ardencia', 'dor_urinar', 'evolucao', 'ja_teve'],
  corrimento: ['cor', 'consistencia', 'odor', 'odor_pos', 'quantidade', 'coceira', 'ardencia', 'dor_pelvica', 'febre_junto', 'dor_urinar', 'comecou', 'evolucao', 'ja_teve', 'parceiro_sintoma'],
  sangramento: ['absorventes', 'tontura_sangue', 'pode_gravida', 'coagulo_grande', 'dias_sangrando', 'sangra_relacao', 'dor_pelvica', 'evolucao', 'ja_teve'],
  dor: ['intensidade', 'sinais_dor', 'local_dor', 'tipo_dor', 'piora_mexer', 'pode_gravida', 'remedio_alivia', 'atrapalha', 'dor_ciclica', 'dor_progressiva', 'comecou', 'evolucao', 'ja_teve'],
  cabeca: ['intensidade', 'pior_vida', 'fraqueza_lado', 'fala_confusa', 'visao_junto', 'regiao_cabeca', 'tipo_cabeca', 'duracao_cabeca', 'nausea_junto', 'luz_incomoda', 'piora_tosse', 'comecou', 'evolucao', 'ja_teve'],
  urinario: ['intensidade', 'febre_junto', 'dor_costas_lado', 'confusa_sonolenta', 'frequencia_xixi', 'sangue_xixi', 'comecou', 'evolucao', 'ja_teve'],
  mama: ['intensidade', 'mama_lado', 'febre_junto', 'mama_ciclo', 'mama_caroco_tempo', 'amamentando_agora', 'comecou', 'evolucao'],
  digestivo: ['intensidade', 'consegue_beber', 'vezes_dia', 'dor_pelvica', 'pode_gravida', 'comecou', 'evolucao'],
  pele: ['intensidade', 'onde_pele', 'comecou', 'evolucao', 'ja_teve'],
  geral: ['intensidade', 'comecou', 'evolucao', 'ja_teve'],
  febre: ['temperatura', 'dor_pelvica', 'dor_urinar', 'dor_costas_lado', 'comecou', 'evolucao'],
  humor: ['intensidade', 'dias_assim', 'fase_ciclo_humor', 'apoio', 'evolucao'],
  crise: ['seguranca', 'apoio'],
  sono: ['horas_sono', 'dias_assim', 'evolucao'],
  sexual: ['quando_relacao', 'pode_gravida'],
  calor: ['calor_vezes', 'intensidade', 'atrapalha', 'evolucao'],
  gravidez: ['semanas', 'liquido_cor', 'dor_pelvica', 'intensidade', 'comecou'],
  menstrual: ['dias_sangrando', 'pode_gravida', 'relacao_ultimos_dias', 'evolucao'],
  pilula: ['horas_atraso_pilula', 'qual_semana_cartela', 'relacao_ultimos_dias'],
  metodo: ['local_vermelho', 'febre_junto', 'dor_pelvica', 'comecou'],
};
