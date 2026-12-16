/* Comandos do app pelo assistente: abrir e fechar qualquer tela, notas, listas, suporte, trabalho.
   Roda ANTES do motor de lembretes: "abre os ajustes" nunca vira "Para quando é…?".
   entende(q) é puro (testado); executa(c) mexe no app. */
const sem = (s) => String(s || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[?!.,;]+/g, ' ').replace(/\s+/g, ' ').trim();

const ABRE = '(?:abre|abra|abrir|abri|mostra|mostre|mostrar|me mostra|ver|veja|quero ver|me leva (?:pra|para|pro|ao|a)|leva (?:pra|para|pro)|vai (?:pra|para|pro)|ir (?:pra|para|pro)|volta (?:pra|para|pro)|entra(?:r)? (?:em|no|na)|acessa(?:r)?|cade|onde (?:fica|ta|esta)|quero (?:ir|entrar)(?: (?:pra|para|pro|no|na|em))?)';
// [alvo, padrão do nome da tela, texto]
const TELAS = [
  ['inicio', /\b(inicio|tela inicial|home|comeco)\b/, 'Abrindo o Início.'],
  ['agenda', /\b(agenda|calendario|meus compromissos)\b/, 'Abrindo a Agenda.'],
  ['ajustes', /\b(ajustes?|configurac\w*|config|preferencias|opcoes do app)\b/, 'Abrindo os Ajustes.'],
  ['organizar', /\b(organizar|minhas listas|listas)\b/, 'Abrindo o Organizar.'],
  ['notas', /\b(notas?|anotac\w*|bilhetes?)\b/, 'Abrindo suas notas.'],
  ['financas', /\b(financeiro|financas|dinheiro|minhas contas|carteira)\b/, 'Abrindo o Financeiro.'],
  ['ciclo', /\b(meu ciclo|ciclo|menstruac\w*|saude intima|minha saude)\b/, 'Abrindo o Meu ciclo.'],
  ['remedios', /\b(remedios?|medicamentos?)\b/, 'Abrindo seus remédios.'],
  ['suporte', /\b(suporte|atendimento|ajuda do lembra|falar com (?:voces|a equipe|alguem))\b/, 'Abrindo o Suporte. Escreva sua mensagem e a equipe responde em até 24h.'],
  ['lixeira', /\b(lixeira|apagados|excluidos)\b/, 'Abrindo a lixeira.'],
  ['novidades', /\b(novidades|o que mudou|atualizac\w*)\b/, 'Abrindo as novidades.'],
  ['planos', /\b(planos?|assinatura|premium|plano pro)\b/, 'Abrindo os planos.'],
  ['privacidade', /\b(privacidade|meus dados|termos)\b/, 'Abrindo a privacidade.'],
  ['perfil', /\b(meu perfil|perfil)\b/, 'Abrindo seu perfil.'],
  ['amigos', /\b(amigos?)\b/, 'Abrindo seus amigos.'],
  ['ranking', /\b(ranking)\b/, 'Abrindo o ranking.'],
  ['conquistas', /\b(conquistas?|emblemas?|medalhas?)\b/, 'Abrindo suas conquistas.'],
  ['retro', /\b(retrospectiva|meu ano)\b/, 'Abrindo sua retrospectiva.'],
  ['atrasados', /\b(atrasad[oa]s?)\b/, 'Abrindo o que ficou para trás.'],
  ['trabalho', /\b(trabalho|modo trabalho|empresa)\b/, 'Indo para o Trabalho.'],
  ['pessoal', /\b(pessoal|modo pessoal|minha vida)\b/, 'Indo para o Pessoal.'],
];
const AJUDA = [
  [/notifica|avisos?|alerta/, 'ajustes', 'As notificações ficam em Ajustes → Notificações. Se quiser, é só me dizer "ativar notificações" que eu ligo daqui.'],
  [/\btema\b|modo escuro|modo claro|cor do app/, 'tema', ''],
  [/mascote|bonequinho|sininho/, 'ajustes', 'Dá para ligar ou desligar o mascote daqui: diga "desliga o mascote" ou "liga o mascote".'],
  [/senha/, 'ajustes', 'Para trocar a senha: Ajustes → Conta → Trocar senha.'],
  [/apagar (minha )?conta|excluir (minha )?conta/, 'privacidade', 'Para apagar a conta e os dados: Ajustes → Privacidade e dados → Apagar minha conta.'],
  [/\btime\b|futebol/, 'ajustes', 'Para escolher seu time, diga "meu time é o Flamengo" (por exemplo) ou vá em Ajustes → Futebol.'],
  [/meu nome|me chama|apelido/, 'ajustes', 'Para mudar como eu te chamo, diga "me chama de Ju" (por exemplo).'],
  [/cancelar (o )?plano|assinatura/, 'planos', 'A assinatura é cancelada pela loja (Google Play ou App Store) ou em Ajustes → Plano.'],
];
const DATA = /\b(hoje|amanha|segunda|terca|quarta|quinta|sexta|sabado|domingo|dia \d|\d{1,2}h|\d{1,2}:\d\d|as \d)\b/;

/** "abre os ajustes" → {tipo:'abrir', alvo}; "fecha" → {tipo:'fechar'}; notas/listas → consultas e ações. null = não é comando */
export function entende(q, { listas = [] } = {}) {
  const s = sem(q);
  if (!s || s.length > 140) return null;
  // fechar
  if (/^(fecha|fechar|feche|fecha isso|fecha tudo|fechar tudo|sai daqui|sair daqui|volta|voltar|fecha o chat|fecha a conversa)$/.test(s)) return { tipo: 'fechar', texto: 'Fechando.' };
  // sair da conta: nunca sozinho
  if (/\b(sair da (minha )?conta|deslogar|fazer logout|logout)\b/.test(s)) return { tipo: 'abrir', alvo: 'ajustes', texto: 'Por segurança eu não saio da sua conta sozinho. Abri os Ajustes: o botão "Sair" fica no fim da tela.' };
  // suporte com mensagem: "manda pro suporte que o app travou"
  if (/\b(suporte|atendimento)\b/.test(s) && /\b(falar|fala|chamar|chama|contato|mensagem|reclamar|ajuda|problema|preciso)\b/.test(s)) return { tipo: 'abrir', alvo: 'suporte', texto: TELAS.find((t) => t[0] === 'suporte')[2] };
  // nota nova: "anota: senha do wifi…", "cria uma nota: …"
  let m = s.match(/^(?:cria|crie|criar|faz|faca|fazer|nova|adiciona|salva|guarda)\s+(?:uma\s+)?(?:nota|anotacao|bilhete)\s*(?:que|de|:|-)?\s*(.+)$/) || s.match(/^(?:anota|anote|anotar)(?:\s+ai)?\s*(?::|que)\s*(.+)$/);
  if (m && !DATA.test(m[1])) { const orig = String(q).replace(/^[^:]*:\s*/, '').trim(); const tx = /:/.test(q) ? orig : m[1]; return { tipo: 'nota', texto: tx.charAt(0).toUpperCase() + tx.slice(1) }; }
  // item na lista: "adiciona arroz na lista de compras", "coloca pão na lista do mercado"
  m = s.match(/^(?:adiciona|adicione|adicionar|coloca|coloque|bota|poe|põe|inclui|acrescenta|anota|poe)\s+(.+?)\s+(?:na|a|em|pra|para)\s+(?:minha\s+)?lista(?:\s+(?:de|do|da)\s+(.+))?$/);
  if (m) { const l = acha(listas, m[2] || ''); return { tipo: 'item', itens: m[1].split(/\s*(?:,| e )\s*/).filter(Boolean), lista: l, nomeLista: m[2] || '' }; }
  // consultas de notas e listas
  if (/\b(quais|qual|o que|oque|me (diz|fala|mostra)|mostra|lista)\b.*\b(notas?|anotei|anotac\w*)\b|^o que (eu )?anotei|^quantas notas/.test(s) && !/lista/.test(s)) return { tipo: 'ver_notas' };
  m = s.match(/\b(?:o que tem|oque tem|que tem|quais itens|o que falta|o que ta|o que esta)\b.*\blista(?:\s+(?:de|do|da)\s+(.+))?$/);
  if (m) return { tipo: 'ver_lista', lista: acha(listas, m[1] || ''), nomeLista: m[1] || '' };
  if (/\b(quais|qual)\b.*\b(minhas|as) listas\b|^minhas listas$/.test(s) && !/^(abre|abrir|mostra)/.test(s)) return { tipo: 'listas' };
  // abrir uma lista pelo nome: "abre a lista de compras"
  m = s.match(new RegExp(`^${ABRE}\\s+(?:a|minha)?\\s*lista\\s+(?:de|do|da)\\s+(.+)$`));
  if (m) { const l = acha(listas, m[1]); if (l) return { tipo: 'abrir_lista', lista: l, texto: `Abrindo a lista ${l.name}.` }; }
  // "como ativo as notificações?", "onde mudo o tema?", "qual meu tema?": explica e leva até lá
  if (/^(como|onde|aonde|da pra|tem como|qual|cade)\b/.test(s)) for (const [re, alvo, texto] of AJUDA) if (re.test(s)) return { tipo: 'ajuda', alvo, texto };
  // abrir tela
  const pedeAbrir = new RegExp(`^(?:por favor\\s+)?${ABRE}\\b`).test(s) || /^(quero|preciso) (ver|abrir|entrar)/.test(s) || s.split(' ').length <= 2;
  if (pedeAbrir && !DATA.test(s)) for (const [alvo, re, texto] of TELAS) if (re.test(s)) return { tipo: 'abrir', alvo, texto };
  return null;
}
const acha = (listas, nome) => {
  const n = sem(nome).replace(/^(o|a|os|as)\s+/, '');
  if (!n) return listas.length === 1 ? listas[0] : null;
  return listas.find((l) => sem(l.name) === n) || listas.find((l) => sem(l.name).includes(n) || n.includes(sem(l.name))) || null;
};

const clica = (acao, dados = {}) => { const b = document.createElement('button'); b.dataset.action = acao; for (const [k, v] of Object.entries(dados)) b.dataset[k] = v; b.hidden = true; document.body.appendChild(b); try { b.click(); } finally { b.remove(); } };
const fechaFolhas = () => document.querySelectorAll('.sheet-wrap.is-open [data-close]').forEach((x) => x.click());

/** faz o que o comando pede; devolve o texto da resposta */
export async function executa(c) {
  const { personal, addMemo, addEntry } = await import('./personal.js');
  const { store } = await import('./store.js'); const { ui } = await import('./ui.js');
  if (c.tipo === 'fechar') { fechaFolhas(); return c.texto; }
  if (c.tipo === 'nota') { const it = addMemo(c.texto); return it ? `Nota guardada ✓\n"${it.text}"` : 'Não consegui guardar a nota.'; }
  if (c.tipo === 'item') {
    if (!c.lista) return personal.lists.length ? `Não achei a lista "${c.nomeLista}". Suas listas: ${personal.lists.map((l) => l.name).join(', ')}.` : 'Você ainda não tem lista. Crie uma em Organizar → Listas.';
    let l = c.lista; for (const t of c.itens) l = addEntry(l, t.charAt(0).toUpperCase() + t.slice(1));
    window.__calRender && window.__calRender();
    return `Coloquei ${c.itens.join(', ')} na lista ${c.lista.name} ✓`;
  }
  if (c.tipo === 'ajuda') {
    if (c.alvo === 'tema') { const { themePref } = await import('./theme.js'); const t = themePref(); return `Seu tema agora é ${{ dark: 'escuro', light: 'claro' }[t] || 'automático (segue o celular)'}. Para trocar, diga "tema escuro", "tema claro" ou "tema automático".`; }
    return c.texto;
  }
  if (c.tipo === 'ver_notas') {
    const M = personal.memos.slice(0, 8);
    return M.length ? `Suas últimas notas:\n${M.map((x) => `• ${x.text}${x.date ? ` (${Number(x.date.slice(8))}/${x.date.slice(5, 7)})` : ''}`).join('\n')}` : 'Você ainda não tem notas. É só me dizer "anota: …" que eu guardo.';
  }
  if (c.tipo === 'listas') { const L = personal.lists; return L.length ? `Suas listas:\n${L.map((l) => `• ${l.name}: ${(l.entries || []).filter((e) => !e.done).length} pendentes`).join('\n')}` : 'Você ainda não tem lista.'; }
  if (c.tipo === 'ver_lista') {
    if (!c.lista) return personal.lists.length ? `Qual lista? Você tem: ${personal.lists.map((l) => l.name).join(', ')}.` : 'Você ainda não tem lista.';
    const P = (c.lista.entries || []).filter((e) => !e.done);
    return P.length ? `Na lista ${c.lista.name}:\n${P.slice(0, 20).map((e) => `• ${e.text}`).join('\n')}` : `A lista ${c.lista.name} está vazia (ou tudo já foi marcado).`;
  }
  // abrir: fecha o assistente e o que estiver aberto, e vai
  fechaFolhas();
  await new Promise((r) => setTimeout(r, 260));
  const pessoal = ui.space === 'personal';
  const aba = (tab) => { if (!pessoal) clica('space', { space: 'personal' }); setTimeout(() => clica('ptab', { tab }), pessoal ? 0 : 250); };
  if (c.tipo === 'abrir_lista') { if (!pessoal) clica('space', { space: 'personal' }); setTimeout(() => clica('p-list', { id: c.lista.id }), pessoal ? 260 : 520); return c.texto; }
  switch (c.alvo) {
    case 'inicio': aba('p-hoje'); break;
    case 'agenda': aba('p-agenda'); break;
    case 'ajustes': if (pessoal) aba('p-ajustes'); else clica('tab', { tab: 'settings' }); break;
    case 'organizar': aba('p-listas'); break;
    case 'notas': aba('p-notas'); break;
    case 'abrir_lista': if (!pessoal) clica('space', { space: 'personal' }); setTimeout(() => clica('p-list', { id: c.lista.id }), pessoal ? 0 : 250); break;
    case 'financas': (await import('./financas.js')).openFinancas(); break;
    case 'ciclo': (await import('./ciclo.js')).openCiclo(); break;
    case 'remedios': (await import('./remedios.js')).openRemedios(); break;
    case 'suporte': if (store.mode !== 'cloud') return 'O suporte precisa de internet e da sua conta. Assim que estiver conectada, me peça de novo.'; (await import('./views/support.js')).openSupport(); break;
    case 'lixeira': (await import('./lixeira.js')).openLixeira(); break;
    case 'novidades': clica('whatsnew'); break;
    case 'planos': clica('plans'); break;
    case 'privacidade': (await import('./privacy.js')).openPrivacy(); break;
    case 'perfil': clica('profile'); break;
    case 'amigos': clica('friends'); break;
    case 'ranking': clica('ranking'); break;
    case 'conquistas': clica('profile'); setTimeout(() => document.querySelector('.sheet-wrap.is-open [data-tab="emblemas"]')?.click(), 700); break;
    case 'retro': if (window.__retro?.abreRetro) window.__retro.abreRetro(); else clica('retro'); break;
    case 'atrasados': (await import('./views/atrasados.js')).openAtrasados(); break;
    case 'trabalho': clica('space', { space: 'work' }); break;
    case 'pessoal': clica('space', { space: 'personal' }); break;
    default: return 'Não achei essa tela.';
  }
  return c.texto;
}
