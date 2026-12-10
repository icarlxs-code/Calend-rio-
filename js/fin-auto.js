/* Financeiro automático sem Open Finance pago:
   - "Trazer do banco": arquivo de extrato/fatura (OFX/CSV), notificação ou comprovante colado/compartilhado;
     mostra tudo para revisar, marca o que já existe ou é movimentação interna, e salva como lançamentos já feitos.
   - "E se eu gastar…?": simula um gasto e diz se cabe sem atrasar nenhuma conta.
   Nada sai do celular: a leitura do arquivo e do texto é feita aqui mesmo. */
import { personal, savePersonal } from './personal.js';
import { openSheet, sheetHead, toast } from './components.js';
import { icon } from './icons.js';
import { esc, todayKey } from './utils.js';
import { lerArquivo, lerAvisos, ehInterno, chave } from './fin-ler.js';
import { simula } from './fin-cerebro.js';
import { entradaCerebro, inferCat, saldoInfo, registraMov, brl, corCat, CAT_OUT, CAT_IN } from './financas.js';
import { numeroBR } from './frase-conta.js';
import { comFoto } from './anexo-foto.js';

const MES3 = ['jan', 'fev', 'mar', 'abr', 'mai', 'jun', 'jul', 'ago', 'set', 'out', 'nov', 'dez'];
const dm = (k) => `${Number(k.slice(8))} ${MES3[Number(k.slice(5, 7)) - 1]}`;
const importados = () => new Set(personal.items.find((x) => x.id === 'fin-import')?.ks || []);

/* "Transferência recebida pelo Pix - MARIA DA SILVA" → "Pix de Maria da Silva" */
export function nomeBonito(d) {
  let t = String(d || '').trim();
  const R = [[/transfer[eê]ncia recebida( pelo pix)?\s*[-·:]\s*/i, 'Pix de '], [/transfer[eê]ncia enviada( pelo pix)?\s*[-·:]\s*/i, 'Pix para '], [/^pix (recebido|enviado)\s*·\s*/i, (m, a) => (/receb/i.test(a) ? 'Pix de ' : 'Pix para ')],
    [/compra no d[eé]bito\s*[-·:]\s*/i, ''], [/compra no cr[eé]dito\s*[-·:]\s*/i, ''], [/pagamento com qr pix\s*/i, ''], [/^pagamento de boleto( efetuado)?\s*[-·:]\s*/i, 'Boleto '], [/\s*\*\s*/g, ' ']];
  for (const [re, by] of R) t = t.replace(re, by);
  t = t.replace(/\s+/g, ' ').trim();
  // trechos em MAIÚSCULAS viram "Nome Próprio" (de/da/do ficam minúsculos)
  t = t.replace(/\p{Lu}[\p{Lu}\d&'.]+(?:\s+[\p{Lu}\d&'.]+)*/gu, (m) => (m.length < 4 && !/\s/.test(m) ? m : m.toLowerCase().replace(/(^|\s)(\p{L})/gu, (x, a, b) => a + b.toUpperCase()).replace(/\s(De|Da|Do|Das|Dos|E)(?=\s)/g, (w) => w.toLowerCase())));
  t = t.replace(/^(\p{Ll})/u, (c) => c.toUpperCase());
  return t.slice(0, 60) || 'Movimentação';
}
const catDe = (x) => (x.tipo === 'in' ? (x.pix ? 'pix' : /salario|pagamento|folha/i.test(x.desc) ? 'salario' : /rendimento|juros/i.test(x.desc) ? 'rendimento' : /estorno|reembolso|devolu/i.test(x.desc) ? 'reembolso' : 'outro') : inferCat(x.desc));

export function abreAuto(depois, { texto = '', foto = null } = {}) {
  openSheet({
    className: 'sheet--tall',
    html: `${sheetHead('Trazer do banco', { left: '<button class="btn-text" data-close>Fechar</button>' })}
    <div class="page page--sheet fz fa">
      <p class="mt__intro">Sem digitar um por um: o Lembra lê o que o seu banco já te dá. Tudo é lido aqui no celular, nada é enviado.</p>
      <label class="cz4-row fa__op"><span class="cz4-ic" style="--c:#0E8C8A">${icon('download', 17)}</span><span class="cz4-row__t"><b>Arquivo de extrato ou fatura</b><small>OFX ou CSV (planilha) baixado do app do banco</small></span>${icon('right', 16)}<input type="file" accept=".ofx,.csv,.txt,text/csv,application/x-ofx" data-arq hidden></label>
      <details class="fa__como"><summary>${icon('info', 14)} Como baixar no meu banco?</summary>
        <p>No app ou no site do banco, procure <b>Extrato</b> ou <b>Fatura</b> e a opção <b>Exportar</b>, <b>Baixar</b> ou <b>Enviar por e-mail</b>. Escolha <b>OFX</b> ou <b>CSV</b> (PDF não serve). Funciona com Nubank, Inter, Mercado Pago, Itaú, Bradesco, Santander, Caixa, BB, C6 e outros. Pode importar o mesmo período de novo: o que já entrou não repete.</p></details>
      <h4 class="mt__g">Notificação ou comprovante</h4>
      <textarea class="input fa__txt" data-txt rows="4" placeholder="Cole aqui. Ex.: Compra aprovada: R$ 45,90 em PADARIA… · Você recebeu um Pix de R$ 150,00 de…">${esc(texto)}</textarea>
      <button class="btn btn--primary btn--block" data-ler>Ler e revisar</button>
      <p class="fhelp">${icon('phone', 12)} No Android, com o Lembra instalado: no comprovante do banco, toque em <b>Compartilhar</b> e escolha <b>Lembra</b>. Se vier em texto, já cai aqui.</p>
    </div>`,
    onMount: (s) => {
      const $ = (q) => s.el.querySelector(q);
      $('[data-arq]').onchange = async (e) => {
        const f = e.target.files && e.target.files[0]; if (!f) return;
        let txt = ''; try { const buf = await f.arrayBuffer(); txt = new TextDecoder('utf-8').decode(buf); if (txt.includes('�')) txt = new TextDecoder('windows-1252').decode(buf); } catch { return toast('Não consegui abrir esse arquivo.'); }
        const L = lerArquivo(f.name, txt);
        if (!L.length) return toast(/\.pdf$/i.test(f.name) ? 'PDF não dá para ler: baixe em OFX ou CSV.' : 'Não achei movimentações nesse arquivo. Tente o formato OFX.');
        revisa(L, () => { s.close(); depois && depois(); });
      };
      $('[data-ler]').onclick = () => {
        const L = lerAvisos($('[data-txt]').value, todayKey());
        if (!L.length) return toast('Não achei valor em R$ nesse texto.');
        revisa(L, () => { s.close(); depois && depois(); }, foto);
      };
      if (texto) setTimeout(() => $('[data-ler]').click(), 350);
    },
  });
}

function revisa(L0, fim, foto = null) {
  const ja = importados(), si = saldoInfo();
  const existentes = personal.items.filter((x) => Number(x.valor) > 0 && !x.kind && (x.fin || x.cat === 'pagar' || x.cat === 'receber'));
  const igual = (x) => existentes.some((e) => e.date === x.date && Math.abs(Number(e.valor) - x.valor) < 0.01 && (e.fin || (e.cat === 'receber' ? 'in' : 'out')) === x.tipo);
  const L = L0.map((x, i) => { const k = chave(x), rep = ja.has(k) || igual(x), interno = ehInterno(x.desc); return { ...x, i, k, nome: nomeBonito(x.desc), cat: catDe(x), rep, interno, on: !rep && !interno }; })
    .sort((a, b) => (a.date < b.date ? 1 : -1));
  const tot = () => { const S = L.filter((x) => x.on); return { n: S.length, e: S.filter((x) => x.tipo === 'in').reduce((t, x) => t + x.valor, 0), sa: S.filter((x) => x.tipo === 'out').reduce((t, x) => t + x.valor, 0) }; };
  const rodape = () => { const T = tot(); return T.n ? `Salvar ${T.n} · ${T.e ? `+${brl(T.e)}` : ''}${T.e && T.sa ? ' · ' : ''}${T.sa ? `−${brl(T.sa)}` : ''}` : 'Nada marcado'; };
  const lista = () => L.map((x) => { const C = x.tipo === 'in' ? CAT_IN : CAT_OUT, ic = (C[x.cat]?.[1] !== 'plus' && C[x.cat]?.[1]) || (x.tipo === 'in' ? 'cash' : 'receipt'), c = x.tipo === 'in' ? '#12A150' : corCat(x.cat);
    return `<label class="cz4-row fa__it${x.on ? ' is-on' : ''}"><input type="checkbox" data-i="${x.i}"${x.on ? ' checked' : ''}><span class="cz4-ic" style="--c:${c}">${icon(ic, 16)}</span><span class="cz4-row__t"><b>${esc(x.nome)}</b><small>${dm(x.date)}${x.cartao ? ' · cartão' : ''}${x.rep ? ' · já anotado' : x.interno ? ' · entre suas contas' : ''}</small></span><em class="is-${x.tipo}">${x.tipo === 'in' ? '+' : '−'}${brl(x.valor)}</em></label>`; }).join('');
  openSheet({
    className: 'sheet--tall',
    html: `${sheetHead('Revisar', { left: '<button class="btn-text" data-close>Voltar</button>' })}
    <div class="page page--sheet fz fa">
      <p class="mt__intro">Achei ${L.length} ${L.length === 1 ? 'movimentação' : 'movimentações'}. Desmarque o que não quer salvar.${L.some((x) => x.rep) ? ' O que já estava anotado veio desmarcado.' : ''}${L.some((x) => x.interno) ? ' Pagamento de fatura e transferência entre suas contas também (não são gasto nem ganho).' : ''}</p>
      <div class="cz4-list" data-l>${lista()}</div>
      ${si ? `<p class="fhelp">${icon('info', 12)} Só o que aconteceu depois de ${dm(si.date)} (quando você informou o saldo) mexe no saldo. Compras no cartão de crédito não descontam agora: descontam quando você pagar a fatura.</p>` : ''}
    </div>
    <div class="fa__bar"><button class="btn btn--primary btn--block" data-ok>${rodape()}</button></div>`,
    onMount: (s) => {
      s.el.querySelectorAll('[data-i]').forEach((cb) => (cb.onchange = () => { const x = L.find((y) => y.i === Number(cb.dataset.i)); x.on = cb.checked; cb.closest('.fa__it').classList.toggle('is-on', cb.checked); s.el.querySelector('[data-ok]').textContent = rodape(); }));
      s.el.querySelector('[data-ok]').onclick = () => {
        const S = L.filter((x) => x.on); if (!S.length) return toast('Marque pelo menos uma.');
        let mov = 0;
        for (const x of S) {
          // comprovante compartilhado como foto: a foto fica anexada ao lançamento (só quando é um só, para não repetir a imagem)
          const it = savePersonal(comFoto({ title: x.nome, date: x.date, time: null, repeat: 'none', cat: x.tipo === 'in' ? 'receber' : 'pagar', fin: x.tipo, finCat: x.cat, valor: x.valor, remind: 'none', done: true, origem: 'banco' }, S.length === 1 ? foto : null));
          if (it && si && x.date > si.date && !x.cartao) { registraMov(`${it.id}|${x.date}`, x.tipo, x.valor, x.nome); mov++; }
        }
        const ks = [...importados(), ...L.filter((x) => x.on || x.rep).map((x) => x.k)];
        savePersonal({ id: 'fin-import', kind: 'finImport', ks: [...new Set(ks)].slice(-3000) });
        s.close(); fim && fim();
        toast(`${S.length} ${S.length === 1 ? 'movimentação salva' : 'movimentações salvas'}${mov ? ` · saldo atualizado` : ''} ✓`);
      };
    },
  });
}

/* ---------- "E se eu gastar…?" ---------- */
export function abreSimula() {
  const E = entradaCerebro();
  openSheet({
    className: 'sheet--dialog',
    html: `<div class="dialog fa__sim"><h3>E se eu gastar…?</h3>
      <p class="fhelp">Eu refaço o seu plano com esse gasto e te digo se cabe sem atrasar nenhuma conta.</p>
      <input class="input fin__valor fin__valor--out" data-v inputmode="numeric" placeholder="R$ 0,00" aria-label="Valor">
      <div class="fa__res" data-r></div>
      <button class="btn btn--ghost btn--block" data-close>Fechar</button></div>`,
    onMount: (s) => {
      const inp = s.el.querySelector('[data-v]'), out = s.el.querySelector('[data-r]');
      setTimeout(() => inp.focus(), 250);
      // a máscara de R$ roda no document (depois deste campo): lê no próximo quadro, já formatado
      inp.oninput = () => requestAnimationFrame(() => {
        const v = numeroBR(inp.value); if (!(v > 0)) { out.innerHTML = ''; return; }
        const R = simula(E, v), d = R.depois, ate = d.ate ? dm(d.ate) : 'o fim do mês';
        const [cls, tit] = R.veredito === 'pode' ? ['is-ok', 'Pode gastar'] : R.veredito === 'aperta' ? ['is-aperta', 'Dá, mas aperta'] : ['is-nao', 'Melhor não agora'];
        const nomes = (L) => { const n = L.map((p) => p.c.title); return n.length > 1 ? `${n.slice(0, -1).join(', ')} e ${n[n.length - 1]}` : n[0] || ''; };
        const fica = (L) => (L.length > 1 ? 'ficam' : 'fica'), espera = d.proxIn ? `${d.proxIn.title} cair` : 'o próximo dinheiro';
        const leves = R.novas.filter((p) => p.acao === 'segurar' && !R.graves.includes(p)), apert = R.novas.filter((p) => p.acao === 'apertar');
        const txt = R.veredito === 'pode' ? `Nenhuma conta fica sem dinheiro. Até ${ate} você fica com ${brl(d.porDia)} por dia (antes: ${brl(R.antes.porDia)}).`
          : R.veredito === 'aperta' ? `${apert.length ? `Dá para pagar ${nomes(apert)} mesmo assim, mas o dia a dia fica mais curto. ` : ''}${leves.length ? `${nomes(leves)} ${fica(leves)} para depois de ${espera} (quase sem custo). ` : ''}Até ${ate} sobram ${brl(d.porDia)} por dia para viver (antes: ${brl(R.antes.porDia)}).`
            : v > (E.base || 0) ? `É mais do que você tem agora (${brl(E.base || 0)}).`
              : R.graves.length ? `Com esse gasto, ${nomes(R.graves)} ${fica(R.graves)} sem dinheiro até ${ate}, e atrasar custa caro ou tem risco de corte. Se puder, espere ${espera}.`
                : `Daria, mas sobrariam só ${brl(d.porDia)} por dia até ${ate} para comida, transporte e o resto. Se puder, espere ${espera}.`;
        // até quanto dá sem apertar nada (busca binária no plano)
        let lo = 0, hi = Math.max(0, Math.floor(E.base || 0));
        if (R.veredito !== 'pode') while (lo < hi) { const mid = Math.ceil((lo + hi) / 2); if (simula(E, mid).veredito === 'pode') lo = mid; else hi = mid - 1; }
        const seguro = R.veredito !== 'pode' && lo >= 10 ? Math.floor(lo / 10) * 10 : 0;
        out.innerHTML = `<div class="fa__v ${cls}"><b>${tit}</b><small>${esc(txt)}</small>${seguro ? `<small class="fa__seg">Até ${brl(seguro)} dá para gastar sem atrasar nada.</small>` : ''}</div>`;
      });
    },
  });
}
