import {calcularOssos,pele} from './pele-volumetrica.js';
export const centro=542, escala=72, ombro=[765,698];
const base=[(768-871)/70,(671-734)/70];
const L=Math.hypot(...base), U=[-base[0]/L,-base[1]/L];
const clamp=(x,a=0,b=1)=>Math.max(a,Math.min(b,x));
const lerp=(a,b,t)=>a+(b-a)*t;
const smooth=x=>{x=clamp(x);return x*x*(3-2*x);};
export function track(t, k){
 if(t<=k[0][0])return k[0][1];
 if(t>=k.at(-1)[0])return k.at(-1)[1];
 let i=0;while(t>k[i+1][0])i++;
 const [x,a]=k[i], [y,b]=k[i+1], h=y-x, d=(b-a)/h,u=(t-x)/h;
 const slope=(q,r)=>q*r<=0?0:2*q*r/(q+r);
 const m=i?slope((a-k[i-1][1])/(x-k[i-1][0]),d):0;
 const n=i+2<k.length?slope(d,(k[i+2][1]-b)/(k[i+2][0]-y)):0;
 return a+(b-a)*smooth(u)+h*u*(1-u)*(m*(1-u)-n*u);
}
// Poses in seconds, with separate wind-up, lead, wrist lag and settle.
const shoulder=[[0,-1.37],[.13,-1.45],[.29,-1.22],[.50,-.68],[.70,-.63],[.93,-.70],[1.14,-.63],[1.35,-.68],[1.49,-.67],[1.68,-.91],[1.91,-1.36],[2.05,-1.44],[2.24,-1.37]];
const elbow=[[0,-.12],[.16,-.17],[.36,.22],[.57,.78],[.74,.68],[.96,.79],[1.15,.65],[1.37,.74],[1.58,.60],[1.81,.24],[2.04,-.19],[2.22,-.12]];
const wrist=[[0,.07],[.14,.13],[.32,-.14],[.49,-.20],[.67,-.05],[.80,.22],[.98,-.18],[1.15,.20],[1.31,-.17],[1.52,.12],[1.68,.06],[1.86,.20],[2.05,.01],[2.24,.07]];
const depth=[[0,-.04],[.18,-.10],[.45,.14],[.61,.26],[.88,.22],[1.15,.29],[1.43,.19],[1.63,.16],[1.93,-.11],[2.20,-.04]];
const open=[[0,0],[.17,0],[.40,.50],[.58,1],[1.42,1],[1.63,.70],[1.96,.06],[2.16,0]];
const fold={polegar:[.32,.32],indicador:[.53,.53,.30],medio:[.65,.65,.37],anelar:[.76,.70,.43]};
export function pos(t, quiet=0){
 const relax=1-track(t,open);
 const fingers={};
 for(const [i,d] of Object.keys(fold).entries()){
  const s=t-i*.031;
  const reacao=.095*track(s,[[.55,0],[.72,.2],[.89,1],[1.05,0],[1.26,.76],[1.50,0]]);
  const abertura=track(s,open);
  fingers[d]=fold[d].map((f,j)=>lerp(f*.39,.045+j*.018,abertura)+reacao*(.6+j*.2));
 }
 return {shoulder:track(t,shoulder)+quiet-.19*relax, pitch:.47*relax, relax,elbow:track(t,elbow),wrist:track(t,wrist)-.44*relax,roll:1.85*relax,
  giro:.16-.35*track(t,open)+.30*track(t,depth)-.05*relax,depth:track(t,depth),fingers};
}
export function roteiro(t){
 const a=t-.35,b=(t-2.92)*1.05;
 const transfer=[[0,0],[.15,-.26],[.44,.94],[.79,.69],[1.16,.85],[1.53,.66],[1.96,-.21],[2.24,0]];
 const lean=track(a,transfer)-track(b,transfer);
 return {lean,r:pos(a,.019*Math.sin(t*4.6)),l:pos(b,.018*Math.sin(t*4.2+.85)),
  label:a>.20&&a<2.02?'Aceno à direita':b>.20&&b<2.02?'Aceno à esquerda':'Repouso'};
}
// Integrate a unit tangent along the original arm. Cross-sections always
// rotate as a whole. Above the elbow the entire palm uses the same rigid
// transform, and the articulated fingers retain their own joint weights.
const N=56, bend0=.48, bend1=1.45;
export function coluna({elbow}){
 const x=new Float64Array(N+1),y=new Float64Array(N+1),angle=new Float64Array(N+1);
 for(let i=0;i<=N;i++){
  const s=i*L/N;angle[i]=elbow*smooth((s-bend0)/(bend1-bend0));
  if(i){const m=(s-L/(2*N));const a=elbow*smooth((m-bend0)/(bend1-bend0));
   x[i]=x[i-1]+Math.cos(a)*L/N;y[i]=y[i-1]+Math.sin(a)*L/N;
  }
 }
 return {x,y,angle};
}
export function montarBraco(rig,bind,skinned,out,C,side){
 pele(bind,skinned,calcularOssos(rig,C));
 const {x,y,angle}=coluna(C);
 const bearing=Math.atan2(U[1],U[0])+C.shoulder;
 const cb=Math.cos(bearing),sb=Math.sin(bearing), cz=Math.cos(C.depth),sz=Math.sin(C.depth);
 const sx=centro+side*(ombro[0]-centro);
 const cp=Math.cos(C.pitch??0),sp=Math.sin(C.pitch??0);
 for(let i=0,j=0;i<skinned.length;i+=6,j+=14){
  const bx=skinned[i]-base[0],by=skinned[i+1]-base[1];
  const u=bx*U[0]+by*U[1],v=-bx*U[1]+by*U[0],z=skinned[i+2];
  const g=clamp(u/L*N,0,N),lo=Math.min(N-1,Math.floor(g)),f=g-lo;
  const t=lerp(angle[lo],angle[lo+1],f),ct=Math.cos(t),st=Math.sin(t);
  const d=u-clamp(u,0,L);
  const px=lerp(x[lo],x[lo+1],f)+ct*d-st*v,py=lerp(y[lo],y[lo+1],f)+st*d+ct*v;
  const rx=px*cb-py*sb,ry=px*sb+py*cb;
  out[i]=sx+side*(rx*cz-z*sz)*escala;
  const rz=rx*sz+z*cz;
  out[i+1]=ombro[1]-(ry*cp+rz*sp)*escala;
  out[i+2]=(rz*cp-ry*sp)*escala;
  const normal=bearing+t-Math.atan2(U[1],U[0]);
  const nc=Math.cos(normal),ns=Math.sin(normal),nx=skinned[i+3]*nc-skinned[i+4]*ns;
  out[i+3]=side*(nx*cz-skinned[i+5]*sz);
  const ny=skinned[i+3]*ns+skinned[i+4]*nc,nz=nx*sz+skinned[i+5]*cz;
  out[i+4]=ny*cp+nz*sp;
  out[i+5]=nz*cp-ny*sp;
 }
 return out;
}
