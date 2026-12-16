/* Lembra Intelligence · regras (caminho determinístico, sempre disponível, inclusive sem o modelo)
   1) separa a frase em trechos (um por pedido), sem cortar em todo "e";
   2) diz o ato de fala de cada trecho (consulta, pedido, relato, correção…), o domínio e se há negação;
   3) herda a data do começo para os trechos seguintes ("Amanhã preciso A, B e C"), nunca a hora. Puro. */
import { achaValores } from './numeros.js';
import { achaDatas, achaHoras } from './tempo.js';

/* "quero sair hoje e gastar 350": pergunta de orçamento, não conta a pagar. O motor não responde; o chat de antes faz a conta */
export const ORCAMENTO = 'orçamento: o chat de antes responde';
export const ATOS = ['consulta', 'pedido', 'relato', 'correcao', 'cancela_rascunho', 'cancela_evento', 'navegacao', 'hipotese', 'citacao', 'ajuste', 'transferencia', 'clinico', 'casual', 'fora', 'desconhecido'];
export const DOMINIOS = ['agenda', 'financas', 'saude', 'ajustes', 'navegacao', 'fora'];
/* ato fino → as 5 opções públicas da pergunta "ato" */
export const ATO_PUBLICO = { consulta: 'consulta', citacao: 'consulta', pedido: 'pedido', cancela_evento: 'pedido', navegacao: 'pedido', ajuste: 'pedido', transferencia: 'pedido', relato: 'relato', correcao: 'correcao', cancela_rascunho: 'outro', hipotese: 'outro', clinico: 'consulta', casual: 'outro', fora: 'outro', desconhecido: 'outro' };

/* verbos que abrem um pedido novo (usados para separar "A, B e C") */
const VERBO_ACAO = /^(abastecer|abastece|pagar|paga|levar|leva|buscar|busca|comprar|compra|ligar|liga|marcar|marca|agendar|agenda|lembrar|lembra|avisar|avisa|ir|fazer|faz|tomar|toma|enviar|envia|mandar|manda|pegar|pega|renovar|trocar|troca|lavar|lava|limpar|limpa|estudar|treinar|correr|cozinhar|cortar|consertar|entregar|entrega|retirar|devolver|devolve|anotar|anota|cancelar|cancela|desmarca|desmarcar|apagar|apaga|tirar|tira|colocar|coloca|criar|cria|ver|visitar|passar|resolver|sacar|depositar|desliga|desligar|ativa|ativar|regar|alimentar|dar|levar|arrumar|preparar|imprimir|assinar|agendar|reservar|confirmar|convidar|convida|convide|me|tambem|so|depois|e)$/;
const SUBST_EVENTO = /^(reuniao|dentista|medico|medica|consulta|academia|cinema|aula|treino|exame|jogo|futebol|almoco|jantar|cafe|festa|aniversario|viagem|voo|show|missa|culto|terapia|psicologa|psicologo|fisioterapia|manicure|cabeleireiro|barbeiro|entrevista|prova|vacina|pilates|yoga|natacao|curso|faculdade|escola|trabalho|plantao|corte|unha|cabelo|revisao|mecanico|oficina)$/;
export const CONTA = /^(internet|luz|agua|energia|aluguel|condominio|boleto|fatura|cartao|conta|iptu|ipva|gas|telefone|celular|plano|mensalidade|escola|faculdade|seguro|financiamento|parcela|netflix|spotify|streaming|academia|tv|net|claro|vivo|tim|oi)$/;
const TELA = { retrospectiva: 'retrospectiva', financas: 'financas', financeiro: 'financas', dinheiro: 'financas', remedios: 'remedios', remedio: 'remedios', habitos: 'habitos', ciclo: 'ciclo', agenda: 'agenda', calendario: 'agenda', notas: 'notas', ajustes: 'ajustes', configuracoes: 'ajustes', perfil: 'perfil', listas: 'listas', lista: 'listas', clima: 'clima', tempo: 'clima', humor: 'humor', cinema: 'cinema', futebol: 'futebol', dupla: 'dupla', agua: 'agua' };

/* ---------- separar em trechos ---------- */
export function segmenta(prep) {
  const T = prep.toks, out = [];
  let ini = 0;
  const fecha = (fim) => { if (fim > ini) out.push({ i: ini, j: fim }); ini = fim + 1; };
  for (let k = 0; k < T.length; k++) {
    const t = T[k];
    if (t.cit) continue;
    if (t.tipo === 'sinal' && /^[.?!;]$/.test(t.o)) { fecha(k); continue; }
    if ((t.tipo === 'sinal' && t.o === ',') || (t.n === 'e' && t.o.toLowerCase() !== 'é')) {
      if (t.n === 'e' && ehNumeroVizinho(T, k)) continue;
      // "quer dizer", "ou melhor": correção fica no mesmo trecho
      const r0 = T[k + 1]?.n, r1 = T[k + 2]?.n;
      if ((r0 === 'quer' && r1 === 'dizer') || (r0 === 'ou' && r1 === 'melhor') || r0 === 'alias' || (r0 === 'na' && r1 === 'verdade')) continue;
      if (T[k - 1]?.n === 'dizer' || T[k - 1]?.n === 'melhor' || T[k - 1]?.n === 'alias') continue;
      // "Se chover, cancela o futebol": a consequência fica junto da condição
      if (/^(se|caso)$/.test(T[ini]?.n || '') && t.o === ',') continue;
      if (abrePedido(T, k + 1)) fecha(k);
    }
  }
  fecha(T.length);
  return out.filter((s) => T.slice(s.i, s.j).some((x) => x.tipo !== 'sinal' && x.tipo !== 'aspas'));
}
const ehNumeroVizinho = (T, k) => /^(vinte|trinta|quarenta|cinquenta|sessenta|setenta|oitenta|noventa|cem|cento|duzentos|trezentos|quatrocentos|quinhentos|mil|\d+)$/.test(T[k - 1]?.n || '') && /^(um|uma|dois|duas|tres|quatro|cinco|seis|sete|oito|nove|dez|vinte|trinta|quarenta|cinquenta|meia|quinze|\d+)$/.test(T[k + 1]?.n || '');
function abrePedido(T, k) {
  let a = k; while (T[a] && /^(so|tambem|depois|ai|entao|e)$/.test(T[a].n)) a++;
  const w = T[a]?.n || '';
  if (!w) return false;
  if (/^(me|nos)$/.test(w) && /^(lembra|lembre|lembrar|avisa|avise|avisar|chama|liga|manda)/.test(T[a + 1]?.n || '')) return true;
  if (VERBO_ACAO.test(w) && !/^(me|e|so|tambem|depois)$/.test(w)) return true;
  if (/^(o|a|os|as)$/.test(w) && /^(que)$/.test(T[a + 1]?.n || '')) return true; // ", o que tenho sexta"
  // substantivo de compromisso com data ou hora própria: "e dentista sexta às 14h"
  if (SUBST_EVENTO.test(w) || (/^(o|a|um|uma)$/.test(w) && SUBST_EVENTO.test(T[a + 1]?.n || ''))) {
    for (let z = a; z < Math.min(T.length, a + 6); z++) { if (T[z].tipo === 'hora' || /^(hoje|amanha|segunda|terca|quarta|quinta|sexta|sabado|domingo|dia)$/.test(T[z].n)) return true; if (T[z].tipo === 'sinal') break; }
  }
  return false;
}

/* ---------- classificar um trecho ---------- */
const INTERROG = /^(que|qual|quais|quanto|quanta|quantos|quantas|quando|onde|como|quem|cade|sera|tenho|tem|ja|eu|o que|e o|e a)\b/;
const CASUAL = new Set(['oi', 'ola', 'ei', 'opa', 'eai', 'e', 'ai', 'valeu', 'vlw', 'obg', 'brigado', 'brigada', 'por', 'favor', 'mano', 'show', 'top', 'blz', 'beleza', 'ok', 'certo', 'entendi', 'tchau', 'boa', 'muito', 'agradecido', 'agradecida', 'kkk', 'kkkk', 'haha']);
const APP = /\b(eu|meu|minha|meus|minhas|tenho|tem|paguei|gastei|tomei|marquei|lembra|lembrete|agenda|semana|mes|conta|contas|remedio|dose|reuniao|consulta|evento|compromisso)\b/;
const PASSADO = /^(caiu|entrou|chegou|paguei|gastei|recebi|tomei|comprei|fiz|fui|marquei|transferi|abasteci|ganhei|vendi|depositei|saquei|lancei|anotei|liguei|levei|busquei|entreguei|tirei|cancelei|desmarquei|terminei|acabei|corri|treinei|estudei|bebi|comi)$/;
const PEDIDO = /^(me|nos|marca|marque|marcar|agenda|agende|agendar|anota|anote|anotar|lembra|lembre|lembrar|avisa|avise|avisar|coloca|coloque|cria|crie|adiciona|adicione|bota|bote|preciso|precisamos|tenho|temos|quero|queria|gostaria|vou|vamos|remarca|remarque|remarcar|muda|mude|mover|move|passa|passe|convide|convida|convidar|chama|abre|abra|abrir|mostra|mostre|desliga|desligue|liga|ligue|ativa|ative|desativa|apaga|apague|apagar|exclui|exclua|excluir|deleta|remove|remova|tira|tire|cancela|cancele|cancelar|desmarca|desmarque|desmarcar|leva|leve|transfere|transfira|transferir|faz|faca|paga|pague|registra|registre)$/;
const TROCA_VERBO_OBJ = /^(cancela|cancele|cancelar|desmarca|desmarque|desmarcar|apaga|apague|apagar|exclui|exclua|excluir|deleta|remove|remova)$/;

export function analisaTrecho(prep, seg, rel, prefs = {}) {
  const T = prep.toks.slice(seg.i, seg.j);
  const ws = T.filter((t) => !t.cit && t.tipo !== 'sinal').map((t) => t.n);
  // palavras sem as datas e horas do começo ("amnh 7h me lembra…")
  const wsV = T.filter((t) => !t.cit && t.tipo !== 'sinal' && t.tipo !== 'hora' && t.tipo !== 'num').map((t) => t.n).filter((w, k, a) => !(k === a.findIndex((x) => !/^(hoje|amanha|ontem|depois|de|segunda|terca|quarta|quinta|sexta|sabado|domingo|as)$/.test(x)) ? false : k < a.findIndex((x) => !/^(hoje|amanha|ontem|depois|de|segunda|terca|quarta|quinta|sexta|sabado|domingo|as)$/.test(x))));
  const n = ws.join(' ');
  const temCit = T.some((t) => t.cit && t.tipo !== 'aspas');
  const fimSeg = prep.toks[seg.j];
  const pergunta = (fimSeg && fimSeg.o === '?') || T.some((t) => t.o === '?') || (prep.pergunta && seg.j >= prep.toks.length - 1);
  const motivos = [];
  const valores = achaValores(T), datas = achaDatas(T, rel), horas = achaHoras(T, prefs);
  // negação: "não", "nunca", "nem" antes do verbo principal (e não dentro de "não sei", "não esquece de")
  const iNeg = ws.findIndex((w) => /^(nao|nunca|nem|jamais)$/.test(w));
  const negacao = iNeg >= 0 && !/^nao (esquece|esqueca|deixa de|me deixa esquecer)/.test(ws.slice(iNeg).join(' '));
  let ato = 'desconhecido', dominio = null;
  const w0 = ws[0] || '', w1 = ws[1] || '';
  const primeiroVerbo = ws.find((w) => PEDIDO.test(w) || PASSADO.test(w)) || '';
  const sim = (a, m) => { ato = a; motivos.push(m); };

  if (!ws.length && temCit) sim('citacao', 'só texto citado');
  else if (/^(se|caso)$/.test(w0) && ws.length > 2) sim('hipotese', 'começa com condição');
  else if (/^(quero|queria|posso|consigo|da para|sera que (eu )?(posso|consigo|da))\b.{0,40}\b(gastar|torrar|sair|comprar)\b/.test(n) && !/\b(pagar|conta|boleto|fatura|lembra|lembre|avisa|avise|anota|anote|marca|marque|agenda|agende)\b/.test(n)) sim('desconhecido', ORCAMENTO);
  else if (temCit && /(significa|quer dizer|o que e isso|que isso)/.test(n)) sim('citacao', 'pergunta sobre texto citado');
  else if (/(qual|quanto|quantos|devo|posso|preciso|tenho que).{0,25}\b(dose|doses|miligrama|mg|comprimido|comprimidos)\b|\b(aumentar|diminuir|dobrar|parar|suspender|trocar)\b.{0,20}\b(remedio|dose|medicamento|tratamento|antibiotico)/.test(n) && !/^(me lembra|lembra|me avisa|avisa)/.test(n)) sim('clinico', 'pede orientação clínica');
  else if (/^(transfere|transferir|transfira|manda|mande|envia|envie|faz|faca|faca um|paga|pague)\b/.test(n) && /\b(pix|transferencia|reais|r\$|\d)/.test(n) && /\b(pro|para|pra|ao|a)\b\s*[a-z]+/.test(n) && /\b(agora|para|ao)\b/.test(n) && !/\b(amanha|dia|sexta|lembra)\b/.test(n)) sim('transferencia', 'pede para movimentar dinheiro');
  else if (/^(me )?(abre|abra|abrir|mostra|mostre|mostrar|ver|quero ver|vai para|ir para|leva para|leva pra)\b/.test(n) && ws.some((w) => TELA[w])) { sim('navegacao', 'pede para abrir uma tela'); dominio = 'navegacao'; }
  else if (/^(desliga|desligue|desativa|desative|liga|ligue|ativa|ative|muda|mude|troca|troque|coloca|coloque|tira|tire|aumenta|diminui)\b.{0,20}\b(animac\w*|tema|modo escuro|modo claro|escuro|claro|avisos|notificac\w*|som|sons|vibrac\w*|mascote|agua|fonte|letra)\b/.test(n)) { sim('ajuste', 'muda um ajuste do app'); dominio = 'ajustes'; }
  else if (/^(cancela|cancele|cancelar|esquece|esqueca|descarta|descarte|deixa|nao quero)( isso| tudo| isso ai| pra la| para la| mais| esse| essa)*$/.test(n)) sim('cancela_rascunho', 'cancelar o que está sendo montado');
  else if (/^(pode deixar|deixa assim|ok|beleza|blz|tranquilo|show|massa|bom dia|boa tarde|boa noite|tudo bem|e ai)$/.test(n) || (ws.length && ws.length <= 5 && ws.every((w) => CASUAL.has(w) || /^ob\w{0,4}g\w{0,2}d[oa]s?$/.test(w)))) sim('casual', 'conversa casual');
  else if (/^(me diz|me fala|me explica|explica|quero saber|queria saber|voce sabe|sabe me dizer|sabe)\b/.test(n) && !APP.test(n) && !datas.length && !horas.length && !valores.length) sim('fora', 'pergunta de conhecimento geral');
  else if (/^quando eu (falar|disser|escrever)\b/.test(n)) sim('pedido', 'define uma preferência');
  else if (/(quer dizer|ou melhor|alias|na verdade)/.test(n) && valores.length + horas.length > 0 && !PEDIDO.test(w0) && !PASSADO.test(w0)) sim('correcao', 'corrige o que acabou de dizer');
  else if (pergunta || INTERROG.test(n) && /^(o que|que|qual|quais|quanto|quanta|quantos|quantas|quando|onde|cade|sera)\b/.test(n)) {
    // "Pode marcar?" é pedido; "Eu já marquei?" é leitura
    if (/^(pode|podes|consegue|da para|dá pra|voce pode|vc pode)\b/.test(n) && /\b(marca|marcar|lembrar|lembra|agendar|anotar|colocar|criar|avisar)/.test(n)) sim('pedido', 'pedido em forma de pergunta');
    else sim('consulta', pergunta ? 'termina com ponto de interrogação' : 'começa com palavra de pergunta');
  }
  else if (/^(nao )?(ja )?(eu )?(nao )?/.test(n) && PASSADO.test(ws.find((w) => !/^(nao|ja|eu|hoje|ontem|amanha)$/.test(w)) || '')) sim('relato', 'verbo no passado');
  else if (TROCA_VERBO_OBJ.test(primeiroVerbo) && primeiroVerbo === ws.find((w) => !/^(nao|me|por|favor)$/.test(w))) sim('cancela_evento', 'pede para cancelar ou apagar algo salvo');
  else if (PEDIDO.test(wsV.find((w) => !/^(nao|por|favor|amanha|hoje|depois|so|tambem)$/.test(w)) || '')) sim('pedido', 'verbo de pedido');
  else if (ws.some((w) => SUBST_EVENTO.test(w) || CONTA.test(w)) && (datas.length || horas.length)) sim('pedido', 'compromisso com data ou hora');
  else if (VERBO_ACAO.test(w0) && !/^(me|e|so|tambem|depois)$/.test(w0) && (datas.length || horas.length)) sim('pedido', 'ação com data ou hora');
  else if (ws.length <= 3 && valores.length === 0 && datas.length === 0 && ws.every((w) => w.length < 3 || !/[aeiou]/.test(w) || /\d/.test(w) || ws.length === 1)) sim('desconhecido', 'sem palavras conhecidas');

  // domínio
  if (!dominio) {
    if (/\b(remedio|remedios|dose|doses|comprimido|pilula|medicamento|vitamina|insulina|anticoncepcional|xarope)\b/.test(n)) dominio = 'saude';
    else if (valores.length || /\b(gastei|gasto|gastos|gastar|paguei|pagar|paga|pago|recebi|receber|pix|reais|real|saldo|dinheiro|despesa|despesas|conta|contas|boleto|fatura|transferi|transfere|transferir|parcela|parcelas|custou|custa|ingresso|preco|valor|comprei)\b/.test(n) && !/\b(reuniao|dentista|medico)\b/.test(n)) dominio = 'financas';
    else if (ato === 'fora') dominio = 'fora';
    else if (datas.length || horas.length || /\b(marca|marcar|agenda|lembra|lembrar|lembrete|reuniao|compromisso|evento|tenho|dentista|medico|aula|academia|cinema|amanha|hoje|semana|dia|avisa|teste|testes|futebol)\b/.test(n)) dominio = 'agenda';
  }
  // pergunta de conhecimento geral sem nada do app: fora do escopo local
  if (ato === 'consulta' && !dominio && !/\b(eu|meu|minha|meus|minhas|tenho|tem|paguei|gastei|tomei|marquei|lembra|agenda|hoje|amanha|semana|mes)\b/.test(n)) { ato = 'fora'; dominio = 'fora'; motivos.push('pergunta fora do que o app guarda'); }
  // relato de dinheiro no futuro ("vou gastar") é previsão
  const futuro = /^(vou|vamos|irei|pretendo|devo)\b/.test(n) && /\b(gastar|pagar|receber|comprar)\b/.test(n);
  if (futuro && ato === 'pedido') { motivos.push('gasto ainda não aconteceu'); }
  return { i: seg.i, j: seg.j, n, ws, ato, dominio, negacao, pergunta: !!pergunta, futuro, valores, datas, horas, temCit, motivos };
}

/* analisa a frase inteira: trechos em ordem, com herança de data e de verbo */
export function analisaFrase(prep, rel, prefs = {}) {
  const segs = segmenta(prep);
  const tr = segs.map((s) => analisaTrecho(prep, s, rel, prefs));
  // "Marca reunião amanhã 10h e dentista sexta" / "Amanhã preciso A, B e C": o 2º e o 3º herdam o pedido
  for (let k = 1; k < tr.length; k++) {
    const a = tr[k - 1], b = tr[k];
    if ((b.ato === 'desconhecido' || (b.ato === 'pedido' && b.motivos.includes('ação com data ou hora'))) && (a.ato === 'pedido' || a.ato === 'cancela_evento' || a.herdouAto)) { b.ato = a.ato === 'cancela_evento' ? 'pedido' : a.ato; b.herdouAto = true; b.motivos.push('continua o pedido anterior'); if (!b.dominio) b.dominio = a.dominio; }
    if (b.ato === 'desconhecido' && VERBO_ACAO.test(b.ws[0] || '') && (a.ato === 'pedido' || a.herdouAto)) { b.ato = 'pedido'; b.herdouAto = true; }
    if (b.ato === 'desconhecido' && b.ws[0] === 'so' && a.negacao) { b.ato = 'pedido'; b.herdouAto = true; b.motivos.push('"só" depois de uma negação'); }
  }
  // data: a primeira data vale para os trechos seguintes até aparecer outra; nunca a hora
  let dataAtiva = null;
  for (const t of tr) {
    const d = t.datas.find((x) => x.tipo === 'data' || x.tipo === 'momento' || x.tipo === 'recorrencia');
    if (d) { dataAtiva = d; t.fonteData = 'explicito'; }
    else if (dataAtiva && (t.ato === 'pedido' || t.herdouAto)) { t.dataHerdada = dataAtiva; t.fonteData = 'herdado'; }
  }
  // uma data só no último trecho de um pedido em lista ("pagar luz e água amanhã") vale para os anteriores sem data
  const comData = tr.filter((t) => t.datas.some((x) => x.tipo === 'data'));
  if (comData.length === 1 && comData[0] === tr[tr.length - 1] && tr.length > 1) for (const t of tr.slice(0, -1)) if (!t.datas.length && !t.dataHerdada && (t.ato === 'pedido' || t.herdouAto)) { t.dataHerdada = comData[0].datas.find((x) => x.tipo === 'data'); t.fonteData = 'herdado'; }
  return tr;
}
export const TELAS = TELA;
