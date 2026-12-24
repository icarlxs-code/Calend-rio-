/* Pílula do dia seguinte: contagem, cruzamentos e respostas (puro, sem tela, para dar para testar).

   O que as fontes dizem (e por isso o app NÃO inventa um limite por ano):
   - Não existe número máximo por ano. A OMS (critérios médicos de 2025) põe repetir a pílula, até no mesmo ciclo, na
     categoria 1: sem restrição. Repetir pode bagunçar a menstruação; não tira a fertilidade (ECEC, 2026).
   - Também não é método para o dia a dia: OMS, Ministério da Saúde e Cochrane (2014) dizem isso.
   - Efeitos: bula do levonorgestrel 1,5 mg (estudo com 1.359 mulheres) e bula do ulipristal, ambas da FDA.
   - Vomitou em até 3 horas: precisa de outra dose (ECEC, 2026).
   - Remédios que aceleram o fígado enfraquecem a pílula até 4 semanas depois de parar (bula pré-qualificada pela OMS).
   - Depois do ulipristal, hormônio só 5 dias depois (CDC, 2024).
   A escala "tranquilo / atenção / trocar o plano" é um sinal deste app para falar de método. Não é limite médico. */

const soma = (k, n) => { const d = new Date(`${k}T12:00`); d.setDate(d.getDate() + n); return d.toISOString().slice(0, 10); };
const dias = (a, b) => Math.round((new Date(`${b}T12:00`) - new Date(`${a}T12:00`)) / 86400000);
const MES3 = ['jan', 'fev', 'mar', 'abr', 'mai', 'jun', 'jul', 'ago', 'set', 'out', 'nov', 'dez'];
const dm = (k) => `${Number(k.slice(8))} ${MES3[Number(k.slice(5, 7)) - 1]}`;
const vz = (n) => `${n} ${n === 1 ? 'vez' : 'vezes'}`;
const sem = (s) => String(s || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/\s+/g, ' ').trim();
const lista = (L) => (L.length < 2 ? L.join('') : `${L.slice(0, -1).join(', ')} e ${L[L.length - 1]}`);

/* de cada 100 mulheres, quantas sentiram (bulas) · s = sintomas do Meu ciclo que batem com o efeito */
export const EFEITOS = {
  lng: [['Menstruação mais forte', 31, ['fluxoforte']], ['Enjoo', 14, ['nausea']], ['Dor na barriga', 13, ['colica', 'pelvica']], ['Cansaço', 13, ['cansaco']], ['Dor de cabeça', 10, ['cabeca']], ['Tontura', 10, ['tontura']]],
  upa: [['Dor de cabeça', 18, ['cabeca']], ['Enjoo', 12, ['nausea']], ['Dor na barriga', 12, ['pelvica']], ['Cólica', 9, ['colica']], ['Cansaço', 6, ['cansaco']], ['Tontura', 5, ['tontura']]],
};
const NOME_S = { nausea: 'enjoo', colica: 'cólica', pelvica: 'dor na barriga', cansaco: 'cansaço', cabeca: 'dor de cabeça', tontura: 'tontura', seios: 'seios doloridos', escape: 'escape' };
/* de cada 100 mulheres, quantas engravidam em 1 ano de uso comum */
export const METODOS_ANO = [['Implante', 0.1], ['DIU', 0.8], ['Injeção', 4], ['Pílula diária', 7], ['Camisinha', 13], ['Nada', 85]];

/* remédios que enfraquecem a pílula */
const CORTA = /carbamazepin|tegretol|oxcarbazepin|trileptal|fenitoin|hidantal|fenobarbital|gardenal|primidona|mysoline|topiramat|topamax|rifampicin|rifabutin|rifaldin|efavirenz|nevirapin|ritonavir|griseofulvin|hiperic|hypericum|erva de sao joao|bosentan|modafinil/;
export const cortaEfeito = (nome) => CORTA.test(sem(nome));

export const NIVEL = {
  zero: ['Nenhuma', 'Nenhuma pílula do dia seguinte nos últimos 12 meses.'],
  ok: ['Uso de emergência', 'Uma vez em 12 meses: é para isso que ela existe.'],
  atencao: ['Atenção', 'Duas vezes em 12 meses. Vale entender por que a emergência voltou.'],
  trocar: ['Hora de trocar o plano', 'A emergência virou rotina. O problema não é a contagem: é que a chance de falhar se repete a cada vez.'],
};

/**
 * junta tudo
 *  pilulas: [{ date, tipo }] · periodos: [{ ini, fim, n }] · media: duração do ciclo · sexo: [{ date, protegido, dentro }]
 *  sintomas: [{ date, s: [] }] · remedios: [nome] · metodo: { id, diario, hormonal } · prox: { de, ate } quando já há faixa
 */
export function resumoPilulas({ pilulas = [], hoje, periodos = [], media = 28, sexo = [], sintomas = [], remedios = [], metodo = {}, prox = null }) {
  const P = [...new Map(pilulas.filter((p) => p.date <= hoje).map((p) => [p.date, { date: p.date, tipo: p.tipo === 'upa' ? 'upa' : 'lng' }])).values()].sort((a, b) => (a.date < b.date ? -1 : 1));
  const y = hoje.slice(0, 4), ano = P.filter((p) => p.date.startsWith(y)), doze = P.filter((p) => dias(p.date, hoje) < 365);
  const porMes = Array.from({ length: 12 }, (_, i) => ano.filter((p) => Number(p.date.slice(5, 7)) === i + 1));
  const inis = periodos.map((x) => x.ini).sort(), ultIni = inis.filter((k) => k <= hoje).slice(-1)[0] || null;
  const ciclo = P.filter((p) => (ultIni ? p.date >= ultIni : dias(p.date, hoje) < 28));
  const ultima = P[P.length - 1] || null, desde = ultima ? dias(ultima.date, hoje) : null;
  const gaps = doze.slice(1).map((p, i) => dias(doze[i].date, p.date)), cada = gaps.length ? Math.round(gaps.reduce((a, b) => a + b, 0) / gaps.length) : null;
  const nivel = !doze.length ? 'zero' : doze.length >= 3 || (ciclo.length >= 2 && doze.length >= 2) ? 'trocar' : doze.length === 2 ? 'atencao' : 'ok';
  const risco = (a) => !a.protegido;
  // o que aconteceu depois de cada uma
  const hist = P.map((p, i) => {
    const ini = inis.filter((k) => k <= p.date).slice(-1)[0] || null, veio = inis.find((k) => k > p.date) || null, lim = veio || hoje;
    const per = veio ? periodos.find((x) => x.ini === veio) : null, outra = P[i + 1] && (!veio || P[i + 1].date < veio);
    const antesDela = sexo.filter((a) => risco(a) && a.date <= p.date && dias(a.date, p.date) <= 5).map((a) => a.date).sort();
    return { ...p, veio, mudou: veio && ini && dias(ini, veio) <= 70 ? dias(soma(ini, media), veio) : null, dur: per?.n || null,
      esperou: antesDela.length ? dias(antesDela[antesDela.length - 1], p.date) : null,
      sint: [...new Set(sintomas.filter((x) => x.date >= p.date && dias(p.date, x.date) <= 6 && x.date <= lim).flatMap((x) => x.s || []).filter((k) => NOME_S[k]))],
      depois: outra ? [] : [...new Set(sexo.filter((a) => risco(a) && a.date > p.date && a.date < (veio || '9999') && a.date <= hoje).map((a) => a.date))].sort() };
  });
  const med = hist.filter((h) => h.mudou != null), atras = med.filter((h) => h.mudou > 1), adi = med.filter((h) => h.mudou < -1);
  const cont = {}; hist.forEach((h) => h.sint.forEach((k) => { cont[k] = (cont[k] || 0) + 1; }));
  const padrao = { medidos: med.length, atrasou: atras.length, adiantou: adi.length, igual: med.length - atras.length - adi.length,
    atraso: atras.length ? Math.round(atras.reduce((t, h) => t + h.mudou, 0) / atras.length) : 0, sint: Object.entries(cont).sort((a, b) => b[1] - a[1]) };

  /* cruzamentos: [urgência 3..1, ícone, título, texto] */
  const al = [], u = hist[hist.length - 1], aberta = !!u && !u.veio && desde <= 60;
  if (aberta && u.depois.length) {
    const k = u.depois[u.depois.length - 1], n = dias(k, hoje);
    al.push([3, 'alert', 'Teve relação depois da pílula', `Em ${lista(u.depois.slice(-3).map(dm))}, sem proteção. A pílula de ${dm(u.date)} não cobre essa relação: ela pode só ter adiado o óvulo para esses dias.${n <= 5 ? ` Se não quer engravidar, ainda dá tempo de tomar outra${u.tipo === 'upa' ? ' (a mesma, de ulipristal)' : ''}: ${u.tipo === 'upa' ? `até ${dm(soma(k, 5))}` : n <= 3 ? `até ${dm(soma(k, 3))}` : `até ${dm(soma(k, 5))}, mas a de levonorgestrel já age pouco nesse prazo: pergunte no posto sobre o DIU de cobre`}. Pode tomar de novo.` : ' Faça um teste 3 semanas depois dessa relação.'}`]);
  }
  const par = P.length > 1 ? [P[P.length - 2], ultima] : null;
  if (par && par[0].tipo !== par[1].tipo && dias(par[0].date, par[1].date) <= 5 && desde <= 30) al.push([3, 'pill', 'Dois tipos diferentes em menos de 5 dias', `Você anotou levonorgestrel e ulipristal com ${dias(par[0].date, par[1].date)} ${dias(par[0].date, par[1].date) === 1 ? 'dia' : 'dias'} de diferença. Um pode atrapalhar o outro. Fale com a farmácia ou o posto e, se precisar repetir, repita o mesmo tipo.`]);
  const corta = [...new Set(remedios.filter(cortaEfeito).map((x) => x.split('|')[0]))] /* 'nome|princípio ativo' */;
  if (corta.length) al.push([aberta ? 3 : 2, 'pill', `${corta[0]} pode enfraquecer essa pílula`, `${lista(corta)} ${corta.length > 1 ? 'podem fazer' : 'pode fazer'} o corpo gastar a pílula do dia seguinte mais rápido, e ela falha mais. O DIU de cobre não sofre com isso. Avise na farmácia ou no posto que você usa ${corta.length > 1 ? 'esses remédios' : 'esse remédio'}. Não pare o seu tratamento por conta própria.`]);
  if (aberta && u.tipo === 'upa' && metodo.hormonal && desde < 5) al.push([2, 'clock', 'Espere 5 dias para voltar ao hormônio', `O ulipristal e o hormônio do seu método se atrapalham. Volte a partir de ${dm(soma(u.date, 5))} e use camisinha até lá e na semana seguinte.`]);
  if (aberta && u.sint.includes('nausea') && desde <= 1) al.push([2, 'alert', 'Sentiu enjoo', 'Se vomitou em até 3 horas depois de tomar, a pílula pode não ter sido absorvida: procure a farmácia ou o posto para outra dose.']);
  if (aberta && prox?.ate && hoje > prox.ate) al.push([3, 'flask', 'Passou da faixa e não desceu', `Era para descer até ${dm(prox.ate)}. Faça um teste de farmácia hoje.`]);
  if (ciclo.length >= 2) al.push([2, 'droplet', `${ciclo.length} pílulas neste ciclo`, 'Pode, e não é perigoso. Mas a menstruação deve ficar bem fora do lugar neste mês, com escapes no meio.']);
  if (nivel === 'trocar' && !metodo.hormonal && !['cobre', 'laqueadura'].includes(metodo.id)) al.push([1, 'shield', 'Você está sem um método fixo', `Foram ${vz(doze.length)} em 12 meses${cada ? `, uma a cada ${cada >= 45 ? `${Math.round(cada / 30)} meses` : `${cada} dias`}` : ''}. Um método que funciona todo dia te tira desse susto. No posto de saúde tem DIU, injeção e pílula de graça.`]);
  al.sort((a, b) => b[0] - a[0]);
  return { hoje, y, P, ano: ano.length, doze: doze.length, ciclo: ciclo.length, porMes, ultima, desde, cada, nivel, hist, padrao, aberta, alertas: al, prox };
}

/** o que acontece daqui para a frente: [{ de, ate, t, d, s: 'foi'|'agora'|'vem' }] */
export function linhaPilula(p, { hoje, prox = null, teste = null, vomita = true } = {}) {
  const L = [];
  if (vomita) L.push({ de: p.date, ate: p.date, r: 'Primeiras 3 horas', t: 'O corpo absorve a pílula', d: 'Se vomitar nesse tempo, precisa de outra dose.' });
  L.push({ de: p.date, ate: soma(p.date, 2), t: 'Pode dar enjoo, dor de cabeça e cansaço', d: 'É a dose alta de hormônio. Costuma passar sozinho em poucos dias.' });
  L.push({ de: soma(p.date, 2), ate: soma(p.date, 7), t: 'Pode vir um escape', d: 'Um sangramento pequeno fora de hora. Não é a menstruação e não prova que funcionou.' });
  if (prox?.de && prox.ate > p.date) L.push({ de: prox.de, ate: prox.ate, t: 'A menstruação deve descer', d: 'Pode adiantar ou atrasar até 1 semana, mais forte ou mais fraca que o normal.' });
  const tk = teste || (prox?.ate ? soma(prox.ate, 1) : soma(p.date, 21));
  L.push({ de: tk, ate: null, t: 'Não desceu? Faça o teste', d: 'É a única forma de ter certeza. Sangrar pouco não garante.' });
  let achou = false;
  return L.map((x, i) => { const s = hoje > (x.ate || '9999') || (i === 0 && vomita && hoje > p.date) ? 'foi' : hoje >= x.de && !achou ? 'agora' : 'vem'; if (s === 'agora' && !(i === 0 && vomita)) achou = true; return { ...x, s, r: x.r || (x.ate ? `${dm(x.de)} a ${dm(x.ate)}` : `A partir de ${dm(x.de)}`) }; });
}

/** em palavras: o que ela já viveu com a pílula */
export function textoPadrao(R) {
  const p = R.padrao, o = [];
  if (p.medidos) {
    const q = [p.atrasou && `atrasou em ${p.atrasou} (uns ${p.atraso} ${p.atraso === 1 ? 'dia' : 'dias'})`, p.adiantou && `adiantou em ${p.adiantou}`, p.igual && `veio no dia em ${p.igual}`].filter(Boolean);
    o.push(`${p.medidos === 1 ? 'Na vez em que deu para medir' : `Nas ${p.medidos} vezes em que deu para medir`}, a menstruação ${p.medidos === 1 ? (p.atrasou ? `atrasou ${p.atraso} ${p.atraso === 1 ? 'dia' : 'dias'}` : p.adiantou ? 'adiantou' : 'veio perto do dia') : lista(q)}.`);
  }
  if (p.sint.length) o.push(`Você anotou ${lista(p.sint.slice(0, 3).map(([k, n]) => `${NOME_S[k]}${R.P.length > 1 ? ` (${n} de ${R.P.length})` : ''}`))} na semana depois.`);
  return o.join(' ');
}
export const nomeEfeito = (k) => NOME_S[k] || k;

/* ---------- o assistente ---------- */
const MARCA = /\b(diad|postinor|pozato|pilem|neodia|poslov|previdez|hora h|levonorgestrel|ulipristal|ellaone)\b/;
const EMERG = /\b(pilulas?|comprimidos?|remedios?|contracepc\w+|contraceptiv\w+|anticoncepc\w+) (do|de|para o|pro) (dia seguinte|emergencia)\b/;
export const falaDaPilula = (q) => { const s = sem(q); return EMERG.test(s) || MARCA.test(s); };
const SEGUE = /^(e |mas |entao )?(quantas?\b.*(posso|tom|limite|max)|faz mal|posso tomar (de novo|outra|mais)|(quais |e )?(os |sao os )?efeitos|efeito colateral|vai atrasar|atrasa\b|deixa infertil|qual o (limite|maximo)|e se eu vomitar|corta o efeito)/;

/** o que ela quer: { k: 'anotar', date, tipo } | { k: 'limite'|'conta'|'efeitos'|… } | null · recente: acabou de falar disso */
export function entendePilula(q, hoje, { recente = false, diaria = false } = {}) {
  const s = sem(q), tema = falaDaPilula(q) || (!diaria && /\bquantas pilulas\b.*\b(ano|mes|ainda posso|no maximo)\b/.test(s));
  if (!tema && !(recente && SEGUE.test(s))) return null;
  if (/\b(lembr\w+|agend\w+|marc(a|ar|que) (uma |a )?consulta|comprar|compra)\b/.test(s)) return null;
  const perg = /\?|^(quant|qual|quais|quando|como|o que|sera|posso|pode|por que|porque|faz|vai|e se|tem)\b|\bfaz mal\b/.test(s);
  if (/\btomei\b/.test(s) && !/\bnao tomei\b|\bvezes\b|\bvez\b|\bquantas?\b/.test(s) && (!perg || /\be agora\b/.test(s))) {
    let date = hoje; const d = s.match(/\bdia (\d{1,2})\b(?:\s*(?:\/|de)\s*(\w+))?/);
    if (/\banteontem\b/.test(s)) date = soma(hoje, -2); else if (/\bontem\b/.test(s)) date = soma(hoje, -1);
    else if (d) {
      const n = Number(d[1]); let y = Number(hoje.slice(0, 4)), m = Number(hoje.slice(5, 7));
      const mm = d[2] ? (/^\d+$/.test(d[2]) ? Number(d[2]) : MES3.findIndex((x) => d[2].startsWith(x)) + 1) : 0;
      if (mm >= 1 && mm <= 12) { m = mm; } else if (n > Number(hoje.slice(8))) { m -= 1; if (!m) { m = 12; y -= 1; } }
      const k = (yy) => `${yy}-${String(m).padStart(2, '0')}-${String(n).padStart(2, '0')}`;
      date = k(y) > hoje ? k(y - 1) : k(y);
      if (n < 1 || n > new Date(y, m, 0).getDate()) return { k: 'geral' };
    } else { const h = s.match(/\bha (\d{1,2}) dias?\b/); if (h) date = soma(hoje, -Number(h[1])); }
    return { k: 'anotar', date, tipo: /ulipristal|ellaone/.test(s) ? 'upa' : 'lng' };
  }
  if (/\bvomit/.test(s)) return { k: 'vomito' };
  if (/\babort/.test(s)) return { k: 'aborto' };
  if (/infertil|esteril|fertilidade|cancer|faz mal|perigos|\bmal\b|risco (a|para) (a )?saude|prejudic/.test(s)) return { k: 'mal' };
  if (/quant.*(posso|pode|podemos|maximo|limite|permitid)|limite|maximo|(posso|pode) (tomar|usar) (de novo|outra|mais|duas|2|varias|quantas)|tomar (duas|2|de novo|outra)/.test(s)) return { k: 'limite' };
  if (/quant|vezes|\bja tomei\b|ultima vez|quando (foi|tomei)/.test(s) && !/tempo|horas|dias (depois|apos)/.test(s)) return { k: 'conta' };
  if (/efeito.*(corta|perde)|corta|antibiotic|alcool|beb(er|i|ida)|interfere|outro remedio/.test(s)) return { k: 'corta' };
  if (/efeito|colatera|enjoo|sintoma|normal sentir|reac|dor/.test(s)) return { k: 'efeitos' };
  if (/atras|adiant|menstru|desce|sangr|escape/.test(s)) return { k: 'menstruacao' };
  if (/engravid|gravid|funciona|falha|eficac|chance|garant|confiavel|proteg/.test(s)) return { k: 'chance' };
  return { k: 'geral' };
}

const contagem = (R) => (!R.P.length ? 'Você ainda não anotou nenhuma pílula do dia seguinte.'
  : `Você tomou **${vz(R.ano)}** em ${R.y}${R.doze !== R.ano ? ` e ${vz(R.doze)} nos últimos 12 meses` : ''}. A última foi em ${dm(R.ultima.date)}${R.ultima.date.startsWith(R.y) ? '' : ` de ${R.ultima.date.slice(0, 4)}`}${R.desde === 0 ? ' (hoje)' : R.desde === 1 ? ' (ontem)' : `, há ${R.desde} dias`}.`);
const alertaDe = (R, max = 1) => R.alertas.filter((a) => a[0] >= 2).slice(0, max).map((a) => `\n\n**${a[2]}.** ${a[3]}`).join('');
const planoDe = (R) => (R.nivel === 'trocar' ? '\n\n**Falando sério:** a emergência virou rotina. Cada vez tem uma chance nova de falhar, e isso se soma. Vale marcar uma consulta para escolher um método fixo. DIU, injeção e pílula são de graça no posto.' : R.nivel === 'atencao' ? '\n\n**Atenção:** já foram 2 em 12 meses. Se a camisinha estoura ou falta, vale pensar num método fixo.' : '');

/** a resposta do assistente com os dados dela. chance: () => texto · R pode ser de quem não anotou nada */
export function respondePilula(a, R, { chance = null, curto = false } = {}) {
  // na mesma conversa o conselho não se repete a cada resposta (só o que é urgente)
  const alerta = (R2) => (curto ? '' : alertaDe(R2)), plano = (R2) => (curto ? '' : planoDe(R2));
  const px = R.aberta && R.prox?.de ? R.prox : null;
  switch (a.k) {
    case 'anotado': return `Anotei a pílula do dia seguinte de ${dm(a.date)} ✓ Foi a **${R.ano}ª de ${R.y}**.\n\nO que esperar:\n• Vomitou em até 3 horas? Precisa de outra dose.\n• Enjoo, dor de cabeça e cansaço podem vir nos primeiros dias.\n• ${px ? `A menstruação pode vir de ${dm(px.de)} a ${dm(px.ate)}.` : 'A menstruação pode adiantar ou atrasar até 1 semana.'}\n• Ela não protege as próximas relações: use camisinha até descer.${px ? `\n• Se não descer até ${dm(px.ate)}, faça um teste.` : ''}${alerta(R)}${plano(R)}`;
    case 'limite': return `**Não existe um número máximo por ano.** A OMS diz que dá para tomar de novo sempre que precisar, até no mesmo ciclo. Então não vou te dizer "ainda pode X": esse número seria inventado, e você poderia deixar de tomar numa hora em que precisa.\n\n${contagem(R)}\n\nO que é verdade: ela é para emergência. Repetir bagunça a menstruação, e cada vez pode falhar.${plano(R)}${alerta(R)}`;
    case 'conta': return `${contagem(R)}${R.cada && R.doze > 1 ? ` Dá uma a cada ${R.cada >= 45 ? `${Math.round(R.cada / 30)} meses` : `${R.cada} dias`}, mais ou menos.` : ''}${textoPadrao(R) ? `\n\n${textoPadrao(R)}` : ''}${plano(R)}${alerta(R)}`;
    case 'efeitos': { const t = R.ultima?.tipo || 'lng'; return `Os mais comuns, de cada 100 mulheres (bula do ${t === 'upa' ? 'ulipristal' : 'levonorgestrel'}):\n${EFEITOS[t].map(([n, v]) => `• ${n}: ${v}`).join('\n')}\n\nCostumam passar em poucos dias. ${textoPadrao(R)}\n\nProcure atendimento se tiver dor forte na barriga, desmaio ou sangramento que encharca um absorvente por hora.`.replace(' \n', '\n'); }
    case 'mal': return `Pelo que se sabe, não: ela não deixa infértil e repetir não é perigoso para a maioria das mulheres. O que ela faz é bagunçar a menstruação e dar mal-estar por uns dias.\n\nO risco real é outro: ela falha, e quem depende só dela fica mais exposta a engravidar. E não protege de infecções.\n\n${contagem(R)}${plano(R)}`;
    case 'vomito': return 'Vomitou em até 3 horas depois de tomar? A pílula pode não ter sido absorvida: vá logo à farmácia ou ao posto para outra dose. Passou de 3 horas? Ela já foi absorvida, não precisa repetir.';
    case 'aborto': return 'Não é abortiva. Ela atrasa a saída do óvulo, para ele não encontrar o espermatozoide. Se a gravidez já começou, ela não interrompe e não faz efeito.';
    case 'corta': return `Alguns remédios enfraquecem a pílula: para convulsão (carbamazepina, fenitoína, fenobarbital, topiramato), rifampicina, alguns de HIV (como efavirenz) e erva-de-são-joão. Vale até 4 semanas depois de parar. Antibióticos comuns, como amoxicilina, não cortam. Álcool também não, mas vomitar em até 3 horas corta.${R.alertas.filter((x) => /enfraquece/.test(x[2])).map((x) => `\n\n**${x[2]}.** ${x[3]}`).join('')}`;
    case 'menstruacao': return `${px ? `Você tomou em ${dm(R.ultima.date)}. A menstruação pode vir de **${dm(px.de)} a ${dm(px.ate)}**. Se não descer até lá, faça um teste.` : 'Ela pode adiantar ou atrasar a menstruação em até 1 semana, e vir mais forte ou mais fraca. Passou de 1 semana de atraso, faça um teste.'} Um escape nos primeiros dias é comum e não é a menstruação.${textoPadrao(R) ? `\n\n${textoPadrao(R)}` : ''}`;
    case 'chance': return `Ela reduz bastante, mas não zera. O levonorgestrel evitou 95 de cada 100 gravidezes esperadas quando tomado em 24 horas, 85 em 48 e 58 em 72 (estudo da OMS). Se o óvulo já saiu ou está saindo, quase não age. E não cobre as próximas relações.${R.aberta && chance ? `\n\n${chance()}` : ''}`;
    default: return `${contagem(R)}\n\nEla atrasa a saída do óvulo. Funciona melhor quanto antes: a de levonorgestrel em até 3 dias, a de ulipristal em até 5. Não protege as próximas relações e pode mexer na menstruação em até 1 semana.${alerta(R)}${plano(R)}`;
  }
}
