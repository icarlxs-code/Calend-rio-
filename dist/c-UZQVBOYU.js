import{a as u}from"./c-IF67NZM4.js";import{c as m}from"./c-G7XGFJTF.js";import{B as i}from"./c-P4KSE2EZ.js";import{d}from"./c-MLALUX52.js";d();var c=null;function v({title:s="Marcado!",sub:o="",sound:f=!0,item:a=null}={}){if(typeof document>"u")return;document.querySelectorAll(".okfx").forEach(t=>t.remove()),clearTimeout(c);let r=window.__motion;if(a&&r&&r.pronto()){let t=document.createElement("div");t.className="okfx okfx--motion",t.setAttribute("role","status"),t.textContent=`${s} ${o}`,document.body.appendChild(t);let l=()=>t.remove();setTimeout(()=>{r.agendado({titulo:a.title||s,quando:o,dia:a.date,frase:m(a.title||"","c")}).catch(()=>{}).then(l)},240),c=setTimeout(l,6500);return}let e=document.createElement("div");e.className="okfx",e.setAttribute("role","status"),e.innerHTML=`<div class="okfx__card">
      <svg class="okfx__ring" viewBox="0 0 120 120" aria-hidden="true">
        <circle class="okfx__halo" cx="60" cy="60" r="50"/>
        <circle class="okfx__track" cx="60" cy="60" r="46"/>
        <circle class="okfx__prog" cx="60" cy="60" r="46"/>
        <path class="okfx__check" d="M40 61.5 54 75 81 46"/>
      </svg>
      <b class="okfx__t">${i(s)}</b>${o?`<small class="okfx__s">${i(o)}</small>`:""}
      <span class="okfx__brand">${u("simbolo",{h:18})}</span>
    </div>`,document.body.appendChild(e),requestAnimationFrame(()=>requestAnimationFrame(()=>e.classList.add("is-in"))),f&&import("./c-JSORNHN7.js").then(t=>t.softOk()).catch(()=>{});try{navigator.vibrate&&navigator.vibrate(12)}catch{}let n=()=>{e.classList.add("is-out"),setTimeout(()=>e.remove(),420)};c=setTimeout(n,1500),e.addEventListener("click",()=>{clearTimeout(c),n()})}export{v as a};
