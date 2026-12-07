/* "O que levar?": ao criar um compromisso, sugere coisas que a pessoa costuma esquecer, pelo que ela escreveu.
   Nada é obrigatório: ela marca o que quiser e pode escrever os próprios itens. Fica salvo no compromisso
   (campo `levar`: [{ t, ok }]) e aparece de novo na hora de sair, como uma lista para ir marcando. */
import { esc } from './utils.js';
import { icon } from './icons.js';

const sem = (s) => String(s || '').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '');

/* [palavras (regex sem acento), itens sugeridos] — do mais específico ao mais geral */
const REGRAS = [
  [/entrevista|processo seletivo|dinamica de grupo/, ['RG ou CNH', 'CPF', 'Currículo impresso', 'Carteira de trabalho', 'Comprovante de residência', 'Caneta', 'Portfólio', 'Roupa passada', 'Endereço e nome do recrutador']],
  [/admissao|exame admissional|primeiro dia (de|no) trabalho|contratacao/, ['RG', 'CPF', 'Carteira de trabalho', 'PIS', 'Comprovante de residência', 'Foto 3x4', 'Título de eleitor', 'Certidão de nascimento/casamento', 'Dados bancários']],
  [/dentista|odonto|ortodont|aparelho dos dentes|canal|limpeza (dos )?dente/, ['Documento com foto', 'Carteirinha do convênio', 'Raio-X / exames anteriores', 'Escova de dentes', 'Fio dental', 'Forma de pagamento']],
  [/medic|consulta|clinica|cardio|dermato|gineco|urolog|pediatra|ortoped|oftalmo|psiquiatr|endocrino|neuro|otorrino/, ['Documento com foto', 'Carteirinha do convênio', 'Cartão do SUS', 'Exames anteriores', 'Receitas e remédios que toma', 'Lista de dúvidas para o médico', 'Pedido médico / encaminhamento']],
  [/exame de sangue|coleta|laboratorio|jejum|ultrassom|ressonancia|tomografia|raio.?x|mamografia|endoscopia|colonoscopia/, ['Pedido médico', 'Documento com foto', 'Carteirinha do convênio', 'Jejum (confira as horas)', 'Exames anteriores', 'Acompanhante (se tiver sedação)', 'Lanche para depois']],
  [/vacina/, ['Cartão de vacina', 'Documento com foto', 'Cartão do SUS']],
  [/hospital|internac|cirurgia|parto|maternidade/, ['Documento com foto', 'Carteirinha do convênio', 'Exames e laudos', 'Remédios que toma', 'Carregador do celular', 'Roupas e chinelo', 'Itens de higiene', 'Acompanhante']],
  [/psicolog|terapia/, ['Anotações do que quer falar', 'Água', 'Fone de ouvido (se for online)']],
  [/futebol|fut |pelada|society|futsal|racha/, ['Chuteira', 'Meião', 'Caneleira', 'Camisa / colete', 'Short', 'Garrafa de água', 'Toalha', 'Desodorante', 'Roupa para trocar', 'Dinheiro do campo']],
  [/academia|treino|musculacao|crossfit|funcional/, ['Roupa de treino', 'Tênis', 'Garrafa de água', 'Toalha', 'Fone de ouvido', 'Cadeado', 'Pré-treino / lanche', 'Carteirinha da academia']],
  [/natacao|piscina|hidroginastica|praia/, ['Roupa de banho', 'Toalha', 'Chinelo', 'Protetor solar', 'Óculos de natação / touca', 'Saco para roupa molhada', 'Água']],
  [/corrida|caminhada|maratona|trilha|bike|pedal|ciclismo/, ['Tênis', 'Garrafa de água', 'Boné', 'Protetor solar', 'Fone de ouvido', 'Documento', 'Lanche / gel']],
  [/volei|basquete|tenis|beach tennis|padel|luta|jiu|muay|boxe|judo|karate|danca|ballet|yoga|pilates/, ['Roupa do treino', 'Tênis / sapatilha', 'Garrafa de água', 'Toalha', 'Equipamento (raquete, luva, quimono…)', 'Roupa para trocar']],
  [/filmag|gravar|gravacao|video|youtube|reels|tiktok|captacao/, ['Câmera', 'Baterias carregadas', 'Cartão de memória vazio', 'Bastão de LED', 'Estabilizador / gimbal', 'Tripé', 'Microfone de lapela', 'Carregadores', 'Rebatedor', 'Roteiro', 'HD externo']],
  [/foto|ensaio|sessao fotografica|book/, ['Câmera', 'Lentes', 'Baterias carregadas', 'Cartão de memória vazio', 'Flash / LED', 'Rebatedor', 'Tripé', 'Figurino / roupas', 'Contrato de uso de imagem']],
  [/show|evento|festival|balada|festa/, ['Ingresso', 'Documento com foto', 'Carregador portátil', 'Dinheiro / cartão', 'Protetor auricular', 'Casaco']],
  [/aniversario|niver|cha de bebe|cha de panela|casamento|batizado|formatura/, ['Presente', 'Cartão', 'Roupa separada', 'Endereço do local', 'Dinheiro / Pix do presente']],
  [/viagem|viajar|aeroporto|voo|embarque|rodoviaria|onibus para/, ['Documento com foto', 'Passagem / cartão de embarque', 'Carregador e carregador portátil', 'Remédios', 'Itens de higiene', 'Roupas', 'Cartão / dinheiro', 'Fone de ouvido', 'Travesseiro de pescoço', 'Reserva do hotel']],
  [/passaporte|consulado|visto/, ['Passaporte', 'Comprovante do agendamento', 'Foto no padrão', 'Formulário impresso', 'Comprovantes de renda', 'Taxa paga']],
  [/cartorio|reconhecer firma|procuracao|escritura|certidao/, ['RG', 'CPF', 'Comprovante de residência', 'Documentos originais', 'Cópias', 'Dinheiro para as taxas']],
  [/banco|financiamento|emprestimo|abrir conta/, ['RG ou CNH', 'CPF', 'Comprovante de residência', 'Comprovante de renda', 'Cartão do banco']],
  [/detran|cnh|habilitacao|vistoria|licenciamento|autoescola|prova de direcao/, ['CNH ou RG', 'CPF', 'Documento do carro (CRLV)', 'Comprovante de residência', 'Guia paga / boleto', 'Óculos (se usa)']],
  [/mecanic|oficina|revisao do carro|troca de oleo|pneu/, ['Documento do carro', 'Chave reserva', 'Manual / histórico de revisões', 'Forma de pagamento']],
  [/poupatempo|inss|receita federal|prefeitura|tse|titulo de eleitor|alistamento/, ['RG', 'CPF', 'Comprovante de residência', 'Comprovante do agendamento', 'Documentos originais e cópias']],
  [/escola|reuniao de pais|matricula|faculdade|aula|curso|prova|vestibular|enem|concurso/, ['Documento com foto', 'Caneta (preta, transparente)', 'Lápis e borracha', 'Material / caderno', 'Cartão de confirmação', 'Água e lanche', 'Relógio (sem ser smartwatch)', 'Calculadora (se permitido)']],
  [/reuniao|apresentacao|cliente|visita tecnica|palestra/, ['Notebook', 'Carregador', 'Apresentação salva (pen drive)', 'Bloco de notas e caneta', 'Cartões de visita', 'Contrato / proposta impressa']],
  [/mercado|supermercado|feira|atacado|compras/, ['Lista de compras', 'Sacolas retornáveis', 'Cartão / dinheiro', 'Cupons / app de desconto']],
  [/salao|cabelo|corte|barbeiro|unha|manicure|sobrancelha|depilac|maquiagem|estetica/, ['Foto de referência', 'Forma de pagamento', 'Elástico de cabelo']],
  [/veterinario|vet |pet ?shop|banho e tosa|vacina do (cachorro|gato)/, ['Carteira de vacina do pet', 'Coleira e guia', 'Caixa de transporte', 'Exames anteriores', 'Petisco', 'Saquinho para cocô']],
  [/igreja|culto|missa|celula|retiro/, ['Bíblia', 'Oferta / dízimo', 'Caderno de anotações']],
  [/churrasco|piquenique|confraternizacao|almoco na casa|jantar na casa/, ['Bebida', 'Carne / prato combinado', 'Carvão', 'Gelo', 'Sobremesa', 'Caixa de som']],
  [/mudanca|mudar de casa/, ['Caixas', 'Fita adesiva', 'Plástico bolha', 'Caneta para marcar as caixas', 'Ferramentas', 'Chaves']],
  [/obra|reforma|pedreiro|eletricista|encanador|montagem de moveis/, ['Medidas anotadas', 'Fotos do problema', 'Ferramentas', 'Forma de pagamento', 'Orçamento']],
  [/creche|bebe|filho|crianca|parquinho|pediatra/, ['Fraldas', 'Lenços umedecidos', 'Roupa reserva', 'Mamadeira / lanche', 'Brinquedo', 'Remédios', 'Cartão de vacina']],
  [/acampamento|camping|pescaria|sitio|chacara/, ['Barraca / colchonete', 'Lanterna', 'Repelente', 'Protetor solar', 'Água', 'Canivete', 'Roupas extras', 'Carregador portátil', 'Kit de primeiros socorros']],
  [/cinema|cineminha/, ['Ingresso no celular', 'Carregador portátil', 'Dinheiro da pipoca', 'Casaquinho (a sala é fria)', 'Carteirinha da meia-entrada']],
  [/encontro|\bdate\b|jantar/, ['Carteira / cartão', 'Perfume', 'Carregador portátil']],
];

/* sugestões para um título (no máximo 12, sem repetir) */
export function sugerirLevar(titulo) {
  const t = ` ${sem(titulo)} `; if (t.trim().length < 3) return [];
  const out = [];
  for (const [re, itens] of REGRAS) if (re.test(t)) for (const i of itens) if (!out.includes(i)) out.push(i);
  return out.slice(0, 14);
}

/* bloco para os editores (Pessoal e Trabalho) */
export const levarHtml = () => `<div class="fgroup levar" data-levar hidden>
  <label class="flabel">${icon('shoppingbag', 15)} Não esquecer de levar <small>(opcional · toque no que precisa)</small></label>
  <div class="levar__chips" data-lchips></div>
  <div class="levar__add"><input class="input" data-lnovo placeholder="Outra coisa…" maxlength="60" autocomplete="off"><button type="button" class="btn btn--soft btn--sm" data-lmais aria-label="Adicionar">${icon('plus', 16)}</button></div>
</div>`;

/* liga o bloco ao campo de título. Devolve () => lista escolhida [{t, ok}] */
export function ligaLevar(el, inputTitulo, inicial = []) {
  const box = el.querySelector('[data-levar]'); if (!box) return () => inicial;
  const escolhidos = new Map((inicial || []).map((x) => [x.t, x]));
  let extras = (inicial || []).map((x) => x.t);
  const desenha = () => {
    const sug = sugerirLevar(inputTitulo.value);
    const todos = [...new Set([...extras, ...sug])];
    box.hidden = !todos.length && !escolhidos.size;
    box.querySelector('[data-lchips]').innerHTML = todos.map((t) => `<button type="button" class="chip levar__c${escolhidos.has(t) ? ' is-on' : ''}" data-lt="${esc(t)}">${escolhidos.has(t) ? icon('check', 13) : ''}${esc(t)}</button>`).join('');
    box.querySelectorAll('[data-lt]').forEach((b) => (b.onclick = () => { const t = b.dataset.lt; escolhidos.has(t) ? escolhidos.delete(t) : escolhidos.set(t, { t, ok: false }); desenha(); }));
  };
  const add = () => { const i = box.querySelector('[data-lnovo]'); const t = i.value.trim().slice(0, 60); if (!t) return; if (!extras.includes(t)) extras = [t, ...extras]; escolhidos.set(t, { t, ok: false }); i.value = ''; desenha(); };
  box.querySelector('[data-lmais]').onclick = add;
  box.querySelector('[data-lnovo]').addEventListener('keydown', (e) => { if (e.key === 'Enter') { e.preventDefault(); add(); } });
  let tm; inputTitulo.addEventListener('input', () => { clearTimeout(tm); tm = setTimeout(desenha, 250); });
  desenha();
  // o bloco sempre aparece quando já há escolhas (para dar para adicionar mais)
  return () => [...escolhidos.values()].slice(0, 30);
}

/* lista para marcar na hora de sair (tela do compromisso) */
export const levarLista = (L) => (L && L.length ? `<div class="levar__lista"><h4>${icon('shoppingbag', 15)} Levar</h4>${L.map((x, i) => `<button type="button" class="levar__i${x.ok ? ' is-ok' : ''}" data-li="${i}"><span>${x.ok ? icon('check', 14) : ''}</span>${esc(x.t)}</button>`).join('')}</div>` : '');
export const levarTexto = (L) => (L && L.length ? L.filter((x) => !x.ok).map((x) => x.t).slice(0, 6).join(', ') : '');

/* ---------- "Antes de sair": o checklist vira aviso ----------
   O Lembra avisa um pouco antes de sair (ou na véspera, quando é cedo ou precisa preparar) com o que a pessoa
   costuma esquecer: no cinema, o carregador e o dinheiro da pipoca; na consulta, documento e carteirinha; na
   prova, a caneta certa. Se ela montou a própria lista, vale a dela. Tocar no aviso abre o compromisso com a
   lista para ir marcando. quando: 'antes' = 1h30 antes (cedo demais vira a véspera) · 'vespera' = noite anterior */
const SAIR = [
  { k: 'cinema', re: /cinema|cineminha/, quando: 'antes', tit: '🍿 Antes do cinema',
    itens: ['Ingresso no celular', 'Carregador portátil', 'Dinheiro da pipoca', 'Casaquinho (a sala é fria)', 'Carteirinha da meia-entrada'],
    frases: ['Antes de sair: carregador portátil, ingresso no celular e o dinheiro da pipoca 🍿', 'Checklist do cinema: carregador portátil, ingresso e o dinheiro da pipoca. A sala costuma ser gelada, leva um casaquinho 🧥', '[[filme|{filme} daqui a pouco! ]]Não esquece o carregador e o dinheiro da pipoca 🍿🎬', 'Vai de meia-entrada? Leva a carteirinha. E o carregador e o dinheiro da pipoca, hein 🍿'] },
  { k: 'show', re: /\bshow\b|festival|balada|teatro|espetaculo|musical|stand.?up/, quando: 'antes', tit: '🎟️ Antes do show',
    itens: ['Ingresso', 'Documento com foto', 'Carregador portátil', 'Dinheiro / cartão'],
    frases: ['Antes de sair: ingresso, documento com foto e carregador portátil 🎟️', 'Checklist: ingresso, documento (costumam pedir na entrada) e o carregador. Aproveita! 🎶', 'Já separou o ingresso e o documento? Carregador portátil também, que a bateria vai embora 📱'] },
  { k: 'jejum', re: /exame de sangue|coleta|jejum|laboratorio|hemograma/, quando: 'vespera', tit: '🎒 Pra amanhã',
    itens: ['Pedido médico', 'Documento com foto', 'Carteirinha do convênio', 'Lanche para depois'],
    frases: ['Amanhã tem exame: confere quantas horas de jejum ele pede e já separa o pedido médico e o documento 📋', 'Lembrete de véspera: jejum (confere as horas), pedido médico, documento e um lanchinho pra depois 🍎'] },
  { k: 'prova', re: /\bprova\b|vestibular|\benem\b|concurso|exame da oab/, quando: 'vespera', tit: '📝 Véspera de prova',
    itens: ['Documento com foto', 'Caneta preta (corpo transparente)', 'Cartão de confirmação', 'Água e lanche'],
    frases: ['Amanhã tem prova: documento com foto, caneta preta de corpo transparente e o cartão de confirmação. Dorme cedo 📝', 'Véspera de prova: separa documento, caneta e água. E confere a hora que o portão fecha ⏰'] },
  { k: 'documentos', re: /detran|autoescola|exame (de direcao|pratico|teorico)|baliza|\bcnh\b|cartorio|poupatempo|\binss\b|receita federal|consulado|passaporte|reconhecer firma|abrir conta/, quando: 'antes', tit: '📄 Antes de sair',
    itens: ['RG ou CNH', 'CPF', 'Comprovante de residência', 'Comprovante do agendamento'],
    frases: ['Antes de sair: RG ou CNH, CPF e comprovante de residência. Se foi agendado, leva o comprovante 📄', 'Confere a pasta: documentos originais, cópias e o comprovante do agendamento 📄'] },
  { k: 'saude', re: /consulta|medic[oa]|clinica|dentista|odonto|exame|ultrassom|ressonancia|tomografia|mamografia|raio.?x|vacina|cardio|dermato|gineco|urolog|pediatra|ortoped|oftalmo|endocrino|neuro|otorrino|fisioterap/, quando: 'antes', nao: /cachorro|gato|\bpet\b|veterin/, tit: '🎒 Antes de sair',
    itens: ['Documento com foto', 'Carteirinha do convênio / cartão do SUS', 'Pedido médico', 'Exames anteriores'],
    frases: ['Antes de sair: documento com foto, carteirinha do convênio (ou cartão do SUS) e o pedido, se tiver 🎒', 'Confere na bolsa: documento, carteirinha e exames anteriores, se tiver 📋', 'Já separou o documento e a carteirinha? Pedido ou exames antigos, leva também 🎒'] },
  { k: 'entrevista', re: /entrevista|processo seletivo|dinamica de grupo/, quando: 'antes', tit: '💼 Antes da entrevista',
    itens: ['RG ou CNH', 'Currículo impresso', 'Caneta', 'Endereço e nome do recrutador'],
    frases: ['Antes de sair: RG, currículo impresso e uma caneta. Você vai bem! 💼', 'Checklist da entrevista: documento, currículo e o endereço certinho. Chega uns 10 min antes 😉'] },
  { k: 'viagem', re: /viagem|viajar|aeroporto|\bvoo\b|embarque|rodoviaria/, quando: 'vespera', tit: '🧳 Amanhã tem viagem',
    itens: ['Documento com foto', 'Passagem / cartão de embarque', 'Carregador', 'Remédios', 'Itens de higiene'],
    frases: ['Separa hoje: documento com foto, passagem, carregador e os remédios. Amanhã é só sair 🧳', 'Mala pronta? Confere documento, carregador e remédios ✈️'] },
  { k: 'futebol', re: /futebol|pelada|society|futsal|\bracha\b/, quando: 'antes', tit: '⚽ Antes do jogo',
    itens: ['Chuteira', 'Caneleira', 'Garrafa de água', 'Roupa para trocar'],
    frases: ['Antes da pelada: chuteira, caneleira e água ⚽', 'Checklist do jogo: chuteira, meião, água e roupa pra trocar ⚽'] },
];
const PROPRIA = ['Não esquece de levar: {itens} 🎒', 'Antes de sair, confere: {itens} ✅', 'Já separou {itens}? 🎒'];
const hashS = (s) => { let h = 0; for (const c of String(s)) h = (h * 31 + c.charCodeAt(0)) >>> 0; return h; };
const juntaE = (L) => (L.length > 1 ? `${L.slice(0, -1).join(', ')} e ${L[L.length - 1]}` : L[0] || '');
const minDe = (hm) => { const m = /^(\d{1,2}):(\d{2})$/.exec(hm || ''); return m ? +m[1] * 60 + +m[2] : null; };
const hhmm = (n) => `${String(Math.floor(n / 60)).padStart(2, '0')}:${String(n % 60).padStart(2, '0')}`;
const dMenos1 = (d) => { const x = new Date(`${d}T12:00:00`); x.setDate(x.getDate() - 1); return `${x.getFullYear()}-${String(x.getMonth() + 1).padStart(2, '0')}-${String(x.getDate()).padStart(2, '0')}`; };

/** a regra de "antes de sair" do compromisso (ou null) */
export function regraSair(it) {
  if (!it) return null;
  if (it.ingresso || it.ficha?.tipo === 'cinema') return SAIR[0];
  const t = ` ${sem(`${it.title || ''} ${it.note || ''}`)} `;
  return SAIR.find((r) => r.re.test(t) && !(r.nao && r.nao.test(t))) || null;
}
/** os itens do checklist: a lista da própria pessoa, se tiver; senão, os da regra */
export function itensSair(it) {
  if (Array.isArray(it?.levar) && it.levar.length) return it.levar.map((x) => ({ t: x.t || String(x), ok: !!x.ok }));
  const r = regraSair(it); return r ? r.itens.map((t) => ({ t, ok: false })) : [];
}
/** o aviso "antes de sair" de um compromisso numa data: { date, time, titulo, texto } ou null */
export function avisoSair(it, date, { acorda = '06:30', dorme = '22:30' } = {}) {
  if (!it || !date || it.done || it.remind === 'none' || it.kind === 'remedio') return null;
  const propria = (it.levar || []).filter((x) => x && x.t && !x.ok);
  if ((it.levar || []).length && !propria.length) return null; // já marcou tudo: nada a lembrar
  const regra = regraSair(it);
  const rep = it.repeat && it.repeat !== 'none';
  if (it.repeat === 'daily' || (!propria.length && (!regra || rep))) return null; // repetição só com a lista que a pessoa montou
  const quando = regra?.quando || 'antes', ev = minDe(it.time), ac = minDe(acorda) ?? 390, dm = minDe(dorme) ?? 1350;
  if (quando === 'antes' && ev == null) return null; // sem horário não dá para saber quando ela sai
  const vespera = quando === 'vespera' || ev - 90 < ac + 30;
  const noite = Math.max(19 * 60, Math.min(quando === 'vespera' ? 20 * 60 : 21 * 60, dm - 60));
  const dia = vespera ? dMenos1(date) : date, hora = vespera ? hhmm(noite) : hhmm(ev - 90);
  const sem1 = `${it.id || it.title}${date}`;
  let texto;
  if (propria.length) texto = PROPRIA[hashS(sem1) % PROPRIA.length].replace('{itens}', juntaE(propria.slice(0, 4).map((x) => x.t.charAt(0).toLowerCase() + x.t.slice(1))));
  else {
    const filme = String(it.ingresso?.filme || '').trim().slice(0, 40);
    const P = regra.frases.filter((f) => !f.startsWith('[[filme|') || filme);
    texto = P[hashS(sem1) % P.length].replace(/\[\[filme\|([^\]]*)\]\]/g, (_, x) => x.replace('{filme}', filme));
  }
  const titulo = propria.length ? (vespera ? '🎒 Já separa pra amanhã' : '🎒 Antes de sair') : vespera && quando === 'antes' ? '🎒 Já separa pra amanhã' : regra.tit;
  return { date: dia, time: hora, titulo, texto, regra: regra?.k || 'propria' };
}
