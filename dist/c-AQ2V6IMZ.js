import{a as at,b as st}from"./c-JPDPBDZM.js";import{a as rt}from"./c-FQ3DTYVO.js";import{g as ct}from"./c-ELAXK5KG.js";import{a as B}from"./c-ZIX3YAA5.js";import{a as lt,d as it}from"./c-LF5SWCWZ.js";import{e as le,g as ie}from"./c-HWGUZ4C6.js";import{C as dt}from"./c-PJ2AMG3Y.js";import{d as Z,e as ne,f as we}from"./c-XFEQ6ZZX.js";import{a as ot,c as ke,z as nt}from"./c-WGT2HS26.js";import{a as ye}from"./c-4CHJJMPE.js";import{f as Ye}from"./c-K2V3I3DS.js";import{a as Ve,b as Ke,c as Qe,d as se,h as oe,j as T,k as Ge,m as Xe,n as he,p as $e,q as M,u as j,v as _,w as F,x as V}from"./c-E4LSYVY2.js";import{d as Ze}from"./c-SDYFQQKN.js";import{b as et,c as tt,d as ge}from"./c-IQP4OBXI.js";import{b as m}from"./c-3YR3BBEZ.js";import{a as me,b as Re,d as He,e as ze,g as s}from"./c-NGK6IPRY.js";import{c as Je}from"./c-CIEJVWQB.js";import{a as Le}from"./c-GRVRJIUM.js";import{a as g,b as J,c as q,e as Fe,f as A,h as pe,i as Y,j as Be,l as C,n as Ue,o as ve,p as fe,q as te,r as We,s as be,t as ae}from"./c-KQWVQMBI.js";import{B as u,D as X,G as Pe,c as U,d as x,e as E,f as Te,g as Me,j as H,k as K,l as je,m as W,r as Ne,t as Oe,u as Q,v as G,w as ue,z}from"./c-TIOICNZZ.js";var gt=["domingo","segunda","terca","quarta","quinta","sexta","sabado"];function ut(a,e=x()){let i=a.normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase(),r=gt.map((c,n)=>new RegExp("\\b"+c+"\\b").test(i)?n:-1).filter(c=>c>=0),t=/\bou\b/.test(i),l="";if(!t&&/\bamanha\b/.test(i))l=E(e,1);else if(!t&&/\bhoje\b/.test(i))l=e;else if(!t&&r.length===1){let c=(r[0]-U(e).getDay()+7)%7;l=E(e,c||7)}let o=i.match(/\b([01]?\d|2[0-3])(?:\s*h(?:\s*([0-5]\d))?|:([0-5]\d))\b/);return{data:l,hora:o?K(+o[1]*60+Number(o[2]||o[3]||0)):"",depois:/\b(depois|apos|a partir)\b/.test(i),antes:/\b(antes|ate)\b/.test(i)}}function mt({eventos:a,data:e,inicio:i,fim:r,duracao:t,pedido:l,hoje:o=x(),agora:c=new Date}){let n=[],d=l.hora?H(l.hora):null,b=Math.max(H(i),l.depois&&d!=null?d:0,e===o?c.getHours()*60+c.getMinutes()+1:0);if(e<o||!Number.isFinite(t)||t<=0)return n;for(let p=Math.ceil(b/15)*15;p+t<=H(r)&&!(l.antes&&d!=null&&p+t>d);p+=15)a.some(v=>{if(v.status==="cancelado"||!v.time)return!1;let k=H(v.time),y=k+(Number(v.duration)||60);return p<y&&p+t>k})||n.push(K(p));return d!=null&&!l.depois&&!l.antes&&n.sort((p,v)=>Math.abs(H(p)-d)-Math.abs(H(v)-d)),n}var pt={aguardando:"Aguardando resposta",confirmado:"Confirmado",remarcacao:"Pediu outro hor\xE1rio",faltou:"Faltou"};function Se({revisar:a,evento:e}={}){let i=x(),r=s.eventsOn(e?.date||i,{person:s.me||"all"}),t=Object.entries(pt).map(([o,c])=>`<li>${c} <strong>${r.filter(n=>n.atendimento===o).length}</strong></li>`).join("");return M({html:j(e?"Resposta do cliente":"Agendar pelo WhatsApp")+(e?`
    <form style="padding:1rem;display:grid;gap:1rem">
      <details><summary>Respostas no dia do atendimento</summary><ul>${t}</ul></details>
      <label>Status <select name="status">${Object.entries(pt).map(([o,c])=>`<option value="${o}" ${o===e.atendimento?"selected":""}>${c}</option>`).join("")}</select></label>
      <label>Seu WhatsApp com DDD <input name="telefone" type="tel" autocomplete="tel" required></label>
      <button type="button" class="btn" data-link>Preparar link para o cliente</button>
      <a hidden data-whatsapp target="_blank" rel="noopener noreferrer">Abrir mensagem no WhatsApp</a>
      <button class="btn btn--primary">Salvar status</button>
    </form>`:`
    <form style="padding:1rem;display:grid;gap:.85rem">
      <label>Mensagem do cliente <textarea name="pedido" rows="3" placeholder="Consigo sexta depois das 15h?"></textarea></label>
      <button type="button" class="btn" data-interpretar>Ler mensagem</button>
      <label>Servi\xE7o <input name="servico" required maxlength="100"></label>
      <label>Data <input name="data" type="date" required min="${x()}" value="${x()}"></label>
      <label>Dura\xE7\xE3o em minutos <input name="duracao" type="number" value="60" min="15" max="480" step="15" required></label>
      <fieldset><legend>Janela de atendimento</legend>
        <label>De <input name="inicio" type="time" value="09:00" required></label>
        <label>At\xE9 <input name="fim" type="time" value="18:00" required></label>
      </fieldset>
      <label>Hor\xE1rio livre <select name="horario" required></select></label>
      <p role="status"></p>
      <button class="btn btn--primary">Revisar na agenda</button>
    </form>`),onMount:({el:o,close:c})=>{let n=o.querySelector("form"),d=n.elements;if(e){let v=n.querySelector("[data-whatsapp]");n.querySelector("[data-link]").onclick=()=>{let k=d.telefone.value.replace(/\D/g,""),y=/^\d{10,11}$/.test(k)?"55"+k:k;if(!/^55\d{10,11}$/.test(y))return _("Informe seu WhatsApp com DDD.");let $=new URL("atendimento/",document.baseURI);$.hash=new URLSearchParams({d:e.date,h:e.time,w:y}),v.href="https://wa.me/?text="+encodeURIComponent("Oi! Seu hor\xE1rio est\xE1 reservado. Confirme ou pe\xE7a outro hor\xE1rio aqui: "+$.href),v.hidden=!1},n.onsubmit=async k=>{k.preventDefault();let y=s.event(e.id);if(!(!y||!s.canEdit("events",y)))try{await s.upsert("events",{...y,atendimento:d.status.value}),c(),_("Status atualizado")}catch{_("N\xE3o deu para salvar o status. Tente novamente.")}};return}let b={},p=()=>{let v=d.data.value,k=mt({eventos:s.eventsOn(v).filter($=>!s.me||!$.assignees?.length||$.assignees.includes(s.me)),data:v,duracao:+d.duracao.value,inicio:d.inicio.value,fim:d.fim.value,pedido:b}),y=d.horario.value;d.horario.innerHTML=k.map($=>`<option value="${u($)}">${u($)}</option>`).join(""),k.includes(y)&&(d.horario.value=y),o.querySelector("[role=status]").textContent=k.length?`${k.length} hor\xE1rios dispon\xEDveis. Revise a data e a dura\xE7\xE3o.`:"Nenhum hor\xE1rio livre nessa janela.",n.querySelector("[type=submit], .btn--primary").disabled=!k.length};n.querySelector("[data-interpretar]").onclick=()=>{b=ut(d.pedido.value),b.data&&(d.data.value=b.data),d.horario.selectedIndex=-1,p(),b.data||(o.querySelector("[role=status]").textContent="Escolha a data do atendimento.")},n.onchange=v=>{v.target!==d.horario&&p()},n.onsubmit=v=>{if(v.preventDefault(),!d.horario.value||!d.servico.value.trim())return;let k={date:d.data.value,time:d.horario.value,title:d.servico.value.trim(),duration:+d.duracao.value,atendimento:"aguardando"};c(),a(k)},p()}})}var yt={Empresa:"Pura Vida",Local:"Hospital Santa Clara",Turma:"9\xBA ano B",Obra:"Residencial Aurora",Cliente:"Maria Silva",Setor:"Linha de produ\xE7\xE3o 2",Unidade:"3\xBA Batalh\xE3o",Projeto:"Novo site",Plataforma:"iFood",\u00C1rea:"Talh\xE3o 3",Mat\u00E9ria:"Matem\xE1tica"};function ta(){let a=s.companiesSorted(),e=x(),i=Te(e),r=E(i,6);return`
  <header class="hdr">
    <div class="hdr__row">
      <div class="hdr__titles"><p class="hdr__eyebrow">${a.length} ${a.length===1?C(!1,!0):C(!0,!0)}</p><h1>${C(!0)}</h1></div>
      <div class="hdr__actions"><button class="btn btn--primary btn--sm" data-action="new-company">${m("plus",16)} ${Y()}</button></div>
    </div>
  </header>
  <div class="page">
    ${a.length?"":$e(`${Be()} ${C(!1,!0)} ainda`,`Cadastre ${q.entity.hint} com nome, cor e foto. Assim cada compromisso fica organizado no lugar certo.`,`<button class="btn btn--primary" data-action="new-company">${m("plus",18)} Cadastrar ${C(!1,!0)}</button>`)}
    <div class="colist">
      ${a.map(t=>{let l=s.eventsBetween(i,r,{companyId:t.id}),o=s.state.events.filter(c=>c.companyId===t.id&&c.date>=e&&c.status!=="feito").sort((c,n)=>(c.date+c.time).localeCompare(n.date+n.time))[0];return`<button class="cocard" style="--cc:${t.color};--cc-soft:${X(t.color,.1)}" data-action="open-company" data-id="${t.id}">
          <div class="cocard__top">
            ${T(t,48)}
            <div class="cocard__name"><strong>${u(t.name)}</strong><small>${o?`<b>${u(Q(o.date))}${o.time?" "+o.time:""}</b> \xB7 ${u(o.title||g[o.type].label)}`:"Nada agendado"}</small></div>${l.length?`<em class="cocard__n" title="nesta semana">${l.length}</em>`:""}
            ${m("right",18,"muted")}
          </div>
        </button>`}).join("")}
    </div>
  </div>`}function aa(a){let e=M({className:"sheet--tall",html:vt(a),onMount:i=>kt(i,a)});e.refresh=()=>s.company(a)?e.set(vt(a)):e.close()}function vt(a){let e=s.company(a);if(!e)return"";let i=x(),r=Me(i),t=s.eventsBetween(`${r}-01`,`${r}-31`,{companyId:a}),l=s.eventsBetween(i,E(i,30),{companyId:a}),o=s.eventsBetween(E(i,-14),E(i,-1),{companyId:a}).reverse(),c=p=>t.filter(v=>p.includes(v.type)).length,n=t.filter(p=>p.status==="feito").length,d="",b=l.map(p=>{let v=p.date!==d?`<h4 class="dayhead">${u(G(p.date))}</h4>`:"";return d=p.date,v+he(p)}).join("");return`
  ${j("",{left:s.canEdit("companies",e)?`<button class="btn-text btn-text--danger" data-act="delete">${m("trash",16)} Excluir</button>`:"",right:s.canEdit("companies",e)?'<button class="btn-text" data-act="edit">Editar</button>':""})}
  <div class="cohero" style="--cc:${e.color};--cc-soft:${X(e.color,.14)}">
    ${T(e,72,20)}
    <h2>${u(e.name)}</h2>
    ${e.instagram?`<a class="cohero__ig" href="https://instagram.com/${encodeURIComponent(e.instagram)}" target="_blank" rel="noopener">${m("insta",14)} @${u(e.instagram)}</a>`:""}
    <div class="cohero__btns">
      <button class="btn btn--primary btn--sm" data-act="new">${m("plus",16)} Evento</button>
      <button class="btn btn--soft btn--sm" data-act="share">${m("link",16)} Link do cliente</button>
      <button class="btn btn--soft btn--sm" data-act="clientview">${m("eye",16)} Ver como cliente</button>
    </div>
  </div>

  <div class="page page--sheet">
    <section class="block">
      <h2 class="block__title">${u(Oe(r))}</h2>
      <div class="mstats mstats--5">
        <div><b>${c(["feed","carrossel"])}</b><span>feed</span></div>
        <div><b>${c(["reels"])}</b><span>reels</span></div>
        <div><b>${c(["story"])}</b><span>stories</span></div>
        <div><b>${c(["captacao"])}</b><span>capta\xE7\xF5es</span></div>
        <div><b>${t.length?Math.round(n/t.length*100):0}%</b><span>feito</span></div>
      </div>
    </section>

    ${e.pagamento?.valor?`<button class="cpaycard" data-act="fin">${m("cash",18)}<span><b>Voc\xEA recebe ${u(ot(e.pagamento.valor))}</b><small>${u(ke[e.pagamento.freq]||"Todo m\xEAs")}${e.pagamento.freq==="avulso"?"":` \xB7 dia ${e.pagamento.dia}${e.pagamento.freq==="quinzenal"?` e ${e.pagamento.dia2}`:""}`} \xB7 s\xF3 voc\xEA v\xEA</small></span>${m("right",16)}</button>`:""}
    ${e.address||e.contact||e.notes?`<ul class="rows">
      ${e.address?`<li><span class="rows__k">${m("pin",16)} Endere\xE7o</span><a class="rows__v link" href="https://maps.apple.com/?q=${encodeURIComponent(e.address)}" target="_blank" rel="noopener">${u(e.address)}</a></li>`:""}
      ${e.contact?`<li><span class="rows__k">${m("user",16)} Contato</span><span class="rows__v">${u(e.contact)}</span></li>`:""}
      ${e.notes?`<li><span class="rows__k">${m("note",16)} Observa\xE7\xF5es</span><span class="rows__v">${u(e.notes)}</span></li>`:""}
    </ul>`:""}

    <section class="block">
      <h2 class="block__title">Pr\xF3ximos 30 dias</h2>
      ${b||$e("Nada agendado","Toque em + para marcar o primeiro compromisso aqui.")}
    </section>

    ${o.length?`<section class="block">
      <h2 class="block__title">\xDAltimas 2 semanas</h2>
      ${o.map(p=>he(p,{showDate:!0,compact:!0})).join("")}
    </section>`:""}
    ${s.canEdit("companies",e)?`<button type="button" class="btn btn--danger-soft btn--block" data-act="delete2">${m("trash",18)} Excluir ${C(!1,!0)}</button>`:""}
  </div>`}function kt(a,e){let i=a.el;(i.querySelector('[data-act="edit"]')||{}).onclick=()=>Ee(e),i.querySelector('[data-act="new"]').onclick=async()=>{let{openEventEditor:t}=await import("./c-BSD3LAJP.js");t({companyId:e})};let r=(t,l)=>{let o=i.querySelector(`[data-act="${t}"]`);o&&(o.onclick=l)};r("share",()=>qe(e)),r("clientview",()=>wt(e)),r("delete",()=>xe(e,{onDone:()=>a.close()})),r("fin",()=>nt()),r("delete2",()=>xe(e,{onDone:()=>a.close()}))}async function xe(a,{onDone:e}={}){let i=s.company(a);if(!i)return!1;let r=s.state.events.filter(c=>c.companyId===a);if(!await F({title:`Excluir ${i.name}?`,text:r.length?`${r.length===1?"O compromisso daqui vai":`Os ${r.length} compromissos daqui v\xE3o`} junto para a lixeira por 24 horas. O link do cliente deixa de funcionar.`:"Vai para a lixeira por 24 horas. O link do cliente deixa de funcionar.",html:r.length?ie([...r].sort((c,n)=>c.date<n.date?-1:1)):"",ok:"Excluir",danger:!0}))return!1;let l=s.company(a);if(!l)return!1;if(!s.canEdit("companies",l))return s._denied("companies",l),!1;let o=Je();return r.length&&await s.removeMany("events",r.map(c=>c.id),{via:"empresa",lote:o}),await s.remove("companies",a,{via:"empresa",lote:o}),e&&e(),le(o,`${i.name} exclu\xEDda${r.length?` com ${r.length} ${r.length===1?"compromisso":"compromissos"}`:""}`),!0}function Ee(a=null,e=null){let i=a?s.company(a):null,r=s.state.companies.map(c=>c.color),t=i?{...i}:{id:z("c_"),name:"",color:te.find(c=>!r.includes(c))||te[0],logo:null,instagram:"",address:"",contact:"",notes:"",shareToken:null},l=()=>`
    ${j(i?`Editar ${C(!1,!0)}`:`${Y()} ${C(!1,!0)}`,{left:'<button class="btn-text" data-close>Cancelar</button>',right:'<button class="btn btn--primary btn--sm" data-save>Salvar</button>'})}
    <form class="form" onsubmit="return false">
      <div class="logopick">
        <div data-preview>${T({...t,name:t.name||"?"},88,24)}</div>
        <div class="logopick__btns">
          <label class="btn btn--soft btn--sm">${m("image",16)} ${t.logo?"Trocar logo":"Enviar logomarca"}<input type="file" accept="image/*" data-file hidden></label>
          ${t.logo?'<button type="button" class="btn-text btn-text--sm" data-rmlogo>Remover logo</button>':'<p class="fhelp">Opcional. Sem logo, usamos as iniciais na cor escolhida.</p>'}
        </div>
      </div>
      <div class="fgroup">
        <label class="flabel" for="c-name">Nome (${u(q.entity.hint)})</label>
        <input id="c-name" class="input" name="name" value="${u(t.name)}" placeholder="Ex.: ${u(yt[q.entity.one]||"Pura Vida")}" autocomplete="off" maxlength="60">
      </div>
      <div class="fgroup">
        <label class="flabel">Cor no calend\xE1rio</label>
        <div class="palette">
          ${te.map(c=>`<button type="button" class="swatch${t.color===c?" is-on":""}" style="background:${c}" data-color="${c}" aria-label="Cor ${c}">${m("check",16)}</button>`).join("")}
          <label class="swatch swatch--custom" title="Outra cor"><input type="color" value="${t.color}" data-customcolor>${m("plus",16)}</label>
        </div>
      </div>
      <div class="fgroup"${A()?"":" hidden"}>
        <label class="flabel" for="c-ig">Instagram</label>
        <div class="input-prefix"><span>@</span><input id="c-ig" class="input" name="instagram" value="${u(t.instagram||"")}" placeholder="usuario" autocomplete="off" autocapitalize="none"></div>
      </div>
      <div class="fgroup"${s.team.length>1?"":" hidden"}>
        <label class="flabel">Notifica\xE7\xF5es daqui v\xE3o para</label>
        <div class="seg seg--notify">${[["",s.team.length===2?"Os dois":"Todos"],...s.team.map(c=>[c.id,c.name])].map(([c,n])=>`<button type="button" class="seg__btn${(t.notifyOnly||"")===c?" is-on":""}" data-only="${c}">${u(n)}</button>`).join("")}</div>
        <p class="fhelp">${A()?"Avisos, lembretes, \u201CJ\xE1 postou?\u201D, cobran\xE7as de atraso e dicas desta empresa":`Avisos, lembretes e cobran\xE7as de atraso ${pe()?"desta":"deste"} ${u(C(!1,!0))}`} chegam s\xF3 para quem estiver marcado.</p>
      </div>
      <div class="fgroup cpay">
        <label class="flabel">${m("cash",14)} Quanto ${pe()?"essa":"esse"} ${u(q.entity.one||"cliente")} me paga <small>(s\xF3 voc\xEA v\xEA)</small></label>
        <div class="row2"><input class="input" name="payValor" inputmode="decimal" placeholder="R$ 0,00" value="${t.pagamento?.valor?u(String(t.pagamento.valor).replace(".",",")):""}">
          <select class="input" name="payFreq">${Object.entries(ke).map(([c,n])=>`<option value="${c}"${(t.pagamento?.freq||"mensal")===c?" selected":""}>${n}</option>`).join("")}</select></div>
        <div class="row2 cpay__dias"><div><label class="flabel">Dia do pagamento</label><input class="input" name="payDia" type="number" min="1" max="31" placeholder="Ex.: 15" value="${u(String(t.pagamento?.dia||""))}"></div>
          <div><label class="flabel">2\xBA dia (quinzenal) / data (freela)</label><input class="input" name="payDia2" placeholder="Ex.: 30 ou 20/12" value="${u(t.pagamento?.freq==="avulso"&&t.pagamento?.data?t.pagamento.data.split("-").reverse().slice(0,2).join("/"):String(t.pagamento?.dia2||""))}"></div></div>
        <p class="fhelp">Entra sozinho no Financeiro e o Lembra avisa no dia. O cliente n\xE3o v\xEA nada disso.</p>
      </div>
      <div class="fgroup"${A()?"":" hidden"}>
        <label class="flabel" for="c-niche">O que a empresa faz (para as dicas)</label>
        <input id="c-niche" class="input" name="niche" value="${u(t.niche||lt(t))}" placeholder="Ex.: hamburgueria artesanal, loja de roupas femininas" autocomplete="off" maxlength="160">
      </div>
      <div class="fgroup">
        <label class="flabel" for="c-addr">Endere\xE7o</label>
        <input id="c-addr" class="input" name="address" value="${u(t.address||"")}" placeholder="Rua, n\xFAmero \u2013 bairro" autocomplete="off">
      </div>
      <div class="fgroup">
        <label class="flabel" for="c-contact">Contato</label>
        <input id="c-contact" class="input" name="contact" value="${u(t.contact||"")}" placeholder="${A()?"Nome e WhatsApp do respons\xE1vel":"Telefone, respons\xE1vel, hor\xE1rio\u2026"}" autocomplete="off">
      </div>
      <div class="fgroup">
        <label class="flabel" for="c-notes">${A()?"Observa\xE7\xF5es internas":"Observa\xE7\xF5es"}</label>
        <textarea id="c-notes" class="input" name="notes" rows="3" placeholder="${A()?"Tom de voz, o que evitar, prefer\xEAncias\u2026":"Tudo o que voc\xEA precisa lembrar sobre esse lugar\u2026"}">${u(t.notes||"")}</textarea>
      </div>
      ${i?`<button type="button" class="btn btn--danger-soft btn--block" data-delete>${m("trash",18)} Excluir ${C(!1,!0)}</button>`:""}
      <div class="form__spacer"></div>
    </form>`,o=c=>{let n=c.el,d=n.querySelector("form"),b=()=>{t.name=d.name.value.trim(),t.instagram=d.instagram.value.trim().replace(/^@/,""),t.niche=d.niche.value.trim(),t.notifyOnly=n.querySelector("[data-only].is-on")?.dataset.only||null,t.address=d.address.value.trim(),t.contact=d.contact.value.trim(),t.notes=d.notes.value.trim();let y=Ye(d.payValor.value),$=d.payFreq.value,S=Math.min(31,Math.max(1,parseInt(d.payDia.value,10)||0))||null,I=d.payDia2.value.trim();if(y>0){let O={...t.pagamento||{},valor:y,freq:$,dia:S||5};if($==="quinzenal"&&(O.dia2=Math.min(31,parseInt(I,10)||30)),$==="avulso"){let L=/^(\d{1,2})\/(\d{1,2})(?:\/(\d{2,4}))?$/.exec(I),f=x();O.data=L?`${L[3]?L[3].length===2?"20"+L[3]:L[3]:f.slice(0,4)}-${L[2].padStart(2,"0")}-${L[1].padStart(2,"0")}`:`${f.slice(0,8)}${String(S||Number(f.slice(8))).padStart(2,"0")}`}O.desde||(O.desde=x().slice(0,8)+"01"),t.pagamento=O}else delete t.pagamento},p=()=>n.querySelector("[data-preview]").innerHTML=T({...t,name:d.name.value||"?"},88,24);d.name.addEventListener("input",p),n.querySelectorAll("[data-only]").forEach(y=>y.onclick=()=>n.querySelectorAll("[data-only]").forEach($=>$.classList.toggle("is-on",$===y))),n.querySelectorAll("[data-color]").forEach(y=>y.onclick=()=>{t.color=y.dataset.color,n.querySelectorAll("[data-color]").forEach($=>$.classList.toggle("is-on",$===y)),p()}),n.querySelector("[data-customcolor]").oninput=y=>{t.color=y.target.value,n.querySelectorAll("[data-color]").forEach($=>$.classList.remove("is-on")),p()},n.querySelector("[data-file]").onchange=async y=>{let $=y.target.files[0];if($)try{b(),t.logo=await Pe($,160),c.set(l())}catch{_("N\xE3o foi poss\xEDvel ler essa imagem")}};let v=n.querySelector("[data-rmlogo]");v&&(v.onclick=()=>{b(),t.logo=null,c.set(l())});let k=n.querySelector("[data-delete]");k&&(k.onclick=()=>xe(t.id,{onDone:()=>c.close()})),n.querySelector("[data-save]").onclick=async()=>{if(b(),!t.name)return d.name.focus(),_("Digite o nome");await s.upsert("companies",{...t}),c.close(),_(i?"Atualizado":"Cadastrado"),e&&e(s.company(t.id))}};M({className:"sheet--tall",html:l(),onMount:o})}async function qe(a){let e=s.company(a),i=s.mode==="cloud",r="";i?(await s.ensureShareToken(e),await s.publishCompany(a),r=He(s.company(a).shareToken)):r=ze(await Re(me(e,s.state.events,{maxFuture:90})));let t=`
    ${j("Link do cliente")}
    <div class="share">
      <div class="share__co">${T(e,56)}<div><strong>${u(e.name)}</strong><small>v\xEA somente o pr\xF3prio cronograma</small></div></div>
      <ul class="checks">
        <li>${m("check",16)} Somente os eventos da ${u(e.name)}</li>
        <li>${m("check",16)} Sem notas internas e sem outras empresas</li>
        <li>${m("check",16)} Somente leitura: o cliente n\xE3o consegue alterar nada</li>
        <li>${m(i?"check":"alert",16)} ${i?"Sempre atualizado: tudo que voc\xEAs mudarem aparece para o cliente":"Foto do cronograma atual (pr\xF3ximos 90 dias). Quando mudar algo, envie o link de novo"}</li>
      </ul>
      <div class="share__link"><input readonly value="${u(r)}" data-link></div>
      <div class="share__btns">
        <button class="btn btn--primary btn--block" data-sharebtn>${m("share",18)} Enviar para o cliente</button>
        <button class="btn btn--soft btn--block" data-copy>${m("copy",18)} Copiar link</button>
        <a class="btn btn--ghost btn--block" href="${u(r)}" target="_blank" rel="noopener">${m("eye",18)} Ver como o cliente v\xEA</a>
      </div>
      ${i?'<button class="btn-text btn-text--sm btn-text--danger" data-revoke>Gerar novo link (o antigo para de funcionar)</button>':'<p class="fhelp">Dica: ative a sincroniza\xE7\xE3o na nuvem (Ajustes) para o link ficar sempre atualizado automaticamente.</p>'}
    </div>`;M({html:t,onMount:l=>{let o=l.el;o.querySelector("[data-copy]").onclick=async()=>{try{await navigator.clipboard.writeText(r),_("Link copiado")}catch{o.querySelector("[data-link]").select(),_("Selecione e copie o link")}},o.querySelector("[data-sharebtn]").onclick=async()=>{let n=`Ol\xE1! Este \xE9 o cronograma de conte\xFAdo da ${e.name}. Por aqui voc\xEAs acompanham tudo o que est\xE1 planejado: posts, stories, reels e capta\xE7\xF5es.`;if(navigator.share)try{await navigator.share({title:`Cronograma \xB7 ${e.name}`,text:n,url:r})}catch{}else await navigator.clipboard?.writeText(`${n}
${r}`),_("Mensagem copiada")};let c=o.querySelector("[data-revoke]");c&&(c.onclick=async()=>{await F({title:"Gerar um novo link?",text:"Quem tiver o link antigo n\xE3o conseguir\xE1 mais ver o cronograma.",ok:"Gerar novo link",danger:!0})&&(await s.regenerateShareToken(s.company(a)),l.close(),qe(a))})}})}async function wt(a){let e=s.company(a);if(!e)return;let{showClient:i}=await import("./c-K2JL7HR7.js"),{sanitizePayload:r}=await import("./c-SZKICFCL.js"),t=r(me(e,s.state.events)),l=document.createElement("div");l.className="client-preview",l.innerHTML=`<div class="client-preview__bar"><button class="btn btn--soft btn--sm" data-closepv>${m("left",16)} Voltar</button><span>Assim o cliente v\xEA</span><button class="btn btn--primary btn--sm" data-sendpv>${m("share",16)} Enviar</button></div><div class="client-preview__body"></div>`,document.body.appendChild(l),document.body.classList.add("has-sheet"),i(l.querySelector(".client-preview__body"),t,{canGoBack:!1,preview:!0});let o=()=>{l.remove(),document.body.classList.toggle("has-sheet",!!document.querySelector(".sheet-wrap"))};l.querySelector("[data-closepv]").onclick=o,l.querySelector("[data-sendpv]").onclick=()=>{o(),qe(a)}}function Da(a){let e=M({html:ft(a),className:"sheet--tall",onMount:i=>_t(i,a)});e.refresh=()=>{if(!s.event(a))return e.close();e.set(ft(a))}}function ft(a){let e=s.event(a);if(!e)return"";let i=s.company(e.companyId),r=i?.color||"#666",t=be.find(n=>n.v===(e.reminder??30)),l=e.seriesId?s.state.events.filter(n=>n.seriesId===e.seriesId).length:0,o=s.canEdit("events",e),c=s.member(s.ownerOf("events",e))?.name||"o parceiro";return`
  ${j("",{right:o?'<button class="btn-text" data-act="edit">Editar</button>':""})}
  <div class="detail">
    <div class="detail__hero" style="--cc:${r};--cc-soft:${X(r,.12)}">
      <div class="detail__co">${T(i,40)}<div><strong>${u(i?.name||"Sem "+C(!1,!0))}</strong>${i?.instagram?`<small>@${u(i.instagram)}</small>`:""}</div>${Ge(e.type,{solid:!0})}</div>
      <h2><span class="pfrow">${Qe(e,24)}</span>${u(e.title||g[e.type].label)}</h2>
      <p class="detail__when">${m("calendar",15)} ${u(Q(e.date))}, ${u(Ne(e.date).split(", ")[1])} \xB7 ${m("clock",15)} ${u(Xe(e))}</p>
    </div>

    ${o?"":`<p class="detail__lock">${m("eye",14)} Cadastrado por ${u(c)} \u2014 ${s.canComplete(e)?"voc\xEA \xE9 respons\xE1vel: pode marcar o andamento, mas n\xE3o editar.":"voc\xEA s\xF3 pode ver. Use \u201CDuplicar\u201D para criar uma c\xF3pia sua."}</p>`}
    <div class="seg seg--status"${o||s.canComplete(e)?"":" hidden"}>
      ${fe.map(n=>`<button class="seg__btn${e.status===n?" is-on":""} st-${n}" data-status="${n}">${n==="feito"?m("check",14):""}${ve[n].label}</button>`).join("")}
    </div>
    ${s.team.length>1&&s.mode==="cloud"&&e.status!=="feito"&&e.status!=="cancelado"?(e.assignees||[]).filter(n=>n&&n!==s.me&&s.member(n)).map(n=>`<button class="btn btn--soft btn--sm toquebtn" data-toque="${u(n)}">\u{1F44B} Lembrar ${u((s.member(n).name||"").split(" ")[0])}</button>`).join(""):""}

    ${e.status==="feito"&&(e.assignees||[]).concat(e.createdBy).includes(s.me)&&s.mode==="cloud"?`<button class="storybtn" data-act="story"><span class="storybtn__ic">${m("camera",20)}</span>${(()=>{let n=dt("w",`e:${e.id}`);return n.ja?"<span><b>Postar outro story</b><small>O b\xF4nus dessa voc\xEA j\xE1 ganhou \u2714\uFE0F \xB7 some em 24 h</small></span></button>":`<span><b>Postar story do que voc\xEA fez</b><small>${n.got?`+${n.total} XP agora`:"Foto tirada agora"}${n.badges[0]?` \xB7 desbloqueia \u201C${u(n.badges[0].name())}\u201D`:n.lv1>n.lv0?` \xB7 sobe pro n\xEDvel ${n.lv1}`:" \xB7 XP em dobro"} \xB7 some em 24 h</small></span><i class="storybtn__x2">2\xD7</i></button>`})()}`:""}
    <ul class="rows">
      ${de()?"":`<li><span class="rows__k">${m("users",16)} Respons\xE1vel</span><span class="rows__v">${(e.assignees||[]).map(n=>se(n,22)).join("")} ${u(oe(e.assignees))}</span></li>`}
      ${e.location?`<li><span class="rows__k">${m("pin",16)} Local</span><a class="rows__v link" href="https://maps.apple.com/?q=${encodeURIComponent(e.location)}" target="_blank" rel="noopener">${u(e.location)}</a></li>`:""}
      ${g[e.type].kind!=="post"||e.duration?`<li><span class="rows__k">${m("clock",16)} Dura\xE7\xE3o</span><span class="rows__v">${u(ue(Ue(e)))}</span></li>`:""}
      <li><span class="rows__k">${m("bell",16)} Lembrete</span><span class="rows__v">${u(t?.label||"\u2014")}</span></li>
      ${l?`<li><span class="rows__k">${m("repeat",16)} Repeti\xE7\xE3o</span><span class="rows__v">${l} eventos na s\xE9rie</span></li>`:""}
      ${q.clientLike?`<li><span class="rows__k">${m(e.visibleToClient===!1?"eyeoff":"eye",16)} Cliente</span><span class="rows__v">${e.visibleToClient===!1?"N\xE3o aparece para o cliente":"Aparece no link do cliente"}</span></li>`:""}
    </ul>

    ${e.description?`<div class="textbox"><h4>${u(q.form.desc[0])}</h4><p>${u(e.description)}</p></div>`:""}
    ${e.levar?.length?`<div data-llista>${ge(e.levar)}</div>`:""}
    ${e.internalNote?`<div class="textbox textbox--note"><h4>${m("eyeoff",13)} ${u(q.form.note[0])} (${ht()})</h4><p>${u(e.internalNote)}</p></div>`:""}

    <div class="actions">
      <button data-act="ics">${m("bell",20)}<span>Lembrete no iPhone</span></button>
      ${o?`<button data-act="tomorrow">${m("right",20)}<span>Passar p/ amanh\xE3</span></button>`:""}
      <button data-act="dup">${m("copy",20)}<span>Duplicar</span></button>
      ${o?`<button data-act="del" class="is-danger">${m("trash",20)}<span>Excluir</span></button>`:""}
    </div>
    <p class="detail__meta">Criado por ${u(s.member(e.createdBy)?.name||"\u2014")}${e.updatedAt?" \xB7 atualizado "+new Date(e.updatedAt).toLocaleString("pt-BR",{day:"2-digit",month:"2-digit",hour:"2-digit",minute:"2-digit"}):""}</p>
  </div>`}function _t(a,e){let i=s.event(e);if(i?.atendimento&&s.canEdit("events",i)){let o=document.createElement("button");o.type="button",o.className="btn",o.textContent="WhatsApp e resposta do cliente",o.onclick=()=>Se({evento:s.event(e)}),a.el.append(o)}let r=a.el,t=r.querySelector("[data-llista]");t&&(t.onclick=async o=>{let c=o.target.closest("[data-li]");if(!c)return;let n=s.event(e),d=(n.levar||[]).map((b,p)=>p===+c.dataset.li?{...b,ok:!b.ok}:b);t.innerHTML=ge(d),await s.upsert("events",{...n,levar:d}),d.every(b=>b.ok)&&_("Tudo na bolsa! \u{1F392}")}),r.querySelectorAll("[data-status]").forEach(o=>o.onclick=async()=>{let c=s.event(e),n=o.getBoundingClientRect();if(await s.upsert("events",{...c,status:o.dataset.status}),o.dataset.status==="feito"&&c.status!=="feito"&&s.event(e)?.status==="feito"){let d=c.date===x()?s.eventsOn(c.date,{person:s.me}).filter(b=>b.status!=="feito").length:null;_(Ze({el:n,left:d}))}});let l=(o,c)=>{let n=r.querySelector(`[data-act="${o}"]`);n&&(n.onclick=c)};r.querySelectorAll("[data-toque]").forEach(o=>o.onclick=async()=>{o.disabled=!0;let{lembrarParceiro:c}=await import("./c-P23PKPPM.js"),n=await c(s.event(e),o.dataset.toque);_(n.ok?`Pronto: ${s.member(o.dataset.toque)?.name?.split(" ")[0]||"a pessoa"} recebeu o lembrete \u{1F44B}`:n.erro),n.ok||(o.disabled=!1)}),l("edit",()=>Ce({id:e})),l("story",()=>{let o=s.event(e);ct({title:o.title||g[o.type]?.label||"",ref:`e:${e}`,kind:"w"})}),l("dup",async()=>{let c={...s.event(e),id:z("e_"),status:"pendente",seriesId:null,createdAt:null,createdBy:null};await s.upsert("events",c),a.close(),_(`${ce()} duplicado`),Ce({id:c.id})}),l("tomorrow",async()=>{let o=s.event(e);await Ct(o,{date:E(o.date,1)})&&(await s.upsert("events",{...o,date:E(o.date,1)}),_("Movido para "+Q(E(o.date,1)).toLowerCase(),{action:"Desfazer",onAction:()=>s.upsert("events",{...s.event(e),date:o.date})}))}),l("ics",()=>{let o=s.event(e);it([o],`${g[o.type].label}-${o.date}.ics`,Le.appName)}),l("del",()=>bt(e,a))}async function bt(a,e){let i=s.event(a),r=[a];if(i.seriesId){let n=s.state.events.filter(d=>d.seriesId===i.seriesId&&d.date>=i.date).map(d=>d.id);if(n.length>1){let d=await V({title:`Excluir ${N()} repetido`,bodyHtml:ie(s.state.events.filter(b=>b.seriesId===i.seriesId&&b.date>=i.date).sort((b,p)=>b.date<p.date?-1:1)),options:[{label:"S\xF3 este",value:"one",danger:!0},{label:`Este e os pr\xF3ximos (${n.length})`,value:"next",danger:!0}]});if(!d)return;d==="next"&&(r=n)}else if(!await F({title:`Excluir este ${N()}?`,ok:"Excluir",danger:!0}))return}else if(!await F({title:`Excluir este ${N()}?`,text:s.team.length>1?"Ele some da agenda de todos.":"Ele some da sua agenda.",ok:"Excluir",danger:!0}))return;let t=r.map(n=>s.event(n)).filter(Boolean),l=window.__motion,o=l&&l.guardar([...document.querySelectorAll("#view .ecard")].find(n=>n.dataset.id===a)),c=await s.removeMany("events",r,{via:t.length>1?"lote":"manual"});l&&!s.event(a)&&l.excluido(o),e&&e.close(),le(c,r.length>1?`${r.length} ${N()}s exclu\xEDdos`:`${ce()} exclu\xEDdo`)}function Ce({id:a=null,date:e=null,companyId:i=null,type:r=null,time:t=null,assignees:l=null,title:o="",duration:c=null,atendimento:n=""}={}){let d=a?s.event(a):null;if(d&&!s.canEdit("events",d)){s._denied("events",d);return}let b=s.companiesSorted(),p=r||(J.includes("feed")?"feed":J[0]),v=d?JSON.parse(JSON.stringify(d)):{id:z("e_"),type:p,companyId:i||B.monthCompany||(b.length===1?b[0].id:null),title:o||"",date:e||(B.tab==="mes"?B.monthSel:B.date)||x(),time:t||g[p].best[0]||"12:00",duration:c||(["shoot","meeting","work","other"].includes(g[p].kind)?g[p].dur:null),...n?{atendimento:n}:{},assignees:l||(B.person!=="all"?[B.person]:s.me?[s.me]:[]),location:"",description:"",internalNote:"",reminder:30,visibleToClient:g[p].client,status:"pendente"};if(!d&&!t&&!A()){let S=ne(v,{limit:6}).map(I=>I.time).sort();if(S.length)v.time=S[0];else if(v.date===x()){let I=Math.ceil((je()+30)/30)*30;I<1440&&(v.time=K(I))}}let k=d?JSON.parse(JSON.stringify(d)):null,y={mode:"none",until:E(v.date,28)},$=M({className:"sheet--tall",html:$t(v,!!d,y),onMount:S=>Et(S,v,k,y)});if(!d&&!n){let S=document.createElement("button");S.type="button",S.className="btn",S.textContent="Agendar pelo WhatsApp",S.onclick=()=>{$.close(),Se({revisar:Ce})},$.el.querySelector("form")?.prepend(S)}return $}function De(a,e){let i=(a.assignees||[]).includes(e.id);return a.notifyPartner===!1?i?`Sem aviso agora. Como ${e.name} \xE9 respons\xE1vel, ele ainda recebe os lembretes do hor\xE1rio.`:`${e.name} n\xE3o recebe aviso nem lembretes deste evento. Fica s\xF3 na agenda.`:`${e.name} recebe o aviso de que voc\xEA marcou e os lembretes do hor\xE1rio.`}var N=()=>A()?"evento":"compromisso",ce=()=>A()?"Evento":"Compromisso",de=()=>s.team.length<2,ht=()=>de()?"s\xF3 voc\xEA v\xEA":`s\xF3 ${s.team.length>2?"a equipe":"voc\xEAs"} veem`,re=a=>["shoot","meeting","work","other"].includes(g[a].kind),ee=a=>["shoot","meeting"].includes(g[a].kind);function $t(a,e,i){let r=s.companiesSorted();return`
  ${j(e?`Editar ${N()}`:`Novo ${N()}`,{left:'<button class="btn-text" data-close>Cancelar</button>',right:'<button type="button" hidden data-save>Salvar</button>'})}
  <form class="form form--fm" data-editor onsubmit="return false">
    ${e||(()=>{try{return localStorage.getItem("lembra.ajd.ev")==="1"}catch{return!1}})()?"":at()}
    <div class="fgroup">
      <label class="flabel" for="f-title">T\xEDtulo</label>
      <input id="f-title" class="input" name="title" value="${u(a.title)}" placeholder="${u(g[a.type].placeholder)}" autocomplete="off" maxlength="120">
    </div>
    <div class="fgroup row2 evdh">
      <div><label class="flabel" for="f-date">${m("calendar",13)} Dia</label><label class="evdate"><span data-datetxt>${u(Ae(a.date))}</span><input id="f-date" class="input" type="date" name="date" value="${a.date}" required aria-label="Dia"></label></div>
      <div><label class="flabel" for="f-time">${m("clock",13)} Hor\xE1rio</label><input id="f-time" class="input" type="time" name="time" value="${a.time||""}" step="300"></div>
    </div>
    <div class="fgroup">
      <label class="flabel">O que \xE9?</label>
      <div class="typegrid${J.indexOf(a.type)>3?" is-all":""}" data-typegrid>
        ${J.map((t,l)=>`<button type="button" class="typebtn tbadge--${t}${a.type===t?" is-on":""}"${Fe(t)} data-type="${t}">${m(g[t].icon,20)}<span>${g[t].label}</span></button>`).join("")}
      </div>
    </div>

    <div class="fgroup">
      <label class="flabel">${C()}${A()?"":' <em class="tag">opcional</em>'}</label>
      <div class="cogrid">
        ${r.map(t=>`<button type="button" class="cobtn${a.companyId===t.id?" is-on":""}" style="--cc:${t.color}" data-company="${t.id}">${T(t,26,7)}<span>${u(t.name)}</span></button>`).join("")}
        <button type="button" class="cobtn cobtn--add" data-newco>${m("plus",18)}<span>${Y()} ${C(!1,!0)}</span></button>
      </div>
    </div>

    ${J.some(t=>g[t].kind==="post")||g[a.type].kind==="post"?`<div class="fgroup" data-when="net" ${g[a.type].kind==="post"?"":"hidden"}>
      <label class="flabel">Onde vai postar?</label>
      <div class="netgrid">${Ve.map(t=>{let l=Ke(t);return l?`<button type="button" class="netbtn${(a.platform||"instagram")===t?" is-on":""}" data-net="${t}"><span class="pf" style="width:22px;height:22px">${l.svg}</span><span>${u(l.name.replace(" (Twitter)",""))}</span></button>`:""}).join("")}</div>
    </div>`:""}


    <div class="fgroup" data-when="duration" ${re(a.type)?"":"hidden"}>
      <label class="flabel" for="f-dur">Dura\xE7\xE3o</label>
      <select id="f-dur" class="input" name="duration">
        ${We.map(t=>`<option value="${t}"${(a.duration||g[a.type].dur)===t?" selected":""}>${ue(t)}</option>`).join("")}
      </select>
    </div>

    <div data-hint></div>

    <div class="fgroup"${de()?" hidden":""}>
      <label class="flabel">Quem vai fazer?</label>
      <div class="whogrid">
        ${s.team.map(t=>`<button type="button" class="whobtn${(a.assignees||[]).includes(t.id)?" is-on":""}" style="--mc:${t.color}" data-who="${t.id}">${se(t.id,30)}<span>${u(t.name)}</span><i class="whobtn__check">${m("check",14)}</i></button>`).join("")}
      </div>
      <p class="fhelp">${s.team.length>2?"Marque todos que v\xE3o juntos.":"Marque os dois se forem juntos."}</p>
      ${s.team.filter(t=>t.id!==s.me).map(t=>`<label class="list__row notifyrow"><span><b>${m("bell",15)} Avisar ${t.name==="Matheus"||t.name==="Henrique"?"o ":""}${u(t.name)}</b><small data-notifyhelp>${De(a,t)}</small></span><input type="checkbox" class="switch" name="notifyPartner" ${a.notifyPartner!==!1?"checked":""}></label>`).join("")}
    </div>

    <div class="fgroup" data-when="location" ${ee(a.type)?"":"hidden"}>
      <label class="flabel" for="f-loc">Local</label>
      <input id="f-loc" class="input" name="location" value="${u(a.location||"")}" placeholder="Endere\xE7o ou nome do lugar" autocomplete="off">
      <button type="button" class="btn-text btn-text--sm" data-useaddr hidden>${m("pin",14)} Usar o endere\xE7o cadastrado</button>
    </div>

    <div class="fgroup">
      <label class="flabel" for="f-desc">${u(q.form.desc[0])}${q.clientLike?` <em class="tag">${m("eye",12)} o cliente v\xEA este texto no link dele</em>`:""}</label>
      <textarea id="f-desc" class="input" name="description" rows="3" placeholder="${u(q.form.desc[1])}">${u(a.description||"")}</textarea>
    </div>
    ${et()}
    <div class="fgroup">
      <label class="flabel" for="f-note">${u(q.form.note[0])} <em class="tag tag--note">${m("eyeoff",12)} ${ht()}</em></label>
      <textarea id="f-note" class="input" name="internalNote" rows="2" placeholder="${u(q.form.note[1])}">${u(a.internalNote||"")}</textarea>
    </div>

    <div class="list">
      <label class="list__row"><span>${m("bell",18)} Lembrete</span>
        <select name="reminder">${be.map(t=>`<option value="${t.v}"${(a.reminder??30)===t.v?" selected":""}>${t.label}</option>`).join("")}</select>
      </label>
      ${e?"":`<label class="list__row"><span>${m("repeat",18)} Repetir</span>
        <select name="repeat">${ae.map(t=>`<option value="${t.v}"${i.mode===t.v?" selected":""}>${t.label}</option>`).join("")}</select>
      </label>
      <label class="list__row" data-when="until" hidden><span>${m("calendar",18)} At\xE9</span>
        <input type="date" name="until" value="${i.until}">
      </label>`}
      <label class="list__row"${q.clientLike?"":" hidden"}><span>${m("eye",18)} Aparece no link do cliente</span>
        <input type="checkbox" class="switch" name="visibleToClient" ${a.visibleToClient!==!1?"checked":""}>
      </label>
      ${e?`<label class="list__row"><span>${m("check",18)} Status</span>
        <select name="status">${fe.map(t=>`<option value="${t}"${a.status===t?" selected":""}>${ve[t].label}</option>`).join("")}</select>
      </label>`:""}
    </div>

    ${e?`<button type="button" class="btn btn--danger-soft btn--block" data-delete>${m("trash",18)} Excluir ${N()}</button>`:""}
    <div class="form__spacer"></div>
    <button type="button" class="btn btn--primary fm-save" data-save2>${m("check",18)} Salvar</button>
  </form>`}var St=["Dom","Seg","Ter","Qua","Qui","Sex","S\xE1b"],xt=["jan","fev","mar","abr","mai","jun","jul","ago","set","out","nov","dez"];function Ae(a){if(!a)return"Escolher";let e=new Date(`${a}T12:00`);return`${St[e.getDay()]}, ${e.getDate()} ${xt[e.getMonth()]}`}function Et(a,e,i,r){let t=a.el,l=t.querySelector("[data-editor]"),o=f=>t.querySelector(f);i||st(t,l);let c=tt(t,l.title,e.levar||[]),n=()=>{let f=o("[data-hint]");f.innerHTML=qt(e,!i),f.querySelectorAll("[data-settime]").forEach(h=>h.onclick=()=>{e.time=h.dataset.settime,l.time.value=e.time,n()}),f.querySelectorAll("[data-setwho]").forEach(h=>h.onclick=()=>{e.assignees=[h.dataset.setwho],t.querySelectorAll("[data-who]").forEach(w=>w.classList.toggle("is-on",e.assignees.includes(w.dataset.who))),n()})},d=()=>{t.querySelector('[data-when="duration"]').hidden=!re(e.type);let f=t.querySelector('[data-when="net"]');f&&(f.hidden=g[e.type].kind!=="post"),t.querySelector('[data-when="location"]').hidden=!ee(e.type);let h=s.company(e.companyId),w=o("[data-useaddr]");w.hidden=!(h&&h.address&&l.location.value!==h.address);let P=t.querySelector('[data-when="until"]');P&&(P.hidden=r.mode==="none")};t.querySelectorAll("[data-type]").forEach(f=>f.onclick=()=>{let h=e.type;if(e.type=f.dataset.type,t.querySelectorAll("[data-type]").forEach(w=>w.classList.toggle("is-on",w===f)),l.title.placeholder=g[e.type].placeholder,(!i||h!==e.type)&&(e.duration=re(e.type)?g[e.type].dur:null,l.duration.value=String(g[e.type].dur),i||(e.visibleToClient=g[e.type].client,l.visibleToClient.checked=e.visibleToClient)),ee(e.type)&&!l.location.value){let w=s.company(e.companyId);w?.address&&(l.location.value=w.address,e.location=w.address)}d(),n()}),t.querySelectorAll("[data-company]").forEach(f=>f.onclick=()=>{e.companyId=f.dataset.company,t.querySelectorAll("[data-company]").forEach(w=>w.classList.toggle("is-on",w===f));let h=s.company(e.companyId);ee(e.type)&&h?.address&&!l.location.value&&(l.location.value=h.address,e.location=h.address),d()}),o("[data-newco]").onclick=()=>{Ee(null,f=>{e.companyId=f.id,p(),a.set($t(e,!!i,r))})},t.querySelectorAll("[data-who]").forEach(f=>f.onclick=()=>{let h=f.dataset.who;e.assignees=e.assignees.includes(h)?e.assignees.filter(D=>D!==h):[...e.assignees,h],f.classList.toggle("is-on",e.assignees.includes(h)),n();let w=t.querySelector("[data-notifyhelp]"),P=s.team.find(D=>D.id!==s.me);w&&P&&(w.textContent=De(e,P))});let b=t.querySelector('input[name="notifyPartner"]');b&&(b.onchange=()=>{e.notifyPartner=b.checked;let f=t.querySelector("[data-notifyhelp]"),h=s.team.find(w=>w.id!==s.me);f&&h&&(f.textContent=De(e,h))}),o("[data-useaddr]").onclick=()=>{let f=s.company(e.companyId);l.location.value=f.address,e.location=f.address,d()},t.querySelectorAll("[data-net]").forEach(f=>f.onclick=()=>{e.platform=f.dataset.net,t.querySelectorAll("[data-net]").forEach(h=>h.classList.toggle("is-on",h===f))});let p=()=>{e.title=rt(l.title.value.trim(),e.type),g[e.type].kind==="post"&&!e.platform&&(e.platform="instagram"),g[e.type].kind!=="post"&&(e.platform=null),e.date=l.date.value,e.time=l.time.value||"",e.duration=re(e.type)?Number(l.duration.value):null,e.location=ee(e.type)?l.location.value.trim():"",e.description=l.description.value.trim(),e.internalNote=l.internalNote.value.trim(),e.levar=c().map(f=>({...f,ok:!!(i?.levar||[]).find(h=>h.t===f.t)?.ok})),e.reminder=Number(l.reminder.value),e.visibleToClient=l.visibleToClient.checked,l.status&&(e.status=l.status.value),l.repeat&&(r.mode=l.repeat.value),l.until&&(r.until=l.until.value)};l.addEventListener("input",()=>{p(),d()}),l.addEventListener("change",()=>{p(),d(),n()});let v=o("[data-delete]");v&&(v.onclick=()=>bt(e.id,null).then(()=>!s.event(e.id)&&a.close())),o("[data-save]").onclick=async()=>{if(p(),!k){if(!e.companyId&&A()){_("Escolha a empresa"),t.querySelector(".cogrid").scrollIntoView({behavior:"smooth",block:"center"});return}if(!e.date)return _("Escolha o dia");if(de()&&s.me&&!e.assignees.length&&(e.assignees=[s.me]),!(!e.assignees.length&&!await F({title:"Ningu\xE9m respons\xE1vel?",text:`Este ${N()} ficar\xE1 sem respons\xE1vel. Deseja salvar assim mesmo?`,ok:"Salvar assim"}))&&!k){k=!0;try{await y()}finally{k=!1}}}};let k=!1,y=async()=>{if(i){if(["date","time","duration","type","assignees","companyId"].some(h=>JSON.stringify(e[h])!==JSON.stringify(i[h]))&&!await Ie(e,!1,a,L))return;await It(e,i)}else if(r.mode!=="none"){let f=Dt(e.date,r),h=f.filter(D=>Z({...e,date:D},{isNew:!0}).some(R=>R.level==="block")),w=f;if(h.length){let D=await V({title:`${h.length} de ${f.length} datas j\xE1 t\xEAm compromisso nesse hor\xE1rio`,text:h.slice(0,6).map(R=>G(R)).join(" \xB7 ")+(h.length>6?" \u2026":""),options:[{label:`Criar s\xF3 nas ${f.length-h.length} datas livres`,value:"free",primary:!0},{label:"Criar em todas mesmo assim",value:"all"}]});if(!D)return;if(D==="free"&&(w=f.filter(R=>!h.includes(R))),!w.length)return _("Nenhuma data livre")}let P=z("s_");await s.upsertMany("events",w.map((D,R)=>({...e,id:R===0?e.id:z("e_"),date:D,seriesId:P})),{activity:{notifyPartner:e.notifyPartner,kind:"series",count:w.length,label:`${g[e.type].label} ${ae.find(D=>D.v===r.mode)?.label.toLowerCase()||""} \xE0s ${W(e.time)}`,sample:{companyId:e.companyId,date:w[0]}}}),a.close(),ye("evento",{titulo:`${w.length} ${N()}s marcados!`,texto:`${ae.find(D=>D.v===r.mode)?.label||""}${e.time?" \xB7 "+W(e.time):""}`.replace(/^ · /,"")});return}else{if(!await Ie(e,!0,a,L))return;await s.upsert("events",{...e}),a.close(),ye("evento",{titulo:`${ce()} marcado!`,texto:`${e.title||g[e.type]?.label||""} \xB7 ${G(e.date)}${e.time?" \xB7 "+W(e.time):""}. Eu te lembro na hora certa.`});return}a.close()};try{localStorage.setItem("lembra.ajd.ev","1")}catch{}let $=o("[data-vermais]");$&&($.onclick=()=>{o("[data-typegrid]").classList.add("is-all"),$.remove()});let S=o("[data-save2]");S&&(S.onclick=()=>o("[data-save]")?.click());let I=o("#f-date"),O=o("[data-datetxt]");I&&O&&I.addEventListener("change",()=>{O.textContent=Ae(I.value)});function L(){l.time.value=e.time||"",l.date.value=e.date;{let f=o("[data-datetxt]");f&&(f.textContent=Ae(e.date))}t.querySelectorAll("[data-who]").forEach(f=>f.classList.toggle("is-on",e.assignees.includes(f.dataset.who))),d(),n()}d(),n()}function qt(a,e){if(!a.date)return"";let i=Z(a,{isNew:e}),r=i.filter(v=>v.level==="block"),t=i.filter(v=>v.level==="warn"),l=i.filter(v=>v.level==="info"),o=ne(a,{limit:4}),c=we(a),n=(a.assignees||[]).length===1?a.assignees[0]:null,d=r.length&&n?s.team.find(v=>v.id!==n&&c.includes(v.id)):null,b=g[a.type],p=v=>`<li class="issue issue--${v.level}">${m(v.level==="block"?"alert":v.level==="warn"?"flag":v.code==="partner"?"user":"bulb",15)}<div><strong>${u(v.title)}</strong><p>${u(v.text)}</p></div></li>`;return`
  <section class="assist">
    <header class="assist__head">${m("sparkle",16)} Assistente</header>
    ${i.length?`<ul class="issues">${[...r,...t,...l].map(p).join("")}</ul>`:a.time?`<p class="assist__ok">${m("check",15)} Hor\xE1rio livre para ${u(oe(a.assignees))}, sem conflitos.</p>`:""}
    ${d?`<button type="button" class="tchip tchip--wide" data-setwho="${d.id}">${se(d.id,18)} Passar para ${u(d.name)} (est\xE1 livre)</button>`:""}
    <div class="assist__sugg">
      <p>${u(b.tip)}</p>
      ${o.length?`<div class="hintbox__times">${o.map(v=>`<button type="button" class="tchip${a.time===v.time?" is-on":""}" data-settime="${v.time}">${W(v.time)}${v.peak?"<small>pico</small>":"<small>livre</small>"}</button>`).join("")}</div>`:`<p class="muted">Nenhum hor\xE1rio livre nesse dia${(a.assignees||[]).length?" para "+u(oe(a.assignees)):""}. Tente outro dia${s.team.length>1?" ou outra pessoa":""}.</p>`}
    </div>
  </section>`}async function Ie(a,e,i,r){let l=Z(a,{isNew:e}).filter(p=>p.level==="block");if(!l.length)return!0;let o=ne(a,{limit:2}),c=(a.assignees||[]).length===1?a.assignees[0]:null,n=c&&s.team.find(p=>p.id!==c&&we(a).includes(p.id)),d=[...o.map(p=>({label:`Mudar para ${W(p.time)} (livre)`,value:"time:"+p.time,primary:!0})),...n?[{label:`Passar para ${n.name} (est\xE1 livre)`,value:"who:"+n.id,primary:!o.length}]:[],{label:"Marcar mesmo assim",value:"force"}],b=await V({title:l[0].code==="duplicate"?"Isso j\xE1 est\xE1 na agenda":"J\xE1 tem compromisso nesse hor\xE1rio",bodyHtml:`<ul class="issues issues--dialog">${l.map(p=>`<li class="issue issue--block">${m("alert",15)}<div><strong>${u(p.title)}</strong><p>${u(p.text)}</p></div></li>`).join("")}</ul>`,options:d});return b?b==="force"?!0:(b.startsWith("time:")&&(a.time=b.slice(5)),b.startsWith("who:")&&(a.assignees=[b.slice(4)]),r(),Ie(a,e,i,r)):!1}async function Ct(a,e){let i={...a,...e},r=Z(i).filter(l=>l.level==="block");return r.length?await V({title:"J\xE1 tem compromisso nesse hor\xE1rio",bodyHtml:`<ul class="issues issues--dialog">${r.map(l=>`<li class="issue issue--block">${m("alert",15)}<div><strong>${u(l.title)}</strong><p>${u(l.text)}</p></div></li>`).join("")}</ul>`,options:[{label:"Mover mesmo assim",value:"force",primary:!0}]})==="force":!0}function Dt(a,e){let i=[],r=a,t=e.until&&e.until>=a?e.until:E(a,28);for(;r<=t&&i.length<150;){let l=U(r).getDay();(e.mode==="daily"||e.mode==="weekdays"&&l>=1&&l<=5||e.mode==="weekly"&&U(r).getDay()===U(a).getDay())&&i.push(r),r=E(r,1)}return i}var At=["type","companyId","title","time","duration","assignees","location","description","internalNote","levar","reminder","visibleToClient"];async function It(a,e){let i=At.filter(r=>JSON.stringify(a[r])!==JSON.stringify(e[r]));if(a.seriesId&&i.length){let r=s.state.events.filter(t=>t.seriesId===a.seriesId&&t.date>e.date);if(r.length){let t=await V({title:`${ce()} repetido`,text:"Aplicar as altera\xE7\xF5es a quais eventos?",options:[{label:"S\xF3 a este",value:"one",primary:!0},{label:`A este e aos pr\xF3ximos (${r.length+1})`,value:"next"}]});if(!t)return;if(t==="next"){let l=Object.fromEntries(i.map(o=>[o,a[o]]));await s.upsertMany("events",[{...a},...r.map(o=>({...o,...l}))],{activity:{kind:"series-edit",count:r.length+1,label:`${g[a.type].label} \xB7 a partir de ${a.date.slice(8)}/${a.date.slice(5,7)}`,sample:{companyId:a.companyId,date:a.date}}}),_("S\xE9rie atualizada");return}}}await s.upsert("events",{...a}),_("Altera\xE7\xF5es salvas")}export{ta as a,aa as b,Ee as c,Da as d,Ce as e,Ae as f,Ct as g};
