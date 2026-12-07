/* Meus hábitos: contas puras (sem DOM), testadas em test/meus-habitos-calc.test.js.
   Um hábito: { nome, freq: 'diaria' | 'semanal' | 'dias', dias: [0..6] (0 = domingo; só em 'dias'),
   vezes: N por semana (só em 'semanal'), meta: N por dia (ex.: 8 copos; padrão 1), hora: 'HH:MM' (lembrete, opcional),
   desde: 'AAAA-MM-DD', pausado, feitos: { 'AAAA-MM-DD': quantas vezes } }.
   Os avisos nunca dizem o nome do hábito na tela bloqueada. */
const soma = (k, n) => { const d = new Date(`${k}T12:00`); d.setDate(d.getDate() + n); return d.toISOString().slice(0, 10); };
const dow = (k) => new Date(`${k}T12:00`).getDay();
/** segunda-feira da semana do dia */
export const semanaDe = (k) => soma(k, -((dow(k) + 6) % 7));
export const DIAS_SEM = ['Dom', 'Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb'];

export const meta = (h) => Math.max(1, Math.min(50, Number(h?.meta) || 1));
export const qtd = (h, d) => Number(h?.feitos?.[d]) || 0;
export const feitoEm = (h, d) => qtd(h, d) >= meta(h);

/** o hábito conta neste dia? (semanal: todo dia vale, a meta é da semana) */
export function previstoEm(h, d) {
  if (!h || h.pausado || (h.desde && d < h.desde)) return false;
  if (h.freq === 'dias') return (h.dias || []).map(Number).includes(dow(d));
  return true;
}
export const vezesSemana = (h) => Math.max(1, Math.min(7, Number(h?.vezes) || 3));
export const feitosNaSemana = (h, d) => { const s = semanaDe(d); let n = 0; for (let i = 0; i < 7; i++) if (feitoEm(h, soma(s, i))) n++; return n; };

/** marca +1 (ou define a quantidade) num dia */
export function marca(h, d, n = qtd(h, d) + 1) {
  const f = { ...(h.feitos || {}) };
  const v = Math.max(0, Math.min(meta(h), Math.round(n)));
  if (v) f[d] = v; else delete f[d];
  // guarda só o último ano
  const corte = soma(d, -400);
  for (const k of Object.keys(f)) if (k < corte) delete f[k];
  return { ...h, feitos: f };
}
export const alterna = (h, d) => marca(h, d, feitoEm(h, d) ? 0 : meta(h));

/** ofensiva do hábito: dias (ou semanas, no semanal) seguidos cumpridos. Hoje ainda em aberto não quebra. */
export function ofensiva(h, hoje) {
  if (!h) return { n: 0, unidade: 'dias' };
  if (h.freq === 'semanal') {
    let n = 0, s = semanaDe(hoje);
    const alvo = vezesSemana(h);
    if (feitosNaSemana(h, s) >= alvo) n++;
    for (s = soma(s, -7); !(h.desde && soma(s, 6) < h.desde); s = soma(s, -7)) { if (feitosNaSemana(h, s) >= alvo) n++; else break; if (n > 520) break; }
    return { n, unidade: n === 1 ? 'semana' : 'semanas' };
  }
  let n = 0;
  if (previstoEm(h, hoje) && feitoEm(h, hoje)) n++;
  for (let d = soma(hoje, -1), i = 0; i < 1500; i++, d = soma(d, -1)) {
    if (h.desde && d < h.desde) break;
    if (!previstoEm(h, d)) continue;
    if (feitoEm(h, d)) n++; else break;
  }
  return { n, unidade: n === 1 ? 'dia' : 'dias' };
}

/** maior ofensiva já feita (dias previstos seguidos) */
export function recorde(h, hoje) {
  if (!h || h.freq === 'semanal') return ofensiva(h, hoje).n;
  let best = 0, cur = 0;
  const ini = h.desde || Object.keys(h.feitos || {}).sort()[0] || hoje;
  for (let d = ini, i = 0; d <= hoje && i < 1500; d = soma(d, 1), i++) {
    if (!previstoEm(h, d)) continue;
    if (feitoEm(h, d)) { cur++; best = Math.max(best, cur); } else if (d < hoje) cur = 0;
  }
  return best;
}

/** taxa nos últimos N dias: dias cumpridos / dias previstos (semanal: semanas) */
export function taxa(h, hoje, n = 30) {
  let prev = 0, ok = 0;
  for (let i = n - 1; i >= 0; i--) {
    const d = soma(hoje, -i);
    if (h.freq === 'semanal' || !previstoEm(h, d)) continue;
    if (d === hoje && !feitoEm(h, d)) continue;
    prev++; if (feitoEm(h, d)) ok++;
  }
  if (h.freq === 'semanal') { const s0 = semanaDe(soma(hoje, -(n - 1))); for (let s = s0; s <= hoje; s = soma(s, 7)) { if (s === semanaDe(hoje) && feitosNaSemana(h, s) < vezesSemana(h)) continue; if (h.desde && soma(s, 6) < h.desde) continue; prev++; if (feitosNaSemana(h, s) >= vezesSemana(h)) ok++; } }
  return { previstos: prev, cumpridos: ok, pct: prev ? Math.round((ok / prev) * 100) : null };
}

/** hoje ainda falta? (semanal: só se a meta da semana não foi batida) */
export function pendenteHoje(h, d) {
  if (!previstoEm(h, d) || feitoEm(h, d)) return false;
  if (h.freq === 'semanal') return feitosNaSemana(h, d) < vezesSemana(h);
  return true;
}

/** avisos discretos pelo agendador do Pessoal */
/* horários dos lembretes no dia: meta 1 → só o horário escolhido; meta N (ex.: 8 copos de água) → N avisos
   espalhados por igual entre o começo (`hora`) e o fim (`ate`, padrão 21:00), um para cada vez */
const mins = (t) => { const [a, b] = String(t || '').split(':').map(Number); return Number.isFinite(a) ? a * 60 + (b || 0) : NaN; };
const hhmm = (m) => `${String(Math.floor(m / 60)).padStart(2, '0')}:${String(m % 60).padStart(2, '0')}`;
export function horariosDoDia(h) {
  if (!h?.hora) return [];
  const M = meta(h), ini = mins(h.hora); if (M <= 1 || !Number.isFinite(ini)) return [h.hora];
  let fim = mins(h.ate || '21:00'); if (!Number.isFinite(fim) || fim <= ini) fim = Math.min(23 * 60 + 30, ini + (M - 1) * 60);
  const passo = (fim - ini) / (M - 1);
  return Array.from({ length: M }, (_, i) => hhmm(Math.min(23 * 60 + 55, Math.round((ini + passo * i) / 5) * 5)));
}
export function avisosHabitos(lista, hoje, { nDias = 3, agora = Date.now(), nome = '' } = {}) {
  const voc = nome ? `${nome}, ` : '';
  const at = (k, hr) => new Date(`${k}T${hr}:00`).getTime(), out = [];
  for (const h of lista) {
    if (!h?.hora || h.pausado) continue;
    for (let i = 0; i < nDias; i++) {
      const d = soma(hoje, i);
      if (!pendenteHoje(h, d)) continue;
      const disc = h.discreto === true, M = meta(h), q = qtd(h, d);
      if (M > 1) {
        // meta de várias vezes no dia: UM aviso para cada vez, espalhados (8 copos = 8 lembretes de 1 copo)
        horariosDoDia(h).forEach((hr, j) => {
          if (j < q) return;                                                           // essa já foi marcada
          const falta = M - j - 1;
          out.push({ at: at(d, hr), title: disc ? `✨ ${voc}seu hábito de hoje` : `✨ ${voc}hora de: ${h.nome} (${j + 1} de ${M})`,
            body: disc ? 'Toque para marcar +1.' : `${/[áa]gua/i.test(h.nome || '') ? 'Um copo agora 💧' : 'Só uma agora'}. ${falta ? `Depois ${falta === 1 ? 'falta 1' : `faltam ${falta}`} pra fechar a meta de hoje.` : 'É a última da meta de hoje!'} Toque e marque +1.`,
            id: `hab-${h.id}-${d}-${j}`, tag: `hab-${h.id}`, url: './#/habitos' });
        });
        continue;
      }
      out.push({ at: at(d, h.hora), title: disc ? `✨ ${voc}seu hábito de hoje` : `✨ ${voc}hora de: ${h.nome}`, body: disc ? 'Toque para marcar que já fez.' : (() => { const o = ofensiva(h, soma(d, -1)).n; return o > 1 ? `Sua ofensiva está em ${o} 🔥 Não deixa cair!` : 'Toque para marcar que já fez.'; })(), id: `hab-${h.id}-${d}`, tag: `hab-${h.id}`, url: './#/habitos' });
    }
  }
  return out.filter((a) => a.at > agora - 60e3);
}
export const textoFreq = (h) => (h.freq === 'semanal' ? `${vezesSemana(h)}x por semana` : h.freq === 'dias' ? (h.dias || []).map(Number).sort().map((i) => DIAS_SEM[i]).join(', ') || 'Nenhum dia' : 'Todo dia') + (meta(h) > 1 ? ` · ${meta(h)} por dia` : '');
