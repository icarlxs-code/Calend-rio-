import { montarBraco, pos } from './bracos-pose.js';
const SIZE=1024;
const VS=`attribute vec3 p,n;
varying vec3 vN,vP;
void main(){vN=n;vP=p;gl_Position=vec4(2.*p.x/1343.-1.,1.-2.*p.y/1171.,-.0045*p.z,1.);}`;
const FS=`precision mediump float;
varying vec3 vN,vP;
uniform float idle;
void main(){
 vec3 N=normalize(vN),key=normalize(vec3(-.33,.72,.84));
 float d=.5+.5*dot(N,key);
 vec3 color=mix(vec3(.855,.225,.016),vec3(1.,.446,.076),d*.88+max(0.,N.z)*.065);
 float matte=pow(max(0.,dot(N,normalize(key+vec3(0.,0.,1.)))),16.)*.075;
 color=mix(color,vec3(1.,.65,.343),matte);
 float front=idle*smoothstep(712.,812.,vP.y)*smoothstep(4.,30.,vP.z);
 gl_FragColor=vec4(color,.48+.52*front);
}`;
const keep=(x,limit)=>Math.max(-limit,Math.min(limit,x||0));
export function poseBracoVivo(estado={}, B, t, lado){
 const wave=lado==='l'&&Number.isFinite(estado.aceno)&&estado.aceno>=0&&estado.aceno<2.24;
 if(wave)return pos(estado.aceno);
 if(!B||estado.objeto||estado.toque)return null;
 const motion=keep(estado.desvio,.44);
 const aberto=estado.pose==='cima'||estado.pose==='aberto';
 // Preserve the contact, reach and props authored in the original Rig.
 if(B.destino||B.pega||B.mao?.some((n,i)=>i<2&&n>=2))return null;
 const a=pos(aberto?.70:0);
 a.shoulder+=motion*(aberto?.68:.78)+(aberto&&estado.pose==='cima'?.36:0);
 a.elbow+=motion*.23;
 a.wrist+=keep(estado.pulso,.36)*.52;
 a.depth+=keep(estado.inercia,.33);
 return a;
}
export async function carregaMalha(base){
 const [rig,...parts]=await Promise.all(['rig.json',...Array.from({length:6},(_,n)=>'mao-v1-'+n+'.mesh')].map(async (n,i)=>{
  const r=await fetch(new URL(n,base));if(!r.ok)throw new Error('Malha do Sininho indisponível');
  return i?r.arrayBuffer():r.json();
 }));
 const raw=new ArrayBuffer(parts.reduce((s,p)=>s+p.byteLength,0));
 let cursor=0;
 for(const p of parts){new Uint8Array(raw,cursor,p.byteLength).set(new Uint8Array(p));cursor+=p.byteLength;}
 const bind=new Float32Array(raw,0,rig.vertices*14);
 const idx=new Uint16Array(raw,bind.byteLength,rig.indices);
 if(raw.byteLength!==bind.byteLength+idx.byteLength)throw new Error('Malha do Sininho inválida');
 return {rig,bind,idx};
}
export class BracosGPU {
 constructor(g,{rig,bind,idx}){
  this.g=g;this.rig=rig;this.bind=bind;this.total=idx.length;
  this.temp=new Float32Array(rig.vertices*6);
  this.area=new Float32Array(this.temp.length);
  this.pr=g.createProgram();
  for(const [kind,src] of [[g.VERTEX_SHADER,VS],[g.FRAGMENT_SHADER,FS]]){
   const sh=g.createShader(kind);g.shaderSource(sh,src);g.compileShader(sh);
   if(!g.getShaderParameter(sh,g.COMPILE_STATUS))throw new Error(g.getShaderInfoLog(sh));
   g.attachShader(this.pr,sh);g.deleteShader(sh);
  }
  g.linkProgram(this.pr);
  if(!g.getProgramParameter(this.pr,g.LINK_STATUS))throw new Error(g.getProgramInfoLog(this.pr));
  this.p=g.getAttribLocation(this.pr,'p');this.n=g.getAttribLocation(this.pr,'n');
  this.idle=g.getUniformLocation(this.pr,'idle');
  this.pos=g.createBuffer();g.bindBuffer(g.ARRAY_BUFFER,this.pos);
  g.bufferData(g.ARRAY_BUFFER,this.area.byteLength,g.DYNAMIC_DRAW);
  this.ids=g.createBuffer();g.bindBuffer(g.ELEMENT_ARRAY_BUFFER,this.ids);g.bufferData(g.ELEMENT_ARRAY_BUFFER,idx,g.STATIC_DRAW);
  this.tex=g.createTexture();g.activeTexture(g.TEXTURE6);g.bindTexture(g.TEXTURE_2D,this.tex);
  g.texImage2D(g.TEXTURE_2D,0,g.RGBA,SIZE,SIZE,0,g.RGBA,g.UNSIGNED_BYTE,null);
  for(const [p,v] of [[g.TEXTURE_MIN_FILTER,g.LINEAR],[g.TEXTURE_MAG_FILTER,g.LINEAR],[g.TEXTURE_WRAP_S,g.CLAMP_TO_EDGE],[g.TEXTURE_WRAP_T,g.CLAMP_TO_EDGE]])g.texParameteri(g.TEXTURE_2D,p,v);
  this.fb=g.createFramebuffer();g.bindFramebuffer(g.FRAMEBUFFER,this.fb);
  g.framebufferTexture2D(g.FRAMEBUFFER,g.COLOR_ATTACHMENT0,g.TEXTURE_2D,this.tex,0);
  const depth=g.createRenderbuffer();g.bindRenderbuffer(g.RENDERBUFFER,depth);
  g.renderbufferStorage(g.RENDERBUFFER,g.DEPTH_COMPONENT16,SIZE,SIZE);
  g.framebufferRenderbuffer(g.FRAMEBUFFER,g.DEPTH_ATTACHMENT,g.RENDERBUFFER,depth);
  const ok=g.checkFramebufferStatus(g.FRAMEBUFFER)===g.FRAMEBUFFER_COMPLETE;
  g.bindFramebuffer(g.FRAMEBUFFER,null);
  if(!ok)throw new Error('Buffer dos braços do Sininho indisponível');
 }
 desenha(P){
  const poses=['l','r'].map(l=>poseBracoVivo(P.bracosAtor?.[l],P.braco?.[l],P.tempo,l));
  const flags=poses.map(Boolean).map(Number);
  if(!flags.some(Boolean))return flags;
  const sig=JSON.stringify(poses);
  if(sig===this.last)return flags;
  const g=this.g;
  g.activeTexture(g.TEXTURE6);g.bindTexture(g.TEXTURE_2D,null);
  g.bindFramebuffer(g.FRAMEBUFFER,this.fb);g.viewport(0,0,SIZE,SIZE);
  g.useProgram(this.pr);g.clearColor(0,0,0,0);g.enable(g.DEPTH_TEST);
  g.clear(g.COLOR_BUFFER_BIT|g.DEPTH_BUFFER_BIT);
  g.bindBuffer(g.ARRAY_BUFFER,this.pos);g.bindBuffer(g.ELEMENT_ARRAY_BUFFER,this.ids);
  for(const [k,o] of [[this.p,0],[this.n,12]]){
   g.enableVertexAttribArray(k);g.vertexAttribPointer(k,3,g.FLOAT,false,24,o);
  }
  try {
   for(const [i,C] of poses.entries()){
    if(!C)continue;
    montarBraco(this.rig,this.bind,this.temp,this.area,C,i?1:-1);
    g.uniform1f(this.idle,C.relax);
    g.bufferSubData(g.ARRAY_BUFFER,0,this.area);g.drawElements(g.TRIANGLES,this.total,g.UNSIGNED_SHORT,0);
   }
  } finally {
   g.disableVertexAttribArray(this.p);g.disableVertexAttribArray(this.n);
   g.bindFramebuffer(g.FRAMEBUFFER,null);g.disable(g.DEPTH_TEST);
   g.bindTexture(g.TEXTURE_2D,this.tex);
  }
  this.last=sig;
  return flags;
 }
}
