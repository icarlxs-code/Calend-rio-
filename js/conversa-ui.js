/* 4.1.0: a conversa de anotar (tela). O texto é o principal: a caixa de escrever abre focada.
   O microfone é um extra: onde o aparelho reconhece voz, ele escreve na mesma caixa; no iPhone, o microfone do teclado faz isso. */
import { openSheet, sheetHead, toast } from './components.js';
import { savePersonal, removePersonal, personal } from './personal.js';
import { nova, responde, confirmado, resumo } from './conversa.js';
import { esc, todayKey } from './utils.js';

const SNH = (n) => `media/lp/snh-${n}.webp`;
const MIC = '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3a3 3 0 0 0-3 3v6a3 3 0 0 0 6 0V6a3 3 0 0 0-3-3zM5 11a7 7 0 0 0 14 0M12 18v3"/></svg>';
const ENVIA = '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h13M13 6l6 6-6 6"/></svg>';
const ehIos = () => /iP(hone|ad|od)/.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
const Rec = () => (typeof window !== 'undefined' && (window.SpeechRecognition || window.webkitSpeechRecognition)) || null;
/* voz do próprio navegador só onde ela funciona de verdade (no iPhone, o app instalado costuma não responder) */
const vozDoSite = () => !!Rec() && !ehIos();

const EXEMPLOS = ['Amanhã recebo meu salário', 'Cinema sábado às 20h', 'Dia 10 pagar a luz'];

export function openConversa(primeira = '') {
  let c = nova(), salvoId = null;
  const api = openSheet({
    className: 'sheet--tall anota',
    html: `${sheetHead('Anotar', { left: '<button class="btn-text" data-close>Fechar</button>', right: '<button class="btn-text" data-form-full>Formulário</button>' })}
      <div class="anota__log" data-log aria-live="polite"></div>
      <div class="anota__chips" data-chips></div>
      <form class="anota__bar" data-bar autocomplete="off">
        <input class="anota__in" name="q" enterkeyhint="send" autocomplete="off" autocapitalize="sentences" placeholder="Escreva aqui…" aria-label="Escreva o que anotar">
        <button type="button" class="anota__mic" data-mic aria-label="Falar em vez de escrever">${MIC}</button>
        <button type="submit" class="anota__go" aria-label="Enviar">${ENVIA}</button>
      </form>`,
    onMount: (a) => {
      const el = a.el, log = el.querySelector('[data-log]'), chips = el.querySelector('[data-chips]'), form = el.querySelector('[data-bar]'), inp = form.q;
      const rola = () => { const f = () => { log.scrollTop = log.scrollHeight; }; f(); requestAnimationFrame(f); setTimeout(f, 260); };
      const bolha = (quem, texto) => {
        const b = document.createElement('div'); b.className = `anota__b anota__b--${quem}`;
        b.innerHTML = quem === 'eu' ? `<p>${esc(texto)}</p>` : `<img src="${SNH('acena')}" alt="" aria-hidden="true"><p>${esc(texto)}</p>`;
        log.appendChild(b); rola(); return b;
      };
      const opcoes = (lista) => {
        chips.innerHTML = (lista || []).map((o) => `<button type="button" class="anota__chip" data-op="${esc(o)}">${esc(o)}</button>`).join('');
      };
      // o Lembra "digitando" um instante antes de responder: a conversa fica natural sem atrasar
      const fala = (texto, ops) => new Promise((ok) => {
        if (!texto) { opcoes(ops); return ok(); }
        const d = document.createElement('div'); d.className = 'anota__b anota__b--lembra anota__b--dig'; d.innerHTML = `<img src="${SNH('acena')}" alt="" aria-hidden="true"><p><i></i><i></i><i></i></p>`; log.appendChild(d); rola();
        setTimeout(() => { d.remove(); bolha('lembra', texto); opcoes(ops); ok(); }, 380);
      });

      const avisoTxt = async (it) => {
        try {
          const push = await import('./avisos.js'), st = (await push.status()).state;
          if (st === 'on' || st === 'local') return { t: it.time ? 'Vou te avisar antes e na hora.' : 'Vou te lembrar no resumo das 8h desse dia.' };
          if (st === 'install') return { t: 'Pra eu te avisar no iPhone, instale o Lembra na Tela de Início (Compartilhar → Adicionar à Tela de Início).' };
          if (st === 'denied') return { t: 'Os avisos do Lembra estão desligados nos ajustes do celular, então ele fica só na agenda.' };
          if (st === 'unsupported') return { t: 'Está na sua agenda.' };
          return { t: 'Quer que eu te avise no celular na hora?', ativar: true };
        } catch { return { t: 'Está na sua agenda.' }; }
      };
      const grava = async (it) => {
        const ok = savePersonal({ ...it, note: '', remind: 'auto' });
        if (!ok) { await fala('Não consegui anotar agora. Tente de novo daqui a pouco.', []); return; }
        salvoId = ok.id; c = confirmado(c, ok);
        try { navigator.vibrate?.(12); } catch { /* ok */ }
        const av = await avisoTxt(ok);
        await fala(`Prontinho! Anotei: ${resumo(ok, todayKey())}. ${av.t}`, [...(av.ativar ? ['Ativar avisos'] : []), 'Desfazer', 'Abrir', 'Anotar outra']);
      };
      const atualiza = async (it) => {
        const cur = salvoId && personal.item(salvoId); if (!cur) return;
        const ok = savePersonal({ ...cur, date: it.date, time: it.time || null, repeat: it.repeat, ...(it.diaMes ? { diaMes: it.diaMes } : {}), ...(it.valor ? { valor: it.valor } : {}) });
        if (ok) c = confirmado(c, ok);
      };
      const desfaz = async () => {
        if (!salvoId) return;
        removePersonal(salvoId); salvoId = null; c = nova();
        await fala('Pronto, tirei da agenda. O que você quer anotar?', []);
      };

      const envia = async (texto) => {
        const t = String(texto || '').trim(); if (!t) return;
        opcoes([]); bolha('eu', t);
        const r = responde(c, t, todayKey()); c = r.c;
        if (r.desfazer) return desfaz();
        if (r.perguntaAssistente) { await fala(r.fala, r.opcoes); chips.dataset.pergunta = r.perguntaAssistente; return; }
        if (r.atualizar) { await atualiza(r.atualizar); return fala(r.fala, r.opcoes); }
        if (r.salvar) return grava(r.salvar);
        return fala(r.fala, r.opcoes);
      };
      form.onsubmit = (ev) => { ev.preventDefault(); const t = inp.value; inp.value = ''; envia(t); inp.focus(); };

      chips.onclick = async (ev) => {
        const b = ev.target.closest('[data-op]'); if (!b) return;
        const op = b.dataset.op;
        if (op === 'Desfazer') return desfaz();
        if (op === 'Abrir') { const id = salvoId; a.close(); if (id) import('./views/personal.js').then((m) => m.openPersonalEditor(id)); return; }
        if (op === 'Anotar outra') { opcoes([]); c = nova(); salvoId = null; await fala('O que mais?', []); inp.focus(); return; }
        if (op === 'Ativar avisos') {
          opcoes([]);
          const push = await import('./avisos.js'); const r = await push.enable().catch(() => ({ ok: false }));
          await fala(r.ok ? 'Avisos ligados! Vou te avisar na hora.' : r.reason === 'install' ? 'Pra eu te avisar no iPhone, instale o Lembra na Tela de Início primeiro.' : 'Não deu pra ligar os avisos agora. Você pode ligar em Ajustes → Avisos no celular.', ['Desfazer', 'Abrir', 'Anotar outra']);
          return;
        }
        if (op === 'Perguntar ao assistente') { const q = chips.dataset.pergunta || ''; a.close(); import('./views/assistant.js').then((m) => m.openAssistant(q)); return; }
        envia(op);
      };

      el.querySelector('[data-form-full]').onclick = () => {
        const it = c.item || {}; a.close();
        import('./views/personal.js').then((m) => (salvoId ? m.openPersonalEditor(salvoId) : m.openPersonalEditor(null, { title: it.title || '', date: it.date, time: it.time || '', cat: it.cat })));
      };

      // microfone (extra): onde o navegador reconhece voz, escreve na caixa e envia; no iPhone, abre o teclado com a dica
      const mic = el.querySelector('[data-mic]');
      let rec = null;
      mic.onclick = () => {
        if (!vozDoSite()) {
          inp.focus();
          toast(ehIos() ? 'Toque no 🎤 do teclado (embaixo) e fale. Eu entendo do mesmo jeito.' : 'Use o microfone do teclado e fale. Eu entendo do mesmo jeito.', { ms: 4200 });
          return;
        }
        if (rec) { try { rec.stop(); } catch { /* ok */ } return; }
        try {
          const R = Rec(); rec = new R(); rec.lang = 'pt-BR'; rec.interimResults = true; rec.maxAlternatives = 1;
          mic.classList.add('is-on'); inp.placeholder = 'Ouvindo… pode falar';
          let txt = '', ouviu = false;
          const vigia = setTimeout(() => { if (!ouviu) { try { rec.abort(); } catch { /* ok */ } } }, 6000);
          rec.onaudiostart = () => { ouviu = true; };
          rec.onresult = (e) => { ouviu = true; txt = Array.from(e.results).map((x) => x[0].transcript).join(''); inp.value = txt; };
          rec.onerror = () => { /* cai no onend */ };
          rec.onend = () => {
            clearTimeout(vigia); mic.classList.remove('is-on'); inp.placeholder = 'Escreva aqui…'; rec = null;
            if (txt.trim()) { inp.value = ''; envia(txt); } else { inp.focus(); toast('Não ouvi. Pode escrever ou usar o microfone do teclado.', { ms: 3500 }); }
          };
          rec.start();
        } catch { rec = null; mic.classList.remove('is-on'); inp.focus(); }
      };

      // iPhone: com o teclado aberto, a "janela visível" é só a parte de cima da tela. A conversa inteira passa a
      // ocupar exatamente essa parte (antes ela encolhia mas continuava presa no rodapé, atrás do teclado: a tela ficava
      // só com o fundo transparente). 4.1.1
      const vv = window.visualViewport, wrap = a.panel.parentElement;
      if (vv && wrap) {
        const ajusta = () => {
          if (!a.panel.isConnected) { vv.removeEventListener('resize', ajusta); vv.removeEventListener('scroll', ajusta); return; }
          const teclado = vv.height < window.innerHeight - 80;
          const h = Math.round(vv.height), top = Math.max(0, Math.round(vv.offsetTop));
          wrap.style.top = teclado ? `${top}px` : ''; wrap.style.bottom = teclado ? 'auto' : ''; wrap.style.height = teclado ? `${h}px` : '';
          a.panel.style.height = teclado ? `${Math.max(240, h - 6)}px` : ''; a.panel.style.maxHeight = a.panel.style.height;
          rola();
        };
        vv.addEventListener('resize', ajusta); vv.addEventListener('scroll', ajusta);
        [0, 120, 350, 700].forEach((ms) => setTimeout(ajusta, ms));
        // ao fechar o teclado no iPhone, a página às vezes fica rolada: volta para o lugar
        inp.addEventListener('blur', () => setTimeout(() => { if (ehIos() && !document.activeElement?.matches?.('input, textarea')) { try { window.scrollTo(0, 0); } catch { /* ok */ } ajusta(); } }, 60));
      }
      // começo: pergunta curta, exemplos para tocar, e a caixa já focada (o teclado abre junto com a tela)
      bolha('lembra', 'O que eu anoto pra você? Escreva do seu jeito.');
      if (primeira) envia(primeira); else opcoes(EXEMPLOS);
      try { inp.focus({ preventScroll: true }); } catch { /* ok */ }
      setTimeout(() => { if (document.activeElement !== inp) try { inp.focus({ preventScroll: true }); } catch { /* ok */ } }, 320);
    },
  });
  return api;
}
