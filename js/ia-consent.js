/* Consentimento para a inteligência artificial (exigência da Apple 5.1.2(i), do Google e da LGPD):
   antes do PRIMEIRO envio de qualquer dado para uma IA, a pessoa vê o que vai, para quem vai, e escolhe.
   A escolha fica guardada (no aparelho e na conta) e pode ser mudada em Ajustes a qualquer momento.
   Sem consentimento, nada vai para a IA: o assistente não abre, os títulos são arrumados só no aparelho
   e as mensagens automáticas usam frases prontas. */
import { store, saveUserProfile } from './store.js';
import { openSheet, sheetHead } from './components.js';
import { icon } from './icons.js';

const K = 'lembra.iaConsent';
export function iaStatus() {
  const p = store.profile && store.profile.iaConsent;
  if (p === true || p === false) return p;
  try { const v = localStorage.getItem(K); return v === '1' ? true : v === '0' ? false : null; } catch { return null; }
}
export const iaOk = () => iaStatus() === true;
export async function setIa(v) {
  try { localStorage.setItem(K, v ? '1' : '0'); } catch { /* ok */ }
  try { if (store.mode === 'cloud' && store.user) await saveUserProfile({ iaConsent: !!v, iaConsentAt: Date.now() }); } catch { /* ok */ }
}

/* pede (se ainda não respondeu). Resolve true/false. */
export function pedeIa({ motivo = 'usar o assistente' } = {}) {
  const s = iaStatus();
  if (s !== null) return Promise.resolve(s);
  return new Promise((res) => {
    let done = false;
    const fim = (v) => { if (done) return; done = true; setIa(v); a.close(); res(v); };
    const a = openSheet({
      className: 'sheet--dialog',
      onClose: () => { if (!done) { done = true; res(false); } },
      html: `${sheetHead('Inteligência artificial', { left: '<button class="btn-text" data-close>Fechar</button>' })}
      <div class="page page--sheet iacons">
        <p>Para ${motivo}, o Lembra usa inteligência artificial. Antes, você precisa saber:</p>
        <ul class="iacons__l">
          <li>${icon('upload', 16)}<span><b>O que é enviado:</b> a sua pergunta e só o necessário da agenda (títulos, datas e horários dos compromissos, nomes dos grupos e a sua profissão). Se você usar o Importar print, a imagem que você escolher. Nunca senha nem CPF. Dados de saúde só com uma permissão separada, dentro de Meu ciclo.</span></li>
          <li>${icon('cloud', 16)}<span><b>Para quem:</b> Cloudflare Workers AI (modelo Llama, da Meta), pelo nosso servidor. Quando disponível, também a Anthropic (modelo Claude).</span></li>
          <li>${icon('lock', 16)}<span><b>Como:</b> a chave da IA fica no nosso servidor, a conversa vai criptografada e não é usada para treinar modelos.</span></li>
          <li>${icon('alert', 16)}<span>A IA pode errar: confira antes de confirmar. Ela não substitui orientação médica, jurídica ou financeira.</span></li>
        </ul>
        <button class="btn btn--primary btn--block" data-sim>Aceitar e continuar</button>
        <button class="btn btn--soft btn--block" data-nao>Agora não</button>
        <p class="fhelp">Você pode mudar isso quando quiser em Ajustes → Inteligência artificial.</p>
      </div>`,
      onMount: (x) => { x.el.querySelector('[data-sim]').onclick = () => fim(true); x.el.querySelector('[data-nao]').onclick = () => fim(false); },
    });
  });
}

/* Dados de saúde (sintomas, método, ciclo) são sensíveis (LGPD art. 11): permissão própria, separada da geral,
   pedida só quando a pessoa toca em "Explicar com IA". Sem ela, nada de saúde sai do aparelho para a IA. */
const KS = 'lembra.iaSaude';
export function iaSaudeStatus() {
  const p = store.profile && store.profile.iaSaude;
  if (p === true || p === false) return p;
  try { const v = localStorage.getItem(KS); return v === '1' ? true : v === '0' ? false : null; } catch { return null; }
}
export const iaSaudeOk = () => iaOk() && iaSaudeStatus() === true;
export async function setIaSaude(v) {
  try { localStorage.setItem(KS, v ? '1' : '0'); } catch { /* ok */ }
  try { if (store.mode === 'cloud' && store.user) await saveUserProfile({ iaSaude: !!v, iaSaudeAt: Date.now() }); } catch { /* ok */ }
}
export function pedeIaSaude() {
  if (iaSaudeOk()) return Promise.resolve(true);
  return new Promise((res) => {
    let done = false;
    const fim = (v) => { if (done) return; done = true; setIaSaude(v); if (v) setIa(true); a.close(); res(v); };
    const a = openSheet({
      className: 'sheet--dialog',
      onClose: () => { if (!done) { done = true; res(false); } },
      html: `${sheetHead('Explicar com IA', { left: '<button class="btn-text" data-close>Fechar</button>' })}
      <div class="page page--sheet iacons">
        <p>Para explicar o seu quadro em palavras simples, o Lembra envia um resumo para uma inteligência artificial. Antes, você precisa saber:</p>
        <ul class="iacons__l">
          <li>${icon('upload', 16)}<span><b>O que é enviado:</b> os sintomas que você registrou (nome, intensidade e há quantos dias), se você está menstruando, a sua situação (por exemplo, tentando engravidar) e o método contraceptivo. Sem nome, e-mail, CPF ou datas de nascimento.</span></li>
          <li>${icon('cloud', 16)}<span><b>Para quem:</b> Cloudflare Workers AI (modelo Llama, da Meta), pelo nosso servidor. Quando disponível, também a Anthropic (modelo Claude).</span></li>
          <li>${icon('lock', 16)}<span><b>Como:</b> vai criptografado, não fica guardado no servidor e não é usado para treinar modelos.</span></li>
          <li>${icon('alert', 16)}<span>A explicação não é diagnóstico e não substitui consulta médica.</span></li>
        </ul>
        <button class="btn btn--primary btn--block" data-sim>Permitir e explicar</button>
        <button class="btn btn--soft btn--block" data-nao>Agora não</button>
        <p class="fhelp">Você pode desligar quando quiser em Ajustes → Inteligência artificial.</p>
      </div>`,
      onMount: (x) => { x.el.querySelector('[data-sim]').onclick = () => fim(true); x.el.querySelector('[data-nao]').onclick = () => fim(false); },
    });
  });
}

/* Botão visível de denunciar em todo texto gerado pela IA (política de conteúdo gerado por IA da Google Play). */
export const denunciaIaHtml = (origem) => `<button type="button" class="ia-report" data-ia-report="${String(origem || '').replace(/[^a-z0-9_-]/gi, '')}" aria-label="Denunciar esta resposta da IA">${icon('flag', 13)} Denunciar</button>`;
export async function denunciaIa(texto, origem = '') {
  const { confirmDialog, toast } = await import('./components.js');
  if (!(await confirmDialog({ title: 'Denunciar esta resposta?', text: 'Achou ofensiva, perigosa ou errada? O começo do texto vai para a nossa revisão.', ok: 'Denunciar' }))) return false;
  try { const { api } = await import('./avisos.js'); await api('/friends/report', { ws: '', owner: 'ia', id: '', motivo: `Resposta da IA${origem ? ` (${origem})` : ''}: ${String(texto || '').slice(0, 150)}` }); } catch { /* ok */ }
  toast('Obrigado! Vamos revisar essa resposta.');
  return true;
}
/* liga, dentro de root, todos os botões [data-ia-report]; pega o texto de [data-ia-texto] mais próximo */
export function ligaDenunciaIa(root, pegaTexto) {
  root?.querySelectorAll?.('[data-ia-report]').forEach((b) => {
    if (b.dataset.ligado) return; b.dataset.ligado = '1';
    b.addEventListener('click', (e) => { e.preventDefault(); e.stopPropagation(); const t = pegaTexto ? pegaTexto(b) : (b.closest('[data-ia-box]')?.querySelector('[data-ia-texto]')?.textContent || ''); denunciaIa(t, b.dataset.iaReport); });
  });
}
