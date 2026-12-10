/* "Compartilhar" de outros apps para o Lembra (Android e o site instalado):
   texto vira lembrete; a foto que veio junto fica anexada ao que for criado (lembrete, atendimento ou lançamento). Comprovante/Pix vai para o financeiro; pedido de horário pode virar atendimento.
   A pessoa escolhe; a opção mais provável vem primeiro. */
import { openSheet, toast } from './components.js';
import { esc } from './utils.js';
import { icon } from './icons.js';

const sem = (s) => String(s || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
/** puro: que cara tem o texto */
export function classifica(txt) {
  const s = sem(txt);
  return {
    financeiro: /\bpix\b|comprovante|transferencia|pagamento|r\$\s?\d/.test(s),
    horario: /\b(agendar|marcar|horario|atendimento|amanha|segunda|terca|quarta|quinta|sexta|sabado|domingo|\d{1,2}h\d{0,2}|\d{1,2}:\d{2})\b/.test(s),
  };
}
/** puro: título curto a partir do texto (primeira linha útil, sem link) */
export function tituloDe(txt) {
  const linhas = String(txt || '').split(/\n+/).map((l) => l.replace(/https?:\/\/\S+/g, '').trim()).filter(Boolean);
  const t = (linhas[0] || '').replace(/\s+/g, ' ');
  return t.length > 70 ? `${t.slice(0, 67).trim()}…` : t;
}

/* imagem → JPEG pequeno (cabe no lembrete e na nuvem sem pesar) */
export async function encolhe(src, lado = 900, maxBytes = 90000) {
  const blob = await (await fetch(src)).blob();
  const bmp = await createImageBitmap(blob);
  for (const [L, q] of [[lado, 0.74], [720, 0.68], [560, 0.62], [440, 0.58]]) {
    const k = Math.min(1, L / Math.max(bmp.width, bmp.height));
    const c = document.createElement('canvas'); c.width = Math.round(bmp.width * k); c.height = Math.round(bmp.height * k);
    c.getContext('2d').drawImage(bmp, 0, 0, c.width, c.height);
    const url = c.toDataURL('image/jpeg', q);
    if (url.length * 0.75 <= maxBytes) { bmp.close?.(); return url; }
  }
  bmp.close?.();
  return null;
}

/**
 * ctx = { espaco: 'work'|'personal', lembreteTrabalho(preset), lembretePessoal(preset), financeiro(texto), atendimento(texto) }
 */
export async function recebe({ texto = '', assunto = '', imagens = [] } = {}, ctx) {
  const txt = [assunto, texto].filter(Boolean).join('\n').trim();
  let imagem = null;
  if (imagens.length) { try { imagem = await (ctx.encolhe || encolhe)(imagens[0]); } catch { imagem = null; } }
  if (!txt && !imagem) { toast(imagens.length ? 'Não consegui abrir essa imagem.' : 'Não chegou nada para guardar.'); return; }
  const tipo = classifica(txt);
  let preset = { title: tituloDe(txt) || (imagem ? 'Ver a imagem' : 'Lembrete'), note: txt.length > 70 || txt.includes('\n') ? txt.slice(0, 500) : '' };
  try { const { parseQuick } = await import('./personal.js'); if (txt && tipo.horario) { const q = parseQuick(tituloDe(txt)); if (q?.title) preset = { ...preset, title: q.title, date: q.date, time: q.time || '' }; } } catch { /* segue sem data */ }
  const ops = [];
  const lembrete = { id: 'lembrete', t: 'Criar lembrete', s: 'Você revisa o nome, o dia e o horário antes de salvar', ic: 'bell' };
  const fin = { id: 'fin', t: 'Lançar no financeiro', s: 'Leio o valor e você confere', ic: 'cash' };
  const at = { id: 'at', t: 'Agendar atendimento', s: 'Para um cliente pedindo horário', ic: 'calendar' };
  if (tipo.financeiro && txt) ops.push(fin, lembrete); else ops.push(lembrete);
  if (tipo.horario && !tipo.financeiro && txt && ctx.espaco === 'work' && ctx.atendimento) ops.push(at);
  if (!tipo.financeiro && txt) ops.push(fin);
  const s = openSheet({
    className: 'sheet--dialog comp',
    html: `<div class="dialog comp__d">
      <h3>O que eu faço com isso?</h3>
      ${imagem ? `<img class="comp__img" src="${imagem}" alt="Imagem recebida">` : ''}
      ${txt ? `<p class="comp__txt">${esc(txt.length > 240 ? `${txt.slice(0, 237)}…` : txt)}</p>` : ''}
      <div class="comp__ops">${ops.map((o, i) => `<button class="btn ${i === 0 ? 'btn--primary' : 'btn--soft'} btn--block comp__op" data-op="${o.id}">${icon(o.ic, 18)}<span><b>${o.t}</b><small>${o.s}</small></span></button>`).join('')}</div>
      <button class="btn btn--ghost btn--block" data-close>Agora não</button>
    </div>`,
  });
  s.el.querySelectorAll('[data-op]').forEach((b) => b.addEventListener('click', () => {
    s.close();
    const op = b.dataset.op;
    const foto = imagem || null; // vai anexada ao que a pessoa criar
    if (op === 'fin') return ctx.financeiro(txt, foto);
    if (op === 'at') return ctx.atendimento(txt, foto);
    const p = foto ? { ...preset, foto } : preset;
    if (ctx.espaco === 'work') return ctx.lembreteTrabalho(p);
    return ctx.lembretePessoal(p);
  }));
}
