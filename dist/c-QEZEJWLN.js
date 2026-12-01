import{a as Ue,b as We}from"./c-IST5DRXA.js";import{a as Qe,b as Ye}from"./c-BTXQSPXM.js";import{a as Ze,c as $e,g as et}from"./c-VOKE4DST.js";import{a as Xe}from"./c-FQ3DTYVO.js";import{a as M}from"./c-3OASPHKA.js";import{e as ee,g as te}from"./c-4ITXZX5L.js";import{b as ve,c as Ke,d as W,e as Z,f as fe}from"./c-5FDWDQIT.js";import{g as Ge}from"./c-GZU47HV3.js";import{D as tt}from"./c-JT7LKEK4.js";import{a as me}from"./c-YF5EGI3Q.js";import{a as Ve}from"./c-5E4W3UNJ.js";import{d as Je}from"./c-PRIJR5BU.js";import{a as Re,b as He,c as ze,d as U,h as Y,j as A,k as Be,m as Fe,n as pe,p as ue,q as j,u as N,v as k,w as D,x as H}from"./c-DXFJOPCF.js";import{b as d}from"./c-6LZWOCXP.js";import{a as le,b as Ae,d as Le,e as Oe,g as s}from"./c-X73MOKE5.js";import{c as Pe}from"./c-CIEJVWQB.js";import{a as _e}from"./c-AQ2ADUWO.js";import{a as g,b as V,c as _,e as je,f as E,h as ie,i as J,j as Ne,l as S,n as De,o as re,p as ce,q as Q,r as Me,s as de,t as X}from"./c-HZYZIWRI.js";import{B as c,D as F,G as Te,c as G,d as T,e as q,f as Se,g as xe,k as Ee,l as qe,m as P,r as Ce,t as Ie,u as B,v as R,w as ne,z as O}from"./c-MPTN5RTT.js";var dt={Empresa:"Pura Vida",Local:"Hospital Santa Clara",Turma:"9\xBA ano B",Obra:"Residencial Aurora",Cliente:"Maria Silva",Setor:"Linha de produ\xE7\xE3o 2",Unidade:"3\xBA Batalh\xE3o",Projeto:"Novo site",Plataforma:"iFood",\u00C1rea:"Talh\xE3o 3",Mat\u00E9ria:"Matem\xE1tica"};function Nt(){let a=s.companiesSorted(),e=T(),i=Se(e),n=q(i,6);return`
  <header class="hdr">
    <div class="hdr__row">
      <div class="hdr__titles"><p class="hdr__eyebrow">${a.length} ${a.length===1?S(!1,!0):S(!0,!0)}</p><h1>${S(!0)}</h1></div>
      <div class="hdr__actions"><button class="btn btn--primary btn--sm" data-action="new-company">${d("plus",16)} ${J()}</button></div>
    </div>
  </header>
  <div class="page">
    ${a.length?"":ue(`${Ne()} ${S(!1,!0)} ainda`,`Cadastre ${_.entity.hint} com nome, cor e foto. Assim cada compromisso fica organizado no lugar certo.`,`<button class="btn btn--primary" data-action="new-company">${d("plus",18)} Cadastrar ${S(!1,!0)}</button>`)}
    <div class="colist">
      ${a.map(t=>{let o=s.eventsBetween(i,n,{companyId:t.id}),u=s.state.events.filter(r=>r.companyId===t.id&&r.date>=e&&r.status!=="feito").sort((r,l)=>(r.date+r.time).localeCompare(l.date+l.time))[0];return`<button class="cocard" style="--cc:${t.color};--cc-soft:${F(t.color,.1)}" data-action="open-company" data-id="${t.id}">
          <div class="cocard__top">
            ${A(t,48)}
            <div class="cocard__name"><strong>${c(t.name)}</strong><small>${u?`<b>${c(B(u.date))}${u.time?" "+u.time:""}</b> \xB7 ${c(u.title||g[u.type].label)}`:"Nada agendado"}</small></div>${o.length?`<em class="cocard__n" title="nesta semana">${o.length}</em>`:""}
            ${d("right",18,"muted")}
          </div>
        </button>`}).join("")}
    </div>
  </div>`}function Dt(a){let e=j({className:"sheet--tall",html:at(a),onMount:i=>pt(i,a)});e.refresh=()=>s.company(a)?e.set(at(a)):e.close()}function at(a){let e=s.company(a);if(!e)return"";let i=T(),n=xe(i),t=s.eventsBetween(`${n}-01`,`${n}-31`,{companyId:a}),o=s.eventsBetween(i,q(i,30),{companyId:a}),u=s.eventsBetween(q(i,-14),q(i,-1),{companyId:a}).reverse(),r=b=>t.filter(f=>b.includes(f.type)).length,l=t.filter(b=>b.status==="feito").length,m="",$=o.map(b=>{let f=b.date!==m?`<h4 class="dayhead">${c(R(b.date))}</h4>`:"";return m=b.date,f+pe(b)}).join("");return`
  ${N("",{left:s.canEdit("companies",e)?`<button class="btn-text btn-text--danger" data-act="delete">${d("trash",16)} Excluir</button>`:"",right:s.canEdit("companies",e)?'<button class="btn-text" data-act="edit">Editar</button>':""})}
  <div class="cohero" style="--cc:${e.color};--cc-soft:${F(e.color,.14)}">
    ${A(e,72,20)}
    <h2>${c(e.name)}</h2>
    ${e.instagram?`<a class="cohero__ig" href="https://instagram.com/${encodeURIComponent(e.instagram)}" target="_blank" rel="noopener">${d("insta",14)} @${c(e.instagram)}</a>`:""}
    <div class="cohero__btns">
      <button class="btn btn--primary btn--sm" data-act="new">${d("plus",16)} Evento</button>
      <button class="btn btn--soft btn--sm" data-act="share">${d("link",16)} Link do cliente</button>
      <button class="btn btn--soft btn--sm" data-act="clientview">${d("eye",16)} Ver como cliente</button>
    </div>
  </div>

  <div class="page page--sheet">
    <section class="block">
      <h2 class="block__title">${c(Ie(n))}</h2>
      <div class="mstats mstats--5">
        <div><b>${r(["feed","carrossel"])}</b><span>feed</span></div>
        <div><b>${r(["reels"])}</b><span>reels</span></div>
        <div><b>${r(["story"])}</b><span>stories</span></div>
        <div><b>${r(["captacao"])}</b><span>capta\xE7\xF5es</span></div>
        <div><b>${t.length?Math.round(l/t.length*100):0}%</b><span>feito</span></div>
      </div>
    </section>

    ${e.pagamento?.valor?`<button class="cpaycard" data-act="fin">${d("cash",18)}<span><b>Voc\xEA recebe ${c(Ze(e.pagamento.valor))}</b><small>${c($e[e.pagamento.freq]||"Todo m\xEAs")}${e.pagamento.freq==="avulso"?"":` \xB7 dia ${e.pagamento.dia}${e.pagamento.freq==="quinzenal"?` e ${e.pagamento.dia2}`:""}`} \xB7 s\xF3 voc\xEA v\xEA</small></span>${d("right",16)}</button>`:""}
    ${e.address||e.contact||e.notes?`<ul class="rows">
      ${e.address?`<li><span class="rows__k">${d("pin",16)} Endere\xE7o</span><a class="rows__v link" href="https://maps.apple.com/?q=${encodeURIComponent(e.address)}" target="_blank" rel="noopener">${c(e.address)}</a></li>`:""}
      ${e.contact?`<li><span class="rows__k">${d("user",16)} Contato</span><span class="rows__v">${c(e.contact)}</span></li>`:""}
      ${e.notes?`<li><span class="rows__k">${d("note",16)} Observa\xE7\xF5es</span><span class="rows__v">${c(e.notes)}</span></li>`:""}
    </ul>`:""}

    <section class="block">
      <h2 class="block__title">Pr\xF3ximos 30 dias</h2>
      ${$||ue("Nada agendado","Toque em + para marcar o primeiro compromisso aqui.")}
    </section>

    ${u.length?`<section class="block">
      <h2 class="block__title">\xDAltimas 2 semanas</h2>
      ${u.map(b=>pe(b,{showDate:!0,compact:!0})).join("")}
    </section>`:""}
    ${s.canEdit("companies",e)?`<button type="button" class="btn btn--danger-soft btn--block" data-act="delete2">${d("trash",18)} Excluir ${S(!1,!0)}</button>`:""}
  </div>`}function pt(a,e){let i=a.el;(i.querySelector('[data-act="edit"]')||{}).onclick=()=>he(e),i.querySelector('[data-act="new"]').onclick=async()=>{let{openEventEditor:t}=await import("./c-Q4WXP73U.js");t({companyId:e})};let n=(t,o)=>{let u=i.querySelector(`[data-act="${t}"]`);u&&(u.onclick=o)};n("share",()=>ge(e)),n("clientview",()=>ut(e)),n("delete",()=>be(e,{onDone:()=>a.close()})),n("fin",()=>et()),n("delete2",()=>be(e,{onDone:()=>a.close()}))}async function be(a,{onDone:e}={}){let i=s.company(a);if(!i)return!1;let n=s.state.events.filter(r=>r.companyId===a);if(!await D({title:`Excluir ${i.name}?`,text:n.length?`${n.length===1?"O compromisso daqui vai":`Os ${n.length} compromissos daqui v\xE3o`} junto para a lixeira por 24 horas. O link do cliente deixa de funcionar.`:"Vai para a lixeira por 24 horas. O link do cliente deixa de funcionar.",html:n.length?te([...n].sort((r,l)=>r.date<l.date?-1:1)):"",ok:"Excluir",danger:!0}))return!1;let o=s.company(a);if(!o)return!1;if(!s.canEdit("companies",o))return s._denied("companies",o),!1;let u=Pe();return n.length&&await s.removeMany("events",n.map(r=>r.id),{via:"empresa",lote:u}),await s.remove("companies",a,{via:"empresa",lote:u}),e&&e(),ee(u,`${i.name} exclu\xEDda${n.length?` com ${n.length} ${n.length===1?"compromisso":"compromissos"}`:""}`),!0}function he(a=null,e=null){let i=a?s.company(a):null,n=s.state.companies.map(r=>r.color),t=i?{...i}:{id:O("c_"),name:"",color:Q.find(r=>!n.includes(r))||Q[0],logo:null,instagram:"",address:"",contact:"",notes:"",shareToken:null},o=()=>`
    ${N(i?`Editar ${S(!1,!0)}`:`${J()} ${S(!1,!0)}`,{left:'<button class="btn-text" data-close>Cancelar</button>',right:'<button class="btn btn--primary btn--sm" data-save>Salvar</button>'})}
    <form class="form" onsubmit="return false">
      <div class="logopick">
        <div data-preview>${A({...t,name:t.name||"?"},88,24)}</div>
        <div class="logopick__btns">
          <label class="btn btn--soft btn--sm">${d("image",16)} ${t.logo?"Trocar logo":"Enviar logomarca"}<input type="file" accept="image/*" data-file hidden></label>
          ${t.logo?'<button type="button" class="btn-text btn-text--sm" data-rmlogo>Remover logo</button>':'<p class="fhelp">Opcional. Sem logo, usamos as iniciais na cor escolhida.</p>'}
        </div>
      </div>
      <div class="fgroup">
        <label class="flabel" for="c-name">Nome (${c(_.entity.hint)})</label>
        <input id="c-name" class="input" name="name" value="${c(t.name)}" placeholder="Ex.: ${c(dt[_.entity.one]||"Pura Vida")}" autocomplete="off" maxlength="60">
      </div>
      <div class="fgroup">
        <label class="flabel">Cor no calend\xE1rio</label>
        <div class="palette">
          ${Q.map(r=>`<button type="button" class="swatch${t.color===r?" is-on":""}" style="background:${r}" data-color="${r}" aria-label="Cor ${r}">${d("check",16)}</button>`).join("")}
          <label class="swatch swatch--custom" title="Outra cor"><input type="color" value="${t.color}" data-customcolor>${d("plus",16)}</label>
        </div>
      </div>
      <div class="fgroup"${E()?"":" hidden"}>
        <label class="flabel" for="c-ig">Instagram</label>
        <div class="input-prefix"><span>@</span><input id="c-ig" class="input" name="instagram" value="${c(t.instagram||"")}" placeholder="usuario" autocomplete="off" autocapitalize="none"></div>
      </div>
      <div class="fgroup"${s.team.length>1?"":" hidden"}>
        <label class="flabel">Notifica\xE7\xF5es daqui v\xE3o para</label>
        <div class="seg seg--notify">${[["",s.team.length===2?"Os dois":"Todos"],...s.team.map(r=>[r.id,r.name])].map(([r,l])=>`<button type="button" class="seg__btn${(t.notifyOnly||"")===r?" is-on":""}" data-only="${r}">${c(l)}</button>`).join("")}</div>
        <p class="fhelp">${E()?"Avisos, lembretes, \u201CJ\xE1 postou?\u201D, cobran\xE7as de atraso e dicas desta empresa":`Avisos, lembretes e cobran\xE7as de atraso ${ie()?"desta":"deste"} ${c(S(!1,!0))}`} chegam s\xF3 para quem estiver marcado.</p>
      </div>
      <div class="fgroup cpay">
        <label class="flabel">${d("cash",14)} Quanto ${ie()?"essa":"esse"} ${c(_.entity.one||"cliente")} me paga <small>(s\xF3 voc\xEA v\xEA)</small></label>
        <div class="row2"><input class="input" name="payValor" inputmode="decimal" placeholder="R$ 0,00" value="${t.pagamento?.valor?c(String(t.pagamento.valor).replace(".",",")):""}">
          <select class="input" name="payFreq">${Object.entries($e).map(([r,l])=>`<option value="${r}"${(t.pagamento?.freq||"mensal")===r?" selected":""}>${l}</option>`).join("")}</select></div>
        <div class="row2 cpay__dias"><div><label class="flabel">Dia do pagamento</label><input class="input" name="payDia" type="number" min="1" max="31" placeholder="Ex.: 15" value="${c(String(t.pagamento?.dia||""))}"></div>
          <div><label class="flabel">2\xBA dia (quinzenal) / data (freela)</label><input class="input" name="payDia2" placeholder="Ex.: 30 ou 20/12" value="${c(t.pagamento?.freq==="avulso"&&t.pagamento?.data?t.pagamento.data.split("-").reverse().slice(0,2).join("/"):String(t.pagamento?.dia2||""))}"></div></div>
        <p class="fhelp">Entra sozinho no Financeiro e o Lembra avisa no dia. O cliente n\xE3o v\xEA nada disso.</p>
      </div>
      <div class="fgroup"${E()?"":" hidden"}>
        <label class="flabel" for="c-niche">O que a empresa faz (para as dicas)</label>
        <input id="c-niche" class="input" name="niche" value="${c(t.niche||Ye(t))}" placeholder="Ex.: hamburgueria artesanal, loja de roupas femininas" autocomplete="off" maxlength="160">
      </div>
      <div class="fgroup">
        <label class="flabel" for="c-addr">Endere\xE7o</label>
        <input id="c-addr" class="input" name="address" value="${c(t.address||"")}" placeholder="Rua, n\xFAmero \u2013 bairro" autocomplete="off">
      </div>
      <div class="fgroup">
        <label class="flabel" for="c-contact">Contato</label>
        <input id="c-contact" class="input" name="contact" value="${c(t.contact||"")}" placeholder="${E()?"Nome e WhatsApp do respons\xE1vel":"Telefone, respons\xE1vel, hor\xE1rio\u2026"}" autocomplete="off">
      </div>
      <div class="fgroup">
        <label class="flabel" for="c-notes">${E()?"Observa\xE7\xF5es internas":"Observa\xE7\xF5es"}</label>
        <textarea id="c-notes" class="input" name="notes" rows="3" placeholder="${E()?"Tom de voz, o que evitar, prefer\xEAncias\u2026":"Tudo o que voc\xEA precisa lembrar sobre esse lugar\u2026"}">${c(t.notes||"")}</textarea>
      </div>
      ${i?`<button type="button" class="btn btn--danger-soft btn--block" data-delete>${d("trash",18)} Excluir ${S(!1,!0)}</button>`:""}
      <div class="form__spacer"></div>
    </form>`,u=r=>{let l=r.el,m=l.querySelector("form"),$=()=>{t.name=m.name.value.trim(),t.instagram=m.instagram.value.trim().replace(/^@/,""),t.niche=m.niche.value.trim(),t.notifyOnly=l.querySelector("[data-only].is-on")?.dataset.only||null,t.address=m.address.value.trim(),t.contact=m.contact.value.trim(),t.notes=m.notes.value.trim();let w=Ve(m.payValor.value),p=m.payFreq.value,v=Math.min(31,Math.max(1,parseInt(m.payDia.value,10)||0))||null,h=m.payDia2.value.trim();if(w>0){let x={...t.pagamento||{},valor:w,freq:p,dia:v||5};if(p==="quinzenal"&&(x.dia2=Math.min(31,parseInt(h,10)||30)),p==="avulso"){let y=/^(\d{1,2})\/(\d{1,2})(?:\/(\d{2,4}))?$/.exec(h),C=T();x.data=y?`${y[3]?y[3].length===2?"20"+y[3]:y[3]:C.slice(0,4)}-${y[2].padStart(2,"0")}-${y[1].padStart(2,"0")}`:`${C.slice(0,8)}${String(v||Number(C.slice(8))).padStart(2,"0")}`}x.desde||(x.desde=T().slice(0,8)+"01"),t.pagamento=x}else delete t.pagamento},b=()=>l.querySelector("[data-preview]").innerHTML=A({...t,name:m.name.value||"?"},88,24);m.name.addEventListener("input",b),l.querySelectorAll("[data-only]").forEach(w=>w.onclick=()=>l.querySelectorAll("[data-only]").forEach(p=>p.classList.toggle("is-on",p===w))),l.querySelectorAll("[data-color]").forEach(w=>w.onclick=()=>{t.color=w.dataset.color,l.querySelectorAll("[data-color]").forEach(p=>p.classList.toggle("is-on",p===w)),b()}),l.querySelector("[data-customcolor]").oninput=w=>{t.color=w.target.value,l.querySelectorAll("[data-color]").forEach(p=>p.classList.remove("is-on")),b()},l.querySelector("[data-file]").onchange=async w=>{let p=w.target.files[0];if(p)try{$(),t.logo=await Te(p,160),r.set(o())}catch{k("N\xE3o foi poss\xEDvel ler essa imagem")}};let f=l.querySelector("[data-rmlogo]");f&&(f.onclick=()=>{$(),t.logo=null,r.set(o())});let z=l.querySelector("[data-delete]");z&&(z.onclick=()=>be(t.id,{onDone:()=>r.close()})),l.querySelector("[data-save]").onclick=async()=>{if($(),!t.name)return m.name.focus(),k("Digite o nome");await s.upsert("companies",{...t}),r.close(),k(i?"Atualizado":"Cadastrado"),e&&e(s.company(t.id))}};j({className:"sheet--tall",html:o(),onMount:u})}async function ge(a){let e=s.company(a),i=s.mode==="cloud",n="";i?(await s.ensureShareToken(e),await s.publishCompany(a),n=Le(s.company(a).shareToken)):n=Oe(await Ae(le(e,s.state.events,{maxFuture:90})));let t=`
    ${N("Link do cliente")}
    <div class="share">
      <div class="share__co">${A(e,56)}<div><strong>${c(e.name)}</strong><small>v\xEA somente o pr\xF3prio cronograma</small></div></div>
      <ul class="checks">
        <li>${d("check",16)} Somente os eventos da ${c(e.name)}</li>
        <li>${d("check",16)} Sem notas internas e sem outras empresas</li>
        <li>${d("check",16)} Somente leitura: o cliente n\xE3o consegue alterar nada</li>
        <li>${d(i?"check":"alert",16)} ${i?"Sempre atualizado: tudo que voc\xEAs mudarem aparece para o cliente":"Foto do cronograma atual (pr\xF3ximos 90 dias). Quando mudar algo, envie o link de novo"}</li>
      </ul>
      <div class="share__link"><input readonly value="${c(n)}" data-link></div>
      <div class="share__btns">
        <button class="btn btn--primary btn--block" data-sharebtn>${d("share",18)} Enviar para o cliente</button>
        <button class="btn btn--soft btn--block" data-copy>${d("copy",18)} Copiar link</button>
        <a class="btn btn--ghost btn--block" href="${c(n)}" target="_blank" rel="noopener">${d("eye",18)} Ver como o cliente v\xEA</a>
      </div>
      ${i?'<button class="btn-text btn-text--sm btn-text--danger" data-revoke>Gerar novo link (o antigo para de funcionar)</button>':'<p class="fhelp">Dica: ative a sincroniza\xE7\xE3o na nuvem (Ajustes) para o link ficar sempre atualizado automaticamente.</p>'}
    </div>`;j({html:t,onMount:o=>{let u=o.el;u.querySelector("[data-copy]").onclick=async()=>{try{await navigator.clipboard.writeText(n),k("Link copiado")}catch{u.querySelector("[data-link]").select(),k("Selecione e copie o link")}},u.querySelector("[data-sharebtn]").onclick=async()=>{let l=`Ol\xE1! Este \xE9 o cronograma de conte\xFAdo da ${e.name}. Por aqui voc\xEAs acompanham tudo o que est\xE1 planejado: posts, stories, reels e capta\xE7\xF5es.`;if(navigator.share)try{await navigator.share({title:`Cronograma \xB7 ${e.name}`,text:l,url:n})}catch{}else await navigator.clipboard?.writeText(`${l}
${n}`),k("Mensagem copiada")};let r=u.querySelector("[data-revoke]");r&&(r.onclick=async()=>{await D({title:"Gerar um novo link?",text:"Quem tiver o link antigo n\xE3o conseguir\xE1 mais ver o cronograma.",ok:"Gerar novo link",danger:!0})&&(await s.regenerateShareToken(s.company(a)),o.close(),ge(a))})}})}async function ut(a){let e=s.company(a);if(!e)return;let{showClient:i}=await import("./c-6Y7RZ2U3.js"),{sanitizePayload:n}=await import("./c-IEAZQ4AP.js"),t=n(le(e,s.state.events)),o=document.createElement("div");o.className="client-preview",o.innerHTML=`<div class="client-preview__bar"><button class="btn btn--soft btn--sm" data-closepv>${d("left",16)} Voltar</button><span>Assim o cliente v\xEA</span><button class="btn btn--primary btn--sm" data-sendpv>${d("share",16)} Enviar</button></div><div class="client-preview__body"></div>`,document.body.appendChild(o),document.body.classList.add("has-sheet"),i(o.querySelector(".client-preview__body"),t,{canGoBack:!1,preview:!0});let u=()=>{o.remove(),document.body.classList.toggle("has-sheet",!!document.querySelector(".sheet-wrap"))};o.querySelector("[data-closepv]").onclick=u,o.querySelector("[data-sendpv]").onclick=()=>{u(),ge(a)}}function na(a){let e=j({html:st(a),className:"sheet--tall",onMount:i=>mt(i,a)});e.refresh=()=>{if(!s.event(a))return e.close();e.set(st(a))}}function st(a){let e=s.event(a);if(!e)return"";let i=s.company(e.companyId),n=i?.color||"#666",t=de.find(l=>l.v===(e.reminder??30)),o=e.seriesId?s.state.events.filter(l=>l.seriesId===e.seriesId).length:0,u=s.canEdit("events",e),r=s.member(s.ownerOf("events",e))?.name||"o parceiro";return`
  ${N("",{right:u?'<button class="btn-text" data-act="edit">Editar</button>':""})}
  <div class="detail">
    <div class="detail__hero" style="--cc:${n};--cc-soft:${F(n,.12)}">
      <div class="detail__co">${A(i,40)}<div><strong>${c(i?.name||"Sem "+S(!1,!0))}</strong>${i?.instagram?`<small>@${c(i.instagram)}</small>`:""}</div>${Be(e.type,{solid:!0})}</div>
      <h2><span class="pfrow">${ze(e,24)}</span>${c(e.title||g[e.type].label)}</h2>
      <p class="detail__when">${d("calendar",15)} ${c(B(e.date))}, ${c(Ce(e.date).split(", ")[1])} \xB7 ${d("clock",15)} ${c(Fe(e))}</p>
    </div>

    ${u?"":`<p class="detail__lock">${d("eye",14)} Cadastrado por ${c(r)} \u2014 ${s.canComplete(e)?"voc\xEA \xE9 respons\xE1vel: pode marcar o andamento, mas n\xE3o editar.":"voc\xEA s\xF3 pode ver. Use \u201CDuplicar\u201D para criar uma c\xF3pia sua."}</p>`}
    <div class="seg seg--status"${u||s.canComplete(e)?"":" hidden"}>
      ${ce.map(l=>`<button class="seg__btn${e.status===l?" is-on":""} st-${l}" data-status="${l}">${l==="feito"?d("check",14):""}${re[l].label}</button>`).join("")}
    </div>

    ${e.status==="feito"&&(e.assignees||[]).concat(e.createdBy).includes(s.me)&&s.mode==="cloud"?`<button class="storybtn" data-act="story"><span class="storybtn__ic">${d("camera",20)}</span>${(()=>{let l=tt("w",`e:${e.id}`);return l.ja?"<span><b>Postar outro story</b><small>O b\xF4nus dessa voc\xEA j\xE1 ganhou \u2714\uFE0F \xB7 some em 24 h</small></span></button>":`<span><b>Postar story do que voc\xEA fez</b><small>${l.got?`+${l.total} XP agora`:"Foto tirada agora"}${l.badges[0]?` \xB7 desbloqueia \u201C${c(l.badges[0].name())}\u201D`:l.lv1>l.lv0?` \xB7 sobe pro n\xEDvel ${l.lv1}`:" \xB7 XP em dobro"} \xB7 some em 24 h</small></span><i class="storybtn__x2">2\xD7</i></button>`})()}`:""}
    <ul class="rows">
      ${oe()?"":`<li><span class="rows__k">${d("users",16)} Respons\xE1vel</span><span class="rows__v">${(e.assignees||[]).map(l=>U(l,22)).join("")} ${c(Y(e.assignees))}</span></li>`}
      ${e.location?`<li><span class="rows__k">${d("pin",16)} Local</span><a class="rows__v link" href="https://maps.apple.com/?q=${encodeURIComponent(e.location)}" target="_blank" rel="noopener">${c(e.location)}</a></li>`:""}
      ${g[e.type].kind!=="post"||e.duration?`<li><span class="rows__k">${d("clock",16)} Dura\xE7\xE3o</span><span class="rows__v">${c(ne(De(e)))}</span></li>`:""}
      <li><span class="rows__k">${d("bell",16)} Lembrete</span><span class="rows__v">${c(t?.label||"\u2014")}</span></li>
      ${o?`<li><span class="rows__k">${d("repeat",16)} Repeti\xE7\xE3o</span><span class="rows__v">${o} eventos na s\xE9rie</span></li>`:""}
      ${_.clientLike?`<li><span class="rows__k">${d(e.visibleToClient===!1?"eyeoff":"eye",16)} Cliente</span><span class="rows__v">${e.visibleToClient===!1?"N\xE3o aparece para o cliente":"Aparece no link do cliente"}</span></li>`:""}
    </ul>

    ${e.description?`<div class="textbox"><h4>${c(_.form.desc[0])}</h4><p>${c(e.description)}</p></div>`:""}
    ${e.internalNote?`<div class="textbox textbox--note"><h4>${d("eyeoff",13)} ${c(_.form.note[0])} (${it()})</h4><p>${c(e.internalNote)}</p></div>`:""}

    <div class="actions">
      <button data-act="ics">${d("bell",20)}<span>Lembrete no iPhone</span></button>
      ${u?`<button data-act="tomorrow">${d("right",20)}<span>Passar p/ amanh\xE3</span></button>`:""}
      <button data-act="dup">${d("copy",20)}<span>Duplicar</span></button>
      ${u?`<button data-act="del" class="is-danger">${d("trash",20)}<span>Excluir</span></button>`:""}
    </div>
    <p class="detail__meta">Criado por ${c(s.member(e.createdBy)?.name||"\u2014")}${e.updatedAt?" \xB7 atualizado "+new Date(e.updatedAt).toLocaleString("pt-BR",{day:"2-digit",month:"2-digit",hour:"2-digit",minute:"2-digit"}):""}</p>
  </div>`}function mt(a,e){let i=a.el;i.querySelectorAll("[data-status]").forEach(t=>t.onclick=async()=>{let o=s.event(e),u=t.getBoundingClientRect();if(await s.upsert("events",{...o,status:t.dataset.status}),t.dataset.status==="feito"&&o.status!=="feito"&&s.event(e)?.status==="feito"){let r=o.date===T()?s.eventsOn(o.date,{person:s.me}).filter(l=>l.status!=="feito").length:null;k(Je({el:u,left:r}))}});let n=(t,o)=>{let u=i.querySelector(`[data-act="${t}"]`);u&&(u.onclick=o)};n("edit",()=>ot({id:e})),n("story",()=>{let t=s.event(e);Ge({title:t.title||g[t.type]?.label||"",ref:`e:${e}`,kind:"w"})}),n("dup",async()=>{let o={...s.event(e),id:O("e_"),status:"pendente",seriesId:null,createdAt:null,createdBy:null};await s.upsert("events",o),a.close(),k(`${se()} duplicado`),ot({id:o.id})}),n("tomorrow",async()=>{let t=s.event(e);await bt(t,{date:q(t.date,1)})&&(await s.upsert("events",{...t,date:q(t.date,1)}),k("Movido para "+B(q(t.date,1)).toLowerCase(),{action:"Desfazer",onAction:()=>s.upsert("events",{...s.event(e),date:t.date})}))}),n("ics",()=>{let t=s.event(e);Qe([t],`${g[t.type].label}-${t.date}.ics`,_e.appName)}),n("del",()=>lt(e,a))}async function lt(a,e){let i=s.event(a),n=[a];if(i.seriesId){let l=s.state.events.filter(m=>m.seriesId===i.seriesId&&m.date>=i.date).map(m=>m.id);if(l.length>1){let m=await H({title:`Excluir ${I()} repetido`,bodyHtml:te(s.state.events.filter($=>$.seriesId===i.seriesId&&$.date>=i.date).sort(($,b)=>$.date<b.date?-1:1)),options:[{label:"S\xF3 este",value:"one",danger:!0},{label:`Este e os pr\xF3ximos (${l.length})`,value:"next",danger:!0}]});if(!m)return;m==="next"&&(n=l)}else if(!await D({title:`Excluir este ${I()}?`,ok:"Excluir",danger:!0}))return}else if(!await D({title:`Excluir este ${I()}?`,text:s.team.length>1?"Ele some da agenda de todos.":"Ele some da sua agenda.",ok:"Excluir",danger:!0}))return;let t=n.map(l=>s.event(l)).filter(Boolean),o=window.__motion,u=o&&o.guardar([...document.querySelectorAll("#view .ecard")].find(l=>l.dataset.id===a)),r=await s.removeMany("events",n,{via:t.length>1?"lote":"manual"});o&&!s.event(a)&&o.excluido(u),e&&e.close(),ee(r,n.length>1?`${n.length} ${I()}s exclu\xEDdos`:`${se()} exclu\xEDdo`)}function ot({id:a=null,date:e=null,companyId:i=null,type:n=null,time:t=null,assignees:o=null,title:u=""}={}){let r=a?s.event(a):null;if(r&&!s.canEdit("events",r)){s._denied("events",r);return}let l=s.companiesSorted(),m=n||(V.includes("feed")?"feed":V[0]),$=r?JSON.parse(JSON.stringify(r)):{id:O("e_"),type:m,companyId:i||M.monthCompany||(l.length===1?l[0].id:null),title:u||"",date:e||(M.tab==="mes"?M.monthSel:M.date)||T(),time:t||g[m].best[0]||"12:00",duration:["shoot","meeting","work","other"].includes(g[m].kind)?g[m].dur:null,assignees:o||(M.person!=="all"?[M.person]:s.me?[s.me]:[]),location:"",description:"",internalNote:"",reminder:30,visibleToClient:g[m].client,status:"pendente"};if(!r&&!t&&!E()){let w=Z($,{limit:6}).map(p=>p.time).sort();if(w.length)$.time=w[0];else if($.date===T()){let p=Math.ceil((qe()+30)/30)*30;p<1440&&($.time=Ee(p))}}let b=r?JSON.parse(JSON.stringify(r)):null,f={mode:"none",until:q($.date,28)};return j({className:"sheet--tall",html:rt($,!!r,f),onMount:w=>vt(w,$,b,f)})}function we(a,e){let i=(a.assignees||[]).includes(e.id);return a.notifyPartner===!1?i?`Sem aviso agora. Como ${e.name} \xE9 respons\xE1vel, ele ainda recebe os lembretes do hor\xE1rio.`:`${e.name} n\xE3o recebe aviso nem lembretes deste evento. Fica s\xF3 na agenda.`:`${e.name} recebe o aviso de que voc\xEA marcou e os lembretes do hor\xE1rio.`}var I=()=>E()?"evento":"compromisso",se=()=>E()?"Evento":"Compromisso",oe=()=>s.team.length<2,it=()=>oe()?"s\xF3 voc\xEA v\xEA":`s\xF3 ${s.team.length>2?"a equipe":"voc\xEAs"} veem`,ae=a=>["shoot","meeting","work","other"].includes(g[a].kind),K=a=>["shoot","meeting"].includes(g[a].kind);function rt(a,e,i){let n=s.companiesSorted();return`
  ${N(e?`Editar ${I()}`:`Novo ${I()}`,{left:'<button class="btn-text" data-close>Cancelar</button>',right:'<button class="btn btn--primary btn--sm" data-save>Salvar</button>'})}
  <form class="form" data-editor onsubmit="return false">
    ${e?"":Ue()}
    <div class="fgroup">
      <label class="flabel" for="f-title">T\xEDtulo</label>
      <input id="f-title" class="input" name="title" value="${c(a.title)}" placeholder="${c(g[a.type].placeholder)}" autocomplete="off" maxlength="120">
    </div>
    <div class="fgroup">
      <label class="flabel">O que \xE9?</label>
      <div class="typegrid">
        ${V.map(t=>`<button type="button" class="typebtn tbadge--${t}${a.type===t?" is-on":""}"${je(t)} data-type="${t}">${d(g[t].icon,20)}<span>${g[t].label}</span></button>`).join("")}
      </div>
    </div>

    <div class="fgroup">
      <label class="flabel">${S()}${E()?"":' <em class="tag">opcional</em>'}</label>
      <div class="cogrid">
        ${n.map(t=>`<button type="button" class="cobtn${a.companyId===t.id?" is-on":""}" style="--cc:${t.color}" data-company="${t.id}">${A(t,26,7)}<span>${c(t.name)}</span></button>`).join("")}
        <button type="button" class="cobtn cobtn--add" data-newco>${d("plus",18)}<span>${J()} ${S(!1,!0)}</span></button>
      </div>
    </div>

    ${V.some(t=>g[t].kind==="post")||g[a.type].kind==="post"?`<div class="fgroup" data-when="net" ${g[a.type].kind==="post"?"":"hidden"}>
      <label class="flabel">Onde vai postar?</label>
      <div class="netgrid">${Re.map(t=>{let o=He(t);return o?`<button type="button" class="netbtn${(a.platform||"instagram")===t?" is-on":""}" data-net="${t}"><span class="pf" style="width:22px;height:22px">${o.svg}</span><span>${c(o.name.replace(" (Twitter)",""))}</span></button>`:""}).join("")}</div>
    </div>`:""}

    <div class="fgroup row2">
      <div><label class="flabel" for="f-date">Dia</label><input id="f-date" class="input" type="date" name="date" value="${a.date}" required></div>
      <div><label class="flabel" for="f-time">Hor\xE1rio</label><input id="f-time" class="input" type="time" name="time" value="${a.time||""}" step="300"></div>
    </div>

    <div class="fgroup" data-when="duration" ${ae(a.type)?"":"hidden"}>
      <label class="flabel" for="f-dur">Dura\xE7\xE3o</label>
      <select id="f-dur" class="input" name="duration">
        ${Me.map(t=>`<option value="${t}"${(a.duration||g[a.type].dur)===t?" selected":""}>${ne(t)}</option>`).join("")}
      </select>
    </div>

    <div data-hint></div>

    <div class="fgroup"${oe()?" hidden":""}>
      <label class="flabel">Quem vai fazer?</label>
      <div class="whogrid">
        ${s.team.map(t=>`<button type="button" class="whobtn${(a.assignees||[]).includes(t.id)?" is-on":""}" style="--mc:${t.color}" data-who="${t.id}">${U(t.id,30)}<span>${c(t.name)}</span><i class="whobtn__check">${d("check",14)}</i></button>`).join("")}
      </div>
      <p class="fhelp">${s.team.length>2?"Marque todos que v\xE3o juntos.":"Marque os dois se forem juntos."}</p>
      ${s.team.filter(t=>t.id!==s.me).map(t=>`<label class="list__row notifyrow"><span><b>${d("bell",15)} Avisar ${t.name==="Matheus"||t.name==="Henrique"?"o ":""}${c(t.name)}</b><small data-notifyhelp>${we(a,t)}</small></span><input type="checkbox" class="switch" name="notifyPartner" ${a.notifyPartner!==!1?"checked":""}></label>`).join("")}
    </div>

    <div class="fgroup" data-when="location" ${K(a.type)?"":"hidden"}>
      <label class="flabel" for="f-loc">Local</label>
      <input id="f-loc" class="input" name="location" value="${c(a.location||"")}" placeholder="Endere\xE7o ou nome do lugar" autocomplete="off">
      <button type="button" class="btn-text btn-text--sm" data-useaddr hidden>${d("pin",14)} Usar o endere\xE7o cadastrado</button>
    </div>

    <div class="fgroup">
      <label class="flabel" for="f-desc">${c(_.form.desc[0])}${_.clientLike?` <em class="tag">${d("eye",12)} cliente v\xEA</em>`:""}</label>
      <textarea id="f-desc" class="input" name="description" rows="3" placeholder="${c(_.form.desc[1])}">${c(a.description||"")}</textarea>
    </div>
    <div class="fgroup">
      <label class="flabel" for="f-note">${c(_.form.note[0])} <em class="tag tag--note">${d("eyeoff",12)} ${it()}</em></label>
      <textarea id="f-note" class="input" name="internalNote" rows="2" placeholder="${c(_.form.note[1])}">${c(a.internalNote||"")}</textarea>
    </div>

    <div class="list">
      <label class="list__row"><span>${d("bell",18)} Lembrete</span>
        <select name="reminder">${de.map(t=>`<option value="${t.v}"${(a.reminder??30)===t.v?" selected":""}>${t.label}</option>`).join("")}</select>
      </label>
      ${e?"":`<label class="list__row"><span>${d("repeat",18)} Repetir</span>
        <select name="repeat">${X.map(t=>`<option value="${t.v}"${i.mode===t.v?" selected":""}>${t.label}</option>`).join("")}</select>
      </label>
      <label class="list__row" data-when="until" hidden><span>${d("calendar",18)} At\xE9</span>
        <input type="date" name="until" value="${i.until}">
      </label>`}
      <label class="list__row"${_.clientLike?"":" hidden"}><span>${d("eye",18)} Aparece no link do cliente</span>
        <input type="checkbox" class="switch" name="visibleToClient" ${a.visibleToClient!==!1?"checked":""}>
      </label>
      ${e?`<label class="list__row"><span>${d("check",18)} Status</span>
        <select name="status">${ce.map(t=>`<option value="${t}"${a.status===t?" selected":""}>${re[t].label}</option>`).join("")}</select>
      </label>`:""}
    </div>

    ${e?`<button type="button" class="btn btn--danger-soft btn--block" data-delete>${d("trash",18)} Excluir ${I()}</button>`:""}
    <div class="form__spacer"></div>
  </form>`}function vt(a,e,i,n){let t=a.el,o=t.querySelector("[data-editor]"),u=p=>t.querySelector(p);i||We(t,o);let r=()=>{let p=u("[data-hint]");p.innerHTML=$t(e,!i),p.querySelectorAll("[data-settime]").forEach(v=>v.onclick=()=>{e.time=v.dataset.settime,o.time.value=e.time,r()}),p.querySelectorAll("[data-setwho]").forEach(v=>v.onclick=()=>{e.assignees=[v.dataset.setwho],t.querySelectorAll("[data-who]").forEach(h=>h.classList.toggle("is-on",e.assignees.includes(h.dataset.who))),r()})},l=()=>{t.querySelector('[data-when="duration"]').hidden=!ae(e.type);let p=t.querySelector('[data-when="net"]');p&&(p.hidden=g[e.type].kind!=="post"),t.querySelector('[data-when="location"]').hidden=!K(e.type);let v=s.company(e.companyId),h=u("[data-useaddr]");h.hidden=!(v&&v.address&&o.location.value!==v.address);let x=t.querySelector('[data-when="until"]');x&&(x.hidden=n.mode==="none")};t.querySelectorAll("[data-type]").forEach(p=>p.onclick=()=>{let v=e.type;if(e.type=p.dataset.type,t.querySelectorAll("[data-type]").forEach(h=>h.classList.toggle("is-on",h===p)),o.title.placeholder=g[e.type].placeholder,(!i||v!==e.type)&&(e.duration=ae(e.type)?g[e.type].dur:null,o.duration.value=String(g[e.type].dur),i||(e.visibleToClient=g[e.type].client,o.visibleToClient.checked=e.visibleToClient)),K(e.type)&&!o.location.value){let h=s.company(e.companyId);h?.address&&(o.location.value=h.address,e.location=h.address)}l(),r()}),t.querySelectorAll("[data-company]").forEach(p=>p.onclick=()=>{e.companyId=p.dataset.company,t.querySelectorAll("[data-company]").forEach(h=>h.classList.toggle("is-on",h===p));let v=s.company(e.companyId);K(e.type)&&v?.address&&!o.location.value&&(o.location.value=v.address,e.location=v.address),l()}),u("[data-newco]").onclick=()=>{he(null,p=>{e.companyId=p.id,$(),a.set(rt(e,!!i,n))})},t.querySelectorAll("[data-who]").forEach(p=>p.onclick=()=>{let v=p.dataset.who;e.assignees=e.assignees.includes(v)?e.assignees.filter(y=>y!==v):[...e.assignees,v],p.classList.toggle("is-on",e.assignees.includes(v)),r();let h=t.querySelector("[data-notifyhelp]"),x=s.team.find(y=>y.id!==s.me);h&&x&&(h.textContent=we(e,x))});let m=t.querySelector('input[name="notifyPartner"]');m&&(m.onchange=()=>{e.notifyPartner=m.checked;let p=t.querySelector("[data-notifyhelp]"),v=s.team.find(h=>h.id!==s.me);p&&v&&(p.textContent=we(e,v))}),u("[data-useaddr]").onclick=()=>{let p=s.company(e.companyId);o.location.value=p.address,e.location=p.address,l()},t.querySelectorAll("[data-net]").forEach(p=>p.onclick=()=>{e.platform=p.dataset.net,t.querySelectorAll("[data-net]").forEach(v=>v.classList.toggle("is-on",v===p))});let $=()=>{e.title=Xe(o.title.value.trim(),e.type),g[e.type].kind==="post"&&!e.platform&&(e.platform="instagram"),g[e.type].kind!=="post"&&(e.platform=null),e.date=o.date.value,e.time=o.time.value||"",e.duration=ae(e.type)?Number(o.duration.value):null,e.location=K(e.type)?o.location.value.trim():"",e.description=o.description.value.trim(),e.internalNote=o.internalNote.value.trim(),e.reminder=Number(o.reminder.value),e.visibleToClient=o.visibleToClient.checked,o.status&&(e.status=o.status.value),o.repeat&&(n.mode=o.repeat.value),o.until&&(n.until=o.until.value)};o.addEventListener("input",()=>{$(),l()}),o.addEventListener("change",()=>{$(),l(),r()});let b=u("[data-delete]");b&&(b.onclick=()=>lt(e.id,null).then(()=>!s.event(e.id)&&a.close())),u("[data-save]").onclick=async()=>{if($(),!f){if(!e.companyId&&E()){k("Escolha a empresa"),t.querySelector(".cogrid").scrollIntoView({behavior:"smooth",block:"center"});return}if(!e.date)return k("Escolha o dia");if(oe()&&s.me&&!e.assignees.length&&(e.assignees=[s.me]),!(!e.assignees.length&&!await D({title:"Ningu\xE9m respons\xE1vel?",text:`Este ${I()} ficar\xE1 sem respons\xE1vel. Deseja salvar assim mesmo?`,ok:"Salvar assim"}))&&!f){f=!0;try{await z()}finally{f=!1}}}};let f=!1,z=async()=>{if(i){if(["date","time","duration","type","assignees","companyId"].some(v=>JSON.stringify(e[v])!==JSON.stringify(i[v]))&&!await ke(e,!1,a,w))return;await yt(e,i)}else if(n.mode!=="none"){let p=ht(e.date,n),v=p.filter(y=>W({...e,date:y},{isNew:!0}).some(C=>C.level==="block")),h=p;if(v.length){let y=await H({title:`${v.length} de ${p.length} datas j\xE1 t\xEAm compromisso nesse hor\xE1rio`,text:v.slice(0,6).map(C=>R(C)).join(" \xB7 ")+(v.length>6?" \u2026":""),options:[{label:`Criar s\xF3 nas ${p.length-v.length} datas livres`,value:"free",primary:!0},{label:"Criar em todas mesmo assim",value:"all"}]});if(!y)return;if(y==="free"&&(h=p.filter(C=>!v.includes(C))),!h.length)return k("Nenhuma data livre")}let x=O("s_");await s.upsertMany("events",h.map((y,C)=>({...e,id:C===0?e.id:O("e_"),date:y,seriesId:x})),{activity:{notifyPartner:e.notifyPartner,kind:"series",count:h.length,label:`${g[e.type].label} ${X.find(y=>y.v===n.mode)?.label.toLowerCase()||""} \xE0s ${P(e.time)}`,sample:{companyId:e.companyId,date:h[0]}}}),a.close(),me({title:`${h.length} ${I()}s marcados`,sub:`${X.find(y=>y.v===n.mode)?.label||""}${e.time?" \xB7 "+P(e.time):""}`.replace(/^ · /,""),item:{title:`${h.length} ${I()}s`,date:h[0]}});return}else{if(!await ke(e,!0,a,w))return;await s.upsert("events",{...e}),a.close(),me({title:`${se()} marcado`,sub:`${R(e.date)}${e.time?" \xB7 "+P(e.time):""}`,item:{title:e.title||g[e.type]?.label,date:e.date}});return}a.close()};function w(){o.time.value=e.time||"",o.date.value=e.date,t.querySelectorAll("[data-who]").forEach(p=>p.classList.toggle("is-on",e.assignees.includes(p.dataset.who))),l(),r()}l(),r()}var ye=420,nt=1380,L=a=>(Math.min(Math.max(a,ye),nt)-ye)/(nt-ye)*100;function ft(a,e){let i=a.time?ve(a):null,n=[8,10,12,14,16,18,20,22];return`<div class="lanes">
    <div class="lanes__head"><strong>${s.team.length>1?`Agenda ${s.team.length===2?"dos dois":"de todos"}`:"Sua agenda"} em ${c(R(a.date))}</strong></div>
    ${s.team.map(t=>{let o=s.eventsOn(a.date,{person:t.id}).filter(l=>l.id!==a.id&&l.time),u=(a.assignees||[]).includes(t.id),r=e.some(l=>l.level==="block"&&l.person===t.id);return`<div class="lane">
        <span class="lane__who">${U(t.id,22)}</span>
        <div class="lane__track">
          ${n.map(l=>`<i class="lane__tick" style="left:${L(l*60)}%"></i>`).join("")}
          ${o.map(l=>{let m=ve(l),$=s.company(l.companyId);return`<span class="lane__ev" style="left:${L(m[0])}%;width:max(4px,${L(m[1])-L(m[0])}%);background:${$?.color||"#888"}" title="${c(Ke(l))}"></span>`}).join("")}
          ${i&&u?`<span class="lane__draft${r?" is-clash":""}" style="left:${L(i[0])}%;width:max(6px,${L(i[1])-L(i[0])}%)"></span>`:""}
        </div>
      </div>`}).join("")}
    <div class="lane lane--axis"><span class="lane__who"></span><div class="lane__track">${n.map(t=>`<small style="left:${L(t*60)}%">${t}h</small>`).join("")}</div></div>
  </div>`}function $t(a,e){if(!a.date)return"";let i=W(a,{isNew:e}),n=i.filter(f=>f.level==="block"),t=i.filter(f=>f.level==="warn"),o=i.filter(f=>f.level==="info"),u=Z(a,{limit:4}),r=fe(a),l=(a.assignees||[]).length===1?a.assignees[0]:null,m=n.length&&l?s.team.find(f=>f.id!==l&&r.includes(f.id)):null,$=g[a.type],b=f=>`<li class="issue issue--${f.level}">${d(f.level==="block"?"alert":f.level==="warn"?"flag":f.code==="partner"?"user":"bulb",15)}<div><strong>${c(f.title)}</strong><p>${c(f.text)}</p></div></li>`;return`
  <section class="assist">
    <header class="assist__head">${d("sparkle",16)} Assistente</header>
    ${ft(a,i)}
    ${i.length?`<ul class="issues">${[...n,...t,...o].map(b).join("")}</ul>`:a.time?`<p class="assist__ok">${d("check",15)} Hor\xE1rio livre para ${c(Y(a.assignees))}, sem conflitos.</p>`:""}
    ${m?`<button type="button" class="tchip tchip--wide" data-setwho="${m.id}">${U(m.id,18)} Passar para ${c(m.name)} (est\xE1 livre)</button>`:""}
    <div class="assist__sugg">
      <p>${c($.tip)}</p>
      ${u.length?`<div class="hintbox__times">${u.map(f=>`<button type="button" class="tchip${a.time===f.time?" is-on":""}" data-settime="${f.time}">${P(f.time)}${f.peak?"<small>pico</small>":"<small>livre</small>"}</button>`).join("")}</div>`:`<p class="muted">Nenhum hor\xE1rio livre nesse dia${(a.assignees||[]).length?" para "+c(Y(a.assignees)):""}. Tente outro dia${s.team.length>1?" ou outra pessoa":""}.</p>`}
    </div>
  </section>`}async function ke(a,e,i,n){let o=W(a,{isNew:e}).filter(b=>b.level==="block");if(!o.length)return!0;let u=Z(a,{limit:2}),r=(a.assignees||[]).length===1?a.assignees[0]:null,l=r&&s.team.find(b=>b.id!==r&&fe(a).includes(b.id)),m=[...u.map(b=>({label:`Mudar para ${P(b.time)} (livre)`,value:"time:"+b.time,primary:!0})),...l?[{label:`Passar para ${l.name} (est\xE1 livre)`,value:"who:"+l.id,primary:!u.length}]:[],{label:"Marcar mesmo assim",value:"force"}],$=await H({title:o[0].code==="duplicate"?"Isso j\xE1 est\xE1 na agenda":"J\xE1 tem compromisso nesse hor\xE1rio",bodyHtml:`<ul class="issues issues--dialog">${o.map(b=>`<li class="issue issue--block">${d("alert",15)}<div><strong>${c(b.title)}</strong><p>${c(b.text)}</p></div></li>`).join("")}</ul>`,options:m});return $?$==="force"?!0:($.startsWith("time:")&&(a.time=$.slice(5)),$.startsWith("who:")&&(a.assignees=[$.slice(4)]),n(),ke(a,e,i,n)):!1}async function bt(a,e){let i={...a,...e},n=W(i).filter(o=>o.level==="block");return n.length?await H({title:"J\xE1 tem compromisso nesse hor\xE1rio",bodyHtml:`<ul class="issues issues--dialog">${n.map(o=>`<li class="issue issue--block">${d("alert",15)}<div><strong>${c(o.title)}</strong><p>${c(o.text)}</p></div></li>`).join("")}</ul>`,options:[{label:"Mover mesmo assim",value:"force",primary:!0}]})==="force":!0}function ht(a,e){let i=[],n=a,t=e.until&&e.until>=a?e.until:q(a,28);for(;n<=t&&i.length<150;){let o=G(n).getDay();(e.mode==="daily"||e.mode==="weekdays"&&o>=1&&o<=5||e.mode==="weekly"&&G(n).getDay()===G(a).getDay())&&i.push(n),n=q(n,1)}return i}var gt=["type","companyId","title","time","duration","assignees","location","description","internalNote","reminder","visibleToClient"];async function yt(a,e){let i=gt.filter(n=>JSON.stringify(a[n])!==JSON.stringify(e[n]));if(a.seriesId&&i.length){let n=s.state.events.filter(t=>t.seriesId===a.seriesId&&t.date>e.date);if(n.length){let t=await H({title:`${se()} repetido`,text:"Aplicar as altera\xE7\xF5es a quais eventos?",options:[{label:"S\xF3 a este",value:"one",primary:!0},{label:`A este e aos pr\xF3ximos (${n.length+1})`,value:"next"}]});if(!t)return;if(t==="next"){let o=Object.fromEntries(i.map(u=>[u,a[u]]));await s.upsertMany("events",[{...a},...n.map(u=>({...u,...o}))],{activity:{kind:"series-edit",count:n.length+1,label:`${g[a.type].label} \xB7 a partir de ${a.date.slice(8)}/${a.date.slice(5,7)}`,sample:{companyId:a.companyId,date:a.date}}}),k("S\xE9rie atualizada");return}}}await s.upsert("events",{...a}),k("Altera\xE7\xF5es salvas")}export{Nt as a,Dt as b,he as c,na as d,ot as e,bt as f};
