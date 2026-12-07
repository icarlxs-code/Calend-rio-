/* Frases do cartão do tempo — curtas, úteis e variadas.
   Cada frase tem um id (para a memória não repetir) e pode valer só de manhã (m), à tarde (t) ou à noite (n).
   {nome} aparece em poucas frases (e só quando a pessoa tem nome); {hora}, {max}, {uvn} vêm dos dados reais. */

const F = (id, t, quando = '') => ({ id, t, quando });
export const BANCO = {
  sol: [
    F('s1', 'Hoje é dia de aproveitar o sol ☀️'), F('s2', 'Céu aberto por aí. Óculos de sol e uma garrafinha de água fazem companhia.'),
    F('s3', 'Dia bonito pra sair de casa. Só não esquece a água!'), F('s4', 'Sol brilhando! Se for ficar na rua, passa protetor.'),
    F('s5', '{nome}, o dia tá lindo. Aproveita um pouquinho de sol, com protetor.'), F('s6', 'Tempo firme: bom dia pra resolver as coisas na rua.'),
    F('s7', 'Bom dia de sol! Começa com um copo d’água 💧', 'm'), F('s8', 'A tarde segue ensolarada. Sombra e água fresca nos intervalos.', 't'),
    F('s9', 'Noite de céu limpo por aí. Ótima pra desacelerar 🌙', 'n'), F('s10', 'Céu aberto hoje à noite — se der, olha as estrelas.', 'n'),
    F('s11', 'Máxima de {max}° hoje. Dia gostoso pra estar lá fora.'), F('s12', 'Sol de presente hoje. Que tal uma caminhada curtinha?'),
  ],
  parcial: [
    F('p1', 'Sol entre nuvens: dia agradável pra resolver suas coisas.'), F('p2', 'Algumas nuvens, mas o sol aparece. Protetor não faz mal!'),
    F('p3', 'Céu meio a meio hoje. Óculos de sol na bolsa, por via das dúvidas.'), F('p4', 'Dia de sol tímido. Bom pra sair sem pressa.'),
    F('p5', 'Noite com algumas nuvens e temperatura agradável.', 'n'), F('p6', '{nome}, o tempo tá de boa hoje. Aproveita!'),
    F('p7', 'Manhã com nuvens passando. Bom começo de dia!', 'm'),
  ],
  nublado: [
    F('n1', 'O céu está nublado por aí. Um dia mais tranquilo pra organizar as tarefas.'), F('n2', 'Dia cinzento, mas sem chuva agora.'),
    F('n3', 'Nublado e calmo — bom pra colocar a agenda em dia.'), F('n4', 'Céu fechado, clima de foco. Bora riscar umas tarefas?'),
    F('n5', 'Tempo nublado. Um casaquinho leve pode ser útil mais tarde.', 't'), F('n6', 'Noite nublada e quietinha por aí.', 'n'),
    F('n7', '{nome}, dia nublado combina com café e lista de tarefas ☕', 'm'),
  ],
  neblina: [
    F('f1', 'A manhã começou com neblina. Atenção redobrada no trânsito.', 'm'), F('f2', 'Neblina por aí: farol baixo e calma no caminho.'),
    F('f3', 'Visibilidade baixa agora. Se for sair, vai com cuidado.'), F('f4', 'Tudo meio escondido na névoa. Sai com tempo, sem pressa.'),
    F('f5', 'Neblina na sua região. Na estrada, distância maior do carro da frente.'),
  ],
  chuva: [
    F('c1', 'Não esquece o guarda-chuva! A chuva tá por aí.'), F('c2', 'Chuva na sua região. Hoje é melhor sair preparado.'),
    F('c3', 'Dia de chuva: guarda-chuva na bolsa e calma no trânsito.'), F('c4', '{nome}, leva uma capa ou guarda-chuva — tá chovendo por aí.'),
    F('c5', 'Parece que a chuva vai acompanhar seu dia. Um sapato que não escorrega ajuda!'), F('c6', 'Chuvinha à noite. Bom pra ficar em casa, se der 🌧️', 'n'),
    F('c7', 'Começou o dia molhado. Sai uns minutinhos mais cedo hoje.', 'm'), F('c8', 'A previsão indica chuva na sua região. Guarda-chuva por perto!'),
  ],
  chuvaForte: [
    F('cf1', 'Chuva forte agora. Se puder, espera passar antes de sair.'), F('cf2', 'Chuva pesada por aí: evite ruas que costumam alagar.'),
    F('cf3', 'Tá caindo água pra valer. Sem pressa no caminho, tá?'), F('cf4', 'Chuva forte na sua região. Nunca atravesse rua alagada.'),
  ],
  pancadas: [
    F('pc1', 'Pode chover a qualquer momento. Leva o guarda-chuva por precaução.'), F('pc2', 'O tempo pode mudar durante o dia: sol agora, pancada depois.'),
    F('pc3', 'Pancadas de chuva por aí. Guarda-chuva na bolsa e pronto!'), F('pc4', 'Dia de vai e vem: aproveita as janelas de sol e leva o guarda-chuva.'),
    F('pc5', '{nome}, o céu tá indeciso hoje. Melhor sair com guarda-chuva.'),
  ],
  tempestade: [
    F('t1', 'Fique atento: há tempestade na sua região.'), F('t2', 'Tempo fechado com trovoadas. Evite áreas abertas e árvores.'),
    F('t3', 'Tempestade por aí. Se puder, fica num lugar coberto até passar.'), F('t4', 'Raios e chuva forte: evite sair agora, se der, e fique longe de árvores.'),
  ],
  frio: [
    F('fr1', 'Hoje pede um agasalho!'), F('fr2', 'Não esquece o casaco: a temperatura caiu na sua região.'),
    F('fr3', 'Friozinho por aí. Uma bebida quente cai bem 🧣'), F('fr4', '{nome}, se for sair, leva uma blusa a mais.'),
    F('fr5', 'Manhã gelada! Vai de camadas: dá pra tirar se esquentar.', 'm'), F('fr6', 'A noite esfriou. Coberta extra hoje 😴', 'n'),
  ],
  frioForte: [
    F('ff1', 'Frio intenso hoje. Camadas de roupa e atenção com quem sente mais o frio.'), F('ff2', 'Muito frio por aí: agasalha bem, inclusive pés e mãos.'),
    F('ff3', 'Temperatura bem baixa. Se tiver pet ou plantas, protege eles também.'),
  ],
  calor: [
    F('q1', 'Está quente por aí! Lembre-se de beber água.'), F('q2', 'Hoje o calor tá caprichando. Roupa leve e garrafinha do lado.'),
    F('q3', 'Dia quente: protetor, boné e água sempre por perto.'), F('q4', '{nome}, bebe água antes de sentir sede — hoje esquenta.'),
    F('q5', 'Máxima de {max}° hoje. Prefira a sombra no meio do dia.'), F('q6', 'Calorão à tarde. Uma pausa pra se hidratar faz diferença.', 't'),
  ],
  calorForte: [
    F('qf1', 'Calor intenso hoje. Evite o sol forte entre 10h e 16h e beba bastante água.'), F('qf2', 'Hoje o calor está forte! Água, sombra e protetor solar.'),
    F('qf3', 'Dia muito quente: atenção com crianças, idosos e pets — água pra todo mundo.'),
  ],
  neve: [F('nv1', 'Neve por aí! Agasalho completo e cuidado com o chão escorregadio.'), F('nv2', 'Que cena rara: tá nevando! Aproveita com roupa bem quente ❄️')],
  // complementos (entram quando fazem sentido)
  chuvaDepois: [
    F('cd1', 'Por enquanto seco, mas a previsão indica chuva às {hora}. Guarda-chuva na bolsa!'), F('cd2', 'Chuva prevista a partir das {hora}. Se for sair, leva o guarda-chuva.'),
    F('cd3', 'Aproveita o tempo firme: lá pelas {hora} a chuva deve chegar.'), F('cd4', '{nome}, chuva prevista pras {hora}. Melhor não sair sem guarda-chuva.'),
  ],
  uv: [F('u1', 'Índice UV {uvn} hoje: protetor solar e óculos escuros.'), F('u2', 'Sol forte (UV {uvn}). Reaplica o protetor a cada 2 horas se ficar na rua.')],
  tranquilo: [
    F('d1', 'Hoje está com cara de um dia tranquilo. Aproveita pra organizar suas coisas e cuidar de você.'), F('d2', 'Agenda livre hoje. Que tal reservar um tempinho só seu?'),
    F('d3', 'Nada marcado por enquanto. Bom dia pra adiantar o que vive ficando pra depois.'),
  ],
};

const turno = (h) => (h < 12 ? 'm' : h < 18 ? 't' : 'n');
/** escolhe uma frase do grupo que não saiu há pouco (memória: ids recentes), respeitando o turno */
export function escolhe(grupo, { hora = new Date().getHours(), recentes = [], semente = 0, nome = '' } = {}) {
  const L = (BANCO[grupo] || []).filter((f) => (!f.quando || f.quando === turno(hora)) && (nome || !f.t.includes('{nome}')));
  if (!L.length) return null;
  const livres = L.filter((f) => !recentes.includes(f.id)), P = livres.length ? livres : L;
  // o nome entra no máximo 1 a cada 4 vezes: frases com {nome} só quando a semente deixa
  const sem = P.filter((f) => !f.t.includes('{nome}')), pool = semente % 4 === 0 || !sem.length ? P : sem;
  return pool[Math.abs(semente) % pool.length];
}
export const preenche = (t, v) => { const s = t.replace(/\{(\w+)\}/g, (_, k) => (v[k] ?? '')).replace(/^, /, '').replace(/\s+/g, ' ').trim(); return s.charAt(0).toUpperCase() + s.slice(1); };
/** grupo de frases do cenário */
export function grupoDe(cen) {
  if (!cen) return 'nublado';
  if (cen.k === 'chuva') return cen.intens === 'forte' ? 'chuvaForte' : 'chuva';
  if (cen.k === 'frio') return cen.intens === 'forte' ? 'frioForte' : 'frio';
  if (cen.k === 'calor') return cen.intens === 'forte' ? 'calorForte' : 'calor';
  return BANCO[cen.k] ? cen.k : 'nublado';
}
const hh = (ms) => { const d = new Date(ms); return d.getMinutes() ? `${d.getHours()}h${String(d.getMinutes()).padStart(2, '0')}` : `${d.getHours()}h`; };
/** a frase do cartão quando nenhum compromisso pede um recado específico */
export function fraseDoTempo(cen, { agora = Date.now(), recentes = [], nome = '', max, semente = 0, semAgenda = false } = {}) {
  if (!cen) return null;
  const hora = new Date(agora).getHours(), v = { nome, max: Number.isFinite(max) ? Math.round(max) : '', hora: cen.chuvaHoje ? hh(cen.chuvaHoje.ms) : '', uvn: cen.uvNivel };
  let g = grupoDe(cen);
  if (cen.chuvaHoje && !cen.chuvaHoje.agora && !['chuva', 'pancadas', 'tempestade'].includes(cen.k) && hora < 21) g = 'chuvaDepois';
  else if (!cen.noite && ['muito alto', 'extremo'].includes(cen.uvNivel) && ['sol', 'parcial', 'calor'].includes(cen.k) && semente % 3 === 0) g = 'uv';
  else if (semAgenda && ['sol', 'parcial', 'nublado'].includes(cen.k) && semente % 3 === 1) g = 'tranquilo';
  const f = escolhe(g, { hora, recentes, semente, nome });
  return f ? { id: f.id, texto: preenche(f.t, v) } : null;
}
