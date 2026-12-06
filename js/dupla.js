/* Dupla e Equipe (agenda compartilhada): cobrança mútua, meta conjunta e "lembrar o parceiro".
   Funções puras, testadas em test/dupla.test.js. Só o modo Trabalho compartilhado entra: o Pessoal de cada um continua privado.
   - cobrança mútua: compromisso com responsável que venceu há 1 h e não foi concluído → um aviso para os OUTROS da agenda;
   - meta conjunta: a equipe escolhe uma porcentagem de cumprimento para a semana (placar somado de todos);
   - lembrar o parceiro: um toque manual que manda um aviso na hora para o responsável (no máximo 1 a cada 30 min). */
export const ATRASO_PARCEIRO_MIN = 60;
export const INTERVALO_TOQUE = 30 * 60e3;
export const METAS = [60, 70, 80, 90, 100];

const epoch = (d, t) => new Date(`${d}T${t}:00`).getTime();
const hh = (t) => String(t || '').replace(':00', 'h').replace(':', 'h').replace(/^0/, '');
const nomes = (ids, nameOf) => { const n = ids.map((i) => (nameOf(i) || 'Alguém').split(' ')[0]); return n.length > 1 ? `${n.slice(0, -1).join(', ')} e ${n[n.length - 1]}` : n[0]; };

/** avisos de cobrança mútua (para quem NÃO é responsável) */
export function cobrancaParceiro(evs, team, { now = Date.now(), allowedFor = () => true, nameOf = () => 'Alguém' } = {}) {
  if (!Array.isArray(team) || team.length < 2) return [];
  const out = [];
  for (const e of evs) {
    if (!e || !e.time || !e.date || e.status === 'feito' || e.status === 'cancelado' || e.notifyPartner === false) continue;
    const resp = (e.assignees || []).filter(Boolean);
    if (!resp.length) continue;
    const at = epoch(e.date, e.time) + ATRASO_PARCEIRO_MIN * 60e3;
    if (at < now - 10 * 60e3 || at > now + 4 * 86400e3) continue;
    const quem = nomes(resp, nameOf), plural = resp.length > 1;
    for (const m of team) {
      if (resp.includes(m) || !allowedFor(m, e.companyId)) continue;
      out.push({ id: `p_${e.id}_${e.date}${e.time.replace(':', '')}_${m}`, at, member: m, title: `⏰ ${quem} ainda não ${plural ? 'concluíram' : 'concluiu'}`, body: `${e.title || 'Compromisso'} (${hh(e.time)}). Que tal dar um toque?`, tag: `parc-${e.id}`, url: `./#/e/${e.id}`, kind: 'reminders' });
    }
  }
  return out;
}

/** meta conjunta: soma o placar de todos ({ ok, late, due } por pessoa) */
export function metaConjunta(scores, metaPct) {
  const ok = scores.reduce((t, x) => t + (x.ok || 0), 0), late = scores.reduce((t, x) => t + (x.late || 0), 0), due = scores.reduce((t, x) => t + (x.due || 0), 0);
  const pct = due ? Math.round(((ok + late * 0.5) / due) * 100) : null;
  const meta = METAS.includes(Number(metaPct)) ? Number(metaPct) : null;
  return { ok, late, due, pct, meta, bateu: meta != null && pct != null && pct >= meta };
}

/** aviso de sexta 17h para todos quando a equipe está abaixo da meta (sem nomes: é da equipe) */
export function avisoMeta(mc, sexta, team, now = Date.now()) {
  if (!mc.meta || mc.pct == null || mc.bateu || team.length < 2) return [];
  const at = epoch(sexta, '17:00');
  if (at < now - 10 * 60e3) return [];
  return team.map((m) => ({ id: `meta_${sexta}_${m}`, at, member: m, title: `🎯 Meta da equipe: ${mc.pct}% de ${mc.meta}%`, body: 'Ainda dá tempo nesta semana. Concluam no horário o que falta 💪', tag: 'meta-equipe', url: './', kind: 'reminders' }));
}

/** o toque manual pode sair? (no máximo 1 a cada 30 min por compromisso e pessoa) */
export function podeTocar(log, evId, para, now = Date.now()) {
  const u = (log || {})[`${evId}|${para}`];
  return !u || now - u >= INTERVALO_TOQUE;
}
export const msgToque = (deNome, e) => ({ title: `👋 ${(deNome || 'Alguém').split(' ')[0]} lembrou você`, body: `${e.title || 'Compromisso'}${e.time ? ` (${hh(e.time)})` : ''} ainda está em aberto.` });
