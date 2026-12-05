/* Trazer movimentações do banco SEM Open Finance pago (tudo roda no celular, nada vai para servidor):
   1) arquivo de extrato/fatura que o próprio app do banco exporta (OFX ou CSV: Nubank, Inter, Mercado Pago, Itaú, C6…);
   2) texto de notificação ou comprovante (colado ou compartilhado pelo menu "Compartilhar" do Android).
   Funções puras: recebem texto, devolvem [{ date, valor, tipo: 'in'|'out', desc, ref, pix, cartao }]. */

const sem = (s) => String(s || '').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '');
const limpa = (s) => String(s || '').replace(/\s+/g, ' ').trim();
/* "1.234,56" · "-1234.56" · "R$ 45,90" · "(12,00)" → número com sinal */
export function numero(s) {
  let t = String(s ?? '').trim();
  if (!t) return NaN;
  const neg = /^\(.*\)$/.test(t) || /^-|-\s*R?\$|\bD\b$/.test(t) || /^R\$\s*-/.test(t);
  t = t.replace(/[^\d.,]/g, '');
  if (!t) return NaN;
  const v = t.lastIndexOf(','), p = t.lastIndexOf('.');
  if (v > p) t = t.replace(/\./g, '').replace(',', '.');            // 1.234,56
  else if (p > v && v >= 0) t = t.replace(/,/g, '');                // 1,234.56
  else if (p >= 0 && v < 0 && /\.\d{3}$/.test(t) && !/\.\d{1,2}$/.test(t)) t = t.replace(/\./g, ''); // 1.234 (milhar)
  const n = Number(t);
  return Number.isFinite(n) ? (neg ? -n : n) : NaN;
}
/* "05/12/2026" · "2026-12-05" · "20261205" · "05/12/26" · "5 dez" → "2026-12-05" */
const MES = { jan: 1, fev: 2, mar: 3, abr: 4, mai: 5, jun: 6, jul: 7, ago: 8, set: 9, out: 10, nov: 11, dez: 12 };
export function data(s, hoje = new Date().toISOString().slice(0, 10)) {
  const t = String(s || '').trim();
  let m = t.match(/^(\d{4})-?(\d{2})-?(\d{2})/);
  if (m) return `${m[1]}-${m[2]}-${m[3]}`;
  m = t.match(/(\d{1,2})[/.-](\d{1,2})[/.-](\d{2,4})/);
  if (m) { const y = m[3].length === 2 ? `20${m[3]}` : m[3]; return `${y}-${m[2].padStart(2, '0')}-${m[1].padStart(2, '0')}`; }
  m = sem(t).match(/(\d{1,2})\s*(?:de\s*)?(jan|fev|mar|abr|mai|jun|jul|ago|set|out|nov|dez)/);
  if (m) { const y = Number(hoje.slice(0, 4)), mm = MES[m[2]], k = `${y}-${String(mm).padStart(2, '0')}-${m[1].padStart(2, '0')}`; return k > hoje ? `${y - 1}${k.slice(4)}` : k; }
  m = t.match(/^(\d{1,2})[/.-](\d{1,2})$/);
  if (m) { const y = Number(hoje.slice(0, 4)), k = `${y}-${m[2].padStart(2, '0')}-${m[1].padStart(2, '0')}`; return k > hoje ? `${y - 1}${k.slice(4)}` : k; }
  return '';
}
const ehPix = (d) => /\bpix\b/.test(sem(d));
/* o que não é gasto nem ganho de verdade: pagar a fatura pela conta, mover entre contas suas, aplicar/resgatar */
const INTERNO = /pagamento (de |da )?fatura|pagamento recebido|fatura (do )?cartao|transferencia entre contas|aplicacao|resgate|guardad|cofrinho|caixinha|rendimento (da )?caixinha|estorno de pagamento/;
export const ehInterno = (d) => INTERNO.test(sem(d));

/* ---------- OFX (Nubank, Inter, Itaú, Bradesco, Santander, Caixa, BB, C6 exportam) ---------- */
export function lerOFX(txt) {
  const out = [], cartao = /<CREDITCARDMSGSRSV1>|<CCSTMTRS>/i.test(txt);
  const blocos = String(txt).split(/<STMTTRN>/i).slice(1);
  for (const b0 of blocos) {
    const b = b0.split(/<\/STMTTRN>/i)[0];
    const tag = (n) => { const m = b.match(new RegExp(`<${n}>([^<\\r\\n]*)`, 'i')); return m ? m[1].trim() : ''; };
    const v = numero(tag('TRNAMT')), d = data(tag('DTPOSTED'));
    if (!d || !Number.isFinite(v) || !v) continue;
    const desc = limpa(tag('MEMO') || tag('NAME') || 'Movimentação');
    out.push({ date: d, valor: Math.abs(v), tipo: v < 0 ? 'out' : 'in', desc, ref: tag('FITID') || '', pix: ehPix(desc), cartao });
  }
  return out;
}

/* ---------- CSV: acha sozinho as colunas de data, valor e descrição ---------- */
function linhasCSV(txt) {
  const L = String(txt).replace(/^﻿/, '').split(/\r?\n/).filter((l) => l.trim());
  const sep = [';', ',', '\t'].map((s) => [s, (L[0] || '').split(s).length]).sort((a, b) => b[1] - a[1])[0][0];
  const corta = (l) => { const r = []; let cur = '', q = false; for (const ch of l) { if (ch === '"') q = !q; else if (ch === sep && !q) { r.push(cur); cur = ''; } else cur += ch; } r.push(cur); return r.map((c) => c.trim()); };
  return L.map(corta);
}
export function lerCSV(txt) {
  const rows = linhasCSV(txt);
  // a linha de cabeçalho pode não ser a primeira (Mercado Pago e Inter têm linhas de resumo antes)
  const hi = rows.findIndex((r) => r.some((c) => /^(data|date|release_date|data lancamento|data lançamento)/i.test(sem(c))));
  const H = (hi >= 0 ? rows[hi] : []).map(sem);
  const col = (...re) => { for (const x of re) { const i = H.findIndex((h) => x.test(h)); if (i >= 0) return i; } return -1; }; // na ordem de preferência
  const iD = col(/^data|^date|release_date|lancamento/), iV = col(/^valor|^amount|net_amount|valor \(r\$\)|^quantia/), iDesc = col(/historico/, /descri/, /^title/, /estabelecimento/, /transaction_type/, /^nome/), iRef = col(/identificador/, /reference_id/, /^id$/);
  const iDesc2 = col(/descri/, /^title/, /estabelecimento/), iSaida = col(/debito|saida/), iEntrada = col(/credito|entrada/);
  const cartao = H.includes('title') && H.includes('amount') && !H.includes('identificador'); // fatura do Nubank: compra vem positiva
  const out = [];
  for (const r of rows.slice(hi + 1)) {
    const d = data(r[iD]); if (!d) continue;
    let v = iV >= 0 ? numero(r[iV]) : NaN;
    if (!Number.isFinite(v) && (iSaida >= 0 || iEntrada >= 0)) { const s = numero(r[iSaida]), e = numero(r[iEntrada]); v = Number.isFinite(e) && e ? Math.abs(e) : Number.isFinite(s) && s ? -Math.abs(s) : NaN; }
    if (!Number.isFinite(v) || !v) continue;
    if (cartao) v = -v; // na fatura, positivo é compra (saída) e negativo é pagamento/estorno
    const desc = limpa([r[iDesc], iDesc2 !== iDesc ? r[iDesc2] : ''].filter(Boolean).join(' · ')) || 'Movimentação';
    out.push({ date: d, valor: Math.abs(v), tipo: v < 0 ? 'out' : 'in', desc, ref: iRef >= 0 ? String(r[iRef] || '') : '', pix: ehPix(desc), cartao });
  }
  return out;
}
export function lerArquivo(nome, txt) {
  return /<OFX>|<STMTTRN>/i.test(txt) || /\.ofx$/i.test(nome || '') ? lerOFX(txt) : lerCSV(txt);
}

/* ---------- notificação / comprovante (colado ou compartilhado) ---------- */
const VAL = /r\$\s*-?\s*([\d.]+,\d{2}|\d+(?:\.\d{2})?)/i;
export function lerAvisos(txt, hoje = new Date().toISOString().slice(0, 10)) {
  const out = [];
  // cada notificação costuma vir numa linha; comprovante inteiro vira um só
  const partes = String(txt || '').split(/\n\s*\n|\r?\n(?=.*r\$)/i).map(limpa).filter((p) => VAL.test(p));
  for (const p of partes) {
    const s = sem(p), mv = p.match(VAL); if (!mv) continue;
    const valor = Math.abs(numero(mv[1])); if (!(valor > 0)) continue;
    const entra = /recebeu|recebido|recebida|caiu|deposito|credito em conta|transferencia recebida|pix recebido|voce ganhou|reembolso|estorno/.test(s) && !/pix enviado|voce enviou|pagou|compra/.test(s);
    // quem/onde: "em PADARIA X", "para FULANO", "de FULANO"
    const quem = (p.match(/(?:destino|favorecido|recebedor|pagador|origem)\s+(?:nome\s+)?([A-ZÀ-Ú][^,.;\d]{2,40}?)(?=\s+(?:cpf|cnpj|institui|banco|ag[eê]ncia|conta|chave)|[,.;]|$)/i) || p.match(/(?:\bem|\bno|\bna)\s+([A-Z0-9][^,.;\n]{2,40}?)(?=\s+(?:foi|no valor|em \d|dia|às|as \d)|[,.;\n]|$)/) || p.match(/(?:\bpara|\bpra)\s+([^,.;\n]{2,40}?)(?=\s+(?:foi|no valor|em \d|dia|às)|[,.;\n]|$)/i) || p.match(/\bde\s+(?!R\$)([A-ZÀ-Ú][^,.;\n]{2,40}?)(?=\s+(?:foi|no valor|em \d|dia|às)|[,.;\n]|$)/) || [])[1];
    const pix = ehPix(p), cartao = /compra|cartao|credito aprovad|debito aprovad/.test(s) && !pix;
    const desc = limpa(quem ? `${pix ? (entra ? 'Pix de ' : 'Pix para ') : ''}${quem}` : pix ? (entra ? 'Pix recebido' : 'Pix enviado') : cartao ? 'Compra no cartão' : entra ? 'Dinheiro recebido' : 'Gasto');
    const md = p.match(/\b(\d{1,2}\/\d{1,2}(?:\/\d{2,4})?)\b/);
    const d = (md && data(md[1], hoje)) || hoje;
    out.push({ date: d > hoje ? hoje : d, valor, tipo: entra ? 'in' : 'out', desc: desc.slice(0, 60), ref: '', pix, cartao: cartao && /credito/.test(s) });
  }
  return out;
}

/* chave para não importar a mesma coisa duas vezes */
export const chave = (x) => x.ref ? `r:${x.ref}` : `${x.date}|${x.tipo}|${Math.round(x.valor * 100)}|${sem(x.desc).replace(/[^a-z0-9]/g, '').slice(0, 24)}`;
