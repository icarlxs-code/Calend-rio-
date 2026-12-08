const clamp=(x,a=0,b=1)=>Math.min(b,Math.max(a,x));
const smooth=x=>{x=clamp(x);return x*x*(3-2*x);};
const env=(t,a,b,c,d)=>smooth((t-a)/(b-a))*(1-smooth((t-c)/(d-c)));
const RAD=Math.PI/180;
export const seq=[
 {t:[.31,.55,.67,.86],n:'indicador',deg:[48,42,24],z:-.045},
 {t:[.91,1.11,1.23,1.42],n:'medio',deg:[50,44,25],z:.025},
 {t:[1.47,1.66,1.81,1.99],n:'anelar',deg:[48,43,23],z:.08},
 {t:[2.03,2.21,2.32,2.48],n:'polegar',deg:[31,43],z:.40}
];
export function control(t, mode='teste'){
 const fingers={polegar:[0,0],indicador:[0,0,0],medio:[0,0,0],anelar:[0,0,0]};
 let wrist=0,giro=0;
 if(mode==='aceno'){
   let k=env(t,.10,.28,1.24,1.49);
   wrist=.32*Math.sin(2*Math.PI*(t-.12)*1.9)*k;
   giro=.11*Math.sin(2*Math.PI*t*1.6)*k;
   for(const [i,D] of seq.entries()){
      let u=env(t,.09+i*.065,.21+i*.065,.31+i*.072,.50+i*.072)
            +.83*env(t,.64+i*.06,.78+i*.06,.86+i*.06,1.04+i*.075);
      fingers[D.n]=D.deg.map((d,j)=>d*RAD*Math.min(1,u)*(.36+j*.095));
   }
 }else{
   for(const D of seq){
     let u=env(t,...D.t);
     fingers[D.n]=D.deg.map(d=>d*RAD*u);
   }
   const wave=env(t,2.52,2.70,4.12,4.37);
   wrist=.29*Math.sin(2*Math.PI*(t-2.55)*1.89)*wave;
   giro=.12*Math.sin(2*Math.PI*t*1.6)*wave;
   for(const [i,D] of seq.entries()){
    let u=(env(t,2.60+i*.082,2.74+i*.081,2.87+i*.079,3.06+i*.081)
        +.79*env(t,3.28+i*.064,3.44+i*.061,3.58+i*.073,3.77+i*.08));
    fingers[D.n]=fingers[D.n].map((v,j)=>v+D.deg[j]*RAD*Math.min(1,u)*(.37+j*.11));
   }
 }
 return {fingers,wrist,giro};
}
// Affine transforms, row-major 3×4. Every child inherits preceding
// bones of that finger only. X curls toward Z; Z spreads across palm.
const I=()=>[1,0,0,0,0,1,0,0,0,0,1,0];
function times(a,b){
 const m=[];
 for(let i=0;i<3;i++)for(let j=0;j<4;j++)m.push(a[i*4]*b[j]+a[i*4+1]*b[4+j]+a[i*4+2]*b[8+j]+(j===3?a[i*4+3]:0));
 return m;
}
const rx=(r)=>[1,0,0,0,0,Math.cos(r),-Math.sin(r),0,0,Math.sin(r),Math.cos(r),0];
const ry=(r)=>[Math.cos(r),0,Math.sin(r),0,0,1,0,0,-Math.sin(r),0,Math.cos(r),0];
const rz=(r)=>[Math.cos(r),-Math.sin(r),0,0,Math.sin(r),Math.cos(r),0,0,0,0,1,0];
function eixo([x,y,z],a){
 const c=Math.cos(a),s=Math.sin(a),d=1-c;
 return [c+x*x*d,x*y*d-z*s,x*z*d+y*s,0, y*x*d+z*s,c+y*y*d,y*z*d-x*s,0, z*x*d-y*s,z*y*d+x*s,c+z*z*d,0];
}
function pivot(m,j){
 const a=m.slice();for(let i=0;i<3;i++)a[4*i+3]=j[i]-m[4*i]*j[0]-m[4*i+1]*j[1]-m[4*i+2]*j[2];return a;
}
export function calcularOssos(rig,pose){
 const out=[];
 for(const B of rig.bones){
   let m=I();
   if(B.name==='punho')m=pivot(times(rz(pose.wrist),times(ry(pose.giro),eixo([.76,.649923072,0],pose.roll??0))),B.j);
   else if(B.name!=='antebraco'){
     const [_,name,j]=B.name.match(/^(\D+)(\d+)$/);const idx=+j-1;
     const flex=pose.fingers[name][idx];
     // thumb opposes the palm along a different axis.
     if(name==='polegar')m=times(ry(-flex*.20),times(rz(-flex*.23),eixo(B.axis,flex*.92)));
     else m=eixo(B.axis,flex);
     m=pivot(m,B.j);
   }
   out.push(B.parent<0?m:times(out[B.parent],m));
 }
 return out;
}
export function aplicar(m,v){return [m[0]*v[0]+m[1]*v[1]+m[2]*v[2]+m[3], m[4]*v[0]+m[5]*v[1]+m[6]*v[2]+m[7],m[8]*v[0]+m[9]*v[1]+m[10]*v[2]+m[11]];}
export function pele(bind,out,mats) {
 for(let i=0,v=0;i<bind.length;i+=14,v+=6){
   const x=bind[i],y=bind[i+1],z=bind[i+2],nx=bind[i+3],ny=bind[i+4],nz=bind[i+5];let px=0,py=0,pz=0,a=0,b=0,c=0;
   for(let j=0;j<4;j++){
     const w=bind[i+10+j];if(!w)continue;
     const m=mats[bind[i+6+j]];
     px+=(m[0]*x+m[1]*y+m[2]*z+m[3])*w;py+=(m[4]*x+m[5]*y+m[6]*z+m[7])*w;pz+=(m[8]*x+m[9]*y+m[10]*z+m[11])*w;
     a+=(m[0]*nx+m[1]*ny+m[2]*nz)*w;b+=(m[4]*nx+m[5]*ny+m[6]*nz)*w;c+=(m[8]*nx+m[9]*ny+m[10]*nz)*w;
   }
   out[v]=px;out[v+1]=py;out[v+2]=pz;out[v+3]=a;out[v+4]=b;out[v+5]=c;
 }
 return out;
}
export function camera({yaw=0,roll=0,pitch=0,cx=0,cy=0}={}){
 const R=times(rz(roll),times(rx(pitch),ry(yaw)));
 return new Float32Array([R[0],R[4],R[8], R[1],R[5],R[9],R[2],R[6],R[10]]);
}
