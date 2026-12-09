// O índice acompanha a ordem das cenas em corpo-inteiro.
const atividades = [
  /\b(caminhada|passeio a pe)\b/,
  /\b(corrida de rua|treino de corrida|correr no parque)\b/,
  /\b(trilha|caminhada na montanha)\b/,
  /\b(ensaio de meia.volta|treinar meia.volta)\b/,
  /\b(pirueta|treino de giros)\b/,
  /\b(guardar moedas|depositar moedas|contar moedas)\b/,
  /\b(escalada|alongamento de bracos)\b/,
  /\b(caminhada reflexiva|caminhar para pensar)\b/,
  /\b(treino de frenagem|aula de frenagem)\b/,
  /\b(salto em distancia|salto sobre barreiras)\b/,
  /\b(esconde.esconde)\b/,
  /\b(ensaio de susto|ensaiar cena de susto)\b/,
  /\b(treinar retorno em u|treino de curvas)\b/,
  /\b(treino de equilibrio|slackline)\b/,
  /\b(circuito de obstaculos)\b/,
  /\b(aula de danca|ensaio de danca|aula de samba)\b/,
  /\b(observar as estrelas|observar estrelas|observacao do ceu|chuva de meteoros)\b/,
  /\b(treino de agilidade|treino de zigue.zague)\b/,
  /\b(futebol|treino de penaltis|futsal)\b/,
  /\b(festa de despedida|despedida no aeroporto)\b/,
];
export function intencaoDaAgenda(titulo, serio) {
  const texto = String(titulo || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
  if (serio || /\b(nao|cancel\w*|adiar|lesao|consulta)\b/.test(texto)) return 'discreta';
  if (/\b(remar[cq]\w*|reagend\w*)\b/.test(texto)) return 'remarcada';
  if (/\b(buscar|levar|acompanhar|assistir|ver o jogo|comprar|vender|reuniao|jogo na tv|na televisao)\b/.test(texto)) return 'discreta';
  return 'atividade';
}

export function movimentoDaAgenda(titulo, serio, etapa = 'proximo') {
  if (intencaoDaAgenda(titulo, serio) !== 'atividade') return -1;
  if (etapa === 'salvo') return -1;
  const texto = String(titulo || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
  const indice = [2, 7, ...atividades.keys()].find(i => atividades[i].test(texto)) ?? -1;
  return etapa === 'concluido' ? -1 : indice;
}

export function gestoDeConclusao(titulo, serio) {
  if (intencaoDaAgenda(titulo, serio) !== 'atividade') return 'sim';
  const indice = movimentoDaAgenda(titulo, serio);
  if ([0, 1, 2, 9, 14, 17, 18].includes(indice)) return 'alivio';
  return indice >= 0 ? 'vibra' : '';
}

let interromper, preparar;
export function interrompeCena(){interromper?.();}
export async function animaCompromisso(host,indice){
  interrompeCena();
  if(!host||indice<0||!Number.isInteger(indice)||matchMedia('(prefers-reduced-motion: reduce)').matches)return;
  const cv=document.createElement('canvas'),size=192;
  cv.width=size;cv.height=size;cv.ariaHidden='true';
  cv.style.cssText='position:absolute;inset:0;width:100%;height:100%;pointer-events:none';
  const original=host.querySelector('canvas'),ctx=cv.getContext('2d');
  if(!ctx||!original)return;
  let cancelado=false,raf;
  const anterior=original.style.visibility;
  interromper=()=>{cancelado=true;cancelAnimationFrame(raf);cv.remove();original.style.visibility=anterior;interromper=null;};
  try{
    preparar??=import('./corpo-inteiro.js').then(m=>m.prepararCorpoInteiro(size,size));
    const render=await preparar;
    if(cancelado)return;
    host.append(cv);
    const inicio=performance.now();
    function frame(agora){
      if(cancelado)return;
      const t=(agora-inicio)/2900;
      if(t>=1||!host.isConnected||document.hidden||matchMedia('(prefers-reduced-motion: reduce)').matches){interrompeCena();return;}
      try{render(ctx,indice,Math.max(0,t),true);}catch{interrompeCena();return;}
      original.style.visibility='hidden';raf=requestAnimationFrame(frame);
    }
    raf=requestAnimationFrame(frame);
  }catch{preparar=null;if(!cancelado)interrompeCena();}
}
