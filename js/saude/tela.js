/* Minha saúde — telas no idioma do Início V2 (cartão preto do quadro, blocos, títulos grandes).
   Regras: uma ação principal por tela; prioridade de cima pra baixo (segurança → hoje → o que o Lembra entendeu →
   acompanhando → dados); nada grava sem a pessoa ver o resumo; tudo gravado pode ser desfeito, alterado ou apagado.
   Nada aqui diagnostica, prescreve ou manda parar método: organiza, cruza o que ela contou (método × ciclo × sintomas)
   e, diante de sinais de alerta (regras determinísticas com fonte), orienta procurar atendimento. Funciona sem
   internet e sem IA; a explicação da IA no servidor só entra quando existe e recebe um caso pseudonimizado. */
import { trancado, protege } from '../cadeado.js';
import { personal, restorePersonal, savePersonal } from '../personal.js';
import { store } from '../store.js';
import { todayKey, addDays, esc } from '../utils.js';
import { openSheet, sheetHead, toast, confirmDialog, chooseDialog } from '../components.js';
import { capa } from '../secoes.js';
import { icon } from '../icons.js';
import { sininho, vivo, alive } from '../sininho.js';
import { catalogo, buscaSintomas, nomeSintoma, sintomaInfo, pergunta, SITUACOES, METODOS, fmt, dd, rotuloResposta, respostasVisiveis } from './motor.js';
import * as D from './dados.js';
import { FONTES } from './regras-clinicas.js';
import { quadroDeHoje, quadroHtml } from '../ciclo.js';

const ROSA = '#D6336C';
const SAUDE = '#FF5C8A';
const MARCA = { novo: ['Novo', '#7A5AF8'], voltou: ['Voltou', '#E8590C'], persistente: ['Persistente', '#C2255C'], piorou: ['Piorou', '#E03131'], melhorou: ['Melhorou', '#12A150'], sumiu: ['Passou', '#12A150'], recorrente: ['Recorrente', '#1971C2'] };
const ORDEM_MARCA = ['piorou', 'voltou', 'persistente', 'melhorou', 'novo', 'recorrente', 'sumiu'];
/* níveis: alertas das regras clínicas e observações do agente de coerência, com a mesma linguagem */
const NIVEL = {
  emergencia: { txt: 'Procure atendimento agora', c: '#FF4D4F' },
  hoje: { txt: 'Procure atendimento hoje', c: '#FF8A1F' },
  breve: { txt: 'Vale marcar uma consulta', c: '#4C8DFF' },
  consulta: { txt: 'Levar à consulta', c: '#4C8DFF' },
  atencao: { txt: 'Acompanhar', c: '#FF8A1F' },
  info: { txt: 'Padrão observado', c: '#9A9AA6' },
};
const ESPERADO = { normal: 'menstruação todo mês', pausa: 'sangramento na pausa', 'pode-parar': 'pode não menstruar e ter escapes', nao: 'sem sangramento esperado' };
const CAT_IC = { gineco: 'heart', corrimento: 'droplet', sangramento: 'droplet', menstrual: 'droplet', hormonal: 'sparkle', mama: 'heart', urinario: 'droplet', digestivo: 'pulse', neuro: 'brain', muscular: 'pulse', pele: 'sparkle', emocional: 'heart', sono: 'moon', sexual: 'heart', menopausa: 'star', gravidez: 'baby', posparto: 'heart', contraceptivo: 'shield', geral: 'pulse', outro: 'plus' };
const COMUNS = ['colica', 'dor-cabeca', 'corrimento-aumentado', 'inchaco', 'cansaco', 'ansiedade', 'dor-pelvica', 'escape'];
const nome = () => (store.user?.displayName || store.me?.name || '').split(' ')[0] || '';
const br = (d) => (d ? `${d.slice(8, 10)}/${d.slice(5, 7)}/${d.slice(0, 4)}` : '');
const quando = (d) => (d === todayKey() ? 'hoje' : d === addDays(todayKey(), -1) ? 'ontem' : fmt(d));
const tile = (ic, c, n = 18) => `<span class="sd2__ic" style="--c:${c}">${icon(ic, n)}</span>`;
const chip = (m) => (MARCA[m] ? `<em class="sd2__chip" style="--c:${MARCA[m][1]}">${MARCA[m][0]}</em>` : '');
const marcaPrincipal = (x) => ORDEM_MARCA.find((m) => x.marcas.includes(m));
const primeiraFrase = (t) => String(t || '').split(/(?<=[.!])\s/)[0];
const nomeMetodo = (id) => METODOS.find((m) => m.id === id)?.nome || '';
const valorTxt = (q, v) => (v == null ? 'Pulada' : Array.isArray(v) ? (v.length ? v.join(', ') : q?.nenhum || 'Nenhum') : q && q.tipo === 'sn' ? (v === 'sim' ? 'Sim' : v === 'nao' || v === 'não' ? 'Não' : v) : q && q.tipo === 'escala' ? `${v}/10` : q && q.tipo === 'dias' ? `${v} dia(s)` : q && q.tipo === 'perfil' && /^\d{4}-/.test(v) ? br(v) : String(v));
const desfazToast = (msg, desfaz, depois) => toast(msg, { action: 'Desfazer', ms: 6000, onAction: () => { desfaz(); toast('Desfeito'); depois && setTimeout(depois, 120); } });
const vivoTodos = (el) => el.querySelectorAll('[data-snh]').forEach((m) => { alive(); vivo(m, { gestos: ['pisca', 'sim'], cada: [4, 8] }); });
const menuBtn = (attr) => `<button class="iconbtn" ${attr} aria-label="Mais opções">${icon('dots', 20)}</button>`;

/* cabeçalho e moldura das telas */
function casca({ titulo, voltar = false, passo = 0, total = 0, corpo, rodape = '', direita = '' }) {
  return `<header class="sheet__head"><div class="sheet__head-l">${voltar ? `<button class="btn-text sd2__volta" data-voltar>${icon('left', 16)} Voltar</button>` : '<button class="btn-text" data-close>Fechar</button>'}</div><h2>${esc(titulo)}</h2><div class="sheet__head-r">${voltar ? '<button class="btn-text" data-close>Fechar</button>' : direita}</div></header>
    ${total ? `<div class="sd2__prog" aria-label="Passo ${passo} de ${total}"><i style="width:${Math.round((passo / total) * 100)}%"></i></div>` : ''}
    <div class="page page--sheet sd2 sd3">${corpo}</div>${rodape ? `<div class="sd2__rod">${rodape}</div>` : ''}`;
}
/* cartão preto do quadro (mesmo do "Agora" do Início), com o brilho na cor do estado */
const heroHtml = ({ cor = SAUDE, rot, titulo, texto = '', acts = '', humor = 'feliz' }) => `<section class="sd3-hero" style="--g:${cor}">
  <span class="sd3-hero__top"><i></i>${esc(rot)}</span><span class="sd3-hero__m">${sininho(humor, { size: 62 })}</span>
  <h2 class="sd3-hero__t">${esc(titulo)}</h2>${texto ? `<p class="sd3-hero__p">${esc(texto)}</p>` : ''}
  ${acts ? `<div class="sd3-hero__acts">${acts}</div>` : ''}</section>`;

/* ---------- consentimento (LGPD) ---------- */
function consentimento(depois) {
  openSheet({
    className: 'sheet--tall',
    html: `${sheetHead('')}
    <div class="page page--sheet sd2 sd3">
      <div class="sd2__intro"><span>${sininho('amor', { size: 104 })}</span>
        <h3 class="sd3-top__t sd3-top__t--m">Eu acompanho como você se sente</h3>
        <p>Você me conta o que está sentindo. Eu cruzo com o seu método e o seu ciclo, pergunto como você está nos dias seguintes e monto um resumo organizado para levar ao médico.</p></div>
      <ul class="sd2__lgpd">
        <li>${tile('lock', ROSA, 16)}<span><b>Só você vê.</b> Fica protegido na sua conta.</span></li>
        <li>${tile('shield', ROSA, 16)}<span><b>Não é diagnóstico.</b> Aviso quando um sinal pede atendimento, com a fonte.</span></li>
        <li>${tile('download', ROSA, 16)}<span><b>É seu.</b> Baixe ou apague tudo quando quiser.</span></li>
      </ul>
    </div>
    <div class="sd2__rod"><button class="btn btn--primary btn--block" data-ok>Concordo, vamos começar</button><button class="btn btn--ghost btn--block" data-close>Agora não</button><p class="sd2__mini">Uso dos dados só para cuidar de você (LGPD, art. 11). Você pode retirar o consentimento em Privacidade.</p></div>`,
    onMount: (s) => { vivoTodos(s.el); s.el.querySelector('[data-ok]').onclick = () => { D.daConsentimento(); s.close(); setTimeout(depois, 250); }; },
  });
}
export function openSaude() { if (trancado()) return void protege(openSaude); if (!D.temConsentimento()) return consentimento(openSaude); hub(); }
/* o guia de sinais pode ser aberto de fora (Meu ciclo → Mais opções); registrar dali pede o consentimento antes */
export function openGuia() { guiaSinais(() => {}); }

/* ---------- TELA 1: início ---------- */
/* o que o motor juntou, numa frase (a IA do servidor troca por uma explicação mais rica quando pode) */
function resumoTexto(an, nItens, comAviso = false) {
  const at = an.temporal.filter((x) => x.aberto), met = an.perfil.metodo ? nomeMetodo(an.perfil.metodo.metodo) : '';
  const a = !at.length ? 'Nenhum sintoma em acompanhamento agora.' : at.length <= 2 ? `Você está com ${at.map((x) => x.nome.toLowerCase()).join(' e ')}.` : `Você está com ${at.length} sintomas em acompanhamento.`;
  const b = met ? `Cruzei com o seu método (${met.toLowerCase()})` : 'Cruzei com o seu perfil e o seu ciclo';
  return `${a} ${b}${nItens ? ` e separei ${nItens === 1 ? 'o ponto' : `os ${nItens} pontos`} abaixo.` : comAviso ? ': o aviso acima é o mais importante agora.' : ': nada fora do esperado até aqui.'}`;
}
/* tudo que o Lembra entendeu, numa lista só: alertas (que não estão no cartão) e observações de coerência */
function pontosDe(an, heroA) {
  return [
    ...an.alertas.filter((a) => a !== heroA).map((a) => ({ nivel: a.nivel, titulo: a.titulo, texto: a.msg, base: a.porque, fontes: a.fontes, regra: a.regra, possibilidades: a.possibilidades, acaoTxt: a.acao })),
    ...an.observacoes.map((o) => ({ ...o })),
  ];
}
const spark = (regs, t) => {
  const por = new Map(regs.map((r) => [r.date, r]));
  return `<span class="sd3-spark" aria-hidden="true">${Array.from({ length: 7 }, (_, i) => addDays(t, i - 6)).map((d) => { const r = por.get(d); if (!r) return '<i class="is-nada"></i>'; const v = r.status === 'sumiu' ? 0 : r.intensidade ?? 4; return `<i style="--h:${Math.max(12, v * 10)}%"></i>`; }).join('')}</span>`;
};
function tileSintoma(x, regs, t) {
  const m = marcaPrincipal(x), dias = dd(x.atual.de, t) + 1, it = x.atual.intensidade, cor = m ? MARCA[m][1] : SAUDE;
  return `<button class="l-tile l-tile--2 sd3-st" data-sint="${esc(x.sintoma)}" style="--c:${cor}">
    <span class="l-tile__lab">${icon(CAT_IC[sintomaInfo(x.sintoma)?.cat] || 'pulse', 14)} ${m ? MARCA[m][0] : 'Acompanhando'}</span>
    <b class="sd3-st__n">${esc(x.nome)}</b>
    <span class="sd3-st__fim"><b class="l-tile__big">${it ?? '–'}${it != null ? '<small>/10</small>' : ''}</b>${spark(regs, t)}</span>
    <small class="l-tile__foot">${dias <= 1 ? 'Desde hoje' : `Há ${dias} dias · desde ${quando(x.atual.de)}`}</small></button>`;
}
function hub() {
  let pontos = [];
  /* se alguma parte quebrar com os dados da pessoa, a tela abre assim mesmo, sem essa parte */
  const html = () => { try { return htmlTudo(); } catch (e) { console.error('saude hub', e); pontos = []; return htmlSimples(); } };
  const htmlSimples = () => casca({ titulo: '', direita: menuBtn('data-menu'), corpo: `
      <div class="sd3-top"><h1 class="sd3-top__t">Minha saúde</h1></div>
      ${(() => { try { return secQuadro(); } catch { return ''; } })()}
      <div class="l-bento sd3-bento">
        <button class="l-tile l-tile--2 sd3-add is-larga" data-novo><span class="sd3-add__ic">${icon('plus', 20)}</span>Registrar o que estou sentindo</button>
      </div>
      <button class="sd3-ger" data-gerencia>${icon('trash', 15)} Ver e apagar registros</button>
      <button class="sd3-guia" data-guia><span class="sd3-guia__ic">${icon('alert', 18)}</span><span><b>Quando procurar o médico</b><small>Os sinais que não são normais, do mais urgente ao que pode esperar uma consulta</small></span>${icon('right', 16)}</button>` });
  const htmlTudo = () => {
    const t = todayKey(), an = D.ve(t, nome()), A = an.alertas, E = D.estado();
    D.guardaAlertas(A);
    const ativos = an.temporal.filter((x) => x.aberto);
    const P = D.proximasPerguntas([], { max: 6 });
    const anotouHoje = E.registros.some((r) => r.date === t) || E.checkins.some((c) => c.date === t);
    const heroA = A.find((a) => a.nivel === 'emergencia') || A.find((a) => a.nivel === 'hoje') || null;
    pontos = pontosDe(an, heroA);
    const sobre = P[0] ? (P[0].sintoma ? nomeSintoma(P[0].sintoma) : P[0].tipo === 'perfil' ? (P[0].k === 'tentandoDesde' ? 'você' : 'seu método') : 'você') : '';
    const responder = P.length ? `<button class="l-live__b${heroA ? '' : ' is-claro'}" data-responder>${heroA ? `Responder ${P.length === 1 ? '1 pergunta' : `${Math.min(P.length, 6)} perguntas`}` : 'Responder'}</button>` : '';
    let hero;
    if (heroA) {
      const em = heroA.nivel === 'emergencia';
      const semEco = heroA.acao.replace(/^Procure atendimento (ainda )?hoje\.\s*/, ''); // o rótulo do cartão já diz isso
      hero = heroHtml({ cor: NIVEL[heroA.nivel].c, rot: NIVEL[heroA.nivel].txt, titulo: heroA.titulo, texto: semEco || primeiraFrase(heroA.msg), humor: 'calmo',
        acts: `${em ? `<a class="l-live__b is-claro" href="tel:192">${icon('phone', 15)} Ligar 192</a>` : ''}${heroA.regra === 'crise-emocional' ? `<a class="l-live__b is-claro" href="tel:188">${icon('phone', 15)} CVV 188</a>` : ''}<button class="l-live__b" data-heroal>Por que estou vendo isso?</button>${em ? '' : responder}` });
    } else if (P.length) {
      hero = heroHtml({ rot: 'Hoje', titulo: `${P.length === 1 ? '1 pergunta' : `${Math.min(P.length, 6)} perguntas`} sobre ${sobre.toLowerCase()}`, texto: 'Leva menos de 1 minuto. Cada resposta me ajuda a entender o que está acontecendo.', humor: 'acena', acts: `${responder}<button class="l-live__b" data-novo>Registrar outro</button>` });
    } else if (anotouHoje) {
      hero = heroHtml({ cor: '#12A150', rot: 'Hoje · tudo anotado', titulo: an.comunicacao.titulo, texto: an.comunicacao.texto, humor: 'feliz', acts: '<button class="l-live__b" data-novo>Registrar outro sintoma</button>' });
    } else {
      hero = heroHtml({ rot: 'Hoje', titulo: 'Como você está?', texto: 'Um toque e eu anoto. Se estiver sentindo algo, eu pergunto o que importa.', humor: 'amor', acts: '<button class="l-live__b is-claro" data-bem>Estou bem</button><button class="l-live__b" data-novo>Sentindo algo</button>' });
    }
    const regs = (id) => E.registros.filter((r) => r.sintoma === id);
    const P0 = an.perfil, met = P0.metodo ? nomeMetodo(P0.metodo.metodo) : '';
    const data = new Date().toLocaleDateString('pt-BR', { weekday: 'long', day: 'numeric', month: 'long' });
    const nuvem = store.mode === 'cloud';
    return casca({ titulo: '', direita: menuBtn('data-menu'), corpo: `
      ${capa('saude', '')}
      <div class="sd3-top"><small>${esc(data)}</small><h1 class="sd3-top__t">Minha <span>saúde</span></h1>
        <span class="sd3-sync${nuvem ? '' : ' is-local'}">${icon(nuvem ? 'cloud' : 'lock', 12)} ${nuvem ? 'Salvo na sua conta' : 'Salvo neste aparelho'}</span></div>
      ${hero}
      <h3 class="sd3__h">O que o Lembra entendeu</h3>
      <section class="sd3-ent">
        <p class="sd3-ent__ia" data-ia>${esc(resumoTexto(an, pontos.length, !!heroA))}</p>
        <small class="sd3-ent__f" data-iaf>${icon('sparkle', 12)} Organizado pelo Lembra · não é diagnóstico</small>
        <div class="sd3-ent__acts" data-iaacts></div>
        ${pontos.length ? `<div class="sd3-ent__lista">${pontos.map((p, i) => `<button class="sd3-obs" data-pt="${i}" style="--c:${NIVEL[p.nivel].c}"><i class="sd3-obs__dot"></i><span><b>${esc(p.titulo)}</b><small>${NIVEL[p.nivel].txt}</small></span>${icon('right', 16)}</button>`).join('')}</div>` : ''}
        <button class="sd3-ger" data-gerencia>${icon('trash', 15)} Ver e apagar registros</button>
      </section>
      ${secQuadro()}
      <h3 class="sd3__h">Acompanhando ${ativos.length ? `<em>${ativos.length}</em>` : ''}</h3>
      <div class="l-bento sd3-bento">
        ${ativos.map((x) => { try { return tileSintoma(x, regs(x.sintoma), t); } catch (e) { console.warn('tile', e); return ''; } }).join('')}
        <button class="l-tile l-tile--2 sd3-add${ativos.length % 2 ? '' : ' is-larga'}" data-novo><span class="sd3-add__ic">${icon('plus', 20)}</span>${ativos.length ? 'Registrar sintoma' : 'Registrar o que estou sentindo'}</button>
      </div>
      <h3 class="sd3__h">Seus dados</h3>
      <div class="l-bento sd3-bento">
        <button class="l-tile l-tile--2" data-perfil><span class="l-tile__lab">${icon('shield', 14)} Método</span><b class="sd3-tile__v">${esc(met || P0.situacaoTxt.split(' (')[0])}</b><small class="l-tile__foot">${P0.pendencias.length ? `<span class="is-falta">Falta ${P0.pendencias.length === 1 ? '1 data' : `${P0.pendencias.length} datas`}</span>` : esc(ESPERADO[P0.sangraEsperado] ? `Esperado: ${ESPERADO[P0.sangraEsperado]}` : 'Toque para conferir')}</small></button>
        <button class="l-tile l-tile--2 l-tile--glow" data-consulta><span class="l-tile__lab">${icon('note', 14)} Consulta</span><b class="sd3-tile__v">Resumo em PDF</b><small class="l-tile__foot">Últimos 90 dias, organizado</small></button>
      </div>
      <button class="sd3-guia" data-guia><span class="sd3-guia__ic">${icon('alert', 18)}</span><span><b>Quando procurar o médico</b><small>Os sinais que não são normais, do mais urgente ao que pode esperar uma consulta</small></span>${icon('right', 16)}</button>
      <p class="sd2__mini sd3-rodape">${icon('lock', 12)} Só você vê · o Lembra organiza, não faz diagnóstico</p>` });
  };
  openSheet({
    className: 'sheet--tall',
    html: html(),
    onMount: (s) => {
      const re = () => { if (!s.closed) s.set(html()); }; // set() roda o onMount de novo e religa tudo
      const liga = () => {
        const q = (k) => s.el.querySelectorAll(k);
        vivoTodos(s.el);
        q('[data-novo]').forEach((b) => (b.onclick = () => registrar(re)));
        q('[data-responder]').forEach((b) => (b.onclick = () => perguntas(re)));
        q('[data-bem]').forEach((b) => (b.onclick = () => { const { desfaz } = D.comDesfazer(() => D.checkinGeral('bem')); re(); desfazToast('Que bom! Anotado 💛', desfaz, re); }));
        q('[data-sint]').forEach((b) => (b.onclick = () => detalhe(b.dataset.sint, re)));
        q('[data-heroal]').forEach((b) => (b.onclick = () => { const A = D.ve().alertas, a = A.find((x) => x.nivel === 'emergencia') || A.find((x) => x.nivel === 'hoje'); if (a) pontoDetalhe({ nivel: a.nivel, titulo: a.titulo, texto: a.msg, base: a.porque, fontes: a.fontes, regra: a.regra, possibilidades: a.possibilidades, acaoTxt: a.acao }, re); }));
        q('[data-pt]').forEach((b) => (b.onclick = () => pontoDetalhe(pontos[Number(b.dataset.pt)], re)));
        q('[data-gerencia]').forEach((b) => (b.onclick = () => gerenciar(re)));
        q('[data-perfil]').forEach((b) => (b.onclick = () => perfil(re)));
        q('[data-consulta]').forEach((b) => (b.onclick = () => consulta()));
        q('[data-guia]').forEach((b) => (b.onclick = () => guiaSinais(re)));
        q('[data-menu]').forEach((b) => (b.onclick = async () => {
          const v = await chooseDialog({ title: 'Minha saúde', options: [{ label: 'Meu perfil e método', value: 'perfil' }, { label: 'Histórico', value: 'hist' }, { label: 'Resumo para a consulta', value: 'cons' }, { label: 'Quando procurar o médico', value: 'guia' }, { label: 'Privacidade e meus dados', value: 'priv' }] });
          if (v === 'perfil') perfil(re); else if (v === 'hist') historico(re); else if (v === 'cons') consulta(); else if (v === 'guia') guiaSinais(re); else if (v === 'priv') privacidade(s);
        }));
        explicaIa(s);
      };
      try { liga(); } catch (e) { console.error("saude liga", e); }
    },
  });
}

/* o quadro evolutivo: ontem + hoje + o que isso muda (o mesmo do Meu ciclo, com tudo junto) */
function secQuadro() {
  let Q;
  try { Q = quadroDeHoje(); } catch (e) { console.warn('quadro', e); return ''; }
  if (!Q.ativo && !Q.longos.length) return '';
  const P = Q.funil.possiveis.slice(0, 2);
  return `<h3 class="sd3__h">Seu quadro, dia após dia</h3>
    <section class="sd3-ent cz__fun">
      ${Q.funil.alerta ? `<div class="cz__urg">${icon('alert', 18)}<span>${esc(Q.funil.alerta)}</span></div>` : ''}
      ${quadroHtml(Q)}
      ${P.length ? `<div class="qd__pos">${P.map((h, i) => `<details${i === 0 ? ' open' : ''}><summary><b>${esc(h.nome)}</b><em>${i === 0 ? 'combina mais' : 'também combina'}</em></summary><p>${esc(h.oq)}</p><p class="cz__faz">${icon('right', 13)} ${esc(h.faz)}</p></details>`).join('')}</div>` : ''}
      ${Q.funil.descartadas.length ? `<details class="cz__desc"><summary>${Q.funil.descartadas.length} ${Q.funil.descartadas.length === 1 ? 'possibilidade descartada' : 'possibilidades descartadas'}</summary>${Q.funil.descartadas.map((d) => `<p><s>${esc(d.nome)}</s> · ${esc(d.motivo)}</p>`).join('')}</details>` : ''}
      <small class="sd3-ent__f">${icon('sparkle', 12)} Juntei o que você anotou aqui e no Meu ciclo · não é diagnóstico</small>
    </section>`;
}
/* ver e apagar registros: cada sintoma anotado, com quantos dias e a lixeira (com desfazer) */
function gerenciar(depois) {
  const lista = () => {
    const G = new Map();
    for (const r of D.estado().registros) { const g = G.get(r.sintoma) || { n: 0, ult: '' }; g.n++; if (r.date > g.ult) g.ult = r.date; G.set(r.sintoma, g); }
    return [...G.entries()].sort((a, b) => (a[1].ult < b[1].ult ? 1 : -1));
  };
  const html = () => { const L = lista(); return casca({ titulo: 'Seus registros', corpo: `
    <p class="sd2__mini">Apague o que quiser. O que o Lembra entendeu é refeito na hora, só com o que ficou.</p>
    ${L.length ? `<div class="sd3-gl">${L.map(([id, g]) => `<div class="sd3-gl__r"><button class="sd3-gl__t" data-ver="${esc(id)}"><b>${esc(nomeSintoma(id))}</b><small>${g.n} ${g.n === 1 ? 'registro' : 'registros'} · último ${esc(quando(g.ult))}</small></button><button class="sd3-gl__x" data-x="${esc(id)}" aria-label="Apagar ${esc(nomeSintoma(id))}">${icon('trash', 18)}</button></div>`).join('')}</div>
      <button class="sd3-ger is-tudo" data-tudo>${icon('trash', 15)} Apagar todos os registros de sintomas</button>` : '<p class="sd2__vazio">Nenhum registro de sintoma.</p>'}` }); };
  openSheet({
    className: 'sheet--tall', html: html(), onClose: depois,
    onMount: (s) => {
      const re = () => { if (!s.closed) s.set(html()); };
      s.el.querySelectorAll('[data-ver]').forEach((b) => (b.onclick = () => detalhe(b.dataset.ver, re)));
      s.el.querySelectorAll('[data-x]').forEach((b) => (b.onclick = async () => {
        const id = b.dataset.x;
        if (!(await confirmDialog({ title: `Apagar ${nomeSintoma(id).toLowerCase()}?`, text: 'Todos os registros e respostas deste sintoma saem do seu histórico.', ok: 'Apagar', danger: true }))) return;
        const volta = D.apagaSintoma(id); re(); desfazToast('Apagado', volta, re);
      }));
      const t = s.el.querySelector('[data-tudo]'); if (t) t.onclick = async () => {
        if (!(await confirmDialog({ title: 'Apagar todos os sintomas?', text: 'Todos os registros de sintomas e respostas saem do histórico. Seu perfil, método e menstruações continuam.', ok: 'Apagar tudo', danger: true }))) return;
        const voltas = lista().map(([id]) => D.apagaSintoma(id)).filter(Boolean); re(); desfazToast('Registros apagados', () => voltas.forEach((v) => v()), re);
      };
    },
  });
}

/* detalhe de um ponto (alerta ou observação): o que é, com base em quê, o que perguntar e o que fazer */
function pontoDetalhe(p, depois) {
  if (!p) return;
  const N = NIVEL[p.nivel], em = p.nivel === 'emergencia';
  const fontes = (p.fontes || []).filter(Boolean);
  openSheet({
    className: 'sheet--tall',
    html: casca({ titulo: '', corpo: `
      <div class="sd3-top"><span class="sd3-lvl" style="--c:${N.c}"><i></i>${N.txt}</span><h1 class="sd3-top__t sd3-top__t--m">${esc(p.titulo)}</h1></div>
      <p class="sd3-txt">${esc(p.texto)}</p>
      ${p.acaoTxt ? `<p class="sd3-acao" style="--c:${N.c}">${icon('alert', 16)}<b>${esc(p.acaoTxt)}</b></p>` : ''}
      ${p.base?.length ? `<h3 class="sd3__h">Com base no que você registrou</h3><ul class="sd3-base">${p.base.map((b) => `<li>${icon('check', 16)}<span>${esc(b)}</span></li>`).join('')}</ul>` : ''}
      ${p.possibilidades?.length ? `<h3 class="sd3__h">O que o profissional costuma investigar</h3><ol class="sd3-hip">${p.possibilidades.map((h, i) => `<li><span>${i + 1}</span>${esc(h)}</li>`).join('')}</ol><p class="sd2__mini">Do mais urgente para o mais comum. São possibilidades, não um diagnóstico: só o exame confirma — e pode ser outra coisa.</p>` : ''}
      ${p.pergunta ? `<h3 class="sd3__h">Para perguntar na consulta</h3><p class="sd3-perg">“${esc(p.pergunta)}”</p><p class="sd2__mini">Essa pergunta já vai no resumo em PDF.</p>` : ''}
      <p class="sd2__mini">${fontes.length ? `Fonte: ${fontes.map((f) => `<a href="${esc(f.url)}" target="_blank" rel="noopener">${esc(f.nome)}</a>`).join(', ')}. ` : ''}É uma orientação para organizar o seu cuidado, não um diagnóstico.</p>
      <button class="sd3-ger" data-gerencia>${icon('trash', 15)} Apagar os registros que geraram isso</button>`,
    rodape: p.acao === 'metodo' ? '<button class="btn btn--primary btn--block" data-metodo>Confirmar meu método</button>'
      : em ? `<a class="btn btn--primary btn--block sd3-192" href="tel:192">${icon('phone', 16)} Ligar 192</a>`
        : p.regra === 'crise-emocional' ? `<a class="btn btn--primary btn--block" href="tel:188">${icon('phone', 16)} CVV 188</a>`
          : '<button class="btn btn--primary btn--block" data-close>Entendi</button>' }),
    onMount: (s) => { const m = s.el.querySelector('[data-metodo]'); if (m) m.onclick = () => { s.close(); editaFase(depois); }; const g = s.el.querySelector('[data-gerencia]'); if (g) g.onclick = () => { s.close(); gerenciar(depois); }; },
  });
}

/* ---------- guia: quando procurar o médico (Compêndio ginecológico avançado + Guia amplo de doenças ginecológicas,
   que resumem ACOG, CDC, NHS, NICE e Ministério da Saúde). Cada sinal leva direto ao registro: o que ela marca
   entra no motor e é cruzado com o histórico dela. ---------- */
const GUIA = [
  ['emergencia', 'Agora: ligue 192 ou vá ao pronto-socorro', [
    ['Dor no pé da barriga que começou de repente e muito forte', 'dor-pelvica-subita'],
    ['Dor repentina de um lado com enjoo ou vômito', 'dor-pelvica-subita'],
    ['Desmaio, quase desmaio, palidez, confusão ou fraqueza importante', 'desmaio'],
    ['Sangramento forte com tontura, falta de ar ou dor no peito (encharcar o absorvente a cada hora por mais de 2 horas)', 'sangramento-intenso'],
    ['Chance de gravidez com dor ou sangramento', 'dor-pelvica'],
    ['Febre alta com dor no pé da barriga e vômito', 'febre'],
    ['Falta de ar ou dor no peito depois de estimulação ovariana', 'barriga-inchando-estimulacao'],
    ['Não conseguir fazer xixi', 'nao-consegue-urinar'],
    ['Perda de xixi ou cocô nova com fraqueza nas pernas ou dormência entre as pernas', 'perda-controle-pernas'],
    ['Na gravidez ou depois do parto: dor de cabeça que não passa, visão alterada, falta de ar ou convulsão', 'dor-cabeca'],
  ]],
  ['hoje', 'Hoje: atendimento no mesmo dia', [
    ['Dor no pé da barriga com corrimento diferente e febre, dor na relação ou sangramento fora de hora', 'dor-pelvica'],
    ['Ferida ou bolha na região íntima', 'ferida-intima'],
    ['Corrimento com dor, febre ou durante a gravidez', 'corrimento-aumentado'],
    ['Sangramento que não para', 'sangramento-prolongado'],
    ['Caroço dolorido na entrada da vagina', 'caroco-vulvar-doloroso'],
    ['Ardência ao urinar com febre ou dor nas costas de um lado', 'dor-urinar'],
    ['Seio vermelho e quente com febre', 'mama-vermelha-quente'],
    ['Reação forte a um remédio', null],
  ]],
  ['breve', 'Consulta: marque, sem deixar para depois', [
    ['Cólica que atrapalha a vida, piora a cada mês ou não alivia com o remédio', 'colica-forte'],
    ['Sangramento entre as menstruações ou depois da relação', 'sangramento-pos-relacao'],
    ['Ciclos com mais de 35 dias, ou 3 meses sem menstruar', 'ciclo-irregular'],
    ['Dor na relação', 'dor-relacao'],
    ['Secura íntima que não passa', 'secura-vaginal'],
    ['Coceira íntima que não melhora', 'coceira-intima'],
    ['Sensação de peso ou de “bola” na vagina', 'peso-pelvico'],
    ['Infecção urinária que volta', 'dor-urinar'],
    ['Ferida, caroço ou mancha na vulva que não cicatriza', 'pele-vulvar-branca'],
    ['Caroço no seio ou líquido saindo do mamilo sem amamentar', 'mama-nodulo'],
    ['Barriga estufada ou fica cheia rápido por 3 semanas ou mais', 'estufamento'],
    ['Perda de xixi ao tossir, rir ou fazer esforço', 'escape-urina'],
    ['Tentando engravidar há 12 meses (6 meses a partir dos 35; logo, depois dos 40)', null],
  ]],
];
const FONTES_GUIA = ['acog-aub', 'cdc-pid', 'cdc-materno', 'nice-ng88', 'ms-endometriose', 'ms-pcdt-ist-2022', 'nhs-pmb', 'asrm-infertilidade'];
function guiaSinais(depois) {
  openSheet({
    className: 'sheet--tall',
    html: casca({ titulo: '', corpo: `
      <div class="sd3-top"><small>Minha saúde</small><h1 class="sd3-top__t sd3-top__t--m">Quando procurar o médico</h1></div>
      <p class="sd3-txt">Nem toda dor é “normal”. Estes são os sinais que os protocolos oficiais mandam não esperar. Está sentindo algum? Toque para registrar: eu cruzo com o seu ciclo, o seu método e o que você já anotou.</p>
      ${GUIA.map(([nv, tit, L]) => `<h3 class="sd3__h sd3-guia__h" style="--c:${NIVEL[nv].c}"><i></i>${esc(tit)}</h3>
        <div class="sd3-ent__lista">${L.map(([t, id]) => (id ? `<button class="sd3-obs" data-gs="${esc(id)}" style="--c:${NIVEL[nv].c}"><i class="sd3-obs__dot"></i><span><b>${esc(t)}</b><small>Registrar</small></span>${icon('right', 16)}</button>` : `<div class="sd3-obs" style="--c:${NIVEL[nv].c}"><i class="sd3-obs__dot"></i><span><b>${esc(t)}</b></span></div>`)).join('')}</div>`).join('')}
      <section class="sd3-especial"><b>${icon('alert', 16)} Regra especial</b><p>Qualquer sangramento depois da menopausa deve ser investigado, mesmo que seja pouco e aconteça uma vez só. E sangramento fora do normal não deve ser atribuído automaticamente a hormônio, mioma ou menopausa sem exame.</p></section>
      <p class="sd2__mini">Baseado em: ${[...new Map(FONTES_GUIA.map((k) => FONTES[k]).filter(Boolean).map((f) => [f.nome.split(' — ')[0], f])).values()].map((f) => `<a href="${esc(f.url)}" target="_blank" rel="noopener">${esc(f.nome.split(' — ')[0])}</a>`).join(', ')}. Material educativo: não é diagnóstico e não substitui a avaliação profissional.</p>` }),
    onMount: (s) => s.el.querySelectorAll('[data-gs]').forEach((b) => (b.onclick = () => { const vai = () => registrar(depois, b.dataset.gs); s.close(); setTimeout(() => (D.temConsentimento() ? vai() : consentimento(vai)), 220); })),
  });
}

/* ---------- TELA 2: registrar sintoma (3 passos) ---------- */
function registrar(depois, inicial = null) {
  const st = { passo: inicial ? 2 : 1, area: null, sintoma: inicial, intensidade: undefined, data: todayKey() };
  const res = (L) => L.map((x) => `<button class="sd2__op" data-esc="${esc(x.id)}">${esc(x.nome)}${icon('right', 16)}</button>`).join('');
  const corpo = () => {
    if (st.passo === 1) {
      const area = st.area && catalogo.categorias.find((c) => c[0] === st.area);
      return `<h3 class="sd2__q">O que você está sentindo?</h3>
        <label class="sd2__busca">${icon('search', 16)}<input class="input" placeholder="Digite: cólica, corrimento…" data-busca autocomplete="off"></label>
        <div data-res></div>
        <div data-base>${area ? `<button class="btn-text sd2__volta" data-area="">${icon('left', 14)} Todas as áreas</button><h4 class="sd2__sub">${esc(area[1])}</h4><div class="sd2__ops">${res(catalogo.sintomas.filter((s) => s.cat === st.area))}</div>`
          : `<h4 class="sd2__sub">Mais comuns</h4><div class="sd2__chips">${COMUNS.map((id) => `<button data-esc="${id}">${esc(nomeSintoma(id))}</button>`).join('')}</div>
             <h4 class="sd2__sub">Por área do corpo</h4><div class="sd2__areas">${catalogo.categorias.filter(([id]) => id !== 'outro').map(([id, n]) => `<button data-area="${id}">${tile(CAT_IC[id] || 'pulse', ROSA, 16)}<span>${esc(n)}</span></button>`).join('')}</div>`}</div>`;
    }
    if (st.passo === 2) return `<p class="sd2__sobre">${esc(nomeSintoma(st.sintoma))}</p><h3 class="sd2__q">Quanto está incomodando?</h3>
      <div class="sd2__esc">${Array.from({ length: 11 }, (_, i) => `<button data-int="${i}" style="--i:${i}" class="${st.intensidade === i ? 'is-on' : ''}">${i}</button>`).join('')}</div><div class="sd2__escl"><span>Leve</span><span>Muito forte</span></div>
      <button class="btn btn--ghost btn--block" data-int="">Não sei dizer</button>`;
    return `<h3 class="sd2__q">Confira antes de salvar</h3>
      <div class="sd2__resumo">
        <div><small>Sintoma</small><b>${esc(nomeSintoma(st.sintoma))}</b><button class="btn-text" data-ir="1">Alterar</button></div>
        <div><small>Intensidade</small><b>${st.intensidade == null ? 'Não informada' : `${st.intensidade} de 10`}</b><button class="btn-text" data-ir="2">Alterar</button></div>
        <div><small>Quando</small><input class="input sd2__data" type="date" max="${todayKey()}" value="${st.data}" data-data></div>
      </div>
      <p class="sd2__mini">Depois de salvar, eu cruzo com o seu método e o seu ciclo e faço as perguntas que importam.</p>`;
  };
  const html = () => casca({ titulo: 'Registrar sintoma', voltar: st.passo > 1, passo: st.passo, total: 3, corpo: corpo(), rodape: st.passo === 3 ? '<button class="btn btn--primary btn--block" data-salvar>Salvar</button>' : '' });
  openSheet({
    className: 'sheet--tall',
    html: html(),
    onMount: (s) => {
      const vai = (p) => { st.passo = p; s.set(html()); };
      const v = s.el.querySelector('[data-voltar]'); if (v) v.onclick = () => vai(st.passo - 1);
      const escolhe = (id) => { st.sintoma = id; vai(2); };
      const liga = () => s.el.querySelectorAll('[data-esc]').forEach((b) => (b.onclick = () => escolhe(b.dataset.esc)));
      liga();
      s.el.querySelectorAll('[data-area]').forEach((b) => (b.onclick = () => { st.area = b.dataset.area || null; s.set(html()); }));
      const bi = s.el.querySelector('[data-busca]');
      if (bi) bi.oninput = () => {
        const t = bi.value.trim(), out = s.el.querySelector('[data-res]'), base = s.el.querySelector('[data-base]');
        base.hidden = !!t;
        out.innerHTML = t ? `<div class="sd2__ops">${res(buscaSintomas(t, 8))}<button class="sd2__op is-livre" data-esc="outro:${esc(t.slice(0, 60))}">Anotar “${esc(t.slice(0, 60))}” do meu jeito${icon('right', 16)}</button></div>` : '';
        liga();
      };
      s.el.querySelectorAll('[data-int]').forEach((b) => (b.onclick = () => { st.intensidade = b.dataset.int === '' ? null : Number(b.dataset.int); b.classList.add('is-on'); setTimeout(() => vai(3), 180); }));
      s.el.querySelectorAll('[data-ir]').forEach((b) => (b.onclick = () => vai(Number(b.dataset.ir))));
      const di = s.el.querySelector('[data-data]'); if (di) di.onchange = () => { st.data = di.value || todayKey(); };
      const sv = s.el.querySelector('[data-salvar]');
      if (sv) sv.onclick = () => {
        const { desfaz } = D.comDesfazer(() => D.registra(st.sintoma, { intensidade: st.intensidade, hoje: st.data }));
        s.close(); depois && depois();
        desfazToast(`${nomeSintoma(st.sintoma)} anotado`, desfaz, depois);
      };
    },
  });
}

/* ---------- TELA 3: perguntas (uma por vez, grava só no fim) ---------- */
function controles(q, atual) {
  const on = (v) => (String(atual) === String(v) ? ' is-on' : '');
  if (q.tipo === 'perfil') return `<div class="sd2__in"><input class="input" ${q.k === 'intervaloDias' ? 'type="number" min="1" max="400" inputmode="numeric" placeholder="dias"' : `type="date" max="${todayKey()}"`} value="${esc(atual ?? '')}" data-val><button class="btn btn--primary" data-env>Ok</button></div>`;
  if (q.tipo === 'escala') return `<div class="sd2__esc">${Array.from({ length: 11 }, (_, i) => `<button data-r="${i}" style="--i:${i}" class="${on(i)}">${i}</button>`).join('')}</div><div class="sd2__escl"><span>Nada</span><span>Muito forte</span></div>`;
  if (q.tipo === 'dias' || q.tipo === 'texto') return `<div class="sd2__in"><input class="input" ${q.tipo === 'dias' ? 'type="number" min="0" max="365" inputmode="numeric" placeholder="dias"' : 'maxlength="200" placeholder="Escreva aqui"'} value="${esc(atual ?? '')}" data-val><button class="btn btn--primary" data-env>Ok</button></div>`;
  if (q.tipo === 'varias') { // várias escolhas: marca o que estiver acontecendo, ou "Nenhum destes"
    const sel = new Set(Array.isArray(atual) ? atual : []);
    return `<p class="sd2__mini">Marque todos que estiverem acontecendo.</p><div class="sd2__ops" data-varias>${(q.op || []).map((o) => `<button class="sd2__op sd3-chk${sel.has(o) ? ' is-on' : ''}" data-v="${esc(o)}"><i>${icon('check', 14)}</i><span>${esc(o)}</span></button>`).join('')}</div>
      <div class="sd2__dois sd3-varias"><button class="btn btn--soft" data-nenhum>${esc(q.nenhum || 'Nenhum destes')}</button><button class="btn btn--primary" data-envv>Continuar</button></div>`;
  }
  const op = q.op || ['Sim', 'Não'];
  const val = (o) => (q.tipo === 'sn' ? (o === 'Sim' ? 'sim' : o === 'Não' ? 'nao' : o) : o);
  return `<div class="sd2__ops ${op.length === 2 ? 'is-2' : ''}">${op.map((o) => `<button class="sd2__op${on(val(o))}" data-r="${esc(val(o))}">${esc(o)}</button>`).join('')}</div>`;
}
/* liga os controles de uma pergunta; "fim" recebe o valor escolhido */
function ligaControles(root, q, fim) {
  root.querySelectorAll('[data-r]').forEach((b) => (b.onclick = () => { b.classList.add('is-on'); fim(q.tipo === 'escala' ? Number(b.dataset.r) : b.dataset.r); }));
  const env = root.querySelector('[data-env]'); if (env) env.onclick = () => { const v = root.querySelector('[data-val]').value.trim(); if (!v) return toast('Preencha ou toque em “Pular esta”.'); fim(v); };
  const box = root.querySelector('[data-varias]');
  if (box) {
    box.querySelectorAll('[data-v]').forEach((b) => (b.onclick = () => b.classList.toggle('is-on')));
    root.querySelector('[data-nenhum]').onclick = () => fim([]);
    root.querySelector('[data-envv]').onclick = () => { const v = [...box.querySelectorAll('[data-v].is-on')].map((b) => b.dataset.v); if (!v.length) return toast(`Marque o que está acontecendo ou toque em “${q.nenhum || 'Nenhum destes'}”.`); fim(v); };
  }
}
const sobreQ = (q) => (q.sintoma ? nomeSintoma(q.sintoma) : q.tipo === 'perfil' && q.k !== 'tentandoDesde' ? 'Seu método' : 'Você');
function perguntas(depois) {
  const pend = [], MAX = 6;
  let revisando = -1; // índice que a pessoa quis alterar no resumo
  const atualQ = () => (revisando >= 0 ? pend[revisando].q : pend.length < MAX ? D.proximasPerguntas(pend, { max: 1 })[0] : null);
  const html = () => {
    const q = atualQ();
    if (!q) {
      return casca({ titulo: 'Confira', voltar: pend.length > 0, corpo: `<h3 class="sd2__q">Suas respostas</h3><div class="sd2__resumo">${pend.map((p, i) => `<div><small>${esc(sobreQ(p.q))}</small><b>${esc(p.q.t)}</b><em>${esc(valorTxt(p.q, p.v))}</em><button class="btn-text" data-alt="${i}">Alterar</button></div>`).join('') || '<p class="sd2__vazio">Nada para responder agora.</p>'}</div>`, rodape: pend.length ? '<button class="btn btn--primary btn--block" data-salvar>Salvar respostas</button>' : '<button class="btn btn--primary btn--block" data-close>Fechar</button>' });
    }
    const resto = revisando >= 0 ? 0 : D.proximasPerguntas(pend, { max: MAX }).length;
    const total = Math.min(MAX, pend.length + resto), n = revisando >= 0 ? revisando + 1 : pend.length + 1;
    return casca({ titulo: 'Perguntas rápidas', voltar: n > 1 || revisando >= 0, passo: n, total: Math.max(total, n), corpo: `<p class="sd2__sobre">${esc(sobreQ(q))} · ${n} de ${Math.max(total, n)}</p><h3 class="sd2__q">${esc(q.t)}</h3>${controles(q, revisando >= 0 ? pend[revisando].v : undefined)}<button class="btn-text sd2__pula" data-pula>Pular esta</button>` });
  };
  openSheet({
    className: 'sheet--tall',
    html: html(),
    onMount: (s) => {
      const re = () => s.set(html());
      const responde = (v) => { const q = atualQ(); if (revisando >= 0) { pend[revisando] = { q, v }; pend.length = revisando + 1; revisando = -1; } else pend.push({ q, v }); setTimeout(re, 160); };
      const q0 = atualQ(); if (q0) ligaControles(s.el, q0, responde);
      const pu = s.el.querySelector('[data-pula]'); if (pu) pu.onclick = () => responde(null);
      const vo = s.el.querySelector('[data-voltar]'); if (vo) vo.onclick = () => { if (revisando >= 0) revisando = -1; else pend.pop(); re(); };
      s.el.querySelectorAll('[data-alt]').forEach((b) => (b.onclick = () => { revisando = Number(b.dataset.alt); re(); }));
      const sv = s.el.querySelector('[data-salvar]');
      if (sv) sv.onclick = () => { const { desfaz } = D.salvaRespostas(pend); s.close(); depois && depois(); desfazToast('Respostas salvas', desfaz, depois); };
    },
  });
}

/* ---------- TELA 4: detalhe do sintoma ---------- */
function detalhe(id, depois) {
  const html = () => {
    const an = D.ve(), x = an.temporal.find((t) => t.sintoma === id);
    if (!x) return casca({ titulo: nomeSintoma(id), corpo: '<p class="sd2__vazio">Este sintoma não tem mais registros.</p>' });
    const R = D.registrosDe(id), t = todayKey(), m = marcaPrincipal(x);
    const dias = Array.from({ length: 14 }, (_, i) => addDays(t, i - 13));
    const porDia = new Map(R.map((r) => [r.date, r]));
    const resp = {};
    for (const r of R.slice().reverse()) Object.assign(resp, r.respostas || {});
    const vis = respostasVisiveis(resp).filter(([k]) => pergunta(k));
    const doEp = R.filter((r) => r.date >= x.atual.de && typeof r.intensidade === 'number').map((r) => r.intensidade);
    const pico = doEp.length ? Math.max(...doEp) : null, nd = dd(x.atual.de, x.aberto ? t : x.atual.ate) + 1;
    return casca({ titulo: '', direita: menuBtn('data-menu'), corpo: `
      <div class="sd3-top"><small>${m ? chip(m) : ''}${x.aberto ? `Em acompanhamento desde ${quando(x.atual.de)}` : `Passou em ${fmt(x.atual.ate)}`}</small><h1 class="sd3-top__t sd3-top__t--m">${esc(x.nome)}</h1></div>
      <div class="sd3-stats">
        <div class="l-tile"><span class="l-tile__lab">Agora</span><b class="l-tile__big">${x.atual.intensidade ?? '–'}${x.atual.intensidade != null ? '<small>/10</small>' : ''}</b></div>
        <div class="l-tile"><span class="l-tile__lab">Pico</span><b class="l-tile__big">${pico ?? '–'}${pico != null ? '<small>/10</small>' : ''}</b></div>
        <div class="l-tile"><span class="l-tile__lab">${x.aberto ? 'Há' : 'Durou'}</span><b class="l-tile__big">${nd}<small>${nd === 1 ? ' dia' : ' dias'}</small></b></div>
      </div>
      <section class="sd3-card"><h4 class="sd2__sub">Últimos 14 dias</h4><div class="sd2__graf">${dias.map((d) => { const r = porDia.get(d); const v = r ? (r.status === 'sumiu' ? 0 : r.intensidade ?? 3) : null; return `<span title="${fmt(d)}"><i class="${r ? (r.intensidade == null ? 'is-sem' : '') : 'is-nada'}" style="--h:${v == null ? 0 : Math.max(8, v * 10)}%"></i><em>${d === t ? 'hoje' : Number(d.slice(8))}</em></span>`; }).join('')}</div>
        <p class="sd2__mini">${x.janelas.d7} ${x.janelas.d7 === 1 ? 'dia' : 'dias'} nos últimos 7 · ${x.janelas.d30} nos últimos 30 · ${x.episodios} ${x.episodios === 1 ? 'episódio' : 'episódios'}</p></section>
      ${vis.length ? `<h3 class="sd3__h">O que você contou <em>toque para alterar</em></h3><div class="sd3-kv">${vis.map(([k, v]) => `<button data-altr="${esc(k)}"><span><small>${esc(rotuloResposta(k))}</small><b>${esc(valorTxt(pergunta(k), v))}</b></span>${icon('edit', 15)}</button>`).join('')}</div>` : ''}
      <h3 class="sd3__h">Linha do tempo</h3>
      <div class="sd3-tl">${R.map((r) => `<button data-reg="${esc(r.id)}"><span class="sd3-tl__d">${esc(quando(r.date))}</span>${r.intensidade != null && r.status !== 'sumiu' ? `<span class="sd2__int" style="--i:${r.intensidade}">${r.intensidade}</span>` : '<span class="sd2__int is-vazio">–</span>'}<span class="sd3-tl__s">${r.status === 'sumiu' ? 'Passou' : r.status === 'melhorou' ? 'Melhorou' : r.origem === 'checkin' ? 'Respondeu como estava' : 'Registrou'}${respostasVisiveis(r.respostas).length ? `<small>${esc(respostasVisiveis(r.respostas).map(([k, v]) => `${rotuloResposta(k)}: ${valorTxt(pergunta(k), v)}`).join(' · '))}</small>` : ''}</span>${icon('dots', 16)}</button>`).join('')}</div>
      <p class="sd2__mini">Toque num registro para alterar ou apagar.</p>
      <button class="sd3-ger" data-apsint>${icon('trash', 15)} Apagar este sintoma e todos os registros</button>`,
    rodape: x.aberto ? '<div class="sd2__dois"><button class="btn btn--soft" data-passou>Já passou</button><button class="btn btn--primary" data-hoje>Atualizar hoje</button></div>' : '<button class="btn btn--primary btn--block" data-hoje>Voltou: anotar hoje</button>' });
  };
  openSheet({
    className: 'sheet--tall',
    html: html(),
    onClose: depois,
    onMount: (s) => {
      const re = () => { if (!s.closed) s.set(html()); }; // set() roda o onMount de novo e religa tudo
      const liga = () => {
        const q = (k) => s.el.querySelectorAll(k);
        q('[data-hoje]').forEach((b) => (b.onclick = () => escala(`${nomeSintoma(id)} hoje`, (v) => { const { desfaz } = D.comDesfazer(() => D.registra(id, { intensidade: v })); re(); desfazToast('Atualizado', desfaz, re); })));
        q('[data-passou]').forEach((b) => (b.onclick = () => { const { desfaz } = D.comDesfazer(() => D.registra(id, { status: 'sumiu' })); re(); desfazToast('Que bom que passou 💛', desfaz, re); }));
        q('[data-altr]').forEach((b) => (b.onclick = () => alteraResp(id, b.dataset.altr, re)));
        q('[data-reg]').forEach((b) => (b.onclick = async () => {
          const r = D.registrosDe(id).find((x) => x.id === b.dataset.reg); if (!r) return;
          const v = await chooseDialog({ title: `Registro de ${quando(r.date)}`, options: [{ label: 'Alterar intensidade', value: 'ed' }, { label: 'Apagar este registro', value: 'ap', danger: true }] });
          if (v === 'ed') {
            if (r._cid) return toast('Esse registro veio do Meu ciclo: apague e anote de novo se precisar.');
            escala(`${nomeSintoma(id)} · ${quando(r.date)}`, (n) => { const { desfaz } = D.comDesfazer(() => savePersonal({ ...r, intensidade: n, status: 'presente' })); re(); desfazToast('Registro alterado', desfaz, re); });
          } else if (v === 'ap') {
            if (!(await confirmDialog({ title: `Apagar o registro de ${quando(r.date)}?`, ok: 'Apagar', danger: true }))) return;
            const volta = D.apagaRegistro(r); re(); if (volta) desfazToast('Registro apagado', volta, re);
          }
        }));
        q('[data-apsint]').forEach((b) => (b.onclick = async () => {
          if (!(await confirmDialog({ title: `Apagar ${nomeSintoma(id).toLowerCase()}?`, text: 'Todos os registros e respostas deste sintoma saem do seu histórico.', ok: 'Apagar', danger: true }))) return;
          const volta = D.apagaSintoma(id); s.close(); desfazToast('Sintoma apagado', volta, depois);
        }));
        q('[data-menu]').forEach((b) => (b.onclick = async () => {
          const v = await chooseDialog({ title: nomeSintoma(id), options: [{ label: 'Apagar este sintoma e todos os registros', value: 'ap', danger: true }] });
          if (v !== 'ap' || !(await confirmDialog({ title: `Apagar ${nomeSintoma(id).toLowerCase()}?`, text: 'Todos os registros e respostas deste sintoma saem do seu histórico.', ok: 'Apagar', danger: true }))) return;
          const volta = D.apagaSintoma(id); s.close(); desfazToast('Sintoma apagado', volta, depois);
        }));
      };
      liga();
    },
  });
}
function escala(titulo, aoEscolher) {
  openSheet({
    className: 'sheet--dialog',
    html: `<div class="dialog"><h3>${esc(titulo)}</h3><p class="fhelp">Quanto está incomodando?</p><div class="sd2__esc">${Array.from({ length: 11 }, (_, i) => `<button data-i="${i}" style="--i:${i}">${i}</button>`).join('')}</div><div class="sd2__escl"><span>Leve</span><span>Muito forte</span></div><button class="btn btn--ghost btn--block" data-close>Cancelar</button></div>`,
    onMount: (d) => d.el.querySelectorAll('[data-i]').forEach((b) => (b.onclick = () => { d.close(); aoEscolher(Number(b.dataset.i)); })),
  });
}
function alteraResp(id, k, depois) {
  const q = { ...pergunta(k), sintoma: id };
  const atual = D.registrosDe(id).find((r) => r.respostas && k in r.respostas)?.respostas[k];
  openSheet({
    className: 'sheet--dialog',
    html: `<div class="dialog sd3-dlg"><h3>${esc(q.t)}</h3>${controles(q, atual)}<button class="btn btn--ghost btn--block" data-close>Cancelar</button></div>`,
    onMount: (d) => ligaControles(d.el, q, (v) => { d.close(); const r = D.alteraResposta(id, k, v); depois(); if (r) desfazToast('Resposta alterada', r.desfaz, depois); }),
  });
}

/* ---------- TELA 5: meu perfil ---------- */
const CATS_EV = { cirurgia: 'Cirurgia', procedimento: 'Procedimento (DIU, implante…)', exame: 'Exame', consulta: 'Consulta', internacao: 'Internação', diagnostico: 'Diagnóstico dado pelo médico' };
function perfil(depois) {
  const html = () => {
    const E = D.estado(), P = D.ve().perfil, met = P.metodo ? METODOS.find((m) => m.id === P.metodo.metodo) : null;
    const ev = E.eventos.slice().sort((a, b) => ((a.data || '') < (b.data || '') ? 1 : -1));
    return casca({ titulo: '', corpo: `
      <div class="sd3-top"><small>Meu perfil</small><h1 class="sd3-top__t sd3-top__t--m">${esc(met ? met.nome : P.situacaoTxt.split(' (')[0])}</h1></div>
      <div class="sd2__resumo"><div><small>Fase e método</small><b>${esc(P.situacaoTxt)}</b><em>${met ? esc(met.nome) + (P.metodo.nomeComercial ? ` · ${esc(P.metodo.nomeComercial)}` : '') : 'Sem método informado'}${ESPERADO[P.sangraEsperado] ? ` · esperado: ${ESPERADO[P.sangraEsperado]}` : ''}</em><button class="btn-text" data-editfase>Editar</button></div>
      ${P.datas.map((d) => `<div><b>${esc(d.txt)}</b><em>${d.data ? br(d.data) : ''}</em></div>`).join('')}
      ${P.pendencias.map((p) => `<div class="is-falta"><b>${esc(p.txt)}</b><button class="btn-text" data-editfase>Informar</button></div>`).join('')}</div>
      <p class="sd2__mini">O método decide o que é esperado (menstruar, ter escapes ou não sangrar). É assim que eu percebo quando algo foge do seu normal.</p>
      <h3 class="sd3__h">Cirurgias, exames e consultas</h3>
      ${ev.length ? '' : '<p class="sd2__vazio">Nada anotado ainda.</p>'}<div class="sd2__resumo"${ev.length ? '' : ' hidden'}>${ev.map((e) => `<div><b>${esc(e.titulo)}</b><em>${esc(CATS_EV[e.categoria] || '')}${e.data ? ` · ${br(e.data)}` : ''}</em><button class="btn-text is-perigo" data-del="${esc(e.id)}">Apagar</button></div>`).join('')}</div>
      <button class="sd2__add" data-addev>${icon('plus', 16)} Adicionar</button>
      <h3 class="sd3__h">Remédios em uso</h3>
      ${E.meds.length ? '' : '<p class="sd2__vazio">Nenhum anotado ainda.</p>'}<div class="sd2__resumo"${E.meds.length ? '' : ' hidden'}>${E.meds.map((m) => `<div><b>${esc(m.nome)}</b><em>${esc(m.para || '')}${m.inicio ? ` · desde ${br(m.inicio)}` : ''}</em><button class="btn-text is-perigo" data-del="${esc(m.id)}">Apagar</button></div>`).join('')}</div>
      <button class="sd2__add" data-addmed>${icon('plus', 16)} Adicionar</button>
      <p class="sd2__mini">O Lembra não sugere remédios nem doses: só guarda o que você informou, para o resumo da consulta.</p>` });
  };
  openSheet({
    className: 'sheet--tall',
    html: html(),
    onClose: depois,
    onMount: (s) => {
      const re = () => { if (!s.closed) s.set(html()); }; // set() roda o onMount de novo e religa tudo
      const liga = () => {
        s.el.querySelectorAll('[data-editfase]').forEach((b) => (b.onclick = () => editaFase(re)));
        s.el.querySelectorAll('[data-del]').forEach((b) => (b.onclick = async () => { if (!(await confirmDialog({ title: 'Apagar este item?', ok: 'Apagar', danger: true }))) return; const id = b.dataset.del; D.apaga(id); re(); desfazToast('Apagado', () => restorePersonal([id]), re); }));
        s.el.querySelector('[data-addev]').onclick = () => formulario('Novo evento', [['categoria', 'select', 'Tipo', CATS_EV], ['titulo', 'text', 'O que foi', 'Ex.: cesárea, ultrassom'], ['data', 'date', 'Quando']], (v) => { if (!v.titulo) return 'Escreva o que foi.'; const { desfaz } = D.comDesfazer(() => D.salva('evento', v)); re(); desfazToast('Adicionado', desfaz, re); });
        s.el.querySelector('[data-addmed]').onclick = () => formulario('Remédio em uso', [['nome', 'text', 'Nome', ''], ['para', 'text', 'Para quê (opcional)', ''], ['inicio', 'date', 'Desde quando']], (v) => { if (!v.nome) return 'Escreva o nome.'; const { desfaz } = D.comDesfazer(() => D.salva('med', v)); re(); desfazToast('Adicionado', desfaz, re); });
      };
      liga();
    },
  });
}
function formulario(titulo, campos, salvar) {
  openSheet({
    className: 'sheet--dialog',
    html: `<div class="dialog"><h3>${esc(titulo)}</h3>${campos.map(([k, tipo, l, x]) => `<label class="flabel">${esc(l)}</label>${tipo === 'select' ? `<select class="input" data-f="${k}">${Object.entries(x).map(([v, t]) => `<option value="${v}">${esc(t)}</option>`).join('')}</select>` : `<input class="input" type="${tipo}" data-f="${k}" maxlength="80" ${tipo === 'date' ? `max="${todayKey()}"` : `placeholder="${esc(x || '')}"`}>`}`).join('')}
      <button class="btn btn--primary btn--block" data-ok>Salvar</button><button class="btn btn--ghost btn--block" data-close>Cancelar</button></div>`,
    onMount: (d) => { d.el.querySelector('[data-ok]').onclick = () => { const v = {}; d.el.querySelectorAll('[data-f]').forEach((i) => { if (i.value.trim()) v[i.dataset.f] = i.value.trim(); }); const erro = salvar(v); if (erro) return toast(erro); d.close(); }; },
  });
}
/* editar fase e método: passo a passo com resumo (o Meu ciclo fica em sintonia: um método só) */
function editaFase(depois) {
  const E = D.estado(), at = E.metodos.find((m) => m.ativo !== false && !m.fim) || {};
  const st = { passo: 1, sit: E.perfil?.situacao || (at.metodo ? 'metodo' : 'natural'), met: at.metodo || '', v: at.metodo ? { ...at } : {} };
  const total = () => (st.sit === 'metodo' ? 4 : 2);
  const M = () => METODOS.find((m) => m.id === st.met);
  const camposData = () => { const m = M(); if (!m) return []; const L = [['nomeComercial', 'text', 'Nome comercial (opcional)']]; if (m.anos) L.push(['insercao', 'date', 'Quando colocou'], ['retiradaPrevista', 'date', 'Troca/retirada prevista (se o médico informou)']); if (m.dias) L.push(['ultimaAplicacao', 'date', 'Última aplicação'], ['intervaloDias', 'number', `Intervalo receitado, em dias (o comum é ${m.dias})`]); if (m.diario || m.ciclo) L.push(['inicio', 'date', 'Quando começou a usar']); return L; };
  const corpo = () => {
    const passoReal = st.sit !== 'metodo' && st.passo === 2 ? 4 : st.passo;
    if (passoReal === 1) return `<h3 class="sd2__q">Qual é a sua fase agora?</h3><div class="sd2__ops">${Object.entries(SITUACOES).map(([k, l]) => `<button class="sd2__op${k === st.sit ? ' is-on' : ''}" data-sit="${k}">${esc(l)}${icon('right', 16)}</button>`).join('')}</div>`;
    if (passoReal === 2) return `<h3 class="sd2__q">Qual método você usa hoje?</h3><p class="sd2__mini">Escolha um só. Se usa dois juntos (por exemplo, DIU e camisinha), escolha o hormonal.</p>${[...new Set(METODOS.map((m) => m.grupo))].filter((g) => g !== 'Fases da vida').map((g) => `<h4 class="sd2__sub">${esc(g)}</h4><div class="sd2__ops">${METODOS.filter((m) => m.grupo === g && m.id !== 'nenhum').map((m) => `<button class="sd2__op${m.id === st.met ? ' is-on' : ''}" data-met="${m.id}">${esc(m.nome)}${icon('right', 16)}</button>`).join('')}</div>`).join('')}`;
    if (passoReal === 3) return `<small class="sd2__sobre">${esc(M().nome)}</small><h3 class="sd2__q">Quando foram as datas?</h3><p class="sd2__mini">${esc(M().txt)}</p>${camposData().map(([k, tipo, l]) => `<label class="flabel">${esc(l)}</label><input class="input" type="${tipo}" data-f="${k}" ${tipo === 'date' ? `max="${addDays(todayKey(), 3650)}"` : ''} value="${esc(st.v[k] ?? '')}">`).join('')}`;
    return `<h3 class="sd2__q">Confira antes de salvar</h3><div class="sd2__resumo"><div><small>Fase</small><b>${esc(SITUACOES[st.sit])}</b><button class="btn-text" data-ir="1">Alterar</button></div>
      ${st.sit === 'metodo' ? `<div><small>Método</small><b>${esc(M()?.nome || '—')}</b><button class="btn-text" data-ir="2">Alterar</button></div>${camposData().filter(([k]) => st.v[k]).map(([k, tipo, l]) => `<div><small>${esc(l)}</small><b>${tipo === 'date' ? br(st.v[k]) : esc(st.v[k])}</b><button class="btn-text" data-ir="3">Alterar</button></div>`).join('')}` : ''}</div>
      <p class="sd2__mini">O Meu ciclo passa a usar o mesmo método, para as previsões e os avisos baterem.</p>`;
  };
  const html = () => casca({ titulo: 'Fase e método', voltar: st.passo > 1, passo: st.passo, total: total(), corpo: corpo(), rodape: st.passo === total() ? '<button class="btn btn--primary btn--block" data-salvar>Salvar</button>' : (st.sit === 'metodo' && st.passo === 3 ? '<button class="btn btn--primary btn--block" data-cont>Continuar</button>' : '') });
  openSheet({
    className: 'sheet--tall',
    html: html(),
    onClose: depois,
    onMount: (s) => {
      const vai = (p) => { st.passo = p; s.set(html()); };
      const lerCampos = () => s.el.querySelectorAll('[data-f]').forEach((i) => { st.v[i.dataset.f] = i.value ? (i.type === 'number' ? Number(i.value) : i.value) : undefined; });
      const vo = s.el.querySelector('[data-voltar]'); if (vo) vo.onclick = () => { lerCampos(); vai(st.passo - 1); };
      s.el.querySelectorAll('[data-sit]').forEach((b) => (b.onclick = () => { st.sit = b.dataset.sit; vai(2); }));
      s.el.querySelectorAll('[data-met]').forEach((b) => (b.onclick = () => { if (b.dataset.met !== st.met) st.v = {}; st.met = b.dataset.met; vai(3); }));
      const co = s.el.querySelector('[data-cont]'); if (co) co.onclick = () => { lerCampos(); vai(4); };
      s.el.querySelectorAll('[data-ir]').forEach((b) => (b.onclick = () => vai(Number(b.dataset.ir))));
      const sv = s.el.querySelector('[data-salvar]');
      if (sv) sv.onclick = () => {
        if (st.sit === 'metodo' && !st.met) return vai(2);
        const { desfaz } = D.comDesfazer(() => {
          D.salvaPerfil({ situacao: st.sit });
          const v = Object.fromEntries(Object.entries(st.v).filter(([k, x]) => x !== undefined && x !== '' && !['id', 'kind', 'tipo', 'legado', 'updatedAt', 'createdAt', 'substituido'].includes(k)));
          // um método só: os outros que estiverem ativos viram histórico
          for (const o of D.estado().metodos) if (o.id && !o.legado && o.ativo !== false && !o.fim && (st.sit !== 'metodo' || o.metodo !== st.met)) D.salva('metodo', { ...o, ativo: false, fim: todayKey() });
          if (st.sit === 'metodo') {
            D.salva('metodo', { ...(at.id && !at.legado && at.metodo === st.met ? at : {}), ...v, metodo: st.met, ativo: true });
            const leg = personal.items.find((x) => x.id === 'ciclo-metodo') || {}; // previsões do Meu ciclo em sintonia
            savePersonal({ ...leg, id: 'ciclo-metodo', kind: 'cicloMetodo', metodo: st.met, ...(v.insercao ? { colocado: v.insercao } : {}), ...(v.ultimaAplicacao ? { dose: v.ultimaAplicacao } : {}), ...(v.inicio ? { inicio: v.inicio } : {}) });
          }
        });
        s.close(); desfazToast('Perfil salvo', desfaz, depois);
      };
    },
  });
}

/* ---------- TELA 6: histórico ---------- */
function historico(depois) {
  const html = () => {
    const an = D.ve(), pas = an.temporal.filter((x) => !x.aberto).sort((a, b) => (a.atual.ate < b.atual.ate ? 1 : -1));
    const MESES = ['janeiro', 'fevereiro', 'março', 'abril', 'maio', 'junho', 'julho', 'agosto', 'setembro', 'outubro', 'novembro', 'dezembro'];
    const grupos = new Map(); for (const x of pas) { const k = x.atual.ate.slice(0, 7); (grupos.get(k) || grupos.set(k, []).get(k)).push(x); }
    const AL = D.estado().alertas.slice().sort((a, b) => (a.date < b.date ? 1 : -1)).slice(0, 20);
    return casca({ titulo: '', corpo: `<div class="sd3-top"><small>O que já passou</small><h1 class="sd3-top__t sd3-top__t--m">Histórico</h1></div>
      ${[...grupos].map(([k, L]) => `<h3 class="sd3__h">${MESES[Number(k.slice(5)) - 1]} de ${k.slice(0, 4)}</h3><div class="sd2__lista">${L.map(linha).join('')}</div>`).join('') || '<p class="sd2__vazio">Ainda não há sintomas que já passaram.</p>'}
      ${AL.length ? `<h3 class="sd3__h">Avisos que eu mostrei</h3><div class="sd2__resumo">${AL.map((a) => `<div><small style="color:${NIVEL[a.nivel]?.c || 'inherit'}">${br(a.date)} · ${esc(NIVEL[a.nivel]?.txt || '')}</small><b>${esc(primeiraFrase(a.msg))}</b></div>`).join('')}</div>` : ''}` });
  };
  openSheet({ className: 'sheet--tall', html: html(), onClose: depois, onMount: (s) => s.el.querySelectorAll('[data-sint]').forEach((b) => (b.onclick = () => detalhe(b.dataset.sint, () => !s.closed && s.set(html())))) });
}
function linha(x) {
  const m = marcaPrincipal(x);
  return `<button class="sd2__row" data-sint="${esc(x.sintoma)}">${tile(CAT_IC[sintomaInfo(x.sintoma)?.cat] || 'pulse', ROSA)}<span class="sd2__rt"><b>${esc(x.nome)}</b><small>${m ? chip(m) : ''}${x.aberto ? `desde ${quando(x.atual.de)}` : `de ${fmt(x.atual.de)} a ${fmt(x.atual.ate)}`}</small></span>${x.atual.intensidade != null ? `<span class="sd2__int" style="--i:${x.atual.intensidade}">${x.atual.intensidade}</span>` : ''}${icon('right', 16)}</button>`;
}

/* ---------- TELA 7: preparar minha consulta (PDF) ---------- */
/* o mesmo estilo serve para a prévia no app e para o PDF (tudo dentro de .rel) */
const RELAT_CSS = `.rel{font:13px/1.5 -apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,Helvetica,Arial,sans-serif;color:#1d1d22;background:#fff;text-align:left}
.rel *{box-sizing:border-box}
.rel .r-cab{display:flex;justify-content:space-between;align-items:flex-end;gap:12px;border-bottom:3px solid #1d1d22;padding-bottom:10px;margin-bottom:6px}
.rel .r-marca{font-weight:800;font-size:10.5px;letter-spacing:.14em;text-transform:uppercase;color:#D6336C}
.rel h1{font-size:22px;line-height:1.15;margin:4px 0 0;letter-spacing:-.02em;color:#1d1d22}
.rel .r-meta{font-size:11.5px;color:#6b6b75;text-align:right;line-height:1.45}
.rel .r-meta b{color:#1d1d22}
.rel h2{display:flex;align-items:center;gap:8px;font-size:10.5px;letter-spacing:.14em;text-transform:uppercase;color:#6b6b75;margin:20px 0 8px;font-weight:800}
.rel h2::after{content:"";flex:1;height:1px;background:#e4e4ea}
.rel .r-grid{display:grid;grid-template-columns:repeat(2,1fr);gap:8px}
.rel .r-kv{border:1px solid #e4e4ea;border-radius:10px;padding:8px 10px}
.rel .r-kv small{display:block;font-size:9.5px;letter-spacing:.1em;text-transform:uppercase;color:#8a8a94;font-weight:800;margin-bottom:2px}
.rel .r-kv b{font-size:13.5px}
.rel .r-kv ul{margin:2px 0 0;padding-left:16px}
.rel .r-ponto{border-left:4px solid var(--c);background:#f8f8fb;border-radius:0 10px 10px 0;padding:9px 12px;margin-bottom:8px;break-inside:avoid}
.rel .r-nivel{font-size:9.5px;font-weight:800;letter-spacing:.1em;text-transform:uppercase;color:var(--c)}
.rel .r-ponto b{display:block;font-size:14px;margin:1px 0 3px}
.rel .r-ponto p{margin:0 0 4px}
.rel .r-base{font-size:11.5px;color:#55555f}
.rel .r-sint{border:1px solid #e4e4ea;border-radius:12px;padding:10px 12px;margin-bottom:10px;break-inside:avoid}
.rel .r-sint__h{display:flex;justify-content:space-between;gap:8px;align-items:baseline;flex-wrap:wrap}
.rel .r-sint__h b{font-size:15px}
.rel .r-tag{display:inline-block;font-size:10.5px;font-weight:700;padding:1px 8px;border-radius:99px;background:#f1f1f5;color:#44444d;margin-left:4px}
.rel .r-nums{display:flex;flex-wrap:wrap;gap:6px 18px;margin:6px 0 8px;font-size:11px;color:#6b6b75}
.rel .r-nums b{display:block;font-size:15px;color:#1d1d22}
.rel table{width:100%;border-collapse:collapse;font-size:11.5px}
.rel th{text-align:left;font-size:9.5px;letter-spacing:.08em;text-transform:uppercase;color:#8a8a94;border-bottom:1px solid #e4e4ea;padding:4px 6px}
.rel td{border-bottom:1px solid #f0f0f4;padding:5px 6px;vertical-align:top}
.rel td:first-child{white-space:nowrap}
.rel .r-sint th:nth-child(1){width:92px}.rel .r-sint th:nth-child(2){width:46px}
.rel .r-i{display:inline-block;min-width:24px;text-align:center;border-radius:6px;color:#fff;font-weight:800;font-size:11px;padding:1px 4px;background:hsl(calc(140 - var(--i) * 14) 60% 40%);-webkit-print-color-adjust:exact;print-color-adjust:exact}
.rel ul,.rel ol{margin:4px 0;padding-left:20px}
.rel ol li{margin-bottom:4px}
.rel .r-sep{font-size:12px;color:#55555f;margin:0 0 6px}
.rel .r-aviso{margin-top:18px;font-size:11px;color:#55555f;background:#f6f6f9;border-radius:10px;padding:10px 12px}
.rel .r-ver{font-size:9.5px;color:#9a9aa4;margin-top:6px}
.rel .r-ponto,.rel .r-tag,.rel .r-cab{-webkit-print-color-adjust:exact;print-color-adjust:exact}
@media print{.rel h2{break-after:avoid}}`;
export function htmlRelatorio(R, nomeP = '') {
  const S = R.resumo || {}, I = R.informado || {};
  const NV = { emergencia: ['Procure atendimento agora', '#E03131'], hoje: ['Procure atendimento hoje', '#E8590C'], breve: ['Avaliar na consulta', '#1971C2'], consulta: ['Avaliar na consulta', '#1971C2'], atencao: ['Acompanhar', '#E8590C'] };
  const kv = (l, v) => `<div class="r-kv"><small>${l}</small><b>${v}</b></div>`;
  const ints = (v) => (v == null ? '—' : `<span class="r-i" style="--i:${v}">${v}</span>`);
  const ST = { sumiu: 'Passou', melhorou: 'Melhorou' };
  let n = 0; const sec = (t) => `<h2>${++n}. ${t}</h2>`;
  const um = S.ultimaMenstruacao;
  const per = (R.ciclo?.periodos || []);
  return `<div class="r-cab"><div><div class="r-marca">Lembra · Minha saúde</div><h1>Resumo para a consulta</h1></div><div class="r-meta">${nomeP ? `<b>${esc(nomeP)}</b><br>` : ''}Período: ${br(R.periodo?.de)} a ${br(R.periodo?.ate)}<br>Gerado em ${new Date(R.geradoEm || Date.now()).toLocaleDateString('pt-BR')}</div></div>
  ${sec('Em resumo')}
  <div class="r-grid">${kv('Fase', esc(S.perfil || '—'))}${kv('Método', S.metodo ? `${esc(S.metodo)}${S.metodoDesde ? ` · desde ${br(S.metodoDesde)}` : ''}` : 'Nenhum informado')}${kv('Sangramento esperado', esc(S.sangramentoEsperado || '—'))}${kv('Última menstruação marcada', um ? `${br(um.de)}${um.ate !== um.de ? ` a ${br(um.ate)}` : ''}` : '—')}</div>
  ${S.ativos?.length ? `<p class="r-sep" style="margin-top:8px"><b>Em acompanhamento agora:</b> ${S.ativos.map((a) => esc(`${a.nome}${a.intensidadeAtual != null ? ` (${a.intensidadeAtual}/10)` : ''}, desde ${br(a.desde)}`)).join(' · ')}</p>` : ''}
  ${sec('Pontos de atenção')}
  ${R.pontos?.length ? R.pontos.map((p) => { const [t, c] = NV[p.nivel] || ['Observação', '#55555f']; return `<div class="r-ponto" style="--c:${c}"><span class="r-nivel">${t}</span><b>${esc(p.titulo)}</b><p>${esc(p.texto)}</p>${p.base?.length ? `<div class="r-base">Com base em: ${p.base.map(esc).join(' · ')}</div>` : ''}${p.investigar?.length ? `<div class="r-base">Hipóteses a considerar (por ordem de risco, calculadas pelo app — não é diagnóstico): ${p.investigar.map(esc).join(' · ')}</div>` : ''}</div>`; }).join('') : '<p class="r-sep">Nenhum ponto fora do esperado nos registros do período.</p>'}
  ${sec('Sintomas, um por um')}
  ${R.porSintoma?.length ? R.porSintoma.map((s) => `<div class="r-sint"><div class="r-sint__h"><b>${esc(s.nome)}</b><span>${[s.situacao, ...s.marcas.filter((m) => m !== 'sumiu').map((m) => MARCA[m]?.[0] || m)].map((x) => `<span class="r-tag">${esc(x)}</span>`).join('')}</span></div>
    <div class="r-nums"><span><b>${br(s.desde)}</b>início do episódio atual</span><span><b>${s.diasNoPeriodo}</b>dias com registro</span><span><b>${s.episodios}</b>${s.episodios === 1 ? 'episódio' : 'episódios'}</span><span><b>${s.intensidadeMax ?? '—'}${s.intensidadeMax != null ? '/10' : ''}</b>maior intensidade</span></div>
    ${s.linhas.length ? `<table><tr><th>Data</th><th>Int.</th><th>Como estava</th></tr>${s.linhas.map((l) => `<tr><td>${br(l.data)}</td><td>${ints(l.intensidade)}</td><td>${esc([ST[l.status] || '', ...(l.detalhes || []), l.nota ? `Nota: ${l.nota}` : ''].filter(Boolean).join(' · ') || '—')}</td></tr>`).join('')}</table>` : ''}</div>`).join('') : '<p class="r-sep">Nenhum sintoma registrado no período.</p>'}
  ${sec('Ciclo')}
  ${per.length ? `<table><tr><th>Início</th><th>Fim</th><th>Dias</th><th>Desde a anterior</th></tr>${per.map((p, i) => `<tr><td>${br(p.de)}</td><td>${br(p.ate)}</td><td>${p.dias}</td><td>${i ? `${dd(per[i - 1].de, p.de)} dias` : '—'}</td></tr>`).join('')}</table>` : '<p class="r-sep">Nenhuma menstruação marcada no período.</p>'}
  ${R.ciclo?.emergencia?.length ? `<p class="r-sep" style="margin-top:6px">Pílula do dia seguinte: ${R.ciclo.emergencia.map(br).join(', ')}</p>` : ''}
  ${sec('Remédios, procedimentos e exames')}
  <div class="r-grid"><div class="r-kv"><small>Remédios em uso</small>${I.medicamentos?.length ? `<ul>${I.medicamentos.map((m) => `<li>${esc(m.nome)}${m.para ? ` — ${esc(m.para)}` : ''}${m.inicio ? ` (desde ${br(m.inicio)})` : ''}</li>`).join('')}</ul>` : '<b>Nenhum informado</b>'}</div><div class="r-kv"><small>Cirurgias, procedimentos e exames</small>${I.eventos?.length ? `<ul>${I.eventos.map((e) => `<li>${e.data ? `${br(e.data)} — ` : ''}${esc(e.titulo)}</li>`).join('')}</ul>` : '<b>Nenhum informado</b>'}</div></div>
  ${R.relacoes?.length ? `${sec('Relações no tempo')}<ul>${R.relacoes.map((x) => `<li>${esc(x)}</li>`).join('')}</ul><p class="r-sep">Coincidência de tempo, não causa.</p>` : ''}
  ${R.perguntas?.length ? `${sec('Perguntas para levar')}<ol>${R.perguntas.map((x) => `<li>${esc(x)}</li>`).join('')}</ol>` : ''}
  <div class="r-aviso">${esc(R.aviso || '')}</div><div class="r-ver">Motor ${esc(R.versoes?.versaoMotor || '')} · regras ${esc(R.versoes?.versaoRegras || '')} · catálogo ${esc(R.versoes?.versaoCatalogo || '')}</div>`;
}
function consulta() {
  const R = D.relat(todayKey(), nome()), corpo = htmlRelatorio(R, nome());
  openSheet({
    className: 'sheet--tall',
    html: casca({ titulo: '', corpo: `<div class="sd3-top"><small>Últimos 90 dias</small><h1 class="sd3-top__t sd3-top__t--m">Resumo para a consulta</h1></div>
      <p class="sd2__mini">Organizado em seções: resumo, pontos de atenção, cada sintoma com as datas, ciclo, remédios e perguntas para levar. Confira e salve.</p>
      <div class="sd3-doc"><style>${RELAT_CSS}</style><div class="rel">${corpo}</div></div>`,
    rodape: navigator.share ? `<div class="sd2__dois"><button class="btn btn--soft" data-sh>${icon('share', 16)} Compartilhar</button><button class="btn btn--primary" data-pdf>${icon('download', 16)} Salvar PDF</button></div>` : `<button class="btn btn--primary btn--block" data-pdf>${icon('download', 16)} Salvar PDF</button>` }),
    onMount: (s) => {
      const pdf = s.el.querySelector('[data-pdf]'); if (pdf) pdf.onclick = async () => {
        if (window.__LEMBRA_NATIVO) { // app do Android: gera o PDF no aparelho e abre "salvar/enviar"
          pdf.disabled = true; toast('Gerando o PDF…');
          try { const f = await (await import('../pdf.js')).htmlParaPdf(corpo, RELAT_CSS, 'Resumo para a consulta.pdf'); await navigator.share({ files: [f], title: 'Resumo para a consulta' }); }
          catch (e) { if (e?.name !== 'AbortError') toast('Não consegui gerar o PDF. Tente de novo.'); }
          finally { pdf.disabled = false; }
          return;
        }
        const w = window.open('', '_blank'); if (!w) return toast('Libere as janelas do navegador para salvar o PDF.');
        w.document.write(`<!doctype html><html lang="pt-BR"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Resumo para a consulta</title><style>${RELAT_CSS}@page{margin:14mm}body{margin:0;padding:24px;background:#fff}.rel{max-width:760px;margin:0 auto}@media print{body{padding:0}}</style></head><body><div class="rel">${corpo}</div><script>setTimeout(()=>print(),300)<\/script></body></html>`);
        w.document.close();
      };
      const sh = s.el.querySelector('[data-sh]'); if (sh) sh.onclick = () => navigator.share({ title: 'Resumo para a consulta', text: s.el.querySelector('.rel').innerText }).catch(() => {});
    },
  });
}

/* ---------- TELA 8: privacidade ---------- */
function privacidade(hubSheet) {
  const html = () => casca({ titulo: '', corpo: `
    <div class="sd3-top"><small>Seus dados</small><h1 class="sd3-top__t sd3-top__t--m">Privacidade</h1></div>
    <p class="sd2__mini">Seus dados de saúde ficam só na sua conta. Ninguém mais acessa pelo app. Quando a IA explica o seu quadro, ela recebe só o nome dos sintomas e do método, sem nome, e-mail, datas ou textos seus.</p>
    <div class="sd2__lista">
      <button class="sd2__row" data-det>${tile('lockscreen', '#E8890C')}<span class="sd2__rt"><b>Detalhes na tela bloqueada</b><small>${D.detalhesLigados() ? 'Mostrando detalhes do ciclo · toque para esconder' : 'Discreto (padrão) · toque para mostrar detalhes'}</small></span></button>
      <button class="sd2__row" data-av>${tile('bell', '#7A5AF8')}<span class="sd2__rt"><b>Aviso “Como você está hoje?”</b><small>${D.avisosLigados() ? 'Ligado · toque para desligar' : 'Desligado · toque para ligar'}</small></span></button>
      <button class="sd2__row" data-bx>${tile('download', '#0E8C8A')}<span class="sd2__rt"><b>Baixar meus dados</b><small>Arquivo com tudo que você anotou</small></span></button>
      <button class="sd2__row" data-ap>${tile('trash', '#E03131')}<span class="sd2__rt"><b>Apagar tudo</b><small>E retirar o consentimento</small></span></button>
    </div>` });
  openSheet({
    className: 'sheet--tall',
    html: html(),
    onMount: (s) => {
      const liga = () => {
        s.el.querySelector('[data-det]').onclick = () => { D.ligaDetalhes(!D.detalhesLigados()); s.set(html()); toast(D.detalhesLigados() ? 'Os avisos do ciclo vão mostrar detalhes' : 'Avisos discretos de novo'); };
        s.el.querySelector('[data-av]').onclick = () => { D.ligaAvisos(!D.avisosLigados()); s.set(html()); toast(D.avisosLigados() ? 'Aviso ligado' : 'Aviso desligado'); };
        s.el.querySelector('[data-bx]').onclick = () => { const b = new Blob([D.exporta()], { type: 'application/json' }), a = document.createElement('a'); a.href = URL.createObjectURL(b); a.download = `lembra-saude-${todayKey()}.json`; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 4000); };
        s.el.querySelector('[data-ap]').onclick = async () => { if (await confirmDialog({ title: 'Apagar todos os dados de saúde?', text: 'Sintomas, respostas, perfil, eventos e remédios. Suas menstruações no Meu ciclo continuam.', ok: 'Apagar tudo', danger: true, digite: 'APAGAR' })) { D.apagaTudo(); s.close(); hubSheet.close(); toast('Apagado.'); } };
      };
      liga();
    },
  });
}

/* ---------- explicação do quadro pela IA do servidor (opcional) ----------
   Vai só um caso pseudonimizado: fase, método (id), o que o método espera, nome do sintoma no catálogo, marcas,
   dias e intensidade, e os títulos do que o motor encontrou. Sem nome, e-mail, datas, respostas livres ou
   sintomas escritos à mão. Com alerta de atendimento, não pede: o cartão do motor é a orientação. */
const IA_LS = 'lembra.sd.ent';
let iaCache = null;
const hash = (s) => { let h = 5381; for (let i = 0; i < s.length; i++) h = ((h << 5) + h + s.charCodeAt(i)) | 0; return (h >>> 0).toString(36); };
/* a explicação pela IA só acontece com a permissão própria para dados de saúde (pedida no toque em "Explicar com IA") */
async function explicaIa(s) {
  try {
    const el = s.el.querySelector('[data-ia]'); if (!el || store.mode !== 'cloud' || !navigator.onLine) return;
    const C = await import('../ia-consent.js');
    const acts = s.el.querySelector('[data-iaacts]');
    if (!C.iaSaudeOk()) {
      if (acts && !acts.firstChild) {
        acts.innerHTML = `<button type="button" class="btn-text" data-iaexp>${icon('sparkle', 13)} Explicar com IA</button>`;
        acts.querySelector('[data-iaexp]').onclick = async () => { if (await C.pedeIaSaude()) { acts.innerHTML = ''; explicaIa(s); } };
      }
      return;
    }
    const t = todayKey(), an = D.ve(t);
    if (an.alertas.some((a) => a.nivel === 'emergencia' || a.nivel === 'hoje')) return;
    const ativos = an.temporal.filter((x) => x.aberto && !String(x.sintoma).startsWith('outro:'));
    const obs = [...an.alertas, ...an.observacoes].map((o) => ({ titulo: o.titulo, nivel: o.nivel }));
    if (!ativos.length && !obs.length) return;
    let linha = [];
    try { const Q = quadroDeHoje(t); if (Q.ativo) linha = Q.dias.map((d) => d.itens.filter((x) => !x.k.startsWith('c:outro:')).map((x) => x.nome)).filter((L) => L.length); } catch { /* sem quadro */ }
    const caso = { situacao: an.perfil.situacao, metodo: an.perfil.metodo?.metodo || null, sangra: an.perfil.sangraEsperado, sintomas: ativos.map((x) => ({ nome: x.nome, marcas: x.marcas, dias: dd(x.atual.de, t) + 1, intensidade: x.atual.intensidade })), observacoes: obs, linha };
    const k = hash(t + JSON.stringify(caso));
    if (!iaCache) { try { iaCache = JSON.parse(localStorage.getItem(IA_LS) || 'null'); } catch { iaCache = null; } }
    if (!iaCache || iaCache.k !== k) {
      const { api } = await import('../avisos.js');
      const r = await api('/saude/entender', caso);
      iaCache = { k, t: String(r?.texto || '').slice(0, 480) };
      try { localStorage.setItem(IA_LS, JSON.stringify(iaCache)); } catch { /* sem espaço: segue só na memória */ }
    }
    if (iaCache.t && !s.closed && s.el.contains(el)) {
      el.textContent = iaCache.t;
      const f = s.el.querySelector('[data-iaf]'); if (f) f.innerHTML = `${icon('sparkle', 12)} Explicado pela IA do Lembra a partir do que você registrou · não é diagnóstico`;
      if (acts) { acts.innerHTML = C.denunciaIaHtml('saude'); C.ligaDenunciaIa(acts, () => el.textContent); }
    }
  } catch { /* sem IA: fica a frase do motor */ }
}
