import{a as et,b as tt}from"./c-KH7D25SW.js";import{g as it}from"./c-WSTG4H2R.js";import{a as lt}from"./c-FQ3DTYVO.js";import{a as B}from"./c-ZIX3YAA5.js";import{a as at,c as ye,z as st}from"./c-QBVD6B7O.js";import{a as ge}from"./c-4CHJJMPE.js";import{a as ot,d as nt}from"./c-LNASHPCD.js";import{C as rt}from"./c-QEGZVDWF.js";import{e as ne,g as le}from"./c-OFLPDWJM.js";import{d as G,e as oe,f as ke}from"./c-6JSRN5MA.js";import{f as Ge}from"./c-QUL5MLJS.js";import{a as se}from"./c-MF45JSTZ.js";import{a as Je,b as Ue,c as We,d as te,h as ae,j as D,k as Qe,m as Ke,n as be,p as $e,q as R,u as H,v as k,w as z,x as J}from"./c-722N4T6F.js";import{d as Xe}from"./c-MYK4JWFM.js";import{b as Ye,c as Ze,d as he}from"./c-IQP4OBXI.js";import{b as p}from"./c-3YR3BBEZ.js";import{a as pe,b as Me,d as Pe,e as Re,g as s}from"./c-DLVTAYIM.js";import{c as Ve}from"./c-CIEJVWQB.js";import{a as Ie}from"./c-GRVRJIUM.js";import{a as h,b as V,c as x,e as He,f as I,h as ue,i as K,j as ze,l as E,n as Be,o as me,p as ve,q as Z,r as Fe,s as fe,t as ee}from"./c-KQWVQMBI.js";import{B as c,D as Q,G as Ne,c as Y,d as j,e as A,f as Ae,g as Te,k as Le,l as je,m as F,r as De,t as Oe,u as U,v as W,w as de,z as P}from"./c-TIOICNZZ.js";var ft={Empresa:"Pura Vida",Local:"Hospital Santa Clara",Turma:"9\xBA ano B",Obra:"Residencial Aurora",Cliente:"Maria Silva",Setor:"Linha de produ\xE7\xE3o 2",Unidade:"3\xBA Batalh\xE3o",Projeto:"Novo site",Plataforma:"iFood",\u00C1rea:"Talh\xE3o 3",Mat\u00E9ria:"Matem\xE1tica"};function zt(){let a=s.companiesSorted(),e=j(),r=Ae(e),i=A(r,6);return`
  <header class="hdr">
    <div class="hdr__row">
      <div class="hdr__titles"><p class="hdr__eyebrow">${a.length} ${a.length===1?E(!1,!0):E(!0,!0)}</p><h1>${E(!0)}</h1></div>
      <div class="hdr__actions"><button class="btn btn--primary btn--sm" data-action="new-company">${p("plus",16)} ${K()}</button></div>
    </div>
  </header>
  <div class="page">
    ${a.length?"":$e(`${ze()} ${E(!1,!0)} ainda`,`Cadastre ${x.entity.hint} com nome, cor e foto. Assim cada compromisso fica organizado no lugar certo.`,`<button class="btn btn--primary" data-action="new-company">${p("plus",18)} Cadastrar ${E(!1,!0)}</button>`)}
    <div class="colist">
      ${a.map(t=>{let l=s.eventsBetween(r,i,{companyId:t.id}),o=s.state.events.filter(d=>d.companyId===t.id&&d.date>=e&&d.status!=="feito").sort((d,n)=>(d.date+d.time).localeCompare(n.date+n.time))[0];return`<button class="cocard" style="--cc:${t.color};--cc-soft:${Q(t.color,.1)}" data-action="open-company" data-id="${t.id}">
          <div class="cocard__top">
            ${D(t,48)}
            <div class="cocard__name"><strong>${c(t.name)}</strong><small>${o?`<b>${c(U(o.date))}${o.time?" "+o.time:""}</b> \xB7 ${c(o.title||h[o.type].label)}`:"Nada agendado"}</small></div>${l.length?`<em class="cocard__n" title="nesta semana">${l.length}</em>`:""}
            ${p("right",18,"muted")}
          </div>
        </button>`}).join("")}
    </div>
  </div>`}function Bt(a){let e=R({className:"sheet--tall",html:ct(a),onMount:r=>bt(r,a)});e.refresh=()=>s.company(a)?e.set(ct(a)):e.close()}function ct(a){let e=s.company(a);if(!e)return"";let r=j(),i=Te(r),t=s.eventsBetween(`${i}-01`,`${i}-31`,{companyId:a}),l=s.eventsBetween(r,A(r,30),{companyId:a}),o=s.eventsBetween(A(r,-14),A(r,-1),{companyId:a}).reverse(),d=f=>t.filter($=>f.includes($.type)).length,n=t.filter(f=>f.status==="feito").length,m="",v=l.map(f=>{let $=f.date!==m?`<h4 class="dayhead">${c(W(f.date))}</h4>`:"";return m=f.date,$+be(f)}).join("");return`
  ${H("",{left:s.canEdit("companies",e)?`<button class="btn-text btn-text--danger" data-act="delete">${p("trash",16)} Excluir</button>`:"",right:s.canEdit("companies",e)?'<button class="btn-text" data-act="edit">Editar</button>':""})}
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
      <h2 class="block__title">${c(Oe(i))}</h2>
      <div class="mstats mstats--5">
        <div><b>${d(["feed","carrossel"])}</b><span>feed</span></div>
        <div><b>${d(["reels"])}</b><span>reels</span></div>
        <div><b>${d(["story"])}</b><span>stories</span></div>
        <div><b>${d(["captacao"])}</b><span>capta\xE7\xF5es</span></div>
        <div><b>${t.length?Math.round(n/t.length*100):0}%</b><span>feito</span></div>
      </div>
    </section>

    ${e.pagamento?.valor?`<button class="cpaycard" data-act="fin">${p("cash",18)}<span><b>Voc\xEA recebe ${c(at(e.pagamento.valor))}</b><small>${c(ye[e.pagamento.freq]||"Todo m\xEAs")}${e.pagamento.freq==="avulso"?"":` \xB7 dia ${e.pagamento.dia}${e.pagamento.freq==="quinzenal"?` e ${e.pagamento.dia2}`:""}`} \xB7 s\xF3 voc\xEA v\xEA</small></span>${p("right",16)}</button>`:""}
    ${e.address||e.contact||e.notes?`<ul class="rows">
      ${e.address?`<li><span class="rows__k">${p("pin",16)} Endere\xE7o</span><a class="rows__v link" href="https://maps.apple.com/?q=${encodeURIComponent(e.address)}" target="_blank" rel="noopener">${c(e.address)}</a></li>`:""}
      ${e.contact?`<li><span class="rows__k">${p("user",16)} Contato</span><span class="rows__v">${c(e.contact)}</span></li>`:""}
      ${e.notes?`<li><span class="rows__k">${p("note",16)} Observa\xE7\xF5es</span><span class="rows__v">${c(e.notes)}</span></li>`:""}
    </ul>`:""}

    <section class="block">
      <h2 class="block__title">Pr\xF3ximos 30 dias</h2>
      ${v||$e("Nada agendado","Toque em + para marcar o primeiro compromisso aqui.")}
    </section>

    ${o.length?`<section class="block">
      <h2 class="block__title">\xDAltimas 2 semanas</h2>
      ${o.map(f=>be(f,{showDate:!0,compact:!0})).join("")}
    </section>`:""}
    ${s.canEdit("companies",e)?`<button type="button" class="btn btn--danger-soft btn--block" data-act="delete2">${p("trash",18)} Excluir ${E(!1,!0)}</button>`:""}
  </div>`}function bt(a,e){let r=a.el;(r.querySelector('[data-act="edit"]')||{}).onclick=()=>_e(e),r.querySelector('[data-act="new"]').onclick=async()=>{let{openEventEditor:t}=await import("./c-6CEVBYPB.js");t({companyId:e})};let i=(t,l)=>{let o=r.querySelector(`[data-act="${t}"]`);o&&(o.onclick=l)};i("share",()=>Se(e)),i("clientview",()=>$t(e)),i("delete",()=>we(e,{onDone:()=>a.close()})),i("fin",()=>st()),i("delete2",()=>we(e,{onDone:()=>a.close()}))}async function we(a,{onDone:e}={}){let r=s.company(a);if(!r)return!1;let i=s.state.events.filter(d=>d.companyId===a);if(!await z({title:`Excluir ${r.name}?`,text:i.length?`${i.length===1?"O compromisso daqui vai":`Os ${i.length} compromissos daqui v\xE3o`} junto para a lixeira por 24 horas. O link do cliente deixa de funcionar.`:"Vai para a lixeira por 24 horas. O link do cliente deixa de funcionar.",html:i.length?le([...i].sort((d,n)=>d.date<n.date?-1:1)):"",ok:"Excluir",danger:!0}))return!1;let l=s.company(a);if(!l)return!1;if(!s.canEdit("companies",l))return s._denied("companies",l),!1;let o=Ve();return i.length&&await s.removeMany("events",i.map(d=>d.id),{via:"empresa",lote:o}),await s.remove("companies",a,{via:"empresa",lote:o}),e&&e(),ne(o,`${r.name} exclu\xEDda${i.length?` com ${i.length} ${i.length===1?"compromisso":"compromissos"}`:""}`),!0}function _e(a=null,e=null){let r=a?s.company(a):null,i=s.state.companies.map(d=>d.color),t=r?{...r}:{id:P("c_"),name:"",color:Z.find(d=>!i.includes(d))||Z[0],logo:null,instagram:"",address:"",contact:"",notes:"",shareToken:null},l=()=>`
    ${H(r?`Editar ${E(!1,!0)}`:`${K()} ${E(!1,!0)}`,{left:'<button class="btn-text" data-close>Cancelar</button>',right:'<button class="btn btn--primary btn--sm" data-save>Salvar</button>'})}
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
      <div class="fgroup"${I()?"":" hidden"}>
        <label class="flabel" for="c-ig">Instagram</label>
        <div class="input-prefix"><span>@</span><input id="c-ig" class="input" name="instagram" value="${c(t.instagram||"")}" placeholder="usuario" autocomplete="off" autocapitalize="none"></div>
      </div>
      <div class="fgroup"${s.team.length>1?"":" hidden"}>
        <label class="flabel">Notifica\xE7\xF5es daqui v\xE3o para</label>
        <div class="seg seg--notify">${[["",s.team.length===2?"Os dois":"Todos"],...s.team.map(d=>[d.id,d.name])].map(([d,n])=>`<button type="button" class="seg__btn${(t.notifyOnly||"")===d?" is-on":""}" data-only="${d}">${c(n)}</button>`).join("")}</div>
        <p class="fhelp">${I()?"Avisos, lembretes, \u201CJ\xE1 postou?\u201D, cobran\xE7as de atraso e dicas desta empresa":`Avisos, lembretes e cobran\xE7as de atraso ${ue()?"desta":"deste"} ${c(E(!1,!0))}`} chegam s\xF3 para quem estiver marcado.</p>
      </div>
      <div class="fgroup cpay">
        <label class="flabel">${p("cash",14)} Quanto ${ue()?"essa":"esse"} ${c(x.entity.one||"cliente")} me paga <small>(s\xF3 voc\xEA v\xEA)</small></label>
        <div class="row2"><input class="input" name="payValor" inputmode="decimal" placeholder="R$ 0,00" value="${t.pagamento?.valor?c(String(t.pagamento.valor).replace(".",",")):""}">
          <select class="input" name="payFreq">${Object.entries(ye).map(([d,n])=>`<option value="${d}"${(t.pagamento?.freq||"mensal")===d?" selected":""}>${n}</option>`).join("")}</select></div>
        <div class="row2 cpay__dias"><div><label class="flabel">Dia do pagamento</label><input class="input" name="payDia" type="number" min="1" max="31" placeholder="Ex.: 15" value="${c(String(t.pagamento?.dia||""))}"></div>
          <div><label class="flabel">2\xBA dia (quinzenal) / data (freela)</label><input class="input" name="payDia2" placeholder="Ex.: 30 ou 20/12" value="${c(t.pagamento?.freq==="avulso"&&t.pagamento?.data?t.pagamento.data.split("-").reverse().slice(0,2).join("/"):String(t.pagamento?.dia2||""))}"></div></div>
        <p class="fhelp">Entra sozinho no Financeiro e o Lembra avisa no dia. O cliente n\xE3o v\xEA nada disso.</p>
      </div>
      <div class="fgroup"${I()?"":" hidden"}>
        <label class="flabel" for="c-niche">O que a empresa faz (para as dicas)</label>
        <input id="c-niche" class="input" name="niche" value="${c(t.niche||ot(t))}" placeholder="Ex.: hamburgueria artesanal, loja de roupas femininas" autocomplete="off" maxlength="160">
      </div>
      <div class="fgroup">
        <label class="flabel" for="c-addr">Endere\xE7o</label>
        <input id="c-addr" class="input" name="address" value="${c(t.address||"")}" placeholder="Rua, n\xFAmero \u2013 bairro" autocomplete="off">
      </div>
      <div class="fgroup">
        <label class="flabel" for="c-contact">Contato</label>
        <input id="c-contact" class="input" name="contact" value="${c(t.contact||"")}" placeholder="${I()?"Nome e WhatsApp do respons\xE1vel":"Telefone, respons\xE1vel, hor\xE1rio\u2026"}" autocomplete="off">
      </div>
      <div class="fgroup">
        <label class="flabel" for="c-notes">${I()?"Observa\xE7\xF5es internas":"Observa\xE7\xF5es"}</label>
        <textarea id="c-notes" class="input" name="notes" rows="3" placeholder="${I()?"Tom de voz, o que evitar, prefer\xEAncias\u2026":"Tudo o que voc\xEA precisa lembrar sobre esse lugar\u2026"}">${c(t.notes||"")}</textarea>
      </div>
      ${r?`<button type="button" class="btn btn--danger-soft btn--block" data-delete>${p("trash",18)} Excluir ${E(!1,!0)}</button>`:""}
      <div class="form__spacer"></div>
    </form>`,o=d=>{let n=d.el,m=n.querySelector("form"),v=()=>{t.name=m.name.value.trim(),t.instagram=m.instagram.value.trim().replace(/^@/,""),t.niche=m.niche.value.trim(),t.notifyOnly=n.querySelector("[data-only].is-on")?.dataset.only||null,t.address=m.address.value.trim(),t.contact=m.contact.value.trim(),t.notes=m.notes.value.trim();let w=Ge(m.payValor.value),y=m.payFreq.value,T=Math.min(31,Math.max(1,parseInt(m.payDia.value,10)||0))||null,_=m.payDia2.value.trim();if(w>0){let C={...t.pagamento||{},valor:w,freq:y,dia:T||5};if(y==="quinzenal"&&(C.dia2=Math.min(31,parseInt(_,10)||30)),y==="avulso"){let L=/^(\d{1,2})\/(\d{1,2})(?:\/(\d{2,4}))?$/.exec(_),u=j();C.data=L?`${L[3]?L[3].length===2?"20"+L[3]:L[3]:u.slice(0,4)}-${L[2].padStart(2,"0")}-${L[1].padStart(2,"0")}`:`${u.slice(0,8)}${String(T||Number(u.slice(8))).padStart(2,"0")}`}C.desde||(C.desde=j().slice(0,8)+"01"),t.pagamento=C}else delete t.pagamento},f=()=>n.querySelector("[data-preview]").innerHTML=D({...t,name:m.name.value||"?"},88,24);m.name.addEventListener("input",f),n.querySelectorAll("[data-only]").forEach(w=>w.onclick=()=>n.querySelectorAll("[data-only]").forEach(y=>y.classList.toggle("is-on",y===w))),n.querySelectorAll("[data-color]").forEach(w=>w.onclick=()=>{t.color=w.dataset.color,n.querySelectorAll("[data-color]").forEach(y=>y.classList.toggle("is-on",y===w)),f()}),n.querySelector("[data-customcolor]").oninput=w=>{t.color=w.target.value,n.querySelectorAll("[data-color]").forEach(y=>y.classList.remove("is-on")),f()},n.querySelector("[data-file]").onchange=async w=>{let y=w.target.files[0];if(y)try{v(),t.logo=await Ne(y,160),d.set(l())}catch{k("N\xE3o foi poss\xEDvel ler essa imagem")}};let $=n.querySelector("[data-rmlogo]");$&&($.onclick=()=>{v(),t.logo=null,d.set(l())});let S=n.querySelector("[data-delete]");S&&(S.onclick=()=>we(t.id,{onDone:()=>d.close()})),n.querySelector("[data-save]").onclick=async()=>{if(v(),!t.name)return m.name.focus(),k("Digite o nome");await s.upsert("companies",{...t}),d.close(),k(r?"Atualizado":"Cadastrado"),e&&e(s.company(t.id))}};R({className:"sheet--tall",html:l(),onMount:o})}async function Se(a){let e=s.company(a),r=s.mode==="cloud",i="";r?(await s.ensureShareToken(e),await s.publishCompany(a),i=Pe(s.company(a).shareToken)):i=Re(await Me(pe(e,s.state.events,{maxFuture:90})));let t=`
    ${H("Link do cliente")}
    <div class="share">
      <div class="share__co">${D(e,56)}<div><strong>${c(e.name)}</strong><small>v\xEA somente o pr\xF3prio cronograma</small></div></div>
      <ul class="checks">
        <li>${p("check",16)} Somente os eventos da ${c(e.name)}</li>
        <li>${p("check",16)} Sem notas internas e sem outras empresas</li>
        <li>${p("check",16)} Somente leitura: o cliente n\xE3o consegue alterar nada</li>
        <li>${p(r?"check":"alert",16)} ${r?"Sempre atualizado: tudo que voc\xEAs mudarem aparece para o cliente":"Foto do cronograma atual (pr\xF3ximos 90 dias). Quando mudar algo, envie o link de novo"}</li>
      </ul>
      <div class="share__link"><input readonly value="${c(i)}" data-link></div>
      <div class="share__btns">
        <button class="btn btn--primary btn--block" data-sharebtn>${p("share",18)} Enviar para o cliente</button>
        <button class="btn btn--soft btn--block" data-copy>${p("copy",18)} Copiar link</button>
        <a class="btn btn--ghost btn--block" href="${c(i)}" target="_blank" rel="noopener">${p("eye",18)} Ver como o cliente v\xEA</a>
      </div>
      ${r?'<button class="btn-text btn-text--sm btn-text--danger" data-revoke>Gerar novo link (o antigo para de funcionar)</button>':'<p class="fhelp">Dica: ative a sincroniza\xE7\xE3o na nuvem (Ajustes) para o link ficar sempre atualizado automaticamente.</p>'}
    </div>`;R({html:t,onMount:l=>{let o=l.el;o.querySelector("[data-copy]").onclick=async()=>{try{await navigator.clipboard.writeText(i),k("Link copiado")}catch{o.querySelector("[data-link]").select(),k("Selecione e copie o link")}},o.querySelector("[data-sharebtn]").onclick=async()=>{let n=`Ol\xE1! Este \xE9 o cronograma de conte\xFAdo da ${e.name}. Por aqui voc\xEAs acompanham tudo o que est\xE1 planejado: posts, stories, reels e capta\xE7\xF5es.`;if(navigator.share)try{await navigator.share({title:`Cronograma \xB7 ${e.name}`,text:n,url:i})}catch{}else await navigator.clipboard?.writeText(`${n}
${i}`),k("Mensagem copiada")};let d=o.querySelector("[data-revoke]");d&&(d.onclick=async()=>{await z({title:"Gerar um novo link?",text:"Quem tiver o link antigo n\xE3o conseguir\xE1 mais ver o cronograma.",ok:"Gerar novo link",danger:!0})&&(await s.regenerateShareToken(s.company(a)),l.close(),Se(a))})}})}async function $t(a){let e=s.company(a);if(!e)return;let{showClient:r}=await import("./c-UNXNR7QO.js"),{sanitizePayload:i}=await import("./c-F5D3ATUD.js"),t=i(pe(e,s.state.events)),l=document.createElement("div");l.className="client-preview",l.innerHTML=`<div class="client-preview__bar"><button class="btn btn--soft btn--sm" data-closepv>${p("left",16)} Voltar</button><span>Assim o cliente v\xEA</span><button class="btn btn--primary btn--sm" data-sendpv>${p("share",16)} Enviar</button></div><div class="client-preview__body"></div>`,document.body.appendChild(l),document.body.classList.add("has-sheet"),r(l.querySelector(".client-preview__body"),t,{canGoBack:!1,preview:!0});let o=()=>{l.remove(),document.body.classList.toggle("has-sheet",!!document.querySelector(".sheet-wrap"))};l.querySelector("[data-closepv]").onclick=o,l.querySelector("[data-sendpv]").onclick=()=>{o(),Se(a)}}function fa(a){let e=R({html:dt(a),className:"sheet--tall",onMount:r=>ht(r,a)});e.refresh=()=>{if(!s.event(a))return e.close();e.set(dt(a))}}function dt(a){let e=s.event(a);if(!e)return"";let r=s.company(e.companyId),i=r?.color||"#666",t=fe.find(n=>n.v===(e.reminder??30)),l=e.seriesId?s.state.events.filter(n=>n.seriesId===e.seriesId).length:0,o=s.canEdit("events",e),d=s.member(s.ownerOf("events",e))?.name||"o parceiro";return`
  ${H("",{right:o?'<button class="btn-text" data-act="edit">Editar</button>':""})}
  <div class="detail">
    <div class="detail__hero" style="--cc:${i};--cc-soft:${Q(i,.12)}">
      <div class="detail__co">${D(r,40)}<div><strong>${c(r?.name||"Sem "+E(!1,!0))}</strong>${r?.instagram?`<small>@${c(r.instagram)}</small>`:""}</div>${Qe(e.type,{solid:!0})}</div>
      <h2><span class="pfrow">${We(e,24)}</span>${c(e.title||h[e.type].label)}</h2>
      <p class="detail__when">${p("calendar",15)} ${c(U(e.date))}, ${c(De(e.date).split(", ")[1])} \xB7 ${p("clock",15)} ${c(Ke(e))}</p>
    </div>

    ${o?"":`<p class="detail__lock">${p("eye",14)} Cadastrado por ${c(d)} \u2014 ${s.canComplete(e)?"voc\xEA \xE9 respons\xE1vel: pode marcar o andamento, mas n\xE3o editar.":"voc\xEA s\xF3 pode ver. Use \u201CDuplicar\u201D para criar uma c\xF3pia sua."}</p>`}
    <div class="seg seg--status"${o||s.canComplete(e)?"":" hidden"}>
      ${ve.map(n=>`<button class="seg__btn${e.status===n?" is-on":""} st-${n}" data-status="${n}">${n==="feito"?p("check",14):""}${me[n].label}</button>`).join("")}
    </div>
    ${s.team.length>1&&s.mode==="cloud"&&e.status!=="feito"&&e.status!=="cancelado"?(e.assignees||[]).filter(n=>n&&n!==s.me&&s.member(n)).map(n=>`<button class="btn btn--soft btn--sm toquebtn" data-toque="${c(n)}">\u{1F44B} Lembrar ${c((s.member(n).name||"").split(" ")[0])}</button>`).join(""):""}

    ${e.status==="feito"&&(e.assignees||[]).concat(e.createdBy).includes(s.me)&&s.mode==="cloud"?`<button class="storybtn" data-act="story"><span class="storybtn__ic">${p("camera",20)}</span>${(()=>{let n=rt("w",`e:${e.id}`);return n.ja?"<span><b>Postar outro story</b><small>O b\xF4nus dessa voc\xEA j\xE1 ganhou \u2714\uFE0F \xB7 some em 24 h</small></span></button>":`<span><b>Postar story do que voc\xEA fez</b><small>${n.got?`+${n.total} XP agora`:"Foto tirada agora"}${n.badges[0]?` \xB7 desbloqueia \u201C${c(n.badges[0].name())}\u201D`:n.lv1>n.lv0?` \xB7 sobe pro n\xEDvel ${n.lv1}`:" \xB7 XP em dobro"} \xB7 some em 24 h</small></span><i class="storybtn__x2">2\xD7</i></button>`})()}`:""}
    <ul class="rows">
      ${ce()?"":`<li><span class="rows__k">${p("users",16)} Respons\xE1vel</span><span class="rows__v">${(e.assignees||[]).map(n=>te(n,22)).join("")} ${c(ae(e.assignees))}</span></li>`}
      ${e.location?`<li><span class="rows__k">${p("pin",16)} Local</span><a class="rows__v link" href="https://maps.apple.com/?q=${encodeURIComponent(e.location)}" target="_blank" rel="noopener">${c(e.location)}</a></li>`:""}
      ${h[e.type].kind!=="post"||e.duration?`<li><span class="rows__k">${p("clock",16)} Dura\xE7\xE3o</span><span class="rows__v">${c(de(Be(e)))}</span></li>`:""}
      <li><span class="rows__k">${p("bell",16)} Lembrete</span><span class="rows__v">${c(t?.label||"\u2014")}</span></li>
      ${l?`<li><span class="rows__k">${p("repeat",16)} Repeti\xE7\xE3o</span><span class="rows__v">${l} eventos na s\xE9rie</span></li>`:""}
      ${x.clientLike?`<li><span class="rows__k">${p(e.visibleToClient===!1?"eyeoff":"eye",16)} Cliente</span><span class="rows__v">${e.visibleToClient===!1?"N\xE3o aparece para o cliente":"Aparece no link do cliente"}</span></li>`:""}
    </ul>

    ${e.description?`<div class="textbox"><h4>${c(x.form.desc[0])}</h4><p>${c(e.description)}</p></div>`:""}
    ${e.levar?.length?`<div data-llista>${he(e.levar)}</div>`:""}
    ${e.internalNote?`<div class="textbox textbox--note"><h4>${p("eyeoff",13)} ${c(x.form.note[0])} (${ut()})</h4><p>${c(e.internalNote)}</p></div>`:""}

    <div class="actions">
      <button data-act="ics">${p("bell",20)}<span>Lembrete no iPhone</span></button>
      ${o?`<button data-act="tomorrow">${p("right",20)}<span>Passar p/ amanh\xE3</span></button>`:""}
      <button data-act="dup">${p("copy",20)}<span>Duplicar</span></button>
      ${o?`<button data-act="del" class="is-danger">${p("trash",20)}<span>Excluir</span></button>`:""}
    </div>
    <p class="detail__meta">Criado por ${c(s.member(e.createdBy)?.name||"\u2014")}${e.updatedAt?" \xB7 atualizado "+new Date(e.updatedAt).toLocaleString("pt-BR",{day:"2-digit",month:"2-digit",hour:"2-digit",minute:"2-digit"}):""}</p>
  </div>`}function ht(a,e){let r=s.event(e);if(r?.atendimento&&s.canEdit("events",r)){let o=document.createElement("button");o.type="button",o.className="btn",o.textContent="WhatsApp e resposta do cliente",o.onclick=()=>se({evento:s.event(e)}),a.el.append(o)}let i=a.el,t=i.querySelector("[data-llista]");t&&(t.onclick=async o=>{let d=o.target.closest("[data-li]");if(!d)return;let n=s.event(e),m=(n.levar||[]).map((v,f)=>f===+d.dataset.li?{...v,ok:!v.ok}:v);t.innerHTML=he(m),await s.upsert("events",{...n,levar:m}),m.every(v=>v.ok)&&k("Tudo na bolsa! \u{1F392}")}),i.querySelectorAll("[data-status]").forEach(o=>o.onclick=async()=>{let d=s.event(e),n=o.getBoundingClientRect();if(await s.upsert("events",{...d,status:o.dataset.status}),o.dataset.status==="feito"&&d.status!=="feito"&&s.event(e)?.status==="feito"){let m=d.date===j()?s.eventsOn(d.date,{person:s.me}).filter(v=>v.status!=="feito").length:null;k(Xe({el:n,left:m}))}});let l=(o,d)=>{let n=i.querySelector(`[data-act="${o}"]`);n&&(n.onclick=d)};i.querySelectorAll("[data-toque]").forEach(o=>o.onclick=async()=>{o.disabled=!0;let{lembrarParceiro:d}=await import("./c-G5EN6ADY.js"),n=await d(s.event(e),o.dataset.toque);k(n.ok?`Pronto: ${s.member(o.dataset.toque)?.name?.split(" ")[0]||"a pessoa"} recebeu o lembrete \u{1F44B}`:n.erro),n.ok||(o.disabled=!1)}),l("edit",()=>xe({id:e})),l("story",()=>{let o=s.event(e);it({title:o.title||h[o.type]?.label||"",ref:`e:${e}`,kind:"w"})}),l("dup",async()=>{let d={...s.event(e),id:P("e_"),status:"pendente",seriesId:null,createdAt:null,createdBy:null};await s.upsert("events",d),a.close(),k(`${re()} duplicado`),xe({id:d.id})}),l("tomorrow",async()=>{let o=s.event(e);await _t(o,{date:A(o.date,1)})&&(await s.upsert("events",{...o,date:A(o.date,1)}),k("Movido para "+U(A(o.date,1)).toLowerCase(),{action:"Desfazer",onAction:()=>s.upsert("events",{...s.event(e),date:o.date})}))}),l("ics",()=>{let o=s.event(e);nt([o],`${h[o.type].label}-${o.date}.ics`,Ie.appName)}),l("del",()=>pt(e,a))}async function pt(a,e){let r=s.event(a),i=[a];if(r.seriesId){let n=s.state.events.filter(m=>m.seriesId===r.seriesId&&m.date>=r.date).map(m=>m.id);if(n.length>1){let m=await J({title:`Excluir ${O()} repetido`,bodyHtml:le(s.state.events.filter(v=>v.seriesId===r.seriesId&&v.date>=r.date).sort((v,f)=>v.date<f.date?-1:1)),options:[{label:"S\xF3 este",value:"one",danger:!0},{label:`Este e os pr\xF3ximos (${n.length})`,value:"next",danger:!0}]});if(!m)return;m==="next"&&(i=n)}else if(!await z({title:`Excluir este ${O()}?`,ok:"Excluir",danger:!0}))return}else if(!await z({title:`Excluir este ${O()}?`,text:s.team.length>1?"Ele some da agenda de todos.":"Ele some da sua agenda.",ok:"Excluir",danger:!0}))return;let t=i.map(n=>s.event(n)).filter(Boolean),l=window.__motion,o=l&&l.guardar([...document.querySelectorAll("#view .ecard")].find(n=>n.dataset.id===a)),d=await s.removeMany("events",i,{via:t.length>1?"lote":"manual"});l&&!s.event(a)&&l.excluido(o),e&&e.close(),ne(d,i.length>1?`${i.length} ${O()}s exclu\xEDdos`:`${re()} exclu\xEDdo`)}function xe({id:a=null,date:e=null,companyId:r=null,type:i=null,time:t=null,assignees:l=null,title:o="",duration:d=null,atendimento:n="",salvarDireto:m=!1}={}){let v=a?s.event(a):null;if(v&&!s.canEdit("events",v)){s._denied("events",v);return}let f=s.companiesSorted(),$=i||(V.includes("feed")?"feed":V[0]),S=v?JSON.parse(JSON.stringify(v)):{id:P("e_"),type:$,companyId:r||B.monthCompany||(f.length===1?f[0].id:null),title:o||"",date:e||(B.tab==="mes"?B.monthSel:B.date)||j(),time:t||h[$].best[0]||"12:00",duration:d||(["shoot","meeting","work","other"].includes(h[$].kind)?h[$].dur:null),...n?{atendimento:n}:{},assignees:l||(B.person!=="all"?[B.person]:s.me?[s.me]:[]),location:"",description:"",internalNote:"",reminder:30,visibleToClient:h[$].client,status:"pendente"};if(!v&&!t&&!I()){let _=oe(S,{limit:6}).map(C=>C.time).sort();if(_.length)S.time=_[0];else if(S.date===j()){let C=Math.ceil((je()+30)/30)*30;C<1440&&(S.time=Le(C))}}let w=v?JSON.parse(JSON.stringify(v)):null,y={mode:"none",until:A(S.date,28)},T=R({className:"sheet--tall",html:mt(S,!!v,y),onMount:_=>kt(_,S,w,y)});if(m&&n&&!v&&T.panel.querySelector("[data-save]")?.click(),!v&&!n){let _=document.createElement("button");_.type="button",_.className="btn",_.textContent="Agendar pelo WhatsApp",_.onclick=()=>{T.close(),se({revisar:xe})},T.el.querySelector("form")?.prepend(_)}return T}function Ee(a,e){let r=(a.assignees||[]).includes(e.id);return a.notifyPartner===!1?r?`Sem aviso agora. Como ${e.name} \xE9 respons\xE1vel, ele ainda recebe os lembretes do hor\xE1rio.`:`${e.name} n\xE3o recebe aviso nem lembretes deste evento. Fica s\xF3 na agenda.`:`${e.name} recebe o aviso de que voc\xEA marcou e os lembretes do hor\xE1rio.`}var O=()=>I()?"evento":"compromisso",re=()=>I()?"Evento":"Compromisso",ce=()=>s.team.length<2,ut=()=>ce()?"s\xF3 voc\xEA v\xEA":`s\xF3 ${s.team.length>2?"a equipe":"voc\xEAs"} veem`,ie=a=>["shoot","meeting","work","other"].includes(h[a].kind),X=a=>["shoot","meeting"].includes(h[a].kind);function mt(a,e,r){let i=s.companiesSorted();return`
  ${H(e?`Editar ${O()}`:`Novo ${O()}`,{left:'<button class="btn-text" data-close>Cancelar</button>',right:'<button type="button" hidden data-save>Salvar</button>'})}
  <form class="form form--fm" data-editor onsubmit="return false">
    ${e||(()=>{try{return localStorage.getItem("lembra.ajd.ev")==="1"}catch{return!1}})()?"":et()}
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
        ${V.map((t,l)=>`<button type="button" class="typebtn tbadge--${t}${a.type===t?" is-on":""}"${He(t)} data-type="${t}">${p(h[t].icon,20)}<span>${h[t].label}</span></button>`).join("")}
      </div>
    </div>

    <div class="fgroup">
      <label class="flabel">${E()}${I()?"":' <em class="tag">opcional</em>'}</label>
      <div class="cogrid">
        ${i.map(t=>`<button type="button" class="cobtn${a.companyId===t.id?" is-on":""}" style="--cc:${t.color}" data-company="${t.id}">${D(t,26,7)}<span>${c(t.name)}</span></button>`).join("")}
        <button type="button" class="cobtn cobtn--add" data-newco>${p("plus",18)}<span>${K()} ${E(!1,!0)}</span></button>
      </div>
    </div>

    ${V.some(t=>h[t].kind==="post")||h[a.type].kind==="post"?`<div class="fgroup" data-when="net" ${h[a.type].kind==="post"?"":"hidden"}>
      <label class="flabel">Onde vai postar?</label>
      <div class="netgrid">${Je.map(t=>{let l=Ue(t);return l?`<button type="button" class="netbtn${(a.platform||"instagram")===t?" is-on":""}" data-net="${t}"><span class="pf" style="width:22px;height:22px">${l.svg}</span><span>${c(l.name.replace(" (Twitter)",""))}</span></button>`:""}).join("")}</div>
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
        ${s.team.map(t=>`<button type="button" class="whobtn${(a.assignees||[]).includes(t.id)?" is-on":""}" style="--mc:${t.color}" data-who="${t.id}">${te(t.id,30)}<span>${c(t.name)}</span><i class="whobtn__check">${p("check",14)}</i></button>`).join("")}
      </div>
      <p class="fhelp">${s.team.length>2?"Marque todos que v\xE3o juntos.":"Marque os dois se forem juntos."}</p>
      ${s.team.filter(t=>t.id!==s.me).map(t=>`<label class="list__row notifyrow"><span><b>${p("bell",15)} Avisar ${t.name==="Matheus"||t.name==="Henrique"?"o ":""}${c(t.name)}</b><small data-notifyhelp>${Ee(a,t)}</small></span><input type="checkbox" class="switch" name="notifyPartner" ${a.notifyPartner!==!1?"checked":""}></label>`).join("")}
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
        <select name="repeat">${ee.map(t=>`<option value="${t.v}"${r.mode===t.v?" selected":""}>${t.label}</option>`).join("")}</select>
      </label>
      <label class="list__row" data-when="until" hidden><span>${p("calendar",18)} At\xE9</span>
        <input type="date" name="until" value="${r.until}">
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
  </form>`}var gt=["Dom","Seg","Ter","Qua","Qui","Sex","S\xE1b"],yt=["jan","fev","mar","abr","mai","jun","jul","ago","set","out","nov","dez"];function qe(a){if(!a)return"Escolher";let e=new Date(`${a}T12:00`);return`${gt[e.getDay()]}, ${e.getDate()} ${yt[e.getMonth()]}`}function kt(a,e,r,i){let t=a.el,l=t.querySelector("[data-editor]"),o=u=>t.querySelector(u);r||tt(t,l);let d=Ze(t,l.title,e.levar||[]),n=()=>{let u=o("[data-hint]");u.innerHTML=wt(e,!r),u.querySelectorAll("[data-settime]").forEach(b=>b.onclick=()=>{e.time=b.dataset.settime,l.time.value=e.time,n()}),u.querySelectorAll("[data-setwho]").forEach(b=>b.onclick=()=>{e.assignees=[b.dataset.setwho],t.querySelectorAll("[data-who]").forEach(g=>g.classList.toggle("is-on",e.assignees.includes(g.dataset.who))),n()})},m=()=>{t.querySelector('[data-when="duration"]').hidden=!ie(e.type);let u=t.querySelector('[data-when="net"]');u&&(u.hidden=h[e.type].kind!=="post"),t.querySelector('[data-when="location"]').hidden=!X(e.type);let b=s.company(e.companyId),g=o("[data-useaddr]");g.hidden=!(b&&b.address&&l.location.value!==b.address);let N=t.querySelector('[data-when="until"]');N&&(N.hidden=i.mode==="none")};t.querySelectorAll("[data-type]").forEach(u=>u.onclick=()=>{let b=e.type;if(e.type=u.dataset.type,t.querySelectorAll("[data-type]").forEach(g=>g.classList.toggle("is-on",g===u)),l.title.placeholder=h[e.type].placeholder,(!r||b!==e.type)&&(e.duration=ie(e.type)?h[e.type].dur:null,l.duration.value=String(h[e.type].dur),r||(e.visibleToClient=h[e.type].client,l.visibleToClient.checked=e.visibleToClient)),X(e.type)&&!l.location.value){let g=s.company(e.companyId);g?.address&&(l.location.value=g.address,e.location=g.address)}m(),n()}),t.querySelectorAll("[data-company]").forEach(u=>u.onclick=()=>{e.companyId=u.dataset.company,t.querySelectorAll("[data-company]").forEach(g=>g.classList.toggle("is-on",g===u));let b=s.company(e.companyId);X(e.type)&&b?.address&&!l.location.value&&(l.location.value=b.address,e.location=b.address),m()}),o("[data-newco]").onclick=()=>{_e(null,u=>{e.companyId=u.id,f(),a.set(mt(e,!!r,i))})},t.querySelectorAll("[data-who]").forEach(u=>u.onclick=()=>{let b=u.dataset.who;e.assignees=e.assignees.includes(b)?e.assignees.filter(q=>q!==b):[...e.assignees,b],u.classList.toggle("is-on",e.assignees.includes(b)),n();let g=t.querySelector("[data-notifyhelp]"),N=s.team.find(q=>q.id!==s.me);g&&N&&(g.textContent=Ee(e,N))});let v=t.querySelector('input[name="notifyPartner"]');v&&(v.onchange=()=>{e.notifyPartner=v.checked;let u=t.querySelector("[data-notifyhelp]"),b=s.team.find(g=>g.id!==s.me);u&&b&&(u.textContent=Ee(e,b))}),o("[data-useaddr]").onclick=()=>{let u=s.company(e.companyId);l.location.value=u.address,e.location=u.address,m()},t.querySelectorAll("[data-net]").forEach(u=>u.onclick=()=>{e.platform=u.dataset.net,t.querySelectorAll("[data-net]").forEach(b=>b.classList.toggle("is-on",b===u))});let f=()=>{e.title=lt(l.title.value.trim(),e.type),h[e.type].kind==="post"&&!e.platform&&(e.platform="instagram"),h[e.type].kind!=="post"&&(e.platform=null),e.date=l.date.value,e.time=l.time.value||"",e.duration=ie(e.type)?Number(l.duration.value):null,e.location=X(e.type)?l.location.value.trim():"",e.description=l.description.value.trim(),e.internalNote=l.internalNote.value.trim(),e.levar=d().map(u=>({...u,ok:!!(r?.levar||[]).find(b=>b.t===u.t)?.ok})),e.reminder=Number(l.reminder.value),e.visibleToClient=l.visibleToClient.checked,l.status&&(e.status=l.status.value),l.repeat&&(i.mode=l.repeat.value),l.until&&(i.until=l.until.value)};l.addEventListener("input",()=>{f(),m()}),l.addEventListener("change",()=>{f(),m(),n()});let $=o("[data-delete]");$&&($.onclick=()=>pt(e.id,null).then(()=>!s.event(e.id)&&a.close())),o("[data-save]").onclick=async()=>{if(f(),!S){if(!e.companyId&&I()){k("Escolha a empresa"),t.querySelector(".cogrid").scrollIntoView({behavior:"smooth",block:"center"});return}if(!e.date)return k("Escolha o dia");if(ce()&&s.me&&!e.assignees.length&&(e.assignees=[s.me]),!(!e.assignees.length&&!await z({title:"Ningu\xE9m respons\xE1vel?",text:`Este ${O()} ficar\xE1 sem respons\xE1vel. Deseja salvar assim mesmo?`,ok:"Salvar assim"}))&&!S){S=!0;try{await w()}finally{S=!1}}}};let S=!1,w=async()=>{if(r){if(["date","time","duration","type","assignees","companyId"].some(b=>JSON.stringify(e[b])!==JSON.stringify(r[b]))&&!await Ce(e,!1,a,L))return;await Et(e,r)}else if(i.mode!=="none"){let u=St(e.date,i),b=u.filter(q=>G({...e,date:q},{isNew:!0}).some(M=>M.level==="block")),g=u;if(b.length){let q=await J({title:`${b.length} de ${u.length} datas j\xE1 t\xEAm compromisso nesse hor\xE1rio`,text:b.slice(0,6).map(M=>W(M)).join(" \xB7 ")+(b.length>6?" \u2026":""),options:[{label:`Criar s\xF3 nas ${u.length-b.length} datas livres`,value:"free",primary:!0},{label:"Criar em todas mesmo assim",value:"all"}]});if(!q)return;if(q==="free"&&(g=u.filter(M=>!b.includes(M))),!g.length)return k("Nenhuma data livre")}let N=P("s_");await s.upsertMany("events",g.map((q,M)=>({...e,id:M===0?e.id:P("e_"),date:q,seriesId:N})),{activity:{notifyPartner:e.notifyPartner,kind:"series",count:g.length,label:`${h[e.type].label} ${ee.find(q=>q.v===i.mode)?.label.toLowerCase()||""} \xE0s ${F(e.time)}`,sample:{companyId:e.companyId,date:g[0]}}}),a.close(),ge("evento",{titulo:`${g.length} ${O()}s marcados!`,texto:`${ee.find(q=>q.v===i.mode)?.label||""}${e.time?" \xB7 "+F(e.time):""}`.replace(/^ · /,"")});return}else{if(!await Ce(e,!0,a,L)||(await s.upsert("events",{...e}),!s.event(e.id)))return;if(a.close(),e.atendimento){se({evento:s.event(e.id)||e});return}ge("evento",{titulo:`${re()} marcado!`,texto:`${e.title||h[e.type]?.label||""} \xB7 ${W(e.date)}${e.time?" \xB7 "+F(e.time):""}. Eu te lembro na hora certa.`});return}a.close()};try{localStorage.setItem("lembra.ajd.ev","1")}catch{}let y=o("[data-vermais]");y&&(y.onclick=()=>{o("[data-typegrid]").classList.add("is-all"),y.remove()});let T=o("[data-save2]");T&&(T.onclick=()=>o("[data-save]")?.click());let _=o("#f-date"),C=o("[data-datetxt]");_&&C&&_.addEventListener("change",()=>{C.textContent=qe(_.value)});function L(){l.time.value=e.time||"",l.date.value=e.date;{let u=o("[data-datetxt]");u&&(u.textContent=qe(e.date))}t.querySelectorAll("[data-who]").forEach(u=>u.classList.toggle("is-on",e.assignees.includes(u.dataset.who))),m(),n()}m(),n()}function wt(a,e){if(!a.date)return"";let r=G(a,{isNew:e}),i=r.filter($=>$.level==="block"),t=r.filter($=>$.level==="warn"),l=r.filter($=>$.level==="info"),o=oe(a,{limit:4}),d=ke(a),n=(a.assignees||[]).length===1?a.assignees[0]:null,m=i.length&&n?s.team.find($=>$.id!==n&&d.includes($.id)):null,v=h[a.type],f=$=>`<li class="issue issue--${$.level}">${p($.level==="block"?"alert":$.level==="warn"?"flag":$.code==="partner"?"user":"bulb",15)}<div><strong>${c($.title)}</strong><p>${c($.text)}</p></div></li>`;return`
  <section class="assist">
    <header class="assist__head">${p("sparkle",16)} Assistente</header>
    ${r.length?`<ul class="issues">${[...i,...t,...l].map(f).join("")}</ul>`:a.time?`<p class="assist__ok">${p("check",15)} Hor\xE1rio livre para ${c(ae(a.assignees))}, sem conflitos.</p>`:""}
    ${m?`<button type="button" class="tchip tchip--wide" data-setwho="${m.id}">${te(m.id,18)} Passar para ${c(m.name)} (est\xE1 livre)</button>`:""}
    <div class="assist__sugg">
      <p>${c(v.tip)}</p>
      ${o.length?`<div class="hintbox__times">${o.map($=>`<button type="button" class="tchip${a.time===$.time?" is-on":""}" data-settime="${$.time}">${F($.time)}${$.peak?"<small>pico</small>":"<small>livre</small>"}</button>`).join("")}</div>`:`<p class="muted">Nenhum hor\xE1rio livre nesse dia${(a.assignees||[]).length?" para "+c(ae(a.assignees)):""}. Tente outro dia${s.team.length>1?" ou outra pessoa":""}.</p>`}
    </div>
  </section>`}async function Ce(a,e,r,i){let l=G(a,{isNew:e}).filter(f=>f.level==="block");if(!l.length)return!0;let o=oe(a,{limit:2}),d=(a.assignees||[]).length===1?a.assignees[0]:null,n=d&&s.team.find(f=>f.id!==d&&ke(a).includes(f.id)),m=[...o.map(f=>({label:`Mudar para ${F(f.time)} (livre)`,value:"time:"+f.time,primary:!0})),...n?[{label:`Passar para ${n.name} (est\xE1 livre)`,value:"who:"+n.id,primary:!o.length}]:[],{label:"Marcar mesmo assim",value:"force"}],v=await J({title:l[0].code==="duplicate"?"Isso j\xE1 est\xE1 na agenda":"J\xE1 tem compromisso nesse hor\xE1rio",bodyHtml:`<ul class="issues issues--dialog">${l.map(f=>`<li class="issue issue--block">${p("alert",15)}<div><strong>${c(f.title)}</strong><p>${c(f.text)}</p></div></li>`).join("")}</ul>`,options:m});return v?v==="force"?!0:(v.startsWith("time:")&&(a.time=v.slice(5)),v.startsWith("who:")&&(a.assignees=[v.slice(4)]),i(),Ce(a,e,r,i)):!1}async function _t(a,e){let r={...a,...e},i=G(r).filter(l=>l.level==="block");return i.length?await J({title:"J\xE1 tem compromisso nesse hor\xE1rio",bodyHtml:`<ul class="issues issues--dialog">${i.map(l=>`<li class="issue issue--block">${p("alert",15)}<div><strong>${c(l.title)}</strong><p>${c(l.text)}</p></div></li>`).join("")}</ul>`,options:[{label:"Mover mesmo assim",value:"force",primary:!0}]})==="force":!0}function St(a,e){let r=[],i=a,t=e.until&&e.until>=a?e.until:A(a,28);for(;i<=t&&r.length<150;){let l=Y(i).getDay();(e.mode==="daily"||e.mode==="weekdays"&&l>=1&&l<=5||e.mode==="weekly"&&Y(i).getDay()===Y(a).getDay())&&r.push(i),i=A(i,1)}return r}var xt=["type","companyId","title","time","duration","assignees","location","description","internalNote","levar","reminder","visibleToClient"];async function Et(a,e){let r=xt.filter(i=>JSON.stringify(a[i])!==JSON.stringify(e[i]));if(a.seriesId&&r.length){let i=s.state.events.filter(t=>t.seriesId===a.seriesId&&t.date>e.date);if(i.length){let t=await J({title:`${re()} repetido`,text:"Aplicar as altera\xE7\xF5es a quais eventos?",options:[{label:"S\xF3 a este",value:"one",primary:!0},{label:`A este e aos pr\xF3ximos (${i.length+1})`,value:"next"}]});if(!t)return;if(t==="next"){let l=Object.fromEntries(r.map(o=>[o,a[o]]));await s.upsertMany("events",[{...a},...i.map(o=>({...o,...l}))],{activity:{kind:"series-edit",count:i.length+1,label:`${h[a.type].label} \xB7 a partir de ${a.date.slice(8)}/${a.date.slice(5,7)}`,sample:{companyId:a.companyId,date:a.date}}}),k("S\xE9rie atualizada");return}}}await s.upsert("events",{...a}),k("Altera\xE7\xF5es salvas")}export{zt as a,Bt as b,_e as c,fa as d,xe as e,qe as f,_t as g};
