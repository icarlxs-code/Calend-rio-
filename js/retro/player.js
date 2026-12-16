/* Retrospectiva animada — player no app. O MESMO motor do vídeo exportado (js/retro/motor.js) desenha cada quadro
   numa tela cheia; o som é o mesmo plano sintetizado no aparelho. Tudo local: nada sai do celular para montar.
   Controles: tocar à direita/esquerda (avança/volta cena), segurar (pausa), pausar, som, rever, ir ao resumo,
   compartilhar a cena (imagem) e exportar o resumo. Com "reduzir movimento": cada cena vira um quadro parado. */
import { montaDados, filtraPublico } from './dados.js';
import { planeja, W, H } from './plano.js';
import { desenha, cenaEm, instanteParado } from './motor.js';
import { renderizaSom, masterizaSimples } from './som.js';

const POSES = ['acena', 'joia', 'festa', 'voa', 'feliz'];
const F = (peso, px) => `${peso >= 850 ? 900 : peso >= 750 ? 800 : peso >= 650 ? 700 : peso >= 550 ? 600 : 400} ${px}px Nunito, system-ui, sans-serif`;
const reduz = () => { try { return matchMedia('(prefers-reduced-motion: reduce)').matches; } catch { return false; } };
const imagem = (src) => new Promise((ok) => { const i = new Image(); i.onload = () => ok(i); i.onerror = () => ok(null); i.src = src; });

/** entrada de montaDados a partir do que já existe no aparelho (livro-razão + agenda + nível) */
export async function entradaLocal(ano, { store, personal = [], game = null, retro }) {
  const ledger = retro.le(ano), me = store.me;
  const meu = (e) => (e.assignees || []).includes(me) || e.createdBy === me;
  const compromissos = (store.state.events || []).filter((e) => e && typeof e.date === 'string' && e.date.startsWith(`${ano}-`) && meu(e) && e.status !== 'cancelado').length
    + personal.filter((it) => it && (!it.kind || it.kind === 'event') && typeof it.date === 'string' && it.date.startsWith(`${ano}-`)).length;
  let nivel = null;
  if (game) { try { const li = game.levelInfo(); if (li && li.level >= 1) nivel = { ini: null, fim: li.level, xp: li.xp }; } catch { /* sem nível */ } }
  const nome = (store.profile && (store.profile.apelido || store.profile.name)) || (store.user && store.user.displayName) || '';
  return { ano, nome: String(nome).split(' ')[0], ledger, compromissos, nivel };
}

/** abre o player em tela cheia. entrada = dados para montaDados (já calculados no aparelho) */
export async function abrePlayer(entrada, { aoFechar } = {}) {
  const d = montaDados(entrada), p = planeja(d), parado = reduz();
  const w = document.createElement('div'); w.className = 'rtv'; w.setAttribute('role', 'dialog'); w.setAttribute('aria-modal', 'true'); w.setAttribute('aria-label', `Retrospectiva ${d.ano}`); w.tabIndex = -1;
  w.innerHTML = `<div class="rtv__bars">${p.cenas.map(() => '<i><b></b></i>').join('')}</div>
    <canvas class="rtv__cv" role="img"></canvas>
    <button class="rtv__z rtv__z--l" data-l aria-label="Cena anterior"></button><button class="rtv__z rtv__z--r" data-r aria-label="Próxima cena"></button>
    <div class="rtv__topo"><button data-som aria-pressed="false" aria-label="Ligar som">Som</button><button data-pausa aria-label="Pausar">Pausar</button><button data-x aria-label="Fechar">Fechar</button></div>
    <div class="rtv__pe"><button data-rever>Rever</button><button data-resumo>Ir ao resumo</button><button data-comp>Compartilhar</button></div>
    <p class="rtv__sr" aria-live="polite"></p>`;
  document.body.appendChild(w);
  const q = (s) => w.querySelector(s), cv = q('canvas'), ctx = cv.getContext('2d'), sr = q('.rtv__sr');
  const A = { F, img: {} };
  try { await Promise.all([document.fonts && document.fonts.load('900 40px Nunito'), document.fonts && document.fonts.load('800 40px Nunito')]); } catch { /* fonte do sistema */ }
  await Promise.all(POSES.map(async (n) => { A.img[n] = await imagem(`assets/mascot/3d/${n}.webp`); }));

  // tamanho: a arte é 9:16; cabe inteira na tela, nítida na densidade do aparelho
  const ajusta = () => { const dpr = Math.min(2, window.devicePixelRatio || 1), vw = innerWidth, vh = innerHeight, e = Math.min(vw / W, vh / H); cv.style.width = `${W * e}px`; cv.style.height = `${H * e}px`; cv.width = Math.round(W * e * dpr); cv.height = Math.round(H * e * dpr); cv._e = e * dpr; };
  ajusta(); addEventListener('resize', ajusta);

  let t = 0, rodando = !parado, ultimo = 0, raf = 0, somLigado = false, ac = null, fonte = null, buf = null, iCena = -1;
  const pinta = () => { ctx.setTransform(cv._e, 0, 0, cv._e, 0, 0); desenha(ctx, t, p, d, A); const i = cenaEm(p, t); if (i !== iCena) { iCena = i; sr.textContent = descricao(p.cenas[i].id, d); cv.setAttribute('aria-label', sr.textContent); } w.querySelectorAll('.rtv__bars i').forEach((b, k) => { const c = p.cenas[k]; b.firstChild.style.width = `${Math.round(100 * Math.min(1, Math.max(0, (t - c.ini) / (c.dur - 0.6))))}%`; }); };
  const somDe = async () => { if (buf) return buf; ac = ac || new (window.AudioContext || window.webkitAudioContext)({ sampleRate: 32000 }); const s = masterizaSimples(renderizaSom(p, ac.sampleRate, { trilha: 0.7 })); buf = ac.createBuffer(2, s.L.length, ac.sampleRate); buf.copyToChannel(s.L, 0); buf.copyToChannel(s.R, 1); return buf; };
  const paraSom = () => { try { fonte && fonte.stop(); } catch { /* ok */ } fonte = null; };
  const tocaSom = async () => { if (!somLigado || !rodando || parado) return; paraSom(); const b = await somDe(); if (ac.state === 'suspended') await ac.resume(); fonte = ac.createBufferSource(); fonte.buffer = b; fonte.connect(ac.destination); fonte.start(0, t); };
  const quadro = (agora) => { if (!rodando) return; t += Math.min(0.05, (agora - ultimo) / 1000); ultimo = agora; if (t >= p.dur) { t = p.dur - 0.001; rodando = false; pinta(); q('[data-pausa]').textContent = 'Continuar'; return; } pinta(); raf = requestAnimationFrame(quadro); };
  const roda = () => { if (parado) { pinta(); return; } rodando = true; ultimo = performance.now(); cancelAnimationFrame(raf); raf = requestAnimationFrame(quadro); q('[data-pausa]').textContent = 'Pausar'; tocaSom(); };
  const pausa = () => { rodando = false; cancelAnimationFrame(raf); paraSom(); q('[data-pausa]').textContent = 'Continuar'; pinta(); };
  const vaiCena = (i) => { i = Math.max(0, Math.min(p.cenas.length - 1, i)); const c = p.cenas[i]; t = parado ? c.ini + instanteParado(c) : c.ini + 0.001; if (parado || !rodando) pinta(); else roda(); };
  const fecha = () => { pausa(); removeEventListener('resize', ajusta); document.removeEventListener('keydown', tecla, true); try { ac && ac.close(); } catch { /* ok */ } w.remove(); aoFechar && aoFechar(); };
  const tecla = (ev) => { if (ev.key === 'Escape') fecha(); else if (ev.key === 'ArrowRight') vaiCena(cenaEm(p, t) + 1); else if (ev.key === 'ArrowLeft') vaiCena(cenaEm(p, t) - 1); else if (ev.key === ' ') { ev.preventDefault(); rodando ? pausa() : roda(); } };
  document.addEventListener('keydown', tecla, true);

  q('[data-r]').onclick = () => vaiCena(cenaEm(p, t) + 1);
  q('[data-l]').onclick = () => vaiCena(cenaEm(p, t) - (t - p.cenas[cenaEm(p, t)].ini < 1 ? 1 : 0));
  q('[data-pausa]').onclick = () => (rodando ? pausa() : roda());
  q('[data-x]').onclick = fecha;
  q('[data-rever]').onclick = () => { t = 0; parado ? vaiCena(0) : roda(); };
  q('[data-resumo]').onclick = () => vaiCena(p.cenas.findIndex((c) => c.id === 'resumo') >= 0 ? p.cenas.findIndex((c) => c.id === 'resumo') : p.cenas.length - 1);
  q('[data-som]').onclick = async (e) => { somLigado = !somLigado; e.currentTarget.setAttribute('aria-pressed', String(somLigado)); e.currentTarget.textContent = somLigado ? 'Sem som' : 'Som'; e.currentTarget.setAttribute('aria-label', somLigado ? 'Desligar som' : 'Ligar som'); if (somLigado) tocaSom(); else paraSom(); };
  q('[data-comp]').onclick = () => { pausa(); escolheCompartilhar(d, p, A, p.cenas[cenaEm(p, t)]); };
  // segurar pausa (como nos stories); soltar continua
  let seg = 0; w.addEventListener('pointerdown', (e) => { if (e.target.closest('button:not(.rtv__z)')) return; seg = setTimeout(() => { seg = -1; pausa(); }, 260); });
  w.addEventListener('pointerup', () => { if (seg === -1) roda(); else clearTimeout(seg); seg = 0; });

  w.focus({ preventScroll: true });
  if (parado) vaiCena(0); else roda();
  return { fecha, plano: p, dados: d };
}

/** texto para leitores de tela: o que a cena mostra, em uma frase */
export function descricao(id, d) {
  const f = (n) => Number(n).toLocaleString('pt-BR');
  switch (id) {
    case 'abertura': return `${d.nome ? `${d.nome}, ` : ''}esse foi o seu ano: ${d.ano}.`;
    case 'organizacao': return `Você organizou ${f(d.compromissos)} compromissos na agenda.`;
    case 'conquistas': return `Você concluiu ${f(d.concluidas)} tarefas${d.taxa !== null ? `, ${d.taxa}% no horário` : ''}.`;
    case 'consistencia': return `Sua maior sequência: ${f(d.ofensiva)} dias seguidos.`;
    case 'mes': return `Seu mês mais produtivo foi ${['janeiro', 'fevereiro', 'março', 'abril', 'maio', 'junho', 'julho', 'agosto', 'setembro', 'outubro', 'novembro', 'dezembro'][d.mesTop]}.`;
    case 'prioridades': return `Suas prioridades: ${d.categorias.slice(0, 3).map((c) => c.nome).join(', ')}.`;
    case 'evolucao': return `Você chegou ao nível ${d.nivel.fim}.`;
    case 'habitos': return `${f(d.habitos.dias)} dias com hábitos cumpridos.`;
    case 'momentos': return `${f(d.momentos.aniversarios || d.momentos.especiais)} datas importantes lembradas.`;
    case 'perfil': return `Seu jeito de se organizar: ${d.perfil.nome}. ${d.perfil.motivo}`;
    case 'comunidade': return `Você está entre os ${d.comunidade.percentil}% que mais ${d.comunidade.metrica}.`;
    case 'resumo': return `Resumo do seu ${d.ano} no Lembra.`;
    default: return 'Cada lembrete, uma história. Cada conquista, uma evolução.';
  }
}

/* ---------- compartilhar: a pessoa escolhe o que aparece; dados sensíveis desligados por padrão ---------- */
const ITENS = [['nome', 'Meu nome'], ['compromissos', 'Compromissos'], ['concluidas', 'Tarefas concluídas'], ['ofensiva', 'Dias seguidos'], ['nivel', 'Nível'], ['meses', 'Mês mais forte'], ['perfil', 'Perfil'], ['categorias', 'Categorias'], ['sensiveis', 'Saúde, remédios e contas']];
function escolheCompartilhar(d, p, A, cena) {
  const w = document.createElement('div'); w.className = 'rtv__sheet'; w.setAttribute('role', 'dialog'); w.setAttribute('aria-label', 'O que aparece');
  w.innerHTML = `<h3>O que aparece na imagem?</h3>${ITENS.map(([k, r]) => `<label><input type="checkbox" data-k="${k}" ${k === 'sensiveis' ? '' : 'checked'}> ${r}</label>`).join('')}
    <div class="rtv__sheet-b"><button data-n>Cancelar</button><button data-cena>Esta cena</button><button data-res>Resumo</button></div>`;
  document.body.appendChild(w);
  const escolha = () => Object.fromEntries([...w.querySelectorAll('[data-k]')].map((i) => [i.dataset.k, i.checked]));
  const gera = async (c) => {
    const pub = filtraPublico(d, escolha()), pp = planeja(pub), alvo = pp.cenas.find((x) => x.id === c.id) || pp.cenas.find((x) => x.id === 'resumo') || pp.cenas[0];
    const tela = document.createElement('canvas'); tela.width = W; tela.height = H; desenha(tela.getContext('2d'), alvo.ini + instanteParado(alvo), pp, pub, A);
    const blob = await new Promise((ok) => tela.toBlob(ok, 'image/png')), file = new File([blob], `lembra-${pub.ano}-${alvo.id}.png`, { type: 'image/png' });
    try { if (navigator.canShare && navigator.canShare({ files: [file] })) { await navigator.share({ files: [file] }); w.remove(); return; } } catch (e) { if (e && e.name === 'AbortError') return; }
    const a = document.createElement('a'); a.href = URL.createObjectURL(file); a.download = file.name; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 4000); w.remove();
  };
  w.querySelector('[data-n]').onclick = () => w.remove();
  w.querySelector('[data-cena]').onclick = () => gera(cena);
  w.querySelector('[data-res]').onclick = () => gera({ id: 'resumo' });
}
