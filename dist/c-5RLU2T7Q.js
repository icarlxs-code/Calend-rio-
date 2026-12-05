import{b as d}from"./c-PX7GAL3W.js";import{a as b}from"./c-AQ2ADUWO.js";import{a as y}from"./c-KQWVQMBI.js";import{B as o,C as k,E as w,c as h,d as m,e as f,g as x,h as D,m as L,s as S,v as M}from"./c-TIOICNZZ.js";var e={data:null,tab:"proximos",month:x(m()),sel:m()};function U(s,a,{canGoBack:p=!1,preview:$=!1}={}){if(e.data=a,e.tab="proximos",!$){document.title=`${a.company.name} \xB7 Cronograma`;let n=document.querySelector('meta[name="theme-color"]');n&&n.setAttribute("content",a.company.color),document.body.classList.add("is-client")}let i=()=>{s.innerHTML=A(p),s.querySelectorAll("[data-c]").forEach(n=>n.onclick=()=>{let r=n.dataset.c;if(r==="tab"&&(e.tab=n.dataset.v),r==="month"&&(e.month=D(e.month,Number(n.dataset.v))),r==="sel"&&(e.sel=n.dataset.v),r==="back"){location.hash="",location.reload();return}i()})};i()}function X(s,a){document.body.classList.add("is-client"),s.innerHTML=`<div class="client-error">${d("link",36)}<h2>Link indispon\xEDvel</h2><p>${o(a)}</p></div>`}function T(s,a){return s.logo?`<span class="logo logo--img" style="--s:${a}px;--r:${Math.round(a*.28)}px"><img src="${o(s.logo)}" alt=""></span>`:`<span class="logo" style="--s:${a}px;--r:${Math.round(a*.28)}px;background:#fff;color:${s.color}">${o(k(s.name))}</span>`}function A(s){let{company:a,events:p,updatedAt:$}=e.data,i=m(),n=a.color||"#333",r=p.filter(t=>t.date>=i).sort((t,c)=>(t.date+(t.time||"99")).localeCompare(c.date+(c.time||"99"))),u=t=>{let c=h(t);return f(t,-((c.getDay()+6)%7))},g="",_="",C=r.map(t=>{let c="",l=u(t.date);if(l!==g&&(g=l,c+=`<h2 class="crx__sem">${l===u(i)?"Esta semana":l===f(u(i),7)?"Pr\xF3xima semana":`Semana de ${o(S(l))}`}</h2>`),t.date!==_){_=t.date;let E=h(t.date);c+=`<div class="crx__dia${t.date===i?" is-hoje":""}"><b>${E.getDate()}</b><span>${o(M(t.date))}</span></div>`}let v=y[t.type]||y.outro;return c+`<article class="crx__item">
      <time>${t.time?L(t.time):"Dia todo"}</time>
      <div><small>${o(v.label)}</small><h3>${o(t.title||v.label)}</h3>${t.description?`<p>${o(t.description)}</p>`:""}${t.location?`<p class="crx__loc">${d("pin",13)} ${o(t.location)}</p>`:""}</div>
    </article>`}).join("");return`
  <div class="crx" style="--cc:${n};--cc-on:${w(n)}">
    <header class="crx__top">
      ${s?`<button class="crx__back" data-c="back">${d("left",16)} Voltar ao app</button>`:""}
      ${T(a,52)}
      <div><h1>${o(a.name)}</h1><p>Cronograma${a.instagram?` \xB7 @${o(a.instagram)}`:""}</p></div>
    </header>
    <main class="crx__body">
      ${C||`<div class="crx__vazio">${d("calendar",28)}<h3>Nada programado ainda</h3><p>Assim que o cronograma for montado, ele aparece aqui.</p></div>`}
    </main>
    <footer class="crx__pe">Atualizado em ${new Date($||Date.now()).toLocaleString("pt-BR",{day:"2-digit",month:"2-digit",hour:"2-digit",minute:"2-digit"})} \xB7 ${o(b.appName)}</footer>
  </div>`}export{U as a,X as b};
