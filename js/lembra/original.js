/* A mesma pintura RGBA e a mesma deformação contínua do GIF aprovado.
   Coordenadas da pintura: 1343×1171. Não importa desenho/silhueta/mãos da
   implementação anterior: o Rig só fornece cinemática, expressão e áudio. */
const VS = `attribute vec2 a; void main(){gl_Position=vec4(a,0.,1.);}`;
const FS = `
#ifdef GL_FRAGMENT_PRECISION_HIGH
precision highp float;
#else
precision mediump float;
#endif
uniform vec2 uRes;
uniform mat3 uInv;
uniform sampler2D uArt,uEyes,uMarks,uPlate,uRest,uHand;
uniform vec4 uRain,uLid,uBrow,uMouth,uPup,uFX,uLR;
uniform vec2 uFace,uFeetL,uFeetR,uElL,uElR;
uniform vec3 uTint,uHandL,uHandR;
uniform vec4 uFinger,uGestL,uGestR;
uniform float uT,uBad,uBend,uCover;
const vec2 SZ=vec2(1343.,1171.);
vec4 src(sampler2D im,vec2 p) {
 return texture2D(im,clamp(p/SZ,vec2(0.),vec2(1.)));
}
float gauss(vec2 x){return exp(-dot(x,x));}
vec2 rot(vec2 p,float a){float c=cos(a),s=sin(a);return mat2(c,s,-s,c)*p;}
float band(float x,float lo,float hi,float l,float h){return smoothstep(lo,hi,x)*(1.-smoothstep(l,h,x));}
vec4 over(vec4 dst,vec4 top){
 float a=top.a+dst.a*(1.-top.a);
 return vec4((top.rgb*top.a+dst.rgb*dst.a*(1.-top.a))/max(a,.0001),a);
}
float capsule(vec2 p,vec2 a,vec2 b,float r){
 vec2 q=b-a; return length(p-a-q*clamp(dot(p-a,q)/max(.1,dot(q,q)),0.,1.))-r;
}
vec4 fingers(vec2 p,float pose,vec4 rest){
 if(pose<.5)return rest;
 vec2 ends=vec2(-10.,72.);float a=capsule(p,vec2(-5.,-24.),vec2(-1.,11.),36.);
 float thumb=capsule(p,vec2(24.,1.),pose>2.5&&pose<3.5?vec2(37.,70.):vec2(49.,26.),13.);
 for(int n=0;n<4;n++){
   float i=float(n), x=i*17.5-37.;
   float extend=0.;
   if(pose<1.5)extend=1.;
   else if(pose>3.5&&pose<4.5&&n==2)extend=1.;
   else if(pose>4.5&&(n==1||n==2))extend=1.;
   ends=vec2(x+(i-1.5)*mix(0.,9.5,extend),mix(26.+i*1.8,75.-abs(i-1.5)*11.,extend));
   float d=capsule(p,vec2(x*.78,6.),ends,mix(12.,10.5,extend));
   a=min(a,d);
 }
 a=min(a,thumb);
 if(pose>1.5&&pose<2.5)return rest;
 vec3 color=mix(vec3(1.,.484,.106),vec3(.958,.314,.013),smoothstep(-43.,8.,a)*.50+smoothstep(2.,96.,p.y)*.35);
 return vec4(color,1.-smoothstep(-1.4,1.4,a));
}
vec4 arm(vec2 p,vec3 v,vec2 el,vec2 shoulder,float side,float finger,vec4 gest){
 vec2 lo=min(min(v.xy,shoulder),el)-vec2(106.);
 vec2 hi=max(max(v.xy,shoulder),el)+vec2(106.);
 if(any(lessThan(p,lo))||any(greaterThan(p,hi)))return vec4(0.);
 vec2 d=(p-v.xy)*vec2(side,1.);
 d=rot(d,-v.z*side);
 vec2 q=vec2(180.,851.)+d;
 float f=gauss((q-vec2(183.,850.))/vec2(66.,64.));
 q.x+=finger*13.*f;
 q.y-=finger*13.*f;
 float gesture=gauss((q-vec2(159.,874.))/vec2(35.,39.));
 q.y+=gest.w*11.*gesture; q.x+=gest.w*4.*gesture;
 vec2 uv=(q-vec2(136.,669.))/vec2(154.,265.);
 vec4 palm=vec4(0.);
 if(min(uv.x,uv.y)>=0.&&max(uv.x,uv.y)<=1.)palm=texture2D(uHand,uv);
 // Shoulder and wrist share the same arm curve. The painted hand rides its
 // end tangent; the union is covered by its original painted thumbs/shadows.
 vec4 from=fingers(d,gest.x,palm), to=fingers(d,gest.y,palm);
 float cov=mix(from.a,to.a,gest.z);
 palm=vec4(mix(from.rgb*from.a,to.rgb*to.a,gest.z)/max(.0001,cov),cov);
 vec2 prev=shoulder;
 vec2 end=v.xy+rot(vec2(8.*side,4.),v.z)*.65;
 float dist=9999., u=0.;
 for(int i=1;i<=9;i++){
   float t=float(i)/9.;
   vec2 next=mix(mix(shoulder,el,t),mix(el,end,t),t);
   vec2 ab=next-prev;
   float k=clamp(dot(p-prev,ab)/max(1.,dot(ab,ab)),0.,1.);
   float md=length(p-prev-ab*k)-mix(44.,36.,t);
   if(md<dist){dist=md;u=t;}
   prev=next;
 }
 vec3 c=mix(vec3(1.,.435,.035),vec3(.976,.332,.024),u*.64);
 c*=1.-.12*smoothstep(-23.,0.,dist)*(1.-smoothstep(-.3,.6,-(p.x-v.x)*side/56.));
 return over(vec4(c,1.-smoothstep(-1.4,1.4,dist)),palm);
}
void main() {
 vec2 world=(uInv*vec3(gl_FragCoord.x,uRes.y-gl_FragCoord.y,1.)).xy;
 vec2 p=(world-vec2(384.,902.))/1.23+vec2(542.,1101.);
 if(p.x < -120. || p.x > 1470. || p.y < -130. || p.y > 1350.) {
   gl_FragColor=vec4(0.);return;
 }
 float rain=uRain.x;
 // In rain, side, proportions and silhouette are exactly those of the original.
 // The shaft and closed hand share a pivot; cloth warps only beyond the crown.
 float useRain=step(.5,rain);
 float k=smoothstep(754.,888.,p.x)*band(p.y,445.,530.,722.,793.);
 float canopy=(1.-smoothstep(365.,460.,p.y))*(1.-smoothstep(340.,445.,p.y)*(1.-smoothstep(235.,570.,p.x)));
 float shaft=smoothstep(811.,882.,p.x)*(1.-smoothstep(670.,739.,p.y));
 float noArch=1.-(1.-smoothstep(650.,718.,p.x))*smoothstep(246.,272.,p.y);
 float prop=max(canopy,max(shaft,k))*noArch;
 if(useRain>.5){
   vec2 pivot=vec2(911.,619.);
   p=mix(p,pivot+rot(p-pivot-uRain.yz,-uRain.w),prop);
   float cloth=(1.-smoothstep(254.,415.,p.y))*smoothstep(180.,373.,abs(p.x-965.))*noArch;
   p.y-=5.*sin(5.1*uT+p.x*.013)*cloth;
 }
 float root=1.-smoothstep(390.,947.,p.y);
 p.x-=uBend*.67*root;
 p+=mix(uFeetL,uFeetR,smoothstep(493.,592.,p.x)) * -smoothstep(942.,1070.,p.y);
 p.x-=uBad*62.*band(p.x,440.,489.,601.,655.)*band(p.y,875.,931.,983.,1010.);
 vec4 img=useRain>.5?src(uPlate,p):src(uRest,p);
 vec4 color=img;
 // The independently pivoted eyebrows are the exact pixels from the original.
 vec2 q=p-uFace*.28;
 if(q.y>330.&&q.y<568.&&q.x>305.&&q.x<779.){
   bool l=q.x<542.;
   vec2 c=l?vec2(433.,467.):vec2(639.,466.);
   vec2 t=rot(q-c-vec2(0.,l?uBrow.x:uBrow.z),-(l?uBrow.y:uBrow.w))+c;
   float m=src(uMarks,t).g;
   color.rgb=mix(img.rgb,src(uArt,t).rgb,m);
 }
 if(q.y>491.&&q.y<721.&&q.x>333.&&q.x<761.){
   vec2 m=src(uEyes,q).rg;
   bool l=m.r>m.g;
   float rim=max(m.r,m.g);
   float yy=602.+11.*(1.-pow(abs(clamp((q.x-(l?442.:640.))/90.,-1.,1.)),2.));
   float lid=max(l?uLid.x:uLid.y,uLid.z*.64);
   float open=max(.04,1.-lid);
   vec2 t=vec2(q.x,(q.y-yy)/open+yy);
   vec2 mm=src(uEyes,t).rg;
   float inside=l?mm.r:mm.g;
   vec2 center=l?vec2(473.,603.):vec2(616.,603.);
   vec2 off=(uPup.xy+(l?uLR.xy:uLR.zw))*.55;
   vec2 z=(t-center-off)/uPup.z+center;
   float zMask=src(uMarks,z).r;
   vec3 white=vec3(.978,.974,.973);
   vec3 iris=mix(white,src(uArt,z).rgb,zMask);
   float base=src(uMarks,t).r;
   vec3 sclera=mix(src(uArt,t).rgb,white,base);
   vec3 eye=mix(sclera,iris,clamp(zMask+base,0.,1.));
   vec3 lidColor=vec3(.998,.465,.098);
   float trace=exp(-pow(abs((q.y-yy)/3.8),2.))*(1.-smoothstep(65.,87.,abs(q.x-(l?442.:640.))));
   lidColor=mix(lidColor,vec3(.40,.17,.045),trace*smoothstep(.74,.99,lid)*.84);
   // Stable in the neutral frame; the reference is never traced as a new eye.
   if(length(off)<.15&&abs(uPup.z-1.)<.006&&lid<.005&&length(uFace)<.15)eye=src(uArt,t).rgb;
   if(uFX.z==1.){ // hearts
      vec2 g=(t-center)/38.;g.y=-g.y+.19;float k2=dot(g,g)-1.;float h=k2*k2*k2-g.x*g.x*g.y*g.y*g.y;
      eye=mix(white,vec3(.9,.12,.11),1.-smoothstep(-.1,.13,h));
   }else if(uFX.z==2.){ // startled dots
      eye=mix(white,vec3(.20,.12,.07),1.-smoothstep(17.,21.,length(t-center-off)));
   }else if(uFX.z>=3.&&uFX.z<9.){
      vec2 g=(t-center-off)/40.;float d=length(g);float effect=0.;vec3 ink=vec3(.22,.13,.09);
      if(uFX.z==3.) effect=(1.-smoothstep(.1,.2,abs(sin(atan(g.y,g.x)-d*8.-uT*3.))))*(1.-smoothstep(.66,.96,d));
      else if(uFX.z==4.)effect=1.-smoothstep(.09,.17,abs(g.y)+max(0.,abs(g.x)-.86));
      else if(uFX.z==5.){ ink=vec3(.08,.54,.29);
       effect=max((1.-smoothstep(.08,.15,abs(g.x+.025)))*(1.-smoothstep(.72,.87,abs(g.y))), (1.-smoothstep(.085,.17,abs(length(vec2(g.x*1.22,g.y-sign(g.y)*.30))-.32)))*smoothstep(.03,.22,abs(g.y+g.x*sign(g.y)))); }
      else if(uFX.z==5.) effect=1.-smoothstep(.11,.23,abs(abs(g.x)-abs(g.y))+.33*max(0.,d-.75));
      else if(uFX.z==6.){ink=vec3(1.,.60,.10);effect=1.-smoothstep(-.05,.07,d-(.66+.20*cos(5.*atan(g.y,g.x)+uT*.55)));}
      else if(uFX.z==7.)effect=1.-smoothstep(.09,.21,abs(abs(g.x)-abs(g.y))+max(0.,d-.65));
      else effect=1.-smoothstep(.66,.84,max(abs(g.x)*.83,abs(g.y)*1.27));
      eye=mix(white,ink,effect);
   }
   if(lid>.005 || length(uFace)>.15 || length(off)>.15 || abs(uPup.z-1.)>.006 || uFX.z>0.)
     color.rgb=mix(color.rgb,mix(lidColor,eye,inside*(1.-smoothstep(.92,1.,lid))),rim);
   else color.rgb=mix(color.rgb,src(uArt,t).rgb,rim);
 }
 // Mouth, tongue and outline are sampled from the same painting. Existing
 // visemes drive width/open/roundness; they don't cycle a premade video.
 if(q.y>632.&&q.y<848.&&q.x>407.&&q.x<688.){
   vec2 c=vec2(542.,723.);
   float width=.69+.31*uMouth.y-.17*uMouth.w;
   float o=clamp(uMouth.x,0.,1.18);
   float dy=(q.y-c.y)+(1.-o)*8.;
   float dx=q.x-c.x;
   float curv=(.78-uMouth.z)*22.*(1.-min(1.,pow(abs(dx/(76.*width)),2.)));
   vec2 t=c+vec2(dx/max(.44,width),(dy+curv)/max(.045,o));
   float oval=length(vec2(dx/max(21.,52.*width),dy/max(7.,46.*o)));
   float paint=src(uMarks,t).b;
   vec3 lips=src(uArt,t).rgb;
   paint=mix(paint,1.-smoothstep(.96,1.035,oval),smoothstep(.27,.95,uMouth.w));
   lips=mix(lips,mix(vec3(.59,.085,.07),vec3(.81,.16,.12),smoothstep(-18.,20.,dy)),smoothstep(.3,.95,uMouth.w));
   if(o<.055){
      float limit=max(30.,71.*width);
      paint=(1.-smoothstep(3.2,5.2,abs(dy+uMouth.z*16.*pow(abs(dx/limit),2.)-uMouth.z*7.)))*(1.-smoothstep(limit-8.,limit,abs(dx)));
      lips=vec3(.57,.105,.027);
   }else{
      float redTongue=smoothstep(.66,.84,lips.r)*smoothstep(.14,.21,lips.g);
      lips=mix(lips,vec3(.54,.085,.065),redTongue*(1.-uFX.x));
      float teeth=(1.-smoothstep(5.,9.,abs(dy+16.*o)))*(1.-smoothstep(33.,49.,abs(dx)))*smoothstep(.13,.55,uFX.y);
      lips=mix(lips,vec3(.999,.945,.903),teeth);
   }
   color.rgb=mix(color.rgb,lips,paint);
 }
 float cheeks=max(gauss((q-vec2(371.,713.))/vec2(52.,32.)),gauss((q-vec2(728.,713.))/vec2(52.,32.)));
 color.rgb=mix(color.rgb,vec3(1.,.248,.16),cheeks*uPup.w*.33);
 if(uFX.w>0.){
   float tear=max(gauss((q-vec2(386.,710.+mod(uT*155.,72.)))/vec2(6.,19.)),gauss((q-vec2(709.,686.+mod(uT*135.,75.)))/vec2(6.,19.)));
   color.rgb=mix(color.rgb,vec3(.43,.79,.99),tear*uFX.w*.78);
 }
 if(useRain<.5&&uCover<.5){
   vec4 hands=over(arm(p,uHandR,uElR,vec2(748.,697.),-1.,uFinger.y,uGestR),arm(p,uHandL,uElL,vec2(301.,697.),1.,uFinger.x,uGestL));
   color=over(hands,color);
 }
 color.rgb*=uTint;
 gl_FragColor=vec4(color.rgb*color.a,color.a);
}`;
const fx = Object.freeze({ coracao:1, coracoes:1, ponto:2, pontinho:2, espiral:3, sono:4, fechado:4, meia:4, cifrao:5, estrela:6, estrelas:6, xis:7, oculos:8, aperta:9 });
const finite=(v, f=0)=>Number.isFinite(v)?v:f;
const clamp=(v,a,b)=>Math.min(b,Math.max(a,finite(v)));
export const texturasOriginais=['arte-aprovada.png','olhos.png','expressoes.png','placa.webp','repouso.webp','mao-solta.webp'];
export class Original {
 constructor(canvas, images) {
   const g=canvas.getContext('webgl',{alpha:true,premultipliedAlpha:true,antialias:false});
   if(!g)throw new Error('WebGL indisponível');
   this.gl=g;this.cv=canvas; this.pr=g.createProgram();
   for(const [k,s] of [[g.VERTEX_SHADER,VS],[g.FRAGMENT_SHADER,FS]]){
     const sh=g.createShader(k);g.shaderSource(sh,s);g.compileShader(sh);
     if(!g.getShaderParameter(sh,g.COMPILE_STATUS))throw new Error(g.getShaderInfoLog(sh));
     g.attachShader(this.pr,sh);g.deleteShader(sh);
   }
   g.linkProgram(this.pr);
   if(!g.getProgramParameter(this.pr,g.LINK_STATUS))throw new Error(g.getProgramInfoLog(this.pr));
   g.useProgram(this.pr);
   this.u={};
   for(let i=0;i<g.getProgramParameter(this.pr,g.ACTIVE_UNIFORMS);i++){
     const {name}=g.getActiveUniform(this.pr,i);this.u[name]=g.getUniformLocation(this.pr,name);
   }
   const b=g.createBuffer();g.bindBuffer(g.ARRAY_BUFFER,b);
   g.bufferData(g.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),g.STATIC_DRAW);
   const a=g.getAttribLocation(this.pr,'a');g.enableVertexAttribArray(a);g.vertexAttribPointer(a,2,g.FLOAT,false,0,0);
   const samplers=['uArt','uEyes','uMarks','uPlate','uRest','uHand'];
   images.forEach((im,i)=>{
     g.activeTexture(g.TEXTURE0+i);g.bindTexture(g.TEXTURE_2D,g.createTexture());
     for(const k of [g.TEXTURE_MIN_FILTER,g.TEXTURE_MAG_FILTER])g.texParameteri(g.TEXTURE_2D,k,g.LINEAR);
     for(const k of [g.TEXTURE_WRAP_S,g.TEXTURE_WRAP_T])g.texParameteri(g.TEXTURE_2D,k,g.CLAMP_TO_EDGE);
     g.pixelStorei(g.UNPACK_PREMULTIPLY_ALPHA_WEBGL,false);
     g.pixelStorei(g.UNPACK_COLORSPACE_CONVERSION_WEBGL,g.NONE);
     g.texImage2D(g.TEXTURE_2D,0,g.RGBA,g.RGBA,g.UNSIGNED_BYTE,im);
     g.uniform1i(this.u[samplers[i]],i);
   });
 }
 desenha(vista, P){
   const gl=this.gl,U=this.u,cv=this.cv;
   const e=vista.esc*(P.guardaOriginal?.enquadra||1),s=vista.vira||1,r=vista.gira||0,[ax,ay]=vista.amassa||[1,1],up=vista.sobe||0;
   const c=Math.cos(r),t=Math.sin(r);
   const A=e*s*c*ax,B=e*t*ax,C=-e*s*t*ay,D=e*c*ay;
   const OX=vista.x-(P.guardaOriginal?.desloca||0)-A*384-C*902+e*s*t*up,OY=vista.y-B*384-D*902-e*c*up;
   const det=A*D-C*B, a=D/det,b=-B/det,k=-C/det,d=A/det;
   if(!Number.isFinite(a))return;
   gl.viewport(0,0,cv.width,cv.height);gl.useProgram(this.pr);
   gl.uniformMatrix3fv(U.uInv,false,[a,b,0,k,d,0,-(a*OX+k*OY),-(b*OX+d*OY),1]);
   const set=(key,...v)=>gl['uniform'+v.length+'f'](U[key],...v);
   set('uRes',cv.width,cv.height);
   const fase=finite(P.tempo), r0=P.guardaOriginal;
   set('uRain',+!!r0,r0?4*Math.sin(fase*1.31+.52):0,r0?-7*Math.sin(fase*1.31-.55):0,r0?.angulo||0);
   set('uT',fase%1200);set('uBad',finite(P.badalo));set('uBend',finite(P.bend));
   set('uTint',...(P.luz||[1,1,1]));
   set('uLid',...(P.palpebra||[0,0]),finite(P.alegre),0);
   set('uBrow',...(P.sob||[0,0,0,0]));
   set('uMouth',...(P.boca||[.95,.97,.78,0]));
   set('uPup',...(P.pupila||[0,0]),clamp(finite(P.pupScale,1),.52,1.3),finite(P.blush));
   const lr=P.pupOffset||{};
   set('uLR',...(lr.l||[0,0]),...(lr.r||[0,0]));
   set('uFace',...(P.rosto||[0,0]));
   set('uFX',finite(P.lingua,1),finite(P.dentes),Object.hasOwn(fx,P.faceFx)?fx[P.faceFx]:0,+(P.lagrima||0));
   set('uCover',+!!P.semBracos);
   const L=P.braco?.l,R=P.braco?.r;
   function hand(B,k){
     if(!B)return [k===1?180:904,826,0];
     const ang=B.ang||0;
     const q=[B.W[0]+Math.cos(ang)*52,B.W[1]+Math.sin(ang)*52];
     return [542+(q[0]-384)/1.23, 1101+(q[1]-902)/1.23, ang-Math.PI/2];
   }
   set('uHandL',...hand(L,1));set('uHandR',...hand(R,-1));
   const elbow=(B,k)=>B?[542+(B.E[0]-384)/1.23,1101+(B.E[1]-902)/1.23]:[k===1?212:872,770];
   set('uElL',...elbow(L,1));set('uElR',...elbow(R,-1));
   set('uFinger',finite(L?.fecha)-finite(L?.abre)*.75,finite(R?.fecha)-finite(R?.abre)*.75,0,0);
   set('uGestL',...(L?.mao||[0,0,0,1]));set('uGestR',...(R?.mao||[0,0,0,1]));
   for(const [lado,k] of [['l','L'],['r','R']]){
     const F=P.perna?.[lado];
     set('uFeet'+k,F?(F.A[0]-F.K[0])*.6:0,F?(F.A[1]-F.K[1]-92)*.7:0);
   }
   gl.drawArrays(gl.TRIANGLES,0,3);
 }
}
// Sem WebGL ou no intervalo de recuperação do contexto, permanece o
// mesmo personagem. O Canvas preserva o movimento global da mola e a identidade.
class OriginalCanvas {
 constructor(canvas,images){
   this.cv=canvas;this.ctx=canvas.getContext('2d');this.images=images;
 }
 desenha(v,P){
   const c=this.ctx, r=P.guardaOriginal;
   const e=v.esc*(r?.enquadra||1)*1.23, [sx,sy]=v.amassa||[1,1];
   c.setTransform(1,0,0,1,0,0);c.clearRect(0,0,this.cv.width,this.cv.height);
   c.translate(v.x-(r?.desloca||0),v.y);c.scale(v.vira||1,1);
   c.rotate(v.gira||0);c.translate(0,-(v.sobe||0)*v.esc);
   c.scale(e*sx,e*sy);c.translate(-542,-1101);
   if(!r&&!P.semBracos){
     const hand=this.images[5];
     for(const [side,k] of [['l',1],['r',-1]]){
       const B=P.braco[side], x=542+(B.W[0]-384)/1.23, y=1101+(B.W[1]-902)/1.23;
       c.save();c.strokeStyle='#f46a09';c.lineWidth=73;c.lineCap='round';
       c.beginPath();c.moveTo(k===1?301:748,697);
       c.quadraticCurveTo(542+(B.E[0]-384)/1.23,1101+(B.E[1]-902)/1.23,x,y);
       c.stroke();c.translate(x,y);c.rotate(B.ang-Math.PI/2);c.scale(k,1);
       c.drawImage(hand,-44,-146);c.restore();
     }
   }
   const paint=this.images[r?0:6];c.drawImage(paint,0,0);
 }
}
export async function carregaOriginal(canvas,base,reserva){
 const images=await Promise.all(texturasOriginais.map(async name=>{
   const im=new Image();im.src=new URL(name,base).href;await im.decode();return im;
 }));
 if(reserva){
   const im=new Image();im.src=new URL('repouso-com-rosto.webp',base).href;await im.decode();
   return { gpu:new OriginalCanvas(canvas, [...images,im]),webgl:false };
 }
 return { gpu:new Original(canvas,images),webgl:true };
}
