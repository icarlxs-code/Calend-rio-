import{a as st,b as ot}from"./c-5R23QHYQ.js";import{a as tt}from"./c-FQ3DTYVO.js";import{a as Ke,b as Ge,c as Xe,d as Ye,e as $e}from"./c-FK2IDODU.js";import{e as te,g as ae}from"./c-SPQH7ZBL.js";import{b as fe,c as Qe,d as K,e as ee,f as be}from"./c-YPDZVK4R.js";import{a as Ze,c as he,z as et}from"./c-7WCF5NVQ.js";import{g as at}from"./c-YSXSZUPC.js";import{C as nt}from"./c-CVYEFBHS.js";import{a as R}from"./c-ZIX3YAA5.js";import{a as ve}from"./c-E6KTGALZ.js";import{c as Ue}from"./c-JOTSSJHW.js";import{d as We}from"./c-6L2DTKLF.js";import{a as ze,b as Be,c as Fe,d as W,h as Z,j as L,k as Ve,m as Je,n as me,p as ue,q as N,u as M,v as _,w as P,x as B}from"./c-FQB7GW67.js";import{b as p}from"./c-PX7GAL3W.js";import{a as ie,b as Oe,d as je,e as De,g as o}from"./c-T7OLD2XG.js";import{c as He}from"./c-CIEJVWQB.js";import{a as Ee}from"./c-GRVRJIUM.js";import{a as g,b as J,c as E,e as Ne,f as q,h as re,i as U,j as Me,l as x,n as Pe,o as ce,p as de,q as X,r as Re,s as pe,t as Y}from"./c-KQWVQMBI.js";import{B as c,D as V,G as Ae,c as Q,d as T,e as C,f as xe,g as qe,k as Ce,l as Ie,m as H,r as Te,t as Le,u as F,v as z,w as le,z as D}from"./c-TIOICNZZ.js";var vt={Empresa:"Pura Vida",Local:"Hospital Santa Clara",Turma:"9\xBA ano B",Obra:"Residencial Aurora",Cliente:"Maria Silva",Setor:"Linha de produ\xE7\xE3o 2",Unidade:"3\xBA Batalh\xE3o",Projeto:"Novo site",Plataforma:"iFood",\u00C1rea:"Talh\xE3o 3",Mat\u00E9ria:"Matem\xE1tica"};function Rt(){let a=o.companiesSorted(),e=T(),l=xe(e),i=C(l,6);return`
  <header class="hdr">
    <div class="hdr__row">
      <div class="hdr__titles"><p class="hdr__eyebrow">${a.length} ${a.length===1?x(!1,!0):x(!0,!0)}</p><h1>${x(!0)}</h1></div>
      <div class="hdr__actions"><button class="btn btn--primary btn--sm" data-action="new-company">${p("plus",16)} ${U()}</button></div>
    </div>
  </header>
  <div class="page">
    ${a.length?"":ue(`${Me()} ${x(!1,!0)} ainda`,`Cadastre ${E.entity.hint} com nome, cor e foto. Assim cada compromisso fica organizado no lugar certo.`,`<button class="btn btn--primary" data-action="new-company">${p("plus",18)} Cadastrar ${x(!1,!0)}</button>`)}
    <div class="colist">
      ${a.map(t=>{let s=o.eventsBetween(l,i,{companyId:t.id}),d=o.state.events.filter(r=>r.companyId===t.id&&r.date>=e&&r.status!=="feito").sort((r,n)=>(r.date+r.time).localeCompare(n.date+n.time))[0];return`<button class="cocard" style="--cc:${t.color};--cc-soft:${V(t.color,.1)}" data-action="open-company" data-id="${t.id}">
          <div class="cocard__top">
            ${L(t,48)}
            <div class="cocard__name"><strong>${c(t.name)}</strong><small>${d?`<b>${c(F(d.date))}${d.time?" "+d.time:""}</b> \xB7 ${c(d.title||g[d.type].label)}`:"Nada agendado"}</small></div>${s.length?`<em class="cocard__n" title="nesta semana">${s.length}</em>`:""}
            ${p("right",18,"muted")}
          </div>
        </button>`}).join("")}
    </div>
  </div>`}function Ht(a){let e=N({className:"sheet--tall",html:lt(a),onMount:l=>ft(l,a)});e.refresh=()=>o.company(a)?e.set(lt(a)):e.close()}function lt(a){let e=o.company(a);if(!e)return"";let l=T(),i=qe(l),t=o.eventsBetween(`${i}-01`,`${i}-31`,{companyId:a}),s=o.eventsBetween(l,C(l,30),{companyId:a}),d=o.eventsBetween(C(l,-14),C(l,-1),{companyId:a}).reverse(),r=f=>t.filter(h=>f.includes(h.type)).length,n=t.filter(f=>f.status==="feito").length,m="",b=s.map(f=>{let h=f.date!==m?`<h4 class="dayhead">${c(z(f.date))}</h4>`:"";return m=f.date,h+me(f)}).join("");return`
  ${M("",{left:o.canEdit("companies",e)?`<button class="btn-text btn-text--danger" data-act="delete">${p("trash",16)} Excluir</button>`:"",right:o.canEdit("companies",e)?'<button class="btn-text" data-act="edit">Editar</button>':""})}
  <div class="cohero" style="--cc:${e.color};--cc-soft:${V(e.color,.14)}">
    ${L(e,72,20)}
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
      <h2 class="block__title">${c(Le(i))}</h2>
      <div class="mstats mstats--5">
        <div><b>${r(["feed","carrossel"])}</b><span>feed</span></div>
        <div><b>${r(["reels"])}</b><span>reels</span></div>
        <div><b>${r(["story"])}</b><span>stories</span></div>
        <div><b>${r(["captacao"])}</b><span>capta\xE7\xF5es</span></div>
        <div><b>${t.length?Math.round(n/t.length*100):0}%</b><span>feito</span></div>
      </div>
    </section>

    ${e.pagamento?.valor?`<button class="cpaycard" data-act="fin">${p("cash",18)}<span><b>Voc\xEA recebe ${c(Ze(e.pagamento.valor))}</b><small>${c(he[e.pagamento.freq]||"Todo m\xEAs")}${e.pagamento.freq==="avulso"?"":` \xB7 dia ${e.pagamento.dia}${e.pagamento.freq==="quinzenal"?` e ${e.pagamento.dia2}`:""}`} \xB7 s\xF3 voc\xEA v\xEA</small></span>${p("right",16)}</button>`:""}
    ${e.address||e.contact||e.notes?`<ul class="rows">
      ${e.address?`<li><span class="rows__k">${p("pin",16)} Endere\xE7o</span><a class="rows__v link" href="https://maps.apple.com/?q=${encodeURIComponent(e.address)}" target="_blank" rel="noopener">${c(e.address)}</a></li>`:""}
      ${e.contact?`<li><span class="rows__k">${p("user",16)} Contato</span><span class="rows__v">${c(e.contact)}</span></li>`:""}
      ${e.notes?`<li><span class="rows__k">${p("note",16)} Observa\xE7\xF5es</span><span class="rows__v">${c(e.notes)}</span></li>`:""}
    </ul>`:""}

    <section class="block">
      <h2 class="block__title">Pr\xF3ximos 30 dias</h2>
      ${b||ue("Nada agendado","Toque em + para marcar o primeiro compromisso aqui.")}
    </section>

    ${d.length?`<section class="block">
      <h2 class="block__title">\xDAltimas 2 semanas</h2>
      ${d.map(f=>me(f,{showDate:!0,compact:!0})).join("")}
    </section>`:""}
    ${o.canEdit("companies",e)?`<button type="button" class="btn btn--danger-soft btn--block" data-act="delete2">${p("trash",18)} Excluir ${x(!1,!0)}</button>`:""}
  </div>`}function ft(a,e){let l=a.el;(l.querySelector('[data-act="edit"]')||{}).onclick=()=>ye(e),l.querySelector('[data-act="new"]').onclick=async()=>{let{openEventEditor:t}=await import("./c-OAFRIMRW.js");t({companyId:e})};let i=(t,s)=>{let d=l.querySelector(`[data-act="${t}"]`);d&&(d.onclick=s)};i("share",()=>ke(e)),i("clientview",()=>bt(e)),i("delete",()=>ge(e,{onDone:()=>a.close()})),i("fin",()=>et()),i("delete2",()=>ge(e,{onDone:()=>a.close()}))}async function ge(a,{onDone:e}={}){let l=o.company(a);if(!l)return!1;let i=o.state.events.filter(r=>r.companyId===a);if(!await P({title:`Excluir ${l.name}?`,text:i.length?`${i.length===1?"O compromisso daqui vai":`Os ${i.length} compromissos daqui v\xE3o`} junto para a lixeira por 24 horas. O link do cliente deixa de funcionar.`:"Vai para a lixeira por 24 horas. O link do cliente deixa de funcionar.",html:i.length?ae([...i].sort((r,n)=>r.date<n.date?-1:1)):"",ok:"Excluir",danger:!0}))return!1;let s=o.company(a);if(!s)return!1;if(!o.canEdit("companies",s))return o._denied("companies",s),!1;let d=He();return i.length&&await o.removeMany("events",i.map(r=>r.id),{via:"empresa",lote:d}),await o.remove("companies",a,{via:"empresa",lote:d}),e&&e(),te(d,`${l.name} exclu\xEDda${i.length?` com ${i.length} ${i.length===1?"compromisso":"compromissos"}`:""}`),!0}function ye(a=null,e=null){let l=a?o.company(a):null,i=o.state.companies.map(r=>r.color),t=l?{...l}:{id:D("c_"),name:"",color:X.find(r=>!i.includes(r))||X[0],logo:null,instagram:"",address:"",contact:"",notes:"",shareToken:null},s=()=>`
    ${M(l?`Editar ${x(!1,!0)}`:`${U()} ${x(!1,!0)}`,{left:'<button class="btn-text" data-close>Cancelar</button>',right:'<button class="btn btn--primary btn--sm" data-save>Salvar</button>'})}
    <form class="form" onsubmit="return false">
      <div class="logopick">
        <div data-preview>${L({...t,name:t.name||"?"},88,24)}</div>
        <div class="logopick__btns">
          <label class="btn btn--soft btn--sm">${p("image",16)} ${t.logo?"Trocar logo":"Enviar logomarca"}<input type="file" accept="image/*" data-file hidden></label>
          ${t.logo?'<button type="button" class="btn-text btn-text--sm" data-rmlogo>Remover logo</button>':'<p class="fhelp">Opcional. Sem logo, usamos as iniciais na cor escolhida.</p>'}
        </div>
      </div>
      <div class="fgroup">
        <label class="flabel" for="c-name">Nome (${c(E.entity.hint)})</label>
        <input id="c-name" class="input" name="name" value="${c(t.name)}" placeholder="Ex.: ${c(vt[E.entity.one]||"Pura Vida")}" autocomplete="off" maxlength="60">
      </div>
      <div class="fgroup">
        <label class="flabel">Cor no calend\xE1rio</label>
        <div class="palette">
          ${X.map(r=>`<button type="button" class="swatch${t.color===r?" is-on":""}" style="background:${r}" data-color="${r}" aria-label="Cor ${r}">${p("check",16)}</button>`).join("")}
          <label class="swatch swatch--custom" title="Outra cor"><input type="color" value="${t.color}" data-customcolor>${p("plus",16)}</label>
        </div>
      </div>
      <div class="fgroup"${q()?"":" hidden"}>
        <label class="flabel" for="c-ig">Instagram</label>
        <div class="input-prefix"><span>@</span><input id="c-ig" class="input" name="instagram" value="${c(t.instagram||"")}" placeholder="usuario" autocomplete="off" autocapitalize="none"></div>
      </div>
      <div class="fgroup"${o.team.length>1?"":" hidden"}>
        <label class="flabel">Notifica\xE7\xF5es daqui v\xE3o para</label>
        <div class="seg seg--notify">${[["",o.team.length===2?"Os dois":"Todos"],...o.team.map(r=>[r.id,r.name])].map(([r,n])=>`<button type="button" class="seg__btn${(t.notifyOnly||"")===r?" is-on":""}" data-only="${r}">${c(n)}</button>`).join("")}</div>
        <p class="fhelp">${q()?"Avisos, lembretes, \u201CJ\xE1 postou?\u201D, cobran\xE7as de atraso e dicas desta empresa":`Avisos, lembretes e cobran\xE7as de atraso ${re()?"desta":"deste"} ${c(x(!1,!0))}`} chegam s\xF3 para quem estiver marcado.</p>
      </div>
      <div class="fgroup cpay">
        <label class="flabel">${p("cash",14)} Quanto ${re()?"essa":"esse"} ${c(E.entity.one||"cliente")} me paga <small>(s\xF3 voc\xEA v\xEA)</small></label>
        <div class="row2"><input class="input" name="payValor" inputmode="decimal" placeholder="R$ 0,00" value="${t.pagamento?.valor?c(String(t.pagamento.valor).replace(".",",")):""}">
          <select class="input" name="payFreq">${Object.entries(he).map(([r,n])=>`<option value="${r}"${(t.pagamento?.freq||"mensal")===r?" selected":""}>${n}</option>`).join("")}</select></div>
        <div class="row2 cpay__dias"><div><label class="flabel">Dia do pagamento</label><input class="input" name="payDia" type="number" min="1" max="31" placeholder="Ex.: 15" value="${c(String(t.pagamento?.dia||""))}"></div>
          <div><label class="flabel">2\xBA dia (quinzenal) / data (freela)</label><input class="input" name="payDia2" placeholder="Ex.: 30 ou 20/12" value="${c(t.pagamento?.freq==="avulso"&&t.pagamento?.data?t.pagamento.data.split("-").reverse().slice(0,2).join("/"):String(t.pagamento?.dia2||""))}"></div></div>
        <p class="fhelp">Entra sozinho no Financeiro e o Lembra avisa no dia. O cliente n\xE3o v\xEA nada disso.</p>
      </div>
      <div class="fgroup"${q()?"":" hidden"}>
        <label class="flabel" for="c-niche">O que a empresa faz (para as dicas)</label>
        <input id="c-niche" class="input" name="niche" value="${c(t.niche||ot(t))}" placeholder="Ex.: hamburgueria artesanal, loja de roupas femininas" autocomplete="off" maxlength="160">
      </div>
      <div class="fgroup">
        <label class="flabel" for="c-addr">Endere\xE7o</label>
        <input id="c-addr" class="input" name="address" value="${c(t.address||"")}" placeholder="Rua, n\xFAmero \u2013 bairro" autocomplete="off">
      </div>
      <div class="fgroup">
        <label class="flabel" for="c-contact">Contato</label>
        <input id="c-contact" class="input" name="contact" value="${c(t.contact||"")}" placeholder="${q()?"Nome e WhatsApp do respons\xE1vel":"Telefone, respons\xE1vel, hor\xE1rio\u2026"}" autocomplete="off">
      </div>
      <div class="fgroup">
        <label class="flabel" for="c-notes">${q()?"Observa\xE7\xF5es internas":"Observa\xE7\xF5es"}</label>
        <textarea id="c-notes" class="input" name="notes" rows="3" placeholder="${q()?"Tom de voz, o que evitar, prefer\xEAncias\u2026":"Tudo o que voc\xEA precisa lembrar sobre esse lugar\u2026"}">${c(t.notes||"")}</textarea>
      </div>
      ${l?`<button type="button" class="btn btn--danger-soft btn--block" data-delete>${p("trash",18)} Excluir ${x(!1,!0)}</button>`:""}
      <div class="form__spacer"></div>
    </form>`,d=r=>{let n=r.el,m=n.querySelector("form"),b=()=>{t.name=m.name.value.trim(),t.instagram=m.instagram.value.trim().replace(/^@/,""),t.niche=m.niche.value.trim(),t.notifyOnly=n.querySelector("[data-only].is-on")?.dataset.only||null,t.address=m.address.value.trim(),t.contact=m.contact.value.trim(),t.notes=m.notes.value.trim();let k=Ue(m.payValor.value),y=m.payFreq.value,u=Math.min(31,Math.max(1,parseInt(m.payDia.value,10)||0))||null,v=m.payDia2.value.trim();if(k>0){let $={...t.pagamento||{},valor:k,freq:y,dia:u||5};if(y==="quinzenal"&&($.dia2=Math.min(31,parseInt(v,10)||30)),y==="avulso"){let S=/^(\d{1,2})\/(\d{1,2})(?:\/(\d{2,4}))?$/.exec(v),w=T();$.data=S?`${S[3]?S[3].length===2?"20"+S[3]:S[3]:w.slice(0,4)}-${S[2].padStart(2,"0")}-${S[1].padStart(2,"0")}`:`${w.slice(0,8)}${String(u||Number(w.slice(8))).padStart(2,"0")}`}$.desde||($.desde=T().slice(0,8)+"01"),t.pagamento=$}else delete t.pagamento},f=()=>n.querySelector("[data-preview]").innerHTML=L({...t,name:m.name.value||"?"},88,24);m.name.addEventListener("input",f),n.querySelectorAll("[data-only]").forEach(k=>k.onclick=()=>n.querySelectorAll("[data-only]").forEach(y=>y.classList.toggle("is-on",y===k))),n.querySelectorAll("[data-color]").forEach(k=>k.onclick=()=>{t.color=k.dataset.color,n.querySelectorAll("[data-color]").forEach(y=>y.classList.toggle("is-on",y===k)),f()}),n.querySelector("[data-customcolor]").oninput=k=>{t.color=k.target.value,n.querySelectorAll("[data-color]").forEach(y=>y.classList.remove("is-on")),f()},n.querySelector("[data-file]").onchange=async k=>{let y=k.target.files[0];if(y)try{b(),t.logo=await Ae(y,160),r.set(s())}catch{_("N\xE3o foi poss\xEDvel ler essa imagem")}};let h=n.querySelector("[data-rmlogo]");h&&(h.onclick=()=>{b(),t.logo=null,r.set(s())});let A=n.querySelector("[data-delete]");A&&(A.onclick=()=>ge(t.id,{onDone:()=>r.close()})),n.querySelector("[data-save]").onclick=async()=>{if(b(),!t.name)return m.name.focus(),_("Digite o nome");await o.upsert("companies",{...t}),r.close(),_(l?"Atualizado":"Cadastrado"),e&&e(o.company(t.id))}};N({className:"sheet--tall",html:s(),onMount:d})}async function ke(a){let e=o.company(a),l=o.mode==="cloud",i="";l?(await o.ensureShareToken(e),await o.publishCompany(a),i=je(o.company(a).shareToken)):i=De(await Oe(ie(e,o.state.events,{maxFuture:90})));let t=`
    ${M("Link do cliente")}
    <div class="share">
      <div class="share__co">${L(e,56)}<div><strong>${c(e.name)}</strong><small>v\xEA somente o pr\xF3prio cronograma</small></div></div>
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
    </div>`;N({html:t,onMount:s=>{let d=s.el;d.querySelector("[data-copy]").onclick=async()=>{try{await navigator.clipboard.writeText(i),_("Link copiado")}catch{d.querySelector("[data-link]").select(),_("Selecione e copie o link")}},d.querySelector("[data-sharebtn]").onclick=async()=>{let n=`Ol\xE1! Este \xE9 o cronograma de conte\xFAdo da ${e.name}. Por aqui voc\xEAs acompanham tudo o que est\xE1 planejado: posts, stories, reels e capta\xE7\xF5es.`;if(navigator.share)try{await navigator.share({title:`Cronograma \xB7 ${e.name}`,text:n,url:i})}catch{}else await navigator.clipboard?.writeText(`${n}
${i}`),_("Mensagem copiada")};let r=d.querySelector("[data-revoke]");r&&(r.onclick=async()=>{await P({title:"Gerar um novo link?",text:"Quem tiver o link antigo n\xE3o conseguir\xE1 mais ver o cronograma.",ok:"Gerar novo link",danger:!0})&&(await o.regenerateShareToken(o.company(a)),s.close(),ke(a))})}})}async function bt(a){let e=o.company(a);if(!e)return;let{showClient:l}=await import("./c-UQDP4DPA.js"),{sanitizePayload:i}=await import("./c-LYRLS6TE.js"),t=i(ie(e,o.state.events)),s=document.createElement("div");s.className="client-preview",s.innerHTML=`<div class="client-preview__bar"><button class="btn btn--soft btn--sm" data-closepv>${p("left",16)} Voltar</button><span>Assim o cliente v\xEA</span><button class="btn btn--primary btn--sm" data-sendpv>${p("share",16)} Enviar</button></div><div class="client-preview__body"></div>`,document.body.appendChild(s),document.body.classList.add("has-sheet"),l(s.querySelector(".client-preview__body"),t,{canGoBack:!1,preview:!0});let d=()=>{s.remove(),document.body.classList.toggle("has-sheet",!!document.querySelector(".sheet-wrap"))};s.querySelector("[data-closepv]").onclick=d,s.querySelector("[data-sendpv]").onclick=()=>{d(),ke(a)}}function da(a){let e=N({html:it(a),className:"sheet--tall",onMount:l=>$t(l,a)});e.refresh=()=>{if(!o.event(a))return e.close();e.set(it(a))}}function it(a){let e=o.event(a);if(!e)return"";let l=o.company(e.companyId),i=l?.color||"#666",t=pe.find(n=>n.v===(e.reminder??30)),s=e.seriesId?o.state.events.filter(n=>n.seriesId===e.seriesId).length:0,d=o.canEdit("events",e),r=o.member(o.ownerOf("events",e))?.name||"o parceiro";return`
  ${M("",{right:d?'<button class="btn-text" data-act="edit">Editar</button>':""})}
  <div class="detail">
    <div class="detail__hero" style="--cc:${i};--cc-soft:${V(i,.12)}">
      <div class="detail__co">${L(l,40)}<div><strong>${c(l?.name||"Sem "+x(!1,!0))}</strong>${l?.instagram?`<small>@${c(l.instagram)}</small>`:""}</div>${Ve(e.type,{solid:!0})}</div>
      <h2><span class="pfrow">${Fe(e,24)}</span>${c(e.title||g[e.type].label)}</h2>
      <p class="detail__when">${p("calendar",15)} ${c(F(e.date))}, ${c(Te(e.date).split(", ")[1])} \xB7 ${p("clock",15)} ${c(Je(e))}</p>
    </div>

    ${d?"":`<p class="detail__lock">${p("eye",14)} Cadastrado por ${c(r)} \u2014 ${o.canComplete(e)?"voc\xEA \xE9 respons\xE1vel: pode marcar o andamento, mas n\xE3o editar.":"voc\xEA s\xF3 pode ver. Use \u201CDuplicar\u201D para criar uma c\xF3pia sua."}</p>`}
    <div class="seg seg--status"${d||o.canComplete(e)?"":" hidden"}>
      ${de.map(n=>`<button class="seg__btn${e.status===n?" is-on":""} st-${n}" data-status="${n}">${n==="feito"?p("check",14):""}${ce[n].label}</button>`).join("")}
    </div>
    ${o.team.length>1&&o.mode==="cloud"&&e.status!=="feito"&&e.status!=="cancelado"?(e.assignees||[]).filter(n=>n&&n!==o.me&&o.member(n)).map(n=>`<button class="btn btn--soft btn--sm toquebtn" data-toque="${c(n)}">\u{1F44B} Lembrar ${c((o.member(n).name||"").split(" ")[0])}</button>`).join(""):""}

    ${e.status==="feito"&&(e.assignees||[]).concat(e.createdBy).includes(o.me)&&o.mode==="cloud"?`<button class="storybtn" data-act="story"><span class="storybtn__ic">${p("camera",20)}</span>${(()=>{let n=nt("w",`e:${e.id}`);return n.ja?"<span><b>Postar outro story</b><small>O b\xF4nus dessa voc\xEA j\xE1 ganhou \u2714\uFE0F \xB7 some em 24 h</small></span></button>":`<span><b>Postar story do que voc\xEA fez</b><small>${n.got?`+${n.total} XP agora`:"Foto tirada agora"}${n.badges[0]?` \xB7 desbloqueia \u201C${c(n.badges[0].name())}\u201D`:n.lv1>n.lv0?` \xB7 sobe pro n\xEDvel ${n.lv1}`:" \xB7 XP em dobro"} \xB7 some em 24 h</small></span><i class="storybtn__x2">2\xD7</i></button>`})()}`:""}
    <ul class="rows">
      ${ne()?"":`<li><span class="rows__k">${p("users",16)} Respons\xE1vel</span><span class="rows__v">${(e.assignees||[]).map(n=>W(n,22)).join("")} ${c(Z(e.assignees))}</span></li>`}
      ${e.location?`<li><span class="rows__k">${p("pin",16)} Local</span><a class="rows__v link" href="https://maps.apple.com/?q=${encodeURIComponent(e.location)}" target="_blank" rel="noopener">${c(e.location)}</a></li>`:""}
      ${g[e.type].kind!=="post"||e.duration?`<li><span class="rows__k">${p("clock",16)} Dura\xE7\xE3o</span><span class="rows__v">${c(le(Pe(e)))}</span></li>`:""}
      <li><span class="rows__k">${p("bell",16)} Lembrete</span><span class="rows__v">${c(t?.label||"\u2014")}</span></li>
      ${s?`<li><span class="rows__k">${p("repeat",16)} Repeti\xE7\xE3o</span><span class="rows__v">${s} eventos na s\xE9rie</span></li>`:""}
      ${E.clientLike?`<li><span class="rows__k">${p(e.visibleToClient===!1?"eyeoff":"eye",16)} Cliente</span><span class="rows__v">${e.visibleToClient===!1?"N\xE3o aparece para o cliente":"Aparece no link do cliente"}</span></li>`:""}
    </ul>

    ${e.description?`<div class="textbox"><h4>${c(E.form.desc[0])}</h4><p>${c(e.description)}</p></div>`:""}
    ${e.levar?.length?`<div data-llista>${$e(e.levar)}</div>`:""}
    ${e.internalNote?`<div class="textbox textbox--note"><h4>${p("eyeoff",13)} ${c(E.form.note[0])} (${pt()})</h4><p>${c(e.internalNote)}</p></div>`:""}

    <div class="actions">
      <button data-act="ics">${p("bell",20)}<span>Lembrete no iPhone</span></button>
      ${d?`<button data-act="tomorrow">${p("right",20)}<span>Passar p/ amanh\xE3</span></button>`:""}
      <button data-act="dup">${p("copy",20)}<span>Duplicar</span></button>
      ${d?`<button data-act="del" class="is-danger">${p("trash",20)}<span>Excluir</span></button>`:""}
    </div>
    <p class="detail__meta">Criado por ${c(o.member(e.createdBy)?.name||"\u2014")}${e.updatedAt?" \xB7 atualizado "+new Date(e.updatedAt).toLocaleString("pt-BR",{day:"2-digit",month:"2-digit",hour:"2-digit",minute:"2-digit"}):""}</p>
  </div>`}function $t(a,e){let l=a.el,i=l.querySelector("[data-llista]");i&&(i.onclick=async s=>{let d=s.target.closest("[data-li]");if(!d)return;let r=o.event(e),n=(r.levar||[]).map((m,b)=>b===+d.dataset.li?{...m,ok:!m.ok}:m);i.innerHTML=$e(n),await o.upsert("events",{...r,levar:n}),n.every(m=>m.ok)&&_("Tudo na bolsa! \u{1F392}")}),l.querySelectorAll("[data-status]").forEach(s=>s.onclick=async()=>{let d=o.event(e),r=s.getBoundingClientRect();if(await o.upsert("events",{...d,status:s.dataset.status}),s.dataset.status==="feito"&&d.status!=="feito"&&o.event(e)?.status==="feito"){let n=d.date===T()?o.eventsOn(d.date,{person:o.me}).filter(m=>m.status!=="feito").length:null;_(We({el:r,left:n}))}});let t=(s,d)=>{let r=l.querySelector(`[data-act="${s}"]`);r&&(r.onclick=d)};l.querySelectorAll("[data-toque]").forEach(s=>s.onclick=async()=>{s.disabled=!0;let{lembrarParceiro:d}=await import("./c-VJO2DAOT.js"),r=await d(o.event(e),s.dataset.toque);_(r.ok?`Pronto: ${o.member(s.dataset.toque)?.name?.split(" ")[0]||"a pessoa"} recebeu o lembrete \u{1F44B}`:r.erro),r.ok||(s.disabled=!1)}),t("edit",()=>rt({id:e})),t("story",()=>{let s=o.event(e);at({title:s.title||g[s.type]?.label||"",ref:`e:${e}`,kind:"w"})}),t("dup",async()=>{let d={...o.event(e),id:D("e_"),status:"pendente",seriesId:null,createdAt:null,createdBy:null};await o.upsert("events",d),a.close(),_(`${oe()} duplicado`),rt({id:d.id})}),t("tomorrow",async()=>{let s=o.event(e);await kt(s,{date:C(s.date,1)})&&(await o.upsert("events",{...s,date:C(s.date,1)}),_("Movido para "+F(C(s.date,1)).toLowerCase(),{action:"Desfazer",onAction:()=>o.upsert("events",{...o.event(e),date:s.date})}))}),t("ics",()=>{let s=o.event(e);st([s],`${g[s.type].label}-${s.date}.ics`,Ee.appName)}),t("del",()=>dt(e,a))}async function dt(a,e){let l=o.event(a),i=[a];if(l.seriesId){let n=o.state.events.filter(m=>m.seriesId===l.seriesId&&m.date>=l.date).map(m=>m.id);if(n.length>1){let m=await B({title:`Excluir ${I()} repetido`,bodyHtml:ae(o.state.events.filter(b=>b.seriesId===l.seriesId&&b.date>=l.date).sort((b,f)=>b.date<f.date?-1:1)),options:[{label:"S\xF3 este",value:"one",danger:!0},{label:`Este e os pr\xF3ximos (${n.length})`,value:"next",danger:!0}]});if(!m)return;m==="next"&&(i=n)}else if(!await P({title:`Excluir este ${I()}?`,ok:"Excluir",danger:!0}))return}else if(!await P({title:`Excluir este ${I()}?`,text:o.team.length>1?"Ele some da agenda de todos.":"Ele some da sua agenda.",ok:"Excluir",danger:!0}))return;let t=i.map(n=>o.event(n)).filter(Boolean),s=window.__motion,d=s&&s.guardar([...document.querySelectorAll("#view .ecard")].find(n=>n.dataset.id===a)),r=await o.removeMany("events",i,{via:t.length>1?"lote":"manual"});s&&!o.event(a)&&s.excluido(d),e&&e.close(),te(r,i.length>1?`${i.length} ${I()}s exclu\xEDdos`:`${oe()} exclu\xEDdo`)}function rt({id:a=null,date:e=null,companyId:l=null,type:i=null,time:t=null,assignees:s=null,title:d=""}={}){let r=a?o.event(a):null;if(r&&!o.canEdit("events",r)){o._denied("events",r);return}let n=o.companiesSorted(),m=i||(J.includes("feed")?"feed":J[0]),b=r?JSON.parse(JSON.stringify(r)):{id:D("e_"),type:m,companyId:l||R.monthCompany||(n.length===1?n[0].id:null),title:d||"",date:e||(R.tab==="mes"?R.monthSel:R.date)||T(),time:t||g[m].best[0]||"12:00",duration:["shoot","meeting","work","other"].includes(g[m].kind)?g[m].dur:null,assignees:s||(R.person!=="all"?[R.person]:o.me?[o.me]:[]),location:"",description:"",internalNote:"",reminder:30,visibleToClient:g[m].client,status:"pendente"};if(!r&&!t&&!q()){let k=ee(b,{limit:6}).map(y=>y.time).sort();if(k.length)b.time=k[0];else if(b.date===T()){let y=Math.ceil((Ie()+30)/30)*30;y<1440&&(b.time=Ce(y))}}let f=r?JSON.parse(JSON.stringify(r)):null,h={mode:"none",until:C(b.date,28)};return N({className:"sheet--tall",html:mt(b,!!r,h),onMount:k=>ht(k,b,f,h)})}function _e(a,e){let l=(a.assignees||[]).includes(e.id);return a.notifyPartner===!1?l?`Sem aviso agora. Como ${e.name} \xE9 respons\xE1vel, ele ainda recebe os lembretes do hor\xE1rio.`:`${e.name} n\xE3o recebe aviso nem lembretes deste evento. Fica s\xF3 na agenda.`:`${e.name} recebe o aviso de que voc\xEA marcou e os lembretes do hor\xE1rio.`}var I=()=>q()?"evento":"compromisso",oe=()=>q()?"Evento":"Compromisso",ne=()=>o.team.length<2,pt=()=>ne()?"s\xF3 voc\xEA v\xEA":`s\xF3 ${o.team.length>2?"a equipe":"voc\xEAs"} veem`,se=a=>["shoot","meeting","work","other"].includes(g[a].kind),G=a=>["shoot","meeting"].includes(g[a].kind);function mt(a,e,l){let i=o.companiesSorted();return`
  ${M(e?`Editar ${I()}`:`Novo ${I()}`,{left:'<button class="btn-text" data-close>Cancelar</button>',right:'<button class="btn btn--primary btn--sm" data-save>Salvar</button>'})}
  <form class="form" data-editor onsubmit="return false">
    ${e?"":Ke()}
    <div class="fgroup">
      <label class="flabel" for="f-title">T\xEDtulo</label>
      <input id="f-title" class="input" name="title" value="${c(a.title)}" placeholder="${c(g[a.type].placeholder)}" autocomplete="off" maxlength="120">
    </div>
    <div class="fgroup">
      <label class="flabel">O que \xE9?</label>
      <div class="typegrid">
        ${J.map(t=>`<button type="button" class="typebtn tbadge--${t}${a.type===t?" is-on":""}"${Ne(t)} data-type="${t}">${p(g[t].icon,20)}<span>${g[t].label}</span></button>`).join("")}
      </div>
    </div>

    <div class="fgroup">
      <label class="flabel">${x()}${q()?"":' <em class="tag">opcional</em>'}</label>
      <div class="cogrid">
        ${i.map(t=>`<button type="button" class="cobtn${a.companyId===t.id?" is-on":""}" style="--cc:${t.color}" data-company="${t.id}">${L(t,26,7)}<span>${c(t.name)}</span></button>`).join("")}
        <button type="button" class="cobtn cobtn--add" data-newco>${p("plus",18)}<span>${U()} ${x(!1,!0)}</span></button>
      </div>
    </div>

    ${J.some(t=>g[t].kind==="post")||g[a.type].kind==="post"?`<div class="fgroup" data-when="net" ${g[a.type].kind==="post"?"":"hidden"}>
      <label class="flabel">Onde vai postar?</label>
      <div class="netgrid">${ze.map(t=>{let s=Be(t);return s?`<button type="button" class="netbtn${(a.platform||"instagram")===t?" is-on":""}" data-net="${t}"><span class="pf" style="width:22px;height:22px">${s.svg}</span><span>${c(s.name.replace(" (Twitter)",""))}</span></button>`:""}).join("")}</div>
    </div>`:""}

    <div class="fgroup row2">
      <div><label class="flabel" for="f-date">Dia</label><input id="f-date" class="input" type="date" name="date" value="${a.date}" required></div>
      <div><label class="flabel" for="f-time">Hor\xE1rio</label><input id="f-time" class="input" type="time" name="time" value="${a.time||""}" step="300"></div>
    </div>

    <div class="fgroup" data-when="duration" ${se(a.type)?"":"hidden"}>
      <label class="flabel" for="f-dur">Dura\xE7\xE3o</label>
      <select id="f-dur" class="input" name="duration">
        ${Re.map(t=>`<option value="${t}"${(a.duration||g[a.type].dur)===t?" selected":""}>${le(t)}</option>`).join("")}
      </select>
    </div>

    <div data-hint></div>

    <div class="fgroup"${ne()?" hidden":""}>
      <label class="flabel">Quem vai fazer?</label>
      <div class="whogrid">
        ${o.team.map(t=>`<button type="button" class="whobtn${(a.assignees||[]).includes(t.id)?" is-on":""}" style="--mc:${t.color}" data-who="${t.id}">${W(t.id,30)}<span>${c(t.name)}</span><i class="whobtn__check">${p("check",14)}</i></button>`).join("")}
      </div>
      <p class="fhelp">${o.team.length>2?"Marque todos que v\xE3o juntos.":"Marque os dois se forem juntos."}</p>
      ${o.team.filter(t=>t.id!==o.me).map(t=>`<label class="list__row notifyrow"><span><b>${p("bell",15)} Avisar ${t.name==="Matheus"||t.name==="Henrique"?"o ":""}${c(t.name)}</b><small data-notifyhelp>${_e(a,t)}</small></span><input type="checkbox" class="switch" name="notifyPartner" ${a.notifyPartner!==!1?"checked":""}></label>`).join("")}
    </div>

    <div class="fgroup" data-when="location" ${G(a.type)?"":"hidden"}>
      <label class="flabel" for="f-loc">Local</label>
      <input id="f-loc" class="input" name="location" value="${c(a.location||"")}" placeholder="Endere\xE7o ou nome do lugar" autocomplete="off">
      <button type="button" class="btn-text btn-text--sm" data-useaddr hidden>${p("pin",14)} Usar o endere\xE7o cadastrado</button>
    </div>

    <div class="fgroup">
      <label class="flabel" for="f-desc">${c(E.form.desc[0])}${E.clientLike?` <em class="tag">${p("eye",12)} cliente v\xEA</em>`:""}</label>
      <textarea id="f-desc" class="input" name="description" rows="3" placeholder="${c(E.form.desc[1])}">${c(a.description||"")}</textarea>
    </div>
    ${Xe()}
    <div class="fgroup">
      <label class="flabel" for="f-note">${c(E.form.note[0])} <em class="tag tag--note">${p("eyeoff",12)} ${pt()}</em></label>
      <textarea id="f-note" class="input" name="internalNote" rows="2" placeholder="${c(E.form.note[1])}">${c(a.internalNote||"")}</textarea>
    </div>

    <div class="list">
      <label class="list__row"><span>${p("bell",18)} Lembrete</span>
        <select name="reminder">${pe.map(t=>`<option value="${t.v}"${(a.reminder??30)===t.v?" selected":""}>${t.label}</option>`).join("")}</select>
      </label>
      ${e?"":`<label class="list__row"><span>${p("repeat",18)} Repetir</span>
        <select name="repeat">${Y.map(t=>`<option value="${t.v}"${l.mode===t.v?" selected":""}>${t.label}</option>`).join("")}</select>
      </label>
      <label class="list__row" data-when="until" hidden><span>${p("calendar",18)} At\xE9</span>
        <input type="date" name="until" value="${l.until}">
      </label>`}
      <label class="list__row"${E.clientLike?"":" hidden"}><span>${p("eye",18)} Aparece no link do cliente</span>
        <input type="checkbox" class="switch" name="visibleToClient" ${a.visibleToClient!==!1?"checked":""}>
      </label>
      ${e?`<label class="list__row"><span>${p("check",18)} Status</span>
        <select name="status">${de.map(t=>`<option value="${t}"${a.status===t?" selected":""}>${ce[t].label}</option>`).join("")}</select>
      </label>`:""}
    </div>

    ${e?`<button type="button" class="btn btn--danger-soft btn--block" data-delete>${p("trash",18)} Excluir ${I()}</button>`:""}
    <div class="form__spacer"></div>
  </form>`}function ht(a,e,l,i){let t=a.el,s=t.querySelector("[data-editor]"),d=u=>t.querySelector(u);l||Ge(t,s);let r=Ye(t,s.title,e.levar||[]),n=()=>{let u=d("[data-hint]");u.innerHTML=yt(e,!l),u.querySelectorAll("[data-settime]").forEach(v=>v.onclick=()=>{e.time=v.dataset.settime,s.time.value=e.time,n()}),u.querySelectorAll("[data-setwho]").forEach(v=>v.onclick=()=>{e.assignees=[v.dataset.setwho],t.querySelectorAll("[data-who]").forEach($=>$.classList.toggle("is-on",e.assignees.includes($.dataset.who))),n()})},m=()=>{t.querySelector('[data-when="duration"]').hidden=!se(e.type);let u=t.querySelector('[data-when="net"]');u&&(u.hidden=g[e.type].kind!=="post"),t.querySelector('[data-when="location"]').hidden=!G(e.type);let v=o.company(e.companyId),$=d("[data-useaddr]");$.hidden=!(v&&v.address&&s.location.value!==v.address);let S=t.querySelector('[data-when="until"]');S&&(S.hidden=i.mode==="none")};t.querySelectorAll("[data-type]").forEach(u=>u.onclick=()=>{let v=e.type;if(e.type=u.dataset.type,t.querySelectorAll("[data-type]").forEach($=>$.classList.toggle("is-on",$===u)),s.title.placeholder=g[e.type].placeholder,(!l||v!==e.type)&&(e.duration=se(e.type)?g[e.type].dur:null,s.duration.value=String(g[e.type].dur),l||(e.visibleToClient=g[e.type].client,s.visibleToClient.checked=e.visibleToClient)),G(e.type)&&!s.location.value){let $=o.company(e.companyId);$?.address&&(s.location.value=$.address,e.location=$.address)}m(),n()}),t.querySelectorAll("[data-company]").forEach(u=>u.onclick=()=>{e.companyId=u.dataset.company,t.querySelectorAll("[data-company]").forEach($=>$.classList.toggle("is-on",$===u));let v=o.company(e.companyId);G(e.type)&&v?.address&&!s.location.value&&(s.location.value=v.address,e.location=v.address),m()}),d("[data-newco]").onclick=()=>{ye(null,u=>{e.companyId=u.id,f(),a.set(mt(e,!!l,i))})},t.querySelectorAll("[data-who]").forEach(u=>u.onclick=()=>{let v=u.dataset.who;e.assignees=e.assignees.includes(v)?e.assignees.filter(w=>w!==v):[...e.assignees,v],u.classList.toggle("is-on",e.assignees.includes(v)),n();let $=t.querySelector("[data-notifyhelp]"),S=o.team.find(w=>w.id!==o.me);$&&S&&($.textContent=_e(e,S))});let b=t.querySelector('input[name="notifyPartner"]');b&&(b.onchange=()=>{e.notifyPartner=b.checked;let u=t.querySelector("[data-notifyhelp]"),v=o.team.find($=>$.id!==o.me);u&&v&&(u.textContent=_e(e,v))}),d("[data-useaddr]").onclick=()=>{let u=o.company(e.companyId);s.location.value=u.address,e.location=u.address,m()},t.querySelectorAll("[data-net]").forEach(u=>u.onclick=()=>{e.platform=u.dataset.net,t.querySelectorAll("[data-net]").forEach(v=>v.classList.toggle("is-on",v===u))});let f=()=>{e.title=tt(s.title.value.trim(),e.type),g[e.type].kind==="post"&&!e.platform&&(e.platform="instagram"),g[e.type].kind!=="post"&&(e.platform=null),e.date=s.date.value,e.time=s.time.value||"",e.duration=se(e.type)?Number(s.duration.value):null,e.location=G(e.type)?s.location.value.trim():"",e.description=s.description.value.trim(),e.internalNote=s.internalNote.value.trim(),e.levar=r().map(u=>({...u,ok:!!(l?.levar||[]).find(v=>v.t===u.t)?.ok})),e.reminder=Number(s.reminder.value),e.visibleToClient=s.visibleToClient.checked,s.status&&(e.status=s.status.value),s.repeat&&(i.mode=s.repeat.value),s.until&&(i.until=s.until.value)};s.addEventListener("input",()=>{f(),m()}),s.addEventListener("change",()=>{f(),m(),n()});let h=d("[data-delete]");h&&(h.onclick=()=>dt(e.id,null).then(()=>!o.event(e.id)&&a.close())),d("[data-save]").onclick=async()=>{if(f(),!A){if(!e.companyId&&q()){_("Escolha a empresa"),t.querySelector(".cogrid").scrollIntoView({behavior:"smooth",block:"center"});return}if(!e.date)return _("Escolha o dia");if(ne()&&o.me&&!e.assignees.length&&(e.assignees=[o.me]),!(!e.assignees.length&&!await P({title:"Ningu\xE9m respons\xE1vel?",text:`Este ${I()} ficar\xE1 sem respons\xE1vel. Deseja salvar assim mesmo?`,ok:"Salvar assim"}))&&!A){A=!0;try{await k()}finally{A=!1}}}};let A=!1,k=async()=>{if(l){if(["date","time","duration","type","assignees","companyId"].some(v=>JSON.stringify(e[v])!==JSON.stringify(l[v]))&&!await Se(e,!1,a,y))return;await St(e,l)}else if(i.mode!=="none"){let u=wt(e.date,i),v=u.filter(w=>K({...e,date:w},{isNew:!0}).some(j=>j.level==="block")),$=u;if(v.length){let w=await B({title:`${v.length} de ${u.length} datas j\xE1 t\xEAm compromisso nesse hor\xE1rio`,text:v.slice(0,6).map(j=>z(j)).join(" \xB7 ")+(v.length>6?" \u2026":""),options:[{label:`Criar s\xF3 nas ${u.length-v.length} datas livres`,value:"free",primary:!0},{label:"Criar em todas mesmo assim",value:"all"}]});if(!w)return;if(w==="free"&&($=u.filter(j=>!v.includes(j))),!$.length)return _("Nenhuma data livre")}let S=D("s_");await o.upsertMany("events",$.map((w,j)=>({...e,id:j===0?e.id:D("e_"),date:w,seriesId:S})),{activity:{notifyPartner:e.notifyPartner,kind:"series",count:$.length,label:`${g[e.type].label} ${Y.find(w=>w.v===i.mode)?.label.toLowerCase()||""} \xE0s ${H(e.time)}`,sample:{companyId:e.companyId,date:$[0]}}}),a.close(),ve({title:`${$.length} ${I()}s marcados`,sub:`${Y.find(w=>w.v===i.mode)?.label||""}${e.time?" \xB7 "+H(e.time):""}`.replace(/^ · /,""),item:{title:`${$.length} ${I()}s`,date:$[0]}});return}else{if(!await Se(e,!0,a,y))return;await o.upsert("events",{...e}),a.close(),ve({title:`${oe()} marcado`,sub:`${z(e.date)}${e.time?" \xB7 "+H(e.time):""}`,item:{title:e.title||g[e.type]?.label,date:e.date}});return}a.close()};function y(){s.time.value=e.time||"",s.date.value=e.date,t.querySelectorAll("[data-who]").forEach(u=>u.classList.toggle("is-on",e.assignees.includes(u.dataset.who))),m(),n()}m(),n()}var we=420,ct=1380,O=a=>(Math.min(Math.max(a,we),ct)-we)/(ct-we)*100;function gt(a,e){let l=a.time?fe(a):null,i=[8,10,12,14,16,18,20,22];return`<div class="lanes">
    <div class="lanes__head"><strong>${o.team.length>1?`Agenda ${o.team.length===2?"dos dois":"de todos"}`:"Sua agenda"} em ${c(z(a.date))}</strong></div>
    ${o.team.map(t=>{let s=o.eventsOn(a.date,{person:t.id}).filter(n=>n.id!==a.id&&n.time),d=(a.assignees||[]).includes(t.id),r=e.some(n=>n.level==="block"&&n.person===t.id);return`<div class="lane">
        <span class="lane__who">${W(t.id,22)}</span>
        <div class="lane__track">
          ${i.map(n=>`<i class="lane__tick" style="left:${O(n*60)}%"></i>`).join("")}
          ${s.map(n=>{let m=fe(n),b=o.company(n.companyId);return`<span class="lane__ev" style="left:${O(m[0])}%;width:max(4px,${O(m[1])-O(m[0])}%);background:${b?.color||"#888"}" title="${c(Qe(n))}"></span>`}).join("")}
          ${l&&d?`<span class="lane__draft${r?" is-clash":""}" style="left:${O(l[0])}%;width:max(6px,${O(l[1])-O(l[0])}%)"></span>`:""}
        </div>
      </div>`}).join("")}
    <div class="lane lane--axis"><span class="lane__who"></span><div class="lane__track">${i.map(t=>`<small style="left:${O(t*60)}%">${t}h</small>`).join("")}</div></div>
  </div>`}function yt(a,e){if(!a.date)return"";let l=K(a,{isNew:e}),i=l.filter(h=>h.level==="block"),t=l.filter(h=>h.level==="warn"),s=l.filter(h=>h.level==="info"),d=ee(a,{limit:4}),r=be(a),n=(a.assignees||[]).length===1?a.assignees[0]:null,m=i.length&&n?o.team.find(h=>h.id!==n&&r.includes(h.id)):null,b=g[a.type],f=h=>`<li class="issue issue--${h.level}">${p(h.level==="block"?"alert":h.level==="warn"?"flag":h.code==="partner"?"user":"bulb",15)}<div><strong>${c(h.title)}</strong><p>${c(h.text)}</p></div></li>`;return`
  <section class="assist">
    <header class="assist__head">${p("sparkle",16)} Assistente</header>
    ${gt(a,l)}
    ${l.length?`<ul class="issues">${[...i,...t,...s].map(f).join("")}</ul>`:a.time?`<p class="assist__ok">${p("check",15)} Hor\xE1rio livre para ${c(Z(a.assignees))}, sem conflitos.</p>`:""}
    ${m?`<button type="button" class="tchip tchip--wide" data-setwho="${m.id}">${W(m.id,18)} Passar para ${c(m.name)} (est\xE1 livre)</button>`:""}
    <div class="assist__sugg">
      <p>${c(b.tip)}</p>
      ${d.length?`<div class="hintbox__times">${d.map(h=>`<button type="button" class="tchip${a.time===h.time?" is-on":""}" data-settime="${h.time}">${H(h.time)}${h.peak?"<small>pico</small>":"<small>livre</small>"}</button>`).join("")}</div>`:`<p class="muted">Nenhum hor\xE1rio livre nesse dia${(a.assignees||[]).length?" para "+c(Z(a.assignees)):""}. Tente outro dia${o.team.length>1?" ou outra pessoa":""}.</p>`}
    </div>
  </section>`}async function Se(a,e,l,i){let s=K(a,{isNew:e}).filter(f=>f.level==="block");if(!s.length)return!0;let d=ee(a,{limit:2}),r=(a.assignees||[]).length===1?a.assignees[0]:null,n=r&&o.team.find(f=>f.id!==r&&be(a).includes(f.id)),m=[...d.map(f=>({label:`Mudar para ${H(f.time)} (livre)`,value:"time:"+f.time,primary:!0})),...n?[{label:`Passar para ${n.name} (est\xE1 livre)`,value:"who:"+n.id,primary:!d.length}]:[],{label:"Marcar mesmo assim",value:"force"}],b=await B({title:s[0].code==="duplicate"?"Isso j\xE1 est\xE1 na agenda":"J\xE1 tem compromisso nesse hor\xE1rio",bodyHtml:`<ul class="issues issues--dialog">${s.map(f=>`<li class="issue issue--block">${p("alert",15)}<div><strong>${c(f.title)}</strong><p>${c(f.text)}</p></div></li>`).join("")}</ul>`,options:m});return b?b==="force"?!0:(b.startsWith("time:")&&(a.time=b.slice(5)),b.startsWith("who:")&&(a.assignees=[b.slice(4)]),i(),Se(a,e,l,i)):!1}async function kt(a,e){let l={...a,...e},i=K(l).filter(s=>s.level==="block");return i.length?await B({title:"J\xE1 tem compromisso nesse hor\xE1rio",bodyHtml:`<ul class="issues issues--dialog">${i.map(s=>`<li class="issue issue--block">${p("alert",15)}<div><strong>${c(s.title)}</strong><p>${c(s.text)}</p></div></li>`).join("")}</ul>`,options:[{label:"Mover mesmo assim",value:"force",primary:!0}]})==="force":!0}function wt(a,e){let l=[],i=a,t=e.until&&e.until>=a?e.until:C(a,28);for(;i<=t&&l.length<150;){let s=Q(i).getDay();(e.mode==="daily"||e.mode==="weekdays"&&s>=1&&s<=5||e.mode==="weekly"&&Q(i).getDay()===Q(a).getDay())&&l.push(i),i=C(i,1)}return l}var _t=["type","companyId","title","time","duration","assignees","location","description","internalNote","levar","reminder","visibleToClient"];async function St(a,e){let l=_t.filter(i=>JSON.stringify(a[i])!==JSON.stringify(e[i]));if(a.seriesId&&l.length){let i=o.state.events.filter(t=>t.seriesId===a.seriesId&&t.date>e.date);if(i.length){let t=await B({title:`${oe()} repetido`,text:"Aplicar as altera\xE7\xF5es a quais eventos?",options:[{label:"S\xF3 a este",value:"one",primary:!0},{label:`A este e aos pr\xF3ximos (${i.length+1})`,value:"next"}]});if(!t)return;if(t==="next"){let s=Object.fromEntries(l.map(d=>[d,a[d]]));await o.upsertMany("events",[{...a},...i.map(d=>({...d,...s}))],{activity:{kind:"series-edit",count:i.length+1,label:`${g[a.type].label} \xB7 a partir de ${a.date.slice(8)}/${a.date.slice(5,7)}`,sample:{companyId:a.companyId,date:a.date}}}),_("S\xE9rie atualizada");return}}}await o.upsert("events",{...a}),_("Altera\xE7\xF5es salvas")}export{Rt as a,Ht as b,ye as c,da as d,rt as e,kt as f};
