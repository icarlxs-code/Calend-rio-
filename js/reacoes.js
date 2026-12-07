/* O Lembra reage ao que a pessoa ESCOLHE no editor: o tipo, as respostas da ficha (corte, unha, massagem…),
   o filme e o cinema. Cada reação: texto curto (com {v} = a escolha e {g:m|f|n} = gênero), cara e gesto.
   Nada sai do aparelho. */
import { genero } from './fichas.js';

const R = (txt, cara = 'feliz', gesto = 'sim') => ({ txt, cara, gesto });
const so = (s) => String(s || '').toLowerCase().normalize('NFKD').replace(/[̀-ͯ]/g, '').trim();

/* respostas específicas: "tipo:opção" (vale só naquele tipo) ou "opção" (vale em todos) */
const OP = {
  // barbearia
  'degrade': [R('Degradê? Vai sair na régua! ✂️', 'descolado', 'sobrancelha'), R('Degradê bem batido é outro nível 🔥', 'descolado', 'pisca')],
  'low fade': [R('Low fade: discreto e na moda 😎', 'descolado', 'pisca')],
  'mid fade': [R('Mid fade! Vai chegar {g:afiado|afiada|afiade} 😎', 'descolado', 'sobrancelha')],
  'navalhado': [R('Navalhado, na pegada clássica 🪒', 'descolado', 'sim')],
  'barbeiro:social': [R('Social: elegância que nunca sai de moda 👔', 'feliz', 'sim')],
  'moicano': [R('Moicano?! Ousadia que eu respeito 🤘', 'surpreso', 'pulo')],
  'na tesoura': [R('Na tesoura: trabalho de artista ✂️', 'feliz', 'sim')],
  'corte do momento': [R('O corte do momento, hein? Tá na moda 😎', 'descolado', 'pisca')],
  'barba': [R('Barba alinhada, respeito total 🧔', 'descolado', 'sim'), R('Barba feita, autoestima lá em cima 😌', 'feliz', 'pisca')],
  'pezinho': [R('Pezinho em dia: detalhe que faz diferença ✨', 'feliz', 'sim')],
  'barbeiro:sobrancelha': [R('Sobrancelha alinhada, olhar poderoso 👀', 'descolado', 'sobrancelha')],
  'luzes / nevou': [R('Nevou! Vai brilhar mais do que eu ❄️✨', 'estrelado', 'pulo')],
  'platinado': [R('Platinado?! Coragem que eu admiro ⚡', 'surpreso', 'pulo')],
  'hidratacao': [R('Hidratação: o cabelo agradece 💧', 'feliz', 'sim')],
  // salão
  'corte': [R('Corte novo, energia nova ✂️', 'feliz', 'balanca')],
  'pintar / coloracao': [R('Cor nova! Já tô curioso pra ver 🎨', 'surpreso', 'pulo')],
  'luzes / mechas': [R('Luzes! Vai brilhar mais do que eu ✨', 'estrelado', 'pulo')],
  'escova': [R('Escova feita, cabelo ao vento 💨', 'feliz', 'balanca')],
  'progressiva': [R('Progressiva: adeus, frizz! 👋', 'feliz', 'tchau')],
  'botox capilar': [R('Botox capilar: fio de novela ✨', 'estrelado', 'pisca')],
  'penteado': [R('Penteado? Tem evento chique aí, hein 👀', 'surpreso', 'sobrancelha')],
  'trancas': [R('Tranças! Paciência e muito estilo 🤎', 'apaixonado', 'sim')],
  'retoque da raiz': [R('Raiz retocada, cor impecável 🎨', 'feliz', 'sim')],
  // unha
  'francesinha': [R('Francesinha: o clássico que nunca erra 💅', 'apaixonado', 'pisca'), R('Francesinha é elegância em dez dedos 💅', 'apaixonado', 'sim')],
  'so uma base': [R('Só uma base: discreta e elegante ✨', 'calmo', 'sim')],
  'cor lisa': [R('Qual cor vai ser? Eu voto em laranja 🧡', 'feliz', 'pisca')],
  'decorada / nail art': [R('Nail art! Unha virando obra de arte 🎨', 'estrelado', 'pulo')],
  'esmaltacao em gel': [R('Em gel: brilho que dura semanas ✨', 'estrelado', 'sim')],
  'alongamento': [R('Alongamento: unhas poderosas 💅', 'descolado', 'sobrancelha')],
  'blindagem': [R('Blindagem: unha forte que nem eu 💪', 'feliz', 'soco')],
  'spa dos pes': [R('Spa dos pés! Mereceu esse mimo 🦶✨', 'apaixonado', 'balanca')],
  'maos e pes': [R('Combo completo: mãos e pés 💅', 'feliz', 'pulo')],
  'unha:pes': [R('Pezinhos caprichados 🦶', 'feliz', 'sim')],
  'unha:maos': [R('Mãos lindas, já imagino 💅', 'apaixonado', 'sim')],
  // sobrancelha e cílios
  'design': [R('Design de sobrancelha: o rosto todo muda 👀', 'surpreso', 'sobrancelha')],
  'henna': [R('Henna: sobrancelha marcadinha 🤎', 'feliz', 'sobrancelha')],
  'extensao de cilios': [R('Cílios de cinema chegando 👁️✨', 'apaixonado', 'pisca')],
  'lash lifting': [R('Lash lifting: olhar lá em cima 👀', 'apaixonado', 'pisca')],
  'brow lamination': [R('Brow lamination: sobrancelha penteadinha 💫', 'descolado', 'sobrancelha')],
  // depilação
  'cera': [R('Cera… coragem! Eu seguro sua mão 😬', 'surpreso', 'maoBoca')],
  'laser': [R('Laser: tecnologia a seu favor ⚡', 'descolado', 'sim')],
  // massagem
  'relaxante': [R('Relaxante… só de ler eu já desestressei 😌', 'calmo', 'balanca')],
  'pedras quentes': [R('Pedras quentes: nível spa 🔥', 'calmo', 'sim')],
  'drenagem linfatica': [R('Drenagem: leveza garantida 💧', 'calmo', 'sim')],
  'modeladora': [R('Modeladora: foco total 💪', 'feliz', 'soco')],
  'shiatsu': [R('Shiatsu: tradição japonesa 🙏', 'calmo', 'sim')],
  'quick massage': [R('Quick massage: rapidinha, mas renova 😌', 'calmo', 'pisca')],
  'reflexologia': [R('Reflexologia: pé feliz, corpo feliz 🦶', 'calmo', 'sim')],
  'desportiva': [R('Massagem desportiva: músculo agradece 🏃', 'feliz', 'soco')],
  // estética
  'limpeza de pele': [R('Pele limpinha, brilho natural ✨', 'feliz', 'sim')],
  'maquiagem': [R('Make! Vai arrasar 💄', 'apaixonado', 'pisca')],
  // dentista
  'canal': [R('Canal? Coragem, eu fico do seu lado 🦷', 'surpreso', 'maoBoca')],
  'clareamento': [R('Clareamento: sorriso de comercial 😁', 'estrelado', 'riso')],
  'dentista:limpeza': [R('Limpeza: dentes brilhando ✨', 'feliz', 'riso')],
  'extracao / siso': [R('Siso? Depois tem sorvete liberado 🍦', 'surpreso', 'maoBoca')],
  'manutencao do aparelho': [R('Manutenção do aparelho: sorriso em obra 🦷', 'feliz', 'riso')],
  // academia e esporte
  'pernas': [R('Dia de perna! Amanhã a escada que lute 😅', 'surpreso', 'riso')],
  'peito': [R('Dia de peito: o supino te espera 💪', 'feliz', 'soco')],
  'costas': [R('Costas: postura de campeão 💪', 'feliz', 'soco')],
  'cardio': [R('Cardio: o coração agradece 🧡', 'amor', 'pulo')],
  'full body': [R('Full body: treino completo 🔥', 'feliz', 'soco')],
  'abdomen': [R('Abdômen: tanquinho em construção 🧱', 'feliz', 'riso')],
  'goleiro': [R('Goleiro! Hoje é paredão 🧤', 'descolado', 'soco')],
  'ataque': [R('Atacante: quero ver gol ⚽', 'feliz', 'pulo')],
  'zaga': [R('Zagueiro raiz: ninguém passa 🛡️', 'descolado', 'nao')],
  'meio': [R('Meio-campo: o cérebro do time 🧠', 'feliz', 'sim')],
  // festa, viagem, reunião
  'fantasia': [R('Fantasia! Já quero ver a foto 🎭', 'surpreso', 'pulo')],
  'todo de branco': [R('Todo de branco: paz e estilo 🤍', 'calmo', 'sim')],
  'festa:social': [R('Traje social: capricha no look 👔', 'descolado', 'sobrancelha')],
  'aviao': [R('Avião! Janela ou corredor? ✈️', 'feliz', 'pulo')],
  'viagem:carro': [R('Pé na estrada! Playlist pronta? 🚗', 'feliz', 'balanca')],
  'onibus': [R('Ônibus: travesseirinho de pescoço não esquece 🚌', 'feliz', 'pisca')],
  'navio': [R('Navio?! Que chique 🛳️', 'surpreso', 'pulo')],
  'online': [R('Online: câmera ligada e fundo arrumado 💻', 'feliz', 'pisca')],
  'presencial': [R('Presencial: chega uns minutinhos antes 😉', 'feliz', 'sim')],
  'aniversario:sim': [R('Vai ter festa! Já tô ensaiando o parabéns 🎉', 'comemora', 'pulo')],
  'aniversario:nao': [R('Sem festa, mas com muito carinho 🎂', 'amor', 'sim')],
  'aniversario:nao sei': [R('Se rolar festa, me avisa que eu levo o parabéns 🎉', 'feliz', 'pisca')],
  'reforco': [R('Reforço em dia: proteção renovada 💉', 'feliz', 'soco')],
  'unica': [R('Dose única: uma picadinha e pronto 💉', 'feliz', 'sim')],
  'vacina:1a': [R('Primeira dose! Já anoto a próxima quando você quiser 💉', 'feliz', 'sim')],
  'vacina:2a': [R('Segunda dose: quase lá 💉', 'feliz', 'sim')],
  'vacina:3a': [R('Terceira dose: proteção completa 💉', 'feliz', 'soco')],
  'tatuagem:primeira': [R('Primeira tattoo?! Que momento 🖋️', 'surpreso', 'pulo')],
  'tatuagem:continuacao': [R('Continuação: a arte tá ganhando forma 🖋️', 'descolado', 'sim')],
  'tatuagem:retoque': [R('Retoque: cor viva de novo 🖋️', 'feliz', 'sim')],
  'convenio': [R('Convênio: leva a carteirinha 💳', 'feliz', 'aponta')],
  'particular': [R('Particular: guarda o recibo pro imposto de renda 🧾', 'feliz', 'aponta')],
  'sus': [R('SUS: leva o cartão do SUS e um documento 💳', 'feliz', 'aponta')],
  'castracao': [R('Castração: cuidado e amor com o bichinho 🐾', 'amor', 'sim')],
  'pet:consulta': [R('Consulta do pet: leva a carteirinha de vacina 🐾', 'feliz', 'aponta')],
  'preenchimento': [R('Preenchimento: escolhe profissional de confiança 💉', 'feliz', 'sim')],
  'microagulhamento': [R('Microagulhamento: pele renovada ✨', 'estrelado', 'sim')],
  'peeling': [R('Peeling: depois, protetor solar sem falta ☀️', 'feliz', 'aponta')],
  'botox': [R('Botox: expressão descansada ✨', 'calmo', 'pisca')],
  'estetica:avaliacao': [R('Avaliação primeiro: decisão com calma 🧡', 'calmo', 'sim')],
  'dentista:avaliacao': [R('Avaliação: sorriso no check-up 😁', 'feliz', 'riso')],
  'restauracao': [R('Restauração: dente novinho em folha 🦷', 'feliz', 'riso')],
  'implante': [R('Implante: sorriso completo de novo 😁', 'estrelado', 'riso')],
  'ombro': [R('Dia de ombro: postura de campeão 💪', 'feliz', 'soco')],
  'braco': [R('Dia de braço! Bíceps tá na fila 💪', 'feliz', 'soco')],
  'funcional': [R('Funcional: o corpo todo trabalhando 🔥', 'feliz', 'pulo')],
  'academia:alongamento': [R('Alongamento: corpo solto, cabeça leve 🧘', 'calmo', 'balanca')],
  'coringa': [R('Coringa: joga em qualquer posição! 🃏', 'descolado', 'pisca')],
  'festa:esporte': [R('Traje esporte: conforto com estilo 👟', 'feliz', 'sim')],
  'esporte fino': [R('Esporte fino: arrumad{g:o|a|e} sem exagero 👌', 'descolado', 'sobrancelha')],
  'passeio completo': [R('Passeio completo: produção caprichada ✨', 'estrelado', 'pisca')],
  'pet:exames': [R('Exames do pet: cuidado que vale ouro 🐾', 'amor', 'sim')],
  'pneus': [R('Pneus em dia, viagem segura 🛞', 'feliz', 'sim')],
  'alinhamento': [R('Alinhamento: carro na linha reta 🚗', 'feliz', 'sim')],
  'freio': [R('Freio é segurança: ótima escolha 🛑', 'feliz', 'sim')],
  'funilaria': [R('Funilaria: carro com cara de novo ✨', 'estrelado', 'pisca')],
  'vistoria': [R('Vistoria: leva o documento do carro 📄', 'feliz', 'aponta')],
  'micropigmentacao': [R('Micropigmentação: sobrancelha pronta ao acordar ✨', 'estrelado', 'sobrancelha')],
  'sobrancelha:manutencao': [R('Manutenção em dia: sobrancelha sempre alinhada 👀', 'feliz', 'sobrancelha')],
  'linha': [R('Na linha: precisão total ✨', 'feliz', 'sim')],
  'luz pulsada': [R('Luz pulsada: tecnologia a seu favor ⚡', 'descolado', 'sim')],
  'axilas': [R('Axilas: lisinhas pro verão ☀️', 'feliz', 'sim')],
  'virilha': [R('Virilha: coragem e pronto, já passou 😅', 'surpreso', 'maoBoca')],
  'buco': [R('Buço: rapidinho e resolvido ✨', 'feliz', 'pisca')],
  'rosto': [R('Rosto: pele lisinha ✨', 'feliz', 'sim')],
  'bracos': [R('Braços: tudo em ordem ✨', 'feliz', 'sim')],
  'depilacao:pernas': [R('Pernas: prontas pra bermuda e vestido ☀️', 'feliz', 'balanca')],
  'depilacao:costas': [R('Costas: aquela parte que a gente nem alcança 😅', 'feliz', 'riso')],
  'depilacao:peito': [R('Peito: pronto pra praia 🏖️', 'feliz', 'sim')],
  'restaurante:sim': [R('Reserva feita: é só chegar e sentar 🍽️', 'feliz', 'sim')],
  'restaurante:nao': [R('Sem reserva? Vai cedinho pra pegar mesa 😉', 'feliz', 'pisca')],
  // pet e carro
  'banho': [R('Vai voltar cheiroso! 🐶', 'feliz', 'balanca')],
  'tosa': [R('Tosa nova, visual novo 🐾', 'feliz', 'balanca')],
  'pet:vacina': [R('Vacina em dia, bichinho protegido 🐾', 'amor', 'sim')],
  'troca de oleo': [R('Óleo novo, motor feliz 🛢️', 'feliz', 'sim')],
  'lavagem': [R('Carro brilhando que nem eu ✨', 'estrelado', 'pisca')],
  'revisao': [R('Revisão em dia, viagem tranquila 🚗', 'feliz', 'sim')],
};
const GERAL = [R('{v}: anotado ✍️', 'feliz', 'sim'), R('Anotei: {v} ✍️', 'feliz', 'pisca'), R('{v}, combinado 👌', 'feliz', 'sim')];

/* o tipo de lembrete escolhido nos botões de cima */
const TIPO = {
  lembrete: [R('Pode falar, que eu guardo 🔔', 'feliz', 'sim')],
  aniversario: [R('Aniversário! Já tô afinando o parabéns 🎂', 'comemora', 'pulo')],
  compromisso: [R('Compromisso marcado é compromisso cumprido 📍', 'feliz', 'sim')],
  buscar: [R('Ninguém fica esperando: eu aviso antes 🚗', 'feliz', 'pisca')],
  beleza: [R('Hora do tapa no visual! ✨', 'apaixonado', 'balanca'), R('Eu não tenho um fio, mas entendo de brilho ✨', 'estrelado', 'pisca')],
  saude: [R('Cuidar de você vem em primeiro lugar 🧡', 'amor', 'sim')],
  pagar: [R('Conta anotada: juros aqui não 😎', 'descolado', 'sobrancelha')],
  receber: [R('Dinheiro entrando! Adoro esse som 💰', 'rico', 'pulo')],
  compras: [R('Lista na mão e nada esquecido 🛒', 'feliz', 'sim')],
};

const escolhe = (L, semente) => L[Math.abs([...String(semente)].reduce((h, c) => (h * 31 + c.charCodeAt(0)) | 0, 7)) % L.length];
const monta = (r, v, pronome) => ({ ...r, txt: genero(r.txt, pronome).replaceAll('{v}', v) });

/* resposta da ficha: { tipo: 'unha', valor: 'Francesinha', pronome } → { txt, cara, gesto } */
export function reacaoEscolha({ tipo, valor, pronome = '' }) {
  if (!valor) return null;
  const k = so(valor), L = OP[`${tipo}:${k}`] || OP[k] || GERAL;
  return monta(escolhe(L, `${tipo}${k}${Date.now() >> 14}`), valor, pronome);
}
export function reacaoTipo(cat, pronome = '') { const L = TIPO[cat]; return L ? monta(escolhe(L, `${cat}${Date.now() >> 14}`), '', pronome) : null; }
export function reacaoFilme(titulo, pronome = '') {
  const L = [R('{v}! Pipoca doce ou salgada? 🍿', 'feliz', 'pulo'), R('Boa! {v} na telona 🎬', 'estrelado', 'pisca'), R('{v}: já separei meu lugar 🍿', 'feliz', 'balanca')];
  return monta(escolhe(L, titulo), titulo, pronome);
}
export function reacaoCinema(rede, pronome = '') {
  const L = rede ? [R('{v}! Agora é só escolher a sessão 🎟️', 'feliz', 'aponta')] : [R('Cinema escolhido! Agora a sessão 🎟️', 'feliz', 'aponta')];
  return monta(L[0], rede, pronome);
}
export const _OP = OP; // para os testes
