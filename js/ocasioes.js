import { cenaDoTexto } from './repertorio.js';
const feriados = {
  '01-01': ['Ano Novo', 'Feliz Ano Novo! Que a gente encontre tempo para o que importa para você.'],
  '04-21': ['Tiradentes', 'Hoje é Tiradentes. A data lembra a Inconfidência Mineira.'],
  '05-01': ['Dia do Trabalho', 'Hoje é Dia do Trabalho, celebrado em vários países em 1º de maio.'],
  '09-07': ['Independência do Brasil', 'Hoje é feriado da Independência do Brasil, proclamada em 1822.'],
  '10-12': ['Nossa Senhora Aparecida', 'Hoje é o feriado de Nossa Senhora Aparecida. A data também é Dia das Crianças.'],
  '11-02': ['Finados', 'Hoje é Finados. Se quiser um momento de silêncio, a agenda pode esperar.'],
  '11-15': ['Proclamação da República', 'Hoje é feriado. Em 15 de novembro de 1889, o Brasil passou a ser uma república.'],
  '11-20': ['Dia da Consciência Negra', 'Hoje é Dia da Consciência Negra. A data homenageia Zumbi dos Palmares e a resistência negra no Brasil.'],
  '12-25': ['Natal', 'Feliz Natal! Seja qual for o seu plano, se quiser companhia, estou por aqui.'],
};
const md = d => [d.getMonth()+1,d.getDate()].map(n=>String(n).padStart(2,'0')).join('-');
function pascoa(ano) {
  const a=ano%19, b=Math.floor(ano/100), c=ano%100;
  const h=(19*a+b-Math.floor(b/4)-Math.floor((b-Math.floor((b+8)/25)+1)/3)+15)%30;
  const l=(32+2*(b%4)+2*Math.floor(c/4)-h-c%4)%7;
  const n=h+l-7*Math.floor((a+11*h+22*l)/451)+114;
  return md(new Date(ano, Math.floor(n/31)-1,n%31+1,12));
}
export function ocasiao(d = new Date()) {
  const dia=md(d), natal=false; /* tema de Natal desligado (3.2.0) */
  const tema = dia === '11-20' ? 'consciencia' : natal ? 'natal' : ['12-31','01-01'].includes(dia) ? 'virada' : dia===pascoa(d.getFullYear()) ? 'pascoa' : '';
  const depois=new Date(d); depois.setDate(d.getDate()+2);
  const proximo=feriados[md(depois)];
  const sextaSanta = data => {
    const domingo = new Date(data); domingo.setDate(data.getDate()+2);
    return md(domingo) === pascoa(domingo.getFullYear());
  };
  const fala=feriados[dia]?.[1] || (sextaSanta(d) && 'Hoje é Sexta-feira da Paixão. A data acompanha a Páscoa e muda a cada ano.') || (sextaSanta(depois) && 'Daqui a dois dias é Sexta-feira da Paixão.') || (proximo && 'Daqui a dois dias é feriado nacional: '+proximo[0]+'.') ||
    ({pascoa:'Feliz Páscoa! Escondi um ovinho no meu cantinho. Consegue achar?',virada:'Último dia do ano! Que lembrança você quer levar com você?',natal:'O Natal está chegando! Já pensou em quem gostaria de ter por perto?'}[tema]);
  return {tema,fala,chave: feriados[dia] || proximo ? dia : tema};
}
export function comentario(titulo='') {
  const t=String(titulo).normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase();
  if (/vingadores/.test(t)) return 'Vi que você marcou Vingadores! Qual é o seu herói favorito?';
  if (/homem[ -]aranha/.test(t)) return 'Homem-Aranha na agenda! Com uniforme novo ou clássico, adoro o jeito dele de chegar em cena.';
  if (/cortar (o )?cabelo|corte de cabelo/.test(t)) return 'Corte marcado! Já sabe como vai pedir para cortar?';
  if (/fazer (a )?barba/.test(t)) return 'Barba marcada! Um tempinho para cuidar de você.';
  if (/pintar (o )?cabelo/.test(t)) return 'Dia de mudar a cor! Tomara que fique do jeitinho que imaginou.';
  if (/fazer (as? )?unhas?/.test(t)) return 'Unhas na agenda! Já escolheu a cor da vez?';
  if (/fazer compras|ir ao mercado/.test(t)) return 'Compras marcadas! Vale conferir sua lista antes de sair.';
  return cenaDoTexto(titulo)?.fala || '';
}

export function consultaFeriado(pergunta, hoje = new Date()) {
  const q = String(pergunta).toLocaleLowerCase('pt-BR').trim().replace(/[?!.,]+$/,'');
  if (!/^(qual (é |e )?o pr[oó]ximo feriado( nacional)?|quando (é |e )?o pr[oó]ximo feriado( nacional)?)$/.test(q)) return '';
  const data = new Date(hoje);
  for (let dias = 1; dias <= 366; dias++) {
    data.setDate(data.getDate() + 1);
    const feriado = feriados[md(data)];
    const sexta = new Date(data); sexta.setDate(sexta.getDate() + 2);
    const nome = feriado?.[0] || (md(sexta) === pascoa(sexta.getFullYear()) ? 'Paixão de Cristo' : '');
    if (nome) return nome + ' cai em ' + data.toLocaleDateString('pt-BR', { weekday:'long', day:'numeric', month:'long' }) + '.';
  }
  return '';
}

// Três batidas legíveis: percebe o compromisso, reage ao assunto e encerra.
const entrada = ['olhaLados','sobrancelha','pisca','sim','pensa','queixo','timido','coca','balanca','tchau','pop','aponta'];
const resposta = {
  tranquila: ['pensa','sim','queixo','pisca','olhaLados','sobrancelha'],
  animada: ['pulo','riso','balanca','biceps','aponta','pop'],
  cotidiana: ['aponta','sim','sobrancelha','coca','queixo','olhaLados'],
};
const saida = ['sim','tchau','pisca','balanca','riso','olhaLados','sobrancelha','pop','timido','aponta','queixo','pensa'];
export function atuacaoDoCompromisso(titulo, serio, sortear = Math.random) {
  if (serio) return ['sim','pisca'];
  const grupo = /cinema|filme|vingadores|aranha|festa|show|treino|futebol/i.test(titulo) ? 'animada'
    : /estud|livro|leitura|aula|prova/i.test(titulo) ? 'tranquila' : 'cotidiana';
  const passos = [];
  for (const etapa of [entrada, resposta[grupo], saida]) {
    const opcoes = etapa.filter(g => !passos.includes(g));
    passos.push(opcoes[Math.floor(sortear() * opcoes.length)]);
  }
  return passos;
}

export function figurinoDoTitulo(titulo = '') {
  const t = titulo.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase();
  if (/homem[ -]aranha/.test(t)) return 'aranha';
  if (/vingadores/.test(t)) return 'vingadores';
  if (/cort(?:e|ar).*cabelo|cabeleireir/.test(t)) return 'corte';
  if (/manicure|esmalte|fazer (?:as? )?unhas?/.test(t)) return 'manicure';
  if (/barba|barbearia/.test(t)) return 'barba';
  if (/pintar.*cabelo|coloracao/.test(t)) return 'tintura';
  if (/fazer compras|ir ao mercado/.test(t)) return 'compras';
  return cenaDoTexto(titulo)?.id || '';
}
