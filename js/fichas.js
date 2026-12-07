/* Fichas: cada tipo de compromisso ganha perguntas próprias (opcionais) e avisos com a cara dele.
   "Cortar o cabelo" → qual serviço, qual corte, vai pintar? · "Unha" → mãos ou pés, francesinha ou cor lisa…
   As respostas ficam no lembrete (campo `ficha: { tipo, v: { campo: valor } }`), aparecem na tela do lembrete
   e entram nas notificações ("Daqui a 30 min: francesinha nas mãos 💅").

   Gênero: {g:lindo|linda|incrível} escolhe pela forma de tratamento da ficha da pessoa (m, f ou neutro).
   Valores: {v:campo} vira a resposta; [[campo| texto ]] só aparece se a pessoa respondeu aquele campo.
   Tudo é local (sem rede) e pode ser testado sem tela. */

const sem = (s) => String(s || '').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '');

/* campos: um = escolhe 1 · multi = escolhe vários · texto · num */
const T = [
  {
    k: 'cinema', nome: 'Cinema', emoji: '🍿', ic: 'ticket', g: ['#FF9A3D', '#E8590C'], cat: 'compromisso',
    re: /\b(cinema|cineminha|filme no cinema|sessao de cinema|assistir (o )?filme)\b/,
    campos: [], // o cinema tem a ficha própria do ingresso (cartazes, cinema, sala, cadeiras)
    tit: { m60: '🍿 Cineminha daqui a 1 hora', m30: '🍿 Falta pouco pro filme', m20: '🎬 Hora de ir pro cinema', m0: '🎬 Vai começar!', after: '🍿 E aí, o filme?' },
    avisos: {
      m60: ['Daqui a 1h tem cinema[[filme|: {v:filme}]] 🍿 Já separou o ingresso?', 'Cineminha chegando! [[filme|{v:filme} ]][[h|às {v:h} ]]🎬 Vai {g:arrumado|arrumada|com calma} que a pipoca te espera.', 'Falta 1 hora pro filme[[filme| {v:filme}]]. Bora sair com folga pra não perder os trailers 😄'],
      m30: ['Falta meia hora! Já preparou a pipoca? 🍿[[local| Te vejo no {v:local}.]]', 'Cineminha em 30 min[[sala| · sala {v:sala}]]. Celular carregado e ingresso na mão 🎟️', 'Meia hora pro filme[[filme| {v:filme}]]! Vai ser bom demais 🎬'],
      m20: ['20 minutinhos pro filme! Se ainda não saiu, sai agora 🏃', 'Falta pouco! Fila da pipoca costuma demorar, hein 🍿', 'Quase lá: 20 min pro filme[[filme| {v:filme}]] 🎬'],
      m0: ['Luz apagando! Bom filme 🍿 Celular no silencioso, combinado?', 'Começou! Aproveita[[filme| {v:filme}]] 🎬', 'É agora! Bom filme e boa pipoca 🍿'],
      after: ['E aí, o filme foi bom? Conta pra mim e marca como feito 🍿', 'Gostou do filme? Marca como feito que eu anoto pra vocês 🎬'],
    },
  },
  {
    k: 'show', nome: 'Show / teatro', emoji: '🎭', ic: 'ticket', g: ['#B266FF', '#6A2BD9'], cat: 'compromisso',
    re: /\b(show|teatro|espetaculo|peca|musical|stand.?up|concerto|festival|opera|ballet|apresentacao de danca)\b/,
    campos: [
      { k: 'atracao', l: 'Quem / o quê', tipo: 'texto', ph: 'Ex.: Coldplay, peça O Auto da Compadecida' },
      { k: 'local', l: 'Onde', tipo: 'texto', ph: 'Ex.: Allianz Parque, Teatro Municipal' },
      { k: 'setor', l: 'Setor / cadeira', tipo: 'texto', ph: 'Ex.: Pista premium, fileira F' },
      { k: 'ingressos', l: 'Ingressos', tipo: 'num', min: 1, max: 20 },
    ],
    tit: { m60: '🎤 Show daqui a 1 hora', m30: '🎶 Falta meia hora', m0: '🎭 Vai começar!' },
    avisos: {
      m60: ['Daqui a 1h[[atracao|: {v:atracao}]] 🎶 Ingresso e documento na bolsa?', 'Falta 1 hora! [[local|Chega no {v:local} com folga, ]]entrada de show sempre tem fila 😉'],
      m30: ['Meia hora pra[[atracao| {v:atracao}]]! Bateria carregada pra filmar tudo 📱', 'Falta pouco! [[setor|Seu lugar: {v:setor}. ]]Vai ser inesquecível ✨'],
      m20: ['20 min! Se ainda não saiu, corre 🏃', 'Quase na hora[[atracao| de {v:atracao}]] 🎶'],
      m0: ['Começou! Curte cada segundo 🎤', 'É agora! Aproveita o show ✨'],
      after: ['Como foi? Aposto que foi incrível. Marca como feito 🎶', 'E aí, valeu a pena? Marca como feito ✨'],
    },
  },
  {
    k: 'jogo', nome: 'Jogo no estádio', emoji: '🏟️', ic: 'ball', g: ['#3DDC84', '#0F8F4E'], cat: 'compromisso',
    re: /\b(jogo d[oa]|jogo no estadio|estadio|arena|ver o jogo|assistir o jogo|clássico|classico)\b/,
    campos: [
      { k: 'jogo', l: 'Jogo', tipo: 'texto', ph: 'Ex.: Flamengo x Palmeiras' },
      { k: 'local', l: 'Estádio', tipo: 'texto', ph: 'Ex.: Maracanã' },
      { k: 'setor', l: 'Setor', tipo: 'texto', ph: 'Ex.: Norte, cadeira 12' },
    ],
    avisos: {
      m60: ['Daqui a 1h tem jogo[[jogo|: {v:jogo}]] ⚽ Camisa do time separada?', 'Falta 1 hora! Estádio enche cedo, sai com folga 🏟️'],
      m30: ['Meia hora pro jogo! Ingresso e documento na mão 🎟️', 'Bora que o time precisa de você na arquibancada 📣'],
      m20: ['20 min pra bola rolar! ⚽', 'Quase lá! [[setor|Setor {v:setor}. ]]Bom jogo 📣'],
      m0: ['Bola rolando! Bom jogo ⚽', 'Começou! Grita gol por mim 📣'],
      after: ['E aí, ganhou? Marca como feito ⚽', 'Como foi o jogo? Marca como feito 📣'],
    },
  },
  {
    k: 'barbeiro', nome: 'Barbearia', emoji: '💈', ic: 'razor', g: ['#5B6CFF', '#2632B8'], cat: 'beleza',
    re: /\b(barbeiro|barbearia|barba|cortar o cabelo|corte de cabelo|cabelo)\b/, soPara: 'm',
    campos: [
      { k: 'servico', l: 'O que vai fazer?', tipo: 'multi', ops: ['Corte', 'Barba', 'Pezinho', 'Sobrancelha', 'Luzes / nevou', 'Platinado', 'Hidratação'] },
      { k: 'estilo', l: 'Qual corte?', tipo: 'um', ops: ['Degradê', 'Social', 'Navalhado', 'Na tesoura', 'Moicano', 'Low fade', 'Mid fade', 'Corte do momento'] },
      { k: 'pro', l: 'Com quem', tipo: 'texto', ph: 'Nome do barbeiro (opcional)' },
    ],
    tit: { m30: '💈 Falta meia hora', m0: '💈 Hora do trato!' },
    avisos: {
      m60: ['Daqui a 1h tem barbearia[[estilo| ({v:estilo})]] 💈 Vai sair de lá outra pessoa 😎', 'Falta 1 hora pro corte! [[pro|O {v:pro} te espera. ]]Leva uma foto de referência 📸'],
      m30: ['Falta meia hora pro {v:servico|trato no visual} 💈 Daqui a pouco você vai ficar ainda mais {g:bonito|bonita|estiloso}.', 'Meia hora! [[estilo|{v:estilo} hoje? ]]Vai ficar na régua 😎'],
      m20: ['20 min pra barbearia! Não atrasa que a cadeira não espera 💈', 'Bora, que o corte novo tá te chamando 😎'],
      m0: ['Hora do corte! Sai de lá na régua 💈', 'É agora! Capricha no visual 😎'],
      after: ['Ficou na régua? 😎 Marca como feito', 'E aí, curtiu o corte? Marca como feito 💈'],
    },
  },
  {
    k: 'cabelo', nome: 'Cabelo', emoji: '💇', ic: 'hairdryer', g: ['#FF8FB8', '#D9367A'], cat: 'beleza',
    re: /\b(cabelo|cabeleireir[ao]|salao|escova|progressiva|hidratacao|luzes|mechas|tintura|pintar o cabelo|retoque|alisamento|botox capilar|corte|tranca|tranças|trancas|penteado|reconstrucao|cauterizacao|babyliss|selagem|morena iluminada)\b/,
    campos: [
      { k: 'servico', l: 'O que vai fazer?', tipo: 'multi', ops: ['Corte', 'Pintar / coloração', 'Luzes / mechas', 'Escova', 'Progressiva', 'Hidratação', 'Botox capilar', 'Penteado', 'Tranças', 'Retoque da raiz'] },
      { k: 'corte', l: 'Qual corte ou cor?', tipo: 'texto', ph: 'Ex.: Chanel, repicado, ruivo acobreado' },
      { k: 'pro', l: 'Com quem', tipo: 'texto', ph: 'Nome do(a) cabeleireiro(a) (opcional)' },
    ],
    tit: { m30: '💇 Falta meia hora', m0: '💇 Hora do salão!' },
    avisos: {
      m60: ['Daqui a 1h tem salão[[servico|: {v:servico}]] 💇 Já separou a foto de referência?', 'Falta 1 hora pro cabelo novo! [[corte|{v:corte}, que escolha 😍 ]]'],
      m30: ['Falta meia hora pra você fazer aquele {v:corte|cabelo} {g:lindo|lindo|lindo} 💇', 'Meia hora pro salão! Daqui a pouco você vai ficar ainda mais {g:bonito|linda|incrível} ✨', '30 min! [[pro|{v:pro} te espera. ]]Sai com folga 💇'],
      m20: ['20 min pro salão! Bora que a cadeira tá te esperando 💇', 'Quase na hora[[servico| de {v:servico}]] ✨'],
      m0: ['É agora! Aproveita esse momento só seu 💆', 'Hora do salão! Vai sair de lá {g:poderoso|poderosa|incrível} ✨'],
      after: ['E aí, ficou {g:lindo|linda|incrível}? 😍 Marca como feito', 'Amou o resultado? Marca como feito 💇'],
    },
  },
  {
    k: 'unha', nome: 'Unha', emoji: '💅', ic: 'nailpolish', g: ['#FF7EB3', '#E0457F'], cat: 'beleza',
    re: /\b(unha|unhas|manicure|pedicure|esmalte|francesinha|alongamento de unha|fibra de vidro|blindagem|nail|podologa|podologia)\b/,
    campos: [
      { k: 'onde', l: 'Onde?', tipo: 'um', ops: ['Mãos', 'Pés', 'Mãos e pés'] },
      { k: 'estilo', l: 'Vai fazer o quê?', tipo: 'um', ops: ['Francesinha', 'Só uma base', 'Cor lisa', 'Decorada / nail art', 'Esmaltação em gel', 'Alongamento', 'Blindagem', 'Spa dos pés'] },
      { k: 'cor', l: 'Cor', tipo: 'texto', ph: 'Ex.: vermelho, nude, rosa bebê' },
    ],
    tit: { m30: '💅 Falta meia hora', m0: '💅 Hora da unha!' },
    avisos: {
      m60: ['Daqui a 1h: unha[[onde| ({v:onde})]] 💅 Já escolheu a cor?', 'Falta 1 hora pra unha! [[estilo|{v:estilo} hoje? Vai ficar um luxo ✨]]'],
      m30: ['Meia hora pra unha! [[estilo|{v:estilo}[[cor| {v:cor}]] vai ficar um arraso 💅]]', 'Falta meia hora! Francesinha ou só uma base? Decide no caminho 😄', '30 min pras unhas[[onde| ({v:onde})]] 💅'],
      m20: ['20 min! Vai de sandália se for fazer o pé 😉', 'Quase na hora da unha 💅'],
      m0: ['Hora da unha! Relaxa e aproveita 💅', 'É agora! Mãos de {g:rei|rainha|realeza} ✨'],
      after: ['Ficou linda a unha? 💅 Marca como feito', 'E aí, amou a cor? Marca como feito ✨'],
    },
  },
  {
    k: 'sobrancelha', nome: 'Sobrancelha / cílios', emoji: '👁️', ic: 'eye', g: ['#C77DFF', '#8B3FD9'], cat: 'beleza',
    re: /\b(sobrancelha|cilios|design de sobrancelha|henna|micropigmentacao|lash|brow|extensao de cilios)\b/,
    campos: [{ k: 'servico', l: 'O que vai fazer?', tipo: 'multi', ops: ['Design', 'Henna', 'Micropigmentação', 'Extensão de cílios', 'Lash lifting', 'Brow lamination', 'Manutenção'] }],
    avisos: {
      m60: ['Daqui a 1h: {v:servico|sobrancelha} 👁️ Olhar de capa de revista vindo aí ✨'],
      m30: ['Meia hora pro {v:servico|design}! Vai ficar com o olhar {g:marcante|marcante|marcante} 👁️', 'Falta pouco! Evita maquiagem na região, tá? 😉'],
      m20: ['20 min! Sai agora pra chegar no horário 👁️'],
      m0: ['É agora! Relaxa que vai ficar perfeito ✨'],
      after: ['Amou o resultado? Marca como feito 👁️'],
    },
  },
  {
    k: 'depilacao', nome: 'Depilação', emoji: '🪒', ic: 'spa', g: ['#F7A6C4', '#D9567F'], cat: 'beleza',
    re: /\b(depilacao|depilar|laser|cera quente|virilha|buço|buco)\b/,
    campos: [
      { k: 'metodo', l: 'Como?', tipo: 'um', ops: ['Cera', 'Laser', 'Linha', 'Luz pulsada'] },
      { k: 'areas', l: 'Áreas', tipo: 'multi', ops: ['Axilas', 'Pernas', 'Virilha', 'Buço', 'Rosto', 'Costas', 'Peito', 'Braços'] },
    ],
    avisos: {
      m60: ['Daqui a 1h: depilação[[metodo| ({v:metodo})]]. Evita sol e cremes na região hoje, combinado? 🌸'],
      m30: ['Meia hora pra depilação[[areas|: {v:areas}]]. Vai ficar {g:lisinho|lisinha|lisinho} ✨'],
      m20: ['20 min! Roupa larguinha ajuda depois 😉'],
      m0: ['É agora! Respira que passa rapidinho 🌸'],
      after: ['Tudo certo? Marca como feito ✨'],
    },
  },
  {
    k: 'massagem', nome: 'Massagem / spa', emoji: '💆', ic: 'lotus', g: ['#6FD3C4', '#1E9E8E'], cat: 'beleza',
    re: /\b(massagem|massagista|spa|drenagem|relaxante|pedras quentes|shiatsu|quick massage|reflexologia|day spa)\b/,
    campos: [
      { k: 'tipo', l: 'Qual massagem?', tipo: 'um', ops: ['Relaxante', 'Modeladora', 'Drenagem linfática', 'Pedras quentes', 'Shiatsu', 'Desportiva', 'Quick massage', 'Reflexologia'] },
      { k: 'duracao', l: 'Duração (min)', tipo: 'num', min: 15, max: 240, passo: 15 },
    ],
    tit: { m30: '💆 Falta meia hora', m0: '💆 Hora de relaxar' },
    avisos: {
      m60: ['Daqui a 1h: massagem[[tipo| {v:tipo}]] 💆 Você merece esse cuidado.', 'Falta 1 hora pro seu momento de paz 🌿'],
      m30: ['Meia hora pra massagem! Bebe uma água e vai sem pressa 💆', 'Falta pouco pra relaxar de verdade 🌿[[duracao| São {v:duracao} min só seus.]]'],
      m20: ['20 min! Deixa o celular de lado hoje, tá? 🌿'],
      m0: ['É agora! Respira fundo e aproveita cada minuto 💆'],
      after: ['Saiu {g:renovado|renovada|renovado(a)}? 🌿 Marca como feito', 'Que tal? Corpo leve? Marca como feito 💆'],
    },
  },
  {
    k: 'estetica', nome: 'Estética', emoji: '✨', ic: 'sparkle', g: ['#FFB1C8', '#E0577F'], cat: 'beleza',
    re: /\b(estetica|limpeza de pele|peeling|botox|preenchimento|harmonizacao|microagulhamento|esteticista|maquiagem|make|maquiadora)\b/,
    campos: [
      { k: 'proc', l: 'Procedimento', tipo: 'multi', ops: ['Limpeza de pele', 'Peeling', 'Botox', 'Preenchimento', 'Microagulhamento', 'Maquiagem', 'Avaliação'] },
      { k: 'ocasiao', l: 'Pra alguma ocasião?', tipo: 'texto', ph: 'Ex.: casamento da prima' },
    ],
    avisos: {
      m60: ['Daqui a 1h: {v:proc|cuidado com a pele} ✨ Vai de rosto limpinho.', 'Falta 1 hora pro seu momento de autocuidado ✨'],
      m30: ['Meia hora! Vai arrasar[[ocasiao| em {v:ocasiao}]] ✨', 'Falta pouco[[proc|: {v:proc}]]! Vai ficar {g:incrível|maravilhosa|incrível} ✨'],
      m20: ['20 min! Sai agora pra não correr 😉'],
      m0: ['É agora! Aproveita ✨'],
      after: ['E aí, gostou? Marca como feito ✨'],
    },
  },
  {
    k: 'tatuagem', nome: 'Tatuagem / piercing', emoji: '🖋️', ic: 'pencil', g: ['#444C5C', '#1D222C'], cat: 'beleza',
    re: /\b(tatuagem|tattoo|tatuar|piercing|tatuador)\b/,
    campos: [
      { k: 'onde', l: 'Onde no corpo', tipo: 'texto', ph: 'Ex.: antebraço' },
      { k: 'desenho', l: 'Desenho', tipo: 'texto', ph: 'Ex.: rosa fineline' },
      { k: 'sessao', l: 'Sessão', tipo: 'um', ops: ['Primeira', 'Continuação', 'Retoque'] },
    ],
    avisos: {
      m60: ['Daqui a 1h: tattoo[[desenho| ({v:desenho})]] 🖋️ Come bem antes, ajuda a aguentar.'],
      m30: ['Meia hora! Roupa que deixa [[onde|o {v:onde} ]]livre 😉', 'Falta pouco pra arte nova 🖋️'],
      m20: ['20 min! Bebe água e vai tranquilo 🖋️'],
      m0: ['É agora! Respira que fica linda 🖋️'],
      after: ['Ficou top? Lembra dos cuidados com a pele 🖋️ Marca como feito'],
    },
  },
  {
    k: 'dentista', nome: 'Dentista', emoji: '🦷', ic: 'tooth', g: ['#5AC8FA', '#1C7ED6'], cat: 'saude',
    re: /\b(dentista|odonto|ortodont|aparelho|canal|limpeza dos dentes|clareamento|extracao|siso|implante dentario)\b/,
    campos: [
      { k: 'proc', l: 'Pra quê?', tipo: 'multi', ops: ['Avaliação', 'Limpeza', 'Manutenção do aparelho', 'Restauração', 'Canal', 'Extração / siso', 'Clareamento', 'Implante'] },
      { k: 'pagto', l: 'Como', tipo: 'um', ops: ['Convênio', 'Particular', 'SUS'] },
    ],
    avisos: {
      m60: ['Daqui a 1h: dentista[[proc| ({v:proc})]] 🦷 Escova os dentes antes, tá?', 'Falta 1 hora pro dentista! Escova os dentes e vai com calma 🦷'],
      m30: ['Meia hora pro dentista 🦷 Sorriso {g:lindo|lindo|lindo} vindo aí!', 'Falta pouco! Documento e carteirinha na bolsa 🦷'],
      m20: ['20 min! Vai tranquilo, vai dar tudo certo 🦷'],
      m0: ['É agora! Coragem que já já acaba 🦷'],
      after: ['Tudo certo no dentista? Marca como feito 🦷'],
    },
  },
  {
    k: 'medico', nome: 'Consulta médica', emoji: '🩺', ic: 'stethoscope', g: ['#4BD88B', '#16A35A'], cat: 'saude',
    re: /\b(medic[oa]|consulta|clinica|cardiologista|dermato|ginecolog|urologista|pediatra|ortopedista|oftalmo|psiquiatra|endocrino|neurologista|otorrino|nutricionista|fisioterapia|fisio|retorno)\b/,
    campos: [
      { k: 'esp', l: 'Especialidade', tipo: 'texto', ph: 'Ex.: dermatologista' },
      { k: 'pagto', l: 'Como', tipo: 'um', ops: ['Convênio', 'Particular', 'SUS'] },
      { k: 'duvidas', l: 'O que perguntar', tipo: 'texto', ph: 'Ex.: dor no joelho, renovar receita' },
    ],
    avisos: {
      m60: ['Daqui a 1h: consulta[[esp| com {v:esp}]] 🩺 Documento e carteirinha na bolsa?', 'Falta 1 hora! [[duvidas|Não esquece de perguntar: {v:duvidas}. ]]🩺'],
      m30: ['Meia hora pra consulta 🩺 Cuidar da saúde é cuidar de você 💚', 'Falta pouco! Leva os exames antigos, ajudam muito 🩺'],
      m20: ['20 min! Sai agora pra não perder o encaixe 🩺'],
      m0: ['É agora! Fala tudo que você sente, sem vergonha 💚'],
      after: ['Como foi a consulta? Marca como feito 💚'],
    },
  },
  {
    k: 'exame', nome: 'Exame', emoji: '🧪', ic: 'microscope', g: ['#4FC3F7', '#0277BD'], cat: 'saude',
    re: /\b(exame|coleta|laboratorio|ultrassom|ressonancia|tomografia|raio.?x|mamografia|endoscopia|colonoscopia|eletro|hemograma|papanicolau|preventivo)\b/,
    campos: [
      { k: 'exame', l: 'Qual exame', tipo: 'texto', ph: 'Ex.: hemograma, ultrassom' },
      { k: 'jejum', l: 'Jejum (horas)', tipo: 'num', min: 0, max: 24 },
    ],
    avisos: {
      m60: ['Daqui a 1h: exame[[exame| ({v:exame})]] 🧪 Pedido médico na bolsa?[[jejum| Jejum de {v:jejum}h, lembra!]]'],
      m30: ['Meia hora pro exame 🧪 Documento e carteirinha!', 'Falta pouco! Vai tranquilo, é rapidinho 🧪'],
      m20: ['20 min! Sai agora 🧪'],
      m0: ['É agora! Respira que é rapidinho 🧪'],
      after: ['Fez o exame? Marca como feito e anota quando sai o resultado 🧪'],
    },
  },
  {
    k: 'vacina', nome: 'Vacina', emoji: '💉', ic: 'syringe', g: ['#69DB7C', '#2B8A3E'], cat: 'saude',
    re: /\b(vacina|vacinar|dose de reforco|imunizacao)\b/,
    campos: [{ k: 'qual', l: 'Qual vacina', tipo: 'texto', ph: 'Ex.: gripe, HPV, covid' }, { k: 'dose', l: 'Dose', tipo: 'um', ops: ['1ª', '2ª', '3ª', 'Reforço', 'Única'] }],
    avisos: {
      m60: ['Daqui a 1h: vacina[[qual| da {v:qual}]] 💉 Leva o cartão de vacina!'],
      m30: ['Meia hora pra vacina! Picadinha rápida, proteção longa 💪'],
      m20: ['20 min! Bora se proteger 💉'],
      m0: ['É agora! Coragem que é rapidinho 💉'],
      after: ['Vacinou? Mandou bem 💪 Marca como feito'],
    },
  },
  {
    k: 'terapia', nome: 'Terapia', emoji: '🧠', ic: 'brain', g: ['#A78BFA', '#6D28D9'], cat: 'saude',
    re: /\b(psicolog[oa]|terapia|terapeuta|analise|psicanalise|sessao com)\b/,
    campos: [{ k: 'modo', l: 'Como', tipo: 'um', ops: ['Presencial', 'Online'] }, { k: 'falar', l: 'Quero falar sobre', tipo: 'texto', ph: 'Anote aqui (só você vê)' }],
    avisos: {
      m60: ['Daqui a 1h: sua sessão 🧠 Um tempo só seu.'],
      m30: ['Meia hora pra terapia[[modo| ({v:modo})]] 💜 Separa um cantinho tranquilo.', 'Falta pouco! Você tá cuidando de algo muito importante: você 💜'],
      m20: ['20 min! [[falar|Lembra: você queria falar sobre {v:falar}.]]'],
      m0: ['É agora! Respira e vai no seu tempo 💜'],
      after: ['Como você está? 💜 Marca como feito quando quiser'],
    },
  },
  {
    k: 'academia', nome: 'Treino', emoji: '🏋️', ic: 'dumbbell', g: ['#FF6B6B', '#C92A2A'], cat: 'saude',
    re: /\b(academia|treino|musculacao|crossfit|funcional|pilates|yoga|spinning|personal)\b/,
    campos: [{ k: 'treino', l: 'Treino de hoje', tipo: 'multi', ops: ['Peito', 'Costas', 'Pernas', 'Ombro', 'Braço', 'Abdômen', 'Cardio', 'Funcional', 'Full body', 'Alongamento'] }],
    tit: { m30: '🏋️ Falta meia hora', m0: '🏋️ Hora do treino!' },
    avisos: {
      m60: ['Daqui a 1h tem treino[[treino| de {v:treino}]] 💪 Já comeu alguma coisa?', 'Falta 1 hora! Separa a roupa e a garrafinha 🏋️'],
      m30: ['Meia hora pro treino! O {g:shape|shape|shape} agradece 💪', 'Bora que hoje é dia de {v:treino|treinar}! 🏋️'],
      m20: ['20 min! Sem desculpa hoje, hein 😄', 'Levanta do sofá que o treino te chama 💪'],
      m0: ['É agora! Bora suar 💪', 'Hora do treino! Só vai 🏋️'],
      after: ['Treino pago? 💪 Marca como feito', 'Mandou bem! Marca como feito e hidrata 💧'],
    },
  },
  {
    k: 'futebol', nome: 'Futebol / esporte', emoji: '⚽', ic: 'ball', g: ['#51CF66', '#2B8A3E'], cat: 'compromisso',
    re: /\b(futebol|pelada|society|futsal|racha|fut\b|volei|basquete|beach tennis|padel|tenis|futevolei|jiu.?jitsu|muay thai|boxe|luta|natacao)\b/,
    campos: [
      { k: 'onde', l: 'Quadra / campo', tipo: 'texto', ph: 'Ex.: Arena Society' },
      { k: 'posicao', l: 'Posição', tipo: 'um', ops: ['Goleiro', 'Zaga', 'Meio', 'Ataque', 'Coringa'] },
      { k: 'rateio', l: 'Valor por pessoa', tipo: 'texto', ph: 'Ex.: R$ 20' },
    ],
    avisos: {
      m60: ['Daqui a 1h tem jogo ⚽ Chuteira e meião na mochila?', 'Falta 1 hora! [[onde|{v:onde} te espera. ]]Aquece direitinho 💪'],
      m30: ['Meia hora pro jogo! [[rateio|Rateio: {v:rateio}. ]]⚽', 'Falta pouco! Hoje é dia de golaço ⚽'],
      m20: ['20 min! Sai agora que o time tá contando com você ⚽'],
      m0: ['Bola rolando! Bom jogo ⚽'],
      after: ['E aí, fez gol? ⚽ Marca como feito'],
    },
  },
  {
    k: 'corrida', nome: 'Corrida / pedal', emoji: '🏃', ic: 'run', g: ['#FFA94D', '#E8590C'], cat: 'saude',
    re: /\b(corrida|correr|caminhada|maratona|trilha|bike|pedal|ciclismo|meia maratona)\b/,
    campos: [{ k: 'dist', l: 'Distância (km)', tipo: 'num', min: 1, max: 200 }, { k: 'onde', l: 'Onde', tipo: 'texto', ph: 'Ex.: Parque Ibirapuera' }],
    avisos: {
      m60: ['Daqui a 1h: {v:dist|alguns} km[[onde| no {v:onde}]] 🏃 Hidrata desde já!'],
      m30: ['Meia hora! Tênis, água e protetor solar 🏃'],
      m20: ['20 min! Aquece antes de sair 🏃'],
      m0: ['É agora! Bom treino 🏃'],
      after: ['Quantos km saíram? 🏃 Marca como feito'],
    },
  },
  {
    k: 'restaurante', nome: 'Restaurante', emoji: '🍽️', ic: 'utensils', g: ['#FFA94D', '#D9480F'], cat: 'compromisso',
    re: /\b(restaurante|jantar|janta fora|almoco fora|almocar|rodizio|churrascaria|pizzaria|hamburgueria|sushi|barzinho|happy hour|bar com)\b/,
    campos: [
      { k: 'lugar', l: 'Onde', tipo: 'texto', ph: 'Ex.: Outback do shopping' },
      { k: 'pessoas', l: 'Pessoas', tipo: 'num', min: 1, max: 40 },
      { k: 'reserva', l: 'Tem reserva?', tipo: 'um', ops: ['Sim', 'Não'] },
    ],
    avisos: {
      m60: ['Daqui a 1h: {v:lugar|jantar fora} 🍽️ Já tá com fome? 😋', 'Falta 1 hora![[reserva| Reserva: {v:reserva}.]] Bora comer bem 🍽️'],
      m30: ['Meia hora pro {v:lugar|restaurante}! Vai com fome 😋', 'Falta pouco! Mesa pra {v:pessoas|vocês} te esperando 🍽️'],
      m20: ['20 min! Sai agora pra não perder a reserva 🍽️'],
      m0: ['Hora de comer bem! Bom apetite 😋'],
      after: ['Tava bom? 😋 Marca como feito'],
    },
  },
  {
    k: 'encontro', nome: 'Encontro', emoji: '💘', ic: 'heart', g: ['#FF6B8B', '#D6336C'], cat: 'compromisso',
    re: /\b(encontro|date|saida com|sair com|namorad[oa]|crush|ficante)\b/,
    campos: [{ k: 'com', l: 'Com quem', tipo: 'texto', ph: 'Só você vê' }, { k: 'onde', l: 'Onde', tipo: 'texto', ph: 'Ex.: barzinho da esquina' }],
    avisos: {
      m60: ['Daqui a 1h: encontro[[com| com {v:com}]] 💘 Já escolheu a roupa?', 'Falta 1 hora! Perfume, carregador e aquele sorriso 😍'],
      m30: ['Meia hora! Vai {g:lindo|linda|incrível} do jeito que você é 💘', 'Falta pouco[[com| pra ver {v:com}]]! Respira e curte 😍'],
      m20: ['20 min! Sai agora pra chegar no charme 😎'],
      m0: ['É agora! Aproveita cada minuto 💘'],
      after: ['E aí, como foi? 👀 Marca como feito'],
    },
  },
  {
    k: 'aniversario', nome: 'Aniversário', emoji: '🎂', ic: 'cake', g: ['#FF7A9C', '#E8326A'], cat: 'aniversario',
    re: /\b(aniversario|niver|aniver|parabens|festa de \d+ anos)\b/,
    campos: [
      { k: 'presente', l: 'Ideia de presente', tipo: 'texto', ph: 'Ex.: perfume, livro, vale-presente' },
      { k: 'festa', l: 'Vai ter festa?', tipo: 'um', ops: ['Sim', 'Não', 'Não sei'] },
      { k: 'local', l: 'Onde é a festa', tipo: 'texto', ph: 'Ex.: casa da tia' },
    ],
    avisos: {
      d1: ['Já pensou no presente? 🎁[[presente| Ideia: {v:presente}.]]', 'Já separa uma mensagem carinhosa pra amanhã 💌', 'Amanhã é o grande dia! 🎁[[presente| O presente ({v:presente}) já tá garantido?]]'],
      d0: ['Não esquece de dar os parabéns! 🎉[[local| A festa é no {v:local}.]]', 'Uma mensagem carinhosa faz o dia de alguém 🎂', 'Hoje é dia de festa! Manda os parabéns 🎉'],
    },
  },
  {
    k: 'festa', nome: 'Festa / evento', emoji: '🎉', ic: 'party', g: ['#FFD43B', '#F08C00'], cat: 'compromisso',
    re: /\b(festa|balada|casamento|formatura|batizado|cha de bebe|cha de panela|cha revelacao|confraternizacao|churrasco|open bar|baile|role)\b/,
    campos: [
      { k: 'traje', l: 'Traje', tipo: 'um', ops: ['Esporte', 'Esporte fino', 'Social', 'Passeio completo', 'Fantasia', 'Todo de branco'] },
      { k: 'presente', l: 'Presente', tipo: 'texto', ph: 'Ex.: lista na loja X' },
      { k: 'local', l: 'Onde', tipo: 'texto', ph: 'Ex.: salão de festas' },
    ],
    avisos: {
      m60: ['Daqui a 1h tem festa 🎉[[traje| Traje {v:traje}, hein!]]', 'Falta 1 hora! [[presente|Presente ({v:presente}) separado? ]]🎁'],
      m30: ['Meia hora pra festa! Vai {g:lindo|linda|incrível} 🎉', 'Falta pouco! Já chama o carro 🚗'],
      m20: ['20 min! Bora que a festa já vai começar 🎶'],
      m0: ['É agora! Curte muito 🎉'],
      after: ['Como foi a festa? 🎉 Marca como feito'],
    },
  },
  {
    k: 'viagem', nome: 'Viagem', emoji: '✈️', ic: 'plane', g: ['#4DABF7', '#1864AB'], cat: 'compromisso',
    re: /\b(viagem|viajar|voo|aeroporto|embarque|rodoviaria|passagem|hotel|check.?in|ferias em|onibus para)\b/,
    campos: [
      { k: 'destino', l: 'Destino', tipo: 'texto', ph: 'Ex.: Salvador' },
      { k: 'meio', l: 'Como vai', tipo: 'um', ops: ['Avião', 'Ônibus', 'Carro', 'Navio'] },
      { k: 'voo', l: 'Voo / localizador', tipo: 'texto', ph: 'Ex.: LA3301 · ABC123' },
      { k: 'hotel', l: 'Hospedagem', tipo: 'texto', ph: 'Ex.: Hotel Mar Azul' },
    ],
    tit: { m60: '✈️ Daqui a 1 hora', m0: '✈️ Boa viagem!' },
    avisos: {
      m60: ['Daqui a 1h: viagem[[destino| pra {v:destino}]] ✈️ Documento, carregador e remédios?', 'Falta 1 hora! [[voo|{v:voo} · ]]confere o portão no app da companhia ✈️'],
      m30: ['Meia hora! Já tá no caminho? Aeroporto e rodoviária não esperam ✈️', 'Falta pouco[[destino| pra {v:destino}]]! Aproveita cada momento 🌴'],
      m20: ['20 min! Documento na mão 🪪'],
      m0: ['Boa viagem! Manda notícias quando chegar ✈️'],
      after: ['Chegou bem? ✈️ Marca como feito'],
    },
  },
  {
    k: 'entrevista', nome: 'Entrevista', emoji: '💼', ic: 'briefcase', g: ['#748FFC', '#364FC7'], cat: 'compromisso',
    re: /\b(entrevista|processo seletivo|dinamica de grupo|vaga de emprego|recrutador|admissao)\b/,
    campos: [
      { k: 'empresa', l: 'Empresa', tipo: 'texto', ph: 'Ex.: Banco X' },
      { k: 'cargo', l: 'Vaga', tipo: 'texto', ph: 'Ex.: Analista de RH' },
      { k: 'modo', l: 'Como', tipo: 'um', ops: ['Presencial', 'Online'] },
    ],
    avisos: {
      m60: ['Daqui a 1h: entrevista[[empresa| na {v:empresa}]] 💼 Você tá {g:pronto|pronta|pronto(a)}!', 'Falta 1 hora! [[cargo|Relê a vaga de {v:cargo}. ]]Currículo e documento separados 💼'],
      m30: ['Meia hora! Respira fundo: você já chegou até aqui 💪', 'Falta pouco! [[modo|{v:modo}: ]]testa a câmera/caminho com antecedência 💼'],
      m20: ['20 min! Chega 10 minutinhos antes, causa ótima impressão 😉'],
      m0: ['É agora! Seja você. Vai dar certo 🍀'],
      after: ['Como foi? Torço muito por você 🍀 Marca como feito'],
    },
  },
  {
    k: 'prova', nome: 'Prova', emoji: '📝', ic: 'gradcap', g: ['#FCC419', '#E67700'], cat: 'compromisso',
    re: /\b(prova|vestibular|enem|concurso|simulado|exame da oab|avaliacao)\b/,
    campos: [{ k: 'materia', l: 'Matéria', tipo: 'texto', ph: 'Ex.: cálculo' }, { k: 'local', l: 'Local / sala', tipo: 'texto', ph: 'Ex.: bloco B, sala 12' }],
    avisos: {
      m60: ['Daqui a 1h: prova[[materia| de {v:materia}]] 📝 Caneta, documento e água!', 'Falta 1 hora! Você estudou, confia 💪'],
      m30: ['Meia hora! Respira: você sabe mais do que imagina 📝'],
      m20: ['20 min! Respira: você sabe mais do que imagina 💪'],
      m0: ['Boa prova! Lê com calma 🍀'],
      after: ['Como foi a prova? 🍀 Marca como feito'],
    },
  },
  {
    k: 'reuniao', nome: 'Reunião', emoji: '🤝', ic: 'handshake', g: ['#4C6EF5', '#2B3FB0'], cat: 'compromisso',
    re: /\b(reuniao|call|meet|zoom|alinhamento)\b/,
    campos: [{ k: 'com', l: 'Com quem', tipo: 'texto', ph: 'Ex.: cliente, time' }, { k: 'modo', l: 'Como', tipo: 'um', ops: ['Presencial', 'Online'] }, { k: 'link', l: 'Link / sala', tipo: 'texto', ph: 'Ex.: meet.google.com/…' }],
    avisos: {
      m60: ['Daqui a 1h: reunião[[com| com {v:com}]] 🤝'],
      m30: ['Meia hora pra reunião! [[link|O link tá aqui no lembrete. ]]🤝'],
      m20: ['20 min! Pauta revisada? 📋'],
      m0: ['É agora! Boa reunião 🤝'],
      after: ['Reunião feita? Marca como feito 🤝'],
    },
  },
  {
    k: 'igreja', nome: 'Igreja', emoji: '⛪', ic: 'church', g: ['#B197FC', '#6741D9'], cat: 'compromisso',
    re: /\b(igreja|culto|missa|celula|retiro|louvor|congresso de jovens|escola dominical)\b/,
    campos: [{ k: 'local', l: 'Igreja', tipo: 'texto', ph: 'Ex.: Matriz' }],
    avisos: {
      m60: ['Daqui a 1h: {t} ⛪ Leva a Bíblia 🙏'],
      m30: ['Meia hora! Que seja um tempo abençoado 🙏'],
      m20: ['20 min! Sai com calma ⛪'],
      m0: ['É agora! Bom culto 🙏'],
      after: ['Foi abençoado? 🙏 Marca como feito'],
    },
  },
  {
    k: 'pet', nome: 'Pet', emoji: '🐾', ic: 'paw', g: ['#FFC078', '#E8590C'], cat: 'compromisso',
    re: /\b(veterinari[oa]|vet\b|pet ?shop|banho e tosa|tosa|castracao|vacina do (cachorro|gato)|meu (cachorro|gato))\b/,
    campos: [
      { k: 'nome', l: 'Nome do pet', tipo: 'texto', ph: 'Ex.: Thor' },
      { k: 'servico', l: 'Pra quê?', tipo: 'multi', ops: ['Banho', 'Tosa', 'Consulta', 'Vacina', 'Castração', 'Exames'] },
    ],
    avisos: {
      m60: ['Daqui a 1h: {v:servico|pet}[[nome| do {v:nome}]] 🐾 Coleira e carteirinha de vacina!'],
      m30: ['Meia hora! [[nome|O {v:nome} vai voltar ]]cheiroso 🐶', 'Falta pouco pro pet! Caixinha de transporte pronta? 🐾'],
      m20: ['20 min! Bora que o bichinho tá te esperando 🐾'],
      m0: ['É agora! 🐾'],
      after: ['Tudo certo com o pet? 🐾 Marca como feito'],
    },
  },
  {
    k: 'carro', nome: 'Carro / moto', emoji: '🚗', ic: 'car', g: ['#74C0FC', '#1971C2'], cat: 'compromisso',
    re: /\b(mecanic[oa]|oficina|revisao do carro|revisao da moto|trocar? (de |o )?oleo|oleo do carro|oleo da moto|pneus?|alinhamento|balanceamento|lavar o carro|lavar a moto|lava.?jato|funilaria|vistoria)\b/,
    campos: [{ k: 'servico', l: 'Serviço', tipo: 'multi', ops: ['Revisão', 'Troca de óleo', 'Pneus', 'Alinhamento', 'Freio', 'Lavagem', 'Funilaria', 'Vistoria'] }],
    avisos: {
      m60: ['Daqui a 1h: {v:servico|oficina} 🚗 Documento e chave reserva?'],
      m30: ['Meia hora! Pede orçamento antes de liberar o serviço 😉'],
      m20: ['20 min! Bora 🚗'],
      m0: ['É agora! 🚗'],
      after: ['Carro pronto? 🚗 Marca como feito'],
    },
  },
  {
    k: 'documento', nome: 'Documentos', emoji: '🪪', ic: 'idcard', g: ['#868E96', '#495057'], cat: 'compromisso',
    re: /\b(cartorio|detran|poupatempo|inss|receita federal|prefeitura|passaporte|rg\b|cnh|titulo de eleitor|banco para|agencia)\b/,
    campos: [{ k: 'doc', l: 'Pra quê', tipo: 'texto', ph: 'Ex.: renovar CNH' }],
    avisos: {
      m60: ['Daqui a 1h: {t} 🪪 Documentos originais e cópias!'],
      m30: ['Meia hora! Comprovante de residência ajuda sempre 🪪'],
      m20: ['20 min! Fila de órgão público, chega cedo 😅'],
      m0: ['É agora! 🪪'],
      after: ['Resolvido? 🪪 Marca como feito'],
    },
  },
  {
    k: 'praia', nome: 'Passeio', emoji: '🏖️', ic: 'sun', g: ['#FFD43B', '#F59F00'], cat: 'compromisso',
    re: /\b(praia|parque|piscina|passeio|piquenique|cachoeira|zoologico|museu|exposicao|feira de)\b/,
    campos: [{ k: 'onde', l: 'Onde', tipo: 'texto', ph: 'Ex.: Praia do Forte' }],
    avisos: {
      m60: ['Daqui a 1h: {t} 🏖️ Protetor solar e água!'],
      m30: ['Meia hora! Aproveita o dia ☀️'],
      m20: ['20 min! Bora 🏖️'],
      m0: ['É agora! Curte muito ☀️'],
      after: ['Foi bom? ☀️ Marca como feito'],
    },
  },
];

/* mais jeitos de dizer a mesma coisa (o Lembra não repete a frase toda vez) */
const MAIS = {
  cinema: {
    m60: ['1 hora pro cinema! [[filme|{v:filme} te espera ]]🍿 Dá tempo de um lanche antes.', 'Já escolheu a roupa do cinema? Falta 1h[[filme| pro {v:filme}]] 🎬'],
    m30: ['Meia hora! Pipoca doce ou salgada? 🍿[[local| Destino: {v:local}.]]', '30 min pro filme. Ingresso no celular, carteira no bolso 🎟️'],
    m20: ['Sai agora e chega com calma pros trailers 🎬[[sala| Sala {v:sala}.]]'],
    after: ['Nota de 0 a 10 pro filme? 🍿 Marca como feito aqui', 'Valeu a pipoca? 🎬 Marca como feito'],
  },
  show: {
    m60: ['1 hora pro show[[atracao| do {v:atracao}]]! 🎤 Bateria do celular cheia?', 'Falta 1h! Documento e ingresso separados? 🎟️[[local| 📍 {v:local}]]'],
    m30: ['Meia hora![[setor| Seu lugar: {v:setor}.]] Vai ser inesquecível ✨', '30 min! Água, ingresso e muita energia 🎶'],
    m20: ['20 min! Entrada costuma ter fila, vai indo 🎟️', 'Quase na hora[[atracao| do {v:atracao}]] 🎭'],
    m0: ['Começou! Aproveita cada segundo 🎶', 'É agora! Solta a voz 🎤'],
    after: ['E aí, foi incrível? ✨ Marca como feito', 'Que noite, hein? 🎶 Marca como feito'],
  },
  jogo: {
    m60: ['1 hora pro jogo[[jogo| ({v:jogo})]]! ⚽ Camisa separada?', 'Falta 1h! Bora com antecedência que estádio lota 🏟️'],
    m30: ['Meia hora![[setor| Setor {v:setor}.]] Vai com a voz pronta 📣', '30 min pro apito inicial ⚽'],
    m20: ['20 min! Ingresso na mão e bora 🏟️', 'Quase na hora[[jogo| de {v:jogo}]] ⚽'],
    m0: ['Bola rolando! ⚽ Boa torcida', 'Começou! Que venha a vitória 🏆'],
    after: ['Deu bom? ⚽ Marca como feito', 'E o placar? 🏟️ Marca como feito'],
  },
  barbeiro: {
    m60: ['1 hora pro trato no visual 💈[[servico| Hoje: {v:servico}.]]', 'Daqui a 1h[[pro| com {v:pro}]] na barbearia. Já sabe o corte? 💈'],
    m30: ['Meia hora![[estilo| {v:estilo} vai ficar brabo]] 💈', '30 min pra barbearia. Leva uma foto de referência se quiser 📸'],
    m20: ['20 min! Bora que barbeiro bom não espera 💈', 'Sai agora e chega no horário 💈[[pro| {v:pro} te espera.]]'],
    m0: ['Hora do trato! Senta que lá vem o estilo 💈', 'É agora! Sai de lá {g:outro homem|outra pessoa|outra pessoa} 😎'],
    after: ['Ficou na régua? 💈 Marca como feito', 'Curtiu o corte? 😎 Marca como feito'],
  },
  cabelo: {
    m60: ['1 hora pro salão 💇[[servico| Hoje: {v:servico}.]]', 'Falta 1h pro cabelo[[pro| com {v:pro}]]. Já separou a foto de referência? 📸'],
    m30: ['Meia hora pro salão![[corte| {v:corte} vai ficar lindo]] ✨', '30 min! Hoje você sai de lá {g:renovado|renovada|renovade} 💇'],
    m20: ['20 min pro salão! Bora que não dá pra atrasar 💇', 'Quase na hora do cabelo ✨[[pro| {v:pro} te espera.]]'],
    m0: ['Hora do cabelo! Relaxa e aproveita 💆', 'É agora! Vai sair de lá {g:outro homem|outra mulher|outra pessoa} ✨'],
    after: ['Ficou como você queria? 💇 Marca como feito', 'Cabelo novo, vida nova ✨ Marca como feito'],
  },
  unha: {
    m60: ['1 hora pra unha 💅[[estilo| Já decidiu: {v:estilo}.]]', 'Falta 1h pras unhas[[cor| ({v:cor})]] 💅'],
    m20: ['20 min pras unhas! Leva a cor que você ama 💅'],
    m0: ['Hora de fazer as unhas![[estilo| Hoje é {v:estilo}]] 💅'],
    after: ['Unhas prontas? 💅 Marca como feito', 'Mostra pra mim depois! 💅 Marca como feito'],
  },
  sobrancelha: {
    m60: ['1 hora pra sobrancelha ✨[[servico| ({v:servico})]]', 'Falta 1h! Olhar renovado chegando 👀'],
    m30: ['Meia hora pra sobrancelha ✨'],
    m20: ['20 min pra sobrancelha! Bora 👀', 'Quase na hora da sobrancelha ✨'],
    m0: ['Hora da sobrancelha! ✨', 'É agora! Olhar de impacto 👀'],
    after: ['Ficou no ponto? ✨ Marca como feito', 'Sobrancelha feita? 👀 Marca como feito'],
  },
  depilacao: {
    m60: ['1 hora pra depilação[[metodo| ({v:metodo})]] ✨', 'Falta 1h! Roupa leve ajuda depois 😉'],
    m30: ['Meia hora pra depilação[[areas| · {v:areas}]] ✨', '30 min! Evita creme hoje, combinado? 😉'],
    m20: ['20 min pra depilação! Bora ✨', 'Quase na hora da depilação ✨'],
    m0: ['Hora da depilação! Respira fundo 😅', 'É agora! Coragem ✨'],
    after: ['Pronto, passou! ✨ Marca como feito', 'Pele lisinha? ✨ Marca como feito'],
  },
  massagem: {
    m60: ['1 hora pra massagem[[tipo| {v:tipo}]] 💆 Você merece', 'Falta 1h pro seu momento de descanso 💆'],
    m30: ['Meia hora! Prepara o corpo pra relaxar 🌿', '30 min pra massagem[[duracao| de {v:duracao} min]] 💆'],
    m20: ['20 min! Vai com roupa confortável 🌿', 'Sai agora e chega sem pressa 💆'],
    m0: ['Hora de relaxar! Desliga o mundo 🌿', 'É agora! Aproveita cada minuto 💆'],
    after: ['Saiu nova pessoa? 💆 Marca como feito', 'Corpo leve? 🌿 Marca como feito'],
  },
  estetica: {
    m60: ['1 hora pra estética[[proc| ({v:proc})]] ✨', 'Falta 1h! Vai sem maquiagem se for na pele 😉'],
    m30: ['Meia hora![[ocasiao| Tudo pronto pra {v:ocasiao}.]] ✨'],
    m20: ['20 min! Bora ✨', 'Quase na hora da estética ✨'],
    m0: ['Hora do cuidado! ✨', 'É agora! Se cuidar é tudo ✨'],
    after: ['Pele renovada? ✨ Marca como feito', 'Ficou como queria? ✨ Marca como feito'],
  },
  tatuagem: {
    m60: ['1 hora pra tatuagem[[desenho| ({v:desenho})]]! 🖋️ Comeu bem?', 'Falta 1h! Hidrata e vai {g:alimentado|alimentada|alimentade} 🖋️'],
    m30: ['Meia hora pra tattoo![[onde| Local: {v:onde}.]] 🖋️'],
    m20: ['20 min! Roupa que deixe a área livre 🖋️', 'Quase na hora da tattoo 🖋️'],
    m0: ['Hora da tattoo! Respira e confia 🖋️', 'É agora! Vai ficar linda 🖋️'],
    after: ['Cuida bem dela: pomada e nada de sol ☀️ Marca como feito', 'Tattoo nova! 🖋️ Marca como feito'],
  },
  dentista: {
    m60: ['1 hora pro dentista[[proc| ({v:proc})]] 🦷 Escova antes, tá?', 'Falta 1h pro dentista. Documento e carteirinha na bolsa 🦷'],
    m30: ['Meia hora pro dentista! Sorriso pronto? 😁'],
    m20: ['20 min pro dentista! Bora 🦷', 'Quase na hora do dentista 🦷'],
    m0: ['Hora do dentista! Coragem 😁', 'É agora! Senta e relaxa 🦷'],
    after: ['Sorriso em dia? 😁 Marca como feito', 'Pronto, passou! 🦷 Marca como feito'],
  },
  medico: {
    m60: ['1 hora pra consulta[[esp| ({v:esp})]] 🩺 Separou exames e documento?', 'Falta 1h pro médico. Leva a lista de remédios que você toma 💊'],
    m30: ['Meia hora pra consulta![[duvidas| Não esquece de perguntar: {v:duvidas}.]] 🩺'],
    m20: ['20 min pra consulta! Carteirinha e documento 🩺', 'Quase na hora do médico 🩺'],
    m0: ['Hora da consulta! Fala tudo que está sentindo 🩺', 'É agora! Cuida de você 💙'],
    after: ['Como foi a consulta? 🩺 Marca como feito', 'Saúde em dia! 💙 Marca como feito'],
  },
  exame: {
    m60: ['1 hora pro exame[[exame| ({v:exame})]] 🔬 Pedido médico na bolsa?', 'Falta 1h! Documento, pedido e carteirinha 🔬'],
    m30: ['Meia hora pro exame! Tá tudo certo 🔬'],
    m20: ['20 min pro exame! Bora 🔬', 'Quase na hora do exame 🔬'],
    m0: ['Hora do exame! Respira fundo 🔬', 'É agora! Vai ser rapidinho 🔬'],
    after: ['Exame feito! Agora é esperar o resultado 🔬 Marca como feito', 'Pronto! Já pode comer 😄 Marca como feito'],
  },
  vacina: {
    m60: ['1 hora pra vacina[[qual| ({v:qual})]] 💉 Leva a carteirinha', 'Falta 1h! Documento e cartão de vacina 💉'],
    m30: ['Meia hora pra vacina[[dose| ({v:dose})]] 💉'],
    m20: ['20 min pra vacina! Bora 💉', 'Quase na hora da vacina 💉'],
    m0: ['Hora da vacina! É rapidinho 💉', 'É agora! Rapidinho e {g:protegido|protegida|protegide} 💉'],
    after: ['Vacinad{g:o|a|e}! 💉 Marca como feito', 'Feito! Bebe água hoje 💧 Marca como feito'],
  },
  terapia: {
    m60: ['1 hora pra terapia[[modo| ({v:modo})]] 💜', 'Falta 1h pro seu momento 💜'],
    m30: ['Meia hora pra terapia![[falar| Lembra de falar: {v:falar}.]] 💜'],
    m20: ['20 min pra terapia. Respira 💜', 'Quase na hora da terapia 💜'],
    m0: ['Hora da terapia. Esse tempo é seu 💜', 'É agora! Cuida de você 💜'],
    after: ['Como você está? 💜 Marca como feito', 'Mais um passo por você 💜 Marca como feito'],
  },
  academia: {
    m60: ['1 hora pro treino[[treino| de {v:treino}]] 🏋️ Já comeu?', 'Falta 1h! Garrafinha cheia e bora 💧'],
    m30: ['Meia hora pro treino! Fone carregado? 🎧', '30 min! Hoje é dia de evoluir 💪'],
    m20: ['20 min! Bora que o shape não vem sozinho 💪', 'Sai agora pro treino 🏋️'],
    m0: ['Hora do treino! Foco total 💪', 'É agora! Treino pago é treino feito 🏋️'],
    after: ['Treino pago! 💪 Marca como feito', 'Mandou bem! 🏋️ Marca como feito'],
  },
  futebol: {
    m60: ['1 hora pro futebol[[onde| no {v:onde}]] ⚽ Chuteira separada?', 'Falta 1h! Caneleira, água e vontade ⚽'],
    m30: ['Meia hora pro jogo![[posicao| Posição: {v:posicao}.]] ⚽', '30 min! Água e chuteira na mochila ⚽'],
    m20: ['20 min! Bora que o time tá esperando ⚽', 'Quase na hora do futebol ⚽'],
    m0: ['Bola rolando! Joga muito ⚽', 'É agora! Bom jogo ⚽'],
    after: ['Fez gol? ⚽ Marca como feito', 'Bom jogo! ⚽ Marca como feito'],
  },
  corrida: {
    m60: ['1 hora pra corrida[[dist| de {v:dist} km]] 🏃 Hidrata!', 'Falta 1h! Tênis e garrafinha 🏃'],
    m30: ['Meia hora pra correr! 🏃[[onde| 📍 {v:onde}]]', '30 min! Alonga antes, combinado? 🏃'],
    m20: ['20 min! Bora aquecer 🏃', 'Quase na hora da corrida 🏃'],
    m0: ['Hora de correr! No seu ritmo 🏃', 'É agora! Vai com tudo 🏃'],
    after: ['Corrida feita! 🏃 Marca como feito', 'Quantos km? 🏃 Marca como feito'],
  },
  restaurante: {
    m60: ['1 hora pro restaurante[[lugar| {v:lugar}]] 🍽️', 'Falta 1h! Vai com fome 😋'],
    m30: ['Meia hora![[reserva| Reserva: {v:reserva}.]] 🍽️', '30 min pro rango[[pessoas| (mesa pra {v:pessoas})]] 🍽️'],
    m20: ['20 min! Bora que a mesa te espera 🍽️', 'Quase na hora de comer bem 😋'],
    m0: ['Hora de comer! Bom apetite 🍽️', 'É agora! Aproveita 😋'],
    after: ['Tava bom? 😋 Marca como feito', 'Barriga cheia? 🍽️ Marca como feito'],
  },
  encontro: {
    m60: ['1 hora pro encontro[[com| com {v:com}]] 💕 Perfume e sorriso', 'Falta 1h! Vai {g:lindo|linda|incrível} 💕'],
    m30: ['Meia hora! 💕[[onde| 📍 {v:onde}]]', '30 min! Relaxa e seja você 💕'],
    m20: ['20 min! Sai agora pra não chegar correndo 💕', 'Quase na hora[[com| de ver {v:com}]] 💕'],
    m0: ['É agora! Aproveita 💕', 'Hora do encontro! Boa sorte 💕'],
    after: ['E aí, como foi? 💕 Marca como feito', 'Conta tudo depois 😄 Marca como feito'],
  },
  aniversario: {
    d1: ['Amanhã tem aniversário! Já pensou na mensagem? 💌[[presente| Presente: {v:presente}.]]', 'Amanhã é o dia! Separa o presente 🎁[[local| 📍 Festa: {v:local}]]'],
    d0: ['Hoje é o dia! Liga ou manda um áudio 🎂', 'Parabéns de verdade hoje, hein? 🎉[[local| 📍 Festa: {v:local}]]'],
  },
  festa: {
    m60: ['1 hora pra festa! 🎉[[traje| Traje: {v:traje}.]]', 'Falta 1h! Presente embrulhado? 🎁'],
    m30: ['Meia hora pra festa! 🎉[[local| 📍 {v:local}]]', '30 min pra festa! Bora 🥳'],
    m20: ['20 min! Sai agora 🎉', 'Quase na hora da festa 🥳'],
    m0: ['Hora da festa! Aproveita 🎉', 'É agora! Bora dançar 🥳'],
    after: ['Foi boa a festa? 🎉 Marca como feito', 'Que festa! 🥳 Marca como feito'],
  },
  viagem: {
    m60: ['1 hora![[destino| Destino: {v:destino}.]] ✈️ Documento e carregador?', 'Falta 1h pra viagem! Confere a mala 🧳'],
    m30: ['Meia hora![[voo| Voo {v:voo}.]] ✈️', '30 min! Passagem no celular? 🎫'],
    m20: ['20 min! Bora que não dá pra perder 🧳', 'Quase na hora da viagem ✈️'],
    m0: ['Hora de ir! Boa viagem ✈️', 'É agora! Aproveita cada lugar 🧳'],
    after: ['Chegou bem? ✈️ Marca como feito', 'Boa viagem! 🧳 Marca como feito'],
  },
  entrevista: {
    m60: ['1 hora pra entrevista[[empresa| na {v:empresa}]] 💼 Documento e currículo?', 'Falta 1h! Revisa o que você fez de melhor 💼'],
    m30: ['Meia hora![[cargo| Vaga: {v:cargo}.]] Você consegue 💪', '30 min! Respira e confia 💼'],
    m20: ['20 min! Chegar antes conta pontos 💼', 'Quase na hora da entrevista 💼'],
    m0: ['É agora! Seja você 💼', 'Hora da entrevista! Arrasa 💪'],
    after: ['Como foi? 💼 Marca como feito', 'Torcendo por você! 🍀 Marca como feito'],
  },
  prova: {
    m60: ['1 hora pra prova[[materia| de {v:materia}]] 📝 Caneta e documento?', 'Falta 1h! Revisa só o essencial 📝'],
    m30: ['Meia hora pra prova! Você estudou, confia 📝', '30 min! Chega cedo pra achar a sala 📝[[local| 📍 {v:local}]]'],
    m20: ['20 min! Bora 📝', 'Quase na hora da prova 📝'],
    m0: ['Hora da prova! Lê com calma 📝', 'É agora! Boa prova 🍀'],
    after: ['Como foi a prova? 📝 Marca como feito', 'Já passou! 📝 Marca como feito'],
  },
  reuniao: {
    m60: ['1 hora pra reunião[[com| com {v:com}]] 🤝', 'Falta 1h! Pauta revisada? 📋'],
    m30: ['Meia hora pra reunião[[modo| ({v:modo})]] 🤝', '30 min![[link| Link: {v:link}]] 🤝'],
    m20: ['20 min pra reunião! 🤝', 'Quase na hora da reunião 📋'],
    m0: ['Hora da reunião! 🤝', 'É agora! Boa reunião 📋'],
    after: ['Reunião feita! 🤝 Marca como feito', 'Anotou tudo? 📋 Marca como feito'],
  },
  igreja: {
    m60: ['1 hora pro culto[[local| no {v:local}]] 🙏', 'Falta 1h! Bíblia separada? 📖'],
    m30: ['Meia hora pro culto 🙏', '30 min! Bora 🙏'],
    m20: ['20 min! Sai agora 🙏', 'Quase na hora 🙏'],
    m0: ['Hora do culto. Boa celebração 🙏', 'É agora 🙏'],
    after: ['Que Deus abençoe sua semana 🙏 Marca como feito', 'Paz no coração 🙏 Marca como feito'],
  },
  pet: {
    m60: ['1 hora pro[[nome| {v:nome} no]] pet 🐾 Coleira e carteirinha?', 'Falta 1h! Leva um petisco pra recompensar 🐾'],
    m30: ['Meia hora![[servico| Hoje: {v:servico}.]] 🐾'],
    m20: ['20 min! Bora 🐾', 'Quase na hora[[nome| do {v:nome}]] 🐾'],
    m0: ['Hora do pet! 🐾', 'É agora! Muito carinho 🐾'],
    after: ['Tudo certo com {v:nome|o pet}? 🐾 Marca como feito', 'Bichinho cuidado! 🐾 Marca como feito'],
  },
  carro: {
    m60: ['1 hora pro carro[[servico| ({v:servico})]] 🚗', 'Falta 1h! Documento do carro na mão 🚗'],
    m30: ['Meia hora pro carro 🚗', '30 min! Bora 🚗'],
    m20: ['20 min! Sai agora 🚗', 'Quase na hora do carro 🚗'],
    m0: ['Hora do carro! 🚗', 'É agora 🚗'],
    after: ['Carro em dia! 🚗 Marca como feito', 'Tudo certo com o carro? 🚗 Marca como feito'],
  },
  documento: {
    m60: ['1 hora pro documento[[doc| ({v:doc})]] 🪪 Leva os originais', 'Falta 1h! Comprovante de residência e foto? 🪪'],
    m30: ['Meia hora! Pasta com tudo? 🪪', '30 min! Bora 🪪'],
    m20: ['20 min! Sai agora 🪪', 'Quase na hora 🪪'],
    m0: ['Hora do documento! 🪪', 'É agora 🪪'],
    after: ['Resolvido! 🪪 Marca como feito', 'Burocracia vencida! 🪪 Marca como feito'],
  },
  praia: {
    m60: ['1 hora pra praia[[onde| ({v:onde})]] 🏖️ Protetor solar!', 'Falta 1h! Cadeira, guarda-sol e água 🏖️'],
    m30: ['Meia hora pra praia! 🏖️', '30 min! Óculos de sol e bora ☀️'],
    m20: ['20 min! Sai agora ☀️', 'Quase na hora da praia 🏖️'],
    m0: ['Hora da praia! Aproveita ☀️', 'É agora! Mar te esperando 🌊'],
    after: ['Pegou um sol? ☀️ Marca como feito', 'Que dia! 🏖️ Marca como feito'],
  },
};
for (const t of T) for (const [st, L] of Object.entries(MAIS[t.k] || {})) t.avisos[st] = [...(t.avisos[st] || []), ...L];

export const TIPOS = T;
export const tipoDe = (k) => T.find((t) => t.k === k) || null;

/* acha o tipo pelo que a pessoa escreveu (e, no aniversário, pela categoria). O barbeiro só ganha do "cabelo" quando a
   pessoa é homem (ou escreveu barbeiro/barba). */
export function detectaTipo(titulo, { cat = '', pronome = '' } = {}) {
  const t = ` ${sem(titulo)} `;
  if (cat === 'aniversario') return tipoDe('aniversario');
  if (/\b(barbeiro|barbearia|barba)\b/.test(t)) return tipoDe('barbeiro');
  for (const x of T) {
    if (x.k === 'barbeiro') continue;
    if (x.re.test(t)) {
      if (x.k === 'cabelo' && pronome === 'm' && /\b(cortar o cabelo|corte|cabelo)\b/.test(t) && !/\b(escova|progressiva|luzes|mechas|tintura|tranca|penteado|hidratacao)\b/.test(t)) return tipoDe('barbeiro');
      return x;
    }
  }
  return null;
}

/* valor de um campo como texto ("Corte, Barba" / "3") */
export function valorTxt(campo, v) {
  if (v === undefined || v === null || v === '') return '';
  if (Array.isArray(v)) return v.length ? (v.length > 1 ? `${v.slice(0, -1).join(', ')} e ${v[v.length - 1]}` : v[0]) : '';
  return String(v);
}
/* opções escolhidas entram minúsculas no meio da frase ("francesinha", "corte e barba"); nomes próprios ficam como estão */
const minus = (s) => String(s).split(/(, | e )/).map((p) => (/^[A-ZÁÉÍÓÚÂÊÔÃÕÇ][a-zà-ú]/.test(p) ? p.charAt(0).toLowerCase() + p.slice(1) : p)).join('');

/* gênero pela forma de tratamento (m, f, neutro) */
export function genero(texto, pronome = '') {
  const i = pronome === 'm' ? 0 : pronome === 'f' ? 1 : 2;
  return String(texto).replace(/\{g:([^|}]*)\|([^|}]*)(?:\|([^}]*))?\}/g, (_, a, b, c) => [a, b, c ?? a][i] || a);
}

/* monta a frase: [[campo|…]] some se o campo está vazio; {v:campo} vira o valor; {v:campo|padrão} usa o padrão se vazio */
export function preenche(tpl, valores = {}, extra = {}) {
  const val = (k) => { const v = valores[k] ?? extra[k]; return Array.isArray(v) ? valorTxt(null, v) : v === 0 ? '0' : v ? String(v) : ''; };
  let s = String(tpl);
  for (let i = 0; i < 3; i++) s = s.replace(/\[\[([a-z]+)\|((?:(?!\[\[|\]\]).)*)\]\]/g, (_, k, dentro) => (val(k) ? dentro : ''));
  s = s.replace(/\{v:([a-z]+)(?:\|([^}]*))?\}/g, (_, k, pad) => val(k) || pad || '');
  s = s.replace(/\s{2,}/g, ' ').replace(/\s+([,.!?])/g, '$1').trim();
  return s.replace(/(^|[.!?]\s+)([a-zà-ú])/g, (m, a, b) => a + b.toUpperCase()); // começo de frase sempre com maiúscula
}

const hash = (str) => { let h = 0; for (const c of String(str)) h = (h * 31 + c.charCodeAt(0)) >>> 0; return h; };
/* aviso de um estágio (m60, m30, m20, m0, after, d1, d0) para um lembrete com ficha; null se o tipo não tem */
export function avisoDaFicha(it, stage, date, { pronome = '', hora = '', com = '' } = {}) {
  const tipo = it.ficha?.tipo ? tipoDe(it.ficha.tipo) : detectaTipo(it.title, { cat: it.cat, pronome });
  if (!tipo) return null;
  const pool = tipo.avisos?.[stage] || (stage === 'm20' ? tipo.avisos?.m30 : null);
  if (!pool?.length) return null;
  const valores = {};
  for (const c of tipo.campos) { const x = it.ficha?.v?.[c.k]; if (x === undefined || x === '') continue; valores[c.k] = c.tipo === 'um' || c.tipo === 'multi' ? minus(valorTxt(c, x)) : x; }
  if (tipo.k === 'cinema' && it.ingresso) Object.assign(valores, { filme: it.ingresso.filme, local: it.ingresso.local, sala: it.ingresso.sala });
  // quem respondeu a ficha ouve mais vezes as frases que usam a resposta ("aquele Chanel lindo")
  const usa = pool.filter((tpl) => [...tpl.matchAll(/\{v:([a-z]+)/g)].some((m) => valores[m[1]]));
  const P = usa.length && hash(`${it.id}${date}${stage}u`) % 10 < 7 ? usa : pool;
  let s = preenche(genero(P[hash(`${it.id}${date}${stage}`) % P.length], pronome), valores, { t: it.title, h: hora });
  s = s.replace(/\{t\}/g, it.title || '').replace(/\{h\}/g, hora);
  if (com && stage !== 'after') s = `${s.replace(/[.!]?\s*$/, (m) => m || '')} ${['Vai com', 'Junto com', 'Com'][hash(it.id + stage) % 3]} ${com} 💛`;
  const titulo = tipo.tit?.[stage] || null;
  return { titulo, texto: s, tipo };
}

/* lista curta para a tela do lembrete: [[ícone, rótulo, valor]] */
export function resumoFicha(it) {
  const tipo = it.ficha?.tipo ? tipoDe(it.ficha.tipo) : null;
  if (!tipo) return [];
  return tipo.campos.map((c) => [c.l, valorTxt(c, it.ficha.v?.[c.k])]).filter(([, v]) => v);
}

/* limpa o que veio do formulário (só campos que existem no tipo, tamanhos seguros) */
export function limpaFicha(tipoK, v = {}) {
  const tipo = tipoDe(tipoK); if (!tipo) return null;
  const out = {};
  for (const c of tipo.campos) {
    const x = v[c.k];
    if (c.tipo === 'multi') { const L = (Array.isArray(x) ? x : []).filter((o) => c.ops.includes(o)).slice(0, 12); if (L.length) out[c.k] = L; }
    else if (c.tipo === 'um') { if (c.ops.includes(x)) out[c.k] = x; }
    else if (c.tipo === 'num') { const n = Math.round(Number(x)); if (Number.isFinite(n) && n >= (c.min ?? 0) && n <= (c.max ?? 9999) && String(x).trim() !== '') out[c.k] = n; }
    else { const s = String(x || '').replace(/[\u0000-\u001F]/g, ' ').trim().slice(0, 80); if (s) out[c.k] = s; }
  }
  return { tipo: tipoK, v: out };
}
