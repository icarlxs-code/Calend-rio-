import{a as nt}from"./c-FQ3DTYVO.js";import{a as at,b as st}from"./c-RMOG4VVK.js";import{a as et,d as tt}from"./c-I6WM2OTU.js";import{a as lt,c as ke,z as it}from"./c-CHZEEKVF.js";import{e as ne,g as le}from"./c-XBLM536D.js";import{d as G,e as se,f as ge}from"./c-FME67MZE.js";import{a as ye}from"./c-EPEQKN57.js";import{b as oe}from"./c-JGBCNB5G.js";import{g as ot}from"./c-6DMYTCNT.js";import{C as rt}from"./c-VHS2JEDX.js";import{a as B}from"./c-PPBDSIVS.js";import{f as Ge}from"./c-DRQJG5SI.js";import{d as Xe}from"./c-JPCUGSOF.js";import{b as Ye,c as Ze,d as he}from"./c-C4ASTMSR.js";import{a as Je,b as Ue,c as We,d as te,h as ae,j as D,k as Qe,m as Ke,n as be,p as $e,q as R,u as H,v as k,w as z,x as J}from"./c-CHDNLTHE.js";import{b as p}from"./c-3YR3BBEZ.js";import{a as pe,b as Ne,d as Pe,e as Re,g as o}from"./c-YG5MT2OG.js";import{c as Ve}from"./c-CIEJVWQB.js";import{a as Ae}from"./c-GRVRJIUM.js";import{B as c,D as Q,G as Me,c as Y,d as j,e as I,f as Ie,g as Te,k as Le,l as je,m as F,r as De,t as Oe,u as U,v as W,w as de,z as P}from"./c-BR5BDOS2.js";import{a as h,b as V,c as x,e as He,f as A,h as ue,i as K,j as ze,l as E,n as Be,o as me,p as ve,q as Z,r as Fe,s as fe,t as ee}from"./c-KQWVQMBI.js";var ft={Empresa:"Pura Vida",Local:"Hospital Santa Clara",Turma:"9\xBA ano B",Obra:"Residencial Aurora",Cliente:"Maria Silva",Setor:"Linha de produ\xE7\xE3o 2",Unidade:"3\xBA Batalh\xE3o",Projeto:"Novo site",Plataforma:"iFood",\u00C1rea:"Talh\xE3o 3",Mat\u00E9ria:"Matem\xE1tica"};function zt(){let a=o.companiesSorted(),e=j(),i=Ie(e),l=I(i,6);return`
  <header class="hdr">
    <div class="hdr__row">
      <div class="hdr__titles"><p class="hdr__eyebrow">${a.length} ${a.length===1?E(!1,!0):E(!0,!0)}</p><h1>${E(!0)}</h1></div>
      <div class="hdr__actions"><button class="btn btn--primary btn--sm" data-action="new-company">${p("plus",16)} ${K()}</button></div>
    </div>
  </header>
  <div class="page">
    ${a.length?"":$e(`${ze()} ${E(!1,!0)} ainda`,`Cadastre ${x.entity.hint} com nome, cor e foto. Assim cada compromisso fica organizado no lugar certo.`,`<button class="btn btn--primary" data-action="new-company">${p("plus",18)} Cadastrar ${E(!1,!0)}</button>`)}
    <div class="colist">
      ${a.map(t=>{let s=o.eventsBetween(i,l,{companyId:t.id}),r=o.state.events.filter(d=>d.companyId===t.id&&d.date>=e&&d.status!=="feito").sort((d,n)=>(d.date+d.time).localeCompare(n.date+n.time))[0];return`<button class="cocard" style="--cc:${t.color};--cc-soft:${Q(t.color,.1)}" data-action="open-company" data-id="${t.id}">
          <div class="cocard__top">
            ${D(t,48)}
            <div class="cocard__name"><strong>${c(t.name)}</strong><small>${r?`<b>${c(U(r.date))}${r.time?" "+r.time:""}</b> \xB7 ${c(r.title||h[r.type].label)}`:"Nada agendado"}</small></div>${s.length?`<em class="cocard__n" title="nesta semana">${s.length}</em>`:""}
            ${p("right",18,"muted")}
          </div>
        </button>`}).join("")}
    </div>
  </div>`}function Bt(a){let e=R({className:"sheet--tall",html:ct(a),onMount:i=>bt(i,a)});e.refresh=()=>o.company(a)?e.set(ct(a)):e.close()}function ct(a){let e=o.company(a);if(!e)return"";let i=j(),l=Te(i),t=o.eventsBetween(`${l}-01`,`${l}-31`,{companyId:a}),s=o.eventsBetween(i,I(i,30),{companyId:a}),r=o.eventsBetween(I(i,-14),I(i,-1),{companyId:a}).reverse(),d=b=>t.filter($=>b.includes($.type)).length,n=t.filter(b=>b.status==="feito").length,m="",f=s.map(b=>{let $=b.date!==m?`<h4 class="dayhead">${c(W(b.date))}</h4>`:"";return m=b.date,$+be(b)}).join("");return`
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
      <h2 class="block__title">${c(Oe(l))}</h2>
      <div class="mstats mstats--5">
        <div><b>${d(["feed","carrossel"])}</b><span>feed</span></div>
        <div><b>${d(["reels"])}</b><span>reels</span></div>
        <div><b>${d(["story"])}</b><span>stories</span></div>
        <div><b>${d(["captacao"])}</b><span>capta\xE7\xF5es</span></div>
        <div><b>${t.length?Math.round(n/t.length*100):0}%</b><span>feito</span></div>
      </div>
    </section>

    ${e.pagamento?.valor?`<button class="cpaycard" data-act="fin">${p("cash",18)}<span><b>Voc\xEA recebe ${c(lt(e.pagamento.valor))}</b><small>${c(ke[e.pagamento.freq]||"Todo m\xEAs")}${e.pagamento.freq==="avulso"?"":` \xB7 dia ${e.pagamento.dia}${e.pagamento.freq==="quinzenal"?` e ${e.pagamento.dia2}`:""}`} \xB7 s\xF3 voc\xEA v\xEA</small></span>${p("right",16)}</button>`:""}
    ${e.address||e.contact||e.notes?`<ul class="rows">
      ${e.address?`<li><span class="rows__k">${p("pin",16)} Endere\xE7o</span><a class="rows__v link" href="https://maps.apple.com/?q=${encodeURIComponent(e.address)}" target="_blank" rel="noopener">${c(e.address)}</a></li>`:""}
      ${e.contact?`<li><span class="rows__k">${p("user",16)} Contato</span><span class="rows__v">${c(e.contact)}</span></li>`:""}
      ${e.notes?`<li><span class="rows__k">${p("note",16)} Observa\xE7\xF5es</span><span class="rows__v">${c(e.notes)}</span></li>`:""}
    </ul>`:""}

    <section class="block">
      <h2 class="block__title">Pr\xF3ximos 30 dias</h2>
      ${f||$e("Nada agendado","Toque em + para marcar o primeiro compromisso aqui.")}
    </section>

    ${r.length?`<section class="block">
      <h2 class="block__title">\xDAltimas 2 semanas</h2>
      ${r.map(b=>be(b,{showDate:!0,compact:!0})).join("")}
    </section>`:""}
    ${o.canEdit("companies",e)?`<button type="button" class="btn btn--danger-soft btn--block" data-act="delete2">${p("trash",18)} Excluir ${E(!1,!0)}</button>`:""}
  </div>`}function bt(a,e){let i=a.el;(i.querySelector('[data-act="edit"]')||{}).onclick=()=>_e(e),i.querySelector('[data-act="new"]').onclick=async()=>{let{openEventEditor:t}=await import("./c-IIY5AMOT.js");t({companyId:e})};let l=(t,s)=>{let r=i.querySelector(`[data-act="${t}"]`);r&&(r.onclick=s)};l("share",()=>Se(e)),l("clientview",()=>$t(e)),l("delete",()=>we(e,{onDone:()=>a.close()})),l("fin",()=>it()),l("delete2",()=>we(e,{onDone:()=>a.close()}))}async function we(a,{onDone:e}={}){let i=o.company(a);if(!i)return!1;let l=o.state.events.filter(d=>d.companyId===a);if(!await z({title:`Excluir ${i.name}?`,text:l.length?`${l.length===1?"O compromisso daqui vai":`Os ${l.length} compromissos daqui v\xE3o`} junto para a lixeira por 24 horas. O link do cliente deixa de funcionar.`:"Vai para a lixeira por 24 horas. O link do cliente deixa de funcionar.",html:l.length?le([...l].sort((d,n)=>d.date<n.date?-1:1)):"",ok:"Excluir",danger:!0}))return!1;let s=o.company(a);if(!s)return!1;if(!o.canEdit("companies",s))return o._denied("companies",s),!1;let r=Ve();return l.length&&await o.removeMany("events",l.map(d=>d.id),{via:"empresa",lote:r}),await o.remove("companies",a,{via:"empresa",lote:r}),e&&e(),ne(r,`${i.name} exclu\xEDda${l.length?` com ${l.length} ${l.length===1?"compromisso":"compromissos"}`:""}`),!0}function _e(a=null,e=null){let i=a?o.company(a):null,l=o.state.companies.map(d=>d.color),t=i?{...i}:{id:P("c_"),name:"",color:Z.find(d=>!l.includes(d))||Z[0],logo:null,instagram:"",address:"",contact:"",notes:"",shareToken:null},s=()=>`
    ${H(i?`Editar ${E(!1,!0)}`:`${K()} ${E(!1,!0)}`,{left:'<button class="btn-text" data-close>Cancelar</button>',right:'<button class="btn btn--primary btn--sm" data-save>Salvar</button>'})}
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
        <input id="c-name" class="input" name="name" value="${c(t.name)}" placeholder="Ex.: ${c(ft[x.entity.one]||"Pura Vida")}" autocomplete="off" maxlength="60">
      </div>
      <div class="fgroup">
        <label class="flabel">Cor no calend\xE1rio</label>
        <div class="palette">
          ${Z.map(d=>`<button type="button" class="swatch${t.color===d?" is-on":""}" style="background:${d}" data-color="${d}" aria-label="Cor ${d}">${p("check",16)}</button>`).join("")}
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
        <p class="fhelp">${A()?"Avisos, lembretes, \u201CJ\xE1 postou?\u201D, cobran\xE7as de atraso e dicas desta empresa":`Avisos, lembretes e cobran\xE7as de atraso ${ue()?"desta":"deste"} ${c(E(!1,!0))}`} chegam s\xF3 para quem estiver marcado.</p>
      </div>
      <div class="fgroup cpay">
        <label class="flabel">${p("cash",14)} Quanto ${ue()?"essa":"esse"} ${c(x.entity.one||"cliente")} me paga <small>(s\xF3 voc\xEA v\xEA)</small></label>
        <div class="row2"><input class="input" name="payValor" inputmode="decimal" placeholder="R$ 0,00" value="${t.pagamento?.valor?c(String(t.pagamento.valor).replace(".",",")):""}">
          <select class="input" name="payFreq">${Object.entries(ke).map(([d,n])=>`<option value="${d}"${(t.pagamento?.freq||"mensal")===d?" selected":""}>${n}</option>`).join("")}</select></div>
        <div class="row2 cpay__dias"><div><label class="flabel">Dia do pagamento</label><input class="input" name="payDia" type="number" min="1" max="31" placeholder="Ex.: 15" value="${c(String(t.pagamento?.dia||""))}"></div>
          <div><label class="flabel">2\xBA dia (quinzenal) / data (freela)</label><input class="input" name="payDia2" placeholder="Ex.: 30 ou 20/12" value="${c(t.pagamento?.freq==="avulso"&&t.pagamento?.data?t.pagamento.data.split("-").reverse().slice(0,2).join("/"):String(t.pagamento?.dia2||""))}"></div></div>
        <p class="fhelp">Entra sozinho no Financeiro e o Lembra avisa no dia. O cliente n\xE3o v\xEA nada disso.</p>
      </div>
      <div class="fgroup"${A()?"":" hidden"}>
        <label class="flabel" for="c-niche">O que a empresa faz (para as dicas)</label>
        <input id="c-niche" class="input" name="niche" value="${c(t.niche||et(t))}" placeholder="Ex.: hamburgueria artesanal, loja de roupas femininas" autocomplete="off" maxlength="160">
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
      ${i?`<button type="button" class="btn btn--danger-soft btn--block" data-delete>${p("trash",18)} Excluir ${E(!1,!0)}</button>`:""}
      <div class="form__spacer"></div>
    </form>`,r=d=>{let n=d.el,m=n.querySelector("form"),f=()=>{t.name=m.name.value.trim(),t.instagram=m.instagram.value.trim().replace(/^@/,""),t.niche=m.niche.value.trim(),t.notifyOnly=n.querySelector("[data-only].is-on")?.dataset.only||null,t.address=m.address.value.trim(),t.contact=m.contact.value.trim(),t.notes=m.notes.value.trim();let w=Ge(m.payValor.value),y=m.payFreq.value,T=Math.min(31,Math.max(1,parseInt(m.payDia.value,10)||0))||null,_=m.payDia2.value.trim();if(w>0){let C={...t.pagamento||{},valor:w,freq:y,dia:T||5};if(y==="quinzenal"&&(C.dia2=Math.min(31,parseInt(_,10)||30)),y==="avulso"){let L=/^(\d{1,2})\/(\d{1,2})(?:\/(\d{2,4}))?$/.exec(_),u=j();C.data=L?`${L[3]?L[3].length===2?"20"+L[3]:L[3]:u.slice(0,4)}-${L[2].padStart(2,"0")}-${L[1].padStart(2,"0")}`:`${u.slice(0,8)}${String(T||Number(u.slice(8))).padStart(2,"0")}`}C.desde||(C.desde=j().slice(0,8)+"01"),t.pagamento=C}else delete t.pagamento},b=()=>n.querySelector("[data-preview]").innerHTML=D({...t,name:m.name.value||"?"},88,24);m.name.addEventListener("input",b),n.querySelectorAll("[data-only]").forEach(w=>w.onclick=()=>n.querySelectorAll("[data-only]").forEach(y=>y.classList.toggle("is-on",y===w))),n.querySelectorAll("[data-color]").forEach(w=>w.onclick=()=>{t.color=w.dataset.color,n.querySelectorAll("[data-color]").forEach(y=>y.classList.toggle("is-on",y===w)),b()}),n.querySelector("[data-customcolor]").oninput=w=>{t.color=w.target.value,n.querySelectorAll("[data-color]").forEach(y=>y.classList.remove("is-on")),b()},n.querySelector("[data-file]").onchange=async w=>{let y=w.target.files[0];if(y)try{f(),t.logo=await Me(y,160),d.set(s())}catch{k("N\xE3o foi poss\xEDvel ler essa imagem")}};let $=n.querySelector("[data-rmlogo]");$&&($.onclick=()=>{f(),t.logo=null,d.set(s())});let S=n.querySelector("[data-delete]");S&&(S.onclick=()=>we(t.id,{onDone:()=>d.close()})),n.querySelector("[data-save]").onclick=async()=>{if(f(),!t.name)return m.name.focus(),k("Digite o nome");await o.upsert("companies",{...t}),d.close(),k(i?"Atualizado":"Cadastrado"),e&&e(o.company(t.id))}};R({className:"sheet--tall",html:s(),onMount:r})}async function Se(a){let e=o.company(a),i=o.mode==="cloud",l="";i?(await o.ensureShareToken(e),await o.publishCompany(a),l=Pe(o.company(a).shareToken)):l=Re(await Ne(pe(e,o.state.events,{maxFuture:90})));let t=`
    ${H("Link do cliente")}
    <div class="share">
      <div class="share__co">${D(e,56)}<div><strong>${c(e.name)}</strong><small>v\xEA somente o pr\xF3prio cronograma</small></div></div>
      <ul class="checks">
        <li>${p("check",16)} Somente os eventos da ${c(e.name)}</li>
        <li>${p("check",16)} Sem notas internas e sem outras empresas</li>
        <li>${p("check",16)} Somente leitura: o cliente n\xE3o consegue alterar nada</li>
        <li>${p(i?"check":"alert",16)} ${i?"Sempre atualizado: tudo que voc\xEAs mudarem aparece para o cliente":"Foto do cronograma atual (pr\xF3ximos 90 dias). Quando mudar algo, envie o link de novo"}</li>
      </ul>
      <div class="share__link"><input readonly value="${c(l)}" data-link></div>
      <div class="share__btns">
        <button class="btn btn--primary btn--block" data-sharebtn>${p("share",18)} Enviar para o cliente</button>
        <button class="btn btn--soft btn--block" data-copy>${p("copy",18)} Copiar link</button>
        <a class="btn btn--ghost btn--block" href="${c(l)}" target="_blank" rel="noopener">${p("eye",18)} Ver como o cliente v\xEA</a>
      </div>
      ${i?'<button class="btn-text btn-text--sm btn-text--danger" data-revoke>Gerar novo link (o antigo para de funcionar)</button>':'<p class="fhelp">Dica: ative a sincroniza\xE7\xE3o na nuvem (Ajustes) para o link ficar sempre atualizado automaticamente.</p>'}
    </div>`;R({html:t,onMount:s=>{let r=s.el;r.querySelector("[data-copy]").onclick=async()=>{try{await navigator.clipboard.writeText(l),k("Link copiado")}catch{r.querySelector("[data-link]").select(),k("Selecione e copie o link")}},r.querySelector("[data-sharebtn]").onclick=async()=>{let n=`Ol\xE1! Este \xE9 o cronograma de conte\xFAdo da ${e.name}. Por aqui voc\xEAs acompanham tudo o que est\xE1 planejado: posts, stories, reels e capta\xE7\xF5es.`;if(navigator.share)try{await navigator.share({title:`Cronograma \xB7 ${e.name}`,text:n,url:l})}catch{}else await navigator.clipboard?.writeText(`${n}
${l}`),k("Mensagem copiada")};let d=r.querySelector("[data-revoke]");d&&(d.onclick=async()=>{await z({title:"Gerar um novo link?",text:"Quem tiver o link antigo n\xE3o conseguir\xE1 mais ver o cronograma.",ok:"Gerar novo link",danger:!0})&&(await o.regenerateShareToken(o.company(a)),s.close(),Se(a))})}})}async function $t(a){let e=o.company(a);if(!e)return;let{showClient:i}=await import("./c-HKLRI4CK.js"),{sanitizePayload:l}=await import("./c-RXH3ZEKT.js"),t=l(pe(e,o.state.events)),s=document.createElement("div");s.className="client-preview",s.innerHTML=`<div class="client-preview__bar"><button class="btn btn--soft btn--sm" data-closepv>${p("left",16)} Voltar</button><span>Assim o cliente v\xEA</span><button class="btn btn--primary btn--sm" data-sendpv>${p("share",16)} Enviar</button></div><div class="client-preview__body"></div>`,document.body.appendChild(s),document.body.classList.add("has-sheet"),i(s.querySelector(".client-preview__body"),t,{canGoBack:!1,preview:!0});let r=()=>{s.remove(),document.body.classList.toggle("has-sheet",!!document.querySelector(".sheet-wrap"))};s.querySelector("[data-closepv]").onclick=r,s.querySelector("[data-sendpv]").onclick=()=>{r(),Se(a)}}function fa(a){let e=R({html:dt(a),className:"sheet--tall",onMount:i=>ht(i,a)});e.refresh=()=>{if(!o.event(a))return e.close();e.set(dt(a))}}function dt(a){let e=o.event(a);if(!e)return"";let i=o.company(e.companyId),l=i?.color||"#666",t=fe.find(n=>n.v===(e.reminder??30)),s=e.seriesId?o.state.events.filter(n=>n.seriesId===e.seriesId).length:0,r=o.canEdit("events",e),d=o.member(o.ownerOf("events",e))?.name||"o parceiro";return`
  ${H("",{right:r?'<button class="btn-text" data-act="edit">Editar</button>':""})}
  <div class="detail">
    <div class="detail__hero" style="--cc:${l};--cc-soft:${Q(l,.12)}">
      <div class="detail__co">${D(i,40)}<div><strong>${c(i?.name||"Sem "+E(!1,!0))}</strong>${i?.instagram?`<small>@${c(i.instagram)}</small>`:""}</div>${Qe(e.type,{solid:!0})}</div>
      <h2><span class="pfrow">${We(e,24)}</span>${c(e.title||h[e.type].label)}</h2>
      <p class="detail__when">${p("calendar",15)} ${c(U(e.date))}, ${c(De(e.date).split(", ")[1])} \xB7 ${p("clock",15)} ${c(Ke(e))}</p>
    </div>

    ${r?"":`<p class="detail__lock">${p("eye",14)} Cadastrado por ${c(d)} \u2014 ${o.canComplete(e)?"voc\xEA \xE9 respons\xE1vel: pode marcar o andamento, mas n\xE3o editar.":"voc\xEA s\xF3 pode ver. Use \u201CDuplicar\u201D para criar uma c\xF3pia sua."}</p>`}
    <div class="seg seg--status"${r||o.canComplete(e)?"":" hidden"}>
      ${ve.map(n=>`<button class="seg__btn${e.status===n?" is-on":""} st-${n}" data-status="${n}">${n==="feito"?p("check",14):""}${me[n].label}</button>`).join("")}
    </div>
    ${e.atendimento&&r?`<button class="wa__abrir wa__abrir--${c(e.atendimento)}" data-act="wa"><span>${{confirmado:"Cliente confirmou",remarcacao:"Cliente pediu outro hor\xE1rio",faltou:"Cliente faltou"}[e.atendimento]||"Aguardando o cliente confirmar"}</span><b>WhatsApp \u2192</b></button>`:""}
    ${o.team.length>1&&o.mode==="cloud"&&e.status!=="feito"&&e.status!=="cancelado"?(e.assignees||[]).filter(n=>n&&n!==o.me&&o.member(n)).map(n=>`<button class="btn btn--soft btn--sm toquebtn" data-toque="${c(n)}">\u{1F44B} Lembrar ${c((o.member(n).name||"").split(" ")[0])}</button>`).join(""):""}

    ${e.status==="feito"&&(e.assignees||[]).concat(e.createdBy).includes(o.me)&&o.mode==="cloud"?`<button class="storybtn" data-act="story"><span class="storybtn__ic">${p("camera",20)}</span>${(()=>{let n=rt("w",`e:${e.id}`);return n.ja?"<span><b>Postar outro story</b><small>O b\xF4nus dessa voc\xEA j\xE1 ganhou \u2714\uFE0F \xB7 some em 24 h</small></span></button>":`<span><b>Postar story do que voc\xEA fez</b><small>${n.got?`+${n.total} XP agora`:"Foto tirada agora"}${n.badges[0]?` \xB7 desbloqueia \u201C${c(n.badges[0].name())}\u201D`:n.lv1>n.lv0?` \xB7 sobe pro n\xEDvel ${n.lv1}`:" \xB7 XP em dobro"} \xB7 some em 24 h</small></span><i class="storybtn__x2">2\xD7</i></button>`})()}`:""}
    <ul class="rows">
      ${ce()?"":`<li><span class="rows__k">${p("users",16)} Respons\xE1vel</span><span class="rows__v">${(e.assignees||[]).map(n=>te(n,22)).join("")} ${c(ae(e.assignees))}</span></li>`}
      ${e.location?`<li><span class="rows__k">${p("pin",16)} Local</span><a class="rows__v link" href="https://maps.apple.com/?q=${encodeURIComponent(e.location)}" target="_blank" rel="noopener">${c(e.location)}</a></li>`:""}
      ${h[e.type].kind!=="post"||e.duration?`<li><span class="rows__k">${p("clock",16)} Dura\xE7\xE3o</span><span class="rows__v">${c(de(Be(e)))}</span></li>`:""}
      <li><span class="rows__k">${p("bell",16)} Lembrete</span><span class="rows__v">${c(t?.label||"\u2014")}</span></li>
      ${s?`<li><span class="rows__k">${p("repeat",16)} Repeti\xE7\xE3o</span><span class="rows__v">${s} eventos na s\xE9rie</span></li>`:""}
      ${x.clientLike?`<li><span class="rows__k">${p(e.visibleToClient===!1?"eyeoff":"eye",16)} Cliente</span><span class="rows__v">${e.visibleToClient===!1?"N\xE3o aparece para o cliente":"Aparece no link do cliente"}</span></li>`:""}
    </ul>

    ${e.description?`<div class="textbox"><h4>${c(x.form.desc[0])}</h4><p>${c(e.description)}</p></div>`:""}
    ${e.levar?.length?`<div data-llista>${he(e.levar)}</div>`:""}
    ${e.internalNote?`<div class="textbox textbox--note"><h4>${p("eyeoff",13)} ${c(x.form.note[0])} (${ut()})</h4><p>${c(e.internalNote)}</p></div>`:""}

    <div class="actions">
      <button data-act="ics">${p("bell",20)}<span>Lembrete no iPhone</span></button>
      ${r?`<button data-act="tomorrow">${p("right",20)}<span>Passar p/ amanh\xE3</span></button>`:""}
      <button data-act="dup">${p("copy",20)}<span>Duplicar</span></button>
      ${r?`<button data-act="del" class="is-danger">${p("trash",20)}<span>Excluir</span></button>`:""}
    </div>
    <p class="detail__meta">Criado por ${c(o.member(e.createdBy)?.name||"\u2014")}${e.updatedAt?" \xB7 atualizado "+new Date(e.updatedAt).toLocaleString("pt-BR",{day:"2-digit",month:"2-digit",hour:"2-digit",minute:"2-digit"}):""}</p>
  </div>`}function ht(a,e){let i=a.el,l=i.querySelector("[data-llista]");l&&(l.onclick=async s=>{let r=s.target.closest("[data-li]");if(!r)return;let d=o.event(e),n=(d.levar||[]).map((m,f)=>f===+r.dataset.li?{...m,ok:!m.ok}:m);l.innerHTML=he(n),await o.upsert("events",{...d,levar:n}),n.every(m=>m.ok)&&k("Tudo na bolsa! \u{1F392}")}),i.querySelectorAll("[data-status]").forEach(s=>s.onclick=async()=>{let r=o.event(e),d=s.getBoundingClientRect();if(await o.upsert("events",{...r,status:s.dataset.status}),s.dataset.status==="feito"&&r.status!=="feito"&&o.event(e)?.status==="feito"){let n=r.date===j()?o.eventsOn(r.date,{person:o.me}).filter(m=>m.status!=="feito").length:null;k(Xe({el:d,left:n}))}});let t=(s,r)=>{let d=i.querySelector(`[data-act="${s}"]`);d&&(d.onclick=r)};i.querySelectorAll("[data-toque]").forEach(s=>s.onclick=async()=>{s.disabled=!0;let{lembrarParceiro:r}=await import("./c-CBRKLJCN.js"),d=await r(o.event(e),s.dataset.toque);k(d.ok?`Pronto: ${o.member(s.dataset.toque)?.name?.split(" ")[0]||"a pessoa"} recebeu o lembrete \u{1F44B}`:d.erro),d.ok||(s.disabled=!1)}),t("edit",()=>xe({id:e})),t("story",()=>{let s=o.event(e);ot({title:s.title||h[s.type]?.label||"",ref:`e:${e}`,kind:"w"})}),t("wa",()=>oe({evento:o.event(e)})),t("dup",async()=>{let r={...o.event(e),id:P("e_"),status:"pendente",seriesId:null,createdAt:null,createdBy:null};await o.upsert("events",r),a.close(),k(`${re()} duplicado`),xe({id:r.id})}),t("tomorrow",async()=>{let s=o.event(e);await _t(s,{date:I(s.date,1)})&&(await o.upsert("events",{...s,date:I(s.date,1)}),k("Movido para "+U(I(s.date,1)).toLowerCase(),{action:"Desfazer",onAction:()=>o.upsert("events",{...o.event(e),date:s.date})}))}),t("ics",()=>{let s=o.event(e);tt([s],`${h[s.type].label}-${s.date}.ics`,Ae.appName)}),t("del",()=>pt(e,a))}async function pt(a,e){let i=o.event(a),l=[a];if(i.seriesId){let n=o.state.events.filter(m=>m.seriesId===i.seriesId&&m.date>=i.date).map(m=>m.id);if(n.length>1){let m=await J({title:`Excluir ${O()} repetido`,bodyHtml:le(o.state.events.filter(f=>f.seriesId===i.seriesId&&f.date>=i.date).sort((f,b)=>f.date<b.date?-1:1)),options:[{label:"S\xF3 este",value:"one",danger:!0},{label:`Este e os pr\xF3ximos (${n.length})`,value:"next",danger:!0}]});if(!m)return;m==="next"&&(l=n)}else if(!await z({title:`Excluir este ${O()}?`,ok:"Excluir",danger:!0}))return}else if(!await z({title:`Excluir este ${O()}?`,text:o.team.length>1?"Ele some da agenda de todos.":"Ele some da sua agenda.",ok:"Excluir",danger:!0}))return;let t=l.map(n=>o.event(n)).filter(Boolean),s=window.__motion,r=s&&s.guardar([...document.querySelectorAll("#view .ecard")].find(n=>n.dataset.id===a)),d=await o.removeMany("events",l,{via:t.length>1?"lote":"manual"});s&&!o.event(a)&&s.excluido(r),e&&e.close(),ne(d,l.length>1?`${l.length} ${O()}s exclu\xEDdos`:`${re()} exclu\xEDdo`)}function xe({id:a=null,date:e=null,companyId:i=null,type:l=null,time:t=null,assignees:s=null,title:r="",duration:d=null,atendimento:n="",salvarDireto:m=!1}={}){let f=a?o.event(a):null;if(f&&!o.canEdit("events",f)){o._denied("events",f);return}let b=o.companiesSorted(),$=l||(V.includes("feed")?"feed":V[0]),S=f?JSON.parse(JSON.stringify(f)):{id:P("e_"),type:$,companyId:i||B.monthCompany||(b.length===1?b[0].id:null),title:r||"",date:e||(B.tab==="mes"?B.monthSel:B.date)||j(),time:t||h[$].best[0]||"12:00",duration:d||(["shoot","meeting","work","other"].includes(h[$].kind)?h[$].dur:null),...n?{atendimento:n}:{},assignees:s||(B.person!=="all"?[B.person]:o.me?[o.me]:[]),location:"",description:"",internalNote:"",reminder:30,visibleToClient:h[$].client,status:"pendente"};if(!f&&!t&&!A()){let _=se(S,{limit:6}).map(C=>C.time).sort();if(_.length)S.time=_[0];else if(S.date===j()){let C=Math.ceil((je()+30)/30)*30;C<1440&&(S.time=Le(C))}}let w=f?JSON.parse(JSON.stringify(f)):null,y={mode:"none",until:I(S.date,28)},T=R({className:"sheet--tall",html:mt(S,!!f,y),onMount:_=>kt(_,S,w,y)});if(m&&n&&!f&&T.panel.querySelector("[data-save]")?.click(),!f&&!n){let _=document.createElement("button");_.type="button",_.className="wa__atalho",_.innerHTML="<span>Cliente pediu pelo WhatsApp?</span><b>Achar hor\xE1rio livre \u2192</b>",_.onclick=()=>{T.close(),oe({revisar:xe})},T.el.querySelector("form")?.prepend(_)}return T}function Ee(a,e){let i=(a.assignees||[]).includes(e.id);return a.notifyPartner===!1?i?`Sem aviso agora. Como ${e.name} \xE9 respons\xE1vel, ele ainda recebe os lembretes do hor\xE1rio.`:`${e.name} n\xE3o recebe aviso nem lembretes deste evento. Fica s\xF3 na agenda.`:`${e.name} recebe o aviso de que voc\xEA marcou e os lembretes do hor\xE1rio.`}var O=()=>A()?"evento":"compromisso",re=()=>A()?"Evento":"Compromisso",ce=()=>o.team.length<2,ut=()=>ce()?"s\xF3 voc\xEA v\xEA":`s\xF3 ${o.team.length>2?"a equipe":"voc\xEAs"} veem`,ie=a=>["shoot","meeting","work","other"].includes(h[a].kind),X=a=>["shoot","meeting"].includes(h[a].kind);function mt(a,e,i){let l=o.companiesSorted();return`
  ${H(e?`Editar ${O()}`:`Novo ${O()}`,{left:'<button class="btn-text" data-close>Cancelar</button>',right:'<button type="button" hidden data-save>Salvar</button>'})}
  <form class="form form--fm" data-editor onsubmit="return false">
    ${e||(()=>{try{return localStorage.getItem("lembra.ajd.ev")==="1"}catch{return!1}})()?"":at()}
    <div class="fgroup">
      <label class="flabel" for="f-title">T\xEDtulo</label>
      <input id="f-title" class="input" name="title" value="${c(a.title)}" placeholder="${c(h[a.type].placeholder)}" autocomplete="off" maxlength="120">
    </div>
    <div class="fgroup row2 evdh">
      <div><label class="flabel" for="f-date">${p("calendar",13)} Dia</label><label class="evdate"><span data-datetxt>${c(qe(a.date))}</span><input id="f-date" class="input" type="date" name="date" value="${a.date}" required aria-label="Dia"></label></div>
      <div><label class="flabel" for="f-time">${p("clock",13)} Hor\xE1rio</label><input id="f-time" class="input" type="time" name="time" value="${a.time||""}" step="300"></div>
    </div>
    <div class="fgroup">
      <label class="flabel">O que \xE9?</label>
      <div class="typegrid${V.indexOf(a.type)>3?" is-all":""}" data-typegrid>
        ${V.map((t,s)=>`<button type="button" class="typebtn tbadge--${t}${a.type===t?" is-on":""}"${He(t)} data-type="${t}">${p(h[t].icon,20)}<span>${h[t].label}</span></button>`).join("")}
      </div>
    </div>

    <div class="fgroup">
      <label class="flabel">${E()}${A()?"":' <em class="tag">opcional</em>'}</label>
      <div class="cogrid">
        ${l.map(t=>`<button type="button" class="cobtn${a.companyId===t.id?" is-on":""}" style="--cc:${t.color}" data-company="${t.id}">${D(t,26,7)}<span>${c(t.name)}</span></button>`).join("")}
        <button type="button" class="cobtn cobtn--add" data-newco>${p("plus",18)}<span>${K()} ${E(!1,!0)}</span></button>
      </div>
    </div>

    ${V.some(t=>h[t].kind==="post")||h[a.type].kind==="post"?`<div class="fgroup" data-when="net" ${h[a.type].kind==="post"?"":"hidden"}>
      <label class="flabel">Onde vai postar?</label>
      <div class="netgrid">${Je.map(t=>{let s=Ue(t);return s?`<button type="button" class="netbtn${(a.platform||"instagram")===t?" is-on":""}" data-net="${t}"><span class="pf" style="width:22px;height:22px">${s.svg}</span><span>${c(s.name.replace(" (Twitter)",""))}</span></button>`:""}).join("")}</div>
    </div>`:""}


    <div class="fgroup" data-when="duration" ${ie(a.type)?"":"hidden"}>
      <label class="flabel" for="f-dur">Dura\xE7\xE3o</label>
      <select id="f-dur" class="input" name="duration">
        ${Fe.map(t=>`<option value="${t}"${(a.duration||h[a.type].dur)===t?" selected":""}>${de(t)}</option>`).join("")}
      </select>
    </div>

    <div data-hint></div>

    <div class="fgroup"${ce()?" hidden":""}>
      <label class="flabel">Quem vai fazer?</label>
      <div class="whogrid">
        ${o.team.map(t=>`<button type="button" class="whobtn${(a.assignees||[]).includes(t.id)?" is-on":""}" style="--mc:${t.color}" data-who="${t.id}">${te(t.id,30)}<span>${c(t.name)}</span><i class="whobtn__check">${p("check",14)}</i></button>`).join("")}
      </div>
      <p class="fhelp">${o.team.length>2?"Marque todos que v\xE3o juntos.":"Marque os dois se forem juntos."}</p>
      ${o.team.filter(t=>t.id!==o.me).map(t=>`<label class="list__row notifyrow"><span><b>${p("bell",15)} Avisar ${t.name==="Matheus"||t.name==="Henrique"?"o ":""}${c(t.name)}</b><small data-notifyhelp>${Ee(a,t)}</small></span><input type="checkbox" class="switch" name="notifyPartner" ${a.notifyPartner!==!1?"checked":""}></label>`).join("")}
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
    ${Ye()}
    <div class="fgroup">
      <label class="flabel" for="f-note">${c(x.form.note[0])} <em class="tag tag--note">${p("eyeoff",12)} ${ut()}</em></label>
      <textarea id="f-note" class="input" name="internalNote" rows="2" placeholder="${c(x.form.note[1])}">${c(a.internalNote||"")}</textarea>
    </div>

    <div class="list">
      <label class="list__row"><span>${p("bell",18)} Lembrete</span>
        <select name="reminder">${fe.map(t=>`<option value="${t.v}"${(a.reminder??30)===t.v?" selected":""}>${t.label}</option>`).join("")}</select>
      </label>
      ${e?"":`<label class="list__row"><span>${p("repeat",18)} Repetir</span>
        <select name="repeat">${ee.map(t=>`<option value="${t.v}"${i.mode===t.v?" selected":""}>${t.label}</option>`).join("")}</select>
      </label>
      <label class="list__row" data-when="until" hidden><span>${p("calendar",18)} At\xE9</span>
        <input type="date" name="until" value="${i.until}">
      </label>`}
      <label class="list__row"${x.clientLike?"":" hidden"}><span>${p("eye",18)} Aparece no link do cliente</span>
        <input type="checkbox" class="switch" name="visibleToClient" ${a.visibleToClient!==!1?"checked":""}>
      </label>
      ${e?`<label class="list__row"><span>${p("check",18)} Status</span>
        <select name="status">${ve.map(t=>`<option value="${t}"${a.status===t?" selected":""}>${me[t].label}</option>`).join("")}</select>
      </label>`:""}
    </div>

    ${e?`<button type="button" class="btn btn--danger-soft btn--block" data-delete>${p("trash",18)} Excluir ${O()}</button>`:""}
    <div class="form__spacer"></div>
    <button type="button" class="btn btn--primary fm-save" data-save2>${p("check",18)} Salvar</button>
  </form>`}var gt=["Dom","Seg","Ter","Qua","Qui","Sex","S\xE1b"],yt=["jan","fev","mar","abr","mai","jun","jul","ago","set","out","nov","dez"];function qe(a){if(!a)return"Escolher";let e=new Date(`${a}T12:00`);return`${gt[e.getDay()]}, ${e.getDate()} ${yt[e.getMonth()]}`}function kt(a,e,i,l){let t=a.el,s=t.querySelector("[data-editor]"),r=u=>t.querySelector(u);i||st(t,s);let d=Ze(t,s.title,e.levar||[]),n=()=>{let u=r("[data-hint]");u.innerHTML=wt(e,!i),u.querySelectorAll("[data-settime]").forEach(v=>v.onclick=()=>{e.time=v.dataset.settime,s.time.value=e.time,n()}),u.querySelectorAll("[data-setwho]").forEach(v=>v.onclick=()=>{e.assignees=[v.dataset.setwho],t.querySelectorAll("[data-who]").forEach(g=>g.classList.toggle("is-on",e.assignees.includes(g.dataset.who))),n()})},m=()=>{t.querySelector('[data-when="duration"]').hidden=!ie(e.type);let u=t.querySelector('[data-when="net"]');u&&(u.hidden=h[e.type].kind!=="post"),t.querySelector('[data-when="location"]').hidden=!X(e.type);let v=o.company(e.companyId),g=r("[data-useaddr]");g.hidden=!(v&&v.address&&s.location.value!==v.address);let M=t.querySelector('[data-when="until"]');M&&(M.hidden=l.mode==="none")};t.querySelectorAll("[data-type]").forEach(u=>u.onclick=()=>{let v=e.type;if(e.type=u.dataset.type,t.querySelectorAll("[data-type]").forEach(g=>g.classList.toggle("is-on",g===u)),s.title.placeholder=h[e.type].placeholder,(!i||v!==e.type)&&(e.duration=ie(e.type)?h[e.type].dur:null,s.duration.value=String(h[e.type].dur),i||(e.visibleToClient=h[e.type].client,s.visibleToClient.checked=e.visibleToClient)),X(e.type)&&!s.location.value){let g=o.company(e.companyId);g?.address&&(s.location.value=g.address,e.location=g.address)}m(),n()}),t.querySelectorAll("[data-company]").forEach(u=>u.onclick=()=>{e.companyId=u.dataset.company,t.querySelectorAll("[data-company]").forEach(g=>g.classList.toggle("is-on",g===u));let v=o.company(e.companyId);X(e.type)&&v?.address&&!s.location.value&&(s.location.value=v.address,e.location=v.address),m()}),r("[data-newco]").onclick=()=>{_e(null,u=>{e.companyId=u.id,b(),a.set(mt(e,!!i,l))})},t.querySelectorAll("[data-who]").forEach(u=>u.onclick=()=>{let v=u.dataset.who;e.assignees=e.assignees.includes(v)?e.assignees.filter(q=>q!==v):[...e.assignees,v],u.classList.toggle("is-on",e.assignees.includes(v)),n();let g=t.querySelector("[data-notifyhelp]"),M=o.team.find(q=>q.id!==o.me);g&&M&&(g.textContent=Ee(e,M))});let f=t.querySelector('input[name="notifyPartner"]');f&&(f.onchange=()=>{e.notifyPartner=f.checked;let u=t.querySelector("[data-notifyhelp]"),v=o.team.find(g=>g.id!==o.me);u&&v&&(u.textContent=Ee(e,v))}),r("[data-useaddr]").onclick=()=>{let u=o.company(e.companyId);s.location.value=u.address,e.location=u.address,m()},t.querySelectorAll("[data-net]").forEach(u=>u.onclick=()=>{e.platform=u.dataset.net,t.querySelectorAll("[data-net]").forEach(v=>v.classList.toggle("is-on",v===u))});let b=()=>{e.title=nt(s.title.value.trim(),e.type),h[e.type].kind==="post"&&!e.platform&&(e.platform="instagram"),h[e.type].kind!=="post"&&(e.platform=null),e.date=s.date.value,e.time=s.time.value||"",e.duration=ie(e.type)?Number(s.duration.value):null,e.location=X(e.type)?s.location.value.trim():"",e.description=s.description.value.trim(),e.internalNote=s.internalNote.value.trim(),e.levar=d().map(u=>({...u,ok:!!(i?.levar||[]).find(v=>v.t===u.t)?.ok})),e.reminder=Number(s.reminder.value),e.visibleToClient=s.visibleToClient.checked,s.status&&(e.status=s.status.value),s.repeat&&(l.mode=s.repeat.value),s.until&&(l.until=s.until.value)};s.addEventListener("input",()=>{b(),m()}),s.addEventListener("change",()=>{b(),m(),n()});let $=r("[data-delete]");$&&($.onclick=()=>pt(e.id,null).then(()=>!o.event(e.id)&&a.close())),r("[data-save]").onclick=async()=>{if(b(),!S){if(!e.companyId&&A()){k("Escolha a empresa"),t.querySelector(".cogrid").scrollIntoView({behavior:"smooth",block:"center"});return}if(!e.date)return k("Escolha o dia");if(ce()&&o.me&&!e.assignees.length&&(e.assignees=[o.me]),!(!e.assignees.length&&!await z({title:"Ningu\xE9m respons\xE1vel?",text:`Este ${O()} ficar\xE1 sem respons\xE1vel. Deseja salvar assim mesmo?`,ok:"Salvar assim"}))&&!S){S=!0;try{await w()}finally{S=!1}}}};let S=!1,w=async()=>{if(i){if(["date","time","duration","type","assignees","companyId"].some(v=>JSON.stringify(e[v])!==JSON.stringify(i[v]))&&!await Ce(e,!1,a,L))return;await Et(e,i)}else if(l.mode!=="none"){let u=St(e.date,l),v=u.filter(q=>G({...e,date:q},{isNew:!0}).some(N=>N.level==="block")),g=u;if(v.length){let q=await J({title:`${v.length} de ${u.length} datas j\xE1 t\xEAm compromisso nesse hor\xE1rio`,text:v.slice(0,6).map(N=>W(N)).join(" \xB7 ")+(v.length>6?" \u2026":""),options:[{label:`Criar s\xF3 nas ${u.length-v.length} datas livres`,value:"free",primary:!0},{label:"Criar em todas mesmo assim",value:"all"}]});if(!q)return;if(q==="free"&&(g=u.filter(N=>!v.includes(N))),!g.length)return k("Nenhuma data livre")}let M=P("s_");await o.upsertMany("events",g.map((q,N)=>({...e,id:N===0?e.id:P("e_"),date:q,seriesId:M})),{activity:{notifyPartner:e.notifyPartner,kind:"series",count:g.length,label:`${h[e.type].label} ${ee.find(q=>q.v===l.mode)?.label.toLowerCase()||""} \xE0s ${F(e.time)}`,sample:{companyId:e.companyId,date:g[0]}}}),a.close(),ye("evento",{titulo:`${g.length} ${O()}s marcados!`,texto:`${ee.find(q=>q.v===l.mode)?.label||""}${e.time?" \xB7 "+F(e.time):""}`.replace(/^ · /,"")});return}else{if(!await Ce(e,!0,a,L)||(await o.upsert("events",{...e}),!o.event(e.id)))return;if(a.close(),e.atendimento){oe({evento:o.event(e.id)||e});return}ye("evento",{titulo:`${re()} marcado!`,texto:`${e.title||h[e.type]?.label||""} \xB7 ${W(e.date)}${e.time?" \xB7 "+F(e.time):""}. Eu te lembro na hora certa.`});return}a.close()};try{localStorage.setItem("lembra.ajd.ev","1")}catch{}let y=r("[data-vermais]");y&&(y.onclick=()=>{r("[data-typegrid]").classList.add("is-all"),y.remove()});let T=r("[data-save2]");T&&(T.onclick=()=>r("[data-save]")?.click());let _=r("#f-date"),C=r("[data-datetxt]");_&&C&&_.addEventListener("change",()=>{C.textContent=qe(_.value)});function L(){s.time.value=e.time||"",s.date.value=e.date;{let u=r("[data-datetxt]");u&&(u.textContent=qe(e.date))}t.querySelectorAll("[data-who]").forEach(u=>u.classList.toggle("is-on",e.assignees.includes(u.dataset.who))),m(),n()}m(),n()}function wt(a,e){if(!a.date)return"";let i=G(a,{isNew:e}),l=i.filter($=>$.level==="block"),t=i.filter($=>$.level==="warn"),s=i.filter($=>$.level==="info"),r=se(a,{limit:4}),d=ge(a),n=(a.assignees||[]).length===1?a.assignees[0]:null,m=l.length&&n?o.team.find($=>$.id!==n&&d.includes($.id)):null,f=h[a.type],b=$=>`<li class="issue issue--${$.level}">${p($.level==="block"?"alert":$.level==="warn"?"flag":$.code==="partner"?"user":"bulb",15)}<div><strong>${c($.title)}</strong><p>${c($.text)}</p></div></li>`;return`
  <section class="assist">
    <header class="assist__head">${p("sparkle",16)} Assistente</header>
    ${i.length?`<ul class="issues">${[...l,...t,...s].map(b).join("")}</ul>`:a.time?`<p class="assist__ok">${p("check",15)} Hor\xE1rio livre para ${c(ae(a.assignees))}, sem conflitos.</p>`:""}
    ${m?`<button type="button" class="tchip tchip--wide" data-setwho="${m.id}">${te(m.id,18)} Passar para ${c(m.name)} (est\xE1 livre)</button>`:""}
    <div class="assist__sugg">
      <p>${c(f.tip)}</p>
      ${r.length?`<div class="hintbox__times">${r.map($=>`<button type="button" class="tchip${a.time===$.time?" is-on":""}" data-settime="${$.time}">${F($.time)}${$.peak?"<small>pico</small>":"<small>livre</small>"}</button>`).join("")}</div>`:`<p class="muted">Nenhum hor\xE1rio livre nesse dia${(a.assignees||[]).length?" para "+c(ae(a.assignees)):""}. Tente outro dia${o.team.length>1?" ou outra pessoa":""}.</p>`}
    </div>
  </section>`}async function Ce(a,e,i,l){let s=G(a,{isNew:e}).filter(b=>b.level==="block");if(!s.length)return!0;let r=se(a,{limit:2}),d=(a.assignees||[]).length===1?a.assignees[0]:null,n=d&&o.team.find(b=>b.id!==d&&ge(a).includes(b.id)),m=[...r.map(b=>({label:`Mudar para ${F(b.time)} (livre)`,value:"time:"+b.time,primary:!0})),...n?[{label:`Passar para ${n.name} (est\xE1 livre)`,value:"who:"+n.id,primary:!r.length}]:[],{label:"Marcar mesmo assim",value:"force"}],f=await J({title:s[0].code==="duplicate"?"Isso j\xE1 est\xE1 na agenda":"J\xE1 tem compromisso nesse hor\xE1rio",bodyHtml:`<ul class="issues issues--dialog">${s.map(b=>`<li class="issue issue--block">${p("alert",15)}<div><strong>${c(b.title)}</strong><p>${c(b.text)}</p></div></li>`).join("")}</ul>`,options:m});return f?f==="force"?!0:(f.startsWith("time:")&&(a.time=f.slice(5)),f.startsWith("who:")&&(a.assignees=[f.slice(4)]),l(),Ce(a,e,i,l)):!1}async function _t(a,e){let i={...a,...e},l=G(i).filter(s=>s.level==="block");return l.length?await J({title:"J\xE1 tem compromisso nesse hor\xE1rio",bodyHtml:`<ul class="issues issues--dialog">${l.map(s=>`<li class="issue issue--block">${p("alert",15)}<div><strong>${c(s.title)}</strong><p>${c(s.text)}</p></div></li>`).join("")}</ul>`,options:[{label:"Mover mesmo assim",value:"force",primary:!0}]})==="force":!0}function St(a,e){let i=[],l=a,t=e.until&&e.until>=a?e.until:I(a,28);for(;l<=t&&i.length<150;){let s=Y(l).getDay();(e.mode==="daily"||e.mode==="weekdays"&&s>=1&&s<=5||e.mode==="weekly"&&Y(l).getDay()===Y(a).getDay())&&i.push(l),l=I(l,1)}return i}var xt=["type","companyId","title","time","duration","assignees","location","description","internalNote","levar","reminder","visibleToClient"];async function Et(a,e){let i=xt.filter(l=>JSON.stringify(a[l])!==JSON.stringify(e[l]));if(a.seriesId&&i.length){let l=o.state.events.filter(t=>t.seriesId===a.seriesId&&t.date>e.date);if(l.length){let t=await J({title:`${re()} repetido`,text:"Aplicar as altera\xE7\xF5es a quais eventos?",options:[{label:"S\xF3 a este",value:"one",primary:!0},{label:`A este e aos pr\xF3ximos (${l.length+1})`,value:"next"}]});if(!t)return;if(t==="next"){let s=Object.fromEntries(i.map(r=>[r,a[r]]));await o.upsertMany("events",[{...a},...l.map(r=>({...r,...s}))],{activity:{kind:"series-edit",count:l.length+1,label:`${h[a.type].label} \xB7 a partir de ${a.date.slice(8)}/${a.date.slice(5,7)}`,sample:{companyId:a.companyId,date:a.date}}}),k("S\xE9rie atualizada");return}}}await o.upsert("events",{...a}),k("Altera\xE7\xF5es salvas")}export{zt as a,Bt as b,_e as c,fa as d,xe as e,qe as f,_t as g};
