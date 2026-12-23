// The journey: into the screen, past the point of no return, and out through the glass.
const smooth=(a,b,x)=>T.MathUtils.smoothstep(x,a,b)
const earth=new T.Texture,shelfArt=new T.Texture
function dress(tex,src,then){const im=new Image;im.src=src;return im.decode().then(()=>{tex.image=im;tex.needsUpdate=true;then?.()})}
dressed.catch(()=>{}).then(()=>curious).then(()=>later('assets/maps.js?v=2')).then(()=>dress(earth,maps[0],()=>{
 if(renderer&&ready&&scrollY<journey.offsetTop-h)drawFlight(0,0)
})).then(()=>later('assets/shelf.js?v=1')).then(()=>dress(shelfArt,shelf)).catch(()=>{})
const sky=new T.Scene
// One small tile of noise replaces most of the arithmetic in the clouds, the disc and the fire.
const grit=(()=>{
 const n=256,data=new Uint8Array(n*n*4);let s=7129
 for(let i=0;i<data.length;i++){s=s*16807%2147483647;data[i]=s>>8&255}
 const t=new T.DataTexture(data,n,n);t.wrapS=t.wrapT=T.RepeatWrapping;t.minFilter=t.magFilter=T.LinearFilter;t.needsUpdate=true;return t
})()
const common=`
#define S smoothstep
#define PI 3.14159265
uniform sampler2D grit;
mat2 rot(float a){return mat2(cos(a),sin(a),-sin(a),cos(a));}
float hash(vec2 a){vec3 b=fract(a.xyx*vec3(.1031,.11369,.13787));b+=dot(b,b.yzx+19.19);return fract((b.x+b.y)*b.z);}
float noise(vec2 x){vec2 i=floor(x),f=fract(x);f=f*f*(3.-2.*f);return texture2D(grit,(i+f+.5)/256.).r;}
float fb(vec2 a){return .52*noise(a)+.27*noise(a*2.1+7.)+.14*noise(a*4.3+3.)+.07*noise(a*8.5);}
// A cooling coal: white heat, ember, wine, then starlight.
vec3 film(float f){
 vec3 c=mix(vec3(1.,.93,.72),vec3(1.,.50,.20),S(.0,.16,f));
 c=mix(c,vec3(.95,.25,.10),S(.14,.36,f));c=mix(c,vec3(.60,.12,.26),S(.36,.58,f));
 c=mix(c,vec3(.40,.22,.50),S(.58,.78,f));return mix(c,vec3(.92,.80,.88),S(.80,1.,f));
}`
const uniforms={grit:{value:grit},globe:{value:earth},shots:{value:shelfArt},time:{value:0},clock:{value:0},p:{value:0},ratio:{value:1},pan:{value:new T.Vector2}}
const flat='varying vec2 q;void main(){q=position.xy;gl_Position=vec4(q,0.,1.);}'
mesh(sky,new T.PlaneGeometry(2,2),new T.ShaderMaterial({uniforms,depthWrite:false,depthTest:false,vertexShader:flat,fragmentShader:`
varying vec2 q;
uniform float time,clock,p,ratio;uniform vec2 pan;uniform sampler2D globe,shots;
${common}
float stars(vec2 uv,float scale){
 vec2 a=uv*scale;float h=hash(floor(a));
 return S(.956,1.,h)*exp(-length(fract(a)-.5)*17.)*2.;
}
vec3 orbit(vec2 uv){
 vec2 c=rot(.25+.35*p)*uv-vec2(.35,-3.53-6.*S(.136,.239,p));
 float d=length(c)-3.2;
 vec3 col=vec3(.012,.009,.016)+vec3(.95,.34,.10)*exp(-abs(d)*13.)*.8;
 if(d<0.){
  vec3 n=vec3(c/3.2,sqrt(max(0.,1.-dot(c,c)/10.24)));
  vec2 uvE=vec2(.55+.16*atan(n.x,n.z)+time*.001,.5+asin(n.y)/PI);
  vec3 land=texture2D(globe,uvE).rgb;
  col+=land*vec3(1.05,.80,.70)*(.11+.85*max(0.,dot(n,vec3(.55,.86,-.92))))+vec3(1.,.74,.46)*exp(80.*d);
 }
 float glide=S(.145,.296,p);
 vec2 st=uv*exp(-glide*1.8);
 col+=(stars(st,48.)+.43*stars(st,117.))*S(-.01,.01,d);
 float mist=fb(rot(.57)*st*2.+vec2(time*.02,0.));
 return col+vec3(.26,.10,.11)*mist*mist*(1.-.5*glide);
}
vec3 heaven(vec3 d){
 vec3 a=abs(d);vec2 u=a.x>a.y&&a.x>a.z?d.yz/a.x+3.:a.y>a.z?d.xz/a.y+7.:d.xy/a.z;
 float m=fb(u*2.3+5.);
 return vec3(1.,.93,.88)*(stars(u,34.)+.6*stars(u+.37,83.))+vec3(.11,.05,.085)*m*m+vec3(.24,.075,.025)*pow(fb(u*1.4+11.),4.);
}
// Every ray is bent by the hole, so the far side of the disc climbs over the top on its own.
vec3 hole(vec2 uv){
 float k=clamp((p-.30)/.19,0.,1.);
 float far=25.*pow(1.-k,1.55)+2.3,lift=mix(.17,.055,S(0.,.8,k)),turn=.5*k+clock*.012;
 vec3 x=far*vec3(cos(lift)*sin(turn),sin(lift),cos(lift)*cos(turn));
 vec3 f=normalize(-x),s=normalize(cross(f,vec3(0.,1.,0.))),up=cross(s,f);
 uv=rot(mix(-.42,.16,S(0.,1.,k)))*uv+vec2(0.,.05);
 vec3 v=normalize(uv.x*s+uv.y*up+mix(1.75,1.15,k*k)*f);
 vec3 spin=cross(x,v);float h2=dot(spin,spin),through=1.,lost=0.;vec3 col=vec3(0.);
 for(int i=0;i<62;i++){
  float r2=dot(x,x),r=sqrt(r2);
  if(r<1.02){lost=1.;break;}
  if(r>12.&&dot(x,v)>0.)break;
  float ds=max(.05,.15*(r-.62));
  vec3 was=x;
  v-=1.5*h2*x/(r2*r2*r)*ds;x+=v*ds;
  col+=through*vec3(1.,.42,.14)*.0011*ds/(.02+abs(r-1.5));
  if(was.y*x.y<0.){
   vec3 c=mix(was,x,was.y/(was.y-x.y));float R=length(c.xz);
   if(R>2.5&&R<11.5){
    float flow=clock*1.9/pow(R,1.5);
    float a1=atan(c.z,c.x)-flow,a2=atan(-c.z,-c.x)-flow+9.;
    float near=S(-.5,.5,c.x);
    float n1=fb(vec2(R*4.2,a1*2.6)),n2=fb(vec2(R*4.2,a2*2.6));
    float silk=mix(n2,n1,near),fine=noise(vec2(R*21.,mix(a2,a1,near)*3.));
    float body=S(2.5,3.05,R)*S(11.5,6.,R)*exp(-(R-3.)*.20);
    float d=body*(.16+1.75*S(.26,.78,silk))*(.66+.55*fine);
    vec3 along=normalize(vec3(-c.z,0.,c.x));
    float beam=pow(1.+.44*dot(along,-normalize(v)),3.);
    float heat=clamp(d*beam*1.05,0.,1.6);
    vec3 e=mix(vec3(.80,.15,.025),vec3(1.,.46,.14),S(.05,.5,heat));
    e=mix(e,vec3(1.,.90,.76),S(.45,1.25,heat));
    e=mix(e,vec3(.62,.20,.16),.5*S(6.,10.5,R));
    col+=through*e*d*beam*1.9;through*=1.-clamp(d*1.15,0.,.93);
   }
  }
 }
 if(lost<.5)col+=through*heaven(normalize(v))*(1.-.4*k);
 // Past the horizon the whole universe closes to a coin of light behind you.
 float rho=2.1*(1.-S(.474,.527,p)),l=length(uv);
 float shut=S(.470,.482,p);
 col*=mix(1.,S(rho,rho*.86-.01,l),shut);
 col+=shut*(1.-S(.524,.531,p))*vec3(1.,.80,.60)*(exp(-abs(l-rho)*26.)*.9+exp(-abs(l-rho)*5.)*.16);
 return col;
}
// Light torn into threads. The same motion returns, calmer, on the way out.
vec3 fall(vec2 uv,float speed,float warm){
 float r=length(uv)+.0001,a=atan(uv.y,uv.x)+.32*log(r)+clock*.05;
 vec3 col=vec3(0.);
 for(int i=0;i<4;i++){
  float n=70.+float(i)*58.,u=(a/(2.*PI)+.5)*n,id=mod(floor(u),n);
  float h=hash(vec2(id,float(i)+3.)),g=hash(vec2(id+9.,float(i)*7.));
  float d=fract(h*7.+clock*speed*(.32+.6*g));d=d*d*2.3;
  float len=.03+.62*d*(.35+g);
  float body=S(d-len,d,r)*S(d+.012+.03*d,d,r);
  float thin=pow(1.-abs(fract(u)-.5)*2.,2.4);
  vec3 c=mix(film(fract(g*1.7+r*.35)),mix(vec3(1.,.84,.70),vec3(1.,.48,.18),step(.42,h)),1.-warm);
  col+=c*body*thin*step(.42,g)*(.35+1.5*d);
 }
 float smoke=fb(vec2(a*2.5+9.,log(r)*2.4-clock*speed*1.4));
 col+=mix(vec3(.13,.05,.10),vec3(.30,.09,.04),smoke)*pow(smoke,2.)*S(.02,.9,r)*1.5;
 return col;
}
// Corridors behind corridors. Every shelf holds a moment, every thread can be played.
vec3 library(vec2 uv){
 float fold=S(.758,.806,p);
 float drop=max(0.,clock-24.),along=drop*1.25+15.*(1.-exp(-drop*.27));
 uv*=1.+34.*pow(fold,2.6);
 uv=rot(.75*exp(-drop*.16)*sin(drop*.62)+.10*sin(clock*.21)+fold*fold*5.)*uv;
 vec3 d=normalize(vec3(uv,1.12));
 d.yz=rot(.12*sin(clock*.27)-pan.y*.08)*d.yz;d.xz=rot(.20*sin(clock*.19)+pan.x*.10)*d.xz;
 vec2 o=vec2(.32*sin(clock*.23),.24*cos(clock*.31));
 vec3 col=vec3(0.);float through=1.;
 for(int k=0;k<6;k++){
  float fk=float(k),s=1.05+fk*1.02;
  vec2 e=d.xy,m=o;float tilt=fk>0.&&mod(fk,2.)>.5?.7853982:0.;
  e=rot(tilt)*e;m=rot(tilt)*m;
  float tx=(s-m.x*sign(e.x))/max(abs(e.x),.0004),ty=(s-m.y*sign(e.y))/max(abs(e.y),.0004);
  bool wall=tx<ty;float t=min(tx,ty);
  float z=along*(1.+fk*.06)+d.z*t,u=wall?m.y+e.y*t:m.x+e.x*t;
  float face=(wall?sign(e.x):2.*sign(e.y))+fk*5.;
  vec2 g=vec2(z/1.5,u/.70+.5),id=floor(g),f=fract(g);
  float h=hash(id+face*13.7),mist=exp(-t*.115),px=.0032*t;
  vec2 rim=min(f,1.-f)*vec2(1.5,.70);float near=min(rim.x,rim.y);
  float frame=S(.030+px,.012,near),thin=S(.012+px*.6,.0,abs(near-.034));
  // spines on the shelf, with gaps you can see through
  float n=17.,bid=floor(f.x*n),b=hash(vec2(bid+id.x*31.,id.y+face*3.));
  float tall=.40+.50*hash(vec2(b*91.,bid)),blur=S(5.,13.,t);
  float book=step(.20,b)*step(f.y,tall)*step(.05,f.y);
  float spine=S(.5,.30,abs(fract(f.x*n)-.5));
  vec3 cloth=mix(vec3(.085,.045,.055),vec3(.30,.19,.19),hash(vec2(b*37.,3.)));
  cloth=mix(cloth,vec3(.62,.20,.055),step(.86,b));cloth=mix(cloth,vec3(.72,.66,.56),step(.93,fract(b*17.)));
  float title=S(.05,.0,abs(f.y-tall*.62))*step(.4,fract(b*23.));
  vec3 shelfC=cloth*(.35+.65*spine)*(.55+.6*f.y)+vec3(.9,.7,.45)*title*.28*spine;
  // some shelves are windows
  float open=step(.80,h)*step(t,15.);
  vec2 at=clamp((f-vec2(.10,.12))/vec2(.80,.76),0.,1.);
  float inside=step(.10,f.x)*step(f.x,.90)*step(.12,f.y)*step(f.y,.88);
  vec3 shot=texture2D(shots,vec2((floor(fract(h*53.)*3.)+at.x*.98+.01)/3.,at.y)).rgb;
  vec3 pane=shot*1.3+vec3(.10,.05,.04);
  vec3 c=mix(mix(shelfC,vec3(.17,.10,.10),blur)*book,pane*inside,open);
  float a=mix(mix(book,.45,blur),inside,open);
  c+=mix(vec3(1.,.50,.22),vec3(1.,.80,.56),step(.55,h))*(frame*.22+thin*1.05);a=max(a,frame);
  float beat=pow(.5+.5*sin(z*1.7-clock*(5.+4.*h)+h*40.),10.);
  float cord=S(.035+px*2.,.0,abs(fract(u*3.6+.5)-.5))*S(.0,.02,near);
  c+=film(fract(h*3.+z*.05))*cord*(.10+1.5*beat);
  col+=through*c*mist*(1.+.9*fold);through*=1.-clamp(a,0.,.96)*S(.0,.25,t);
 }
 col+=through*vec3(.62,.24,.14)*.10+vec3(1.,.80,.60)*.010/(dot(uv,uv)+.03);
 return col;
}
void main(){
 vec2 uv=q*vec2(ratio,1.)+pan*.03;
 vec3 col=vec3(0.);
 if(p<.33)col=orbit(uv);
 vec3 deep=vec3(0.);float l=length(uv);
 if(p>.285&&p<.532)deep+=hole(uv);
 if(p>.515&&p<.64)deep+=fall(uv,1.25,.75)*S(.518,.55,p)*(1.-S(.60,.638,p));
 if(p>.592&&p<.815)deep+=library(uv)*S(.596,.645,p)*(1.-S(.79,.812,p));
 deep+=vec3(1.,.84,.66)*exp(-l*2.6)*S(.768,.802,p)*(1.-S(.803,.835,p))*3.;
 if(p>.796)deep+=fall(uv,.75,.25)*S(.80,.835,p)*.62+vec3(1.,.56,.26)*(.008/(l*l+.012)+.10*exp(-l*2.));
 deep=1.-exp(-deep*1.28);
 col=mix(col,deep,S(.285,.325,p));
 gl_FragColor=vec4(col,1.);
}`}))

// ---- The glass --------------------------------------------------------------
const glass=(()=>{
 const premix={transparent:true,depthTest:false,depthWrite:false,blending:T.CustomBlending,blendSrc:T.OneFactor,blendDst:T.OneMinusSrcAlphaFactor}
 const u={grit:{value:grit},view:{value:null},place:{value:new T.Vector2},unit:{value:new T.Vector2},span:{value:new T.Vector2(1,1)},front:{value:0},age:{value:0},time:{value:0},flash:{value:0},blur:{value:new T.Vector2},px:{value:2},round:{value:0},grain:{value:1}}
 const look=`uniform sampler2D view;uniform vec2 blur;uniform float time,flash;
 vec3 seen(vec2 a,float split){
  vec3 c=vec3(texture2D(view,a+vec2(split,0.)).r,texture2D(view,a).g,texture2D(view,a-vec2(split,0.)).b);
  vec2 j=(vec2(hash(gl_FragCoord.xy),hash(gl_FragCoord.yx+9.))-.5);
  vec3 b=texture2D(view,a+j*blur*6.,3.).rgb*.45+texture2D(view,a+j*blur*20.,4.6).rgb*.33+texture2D(view,a+j*blur*50.,6.).rgb*.22;
  return c+b*b*.95+flash*vec3(1.,.84,.68);
 }`
 // The picture itself, before anything touches it.
 const whole=new T.Scene
 mesh(whole,new T.PlaneGeometry(2,2),new T.ShaderMaterial({uniforms:u,depthTest:false,depthWrite:false,vertexShader:flat,fragmentShader:common+look+`
 varying vec2 q;uniform float grain;void main(){
  float l=dot(q,q);vec3 c=seen(q*.5+.5,.0011*l*grain);
  c*=1.-.20*l*grain;c+=(hash(gl_FragCoord.xy+fract(time)*61.)-.5)*.035;gl_FragColor=vec4(c,1.);}`}))
 const broken=new T.Scene,place=`uniform vec2 place,unit,span;uniform float front,age,time;
 vec4 put(vec3 a){float k=1.-a.z*.30;return vec4(place*k+a.xy*unit,0.,max(.02,k));}`
 // Behind the glass: a dead panel, a few columns still trying.
 mesh(broken,new T.PlaneGeometry(1,1),new T.ShaderMaterial({...premix,uniforms:u,vertexShader:place+'varying vec2 q;void main(){q=position.xy;gl_Position=put(vec3(q*span,0.));}',fragmentShader:common+`
 varying vec2 q;uniform vec2 span;uniform float age,time;void main(){
  vec2 a=q*span;float r=length(a),col=floor((q.x+.5)*210.),h=hash(vec2(col,4.));
  vec3 c=vec3(.011,.008,.010)+vec3(.05,.028,.026)*fb(a*5.);
  float on=step(.955,h)*step(.35,hash(vec2(col,floor(time*13.))))*S(.0,.35,abs(q.y-.6*(h*7.-floor(h*7.))+.3)+.1);
  c+=mix(vec3(.10,.75,1.),mix(vec3(1.,.16,.42),vec3(.25,1.,.4),step(.5,fract(h*31.))),step(.4,fract(h*17.)))*on*.42*exp(-age*.35);
  c+=vec3(1.,.46,.16)*exp(-r*4.2)*exp(-age*1.1)*.9;
  gl_FragColor=vec4(c,1.);}`}))
 const shardMat=new T.ShaderMaterial({...premix,uniforms:u,side:T.DoubleSide,vertexShader:place+common+`
 attribute vec2 middle;attribute vec4 seed;attribute vec3 kind;varying vec2 spot;varying vec3 n;varying float rim,free,lit,side,hit;
 void main(){
  float r=length(middle),t=max(0.,age-(r*.20+seed.x*.10+kind.y));
  float on=S(0.,.06,front-r);
  vec2 dir=normalize(middle+vec2(.0003,.0002));
  float push=(1.05*exp(-r*2.4)+.10)*(.45+seed.w),away=(1.55*exp(-r*2.8)+.10)*(.25+seed.y);
  vec3 axis=normalize(vec3(seed.x-.5,seed.y-.5,.35*(seed.z-.5))+.001);
  float turn=t*(1.2+5.5*seed.z)+on*(.018+.045*seed.w)*(seed.x>.5?1.:-1.),cs=cos(turn),sn=sin(turn);
  vec3 a=position;
  vec3 b=a*cs+cross(axis,a)*sn+axis*dot(axis,a)*(1.-cs);
  n=vec3(0.,0.,1.)*cs+cross(axis,vec3(0.,0.,1.))*sn+axis*axis.z*(1.-cs);
  vec3 w=b+vec3(middle+dir*push*t,0.);w.y-=1.05*t*t;w.z+=away*t+on*.010*seed.y;
  spot=(middle+a.xy)/span+.5;rim=kind.x;side=kind.z;free=S(0.,.55,t);lit=on;hit=r;
  gl_Position=w.z*.30>.90?vec4(2.,2.,2.,1.):put(w);
 }`,fragmentShader:common+look+`
 varying vec2 spot;varying vec3 n;varying float rim,free,lit,side,hit;uniform vec2 span;
 void main(){
  vec3 N=normalize(n);if(N.z<0.)N=-N;
  vec3 R=reflect(vec3(0.,0.,-1.),N);
  float key=pow(max(0.,dot(R,normalize(vec3(.35,.75,.62)))),26.),strip=S(.93,.99,abs(R.x*.8+R.y*.6));
  float edge=pow(max(0.,1.-N.z),2.5),w=max(fwidth(rim),.0002);
  float line=(1.-S(w*.5,w*1.7,rim))*lit,soft=(1.-S(0.,w*5.+.004,rim))*lit;
  vec2 a=(spot-.5)*span;
  vec3 c=seen(clamp(spot+N.xy*.085*lit,.002,.998),.0022*lit)*mix(1.,.10,free);
  c*=1.-.45*soft*(1.-free);
  float powder=lit*exp(-dot(a,a)*95.)*(.35+.65*hash(floor(a*310.)))+lit*exp(-dot(a,a)*11.)*step(.93,hash(floor(a*230.)))*.35;
  float gleam=.06+1.1*pow(hash(floor(a*vec2(7.,9.)+N.xy*40.)+3.),3.);
  vec3 ice=vec3(1.,.92,.84);
  float shine=key*1.3+strip*.30+edge*.22;
  c+=ice*(line*gleam*mix(.75,1.1,free)+powder*(1.-free)*.8+shine*mix(.05,1.,free));
  float alpha=mix(1.,clamp(.13+line*.75+shine*.75+soft*.12,0.,1.),free);
  if(side>.5){c=vec3(.50,.26,.16)*(.5+key)+ice*(.25*edge+.55*strip);alpha=free*.72;c*=free;}
  gl_FragColor=vec4(c,alpha);
 }`})
 let shards,dust,made=''
 function build(W,H){
  const key=W.toFixed(2)+H.toFixed(2);if(key===made)return
  made=key
  if(shards){broken.remove(shards,dust);shards.geometry.dispose();dust.geometry.dispose()}
  let s=3937;const rnd=()=>(s=s*16807%2147483647)/2147483647
  const rays=27,rings=[.0,.014,.034,.062,.10,.15,.215,.30,.41,.55,.73,.96,1.3,1.9,2.8],grid=[]
  const at=Array.from({length:rays},(_,i)=>(i+(rnd()-.5)*.72)*2*PI/rays)
  for(let i=0;i<rays;i++){
   let bend=0;grid.push(rings.map((r,j)=>{bend+=(rnd()-.5)*.055;const R=r*(j?1+(rnd()-.5)*.34:0);return [R*cos(at[i]+bend),R*sin(at[i]+bend)]}))
  }
  const X=W/2,Y=H/2
  // Cut every piece to the frame.
  function trim(poly){
   for(const [n,c,sign] of [[0,X,1],[0,-X,-1],[1,Y,1],[1,-Y,-1]]){
    const out=[]
    poly.forEach((a,i)=>{const b=poly[(i+1)%poly.length],A=(c-a[n])*sign>=0,B=(c-b[n])*sign>=0
     if(A)out.push(a)
     if(A!==B){const k=(c-a[n])/(b[n]-a[n]);out.push([a[0]+(b[0]-a[0])*k,a[1]+(b[1]-a[1])*k])}})
    poly=out;if(poly.length<3)return []
   }
   return poly
  }
  const position=[],middle=[],seed=[],kind=[]
  function piece(raw){
   const poly=trim(raw);if(poly.length<3)return
   let area=0,x=0,y=0
   poly.forEach((a,i)=>{const b=poly[(i+1)%poly.length],k=a[0]*b[1]-b[0]*a[1];area+=k;x+=(a[0]+b[0])*k;y+=(a[1]+b[1])*k})
   if(Math.abs(area)<2e-6)return
   x/=3*area;y/=3*area
   const edgeOn=poly.some(a=>Math.abs(Math.abs(a[0])-X)<.001||Math.abs(Math.abs(a[1])-Y)<.001),sd=[rnd(),rnd(),rnd(),rnd()]
   const wait=edgeOn?(sd[1]<.42?1e3:.25+sd[2]*2.1):rnd()<.14?rnd()*1.1:0
   const add=(a,z,r,side)=>{position.push(a[0]-x,a[1]-y,z);middle.push(x,y);seed.push(...sd);kind.push(r,wait,side)}
   poly.forEach((a,i)=>{
    const b=poly[(i+1)%poly.length],L=Math.hypot(b[0]-a[0],b[1]-a[1])||1,inr=Math.abs((b[0]-a[0])*(a[1]-y)-(a[0]-x)*(b[1]-a[1]))/L
    if(L<1e-5)return
    add(a,-.011,0,1);add(b,-.011,0,1);add(b,0,0,1);add(a,-.011,0,1);add(b,0,0,1);add(a,0,0,1)
    add(a,0,0,0);add(b,0,0,0);add([x,y],0,inr,0)
   })
  }
  for(let i=0;i<rays;i++)for(let j=1;j<rings.length;j++){
   const n=(i+1)%rays,a=grid[i][j-1],b=grid[i][j],c=grid[n][j],d=grid[n][j-1]
   if(j<2)piece([a,b,c])
   else if(rnd()<.62){rnd()<.5?(piece([a,b,c]),piece([a,c,d])):(piece([a,b,d]),piece([b,c,d]))}
   else piece([a,b,c,d])
  }
  const g=new T.BufferGeometry
  for(const [name,data,size] of [['position',position,3],['middle',middle,2],['seed',seed,4],['kind',kind,3]])g.setAttribute(name,new T.Float32BufferAttribute(data,size))
  shards=new T.Mesh(g,shardMat)
  const spray=[];for(let i=0;i<900;i++)spray.push(rnd(),rnd(),rnd(),rnd())
  const d=new T.BufferGeometry;d.setAttribute('position',new T.Float32BufferAttribute(new Float32Array(2700),3));d.setAttribute('seed',new T.Float32BufferAttribute(spray,4))
  dust=new T.Points(d,new T.ShaderMaterial({...premix,uniforms:u,vertexShader:place+common+`
  attribute vec4 seed;uniform float px;varying float glow;void main(){
   float t=max(0.,age-seed.z*.16),a=seed.x*6.2832,v=.12+1.5*seed.y*seed.y;
   vec3 w=vec3(vec2(cos(a),sin(a))*(.03+.16*seed.w+v*t*exp(-t*.28)),(.2+1.7*seed.z)*t*.8);w.y-=.62*t*t;
   glow=step(.0001,t)*pow(abs(sin(t*(5.+16.*seed.w)+seed.x*30.)),9.)*S(4.2,1.2,t);
   gl_Position=w.z*.30>.9?vec4(2.,2.,2.,1.):put(w);gl_PointSize=px*(.6+1.5*seed.w)/max(.12,1.-w.z*.30);
  }`,fragmentShader:'varying float glow;void main(){float a=glow*smoothstep(.5,.0,length(gl_PointCoord-.5));gl_FragColor=vec4(vec3(1.,.90,.78)*a,a*.4);}'}))
  shards.frustumCulled=dust.frustumCulled=false;shards.renderOrder=1;dust.renderOrder=2;broken.add(shards,dust)
 }
 return {u,whole,broken,build}
})()

// ---- Sound of the glass, only when the visitor has the music on --------------
const crash=(()=>{
 let ctx
 return function(kind){
  if($('#sound')?.getAttribute('aria-pressed')!=='true')return
  try{
   ctx||=new AudioContext;const now=ctx.currentTime,out=ctx.createGain();out.connect(ctx.destination)
   const long=kind==='burst'?2.6:kind==='crack'?.5:3.2,buf=ctx.createBuffer(1,ctx.sampleRate*long,ctx.sampleRate),d=buf.getChannelData(0)
   for(let i=0;i<d.length;i++){const t=i/ctx.sampleRate;d[i]=(Math.random()*2-1)*(kind==='fall'?Math.sin(PI*t/long)**2:Math.exp(-t*(kind==='crack'?22:7))+(kind==='burst'&&Math.random()<.0016*Math.exp(-t*1.3)?5:0)*Math.exp(-t))}
   const src=ctx.createBufferSource(),f=ctx.createBiquadFilter();src.buffer=buf
   f.type=kind==='fall'?'lowpass':'highpass';f.frequency.value=kind==='fall'?130:kind==='crack'?1900:1500
   out.gain.value=kind==='fall'?.55:kind==='crack'?.22:.24;src.connect(f).connect(out);src.start(now)
   if(kind==='burst')for(let i=0;i<22;i++){
    const o=ctx.createOscillator(),g=ctx.createGain(),at=now+.05+Math.random()**1.6*2.1;o.frequency.value=2300+Math.random()*5200
    g.gain.setValueAtTime(0,at);g.gain.linearRampToValueAtTime(.022*Math.random(),at+.002);g.gain.exponentialRampToValueAtTime(.0001,at+.16+Math.random()*.22)
    o.connect(g).connect(ctx.destination);o.start(at);o.stop(at+.45)
   }
  }catch{}
 }
})()

if(renderer)renderer.autoClear=false
let picture,grade=door.light?2:1,slow=0,stamp=0,before=0
const grades=[.80,.64,.50,.38]
function canvasFor(){
 const k=renderer.getPixelRatio()*grades[grade],W=Math.max(2,Math.round(w*k)),H=Math.max(2,Math.round(h*k))
 if(!picture)picture=new T.WebGLRenderTarget(W,H,{minFilter:T.LinearMipmapLinearFilter,magFilter:T.LinearFilter,generateMipmaps:true,depthBuffer:false})
 else if(picture.width!==W||picture.height!==H)picture.setSize(W,H)
 return k
}
// If the device cannot keep up, soften the picture before dropping frames.
function pace(p){
 const now=performance.now(),dt=now-stamp;stamp=now
 if(dt<5||dt>(door.light?400:90)||p<.33)return
 slow+=((dt>(grade>1?30:21)?1:0)-slow)*.03
 if(slow>.7&&grade<grades.length-1){grade++;slow=0}
}
// Two short lines at a time, told as one story: the pull, the dark, the fall, the way out.
const lines=[[.318,.372,'Some things pull you in <strong>for a reason.</strong>'],[.386,.448,'Every big dream looks <strong>impossible from here.</strong>'],[.474,.512,'Then it goes dark.<br><strong>Keep going anyway.</strong>'],[.548,.592,'Fall far enough,<br><strong>and it starts to feel like flying.</strong>'],
 [.632,.690,'Every story in here<br><strong>started as a blank page.</strong>'],[.704,.754,'You’re still <strong>writing yours.</strong>'],[.846,.892,'The only thing in your way?<br><strong>Glass.</strong>'],[.966,.997,'So. <strong>What are we building?</strong>']]
const aside=document.createElement('p');aside.id='aside';aside.setAttribute('aria-live','polite');stage.append(aside)
let said=-1
function speak(p){
 const i=lines.findIndex(([a,b])=>p>=a&&p<b)
 aside.classList.toggle('on',i>=0&&!stage.classList.contains('resting'))
 if(i>=0&&i!==said){said=i;aside.innerHTML=lines[i][2]}
 stage.classList.toggle('ending',p>.96);aside.classList.toggle('ink',p>.966)
}
function drawFlight(p,t){
 screenBox=entrance.layout(p)
 speak(p)
 stage.style.background=p<.166?'none':'black'
 if(fallback){
  if(fallback.readyState>=1&&!fallback.seeking)fallback.currentTime=p*(fallback.duration-.04)
  return
 }
 for(const [at,kind] of [[.44,'fall'],[.902,'crack'],[.925,'burst']])if(before<at&&p>=at&&p-before<.05)crash(kind)
 before=p
 const exit=smooth(.81,.902,p),lights=smooth(.952,.992,p)
 const factor=1-exit*.57,wide=factor+exit*Math.max(0,.84-aspect)*.94,mon=$('#monitor')
 // The room shakes with the glass, then settles.
 const knock=reduce?0:.010*Math.exp(-Math.max(0,p-.902)*330)*(p>=.902)+.022*Math.exp(-Math.max(0,p-.925)*150)*(p>=.925)+.0035*smooth(.40,.485,p)*(1-smooth(.50,.53,p))+.004*smooth(.53,.56,p)*(1-smooth(.59,.62,p))
 const sx=Math.sin(t*71+p*900)*knock*h,sy=Math.cos(t*83+p*700)*knock*h
 const box={x:w/2+sx,y:h/2+sy,w:w*wide,h:h*factor}
 mon.style.cssText='width:'+wide*104+'%;height:'+factor*108+'%;opacity:'+exit+';translate:'+(p>.8?sx+'px '+sy+'px':'0 0')
 if(p>=.166){
  // Once the glass is gone there is nothing between the page and the sky.
  const glow=exit*(1-smooth(.93,.96,p))
  stage.style.background=(glow>.01?'radial-gradient(62% 62% at 50% 50%,rgba(200,74,22,'+.26*glow+'),transparent),':'')+'rgba(5,4,8,'+(1-lights).toFixed(3)+')'
 }
 pace(p);const k=canvasFor(),dpr=renderer.getPixelRatio()
 uniforms.p.value=p;uniforms.time.value=t;uniforms.clock.value=typeof run==='number'?run:0
 uniforms.ratio.value=screenBox.width/screenBox.height*wide/factor
 uniforms.pan.value.set(T.MathUtils.clamp(mouse.x,-1,1),T.MathUtils.clamp(mouse.y,-1,1))
 renderer.setClearColor(0,0)
 renderer.setRenderTarget(picture);renderer.clear();renderer.render(sky,cam)
 const alive=p>.17&&p<.976
 if(alive&&p<.925)wraith.draw(p,t,box,box,picture,k/factor)
 renderer.setRenderTarget(null);renderer.setViewport(0,0,w,h);renderer.clear()
 const g=glass.u
 g.view.value=picture.texture;g.time.value=t;g.blur.value.set(1/picture.width,1/picture.height);g.grain.value=smooth(.29,.33,p)
 g.flash.value=reduce?0:.55*Math.exp(-Math.abs(p-.9022)*2600)+.8*Math.exp(-Math.max(0,p-.925)*420)*(p>=.925)
  if(p<.902||reduce){
  renderer.setViewport(box.x-box.w/2,h-box.y-box.h/2,box.w,box.h);renderer.render(glass.whole,cam);renderer.setViewport(0,0,w,h)
 }else{
  const D=Math.min(box.w,box.h),age=Math.max(0,(p-.925)/.075*5.4)
  glass.build(box.w/D,box.h/D)
  g.span.value.set(box.w/D,box.h/D);g.place.value.set((box.x/w)*2-1,1-(box.y/h)*2);g.unit.value.set(D/w*2,D/h*2)
  g.front.value=(p-.902)/.0035*.9;g.age.value=.30*age+.115*age*age;g.px.value=2.2*dpr
  renderer.render(glass.broken,cam)
 }
 if(alive&&p>=.925)wraith.draw(p,t,box,{x:w/2,y:h/2,w,h},null,dpr)
}
// The glass is cut in advance, so nothing stalls at the moment it breaks.
function cutGlass(){const e=(.43+Math.max(0,.84-aspect)*.94)*w/(.43*h);glass.build(Math.max(1,e),Math.max(1,1/e))}
