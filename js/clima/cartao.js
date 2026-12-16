/* Cartão do tempo no Hoje: onde a pessoa está, a temperatura de verdade, o que vem pela frente, o recado certo
   e o Lembra vestido para o tempo. Sem dado real, não mostra número nenhum (nunca temperatura fixa ou inventada).
   - Primeira vez: convite com explicação (localização aproximada, só no aparelho) — ou escolher a cidade.
   - Negou: nada trava; dá para escolher a cidade. "Agora não" some por 7 dias.
   - Atualiza ao abrir, ao voltar para o app e a cada 30 min com a tela aberta; "atualizar" manual. */
import { mensagemAmigavel } from '../erro-amigavel.js';
import { esc, todayKey, addDays } from '../utils.js';
import { icon } from '../icons.js';
import { store } from '../store.js';
import { sininho } from '../sininho.js';
import { natalAtivo, falasNatal } from '../natal.js';
import { personal, occurrences, primeiroNome } from '../personal.js';
import * as D from './dados.js';
import { cenario, restoDoDia, desatualizado, velhoDemais, tipoDoSimbolo, ehNoite, uvNivel } from './condicao.js';
import { fraseDoTempo } from './frases.js';
import { ehNiver, FALAS_NIVER } from '../niver.js';
import { avalia, vestimenta, CORTE } from './contexto.js';
import { cenaClima, iconeTempo, qualFundo, arquivoFundo, faixaDe, fundoHtml } from './cena.js';
import { solDo } from './condicao.js';

const hh = (ms) => { const d = new Date(ms); return d.getMinutes() ? `${d.getHours()}h${String(d.getMinutes()).padStart(2, '0')}` : `${d.getHours()}h`; };
const grau = (x) => (Number.isFinite(x) ? `${Math.round(x)}°` : '–');
const haQuanto = (ms) => { const m = Math.round((Date.now() - ms) / 60e3); return m < 2 ? 'agora' : m < 60 ? `há ${m} min` : m < 1440 ? `há ${Math.round(m / 60)} h` : 'há mais de um dia'; };
const NIVEL = { amarelo: 'Alerta amarelo', laranja: 'Alerta laranja', vermelho: 'Alerta vermelho' };

/** os compromissos dos próximos 3 dias (Pessoal e Trabalho), no formato que o motor de contexto entende */
export function proximos(agora = Date.now()) {
  const t = todayKey(), fim = addDays(t, 3), out = [];
  try { for (const o of occurrences(t, fim)) out.push({ id: o.item.id, date: o.date, time: o.item.time || '', title: o.item.title || '', done: o.done, cancelado: !!o.item.cancelado, ficha: o.item.ficha, ingresso: o.item.ingresso, onde: o.item.onde, cat: o.item.cat }); } catch { /* Pessoal ainda carregando */ }
  try { for (let d = t; d <= fim; d = addDays(d, 1)) for (const e of store.eventsOn(d)) out.push({ id: e.id, date: d, time: e.time || '', title: e.title || '', done: e.status === 'feito', cancelado: e.status === 'cancelado', onde: 'trabalho', tipo: e.type }); } catch { /* sem Trabalho */ }
  return out;
}

/** tudo que o cartão precisa, já decidido (sem HTML): ajuda nos testes e no aviso */
export const climaPronto = () => { try { return estado().modo === 'ok'; } catch { return false; } };
export function estado(agora = Date.now()) {
  const l = D.lugar(), c = D.dados();
  if (!l || (l.modo === 'nao' && (l.ate || 0) <= agora)) return { modo: 'convite' };
  if (l.modo === 'nao') return { modo: 'fora' };
  if (!c?.tempo || velhoDemais(c, agora)) return { modo: c?.tempo ? 'velho' : 'carregando', erro: D.erro(), lugar: l };
  const cen = cenario(c, { agora, lat: l.lat, lon: l.lon });
  if (!cen) return { modo: 'carregando', erro: D.erro(), lugar: l };
  const mem = D.memoria();
  const sug = avalia(proximos(agora), c, { agora, memoria: mem, alertas: c.alertas || [] }).filter((s) => s.nota >= CORTE);
  const top = sug[0] || null;
  const semAgenda = !proximos(agora).some((e) => e.date === todayKey() && !e.done);
  const slot = `${Math.floor(agora / 7200e3)}:${cen.k}:${cen.chuvaHoje ? 1 : 0}`;
  const frase = top ? { id: top.chave, texto: top.texto } : D.fraseFixa(slot, (rec) => fraseDoTempo(cen, { agora, recentes: rec, nome: primeiroNome(), max: c.tempo.dias?.[0]?.max, semente: Math.floor(agora / 7200e3) + (store.user?.uid || '').length, semAgenda }));
  // aniversário da pessoa: o Lembra fala de festa o dia todo e veste chapéu de festa com presente na mão
  if (natalAtivo() && !ehNiver()) { const i = Math.floor(agora / 3600e3) % falasNatal().length, v = vestimenta(cen, top); return { modo: 'ok', c, cen, top, frase: { id: `natal-${i}`, texto: falasNatal()[i] }, lugar: l, resto: restoDoDia(c, agora), velho: desatualizado(c, agora), erro: D.erro(), v: { ...v, mood: 'feliz', cab: 'gorroNatal', ros: [], mao: { l: 'presente', r: v.mao?.r || null }, l: 'cima', gestos: ['pisca', 'riso', 'sim'] } }; }
  if (ehNiver()) { const i = Math.floor(agora / 3600e3) % FALAS_NIVER.length, v = vestimenta(cen, top); return { modo: 'ok', c, cen, top, frase: { id: `niver-${i}`, texto: FALAS_NIVER[i] }, lugar: l, resto: restoDoDia(c, agora), velho: desatualizado(c, agora), erro: D.erro(), v: { ...v, mood: 'feliz', cab: 'festa', ros: [], mao: { l: 'presente', r: v.mao?.r || null }, l: 'cima', gestos: ['pisca', 'riso', 'sim'] } }; }
  return { modo: 'ok', c, cen, top, frase, lugar: l, resto: restoDoDia(c, agora), velho: desatualizado(c, agora), erro: D.erro(), v: vestimenta(cen, top) };
}

/** a cena ilustrada do momento (o Rio para quem está no Rio; cidade brasileira para o resto) */
export function fundoDe(E, agora = Date.now()) {
  const c = E.c, a = c.tempo.atual, l = E.lugar || {};
  const dia = new Date(agora - 3 * 3600e3).toISOString().slice(0, 10);
  const sol = Number.isFinite(l.lat) && Number.isFinite(l.lon) ? solDo(dia, l.lat, l.lon) : null;
  const antes = (c.tempo.horas || []).filter((h) => h.ms < agora && h.ms >= agora - 2 * 3600e3);
  const choveuAgora = !['chuva', 'pancadas', 'tempestade'].includes(E.cen.k) && antes.some((h) => (h.mm || 0) >= 0.5) && (a.nuvem ?? 100) < 85;
  const tt = Number.isFinite(a.sens) ? a.sens : a.t; let faixaAntes; try { faixaAntes = JSON.parse(localStorage.getItem('lembra.clima.faixa') || 'null'); } catch { faixaAntes = null; }
  const faixa = faixaDe(tt, faixaAntes); try { localStorage.setItem('lembra.clima.faixa', JSON.stringify(faixa)); } catch { /* sem espaço */ }
  const key = qualFundo(E.cen, { agora, t: tt, faixa, mm: a.mm, nuvem: a.nuvem, rajada: a.rajada, vento: a.vento, umid: a.umid, sol, choveuAgora });
  return arquivoFundo(key);
}
function linhaChuva(E) {
  const r = E.resto, a = E.c.tempo.atual, dia = E.c.tempo.dias?.[0];
  if (['chuva', 'pancadas', 'tempestade'].includes(E.cen.k)) return { ic: 'droplet', t: `Chovendo agora${Number.isFinite(a.mm) && a.mm > 0 ? ` · ${String(a.mm).replace('.', ',')} mm/h` : ''}` };
  if (r.chuva) return { ic: 'droplet', t: `Chuva prevista ${r.chuva.agora ? 'em instantes' : `por volta das ${hh(r.chuva.ms)}`}${Number.isFinite(a.prob) ? ` · ${a.prob}%` : ''}` };
  if (dia && dia.mm > 0.5 && new Date().getHours() < 6) return { ic: 'droplet', t: `Chuva prevista hoje · ${String(dia.mm).replace('.', ',')} mm` };
  return { ic: 'droplet', t: 'Sem chuva prevista pro resto do dia', seco: true };
}
function dicas(E) {
  const k = E.cen.k, out = [];
  if (k === 'tempestade') out.push(['shield', 'Evite áreas abertas']);
  if (['chuva', 'pancadas'].includes(k) || (E.resto.chuva && k !== 'tempestade')) out.push(['droplet', 'Leve guarda-chuva']);
  if (k === 'calor') out.push(['waterglass', 'Beba água']);
  if (!E.cen.noite && ['muito alto', 'extremo', 'alto'].includes(E.cen.uvNivel) && !['chuva', 'tempestade'].includes(k)) out.push(['sun', `Protetor (UV ${E.cen.uvNivel})`]);
  if (k === 'frio') out.push(['shirt', 'Leve um casaco']);
  if (k === 'neblina') out.push(['car', 'Farol baixo e calma']);
  if (k === 'sol' && !E.cen.noite && !out.length) out.push(['glasses', 'Óculos de sol']);
  return out.slice(0, 2);
}

/** o HTML do cartão (o mascote é vestido depois, em liga()) */
export function resumoClima(E = estado()) {
  const atual = E.c?.tempo?.atual, alerta = E.c?.alertas?.[0];
  const texto = E.modo === 'ok' && Number.isFinite(atual?.t)
    ? `${grau(atual.t)} · ${esc(E.cen.rotulo)}` : 'Previsão do tempo';
  return texto + (alerta ? `<small>${esc(alerta.evento)}</small>` : '');
}

export function cartao({ recado = '', extra = '', E = estado() } = {}) {
  if (E.modo === 'fora') return '';
  if (E.modo === 'convite') return `<section class="clima clima--convite" data-clima aria-label="Tempo na sua cidade">
      ${cenaClima({ k: 'parcial', noite: false })}
      <div class="clima__corpo">
        <p class="clima__sobre">${icon('sun', 15)} Tempo de verdade, na sua cidade</p>
        <h2 class="clima__convite">Quer que eu te avise se for chover antes dos seus compromissos?</h2>
        <p class="clima__expl">Uso só a sua cidade (localização aproximada). Fica neste aparelho e ninguém vê.</p>
        <div class="clima__bts"><button class="clima__bt" data-clima-act="gps">${icon('mappin', 18)} Usar minha localização</button><button class="clima__bt clima__bt--sec" data-clima-act="cidade">Escolher cidade</button></div>
        <button class="clima__depois" data-clima-act="depois">Agora não</button>
      </div>
      <div class="clima__snh" data-clima-snh data-v="acena">${sininho('acena', { size: 104 })}</div>
    </section>`;
  if (E.modo !== 'ok') {
    const erro = E.erro;
    return `<section class="clima clima--espera" data-clima aria-label="Tempo na sua cidade" aria-busy="${!erro}">
      <div class="clima__corpo"><p class="clima__onde">${icon('mappin', 14)} ${esc(E.lugar?.cidade || 'Sua cidade')}</p>
      ${erro ? `<p class="clima__msg">${esc(erro.replace('mostrando a última previsão', 'sem previsão guardada ainda'))}</p><div class="clima__bts"><button class="clima__bt" data-clima-act="atualiza">${icon('refresh', 17)} Tentar de novo</button><button class="clima__bt clima__bt--sec" data-clima-act="cidade">Escolher cidade</button></div>`
        : '<p class="clima__msg">Buscando a previsão…</p><i class="clima__barra"></i>'}</div></section>`;
  }
  const { c, cen } = E, a = c.tempo.atual, dia = c.tempo.dias?.[0] || {}, onde = c.onde || {}, chuva = linhaChuva(E), al = (c.alertas || [])[0];
  const lugarTxt = onde.cidade ? `${onde.cidade}${onde.uf ? `, ${onde.uf}` : ''}` : E.lugar.cidade || 'Sua região';
  const status = E.velho ? `<span class="clima__velho">Desatualizado · ${haQuanto(c.em)}</span>` : E.erro ? `<span class="clima__velho">${esc(E.erro)}</span>` : `<span>Atualizado ${haQuanto(c.em)}</span>`;
  return `<section class="clima clima--${cen.k}${cen.noite ? ' clima--noite' : ''}${al ? ` clima--al-${al.nivel}` : ''}" data-clima data-k="${cen.k}" aria-label="Tempo agora em ${esc(lugarTxt)}">
    ${cenaClima(cen, fundoDe(E))}
    <div class="clima__topo">
      <button class="clima__onde" data-clima-act="cidade" aria-label="Trocar cidade: ${esc(lugarTxt)}">${icon(E.lugar.modo === 'gps' ? 'mappin' : 'pin', 14)} <b>${esc(lugarTxt)}</b></button>
      <button class="clima__att" data-clima-act="atualiza" aria-label="Atualizar previsão">${status}${icon('refresh', 14)}</button>
    </div>
    <div class="clima__meio" data-clima-act="detalhe" role="button" tabindex="0" aria-label="Ver previsão completa">
      <p class="clima__temp">${grau(a.t)}</p>
      <div class="clima__info"><p class="clima__cond">${esc(cen.rotulo)}</p>
        <p class="clima__mm"><span>Máx. <b>${grau(dia.max)}</b></span><span>Mín. <b>${grau(dia.min)}</b></span></p>
        ${Number.isFinite(a.sens) && Math.abs(a.sens - a.t) >= 2 ? `<p class="clima__sens">Sensação de ${grau(a.sens)}</p>` : ''}</div>
    </div>
    <div class="clima__snh${reacao(E)}" data-clima-snh>${sininho(E.v.mood, { size: 112 })}${['chuva', 'tempestade'].includes(cen.k) ? '<i class="clima__poca"></i><i class="clima__poca clima__poca--b"></i>' : ''}</div>
    <div class="clima__frente clima__frente--${frenteDe(E)}" aria-hidden="true"></div><p class="clima__bal" data-clima-bal aria-hidden="true"></p>
    <div class="clima__base">
      ${recado ? `<p class="clima__fala">${recado}</p>` : ''}${extra ? `<div class="clima__extra">${extra}</div>` : ''}
      <p class="clima__frase${E.top ? ' is-recado' : ''}">${esc(E.frase?.texto || '')}${E.top ? ` <button class="clima__x" data-clima-act="dispensa" data-fen="${esc(E.top.fen)}" data-cat="${esc(E.top.cat)}" data-chave="${esc(E.top.chave)}" aria-label="Não ajudou, esconder este recado">${icon('x', 14)}</button>` : ''}</p>
      <div class="clima__linhas"><span class="clima__chip${chuva.seco ? ' is-seco' : ' is-chuva'}">${icon(chuva.ic, 15)} ${esc(chuva.t)}</span>${(al ? [] : dicas(E).filter(([, t]) => !(E.frase?.texto || '').toLowerCase().includes(t.split(' ').pop().toLowerCase()))).map(([ic, t]) => `<span class="clima__chip">${icon(ic, 15)} ${esc(t)}</span>`).join('')}</div>
      ${al ? `<button class="clima__alerta clima__alerta--${al.nivel}" data-clima-act="alerta">${icon('alert', 17)}<span><b>${NIVEL[al.nivel] || 'Alerta'} · ${esc(al.evento)}</b><small>INMET · até ${esc(fimTxt(al.fim))}${(c.alertas || []).length > 1 ? ` · ${c.alertas.length} alertas` : ''}</small></span>${icon('right', 16)}</button>` : ''}
    </div>
  </section>`;
}
const fimTxt = (ms) => { const d = new Date(ms), hoje = new Date(); const mesmo = d.toDateString() === hoje.toDateString(); return `${mesmo ? '' : `${String(d.getDate()).padStart(2, '0')}/${String(d.getMonth() + 1).padStart(2, '0')} `}${hh(ms)}`; };

/* ---------- veste o Lembra do cartão e mantém tudo atualizado ---------- */
let timer = null, ouvindo = false;
async function vesteMascote(raiz, E) {
  const el = raiz.querySelector('[data-clima-snh] [data-snh]'); if (!el || !E?.v) return;
  const [S, R] = await Promise.all([import('../sininho.js'), import('../roupas.js')]); if (!el.isConnected) return;
  const { PECA, rostos, cachecol } = R;
  S.alive();
  let cor = null;
  // veste com o estado de agora (mão, pose e humor podem mudar a cada atitude) e acerta a física da chuva
  const vestir = (v) => {
    const oculosSol = v.ros.includes('escuros') ? PECA.ROS.escuros : null;
    const ros = v.ros.filter((n) => n !== 'escuros').map((n) => (n === 'cachecol' ? cachecol(['#E2553F', '#FFD36B']) : PECA.ROS[n])).filter(Boolean);
    S.veste(el, { clima: true, oculosSol, mood: v.mood, l: [v.l], r: [v.r], cab: v.cab ? PECA.CAB[v.cab] : null, ros: ros.length ? rostos(...ros) : null, mao: { l: v.mao.l ? PECA.MAO[v.mao.l] : null, r: v.mao.r ? PECA.MAO[v.mao.r] : null } });
    if (S.luz) S.luz(el, luzDe(E, v, cor));
  };
  const v = { ...E.v, mao: { ...E.v.mao }, ros: [...E.v.ros] };
  // com chuva, o guarda-chuva aberto começa POR CIMA da cabeça (protege de verdade)
  if (v.mao.l === 'guardachuva') v.mao.l = 'guardachuvaCobre';
  vestir(v);
  corDaCena(raiz).then((c) => { if (c && el.isConnected) { cor = c; if (S.luz) S.luz(el, luzDe(E, el._v || v, cor)); } });
  el._v = v;
  if (!matchMedia('(prefers-reduced-motion: reduce)').matches) atitudes(raiz, el, S, E, v, vestir);
}
/* física da chuva: a lona do guarda-chuva só protege onde ela está — por cima da cabeça (cobre) ou de lado (não cobre);
   fechado, a chuva bate direto na cabeça */
const LONA = { guardachuvaCobre: [990, -70, 380], guardachuva: [760, -120, 330], guardachuvaVento: [760, -120, 330] };
function luzDe(E, v, cor) {
  return { k: E.cen.k, noite: !!E.cen.noite, cor, suor: v.ros.includes('suor') || E.cen.k === 'calor', guarda: LONA[v.mao.l] || null };
}
function repinta() {
  const velho = document.querySelector('[data-clima]'); if (!velho) return;
  const E = estado(), resumo = velho.parentElement?.querySelector(':scope > summary[data-clima-resumo]');
  if (resumo) resumo.innerHTML = resumoClima(E);
  const novo = cartao({ E, recado: velho.querySelector('.clima__fala')?.innerHTML || '', extra: velho.querySelector('.clima__extra')?.innerHTML || '' }); if (!novo) { velho.remove(); return; }
  const t = document.createElement('div'); t.innerHTML = novo; const n = t.firstElementChild;
  // só troca se mudou algo (evita piscar e reiniciar o mascote à toa)
  if (velho.outerHTML.replace(/<canvas[^>]*><\/canvas>/g, '') === n.outerHTML.replace(/<canvas[^>]*><\/canvas>/g, '')) return;
  n.classList.add('is-novo'); velho.replaceWith(n); liga(n.parentElement || document);
}
/** depois de cada desenho do Hoje */
export function liga(raiz = document) {
  const card = raiz.querySelector('[data-clima]'); if (!card) return;
  const E = estado();
  if (E.modo === 'ok') vesteMascote(card, E);
  else if (E.modo === 'convite') import('../sininho.js').then((S) => { S.alive(); const el = card.querySelector('[data-snh]'); if (el && !matchMedia('(prefers-reduced-motion: reduce)').matches) S.vivo(el, { gestos: ['tchau', 'pisca', 'olhaLados'], cada: [4, 8] }); });
  transicaoFundo(card);
  const vid = card.querySelector('.clc__fundo video');
  if (vid) {
    // o vídeo só "vale" enquanto anda de verdade; se o celular não deixar tocar (economia de bateria) ou ele travar,
    // ele some e as gotas animadas da cena aparecem no lugar (antes a chuva ficava congelada na capa)
    const on = () => vid.classList.add('is-on'), off = () => vid.classList.remove('is-on');
    vid.addEventListener('playing', on); ['pause', 'stalled', 'waiting', 'emptied', 'error'].forEach((n) => vid.addEventListener(n, off));
    if (vid.readyState >= 3 && !vid.paused) on();
    vid.play().catch(off);
    let ult = -1;
    const vigia = setInterval(() => {
      if (!vid.isConnected) return clearInterval(vigia);
      if (card.classList.contains('is-parado') || document.hidden) { ult = -1; return; }
      if (vid.paused) { off(); vid.play().catch(off); ult = -1; return; }
      if (ult >= 0 && Math.abs(vid.currentTime - ult) < 0.01) off(); else if (ult >= 0) on();
      ult = vid.currentTime;
    }, 1500);
  }
  // fora da tela, a cena para (economiza bateria); volta sozinha quando aparece
  if ('IntersectionObserver' in window) { const io = new IntersectionObserver(([e]) => { if (!card.isConnected) return io.disconnect(); card.classList.toggle('is-parado', !e.isIntersecting); const v = card.querySelector('.clc__fundo video'); if (v) { if (e.isIntersecting && !document.hidden) v.play().catch(() => {}); else v.pause(); } }); io.observe(card); }
  card.onclick = (ev) => { const b = ev.target.closest('[data-clima-act]'); if (b) acao(b.dataset.climaAct, b); };
  card.onkeydown = (ev) => { if ((ev.key === 'Enter' || ev.key === ' ') && ev.target.matches('[data-clima-act="detalhe"]')) { ev.preventDefault(); acao('detalhe'); } };
  if (!ouvindo) {
    ouvindo = true;
    window.addEventListener('lembra:clima', repinta);
    document.addEventListener('visibilitychange', () => { if (!document.hidden && document.querySelector('[data-clima]')) D.atualiza().catch(() => {}); });
  }
  clearInterval(timer);
  timer = setInterval(() => { if (!document.querySelector('[data-clima]')) return clearInterval(timer); if (!document.hidden) { D.atualiza().catch(() => {}); repinta(); } }, 30 * 60e3);
  if (E.modo !== 'convite' && E.modo !== 'fora') D.atualiza().catch(() => {});
}

/* ---------- ações ---------- */
async function acao(k, b) {
  const C = await import('../components.js');
  if (k === 'depois') { D.adia(); C.toast('Tudo bem! Se quiser depois, é só ir em Ajustes do Pessoal › Tempo.'); return; }
  if (k === 'atualiza') { C.toast('Atualizando a previsão…', { ms: 1200 }); await D.atualiza({ forca: true }); return; }
  if (k === 'gps') return pedeGps(C);
  if (k === 'cidade') return escolheCidade(C);
  if (k === 'detalhe') return detalhe(C);
  if (k === 'alerta') return alertas(C);
  if (k === 'dispensa') { D.dispensa({ fen: b.dataset.fen, cat: b.dataset.cat, chave: b.dataset.chave }); C.toast('Entendido. Vou falar menos disso.'); repinta(); }
}
export async function pedeGps(C) {
  C = C || await import('../components.js');
  const st = await D.permissao();
  if (st === 'denied') {
    C.toast('A localização está bloqueada para o app. Você pode escolher a cidade.', { ms: 4200 });
    return escolheCidade(C);
  }
  const ok = st === 'granted' || await C.confirmDialog({ title: 'Usar sua localização?', text: 'O Lembra usa só a sua cidade, para mostrar o tempo e avisar de chuva antes dos compromissos. A posição é arredondada (cerca de 1 km), fica neste aparelho e não aparece para ninguém. Você pode desligar quando quiser.', ok: 'Continuar', cancel: 'Escolher cidade' });
  if (!ok) return escolheCidade(C);
  C.toast('Procurando sua cidade…', { ms: 2000 });
  try { await D.usaGps(); } catch (e) { C.toast(mensagemAmigavel(e, 'Não consegui a localização agora.'), { ms: 4200 }); if (e.code === 'negado' || e.code === 'sem-gps') escolheCidade(C); }
}
export async function escolheCidade(C) {
  C = C || await import('../components.js');
  const l = D.lugar();
  const s = C.openSheet({ className: 'clima-sheet', html: `${C.sheetHead('Sua cidade')}
    <div class="clima-busca">
      <button class="clima-busca__gps" data-gps>${icon('mappin', 18)} <span><b>Usar minha localização</b><small>Só a cidade, guardada neste aparelho</small></span></button>
      <form data-busca><label class="sr" for="clima-q">Nome da cidade</label><input id="clima-q" name="q" type="search" placeholder="Ex.: Niterói, Campinas, Recife" autocomplete="off" enterkeyhint="search" value="${l?.modo === 'manual' ? esc(l.cidade || '') : ''}"><button class="btn btn--primary" type="submit">Buscar</button></form>
      <div class="clima-busca__res" data-res aria-live="polite"></div>
      ${l && l.modo !== 'nao' ? '<button class="clima-busca__off" data-off>Não quero ver o tempo</button>' : ''}
      <p class="clima-busca__fonte">Busca de cidades: © OpenStreetMap</p>
    </div>` });
  const el = s.el, res = el.querySelector('[data-res]');
  el.querySelector('[data-gps]').onclick = () => { s.close(); pedeGps(C); };
  el.querySelector('[data-off]')?.addEventListener('click', () => { D.desliga(); s.close(); C.toast('Cartão do tempo desligado. Dá para ligar de novo em Ajustes do Pessoal.'); });
  el.querySelector('[data-busca]').onsubmit = async (ev) => {
    ev.preventDefault();
    const q = ev.target.q.value.trim(); if (q.length < 3) { res.innerHTML = '<p class="clima-busca__nada">Digite pelo menos 3 letras.</p>'; return; }
    res.innerHTML = '<p class="clima-busca__nada">Procurando…</p>';
    try {
      const L = await D.buscaCidade(q);
      res.innerHTML = L.length ? L.map((x, i) => `<button class="clima-busca__op" data-i="${i}">${icon('pin', 16)} <b>${esc(x.cidade)}</b><small>${esc(x.estado || x.uf)}</small></button>`).join('') : '<p class="clima-busca__nada">Não achei essa cidade no Brasil. Confere o nome?</p>';
      res.querySelectorAll('[data-i]').forEach((b) => (b.onclick = async () => { const x = L[+b.dataset.i]; s.close(); C.toast(`Tempo de ${x.cidade} ✓`); await D.usaCidade(x); }));
    } catch (e) { res.innerHTML = `<p class="clima-busca__nada">${e.code === 'sem-rede' ? 'Sem internet agora.' : 'A busca não respondeu. Tenta de novo.'}</p>`; }
  };
}
function detalhe(C) {
  const E = estado(); if (E.modo !== 'ok') return;
  const { c } = E, a = c.tempo.atual, l = E.lugar;
  const horas = (c.tempo.horas || []).filter((h) => h.ms >= Date.now() - 30 * 60e3).slice(0, 12);
  const DS = ['Dom', 'Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb'];
  const dias = (c.tempo.dias || []).slice(0, 6);
  const item = (lbl, val) => (val ? `<div><small>${lbl}</small><b>${val}</b></div>` : '');
  C.openSheet({ className: 'clima-sheet', html: `${C.sheetHead(c.onde?.cidade || l.cidade || 'Previsão')}
    <div class="clima-det">
      <div class="clima-det__grade">
        ${item('Sensação', grau(a.sens))}${item('Umidade', Number.isFinite(a.umid) ? `${Math.round(a.umid)}%` : '')}${item('Vento', Number.isFinite(a.vento) ? `${a.vento} km/h` : '')}
        ${item('Rajadas', Number.isFinite(a.rajada) ? `${a.rajada} km/h` : '')}${item('Índice UV', Number.isFinite(a.uv) ? `${Math.round(a.uv)} · ${uvNivel(a.uv)}` : '')}${item('Nuvens', Number.isFinite(a.nuvem) ? `${Math.round(a.nuvem)}%` : '')}
      </div>
      <h3>Próximas horas</h3>
      <div class="clima-det__horas">${horas.map((h) => { const k = tipoDoSimbolo(h.simbolo).k; return `<div><small>${hh(h.ms)}</small>${iconeTempo(k, ehNoite(h.ms, l.lat, l.lon))}<b>${grau(h.t)}</b><small class="${h.mm > 0 ? 'is-chuva' : ''}">${h.mm > 0 ? `${String(h.mm).replace('.', ',')} mm` : Number.isFinite(h.prob) ? `${h.prob}%` : '&nbsp;'}</small></div>`; }).join('')}</div>
      <h3>Próximos dias</h3>
      <div class="clima-det__dias">${dias.map((d, i) => `<div><span>${i === 0 ? 'Hoje' : i === 1 ? 'Amanhã' : DS[new Date(`${d.dia}T12:00`).getDay()]}</span>${iconeTempo(tipoDoSimbolo(d.simbolo).k)}<small class="${d.mm > 0.2 ? 'is-chuva' : ''}">${d.mm > 0.2 ? `${String(Math.round(d.mm * 10) / 10).replace('.', ',')} mm` : ''}</small><b>${grau(d.max)}</b><i>${grau(d.min)}</i></div>`).join('')}</div>
      <p class="clima-det__nota">Previsão em blocos: depois de ~2 dias, o detalhe é por período e pode mudar. ${c.alertasOk === false ? 'Os alertas oficiais do INMET não responderam nesta atualização.' : (c.alertas || []).length ? '' : 'Sem alerta oficial do INMET para a sua cidade agora.'}</p>
      <p class="clima-det__fonte">Previsão: MET Norway (CC BY 4.0) · Cidade: © OpenStreetMap · Alertas: INMET · Atualizado ${haQuanto(c.em)}</p>
      <button class="btn btn--soft btn--block" data-cidade>${icon('pin', 17)} Trocar cidade</button>
    </div>`, onMount: (s) => { s.el.querySelector('[data-cidade]').onclick = () => { s.close(); escolheCidade(C); }; } });
}
function alertas(C) {
  const c = D.dados(); const L = (c?.alertas || []).slice().sort((a, b) => a.inicio - b.inicio); if (!L.length) return;
  // dia em palavras: "hoje 6h", "amanhã 21h", "09/12 20h59"
  const dia = (ms) => { const d = new Date(ms), h = new Date(); h.setHours(0, 0, 0, 0); const n = Math.round((new Date(d).setHours(0, 0, 0, 0) - h) / 864e5);
    return `${n === 0 ? 'hoje' : n === 1 ? 'amanhã' : `${String(d.getDate()).padStart(2, '0')}/${String(d.getMonth() + 1).padStart(2, '0')}`} ${hh(ms)}`; };
  const periodo = (x) => `${dia(x.inicio)} → ${dia(x.fim)}`;
  // o INMET repete o mesmo alerta para cada dia: junta pelo tipo (nível + evento), com os períodos em linha
  const G = []; L.forEach((x) => { const k = `${x.nivel}|${x.evento}`; let g = G.find((y) => y.k === k); if (!g) G.push(g = { k, nivel: x.nivel, evento: x.evento, area: x.area, itens: [], riscos: [], link: x.link }); g.itens.push(x); (x.riscos || []).forEach((r) => !g.riscos.includes(r) && g.riscos.push(r)); });
  const resumo = (g) => { const r = (g.riscos[0] || '').split(/\.\s/)[0].replace(/\.$/, ''); return r.length > 140 ? `${r.slice(0, 137)}…` : r; };
  const fazer = []; L.forEach((x) => (x.instrucoes || []).forEach((t) => { const u = t.replace(/^\s*Em caso de rajadas de vento:\s*\(?/i, '').replace(/\)\s*$/, '').replace(/^./, (m) => m.toUpperCase()); if (u && !fazer.includes(u)) fazer.push(u); }));
  const pior = ['vermelho', 'laranja', 'amarelo'].find((n) => L.some((x) => x.nivel === n)) || 'amarelo';
  C.openSheet({ className: 'clima-sheet', html: `${C.sheetHead('Alertas oficiais')}
    <div class="clima-al">
      <p class="clima-al__topo">${L.length === 1 ? '1 alerta' : `${L.length} alertas`} do INMET para ${esc(L[0].area || 'a sua cidade')}, até ${dia(L[L.length - 1].fim)}.</p>
      ${G.map((g) => `<article class="clima-al__i clima-al__i--${g.nivel}">
        <p class="clima-al__nv">${icon('alert', 16)} ${NIVEL[g.nivel] || 'Alerta'}</p>
        <h3>${esc(g.evento)}</h3>
        ${resumo(g) ? `<p class="clima-al__r">${esc(resumo(g))}</p>` : ''}
        <div class="clima-al__per">${g.itens.map((x) => `<span>${esc(periodo(x))}</span>`).join('')}</div>
        ${g.riscos.length ? `<details class="clima-al__mais"><summary>Ver riscos completos</summary><ul>${g.riscos.map((r) => `<li>${esc(r)}</li>`).join('')}</ul></details>` : ''}
      </article>`).join('')}
      ${fazer.length ? `<section class="clima-al__faz clima-al__i--${pior}"><h4>O que fazer</h4><ul>${fazer.map((r) => `<li>${esc(r)}</li>`).join('')}</ul></section>` : ''}
      <p class="clima-al__e">Fonte: INMET (alerta oficial)${/^https:\/\//.test(L[0].link || '') ? ` · <a href="${esc(L[0].link)}" target="_blank" rel="noopener">ver no site</a>` : ''}<br>Em emergência: 199 (Defesa Civil) ou 193 (Bombeiros).</p>
    </div>` });
}

/** a reação do mascote ao tempo de agora: vento empurra, chuva encharca, sol avermelha */
function reacao(E) {
  const a = E.c?.tempo?.atual || {}, k = E.cen?.k || '';
  if ((a.rajada ?? 0) >= 50 || (a.vento ?? 0) >= 35) return ' clima__snh--vento';
  if (['chuva', 'pancadas', 'tempestade'].includes(k)) return ' clima__snh--chuva';
  if (!E.cen?.noite && ['sol', 'calor', 'parcial'].includes(k)) return ' clima__snh--sol';
  return '';
}

/** a cor da luz do cenário atrás do mascote (média do lado direito da imagem, clareada): vira o reflexo na pele */
function corDaCena(raiz) {
  const img = raiz.querySelector('.clc--img img'); if (!img) return Promise.resolve(null);
  const le = () => { try { const cv = document.createElement('canvas'); cv.width = cv.height = 8; const c = cv.getContext('2d', { willReadFrequently: true });
    c.drawImage(img, img.naturalWidth * 0.55, 0, img.naturalWidth * 0.45, img.naturalHeight * 0.8, 0, 0, 8, 8);
    const d = c.getImageData(0, 0, 8, 8).data; let r = 0, g = 0, b = 0, n = 0, br = 0;
    for (let i = 0; i < d.length; i += 4) { const l = d[i] + d[i + 1] + d[i + 2]; const w = 1 + l / 120; r += d[i] * w; g += d[i + 1] * w; b += d[i + 2] * w; n += w; br = Math.max(br, l); }
    const m = Math.max(r, g, b) / n || 1, k = 235 / m; return [r / n * k, g / n * k, b / n * k].map((x) => Math.round(Math.min(255, x))); } catch { return null; } };
  return img.complete && img.naturalWidth ? Promise.resolve(le()) : new Promise((ok) => { img.addEventListener('load', () => ok(le()), { once: true }); img.addEventListener('error', () => ok(null), { once: true }); });
}

function frenteDe(E) {
  const k = E.cen?.k || '', a = E.c?.tempo?.atual || {};
  if (['chuva', 'pancadas', 'tempestade'].includes(k)) return k === 'tempestade' ? 'temp' : 'chuva';
  if (k === 'neve') return 'neve';
  if (k === 'neblina') return 'nevoa';
  if ((a.rajada ?? 0) >= 50 || (a.vento ?? 0) >= 35) return 'vento';
  return 'ar';
}
/* ATITUDES: o Lembra vive dentro da cena — uma sequência de reações ao tempo que vai se alternando
   (humor + gesto + movimento do corpo + uma fala curta), sem repetir a mesma em seguida. */
/* histórias com lógica (em ordem): o que uma pessoa de verdade faz naquele tempo */
const CHUVA_GC = Object.assign([
  { mood: 'bravo', l: 'cima', mao: { l: 'guardachuvaCobre' }, fala: 'Logo hoje?!', dura: 5 },
  { mood: 'desconfiado', l: 'cima', mao: { l: 'guardachuvaCobre' }, olha: 'ceu', fala: 'Vai parar quando?', dura: 4 },
  { mood: 'duvida', l: 'baixo', mao: { l: 'guardachuvaF' }, olha: 'ceu', fala: 'Será que parou?', dura: 3.4 },
  { mood: 'bravo', l: 'baixo', mao: { l: 'guardachuvaF' }, corpo: 'sacode', fala: 'Ai, molhou minha cabeça!', dura: 2.6 },
  { mood: 'nervoso', l: 'cima', mao: { l: 'guardachuvaCobre' }, fala: 'Abre, abre!', dura: 5 },
  { mood: 'triste', l: 'cima', mao: { l: 'guardachuvaCobre' }, corpo: 'bate-pe', fala: 'Molhou meu pé…', dura: 4.5 },
], { ordem: true });
const TEMPORAL = Object.assign([
  { mood: 'medo', l: 'cima', mao: { l: 'guardachuvaCobre' }, corpo: 'treme', fala: 'Que trovão!', dura: 4 },
  { mood: 'surpreso', l: 'cima', mao: { l: 'guardachuvaVento' }, corpo: 'cambaleia', fala: 'Segura o guarda-chuva!', dura: 4 },
  { mood: 'nervoso', l: 'cima', mao: { l: 'guardachuvaCobre' }, olha: 'ceu', fala: 'Melhor ficar em casa', dura: 4.5 },
], { ordem: true });
const CALOR = Object.assign([
  { mood: 'cansado', l: 'baixo', r: 'baixo', mao: { l: '', r: '' }, corpo: 'derrete', olha: 'ceu', fala: 'Que sol, socorro…', dura: 4.5 },
  { mood: 'feliz', r: 'cima', mao: { r: 'garrafa' }, fala: 'Uma aguinha…', dura: 3 },
  { mood: 'calmo', r: 'cima', mao: { r: 'garrafa' }, gesto: 'sim', fala: 'Ahh, bem melhor!', dura: 3.6 },
  { mood: 'confiante', r: 'cima', mao: { r: 'protetor' }, fala: 'Protetor, pra não queimar', dura: 3.4 },
  { mood: 'feliz', r: 'cima', l: 'cima', mao: { r: 'protetor' }, corpo: 'esfrega', fala: 'Passando no corpo todo', dura: 3.6 },
  { mood: 'cansado', l: 'cima', r: 'baixo', mao: { l: 'leque', r: '' }, corpo: 'abana', fala: 'Abanando aqui…', dura: 4.5 },
], { ordem: true });
const ATITUDES = {
  vento: [
    { mood: 'surpreso', corpo: 'cambaleia', fala: 'Eita, que ventania!' },
    { mood: 'nervoso', corpo: 'segura', fala: 'Segura, Lembra…' },
    { mood: 'esforco', corpo: 'contra', fala: 'Não vou voar, não!' },
    { mood: 'tonto', corpo: 'cambaleia', fala: 'Quase levou eu junto' },
    { mood: 'bravo', gesto: 'nao', fala: 'Meu cabelo… ah, não tenho' },
  ],
  chuva: [
    { mood: 'bravo', corpo: 'sacode', fala: 'Logo hoje?!' },
    { mood: 'triste', fala: 'Tô ensopado…' },
    { mood: 'nervoso', gesto: 'olhaLados', fala: 'Cadê um toldo?' },
    { mood: 'bravo', gesto: 'nao', corpo: 'bate-pe', fala: 'Molhou meu pé!' },
    { mood: 'desconfiado', gesto: 'pensa', fala: 'Vai parar quando?' },
  ],
  tempestade: [
    { mood: 'medo', corpo: 'treme', fala: 'Que trovão!' },
    { mood: 'surpreso', gesto: 'susto', corpo: 'pulinho', fala: 'Ai!' },
    { mood: 'nervoso', corpo: 'segura', fala: 'Melhor ficar em casa' },
    { mood: 'bravo', corpo: 'sacode', fala: 'Tô encharcado!' },
  ],
  calor: [
    { mood: 'cansado', corpo: 'derrete', fala: 'Tô derretendo…' },
    { mood: 'bravo', gesto: 'nao', fala: 'Sol, dá um tempo!' },
    { mood: 'cansado', corpo: 'abana', fala: 'Que calor, socorro' },
    { mood: 'sonolento', gesto: 'boceja', fala: 'Cadê a sombra?' },
    { mood: 'nervoso', corpo: 'abana', fala: 'Bebe água, hein!' },
  ],
  sol: [
    { mood: 'descolado', gesto: 'sim', fala: 'Dia lindo!' },
    { mood: 'feliz', gesto: 'riso', corpo: 'pulinho' },
    { mood: 'cansado', corpo: 'abana', fala: 'Tá esquentando…' },
    { mood: 'confiante', gesto: 'pisca', fala: 'Protetor, viu?' },
  ],
  frio: [
    { mood: 'nervoso', corpo: 'treme', fala: 'Brrr!' },
    { mood: 'triste', corpo: 'encolhe', fala: 'Cadê meu cobertor?' },
    { mood: 'calmo', gesto: 'balanca', corpo: 'treme', fala: 'Que friaca' },
  ],
  neve: [
    { mood: 'surpreso', gesto: 'olhaLados', fala: 'Neve?! Sério?' },
    { mood: 'feliz', corpo: 'pulinho', fala: 'Que lindo!' },
    { mood: 'nervoso', corpo: 'treme', fala: 'Mas que frio…' },
  ],
  neblina: [
    { mood: 'desconfiado', gesto: 'olhaLados', fala: 'Não vejo nada…' },
    { mood: 'duvida', gesto: 'pensa', fala: 'Cadê o caminho?' },
  ],
  nublado: [
    { mood: 'calmo', gesto: 'olhaLados', fala: 'Vai chover?' },
    { mood: 'duvida', gesto: 'pensa' },
    { mood: 'feliz', gesto: 'pisca', fala: 'Fresquinho' },
  ],
  noite: [
    { mood: 'sonolento', gesto: 'boceja', fala: 'Hora de descansar' },
    { mood: 'calmo', gesto: 'olhaLados', fala: 'Que noite bonita' },
    { mood: 'sono', corpo: 'cochila' },
  ],
};
function atitudesDe(E, base) {
  const k = E.cen?.k || '', a = E.c?.tempo?.atual || {};
  if (['chuva', 'pancadas', 'tempestade'].includes(k) && base?.mao?.l?.startsWith('guardachuva')) return k === 'tempestade' ? TEMPORAL : CHUVA_GC;
  if ((k === 'calor' || (k === 'sol' && !E.cen?.noite && (a.sens ?? a.t) >= 30))) return CALOR;
  if ((a.rajada ?? 0) >= 50 || (a.vento ?? 0) >= 35) return ATITUDES.vento;
  if (k === 'pancadas') return ATITUDES.chuva;
  if (ATITUDES[k] && !(E.cen?.noite && ['sol', 'parcial', 'nublado'].includes(k))) return ATITUDES[k];
  if (E.cen?.noite) return ATITUDES.noite;
  return k === 'parcial' ? ATITUDES.sol : ATITUDES.nublado;
}
function atitudes(raiz, el, S, E, base, vestir) {
  const L = atitudesDe(E, base), box = raiz.querySelector('[data-clima-snh]'), bal = raiz.querySelector('[data-clima-bal]'); if (!L || !box) return;
  const ordem = !!L.ordem; let ult = -1, n = 0;
  const passo = () => {
    if (!el.isConnected) return;
    if (!raiz.classList.contains('is-parado') && !document.hidden) {
      let i; if (ordem) i = (ult + 1) % L.length; else { do i = Math.floor(Math.random() * L.length); while (L.length > 1 && i === ult); } ult = i;
      const at = L[i];
      // objeto na mão e pose mudam de verdade (abre/fecha guarda-chuva, pega garrafa, passa protetor)
      if (at.mao || at.l || at.r || at.ros) {
        const v = { ...base, mood: at.mood || base.mood, l: at.l || base.l, r: at.r || base.r, mao: { ...base.mao, ...(at.mao || {}) }, ros: at.ros || base.ros };
        el._v = v; vestir(v);
      } else if (at.mood) S.setMood(el, at.mood);
      if (at.gesto) setTimeout(() => S.act(el, at.gesto), 500);
      if (at.olha === 'ceu') { const r = el.getBoundingClientRect(); S.lookAt(el, r.left + r.width * 0.4, r.top - 400, 2.6); }
      box.dataset.corpo = at.corpo || '';
      if (bal && at.fala && (ordem || n++ % 2 === 0)) { bal.textContent = at.fala; bal.classList.remove('is-on'); void bal.offsetWidth; bal.classList.add('is-on'); }
    }
    setTimeout(passo, (L[ult]?.dura || 4.6) * 1000 + Math.random() * 1500);
  };
  setTimeout(passo, 1200);
}

/* TROCA DE CENÁRIO SEM PISCAR: quando o tempo muda de faixa, o cenário antigo fica por cima e se dissolve
   devagar no novo (1,8 s), em vez de trocar de uma vez. Vale para a atualização e para o redesenho do Hoje. */
let fundoVisto = '';
function transicaoFundo(card) {
  const novo = card.querySelector('.clc__fundo'), arq = novo?.dataset.fundo || '';
  if (!arq) return;
  if (fundoVisto && fundoVisto !== arq && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
    const t = document.createElement('div'); t.innerHTML = fundoHtml(fundoVisto); const velho = t.firstElementChild;
    velho.classList.add('clc__fundo--sai'); novo.after(velho);
    velho.querySelector('video')?.play?.().catch(() => {});
    requestAnimationFrame(() => requestAnimationFrame(() => velho.classList.add('is-indo')));
    setTimeout(() => velho.remove(), 2200);
  }
  fundoVisto = arq;
}

/* ---------- computador: clima compacto no canto (coluna da direita) ----------
   No celular nada muda: a coluna da direita só existe em tela larga. */
export function mini(E = estado()) {
  if (E.modo !== 'ok') return E.modo === 'convite' ? `<button class="clmini clmini--convite" data-clmini="gps"><span class="clmini__snh" aria-hidden="true">${sininho('acena', { size: 64 })}</span><span><b>Ver o tempo aqui</b><small>Toque para mostrar o clima da sua cidade</small></span></button>` : '';
  const a = E.c.tempo.atual, d0 = E.c.tempo.dias?.[0] || {}, k = E.cen.k;
  let fundo = ''; try { fundo = fundoDe(E); } catch { /* sem cenário: usa as cores */ }
  const chove = ['chuva', 'pancadas', 'tempestade'].includes(k);
  const noite = /noite/.test(fundo || '') || !!E.cen.noite;
  return `<button class="clmini clima--${esc(k)}${noite ? ' is-noite' : ''}" data-clmini="detalhe" aria-label="Clima agora: ${esc(grau(a.t))}, ${esc(E.cen.rotulo)}. Ver previsão completa">
    ${fundo ? `<img class="clmini__bg" src="media/clima/${esc(fundo)}.webp" alt="" decoding="async">` : ''}
    ${chove ? `<i class="clmini__chuva${k === 'tempestade' ? ' is-forte' : ''}" aria-hidden="true"></i>` : ''}
    <span class="clmini__txt"><small class="clmini__onde">${icon('mappin', 12)} ${esc(E.lugar?.cidade || 'Sua cidade')}</small>
      <b class="clmini__t">${grau(a.t)}</b><span class="clmini__c">${esc(E.cen.rotulo)}</span>
      <small class="clmini__mm">${Number.isFinite(d0.max) ? `Máx ${grau(d0.max)} · Mín ${grau(d0.min)}` : ''}${Number.isFinite(a.prob) && a.prob > 0 ? ` · chuva ${a.prob}%` : ''}</small></span>
    <span class="clmini__snh" aria-hidden="true">${sininho(E.v?.mood || 'feliz', { size: 92 })}</span>
    ${E.frase?.texto ? `<span class="clmini__frase">${esc(E.frase.texto)}</span>` : ''}
  </button>`;
}
/** liga o clique do clima compacto (abre a previsão completa ou pede a localização) */
export function ligaMini(el) {
  if (!el || el.dataset.ok) return; el.dataset.ok = '1';
  el.addEventListener('click', (ev) => { const b = ev.target.closest('[data-clmini]'); if (b) acao(b.dataset.clmini === 'gps' ? 'gps' : 'detalhe', b); });
  if (estado().modo !== 'convite' && estado().modo !== 'fora') D.atualiza().catch(() => {});
  if (!matchMedia('(prefers-reduced-motion: reduce)').matches) import('../sininho.js').then((S) => { S.alive(); const m = el.querySelector('.clmini__snh [data-snh]'); if (m) S.vivo(m, { gestos: ['tchau', 'pisca', 'olhaLados'], cada: [5, 9] }); }).catch(() => {});
}
