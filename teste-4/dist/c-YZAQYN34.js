import{a as rt}from"./c-RV5W5JNI.js";import{a as nt,c as lt}from"./c-5KFA6JLF.js";import{g as vt,h as ft}from"./c-4VIYEZPL.js";import{a as st,d as ot}from"./c-ORYLF255.js";import{a as ct,c as dt,d as we,e as _e}from"./c-CO646M3A.js";import{a as pt,c as Se,z as ut}from"./c-N4DY364Z.js";import{d as G,e as le,f as ye}from"./c-K7NISERE.js";import{g as it}from"./c-JHNRWOEP.js";import{C as mt}from"./c-PLEWDTMI.js";import{a as F}from"./c-FK4MUFIW.js";import{a as ke}from"./c-CAZ5FNZF.js";import{b as ie}from"./c-TGO3OJLF.js";import{e as oe,g as ne}from"./c-EFTB7YBR.js";import{f as Ze}from"./c-WBWKJYYT.js";import{d as et}from"./c-5QXRE5EV.js";import{b as tt,c as at,d as ge}from"./c-K4ILVTBQ.js";import{a as Qe,b as Ke,c as Ge,d as ae,h as se,j as D,k as Xe,m as Ye,n as $e,p as he,q as R,u as H,v as w,w as z,x as J}from"./c-VZ7MP7PP.js";import{a as ue,b as He,d as ze,e as Fe,g as o}from"./c-GOXKZPRL.js";import{c as We}from"./c-NP22JZZ2.js";import{a as Re}from"./c-RDUCLTYI.js";import{b as p}from"./c-Q32W3LBD.js";import{B as P,D as c,G as Q,J as Pe,c as Z,d as L,e as I,f as Le,g as De,k as je,l as Oe,m as B,t as Me,v as Ne,w as U,x as W,y as pe}from"./c-TMXEGGHB.js";import{a as $,b as V,c as x,e as Be,f as A,h as me,i as K,j as Ve,l as E,n as Je,o as ve,p as fe,r as ee,s as Ue,t as be,u as te}from"./c-JQHZF6DQ.js";import{d as Y}from"./c-HAM4FF4U.js";Y();Y();var wt={Empresa:"Pura Vida",Local:"Hospital Santa Clara",Turma:"9\xBA ano B",Obra:"Residencial Aurora",Cliente:"Maria Silva",Setor:"Linha de produ\xE7\xE3o 2",Unidade:"3\xBA Batalh\xE3o",Projeto:"Novo site",Plataforma:"iFood",\u00C1rea:"Talh\xE3o 3",Mat\u00E9ria:"Matem\xE1tica"};function Qt(){let a=o.companiesSorted(),e=L(),l=Le(e),i=I(l,6);return`
  <header class="hdr">
    <div class="hdr__row">
      <div class="hdr__titles"><p class="hdr__eyebrow">${a.length} ${a.length===1?E(!1,!0):E(!0,!0)}</p><h1>${E(!0)}</h1></div>
      <div class="hdr__actions"><button class="btn btn--primary btn--sm" data-action="new-company">${p("plus",16)} ${K()}</button></div>
    </div>
  </header>
  <div class="page">
    ${a.length?"":he(`${Ve()} ${E(!1,!0)} ainda`,`Cadastre ${x.entity.hint} com nome, cor e foto. Assim cada compromisso fica organizado no lugar certo.`,`<button class="btn btn--primary" data-action="new-company">${p("plus",18)} Cadastrar ${E(!1,!0)}</button>`)}
    <div class="colist">
      ${a.map(t=>{let s=o.eventsBetween(l,i,{companyId:t.id}),r=o.state.events.filter(d=>d.companyId===t.id&&d.date>=e&&d.status!=="feito").sort((d,n)=>(d.date+d.time).localeCompare(n.date+n.time))[0];return`<button class="cocard" style="--cc:${t.color};--cc-soft:${Q(t.color,.1)}" data-action="open-company" data-id="${t.id}">
          <div class="cocard__top">
            ${D(t,48)}
            <div class="cocard__name"><strong>${c(t.name)}</strong><small>${r?`<b>${c(U(r.date))}${r.time?" "+r.time:""}</b> \xB7 ${c(r.title||$[r.type].label)}`:"Nada agendado"}</small></div>${s.length?`<em class="cocard__n" title="nesta semana">${s.length}</em>`:""}
            ${p("right",18,"muted")}
          </div>
        </button>`}).join("")}
    </div>
  </div>`}function Kt(a){let e=R({className:"sheet--tall",html:bt(a),onMount:l=>_t(l,a)});e.refresh=()=>o.company(a)?e.set(bt(a)):e.close()}function bt(a){let e=o.company(a);if(!e)return"";let l=L(),i=De(l),t=o.eventsBetween(`${i}-01`,`${i}-31`,{companyId:a}),s=o.eventsBetween(l,I(l,30),{companyId:a}),r=o.eventsBetween(I(l,-14),I(l,-1),{companyId:a}).reverse(),d=v=>t.filter(b=>v.includes(b.type)).length,n=t.filter(v=>v.status==="feito").length,m="",h=s.map(v=>{let b=v.date!==m?`<h4 class="dayhead">${c(W(v.date))}</h4>`:"";return m=v.date,b+$e(v)}).join("");return`
  ${H("",{left:o.canEdit("companies",e)?`<button class="btn-text btn-text--danger" data-act="delete">${p("trash",16)} Excluir</button>`:"",right:o.canEdit("companies",e)?'<button class="btn-text" data-act="edit">Editar</button>':""})}
  <div class="cohero" style="--cc:${e.color};--cc-soft:${Q(e.color,.14)}">
    ${D(e,72,20)}
    <h2>${c(e.name)}</h2>
    ${e.instagram?`<a class="cohero__ig" href="https://instagram.com/${encodeURIComponent(e.instagram)}" target="_blank" rel="noopener">${p("insta",14)} @${c(e.instagram)}</a>`:""}
    <div class="cohero__btns">
      <button class="btn btn--primary btn--sm" data-act="new">${p("plus",16)} Evento</button>
      <button class="btn btn--soft btn--sm" data-act="share">${p("link",16)} Link do cliente</button>
      <button class="btn btn--soft btn--sm" data-act="clientview">${p("eye",16)} Ver como cliente</button>
    </div>
  </div>

  <div class="page page--sheet">
    <section class="block">
      <h2 class="block__title">${c(Ne(i))}</h2>
      <div class="mstats mstats--5">
        <div><b>${d(["feed","carrossel"])}</b><span>feed</span></div>
        <div><b>${d(["reels"])}</b><span>reels</span></div>
        <div><b>${d(["story"])}</b><span>stories</span></div>
        <div><b>${d(["captacao"])}</b><span>capta\xE7\xF5es</span></div>
        <div><b>${t.length?Math.round(n/t.length*100):0}%</b><span>feito</span></div>
      </div>
    </section>

    ${e.pagamento?.valor?`<button class="cpaycard" data-act="fin">${p("cash",18)}<span><b>Voc\xEA recebe ${c(pt(e.pagamento.valor))}</b><small>${c(Se[e.pagamento.freq]||"Todo m\xEAs")}${e.pagamento.freq==="avulso"?"":` \xB7 dia ${e.pagamento.dia}${e.pagamento.freq==="quinzenal"?` e ${e.pagamento.dia2}`:""}`} \xB7 s\xF3 voc\xEA v\xEA</small></span>${p("right",16)}</button>`:""}
    ${e.address||e.contact||e.notes?`<ul class="rows">
      ${e.address?`<li><span class="rows__k">${p("pin",16)} Endere\xE7o</span><a class="rows__v link" href="https://maps.apple.com/?q=${encodeURIComponent(e.address)}" target="_blank" rel="noopener">${c(e.address)}</a></li>`:""}
      ${e.contact?`<li><span class="rows__k">${p("user",16)} Contato</span><span class="rows__v">${c(e.contact)}</span></li>`:""}
      ${e.notes?`<li><span class="rows__k">${p("note",16)} Observa\xE7\xF5es</span><span class="rows__v">${c(e.notes)}</span></li>`:""}
    </ul>`:""}

    <section class="block">
      <h2 class="block__title">Pr\xF3ximos 30 dias</h2>
      ${h||he("Nada agendado","Toque em + para marcar o primeiro compromisso aqui.")}
    </section>

    ${r.length?`<section class="block">
      <h2 class="block__title">\xDAltimas 2 semanas</h2>
      ${r.map(v=>$e(v,{showDate:!0,compact:!0})).join("")}
    </section>`:""}
    ${o.canEdit("companies",e)?`<button type="button" class="btn btn--danger-soft btn--block" data-act="delete2">${p("trash",18)} Excluir ${E(!1,!0)}</button>`:""}
  </div>`}function _t(a,e){let l=a.el;(l.querySelector('[data-act="edit"]')||{}).onclick=()=>Ee(e),l.querySelector('[data-act="new"]').onclick=async()=>{let{openEventEditor:t}=await import("./c-ZQCHJOMD.js");t({companyId:e})};let i=(t,s)=>{let r=l.querySelector(`[data-act="${t}"]`);r&&(r.onclick=s)};i("share",()=>qe(e)),i("clientview",()=>St(e)),i("delete",()=>xe(e,{onDone:()=>a.close()})),i("fin",()=>ut()),i("delete2",()=>xe(e,{onDone:()=>a.close()}))}async function xe(a,{onDone:e}={}){let l=o.company(a);if(!l)return!1;let i=o.state.events.filter(d=>d.companyId===a);if(!await z({title:`Excluir ${l.name}?`,text:i.length?`${i.length===1?"O compromisso daqui vai":`Os ${i.length} compromissos daqui v\xE3o`} junto para a lixeira por 24 horas. O link do cliente deixa de funcionar.`:"Vai para a lixeira por 24 horas. O link do cliente deixa de funcionar.",html:i.length?ne([...i].sort((d,n)=>d.date<n.date?-1:1)):"",ok:"Excluir",danger:!0}))return!1;let s=o.company(a);if(!s)return!1;if(!o.canEdit("companies",s))return o._denied("companies",s),!1;let r=We();return i.length&&await o.removeMany("events",i.map(d=>d.id),{via:"empresa",lote:r}),await o.remove("companies",a,{via:"empresa",lote:r}),e&&e(),oe(r,`${l.name} exclu\xEDda${i.length?` com ${i.length} ${i.length===1?"compromisso":"compromissos"}`:""}`),!0}function Ee(a=null,e=null){let l=a?o.company(a):null,i=o.state.companies.map(d=>d.color),t=l?{...l}:{id:P("c_"),name:"",color:ee.find(d=>!i.includes(d))||ee[0],logo:null,instagram:"",address:"",contact:"",notes:"",shareToken:null},s=()=>`
    ${H(l?`Editar ${E(!1,!0)}`:`${K()} ${E(!1,!0)}`,{left:'<button class="btn-text" data-close>Cancelar</button>',right:'<button class="btn btn--primary btn--sm" data-save>Salvar</button>'})}
    <form class="form" onsubmit="return false">
      <div class="logopick">
        <div data-preview>${D({...t,name:t.name||"?"},88,24)}</div>
        <div class="logopick__btns">
          <label class="btn btn--soft btn--sm">${p("image",16)} ${t.logo?"Trocar logo":"Enviar logomarca"}<input type="file" accept="image/*" data-file hidden></label>
          ${t.logo?'<button type="button" class="btn-text btn-text--sm" data-rmlogo>Remover logo</button>':'<p class="fhelp">Opcional. Sem logo, usamos as iniciais na cor escolhida.</p>'}
        </div>
      </div>
      <div class="fgroup">
        <label class="flabel" for="c-name">Nome (${c(x.entity.hint)})</label>
        <input id="c-name" class="input" name="name" value="${c(t.name)}" placeholder="Ex.: ${c(wt[x.entity.one]||"Pura Vida")}" autocomplete="off" maxlength="60">
      </div>
      <div class="fgroup">
        <label class="flabel">Cor no calend\xE1rio</label>
        <div class="palette">
          ${ee.map(d=>`<button type="button" class="swatch${t.color===d?" is-on":""}" style="background:${d}" data-color="${d}" aria-label="Cor ${d}">${p("check",16)}</button>`).join("")}
          <label class="swatch swatch--custom" title="Outra cor"><input type="color" value="${t.color}" data-customcolor>${p("plus",16)}</label>
        </div>
      </div>
      <div class="fgroup"${A()?"":" hidden"}>
        <label class="flabel" for="c-ig">Instagram</label>
        <div class="input-prefix"><span>@</span><input id="c-ig" class="input" name="instagram" value="${c(t.instagram||"")}" placeholder="usuario" autocomplete="off" autocapitalize="none"></div>
      </div>
      <div class="fgroup"${o.team.length>1?"":" hidden"}>
        <label class="flabel">Notifica\xE7\xF5es daqui v\xE3o para</label>
        <div class="seg seg--notify">${[["",o.team.length===2?"Os dois":"Todos"],...o.team.map(d=>[d.id,d.name])].map(([d,n])=>`<button type="button" class="seg__btn${(t.notifyOnly||"")===d?" is-on":""}" data-only="${d}">${c(n)}</button>`).join("")}</div>
        <p class="fhelp">${A()?"Avisos, lembretes, \u201CJ\xE1 postou?\u201D, cobran\xE7as de atraso e dicas desta empresa":`Avisos, lembretes e cobran\xE7as de atraso ${me()?"desta":"deste"} ${c(E(!1,!0))}`} chegam s\xF3 para quem estiver marcado.</p>
      </div>
      <div class="fgroup cpay">
        <label class="flabel">${p("cash",14)} Quanto ${me()?"essa":"esse"} ${c(x.entity.one||"cliente")} me paga <small>(s\xF3 voc\xEA v\xEA)</small></label>
        <div class="row2"><input class="input" name="payValor" inputmode="decimal" placeholder="R$ 0,00" value="${t.pagamento?.valor?c(String(t.pagamento.valor).replace(".",",")):""}">
          <select class="input" name="payFreq">${Object.entries(Se).map(([d,n])=>`<option value="${d}"${(t.pagamento?.freq||"mensal")===d?" selected":""}>${n}</option>`).join("")}</select></div>
        <div class="row2 cpay__dias"><div><label class="flabel">Dia do pagamento</label><input class="input" name="payDia" type="number" min="1" max="31" placeholder="Ex.: 15" value="${c(String(t.pagamento?.dia||""))}"></div>
          <div><label class="flabel">2\xBA dia (quinzenal) / data (freela)</label><input class="input" name="payDia2" placeholder="Ex.: 30 ou 20/12" value="${c(t.pagamento?.freq==="avulso"&&t.pagamento?.data?t.pagamento.data.split("-").reverse().slice(0,2).join("/"):String(t.pagamento?.dia2||""))}"></div></div>
        <p class="fhelp">Entra sozinho no Financeiro e o Lembra avisa no dia. O cliente n\xE3o v\xEA nada disso.</p>
      </div>
      <div class="fgroup"${A()?"":" hidden"}>
        <label class="flabel" for="c-niche">O que a empresa faz (para as dicas)</label>
        <input id="c-niche" class="input" name="niche" value="${c(t.niche||st(t))}" placeholder="Ex.: hamburgueria artesanal, loja de roupas femininas" autocomplete="off" maxlength="160">
      </div>
      <div class="fgroup">
        <label class="flabel" for="c-addr">Endere\xE7o</label>
        <input id="c-addr" class="input" name="address" value="${c(t.address||"")}" placeholder="Rua, n\xFAmero \u2013 bairro" autocomplete="off">
      </div>
      <div class="fgroup">
        <label class="flabel" for="c-contact">Contato</label>
        <input id="c-contact" class="input" name="contact" value="${c(t.contact||"")}" placeholder="${A()?"Nome e WhatsApp do respons\xE1vel":"Telefone, respons\xE1vel, hor\xE1rio\u2026"}" autocomplete="off">
      </div>
      <div class="fgroup">
        <label class="flabel" for="c-notes">${A()?"Observa\xE7\xF5es internas":"Observa\xE7\xF5es"}</label>
        <textarea id="c-notes" class="input" name="notes" rows="3" placeholder="${A()?"Tom de voz, o que evitar, prefer\xEAncias\u2026":"Tudo o que voc\xEA precisa lembrar sobre esse lugar\u2026"}">${c(t.notes||"")}</textarea>
      </div>
      ${l?`<button type="button" class="btn btn--danger-soft btn--block" data-delete>${p("trash",18)} Excluir ${E(!1,!0)}</button>`:""}
      <div class="form__spacer"></div>
    </form>`,r=d=>{let n=d.el,m=n.querySelector("form"),h=()=>{t.name=m.name.value.trim(),t.instagram=m.instagram.value.trim().replace(/^@/,""),t.niche=m.niche.value.trim(),t.notifyOnly=n.querySelector("[data-only].is-on")?.dataset.only||null,t.address=m.address.value.trim(),t.contact=m.contact.value.trim(),t.notes=m.notes.value.trim();let y=Ze(m.payValor.value),k=m.payFreq.value,O=Math.min(31,Math.max(1,parseInt(m.payDia.value,10)||0))||null,T=m.payDia2.value.trim();if(y>0){let _={...t.pagamento||{},valor:y,freq:k,dia:O||5};if(k==="quinzenal"&&(_.dia2=Math.min(31,parseInt(T,10)||30)),k==="avulso"){let S=/^(\d{1,2})\/(\d{1,2})(?:\/(\d{2,4}))?$/.exec(T),u=L();_.data=S?`${S[3]?S[3].length===2?"20"+S[3]:S[3]:u.slice(0,4)}-${S[2].padStart(2,"0")}-${S[1].padStart(2,"0")}`:`${u.slice(0,8)}${String(O||Number(u.slice(8))).padStart(2,"0")}`}_.desde||(_.desde=L().slice(0,8)+"01"),t.pagamento=_}else delete t.pagamento},v=()=>n.querySelector("[data-preview]").innerHTML=D({...t,name:m.name.value||"?"},88,24);m.name.addEventListener("input",v),n.querySelectorAll("[data-only]").forEach(y=>y.onclick=()=>n.querySelectorAll("[data-only]").forEach(k=>k.classList.toggle("is-on",k===y))),n.querySelectorAll("[data-color]").forEach(y=>y.onclick=()=>{t.color=y.dataset.color,n.querySelectorAll("[data-color]").forEach(k=>k.classList.toggle("is-on",k===y)),v()}),n.querySelector("[data-customcolor]").oninput=y=>{t.color=y.target.value,n.querySelectorAll("[data-color]").forEach(k=>k.classList.remove("is-on")),v()},n.querySelector("[data-file]").onchange=async y=>{let k=y.target.files[0];if(k)try{h(),t.logo=await Pe(k,160),d.set(s())}catch{w("N\xE3o foi poss\xEDvel ler essa imagem")}};let b=n.querySelector("[data-rmlogo]");b&&(b.onclick=()=>{h(),t.logo=null,d.set(s())});let C=n.querySelector("[data-delete]");C&&(C.onclick=()=>xe(t.id,{onDone:()=>d.close()})),n.querySelector("[data-save]").onclick=async()=>{if(h(),!t.name)return m.name.focus(),w("Digite o nome");await o.upsert("companies",{...t}),d.close(),w(l?"Atualizado":"Cadastrado"),e&&e(o.company(t.id))}};R({className:"sheet--tall",html:s(),onMount:r})}async function qe(a){let e=o.company(a),l=o.mode==="cloud",i="";l?(await o.ensureShareToken(e),await o.publishCompany(a),i=ze(o.company(a).shareToken)):i=Fe(await He(ue(e,o.state.events,{maxFuture:90})));let t=`
    ${H("Link do cliente")}
    <div class="share">
      <div class="share__co">${D(e,56)}<div><strong>${c(e.name)}</strong><small>v\xEA somente o pr\xF3prio cronograma</small></div></div>
      <ul class="checks">
        <li>${p("check",16)} Somente os eventos da ${c(e.name)}</li>
        <li>${p("check",16)} Sem notas internas e sem outras empresas</li>
        <li>${p("check",16)} Somente leitura: o cliente n\xE3o consegue alterar nada</li>
        <li>${p(l?"check":"alert",16)} ${l?"Sempre atualizado: tudo que voc\xEAs mudarem aparece para o cliente":"Foto do cronograma atual (pr\xF3ximos 90 dias). Quando mudar algo, envie o link de novo"}</li>
      </ul>
      <div class="share__link"><input readonly value="${c(i)}" data-link></div>
      <div class="share__btns">
        <button class="btn btn--primary btn--block" data-sharebtn>${p("share",18)} Enviar para o cliente</button>
        <button class="btn btn--soft btn--block" data-copy>${p("copy",18)} Copiar link</button>
        <a class="btn btn--ghost btn--block" href="${c(i)}" target="_blank" rel="noopener">${p("eye",18)} Ver como o cliente v\xEA</a>
      </div>
      ${l?'<button class="btn-text btn-text--sm btn-text--danger" data-revoke>Gerar novo link (o antigo para de funcionar)</button>':'<p class="fhelp">Dica: ative a sincroniza\xE7\xE3o na nuvem (Ajustes) para o link ficar sempre atualizado automaticamente.</p>'}
    </div>`;R({html:t,onMount:s=>{let r=s.el;r.querySelector("[data-copy]").onclick=async()=>{try{await navigator.clipboard.writeText(i),w("Link copiado")}catch{r.querySelector("[data-link]").select(),w("Selecione e copie o link")}},r.querySelector("[data-sharebtn]").onclick=async()=>{let n=`Ol\xE1! Este \xE9 o cronograma de conte\xFAdo da ${e.name}. Por aqui voc\xEAs acompanham tudo o que est\xE1 planejado: posts, stories, reels e capta\xE7\xF5es.`;if(navigator.share)try{await navigator.share({title:`Cronograma \xB7 ${e.name}`,text:n,url:i})}catch{}else await navigator.clipboard?.writeText(`${n}
${i}`),w("Mensagem copiada")};let d=r.querySelector("[data-revoke]");d&&(d.onclick=async()=>{await z({title:"Gerar um novo link?",text:"Quem tiver o link antigo n\xE3o conseguir\xE1 mais ver o cronograma.",ok:"Gerar novo link",danger:!0})&&(await o.regenerateShareToken(o.company(a)),s.close(),qe(a))})}})}async function St(a){let e=o.company(a);if(!e)return;let{showClient:l}=await import("./c-QPFZJ7AL.js"),{sanitizePayload:i}=await import("./c-HXTWFSIG.js"),t=i(ue(e,o.state.events)),s=document.createElement("div");s.className="client-preview",s.innerHTML=`<div class="client-preview__bar"><button class="btn btn--soft btn--sm" data-closepv>${p("left",16)} Voltar</button><span>Assim o cliente v\xEA</span><button class="btn btn--primary btn--sm" data-sendpv>${p("share",16)} Enviar</button></div><div class="client-preview__body"></div>`,document.body.appendChild(s),document.body.classList.add("has-sheet"),l(s.querySelector(".client-preview__body"),t,{canGoBack:!1,preview:!0});let r=()=>{s.remove(),document.body.classList.toggle("has-sheet",!!document.querySelector(".sheet-wrap"))};s.querySelector("[data-closepv]").onclick=r,s.querySelector("[data-sendpv]").onclick=()=>{r(),qe(a)}}function Sa(a){let e=R({html:$t(a),className:"sheet--tall",onMount:l=>xt(l,a)});e.refresh=()=>{if(!o.event(a))return e.close();e.set($t(a))}}function $t(a){let e=o.event(a);if(!e)return"";let l=o.company(e.companyId),i=l?.color||"#666",t=be.find(n=>n.v===(e.reminder??30)),s=e.seriesId?o.state.events.filter(n=>n.seriesId===e.seriesId).length:0,r=o.canEdit("events",e),d=o.member(o.ownerOf("events",e))?.name||"o parceiro";return`
  ${H("",{right:r?'<button class="btn-text" data-act="edit">Editar</button>':""})}
  <div class="detail">
    <div class="detail__hero" style="--cc:${i};--cc-soft:${Q(i,.12)}">
      <div class="detail__co">${D(l,40)}<div><strong>${c(l?.name||"Sem "+E(!1,!0))}</strong>${l?.instagram?`<small>@${c(l.instagram)}</small>`:""}</div>${Xe(e.type,{solid:!0})}</div>
      <h2><span class="pfrow">${Ge(e,24)}</span>${c(e.title||$[e.type].label)}</h2>
      <p class="detail__when">${p("calendar",15)} ${c(U(e.date))}, ${c(Me(e.date).split(", ")[1])} \xB7 ${p("clock",15)} ${c(Ye(e))}</p>
    </div>

    ${r?"":`<p class="detail__lock">${p("eye",14)} Cadastrado por ${c(d)} \u2014 ${o.canComplete(e)?"voc\xEA \xE9 respons\xE1vel: pode marcar o andamento, mas n\xE3o editar.":"voc\xEA s\xF3 pode ver. Use \u201CDuplicar\u201D para criar uma c\xF3pia sua."}</p>`}
    <div class="seg seg--status"${r||o.canComplete(e)?"":" hidden"}>
      ${fe.map(n=>`<button class="seg__btn${e.status===n?" is-on":""} st-${n}" data-status="${n}">${n==="feito"?p("check",14):""}${ve[n].label}</button>`).join("")}
    </div>
    ${e.atendimento&&r?`<button class="wa__abrir wa__abrir--${c(e.atendimento)}" data-act="wa"><span>${{confirmado:"Cliente confirmou",remarcacao:"Cliente pediu outro hor\xE1rio",faltou:"Cliente faltou"}[e.atendimento]||"Aguardando o cliente confirmar"}</span><b>WhatsApp \u2192</b></button>`:""}
    ${o.team.length>1&&o.mode==="cloud"&&e.status!=="feito"&&e.status!=="cancelado"?(e.assignees||[]).filter(n=>n&&n!==o.me&&o.member(n)).map(n=>`<button class="btn btn--soft btn--sm toquebtn" data-toque="${c(n)}">\u{1F44B} Lembrar ${c((o.member(n).name||"").split(" ")[0])}</button>`).join(""):""}

    ${e.status==="feito"&&(e.assignees||[]).concat(e.createdBy).includes(o.me)&&o.mode==="cloud"?`<button class="storybtn" data-act="story"><span class="storybtn__ic">${p("camera",20)}</span>${(()=>{let n=mt("w",`e:${e.id}`);return n.ja?"<span><b>Postar outro story</b><small>O b\xF4nus dessa voc\xEA j\xE1 ganhou \u2714\uFE0F \xB7 some em 24 h</small></span></button>":`<span><b>Postar story do que voc\xEA fez</b><small>${n.got?`+${n.total} XP agora`:"Foto tirada agora"}${n.badges[0]?` \xB7 desbloqueia \u201C${c(n.badges[0].name())}\u201D`:n.lv1>n.lv0?` \xB7 sobe pro n\xEDvel ${n.lv1}`:" \xB7 XP em dobro"} \xB7 some em 24 h</small></span><i class="storybtn__x2">2\xD7</i></button>`})()}`:""}
    <ul class="rows">
      ${de()?"":`<li><span class="rows__k">${p("users",16)} Respons\xE1vel</span><span class="rows__v">${(e.assignees||[]).map(n=>ae(n,22)).join("")} ${c(se(e.assignees))}</span></li>`}
      ${e.location?`<li><span class="rows__k">${p("pin",16)} Local</span><a class="rows__v link" href="https://maps.apple.com/?q=${encodeURIComponent(e.location)}" target="_blank" rel="noopener">${c(e.location)}</a></li>`:""}
      ${$[e.type].kind!=="post"||e.duration?`<li><span class="rows__k">${p("clock",16)} Dura\xE7\xE3o</span><span class="rows__v">${c(pe(Je(e)))}</span></li>`:""}
      <li><span class="rows__k">${p("bell",16)} Lembrete</span><span class="rows__v">${c(t?.label||"\u2014")}</span></li>
      ${s?`<li><span class="rows__k">${p("repeat",16)} Repeti\xE7\xE3o</span><span class="rows__v">${s} eventos na s\xE9rie</span></li>`:""}
      ${x.clientLike?`<li><span class="rows__k">${p(e.visibleToClient===!1?"eyeoff":"eye",16)} Cliente</span><span class="rows__v">${e.visibleToClient===!1?"N\xE3o aparece para o cliente":"Aparece no link do cliente"}</span></li>`:""}
    </ul>

    ${e.description?`<div class="textbox"><h4>${c(x.form.desc[0])}</h4><p>${c(e.description)}</p></div>`:""}
    ${we(e.foto,{remover:r})}
    ${e.levar?.length?`<div data-llista>${ge(e.levar)}</div>`:""}
    ${e.internalNote?`<div class="textbox textbox--note"><h4>${p("eyeoff",13)} ${c(x.form.note[0])} (${gt()})</h4><p>${c(e.internalNote)}</p></div>`:""}

    <div class="actions">
      <button data-act="ics">${p("bell",20)}<span>Lembrete no iPhone</span></button>
      ${r?`<button data-act="tomorrow">${p("right",20)}<span>Passar p/ amanh\xE3</span></button>`:""}
      <button data-act="dup">${p("copy",20)}<span>Duplicar</span></button>
      ${r?`<button data-act="del" class="is-danger">${p("trash",20)}<span>Excluir</span></button>`:""}
    </div>
    <p class="detail__meta">Criado por ${c(o.member(e.createdBy)?.name||"\u2014")}${e.updatedAt?" \xB7 atualizado "+new Date(e.updatedAt).toLocaleString("pt-BR",{day:"2-digit",month:"2-digit",hour:"2-digit",minute:"2-digit"}):""}</p>
  </div>`}function xt(a,e){let l=a.el,i=l.querySelector("[data-llista]");i&&(i.onclick=async s=>{let r=s.target.closest("[data-li]");if(!r)return;let d=o.event(e),n=(d.levar||[]).map((m,h)=>h===+r.dataset.li?{...m,ok:!m.ok}:m);i.innerHTML=ge(n),await o.upsert("events",{...d,levar:n}),n.every(m=>m.ok)&&w("Tudo na bolsa! \u{1F392}")}),l.querySelectorAll("[data-status]").forEach(s=>s.onclick=async()=>{let r=o.event(e),d=s.getBoundingClientRect();if(await o.upsert("events",{...r,status:s.dataset.status}),s.dataset.status==="feito"&&r.status!=="feito"&&o.event(e)?.status==="feito"){let n=r.date===L()?o.eventsOn(r.date,{person:o.me}).filter(m=>m.status!=="feito").length:null;w(et({el:d,left:n}))}});let t=(s,r)=>{let d=l.querySelector(`[data-act="${s}"]`);d&&(d.onclick=r)};l.querySelectorAll("[data-toque]").forEach(s=>s.onclick=async()=>{s.disabled=!0;let{lembrarParceiro:r}=await import("./c-PNTCVTMI.js"),d=await r(o.event(e),s.dataset.toque);w(d.ok?`Pronto: ${o.member(s.dataset.toque)?.name?.split(" ")[0]||"a pessoa"} recebeu o lembrete \u{1F44B}`:d.erro),d.ok||(s.disabled=!1)}),t("edit",()=>Ce({id:e})),_e(l,o.event(e)?.foto,async()=>{let s=o.event(e);if(!s)return;let r=s.foto;await o.upsert("events",dt(s)),a.refresh?.(),w("Foto removida",{action:"Desfazer",onAction:()=>{let d=o.event(e);d&&o.upsert("events",{...d,foto:r})}})}),t("story",()=>{let s=o.event(e);it({title:s.title||$[s.type]?.label||"",ref:`e:${e}`,kind:"w"})}),t("wa",()=>ie({evento:o.event(e)})),t("dup",async()=>{let r={...o.event(e),id:P("e_"),status:"pendente",seriesId:null,createdAt:null,createdBy:null};await o.upsert("events",r),a.close(),w(`${ce()} duplicado`),Ce({id:r.id})}),t("tomorrow",async()=>{let s=o.event(e);await It(s,{date:I(s.date,1)})&&(await o.upsert("events",{...s,date:I(s.date,1)}),w("Movido para "+U(I(s.date,1)).toLowerCase(),{action:"Desfazer",onAction:()=>o.upsert("events",{...o.event(e),date:s.date})}))}),t("ics",()=>{let s=o.event(e);ot([s],`${$[s.type].label}-${s.date}.ics`,Re.appName)}),t("del",()=>ht(e,a))}async function ht(a,e){let l=o.event(a),i=[a];if(l.seriesId){let n=o.state.events.filter(m=>m.seriesId===l.seriesId&&m.date>=l.date).map(m=>m.id);if(n.length>1){let m=await J({title:`Excluir ${j()} repetido`,bodyHtml:ne(o.state.events.filter(h=>h.seriesId===l.seriesId&&h.date>=l.date).sort((h,v)=>h.date<v.date?-1:1)),options:[{label:"S\xF3 este",value:"one",danger:!0},{label:`Este e os pr\xF3ximos (${n.length})`,value:"next",danger:!0}]});if(!m)return;m==="next"&&(i=n)}else if(!await z({title:`Excluir este ${j()}?`,ok:"Excluir",danger:!0}))return}else if(!await z({title:`Excluir este ${j()}?`,text:o.team.length>1?"Ele some da agenda de todos.":"Ele some da sua agenda.",ok:"Excluir",danger:!0}))return;let t=i.map(n=>o.event(n)).filter(Boolean),s=window.__motion,r=s&&s.guardar([...document.querySelectorAll("#view .ecard")].find(n=>n.dataset.id===a)),d=await o.removeMany("events",i,{via:t.length>1?"lote":"manual"});s&&!o.event(a)&&s.excluido(r),e&&e.close(),oe(d,i.length>1?`${i.length} ${j()}s exclu\xEDdos`:`${ce()} exclu\xEDdo`)}function Ce({id:a=null,date:e=null,companyId:l=null,type:i=null,time:t=null,assignees:s=null,title:r="",duration:d=null,atendimento:n="",salvarDireto:m=!1,foto:h=""}={}){let v=a?o.event(a):null;if(v&&!o.canEdit("events",v)){o._denied("events",v);return}let b=o.companiesSorted(),C=i||(V.includes("feed")?"feed":V[0]),y=v?JSON.parse(JSON.stringify(v)):{id:P("e_"),type:C,companyId:l||F.monthCompany||(b.length===1?b[0].id:null),title:r||"",date:e||(F.tab==="mes"?F.monthSel:F.date)||L(),time:t||$[C].best[0]||"12:00",duration:d||(["shoot","meeting","work","other"].includes($[C].kind)?$[C].dur:null),...n?{atendimento:n}:{},...ct(h)?{foto:h}:{},assignees:s||(F.person!=="all"?[F.person]:o.me?[o.me]:[]),location:"",description:"",internalNote:"",reminder:30,visibleToClient:$[C].client,status:"pendente"};if(!v&&!t&&!A()){let _=le(y,{limit:6}).map(S=>S.time).sort();if(_.length)y.time=_[0];else if(y.date===L()){let S=Math.ceil((Oe()+30)/30)*30;S<1440&&(y.time=je(S))}}let k=v?JSON.parse(JSON.stringify(v)):null,O={mode:"none",until:I(y.date,28)},T=R({className:"sheet--tall",html:yt(y,!!v,O),onMount:_=>Ct(_,y,k,O)});if(m&&n&&!v&&T.panel.querySelector("[data-save]")?.click(),!v&&!n){let _=document.createElement("button");_.type="button",_.className="wa__atalho",_.innerHTML="<span>Cliente pediu pelo WhatsApp?</span><b>Achar hor\xE1rio livre \u2192</b>",_.onclick=()=>{T.close(),ie({revisar:Ce})},T.el.querySelector("form")?.prepend(_)}return T}function Ae(a,e){let l=(a.assignees||[]).includes(e.id);return a.notifyPartner===!1?l?`Sem aviso agora. Como ${e.name} \xE9 respons\xE1vel, ele ainda recebe os lembretes do hor\xE1rio.`:`${e.name} n\xE3o recebe aviso nem lembretes deste evento. Fica s\xF3 na agenda.`:`${e.name} recebe o aviso de que voc\xEA marcou e os lembretes do hor\xE1rio.`}var j=()=>A()?"evento":"compromisso",ce=()=>A()?"Evento":"Compromisso",de=()=>o.team.length<2,gt=()=>de()?"s\xF3 voc\xEA v\xEA":`s\xF3 ${o.team.length>2?"a equipe":"voc\xEAs"} veem`,re=a=>["shoot","meeting","work","other"].includes($[a].kind),X=a=>["shoot","meeting"].includes($[a].kind);function yt(a,e,l){let i=o.companiesSorted();return`
  ${H(e?`Editar ${j()}`:`Novo ${j()}`,{left:'<button class="btn-text" data-close>Cancelar</button>',right:'<button type="button" hidden data-save>Salvar</button>'})}
  <form class="form form--fm" data-editor onsubmit="return false">
    ${e||(()=>{try{return localStorage.getItem("lembra.ajd.ev")==="1"}catch{return!1}})()?"":nt()}
    ${e?"":vt()}
    <div class="fgroup">
      <label class="flabel" for="f-title">T\xEDtulo</label>
      <input id="f-title" class="input" name="title" value="${c(a.title)}" placeholder="${c($[a.type].placeholder)}" autocomplete="off" maxlength="120">
    </div>
    <div class="fgroup row2 evdh">
      <div><label class="flabel" for="f-date">${p("calendar",13)} Dia</label><label class="evdate"><span data-datetxt>${c(Ie(a.date))}</span><input id="f-date" class="input" type="date" name="date" value="${a.date}" required aria-label="Dia"></label></div>
      <div><label class="flabel" for="f-time">${p("clock",13)} Hor\xE1rio</label><input id="f-time" class="input" type="time" name="time" value="${a.time||""}" step="300"></div>
    </div>
    <div class="fgroup">
      <label class="flabel">O que \xE9?</label>
      <div class="typegrid${V.indexOf(a.type)>3?" is-all":""}" data-typegrid>
        ${V.map((t,s)=>`<button type="button" class="typebtn tbadge--${t}${a.type===t?" is-on":""}"${Be(t)} data-type="${t}">${p($[t].icon,20)}<span>${$[t].label}</span></button>`).join("")}
      </div>
    </div>

    <div class="fgroup">
      <label class="flabel">${E()}${A()?"":' <em class="tag">opcional</em>'}</label>
      <div class="cogrid">
        ${i.map(t=>`<button type="button" class="cobtn${a.companyId===t.id?" is-on":""}" style="--cc:${t.color}" data-company="${t.id}">${D(t,26,7)}<span>${c(t.name)}</span></button>`).join("")}
        <button type="button" class="cobtn cobtn--add" data-newco>${p("plus",18)}<span>${K()} ${E(!1,!0)}</span></button>
      </div>
    </div>

    ${V.some(t=>$[t].kind==="post")||$[a.type].kind==="post"?`<div class="fgroup" data-when="net" ${$[a.type].kind==="post"?"":"hidden"}>
      <label class="flabel">Onde vai postar?</label>
      <div class="netgrid">${Qe.map(t=>{let s=Ke(t);return s?`<button type="button" class="netbtn${(a.platform||"instagram")===t?" is-on":""}" data-net="${t}"><span class="pf" style="width:22px;height:22px">${s.svg}</span><span>${c(s.name.replace(" (Twitter)",""))}</span></button>`:""}).join("")}</div>
    </div>`:""}


    <div class="fgroup" data-when="duration" ${re(a.type)?"":"hidden"}>
      <label class="flabel" for="f-dur">Dura\xE7\xE3o</label>
      <select id="f-dur" class="input" name="duration">
        ${Ue.map(t=>`<option value="${t}"${(a.duration||$[a.type].dur)===t?" selected":""}>${pe(t)}</option>`).join("")}
      </select>
    </div>

    <div data-hint></div>

    <div class="fgroup"${de()?" hidden":""}>
      <label class="flabel">Quem vai fazer?</label>
      <div class="whogrid">
        ${o.team.map(t=>`<button type="button" class="whobtn${(a.assignees||[]).includes(t.id)?" is-on":""}" style="--mc:${t.color}" data-who="${t.id}">${ae(t.id,30)}<span>${c(t.name)}</span><i class="whobtn__check">${p("check",14)}</i></button>`).join("")}
      </div>
      <p class="fhelp">${o.team.length>2?"Marque todos que v\xE3o juntos.":"Marque os dois se forem juntos."}</p>
      ${o.team.filter(t=>t.id!==o.me).map(t=>`<label class="list__row notifyrow"><span><b>${p("bell",15)} Avisar ${t.name==="Matheus"||t.name==="Henrique"?"o ":""}${c(t.name)}</b><small data-notifyhelp>${Ae(a,t)}</small></span><input type="checkbox" class="switch" name="notifyPartner" ${a.notifyPartner!==!1?"checked":""}></label>`).join("")}
    </div>

    <div class="fgroup" data-when="location" ${X(a.type)?"":"hidden"}>
      <label class="flabel" for="f-loc">Local</label>
      <input id="f-loc" class="input" name="location" value="${c(a.location||"")}" placeholder="Endere\xE7o ou nome do lugar" autocomplete="off">
      <button type="button" class="btn-text btn-text--sm" data-useaddr hidden>${p("pin",14)} Usar o endere\xE7o cadastrado</button>
    </div>

    <div class="fgroup">
      <label class="flabel" for="f-desc">${c(x.form.desc[0])}${x.clientLike?` <em class="tag">${p("eye",12)} o cliente v\xEA este texto no link dele</em>`:""}</label>
      <textarea id="f-desc" class="input" name="description" rows="3" placeholder="${c(x.form.desc[1])}">${c(a.description||"")}</textarea>
    </div>
    ${we(a.foto)}
    ${tt()}
    <div class="fgroup">
      <label class="flabel" for="f-note">${c(x.form.note[0])} <em class="tag tag--note">${p("eyeoff",12)} ${gt()}</em></label>
      <textarea id="f-note" class="input" name="internalNote" rows="2" placeholder="${c(x.form.note[1])}">${c(a.internalNote||"")}</textarea>
    </div>

    <div class="list">
      <label class="list__row"><span>${p("bell",18)} Lembrete</span>
        <select name="reminder">${be.map(t=>`<option value="${t.v}"${(a.reminder??30)===t.v?" selected":""}>${t.label}</option>`).join("")}</select>
      </label>
      ${e?"":`<label class="list__row"><span>${p("repeat",18)} Repetir</span>
        <select name="repeat">${te.map(t=>`<option value="${t.v}"${l.mode===t.v?" selected":""}>${t.label}</option>`).join("")}</select>
      </label>
      <label class="list__row" data-when="until" hidden><span>${p("calendar",18)} At\xE9</span>
        <input type="date" name="until" value="${l.until}">
      </label>`}
      <label class="list__row"${x.clientLike?"":" hidden"}><span>${p("eye",18)} Aparece no link do cliente</span>
        <input type="checkbox" class="switch" name="visibleToClient" ${a.visibleToClient!==!1?"checked":""}>
      </label>
      ${e?`<label class="list__row"><span>${p("check",18)} Status</span>
        <select name="status">${fe.map(t=>`<option value="${t}"${a.status===t?" selected":""}>${ve[t].label}</option>`).join("")}</select>
      </label>`:""}
    </div>

    ${e?`<button type="button" class="btn btn--danger-soft btn--block" data-delete>${p("trash",18)} Excluir ${j()}</button>`:""}
    <div class="form__spacer"></div>
    <button type="button" class="btn btn--primary fm-save" data-save2>${p("check",18)} Salvar</button>
  </form>`}var Et=["Dom","Seg","Ter","Qua","Qui","Sex","S\xE1b"],qt=["jan","fev","mar","abr","mai","jun","jul","ago","set","out","nov","dez"];function Ie(a){if(!a)return"Escolher";let e=new Date(`${a}T12:00`);return`${Et[e.getDay()]}, ${e.getDate()} ${qt[e.getMonth()]}`}function Ct(a,e,l,i){let t=a.el,s=t.querySelector("[data-editor]"),r=u=>t.querySelector(u);l||(lt(t,s),ft(t,s.title,()=>s.title.dispatchEvent(new Event("input",{bubbles:!0})))),_e(t,e.foto,()=>{delete e.foto,t.querySelector("[data-anexo]")?.remove(),w("A foto sai quando voc\xEA salvar")});let d=at(t,s.title,e.levar||[]),n=()=>{let u=r("[data-hint]");u.innerHTML=At(e,!l),u.querySelectorAll("[data-settime]").forEach(f=>f.onclick=()=>{e.time=f.dataset.settime,s.time.value=e.time,n()}),u.querySelectorAll("[data-setwho]").forEach(f=>f.onclick=()=>{e.assignees=[f.dataset.setwho],t.querySelectorAll("[data-who]").forEach(g=>g.classList.toggle("is-on",e.assignees.includes(g.dataset.who))),n()})},m=()=>{t.querySelector('[data-when="duration"]').hidden=!re(e.type);let u=t.querySelector('[data-when="net"]');u&&(u.hidden=$[e.type].kind!=="post"),t.querySelector('[data-when="location"]').hidden=!X(e.type);let f=o.company(e.companyId),g=r("[data-useaddr]");g.hidden=!(f&&f.address&&s.location.value!==f.address);let M=t.querySelector('[data-when="until"]');M&&(M.hidden=i.mode==="none")};t.querySelectorAll("[data-type]").forEach(u=>u.onclick=()=>{let f=e.type;if(e.type=u.dataset.type,t.querySelectorAll("[data-type]").forEach(g=>g.classList.toggle("is-on",g===u)),s.title.placeholder=$[e.type].placeholder,(!l||f!==e.type)&&(e.duration=re(e.type)?$[e.type].dur:null,s.duration.value=String($[e.type].dur),l||(e.visibleToClient=$[e.type].client,s.visibleToClient.checked=e.visibleToClient)),X(e.type)&&!s.location.value){let g=o.company(e.companyId);g?.address&&(s.location.value=g.address,e.location=g.address)}m(),n()}),t.querySelectorAll("[data-company]").forEach(u=>u.onclick=()=>{e.companyId=u.dataset.company,t.querySelectorAll("[data-company]").forEach(g=>g.classList.toggle("is-on",g===u));let f=o.company(e.companyId);X(e.type)&&f?.address&&!s.location.value&&(s.location.value=f.address,e.location=f.address),m()}),r("[data-newco]").onclick=()=>{Ee(null,u=>{e.companyId=u.id,v(),a.set(yt(e,!!l,i))})},t.querySelectorAll("[data-who]").forEach(u=>u.onclick=()=>{let f=u.dataset.who;e.assignees=e.assignees.includes(f)?e.assignees.filter(q=>q!==f):[...e.assignees,f],u.classList.toggle("is-on",e.assignees.includes(f)),n();let g=t.querySelector("[data-notifyhelp]"),M=o.team.find(q=>q.id!==o.me);g&&M&&(g.textContent=Ae(e,M))});let h=t.querySelector('input[name="notifyPartner"]');h&&(h.onchange=()=>{e.notifyPartner=h.checked;let u=t.querySelector("[data-notifyhelp]"),f=o.team.find(g=>g.id!==o.me);u&&f&&(u.textContent=Ae(e,f))}),r("[data-useaddr]").onclick=()=>{let u=o.company(e.companyId);s.location.value=u.address,e.location=u.address,m()},t.querySelectorAll("[data-net]").forEach(u=>u.onclick=()=>{e.platform=u.dataset.net,t.querySelectorAll("[data-net]").forEach(f=>f.classList.toggle("is-on",f===u))});let v=()=>{e.title=rt(s.title.value.trim(),e.type),$[e.type].kind==="post"&&!e.platform&&(e.platform="instagram"),$[e.type].kind!=="post"&&(e.platform=null),e.date=s.date.value,e.time=s.time.value||"",e.duration=re(e.type)?Number(s.duration.value):null,e.location=X(e.type)?s.location.value.trim():"",e.description=s.description.value.trim(),e.internalNote=s.internalNote.value.trim(),e.levar=d().map(u=>({...u,ok:!!(l?.levar||[]).find(f=>f.t===u.t)?.ok})),e.reminder=Number(s.reminder.value),e.visibleToClient=s.visibleToClient.checked,s.status&&(e.status=s.status.value),s.repeat&&(i.mode=s.repeat.value),s.until&&(i.until=s.until.value)};s.addEventListener("input",()=>{v(),m()}),s.addEventListener("change",()=>{v(),m(),n()});let b=r("[data-delete]");b&&(b.onclick=()=>ht(e.id,null).then(()=>!o.event(e.id)&&a.close())),r("[data-save]").onclick=async()=>{if(v(),!C){if(!e.companyId&&A()){w("Escolha a empresa"),t.querySelector(".cogrid").scrollIntoView({behavior:"smooth",block:"center"});return}if(!e.date)return w("Escolha o dia");if(de()&&o.me&&!e.assignees.length&&(e.assignees=[o.me]),!(!e.assignees.length&&!await z({title:"Ningu\xE9m respons\xE1vel?",text:`Este ${j()} ficar\xE1 sem respons\xE1vel. Deseja salvar assim mesmo?`,ok:"Salvar assim"}))&&!C){C=!0;try{await y()}finally{C=!1}}}};let C=!1,y=async()=>{if(l){if(["date","time","duration","type","assignees","companyId"].some(f=>JSON.stringify(e[f])!==JSON.stringify(l[f]))&&!await Te(e,!1,a,S))return;await Dt(e,l)}else if(i.mode!=="none"){let u=Tt(e.date,i),f=u.filter(q=>G({...e,date:q},{isNew:!0}).some(N=>N.level==="block")),g=u;if(f.length){let q=await J({title:`${f.length} de ${u.length} datas j\xE1 t\xEAm compromisso nesse hor\xE1rio`,text:f.slice(0,6).map(N=>W(N)).join(" \xB7 ")+(f.length>6?" \u2026":""),options:[{label:`Criar s\xF3 nas ${u.length-f.length} datas livres`,value:"free",primary:!0},{label:"Criar em todas mesmo assim",value:"all"}]});if(!q)return;if(q==="free"&&(g=u.filter(N=>!f.includes(N))),!g.length)return w("Nenhuma data livre")}let M=P("s_");await o.upsertMany("events",g.map((q,N)=>({...e,id:N===0?e.id:P("e_"),date:q,seriesId:M})),{activity:{notifyPartner:e.notifyPartner,kind:"series",count:g.length,label:`${$[e.type].label} ${te.find(q=>q.v===i.mode)?.label.toLowerCase()||""} \xE0s ${B(e.time)}`,sample:{companyId:e.companyId,date:g[0]}}}),a.close(),ke("evento",{titulo:`${g.length} ${j()}s marcados!`,texto:`${te.find(q=>q.v===i.mode)?.label||""}${e.time?" \xB7 "+B(e.time):""}`.replace(/^ · /,"")});return}else{if(!await Te(e,!0,a,S)||(await o.upsert("events",{...e}),!o.event(e.id)))return;if(a.close(),e.atendimento){ie({evento:o.event(e.id)||e});return}ke("evento",{titulo:`${ce()} marcado!`,texto:`${e.title||$[e.type]?.label||""} \xB7 ${W(e.date)}${e.time?" \xB7 "+B(e.time):""}. Eu te lembro na hora certa.`});return}a.close()};try{localStorage.setItem("lembra.ajd.ev","1")}catch{}let k=r("[data-vermais]");k&&(k.onclick=()=>{r("[data-typegrid]").classList.add("is-all"),k.remove()});let O=r("[data-save2]");O&&(O.onclick=()=>r("[data-save]")?.click());let T=r("#f-date"),_=r("[data-datetxt]");T&&_&&T.addEventListener("change",()=>{_.textContent=Ie(T.value)});function S(){s.time.value=e.time||"",s.date.value=e.date;{let u=r("[data-datetxt]");u&&(u.textContent=Ie(e.date))}t.querySelectorAll("[data-who]").forEach(u=>u.classList.toggle("is-on",e.assignees.includes(u.dataset.who))),m(),n()}m(),n()}function At(a,e){if(!a.date)return"";let l=G(a,{isNew:e}),i=l.filter(b=>b.level==="block"),t=l.filter(b=>b.level==="warn"),s=l.filter(b=>b.level==="info"),r=le(a,{limit:4}),d=ye(a),n=(a.assignees||[]).length===1?a.assignees[0]:null,m=i.length&&n?o.team.find(b=>b.id!==n&&d.includes(b.id)):null,h=$[a.type],v=b=>`<li class="issue issue--${b.level}">${p(b.level==="block"?"alert":b.level==="warn"?"flag":b.code==="partner"?"user":"bulb",15)}<div><strong>${c(b.title)}</strong><p>${c(b.text)}</p></div></li>`;return`
  <section class="assist">
    <header class="assist__head">${p("sparkle",16)} Assistente</header>
    ${l.length?`<ul class="issues">${[...i,...t,...s].map(v).join("")}</ul>`:a.time?`<p class="assist__ok">${p("check",15)} Hor\xE1rio livre para ${c(se(a.assignees))}, sem conflitos.</p>`:""}
    ${m?`<button type="button" class="tchip tchip--wide" data-setwho="${m.id}">${ae(m.id,18)} Passar para ${c(m.name)} (est\xE1 livre)</button>`:""}
    <div class="assist__sugg">
      <p>${c(h.tip)}</p>
      ${r.length?`<div class="hintbox__times">${r.map(b=>`<button type="button" class="tchip${a.time===b.time?" is-on":""}" data-settime="${b.time}">${B(b.time)}${b.peak?"<small>pico</small>":"<small>livre</small>"}</button>`).join("")}</div>`:`<p class="muted">Nenhum hor\xE1rio livre nesse dia${(a.assignees||[]).length?" para "+c(se(a.assignees)):""}. Tente outro dia${o.team.length>1?" ou outra pessoa":""}.</p>`}
    </div>
  </section>`}async function Te(a,e,l,i){let s=G(a,{isNew:e}).filter(v=>v.level==="block");if(!s.length)return!0;let r=le(a,{limit:2}),d=(a.assignees||[]).length===1?a.assignees[0]:null,n=d&&o.team.find(v=>v.id!==d&&ye(a).includes(v.id)),m=[...r.map(v=>({label:`Mudar para ${B(v.time)} (livre)`,value:"time:"+v.time,primary:!0})),...n?[{label:`Passar para ${n.name} (est\xE1 livre)`,value:"who:"+n.id,primary:!r.length}]:[],{label:"Marcar mesmo assim",value:"force"}],h=await J({title:s[0].code==="duplicate"?"Isso j\xE1 est\xE1 na agenda":"J\xE1 tem compromisso nesse hor\xE1rio",bodyHtml:`<ul class="issues issues--dialog">${s.map(v=>`<li class="issue issue--block">${p("alert",15)}<div><strong>${c(v.title)}</strong><p>${c(v.text)}</p></div></li>`).join("")}</ul>`,options:m});return h?h==="force"?!0:(h.startsWith("time:")&&(a.time=h.slice(5)),h.startsWith("who:")&&(a.assignees=[h.slice(4)]),i(),Te(a,e,l,i)):!1}async function It(a,e){let l={...a,...e},i=G(l).filter(s=>s.level==="block");return i.length?await J({title:"J\xE1 tem compromisso nesse hor\xE1rio",bodyHtml:`<ul class="issues issues--dialog">${i.map(s=>`<li class="issue issue--block">${p("alert",15)}<div><strong>${c(s.title)}</strong><p>${c(s.text)}</p></div></li>`).join("")}</ul>`,options:[{label:"Mover mesmo assim",value:"force",primary:!0}]})==="force":!0}function Tt(a,e){let l=[],i=a,t=e.until&&e.until>=a?e.until:I(a,28);for(;i<=t&&l.length<150;){let s=Z(i).getDay();(e.mode==="daily"||e.mode==="weekdays"&&s>=1&&s<=5||e.mode==="weekly"&&Z(i).getDay()===Z(a).getDay())&&l.push(i),i=I(i,1)}return l}var Lt=["type","companyId","title","time","duration","assignees","location","description","internalNote","levar","reminder","visibleToClient"];async function Dt(a,e){let l=Lt.filter(i=>JSON.stringify(a[i])!==JSON.stringify(e[i]));if(a.seriesId&&l.length){let i=o.state.events.filter(t=>t.seriesId===a.seriesId&&t.date>e.date);if(i.length){let t=await J({title:`${ce()} repetido`,text:"Aplicar as altera\xE7\xF5es a quais eventos?",options:[{label:"S\xF3 a este",value:"one",primary:!0},{label:`A este e aos pr\xF3ximos (${i.length+1})`,value:"next"}]});if(!t)return;if(t==="next"){let s=Object.fromEntries(l.map(r=>[r,a[r]]));await o.upsertMany("events",[{...a},...i.map(r=>({...r,...s}))],{activity:{kind:"series-edit",count:i.length+1,label:`${$[a.type].label} \xB7 a partir de ${a.date.slice(8)}/${a.date.slice(5,7)}`,sample:{companyId:a.companyId,date:a.date}}}),w("S\xE9rie atualizada");return}}}await o.upsert("events",{...a}),w("Altera\xE7\xF5es salvas")}export{Qt as a,Kt as b,Ee as c,Sa as d,Ce as e,Ie as f,It as g};
