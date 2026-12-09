// Partituras do Sininho: antecipação, ação e acomodação.
export const cenas = [
  {"id": "padaria", "termo": "padaria", "nome": "Conferir a fornada", "grupo": "cozinha", "peca": "chef", "cor": "#924330", "passos": ["baixo", "perto", "recuar"], "objeto": "caneca", "fala": "Pão fresquinho na agenda!", "emblema": "🥖"},
  {"id": "confeitaria", "termo": "confeitaria", "nome": "Conferir a cobertura", "grupo": "cozinha", "peca": "chef", "cor": "#924330", "passos": ["perto", "baixo", "lado"], "objeto": "tesoura", "fala": "Hoje é dia de caprichar na cobertura.", "emblema": "🧁"},
  {"id": "aula-de-culinaria", "termo": "aula de culinaria", "nome": "Seguir a receita", "grupo": "cozinha", "peca": "chef", "cor": "#924330", "passos": ["ler", "frente", "sim"], "objeto": "livro", "fala": "Já escolheu a receita da aula?", "emblema": "🥣"},
  {"id": "degustacao", "termo": "degustacao", "nome": "Sentir o aroma", "grupo": "cozinha", "peca": "chef", "cor": "#924330", "passos": ["perto", "inspirar", "recuar"], "objeto": "copo", "fala": "Quero saber qual sabor vai surpreender você.", "emblema": "🍇"},
  {"id": "cafe-da-manha", "termo": "cafe da manha", "nome": "Erguer a xícara", "grupo": "cozinha", "peca": "chef", "cor": "#924330", "passos": ["baixo", "erguer", "pausa"], "objeto": "caneca", "fala": "Uma pausa para o primeiro café.", "emblema": "☕"},
  {"id": "piquenique", "termo": "piquenique", "nome": "Procurar sombra", "grupo": "cozinha", "peca": "chef", "cor": "#924330", "passos": ["alto", "lado", "baixo"], "objeto": "sacola", "fala": "Um lugar com sombra combina com esse plano.", "emblema": "🧺"},
  {"id": "biblioteca", "termo": "biblioteca", "nome": "Varrer a estante", "grupo": "estudo", "peca": "formatura", "cor": "#374f82", "passos": ["alto", "lado", "ler"], "objeto": "livro", "fala": "Dia de procurar uma boa leitura.", "emblema": "📚"},
  {"id": "clube-do-livro", "termo": "clube do livro", "nome": "Marcar uma passagem", "grupo": "estudo", "peca": "formatura", "cor": "#374f82", "passos": ["ler", "perto", "sim"], "objeto": "livro", "fala": "Que trecho você levaria para a conversa?", "emblema": "🔖"},
  {"id": "aula-de-ingles", "termo": "aula de ingles", "nome": "Escutar a pronúncia", "grupo": "estudo", "peca": "formatura", "cor": "#374f82", "passos": ["ouvir", "pausa", "sim"], "objeto": "livro", "fala": "Uma palavra nova já rende assunto.", "emblema": "💬"},
  {"id": "prova", "termo": "prova", "nome": "Revisar a resposta", "grupo": "estudo", "peca": "formatura", "cor": "#374f82", "passos": ["baixo", "pausa", "ler"], "objeto": "livro", "fala": "Uma questão de cada vez.", "emblema": "📝"},
  {"id": "mestrado", "termo": "mestrado", "nome": "Defender uma ideia", "grupo": "estudo", "peca": "formatura", "cor": "#374f82", "passos": ["frente", "erguer", "sim"], "objeto": "maleta", "fala": "Boa apresentação das suas ideias.", "emblema": "🎓"},
  {"id": "aula-de-matematica", "termo": "aula de matematica", "nome": "Contar mentalmente", "grupo": "estudo", "peca": "formatura", "cor": "#374f82", "passos": ["lado", "alto", "sim"], "objeto": "livro", "fala": "Vamos por partes nessa conta.", "emblema": "➗"},
  {"id": "ensaio-de-coral", "termo": "ensaio de coral", "nome": "Tomar o tom", "grupo": "palco", "peca": "faixa", "cor": "#76385a", "passos": ["ouvir", "inspirar", "erguer"], "objeto": "microfone", "fala": "Hora de encontrar o tom com o coral.", "emblema": "🎶"},
  {"id": "karaoke", "termo": "karaoke", "nome": "Entrar no refrão", "grupo": "palco", "peca": "faixa", "cor": "#76385a", "passos": ["inspirar", "frente", "pulso"], "objeto": "microfone", "fala": "Qual música abre o seu repertório?", "emblema": "🎤"},
  {"id": "recital", "termo": "recital", "nome": "Receber os aplausos", "grupo": "palco", "peca": "faixa", "cor": "#76385a", "passos": ["erguer", "reverencia", "pausa"], "objeto": "microfone", "fala": "Que o palco receba você com carinho.", "emblema": "🎼"},
  {"id": "aula-de-danca", "termo": "aula de danca", "nome": "Marcar o contratempo", "grupo": "palco", "peca": "faixa", "cor": "#76385a", "passos": ["esquerda", "pulso", "direita"], "objeto": "", "fala": "Já marquei o primeiro tempo.", "emblema": "🩰"},
  {"id": "aula-de-teatro", "termo": "aula de teatro", "nome": "Buscar a deixa", "grupo": "palco", "peca": "faixa", "cor": "#76385a", "passos": ["lado", "ouvir", "frente"], "objeto": "livro", "fala": "Atenção à deixa da cena.", "emblema": "🎭"},
  {"id": "stand-up", "termo": "stand up", "nome": "Esperar a risada", "grupo": "palco", "peca": "faixa", "cor": "#76385a", "passos": ["frente", "pausa", "lado"], "objeto": "microfone", "fala": "O silêncio antes da piada também conta.", "emblema": "🎙"},
  {"id": "corrida", "termo": "corrida", "nome": "Preparar a largada", "grupo": "esporte", "peca": "faixa", "cor": "#28624b", "passos": ["baixo", "inclinar", "impulso"], "objeto": "garrafa", "fala": "Comece no seu ritmo.", "emblema": "🏃"},
  {"id": "alongamento", "termo": "alongamento", "nome": "Alongar a lateral", "grupo": "esporte", "peca": "faixa", "cor": "#28624b", "passos": ["esquerda", "pausa", "direita"], "objeto": "", "fala": "Uma pausa para alongar.", "emblema": "🧘"},
  {"id": "pilates", "termo": "pilates", "nome": "Encontrar o eixo", "grupo": "esporte", "peca": "faixa", "cor": "#28624b", "passos": ["inspirar", "centro", "pausa"], "objeto": "", "fala": "Movimento devagar e com controle.", "emblema": "⚖"},
  {"id": "musculacao", "termo": "musculacao", "nome": "Sustentar o peso", "grupo": "esporte", "peca": "faixa", "cor": "#28624b", "passos": ["baixo", "erguer", "sustentar"], "objeto": "halter", "fala": "Um movimento de cada vez.", "emblema": "🏋"},
  {"id": "futebol", "termo": "futebol", "nome": "Acompanhar o passe", "grupo": "esporte", "peca": "faixa", "cor": "#28624b", "passos": ["esquerda", "frente", "direita"], "objeto": "bandeira", "fala": "Já estou de olho no passe.", "emblema": "⚽"},
  {"id": "ciclismo", "termo": "ciclismo", "nome": "Observar a curva", "grupo": "esporte", "peca": "faixa", "cor": "#28624b", "passos": ["inclinar", "lado", "centro"], "objeto": "garrafa", "fala": "Boa pedalada!", "emblema": "🚲"},
  {"id": "aeroporto", "termo": "aeroporto", "nome": "Ler o painel", "grupo": "viagem", "peca": "palha", "cor": "#975c2b", "passos": ["alto", "ler", "lado"], "objeto": "mala", "fala": "Hora de conferir o portão.", "emblema": "✈"},
  {"id": "embarque", "termo": "embarque", "nome": "Apresentar o bilhete", "grupo": "viagem", "peca": "palha", "cor": "#975c2b", "passos": ["baixo", "frente", "sim"], "objeto": "ingresso", "fala": "Bilhete à mão para o embarque.", "emblema": "🎫"},
  {"id": "check-in", "termo": "check in", "nome": "Aproximar a bagagem", "grupo": "viagem", "peca": "palha", "cor": "#975c2b", "passos": ["lado", "perto", "centro"], "objeto": "mala", "fala": "Documentos e reserva por perto?", "emblema": "🛎"},
  {"id": "rodoviaria", "termo": "rodoviaria", "nome": "Avistar o ônibus", "grupo": "viagem", "peca": "palha", "cor": "#975c2b", "passos": ["lado", "alto", "frente"], "objeto": "mala", "fala": "Boa viagem de ônibus.", "emblema": "🚌"},
  {"id": "pousada", "termo": "pousada", "nome": "Reconhecer a entrada", "grupo": "viagem", "peca": "palha", "cor": "#975c2b", "passos": ["alto", "frente", "reverencia"], "objeto": "maleta", "fala": "Chegada marcada na pousada.", "emblema": "🔑"},
  {"id": "passeio-de-barco", "termo": "passeio de barco", "nome": "Compensar o balanço", "grupo": "viagem", "peca": "palha", "cor": "#975c2b", "passos": ["direita", "centro", "esquerda"], "objeto": "", "fala": "Já senti o balanço do barco.", "emblema": "⛵"},
  {"id": "jardinagem", "termo": "jardinagem", "nome": "Examinar a muda", "grupo": "natureza", "peca": "folha", "cor": "#47643d", "passos": ["baixo", "perto", "inclinar"], "objeto": "", "fala": "Dia de cuidar do verde.", "emblema": "🌿"},
  {"id": "plantar", "termo": "plantar", "nome": "Acomodar a semente", "grupo": "natureza", "peca": "folha", "cor": "#47643d", "passos": ["inclinar", "baixo", "pausa"], "objeto": "", "fala": "Cada semente tem seu tempo.", "emblema": "🌱"},
  {"id": "trilha", "termo": "trilha", "nome": "Conferir o terreno", "grupo": "natureza", "peca": "folha", "cor": "#47643d", "passos": ["baixo", "lado", "impulso"], "objeto": "garrafa", "fala": "Olho no caminho da trilha.", "emblema": "🥾"},
  {"id": "observacao-de-aves", "termo": "observacao de aves", "nome": "Seguir o voo", "grupo": "natureza", "peca": "folha", "cor": "#47643d", "passos": ["ouvir", "alto", "direita"], "objeto": "", "fala": "Que ave será que aparece hoje?", "emblema": "🐦"},
  {"id": "horta", "termo": "horta", "nome": "Inspecionar as folhas", "grupo": "natureza", "peca": "folha", "cor": "#47643d", "passos": ["perto", "esquerda", "baixo"], "objeto": "", "fala": "O que está crescendo na horta?", "emblema": "🥕"},
  {"id": "camping", "termo": "camping", "nome": "Olhar as estrelas", "grupo": "natureza", "peca": "folha", "cor": "#47643d", "passos": ["recuar", "alto", "pausa"], "objeto": "caneca", "fala": "Tomara que dê para ver as estrelas.", "emblema": "⛺"},
  {"id": "pintura", "termo": "pintura", "nome": "Avaliar a pincelada", "grupo": "arte", "peca": "laco", "cor": "#85415f", "passos": ["lado", "perto", "recuar"], "objeto": "pincelTinta", "fala": "Que cores você vai misturar?", "emblema": "🎨"},
  {"id": "desenho", "termo": "desenho", "nome": "Comparar proporções", "grupo": "arte", "peca": "laco", "cor": "#85415f", "passos": ["perto", "lado", "centro"], "objeto": "livro", "fala": "Olhar de novo também faz parte do desenho.", "emblema": "✏"},
  {"id": "ceramica", "termo": "ceramica", "nome": "Centralizar a peça", "grupo": "arte", "peca": "laco", "cor": "#85415f", "passos": ["baixo", "centro", "sustentar"], "objeto": "", "fala": "Hora de dar forma à argila.", "emblema": "🏺"},
  {"id": "fotografia", "termo": "fotografia", "nome": "Buscar enquadramento", "grupo": "arte", "peca": "laco", "cor": "#85415f", "passos": ["esquerda", "perto", "pausa"], "objeto": "celular", "fala": "Já encontrou seu enquadramento?", "emblema": "📷"},
  {"id": "exposicao", "termo": "exposicao", "nome": "Contemplar o quadro", "grupo": "arte", "peca": "laco", "cor": "#85415f", "passos": ["alto", "recuar", "lado"], "objeto": "ingresso", "fala": "Uma obra pode fazer a gente parar.", "emblema": "🖼"},
  {"id": "costura", "termo": "costura", "nome": "Conferir o corte", "grupo": "arte", "peca": "laco", "cor": "#85415f", "passos": ["ler", "baixo", "perto"], "objeto": "tesoura", "fala": "Primeiro a medida, depois o corte.", "emblema": "🧵"},
  {"id": "reuniao", "termo": "reuniao", "nome": "Dar a vez ao colega", "grupo": "trabalho", "peca": "gravata", "cor": "#365770", "passos": ["frente", "ouvir", "lado"], "objeto": "maleta", "fala": "Vou deixar espaço para cada ideia.", "emblema": "🗓"},
  {"id": "entrevista", "termo": "entrevista", "nome": "Cumprimentar com calma", "grupo": "trabalho", "peca": "gravata", "cor": "#365770", "passos": ["inspirar", "reverencia", "frente"], "objeto": "maleta", "fala": "Boa conversa na entrevista.", "emblema": "🤝"},
  {"id": "apresentacao", "termo": "apresentacao", "nome": "Mostrar o próximo ponto", "grupo": "trabalho", "peca": "gravata", "cor": "#365770", "passos": ["lado", "erguer", "frente"], "objeto": "livro", "fala": "Seu próximo ponto já está na agenda.", "emblema": "📊"},
  {"id": "videoconferencia", "termo": "videoconferencia", "nome": "Conferir a câmera", "grupo": "trabalho", "peca": "gravata", "cor": "#365770", "passos": ["perto", "frente", "recuar"], "objeto": "celular", "fala": "Hora de entrar na chamada.", "emblema": "💻"},
  {"id": "plantao", "termo": "plantao", "nome": "Assumir o turno", "grupo": "trabalho", "peca": "gravata", "cor": "#365770", "passos": ["ouvir", "centro", "sim"], "objeto": "caneca", "fala": "Bom turno para você.", "emblema": "⏱"},
  {"id": "orcamento", "termo": "orcamento", "nome": "Comparar valores", "grupo": "trabalho", "peca": "gravata", "cor": "#365770", "passos": ["ler", "esquerda", "direita"], "objeto": "livro", "fala": "Vale conferir os valores com calma.", "emblema": "🧮"},
  {"id": "aula-de-violao", "termo": "aula de violao", "nome": "Procurar a afinação", "grupo": "musica", "peca": "faixa", "cor": "#603d7e", "passos": ["ouvir", "perto", "pulso"], "objeto": "", "fala": "Uma corda de cada vez.", "emblema": "🎸"},
  {"id": "aula-de-piano", "termo": "aula de piano", "nome": "Acompanhar a escala", "grupo": "musica", "peca": "faixa", "cor": "#603d7e", "passos": ["esquerda", "baixo", "direita"], "objeto": "", "fala": "Que a escala flua no seu tempo.", "emblema": "🎹"},
  {"id": "bateria", "termo": "bateria", "nome": "Marcar a virada", "grupo": "musica", "peca": "faixa", "cor": "#603d7e", "passos": ["pulso", "baixo", "impulso"], "objeto": "", "fala": "Hora de brincar com o ritmo.", "emblema": "🥁"},
  {"id": "orquestra", "termo": "orquestra", "nome": "Seguir a batuta", "grupo": "musica", "peca": "faixa", "cor": "#603d7e", "passos": ["alto", "esquerda", "pulso"], "objeto": "", "fala": "De olho na regência.", "emblema": "🎻"},
  {"id": "podcast", "termo": "podcast", "nome": "Checar o microfone", "grupo": "musica", "peca": "faixa", "cor": "#603d7e", "passos": ["perto", "ouvir", "frente"], "objeto": "microfone", "fala": "O microfone já tem compromisso.", "emblema": "🎧"},
  {"id": "gravacao", "termo": "gravacao", "nome": "Esperar o sinal", "grupo": "musica", "peca": "faixa", "cor": "#603d7e", "passos": ["pausa", "alto", "frente"], "objeto": "microfone", "fala": "Tudo pronto para gravar.", "emblema": "🔴"},
  {"id": "aquario", "termo": "aquario", "nome": "Seguir o cardume", "grupo": "passeio", "peca": "palha", "cor": "#346477", "passos": ["esquerda", "perto", "direita"], "objeto": "ingresso", "fala": "Vamos acompanhar o cardume.", "emblema": "🐟"},
  {"id": "museu", "termo": "museu", "nome": "Ler a legenda", "grupo": "passeio", "peca": "palha", "cor": "#346477", "passos": ["baixo", "ler", "alto"], "objeto": "ingresso", "fala": "Às vezes a legenda muda nosso olhar.", "emblema": "🏛"},
  {"id": "zoologico", "termo": "zoologico", "nome": "Localizar um som", "grupo": "passeio", "peca": "palha", "cor": "#346477", "passos": ["ouvir", "lado", "alto"], "objeto": "garrafa", "fala": "Qual bicho você quer encontrar?", "emblema": "🐾"},
  {"id": "mirante", "termo": "mirante", "nome": "Abrir o horizonte", "grupo": "passeio", "peca": "palha", "cor": "#346477", "passos": ["erguer", "esquerda", "direita"], "objeto": "", "fala": "Uma pausa para olhar a vista.", "emblema": "🔭"},
  {"id": "planetario", "termo": "planetario", "nome": "Acompanhar a órbita", "grupo": "passeio", "peca": "palha", "cor": "#346477", "passos": ["alto", "direita", "esquerda"], "objeto": "ingresso", "fala": "Hoje o teto vira céu.", "emblema": "🪐"},
  {"id": "feira-de-artesanato", "termo": "feira de artesanato", "nome": "Observar os detalhes", "grupo": "passeio", "peca": "palha", "cor": "#346477", "passos": ["lado", "baixo", "perto"], "objeto": "sacola", "fala": "De olho no que foi feito à mão.", "emblema": "🧶"},
  {"id": "casamento", "termo": "casamento", "nome": "Saudar o casal", "grupo": "celebracao", "peca": "festa", "cor": "#943e43", "passos": ["erguer", "reverencia", "frente"], "objeto": "presente", "fala": "Dia de celebrar o casal.", "emblema": "💍"},
  {"id": "formatura", "termo": "formatura", "nome": "Receber a homenagem", "grupo": "celebracao", "peca": "festa", "cor": "#943e43", "passos": ["frente", "reverencia", "erguer"], "objeto": "trofeu", "fala": "Essa conquista merece uma pausa.", "emblema": "🎓"},
  {"id": "amigo-secreto", "termo": "amigo secreto", "nome": "Guardar a surpresa", "grupo": "celebracao", "peca": "festa", "cor": "#943e43", "passos": ["lado", "perto", "pausa"], "objeto": "presente", "fala": "O presente já tem destino.", "emblema": "🎁"},
  {"id": "cha-de-bebe", "termo": "cha de bebe", "nome": "Oferecer o mimo", "grupo": "celebracao", "peca": "festa", "cor": "#943e43", "passos": ["baixo", "perto", "frente"], "objeto": "presente", "fala": "Um carinho para a chegada.", "emblema": "🍼"},
  {"id": "confraternizacao", "termo": "confraternizacao", "nome": "Brindar em grupo", "grupo": "celebracao", "peca": "festa", "cor": "#943e43", "passos": ["esquerda", "erguer", "direita"], "objeto": "copo", "fala": "Um brinde ao encontro.", "emblema": "🥂"},
  {"id": "festa-junina", "termo": "festa junina", "nome": "Entrar na quadrilha", "grupo": "celebracao", "peca": "festa", "cor": "#943e43", "passos": ["esquerda", "reverencia", "direita"], "objeto": "", "fala": "Já ouvi o chamado da quadrilha.", "emblema": "🌽"},
];
export const porId = new Map(cenas.map(c => [c.id,c]));
export function cenaDoTexto(texto) {
  const t = ' '+String(texto || '').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/[^a-z0-9]+/g,' ').trim()+' ';
  return cenas.find(c => t.includes(' '+c.termo+' '));
}
// Olhar X/Y, inclinação do tronco e compressão. O motor interpola por molas.
const poses = {
  baixo:[2,22,2,.035], perto:[17,7,3,-.018], recuar:[1,-6,-3,.025], ler:[-14,13,-1,.015],
  frente:[0,0,0,0], sim:[0,7,1,.045], lado:[20,0,2,0], inspirar:[0,-5,0,-.045],
  erguer:[9,-16,1,-.035], pausa:[0,2,0,.008], alto:[0,-25,-2,-.015],
  ouvir:[-12,-2,-4,.012], pulso:[5,9,2,.055], reverencia:[0,20,4,.065],
  esquerda:[-24,0,-3,0], direita:[24,0,3,0], inclinar:[9,12,4,.025],
  impulso:[12,-12,2,-.06], centro:[0,0,0,.01], sustentar:[10,-6,-1,.04]
};
export const sequencias = new Map(cenas.map(c => [c.id,c.passos]));
sequencias.set('aguardar-resposta',['ouvir','pausa','frente']);
sequencias.set('confirmar-anotacao',['ler','sim','frente']);
export function executarSequencia(rig,nome) {
  const passos = sequencias.get(nome);
  if (!passos) return false;
  rig.cancelarPartitura?.();
  const {px,py,lean,sq,bx,fL,fR,aL,aR} = rig.s;
  const canais = [px,py,lean,sq,bx,fL,fR,aL,aR];
  const inicio = canais.map(canal => canal.t);
  const restaurar = () => {
    canais.forEach((canal,i) => { canal.t = inicio[i]; });
    rig.cancelarPartitura = null;
  };
  rig.cancelarPartitura = restaurar;
  const ritmo = passos.includes('pulso') || passos.includes('impulso') ? .78
    : passos.includes('sustentar') || passos.includes('ouvir') ? 1.18 : 1;
  passos.forEach((passo,i) => {
    const tempo = [0,.34,.84][i] * ritmo;
    const [x,y,inclinacao,compressao] = poses[passo];
    rig.at(tempo, () => {
      if (rig.cancelarPartitura !== restaurar) return;
      px.t = x; py.t = y;
    });
    rig.at(tempo + .09, () => {
      if (rig.cancelarPartitura !== restaurar) return;
      lean.t = inicio[2] + inclinacao;
      sq.t = inicio[3] + compressao;
      bx.t = inicio[4] + inclinacao * 2.2;
      const passoCurto = passo === 'impulso' ? 9 : 0;
      fL.t = inicio[5] + Math.max(0,inclinacao) + passoCurto;
      fR.t = inicio[6] + Math.max(0,-inclinacao);
      if (!rig.ac?.mao?.l) aL.t = inicio[7] + inclinacao * 1.8 - y * .22;
      if (!rig.ac?.mao?.r) aR.t = inicio[8] + inclinacao * 1.8 + y * .22;
    });
  });
  rig.at(1.44 * ritmo, () => { if (rig.cancelarPartitura === restaurar) restaurar(); });
  return true;
}
