import{q as c,u}from"./c-SQ2NLWHY.js";import{g as s,k as d}from"./c-QR3U2755.js";import{b as t}from"./c-R2JCPDRZ.js";import{d as l}from"./c-F7T4TESI.js";l();var p="lembra.iaConsent";function f(){let a=s.profile&&s.profile.iaConsent;if(a===!0||a===!1)return a;try{let e=localStorage.getItem(p);return e==="1"?!0:e==="0"?!1:null}catch{return null}}var C=()=>f()===!0;async function b(a){try{localStorage.setItem(p,a?"1":"0")}catch{}try{s.mode==="cloud"&&s.user&&await d({iaConsent:!!a,iaConsentAt:Date.now()})}catch{}}function I({motivo:a="usar o assistente"}={}){let e=f();return e!==null?Promise.resolve(e):new Promise(r=>{let n=!1,i=o=>{n||(n=!0,b(o),m.close(),r(o))},m=c({className:"sheet--dialog",onClose:()=>{n||(n=!0,r(!1))},html:`${u("Intelig\xEAncia artificial",{left:'<button class="btn-text" data-close>Fechar</button>'})}
      <div class="page page--sheet iacons">
        <p>Para ${a}, o Lembra usa intelig\xEAncia artificial. Antes, voc\xEA precisa saber:</p>
        <ul class="iacons__l">
          <li>${t("upload",16)}<span><b>O que \xE9 enviado:</b> a sua pergunta e s\xF3 o necess\xE1rio da agenda (t\xEDtulos, datas e hor\xE1rios dos compromissos, nomes dos grupos e a sua profiss\xE3o). Nunca senha, CPF ou fotos.</span></li>
          <li>${t("cloud",16)}<span><b>Para quem:</b> Cloudflare Workers AI (modelo Llama, da Meta), pelo nosso servidor. Quando dispon\xEDvel, tamb\xE9m a Anthropic (modelo Claude).</span></li>
          <li>${t("lock",16)}<span><b>Como:</b> a chave da IA fica no nosso servidor, a conversa vai criptografada e n\xE3o \xE9 usada para treinar modelos.</span></li>
          <li>${t("alert",16)}<span>A IA pode errar: confira antes de confirmar. Ela n\xE3o substitui orienta\xE7\xE3o m\xE9dica, jur\xEDdica ou financeira.</span></li>
        </ul>
        <button class="btn btn--primary btn--block" data-sim>Aceitar e continuar</button>
        <button class="btn btn--soft btn--block" data-nao>Agora n\xE3o</button>
        <p class="fhelp">Voc\xEA pode mudar isso quando quiser em Ajustes \u2192 Intelig\xEAncia artificial.</p>
      </div>`,onMount:o=>{o.el.querySelector("[data-sim]").onclick=()=>i(!0),o.el.querySelector("[data-nao]").onclick=()=>i(!1)}})})}export{f as a,C as b,b as c,I as d};
