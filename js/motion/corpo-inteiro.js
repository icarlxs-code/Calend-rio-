import { carregaVivo, Lembra } from '../lembra/vivo.js';

const tau = 2 * Math.PI;
const sin = Math.sin, cos = Math.cos;
function ease(t,a,b) {
  const u = Math.max(0, Math.min(1,(t-a)/(b-a)));
  return u*u*(3-2*u);
}
const pulse = (t,a,b,c,d) => ease(t,a,b)-ease(t,c,d);
const arch = u => 4*u*(1-u);
const arm = (ang,cot=0,fr=0) => ({ang,cot,fr});
function steps(p,phase,reach=.18,lift=.09) {
  const a = phase*tau, swing=sin(a);
  p.gait=phase;
  p.tilt+=.024*cos(a);
  p.pes={l:[reach*swing,lift*Math.max(0,cos(a))],r:[-reach*swing,lift*Math.max(0,-cos(a))]};
  const follow=sin(a-.24);
  p.bracoL=arm(.46+.14*follow,.22+.15*follow,-follow*.74);
  p.bracoR=arm(.46-.14*follow,.22-.15*follow,follow*.74);
  p.bob-=.019*cos(a)**2; p.badalo=-.17*sin(a-.33);
}
function coin(c) {
  c.fillStyle='#ae6011'; c.beginPath(); c.arc(0,0,.072,0,tau); c.fill();
  c.fillStyle='#ffd653'; c.beginPath(); c.arc(0,-.005,.059,0,tau); c.fill();
  c.strokeStyle='#c88927'; c.lineWidth=.009; c.stroke();
}
function pickup(p,t) {
  const k=pulse(t,.12,.4,.59,.88);
  p.yaw=-.43; p.tilt=.11*k; p.squash=.18*k; p.bob=0;
  p.olhar=[.54,.8*k]; p.bracoR=arm(.38-.32*k,.2-.17*k); p.bracoR.alc=1+.19*k;
  const show=ease(t,.58,.9); p.bracoR.ang+=1.68*show; p.bracoR.cot+=.68*show;
  p.bracoL=arm(.55+1.1*k); p.coin=t<.49?'floor':'hand';
}
export const movimentos = [
 ['Passeio de perfil',(p,t)=>{p.x=1.55*(t-.5);p.yaw=1.49;steps(p,2*t);}],
 ['Corrida em diagonal',(p,t)=>{p.x=1.45*(t-.5);p.depth=.48*(t-.5);p.yaw=.97;steps(p,3*t,.24,.16);p.tilt=.11;p.jump=.066*Math.abs(sin(6*tau*t));}],
 ['Caminhada para o fundo',(p,t)=>{p.depth=.36-t*.83;p.x=-.54*(t-.5);p.yaw=-2.66;steps(p,2*t);}],
 ['Meia-volta por cima do ombro',(p,t)=>{const k=ease(t,.19,.79);p.yaw=-.48-2.55*k;p.olhar=[-sin(Math.PI*t),0];steps(p,k,.11,.085);p.tilt=-.08*sin(k*tau);}],
 ['Giro na ponta do pé',(p,t)=>{const k=ease(t,.18,.87);p.yaw=.26-.26*pulse(t,0,.14,.15,.32)+tau*k;p.pes={l:[0,.14*sin(Math.PI*k)],r:[0,0]};p.bracoL=arm(.45+1.2*sin(Math.PI*k));p.bracoR=p.bracoL;p.badalo=-.48*sin(k*tau);}],
 ['Recolher uma moeda',pickup],
 ['Alcançar o alto',(p,t)=>{const k=pulse(t,.18,.48,.7,.96);p.yaw=-.53;p.olhar=[.64,-.9*k];p.bracoR=arm(.7+1.71*k,.5*k);p.tilt=-.15*k;p.bob=-.044*k;p.bracoL=arm(.5+.5*k);}],
 ['Andar pensando e parar',(p,t)=>{const k=ease(t,0,.63);p.x=.62-.99*k;p.yaw=-1.22+.55*ease(t,.58,.88);steps(p,1.5*k);p.bracoL=arm(1.6,1.3,.45);p.olhar=[-.25,-.74];p.sobrAng=.23;}],
 ['Freada de emergência',(p,t)=>{const k=ease(t,0,.63);p.x=-.73+1.38*k;p.yaw=1.18-.62*pulse(t,.29,.47,.78,.99);steps(p,k*2.3,.22,.13);const j=pulse(t,.46,.61,.69,.94);p.tilt=-.23*j;p.squash=.13*j;p.bracoL=arm(.6+1.4*j,.15,.7*j);p.boca='o';}],
 ['Salto sobre a faixa',(p,t)=>{const flight=Math.min(1,Math.max(0,(t-.24)/.53)), k=ease(t,.18,.83);p.x=-.62+1.24*k;p.yaw=.92;p.jump=.39*arch(flight);
   const drive=pulse(t,.16,.29,.59,.82);p.bracoL=arm(.45+1.12*drive,.34*drive,.72*drive);p.bracoR=arm(.48+.9*drive,.5*drive,.62*drive);p.tilt=.08*arch(flight)-.08*pulse(t,.72,.8,.82,.98);p.squash=.14*pulse(t,.02,.18,.2,.28)+.13*pulse(t,.765,.81,.825,.96)-.035*arch(flight);p.pes={l:[.21*arch(k),.1*arch(k)],r:[-.18*arch(k),.06*arch(k)]};p.stripe=true;}],
 ['Espiar e se esconder',(p,t)=>{const k=pulse(t,.12,.4,.65,.82);p.x=-.56+.56*k;p.yaw=.56+.62*k;p.tilt=.25*k;p.olhar=[.94,-.1];p.wall=true;}],
 ['Recuar de surpresa',(p,t)=>{const k=ease(t,.24,.78);p.x=.34-.98*k;p.yaw=.96;steps(p,-1.5*k,.2,.11);p.tilt=-.16*sin(k*Math.PI);p.bracoR=arm(1.45,.8,.7);p.boca='o';}],
 ['Fazer a curva em U',(p,t)=>{const a=t*Math.PI;p.x=.84*sin(a)-.25;p.depth=-.34*cos(a);p.yaw=Math.PI/2-a;steps(p,2.5*t);p.tilt=.08*sin(a);}],
 ['Equilíbrio em um pé',(p,t)=>{const k=pulse(t,.07,.31,.75,.99);p.yaw=-.75;p.tilt=.14*k+.06*k*sin(t*tau*2);p.pes={l:[.15*k,.22*k],r:[0,0]};p.bracoL=arm(.6+1.24*k);p.bracoR=arm(.5+1.04*k);p.badalo=-p.tilt;}],
 ['Passar por baixo',(p,t)=>{p.x=1.6*(t-.5);p.yaw=1.38;steps(p,2*t,.19,.065);const k=pulse(t,.03,.23,.74,.96);p.bob+=.13*k;p.squash=.23*k;p.tilt=.19*k;p.bar=true;}],
 ['Dançar em passo cruzado',(p,t)=>{const a=t*tau;p.x=.46*sin(a);p.yaw=.62*cos(a);steps(p,2*t,.22,.14);p.tilt=.105*sin(a);p.bracoL=arm(1.3+.55*sin(a),.42);p.bracoR=arm(1.3-.55*sin(a),.42);}],
 ['Seguir uma luz no céu',(p,t)=>{const a=t*Math.PI;p.light=[-.87+1.74*t,-.82-.22*sin(a)];p.yaw=-1.02+1.95*ease(t,.09,.96);p.olhar=[-.85+1.7*t,-.88];p.bracoL=arm(2.05,.7,.34);p.tilt=.08*cos(a);}],
 ['Desviar em zigue-zague',(p,t)=>{const a=t*tau;p.x=.64*sin(a);p.depth=-.28+.52*t;p.yaw=1.28*cos(a);steps(p,3*t,.19,.1);p.tilt=.13*sin(a);}],
 ['Chutar de primeira',(p,t)=>{const k=pulse(t,.2,.39,.43,.64),j=pulse(t,.4,.54,.59,.88);p.yaw=1.06;p.pes={l:[-.21*k+.43*j,.07*k+.19*j],r:[0,0]};p.tilt=-.16*j;p.bracoL=arm(.65+1.1*j);p.ball=.25+1.22*ease(t,.49,1);}],
 ['Voltar para dar tchau',(p,t)=>{const k=ease(t,0,.54),w=pulse(t,.49,.64,.87,1);p.depth=.22-.54*k;p.x=-.45+.66*k;p.yaw=2.42-2.74*ease(t,.39,.71);steps(p,k*1.5);p.bracoR=arm(.6+1.8*w,.38*w*sin(t*6*tau));p.olhar=[-.26,0];}],
];

// Abertura, largura e curva da boca, arredondamento, pálpebra, altura e inclinação da sobrancelha.
const expressoes = {
  repouso:[.016,.74,.03,0,.10,1,0], atento:[.02,.72,-.09,0,.03,-4,.09],
  foco:[.016,.72,-.25,0,.23,8,.23], duvida:[.02,.55,-.12,0,.18,-1,-.12],
  susto:[.52,.64,0,.94,0,-18,-.12], esforco:[.17,.78,-.32,0,.31,9,.28],
  folego:[.31,.59,0,.8,.17,3,.08], alivio:[.12,.78,.24,.24,.38,0,0],
  encanto:[.26,.76,.4,.2,.04,-10,-.08], alegria:[.39,.94,.73,0,.14,-5,-.05],
};
const roteiro = [
  ['repouso','atento','repouso',.26,.73],['atento','esforco','folego',.22,.77],
  ['atento','repouso','foco',.22,.8],['duvida','atento','repouso',.12,.76],
  ['foco','esforco','alivio',.2,.84],['duvida','foco','encanto',.23,.65],
  ['atento','esforco','alivio',.29,.78],['atento','duvida','encanto',.24,.79],
  ['foco','susto','alivio',.38,.71],['foco','esforco','alivio',.18,.8],
  ['duvida','atento','susto',.25,.63],['repouso','susto','duvida',.14,.71],
  ['atento','foco','repouso',.29,.77],['atento','esforco','alivio',.22,.78],
  ['atento','foco','alivio',.13,.78],['repouso','alegria','encanto',.17,.78],
  ['duvida','encanto','atento',.25,.82],['atento','foco','folego',.19,.78],
  ['foco','esforco','encanto',.29,.61],['repouso','atento','alegria',.38,.62],
];
function atuar(P,p,index,t) {
  const [a,b,c,beat,end]=roteiro[index];
  const mix=(x,y,k)=>x+(y-x)*k;
  const k=ease(t,beat-.075,beat+.055), release=ease(t,end-.045,end+.12);
  const [open,width,curve,round,lid,brow,slope]=expressoes[a].map((v,i)=>
    mix(mix(v,expressoes[b][i],k),expressoes[c][i],release));
  P.boca=[open,width,curve,round];P.alegre=0;P.mouthFx='';P.lingua=open>.22&&curve>.25?1:0;
  const asym=(a==='duvida'?(1-k):0)+(b==='duvida'?k*(1-release):0)+(c==='duvida'?release:0);
  P.sob=[brow-7*asym,slope,brow+5*asym,-slope];
  const blinkAt=end+.065,blink=pulse(t,blinkAt-.028,blinkAt,blinkAt+.007,blinkAt+.05);
  P.palpebra=[lid+(1-lid)*blink,lid+(1-lid)*blink];
  P.pupScale=1-.12*k*(b==='susto'?1-release:0);
  if(index===8||index===11)P.pupila=[20*k,-7*k];
  if(index===18)P.pupila=[17,18*(1-release)-8*release];
  if(index===9)P.pupila=[18,12*(1-k)+10*release];
  if(index===13)P.pupila=[-12*sin(t*tau),14*k*(1-release)];
}

export async function prepararCorpoInteiro(w,h,base) {
  const cv=document.createElement('canvas');cv.width=w;cv.height=h;
  const gpu=await carregaVivo(cv,new URL('assets/mascot/vivo/',document.baseURI).href);
  const original=base || new Lembra().passo(0);
  return function quadro(c,index,t,transparente=false) {
    const p={yaw:0,tilt:0,squash:0,bob:0,x:0,depth:0,jump:0,badalo:0,olhar:[0,0],
      pes:{l:[0,0],r:[0,0]},bracoL:arm(.4),bracoR:arm(.4)};
    movimentos[index][1](p,t);
    const P=structuredClone(original);
    const scale=Math.min(h*.72/902,w*.48/900)*(1+.37*p.depth);
    const x=w*(.5+p.x*.24),y=h*(.86+.13*p.depth);
    const project=(lateral,forward)=>384+lateral*cos(p.yaw)+forward*sin(p.yaw);
    P.virada=p.yaw; P.pupila=p.olhar.map(n=>n*20);P.badalo=p.badalo;P.semSombra=true;
    atuar(P,p,index,t);
    for(const [side,d,b] of [['l',-1,p.bracoL],['r',1,p.bracoR]]){
      const B=P.braco[side],fr=b.fr||0,len=(b.alc||1)*136;
      const point=(lat,fw,height)=>[project(lat,fw),height];
      const a=b.ang,elbow=a+(b.cot||0);
      B.S=point(d*286,15,480);
      const lat=d*(286+len*sin(a)),fw=15+len*sin(fr),ey=480+len*cos(a);
      B.E=point(lat,fw,ey);
      B.W=point(lat+d*len*sin(elbow),fw+len*sin(fr),ey+len*cos(elbow));
      B.ang=Math.atan2(B.W[1]-B.E[1],B.W[0]-B.E[0]);
      if(Number.isFinite(p.gait))B.ang+=d*.085*sin(p.gait*tau-.45);
      const leg=P.perna[side],[step,lift]=p.pes[side];
      leg.K=[project(d*140,0),leg.K[1]];
      leg.A=[project(d*155,step*780),leg.A[1]-lift*650];
      const walking=Number.isFinite(p.gait);
      if(walking){
        // O deslocamento do tornozelo é menor no apoio, maior quando o pé passa à frente.
        leg.A[0]=project(d*155,step*360);
        leg.A[1]+=Math.min(0,-p.bob*640)+p.jump*100;
      }
      const bend=lift*260+Math.max(0,p.squash)*150;
      leg.N=[(leg.K[0]+leg.A[0])*.5+sin(p.yaw)*bend,(leg.K[1]+leg.A[1])*.5-bend*.32];
      leg.ponta=sin(p.yaw);leg.pe=step*.65+lift*.6;
    }
    const vista={x,y,esc:scale,gira:p.tilt,amassa:[1+.42*p.squash,1-p.squash],sobe:(p.jump-p.bob)*640};
    gpu.desenha(vista,P);
    if(transparente)c.clearRect(0,0,w,h);else {c.fillStyle='#fff6e8';c.fillRect(0,0,w,h);}
    c.fillStyle='rgba(100,61,29,.14)';c.beginPath();c.ellipse(x,y+1,scale*(280-150*p.jump),scale*34,0,0,tau);c.fill();
    if(p.stripe){c.fillStyle='#ddb888';c.fillRect(w*.496,h*.815,w*.008,h*.105);}
    if(p.bar){c.fillStyle='#b7916b';c.fillRect(w*.45,h*.232,w*.1,h*.012);}
    if(p.light){c.fillStyle='#ffc14b';c.beginPath();c.arc(w*(.5+p.light[0]*.27),h*(.24+p.light[1]*.15),w*.014,0,tau);c.fill();}
    if(p.coin){
      // Mantém a moeda sobre o mesmo ponto de contato antes e depois da pinça.
      const B=P.braco.r;c.save();c.translate(x,y);c.rotate(vista.gira);
      c.scale(scale,scale);c.translate(0,-vista.sobe);c.scale(...vista.amassa);
      const hx=B.W[0]-384+81*cos(B.ang),hy=B.W[1]-902+81*sin(B.ang);
      const pos=c.getTransform().transformPoint({x:hx,y:hy});c.restore();
      if(p.coin==='floor' && t<.39){const reach=coinContact(w,h,scale,x,y);pos.x=reach.x;pos.y=reach.y;}
      c.save();c.translate(pos.x,pos.y);c.scale(scale*650,scale*650);coin(c);c.restore();
    }
    c.drawImage(cv,0,0);
    if(p.ball){c.fillStyle='#478a90';c.beginPath();c.arc(x+w*.21*p.ball,y-scale*(48+115*arch(ease(t,.49,1))),scale*45,0,tau);c.fill();}
    if(p.wall){c.fillStyle='#d6b28e';c.fillRect(w*.095,h*.12,w*.28,h*.756);}
  };
}
function coinContact(w,h,scale,x,y){
  const len=1.19*136,a=.06,b=.09;
  const dx=((286+len*(sin(a)+sin(b)))*cos(-.43)+15*sin(-.43)+81*sin(a))*(1+.42*.18);
  const dy=(480+len*(cos(a)+cos(b))+81*cos(a)-902)*.82;
  return {x:x+scale*(dx*cos(.11)-dy*sin(.11)),y:y+scale*(dx*sin(.11)+dy*cos(.11))};
}
