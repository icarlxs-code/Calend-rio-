import{a as ot,b as nt}from"./c-S5BPNYKE.js";import{a as at}from"./c-FQ3DTYVO.js";import{a as Ge,b as Xe,c as Ye,d as Ze,e as ge}from"./c-HMOL2UE2.js";import{e as oe,g as ne}from"./c-HP3RRKN6.js";import{d as G,e as se,f as he}from"./c-JQ26NAWT.js";import{a as et,c as ye,z as tt}from"./c-BK7VLANT.js";import{g as st}from"./c-LAEYYEW7.js";import{C as lt}from"./c-VI35FCLB.js";import{a as z}from"./c-ZIX3YAA5.js";import{a as $e}from"./c-E6KTGALZ.js";import{c as We}from"./c-S5NGHJNM.js";import{d as Ke}from"./c-U5IGO57W.js";import{a as Fe,b as Ve,c as Je,d as te,h as ae,j as L,k as Ue,m as Qe,n as fe,p as be,q as P,u as R,v as w,w as H,x as V}from"./c-SXVLNRML.js";import{b as p}from"./c-GDML6RJU.js";import{a as de,b as Oe,d as Me,e as Ne,g as o}from"./c-3SF6YCXV.js";import{c as Be}from"./c-CIEJVWQB.js";import{a as qe}from"./c-GRVRJIUM.js";import{a as h,b as D,c as _,e as Pe,f as E,h as pe,i as K,j as Re,l as S,n as He,o as ue,p as me,q as Z,r as ze,s as ve,t as ee}from"./c-KQWVQMBI.js";import{B as d,D as W,G as De,c as Y,d as T,e as q,f as Ce,g as Ie,k as Te,l as Le,m as F,r as Ae,t as je,u as U,v as Q,w as ce,z as N}from"./c-TIOICNZZ.js";var vt={Empresa:"Pura Vida",Local:"Hospital Santa Clara",Turma:"9\xBA ano B",Obra:"Residencial Aurora",Cliente:"Maria Silva",Setor:"Linha de produ\xE7\xE3o 2",Unidade:"3\xBA Batalh\xE3o",Projeto:"Novo site",Plataforma:"iFood",\u00C1rea:"Talh\xE3o 3",Mat\u00E9ria:"Matem\xE1tica"};function Ht(){let a=o.companiesSorted(),e=T(),i=Ce(e),l=q(i,6);return`
  <header class="hdr">
    <div class="hdr__row">
      <div class="hdr__titles"><p class="hdr__eyebrow">${a.length} ${a.length===1?S(!1,!0):S(!0,!0)}</p><h1>${S(!0)}</h1></div>
      <div class="hdr__actions"><button class="btn btn--primary btn--sm" data-action="new-company">${p("plus",16)} ${K()}</button></div>
    </div>
  </header>
  <div class="page">
    ${a.length?"":be(`${Re()} ${S(!1,!0)} ainda`,`Cadastre ${_.entity.hint} com nome, cor e foto. Assim cada compromisso fica organizado no lugar certo.`,`<button class="btn btn--primary" data-action="new-company">${p("plus",18)} Cadastrar ${S(!1,!0)}</button>`)}
    <div class="colist">
      ${a.map(t=>{let s=o.eventsBetween(i,l,{companyId:t.id}),c=o.state.events.filter(r=>r.companyId===t.id&&r.date>=e&&r.status!=="feito").sort((r,n)=>(r.date+r.time).localeCompare(n.date+n.time))[0];return`<button class="cocard" style="--cc:${t.color};--cc-soft:${W(t.color,.1)}" data-action="open-company" data-id="${t.id}">
          <div class="cocard__top">
            ${L(t,48)}
            <div class="cocard__name"><strong>${d(t.name)}</strong><small>${c?`<b>${d(U(c.date))}${c.time?" "+c.time:""}</b> \xB7 ${d(c.title||h[c.type].label)}`:"Nada agendado"}</small></div>${s.length?`<em class="cocard__n" title="nesta semana">${s.length}</em>`:""}
            ${p("right",18,"muted")}
          </div>
        </button>`}).join("")}
    </div>
  </div>`}function zt(a){let e=P({className:"sheet--tall",html:it(a),onMount:i=>ft(i,a)});e.refresh=()=>o.company(a)?e.set(it(a)):e.close()}function it(a){let e=o.company(a);if(!e)return"";let i=T(),l=Ie(i),t=o.eventsBetween(`${l}-01`,`${l}-31`,{companyId:a}),s=o.eventsBetween(i,q(i,30),{companyId:a}),c=o.eventsBetween(q(i,-14),q(i,-1),{companyId:a}).reverse(),r=f=>t.filter($=>f.includes($.type)).length,n=t.filter(f=>f.status==="feito").length,u="",b=s.map(f=>{let $=f.date!==u?`<h4 class="dayhead">${d(Q(f.date))}</h4>`:"";return u=f.date,$+fe(f)}).join("");return`
  ${R("",{left:o.canEdit("companies",e)?`<button class="btn-text btn-text--danger" data-act="delete">${p("trash",16)} Excluir</button>`:"",right:o.canEdit("companies",e)?'<button class="btn-text" data-act="edit">Editar</button>':""})}
  <div class="cohero" style="--cc:${e.color};--cc-soft:${W(e.color,.14)}">
    ${L(e,72,20)}
    <h2>${d(e.name)}</h2>
    ${e.instagram?`<a class="cohero__ig" href="https://instagram.com/${encodeURIComponent(e.instagram)}" target="_blank" rel="noopener">${p("insta",14)} @${d(e.instagram)}</a>`:""}
    <div class="cohero__btns">
      <button class="btn btn--primary btn--sm" data-act="new">${p("plus",16)} Evento</button>
      <button class="btn btn--soft btn--sm" data-act="share">${p("link",16)} Link do cliente</button>
      <button class="btn btn--soft btn--sm" data-act="clientview">${p("eye",16)} Ver como cliente</button>
    </div>
  </div>

  <div class="page page--sheet">
    <section class="block">
      <h2 class="block__title">${d(je(l))}</h2>
      <div class="mstats mstats--5">
        <div><b>${r(["feed","carrossel"])}</b><span>feed</span></div>
        <div><b>${r(["reels"])}</b><span>reels</span></div>
        <div><b>${r(["story"])}</b><span>stories</span></div>
        <div><b>${r(["captacao"])}</b><span>capta\xE7\xF5es</span></div>
        <div><b>${t.length?Math.round(n/t.length*100):0}%</b><span>feito</span></div>
      </div>
    </section>

    ${e.pagamento?.valor?`<button class="cpaycard" data-act="fin">${p("cash",18)}<span><b>Voc\xEA recebe ${d(et(e.pagamento.valor))}</b><small>${d(ye[e.pagamento.freq]||"Todo m\xEAs")}${e.pagamento.freq==="avulso"?"":` \xB7 dia ${e.pagamento.dia}${e.pagamento.freq==="quinzenal"?` e ${e.pagamento.dia2}`:""}`} \xB7 s\xF3 voc\xEA v\xEA</small></span>${p("right",16)}</button>`:""}
    ${e.address||e.contact||e.notes?`<ul class="rows">
      ${e.address?`<li><span class="rows__k">${p("pin",16)} Endere\xE7o</span><a class="rows__v link" href="https://maps.apple.com/?q=${encodeURIComponent(e.address)}" target="_blank" rel="noopener">${d(e.address)}</a></li>`:""}
      ${e.contact?`<li><span class="rows__k">${p("user",16)} Contato</span><span class="rows__v">${d(e.contact)}</span></li>`:""}
      ${e.notes?`<li><span class="rows__k">${p("note",16)} Observa\xE7\xF5es</span><span class="rows__v">${d(e.notes)}</span></li>`:""}
    </ul>`:""}

    <section class="block">
      <h2 class="block__title">Pr\xF3ximos 30 dias</h2>
      ${b||be("Nada agendado","Toque em + para marcar o primeiro compromisso aqui.")}
    </section>

    ${c.length?`<section class="block">
      <h2 class="block__title">\xDAltimas 2 semanas</h2>
      ${c.map(f=>fe(f,{showDate:!0,compact:!0})).join("")}
    </section>`:""}
    ${o.canEdit("companies",e)?`<button type="button" class="btn btn--danger-soft btn--block" data-act="delete2">${p("trash",18)} Excluir ${S(!1,!0)}</button>`:""}
  </div>`}function ft(a,e){let i=a.el;(i.querySelector('[data-act="edit"]')||{}).onclick=()=>we(e),i.querySelector('[data-act="new"]').onclick=async()=>{let{openEventEditor:t}=await import("./c-AFIIOWBD.js");t({companyId:e})};let l=(t,s)=>{let c=i.querySelector(`[data-act="${t}"]`);c&&(c.onclick=s)};l("share",()=>_e(e)),l("clientview",()=>bt(e)),l("delete",()=>ke(e,{onDone:()=>a.close()})),l("fin",()=>tt()),l("delete2",()=>ke(e,{onDone:()=>a.close()}))}async function ke(a,{onDone:e}={}){let i=o.company(a);if(!i)return!1;let l=o.state.events.filter(r=>r.companyId===a);if(!await H({title:`Excluir ${i.name}?`,text:l.length?`${l.length===1?"O compromisso daqui vai":`Os ${l.length} compromissos daqui v\xE3o`} junto para a lixeira por 24 horas. O link do cliente deixa de funcionar.`:"Vai para a lixeira por 24 horas. O link do cliente deixa de funcionar.",html:l.length?ne([...l].sort((r,n)=>r.date<n.date?-1:1)):"",ok:"Excluir",danger:!0}))return!1;let s=o.company(a);if(!s)return!1;if(!o.canEdit("companies",s))return o._denied("companies",s),!1;let c=Be();return l.length&&await o.removeMany("events",l.map(r=>r.id),{via:"empresa",lote:c}),await o.remove("companies",a,{via:"empresa",lote:c}),e&&e(),oe(c,`${i.name} exclu\xEDda${l.length?` com ${l.length} ${l.length===1?"compromisso":"compromissos"}`:""}`),!0}function we(a=null,e=null){let i=a?o.company(a):null,l=o.state.companies.map(r=>r.color),t=i?{...i}:{id:N("c_"),name:"",color:Z.find(r=>!l.includes(r))||Z[0],logo:null,instagram:"",address:"",contact:"",notes:"",shareToken:null},s=()=>`
    ${R(i?`Editar ${S(!1,!0)}`:`${K()} ${S(!1,!0)}`,{left:'<button class="btn-text" data-close>Cancelar</button>',right:'<button class="btn btn--primary btn--sm" data-save>Salvar</button>'})}
    <form class="form" onsubmit="return false">
      <div class="logopick">
        <div data-preview>${L({...t,name:t.name||"?"},88,24)}</div>
        <div class="logopick__btns">
          <label class="btn btn--soft btn--sm">${p("image",16)} ${t.logo?"Trocar logo":"Enviar logomarca"}<input type="file" accept="image/*" data-file hidden></label>
          ${t.logo?'<button type="button" class="btn-text btn-text--sm" data-rmlogo>Remover logo</button>':'<p class="fhelp">Opcional. Sem logo, usamos as iniciais na cor escolhida.</p>'}
        </div>
      </div>
      <div class="fgroup">
        <label class="flabel" for="c-name">Nome (${d(_.entity.hint)})</label>
        <input id="c-name" class="input" name="name" value="${d(t.name)}" placeholder="Ex.: ${d(vt[_.entity.one]||"Pura Vida")}" autocomplete="off" maxlength="60">
      </div>
      <div class="fgroup">
        <label class="flabel">Cor no calend\xE1rio</label>
        <div class="palette">
          ${Z.map(r=>`<button type="button" class="swatch${t.color===r?" is-on":""}" style="background:${r}" data-color="${r}" aria-label="Cor ${r}">${p("check",16)}</button>`).join("")}
          <label class="swatch swatch--custom" title="Outra cor"><input type="color" value="${t.color}" data-customcolor>${p("plus",16)}</label>
        </div>
      </div>
      <div class="fgroup"${E()?"":" hidden"}>
        <label class="flabel" for="c-ig">Instagram</label>
        <div class="input-prefix"><span>@</span><input id="c-ig" class="input" name="instagram" value="${d(t.instagram||"")}" placeholder="usuario" autocomplete="off" autocapitalize="none"></div>
      </div>
      <div class="fgroup"${o.team.length>1?"":" hidden"}>
        <label class="flabel">Notifica\xE7\xF5es daqui v\xE3o para</label>
        <div class="seg seg--notify">${[["",o.team.length===2?"Os dois":"Todos"],...o.team.map(r=>[r.id,r.name])].map(([r,n])=>`<button type="button" class="seg__btn${(t.notifyOnly||"")===r?" is-on":""}" data-only="${r}">${d(n)}</button>`).join("")}</div>
        <p class="fhelp">${E()?"Avisos, lembretes, \u201CJ\xE1 postou?\u201D, cobran\xE7as de atraso e dicas desta empresa":`Avisos, lembretes e cobran\xE7as de atraso ${pe()?"desta":"deste"} ${d(S(!1,!0))}`} chegam s\xF3 para quem estiver marcado.</p>
      </div>
      <div class="fgroup cpay">
        <label class="flabel">${p("cash",14)} Quanto ${pe()?"essa":"esse"} ${d(_.entity.one||"cliente")} me paga <small>(s\xF3 voc\xEA v\xEA)</small></label>
        <div class="row2"><input class="input" name="payValor" inputmode="decimal" placeholder="R$ 0,00" value="${t.pagamento?.valor?d(String(t.pagamento.valor).replace(".",",")):""}">
          <select class="input" name="payFreq">${Object.entries(ye).map(([r,n])=>`<option value="${r}"${(t.pagamento?.freq||"mensal")===r?" selected":""}>${n}</option>`).join("")}</select></div>
        <div class="row2 cpay__dias"><div><label class="flabel">Dia do pagamento</label><input class="input" name="payDia" type="number" min="1" max="31" placeholder="Ex.: 15" value="${d(String(t.pagamento?.dia||""))}"></div>
          <div><label class="flabel">2\xBA dia (quinzenal) / data (freela)</label><input class="input" name="payDia2" placeholder="Ex.: 30 ou 20/12" value="${d(t.pagamento?.freq==="avulso"&&t.pagamento?.data?t.pagamento.data.split("-").reverse().slice(0,2).join("/"):String(t.pagamento?.dia2||""))}"></div></div>
        <p class="fhelp">Entra sozinho no Financeiro e o Lembra avisa no dia. O cliente n\xE3o v\xEA nada disso.</p>
      </div>
      <div class="fgroup"${E()?"":" hidden"}>
        <label class="flabel" for="c-niche">O que a empresa faz (para as dicas)</label>
        <input id="c-niche" class="input" name="niche" value="${d(t.niche||nt(t))}" placeholder="Ex.: hamburgueria artesanal, loja de roupas femininas" autocomplete="off" maxlength="160">
      </div>
      <div class="fgroup">
        <label class="flabel" for="c-addr">Endere\xE7o</label>
        <input id="c-addr" class="input" name="address" value="${d(t.address||"")}" placeholder="Rua, n\xFAmero \u2013 bairro" autocomplete="off">
      </div>
      <div class="fgroup">
        <label class="flabel" for="c-contact">Contato</label>
        <input id="c-contact" class="input" name="contact" value="${d(t.contact||"")}" placeholder="${E()?"Nome e WhatsApp do respons\xE1vel":"Telefone, respons\xE1vel, hor\xE1rio\u2026"}" autocomplete="off">
      </div>
      <div class="fgroup">
        <label class="flabel" for="c-notes">${E()?"Observa\xE7\xF5es internas":"Observa\xE7\xF5es"}</label>
        <textarea id="c-notes" class="input" name="notes" rows="3" placeholder="${E()?"Tom de voz, o que evitar, prefer\xEAncias\u2026":"Tudo o que voc\xEA precisa lembrar sobre esse lugar\u2026"}">${d(t.notes||"")}</textarea>
      </div>
      ${i?`<button type="button" class="btn btn--danger-soft btn--block" data-delete>${p("trash",18)} Excluir ${S(!1,!0)}</button>`:""}
      <div class="form__spacer"></div>
    </form>`,c=r=>{let n=r.el,u=n.querySelector("form"),b=()=>{t.name=u.name.value.trim(),t.instagram=u.instagram.value.trim().replace(/^@/,""),t.niche=u.niche.value.trim(),t.notifyOnly=n.querySelector("[data-only].is-on")?.dataset.only||null,t.address=u.address.value.trim(),t.contact=u.contact.value.trim(),t.notes=u.notes.value.trim();let k=We(u.payValor.value),y=u.payFreq.value,J=Math.min(31,Math.max(1,parseInt(u.payDia.value,10)||0))||null,B=u.payDia2.value.trim();if(k>0){let j={...t.pagamento||{},valor:k,freq:y,dia:J||5};if(y==="quinzenal"&&(j.dia2=Math.min(31,parseInt(B,10)||30)),y==="avulso"){let C=/^(\d{1,2})\/(\d{1,2})(?:\/(\d{2,4}))?$/.exec(B),m=T();j.data=C?`${C[3]?C[3].length===2?"20"+C[3]:C[3]:m.slice(0,4)}-${C[2].padStart(2,"0")}-${C[1].padStart(2,"0")}`:`${m.slice(0,8)}${String(J||Number(m.slice(8))).padStart(2,"0")}`}j.desde||(j.desde=T().slice(0,8)+"01"),t.pagamento=j}else delete t.pagamento},f=()=>n.querySelector("[data-preview]").innerHTML=L({...t,name:u.name.value||"?"},88,24);u.name.addEventListener("input",f),n.querySelectorAll("[data-only]").forEach(k=>k.onclick=()=>n.querySelectorAll("[data-only]").forEach(y=>y.classList.toggle("is-on",y===k))),n.querySelectorAll("[data-color]").forEach(k=>k.onclick=()=>{t.color=k.dataset.color,n.querySelectorAll("[data-color]").forEach(y=>y.classList.toggle("is-on",y===k)),f()}),n.querySelector("[data-customcolor]").oninput=k=>{t.color=k.target.value,n.querySelectorAll("[data-color]").forEach(y=>y.classList.remove("is-on")),f()},n.querySelector("[data-file]").onchange=async k=>{let y=k.target.files[0];if(y)try{b(),t.logo=await De(y,160),r.set(s())}catch{w("N\xE3o foi poss\xEDvel ler essa imagem")}};let $=n.querySelector("[data-rmlogo]");$&&($.onclick=()=>{b(),t.logo=null,r.set(s())});let A=n.querySelector("[data-delete]");A&&(A.onclick=()=>ke(t.id,{onDone:()=>r.close()})),n.querySelector("[data-save]").onclick=async()=>{if(b(),!t.name)return u.name.focus(),w("Digite o nome");await o.upsert("companies",{...t}),r.close(),w(i?"Atualizado":"Cadastrado"),e&&e(o.company(t.id))}};P({className:"sheet--tall",html:s(),onMount:c})}async function _e(a){let e=o.company(a),i=o.mode==="cloud",l="";i?(await o.ensureShareToken(e),await o.publishCompany(a),l=Me(o.company(a).shareToken)):l=Ne(await Oe(de(e,o.state.events,{maxFuture:90})));let t=`
    ${R("Link do cliente")}
    <div class="share">
      <div class="share__co">${L(e,56)}<div><strong>${d(e.name)}</strong><small>v\xEA somente o pr\xF3prio cronograma</small></div></div>
      <ul class="checks">
        <li>${p("check",16)} Somente os eventos da ${d(e.name)}</li>
        <li>${p("check",16)} Sem notas internas e sem outras empresas</li>
        <li>${p("check",16)} Somente leitura: o cliente n\xE3o consegue alterar nada</li>
        <li>${p(i?"check":"alert",16)} ${i?"Sempre atualizado: tudo que voc\xEAs mudarem aparece para o cliente":"Foto do cronograma atual (pr\xF3ximos 90 dias). Quando mudar algo, envie o link de novo"}</li>
      </ul>
      <div class="share__link"><input readonly value="${d(l)}" data-link></div>
      <div class="share__btns">
        <button class="btn btn--primary btn--block" data-sharebtn>${p("share",18)} Enviar para o cliente</button>
        <button class="btn btn--soft btn--block" data-copy>${p("copy",18)} Copiar link</button>
        <a class="btn btn--ghost btn--block" href="${d(l)}" target="_blank" rel="noopener">${p("eye",18)} Ver como o cliente v\xEA</a>
      </div>
      ${i?'<button class="btn-text btn-text--sm btn-text--danger" data-revoke>Gerar novo link (o antigo para de funcionar)</button>':'<p class="fhelp">Dica: ative a sincroniza\xE7\xE3o na nuvem (Ajustes) para o link ficar sempre atualizado automaticamente.</p>'}
    </div>`;P({html:t,onMount:s=>{let c=s.el;c.querySelector("[data-copy]").onclick=async()=>{try{await navigator.clipboard.writeText(l),w("Link copiado")}catch{c.querySelector("[data-link]").select(),w("Selecione e copie o link")}},c.querySelector("[data-sharebtn]").onclick=async()=>{let n=`Ol\xE1! Este \xE9 o cronograma de conte\xFAdo da ${e.name}. Por aqui voc\xEAs acompanham tudo o que est\xE1 planejado: posts, stories, reels e capta\xE7\xF5es.`;if(navigator.share)try{await navigator.share({title:`Cronograma \xB7 ${e.name}`,text:n,url:l})}catch{}else await navigator.clipboard?.writeText(`${n}
${l}`),w("Mensagem copiada")};let r=c.querySelector("[data-revoke]");r&&(r.onclick=async()=>{await H({title:"Gerar um novo link?",text:"Quem tiver o link antigo n\xE3o conseguir\xE1 mais ver o cronograma.",ok:"Gerar novo link",danger:!0})&&(await o.regenerateShareToken(o.company(a)),s.close(),_e(a))})}})}async function bt(a){let e=o.company(a);if(!e)return;let{showClient:i}=await import("./c-W4Q3O3D5.js"),{sanitizePayload:l}=await import("./c-LYRLS6TE.js"),t=l(de(e,o.state.events)),s=document.createElement("div");s.className="client-preview",s.innerHTML=`<div class="client-preview__bar"><button class="btn btn--soft btn--sm" data-closepv>${p("left",16)} Voltar</button><span>Assim o cliente v\xEA</span><button class="btn btn--primary btn--sm" data-sendpv>${p("share",16)} Enviar</button></div><div class="client-preview__body"></div>`,document.body.appendChild(s),document.body.classList.add("has-sheet"),i(s.querySelector(".client-preview__body"),t,{canGoBack:!1,preview:!0});let c=()=>{s.remove(),document.body.classList.toggle("has-sheet",!!document.querySelector(".sheet-wrap"))};s.querySelector("[data-closepv]").onclick=c,s.querySelector("[data-sendpv]").onclick=()=>{c(),_e(a)}}function ma(a){let e=P({html:rt(a),className:"sheet--tall",onMount:i=>$t(i,a)});e.refresh=()=>{if(!o.event(a))return e.close();e.set(rt(a))}}function rt(a){let e=o.event(a);if(!e)return"";let i=o.company(e.companyId),l=i?.color||"#666",t=ve.find(n=>n.v===(e.reminder??30)),s=e.seriesId?o.state.events.filter(n=>n.seriesId===e.seriesId).length:0,c=o.canEdit("events",e),r=o.member(o.ownerOf("events",e))?.name||"o parceiro";return`
  ${R("",{right:c?'<button class="btn-text" data-act="edit">Editar</button>':""})}
  <div class="detail">
    <div class="detail__hero" style="--cc:${l};--cc-soft:${W(l,.12)}">
      <div class="detail__co">${L(i,40)}<div><strong>${d(i?.name||"Sem "+S(!1,!0))}</strong>${i?.instagram?`<small>@${d(i.instagram)}</small>`:""}</div>${Ue(e.type,{solid:!0})}</div>
      <h2><span class="pfrow">${Je(e,24)}</span>${d(e.title||h[e.type].label)}</h2>
      <p class="detail__when">${p("calendar",15)} ${d(U(e.date))}, ${d(Ae(e.date).split(", ")[1])} \xB7 ${p("clock",15)} ${d(Qe(e))}</p>
    </div>

    ${c?"":`<p class="detail__lock">${p("eye",14)} Cadastrado por ${d(r)} \u2014 ${o.canComplete(e)?"voc\xEA \xE9 respons\xE1vel: pode marcar o andamento, mas n\xE3o editar.":"voc\xEA s\xF3 pode ver. Use \u201CDuplicar\u201D para criar uma c\xF3pia sua."}</p>`}
    <div class="seg seg--status"${c||o.canComplete(e)?"":" hidden"}>
      ${me.map(n=>`<button class="seg__btn${e.status===n?" is-on":""} st-${n}" data-status="${n}">${n==="feito"?p("check",14):""}${ue[n].label}</button>`).join("")}
    </div>
    ${o.team.length>1&&o.mode==="cloud"&&e.status!=="feito"&&e.status!=="cancelado"?(e.assignees||[]).filter(n=>n&&n!==o.me&&o.member(n)).map(n=>`<button class="btn btn--soft btn--sm toquebtn" data-toque="${d(n)}">\u{1F44B} Lembrar ${d((o.member(n).name||"").split(" ")[0])}</button>`).join(""):""}

    ${e.status==="feito"&&(e.assignees||[]).concat(e.createdBy).includes(o.me)&&o.mode==="cloud"?`<button class="storybtn" data-act="story"><span class="storybtn__ic">${p("camera",20)}</span>${(()=>{let n=lt("w",`e:${e.id}`);return n.ja?"<span><b>Postar outro story</b><small>O b\xF4nus dessa voc\xEA j\xE1 ganhou \u2714\uFE0F \xB7 some em 24 h</small></span></button>":`<span><b>Postar story do que voc\xEA fez</b><small>${n.got?`+${n.total} XP agora`:"Foto tirada agora"}${n.badges[0]?` \xB7 desbloqueia \u201C${d(n.badges[0].name())}\u201D`:n.lv1>n.lv0?` \xB7 sobe pro n\xEDvel ${n.lv1}`:" \xB7 XP em dobro"} \xB7 some em 24 h</small></span><i class="storybtn__x2">2\xD7</i></button>`})()}`:""}
    <ul class="rows">
      ${re()?"":`<li><span class="rows__k">${p("users",16)} Respons\xE1vel</span><span class="rows__v">${(e.assignees||[]).map(n=>te(n,22)).join("")} ${d(ae(e.assignees))}</span></li>`}
      ${e.location?`<li><span class="rows__k">${p("pin",16)} Local</span><a class="rows__v link" href="https://maps.apple.com/?q=${encodeURIComponent(e.location)}" target="_blank" rel="noopener">${d(e.location)}</a></li>`:""}
      ${h[e.type].kind!=="post"||e.duration?`<li><span class="rows__k">${p("clock",16)} Dura\xE7\xE3o</span><span class="rows__v">${d(ce(He(e)))}</span></li>`:""}
      <li><span class="rows__k">${p("bell",16)} Lembrete</span><span class="rows__v">${d(t?.label||"\u2014")}</span></li>
      ${s?`<li><span class="rows__k">${p("repeat",16)} Repeti\xE7\xE3o</span><span class="rows__v">${s} eventos na s\xE9rie</span></li>`:""}
      ${_.clientLike?`<li><span class="rows__k">${p(e.visibleToClient===!1?"eyeoff":"eye",16)} Cliente</span><span class="rows__v">${e.visibleToClient===!1?"N\xE3o aparece para o cliente":"Aparece no link do cliente"}</span></li>`:""}
    </ul>

    ${e.description?`<div class="textbox"><h4>${d(_.form.desc[0])}</h4><p>${d(e.description)}</p></div>`:""}
    ${e.levar?.length?`<div data-llista>${ge(e.levar)}</div>`:""}
    ${e.internalNote?`<div class="textbox textbox--note"><h4>${p("eyeoff",13)} ${d(_.form.note[0])} (${pt()})</h4><p>${d(e.internalNote)}</p></div>`:""}

    <div class="actions">
      <button data-act="ics">${p("bell",20)}<span>Lembrete no iPhone</span></button>
      ${c?`<button data-act="tomorrow">${p("right",20)}<span>Passar p/ amanh\xE3</span></button>`:""}
      <button data-act="dup">${p("copy",20)}<span>Duplicar</span></button>
      ${c?`<button data-act="del" class="is-danger">${p("trash",20)}<span>Excluir</span></button>`:""}
    </div>
    <p class="detail__meta">Criado por ${d(o.member(e.createdBy)?.name||"\u2014")}${e.updatedAt?" \xB7 atualizado "+new Date(e.updatedAt).toLocaleString("pt-BR",{day:"2-digit",month:"2-digit",hour:"2-digit",minute:"2-digit"}):""}</p>
  </div>`}function $t(a,e){let i=a.el,l=i.querySelector("[data-llista]");l&&(l.onclick=async s=>{let c=s.target.closest("[data-li]");if(!c)return;let r=o.event(e),n=(r.levar||[]).map((u,b)=>b===+c.dataset.li?{...u,ok:!u.ok}:u);l.innerHTML=ge(n),await o.upsert("events",{...r,levar:n}),n.every(u=>u.ok)&&w("Tudo na bolsa! \u{1F392}")}),i.querySelectorAll("[data-status]").forEach(s=>s.onclick=async()=>{let c=o.event(e),r=s.getBoundingClientRect();if(await o.upsert("events",{...c,status:s.dataset.status}),s.dataset.status==="feito"&&c.status!=="feito"&&o.event(e)?.status==="feito"){let n=c.date===T()?o.eventsOn(c.date,{person:o.me}).filter(u=>u.status!=="feito").length:null;w(Ke({el:r,left:n}))}});let t=(s,c)=>{let r=i.querySelector(`[data-act="${s}"]`);r&&(r.onclick=c)};i.querySelectorAll("[data-toque]").forEach(s=>s.onclick=async()=>{s.disabled=!0;let{lembrarParceiro:c}=await import("./c-AV37D7XI.js"),r=await c(o.event(e),s.dataset.toque);w(r.ok?`Pronto: ${o.member(s.dataset.toque)?.name?.split(" ")[0]||"a pessoa"} recebeu o lembrete \u{1F44B}`:r.erro),r.ok||(s.disabled=!1)}),t("edit",()=>ct({id:e})),t("story",()=>{let s=o.event(e);st({title:s.title||h[s.type]?.label||"",ref:`e:${e}`,kind:"w"})}),t("dup",async()=>{let c={...o.event(e),id:N("e_"),status:"pendente",seriesId:null,createdAt:null,createdBy:null};await o.upsert("events",c),a.close(),w(`${ie()} duplicado`),ct({id:c.id})}),t("tomorrow",async()=>{let s=o.event(e);await wt(s,{date:q(s.date,1)})&&(await o.upsert("events",{...s,date:q(s.date,1)}),w("Movido para "+U(q(s.date,1)).toLowerCase(),{action:"Desfazer",onAction:()=>o.upsert("events",{...o.event(e),date:s.date})}))}),t("ics",()=>{let s=o.event(e);ot([s],`${h[s.type].label}-${s.date}.ics`,qe.appName)}),t("del",()=>dt(e,a))}async function dt(a,e){let i=o.event(a),l=[a];if(i.seriesId){let n=o.state.events.filter(u=>u.seriesId===i.seriesId&&u.date>=i.date).map(u=>u.id);if(n.length>1){let u=await V({title:`Excluir ${I()} repetido`,bodyHtml:ne(o.state.events.filter(b=>b.seriesId===i.seriesId&&b.date>=i.date).sort((b,f)=>b.date<f.date?-1:1)),options:[{label:"S\xF3 este",value:"one",danger:!0},{label:`Este e os pr\xF3ximos (${n.length})`,value:"next",danger:!0}]});if(!u)return;u==="next"&&(l=n)}else if(!await H({title:`Excluir este ${I()}?`,ok:"Excluir",danger:!0}))return}else if(!await H({title:`Excluir este ${I()}?`,text:o.team.length>1?"Ele some da agenda de todos.":"Ele some da sua agenda.",ok:"Excluir",danger:!0}))return;let t=l.map(n=>o.event(n)).filter(Boolean),s=window.__motion,c=s&&s.guardar([...document.querySelectorAll("#view .ecard")].find(n=>n.dataset.id===a)),r=await o.removeMany("events",l,{via:t.length>1?"lote":"manual"});s&&!o.event(a)&&s.excluido(c),e&&e.close(),oe(r,l.length>1?`${l.length} ${I()}s exclu\xEDdos`:`${ie()} exclu\xEDdo`)}function ct({id:a=null,date:e=null,companyId:i=null,type:l=null,time:t=null,assignees:s=null,title:c=""}={}){let r=a?o.event(a):null;if(r&&!o.canEdit("events",r)){o._denied("events",r);return}let n=o.companiesSorted(),u=l||(D.includes("feed")?"feed":D[0]),b=r?JSON.parse(JSON.stringify(r)):{id:N("e_"),type:u,companyId:i||z.monthCompany||(n.length===1?n[0].id:null),title:c||"",date:e||(z.tab==="mes"?z.monthSel:z.date)||T(),time:t||h[u].best[0]||"12:00",duration:["shoot","meeting","work","other"].includes(h[u].kind)?h[u].dur:null,assignees:s||(z.person!=="all"?[z.person]:o.me?[o.me]:[]),location:"",description:"",internalNote:"",reminder:30,visibleToClient:h[u].client,status:"pendente"};if(!r&&!t&&!E()){let k=se(b,{limit:6}).map(y=>y.time).sort();if(k.length)b.time=k[0];else if(b.date===T()){let y=Math.ceil((Le()+30)/30)*30;y<1440&&(b.time=Te(y))}}let f=r?JSON.parse(JSON.stringify(r)):null,$={mode:"none",until:q(b.date,28)};return P({className:"sheet--tall",html:ut(b,!!r,$),onMount:k=>yt(k,b,f,$)})}function Se(a,e){let i=(a.assignees||[]).includes(e.id);return a.notifyPartner===!1?i?`Sem aviso agora. Como ${e.name} \xE9 respons\xE1vel, ele ainda recebe os lembretes do hor\xE1rio.`:`${e.name} n\xE3o recebe aviso nem lembretes deste evento. Fica s\xF3 na agenda.`:`${e.name} recebe o aviso de que voc\xEA marcou e os lembretes do hor\xE1rio.`}var I=()=>E()?"evento":"compromisso",ie=()=>E()?"Evento":"Compromisso",re=()=>o.team.length<2,pt=()=>re()?"s\xF3 voc\xEA v\xEA":`s\xF3 ${o.team.length>2?"a equipe":"voc\xEAs"} veem`,le=a=>["shoot","meeting","work","other"].includes(h[a].kind),X=a=>["shoot","meeting"].includes(h[a].kind);function ut(a,e,i){let l=o.companiesSorted();return`
  ${R(e?`Editar ${I()}`:`Novo ${I()}`,{left:'<button class="btn-text" data-close>Cancelar</button>',right:'<button class="btn btn--primary btn--sm" data-save>Salvar</button>'})}
  <form class="form form--fm" data-editor onsubmit="return false">
    ${e||(()=>{try{return localStorage.getItem("lembra.ajd.ev")==="1"}catch{return!1}})()?"":Ge()}
    <div class="fgroup">
      <label class="flabel" for="f-title">T\xEDtulo</label>
      <input id="f-title" class="input" name="title" value="${d(a.title)}" placeholder="${d(h[a.type].placeholder)}" autocomplete="off" maxlength="120">
    </div>
    <div class="fgroup row2 evdh">
      <div><label class="flabel" for="f-date">${p("calendar",13)} Dia</label><label class="evdate"><span data-datetxt>${d(xe(a.date))}</span><input id="f-date" class="input" type="date" name="date" value="${a.date}" required aria-label="Dia"></label></div>
      <div><label class="flabel" for="f-time">${p("clock",13)} Hor\xE1rio</label><input id="f-time" class="input" type="time" name="time" value="${a.time||""}" step="300"></div>
    </div>
    <div class="fgroup">
      <label class="flabel">O que \xE9?</label>
      <div class="typegrid${D.indexOf(a.type)>3?" is-all":""}" data-typegrid>
        ${D.map((t,s)=>`<button type="button" class="typebtn tbadge--${t}${a.type===t?" is-on":""}${s>3?" typebtn--mais":""}"${Pe(t)} data-type="${t}">${p(h[t].icon,20)}<span>${h[t].label}</span></button>`).join("")}
        ${D.length>4?`<button type="button" class="typebtn typebtn--ver" data-vermais>${p("dots",20)}<span>Mais ${D.length-4}</span></button>`:""}
      </div>
    </div>

    <div class="fgroup">
      <label class="flabel">${S()}${E()?"":' <em class="tag">opcional</em>'}</label>
      <div class="cogrid">
        ${l.map(t=>`<button type="button" class="cobtn${a.companyId===t.id?" is-on":""}" style="--cc:${t.color}" data-company="${t.id}">${L(t,26,7)}<span>${d(t.name)}</span></button>`).join("")}
        <button type="button" class="cobtn cobtn--add" data-newco>${p("plus",18)}<span>${K()} ${S(!1,!0)}</span></button>
      </div>
    </div>

    ${D.some(t=>h[t].kind==="post")||h[a.type].kind==="post"?`<div class="fgroup" data-when="net" ${h[a.type].kind==="post"?"":"hidden"}>
      <label class="flabel">Onde vai postar?</label>
      <div class="netgrid">${Fe.map(t=>{let s=Ve(t);return s?`<button type="button" class="netbtn${(a.platform||"instagram")===t?" is-on":""}" data-net="${t}"><span class="pf" style="width:22px;height:22px">${s.svg}</span><span>${d(s.name.replace(" (Twitter)",""))}</span></button>`:""}).join("")}</div>
    </div>`:""}


    <div class="fgroup" data-when="duration" ${le(a.type)?"":"hidden"}>
      <label class="flabel" for="f-dur">Dura\xE7\xE3o</label>
      <select id="f-dur" class="input" name="duration">
        ${ze.map(t=>`<option value="${t}"${(a.duration||h[a.type].dur)===t?" selected":""}>${ce(t)}</option>`).join("")}
      </select>
    </div>

    <div data-hint></div>

    <div class="fgroup"${re()?" hidden":""}>
      <label class="flabel">Quem vai fazer?</label>
      <div class="whogrid">
        ${o.team.map(t=>`<button type="button" class="whobtn${(a.assignees||[]).includes(t.id)?" is-on":""}" style="--mc:${t.color}" data-who="${t.id}">${te(t.id,30)}<span>${d(t.name)}</span><i class="whobtn__check">${p("check",14)}</i></button>`).join("")}
      </div>
      <p class="fhelp">${o.team.length>2?"Marque todos que v\xE3o juntos.":"Marque os dois se forem juntos."}</p>
      ${o.team.filter(t=>t.id!==o.me).map(t=>`<label class="list__row notifyrow"><span><b>${p("bell",15)} Avisar ${t.name==="Matheus"||t.name==="Henrique"?"o ":""}${d(t.name)}</b><small data-notifyhelp>${Se(a,t)}</small></span><input type="checkbox" class="switch" name="notifyPartner" ${a.notifyPartner!==!1?"checked":""}></label>`).join("")}
    </div>

    <div class="fgroup" data-when="location" ${X(a.type)?"":"hidden"}>
      <label class="flabel" for="f-loc">Local</label>
      <input id="f-loc" class="input" name="location" value="${d(a.location||"")}" placeholder="Endere\xE7o ou nome do lugar" autocomplete="off">
      <button type="button" class="btn-text btn-text--sm" data-useaddr hidden>${p("pin",14)} Usar o endere\xE7o cadastrado</button>
    </div>

    <div class="fgroup">
      <label class="flabel" for="f-desc">${d(_.form.desc[0])}${_.clientLike?` <em class="tag">${p("eye",12)} o cliente v\xEA este texto no link dele</em>`:""}</label>
      <textarea id="f-desc" class="input" name="description" rows="3" placeholder="${d(_.form.desc[1])}">${d(a.description||"")}</textarea>
    </div>
    ${Ye()}
    <div class="fgroup">
      <label class="flabel" for="f-note">${d(_.form.note[0])} <em class="tag tag--note">${p("eyeoff",12)} ${pt()}</em></label>
      <textarea id="f-note" class="input" name="internalNote" rows="2" placeholder="${d(_.form.note[1])}">${d(a.internalNote||"")}</textarea>
    </div>

    <div class="list">
      <label class="list__row"><span>${p("bell",18)} Lembrete</span>
        <select name="reminder">${ve.map(t=>`<option value="${t.v}"${(a.reminder??30)===t.v?" selected":""}>${t.label}</option>`).join("")}</select>
      </label>
      ${e?"":`<label class="list__row"><span>${p("repeat",18)} Repetir</span>
        <select name="repeat">${ee.map(t=>`<option value="${t.v}"${i.mode===t.v?" selected":""}>${t.label}</option>`).join("")}</select>
      </label>
      <label class="list__row" data-when="until" hidden><span>${p("calendar",18)} At\xE9</span>
        <input type="date" name="until" value="${i.until}">
      </label>`}
      <label class="list__row"${_.clientLike?"":" hidden"}><span>${p("eye",18)} Aparece no link do cliente</span>
        <input type="checkbox" class="switch" name="visibleToClient" ${a.visibleToClient!==!1?"checked":""}>
      </label>
      ${e?`<label class="list__row"><span>${p("check",18)} Status</span>
        <select name="status">${me.map(t=>`<option value="${t}"${a.status===t?" selected":""}>${ue[t].label}</option>`).join("")}</select>
      </label>`:""}
    </div>

    ${e?`<button type="button" class="btn btn--danger-soft btn--block" data-delete>${p("trash",18)} Excluir ${I()}</button>`:""}
    <div class="form__spacer"></div>
    <button type="button" class="btn btn--primary fm-save" data-save2>${p("check",18)} Salvar</button>
  </form>`}var ht=["Dom","Seg","Ter","Qua","Qui","Sex","S\xE1b"],gt=["jan","fev","mar","abr","mai","jun","jul","ago","set","out","nov","dez"];function xe(a){if(!a)return"Escolher";let e=new Date(`${a}T12:00`);return`${ht[e.getDay()]}, ${e.getDate()} ${gt[e.getMonth()]}`}function yt(a,e,i,l){let t=a.el,s=t.querySelector("[data-editor]"),c=m=>t.querySelector(m);i||Xe(t,s);let r=Ze(t,s.title,e.levar||[]),n=()=>{let m=c("[data-hint]");m.innerHTML=kt(e,!i),m.querySelectorAll("[data-settime]").forEach(v=>v.onclick=()=>{e.time=v.dataset.settime,s.time.value=e.time,n()}),m.querySelectorAll("[data-setwho]").forEach(v=>v.onclick=()=>{e.assignees=[v.dataset.setwho],t.querySelectorAll("[data-who]").forEach(g=>g.classList.toggle("is-on",e.assignees.includes(g.dataset.who))),n()})},u=()=>{t.querySelector('[data-when="duration"]').hidden=!le(e.type);let m=t.querySelector('[data-when="net"]');m&&(m.hidden=h[e.type].kind!=="post"),t.querySelector('[data-when="location"]').hidden=!X(e.type);let v=o.company(e.companyId),g=c("[data-useaddr]");g.hidden=!(v&&v.address&&s.location.value!==v.address);let O=t.querySelector('[data-when="until"]');O&&(O.hidden=l.mode==="none")};t.querySelectorAll("[data-type]").forEach(m=>m.onclick=()=>{let v=e.type;if(e.type=m.dataset.type,t.querySelectorAll("[data-type]").forEach(g=>g.classList.toggle("is-on",g===m)),s.title.placeholder=h[e.type].placeholder,(!i||v!==e.type)&&(e.duration=le(e.type)?h[e.type].dur:null,s.duration.value=String(h[e.type].dur),i||(e.visibleToClient=h[e.type].client,s.visibleToClient.checked=e.visibleToClient)),X(e.type)&&!s.location.value){let g=o.company(e.companyId);g?.address&&(s.location.value=g.address,e.location=g.address)}u(),n()}),t.querySelectorAll("[data-company]").forEach(m=>m.onclick=()=>{e.companyId=m.dataset.company,t.querySelectorAll("[data-company]").forEach(g=>g.classList.toggle("is-on",g===m));let v=o.company(e.companyId);X(e.type)&&v?.address&&!s.location.value&&(s.location.value=v.address,e.location=v.address),u()}),c("[data-newco]").onclick=()=>{we(null,m=>{e.companyId=m.id,f(),a.set(ut(e,!!i,l))})},t.querySelectorAll("[data-who]").forEach(m=>m.onclick=()=>{let v=m.dataset.who;e.assignees=e.assignees.includes(v)?e.assignees.filter(x=>x!==v):[...e.assignees,v],m.classList.toggle("is-on",e.assignees.includes(v)),n();let g=t.querySelector("[data-notifyhelp]"),O=o.team.find(x=>x.id!==o.me);g&&O&&(g.textContent=Se(e,O))});let b=t.querySelector('input[name="notifyPartner"]');b&&(b.onchange=()=>{e.notifyPartner=b.checked;let m=t.querySelector("[data-notifyhelp]"),v=o.team.find(g=>g.id!==o.me);m&&v&&(m.textContent=Se(e,v))}),c("[data-useaddr]").onclick=()=>{let m=o.company(e.companyId);s.location.value=m.address,e.location=m.address,u()},t.querySelectorAll("[data-net]").forEach(m=>m.onclick=()=>{e.platform=m.dataset.net,t.querySelectorAll("[data-net]").forEach(v=>v.classList.toggle("is-on",v===m))});let f=()=>{e.title=at(s.title.value.trim(),e.type),h[e.type].kind==="post"&&!e.platform&&(e.platform="instagram"),h[e.type].kind!=="post"&&(e.platform=null),e.date=s.date.value,e.time=s.time.value||"",e.duration=le(e.type)?Number(s.duration.value):null,e.location=X(e.type)?s.location.value.trim():"",e.description=s.description.value.trim(),e.internalNote=s.internalNote.value.trim(),e.levar=r().map(m=>({...m,ok:!!(i?.levar||[]).find(v=>v.t===m.t)?.ok})),e.reminder=Number(s.reminder.value),e.visibleToClient=s.visibleToClient.checked,s.status&&(e.status=s.status.value),s.repeat&&(l.mode=s.repeat.value),s.until&&(l.until=s.until.value)};s.addEventListener("input",()=>{f(),u()}),s.addEventListener("change",()=>{f(),u(),n()});let $=c("[data-delete]");$&&($.onclick=()=>dt(e.id,null).then(()=>!o.event(e.id)&&a.close())),c("[data-save]").onclick=async()=>{if(f(),!A){if(!e.companyId&&E()){w("Escolha a empresa"),t.querySelector(".cogrid").scrollIntoView({behavior:"smooth",block:"center"});return}if(!e.date)return w("Escolha o dia");if(re()&&o.me&&!e.assignees.length&&(e.assignees=[o.me]),!(!e.assignees.length&&!await H({title:"Ningu\xE9m respons\xE1vel?",text:`Este ${I()} ficar\xE1 sem respons\xE1vel. Deseja salvar assim mesmo?`,ok:"Salvar assim"}))&&!A){A=!0;try{await k()}finally{A=!1}}}};let A=!1,k=async()=>{if(i){if(["date","time","duration","type","assignees","companyId"].some(v=>JSON.stringify(e[v])!==JSON.stringify(i[v]))&&!await Ee(e,!1,a,C))return;await xt(e,i)}else if(l.mode!=="none"){let m=_t(e.date,l),v=m.filter(x=>G({...e,date:x},{isNew:!0}).some(M=>M.level==="block")),g=m;if(v.length){let x=await V({title:`${v.length} de ${m.length} datas j\xE1 t\xEAm compromisso nesse hor\xE1rio`,text:v.slice(0,6).map(M=>Q(M)).join(" \xB7 ")+(v.length>6?" \u2026":""),options:[{label:`Criar s\xF3 nas ${m.length-v.length} datas livres`,value:"free",primary:!0},{label:"Criar em todas mesmo assim",value:"all"}]});if(!x)return;if(x==="free"&&(g=m.filter(M=>!v.includes(M))),!g.length)return w("Nenhuma data livre")}let O=N("s_");await o.upsertMany("events",g.map((x,M)=>({...e,id:M===0?e.id:N("e_"),date:x,seriesId:O})),{activity:{notifyPartner:e.notifyPartner,kind:"series",count:g.length,label:`${h[e.type].label} ${ee.find(x=>x.v===l.mode)?.label.toLowerCase()||""} \xE0s ${F(e.time)}`,sample:{companyId:e.companyId,date:g[0]}}}),a.close(),$e({title:`${g.length} ${I()}s marcados`,sub:`${ee.find(x=>x.v===l.mode)?.label||""}${e.time?" \xB7 "+F(e.time):""}`.replace(/^ · /,""),item:{title:`${g.length} ${I()}s`,date:g[0]}});return}else{if(!await Ee(e,!0,a,C))return;await o.upsert("events",{...e}),a.close(),$e({title:`${ie()} marcado`,sub:`${Q(e.date)}${e.time?" \xB7 "+F(e.time):""}`,item:{title:e.title||h[e.type]?.label,date:e.date}});return}a.close()};try{localStorage.setItem("lembra.ajd.ev","1")}catch{}let y=c("[data-vermais]");y&&(y.onclick=()=>{c("[data-typegrid]").classList.add("is-all"),y.remove()});let J=c("[data-save2]");J&&(J.onclick=()=>c("[data-save]")?.click());let B=c("#f-date"),j=c("[data-datetxt]");B&&j&&B.addEventListener("change",()=>{j.textContent=xe(B.value)});function C(){s.time.value=e.time||"",s.date.value=e.date;{let m=c("[data-datetxt]");m&&(m.textContent=xe(e.date))}t.querySelectorAll("[data-who]").forEach(m=>m.classList.toggle("is-on",e.assignees.includes(m.dataset.who))),u(),n()}u(),n()}function kt(a,e){if(!a.date)return"";let i=G(a,{isNew:e}),l=i.filter($=>$.level==="block"),t=i.filter($=>$.level==="warn"),s=i.filter($=>$.level==="info"),c=se(a,{limit:4}),r=he(a),n=(a.assignees||[]).length===1?a.assignees[0]:null,u=l.length&&n?o.team.find($=>$.id!==n&&r.includes($.id)):null,b=h[a.type],f=$=>`<li class="issue issue--${$.level}">${p($.level==="block"?"alert":$.level==="warn"?"flag":$.code==="partner"?"user":"bulb",15)}<div><strong>${d($.title)}</strong><p>${d($.text)}</p></div></li>`;return`
  <section class="assist">
    <header class="assist__head">${p("sparkle",16)} Assistente</header>
    ${i.length?`<ul class="issues">${[...l,...t,...s].map(f).join("")}</ul>`:a.time?`<p class="assist__ok">${p("check",15)} Hor\xE1rio livre para ${d(ae(a.assignees))}, sem conflitos.</p>`:""}
    ${u?`<button type="button" class="tchip tchip--wide" data-setwho="${u.id}">${te(u.id,18)} Passar para ${d(u.name)} (est\xE1 livre)</button>`:""}
    <div class="assist__sugg">
      <p>${d(b.tip)}</p>
      ${c.length?`<div class="hintbox__times">${c.map($=>`<button type="button" class="tchip${a.time===$.time?" is-on":""}" data-settime="${$.time}">${F($.time)}${$.peak?"<small>pico</small>":"<small>livre</small>"}</button>`).join("")}</div>`:`<p class="muted">Nenhum hor\xE1rio livre nesse dia${(a.assignees||[]).length?" para "+d(ae(a.assignees)):""}. Tente outro dia${o.team.length>1?" ou outra pessoa":""}.</p>`}
    </div>
  </section>`}async function Ee(a,e,i,l){let s=G(a,{isNew:e}).filter(f=>f.level==="block");if(!s.length)return!0;let c=se(a,{limit:2}),r=(a.assignees||[]).length===1?a.assignees[0]:null,n=r&&o.team.find(f=>f.id!==r&&he(a).includes(f.id)),u=[...c.map(f=>({label:`Mudar para ${F(f.time)} (livre)`,value:"time:"+f.time,primary:!0})),...n?[{label:`Passar para ${n.name} (est\xE1 livre)`,value:"who:"+n.id,primary:!c.length}]:[],{label:"Marcar mesmo assim",value:"force"}],b=await V({title:s[0].code==="duplicate"?"Isso j\xE1 est\xE1 na agenda":"J\xE1 tem compromisso nesse hor\xE1rio",bodyHtml:`<ul class="issues issues--dialog">${s.map(f=>`<li class="issue issue--block">${p("alert",15)}<div><strong>${d(f.title)}</strong><p>${d(f.text)}</p></div></li>`).join("")}</ul>`,options:u});return b?b==="force"?!0:(b.startsWith("time:")&&(a.time=b.slice(5)),b.startsWith("who:")&&(a.assignees=[b.slice(4)]),l(),Ee(a,e,i,l)):!1}async function wt(a,e){let i={...a,...e},l=G(i).filter(s=>s.level==="block");return l.length?await V({title:"J\xE1 tem compromisso nesse hor\xE1rio",bodyHtml:`<ul class="issues issues--dialog">${l.map(s=>`<li class="issue issue--block">${p("alert",15)}<div><strong>${d(s.title)}</strong><p>${d(s.text)}</p></div></li>`).join("")}</ul>`,options:[{label:"Mover mesmo assim",value:"force",primary:!0}]})==="force":!0}function _t(a,e){let i=[],l=a,t=e.until&&e.until>=a?e.until:q(a,28);for(;l<=t&&i.length<150;){let s=Y(l).getDay();(e.mode==="daily"||e.mode==="weekdays"&&s>=1&&s<=5||e.mode==="weekly"&&Y(l).getDay()===Y(a).getDay())&&i.push(l),l=q(l,1)}return i}var St=["type","companyId","title","time","duration","assignees","location","description","internalNote","levar","reminder","visibleToClient"];async function xt(a,e){let i=St.filter(l=>JSON.stringify(a[l])!==JSON.stringify(e[l]));if(a.seriesId&&i.length){let l=o.state.events.filter(t=>t.seriesId===a.seriesId&&t.date>e.date);if(l.length){let t=await V({title:`${ie()} repetido`,text:"Aplicar as altera\xE7\xF5es a quais eventos?",options:[{label:"S\xF3 a este",value:"one",primary:!0},{label:`A este e aos pr\xF3ximos (${l.length+1})`,value:"next"}]});if(!t)return;if(t==="next"){let s=Object.fromEntries(i.map(c=>[c,a[c]]));await o.upsertMany("events",[{...a},...l.map(c=>({...c,...s}))],{activity:{kind:"series-edit",count:l.length+1,label:`${h[a.type].label} \xB7 a partir de ${a.date.slice(8)}/${a.date.slice(5,7)}`,sample:{companyId:a.companyId,date:a.date}}}),w("S\xE9rie atualizada");return}}}await o.upsert("events",{...a}),w("Altera\xE7\xF5es salvas")}export{Ht as a,zt as b,we as c,ma as d,ct as e,xe as f,wt as g};
