// The opening: someone made of night sky stands behind the glass, and reaches for your finger.
const being=(()=>{
 const view=$('#being'),ask=$('#touch'),say=ask.querySelector('span'),calm=matchMedia('(prefers-reduced-motion: reduce)')
 const gl=view.getContext('webgl2',{alpha:true,antialias:false,powerPreference:'high-performance'})
 const art=new Promise((ok,no)=>{const s=document.createElement('script');s.src='assets/being-art.js?v=6';s.onload=()=>ok(beingArt);s.onerror=no;document.head.append(s)})
 // Without graphics support the painting itself is still there.
 const still=()=>art.then(a=>{home.classList.add('still');home.style.backgroundImage='linear-gradient(transparent 70%,#050408 96%),radial-gradient(circle at 50% 42%,transparent 58%,#050408 72%),url('+a[0]+')'}).catch(()=>{})
 const idle={frame(){},reset(){},ready:true}
 if(!gl){document.documentElement.classList.remove('cosmic');view.remove();still();ask.onclick=()=>depart();return idle}
 const top=`precision highp float;
#define S smoothstep
uniform sampler2D grit;uniform vec2 size;uniform float time;
mat2 rot(float a){return mat2(cos(a),sin(a),-sin(a),cos(a));}
float hash(vec2 a){vec3 b=fract(a.xyx*vec3(.1031,.11369,.13787));b+=dot(b,b.yzx+19.19);return fract((b.x+b.y)*b.z);}
float noise(vec2 x){vec2 i=floor(x),f=fract(x);f=f*f*(3.-2.*f);return texture2D(grit,(i+f+.5)/256.).r;}
float fb(vec2 a){return .52*noise(a)+.27*noise(a*2.1+7.)+.14*noise(a*4.3+3.)+.07*noise(a*8.5);}
// Every ray is bent by the hole. uv is measured in shadow radii; a is what it hides.
vec4 gar(vec2 uv,float lift,float outer){
 if(length(uv)>outer/2.6*1.22+.25)return vec4(0.);
 vec3 x=16.*vec3(0.,sin(lift),cos(lift)),f=normalize(-x),s=vec3(1.,0.,0.),up=cross(s,f);
 vec3 v=normalize(uv.x*s*.1605+uv.y*up*.1605+f),spin=cross(x,v);float h2=dot(spin,spin),through=1.,lost=0.;vec3 col=vec3(0.);
 for(int i=0;i<54;i++){
  float r2=dot(x,x),r=sqrt(r2);if(r<1.03){lost=1.;break;}if(r>9.&&dot(x,v)>0.)break;
  float ds=max(.055,.17*(r-.62));vec3 was=x;v-=1.5*h2*x/(r2*r2*r)*ds;x+=v*ds;
  col+=through*vec3(1.,.42,.14)*.0013*ds/(.02+abs(r-1.5));
  if(was.y*x.y<0.){
   vec3 c=mix(was,x,was.y/(was.y-x.y));float R=length(c.xz);
   if(R>2.3&&R<outer){
    float flow=time*2.3/pow(R,1.5),a1=atan(c.z,c.x)-flow,a2=atan(-c.z,-c.x)-flow+9.,near=S(-.5,.5,c.x);
    float silk=mix(fb(vec2(R*4.2,a2*2.6)),fb(vec2(R*4.2,a1*2.6)),near),fine=noise(vec2(R*21.,mix(a2,a1,near)*3.));
    float d=S(2.3,2.9,R)*S(outer,outer*.45,R)*exp(-(R-3.)*.16)*(.16+1.75*S(.26,.78,silk))*(.66+.55*fine);
    vec3 along=normalize(vec3(-c.z,0.,c.x));float beam=pow(1.+.44*dot(along,-normalize(v)),3.),heat=clamp(d*beam*1.05,0.,1.6);
    vec3 e=mix(vec3(.80,.15,.025),vec3(1.,.46,.14),S(.05,.5,heat));e=mix(e,vec3(1.,.90,.76),S(.45,1.25,heat));
    col+=through*e*d*beam*1.9;through*=1.-clamp(d*1.15,0.,.93);
   }
  }
 }
 return vec4(col,max(lost,1.-through));
}
`
 const behind=top+`uniform sampler2D gas;uniform vec4 hole;uniform float tilt,wake,side;
void main(){
 vec2 p=vec2(gl_FragCoord.x,size.y-gl_FragCoord.y),b=(p-hole.xy)/hole.z;b*=vec2(side,-1.);
 float l=length(b);
 // The same gas, in the same place, as space.js draws under the next sections.
 vec2 w=p/min(size.x,size.y),g1=w*.34+vec2(time*.0011,0.),e=p/size-.5;
 vec3 one=texture2D(gas,g1).rgb,two=texture2D(gas,w.yx*vec2(.21,-.27)+vec2(0.,-time*.0008)+.37).rgb;
 vec3 c=vec3(.0022,.0014,.0034)+one*one*one*.34+two*two*two*.22+one*two*vec3(.09,.035,.06);
 c=pow(max(c*(1.-.55*dot(e,e)),0.),vec3(.4545));
 c+=vec3(.62,.19,.05)*exp(-l*.75)*.34*wake;
 vec4 g=gar(rot(tilt)*b,.13,11.);c=c*(1.-g.a*wake)+g.rgb*wake*.72;
 gl_FragColor=vec4(sqrt(c*.25),1.);
}`
 const front=top+`uniform sampler2D pic,hand,back,logo;uniform vec4 mark;uniform float blast,sill;uniform vec3 seat,touch;uniform vec2 look;uniform vec4 palm[2],ring[3];uniform vec2 lean;uniform vec4 iris;uniform float here,wake,blink,narrow,charge,open,rad;
float dome(vec2 p,vec2 c,vec2 r){vec2 d=(p-c)/r;return sqrt(max(0.,1.-dot(d,d)));}
// Rough relief of the painting, so the head turns instead of sliding.
float depth(vec2 a){return max(max(.30+.62*dome(a,vec2(.5,.60),vec2(.20,.28)),.22+.42*dome(a,vec2(.495,.40),vec2(.42,.38))),.12+.35*dome(a,vec2(.5,1.15),vec2(.62,.45)));}
float cracks(vec2 q,float g){
 float r=length(q),a=atan(q.y,q.x)/6.2832+.5,v=0.;
 for(int k=0;k<2;k++){
  float n=k==0?11.:23.,base=a*n,K=float(k),step1=pow(r,.6)*7.,j=floor(step1),id=floor(base);
  float bend=mix(hash(vec2(id,j+K*50.)),hash(vec2(id,j+1.+K*50.)),fract(step1))-.5;
  float s=fract(base)+bend*.42,reach=g*(.40+.85*hash(vec2(id,K+3.)));
  v=max(v,S(.0034,.0006,abs(s-.5)*6.2832*r/n)*S(reach,reach*.7,r)*(k==0?1.:.55));
  if(k==0)for(int i=1;i<5;i++){float I=float(i),R=.045*I*I+.03,tilt=(hash(vec2(id,I))-.5)*.55;float D=r*cos((s-.5)*6.2832/n)-R*(1.+tilt*(s-.5)*2.);v=max(v,step(.42,hash(vec2(id+7.,I)))*S(.0026,.0005,abs(D))*step(R,g*.75)*.8);}
 }
 return v;
}
void main(){
 vec2 px=vec2(gl_FragCoord.x,size.y-gl_FragCoord.y),uv=px/size,was=(px-seat.xy)/seat.z,p=was;float shine=0.;
 for(int i=0;i<3;i++){vec4 o=ring[i];vec2 q=p-o.xy;float l=length(q)+.001,w=(l-o.z*.85)*15.,k=o.w*exp(-w*w)*exp(-o.z*2.6);p-=q/l*k*.035*w;shine+=k*(1.-.6*abs(w));}
 float cr=charge>.03?cracks(was-touch.xy,charge*1.25):0.;p+=cr*.012;
 vec2 core=(px-mark.xy)/mark.z;float R=length(core)+.0001,squeeze=mark.w*(1.-step(.0001,blast)),far=length(size)/mark.z;
 p+=core*mark.z/seat.z*squeeze*squeeze*.55*exp(-R*.45);
 float burst=(1.-exp(-blast*2.3))*far*1.15,ring=(R-burst)*(2.4+3./(1.+burst)),shock=blast>0.?exp(-ring*ring)*exp(-blast*1.5):0.;
 p-=core/R*shock*ring*.075;
 // Deep space, with the hole burning behind his head.
 vec2 bu=(p*seat.z+seat.xy)/size-look*vec2(-.010,.006);
 bu.y=1.-bu.y;vec2 bt=.8/vec2(textureSize(back,0));vec3 c=(texture2D(back,bu+bt).rgb+texture2D(back,bu-bt).rgb+texture2D(back,bu+vec2(bt.x,-bt.y)).rgb+texture2D(back,bu+vec2(-bt.x,bt.y)).rgb)*.25;c=c*c*4.;
 if(iris.w>0.){vec2 q=(px-iris.xy)/iris.z;q.y=-q.y;vec4 g=gar(rot(.30)*q,.13,11.);c=c*(1.-g.a*iris.w)+g.rgb*iris.w*1.2;}
 vec2 sg=p*11.+look*vec2(.10,-.06);float sh=hash(floor(sg)+3.);c+=mix(vec3(1.,.80,.62),vec3(1.,.96,.94),fract(sh*53.))*S(.90,1.,sh)*exp(-length(fract(sg)-.5)*(15.+14.*fract(sh*91.)))*(.5+.5*sin(time*(.6+2.*fract(sh*37.))+sh*90.));
 c*=mix(1.,.62,narrow*S(.30,.12,uv.y));c*=mix(1.,.80,(1.-narrow)*S(.50,.20,uv.x));
 if(mark.w>0.&&blast<=0.){
  // The logo falls in: the middle goes first, the rest is wound up and stretched after it.
  float k=mark.w,s=k*k*1.32,src=sqrt(R*R+4.*s*s),an=atan(core.y,core.x),near=s/(R+.10);
  float heat=clamp((src-R)*1.5,0.,1.);vec4 L=vec4(0.);
  for(int i=0;i<4;i++){float w=an+near*(1.75+.22*float(i)*min(1.,k*3.));vec2 g=vec2(cos(w),sin(w))*src*.5+vec2(.5049,.4942);if(max(abs(g.x-.5),abs(g.y-.5))<.5)L+=textureLod(logo,g,k*2.2)*.25;}
  L*=S(.0,.10+.10*k,R+.12*(1.-k));
  vec3 hot=mix(vec3(1.,.40,.10),vec3(1.,.93,.80),S(.35,1.,heat))*L.a;
  c=c*(1.-L.a)+mix(L.rgb,hot*1.25,heat*S(.05,.5,k));
  c*=1.-.75*S(.55,1.,k)*S(.15,1.4,R);
  // The last instant: everything it was, in one point.
  float pin=S(.80,1.,k);c+=vec3(1.,.80,.55)*pin*(exp(-R*26.)*3.+exp(-R*5.)*.30+exp(-abs(core.y)*70.)*exp(-R*2.2)*.9);
  c+=vec3(1.,.45,.14)*S(.25,.7,k)*(1.-pin)*exp(-abs(R-.62*(1.-k)-.05)*22.)*.55;
 }
 if(blast>0.&&blast<3.){
  float an=atan(core.y,core.x)/6.2832+.5,cool=exp(-blast*2.1);vec3 e=vec3(0.);
  for(int i=0;i<3;i++){
   float I=float(i),n=64.+I*57.,u=an*n,id=floor(u),h=hash(vec2(id,I+2.)),j=hash(vec2(id+5.,I*9.)),r=burst*(.12+.95*h*h+.10*j),len=(.10+.55*j)*burst*exp(-blast*1.6)+.02;
   e+=mix(mix(vec3(1.,.34,.07),vec3(1.,.82,.58),j),vec3(.62,.72,1.),step(.86,h))*S(r-len,r,R)*step(R,r)*pow(1.-abs(fract(u)-.5)*2.,3.)*step(.22,j)*(.5+1.6*h);
  }
  e+=vec3(1.,.52,.20)*pow(noise(core/R*7.+vec2(blast*3.,4.)),3.)*exp(-pow((R-burst*.45)/(burst*.42+.05),2.))*1.6;
  c+=e*cool*1.7;
  c+=vec3(1.,.72,.44)*shock*1.25;
  c+=vec3(1.,.72,.46)*(exp(-blast*11.)*exp(-R*.32)*1.9+exp(-R/(.12+blast*2.6))*exp(-blast*3.6)*2.4);
 }
 // The painting: turn, breathe, let the hair drift as if under water.
 vec2 a=p;float up=S(.98,.66,a.y);
 a-=vec2(.5,.80);a=rot(-look.x*.030*up)*a;a+=vec2(.5,.80);a.x-=look.x*.012*up;
 a-=look*vec2(.034,-.020)*(depth(a)-.35);a.y+=.0045*sin(time*1.15)*S(.72,1.05,a.y);
 vec2 hd=(a-vec2(.495,.395))/vec2(.37,.335);float hr=length(hd);
 float face=S(1.08,.86,length((a-vec2(.5,.62))/vec2(.165,.245))),hair=(1.-face)*S(1.40,1.05,hr)*S(.74,.66,a.y);
 vec2 flow=vec2(noise(a*6.+vec2(time*.30,3.)),noise(a*6.+vec2(40.,-time*.26)))-.5,curl=vec2(noise(a*19.+vec2(70.,time*.5)),noise(a*19.+vec2(-time*.45,20.)))-.5;
 a+=(flow*.044+curl*.011)*hair*S(.22,1.,hr);
 float ex=abs(a.x-.4991)-.0776,lid=blink*S(.043,.033,abs(ex))*S(.622,.608,a.y)*step(.579,a.y);vec2 b=a;b.y=mix(b.y,.579+(b.y-.579)*.10,lid);
 vec4 t=(b.x<0.||b.x>1.||b.y<0.||b.y>1.336)?vec4(0.):texture2D(pic,vec2(b.x,b.y/1.33636));
 float side=S(0.,.10,b.x)*S(1.,.90,b.x);t*=side*here;
 float lum=dot(t.rgb,vec3(.3,.5,.2)),warm=clamp((t.r-t.b)*1.7,0.,1.);vec2 ed=vec2(ex,a.y-.5966);
 float eye=S(.036,.026,abs(ex))*S(.016,.010,abs(ed.y));
 vec3 m=t.rgb;
 m*=1.+(noise(a*52.+vec2(time*1.9,-time))-.40)*1.9*S(.22,.7,lum)*(1.-eye)*(1.-warm);
 float tide=S(.50,.72,fb(a*3.1+vec2(-time*.11,time*.07)));m+=t.rgb*vec3(.9,1.1,1.5)*tide*hair*1.15;
 m*=1.+warm*(.95*noise(vec2(a.x*7.,a.y*10.+time*2.))-.22+charge*.9);
 vec2 hq=a-vec2(.5023,1.1437);m+=vec3(1.,.36,.09)*exp(-dot(hq,hq)*110.)*(.16+.12*sin(time*1.9)+charge*1.2)*t.a;
 // First the eyes, then the light runs outwards from them.
 float er=length((a-vec2(.499,.597))*vec2(1.,.9)),front=wake*1.55-.32,lit=S(front,front-.26,er),wave=exp(-pow((er-front+.12)*9.,2.))*S(1.,.85,wake);
 m*=lit*(1.-eye)+eye*S(.0,.03,wake)*here;m+=t.rgb*wave*1.8;
 c=c*(1.-t.a)+m;
 float glow=(exp(-length(ed*vec2(15.,34.))*1.7)*.55+exp(-length(ed*vec2(5.,60.))*2.2)*.30)*(1.-.92*blink)*S(.0,.04,wake)*here*(.9+.1*sin(time*3.1)+charge*.8);
 c+=vec3(.62,.76,1.)*glow;
 // Dust lifting off the hair.
 for(int k=0;k<2;k++){float K=float(k);vec2 g=(p-look*.02*(1.+K))*(13.+9.*K);g.y+=time*(.32+.2*K);g.x+=(noise(vec2(g.y*.6,K*9.+time*.1))-.5)*1.5;float h=hash(floor(g)+K*31.);
  c+=mix(vec3(.75,.88,1.),vec3(1.,.62,.34),step(.94,h))*step(.80,h)*exp(-length(fract(g)-.25-.5*fract(h*vec2(57.,83.)))*(17.-4.*K))*max(0.,.45+.55*sin(time*3.+h*70.))*S(1.75,.95,length((p-vec2(.495,.36))/vec2(.40,.38)))*S(.4,.95,wake)*(1.-.9*t.a)*.95;}
 c*=mix(1.,.22,narrow*S(.69,.97,uv.y));c*=mix(1.,.55,(1.-narrow)*S(.80,1.05,uv.y));
 for(int i=0;i<2;i++){
  vec4 o=palm[i];if(o.z<.02)continue;
  float z=o.z,W=seat.z*.64*mix(.60,1.,z);vec2 h=rot(i==0?lean.x:lean.y)*((px-o.xy)/W)+p-was;h.x*=o.w;
  vec2 u=vec2(h.x+.481,(h.y+.740)/1.5),e=max(abs(u-.5)-.5,0.);if(max(e.x,e.y)>.15)continue;
  float inside=1.-step(.0001,max(e.x,e.y));
  float shade=texture2D(hand,clamp(u+vec2(.0,-.035),0.,1.),5.).a*inside;c*=1.-.62*z*shade*S(1.,.75,u.y);
  vec4 f=textureLod(hand,clamp(u,0.,1.),pow(1.-z,1.3)*5.)*inside*S(.99,.70,u.y)*S(.02,.40,z);
  float fl=dot(f.rgb,vec3(.3,.5,.2)),fw=clamp((f.r-f.b)*1.7,0.,1.);
  vec3 n=f.rgb*(1.+(noise(u*60.+time*1.6)-.4)*1.5*S(.25,.7,fl)*(1.-fw))*(1.+fw*(.8*noise(u*9.+vec2(0.,time*2.))-.2+charge*.8));
  n*=mix(.30,1.12,z*z);n+=vec3(1.,.55,.26)*exp(-dot(h,h)*26.)*S(.9,1.,z)*(.10+charge*.9)*f.a;
  c=c*(1.-f.a)+n;
 }
 float tl=length(was-touch.xy);
 c+=(vec3(1.,.70,.40)*exp(-tl*17.)*1.1+vec3(1.,.55,.28)*exp(-tl*5.)*.16)*touch.z;
 c+=vec3(1.,.90,.80)*max(0.,shine)*.20;
 c+=(vec3(.86,.94,1.)*.75+vec3(1.,.45,.12)*charge*1.1*exp(-tl*3.))*cr*(.35+.65*charge);
 if(open>0.){vec2 q=(was-touch.xy)/max(rad,.0001);q.y=-q.y;vec4 g=gar(rot(.3)*q,.14,8.);c=c*(1.-g.a)+g.rgb;c*=1.-S(.93,1.,open);}
 c=max(c,0.);c=mix(c,1.-exp(-c*1.35),S(.55,1.3,max(c.r,max(c.g,c.b))));
 float gone=S(sill,1.,uv.y)*(1.-step(.0001,open))*(blast>0.?S(.4,1.6,blast):1.-S(.45,.9,mark.w));gone=gone*gone;
 gl_FragColor=vec4(max(c+(hash(px+fract(time)*91.)-.5)*.016,0.)*(1.-gone),1.-gone);
}`.replace('texture2D(hand,clamp(u+vec2(.0,-.035),0.,1.),5.)','textureLod(hand,clamp(u+vec2(.0,-.035),0.,1.),5.)')
 // The shaders are written once in the older dialect and lifted to the newer one here.
 const lift=s=>'#version 300 es\n'+s.replace('precision highp float;','precision highp float;out vec4 ink;').replace(/texture2D/g,'texture').replace(/gl_FragColor/g,'ink')
 function program(code){
  const p=gl.createProgram();for(const [k,s] of [[gl.VERTEX_SHADER,'#version 300 es\nin vec2 a;void main(){gl_Position=vec4(a,0.,1.);}'],[gl.FRAGMENT_SHADER,lift(code)]]){const o=gl.createShader(k);gl.shaderSource(o,s);gl.compileShader(o);gl.attachShader(p,o)}
  gl.bindAttribLocation(p,0,'a');gl.linkProgram(p);return p
 }
 const slow=gl.getExtension('KHR_parallel_shader_compile'),jobs=[behind,front].map(program)
 let progs=null
 function ready(){
  if(progs)return true
  if(slow&&!jobs.every(p=>gl.getProgramParameter(p,slow.COMPLETION_STATUS_KHR)))return false
  if(!jobs.every(p=>gl.getProgramParameter(p,gl.LINK_STATUS))){jobs.forEach(p=>gl.getAttachedShaders(p).forEach(s=>gl.getShaderInfoLog(s)&&console.error(gl.getShaderInfoLog(s))));lost=true;fall();return false}
  progs=jobs.map(p=>{const u={};for(let i=gl.getProgramParameter(p,gl.ACTIVE_UNIFORMS)-1;i>=0;i--){const n=gl.getActiveUniform(p,i).name.replace('[0]','');u[n]=gl.getUniformLocation(p,n)}return{p,u}});return true
 }
 gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW);gl.enableVertexAttribArray(0);gl.vertexAttribPointer(0,2,gl.FLOAT,false,0,0)
 function tex(set,wrap,min){const t=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,t);set();for(const [k,v] of [[gl.TEXTURE_MIN_FILTER,min||gl.LINEAR],[gl.TEXTURE_MAG_FILTER,gl.LINEAR],[gl.TEXTURE_WRAP_S,wrap||gl.CLAMP_TO_EDGE],[gl.TEXTURE_WRAP_T,wrap||gl.CLAMP_TO_EDGE]])gl.texParameteri(gl.TEXTURE_2D,k,v);return t}
 const raw=(w,h,d)=>()=>gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA8,w,h,0,gl.RGBA,gl.UNSIGNED_BYTE,d)
 const noise=new Uint8Array(256*256*4);let s=7129;for(let i=0;i<noise.length;i++){s=s*16807%2147483647;noise[i]=s>>8&255}
 const grit=tex(raw(256,256,noise),gl.REPEAT);const none=tex(raw(1,1,new Uint8Array(4)));let pics=null,gas=none,back=null,lost=false
 art.then(a=>Promise.all(a.slice(0,2).map(async src=>{const im=new Image;im.src=src;await im.decode();return createImageBitmap(im,{premultiplyAlpha:'premultiply'}).catch(()=>im)}))).then(list=>{
  pics=list.map(im=>tex(()=>{gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!(im instanceof ImageBitmap));gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,im);gl.generateMipmap(gl.TEXTURE_2D);gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL,false)},0,gl.LINEAR_MIPMAP_LINEAR));stale=true
 }).catch(()=>{})
 // The gas comes from space.js, once that has loaded it.
 addEventListener('load',()=>{typeof space==='object'&&space.art?.then(([im])=>{if(lost||!im)return;gas=tex(()=>gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,im),gl.REPEAT);stale=true})})
 function fall(){document.documentElement.classList.remove('cosmic');view.remove();still();ask.onclick=()=>depart()}
 view.addEventListener('webglcontextlost',()=>{lost=true;fall()})

 let lock=null,box=null,emblem=null,crush=-1,held=0,blast=0,after=null,dawn=0,travel=1,sky=0,W=1,H=1,wide=false,quality=door.light?1.3:1.5,laggy=0,waited=0,best=1,stamp=0,fine=0,chances=2,turnBack=0,stale=true,clock=0,look=[0,0],charge=0,open=0,leaving=false,called=0,words='',missed=0
 const ptr={x:0,y:0,on:false,down:false,t:-9},ring=new Float32Array(12);let turn=0,touch=[.5,.9,0],tap=-9
 const arms=[1,-1].map(f=>({f,x:0,y:0,vx:0,vy:0,z:0,lean:0,met:false})),lerp=(a,b,k)=>a+(b-a)*k,clamp=(x,a=0,b=1)=>Math.max(a,Math.min(b,x)),ease=x=>x*x*(3-2*x)
 // Where the painting sits, in page pixels: left, top, width.
 function seat(){
  if(wide){const s=Math.min(H*.90,W*.60);return[W*(document.dir==='rtl'?.285:.715)-s*.5,H*.045,s]}
  const s=Math.min(W*1.06,H*.60);return[W*.5-s*.5,H*.745-s*.875,s]
 }
 function size(){
  W=home.clientWidth;H=home.clientHeight;wide=W>740&&W>H*.95;const k=Math.min(devicePixelRatio||1,quality);view.width=Math.round(W*k);view.height=Math.round(H*k)
  if(back){gl.deleteTexture(back.t);gl.deleteFramebuffer(back.f)}
  const j=Math.min(.75,Math.sqrt((door.light?90000:wide?300000:130000)/(W*H))),w=Math.round(W*j),h=Math.round(H*j);back={w,h,t:tex(raw(w,h,null)),f:gl.createFramebuffer()}
  gl.bindFramebuffer(gl.FRAMEBUFFER,back.f);gl.framebufferTexture2D(gl.FRAMEBUFFER,gl.COLOR_ATTACHMENT0,gl.TEXTURE_2D,back.t,0);stale=true
 }
 new ResizeObserver(size).observe(home);size()
 function pass(i,out,set){
  const {p,u}=progs[i];gl.useProgram(p);gl.bindFramebuffer(gl.FRAMEBUFFER,out?out.f:null);const w=out?out.w:view.width,h=out?out.h:view.height;gl.viewport(0,0,w,h);let n=0
  set={grit,size:[w,h],time:clock+sky+7,...set}
  for(const k in set){const v=set[k],l=u[k];if(!l)continue
   if(v instanceof WebGLTexture){gl.activeTexture(gl.TEXTURE0+n);gl.bindTexture(gl.TEXTURE_2D,v);gl.uniform1i(l,n++)}
   else if(typeof v==='number')gl.uniform1f(l,v);else if(v instanceof Float32Array)gl.uniform4fv(l,v);else gl['uniform'+v.length+'f'](l,...v)}
  gl.drawArrays(gl.TRIANGLES,0,3)
 }
 const knock=(x,y,p)=>{ring.set([x,y,0,p],turn*4);turn=(turn+1)%3}
 const tell=t=>{if(t!==words)say.textContent=words=t}
 function place(e){const r=home.getBoundingClientRect();ptr.x=e.clientX-r.left;ptr.y=e.clientY-r.top;ptr.t=clock;ptr.on=true}
 const busy=e=>e.target.closest('a,button,h1')
 home.addEventListener('pointerdown',e=>{if(busy(e)||leaving||e.button)return;place(e);ptr.down=true;tap=clock;ptr.id=e.pointerId})
 home.addEventListener('pointermove',e=>{if(ptr.down&&e.pointerId!==ptr.id)return;if(e.pointerType==='mouse'||ptr.down)place(e);})
 for(const k of ['pointerup','pointercancel'])addEventListener(k,e=>{if(!ptr.down||e.pointerId!==ptr.id)return;ptr.down=false;if(e.pointerType!=='mouse')ptr.t=clock-1.1;if(charge>.18&&!leaving&&k==='pointerup')missed=clock+2.6})
 home.addEventListener('pointerleave',()=>{if(!ptr.down)ptr.on=false})
 home.addEventListener('contextmenu',e=>{if(!busy(e))e.preventDefault()})
 // The button does the same for anyone who can't hold a finger down.
 ask.onclick=()=>{if(calm.matches||!progs||!pics)return depart();if(!leaving&&!called)called=clock}
 function frame(dt,gone){
  if(lost||!ready()||calm.matches&&!pics)return
  // While nobody touches the glass a phone draws every other picture. He only breathes.
  const lazy=door.light&&!calm.matches&&clock>3.4&&!ptr.down&&!called&&!leaving&&charge<=0&&clock-tap>1.6&&(!lock||blast>=3.2)
  waited+=dt;if(lazy&&waited<.030)return
  dt=waited;waited=0;const now=performance.now(),real=(now-stamp)/1000;stamp=now
  if(calm.matches){if(!stale)return;stale=false;clock=6}
  else{
   // The logo screen is the same place, seen from further away: the hole burns in the logo's pupil.
   const splash=document.querySelector('.splash')
   if(splash&&crush<0){
    if(!lock||!dawn){const b=splash.querySelector('.lock').getBoundingClientRect();lock=[b.x+b.width*.5049,b.y+b.height*.4942,b.width]}
    dawn+=Math.min(dt,.034);travel=0;if(pics&&dawn>2.4)being.ready=true
   }else if(lock&&gone>.25){
    // Already scrolled past: no show for an empty room.
    crush=1;blast=3.2;travel=1;after?.();after=null
   }else if(lock&&blast<3.2){
    // Crushed, held for a breath, then everything at once.
    const d=Math.min(dt,.034);if(crush<0)crush=1
    if(crush<1)crush=Math.min(1,crush+d/1.25);else if(held<.13)held+=d;else{blast+=d;after?.();after=null}
    travel=blast?1-Math.pow(1-clamp(blast/1.35),3):0
   }else if(!lock)travel=1
   // Give up a little sharpness before giving up smoothness.
   best=Math.min(best+.00004,real)
   if(door.light){
    // Slow phones count too, but a screen that simply runs at half pace does not.
    if(progs&&pics&&!leaving&&real<.9){const late=real>(lazy?.046:.040)||!lazy&&real>.022&&best<.0175;laggy=lerp(laggy,late?1:0,1-Math.exp(-Math.min(real,.2)*1.8));if(laggy>.62&&quality>.62){quality=Math.max(.62,quality*(real>.07?.62:.8));laggy=0;fine=0;size()}
     // Stuttering while the page was still loading is forgiven, twice at most.
     fine=laggy<.06&&!lock?fine+real:0;if(fine>3&&quality<1.3&&chances){chances--;fine=0;quality=Math.min(1.3,quality*1.35);size()}}
   }else if(clock>1&&!leaving&&dt<.059){laggy=lerp(laggy,dt>.021?1:0,.03);if(laggy>.7&&quality>.8){quality*=.84;laggy=0;size()}}
   dt=Math.min(dt,.034);if(pics&&(!lock||blast>.42))clock+=dt;else sky+=dt
  }
  const [X,Y,U]=seat(),iu=(x,y)=>[(x-X)/U,(y-Y)/U],wake=calm.matches?1:ease(clamp((clock-.05)/2.6))
  const live=!leaving&&(!lock||blast>1.3)&&(ptr.down||ptr.on),step=k=>1-Math.exp(-dt*k)
  let goal=live?[ptr.x,ptr.y]:null;if(called)goal=[X+U*(document.dir==='rtl'&&!wide?.2:.8),Y+U*.8]
  // He looks at you all the time. His hand comes only when you touch the glass, even for a short click.
  const press=ptr.down||called||clock-tap<.85
  const gx=goal?clamp((goal[0]-X-U*.5)/(U*.55),-1,1):Math.sin(clock*.43)*.45,gy=goal?clamp((Y+U*.6-goal[1])/(U*.6),-1,1):Math.sin(clock*.61)*.3
  look[0]=lerp(look[0],calm.matches?0:gx,step(4));look[1]=lerp(look[1],calm.matches?0:gy,step(4))
  for(let i=0;i<3;i++)ring[i*4+2]+=dt
  const use=goal&&press?(arms[0].busy&&goal[0]<X+U*.62?0:arms[1].busy&&goal[0]>X+U*.38?1:goal[0]<X+U*.5?0:1):-1
  let meet=0
  arms.forEach((a,i)=>{
   let x=X+U*(.5-a.f*.24),y=Y+U*1.16,z=0,k=30,d=9;a.busy=false
   if(i===use||leaving&&a.last){if(!leaving){arms.forEach(b=>b.last=false);a.last=true}a.busy=!leaving;[x,y]=leaving?[X+U*touch[0],Y+U*touch[1]]:goal;z=1;k=95;d=19
    if(a.z<.06&&a.busy){a.x=lerp(X+U*.5,x,.75);a.y=y+U*.22}}
   a.vx+=((x-a.x)*k-a.vx*d)*dt;a.vy+=((y-a.y)*k-a.vy*d)*dt;a.x+=a.vx*dt;a.y+=a.vy*dt
   a.z=lerp(a.z,z,step(z>a.z?5.5:3));a.lean=lerp(a.lean,clamp((a.x-X-U*.5)/U*.55+a.vx/U*.05,-.5,.5),step(8))
   if(a.busy&&a.z>.84&&Math.hypot(a.x-x,a.y-y)<U*.08){meet=ptr.down||called?1:0;if(!a.met){a.met=true;knock(...iu(x,y),1.5)}}else if(!a.busy)a.met=false
  })
  if(!leaving){
   charge=clamp(charge+(meet?dt/1.7:-dt*1.5));if(goal)touch=[...iu(...goal),touch[2]]
   if(charge>.02)prepare();if(charge>=1){leaving=true;document.body.classList.add('departing');knock(touch[0],touch[1],2.6)}
   tell(meet?TXT.home.hold:clock<missed?TXT.home.missed:TXT.home.touch)
  }
  ask.style.setProperty('--c',charge);touch[2]=lerp(touch[2],leaving?1.3:meet?.45+charge*.7:0,step(7))
  if(leaving){open=Math.min(1,open+Math.max(dt,.004)/1.5);if(open===1){depart();return reset()}}
  const go=travel,swell=crush>0?1+.9*ease(clamp(crush/.6)):1,pinch=crush>0?1-ease(clamp((crush-.66)/.34)):1,mix=(a,b)=>lerp(a,b,go),hx=X+U*.497-look[0]*U*.02,hy=Y+U*.455,small=lock?lock[2]*.088*ease(clamp((dawn-.45)/1.1))+.01:1,hR=lock?blast?Math.max(1,U*.262*go):Math.max(.6,small*swell*pinch):U*.262,near=lock?1-ease(clamp((hR-26)/26)):0,hp=lock?[mix(lock[0],hx),mix(lock[1],hy)]:[hx,hy],lit=lock?Math.max(ease(clamp((dawn-.45)/.8))*(1-go),go):1
  const c=(clock+1.6)%5.9,blink=clock>3.2&&c<.26&&!leaving?Math.sin(c/.26*Math.PI):0,q=view.width/W,o=back.w/W,far=Math.hypot(W,H)/U*1.15
  if(!lazy||(turnBack^=1))pass(0,back,{gas,side:document.dir==='rtl'?-1:1,hole:[hp[0]*o,hp[1]*o,hR*o,0],tilt:.30+look[0]*.05*go,wake:lock?lit*(1-near)*lerp(1,.45+.55*S(clamp((wake-.2)/.6)),go):S(clamp((wake-.35)/.6))})
  pass(1,null,{pic:pics?pics[0]:none,hand:pics?pics[1]:none,iris:[hp[0]*q,hp[1]*q,hR*q,near*lit],here:lock?S(clamp((blast-.30)/.5)):1,logo:emblem||none,mark:lock?[lock[0]*q,lock[1]*q,lock[2]*.5*q,blast?0:Math.max(0,crush)]:[0,0,1,0],blast:lock?Math.min(3,blast):0,sill:.86,back:back.t,seat:[X*q,Y*q,U*q],touch,look,palm:new Float32Array(arms.flatMap(a=>[a.x*q,a.y*q,clamp(a.z),a.f])),ring,lean:arms.map(a=>-a.lean),wake,blink,narrow:(wide?0:1),charge:leaving?1+open*1.6:charge,open,rad:open*open*open*far})
 }
 const S=ease
 function reset(){leaving=false;called=0;charge=open=0;touch[2]=0;ring.fill(0);tap=-9;ptr.on=ptr.down=false;arms.forEach(a=>{a.z=0;a.last=a.met=false});stale=true}
 calm.addEventListener('change',()=>{stale=true})
 // The logo itself fills with the galaxy from the hair. The same picture goes to the shader, which crushes it.
 art.then(async a=>{
  const lock=document.querySelector('.splash .lock');if(!lock)return
  const line=lock.querySelector('svg'),im=new Image;im.src=a[2];await im.decode()
  const face=document.createElement('canvas'),g=face.getContext('2d');face.width=face.height=1024;face.className='sky'
  g.scale(1024/1125,1024/1125);g.translate(-60,-60);g.lineJoin='round'
  const fill=g.createPattern(im,'repeat');fill.setTransform(new DOMMatrix([2.9,0,0,2.9,-140,60]))
  const lines=[...line.querySelectorAll('path')].slice(0,-1).map(p=>new Path2D(p.getAttribute('d')))
  for(const p of lines){g.fillStyle=fill;g.fill(p,'evenodd');g.strokeStyle='#ffd9c0';g.lineWidth=4;g.stroke(p)}
  line.after(face)
  if(!lost)emblem=tex(()=>{gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL,true);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,face);gl.generateMipmap(gl.TEXTURE_2D);gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL,false)},0,gl.LINEAR_MIPMAP_LINEAR)
 }).catch(()=>{})
 // The logo screen calls this when it is done. Answers false when the scene can't take over.
 function collapse(then){if(lost||!lock||!emblem||crush>=0)return false;crush=0;after=then;return true}
 return{frame,reset,collapse,seat:()=>lost?null:seat()}
})()
