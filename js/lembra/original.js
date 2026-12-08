import { mouthNaturalGLSL, drawMouthCanvas } from './face-natural.js';
import { BracosGPU, carregaMalha } from './bracos-gpu.js';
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
uniform sampler2D uArt,uEyes,uMarks,uPlate,uRest,uHand,uMesh;
uniform vec2 uMeshAtivo;
uniform vec4 uRain,uLid,uBrow,uMouth,uPup,uFX,uLR;
uniform vec2 uMouthNatural;
uniform vec2 uFace,uFeetL,uFeetR,uElL,uElR;
uniform vec3 uTint,uHandL,uHandR;
uniform vec4 uFinger,uGestL,uGestR;
uniform vec2 uFrente;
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
float join(vec2 p,vec2 a,vec2 b,float r0,float r1){
 vec2 q=b-a;float t=clamp(dot(p-a,q)/max(.1,dot(q,q)),0.,1.);
 return length(p-a-q*t)-mix(r0,r1,t);
}
float softUnion(float a,float b,float k){
 float h=max(k-abs(a-b),0.)/k;return min(a,b)-.25*k*h*h;
}
// Wrist-local skin, palm and fingers. Pose changes interpolate row by row
// before evaluating the surface: no crossfade between detached hand cutouts.
float outFinger(float pose,int n){
 if(pose<.5)return .27;
 if(pose<1.5)return 1.;
 if(pose<3.5)return .08;
 if(pose<4.5)return n==2?1.:.07;
 return n==1||n==2?1.:.07;
}
float palmD(vec2 d,float left,float right,float t,float curl,float poseScale){
 float a=join(d,vec2(0.,-9.),vec2(-2.,24.),27.,33.);
 float thumbUp=mix(1.-step(.48,abs(left-3.)),1.-step(.48,abs(right-3.)),t);
 vec2 tip=vec2(36.+thumbUp*1.5,20.+thumbUp*44.);
 float thumb=join(d,vec2(18.,6.),tip,15.,12.);
 a=softUnion(a,thumb,8.5);
 for(int n=0;n<4;n++){
   float i=float(n), x=i*17.6-31.;
   float f=mix(outFinger(left,n),outFinger(right,n),t);
   f=clamp(f+.13*curl*poseScale,0.,1.);
   vec2 knuckle=vec2(x*.97,30.+i*1.1);
   vec2 middle=vec2(x+(i-1.5)*5.*f,39.+12.*f-i);
   vec2 end=vec2(x+(i-1.5)*mix(-2.,11.,f),mix(39.+i*1.7,75.-abs(i-1.5)*10.,f));
   float digit=softUnion(join(d,knuckle,middle,11.3,10.4),join(d,middle,end,10.3,9.1),6.);
   a=softUnion(a,digit,5.8);
 }
 return a;
}
vec4 arm(vec2 p,vec3 v,vec2 control,vec2 shoulder,float side,float curl,vec4 gest,float front){
 vec2 lo=min(min(v.xy,shoulder),control)-vec2(123.);
 vec2 hi=max(max(v.xy,shoulder),control)+vec2(123.);
 if(any(lessThan(p,lo))||any(greaterThan(p,hi)))return vec4(0.);
 vec2 d=rot(p-v.xy,-v.z)*vec2(side,1.);
 float handD=palmD(d,gest.x,gest.y,gest.z,curl,gest.w);
 float armD=9999.,along=0.;
 vec2 prev=shoulder,near=shoulder;
 for(int i=1;i<=10;i++){
   float t=float(i)/10.;
   vec2 next=mix(mix(shoulder,control,t),mix(control,v.xy,t),t);
   vec2 ab=next-prev;
   float k=clamp(dot(p-prev,ab)/max(1.,dot(ab,ab)),0.,1.);
   vec2 nearest=prev+ab*k;
   float rad=mix(43.,22.,t)+6.*sin(t*3.14159);
   float md=length(p-nearest)-rad;
   if(md<armD){armD=md;near=nearest;along=t;}
   prev=next;
 }
 float wholeD=softUnion(armD,handD,21.);
 float shadeSide=normalize(p-near+vec2(.001)).x;
 float armShade=smoothstep(-24.,.1,armD)*(.45+.35*shadeSide)*smoothstep(.18,.65,along);
 vec3 color=mix(vec3(1.,.425,.054),vec3(.91,.294,.019),armShade*.68);
 // Reuse the paint only as pigment detail inside the new skin, not as
 // geometry. The original hand cannot leave a cut edge at the wrist.
 vec2 paintUv=(vec2(182.,836.)+vec2(d.x,d.y*.88)-vec2(136.,669.))/vec2(154.,265.);
 vec4 paint=texture2D(uHand,clamp(paintUv,0.,1.));
 float palm=smoothstep(-25.,17.,armD-handD);
 float occlusion=smoothstep(-13.,.2,handD)*(.46+.36*smoothstep(-35.,40.,d.x));
 vec3 handColor=mix(vec3(1.,.426,.051),vec3(.93,.267,.013),occlusion);
 float pigment=paint.a*(1.-smoothstep(5.,29.,abs(d.x))*.42)*(1.-abs(gest.x-gest.y)*.095);
 handColor=mix(handColor,paint.rgb,pigment*.29*smoothstep(0.,25.,d.y));
 color=mix(color,handColor,palm);
 // Front poses keep a gradual contact-to-shoulder blend in the same skin.
 float a=1.-smoothstep(-1.15,1.15,wholeD);
 return vec4(color,a*(front>.5?smoothstep(.28,.55,along+palm*.48):1.));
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
 float noArch=max(smoothstep(652.,719.,p.x),1.-smoothstep(224.,253.,p.y));
 float prop=max(canopy,max(shaft,k))*noArch;
 if(useRain>.5){
   vec2 pivot=vec2(911.,619.);
   vec2 shifted=mix(p,pivot+rot(p-pivot-uRain.yz,-uRain.w),prop);
   vec4 peek=src(uArt,shifted);
   // Paint in the handle-shaped arch is orange, never part of the canopy.
   if(!(p.x<723.&&p.y<420.&&peek.r>peek.b+.10))p=shifted;
   float cloth=(1.-smoothstep(254.,415.,p.y))*smoothstep(180.,373.,abs(p.x-965.))*noArch;
   if(!(p.x<723.&&p.y>246.))p.y-=5.*sin(5.1*uT+p.x*.013)*cloth;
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
   vec3 cleanEye=(useRain>.5?src(uPlate,t):src(uRest,t)).rgb;
   vec2 mm=src(uEyes,t).rg;
   float inside=l?mm.r:mm.g;
   vec2 center=l?vec2(473.,603.):vec2(616.,603.);
   vec2 off=(uPup.xy+(l?uLR.xy:uLR.zw))*.55;
   vec2 z=(t-center-off)/uPup.z+center;
   float zMask=src(uMarks,z).r;
   vec3 white=vec3(.978,.974,.973);
   vec3 iris=mix(white,src(uArt,z).rgb,zMask);
   float base=src(uMarks,t).r;
   vec3 sclera=mix(cleanEye,white,base);
   vec3 eye=mix(sclera,iris,clamp(zMask+base,0.,1.));
   vec3 lidColor=vec3(.998,.465,.098);
   float trace=exp(-pow(abs((q.y-yy)/3.8),2.))*(1.-smoothstep(65.,87.,abs(q.x-(l?442.:640.))));
   lidColor=mix(lidColor,vec3(.40,.17,.045),trace*smoothstep(.74,.99,lid)*.84);
   // Stable in the neutral frame; the reference is never traced as a new eye.
   if(length(off)<.15&&abs(uPup.z-1.)<.006&&lid<.005&&length(uFace)<.15)eye=cleanEye;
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
   else color.rgb=mix(color.rgb,cleanEye,rim);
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
      float redTongue=smoothstep(.66,.84,lips.r)*smoothstep(.14,.21,lips.g);
      lips=mix(lips,vec3(.54,.085,.065),redTongue*(1.-uFX.x));
      float teeth=(1.-smoothstep(5.,9.,abs(dy+16.*o)))*(1.-smoothstep(33.,49.,abs(dx)))*smoothstep(.13,.55,uFX.y);
      lips=mix(lips,vec3(.999,.945,.903),teeth);
   ${mouthNaturalGLSL}
   color.rgb=mix(color.rgb,lips,paint);
 }
 float cheeks=max(gauss((q-vec2(371.,713.))/vec2(52.,32.)),gauss((q-vec2(728.,713.))/vec2(52.,32.)));
 color.rgb=mix(color.rgb,vec3(1.,.248,.16),cheeks*uPup.w*.33);
 if(uFX.w>0.){
   float tear=max(gauss((q-vec2(386.,710.+mod(uT*155.,72.)))/vec2(6.,19.)),gauss((q-vec2(709.,686.+mod(uT*135.,75.)))/vec2(6.,19.)));
   color.rgb=mix(color.rgb,vec3(.43,.79,.99),tear*uFX.w*.78);
 }
 if(useRain<.5&&uCover<.5){
   vec4 l=uMeshAtivo.x>.5?vec4(0.):arm(p,uHandL,uElL,vec2(279.,688.),1.,uFinger.x,uGestL,0.);
   vec4 r=uMeshAtivo.y>.5?vec4(0.):arm(p,uHandR,uElR,vec2(801.,688.),-1.,uFinger.y,uGestR,0.);
   l.a*=1.-uMeshAtivo.x;r.a*=1.-uMeshAtivo.y;
   color=over(over(r,l),color);
   if(max(uMeshAtivo.x,uMeshAtivo.y)>.5){
     vec4 m=texture2D(uMesh,vec2(p.x/SZ.x,1.-p.y/SZ.y));
     float coverage=smoothstep(.012,.46,m.a);
     float front=smoothstep(.48,.94,m.a);
     // The built-in shoulder fades into the painted bell; depth exposes the
     // relaxed forearm in front without cutting away the volume.
     float edge=max(1.-img.a,1.-max(src(uRest,p+vec2(19.,0.)).a*src(uRest,p-vec2(19.,0.)).a,0.));
     float keep=max(edge,front);
     color=over(color,vec4(m.rgb/max(.08,min(1.,m.a/.48)),coverage*keep));
   }
   // Contato na bochecha e gestos cruzados podem passar na frente do corpo.
   if(uFrente.x>.01&&uMeshAtivo.x<.5){
     vec4 top=arm(p,uHandL,uElL,vec2(279.,688.),1.,uFinger.x,uGestL,1.);
     top.a*=uFrente.x;color=over(color,top);
   }
   if(uFrente.y>.01&&uMeshAtivo.y<.5){
     vec4 top=arm(p,uHandR,uElR,vec2(801.,688.),-1.,uFinger.y,uGestR,1.);
     top.a*=uFrente.y;color=over(color,top);
   }
 }
 color.rgb*=uTint;
 gl_FragColor=vec4(color.rgb*color.a,color.a);
}`;
const fx = Object.freeze({ coracao:1, coracoes:1, ponto:2, pontinho:2, espiral:3, sono:4, fechado:4, meia:4, cifrao:5, estrela:6, estrelas:6, xis:7, oculos:8, aperta:9 });
const finite=(v, f=0)=>Number.isFinite(v)?v:f;
const clamp=(v,a,b)=>Math.min(b,Math.max(a,finite(v)));
const mixN=(a,b,t)=>a+(b-a)*t;
const sigmoid=(x)=>{const a=clamp(x,0,1);return a*a*(3-2*a);};
const retreat={L:279,R:801};
// Rig motion is re-targeted to the original physique. Shoulder is anchored
// inside the painted skin, so the arm is never a hand drawn at the body edge.
// B.E is Bézier control in this application, not the actual elbow.
export function retargetArm(B,side,touch=0) {
 const sh=[side===1?retreat.L:retreat.R,688];
 const rest=[sh[0]-side*88,835];
 if(!B)return {hand:[...rest,0],control:[sh[0]-side*71,sh[1]+37],front:0};
 const raw=[(B.W[0]-B.S[0])/1.23,(B.W[1]-B.S[1])/1.23];
 const overlap=sigmoid(touch);
 const raise=sigmoid((22-raw[1])/100);
 const out=sigmoid((Math.abs(raw[0])-24)/100);
 const reach=!!B.pega;
 const angle=finite(B.ang);
 const forward=side*raw[0]>10;
 // Calibrate the two bone lengths to the arm in the approved image. An
 // open/waving hand has readable negative space between it and the bell.
 const proj=[sh[0]-side*(78+raise*69+out*39)+raw[0]*.24,
             sh[1]+mixN(145,-155,raise)+raw[1]*.28-17*out];
 let root=[sh[0]+raw[0]*1.51,sh[1]+raw[1]*1.51];
 if(B.destino&&overlap>.001){
   const d=[B.destino[0]-sh[0],B.destino[1]-sh[1]], h=Math.hypot(...d)||1;
   root=[B.destino[0]-d[0]/h*36,B.destino[1]-d[1]/h*36];
 }
 const gesture=B.mao || [0,0,0,1];
 const at=(n)=>n===0?0:n===2?.15:1;
 const express=mixN(at(gesture[0]),at(gesture[1]),gesture[2]);
 const point=mixN(+(gesture[0]===4),+(gesture[1]===4),gesture[2]);
 proj[0]=mixN(proj[0],sh[0]-side*(215+out*33),point);
 proj[1]=mixN(proj[1],sh[1]-34+raw[1]*.18,point);
 const blend=reach?.96:overlap>0?overlap:forward?.33:0;
 const w=[mixN(proj[0],root[0],blend),mixN(proj[1],root[1],blend)];
 const ray=[w[0]-sh[0],w[1]-sh[1]];
 const length=Math.hypot(...ray), limit=268+overlap*58;
 if(length>limit){w[0]=sh[0]+ray[0]*limit/length;w[1]=sh[1]+ray[1]*limit/length;}
 const ax=w[0]-sh[0],ay=w[1]-sh[1],distance=Math.max(1,Math.hypot(ax,ay));
 const bend=Math.min(75,Math.sqrt(Math.max(0,126*126-(distance*.5)**2))*.65);
 const dir=ay>0?1:-1;
 const elbow=[(w[0]+sh[0])*.5 - side*dir*(ay/distance)*bend,
              (w[1]+sh[1])*.5 + side*dir*(ax/distance)*bend];
 // Keep a continuous perpendicular at the wrist, then allow the last
 // joint to follow the rig without folding the palm back into the shell.
 const relaxed=Math.atan2(w[1]-elbow[1],w[0]-elbow[0])-Math.PI/2;
 const desired=angle-Math.PI/2;
 const twist=Math.atan2(Math.sin(desired-relaxed),Math.cos(desired-relaxed));
 const th=relaxed+clamp(twist,-.72,.72)*(.32+.25*express)*(1-point*.85);
 return {hand:[...w,th],control:[2*elbow[0]-(w[0]+sh[0])*.5,2*elbow[1]-(w[1]+sh[1])*.5],front:overlap};
}
export const texturasOriginais=['arte-aprovada.png','olhos.png','expressoes.png','placa.webp','repouso.webp','mao-solta.webp'];
export class Original {
 constructor(canvas, images, mesh) {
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
   const b=this.quad=g.createBuffer();g.bindBuffer(g.ARRAY_BUFFER,b);
   g.bufferData(g.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),g.STATIC_DRAW);
   const a=this.attr=g.getAttribLocation(this.pr,'a');g.enableVertexAttribArray(a);g.vertexAttribPointer(a,2,g.FLOAT,false,0,0);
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
   g.uniform1i(this.u.uMesh,6);
   if(mesh)try{this.bracos=new BracosGPU(g,mesh);}catch(err){console.warn('Braços do Sininho: usando reserva',err);}
   if(!this.bracos){
     g.activeTexture(g.TEXTURE6);g.bindTexture(g.TEXTURE_2D,g.createTexture());
     g.texImage2D(g.TEXTURE_2D,0,g.RGBA,1,1,0,g.RGBA,g.UNSIGNED_BYTE,new Uint8Array(4));
     g.texParameteri(g.TEXTURE_2D,g.TEXTURE_MIN_FILTER,g.NEAREST);
   }
 }
 desenha(vista, P){
   const gl=this.gl,U=this.u,cv=this.cv;
   const e=vista.esc*(P.guardaOriginal?.enquadra||1),s=vista.vira||1,r=vista.gira||0,[ax,ay]=vista.amassa||[1,1],up=vista.sobe||0;
   const c=Math.cos(r),t=Math.sin(r);
   const A=e*s*c*ax,B=e*t*ax,C=-e*s*t*ay,D=e*c*ay;
   const OX=vista.x-(P.guardaOriginal?.desloca||0)-A*384-C*902+e*s*t*up,OY=vista.y-B*384-D*902-e*c*up;
   const det=A*D-C*B, a=D/det,b=-B/det,k=-C/det,d=A/det;
   if(!Number.isFinite(a))return;
   const malha=!P.guardaOriginal&&!P.semBracos&&this.bracos ? this.bracos.desenha(P) : [0,0];
   gl.viewport(0,0,cv.width,cv.height);gl.useProgram(this.pr);
   gl.bindBuffer(gl.ARRAY_BUFFER,this.quad);gl.enableVertexAttribArray(this.attr);
   gl.vertexAttribPointer(this.attr,2,gl.FLOAT,false,0,0);
   gl.uniformMatrix3fv(U.uInv,false,[a,b,0,k,d,0,-(a*OX+k*OY),-(b*OX+d*OY),1]);
   const set=(key,...v)=>gl['uniform'+v.length+'f'](U[key],...v);
   set('uRes',cv.width,cv.height);set('uMeshAtivo',...malha);
   const fase=finite(P.tempo), r0=P.guardaOriginal;
   set('uRain',+!!r0,r0?4*Math.sin(fase*1.31+.52):0,r0?-7*Math.sin(fase*1.31-.55):0,r0?.angulo||0);
   set('uT',fase%1200);set('uBad',finite(P.badalo));set('uBend',finite(P.bend));
   set('uTint',...(P.luz||[1,1,1]));
   set('uLid',...(P.palpebra||[0,0]),finite(P.alegre),0);
   set('uBrow',...(P.sob||[0,0,0,0]));
   set('uMouthNatural',...(P.bocaNatural||[0,0]));
   set('uMouth',...(P.boca||[.95,.97,.78,0]));
   set('uPup',...(P.pupila||[0,0]),clamp(finite(P.pupScale,1),.52,1.3),finite(P.blush));
   const lr=P.pupOffset||{};
   set('uLR',...(lr.l||[0,0]),...(lr.r||[0,0]));
   set('uFace',...(P.rosto||[0,0]));
   set('uFX',finite(P.lingua,1),finite(P.dentes),Object.hasOwn(fx,P.faceFx)?fx[P.faceFx]:0,+(P.lagrima||0));
   set('uCover',+!!P.semBracos);
   const L=P.braco?.l,R=P.braco?.r;
   const l=retargetArm(L,1,P.contatoBraco?.[0]),r0Arm=retargetArm(R,-1,P.contatoBraco?.[1]);
   set('uHandL',...l.hand);set('uHandR',...r0Arm.hand);
   set('uElL',...l.control);set('uElR',...r0Arm.control);
   set('uFrente',l.front,r0Arm.front);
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
   const paint=this.images[r?0:6];c.drawImage(paint,0,0);drawMouthCanvas(c,this.images[r?3:4],P);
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
 const mesh=await carregaMalha(base).catch(e=>{console.warn(e);return null;});
 return { gpu:new Original(canvas,images,mesh),webgl:true };
}
