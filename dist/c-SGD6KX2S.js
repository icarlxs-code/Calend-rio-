import{k as ea}from"./c-Q6KRVG6I.js";import{a as ra}from"./c-URZV3BSV.js";import{c as oa,d as ta}from"./c-G22Q2O6G.js";import{j as la}from"./c-R2QR7FQ5.js";import{e as R,g as B}from"./c-LQ4M56HE.js";import{a as sa,b as na}from"./c-36H6Q4WG.js";import{a as M}from"./c-52NZASJU.js";import{d as ca,h as da}from"./c-BRDPGTIP.js";import{a as O,d as ia}from"./c-KPLBPISJ.js";import{a as aa}from"./c-GWNG4O7L.js";import{a as Z}from"./c-Y6TBAVIU.js";import{a as z}from"./c-4GYPFIYF.js";import{a as ma,d as L,e as E,f as pa,g as ua,j as C,m as ba,n as ha,o as va}from"./c-RDGRN5YF.js";import{a as X}from"./c-OY2IRLUI.js";import{a as I}from"./c-N3NX4NCW.js";import{d as w,v as m,w as x,x as Y}from"./c-75G4J6M7.js";import{g as o}from"./c-PSORBNLN.js";import{a as p}from"./c-B32XDX4T.js";import{b as n}from"./c-WGNT4T5J.js";import{D as r,K as y,d as j,e as W,o as G}from"./c-7KKRMCSM.js";import{a as _,b as q,c as g,f as $,g as Q,l as K,w as J}from"./c-5H5Q2ICE.js";import{f as D}from"./c-YAIIYYLW.js";import{d as f}from"./c-MG3QOFOA.js";f();f();var fa=(a,e)=>{try{return a()}catch{return e}};function ga({pessoal:a=!1,n:e=0,nTxt:s=""}={}){let t=o.member(o.me),d=fa(ca,null),i=fa(da,{days:0}),l=t?.name||"Voc\xEA",c=o.user?.email||(a?"S\xF3 voc\xEA v\xEA o Pessoal":"Neste celular");return`<section class="aj2" aria-label="Seu perfil">
    <div class="aj2__top">
      <button class="aj2__av" data-action="profile" aria-label="Perfil e conquistas">${t?w(t.id,64):`<span class="aj2__ini">${n("user",28)}</span>`}</button>
      <div class="aj2__id"><b>${r(l)}</b><small>${r(c)}</small></div>
      ${o.solo?`<button class="aj2__ed" data-action="edit-profile">${n("edit",15)} Editar</button>`:""}
    </div>
    <div class="aj2__stats">
      ${d?`<button class="aj2__st" data-action="profile"><span>N\xEDvel</span><b>${d.level}</b><i class="l-xp"><i style="width:${Math.round(d.pct*100)}%"></i></i></button>`:""}
      <button class="aj2__st" data-action="profile"><span>Sequ\xEAncia</span><b>${i.days||0}<small> ${i.days===1?"dia":"dias"}</small></b></button>
      <div class="aj2__st"><span>${r(s||(a?"Guardados":"Na agenda"))}</span><b>${e}</b></div>
    </div>
  </section>`}var Sa=[[/avisos no celular|^notifica/i,"#FF9500","Lembretes, resumo do dia e mensagens"],[/uso de hoje/i,"#FFB800","Quanto do assistente voc\xEA j\xE1 usou hoje"],[/ícone próprio/i,"#FF2D55","O Pessoal como se fosse outro app"],[/privacidade/i,"#8E8E93","Quem consegue ver o que voc\xEA anota"],[/sua conta|quem está usando/i,"#0A84FF","Seu acesso e os aparelhos conectados"],[/assistente/i,"#5856D6","O que o assistente faz por voc\xEA"],[/calendário do iphone/i,"#FF3B30","Alarmes no app Calend\xE1rio do celular"],[/sincroniza/i,"#30B0C7","Se tudo est\xE1 salvo na nuvem"],[/instalar/i,"#34C759","\xCDcone na Tela de In\xEDcio e avisos"],[/melhores horários/i,"#E0A800","Os hor\xE1rios que costumam render mais"],[/dados e backup/i,"#5AC8FA","Baixar ou trazer de volta uma c\xF3pia"],[/versão/i,"#636366","Qual Lembra est\xE1 neste celular"],[/aparência/i,"#AF52DE","Claro, escuro e sons"],[/dia de trabalho/i,"#FF9F0A","Expediente, almo\xE7o e folgas"],[/seu plano/i,"#17A35C","Assinatura e o que est\xE1 liberado"]];function Va(a){a.querySelectorAll(".page .acc > .block__title").forEach(e=>{if(e.dataset.aj2)return;e.dataset.aj2="1";let s=e.querySelector(":scope > .ic:first-child"),t=[...e.childNodes].filter(c=>c.nodeType===3).map(c=>c.textContent).join(" ").trim(),d=Sa.find(([c])=>c.test(t));if(s){let c=document.createElement("span");c.className="aj2-ic",c.style.setProperty("--c",d?d[1]:"#8E8E93"),s.replaceWith(c),c.append(s)}[...e.childNodes].filter(c=>c.nodeType===3&&c.textContent.trim()).forEach(c=>c.remove());let i=document.createElement("span");i.className="aj2-tx",i.innerHTML=`<b>${r(t)}</b>${d?`<small>${r(d[2])}</small>`:""}`;let l=e.querySelector(":scope > .ic:last-child");l?l.before(i):e.append(i)})}f();var qa=()=>!!o.user&&!!p.adminEmail&&(o.user.email||"").toLowerCase()===p.adminEmail.toLowerCase(),H=()=>o.mode==="cloud"&&ma()&&qa()?'<div class="list" data-usage><div class="list__row"><span><small>Conferindo o uso de hoje\u2026</small></span></div></div>':"";async function $a(a=document){let e=a.querySelector("[data-usage]");if(!e)return;let s=null;try{s=await ua("/usage",{})}catch{s=null}if(!e.isConnected)return;if(!s||!s.ok){e.innerHTML='<div class="list__row"><span><small>N\xE3o deu para conferir agora.</small></span></div>';return}let t=(i,l,c="")=>`<div class="list__row"><span><b>${r(i)}</b>${c?`<small>${r(c)}</small>`:""}</span><strong>${r(String(l))}</strong></div>`,d=s.lembretes+s.pessoais+s.amigo.sent+s.coach.sent;e.innerHTML=[t("Avisos enviados hoje",d,"tudo gr\xE1tis e sem limite pr\xE1tico"),t("Lembretes de trabalho",s.lembretes,'hor\xE1rios, "J\xE1 postou?" e atrasos'),t("Lembretes pessoais",s.pessoais),t("Mensagens de \xE2nimo, \xE1gua e vers\xEDculos",s.amigo.sent,`${s.amigo.ai} escritas pela IA`),t("Dicas do trabalho",s.coach.sent,`${s.coach.ai} escritas pela IA`),t("IA gr\xE1tis usada hoje",`${s.iaPercent}%`,s.iaPercent>=90?"quase no limite: as mensagens seguem, com textos prontos":"a cota renova todo dia")].join("")}f();var A=0,_a=(a=600)=>(A=Math.max(A,Date.now()+a),A),Xa=()=>A,Za=()=>Date.now()<A;f();var T=a=>_[q[a]||"outro"]?.label||"Compromisso",wa=(a=3)=>q.slice(0,a).map(e=>_[e]?.label.toLowerCase()).join(", "),U="pauta.onboarded",N="pauta.notifyAskedAt";function le(){if(!localStorage.getItem(U))return V(o.solo?["notify","done"]:o.me?["welcome","notify","done"]:["welcome","who","notify","done"]);if(!o.me&&o.mode==="local")return V(["who"]);let e=Number(localStorage.getItem(N)||0);if(y()&&L()==="default"&&Date.now()-e>3*864e5)return V(["notify"])}function k(a,e,s="agora"){return`<div class="nprev">
    <img src="icons/icon-192.png" alt="">
    <div><div class="nprev__top"><b>${r(p.appName.toUpperCase())}</b><span>${r(s)}</span></div>
    <strong>${r(a)}</strong><p>${r(e)}</p></div>
  </div>`}function xa(a,e,s){let t=o.member(o.me),d=o.team.find(l=>l.id!==o.me)||o.team[1]||o.team[0],i=s>1?`<div class="ob__dots">${Array.from({length:s},(l,c)=>`<i class="${c===e?"is-on":""}"></i>`).join("")}</div>`:"";return a==="welcome"?`<div class="ob__art"><img class="ob__icon" src="icons/icon-512.png" alt=""></div>
      <h1>Bem-vindo ao ${r(p.appName)}</h1>
      <p>Eu lembro de tudo por voc\xEA: trabalho, estudos e vida pessoal, num lugar s\xF3.</p>
      ${i}
      <button class="btn btn--primary btn--block" data-next>Come\xE7ar</button>`:a==="who"?`<div class="ob__art ob__art--sm">${n("user",34)}</div>
      <h1>Quem vai usar este celular?</h1>
      <p>Assim o app sabe de quem s\xE3o os lembretes e avisa o parceiro quando voc\xEA marcar algo.</p>
      <div class="whogrid ob__who">${o.team.map(l=>`<button class="whobtn${o.me===l.id?" is-on":""}" style="--mc:${l.color}" data-me="${l.id}">${w(l.id,36)}<span>${r(l.name)}</span><i class="whobtn__check">${n("check",14)}</i></button>`).join("")}</div>
      ${i}
      <button class="btn btn--primary btn--block" data-next ${o.me?"":"disabled"}>Continuar</button>`:a==="notify"?$()?`<div class="ob__previews">
        ${k("Daqui a 2h: Reels \xB7 Caf\xE9 Aroma","18h \u2014 postar o Reels \u201CBastidores\u201D","agora")}
        ${k(`${d?.name||"Sua equipe"} marcou para voc\xEA`,"Story \xB7 Caf\xE9 Aroma \u2014 amanh\xE3, 16h","h\xE1 2 min")}
        ${k(`Bom dia, ${t?.name||"voc\xEA"}! Seu dia hoje`,"5 tarefas \xB7 primeira: 11h30 Feed \xB7 Studio Fit","8:00")}
      </div>
      <h1>Nunca mais esque\xE7a um post</h1>
      <p>Lembretes 2h e 30 min antes de cada post, aviso na v\xE9spera das capta\xE7\xF5es, cobran\xE7a se algo ficou para tr\xE1s e aviso quando o parceiro marcar algo para voc\xEA.</p>
      <div data-notify-msg></div>
      ${i}
      <button class="btn btn--primary btn--block" data-enable>${n("bell",18)} Ativar notifica\xE7\xF5es</button>`:`<div class="ob__previews">
        ${k(`Daqui a 1h: ${T(0)}`,`14h \u2014 ${T(0).toLowerCase()} marcada na sua agenda`,"agora")}
        ${k(`${_[q[0]]?.ask||"J\xE1 fez?"} ${T(0)}`,"Se j\xE1 resolveu, toque e marque como feito \u2713","14:00")}
        ${k(`Bom dia, ${t?.name||""}! Seu dia hoje`,`4 compromissos \xB7 primeiro: 8h ${T(1)}`,"7:20")}
      </div>
      <h1>Nunca mais esque\xE7a um compromisso</h1>
      <p>Avisos antes de cada ${r(wa(2))}, uma pergunta na hora exata e cobran\xE7a se algo ficar para tr\xE1s.</p>
      <div data-notify-msg></div>
      ${i}
      <button class="btn btn--primary btn--block" data-enable>${n("bell",18)} Ativar notifica\xE7\xF5es</button>`:`<div class="ob__art ob__art--ok">${n("check",40)}</div>
    <h1>Tudo pronto${t?", "+r(t.name):""}!</h1>
    <ul class="ob__tips">
      <li>${n("plus",18)}<span>Toque no <b>+</b> para marcar ${$()?"posts, capta\xE7\xF5es e reuni\xF5es":r(wa(3))}.</span></li>
      <li>${n("sparkle",18)}<span>O <b>Assistente</b> avisa conflitos e ${$()?"sugere os melhores hor\xE1rios":"marca as coisas por voc\xEA: \xE9 s\xF3 escrever"}.</span></li>
      ${$()?`<li>${n("link",18)}<span>Em <b>Empresas</b>, mande para cada cliente o link do cronograma dele.</span></li>`:`<li>${n(g.entity.icon,18)}<span>Em <b>${r(K(!0))}</b>, organize ${r(g.entity.hint||"seus compromissos por grupo")}.</span></li>`}
    </ul>
    ${i}
    <button class="btn btn--primary btn--block" data-next>Abrir a agenda</button>`}function V(a){if(document.querySelector(".ob"))return;let e=0,s=document.createElement("div");s.className="ob",s.innerHTML='<div class="ob__card"></div>',document.body.appendChild(s),requestAnimationFrame(()=>s.classList.add("is-in"));let t=s.querySelector(".ob__card"),d=()=>{(a.includes("welcome")||a.includes("done"))&&localStorage.setItem(U,"1"),s.classList.remove("is-in"),setTimeout(()=>s.remove(),400)},i=b=>{if(b>=a.length)return d();e=b,t.classList.remove("is-shown"),setTimeout(()=>{t.innerHTML=xa(a[e],e,a.length),c(),t.classList.add("is-shown")},t.innerHTML?180:0)},l=(b,v="info")=>{let h=t.querySelector("[data-notify-msg]");h&&(h.innerHTML=`<div class="ob__msg ob__msg--${v}">${b}</div>`)},c=()=>{t.querySelectorAll("[data-next]").forEach(h=>h.onclick=()=>i(e+1)),t.querySelectorAll("[data-me]").forEach(h=>h.onclick=()=>{o.setMe(h.dataset.me),t.querySelectorAll("[data-me]").forEach(S=>S.classList.toggle("is-on",S===h)),t.querySelector("[data-next]").disabled=!1});let b=t.querySelector("[data-skip]");b&&(b.onclick=()=>{localStorage.setItem(N,String(Date.now())),i(e+1)});let v=t.querySelector("[data-enable]");v&&(v.onclick=async()=>{if(localStorage.setItem(N,String(Date.now())),E()){l(`<b>Primeiro instale o app.</b> No iPhone, as notifica\xE7\xF5es s\xF3 funcionam pelo \xEDcone da Tela de In\xEDcio:<br>
          1. Toque em ${n("share",14)} <b>Compartilhar</b><br>2. <b>Adicionar \xE0 Tela de In\xEDcio</b><br>3. Abra o ${r(p.appName)} pelo \xEDcone`,"warn"),v.outerHTML='<button class="btn btn--primary btn--block" data-next>Entendi</button>',c();return}v.disabled=!0,v.innerHTML="Aguardando permiss\xE3o\u2026";let h=await C().catch(()=>({ok:!1,reason:"error"}));h.ok?(h.local?l("Ativado neste celular. Para os avisos chegarem com o app fechado e no celular do parceiro, falta ligar o servidor de notifica\xE7\xF5es (Ajustes \u2192 Notifica\xE7\xF5es).","ok"):(l("Pronto! Voc\xEA vai receber uma notifica\xE7\xE3o de teste em instantes.","ok"),import("./c-IOC4POSX.js").then(S=>S.checkup())),v.outerHTML='<button class="btn btn--primary btn--block" data-next>Continuar</button>',t.querySelector("[data-skip]")?.remove(),c()):h.reason==="server"?(l("Permiss\xE3o concedida! O servidor de notifica\xE7\xF5es ainda n\xE3o foi publicado; quando for, este celular \xE9 cadastrado sozinho.","ok"),v.outerHTML='<button class="btn btn--primary btn--block" data-next>Continuar</button>',c()):h.reason==="denied"?(l(`As notifica\xE7\xF5es foram bloqueadas. Para ligar depois: <b>Ajustes do iPhone \u2192 Notifica\xE7\xF5es \u2192 ${r(p.appName)}</b>.`,"warn"),v.outerHTML='<button class="btn btn--primary btn--block" data-next>Continuar</button>',c()):(l("Este aparelho n\xE3o aceita notifica\xE7\xF5es deste app.","warn"),v.disabled=!1,v.innerHTML="Tentar de novo")})};i(0)}function ka(){localStorage.removeItem(U),localStorage.removeItem(N),m("A apresenta\xE7\xE3o aparece na pr\xF3xima abertura")}var ya=()=>!!o.user&&String(o.user.email||"").toLowerCase()===String(p.adminEmail||"").toLowerCase();function Ie(){let a=o.member(o.me),e=o.mode==="cloud",s="Notification"in window&&Notification.permission==="granted";return e&&setTimeout(()=>{Fa(),$a()},0),`
  <header class="hdr">
    <div class="hdr__row"><div class="hdr__titles"><p class="hdr__eyebrow">${r(p.appName)}</p><h1>Ajustes</h1></div></div>
  </header>
  <div class="page">
    ${ga({n:o.state.events.filter(t=>!t.deleted).length})}
    ${o.solo?ja():""}
    <section class="block">
      <div class="glist">
        ${u({cls:"pbig--toPersonal",attrs:'data-action="space" data-space="personal"',ic:"heart",c:"#FF2D55",t:"Modo Pessoal",s:"Anivers\xE1rios, compromissos e listas \u2014 s\xF3 voc\xEA v\xEA"})}
        ${o.team.length>1?u({attrs:'data-action="team-board"',ic:"users",c:"#FF9F0A",t:o.team.length===2?"Minha dupla":"Minha equipe",s:`${o.team.map(t=>r(String(t.name||"").split(" ")[0])).filter(Boolean).join(", ")} \xB7 placar da semana`}):""}
        ${e?Pa():""}
        ${e&&o.solo?u({cls:"pbig--share",attrs:'data-action="share"',ic:"users",c:"#34C759",t:"Agenda compartilhada",s:o.shared?`Voc\xEA est\xE1 na agenda de ${r(o.shared.ownerName)}`:o.billing?.addon?.active?`Plano ${o.billing.addon.plan==="equipe"?"Equipe":"Dupla"} ativo \xB7 convide e gerencie`:"Divida a agenda com s\xF3cio ou equipe \xB7 \xE0 parte"}):""}
        
        ${u({attrs:'data-action="profile"',ic:"crown",c:"#F08140",t:"Perfil e conquistas",s:"Seu n\xEDvel, XP e emblemas"})}
        ${e&&ra()?u({attrs:o.profile?.phoneVerified?"":'data-action="confirm-phone"',ic:"shield",c:o.profile?.phoneVerified?"#34C759":"#0A84FF",t:o.profile?.phoneVerified?"Celular confirmado \u2713":"Confirmar meu celular",s:o.profile?.phoneVerified?r(o.profile.phone||"")+" \xB7 d\xE1 para recuperar a senha por SMS":"Protege a conta e permite recuperar a senha por SMS"}):""}
        ${u({attrs:'data-action="guide"',ic:"sparkles",c:"#5856D6",t:"Como funciona o Lembra",s:"Trabalho e Pessoal em 1 minuto"})}
        ${g.main?"":u({attrs:'data-action="inicio-completo"',ic:"today",c:"#5856D6",t:"In\xEDcio completo",s:ea()?"Ligado \xB7 clima, recados, ranking e mascote no Hoje. Toque para deixar s\xF3 os atendimentos":"Desligado \xB7 o Hoje mostra s\xF3 os atendimentos. Toque para ver clima, recados, ranking e mascote"})}
        ${u({attrs:'data-action="snh-toggle"',ic:"bell",c:"#FF6B1A",t:"Lembra na tela",s:(()=>{try{return localStorage.getItem("lembra.companheiroOff")==="1"}catch{return!1}})()?"Escondido \xB7 toque para ele voltar":"Aparecendo \xB7 arraste ele pra onde quiser"})}
        ${e?u({attrs:'data-action="ia-toggle"',ic:"sparkle",c:"#FF6B1A",t:"Intelig\xEAncia artificial",s:I()===!0?"Ativada \xB7 toque para desativar":I()===!1?"Desativada \xB7 nada \xE9 enviado para a IA":"Ainda n\xE3o decidiu \xB7 toque para ver como funciona"}):""}
        ${e?u({cls:"pbig--privacy",attrs:'data-action="privacy"',ic:"lock",c:"#8E8E93",t:"Privacidade e dados",s:"Termos, baixar ou apagar meus dados"}):""}
        ${e&&o.solo?u({attrs:'data-action="ranking"',ic:"trophy",c:"#FF9F0A",t:"Ranking da semana",s:o.billing?.plan==="monthly"&&o.billing?.tier!=="essencial"?"Ligas semanais \xB7 o n\xBA 1 do m\xEAs ganha o m\xEAs seguinte gr\xE1tis":"Plano Profissional \xB7 ligas e meses gr\xE1tis"}):""}
        ${e?(o.user?.email||"").toLowerCase()===(p.adminEmail||"").toLowerCase()?u({attrs:'data-action="support" data-allow-locked',ic:"headset",c:"#0A84FF",t:"Mensagens de suporte",s:"O que os clientes escreveram \xB7 toque para responder"}):u({attrs:'data-action="support" data-allow-locked',ic:"headset",c:"#0A84FF",t:"Falar com o suporte",s:"Chat com a equipe do Lembra \xB7 respondemos em at\xE9 24h"}):p.supportWhatsapp||p.supportEmail?u({attrs:'data-action="support"',ic:p.supportWhatsapp?"phone":"mail",c:p.supportWhatsapp?"#25D366":"#0A84FF",t:"Ajuda e atendimento",s:p.supportWhatsapp?"Fale com a gente no WhatsApp":"Fale com a gente por e-mail"}):""}
      </div>
    </section>
    <section class="block"><div class="glist">${u({attrs:'data-action="financas"',ic:"cash",c:"#17A35C",t:"Financeiro",s:"Contas, recebimentos por empresa e quanto voc\xEA pode gastar"})}</div></section>
    <section class="block">
      <h2 class="block__title">${n("user",16)} ${e?"Sua conta":"Quem est\xE1 usando este celular?"}</h2>
      ${e?`<div class="card whocard">
            <div class="whocard__top">${a?w(a.id,48):n("user",24)}<div class="whocard__txt"><strong>${r(a?.name||o.user?.email||"")}${ya()?`<span class="vbadge">${n("crown",12)} Propriet\xE1rio</span>`:o.billing?.plan==="lifetime"?`<span class="vbadge">${n("crown",12)} ${o.billing?.founderTeam||o.billing?.comp&&!o.billing?.vip&&p.team.some(t=>(t.email||"").toLowerCase()===(o.user?.email||"").toLowerCase())?"Fundador":"Vital\xEDcio"}</span>`:""}</strong><small>${r(o.user?.email||"")}</small></div></div>
            <div class="whocard__btns">${o.solo?`<button class="btn btn--soft btn--sm" data-action="edit-profile">${n("edit",16)} Editar perfil</button>`:""}
            <button class="btn btn--danger-soft btn--sm" data-action="logout">${n("logout",16)} Sair da conta</button></div></div>`:`<div class="whogrid">${o.team.map(t=>`<button class="whobtn${o.me===t.id?" is-on":""}" style="--mc:${t.color}" data-action="set-me" data-p="${t.id}">${w(t.id,34)}<span>${r(t.name)}</span><i class="whobtn__check">${n("check",14)}</i></button>`).join("")}</div>
           <p class="fhelp">Usado para sauda\xE7\xE3o, \u201CCriado por\u201D e nos lembretes.</p>`}
    </section>

    ${Ca()}

    ${Ia()}

    <section class="block">
      <h2 class="block__title">${n("sparkle",16)} Assistente</h2>
      <div class="card card--row">
        ${n("sparkle",22)}
        <div><strong>Assistente autom\xE1tico ativo</strong><small>Confere conflitos, tempo livre e melhores hor\xE1rios sozinho, sem internet e sem chave.</small></div>
        <button class="btn btn--soft btn--sm" data-action="assistant">Abrir</button>
      </div>
      <p class="fhelp">Para perguntas abertas (ideias, reorganizar a semana), use \u201CPerguntar ao Claude\u201D no Assistente. Abre o Claude com o seu login normal, sem chave de API.</p>
    </section>

    ${Na()}

    <section class="block">
      <h2 class="block__title">${n("calendar",16)} Lembretes no Calend\xE1rio do iPhone</h2>
      <div class="card">
        <p>Envie a agenda para o <b>Calend\xE1rio do iPhone</b> com alarmes. Assim o celular avisa na hora certa, mesmo com o app fechado.</p>
        <div class="btnrow">
          <button class="btn btn--primary btn--sm" data-action="ics" data-who="me" data-days="7">${n("download",16)} Minha semana</button>
          <button class="btn btn--soft btn--sm" data-action="ics" data-who="me" data-days="30">Meus 30 dias</button>
          ${o.team.length>1?`<button class="btn btn--soft btn--sm" data-action="ics" data-who="all" data-days="7">Semana da ${Q()}</button>`:""}
        </div>
        <p class="fhelp">No iPhone, toque em \u201CCalend\xE1rio\u201D ou abra o arquivo baixado e escolha \u201CAdicionar tudo\u201D. Se mudar algo depois, exporte de novo.</p>
      </div>
    </section>

    <section class="block">
      <h2 class="block__title">${n("cloud",16)} Sincroniza\xE7\xE3o</h2>
      <div class="card card--row ${e?"card--ok":"card--warn"}">
        ${n(e?"cloud":"phone",22)}
        <div><strong>${e?"Sincronizado na nuvem":"Salvo s\xF3 neste aparelho"}</strong>
        <small>${e?o.solo?"Sua agenda fica salva na sua conta e aparece igual em qualquer celular em que voc\xEA entrar.":"Sua equipe e os links dos clientes veem tudo em tempo real.":"Para ver a mesma agenda em celulares diferentes, ative a nuvem (gratuito). Veja o guia no README do projeto."}</small></div>
      </div>
    </section>

    ${y()?"":`<section class="block">
      <h2 class="block__title">${n("phone",16)} Instalar como app</h2>
      <div class="card">
        <ol class="steps">
          <li>Abra este endere\xE7o no <b>Safari</b>.</li>
          <li>Toque em ${n("share",15)} <b>Compartilhar</b>.</li>
          <li>Escolha <b>Adicionar \xE0 Tela de In\xEDcio</b>.</li>
        </ol>
        <p class="fhelp">O app abre em tela cheia, como um aplicativo normal.</p>
      </div>
    </section>`}

    ${$()?`<section class="block">
      <h2 class="block__title">${n("bulb",16)} Melhores hor\xE1rios (refer\xEAncia)</h2>
      <div class="card card--flush">
        <ul class="besttimes">
          ${J.map(t=>`<li><span class="tbadge tbadge--${t.type}">${n(_[t.type].icon,13)}${_[t.type].label}</span><span>${r(t.text)}</span></li>`).join("")}
        </ul>
        <p class="fhelp pad">M\xE9dias de mercado. Confiram os Insights do Instagram de cada cliente e ajustem: cada p\xFAblico tem seu hor\xE1rio de pico.</p>
      </div>
    </section>`:""}

    <section class="block">
      <h2 class="block__title">${n("download",16)} Dados e backup</h2>
      <div class="list">
        <button class="list__row" data-action="export">${n("download",18)}<span>Exportar backup (.json)</span>${n("right",16,"muted")}</button>
        <label class="list__row">${n("upload",18)}<span>Importar backup</span><input type="file" accept="application/json,.json" data-action-change="import" hidden>${n("right",16,"muted")}</label>
        ${o.demo?`<button class="list__row" data-action="clear-demo">${n("sparkle",18)}<span>Apagar dados de exemplo</span>${n("right",16,"muted")}</button>`:""}
        <button class="list__row" data-action="lixeira">${n("trash",18)}<span>Lixeira (24 horas)</span>${n("right",16,"muted")}</button>
        <button class="list__row is-danger" data-action="clear-all">${n("trash",18)}<span>Apagar tudo</span>${n("right",16,"muted")}</button>
      </div>
      <p class="fhelp">${o.state.companies.length} empresas \xB7 ${o.state.events.length} eventos \xB7 ${o.state.notes.length} bilhetes</p>
    </section>
    <section class="block">
      <h2 class="block__title">${n("refresh",16)} Vers\xE3o do app</h2>
      <div class="list">
        <div class="list__row list__row--static"><span><b>${r(p.appName)} ${r(O)}</b><small>Atualiza sozinho sempre que voc\xEA abre \xB7 c\xF3digo ${r(ia)}</small></span><span class="verok">${n("check",14)} em dia</span></div>
        <button class="list__row" data-action="whatsnew">${n("sparkles",18)}<span>Novidades desta vers\xE3o</span>${n("right",16,"muted")}</button>
        <button class="list__row" data-action="check-update">${n("refresh",18)}<span>Procurar atualiza\xE7\xE3o agora</span>${n("right",16,"muted")}</button>
      </div>
    </section>
    ${(()=>{let t=e&&(o.user?.email||"").toLowerCase()===(p.adminEmail||"").toLowerCase(),d=e&&(window.__equipe?.perms?.length||window.__equipe?.confirmar);return t||d?`<section class="block aj-adm"><h2 class="block__title">${n("shield",16)} Administra\xE7\xE3o</h2><p class="fhelp">S\xF3 aparece para quem cuida do Lembra.</p><div class="glist">${t?u({attrs:'data-action="admin"',ic:"chart",c:"#0A84FF",t:"Painel do dono",s:"Receita, pessoas e sa\xFAde do app"}):""}${d?u({attrs:'data-action="staff"',ic:"shield",c:"#5856D6",t:"Painel da equipe",s:"N\xFAmeros, suporte, den\xFAncias e equipe (conforme o seu cargo)"}):""}</div></section>`:""})()}
    ${e?`<section class="block">
      <button class="logoutbig" data-action="logout">${n("logout",20)}<span>Sair da conta</span></button>
      <p class="fhelp center">Conectado como ${r(o.user?.email||"")}</p>
    </section>`:""}
    <div class="about">${aa("palavra",{h:22,alt:r(p.appName)})}<small>vers\xE3o ${r(O)} \xB7 sua agenda de trabalho e pessoal</small></div>
  </div>`}var Ea=()=>{try{return localStorage.getItem("lembra.motion")!=="0"}catch{return!0}};function Ca(){let a=na();return`<section class="block">
    <h2 class="block__title">${n("sun",16)} Apar\xEAncia</h2>
    <div class="seg3">${sa.map(e=>`<button class="seg3__btn${a===e.id?" is-on":""}" data-action="theme" data-v="${e.id}">${n(e.id==="dark"?"moon":e.id==="light"?"sun":"phone",18)}<b>${e.label}</b><small>${e.hint}</small></button>`).join("")}</div>
    <div class="list" style="margin-top:10px"><label class="list__row"><span><b>Sons</b><small>Toque suave ao trocar de modo e ao concluir</small></span><input type="checkbox" class="switch" data-sound ${X()?"checked":""}></label><label class="list__row"><span><b>Anima\xE7\xF5es</b><small>Trocas de tela, bot\xF5es e agendamento</small></span><input type="checkbox" class="switch" data-motion ${Ea()?"checked":""}></label><label class="list__row"><span><b>Piadas do Lembra</b><small>Trocadilhos e brincadeiras nas falas e nos avisos</small></span><input type="checkbox" class="switch" data-humor ${Z()?"checked":""}></label></div>
    ${!$()&&g.theme?`<p class="fhelp">As cores do modo Trabalho combinam com a sua \xE1rea${g.profession?` (${r(D(g.profession,o.profile?.pronoun))})`:""}.</p>`:""}
  </section>`}var u=({cls:a="",attrs:e="",ic:s,c:t,t:d,s:i="",badge:l=""})=>`<button class="glist__row ${a}" ${e}><span class="glist__ic" style="--c:${t}">${n(s,18)}</span><span class="glist__txt"><b>${r(d)}</b>${i?`<small>${i}</small>`:""}</span>${l?`<span class="glist__badge">${r(l)}</span>`:""}${n("right",16)}</button>`;function Pa(){let a=o.profile||{};return a.onboardedAt?u({cls:"pbig--ficha",attrs:'data-action="ficha"',ic:!$()&&g.badge?g.badge:"idcard",c:"#FF9500",t:"Sua ficha",s:`${r(D(a.profession,a.pronoun)||"Profiss\xE3o")} \xB7 \xEDndice ${Number(a.index)||0}/100`,badge:""}):u({cls:"pbig--ficha",attrs:'data-action="ficha"',ic:"idcard",c:"#FF9500",t:"Preencha sua ficha",s:"2 minutos: o Lembra se adapta a voc\xEA"})}function Ta(a){let e=s=>{try{return localStorage.getItem(s)==="1"}catch{return!1}};return`<form class="list notif-prefs" onsubmit="return false">
      <label class="list__row"><span><b>Alarme em tela cheia</b><small>na hora do compromisso, por cima da tela bloqueada, com Concluir e Adiar 10 min${a!=="granted"?" (precisa dos avisos ligados)":""}</small></span><input type="checkbox" class="switch" data-nativo-op="alarme" ${e("lembra.nativo.alarme")?"checked":""}></label>
      <label class="list__row"><span><b>Cadeado no Meu ciclo, sa\xFAde e rem\xE9dios</b><small>abre s\xF3 com a digital, o rosto ou a senha do celular</small></span><input type="checkbox" class="switch" data-nativo-op="cadeado" ${e("lembra.cadeado.v1")?"checked":""}></label>
    </form>`}function Na(){let a=L(),e=E(),s=o.mode==="cloud",t=!!localStorage.getItem("pauta.device"),d=pa(),i,l,c="",b=!!window.__LEMBRA_NATIVO;return b&&a==="granted"?(i="ok",l="Ativadas. Os lembretes ficam guardados neste celular e tocam com o app fechado, mesmo sem internet."):b&&a==="denied"?(i="warn",l="Bloqueadas. Para ligar: segure o \xEDcone do Lembra \u2192 Informa\xE7\xF5es do app \u2192 Notifica\xE7\xF5es.",c='<button class="btn btn--primary btn--sm" data-action="ajustes-android" data-tipo="notificacoes">Abrir ajustes</button>'):e?(i="warn",l="No iPhone, as notifica\xE7\xF5es s\xF3 funcionam com o app instalado na Tela de In\xEDcio.",c='<button class="btn btn--primary btn--sm" data-action="install-guide">Como instalar</button>'):a==="unsupported"?(i="warn",l="Este navegador n\xE3o aceita notifica\xE7\xF5es."):a==="denied"?(i="warn",l=`Bloqueadas. Para ligar: Ajustes do iPhone \u2192 Notifica\xE7\xF5es \u2192 ${p.appName}.`):a!=="granted"?(i="warn",l="Desativadas neste celular.",c='<button class="btn btn--primary btn--sm" data-action="notify-enable">Ativar</button>'):s&&t?(i="ok",l=o.team.length>1?"Ativadas. Os lembretes e os avisos do parceiro chegam mesmo com o app fechado.":"Ativadas. Seus lembretes chegam mesmo com o app fechado.",c='<button class="btn btn--soft btn--sm" data-action="notify-enable">Recadastrar</button>'):s?(i="warn",l="Permiss\xE3o concedida, mas este celular ainda n\xE3o foi cadastrado no servidor. Toque em Cadastrar.",c='<button class="btn btn--primary btn--sm" data-action="notify-enable">Cadastrar</button>'):(i="warn",l="Ativadas s\xF3 com o app aberto. Para receber com o app fechado e no celular do parceiro, ligue a nuvem e o servidor (README)."),`<section class="block">
    <h2 class="block__title">${n("bell",16)} Notifica\xE7\xF5es</h2>
    <div class="card card--row ${i==="ok"?"card--ok":"card--warn"}">
      ${n("bell",22)}
      <div><strong>${i==="ok"?"Funcionando":"Aten\xE7\xE3o"}</strong><small>${r(l)}</small></div>
      ${c}
    </div>
    <form class="list notif-prefs" data-notify-form onsubmit="return false">
      <label class="list__row"><span><b>Lembretes dos meus compromissos</b><small>antes do hor\xE1rio (como calculado na sua ficha), na hora e cobran\xE7a se atrasar</small></span><input type="checkbox" class="switch" name="reminders" ${d.reminders?"checked":""}></label>
      <label class="list__row"${o.team.length<2?" hidden":""}><span><b>Avisos do parceiro</b><small>quando marcar, mudar ou concluir algo</small></span><input type="checkbox" class="switch" name="partner" ${d.partner?"checked":""}></label>
      <label class="list__row"><span><b>Dicas do trabalho</b><small>${$()?"ideias de conte\xFAdo, trends e cobran\xE7as por empresa":"dicas pr\xE1ticas da sua profiss\xE3o e motiva\xE7\xE3o"}, em hor\xE1rios variados</small></span><input type="checkbox" class="switch" name="coach" ${d.coach?"checked":""}></label>
      <label class="list__row"><span><b>Resumo do dia</b><small>\xE0s 8h (hoje) e \xE0s 20h (amanh\xE3)</small></span><input type="checkbox" class="switch" name="daily" ${d.daily?"checked":""}></label>
    </form>
    ${s?'<div class="list" data-devices><div class="list__row"><span><small>Conferindo celulares cadastrados\u2026</small></span></div></div>':""}
    ${b?Ta(a):""}
    ${a==="granted"?`<button class="btn btn--soft btn--block" data-action="notify-test">${n("bell",16)} Enviar notifica\xE7\xE3o de teste</button>`:""}${b&&a==="granted"?`<button class="btn btn--ghost btn--block" data-action="alarme-exato">${n("clock",16)} Tocar no minuto exato</button>`:""}${b?`<button class="btn btn--ghost btn--block" data-action="permissoes">${n("check",16)} Permiss\xF5es do app</button>`:`<button class="btn btn--ghost btn--block" data-action="notif-diario">${n("list",16)} Ver o que o servidor enviou</button>`}
    ${H()?`<h3 class="block__sub">Uso de hoje (gr\xE1tis)</h3>${H()}`:""}
    ${a==="granted"&&s?'<button class="btn btn--soft btn--block" data-action="coach-test">\u2728 Receber uma dica agora</button>':""}
    ${y()?"":`<button class="btn btn--soft btn--block" data-action="install-guide">${n("phone",16)} Instalar na tela inicial</button>`}
    <button class="btn-text btn-text--sm" data-action="onboarding-again">Ver a apresenta\xE7\xE3o de novo</button>
  </section>`}function Fa(){va().then(a=>{let e=document.querySelector("[data-devices]");if(e){if(!a){e.innerHTML='<div class="list__row"><span><small>N\xE3o deu para conferir os celulares agora.</small></span></div>';return}e.innerHTML=o.team.map(s=>{let t=a[s.id]||0;return`<div class="list__row devrow"><span><b>${r(s.name)}</b><small>${t?`${t} celular${t>1?"es":""} recebendo avisos`:"Nenhum celular cadastrado \u2014 n\xE3o recebe notifica\xE7\xF5es. Abra o app pelo \xEDcone \u2192 Ajustes \u2192 Notifica\xE7\xF5es \u2192 Ativar/Cadastrar."}</small></span><span>${t?"\u2705":"\u26A0\uFE0F"}</span></div>`}).join("")}})}function ja(){let a=o.billing||{},e={gratis:"Gr\xE1tis at\xE9 31/12/2026 (tudo liberado)",trial:"Teste gr\xE1tis (tudo liberado)",comp:"Acesso liberado",monthly:`${a.tier==="essencial"?"Essencial":"Profissional"} \xB7 ${a.prepaid?"12 meses no Pix":a.interval==="year"?"anual":"mensal"}`,lifetime:ya()?"Propriet\xE1rio \xB7 acesso total":a.vip?"Lembra Vital\xEDcio":a.founder?"Pioneiros \xB7 Profissional para sempre":"Vital\xEDcio",expired:"Teste encerrado",blocked:"Sem plano",none:"Sem plano",shared:"Agenda compartilhada",checking:"Conferindo\u2026",offline:"Sem conex\xE3o para conferir"}[a.plan]||"\u2014",s=a.plan==="gratis"?"Lan\xE7amento do Lembra: todos os recursos liberados, inclusive o assistente com IA. Ningu\xE9m \xE9 cobrado sem escolher assinar.":a.plan==="trial"?`Termina em ${la(a.trialEndsAt-Date.now())}`:a.plan==="monthly"?a.prepaid?`Pago at\xE9 ${new Date(a.paidUntil).toLocaleDateString("pt-BR")} \xB7 perto de vencer, \xE9 s\xF3 renovar`:a.cancelAt?`Cancelada: vale at\xE9 ${new Date(a.cancelAt).toLocaleDateString("pt-BR")}`:a.paidUntil?`Renova em ${new Date(a.paidUntil).toLocaleDateString("pt-BR")}`:"Ativa":a.plan==="lifetime"?a.vip?`Membro N\xBA ${String(a.vip.no).padStart(3,"0")} \xB7 desde ${new Date(a.vip.at).toLocaleDateString("pt-BR")}. Presente de cortesia do Lembra (veja os Termos de Uso).`:a.comp?"Acesso cortesia liberado pelo Lembra.":"Pago uma vez, para sempre. Obrigado!":a.plan==="comp"?`Acesso liberado pelo Lembra at\xE9 ${new Date(a.compUntil).toLocaleString("pt-BR",{day:"2-digit",month:"2-digit",year:"numeric",hour:"2-digit",minute:"2-digit"})}. Depois disso, \xE9 s\xF3 escolher um plano.`:a.plan==="shared"?`Liberado pela agenda de ${o.shared?.ownerName||a.ownerName||"quem te convidou"}. Voc\xEA n\xE3o paga nada.`:"",t=i=>(a.plan==="lifetime"?{dupla:"4,90",equipe:"19,90"}:{dupla:"7,90",equipe:"29,90"})[i],d=a.addon&&a.addon.active?`<div class="card card--row"><div><strong>+ Agenda compartilhada ${a.addon.plan==="equipe"?`Equipe \xB7 R$ ${t("equipe")}/m\xEAs`:`Dupla \xB7 R$ ${t("dupla")}/m\xEAs`}</strong><small>${a.addon.cancelAt?`Cancelada: vale at\xE9 ${new Date(a.addon.cancelAt).toLocaleDateString("pt-BR")}`:"Complemento mensal, cobrado \xE0 parte"}</small></div><button class="btn btn--soft btn--sm" data-action="share">Ver</button></div>`:"";return`<section class="block">
    <h2 class="block__title">${n("card",16)} Seu plano</h2>
    <div class="card card--row"><div><strong>${r(e)}</strong>${s?`<small>${r(s)}</small>`:""}</div>
      ${a.plan==="lifetime"&&a.vip&&!a.addon?'<button class="btn btn--soft btn--sm" data-action="vip-card">Ver cart\xE3o</button>':a.plan==="monthly"&&a.prepaid?a.paidUntil-Date.now()<30*864e5?'<button class="btn btn--primary btn--sm" data-action="plans">Renovar</button>':"":a.plan==="monthly"||a.plan==="lifetime"&&a.addon?'<button class="btn btn--soft btn--sm" data-action="billing-portal">Gerenciar</button>':["lifetime","shared"].includes(a.plan)?"":'<button class="btn btn--primary btn--sm" data-action="plans">Assinar</button>'}
    </div>
    ${a.plan==="monthly"&&a.tier==="essencial"?`<button class="card card--row upgrade" data-action="billing-portal">${n("crown",20)}<div><strong>Passe para o Profissional</strong><small>Assistente com IA, cobran\xE7a de atraso e ranking com meses gr\xE1tis. Troque em \u201CGerenciar\u201D.</small></div>${n("right",16)}</button>`:""}
    ${a.plan==="monthly"&&(a.foundersLeft??0)>0?`<button class="card card--row upgrade" data-action="plans">${n("crown",20)}<div><strong>Vire Pioneiro</strong><small>R$ 199 uma vez: o Profissional para sempre. S\xF3 ${a.foundersLeft} vagas. A assinatura \xE9 cancelada na hora.</small></div>${n("right",16)}</button>`:""}
    ${d}
  </section>`}var F=a=>String(a||"").replace(/^0/,"").replace(":00","h").replace(":","h"),Da=["domingo","segunda","ter\xE7a","quarta","quinta","sexta","s\xE1bado"];function Aa(a){let e=[...a.daysOff||[]].sort((s,t)=>s-t).map(s=>Da[s]);return`Voc\xEA trabalha das <b>${F(a.workStart)}</b> \xE0s <b>${F(a.workEnd)}</b>, almo\xE7a das <b>${F(a.lunchStart)}</b> \xE0s <b>${F(a.lunchEnd)}</b>${e.length?` e folga ${e.length===1?"no":"em"} <b>${e.join(", ").replace(/, ([^,]*)$/," e $1")}</b>`:" e n\xE3o tem dia de folga"}.`}function Ia(){let a=M(),e=[[0,"N\xE3o preciso de tempo entre eles"],[15,"15 minutos"],[30,"30 minutos"],[45,"45 minutos"],[60,"1 hora"],[90,"1 hora e meia"]];return`<section class="block">
    <h2 class="block__title">${n("clock",16)} Seu dia de trabalho</h2>
    <p class="rot__lead">Conte como \xE9 o seu dia. Com isso o Lembra <b>n\xE3o marca nada</b> no seu almo\xE7o, na sua folga ou fora do expediente, e avisa quando o dia estiver cheio demais.</p>
    <div class="rot__resumo">${n("sparkles",16)}<span data-rt-resumo>${Aa(a)}</span></div>
    <form class="rot" data-routine-form onsubmit="return false">
      <div class="rot__card"><div class="rot__q"><span class="rot__ic" style="--c:#0A84FF">${n("briefcase",18)}</span><div><b>Que horas voc\xEA come\xE7a e termina de trabalhar?</b><small>Fora desse hor\xE1rio o Lembra n\xE3o marca compromisso de trabalho.</small></div></div>
        <div class="rot__times"><span>Das</span><input type="time" name="workStart" value="${a.workStart}" aria-label="Come\xE7o do expediente"><span>\xE0s</span><input type="time" name="workEnd" value="${a.workEnd}" aria-label="Fim do expediente"></div></div>
      <div class="rot__card"><div class="rot__q"><span class="rot__ic" style="--c:#FF9500">${n("utensils",18)}</span><div><b>Que horas \xE9 o seu almo\xE7o?</b><small>Esse hor\xE1rio fica livre: nada \xE9 marcado em cima dele.</small></div></div>
        <div class="rot__times"><span>Das</span><input type="time" name="lunchStart" value="${a.lunchStart}" aria-label="Come\xE7o do almo\xE7o"><span>\xE0s</span><input type="time" name="lunchEnd" value="${a.lunchEnd}" aria-label="Fim do almo\xE7o"></div></div>
      <div class="rot__card"><div class="rot__q"><span class="rot__ic" style="--c:#34C759">${n("sun",18)}</span><div><b>Em quais dias voc\xEA N\xC3O trabalha?</b><small>Toque nos dias de folga (eles ficam verdes). Nesses dias o Lembra deixa voc\xEA descansar.</small></div></div>
        <div class="rot__days">${G.map((s,t)=>`<label class="rot__day"><input type="checkbox" name="off" value="${t}"${a.daysOff.includes(t)?" checked":""}><span><b>${s}</b><small>${a.daysOff.includes(t)?"folga":"trabalho"}</small></span></label>`).join("")}</div></div>
      <div class="rot__card"><div class="rot__q"><span class="rot__ic" style="--c:#F08140">${n("car",18)}</span><div><b>Quanto tempo voc\xEA leva de um compromisso para o outro?</b><small>O Lembra deixa esse intervalo livre entre eles (tr\xE2nsito, deslocamento).</small></div></div>
        <select class="rot__sel" name="travelMin">${e.map(([s,t])=>`<option value="${s}"${a.travelMin===s?" selected":""}>${t}</option>`).join("")}</select></div>
      <div class="rot__card"><div class="rot__q"><span class="rot__ic" style="--c:#FF3B30">${n("listcheck",18)}</span><div><b>Quantos compromissos voc\xEA aguenta num dia?</b><small>Passou disso, o Lembra avisa que o dia est\xE1 pesado.</small></div></div>
        <select class="rot__sel" name="maxTasks">${[4,5,6,7,8,10,12,15,20].map(s=>`<option value="${s}"${a.maxTasks===s?" selected":""}>At\xE9 ${s} por dia</option>`).join("")}</select></div>
    </form>
    <p class="fhelp">Muda na hora, sem bot\xE3o de salvar.</p>
  </section>`}var Me={async notifyEnable(){let a=await C().catch(e=>({ok:!1,reason:"error",message:e.message}));a.ok?m(a.local?"Ativado (com o app aberto)":"Notifica\xE7\xF5es ativadas"):a.reason==="install"?m("Instale o app na Tela de In\xEDcio primeiro"):a.reason==="denied"?m(window.__LEMBRA_NATIVO?"Bloqueado: segure o \xEDcone \u2192 Informa\xE7\xF5es do app \u2192 Notifica\xE7\xF5es":"Bloqueado: libere em Ajustes do iPhone \u2192 Notifica\xE7\xF5es"):a.reason==="server"?m("Servidor de notifica\xE7\xF5es ainda n\xE3o publicado"):m(`N\xE3o foi poss\xEDvel ativar${a.message?": "+a.message:""}`,{ms:8e3}),o.emit()},async coachTest(){try{await oa(),m("Pronto! Uma dica chega em at\xE9 1 minuto (se for entre 8h30 e 21h30).",{ms:5e3})}catch{m("N\xE3o deu para pedir a dica agora. Verifique a conex\xE3o.")}},async notifyTest(){let a;try{a=await ha()}catch(e){return m(z(e,"O aviso de teste n\xE3o saiu. Tente de novo em instantes."),{ms:8e3})}if(a.kind==="not-registered")return m('Este celular ainda n\xE3o est\xE1 cadastrado. Toque em "Ativar" acima.',{ms:7e3});if(a.kind==="local")return m(window.__LEMBRA_NATIVO?"Toca em 3 segundos com o sininho. Bloqueie a tela para ver.":"Notifica\xE7\xE3o local mostrada (servidor n\xE3o configurado)",{ms:6e3});if(a.kind==="denied")return m("Notifica\xE7\xF5es bloqueadas neste celular.");if(a.sent>0)return m("Enviada! Deve chegar em alguns segundos. Bloqueie a tela para ver.",{ms:7e3});if(!a.devices)return m('O servidor n\xE3o tem este celular cadastrado. Toque em "Ativar" de novo.',{ms:7e3});m(`A Apple n\xE3o aceitou o envio (${(a.statuses||[]).join(", ")||"sem resposta"}). Toque em "Ativar" de novo.`,{ms:9e3})},async notifyPrefs(a){await ba({reminders:a.reminders.checked,partner:a.partner.checked,daily:a.daily.checked,coach:a.coach.checked}),m("Prefer\xEAncias salvas")},onboardingAgain(){ka()},async routine(a){let e=(i,l)=>/^\d{2}:\d{2}$/.test(a[i].value)?a[i].value:l,s=M(),t={id:"routine",workStart:e("workStart",s.workStart),workEnd:e("workEnd",s.workEnd),lunchStart:e("lunchStart",s.lunchStart),lunchEnd:e("lunchEnd",s.lunchEnd),travelMin:Number(a.travelMin.value),maxTasks:Number(a.maxTasks.value),daysOff:[...a.querySelectorAll('input[name="off"]:checked')].map(i=>Number(i.value))};if(t.workEnd<=t.workStart)return m("O fim do expediente precisa ser depois do in\xEDcio");if(t.lunchEnd<=t.lunchStart)return m("O fim do almo\xE7o precisa ser depois do in\xEDcio");_a(700),await o.upsert("settings",t);let d=a.closest(".block")?.querySelector("[data-rt-resumo]");d&&(d.innerHTML=Aa(t)),a.querySelectorAll(".rot__day").forEach(i=>{let l=i.querySelector("input"),c=i.querySelector("small");l&&c&&(c.textContent=l.checked?"folga":"trabalho")})},async ics(a){let e=a.dataset.who==="me"?o.me:"all";if(a.dataset.who==="me"&&!o.me)return m("Escolha primeiro quem est\xE1 usando este celular");let s=Number(a.dataset.days),t=j(),d=o.eventsBetween(t,W(t,s),{person:e}).filter(l=>l.status!=="feito");if(!d.length)return m("Nada agendado nesse per\xEDodo");let i=e==="all"?`${p.appName} \u2013 Dupla`:`${p.appName} \u2013 ${o.member(e).name}`;await ta(d,`pauta-${e}-${t}.ics`,i)},export(){let a=new Blob([o.exportData()],{type:"application/json"}),e=document.createElement("a");e.href=URL.createObjectURL(a),e.download=`pauta-backup-${j()}.json`,document.body.appendChild(e),e.click(),e.remove(),m("Backup exportado")},async import(a){let e=a.files[0];if(e)try{let s=await e.text(),t=await Y({title:"Importar backup",text:"Como deseja importar?",options:[{label:"Juntar com os dados atuais",value:"merge",primary:!0},{label:"Substituir tudo",value:"replace",danger:!0}]});if(!t)return;if(t==="replace"){let i=o.state.events.length+o.state.companies.length+o.state.notes.length;if(i&&!await x({title:"Substituir tudo?",text:`${i} ${i===1?"item atual vai":"itens atuais v\xE3o"} para a lixeira por 24 horas e o backup entra no lugar.`,html:B([...o.state.events,...o.state.companies,...o.state.notes]),ok:"Substituir",danger:!0,digite:"APAGAR"}))return}let d=await o.importData(s,{replace:t==="replace"});d?R(d,"Backup importado \xB7 o que havia antes"):m("Backup importado")}catch{m("Arquivo inv\xE1lido")}finally{a.value=""}},async clearAll(){let a=[...o.state.events,...o.state.companies,...o.state.notes];if(!a.length)return m("N\xE3o h\xE1 nada para apagar.");await x({title:"Apagar TUDO?",text:`${a.length} ${a.length===1?"item vai":"itens v\xE3o"} para a lixeira por 24 horas. Depois disso, saem de vez.`,html:B(a),ok:"Continuar",danger:!0})&&await x({title:`Confirmar: apagar ${a.length} ${a.length===1?"item":"itens"}`,ok:`Apagar ${a.length}`,danger:!0,digite:"APAGAR"})&&R(await o.clearAll(),"Tudo apagado")}};export{ga as a,Va as b,H as c,$a as d,Xa as e,Za as f,le as g,Ie as h,Ca as i,u as j,Aa as k,Me as l};
